// Per-frame work checks: no redundant uploads, pooled scratch objects, one render-target
// allocation per quality change and a two-step FPS watchdog. Run through tools/test-unit.mjs.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Vehicle } from '../src/vehicles/vehicle.js';
import { Game } from '../src/game/game.js';
import { disposeTree } from '../src/world/dispose.js';
import { Post } from '../src/core/post.js';
import { GrassField } from '../src/world/grass.js';
import { DirtSystem } from '../src/game/dirt.js';
import { Terrain, MAT } from '../src/world/terrain.js';

// post targets: allocated once per quality/size change, none kept on low
{
  const post = new Post({});
  let allocs = 0;
  const alloc = post.alloc.bind(post);
  post.alloc = (w, h) => { allocs++; alloc(w, h); };
  post.setQuality('high');
  post.setSize(64, 32);
  const first = post.targets;
  assert.equal(allocs, 1);
  assert.equal(first.scene.samples, 4);
  assert.equal(first.down.length, 5);
  assert.equal(first.up.length, 4);
  post.setSize(64, 32);
  assert.equal(post.targets, first, 'an unchanged size keeps the targets');
  let released = 0;
  for (const target of [first.scene, first.ao, first.ao2, first.pre, first.upPre, ...first.down, ...first.up]) {
    target.addEventListener('dispose', () => released++);
  }
  post.compMat.uniforms.tScene.value = first.scene.texture;
  post.setQuality('medium');
  assert.equal(released, 14);
  assert.equal(post.compMat.uniforms.tScene.value, null);
  assert.equal(post.uDepth.value, null);
  assert.equal(post.targets, null, 'a new sample count frees the old targets');
  post.setSize(64, 32);
  assert.equal(allocs, 2);
  assert.equal(post.targets.scene.samples, 2);
  assert.equal(post.targets.pre.width, 16);
  assert.equal(post.targets.down.length, 3);
  assert.equal(post.targets.up.length, 2);
  assert.equal(post.targets.ao, null);
  assert.equal(post.targets.ao2, null);
  post.setQuality('medium');
  post.setSize(64, 32);
  assert.equal(allocs, 2, 'same quality, same size: nothing reallocated');
  post.setQuality('low');
  post.setSize(48, 24);
  assert.equal(post.targets, null, 'low keeps no full-screen buffers');
  assert.equal(allocs, 2);
}

// Removing plot scaffolding leaves shared materials alive until final scene teardown.
{
  const group = new THREE.Group();
  const map = new THREE.Texture();
  const mat = new THREE.MeshBasicMaterial({ map });
  const geo = new THREE.BoxGeometry();
  group.add(new THREE.Mesh(geo, mat), new THREE.Mesh(geo, [mat, mat]));
  const temp = new THREE.Mesh(new THREE.BoxGeometry(), mat);
  group.add(temp);
  const freed = [];
  for (const resource of [geo, mat, map, temp.geometry]) {
    resource.addEventListener('dispose', () => freed.push(resource));
  }
  disposeTree(temp, { geometryOnly: true });
  assert.deepEqual(freed, [temp.geometry]);
  disposeTree(group, { extraTextures: [map] });
  assert.equal(freed.length, 4);
  assert.equal(new Set(freed).size, 4);
}

// Only changed surface cells invalidate chunks and the grass texture.
{
  const terrain = new Terrain(80, 0.5);
  const changes = [];
  terrain.markDirty = (...bounds) => changes.push(bounds);
  terrain.levelRect(-10, -10, 10, 10, k => { terrain.h[k] = 0; });
  assert.deepEqual(changes, []);
  terrain.levelRect(-10, -10, 10, 10, (k, x, z) => {
    if (x === 1 && z === 2) terrain.mat[k] = MAT.DIRT;
    if (x === -2 && z === 4) terrain.h[k] = 1;
  });
  assert.deepEqual(changes, [[76, 84, 82, 88]]);
}

// grass: tile lists are rebuilt only when the camera moves or the ground changes
{
  const T = new Terrain(80, 0.5);
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  const grass = new GrassField({ terrain: T, tex: {} }, new THREE.Scene());
  const cam = new THREE.PerspectiveCamera(58, 16 / 9, 0.2, 500);
  cam.position.set(0, 3, 6);
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld();
  const attr = grass.lods[0].geo.attributes.aTile;
  grass.update(1 / 60, cam);
  const v0 = attr.version;
  assert.ok(grass.lods[0].geo.instanceCount > 0, 'grass in view');
  grass.update(1 / 60, cam);
  assert.equal(attr.version, v0, 'a still camera uploads nothing');
  T.markDirty(10, 10, 12, 12);
  grass.update(1 / 60, cam);
  assert.ok(attr.version > v0, 'edited ground rebuilds the tiles');
  const v1 = attr.version;
  cam.position.x += 0.5;
  cam.updateMatrixWorld();
  grass.update(1 / 60, cam);
  assert.ok(attr.version > v1, 'a moving camera rebuilds the tiles');
  const v2 = attr.version;
  grass.setQuality('medium');
  grass.update(1 / 60, cam);
  assert.ok(attr.version > v2, 'a quality change rebuilds the tiles');
}

// Slow tracks emit at the trailing pair of contacts, even in reverse.
{
  const emissions = [];
  let surface = MAT.DIRT;
  const terrain = { matAt: () => surface, heightAt: () => 1 };
  const v = new Vehicle({
    scene: new THREE.Scene(), settings: { quality: 'high' }, world: { terrain },
    dirt: { puff(...args) { emissions.push(args); } },
  }, {});
  for (surface of [MAT.DIRT, MAT.GRAVEL, MAT.SAND, MAT.BASE, MAT.GRASS]) {
    for (const speed of [1, -1]) {
      emissions.length = 0;
      v.speed = speed;
      v.effects(1);
      const loose = surface !== MAT.BASE && surface !== MAT.GRASS;
      assert.deepEqual(emissions.map(e => [e[0], e[2]]), loose ? [[1, -2 * speed], [-1, -2 * speed]] : []);
    }
  }
  v.speed = 0;
  v.engineOn = true;
  v.exhaust = { pos: new THREE.Vector3(1, 3, 0), parent: v.body };
  v.body.position.x = 2;
  v.effects(1);
  const idleDelay = v._smokeT;
  v.engineLoad = 1;
  v.effects(1);
  assert.deepEqual(emissions[0].slice(0, 3), [3, 3, 0]);
  assert.ok(v._smokeT < idleDelay && emissions[1][4] > emissions[0][4]);
}

// Exercise real buffers and teardown over repeated valley lifetimes.
for (const quality of ['high', 'medium', 'low']) {
  const scene = new THREE.Scene();
  let volume = 0;
  const terrain = { heightAt: () => 0, deposit(x, z, v) { volume += v; } };
  const ctx = { createRadialGradient: () => ({ addColorStop() {} }), fillRect() {} };
  const previous = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => ctx }) };
  let d;
  try {
    d = new DirtSystem({ scene, settings: { quality }, world: { terrain }, rig: { shake: 0 } });
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
  for (const roof of [4, 10]) {
    Game.prototype.confetti.call({ dirt: d }, {
      slabTop: 1, def: { x: 2, z: 3 }, placedSupports: [{ top: roof }, { top: 3 }],
    });
    assert.equal(d.paper.count, { high: 120, medium: 78, low: 42 }[quality]);
    const height = () => d.paper.instanceMatrix.array[13];
    assert.ok(height() > roof);
    d.update(0.5);
    const peak = height();
    assert.ok(peak > roof + 1);
    d.update(1.2);
    assert.ok(height() < peak);
    d.update(0.45);
    assert.equal(d.paper.visible, false);
    assert.equal(d.paper.count, 0);
  }
  d.burst(0, 5, 0);
  d.clearConfetti();
  assert.equal(d.paper.count, 0);
  // gold sparks grow with the streak up to a limit, come from the dust pool and start at the element
  const fit = { pos: { x: 5, y: 1, z: -4 }, yaw: Math.PI / 2, built: { half: [3, 0.1], top: 2.6 } }, objects = scene.children.length;
  const sparks = [1, 2, 5, 8, 30].map((run) => {
    d.goldSparks(fit, run);
    const n = d.dustCount;
    for (const s of d.dustList.slice(0, n)) {
      assert.ok(Math.abs(s.x - 5) < 0.101 && Math.abs(s.z + 4) < 3.001 && s.y >= 1 && s.y <= 3.6, 'on the turned element');
      assert.ok(s.r > s.b && s.max <= 1.3);
    }
    for (let i = 0; i < 70; i++) d.update(0.02);
    assert.equal(d.dustCount, 0, 'gone within 1.4 s');
    return n;
  });
  assert.deepEqual(sparks, { high: [14, 22, 46, 70, 70], medium: [11, 17, 35, 53, 53], low: [7, 10, 21, 32, 32] }[quality]);
  assert.equal(scene.children.length, objects, 'nothing new to draw');
  const alpha = d.dust.geometry.attributes.alpha;
  const matrix = d.chunks.instanceMatrix;
  d.sync();
  assert.equal(matrix.version + alpha.version, 0);
  const packets = new Set(d.packets), dust = new Set(d.dustList);
  // A vehicle reuses its smoke color buffer as engine load changes.
  const smoke = new Float32Array(3).fill(0.32);
  d.puff(0, 3, 0, 1, 0.31, smoke);
  smoke.fill(0.2);
  d.puff(0, 3, 0, 1, 0.73, smoke);
  d.sync();
  assert.equal(d.dCol[0], Math.fround(0.32));
  assert.equal(d.dCol[3], smoke[0]);
  for (let i = 0; i < 150; i++) d.update(0.02);
  for (let round = 1; round <= 3; round++) {
    for (let i = 0; i < 600; i++) {
      d.emit(0, 2, 0, 0, 0, 0, 0.125, MAT.DIRT);
      d.impact({ x: 0, y: 1, z: 0 });
    }
    d.update(0.02);
    d.sync();
    assert.equal(d.packetCount, 350);
    assert.equal(d.chunks.count, 350 * ({ high: 7, medium: 5, low: 3 })[quality]);
    assert.equal(d.dust.geometry.drawRange.count, ({ high: 500, medium: 320, low: 160 })[quality]);
    assert.ok(d.dAlpha[0] > 0);
    assert.equal(volume + d.inFlight(), round * 75);
    for (let i = 0; i < 200; i++) d.update(0.02);
    d.sync();
    assert.equal(volume, round * 75);
    assert.equal(d.chunks.count + d.dustCount + d.dAlpha[0], 0);
    assert.deepEqual(new Set(d.packets), packets);
    assert.deepEqual(new Set(d.dustList), dust);
    const uploads = matrix.version + alpha.version;
    d.sync();
    assert.equal(matrix.version + alpha.version, uploads, 'idle uploads');
  }
  const resources = [d.chunks, d.chunks.material, d.chunks.geometry, d.dust.material,
    d.dust.geometry, d.dust.material.uniforms.tex.value];
  const disposed = [];
  for (const r of resources) r.addEventListener('dispose', () => disposed.push(r));
  disposeTree(scene);
  assert.equal(disposed.length, resources.length);
  assert.ok(resources.every(r => disposed.includes(r)));
}

// grass flatteners reuse the same objects every frame and stay nearest-first
{
  const g = Object.create(Game.prototype);
  g.camera = { position: { x: 0, y: 5, z: 0 } };
  g.vehicles = [{ type: 'excavator', pos: { x: 10, z: 0 }, heading: 0 }, { type: 'truck', pos: { x: 3, z: 0 }, heading: 0 }];
  g.delivery = { type: 'delivery', pos: { x: -30, z: 0 }, heading: Math.PI / 2 };
  g.active = null;
  g.player = { pos: { x: 1, z: 0 } };
  g.crew = { workers: [{ group: { visible: true }, pos: { x: 50, z: 0 } }, { group: { visible: false }, pos: { x: 0, z: 0 } }] };
  const a = g.grassFlatteners();
  const ids = a.slice();
  assert.equal(a.length, 7);
  for (let i = 1; i < a.length; i++) assert.ok(a[i - 1].d2 <= a[i].d2, 'nearest first');
  assert.deepEqual([a[0].x, a[0].r], [1, 0.6]);
  g.active = g.vehicles[0];
  const b = g.grassFlatteners();
  assert.equal(b, a, 'same list');
  assert.equal(b.length, 6, 'the player in a cab presses no grass');
  for (const f of b) assert.ok(ids.includes(f), 'pooled entries reused');
}

// FPS watchdog: steps high -> medium -> low after sustained slow frames, never while paused
{
  const g = Object.create(Game.prototype);
  const toasts = [];
  g.settings = { quality: 'high' };
  g.resetFps();
  g.paused = false;
  g.hud = { quiet: true, toast: (a) => toasts.push(a) };
  g.playTime = 60;
  g.preferredQuality = 'high';
  g.applyQuality = () => g.resetFps();
  g.stepDown = g.lowerTo; // the wait for shaders: tools/step-down-test.mjs
  g.save = { saveSettings: s => { g.saved = s; } };
  const run = (seconds, fps) => { for (let i = 0; i < seconds * fps; i++) { g.trackFps(1 / fps); g.tellQuality(); } };
  run(20, 60);
  assert.equal(g.settings.quality, 'high', 'smooth frames keep high');
  g.paused = true;
  run(20, 20);
  assert.equal(g.settings.quality, 'high', 'slow frames in a menu do not count');
  g.paused = false;
  run(4, 20);
  assert.equal(g.settings.quality, 'high', 'a short hitch is tolerated');
  run(5, 20);
  assert.equal(g.settings.quality, 'medium');
  run(3, 20);
  assert.equal(g.settings.quality, 'medium', 'medium gets its own full sample window');
  run(6, 20);
  assert.equal(g.settings.quality, 'low');
  run(30, 20);
  g.setSetting('follow', true);
  assert.equal(g.saved.quality, 'high', 'automatic drops stay session-local');
  g.setSetting('quality', 'medium');
  run(8, 35);
  assert.equal(g.settings.quality, 'low', 'manual selection re-arms the watchdog');
  assert.equal(g.saved.quality, 'medium');
  assert.equal(toasts.length, 3, 'one notice per step, nothing past low');
}

// FPS watchdog below 20 FPS: two crawling seconds are enough, the first second never counts
{
  const make = (quality = 'high') => {
    const g = Object.create(Game.prototype);
    g.settings = { quality };
    g.preferredQuality = quality;
    g.paused = false;
    g.hud = { toast() {} };
    g.sdk = { gameplayStart() {}, gameplayStop() {} };
    g.save = { saveSettings: s => { g.saved = JSON.parse(JSON.stringify(s)); } };
    g.applyQuality = () => g.resetFps();
    g.stepDown = g.lowerTo; // the wait for shaders: tools/step-down-test.mjs
    g.resetFps();
    return g;
  };
  // seconds of frames at `fps` until the preset is `target` (or `limit` seconds passed)
  const until = (g, fps, target, limit = 60) => {
    let n = 0;
    while (g.settings.quality !== target && n < limit * fps) { g.trackFps(1 / fps); n++; }
    return n / fps;
  };
  const run = (g, seconds, fps) => { for (let i = 0; i < Math.round(seconds * fps); i++) g.trackFps(1 / fps); };
  const near = (value, expected, slack, message) => assert.ok(Math.abs(value - expected) <= slack, `${message}: ${value} s`);

  for (const fps of [5, 8, 10, 15, 19]) {
    const g = make();
    const time = until(g, fps, 'low');
    assert.ok(time >= 6 - 1e-6 && time <= 7.3, `${fps} FPS reaches low after ${time} s`);
    if (fps === 10) assert.ok(time <= 7, `10 FPS reaches low within 7 s, took ${time} s`);
  }
  // 20 to 40 FPS keeps 7 s per step, counted from the start as before
  for (const fps of [20, 59.94 / 3, 30, 38]) {
    const g = make();
    near(until(g, fps, 'medium'), 7, 0.4, `${fps} FPS leaves high after 7 s`);
    near(until(g, fps, 'low'), 7, 0.4, `${fps} FPS leaves medium after 7 s`);
  }

  // hitches: one slow second in play, and shader compiling right after the start
  let g = make();
  run(g, 5, 60);
  run(g, 1, 10);
  run(g, 20, 60);
  assert.equal(g.settings.quality, 'high', 'a single slow second changes nothing');
  for (let i = 0; i < 5; i++) { run(g, 1.2, 10); run(g, 3, 60); }
  assert.equal(g.settings.quality, 'high', 'separate slow seconds do not add up');
  for (const hitch of [[1], [0.5, 0.5], [0.3, 0.7], [0.1, 0.95], [1.4]]) {
    g = make();
    for (const dt of hitch) g.trackFps(dt);
    run(g, 20, 60);
    assert.equal(g.settings.quality, 'high', `a boot hitch of ${hitch} s changes nothing`);
  }

  // every resume (menu, ad, focus, restored context) gets a fresh first second, even when no
  // frame ran while the game was paused
  for (const blocker of ['menuPaused', 'adPaused', 'inactive', 'contextLost']) {
    g = make();
    run(g, 5, 60);
    run(g, 1, 8);
    g[blocker] = true;
    g.updatePause();
    g[blocker] = false;
    g.updatePause();
    run(g, 2, 8); // 8 FPS: the frames add up to whole seconds exactly
    assert.equal(g.settings.quality, 'high', `the second after ${blocker} is ignored`);
    g.updatePause();
    run(g, 1, 8);
    assert.equal(g.settings.quality, 'medium', `crawling on after ${blocker} still steps down`);
  }

  // a rescue lasts for the session only: the saved choice is what a reload starts from
  g = make();
  until(g, 10, 'low');
  assert.equal(g.saved, undefined, 'a rescue writes no settings');
  g.setSetting('follow', true);
  assert.equal(g.settings.quality, 'low');
  const reloaded = make(g.saved.quality);
  assert.equal(reloaded.settings.quality, 'high', 'a reload starts from the saved preset');
  g.setSetting('quality', 'high');
  assert.ok(until(g, 10, 'low') <= 7, 'choosing a preset re-arms the rescue');
  assert.equal(g.saved.quality, 'high');
}

// session timers can be cancelled (tutorial skip confirmation relies on it)
{
  const { later, cancel } = await import('../src/core/session.js');
  let fired = false;
  const id = later(() => { fired = true; }, 5);
  assert.notEqual(id, undefined, 'later returns a cancellable handle');
  cancel(id);
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(fired, false, 'a cancelled session timer never fires');
}
