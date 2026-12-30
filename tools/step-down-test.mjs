// The watchdog's steps to a lower preset: the shaders of Low are prepared while the game goes on with Medium,
// the pixel count drops at once, and the preset changes only when every program is ready. From High to Medium
// they stay the same, but each is drawn into a target with Medium's samples first. Settings, a lost context,
// a pause, an ad and a reset meanwhile leave nothing half switched. Real Game, Post, StepDown and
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
  // what play hides: by itself, with its parent, without an instance, without a triangle; grass and cab layers
  const hidden = add(M.plaster), shed = new THREE.Group();
  hidden.visible = shed.visible = false;
  scene.add(shed);
  shed.add(new THREE.Mesh(box, M.brick), new THREE.PointLight());
  const none = new THREE.InstancedMesh(box, M.gravel, 4), bare = new THREE.Mesh(box.clone(), M.asphalt);
  none.count = 0;
  bare.geometry.setDrawRange(0, 0);
  const tufts = new THREE.Mesh(new THREE.InstancedBufferGeometry().copy(box), M.leaf), cab = new THREE.Mesh(box, M.seat);
  tufts.geometry.instanceCount = 0;
  tufts.layers.set(1);
  cab.layers.set(2);
  scene.add(none, bare, tufts, cab);

  const props = new Map(), programs = [], log = { linked: [], drawn: [], targets: [], gone: [] };
  const gl = { lost: false, isContextLost: () => gl.lost };
  const r = {
    toneMapping: THREE.ACESFilmicToneMapping, target: null, ready: false, info: { programs }, domElement: {}, ratio: 1,
    shadowMap: { autoUpdate: true, needsUpdate: false }, extensions: { has: () => parallel }, getContext: () => gl,
    properties: { get: (m) => { if (!props.has(m)) props.set(m, {}); return props.get(m); } },
    setRenderTarget(t) {
      r.target = t;
      if (!t || log.targets.includes(t)) return;
      log.targets.push(t);
      t.addEventListener('dispose', () => log.gone.push(t));
    }, getPixelRatio: () => r.ratio, setPixelRatio(v) { r.ratio = v; }, setSize: nop, setViewport: nop,
    getSize: (v) => v.set(1280, 720),
    // the program a material needs in the present state
    use(m, cam) {
      let lights = 0;
      scene.traverseVisible((o) => { if (o.isLight && o.layers.test(cam.layers)) lights++; });
      const key = [m.id, lights, !!m.normalMap, !!m.roughnessMap, 'GROUND_DETAIL' in (m.defines || {}), !!scene.fog, !!r.target].join();
      let p = programs.find((x) => x.key === key);
      if (!p) {
        programs.push(p = { key, isReady: () => !parallel || r.ready });
        log.linked.push(key);
      }
      return (r.properties.get(m).currentProgram = p);
    },
    compile(one, cam) { one.traverse((o) => r.use(o.material, cam)); },
    render(s, cam) {
      scene.traverseVisible((o) => {
        if (!o.isMesh || !o.layers.test(cam.layers) || o.count === 0 || o.geometry.instanceCount === 0 || !o.geometry.drawRange.count) return;
        log.drawn.push([g.frames, r.use(o.material, cam), !!r.target, o.material, r.target?.samples, r.target?.width]);
      });
    },
  };
  const g = Object.assign(Object.create(Game.prototype), {
    renderer: r, scene, camera, world, gl, log, frames: 0, settings: { quality }, preferredQuality: quality, debug: false, touch: false, saves: [],
    sky: { fog: new THREE.Fog(0xffffff), saver: false, setQuality(q, saver) { this.q = q; this.saver = !!saver; } },
    dirt: { setScale: nop, clearConfetti: nop }, jobs: { plots: [] }, sdk: { gameplayStart: nop, gameplayStop: nop }, hud: { quiet: true, toast: nop }, menus: { open: null },
    stepping: null, qualityNews: false, playTime: 0, hidden: { hidden, shed, none, bare, tufts, cab }, world,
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
  const { hidden, shed, none, bare, tufts, cab } = g.hidden;
  assert.deepEqual([hidden.visible, shed.visible, none.count, bare.geometry.drawRange.count, tufts.geometry.instanceCount], [false, false, 0, 0, 0]);
  assert.deepEqual([tufts.layers.mask, cab.layers.mask, g.renderer.target], [2, 4, null]);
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
    assert.ok(known.size === 13 && Math.max(...fresh.values()) === 1, `${[...fresh.values()]}`);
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

  // ---------- High to Medium: the same programs, but each is drawn with Medium's samples first ----------
  // The small target of the step, and what was drawn into it.
  const small = (g) => g.log.targets.filter((t) => t.width === 8);
  const sampled = (g) => g.log.drawn.filter((d) => d[5] === 8);
  const closed = (g) => assert.ok(small(g).every((t) => g.log.gone.includes(t)), 'the extra target is disposed of');
  for (const [parallel, dt, share] of [[true, 1 / 15, 1], [false, 1 / 15, 1], [false, 0.2, 2]]) {
    const g = boot({ parallel, quality: 'high' }), full = pixels(g), all = new Set();
    g.renderer.ready = true;
    // the boot has compiled everything, as Post.compileAsync does
    g.renderer.setRenderTarget(g.post.targets.scene);
    g.scene.traverse((o) => { if (o.isMesh) { all.add(o.material); g.renderer.use(o.material, g.camera); } });
    g.renderer.setRenderTarget(null);
    g.slow();
    assert.ok(g.stepping && all.size === 13);
    assert.equal(g.settings.quality, 'high');
    assert.ok(pixels(g) < full && g.sky.saver, 'fewer pixels and shadow updates at once');
    const linked = g.log.linked.length, versions = [...all].map((m) => m.version);
    let frames = 0;
    while (g.stepping && frames++ < 60) {
      g.tick(dt);
      if (!g.stepping) break;
      assert.deepEqual([g.settings.quality, g.qualityNews, g.post.msaa, g.post.aoEnabled], ['high', false, 4, true], 'the picture is still High');
      untouched(g);
    }
    whole(g, 'medium');
    assert.equal(g.qualityNews, true);
    const draws = sampled(g), fresh = new Map(), known = new Set();
    assert.ok(draws.every((d) => d[4] === 2));
    assert.deepEqual(new Set(draws.map((d) => d[3])), all, 'every material, visible or not');
    const swap = g.log.drawn.findIndex((d) => d[4] === 2 && d[5] !== 8);
    assert.ok(swap > g.log.drawn.lastIndexOf(draws.at(-1)), 'before the first picture on Medium');
    for (const [frame, program] of draws) {
      if (known.has(program)) continue;
      known.add(program);
      fresh.set(frame, (fresh.get(frame) || 0) + 1);
    }
    assert.ok(Math.max(...fresh.values()) <= share, `${[...fresh.values()]}`);
    assert.equal(g.log.linked.length, linked, 'nothing is linked');
    assert.deepEqual([...all].map((m) => m.version), versions, 'and no material is set up again');
    const [target] = small(g), scene = g.post.targets.scene;
    assert.equal(small(g).length, 1);
    assert.deepEqual([target.samples, target.texture.type, target.texture.format, target.depthTexture.type, target.depthTexture.format],
      [scene.samples, scene.texture.type, scene.texture.format, scene.depthTexture.type, scene.depthTexture.format], 'as on Medium');
    closed(g);
    // still too slow: on to Low by the same rules, prepared as ever
    const before = g.frames;
    for (let i = 0; i < 400 && !g.stepping; i++) g.tick();
    assert.equal(g.stepping?.to, 'low');
    assert.ok(g.frames - before >= 15 * 3 - 1, 'after a second to settle and two that crawl');
    g.run(80);
    whole(g, 'low');
    closed(g);
  }

  // a renderer that refuses: Medium all the same
  {
    const g = boot({ quality: 'high' }), { warn } = console, { render } = g.renderer;
    g.renderer.ready = true;
    g.slow();
    g.renderer.render = (s, cam) => { if (g.renderer.target?.width === 8) throw new Error('no'); render(s, cam); };
    console.warn = nop;
    try { g.run(20); } finally { console.warn = warn; }
    whole(g, 'medium');
    closed(g);
  }

  // ---------- Settings win ----------
  for (const quality of ['medium', 'high']) for (const pick of ['medium', 'high', 'low']) {
    const g = boot({ quality });
    if (quality === 'high') g.renderer.ready = true;
    g.slow();
    g.run(3);
    assert.ok(g.stepping);
    g.setSetting('quality', pick);
    whole(g, pick);
    g.renderer.ready = true;
    g.run(20);
    whole(g, pick);
    assert.deepEqual([g.qualityNews, g.preferredQuality, g.saves.at(-1).quality], [false, pick, pick]);
    assert.equal(small(g).length, quality === 'high' ? 1 : 0);
    closed(g);
  }

  // ---------- a lost context: all shaders are new after it, so it comes back on the lower preset ----------
  for (const [quality, to] of [['medium', 'low'], ['high', 'medium']]) {
    const g = boot({ quality }), events = {};
    g.renderer.ready = quality === 'high';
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
    closed(g);
    assert.equal(g.post.targets, null);
    g.run(5);
    assert.deepEqual([g.settings.quality, g.stepping], [to, null], 'what the preset had goes with the old context');
    g.gl.lost = false;
    events.webglcontextrestored();
    whole(g, to);
    assert.equal(g.qualityNews, true);
    g.run(20);
    whole(g, to);
  }

  // ---------- pause and ads: nothing changes behind an ad, and it goes on after ----------
  for (const [quality, to] of [['medium', 'low'], ['high', 'medium']]) {
    const g = boot({ quality });
    g.renderer.ready = quality === 'high';
    g.slow();
    g.run(3);
    const drawn = g.log.drawn.length;
    g.renderer.ready = g.paused = g.adPaused = true;
    g.run(100);
    assert.deepEqual([g.settings.quality, g.log.drawn.length], [quality, drawn]);
    g.adPaused = false; // the pause menu is still open: its frames are drawn
    g.run(40);
    whole(g, to);
    closed(g);
  }

  // ---------- reset, a new valley: the page reloads from the saved choice ----------
  for (const quality of ['medium', 'high']) {
    const g = boot({ quality });
    g.renderer.ready = quality === 'high';
    g.slow();
    g.run(3);
    g.setSetting('follow', true);
    assert.equal(g.saves.at(-1).quality, quality);
    const { renderer } = g;
    Object.assign(renderer, { setAnimationLoop: nop, dispose: nop });
    Object.assign(g, { audio: { dispose: nop }, grass: { tex: null } });
    g.sky.envTarget = { dispose: nop };
    g.sdk.dispose = nop;
    g.dispose();
    assert.equal(g.stepping, null);
    closed(g);
    assert.equal(g.settings.quality, quality);
  }
} finally {
  setSurfaceDetail(true);
  if (before === undefined) delete globalThis.window; else globalThis.window = before;
  if (page === undefined) delete globalThis.document; else globalThis.document = page;
}
