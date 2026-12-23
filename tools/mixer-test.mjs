// Concrete trips with the real drum, chute, falling concrete and slab: how much to load, where the arrow
// points and when the slab counts as poured. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot } = await import('./stand-world.mjs');
  const { needsConcrete, concreteGoal } = await import('../src/game/jobs.js');
  const { PLANT_BAY } = await import('../src/world/layout.js');
  const DT = 1 / 60;
  const g = boot({}), m = g.mixer, p = g.jobs.plot;
  const tool = { x: 0, y: 0 }, idle = { x: 0, y: 0 };
  g.input = { fleetIndex: null, axis: (n) => (n === 'tool' ? tool : idle), down: () => false, consume: () => false };
  g.clearExcavation(p);
  p.startPour();
  g.active = m;
  m.occupied = true;
  const step = () => { m.update(DT, g.input); g.dirt.update(DT); g.jobs.update(DT); };
  const atPlant = () => g.jobs.waypoint()?.label === 'Concrete Plant';

  const fill = (until) => {
    m.place(PLANT_BAY.x, PLANT_BAY.z + 3.55, 0);
    for (let i = 0; i < 60 * 8 && !until(); i++) step();
    assert.ok(until(), 'the drum fills by itself');
  };
  // Back at the formwork, pour until the drum is empty and everything has landed.
  const pour = (label) => {
    m.place(p.def.x, p.def.z + p.design.D / 2 + 6.75, 0);
    step();
    tool.y = 1;
    let turns = 0, was = atPlant();
    assert.equal(was, false, label + ': starts at the formwork');
    for (let i = 0; i < 60 * 12 && p.state === 'pour' && (m.load > 0 || m.airborne > 0); i++) {
      step();
      if (atPlant() !== was) { was = !was; turns++; }
    }
    tool.y = 0;
    return turns;
  };
  const start = (target, poured, load) => {
    for (let i = 0; i < 90; i++) { m.update(DT, g.input); g.dirt.update(DT); }
    Object.assign(p, { state: 'pour', pourTarget: target, poured, cureTimer: 0 });
    g.dirt.receivers.add(p); // a finished slab no longer catches anything
    m.load = load;
  };

  // first slab: the arrow leaves the plant with 6 of 8 m³, and the drum goes on filling to the top
  start(6, 0, 0);
  assert.ok(atPlant());
  fill(() => !atPlant());
  assert.ok(Math.abs(m.load - 6) < 0.05 && m.loading, `sent off with ${m.load}`);
  const enough = m.load;
  fill(() => !m.loading && m.load === m.capacity);

  // that load finishes the slab, and so does exactly 6 m³, without a look back at the plant
  for (const load of [enough, 6]) {
    start(6, 0, load);
    assert.equal(pour(`${load} m³`), 0);
    assert.equal(p.state, 'cure', `${load} m³ finish the slab`);
    assert.equal(p.poured, 6);
  }

  // leaving early with 3 m³ is fine: pour them, then fetch the other 3
  start(6, 0, 3);
  assert.equal(atPlant(), false);
  pour('partial load');
  assert.ok(p.state === 'pour' && atPlant());
  assert.ok(Math.abs(concreteGoal(m, p) - 3) < 0.01);

  // 11 m³: a full drum, then 3
  start(11, 0, 0);
  fill(() => !atPlant());
  assert.ok(m.load > 7.95);
  m.load = 8;
  pour('first of two loads');
  assert.ok(p.state === 'pour' && atPlant());
  fill(() => !atPlant());
  assert.ok(Math.abs(m.load - 3) < 0.05, `second load ${m.load}`);
  assert.equal(pour('second load'), 0);
  assert.equal(p.state, 'cure');

  // the last splash: enough aboard although it is less than half a cubic metre
  for (const load of [0.3, 0.2]) {
    start(11, 10.8, load);
    assert.equal(needsConcrete(m, p), false);
    assert.equal(pour(`last ${load} m³`), 0);
    assert.equal(p.state, 'cure', `${load} m³ are enough for the last 0.2`);
  }
  start(11, 10.8, 0.1);
  assert.ok(atPlant(), 'too little for the rest');
} finally { globalThis.document = previous; }
console.log('mixer trips passed');
