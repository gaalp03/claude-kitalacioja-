// Exercise the work events and pause paths with a phone and a controller both available.
import assert from 'node:assert/strict';
import { Scene } from 'three';
import { Haptics } from '../src/core/haptics.js';
import { Input } from '../src/core/input.js';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { LooseStores } from '../src/world/loose.js';
import { Vehicle } from '../src/vehicles/vehicle.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DigAssist, ScoopFeel } from '../src/vehicles/dig-assist.js';

const saved = new Map(), timers = new Map(), calls = [];
let now = 0, reads = 0;
const motor = {
  playEffect(type, options) { calls.push([type, options.duration, options.strongMagnitude, options.weakMagnitude]); },
  reset() { calls.push(['reset']); },
};
const pad = { connected: true, index: 1, axes: [], buttons: [], get vibrationActuator() { reads++; return motor; } };
const nav = {
  userActivation: { hasBeenActive: true },
  getGamepads: () => pads,
  vibrate(ms) { calls.push(['phone', ms]); return true; },
};
const pads = [null, pad];
function advance(ms) {
  now += ms;
  for (const [run, at] of timers) if (at <= now) { timers.delete(run); run(); }
}
try {
  for (const [name, value] of Object.entries({
    window: new EventTarget(), document: new EventTarget(), location: { search: '' }, navigator: nav,
    performance: { now: () => now },
    setTimeout(run, delay) { timers.set(run, now + delay); return run; },
    clearTimeout(id) { timers.delete(id); },
  })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true });
  }
  const game = Object.assign(new Game(), {
    scene: new Scene(), touch: true, world: { terrain: { matAt: () => 0 } }, input: new Input(new EventTarget()), menus: {},
    sdk: { gameplayStop() {}, gameplayStart() {}, happytime() {} }, save: { saveSettings() {}, mark() {} },
    rig: {}, hud: { banner() {}, toast() {} }, audio: { play() {}, setWorldPaused() {} }, confetti() {},
    dirt: { impact() {}, goldSparks() {}, puff() {} },
  });
  const input = game.input, h = game.haptics = new Haptics(game);
  const jobs = game.jobs = Object.assign(Object.create(Jobs.prototype), {
    game, current: 0, plots: [], stats: { lifted: 0, perfect: 0 }, perfectRun: 0, pay() {}, truckAtYard: () => false,
  });
  const v = game.active = new Vehicle(game, {});
  v.resolveCollisions = () => true;
  v._teeth = () => v.pos;
  const assist = new DigAssist(v);
  input.update();
  assert.equal(input.gamepad, pad);
  assert.equal(game.settings.vibration, true);
  assert.ok(h.supported);
  for (const device of ['touch', 'gamepad']) {
    input.lastDevice = device;
    const pulse = (ms, low, high) => device === 'touch' ? ['phone', ms] : ['dual-rumble', ms, low, high];
    const off = device === 'touch' ? ['phone', 0] : ['reset'];
    const expect = (...expected) => assert.deepEqual(calls.splice(0), expected, device);
    advance(200);
    jobs.plots.length = 0;
    v.feel = new ScoopFeel();
    Excavator.prototype._feel.call(v, 1 / 60, 0.02);
    expect(pulse(42, 0.55, 0.06));
    advance(79);
    h.play('fit');
    expect();
    advance(1);
    assist.scoreHit();
    expect(pulse(14, 0.05, 0.25));
    const place = perfect => jobs.onRelease({ plot: { checkSlot: () => ({ ok: true, perfect }), place() {} } });
    advance(80);
    place(false);
    expect(pulse(30, 0.25, 0.4));
    advance(80);
    place(true);
    advance(100);
    h.play('bite');
    expect(pulse(22, 0.15, 0.6));
    advance(20);
    expect(pulse(34, 0.35, 0.65));
    for (const speed of [-3, 12]) {
      advance(100);
      v.speed = speed;
      v.bumpCooldown = 0;
      v._integrate(0.01);
      const force = Math.abs(speed) / 15;
      expect(pulse(20 + 80 * force, force, force * 0.6));
    }
    // Cones and barriers give way instead of stopping the machine, so they never reach the case above.
    const loose = Object.assign(Object.create(LooseStores.prototype), { game, quiet: 0 });
    for (const [kind, by, kick, speed] of [['barrier', v, 5, 3], ['barrier', v, 10, 6], ['cone', v, 10, 3], ['barrier', {}, 10, 0]]) {
      advance(100);
      loose.quiet = 0;
      loose.knock({ kind, pos: v.pos }, by, kick);
      const force = speed / 15;
      expect(...(speed ? [pulse(20 + 80 * force, force, force * 0.6)] : []));
    }
    advance(100);
    jobs._tip = { vol: 2, paid: 90, idle: 0.6 };
    jobs.update(0.05);
    expect(pulse(54, 0.45, 0.2));
    advance(100);
    jobs.plots[0] = { state: 'pour', poured: 2, pourTarget: 2, updatePour() {}, startCure() { this.state = 'cure'; } };
    jobs.update(0.05);
    expect(pulse(68, 0.3, 0.35));
    advance(100);
    game.onPlotComplete({ def: { name: 'A' } }, 0);
    expect(pulse(150, 0.65, 0.55));

    for (const block of [
      on => game.setPaused(on),
      on => { game.menus.open = on && 'settings'; game.updatePause(); },
      on => { game.sdk.adRunning = on; game.setPaused(on, true); },
      on => { document.hidden = game.inactive = on; game.updatePause(); },
      on => game.setSetting('vibration', !on),
    ]) {
      advance(200);
      h.play('perfect');
      advance(5);
      block(true);
      expect(pulse(22, 0.15, 0.6), off);
      advance(100);
      h.play('fit');
      block(false);
      advance(200);
      expect(); // neither a blocked pulse nor the delayed accent
    }
    h.play('perfect');
    input.lastDevice = device === 'touch' ? 'gamepad' : 'touch';
    advance(150);
    expect(pulse(22, 0.15, 0.6), off);
    input.lastDevice = device;
    document.hidden = true;
    h.play('bite');
    document.hidden = false;
    expect();
  }
  input.lastDevice = 'keyboard';
  h.play('fit');
  input.lastDevice = 'touch';
  nav.userActivation.hasBeenActive = false;
  h.play('bite');
  h.stop();
  assert.deepEqual(calls, []);
  delete nav.vibrate;
  pad.connected = false;
  assert.equal(h.supported, false);
  nav.userActivation.hasBeenActive = true;
  h.play('perfect');
  assert.equal(timers.size, 0);

  input.lastDevice = 'gamepad';
  pad.connected = true;
  assert.equal(h.supported, true);
  h.play('perfect');
  pad.connected = false;
  advance(150);
  assert.equal(calls.length, 1, 'unplugging drops the second beat');
  pad.connected = true;
  motor.playEffect = motor.reset = () => Promise.reject(new Error('refused'));
  h.play('fit');
  h.stop();
  await new Promise(resolve => setImmediate(resolve)); // an unhandled rejection fails the test
  advance(100);
  motor.playEffect = () => { throw new Error('unplugged'); };
  h.play('fit');

  // Idle frames only retain the existing pad. No haptic polling, timer or effect options.
  reads = 0;
  for (let i = 0; i < 600; i++) { input.update(); input.endFrame(); }
  assert.equal(input.gamepad, pad);
  assert.deepEqual([reads, timers.size, calls.length], [0, 0, 1]);
} finally {
  for (const [name, desc] of saved) {
    if (desc) Object.defineProperty(globalThis, name, desc);
    else delete globalThis[name];
  }
}
