// Help, the close button and the two turning hints name the controls in the player's hands: keys with this
// keyboard's letters, gamepad buttons, or the buttons on the screen. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { setMaxListeners } from 'node:events';
import { makeDocument } from './mini-dom.mjs';

const saved = new Map();
const swap = (name, value) => {
  if (!saved.has(name)) saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
};
const nop = () => {};
try {
  let pads = [];
  swap('document', makeDocument());
  swap('window', Object.assign(new EventTarget(), { innerWidth: 390, innerHeight: 844 }));
  swap('navigator', { getGamepads: () => pads });
  const { Input, deviceInUse } = await import('../src/core/input.js');
  const { setLang, t, LANGS } = await import('../src/core/i18n.js');
  const { Menus } = await import('../src/ui/menus.js');
  const { SMOOTH_HELP } = await import('../src/ui/touch-help.js');
  const { TouchControls } = await import('../src/ui/touch.js');
  const { Jobs } = await import('../src/game/jobs.js');

  // ---------- which device ----------
  const canvas = document.createElement('canvas');
  setMaxListeners(0, window, document, canvas); // one menu and one set of buttons per language
  const input = new Input(canvas);
  const g = { input, touch: true, settings: { byHand: 'simple' }, hints: [], hint: (s) => g.hints.push(s), setPaused: (on) => input.setPaused(on), renderer: { domElement: canvas }, tutorial: null };
  const key = (code, letter) => window.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { code, key: letter }));
  const padDown = (i) => { pads = [{ connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 16 }, (_, n) => ({ pressed: n === i, value: 0 })) }]; input.update(); };
  assert.equal(deviceInUse({ input, touch: false }), 'keyboard');
  input.startWith('touch');
  assert.equal(deviceInUse(g), 'touch', 'a phone starts with its touch controls');
  key('KeyW', 'w');
  assert.equal(deviceInUse(g), 'keyboard', 'a tablet gets the keys once one is used');
  input.setTouchAxis('move', 0, 1);
  assert.equal(deviceInUse(g), 'touch');
  input.setTouchAxis('move', 0, 0);
  padDown(0);
  assert.equal(deviceInUse(g), 'gamepad');
  pads = [];
  input.update();
  assert.equal(deviceInUse(g), 'touch', 'gamepad unplugged: back to the screen');
  assert.equal(deviceInUse({ input, touch: false }), 'keyboard', 'no touch controls on the screen, none in the text');

  // ---------- Help and hints ----------
  const jobs = Object.assign(Object.create(Jobs.prototype), { game: g, plots: [{ state: 'pour' }], current: 0 });
  g.mixer = { aimAdvice: () => 'left' }; // the formwork is in the chute's reach
  const hints = () => {
    g.hints.length = 0;
    jobs.notifiedWaste = false;
    jobs.onConcreteWasted(0.1);
    jobs.onRelease({ plot: { checkSlot: () => ({ ok: false, dist: 1, dyaw: 1 }), addCollider: nop } });
    assert.equal(g.hints.length, 2);
    return [...g.hints];
  };
  const plain = (html) => html.replace(/<[^>]*>/g, ''), timing = (key) => t('On Auto, press {key} just as the ring turns green: the next scoop is faster.', { key });
  const names = (root) => root.querySelectorAll('.hb').map((b) => b.textContent);
  for (const [lang] of LANGS) for (const byHand of ['simple', 'pro']) {
    setLang(lang);
    g.settings.byHand = byHand;
    const menus = new Menus(g), what = `${lang} ${byHand}`;
    const help = () => { menus.openHelp(); const html = menus.box; menus.close(); return html; };

    // every name and icon the touch controls ever show, machine by machine
    const ui = new TouchControls(g), seen = new Set();
    const look = (a, near = false) => {
      g.active = a;
      g.nearestVehicle = () => near;
      ui.update();
      for (const b of ui.root.querySelectorAll('button')) if (b.style.display !== 'none') seen.add(b.querySelector('span').textContent);
      for (const id of ['#t-lbl-l', '#t-lbl-r']) seen.add(ui.root.querySelector(id).textContent);
    };
    look(null, true);
    for (const mode of ['drive', 'dig']) for (const controlScheme of mode === 'dig' ? ['assist', byHand] : ['assist']) for (const auto of [false, true]) look({ type: 'excavator', mode, controlScheme, fill: 0, assist: { auto } });
    for (const autoTip of ['', 'up']) look({ type: 'truck', autoTip, canTip: () => false });
    look({ type: 'mixer' });
    for (const mode of ['drive', 'work']) for (const load of [null, {}]) look({ type: 'crane', mode, controlScheme: byHand, load });
    seen.delete('');
    seen.add(t('Auto') + t('Manual')); // the switch of the HUD

    input.startWith('touch');
    const touch = help(), text = touch.textContent;
    assert.equal(touch.querySelectorAll('kbd').length + touch.querySelectorAll('.kc').length, 0, what + ': no keycaps');
    assert.doesNotMatch(text, /Q \/ E|\bEsc\b|\bTab\b|\bLB\b|[{}]|undefined/, what);
    assert.deepEqual([...new Set(names(touch))].sort(), [...seen].sort(), what + ': exactly the names on the screen');
    assert.ok(menus.wrap.classList.contains('by-touch'), 'no Esc label');
    for (const h of hints()) assert.doesNotMatch(h, /Q \/ E|\bLB\b|[{}]/, what);
    assert.ok(hints()[1].includes(t('Turn')), what + ': the name on the turn buttons');

    const tip = touch.querySelectorAll('.krow').filter((r) => r.textContent.includes(plain(t('Tap <b>SCOOP</b> just as the ring turns green: the next scoop is faster.'))));
    assert.equal(tip.length, 1, what + ': timing');
    assert.ok(tip[0].textContent.toLowerCase().includes(t('Scoop').toLowerCase()), what + ': the name on the button');

    assert.deepEqual(touch.querySelectorAll('.help-tip').map((x) => x.textContent), [t(SMOOTH_HELP)], what);

    input.lastDevice = 'gamepad';
    const pad = help();
    assert.deepEqual(pad.querySelectorAll('.help-tip').map((x) => x.textContent), [timing('A'), t(SMOOTH_HELP)], what);
    assert.ok(pad.textContent.includes('LB / RB') && !names(pad).length, what);
    assert.ok(!menus.wrap.classList.contains('by-touch'));
    for (const h of hints()) assert.ok(h.includes('LB / RB') && !/[{}]/.test(h), what + ': ' + h);

    input.lastDevice = 'keyboard';
    for (const [layout, pair] of [[null, 'Q / E'], [new Map([['KeyQ', 'a'], ['KeyW', 'z'], ['KeyA', 'q'], ['KeyE', 'e']]), 'A / E']]) {
      input.layoutMap = layout;
      const keys = help();
      assert.equal(keys.querySelectorAll('kbd').length, 74, what + ': keyboard Help');
      assert.deepEqual(keys.querySelectorAll('.help-tip').map((x) => x.textContent), [timing(input.keyLabel('Space')), t(SMOOTH_HELP)], what);
      assert.equal(keys.querySelector('[data-code="KeyQ"]').textContent, pair[0]);
      assert.ok(!names(keys).length && !menus.wrap.classList.contains('by-touch'));
      for (const h of hints()) assert.ok(h.includes(pair) && !/[{}]/.test(h), what + ': ' + h);
    }
    input.layoutMap = null;
  }
} finally {
  const { setLang } = await import('../src/core/i18n.js');
  setLang('en');
  for (const [name, d] of saved) d ? Object.defineProperty(globalThis, name, d) : delete globalThis[name];
}
