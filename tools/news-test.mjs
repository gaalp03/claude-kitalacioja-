// Every big moment has its own time on screen: ranks, medals and daily jobs are paid at once, but wait
// behind the banners of the work and until the result card is closed. The real rules, menus, banner and
// medal card on a small stand-in DOM. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { setMaxListeners } from 'node:events';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Meta } from '../src/game/meta.js';
import { ACHIEVEMENTS } from '../src/game/achievements.js';
import { Menus } from '../src/ui/menus.js';
import { Hud } from '../src/ui/hud.js';
import { Input } from '../src/core/input.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { El, makeDocument } from './mini-dom.mjs';

setMaxListeners(0); // several games on one page
const saved = new Map(), clone = (x) => JSON.parse(JSON.stringify(x));
let clock = 0, timers = [];

// said: every message in the order it came up, [seconds, what]
function makeGame(save) {
  const terrain = new Terrain();
  terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const said = [], say = (what) => said.push([clock / 1000, what]);
  const g = Object.assign(Object.create(Game.prototype), {
    said, scene: new Scene(), world: { terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, burst() {}, clearConfetti() {} }, rig: { shake: 0, mode: 'orbit', snap() {} },
    audio: { settings: {}, play() {}, applyVolumes() {}, setWorldPaused() {}, resume() {} },
    sdk: { active: false, happy: 0, happytime() { this.happy++; }, gameplayStart() {}, gameplayStop() {} }, resetFps() {},
    settings: { master: 0.8, lang: 'en' }, upgrades: {}, paint: 'yellow', ownedPaints: ['yellow'], vehicles: [], active: null,
    truck: { load: () => 0, capacity: 5 }, player: { pos: { x: 0, z: 0 } }, tutorial: { restart() {} },
    save: { mark() { g.stored = clone({ jobs: g.jobs.serialize(), meta: g.meta.serialize() }); }, write: () => true },
  });
  g.jobs = new Jobs(g);
  g.meta = new Meta(g);
  if (save) {
    g.jobs.restore(clone(save.jobs));
    g.meta.restore(clone(save.meta));
  } else g.jobs.start();
  g.input = new Input(new El('canvas'));
  g.menus = new Menus(g);
  const root = new El('div'), bannerEl = new El('div');
  bannerEl.innerHTML = '<div class="b-title"></div><div class="b-text"></div>';
  g.hud = Object.assign(Object.create(Hud.prototype), {
    game: g, root, bannerEl, bannerTimer: 0, news: [], newsWait: 0, cardUp: null,
    toast: (text, sub, type, time, note) => say(`toast ${sub}${note ? ' · ' + note : ''}`), coinBurst() {}, floatMoney() {}, refreshMeta() {}, hint() {},
  });
  const { banner, putCard } = g.hud;
  g.hud.banner = (...a) => { say(a[0]); banner.apply(g.hud, a); };
  g.hud.putCard = (html) => { say('card'); putCard.call(g.hud, html); };
  g.meta.start(!save);
  g.meta.rentPerHour = () => 0; // nothing but the rewards below moves the balance
  return g;
}
const title = (g) => (g.hud.bannerEl.classList.contains('show') ? g.hud.bannerEl.querySelector('.b-title').textContent : '');
const card = (g) => g.hud.root.querySelector('.medal-pop');

// the order of Game.frame()
function frame(g, dt) {
  clock += dt * 1000;
  for (const x of timers.filter((x) => x.at <= clock)) { timers.splice(timers.indexOf(x), 1); if (!x.off) x.run(); }
  g.updateHandover(dt);
  if (!g.paused) { g.jobs.update(dt); g.meta.update(dt); }
  g.hud.updateNews(dt);
  assert.ok(!(title(g) && g.hud.cardUp), `a medal card and "${title(g)}" at the same time`);
}
const run = (g, s, dt, each) => { for (let i = 0; i < Math.round(s / dt); i++) { frame(g, dt); each?.(); } };

// Plot A one step before its handover, with the first house's medal, a new rank and the last daily job due.
function ready(dt, phase) {
  const g = makeGame(), { jobs, meta } = g, [p] = jobs.plots;
  meta.ach = ACHIEVEMENTS.map((a) => a.id).filter((id) => id !== 'house');
  jobs.earned = jobs.money = 3000;
  const job = (id, done) => ({ id, target: 1, base: 0, done, half: true });
  meta.jobs.list = [job('haul', true), job('lift', true), job('build', false)];
  jobs.fastForward(p, { ph: p.phases.length - 1, el: p.phases.flatMap((x) => x.elements).map(() => 1) }, false);
  meta.medalWait = 0;
  for (let i = 0; p.state !== 'done'; i++) { assert.ok(i < 900, 'handed over'); meta.tick = phase; frame(g, dt); }
  return g;
}

try {
  for (const [name, value] of Object.entries({
    window: Object.assign(new EventTarget(), { matchMedia: () => ({ matches: false }) }), document: makeDocument(),
    navigator: { getGamepads: () => [] }, location: { reload() {} },
    setTimeout: (fn, ms = 0) => { timers.push({ at: clock + ms, run: fn }); return timers.at(-1); }, clearTimeout: (x) => { x.off = true; },
  })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  }
  El.prototype.animate = () => { const a = { cancel() {} }; globalThis.setTimeout(() => a.onfinish?.(), 150); return a; };

  // ---------- a handover with a rank, a medal and the daily jobs in the same second ----------
  for (const fps of [30, 60]) for (const phase of [0, 0.15, 0.9]) {
    const dt = 1 / fps, label = `${fps} FPS, ${phase}`;
    timers = [];
    const g = ready(dt, phase), { jobs, menus, meta } = g;
    const at = clock / 1000, [{ pay }] = g.handovers;
    const levels = meta.rank().level;
    assert.ok(levels > 1, 'the pay brings a rank');
    let bonus = 0;
    for (let L = 2; L <= levels; L++) bonus += L * 500;
    const total = 3000 + pay + bonus + 1000 + 4000 + 3000; // rank, medal, daily job, all three
    const from = g.said.findIndex(([, what]) => what === 'Handed over!');
    run(g, 1.1, dt, () => assert.equal(title(g), 'Handed over!', label));
    assert.equal(jobs.money, total, label + ': everything is paid within the second');
    assert.equal(g.stored.jobs.money, total, 'and saved');
    assert.equal(g.sdk.happy, 2, 'the portal hears of the handover and the rank at once');
    assert.equal(g.hud.news.length, 4, 'four messages wait');
    const waiting = clone(g.stored);
    for (let i = 0; !menus.open; i++) { assert.ok(i < 90); assert.equal(title(g), 'Handed over!', label); frame(g, dt); }
    assert.equal(menus.open, 'result');
    assert.ok(clock / 1000 - at > 2);
    const news = () => g.said.slice(from + 1).map(([, what]) => what);
    run(g, 5, dt, () => assert.ok(!title(g) && !card(g), 'nothing beside the result card'));
    assert.deepEqual(news(), [], 'and nothing behind it');
    menus.box.querySelector('#m-next').onclick({});
    await new Promise(setImmediate); // no ad: the next plot is announced before the next frame
    assert.equal(menus.open, null);
    const next = clock / 1000;
    run(g, 25, dt);
    assert.deepEqual(news(), ['New contract', 'toast Daily job done: Hand over a house · Weekly goal 1 / 10', 'toast All three daily jobs done!',
      `Level ${levels}!`, `toast Level ${levels} bonus`, 'card'], label);
    const times = g.said.slice(from + 1).map(([s]) => s);
    assert.ok(times[1] - next > 2 - 1e-6, 'the new contract is read first');
    assert.ok(times[2] - times[1] > 1.4 && times[5] - times[3] > 3.5, 'one after the other');
    assert.deepEqual([title(g), card(g), g.hud.news.length, jobs.money], ['', null, 0, total], label);

    // ---------- closed while the messages were waiting ----------
    timers = [];
    const again = makeGame(waiting);
    run(again, 12, dt);
    assert.equal(again.jobs.money, total, 'nothing is paid twice');
    assert.deepEqual(again.said, []);
  }

  // ---------- the work never waits ----------
  for (const dt of [1 / 30, 1 / 60]) {
    timers = [];
    const g = makeGame(), { hud, said } = g;
    g.meta.update = () => {};
    const rank = () => hud.reward('banner', () => hud.banner('Level 2!', '', 3.5, true));
    const medal = () => hud.reward('card', () => hud.card('star', '', 'Medal', '', 100));
    const names = () => said.splice(0).map(([, what]) => what);
    // nothing on the screen: no wait
    rank();
    frame(g, dt);
    assert.equal(title(g), 'Level 2!');
    // cut short by a delivery: it comes back once that has been read
    run(g, 0.5, dt);
    hud.banner('Delivery!', '');
    assert.equal(title(g), 'Delivery!');
    run(g, 2.3, dt, () => assert.equal(title(g), 'Delivery!'));
    run(g, 0.3, dt);
    assert.equal(title(g), 'Level 2!');
    // on for long enough: gone for good
    run(g, 2.5, dt);
    hud.banner('Delivery!', '', 3);
    run(g, 8, dt);
    assert.deepEqual(names(), ['Level 2!', 'Delivery!', 'Level 2!', 'Delivery!']);
    // the same for a medal card, which also waits until the banner has faded out
    medal();
    frame(g, dt);
    run(g, 0.5, dt);
    assert.ok(card(g).classList.contains('in'));
    hud.banner('Pit done!', '', 3);
    run(g, 0.2, dt); // it fades out quickly
    run(g, 3.1, dt, () => assert.equal(card(g), null));
    run(g, 0.4, dt);
    assert.ok(card(g).classList.contains('in'), 'it is back');
    medal();
    run(g, 3, dt);
    hud.banner('Delivery!', '', 3);
    run(g, 12, dt);
    assert.deepEqual(names(), ['card', 'Pit done!', 'card', 'Delivery!', 'card'], 'the first card was read, the second had its turn');
    // a menu hides banner and card without using up their time
    for (const show of [rank, medal]) {
      show();
      run(g, 1, dt);
      g.menus.openPause();
      run(g, 10, dt, () => assert.ok(!title(g) && !card(g)?.classList.contains('in')));
      g.menus.close();
      run(g, 2, dt);
      assert.ok(title(g) || card(g).classList.contains('in'), 'still there');
      run(g, 4, dt);
      assert.ok(!title(g) && !card(g));
    }
    assert.equal(names().length, 2);
    // an ad is due behind the result card
    g.adPending = true;
    rank();
    run(g, 3, dt);
    assert.deepEqual(names(), []);
    g.adPending = false;
    run(g, 0.5, dt);
    assert.deepEqual(names(), ['Level 2!']);
  }
} finally {
  delete El.prototype.animate;
  for (const [name, d] of saved) d ? Object.defineProperty(globalThis, name, d) : delete globalThis[name];
}
