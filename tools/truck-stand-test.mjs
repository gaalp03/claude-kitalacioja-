// The crew parks the truck so that it can drive off towards its road: never more than a right angle away
// from it, on every plot of a street. The stands are written down, so that a change for one plot shows
// what it does to all the others. Run from tools/test-unit.mjs once per street (`--street2`, `--street3`).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot, checkClear } = await import('./stand-world.mjs');
  const { digStand } = await import('../src/game/parking.js');
  // excavator x, z and truck x, z, heading in degrees
  const FIRST = {
    B: [-4, -33.5, 4.04, -31.32, 15], C: [25.5, -33.5, 33.09, -32.01, 30], D: [-11.5, 35, -19.29, 33.34, 180],
    E: [20.5, 38, 11.56, 37.16, 255], F: [-18, -60, -21.92, -53.12, 270],
  };
  const F = [-18, -60, -19.55, -52.99, 315];
  const SECOND = {
    B: [-4.5, -33.5, 3.09, -32.01, 30], C: [26, -33.5, 34.04, -31.32, 15], D: [-11.75, 34.25, -18.69, 30.49, 180],
    E: [19.5, 38, 11.53, 35.34, 195], F,
  };
  const stands = process.argv.includes('--street2') ? SECOND : process.argv.includes('--street3') ? { ...FIRST, F } : FIRST;
  const g = boot({}), J = g.jobs, { truck, excavator: ex } = g;
  const facing = (p, what) => {
    const { x, z } = truck.pos, a = Math.atan2(p.def.access.x - x, p.def.access.z - z) - truck.heading;
    const off = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) * 180 / Math.PI;
    assert.ok(off <= 90, `${p.id}, ${what}: the truck faces ${off.toFixed(0)}° away from its road`);
  };
  facing(J.plot, 'new game');
  for (const [i, p] of J.plots.entries()) {
    if (!i) continue;
    const q = J.plots[i - 1];
    q.state = 'finish';
    J.fastForward(q, { ph: 9, el: [] }, true);
    J.current = i;
    p.startDig();
    g.mixer.place(-48, 38, Math.PI);
    const side = q.toWorld(q.def.lotW / 2 + 3, 0);
    for (const [what, x, z] of [['crane at the last house', side.x, side.z], ['crane out of the way', -66, 40]]) {
      g.crane.place(x, z, 0);
      const s = digStand(p, ex, truck);
      assert.ok(s?.truck, `${p.id}, ${what}: room for both`);
      const at = [s.excavator.x, s.excavator.z, s.truck.x, s.truck.z, s.truck.heading * 180 / Math.PI];
      assert.deepEqual(at.map((v) => +v.toFixed(2)), stands[p.id], `${p.id}, ${what}`);
      ex.place(s.excavator.x, s.excavator.z, s.excavator.heading);
      truck.place(s.truck.x, s.truck.z, s.truck.heading);
      facing(p, what);
      checkClear(g, p);
    }
  }
} finally { globalThis.document = previous; }
console.log('truck stands passed');
