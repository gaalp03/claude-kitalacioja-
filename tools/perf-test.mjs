// Per-frame work checks: no redundant uploads, pooled scratch objects, one render-target
// allocation per quality change and a two-step FPS watchdog. Run through tools/test-unit.mjs.
import assert from 'node:assert/strict';
import * as THREE from 'three';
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

// dirt: buffers are written once per frame and not at all when nothing is in the air
{
  const d = Object.create(DirtSystem.prototype);
  let writes = 0;
  const attr = () => ({ needsUpdate: false });
  d.packets = [];
  d.dustList = [];
  d.chunks = {
    count: 0, instanceMatrix: attr(), instanceColor: attr(),
    setMatrixAt() { writes++; }, setColorAt() {},
  };
  d._m = new THREE.Matrix4(); d._q = new THREE.Quaternion(); d._s = new THREE.Vector3();
  d._p = new THREE.Vector3(); d._e = new THREE.Euler(); d._c = new THREE.Color();
  const N = 400;
  d.dPos = new Float32Array(N * 3); d.dSize = new Float32Array(N); d.dAlpha = new Float32Array(N); d.dCol = new Float32Array(N * 3);
  const da = { position: attr(), size: attr(), alpha: attr(), dcolor: attr() };
  d.dust = { geometry: { attributes: da } };
  d.sync();
  assert.equal(d.chunks.instanceMatrix.needsUpdate, false, 'idle: no chunk upload');
  assert.equal(da.alpha.needsUpdate, false, 'idle: no dust upload');
  d.packets.push({ x: 0, y: 2, z: 0, vol: 0.05, mat: MAT.DIRT, age: 0.1, col: 0, off: new Array(40).fill(0.5) });
  d.dustList.push({ x: 0, y: 1, z: 0, size: 1, a: 0.4, life: 0.2, max: 2, col: [0.5, 0.4, 0.3] });
  d.sync();
  assert.ok(writes > 0 && d.chunks.count > 0);
  assert.ok(d.dAlpha[0] > 0 && da.alpha.needsUpdate);
  // everything settles: one last write clears the slots, then the uploads stop
  d.packets.length = 0;
  d.dustList.length = 0;
  da.alpha.needsUpdate = false;
  d.chunks.instanceMatrix.needsUpdate = false;
  d.sync();
  assert.equal(d.chunks.count, 0);
  assert.equal(d.dAlpha[0], 0);
  assert.ok(da.alpha.needsUpdate && d.chunks.instanceMatrix.needsUpdate);
  da.alpha.needsUpdate = false;
  d.chunks.instanceMatrix.needsUpdate = false;
  d.sync();
  assert.equal(da.alpha.needsUpdate, false);
  assert.equal(d.chunks.instanceMatrix.needsUpdate, false);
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
  g.fpsAcc = 0; g.fpsN = 0; g.lowFpsTime = 0;
  g.paused = false;
  g.hud = { toast: (a) => toasts.push(a) };
  g.setSetting = (k, v) => { g.settings[k] = v; };
  const run = (seconds, fps) => { for (let i = 0; i < seconds * fps; i++) g.trackFps(1 / fps); };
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
  assert.equal(toasts.length, 2, 'one notice per step, nothing past low');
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
