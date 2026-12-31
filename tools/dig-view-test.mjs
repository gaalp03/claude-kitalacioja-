// On Auto the digging view stands beside the arm: bucket and truck body stay in sight, checked against the
// excavator's real meshes over five assisted scoops at the first stand of every plot on every street.
// `--street=0` to `2` and `--plots=ABC` pick a part, `--report` prints the numbers. Run from
// tools/test-unit.mjs in processes of its own.
import assert from 'node:assert/strict';
import { Matrix4, PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { CameraRig } from '../src/core/camera.js';
import { wrapAngle } from '../src/core/util.js';
import { digView } from '../src/game/parking.js';
import { makeDocument } from './mini-dom.mjs';
import { boot } from './stand-world.mjs';

globalThis.document = makeDocument();
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const REPORT = process.argv.includes('--report'), only = arg('street'), ids = arg('plots') || 'ABCDEF';
const SIZES = [[1280, 720], [900, 510], [844, 390], [390, 844]];
const DT = 1 / 60, EVERY = 18, SCOOPS = 5, HIDDEN = 0.3, CROWN = 2.2, DOME = 2, still = { dx: 0, dy: 0, wheel: 0 };
const ray = new Raycaster(), dir = new Vector3(), flat = new Vector3(), at = new Vector3(), body = new Vector3();
const failed = [], expect = (ok, what) => { if (!ok) failed.push(what); };

function covered(meshes, from, to) {
  dir.subVectors(to, from);
  ray.far = dir.length() - 0.05;
  ray.set(from, dir.normalize());
  return meshes.some((mesh) => ray.intersectObject(mesh, false).length > 0);
}
const inPicture = (camera, p) => {
  flat.copy(p).project(camera);
  return Math.abs(flat.x) <= 1 && Math.abs(flat.y) <= 1 && flat.z < 1;
};
// The trees around as they are planted, bushes aside, with the height of their tops.
function crowns(g, { x, z }) {
  const near = g.world.colliders.filter((c) => c.tree && Math.hypot(c.x - x, c.z - z) < 45), out = [], m = new Matrix4();
  g.world.group.traverse((o) => {
    if (!o.isInstancedMesh) return;
    o.geometry.boundingBox || o.geometry.computeBoundingBox();
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m);
      const [px, py, pz] = m.elements.slice(12), t = near.find((c) => Math.hypot(c.x - px, c.z - pz) < 0.01);
      if (t) out.push({ x: px, z: pz, top: py + o.geometry.boundingBox.max.y * m.elements[5] });
    }
  });
  assert.equal(out.length, near.length, 'every tree found');
  return out;
}
// Does the sightline pass through the crown of a tree? The crown is round at the top: a dome over its last metres.
const treeNear = (trees, a, b) => trees.some((t) => {
  const dx = b.x - a.x, dz = b.z - a.z, k = Math.min(1, Math.max(0, ((t.x - a.x) * dx + (t.z - a.z) * dz) / (dx * dx + dz * dz)));
  const below = Math.min(1, (t.top - a.y - (b.y - a.y) * k) / DOME);
  return below > 0 && Math.hypot(a.x + dx * k - t.x, a.z + dz * k - t.z) < CROWN * Math.sqrt(1 - (1 - below) ** 2);
});

function pit(street, i) {
  const g = boot({}, { street }), J = g.jobs;
  g.settings.follow = true;
  g.finds = null;
  if (i) { // the first one starts where the machines stand in a new valley
    for (const p of J.plots.slice(0, i)) { p.state = 'finish'; J.fastForward(p, { ph: 9, el: [] }, true); }
    J.current = i;
    J.plot.startDig();
    J.upNext = 'bring';
    g.crane.place(20, 0, 0);
    g.bringMachines();
    g.startDigging();
  }
  J.spoilNeeded = () => 1; // the trips to the yard are another test
  assert.equal(g.excavator.mode, 'dig', 'starts out digging');
  const run = { g, v: g.excavator, now: 5000, edge: false, views: [] };
  g.input.consume = (n) => n === 'action' && run.edge && !(run.edge = false);
  return run;
}
function addView(run, w, h) {
  const { g, v } = run, rig = g.rig = new CameraRig(new PerspectiveCamera(58, w / h, 0.22, 900), g.world.terrain);
  rig.buildings = [...g.world.houses, ...g.jobs.plots.map((p) => p.building)];
  const mode = v.mode;
  g.enterVehicle(v, true);
  v.mode = mode;
  const r = { rig, size: `${w}x${h}`, n: 0, hidden: 0, bucket: 0, bed: 0, tree: 0, corners: 0 };
  run.views.push(r);
  return r;
}
function tick(run, mouse = still) {
  const { g } = run;
  if (g.truck.load() > 4) g.truck.heap.clear();
  g.step(DT);
  g.jobs.update(DT);
  run.now += DT * 1000;
  const f = g.focusInfo();
  for (const { rig } of run.views) rig.update(DT, mouse, f, run.now);
  return f;
}
const press = (run, on) => { run.edge = on && !run.g.input.held; run.g.input.held = on; };
const seconds = (run, s) => { for (let n = 0; n < s / DT; n++) tick(run); };
const off = (rig, f) => wrapAngle(rig.yaw - f.heading - Math.PI);

function scoops(street, i) {
  const run = pit(street, i), { g, v } = run, p = g.jobs.plot, name = `street ${street + 1} ${p.id}`;
  for (const [w, h] of SIZES) addView(run, w, h);
  const trees = crowns(g, v.pos);
  const machines = [], own = new Set(), sides = new Set();
  v.bucket.traverse((o) => own.add(o));
  for (const m of [v, g.truck]) m.root.traverseVisible((o) => { if (o.isMesh && !own.has(o)) machines.push(o); });
  let n = 0, last = 'idle';
  press(run, true);
  for (let k = 0; n < SCOOPS; k++) {
    assert.ok(k < 90 / DT, `${name}: five scoops in 90 s, not ${n}`);
    const yaws = run.views.map((r) => r.rig.yaw), first = run.views[0].rig.first, f = tick(run), { state } = v.assist;
    sides.add(f.beside);
    if (last === 'dump' && state !== 'dump') n++;
    last = state;
    run.views.forEach((r, j) => {
      if (!first) expect(Math.abs(wrapAngle(r.rig.yaw - yaws[j])) / DT < 1.1 * 2.6, `${name}, ${r.size}: the view turns calmly`);
    });
    if (first) for (const r of run.views) assert.ok(Math.abs(off(r.rig, f) - f.beside) < 1e-9, `${name}: starts beside the arm`);
    if (k % EVERY) continue;
    v.root.updateMatrixWorld(true);
    g.truck.root.updateMatrixWorld(true);
    const t = v._teeth(), b = v.assist.bed();
    at.set(t.x, t.y + 0.4, t.z);
    body.set(b.x, b.rim - 1, b.z);
    let from = null, hides = false, tree = false;
    for (const r of run.views) {
      const cam = r.rig.camera;
      cam.updateMatrixWorld(true);
      if (!from?.equals(cam.position)) { // the wide screens share one place
        from = cam.position;
        hides = covered(machines, from, at);
        tree = treeNear(trees, from, v.pos) || treeNear(trees, from, at);
      }
      r.n++;
      if (hides) r.hidden++;
      if (tree) r.tree++;
      if (!inPicture(cam, at)) r.bucket++;
      if (!inPicture(cam, body)) r.bed++;
      for (const x of [-1, 1]) for (const z of [-1, 1]) {
        if (!inPicture(cam, dir.set(p.def.x + x * p.pit.hx, p.lotLevel, p.def.z + z * p.pit.hz))) r.corners += 0.25;
      }
    }
  }
  const share = (r, k) => Math.round(r[k] / r.n * 100);
  if (REPORT) console.log(name.padEnd(12), [...sides].join(), run.views.map((r) => `${r.size} hidden ${share(r, 'hidden')}% out ${r.bucket}/${r.bed} tree ${share(r, 'tree')}% corners ${share(r, 'corners')}%`).join(' | '));
  expect(sides.size === 1 && Math.abs([...sides][0]) > 0.4, `${name}: one side for the whole stand (${[...sides]})`);
  for (const r of run.views) {
    const what = `${name}, ${r.size}`;
    expect(r.n > 100, `${what}: ${r.n} samples`);
    expect(r.hidden / r.n <= HIDDEN, `${what}: the machines hide the bucket in ${r.hidden} of ${r.n}`);
    expect(!r.bucket, `${what}: the bucket leaves the picture ${r.bucket} times`);
    expect(!r.bed, `${what}: the truck body leaves the picture ${r.bed} times`);
    expect(!r.tree, `${what}: a tree in front in ${r.tree} of ${r.n}`);
  }
}

// everything that keeps its own view
function others() {
  const run = pit(0, 0), { g, v } = run, r = addView(run, 1280, 720), { rig } = r;
  let f = tick(run);
  assert.equal(f.beside, -0.65, 'past the cab');
  // dragged: exactly by the drag, left alone for 1.8 s, then back beside the arm
  tick(run, { dx: 200, dy: 0, wheel: 0 });
  const turned = rig.yaw;
  assert.ok(Math.abs(off(rig, f) + 0.65 + 1.1) < 1e-6);
  seconds(run, 1.7);
  assert.equal(rig.yaw, turned, 'the turned view stays');
  seconds(run, 6);
  assert.ok(Math.abs(off(rig, f) + 0.65) < 0.01, 'and drifts back');
  const view = v._view, { at: mid } = view;
  assert.ok(tick(run).between === mid && v._view === view, 'the same objects every frame');
  // following switched off: never turns, usual centre
  g.settings.follow = false;
  rig.setOrbitBehind(v.heading, v.camDist);
  rig.snap();
  tick(run);
  assert.ok(Math.abs(off(rig, f)) < 1e-9 && rig.frameX === 0 && rig.frameZ === 0, 'camera does not follow');
  g.settings.follow = true;
  // by hand: straight behind the arm, as ever
  for (const scheme of ['simple', 'pro']) {
    v.controlScheme = scheme;
    f = tick(run);
    assert.equal(f.beside, undefined, scheme);
    seconds(run, 8);
    assert.ok(Math.abs(off(rig, f)) < 0.01 && rig.frameX === 0 && rig.frameZ === 0 && rig.back === 1, `${scheme}: behind the arm`);
  }
  v.controlScheme = 'assist';
  v.setMode('drive');
  assert.equal(tick(run).beside, undefined, 'driving');
  // the cab does not know about it
  v.setMode('dig');
  const [a, b] = [0, 1].map(() => new CameraRig(new PerspectiveCamera(58, 16 / 9, 0.22, 900), g.world.terrain));
  a.mode = b.mode = 'cab';
  for (let n = 0; n < 60; n++) {
    f = g.focusInfo();
    a.update(DT, still, f, 9e5);
    b.update(DT, still, { ...f, beside: 0, between: null }, 9e5);
  }
  assert.ok(a.camera.position.equals(b.camera.position) && a.camera.quaternion.equals(b.camera.quaternion), 'cab view');
  // a tree on that side only sends the view to the other one, and it is chosen again at the next stand
  const plot = g.jobs.plot, { x, z } = v.pos, h = v.heading, tree = (k) => ({ tree: true, r: 0.4, x: x - 9 * Math.sin(h + k), z: z - 9 * Math.cos(h + k) });
  assert.equal(digView(plot, [], x, z, h), -0.65);
  assert.equal(digView(plot, [tree(-0.65)], x, z, h), 0.45);
  assert.equal(digView(plot, [tree(0.45), tree(-0.65)], x, z, h), -0.65);
  g.world.colliders.push(tree(-0.65));
  assert.equal(g.focusInfo().beside, -0.65, 'not while it stands there');
  v.pos.x += 0.6;
  assert.equal(g.focusInfo().beside, 0.45, 'chosen again');
  // the truck away: no pull towards it
  g.truck.place(60, 60, 0);
  f = g.focusInfo();
  assert.ok(f.between.x === plot.def.x && f.between.z === plot.def.z);
}

for (const street of only ? [+only] : [0, 1, 2]) {
  for (const id of ids) scoops(street, 'ABCDEF'.indexOf(id));
  if (!street && ids.includes('A')) others();
}
assert.deepEqual([...new Set(failed)], []);
console.log('dig view passed');
