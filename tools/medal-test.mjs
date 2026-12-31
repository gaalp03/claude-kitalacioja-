// The steps of the career medals: every one in order with its exact pay and never twice, older saves
// caught up with one message, and what the menu and the result card say about them.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { ACHIEVEMENTS } from '../src/game/achievements.js';
import { Meta } from '../src/game/meta.js';
import { Game } from '../src/game/game.js';
import { Menus } from '../src/ui/menus.js';
import { LANGS, setLang, t } from '../src/core/i18n.js';

const STATS = { dug: 0, hauled: 0, poured: 0, lifted: 0, perfect: 0, bestPerfectRun: 0, built: 0, bestTimedRow: 0, bestValleyStars: 0 };
const timer = globalThis.setTimeout;
const waiting = []; // the coins right behind a card
globalThis.setTimeout = (run) => waiting.push(run);
const flush = () => { while (waiting.length) waiting.shift()(); };

// A career reduced to what medals read. saved: what an earlier one left in the store.
function career(saved, isNew = !saved) {
  const cards = [], coins = [];
  const plots = Array.from({ length: 6 }, () => ({ state: 'locked', design: { pay: 0 } }));
  const g = {
    cards, coins, upgrades: {}, ownedPaints: ['yellow'], paint: 'yellow', truck: { load: () => 0, capacity: 10 },
    jobs: { money: 0, earned: 0, cycle: 0, plots, stats: { ...STATS }, valleyStars: 0, payMultiplier() { return 1 + 0.25 * this.cycle; } },
    hud: {
      medal: (a, v) => cards.push([a.title, a.desc, a.step, a.steps, v]),
      medals: (n, v) => cards.push([n, v]),
      coinBurst: (v) => coins.push(v), toast() {}, banner() {}, refreshMeta() {},
    },
    save: { mark() { g.stored = g.write(); } },
    write: () => JSON.parse(JSON.stringify({ jobs: { ...g.jobs, plots: undefined }, meta: g.meta.serialize() })),
  };
  g.meta = new Meta(g);
  if (saved) {
    const { jobs: { stats, ...jobs }, meta } = JSON.parse(JSON.stringify(saved));
    Object.assign(g.jobs, jobs, { plots });
    Object.assign(g.jobs.stats, stats);
    g.meta.restore(meta);
  }
  g.meta.start(isNew);
  g.meta.rankShown = 99; // level bonuses are not what is counted here
  g.meta.jobs = null;
  g.meta.checkJobs = () => {};
  return g;
}
const settle = (g) => { for (let i = 0; i < 40; i++) g.meta.checkAchievements(); flush(); };

try {
  const set = {
    houses3: (g, v) => { g.jobs.stats.built = v; }, dug100: (g, v) => { g.jobs.stats.dug = v; }, haul100: (g, v) => { g.jobs.stats.hauled = v; },
    pour50: (g, v) => { g.jobs.stats.poured = v; }, perfect25: (g, v) => { g.jobs.stats.perfect = v; }, tycoon: (g, v) => { g.jobs.earned = v; },
    smoothRun: (g, v) => { g.jobs.stats.bestSmoothRun = v; },
    hardWish: (g, v) => { g.jobs.stats.hardWishes = v; },
    perfectRow: (g, v) => { g.jobs.stats.bestPerfectRun = v; },
    stars12: (g, v) => { g.jobs.stats.bestValleyStars = v; },
  };
  const PLAN = {
    houses3: [[3, 2000], [12, 4000], [30, 8000]], dug100: [[100, 1500], [400, 3000], [1000, 6000]], haul100: [[100, 1500], [250, 3000], [700, 6000]],
    pour50: [[50, 1500], [200, 3000], [600, 6000]], perfect25: [[25, 3000], [100, 6000], [300, 12000]],
    smoothRun: [[2, 1500], [4, 3000], [6, 6000]],
    hardWish: [[1, 1500], [3, 3000], [5, 6000]],
    perfectRow: [[10, 1500], [25, 3000], [50, 6000]],
    tycoon: [[500000, 10000], [1500000, 20000], [4000000, 40000]], stars12: [[12, 3000], [15, 6000], [18, 12000]],
  };
  assert.deepEqual(ACHIEVEMENTS.filter((a) => a.more).map((a) => a.id).sort(), Object.keys(PLAN).sort());
  const smaller = ACHIEVEMENTS.filter((a) => !PLAN[a.id]).map((a) => a.id); // the medals on the way to a first step
  const at = (g, id) => g.meta.achievementList().find((a) => a.id === id);

  for (const [id, plan] of Object.entries(PLAN)) for (const cycle of [0, 2]) {
    // one step after the other, with a reload behind each
    let g = career();
    g.jobs.cycle = cycle;
    g.meta.ach = [...smaller];
    plan.forEach(([goal, reward], i) => {
      set[id](g, goal - 0.001);
      settle(g);
      assert.equal(g.jobs.money, 0, `${id}: nothing before ${goal}`);
      assert.deepEqual([at(g, id).done, at(g, id).got, at(g, id).reward], [i, false, reward * (1 + cycle * 0.25)]);
      assert.ok(at(g, id).progress > 0.99 && at(g, id).progress < 1);
      set[id](g, goal);
      settle(g);
      const pay = reward * (1 + cycle * 0.25), name = i ? `${id}-${i + 1}` : id;
      assert.equal(g.jobs.money, pay, `${id} step ${i + 1}`);
      assert.equal(g.stored.jobs.money, pay, 'the pay is saved together with the step');
      assert.equal(g.stored.meta.a.at(-1), name);
      assert.deepEqual([g.cards.length, g.cards[0].slice(2), g.coins], [1, [i + 1, 3, pay], [pay]]);
      assert.ok(g.cards[0][1].includes(goal.toLocaleString('en-US')), g.cards[0][1]);
      g = career(g.stored);
      settle(g);
      assert.deepEqual([g.jobs.money, g.cards], [pay, []], 'not again after a reload');
      g.jobs.money = 0;
    });
    assert.deepEqual([at(g, id).got, at(g, id).done, at(g, id).progress], [true, 3, 1]);

    // one event that passes two steps, and one that passes all three
    for (const from of [1, 0]) {
      const h = career();
      h.meta.ach = [...smaller, ...(from ? [id] : [])];
      set[id](h, plan[2][0]);
      settle(h);
      const sum = plan.slice(from).reduce((n, [, v]) => n + v, 0);
      assert.deepEqual([h.jobs.money, h.cards.length, h.cards[0].slice(2)], [sum, 1, [3, 3, sum]], `${id} from step ${from}`);
      assert.deepEqual(h.meta.ach.slice(smaller.length), [id, id + '-2', id + '-3']);
    }
  }

  // different medals reached together in a running career still come one at a time
  {
    const g = career();
    g.meta.ach = [...smaller];
    g.jobs.stats.dug = 400;
    g.jobs.stats.hauled = 250;
    g.meta.checkAchievements();
    assert.deepEqual([g.cards.length, g.jobs.money], [1, 4500]);
    g.meta.checkAchievements();
    assert.deepEqual([g.cards.length, g.jobs.money], [2, 9000]);
  }

  // an older save with 30 houses: everything at once, a few seconds into the game, with one message
  const first = ACHIEVEMENTS.map((a) => a.id).filter((id) => !['stars12', 'hardWish', 'perfectRow'].includes(id)); // that career never had a hard wish or a long row
  const old = () => {
    const g = career();
    Object.assign(g.jobs, { money: 1000, earned: 1600000, cycle: 5 });
    Object.assign(g.jobs.stats, { built: 30, dug: 820, hauled: 540, poured: 410, perfect: 140, bestValleyStars: 16 });
    g.meta.ach = [...first];
    const s = g.write();
    delete s.meta.ms;
    return s;
  };
  const owed = (4000 + 8000 + 3000 + 3000 + 3000 + 6000 + 20000 + 3000 + 6000) * 2.25;
  {
    const s = old();
    let g = career(s);
    for (let i = 0; i < 3; i++) g.meta.update(1);
    assert.deepEqual([g.cards, g.jobs.money], [[], 1000], 'not behind the welcome card');
    for (let i = 0; i < 30; i++) g.meta.update(1);
    flush();
    assert.deepEqual([g.cards, g.jobs.money, g.coins], [[[9, owed]], 1000 + owed, [owed]]);
    assert.deepEqual(g.stored.meta.a.slice(0, first.length), first, 'the ids of the first steps stay as they were');
    assert.equal(g.stored.jobs.money, 1000 + owed);
    g = career(g.stored);
    settle(g);
    assert.deepEqual([g.cards, g.jobs.money], [[], 1000 + owed]);
    // closed before the message: it is still owed, and still one message
    const early = career(s);
    early.meta.update(1);
    const again = career(early.write());
    settle(again);
    assert.deepEqual([again.cards, again.jobs.money], [[[9, owed]], 1000 + owed]);
  }

  // the real newValley() carries the steps over, and the doubled payout passes one only once
  {
    const g = career(old());
    settle(g);
    g.jobs.earned = 3999000;
    settle(g);
    const money = g.jobs.money;
    for (let i = 0; i < 2; i++) { // the payout, and the same again for the ad
      g.jobs.earned += 5000;
      settle(g);
    }
    assert.equal(g.jobs.money, money + 40000 * 2.25);
    let stored;
    const place = Object.getOwnPropertyDescriptor(globalThis, 'location');
    Object.defineProperty(globalThis, 'location', { value: { reload() {} }, configurable: true });
    const move = Object.assign(Object.create(Game.prototype), g, { tutorial: { serialize: () => ({}) }, save: { store: (d) => { stored = JSON.parse(JSON.stringify(d)); return true; } } });
    assert.equal(move.newValley(), true);
    if (place) Object.defineProperty(globalThis, 'location', place); else delete globalThis.location;
    const next = career(stored);
    settle(next);
    assert.deepEqual([next.jobs.cycle, next.jobs.money, next.cards], [6, g.jobs.money, []]);
  }

  // ---------- the menu and the result card ----------
  {
    const g = career(old());
    settle(g);
    const menus = Object.assign(Object.create(Menus.prototype), { game: g, bind() {}, findsHtml: () => '', dailyStrip: () => '', show(name, html) { this.html = html; } });
    menus.openMedals();
    const tiles = menus.html.split(/<div class="md(?=[" ])/).slice(1);
    assert.equal(tiles.length, ACHIEVEMENTS.length, 'a step is no tile of its own');
    const dug = tiles.find((x) => x.includes('Mole'));
    assert.match(dug, /^ part"><div class="md-ic t2">/);
    assert.match(dug, /Dig 1,000 m³.*class="t1".*class="t2".*class="".*2 of 3 steps done.*width:82%.*\+\$13,500/);
    assert.match(tiles.find((x) => x.includes('Street builder')), /^ got".*Finish 30 houses.*3 of 3 steps done/);
    assert.ok(!tiles.find((x) => x.includes('Laser eye')).includes('steps'));
    assert.match(menus.html, /31 of 45 medal steps done/);

    // hard wishes: the goal of the next step, in every language, and a career without any starts at zero
    const wish = (n) => {
      g.jobs.stats.hardWishes = n;
      settle(g);
      menus.openMedals();
      return menus.html.split(/<div class="md(?=[" ])/).find((x) => x.includes(t('Hard to please')));
    };
    for (const [id] of LANGS) {
      setLang(id);
      g.meta.ach = g.meta.ach.filter((a) => !a.startsWith('hardWish'));
      for (const [n, goal, done, width] of [[undefined, 1, 0, 0], [0, 1, 0, 0], [1, 3, 1, 33], [2, 3, 1, 67], [3, 5, 2, 60], [4, 5, 2, 80], [5, 5, 3]]) {
        const html = wish(n), text = html.match(/<\/b><span>(.*?)<\/span>/)[1];
        assert.equal(text, t('Hard client wishes fulfilled: {n}', { n: goal }), id);
        assert.ok(text.endsWith(': ' + goal), 'reads well for one as well: ' + text);
        assert.ok(html.includes(t('{a} of {b} steps done', { a: done, b: 3 })), `${id}, ${n} wishes`);
        assert.equal(html.match(/width:(\d+)%/)?.[1], width === undefined ? undefined : String(width));
      }
    }
    setLang('en');
    g.jobs.stats.hardWishes = 0;

    const row = () => menus.resultMeta().match(/res-medal">.*?<span>(.*?)<\/span>/)?.[1].replace(/<[^>]+>/g, '|');
    const J = g.jobs;
    J.plots.forEach((p, i) => { p.state = i < 5 ? 'done' : 'dig'; });
    J.stats.bestValleyStars = 15;
    J.valleyStars = 14;
    assert.equal(row(), '|Medals| · Dig 1,000 m³|820 m³ / 1,000 m³ · |+$13,500|');
    J.stats.dug = 799.9;
    assert.equal(row(), undefined, 'nothing that is not close');
    J.stats.dug = 999.97;
    assert.match(row(), /999\.9 m³ \/ 1,000 m³/, 'never rounded up to the goal');
    J.stats.dug = 1000; // reached: paid as soon as the card is closed
    J.earned = 3400000;
    assert.match(row(), /Earn \$4,000,000 in total\|\$3,400,000 \/ \$4,000,000/);
    J.stats.hardWishes = 4;
    g.meta.ach = g.meta.ach.filter((a) => a !== 'hardWish-3');
    J.earned = 1600000;
    assert.equal(row(), '|Medals| · Hard client wishes fulfilled: 5|4 / 5 · |+$13,500|', 'one hard wish short of gold');
    J.stats.hardWishes = 5;
    J.earned = 3400000;
    J.stats.hauled = 690;
    assert.match(row(), /Haul 700 m³/, 'the closest one');
    // eighteen stars: only while this valley can still get them
    J.earned = 1600000;
    J.stats.hauled = 540;
    J.stats.bestValleyStars = 17;
    assert.equal(row(), undefined);
    J.valleyStars = 15;
    assert.match(row(), /Finish a valley with 18 of 18 stars\|17 \/ 18/);
    J.plots[5].state = 'done';
    J.valleyStars = 17;
    assert.match(row(), /17 \/ 18/, 'the next valley can');
  }
} finally {
  globalThis.setTimeout = timer;
}
