// Upgrades have to be felt on the machine, and the first one has to be affordable early. Runs the real
// machines, soil, pay and medals on flat ground, without a renderer. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Hud } from '../src/ui/hud.js';
import { Input } from '../src/core/input.js';
import { Game } from '../src/game/game.js';
import { Jobs, PRICES } from '../src/game/jobs.js';
import { Meta } from '../src/game/meta.js';
import { DirtSystem } from '../src/game/dirt.js';
import { nextGoal } from '../src/game/goals.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Mixer } from '../src/vehicles/mixer.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { Plot } from '../src/game/plot.js';
import { DeliveryTruck } from '../src/game/delivery.js';
import { PLOTS, SPAWNS, ZONES } from '../src/world/layout.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const DT = 1 / 60;
const road = { heightAt: () => 0, matAt: () => MAT.BASE };

function makeSite(upgrades = {}) {
  const T = new Terrain();
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const shown = [];
  const hud = {
    toast: (text) => shown.push(text), floatText() {}, glowMachine() {}, medal() {}, banner() {}, floatMoney() {}, coinBurst() {}, tickObjective() {}, refreshMeta() {},
  };
  const input = {
    move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 }, held: false,
    axis(n) { return this[n]; },
    down(n) { return n === 'action' && this.held; },
    consume(n) { return n === 'action' && this.held; }, fingerOn: () => false,
  };
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), vehicles: [], active: null, time: 0, upgrades, newKit: {}, paint: 'yellow', ownedPaints: ['yellow'],
    world: {
      terrain: T, colliders: [], collide: () => false,
      terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } },
    },
    settings: { quality: 'low' }, rig: { shake: 0, snap() {}, setOrbitBehind() {} }, audio: { play() {} }, save: { mark() {} },
    player: { setPosition() {}, setVisible() {} }, crane: {}, delivery: { update() {} }, crew: { update() {} }, hud, input, shown,
  });
  g.dirt = new DirtSystem(g);
  g.excavator = new Excavator(g);
  g.truck = new DumpTruck(g);
  g.mixer = new Mixer(g);
  g.vehicles.push(g.excavator, g.truck, g.mixer);
  for (const v of g.vehicles) v.place(SPAWNS[v.type].x, SPAWNS[v.type].z, SPAWNS[v.type].yaw);
  g.jobs = new Jobs(g);
  g.meta = new Meta(g);
  g.jobs.start();
  g.applyUpgrades();
  g.excavator.controlScheme = 'assist';
  return g;
}
const seat = (g, v, mode) => {
  if (g.active) g.active.exit();
  g.enterVehicle(v);
  if (mode) v.setMode(mode);
};

// hold the button for two scoops: how long one takes and what it brings
function scoop(upgrades) {
  const g = makeSite(upgrades), ex = g.excavator;
  seat(g, ex, 'dig');
  g.input.held = true;
  let was = '', t = 0, vol = 0, n = 0;
  while (n < 2 && t < 40) {
    g.step(DT);
    t += DT;
    const s = ex.assist.state;
    if (s === 'lift' && was !== 'lift') vol += ex.fill;
    if (was === 'dump' && s !== 'dump') n++;
    was = s;
  }
  assert.equal(n, 2, 'the assist finishes its scoops');
  return { time: t / 2, vol: vol / 2, share: (g.truck.load() + g.dirt.inFlight()) / vol };
}
const stock = scoop({});
assert.ok(stock.share > 0.95, 'the stock arm hits the truck');
for (const [level, most] of [[1, 0.84], [2, 0.72], [3, 0.66]]) {
  const s = scoop({ hydraulics: level });
  assert.ok(s.time < stock.time * most, `hydraulics ${level}: ${s.time.toFixed(1)} s a scoop, stock ${stock.time.toFixed(1)} s`);
  assert.ok(s.share > 0.95, `hydraulics ${level}: the faster arm still hits the truck (${s.share.toFixed(2)})`);
}
for (const [level, least] of [[1, 1.28], [2, 1.55], [3, 1.8]]) {
  const s = scoop({ bucket: level, body: level === 3 ? 3 : 0 }); // the third one also over the highest sides
  assert.ok(s.vol > stock.vol * least, `bucket ${level}: ${s.vol.toFixed(2)} m³ a scoop, stock ${stock.vol.toFixed(2)} m³`);
  assert.ok(s.time < stock.time * 1.15, `bucket ${level}: filling the wider bucket takes about as long`);
  assert.ok(s.share > 0.95, `bucket ${level}: the load lands in the truck (${s.share.toFixed(2)})`);
}

// full throttle on the road for 15 s
{
  const g = makeSite();
  g.world.terrain = road;
  g.input.move.y = 1;
  for (const v of [g.truck, g.mixer]) {
    seat(g, v);
    const [v0, v1, v2, v3] = [0, 1, 2, 3].map((level) => {
      g.upgrades.engine = level;
      g.applyUpgrades();
      v.speed = 0;
      for (let i = 0; i < 15 * 60; i++) v.update(DT, g.input);
      return v.speed;
    });
    assert.ok(v1 > v0 * 1.2 && v2 > v0 * 1.4 && v3 > v0 * 1.6, `${v.type}: ${[v0, v1, v2, v3].map((s) => Math.round(s * 3.6)).join(' / ')} km/h`);
  }
}

// a new player: three buckets, one trip, and the first upgrade is affordable when the pit is done
{
  const g = makeSite(), J = g.jobs, realTimeout = globalThis.setTimeout, due = [];
  globalThis.setTimeout = (fn) => due.push(fn); // medals pay half a second after they show: here, next step
  try {
    g.meta.jobs = null; // no help from a daily job
    let t = 0;
    const until = (done, max) => {
      const end = t + max;
      while (!done()) {
        assert.ok(t < end, 'stuck');
        g.step(DT);
        J.update(DT);
        g.meta.update(DT);
        while (due.length) due.shift()();
        t += DT;
      }
    };
    seat(g, g.excavator, 'dig');
    g.input.held = true;
    until(() => J.starters.length === 2, 60);
    g.input.held = false;
    const early = nextGoal(g);
    assert.ok(!early.ready && early.progress > 0.25, 'not affordable yet, but well on the way after the first load');
    seat(g, g.truck);
    g.truck.place(ZONES.spoil.x, ZONES.spoil.z, 0);
    t += 35; // the drive to the yard: a practised player needs 27 s
    g.input.tool.y = 1;
    until(() => J.plot.state !== 'dig', 30);
    const first = nextGoal(g);
    assert.ok(first.ready, `$${J.money} buys the first upgrade ($${first.need})`);
    assert.ok(t < 90, `after ${t.toFixed(0)} s`);
    assert.equal(first.id, 'engine', 'the one the next drive needs');

    // bought: it works at once and is celebrated once on each machine it changes
    g.shown.length = 0;
    const before = g.mixer.engineBoost;
    assert.equal(g.buyUpgrade('engine'), true);
    assert.ok(g.mixer.engineBoost > before * 1.2);
    g.showNewKit();
    assert.deepEqual(g.shown, ['Turbo engines +25%']);
    g.showNewKit();
    assert.equal(g.shown.length, 1, 'once');
    seat(g, g.excavator);
    g.showNewKit();
    assert.equal(g.shown.length, 1, 'nothing new on the excavator');
    seat(g, g.mixer);
    g.showNewKit();
    assert.equal(g.shown.length, 2, 'and on the mixer when the player gets in');
    // the slab and its medal pay for the winch, right before the first lift
    J.money += PRICES.slabDone + 400;
    assert.deepEqual([nextGoal(g).id, nextGoal(g).ready], ['winch', true]);
  } finally {
    globalThis.setTimeout = realTimeout;
  }
}

// A taller box must retain a full load and discharge it through the moving gate.
for (const body of [1, 2, 3]) {
  const g = makeSite({ body, engine: body, drum: body, hydraulics: body });
  const { truck, input } = g;
  const { heap, capacity } = truck;
  g.applyUpgrades(); // reapplying a save must not compound the scales
  assert.equal(truck.gate.position.y, truck.bedDim.H + 0.1);
  assert.equal(truck.walls.parent, truck.bed);
  assert.equal(g.mixer.drum.scale.x, 1 + body * 0.12);
  assert.equal(g.excavator.rams.stick.group.scale.x, 1 + Math.min(body, 2) * 0.4);
  // the third level has a part of its own on each machine, one mesh without a shadow
  for (const part of [truck.rails, g.mixer.bands, g.excavator.accumulators]) {
    assert.deepEqual([part.visible, part.children.length, part.children[0].castShadow], [body === 3, 1, false]);
  }
  assert.equal(g.excavator.armour.visible, false, 'the bucket was not bought');
  assert.equal(truck.exhaust.pos.y, g.mixer.exhaust.pos.y);
  heap.h.fill(capacity / (heap.h.length * heap.cell ** 2));
  assert.ok(heap.h[0] < truck.bedDim.H);
  for (let i = 0; i < 60; i++) truck.update(DT, input);
  assert.ok(Math.abs(truck.load() - capacity) < 0.001);
  input.tool.y = 1;
  for (let i = 0; i < 1500; i++) truck.update(DT, input);
  assert.ok(truck.gate.rotation.x > 0.9);
  assert.ok(truck.load() < 0.05);
}

// A hint change at constant cash must never replay the affordability celebration.
{
  const input = Object.assign(Object.create(Input.prototype), { lastDevice: 'keyboard' });
  let chimes = 0;
  const game = { input, meta: {}, jobs: { money: 0 }, audio: { play() { chimes++; } } };
  const goalEl = { box: { classList: { toggle() {} }, setAttribute() {} }, ic: {}, label: {}, name: {}, val: {}, bar: { style: {} } };
  const hud = Object.assign(Object.create(Hud.prototype), { game, goalEl, toast() {} });
  goalEl.box.setAttribute = (name, value) => { goalEl.box[name] = value; };
  // both amounts are there, the style sheet picks one: the whole sum, or what is missing on an upright phone
  game.jobs.money = 450;
  hud.refreshGoal();
  assert.equal(goalEl.name.textContent, 'Turbo engines');
  assert.match(goalEl.val.innerHTML, /<span class="g-sum">\$450 \/ \$2,000<\/span><span class="g-left">\$1,550 to go<\/span>/);
  assert.equal(goalEl.box['aria-label'], 'Next upgrade Turbo engines $450 / $2,000');
  game.jobs.money = hud.goal.need;
  const hint = () => { hud.refreshGoal(); return goalEl.val.innerHTML; };
  const keyboard = hint();
  assert.match(keyboard, />O<\/span>/);
  input.lastDevice = 'gamepad';
  assert.match(hint(), /data-pad="9">Start<\/span> → Upgrades/);
  input.lastDevice = 'keyboard';
  assert.equal(hint(), keyboard);
  input.layoutMap = new Map([['KeyO', 'p']]);
  assert.match(hint(), />P<\/span>/);
  input.lastDevice = 'touch';
  assert.match(hint(), />P<\/span>/, 'a computer whose screen was touched keeps its key');
  // with the touch controls on the screen: the key or button of the device in use, none for a finger
  game.touch = true;
  assert.equal(hint(), keyboard.split(' <span')[0]);
  input.lastDevice = 'keyboard';
  assert.match(hint(), />P<\/span>/);
  input.lastDevice = 'gamepad';
  assert.match(hint(), /data-pad="9">Start<\/span> → Upgrades/);
  assert.equal(chimes, 1);
}

// Run the actual steering and unloading clock through both approaches.
{
  const truck = new DeliveryTruck(makeSite());
  for (const fps of [30, 60]) for (const def of [PLOTS[0], PLOTS[5]]) {
    let ready = false, unloading = false;
    const plot = new Plot(truck.game, def, PLOTS.indexOf(def));
    plot.pendingPhase = fps === 30 ? 0 : 1;
    let sounds = 0;
    truck.game.audio.play = name => { if (name === 'panelDown') sounds++; };
    const arrive = () => { plot.startElements(plot.pendingPhase); ready = true; };
    truck.dispatch(plot, arrive);
    const load = truck.pack.map(item => item.el.obj);
    const geometry = [];
    truck.cargo.traverse(o => { if (o.isMesh) geometry.push(o.geometry); });
    truck.dispatch(plot, arrive);
    let mesh = 0;
    truck.cargo.traverse(o => { if (o.isMesh) assert.equal(o.geometry, geometry[mesh++]); });
    assert.equal(mesh, geometry.length);
    assert.equal(truck.progress(), 0);
    for (let frame = 0; frame < fps * 40 && !ready; frame++) {
      const before = truck.progress();
      if (frame === fps) {
        const length = def.id === "A" ? 74 : 50 + Math.hypot(2.4, 7.9) + 56;
        assert.ok(Math.abs(before - 0.9 * (truck.pos.x + 104) / length) < 1e-8);
      }
      truck.update(1 / fps);
      const value = truck.progress();
      assert.ok(value >= before);
      assert.equal(Math.round(value * 100) === 100, ready);
      if (truck.state === 'unloading' && !ready) {
        assert.equal(plot.elements.length, 0);
        assert.equal(sounds, 0);
        unloading ||= value > 0.9;
        // Paused HUD refreshes have no simulation step.
        assert.equal(truck.progress(), value);
      }
    }
    assert.ok(unloading && ready, def.id + ' at ' + fps);
    for (let i = 0; i < fps * 3; i++) truck.update(1 / fps);
    assert.equal(sounds, 1);
    assert.equal(truck.state, 'leaving');
    assert.equal(truck.cargo.visible, false);
    assert.equal(plot.elements.length, load.length);
    plot.elements.forEach((el, i) => {
      assert.equal(el.obj, load[i]);
      assert.ok(el.obj.position.equals(el.bearer.pos));
    });
  }
}
