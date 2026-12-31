// Every loaded trip driven along the roads with the real machines and stock engines: each makes the par of
// its smooth haul with about 40% to spare. Run from tools/test-unit.mjs; `--report` prints the times, and
// letters after it pick the plots, a digit the engine level (`--street2` or `--street3` last: the houses of the second or third valley).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot, fitAll } = await import('./stand-world.mjs');
  const { PLANT_BAY } = await import('../src/world/layout.js');
  const [, , flag, plots = 'BCDEF', level] = process.argv.filter((a) => !a.startsWith('--street')), report = flag === '--report', DT = 1 / 60;
  const g = boot({}), J = g.jobs, { truck, mixer } = g;
  const move = { x: 0, y: 0 }, tool = { x: 0, y: 0 }, idle = { x: 0, y: 0 };
  let brake = false, tip = false, time = 0, bumps = 0;
  g.input = { fleetIndex: null, axis: (n) => (n === 'move' ? move : n === 'tool' ? tool : idle), down: (n) => n === 'action' && brake, consume: (n) => n === 'tip' && tip && !(tip = false), keyLabel: (c) => c, fingerOn: () => false };
  g.audio = { play: (id) => { if (id === 'bump') bumps++; } };
  g.finds = null;
  if (level) fitAll(g, +level);
  const step = () => { g.time += DT; g.active.update(DT, g.input); g.dirt.update(DT); J.update(DT); time += DT; };
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

  // An unhurried driver: from point to point, slow around corners, to a stop at the last one.
  // `turn`: speed in tight bends; at a crawl the wheels take their full lock.
  function drive(v, points, back = false, turn = 4) {
    points.forEach(([x, z], i) => {
      const last = i === points.length - 1;
      for (let n = 0; n < 60 * 25; n++) {
        const dx = x - v.pos.x, dz = z - v.pos.z, d = Math.hypot(dx, dz), err = wrap(Math.atan2(dx, dz) - v.heading - (back ? Math.PI : 0));
        if (d < (last ? 1.5 : 6) || (last && d < 4 && Math.abs(err) > 1.4)) return;
        const corner = last ? 0 : 5, sp = Math.abs(v.speed);
        const want = Math.min(back ? 3.5 : 15, Math.abs(err) > 0.4 ? turn : 15, Math.sqrt(corner ** 2 + 8 * Math.max(0, d - (last ? 1 : 4))));
        move.y = (back ? -1 : 1) * (sp < want ? 1 : sp > want + 0.7 ? -0.8 : 0);
        move.x = (back ? 1 : -1) * Math.max(-1, Math.min(1, err * 2.5));
        step();
      }
      assert.fail(`${v.type} never reached ${x}, ${z}: stuck at ${v.pos.x.toFixed(1)}, ${v.pos.z.toFixed(1)}`);
    });
    move.x = move.y = 0;
    brake = true;
    for (let n = 0; n < 300 && v.speed; n++) step();
    brake = false;
  }
  const seat = (v) => { g.active?.exit(); g.active = v; v.enter(); time = bumps = 0; };

  // when the trip started and ended
  let run = null;
  const { start, delivered } = J.haul;
  J.haul.start = function (type, c) { start.call(this, type, c); run = { from: time, par: this.trip.par, metres: this.metres(type, c) }; };
  J.haul.delivered = function (v) { if (this.trip && !run.took) Object.assign(run, { took: time - run.from, ok: this.trip.ok }); delivered.call(this, v); };
  const check = (p, type) => {
    assert.ok(run?.took, `${p.id} ${type}: the trip ran and ended`);
    const spare = run.par / run.took - 1;
    if (report) console.log(p.id, type, `${run.metres.toFixed(0)} m, par ${run.par.toFixed(1)} s, took ${run.took.toFixed(1)} s, ${Math.round(spare * 100)}% to spare`);
    assert.ok(run.ok && bumps === 0, `${p.id} ${type}: smooth and in time`);
    if (!level) assert.ok(spare > 0.3 && spare < 0.6, `${p.id} ${type}: ${Math.round(spare * 100)}% to spare`);
    else assert.ok(spare > 0.6, `${p.id} ${type}: a stronger engine is felt`);
    run = null;
  };

  // From where the crew parked the truck to the edge of the lot: straight on if it faces the road, else round the pit.
  const AROUND = { D: [[-22, 37], [-26, 30], [-24, 14]], E: [[5, 36], [2, 28], [4, 14]] };
  function leaveLot(p) {
    const { pos: { x, z }, heading } = truck, s = Math.sin(heading), c = Math.cos(heading);
    if (p.id === 'F') { // its road lies to the west
      if (s > -0.5) drive(truck, [[-33, -73]], false, 1.5); // facing away: a tight turn between pit and trees
      return [];
    }
    if (!AROUND[p.id]) return [[p.def.access.x, p.def.access.z * 2.2]];
    return c < -0.9 ? [[x + s / c * (16 - z), 16]] : AROUND[p.id];
  }
  const PLANT = [[50.5, 53], [58, 59], [67, 56], [70, 46], [69, 36], [60, 29], [58, 18], [56, 6], [48, 0]]; // out of the bay, round the silo
  for (const p of J.plots.filter((q) => plots.includes(q.id))) {
    const i = J.plots.indexOf(p), { x: ax, z: az } = p.def.access, side = p.id === 'F', N = Math.sign(az);
    for (const q of J.plots.slice(0, i)) if (q.state !== 'done') { q.state = 'finish'; J.fastForward(q, { ph: 9, el: [] }, true); }
    J.current = i;
    p.startDig();
    p.wish = { kind: 'stores', state: 'open', progress: 0, hard: true }; // the hard one can be met from every plot
    J.upNext = 'bring';
    g.crane.place(-66, 40, 0);
    mixer.place(-48, 38, Math.PI);
    g.bringMachines(); // the truck stands where the crew parks it
    truck.heap.clear();
    seat(g.excavator);
    J.update(DT);
    truck.heap.h.fill(truck.capacity * 0.9 / truck.heap.h.length / truck.heap.cell ** 2);
    J.update(DT);
    seat(truck);
    drive(truck, [...leaveLot(p), ...(side ? [[-50, az + 8], [-50, -10], [-42, 0]] : [[ax + 8, 0]]), [58, 0], [66, -10], [66, -51]]);
    tip = true;
    for (let n = 0; n < 60 * 12 && !run?.took; n++) step();
    check(p, 'truck');

    truck.heap.clear();
    truck.place(-58, 38, Math.PI);
    g.excavator.place(-66, 48, Math.PI);
    g.clearExcavation(p);
    p.startPour();
    mixer.load = 0;
    assert.ok(g.stageMixer(p), p.id + ': the crew has it waiting in front of the bay');
    seat(mixer);
    drive(mixer, [[PLANT_BAY.x, PLANT_BAY.z + 3.55]]);
    while (mixer.load < Math.min(mixer.capacity, p.pourTarget)) step();
    // past the driveway, then back in to the formwork
    drive(mixer, [...PLANT, ...(side ? [[-42, 0], [-50, -8], [-50, az - 6], [-50, az - 16]] : [[ax - 6, 0], [ax - 15, -N]])]);
    drive(mixer, side ? [[-49, az - 5], [-44, az], [-40, az], [p.def.x - p.pit.hx - 5, az]] : [[ax - 5, N * 1.5], [ax, N * 7], [ax, N * 11], [ax, p.def.z - N * (p.pit.hz + 5)]], true);
    tool.y = 1;
    for (let n = 0; n < 60 * 8 && !run?.took; n++) step();
    tool.y = 0;
    check(p, 'mixer');
    assert.equal(p.wish.state, 'open', `${p.id}: every haul smooth, nothing knocked over`);
    mixer.load = 0;
  }
} finally { globalThis.document = previous; }
console.log('smooth haul drives passed');
