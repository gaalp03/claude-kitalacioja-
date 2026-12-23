// Once the plot needs no more spoil hauled, a full truck (or one out of reach) no longer stops the
// digging: SCOOP empties the bucket on heaps beside the pit, which the crew clears before the pour.
// Run from tools/test-unit.mjs (plain Node, no renderer) for plot E; `BCDEF 023 --report` digs all pits
// that way, at stock, a first valley's and full upgrades, and prints the heaps (`--full`: with nothing dug before).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
import { boot, fitAll } from './stand-world.mjs';
import { heapSpot } from '../src/game/parking.js';
import { ROADS } from '../src/world/layout.js';
import { segDist } from '../src/world/world.js';

const oldDocument = globalThis.document;
globalThis.document = makeDocument();
const DT = 1 / 60, report = process.argv.includes('--report');
const TOLD = /crew clears the rest/, FULL = /truck is full/, SPILLED = /Soil spilled/, FETCH = /Bring the dump truck/;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const count = (g, re) => g.hints.filter((h) => re.test(h)).length;

// plot `id` with its machines parked by the crew, `needed` m³ still to haul and `load` m³ in the truck
function pit(id, level, needed, load) {
  const g = boot({}), J = g.jobs;
  for (const p of J.plots) {
    if (p.id === id) break;
    p.state = 'finish';
    J.fastForward(p, { ph: 9, el: [] }, true);
  }
  J.current = 'ABCDEF'.indexOf(id);
  J.plot.startDig();
  J.upNext = 'bring';
  g.crane.place(20, 0, 0);
  g.bringMachines();
  g.startDigging();
  fitAll(g, level);
  if (level < 3) g.truck.capacity = 10;
  g.finds = null;
  J.plot.found = true;
  J.starters = ['bucket', 'load'];
  J.plot.spoil += J.spoilNeeded(J.plot) - needed;
  assert.ok(Math.abs(J.spoilNeeded(J.plot) - needed) < 1e-6);
  fill(g, load);
  const I = g.input;
  I.edge = false;
  I.consume = (n) => { if (n !== 'action' || !I.edge) return false; I.edge = false; return true; };
  g.press = (on) => { if (on && !I.held) I.edge = true; I.held = on; };
  return g;
}
function fill(g, load) {
  g.truck.heap.clear();
  while (g.truck.load() < load) for (let x = -0.6; x <= 0.6; x += 0.3) for (let z = -1.5; z <= 1.5; z += 0.5) g.truck.heap.addAt(x, z, load / 300);
}
const tick = (g) => { g.step(DT); g.jobs.update(DT); };

// Watch where every clump of soil lands and where any of it comes to lie.
function watch(g, p) {
  const T = g.world.terrain, was = T.h.slice(), land = g.dirt._land, seen = { landed: 0, inPit: 0, was, clumps: [], reDug: 0 };
  const onDug = g.jobs.onDug;
  g.jobs.onDug = function (vol, at) {
    if (!p.inPit(at.x, at.z, 0.6) && !['cut', 'scoop', 'lift'].includes(g.excavator.assist.state)) seen.reDug += vol;
    return onDug.call(this, vol, at);
  };
  g.dirt._land = function (c, silent) {
    seen.landed += c.vol;
    seen.clumps.push([c.x, c.z, c.vol, c.mat]);
    if (p.inPit(c.x, c.z, 0.6)) seen.inPit += c.vol;
    return land.call(this, c, silent);
  };
  // The heaps alone, from the same clumps on the ground as it was: a full bucket also pushes some soil
  // over the edge of the pit on its way up, truck or not.
  seen.heaps = () => {
    const now = T.h.slice(), mat = T.mat.slice();
    T.h.set(was);
    for (const [x, z, vol, m] of seen.clumps) T.deposit(x, z, vol, 0.62, m);
    const out = raised();
    T.h.set(now);
    T.mat.set(mat);
    return out;
  };
  const raised = () => {
    let vol = 0, near = Infinity, top = 0, road = Infinity, machine = Infinity, prop = false, edge = Infinity;
    T.forRect(p.def.x - 30, p.def.z - 30, p.def.x + 30, p.def.z + 30, (k, x, z) => {
      const up = T.h[k] - Math.max(was[k], T.h0[k]);
      if (up < 0.04) return;
      vol += up * T.cellArea;
      top = Math.max(top, up);
      near = Math.min(near, Math.max(Math.abs(x - p.def.x) - p.pit.hx, Math.abs(z - p.def.z) - p.pit.hz));
      edge = Math.min(edge, p.lot.hx + 2 - Math.abs(x - p.def.x), p.lot.hz + 2 - Math.abs(z - p.def.z));
      for (const r of [...ROADS, ...g.world.drives]) road = Math.min(road, segDist(x, z, r).d - r.w / 2);
      for (const c of g.truck.colliders) { const w = g.truck.toWorld(c.x, c.z); machine = Math.min(machine, Math.hypot(x - w.x, z - w.z) - c.r); }
      prop ||= g.world.collide({ x, z }, 0.05);
    });
    return { vol, near, top, road, machine, prop, edge };
  };
  return seen;
}

// what was hauled so far came out of the ground nearest to the excavator
function dugBefore(g, p) {
  const T = g.world.terrain, floor = p.lotLevel - p.pitDepth, cells = [];
  T.forRect(p.def.x - p.pit.hx, p.def.z - p.pit.hz, p.def.x + p.pit.hx, p.def.z + p.pit.hz, (k, x, z) => cells.push([Math.hypot(x - g.excavator.pos.x, z - g.excavator.pos.z), k]));
  cells.sort((a, b) => a[0] - b[0]);
  p.dugVol = 0;
  for (const [, k] of cells) {
    if (p.dugVol >= p.spoilTarget) break;
    p.dugVol += (T.h[k] - floor) * T.cellArea;
    T.h[k] = floor;
  }
  g.jobs.stats.dug = p.dugVol;
}

async function digAll(id, level, load, setup) {
  const g = pit(id, level, 0, load), J = g.jobs, p = J.plot, ex = g.excavator;
  if (!process.argv.includes('--full')) dugBefore(g, p);
  setup?.(g);
  const seen = watch(g, p), before = { money: J.money, hauled: J.stats.hauled, spoil: p.spoil, dug: J.stats.dug, load: g.truck.load() };
  let t = 0, moves = 0;
  g.press(true);
  while (p.state === 'dig' && t < 300) {
    tick(g);
    t += DT;
    if (p.stand && ex.assist.movesOn) { // let go and press again
      g.press(false); tick(g); g.press(true); tick(g);
      assert.ok(g.moving, id + ': SCOOP moves on past the full truck');
    }
    if (g.moving) { // the screen fades in real time
      while (g.moving) await sleep(20);
      moves++;
    }
    if (!ex.assist.active && !g.moving && !p.stand && (g.idle = (g.idle || 0) + DT) > 20) break;
    if (ex.assist.active) g.idle = 0;
  }
  const heaps = seen.heaps();
  if (report) console.log(id, level, load.toFixed(0), `${t.toFixed(0)} s, ${moves} moves, state ${p.state}, dug ${p.dug.toFixed(2)}/${p.digTarget}, truck +${(g.truck.load() - before.load).toFixed(1)}`, JSON.stringify(heaps, (k, v) => (typeof v === 'number' ? +v.toFixed(2) : v)), 'in pit', seen.inPit.toFixed(2), 'landed', seen.landed.toFixed(1), g.hints);
  return { g, p, seen, before, heaps, moves };
}

function check(id, { g, p, seen, before, heaps }) {
  const J = g.jobs;
  assert.equal(p.state, 'pour', id + ': dug by SCOOP alone');
  assert.ok(seen.landed > 3, id + ': soil went onto heaps');
  assert.ok(seen.inPit < 0.05, id + ': none of it falls back into the pit');
  assert.ok(heaps.near > 0.6, `${id}: heaps stay ${heaps.near} m off the pit`);
  assert.ok(heaps.road > 0 && heaps.machine > 0 && !heaps.prop, id + ': clear of road, truck and stores');
  assert.ok(heaps.edge >= 0, id + ': inside the area the crew clears');
  assert.ok(seen.reDug < 0.001, `${id}: the arm swings over the heaps, ${seen.reDug} m³ picked up again`);
  assert.ok(J.stats.dug - p.dugVol < 0.6, `${id}: ${J.stats.dug} m³ dug, ${p.dugVol} counted`); // teeth just past the edge, as when loading the truck
  assert.ok(p.dug >= Math.min(1, p.dugVol / p.pitVolume) - 1e-9);
  assert.equal(J.stats.hauled, before.hauled);
  assert.equal(p.spoil, before.spoil);
  assert.equal(J.money - before.money, Math.round(1500 * J.payMultiplier()), 'only the finished pit is paid');
  const T = g.world.terrain;
  let left = 0;
  T.forRect(p.def.x - 30, p.def.z - 30, p.def.x + 30, p.def.z + 30, (k) => { left = Math.max(left, T.h[k] - seen.was[k]); });
  assert.ok(left <= 0.04 + 1e-6, `${id}: heaps are gone, ${left} m left`);
  assert.equal(count(g, TOLD), 1, 'told once');
  for (const re of [FULL, SPILLED, FETCH]) assert.equal(count(g, re), 0, String(re));
  assert.equal(p.serialize().hp, 1, 'and not again after a reload');
}

const ids = process.argv.find((a) => /^[A-F]+$/.test(a)) || 'E';
const levels = (process.argv.find((a) => /^[0123]+$/.test(a)) || '23').split('').map(Number);
for (const id of ids) for (const level of levels) {
  const run = await digAll(id, level, level < 3 ? 11 : 20.9);
  if (!report) { check(id, run); assert.ok(Math.abs(run.g.truck.load() - run.before.load) < 1e-6, 'the full truck is left alone'); }
  else try { check(id, run); } catch (e) { console.log('FAIL', id, level, e.message); }
}

if (!report) {
  // out of reach (left on the way to the yard) an empty truck is not missed either, until SCOOP moves
  // on to the next stand and the crew brings it along
  check('E', await digAll('E', 2, 0, (g) => g.truck.place(66, -30, 0)));

  // with 1 m³ still to haul nothing changes: the full truck has to go
  const g = pit('E', 2, 1, 11), p = g.jobs.plot, seen = watch(g, p);
  g.press(true);
  for (let t = 0; t < 10; t += DT) tick(g);
  assert.equal(g.excavator.assist.active, false);
  assert.ok(count(g, FULL) >= 1 && count(g, TOLD) === 0, String(g.hints));
  assert.equal(seen.landed, 0);
  assert.equal(p.dug, 0);
  // nor does a truck with room: it is loaded, quota or not
  for (const needed of [1, 0]) {
    const g2 = pit('E', 2, needed, 0), seen2 = watch(g2, g2.jobs.plot);
    g2.press(true);
    for (let t = 0; t < 12; t += DT) tick(g2);
    assert.ok(g2.truck.load() > 1 && seen2.landed < 0.1 && !g2.hints.length, `needed ${needed}: ${g2.truck.load()} loaded, ${seen2.landed} spilled, ${g2.hints}`);
  }
  // spilled by hand, soil gets today's nudge until the quota is met
  for (const needed of [1, 0]) {
    const g3 = pit('E', 0, needed, 11), ex = g3.excavator;
    ex.controlScheme = 'simple';
    const at = heapSpot(g3.jobs.plot, ex);
    ex.swing = Math.atan2(at.x - ex.pos.x, at.z - ex.pos.z) - ex.heading;
    tick(g3);
    ex.assist.spilled = 1;
    ex.spillRate = 1;
    ex.assist.update(DT, null);
    assert.equal(count(g3, SPILLED), needed);
    assert.equal(count(g3, TOLD), 1 - needed);
  }
}
globalThis.document = oldDocument;
