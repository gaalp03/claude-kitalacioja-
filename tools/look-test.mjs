// Every new valley has its own light, sky and house colours: the first keeps the golden hour, the
// next one always differs, a reload finds the same look, and the drawings in the menus use the
// colours of the built houses. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector3, Vector4 } from 'three';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Post } from '../src/core/post.js';
import { SaveSystem } from '../src/core/save.js';
import { LOOKS, lookFor } from '../src/world/looks.js';
import { Sky } from '../src/world/sky.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { mats } from '../src/world/materials.js';
import { houseSketch } from '../src/ui/blueprint.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const M = mats();
const HOUSE = ['plaster', 'plasterWarm', 'plasterGrey', 'roofRed', 'roofGrey', 'roofFlat'];

function boot(store) {
  const terrain = new Terrain();
  terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), renderer: {}, baked: 0,
    world: { terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, clearConfetti() {} },
    audio: { play() {} }, rig: { shake: 0 }, hint() {}, onPlotComplete() {}, tutorial: { serialize: () => ({ d: [] }), restore() {} },
    meta: { serialize: () => null }, upgrades: {}, paint: 'yellow', ownedPaints: ['yellow'], vehicles: [], player: { pos: { x: 0, z: 0 }, setPosition() {} },
    sdk: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) },
  });
  g.sky = new Sky(g.scene);
  g.sky.refreshEnvironment = () => { g.baked++; };
  g.post = new Post({});
  g.jobs = new Jobs(g);
  g.save = new SaveSystem(g);
  const data = g.save.load();
  if (data) assert.deepEqual(g.restore(data), []);
  else g.jobs.start();
  g.applyLook();
  assert.equal(g.baked, 1, 'the environment is baked once, in the final light');
  return g;
}

// what the player sees of a look, read from the lights, uniforms and materials
const seen = ({ sky, post }) => ({
  dir: sky.sunDir.toArray().map((v) => +v.toFixed(6)),
  sky: ['top', 'horizon', 'ground', 'sun'].map((k) => sky.colors[k].getHex()),
  clouds: sky.uniforms.uClouds.value,
  sun: [sky.sun.color.getHex(), sky.sun.intensity],
  hemi: [sky.hemi.color.getHex(), sky.hemi.groundColor.getHex(), sky.hemi.intensity],
  fog: [sky.fog.color.getHex(), sky.fog.near, sky.fog.far],
  haze: [post.settings.fogDensity, ...post.compMat.uniforms.uSunColor.value.toArray()],
  house: HOUSE.map((k) => M[k].color.getHex()),
});

// ---------- the first valley is the golden hour the game always had ----------
{
  const g = boot(new Map());
  const d = new Vector3(-0.7, 0.39, -0.16).normalize();
  assert.deepEqual(seen(g), {
    dir: d.toArray().map((v) => +v.toFixed(6)),
    sky: [0x2a64b4, 0xdad9d1, 0x7d8170, 0xffce91],
    clouds: 0.55,
    sun: [0xffdbac, 3.85],
    hemi: [0xabceff, 0xa57951, 0.94],
    fog: [0xdad9d1, 52, 460],
    haze: [0.00225, 1, 0.86, 0.66],
    house: [0xf6eee0, 0xeecfaa, 0xd0d4d8, 0xc25a40, 0x6e737d, 0x64676c],
  });
  const fog = g.post.compMat.uniforms.uFogColor.value, horizon = g.sky.colors.horizon;
  for (const k of ['r', 'g', 'b']) assert.ok(Math.abs(fog[k] - horizon[k] * 1.05) < 1e-9, 'haze fades into the horizon');
}

// ---------- starting over changes the look, a reload does not ----------
{
  globalThis.location = { search: '', reload() {} };
  try {
    const store = new Map();
    let g = boot(store), before = seen(g);
    const first = before;
    for (let cycle = 1; cycle <= 2 * LOOKS.length; cycle++) {
      assert.equal(g.newValley(), true);
      g = boot(store);
      assert.equal(g.jobs.cycle, cycle);
      const now = seen(g);
      for (const k of ['dir', 'sky', 'clouds', 'sun', 'hemi', 'fog', 'haze']) assert.notDeepEqual(now[k], before[k], `valley ${cycle + 1}: ${k}`);
      now.house.forEach((c, i) => assert.notEqual(c, before.house[i], `valley ${cycle + 1}: ${HOUSE[i]}`));
      g.save.write();
      g = boot(store);
      assert.deepEqual(seen(g), now, 'a reload keeps the look');
      if (cycle % LOOKS.length === 0) assert.deepEqual(now, first, 'and round again');
      // the shadow camera follows the sun: snapped along its own two axes
      const { sunDir, shadowRight, shadowUp } = g.sky;
      for (const [a, b] of [[sunDir, shadowRight], [sunDir, shadowUp], [shadowRight, shadowUp]]) assert.ok(Math.abs(a.dot(b)) < 1e-9);
      before = now;
    }
  } finally {
    delete globalThis.location;
  }
}

// ---------- at least three looks, all complete; damaged saves still get one ----------
assert.ok(LOOKS.length >= 3);
const shape = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.keys(o).map((k) => [k, shape(o[k])])) : typeof o);
for (const look of LOOKS) assert.deepEqual(shape(look), shape(LOOKS[0]), look.id);
assert.equal(new Set(LOOKS.map((l) => l.title)).size, LOOKS.length);
for (const odd of [undefined, null, NaN, -1, 'x', {}, Infinity]) assert.equal(lookFor(odd), LOOKS[0], String(odd));
assert.equal(lookFor(1.5), LOOKS[1]);

// ---------- drawing and house share their colours, in every valley ----------
for (let cycle = 0; cycle < LOOKS.length; cycle++) {
  const g = boot(new Map([['hardhat-valley-save-v1', JSON.stringify({ v: 1, t: 1, jobs: { cur: 0, cycle, stats: {}, plots: [] } })]]));
  assert.equal(g.look, LOOKS[cycle]);
  for (const p of g.jobs.plots) {
    g.jobs.fastForward(p, { ph: 3, el: [] }, true);
    const used = new Set();
    p.house.traverse((o) => { if (o.material) used.add(o.material); });
    const svg = houseSketch(p);
    for (const name of [p.design.wallMat, p.design.roofMat]) {
      assert.ok(used.has(M[name]), `${p.id} is built with ${name}`);
      assert.equal(M[name].color.getHex(), LOOKS[cycle].house[name]);
      assert.ok(svg.includes(`fill:#${M[name].color.getHexString()}"`), `${p.id} is drawn in the colour of its ${name}`);
    }
  }
}

// High can reuse a stable handover shadow for a few frames, never across scene changes.
{
  const sky = new Sky(new Scene()), focus = new Vector3(), camera = { position: focus };
  const garden = {}, house = {}, shadow = sky.sun.shadow;
  sky.setQuality('high');
  const refresh = stage => {
    sky.update(1 / 60, focus, camera, stage);
    return shadow.autoUpdate;
  };
  assert.ok(refresh(garden));
  shadow.map = { dispose() {} };
  assert.deepEqual(Array.from({ length: 4 }, () => refresh(garden)), [false, false, false, true]);
  assert.ok(refresh(house));
  focus.x++;
  assert.ok(refresh(house));
  assert.ok(refresh());
  sky.setQuality('medium');
  shadow.map = {};
  assert.ok(refresh(house) && refresh(house));
}
