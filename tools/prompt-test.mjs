// The prompts above the machine panel and the camera message name the controls in the player's hands: the key
// with this keyboard's letter, the gamepad button, or the button on the screen. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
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
  swap('window', Object.assign(new EventTarget(), { innerWidth: 844, innerHeight: 390 }));
  swap('navigator', { getGamepads: () => pads });
  const { Input } = await import('../src/core/input.js');
  const { setLang, t, LANGS } = await import('../src/core/i18n.js');
  const { Hud } = await import('../src/ui/hud.js');
  const { Game } = await import('../src/game/game.js');

  const input = new Input(document.createElement('canvas'));
  const toasts = [], promptEl = document.createElement('div');
  const g = Object.assign(Object.create(Game.prototype), {
    input, touch: true, stuck: false, vehicles: [], nearestVehicle: () => ({ type: 'excavator' }),
    rig: { mode: 'orbit', snap: nop }, jobs: { plot: { stand: {} }, truckWanted: true, truckAtYard: () => true, pickupCandidate: () => ({}) },
    hud: { toast: (title, sub) => toasts.push({ title, sub }) },
  });
  Object.defineProperty(g, 'valleyReady', { value: false });
  const hud = Object.assign(Object.create(Hud.prototype), { game: g, promptEl });
  const crane = (load, h) => ({ type: 'crane', mode: 'work', outrig: 1, load, hud: () => h });

  // the real ways to change hands
  const use = {
    keyboard: () => window.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { code: 'KeyW', key: 'w' })),
    gamepad: () => { pads = [{ connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 16 }, (_, n) => ({ pressed: n === 5, value: 0 })) }]; input.update(); pads[0].buttons[5].pressed = false; },
    touch: () => { input.setTouchAxis('move', 0, 1); input.setTouchAxis('move', 0, 0); },
  };
  // what is on the screen, the key, the gamepad button and the texts
  const CASES = [
    ['get in', null, 'F', 'Y', () => t('Get in the {name}', { name: t('Excavator') })],
    ['stuck', { type: 'truck', stuck: true }, 'R', 'Back', () => t('Stuck? <b>Free the machine</b>')],
    ['next digging spot', { type: 'excavator', mode: 'dig', controlScheme: 'assist', assist: { movesOn: true } }, 'Space', 'A', () => t('Move to the next digging spot'), () => t('Tap SCOOP to move to the next digging spot')],
    ['yellow outline', { type: 'excavator', mode: 'dig', controlScheme: 'pro' }, 'Tab', 'X', () => t('Drive to the yellow outline'), () => t('Tap DRIVE and go to the yellow outline')],
    ['truck comes back', { type: 'truck' }, '1', 'Y', () => t('To the excavator - the crew brings the truck'), () => t('Tap EXCAVATOR - the crew brings the truck')],
    ['hook on', crane(null), 'Space', 'A', () => t('Hook on'), () => t('Tap HOOK to hook on')],
    ['release', crane({}, { slot: { ok: true } }), 'Space', 'A', () => t('Release - it fits!'), () => t('Tap RELEASE - it fits!')],
    ['put down', crane({}, { resting: true }), 'Space', 'A', () => t('Put it down - not in place yet'), () => t('Not in place yet - tap RELEASE to put it down')],
  ];
  const plain = (html) => html.replace(/<[^>]+>/g, '');
  const show = (a) => { g.active = a; g.stuck = !!a?.stuck; hud.updatePrompt(); return hud._prompt; };

  for (const [lang] of LANGS) {
    setLang(lang);
    for (const [name, a, cap, button, text, tap = text] of CASES) {
      const what = `${lang} ${name}`;
      show(a);
      // every change of hands, with the prompt left standing
      for (const device of ['keyboard', 'gamepad', 'touch', 'gamepad', 'keyboard', 'touch', 'keyboard']) {
        use[device]();
        const html = show(a), glyphs = [...promptEl.querySelectorAll('.kc'), ...promptEl.querySelectorAll('.pb')].map((el) => el.textContent);
        assert.deepEqual(glyphs, device === 'touch' ? [] : [device === 'gamepad' ? button : cap], `${what}, ${device}`);
        assert.equal(promptEl.querySelectorAll('.kc').length, device === 'keyboard' ? 1 : 0, `${what}, ${device}: keycaps`);
        assert.ok(html.includes(device === 'touch' ? tap() : text()), `${what}, ${device}: ${html}`);
        assert.doesNotMatch(html, /[{}]|undefined/, what);
        assert.equal(!!promptEl.querySelector('#rescue'), name === 'stuck', what);
      }
    }

    // the message after a change of camera
    g.stuck = false;
    g.active = { type: 'truck', mode: 'drive' };
    const camera = (device) => {
      use[device]();
      input.endFrame();
      input.pressedSet.add('camera');
      toasts.length = 0;
      g.handleGlobalInput();
      input.pressedSet.clear();
      assert.equal(toasts.length, 1);
      assert.doesNotMatch(toasts[0].sub, /[{}]|undefined|class="kc/, lang);
      return toasts[0].sub;
    };
    assert.equal(camera('touch'), t('tap CAMERA to switch'));
    assert.match(camera('gamepad'), /data-pad="1">B</, lang);
    assert.equal(camera('keyboard'), t('press {key} to switch', { key: 'C' }), lang);
    input.layoutMap = new Map([['KeyC', 'j']]);
    assert.equal(camera('keyboard'), t('press {key} to switch', { key: 'J' }), lang + ': the letter on this keyboard');
    input.layoutMap = null;
    if (lang === 'en') assert.equal(plain(camera('keyboard')), 'press C to switch');
  }

  // the key on the Auto / Manual switch
  {
    hud.digEl = Object.assign(document.createElement('button'), { setAttribute: nop });
    hud.digEl.append(...['ds-k', 'ds-o', 'ds-o'].map((c) => Object.assign(document.createElement('span'), { className: c })));
    g.active = { type: 'excavator', mode: 'dig', manual: false };
    const label = () => { hud.updateDigSwitch(); return hud.digEl.children[0].textContent; };
    for (const [device, text] of [['touch', ''], ['keyboard', 'T'], ['gamepad', 'L3'], ['touch', '']]) {
      use[device]();
      assert.equal(label(), text, device + ' on the switch');
    }
    g.touch = false;
    assert.equal(label(), 'T', 'a computer with a touch screen');
    g.touch = true;
  }
  // a phone's own keys are no keyboard
  use.touch();
  for (const code of ['', 'AudioVolumeUp', 'BrowserBack']) {
    window.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { code, key: 'Unidentified' }));
    assert.equal(input.lastDevice, 'touch', code);
  }

  // the machine bar: 1 - 4 for keys, Y for the gamepad, and the marks that show them on touch layouts
  {
    const machines = ['excavator', 'truck', 'mixer', 'crane'].map((type) => ({ type }));
    const bar = Object.assign(Object.create(Hud.prototype), { game: g, fleetEl: document.createElement('div') });
    const was = g.vehicles;
    g.vehicles = machines;
    bar.buildFleet();
    const look = () => { bar.updateFleet(); return [bar.fleetEl.className, machines.map((v) => v._fleetKey.textContent).join('')]; };
    for (const touch of [true, false]) for (const device of ['keyboard', 'gamepad', 'touch', 'keyboard', 'touch', 'gamepad']) {
      g.touch = touch;
      use[device]();
      const expect = device === 'gamepad' ? ['on-pad', 'YYYY'] : [touch && device === 'touch' ? '' : 'on-keys', '1234'];
      assert.deepEqual(look(), expect, `machine bar, ${touch ? 'tablet' : 'computer'}, ${device}`);
    }
    g.touch = true;
    g.vehicles = was;
  }

  // a computer never talks of buttons it does not show, whatever touched it last
  setLang('en');
  g.touch = false;
  use.touch();
  assert.equal(plain(show(null)), 'F Get in the Excavator');
} finally {
  const { setLang } = await import('../src/core/i18n.js');
  setLang('en');
  for (const [name, d] of saved) d ? Object.defineProperty(globalThis, name, d) : delete globalThis[name];
}
