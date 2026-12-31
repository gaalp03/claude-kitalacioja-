// Regression tests for the career loop: plot progression and pay, the save round-trip, storage
// outages, upgrades and the shop, daily streak / rent / rank maths, and ad pausing at the Game level.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { DeliveryTruck } from '../src/game/delivery.js';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { placementScore } from '../src/game/placement-score.js';
import { Jobs, PRICES, STARTERS, streakBonus, streakRate } from '../src/game/jobs.js';
import { nextGoal } from '../src/game/goals.js';
import { ACHIEVEMENTS } from '../src/game/achievements.js';
import { DigAssist } from '../src/vehicles/dig-assist.js';
import { Meta, STREAK, rankFor, dayKey, daysBetween } from '../src/game/meta.js';
import { houseSketch } from '../src/ui/blueprint.js';
import { SaveSystem } from '../src/core/save.js';
import { Sdk } from '../src/core/sdk.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { ZONES } from '../src/world/layout.js';
import { UPGRADES, PAINTS, Menus } from '../src/ui/menus.js';
import { formatMoney } from '../src/core/util.js';

// Procedural textures and canvases build without a renderer.
const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const flatTerrain = () => {
  const T = new Terrain();
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  return T;
};

function makeGame() {
  const store = new Map();
  const game = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(),
    world: {
      terrain: flatTerrain(), colliders: [],
      terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } },
    },
    dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, clearConfetti() { this.cleared = true; } },
    audio: { play() {} },
    rig: { shake: 0 },
    hint() {}, input: { keyLabel: (code) => code.slice(3) },
    completed: [],
    upgrades: {}, newKit: {}, paint: 'yellow', ownedPaints: ['yellow'], playTime: 0,
    vehicles: [], active: null, player: { pos: { x: 1.234, z: -5.678 }, setPosition(x, z) { this.pos = { x, z }; } },
    sdk: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) },
  });
  game.onPlotComplete = (p, pay, bonus) => game.completed.push([p.id, pay, bonus]);
  game.store = store;
  game.jobs = new Jobs(game);
  game.meta = new Meta(game);
  game.save = new SaveSystem(game);
  game.jobs.start();
  return game;
}

const up = (g) => Object.values(g.upgrades).reduce((a, b) => a + b, 0);
const spoilPos = { x: ZONES.spoil.x, z: ZONES.spoil.z };

// Dig the pit and haul its spoil; returns what the plot paid.
function digPlot(J, p) {
  p.dugVol = p.pitVolume;
  J.onDeposit(spoilPos.x, spoilPos.z, p.spoilTarget);
  J.update(1); // spoil payout after the 0.6 s grouping window, then the pit check
}
function pourPlot(J, p) {
  p.poured = p.pourTarget;
  J.update(0.1); // -> cure
  J.update(3); // cured: slab pay, delivery (no truck in tests: arrives at once)
}
// Set the active phase's elements: perfect, plain (0.3 m off) or not at all.
function setElements(J, p, how = () => 'perfect') {
  p.activeElements().forEach((el, i) => {
    const mode = how(i);
    if (mode === 'skip') return;
    el.plot = p;
    el.pos.set(el.slot.x + (mode === 'perfect' ? 0 : 0.3), el.slot.y, el.slot.z);
    el.yaw = el.slot.yaw;
    J.onRelease(el);
  });
}
function finishPlot(J, p, how) {
  digPlot(J, p);
  pourPlot(J, p);
  while (p.phaseIndex >= 0 && p.state === p.phases[p.phaseIndex]?.id) {
    setElements(J, p, how);
    J.update(0);
  }
  assert.equal(p.state, 'finish');
  J.update(2.5);
}

// ---------- plot progression and pay ----------
{
  const g = makeGame();
  const J = g.jobs, p = J.plot;
  assert.equal(p.id, 'A');
  assert.equal(p.state, 'dig');
  assert.equal(p.spoilTarget, Math.round(p.pitVolume * (p.design.spoilFactor || 0.5)));

  // dug out but spoil still on site: no progress
  p.dugVol = p.pitVolume;
  J.update(0.3);
  assert.equal(p.state, 'dig', 'the spoil must be hauled before the pit counts');
  // spoil tipped outside the yard does not count
  J.onDeposit(0, 0, 50);
  J.update(1);
  assert.equal(p.spoil, 0);
  assert.equal(J.money, 0);
  // spoil just inside the yard's 4 m grace margin counts, and loads tipped together pay once
  J.onDeposit(ZONES.spoil.x + ZONES.spoil.w / 2 + 3.5, ZONES.spoil.z, 1);
  J.onDeposit(spoilPos.x, spoilPos.z, p.spoilTarget - 1);
  assert.equal(J.money, 0, 'spoil pay waits for the grouping window');
  J.update(1);
  const spoilPay = Math.round(p.spoilTarget * PRICES.spoilPerM3);
  assert.equal(J.money, spoilPay + PRICES.pitDone);
  assert.equal(p.state, 'pour');
  assert.equal(J.stats.pits, 1);
  assert.equal(J.stats.hauled, p.spoilTarget);

  // a partial pour keeps the plot in the pour phase
  p.poured = p.pourTarget * 0.5;
  J.update(0.5);
  assert.equal(p.state, 'pour');
  pourPlot(J, p);
  assert.equal(J.money, spoilPay + PRICES.pitDone + PRICES.slabDone);
  assert.equal(p.state, p.phases[0].id, 'delivery arrives and the first element phase starts');

  // elements: perfect fits earn the bonus, misaligned ones are refused and stay free
  let expected = J.money;
  const first = p.activeElements();
  const far = first[0];
  far.plot = p;
  far.pos.set(far.slot.x + 2, far.slot.y, far.slot.z);
  J.onRelease(far);
  assert.equal(far.state, 'free');
  assert.equal(J.money, expected);
  setElements(J, p, (i) => (i === 0 ? 'perfect' : 'plain'));
  expected += PRICES.element + PRICES.perfect + (first.length - 1) * PRICES.element;
  assert.equal(J.money, expected);
  assert.equal(J.stats.lifted, first.length);
  assert.equal(J.stats.perfect, 1);
  J.update(0);
  let run = 0; // the plain ones above ended the streak
  while (p.state !== 'finish') {
    const n = p.activeElements().length;
    setElements(J, p);
    for (let i = 0; i < n; i++) expected += PRICES.element + PRICES.perfect + streakBonus(++run);
    J.update(0);
  }
  assert.equal(J.money, expected);
  assert.equal(p.elements.length, p.phases.reduce((a, ph) => a + ph.elements.length, 0));
  J.update(1);
  assert.equal(p.state, 'finish', 'the finishing crew takes a moment');
  J.update(1.5);
  assert.equal(p.state, 'done');
  const stars = p.design.pay * 0.1; // three of six set perfectly
  assert.equal(placementScore(p).stars, 2);
  expected += p.design.pay + stars + p.sealed.pay;
  assert.equal(J.money, expected);
  assert.equal(J.earned, expected);
  assert.equal(J.stats.built, 1);
  assert.deepEqual(g.completed, [['A', p.design.pay + stars + p.sealed.pay, stars]]);
  assert.equal(g.meta.portfolio, p.design.pay, 'the house joins the rental portfolio');
  assert.equal(g.meta.houses, 1);
  assert.equal(J.plot.id, 'B');
  assert.equal(J.plot.state, 'dig', 'the next contract starts straight away');
  assert.equal(J.objectives().title.includes('B'), true);
}

// a new valley pays 25% more for every earlier valley, on every kind of income
{
  const g = makeGame();
  const J = g.jobs;
  J.cycle = 2;
  assert.equal(J.payMultiplier(), 1.5);
  const p = J.plot;
  finishPlot(J, p);
  const m = 1.5;
  const expected = Math.round(p.spoilTarget * PRICES.spoilPerM3 * m) + Math.round(PRICES.pitDone * m) + Math.round(PRICES.slabDone * m)
    + p.elements.reduce((sum, _, i) => sum + Math.round((PRICES.element + PRICES.perfect + streakBonus(i + 1)) * m), 0) + Math.round(p.design.pay * m) + Math.round(p.design.pay * m * 0.25) + p.sealed.pay;
  assert.equal(J.money, expected);
  assert.equal(g.meta.portfolio, Math.round(p.design.pay * m));
}

// every star rating, in the first and the third valley: the result screen shows what was actually paid
// (contract plus star bonus), the ad doubles exactly that, and the rent knows only the contract
for (const cycle of [0, 2]) for (const [stars, share] of [[1, 0], [2, 0.1], [3, 0.25]]) {
  const g = makeGame();
  const J = g.jobs;
  J.cycle = cycle;
  const p = J.plot;
  const value = g.meta.houseValue(p), contract = p.design.pay * (1 + 0.25 * cycle);
  assert.equal(value.price, contract);
  digPlot(J, p);
  pourPlot(J, p);
  // just enough perfect fits for the rating
  const total = p.phases.reduce((n, ph) => n + ph.elements.length, 0);
  let perfect = [0, Math.ceil(total / 2) - 1, Math.ceil(total / 2), Math.ceil(total * 0.85)][stars];
  while (p.state !== 'finish') { setElements(J, p, () => (perfect-- > 0 ? 'perfect' : 'plain')); J.update(0); }
  assert.equal(placementScore(p).stars, stars);
  const before = J.money, earned = J.earned;
  J.update(2.5);
  const credited = J.money - before, bonus = Math.round(contract * share);
  assert.equal(credited, contract + bonus + p.sealed.pay); // every fit perfect: the flawless seal
  assert.equal(J.earned - earned, credited);
  assert.deepEqual(g.completed, [[p.id, credited, bonus]], 'onPlotComplete gets the multiplied handover pay');
  assert.equal(g.meta.portfolio, value.price, 'the stars do not raise the rent');
  assert.equal(g.meta.rentPerHour(), value.rent);

  // a finished plot comes back finished: the handover is never paid again
  g.save.write();
  const again = makeGame();
  assert.deepEqual(again.restore(g.save.load()), []);
  assert.equal(again.jobs.plots[0].state, 'done');
  assert.equal(placementScore(again.jobs.plots[0]).stars, stars);
  for (let i = 0; i < 5; i++) again.jobs.update(1);
  assert.deepEqual([again.jobs.money, again.jobs.earned, again.completed], [J.money, J.earned, []]);
  assert.equal(again.meta.portfolio, value.price);

  // drive the real result screen with a stubbed DOM
  const handlers = {}, btn = { disabled: false, textContent: '' };
  let html = '';
  g.sdk.active = true;
  g.showRewardedAd = async () => true;
  const menus = Object.assign(Object.create(Menus.prototype), {
    game: g, dismissButton: {}, backButton: {}, box: { querySelector: () => btn, querySelectorAll: () => [btn] },
    show: (_, h) => { html = h; }, bind: (sel, fn) => { handlers[sel] = fn; }, resultMeta: () => '',
  });
  menus.openResult(p, ...g.completed[0].slice(1));
  assert.ok(html.replace(/<\/?i[^>]*>/g, '').includes('<div class="stars">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>'));
  assert.ok(html.includes('<div class="result-big">+' + formatMoney(credited) + '</div>'), 'the big +$ figure is the credited amount');
  assert.equal(html.includes('Star bonus'), stars > 1);
  if (bonus) assert.ok(html.includes(`<b>${formatMoney(contract)}</b>`) && html.includes(`<b>+${formatMoney(bonus)}</b>`), 'and its two parts');
  const beforeAd = J.money;
  await handlers['#m-double']();
  assert.equal(J.money - beforeAd, credited, 'the rewarded bonus pays the shown figure once, not re-multiplied');
  assert.equal(btn.textContent, 'Payout doubled!');
}

// perfect fits in a row pay more each, sound higher and are saved, in the first and the third valley
for (const [cycle, m] of [[0, 1], [2, 1.5]]) {
  const g = makeGame();
  let J = g.jobs;
  J.cycle = cycle;
  digPlot(J, J.plot);
  pourPlot(J, J.plot);
  const sounds = [], toasts = [], floats = [], sparks = [], offers = new Set();
  const watch = (game) => {
    game.audio = { play: (name, o) => { if (name === 'perfect' || name === 'placed') sounds.push([name, o.rate, o.vary]); } };
    game.hud = { toast: (text, sub) => toasts.push([text, sub]), floatMoney: (amount, _, label) => floats.push([amount, label]), coinBurst() {}, banner() {} };
    game.dirt.goldSparks = (el, run) => sparks.push(run);
  };
  watch(g);
  // Set the next element of the valley, playing on through phases and plots; returns what it paid.
  const set = (mode) => {
    while (!J.plot.activeElements?.().some((e) => e.state !== 'placed') || J.plot.state === 'finish') {
      const p = J.plot;
      if (p.state === 'dig') { digPlot(J, p); pourPlot(J, p); } else J.update(p.state === 'finish' ? 2.5 : 0);
    }
    const p = J.plot, el = p.activeElements().find((e) => e.state !== 'placed');
    el.plot = p;
    el.pos.set(el.slot.x + { perfect: 0, plain: 0.3, miss: 2 }[mode], el.slot.y, el.slot.z);
    el.yaw = el.slot.yaw;
    const before = [J.money, J.earned], run = J.perfectRun;
    const carried = () => { J.game.crane = { load: el }; const o = J.objectives(); J.game.crane = null; return o; };
    const plain = J.objectives(), offer = carried();
    assert.equal(offer.rating, plain.rating, 'the star target stays');
    J.onRelease(el);
    const paid = J.money - before[0];
    assert.equal(paid, J.earned - before[1]);
    if (mode === 'perfect') {
      const v = '+$' + paid.toLocaleString('en-US');
      assert.equal(offer.streak, run >= 6 ? `Perfect x${run} · medal at 10` : run >= 2 ? `Perfect x${run} · next ${v}` : `Perfect fit: ${v}`, 'the hook announces what the fit pays');
      offers.add(run);
    }
    if (mode === 'miss') assert.equal(carried().streak, offer.streak, 'picked up again: the same offer');
    return paid;
  };

  assert.equal(J.stats.bestPerfectRun, 0);
  ['perfect', 'perfect', 'perfect', 'plain', 'perfect', 'perfect'].forEach(set);
  assert.equal(J.stats.bestPerfectRun, 3);
  const resumed = makeGame();
  resumed.jobs.restore(JSON.parse(JSON.stringify(J.serialize())));
  assert.equal(resumed.jobs.stats.bestPerfectRun, 3);
  let valley;
  resumed.save.store = data => { valley = data; return false; };
  resumed.tutorial = { serialize: () => ({ d: 1 }) };
  resumed.newValley();
  J = makeGame().jobs;
  J.restore(valley.jobs);
  assert.equal(J.stats.bestPerfectRun, 3);
  watch(J.game);
  set('perfect');
  set('perfect');
  assert.equal(J.stats.bestPerfectRun, 4);
  J = makeGame().jobs;
  J.cycle = cycle;
  watch(J.game);
  sounds.length = 0;
  assert.deepEqual(['perfect', 'perfect', 'plain', 'perfect'].map(set), [500 * m, 550 * m, 300 * m, 500 * m]);
  assert.equal(J.perfectRun, 1);
  assert.equal(J.objectives().streak, '', 'one perfect fit is no streak yet');
  assert.deepEqual(sounds.map((s) => s[0]), ['perfect', 'perfect', 'placed', 'perfect']);
  assert.deepEqual(toasts.slice(-4).map((x) => x[1]), ['Perfect fit!', 'Perfect x2', 'Element set', 'Perfect fit!']);

  // a normal one, then seven in a row, across the phases of plot A into plot B
  set('plain');
  assert.equal(J.perfectRun, 0);
  sounds.length = floats.length = sparks.length = 0;
  const plot = J.plot, paid = [];
  for (let n = 1; n <= 7; n++) {
    if (n === 4) {
      assert.equal(set('miss'), 0);
      assert.equal(J.perfectRun, 3, 'an element set down beside its slot keeps the streak');
    }
    paid.push(set('perfect'));
    assert.equal(J.perfectRun, n);
    if (J.plot.remaining()) assert.equal(J.objectives().streak, n > 1 ? 'Perfect x' + n + (n >= 6 ? ' · medal at 10' : '') : '');
    if (n === 5) {
      // a reload in the middle of it
      J.game.save.write();
      const again = makeGame();
      assert.deepEqual(again.restore(JSON.parse(JSON.stringify(J.game.save.load()))), []);
      assert.equal(again.jobs.money, J.money, 'nothing is paid again');
      assert.equal(again.jobs.perfectRun, 5);
      J = again.jobs;
      watch(again);
    }
  }
  assert.notEqual(J.plot.id, plot.id, 'the streak went on into the next plot');
  for (const run of [0, 1, 6]) assert.ok(offers.has(run));
  assert.deepEqual(paid, [500, 550, 600, 650, 700, 750, 750].map((v) => v * m));
  assert.deepEqual(floats.filter((f) => paid.includes(f[0]) && f[1] !== undefined && f[1] !== '').map((f) => f[1]), [2, 3, 4, 5, 6, 7].map((n) => 'Perfect x' + n));
  assert.deepEqual(sparks, [1, 2, 3, 4, 5, 6, 7]);
  const rates = sounds.map((s) => s[1]);
  assert.equal(rates[0], 1);
  for (let i = 1; i < 6; i++) assert.ok(rates[i] > rates[i - 1] && rates[i] < rates[i - 1] * 1.07, 'a small step up');
  assert.equal(rates[6], rates[5], 'up to the limit');
  assert.ok(streakRate(500) === rates[5] && rates[5] < 1.4);
  assert.ok(sounds.every((s) => s[2] === false), 'no random pitch on top');

  // the next valley goes on with it; older and damaged saves start at 0
  let next;
  J.game.save.store = (data) => { next = data; return false; };
  J.game.tutorial = { serialize: () => ({ d: 1 }) };
  J.game.newValley();
  for (const [jobs, run] of [[next.jobs, 7], [{ pr: 3 }, 3], [{ stats: { perfect: 9 }, plots: [] }, 0], [{ pr: 'x' }, 0], [{ pr: -2 }, 0], [{ pr: 1.5 }, 0]]) {
    const r = makeGame();
    r.jobs.restore(jobs);
    assert.equal(r.jobs.perfectRun, run);
    assert.equal(r.jobs.stats.bestPerfectRun, run);
  }
}

// the last plot completes the valley
{
  const g = makeGame();
  const J = g.jobs;
  for (const p of J.plots) finishPlot(J, p);
  assert.equal(J.current, J.plots.length);
  assert.equal(J.plot, null);
  assert.equal(J.stats.built, J.plots.length);
  assert.equal(J.objectives().items.length, 0);
  assert.equal(J.waypoint(), null);
  assert.equal(g.completed.length, J.plots.length);
  J.update(1); // nothing left to do, nothing throws
}

// ---------- the first two minutes: bonuses on the spot, one trip, cash while tipping ----------
{
  const g = makeGame();
  const J = g.jobs, p = J.plot;
  let load = 0;
  g.truck = { capacity: 10, y: 0, load: () => load, toWorld: (x, z) => ({ x, z }) };
  assert.ok(p.digTarget * p.pitVolume <= p.spoilTarget, 'the buckets that fill the truck also finish the first pit');
  assert.ok(p.spoilTarget <= 3 * 1.2, 'three buckets of the stock excavator are enough');
  const rewards = [];
  g.hud = {
    toast: (amount, label) => rewards.push([amount, label]),
    floatMoney: () => assert.fail('starter cash already appears in the toast'),
    coinBurst: amount => rewards.push(amount),
  };
  const tick = (l) => { load = l; J.update(0.3); return J.money; };
  assert.equal(J.starterPay('bucket'), STARTERS.bucket, 'the card can announce the bonus');
  assert.equal(tick(0.2), 0, 'crumbs are not a bucketful');
  assert.equal(tick(1.1), STARTERS.bucket, 'the first bucket in the truck pays at once');
  assert.equal(J.starterPay('bucket'), 0);
  assert.deepEqual(rewards, [['+$250', 'First bucket loaded!'], 250]);
  const resumed = makeGame();
  resumed.truck = g.truck;
  resumed.jobs.restore(JSON.parse(JSON.stringify(J.serialize())));
  resumed.jobs.update(0.3);
  assert.equal(resumed.jobs.money, STARTERS.bucket, 'reload with soil aboard cannot repeat the bucket credit');
  assert.equal(tick(2.2), STARTERS.bucket, 'and only once');
  assert.equal(tick(p.spoilTarget), STARTERS.bucket + STARTERS.load, 'a load that covers the plot pays');
  assert.deepEqual(rewards.slice(2), [['+$250', 'Truck loaded!'], 250]);
  assert.equal(tick(0), STARTERS.bucket + STARTERS.load);
  assert.equal(tick(p.spoilTarget), STARTERS.bucket + STARTERS.load, 'only the first one');

  // reloading in between pays nothing twice; careers past their first job are not paid afterwards
  const again = (jobs) => { const r = makeGame(); r.truck = g.truck; r.jobs.restore(jobs); return r.jobs; };
  assert.deepEqual(again(JSON.parse(JSON.stringify(J.serialize()))).starters, ['bucket', 'load']);
  assert.deepEqual(again({ cur: 0, stats: { hauled: 2 }, plots: [] }).starters, ['bucket', 'load'], 'save from before the bonuses');
  assert.deepEqual(again({ cur: 0, cycle: 1, stats: {}, plots: [] }).starters, ['bucket', 'load'], 'new valley');
  assert.deepEqual(again({ cur: 0, stats: {}, plots: [] }).starters, [], 'nothing hauled yet: still to be earned');

  // a long tip pays while it runs, adds up to the full price, and lost crumbs need no second trip
  const before = J.money, toasts = [];
  g.hud = { toast: (text, sub) => toasts.push(sub), floatMoney() {}, coinBurst() {}, banner() {} };
  p.dugVol = p.pitVolume;
  let slices = 0, last = J.money;
  const tipped = p.spoilTarget - 0.15;
  for (let i = 0; i < 40; i++) {
    J.onDeposit(spoilPos.x, spoilPos.z, tipped / 40);
    J.update(0.1);
    if (J.money > last && p.state === 'dig') slices++;
    last = J.money;
  }
  J.update(1);
  J.update(1);
  assert.equal(toasts.filter((s) => /spoil delivered/.test(s)).length, 1, 'one message for the whole load');
  assert.ok(slices >= 2, `cash flows while tipping (${slices} payments)`);
  assert.equal(p.state, 'pour', 'the pit is finished after one trip');
  assert.ok(Math.abs(J.money - before - PRICES.pitDone - tipped * PRICES.spoilPerM3) <= slices + 1, 'slices add up to the full price');
}

// ---------- the goal chip always has something to save up for ----------
{
  const g = makeGame();
  const cheapest = Math.min(...UPGRADES.map((u) => u.prices[0]));
  let o = nextGoal(g);
  assert.deepEqual([o.kind, o.have, o.need, o.progress, o.ready], ['upgrade', 0, cheapest, 0, false], 'a new player sees the first upgrade');
  g.jobs.money = cheapest / 2;
  assert.equal(nextGoal(g).progress, 0.5);
  g.jobs.money = cheapest * 3;
  o = nextGoal(g);
  assert.deepEqual([o.have, o.progress, o.ready], [cheapest, 1, true]);
  g.upgrades[o.id] = 1;
  assert.notEqual(nextGoal(g).id, o.id, 'bought: on to the next one');
  for (const u of UPGRADES) g.upgrades[u.id] = u.prices.length;
  o = nextGoal(g);
  assert.equal(o.kind, 'hq', 'every upgrade bought: the headquarters');
  g.meta.hq = 5;
  o = nextGoal(g);
  assert.equal(o.kind, 'paint', 'then paint jobs');
  assert.notEqual(o.id, 'gold', 'the streak prize is not for sale');
  g.ownedPaints = PAINTS.map((p) => p.id);
  g.jobs.earned = 5000;
  o = nextGoal(g);
  assert.deepEqual([o.kind, o.id, o.have], ['level', rankFor(5000).level + 1, 5000], 'and then the next builder level');
  assert.ok(o.need > 5000 && o.progress > 0 && o.progress < 1 && !o.ready);
}

// ---------- pressing again (or holding) runs the next scoop without a pause ----------
{
  const spot = { x: 0, z: 5, floor: 0 };
  const a = Object.assign(Object.create(DigAssist.prototype), {
    ex: { fill: 0, capacity: 1.2 }, game: { time: 0, world: { terrain: {} } }, state: 'idle', t: 0, queued: false, holding: false, hintT: -99,
    pickDigSpot: () => spot, bed: () => null,
  });
  a.start();
  assert.equal(a.state, 'aim');
  a.start();
  assert.deepEqual([a.state, a.queued], ['aim', true], 'a press mid-cycle is remembered, not dropped');
  const dumped = () => { a.state = 'dump'; a.t = 1; a.step(1 / 60); };
  dumped();
  assert.deepEqual([a.state, a.queued], ['aim', false], 'and starts the next scoop right after the dump');
  dumped();
  assert.equal(a.state, 'rest', 'once');
  a.start();
  assert.equal(a.state, 'aim', 'a press while the arm settles is not ignored');
  a.holding = true;
  dumped();
  assert.equal(a.state, 'aim', 'a held button keeps digging');
  a.pickDigSpot = () => null;
  a.hint = () => {};
  dumped();
  assert.equal(a.state, 'idle', 'nothing left to dig ends it');
  a.queued = true;
  a.cancel();
  assert.equal(a.queued, false);
}

// Seven slots across two deliveries. Misses consume slots, loose pieces do not.
{
  const phases = [{ elements: Array(4), title: 'Walls' }, { elements: Array(3) }];
  const elements = [];
  const plot = { phases, elements, phaseIndex: 0, def: {}, activeElements: () => elements };
  for (const [placed, perfect, stars, next] of [
    [3, 3, 1, 4], [4, 4, 2, 6], [5, 4, 2, 6], [6, 4, 2, null],
    [6, 6, 3, null], [7, 3, 1, null], [7, 4, 2, null], [7, 6, 3, null],
  ]) {
    elements.length = 0;
    for (let i = 0; i < placed; i++) elements.push({ state: 'placed', perfect: i < perfect });
    assert.deepEqual(placementScore(plot), { total: 7, perfect, stars, next });
    const { rating } = Jobs.prototype.objectives.call({ game: {}, plot, contractPay: () => 15000, rowText: () => '' });
    assert.ok(rating.startsWith('★'.repeat(stars) + '☆'.repeat(3 - stars)));
    assert.ok(rating.endsWith(next ? perfect + '/' + next + ' → ' + (stars + 1) + '★ +' + (stars === 1 ? '$1,500' : '$2,250') : String(perfect)));
  }
}

// ---------- save / restore round-trip ----------
const roundTrip = (g) => {
  g.save.write();
  const g2 = makeGame();
  g2.sdk = g.sdk;
  const data = g2.save.load();
  assert.ok(data, 'the save loads back');
  assert.deepEqual(g2.restore(data), [], 'no section is skipped');
  return { g2, data };
};

{
  // A done, B half-set in its first element phase with mixed fits, money, upgrades, paint, meta
  const g = makeGame();
  const J = g.jobs;
  finishPlot(J, J.plot, (i) => (i % 3 ? 'perfect' : 'plain'));
  const b = J.plot;
  digPlot(J, b);
  pourPlot(J, b);
  setElements(J, b, (i) => (i === 0 ? 'perfect' : i === 1 ? 'plain' : 'skip'));
  J.money -= 1234;
  J.cycle = 1;
  g.upgrades = { bucket: 2, winch: 1 };
  g.paint = 'orange';
  g.ownedPaints = ['yellow', 'orange'];
  g.playTime = 321.4;
  g.meta.daily = { last: '2026-12-20', streak: 4, claimed: true };
  g.meta.ach = ['first_house'];
  g.meta.rankShown = 3;
  const before = J.serialize();
  const terrain = g.world.terrain.serialize();
  const { g2, data } = roundTrip(g);
  assert.equal(data.v, 1);
  assert.deepEqual(g2.jobs.serialize(), before, 'jobs, every plot, element flags and perfect fits survive');
  assert.equal(g2.jobs.plot.state, b.state);
  assert.equal(g2.jobs.plot.remaining(), b.remaining());
  assert.equal(g2.jobs.plots[0].state, 'done');
  assert.equal(g2.jobs.plots[0].elements.filter((e) => e.perfect).length, J.plots[0].elements.filter((e) => e.perfect).length);
  assert.equal(g2.world.terrain.serialize(), terrain, 'the dug and built ground comes back identically');
  assert.deepEqual(g2.upgrades, { bucket: 2, winch: 1 });
  assert.equal(g2.paint, 'orange');
  assert.deepEqual(g2.ownedPaints, ['yellow', 'orange']);
  assert.equal(g2.playTime, 321);
  assert.deepEqual(g2.meta.serialize(), g.meta.serialize());
  // restoring the restored game gives the same save again (stable, no drift)
  const { g2: g3 } = roundTrip(g2);
  assert.deepEqual(g3.jobs.serialize(), before);
  // the restored game carries on: finishing B pays and moves to C
  const m0 = g2.jobs.money;
  const nb = g2.jobs.plot;
  assert.deepEqual(placementScore(nb), placementScore(b));
  assert.equal(g2.jobs.objectives().rating, J.objectives().rating);
  setElements(g2.jobs, nb, (i) => (nb.activeElements()[i].state === 'placed' ? 'skip' : 'perfect'));
  g2.jobs.update(0);
  assert.ok(g2.jobs.money > m0);
}

{
  // mid-dig and mid-pour progress survive; a pending delivery resumes as its element phase
  const g = makeGame();
  const J = g.jobs, p = J.plot;
  p.dugVol = 3.25;
  J.onDeposit(spoilPos.x, spoilPos.z, 2.5);
  J.update(1);
  let { g2 } = roundTrip(g);
  assert.equal(g2.jobs.plot.state, 'dig');
  assert.equal(g2.jobs.plot.spoil, 2.5);
  assert.equal(g2.jobs.plot.dugVol, 3.25);
  assert.equal(g2.jobs.money, J.money);

  digPlot(J, p);
  p.poured = 2.5;
  ({ g2 } = roundTrip(g));
  assert.equal(g2.jobs.plot.state, 'pour');
  assert.equal(g2.jobs.plot.poured, 2.5);
  assert.ok(g2.dirt.receivers.has(g2.jobs.plot), 'the restored formwork catches concrete again');

  pourPlot(J, p);
  setElements(J, p);
  g.delivery = { dispatch() {}, progress: () => 0.5 }; // the next truck is still on the road
  J.update(0);
  assert.equal(p.state, 'delivery');
  ({ g2 } = roundTrip(g));
  const r = g2.jobs.plot;
  assert.equal(r.phaseIndex, 1);
  assert.equal(r.state, r.phases[1].id);
  assert.equal(r.remaining(), r.activeElements().length);
  assert.ok(r.elements.slice(0, p.phases[0].elements.length).every((e) => e.state === 'placed'));
}

{
  // unreadable, foreign-version or missing saves start fresh without throwing
  const g = makeGame();
  const warn = console.warn;
  console.warn = () => {};
  try {
    assert.equal(g.save.load(), null);
    g.store.set('hardhat-valley-save-v1', '{not json');
    assert.equal(g.save.load(), null);
    g.store.set('hardhat-valley-save-v1', JSON.stringify({ v: 2 }));
    assert.equal(g.save.load(), null);
  } finally {
    console.warn = warn;
  }
  // a bare save with only money restores with defaults everywhere else
  const g2 = makeGame();
  assert.deepEqual(g2.restore({ v: 1, jobs: { money: 50 } }), []);
  assert.equal(g2.jobs.money, 50);
  assert.deepEqual(g2.upgrades, {});
  assert.equal(g2.paint, 'yellow');
  assert.equal(g2.jobs.current, 0);
  assert.equal(g2.jobs.plot.state, 'dig', 'the first contract stays open');
  // save throttling: marks wait ~20 s, urgent marks write at once
  let writes = 0;
  g.save.write = () => { writes++; g.save.timer = 0; g.save.dirty = g.save.urgent = false; };
  g.save.mark();
  g.save.update(10);
  assert.equal(writes, 0);
  g.save.update(11);
  assert.equal(writes, 1);
  g.save.mark(true);
  g.save.update(0.01);
  assert.equal(writes, 2);
  g.save.update(30);
  assert.equal(writes, 2, 'nothing to save, nothing written');
}

{
  // the seat survives a reload: each of the four machines, and on foot; legacy saves load on foot
  const fakeMachine = (type) => ({
    type, heading: 0.5, pos: { x: 3, z: 4 }, camDist: 9, entered: 0,
    serialize: () => ({ x: 3, z: 4, h: 0.5 }), restore() {}, doorWorld: () => ({ x: 2, z: 4 }), enter() { this.entered++; },
  });
  const machines = () => ['excavator', 'truck', 'mixer', 'crane'].map(fakeMachine);
  const seated = (g) => {
    g.vehicles = machines();
    g.player.setVisible = (v) => { g.player.visible = v; };
    g.rig = { setOrbitBehind() {}, snap() {} };
    let doors = 0;
    g.audio = { play: (n) => { if (n === 'door') doors++; } };
    return () => doors;
  };
  for (const type of ['excavator', 'truck', 'mixer', 'crane', null]) {
    const g = makeGame();
    seated(g);
    g.active = (type && g.vehicles.find((v) => v.type === type)) || null;
    g.save.write();
    const g2 = makeGame();
    g2.sdk = g.sdk;
    const doors = seated(g2);
    const data = g2.save.load();
    assert.equal(data.active, type);
    assert.deepEqual(g2.restore(data), []);
    if (type) {
      assert.equal(g2.restoredSeat?.type, type);
      g2.resumeSeat(g2.restoredSeat);
      assert.equal(g2.active, g2.restoredSeat, `${type}: seated again`);
      assert.equal(g2.active.entered, 1);
      assert.equal(g2.rig.mode, 'orbit', 'chase camera ready');
      assert.equal(g2.player.visible, false);
      assert.equal(doors(), 0);
    } else {
      assert.equal(g2.restoredSeat, null, 'on foot stays on foot');
      assert.deepEqual(g2.player.pos, { x: 1.23, z: -5.68 });
    }
  }
  const legacy = makeGame();
  seated(legacy);
  legacy.restore({ v: 1, jobs: { money: 50 }, player: null, machines: {} });
  assert.equal(legacy.restoredSeat, null, 'saves from before the seat field load on foot');
}

// ---------- storage outages ----------
{
  // Both stores behind the real wrapper. Like the real CrazyGames data module, this one already has
  // a new value in memory when persisting it throws, so only a reload shows what was really saved.
  const disk = { cloud: new Map(), local: new Map() };
  const down = { cloud: false, local: false };
  const tries = { cloud: 0, local: 0 };
  const attempt = (name) => { tries[name]++; if (down[name]) throw new Error(name + ' store is full'); };
  const boot = () => {
    const g = makeGame(), memory = new Map(disk.cloud);
    g.sdk = new Sdk();
    g.sdk.sdk = { data: {
      getItem: (k) => memory.get(k) ?? null,
      setItem(k, v) { memory.set(k, v); attempt('cloud'); disk.cloud = new Map(memory); },
    } };
    g.toasts = [];
    g.hud = { toast: (text) => g.toasts.push(text), banner() {}, floatMoney() {}, coinBurst() {} };
    g.tutorial = { serialize: () => ({ d: [] }), restore() {} };
    const data = g.save.load();
    if (data) assert.deepEqual(g.restore(data), []);
    return g;
  };
  const play = (g, seconds) => { for (let i = 0; i < Math.round(seconds * 60); i++) g.save.update(1 / 60); };
  const told = (g) => g.toasts.filter((text) => /progress/i.test(text));
  const WARNING = 'Could not save your progress', ALL_CLEAR = 'Progress saved again';
  const warn = console.warn;
  let logged = 0, reloads = 0;
  console.warn = () => { logged++; };
  globalThis.window = { localStorage: {
    getItem: (k) => disk.local.get(k) ?? null,
    setItem(k, v) { attempt('local'); disk.local.set(k, v); },
  } };
  globalThis.location = { reload: () => { reloads++; } };
  try {
    let g = boot();
    g.save.mark(true);
    play(g, 1);
    assert.deepEqual(tries, { cloud: 1, local: 0 }, 'a healthy CrazyGames store takes the save alone');

    // both stores reject: the milestone is tried once, not on every frame
    down.cloud = down.local = true;
    digPlot(g.jobs, g.jobs.plot);
    play(g, 19.9);
    assert.deepEqual(tries, { cloud: 2, local: 1 });
    assert.deepEqual(told(g), [WARNING]);
    // the progress stays unsaved, so it is tried again after the interval without anything new
    play(g, 0.3);
    assert.deepEqual(tries, { cloud: 3, local: 2 });
    // later milestones wait for the interval too, and a failed retry does not warn again
    g.save.mark(true);
    play(g, 19);
    assert.deepEqual(tries, { cloud: 3, local: 2 });
    assert.deepEqual(told(g), [WARNING]);
    assert.equal(logged, 1);
    g.save.saveSettings({ music: 0 }); // rejected as well, without an error

    // back again: the next interval saves the latest balance and plot, and a reload restores both
    pourPlot(g.jobs, g.jobs.plot);
    down.cloud = down.local = false;
    const latest = g.jobs.serialize();
    assert.notEqual(boot().jobs.money, latest.money, 'nothing is stored before the retry');
    play(g, 20.1);
    assert.deepEqual(told(g), [WARNING, ALL_CLEAR]);
    g = boot();
    assert.equal(g.jobs.money, latest.money);
    assert.equal(g.jobs.plot.state, latest.plots[0].st);
    assert.deepEqual(g.jobs.serialize(), latest);

    // a save that fails while the tab is hidden warns once the game is being played again
    down.cloud = down.local = true;
    assert.equal(g.save.write(), false);
    assert.deepEqual(told(g), []);
    play(g, 1);
    assert.deepEqual(told(g), [WARNING], 'every outage gets its own warning');

    // only local storage recovers: its copy continues the older save in the CrazyGames store
    down.local = false;
    setElements(g.jobs, g.jobs.plot);
    const { money } = g.jobs;
    play(g, 20.1);
    assert.deepEqual(told(g), [WARNING, ALL_CLEAR]);
    g = boot();
    assert.equal(g.jobs.money, money, 'the reload prefers the later local copy');
    g.jobs.money += 7;
    g.save.write();
    assert.equal(boot().jobs.money, money + 7, 'also after several sessions without the CrazyGames store');
    // ... but not when that store has moved on: another device, or another player's account
    const [key, saved] = [...disk.cloud][0];
    disk.cloud.set(key, JSON.stringify({ ...JSON.parse(saved), t: 1 }));
    assert.equal(boot().jobs.money, latest.money);
    disk.cloud.clear();
    assert.equal(boot().jobs.money, 0, 'a new account starts fresh');
    const { base: _, ...older } = JSON.parse(disk.local.get(key));
    disk.local.set(key, JSON.stringify(older));
    assert.equal(boot().jobs.money, money + 7, 'an older local save counts while the CrazyGames store is empty');

    // a new valley reloads the page, so it waits until it can be saved
    down.local = true;
    g.jobs.cycle = 1;
    assert.equal(g.newValley(), false);
    assert.equal(reloads, 0);
    down.cloud = false;
    assert.equal(g.newValley(), true);
    assert.equal(g.dirt.cleared, true);
    assert.equal(reloads, 1);
    g = boot();
    assert.deepEqual([g.jobs.cycle, g.jobs.money], [2, money + 7]);
  } finally {
    console.warn = warn;
    delete globalThis.window;
    delete globalThis.location;
  }
}

// ---------- upgrades and the shop ----------
{
  const g = makeGame();
  Object.assign(g, {
    excavator: {}, truck: {}, mixer: {}, crane: {},
    hud: { toast() {} },
  });
  g.save = { marks: 0, mark() { this.marks++; } };
  const J = g.jobs;
  g.applyUpgrades();
  assert.deepEqual([g.excavator.capacity, g.excavator.speedBoost, g.truck.capacity, g.truck.engineBoost, g.mixer.capacity, g.mixer.engineBoost, g.crane.winchBoost, g.crane.boomBoost],
    [1.2, 1, 10, 1, 8, 1, 1, 0], 'base machine stats');
  const bucket = UPGRADES.find((u) => u.id === 'bucket');
  J.money = bucket.prices[0] - 1;
  assert.equal(g.buyUpgrade('bucket'), false, 'too poor');
  assert.equal(J.money, bucket.prices[0] - 1);
  J.money = 100000;
  assert.equal(g.buyUpgrade('bucket'), true);
  assert.equal(J.money, 100000 - bucket.prices[0]);
  assert.ok(Math.abs(g.excavator.capacity - 1.6) < 1e-9);
  assert.equal(g.buyUpgrade('bucket'), true);
  assert.ok(Math.abs(g.excavator.capacity - 2.0) < 1e-9);
  const afterMax = J.money;
  assert.equal(g.buyUpgrade('bucket'), false, 'maxed out');
  assert.equal(g.buyUpgrade('nope'), false, 'unknown upgrade');
  assert.equal(J.money, afterMax);
  for (const u of UPGRADES) while (g.buyUpgrade(u.id));
  assert.equal(J.money, 100000 - 76500, 'the first valley sells two levels, at the prices it always had');
  assert.deepEqual(g.upgrades, { engine: 2, winch: 2, bucket: 2, hydraulics: 2, drum: 2, body: 2, boom: 1 });
  assert.deepEqual([g.excavator.speedBoost, g.truck.capacity, g.truck.engineBoost, g.mixer.capacity, g.mixer.engineBoost, g.crane.boomBoost],
    [1.5, 16, 1.5, 12, 1.5, 6]);
  assert.ok(Math.abs(g.crane.winchBoost - 1.7) < 1e-9);
  // the third one opens with the second valley
  const THIRD = { engine: 14000, winch: 15000, bucket: 16500, hydraulics: 18000, drum: 20000, body: 22000 };
  J.money = 200000;
  for (const id in THIRD) assert.equal(g.buyUpgrade(id), false, id + ' is locked in the first valley');
  assert.deepEqual([J.money, up(g)], [200000, 13]);
  J.cycle = 1;
  for (const id in THIRD) {
    J.money = THIRD[id] - 1;
    assert.equal(g.buyUpgrade(id), false, id + ': a dollar short');
    J.money++;
    assert.equal(g.buyUpgrade(id), true);
    assert.deepEqual([J.money, g.upgrades[id], g.buyUpgrade(id)], [0, 3, false], id + ' costs what it says, once');
  }
  J.money = 100000;
  assert.equal(g.buyUpgrade('boom'), false, 'the boom has one level');
  assert.deepEqual([g.excavator.speedBoost, g.truck.capacity, g.truck.engineBoost, g.mixer.capacity, g.mixer.engineBoost, g.crane.boomBoost],
    [1.75, 19, 1.75, 14, 1.75, 6]);
  assert.ok(Math.abs(g.excavator.capacity - 2.4) < 1e-9 && Math.abs(g.crane.winchBoost - 2.05) < 1e-9);
  // the upgrade survives a save and applies on load
  assert.ok(g.save.marks >= 1);

  // paints: buy once, then switch for free; the streak prize cannot be bought
  J.money = 10000;
  const orange = PAINTS.find((p) => p.id === 'orange');
  assert.equal(g.buyPaint('orange'), true);
  assert.equal(J.money, 10000 - orange.price);
  assert.equal(g.paint, 'orange');
  assert.equal(g.buyPaint('yellow'), true);
  assert.equal(g.buyPaint('orange'), true);
  assert.equal(J.money, 10000 - orange.price, 'owned paints are free to reapply');
  assert.equal(g.buyPaint('gold'), false);
  assert.equal(g.buyPaint('missing'), false);
  J.money = 0;
  assert.equal(g.buyPaint('black'), false);
  assert.equal(g.paint, 'orange');
}

// ---------- the third level: shop, goal chip, reload and the way into the second valley ----------
{
  const full = { engine: 2, winch: 2, bucket: 2, hydraulics: 2, drum: 2, body: 2, boom: 1 };
  const location = Object.getOwnPropertyDescriptor(globalThis, 'location');
  Object.defineProperty(globalThis, 'location', { value: { reload() {} }, configurable: true });
  const shop = (g) => {
    let html = '';
    const menus = Object.assign(Object.create(Menus.prototype), { game: g, box: { querySelector: () => null, querySelectorAll: () => [] }, show(name, h) { html = h; }, bind() {} });
    menus.openShop();
    return Object.fromEntries(UPGRADES.map((u) => {
      const at = html.indexOf(`data-up="${u.id}"`), row = html.slice(html.lastIndexOf('<div class="shop-item', at), html.indexOf('</button>', at));
      return [u.id, { row, button: row.slice(row.lastIndexOf('>') + 1), disabled: / disabled>/.test(row) }];
    }));
  };
  // a save from before the third level, everything bought
  let g = makeGame();
  g.upgrades = { ...full };
  g.jobs.money = 300000;
  g = roundTrip(g).g2;
  assert.deepEqual(g.upgrades, full);
  let rows = shop(g);
  for (const [id, now, next] of [['engine', '+50%', '+75%'], ['winch', '+70%', '+105%'], ['bucket', '2 m³', '2.4 m³'], ['hydraulics', '+50%', '+75%'], ['drum', '12 m³', '14 m³'], ['body', '16 m³', '19 m³']]) {
    assert.deepEqual([rows[id].button, rows[id].disabled], ['Unlocks in valley 2', true], id);
    assert.ok(rows[id].row.includes(`Level 2 / 3<span class="si-st">${now} → <b>${next}</b>`), id + ' shows what comes next');
  }
  assert.equal(rows.boom.button, 'Maxed');
  assert.equal(nextGoal(g).kind, 'hq', 'the chip skips what is not for sale yet');
  g.upgrades.winch = 1;
  assert.deepEqual([nextGoal(g).id, nextGoal(g).need, shop(g).winch.button], ['winch', 6500, '$6,500'], 'and still names what is');
  g.upgrades.winch = 2;
  // into the second valley: cash and levels come along, and the lock is off
  g.tutorial = { serialize: () => ({ d: [] }) };
  assert.equal(g.newValley(), true);
  const reload = (from) => {
    const next = makeGame();
    next.sdk = from.sdk;
    next.tutorial = { serialize: () => ({ d: [] }), restore() {} };
    assert.deepEqual(next.restore(next.save.load()), []);
    delete next.tutorial;
    return next;
  };
  const g2 = reload(g);
  assert.deepEqual([g2.jobs.cycle, g2.jobs.money, g2.upgrades], [1, 300000, full]);
  rows = shop(g2);
  assert.deepEqual([rows.engine.button, rows.engine.disabled, rows.body.button], ['$14,000', false, '$22,000']);
  g2.jobs.money = 13999;
  assert.deepEqual([nextGoal(g2).kind, nextGoal(g2).id, nextGoal(g2).need, nextGoal(g2).ready], ['upgrade', 'engine', 14000, false]);
  assert.ok(shop(g2).engine.disabled, 'not enough money yet');
  g2.jobs.money = 14000;
  assert.equal(nextGoal(g2).ready, true);
  Object.assign(g2, { excavator: {}, truck: {}, mixer: {}, crane: {} });
  assert.equal(g2.buyUpgrade('engine'), true);
  const medal = ACHIEVEMENTS.find((a) => a.id === 'upg3');
  assert.deepEqual([medal.check(g2), medal.check({ upgrades: { engine: 2 } })], [[14, 3], [2, 3]], 'the medal still counts every level bought');
  // it survives a reload and the next valley
  let g3 = roundTrip(g2).g2;
  assert.deepEqual([g3.upgrades, g3.jobs.money, shop(g3).engine.button], [{ ...full, engine: 3 }, 0, 'Maxed']);
  assert.equal(nextGoal(g3).id, 'winch');
  g3.tutorial = g.tutorial;
  assert.equal(g3.newValley(), true);
  const third = reload(g3);
  assert.deepEqual([third.jobs.cycle, third.upgrades.engine, shop(third).winch.button], [2, 3, '$15,000']);
  if (location) Object.defineProperty(globalThis, 'location', location);
  else delete globalThis.location;
}

// ---------- daily streak, rent and rank ----------
{
  // levels: L needs 4000 * (L-1)^1.6 earned in total
  assert.deepEqual([rankFor(0).level, rankFor(3999).level, rankFor(4000).level], [1, 1, 2]);
  assert.equal(rankFor(0).name, 'Apprentice');
  assert.equal(rankFor(4000).name, 'Labourer');
  assert.equal(rankFor(0).progress, 0);
  assert.equal(rankFor(0).next, 4000);
  for (const e of [0, 2500, 4000, 10000, 123456, 5e6]) {
    const r = rankFor(e);
    assert.ok(r.progress >= 0 && r.progress < 1, `progress in [0,1) at ${e}`);
    assert.ok(r.next > e);
    assert.ok(4000 * Math.pow(r.level - 1, 1.6) <= e);
  }
  assert.ok(rankFor(1e9).level > rankFor(1e8).level);

  assert.equal(daysBetween('2026-12-31', '2027-01-01'), 1);
  assert.equal(daysBetween('2026-03-28', '2026-03-30'), 2, 'DST changes do not skew day counts');
  assert.equal(daysBetween('2026-10-24', '2026-10-26'), 2);
  assert.match(dayKey(new Date(2026, 0, 5)), /^2026-01-05$/);

  const g = makeGame();
  const M = g.meta;
  g.save = { mark() {} };
  const DAY = 86400000;
  const key = (offset) => dayKey(new Date(Date.now() + offset * DAY));
  // consecutive day: streak grows; two missed days: it starts over (one: tools/streak-test.mjs); same day: unchanged
  M.daily = { last: key(-1), streak: 3, claimed: true };
  M.checkDay();
  assert.deepEqual([M.daily.streak, M.daily.claimed, M.daily.last], [4, false, key(0)]);
  M.today = null;
  M.checkDay();
  assert.equal(M.daily.streak, 4, 'reopening the same day keeps the streak');
  M.today = null;
  M.daily = { last: key(-3), streak: 6, claimed: true };
  M.checkDay();
  assert.equal(M.daily.streak, 1);
  assert.equal(M.jobs.day, key(0));
  assert.equal(M.jobs.list.length, 3, 'one daily job from each group');
  const again = new Meta(g);
  again.makeJobs(key(0));
  assert.deepEqual(again.jobs.list.map((j) => [j.id, j.target]), M.jobs.list.map((j) => [j.id, j.target]), 'daily jobs are the same for everyone on a day');

  // streak rewards: day 1..7, then the day-7 amount repeats; scaled by the valley multiplier
  for (let d = 1; d <= 9; d++) assert.equal(M.streakReward(d), STREAK[Math.min(7, d) - 1]);
  assert.equal(M.streakReward(0), STREAK[0]);
  g.jobs.cycle = 1;
  assert.equal(M.streakReward(7), Math.round(STREAK[6] * 1.25));
  g.jobs.cycle = 0;
  // claiming pays once (twice the amount after a rewarded ad) and day 7 unlocks gold paint
  M.daily = { last: key(0), streak: 7, claimed: false };
  const m0 = g.jobs.money;
  assert.equal(M.claimDaily(2), STREAK[6] * 2);
  assert.equal(g.jobs.money, m0 + STREAK[6] * 2);
  assert.equal(M.claimDaily(), 0, 'already claimed');
  assert.ok(g.ownedPaints.includes('gold'));
  assert.equal(g.jobs.earned, 0, 'bonuses are not wages and do not count toward rank');

  // rent: 2% of the portfolio per hour, the box holds 10 hours without a headquarters
  M.portfolio = 10000;
  assert.equal(M.rentPerHour(), 200);
  M.rent = { bank: 0, last: Date.now() - 3 * 3.6e6, paid: 0 };
  M.accrueRent();
  assert.ok(Math.abs(M.rent.bank - 600) < 1);
  M.rent = { bank: 0, last: Date.now() - 48 * 3.6e6, paid: 0 };
  M.accrueRent();
  assert.equal(M.rent.bank, 2000, 'capped while away');
  M.rent.last = Date.now() + 3.6e6; // clock went backwards: never negative
  M.accrueRent();
  assert.equal(M.rent.bank, 2000);
  const m1 = g.jobs.money;
  assert.equal(M.collectRent(), 2000);
  assert.equal(g.jobs.money, m1 + 2000);
  assert.equal(M.rent.paid, 2000);
  assert.ok(M.rent.bank < 1);
  // welcome-back card: unclaimed bonus, or a long absence with rent waiting
  M.fresh = false;
  M.daily.claimed = true;
  M.away = { hours: 5, rent: 0 };
  M.rent.bank = 50;
  assert.equal(M.wantsWelcome(), false);
  M.rent.bank = 150;
  assert.equal(M.wantsWelcome(), true);
  M.fresh = true;
  assert.equal(M.wantsWelcome(), false, 'never on the very first visit');
}

// ---------- well timed scoops: the daily job, the medal and the record ----------
{
  const REAL = Date, HOUR = 3.6e6;
  let shift = 0;
  globalThis.Date = class extends REAL { constructor(...a) { super(...(a.length ? a : [REAL.now() + shift])); } static now() { return REAL.now() + shift; } };
  const store = globalThis.location;
  try {
    const g = makeGame(), M = g.meta, J = g.jobs;
    g.tutorial = { off: false, finished: false, serialize: () => ({ d: [] }), restore() {} };
    const days = Array.from({ length: 60 }, (_, i) => dayKey(new Date(2027, 0, 1 + i)));
    const drawn = () => days.map((d) => { M.makeJobs(d); assert.equal(M.jobs.list.length, 3); return M.jobs.list; });
    const offers = () => drawn().filter((l) => l[0].id === 'timed').length;
    // training and plot A of the first valley: never
    assert.equal(offers(), 0, 'training');
    const before = drawn().map((l) => l.slice(1).map((j) => j.id + j.target));
    g.tutorial.finished = true;
    assert.equal(offers(), 0, 'plot A');
    J.current = 1;
    const some = offers();
    assert.ok(some > 5 && some < 40, some + ' of 60 days');
    assert.deepEqual(drawn().map((l) => l.slice(1).map((j) => j.id + j.target)), before, 'the other two jobs of a day stay the same');
    g.tutorial.finished = false;
    assert.equal(offers(), 0, 'training replayed on plot B');
    g.tutorial.off = true;
    J.current = 0;
    J.cycle = 1;
    assert.equal(offers(), some, 'plot A of the second valley');
    J.cycle = 0;

    // Announced on plot A, drawn on plot B: the pay is the one that was named.
    shift = 0;
    const dayOf = (id) => { J.current = 1; for (let i = 0; i < 60; i++, shift += 24 * HOUR) { M.makeJobs(dayKey()); if (M.jobs.list[0].id === id) return; } assert.fail(); };
    dayOf('timed');
    shift -= 24 * HOUR;
    M.daily = { last: dayKey(), streak: 1, claimed: true };
    J.current = 0;
    M.makeJobs(dayKey());
    const named = M.tomorrow().jobs;
    J.current = 1;
    shift += 24 * HOUR;
    M.makeJobs(dayKey());
    assert.equal(M.jobs.list[0].id, 'timed');
    assert.equal(named, M.jobs.list.reduce((sum, j) => sum + M.jobInfo(j).reward, M.allBonus()));

    // hits count, one by one; the job can be swapped until the first one, and is never swapped in
    J.stats.timed = 40;
    M.makeJobs(dayKey());
    const job = M.jobs.list[0], swap = M.earthworksOffer();
    assert.equal(swap.next.id, 'haul');
    assert.match(M.jobInfo(job).text, new RegExp(`^Time ${job.target} scoops well$`));
    const assist = new DigAssist({ game: Object.assign(g, { hud: null }) });
    assist.scoreHit();
    assist.scoreHit();
    assert.deepEqual([J.stats.timed, J.stats.bestTimedRow, M.jobInfo(job).have], [42, 2, 2]);
    assert.equal(M.earthworksOffer(), null, 'started: no swap any more');
    assert.ok(g.save.dirty);

    // reload in the middle of the job
    M.today = dayKey();
    M.jobs.list = [job];
    M.checkJobs();
    g.save.write();
    const load = (edit = () => {}) => {
      const next = makeGame(), data = JSON.parse(JSON.stringify(g.save.load()));
      edit(data);
      next.tutorial = g.tutorial;
      next.store.clear();
      for (const [k, v] of g.store) next.store.set(k, v);
      assert.deepEqual(next.restore(data), []);
      next.meta.checkDay();
      return next;
    };
    const again = load(), left = again.meta.jobs.list[0];
    assert.deepEqual([left.id, left.target, left.base, again.meta.jobInfo(left).have], ['timed', job.target, 40, 2]);
    const money = again.jobs.money, more = new DigAssist({ game: again });
    for (let i = 2; i < job.target - 1; i++) more.scoreHit();
    again.meta.checkJobs();
    assert.ok(!left.done);
    more.scoreHit();
    again.meta.checkJobs();
    again.meta.checkJobs();
    assert.ok(left.done);
    assert.equal(again.jobs.money, money + 2000 + again.meta.allBonus(), 'paid once');

    // a new valley keeps the count, the record and the job
    again.trackMarks = null;
    globalThis.location = { reload() {} };
    const { timed, bestTimedRow } = again.jobs.stats;
    assert.ok(again.newValley());
    const moved = makeGame();
    for (const [k, v] of again.store) moved.store.set(k, v);
    moved.tutorial = g.tutorial;
    assert.deepEqual(moved.restore(moved.save.load()), []);
    assert.deepEqual([moved.jobs.cycle, moved.jobs.stats.timed, moved.jobs.stats.bestTimedRow, moved.meta.jobs.list[0].done], [1, timed, bestTimedRow, true]);

    // older and damaged saves: 0
    const old = load((d) => { delete d.jobs.stats.timed; delete d.jobs.stats.bestTimedRow; });
    assert.deepEqual([old.jobs.stats.timed, old.jobs.stats.bestTimedRow], [0, 0]);
    for (const bad of [-3, 'x', null, 1.5]) assert.deepEqual([load((d) => { d.jobs.stats.timed = d.jobs.stats.bestTimedRow = bad; }).jobs.stats].map((s) => [s.timed, s.bestTimedRow]), [[0, 0]]);

    // the medal: eight in a row, not eight in all
    const medal = ACHIEVEMENTS.find((a) => a.id === 'timed8');
    assert.deepEqual(medal.check(old), [0, 8]);
    const a = new DigAssist({ game: old });
    for (let i = 0; i < 7; i++) a.scoreHit();
    a.endRow();
    a.scoreHit();
    old.meta.checkAchievementsAll();
    assert.deepEqual([old.jobs.stats.timed, medal.check(old), old.meta.ach.includes('timed8')], [8, [7, 8], false]);
    a.endRow();
    for (let i = 0; i < 8; i++) a.scoreHit();
    old.meta.checkAchievementsAll();
    assert.ok(old.meta.ach.includes('timed8'));
  } finally {
    globalThis.Date = REAL;
    if (store) globalThis.location = store; else delete globalThis.location;
  }
}

// ---------- reasons to come back: what tomorrow brings ----------
{
  const DAY = 86400000;
  const key = (offset) => dayKey(new Date(Date.now() + offset * DAY));
  const g = makeGame();
  const M = g.meta, J = g.jobs;
  const toasts = [];
  g.hud = { toast: (...a) => toasts.push(a), tomorrow: () => toasts.push(['tomorrow']) };
  M.start(true);

  // what is announced for tomorrow is what tomorrow really pays
  assert.ok(STREAK[1] >= Math.min(...UPGRADES.map((u) => u.prices[0])), 'the day-2 bonus buys a machine upgrade');
  for (const cycle of [0, 2]) {
    J.cycle = cycle;
    M.portfolio = 9000;
    const T = M.tomorrow();
    const next = new Meta(g);
    next.daily = { last: key(-1), streak: M.daily.streak, claimed: true };
    next.checkDay();
    assert.deepEqual([T.day, T.bonus], [next.daily.streak, next.dailyBonus()]);
    next.makeJobs(key(1));
    assert.equal(T.jobs, next.jobs.list.reduce((sum, j) => sum + next.jobInfo(j).reward, next.allBonus()), 'the pay of the jobs tomorrow draws');
    next.portfolio = M.portfolio;
    next.rent = { bank: 0, last: Date.now() - 20 * 3.6e6, paid: 0 };
    next.accrueRent();
    assert.equal(T.rent, next.rent.bank, 'the rent of a night away');
    // the price on the card is the one that is paid at the handover
    assert.equal(M.houseValue(J.plot).price, Math.round(J.plot.design.pay * J.payMultiplier()));
  }
  J.cycle = 0;

  // paints that come with a streak day: announced the day before, handed out once, never sold
  assert.equal(M.tomorrow().paint.id, 'copper');
  J.money = 1e6;
  assert.equal(g.buyPaint('copper'), false);
  M.daily = { last: key(0), streak: 1, claimed: false };
  M.claimDaily();
  assert.deepEqual(g.ownedPaints, ['yellow'], 'nothing extra on day 1');
  for (const [streak, owned] of [[3, ['yellow', 'copper']], [6, ['yellow', 'copper']], [7, ['yellow', 'copper', 'gold']], [8, ['yellow', 'copper', 'gold']]]) {
    M.daily = { last: key(0), streak, claimed: false };
    M.claimDaily();
    assert.deepEqual(g.ownedPaints, owned, `day ${streak}`);
  }
  M.daily.streak = 1;
  assert.equal(M.tomorrow().paint, null, 'owned already: not announced again');
  // the prize goes straight onto a fleet in the factory colour, never over a paint somebody chose
  assert.equal(g.paint, 'copper');
  g.applyPaint('blue');
  g.ownedPaints = ['yellow', 'blue'];
  M.daily = { last: key(0), streak: 2, claimed: false };
  M.claimDaily();
  assert.deepEqual([g.paint, g.ownedPaints], ['blue', ['yellow', 'blue', 'copper']]);

  // a bonus nobody collected waits for the next visit, also through a save and a broken streak
  M.daily = { last: key(-1), streak: 1, claimed: false };
  M.today = null;
  M.checkDay();
  assert.equal(M.dailyBonus(), STREAK[1] + STREAK[0]);
  const later = new Meta(g);
  later.restore(JSON.parse(JSON.stringify(M.serialize())));
  later.daily.last = key(-3);
  later.checkDay();
  assert.equal(later.daily.streak, 1);
  assert.equal(later.dailyBonus(), STREAK[0] + STREAK[1] + STREAK[0]);
  const before = J.money;
  assert.equal(later.claimDaily(), 2 * STREAK[0] + STREAK[1]);
  assert.equal(J.money - before, 2 * STREAK[0] + STREAK[1]);
  assert.deepEqual([later.dailyBonus(), later.claimDaily(), later.daily.kept], [0, 0, undefined], 'paid once');

  // the teaser: once per visit, and never over a menu
  toasts.length = 0;
  g.paused = true;
  M.teaseTomorrow();
  assert.equal(toasts.length, 0);
  g.paused = false;
  M.teaseTomorrow();
  M.teaseTomorrow();
  assert.deepEqual(toasts, [['tomorrow']]);
}

// ---------- the drawing of a house follows the building site ----------
{
  const g = makeGame();
  const count = (svg) => ({ all: svg.split('<polygon').length - 1, on: svg.split('class="on"').length - 1 });
  for (const p of g.jobs.plots) {
    const plan = houseSketch(p);
    assert.doesNotMatch(plan, /NaN|undefined|Infinity/, p.id);
    assert.equal(count(plan).on, 0, 'nothing built yet: lines only');
    assert.ok(count(plan).all >= p.phases.flatMap((ph) => ph.elements).length + 3);
  }
  const p = g.jobs.plot;
  digPlot(g.jobs, p);
  pourPlot(g.jobs, p);
  let last = count(houseSketch(p)).on;
  assert.equal(last, 3, 'the slab');
  while (p.phaseIndex >= 0 && p.state === p.phases[p.phaseIndex]?.id) {
    setElements(g.jobs, p);
    const now = count(houseSketch(p)).on;
    assert.ok(now > last, 'every phase paints in more of it');
    last = now;
    g.jobs.update(0);
  }
  assert.equal(last, count(houseSketch(p)).all, 'finished: all of it');
}

// ---------- ads pause the Game, block re-entry, and respect menus opened meanwhile ----------
{
  const g = Object.create(Game.prototype);
  let cb = null, requests = 0;
  g.sdk = new Sdk();
  g.sdk._wantGameplay = (on) => { g.playing = on; };
  g.audio = { adMuted: false, suspended: false, applyVolumes() {}, resume() {}, setWorldPaused() {} };
  g.menus = { open: null };
  g.updatePause();
  assert.equal(await g.showAd('midgame'), false, 'no platform SDK: no ad, no pause');
  assert.equal(g.paused, false);
  g.sdk.sdk = { ad: { requestAd(type, c) { requests++; cb = c; } } };
  const first = g.showAd('rewarded');
  assert.equal(await g.showAd('midgame'), false, 'a second ad while one is pending is refused');
  assert.equal(requests, 1);
  cb.adStarted();
  assert.deepEqual([g.paused, g.playing, g.audio.adMuted], [true, false, true]);
  g.menus.open = 'pause'; // the player hit Esc while the ad was up
  cb.adFinished();
  assert.equal(await first, true);
  assert.deepEqual([g.paused, g.playing, g.audio.adMuted, g.adPending], [true, false, false, false], 'the open menu keeps the game paused');
  g.menus.open = null;
  g.updatePause();
  assert.deepEqual([g.paused, g.playing], [false, true]);
  // an ad that never starts leaves the game running and the next ad can be requested
  const second = g.showAd('midgame');
  cb.adError();
  assert.equal(await second, false);
  assert.deepEqual([g.paused, g.playing, g.adPending], [false, true, false]);
}

for (const birch of [true, false]) {
  const g = makeGame(), j = g.jobs;
  if (birch) j.current = 5;
  j.start();
  const p = j.plot;
  digPlot(j, p);
  pourPlot(j, p);
  setElements(j, p);
  g.settings = { quality: 'low' };
  const truck = g.delivery = new DeliveryTruck(g);
  j.update(0);
  for (let i = 0; i < 1800; i++) {
    truck.update(1 / 60);
    if (birch ? truck.target === 2 && truck.heading > 1.8 : truck.waitT >= 0.6) break;
  }
  assert.equal(truck.state, birch ? 'driving' : 'unloading');
  if (birch) assert.equal(truck.target, 2);
  else assert.ok(Math.abs(truck.waitT - 0.6) < 0.02);
  const pose = t => t.pack.map(({ el }) => {
    el.obj.updateWorldMatrix(true, false);
    return el.obj.matrixWorld.toArray();
  });
  const next = makeGame();
  next.settings = g.settings;
  const restored = next.delivery = new DeliveryTruck(next);
  restored.dispatch = () => assert.fail('replayed dispatch');
  const sounds = [];
  next.audio.play = name => sounds.push(name);
  next.jobs.restore(JSON.parse(JSON.stringify(j.serialize())));
  const plot = next.jobs.plot;
  assert.equal(plot.state, 'delivery');
  assert.equal(next.jobs.objectives().items[0].progress, j.objectives().items[0].progress);
  assert.equal(JSON.stringify(restored.serialize()), JSON.stringify(truck.serialize()));
  assert.deepEqual(pose(restored), pose(truck));
  assert.equal(plot.elements.length, p.elements.length);
  assert.ok(plot.elements.every(el => el.perfect && el.state === 'placed'));
  for (let i = 0; i < 1800 && plot.state === 'delivery'; i++) {
    assert.equal(plot.elements.length, p.elements.length);
    restored.update(1 / 60);
  }
  assert.equal(plot.state, plot.phases[1].id);
  for (let i = 0; i < 90; i++) restored.update(1 / 60);
  assert.equal(plot.elements.length, p.elements.length + plot.phases[1].elements.length);
  assert.equal(plot.remaining(), plot.phases[1].elements.length);
  assert.equal(sounds.filter(s => s === 'panelDown').length, 1);
}
