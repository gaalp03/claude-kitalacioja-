// The rules of the smooth hauls: what counts as a trip, what it pays, what ends it, and what a save keeps.
// Real machines, soil and concrete; put down along the way instead of driven (see haul-drive-test.mjs).
// Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot } = await import('./stand-world.mjs');
  const { Game } = await import('../src/game/game.js');
  const { Hud } = await import('../src/ui/hud.js');
  const { PLANT_BAY } = await import('../src/world/layout.js');
  const { haulPay, haulStep } = await import('../src/game/haul.js');
  const { streakRate } = await import('../src/game/jobs.js');
  const DT = 1 / 60;
  const ROAD = [20, 0], NEAR = [66, -30], YARD = [66, -52];

  // Plot B, a loaded truck by the pit, the player in it. `cycle`: the valley
  function site({ cycle = 0, plot = 1, disk = {} } = {}) {
    const g = boot(disk), J = g.jobs;
    if (!disk.save) {
      J.cycle = cycle;
      for (const q of J.plots.slice(0, plot)) { q.state = 'finish'; J.fastForward(q, { ph: 9, el: [] }, true); }
      J.current = plot;
      J.plot.startDig();
      J.upNext = null;
      J.starters = ['bucket', 'load'];
      g.excavator.place(-4, -36, 0);
      g.truck.place(4, -26, 0);
      g.active = null;
    }
    g.finds = null;
    g.tutorial.off = true;
    g.told = [];
    g.sounds = [];
    g.toasts = [];
    g.hud = new Proxy({}, { get: (_, k) => (...a) => { if (k === 'hint') g.told.push(a[0]); if (k === 'toast') g.toasts.push(a); } });
    g.audio = { play: (id, o) => { if (id === 'perfect') g.sounds.push(o.rate); }, setWorldPaused() {} };
    g.world.collide = () => null; // nobody drives here: the search for props would take most of the time
    const tool = { x: 0, y: 0 }, idle = { x: 0, y: 0 };
    g.tool = tool;
    g.input = { fleetIndex: null, axis: (n) => (n === 'tool' ? tool : idle), down: () => false, consume: () => false, keyLabel: (c) => c, fingerOn: () => false };
    g.tick = (s = DT) => { for (let i = 0; i < Math.round(s / DT); i++) { g.truck.update(DT, g.active === g.truck ? g.input : null); g.mixer.update(DT, g.active === g.mixer ? g.input : null); g.dirt.update(DT); J.update(DT); } };
    g.sit = (v) => { g.active?.exit(); g.active = v; v?.enter(); };
    g.load = (m3) => { const h = g.truck.heap; for (let i = 0; i < h.h.length; i++) h.h[i] += m3 / h.h.length / h.cell ** 2; g.tick(); };
    g.at = ([x, z], v = g.truck) => { v.place(x, z, z < -40 ? Math.PI : 0); g.tick(); };
    g.trip = () => J.haul.trip;
    // money that did not come from the soil itself
    g.bonus = (fn) => { let sum = 0; const real = J.pay; J.pay = function (a, reason, ...rest) { const v = real.call(this, a, reason, ...rest); if (/Smooth haul/.test(reason)) sum += v; return v; }; fn(); J.pay = real; return sum; };
    g.tipOut = (until = 0.05) => { g.tool.y = 1; for (let i = 0; i < 60 * 14 && g.truck.load() > until; i++) g.tick(); g.tool.y = -1; g.tick(3); g.tool.y = 0; };
    return g;
  }
  const PIT = [4, -26];
  // one whole haul with the truck -> what it paid on top
  const haul = (g, during = () => {}) => g.bonus(() => {
    g.jobs.plot.spoil = 0;
    g.truck.heap.clear();
    g.at(PIT);
    g.sit(g.truck);
    g.load(8);
    g.at(ROAD);
    assert.ok(g.trip()?.ok, 'under way');
    during();
    g.at(YARD);
    g.tipOut();
    assert.equal(g.trip(), null);
  });

  // ---------- pay and sound of a row, in valleys 1 and 3 ----------
  assert.deepEqual([1, 2, 3, 4, 5, 6, 40].map(haulPay), [150, 200, 250, 300, 350, 350, 350]);
  const one = site();
  for (const [cycle, sums] of [[0, [150, 200, 250, 300, 350, 350]], [2, [225, 300, 375, 450, 525, 525]]]) {
    const g = cycle ? site({ cycle }) : one;
    assert.deepEqual(sums.map(() => haul(g)), sums, `valley ${cycle + 1}`);
    assert.deepEqual(g.sounds, sums.map((_, i) => streakRate(haulStep(i + 1) + 1)), 'each a step higher, like the perfect fits');
    assert.equal(g.told.length, 1, 'explained once');
    assert.match(g.told[0], cycle ? /\$225/ : /\$150/);
    assert.deepEqual(g.toasts.filter((x) => /Smooth/.test(x[1])).map((x) => x[1]).slice(0, 2), ['Smooth haul', 'Smooth haul x2']);
  }

  // ---------- missed: a bump, too late, another machine ----------
  {
    const g = one, J = g.jobs;
    g.told.length = g.toasts.length = 0;
    const miss = (label, during) => {
      g.tick(2);
      J.haul.row = 3;
      const money = J.money, stats = J.stats.hauled;
      const trips = J.stats.smoothHauls;
      assert.equal(haul(g, during), 0, label);
      assert.equal(J.stats.smoothHauls, trips);
      assert.equal(J.stats.bestSmoothRun, 6);
      g.tick(1); // the last slice of the soil's own pay
      assert.ok(Math.abs(J.money - money - (J.stats.hauled - stats) * 45) < 2, label + ': the soil pays as ever');
      assert.equal(J.haul.row, 0, label + ' ends the row');
      assert.deepEqual([g.told, g.toasts.filter((x) => !/spoil delivered/.test(x[1]))], [[], []], label + ': not a word');
    };
    miss('bump', () => {
      const { collide } = g.world, t = g.truck;
      g.world.collide = () => true;
      t.speed = 2.1;
      t._integrate(DT);
      assert.ok(g.trip().ok, 'a nudge is fine');
      t.speed = 6;
      t.bumpCooldown = 0;
      t._integrate(DT);
      g.world.collide = collide;
      t.speed = 0;
      assert.equal(g.trip().ok, false);
    });
    miss('too late', () => { const { left } = g.trip(); g.tick(left - 0.1); assert.ok(g.trip().ok); g.tick(0.2); assert.equal(g.trip().ok, false); });
    miss('change of machine', () => { g.sit(g.excavator); g.tick(); assert.equal(g.trip(), null); g.sit(g.truck); g.tick(1); assert.equal(g.trip(), null, 'no second go'); });
    // somebody else's bump is none of its business
    assert.equal(haul(g, () => J.haul.onBump(g.mixer)), 150);
  }

  // ---------- pause ----------
  {
    const g = one;
    haul(g, () => {
      const { left } = g.trip();
      Object.assign(g, { sdk: { ...g.sdk, gameplayStop() {}, gameplayStart() {} }, resetFps() {} });
      for (const set of [{ menuPaused: true }, { adPaused: true }, { inactive: true }]) {
        Object.assign(g, set);
        g.input.setPaused = () => {};
        Game.prototype.updatePause.call(g);
        assert.ok(g.paused, 'the loop leaves Jobs.update() out while paused');
        for (const k in set) g[k] = false;
      }
      Game.prototype.updatePause.call(g);
      assert.equal(g.trip().left, left);
      assert.ok(g.trip().ok, 'a pause does not end it');
    });
  }

  // ---------- once per load ----------
  {
    const g = one, J = g.jobs;
    J.haul.row = 0;
    J.plot.spoil = 0;
    g.truck.heap.clear();
    g.at(PIT);
    // moving along the pit is no departure, and an almost empty truck none either
    g.load(3);
    g.at(ROAD);
    assert.equal(g.trip(), null, '3 m³ are not enough');
    g.at(PIT);
    g.load(6);
    g.at([4, -20]);
    assert.equal(g.trip(), null, 'still at the pit');
    g.at(ROAD);
    const { left } = g.trip();
    // back and forth over the start: the clock runs on
    for (let i = 0; i < 4; i++) { g.at(PIT); g.at(ROAD); }
    assert.ok(g.trip().left < left && g.trip().left > left - 0.5);
    const trips = J.stats.smoothHauls;
    // tipped in portions, with trips in between: paid once
    assert.equal(g.bonus(() => {
      for (const rest of [7, 5, 3, 1, 0.05]) {
        g.at(YARD);
        g.tipOut(rest);
        for (const spot of [NEAR, ROAD, PIT, ROAD]) g.at(spot);
        assert.equal(g.trip(), null);
      }
    }), 150);
    assert.equal(J.stats.smoothHauls, trips + 1);
    // topping up what is left does not make a new load of it...
    J.plot.spoil = 0;
    g.at(PIT);
    g.load(9);
    g.at(ROAD);
    assert.equal(g.bonus(() => { g.at(YARD); g.tipOut(7.5); }), 200);
    g.at(PIT);
    g.load(0.8);
    g.at(ROAD);
    assert.equal(g.trip(), null);
    // ...a mostly new one does
    g.at(YARD);
    g.tipOut();
    J.plot.spoil = 0;
    g.at(PIT);
    g.load(7);
    g.at(ROAD);
    assert.ok(g.trip().ok);
    // tipped out on the way: over without a word
    g.tipOut();
    g.tick(1);
    assert.equal(g.trip(), null);
    // the yard needs nothing more: no trip
    g.at(PIT);
    J.plot.spoil = J.plot.spoilTarget;
    g.load(8);
    g.at(ROAD);
    assert.equal(g.trip(), null);
  }

  // ---------- mixer, and a reload on the way ----------
  const pourSite = (g) => {
    const p = g.jobs.plot;
    g.truck.heap.clear();
    g.truck.place(-58, 38, Math.PI);
    g.clearExcavation(p);
    p.startPour();
    g.sit(g.mixer);
  };
  const fill = (g, m3) => {
    g.at([PLANT_BAY.x, PLANT_BAY.z + 3.55], g.mixer);
    for (let i = 0; i < 60 * 12 && g.mixer.load < m3; i++) g.tick();
    assert.ok(g.mixer.load >= m3 - 0.01);
  };
  const pour = (g, s) => {
    const p = g.jobs.plot;
    g.at([p.def.x, p.def.z + p.pit.hz + 5], g.mixer);
    g.tool.y = 1;
    g.tick(s);
    g.tool.y = 0;
    g.tick(1.5);
  };
  {
    // filled while the pit is still being dug: parked at the formwork by then, there is no trip left to pay
    const g = site(), p = g.jobs.plot, early = () => {
      p.state = 'dig';
      g.sit(g.mixer);
      g.mixer.load = 0;
      fill(g, 8);
    };
    early();
    g.at([p.def.x, p.def.z + p.pit.hz + 5], g.mixer);
    pourSite(g);
    assert.equal(g.bonus(() => pour(g, 1)), 0, 'no drive, no bonus');
    assert.equal(g.trip(), null);
    assert.ok(p.poured > 0.2 && g.told.length === 0);
    // still under the chute, the drive is ahead and counts
    early();
    p.state = 'pour';
    g.at(ROAD, g.mixer);
    assert.ok(g.trip()?.ok);
  }
  // The qualifying trip predates the daily job. Finish it across two machines and a save.
  {
    const { Meta, dayKey } = await import('../src/game/meta.js');
    const { LANGS, setLang } = await import('../src/core/i18n.js');
    const disk = {}, g = site({ disk }), M = new Meta(g);
    const { ACHIEVEMENTS } = await import('../src/game/achievements.js');
    const medal = ACHIEVEMENTS.find(a => a.id === 'smoothRun');
    const mixed = site();
    haul(mixed);
    const medals = new Meta(mixed);
    assert.equal(medals.takeSteps(medal), null);
    pourSite(mixed);
    fill(mixed, 8);
    mixed.at(ROAD, mixed.mixer);
    pour(mixed, 1);
    assert.equal(medals.takeSteps(medal).need, 2);
    pour(mixed, 0.7);
    assert.equal(mixed.jobs.stats.bestSmoothRun, 2);
    const six = new Meta(one);
    assert.deepEqual(six.medalState(medal).steps.map(s => s.need), [2, 4, 6]);
    assert.equal(six.takeSteps(medal).n, 3);
    const days = Array.from({ length: 100 }, (_, i) => dayKey(new Date(2030, 0, i + 1)));
    for (const day of days) {
      M.makeJobs(day);
      assert.notEqual(M.jobs.list[0].id, 'smooth');
    }
    haul(g);
    g.jobs.cycle++;
    assert.ok(days.some(day => {
      M.makeJobs(day);
      const job = M.jobs.list[0];
      return job.id === 'smooth' && job.target === 2;
    }));
    assert.equal(M.jobs.list[0].base, 1);
    M.jobs.day = dayKey();
    assert.equal(M.earthworksOffer().target, 10);
    haul(g);
    assert.equal(M.earthworksOffer(), null);
    M.jobs.list[1].done = M.jobs.list[2].done = true;
    assert.equal(M.takeSteps(medal).need, 2);
    g.meta = M;
    g.save.write();
    const legacy = JSON.parse(disk.save);
    delete legacy.jobs.stats.bestSmoothRun;
    assert.equal(site({ disk: { save: JSON.stringify(legacy) } }).jobs.stats.bestSmoothRun, 2);
    const r = site({ disk }), restored = new Meta(r);
    restored.restore(JSON.parse(disk.save).meta);
    assert.equal(restored.takeSteps(medal), null);
    assert.equal(restored.jobInfo(restored.jobs.list[0]).have, 1);
    pourSite(r);
    fill(r, 8);
    r.at(ROAD, r.mixer);
    pour(r, 1);
    assert.equal(r.jobs.stats.smoothHauls, 3);
    const snapshot = JSON.stringify(restored.serialize());
    for (const [lang] of LANGS) {
      setLang(lang);
      restored.restore(JSON.parse(snapshot));
      const info = restored.jobInfo(restored.jobs.list[0]);
      assert.match(info.text, /×2/);
      assert.equal(info.text.startsWith('Smooth hauls'), lang === 'en');
      const before = r.jobs.money;
      restored.checkJobs();
      assert.equal(r.jobs.money - before, 5000 * restored.mult);
      assert.ok(restored.jobs.all);
      restored.restore(JSON.parse(JSON.stringify(restored.serialize())));
      restored.checkJobs();
      assert.equal(r.jobs.money - before, 5000 * restored.mult);
    }
    setLang('en');
    r.meta = restored;
    r.save.write();
    const paid = site({ disk });
    paid.meta = new Meta(paid);
    paid.meta.restore(JSON.parse(disk.save).meta);
    const balance = paid.jobs.money;
    paid.meta.checkJobs();
    assert.equal(paid.jobs.money, balance);
    paid.at(ROAD, paid.mixer);
    pour(paid, 0.7);
    assert.equal(paid.jobs.stats.smoothHauls, 3);
  }
  {
    const disk = {}, g = site(), J = g.jobs, p = J.plot;
    g.sdk.setItem = (k, v) => { disk.save = v; return true; };
    pourSite(g);
    p.pourTarget = 11;
    fill(g, 3);
    g.at(ROAD, g.mixer);
    assert.equal(g.trip(), null, '3 of 11 m³ are not enough');
    fill(g, 8);
    g.at(ROAD, g.mixer);
    assert.ok(g.trip().ok);
    g.tick(3);
    J.haul.row = 1;
    const before = { ...g.trip() };
    g.save.write();
    const r = site({ disk });
    assert.equal(r.active, r.mixer);
    r.jobs.plot.pourTarget = 11;
    assert.deepEqual(r.trip(), before, 'the clock goes on where it stood');
    r.tick();
    assert.ok(Math.abs(r.trip().left - before.left + DT) < 1e-6 && r.trip().ok);
    assert.equal(r.bonus(() => pour(r, 1)), 200, 'second in a row');
    assert.ok(r.jobs.plot.poured > 0.2 && r.mixer.load > 5);
    // poured in portions, topped up in between: nothing extra
    assert.equal(r.bonus(() => {
      for (let i = 0; i < 2; i++) { r.at(ROAD, r.mixer); pour(r, 0.7); }
      fill(r, 8);
      r.at(ROAD, r.mixer);
      pour(r, 0.7);
    }), 0);
    assert.equal(r.jobs.haul.row, 2);

    // missed stays missed through a reload; the row and the leftovers are kept too
    J.haul.onBump(g.mixer);
    g.save.write();
    const r2 = site({ disk });
    assert.equal(r2.trip().ok, false);
    assert.equal(r2.bonus(() => pour(r2, 1)), 0);
    assert.equal(r2.trip(), null);

    // a save from before the bonus, on the way: nothing runs, nothing breaks, and the next load counts
    const old = JSON.parse(disk.save);
    delete old.jobs.stats.smoothHauls;
    delete old.jobs.haul;
    delete old.jobs.stats.haulTold;
    const r3 = site({ disk: { save: JSON.stringify(old) } });
    assert.equal(r3.jobs.stats.smoothHauls, 0);
    assert.deepEqual([r3.trip(), r3.jobs.haul.row], [null, 0]);
    r3.tick(0.5);
    assert.equal(r3.trip(), null);
    r3.mixer.load = 0;
    r3.jobs.plot.pourTarget = 11;
    fill(r3, 8);
    r3.at(ROAD, r3.mixer);
    assert.ok(r3.trip().ok && r3.told.length === 1);
    // damaged entries
    for (const haul of [{ row: -1, trip: { type: 'crane', left: 1, par: 2, ok: true } }, { row: 'x', trip: { type: 'truck', left: 99, par: 2, ok: true } }, { trip: { type: 'truck', left: null, par: 2 } }, 5]) {
      r3.jobs.haul.restore(haul);
      assert.deepEqual([r3.trip(), r3.jobs.haul.row], [null, 0]);
    }
  }

  // ---------- the hard wish: every haul for the plot a smooth one ----------
  {
    const g = one, J = g.jobs, p = J.plot, state = () => p.wish?.state;
    const fresh = (hard = true) => { p.state = 'dig'; p.wish = { kind: 'stores', state: 'open', progress: 0, hard }; p.spoil = 0; g.truck.heap.clear(); J.haul.trip = null; g.sit(g.truck); g.at(PIT); };
    const wish = (during, after = 'missed') => { for (const hard of [true, false]) { fresh(hard); during(); assert.equal(state(), hard ? after : 'open', `${during}`); } };
    wish(() => haul(g), 'open');
    wish(() => haul(g, () => J.haul.onBump(g.truck)));
    wish(() => haul(g, () => g.tick(g.trip().left + 0.1)));
    wish(() => haul(g, () => { g.sit(g.excavator); g.tick(); g.sit(g.truck); }));
    // around the clock: tipped out before it ends, or a load too small for it
    wish(() => { g.load(8); g.at(ROAD); assert.ok(g.trip().ok); g.tipOut(); g.tick(1); });
    wish(() => { g.load(3); g.at(ROAD); assert.equal(g.trip(), null); g.at(YARD); g.tipOut(); });
    // tipped in two goes, and what is left over or no longer needed: nothing to hold against anybody
    wish(() => { g.load(8); g.at(ROAD); g.at(YARD); g.tipOut(4); g.at(ROAD); g.at(YARD); g.tipOut(); }, 'open');
    wish(() => { p.spoil = p.spoilTarget; g.load(3); g.at(ROAD); g.at(YARD); g.tipOut(); }, 'open');
    wish(() => { g.load(3); p.state = 'pour'; g.at(ROAD); g.at(YARD); g.tipOut(); }, 'open');
    // the last bit the yard needs runs on the clock
    wish(() => { p.spoil = p.spoilTarget - 2; g.load(2.5); g.at(ROAD); assert.ok(g.trip().ok); g.at(YARD); g.tipOut(); }, 'open');
    fresh();
    pourSite(g);
    const target = p.pourTarget;
    p.pourTarget = 11;
    const drum = (m3, after) => { p.wish = { kind: 'stores', state: 'open', progress: 0, hard: true }; g.mixer.load = 0; g.tick(); fill(g, m3); g.at(ROAD, g.mixer); g.at([-20, 0], g.mixer); pour(g, 0.7); assert.equal(state(), after, m3 + ' m³ of concrete'); };
    drum(8, 'open');
    drum(3, 'missed');
    p.pourTarget = target;
    p.wish = null;
    p.state = 'dig';
  }

  // ---------- a loaded truck still at the pit after a reload ----------
  {
    const disk = {}, g = site();
    g.sdk.setItem = (k, v) => { disk.save = v; return true; };
    g.sit(g.truck);
    g.load(8);
    g.save.write();
    const r = site({ disk });
    r.tick();
    r.at(ROAD);
    assert.ok(r.trip().ok, 'counts from there');
  }

  // ---------- the first plot of a career has none, that of a later valley does ----------
  for (const [cycle, runs] of [[0, false], [1, true]]) {
    const g = site({ cycle, plot: 0 }), { x, z } = g.jobs.plot.def;
    g.sit(g.truck);
    g.at([x + 8, z]);
    g.load(8);
    g.at(ROAD);
    assert.equal(!!g.trip(), runs, `valley ${cycle + 1}`);
  }

  // ---------- the row goes along to the next valley ----------
  {
    const g = one;
    let kept;
    g.jobs.haul.row = 4;
    g.save = { store: (d) => { kept = d; return false; } };
    Game.prototype.newValley.call(g);
    assert.ok(kept.jobs.stats.bestSmoothRun >= 6);
    assert.deepEqual(JSON.parse(JSON.stringify(kept.jobs.haul)), { row: 4 });
    g.save = { mark() {} };
  }

  // ---------- the bar in the machine panel ----------
  {
    const el = document.createElement('div');
    el.innerHTML = '<span>Smooth haul</span><div class="bar"><i></i></div><b></b>';
    el.hidden = true;
    const haulState = { trip: null, offer: () => '$150' }, hud = Object.assign(Object.create(Hud.prototype), { game: { jobs: { haul: haulState } }, mVals: {} });
    const [, bar, pay] = el.children, show = (type = 'truck') => { hud.updateHaul(el, { type }); return [el.hidden, bar.children[0].style.width, el.classList.contains('missed'), pay.textContent]; };
    bar.firstElementChild = bar.children[0];
    assert.equal(show()[0], true);
    haulState.trip = { type: 'truck', left: 20, par: 40, ok: true };
    assert.deepEqual(show(), [false, '50%', false, '+$150']);
    assert.equal(show('mixer')[0], true, 'only in the machine that hauls');
    show();
    haulState.trip.ok = false;
    assert.deepEqual(show(), [false, '50%', true, '–']);
    haulState.trip = null;
    assert.equal(show()[0], true);
    haulState.trip = { type: 'truck', left: 40, par: 40, ok: true };
    assert.deepEqual(show(), [false, '100%', false, '+$150']);
  }

  // ---------- nothing is allocated while driving ----------
  {
    setFlagsFromString('--expose_gc');
    const gc = runInNewContext('gc'), g = one, J = g.jobs;
    J.plot.spoil = 0;
    g.truck.heap.clear();
    g.at(PIT);
    g.sit(g.truck);
    g.load(8);
    g.at(ROAD);
    assert.ok(g.trip().ok);
    const loop = (n) => { for (let i = 0; i < n; i++) J.haul.update(1e-6); };
    loop(20000);
    // The engine's own work (compiling in the background) shows up in single rounds: what the game
    // allocates is there in every one.
    const rounds = [];
    for (let i = 0; i < 7; i++) {
      gc();
      const before = process.memoryUsage().heapUsed;
      loop(20000);
      rounds.push(process.memoryUsage().heapUsed - before);
    }
    const grown = Math.min(...rounds);
    assert.ok(g.trip().ok && grown < 20000 * 4, `${grown} bytes in 20,000 frames`);
  }
} finally { globalThis.document = previous; }
console.log('smooth haul rules passed');
