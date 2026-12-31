// The picture on a training card that asks for one press of one key is a button: a click does what the key
// does, and nothing where the key would do nothing or the card asks for more than that.
// Real valley, input, card and menus' lock. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { setMaxListeners } from 'node:events';
import { makeDocument, El } from './mini-dom.mjs';

const DT = 1 / 60, saved = {}, pad = { connected: false, buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] };
let timers = [];
for (const [name, value] of Object.entries({
  window: new EventTarget(), document: Object.assign(new EventTarget(), makeDocument()), navigator: { getGamepads: () => [pad] },
  setTimeout: (run) => timers.push(run),
})) {
  saved[name] = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
}
try {
  const { boot } = await import('./stand-world.mjs');
  const { Input } = await import('../src/core/input.js');
  const { Tutorial } = await import('../src/game/tutorial.js');
  setMaxListeners(0, window); // one card after the other
  document.body.append(new El('div', { id: 'ui' }));
  const g = boot(), J = g.jobs, { excavator, truck, mixer, crane } = g, { plot } = J;
  const shops = [], entered = [];
  g.finds = null;
  g.playTime = 10;
  g.touch = false;
  g.hud = { fade() {}, toast() {}, goal: { id: 'engine' }, banner() {}, cardGone() {}, floatMoney() {}, coinBurst() {}, glowMachine() {} };
  g.audio = { play() {}, setWorldPaused() {} };
  Object.assign(g.sdk, { gameplayStart() {}, gameplayStop() {} });
  g.resetFps = () => {};
  g.menus = { open: null, openShop: (id) => shops.push(id), openPause() {} };
  g.input = new Input(new EventTarget());
  const enter = g.enterVehicle;
  g.enterVehicle = function (v, quiet) { entered.push(v.type); return enter.call(this, v, quiet); };
  g.tutorial = new Tutorial(g);

  truck.load = () => 3; // m³, worth a trip
  // the part of Game.frame() that matters here; the ground, the pit and the slab stay as they are
  const frame = (n = 1) => {
    while (n--) {
      g.input.update(g.vehicles.indexOf(g.switching || g.active));
      if (!g.paused) {
        g.handleGlobalInput();
        crane.update(DT, g.active === crane ? g.input : null);
        g.tutorial.update(DT);
      }
      g.input.endFrame();
    }
  };
  const fade = () => { for (const run of timers.splice(0)) run(); };
  const tut = () => document.body.querySelector('.tut');
  const has = (c) => tut().classList.contains(c);
  const click = () => tut().querySelector('.tut-g').click();
  const key = (code) => { for (const type of ['keydown', 'keyup']) window.dispatchEvent(Object.assign(new Event(type), { code })); };

  // state of the job for each card, and the machine the player sits in
  const dig = () => { plot.state = 'dig'; };
  const pour = () => { plot.state = 'pour'; plot.poured = 0; };
  const cure = () => { plot.state = 'cure'; };
  const STEPS = {
    totruck: { code: 'Digit2', state: dig, seat: excavator, to: 'truck' },
    upgrade: { code: 'KeyO', state: () => { pour(); J.money = 1e5; }, seat: truck },
    mixer: { code: 'Digit3', state: () => { pour(); J.money = 0; }, seat: truck, to: 'mixer' },
    crane: { code: 'Digit4', state: cure, seat: mixer, to: 'crane' },
    setup: { code: 'Tab', state: cure, seat: crane },
  };
  // a fresh card of step `id`, everything before it done
  function show(id, { state, seat }, device = 'keyboard') {
    fade();
    g.menus.open = null;
    g.menuPaused = g.adPaused = false;
    g.updatePause();
    g.input.reset();
    pad.connected = device === 'gamepad';
    g.touch = device === 'touch';
    g.input.startWith(device);
    state();
    crane.resetTools();
    crane.mode = 'drive';
    crane.speed = 0;
    g.active = seat;
    tut()?.remove();
    const T = g.tutorial = new Tutorial(g);
    for (const s of T.steps) { if (s.id === id) break; T.done.add(s.id); }
    frame(12);
    assert.equal(T.cur?.id, id);
    shops.length = entered.length = 0;
  }
  const result = () => {
    frame();
    fade();
    frame(12); // the card looks again every 0.15 s
    return { seat: g.active?.type, mode: crane.mode, shops: [...shops], entered: [...entered], card: tut().className, done: g.tutorial.done.size };
  };
  const nothing = (what, go) => {
    const was = { seat: g.active?.type, mode: crane.mode };
    go();
    assert.ok(!g.switching, what);
    const now = result();
    assert.deepEqual([now.seat, now.mode, now.shops, now.entered], [was.seat, was.mode, [], []], what);
  };

  for (const [id, step] of Object.entries(STEPS)) {
    show(id, step);
    assert.ok(has('press') && !has('repeat') && !has('blocked'), id + ': a button, not lit');
    key(step.code);
    const byKey = result();
    show(id, step);
    g.input.hasPlayed = false;
    click();
    assert.ok(g.input.hasPlayed && g.input.lastDevice === 'keyboard');
    assert.deepEqual(result(), byKey, id + ': the click does what the key does');
    if (step.to) assert.deepEqual([byKey.seat, byKey.entered], [step.to, [step.to]], id);
    else if (id === 'upgrade') assert.deepEqual(byKey.shops, ['engine'], 'the upgrades open at the goal');
    else assert.equal(byKey.mode, 'work');

    // both clicks before a frame, a frame apart, and one after the fade
    for (const gap of [0, 1, 5]) {
      show(id, step);
      click();
      frame(gap);
      if (id === 'upgrade' && gap) { g.menus.open = 'shop'; g.updatePause(); } // as the real menu does
      click();
      const twice = result();
      if (id === 'upgrade') assert.equal(twice.shops.length, 1, 'opened once');
      else assert.deepEqual([twice.seat, twice.mode, twice.entered], [byKey.seat, byKey.mode, byKey.entered], `${id}: double click, ${gap} frames apart`);
    }

    if (step.to) {
      show(id, step);
      click();
      result();
      assert.ok(has('ok') && !has('press'), id + ': green check');
      g.active = step.seat; // back in the old seat, where the key would work again
      entered.length = 0;
      nothing(id + ': during the green check', click);
    }
    show(id, step);
    g.tutorial.okTimer = 0.5;
    nothing(id + ': any green check', click);
    show(id, step);
    g.setPaused(true);
    nothing(id + ': paused', click);
    g.setPaused(false);
    nothing(id + ': and not made up for afterwards', () => {});
    show(id, step);
    g.menus.open = 'help';
    g.updatePause();
    nothing(id + ': another menu', click);
    show(id, step);
    click();
    g.menus.open = 'map';
    g.updatePause(); // opened before the next frame
    g.menus.open = null;
    g.updatePause();
    nothing(id + ': a menu in between', () => {});
    show(id, step);
    g.tutorial.off = true;
    nothing(id + ': training skipped', click);

    for (const device of ['touch', 'gamepad']) {
      show(id, step, device);
      assert.ok(!has('press'), `${id}: ${device} card unchanged`);
      nothing(`${id}: ${device}`, click);
    }
  }

  // ---------- a step that is not possible yet ----------
  show('setup', { ...STEPS.setup, seat: truck });
  assert.ok(has('blocked') && !has('press'));
  nothing('in another machine', click);
  show('setup', STEPS.setup);
  crane.mode = 'work'; // already on its way, the card still up
  nothing('outriggers going down', click);
  show('setup', STEPS.setup);
  crane.speed = 2;
  nothing('still rolling: refused like the key', click);

  // ---------- the same keys in the middle of another step ----------
  show('plant', { state: pour, seat: truck });
  assert.ok(has('press') && !has('repeat'), 'back to the mixer');
  click();
  assert.equal(result().seat, 'mixer');
  entered.length = 0;
  assert.ok(!has('press'), 'driving: the card lets the mouse through');
  nothing('driving to the plant', click);

  // ---------- several keys, or keys to hold ----------
  for (const [id, state, seat] of [['haul', dig, truck], ['tip', dig, truck], ['pour', pour, mixer], ['park', cure, crane]]) {
    if (id === 'pour') mixer.load = 6;
    show(id, { state, seat });
    assert.ok(!has('press'), id + ': click-through');
    nothing(id, click);
  }
  console.log('keys on the cards passed');
} finally {
  for (const name in saved) if (saved[name]) Object.defineProperty(globalThis, name, saved[name]); else delete globalThis[name];
}
