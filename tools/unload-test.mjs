// The end of a pour and of a tip with the real machines, falling material and saves: a slab that is full
// shuts the chute and wastes nothing, and one tip is one arrow change and one message.
// Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot: bootValley } = await import('./stand-world.mjs');
  const { ZONES } = await import('../src/world/layout.js');
  const DT = 1 / 60;
  const boot = (disk) => {
    const g = bootValley(disk);
    Object.assign(g.delivery, { dispatch() {}, resume() {}, serialize: () => ({}) });
    g.meta.teaseTomorrow = () => {};
    return g;
  };
  const near = (a, b, eps, label) => assert.ok(Math.abs(a - b) <= eps, `${label}: ${a} instead of ${b}`);

  // Sit down in a machine with a stick for its tool, a TIP button and a HUD that takes notes.
  function drive(g, type) {
    const tool = { x: 0, y: 0 }, idle = { x: 0, y: 0 };
    const c = { g, tool, tap: false, toasts: [], marks: [] };
    g.input = { fleetIndex: null, keyLabel: (code) => code.slice(3), axis: (n) => (n === 'tool' ? tool : idle), down: () => false,
      consume: (n) => n === 'tip' && c.tap && !(c.tap = false) };
    g.hud = new Proxy({}, { get: (_, k) => (...a) => { if (k === 'toast') c.toasts.push(a); } });
    g.active = g[type];
    g.active.occupied = true;
    c.run = (seconds, until) => {
      for (let i = 0; i < seconds * 60 && !until?.(); i++) {
        g.time += DT;
        g[type].update(DT, g.input);
        g.dirt.update(DT);
        g.jobs.update(DT);
        const label = g.jobs.waypoint()?.label;
        if (label && label !== c.marks.at(-1)) c.marks.push(label);
      }
    };
    return c;
  }
  const snapshot = (g) => {
    const disk = {}, { setItem } = g.sdk;
    g.sdk.setItem = (k, v) => { disk.save = v; return true; };
    g.save.write();
    g.sdk.setItem = setItem;
    return disk;
  };
  const plotAt = (g, index) => {
    const J = g.jobs, p = J.plots[index];
    J.current = index;
    J.upNext = null;
    J.starters = ['bucket', 'load'];
    J.assignWish(p);
    if (p.state === 'locked') p.startDig();
    return p;
  };

  // ---------- pouring ----------
  // beside: that many metres too far back
  function pourAt(g, index, drum, beside = 0) {
    const p = plotAt(g, index), m = g.mixer;
    if (p.state === 'dig') {
      g.clearExcavation(p);
      p.startPour();
    }
    m.resetTools();
    m.capacity = m.load = drum;
    p.poured = p.pourTarget - 2.5;
    g.hints.length = 0;
    g.jobs.notifiedWaste = false;
    m.place(p.def.x, p.def.z + p.design.D / 2 + 6.75 + beside, 0);
    return { p, m, c: drive(g, 'mixer') };
  }

  function checkPour(g, index, drum) {
    // beside the formwork first: missed as ever
    const spill = pourAt(g, index, drum, 4), label = `plot ${spill.p.id}, ${drum} m³`;
    assert.equal(spill.p.wish.kind, 'waste');
    spill.c.tool.y = 1;
    spill.c.run(1.6);
    assert.equal(spill.p.wish.state, 'missed', label + ': real spill');
    assert.equal(g.hints.length, 1);
    assert.equal(spill.p.poured, spill.p.pourTarget - 2.5);
    spill.c.tool.y = 0;
    spill.c.run(3);

    const { p, m, c } = pourAt(g, index, drum);
    c.tool.y = 1;
    c.run(12, () => p.state === 'cure');
    assert.equal(p.state, 'cure', label + ': full');
    const kept = m.load;
    c.run(3);
    assert.equal(m.load, kept, label + ': the chute shuts, the rest stays in the drum');
    near(kept, drum - 2.5, 0.8, label + ': only what was falling is lost');
    assert.equal(m.airborne, 0);
    assert.equal(p.poured, p.pourTarget);
    assert.equal(m.missMarker.visible, false, label + ': no red cross over the finished slab');
    // let go: the control works again, and the finished slab still counts nothing as waste
    c.tool.y = 0;
    c.run(0.2);
    c.tool.y = 1;
    c.run(2);
    assert.ok(m.load < kept - 0.5, label + ': pours again');
    c.tool.y = 0;
    c.run(2);
    assert.equal(p.wish.progress, 0, label + ': no waste');
    assert.deepEqual(g.hints, [], label + ': no hint');
    g.jobs.completePlot(p);
    assert.equal(p.wish.state, 'done', label + ': wish fulfilled');
  }

  // ---------- tipping ----------
  function tipAt(g, load, needed, dug = false) {
    const p = plotAt(g, 1), tr = g.truck;
    if (dug) p.dugVol = p.pitVolume;
    p.spoil = p.spoilTarget - 0.2 - needed;
    g.jobs._tip = null;
    tr.resetTools();
    tr.heap.clear();
    tr.capacity = 10;
    tr.place(ZONES.spoil.x, ZONES.spoil.z, 0);
    for (let i = 0; i < 200; i++) tr.heap.addAt((i % 7 - 3) * 0.3, (i % 15 - 7) * 0.25, load / 200);
    near(tr.load(), load, 0.001, 'load');
    return { p, tr, c: drive(g, 'truck') };
  }
  const delivered = (c) => c.toasts.filter((a) => /spoil delivered/.test(a[1]));
  const dollars = (toast) => +toast[0].replace(/\D/g, '');

  function checkTip(g, way, dug) {
    const { p, tr, c } = tipAt(g, 8.3, 7.8, dug), J = g.jobs, label = `${way}${dug ? ', pit dug' : ''}`;
    const money = J.money, hauled = J.stats.hauled;
    if (way === 'tap') c.tap = true;
    else c.tool.y = 1;
    let ended = false;
    c.run(30, () => {
      ended ||= !tr.unloading && tr.load() < 1;
      if (!ended) assert.ok(c.marks.length < 2, label + ': the arrow waits for the end of the tip');
      return false;
    });
    // plot B: with the pit done, the truck's next stop is the gravel for the driveway
    assert.deepEqual(c.marks, ['Spoil Yard', dug ? 'Gravel Pit' : 'Pit'], label);
    assert.equal(delivered(c).length, 1, label + ': one message ' + JSON.stringify(delivered(c)));
    const out = J.stats.hauled - hauled, paid = J.money - money - (dug ? 1500 : 0);
    near(out, 8.3 - tr.load() - tr.airborne, 0.001, label + ': all soil arrived');
    assert.ok(paid + J.spoilDue >= out * 45 - 0.01 && paid <= out * 45 + 5, `${label}: ${paid} for ${out} m³`);
    if (!dug) near(p.spoil, p.spoilTarget - 0.2 - 7.8 + out, 1e-6, label);
    // what trickled out after the message is part of the next one
    const rest = paid - dollars(delivered(c)[0]), before = J.money;
    assert.ok(rest >= 0 && rest < 8, `${label}: ${rest} left for later`);
    J.onDeposit(ZONES.spoil.x, ZONES.spoil.z, 2);
    c.tool.y = 0;
    c.run(5);
    assert.equal(delivered(c).length, 2);
    assert.equal(dollars(delivered(c)[1]), J.money - before + rest, label);
  }

  // one valley per drum
  {
    const g = boot({});
    checkTip(g, 'hold', false);
    checkTip(g, 'tap', false);
    // too little aboard for the yard to be the next stop: the arrow does not jump there during the tip
    const { c } = tipAt(g, 3, 7.8);
    c.tool.y = 1;
    c.run(25);
    assert.deepEqual(c.marks, ['Pit']);
    assert.equal(delivered(c).length, 1);
    checkTip(g, 'hold', true);
    for (const index of [1, 4]) checkPour(g, index, 8);
  }
  {
    const g = boot({});
    checkTip(g, 'tap', true);
    for (const index of [1, 4]) checkPour(g, index, 12);
  }

  // ---------- reloads: each save goes on to the same end as the valley it was taken from ----------
  const g = boot({});
  {
    const { tr, c } = tipAt(g, 8.3, 7.8), J = g.jobs, saves = [];
    c.tool.y = 1;
    for (const at of [3.5, 9, 13.9]) {
      c.run(at - (saves.at(-1)?.at ?? 0));
      saves.push({ at, disk: snapshot(g) });
    }
    c.run(25);
    for (const { at, disk } of saves) {
      const g2 = boot(disk), J2 = g2.jobs;
      g2.truck.capacity = 10;
      const c2 = drive(g2, 'truck');
      c2.tool.y = 1;
      c2.run(25);
      near(J2.stats.hauled, J.stats.hauled, 0.01, `hauled, reload at ${at}`);
      near(J2.plot.spoil, J.plot.spoil, 0.01, `spoil, reload at ${at}`);
      near(J2.money, J.money, 1, `money, reload at ${at}`);
      near(g2.truck.load(), tr.load(), 0.01, `load, reload at ${at}`);
      assert.deepEqual(delivered(c2), delivered(c), `one message for the whole tip, reload at ${at}`);
      assert.deepEqual(c2.marks, at < 13.7 ? ['Spoil Yard', 'Pit'] : ['Pit'], `arrow, reload at ${at}`);
    }
  }
  {
    // while pouring, and with the last splash still in the air over a full slab
    const { p, m, c } = pourAt(g, 1, 8), saves = [];
    const total = (x) => x.mixer.load + x.mixer.airborne + x.jobs.plot.poured;
    const release = (x) => {
      x.tool.y = 1;
      x.run(5);
      x.tool.y = 0;
      x.run(1);
    };
    c.tool.y = 1;
    for (const until of [() => p.poured > p.pourTarget - 1, () => p.state === 'cure']) {
      c.run(12, until);
      assert.ok(m.airborne > 0.1);
      saves.push({ state: p.state, total: total(g), disk: snapshot(g) });
    }
    release(c);
    assert.deepEqual(saves.map((s) => s.state), ['pour', 'cure']);
    for (const { state, total: before, disk } of saves) {
      const g2 = boot(disk), p2 = g2.jobs.plot, c2 = drive(g2, 'mixer');
      assert.equal(p2.state, state);
      near(total(g2), before, 1e-9, 'concrete after a reload');
      release(c2);
      assert.equal(p2.wish.progress, 0);
      assert.deepEqual(g2.hints, []);
      assert.equal(p2.poured, p.poured);
      near(g2.mixer.load, m.load, 0.1, 'left in the drum');
      assert.equal(g2.jobs.money, g.jobs.money, 'one slab payout');
    }
  }
} finally { globalThis.document = previous; }
console.log('unloading passed');
