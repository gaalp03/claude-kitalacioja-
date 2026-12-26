// Phone controls: thumb sticks, taps with a second finger, and the one-tap digging and tipping they
// start. Real soil and machines on flat ground, no renderer. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { DirtSystem } from '../src/game/dirt.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { SPAWNS, ZONES } from '../src/world/layout.js';
import { stickAxes } from '../src/ui/touch.js';

// ---------- the sticks ----------
{
  const at = (x, y) => stickAxes(x * 50, -y * 50, 50);
  const near = (a, b, what) => assert.ok(Math.abs(a - b) < 0.02, `${what}: ${a.toFixed(2)}, wanted ${b}`);
  assert.deepEqual([at(0.1, 0.08).x, at(0.1, 0.08).y], [0, 0], 'a resting thumb is neutral');
  assert.equal(at(0.17, 1).x, 0, 'a push that is slightly off goes straight');
  near(at(0.17, 1).y, 1, 'at full power');
  near(at(0.7, 0.7).x, 1, 'corner: full steering');
  near(at(0.7, 0.7).y, 1, 'corner: and full throttle');
  near(at(-3, 0).x, -1, 'far off the stick');
  let last = 0;
  for (let a = 0; a <= 45; a++) { // steering grows evenly on the way from straight to the corner
    const x = at(Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)).x;
    assert.ok(x >= last && x - last < 0.05, `no jump at ${a}°`);
    last = x;
  }
}

// ---------- digging and tipping ----------
const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };
const DT = 1 / 60;

function makeSite() {
  const T = new Terrain();
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const hints = [], hit = new Set(), held = new Set();
  const input = {
    move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 }, lastDevice: 'touch', hit, held,
    axis(n) { return this[n]; }, down: (n) => held.has(n), consume: (n) => hit.delete(n), fingerOn: (n) => input.lastDevice === 'touch' && (held.has(n) || hit.has(n)),
  };
  const nop = () => {};
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), vehicles: [], active: null, time: 0,
    world: {
      terrain: T, colliders: [], collide: () => false,
      terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } },
    },
    settings: { quality: 'low', scheme: 'assist' }, rig: { shake: 0, snap: nop, setOrbitBehind: nop }, audio: { play: nop }, save: { mark: nop },
    player: { setPosition: nop, setVisible: nop }, delivery: { update: nop }, crew: { update: nop }, input, hints,
    hud: { toast: nop, floatText: nop, banner: nop, floatMoney: nop, coinBurst: nop, tickObjective: nop, refreshMeta: nop, fade: nop, hint: (text) => hints.push(text) },
  });
  g.dirt = new DirtSystem(g);
  g.excavator = new Excavator(g);
  g.truck = new DumpTruck(g);
  g.vehicles.push(g.excavator, g.truck);
  for (const v of g.vehicles) v.place(SPAWNS[v.type].x, SPAWNS[v.type].z, SPAWNS[v.type].yaw);
  g.jobs = new Jobs(g);
  g.jobs.start();
  g.excavator.controlScheme = 'assist';
  g.run = (s) => { for (let i = 0; i < s * 60; i++) { g.step(DT); g.jobs.update(DT); } };
  g.until = (done, max, what) => { for (let i = 0; i < max * 60; i++) { if (done()) return; g.run(DT); } assert.fail(what); };
  return g;
}
const fill = (g, vol) => { for (let i = 0; i < 45; i++) g.truck.heap.addAt((i % 5 - 2) * 0.35, (i % 9 - 4) * 0.4, vol / 45); };

{
  const g = makeSite(), I = g.input, ex = g.excavator, A = () => ex.assist;
  g.enterVehicle(ex);
  ex.setMode('dig');
  g.run(0.1);
  // SCOOP tapped with a thumb already pushing the other stick: it digs, and that push is not a takeover
  I.move.y = 1;
  I.hit.add('action');
  g.run(0.6);
  assert.equal(A().state, 'aim', 'the press is not dropped');
  I.move.y = 0;
  g.run(0.1);
  I.move.x = 0.9; // brushing the stick
  g.run(0.1);
  I.move.x = 0;
  assert.ok(A().active, 'a brush does not end the cycle');
  I.move.x = 0.9; // pushing it on purpose
  g.run(0.3);
  assert.ok(!A().active, 'a real push takes over');
  I.move.x = 0;
  // still holding the button after that: it carries on by itself
  I.held.add('action');
  g.run(0.6);
  assert.ok(A().active, 'a held button is never ignored');
  // and a long press locks it, so the finger can go
  g.run(0.8);
  I.held.clear();
  assert.ok(A().auto, 'locked');
  g.until(() => !A().active && !A().auto, 60, 'the arm stops once the truck has its load');
  assert.ok(g.truck.load() >= g.jobs.loadTarget(), `loaded ${g.truck.load().toFixed(1)} m³`);
  // tapped while locked: the running cycle is the last one
  I.held.add('action');
  I.hit.add('action');
  g.run(0.9);
  I.held.clear();
  assert.ok(A().auto);
  g.until(() => A().state === 'dump', 20, 'reach the last dump');
  I.held.add('action');
  I.hit.add('action');
  g.run(DT);
  assert.equal(A().holding, false, 'a stop press spanning the dump cannot request another scoop');
  I.held.clear();
  assert.ok(!A().auto && A().active, 'unlocked, but the bucket is not dropped');
  g.until(() => !A().active, 20, 'and it ends after that cycle');
  // a keyboard has no use for the lock
  I.lastDevice = 'keyboard';
  I.held.add('action');
  I.hit.add('action');
  g.run(1);
  assert.ok(A().active && !A().auto);
  I.held.clear();
  I.lastDevice = 'touch';
  g.until(() => !A().active, 20, 'one more');
  // a full body: say so instead of piling soil on the ground
  fill(g, g.truck.capacity * 1.1 - g.truck.load());
  g.hints.length = 0;
  A().hintT = -99;
  I.hit.add('action');
  g.run(0.2);
  assert.ok(!A().active);
  assert.deepEqual(g.hints, ['The truck is full - take it to the Spoil Yard.']);
}
{
  const g = makeSite(), I = g.input, tr = g.truck;
  g.enterVehicle(tr);
  fill(g, 3);
  assert.ok(!tr.canTip(), 'nothing to tip on the building plot');
  tr.place(ZONES.spoil.x, ZONES.spoil.z + 8, Math.PI);
  g.run(0.1);
  assert.ok(tr.canTip());
  // one tap, rolling in with a thumb still on the gas
  tr.speed = 6;
  I.move.y = 1;
  I.hit.add('tip');
  g.run(2);
  assert.equal(tr.autoTip, 'up', 'the gas held while tapping does not cancel it');
  assert.ok(Math.abs(tr.speed) < 0.3 && tr.tip > 0.1, 'it stops, then tips');
  I.move.y = 0;
  g.until(() => !tr.autoTip, 12, 'the body never came down');
  assert.ok(tr.load() < 0.3 && tr.tip === 0 && !tr.canTip(), `empty and down (${tr.load().toFixed(2)} m³ left)`);
  assert.ok(g.jobs.stats.hauled > 2.5, 'and paid');
  // driving off halfway through brings it down; so does driving off after tipping by hand
  fill(g, 3);
  I.hit.add('tip');
  g.run(1.5);
  I.move.y = 1;
  g.run(0.2);
  assert.equal(tr.autoTip, 'down');
  g.until(() => tr.tip === 0, 5, 'driving off lowers the body');
  I.move.y = 0;
  tr.resetTools();
  tr.heap.h.fill(0);
  I.tool.y = 1;
  g.run(2);
  I.tool.y = 0;
  assert.ok(tr.tip > 0.3 && !tr.autoTip, 'the stick still works by hand');
  g.run(1);
  assert.ok(tr.tip > 0.3, 'and the body stays where it was left');
  I.move.y = 1;
  g.until(() => tr.tip === 0, 5, 'an empty body comes down when driving off');
}
// two machines tapped during one fade: the last tap wins
{
  const g = makeSite(), real = globalThis.setTimeout, due = [];
  globalThis.setTimeout = (fn) => due.push(fn);
  try {
    g.enterVehicle(g.excavator);
    g.callMachine(g.truck);
    g.callMachine(g.excavator);
    g.callMachine(g.truck);
    assert.equal(due.length, 1);
    due.shift()();
    assert.equal(g.active, g.truck);
    g.callMachine(g.excavator);
    g.callMachine(g.truck);
    due.shift()();
    assert.equal(g.active, g.truck, 'changed their mind: stay');
    assert.ok(!g.switching);
  } finally {
    globalThis.setTimeout = real;
  }
}
