// The pits of the other street (valleys 2, 4, 6...): SCOOP alone digs every one of them from its stands.
// Run from tools/test-unit.mjs (plain Node, no renderer) with the third-level machines, and with stock ones
// for the pit the machines start at; plots and levels can be given: `ABCDEF 03 --report`.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
import { boot, checkClear, fitAll } from './stand-world.mjs';

const old = globalThis.document;
globalThis.document = makeDocument();
const DT = 1 / 60, report = process.argv.includes('--report');
const ids = process.argv.find((a) => /^[A-F]+$/.test(a)), levels = process.argv.find((a) => /^[0-3]+$/.test(a));

async function dig(id, level) {
  const g = boot({}, { street: 1 }), J = g.jobs, ex = g.excavator, I = g.input;
  fitAll(g, level);
  const i = 'ABCDEF'.indexOf(id);
  if (i) { // the first one starts where the machines stand in a new valley
    for (const p of J.plots.slice(0, i)) { p.state = 'finish'; J.fastForward(p, { ph: 9, el: [] }, true); }
    J.current = i;
    J.plot.startDig();
    J.upNext = 'bring';
    g.crane.place(20, 0, 0);
    g.bringMachines();
    g.startDigging();
  }
  ex.controlScheme = 'assist';
  g.finds = null;
  const p = J.plot;
  if (i) checkClear(g, p);
  else for (const v of [ex, g.truck]) for (const c of v.colliders) { const at = v.toWorld(c.x, c.z); assert.ok(!p.inPit(at.x, at.z, c.r), `${v.type} beside the first pit`); } // the truck starts on the driveway
  let edge = false, t = 0, moves = 0;
  I.consume = (n) => n === 'action' && edge && !(edge = false);
  const press = (on) => { if (on && !I.held) edge = true; I.held = on; };
  const tick = () => { g.step(DT); J.update(DT); t += DT; };
  J.spoilNeeded = () => 1; // the trips to the yard are another test
  while (p.dug < p.digTarget) {
    assert.ok(t < 600, `${id}${level}: stuck at ${(p.dug * 100).toFixed(0)}%`);
    if (g.truck.load() > 4) g.truck.heap.clear();
    press(true);
    tick();
    if (!p.stand || !ex.assist.movesOn) continue;
    press(false);
    tick();
    press(true);
    tick();
    assert.ok(g.moving, id + ': SCOOP moves on');
    while (g.moving) await new Promise((r) => setTimeout(r, 20));
    checkClear(g, p);
    moves++;
  }
  if (report) console.log(id, level, p.def.design, `${t.toFixed(0)} s, ${moves} moves, ${(p.dug * 100).toFixed(0)}%`);
}

try {
  for (const id of ids || 'ABCDEF') for (const level of levels || (id === 'A' ? '03' : '3')) await dig(id, +level);
} finally {
  globalThis.document = old;
}
