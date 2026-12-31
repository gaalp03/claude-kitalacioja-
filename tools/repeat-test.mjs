// Filling the truck in the first lesson without a held key: a click on the key drawn on the training card, or
// a long touch on SCOOP, repeats until the truck has one load. Soil still in the air counts before the next cut.
// Real input, card and pit of a fresh plot A. Run from tools/test-unit.mjs (plain Node, no renderer);
// `--report` prints the loads.
import assert from 'node:assert/strict';
import { makeDocument, El } from './mini-dom.mjs';

const DT = 1 / 60, report = process.argv.includes('--report');
const saved = {}, pad = { connected: false, buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] };
for (const [name, value] of Object.entries({ window: new EventTarget(), document: Object.assign(new EventTarget(), makeDocument()), navigator: { getGamepads: () => [pad] } })) {
  saved[name] = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
}
try {
  const { boot } = await import('./stand-world.mjs');
  const { Input } = await import('../src/core/input.js');
  const { Tutorial } = await import('../src/game/tutorial.js');
  document.body.append(new El('div', { id: 'ui' }));
  const g = boot(), J = g.jobs, ex = g.excavator, { plot } = J;
  assert.equal(J.current, 0, 'plot A');
  g.finds = null;
  g.world.collide = () => null; // nobody drives: the search for props would take most of the time
  g.playTime = 10;
  g.input = new Input(new EventTarget());
  g.tick = () => { g.input.update(); g.step(DT); J.update(DT); g.tutorial.update(DT); g.input.endFrame(); };
  g.touch = false;
  const el = (sel) => document.body.querySelector(sel);
  const DEVICES = {
    keyboard: (on) => window.dispatchEvent(Object.assign(new Event(on ? 'keydown' : 'keyup'), { code: 'Space' })),
    gamepad: (on) => { pad.connected = true; pad.buttons[0].pressed = on; },
    touch: (on) => (on ? g.input.touchPress('action') : g.input.touchRelease('action')),
  };
  g.tutorial = new Tutorial(g);
  g.tick(); // the first step makes the assist
  const a = ex.assist, T = g.world.terrain, heap = g.truck.heap, ground = T.h.slice(), { dugVol } = plot, money = J.money;
  const start = { swing: ex.swing, boomElev: ex.boomElev, stickAng: ex.stickAng, bucketAng: ex.bucketAng };
  const run = { cuts: 0, dumps: 0 };
  let was = 'idle';
  const tick = () => {
    g.tick();
    if (a.state !== was) {
      if (a.state === 'cut') run.cuts++;
      if (was === 'dump') run.dumps++;
      was = a.state;
    }
  };
  const until = (what, max = 60) => { for (let i = 0; i < max * 60; i++) { if (what()) return; tick(); } assert.fail('never happened: ' + what); };
  const wait = (s) => { for (let i = 0; i < Math.round(s * 60); i++) tick(); };
  // the first card again, on the untouched pit
  const fresh = (device) => {
    g.input.reset();
    pad.connected = false;
    pad.buttons[0].pressed = false;
    g.active = ex;
    a.cancel();
    until(() => g.dirt.packetCount === 0);
    heap.clear();
    T.h.set(ground);
    Object.assign(plot, { dugVol, spoil: 0 });
    Object.assign(ex, start, { fill: 0, spillAcc: 0 });
    J.starters.length = 0;
    J.money = money;
    el('.tut')?.remove();
    g.touch = device === 'touch';
    g.input.startWith(device === 'mouse' ? 'keyboard' : device);
    g.tutorial = new Tutorial(g);
    wait(0.3);
    Object.assign(run, { cuts: 0, dumps: 0 });
    assert.equal(g.tutorial.cur.id, 'auto');
  };
  const click = () => el('.tut-g').click();
  const tap = (ms = 80) => { g.input.tap(0, ms); tick(); }; // a click on the open screen
  const press = (on, device) => { DEVICES[device](on); tick(); };
  const card = () => g.tutorial.cur?.id;
  const text = () => el('.tut-te').textContent;
  const has = (c) => el('.tut').classList.contains(c);
  const lesson = () => until(() => card() === 'fillauto');
  // the row is over: nothing moves, nothing in the bucket, nothing lit
  const ended = (what, scoops) => {
    until(() => !a.active);
    wait(3);
    if (report) console.log(`${what}: ${run.cuts} cuts, ${run.dumps} dumps, ${g.truck.load().toFixed(2)} of ${J.loadTarget().toFixed(2)} m³`);
    assert.ok(!a.active && !a.auto && !a.queued, what + ': at rest');
    assert.ok(ex.fill < 0.01, what + ': empty bucket');
    if (scoops) assert.deepEqual([run.cuts, run.dumps], [scoops, scoops], what);
  };
  const full = () => g.truck.load() >= J.loadTarget();

  // ---------- one load, three deposits ----------
  fresh('mouse');
  assert.ok(!has('press'), 'the first card lets a click through to the screen');
  click();
  tick();
  assert.ok(!a.active, 'and its key does nothing by itself');
  tap();
  assert.ok(a.active && !a.auto, 'a click on the open screen is one scoop');
  lesson();
  assert.ok(has('press') && !has('repeat'));
  assert.match(text(), /^Hold Space or click it here/);
  click();
  assert.ok(a.auto && has('repeat'), 'the card answers at once');
  assert.match(text(), /^Click or press Space to finish/);
  until(() => card() === 'totruck');
  assert.ok(has('press') && !has('repeat'), 'the next key can be clicked too, and is not lit');
  ended('mouse', 3);
  assert.ok(full());

  fresh('touch');
  press(true, 'touch');
  until(() => a.auto);
  press(false, 'touch');
  ended('touch', 3);
  assert.ok(full());

  // the last bucket is still in the air when the arm swings back
  let landed = 0;
  fresh('mouse');
  tap();
  lesson();
  click();
  until(() => {
    if (a.state === 'aim' && a.recount && !full() && g.truck.load() + g.dirt.fallingFrom(ex) >= J.loadTarget()) landed++;
    return !a.active;
  });
  if (report) console.log(`${landed} steps on the way back with the load still in the air`);
  // the same made certain: the truck gets its load only after the arm has started back
  fresh('mouse');
  tap();
  lesson();
  click();
  until(() => a.state === 'aim' && a.recount);
  const { cuts } = run, load = g.truck.load, falling = g.dirt.fallingFrom;
  let up = true;
  g.truck.load = () => (up ? J.loadTarget() - 0.3 : J.loadTarget() + 0.1);
  g.dirt.fallingFrom = () => (up ? 0.4 : 0);
  wait(5);
  assert.equal(a.state, 'aim', 'no cut while the soil that fills the truck is in the air');
  up = false;
  tick();
  assert.ok(!a.auto && a.state === 'rest', 'landed: the row ends');
  wait(3);
  assert.equal(run.cuts, cuts);
  assert.ok(!a.active && ex.fill < 0.01);
  g.truck.load = load;
  g.dirt.fallingFrom = falling;

  // ---------- a bucket that misses the truck ----------
  for (const device of ['mouse', 'touch']) {
    fresh(device);
    if (device === 'mouse') { tap(); lesson(); click(); }
    else { press(true, 'touch'); until(() => a.auto); press(false, 'touch'); }
    until(() => a.state === 'dump');
    const before = heap.h.slice(), n = run.dumps;
    until(() => run.dumps > n);
    until(() => g.dirt.fallingFrom(ex) === 0 || a.state === 'cut');
    heap.h.set(before); // it all went beside
    ended(device + ', one missed');
    assert.ok(full() && run.cuts >= 4, 'goes on until the target is met');
  }

  // ---------- ending it early ----------
  for (const stop of ['click', 'key', 'screen']) {
    fresh('mouse');
    tap();
    lesson();
    click();
    until(() => run.cuts === 2);
    if (stop === 'click') click();
    else if (stop === 'key') { press(true, 'keyboard'); press(false, 'keyboard'); } else tap();
    assert.ok(!a.auto && a.active, stop + ': this scoop is finished');
    ended('stopped by ' + stop, 2);
    assert.ok(!full());
    assert.match(text(), /^Hold Space/);
    click();
    ended('and on again', 3);
  }
  // dragging the camera is neither a click nor a stop
  fresh('mouse');
  tap();
  lesson();
  g.input.tap(120, 200);
  tick();
  assert.ok(!a.auto && !a.queued);
  click();
  g.input.tap(120, 200);
  tick();
  assert.ok(a.auto);
  // paused, in another machine, driving or digging by hand the key does nothing
  g.input.enabled = false;
  click();
  g.input.enabled = true;
  assert.ok(a.auto, 'a click under a menu');
  g.active = g.truck;
  wait(0.3);
  assert.ok(!a.auto && !a.active, 'another machine ends the row');
  click();
  assert.ok(!a.auto);
  g.active = ex;
  wait(0.3);
  assert.ok(!a.active, 'and it does not come back by itself');
  for (const [on, off] of [[() => ex.setMode('drive'), () => ex.setMode('dig')], [() => { ex.controlScheme = 'simple'; }, () => { ex.controlScheme = 'assist'; }]]) {
    on();
    click();
    assert.ok(!a.auto);
    off();
  }

  // ---------- held buttons and a gamepad ----------
  for (const device of ['keyboard', 'gamepad']) {
    fresh(device);
    press(true, device);
    lesson();
    if (device === 'gamepad') {
      assert.ok(!has('press'), 'no key on the card for a gamepad');
      click();
    }
    assert.ok(!a.auto);
    until(full);
    assert.ok(run.dumps <= 3);
    press(false, device);
    ended(device + ' held');
  }
  // a thumb that stays on the button past the load keeps digging, and STOP never stays lit at rest
  fresh('touch');
  press(true, 'touch');
  until(() => full() && a.state === 'rest');
  wait(0.1);
  assert.ok(!a.auto);
  press(false, 'touch');
  ended('touch held to the end');

  // ---------- after the training ----------
  // no lesson on screen: a long touch still stops at one load
  fresh('touch');
  g.tutorial.off = true;
  press(true, 'touch');
  until(() => a.auto);
  press(false, 'touch');
  ended('training over', 3);
  // nothing more to haul: the row goes on beside the truck until the player stops it
  fresh('touch');
  g.tutorial.off = true;
  const { spoilNeeded } = J, { digTarget } = plot;
  J.spoilNeeded = () => 0;
  plot.digTarget = 0.95; // a small pit: it would be done after three scoops
  press(true, 'touch');
  until(() => a.auto);
  press(false, 'touch');
  until(() => run.cuts === 5, 120);
  assert.ok(a.auto, 'digging after the quota');
  press(true, 'touch');
  press(false, 'touch');
  ended('after the quota', 5);
  J.spoilNeeded = spoilNeeded;
  plot.digTarget = digTarget;
  console.log('repeated scoops passed');
} finally {
  for (const name in saved) if (saved[name]) Object.defineProperty(globalThis, name, saved[name]); else delete globalThis[name];
}
