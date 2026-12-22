// Handed-over plots: the site gear leaves with the handover (live, after a reload and from an older save),
// and the house gets lit windows, chimney smoke and a resident who waves but never stands in the way.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Box3, BoxGeometry, Group, Mesh, MeshBasicMaterial, Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { placementScore } from '../src/game/placement-score.js';
import { frontDoor } from '../src/game/home.js';
import { Uploads } from '../src/core/uploads.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { World } from '../src/world/world.js';
import { mats } from '../src/world/materials.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

function makeGame() {
  const world = new World();
  world.terrain = new Terrain();
  world.terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  world.terrainMaterial = { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } };
  world.buildPlotDecor();
  const game = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world, puffs: 0, vehicles: [], active: null, settings: { quality: 'high' },
    camera: { position: { x: 0, y: 8, z: 0 } }, audio: { play() {} }, rig: { shake: 0 }, hint() {}, onPlotComplete() {},
  });
  game.dirt = { receivers: new Set(), dustCount: 0, impact() {}, goldSparks() {}, puff() { game.puffs++; } };
  game.jobs = new Jobs(game);
  return game;
}
const meshes = (root) => { const out = []; root.traverse((o) => { if (o.isMesh && o.visible) out.push(o); }); return out; };
const dressed = (g) => Object.keys(g.world.plotDecor).join('');
const run = (home, s) => { for (let t = 0; t < s; t += 1 / 60) home.update(1 / 60); };
const M = mats();
const shell = (p) => (p.house ? meshes(p.house) : p.elements.flatMap((el) => meshes(el.obj)));
const panes = (p, m) => shell(p).filter((o) => o.material === m).length;

// ---------- a new valley has the gear on every plot, in few draws ----------
{
  const g = makeGame();
  g.jobs.start();
  assert.equal(dressed(g), 'ABCDEF');
  for (const { group } of Object.values(g.world.plotDecor)) {
    assert.equal(group.parent, g.world.group, 'not part of the merged static props');
    assert.ok(meshes(group).length <= 3, 'wood, plain parts and one sheet of signs');
  }

  // ---------- a live handover ----------
  const p = g.jobs.plot;
  g.jobs.fastForward(p, { ph: p.phases.length - 1, el: p.phases.flatMap((x) => x.elements).map(() => 1) }, false);
  assert.ok(dressed(g).startsWith('A') && !p.home && panes(p, M.windowLit) === 0, 'still a site until the handover');
  const decor = g.world.plotDecor.A;
  let freed = 0;
  for (const m of meshes(decor.group)) m.geometry.addEventListener('dispose', () => freed++);
  decor.face.addEventListener('dispose', () => freed++);
  p.startFinish();
  g.jobs.update(0.6);
  assert.ok(dressed(g).startsWith('A'));
  g.jobs.update(1);
  assert.ok(p.nextHome && !p.nextHome.resident.visible && !p.home && panes(p, M.windowLit) === 0, 'built ahead, out of sight');
  const { nextHome } = p;
  g.jobs.update(1);
  assert.ok(p.home === nextHome && !p.nextHome && p.home.resident.visible);
  assert.equal(p.state, 'done');
  assert.equal(dressed(g), 'BCDEF');
  assert.equal(freed, 4, 'its geometry and sign are released');
  assert.ok(p.home && p.chimney);
}

// ---------- restored saves: finished, half built, untouched ----------
{
  const g = makeGame();
  const saved = { cur: 3, plots: [{ st: 'done' }, { st: 'done', ph: 1, el: [], pf: [] }, { st: 'done' }, { st: 'walls', ph: 0, el: [1] }] };
  g.jobs.restore(saved);
  assert.equal(dressed(g), 'DEF');
  const [A, B, C, D] = g.jobs.plots;
  for (const p of [A, B, C]) {
    assert.equal(panes(p, M.windowGlass), 0, p.id + ': every window is lit');
    assert.equal(panes(p, M.windowLit), 1, 'all in one mesh');
    assert.equal(!!p.chimney, p.id !== 'B', 'chimneys on gable roofs only');
    assert.equal(meshes(p.home.resident).length, 2, 'a body and a waving arm');
    assert.equal(meshes(p.garden).filter((m) => m.material === M.brick).length, p.id === 'B' ? 0 : 1);
  }
  assert.ok(!D.home && panes(D, M.windowLit) === 0);
  assert.ok(M.windowGlass !== M.windowLit);

  // the same person lives there after the next reload
  const again = makeGame();
  again.jobs.restore(saved);
  const looks = (p) => Array.from(meshes(p.home.resident)[0].geometry.attributes.color.array);
  assert.deepEqual(looks(again.jobs.plots[0]), looks(A));

  // ---------- smoke ----------
  const smoke = (p, s = 6) => { g.puffs = 0; run(p.home, s); return g.puffs; };
  assert.ok(smoke(A) >= 10 && smoke(A) <= 30);
  assert.equal(smoke(B), 0, 'no chimney, no smoke');
  g.settings.quality = 'low';
  assert.equal(smoke(A), 0);
  g.settings.quality = 'high';
  g.dirt.dustCount = 200;
  assert.equal(smoke(A), 0, 'dust from the work has the pool first');
  g.dirt.dustCount = 0;
  g.camera.position.x = 900;
  assert.equal(smoke(A), 0);
  g.camera.position.x = 0;

  // ---------- the resident ----------
  for (const p of g.jobs.plots.slice(0, 3)) {
    const h = p.home, l = p.toLocal(h.spot.x, h.spot.z), door = frontDoor(p);
    assert.ok(l.z > p.design.D / 2 + 0.4 && Math.abs(l.x) < p.design.W / 2, 'outside, in front of the wall');
    assert.ok(Math.abs(l.x - door.x) < 1.6 && (!door.w || Math.abs(l.x - door.x) > door.w / 2 + 0.3), 'beside the door');
  }
  const h = A.home, { spot } = h;
  const at = (dz) => ({ x: spot.x, z: spot.z + dz });
  const truck = { pos: at(20), boundR: 5 };
  g.vehicles = [truck];
  g.active = truck;
  run(h, 1);
  assert.equal(h.hearHorn(at(60)), false);
  assert.ok(Math.abs(h.arm.rotation.z) < 0.2);
  // through the real key handler
  g.input = { pressed: (k) => k === 'horn' };
  g.handleGlobalInput();
  run(h, 1);
  assert.ok(h.arm.rotation.z < -1.9, 'arm up');
  run(h, 4);
  assert.ok(Math.abs(h.arm.rotation.z) < 0.2, 'and down again');
  // a machine at the door: indoors before it arrives, no wave from there, back out afterwards
  const colliders = g.world.colliders.length;
  truck.pos = at(6);
  run(h, 0.75);
  assert.equal(h.resident.visible, false);
  assert.equal(h.hearHorn(truck.pos), false);
  truck.pos = at(20);
  run(h, 1);
  assert.equal(h.resident.visible, true);
  assert.ok(Math.hypot(h.resident.position.x - spot.x, h.resident.position.z - spot.z) < 1e-6);
  assert.equal(g.world.colliders.length, colliders);
  const pos = { x: spot.x, z: spot.z };
  assert.equal(g.world.collide(pos, 0.3), false, 'nothing solid where the resident stands');
}

// ---------- the finished house is a few meshes that look and count like the panels did ----------
for (const live of [true, false]) {
  const g = makeGame();
  if (live) g.jobs.start();
  const look = (p) => {
    p.group.updateMatrixWorld(true);
    const box = new Box3(), triangles = new Map();
    for (const m of shell(p)) {
      m.geometry.computeBoundingBox();
      box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
      // (the windows are lit in the same step)
      const key = m.material === M.windowGlass ? M.windowLit : m.material;
      const { index, attributes } = m.geometry;
      triangles.set(key, (triangles.get(key) || 0) + (index || attributes.position).count / 3);
    }
    return { box: [...box.min, ...box.max], triangles };
  };
  const rules = (p) => structuredClone({
    colliders: g.world.colliders.filter((c) => !c.store), solids: p.building.solids, stars: placementScore(p), save: { ...p.serialize(), st: 'done' },
    supports: p.placedSupports.map(({ el, ...s }) => ({ ...s, el: p.elements.indexOf(el) })),
  });
  for (const p of g.jobs.plots) {
    const label = `${p.id} ${live ? 'live' : 'restored'}`;
    const saved = { ph: p.phases.length - 1, el: p.phases.flatMap((x) => x.elements).map(() => 1), pf: p.phases.flatMap((x) => x.elements).map((_, i) => (i % 3 ? 1 : 0)) };
    const moveIn = p.moveIn;
    let before, kept, parts, freed = 0;
    p.moveIn = function () {
      before = look(this);
      kept = rules(this);
      parts = new Set(shell(this).map((m) => m.geometry));
      for (const geometry of parts) geometry.addEventListener('dispose', () => freed++);
      moveIn.call(this);
    };
    g.jobs.fastForward(p, saved, !live);
    if (live) {
      p.startFinish();
      g.jobs.update(0.6);
      g.jobs.update(2);
    }
    assert.equal(p.state, 'done', label);
    const after = look(p), now = shell(p);
    assert.ok(parts.size > 30 && now.length <= 14, `${label}: ${parts.size} parts became ${now.length}`);
    assert.equal(new Set(now.map((m) => m.material)).size, now.length, `${label}: one mesh per material`);
    assert.equal(freed, parts.size, `${label}: every single part is released`);
    after.box.forEach((v, i) => assert.ok(Math.abs(v - before.box[i]) < 1e-3, `${label}: same bounds`));
    assert.deepEqual(after.triangles, before.triangles, `${label}: same triangles in the same materials`);
    assert.equal(g.world.colliders.filter((c) => c.store).length, 2 * Object.keys(g.world.plotDecor).length, `${label}: the solid stores leave with the rest`);
    assert.deepEqual(rules(p), kept, `${label}: colliders, camera solids, supports, stars and save`);
    p.group.traverse((o) => {
      assert.ok(![M.ghost, M.ghostOk, M.ghostGold].includes(o.material), `${label}: no ghosts`);
      assert.ok(!parts.has(o.geometry), `${label}: no part left behind`);
    });
    assert.ok(p.elements.every((el) => !el.obj && !el.ghost));
    const house = p.house;
    p.moveIn();
    assert.equal(p.house, house, `${label}: merged once`);
  }
}

// A live final delivery gives us time to prepare the resident and the next pit.
{
  const g = makeGame();
  const [p, next] = g.jobs.plots;
  g.jobs.fastForward(p, { ph: p.phases.length - 1 }, false);
  g.uploads = new Uploads(g.scene);
  for (let i = 0; i < 30; i++) { g.jobs.update(1 / 60); g.uploads.update(); }
  const home = p.nextHome;
  assert.ok(home && !home.resident.visible && !g.uploads.queue.length);
  for (let i = 0; i < 45; i++) { g.jobs.update(1 / 60); g.uploads.update(); }
  const house = p.nextHouse;
  assert.ok(house && !house.parent && p.remaining() > 0);
  for (const el of p.activeElements()) p.place(el, false);
  const placed = p.buildHouse();
  meshes(placed).forEach((m, i) => {
    const a = m.geometry.attributes.position, b = meshes(house)[i].geometry.attributes.position;
    assert.equal(a.count, b.count);
    for (let k = 0; k < a.count; k++) {
      assert.equal(a.getX(k), b.getX(k));
      assert.equal(a.getY(k), b.getY(k));
      assert.equal(a.getZ(k), b.getZ(k));
    }
  });
  for (let i = 0; i < 90; i++) { g.jobs.update(1 / 60); g.uploads.update(); }
  const lines = next.preparedLines;
  assert.ok(lines && !lines.parent && !next.strings && next.state === 'locked');
  for (let i = 0; i < 60; i++) { g.jobs.update(1 / 60); g.uploads.update(); }
  assert.equal(p.home, home);
  assert.equal(p.house, house);
  assert.equal(next.strings, lines);
  assert.equal(lines.parent, next.group);
}

// ---------- the new meshes reach the GPU one mesh per frame, before the handover shows them ----------
for (const fps of [10, 30, 60]) {
  const g = makeGame();
  g.jobs.start();
  const [p, next] = g.jobs.plots;
  g.jobs.fastForward(p, { ph: p.phases.length - 1, el: p.phases.flatMap((x) => x.elements).map(() => 1) }, false);
  const { loader } = g.uploads = new Uploads(g.scene);
  const sent = new Set(), buffers = (root) => meshes(root).flatMap((m) => Object.values(m.geometry.attributes)).map((a) => a.data);
  const frame = () => {
    g.jobs.update(1 / fps);
    // Ground chunks and grass take priority for several frames after levelling.
    g.uploads.update(p.finishTimer >= 0.5 && p.finishTimer < 0.5 + 8 / fps);
    if (loader.visible) sent.add(loader.geometry.attributes.position.data);
  };
  assert.equal(loader.material.visible, false, 'uploads, but draws nothing');
  p.startFinish();
  while (p.state === 'finish') {
    assert.ok(p.finishTimer < 6, 'handover must make progress');
    if (p.garden) assert.equal(!!p.garden.parent, buffers(p.garden).every((a) => sent.has(a)) && !g.uploads.queue.length, 'the garden shows once it is uploaded');
    assert.ok(!p.nextHouse?.parent && p.elements.every((el) => el.obj.parent), 'the panels stand until the handover');
    frame();
  }
  for (const root of [p.house, p.garden, p.home.resident]) {
    assert.ok(root.parent && buffers(root).every((a) => sent.has(a)), `${fps} FPS: all there in time`);
    assert.equal(new Set(buffers(root)).size, meshes(root).length, 'one buffer per mesh');
  }
  assert.ok(!next.strings.parent);
  for (let i = 0; i < 30; i++) frame();
  assert.ok(next.strings.parent && !loader.visible && !g.uploads.queue.length);
  // string lines that are gone again before they were uploaded stay away
  g.jobs.plots[2].startDig();
  const { strings } = g.jobs.plots[2];
  g.jobs.plots[2].startPour();
  for (let i = 0; i < 30; i++) g.uploads.update();
  assert.equal(strings.parent, null);
}

// ---------- packed into one buffer the vertices stay the same, and the queue waits its turn ----------
{
  const uploads = new Uploads(new Scene()), root = new Group();
  const box = new BoxGeometry(1, 2, 3).toNonIndexed(), was = box.clone();
  root.add(new Mesh(box));
  let done = 0;
  uploads.add(root, () => done++);
  for (const [name, a] of Object.entries(was.attributes)) {
    const b = box.attributes[name];
    assert.deepEqual([b.count, b.itemSize], [a.count, a.itemSize]);
    for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) assert.equal(b.getComponent(i, c), a.getComponent(i, c), name);
  }
  uploads.update(true);
  assert.ok(!uploads.loader.visible && uploads.queue.length === 2, 'waits while the ground is sent');
  uploads.update();
  assert.ok(uploads.loader.visible && !done);
  uploads.update();
  assert.ok(!uploads.loader.visible && done === 1);

  // a changed piece of ground is one buffer too, with the right heights, normals and layers in it
  const T = new Terrain(32, 0.5);
  T.generate((x, z, out) => { out.h = x * 0.1; });
  T.buildMeshes(new MeshBasicMaterial(), new Group());
  const { position, normal, splat } = T.chunks[0].geometry.attributes, { version } = position.data;
  assert.equal(T.flush(), false);
  T.levelRect(-2, -2, 2, 2, (k) => { T.h[k] = 3; T.mat[k] = MAT.DIRT; });
  assert.equal(T.flush(), true);
  assert.ok(position.data === normal.data && normal.data === splat.data && position.data.version === version + 1);
  const mid = 32 * 65 + 32, edge = 5 * 65 + 5;
  assert.deepEqual([position.getX(mid), position.getY(mid), position.getZ(mid)], [0, 3, 0]);
  assert.deepEqual([normal.getY(mid), splat.getX(mid), splat.getY(mid), splat.getZ(mid)], [1, 0, 1, 1]);
  assert.deepEqual([splat.getX(edge), splat.getY(edge), splat.getW(edge)], [1, 0, 0]);
  assert.ok(normal.getX(edge) < 0 && Math.abs(Math.hypot(normal.getX(edge), normal.getY(edge), normal.getZ(edge)) - 1) < 1e-6);
}
