// The goal chip and the result card recommend the same upgrade once there is money for several, on every plot of
// the three streets; before that the chip names the cheapest, in the training step the engines, and it stays put
// while a pit is dug. Real valleys, menus and HUD chip. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const saved = new Map();
for (const [name, value] of Object.entries({ window: new EventTarget(), document: makeDocument(), location: { reload() {} } })) {
  saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
  Object.defineProperty(globalThis, name, { value, writable: true, configurable: true });
}
try {
  const { boot } = await import('./stand-world.mjs');
  const { Menus, UPGRADES, PAINTS } = await import('../src/ui/menus.js');
  const { Hud } = await import('../src/ui/hud.js');
  const { Meta } = await import('../src/game/meta.js');
  const { nextGoal } = await import('../src/game/goals.js');
  const { HQ_STEPS } = await import('../src/world/headquarters.js');
  const kit = (n) => Object.fromEntries(UPGRADES.map((u) => [u.id, Math.min(n, u.prices.length)]));
  const SUMS = [0, 1999, 2000, 2500, 3000, 3500, 4500, 5000, 6500, 7000, 7500, 8500, 9500, 14000, 20000, 1e6];

  function start(street) {
    globalThis.document = makeDocument();
    const g = boot({}, { street });
    g.meta = new Meta(g);
    g.menus = new Menus(g);
    Object.assign(g.input, { lastDevice: 'keyboard', keyLabel: () => 'O' });
    g.tutorial.awaits = () => false;
    Object.assign(g, { setPaused(on) { this.paused = on; } });
    return g;
  }
  // the real chip on a stand-in for its elements; `names`: every name it has shown
  function chip(g) {
    const names = [], toasts = [], el = () => ({ classList: { toggle() {} }, setAttribute() {}, style: {} });
    const name = { set textContent(v) { names.push(v); }, get textContent() { return names.at(-1); } };
    const goalEl = { box: el(), ic: el(), label: el(), name, val: el(), bar: el() };
    const hud = Object.assign(Object.create(Hud.prototype), { game: g, goalEl, toast: (s) => toasts.push(s) });
    return { names, toasts, refresh() { hud.refreshGoal(); return hud.goal.id; } };
  }

  let cases = 0, apart = 0;
  for (const street of [0, 1, 2]) {
    const g = start(street), J = g.jobs, at = J.current;
    J.stats.built = 1;
    for (const cycle of [0, 1]) for (const levels of [{}, kit(1), kit(2), { engine: 1 }, { ...kit(1), bucket: 2 }]) {
      const level = (u) => levels[u.id] || 0, price = (u) => u.prices[level(u)];
      const left = UPGRADES.filter((u) => price(u) && (level(u) < 2 || cycle > 0));
      if (!left.length) continue;
      const low = left.reduce((a, b) => (price(b) < price(a) ? b : a));
      for (let i = 0; i < J.plots.length; i++) {
        Object.assign(J, { cycle, current: i });
        g.upgrades = levels;
        for (const money of SUMS) {
          J.money = money;
          const goal = nextGoal(g), offer = g.menus.nextOffer();
          const label = `street ${street}, plot ${i}, valley ${cycle + 1}, ${JSON.stringify(levels)}, $${money}`;
          assert.equal(goal.kind, 'upgrade', label);
          assert.equal(goal.id, offer ? offer.upgrade.id : low.id, label);
          assert.deepEqual([goal.need, goal.ready], [offer ? offer.price : price(low), money >= price(low)], label);
          if (offer && goal.id !== low.id) apart++;
        }
        cases++;
      }
    }
    if (street) continue;

    // ---------- a new player: the engines, however much money there is ----------
    J.cycle = 0;
    J.current = at;
    g.upgrades = {};
    J.stats.built = 0;
    J.money = 33557;
    g.tutorial.cur = null;
    const c = chip(g), best = () => g.menus.nextOffer().upgrade.id;
    assert.equal(c.refresh(), 'engine', 'nothing owned and no house yet');
    g.tutorial.cur = { id: 'upgrade' };
    assert.equal(c.refresh(), 'engine', 'the training step');
    J.stats.built = 1;
    assert.equal(c.refresh(), 'engine', 'and when the training is repeated after the first house');
    g.upgrades = { engine: 1 };
    assert.equal(c.refresh(), best(), 'bought: the best one at once');
    g.upgrades = {};
    g.tutorial.cur = { id: 'dig' };
    assert.equal(c.refresh(), best(), 'the other steps do not talk about it');
    g.tutorial.cur = null;

    // ---------- the second house, as in the report: card and chip agree ----------
    const garage = J.plots.find((p) => p.def.design === 'garage');
    J.fastForward(J.plots[at], { ph: 9, el: [] }, true);
    J.current = J.plots.indexOf(garage);
    garage.startDig();
    g.menus.openResult(J.plots[at], 11250, 2250);
    assert.equal(g.menus.result.offer.upgrade.id, 'bucket');
    assert.equal(c.refresh(), 'bucket');
    g.menus.close();
    // another one within reach: chosen again there, and only there
    const seen = [];
    for (J.money = 0; J.money <= 12000; J.money += 50) {
      const id = c.refresh();
      if (seen.at(-1)?.[0] !== id) seen.push([id, J.money]);
    }
    assert.ok(seen.every(([, m]) => m === 0 || UPGRADES.some((u) => u.prices[0] === m)), JSON.stringify(seen));
    assert.deepEqual([seen[0], seen.at(-1)[0]], [['engine', 0], 'bucket'], JSON.stringify(seen));

    // ---------- the pit is dug with the money unchanged: not a single other name ----------
    J.money = 33557;
    c.refresh();
    c.names.length = c.toasts.length = 0;
    J.upNext = 'bring';
    g.bringMachines();
    g.startDigging();
    g.input.held = true;
    for (let n = 0; n < 60 * 40; n++) {
      g.step(1 / 60);
      J.update(1 / 60);
      J.money = 33557;
      if (n % 24 === 0) assert.equal(c.refresh(), 'bucket');
    }
    g.input.held = false;
    assert.ok(garage.dug > 0.02, `soil has moved: ${garage.dug}`);
    for (const state of ['pour', 'delivery', 'walls', 'finish']) {
      Object.assign(garage, { state, spoil: garage.spoilTarget, poured: garage.pourTarget });
      assert.equal(c.refresh(), 'bucket', state);
    }
    assert.deepEqual([c.names, c.toasts], [[], []]);

    // ---------- the valley is finished: no house to choose for, so the cheapest ----------
    J.current = J.plots.length;
    assert.equal(c.refresh(), 'engine');
    J.current = 0;

    // ---------- everything bought: headquarters, paint, extras and levels as before ----------
    let sold = false;
    J.money = 1e6;
    J.extraPrice = (p) => (p === J.plots[0] && !sold ? 3600 : 0);
    g.upgrades = kit(2);
    assert.equal(nextGoal(g).kind, 'hq', 'the third level is locked in the first valley');
    J.cycle = 1;
    g.upgrades = { ...kit(3), boom: 0 };
    assert.equal(nextGoal(g).id, 'boom', 'saves no time, but it is what is left');
    g.upgrades = kit(3);
    assert.equal(nextGoal(g).kind, 'hq');
    g.meta.hq = HQ_STEPS.length;
    assert.equal(nextGoal(g).kind, 'paint');
    g.ownedPaints = PAINTS.map((p) => p.id);
    assert.equal(nextGoal(g).kind, 'extra');
    sold = true;
    assert.equal(nextGoal(g).kind, 'level');
  }
  assert.ok(cases > 100 && apart > 100, `${cases} cases, ${apart} times another one than the cheapest`);
} finally {
  for (const [name, d] of saved) {
    if (d) Object.defineProperty(globalThis, name, d);
    else Reflect.deleteProperty(globalThis, name);
  }
}
console.log('goal chip passed');
