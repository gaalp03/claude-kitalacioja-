import { keyLabels } from '../src/ui/glyphs.js';
// Keyboards without comfortable arrow keys: Z X (up / down) and I J K L work every tool, clash with nothing
// and are shown beside the arrows. Real Input and real machines. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Input, KEY_AXES, KEY_BUTTONS } from '../src/core/input.js';
import { setLang, t, LANGS } from '../src/core/i18n.js';
import { DirtSystem } from '../src/game/dirt.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Mixer } from '../src/vehicles/mixer.js';
import { Crane } from '../src/vehicles/crane.js';
import { controlRows, ControlsPanel } from '../src/ui/controls.js';
import { Menus } from '../src/ui/menus.js';
import { Tutorial } from '../src/game/tutorial.js';

const DT = 1 / 60;
const UP = ['ArrowUp', 'KeyI', 'KeyZ', 'KeyY'], DOWN = ['ArrowDown', 'KeyK', 'KeyX'];

// ---------- the key map ----------
for (const code of UP) assert.deepEqual(KEY_AXES[code], ['tool', 'y', 1], code);
for (const code of DOWN) assert.deepEqual(KEY_AXES[code], ['tool', 'y', -1], code);
for (const [code, x] of [['ArrowLeft', -1], ['KeyJ', -1], ['ArrowRight', 1], ['KeyL', 1]]) assert.deepEqual(KEY_AXES[code], ['tool', 'x', x], code);
assert.deepEqual(Object.keys(KEY_AXES).filter((code) => code in KEY_BUTTONS), [], 'no key moves something and presses a button');
for (const code of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) assert.equal(KEY_AXES[code][0], 'move', code);
for (const code of ['KeyQ', 'KeyE']) assert.equal(KEY_AXES[code][0], 'aux', code);
for (const [code, action] of Object.entries({ Space: 'action', KeyF: 'interact', KeyC: 'camera', Tab: 'mode', KeyT: 'autodig', KeyG: 'mode', KeyO: 'shop', Digit1: 'v1', Digit4: 'v4' })) assert.equal(KEY_BUTTONS[code], action, code);

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
const saved = new Map();
const swap = (name, value) => {
  if (!saved.has(name)) saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
};
try {
  swap('window', new EventTarget());
  swap('document', Object.assign(new EventTarget(), { createElement: () => ({ getContext: () => ctx }) }));
  swap('navigator', { getGamepads: () => [] });
  const input = new Input(new EventTarget());
  const send = (type, code) => window.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { code }));

  // ---------- the machines ----------
  const terrain = new Terrain();
  terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.BASE; });
  const nop = () => {};
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world: {
      terrain, colliders: [], collide: () => false,
      terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } },
    }, vehicles: [], time: 0, input,
    settings: { quality: 'low', hints: true, scheme: 'simple' }, rig: { shake: 0, snap: nop },
    hud: { toast: nop, hint: nop }, audio: { play: nop }, jobs: { plots: [], plot: null, plotNear: nop, inSpoilYard: () => false, onPour: nop },
  });
  g.dirt = new DirtSystem(g);
  const machine = (Type, x) => { const v = new Type(g); v.place(x, 0, 0); v.occupied = true; g.vehicles.push(v); return v; };
  const excavator = g.excavator = machine(Excavator, -40), truck = g.truck = machine(DumpTruck, -10), mixer = g.mixer = machine(Mixer, 10), crane = g.crane = machine(Crane, 40);
  excavator.controlScheme = crane.controlScheme = 'simple';
  const run = (v, seconds, code) => {
    g.active = v;
    if (code) send('keydown', code);
    for (let i = 0; i < seconds * 60; i++) { g.time += DT; input.update(); v.update(DT, input); input.endFrame(); }
    if (code) send('keyup', code);
  };
  excavator.setMode('dig');
  crane.setMode('work');
  run(excavator, 1);
  run(crane, 12);
  assert.ok(crane.outrig > 0.98, 'the crane stands on its outriggers');
  // up and down again with each key: the tool moves, nothing else does
  const both = (v, read, seconds, least, name) => {
    for (const [i, code] of UP.entries()) {
      run(v, 1); // whatever moved before comes to rest
      const from = read(), at = v.pos.x + v.pos.z;
      run(v, seconds, code);
      run(v, 1);
      const top = read();
      assert.ok(top > from + least, `${name}: ${code} up (${(top - from).toFixed(3)})`);
      const down = DOWN[i % DOWN.length];
      run(v, seconds, down);
      assert.ok(read() < top - least / 2, `${name}: ${down} down`);
      assert.ok(Math.abs(v.pos.x + v.pos.z - at) < 0.05, `${name}: ${code} does not drive`);
    }
  };
  run(crane, 2, 'ArrowDown');
  both(crane, () => -crane.ropeLen, 1, 0.2, 'crane hoist');
  both(excavator, () => excavator.fk().r, 0.6, 0.15, 'excavator reach');
  both(truck, () => truck.tip, 1.5, 0.1, 'dump bed');
  for (const code of UP) {
    mixer.load = 3;
    run(mixer, 1, code);
    assert.ok(mixer.load < 2.8 && mixer.pour > 0.5, `mixer: ${code} pours`);
    run(mixer, 2);
    const left = mixer.load;
    run(mixer, 0.5);
    assert.equal(mixer.load, left, 'let go: it stops');
  }
  // together with driving, turning and the button; two keys for one direction are no faster
  for (const code of ['KeyW', 'KeyE', 'Space', 'KeyZ', 'ArrowUp']) send('keydown', code);
  input.update();
  assert.deepEqual([input.axis('move').y, input.axis('aux').x, input.axis('tool').y, input.down('action')], [1, 1, 1, true]);
  for (const code of ['KeyW', 'KeyE', 'Space', 'ArrowUp']) send('keyup', code);
  send('keydown', 'KeyX');
  input.update();
  assert.equal(input.axis('tool').y, 0, 'Z and X at once cancel out');
  for (const code of ['KeyZ', 'KeyX']) send('keyup', code);
  input.endFrame();
  for (const code of ['KeyZ', 'KeyX', 'KeyY']) { send('keydown', code); assert.equal(input.pressedSet.size, 0, code + ' presses no button'); send('keyup', code); }

  // ---------- on the screen, in all six languages ----------
  const caps = (html) => new Set([...html.matchAll(/data-codes="(\w+)/g)].map((m) => m[1]));
  const has = (html, codes, what) => { const set = caps(html); for (const code of codes) assert.ok(set.has(code), `${what}: ${code}`); };
  const steps = {};
  for (const [lang] of LANGS) {
    setLang(lang);
    const card = (v, mode, scheme = 'simple') => { g.active = v; if (mode) v.mode = mode; v.controlScheme = scheme; return controlRows(g).rows.map((r) => r.kb + t(r.s, keyLabels(input, 'WSADIKJL'))).join(''); };
    has(card(crane, 'work'), ['ArrowUp', 'ArrowDown', 'KeyZ', 'KeyX'], lang + ' crane');
    has(card(truck), ['ArrowUp', 'ArrowDown', 'KeyZ', 'KeyX'], lang + ' truck');
    has(card(mixer), ['ArrowUp', 'KeyZ'], lang + ' mixer');
    assert.match(card(crane, 'work', 'pro'), /↑ ↓ I K .*← → J L /, lang + ' crane, Pro');
    assert.match(card(excavator, 'drive'), /↑ ↓ I K .*← → J L /, lang + ' excavator, driving');
    g.active = excavator;
    excavator.mode = 'dig';
    const el = { innerHTML: '', classList: { add: nop, remove: nop, toggle: nop } }, panel = new ControlsPanel(g, el);
    panel.sync = { scan: nop, refresh: nop };
    panel.update();
    has(el.innerHTML, ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyI', 'KeyJ', 'KeyK', 'KeyL'], lang + ' digging by hand');

    let help = '';
    Menus.prototype.openHelp.call({ game: g, show: (_, html) => { help = html; }, bind: nop });
    const rows = [...help.matchAll(/<div class="krow"><span>(.*?)<\/span><span>(.*?)<\/span><\/div>/g)].map((m) => [m[1], [...m[2].matchAll(/<kbd[^>]*>(.*?)<\/kbd>/g)].map((k) => k[1]).join('')]);
    for (const label of ['Reach out / in', 'Tip body', 'Hoist']) assert.ok(rows.some(([name, keys]) => name === t(label) && keys === '↑↓IKZX'), `${lang} help: ${label}`);
    for (const [label, keys] of [['Pour (mixer)', '↑IZ'], ['Scoop', '←J'], ['Dump', '→L'], ['Telescope', '←→JL']]) assert.ok(rows.some((r) => r[0] === t(label) && r[1] === keys), `${lang} help: ${label}`);

    if (lang !== 'en') for (const label of ['Get in / out', 'Drive / Dig mode', 'Reach out / in', 'Outriggers', 'Hook / release']) assert.notEqual(t(label), label, `${lang}: ${label}`);

    const tut = Object.create(Tutorial.prototype);
    Object.assign(tut, { game: g, done: new Set(), mem: {} });
    tut.steps = tut.buildSteps();
    for (const [id, letters] of Object.entries({ lower: 'I', scoop: 'KJ', swing: 'I', dump: 'L', tip: 'Z', pour: 'Z', hook: 'X', place: 'Z' })) {
      const s = tut.steps.find((x) => x.id === id);
      has(s.kb(), [...letters].map((c) => 'Key' + c), `${lang} training ${id}`);
      for (const c of letters) assert.ok(new RegExp(`[↑↓←→] / ${c}</b>`).test(s.text.kb), `${lang} training ${id}: ${s.text.kb}`);
      assert.ok(!/[{}]/.test(s.text.kb), 'every placeholder filled');
      steps[id] = s;
    }
  }
  setLang('en');
  // a German keyboard: the key in the place of Z is called Y there, and the training says so
  input.layoutMap = new Map([['KeyZ', 'y'], ['KeyY', 'z']]);
  assert.match(steps.tip.text.kb, /↑ \/ Y</);
  assert.match(steps.tip.kb(), />Y</);
} finally {
  setLang('en');
  for (const [name, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete globalThis[name];
  }
}
