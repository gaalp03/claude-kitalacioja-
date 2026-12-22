// The ground crew at a handover: cheering at the finished house until the result card closes, then
// at the next plot at once. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Crew } from '../src/game/workers.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { World } from '../src/world/world.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };
const DT = 1 / 60;

function makeGame() {
  const world = new World();
  world.terrain = new Terrain();
  world.terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  world.terrainMaterial = { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } };
  world.buildPlotDecor();
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world, vehicles: [], active: null, settings: { quality: 'high' }, paused: false,
    camera: { position: { x: 0, y: 8, z: 0 } }, audio: { play() {} }, rig: { shake: 0 }, hint() {},
    sdk: { happytime() {} }, hud: { banner() {}, toast() {}, coinBurst() {} },
    // the real card pauses the game until it is closed
    menus: { open: null, openResult() { this.open = 'result'; g.paused = true; } },
  });
  g.dirt = { receivers: new Set(), dustCount: 0, impact() {}, goldSparks() {}, puff() {}, burst() {} };
  g.jobs = new Jobs(g);
  g.crew = new Crew(g);
  g.closeCard = () => { g.menus.open = null; g.paused = false; };
  return g;
}
// the order of Game.frame()
function frame(g) {
  g.updateHandover(DT);
  if (g.paused) return;
  g.crew.update(DT);
  g.jobs.update(DT);
}
const run = (g, s) => { for (let i = 0; i < Math.round(s / DT); i++) frame(g); };
const armsUp = (w) => w.armL.rotation.z > 2 && w.armR.rotation.z < -2;
const pose = (g) => JSON.stringify(g.crew.workers.map((w) => [w.group.position.toArray(), w.group.rotation.y, w.armL.rotation.z, w.armR.rotation.x, w.phase]));
const off = (w) => Math.hypot(w.pos.x - w.home.x, w.pos.z - w.home.z);
const finish = (g, p, each) => {
  g.jobs.fastForward(p, { ph: p.phases.length - 1, el: p.phases.flatMap((x) => x.elements).map(() => 1) }, false);
  for (let i = 0; p.state !== 'done'; i++) { assert.ok(i < 600, `${p.id} never handed over: ${p.state} ${p.remaining()}`); each?.(); frame(g); }
};

{
  const g = makeGame(), { crew, jobs } = g;
  jobs.start();
  run(g, 1);
  for (const p of [...jobs.plots]) {
    const next = jobs.plots[p.index + 1];
    // C: the banksman is still inside the house when the last load is set
    finish(g, p, p.id === 'C' ? () => crew.workers[2].pos.set(p.def.x, 0, p.def.z) : undefined);
    assert.equal(jobs.plot ?? undefined, next);
    frame(g);
    run(g, 0.7);
    for (let i = 0; !g.menus.open; i++) {
      assert.ok(i < 300, 'the card opens');
      for (const w of crew.workers) {
        const label = `${p.id} ${w.kind}`, { x, z } = w.pos;
        assert.ok(w.group.visible && w.state === 'cheer' && armsUp(w), label + ' cheers');
        assert.ok(p.inLot(x, z, 3) && !p.inPit(x, z), label + ' stands outside the finished house');
        const turn = Math.atan2(p.def.x - x, p.def.z - z) - w.heading;
        assert.ok(Math.cos(turn) > 0.9, label + ' faces the house');
        assert.ok(w.speed < 0.1 && w.body.rotation.x === 0, label);
      }
      // the pause menu in the middle of it
      if (i === 20) {
        const before = pose(g);
        g.paused = true;
        run(g, 1);
        assert.equal(pose(g), before, 'a pause freezes the cheer');
        g.paused = false;
        frame(g);
        assert.notEqual(pose(g), before);
      }
      frame(g);
    }
    const before = pose(g);
    run(g, 2);
    assert.equal(pose(g), before, 'nobody moves behind the card');
    g.closeCard();
    if (!next) {
      run(g, 1);
      assert.ok(crew.workers.every((w) => !w.group.visible), 'the valley is complete: the crew goes home');
      break;
    }
    run(g, 3);
    for (const w of crew.workers) {
      const label = `${next.id} ${w.kind}`, { x, z } = w.pos;
      assert.ok(w.group.visible && next.inLot(x, z, 4) && off(w) < 1, `${label} is there, ${off(w).toFixed(1)} m off`);
      assert.ok(w.speed < 0.1 && w.state === 'idle' && !armsUp(w), `${label} does not walk on the spot`);
    }
  }
}

// ---------- a reload during the cheer ----------
{
  const g = makeGame();
  g.jobs.start();
  finish(g, g.jobs.plots[0]);
  run(g, 0.5);
  assert.ok(g.crew.party);
  const again = makeGame();
  again.jobs.restore(JSON.parse(JSON.stringify(g.jobs.serialize())));
  frame(again);
  for (const w of again.crew.workers) assert.ok(again.jobs.plots[1].inLot(w.pos.x, w.pos.z, 4) && off(w) < 1 && w.state === 'idle');
}

// ---------- machines ----------
for (const party of [false, true]) {
  const g = makeGame(), { crew } = g;
  g.jobs.start();
  if (party) finish(g, g.jobs.plots[0]);
  run(g, 0.5);
  assert.equal(crew.party, party);
  const w = crew.workers[1], truck = { pos: { x: w.pos.x + 3, z: w.pos.z - 1 }, boundR: 4 };
  const gap = () => Math.hypot(w.pos.x - truck.pos.x, w.pos.z - truck.pos.z), before = gap();
  g.vehicles = [truck];
  frame(g);
  assert.equal(w.state, 'dodge');
  run(g, 1);
  assert.ok(gap() > before + 1, 'steps aside');
  if (party) assert.ok(crew.workers.some((o) => o.state === 'cheer'), 'the others go on cheering');
}

// ---------- the banksman ----------
{
  const g = makeGame(), { crew } = g, banksman = crew.workers[2], [p] = g.jobs.plots;
  g.jobs.start();
  g.jobs.fastForward(p, { ph: 0, el: [] }, false);
  g.jobs.credit = g.jobs.pay = () => {};
  const [first, second] = p.activeElements();
  g.crane = { pos: { x: p.def.x + 12, z: p.def.z + 12 }, hook: { x: p.def.x, z: p.def.z }, mode: 'work', load: first };
  run(g, 20);
  assert.equal(banksman.state, 'signal');
  assert.ok(banksman.armL.rotation.z > 2, 'the arm goes up beside the head, not through it');
  const set = (el, perfect) => {
    p.checkSlot = () => ({ ok: true, perfect });
    el.plot = p; // as when it was hooked
    g.crane.load = null;
    g.jobs.onRelease(el);
    g.crane.load = second;
  };
  set(first, true);
  let pumped = 0, high = 0;
  for (let i = 0; i < 180; i++) {
    frame(g);
    if (banksman.state !== 'pump') continue;
    pumped += DT;
    high = Math.min(high, banksman.armR.rotation.x);
    assert.ok(crew.workers.slice(0, 2).every((w) => w.state === 'idle'));
  }
  assert.ok(pumped > 0.9 && pumped < 1.3 && high < -2, `about a second: ${pumped.toFixed(2)}`);
  assert.equal(banksman.state, 'signal', 'and back to signalling');
  set(second, false);
  frame(g);
  assert.notEqual(banksman.state, 'pump', 'only for a perfect fit');
}
