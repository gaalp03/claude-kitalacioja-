// The login streak on fixed dates: the rain day, a clock set back, reloads, and what the daily card says.
// Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Game } from '../src/game/game.js';
import { Meta, STREAK, RAIN_DAYS, dayKey } from '../src/game/meta.js';
import { Input } from '../src/core/input.js';
import { Menus, tomorrowItems } from '../src/ui/menus.js';
import { formatMoney } from '../src/core/util.js';
import { El, makeDocument } from './mini-dom.mjs';

const saved = new Map(), RealDate = Date;
let now = 0;
class FakeDate extends RealDate {
  constructor(...a) { super(...(a.length ? a : [now])); }
  static now() { return now; }
}
const date = (d, h = 12) => { now = new RealDate(2026, 11, d, h).getTime(); };

// A player whose last visit was on December 10th, on day 6 of the streak.
function player(d = {}) {
  date(10);
  globalThis.window = new EventTarget();
  globalThis.document = makeDocument();
  const g = Object.assign(Object.create(Game.prototype), {
    sdk: { active: false, gameplayStart() {}, gameplayStop() {} }, jobs: { money: 0, earned: 0, stats: {}, finds: [], plots: [], findPlace: () => null, payMultiplier: () => 1 },
    ownedPaints: ['yellow', 'copper'], paint: 'copper', applyPaint(id) { this.paint = id; },
    hud: { toast() {}, refreshMeta() {}, coinBurst() {} }, save: { mark() {} }, audio: { play() {}, applyVolumes() {}, setWorldPaused() {} },
  });
  const p = { g, M: null };
  // the page is closed and opened again, on that day of December
  p.visit = (day, h) => {
    const s = p.M ? JSON.parse(JSON.stringify(p.M.serialize())) : { d: { last: dayKey(), streak: 6, claimed: true, ...d }, r: { b: 0, l: now, p: 0 } };
    date(day, h);
    p.M = g.meta = new Meta(g);
    p.M.restore(s);
    p.M.start(false);
    return p.M;
  };
  p.state = () => [p.M.daily.streak, p.M.canClaimDaily(), p.M.daily.rain || 0];
  p.card = (welcome = true) => {
    g.input ??= new Input(new El('canvas'));
    if (!g.menus) {
      g.menus = new Menus(g);
      const show = g.menus.show;
      g.menus.show = function (name, html) { p.html = html; show.call(this, name, html); };
    }
    g.menus.openDaily(welcome);
    return p.html;
  };
  return p;
}

try {
  for (const [name, value] of Object.entries({ window: null, document: null, navigator: { getGamepads: () => [] }, Date: FakeDate })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  }

  // ---------- gaps of 1, 2 and 3 days; the save is an older one without a rain day ----------
  for (const [day, streak, rain, pay] of [[11, 7, 0, STREAK[6]], [12, 7, RAIN_DAYS, STREAK[6]], [13, 1, 0, STREAK[0]], [20, 1, 0, STREAK[0]]]) {
    const p = player();
    p.visit(day);
    assert.deepEqual(p.state(), [streak, true, rain], `back on the ${day}th`);
    assert.equal(p.M.claimDaily(), pay);
    assert.equal(p.M.claimDaily(), 0);
    p.visit(day, 20);
    assert.deepEqual([p.M.canClaimDaily(), p.M.claimDaily(), p.g.jobs.money], [false, 0, pay], 'once a day, also after a reload');
    assert.equal(p.g.ownedPaints.includes('gold'), streak === 7, 'day 7 brings Streak Gold, over the missed day as well');
  }

  // ---------- used up, and back after seven claimed days ----------
  {
    const p = player();
    p.visit(12).claimDaily();
    p.visit(14); // a second miss
    assert.deepEqual(p.state(), [1, true, RAIN_DAYS - 1], 'the second miss within the seven days resets');
  }
  for (const claims of [RAIN_DAYS - 1, RAIN_DAYS]) {
    const p = player();
    for (let i = 0; i < claims; i++) assert.ok(p.visit(12 + i).claimDaily() > 0);
    assert.equal(p.M.daily.rain, RAIN_DAYS - claims);
    p.visit(12 + claims + 1);
    assert.deepEqual(p.state(), claims < RAIN_DAYS ? [1, true, 1] : [7 + claims, true, RAIN_DAYS], `a miss after ${claims} claimed days`);
  }

  // ---------- a reload between the miss and the claim ----------
  {
    const p = player();
    for (const h of [8, 9, 23]) {
      p.visit(12, h);
      assert.deepEqual([...p.state(), p.M.daily.saved], [7, true, RAIN_DAYS, true], 'the rain day is used once');
      assert.match(p.card(), /<b>rain day<\/b> saved your streak: it goes on with <b>day 7<\/b>/);
    }
    assert.match(p.card(), new RegExp(`Rain day used:.*0 / ${RAIN_DAYS}`));
    p.g.menus.box.querySelector('#d-claim').click();
    assert.equal(p.g.jobs.money, STREAK[6]);
    assert.doesNotMatch(p.card(false), /saved your streak/);
    assert.match(p.card(false), new RegExp(`Rain day used:.*1 / ${RAIN_DAYS}`));
  }

  // ---------- unclaimed bonuses and paints carry over ----------
  for (const [day, streak, kept] of [[12, 8, STREAK[6]], [13, 1, STREAK[6]]]) {
    const p = player({ streak: 7, claimed: false });
    p.visit(day);
    p.visit(day);
    assert.deepEqual([p.M.daily.streak, p.M.dailyBonus()], [streak, kept + p.M.streakReward(streak)]);
    p.M.claimDaily();
    assert.ok(p.g.ownedPaints.includes('gold'));
    assert.equal(p.M.claimDaily(), 0);
  }

  // ---------- the clock goes back a day and forward again ----------
  {
    const p = player();
    assert.equal(p.visit(11).claimDaily(), STREAK[6]);
    const jobs = JSON.stringify(p.M.jobs);
    p.visit(10);
    assert.deepEqual([...p.state(), p.M.claimDaily(), p.M.wantsWelcome()], [7, false, 0, 0, false], 'keeps the streak, pays nothing');
    assert.equal(JSON.stringify(p.M.jobs), jobs, 'and draws no second set of jobs');
    assert.deepEqual([p.M.tomorrow().bonus, p.M.tomorrow().jobs, tomorrowItems(p.M).length], [0, 0, 0], 'tomorrow is the day already paid');
    assert.equal(p.M.msToNewJobs(), 36 * 3.6e6);
    const html = p.card(false);
    assert.doesNotMatch(html, /bonus is ready|class="tm"|sk now/);
    assert.match(html, /Rain day ready/);
    // with the game left running
    date(11, 0);
    assert.equal(p.M.checkDay(), false, 'no "A new day!" for a day that was paid');
    assert.deepEqual([...p.state(), p.M.claimDaily()], [7, false, 0, 0]);
    assert.equal(JSON.stringify(p.M.jobs), jobs);
    const next = p.M.tomorrow();
    date(12, 0);
    assert.equal(p.M.checkDay(), true);
    assert.deepEqual([p.M.daily.streak, p.M.claimDaily()], [next.day, next.bonus]);
    assert.equal(p.g.jobs.money, 2 * STREAK[6], 'two calendar days, two bonuses');
  }
  { // the bonus of the later date was still in the calendar: it waits for that date
    const p = player();
    p.visit(11);
    p.visit(10);
    assert.deepEqual([...p.state(), p.M.claimDaily()], [7, false, 0, 0]);
    assert.doesNotMatch(p.card(), /bonus is ready|d-claim/);
    assert.deepEqual([p.M.tomorrow().day, p.M.tomorrow().bonus, p.M.tomorrow().jobs], [7, STREAK[6], 0]);
    p.visit(11);
    assert.deepEqual([p.M.claimDaily(), p.M.claimDaily()], [STREAK[6], 0]);
  }
  { // the clock changes while the welcome card or its rewarded ad is open
    const p = player();
    const offer = p.visit(12).dailyOffer();
    date(11);
    assert.equal(p.M.claimDaily(2, offer), 0);
    assert.equal(p.M.daily.rain, RAIN_DAYS);
    date(12);
    assert.equal(p.M.claimDaily(1, offer), STREAK[6]);
    p.visit(13);
    assert.equal(p.M.claimDaily(1, offer), 0);
    assert.equal(p.M.claimDaily(), STREAK[6]);
  }
  { // set back by several days: the streak waits as long as it takes
    const p = player();
    for (const day of [7, 8, 9, 10]) assert.deepEqual([...(p.visit(day), p.state())], [6, false, 0]);
    p.visit(11);
    assert.deepEqual(p.state(), [7, true, 0]);
    assert.ok(p.card().includes(formatMoney(STREAK[6])));
  }
} finally {
  for (const [name, d] of saved) if (d) Object.defineProperty(globalThis, name, d); else delete globalThis[name];
}
