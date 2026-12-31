// While the slab is poured the camera stands beside the cab: chute, stream and landing spot are clear of the
// mixer's own drum and cab, checked against its real meshes on every plot, backed up from the road as marked.
// `--street2` / `--street3` pick the street, `--report` prints the numbers. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { CameraRig, SLAB_ANGLE } from '../src/core/camera.js';
import { wrapAngle } from '../src/core/util.js';
import { makeDocument } from './mini-dom.mjs';
globalThis.document = makeDocument();
const { boot } = await import('./stand-world.mjs');

const REPORT = process.argv.includes('--report');
const SIZES = [[1280, 720], [844, 390], [390, 844]];
const DT = 1 / 60, still = { dx: 0, dy: 0, wheel: 0 };
const ray = new Raycaster(), dir = new Vector3(), flat = new Vector3();
const g = boot({}), m = g.mixer, J = g.jobs;
const c = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 } };
g.input = { fleetIndex: null, lastDevice: 'keyboard', keyLabel: (k) => k, axis: (n) => c[n], down: () => false, consume: () => false, fingerOn: () => false };
g.settings.follow = true;
g.active = m;
m.occupied = true;
g.excavator.place(-60, 38, 0);
g.truck.place(-70, 38, 0);
g.crane.place(-66, 48, 0);
const buildings = [...g.world.houses, ...J.plots.map((p) => p.building)];

let now = 5000, rigs = [];
const watch = (yaw) => rigs = SIZES.map(([w, h]) => {
  const rig = new CameraRig(new PerspectiveCamera(58, w / h, 0.22, 900), g.world.terrain);
  rig.buildings = buildings;
  rig.setOrbitBehind(yaw - Math.PI, m.camDist);
  return Object.assign(rig, { size: `${w}x${h}`, n: 0, hidden: 0, out: 0, turns: 0, lastSide: 0, lastLook: -1e9 });
});
g.rig = { buildings, shake: 0 };
function step(mouse = still) {
  g.time += DT;
  now += DT * 1000;
  m.update(DT, g.input);
  g.dirt.update(DT);
  const f = g.focusInfo();
  for (const rig of rigs) {
    rig.update(DT, mouse, f, now);
    if (rig.slabSide && rig.lastSide && rig.slabSide !== rig.lastSide) rig.turns++;
    if (rig.slabSide) rig.lastSide = rig.slabSide;
  }
  return f;
}
const seconds = (s, mouse) => { for (let i = 0; i < s / DT; i++) step(mouse); };
const idle = () => { for (const a of Object.values(c)) a.x = a.y = 0; };
const off = (rig) => wrapAngle(rig.yaw - m.heading);

// everything of the mixer but the chute itself
const body = [];
m.root.traverse((o) => {
  if (!o.isMesh) return;
  for (let q = o; q; q = q.parent) if (q === m.chutePivot || !q.visible) return;
  body.push(o);
});
const covered = (from, to) => {
  dir.subVectors(to, from);
  ray.far = dir.length() - 0.05;
  ray.set(from, dir.normalize());
  return body.some((o) => ray.intersectObject(o, false).length);
};
const end = new Vector3(), land = new Vector3();
function look(resting) {
  m.root.updateMatrixWorld(true);
  m.chuteEnd.getWorldPosition(end);
  land.set(m._landing.x, m._landing.y, m._landing.z);
  for (const rig of rigs) {
    rig.n++;
    if (covered(rig.camera.position, end) || covered(rig.camera.position, land)) rig.hidden++;
    rig.camera.updateMatrixWorld();
    for (const p of [end, land]) {
      flat.copy(p).project(rig.camera);
      if (Math.abs(flat.x) > 0.7 || flat.y < (resting && rig.camera.aspect < 0.9 ? -0.16 : -0.45) || // (above the prompt, which is there before pouring)
        flat.y > 0.5) { rig.out++; break; }
    }
  }
}
function open(i) {
  const p = J.plots[i];
  J.current = i;
  if (p.state === 'locked') p.startDig();
  g.clearExcavation(p);
  p.startPour();
  return p;
}
// backed up from the road until the mark is green
function backUp(p) {
  const { x, z, access } = p.def, h = Math.round(Math.atan2(access.x - x, access.z - z) / (Math.PI / 2)) * Math.PI / 2;
  const edge = Math.abs(Math.sin(h)) > 0.5 ? p.pit.hx : p.pit.hz, d = edge + 13;
  idle();
  m.resetTools();
  m.load = 6;
  m.speed = 0;
  m.place(x + Math.sin(h) * d, z + Math.cos(h) * d, h);
  watch(h); // reversing leaves the camera in front of the cab
  c.move.y = -0.7;
  for (let i = 0; Math.hypot(m.pos.x - x, m.pos.z - z) > edge + 7.1; i++) {
    assert.ok(i < 900, p.id + ': gets there');
    step();
  }
  idle();
  seconds(1.5);
  assert.equal(m.aimCue, 'pour', p.id + ': stands as marked');
}

for (let i = 0; i < J.plots.length; i++) {
  const p = open(i), at = `plot ${p.id}`;
  backUp(p);
  assert.ok(m.slab === p && rigs.every((r) => r.slabSide), at + ': the view of the slab');
  seconds(2.5);
  for (const rig of rigs) assert.ok(Math.abs(Math.abs(off(rig)) - SLAB_ANGLE) < 0.05, `${at} ${rig.size}: settled at ${off(rig)}`);
  for (const rig of rigs) assert.equal(m._slabView[rig.slabSide < 0 ? 'left' : 'right'], 0, at + ': no tree, house or machine in the way');
  for (const rig of rigs) rig.n = rig.out = rig.hidden = 0;
  look(true);
  // pour, with the chute swung to both sides and back
  c.tool.y = 1;
  const swing = [0, 0.5, -0.5, 0.9, -0.9, 0];
  for (const yaw of swing) {
    m.load = 6; // (one drum and one slab are not enough for all of it)
    p.poured = 0;
    for (let k = 0; Math.abs(m.chuteYaw - yaw) > 0.04; k++) { assert.ok(k < 240); c.aux.x = m.chuteYaw < yaw ? -1 : 1; step(); if (k % 6 === 0) look(false); }
    c.aux.x = 0;
    for (let k = 0; k < 60; k++) { step(); if (k % 6 === 0) look(k > 29); }
  }
  c.tool.y = 0;
  for (const rig of rigs) {
    const share = rig.hidden / rig.n, line = `${at} ${rig.size}: side ${rig.slabSide}, hidden ${Math.round(share * 100)}%, out of the picture ${rig.out} of ${rig.n}`;
    if (REPORT) console.log(line);
    assert.ok(share <= 0.1, line);
    assert.equal(rig.out, 0, line);
    assert.equal(rig.turns, 0, at + ': one side for the whole pour');
  }

  // five short shunts: forward and back again
  const side = rigs.map((r) => r.slabSide);
  let widest = 0;
  p.poured = 0;
  m.load = 6;
  for (let n = 0; n < 5; n++) for (const y of [0.7, -0.7]) {
    const { x, z } = m.pos;
    c.move.y = y;
    for (let k = 0; Math.hypot(m.pos.x - x, m.pos.z - z) < 1.6; k++) { assert.ok(k < 400, at + ': shunts'); step(); for (const r of rigs) widest = Math.max(widest, Math.abs(Math.abs(off(r)) - SLAB_ANGLE)); }
    idle();
    seconds(1);
  }
  assert.ok(widest < 0.1, `${at}: the view stays put while shunting (${widest})`);
  assert.deepEqual(rigs.map((r) => r.slabSide), side);

  // a drag takes over at once and stays, and driving off returns to the view from behind
  const before = rigs.map((r) => r.yaw);
  step({ dx: 90, dy: 0, wheel: 0 });
  rigs.forEach((r, k) => assert.ok(Math.abs(wrapAngle(r.yaw - before[k] + 90 * 0.0055)) < 1e-9, at + ': the drag'));
  const own = rigs.map((r) => r.yaw);
  c.tool.y = 1;
  seconds(4);
  c.tool.y = 0;
  assert.deepEqual(rigs.map((r) => r.yaw), own, at + ': the player\'s own angle');
  c.move.y = 1;
  for (let k = 0; m.speed < 3.2 && k < 400; k++) step();
  assert.ok(m.speed > 3 && !m.slab && rigs.every((r) => !r.slabSide), at + ': driving off');
  idle();
}

// ---------- when it comes and goes ----------
{
  const p = open(0), { x, z } = p.def;
  backUp(p);
  const spot = [m.pos.x, m.pos.z, m.heading];
  const put = (px, pz, h, load = 6) => { idle(); m.resetTools(); m.aiming = false; m.speed = 0; m.load = load; m.place(px, pz, h); return step(); };
  assert.ok(put(...spot).slab);
  assert.equal(put(...spot, 0).slab, undefined, 'an empty drum');
  assert.equal(put(x + Math.sin(spot[2]) * 22, z + Math.cos(spot[2]) * 22, spot[2]).slab, undefined, 'on the road');
  assert.equal(put(spot[0], spot[1], spot[2] + Math.PI).slab, undefined, 'nose first');
  p.state = 'cure';
  assert.equal(put(...spot).slab, undefined, 'a finished slab');
  p.state = 'pour';
  // the last of the load, or a slab that is full: the picture stays
  assert.ok(put(...spot).slab);
  m.load = 0;
  assert.ok(step().slab, 'the drum has just run empty');
  p.state = 'cure';
  assert.ok(step().slab, 'the slab has just filled up');
  p.state = 'pour';
  // the camera behind the player's back turned off: no turn and no shift
  g.settings.follow = false;
  put(...spot);
  watch(1);
  seconds(1);
  assert.ok(rigs.every((r) => r.yaw === wrapAngle(1) && !r.frameX && !r.frameZ), 'following switched off');
  g.settings.follow = true;
  // back in the seat at the formwork: there at once
  put(...spot);
  watch(spot[2] + Math.PI);
  step();
  assert.ok(rigs.every((r) => Math.abs(Math.abs(off(r)) - SLAB_ANGLE) < 1e-6), 'a cut starts in the right place');
  // something on one side sends it to the other; with nothing there it takes the short way
  for (const s of [-1, 1]) {
    put(...spot);
    watch(spot[2] + s * 0.2);
    step();
    assert.ok(rigs.every((r) => r.slabSide === s), 'the short way');
    const yaw = spot[2] + s * SLAB_ANGLE, tree = { tree: true, r: 0.4, x: m._landing.x + 8 * Math.sin(yaw), z: m._landing.z + 8 * Math.cos(yaw) };
    g.world.colliders.push(tree);
    put(...spot);
    watch(spot[2] + s * 0.2);
    step();
    g.world.colliders.pop();
    assert.ok(rigs.every((r) => r.slabSide === -s), 'round a tree');
    // another machine close to the formwork is as good as a tree
    g.excavator.place(m._landing.x + 4 * Math.sin(yaw), m._landing.z + 4 * Math.cos(yaw), 0);
    put(...spot);
    watch(spot[2] + s * 0.2);
    step();
    g.excavator.place(-60, 38, 0);
    assert.ok(rigs.every((r) => r.slabSide === -s), 'round the excavator');
  }
}
console.log('pour view passed');
