// A real valley with its four machines in plain Node (no renderer), for the tests of the dig stands.
// Set globalThis.document to makeDocument() before calling boot().
import assert from 'node:assert/strict';
import { Scene, Vector3 } from 'three';
import { Game } from '../src/game/game.js';
import { UPGRADES } from '../src/ui/menus.js';
import { Jobs } from '../src/game/jobs.js';
import { DeliveryTruck } from '../src/game/delivery.js';
import { DirtSystem } from '../src/game/dirt.js';
import { SaveSystem } from '../src/core/save.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Mixer } from '../src/vehicles/mixer.js';
import { Crane } from '../src/vehicles/crane.js';
import { World, segDist } from '../src/world/world.js';
import { ROADS, SPAWNS, savedStreet } from '../src/world/layout.js';

function makeGame(disk = {}, flatbed = false, street = 0) {
  const world = new World();
  world.prepareGround();
  world.street = disk.save ? savedStreet(JSON.parse(disk.save)) : street;
  world.build({ capabilities: { getMaxAnisotropy: () => 1 } });
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world, vehicles: [], active: null, switching: null, time: 0, settings: { quality: 'low' }, paused: false,
    upgrades: {}, newKit: {}, paint: 'yellow', ownedPaints: ['yellow'], hints: [],
    rig: { shake: 0, snap() {}, setOrbitBehind() {} }, audio: { play() {} },
    sdk: { happytime() {}, getItem: () => disk.save ?? null, setItem(k, v) { disk.save = v; return true; } },
    hud: new Proxy({}, { get: () => () => {} }), hint(s) { g.hints.push(s); },
    delivery: { state: 'idle', root: { visible: false }, update() {} }, crew: { update() {} },
    menus: { open: null, openResult() { this.open = 'result'; g.paused = true; } },
    tutorial: { serialize: () => ({ d: [] }), restore() {}, onEnter() {} },
    meta: { serialize: () => null, restore() {}, onHouseBuilt() {}, onMoney() {} },
    player: { pos: new Vector3(), radius: 0.38, heading: 0, setPosition(x, z) { this.pos.set(x, 0, z); }, setVisible() {} },
    input: { held: false, axis: () => ({ x: 0, y: 0 }), down(n) { return n === 'action' && this.held; }, consume(n) { return n === 'action' && this.held; }, fingerOn: () => false },
  });
  g.dirt = new DirtSystem(g);
  for (const Type of [Excavator, DumpTruck, Mixer, Crane]) {
    const v = new Type(g);
    g.vehicles.push(g[v.type] = v);
    v.place(SPAWNS[v.type].x, SPAWNS[v.type].z, SPAWNS[v.type].yaw);
  }
  if (flatbed) g.delivery = new DeliveryTruck(g);
  g.excavator.controlScheme = 'assist';
  g.jobs = new Jobs(g);
  g.save = new SaveSystem(g);
  return g;
}

// what Game.bootGame() does with a save. `flatbed`: with the real delivery truck, `street`: of a new
// valley (`--street2` or `--street3` on the command line runs any of these tests there)
export function boot(disk, { flatbed = false, street = process.argv.includes('--street3') ? 2 : process.argv.includes('--street2') ? 1 : 0 } = {}) {
  const g = makeGame(disk, flatbed, street), data = g.save.load();
  if (data) assert.deepEqual(g.restore(data), []);
  if (!data || g.jobs.plots.every((p) => p.state === 'locked')) g.jobs.start();
  g.bringMachines();
  if (g.jobs.upNext) g.startDigging();
  else g.resumeSeat(g.restoredSeat);
  return g;
}

// every machine upgrade at `level`, or at its last one below that
export function fitAll(g, level) {
  g.upgrades = Object.fromEntries(UPGRADES.map((u) => [u.id, Math.min(level, u.prices.length)]));
  g.applyUpgrades();
}

// excavator and truck stand off the pit, roads, props and each other
export function checkClear(g, p) {
  for (const v of [g.excavator, g.truck]) {
    for (const c of v.colliders) {
      const { x, z } = v.toWorld(c.x, c.z), label = `${p.id} ${v.type}`;
      for (const plot of g.jobs.plots) assert.ok(!(plot === p ? plot.inPit(x, z, c.r) : plot.inLot(x, z, c.r)), `${label} off the pit and out of lot ${plot.id}`);
      for (const r of [...ROADS, ...g.world.drives]) assert.ok(segDist(x, z, r).d > r.w / 2 + c.r, label + ' off the road');
      const l = p.toLocal(x, z);
      assert.ok(l.x > -p.design.W / 2 - 1 + c.r || Math.abs(l.z) > Math.max(p.design.W, p.design.D) / 2 + c.r || l.x < -p.def.lotW / 2 - c.r, label + ' off the laydown area');
      assert.ok(!g.world.collide({ x, z }, c.r + 0.2), label + ' clear of props');
      assert.ok(!g.collideWithVehicles({ x, z }, c.r + 0.2, v), label + ' clear of the other machines');
      for (const piece of g.world.loose) assert.ok(Math.hypot(piece.pos.x - x, piece.pos.z - z) > c.r + 0.2, label + ' clear of ' + piece.kind);
    }
  }
}
