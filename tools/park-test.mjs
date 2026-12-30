// The crane can be parked while the first delivery is still on the road: the spot is known at once, stays
// when the parts arrive and after a reload, and never blocks the flatbed. Real valley, real flatbed.
// Run from tools/test-unit.mjs (plain Node, no renderer). `--report` prints the spots.
import assert from 'node:assert/strict';
import { PerspectiveCamera } from 'three';
import { makeDocument, El } from './mini-dom.mjs';
const before = { document: globalThis.document, window: globalThis.window };
globalThis.document = makeDocument();
globalThis.window = { addEventListener() {} };

const { boot } = await import('./stand-world.mjs');
const { Guide } = await import('../src/game/guide.js');
const { Tutorial } = await import('../src/game/tutorial.js');
const { Hud } = await import('../src/ui/hud.js');
const { craneParking } = await import('../src/game/parking.js');
const { lugAt } = await import('../src/game/plot.js');
const { segDist } = await import('../src/world/world.js');
const { ROADS, SPAWNS } = await import('../src/world/layout.js');

const report = process.argv.includes('--report');
const FPS = 30, LABEL = 'Park by the house';

function start(disk, street = 0) {
  const g = boot(disk, { flatbed: true, street });
  g.horns = 0;
  g.soundHorn = () => { g.horns++; };
  g.meta.teaseTomorrow = () => {};
  g.camera = new PerspectiveCamera();
  g.guide = new Guide(g);
  return g;
}
function tick(g) {
  g.time += 1 / FPS;
  g.crane.update(1 / FPS, null); // the other machines stand still
  g.delivery.update(1 / FPS);
  g.jobs.update(1 / FPS);
}
function until(g, done, limit = 60) {
  let n = 0;
  for (; !done(); n++) { assert.ok(n < limit * FPS, 'stuck: ' + g.delivery.state); tick(g); }
  return n / FPS;
}
// Plot `i` with a cured slab and the flatbed at the end of the avenue; the mixer still stands at the slab.
function order(g, i) {
  const p = g.jobs.plots[i];
  g.jobs.current = i;
  g.jobs.fastForward(p, { ph: 0, el: [] }, false, true);
  const { access } = p.def, len = Math.hypot(access.x - p.def.x, access.z - p.def.z), out = Math.max(p.pit.hx, p.pit.hz) + 5;
  g.mixer.place(p.def.x + (access.x - p.def.x) / len * out, p.def.z + (access.z - p.def.z) / len * out, 0);
  sendCraneHome(g);
  g.jobs.requestDelivery(p, 0);
  return p;
}
function sendCraneHome(g) {
  g.crane.resetTools();
  g.crane.speed = 0;
  g.crane.place(SPAWNS.crane.x, SPAWNS.crane.z, SPAWNS.crane.yaw);
}
function finish(g, p) {
  g.delivery.state = 'idle'; // maybe off again with the parts after these
  for (let i = 0; i < p.phases.length; i++) {
    if (i) p.startElements(i);
    for (const el of p.activeElements()) p.place(el, true);
  }
  p.startFinish();
  p.levelLot();
  p.addGarden();
  p.state = 'done';
  p.moveIn();
}
const apart = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
// every part the crane can lift from `at`
function lifts(crane, at, parts) {
  const cx = at.x + crane.pivotZ * Math.sin(at.heading), cz = at.z + crane.pivotZ * Math.cos(at.heading);
  return parts.filter((el) => [lugAt(el), lugAt(el, el.slot)].every((l) => {
    const r = Math.hypot(l.x - cx, l.z - cz);
    return r > 3.7 && r < 24 && el.e.weight < crane.capacityAt(r);
  }));
}
// carrier and spread outriggers off the pit, the parts, the roads, everything built and the other machines
function checkClear(g, p, parts, name) {
  const { crane } = g, feet = crane.outriggers.map((o) => ({ x: o.s * 3.23, z: o.z, r: 0.42 }));
  for (const col of [...crane.colliders, ...feet]) {
    const { x, z } = crane.toWorld(col.x, col.z, {});
    assert.ok(!p.inPit(x, z, col.r), name + ' off the pit');
    for (const road of ROADS) assert.ok(segDist(x, z, road).d > road.w / 2 + col.r, name + ' off the road');
    for (const el of parts) {
      const c = Math.cos(el.yaw), s = Math.sin(el.yaw), dx = x - el.pos.x, dz = z - el.pos.z;
      assert.ok(Math.abs(dx * c - dz * s) > el.built.half[0] + col.r || Math.abs(dx * s + dz * c) > el.built.half[1] + col.r, name + ' off the parts');
    }
    assert.ok(!g.world.collide({ x, z }, col.r), name + ' clear of the valley');
    assert.ok(!g.collideWithVehicles({ x, z }, col.r, crane), name + ' clear of the machines');
  }
}

try {
  // ---------- all six plots of every street, stock and long boom ----------
  for (const [boom, street] of [[0, 0], [6, 0], [0, 1], [6, 1], [0, 2], [6, 2]]) {
    const g = start({}, street), { crane } = g;
    crane.boomBoost = boom;
    for (let i = 0; i < 6; i++) {
      const p = order(g, i), name = `${p.id} ${p.def.design}, boom +${boom}`;
      assert.ok(g.delivery.pos.x < -100 && p.state === 'delivery');
      for (const v of [null, g.mixer, g.excavator, g.truck]) {
        g.active = v;
        assert.equal(g.jobs.waypoint()?.label, 'Delivery', name + ': the other seats watch the flatbed');
      }
      g.active = crane;
      const t0 = performance.now(), spot = g.jobs.waypoint(), took = performance.now() - t0;
      const parts = p.shipment.parts;
      assert.ok(spot?.heading != null && spot.label === LABEL, name);
      g.guide.update(1 / FPS);
      assert.ok(g.guide.parking.visible && apart(g.guide.parking.position, spot) < 1e-6, name + ': outline at once');
      assert.equal(p.elements.length, 0, 'nothing has arrived yet');

      // there and set up before the flatbed comes
      until(g, () => g.delivery.pos.x > -70);
      assert.equal(g.jobs.waypoint(), spot);
      crane.place(spot.x, spot.z, spot.heading);
      checkClear(g, p, parts, name);
      g.jobs.craneStill = 1;
      assert.equal(g.jobs.waypoint(), null, name + ': stands well, nowhere to drive to');
      g.guide.update(1 / FPS);
      assert.ok(!g.guide.parking.visible);
      crane.setMode('work');
      assert.equal(g.jobs.waypoint(), null, name + ': set up');
      const wait = until(g, () => p.state === p.phases[0].id);
      assert.ok(crane.outrig === 1 && g.horns === 0 && wait < 25, `${name}: the flatbed never stops, ${wait.toFixed(1)} s`);
      checkClear(g, p, parts, name + ' unloaded');
      assert.equal(g.jobs.waypoint().label, 'Next element');
      assert.equal(p.parking, spot, name + ': the spot stays');

      // the spot found only now, as before
      const all = p.activeElements(), mine = lifts(crane, { x: crane.pos.x, z: crane.pos.z, heading: crane.heading }, all);
      sendCraneHome(g);
      const late = craneParking(p, crane, all);
      assert.ok(apart(late, spot) < 0.5, `${name}: ${apart(late, spot).toFixed(2)} m off`);
      assert.deepEqual(mine, lifts(crane, late, all));
      assert.equal(mine.length, all.length, name + ': every part and slot in reach');
      assert.equal(g.jobs.waypoint(), spot, name + ': same outline in drive mode');
      if (report) console.log(name, `${spot.x.toFixed(1)}, ${spot.z.toFixed(1)} at ${spot.heading.toFixed(2)}, ${mine.length} parts, allowance ${spot.margin.toFixed(2)} m, found in ${took.toFixed(1)} ms, flatbed ${wait.toFixed(1)} s later`);

      // the next loads: the crane watches the flatbed as before
      for (const el of all) p.place(el, true);
      g.delivery.state = 'idle';
      g.jobs.requestDelivery(p, 1);
      assert.equal(g.jobs.waypoint().label, 'Delivery', name);
      until(g, () => p.phaseIndex === 1);
      finish(g, p);
    }
  }

  // ---------- parked somewhere else, and a reload on the way ----------
  const disk = {};
  let g = start(disk);
  let p = order(g, 1);
  g.active = g.crane;
  const spot = g.jobs.waypoint(), { crane } = g;
  const stand = (x, z, heading) => {
    crane.place(x, z, heading);
    crane.speed = 0;
    for (let i = 0; i < FPS; i++) g.jobs.update(1 / FPS);
    return g.jobs.waypoint();
  };
  assert.equal(stand(spot.x + 0.4, spot.z - 0.3, spot.heading), null, 'not to the centimetre');
  crane.speed = 2;
  g.jobs.update(1 / FPS);
  assert.equal(g.jobs.waypoint(), spot, 'on the move the outline is back');
  crane.speed = 0;
  for (let i = 0; i < 6; i++) { g.jobs.update(1 / FPS); assert.equal(g.jobs.waypoint(), spot, 'changing gear is no stop'); }
  assert.equal(stand(p.laydownCentre.x, p.laydownCentre.z, 0), spot, 'not where the parts will lie');
  assert.equal(stand(p.def.access.x, 0, Math.PI / 2), spot, 'not on the road');
  assert.equal(stand(SPAWNS.crane.x, SPAWNS.crane.z, SPAWNS.crane.yaw), spot, 'not out of reach');

  until(g, () => g.delivery.pos.x > -60);
  g.mixer.place(-60, 60, 0); // gone from the slab, which must not move the spot
  g.save.write();
  assert.ok(disk.save, 'saved');
  const at = g.delivery.pos.x;
  g = start(disk);
  p = g.jobs.plot;
  assert.ok(p.id === 'B' && p.state === 'delivery' && Math.abs(g.delivery.pos.x - at) < 0.01);
  g.active = g.crane;
  const again = g.jobs.waypoint();
  assert.deepEqual([again.x, again.z, again.heading, again.label, again.y], [spot.x, spot.z, spot.heading, LABEL, spot.y], 'the same spot after a reload');
  until(g, () => p.state === p.phases[0].id);
  assert.equal(g.jobs.waypoint(), again);
  const { pk } = p.serialize();
  assert.deepEqual(pk, [spot.x, spot.z, spot.heading]);
  // a save from before, or a damaged one: searched again
  const text = disk.save, old = `"pk":${JSON.stringify(pk)}`;
  assert.ok(text.includes(old));
  for (const other of ['"zz":0', '"pk":[900,null,0]']) {
    const h = start({ save: text.replace(old, other) });
    h.active = h.crane;
    const found = h.jobs.waypoint();
    assert.ok(found.label === LABEL && apart(found, h.jobs.plot.def) < 20, other);
  }

  // ---------- the training on plot A: marker, outline and card name one place ----------
  g = start({});
  p = order(g, 0);
  for (const dev of ['keyboard', 'gamepad', 'touch']) {
    globalThis.document = makeDocument();
    document.body.append(new El('div', { id: 'ui' }));
    sendCraneHome(g);
    Object.assign(g, { touch: dev === 'touch', playTime: 10, active: g.crane });
    Object.assign(g.input, { lastDevice: dev, keyLabel: (c) => c.replace(/^(Key|Digit)/, ''), keys: new Set(), labelVersion: 0 });
    g.jobs.craneStill = Infinity;
    const T = g.tutorial = new Tutorial(g);
    for (const s of T.steps) if (s.ph < 4) T.done.add(s.id);
    T.tick();
    T.okTimer = 0;
    T.tick();
    const title = () => document.body.querySelector('.tut-ti').textContent, chip = () => Hud.prototype.currentWaypoint.call({ game: g });
    assert.equal(T.cur.id, 'park', dev);
    assert.equal(title(), LABEL);
    const spot = g.jobs.parkingSpot();
    g.guide.update(1 / FPS);
    assert.ok(spot && g.guide.target() === spot && T.prompt.target() === spot && chip() === spot, dev + ': one place');
    assert.ok(g.guide.parking.visible && apart(g.guide.parking.position, spot) < 1e-6);
    // close to the house, but where the panels will lie: the card stays with the outline
    g.crane.place(p.laydownCentre.x, p.laydownCentre.z, 0);
    g.jobs.craneStill = 1;
    T.tick();
    assert.ok(T.cur.id === 'park' && chip() === spot, dev);
    // driving over it is not parking
    g.crane.place(spot.x, spot.z, spot.heading);
    g.crane.speed = 3;
    g.jobs.craneStill = 0;
    T.tick();
    assert.equal(T.cur.id, 'park', dev);
    g.crane.speed = 0;
    T.tick();
    T.okTimer = 0;
    T.tick();
    assert.equal(T.cur.id, 'setup', dev);
    g.jobs.craneStill = 1;
    g.guide.update(1 / FPS);
    assert.ok(!g.guide.parking.visible && !g.guide.target() && !chip(), dev + ': nothing left to drive to');
  }
} finally {
  Object.assign(globalThis, before);
}
