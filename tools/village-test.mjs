// The third street: plots A to D of the first one, then the Village School and the Fire Station. Run from
// tools/test-unit.mjs in six processes (plain Node, no renderer): `--part=0`: order of the streets, what
// the card says and who stands at the door, `3`: older saves, `1` and `4`: the school, `2` and `5`:
// the fire station, from the pit to the handover with SCOOP, chute and hook, reloaded in every phase, with
// stock machines and with all upgrades.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

globalThis.document = makeDocument();
globalThis.window = { addEventListener() {}, innerWidth: 1280, innerHeight: 720 };
globalThis.location = { search: '', reload() {} };
const { boot, fitAll } = await import('./stand-world.mjs');
const { PLOTS, savedStreet, streetPlots } = await import('../src/world/layout.js');
const { DESIGNS } = await import('../src/game/designs.js');
const { lugAt } = await import('../src/game/plot.js');
const { nextValley, valleyText } = await import('../src/ui/valley-card.js');
const { houseSketch } = await import('../src/ui/blueprint.js');
const { frontDoor } = await import('../src/game/home.js');
const { mats } = await import('../src/world/materials.js');

const part = process.argv.find((a) => a.startsWith('--part='))?.slice(7), report = process.argv.includes('--report');
const NAMES = [0, 1, 2].map((s) => streetPlots(s).map((p) => p.name));
const names = (g) => g.jobs.plots.map((p) => p.def.name), NEW = ['Village School', 'Fire Station'];
const load = (disk, options) => Object.assign(boot(disk, options), { disk });
const keep = (g) => { g.save.write(); return JSON.parse(g.disk.save); };

if (!part || part === '0') {
  // ---------- the plan ----------
  const third = streetPlots(2);
  assert.deepEqual(third.slice(0, 4), PLOTS.slice(0, 4), 'A to D are those of the first street');
  assert.deepEqual(third.slice(4).map((p) => [p.id, p.name, p.design]), [['E', NEW[0], 'school'], ['F', NEW[1], 'fireStation']]);
  third.forEach((p, i) => assert.deepEqual({ ...p, name: 0, design: 0 }, { ...PLOTS[i], name: 0, design: 0 }, 'the lots stay'));
  for (const id of ['school', 'fireStation']) {
    const d = DESIGNS[id], w = DESIGNS.workshop;
    for (const k of ['W', 'D', 'pitDepth', 'concrete', 'spoilFactor', 'digTarget']) assert.equal(d[k], w[k], `${id}: the workshop's ${k}`);
    assert.deepEqual(d.phases().map((ph) => ph.id), ['walls', 'floor', 'walls2', 'roof'], 'two storeys');
  }
  assert.deepEqual([DESIGNS.school.pay, DESIGNS.fireStation.pay], [26000, 30000]);
  assert.deepEqual([0, 1, 2, 3, -1, 1.5, '2', null].map((street) => savedStreet({ jobs: { street } })), [0, 1, 2, 0, 0, 0, 0, 0]);

  // ---------- seven valleys, each entered with the save of the one before ----------
  const disk = {};
  let g = load(disk);
  for (let valley = 1; valley <= 7; valley++) {
    const J = g.jobs, street = (valley - 1) % 3;
    assert.deepEqual([J.cycle + 1, J.street], [valley, street]);
    assert.deepEqual(names(g), NAMES[street], 'valley ' + valley);
    for (const p of J.plots) { // handed over with a time, as a player leaves them
      p.time = 300;
      J.recordTime(p);
      p.state = 'done';
    }
    J.current = 6;
    const text = valleyText(nextValley(g));
    assert.equal(text.includes('New: <b>Village School and Fire Station</b>'), valley === 2, `the card in valley ${valley}: ${text}`);
    assert.equal(text.includes('New:'), valley === 2);
    if (valley === 7) break;
    assert.equal(g.newValley(), true);
    g = load(disk);
  }
  assert.deepEqual([g.jobs.stats.bestTimes.school, g.jobs.stats.bestTimes.fireStation], [300, 300], 'build times are kept');

}

if (!part || part === '3') {
  // ---------- begun before this change: the street stays until the next valley ----------
  for (const [cycle, street] of [[2, 0], [3, 1], [2, undefined], [5, 1]]) {
    const own = {}, label = `valley ${cycle + 1} on street ${street}`, was = street || 0;
    let o = load(own, { street: was });
    o.jobs.cycle = cycle;
    for (const i of [0, 1, 2, 3, 4]) o.jobs.fastForward(o.jobs.plots[i], { ph: 9, el: [] }, true);
    o.jobs.current = 5;
    o.jobs.plots[5].startDig();
    const save = keep(o);
    if (street === undefined) delete save.jobs.street;
    own.save = JSON.stringify(save);
    o = load(own);
    assert.deepEqual([names(o), o.jobs.cycle, o.jobs.plot.id], [NAMES[was], cycle, 'F'], label);
    for (const p of o.jobs.plots) p.state = 'done';
    o.jobs.current = 6;
    assert.equal(valleyText(nextValley(o)).includes('New:'), was === 1, label + ': the card');
    assert.equal(o.newValley(), true);
    o = load(own);
    assert.deepEqual(names(o), NAMES[was + 1], label + ': the next one');
  }

  // ---------- finished: nobody lives there, and no more meshes than the villa has ----------
  const count = (root) => { let n = 0; root.traverse((o) => { if (o.isMesh) n += o.castShadow ? 2 : 1; }); return n; };
  const lit = (p) => { let n = 0; p.house.traverse((o) => { if (o.material === mats().windowLit) n++; }); return n; };
  const v = load({}, { street: 0 }), n = load({}, { street: 2 });
  for (const x of [v, n]) for (const p of x.jobs.plots) x.jobs.fastForward(p, { ph: 9, el: [] }, true);
  const villa = v.jobs.plots[5], [school, station] = n.jobs.plots.slice(4);
  assert.ok(lit(villa) && villa.chimney, 'the villa is a home');
  for (const p of [school, station]) {
    const id = p.def.design;
    if (report) console.log(id, count(p.house), count(p.group), 'villa', count(villa.house), count(villa.group));
    assert.ok(count(p.house) <= count(villa.house) && count(p.group) <= count(villa.group), `${id}: ${count(p.group)} draws, the villa ${count(villa.group)}`);
    assert.deepEqual([lit(p), p.chimney], [0, undefined], id + ': no curtains, no chimney');
    const svg = houseSketch(p), stand = p.toLocal(p.home.spot.x, p.home.spot.z);
    assert.ok(!svg.includes('NaN') && svg.includes('class="on"'), id + ': drawn');
    for (const { e } of p.elements.filter(({ e }) => e.kind === 'wall' && e.side === 'front')) for (const o of e.openings) {
      if (o[4] !== 'window') assert.ok(Math.abs(e.pos[0] - e.len / 2 + o[0] - stand.x) > o[1] / 2 + 0.3, id + ': nobody stands in front of a door');
    }
  }
  assert.equal(frontDoor(school).x, 0);
  assert.equal(station.elements.flatMap(({ e }) => e.openings || []).filter((o) => o[4] === 'garage' && o[5] === 'paintRed').length, 3, 'three red gates');
}

// ---------- from the pit to the handover ----------
const DT = 1 / 60, FPS = 30;
async function build(i, level) {
  const disk = {}, label = `${streetPlots(2)[i].name}, level ${level}`;
  let g, J, p;
  const use = (next) => {
    g = next; J = g.jobs; p = J.plots[i];
    g.meta.teaseTomorrow = () => {};
    g.finds = null;
    if (level) fitAll(g, level);
  };
  const again = (what) => {
    if (level && what !== 'walls2' && what !== 'handed over') return; // every phase is reloaded with the stock machines
    const was = J.serialize();
    g.save.write();
    use(load(disk, { flatbed: true }));
    assert.deepEqual([names(g), J.street, J.plot?.id], [streetPlots(2).map((q) => q.name), 2, J.plots[was.cur]?.id], `${label}, ${what}`);
    const now = J.serialize();
    assert.deepEqual([now.plots, now.money], [was.plots, was.money], `${label}, ${what}`);
  };
  use(load(disk, { street: 2, flatbed: true }));
  J.cycle = 2;
  for (const q of J.plots.slice(0, i)) { q.state = 'finish'; J.fastForward(q, { ph: 9, el: [] }, true); }
  J.current = i;
  p.startDig();
  J.upNext = 'bring';
  g.crane.place(20, 0, 0);
  g.bringMachines();
  g.startDigging();

  // the pit, with SCOOP alone; halfway through the player leaves
  const reach = async (share) => {
    const { excavator: ex, input: I } = g;
    let edge = false, t = 0;
    ex.controlScheme = 'assist';
    J.spoilNeeded = () => 1; // the trips to the yard are another test
    I.consume = (n) => n === 'action' && edge && !(edge = false);
    const press = (on) => { if (on && !I.held) edge = true; I.held = on; }, tick = () => { g.step(DT); J.update(DT); t += DT; };
    while (p.dug < share) {
      assert.ok(t < 600, `${label}: stuck at ${(p.dug * 100).toFixed(0)}%`);
      if (g.truck.load() > 4) g.truck.heap.clear();
      press(true);
      tick();
      if (!p.stand || !ex.assist.movesOn) continue;
      press(false); tick(); press(true); tick();
      while (g.moving) await new Promise((r) => setTimeout(r, 20));
    }
    press(false);
    delete J.spoilNeeded;
    return t;
  };
  let dig = await reach(p.digTarget / 2);
  p.spoil = 3;
  again('dig');
  if (g.excavator !== g.active) { g.active = g.excavator; g.excavator.enter(); }
  dig += await reach(p.digTarget);
  p.spoil = p.spoilTarget;
  J.update(DT);
  for (let n = 0; n < 300 && p.state === 'dig'; n++) J.update(DT);
  assert.equal(p.state, 'pour', label + ': the pit is done');

  // the slab, through the mixer's chute
  const pour = (until) => {
    const m = g.mixer, { access } = p.def, dx = access.x - p.def.x, dz = access.z - p.def.z, len = Math.hypot(dx, dz), out = (dx ? p.pit.hx : p.pit.hz) + 5;
    g.excavator.place(-72, 40, 0);
    g.truck.place(-72, 48, 0);
    g.active?.exit();
    m.place(p.def.x + (dx / len) * out, p.def.z + (dz / len) * out, Math.atan2(dx, dz));
    g.active = m;
    m.enter();
    g.input.keyLabel = (c) => c;
    g.input.axis = (n) => ({ x: 0, y: n === 'tool' ? 1 : 0 });
    for (let t = 0; p.state === 'pour' && p.poured < until; t += DT) {
      assert.ok(t < 200, label + ': the slab never fills');
      if (m.load < 0.5) m.load = m.capacity; // back from the plant
      g.time += DT;
      m.update(DT, g.input);
      g.dirt.update(DT);
      J.update(DT);
    }
    g.input.axis = () => ({ x: 0, y: 0 });
  };
  pour(p.pourTarget / 2);
  again('pour');
  pour(Infinity);
  assert.equal(p.state, 'cure', label + ': the slab is full');
  again('cure');
  g.active.exit();
  g.active = null;
  g.mixer.place(-72, 30, 0); // off the lot, as the crew leaves it
  p.finishSlab();
  J.requestDelivery(p, 0);
  again('delivery');

  // every part from its laydown spot into its slot with the real crane
  let lifts = 0, longest = 0;
  for (let ph = 0; ph < p.phases.length; ph++) {
    const total = p.phases[ph].elements.length;
    g.delivery.state = 'idle';
    p.startElements(ph);
    for (const half of [Math.ceil(total / 2), total]) {
      const { crane } = g, c = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, idle: { x: 0, y: 0 } };
      g.input = { fleetIndex: null, lastDevice: 'keyboard', keyLabel: (k) => k, axis: (n) => c[n] || c.idle, down: () => false, consume: () => false, fingerOn: () => false };
      g.active = crane;
      crane.occupied = true;
      crane.controlScheme = 'simple';
      crane.resolveCollisions = () => {}; // it stands on its outriggers
      crane.resetTools();
      crane.place(200, 200, 0);
      const spot = J.parkingSpot(crane);
      assert.ok(spot, `${label}, ${p.phases[ph].id}: a spot for the crane`);
      crane.place(spot.x, spot.z, spot.heading);
      crane.setMode('work');
      crane.outrig = 1;
      const step = () => { g.time += 1 / FPS; crane.update(1 / FPS, g.input); };
      for (let k = 0; k < 14 * FPS; k++) step();
      const unit = (v) => Math.max(-1, Math.min(1, v));
      const aim = (to) => {
        const C = crane.toWorld(0, crane.pivotZ, {}), h = crane.hook, r = Math.hypot(h.x - C.x, h.z - C.z), want = Math.hypot(to.x - C.x, to.z - C.z);
        const d = Math.atan2(to.x - C.x, to.z - C.z) - Math.atan2(h.x - C.x, h.z - C.z);
        c.move.y = unit(((want - r) * 0.8) / crane.winchBoost);
        c.move.x = unit((-Math.atan2(Math.sin(d), Math.cos(d)) * want * 0.8) / crane.winchBoost);
        return Math.hypot(h.x - to.x, h.z - to.z);
      };
      while (p.activeElements().filter((el) => el.state === 'placed').length < half) {
        const el = p.activeElements().filter((x) => x.state !== 'placed').pop(); // slabs from the top of the stack
        const what = `${label}, ${p.phases[ph].id} ${p.activeElements().indexOf(el)}`;
        let n = 0;
        // high over everything to its lugs, down, hooked on
        const lug = lugAt(el), goal = lugAt(el, el.slot);
        const height = (y) => { const d = y - crane.hook.y; c.tool.y = unit(d * 1.5); return Math.abs(d); };
        for (let still = 0; still < FPS / 3; n++) {
          assert.ok(n < 90 * FPS, what + ': never above its lugs');
          const off = aim(lug), low = height(off < 0.6 ? lug.y + 1.2 : Math.max(lug.y + 1.2, crane.hook.y));
          still = off < 0.2 && low < 0.3 ? still + 1 : 0;
          step();
        }
        c.move.x = c.move.y = c.tool.y = 0;
        crane.toggleHook();
        assert.ok(crane.load === el, what + ': hooked on');
        let s;
        for (n = 0; ; n++) {
          assert.ok(n < 120 * FPS, `${what}: not in its slot, ${JSON.stringify(s)}`);
          const up = el.slot.y + (ph % 2 ? 1 : 3.1), off = Math.hypot(crane.hook.x - goal.x, crane.hook.z - goal.z);
          if (n < 25 * FPS && el.pos.y < up - 0.3 && off > 1) { c.move.x = c.move.y = 0; c.tool.y = 1; } else { // over the walls that stand already
            aim(goal);
            s = p.checkSlot(el);
            c.tool.y = crane.held > 0 ? 1 : off < 0.3 && s.dyaw < 0.1 ? (el.pos.y > el.slot.y + 0.05 ? -1 : 0) : off > 1 && el.pos.y < up - 0.3 ? 1 : 0;
          }
          step();
          s = p.checkSlot(el);
          if (s.ok && s.dist < 0.3 && s.dyaw < 0.1) break;
        }
        longest = Math.max(longest, n / FPS);
        c.move.x = c.move.y = c.tool.y = 0;
        crane.load = null;
        crane.freeLoad();
        el.hooked = el.ghost.visible = false;
        p.place(el, true);
        lifts++;
      }
      if (half < total) again(p.phases[ph].id);
    }
  }
  assert.equal(lifts, 20, label);

  // the handover
  J.update(DT);
  assert.equal(p.state, 'finish', label);
  g.save.write();
  use(load(disk, { flatbed: true })); // comes back with the last part set and finishes again
  assert.ok(p.remaining() === 0 && p.elements.length === 20, label + ', finish');
  const { money } = J;
  for (let n = 0; n < 60 * 20 && p.state !== 'done'; n++) J.update(DT);
  assert.ok(J.money - money >= Math.round(p.design.pay * 1.5), `${label}: the contract, at 150% in the third valley`);
  p.setExtras(3);
  again('handed over');
  assert.deepEqual([p.state, p.extras, J.current], ['done', 3, i + 1]);
  if (report) console.log(`${label}: dug in ${dig.toFixed(0)} s, ${lifts} lifts, the longest ${longest.toFixed(0)} s`);
}
for (const [n, i, level] of [['1', 4, 0], ['2', 5, 0], ['4', 4, 3], ['5', 5, 3]]) if (!part || part === n) await build(i, level);
process.exit(0); // (timers of the game are still waiting)
