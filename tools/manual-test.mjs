// The Auto / Manual switch of the excavator: Manual never moves the arm by itself, Auto still runs a
// whole cycle. Real soil and machines on flat ground, no renderer. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { El } from './mini-dom.mjs';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { DirtSystem } from '../src/game/dirt.js';
import { Tutorial } from '../src/game/tutorial.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { SPAWNS } from '../src/world/layout.js';
import { ControlsPanel } from '../src/ui/controls.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };
const DT = 1 / 60;

function makeSite(settings = {}) {
  const T = new Terrain();
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const hints = [], saved = [], hit = new Set(), held = new Set();
  const input = {
    move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 }, lastDevice: 'keyboard', hit, held, keys: new Set(),
    axis(n) { return this[n]; }, down: (n) => held.has(n), consume: (n) => hit.delete(n), fingerOn: () => false, keyLabel: (c) => c.slice(-1),
  };
  const nop = () => {};
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), vehicles: [], active: null, time: 0, preferredQuality: 'low',
    world: {
      terrain: T, colliders: [], collide: () => false,
      terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } },
    },
    settings: { quality: 'low', scheme: 'assist', hints: true, ...settings }, rig: { shake: 0, snap: nop, setOrbitBehind: nop }, audio: { play: nop },
    save: { mark: nop, saveSettings: (s) => saved.push(s) }, crane: { controlScheme: settings.scheme === 'pro' ? 'pro' : 'simple' },
    player: { setPosition: nop, setVisible: nop }, delivery: { update: nop }, crew: { update: nop }, input, hints, saved,
    hud: { toast: nop, floatText: nop, banner: nop, floatMoney: nop, coinBurst: nop, tickObjective: nop, refreshMeta: nop, fade: nop, hint: (text) => hints.push(text) },
  });
  g.dirt = new DirtSystem(g);
  g.excavator = new Excavator(g);
  g.truck = new DumpTruck(g);
  g.vehicles.push(g.excavator, g.truck);
  for (const v of g.vehicles) v.place(SPAWNS[v.type].x, SPAWNS[v.type].z, SPAWNS[v.type].yaw);
  g.jobs = new Jobs(g);
  g.jobs.start();
  g.excavator.controlScheme = g.settings.scheme;
  g.enterVehicle(g.excavator);
  g.excavator.setMode('dig');
  g.run = (s) => { for (let i = 0; i < s * 60; i++) { g.step(DT); g.jobs.update(DT); } };
  g.until = (done, max, what) => { for (let i = 0; i < max * 60; i++) { if (done()) return; g.run(DT); } assert.fail(what); };
  g.toggle = () => { hit.add('autodig'); g.run(DT); };
  g.run(0.2);
  return g;
}
const pose = (ex) => [ex.swing, ex.boomElev, ex.stickAng, ex.bucketAng];
const still = (ex, from, what) => pose(ex).forEach((v, i) => assert.ok(Math.abs(v - from[i]) < 0.02, `${what}: joint ${i} moved ${(v - from[i]).toFixed(3)}`));

// ---------- Auto, Manual in the middle of a cycle, and Auto again ----------
{
  const g = makeSite(), I = g.input, ex = g.excavator, p = g.jobs.plot;
  I.hit.add('action');
  g.run(0.5);
  assert.ok(ex.assist.active, 'Auto scoops on one press');
  g.toggle();
  assert.equal(ex.controlScheme, 'simple');
  assert.ok(ex.manual && !ex.assist.active, 'Manual stops the running cycle');
  assert.equal(g.saved.at(-1).scheme, 'simple', 'and is remembered');
  g.run(1); // the arm comes to rest
  const at = pose(ex), dug = p.dug;
  I.held.add('action');
  for (let i = 0; i < 10; i++) { I.hit.add('action'); I.hit.add('tap'); g.run(0.5); }
  I.held.clear();
  ex.assist.start(true); // the training's demo and the move to the next stand call this
  assert.equal(ex.assist.state, 'idle');
  g.run(1);
  still(ex, at, 'button, clicks and demo in Manual');
  assert.equal(p.dug, dug);
  assert.ok(g.hints.some((h) => /by hand/.test(h)), 'the button says why it does nothing');

  // a bucket by hand, with the keys of the legend: no moment in which the machine takes over
  const until = (done, max, what) => g.until(() => { assert.ok(!ex.assist.active, 'still by hand'); return done(); }, max, what);
  const start = pose(ex);
  I.move.x = 1;
  g.run(0.5);
  assert.ok(Math.abs(ex.swing - start[0]) > 0.05, 'A / D swing');
  I.move.x = -1;
  g.run(0.5);
  I.move.x = 0;
  const reach = ex.fk().r;
  I.tool.y = 1;
  g.run(0.6);
  I.tool.y = 0;
  assert.ok(ex.fk().r > reach + 0.2, '↑ puts the stick out');
  I.move.y = -1;
  until(() => p.dug > dug + 0.02 || ex.fill > 0.02, 8, 'S lowers the bucket into the soil');
  I.move.y = 0;
  I.tool.x = -1;
  I.tool.y = -1;
  until(() => ex.fill > 0.15, 6, '↓ and ← fill the bucket');
  I.tool.x = I.tool.y = 0;
  I.move.y = 1;
  until(() => ex.fk().y > 0.5, 8, 'W lifts');
  I.move.y = 0;
  I.tool.x = 1;
  until(() => ex.fill < 0.01, 8, '→ empties it');
  I.tool.x = 0;

  g.toggle();
  assert.equal(ex.controlScheme, 'assist');
  assert.equal(g.saved.at(-1).scheme, 'assist');
  g.run(0.5);
  assert.ok(!ex.assist.active, 'Auto waits for the button');
  const load = g.truck.load(), seen = new Set();
  I.hit.add('action');
  g.until(() => { seen.add(ex.assist.state); return seen.size > 2 && !ex.assist.active; }, 30, 'the cycle ends');
  assert.deepEqual([...seen].filter((s) => s !== 'idle'), ['aim', 'cut', 'scoop', 'lift', 'swing', 'dump', 'rest']);
  assert.ok(g.truck.load() > load + 0.3, 'the soil is in the truck');

  ex.setMode('drive');
  g.toggle();
  assert.equal(ex.controlScheme, 'assist', 'nothing to switch while driving');
}

// ---------- the player's own manual controls come back, the crane keeps its own ----------
{
  const g = makeSite({ scheme: 'pro', byHand: 'pro' }), ex = g.excavator, I = g.input;
  I.move.y = 1; // the joints leave the easy controls' old target behind
  I.tool.y = 1;
  g.run(1.2);
  I.move.y = I.tool.y = 0;
  g.run(1);
  const at = pose(ex);
  g.toggle();
  assert.equal(ex.controlScheme, 'assist');
  g.run(1);
  still(ex, at, 'Pro to Auto');
  assert.equal(g.crane.controlScheme, 'pro');
  g.toggle();
  assert.equal(ex.controlScheme, 'pro', 'Manual is Pro again');
  g.setSetting('scheme', 'assist'); // the settings menu sets both machines
  assert.equal(g.crane.controlScheme, 'simple');
  g.toggle();
  assert.equal(ex.controlScheme, 'simple');
}

// ---------- the training teaches the way of digging that is switched on ----------
{
  const cards = (...ids) => Object.assign(Object.create(Tutorial.prototype), { done: new Set(ids), seen: new Set(ids) });
  const byHand = ['lower', 'scoop', 'swing', 'dump', 'fill'];
  let tut = cards('auto-is-next', ...byHand);
  tut.digSchemeChanged(false);
  assert.deepEqual([...tut.done], ['auto-is-next'], 'Manual before the first bucket: every movement');
  assert.deepEqual([...tut.seen], ['auto-is-next'], 'and each counts again');
  tut = cards('auto', ...byHand);
  tut.digSchemeChanged(false);
  assert.deepEqual([...tut.done], ['auto', 'lower', 'scoop', 'swing', 'dump'], 'after it: only the truck load');
  tut = cards('auto', 'fillauto', ...byHand);
  tut.digSchemeChanged(false);
  assert.equal(tut.done.size, 7, 'with a full truck: nothing again');
  tut = cards('auto', 'fillauto', 'lower');
  tut.digSchemeChanged(true);
  assert.deepEqual([...tut.done], ['lower'], 'and back to the one-button cards');
}

// ---------- the legend ----------
{
  const g = makeSite({ ctlSeen: { excavator: 1 } }), el = new El('div'), panel = new ControlsPanel(g, el);
  const labels = () => el.querySelectorAll('.lg-r').length;
  panel.update();
  assert.equal(labels(), 0, 'Auto needs none');
  for (const [device, touch] of [['keyboard', false], ['gamepad', false], ['touch', true], ['keyboard', true], ['gamepad', true], ['touch', false]]) {
    g.input.lastDevice = device;
    g.touch = touch;
    g.excavator.setScheme('simple');
    panel.update();
    assert.equal(labels(), 5, `swing, boom, stick, scoop and dump on ${device}, however often it was used`);
    assert.ok(el.classList.contains('legend'));
    const caps = el.querySelectorAll('.kc').length, sticks = el.querySelectorAll('.pst').length, by = `${device}, touch controls ${touch}`;
    assert.equal(caps > 0, device === 'keyboard' || (device === 'touch' && !touch), by);
    assert.equal(sticks > 0, device === 'gamepad', by);
    assert.equal(el.querySelectorAll('.lg-a').length, caps ? 0 : 5, by + ': arrows for sticks');
    g.excavator.setScheme('assist');
    panel.update();
    assert.ok(!el.classList.contains('legend') && !labels(), 'gone in Auto');
  }
  g.excavator.setScheme('pro');
  g.settings.hints = false;
  panel.update();
  assert.equal(labels(), 0, 'key hints switched off');
}
