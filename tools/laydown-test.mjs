// Where the prefab parts wait for the crane: clear of the walls that stand already, inside the lot, on
// their timber and off a crane that was parked for the walls. Hooking one on from beside its lugs leaves
// it where it lies, and lifting it never throws it onto the house. All plots of every street.
// Run from tools/test-unit.mjs (plain Node, no renderer). `--report` prints the distances.
import assert from 'node:assert/strict';
import { Box3, Matrix4, Quaternion, Vector3 } from 'three';
import { makeDocument } from './mini-dom.mjs';
const before = { document: globalThis.document, window: globalThis.window };
globalThis.document = makeDocument();
globalThis.window = { addEventListener() {} };

const { boot } = await import('./stand-world.mjs');
const { lugAt } = await import('../src/game/plot.js');
const { craneParking } = await import('../src/game/parking.js');
const { DeliveryTruck } = await import('../src/game/delivery.js');

const report = process.argv.includes('--report');
const DT = 1 / 60, BESIDE = 1.55; // m, just inside HOOK_R
const EAVES = 0.3; // m, a gable half of the villa reaches this far over the edge of the lot

// Extents of an object in the plot's own directions, from its real meshes.
function extents(p, obj) {
  const toLot = new Matrix4().makeRotationY(-p.yaw).multiply(new Matrix4().makeTranslation(-p.def.x, 0, -p.def.z));
  const box = new Box3(), v = new Vector3(), m = new Matrix4();
  obj.updateMatrixWorld(true);
  obj.traverse((o) => {
    if (!o.isMesh) return;
    const at = o.geometry.attributes.position;
    m.multiplyMatrices(toLot, o.matrixWorld);
    for (let i = 0; i < at.count; i++) box.expandByPoint(v.fromBufferAttribute(at, i).applyMatrix4(m));
  });
  return box;
}
// the crane's boom tip where the test wants it
function hold(crane, tip) {
  crane.tipWorld = (out) => Object.assign(out || new Vector3(), tip);
  crane.hook.set(tip.x, tip.y - crane.ropeLen, tip.z);
  crane.hookVel.set(0, 0, 0);
  crane._lastTip = null;
  crane.hookInit = true;
}
function layBack(crane, el, at) {
  crane.load = null;
  el.hooked = el.ghost.visible = false;
  el.state = 'laydown';
  el.pos.copy(at.pos);
  el.yaw = at.yaw;
}

try {
  for (const street of [0, 1, 2]) {
    const g = boot({}, { street }), { crane } = g;
    for (let i = street === 2 ? 4 : 0; i < 6; i++) { // (A to D of the third street are those of the first)
      const p = g.jobs.plots[i];
      g.jobs.current = i;
      g.jobs.fastForward(p, { ph: 0, el: [] }, false);
      crane.place(200, 200, 0);
      const spot = craneParking(p, crane, p.activeElements());
      crane.place(spot.x, spot.z, spot.heading);
      const feet = [...crane.colliders, ...crane.outriggers.map((o) => ({ x: o.s * 3.23, z: o.z, r: 0.42 }))].map((c) => ({ ...crane.toWorld(c.x, c.z, {}), r: c.r }));
      const walls = [];
      for (let ph = 0; ph < p.phases.length; ph++) {
        if (ph) p.startElements(ph);
        const name = `street ${street + 1}, ${p.id} ${p.phases[ph].id}`, parts = p.activeElements();
        const timber = p.laydown.children.map((b) => extents(p, b));
        const lx = p.def.lotW / 2, lz = p.def.lotD / 2;
        let house = Infinity, lot = Infinity, gap = Infinity;
        for (const el of parts) {
          const b = extents(p, el.obj), gable = el.e.roof === 'gable', slab = el.e.roof === 'flat';
          for (const w of walls) house = Math.min(house, Math.max(b.min.x - w.max.x, w.min.x - b.max.x, b.min.z - w.max.z, w.min.z - b.max.z));
          const edge = Math.min(b.min.x + lx, lx - b.max.x, b.min.z + lz, lz - b.max.z);
          lot = Math.min(lot, edge);
          assert.ok(edge > (gable ? -EAVES : 0), `${name}: ${edge.toFixed(2)} m inside the lot`);
          for (const f of feet) {
            const c = Math.cos(el.yaw), s = Math.sin(el.yaw), dx = f.x - el.pos.x, dz = f.z - el.pos.z;
            gap = Math.min(gap, Math.hypot(Math.max(0, Math.abs(dx * c - dz * s) - el.built.half[0]), Math.max(0, Math.abs(dx * s + dz * c) - el.built.half[1])) - f.r);
          }
          if (!slab) continue;
          // lengthwise beside the house, one above the other, the lowest one on two bearers
          assert.ok(b.max.z - b.min.z > b.max.x - b.min.x && b.max.x < -p.design.W / 2, name + ': beside the house');
          assert.ok(Math.abs(el.pos.y - parts[0].pos.y - 0.45 * parts.indexOf(el)) < 1e-6, name + ': stacked');
          if (el !== parts[0]) continue;
          assert.equal(timber.length, 2, name);
          for (const t of timber) {
            assert.ok(t.min.x > b.min.x && t.max.x < b.max.x && t.min.z > b.min.z && t.max.z < b.max.z, name + ': timber under the slab');
            assert.ok(t.max.x - t.min.x > 0.8 * (b.max.x - b.min.x) && Math.abs(t.max.y - el.pos.y) < 0.02, name + ': which rests on it');
          }
          assert.ok(Math.abs(timber[0].min.z - timber[1].min.z) > 0.5 * (b.max.z - b.min.z), name + ': at both ends');
        }
        assert.ok(house > 0.3, `${name}: ${house.toFixed(2)} m off the walls`);
        assert.ok(gap > 0.05, `${name}: ${gap.toFixed(2)} m off the parked crane`);

        // ---------- hooked on from every side ----------
        crane.setMode('work');
        crane.outrig = 1;
        let jump = 0;
        for (const el of parts) {
          const at = { pos: el.pos.clone(), yaw: el.yaw }, lug = lugAt(el);
          for (const r of [0, 0.8, BESIDE]) for (let k = 0; k < (r ? 8 : 1); k++) {
            const a = k * Math.PI / 4, tip = { x: lug.x + r * Math.cos(a), y: lug.y + 8, z: lug.z + r * Math.sin(a) };
            crane.ropeLen = 7;
            hold(crane, tip);
            const pick = g.jobs.pickupCandidate(crane.hook);
            if (pick !== el) continue; // (a neighbour is closer)
            crane.toggleHook();
            assert.equal(crane.load, el);
            crane.updateHook(DT, 0);
            assert.ok(el.pos.y < at.pos.y + 0.3, `${name}: up by ${(el.pos.y - at.pos.y).toFixed(2)} m when hooked on`);
            assert.ok(Math.hypot(el.pos.x - at.pos.x, el.pos.z - at.pos.z) < 0.05, name + ': stays where it lies');
            for (let n = 0; n < 330; n++) {
              const y = el.pos.y;
              tip.y += 1.2 * DT;
              crane.updateHook(DT, 0);
              jump = Math.max(jump, el.pos.y - y);
            }
            const now = lugAt(el);
            assert.ok(Math.hypot(now.x - crane.hook.x, now.z - crane.hook.z) < 1e-6, name + ': under the hook in the end');
            layBack(crane, el, at);
          }
        }
        assert.ok(jump < 0.3, `${name}: thrown up by ${jump.toFixed(2)} m on the way`);
        delete crane.tipWorld;
        crane.resetTools();
        crane.place(spot.x, spot.z, spot.heading);
        if (report) console.log(`${name}: ${house === Infinity ? 'no walls yet' : house.toFixed(2) + ' m off the walls'}, ${lot.toFixed(2)} m inside the lot, ${gap.toFixed(2)} m off the crane, largest step ${jump.toFixed(2)} m`);

        for (const el of parts) {
          p.place(el, true);
          if (el.e.kind === 'wall' || el.e.kind === 'wall2') walls.push(extents(p, el.obj));
        }
      }
    }
  }

  // ---------- off the flatbed ----------
  for (const [i, ph] of [[1, 1], [2, 1], [4, 1], [5, 1]]) {
    const g = boot({}, { street: 0 }), p = g.jobs.plots[i], q = new Quaternion();
    g.jobs.fastForward(p, { ph: ph - 1, el: p.phases[0].elements.map(() => 1) }, false);
    const d = new DeliveryTruck(g);
    p.pendingPhase = ph;
    p.layTimber(ph);
    d.dispatch(p, () => {});
    for (const { el } of d.pack) {
      const size = new Box3().setFromObject(el.obj).getSize(new Vector3());
      assert.ok(Math.max(size.x, size.z) < 5.8 && Math.min(size.x, size.z) < 2.3, p.id + ': packed onto the bed');
    }
    for (const t of [0, 0.3, 0.6, 1]) d.transfer(t);
    for (const { el } of d.pack) {
      assert.ok(el.obj.position.distanceTo(el.pos) < 1e-6 && Math.abs(el.obj.scale.x - 1) < 1e-6, p.id + ': set down on the timber');
      assert.ok(el.obj.quaternion.angleTo(q.setFromAxisAngle(new Vector3(0, 1, 0), el.yaw)) < 1e-3, p.id + ': lengthwise');
    }
  }

  // ---------- a reload with a load that still hangs beside the hook ----------
  const disk = {};
  let g = boot(disk, { street: 0 }), p = g.jobs.plots[1];
  g.jobs.current = 1;
  g.jobs.fastForward(p, { ph: 0, el: [] }, false);
  for (const el of p.activeElements()) p.place(el, true);
  p.startElements(1);
  const spot = g.jobs.parkingSpot();
  g.crane.place(spot.x, spot.z, spot.heading);
  g.crane.setMode('work');
  g.crane.outrig = 1;
  const el = p.activeElements()[1], lug = lugAt(el);
  g.crane.ropeLen = 7;
  hold(g.crane, { x: lug.x + 1.2, y: lug.y + 8, z: lug.z });
  g.crane.toggleHook();
  g.crane.updateHook(DT, 0);
  const at = el.pos.clone();
  assert.ok(g.crane.load === el && g.save.write());
  g = boot(disk);
  const { load, hang } = g.crane;
  assert.ok(load && load.pos.distanceTo(at) < 1e-6 && Math.abs(hang.x + 1.2) < 0.01, 'the same load at the same place');
  g.crane.hangLoad(load);
  assert.ok(load.pos.distanceTo(at) < 1e-6);
} finally {
  Object.assign(globalThis, before);
}
