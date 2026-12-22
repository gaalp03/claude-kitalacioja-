// Real grass blades around the camera: small patches of blades instanced over a grid of tiles,
// planted on the live height field (a float texture the vertex shader reads), thinned out with
// distance, swaying in the wind and pressed flat under machines and people.
import * as THREE from 'three';
import { MAT } from './terrain.js';
import { makeRng } from '../core/util.js';
import { FOLIAGE_TIME } from './foliage.js';

const TILE = 3; // metres per patch tile
const MAX_FLAT = 8;
const MAX_HOLES = 8;
const MAX_ROWS = 24; // of edited ground per frame: a whole lot at once would stop the picture

function patchGeometry(blades, segs, seed, widthMul) {
  const rng = makeRng(seed);
  const vpb = segs * 2 + 1;
  const shape = new Float32Array(blades * vpb * 2);
  const root = new Float32Array(blades * vpb * 2);
  const rnd = new Float32Array(blades * vpb * 4);
  const idx = [];
  for (let b = 0; b < blades; b++) {
    const x = rng() * TILE, z = rng() * TILE;
    const r = [rng(), rng() * Math.PI * 2, rng(), rng() * widthMul];
    const base = b * vpb;
    for (let v = 0; v < vpb; v++) {
      const k = base + v;
      const s = v < segs * 2 ? (v % 2 ? 1 : -1) : 0;
      const t = v < segs * 2 ? Math.floor(v / 2) / segs : 1;
      shape[k * 2] = s;
      shape[k * 2 + 1] = t;
      root[k * 2] = x;
      root[k * 2 + 1] = z;
      rnd.set(r, k * 4);
    }
    for (let sgm = 0; sgm < segs; sgm++) {
      const a = base + sgm * 2;
      if (sgm < segs - 1) idx.push(a, a + 1, a + 3, a, a + 3, a + 2);
      else idx.push(a, a + 1, a + 2);
    }
  }
  const g = new THREE.InstancedBufferGeometry();
  // position is required by three; the shader builds the real position from the attributes
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(blades * vpb * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(blades * vpb * 3), 3)); // keeps smooth shading on
  g.setAttribute('aShape', new THREE.BufferAttribute(shape, 2));
  g.setAttribute('aRoot', new THREE.BufferAttribute(root, 2));
  g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 4));
  g.setIndex(idx);
  return g;
}

export class GrassField {
  constructor(world, scene) {
    this.world = world;
    this.terrain = world.terrain;
    const T = this.terrain;
    this.N = T.N;
    this.data = new Float32Array(this.N * this.N * 4);
    this.tex = new THREE.DataTexture(this.data, this.N, this.N, THREE.RGBAFormat, THREE.FloatType);
    this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter;
    this.tex.generateMipmaps = false;
    this.fillRect(0, 0, this.N - 1, this.N - 1);
    this.tex.needsUpdate = true;
    this.dirty = null;
    this.dirtyTimer = 0;
    this.lastVersion = T.version;
    // hook the terrain's dirty marking so edited ground updates the grass too
    const mark = T.markDirty.bind(T);
    T.markDirty = (i0, j0, i1, j1) => {
      mark(i0, j0, i1, j1);
      const d = this.dirty;
      if (!d) this.dirty = [i0, j0, i1, j1];
      else {
        d[0] = Math.min(d[0], i0);
        d[1] = Math.min(d[1], j0);
        d[2] = Math.max(d[2], i1);
        d[3] = Math.max(d[3], j1);
      }
    };

    this.uniforms = {
      tGround: { value: this.tex },
      tGrass: { value: world.tex.grass },
      tMacro: { value: world.tex.macro },
      uGround: { value: new THREE.Vector4(T.half, T.cell, this.N, 0) },
      uCam: { value: new THREE.Vector3() },
      uTime: FOLIAGE_TIME,
      uFade: { value: new THREE.Vector2(26, 34) },
      uFlat: { value: Array.from({ length: MAX_FLAT }, () => new THREE.Vector4(0, 0, 0, 0)) },
      uHoles: { value: Array.from({ length: MAX_HOLES }, () => new THREE.Vector4(0, 0, 0, 0)) },
    };
    this.material = this.makeMaterial();
    this.lods = [
      { geo: patchGeometry(340, 3, 7, 1) },
      { geo: patchGeometry(64, 2, 8, 1.8) },
    ];
    this.meshes = this.lods.map((l, i) => {
      const cap = 900;
      const attr = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      attr.setUsage(THREE.DynamicDrawUsage);
      l.geo.setAttribute('aTile', attr);
      l.geo.instanceCount = 0;
      l.cap = cap;
      const m = new THREE.Mesh(l.geo, this.material);
      m.frustumCulled = false;
      m.receiveShadow = true;
      m.castShadow = false;
      m.renderOrder = 1;
      m.layers.set(1); // drawn after the ambient-occlusion pass (see Post.render)
      scene.add(m);
      return m;
    });
    this.frustum = new THREE.Frustum();
    this.projView = new THREE.Matrix4();
    // the tile lists only change when the camera moves or the ground is edited
    this.lastProjView = new THREE.Matrix4();
    this.tilesVersion = -1;
    this.sphere = new THREE.Sphere();
    this.enabled = true;
    this.radius = 34;
    this.near = 13;
    this.density = 1;
  }

  setQuality(q) {
    this.enabled = q !== 'low';
    this.radius = q === 'high' ? 34 : 24;
    this.near = q === 'high' ? 13 : 9;
    this.density = q === 'high' ? 1 : 0.6;
    this.uniforms.uFade.value.set(this.radius - 8, this.radius);
    for (const m of this.meshes) m.visible = this.enabled;
    this.tilesVersion = -1;
  }

  // height + grass density for a block of terrain vertices
  fillRect(i0, j0, i1, j1) {
    const T = this.terrain, N = this.N, h = T.h, h0 = T.h0, mat = T.mat, d = this.data;
    i0 = Math.max(0, i0);
    j0 = Math.max(0, j0);
    i1 = Math.min(N - 1, i1);
    j1 = Math.min(N - 1, j1);
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const k = j * N + i;
        let g = 0, n = 0;
        for (let dj = -1; dj <= 1; dj++) {
          const jj = j + dj;
          if (jj < 0 || jj >= N) continue;
          for (let di = -1; di <= 1; di++) {
            const ii = i + di;
            if (ii < 0 || ii >= N) continue;
            const kk = jj * N + ii;
            n++;
            if (mat[kk] === MAT.GRASS && Math.abs(h[kk] - h0[kk]) < 0.03) g++;
          }
        }
        // steep banks stay bare
        const il = i > 0 ? k - 1 : k, ir = i < N - 1 ? k + 1 : k, jd = j > 0 ? k - N : k, ju = j < N - 1 ? k + N : k;
        const slope = Math.hypot(h[ir] - h[il], h[ju] - h[jd]) / (4 * T.cell);
        d[k * 4] = h[k];
        d[k * 4 + 1] = (g / n) * (slope > 0.7 ? 0 : 1 - slope);
      }
    }
  }

  makeMaterial() {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78, metalness: 0, side: THREE.DoubleSide });
    const U = this.uniforms;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
attribute vec2 aShape; attribute vec2 aRoot; attribute vec4 aRand; attribute vec3 aTile;
uniform sampler2D tGround; uniform sampler2D tGrass; uniform sampler2D tMacro;
uniform vec4 uGround; uniform vec3 uCam; uniform float uTime; uniform vec2 uFade;
uniform vec4 uFlat[${MAX_FLAT}]; uniform vec4 uHoles[${MAX_HOLES}];
varying vec3 vGrassCol;
vec2 groundAt(vec2 xz) {
  vec2 f = (xz + uGround.x) / uGround.y;
  int n = int(uGround.z) - 2;
  ivec2 i = clamp(ivec2(floor(f)), ivec2(0), ivec2(n));
  vec2 t = clamp(f - vec2(i), 0.0, 1.0);
  vec2 a = texelFetch(tGround, i, 0).xy, b = texelFetch(tGround, i + ivec2(1, 0), 0).xy;
  vec2 c = texelFetch(tGround, i + ivec2(0, 1), 0).xy, d = texelFetch(tGround, i + ivec2(1, 1), 0).xy;
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}`,
        )
        .replace(
          '#include <beginnormal_vertex>',
          `vec2 gRoot = aTile.xy + aRoot;
vec2 gG = groundAt(gRoot);
float gDist = distance(gRoot, uCam.xz);
float gDens = gG.y;
for (int k = 0; k < ${MAX_HOLES}; k++) {
  vec4 H = uHoles[k];
  if (gRoot.x > H.x && gRoot.x < H.z && gRoot.y > H.y && gRoot.y < H.w) gDens = 0.0;
}
vec3 gMac = textureLod(tMacro, gRoot * 0.0105, 0.0).rgb;
vec3 gMac2 = textureLod(tMacro, gRoot * 0.047 + 0.31, 0.0).rgb;
float gDry = smoothstep(0.32, 0.7, gMac.r * 0.7 + gMac2.g * 0.3);
float gAlive = step(aRand.x, gDens * aTile.z * (0.55 + 0.45 * gMac2.b));
float gH = (0.17 + 0.3 * aRand.z) * (1.15 - 0.5 * gDry) * (0.55 + 0.45 * gDens) * gAlive;
gH *= 1.0 - smoothstep(uFade.x, uFade.y, gDist);
for (int k = 0; k < ${MAX_FLAT}; k++) {
  vec4 F = uFlat[k];
  float dd = distance(gRoot, F.xy);
  gH *= mix(1.0, 0.18 + 0.82 * smoothstep(F.z * 0.55, F.z, dd), F.w);
}
float gAng = aRand.y;
vec2 gFace = vec2(cos(gAng), sin(gAng));
vec2 gSide = vec2(-gFace.y, gFace.x);
float gWind = sin(uTime * 1.5 + gRoot.x * 0.31 + gRoot.y * 0.19) * 0.55 + sin(uTime * 2.9 + gRoot.x * 0.83 - gRoot.y * 0.57) * 0.25;
float gGust = sin(uTime * 0.84 + dot(gRoot, vec2(0.18, 0.11)));
gWind += 0.52 * gGust;
vec2 gLean = gFace * (aRand.w - 0.5) * 0.7 + vec2(0.82, 0.3) * (0.18 + 0.32 * gWind);
float gT = aShape.y;
vec3 objectNormal = normalize(vec3(gFace.x * 0.35, 1.0, gFace.y * 0.35));
// colour: the ground's own grass colour at the root, darker at the base, sunlit tips
vec3 gCol = textureLod(tGrass, gRoot * 0.34, 3.0).rgb;
gCol *= mix(vec3(0.76, 0.88, 0.66), vec3(1.22, 1.08, 0.74), gDry);
gCol *= 0.8 + 0.34 * gMac2.b + 0.12 * gMac.g;
vGrassCol = gCol * mix(0.56, 1.24 + 0.14 * gWind, gT) * (0.9 + 0.2 * aRand.z) + vec3(0.03, 0.025, 0.0) * gT * gDry;
#ifdef USE_TANGENT
vec3 objectTangent = vec3(1.0, 0.0, 0.0);
#endif`,
        )
        .replace(
          '#include <begin_vertex>',
          `float gW = (0.018 + 0.014 * aRand.w) * (1.0 - gT * 0.82) * (gH > 0.0 ? 1.0 : 0.0);
vec3 transformed;
transformed.xz = gRoot + gSide * gW * aShape.x + gLean * gH * gT * gT;
transformed.y = gG.x + gH * gT * (1.0 - 0.22 * gT * dot(gLean, gLean)) - 0.02;`,
        );
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vGrassCol;')
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vGrassCol;')
        .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
    };
    return m;
  }

  // flatteners: [{x, z, r}] (machines, the player); holes: [{x0, z0, x1, z1}] (building plots)
  setFlatteners(list) {
    const F = this.uniforms.uFlat.value;
    for (let i = 0; i < MAX_FLAT; i++) {
      const f = list[i];
      if (f) F[i].set(f.x, f.z, f.r, 1);
      else F[i].set(0, 0, 0, 0);
    }
  }
  setHoles(list) {
    const H = this.uniforms.uHoles.value;
    for (let i = 0; i < MAX_HOLES; i++) {
      const h = list[i];
      if (h) H[i].set(h.x0, h.z0, h.x1, h.z1);
      else H[i].set(0, 0, 0, 0);
    }
  }

  update(dt, camera) {
    this.sent = false; // = edited ground went to the GPU in this frame
    if (!this.enabled) return;
    const T = this.terrain;
    // refresh edited ground a few times a second
    this.dirtyTimer -= dt;
    if (this.dirty && this.dirtyTimer <= 0) {
      const [i0, j0, i1, j1] = this.dirty;
      const rest = j0 + MAX_ROWS;
      this.dirty = rest <= j1 ? [i0, rest, i1, j1] : null;
      if (!this.dirty) this.dirtyTimer = 0.15;
      const a = Math.max(0, j0 - 2), b = Math.min(this.N - 1, Math.min(j1, rest - 1) + 2);
      const l = Math.max(0, i0 - 2), r = Math.min(this.N - 1, i1 + 2);
      this.fillRect(l, a, r, b);
      for (let j = a; j <= b; j++) this.tex.addUpdateRange((j * this.N + l) * 4, (r - l + 1) * 4);
      this.tex.needsUpdate = this.sent = true;
    }
    const cam = camera.position;
    this.uniforms.uCam.value.copy(cam);
    this.projView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (this.tilesVersion === T.version && this.projView.equals(this.lastProjView)) return;
    this.tilesVersion = T.version;
    this.lastProjView.copy(this.projView);
    this.frustum.setFromProjectionMatrix(this.projView);
    const R = this.radius, lim = T.half - 0.5;
    const i0 = Math.floor((cam.x - R) / TILE), i1 = Math.floor((cam.x + R) / TILE);
    const j0 = Math.floor((cam.z - R) / TILE), j1 = Math.floor((cam.z + R) / TILE);
    const near = this.lods[0], far = this.lods[1];
    const na = near.geo.attributes.aTile, fa = far.geo.attributes.aTile;
    let nn = 0, nf = 0;
    const camH = cam.y - T.heightAt(cam.x, cam.z);
    if (camH < 60) {
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const x = i * TILE, z = j * TILE;
          if (x < -lim || z < -lim || x + TILE > lim || z + TILE > lim) continue;
          const cx = x + TILE / 2, cz = z + TILE / 2;
          const d = Math.hypot(cx - cam.x, cz - cam.z);
          if (d > R + TILE) continue;
          this.sphere.center.set(cx, T.heightAt(cx, cz) + 0.3, cz);
          this.sphere.radius = TILE * 0.75 + 0.6;
          if (!this.frustum.intersectsSphere(this.sphere)) continue;
          if (d < this.near && nn < near.cap) {
            const keep = this.density * (d < this.near - 4 ? 1 : 1 - ((d - (this.near - 4)) / 4) * 0.62);
            na.array[nn * 3] = x;
            na.array[nn * 3 + 1] = z;
            na.array[nn * 3 + 2] = keep;
            nn++;
          } else if (nf < far.cap) {
            fa.array[nf * 3] = x;
            fa.array[nf * 3 + 1] = z;
            fa.array[nf * 3 + 2] = Math.min(1, this.density * 1.25);
            nf++;
          }
        }
      }
    }
    near.geo.instanceCount = nn;
    far.geo.instanceCount = nf;
    na.clearUpdateRanges();
    na.addUpdateRange(0, Math.max(3, nn * 3));
    na.needsUpdate = true;
    fa.clearUpdateRanges();
    fa.addUpdateRange(0, Math.max(3, nf * 3));
    fa.needsUpdate = true;
    this.meshes[0].visible = nn > 0;
    this.meshes[1].visible = nf > 0;
  }
}
