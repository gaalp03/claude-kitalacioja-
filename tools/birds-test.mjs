// Birds over the valley: the flocks stay clear of houses and of the working crane, birds on finished
// roofs go up once for a horn or an arriving machine and come back, and a preset only changes how many
// are drawn. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Color, Group, Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Birds } from '../src/world/birds.js';
import { LOOKS } from '../src/world/looks.js';
import { insideSolid } from '../src/world/sightline.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { World } from '../src/world/world.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };
const DT = 1 / 30;

function makeGame({ built = true, quality = 'high' } = {}) {
  const world = new World();
  world.terrain = new Terrain();
  world.terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  world.terrainMaterial = { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } };
  world.buildPlotDecor();
  world.buildNeighbourhood();
  const truck = { type: 'truck', pos: { x: 60, z: 60 }, speed: 0 };
  const crane = { type: 'crane', pos: { x: 60, z: 46 }, speed: 0, luff: 0, hook: { x: 60, z: 50 } };
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world, vehicles: [truck, crane], truck, crane, active: truck, settings: { quality },
    camera: { position: { x: 0, y: 8, z: 0 } }, audio: { play() {} }, rig: { shake: 0 }, hint() {}, onPlotComplete() {},
  });
  g.dirt = { receivers: new Set(), dustCount: 0, impact() {}, goldSparks() {}, puff() {} };
  g.jobs = new Jobs(g);
  if (built) for (const p of g.jobs.plots) g.jobs.fastForward(p, { ph: 9, el: [] }, true);
  else g.jobs.start();
  g.birds = new Birds(g);
  return g;
}
const place = (g, i) => Array.from(g.birds.mesh.instanceMatrix.array.subarray(i * 16 + 12, i * 16 + 15));
const run = (g, s, each) => { for (let i = 0; i < Math.round(s / DT); i++) { g.birds.update(DT); each?.(i * DT); } };
const flying = (r) => r.birds.filter((b) => b.up >= 0).length;

// ---------- one mesh, no shadow, and presets that only change the number ----------
{
  const g = makeGame(), { birds } = g, { mesh } = birds;
  const added = g.scene.children.length, { array } = mesh.instanceMatrix;
  assert.equal(mesh.castShadow, false);
  assert.equal(mesh.frustumCulled, false, 'drawn in the warm-up frame of the boot');
  const counts = {};
  for (const q of ['high', 'medium', 'low', 'high', 'low', 'medium', 'high']) {
    birds.setQuality(q);
    counts[q] ??= mesh.count;
    assert.equal(mesh.count, counts[q]);
    assert.equal(g.scene.children.length, added, 'nothing new in the scene');
    assert.equal(mesh.instanceMatrix.array, array);
  }
  assert.ok(counts.high > counts.medium && counts.medium > counts.low && counts.low > 0, JSON.stringify(counts));
  assert.equal(birds.count.roof, 3);
  birds.setQuality('low');
  assert.equal(birds.count.flocks[1], 0, 'one flock on Low');
  assert.equal(birds.count.roof, 0, 'no roof birds on Low');
  // every look tints them
  const tints = LOOKS.map((look) => {
    birds.setLook(look);
    return ['uSun', 'uSky', 'uGround'].map((k) => birds.uniforms[k].value.getHexString(Color.workingColorSpace)).join();
  });
  assert.equal(new Set(tints).size, LOOKS.length);
}

// ---------- clear of every house and of a crane at work, low pass only over an empty corner ----------
{
  const g = makeGame(), { birds, crane } = g;
  const solids = [...g.world.houses, ...g.jobs.plots.map((p) => p.building)].flatMap((h) => h.solids);
  assert.ok(solids.length > 40);
  let lowest = 99;
  const check = () => {
    for (let i = 0; i < birds.n; i++) {
      const [x, y, z] = place(g, i);
      assert.ok(Number.isFinite(x + y + z));
      if (i < 18) lowest = Math.min(lowest, y);
      const margin = i < 18 ? 1.2 : 0.02; // roof birds touch down on the ridge
      for (const s of solids) if (insideSolid(s, x, y, z, margin)) assert.fail(`bird ${i} in a house at ${[x, y, z].map((v) => v.toFixed(1))}`);
    }
  };
  let honk = 0;
  run(g, 70, (t) => { if (t >= honk) { honk += 14; for (const p of g.jobs.plots) birds.hearHorn(p.def); } check(); });
  assert.ok(lowest > 2 && lowest < 4.5, `the low pass: ${lowest}`);
  // the boom up at plot A, right beside the low pass: tip 15 m up
  Object.assign(crane, { pos: { x: -40, z: -14 }, luff: 0.8, hook: { x: -32, z: -24 } });
  run(g, 6);
  lowest = 99;
  run(g, 70, check);
  assert.ok(lowest > 16 || lowest > 12 && birds.calm < 0.01, `no low pass beside a working crane: ${lowest}`);
  for (let i = 0; i < 18; i++) for (const p of g.jobs.plots) {
    const [x, y, z] = place(g, i);
    if (Math.hypot(x - p.def.x, z - p.def.z) < 26) assert.ok(y > 18, 'over the boom');
  }
  // nor over a machine or somebody on foot
  Object.assign(crane, { pos: { x: 60, z: 46 }, luff: 0 });
  assert.equal(birds.cornerClear(), true);
  g.truck.pos = { x: -50, z: -20 };
  assert.equal(birds.cornerClear(), false);
  g.truck.pos = { x: 60, z: 60 };
  g.active = null;
  g.player = { pos: { x: -45, z: -20 } };
  assert.equal(birds.cornerClear(), false);
}

// ---------- a horn sends them up once, then they settle where they sat ----------
{
  const g = makeGame(), { birds } = g, [a, b] = birds.roofs, seat = () => a.birds.map((x) => [x.px, x.py, x.pz]);
  run(g, 1);
  const before = seat();
  g.soundHorn({ x: a.x + 20, z: a.z });
  assert.equal(flying(a), 3);
  assert.equal(flying(birds.roofs[4]), 0, 'too far away to hear it');
  let top = 0;
  run(g, 5, () => { top = Math.max(top, a.birds[0].py - a.birds[0].y); });
  assert.ok(top > 3);
  const up = a.birds[0].up;
  g.soundHorn({ x: a.x, z: a.z + 5 });
  assert.equal(a.birds[0].up, up, 'a second horn does not start over');
  run(g, 6);
  assert.equal(flying(a), 0);
  assert.deepEqual(seat(), before);
  run(g, 20);
  assert.equal(flying(a) + flying(b), 0, 'one horn, one flight');

  // a machine that drives up: once, however long it works there, and again after it has left
  const { truck } = g;
  truck.pos = { x: a.x, z: a.z + 12 };
  truck.speed = 4;
  run(g, 0.2);
  assert.equal(flying(a), 3);
  let flights = 0, was = 3;
  run(g, 40, () => { const n = flying(a); if (n && !was) flights++; was = n; });
  assert.equal(flights, 0);
  truck.pos = { x: 60, z: 60 };
  run(g, 0.2);
  truck.pos = { x: a.x, z: a.z + 12 };
  run(g, 0.2);
  assert.equal(flying(a), 3);
  run(g, 12);
  // under a raised boom they stay down
  Object.assign(g.crane, { pos: { x: a.x + 10, z: a.z + 10 }, luff: 0.9, hook: { x: a.x, z: a.z } });
  g.soundHorn(a);
  assert.equal(flying(a), 0);
}

// ---------- a house finished in play gets its birds while nobody looks ----------
{
  const g = makeGame({ built: false }), { birds } = g, p = g.jobs.plots[0], r = birds.roofs[0];
  assert.equal(birds.mesh.count, 18);
  g.jobs.fastForward(p, { ph: 9, el: [] }, true);
  const e = new Group().matrixWorld.elements; // the camera looks along -z
  g.camera = { position: { x: p.def.x, y: 8, z: p.def.z + 20 }, matrixWorld: { elements: e } };
  run(g, 1);
  assert.equal(r.here, false);
  g.camera.position.z = p.def.z - 20;
  run(g, 0.1);
  assert.equal(r.here, true);
  assert.equal(birds.mesh.count, 21);
}
