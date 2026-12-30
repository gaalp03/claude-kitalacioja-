// Where every card of the menus leads: back to the menu it was opened from, or into the game. The real
// input, menus and game rules on a small stand-in DOM. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Meta, dayKey } from '../src/game/meta.js';
import { Input } from '../src/core/input.js';
import { Menus } from '../src/ui/menus.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { El, makeDocument } from './mini-dom.mjs';

const saved = new Map(), pad = { connected: true, axes: [0, 0, 0, 0], buttons: [] };
const realNow = performance.now;
const A = 0, B = 1, START = 9;
let clock = 1000;

const terrain = new Terrain();
terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });

function makeGame() {
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world: { terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    dirt: { receivers: new Set(), puff() {} }, rig: { shake: 0, mode: 'orbit', snap() {} },
    audio: { settings: {}, musicStarted: true, play() {}, applyVolumes() {}, setWorldPaused() {}, resume() {} },
    sdk: { active: false, happytime() {}, gameplayStart() { g.starts++; }, gameplayStop() {} }, starts: 0,
    hud: { toast() {}, refreshMeta() {}, banner() {}, floatMoney() {}, coinBurst() {}, glowMachine() {} }, hint() {}, resetFps() {},
    settings: { master: 0.8, sfx: 1, music: 0.5, radio: 0.5, quality: 'high', scheme: 'assist', hints: true, follow: true, lang: 'en' }, preferredQuality: 'high',
    applyQuality() {}, applyUpgrades() {}, applyPaint(id) { this.paint = id; }, newKit: {}, save: { mark() {}, write: () => true, saveSettings() {} },
    upgrades: {}, paint: 'yellow', ownedPaints: ['yellow'], vehicles: [], active: { type: 'truck' }, player: { pos: { x: 0, z: 0 } },
    tutorial: { restart() { g.trained = true; } }, recoverVehicle() { g.freed = true; }, nearestVehicle: () => null,
  });
  // the real map draws on canvases; this is how it opens and closes
  g.map = { open(back = null) { this.back = back; g.menus.cover('map'); }, close() { g.menus.uncover(this.back); } };
  g.jobs = new Jobs(g);
  g.meta = new Meta(g);
  g.jobs.start();
  g.meta.today = dayKey();
  g.meta.daily = { last: dayKey(), streak: 1, claimed: true };
  g.meta.makeJobs(dayKey());
  g.input = new Input(new El('canvas'));
  g.menus = new Menus(g);
  g.menus.box.view = 200;
  return g;
}

try {
  for (const [name, value] of Object.entries({
    window: new EventTarget(), document: makeDocument(), navigator: { getGamepads: () => [pad] }, location: { reload() {} },
  })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true });
  }
  performance.now = () => clock;
  const g = makeGame(), { input, menus } = g, { box, nav, wrap } = menus;
  const find = (id) => box.querySelector('#' + id), at = () => nav.el && nav.keyOf(nav.el);
  const frame = (n = 1) => {
    while (n--) {
      clock += 1000 / 60;
      input.update(-1);
      if (!g.paused) g.handleGlobalInput();
      else if (menus.open) g.handleMenuInput();
      input.endFrame();
      assert.equal(!!g.paused, !!menus.open, `paused exactly while a menu is open (${menus.open})`);
    }
  };
  const key = (code) => {
    for (const type of ['keydown', 'keyup']) globalThis.window.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { code }));
    frame(2);
  };
  const press = (i) => { pad.buttons[i] = { pressed: true, value: 1 }; frame(3); pad.buttons[i] = undefined; frame(2); };
  // the gamepad's first press after another device only brings the ring back; the bumper does nothing else in a menu
  const takePad = () => { press(4); assert.ok(nav.shown || !menus.open || menus.open === 'map', 'the gamepad is in use'); };
  const ownButton = () => find('m-back') || find('d-close'), arrow = menus.backButton;
  // the arrow at the top is there exactly when the card's own button is a way back, and named like it
  const arrowFits = (way, what) => {
    assert.equal(arrow.hidden, !way, 'arrow: ' + what);
    if (way) assert.equal(arrow.getAttribute('aria-label'), 'Back', what);
    assert.deepEqual(menus.header.children.map((e) => e.tagName), ['BUTTON', 'H2', 'BUTTON'], what);
    assert.ok(!nav.stops().includes(arrow), 'the gamepad does not step over it');
  };

  // name, its button in the pause menu, from the HUD, hotkey, label outside the pause menu
  const CARDS = [
    ['shop', 'm-shop', () => menus.openShop(), 'KeyO', 'Close'],
    ['help', 'm-help', () => menus.openHelp(), 'Slash', 'Got it'],
    ['daily', 'm-daily', () => menus.openDaily(), null, 'Back to work'],
    ['settings', 'm-settings', () => menus.openSettings(), null, 'Done'],
    ['medals', 'm-medals'],
    ['credits', 'm-credits'],
    ['map', 'm-map', () => g.map.open(), 'KeyM'],
  ];
  const WAYS = {
    arrow: () => arrow.click(),
    button: () => (menus.open === 'map' ? g.map.close() : ownButton().click()),
    close: () => (menus.open === 'map' ? g.map.close() : menus.dismissButton.click()),
    beside: () => wrap.dispatchEvent(new Event('click')),
    Esc: () => key('Escape'),
    B: () => { takePad(); press(B); },
  };

  // ---------- from the pause menu ----------
  for (const [name, id] of CARDS) for (const [way, leave] of Object.entries(WAYS)) {
    if (name === 'map' && (way === 'beside' || way === 'arrow')) continue; // it covers everything
    const what = `${name} from the pause menu, left with ${way}`;
    menus.openPause();
    arrowFits(false, 'pause menu');
    box.scrollTop = 120;
    const { scrollTop } = box;
    assert.ok(scrollTop > 0);
    g.starts = 0;
    find(id).click();
    assert.deepEqual([menus.open, box.scrollTop], [name, name === 'map' ? scrollTop : 0], what);
    if (name !== 'map') assert.deepEqual([ownButton().textContent, ownButton().classList.contains('back')], ['Back', true], what);
    if (name !== 'map') arrowFits(true, what);
    frame(3);
    leave();
    frame(2);
    if (way === 'button' || way === 'arrow' || way === 'B' || name === 'map') {
      assert.deepEqual([menus.open, box.scrollTop >= scrollTop && box.scrollTop - scrollTop <= 40, g.starts], ['pause', true, 0], what); // the ring may bring its button into view
      if (way === 'B') assert.equal(at(), 'id ' + id, 'the ring is on the button it came from');
      WAYS.Esc();
    }
    assert.deepEqual([menus.open, g.starts], [null, 1], what);
  }

  // ---------- from the HUD and with the hotkey: into the game as ever ----------
  for (const [name, , open, hotkey, label] of CARDS.filter((c) => c[2])) for (const start of [open, hotkey && (() => key(hotkey))].filter(Boolean)) for (const [way, leave] of Object.entries(WAYS)) {
    if (way === 'arrow' || name === 'map' && way === 'beside') continue;
    const what = `${name} ${start === open ? 'from the HUD' : 'with its key'}, left with ${way}`;
    start();
    assert.equal(menus.open, name, what);
    if (label) assert.deepEqual([ownButton().textContent, !!box.querySelector('.back')], [label, false], what);
    if (label) {
      arrowFits(false, what);
      arrow.click();
      assert.equal(menus.open, name, 'a hidden arrow does nothing');
    }
    leave();
    frame(2);
    assert.deepEqual([menus.open, g.paused], [null, false], what);
  }

  // ---------- with nothing but the gamepad, twice over ----------
  takePad();
  press(START);
  for (const id of ['m-shop', 'm-help', 'm-daily', 'm-medals', 'm-settings', 'm-credits']) for (const leave of [() => press(B), () => { nav.focus(ownButton()); press(A); }]) {
    nav.focus(find(id));
    const { scrollTop } = box;
    press(A);
    assert.equal(menus.open, id.slice(2));
    leave();
    assert.deepEqual([menus.open, at(), box.scrollTop], ['pause', 'id ' + id, scrollTop]);
  }
  press(B);
  assert.equal(menus.open, null);

  // ---------- what is done on a card does not lose the way back ----------
  const fromPause = (id) => { menus.openPause(); box.scrollTop = 120; find(id).click(); return () => { arrowFits(true, id); arrow.click(); assert.deepEqual([menus.open, box.scrollTop > 0], ['pause', true]); menus.close(); }; };
  let back = fromPause('m-shop');
  g.jobs.money = 1e6;
  g.jobs.plots[0].state = 'done';
  g.jobs.plots[0].addExtra = function () { this.extras++; };
  menus.close();
  back = fromPause('m-shop');
  box.querySelector('[data-up="engine"]').click();
  box.querySelector('[data-extra="A"]').click();
  box.querySelector('[data-paint="blue"]').click();
  assert.deepEqual([g.upgrades.engine, g.jobs.plots[0].extras, g.paint, menus.open, ownButton().textContent], [1, 1, 'blue', 'shop', 'Back']);
  back();
  g.jobs.plots[0].state = 'open';

  g.meta.jobs.list[0] = { id: 'dig', target: 10, base: 0, done: false };
  g.jobs.stats.dug = 0;
  back = fromPause('m-daily');
  find('d-swap').click();
  assert.deepEqual([g.meta.jobs.list[0].id, !!find('d-swap')], ['haul', false]);
  back();

  // a card behind a card: one step at a time, each to its own line
  for (const [first, line, second] of [['m-daily', 'd-career', 'career'], ['m-daily', 'd-medals', 'medals'], ['m-settings', 'm-credits', 'credits']]) {
    back = fromPause(first);
    box.scrollTop = 150;
    const { scrollTop } = box, name = menus.open;
    find(line).click();
    assert.deepEqual([menus.open, box.scrollTop], [second, 0]);
    arrowFits(true, second);
    arrow.click();
    assert.deepEqual([menus.open, box.scrollTop, ownButton().textContent], [name, scrollTop, 'Back']);
    back();
  }
  back = fromPause('m-settings');
  find('m-reset').click();
  assert.equal(menus.open, 'reset');
  arrowFits(false, 'the question before starting over');
  takePad();
  press(B);
  assert.deepEqual([menus.open, ownButton().textContent], ['settings', 'Back']);
  back();

  // ---------- while an ad is pending nothing leads away, afterwards it does again ----------
  g.meta.daily.claimed = false;
  g.sdk.active = true;
  let over;
  g.showRewardedAd = () => new Promise((done) => { over = done; });
  back = fromPause('m-daily');
  find('d-double').click();
  assert.deepEqual([menus.payoutPending, arrow.disabled], [true, true]);
  arrow.click();
  arrow.onclick(); // even past the disabled button
  assert.equal(menus.open, 'daily');
  over(false);
  await new Promise((done) => setTimeout(done, 5));
  assert.deepEqual([menus.payoutPending, arrow.disabled], [false, false]);
  g.adPending = true;
  arrow.click();
  assert.equal(menus.open, 'daily');
  g.adPending = false;
  back();
  g.sdk.active = false;
  g.meta.daily.claimed = true;

  // ---------- these still go on with the game ----------
  fromPause('m-help');
  find('m-train2').click();
  assert.deepEqual([menus.open, g.trained], [null, true]);
  menus.openPause();
  find('m-free').click();
  assert.deepEqual([menus.open, g.freed], [null, true]);
  g.meta.daily.claimed = false;
  fromPause('m-daily');
  const { money } = g.jobs;
  find('d-claim').click();
  assert.deepEqual([menus.open, g.jobs.money > money, g.meta.canClaimDaily()], [null, true, false]);
  assert.equal(g.paused, false);
} finally {
  performance.now = realNow;
  for (const [name, d] of saved) if (d) Object.defineProperty(globalThis, name, d); else delete globalThis[name];
}
