// The pit is done: from the second plot on, the crew has the empty mixer waiting in front of the plant's bay,
// and holding the stick forward is all it takes to get under the chute. Real valley, every street. Run from
// tools/test-unit.mjs (plain Node, no renderer). `--report` prints the times.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
const before = { document: globalThis.document, setTimeout: globalThis.setTimeout };
globalThis.document = makeDocument();

const { boot, fitAll } = await import('./stand-world.mjs');
const { segDist } = await import('../src/world/world.js');
const { ROADS, DRIVES, PLANT_BAY, PLANT_WAIT, SPAWNS } = await import('../src/world/layout.js');
const { concreteGoal, needsConcrete } = await import('../src/game/jobs.js');
const { haulPay } = await import('../src/game/haul.js');

const report = process.argv.includes('--report'), DT = 1 / 60;
const timers = [];
const fade = () => { for (const run of timers.splice(0)) run(); };
const at = (v) => [v.pos.x, v.pos.z, Math.abs(v.heading)]; // a half turn to either side is the same
const WAIT = [PLANT_WAIT.x, PLANT_WAIT.z, PLANT_WAIT.heading], DEPOT = [SPAWNS.mixer.x, SPAWNS.mixer.z, SPAWNS.mixer.yaw];

function start(street, disk = {}) {
  const g = boot(disk, { street });
  g.finds = null;
  g.stick = { x: 0, y: 0 };
  g.brake = false;
  g.bumps = 0;
  g.banners = [];
  const idle = { x: 0, y: 0 };
  g.input = { fleetIndex: null, axis: (n) => (n === 'move' ? g.stick : idle), down: (n) => n === 'action' && g.brake, consume: () => false, keyLabel: (c) => c, fingerOn: () => false };
  g.audio = { play(id) { if (id === 'bump') g.bumps++; } };
  g.hud = new Proxy({ banner(title, text) { g.banners.push(text); } }, { get: (o, k) => o[k] ?? (() => {}) });
  return g;
}
function tick(g) {
  g.time += DT;
  g.active?.update(DT, g.input);
  g.dirt.update(DT);
  g.jobs.update(DT);
}
// Plot `i` with the last of its quotas just met, the player in `seat`.
function finishPit(g, i, seat = g.excavator) {
  const J = g.jobs, p = J.plots[i];
  for (const q of J.plots.slice(0, i)) if (q.state !== 'done') { q.state = 'finish'; J.fastForward(q, { ph: 9, el: [] }, true); }
  J.current = i;
  J.upNext = null;
  if (p.state === 'locked') p.startDig();
  p.found = true;
  p.measurePit = () => {};
  p.dug = p.digTarget;
  p.spoil = p.spoilTarget;
  if (seat && g.active !== seat) g.resumeSeat(seat);
  g.banners.length = 0;
  J._measureT = 0;
  tick(g);
  assert.equal(p.state, 'pour', p.id);
  return p;
}
const saved = (g) => {
  const disk = {};
  g.sdk.setItem = (k, v) => { disk.save = v; return true; };
  g.save.write();
  return disk;
};
const toldWaiting = (g) => /mixer is waiting at the plant/.test(g.banners.join());

function checkSpot(g, name) {
  const { mixer } = g;
  for (const col of mixer.colliders) {
    const { x, z } = mixer.toWorld(col.x, col.z);
    assert.ok(!g.world.collide({ x, z }, col.r + 0.5) && !g.collideWithVehicles({ x, z }, col.r + 0.5, mixer), name + ': room around it');
    assert.ok(Math.hypot(x - PLANT_BAY.x, z - PLANT_BAY.z) > PLANT_BAY.r + col.r, name + ': the bay is free');
    for (const piece of g.world.loose) assert.ok(Math.hypot(piece.pos.x - x, piece.pos.z - z) > col.r + 0.5, name + ': clear of ' + piece.kind);
  }
  for (const b of mixer.outline()) for (const u of [-1, 1]) for (const w of [-1, 0, 1]) { // chute included
    const x = b.x + u * b.hx * b.c + w * b.hz * b.s, z = b.z - u * b.hx * b.s + w * b.hz * b.c;
    for (const r of [...ROADS, ...DRIVES]) assert.ok(segDist(x, z, r).d > r.w / 2 + 1, name + ': the drive and the road are free');
  }
}

// Forward until the hopper is in the bay, then the brake: no steering. Returns the seconds until it loads.
function rollUnder(g, name) {
  const { mixer } = g;
  let s = 0;
  g.bumps = 0;
  while (!mixer.loading) {
    assert.ok(s < 10, `${name}: loads within 10 s, at ${mixer.pos.z.toFixed(1)}`);
    const hopper = mixer.toWorld(0, -3.55), left = PLANT_BAY.z - hopper.z;
    g.brake = left < mixer.speed ** 2 / 14 + 0.4;
    g.stick.y = g.brake ? 0 : 1;
    const { x, z } = mixer.pos;
    tick(g);
    assert.ok(Math.abs(mixer.pos.x - x) < 1e-6 && mixer.pos.z >= z - 1e-6, name + ': touches nothing');
    s += DT;
  }
  g.brake = false;
  g.stick.y = 0;
  assert.equal(g.bumps, 0, name);
  return s;
}

try {
  globalThis.setTimeout = (run) => timers.push(run);
  for (const street of [0, 1, 2]) {
    let g = start(street);
    // the first plot teaches the drive
    g.mixer.place(...DEPOT);
    finishPit(g, 0);
    assert.deepEqual(at(g.mixer), DEPOT, 'plot A');
    assert.ok(!g.mixer.waiting && !toldWaiting(g) && g.banners.length === 1);

    for (let i = 1; i < 6; i++) {
      const name = `street ${street + 1}, ${g.jobs.plots[i].id}`;
      g.mixer.load = i % 2 ? 0 : 2.3; // what the last slab left in the drum
      g.mixer.place(...DEPOT);
      const p = finishPit(g, i, i % 2 ? g.excavator : g.truck), { mixer } = g;
      assert.deepEqual(at(mixer), WAIT, name);
      assert.ok(toldWaiting(g), name + ': the banner says so');
      checkSpot(g, name);

      if (i === 1 || i === 5) { // closed before the first metre
        g = start(street, saved(g));
        assert.deepEqual(at(g.mixer).map((v) => Math.round(v * 100)), WAIT.map((v) => Math.round(v * 100)), name + ': reload');
        assert.ok(g.mixer.waiting && g.jobs.plot.id === p.id && g.jobs.plot.state === 'pour');
      }
      const m = g.mixer, J = g.jobs;
      for (let n = 0; n < 60; n++) tick(g);
      assert.deepEqual(at(m).map((v) => Math.round(v * 100)), WAIT.map((v) => Math.round(v * 100)), name + ': stays until the player takes it');
      g.callMachine(m);
      fade();
      assert.ok(g.active === m);
      assert.equal(J.waypoint().label, 'Concrete Plant', name + ': the arrow points under the chute, whatever is left in the drum');
      const s = rollUnder(g, name);
      assert.ok(!m.waiting);
      if (report) console.log(name, s.toFixed(1), 's to the chute');
      for (let n = 0; n < 60 * 8 && needsConcrete(m, J.plot); n++) tick(g);
      assert.ok(m.load >= concreteGoal(m, J.plot), name + ': filled');
      assert.equal(J.waypoint().label, 'Formwork');

      // from here on a smooth haul as ever: it starts out on the road and pays in the formwork
      const paid = [], { onSmoothHaul } = J, row = J.haul.row;
      J.onSmoothHaul = function (n, v) { paid.push(n); onSmoothHaul.call(this, n, v); };
      assert.equal(J.haul.trip, null);
      m.place(PLANT_BAY.x, 0, -Math.PI / 2);
      tick(g);
      const par = J.haul.trip?.par, metres = J.haul.metres('mixer', { x: PLANT_BAY.x, z: PLANT_BAY.z + 3.55 });
      assert.ok(J.haul.trip?.ok && Math.abs(par - 1.4 * (metres / 8 + 17)) < 1, name + ': the clock of a load from the bay');
      const money = J.money;
      J.haul.delivered(m);
      delete J.onSmoothHaul;
      assert.deepEqual(paid, [row + 1], name);
      assert.ok(J.money - money >= haulPay(row + 1), name + ': the bonus');
    }
  }

  // ---------- when it is left alone ----------
  const g = start(0), { mixer } = g, J = g.jobs;
  const again = (i, load, seat, place = DEPOT) => { // the same pit once more
    const p = J.plots[i];
    if (p.state !== 'locked') p.state = 'dig';
    mixer.place(...place);
    mixer.load = load;
    mixer.waiting = false;
    return finishPit(g, i, seat);
  };
  const stays = (why, place = DEPOT) => {
    assert.deepEqual(at(mixer), place, why);
    assert.ok(!mixer.waiting && !toldWaiting(g) && g.banners.length === 1, why);
  };
  again(1, 8);
  stays('a full drum');
  again(1, 7.97);
  stays('as good as full');
  again(1, 5);
  assert.deepEqual(at(mixer), WAIT, '5 of 8 m³ are not enough');
  again(1, 0, mixer);
  stays('the player sits in it');
  g.resumeSeat(g.excavator);
  mixer.place(...DEPOT);
  J.plots[1].state = 'dig';
  g.callMachine(mixer);
  finishPit(g, 1);
  stays('the player is about to take it');
  fade();
  assert.ok(g.active === mixer);
  const bay = [PLANT_BAY.x, PLANT_BAY.z + 2, 0];
  again(1, 0, g.excavator, bay);
  stays('at the plant already', bay);
  // somebody stands there
  g.truck.place(PLANT_WAIT.x + 1, PLANT_WAIT.z + 6, 1);
  again(1, 0);
  stays('the truck is in the way');
  g.truck.place(-58, 38, Math.PI);
  g.exitVehicle(true);
  g.player.pos.set(PLANT_WAIT.x, 0, PLANT_WAIT.z - 3);
  again(1, 0, null);
  stays('the player stands there');
  g.player.pos.set(0, 0, 0);
  again(1, 0, null);
  assert.deepEqual(at(mixer), WAIT, 'on foot elsewhere');

  // a bigger drum: what counts is this slab, not the capacity
  fitAll(g, 3);
  const goal = Math.min(mixer.capacity, J.plots[1].pourTarget);
  assert.ok(mixer.capacity > 8);
  again(1, goal);
  stays('enough for this slab');

  // driven off without loading, it is a mixer like any other: a usable rest goes to the formwork
  again(1, 2.3);
  g.resumeSeat(mixer);
  assert.ok(mixer.waiting && needsConcrete(mixer, J.plot));
  mixer.place(PLANT_BAY.x, 0, 0);
  tick(g);
  assert.ok(!mixer.waiting && !needsConcrete(mixer, J.plot));
  // and the second trip of a slab is the player's: nothing moves while the plot is poured
  mixer.load = 0;
  g.resumeSeat(g.excavator);
  mixer.place(...DEPOT);
  for (let n = 0; n < 120; n++) tick(g);
  assert.deepEqual(at(mixer), DEPOT);
} finally {
  Object.assign(globalThis, before);
}
console.log('mixer waiting at the plant passed');
