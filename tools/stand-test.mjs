// Every contract starts ready to dig: at each handover the crew parks excavator and truck at the next
// pit, on the real ground with all its props, and the first SCOOP lands in the truck without driving.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
import { boot, checkClear } from './stand-world.mjs';
import { digStand, soilInReach } from '../src/game/parking.js';

const oldDocument = globalThis.document;
globalThis.document = makeDocument();
const DT = 1 / 60;

const where = (g) => JSON.stringify(g.vehicles.map((v) => [v.type, v.pos.x.toFixed(2), v.pos.z.toFixed(2), v.heading.toFixed(2)]));

// one press of SCOOP, or as many as the arm finds soil for
function dig(g, scoops) {
  const { excavator: ex, truck } = g, before = truck.load();
  let n = 0, was = 'idle', t = 0, dug = 0, tilt = 0;
  g.input.held = true;
  const x = ex.pos.x, z = ex.pos.z;
  while (n < scoops && t < scoops * 14) {
    g.step(DT);
    t += DT;
    const s = ex.assist.state;
    if (s === 'lift' && was !== 'lift') dug += ex.fill;
    if (was === 'dump' && s !== 'dump') n++;
    if (n === scoops) g.input.held = false;
    was = s;
    tilt = Math.max(tilt, Math.abs(ex.pitch), Math.abs(ex.roll));
    if (t > 20 && s === 'idle') break;
  }
  g.input.held = false;
  for (let i = 0; i < 60; i++) g.step(DT);
  return { n, t, dug, tilt, landed: truck.load() - before, moved: Math.hypot(ex.pos.x - x, ex.pos.z - z) };
}

const report = process.argv.includes('--report');
{
  const disk = {}, g = boot(disk), J = g.jobs;
  assert.equal(g.active, g.excavator, 'a new game starts in the excavator');
  assert.equal(g.excavator.mode, 'dig');
  assert.equal(J.upNext, null);
  assert.ok(soilInReach(J.plot, g.excavator) > 0);
  for (const id of 'ABCDE') {
    const p = J.plot;
    assert.equal(p.id, id);
    // the machines a player leaves behind: crane at the house, a loaded truck
    p.state = 'finish';
    g.clearExcavation(p);
    const side = p.toWorld(p.def.lotW / 2 + 3, 0);
    g.crane.place(side.x, side.z, 0);
    J.fastForward(p, { ph: 9, el: [] }, true);
    if (id === 'B') g.truck.heap.addAt(0, 0, 3);
    const load = g.truck.load();
    g.active?.exit();
    g.enterVehicle(id === 'C' ? g.truck : g.crane);
    J.completePlot(p);
    const next = J.plot, at = where(g);
    assert.equal(J.upNext, 'bring');
    // the page closed during the party: the next boot brings the machines
    g.save.write();
    const early = { ...disk };
    while (!g.menus.open) { assert.equal(where(g), at, 'nothing moves before the card'); g.updateHandover(DT); }
    assert.equal(J.upNext, 'seat');
    const t0 = performance.now();
    const again = digStand(next, g.excavator, g.truck);
    const ms = performance.now() - t0;
    assert.ok(again.truck, next.id + ' has room for both');
    checkClear(g, next);
    assert.ok(Math.abs(g.truck.load() - load) < 1e-9, 'the load comes along');
    const share = soilInReach(next, g.excavator) / next.pitVolume;
    const parked = where(g);
    // a reload with the card open, and one before it
    g.save.write();
    if (id === 'B' || id === 'E') {
      for (const [d, label] of [[{ ...disk }, 'card open'], [early, 'party']]) {
        const r = boot(d);
        assert.equal(where(r), parked, label);
        assert.equal(r.active, r.excavator, label);
        assert.equal(r.excavator.mode, 'dig', label);
        assert.ok(Math.abs(r.truck.load() - load) < 0.1, `${label}: ${r.truck.load()} of ${load} m³`);
      }
    }
    // Next plot
    g.startDigging();
    g.menus.open = null;
    g.paused = false;
    assert.equal(g.active, g.excavator);
    assert.equal(g.excavator.mode, 'dig');
    assert.equal(where(g), parked);
    const s = dig(g, 1);
    if (report) {
      const e = g.excavator, tr = g.truck, r = (v) => +v.toFixed(2);
      console.log(next.id, { share: r(share), ms: r(ms), ex: [r(e.pos.x - next.def.x), r(e.pos.z - next.def.z), r(e.heading)], tr: [r(tr.pos.x - next.def.x), r(tr.pos.z - next.def.z), r(tr.heading)], pit: next.pit, lot: next.lot }, s);
      if (process.argv.includes('--long')) console.log('  15 scoops', (g.truck.capacity = 99, dig(g, 15)));
    }
    assert.equal(s.n, 1, next.id + ': one press, one scoop');
    assert.ok(s.dug > 0.3 && s.landed > s.dug * 0.95, `${next.id}: ${s.landed.toFixed(2)} of ${s.dug.toFixed(2)} m³ land in the truck`);
    assert.ok(s.moved < 0.05, 'nobody drives');
    // a reload in the middle of the pit moves nothing and keeps the seat
    if (id === 'B') {
      const v = g.truck;
      g.active.exit();
      g.enterVehicle(v);
      v.place(v.pos.x + 1, v.pos.z, v.heading);
      g.excavator.setMode('drive');
      g.save.write();
      const r = boot({ ...disk });
      assert.equal(where(r), where(g), 'a running pit stays as it was');
      assert.equal(r.active, r.truck);
      assert.equal(r.excavator.mode, 'drive');
    }
  }
}
{
  // no room at the next pit: the machines stay where they are, and the player gets the excavator to drive there
  const g = boot({}), J = g.jobs, p = J.plot, next = J.plots[1];
  J.fastForward(p, { ph: 9, el: [] }, true);
  J.completePlot(p);
  const wall = { box: true, x: next.def.x, z: next.def.z, hx: 20, hz: 20, yaw: 0 }, at = where(g);
  g.world.colliders.push(wall);
  assert.equal(digStand(next, g.excavator, g.truck), null);
  g.bringMachines();
  assert.equal(where(g), at);
  g.startDigging();
  assert.equal(g.active, g.excavator);
  assert.equal(g.excavator.mode, 'drive');
  // room for the excavator, but not for a truck this big
  g.world.colliders.pop();
  const only = digStand(next, g.excavator, Object.assign(Object.create(g.truck), { colliders: [{ x: 0, z: 0, r: 8 }] }));
  assert.ok(only.excavator && !only.truck);
}
globalThis.document = oldDocument;
