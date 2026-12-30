// "Graphics set to low" on a slow computer: the preset drops as quickly as ever, but the message waits until
// the first minute of the career is over and nothing else is on screen. Then it comes once, with the preset in
// use by then. Through the real Game.frame(), watchdog, training card, banner, menus and ads.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene } from 'three';
import { El, makeDocument } from './mini-dom.mjs';

const saved = new Map(), nop = () => {};
const LOW = 'Graphics set to low', MEDIUM = 'Graphics set to medium';

try {
  for (const [name, value] of Object.entries({ window: new EventTarget(), document: makeDocument(), navigator: { getGamepads: () => [] }, location: { reload() {} } })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, writable: true, configurable: true });
  }
  const { Game } = await import('../src/game/game.js');
  const { Jobs } = await import('../src/game/jobs.js');
  const { Tutorial } = await import('../src/game/tutorial.js');
  const { Input } = await import('../src/core/input.js');
  const { Menus } = await import('../src/ui/menus.js');
  const { Hud } = await import('../src/ui/hud.js');

  const quiet = () => new Proxy({}, { get: () => nop });

  // Seated in the excavator at the first pit. training: the card is up; playTime: s of the career so far.
  function boot({ playTime = 0, training = false, quality = 'high' } = {}) {
    globalThis.window = Object.assign(new EventTarget(), { matchMedia: () => ({ matches: true }) });
    globalThis.document = makeDocument();
    document.body.append(new El('div', { id: 'ui' }));
    const at = (x, z) => ({ x, z }), said = [], steps = [];
    const g = Object.assign(Object.create(Game.prototype), {
      said, steps, scene: new Scene(), world: { terrain: { heightAt: () => 0, flush: nop } }, dirt: quiet(), sky: quiet(), post: quiet(), birds: quiet(),
      rig: { yaw: 0, update: nop }, audio: { settings: {}, play: nop, applyVolumes: nop, setWorldPaused: nop, resume: nop, update: nop },
      sdk: { active: false, gameplayStart: nop, gameplayStop: nop }, save: { update: nop, mark: nop, saveSettings: nop }, meta: { update: nop }, uploads: { update: nop },
      step: nop, cameraInput: nop, updateCabView: nop, watchStuck: nop, showNewKit: nop, updateGroundLod: nop, handleGlobalInput: nop, handleMenuInput: nop,
      focusInfo: () => ({ pos: at(0, 0) }), debugCam: true, last: 0, now: 0, playTime, camera: null, settings: { quality, scheme: 'assist' }, preferredQuality: quality,
      upgrades: {}, vehicles: [], player: { pos: at(30, 30) }, partyStarts: () => false,
      truck: { type: 'truck', pos: at(8, 0), y: 0, soil: 0, capacity: 8, load() { return this.soil; }, canTip: () => false, toWorld: () => at(8, 0) },
      mixer: { type: 'mixer', pos: at(20, 0), load: 0, capacity: 6 }, crane: { type: 'crane', pos: at(60, 0), mode: 'drive', outrig: 0, load: null, speed: 0 },
      excavator: { type: 'excavator', pos: at(0, 0), mode: 'dig', controlScheme: 'assist', capacity: 1, fill: 0, predictsCatch: () => false, assist: { state: 'idle', auto: false, start: nop, endRow: nop } },
    });
    g.applyQuality = (q) => { steps.push([+(g.now / 1000).toFixed(1), q]); g.resetFps(); };
    g.stepDown = g.lowerTo; // the wait for shaders: tools/step-down-test.mjs
    const plot = { state: 'dig', def: at(2, 0), dug: 0, digTarget: 10, spoil: 0, spoilTarget: 8.2, poured: 0, pourTarget: 5 };
    g.jobs = Object.assign(Object.create(Jobs.prototype), { game: g, current: 0, plots: [plot], starters: [], stats: { lifted: 0 }, money: 0, payMultiplier: () => 1, waypoint: () => null, update: nop });
    g.active = g.excavator;
    g.input = new Input(new El('canvas'));
    g.menus = new Menus(g);
    const bannerEl = new El('div');
    bannerEl.innerHTML = '<div class="b-title"></div><div class="b-text"></div>';
    g.hud = Object.assign(Object.create(Hud.prototype), {
      game: g, root: new El('div'), bannerEl, bannerTimer: 0, news: [], newsWait: 0, cardUp: null,
      update(dt) { this.updateNews(dt); }, toast: (text) => said.push([+(g.now / 1000).toFixed(1), text]), refreshMeta: nop,
    });
    g.tutorial = new Tutorial(g);
    g.tutorial.off = !training;
    g.resetFps();
    g.updatePause();
    return g;
  }
  const run = (g, seconds, fps, each) => {
    for (let i = 0; i < Math.round(seconds * fps); i++) { g.now += 1000 / fps; g.frame(g.now); each?.(); }
  };
  const texts = (g) => g.said.map(([, text]) => text);
  const near = (a, b, what) => assert.ok(Math.abs(a - b) <= 0.21, `${what}: ${a} s instead of ${b} s`);
  // as before this message waited: two crawling seconds after one to settle, for each step
  const dropped = (g) => {
    assert.deepEqual(g.steps.map(([, q]) => q), ['medium', 'low']);
    near(g.steps[0][0], 3, 'medium');
    near(g.steps[1][0], 6, 'low');
  };
  const card = () => !!document.body.querySelector('.tut')?.classList.contains('show');

  // ---------- a new career at 15 FPS, with the training ----------
  let g = boot({ training: true });
  run(g, 20, 15);
  dropped(g);
  assert.ok(card());
  g.truck.soil = 1; // the first scoop is in the truck
  run(g, 100, 15, () => assert.ok(card(), 'one card follows the other'));
  assert.deepEqual(texts(g), [], 'nothing while a card is up, also after the first minute');
  g.tutorial.off = true; // skipped
  run(g, 0.3, 15);
  assert.deepEqual(texts(g), [], 'not over the card while it fades out');
  run(g, 0.7, 15);
  assert.deepEqual(texts(g), [LOW], 'one message for two steps, with the preset in use');
  run(g, 60, 15);
  assert.equal(g.said.length, 1, 'only once');

  // ---------- without a card: the first minute of a career, however it is spread over visits ----------
  for (const playTime of [0, 40]) {
    g = boot({ playTime });
    run(g, 70, 15);
    dropped(g);
    assert.deepEqual(texts(g), [LOW]);
    near(g.said[0][0], 60 - playTime, 'after the first minute');
  }

  // ---------- a returning player ----------
  g = boot({ playTime: 900, quality: 'medium' });
  run(g, 30, 15);
  assert.deepEqual(g.said, [[g.steps[0][0], LOW]], 'at once');
  near(g.said[0][0], 3, 'low');

  // ---------- a banner, a medal card and a handover go first ----------
  g = boot({ playTime: 900 });
  g.hud.banner('Welcome back', '', 8);
  run(g, 7.8, 15);
  dropped(g);
  assert.deepEqual(texts(g), []);
  run(g, 1.2, 15);
  assert.deepEqual(texts(g), [LOW]);
  for (const [set, clear] of [
    [(g) => { g.hud.cardUp = { time: 0, in: true, el: new El('div') }; }, (g) => { g.hud.cardUp = null; }],
    [(g) => { g.updateHandover = nop; g.handovers = [{ plot: {} }]; }, (g) => { g.handovers = []; }],
    [(g) => { g.adPending = true; }, (g) => { g.adPending = false; }],
  ]) {
    g = boot({ playTime: 900, quality: 'medium' });
    run(g, 2.5, 15);
    set(g);
    run(g, 2, 15);
    assert.deepEqual([g.settings.quality, texts(g)], ['low', []]);
    clear(g);
    run(g, 1, 15);
    assert.deepEqual(texts(g), [LOW]);
  }

  // ---------- choosing a preset by hand makes the message moot ----------
  for (const pick of ['low', 'medium', 'high']) {
    g = boot();
    run(g, 10, 15);
    dropped(g);
    g.menus.openSettings();
    g.setSetting('quality', pick);
    g.menus.close();
    run(g, 80, 60);
    assert.deepEqual([g.settings.quality, texts(g)], [pick, []]);
  }
  // other settings do not, and a later drop from the chosen preset is news again
  g = boot();
  run(g, 10, 15);
  g.setSetting('follow', true);
  run(g, 60, 60);
  assert.deepEqual(texts(g), [LOW]);
  g.setSetting('quality', 'high');
  run(g, 3.2, 15);
  assert.deepEqual(texts(g), [LOW, MEDIUM]);

  // ---------- menus and ads neither lose nor repeat it ----------
  for (const before of [true, false]) { // the break comes before or after the message
    g = boot({ playTime: before ? 50 : 900, quality: 'medium' });
    run(g, 5, 15);
    assert.equal(g.settings.quality, 'low');
    assert.deepEqual(texts(g), before ? [] : [LOW]);
    const count = g.said.length, { playTime } = g;
    g.menus.openSettings();
    run(g, 90, 15);
    g.menus.close();
    g.setPaused(true);
    run(g, 5, 15);
    g.setPaused(false);
    g.sdk.active = true;
    for (const type of ['midgame', 'rewarded']) {
      g.sdk.requestAd = async (_, ad) => { run(g, 0.2, 15); ad.start(); run(g, 30, 15); ad.end(); return true; };
      await g.showAd(type);
    }
    assert.equal(g.said.length, count, 'nothing behind a menu or an ad');
    assert.ok(g.playTime - playTime < 1, 'and the first minute does not go on there');
    run(g, 60, 15);
    assert.deepEqual(texts(g), [LOW]);
  }
} finally {
  for (const [name, d] of saved) if (d) Object.defineProperty(globalThis, name, d); else delete globalThis[name];
}
console.log('graphics message passed');
