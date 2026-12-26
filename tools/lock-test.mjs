// The SCOOP button locked on by a thumb, then a key or a gamepad button: held down it takes over and fills the
// truck in one go, a short press ends the row of scoops like the finger's STOP. Real input on the real pit of
// plot B. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const DT = 1 / 60;
const saved = {}, pad = { connected: false, buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] };
for (const [name, value] of Object.entries({ window: new EventTarget(), document: Object.assign(new EventTarget(), makeDocument()), navigator: { getGamepads: () => [pad] } })) {
  saved[name] = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
}
try {
  const { boot } = await import('./stand-world.mjs');
  const { Input } = await import('../src/core/input.js');
  const g = boot(), J = g.jobs, ex = g.excavator, heap = g.truck.heap;
  J.plots[0].state = 'finish';
  J.fastForward(J.plots[0], { ph: 9, el: [] }, true);
  J.current = 1;
  J.plot.startDig();
  J.upNext = 'bring';
  g.crane.place(20, 0, 0);
  g.bringMachines();
  g.startDigging();
  J.starters = ['bucket', 'load'];
  J.spoilNeeded = () => 30;
  g.finds = null;
  g.tutorial.off = g.touch = true;
  g.world.collide = () => null; // nobody drives: the search for props would take most of the time
  g.input = new Input(new EventTarget());
  g.press = (on, device) => DEVICES[device](on);
  g.tick = () => { g.input.update(); g.step(DT); J.update(DT); g.input.endFrame(); };
  g.until = (what, max = 15) => {
    for (let i = 0; i < max * 60; i++) { if (what()) return; g.tick(); }
    assert.fail('never happened: ' + what);
  };
  g.wait = (s) => { for (let i = 0; i < Math.round(s * 60); i++) g.tick(); };
  const DEVICES = {
    keyboard: (on) => window.dispatchEvent(Object.assign(new Event(on ? 'keydown' : 'keyup'), { code: 'Space' })),
    gamepad: (on) => { pad.buttons[0].pressed = on; },
    touch: (on) => (on ? g.input.touchPress('action') : g.input.touchRelease('action')),
  };
  g.tick(); // the first step makes the assist
  const a = ex.assist, T = g.world.terrain, { plot } = J, ground = T.h.slice(), { dugVol } = plot;
  const loaded = () => g.truck.load() >= J.loadTarget();
  const lock = () => {
    pad.connected = false;
    a.cancel();
    g.wait(1);
    heap.clear();
    T.h.set(ground);
    plot.dugVol = dugVol;
    ex.fill = ex.spillAcc = 0;
    g.press(true, 'touch');
    g.until(() => a.auto);
    g.press(false, 'touch');
  };
  lock();
  g.until(() => a.state === 'dump');
  g.until(() => a.state === 'cut');
  assert.ok(a.auto, 'locked: the second scoop starts by itself');
  const takeOver = (device) => {
    pad.connected = device === 'gamepad';
    g.press(true, device);
    g.tick();
    assert.ok(!a.auto && a.active, device + ' takes over from the lock');
  };
  // scoops that start from here on, until the arm rests
  const count = (done = () => !a.active) => {
    let n = 0, was = a.state;
    g.until(() => {
      if (a.state === 'aim' && was !== 'aim') n++;
      was = a.state;
      return done();
    }, 120);
    return n;
  };
  for (const device of ['keyboard', 'gamepad']) {
    lock();
    takeOver(device);
    let idle = 0;
    const n = count(() => { if (!a.active || a.state === 'rest') idle++; return loaded(); });
    assert.ok(n >= 2, `${device}: ${n} more scoops`);
    assert.equal(idle, 0, device + ': without a stop until the truck has its load');
    assert.ok(!a.auto);
    g.press(false, device);
    assert.ok(count() <= 1, device + ': let go');
    // pressed late, on either side of the end of a scoop
    for (const late of [0.05, 0.25]) {
      lock();
      g.until(() => a.state === 'dump');
      const from = a.t;
      g.until(() => ex.fill < 0.01 && a.t > 0.5 - late && a.t > from);
      takeOver(device);
      assert.equal(count(() => a.state === 'cut'), 1, `${device}: goes on after a press ${late} s before the end`);
      g.press(false, device);
      assert.equal(count(), 0);
    }
    // short presses end the row after this scoop, also across its end
    for (const at of ['cut', 'dump']) for (const hold of [0.05, 0.25]) {
      lock();
      g.until(() => a.state === at);
      if (at === 'dump') g.until(() => ex.fill < 0.01 && a.t > 0.4);
      takeOver(device);
      g.wait(hold - DT);
      g.press(false, device);
      assert.equal(count(), 0, `${device}: a press of ${hold} s during ${at} stops`);
      g.wait(2);
      assert.ok(!a.active);
    }
  }
  // the finger's STOP, tapped or held
  for (const hold of [0.05, 0.5, 20]) {
    lock();
    g.press(true, 'touch');
    g.tick();
    assert.ok(!a.auto);
    if (hold > 1) assert.equal(count(), 0, 'STOP held down');
    else g.wait(hold);
    g.press(false, 'touch');
    assert.equal(count(), 0, `STOP for ${hold} s`);
    g.wait(2);
    assert.ok(!a.active);
  }
  // only a finger locks: a held key does not while the other hand moves the touch stick
  lock();
  takeOver('keyboard');
  g.wait(0.5);
  g.input.setTouchAxis('move', 0, 0);
  g.wait(0.5);
  assert.ok(!a.auto);
  g.press(false, 'keyboard');
  assert.equal(count(), 0);
  console.log('locked scoops passed');
} finally {
  for (const name in saved) if (saved[name]) Object.defineProperty(globalThis, name, saved[name]); else delete globalThis[name];
}
