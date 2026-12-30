// The big pits pay in stages: $300 at 25, 50 and 75% of the target and the rest when they are done.
// Pits B to F of one street, dug with SCOOP from every stand, in one big jump, across reloads, with a save from
// before the stages, and with soil falling back in. Run from tools/test-unit.mjs, one process per street
// (plain Node, no renderer): `node tools/pit-pay-test.mjs [--street2|--street3] [--report]`.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

globalThis.document = makeDocument();
const { boot, fitAll } = await import('./stand-world.mjs');
const { Jobs, PRICES, PIT_STAGES } = await import('../src/game/jobs.js');
const { FIND_PAY } = await import('../src/game/finds.js');
const { ZONES } = await import('../src/world/layout.js');
const { formatMoney } = await import('../src/core/util.js');

const DT = 1 / 60, report = process.argv.includes('--report'), street = process.argv.includes('--street3') ? 2 : process.argv.includes('--street2') ? 1 : 0;
const g = boot({});
const T = g.world.terrain, ground = T.h.slice();
assert.equal(g.jobs.street, street);
let log, rates;
g.hud = new Proxy({}, { get: (_, k) => (...a) => { if (k === 'toast') log.push([a[0], a[1]]); } });
g.audio = { play: (id, o) => { if (id === 'stageDone') rates.push(o.rate || 1); }, setWorldPaused() {} };

// contract `i` just begun on untouched ground, or as `save` left it
function contract(i, cycle, save) {
  const J = g.jobs = new Jobs(g);
  if (save) J.restore(JSON.parse(JSON.stringify(save)));
  else {
    T.h.set(ground);
    log = [];
    rates = [];
    J.cycle = cycle;
    J.current = i;
    J.starters = ['bucket', 'load'];
    J.plot.startDig();
  }
  return J;
}
const reload = (J, change) => { const save = J.serialize(); change?.(save.plots[J.current]); return contract(0, 0, save); };
const dugTo = (J, share) => { J.plot.dugVol = J.plot.pitVolume * J.plot.digTarget * share + 0.01; J.update(0.3); };
const haulAll = (J) => { J.plot.spoil = J.plot.spoilTarget; J.update(0.3); };
const stages = () => log.map(([, text]) => text);
const names = PIT_STAGES.map((s) => `Pit ${s * 100}% dug`), DONE = 'Foundation pit finished';
const paid = (m, n = 3) => [...names.slice(3 - n).map((s) => ['+' + formatMoney(300 * m), s]), ['+' + formatMoney((1500 - 300 * n) * m), DONE]];

{ // first, on ground nobody has touched, with each street's design for plot B
  const gap = await dig(1, 0, 0, true);
  assert.ok(gap < 50, `pit B with stock machines: ${gap.toFixed(1)} s without income`);
}

assert.equal(PRICES.pitDone, 1500, 'the pit pays what it always did');
assert.deepEqual(PIT_STAGES, [0.25, 0.5, 0.75]);
{
  const J = contract(1, 0);
  for (const stage of PIT_STAGES) {
    dugTo(J, stage - 0.004);
    const item = J.objectives().items[0];
    assert.equal(item.label, stage * 100 - 1 + '%');
    assert.equal(Math.round(item.progress * 100), stage * 100 - 1);
    dugTo(J, stage);
    assert.equal(J.objectives().items[0].label, stage * 100 + '%');
  }
}
for (const [cycle, m] of [[0, 1], [1, 1.25], [2, 1.5]]) {
  for (let i = 1; i < 6; i++) {
    const label = `${'ABCDEF'[i]}, x${m}`;
    { // one big jump, the spoil comes later or is there already
      for (const early of [false, true]) {
        const J = contract(i, cycle), p = J.plot;
        if (early) p.spoil = p.spoilTarget;
        dugTo(J, 1);
        if (!early) {
          assert.deepEqual([stages(), J.money], [names, 900 * m], label);
          haulAll(J);
        }
        assert.deepEqual([log, J.money, J.earned, p.state], [paid(m), 1500 * m, 1500 * m, 'pour'], label);
        assert.ok(rates.length === 4 && rates.every((r, k) => !k || r > rates[k - 1]), 'the sound rises up to the finished pit');
      }
    }
    { // a reload between all stages, soil falling back in, a find in the scoop that reaches the second one
      let J = contract(i, cycle);
      dugTo(J, 0.2);
      J = reload(J);
      assert.deepEqual([log, J.money], [[], 0]);
      dugTo(J, 0.26);
      J = reload(J);
      dugTo(J, 0.1);
      dugTo(J, 0.3);
      assert.deepEqual([stages(), J.money], [names.slice(0, 1), 300 * m], label + ': nothing twice');
      const at = { x: J.plot.def.x, y: 0, z: J.plot.def.z };
      J.onDug(J.plot.pitVolume * J.plot.digTarget * 0.25, at);
      J.update(0.3);
      assert.ok(J.plot.found);
      assert.deepEqual([stages(), J.money], [names.slice(0, 2), (600 + FIND_PAY) * m], label + ': the find on top');
      J = reload(J);
      dugTo(J, 0.4);
      dugTo(J, 0.8);
      J = reload(J);
      dugTo(J, 1);
      J = reload(J);
      haulAll(J);
      assert.deepEqual([log, J.money], [paid(m), (1500 + FIND_PAY) * m], label);
    }
    // begun in an older save: the stages still ahead, and all the rest at the end
    for (const [share, ahead] of [[0, 3], [0.24, 3], [0.3, 2], [0.6, 1], [0.8, 0], [1, 0]]) {
      let J = contract(i, cycle);
      dugTo(J, share);
      J.money = 0;
      log = [];
      J = reload(J, (s) => { delete s.pg; });
      J.update(0.3);
      assert.deepEqual([log, J.money], [[], 0], `${label}: nothing for the ${share * 100}% of an older save`);
      J = reload(J);
      dugTo(J, 1);
      haulAll(J);
      assert.deepEqual([log, J.money], [paid(m, ahead), 1500 * m], `${label}: older save at ${share * 100}%`);
    }
    { // the first scoop after an old save can reach the next stage before the first update
      let J = contract(i, cycle);
      dugTo(J, 0.49);
      J.money = 0;
      log = [];
      J = reload(J, (s) => { delete s.pg; });
      dugTo(J, 0.51);
      assert.deepEqual([stages(), J.money], [[names[1]], 300 * m], label);
    }
    { // a damaged entry counts as an older save
      let J = contract(i, cycle);
      dugTo(J, 0.6);
      for (const pg of [[9, 9], [1, 2], ['x', 0], [2], null]) {
        const save = J.serialize();
        save.plots[i].pg = pg;
        const p = contract(0, 0, save).plot;
        assert.deepEqual([p.pitStage, p.stagesPaid], [2, 0]);
      }
    }
  }
}
{ // the first pit keeps its single payment, which the training card announces
  const J = contract(0, 0);
  assert.equal(J.objectives().items[0].stages, false);
  dugTo(J, 0.9);
  assert.deepEqual([log, J.money, J.serialize().plots[0].pg], [[], 0, undefined]);
  dugTo(J, 1);
  haulAll(J);
  assert.deepEqual(log, [['+$1,500', DONE]]);
}

// SCOOP held, the machines moved to every next stand. `trips`: each full truck is tipped at the yard at once, and
// the soil goes on heaps beside the pit when no more is needed there; else the truck just never fills up.
async function dig(i, level, cycle, trips = false) {
  const J = contract(i, cycle), p = J.plot, ex = g.excavator, I = g.input, m = J.payMultiplier(), id = 'ABCDEF'[i] + level;
  g.active = null;
  fitAll(g, level);
  J.upNext = 'bring';
  g.crane.place(20, 0, 0);
  g.bringMachines();
  g.startDigging();
  ex.controlScheme = 'assist';
  let edge = false, t = 0, last = 0, gap = 0, money = 0;
  I.consume = (n) => n === 'action' && edge && !(edge = false);
  const press = (on) => { if (on && !I.held) edge = true; I.held = on; };
  const tick = () => {
    g.step(DT);
    J.update(DT);
    t += DT;
    if (J.money > money) { money = J.money; gap = Math.max(gap, t - last); last = t; }
  };
  assert.equal(J.objectives().items[0].stages, true);
  if (!trips) J.spoilNeeded = () => 1;
  while (p.dug < p.digTarget) {
    assert.ok(t < 600, `${id}: stuck at ${(p.dug * 100).toFixed(0)}%`);
    const load = g.truck.load();
    if (trips ? J.spoilNeeded(p) > 0 && load >= J.loadTarget() : load > 4) {
      g.truck.heap.clear();
      if (trips) J.onDeposit(ZONES.spoil.x, ZONES.spoil.z, load);
    }
    press(true);
    tick();
    if (!p.stand || !ex.assist.movesOn) continue;
    press(false);
    tick();
    press(true);
    tick();
    while (g.moving) await new Promise((r) => setTimeout(r, 20));
  }
  press(false);
  gap = Math.max(gap, t - last);
  if (report) console.log(id, p.def.design, `${t.toFixed(0)} s of digging, at most ${gap.toFixed(1)} s without income`);
  if (trips) {
    assert.deepEqual([log.filter(([, text]) => !/delivered/.test(text)), p.state], [paid(m), 'pour'], id);
    return gap;
  }
  assert.deepEqual([stages(), J.money], [names, (900 + FIND_PAY) * m], id);
  delete J.spoilNeeded;
  haulAll(J);
  assert.deepEqual([log, J.money], [paid(m), (1500 + FIND_PAY) * m], id);
  return gap;
}
for (let i = 1; i < 6; i++) await dig(i, 3, i % 3);
console.log(`pit-pay-test (street ${street + 1}): ok`);
