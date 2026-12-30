// A finished valley leads into the next one: the card in the HUD, on the result screen and in the pause
// menu shows the right look, pay and colours, only while all six plots are done, and starting asks once.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Meta } from '../src/game/meta.js';
import { Input } from '../src/core/input.js';
import { Hud } from '../src/ui/hud.js';
import { Menus } from '../src/ui/menus.js';
import { nextValley } from '../src/ui/valley-card.js';
import { houseSketch } from '../src/ui/blueprint.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { LOOKS } from '../src/world/looks.js';
import { streetPlots } from '../src/world/layout.js';
import { DESIGNS } from '../src/game/designs.js';
import { mats, setHouseColors } from '../src/world/materials.js';
import { makeDocument } from './mini-dom.mjs';

const saved = new Map();
const pad = { connected: true, axes: [0, 0, 0, 0], buttons: [] };
const css = (hex) => '#' + hex.toString(16).padStart(6, '0');
const colors = () => Object.keys(LOOKS[0].house).map((k) => mats()[k].color.getHex());
const count = (html, s) => html.split(s).length - 1;

function makeGame(cycle) {
  const terrain = new Terrain();
  terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world: { terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, burst() {}, clearConfetti() {} },
    audio: { play() {} }, rig: { shake: 0 }, sdk: { active: false, happytime() {} }, hint() {}, setPaused() {},
    upgrades: {}, paint: 'yellow', ownedPaints: ['yellow'], vehicles: [], active: null, player: { pos: { x: 0, z: 0 } },
    recovered: 0, recoverVehicle() { this.recovered++; }, tried: 0, saves: true, newValley() { this.tried++; return this.saves; },
  });
  g.jobs = new Jobs(g);
  g.jobs.cycle = cycle;
  g.meta = new Meta(g);
  setHouseColors(LOOKS[cycle % LOOKS.length].house);
  g.jobs.start();
  const el = () => ({ hidden: true, innerHTML: '' });
  g.hud = Object.assign(Object.create(Hud.prototype), { game: g, contractEl: { hidden: false }, valleyEl: el(), toast() {}, floatMoney() {}, coinBurst() {}, banner(...said) { this.said = said; } });
  // the dialog box: buttons exist when the markup has them
  const box = { html: '', buttons: {}, querySelectorAll: () => [], querySelector(sel) { return this.html.includes(`id="${sel.slice(1)}"`) ? this.buttons[sel] ??= { focus() {}, click() { this.onclick({}); }, textContent: '', insertAdjacentHTML(_, h) { box.failed = h; } } : null; } };
  g.menus = Object.assign(Object.create(Menus.prototype), {
    game: g, open: null, box, nav: {}, wrap: { classList: { add() {}, remove() {} } },
    show(name, html) { this.open = name; box.html = html; box.buttons = {}; box.failed = ''; },
  });
  return g;
}

try {
  for (const [name, value] of Object.entries({
    window: new EventTarget(), navigator: { getGamepads: () => [pad] },
    document: makeDocument(), location: { reload() {} },
  })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true });
  }

  let career = { plots: [], stats: {} };
  for (const [score, prior, best] of [[13, 0, 13], [12, 13, 13], [15, 13, 15]]) {
    const g = makeGame(0), { jobs, menus } = g;
    jobs.restore(career);
    assert.equal(jobs.valleyStars, 0);
    assert.equal(jobs.stats.bestValleyStars, prior);
    for (const [i, p] of jobs.plots.entries()) {
      const total = p.phases.reduce((n, phase) => n + phase.elements.length, 0);
      const perfect = i < score - 12 ? total : Math.ceil(total / 2);
      jobs.fastForward(p, { pf: Array(perfect).fill(1) }, true);
      jobs.completePlot(p);
      if (jobs.plot) assert.equal(jobs.stats.bestValleyStars, prior);
    }
    const { plot, pay, bonus } = g.handovers.at(-1);
    g.sdk.active = true;
    menus.watchAd = async () => true;
    menus.openResult(plot, pay, bonus);
    await menus.box.querySelector('#m-double').onclick({});
    menus.openResult(plot, pay, bonus);
    assert.ok(menus.box.html.includes(`Valley stars ${score}/18 · Previous best ${prior || '—'}`));
    const restored = makeGame(0).jobs;
    restored.restore(JSON.parse(JSON.stringify(jobs.serialize())));
    assert.equal(restored.valleyStars, score);
    assert.equal(restored.priorBest, prior);
    assert.equal(restored.stats.bestValleyStars, best);
    g.tutorial = { serialize: () => ({}) };
    g.save = { store(data) { career = structuredClone(data.jobs); return true; } };
    assert.equal(Game.prototype.newValley.call(g), true);
    assert.equal(career.stats.bestValleyStars, best);
  }

  // ---------- client wishes: a career record that only a full run of five can set ----------
  career = { plots: [], stats: {} };
  // wishes fulfilled, plots without one (started before wishes existed), record before and after
  for (const [fulfilled, missing, prior, best] of [[3, 2, 0, 0], [4, 0, 0, 4], [4, 0, 4, 4], [3, 2, 4, 4], [5, 0, 4, 5], [2, 0, 5, 5], [5, 0, 5, 5]]) {
    const total = 5 - missing, record = best > prior;
    const label = `${fulfilled}/${total} after ${prior}`;
    let g = makeGame(0);
    g.jobs.restore(career);
    assert.deepEqual(g.jobs.valleyWishes, { done: 0, total: 0, record: false }, label);
    for (let i = 0; i < 6; i++) {
      const { jobs } = g, p = jobs.plots[i];
      const wish = p.wish; // fastForward builds the house, the wish stays as assigned
      assert.equal(!!wish, i > 0, label);
      jobs.fastForward(p, { pf: Array(40).fill(1) }, true);
      if (i && i <= missing) p.wish = null;
      else if (wish) jobs.resolveWish(p, i - missing <= fulfilled);
      jobs.completePlot(p);
      const seen = Math.max(0, i - missing), done = Math.min(fulfilled, seen), last = i === 5;
      // the next plot's open wish is not part of the count yet
      assert.deepEqual(jobs.valleyWishes, { done, total: seen, record: last && record }, `${label}: plot ${p.id}`);
      assert.equal(jobs.stats.bestValleyWishes, last ? best : prior, `${label}: plot ${p.id}`);
      const { plot, pay, bonus } = g.handovers.at(-1);
      g.menus.openResult(plot, pay, bonus);
      const html = g.menus.box.html;
      assert.equal(html.includes(`Client wish ${done}/${seen}</span>`), !!p.wish, `${label}: beside the payout`);
      assert.equal(html.includes('Client wishes'), last, `${label}: the comparison waits for the last plot`);
      assert.equal(html.includes('New record!'), last && record, label);
      if (last) {
        assert.ok(html.includes(`Client wishes ${fulfilled}/${total} · `), label);
        assert.ok(html.includes(`Previous best ${prior ? prior + '/5' : '—'}</span></strong>`), label);
      }
      // reload after every handover: nothing may add up over the valley
      const save = JSON.parse(JSON.stringify(g.jobs.serialize()));
      g = makeGame(0);
      g.jobs.restore(save);
      assert.deepEqual(g.jobs.valleyWishes, { done, total: seen, record: last && record }, `${label}: reload`);
      assert.deepEqual([g.jobs.priorWishes, g.jobs.stats.bestValleyWishes], [prior, last ? best : prior], `${label}: reload`);
    }
    g.tutorial = { serialize: () => ({}) };
    g.save = { store(data) { career = structuredClone(data.jobs); return true; } };
    assert.equal(Game.prototype.newValley.call(g), true);
    assert.equal(career.stats.bestValleyWishes, best, label);
  }
  // a damaged record is dropped, and a career from before the record starts without one
  for (const bad of [undefined, null, -1, 6, 2.5, '5']) {
    const { jobs } = makeGame(0);
    jobs.restore({ plots: [], stats: { bestValleyWishes: bad }, priorWishes: 9 });
    assert.deepEqual([jobs.stats.bestValleyWishes, jobs.priorWishes], [0, 0]);
  }

  for (const [cycle, title, pay, now] of [[0, 'Summer noon', 125, 100], [2, 'Golden hour', 175, 150]]) {
    const g = makeGame(cycle), { hud, menus } = g, next = LOOKS[(cycle + 1) % LOOKS.length].house;
    g.input = new Input(new EventTarget());
    const label = `valley ${cycle + 1}`;
    for (const p of g.jobs.plots) {
      assert.equal(nextValley(g), null, `${label}: plot ${p.id} is open`);
      hud.refreshValley();
      assert.deepEqual([hud.valleyEl.hidden, !!hud.contractEl.hidden], [true, false]);
      menus.openPause();
      assert.ok(!menus.box.html.includes('m-valley'), `${label}: no offer in the pause menu yet`);
      menus.openValley();
      assert.equal(menus.open, 'pause', 'and no way in');
      menus.close();
      g.jobs.fastForward(p, { ph: 3, el: [] }, true);
      g.jobs.completePlot(p);
      const before = g.jobs.plot;
      assert.equal(nextValley(g), null, 'not during the celebration either');
      const { plot, pay: paid, bonus } = g.handovers.shift();
      menus.openResult(plot, paid, bonus);
      assert.equal(menus.box.html.includes('m-valley'), !before, `${label}: result of plot ${p.id}`);
      if (before) menus.close();
    }

    // ---------- all six are done: the same card in all three places ----------
    const kept = colors();
    const first = g.jobs.plots[0], { wallMat, roofMat } = first.design, there = DESIGNS[streetPlots(1)[0].design];
    const result = menus.box.html;
    menus.openPause();
    hud.refreshValley();
    assert.deepEqual([hud.valleyEl.hidden, hud.contractEl.hidden], [false, true], 'the card takes the place of the contract');
    for (const [where, html] of [['hud', hud.valleyEl.innerHTML], ['result', result], ['pause', menus.box.html]]) {
      assert.ok(html.includes(`<b>${title}</b>`), `${label} ${where}: look`);
      assert.ok(html.includes(`<b>${pay}%</b> (now ${now}%)`), `${label} ${where}: pay`);
      assert.ok(html.includes('Next valley · Sunny Cottage</em>'), `${label} ${where}: the first house over there`);
      assert.ok(html.includes('Cash, machines and upgrades come along'), `${label} ${where}: luggage`);
      assert.equal(html.includes('Unlocks <b>level 3</b> for your machines'), cycle === 0, `${label} ${where}: news of the second valley only`);
      if (where === 'hud') continue;
      const card = html.slice(html.indexOf('house-card valley'), html.indexOf('m-valley'));
      for (const m of [there.wallMat, there.roofMat]) {
        assert.ok(card.includes(`fill:${css(next[m])}"`), `${label} ${where}: next ${m}`);
        assert.ok(!card.includes(`fill:${css(mats()[m].color.getHex())}"`), `${label} ${where}: not today's ${m}`);
      }
      assert.equal(count(card, '<polygon'), count(card, 'class="on"'), 'the drawn house is finished');
    }
    assert.deepEqual(colors(), kept, 'the houses that stand keep their colours');
    assert.deepEqual(kept, Object.values(LOOKS[cycle % LOOKS.length].house));
    assert.ok(houseSketch(first).includes(`fill:${css(mats()[wallMat].color.getHex())}"`), 'and so do their own drawings');
    menus.close();
    g.focusNextPlot();
    assert.deepEqual(hud.said.slice(0, 2), ['Valley complete!', `Every plot is built. The next valley is waiting: ${title}.`]);

    // ---------- starting asks once; "Keep playing" leads back to where the question came from ----------
    menus.openValley();
    assert.equal(menus.open, 'valley');
    assert.equal(g.tried, 0);
    menus.dismiss();
    assert.equal(menus.open, null);
    menus.openPause();
    menus.box.querySelector('#m-valley').click();
    assert.equal(menus.open, 'valley');
    menus.box.querySelector('#m-no').click();
    assert.deepEqual([menus.open, menus.nav.key], ['pause', 'id m-valley'], 'back on the line it was opened from');
    menus.close();
    menus.openResult(first, 100, 10);
    menus.box.querySelector('#m-valley').click();
    menus.dismiss();
    assert.equal(menus.open, 'result', 'the result, its ad and its way on are still there');
    assert.ok(menus.box.html.includes('+$100'));
    menus.box.querySelector('#m-valley').click();
    g.saves = false;
    menus.box.querySelector('#m-start').click();
    assert.deepEqual([g.tried, menus.open], [1, 'valley']);
    assert.match(menus.box.failed, /Could not save your progress/);
    menus.close();
  }

  // ---------- keyboard and gamepad reach it from the HUD ----------
  const g = makeGame(0);
  g.input = new Input(new EventTarget());
  g.menus = new Menus(g);
  g.menus.box.view = 360;
  const frame = () => { // the part of Game.frame() that reads the buttons
    g.input.update();
    if (!g.menus.open) g.handleGlobalInput();
    else g.handleMenuInput();
    g.input.endFrame();
    g.input.setPaused(!!g.menus.open);
  };
  const key = (code) => { for (const type of ['keydown', 'keyup']) globalThis.window.dispatchEvent(Object.assign(new Event(type), { code })); frame(); };
  const press = (i) => { pad.buttons[i] = { pressed: true, value: 1 }; frame(); frame(); pad.buttons[i] = null; frame(); };
  const holdBack = () => { pad.buttons[8] = { pressed: true, value: 1 }; frame(); g.input.backSince -= 700; frame(); pad.buttons[8] = null; frame(); };
  key('KeyN');
  press(8);
  assert.deepEqual([g.menus.open, g.recovered], [null, 0], 'while a plot is open, N does nothing and a tap on Back frees no machine');
  holdBack();
  assert.deepEqual([g.menus.open, g.recovered], [null, 1], 'holding Back still does');
  g.jobs.current = g.jobs.plots.length;
  key('KeyN');
  assert.equal(g.menus.open, 'valley');
  key('Escape');
  assert.equal(g.menus.open, null);
  press(8);
  assert.deepEqual([g.menus.open, g.recovered, g.tried], ['valley', 1, 0]);
  assert.ok(g.menus.wrap.classList.contains('pad') && g.menus.dismissButton.querySelector('.pb-B'), 'the question shows B for the way back');
  assert.equal(g.menus.box.querySelector('.pad-focus').id, 'm-start', 'and the ring on the start button');
  press(1);
  assert.deepEqual([g.menus.open, g.tried], [null, 0]);
  press(8);
  press(0);
  assert.equal(g.tried, 1);
  g.menus.close();
  frame();
  g.stuck = true;
  press(8);
  assert.deepEqual([g.menus.open, g.recovered], [null, 2], 'a stuck machine comes first');
  key('KeyR');
  assert.deepEqual([g.menus.open, g.recovered], [null, 3], 'R is always the rescue');
  // the HUD names the control of the device in use
  g.input.lastDevice = 'gamepad';
  g.hud.refreshValley();
  assert.match(g.hud.valleyEl.innerHTML, /data-pad="8"/);
  g.input.lastDevice = 'keyboard';
  g.hud.refreshValley();
  assert.match(g.hud.valleyEl.innerHTML, /data-codes="KeyN"/);
  g.touch = true;
  g.input.lastDevice = 'touch';
  g.hud.refreshValley();
  assert.doesNotMatch(g.hud.valleyEl.innerHTML, /data-codes|data-pad/);
  g.input.lastDevice = 'keyboard';
  g.hud.refreshValley();
  assert.match(g.hud.valleyEl.innerHTML, /data-codes="KeyN"/, 'a tablet with a keyboard');
  g.input.lastDevice = 'gamepad';
  g.hud.refreshValley();
  assert.match(g.hud.valleyEl.innerHTML, /data-pad="8"/);
} finally {
  setHouseColors(LOOKS[0].house);
  for (const [name, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete globalThis[name];
  }
}
