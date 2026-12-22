// The chase camera gives way to houses. Checked against the real wall and roof meshes with a raycaster,
// not against the simplified solids the camera itself uses. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Group, PerspectiveCamera, Quaternion, Raycaster, Vector3 } from 'three';
import { CameraRig } from '../src/core/camera.js';
import { makeRng } from '../src/core/util.js';
import { DESIGNS } from '../src/game/designs.js';
import { buildElement } from '../src/game/elements.js';
import { simpleHouse } from '../src/world/props.js';
import { elementSolid, houseSolids } from '../src/world/sightline.js';
import { PLOTS } from '../src/world/layout.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const DT = 1 / 60;
const flat = { heightAt: () => 0 };
const still = { dx: 0, dy: 0, wheel: 0 };
const TRUCK = { x: 1, z0: -3.8, z1: 4.3 };

// a plot built up to and including `phases` phases, one element short of that if `partial`
function plotHouse(id, phases = 99, partial = false) {
  const def = PLOTS.find((p) => p.id === id), design = DESIGNS[def.design];
  const els = design.phases().slice(0, phases).flatMap((p) => p.elements);
  if (partial) els.pop();
  const mesh = new Group(), solids = [];
  for (const e of els) {
    const c = Math.cos(def.yaw), s = Math.sin(def.yaw), [lx, y, lz] = e.pos;
    const slot = { x: def.x + lx * c + lz * s, y: 0.15 + y, z: def.z - lx * s + lz * c, yaw: def.yaw + e.yaw };
    const { group } = buildElement(e, design);
    group.position.set(slot.x, slot.y, slot.z);
    group.rotation.y = slot.yaw;
    mesh.add(group);
    solids.push(elementSolid(e, slot));
  }
  mesh.updateMatrixWorld(true);
  return { mesh, W: design.W, D: design.D, b: { x: def.x, z: def.z, r: Math.hypot(design.W, design.D) / 2 + 1, solids } };
}
function neighbour(style) {
  const hs = simpleHouse(makeRng(5), style), x = 10, z = -80, yaw = 0.4;
  hs.group.position.set(x, 0, z);
  hs.group.rotation.y = yaw;
  hs.group.updateMatrixWorld(true);
  return { mesh: hs.group, W: hs.w, D: hs.d, b: { x, z, r: Math.hypot(hs.w, hs.d) / 2 + 1, solids: houseSolids(hs, x, 0, z, yaw) } };
}

function makeRig(houses, w = 1280, h = 720) {
  const rig = new CameraRig(new PerspectiveCamera(58, w / h, 0.22, 900), flat);
  rig.buildings = houses.map((x) => x.b);
  rig.setOrbitBehind(0, 13);
  rig.lastLook = 1e9; // the camera only turns when told to
  return rig;
}
const truckAt = (x, z, heading) => {
  const pos = new Vector3(x, 0, z);
  return { pos, heading, speed: 0, height: 2.8, follow: true, body: { pos, heading, extent: TRUCK } };
};

const ray = new Raycaster(), dir = new Vector3();
function covered(mesh, from, to) {
  dir.subVectors(to, from);
  ray.far = dir.length();
  ray.set(from, dir.normalize());
  return ray.intersectObject(mesh, true).length > 0;
}
const corners = (f) => [0, 1, 2, 3].map((i) => {
  const c = Math.cos(f.heading), s = Math.sin(f.heading), x = i & 1 ? 0.95 : -0.95, z = i & 2 ? 4.2 : -3.7;
  return new Vector3(f.pos.x + x * c + z * s, 0.7, f.pos.z - x * s + z * c);
});

// runs `frames` frames, `each` moves things; the line to the machine stays free and the distance smooth
function watch(what, rig, house, f, frames, each) {
  let last = null, nearest = Infinity;
  for (let i = 0; i < frames; i++) {
    each(i);
    rig.update(DT, still, f, 0);
    const d = rig.camera.position.distanceTo(rig.smoothTarget);
    if (last !== null) assert.ok(Math.abs(d - last) <= 0.5 + 1e-6, `${what}: distance jumps ${last} -> ${d} in frame ${i}`);
    last = d;
    nearest = Math.min(nearest, d);
    assert.ok(!covered(house.mesh, rig.smoothTarget, rig.camera.position), `${what}: behind or inside the house in frame ${i} (yaw ${rig.yaw}, ${d} m)`);
  }
  return nearest;
}

const houses = {
  'Birch House': plotHouse('C'), 'ground-floor walls': plotHouse('C', 1, true), 'one roof half': plotHouse('C', 4, true),
  'Hilltop Villa': plotHouse('F'), 'Corner Garage': plotHouse('B'), neighbour: neighbour(0), 'tall neighbour': neighbour(1),
};

for (const [name, house] of Object.entries(houses)) {
  const { x, z } = house.b, r = Math.hypot(house.W, house.D) / 2;
  let nearest = Infinity;
  // parked close by, the player looks all the way round, at several heights
  for (const gap of [2, 5]) for (const pitch of [0.05, 0.42, 0.9]) for (const speed of [1, -2.5]) {
    const rig = makeRig([house]), f = truckAt(x + 0.6 * (r + gap), z + 0.8 * (r + gap), 1);
    rig.pitch = pitch;
    nearest = Math.min(nearest, watch(`${name}, looking round, ${gap} m, pitch ${pitch}`, rig, house, f, Math.ceil(2 * Math.PI / Math.abs(speed) / DT), () => { rig.yaw += speed * DT; }));
  }
  assert.ok(nearest < 9, `${name}: the camera did pull in (${nearest})`);
  // a lap around the house: camera held in one direction, and turning with the truck
  for (const follow of [false, true]) {
    const rig = makeRig([house]), f = truckAt(0, 0, 0), R = r + 3.5;
    watch(`${name}, a lap${follow ? ' with the camera behind' : ''}`, rig, house, f, Math.ceil(2 * Math.PI * R / 8 / DT), (i) => {
      const a = i * DT * 8 / R;
      f.pos.set(x + Math.sin(a) * R, 0, z + Math.cos(a) * R);
      f.heading = f.body.heading = a + Math.PI / 2;
      if (follow) rig.yaw = f.heading + Math.PI;
    });
  }
}

// the lower, wider view at speed gives way just the same, also while it opens and closes on the lap
for (const [name, house] of Object.entries(houses)) {
  const { x, z } = house.b, R = Math.hypot(house.W, house.D) / 2 + 3.5;
  const rig = makeRig([house]), f = truckAt(0, 0, 0);
  f.follow = false;
  f.body.drive = { maxSpeed: 15 };
  rig.lastLook = -1e9;
  let a = 0, most = 0;
  watch(`${name}, a lap at speed`, rig, house, f, 900, (i) => {
    f.speed = 5.5 + 4 * Math.sin(i * DT * 0.8);
    a += f.speed * DT / R;
    f.pos.set(x + Math.sin(a) * R, 0, z + Math.cos(a) * R);
    f.heading = f.body.heading = a + Math.PI / 2;
    rig.yaw = f.heading + Math.PI;
    most = Math.max(most, rig.cruise);
  });
  assert.ok(a > 2 * Math.PI || R > 11, `${name}: all the way round`);
  assert.ok(most > 0.9, `${name}: the speed view was on (${most})`);
}

// the report: Birch House finished, the truck in front of it facing the road
for (const [w, h] of [[1280, 720], [900, 510], [390, 844]]) {
  const house = houses['Birch House'], rig = makeRig([house], w, h), f = truckAt(26, -13, 0);
  for (let i = 0; i < 120; i++) rig.update(DT, still, f, 0);
  for (const p of [rig.smoothTarget, ...corners(f)]) assert.ok(!covered(house.mesh, p, rig.camera.position), `${w}x${h}: a part of the truck is covered`);
  const placed = rig.camera.position.clone();
  // once clear it eases all the way back to the normal place
  const free = makeRig([], w, h);
  f.pos.z = 12;
  for (let i = 0; i < 400; i++) { rig.update(DT, still, f, 0); free.update(DT, still, f, 0); }
  assert.ok(rig.camera.position.distanceTo(free.camera.position) < 1e-6 && !rig.yielding);
  assert.ok(placed.distanceTo(new Vector3(26, 2.8, -13)) > 6, `${w}x${h}: no closer than needed`);
}

// out in the open, and in the cab and hook views, nothing differs from a camera that knows no houses
{
  const house = houses['Birch House'], a = makeRig([house]), b = makeRig([]);
  const f = truckAt(26, 14, 0);
  f.cab = { pos: new Vector3(26, 2.5, -15), quat: new Quaternion() };
  f.hook = { from: new Vector3(26, 14, -24), at: new Vector3(26, 3, -24) };
  const same = () => a.camera.position.equals(b.camera.position) && a.camera.quaternion.equals(b.camera.quaternion);
  for (let i = 0; i < 300; i++) {
    const mouse = { dx: i % 7, dy: i % 3 - 1, wheel: i % 40 === 0 ? (i < 150 ? 1 : -1) : 0 };
    for (const rig of [a, b]) rig.update(DT, mouse, f, i * 16);
    assert.ok(same(), 'orbit and zoom in the open');
  }
  f.pos.z = -13;
  for (const mode of ['cab', 'hook']) {
    a.mode = b.mode = mode;
    for (let i = 0; i < 60; i++) for (const rig of [a, b]) rig.update(DT, { dx: 3, dy: 1, wheel: 0 }, f, i * 16);
    assert.ok(same(), mode);
  }
  // the wheel still works beside a house: zooming in below the limit is exact
  a.mode = 'orbit';
  a.snap();
  a.yaw = Math.PI;
  a.pitch = 0.42;
  a.distTarget = 5;
  for (let i = 0; i < 300; i++) a.update(DT, still, f, 0);
  assert.ok(Math.abs(a.camera.position.distanceTo(a.smoothTarget) - 5) < 0.01);
}

// a flick of the mouse may cut, but never leaves the camera behind the wall
{
  const house = houses['Birch House'], rig = makeRig([house]), f = truckAt(26, -17, Math.PI / 2);
  rig.yaw = 0;
  for (let i = 0; i < 30; i++) rig.update(DT, still, f, 0);
  for (let i = 0; i < 10; i++) {
    rig.yaw += Math.PI / 10;
    rig.update(DT, still, f, 0);
    assert.ok(!covered(house.mesh, rig.smoothTarget, rig.camera.position), 'flick');
  }
}

// crane work: a load picked up behind the house stays in sight and in the picture from every side
for (const [w, h] of [[1280, 720], [390, 844]]) {
  const house = houses['Birch House'], rig = makeRig([house], w, h), body = { pos: new Vector3(26, 0, -14), heading: 0, extent: TRUCK };
  const hook = new Vector3(33, 4.5, -29), load = { pos: new Vector3(33, 0.4, -29), built: { top: 2.7 } };
  const f = { pos: new Vector3(), heading: 0, speed: 0, height: 1, body, lift: { hook, load } };
  f.pos.set((26 + 33) / 2, 4.5, (-14 - 29) / 2);
  rig.setOrbitBehind(0, 18);
  const open = makeRig([], w, h); // the same view without a house: a narrow picture misses the hook from the side anyway
  open.setOrbitBehind(0, 18);
  const outside = (r) => {
    r.camera.updateMatrixWorld(true);
    const p = hook.clone().project(r.camera);
    return Math.abs(p.x) > 1 || Math.abs(p.y) > 1;
  };
  let hidden = 0, lost = 0, n = 0, last = null;
  for (let i = 0; i < 720; i++) {
    rig.yaw = open.yaw += Math.PI * 2 / 720;
    rig.update(DT, still, f, 0);
    open.update(DT, still, f, 0);
    n++;
    if (covered(house.mesh, hook, rig.camera.position)) hidden++;
    if (outside(rig) && !outside(open)) lost++;
    const d = rig.camera.position.distanceTo(rig.smoothTarget);
    if (last !== null) assert.ok(Math.abs(d - last) < 0.5);
    last = d;
  }
  assert.equal(hidden, 0, `${w}x${h}: hook hidden in ${hidden} of ${n} views`);
  // turning brings the hook in at the edge of a narrow picture: a few frames for the camera to come down
  assert.ok(lost <= (w > h ? 0 : 12), `${w}x${h}: hook out of the picture in ${lost} of ${n} views`);
}

// Both crane control schemes publish actual slew velocity. Mouse, touch and
// right-stick look all reach the rig as dx/dy deltas.
for (const fps of [30, 60]) for (const speed of [.26, -.51]) {
  const rig = makeRig([]);
  rig.lastLook = 0;
  const lift = { hook: new Vector3(0, 3, 8), vel: { slew: speed } };
  const f = { pos: new Vector3(), heading: 0, speed: 0, height: 1, lift, follow: true };
  let now = 3000;
  function tick(mouse = still) {
    const before = rig.yaw;
    f.heading += lift.vel.slew / fps;
    rig.update(1 / fps, mouse, f, now += 1000 / fps);
    assert.ok(Math.abs(rig.yaw - before) <= 1.2 * Math.PI / 180 * 60 / fps);
  }
  for (let i = 0; i < Math.round(Math.PI * fps / Math.abs(speed)); i++) tick();
  lift.vel.slew = 0;
  for (let i = 0; i < 4 * fps; i++) tick();
  assert.ok(Math.cos(rig.yaw - f.heading - Math.PI) > Math.cos(25 * Math.PI / 180));
  lift.vel.slew = speed;
  for (const mouse of [{ dx: 2, dy: 0 }, { dx: 0, dy: -2 }, { dx: -.4, dy: .3 }]) {
    tick(mouse);
    const held = rig.yaw;
    for (let i = 1; i < 1.8 * fps; i++) tick();
    assert.equal(rig.yaw, held);
  }
  f.follow = false;
  const held = rig.yaw;
  for (let i = 0; i < fps * 3; i++) tick();
  assert.equal(rig.yaw, held);
}

{
  const { Crane } = await import('../src/vehicles/crane.js');
  const crane = Object.create(Crane.prototype);
  const el = { state: 'laydown', pos: new Vector3(), yaw: Math.PI / 2,
    slot: { x: 10, z: 0, yaw: 0 }, built: { lift: new Vector3(0, 1, 2) } };
  const plot = { elements: [el] };
  crane.game = { jobs: { plotNear: () => plot } };
  crane.hook = new Vector3(3.5, 5, 0);
  assert.ok(crane.nearLiftTarget());
  crane.hook.x += .01;
  assert.ok(!crane.nearLiftTarget());
  el.state = 'hooked';
  crane.load = el;
  crane.hook.set(10, 5, 0);
  assert.ok(crane.nearLiftTarget());
  crane.hook.z = 3.5;
  assert.ok(crane.nearLiftTarget());
  crane.hook.z += .01;
  assert.ok(!crane.nearLiftTarget());
}
