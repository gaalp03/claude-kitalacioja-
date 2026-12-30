// The watchdog's step from Medium to Low: the shaders of Low are prepared while the game goes on with Medium,
// the pixel count drops at once, and the preset changes only when every program is ready. Settings, a lost
// context, a pause, an ad and a reset meanwhile leave nothing half switched. Real Game, Post, StepDown and
// materials on a stand-in renderer that keeps a program per variant, as three.js does.
// Run from tools/test-unit.mjs (plain Node).
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Game } from '../src/game/game.js';
import { Post } from '../src/core/post.js';
import { WAIT_S } from '../src/core/step-down.js';
import { World } from '../src/world/world.js';
import { mats, setSurfaceDetail } from '../src/world/materials.js';
import { paintNextSurface } from '../src/world/textures.js';
import { makeTerrainMaterial } from '../src/world/terrain.js';

const nop = () => {}, before = globalThis.window, page = globalThis.document;
const ctx = new Proxy({}, { get: (_, key) => (key === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : () => ctx) });
globalThis.document = { createElement: () => ({ getContext: () => ctx }), getElementById: () => ({ inert: false }) };
globalThis.window = { innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1 };

function boot({ parallel = true, quality = 'medium' } = {}) {
  setSurfaceDetail(true);
  while (paintNextSurface());
  const M = mats(), scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera();
  const sun = new THREE.DirectionalLight();
  sun.layers.enable(1);
  scene.add(sun, camera);
  const box = new THREE.BoxGeometry(), add = (m) => { const o = new THREE.Mesh(box, m); scene.add(o); return o; };
  const world = Object.assign(Object.create(World.prototype), { terrainMaterial: makeTerrainMaterial({}), tex: {}, terrain: { flush: nop } });
  world.terrainMaterial.defines.GROUND_DETAIL = '';
  [M.steel, M.wood, M.paintYellow, M.rubber, M.glass, M.concrete, world.terrainMaterial].forEach(add);
  const hidden = add(M.plaster);
  hidden.visible = false;

  const props = new Map(), programs = [], log = { linked: [], drawn: [], size: null };
  const gl = { lost: false, isContextLost: () => gl.lost };
  const r = {
    toneMapping: THREE.ACESFilmicToneMapping, target: null, ready: false, info: { programs }, domElement: {}, ratio: 1,
    shadowMap: { autoUpdate: true, needsUpdate: false }, extensions: { has: () => parallel }, getContext: () => gl,
    properties: { get: (m) => { if (!props.has(m)) props.set(m, {}); return props.get(m); } },
    setRenderTarget(t) { r.target = t; }, getPixelRatio: () => r.ratio, setPixelRatio(v) { r.ratio = v; }, setSize: nop, setViewport: nop,
    getSize: (v) => v.set(1280, 720),
    // the program a material needs in the present state
    use(m) {
      const key = [m.id, !!m.normalMap, !!m.roughnessMap, 'GROUND_DETAIL' in (m.defines || {}), !!scene.fog, !!r.target].join();
      let p = programs.find((x) => x.key === key);
      if (!p) {
        programs.push(p = { key, isReady: () => !parallel || r.ready });
        log.linked.push(key);
      }
      return (r.properties.get(m).currentProgram = p);
    },
    compile(one) { one.traverse((o) => r.use(o.material)); },
    render(s, cam) {
      scene.traverseVisible((o) => { if (o.isMesh && o.layers.test(cam.layers)) log.drawn.push([g.frames, r.use(o.material), !!r.target]); });
    },
  };
  const g = Object.assign(Object.create(Game.prototype), {
    renderer: r, scene, camera, world, gl, log, frames: 0, settings: { quality }, preferredQuality: quality, debug: false, touch: false, saves: [],
    sky: { fog: new THREE.Fog(0xffffff), saver: false, setQuality(q, saver) { this.q = q; this.saver = !!saver; } },
    dirt: { setScale: nop, clearConfetti: nop }, jobs: { plots: [] }, sdk: { gameplayStart: nop, gameplayStop: nop }, hud: { quiet: true, toast: nop }, menus: { open: null },
    reveal: () => { hidden.visible = true; return () => { hidden.visible = false; }; },
    stepping: null, qualityNews: false, playTime: 0, hidden, world,
  });
  g.save = { saveSettings: (s) => g.saves.push({ ...s }) };
  g.post = new Post(r);
  // only the scene pass matters here
  g.post.render = function () {
    if (this.enabled && !this.targets) this.alloc(this.w, this.h);
    r.setRenderTarget(this.enabled ? this.targets.scene : null);
    r.render(scene, camera);
    r.setRenderTarget(null);
  };
  g.applyQuality(quality);
  // what Game.frame() does around the step
  g.tick = (dt = 1 / 15) => {
    g.frames++;
    const linked = log.linked.length;
    g.trackFps(dt);
    if (g.adPaused || g.inactive || g.contextLost) return 0;
    if (g.stepping?.update(dt)) g.lowerTo(g.stepping.to);
    g.post.render();
    return log.linked.length - linked;
  };
  g.run = (n) => { let most = 0; for (let i = 0; i < n; i++) most = Math.max(most, g.tick()); return most; };
  // slow frames until the watchdog acts
  g.slow = () => { for (let i = 0; i < 200 && !g.stepping && g.settings.quality === quality; i++) g.tick(); };
  return g;
}
const pixels = (g) => g.post.w * g.post.h;
// Everything as one preset wants it, no sample left behind.
function whole(g, q) {
  const low = q === 'low', { terrainMaterial } = g.world;
  assert.equal(g.settings.quality, q);
  assert.equal(g.stepping, null);
  assert.equal(g.sky.q, q);
  assert.equal(g.sky.saver, false);
  assert.equal(g.post.enabled, !low);
  assert.equal(g.scene.fog, low ? g.sky.fog : null);
  assert.equal(!!mats().steel.normalMap, !low);
  assert.equal('GROUND_DETAIL' in terrainMaterial.defines, !low);
  assert.ok(Math.abs(g.renderer.ratio - g.pixelRatio(q)) < 1e-9, 'pixels of the preset');
  untouched(g);
}
function untouched(g) {
  assert.equal(g.hidden.visible, false);
  assert.equal(g.camera.layers.mask, 1);
  assert.equal(g.renderer.toneMapping, THREE.ACESFilmicToneMapping);
  assert.equal(g.renderer.shadowMap.autoUpdate, true);
  g.scene.traverse((o) => { assert.ok(o.layers.mask < 8, 'no object stays on the sample layer'); if (o.isMesh) assert.equal(o.frustumCulled, true); });
}

try {
  // ---------- a compile that takes its time ----------
  {
    const g = boot(), full = pixels(g);
    g.slow();
    assert.ok(g.stepping, 'the watchdog has acted');
    assert.equal(g.settings.quality, 'medium');
    assert.ok(pixels(g) < full * 0.75, 'fewer pixels at once');
    assert.equal(g.sky.saver, true, 'and fewer shadow updates');
    const small = pixels(g);
    g.run(60);
    for (const [frame, , offscreen] of g.log.drawn.slice(-5)) assert.ok(offscreen && frame, 'the picture is still Medium');
    assert.deepEqual([g.settings.quality, g.qualityNews, g.post.enabled, g.scene.fog], ['medium', false, true, null], 'not before the programs are ready');
    assert.ok(mats().steel.normalMap && 'GROUND_DETAIL' in g.world.terrainMaterial.defines);
    untouched(g);
    assert.equal(pixels(g), small);
    g.renderer.ready = true;
    const linked = g.log.linked.length, drawnBefore = g.log.drawn.length;
    g.run(30);
    whole(g, 'low');
    assert.equal(g.qualityNews, true, 'the message is due now');
    assert.equal(g.log.linked.length, linked, 'nothing is linked in the switch or after it');
    // every program was drawn before the switch, at most one new one per frame; what play hides was, too
    const fresh = new Map(), known = new Set();
    for (const [frame, p, offscreen] of g.log.drawn.slice(drawnBefore)) {
      if (offscreen || known.has(p)) continue;
      known.add(p);
      fresh.set(frame, (fresh.get(frame) || 0) + 1);
    }
    assert.ok(known.size === 8 && Math.max(...fresh.values()) === 1, `${[...fresh.values()]}`);
  }

  // ---------- without parallel compile: one program per frame, and still to Low ----------
  {
    const g = boot({ parallel: false });
    g.slow();
    assert.ok(g.run(60) <= 1);
    whole(g, 'low');
    const h = boot({ parallel: false });
    h.slow();
    for (let i = 0; i < 60; i++) assert.ok(h.tick(0.2) <= 2, 'two when it crawls');
    whole(h, 'low');
  }

  // ---------- programs that never report ready do not hold it up for ever ----------
  {
    const g = boot();
    g.slow();
    g.run(WAIT_S * 15 - 30);
    assert.equal(g.settings.quality, 'medium');
    g.run(90);
    whole(g, 'low');
  }

  // ---------- a renderer that refuses: no broken frames, Low all the same ----------
  {
    const g = boot(), { warn } = console;
    g.slow();
    g.renderer.compile = () => { throw new Error('no'); };
    console.warn = nop;
    try { g.run(1); } finally { console.warn = warn; }
    whole(g, 'low');
  }

  // ---------- High to Medium needs no new program and switches at once ----------
  {
    const g = boot({ quality: 'high' });
    g.slow();
    whole(g, 'medium');
    assert.equal(g.qualityNews, true);
  }

  // ---------- Settings win ----------
  for (const pick of ['medium', 'high', 'low']) {
    const g = boot();
    g.slow();
    g.run(3);
    g.setSetting('quality', pick);
    whole(g, pick);
    g.renderer.ready = true;
    g.run(20);
    whole(g, pick);
    assert.deepEqual([g.qualityNews, g.preferredQuality, g.saves.at(-1).quality], [false, pick, pick]);
  }

  // ---------- a lost context: all shaders are new after it, so it comes back on Low ----------
  {
    const g = boot(), events = {};
    g.slow();
    g.run(3);
    g.sky.envTarget = { dispose: nop };
    g.sky.sun = { shadow: { map: null } };
    g.sky.refreshEnvironment = nop;
    g.audio = { suspend: nop, resume: nop, setWorldPaused: nop };
    g.input = { reset: nop, setPaused: nop };
    g.renderer.domElement.addEventListener = (type, fn) => { events[type] = fn; };
    g.bindContextEvents();
    g.gl.lost = true;
    g.run(1); // a frame before the event arrives
    events.webglcontextlost({ preventDefault: nop });
    g.run(5);
    assert.deepEqual([g.settings.quality, g.stepping], ['low', null], 'what Medium had goes with the old context');
    g.gl.lost = false;
    events.webglcontextrestored();
    whole(g, 'low');
    assert.equal(g.qualityNews, true);
    g.run(20);
    whole(g, 'low');
  }

  // ---------- pause and ads: nothing changes behind an ad, and it goes on after ----------
  {
    const g = boot();
    g.slow();
    g.run(3);
    g.renderer.ready = g.paused = g.adPaused = true;
    g.run(100);
    assert.equal(g.settings.quality, 'medium');
    g.adPaused = false; // the pause menu is still open: its frames are drawn
    g.run(40);
    whole(g, 'low');
  }

  // ---------- reset, a new valley: the page reloads from the saved choice ----------
  {
    const g = boot();
    g.slow();
    g.run(3);
    g.setSetting('follow', true);
    assert.equal(g.saves.at(-1).quality, 'medium');
    const { renderer } = g;
    Object.assign(renderer, { setAnimationLoop: nop, dispose: nop });
    Object.assign(g, { audio: { dispose: nop }, grass: { tex: null } });
    g.sky.envTarget = { dispose: nop };
    g.sdk.dispose = nop;
    g.dispose();
    assert.equal(g.stepping, null);
    assert.equal(g.settings.quality, 'medium');
  }
} finally {
  setSurfaceDetail(true);
  if (before === undefined) delete globalThis.window; else globalThis.window = before;
  if (page === undefined) delete globalThis.document; else globalThis.document = page;
}
