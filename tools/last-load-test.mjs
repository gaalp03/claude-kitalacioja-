// The last load of a pit: Auto loading stop, arrow, smooth haul and TIP button agree on the least that is worth
// a trip, and one tap on TIP then finishes the quota. Real machines, soil and saves on plot B.
// Run from tools/test-unit.mjs (plain Node, no renderer). `--part=0` or `1` runs half of it.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const only = process.argv.find((a) => a.startsWith('--part='))?.slice(7), part = (n) => !only || +only === n;
const previous = { document: globalThis.document, window: globalThis.window };
globalThis.document = makeDocument();
globalThis.window = { addEventListener() {}, innerWidth: 844, innerHeight: 390 };
try {
  const { boot } = await import('./stand-world.mjs');
  const { ZONES } = await import('../src/world/layout.js');
  const { MIN_TIP } = await import('../src/vehicles/truck.js');
  const { TouchControls } = await import('../src/ui/touch.js');
  const DT = 1 / 60, YARD = [ZONES.spoil.x, ZONES.spoil.z, 0], PIT = [4, -26, 0], ROAD = [20, 0, 0];

  // The player on touch in a valley working on plot B; `disk`: a save to go on with.
  function site(disk = {}) {
    const g = boot(disk), J = g.jobs;
    if (!disk.save) {
      J.plots[0].state = 'finish';
      J.fastForward(J.plots[0], { ph: 9, el: [] }, true);
      J.current = 1;
      J.plot.startDig();
      J.upNext = 'bring';
      g.bringMachines();
      g.startDigging();
      J.starters = ['bucket', 'load'];
    }
    J.upNext = null;
    g.finds = null;
    g.tutorial.off = true;
    g.world.collide = () => null;
    g.marks = [];
    g.paid = [];
    const { pay } = J;
    J.pay = function (amount, reason, ...rest) { g.paid.push(reason); return pay.call(this, amount, reason, ...rest); };
    const idle = { x: 0, y: 0 }, taps = new Set();
    g.input = { fleetIndex: null, held: false, lastDevice: 'touch', resetHandlers: [], keyLabel: (c) => c, axis: () => idle, fingerOn: () => false,
      down: (n) => n === 'action' && g.input.held, consume: (n) => taps.delete(n) };
    g.renderer = { domElement: document.createElement('canvas') };
    const tc = new TouchControls(g);
    g.button = () => { tc.update(); return tc.btn.action._as === 'tip'; }; // does the big button say TIP?
    g.tap = () => { assert.ok(g.button(), 'TIP is there to tap'); taps.add('tip'); };
    g.sit = (v) => { g.active?.exit(); g.active = v; v.enter(); };
    g.excavator.update(DT); // makes the assist
    g.tick = () => {
      g.time += DT;
      g.active.update(DT, g.input);
      if (g.active !== g.truck) g.truck.update(DT);
      g.dirt.update(DT);
      J.update(DT);
      const label = J.waypoint()?.label;
      if (label !== g.marks.at(-1)) g.marks.push(label);
    };
    g.run = (s, done) => { for (let i = 0; i < s * 60; i++) { if (done?.()) return true; g.tick(); } return !!done?.(); };
    g.count = (reason) => g.paid.filter((r) => r.startsWith(reason)).length;
    return g;
  }
  // what is aboard and what the plot still needs, with the whole pit dug or not
  function set(g, load, needed, dug = false) {
    const { truck, jobs: J } = g, { heap } = truck, p = J.plot;
    truck.resetTools();
    g.dirt.packetCount = 0;
    heap.h.fill(load / heap.h.length / heap.cell ** 2);
    p.spoil = p.spoilTarget - 0.2 - needed;
    p.measurePit = () => { p.dug = dug ? p.digTarget : p.digTarget / 2; };
    p.measurePit();
    J.haul.trip = null;
    J.haul.cargo.truck = { load: -1, x: 0, z: 0, plot: -1, fresh: -1, old: 0 };
    J._yardTrip = undefined;
    g.marks.length = g.paid.length = 0;
  }
  const saved = (g) => { const disk = {}; g.sdk.setItem = (k, v) => { disk.save = v; return true; }; g.save.write(); return disk; };
  const place = (g, at) => { g.truck.place(...at); g.truck.speed = 0; g.tick(); };

  // ---------- everything agrees on which load is worth the trip ----------
  const g = site(), J = g.jobs, { truck } = g;
  g.sit(truck);
  if (part(0)) for (const needed of [0.05, 0.2, 0.3499, 0.35, 0.36, 0.7, 2, 7.8]) for (const load of [0.03, 0.2, 0.3, 0.3499, 0.35, 0.3501, 0.36, 0.5, 0.71, 2.01, 4.1, 8]) {
    const name = `${load} m³ aboard, ${needed} needed`;
    g.truck.place(...PIT);
    set(g, load, needed);
    const full = truck.load() >= J.loadTarget(), goes = J.soilForYard(truck.load());
    if (full) assert.ok(goes, name + ': Auto stops for a trip');
    if (goes && load <= 4) assert.ok(truck.load() > J.loadTarget() - 1e-6, name + ': and not before');
    g.tick(); // loaded here
    assert.equal(g.marks.at(-1), goes ? 'Spoil Yard' : 'Pit', name);
    place(g, ROAD);
    assert.equal(!!J.haul.trip, goes, name + ': smooth haul');
    place(g, YARD);
    assert.equal(g.button(), load >= MIN_TIP, name + ': TIP');
    if (goes) assert.ok(g.button() && !J.truckWanted, name + ': can be tipped');
    else if (load < MIN_TIP) assert.ok(J.truckWanted, name + ': the crew brings the truck back');
  }

  // ---------- one tap finishes the quota ----------
  function finish(g, name, trip) {
    const { truck, jobs: J } = g, p = J.plot, was = g.marks.length;
    let landed = false, t = 0;
    const ended = g.run(40, () => {
      t += DT;
      if (p.state === 'dig' && J.spoilNeeded(p) > 0) assert.ok(g.marks.every((m) => m === 'Spoil Yard'), `${name}: the arrow waits, ${g.marks} at ${t.toFixed(1)} s`);
      if (truck.airborne > 0) assert.equal(g.marks.at(-1) ?? 'Spoil Yard', 'Spoil Yard', name + ': until the last of it has landed');
      landed ||= J.spoilNeeded(p) === 0;
      return landed && !truck.autoTip && truck.tip === 0;
    });
    assert.ok(ended, `${name}: ${J.spoilNeeded(p)} m³ still needed, ${truck.load()} aboard`);
    g.run(3);
    assert.equal(p.state, 'pour', name);
    assert.equal(g.count('Foundation pit finished'), 1, name + ': paid once');
    assert.equal(g.count('Smooth haul'), trip ? 1 : 0, name + ': smooth haul');
    assert.deepEqual(g.marks.slice(was), [...(was ? [] : ['Spoil Yard']), J.gravel.open ? 'Gravel Pit' : 'Formwork'], name + ': one change of the arrow');
  }
  // each valley gives one pit: the save from the pit serves them all
  g.truck.place(...PIT);
  set(g, 0.3, 0.2, true);
  const start = saved(g);
  for (const [load, needed, n] of [[0.35, 0.2, 0], [0.36, 0.2, 1], [0.7, 0.7, 0]]) if (part(n)) {
    const g1 = site(start), name = `${load} m³ for ${needed}`;
    g1.sit(g1.truck);
    set(g1, load, needed, true);
    g1.tick();
    place(g1, ROAD);
    assert.ok(g1.jobs.haul.trip?.ok, name);
    place(g1, YARD);
    const saves = [['before the tip', saved(g1), true]];
    g1.tap();
    // raised but still full, running out, and nearly done
    for (const s of [0.8, 2.2, 2.5]) {
      g1.run(s);
      if (g1.jobs.plot.state === 'dig') saves.push([`${g1.truck.load().toFixed(2)} left, body at ${g1.truck.tip.toFixed(2)}`, saved(g1), !!g1.jobs.haul.trip]);
    }
    assert.ok(saves.length > 2);
    finish(g1, name, true);
    for (const [when, disk, trip] of saves.slice(0, load === 0.36 ? 9 : needed === 0.2 ? 1 : 0)) {
      const g2 = site(disk), what = `${name}, reload ${when}`;
      g2.sit(g2.truck);
      g2.jobs.plot.measurePit = () => { g2.jobs.plot.dug = g2.jobs.plot.digTarget; };
      g2.jobs.plot.measurePit();
      g2.tick();
      assert.equal(g2.marks.at(-1), 'Spoil Yard', what);
      g2.tap();
      finish(g2, what, trip);
    }
  }

  // ---------- just below: no trip, more soil first, in the reported pit (7.6 of 8 m³, 0.30 aboard) ----------
  if (part(0)) {
    const load = 0.3, g1 = site(start), { jobs: J1, truck: tr, excavator: ex } = g1, name = `${load} m³`;
    delete J1.plot.measurePit;
    const fill = () => { const { heap } = tr; heap.h.fill(load / heap.h.length / heap.cell ** 2); };
    fill();
    g1.sit(tr);
    for (const x of [g1, site(saved(g1))]) {
      x.sit(x.truck);
      x.truck.place(...YARD);
      x.tick();
      assert.equal(x.marks.at(-1), 'Pit', name);
      assert.ok(!x.button() && x.jobs.truckWanted, name + ': the crew brings it back');
    }
    g1.sit(ex);
    g1.jobs.upNext = 'bring';
    g1.bringMachines();
    g1.jobs.upNext = null;
    ex.setMode('dig');
    g1.tick();
    ex.assist.auto = true;
    ex.assist.start(true);
    assert.ok(g1.run(40, () => !ex.assist.active && !ex.assist.auto), name + ': Auto stops by itself');
    assert.ok(tr.load() >= MIN_TIP && J1.soilForYard(tr.load()), `${name}: with a load to tip, ${tr.load()}`);
  }
} finally { Object.assign(globalThis, previous); }
console.log('last load passed');
