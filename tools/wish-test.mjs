// The client's wish of the next plot, with raised stakes or without: the choice on the result card and in
// the pause menu, every kind met and missed on every plot of both streets, pay, saves and older saves, and
// that a careful pour spills nothing at all. The hard wish for smooth hauls: haul-test.mjs, haul-drive-test.mjs.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Terrain, MAT } from '../src/world/terrain.js';
import { formatMoney } from '../src/core/util.js';
import { El, makeDocument } from './mini-dom.mjs';

const saved = new Map(), pad = { connected: true, axes: [0, 0, 0, 0], buttons: [] };
const realNow = performance.now;
const A = 0, START = 9, UP = 12, DOWN = 13, LEFT = 14, RIGHT = 15;
let clock = 1000;

try {
  for (const [name, value] of Object.entries({ window: new EventTarget(), document: makeDocument(), navigator: { getGamepads: () => [pad] }, location: { reload() {} } })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true });
  }
  const { Game } = await import('../src/game/game.js');
  const { Jobs } = await import('../src/game/jobs.js');
  const { Meta } = await import('../src/game/meta.js');
  const { Input } = await import('../src/core/input.js');
  const { Menus } = await import('../src/ui/menus.js');
  const { boot } = await import('./stand-world.mjs');

  const terrain = new Terrain();
  terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  function makeGame(street, save) {
    globalThis.window = new EventTarget();
    globalThis.document = makeDocument();
    const g = Object.assign(Object.create(Game.prototype), {
      scene: new Scene(), world: { street, terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
      dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, burst() {}, clearConfetti() {} }, rig: { shake: 0, mode: 'orbit', snap() {} },
      audio: { settings: {}, musicStarted: true, play() {}, applyVolumes() {}, setWorldPaused() {}, resume() {} },
      sdk: { active: false, happytime() {}, gameplayStart() {}, gameplayStop() {} }, notices: [], marks: [],
      hud: new Proxy({}, { get: (_, k) => (...a) => { if (k === 'toast' && /^Wish /.test(a[0])) g.notices.push(a.slice(0, 2)); } }),
      hint() {}, resetFps() {}, focusNextPlot() { this.wentOn = true; }, showMidgameAd: async () => {}, settings: {}, newKit: {},
      save: { mark(now) { g.marks.push(!!now); } }, upgrades: {}, paint: 'yellow', ownedPaints: ['yellow'], vehicles: [], active: null, player: { pos: { x: 0, z: 0 } },
      tutorial: { restart() {} }, nearestVehicle: () => null,
    });
    g.jobs = new Jobs(g);
    // finished houses are none of its business (see valley-test.mjs), and building them takes most of the time
    g.jobs.fastForward = (p) => { p.state = 'done'; };
    for (const p of g.jobs.plots) p.moveIn = () => {};
    g.meta = new Meta(g);
    if (save) g.jobs.restore(save);
    else g.jobs.start();
    g.input = new Input(new El('canvas'));
    g.menus = new Menus(g);
    g.menus.box.view = 360;
    return g;
  }
  const reload = (g, change = (s) => s) => makeGame(g.world.street, change(JSON.parse(JSON.stringify(g.jobs.serialize()))));
  const line = (g) => g.jobs.objectives().wish;
  const picks = (g) => g.menus.box.querySelectorAll('.wish-op');
  const chosen = (g) => picks(g).map((b) => b.getAttribute('aria-pressed') + '/' + b.classList.contains('on')).join(' ');
  const NORMAL = 'true/true false/false', HARD = 'false/false true/true';
  const GOALS = {
    waste: ['Concrete waste ≤ 0.5 m³', 'Spill no concrete at all'],
    fits: ['Perfect fits in a row: 3', 'Perfect fits in a row: 5'],
    stores: ['Keep cones, barriers and reels in place', 'Move no cone, barrier or reel, every haul smooth'],
  };

  // ---------- every plot of both streets, in three valleys: each kind, both choices, met and missed ----------
  const seen = new Set();
  for (const street of [0, 1]) for (const cycle of [street, street + 2, street + 4]) for (const hard of [false, true]) for (const met of [false, true]) {
    let g = makeGame(street);
    g.jobs.cycle = cycle;
    let met5 = 0;
    for (let i = 0; i < 6; i++) {
      const label = `street ${street + 1}, valley ${cycle + 1}, plot ${i + 1}, ${hard ? 'hard' : 'normal'}, ${met ? 'met' : 'missed'}`;
      let { jobs } = g, p = jobs.plot;
      const contract = jobs.contractPay(p), share = Math.round(contract * (hard ? 0.25 : 0.1));
      if (!i) {
        assert.equal(p.wish, undefined, label);
        assert.equal(jobs.wishOpen(p), false);
        g.menus.openPause();
        assert.equal(picks(g).length, 0, label + ': no wish, no choice');
        g.menus.close();
      } else {
        const { kind } = p.wish;
        seen.add(`${street} ${p.id} ${kind} ${hard}`);
        // the card of the plot before is still open
        assert.deepEqual(picks(g).map((b) => b.querySelector('span').textContent), GOALS[kind], label);
        assert.deepEqual(picks(g).map((b) => b.querySelector('b').textContent), [`+10% · ${formatMoney(Math.round(contract * 0.1))}`, `+25% · ${formatMoney(Math.round(contract * 0.25))}`], label);
        assert.equal(chosen(g), NORMAL, label + ': the normal one is chosen already');
        assert.ok(!p.wish.hard);
        // back and forth, saved at once, and only the mark moves on the card
        const card = g.menus.box.children[0];
        for (const [id, want] of [['#m-wish-hard', true], ['#m-wish', false], ...(hard ? [['#m-wish-hard', true]] : [])]) {
          g.marks.length = 0;
          g.menus.box.querySelector(id).click();
          assert.deepEqual([p.wish.hard, g.marks, chosen(g)], [want, [true], want ? HARD : NORMAL], label);
          assert.equal(g.menus.open, 'result');
        }
        assert.ok(g.menus.box.children[0] === card, 'not drawn anew');
        g = reload(g);
        ({ jobs } = g);
        p = jobs.plot;
        assert.equal(!!p.wish.hard, hard, label + ': kept on reload');
        // the pause menu offers it too, until the first scoop
        g.menus.openPause();
        assert.equal(chosen(g), hard ? HARD : NORMAL, label);
        g.menus.close();
        assert.ok(line(g).startsWith(hard ? '○ Hard wish +25% · ' : '○ Client wish +10% · '), line(g));
        jobs.onDug(0.4, p.def);
        assert.equal(jobs.wishOpen(p), false);
        assert.equal(jobs.chooseWish(p, !hard), false, label + ': fixed by the first scoop');
        assert.equal(!!p.wish.hard, hard);
        g.menus.openPause();
        assert.equal(picks(g).length, 0, label);
        g.menus.close();
        g = reload(g);
        ({ jobs } = g);
        p = jobs.plot;
        assert.equal(jobs.wishOpen(p), false, label + ': fixed after a reload as well');

        // play it
        const need = hard ? 5 : 3, fit = (perfect) => { const { checkSlot, place } = p; Object.assign(p, { checkSlot: () => ({ ok: true, perfect }), place() {} }); jobs.onRelease({ plot: p, pos: p.def }); Object.assign(p, { checkSlot, place }); };
        if (kind === 'waste') {
          if (!hard) { jobs.onConcreteWasted(0.5); assert.equal(p.wish.state, 'open', label); }
          if (!met) jobs.onConcreteWasted(0.004);
        } else if (kind === 'fits') {
          assert.ok(p.phases.reduce((n, ph) => n + ph.elements.length, 0) >= 5, label + ': enough parts');
          for (let n = 1; n < need; n++) fit(true);
          assert.ok(line(g).endsWith(`Perfect fits in a row ${need - 1}/${need}`), line(g));
          if (met) fit(true);
          else { fit(false); assert.equal(p.wish.progress, 0); }
        } else {
          jobs.onRoughHaul(); // of no interest to the normal wish
          assert.equal(p.wish.state, hard ? 'missed' : 'open', label);
          if (hard && met) { p.wish.state = 'open'; g.notices.length = 0; }
          jobs.onStoreMoved('A');
          assert.equal(p.wish.state, hard && !met ? 'missed' : 'open', label);
          if (!met) jobs.onStoreMoved(p.id);
        }
        const early = kind === 'fits' ? met : !met;
        assert.equal(p.wish.state, !early ? 'open' : met ? 'done' : 'missed', label);
        if (early) assert.equal(line(g)[0], met ? '✓' : '✗');
      }
      const before = jobs.money, told = jobs.stats.hardWishes;
      jobs.fastForward(p, { el: [] }, true); // not one perfect fit: no star bonus
      jobs.completePlot(p);
      const won = i && met ? share : 0;
      met5 += won ? 1 : 0;
      assert.equal(jobs.money - before, contract + won, label + ': pay');
      assert.equal(jobs.stats.hardWishes, told + (won && hard ? 1 : 0), label + ': statistics');
      if (i) assert.deepEqual(g.notices.map((n) => n[0]), [met ? 'Wish fulfilled' : 'Wish missed'], label);
      const { plot, pay, bonus } = g.handovers.at(-1);
      g.menus.openResult(plot, pay, bonus);
      const row = g.menus.box.querySelectorAll('.res-pay div').map((d) => d.textContent).filter((s) => /wish/.test(s));
      assert.deepEqual(row, i ? [`${hard ? 'Hard' : 'Client'} wish ${met5}/${i}${won ? '+' + formatMoney(won) : '✗'}`] : [], label);
      assert.equal(picks(g).length, i < 5 ? 2 : 0, label + ': none after the last plot');
    }
    assert.deepEqual([g.jobs.stats.bestValleyWishes, g.jobs.stats.hardWishes], [met5, hard ? met5 : 0], 'a hard wish counts for the record like a normal one');
    assert.equal(met5, met ? 5 : 0);
    g = reload(g);
    assert.equal(g.jobs.stats.hardWishes, hard ? met5 : 0);
  }
  assert.equal(seen.size, 2 * 5 * 3 * 2, 'every kind on every plot');

  // ---------- older and damaged saves ----------
  {
    const g = makeGame(0), p0 = g.jobs.plot;
    g.jobs.fastForward(p0, { el: [] }, true);
    g.jobs.completePlot(p0);
    g.jobs.chooseWish(g.jobs.plot, true);
    const old = (change) => reload(g, (s) => { delete s.stats.hardWishes; delete s.plots[1].wish.hard; change?.(s); return s; });
    const a = old();
    assert.equal(line(a), '○ Client wish +10% · Concrete waste 0.00/0.5 m³');
    assert.equal(a.jobs.stats.hardWishes, 0);
    assert.ok(a.jobs.wishOpen(a.jobs.plot), 'nothing dug yet: there is still a choice');
    const b = old((s) => { s.plots[1].dv = 3; });
    assert.equal(b.jobs.wishOpen(b.jobs.plot), false);
    b.jobs.onConcreteWasted(0.3);
    assert.equal(b.jobs.plot.wish.state, 'open', 'the normal goal');
    const c = old((s) => { delete s.plots[1].wish; });
    assert.deepEqual([c.jobs.plot.wish, c.jobs.wishOpen(c.jobs.plot), line(c)], [null, false, '']);
    c.menus.openPause();
    assert.equal(picks(c).length, 0);
    for (const bad of [-1, 1.5, '3', null]) assert.equal(reload(g, (s) => { s.stats.hardWishes = bad; return s; }).jobs.stats.hardWishes, 0);

    // missed before the card opens, or too few parts for five in a row: no choice
    g.jobs.plot.wish = { kind: 'stores', state: 'open', progress: 0 };
    assert.ok(g.jobs.wishOpen(g.jobs.plot));
    g.jobs.onStoreMoved('B');
    assert.equal(g.jobs.chooseWish(g.jobs.plot, true), false);
    g.jobs.plot.wish = { kind: 'fits', state: 'open', progress: 0 };
    assert.ok(g.jobs.wishOpen(g.jobs.plot));
    const all = g.jobs.plot.phases;
    g.jobs.plot.phases = [{ elements: Array(5) }];
    g.jobs.plot.elements = [{ state: "placed" }];
    assert.equal(g.jobs.wishOpen(g.jobs.plot), false, "only four fits left");
    g.jobs.plot.elements = [];
    g.jobs.plot.phases = [{ ...all[0], elements: all[0].elements.slice(0, 4) }];
    assert.equal(g.jobs.wishOpen(g.jobs.plot), false, 'four parts');
    g.jobs.plot.phases = all;
  }

  // ---------- with nothing but a gamepad ----------
  {
    performance.now = () => clock;
    const g = makeGame(0), { menus, input, jobs } = g, p0 = jobs.plot;
    const frame = (n = 1) => { while (n--) { clock += 1000 / 60; input.update(-1); if (g.paused && menus.open) g.handleMenuInput(); input.endFrame(); } };
    const press = (i) => { pad.buttons[i] = { pressed: true, value: 1 }; frame(3); pad.buttons[i] = undefined; frame(2); };
    const at = () => menus.nav.el?.id;
    jobs.fastForward(p0, { el: [] }, true);
    jobs.completePlot(p0);
    press(START);
    g.setPaused?.(false);
    const { plot, pay, bonus } = g.handovers.at(-1);
    menus.close();
    menus.openResult(plot, pay, bonus);
    clock += 1000;
    frame(2);
    assert.equal(at(), 'm-next', 'nobody has to choose');
    press(UP);
    assert.match(at(), /^m-wish/);
    press(RIGHT);
    assert.equal(at(), 'm-wish-hard');
    press(A);
    assert.deepEqual([jobs.plot.wish.hard, chosen(g), at()], [true, HARD, 'm-wish-hard']);
    press(LEFT);
    press(A);
    assert.deepEqual([jobs.plot.wish.hard, chosen(g)], [false, NORMAL]);
    press(DOWN);
    assert.equal(at(), 'm-next');
    press(A);
    assert.equal(menus.open, null);
    performance.now = realNow;
  }

  // ---------- a whole slab poured with care spills nothing at all, on any plot ----------
  for (const street of [0, 1]) {
    const g = boot({}, { street }), J = g.jobs, m = g.mixer, tool = { x: 0, y: 1 }, idle = { x: 0, y: 0 };
    g.input = { fleetIndex: null, keyLabel: (c) => c, axis: (n) => (n === 'tool' ? tool : idle), down: () => false, consume: () => false, fingerOn: () => false };
    Object.assign(g.delivery, { dispatch() {}, resume() {}, serialize: () => ({}) });
    g.meta.teaseTomorrow = () => {};
    g.active = m;
    m.occupied = true;
    for (let i = 1; i < 6; i++) {
      const p = J.plots[i], label = `street ${street + 1}, plot ${p.id}`;
      J.current = i;
      if (p.state === 'locked') p.startDig();
      p.wish = { kind: 'waste', state: 'open', progress: 0, hard: true };
      g.clearExcavation(p);
      p.startPour();
      m.resetTools();
      m.place(p.def.x, p.def.z + p.pit.hz + 5, 0);
      for (let n = 0; n < 60 * 90 && p.state === 'pour'; n++) {
        m.load = Math.max(m.load, Math.min(m.capacity, p.pourTarget - p.poured)); // the trips to the plant are not the point here
        g.time += 1 / 60;
        m.update(1 / 60, g.input);
        g.dirt.update(1 / 60);
        J.update(1 / 60);
      }
      assert.equal(p.state, 'cure', label);
      tool.y = 0;
      for (let n = 0; n < 120; n++) { m.update(1 / 60, g.input); g.dirt.update(1 / 60); } // what is still in the air belongs to this plot
      tool.y = 1;
      assert.deepEqual([p.wish.progress, p.wish.state], [0, 'open'], label + ': not a drop beside it');
    }
  }
} finally {
  performance.now = realNow;
  for (const [name, d] of saved) d ? Object.defineProperty(globalThis, name, d) : delete globalThis[name];
}
console.log('client wishes passed');
