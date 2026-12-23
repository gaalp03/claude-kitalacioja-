// Easy crane controls belong to the crane, not to the camera: W/S along the boom, A/D around the crane,
// from every view. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { PerspectiveCamera, Quaternion, Scene, Vector3 } from 'three';
import { Game } from '../src/game/game.js';
import { CameraRig } from '../src/core/camera.js';
import { Crane } from '../src/vehicles/crane.js';
import { Terrain, MAT } from '../src/world/terrain.js';

import { Plot } from '../src/game/plot.js';
import { PLOTS } from '../src/world/layout.js';
import { Guide } from '../src/game/guide.js';
import { Jobs } from '../src/game/jobs.js';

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

const guide = new Guide(g);
g.dirt.impact = g.dirt.puff = () => {};
crane.controlScheme = 'simple';
crane.winchBoost = 1;
const unit = x => Math.max(-1, Math.min(1, x));
// by the stock winch, and by the fastest one
for (const [fps, winch] of [[30, 1], [60, 1], [60, 2.05]]) for (const def of PLOTS) {
  crane.winchBoost = winch;
  const plot = new Plot(g, def, PLOTS.indexOf(def));
  g.jobs = Object.assign(Object.create(Jobs.prototype), {
    game: g, current: 0, plots: [plot], plotNear: () => plot,
    onHook() {}, onRelease(el) {
      assert.ok(plot.checkSlot(el).ok);
      plot.place(el, true);
    },
  });
  for (let i = 0; i < plot.phases.length; i++) {
    plot.startElements(i);
    crane.resetTools();
    const spot = g.jobs.waypoint();
    assert.equal(g.jobs.waypoint(), spot, 'same parking object for the phase');
    guide.update(1 / fps);
    assert.ok(guide.parking.visible && guide.parking.isMesh && !guide.parking.geometry.groups.length);
    const name = def.id + '/' + i + ' at ' + fps + ', winch ' + winch;
    assert.equal(spot?.count, plot.remaining(), name);
    crane.place(spot.x, spot.z, spot.heading);
    for (const col of crane.colliders) {
      const p = crane.toWorld(col.x, col.z, {});
      assert.ok(!plot.inPit(p.x, p.z, col.r), name);
      for (const part of plot.activeElements()) {
        const c = Math.cos(part.yaw), s = Math.sin(part.yaw);
        const x = p.x - part.pos.x, z = p.z - part.pos.z;
        assert.ok(Math.abs(x * c - z * s) > part.built.half[0] + col.r ||
          Math.abs(x * s + z * c) > part.built.half[1] + col.r, name);
      }
    }
    crane.setMode('work');
    guide.update(1 / fps);
    assert.equal(guide.parking.visible, false);
    crane.reach = null;
    crane.overload = false;
    crane.resetHook();
    const centre = crane.toWorld(0, crane.pivotZ, {});
    function swing(rotation) {
      crane.updateHook(1 / fps, rotation);
      if (crane.load) assert.ok(crane.load.e.weight < crane.capacityAt(crane.radius()), name + ' overload ' + crane.radius());
    }
    // Steer the real boom toward each lug, then wait for the pendulum to settle.
    function move(p, yaw, lift, height) {
      const dx = p.x + lift.z * Math.sin(yaw) - centre.x;
      const dz = p.z + lift.z * Math.cos(yaw) - centre.z;
      const r = Math.hypot(dx, dz);
      const bearing = Math.atan2(dx, dz) + Math.asin(.25 / r);
      for (let frame = 0; frame < 32 * fps; frame++) {
        const d = crane.heading + crane.slew - bearing;
        const dr = r - .15 - (crane.reach ?? crane.radius());
        const x = unit(Math.atan2(Math.sin(d), Math.cos(d)) * 18);
        crane.simpleControl(1 / fps, { x, y: unit(dr * 4) }, 17.4);
        crane.applyBoom();
        const dy = crane.tipWorld().y - height - crane.ropeLen;
        crane.ropeLen = Math.max(1.2, crane.ropeLen + unit(dy * 5) * 2.6 * winch / fps);
        swing(0);
        if (Math.abs(x) < .01 && Math.abs(dr) < .01 && Math.abs(dy) < .03 &&
            Math.hypot(crane.hook.x - centre.x - dx, crane.hook.z - centre.z - dz) < .12) return;
      }
      assert.fail(name + ' failed approach ' + JSON.stringify([r, crane.radius(), height, crane.hook.y]));
    }
    for (const el of plot.activeElements().reverse()) {
      const { lift } = el.built, s = el.slot;
      move(el.pos, el.yaw, lift, 12);
      move(el.pos, el.yaw, lift, el.pos.y + lift.y + 1);
      crane.toggleHook();
      assert.ok(crane.load === el, name + ' pickup');
      move(el.bearer.pos, el.yaw, lift, 12);
      move(s, s.yaw, lift, 12);
      for (let f = 0; f < fps * 13; f++) swing(unit((s.yaw - el.yaw) * 2));
      move(s, s.yaw, lift, s.y + lift.y + crane.rigging);
      for (let f = 0; f < fps * 9; f++) swing(0);
      assert.ok(plot.checkSlot(el).ok, name + JSON.stringify(plot.checkSlot(el)));
      crane.toggleHook();
    }
    assert.equal(plot.remaining(), 0);
  }
}

// An unchanged overload must not turn a sheave offset into a fresh W command.
for (const fps of [30, 60]) for (const winch of [1, 1.35, 1.7, 2.05]) for (const boom of [0, 6]) {
  crane.resetTools();
  crane.place(0, 0, 0);
  crane.setMode('work');
  crane.winchBoost = winch;
  crane.boomBoost = boom;
  crane.overload = false;
  crane.reach = 8;
  const tick = move => {
    crane.simpleControl(1 / fps, move, 17.4 + boom);
    crane.applyBoom();
    crane.updateHook(1 / fps, 0);
    return crane.radius();
  };
  for (let i = 0; i < fps * 12; i++) tick(still);
  const el = g.jobs.plot.elements[0];
  crane.load = el;
  el.e.weight = 9;
  crane.capacityTable.k = 0;
  crane.overload = el.e.weight >= crane.capacityAt(crane.radius());
  const start = crane.radius();
  for (let i = 0; i < fps * 20; i++) assert.ok(tick(W) <= start + .3);
  const angle = crane.slew;
  for (let i = 0; i < fps; i++) tick(D);
  assert.ok(crane.slew < angle - .2);
  for (let i = 0; i < fps * 2; i++) tick(S);
  assert.ok(crane.radius() < start - 1);
  crane.load = null;
}
