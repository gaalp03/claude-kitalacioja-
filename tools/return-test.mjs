// More spoil to haul after a tip: whoever calls the excavator from the Spoil Yard finds the empty truck
// beside it, and the next bucket lands in it without any driving. Run from tools/test-unit.mjs (plain Node,
// no renderer). `--part=0`, `1` or `3` runs one street alone, `2` the rest, `CDEF 03 --report` digs and hauls
// the whole pits at these upgrade levels and prints every return.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
const before = { document: globalThis.document, window: globalThis.window, setTimeout: globalThis.setTimeout };
globalThis.document = makeDocument();
globalThis.window = { addEventListener() {}, innerWidth: 1280, innerHeight: 720 };

const { boot, checkClear, fitAll } = await import('./stand-world.mjs');
const { ZONES } = await import('../src/world/layout.js');
const { Hud } = await import('../src/ui/hud.js');

const only = process.argv.find((a) => a.startsWith('--part='))?.slice(7), part = (n) => !only || +only === n;
const report = process.argv.includes('--report'), DT = 1 / 60;
const timers = [];
const fade = () => { for (const run of timers.splice(0)) run(); };
const at = (v) => [v.pos.x, v.pos.z, Math.sin(v.heading), Math.cos(v.heading)];
const round = (list) => list.map((v) => Math.round(v * 100) / 100 + 0);
const NEAR_PIT = 'Bring the dump truck within reach of the arm - the bucket waits for it.';
const PROMPT = 'To the excavator - the crew brings the truck';

const tick = (g) => {
  g.time += DT;
  for (const v of [g.excavator, g.truck]) v.update(DT, v === g.active ? g.input : null);
  g.dirt.update(DT);
  g.jobs.update(DT);
};
const run = (g, s, done) => {
  for (let n = 0; n < s / DT; n++) { if (done?.()) return true; tick(g); }
  return !!done?.();
};
function fill(truck, vol) {
  truck.heap.h.fill(1);
  truck.heap.h.fill(vol / truck.load());
  assert.ok(Math.abs(truck.load() - vol) < 0.01);
}
// a valley with the pit of plot `id` just begun, machines brought by the crew
function pit(id, street, level = 0) {
  const g = boot({}, { street }), J = g.jobs, I = g.input;
  I.fleetIndex = null;
  I.edges = new Set();
  I.consume = (n) => I.edges.delete(n);
  I.keyLabel = (c) => c;
  g.finds = null;
  if (level) fitAll(g, level);
  J.current = 'ABCDEF'.indexOf(id);
  J.plot.startDig();
  J.upNext = 'bring';
  g.bringMachines();
  g.startDigging();
  J.plot.wish = { kind: 'stores', hard: true, state: 'open', progress: 0 };
  g.hud = new Proxy({ promptEl: document.createElement('div') }, { get: (o, k) => o[k] ?? (() => {}) });
  return g;
}
const press = (g, name) => { g.input.edges.add(name); g.input.held = name === 'action'; };
function prompt(g) {
  const hud = Object.assign(Object.create(Hud.prototype), { game: g, promptEl: document.createElement('div') });
  hud.updatePrompt();
  return hud._prompt || '';
}
// the truck with its load backed into the yard, the player at the wheel
function toYard(g) {
  const s = ZONES.spoil;
  g.input.held = false;
  g.callMachine(g.truck);
  fade();
  g.truck.place(s.x, s.z + 4, 0);
  assert.ok(g.truck.canTip());
}
function tip(g) {
  const { truck, jobs: J } = g;
  assert.ok(!prompt(g).includes(PROMPT), 'not before the tip');
  press(g, 'tip');
  assert.ok(run(g, 40, () => truck.load() <= 0.35 && !truck.autoTip && !truck.unloading && truck.tip === 0), 'tipped');
  run(g, 3); // the last slice is paid
  assert.ok(J.spoilNeeded(J.plot) > 0);
}
// Calls the excavator, holds SCOOP and waits for the next bucket in the truck.
function back(g, name) {
  const { truck, excavator: ex, jobs: J } = g, p = J.plot, stood = at(ex), t0 = performance.now();
  g.callMachine(ex);
  assert.ok(truck.pos.z < -30, name + ': not before the picture is dark');
  const crumbs = truck.load();
  fade();
  const ms = performance.now() - t0;
  assert.deepEqual(at(ex), stood, name + ': the excavator stays');
  assert.ok(ex.assist.inReach(ex.assist.bed()), name + ': beside it');
  assert.equal(truck.load(), crumbs);
  checkClear(g, p);
  assert.ok(!J.truckWanted && !timers.length);
  g.hints.length = 0;
  ex.setMode('dig');
  press(g, 'action');
  const parked = at(truck), n = g.hints.length;
  assert.ok(run(g, 25, () => truck.load() > crumbs + 0.3), `${name}: a bucket in the truck, ${g.hints}`);
  assert.deepEqual(round(at(truck)), round(parked));
  assert.ok(!g.hints.slice(n).includes(NEAR_PIT));
  return ms;
}

try {
  globalThis.setTimeout = (cb) => timers.push(cb);
  if (report) {
    const ids = process.argv.find((a) => /^[A-F]+$/.test(a)) || 'CDEF', levels = process.argv.find((a) => /^[0123]+$/.test(a)) || '0';
    for (const street of [0, 1, 3].filter(part).map((n) => Math.min(n, 2))) for (const level of levels) for (const id of ids) {
      const g = pit(id, street, +level), { truck, excavator: ex, jobs: J } = g, p = J.plot, out = [];
      let guard = 0;
      while (p.state === 'dig' && J.spoilNeeded(p) > 0 && guard++ < 60) {
        // SCOOP until the truck has its load, moving on where the arm has nothing left
        press(g, 'action');
        tick(g);
        run(g, 20, () => p.state !== 'dig' || timers.length || truck.load() >= J.loadTarget() || (p.stand && !ex.assist.active));
        g.input.held = false;
        fade();
        if (p.state !== 'dig' || truck.load() < J.loadTarget() || J.spoilNeeded(p) === 0) continue;
        run(g, 3, () => !ex.assist.active);
        toYard(g);
        press(g, 'tip');
        run(g, 40, () => p.state !== 'dig' || (truck.load() <= 0.35 && !truck.unloading && truck.tip === 0));
        if (p.state !== 'dig') break;
        const more = J.spoilNeeded(p), t0 = performance.now();
        g.callMachine(ex);
        fade();
        const dist = Math.hypot(truck.pos.x - ex.pos.x, truck.pos.z - ex.pos.z);
        out.push(`${p.dug.toFixed(2)} dug, ${more.toFixed(1)} m³ left: ${more > 0 ? (ex.assist.inReach(ex.assist.bed()) ? 'beside' : p.stand ? 'at next stand' : 'NOT') + ' ' + dist.toFixed(1) + ' m' : 'met'} ${(performance.now() - t0).toFixed(0)} ms`);
        ex.setMode('dig');
      }
      console.log(street + 1, id, level, p.state, guard, out.join(' | '));
    }
  } else {
  for (const street of [0, 1, 3].filter(part).map((n) => Math.min(n, 2))) for (const id of 'CDEF') {
    const g = pit(id, street), { truck, excavator: ex, jobs: J } = g, name = `street ${street + 1}, ${id}`;
    press(g, 'action');
    assert.ok(run(g, 25, () => truck.load() > 0.4), name);
    g.input.held = false;
    run(g, 3, () => !ex.assist.active);
    const load = Math.min(8, J.plot.spoilTarget - 2); // on some plots of the second street one full load would do
    fill(truck, load);
    toYard(g);
    tip(g);
    assert.ok(prompt(g).includes(PROMPT), name + ': the prompt says so');
    const kept = () => JSON.stringify([J.haul.serialize(), J.plot.wish, J.plot.spoil, J.money]), was = kept();
    if (load > 4) assert.ok(J.haul.row === 1 && J.plot.wish.state === 'open', name + ': a smooth haul');
    back(g, name);
    assert.equal(kept(), was, name + ': streak, wish and money stay as they were');
    assert.equal(prompt(g), '');
  }

  if (part(2)) {
    // ---------- nothing to fetch ----------
    let g = pit('C', 0), { truck, excavator: ex, jobs: J } = g, p = J.plot;
    const s = ZONES.spoil, beside = at(truck);
    const call = () => { g.callMachine(truck); fade(); g.callMachine(ex); fade(); };
    call();
    assert.deepEqual(at(truck), beside, 'in reach already');
    const yard = [s.x, s.z + 4, 0], waits = [s.x, s.z + 4, 0, 1];
    for (const [load, spoil, why] of [[2, 0, 'soil aboard'], [0.5, 0, 'a little soil aboard'], [0, p.spoilTarget, 'quota met']]) {
      fill(truck, load);
      p.spoil = spoil;
      truck.place(...yard);
      call();
      assert.deepEqual(at(truck), waits, why);
      g.callMachine(truck);
      fade();
      assert.equal(prompt(g), '', why);
    }
    // driving back by hand: no prompt once out of the yard, and the other machines fetch nothing
    truck.heap.clear();
    p.spoil = 0;
    truck.place(s.x, 0, Math.PI / 2);
    assert.equal(prompt(g), '');
    const road = at(truck);
    for (const v of [g.crane, g.mixer]) { g.callMachine(v); fade(); assert.deepEqual(at(truck), road); }
    // the last tap counts: back in the truck before the picture was dark
    g.callMachine(ex);
    g.callMachine(truck);
    fade();
    assert.deepEqual(at(truck), road);

    // ---------- called away while the body still empties ----------
    truck.place(...yard);
    fill(truck, 4);
    press(g, 'tip');
    run(g, 40, () => truck.load() < 1.5);
    g.input.held = false;
    g.callMachine(ex);
    fade();
    assert.ok(truck.load() > 0.5 && truck.pos.z < -30, 'not with soil aboard');
    ex.setMode('dig');
    press(g, 'action');
    assert.ok(run(g, 30, () => timers.length), 'fetched when the bucket waits for it');
    assert.ok(g.moving && truck.pos.z < -30 && ex.fill > 0.5);
    fade();
    assert.ok(!g.moving && ex.assist.inReach(ex.assist.bed()));
    checkClear(g, p);
    const left = truck.load();
    assert.ok(run(g, 15, () => truck.load() > left + 0.3), 'and the bucket lands in it');
    assert.ok(!g.hints.includes(NEAR_PIT));

    // a loaded truck out of reach still has to be driven, and no room is said once in a while
    for (const block of ['loaded', 'no room']) {
      g.input.held = false;
      run(g, 12, () => !ex.assist.active);
      truck.place(...yard);
      fill(truck, block === 'loaded' ? 5 : 0);
      const { colliders } = truck;
      if (block === 'no room') truck.colliders = [{ x: 0, z: 0, r: 8 }];
      g.hints.length = 0;
      press(g, 'action');
      assert.ok(run(g, 25, () => g.hints.includes(NEAR_PIT)), block);
      assert.ok(!g.moving && !timers.length && truck.pos.z < -30, block);
      truck.colliders = colliders;
    }

    // ---------- nothing left in reach here: the truck waits at the next stand ----------
    g = pit('E', 0);
    ({ truck, excavator: ex, jobs: J } = g);
    p = J.plot;
    press(g, 'action');
    assert.ok(run(g, 25, () => ex.assist?.state === 'lift' && ex.fill > 0.5));
    g.input.held = false;
    const T = g.world.terrain;
    for (let x = p.def.x - p.pit.hx; x <= p.def.x + p.pit.hx; x += 0.25) for (let z = p.def.z - p.pit.hz; z <= p.def.z + p.pit.hz; z += 0.25) {
      if (Math.hypot(x - ex.pos.x, z - ex.pos.z) < 8.3) T.h[T.idx(Math.round(T.gi(x)), Math.round(T.gi(z)))] = p.lotLevel - p.pitDepth;
    }
    truck.place(...yard);
    truck.heap.clear();
    // not with a full bucket: that one is emptied first, after a single fade
    assert.ok(run(g, 10, () => timers.length), 'fetched');
    fade();
    assert.ok(ex.assist.inReach(ex.assist.bed()), 'beside the excavator');
    assert.ok(run(g, 15, () => truck.load() > 0.3 && !ex.assist.active) && !timers.length);
    p.stand = null;
    truck.place(...yard);
    truck.heap.clear();
    g.callMachine(truck);
    fade();
    g.callMachine(ex);
    fade();
    ex.setMode('dig');
    run(g, 1);
    assert.ok(p.stand, 'the next stand is outlined');
    const bed = truck.toWorld(0, -1.2), d = Math.hypot(bed.x - p.stand.x, bed.z - p.stand.z);
    assert.ok(d > 3 && d < 9.4, 'the truck stands beside it: ' + d.toFixed(1));
    checkClear(g, p);
    press(g, 'action');
    tick(g);
    assert.ok(g.moving, 'SCOOP moves on');
    fade();
    assert.ok(ex.assist.inReach(ex.assist.bed()));
    checkClear(g, p);
  }
  }
} finally {
  Object.assign(globalThis, before);
}
console.log('truck return passed');
