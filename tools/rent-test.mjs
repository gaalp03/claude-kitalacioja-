// Rent while playing: it stays in the box until it is worth a message, goes along with a house, and is
// never told as "earned while you were away". The real money rules, save and daily card on a stand-in DOM
// with a clock of its own, in steps of a second. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { setMaxListeners } from 'node:events';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Meta, dayKey } from '../src/game/meta.js';
import { ACHIEVEMENTS } from '../src/game/achievements.js';
import { SaveSystem } from '../src/core/save.js';
import { Menus } from '../src/ui/menus.js';
import { Hud } from '../src/ui/hud.js';
import { Input } from '../src/core/input.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { El, makeDocument } from './mini-dom.mjs';

setMaxListeners(0); // several games on one page
const saved = new Map(), RealDate = Date, MIN = 60_000, HOUR = 60 * MIN;
let now = 0, timers = [], reloads = 0;
class FakeDate extends RealDate {
  constructor(...a) { super(...(a.length ? a : [now])); }
  static now() { return now; }
}
const at = (day, h = 12, m = 0) => { now = new RealDate(2026, 11, day, h, m).getTime(); };

// What Game.boot() does with a save, from reading it to the greeting. A page that is gone runs no timers.
function open(disk) {
  timers = [];
  const terrain = new Terrain();
  terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const said = [], bursts = [], sounds = [];
  const g = Object.assign(Object.create(Game.prototype), {
    said, bursts, sounds, scene: new Scene(), world: { terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, burst() {}, clearConfetti() {} }, rig: { shake: 0, mode: 'orbit', snap() {} },
    audio: { settings: {}, play: (id) => sounds.push(id), applyVolumes() {}, setWorldPaused() {}, resume() {} },
    sdk: {
      active: false, username: () => null, happytime() {}, gameplayStart() {}, gameplayStop() {},
      getItem: () => disk.save ?? null, setItem(k, v) { disk.save = v; return true; }, removeItem() { delete disk.save; },
    },
    resetFps() {}, applyPaint() {}, look: { title: 'Green Valley' }, settings: { master: 0.8, lang: 'en' }, upgrades: {}, paint: 'yellow', ownedPaints: ['yellow'],
    paused: false, vehicles: [], active: null, truck: { load: () => 0, capacity: 5 }, player: { pos: { x: 0, z: 0 }, setPosition() {} },
    tutorial: { serialize: () => ({ d: [] }), restore() {} },
  });
  g.save = new SaveSystem(g);
  const data = g.save.load();
  g.jobs = new Jobs(g);
  g.meta = new Meta(g);
  if (data) assert.deepEqual(g.restore(data), []);
  if (!data || g.jobs.plots.every((p) => p.state === 'locked')) g.jobs.start();
  g.meta.start(!data);
  g.input = new Input(new El('canvas'));
  g.menus = new Menus(g);
  const { show } = Menus.prototype;
  g.menus.show = function (name, html) { g.html = html; show.call(this, name, html); };
  const bannerEl = new El('div');
  bannerEl.innerHTML = '<div class="b-title"></div><div class="b-text"></div>';
  bannerEl.querySelector('.b-title').animate = () => null;
  g.hud = Object.assign(Object.create(Hud.prototype), {
    game: g, root: new El('div'), bannerEl, bannerTimer: 0, news: [], newsWait: 0, cardUp: null,
    toast: (text, why) => said.push([text, why]), coinBurst: (n) => bursts.push(n), floatMoney() {}, hint() {},
    rankEl: { n: new El('b'), t: new El('span'), box: new El('div'), fg: new El('i') }, rentEl: new El('div'), dailyBtn: new El('button'),
  });
  if (data) g.greet();
  return g;
}
// seconds of play, in the order of Game.frame()
function run(g, s, each) {
  for (let i = 0; i < s; i++) {
    now += 1000;
    for (const x of timers.filter((x) => x.at <= now)) { timers.splice(timers.indexOf(x), 1); if (!x.off) x.run(); }
    if (!g.paused) { g.meta.update(1); g.save.update(1); }
    g.hud.updateNews(1);
    g.hud.refreshMeta();
    each?.();
  }
}
const dot = (g) => g.hud.dailyBtn.classList.contains('has');
const collect = (g) => { g.menus.box.querySelector('#d-claim').click(); };

// A company that has collected today's bonus, with nothing in the box.
function company({ houses = 1, portfolio = houses * 9000, cycle = 0, bank = 0 } = {}) {
  at(10);
  const disk = {}, g = open(disk), M = g.meta;
  Object.assign(M, { daily: { last: dayKey(), streak: 2, claimed: true }, portfolio, houses, sessions: 3, stepsKnown: true, rankShown: 99 });
  M.rent = { bank, last: now, paid: 0 };
  M.ach = ACHIEVEMENTS.flatMap((a) => [a.id, a.id + '-2', a.id + '-3']);
  M.jobs.list.forEach((j) => { j.done = true; });
  M.jobs.all = true;
  g.jobs.cycle = cycle;
  g.jobs.money = 4000;
  return { disk, g };
}
const near = (a, b, what) => assert.ok(Math.abs(a - b) < 1e-3, `${what}: ${a}, not ${b}`);
const worth = (g) => g.jobs.money + g.meta.rent.bank; // rent is either in the box or paid
const rents = (g) => g.said.filter(([, why]) => /^Rent/.test(why)).map(([text]) => Number(text.replace(/[^\d]/g, '')));
const reload = (g, disk) => { g.save.write(); return open(disk); };

try {
  for (const [name, value] of Object.entries({
    window: Object.assign(new EventTarget(), { matchMedia: () => ({ matches: false }) }), document: makeDocument(),
    navigator: { getGamepads: () => [] }, location: { reload() { reloads++; } }, Date: FakeDate,
    setTimeout: (run, ms = 0) => { timers.push({ at: now + ms, run }); return timers.at(-1); }, clearTimeout: (x) => { if (x) x.off = true; },
  })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  }

  // ---------- an hour of play: rare messages, each worth it, and the same money as with one every four minutes ----------
  for (const [houses, cycle] of [[1, 0], [6, 0], [18, 2]]) for (const every of [Infinity, 7 * 60]) {
    const what = `${houses} houses, a reload every ${every} s`, { disk, g: first } = company({ houses, cycle, bank: 0.4 });
    let g = first, last = -Infinity, seen = 0, old = { paid: 0, bank: 0.4 };
    const rate = g.meta.rentPerHour(), least = 250 * g.meta.mult, all = [];
    for (let s = 1; s <= 3600; s++) {
      run(g, 1);
      old.bank += rate / 3600;
      if (s % 240 === 0) { const due = Math.floor(old.bank + 1e-6); old.paid += due; old.bank -= due; }
      const said = rents(g);
      if (said.length > seen) {
        assert.ok(s - last >= 240, `${what}: ${s - last} s after the last message`);
        last = s;
        all.push(said.at(-1));
      }
      seen = said.length;
      if (s % every === 0) { g = reload(g, disk); seen = 0; assert.equal(dot(g), false, what); }
    }
    assert.ok(all.every((v) => v >= least), `${what}: ${all}`);
    assert.equal(all.length > 0, houses > 1, `${what}: ${all}`); // $180 in the first hour stay in the box
    assert.equal(all.reduce((a, b) => a + b, 0), g.meta.rent.paid, what);
    near(worth(g), 4000 + old.paid + old.bank, what);
    near(worth(g), 4000.4 + rate, what);
    assert.equal(Math.floor(g.meta.collectRent() + all.reduce((a, b) => a + b, 0)), Math.floor(old.paid + old.bank + 1e-6), what);
  }

  // ---------- a box too small for the limit pays when it is full; one that is full does so once; never over a menu ----------
  {
    const { disk, g } = company({ portfolio: 1000, bank: 199.9 }); // $20/h, ten hours
    run(g, 1);
    assert.deepEqual(rents(g), []);
    run(g, 300);
    assert.deepEqual(rents(g), [200]);
    assert.ok(g.meta.rent.bank < 1);
    const again = reload(g, disk);
    run(again, 300);
    assert.deepEqual(rents(again), []);
    near(again.jobs.money, 4200, 'full box');
  }
  {
    const { g } = company({ houses: 6, bank: 700 });
    g.menus.openDaily();
    assert.equal(g.menus.box.querySelector('#d-claim'), null);
    for (let i = 0; i < 400; i++) { now += 1000; g.meta.update(1); }
    assert.deepEqual(rents(g), []);
    g.menus.close();
    run(g, 1);
    assert.equal(rents(g).length, 1);
    near(worth(g), 4700 + g.meta.rentPerHour() * 401 / 3600, 'menu');
  }

  // ---------- a handover pays the box along with the house, without a word ----------
  for (const waits of [0, 900]) { // some of it may wait in the calendar
    const { disk, g } = company({ bank: 120 + waits }), M = g.meta, p = g.jobs.plot, paid = [];
    if (waits) { M.pendingRent = true; M.heldRent = waits; }
    g.onPlotComplete = (_, pay) => paid.push(pay);
    g.said.length = g.bursts.length = g.sounds.length = 0;
    g.jobs.completePlot(p);
    assert.equal(g.jobs.money, 4000 + paid[0] + 120);
    assert.deepEqual([M.rent.bank, M.rent.paid, M.pendingRent], [waits, 120, waits > 0]);
    assert.deepEqual([rents(g), g.bursts.includes(120), g.sounds.filter((id) => id === 'cash').length], [[], false, 1], 'only the house is told');
    assert.equal(g.jobs.earned, paid[0], 'rent is not wages');
    const money = g.jobs.money, back = reload(g, disk);
    assert.deepEqual([back.jobs.money, back.meta.rent.bank, back.meta.houses], [money, waits, 2]);
  }

  // ---------- a step of the headquarters leaves the box alone ----------
  {
    const { g } = company({ houses: 6, bank: 200 }), M = g.meta;
    now += 60_000;
    M.onHqBuilt();
    near(M.rent.bank, 200 + M.rentPerHour() / 60, 'headquarters');
    assert.deepEqual([g.jobs.money, rents(g)], [4000, []]);
  }

  // ---------- ten minutes of play, then a night away: the card names the night and pays everything ----------
  for (const [houses, plays, hours] of [[1, 600, 8], [6, 600, 8], [1, 600, 30], [1, 0, 8]]) {
    const { disk, g: evening } = company({ houses }), { rent } = evening.meta;
    rent.last = now += 10 * HOUR;
    run(evening, plays);
    evening.save.write();
    now += hours * HOUR; // into the next day, or longer than the box holds
    const before = rent.bank, rate = evening.meta.rentPerHour();
    const away = hours > 10 ? rate * 10 - before : rate * hours, more = Math.floor(rate * plays / 3600);
    const g = open(disk), M = g.meta, bonus = M.dailyBonus();
    assert.equal(M.away.rent, Math.floor(away + 1e-6));
    run(g, 2);
    assert.equal(g.menus.open, 'daily');
    const line = g.html.match(/<div class="wb-rent">.*?<div>(.*?)<\/div>/s)[1], sums = [...line.matchAll(/<b>\$([\d,]+)/g)].map((m) => Number(m[1].replace(/,/g, '')));
    assert.equal(sums[0], Math.floor(away + 1e-6), line);
    assert.equal(sums.length, more >= 250 * M.mult ? 2 : 1, line); // rent from playing below the limit is not named
    const all = sums.reduce((a, b) => a + b, 0), money = g.jobs.money;
    assert.ok(g.menus.box.querySelector('#d-claim').textContent.replace(/,/g, '').includes(String(all + bonus)));
    collect(g);
    assert.equal(g.jobs.money, money + bonus + all);
    const named = more >= 250 * M.mult;
    assert.ok(all >= Math.floor(away) + (named ? more : 0) && Math.abs(M.rent.bank - (named ? 0 : more)) < 3, `${all}`);
    assert.equal(dot(g), false);
    assert.equal(rents(g).at(-1), all);
    assert.equal(g.said.at(-1)[1], named ? M.rentReason() : 'Rent while you were away');
    const next = reload(g, disk);
    run(next, 3);
    assert.equal(next.menus.open, null, 'nothing twice');
  }

  // ---------- "Later": that rent is paid in the calendar only, also after a reload; a full one costs nothing ----------
  {
    const { disk, g: evening } = company({ houses: 6 });
    evening.save.write();
    now += 9.9 * HOUR; // the same day, so there is no bonus
    let g = open(disk);
    const M = g.meta, night = Math.floor(M.rentPerHour() * 9.9), start = worth(g);
    run(g, 2);
    assert.equal(g.menus.open, 'daily');
    g.menus.close();
    run(g, 3600);
    assert.ok(rents(g).length > 0 && rents(g).every((v) => v >= 250));
    assert.equal(M.rent.paid, rents(g).reduce((a, b) => a + b, 0));
    assert.ok(M.rent.bank >= night && dot(g), 'still in the calendar');
    near(worth(g), start + M.rentPerHour() * 3602 / 3600, 'an hour with a nearly full calendar');
    const before = worth(g);
    g = reload(g, disk);
    run(g, 600);
    assert.ok(rents(g).every((v) => v >= 250) && dot(g) && g.menus.open === null, 'play rent over the limit is paid as usual, the night waits');
    near(worth(g), before + M.rentPerHour() / 6, 'reload');
    g.menus.openDaily();
    collect(g);
    near(worth(g), before + M.rentPerHour() / 6, 'collected');
    assert.deepEqual([g.meta.waiting(), dot(g)], [0, false]);
  }
  // ---------- the card names rent only above the limit; smaller sums stay in the box, nothing is lost or paid twice ----------
  const limit = (g) => 250 * g.meta.mult;
  const lineOf = (g) => g.html.match(/<div class="wb-rent">.*?<div>(.*?)<\/div>/s)?.[1] ?? '';
  const sumsOf = (line) => [...line.matchAll(/<b>\$([\d,]+)/g)].map((m) => Number(m[1].replace(/,/g, '')));
  // houses, hours away, rent left from playing, a daily bonus still open (else the same day), doubled, bonus kept
  for (const [houses, hours, play, claimed, times] of [
    [2, 14, 0, false, 1], [2, 14, 1, false, 1], [2, 14, 1, false, 2], [6, 14, 100, false, 1], [6, 14, 400, false, 1],
    [6, 1.7, 0, true, 1], [1, 0.2, 5, false, 1], [6, 14, 0, true, 1],
  ]) {
    const what = `${houses} houses, ${hours} h, ${play} from playing, claimed ${claimed}, x${times}`;
    const { disk, g: evening } = company({ houses, bank: play });
    if (!claimed) evening.meta.daily.claimed = false;
    evening.save.write();
    now += hours * HOUR;
    const g = open(disk), M = g.meta, lim = limit(g), away = M.away.rent;
    run(g, 2);
    const worthBefore = worth(g), line = g.menus.open === 'daily' ? lineOf(g) : '', sums = sumsOf(line);
    if (g.menus.open !== 'daily') {
      assert.ok(away < lim || claimed, what);
    }
    const { away: a, more, total } = M.rentCard();
    if (away < lim) assert.deepEqual([a, more, total, sums.length, M.pendingRent], [0, 0, 0, 0, false], what);
    else assert.equal(sums.reduce((x, y) => x + y, 0), total, what);
    assert.ok(more === 0 || more >= lim, what);
    if (total > 0 && g.menus.open === 'daily') {
      const bonus = M.dailyBonus(), btn = g.menus.box.querySelector('#d-claim');
      assert.ok(btn.textContent.replace(/,/g, '').includes(String(total + bonus)), what);
      const money = g.jobs.money, left = M.rent.bank;
      collect(g);
      assert.equal(g.jobs.money, money + total + bonus, what);
      near(M.rent.bank, left - total, what);
    }
    // whatever stays in the box is paid later as usual: nothing lost, nothing twice
    const rest = Math.floor(M.rent.bank);
    near(worth(g), g.jobs.money + M.rent.bank, what);
    if (rest > 0) { run(g, 3600); assert.ok(M.rent.paid >= 0 && worth(g) >= g.jobs.money, what); }
  }
} finally {
  for (const [name, d] of saved) {
    if (d) Object.defineProperty(globalThis, name, d);
    else delete globalThis[name];
  }
}
