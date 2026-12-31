// The next load sets off while the crane still sets the last parts, waits short of the plot and comes
// in as soon as they stand; for a quick player it sets off sooner and pulls up while the last part hangs on the
// hook. Run from tools/test-unit.mjs (plain Node, no renderer). `--pace` runs only the part about the pace.
import assert from 'node:assert/strict';
import { Scene, Vector3, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { DeliveryTruck } from '../src/game/delivery.js';
import { Pace } from '../src/game/pace.js';
import { DirtSystem } from '../src/game/dirt.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Crane } from '../src/vehicles/crane.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { PLOTS, streetPlots } from '../src/world/layout.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const terrain = new Terrain();
terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.BASE; });
const world = {
  terrain, colliders: [], collide: () => false,
  terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } },
};
const yard = { scene: new Scene(), world, settings: { quality: 'low' }, vehicles: [], rig: { shake: 0 } };
yard.dirt = new DirtSystem(yard);
const FLEET = [DumpTruck, Crane].map((Type) => new Type(yard)); // slow to build: every site uses the same two

// `save` restores a site, otherwise plot `index` starts with its first parts on the ground.
function makeSite(index, save, street = 0) {
  world.colliders.length = 0;
  world.street = street;
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world, vehicles: [], active: null, switching: null, settings: { quality: 'low' }, dirt: yard.dirt,
    horns: 0, drops: 0, hints: [], banners: [], teased: 0, sent: 0, arrivals: [],
    rig: { shake: 0, snap() {} }, save: { mark() {} },
    player: { pos: new Vector3(0, 0, 80), radius: 0.38, heading: 0, setPosition() {}, setVisible() {} },
  });
  g.audio = { play(name) { if (name === 'horn') g.horns++; if (name === 'panelDown') g.drops++; } };
  g.hud = { hint: (text) => g.hints.push(text), toast() {}, banner: (title) => g.banners.push(title), floatMoney() {}, coinBurst() {} };
  g.meta = { teaseTomorrow() { g.teased++; }, onHouseBuilt() {} };
  g.onPlotComplete = () => {};
  FLEET.forEach((v, i) => {
    v.game = g;
    g.vehicles.push(g[v.type] = v);
    v.occupied = false;
    if (v.type === 'crane') v.load = null;
    v.resetTools();
    v.place(-80 + i * 20, 80, 0);
  });
  const d = g.delivery = new DeliveryTruck(g), dispatch = d.dispatch;
  d.dispatch = function (...args) { g.sent++; dispatch.apply(this, args); };
  g.jobs = new Jobs(g);
  g.jobs.stats.gravelTold = 1; // its hint is not what is counted here
  if (save) g.jobs.restore(JSON.parse(JSON.stringify(save)));
  else {
    g.jobs.current = index;
    g.jobs.fastForward(g.jobs.plot, { ph: 0, el: [] }, false);
  }
  const p = g.jobs.plot, start = p.startElements;
  p.startElements = function (i) { g.arrivals.push(i); start.call(this, i); };
  return g;
}
const building = (p) => p.state === p.phases[p.phaseIndex]?.id;
function tick(g, fps) {
  const d = g.delivery, bar = d.progress(), state = d.state;
  d.update(1 / fps);
  g.jobs.update(1 / fps);
  if (state === d.state && d.state !== 'idle') assert.ok(d.progress() >= bar - 1e-9, 'the bar goes back');
}
function pass(g, fps, seconds) { for (let i = 0; i < seconds * fps; i++) tick(g, fps); }
function until(g, fps, done, limit = 90) {
  let n = 0;
  for (; !done(); n++) {
    assert.ok(n < fps * limit, `stuck: ${g.delivery.state} at ${g.delivery.pos.x.toFixed(1)}, ${g.delivery.pos.z.toFixed(1)}`);
    tick(g, fps);
  }
  return n / fps;
}
const waiting = (d) => d.early && d.speed === 0 && d.holdAt - d.routeDistance() < 1;
// Set parts until `left` of the phase remain.
function setUntil(p, left) {
  for (const el of p.activeElements()) if (el.state !== 'placed' && p.remaining() > left) p.place(el, true);
}
const lug = (el) => {
  const c = Math.cos(el.yaw), s = Math.sin(el.yaw), l = el.built.lift;
  return new Vector3(el.pos.x + l.x * c + l.z * s, el.pos.y + l.y + 0.5, el.pos.z - l.x * s + l.z * c);
};
const lugOnTruck = (el) => {
  el.obj.updateWorldMatrix(true, false);
  const l = el.built.lift;
  return new Vector3(l.x, l.y, l.z).applyMatrix4(el.obj.matrixWorld);
};

// Builds a whole plot; the last two parts of every phase take `pace` seconds. Returns the waits.
function build(index, fps, pace, ahead = true) {
  const g = makeSite(index), p = g.jobs.plot, waits = [];
  if (!ahead) g.jobs.sendAhead = () => {}; // as it was: the flatbed only starts after the last part
  while (true) {
    setUntil(p, 2);
    pass(g, fps, pace);
    setUntil(p, 0);
    if (p.phaseIndex + 1 === p.phases.length) break;
    waits.push(until(g, fps, () => building(p) && p.remaining() > 0));
  }
  assert.deepEqual(g.arrivals, p.phases.map((_, i) => i).slice(1), 'every phase is delivered once');
  assert.equal(g.sent, p.phases.length - 1, 'one drive per phase');
  until(g, fps, () => g.delivery.state === 'idle');
  assert.equal(g.drops, p.phases.length - 1);
  assert.equal(g.horns, 0);
  return waits;
}

// ---------- the player's pace ----------
// Sets every part of a plot in `pace` seconds each, half of them with the part on the hook. `old`: the flatbed
// as it was, two parts before the end and with no way past its place down the road.
function play(index, fps, pace, { street = 0, old = false, hook = 0.5 } = {}) {
  const g = makeSite(index, null, street), J = g.jobs, p = J.plot, d = g.delivery, waits = [], sentAt = [];
  g.active = g.crane;
  g.crane.mode = 'work';
  if (old) J.planDelivery = (plot, left) => { if (!plot.shipment && d.state === 'idle' && left <= 2) J.sendAhead(plot, plot.phaseIndex + 1); };
  const send = J.sendAhead;
  J.sendAhead = (...args) => { sentAt.push(p.remaining()); send.apply(J, args); };
  while (true) {
    const timber = p.laydown;
    for (const el of p.activeElements()) {
      const lying = (seconds) => { for (let i = 0; i < Math.round(seconds * fps); i++) {
        tick(g, fps);
        assert.equal(p.laydown, timber, 'the timber stays under the last part');
        if (d.pack && p.state !== 'delivery') assert.ok(!d.pack.some((item) => item.start), 'nothing is unloaded before the last part stands');
        if (d.early && d.state === 'unloading') assert.equal(p.remaining(), 1);
      } };
      lying(pace * hook);
      el.state = 'hooked';
      lying(pace * (1 - hook));
      p.place(el, true);
    }
    if (p.phaseIndex + 1 === p.phases.length) break;
    waits.push(until(g, fps, () => building(p) && p.remaining() > 0));
  }
  const n = p.phases.length - 1;
  assert.deepEqual(g.arrivals, p.phases.map((_, i) => i).slice(1), 'every phase is delivered once');
  assert.equal(g.sent, n, 'one drive per phase');
  assert.equal(g.hints.length, sentAt.length, 'each announced once');
  assert.equal(g.banners.length, n + (n - sentAt.length), 'and its arrival');
  assert.deepEqual([g.horns, g.drops], [0, n]);
  until(g, fps, () => d.state === 'idle' && (d.tail?.state ?? 'idle') === 'idle');
  assert.ok(!d.root.visible && !d.tail?.root.visible, 'both flatbeds are gone');
  return { waits, sentAt };
}
const secs = (list) => list.map((w) => w.toFixed(1)).join(' ');
for (const street of [0, 1, 2]) for (let index = street === 2 ? 4 : 0; index < 6; index++) { // (A to D of the third street are those of the first)
  const { id, design } = streetPlots(street)[index], fps = street ? 30 : 60;
  for (const pace of [6, 10, 20]) {
    const before = play(index, fps, pace, { street, old: true }), after = play(index, fps, pace, { street });
    const name = `street ${street + 1}, plot ${id} (${design}), ${pace} s per part`;
    console.log(`${name}: waited ${secs(before.waits)} s, now ${secs(after.waits)} s, sent at ${after.sentAt} left`);
    after.waits.forEach((w, i) => {
      if (pace === 6) assert.ok(w < before.waits[i] - 3, name);
      if (pace === 10) assert.ok(w <= 1 + 1e-9, `${name}: ${w.toFixed(2)} s`);
      if (pace === 20) assert.ok(w <= before.waits[i], name);
    });
    for (const n of after.sentAt) assert.ok(n >= 2 && n <= 4, name);
    if (pace === 20) assert.deepEqual(after.sentAt, before.sentAt, name);
  }
}
{
  // the time a trip takes is known well enough
  for (const street of [0, 2]) streetPlots(street).forEach((def, index) => {
    const g = makeSite(index, null, street), p = g.jobs.plot, guess = g.delivery.tripTime(p);
    g.jobs.sendAhead = () => {};
    setUntil(p, 0);
    const took = until(g, 60, () => building(p) && p.remaining() > 0);
    assert.ok(Math.abs(took - guess) < 1, `${def.id}: ${took.toFixed(1)} s, expected ${guess.toFixed(1)} s`);
  });

  // only work with the crane counts, one long break is no new pace, and a new phase starts afresh
  const pace = new Pace(), phase = {}, work = (s, left, busy = true, ph = phase) => { for (let i = 0; i < s * 10; i++) pace.update(0.1, ph, left, busy); };
  assert.equal(pace.due(), Infinity, 'nothing known');
  work(30, 6, false);
  work(10, 6);
  assert.equal(pace.due(), Infinity);
  work(4, 5);
  assert.ok(Math.abs(pace.perPart - 10) < 0.2 && Math.abs(pace.due() - 46) < 0.5, String(pace.due()));
  work(60, 5);
  assert.ok(Math.abs(pace.due() - 40) < 0.5, 'a part that takes long is about to stand, not overdue');
  work(0.1, 4);
  assert.ok(Math.abs(pace.perPart - 25) < 0.5, 'a long one counts 40 s at most');
  for (const left of [3, 2, 1, 0]) work(8, left);
  work(5, 6, true, {});
  assert.ok(pace.perPart < 17 && pace.times.length === 4 && Math.abs(pace.clock - 5) < 0.01);
}
for (const fps of [30, 60]) {
  // reloads with a quick player: on the way, waiting, pulling up and with the straps off
  for (const [when, reached] of [
    ['on the way', (d) => d.early && !d.called && d.speed > 3],
    ['waiting', (d) => waiting(d) && !d.called],
    ['pulling up', (d) => d.called && d.speed > 3],
    ['at the driveway', (d) => d.called && d.state === 'unloading' && d.waitT >= 0.24],
  ]) for (const index of [0, 5]) {
    let g = makeSite(index), p = g.jobs.plot, d = g.delivery;
    const name = `${when}, plot ${p.id}, ${fps} FPS`;
    g.active = g.crane;
    g.crane.mode = 'work';
    setUntil(p, 2);
    tick(g, fps);
    if (when !== 'on the way') until(g, fps, () => waiting(d));
    if (when === 'pulling up' || when === 'at the driveway') {
      setUntil(p, 1);
      p.activeElements().find((el) => el.state !== 'placed').state = 'hooked';
    }
    until(g, fps, () => reached(d));
    const save = g.jobs.serialize(), left = p.remaining(), sent = JSON.stringify(d.serialize());
    g = makeSite(index, save);
    p = g.jobs.plot;
    d = g.delivery;
    assert.equal(JSON.stringify(d.serialize()), sent, name);
    pass(g, fps, 25);
    assert.deepEqual([g.sent, p.remaining(), g.arrivals], [0, left, []], name + ': still waits for the last part');
    assert.ok(d.early && d.speed === 0 && (d.called ? d.state === 'unloading' && !d.pack[0].start : waiting(d)), name);
    setUntil(p, 0);
    const wait = until(g, fps, () => building(p) && p.remaining() > 0);
    assert.ok(wait <= (d.called || when === 'at the driveway' || when === 'pulling up' ? 1 + 1 / fps : 7), `${name}: ${wait.toFixed(2)} s`);
    assert.deepEqual([g.sent, g.arrivals, g.drops, g.horns], [0, [1], 1, 0], name);
  }

  // someone in front of a flatbed that pulls up: no horn while the last part hangs, one as soon as it stands
  const g = makeSite(3), p = g.jobs.plot, d = g.delivery;
  g.active = g.crane;
  g.crane.mode = 'work';
  setUntil(p, 2);
  until(g, fps, () => waiting(d));
  g.truck.place(-18, 1.9, Math.PI / 2);
  setUntil(p, 1);
  p.activeElements().find((el) => el.state !== 'placed').state = 'hooked';
  pass(g, fps, 20);
  assert.ok(d.called && d.state === 'driving' && d.speed === 0);
  assert.deepEqual([g.horns, g.hints.length], [0, 1]);
  setUntil(p, 0);
  until(g, fps, () => building(p) && p.remaining() > 0);
  assert.deepEqual([g.horns, g.hints.length, g.arrivals], [1, 2, [1]]);
}
if (process.argv.includes('--pace')) process.exit(0);

// ---------- how long the crane stands still, on every plot ----------
for (const fps of [30, 60]) PLOTS.forEach((def, index) => {
  const today = build(index, fps, 0, false);
  assert.ok(Math.min(...today) > 10, `${def.id}: ${today}`);
  for (const pace of [0, 3, 9, 50]) {
    const waits = build(index, fps, pace);
    if (process.env.AHEAD_TIMES) console.log(def.id, fps, pace, waits.map((w) => w.toFixed(1)).join(' '), '| before', today.map((w) => w.toFixed(1)).join(' '));
    waits.forEach((w, i) => {
      assert.ok(w <= today[i] + 1.01 / fps, `${def.id}, ${pace} s, ${fps} FPS: ${w.toFixed(2)} s, was ${today[i].toFixed(2)} s`);
      if (pace === 50) assert.ok(w <= 7, `${def.id}, ${fps} FPS: ${w.toFixed(2)} s from the waiting flatbed`);
    });
  }
});

// ---------- the load down the road ----------
for (const index of [1, 3, 5]) {
  const fps = 60, g = makeSite(index), p = g.jobs.plot, d = g.delivery, old = p.laydown, { access } = p.def;
  setUntil(p, 3);
  pass(g, fps, 1);
  assert.equal(d.state, 'idle', 'three left: not yet');
  setUntil(p, 2);
  tick(g, fps);
  assert.ok(d.early && d.state === 'driving');
  assert.equal(g.hints.length, 1, 'one line when it sets off');
  assert.deepEqual(g.banners, []);
  until(g, fps, () => waiting(d));
  const at = d.pos.clone();
  pass(g, fps, 40);
  assert.ok(d.pos.distanceTo(at) < 0.05, 'stands still');
  const short = index === 5 ? d.pos.z - access.z : access.x - d.pos.x;
  assert.ok(short > 17 && short < 21, `${short.toFixed(1)} m short of the driveway`);
  assert.ok(Math.abs(index === 5 ? d.pos.x + 51.6 : d.pos.z - 1.9) < 0.6, `in its lane: ${d.pos.x.toFixed(2)}, ${d.pos.z.toFixed(2)}`);
  assert.ok(d.straps.every(({ reel, top }) => reel.visible && top.scale.x === 1), 'strapped down');
  assert.equal(p.laydown, old, 'the last parts keep their timber');
  assert.ok(old.parent === p.group);

  // the crane finds its own last parts, never the ones on the truck
  const last = p.activeElements().filter((el) => el.state !== 'placed');
  assert.ok(last.includes(g.jobs.pickupCandidate(lug(last[1]))));
  assert.equal(d.pack.length, p.phases[1].elements.length);
  for (const { el } of d.pack) {
    assert.ok(!p.elements.includes(el));
    const hook = lugOnTruck(el);
    for (const up of [0, 0.5, 1.5]) assert.equal(g.jobs.pickupCandidate(new Vector3(hook.x, hook.y + up, hook.z)), null);
  }
  // a load put back by a rescue lies on its timber again
  const home = last[0].pos.clone();
  g.crane.load = last[0];
  last[0].plot = p;
  last[0].state = 'hooked';
  last[0].pos.y += 5;
  g.crane.resetTools();
  assert.ok(last[0].pos.equals(home) && p.laydown === old);

  setUntil(p, 0);
  tick(g, fps);
  assert.equal(p.state, 'delivery');
  assert.ok(!d.early && p.laydown !== old && !old.parent, 'the new timber lies ready');
  assert.ok(g.jobs.objectives().items[0].progress > 0.5, 'the bar starts where the flatbed is');
  assert.deepEqual(g.banners, [], 'no second announcement');
  until(g, fps, () => building(p));
  assert.deepEqual(g.banners, ['Delivery!']);
  assert.equal(g.hints.length, 1);
  for (const el of p.activeElements()) {
    assert.ok(el.obj.position.equals(el.pos) && el.pos.y > 0.1);
    assert.ok(g.jobs.pickupCandidate(lug(el)));
  }
}

// ---------- saves ----------
for (const fps of [30, 60]) for (const index of [3, 5]) for (const [when, reached] of [
  ['on the way', (g) => g.delivery.early && g.delivery.target === (index === 5 ? 2 : 1) && g.delivery.pos.x > -70],
  ['waiting', (g) => waiting(g.delivery)],
  ['called in', (g) => !g.delivery.early && g.delivery.speed > 3],
  ['unloading', (g) => g.delivery.waitT > 0.6],
]) {
  let g = makeSite(index);
  const name = `${when}, plot ${PLOTS[index].id}, ${fps} FPS`;
  setUntil(g.jobs.plot, 2);
  tick(g, fps);
  if (when === 'called in' || when === 'unloading') {
    until(g, fps, () => waiting(g.delivery));
    setUntil(g.jobs.plot, 0);
    tick(g, fps);
  }
  until(g, fps, () => reached(g));
  const save = g.jobs.serialize(), before = g.delivery, bar = g.jobs.objectives().items[0].progress, left = g.jobs.plot.remaining();
  g = makeSite(index, save);
  const d = g.delivery, p = g.jobs.plot;
  assert.equal(g.jobs.plot.remaining(), left);
  assert.equal(g.jobs.objectives().items[0].progress, bar, name);
  assert.deepEqual([d.state, d.early, d.pos.x, d.pos.z, d.speed], [before.state, before.early, before.pos.x, before.pos.z, before.speed], name);
  assert.equal(JSON.stringify(d.serialize()), JSON.stringify(before.serialize()), name);
  assert.equal(d.pack.length, p.phases[1].elements.length, 'one load');
  if (d.early) {
    until(g, fps, () => waiting(d));
    pass(g, fps, 2);
  }
  setUntil(p, 0);
  if (d.early) assert.ok(until(g, fps, () => building(p) && p.remaining() > 0) <= 7, name);
  else until(g, fps, () => building(p));
  assert.deepEqual([g.sent, g.arrivals, g.drops, g.hints.length], [0, [1], 1, 0], name);
  assert.deepEqual(g.banners, ['Delivery!']);
}
{
  // a save from before: two parts left and no flatbed on the road, or a full drive under way
  let g = makeSite(3);
  setUntil(g.jobs.plot, 2);
  const save = g.jobs.serialize();
  assert.equal(save.delivery, undefined);
  g = makeSite(3, save);
  until(g, 60, () => waiting(g.delivery));
  assert.equal(g.sent, 1);
  setUntil(g.jobs.plot, 0);
  until(g, 60, () => building(g.jobs.plot) && g.jobs.plot.remaining() > 0);
  assert.deepEqual([g.sent, g.arrivals], [1, [1]]);

  g = makeSite(3);
  g.jobs.sendAhead = () => {};
  setUntil(g.jobs.plot, 0);
  pass(g, 60, 3);
  const old = g.jobs.serialize();
  assert.ok(!('early' in old.delivery) && old.plots[3].st === 'delivery');
  g = makeSite(3, old);
  until(g, 60, () => building(g.jobs.plot));
  assert.deepEqual([g.sent, g.arrivals], [0, [1]]);

  // a damaged one starts at the gate again, still with a single load
  for (const bad of [{ x: null }, { state: 'unloading', waitT: 0.5 }, { target: 9 }]) {
    g = makeSite(3, { ...save, delivery: { ...old.delivery, early: true, ...bad } });
    assert.ok(g.delivery.early && g.delivery.pos.x === -104);
    until(g, 60, () => waiting(g.delivery));
    assert.equal(g.sent, 0);
  }
}

// ---------- giving way ----------
for (const fps of [30, 60]) for (const who of ['truck', 'player']) {
  const block = (g, x) => { if (who === 'player') g.player.pos.set(x, 0, 1.9); else g.truck.place(x, 1.9, Math.PI / 2); };
  // right in front of the waiting flatbed: nothing to ask for until it wants to go on
  let g = makeSite(3);
  block(g, -22); // it waits at -30
  setUntil(g.jobs.plot, 2);
  pass(g, fps, 50);
  assert.ok(g.delivery.early && g.delivery.speed === 0 && Math.abs(g.delivery.pos.x + 30) < 5);
  assert.deepEqual([g.horns, g.hints.length], [0, 1], who);
  setUntil(g.jobs.plot, 0);
  let wait = until(g, fps, () => building(g.jobs.plot) && g.jobs.plot.remaining() > 0);
  assert.deepEqual([g.horns, g.hints.length, g.arrivals], [1, 2, [1]], who + ': one horn, one hint');
  assert.ok(wait > 10 && wait < 20, `${who}: ${wait.toFixed(1)} s`);

  // on its way there: as on every drive
  g = makeSite(3);
  block(g, -70);
  setUntil(g.jobs.plot, 2);
  until(g, fps, () => waiting(g.delivery));
  assert.deepEqual([g.horns, g.hints.length], [1, 2], who);
  setUntil(g.jobs.plot, 0);
  wait = until(g, fps, () => building(g.jobs.plot) && g.jobs.plot.remaining() > 0);
  assert.ok(wait <= 7 && g.horns === 1, `${who}: ${wait.toFixed(1)} s`);
}

// ---------- the line about tomorrow ----------
{
  const real = globalThis.setTimeout, calls = [];
  globalThis.setTimeout = (fn, ms) => { calls.push([fn, ms]); return calls.length; };
  try {
    const g = makeSite(3), p = g.jobs.plot;
    setUntil(p, 2);
    until(g, 60, () => waiting(g.delivery));
    assert.equal(calls.length, 0, 'not while there is something to do');
    setUntil(p, 0);
    tick(g, 60);
    assert.equal(calls.length, 1);
    pass(g, 60, calls[0][1] / 1000);
    calls[0][0]();
    assert.equal(g.teased, 1);
    until(g, 60, () => building(p));
    calls[0][0]();
    assert.equal(g.teased, 1, 'not once the crane has work again');
  } finally {
    globalThis.setTimeout = real;
  }
}
