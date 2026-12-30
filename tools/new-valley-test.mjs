// Starting the next valley reloads the page. That is not a new visit: the banner of the new valley has the
// screen to itself, and what the calendar holds waits there. The real save, menus and banner on a small
// stand-in DOM with a clock of its own. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { setMaxListeners } from 'node:events';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Meta, STREAK, dayKey } from '../src/game/meta.js';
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
  const said = [];
  const g = Object.assign(Object.create(Game.prototype), {
    said, scene: new Scene(), world: { terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, burst() {}, clearConfetti() {} }, rig: { shake: 0, mode: 'orbit', snap() {} },
    audio: { settings: {}, play() {}, applyVolumes() {}, setWorldPaused() {}, resume() {} },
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
    toast: (text) => said.push(text), coinBurst() {}, floatMoney() {}, hint() {},
    rankEl: { n: new El('b'), t: new El('span'), box: new El('div'), fg: new El('i') }, rentEl: new El('div'), dailyBtn: new El('button'),
  });
  if (data) g.greet();
  return g;
}
// seconds of play, in the order of Game.frame()
function run(g, s, each) {
  for (let i = 0; i < Math.round(s * 20); i++) {
    now += 50;
    for (const x of timers.filter((x) => x.at <= now)) { timers.splice(timers.indexOf(x), 1); if (!x.off) x.run(); }
    if (!g.paused) { g.meta.update(0.05); g.save.update(0.05); }
    g.hud.updateNews(0.05);
    g.hud.refreshMeta();
    each?.();
  }
}
const title = (g) => (g.hud.bannerEl.classList.contains('show') ? g.hud.bannerEl.querySelector('.b-title').textContent : '');
const dot = (g) => g.hud.dailyBtn.classList.contains('has');
const collect = (g) => { g.menus.box.querySelector('#d-claim').click(); };
const waits = (list) => list.filter((x) => x.includes('is waiting for you'));

// A company with six houses on its third visit, on December 10th at noon.
function company({ claimed = true, bank = 0, pending = false } = {}) {
  at(10);
  const disk = {}, g = open(disk), M = g.meta;
  Object.assign(M, { daily: { last: dayKey(), streak: 2, claimed }, portfolio: 60000, houses: 6, sessions: 3, pendingRent: pending, stepsKnown: true });
  M.rent = { bank, last: now, paid: 0 };
  M.away.rent = pending ? bank : 0; // what the calendar holds came in while away
  M.ach = ACHIEVEMENTS.flatMap((a) => [a.id, a.id + '-2', a.id + '-3']);
  M.jobs.list.forEach((j) => { j.done = true; });
  M.jobs.all = true;
  g.jobs.money = 4000;
  return { disk, g };
}
const go = (g) => { const n = reloads; assert.equal(g.newValley(), true); assert.equal(reloads, n + 1); };

// The first seconds of the new valley: the banner for its full five seconds, nothing over it, nothing said.
function firstSeconds(g, what) {
  let shown = 0;
  run(g, 8, () => { if (title(g) === 'A new valley') shown += 0.05; assert.equal(g.menus.open, null, what); assert.equal(g.paused, false); });
  assert.ok(Math.abs(shown - 5) < 0.11, `${what}: banner up for ${shown} s`);
  assert.deepEqual(g.said, [], what);
}

try {
  for (const [name, value] of Object.entries({
    window: Object.assign(new EventTarget(), { matchMedia: () => ({ matches: false }) }), document: makeDocument(),
    navigator: { getGamepads: () => [] }, location: { reload() { reloads++; } }, Date: FakeDate,
    setTimeout: (run, ms = 0) => { timers.push({ at: now + ms, run }); return timers.at(-1); }, clearTimeout: (x) => { if (x) x.off = true; },
  })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  }

  // ---------- bonus open or collected, rent in the box or in the calendar, playing at once or not ----------
  for (const claimed of [false, true]) for (const [bank, pending] of [[0, false], [11, false], [900, true]]) for (const plays of [false, true]) {
    const what = JSON.stringify({ claimed, bank, pending, plays });
    const { disk, g: old } = company({ claimed, bank, pending });
    go(old);
    now += 6000; // the page loads
    const g = open(disk), M = g.meta, rent = () => Math.floor(M.rent.bank);
    if (plays) g.input.hasPlayed = true;
    assert.equal(g.jobs.cycle, 1);
    firstSeconds(g, what);
    assert.equal(M.sessions, 3, `${what}: the same visit`);
    assert.equal(dot(g), !claimed || pending, `${what}: red dot`);
    assert.ok(M.rent.bank >= bank, `${what}: rent kept`);
    assert.equal('move' in JSON.parse(disk.save), false, `${what}: the mark is used up`);

    // the calendar pays what it held before, once; the few dollars of these seconds stay in the box
    const bonus = claimed ? 0 : Math.round(STREAK[1] * M.mult), box = rent(), held = pending ? Math.floor(M.away.rent) : 0, due = bonus + held;
    assert.ok(pending ? held >= bank && held <= box && box - held < 5 : held === 0, `${what}: ${held} of ${box}`);
    assert.equal(M.waiting(), due, what);
    g.menus.openDaily();
    if (due) collect(g);
    else { assert.equal(g.menus.box.querySelector('#d-claim'), null, what); g.menus.close(); }
    assert.equal(g.jobs.money, 4000 + due, what);
    assert.equal(rent(), box - held, `${what}: rent that was not in the calendar stays in the box`);
    assert.equal(M.waiting(), 0);
    run(g, 1);
    assert.equal(dot(g), false, what);
  }

  // ---------- rent in the box is paid out while playing, once it is worth a message (see rent-test) ----------
  {
    const { disk, g: old } = company({ bank: 240 });
    go(old);
    const g = open(disk);
    run(g, 241);
    assert.ok(g.meta.rent.paid >= 312.5 && g.jobs.money === 4000 + g.meta.rent.paid, `${g.meta.rent.paid} paid`);
    assert.equal(g.said.length, 1);
  }

  // ---------- the next ordinary reload greets, once; also when the new valley was left after a second ----------
  for (const s of [1, 60]) {
    const { disk, g: old } = company({ claimed: false });
    go(old);
    run(open(disk), s);
    let g = open(disk), cards = 0;
    const openDaily = g.menus.openDaily;
    g.menus.openDaily = function (...a) { cards++; openDaily.apply(this, a); };
    assert.equal(g.meta.sessions, 4);
    run(g, 3);
    assert.deepEqual([g.menus.open, cards], ['daily', 1], `reload after ${s} s`);
    assert.match(g.html, /Welcome back!/);
    const { money } = g.jobs;
    collect(g);
    run(g, 5);
    assert.ok(g.jobs.money >= money + STREAK[1]);
    assert.deepEqual([g.menus.open, cards, waits(g.said).length], [null, 1, 0]);
    g.save.write();
    g = open(disk);
    run(g, 3);
    assert.equal(g.menus.open, null, 'nothing waits any more');
  }

  // ---------- closed right after the button: any later visit is a real one ----------
  for (const [name, claimed, later, day, kept] of [
    ['the next day', true, () => at(11, 9), 3, 0],
    ['the next day with the old bonus open', false, () => at(11, 9), 3, STREAK[1]],
    ['just after midnight', true, () => at(11, 0, 1), 3, 0],
    ['the same evening', false, () => { now += 7 * HOUR; }, 2, 0],
  ]) {
    const { disk, g: old } = company({ claimed });
    if (name.includes('midnight')) at(10, 23, 59);
    go(old);
    later();
    const g = open(disk);
    run(g, 2);
    assert.equal(g.menus.open, 'daily', name);
    assert.match(g.html, /Welcome back!/, name);
    assert.deepEqual([g.meta.sessions, g.meta.daily.streak], [4, day], name);
    const { mult } = g.meta, rent = g.meta.pendingRent ? Math.floor(g.meta.rent.bank) : 0;
    collect(g);
    assert.equal(g.jobs.money, 4000 + Math.round(STREAK[day - 1] * mult) + Math.round(kept * mult) + rent, name);
  }

  // ---------- a rejected save leaves the old valley as it was; "Reset progress" starts over ----------
  {
    const { disk, g } = company({ claimed: false });
    const { setItem } = g.sdk, warn = console.warn;
    g.sdk.setItem = () => { throw new Error('quota'); };
    console.warn = () => {};
    try { assert.equal(g.newValley(), false); } finally { console.warn = warn; }
    g.sdk.setItem = setItem;
    g.save.write();
    assert.equal('move' in JSON.parse(disk.save), false);
    const back = open(disk);
    run(back, 2);
    assert.equal(back.menus.open, 'daily');
    back.resetProgress();
    assert.equal(disk.save, undefined);
    const fresh = open(disk);
    run(fresh, 3);
    assert.deepEqual([fresh.menus.open, fresh.meta.sessions, fresh.meta.moved, fresh.jobs.money === 4000], [null, 1, false, false]);
  }
} finally {
  for (const [name, d] of saved) {
    if (d) Object.defineProperty(globalThis, name, d);
    else delete globalThis[name];
  }
}
