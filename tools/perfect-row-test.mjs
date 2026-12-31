// Long rows of perfect fits: three medal steps, what the pill in the contract card says on the way, and one
// message when such a row ends. Real jobs, medals and saves, through reloads and a new valley.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs, streakBonus } from '../src/game/jobs.js';
import { ACHIEVEMENTS } from '../src/game/achievements.js';
import { Meta } from '../src/game/meta.js';
import { SaveSystem } from '../src/core/save.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { ZONES } from '../src/world/layout.js';
import { LANGS, setLang, t } from '../src/core/i18n.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
const saved = Object.getOwnPropertyDescriptor(globalThis, 'document');
Object.defineProperty(globalThis, 'document', { configurable: true, writable: true, value: { createElement: () => ({ getContext: () => ctx }) } });

const cards = [], toasts = [], sounds = []; // of the whole career, over every reload
function makeGame(data) {
  const terrain = new Terrain(), store = new Map();
  terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(),
    world: { terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, clearConfetti() {} },
    audio: { play: (name) => sounds.push(name) }, rig: { shake: 0 }, hint() {}, input: { keyLabel: (code) => code.slice(3) },
    hud: {
      toast: (text, sub, type) => toasts.push([text, sub, type]), floatMoney() {}, coinBurst() {}, banner() {}, refreshMeta() {}, medals: (n, v) => cards.push([n, v]),
      medal: (a, v) => cards.push([a.id, a.step, v]),
    },
    upgrades: {}, newKit: {}, paint: 'yellow', ownedPaints: ['yellow'], playTime: 0, vehicles: [], active: null,
    player: { pos: { x: 1, z: -5 }, setPosition(x, z) { this.pos = { x, z }; } }, onPlotComplete() {},
    tutorial: { serialize: () => ({ d: [] }), restore() {} },
    sdk: { happytime() {}, getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) },
  });
  g.jobs = new Jobs(g);
  g.meta = new Meta(g);
  g.save = new SaveSystem(g);
  if (data) assert.deepEqual(g.restore(JSON.parse(JSON.stringify(data))), []);
  if (!data || g.jobs.plots.every((p) => p.state === 'locked')) g.jobs.start();
  // only the medal of this test is still open, and nothing else pays in between
  g.meta.ach.push(...others.filter((id) => !g.meta.ach.includes(id)));
  g.meta.rankShown = 99;
  g.meta.jobs = null;
  g.meta.checkJobs = () => {};
  g.meta.stepsKnown = true;
  return g;
}
const others = ACHIEVEMENTS.filter((a) => a.id !== 'perfectRow').flatMap((a) => [a.id, ...(a.more || []).map((_, i) => `${a.id}-${i + 2}`)]);
const reload = (g) => { g.save.write(); return makeGame(g.save.load()); };
// the real newValley(): its save is what the next one starts from
const move = (g) => { let next; g.save.store = (d) => { next = d; return false; }; g.newValley(); return makeGame(next); };
const steps = (g) => g.meta.ach.filter((a) => a.startsWith('perfectRow'));
const pill = (J, load = false) => { J.game.crane = load ? { load: {} } : null; const text = J.objectives().streak; J.game.crane = null; return text; };

// Bring the next part of the valley to the crane, through phases and plots.
function ready(J) {
  for (let i = 0; !J.plot.activeElements?.().some((e) => e.state !== 'placed') || J.plot.state === 'finish'; i++) {
    assert.ok(i < 50);
    const p = J.plot;
    if (p.state === 'dig') {
      p.dugVol = p.pitVolume;
      J.onDeposit(ZONES.spoil.x, ZONES.spoil.z, p.spoilTarget);
      J.update(1);
    } else if (p.state === 'pour') { p.poured = p.pourTarget; J.update(0.1); } else J.update(p.state === 'finish' ? 2.5 : p.state === 'cure' ? 3 : 0);
  }
}
// Set it; returns what the fit paid and what the medals paid on top.
function set(J, off = 0) {
  ready(J);
  const el = J.plot.activeElements().find((e) => e.state !== 'placed');
  el.plot = J.plot;
  el.pos.set(el.slot.x + off, el.slot.y, el.slot.z);
  el.yaw = el.slot.yaw;
  const before = J.money;
  J.onRelease(el);
  const fit = J.money - before;
  for (let i = 0; i < 3; i++) J.game.meta.checkAchievements();
  return [fit, J.money - before - fit];
}
const PLAIN = 0.3, MISS = 2; // m beside the slot

try {
  // ---------- sixty in a row ----------
  let g = makeGame(), J = g.jobs, plots = new Set();
  const paid = {};
  for (let n = 1; n <= 60; n++) {
    ready(J); // a finished plot pays on the way
    plots.add(J.cycle + J.plot.id);
    const m = J.payMultiplier(), [fit, medal] = set(J);
    assert.equal(fit, Math.round((500 + streakBonus(n)) * m), `fit ${n} pays as before`);
    if (medal) paid[n] = medal / m;
    assert.equal(J.perfectRun, n);
    if ([3, 9, 10, 24, 25, 49, 50, 55].includes(n)) {
      g = reload(g);
      J = g.jobs;
      const money = J.money;
      for (let i = 0; i < 5; i++) g.meta.checkAchievements();
      assert.deepEqual([J.perfectRun, J.stats.bestPerfectRun, J.money], [n, n, money], 'a reload pays nothing again');
    }
    if (n === 20) {
      g = move(g);
      J = g.jobs;
      assert.deepEqual([J.cycle, J.perfectRun], [1, 20]);
    }
    ready(J);
    const goal = n < 10 ? 10 : n < 25 ? 25 : n < 50 ? 50 : 0;
    const row = goal ? `Perfect x${n} · medal at ${goal}` : `Perfect x${n}`;
    assert.equal(pill(J), n >= 6 ? row : n > 1 ? `Perfect x${n}` : '');
    if (n >= 6) assert.equal(pill(J, true), row, 'the same with a part on the hook');
    else assert.match(pill(J, true), n > 1 ? /^Perfect x\d · next \+\$\d+$/ : /^Perfect fit: \+\$550$/);
  }
  assert.deepEqual(paid, { 10: 1500, 25: 3000, 50: 6000 });
  assert.deepEqual(steps(g), ['perfectRow', 'perfectRow-2', 'perfectRow-3']);
  assert.deepEqual(cards, [['perfectRow', 1, 1500], ['perfectRow', 2, 3750], ['perfectRow', 3, 7500]]);
  assert.ok(plots.size >= 4, [...plots].join());

  // ---------- it ends, and the next ones ----------
  const ended = () => toasts.filter((x) => x[1].includes('row ended'));
  assert.deepEqual(ended(), []);
  set(J, MISS);
  assert.deepEqual([J.perfectRun, ended()], [60, []], 'set down beside its slot: the row goes on');
  sounds.length = toasts.length = 0;
  assert.equal(set(J, PLAIN)[0], 375);
  assert.deepEqual(toasts, [['+$375', 'Perfect x60: row ended · Best so far: 60', 'money']]);
  assert.deepEqual(sounds, ['cash', 'placed', 'panelDown'], 'the same sounds as for any part');
  assert.equal(J.perfectRun, 0);
  g = reload(g);
  J = g.jobs;
  set(J, PLAIN);
  assert.equal(ended().length, 1, 'once');
  cards.length = 0;
  g = move(g); // enough parts for the rest
  J = g.jobs;
  for (const long of [1, 5, 6, 11]) {
    toasts.length = 0;
    for (let n = 1; n <= long; n++) {
      assert.equal(set(J)[1], 0, 'passing 10 again pays nothing');
      ready(J);
      if (n >= 6) assert.equal(pill(J, n % 2 === 0), `Perfect x${n} · best 60`);
    }
    set(J, PLAIN);
    assert.deepEqual(ended().map((x) => x[1]), long < 6 ? [] : [`Perfect x${long}: row ended · Best so far: 60`]);
  }
  assert.deepEqual(cards, []);

  // ---------- older and damaged saves ----------
  const base = makeGame();
  base.save.write();
  const from = (stats, pr) => {
    const s = JSON.parse(JSON.stringify(base.save.load()));
    Object.assign(s.jobs.stats, stats);
    s.jobs.pr = pr;
    return makeGame(s);
  };
  g = from({ bestPerfectRun: 30 }, 7);
  J = g.jobs;
  for (let i = 0; i < 5; i++) g.meta.checkAchievements();
  assert.deepEqual([J.money, cards, steps(g)], [4500, [['perfectRow', 2, 4500]], ['perfectRow', 'perfectRow-2']], 'two steps at once');
  g = reload(g);
  for (let i = 0; i < 5; i++) g.meta.checkAchievements();
  assert.equal(g.jobs.money, 4500);
  ready(g.jobs);
  assert.equal(pill(g.jobs), 'Perfect x7 · medal at 50', 'never a step that is paid already');
  for (const bad of ['60', -60, 10.5, null, {}, [60], true, 1e300]) {
    g = from({ bestPerfectRun: bad }, bad);
    for (let i = 0; i < 5; i++) g.meta.checkAchievements();
    assert.deepEqual([g.jobs.money, steps(g), g.jobs.stats.bestPerfectRun], [0, [], 0], 'damaged: ' + JSON.stringify(bad));
  }

  // ---------- every language ----------
  for (const [id] of LANGS) {
    setLang(id);
    for (const [run, best] of [[14, 14], [14, 63], [63, 63]]) {
      Object.assign(J, { perfectRun: run });
      J.stats.bestPerfectRun = best;
      const text = J.rowText();
      assert.ok(text.includes('x' + run) && !text.includes('{'), text);
      assert.equal(/25/.test(text), best === 14);
      assert.equal(text.includes('63'), best === 63);
    }
    assert.ok(t('Perfect x{n}: row ended', { n: 14 }).includes('14'));
  }
  console.log('long rows of perfect fits passed');
} finally {
  setLang('en');
  if (saved) Object.defineProperty(globalThis, 'document', saved); else delete globalThis.document;
}
