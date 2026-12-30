// Well timed scoops on Auto: a fresh press just as the ring on the truck turns green makes the next scoop
// faster. Real input (keys, gamepad, touch button) on the real pit of plot B.
// Run from tools/test-unit.mjs (plain Node, no renderer); `--report` prints the measured cycles.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const saved = {}, pad = { connected: false, buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] };
for (const [name, value] of Object.entries({ window: new EventTarget(), document: Object.assign(new EventTarget(), makeDocument()), navigator: { getGamepads: () => [pad] } })) {
  saved[name] = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
}
try {
  const { boot, fitAll } = await import('./stand-world.mjs');
  const { Input } = await import('../src/core/input.js');
  const { streakRate } = await import('../src/game/jobs.js');
  const HELD_S = 52.6; // six scoops with the button held, before there was a timing bonus
  const DT = 1 / 60, report = process.argv.includes('--report');
  const key = (type, code) => window.dispatchEvent(Object.assign(new Event(type), { code }));
  const DEVICES = {
    keyboard: (g, on) => key(on ? 'keydown' : 'keyup', 'Space'),
    gamepad: (g, on) => { pad.buttons[0].pressed = on; },
    touch: (g, on) => (on ? g.input.touchPress('action') : g.input.touchRelease('action')),
  };

  // plot B with the machines parked by the crew, the player in the excavator, the training over
  function pit(disk = {}) {
    const g = boot(disk), J = g.jobs, ex = g.excavator;
    if (!disk.save) {
      J.plots[0].state = 'finish';
      J.fastForward(J.plots[0], { ph: 9, el: [] }, true);
      J.current = 1;
      J.plot.startDig();
      J.upNext = 'bring';
      g.crane.place(20, 0, 0);
      g.bringMachines();
      g.startDigging();
      J.starters = ['bucket', 'load'];
      Object.assign(J.plot, { pitStage: 3, found: true }); // what the pit pays on the way is another test
    }
    g.finds = null;
    g.tutorial.off = true;
    g.pops = [];
    g.sounds = [];
    g.told = [];
    g.hud = new Proxy({}, { get: (_, k) => (...a) => { if (k === 'floatText' && /timing/.test(a[0])) g.pops.push(a[0]); if (k === 'hint') g.told.push(a[0]); } });
    g.audio = { play: (id, o) => { if (id === 'perfect') g.sounds.push(o.rate); }, setWorldPaused() {} };
    g.world.collide = () => null; // nobody drives: the search for props would take most of the time
    g.input = new Input(new EventTarget());
    g.touch = false;
    g.press = (on, device = 'keyboard') => DEVICES[device](g, on);
    g.tick = () => {
      g.input.update();
      g.step(DT);
      J.update(DT);
      g.input.endFrame();
      if (g.truck.load() > 5 && ['aim', 'cut'].includes(ex.assist.state)) g.truck.heap.clear(); // the truck never fills up here
    };
    g.until = (what, max = 15) => {
      for (let i = 0; i < max * 60; i++) { if (what()) return; g.tick(); }
      assert.fail('never happened: ' + what);
    };
    g.wait = (s) => { for (let i = 0; i < Math.round(s * 60); i++) g.tick(); };
    g.tap = (device) => { g.press(true, device); g.tick(); g.press(false, device); g.tick(); };
    g.tick(); // the first step makes the assist
    return g;
  }

  // ---------- pace, volume and load: six hits in a row against a held button ----------
  function shift(play) {
    const g = pit(), ex = g.excavator, a = ex.assist, J = g.jobs, money = J.money, need = J.spoilNeeded(J.plot);
    const run = { g, loads: [], cycles: [], fills: [] };
    let t = 0, from = 0, load = 0, prev = 'idle', fill = 0;
    g.press(true);
    if (play) { g.tick(); t += DT; g.press(false); }
    while (run.cycles.length < 7 && t < 90) {
      if (play && a.greenT >= 0.25 && !a.hit) { g.press(true); g.tick(); t += DT; g.press(false); }
      g.tick();
      t += DT;
      fill = Math.max(fill, ex.fill);
      if (a.state === 'aim' && prev !== 'aim' && prev !== 'idle') {
        run.cycles.push(t - from);
        run.fills.push(fill);
        run.loads.push(g.truck.load() - load);
        g.truck.heap.clear();
        load = 0;
        from = t;
        fill = 0;
      }
      prev = a.state;
    }
    if (!play) g.press(false);
    run.time = run.cycles.slice(1).reduce((x, y) => x + y); // six scoops, after the one that earned the first hit
    if (report) console.log('six scoops', run.time.toFixed(2));
    run.dug = J.plot.dugVol;
    assert.equal(J.money, money, 'digging pays nothing by itself, however fast');
    assert.equal(J.spoilNeeded(J.plot), need, 'the same spoil to haul');
    return run;
  }
  const held = shift(false), played = shift(true);
  if (report) for (const r of [held, played]) console.log(r.time.toFixed(2), r.dug.toFixed(2), r.cycles.map((c) => +c.toFixed(2)), r.fills.map((c) => +c.toFixed(2)), r.loads.map((c) => +c.toFixed(2)));
  assert.deepEqual(held.g.pops, [], 'a held button is no attempt');
  assert.ok(Math.abs(held.time / HELD_S - 1) < 0.02, `holding takes ${held.time.toFixed(2)} s as before`);
  assert.deepEqual(played.g.pops, ['Good timing!', 2, 3, 4, 5, 6, 7].map((n) => (n > 1 ? 'Good timing x' + n : n)));
  assert.deepEqual(played.g.sounds, [1, 2, 3, 4, 5, 6, 7].map(streakRate));
  assert.ok((played.dug / played.time) / (held.dug / held.time) >= 1.2, 'at least 20% more per minute');
  played.fills.forEach((f, i) => assert.ok(Math.abs(f - held.fills[i]) < 0.05, `scoop ${i}: ${f} m³ in the bucket, held ${held.fills[i]}`));
  played.loads.forEach((f, i) => assert.ok(Math.abs(f - held.loads[i]) < 0.08, `scoop ${i}: ${f} m³ in the truck, held ${held.loads[i]}`));

  // every hit counts towards the medal and the daily job, a held button never does
  assert.deepEqual([held.g.jobs.stats.timed, held.g.jobs.stats.bestTimedRow], [0, 0]);
  assert.deepEqual([played.g.jobs.stats.timed, played.g.jobs.stats.bestTimedRow], [7, 7]);

  // ---------- told once, and not during the training ----------
  const told = (g) => g.told.filter((s) => /ring turns green/.test(s));
  assert.equal(told(held.g).length, 1);
  assert.match(told(held.g)[0], /let go of Space/);
  assert.equal(held.g.jobs.serialize().stats.timingTold, 1);

  // ---------- every device: hit, early, late, held ----------
  const g = played.g, ex = g.excavator, a = ex.assist;
  g.until(() => !a.active || a.state === 'cut');
  // a full pit again for every case
  const T = g.world.terrain, plot = g.jobs.plot, ground = T.h.slice(), { dugVol } = plot;
  g.jobs.spoilNeeded = () => 1;
  const refill = () => { T.h.set(ground); plot.dugVol = dugVol; };
  const fresh = () => {
    refill();
    a.cancel();
    a.kept = 0;
    g.pops.length = 0;
    g.press(false);
    ex.fill = ex.spillAcc = 0;
    g.wait(0.1);
  };
  for (const device of Object.keys(DEVICES)) {
    pad.connected = device === 'gamepad';
    g.touch = device === 'touch';
    const is = (row, pace, label) => assert.deepEqual([a.row, +a.pace.toFixed(2)], [row, pace], `${device}: ${label}`);
    fresh();
    g.tap(device);
    is(0, 1, 'the press that starts');
    for (const [n, pace] of [[1, 1.25], [2, 1.3], [3, 1.35], [4, 1.4], [5, 1.4]]) {
      g.until(() => a.greenT >= 0);
      assert.ok(a.ring.scale.x > 1.3 && a.ring.visible, 'the open ring shows');
      g.wait(n % 2 ? 0.05 : 0.5);
      g.tap(device);
      assert.ok(a.hit && a.queued);
      g.tap(device); // a second press on top changes nothing
      assert.equal(g.pops.length, n);
      g.until(() => a.state === 'aim');
      is(n, pace, 'hit ' + n);
      refill();
    }
    // late: the ring is still green, the next scoop comes as always
    g.until(() => a.greenT > 0.65);
    assert.equal(a.ring.scale.x, 1);
    g.tap(device);
    assert.ok(a.queued && !a.hit);
    g.until(() => a.state === 'aim');
    is(0, 1, 'late');
    // early, on the way to the truck: also a second press at the right moment does not count any more
    const hitOnce = () => { refill(); g.until(() => a.greenT >= 0.1); g.tap(device); g.until(() => a.state === 'aim'); is(1, 1.25, 'hit'); };
    hitOnce();
    g.until(() => a.state === 'swing');
    g.tap(device);
    assert.ok(a.queued);
    g.until(() => a.greenT >= 0.1);
    g.tap(device);
    assert.ok(!a.hit);
    g.until(() => a.state === 'aim');
    is(0, 1, 'early');
    // early, still digging: the row starts again
    hitOnce();
    g.until(() => a.state === 'scoop');
    g.tap(device);
    is(0, 1.25, 'only the row ends, not the speed of this scoop');
    hitOnce();
    // nothing pressed: the arm rests, and with it the row
    g.until(() => a.state === 'rest');
    is(0, 1, 'no press');
    // held from the start (touch: locked), and the tap that unlocks
    fresh();
    g.press(true, device);
    g.until(() => a.greenT >= 0.2);
    assert.equal(a.auto, device === 'touch');
    if (device === 'touch') {
      g.press(false, device);
      g.tap(device);
      assert.ok(!a.auto && !a.hit && !a.queued && a.earlyT < 0, 'unlocking is no attempt');
      g.until(() => !a.active);
    } else {
      g.until(() => a.state === 'aim');
      is(0, 1, 'held');
    }
    assert.deepEqual(g.pops, [], device + ': holding is no attempt');
    g.press(false, device);
  }
  pad.connected = false;
  g.touch = false;

  // a press a blink before the green counts
  const early = (s) => {
    fresh();
    g.tap();
    g.until(() => a.state === 'swing');
    // as if pressed s seconds before the ring turns green now
    a.earlyT = s;
    a.watchTiming(DT, true);
    return a.hit;
  };
  assert.ok(early(0.05));
  assert.ok(!early(0.2));

  // hammering the button never hits
  fresh();
  for (let i = 0; i < 20 * 6; i++) { g.press(true); g.wait(0.05); g.press(false); g.wait(0.1); }
  assert.deepEqual(g.pops, []);

  // ---------- what ends a row ----------
  const row = () => { fresh(); g.tap(); g.until(() => a.greenT >= 0.1); g.tap(); g.until(() => a.state === 'cut'); assert.deepEqual([a.row, a.pace], [1, 1.25]); };
  const over = (label) => assert.deepEqual([a.row, a.pace, a.hit], [0, 1, false], label);
  row();
  key('keydown', 'KeyW');
  g.wait(0.3);
  over('takeover');
  key('keyup', 'KeyW');
  row();
  ex.setScheme('simple');
  over('Manual');
  ex.setScheme('assist');
  row();
  g.active = g.truck;
  g.tick();
  over('machine change');
  g.active = ex;
  row();
  Object.assign(g.sdk, { gameplayStop() {}, gameplayStart() {} });
  g.menuPaused = true;
  g.updatePause();
  over('pause');
  assert.equal(a.state, 'cut', 'the scoop itself goes on after the pause');
  g.menuPaused = false;
  g.resetFps = () => {};
  g.updatePause();

  // the training: no attempts, no open ring, no hint
  row();
  g.tutorial.off = false;
  g.jobs.stats.timingTold = 0;
  g.told.length = 0;
  const before = g.jobs.stats.timed;
  fresh();
  g.tap();
  g.until(() => a.greenT >= 0.1);
  assert.equal(a.ring.scale.x, 1);
  g.tap();
  assert.ok(!a.hit && a.queued);
  assert.deepEqual(told(g), []);
  g.tutorial.off = true;

  assert.equal(g.jobs.stats.timed, before, 'the training counts nothing');

  // ---------- a full truck does not end a row ----------
  // A big bucket fills the stock body in fewer than eight scoops.
  {
    const g = pit(), ex = g.excavator, a = ex.assist, T = g.world.terrain, plot = g.jobs.plot, S = g.jobs.stats;
    const ground = T.h.slice(), { dugVol } = plot, heap = g.truck.heap, empty = heap.clear.bind(heap);
    fitAll(g, 3);
    g.truck.capacity = 10;
    g.jobs.spoilNeeded = () => 30;
    heap.clear = () => {}; // tick() would empty the truck in the middle of a load
    const scoop = (press = true) => {
      T.h.set(ground);
      plot.dugVol = dugVol;
      g.until(() => a.greenT >= 0.1);
      if (press) g.tap();
      g.until(() => a.greenT < 0 || !a.active);
    };
    const load = () => { let n = 0; g.tap(); while (a.active) { scoop(); n++; } return n; };
    const drive = () => { g.active = g.truck; g.tick(); };
    const back = () => { empty(); g.active = ex; ex.setMode('dig'); g.wait(0.1); };
    const first = load();
    if (report) console.log('hits in one truck load', first, heap.volume());
    assert.ok(first >= 4 && first < 8, first + ' hits fill the truck');
    assert.deepEqual([a.row, a.kept, S.bestTimedRow], [0, first, first]);
    drive();
    Object.assign(g.sdk, { gameplayStop() {}, gameplayStart() {} });
    g.menuPaused = true;
    g.updatePause(); // a look at the menu on the way
    g.menuPaused = false;
    g.resetFps = () => {};
    g.updatePause();
    back();
    g.tap();
    g.until(() => a.state === 'cut');
    assert.equal(a.pace, 1, 'the arm starts at its usual pace again');
    while (a.active) scoop();
    assert.ok(S.bestTimedRow >= 8, 'the medal is within reach: ' + S.bestTimedRow);
    assert.equal(g.pops.at(-1), 'Good timing x' + S.bestTimedRow);
    assert.equal(S.timed, S.bestTimedRow);
    // the truck has its load and the player leaves without another press: no miss either
    const best = S.bestTimedRow;
    back();
    g.tap();
    scoop();
    g.jobs.spoilNeeded = () => 1;
    scoop(false);
    assert.deepEqual([a.row, a.kept], [0, best + 1]);
    drive();
    assert.equal(a.kept, best + 1);
    // leaving in the middle of a scoop ends it, and so does a scoop without a press
    back();
    g.tap();
    g.until(() => a.state === 'cut');
    drive();
    assert.equal(a.kept, 0);
    back();
    g.jobs.spoilNeeded = () => 30;
    g.tap();
    scoop();
    scoop(false);
    assert.deepEqual([a.row, a.kept], [0, 0], 'a missed scoop');
  }

  // reload in the middle of a row
  g.jobs.stats.timingTold = 1;
  row();
  const disk = {};
  g.sdk.setItem = (k, v) => { disk.save = v; return true; };
  g.active = ex;
  g.save.write();
  assert.ok(disk.save);
  const again = pit(disk);
  assert.deepEqual([again.jobs.current, again.excavator.assist.row, again.excavator.assist.pace], [1, 0, 1]);
  assert.equal(again.jobs.stats.timingTold, 1);
  assert.deepEqual([again.jobs.stats.timed, again.jobs.stats.bestTimedRow], [g.jobs.stats.timed, g.jobs.stats.bestTimedRow]);
  again.active = again.excavator;
  again.excavator.setMode('dig');
  again.tap();
  again.until(() => again.excavator.assist.state === 'lift');
  assert.deepEqual(told(again), [], 'told once, also after a reload');
  assert.equal(again.excavator.assist.pace, 1);
  console.log('timed scoops passed');
} finally {
  for (const name in saved) if (saved[name]) Object.defineProperty(globalThis, name, saved[name]); else delete globalThis[name];
}
