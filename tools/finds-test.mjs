// A find in every foundation pit: the real bucket brings each of the 12 up once in two valleys, the
// pay follows the valley, and a reload never pays again. Run from tools/test-unit.mjs (plain Node).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { FINDS, FIND_PAY, FINDS_BONUS, FindShow } from '../src/game/finds.js';
import { DirtSystem } from '../src/game/dirt.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Terrain, MAT } from '../src/world/terrain.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const DT = 1 / 60;

function makeSite(save) {
  const T = new Terrain();
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), vehicles: [], active: null, time: 0, upgrades: {}, found: [], perfect: 0, said: [], happy: 0,
    world: {
      terrain: T, colliders: [], collide: () => false,
      terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } },
    },
    settings: { quality: 'low' }, rig: { shake: 0, snap() {}, setOrbitBehind() {} }, save: { mark() {} },
    player: { setPosition() {}, setVisible() {}, update() {} }, delivery: { update() {} }, crew: { update() {} },
    input: {
      move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, held: false,
      axis(n) { return this[n]; },
      down(n) { return n === 'action' && this.held; },
      consume(n) { return n === 'action' && this.held; },
    },
  });
  g.audio = { play: (name) => { if (name === 'perfect') g.perfect++; } };
  g.sdk = { happytime: () => g.happy++ };
  g.hud = { toast: (_, reason) => g.said.push(reason), find: (f, pay, have) => g.found.push([f.id, pay, have]), floatText() {}, floatMoney() {}, coinBurst() {}, banner() {}, tickObjective() {}, hint() {} };
  g.dirt = new DirtSystem(g);
  g.vehicles.push(g.excavator = new Excavator(g), g.truck = new DumpTruck(g));
  g.jobs = new Jobs(g);
  g.finds = new FindShow(g);
  if (save) g.jobs.restore(JSON.parse(JSON.stringify(save)));
  else g.jobs.start();
  g.jobs.starters = ['bucket', 'load']; // only the finds pay here
  return g;
}

// one step of the game
const step = (g) => { g.step(DT); g.jobs.update(DT); };

// Put the excavator in front of the current pit and dig until `done()`, by the button or by the sticks.
function dig(g, scheme, done) {
  const ex = g.excavator, p = g.jobs.plot, { input } = g;
  ex.controlScheme = scheme;
  ex.exit();
  ex.place(p.def.x, p.def.z + p.pit.hz + 3.2, Math.PI);
  g.truck.place(p.def.x + 6, p.def.z + p.pit.hz + 3.2, Math.PI);
  g.active = ex;
  ex.enter();
  ex.resetTools();
  ex.fill = 0;
  ex.setMode('dig');
  let t = 0;
  for (; !done(); t += DT) {
    assert.ok(t < 60, `${scheme}: plot ${p.id} is stuck`);
    if (scheme === 'assist') input.held = true;
    else {
      // lower the open bucket, pull it in while curling, lift
      const c = t % 9;
      input.move.y = c < 3.5 ? -1 : c < 6 ? -0.15 : 1;
      input.tool.y = c < 1.5 ? 0.6 : c > 3.5 && c < 6 ? -0.8 : 0;
      input.tool.x = c > 4 && c < 6.5 ? -1 : c > 7.5 ? 1 : 0;
    }
    step(g);
  }
  input.held = false;
  input.move.y = input.tool.x = input.tool.y = 0;
  return t;
}

// the first pit from the start: nothing before half of its target, then exactly one find
{
  const g = makeSite(), J = g.jobs, p = J.plot;
  let before = 0;
  dig(g, 'assist', () => { if (!g.found.length) before = p.dug; return g.found.length; });
  assert.ok(before < p.digTarget / 2 && p.dug >= p.digTarget / 2, `found at ${p.dug.toFixed(2)} of ${p.digTarget}`);
  assert.deepEqual(g.found, [['bone', FIND_PAY, 1]]);
  assert.equal(J.money, FIND_PAY);
  assert.equal(g.perfect, 1);
  // it rises, turns and is gone after about 1.5 s while the arm keeps digging
  const m = g.finds.mesh, y = m.position.y, turn = m.rotation.y;
  assert.ok(m.visible && !m.castShadow && !m.children.length, 'one mesh, no shadow');
  assert.ok(g.finds.to.distanceTo(g.truck.pos) > g.finds.from.distanceTo(g.truck.pos), 'clear of the swing to the truck');
  assert.ok(g.dirt.dustCount > 10, 'gold sparks');
  g.input.held = true;
  let shown = 0;
  while (m.visible) {
    step(g);
    shown += DT;
    if (m.visible) assert.ok(g.excavator.assist.active, 'digging goes on');
  }
  assert.ok(shown > 1.3 && shown < 1.7, `shown for ${shown.toFixed(2)} s`);
  assert.ok(m.position.y > y + 1.5 && m.rotation.y > turn + 6);
  // reload right after it: the pit keeps being dug, nothing comes up again
  const again = makeSite(J.serialize());
  assert.deepEqual([again.jobs.money, again.jobs.finds], [FIND_PAY, ['bone']]);
  const from = again.jobs.stats.dug;
  dig(again, 'assist', () => again.jobs.stats.dug > from + 1.5);
  assert.deepEqual([again.found.length, again.jobs.money], [0, FIND_PAY]);
}

// every pit of two valleys, one valley with the button and one with the sticks, then the other way round
for (const schemes of [['assist', 'simple'], ['simple', 'assist']]) {
  let save, money = 0;
  const all = [];
  for (let cycle = 0; cycle < 2; cycle++) {
    const g = makeSite(cycle ? { ...save, cycle, cur: 0, plots: [] } : null), J = g.jobs;
    if (cycle) {
      assert.equal(J.finds.length, 6, 'the finds come along to the next valley');
      J.start();
    }
    for (const p of J.plots) {
      if (p.state === 'locked') p.startDig();
      p.dugVol = p.pitVolume * p.digTarget / 2 - 0.02; // the next scoop takes it past half
      const n = g.found.length;
      dig(g, schemes[cycle], () => g.found.length > n);
      const mult = 1 + 0.25 * cycle;
      money += FIND_PAY * mult;
      all.push(g.found.at(-1)[0]);
      if (all.length === FINDS.length) money += FINDS_BONUS * mult;
      assert.deepEqual(g.found.at(-1), [J.findIn(p).id, FIND_PAY * mult, all.length]);
      assert.equal(J.money, money, `plot ${p.id}, valley ${cycle + 1}`);
      // dig on: still only one
      const from = J.stats.dug;
      dig(g, schemes[cycle], () => J.stats.dug > from + 0.3);
      assert.equal(g.found.length, n + 1);
      assert.equal(J.money, money);
      J.current++;
    }
    assert.equal(g.happy, cycle, 'one big moment, for the whole collection');
    save = J.serialize();
  }
  assert.deepEqual(all, FINDS.map((f) => f.id), 'all twelve, each once');

  // valley 3: a find still pays, but neither counts nor brings the bonus again
  const g = makeSite({ ...save, cycle: 2, cur: 0, plots: [] }), J = g.jobs;
  J.start();
  J.plot.dugVol = J.plot.pitVolume * J.plot.digTarget / 2;
  dig(g, 'assist', () => g.found.length);
  assert.deepEqual(g.found, [['bone', FIND_PAY * 1.5, 12]]);
  assert.deepEqual([J.money, J.finds.length], [money + FIND_PAY * 1.5, 12]);
}

// older saves have no finds; broken ones are cleaned up; a pit that is done gives nothing
{
  const g = makeSite({ cur: 0, money: 7, plots: [{ st: 'pour', sp: 4, dv: 9 }] }), J = g.jobs;
  assert.deepEqual(J.finds, []);
  J.onDug(3, { x: J.plot.def.x, y: 0, z: J.plot.def.z });
  for (let i = 0; i < 60; i++) J.update(DT);
  assert.deepEqual([g.found.length, J.money], [0, 7]);
  assert.deepEqual(makeSite({ fi: ['crown', 'x', 'crown', 'bone'], plots: [] }).jobs.finds, ['bone', 'crown']);
  // a pit from an older save that is past half shows its find with the next scoop, not at the start
  const old = makeSite({ cur: 0, plots: [{ st: 'dig', sp: 0, dv: 2.5 }] });
  for (let i = 0; i < 60; i++) old.jobs.update(DT);
  assert.equal(old.found.length, 0);
  dig(old, 'assist', () => old.found.length);
}

// all models: one part with a colour, all the same size
{
  const g = makeSite();
  for (const f of FINDS) {
    g.finds.prepare(f);
    const { geometry } = g.finds.mesh, { min, max } = (geometry.computeBoundingBox(), geometry.boundingBox);
    const size = [max.x - min.x, max.y - min.y, max.z - min.z];
    assert.ok(Math.abs(Math.max(...size) - 1.7) < 0.01 && Math.min(...size) > 0.05, f.id);
    assert.ok(geometry.attributes.color && geometry.attributes.position.count < 6000, `${f.id}: ${geometry.attributes.position.count}`);
  }
}
