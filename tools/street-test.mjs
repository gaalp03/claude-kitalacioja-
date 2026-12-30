// The second valley has another street: the same six houses on other plots (the third one: village-test.mjs). Rules, names on signs and
// cards, slabs and older saves. Run from tools/test-unit.mjs (plain Node, no renderer).
// Digging is in street-dig-test.mjs, reloads in street-save-test.mjs, the crane and the flatbed in park-test.mjs.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const before = { document: globalThis.document, location: globalThis.location };
globalThis.document = makeDocument();
globalThis.location = { search: '', reload() {} };
// what is written on the signs
const written = [], create = document.createElement.bind(document);
document.createElement = (tag) => {
  const el = create(tag);
  if (tag === 'canvas') {
    const get = el.getContext.bind(el);
    el.getContext = (...a) => { const c = get(...a); return new Proxy(c, { get: (o, k) => (k === 'fillText' ? (s) => written.push(s) : typeof o[k] === 'function' ? o[k].bind(o) : o[k]), set: (o, k, v) => { o[k] = v; return true; } }); };
  }
  return el;
};

try {
  const { boot } = await import('./stand-world.mjs');
  const { PLOTS, savedStreet, streetPlots } = await import('../src/world/layout.js');
  const { DESIGNS } = await import('../src/game/designs.js');
  const { Meta } = await import('../src/game/meta.js');
  const { nextValley, valleyText } = await import('../src/ui/valley-card.js');
  const DT = 1 / 30;

  // ---------- the plan ----------
  assert.equal(streetPlots(0), PLOTS, 'the first valley is as it was');
  const other = streetPlots(1);
  assert.deepEqual(other.map((p) => p.id + ' ' + p.design), ['A cottage', 'B house2', 'C garage', 'D bungalow', 'E villa', 'F workshop']);
  other.forEach((p, i) => {
    const lot = PLOTS[i], from = PLOTS.find((q) => q.design === p.design);
    assert.equal(p.name, from.name, 'the name moves with the house');
    assert.equal(from.lotW, lot.lotW, p.id + ': an equally wide lot');
    assert.deepEqual({ ...p, name: 0, design: 0 }, { ...lot, name: 0, design: 0 }, p.id + ': lot, letter and driveway stay');
  });
  const pay = (list) => list.reduce((sum, p) => sum + DESIGNS[p.design].pay, 0);
  assert.equal(pay(other), pay(PLOTS));
  for (const odd of [null, {}, { jobs: null }, { jobs: {} }, { jobs: { cycle: 1 } }, { jobs: { street: '1' } }, { jobs: { street: 7 } }]) assert.equal(savedStreet(odd), 0);
  assert.equal(savedStreet({ jobs: { street: 1 } }), 1);

  const names = (g) => g.jobs.plots.map((p) => p.def.name);
  const NAMES = [PLOTS, other, streetPlots(2)].map((list) => list.map((p) => p.name));
  const keep = (g) => { g.save.write(); return JSON.parse(g.disk.save); };
  const load = (disk, options) => Object.assign(boot(disk, options), { disk });

  // ---------- from valley to valley ----------
  {
    const disk = {};
    let g = load(disk);
    for (let valley = 1; valley <= 3; valley++) {
      const J = g.jobs, street = (valley - 1) % 3, then = valley % 3;
      assert.deepEqual([J.cycle + 1, J.street], [valley, street]);
      assert.deepEqual(names(g), NAMES[street], 'valley ' + valley);
      J.current = 6;
      for (const p of J.plots) p.state = 'done';
      const next = nextValley(g);
      assert.equal(next.plot.def.name, NAMES[then][0], 'the card names the first house over there');
      assert.ok(valleyText(next).includes(`Next valley · ${NAMES[then][0]}</em>`));
      written.length = 0;
      assert.equal(g.newValley(), true);
      g = load(disk);
      for (const name of NAMES[then]) assert.ok(written.includes(name), `the sign of ${name}`);
    }
  }

  // ---------- an older save: the valley that has begun keeps its houses, the next one changes ----------
  {
    const disk = {}, cycle = 1;
    let g = load(disk, { street: 0 });
    g.meta = Object.assign(new Meta(g), { teaseTomorrow() {} });
    const J = g.jobs;
    J.cycle = cycle;
    for (const i of [0, 1, 2]) {
      const p = J.plots[i], n = p.phases.reduce((sum, ph) => sum + ph.elements.length, 0);
      J.fastForward(p, { ph: 9, el: [], pf: Array(i === 1 ? n : 0).fill(1) }, true);
      g.meta.onHouseBuilt(J.contractPay(p));
      p.setExtras(i);
    }
    J.current = 3;
    J.plots[3].startDig();
    const save = keep(g), now = [J.valleyStars, J.plots.map((p) => p.extras), g.meta.rentPerHour()];
    delete save.jobs.street;
    disk.save = JSON.stringify(save);
    g = load(disk);
    g.meta = new Meta(g);
    g.meta.restore(save.meta);
    assert.deepEqual([g.jobs.valleyStars, g.jobs.plots.map((p) => p.extras), g.meta.rentPerHour()], now, 'stars, extras and rent');
    assert.deepEqual(names(g), NAMES[0], `older save in valley ${cycle + 1}`);
    assert.equal(g.newValley(), true);
    g = load(disk);
    assert.deepEqual(names(g), NAMES[1], 'and the next one is new');
    assert.equal(g.jobs.cycle, cycle + 1);
  }

  // ---------- the slabs: real concrete from the mixer, backed in from the driveway ----------
  {
    const g = load({}, { street: 1 }), J = g.jobs, m = g.mixer;
    g.excavator.place(-72, 40, 0);
    g.truck.place(-72, 48, 0);
    J.plots.forEach((p, i) => {
      J.current = i;
      p.startPour();
      const { access } = p.def, dx = access.x - p.def.x, dz = access.z - p.def.z, len = Math.hypot(dx, dz), out = (dx ? p.pit.hx : p.pit.hz) + 5;
      m.place(p.def.x + dx / len * out, p.def.z + dz / len * out, Math.atan2(dx, dz));
      g.active = m;
      m.enter();
      m.load = m.capacity;
      g.input.keyLabel = (c) => c;
      g.input.axis = (n) => ({ x: 0, y: n === 'tool' ? 1 : 0 });
      let t = 0;
      for (; p.state === 'pour'; t += DT) {
        assert.ok(t < 200, `${p.id}: ${p.poured.toFixed(1)} of ${p.pourTarget} m³ after ${t.toFixed(0)} s`);
        if (m.load < 0.5) m.load = m.capacity; // back from the plant
        g.time += DT;
        m.update(DT, g.input);
        g.dirt.update(DT);
        J.update(DT);
      }
      assert.equal(p.state, 'cure', p.id + ': the slab is full');
      assert.equal(p.pourTarget, DESIGNS[other[i].design].concrete);
      m.exit();
      p.finishSlab();
      p.state = 'finish';
      m.load = 0;
    });
  }

} finally {
  Object.assign(globalThis, before);
}
