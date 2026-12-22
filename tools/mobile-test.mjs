// Phones: which ground is drawn into the shadow map, the watchdog's extra step below the low preset,
// and the first-run preset per GPU. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Game } from '../src/game/game.js';
import { Sky } from '../src/world/sky.js';
import { LOOKS } from '../src/world/looks.js';
import { Terrain, MAT, LOW_SUN } from '../src/world/terrain.js';
import { pickQuality, SAVER_SCALE } from '../src/core/gpu.js';

// Ground: a chunk may only stay out of the shadow map when none of its faces turns away from any sun.
{
  const suns = LOOKS.map((l) => new THREE.Vector3(...l.sunDir).normalize());
  for (const s of suns) assert.ok(s.y / Math.hypot(s.x, s.z) >= LOW_SUN, 'no look has a lower sun than the terrain assumes');
  const T = new Terrain();
  T.generate((x, z, o) => { o.h = Math.sin(x * 0.05) * 2 + Math.cos(z * 0.04); o.mat = MAT.GRASS; });
  T.buildMeshes(new THREE.MeshBasicMaterial(), new THREE.Group());
  assert.ok(T.chunks.every((m) => !m.castShadow), 'gentle hills are not drawn twice');
  const faces = (m, index) => { // does any face turn away from a sun?
    const p = m.geometry.attributes.position, tri = new THREE.Triangle(), n = new THREE.Vector3();
    for (let i = 0; i < index.count; i += 3) {
      tri.setFromAttributeAndIndices(p, index.getX(i), index.getX(i + 1), index.getX(i + 2));
      tri.getNormal(n);
      if (suns.some((s) => n.dot(s) < 0)) return true;
    }
    return false;
  };
  T.carveSpheres([{ x: 10, y: 0.5, z: 10, r: 2 }, { x: 31.5, y: 1, z: -20, r: 1.5 }], Infinity);
  T.deposit(-30, 14, 9, 1.5);
  T.flush(99);
  const cast = T.chunks.filter((m) => m.castShadow);
  assert.ok(cast.length >= 3 && cast.length < T.chunks.length / 2, `pits and heaps throw shadows (${cast.length} of ${T.chunks.length} chunks)`);
  for (const m of T.chunks) if (!m.castShadow) assert.ok(!faces(m, T.indexFull) && !faces(m, T.indexHalf), 'nothing that throws a shadow is left out');
}

// Watchdog: a phone that is slow on low gets the saver, once and silently; a computer stays on low.
{
  const make = (touch) => {
    const g = Object.create(Game.prototype);
    Object.assign(g, { touch, settings: { quality: 'low' }, preferredQuality: 'low', paused: false, applied: 0, toasts: 0, save: { saveSettings() {} } });
    g.hud = { toast: () => g.toasts++ };
    g.applyQuality = () => { g.applied++; g.resetFps(); };
    g.resetFps();
    return g;
  };
  const run = (g, seconds, fps) => { for (let i = 0; i < seconds * fps; i++) g.trackFps(1 / fps); };
  const before = globalThis.window;
  globalThis.window = Object.assign({}, { innerWidth: 390, innerHeight: 844, devicePixelRatio: 3 });
  const phone = make(true), desk = make(false);
  assert.equal(phone.pixelRatio(), 1, 'low draws one pixel per point');
  run(phone, 30, 55);
  assert.ok(!phone.saver, 'a smooth phone keeps its picture');
  run(phone, 40, 25);
  assert.deepEqual([phone.saver, phone.applied, phone.toasts, phone.settings.quality], [true, 1, 0, 'low']);
  assert.equal(phone.pixelRatio(), SAVER_SCALE);
  phone.setSetting('quality', 'low');
  assert.equal(phone.saver, false, 'choosing a preset by hand starts over');
  run(desk, 40, 25);
  assert.ok(!desk.saver && !desk.applied, 'computers stop at low');
  if (before) globalThis.window = before; else delete globalThis.window;
}

// The saver draws the shadow map every second frame, and at once when there is none yet.
{
  const sun = new THREE.DirectionalLight();
  const sky = Object.assign(Object.create(Sky.prototype), {
    sun, sunDir: new THREE.Vector3(...LOOKS[0].sunDir).normalize(), uniforms: { uTime: { value: 0 } }, dome: new THREE.Object3D(),
    shadowRight: new THREE.Vector3(1, 0, 0), shadowUp: new THREE.Vector3(0, 1, 0), shadowPosition: new THREE.Vector3(),
  });
  const cam = new THREE.PerspectiveCamera(), focus = new THREE.Vector3();
  const draws = (n) => { let c = 0; for (let i = 0; i < n; i++) { focus.x += 0.3; sky.update(1 / 60, focus, cam); c += sun.shadow.autoUpdate; } return c; };
  sky.setQuality('low');
  assert.equal(draws(10), 10);
  sky.setQuality('low', true);
  assert.equal(draws(3), 3, 'no map yet: draw it');
  sun.shadow.map = { dispose() {} };
  assert.equal(draws(10), 5);
  sky.setQuality('medium');
  assert.equal(draws(10), 10);
}

// First run: old phone GPUs start on low, however their name begins.
{
  const pick = (name) => pickQuality({ getContext: () => ({ getExtension: () => null, getParameter: () => name, RENDERER: 1 }), capabilities: { maxTextureSize: 8192 } }, { mobile: true });
  for (const name of ['Mali-G71', 'Mali-G72', 'Mali-G52 MC2', 'Mali-T830', 'Adreno (TM) 610', 'Adreno (TM) 730 SwiftShader']) assert.equal(pick(name), 'low', name);
  for (const name of ['Mali-G76', 'Mali-G78 MP14', 'Mali-G710', 'Mali-G715-Immortalis MC11', 'Adreno (TM) 740', 'Apple GPU']) assert.equal(pick(name), 'medium', name);
}
console.log('mobile tests passed');
