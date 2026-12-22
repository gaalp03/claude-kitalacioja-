// Easy crane controls belong to the crane, not to the camera: W/S along the boom, A/D around the crane,
// from every view. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { PerspectiveCamera, Quaternion, Scene, Vector3 } from 'three';
import { Game } from '../src/game/game.js';
import { CameraRig } from '../src/core/camera.js';
import { Crane } from '../src/vehicles/crane.js';
import { Terrain, MAT } from '../src/world/terrain.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const terrain = new Terrain();
terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.BASE; });
const world = { terrain, colliders: [], collide: () => false };
const camera = new PerspectiveCamera(58, 16 / 9, 0.1, 500);
const rig = new CameraRig(camera, terrain);
const g = Object.assign(Object.create(Game.prototype), {
  scene: new Scene(), world, camera, rig, vehicles: [], settings: { quality: 'low', follow: true }, dirt: { receivers: new Set() }, hud: { toast() {}, hint() {} },
});
const crane = g.active = g.crane = new Crane(g);
g.vehicles.push(crane);

const FPS = 60, still = { x: 0, y: 0 };
const keys = { move: still, tool: still, aux: still };
const input = { axis: (name) => keys[name] || still, down: () => false, consume: () => false, fleetIndex: null };
let now = 0;
function step(move = still, mouse = {}) {
  keys.move = move;
  now += 1000 / FPS;
  crane.update(1 / FPS, input);
  rig.update(1 / FPS, { dx: 0, dy: 0, wheel: 0, ...mouse }, crane.focus(), now);
}
// Outriggers down, boom up in its working pose, turned to `slew`, camera in `mode` at `yaw`, `pitch`.
function setUp({ heading = 0.7, slew = 0, mode = 'orbit', yaw = 0, pitch = 0.4, scheme = 'simple' } = {}) {
  crane.controlScheme = scheme;
  crane.load = null;
  crane.resetTools();
  crane.winchBoost = 1;
  crane.place(3, -5, heading);
  crane.occupied = true;
  crane.setMode('work');
  rig.mode = 'orbit';
  for (let i = 0; i < 12 * FPS; i++) step();
  crane.slew = slew;
  crane.applyBoom();
  crane.resetHook();
  rig.mode = mode;
  rig.yaw = rig.cabYaw = yaw;
  rig.pitch = rig.cabPitch = pitch;
  rig.snap();
  for (let i = 0; i < FPS; i++) step();
}
// The boom tip as the operator sees it: metres ahead of the slewing centre, and its bearing from the carrier.
const tipAt = () => {
  const t = crane.tipWorld(new Vector3()), c = crane.toWorld(0, -1.4, {});
  return { x: t.x - c.x, z: t.z - c.z, r: Math.hypot(t.x - c.x, t.z - c.z) };
};

const W = { x: 0, y: 1 }, S = { x: 0, y: -1 }, A = { x: -1, y: 0 }, D = { x: 1, y: 0 };

// ---------- each key, whatever the carrier and the boom point at ----------
for (const heading of [0, 2.1, -1.3]) for (const slew of [0, 1.6, -2.8, 7]) {
  const name = `heading ${heading}, slew ${slew}`;
  for (const [key, way] of [[W, 1], [S, -1]]) {
    setUp({ heading, slew });
    const from = tipAt(), turned = crane.slew;
    for (let i = 0; i < 2 * FPS; i++) step(key);
    const to = tipAt();
    assert.equal(crane.slew, turned, `${name}: along the boom without turning`);
    assert.ok((to.r - from.r) * way > 1, `${name}: ${from.r.toFixed(2)} to ${to.r.toFixed(2)} m`);
  }
  for (const [key, way] of [[D, 1], [A, -1]]) {
    setUp({ heading, slew });
    const from = tipAt(), a = crane.heading + crane.slew;
    for (let i = 0; i < 2 * FPS; i++) step(key);
    const to = tipAt(), right = -(to.x - from.x) * Math.cos(a) + (to.z - from.z) * Math.sin(a);
    assert.ok(right * way > 2, `${name}: ${right.toFixed(2)} m to the right`);
    assert.ok(Math.abs(to.r - from.r) < 0.02, `${name}: around the crane at the same radius`);
  }
}
{
  // all the way round: no drift in or out, no stop where the angle wraps, and it stands when the key is let go
  setUp();
  const from = tipAt().r, start = crane.slew;
  for (let i = 0; i < 24 * FPS; i++) step(D);
  assert.ok(start - crane.slew > Math.PI * 2, 'more than a full turn');
  assert.ok(Math.abs(tipAt().r - from) < 0.02);
  const at = crane.slew;
  step();
  assert.equal(crane.slew, at);
  // hands off: nothing moves
  const rest = tipAt();
  for (let i = 0; i < 3 * FPS; i++) step();
  assert.ok(Math.hypot(tipAt().x - rest.x, tipAt().z - rest.z) < 0.02);
}

// ---------- the same keys from every view ----------
const LOOKS = [
  ['orbit', 0, 0.4], ['orbit', 1.6, 0.1], ['orbit', 3.1, 1.35], ['orbit', -2, -0.15],
  ['cab', 0, 0], ['cab', 2.2, 0.7], ['cab', -2.2, -1], ['hook', 0, 0], ['hook', 2.5, 1],
];
const ROUTE = [W, D, { x: 0.6, y: 0.8 }, S, A, { x: -0.7, y: -0.7 }, still];
function drive(mode, yaw, pitch, turning, scheme) {
  setUp({ slew: 0.5, mode, yaw, pitch, scheme });
  const path = [], looks = new Set(), q = new Quaternion();
  ROUTE.forEach((move) => {
    for (let i = 0; i < FPS; i++) {
      step(move, turning ? { dx: 9 * Math.sin(i / 7), dy: 5 * Math.cos(i / 5) } : {});
      path.push(crane.hook.x, crane.hook.y, crane.hook.z, crane.slew, crane.luff, crane.ext, crane.ropeLen);
    }
    looks.add(camera.getWorldQuaternion(q).toArray().map((n) => n.toFixed(2)).join());
  });
  assert.equal(rig.mode, mode, 'the view stays');
  if (mode === 'cab') assert.ok(camera.position.distanceTo(crane.opSeat.getWorldPosition(new Vector3())) < 0.15, "in the operator's seat");
  return { path, looks };
}
for (const scheme of ['simple', 'pro']) {
  const base = drive('orbit', 0, 0.4, false, scheme), seen = new Set();
  let far = 0;
  for (let i = 0; i < base.path.length; i += 7) far = Math.max(far, Math.hypot(base.path[i] - base.path[0], base.path[i + 2] - base.path[2]));
  assert.ok(far > 1, `the hook moved ${far.toFixed(2)} m`);
  for (const [mode, yaw, pitch] of LOOKS) for (const turning of [false, true]) {
    const { path, looks } = drive(mode, yaw, pitch, turning, scheme);
    assert.deepEqual(path, base.path, `${scheme}, ${mode} ${yaw}/${pitch}${turning ? ', looking around' : ''}`);
    for (const look of looks) seen.add(look);
  }
  assert.ok(seen.size > 20, 'the camera really looked elsewhere');
}
