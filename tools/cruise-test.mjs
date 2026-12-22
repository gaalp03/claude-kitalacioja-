// The chase camera opens up at speed: lower, further back, wider. Drives the real machines on flat ground
// and checks the camera and the guide arrow, without a renderer. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Object3D, PerspectiveCamera, Quaternion, Scene, Vector3 } from 'three';
import { CameraRig } from '../src/core/camera.js';
import { Game } from '../src/game/game.js';
import { Guide } from '../src/game/guide.js';
import { Vehicle } from '../src/vehicles/vehicle.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const flat = { heightAt: () => 0, matAt: () => 3 };
const still = { dx: 0, dy: 0, wheel: 0 };
const PITCH = 0.42, DIST = 13;

// a wheeled machine with the drive train of the loaded truck
function machine(drive = { maxSpeed: 15, reverseSpeed: 4.5, accel: 1.5, brake: 7, wheelbase: 4.75, maxSteer: 0.6, steerRate: 1.6 }, type = 'truck') {
  const v = Object.assign(Object.create(Vehicle.prototype), {
    type, body: new Object3D(), game: { world: { terrain: flat } }, drive, pos: new Vector3(), heading: 0, speed: 0, steer: 0, yawRate: 0, accel: 0, y: 0, distance: 0,
    groundSlope: 0, engineLoad: 0, engineOn: true, camHeight: 2.8, camDist: DIST, bumpCooldown: 0, extent: { x: 1, z0: -3.8, z1: 4.3 },
    resolveCollisions: () => false, cabWorld() { return { pos: new Vector3(this.pos.x, 2.5, this.pos.z), quat: new Quaternion() }; },
  });
  return v;
}

function site(v, w = 1280, h = 720) {
  const g = Object.assign(Object.create(Game.prototype), {
    camera: new PerspectiveCamera(58, w / h, 0.22, 900), scene: new Scene(), active: v, settings: { follow: true }, debugCam: false,
    world: { terrain: flat }, menus: { open: null }, jobs: { waypoint: () => g.to }, to: { x: 0, z: 2000 },
    cockpit: { show() {}, update() {} }, post: {}, _cabKey: '', now: 1e5,
  });
  g.rig = new CameraRig(g.camera, flat);
  g.rig.lastLook = -1e9;
  g.rig.setOrbitBehind(v.heading, v.camDist);
  g.guide = new Guide(g);
  return g;
}
// one rendered frame; the machine itself always moves in the same small steps, as a clean measure for the camera
const SUB = 1 / 720;
function frame(g, fps, throttle, { mouse = still, brake = false, steer = 0 } = {}) {
  const dt = 1 / fps;
  for (let i = 0; i < 720 / fps; i++) g.active.driveWheeled(SUB, throttle, steer, brake);
  g.now += dt * 1000;
  g.rig.update(dt, mouse, g.focusInfo(), g.now);
  g.updateCabView(dt);
  g.guide.update(dt);
}
const run = (g, fps, seconds, throttle, opts) => { for (let i = 0; i < Math.round(seconds * fps); i++) frame(g, fps, throttle, opts); };
// what the player sees, without the machine's own travel
function view(g) {
  const c = g.camera.position, s = g.rig.smoothTarget, d = c.distanceTo(s);
  return { d, pitch: Math.asin((c.y - s.y) / d), fov: g.camera.fov };
}
const near = (a, b, eps, what) => assert.ok(Math.abs(a - b) <= eps, `${what}: ${a} instead of ${b}`);
const normal = (g, what, pitch = PITCH, dist = DIST) => {
  const v = view(g);
  near(v.d, dist, 1e-9, `${what}, distance`);
  near(v.pitch, pitch, 1e-9, `${what}, angle`);
  assert.equal(v.fov, 58, `${what}, lens`);
};
// largest change per frame allowed at 60 FPS: a move, never a cut
function smooth(g, frames, step, what) {
  let a = view(g), worst = 0;
  for (let i = 0; i < frames; i++) {
    step(i);
    const b = view(g);
    assert.ok(Math.abs(b.d - a.d) < 0.08 && Math.abs(b.pitch - a.pitch) < 0.014 && Math.abs(b.fov - a.fov) < 0.4, `${what}: jump in frame ${i}: ${JSON.stringify([a, b])}`);
    worst = Math.max(worst, Math.abs(b.fov - a.fov));
    a = b;
  }
  return worst;
}

// standing, creeping and top speed
{
  const g = site(machine());
  run(g, 60, 1, 0);
  normal(g, 'standing');
  while (g.active.speed < 10 / 3.6 - 0.05) { frame(g, 60, 0.6); normal(g, 'below 10 km/h'); }
  run(g, 60, 14, 1);
  const v = view(g);
  assert.ok(g.active.speed > 7.5, `drives (${g.active.speed})`);
  near(v.fov, 64, 0.05, 'lens at top speed');
  near(v.pitch, PITCH - 0.2, 0.002, 'angle at top speed');
  near(v.d, DIST * 1.1, 0.01, 'distance at top speed');
  assert.ok(g.camera.projectionMatrix.elements[5] < 1 / Math.tan(31 * Math.PI / 180), 'the projection follows the lens');
  // hard stop: back within about a second of standing still, exactly
  smooth(g, 400, () => { if (g.active.speed > 0) frame(g, 60, 0, { brake: true }); }, 'braking');
  run(g, 60, 1, 0);
  near(view(g).fov, 58, 0.15, 'lens a second after the stop');
  run(g, 60, 1.5, 0);
  normal(g, 'after the stop');
}

// the same path at every frame rate: once with the camera turning along through a bend, once braking and
// reversing with its direction held (the swing round for reversing starts on a whole frame, as it always has)
for (const [follow, legs] of [
  [true, [[7, 1], [1.5, 1, { steer: 0.3 }], [2, 1], [2, 0, { brake: true }]]],
  [false, [[8, 1], [2, 0, { brake: true }], [3, -1], [6, 1]]],
]) {
  const drive = (fps) => {
    const g = site(machine()), path = [];
    g.settings.follow = follow;
    for (const [s, throttle, opts] of legs) {
      for (let k = 0; k < s * 6; k++) {
        run(g, fps, 1 / 6, throttle, opts); // the frame rates share these moments
        path.push({ p: g.camera.position.clone(), ...view(g), a: g.guide.arrow.position.clone().setY(0) });
      }
    }
    return path;
  };
  const a = drive(60);
  for (const fps of [30, 144]) {
    const b = drive(fps);
    a.forEach((x, i) => {
      const y = b[i], at = `${fps} FPS, ${(i / 6).toFixed(1)} s`;
      near(y.fov, x.fov, 0.12, `${at}, lens`);
      near(y.pitch, x.pitch, 0.004, `${at}, angle`);
      near(y.d, x.d, 0.03, `${at}, distance`);
      assert.ok(y.p.distanceTo(x.p) < 0.25, `${at}: camera ${y.p.distanceTo(x.p)} m off`);
      assert.ok(y.a.distanceTo(x.a) < 0.2, `${at}: arrow ${y.a.distanceTo(x.a)} m off`);
    });
  }
}

// no jumps: braking into reverse, a dead stop against a wall, looking around at speed
{
  const g = site(machine());
  run(g, 60, 10, 1);
  smooth(g, 480, () => frame(g, 60, -1), 'reversing');
  assert.ok(g.active.speed < -2);
  run(g, 60, 12, 1);
  g.active.speed = 0;
  smooth(g, 90, () => frame(g, 60, 0), 'dead stop');
  run(g, 60, 12, 1);
  // the player's hand on the mouse: their own angle comes back while they look, and stays theirs
  const pitch = g.rig.pitch;
  smooth(g, 90, () => frame(g, 60, 1, { mouse: { dx: 1, dy: 0, wheel: 0 } }), 'looking around');
  assert.equal(g.rig.pitch, pitch);
  near(view(g).fov, 58, 0.05, 'lens while looking around');
  near(view(g).pitch, pitch, 0.002, 'angle while looking around');
  smooth(g, 240, () => frame(g, 60, 1), 'after looking around');
  near(view(g).fov, 64, 0.05, 'lens after looking around');
}

// own zoom and angle: untouched, with the speed view on top
for (const [clicks, dy] of [[4, 0], [-5, 0], [0, 60], [3, -70]]) {
  const g = site(machine());
  frame(g, 60, 0, { mouse: { dx: 0, dy, wheel: clicks } });
  run(g, 60, 4, 0);
  const zoom = g.rig.distTarget, pitch = g.rig.pitch;
  const what = `zoom ${clicks}, tilt ${dy}`;
  near(zoom, DIST * 1.12 ** clicks, 1e-9, what);
  run(g, 60, 14, 1);
  near(view(g).d, zoom * 1.1, 0.02, `${what}, at speed`);
  assert.ok(view(g).pitch <= pitch + 1e-9 && view(g).pitch >= Math.min(pitch, 0.12) - 1e-6, `${what}: never flatter than wanted (${view(g).pitch})`);
  assert.equal(g.rig.distTarget, zoom);
  assert.equal(g.rig.pitch, pitch);
  while (g.active.speed > 0) frame(g, 60, 0, { brake: true });
  run(g, 60, 4, 0);
  near(view(g).d, zoom, 1e-4, `${what}, back`);
  near(view(g).pitch, pitch, 1e-9, `${what}, back`);
}

// into the cab and out again at speed, and over to another machine: straight to the right view, no swoop
{
  const g = site(machine());
  run(g, 60, 14, 1);
  const before = view(g);
  g.rig.mode = 'cab';
  g.rig.snap();
  for (let i = 0; i < 90; i++) { frame(g, 60, 1); assert.equal(g.camera.fov, 66, 'cab lens'); }
  g.rig.mode = 'orbit';
  g.rig.snap();
  frame(g, 60, 1);
  near(view(g).fov, before.fov, 0.05, 'lens out of the cab');
  near(view(g).pitch, before.pitch, 0.002, 'angle out of the cab');
  smooth(g, 120, () => frame(g, 60, 1), 'out of the cab');
  // braked in the cab: the chase view is the normal one at once
  g.rig.mode = 'cab';
  g.rig.snap();
  while (g.active.speed > 0) frame(g, 60, 0, { brake: true });
  run(g, 60, 3, 0);
  g.rig.mode = 'orbit';
  g.rig.snap();
  frame(g, 60, 0);
  normal(g, 'stopped in the cab');
  run(g, 60, 14, 1);
  g.active = machine(undefined, 'mixer');
  g.rig.setOrbitBehind(0, DIST);
  g.rig.snap();
  frame(g, 60, 0);
  normal(g, 'another machine');
  smooth(g, 60, () => frame(g, 60, 0), 'another machine');
}

// digging, crane work, the hook view and walking know nothing of it, whatever the speed
for (const [what, extra] of [['digging', { followAlways: true }], ['crane work', { lift: { hook: new Vector3(0, 3, 6), load: null } }], ['walking', { body: undefined }]]) {
  const rig = new CameraRig(new PerspectiveCamera(58, 16 / 9, 0.22, 900), flat);
  rig.lastLook = -1e9;
  for (let i = 0; i < 120; i++) rig.update(1 / 60, still, { pos: new Vector3(), heading: 0, speed: 9, height: 2, follow: false, body: machine(), ...extra }, i * 16);
  assert.ok(rig.cruise === 0 && rig.pace === 0 && rig.lens === 0 && rig.aim === rig.pitch, what);
}

// out of the spoil pit at speed: the ground behind rises, the low view steps back in time instead of hitting it
{
  const rim = (x, z) => 4.5 * Math.min(1, Math.max(0, (Math.abs(z) - 9) / 7));
  const rig = new CameraRig(new PerspectiveCamera(58, 16 / 9, 0.22, 900), { heightAt: rim });
  rig.lastLook = -1e9;
  rig.setOrbitBehind(0, DIST);
  const f = { pos: new Vector3(), heading: 0, speed: 8.5, height: 2.8, follow: true, body: machine() };
  let last = null, least = 1;
  for (let i = 0; i < 600; i++) {
    const z = -45 + i / 60 * 8.5;
    f.pos.set(0, rim(0, z), z);
    rig.update(1 / 60, still, f, i * 16);
    const d = rig.camera.position.distanceTo(rig.smoothTarget);
    if (last !== null) assert.ok(Math.abs(d - last) < 0.1, `pit: distance jumps ${last} -> ${d} at ${z}`);
    last = d;
    least = Math.min(least, rig.cruise);
  }
  assert.ok(least < 0.6, `it did step back (${least})`);
  assert.ok(rig.cruise > 0.95, 'and is on again on the level');
}

// the arrow: overhead and full size at a standstill, half as large on screen and above the road ahead at speed
for (const [w, h] of [[1280, 720], [900, 510], [390, 844]]) {
  const g = site(machine(), w, h), P = new Vector3();
  const look = () => {
    g.camera.updateMatrixWorld(true);
    g.scene.updateMatrixWorld(true);
    let lo = Infinity, hi = -Infinity, x0 = Infinity, x1 = -Infinity;
    const pos = g.guide.tilt.children[1].geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      P.fromBufferAttribute(pos, i).applyMatrix4(g.guide.tilt.children[1].matrixWorld).project(g.camera);
      lo = Math.min(lo, P.y); hi = Math.max(hi, P.y); x0 = Math.min(x0, P.x); x1 = Math.max(x1, P.x);
    }
    return { lo, hi, width: x1 - x0 };
  };
  run(g, 60, 2, 0);
  const a = look();
  assert.ok(Math.hypot(g.guide.arrow.position.x, g.guide.arrow.position.z) < 1e-9, 'overhead');
  near(g.guide.arrow.position.y, 5.6, 0.19, 'height');
  run(g, 60, 14, 1);
  const b = look();
  near(b.width / a.width, 0.45, 0.1, `${w}x${h}: size on screen`);
  // the road 60 m ahead of the machine, and everything nearer, is below the arrow
  const road = P.set(g.active.pos.x, 0, g.active.pos.z + 60).project(g.camera).y;
  assert.ok(b.lo > road, `${w}x${h}: arrow down to ${b.lo}, road up to ${road}`);
  assert.ok(b.hi < 1, 'in the picture');
  // a target behind: the tip points down the screen
  g.to = { x: g.active.pos.x, z: g.active.pos.z - 500 };
  run(g, 60, 2, 1);
  g.camera.updateMatrixWorld(true);
  g.scene.updateMatrixWorld(true);
  const m = g.guide.tilt.children[1].matrixWorld;
  const tip = P.set(0, 0, 1.25).applyMatrix4(m).project(g.camera).y, tail = P.set(0, 0, -1).applyMatrix4(m).project(g.camera).y;
  assert.ok(tip < tail - 0.02, `${w}x${h}: tip ${tip}, tail ${tail}`);
}
