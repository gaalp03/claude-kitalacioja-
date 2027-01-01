// A curious player who takes the truck after one or two scoops: the lesson "Fill the truck" stays open and
// sends them back to the excavator, with the count and the way there. Whoever drives off anyway can tip and
// is paid. Real input, pit, truck, card and saves. Run from tools/test-unit.mjs (plain Node, no renderer), one
// process per `--part=0` to `--part=3`; without it all of them.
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
  const { setLang, LANGS } = await import('../src/core/i18n.js');
  setMaxListeners(0, window, document);
  document.body.append(new El('div', { id: 'ui' }));
  const el = (sel) => document.body.querySelector(sel);

  // a game with the real card; `disk` with a save in it: what a reload makes of it
  function start(disk, device, scheme = 'assist') {
    const old = disk.save && JSON.parse(disk.save).tutorial, g = boot(disk, { street: 0 });
    g.finds = null;
    g.world.collide = () => null;
    g.playTime = 10;
    g.touch = device === 'touch';
    g.hud = new Proxy({ goal: null }, { get: (o, k) => (k in o ? o[k] : () => {}) });
    g.audio = { play() {}, setWorldPaused() {} };
    g.resetFps = () => {};
    g.input = new Input(new EventTarget());
    pad.connected = device === 'gamepad';
    g.input.startWith(device);
    g.excavator.controlScheme = scheme;
    el('.tut')?.remove();
    g.tutorial = new Tutorial(g);
    if (old) g.tutorial.restore(old);
    g.device = device;
    g.paid = [];
    const pay = g.jobs.pay;
    g.jobs.pay = function (amount, reason, ...more) { if (/loaded!/.test(reason)) g.paid.push(reason); return pay.call(this, amount, reason, ...more); };
    g.disk = disk;
    g.tick = (n = 1) => {
      while (n--) {
        g.input.update(g.vehicles.indexOf(g.switching || g.active));
        g.handleGlobalInput();
        g.step(DT);
        g.jobs.update(DT);
        g.tutorial.update(DT);
        g.input.endFrame();
        for (const run of timers.splice(0)) run();
      }
    };
    g.tick(20);
    return g;
  }
  const until = (g, what, max = 60) => { for (let i = 0; i < max * 60; i++) { if (what()) return; g.tick(); } assert.fail('never happened: ' + what); };
  const key = (code, on) => window.dispatchEvent(Object.assign(new Event(on ? 'keydown' : 'keyup'), { code }));
  // into machine `i` the way each device does it
  function take(g, i) {
    const v = g.vehicles[i];
    if (g.device === 'keyboard') { key('Digit' + (i + 1), true); g.tick(); key('Digit' + (i + 1), false); } else if (g.device === 'touch') g.input.touchPress('v' + (i + 1)), g.tick(), g.input.touchRelease('v' + (i + 1));
    else g.callMachine(v);
    until(g, () => g.active === v, 5);
    g.tick(12);
  }
  function scoop(g) { // on Auto with the real arm, by hand as much at once
    const ex = g.excavator, a = ex.assist;
    if (ex.mode !== 'dig') ex.setMode('dig');
    if (ex.controlScheme === 'assist') {
      a.start();
      until(g, () => !a.active && g.dirt.packetCount === 0);
    } else {
      const { heap } = g.truck, n = 30;
      for (let i = 0; i < n; i++) heap.addAt(0, 0, 1.05 / n);
    }
    g.tick(70); // past the green check
  }
  const SAYS = {
    keyboard: [/^([\d.]+) of 3 m³ loaded\. Back to the excavator \(1\) and fill it up\.$/, 'Digit1'],
    gamepad: [/^([\d.]+) of 3 m³ loaded\. Back to the excavator and fill it up\. Hold Y/, 'pb-Y'],
    touch: [/^([\d.]+) of 3 m³ loaded\. Tap Excavator and fill it up\.$/, 'tg-btn'],
  };
  const near = (a, b) => Math.hypot(a.x - b.x, a.z - b.z) < 0.01;
  function sentBack(g, lesson, number, what) {
    const T = g.tutorial, [text, mark] = SAYS[g.device], load = g.truck.load();
    assert.equal(T.cur?.id, lesson, what);
    const m = el('.tut-te').textContent.match(text);
    assert.ok(m, `${what}: ${el('.tut-te').textContent}`);
    assert.ok(Math.abs(+m[1] - Math.floor(load * 10 + 1e-6) / 10) < 1e-9, `${what}: ${m[1]} for ${load}`);
    assert.equal(el('.tut-ti').textContent, 'Fill the truck', what);
    assert.ok(el('.tut-g').all.some((e) => (e.className + ' ' + (e.dataset.codes || '')).includes(mark)), what + ': picture');
    assert.ok(!el('.tut').classList.contains('blocked'), what);
    assert.equal(el('.tut').classList.contains('press'), g.device === 'keyboard', what + ': its key is a button');
    assert.equal(el('.tut-n').textContent, number, what + ': same number');
    assert.equal(el('.tut-pay').textContent, '+$250', what);
    assert.ok(near(T.prompt.target(), g.excavator.pos), what + ': arrow on the excavator');
    assert.deepEqual(['totruck', 'haul', 'tip'].filter((id) => T.done.has(id)), [], what);
  }
  const part = process.argv.find((a) => a.startsWith('--part='))?.slice(7), on = (n) => !part || +part === n;
  const reload = (g, scheme) => { g.save.write(); return start({ save: g.disk.save }, g.device, scheme); };

  for (const scheme of ['assist', 'simple']) for (const device of Object.keys(SAYS)) {
    if (!on(scheme === 'simple' ? 2 : device === 'keyboard' ? 0 : 1)) continue;
    const lesson = scheme === 'assist' ? 'fillauto' : 'fill', what = `${scheme} ${device}`;
    let g = start({}, device, scheme), number;
    for (const n of [1, 2]) {
      scoop(g);
      assert.equal(g.tutorial.cur.id, lesson, what);
      number ??= el('.tut-n').textContent;
      const card = el('.tut-te').textContent;
      take(g, 1);
      sentBack(g, lesson, number, `${what}, ${n}`);
      if (device === 'keyboard') {
        const text = el('.tut-te').textContent, load = g.truck.load();
        g = reload(g, scheme);
        assert.equal(g.active, g.truck);
        assert.ok(Math.abs(g.truck.load() - load) < 0.01);
        sentBack(g, lesson, number, `${what}, ${n}, reloaded`);
        assert.equal(el('.tut-te').textContent, text);
        el('.tut-g').click(); // the picture does what the key does
        until(g, () => g.active === g.excavator, 5);
        g.tick(12);
      } else take(g, 0);
      if (g.excavator.mode !== 'dig') g.excavator.setMode('dig');
      g.tick(12);
      assert.deepEqual([g.tutorial.cur.id, el('.tut-te').textContent, el('.tut-n').textContent], [lesson, card, number], what + ': the lesson goes on');
      assert.equal(el('.tut-pr i').style.width, Math.round(g.truck.load() / g.jobs.loadTarget() * 100) + '%', what);
      assert.deepEqual(g.jobs.starters, scheme === 'assist' || n ? ['bucket'] : [], what);
    }
    scoop(g);
    assert.ok(g.truck.load() >= g.jobs.loadTarget());
    assert.equal(g.tutorial.cur.id, 'totruck', what);
    assert.deepEqual(g.jobs.starters, ['bucket', 'load']);
    assert.deepEqual(g.paid, device === 'keyboard' ? ['Truck loaded!'] : ['First bucket loaded!', 'Truck loaded!'], what + ': each once, also after a reload');
    take(g, 1);
    g.tick(70);
    assert.equal(g.tutorial.cur.id, 'haul', what);
    assert.match(el('.tut-n').textContent, /^4 \//, what);
    const all = el('.tut-n').textContent;
    g = reload(g, scheme);
    assert.deepEqual([g.tutorial.cur.id, el('.tut-n').textContent], ['haul', all], what + ': full, reloaded');
    // filled, then a little lost beside the pit: no way back
    g = start({ save: g.disk.save }, device, scheme);
    g.tutorial.done.delete('totruck');
    const less = g.jobs.loadTarget() * 0.95 / g.truck.load();
    g.truck.heap.h.forEach((h, i, a) => { a[i] = h * less; });
    g.tick(12);
    assert.ok(g.tutorial.done.has('totruck') && g.truck.load() < g.jobs.loadTarget(), what);
  }

  // ---------- driven off with a part load ----------
  if (on(3)) for (const device of Object.keys(SAYS)) {
    let g = start({}, device);
    scoop(g);
    take(g, 1);
    const number = el('.tut-n').textContent, { def } = g.jobs.plot;
    const put = (x, z, heading = Math.PI / 2) => { g.truck.place(x, z, heading); g.truck.speed = 0; g.tick(12); };
    put(def.x + 19, -3.5 + def.z + 4);
    sentBack(g, 'fillauto', number, device + ', 19 m');
    put(def.x + 24, -4);
    g.tick(70);
    assert.equal(g.tutorial.cur.id, 'haul', device + ', driven off');
    assert.deepEqual(g.jobs.starters, ['bucket'], 'nothing for a part load');
    if (device === 'keyboard') {
      g = reload(g);
      assert.equal(g.tutorial.cur.id, 'haul', 'reloaded on the way');
    }
    g.truck.place(66, -46, 0);
    g.truck.speed = 0;
    g.tick(12);
    assert.equal(g.tutorial.cur.id, 'tip', device);
    const { money } = g.jobs, load = g.truck.load();
    g.input.setTouchAxis('tool', 0, 0);
    g.input.startWith(device);
    if (device === 'touch') { g.input.touchPress('tip'); g.tick(); g.input.touchRelease('tip'); }
    else if (device === 'keyboard') key('ArrowUp', true);
    else pad.axes[3] = -1;
    until(g, () => g.tutorial.done.has('tip') && g.truck.load() < 0.2, 40); // the last film stays in the body
    key('ArrowUp', false);
    pad.axes[3] = 0;
    g.tick(240);
    assert.ok(g.jobs.plot.spoil > load - 0.3 && g.jobs.money > money, `${device}: ${g.jobs.plot.spoil} of ${load} paid`);
    assert.equal(g.tutorial.cur.id, 'finishdig', device);
    take(g, 0);
    assert.match(g.tutorial.prompt.title, /^(Dig|Haul|Finish)/, device);
    assert.deepEqual(g.jobs.starters, ['bucket'], device);
  }

  // nothing left to haul, or a load that is worth the way: to the yard as before
  if (on(3)) {
    const g = start({}, 'keyboard'), J = g.jobs, p = J.plot;
    for (const [target, load, id] of [[20, 4.2, 'haul'], [20, 3.9, 'fillauto'], [0.1, 1, 'haul']]) {
      el('.tut')?.remove();
      g.tutorial = new Tutorial(g);
      p.spoilTarget = target;
      g.truck.heap.h.fill(load / g.truck.heap.h.length / g.truck.heap.cell ** 2);
      g.active = g.truck;
      g.tick(12);
      g.tutorial.okTimer = 0;
      g.tick(12);
      assert.equal(g.tutorial.cur.id, id, `${load} of ${target}`);
    }
    el('.tut')?.remove();
    p.spoilTarget = 20;
    g.tutorial = new Tutorial(g);
    g.tick(12);
    g.tutorial.okTimer = 0;
    g.tick(12);
    assert.equal(g.tutorial.cur.id, 'fillauto');
    assert.match(el('.tut-te').textContent, /^1 of 9 m³/, 'never more than the body holds');
  }

  // every language has its own words, and the numbers in them
  let talker;
  if (on(3)) for (const [lang] of LANGS) for (const device of Object.keys(SAYS)) {
    setLang(lang);
    talker ??= start({}, 'keyboard');
    const g = talker;
    el('.tut')?.remove();
    g.touch = device === 'touch';
    pad.connected = device === 'gamepad';
    g.input.startWith(device);
    g.truck.heap.h.fill(1.25 / g.truck.heap.h.length / g.truck.heap.cell ** 2);
    g.active = g.truck;
    g.tick(1);
    g.tutorial = new Tutorial(g);
    g.tick(12);
    g.tutorial.okTimer = 0;
    g.tick(12);
    const s = el('.tut-te').textContent;
    assert.match(s, /1\.2.*3/, lang);
    assert.doesNotMatch(s, /[{}]|undefined/);
    assert.equal(/loaded/.test(s), lang === 'en', s);
  }
  setLang('en');
  console.log('filling up passed');
} finally {
  for (const name in saved) if (saved[name]) Object.defineProperty(globalThis, name, saved[name]); else delete globalThis[name];
}
