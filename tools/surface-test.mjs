// Procedural PBR surfaces: seamless and varied, laid on parts at their real size, complete on
// high and medium, colour only on low. Run through tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import * as THREE from 'three';
import * as TX from '../src/world/textures.js';
import { mats, setSurfaceDetail, SURFACES } from '../src/world/materials.js';
import { mesh, surfaceUV } from '../src/world/geo.js';
import { machineMaterial, paintMachine } from '../src/vehicles/grime.js';
import { makeTerrainMaterial } from '../src/world/terrain.js';
import { World } from '../src/world/world.js';
import { Post } from '../src/core/post.js';

const ctx = new Proxy({}, { get: (_, key) => (key === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : () => ctx) });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

// every painter: no seam where the tile meets itself, relief and roughness that really vary
assert.deepEqual(Object.keys(TX.SURFACE_PAINTERS).sort(), Object.keys(SURFACES).sort());
const S = 256;
for (const kind of Object.keys(SURFACES)) {
  const f = TX.SURFACE_PAINTERS[kind](S);
  const tone = Float32Array.from(f.height, (_, i) => f.rgb[i * 4] + f.rgb[i * 4 + 1] + f.rgb[i * 4 + 2]);
  for (const [what, v] of [['colour', tone], ['height', f.height], ['roughness', f.rough]]) {
    for (const [axis, dx, dy] of [['x', 1, 0], ['y', 0, 1]]) {
      const step = new Float64Array(S); // mean change from each line to the next; the last one crosses the border
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) step[dx ? x : y] += Math.abs(v[y * S + x] - v[((y + dy) % S) * S + ((x + dx) % S)]) / S;
      const inside = Math.max(...step.subarray(0, S - 1));
      assert.ok(step[S - 1] <= inside * 1.2, `${kind}: ${what} has a seam along ${axis} (${step[S - 1]} against ${inside})`);
    }
  }
  const n = TX.normalMap(f.height, S), r = TX.roughnessMap(f.rough, S);
  let nx = 0, ny = 0, bent = 0, mean = 0, spread = 0;
  for (let i = 0; i < n.length; i += 4) {
    const [x, y, z] = [n[i] / 127.5 - 1, n[i + 1] / 127.5 - 1, n[i + 2] / 127.5 - 1];
    assert.ok(Math.abs(Math.hypot(x, y, z) - 1) < 0.03, `${kind}: normals are unit length`);
    nx += x; ny += y; bent += Math.hypot(x, y);
  }
  const count = n.length / 4;
  const lean = kind === 'roof' ? 0.08 : 0.02; // roof tiles overlap: each lies tilted behind a sharp lip
  assert.ok(Math.abs(nx / count) < 0.02 && Math.abs(ny / count) < lean, `${kind}: normals average flat`);
  assert.ok(bent / count > 0.015, `${kind}: has relief`);
  for (let i = 1; i < r.length; i += 4) mean += r[i] / 255 / (r.length / 4);
  for (let i = 1; i < r.length; i += 4) spread += (r[i] / 255 - mean) ** 2 / (r.length / 4);
  assert.ok(Math.abs(mean - TX.ROUGH_MEAN) < 0.02, `${kind}: roughness averages out, so materials keep their own (${mean})`);
  assert.ok(Math.sqrt(spread) > 0.015, `${kind}: roughness varies`);
}

// a road is one long run of the same tile: patches in its sheen would repeat to the horizon in low sun
{
  const f = TX.SURFACE_PAINTERS.asphalt(S), B = 16, n = S / B, patch = new Float64Array(n * n);
  for (let i = 0; i < S * S; i++) patch[((i / S / B) | 0) * n + (((i % S) / B) | 0)] += f.rough[i] / (B * B);
  const mean = patch.reduce((a, b) => a + b, 0) / patch.length;
  const uneven = Math.sqrt(patch.reduce((a, b) => a + (b / mean - 1) ** 2, 0) / patch.length);
  assert.ok(uneven < 0.015, `asphalt: even sheen from afar (${uneven})`);
}

// parts wear their texture at real size, the grain along the longest side, whatever their shape
{
  const span = (g, k) => { const a = g.attributes.uv, v = Array.from({ length: a.count }, (_, i) => (k ? a.getY(i) : a.getX(i))); return Math.max(...v) - Math.min(...v); };
  const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-5, `${msg}: ${a}, wanted ${b}`);
  const M = mats();
  const wall = mesh(new THREE.PlaneGeometry(6, 2.4), M.paintGrey, null).geometry;
  near(span(wall, 0), 6 / SURFACES.paint.tile, 'wall width');
  near(span(wall, 1), 2.4 / SURFACES.paint.tile, 'wall height');
  const post = surfaceUV(new THREE.BoxGeometry(0.1, 2.2, 0.1), SURFACES.wood);
  near(span(post, 0), 2.2 / SURFACES.wood.tile, 'grain runs up a post');
  const slab = surfaceUV(new THREE.PlaneGeometry(10, 7.4).rotateX(-Math.PI / 2), SURFACES.slab);
  near(span(slab, 0), Math.round(10 / SURFACES.slab.tile), 'whole slab bays across');
  near(span(slab, 1), Math.round(7.4 / SURFACES.slab.tile), 'whole slab bays along');
  for (const g of [new THREE.CylinderGeometry(0.4, 0.4, 2, 12), new THREE.SphereGeometry(0.5, 8, 6)]) {
    const uv = surfaceUV(g, SURFACES.steel).attributes.uv;
    assert.ok(uv.array.every(Number.isFinite) && uv.count === uv.array.length / 2);
  }
}

// presets: full sets on high and medium, colour maps alone on low, nothing painted on the way down
{
  const M = mats(), mud = { value: 0 }, paint = machineMaterial(M.paintYellow, mud), bucket = machineMaterial(M.steelWorn);
  const surfaced = [...Object.values(M).filter((m) => m.isMaterial && m.userData.surface), paint, bucket];
  for (const name of ['paintYellow', 'paintOrange', 'paintWhite', 'paintRed', 'paintBlue', 'paintGrey', 'steel', 'steelDark', 'steelWorn', 'asphalt', 'concrete', 'concreteDark', 'wood', 'dirt', 'gravel']) {
    assert.ok(M[name].userData.surface, `${name} wears a surface`);
  }
  let painted = 0;
  const real = { ...TX.SURFACE_PAINTERS };
  for (const k in real) TX.SURFACE_PAINTERS[k] = (size) => { painted++; return real[k](size); };
  const check = (on) => {
    for (const m of surfaced) {
      const { rough, bump } = m.userData.surface;
      assert.ok(m.map.image.data && m.map.version > 0, 'colour is painted');
      assert.equal(!!m.normalMap, on);
      assert.equal(!!m.roughnessMap, on);
      if (on) assert.ok(m.normalMap.image.data && m.roughnessMap.image.data && m.normalScale.x === bump);
      assert.ok(Math.abs(m.roughness * (on ? TX.ROUGH_MEAN : 1) - rough) < 1e-9, 'same overall roughness on every preset');
    }
  };
  const world = { terrainMaterial: makeTerrainMaterial({}), tex: {} };
  const preset = (q) => { setSurfaceDetail(q !== 'low'); World.prototype.setQuality.call(world, q); };
  while (TX.paintNextSurface()); // what the boot does while the shaders compile
  preset('low');
  check(false);
  assert.ok(!('GROUND_DETAIL' in world.terrainMaterial.defines), 'low draws the ground from its colour maps');
  preset('high');
  check(true);
  assert.ok('GROUND_DETAIL' in world.terrainMaterial.defines && world.terrainMaterial.userData.tDirtN.value.image.data);
  painted = 0;
  let freed = 0;
  const { normalMap, map } = M.steel;
  const onNormal = () => freed++, onColour = () => assert.fail('the colour map stays');
  normalMap.addEventListener('dispose', onNormal);
  map.addEventListener('dispose', onColour);
  try {
    preset('medium');
    assert.equal(freed, 0, 'medium keeps the full set');
    preset('low');
    check(false);
    assert.equal(freed, 1, 'low frees the GPU copies it bypasses');
    // a metallic fleet colour bought on low carries over to high, and back to the standard finish
    const machine = { mud, livery: [M.paintYellow] };
    paintMachine(machine, { color: 0xd9a13a, metal: true });
    assert.deepEqual([paint.metalness, paint.roughness], [0.8, 0.28]);
    preset('high');
    assert.equal(paint.roughness, 0.28 / TX.ROUGH_MEAN);
    assert.equal(paint.color.getHex(), 0xd9a13a);
    paintMachine(machine);
    assert.equal(paint.color.getHex(), 0xf0b21a);
    check(true);
    assert.equal(M.steel.normalMap, normalMap);
    assert.equal(painted, 0, 'presets that were seen before switch without painting');
  } finally {
    normalMap.removeEventListener('dispose', onNormal);
    map.removeEventListener('dispose', onColour);
    Object.assign(TX.SURFACE_PAINTERS, real);
  }
}

// the shader patches still find every hook they replace in this three.js version
{
  const patched = (m, lib) => {
    const sh = { uniforms: {}, vertexShader: THREE.ShaderLib[lib].vertexShader, fragmentShader: THREE.ShaderLib[lib].fragmentShader };
    m.onBeforeCompile(sh);
    return sh.fragmentShader;
  };
  const ground = patched(makeTerrainMaterial({}), 'standard');
  for (const s of ['vec3 ground(', 'cd = ground(SOIL', 'float roughnessFactor = tRough', 'tN + tBump']) assert.ok(ground.includes(s), `ground shader: ${s}`);
  const paint = patched(machineMaterial(mats().paintYellow), 'physical');
  for (const s of ['gMudAmt * 0.9));\n#endif', 'clearcoatNormal = normalize(mix(']) assert.ok(paint.includes(s), `machine shader: ${s}`);
}

// the boot compiles the shader variants render() draws with, and leaves the renderer as it was
{
  let target = null, seen = null;
  const renderer = {
    toneMapping: THREE.ACESFilmicToneMapping,
    setRenderTarget: (t) => { target = t; },
    compileAsync() { seen = [target, this.toneMapping]; if (this.broken) throw new Error('no'); return Promise.resolve(); },
  };
  const post = new Post(renderer);
  post.setQuality('high');
  post.setSize(64, 32);
  post.compileAsync();
  assert.deepEqual(seen, [post.targets.scene, THREE.NoToneMapping]);
  assert.deepEqual([target, renderer.toneMapping], [null, THREE.ACESFilmicToneMapping]);
  renderer.broken = true;
  assert.throws(() => post.compileAsync());
  assert.deepEqual([target, renderer.toneMapping], [null, THREE.ACESFilmicToneMapping]);
  renderer.broken = false;
  post.setQuality('low');
  post.compileAsync();
  assert.deepEqual(seen, [null, THREE.ACESFilmicToneMapping], 'low draws straight to the canvas');
}
