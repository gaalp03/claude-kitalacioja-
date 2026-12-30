// The weekly goal on fixed dates: whole weeks over both clock changes, a month's and a year's end, with
// reloads between a job and its reward, a clock set back, swapped jobs, older saves, card and strip.
// Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Game } from '../src/game/game.js';
import { Meta, WEEK, dayKey, weekStart } from '../src/game/meta.js';
import { Input } from '../src/core/input.js';
import { Menus, PAINTS, tomorrowItems } from '../src/ui/menus.js';
import { formatMoney } from '../src/core/util.js';
import { El, makeDocument } from './mini-dom.mjs';

const RealDate = Date, saved = new Map(), zone = process.env.TZ;
let now = 0;
class FakeDate extends RealDate {
  constructor(...a) { super(...(a.length ? a : [now])); }
  static now() { return now; }
}
const at = (y, m, d, h = 12, min = 0, s = 0) => { now = new RealDate(y, m - 1, d, h, min, s).getTime(); };
const MULT = 1.25;
const CASH = WEEK.map((s) => s.cash * MULT), WEEKLY = PAINTS.filter((p) => p.weekly).map((p) => p.id);
const copy = (x) => JSON.parse(JSON.stringify(x));

// A player with the real Meta. Ranks and medals pay on their own, so they are kept out of the sums.
function player(save) {
  globalThis.window = new EventTarget();
  globalThis.document = makeDocument();
  const g = Object.assign(Object.create(Game.prototype), {
    sdk: { active: false, happy: 0, happytime() { this.happy++; }, gameplayStart() {}, gameplayStop() {} },
    jobs: { money: 0, earned: 0, cycle: 0, stats: {}, finds: [], plots: [], findPlace: () => null, payMultiplier: () => MULT },
    ownedPaints: ['yellow'], paint: 'yellow', painted: [], upgrades: {}, vehicles: [], applyPaint(id) { this.paint = id; this.painted.push(id); },
    save: { mark() {} }, audio: { play() {}, applyVolumes() {}, setWorldPaused() {} },
  });
  const p = { g, M: null, queue: [], said: [] };
  g.hud = { toast: (text, sub, type, time, note) => p.said.push(`${text} | ${sub}${note ? ' · ' + note : ''}`), refreshMeta() {}, coinBurst() {}, reward: (kind, show) => p.queue.push([kind, show]) };
  const load = (s) => {
    p.M = g.meta = new Meta(g);
    p.M.restore(s);
    p.M.start(false);
    p.M.rankShown = 1e6;
    p.M.medalWait = 1e9;
  };
  p.reload = () => {
    p.queue.length = 0; // messages that were still waiting are gone, the money is not
    const { money, earned, stats } = copy(g.jobs), { paint, ownedPaints } = copy({ paint: g.paint, ownedPaints: g.ownedPaints });
    Object.assign(g.jobs, { money, earned, stats });
    Object.assign(g, { paint, ownedPaints });
    load(copy(p.M.serialize()));
  };
  p.tick = () => { p.M.tick = 0; p.M.update(1); };
  p.tell = () => { for (const [, show] of p.queue.splice(0)) show(); return p.said.splice(0); };
  // works off job i of today, without the game noticing yet; returns what the job pays
  p.work = (i) => {
    const j = p.M.jobs.list[i], stat = { haul: 'hauled', dig: 'dug', timed: 'timed', smooth: 'smoothHauls', pour: 'poured', lift: 'lifted', perfect: 'perfect', build: 'built' }[j.id];
    if (stat) g.jobs.stats[stat] = j.base + j.target; else g.jobs.earned = j.base + j.target;
    return p.M.jobInfo(j).reward;
  };
  p.state = () => copy({ money: g.jobs.money, week: p.M.week, jobs: p.M.jobs, paints: g.ownedPaints, paint: g.paint });
  p.html = (open) => {
    g.input ??= new Input(new El('canvas'));
    if (!g.menus) {
      g.menus = new Menus(g);
      const { show } = g.menus;
      g.menus.show = function (name, html) { p.page = html; show.call(this, name, html); };
    }
    open(g.menus);
    return p.page;
  };
  load(save);
  return p;
}
const strip = (p) => tomorrowItems(p.M).map(([, text]) => text).find((s) => s.startsWith('Weekly goal')) || null;
const named = (i, prize) => `Weekly goal: ${WEEK[i].need} jobs <b>${prize || formatMoney(CASH[i])}</b>`;

try {
  for (const [name, value] of Object.entries({ window: null, document: null, navigator: { getGamepads: () => [] }, Date: FakeDate })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  }
  assert.equal(WEEKLY.length, 4);
  assert.equal(new Set(PAINTS.map((p) => p.color)).size, PAINTS.length);

  // ---------- Mondays, also where a clock change skips midnight itself ----------
  for (const tz of ['Europe/Berlin', 'America/New_York', 'Africa/Cairo', 'America/Santiago', 'Pacific/Auckland', 'UTC']) {
    process.env.TZ = tz;
    let monday = '2025-12-29'; // a Monday
    for (let i = 0; i < 800; i++) {
      const day = dayKey(new RealDate(2025, 11, 29 + i, 12));
      if (i % 7 === 0) monday = day;
      assert.equal(weekStart(day), monday, `${tz} ${day}`);
    }
  }

  // ---------- three weeks three times, by one player ----------
  process.env.TZ = 'Europe/Berlin';
  const offset = (y, m, d) => new RealDate(y, m - 1, d, 12).getTimezoneOffset();
  assert.ok(offset(2026, 10, 24) !== offset(2026, 10, 25) && offset(2027, 3, 27) !== offset(2027, 3, 28), 'both clock changes are in it');
  at(2026, 10, 19, 9);
  const p = player(null);
  let weeks = 0, reloads = 0;
  for (const [y, m, d] of [[2026, 10, 19], [2026, 12, 14], [2027, 3, 15]]) {
    // jobs finished per day: all of them, a week that ends unfinished, and one that is full on Sunday only
    for (const [w, plan] of [[3, 3, 3, 3, 3, 3, 3], [1, 0, 3, 0, 2, 0, 1], [2, 0, 2, 2, 0, 1, 3]].entries()) {
      let done = 0, paid = 0;
      const owned = [...p.g.ownedPaints], prize = WEEKLY.find((id) => !owned.includes(id)) || null;
      const title = prize && PAINTS.find((x) => x.id === prize).title;
      for (const [i, n] of plan.entries()) {
        const label = `${y}-${m}-${d} week ${w + 1} day ${i + 1}`;
        at(y, m, d + w * 7 + i, 9);
        if (i % 2) p.reload(); // or the game was left running overnight
        p.tick();
        p.tell(); // "A new day!"
        assert.deepEqual([p.M.week.done, p.M.week.paid], [done, paid], label);
        assert.equal(p.M.weekInfo().days, 7 - i, label);
        for (let k = 0; k < n; k++) {
          const before = p.g.jobs.money, pay = p.work(k) + (k === 2 ? 3000 * MULT : 0);
          const how = reloads++ % 4;
          if (how === 1) p.reload(); // between the job and its reward
          if (how === 3 && k === n - 1) { // in the last second of the day, seen on the next one
            at(y, m, d + w * 7 + i, 23, 59, 59);
            p.reload();
          }
          p.tick();
          done++;
          let step = 0, news = [];
          if (paid < 3 && done >= WEEK[paid].need) {
            step = paid === 2 && prize ? 0 : CASH[paid];
            news = [paid === 2 && prize ? `${title} unlocked! | Your weekly goal prize — find it in Upgrades` : `+${formatMoney(step)} | Weekly goal: ${WEEK[paid].need} daily jobs done`];
            paid++;
          }
          assert.equal(p.g.jobs.money - before, pay + step, `${label} job ${k + 1}`);
          assert.deepEqual([p.M.week.done, p.M.week.paid], [done, paid], label);
          assert.deepEqual(p.g.ownedPaints, paid === 3 && prize ? [...owned, prize] : owned, label);
          assert.ok(p.queue.every(([kind]) => kind === 'toast') && !p.said.length, 'told through the queue');
          assert.deepEqual(p.tell().filter((s) => /goal:|goal prize/.test(s)), news, label);
          // nothing comes twice: more ticks, a reload, and a clock set back by days, weeks and months
          const state = p.state();
          for (const back of [0, 1, 3, 8, 45]) {
            const was = now;
            at(y, m, d + w * 7 + i - back, 13);
            p.tick();
            if (back !== 3) p.reload();
            p.tick();
            assert.deepEqual(p.state(), state, `${label}, ${back} days back`);
            if (back) assert.equal(strip(p), null, 'no new jobs on the next day');
            now = was;
            p.tick();
            assert.deepEqual(p.state(), state, `${label}, and forward again`);
          }
          assert.deepEqual(p.tell().filter((s) => /goal:|goal prize/.test(s)), []);
        }
        // what the strip says in the evening
        const left = i < 6 ? done : 0, next = i < 6 ? paid : 0, coming = WEEKLY.find((id) => !p.g.ownedPaints.includes(id));
        const reach = next < 3 && left + 3 >= WEEK[next].need;
        assert.equal(strip(p), reach ? named(next, next === 2 && coming && PAINTS.find((x) => x.id === coming).title) : null, label);
      }
      assert.equal(paid, w === 1 ? 2 : 3);
      if (paid === 3) weeks++;
    }
  }
  assert.equal(weeks, 6);
  assert.deepEqual(p.g.ownedPaints, ['yellow', ...WEEKLY], 'in order, and all of them stay');
  assert.deepEqual(p.g.painted, [WEEKLY[0]], 'only a fleet in the factory colour is painted at once');
  assert.equal(p.g.sdk.happy, 4);
  assert.deepEqual(p.M.weekSteps().map((s) => [s.need, s.cash, s.paint, s.got]), WEEK.map((s, i) => [s.need, CASH[i], null, true]));

  // ---------- the last second of a Sunday still belongs to its week ----------
  {
    at(2027, 1, 3, 9);
    const q = player({ w: { start: '2026-12-28', done: 9, paid: 2 } });
    q.work(0);
    at(2027, 1, 4, 0, 0, 1);
    q.reload();
    assert.deepEqual(q.g.ownedPaints, ['yellow', WEEKLY[0]]);
    assert.deepEqual(q.M.week, { start: '2027-01-04', done: 0, paid: 0 });
    assert.equal(q.M.jobs.day, '2027-01-04');
  }

  // ---------- a job finished while the clock is set back counts once, for the week it was drawn in ----------
  {
    at(2026, 12, 21, 9);
    const q = player(null);
    at(2026, 12, 17, 9);
    q.reload();
    q.work(0);
    q.tick();
    assert.deepEqual(q.M.week, { start: '2026-12-21', done: 1, paid: 0 });
    at(2026, 12, 21, 10);
    q.reload();
    q.tick();
    assert.deepEqual(q.M.week, { start: '2026-12-21', done: 1, paid: 0 });
  }

  // ---------- a swapped job counts once ----------
  {
    at(2026, 12, 22, 9);
    const q = player(null), old = copy(q.M.jobs.list[0]);
    assert.equal(q.M.swapEarthworks(q.M.jobs.list[0]), true);
    assert.notEqual(q.M.jobs.list[0].id, old.id);
    q.work(0);
    q.tick();
    assert.equal(q.M.week.done, 1);
    Object.assign(q.g.jobs.stats, { hauled: 500, dug: 500, timed: 500 }); // the one that was given back
    q.reload();
    q.tick();
    assert.equal(q.M.week.done, 1);
  }

  // ---------- a finished job names the count of its week; steps keep their own message ----------
  {
    const jobSays = (said) => said.filter((s) => /Daily job done/.test(s)).map((s) => s.split(' · ')[1] || null);
    at(2026, 12, 21, 9); // a Monday
    const q = player(null);
    const seen = [];
    // two jobs in one second, then one by one over the days, the messages told late
    q.work(0); q.work(1);
    q.tick();
    q.work(2);
    q.tick();
    seen.push(...jobSays(q.tell()));
    assert.deepEqual(seen, ['Weekly goal 1 / 10', 'Weekly goal 2 / 10', null], 'the third job is the first step');
    let n = 3;
    for (let day = 1; day <= 5; day++) {
      at(2026, 12, 21 + day, 9);
      q.tick(); q.tell();
      for (let k = 0; k < 3 && n < 12; k++, n++) {
        q.work(k);
        q.tick();
        const said = jobSays(q.tell());
        const want = [6, 10].includes(n + 1) || n + 1 > 10 ? null : 'Weekly goal ' + (n + 1) + ' / 10';
        assert.deepEqual(said, [want], 'job ' + (n + 1));
      }
    }
    assert.equal(q.M.week.done, 12);
    // a message that waits keeps the count of its own job
    at(2026, 12, 28, 9);
    const r = player(null);
    r.work(0); r.tick();
    r.work(1); r.tick();
    at(2026, 12, 29, 9);
    r.tick(); // the queue is still full
    assert.equal(r.queue.length > 0, true);
    assert.deepEqual(jobSays(r.tell()), ['Weekly goal 1 / 10', 'Weekly goal 2 / 10']);
    // across a Monday: the week starts again at one
    at(2027, 1, 3, 9);
    const s = player({ w: { start: '2026-12-28', done: 4, paid: 1 } });
    s.work(0); s.tick();
    assert.deepEqual(jobSays(s.tell()), ['Weekly goal 5 / 10']);
    at(2027, 1, 4, 9);
    s.tick(); s.tell();
    s.work(0); s.tick();
    assert.deepEqual(jobSays(s.tell()), ['Weekly goal 1 / 10']);
    // the result card names the week and the next prize; a completed week adds nothing
    s.g.jobs.plot = { id: 1, def: { name: 'Cottage' } };
    s.g.menus ??= null;
    s.html((m) => { m.houseCard = () => ''; s.cardHtml = m.resultMeta(); });
    assert.match(s.cardHtml, /Weekly goal: 3 jobs <b>[^<]+<\/b> · 1 \/ 3</);
    s.M.week = { start: '2027-01-04', done: 10, paid: 3, prize: WEEKLY[0] };
    s.g.ownedPaints.push(WEEKLY[0]);
    assert.equal(s.M.weekAhead(), null);
    assert.equal(s.M.weekNote(11), '');
    s.html((m) => { s.cardHtml = m.resultMeta(); });
    assert.ok(!/Weekly goal/.test(s.cardHtml), 'a completed week adds nothing');
  }

  // ---------- an older save: jobs of today that are already done were paid before there was a week ----------
  {
    at(2026, 12, 23, 9);
    const q = player(null);
    for (const i of [0, 1]) q.work(i);
    q.tick();
    const old = copy(q.M.serialize()), money = q.g.jobs.money;
    delete old.w;
    q.M.serialize = () => old;
    q.reload();
    q.tick();
    assert.deepEqual([q.M.week, q.g.jobs.money], [{ start: '2026-12-21', done: 0, paid: 0 }, money]);
    q.work(2);
    q.tick();
    assert.equal(q.M.week.done, 1);
  }

  // ---------- the card and the shop ----------
  {
    at(2026, 12, 23, 9);
    const q = player({ w: { start: '2026-12-21', done: 4, paid: 1 } });
    const card = q.html((m) => m.openDaily(true));
    assert.match(card, /Weekly goal <b class="wk-n">4 \/ 10<\/b>.*5 days left/);
    assert.deepEqual([...card.matchAll(/class="wk-st( got| next)?"/g)].map((x) => x[1]), [' got', ' next', undefined]);
    assert.ok(card.includes(formatMoney(CASH[0])) && card.includes(formatMoney(CASH[1])) && card.includes('Ruby Red'));
    const order = ['id="d-claim"', 'class="tm"', 'class="wk"', 'class="dj"'].map((s) => card.indexOf(s));
    assert.ok(order.every((x, i) => x > (order[i - 1] ?? 0)), 'Collect first, the week above the daily jobs');
    const shop = q.html((m) => m.openShop());
    assert.equal(shop.split('Finish 10 daily jobs in one week to unlock').length, 2, 'only the paint that is next');
    assert.match(shop, /Comes after Ruby Red/);
    for (const id of WEEKLY) assert.equal(Game.prototype.buyPaint.call(q.g, id), false, 'not for sale');
    at(2026, 12, 27, 9);
    q.reload();
    q.M.week = { start: '2026-12-21', done: 21, paid: 3, prize: WEEKLY[0] };
    q.g.ownedPaints.push(WEEKLY[0]);
    const full = q.html((m) => m.openDaily());
    assert.match(full, /10 \/ 10<\/b>.*last day/);
    assert.match(full, /A new goal starts on Monday/);
    assert.ok(full.includes('Ruby Red') && !full.includes('Lagoon Teal'), 'shows the paint that this week gave');
  }
} finally {
  if (zone === undefined) delete process.env.TZ; else process.env.TZ = zone;
  for (const [name, d] of saved) if (d) Object.defineProperty(globalThis, name, d); else delete globalThis[name];
}
