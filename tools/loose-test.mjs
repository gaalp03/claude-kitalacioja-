// Cones, barriers and cable reels give way to machines: the four real machines drive through the stores of
// every plot on the real valley ground. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Crew } from '../src/game/workers.js';
import { DeliveryTruck } from '../src/game/delivery.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Mixer } from '../src/vehicles/mixer.js';
import { Crane } from '../src/vehicles/crane.js';
import { Terrain } from '../src/world/terrain.js';
import { World } from '../src/world/world.js';
import { LooseStores } from '../src/world/loose.js';
import { BOUND, PLOTS, SPAWNS } from '../src/world/layout.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

let ground; // the valley floor is the same every time: made once
function makeGame({ start = true } = {}) {
  const world = new World();
  world.terrain = new Terrain(224, 0.5);
  if (ground) for (const k of ['h', 'h0', 'mat', 'mat0', 'hard', 'floor']) world.terrain[k].set(ground[k]);
  else {
    world.terrain.generate((x, z, out) => world.groundAt(x, z, out));
    ground = Object.fromEntries(['h', 'h0', 'mat', 'mat0', 'hard', 'floor'].map((k) => [k, world.terrain[k].slice()]));
  }
  world.terrainMaterial = { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } };
  world.buildSpoilYard();
  world.buildPlotDecor();
  world.buildBoundary();
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world, vehicles: [], active: null, time: 0, settings: { quality: 'low' }, sounds: [], puffs: 0,
    camera: { position: { x: 0, y: 8, z: 0 } }, rig: { shake: 0, snap() {} }, hint() {}, onPlotComplete() {}, save: { mark() {} },
    player: { pos: { x: 0, y: 0, z: 90 }, radius: 0.38, update() {} }, input: { axis: () => still, down: () => false, consume: () => false },
  });
  g.audio = { play: (name, opts) => g.sounds.push([name, g.time, opts]) };
  g.dirt = { receivers: new Set(), dustCount: 0, impact() {}, goldSparks() {}, update() {}, spawn() {}, puff() { g.puffs++; } };
  g.vehicles.push(g.excavator = new Excavator(g), g.truck = new DumpTruck(g), g.mixer = new Mixer(g), g.crane = new Crane(g));
  g.delivery = new DeliveryTruck(g);
  g.jobs = new Jobs(g);
  g.crew = new Crew(g);
  g.loose = new LooseStores(g);
  for (const v of g.vehicles) v.place(SPAWNS[v.type].x, SPAWNS[v.type].z, SPAWNS[v.type].yaw);
  if (start) g.jobs.start();
  g.loose.quiet = 0;
  g.sounds.length = 0;
  return g;
}
const still = { x: 0, y: 0 };

// a frame of the game, cut into steps like Game.frame()
function frame(g, dt) {
  const steps = Math.max(1, Math.ceil(dt * 60 - 0.01));
  for (let i = 0; i < steps; i++) g.step(dt / steps);
  g.loose.sync();
}
const upright = (p) => p.pos.equals(p.home);
const low = (g, p) => { // deepest vertex below the ground
  let deep = 0;
  for (const { geometry, start, count } of p.parts) {
    const a = geometry.attributes.position;
    for (let i = start; i < start + count; i++) deep = Math.max(deep, g.groundAt(a.getX(i), a.getZ(i)) - a.getY(i));
  }
  return deep;
};
const inMachine = (v, p) => { // how deep a hull point of the piece is in the ground plan of the machine
  let deep = 0;
  for (let i = 0; i < p.hull.length; i += 3) {
    const { x, z } = v.toLocal(p.hull[i], p.hull[i + 2]);
    deep = Math.max(deep, Math.min(v.plan.x - Math.abs(x), z - v.plan.z0, v.plan.z1 - z));
  }
  return deep;
};
const inSolid = (v, c) => v.colliders.some((o) => {
  const { x, z } = v.toWorld(o.x, o.z);
  return Math.hypot(Math.max(0, Math.abs(x - c.x) - c.hx), Math.max(0, Math.abs(z - c.z) - c.hz)) < o.r - 0.03;
});

// ---------- every machine through the stores of every plot ----------
const SPEED = { excavator: 1.4, truck: 5, mixer: 5, crane: 5 };
let worst = 0, longest = 0, far = 0, deepest = 0, jammed = 0;
for (const fps of [60, 30]) for (const type of ['excavator', 'truck', 'mixer', 'crane']) {
  const g = makeGame(), v = g[type], dt = 1 / fps, solids = Object.values(g.world.plotDecor).flatMap((d) => d.solids);
  for (const o of g.vehicles) if (o !== v) o.place(-90 + g.vehicles.indexOf(o) * 9, 90, 0);
  const calm = new Map(), trip = new Map(), stuck = new Map(); // s since a machine last touched it, farthest from its place, s inside a machine
  const run = v.plan.z1 + 1.8; // m from its centre to what it is about to hit
  const go = (x, z, heading, s) => {
    v.place(x, z, heading);
    for (let t = 0; t < s; t += dt) {
      v.occupied = true; // rolling, without a player
      v.speed = SPEED[type];
      frame(g, dt);
      for (const c of solids) assert.ok(!inSolid(v, c), `${type} in a solid store`);
      for (const p of g.world.loose) {
        // it may dip in for a moment while it turns, but never stays there
        const deep = p.moved ? inMachine(v, p) : 0;
        deepest = Math.max(deepest, deep);
        stuck.set(p, deep > 0.12 ? (stuck.get(p) || 0) + dt : 0);
        jammed = Math.max(jammed, stuck.get(p));
        calm.set(p, p.awake && p.age > 0.05 ? (calm.get(p) || 0) + dt : 0);
        longest = Math.max(longest, calm.get(p));
        trip.set(p, Math.max(trip.get(p) || 0, p.pos.distanceTo(p.home)));
      }
    }
  };
  for (const def of PLOTS) {
    const own = g.world.loose.filter((p) => p.plot === def.id);
    assert.deepEqual(own.map((p) => p.kind), ['barrier', 'cone', 'cone', 'reel']);
    // across the strip, once for every piece that still stands
    for (const p of own) {
      if (!upright(p)) continue;
      // wide machines pass the solid stores beside it
      const free = (z) => g.world.plotDecor[def.id].solids.every((c) => Math.abs(z - c.z) > c.hz + v.plan.x + 0.05);
      let z = p.home.z;
      for (let d = 0; !free(z); d += 0.05) z = free(p.home.z + d) ? p.home.z + d : p.home.z - d;
      go(p.home.x - run, z, Math.PI / 2, (run + 3) / SPEED[type]);
    }
    // and straight into the solid ones
    for (const c of g.world.plotDecor[def.id].solids) go(c.x + run, c.z, -Math.PI / 2, 2.5 / SPEED[type]);
  }
  // the cones at the spoil yard, along their rows
  for (const x of [63, 69]) go(x, -35, Math.PI, 13 / SPEED[type]);
  v.speed = 0;
  v.place(0, 0, Math.PI / 2);
  for (let t = 0; t < 4; t += dt) frame(g, dt);
  assert.equal(g.loose.awake, 0);
  for (const p of g.world.loose) {
    const what = `${fps} FPS, ${type}, plot ${p.plot || 'spoil yard'}: ${p.kind}`;
    assert.ok(p.moved && trip.get(p) > 0.3, what + ' not moved');
    assert.ok(!p.awake, what + ' at rest');
    worst = Math.max(worst, low(g, p));
    far = Math.max(far, trip.get(p));
    assert.ok(low(g, p) < 0.12, `${what} ${low(g, p)} below the ground`);
    assert.ok(p.pos.y - g.groundAt(p.pos.x, p.pos.z) < 1.2, what + ' in the air');
    assert.ok(Math.abs(p.pos.x) <= BOUND && Math.abs(p.pos.z) <= BOUND, what + ' off the map');
  }
}
if (process.env.LOOSE_INFO) console.log({ worst, longest, far, deepest, jammed });
assert.ok(jammed < 0.1, `a piece stuck in a machine for ${jammed} s`);
assert.ok(longest < 4, `still moving ${longest} s after the last push`);

// ---------- one drive through plot A: sound, shake, speed, pause, crew, handover ----------
{
  const g = makeGame(), v = g.truck, { loose, world } = g, own = world.loose.filter((p) => p.plot === 'A');
  const [barrier, cone, , reel] = own;
  g.excavator.place(-90, 90, 0);
  assert.equal(loose.awake, 0);

  // asleep and parked: no look at the ground, nothing sent to the GPU
  const meshes = [...new Set(world.loose.flatMap((p) => p.parts.map((x) => x.geometry)))];
  const sent = () => meshes.reduce((n, m) => n + m.attributes.position.version + m.attributes.normal.version, 0);
  const { groundAt } = g;
  let looks = 0;
  g.groundAt = (x, z) => { looks++; return groundAt.call(g, x, z); };
  const quietly = (s) => { for (let t = 0; t < s; t += 1 / 60) { loose.update(1 / 60); loose.sync(); } };
  quietly(1);
  assert.equal(looks + sent(), 0, 'costs nothing at rest');

  g.active = v;
  v.place(barrier.home.x - 6, barrier.home.z, Math.PI / 2);
  v.speed = 5;
  v.plan = { ...v.plan };
  for (let i = 0; !g.sounds.length && i < 90; i++) { v.pos.x += 5 / 60; loose.update(1 / 60); loose.sync(); }
  assert.equal(g.sounds.length, 1);
  assert.equal(g.puffs, 1);
  assert.ok(g.rig.shake > 0 && g.rig.shake < 0.25, 'a hint of shake');
  assert.ok(v.speed > 4.8 && v.speed < 5, 'barely slower');
  for (let i = 0; i < 60; i++) { g.time += 1 / 60; v.pos.x += 5 / 60; loose.update(1 / 60); loose.sync(); }
  const hits = g.sounds.filter(([name]) => name === 'clunk').map(([, t]) => t);
  for (let i = 1; i < hits.length; i++) assert.ok(hits[i] - hits[i - 1] > 0.149, 'one sound per 0.15 s');

  // paused: Game.frame() takes no step, so the pieces hang where they are
  assert.ok(barrier.awake);
  const held = barrier.pos.clone(), before = sent();
  for (let i = 0; i < 30; i++) loose.sync();
  assert.ok(barrier.pos.equals(held) && sent() === before);
  assert.ok(meshes.every((m) => m.attributes.position.updateRanges.length <= world.loose.length), 'upload ranges do not pile up');

  v.speed = v.yawRate = 0;
  v.place(0, 0, Math.PI / 2);
  quietly(4);
  assert.ok(!loose.awake && barrier.moved);
  const calm = sent();
  looks = 0;
  quietly(1);
  assert.ok(looks === 0 && sent() === calm, 'asleep again');
  g.groundAt = groundAt;

  // the mesh follows the piece: its lowest corner is on the ground, and culling knows where it went
  for (const { geometry } of barrier.parts) assert.ok(geometry.boundingSphere.center.distanceTo(barrier.pos) < geometry.boundingSphere.radius);

  // what lies in the pit is put back before the slab is poured, what lies elsewhere stays
  const plot = g.jobs.plot, rest = barrier.pos.clone();
  cone.pos.set(plot.def.x, 0, plot.def.z);
  cone.moved = true;
  loose.tidy(plot);
  loose.sync();
  assert.ok(upright(cone) && !cone.moved);
  assert.ok(barrier.pos.equals(rest) || upright(barrier));

  // ground dug away under a piece: it drops, and comes to rest again
  world.terrain.levelRect(reel.pos.x - 3, reel.pos.z - 3, reel.pos.x + 3, reel.pos.z + 3, (k) => { world.terrain.h[k] -= 0.5; });
  const y = reel.pos.y;
  loose.disturb(reel.pos.x, reel.pos.z);
  assert.ok(reel.awake);
  quietly(4);
  assert.ok(!reel.awake && reel.pos.y < y - 0.4);

  // the handover takes all of them along, wherever they lie, with the solid stores
  const decor = world.plotDecor.A, n = world.loose.length, walls = world.colliders.length;
  let freed = 0;
  decor.group.traverse((o) => o.geometry?.addEventListener('dispose', () => freed++));
  assert.ok(world.collide({ x: decor.solids[0].x, z: decor.solids[0].z }, 0.3));
  v.speed = 5;
  v.place(barrier.pos.x - 5, barrier.pos.z, Math.PI / 2);
  v.speed = 5;
  loose.update(1 / 60);
  world.clearPlotDecor('A');
  assert.equal(freed, 3);
  assert.equal(world.loose.length, n - 4);
  assert.equal(world.colliders.length, walls - 2);
  assert.ok(!world.colliders.some((c) => decor.solids.includes(c)));
  assert.ok(!world.loose.some((p) => p.plot === 'A'));
  quietly(0.1);
  assert.equal(loose.awake, 0);
}

// ---------- a delivery is not held up, a rescue finds a place, a fresh valley stands upright ----------
{
  const run = (litter) => {
    const g = makeGame({ start: false }), p = g.jobs.plots[0], { delivery } = g;
    let done = 0, t = 0;
    g.jobs.current = 0;
    g.jobs.fastForward(p, { ph: 0, el: [] }, false, true);
    for (const v of g.vehicles) v.place(-90 + g.vehicles.indexOf(v) * 9, 90, 0);
    const start = p.startElements;
    p.startElements = function (i) { done++; return start.call(this, i); };
    g.jobs.requestDelivery(p, 0);
    if (litter) for (const q of g.world.loose.filter((x) => x.kind !== 'barrier')) {
      q.pos.x = -90 + (g.world.loose.indexOf(q) % 12) * 4;
      q.pos.z = 1.9;
      q.pos.y = g.groundAt(q.pos.x, 1.9) + q.def.com;
      q.moved = q.awake = true;
    }
    for (; !done && t < 60; t += 1 / 60) { delivery.update(1 / 60); g.loose.update(1 / 60); g.loose.sync(); }
    assert.equal(done, 1);
    assert.equal(g.sounds.filter(([name]) => name === 'horn').length, 0);
    if (litter) for (const q of g.world.loose) assert.ok(!q.moved || inMachine(delivery, q) < 0.12, q.kind + ' under the flatbed');
    return t;
  };
  assert.ok(Math.abs(run(true) - run(false)) < 0.05, 'pieces on the road do not slow the flatbed');

  // the empty flatbed that drives off while the next load is on its way pushes them aside as well
  {
    const g = makeGame({ start: false }), p = g.jobs.plots[0], { delivery } = g, lane = [];
    g.jobs.current = 0;
    g.jobs.fastForward(p, { ph: 0, el: [] }, false, true);
    for (const v of g.vehicles) v.place(-90 + g.vehicles.indexOf(v) * 9, 90, 0);
    g.jobs.requestDelivery(p, 0);
    for (let i = 0; delivery.pack; i++) { assert.ok(i < 3600); delivery.update(1 / 60); }
    g.jobs.sendAhead(p, 1);
    const { tail } = delivery;
    assert.ok(tail.root.visible && delivery.pack);
    for (const q of g.world.loose.filter((x) => x.kind !== 'barrier').slice(0, 12)) {
      q.pos.x = tail.pos.x + 9 + lane.length * 3;
      q.pos.z = 1.9;
      q.pos.y = g.groundAt(q.pos.x, 1.9) + q.def.com;
      q.moved = q.awake = true;
      lane.push(q);
    }
    let deep = 0;
    for (let i = 0; tail.state !== 'idle'; i++) {
      assert.ok(i < 3600);
      delivery.update(1 / 60);
      g.loose.update(1 / 60);
      g.loose.sync();
      for (const q of lane) deep = Math.max(deep, inMachine(tail, q));
    }
    assert.ok(deep < 0.5, `${deep.toFixed(2)} m under the flatbed that drives off`);
  }

  // the first drive: straight ahead out of the truck's parking spot there is nothing solid before the trees
  {
    const { truck, world } = makeGame(), { x, z, yaw } = SPAWNS.truck;
    for (let d = 0; d < 22; d += 0.2) {
      truck.place(x + Math.sin(yaw) * d, z, yaw);
      assert.ok(Object.values(world.plotDecor).every((s) => s.solids.every((c) => !inSolid(truck, c))));
    }
  }

  const g = makeGame();
  assert.ok(g.world.loose.length === 30 && g.world.loose.every((p) => upright(p) && !p.moved));
  for (const def of PLOTS) for (const c of g.world.plotDecor[def.id].solids) for (const v of g.vehicles) {
    v.place(c.x, c.z, 0);
    const spot = g.findSafeSpot(v);
    assert.ok(spot && Math.hypot(spot.x - c.x, spot.z - c.z) < 16, `${v.type} freed from the stores of ${def.id}`);
    v.place(spot.x, spot.z, spot.heading);
    assert.ok(!inSolid(v, c));
    v.place(SPAWNS[v.type].x, SPAWNS[v.type].z, SPAWNS[v.type].yaw);
  }
}
