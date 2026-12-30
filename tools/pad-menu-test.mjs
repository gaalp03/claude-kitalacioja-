// The menus with nothing but a gamepad: a simulated pad drives the real input, menus and game rules on a
// small stand-in DOM. Run from tools/input-test.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Meta } from '../src/game/meta.js';
import { Input } from '../src/core/input.js';
import { formatMoney } from '../src/core/util.js';
import { Menus } from '../src/ui/menus.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { El, makeDocument } from './mini-dom.mjs';

const saved = new Map(), pad = { connected: true, axes: [0, 0, 0, 0], buttons: [] };
const realNow = performance.now;
const A = 0, B = 1, START = 9, UP = 12, DOWN = 13, LEFT = 14, RIGHT = 15;
let clock = 1000;

function makeGame() {
  const terrain = new Terrain();
  terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world: { terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, burst() {}, clearConfetti() {} }, rig: { shake: 0, mode: 'orbit', snap() {} },
    audio: { settings: {}, musicStarted: true, play() {}, applyVolumes() {}, setWorldPaused() {}, resume() {} },
    sdk: { active: false, happytime() {}, gameplayStart() {}, gameplayStop() {}, requestAd: () => new Promise((r) => { g.adDone = r; }) },
    hud: { toast() {}, refreshMeta() {}, banner() {}, floatMoney() {}, coinBurst() {}, glowMachine() {} }, hint() {}, resetFps() {}, focusNextPlot() { this.wentOn = true; },
    settings: { master: 0.8, sfx: 1, music: 0.5, quality: 'high', scheme: 'assist', hints: true, follow: true, lang: 'en' }, preferredQuality: 'high',
    applyQuality(q) { this.applied = q; }, applyUpgrades() {}, newKit: {}, save: { mark() {}, write: () => true, saveSettings(s) { g.stored = s; } },
    upgrades: {}, paint: 'yellow', ownedPaints: ['yellow'], vehicles: [], active: null, player: { pos: { x: 0, z: 0 } },
    tutorial: { restart() {} }, recoverVehicle() {}, nearestVehicle: () => null, newValley() { this.started = true; return true; }, resetProgress() { this.wiped = true; },
  });
  g.jobs = new Jobs(g);
  g.meta = new Meta(g);
  g.jobs.start();
  g.input = new Input(new El('canvas'));
  g.menus = new Menus(g);
  g.menus.box.view = 360;
  return g;
}

try {
  const reloads = [];
  for (const [name, value] of Object.entries({
    window: new EventTarget(), document: makeDocument(), navigator: { getGamepads: () => [pad] }, location: { reload: () => reloads.push(1) },
  })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true });
  }
  performance.now = () => clock;
  const g = makeGame(), { input, menus, meta } = g, { nav, box, wrap } = menus;
  let acted = 0;
  // the part of Game.frame() that reads the controls
  const frame = (n = 1) => {
    while (n--) {
      clock += 1000 / 60;
      input.update(g.vehicles.indexOf(g.switching || g.active));
      if (!g.adPaused) {
        if (!g.paused) { g.handleGlobalInput(); if (input.pressed('action') || input.down('action')) acted++; }
        else if (menus.open) g.handleMenuInput();
      }
      input.endFrame();
    }
  };
  const hold = (i) => { pad.buttons[i] = { pressed: true, value: 1 }; };
  const free = (i) => { pad.buttons[i] = undefined; };
  const press = (i) => { hold(i); frame(3); free(i); frame(2); };
  const at = () => nav.el && nav.keyOf(nav.el);
  const go = (key, dir = DOWN) => { for (let i = 0; at() !== key; i++) { assert.ok(i < 40, `${key} not reached in ${menus.open}, at ${at()}`); press(dir); } };
  const rings = () => box.querySelectorAll('.pad-focus').length;
  const mouse = (type = 'pointermove', props = {}) => globalThis.window.dispatchEvent(Object.assign(new Event(type), { pointerType: 'mouse', movementX: 4, movementY: 0, ...props }));
  const visible = (el) => { const r = el.getBoundingClientRect(), v = box.getBoundingClientRect(); return r.top >= v.top && r.bottom <= v.bottom; };

  // Fleet selection runs through Game.callMachine, including its real fade timer.
  const Y = 3;
  const fleet = ['excavator', 'truck', 'mixer', 'crane'].map(type => ({ type, doorWorld: () => ({ x: 0, z: 0 }) }));
  let exits = 0;
  g.vehicles = fleet;
  g.active = fleet[0];
  g.hud.fade = () => {};
  g.player.setPosition = () => {};
  g.nearestVehicle = () => fleet[0];
  g.enterVehicle = v => { g.active = v; };
  g.exitVehicle = switching => { if (!switching) exits++; g.active = null; };
  const select = () => { hold(Y); frame(23); assert.equal(input.fleetIndex, fleet.indexOf(g.active)); };
  const release = () => { free(Y); frame(); };
  const finish = async i => {
    assert.equal(g.switching, fleet[i]);
    await new Promise(resolve => setTimeout(resolve, 300));
    assert.equal(g.active, fleet[i]);
  };
  select();
  press(RIGHT);
  release();
  await finish(1);
  select();
  pad.axes = [1, 1, 1, 1];
  frame(8);
  assert.equal(input.fleetIndex, 2);
  assert.deepEqual(input.axis('move'), { x: 0, y: 0 });
  assert.deepEqual(input.axis('tool'), { x: 0, y: 0 });
  pad.axes.fill(0);
  frame();
  press(RIGHT);
  g.callMachine(fleet[2]);
  release();
  await finish(3);
  select();
  press(RIGHT);
  release();
  await finish(0);
  assert.equal(exits, 0);
  press(Y);
  assert.equal(g.active, null);
  press(Y);
  assert.equal(g.active, fleet[0]);
  assert.equal(exits, 1);
  select();
  press(LEFT);
  press(B);
  release();
  assert.equal(g.rig.mode, 'orbit');
  assert.equal(g.switching, null);
  select();
  press(RIGHT);
  press(START);
  assert.equal(input.fleetIndex, null);
  press(START);
  release();
  assert.equal(g.switching, null);
  assert.equal(g.active, fleet[0]);
  g.active = null;
  g.vehicles = [];
  delete g.enterVehicle;
  delete g.exitVehicle;
  g.nearestVehicle = () => null;

  // ---------- pause -> shop: buy with the pad, the ring stays on the row ----------
  frame(2);
  press(START);
  assert.deepEqual([menus.open, at(), rings(), wrap.classList.contains('pad')], ['pause', 'id m-resume', 1, true]);
  go('id m-shop');
  g.jobs.money = 2600;
  press(A);
  assert.deepEqual([menus.open, at()], ['shop', 'up engine'], 'the first one that can be paid');
  hold(A);
  frame(60);
  assert.deepEqual([g.upgrades, g.jobs.money, at()], [{ engine: 1 }, 600, 'up engine'], 'a held A buys once');
  free(A);
  frame(2);
  assert.ok(nav.el.disabled, 'the second level costs too much now');
  press(A);
  assert.deepEqual([g.upgrades, g.jobs.money], [{ engine: 1 }, 600]);
  // the whole list can be read, whatever it costs; each row comes into view
  const rows = new Set();
  for (let i = 0; i < 20; i++) { press(DOWN); rows.add(at()); assert.ok(visible(nav.el), `${at()} in view`); }
  assert.ok(rows.has('up boom') && rows.has('paint gold') && rows.has('id m-back'), [...rows].join());
  assert.equal(at(), 'id m-back');
  // ---------- the shop's shortcuts and the balance beside its title ----------
  {
    const cash = () => menus.header.querySelector('.cash').textContent, parts = () => menus.bar.querySelectorAll('button').map((b) => b.dataset.go);
    const LB = 4, RB = 5, J = g.jobs, was = J.money;
    assert.deepEqual([cash(), parts()], ['$600', ['upgrades', 'paint']], 'no houses before the first handover');
    press(RB);
    assert.ok(at().startsWith('paint ') && visible(nav.el), at());
    press(LB);
    assert.ok(at().startsWith('up ') && visible(nav.el), at());
    press(LB);
    assert.ok(at().startsWith('up '), 'nothing before the first part');
    menus.close();
    J.plots.forEach((p) => { p.oldState = p.state; p.state = 'done'; });
    J.money = 50000;
    menus.openShop(null, null, () => menus.openPause());
    frame(2);
    assert.deepEqual(parts(), ['upgrades', 'houses', 'paint']);
    press(RB);
    assert.equal(at(), 'extra A');
    press(RB);
    press(RB);
    assert.ok(at().startsWith('paint '), 'two presses past 36 colours');
    go('paint orange');
    press(A);
    const left = J.money;
    assert.ok(left < 50000 && g.paint === 'orange');
    assert.deepEqual([cash(), at(), rings()], [formatMoney(left), 'paint orange', 1]);
    press(LB);
    press(A);
    assert.ok(J.money < left && J.plots[0].extras === 1);
    assert.deepEqual([cash(), at()], [formatMoney(J.money), 'extra A']);
    // the shortcuts are also a row of buttons between the close button and the list
    press(LB);
    for (let i = 0; i < 20 && !at()?.startsWith('go '); i++) press(UP);
    press(UP);
    assert.equal(nav.el, menus.dismissButton);
    press(DOWN);
    assert.equal(at(), 'go upgrades');
    press(RIGHT);
    press(RIGHT);
    press(RIGHT);
    assert.equal(at(), 'go paint');
    press(A);
    assert.ok(at().startsWith('paint '));
    // Q and E do the same for the keyboard, with modifiers they belong to the browser
    const gone = [], goToPart = menus.goToPart;
    menus.goToPart = (id) => gone.push(id);
    box.scrollTop = 0;
    for (const props of [{ code: 'KeyE' }, { code: 'KeyQ' }, { code: 'KeyE', ctrlKey: true }, { code: 'KeyE', repeat: true }]) globalThis.window.dispatchEvent(Object.assign(new Event('keydown'), props));
    assert.deepEqual(gone, ['houses', 'upgrades']);
    menus.goToPart = goToPart;
    menus.close();
    assert.equal(menus.open, null);
    globalThis.window.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyE' }));
    J.plots.forEach((p) => { p.state = p.oldState; p.extras = 0; });
    J.money = was;
    g.applyPaint?.('yellow');
    frame(2);
    press(START);
    assert.equal(menus.bar, null, 'other cards have no shortcuts');
    go('id m-shop');
    press(A);
    go('id m-back');
  }
  // held down: one step, a pause, then a steady repeat
  press(UP);
  const from = at();
  let steps = 0, last = from;
  hold(UP);
  for (let i = 0; i < 60; i++) { frame(); if (at() !== last) { steps++; last = at(); if (steps === 1) assert.equal(i, 0); } }
  free(UP);
  assert.ok(steps >= 5 && steps <= 8, `${steps} steps in a second`);
  frame(2);
  // ---------- B goes back, then leaves; neither it nor A reaches the machine ----------
  press(B);
  assert.deepEqual([menus.open, at()], ['pause', 'id m-shop']);
  const seen = acted;
  hold(B);
  frame(1);
  assert.equal(menus.open, null);
  frame(20);
  assert.ok(!input.down('camera'), 'the B that closed the menu does not switch the camera');
  free(B);
  frame(2);
  press(START);
  assert.equal(at(), 'id m-resume', 'every menu starts on its main button');
  hold(A);
  frame(40);
  assert.deepEqual([menus.open, acted], [null, seen], 'A on Resume does nothing in the game while it stays down');
  free(A);
  frame(2);
  press(A);
  assert.ok(acted > seen, 'the next A works as always');

  // ---------- a stuck machine: freed from the button beside Resume, whatever the menu offers ----------
  let freed = 0;
  g.recoverVehicle = () => { freed++; };
  const order = () => box.querySelectorAll('button').map((el) => el.id);
  for (const claimed of [false, true]) {
    meta.daily.claimed = claimed;
    freed = 0;
    g.active = fleet[0];
    press(START);
    assert.deepEqual([at(), order().slice(0, 2), order().includes('strip-claim')], ['id m-resume', ['m-resume', 'm-free'], !claimed]);
    press(RIGHT);
    assert.equal(at(), 'id m-free');
    press(LEFT);
    assert.equal(at(), 'id m-resume');
    press(RIGHT);
    press(DOWN);
    assert.equal(at(), claimed ? 'id m-map' : 'id strip-claim', 'and on down the menu');
    go('id m-free', UP);
    hold(A);
    frame(60);
    assert.deepEqual([menus.open, freed], [null, 1], 'a held A frees it once');
    free(A);
    frame(2);
    g.active = null;
    press(START);
    assert.ok(!order().includes('m-free'), 'nothing to free on foot');
    press(RIGHT);
    assert.equal(at(), 'id m-resume', 'and no gap where it would be');
    press(START);
    assert.equal(menus.open, null);
  }

  // ---------- daily bonus and medals ----------
  press(START);
  go('id m-daily');
  meta.daily.claimed = false;
  meta.daily.streak = Math.max(1, meta.daily.streak);
  const bonus = meta.dailyBonus(), before = g.jobs.money;
  assert.ok(bonus > 0);
  press(A);
  assert.deepEqual([menus.open, at()], ['daily', 'id d-claim']);
  press(A);
  assert.deepEqual([menus.open, meta.canClaimDaily(), g.jobs.money >= before + bonus], [null, false, true]);
  press(START);
  go('id m-daily');
  press(RIGHT);
  assert.equal(at(), 'id m-medals', 'and sideways to the button beside it');
  press(A);
  assert.deepEqual([menus.open, at(), box.scrollTop], ['medals', 'id m-back', 0], 'the list starts at its top');
  const tiles = box.querySelectorAll('.md'), read = new Set();
  for (let i = 0; i < 40; i++) { for (const m of tiles) if (visible(m)) read.add(m); press(DOWN); }
  assert.equal(read.size, tiles.length, 'every medal comes into view');
  press(B);
  assert.deepEqual([menus.open, at()], ['pause', 'id m-medals'], 'B goes back');
  press(B);
  assert.equal(menus.open, null);

  // ---------- settings: volume, graphics, language ----------
  press(START);
  go('id m-settings');
  press(A);
  assert.equal(at(), 'id m-back');
  go('key master', UP);
  press(LEFT);
  press(LEFT);
  assert.equal(g.settings.master, 0.7);
  hold(RIGHT);
  frame(180);
  free(RIGHT);
  frame(2);
  assert.deepEqual([g.settings.master, g.stored.master], [1, 1], 'held to the end of the scale');
  go('key quality');
  hold(LEFT);
  frame();
  clock += 900; // the new preset takes a moment to set up
  frame();
  free(LEFT);
  frame(2);
  assert.deepEqual([g.applied, g.stored.quality], ['medium', 'medium'], 'one push, one step, also across a slow frame');
  press(LEFT);
  press(LEFT);
  assert.equal(g.applied, 'low', 'and stays at the end');
  press(A);
  assert.equal(g.applied, 'medium', 'A takes the next choice');
  go('key lang', UP);
  press(DOWN);
  press(UP);
  press(RIGHT);
  const lang = nav.el;
  assert.notEqual(lang.value, 'en');
  press(DOWN);
  assert.deepEqual([lang.value, g.settings.lang], ['en', 'en'], 'a language only looked at is not taken');
  press(UP);
  press(RIGHT);
  const wanted = lang.value;
  press(A);
  assert.equal(g.settings.lang, wanted);
  // the stick works like the D-pad, one step per push
  go('key master');
  pad.axes[1] = 0.9;
  frame(10);
  pad.axes[1] = 0;
  frame(2);
  assert.equal(at(), 'key sfx');
  // starting over is never one careless press away
  go('id m-credits');
  press(RIGHT);
  assert.equal(at(), 'id m-reset');
  press(A);
  assert.deepEqual([menus.open, at()], ['reset', 'id m-no']);
  press(RIGHT);
  assert.equal(at(), 'id m-yes');
  press(B);
  assert.deepEqual([menus.open, g.wiped], ['settings', undefined]);

  // ---------- mouse, keys and touch take over ----------
  mouse('pointermove', { movementX: 0 });
  frame();
  assert.equal(rings(), 1, 'the page moving under the mouse is no use of the mouse');
  for (const use of [() => mouse(), () => mouse('pointerdown', { pointerType: 'touch' }), () => mouse('keydown', { code: 'KeyX' })]) {
    use();
    frame();
    assert.deepEqual([rings(), wrap.classList.contains('pad')], [0, false]);
    press(A);
    assert.deepEqual([rings(), at(), menus.open], [1, 'id m-back', 'settings'], 'the first press only shows the ring again');
  }
  press(START);
  assert.equal(menus.open, null);
  mouse('keydown', { code: 'KeyP' });
  mouse('keyup', { code: 'KeyP' });
  frame(2);
  assert.deepEqual([menus.open, rings(), wrap.classList.contains('pad')], ['pause', 0, false], 'no ring for the keyboard');
  menus.close();
  frame(2);

  // ---------- a stick that is still driving moves nothing in the menu that pops up ----------
  g.sdk.active = true;
  const plot = g.jobs.plots[0];
  pad.axes[1] = -1;
  hold(A);
  frame(5);
  menus.openResult(plot, 1000);
  frame(10);
  assert.deepEqual([menus.open, at()], ['result', 'id m-next']);
  free(A);
  frame();
  press(A);
  assert.equal(menus.open, 'result', 'an A meant for the machine does not skip the result');
  frame(60);
  assert.equal(at(), 'id m-next');
  pad.axes[1] = 0;
  frame(2);
  // ---------- nothing can be pressed while the ad is pending ----------
  go('id m-double', UP);
  press(A);
  assert.equal(g.adPending, true);
  for (const i of [A, B, START, UP, DOWN, A]) press(i);
  assert.deepEqual([menus.open, g.wentOn], ['result', undefined]);
  g.adDone(true);
  const cash = g.jobs.money;
  await new Promise((r) => setImmediate(r));
  assert.equal(g.jobs.money, cash + 1000);
  frame(2);
  assert.equal(at(), 'id m-next', 'then the way on has the focus');
  hold(A);
  frame(1);
  await new Promise((r) => setImmediate(r));
  const quiet = acted;
  frame(20);
  assert.deepEqual([menus.open, g.wentOn, acted], [null, true, quiet]);
  free(A);
  frame(2);
  // the calendar's ad
  meta.daily.claimed = false;
  menus.openDaily();
  frame(2);
  // the career card and back to its line, with B and with the button
  for (const leave of [() => press(B), () => { go('id m-back'); press(A); }]) {
    go('id d-career');
    press(A);
    assert.equal(menus.open, 'career');
    for (let i = 0; i < 12; i++) press(DOWN);
    assert.ok(box.scrollTop + box.clientHeight >= box.high - 1, 'read to the end');
    leave();
    assert.deepEqual([menus.open, at(), visible(nav.el), rings()], ['daily', 'id d-career', true, 1]);
  }
  go('id d-claim', UP);
  go('id d-double');
  press(A);
  for (const i of [B, UP, A, START]) press(i);
  assert.deepEqual([menus.open, meta.canClaimDaily()], ['daily', true]);
  g.adDone(false);
  await new Promise((r) => setImmediate(r));
  frame(2);
  assert.equal(at(), 'id d-claim');
  press(B);

  // ---------- unplugged in a menu ----------
  press(START);
  pad.connected = false;
  frame();
  assert.deepEqual([rings(), menus.open], [0, 'pause']);
  menus.close();
  await new Promise((r) => setTimeout(r, 150));
  assert.equal(reloads.length, 1, 'only the confirmed language restarts the game');
} finally {
  performance.now = realNow;
  for (const [name, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete globalThis[name];
  }
}
