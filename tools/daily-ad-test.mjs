// The daily card while its rewarded ad is pending: the real menus, pad, ad and money rules on the
// stand-in DOM, with a platform SDK that answers when told to. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Game } from '../src/game/game.js';
import { Meta, STREAK, WEEK, dayKey } from '../src/game/meta.js';
import { Sdk } from '../src/core/sdk.js';
import { Input } from '../src/core/input.js';
import { Menus } from '../src/ui/menus.js';
import { formatMoney } from '../src/core/util.js';
import { El, makeDocument } from './mini-dom.mjs';

const saved = new Map(), pad = { connected: true, axes: [0, 0, 0, 0], buttons: [] };
const RealDate = Date, HOUR = 3.6e6;
const settle = () => new Promise((r) => setImmediate(r));
let now = new RealDate(2026, 11, 22, 23, 50).getTime(); // ten minutes to midnight

class FakeDate extends RealDate {
  constructor(...a) { super(...(a.length ? a : [now])); }
  static now() { return now; }
}

// A returning player on day 2: a bonus, and rent from the hours away.
function open({ claimed = false, answer } = {}) {
  now = new RealDate(2026, 11, 22, 23, 50).getTime();
  globalThis.window = new EventTarget();
  globalThis.document = makeDocument();
  const ad = { requests: 0 }, sdk = new Sdk();
  sdk._wantGameplay = () => {};
  sdk.sdk = { ad: { requestAd(type, cb) {
    assert.equal(type, 'rewarded');
    ad.requests++;
    ad.cb = cb;
    return answer?.();
  } } };
  const g = Object.assign(Object.create(Game.prototype), {
    sdk, jobs: { money: 0, earned: 0, stats: {}, finds: [], plots: [], findPlace: () => null, payMultiplier: () => 1 }, ownedPaints: ['yellow'], paint: 'yellow',
    applyPaint(id) { this.paint = id; }, hud: { toast() {}, refreshMeta() {} }, save: { mark() {} },
    audio: { play() {}, applyVolumes() {}, resume() {}, setWorldPaused() {} },
  });
  g.meta = new Meta(g);
  g.meta.portfolio = 10000;
  g.meta.houses = 1;
  g.meta.daily = { last: dayKey(), streak: 2, claimed };
  g.meta.rent = { bank: 1000, last: now, paid: 0 };
  g.meta.pendingRent = true;
  g.meta.away = { rent: 1000, hours: 5 };
  g.meta.today = dayKey();
  g.meta.makeJobs(dayKey());
  g.input = new Input(new El('canvas'));
  g.menus = new Menus(g);
  g.menus.box.view = 360;
  g.menus.openDaily(true);
  const find = (id) => g.menus.box.querySelector('#' + id);
  return { g, ad, find, menus: g.menus, M: g.meta };
}

// every way out of the card, or to the money without the ad
function pressAll({ g, menus, find }) {
  const frame = () => { g.input.update(-1); g.handleMenuInput(); g.input.endFrame(); };
  for (const id of ['d-claim', 'd-close', 'd-medals', 'd-double', 'd-swap']) find(id).click();
  menus.dismissButton.click();
  menus.wrap.dispatchEvent(new Event('click')); // the backdrop
  window.dispatchEvent(Object.assign(new Event('keydown'), { code: 'Escape' }));
  frame();
  window.dispatchEvent(Object.assign(new Event('keyup'), { code: 'Escape' }));
  for (const button of [1, 9, 0]) { // B, Start, A; the first press after another device only shows the ring
    for (let i = 0; i < 2; i++) {
      pad.buttons[button] = { pressed: true, value: 1 };
      frame();
      pad.buttons[button] = undefined;
      frame();
    }
  }
}

try {
  for (const [name, value] of Object.entries({ window: null, document: null, navigator: { getGamepads: () => [pad] }, Date: FakeDate })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  }
  const BONUS = STREAK[1], RENT = 1000, SHOWN = BONUS + RENT; // five hours at 2% of $10,000

  for (const [id, stat, targets, other, replacement, tiers] of [
    ['dig', 'dug', [10, 15, 20], 'haul', 'hauled', [6, 10, 14]],
    ['haul', 'hauled', [6, 10, 14], 'dig', 'dug', [10, 15, 20]],
  ]) for (const [i, target] of targets.entries()) {
    const { g, M, menus, find } = open();
    const first = M.jobs.list[0] = { id, target, base: 0, done: false };
    menus.openDaily(true);
    g.jobs.stats[stat] = 0.01;
    find('d-swap').click();
    assert.equal(M.jobs.list[0], first);
    g.jobs.stats[stat] = 0;
    g.jobs.stats[replacement] = 27;
    const button = find('d-swap');
    if (i === 0) {
      menus.nav.focus(button);
      menus.nav.press();
    } else button.click();
    assert.ok(!find('d-swap'));
    const restored = g.meta = new Meta(g);
    restored.restore(JSON.parse(JSON.stringify(M.serialize())));
    restored.checkDay();
    const job = restored.jobs.list[0];
    assert.deepEqual(job, { id: other, target: tiers[i], base: 27, done: false });
    assert.equal(restored.jobInfo(job).reward, M.jobInfo(first).reward);
    assert.equal(restored.earthworksOffer(), null);
    const total = restored.jobs.list.reduce((sum, j) => sum + restored.jobInfo(j).reward, restored.allBonus() + WEEK[0].cash); // three jobs: the first weekly step
    for (const key of ['dug', 'hauled', 'poured', 'lifted', 'perfect', 'built']) g.jobs.stats[key] = 100;
    g.jobs.earned = 50000;
    restored.checkJobs();
    restored.checkJobs();
    assert.equal(g.jobs.money, total);
    now += HOUR;
    restored.checkDay();
    assert.ok(restored.earthworksOffer());
  }

  // ---------- watched to the end: the shown amount, once ----------
  // newDay: midnight passes during the ad, and the game notices before the ad is over
  for (const claimed of [false, true]) for (const newDay of [false, true]) {
    const card = open({ claimed }), { g, ad, find, menus, M } = card, shown = claimed ? RENT : SHOWN;
    assert.ok(find('d-claim').textContent.includes(formatMoney(shown)));
    assert.ok(find('d-double').textContent.includes(formatMoney(shown * 2)));
    find('d-double').click();
    pressAll(card);
    assert.deepEqual([menus.open, g.jobs.money, ad.requests, M.canClaimDaily()], ['daily', 0, 1, !claimed], 'nothing happens before adStarted');
    assert.ok(['d-claim', 'd-close', 'd-medals', 'd-double', 'd-swap'].every((id) => find(id).disabled) && menus.dismissButton.disabled);
    ad.cb.adStarted();
    assert.equal(g.adPaused, true);
    now += HOUR / 2; // $100 more rent, and past midnight
    if (newDay) assert.equal(M.checkDay(), true);
    ad.cb.adFinished();
    ad.cb.adFinished();
    ad.cb.adError();
    await settle();
    const what = `claimed ${claimed}, new day ${newDay}`;
    assert.deepEqual([menus.open, g.jobs.money, M.rent.paid], [null, shown * 2, RENT * 2], what);
    assert.equal(menus.dismissButton.disabled, false);
    assert.equal(Math.round(M.rent.bank), 100, 'the rent that came in meanwhile stays in the box');
    assert.equal(g.ownedPaints.includes('copper'), !claimed, 'the paint of the shown day');
    // the new day pays its own bonus, once, and nothing of the old one again
    M.checkDay();
    assert.deepEqual([M.daily.streak, M.dailyBonus()], [3, STREAK[2]], what);
    assert.equal(M.claimDaily(), STREAK[2]);
    assert.equal(M.claimDaily(), 0);
  }

  // ---------- no reward: nothing credited, and the normal Collect still pays once ----------
  const refused = {
    'an error before the ad starts': { end: ({ ad }) => ad.cb.adError() },
    'an error during the ad': { end: ({ ad }) => { ad.cb.adStarted(); ad.cb.adError(); } },
    'a rejected request': { answer: () => Promise.reject(new Error('unfilled')) },
    'a request that throws': { answer: () => { throw new Error('disabled'); } },
    'an ad call that rejects': { before: ({ g }) => { g.showRewardedAd = () => Promise.reject(new Error('lost')); } },
    'an unavailable ad': { before: ({ g }) => { g.sdk.sdk = null; } },
  };
  for (const [what, { answer, before, end }] of Object.entries(refused)) {
    const card = open({ answer }), { g, find, menus, M } = card;
    before?.(card);
    find('d-double').click();
    if (end) pressAll(card);
    end?.(card);
    await settle();
    assert.deepEqual([menus.open, g.jobs.money, M.canClaimDaily()], ['daily', 0, true], what);
    assert.deepEqual([find('d-double').disabled, find('d-double').textContent], [true, 'No ad available right now'], what);
    assert.ok(['d-claim', 'd-close', 'd-medals'].every((id) => !find(id).disabled) && !menus.dismissButton.disabled, what);
    const collect = find('d-claim');
    collect.click();
    assert.deepEqual([menus.open, g.jobs.money, M.canClaimDaily()], [null, SHOWN, false], what);
    collect.click(); // again while the card fades out
    assert.equal(g.jobs.money, SHOWN, what);
  }

  // ---------- and the other ways out work again as well ----------
  for (const [id, next] of [['d-close', null], ['d-medals', 'medals']]) {
    const { g, ad, find, menus } = open();
    find('d-double').click();
    ad.cb.adError();
    await settle();
    find(id).click();
    assert.deepEqual([menus.open, g.jobs.money], [next, 0]);
  }
} finally {
  for (const [name, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete globalThis[name];
  }
}
