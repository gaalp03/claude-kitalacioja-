// The automatic view of the crane stands beside the boom: hook and lifting point stay in sight, checked
// against the crane's real meshes on the first lift of all six plots of both streets.
// `--report` prints the numbers. Run from tools/test-unit.mjs in a process of its own.
import assert from 'node:assert/strict';
import { PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { CameraRig } from '../src/core/camera.js';
import { clamp, wrapAngle } from '../src/core/util.js';
import { lugAt } from '../src/game/plot.js';
import { makeDocument } from './mini-dom.mjs';
import { boot } from './stand-world.mjs';

globalThis.document = makeDocument();
const REPORT = process.argv.includes('--report');
const SIZES = [[1280, 720], [900, 510], [844, 390], [390, 844]];
const DT = 1 / 60, EVERY = 6, HIDDEN = 0.15, still = { dx: 0, dy: 0, wheel: 0 };
const ray = new Raycaster(), dir = new Vector3(), flat = new Vector3();
const unit = (x) => clamp(x, -1, 1);
const deg = (x) => Math.round(x * 180 / Math.PI), share = (r, k) => Math.round(r[k] / r.n * 100);
const failed = [], expect = (ok, what) => { if (!ok) failed.push(what); };

function covered(meshes, from, to) {
  dir.subVectors(to, from);
  ray.far = dir.length();
  ray.set(from, dir.normalize());
  for (const mesh of meshes) if (ray.intersectObject(mesh, false).length) return true;
  return false;
}
const inPicture = (camera, p) => {
  flat.copy(p).project(camera);
  return Math.abs(flat.x) <= 1 && Math.abs(flat.y) <= 1 && flat.z < 1;
};

const move = { x: 0, y: 0 }, tool = { x: 0, y: 0 }, aux = { x: 0, y: 0 };
const stop = () => { move.x = move.y = tool.y = 0; };

// The crane parked and set up on `plot`, the operator just in the seat, one camera per screen size.
function setUp(g, plot, sizes = SIZES) {
  const v = g.crane;
  v.load = null;
  v.resetTools();
  const spot = g.jobs.parkingSpot() || plot.parking;
  v.place(spot.x, spot.z, spot.heading);
  v.resetHook();
  g.input.axis = (key) => (key === 'move' ? move : key === 'tool' ? tool : aux);
  stop();
  const run = { g, v, now: 5000, frame: 0, target: null, views: [] };
  for (const [w, h] of sizes) {
    const rig = g.rig = new CameraRig(new PerspectiveCamera(58, w / h, 0.22, 900), g.world.terrain);
    rig.buildings = [...g.world.houses, ...g.jobs.plots.map((p) => p.building)];
    g.enterVehicle(v, true);
    run.views.push({ rig, size: `${w}x${h}`, side: 0, changes: 0, n: 0, hook: 0, lug: 0, lost: 0, centre: new Vector3() });
  }
  v.setMode('work');
  for (let n = 0; n < 12 / DT; n++) tick(run);
  assert.ok(v.simpleReady, 'the boom is up');
  return run;
}

function tick(run, mouse = still) {
  const { g, v } = run;
  v.update(DT, g.input);
  run.now += DT * 1000;
  const f = g.focusInfo(), slew = v.vel.slew;
  const look = run.target && run.frame++ % EVERY === 0, meshes = [];
  if (look) v.root.traverseVisible((o) => { if (o.isMesh) meshes.push(o); });
  for (const r of run.views) {
    const { rig } = r, yaw = rig.yaw, fresh = rig.first;
    rig.update(DT, mouse, f, run.now);
    const turned = Math.abs(wrapAngle(rig.yaw - yaw)) / DT;
    if (mouse === still) assert.ok(turned <= (slew ? Math.abs(slew) * 0.85 : 1.1) + 1e-6, `${r.size}: the view turns at ${turned} rad/s, the crane at ${slew}`);
    if (!fresh) r.pan = Math.max(r.pan || 0, rig.smoothTarget.distanceTo(r.centre) / DT);
    r.centre.copy(rig.smoothTarget);
    r.off = wrapAngle(rig.yaw - f.heading - Math.PI);
    if (!run.target) continue;
    const side = Math.abs(r.off) > 0.02 ? Math.sign(r.off) : r.side;
    if (r.side && side !== r.side) r.changes++;
    r.side = side;
    if (!look) continue;
    const cam = rig.camera;
    cam.updateMatrixWorld(true);
    r.n++;
    if (covered(meshes, cam.position, v.hook)) r.hook++;
    if (covered(meshes, cam.position, run.target)) r.lug++;
    if (!inPicture(cam, v.hook)) r.lost++;
    r.seen = inPicture(cam, run.target);
  }
}

// Steers the hook over `p` at `height`, with the keys of Easy mode. `style`: everything at once, or as
// beginners do it: turn, wait, reach out, wait, lower.
function fly(run, p, height, style) {
  const { v } = run, c = v.toWorld(0, v.pivotZ, {}), dx = p.x - c.x, dz = p.z - c.z, r = Math.hypot(dx, dz);
  const a = Math.atan2(dx, dz) + Math.asin(0.25 / r) - v.heading;
  let step = 0, rest = 0;
  for (let n = 0; n < 45 / DT; n++) {
    const da = wrapAngle(v.slew - a), dr = r - 0.15 - (v.reach ?? v.radius()), dy = v.tipWorld().y - height - v.ropeLen;
    const done = [Math.abs(da) < 0.004, Math.abs(dr) < 0.03, Math.abs(dy) < 0.04];
    if (style === 'steps' && step < 3 && done[step] && ++rest > 0.7 / DT) { step++; rest = 0; }
    const all = style !== 'steps' || step > 2;
    move.x = (all || step === 0) && !done[0] ? unit(da * 18) : 0; // hands off once there, like a released key
    move.y = (all || step === 1) && !done[1] ? unit(dr * 4) : 0;
    tool.y = all || step === 2 ? -unit(dy * 1.35) : 0;
    tick(run);
    if (all && done[0] && done[1] && done[2] && Math.hypot(v.hook.x - p.x, v.hook.z - p.z) < 0.15) return stop();
  }
  assert.fail(`never arrived: ${v.hook.x}, ${v.hook.y}, ${v.hook.z} for ${p.x}, ${height}, ${p.z}`);
}

// `lug`: how much of the way the lifting point may be hidden. On the empty way back the view keeps its side,
// so the boom passes in front of the next part once.
function check(run, what, lug = HIDDEN) {
  if (REPORT) console.log(what.padEnd(24), run.views.map((r) => `hook ${share(r, 'hook')}% lug ${share(r, 'lug')}% ${deg(r.off)}° x${r.changes} pan ${r.pan.toFixed(1)}`).join(' | '));
  for (const r of run.views) {
    const at = `${what}, ${r.size}`;
    expect(r.n > 15, `${at}: ${r.n} samples`);
    expect(r.hook / r.n <= HIDDEN, `${at}: the crane hides the hook in ${r.hook} of ${r.n}`);
    expect(r.lug / r.n <= lug, `${at}: the crane hides the lifting point in ${r.lug} of ${r.n}`);
    expect(r.lost === 0, `${at}: the hook leaves the picture`);
    expect(r.seen, `${at}: the lifting point is in the picture at the end`);
    r.n = r.hook = r.lug = r.lost = 0;
  }
}

for (const street of process.argv.includes('--street2') ? [1] : process.argv.includes('--street1') ? [0] : process.argv.includes('--street3') ? [2] : [0, 1, 2]) {
  const g = boot({}, { street }), v = g.crane;
  g.settings.follow = true;
  for (const [i, plot] of g.jobs.plots.entries()) {
    if (street === 2 && i < 4) continue; // the same as in the first one
    g.jobs.current = i;
    plot.startPour();
    plot.finishSlab();
    plot.startElements(0);
    const homes = plot.activeElements().map((e) => [e, e.pos.clone()]);
    for (const style of ['together', 'steps']) {
      const parts = plot.activeElements().slice(0, style === 'together' ? 3 : 1);
      for (const [e, at] of homes) { e.pos.copy(at); e.state = 'laydown'; }
      const run = setUp(g, plot);
      for (const [n, part] of parts.entries()) {
        const name = `street ${street + 1} ${plot.id}${n + 1} ${style}`, lug = lugAt(part), slot = lugAt(part, part.slot);
        const marked = g.jobs.waypoint(), seen = v.liftTarget();
        assert.ok(Math.hypot(seen.x - marked.x, seen.z - marked.z) < 1e-6, `${name}: looks at the marked part`);
        run.target = lug;
        const clear = Math.max(v.hook.y, lug.y + 2);
        if (n) fly(run, { x: v.hook.x, z: v.hook.z }, clear, 'together');
        fly(run, lug, n ? clear : lug.y + 1, style);
        fly(run, lug, lug.y + 1, 'together');
        check(run, `${name} hooking`, n ? 0.35 : HIDDEN);
        v.toggleHook();
        assert.equal(v.load, part, `${name}: hooked`);
        run.target = slot;
        const up = Math.max(v.hook.y, slot.y + v.rigging) + 2.5;
        fly(run, { x: v.hook.x, z: v.hook.z }, up, 'together');
        fly(run, slot, up, style);
        fly(run, slot, slot.y + v.rigging, 'together');
        check(run, `${name} placing`);
        for (const r of run.views) {
          expect(r.changes <= (n ? 0 : 1), `${name}, ${r.size}: ${r.changes} changes of side in one lift`);
          r.changes = 0;
        }
        v.load = null;
        v.applyBoom();
        part.state = 'placed';
      }
    }
    if (i || street) continue;

    // ---------- the player's own view ----------
    for (const [e, at] of homes) { e.pos.copy(at); e.state = 'laydown'; }
    const run = setUp(g, plot, [[1280, 720]]), [r] = run.views, { rig } = r;
    for (let n = 0; n < 6 / DT; n++) tick(run);
    assert.ok(Math.abs(Math.abs(r.off) - 0.36) < 0.02, `settles a little beside the boom (${r.off})`);
    // W leads away from the camera, mostly up the picture
    const before = v.hook.clone();
    move.y = 1;
    for (let n = 0; n < 1 / DT; n++) tick(run);
    stop();
    const out = v.hook.clone().sub(before), away = out.x * -Math.sin(rig.yaw) + out.z * -Math.cos(rig.yaw);
    assert.ok(away > 0.9 * Math.hypot(out.x, out.z) && away > 0.5, `W moves the hook away (${away})`);
    // dragged: exactly by the drag, then left alone for as long as the crane does not turn
    for (let n = 0; n < 2 / DT; n++) tick(run);
    const own = rig.yaw, pitch = rig.pitch, zoom = rig.distTarget;
    tick(run, { dx: 200, dy: 20, wheel: 1 });
    assert.ok(Math.abs(wrapAngle(rig.yaw - own + 1.1)) < 1e-9 && Math.abs(rig.pitch - pitch - 0.11) < 1e-9);
    assert.ok(Math.abs(rig.distTarget - zoom * 1.12) < 1e-9);
    const turned = rig.yaw;
    move.y = -1;
    for (let n = 0; n < 5 / DT; n++) tick(run);
    stop();
    assert.equal(rig.yaw, turned, 'the turned view stays');
    // slewing takes it along again, as ever
    move.x = 1;
    for (let n = 0; n < 4 / DT; n++) tick(run);
    stop();
    for (let n = 0; n < 6 / DT; n++) tick(run);
    assert.ok(Math.abs(Math.abs(r.off) - 0.36) < 0.03, `back beside the boom (${r.off})`);
    // "camera follows" switched off: the view never turns by itself and keeps the usual centre
    g.settings.follow = false;
    const off = setUp(g, plot, [[1280, 720]]), quiet = off.views[0].rig, yaw = quiet.yaw;
    move.x = 1;
    for (let n = 0; n < 3 / DT; n++) tick(off);
    stop();
    assert.equal(quiet.yaw, yaw);
    assert.ok(quiet.frameX === 0 && quiet.frameZ === 0);
    g.settings.follow = true;
    // the hook camera and the cab do not know about it
    for (const mode of ['hook', 'cab']) {
      const [a, b] = [0, 1].map(() => new CameraRig(new PerspectiveCamera(58, 16 / 9, 0.22, 900), g.world.terrain));
      a.mode = b.mode = mode;
      b.boomSide = 1; b.frameX = 3;
      for (let n = 0; n < 60; n++) { const f = g.focusInfo(); a.update(DT, still, f, 9e5); b.update(DT, still, f, 9e5); }
      assert.ok(a.camera.position.equals(b.camera.position) && a.camera.quaternion.equals(b.camera.quaternion), mode);
    }
    // back in the seat of a crane that is already turned: behind the boom, not behind the carrier
    v.slew = 2;
    g.rig = rig;
    g.enterVehicle(v, true);
    assert.ok(Math.abs(wrapAngle(rig.yaw - v.heading - 2 - Math.PI)) < 1e-9);
  }
}
assert.deepEqual(failed, []);
console.log('lift view passed');
