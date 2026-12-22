import assert from 'node:assert/strict';
import { Input } from '../src/core/input.js';
import { TouchControls } from '../src/ui/touch.js';

class Element extends EventTarget {
  constructor(dataset = {}) {
    super();
    this.dataset = dataset;
    this.style = {};
    this.classList = { add() {}, remove() {}, toggle() {} };
    this.captured = new Set();
  }
  querySelector() { return this; }
  setAttribute() {}
  getBoundingClientRect() { return { left: 0, top: 0, width: 120, height: 120 }; }
  setPointerCapture(id) { this.captured.add(id); }
  hasPointerCapture(id) { return this.captured.has(id); }
  releasePointerCapture(id) { this.captured.delete(id); }
}

const root = new Element(), canvas = new Element();
const stick = new Element({ axis: 'move' }), button = new Element({ btn: 'action' });
const turns = ['-1', '1'].map(aux => new Element({ aux }));
root.querySelectorAll = selector => ({ '.stick': [stick], '[data-btn]': [button], '[data-aux]': turns })[selector];
const send = (target, type, props = {}) => target.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), props));
const pointer = (el, type, pointerId) => send(el, type, { pointerId, pointerType: 'touch', clientX: 120, clientY: 60 });
const saved = new Map();
const pad = { connected: true, axes: [], buttons: [] };
try {
  for (const [name, value] of Object.entries({
    window: new EventTarget(),
    document: Object.assign(new EventTarget(), { createElement: () => root, body: { appendChild() {} } }),
    navigator: { getGamepads: () => [pad] },
  })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true });
  }
  const input = new Input(canvas);
  const { Game } = await import("../src/game/game.js");
  const opens = [], notes = [];
  const schedule = (input, name) => Game.prototype.scheduleWelcome.call({
    input, meta: { wantsWelcome: () => true, waiting: () => 4300 }, menus: { openDaily: () => opens.push(name) },
    hud: { toast: (title) => notes.push([name, title]) },
  });
  schedule(input, "keyboard");
  send(window, "keydown", { code: "KeyW" });
  send(window, "keyup", { code: "KeyW" });
  const touch = new Input(new Element());
  schedule(touch, "touch");
  touch.touchPress("action");
  // a machine called from the fleet bar never passes through the key or touch handlers
  const fleet = new Input(new Element());
  schedule(fleet, "fleet");
  Game.prototype.callMachine.call({ input: fleet, switching: true }, {});
  // tapping a key on the loading screen is not playing, but one held into the game is
  const held = new Input(new Element());
  send(window, "keydown", { code: "KeyW" });
  schedule(held, "held while loading");
  send(window, "keyup", { code: "KeyW" });
  const idle = new Input(new Element());
  send(window, "keydown", { code: "Space" });
  send(window, "keyup", { code: "Space" });
  schedule(idle, "idle");
  await new Promise(resolve => setTimeout(resolve, 2100));
  assert.deepEqual(opens, ["idle"]);
  // whoever is playing already gets one line about what is in the calendar instead of the card
  assert.deepEqual(notes, ["keyboard", "touch", "fleet", "held while loading"].map((name) => [name, "$4,300 is waiting for you"]));
  for (const other of [touch, fleet, held, idle]) other.setPaused(true);
  new TouchControls({ input, renderer: { domElement: canvas } });
  for (const code of ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']) {
    assert.equal(send(window, 'keydown', { code }), false);
  }
  // Auto / Manual digging: T, or a click on the left stick, once per press
  send(window, 'keydown', { code: 'KeyT' });
  assert.ok(input.consume('autodig'), 'T');
  send(window, 'keyup', { code: 'KeyT' });
  const before = pad.buttons;
  pad.buttons = Array.from({ length: 16 }, (_, i) => ({ pressed: i === 10, value: i === 10 ? 1 : 0 }));
  input.update();
  assert.ok(input.consume('autodig'), 'L3');
  input.update();
  assert.ok(!input.consume('autodig'), 'held: no second switch');
  pad.buttons = before;
  input.update();
  input.endFrame();
  // a short click or tap on the open screen counts as one; a camera drag or another button does not
  const tapped = (type, moves, button = 0) => {
    const at = { pointerType: type, pointerId: 20, button, clientX: 50, clientY: 50 };
    send(canvas, 'pointerdown', at);
    for (const clientX of moves) send(canvas, 'pointermove', { ...at, clientX });
    send(canvas, 'pointerup', at);
    return input.consume('tap');
  };
  for (const type of ['mouse', 'touch']) {
    assert.equal(tapped(type, []), true, type + ' tap');
    assert.equal(tapped(type, [53]), true, type + ' tap with a shaky hand');
    assert.equal(tapped(type, [70, 50]), false, type + ' drag that returns to its start');
  }
  assert.equal(tapped('mouse', [], 2), false, 'right button');
  input.takeMouse();
  const mouse = { pointerType: 'mouse', pointerId: 10, clientX: 10, clientY: 10 };
  const pen = { pointerType: 'pen', pointerId: 11, clientX: 80, clientY: 80 };
  send(canvas, 'pointerdown', mouse);
  send(canvas, 'pointermove', pen);
  send(canvas, 'pointerdown', pen);
  send(canvas, 'pointerup', pen);
  send(canvas, 'pointermove', { ...mouse, clientX: 15 });
  assert.deepEqual(input.takeMouse(), { dx: 5, dy: 0, wheel: 0 });
  send(window, 'blur');
  assert.equal(canvas.captured.size, 0);
  assert(!input.mouse.dragging);
  assert.equal(input.pressed('action'), false);
  assert.equal(send(window, 'keydown', { code: 'Space', repeat: true }), false);
  assert.equal(input.keys.size, 0);
  pointer(stick, 'pointerdown', 1);
  pointer(button, 'pointerdown', 2);
  pointer(button, 'pointerdown', 3);
  pointer(button, 'pointercancel', 2);
  pointer(turns[0], 'pointerdown', 4);
  pointer(turns[1], 'pointerdown', 5);
  pointer(turns[1], 'lostpointercapture', 5);
  input.update();
  assert.equal(input.axis('move').x, 1);
  assert.equal(input.axis('aux').x, -1);
  assert(input.down('action'));
  pointer(button, 'pointercancel', 3);
  assert(!input.pressed('action'));
  pointer(button, 'pointerdown', 7);
  pointer(button, 'pointerup', 7);
  assert(input.consume('action'));
  pointer(stick, 'pointercancel', 1);
  input.update();
  assert.equal(input.axis('move').x, 0);
  pointer(canvas, 'pointerdown', 6);
  send(document, 'visibilitychange');
  for (const el of [canvas, button, stick, ...turns]) assert.equal(el.captured.size, 0);
  assert(!input.down('action'));
  send(window, 'keydown', { code: 'KeyW' });
  input.setPaused(true);
  assert(send(window, 'keydown', { code: 'Space' }));
  pad.buttons[9] = { pressed: true };
  input.update();
  assert(input.pressed('pause'));
  input.setPaused(false);
  input.update();
  assert.equal(input.axis('move').y, 0);
  assert(!input.pressed('pause'));
  assert(!input.down('action'));
  pad.connected = false;
  input.update();
  assert(!input.down('pause'));
} finally {
  for (const [name, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete globalThis[name];
  }
}

// every menu with nothing but a gamepad
await import('./pad-menu-test.mjs');
