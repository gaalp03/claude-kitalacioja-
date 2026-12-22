// The supplier's flatbed gives way: it stops short of machines and of the player on foot, asks once,
// and still delivers exactly once. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector3, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { DeliveryTruck } from '../src/game/delivery.js';
import { DirtSystem } from '../src/game/dirt.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Mixer } from '../src/vehicles/mixer.js';
import { Crane } from '../src/vehicles/crane.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { SPAWNS } from '../src/world/layout.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const terrain = new Terrain();
terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.BASE; });
const TYPES = ['excavator', 'truck', 'mixer', 'crane'];

// the machines are slow to build, so every site uses the same four
const world = {
  terrain, colliders: [], collide: () => false,
  terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } },
};
const yard = { scene: new Scene(), world, settings: { quality: 'low' }, vehicles: [], rig: { shake: 0 } };
yard.dirt = new DirtSystem(yard);
const FLEET = [Excavator, DumpTruck, Mixer, Crane].map((Type) => new Type(yard));
FLEET[3].controlScheme = 'pro'; // no camera here

function makeSite(plot) {
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world, vehicles: [], active: null, switching: null, settings: { quality: 'low' },
    horns: 0, hints: 0, drops: 0, arrivals: 0,
    rig: { shake: 0, snap() {} }, save: { mark() {} },
    player: { pos: new Vector3(0, 0, 60), radius: 0.38, heading: 0, setPosition() {}, setVisible() {} },
  });
  g.audio = { play(name) { if (name === 'horn') g.horns++; if (name === 'panelDown') g.drops++; } };
  g.hud = { hint() { g.hints++; }, toast() {}, banner() {} };
  g.dirt = yard.dirt;
  for (const v of FLEET) {
    v.game = g;
    g.vehicles.push(g[v.type] = v);
    v.occupied = false;
    v.resetTools();
    v.place(SPAWNS[v.type].x, SPAWNS[v.type].z, SPAWNS[v.type].yaw);
  }
  g.delivery = new DeliveryTruck(g);
  g.jobs = new Jobs(g);
  g.jobs.current = plot;
  return g;
}
function send(g) {
  const p = g.jobs.plot, start = p.startElements;
  g.jobs.fastForward(p, { ph: 0, el: [] }, false, true);
  p.startElements = function (i) { g.arrivals++; return start.call(this, i); };
  g.jobs.requestDelivery(p, 0);
}

// Where the real meshes of a machine reach the ground plan of the flatbed: `hit`, or else the `room`
// in front of its bumper and the distance to its bodywork (`near`).
const corner = new Vector3();
function scan(v) {
  v.root.updateMatrixWorld(true);
  const cells = new Map();
  v.root.traverseVisible((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    const at = o.geometry.attributes.position;
    for (let i = 0; i < at.count; i++) {
      corner.fromBufferAttribute(at, i).applyMatrix4(o.matrixWorld);
      // higher than the flatbed's cab
      if (corner.y < 3.4) cells.set(Math.round(corner.x * 10) * 1e5 + Math.round(corner.z * 10), [corner.x, corner.z]);
    }
  });
  return [...cells.values()];
}
function look(d, points) {
  let room = Infinity, near = Infinity;
  for (const [x, z] of points) {
    const l = d.toLocal(x, z), side = Math.max(0, Math.abs(l.x) - 1.25), ahead = Math.max(0, l.z - 4.25, -4.15 - l.z);
    near = Math.min(near, Math.hypot(side, ahead));
    if (!side && l.z > 0) room = Math.min(room, ahead);
  }
  return { room, near, hit: near === 0 };
}

// Runs one delivery from the gate to the far end; `each` sees every frame.
function run(g, fps, each) {
  const d = g.delivery;
  let bar = d.progress(), n = 0;
  for (; d.state !== 'idle'; n++) {
    assert.ok(n < fps * 150, `stuck: ${d.state} at ${d.pos.x.toFixed(1)}, ${d.pos.z.toFixed(1)}`);
    each?.(n / fps, d);
    d.update(1 / fps);
    assert.ok(d.progress() >= bar - 1e-9, 'the bar goes back');
    bar = d.progress();
  }
  assert.equal(g.arrivals, 1, 'one delivery');
  assert.equal(g.drops, 1, 'one landing sound');
  return n / fps;
}

const AVENUE = 2, BIRCH = 5;
const OPEN_TIME = { [AVENUE]: 34.05, [BIRCH]: 26.7 }; // s, measured before it learned to give way
const SPOTS = [
  // plot, machine position and heading, before or after the drop
  [AVENUE, -20, 1.9, Math.PI / 2],
  [AVENUE, -5, 2.6, 0],
  [AVENUE, 60, 1.9, -Math.PI / 2],
  // the flatbed swings wide into Birch Lane and drifts back to its left side by the stop
  [BIRCH, -48.3, -6, Math.PI],
  [BIRCH, -49.5, -35, 0],
  [BIRCH, -51.6, -80, Math.PI / 2],
];

for (const fps of [30, 60]) {
  const open = {};
  for (const plot of [AVENUE, BIRCH]) {
    const g = makeSite(plot);
    send(g);
    open[plot] = run(g, fps);
    assert.deepEqual([g.horns, g.hints], [0, 0], 'an open road is quiet');
    assert.ok(Math.abs(open[plot] - OPEN_TIME[plot]) < 0.15, `open road ${plot}: ${open[plot].toFixed(2)} s`);
  }
  for (const type of TYPES) for (const [plot, x, z, heading] of SPOTS) {
    const name = `${type} at ${x}, ${z}, ${fps} FPS`;
    const g = makeSite(plot), v = g[type];
    v.place(x, z, heading);
    send(g);
    let shape = scan(v), at = v.placement, waited = 0, hardest = 0, last = 0, state = '';
    const time = run(g, fps, (t, d) => {
      if (d.state === state && last > 0.6) hardest = Math.max(hardest, (last - d.speed) * fps);
      last = d.speed;
      state = d.state;
      if (v.placement !== at) { at = v.placement; shape = scan(v); }
      const waiting = d.stopT > 0 && d.stopRun === 0;
      if (waiting && !waited++) {
        const { room, near } = look(d, shape);
        if (z === -6) assert.ok(near > 1.5 && near < 6, `${name}: ${near.toFixed(2)} m from the corner`);
        else assert.ok(room > 2.6 && room < 4.1, `${name}: stops ${room.toFixed(2)} m short`);
      }
      if (Math.round(t * fps) % 10 === 0) assert.ok(!look(d, shape).hit, name + ': drives through');
    });
    assert.ok(Math.abs(waited / fps - 10) < 0.5, `${name}: waited ${(waited / fps).toFixed(1)} s`);
    assert.deepEqual([g.horns, g.hints], [1, 1], name + ': one horn, one hint');
    assert.ok(v.pos.x !== x || v.pos.z !== z, name + ': moved aside');
    assert.ok(hardest < 5, `${name}: brakes at ${hardest.toFixed(1)} m/s²`);
    assert.ok(time > open[plot] + 9 && time < open[plot] + 20, `${name}: ${time.toFixed(1)} s`);
  }

  // the player holds the road: in the seat, or on foot
  for (const type of [...TYPES, 'foot']) for (const [plot, x, z, heading] of [SPOTS[0], SPOTS[2], SPOTS[4]]) {
    const name = `player (${type}) at ${x}, ${z}, ${fps} FPS`;
    const g = makeSite(plot);
    if (type === 'foot') g.player.pos.set(x, 0, z);
    else {
      g.active = g[type];
      g.active.place(x, z, heading);
    }
    send(g);
    const time = run(g, fps);
    assert.deepEqual([g.horns, g.hints], [1, 1], name + ': one horn, one hint');
    if (g.active) assert.deepEqual([g.active.pos.x, g.active.pos.z], [x, z], name + ': stays put');
    assert.ok(time > open[plot] + 9 && time < open[plot] + 20, `${name}: ${time.toFixed(1)} s`);
  }

  // the road is cleared after 4 s: it drives on at once, and the next one in the way is a new stop
  {
    const g = makeSite(AVENUE), d = g.delivery;
    g.player.pos.set(-20, 0, 1.9);
    send(g);
    let waited = 0;
    const time = run(g, fps, () => {
      if (d.stopT > 4 && d.pos.x < 0) g.player.pos.set(60, 0, 1.9);
      if (d.stopT > 4 && d.pos.x > 40) g.player.pos.set(60, 0, 20);
      if (d.stopT > 0 && !d.stopRun) waited++;
    });
    assert.deepEqual([g.horns, g.hints], [2, 2], 'one horn and one hint for each stop');
    assert.ok(Math.abs(waited / fps - 8) < 0.5 && time < open[AVENUE] + 18, `drives on when free: ${time.toFixed(1)} s`);
  }

  // someone stepping in and out of the way neither gets a horn each time nor holds it up for good
  {
    const g = makeSite(AVENUE), d = g.delivery;
    send(g);
    let n = 0;
    run(g, fps, () => {
      const inWay = Math.floor(n++ / fps * 2) % 2;
      g.player.pos.set(d.pos.x < -10 ? -10 : 200, 0, inWay ? 1.9 : 8);
    });
    assert.ok(g.horns <= 1 && g.hints === g.horns, `stepping in and out: ${g.horns} horns`);
  }

  // nobody in the lane: the other lane, beside the road, and a crane set up beside the stop
  for (const type of TYPES) {
    for (const [plot, x, z, heading] of [[AVENUE, -20, -2.1, -Math.PI / 2], [AVENUE, 0, 6.5, Math.PI / 2], [BIRCH, -47.8, -75, 0], [BIRCH, -43.5, -35, 0]]) {
      const g = makeSite(plot);
      g[type].place(x, z, heading);
      send(g);
      assert.equal(run(g, fps), open[plot], `${type} at ${x}, ${z} is not in the way`);
      assert.equal(g.horns, 0);
    }
  }
  for (const [plot, x, z] of [[AVENUE, 26, -4.5], [BIRCH, -44, -62]]) {
    const g = makeSite(plot), v = g.crane;
    v.place(x, z, plot === BIRCH ? 0 : Math.PI / 2);
    v.mode = 'work';
    v.outrig = v.outrigTarget = 1;
    v.luff = 0.9;
    v.slew = 0.5;
    v.update(0);
    send(g);
    const shape = scan(v);
    assert.equal(run(g, fps, (t, d) => assert.ok(!look(d, shape).hit)), open[plot], 'a crane set up beside the stop is no obstacle');
    assert.deepEqual([g.horns, v.mode, v.pos.x], [0, 'work', x]);
    // closer, with its pads in the lane, it is
    const near = makeSite(plot);
    v.place(plot === BIRCH ? -48 : x, plot === BIRCH ? z : -2, plot === BIRCH ? 0 : Math.PI / 2);
    v.mode = 'work';
    v.outrig = v.outrigTarget = 1;
    v.luff = 0.9;
    v.update(0);
    send(near);
    run(near, fps);
    assert.deepEqual([near.horns, near.hints], [1, 1]);
    assert.equal(v.mode, 'drive', 'moved aside with its outriggers in');
  }

  // Save and reload while it waits, and again while it squeezes past the player.
  for (const plot of [AVENUE, BIRCH]) for (const seated of [false, true]) {
    let g = makeSite(plot), waited = 0;
    const [, x, z, heading] = SPOTS[plot === AVENUE ? 0 : 4];
    const block = () => { g.truck.place(x, z, heading); if (seated) g.active = g.truck; };
    block();
    send(g);
    const reload = () => {
      const save = JSON.parse(JSON.stringify(g.jobs.serialize())), bar = g.delivery.progress(), old = g;
      g = makeSite(plot);
      Object.assign(g, { horns: old.horns, hints: old.hints });
      g.jobs.restore(save);
      block();
      assert.equal(g.delivery.progress(), bar);
      assert.equal(g.delivery.stopT, old.delivery.stopT);
      const p = g.jobs.plot, start = p.startElements;
      p.startElements = function (i) { g.arrivals++; return start.call(this, i); };
    };
    const until = (done) => {
      for (let i = 0; !done(); i++) {
        assert.ok(i < fps * 60, 'stuck before the reload');
        if (g.delivery.stopT > 0 && !g.delivery.stopRun) waited++;
        g.delivery.update(1 / fps);
      }
    };
    until(() => g.delivery.stopT > 5);
    reload();
    if (seated) {
      until(() => g.delivery.passing.length && g.delivery.stopRun > 4);
      reload();
    }
    run(g, fps, () => { if (g.delivery.stopT > 0 && !g.delivery.stopRun) waited++; });
    assert.deepEqual([g.horns, g.hints], [1, 1], 'a reload does not ask again');
    assert.ok(Math.abs(waited / fps - 10) < 0.5, `waited ${(waited / fps).toFixed(1)} s across the reload`);
  }
}

// Everyday traffic shares the flatbed's obstacles, but never asks the player to move.
const { Traffic } = await import('../src/game/traffic.js');
const { boxesTouch } = await import('../src/game/road.js');
for (const fps of [30, 60]) {
  const g = makeSite(AVENUE);
  g.camera = { position: new Vector3(80, 5, 80) };
  const traffic = g.traffic = new Traffic(g), car = traffic.car;
  traffic.next = 0;
  traffic.update(1 / fps);
  assert.ok(!car.root.visible);
  const spot = traffic.parked[0];
  spot.plot.state = 'done';
  traffic.update(1 / fps);
  assert.ok(!car.root.visible, 'Low keeps the avenue empty');
  g.settings.quality = 'high';
  for (const dir of [-1, 1]) for (const v of g.vehicles) {
    const home = SPAWNS[v.type];
    v.place(spot.x, spot.z, 0);
    traffic.park(g.player.pos);
    assert.ok(!spot.root.visible);
    v.place(0, dir * 1.9, Math.PI / 2);
    traffic.park(g.player.pos);
    assert.ok(spot.root.visible);
    car.start(dir);
    g.horns = 0;
    let stopped = 0;
    for (let i = 0; car.root.visible && i < fps * 40; i++) {
      car.update(1 / fps);
      for (const b of v.outline()) assert.ok(!boxesTouch(car.outline()[0], b));
      if (!car.speed) stopped++;
    }
    assert.ok(car.returning && !car.root.visible, v.type + ' turns back');
    assert.ok(stopped >= 8 * fps && stopped < 12 * fps);
    assert.deepEqual([g.horns,g.hints], [1,0]);
    v.place(home.x, home.z, home.yaw);
  }
  car.start(1);
  for (let i = 0; i < fps * 30 && car.root.visible; i++) {
    g.player.pos.set(0, 0, Math.max(-12, Math.min(12, (10.8-i/fps)*3)));
    car.update(1 / fps);
    assert.ok(Math.hypot(car.pos.x, car.pos.z-g.player.pos.z)>2.4);
  }
  assert.ok(car.pos.x>109 && !car.returning);
  g.player.pos.z = 60;
  traffic.next = 0;
  send(g);
  assert.ok(Math.abs(run(g, fps, () => {
    traffic.update(1 / fps);
    assert.ok(!car.root.visible);
  }) - OPEN_TIME[AVENUE]) < .15);
}

for (const fps of [30, 60]) {
  const g = makeSite(BIRCH);
  const traffic = g.traffic = new Traffic(g), car = traffic.car;
  g.settings.quality = 'medium';
  g.jobs.plots[0].state = 'done';
  g.crane.place(26, -4.5, Math.PI / 2);
  g.crane.mode = 'work';
  g.crane.outrig = g.crane.outrigTarget = 1;
  g.crane.luff = .9;
  g.crane.update(0);
  traffic.next = 0;
  traffic.update(1 / fps);
  assert.ok(car.root.visible && traffic.next >= 40 && traffic.next <= 70);
  send(g);
  const elapsed = run(g, fps, () => {
    traffic.update(1 / fps);
    if (!car.root.visible) return;
    const body = car.outline()[0];
    for (const v of [g.crane, g.delivery]) for (const b of v.outline()) assert.ok(!boxesTouch(body,b));
  });
  assert.ok(Math.abs(elapsed - OPEN_TIME[BIRCH]) < .15);
  g.camera = { position: new Vector3(-32, 2, -15) };
  traffic.park(new Vector3(-32, 0, -4));
  assert.ok(!traffic.parked[0].root.visible);
  // The sightline clears the roof at the centre but passes through the rear window.
  g.camera.position.set(-32, 7.5, -14);
  traffic.park(new Vector3(-32, 0, -6.5));
  assert.ok(!traffic.parked[0].root.visible, 'steep chase view');
  traffic.park(new Vector3(-32, 5, -6.5));
  assert.ok(traffic.parked[0].root.visible, 'clear above the roof');
  for (const plot of g.jobs.plots) plot.state = 'locked';
  traffic.park(g.player.pos);
  assert.ok(traffic.parked.every(p => !p.root.visible));
}
