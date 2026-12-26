// The street of the second valley keeps its houses through a reload in the middle of every phase, with the
// real flatbed. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const before = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot } = await import('./stand-world.mjs');
  const { streetPlots } = await import('../src/world/layout.js');
  const NAMES = streetPlots(1).map((p) => p.name), names = (g) => g.jobs.plots.map((p) => p.def.name);
  const load = (disk, options) => boot(disk, options);
  {
    const disk = {}, i = 1; // the two-storey house, which has every kind of phase
    let g = load(disk, { street: 1, flatbed: true });
    g.meta.teaseTomorrow = () => {};
    const id = 'B', again = (what) => {
      const was = g.jobs.serialize();
      g.save.write();
      g = load(disk, { flatbed: true });
      g.meta.teaseTomorrow = () => {};
      assert.deepEqual(names(g), NAMES, `${id} ${what}: the houses`);
      const now = g.jobs.serialize();
      assert.deepEqual(now.plots, was.plots, `${id} ${what}`);
      assert.deepEqual([now.cur, now.street, now.money], [was.cur, 1, was.money]);
      return g.jobs.plot;
    };
    for (const q of g.jobs.plots.slice(0, i)) { g.jobs.fastForward(q, { ph: 9, el: [] }, true); q.setExtras(1); }
    g.jobs.current = i;
    let p = g.jobs.plot;
    if (p.state === 'locked') p.startDig();
    p.spoil = 1.5;
    p = again('dig');
    p.startPour();
    p.poured = 3;
    p = again('pour');
    p.poured = p.pourTarget;
    p.updatePour(0);
    p.finishSlab();
    g.jobs.requestDelivery(p, 0);
    p = again('delivery');
    for (let ph = 0; ph < p.phases.length; ph++) {
      g.delivery.state = 'idle';
      p.startElements(ph);
      p.place(p.activeElements()[0], true);
      p = again(p.phases[ph].id);
      assert.equal(p.activeElements().filter((el) => el.state === 'placed').length, 1);
      for (const el of p.activeElements()) if (el.state !== 'placed') p.place(el, false);
    }
    g.delivery.state = 'idle';
    p.startFinish();
    p.levelLot();
    p.addGarden();
    g.jobs.completePlot(p);
    p.setExtras(2);
    again('handed over');
    assert.deepEqual([g.jobs.plots[i].state, g.jobs.plots[i].extras, g.jobs.current], ['done', 2, i + 1]);
  }
} finally {
  globalThis.document = before;
}
