// A pit too big for one stand: once nothing is left in reach, the next free stand is outlined on the
// ground and one press of SCOOP takes excavator and truck there, until the pit is dug.
// Run from tools/test-unit.mjs (plain Node, no renderer) for the widest pit, which always needs a second
// stand; `BCDEF 02 --report` digs all of them, at stock and full upgrades, and prints every move.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
import { boot, checkClear } from './stand-world.mjs';
import { Guide } from '../src/game/guide.js';
import { soilInReach } from '../src/game/parking.js';

const oldDocument = globalThis.document;
globalThis.document = makeDocument();
const DT = 1 / 60, report = process.argv.includes('--report');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// a button with an edge, as the real input reports it
function button(g) {
  const I = g.input;
  I.edge = false;
  I.consume = (n) => { if (n !== 'action' || !I.edge) return false; I.edge = false; return true; };
  return (on) => { if (on && !I.held) I.edge = true; I.held = on; };
}
const tick = (g) => { g.step(DT); g.jobs.update(DT); };

// the pit of plot `id`, machines parked by the crew
function pit(id, level, scheme = 'assist') {
  const g = boot({}), J = g.jobs;
  g.excavator.capacity = 1.2 + 0.4 * level;
  g.excavator.speedBoost = 1 + 0.25 * level;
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
  g.excavator.controlScheme = scheme;
  g.guide = new Guide(g);
  g.camera = { position: g.player.pos.clone().set(0, 30, 0) };
  g.finds = null;
  J.spoilNeeded = () => 1; // only the digging counts here
  return g;
}

async function digAll(id, level) {
  const g = pit(id, level), J = g.jobs, p = J.plot, ex = g.excavator, press = button(g);
  const moves = [];
  let t = 0, searchMs = 0;
  const search = J.updateStand;
  J.updateStand = function (q) { const t0 = performance.now(), had = q.stand; search.call(this, q); if (q.stand && !had) searchMs = Math.max(searchMs, performance.now() - t0); };
  while (p.dug < p.digTarget && t < 900) {
    press(true);
    for (let i = 0; i < 30; i++, t += DT) tick(g);
    while (p.dug < p.digTarget && !(p.stand && !ex.assist.active) && t < 900) {
      if (g.truck.load() > 4) g.truck.heap.clear();
      tick(g);
      t += DT;
      if (!ex.assist.active && !p.stand && g.hints.length > 40) break;
    }
    if (p.dug >= p.digTarget) break;
    assert.ok(p.stand, `${id}${level}: stuck at ${(p.dug * 100).toFixed(0)}% after ${t.toFixed(0)} s`);
    // the button is still down: no move without a new press
    const at = ex.pos.clone();
    for (let i = 0; i < 90; i++) tick(g);
    await sleep(0);
    assert.ok(!g.moving && ex.pos.distanceTo(at) < 0.05, id + ': a held button does not move on');
    assert.ok(ex.assist.movesOn);
    g.guide.update(DT);
    assert.ok(g.guide.stand.visible && !g.guide.parking.visible);
    assert.equal(J.waypoint(), p.stand);
    const before = soilInReach(p, ex), to = p.stand;
    press(false);
    tick(g);
    press(true);
    tick(g);
    press(false);
    assert.ok(g.moving, 'one press moves');
    await sleep(300);
    assert.ok(!g.moving);
    assert.equal(ex.mode, 'dig');
    assert.ok(ex.assist.active, 'the arm digs on');
    assert.ok(Math.hypot(ex.pos.x - to.x, ex.pos.z - to.z) < 0.01, 'on the outline');
    const gain = soilInReach(p, ex) - before;
    assert.ok(gain >= 0.5, `${id}: ${gain} m³ more in reach`);
    checkClear(g, p);
    moves.push({ dug: +p.dug.toFixed(2), gain: +gain.toFixed(1), at: [to.x - p.def.x, to.z - p.def.z] });
  }
  if (report) console.log(id, level, `${t.toFixed(0)} s, search ${searchMs.toFixed(0)} ms`, p.dug.toFixed(3), JSON.stringify(moves));
  assert.ok(p.dug >= p.digTarget, `${id}: ${p.dug} of ${p.digTarget}`);
  for (let i = 0; i < 20; i++) tick(g);
  g.guide.update(DT);
  assert.equal(p.stand, null);
  assert.equal(g.guide.stand.visible, false, 'no outline once the pit is dug');
  return moves.length;
}

const ids = process.argv.find((a) => /^[B-F]+$/.test(a)) || 'E';
const levels = (process.argv.find((a) => /^[012]+$/.test(a)) || '2').split('').map(Number);
for (const id of ids) for (const level of levels) {
  const n = await digAll(id, level);
  if (id === 'E' || id === 'F') assert.ok(n >= 1, id + ' needs a second stand');
}

if (ids.includes('E')) for (const scheme of ['simple', 'pro']) {
  // by hand: the outline shows, no button moves a machine, and driving there works
  const g = pit('E', 0, scheme), p = g.jobs.plot, ex = g.excavator, press = button(g);
  const T = g.world.terrain;
  // dig out what this stand reaches
  for (let x = p.def.x - p.pit.hx; x <= p.def.x + p.pit.hx; x += 0.25) for (let z = p.def.z - p.pit.hz; z <= p.def.z + p.pit.hz; z += 0.25) {
    const d = Math.hypot(x - ex.pos.x, z - ex.pos.z);
    if (d < 8.3) { const k = T.idx(Math.round(T.gi(x)), Math.round(T.gi(z))); T.h[k] = p.lotLevel - p.pitDepth; }
  }
  const at = ex.pos.clone(), truck = g.truck.pos.clone();
  for (let i = 0; i < 30; i++) tick(g);
  g.guide.update(DT);
  assert.ok(p.stand && g.guide.stand.visible, scheme + ' shows the outline');
  assert.equal(ex.assist.movesOn, false);
  press(true);
  for (let i = 0; i < 60; i++) tick(g);
  press(false);
  await sleep(300);
  assert.ok(!g.moving && ex.pos.distanceTo(at) < 0.05 && g.truck.pos.distanceTo(truck) < 0.05, scheme + ' never moves a machine');
  const to = p.stand;
  ex.setMode('drive');
  for (let i = 0; i < 30; i++) tick(g);
  assert.equal(p.stand, to, 'the outline stays while driving');
  ex.place(to.x + 0.5, to.z, to.heading);
  for (let i = 0; i < 30; i++) tick(g);
  g.guide.update(DT);
  assert.equal(p.stand, null, 'and goes on arrival');
  assert.equal(g.guide.stand.visible, false);
}
globalThis.document = oldDocument;
