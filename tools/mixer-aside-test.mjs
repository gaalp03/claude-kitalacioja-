// Once the slab is done and the player has left the mixer, the crew parks it out of the crane's way: the
// crane's mark is the one of an empty lot. Real valley, real flatbed. Run from tools/test-unit.mjs (plain
// Node, no renderer). `--report` prints the spots, `--part=0`, `1` or `3` runs one street alone, `2` the rest.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
const before = { document: globalThis.document, window: globalThis.window, setTimeout: globalThis.setTimeout };
globalThis.document = makeDocument();
globalThis.window = { addEventListener() {} };

const { boot } = await import('./stand-world.mjs');
const { craneParking } = await import('../src/game/parking.js');
const { segDist } = await import('../src/world/world.js');
const { ROADS, SPAWNS } = await import('../src/world/layout.js');

const only = process.argv.find((a) => a.startsWith('--part='))?.slice(7), part = (n) => !only || +only === n;
const report = process.argv.includes('--report'), FPS = 30, LEFT = 2.3; // m³ still in the drum
let timers = [];
const fade = () => { for (const run of timers.splice(0)) run(); };
const at = (v) => [v.pos.x, v.pos.z, v.heading];
const mark = (s) => [s.x, s.z, s.heading];

function start(disk, street) {
  const g = boot(disk, { flatbed: true, street });
  g.horns = 0;
  g.soundHorn = () => { g.horns++; };
  g.meta.teaseTomorrow = () => {};
  return g;
}
function tick(g) {
  g.time += 1 / FPS;
  g.delivery.update(1 / FPS);
  g.jobs.update(1 / FPS);
}
function until(g, done, limit = 40) {
  let n = 0;
  for (; !done(); n++) { assert.ok(n < limit * FPS, 'stuck: ' + g.delivery.state); tick(g); }
  return n / FPS;
}
// Plot `i` with the last concrete just landed and the player in the mixer, backed up to the formwork.
function poured(g, i, state = 'cure') {
  const p = g.jobs.plots[i], { mixer, crane } = g, { access } = p.def;
  g.jobs.current = i;
  p.startPour();
  if (state === 'cure') {
    p.poured = p.pourTarget;
    p.startCure();
  }
  crane.resetTools();
  crane.place(SPAWNS.crane.x, SPAWNS.crane.z, SPAWNS.crane.yaw);
  const len = Math.hypot(access.x - p.def.x, access.z - p.def.z), dx = (access.x - p.def.x) / len, dz = (access.z - p.def.z) / len;
  const out = Math.max(p.pit.hx, p.pit.hz) + 5;
  mixer.place(p.def.x + dx * out, p.def.z + dz * out, Math.atan2(dx, dz));
  mixer.load = LEFT;
  g.enterVehicle(mixer);
  return p;
}
function finish(g, p) {
  g.delivery.state = 'idle';
  if (p.state === 'delivery') p.startElements(p.pendingPhase);
  for (let i = p.phaseIndex; i < p.phases.length; i++) {
    if (i !== p.phaseIndex) p.startElements(i);
    for (const el of p.activeElements()) p.place(el, true);
  }
  p.startFinish();
  p.levelLot();
  p.addGarden();
  p.state = 'done';
  p.moveIn();
}
// off every lot, driveway and road, and clear of the valley, the other machines and the crane at `spot`
function checkAside(g, spot, name) {
  const { mixer, crane } = g;
  const feet = crane.outriggers.map((o) => ({ x: o.s * 3.23, z: o.z, r: 0.42 })), s = Math.sin(spot.heading), c = Math.cos(spot.heading);
  for (const b of mixer.outline()) for (const u of [-1, 1]) for (const w of [-1, 1]) { // down to the end of its chute
    const x = b.x + u * b.hx * b.c + w * b.hz * b.s, z = b.z - u * b.hx * b.s + w * b.hz * b.c;
    for (const r of ROADS) assert.ok(segDist(x, z, r).d > r.w / 2, name + ': no part over the road');
  }
  for (const col of mixer.colliders) {
    const { x, z } = mixer.toWorld(col.x, col.z);
    for (const plot of g.jobs.plots) assert.ok(!plot.inYard(x, z, col.r), `${name}: off the ground of plot ${plot.id}`);
    for (const r of [...ROADS, ...g.world.drives]) assert.ok(segDist(x, z, r).d > r.w / 2 + col.r, name + ': off roads and driveways');
    assert.ok(!g.world.collide({ x, z }, col.r), name + ': clear of the valley');
    assert.ok(!g.collideWithVehicles({ x, z }, col.r, mixer), name + ': clear of the machines');
    for (const k of [...crane.colliders, ...feet]) {
      assert.ok(Math.hypot(spot.x + k.x * c + k.z * s - x, spot.z - k.x * s + k.z * c - z) > k.r + col.r + 1, name + ': clear of the mark');
    }
  }
}

try {
  globalThis.setTimeout = (run) => timers.push(run);
  // ---------- all six plots of every street ----------
  for (const street of [0, 1, 3].filter(part).map((n) => Math.min(n, 2))) {
    let g = start({}, street);
    for (let i = 0; i < 6; i++) {
      let p = poured(g, i);
      const { mixer, crane } = g, name = `street ${street + 1}, ${p.id} ${p.def.design}`, stood = at(mixer);
      // never with the player at the wheel, however long they sit there
      until(g, () => p.state === 'delivery');
      for (let k = 0; k < FPS; k++) tick(g);
      assert.deepEqual(at(mixer), stood, name + ': stays while the player sits in it');

      const parts = p.shipment.parts, near = craneParking(p, crane, parts);
      mixer.place(SPAWNS.mixer.x, SPAWNS.mixer.z, SPAWNS.mixer.yaw);
      const empty = craneParking(p, crane, parts);
      mixer.place(...stood);

      g.callMachine(crane);
      assert.deepEqual(at(mixer), stood, name + ': not before the picture is dark');
      fade();
      assert.ok(g.active === crane);
      assert.notDeepEqual(at(mixer), stood, name);
      assert.equal(mixer.load, LEFT, name + ': the drum keeps its concrete');
      const spot = g.jobs.waypoint();
      assert.deepEqual([...mark(spot), spot.count, spot.margin], [...mark(empty), empty.count, empty.margin], name + ': the mark of an empty lot');
      checkAside(g, spot, name);
      if (report) console.log(name, `allowance ${near?.margin.toFixed(2)} -> ${spot.margin.toFixed(2)} m, mark moved ${near && Math.hypot(near.x - spot.x, near.z - spot.z).toFixed(1)} m, mixer ${Math.hypot(mixer.pos.x - stood[0], mixer.pos.z - stood[1]).toFixed(0)} m away at ${mixer.pos.x.toFixed(1)}, ${mixer.pos.z.toFixed(1)}`);

      // once is enough
      const aside = at(mixer);
      g.callMachine(g.truck);
      fade();
      g.callMachine(crane);
      fade();
      assert.deepEqual(at(mixer), aside, name + ': stays where the crew parked it');
      assert.ok(g.jobs.waypoint() === spot);

      if (i === 0 || i === 5) { // closed while the flatbed is on its way
        const disk = {};
        g.sdk.setItem = (k, v) => { disk.save = v; return true; };
        g.save.write();
        assert.ok(disk.save, 'saved');
        g = start(disk, street);
        p = g.jobs.plot;
        assert.ok(p.state === 'delivery' && g.active === g.crane, name);
        assert.ok(Math.hypot(g.mixer.pos.x - aside[0], g.mixer.pos.z - aside[1]) < 0.01);
        assert.deepEqual(mark(g.jobs.waypoint()), mark(spot), name + ': the same mark after a reload');
      }
      g.crane.place(...mark(spot));
      const wait = until(g, () => p.state === p.phases[0].id);
      if (report) console.log(name, 'wait', wait.toFixed(1), 'horns', g.horns, 'stops', g.delivery.stopT);
      assert.ok(g.horns === 0 && wait < 25, `${name}: the flatbed never stops, ${wait.toFixed(1)} s`);
      finish(g, p);
    }
  }

  // ---------- other ways out of the mixer ----------
  if (part(2)) {
  const g = start({}, 0), { mixer, crane, truck } = g;
  g.exitVehicle(true);
  const p = poured(g, 0), stood = at(mixer);
  // on foot nothing happens in front of the player's eyes; the crane's door is soon enough
  g.exitVehicle(true);
  until(g, () => p.state === 'delivery');
  assert.deepEqual(at(mixer), stood);
  g.enterVehicle(crane);
  assert.notDeepEqual(at(mixer), stood);
  const spot = g.jobs.waypoint(), aside = at(mixer);
  // driven back for no reason, and a mark that was chosen around it (as in older saves)
  mixer.place(...stood);
  p.setParking(0, craneParking(p, crane, p.shipment.parts));
  g.enterVehicle(truck);
  assert.deepEqual(at(mixer), aside);
  g.enterVehicle(crane);
  assert.deepEqual(mark(g.jobs.waypoint()), mark(spot));
  // already off the lot: at the plant, in the depot, on the lawn next door
  for (const [x, z] of [[50, 47], [SPAWNS.mixer.x, SPAWNS.mixer.z], [p.def.x - p.lot.hx - 5.5, p.def.z]]) {
    mixer.place(x, z, 0);
    g.enterVehicle(truck);
    g.enterVehicle(crane);
    assert.deepEqual(at(mixer), [x, z, 0], 'nothing to clear');
  }
  finish(g, p);

  // a slab that is not full yet still needs it, and one that fills up after the player has left does not
  const q = poured(g, 1, 'pour'), there = at(mixer);
  g.callMachine(crane);
  fade();
  assert.deepEqual(at(mixer), there, 'still pouring');
  q.poured = q.pourTarget;
  until(g, () => q.state === 'delivery');
  assert.notDeepEqual(at(mixer), there);
  checkAside(g, g.jobs.waypoint(), 'late');
  finish(g, q);
  // unless the player is just getting back into it
  const r = poured(g, 2, 'pour'), here = at(mixer);
  g.callMachine(crane);
  fade();
  r.poured = r.pourTarget;
  until(g, () => r.state === 'cure' && r.cureTimer > 2.4);
  g.callMachine(mixer);
  until(g, () => r.state === 'delivery');
  assert.deepEqual(at(mixer), here);
  fade();
  assert.ok(g.active === mixer);
  assert.deepEqual(at(mixer), here);
  }
} finally {
  Object.assign(globalThis, before);
}
console.log('mixer aside passed');
