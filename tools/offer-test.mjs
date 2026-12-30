// The result card's upgrade offer: the affordable upgrade that shortens the next house most, bought at the
// shop price, two per card at most, and with no effect on the payout. Real valley, saves and menus.
// Run from tools/test-unit.mjs (plain Node, no renderer); `--report` prints what every upgrade saves.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const saved = new Map(), report = process.argv.includes('--report');
for (const [name, value] of Object.entries({ window: new EventTarget(), document: makeDocument(), location: { reload() {} } })) {
  saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
  Object.defineProperty(globalThis, name, { value, writable: true, configurable: true });
}
try {
  const { boot } = await import('./stand-world.mjs');
  const { Menus, UPGRADES } = await import('../src/ui/menus.js');
  const { Meta } = await import('../src/game/meta.js');
  const { buildSeconds, upgradeOffer } = await import('../src/game/build-estimate.js');
  const { formatMoney } = await import('../src/core/util.js');
  const { DESIGNS } = await import('../src/game/designs.js');
  const kit = (n) => Object.fromEntries(UPGRADES.map((u) => [u.id, Math.min(n, u.prices.length)]));

  function start(disk = {}) {
    globalThis.document = makeDocument();
    const g = boot(disk);
    Object.assign(g, { setPaused(on) { this.paused = on; }, startDigging() {}, focusNextPlot() {}, showMidgameAd: async () => {}, showRewardedAd: async () => true });
    g.sdk.active = true;
    g.meta = new Meta(g);
    g.menus = new Menus(g);
    return g;
  }

  // ---------- the pick ----------
  const disk = {}, g = start(disk), J = g.jobs;
  // with stock machines, level 1 and level 2, and money for anything
  const PICKS = {
    bungalow: ['winch', 'winch', 'winch'], // three buckets of soil, but six lifts
    garage: ['bucket', 'bucket', 'bucket'],
    house2: ['bucket', 'drum', 'bucket'], // 11 m³ of concrete: one trip less from 12 m³ on
    cottage: ['drum', 'bucket', 'bucket'], // 10 m³: one trip less at once
    workshop: ['bucket', 'bucket', 'bucket'],
    villa: ['drum', 'bucket', 'bucket'],
    school: ['bucket', 'bucket', 'bucket'],
    fireStation: ['bucket', 'bucket', 'bucket'],
  };
  assert.deepEqual(Object.keys(PICKS).sort(), Object.keys(DESIGNS).sort());
  for (const p of [...J.plots, ...boot({}, { street: 2 }).jobs.plots.slice(4)]) for (const n of [0, 1, 2]) {
    const levels = kit(n), before = JSON.stringify(levels), label = `${p.def.design} at level ${n}`, base = buildSeconds(p, levels);
    const saves = UPGRADES.filter((u) => levels[u.id] < u.prices.length)
      .map((u) => [u.id, base - buildSeconds(p, { ...levels, [u.id]: levels[u.id] + 1 })]).sort((a, b) => b[1] - a[1]);
    if (report) console.log(label, base.toFixed(0) + ' s', saves.map(([u, s]) => u + ' ' + s.toFixed(1)).join(', '));
    assert.ok(base > 60 && saves.every(([, s]) => s >= 0), label);
    const offer = upgradeOffer(p, levels, 1e6, 1), u = offer.upgrade;
    assert.deepEqual([u.id, u.id], [PICKS[p.def.design][n], saves[0][0]], label);
    assert.deepEqual([offer.level, offer.price], [n, u.prices[n]], label);
    assert.equal(JSON.stringify(levels), before);
    if (n === 2) assert.equal(upgradeOffer(p, levels, 1e6, 0), null, 'the third level is locked in the first valley');
    // too poor for the best one: the best of the rest, at any sum
    for (const money of [0, 1999, 2500, 4000, 7499, 8500]) {
      const can = saves.filter(([x, s]) => s > 0 && UPGRADES.find((y) => y.id === x).prices[levels[x]] <= money);
      assert.equal(upgradeOffer(p, levels, money, 1)?.upgrade.id, can[0]?.[0], `${label} with $${money}`);
    }
  }
  assert.equal(upgradeOffer(J.plots[1], kit(3), 1e6, 1), null, 'everything bought');
  assert.equal(upgradeOffer(J.plots[1], { ...kit(3), boom: 0 }, 1e6, 1), null, 'more reach saves no time');
  assert.equal(upgradeOffer(null, {}, 1e6, 1), null, 'no house is up next');
  // the measured pit of the garage: 130 s with the stock excavator, 71 s with the machines at level 2
  const garage = J.plots.find((p) => p.def.design === 'garage');
  const gain = buildSeconds(garage, {}) - buildSeconds(garage, { bucket: 2, hydraulics: 2 });
  assert.ok(gain > 45 && gain < 75, `${gain} s`);

  // ---------- the card ----------
  const [a, b] = J.plots;
  a.state = 'finish';
  J.fastForward(a, { ph: 9, el: [] }, true);
  J.current = J.plots.indexOf(garage);
  if (garage !== b) b.state = 'locked';
  garage.startDig();
  const q = (s) => g.menus.box.querySelector(s), row = () => q('.res-up');
  const open = (money, up = {}) => {
    if (g.menus.open) g.menus.close();
    J.money = money;
    g.upgrades = up;
    g.applyUpgrades();
    g.menus.openResult(a, 11250, 2250);
  };
  const press = (detail = 1) => q('#m-up').onclick({ detail, currentTarget: q('#m-up') });
  const words = (el) => el.textContent.replace(/\s+/g, ' ').trim();

  open(29000);
  const card = () => [q('.res-pay').textContent, q('.result-big').textContent, J.earned], paid = card();
  assert.match(words(q('.ru-t')), /^Bigger bucket ?1.2 m³ → 1.6 m³$/);
  assert.equal(q('#m-up').textContent, formatMoney(3000));
  press();
  assert.deepEqual([J.money, g.upgrades, g.excavator.capacity], [26000, { bucket: 1 }, 1.6], 'once, at the shop price');
  assert.match(words(row()), /Installed: Bigger bucket.*Hydraulic pump/);
  press(2);
  assert.deepEqual([J.money, g.upgrades], [26000, { bucket: 1 }], 'a double click buys one');
  press();
  assert.deepEqual([J.money, g.upgrades], [22500, { bucket: 1, hydraulics: 1 }]);
  assert.match(words(row()), /Upgrade installed.*Hydraulic pump.*\+25%/);
  assert.equal(q('#m-up'), null, 'one more offer per card and no third');
  assert.deepEqual(card(), paid, 'the payout stays');

  // the ad still doubles what was paid for the house, no more and no less
  q('#m-double').onclick({});
  await new Promise((r) => setTimeout(r, 5));
  assert.equal(J.money, 22500 + 11250);
  g.menus.close();

  // it is saved
  g.save.write();
  const again = start(disk);
  again.applyUpgrades(); // as Game.boot() does
  assert.deepEqual([again.upgrades, again.jobs.money, again.excavator.capacity, again.excavator.speedBoost], [{ bucket: 1, hydraulics: 1 }, 33750, 1.6, 1.25]);
  globalThis.document = makeDocument();
  g.menus = new Menus(g);

  // no row without an offer
  open(1999);
  assert.equal(row(), null, 'too poor');
  open(1e6, kit(2));
  assert.equal(row(), null, 'locked in the first valley');
  J.cycle = 1;
  open(1e6, kit(2));
  assert.ok(row());
  open(1e6, kit(3));
  assert.equal(row(), null, 'nothing left');
  J.cycle = 0;
  open(3000);
  press();
  assert.equal(q('#m-up'), null, 'nothing more to pay with');
  assert.match(words(row()), /Upgrade installed.*Bigger bucket.*1.6 m³/);
  open(29000);
  assert.match(words(row()), /Bigger bucket.*\$3,000/, 'every card starts anew');
  g.menus.close();
  const at = J.current;
  J.current = J.plots.length;
  open(29000);
  assert.equal(row(), null, 'the valley is finished: no house is up next');
  g.menus.close();
  J.current = at;

  // ---------- focus: starts where it did, and the pad reaches the button ----------
  const pad = { lastDevice: 'gamepad', pad: { buttons: [], axes: [] }, hit: null, pressed(n) { return this.hit === n; } };
  g.input = pad;
  garage.wish = null;
  open(29000);
  const nav = g.menus.nav;
  nav.deaf = 0;
  nav.update(pad);
  assert.equal(nav.el.id, 'm-next');
  assert.ok(nav.stops().some((el) => el.id === 'm-up'));
  nav.focus(q('#m-up'));
  pad.hit = 'confirm';
  nav.update(pad);
  assert.deepEqual(g.upgrades, { bucket: 1 });
  pad.hit = null;
  nav.update(pad);
  assert.equal(nav.el, q('#m-up'), 'and stays on it for the next offer');
  g.menus.close();
} finally {
  for (const [name, d] of saved) {
    if (d) Object.defineProperty(globalThis, name, d);
    else Reflect.deleteProperty(globalThis, name);
  }
}
console.log('upgrade offer passed');
