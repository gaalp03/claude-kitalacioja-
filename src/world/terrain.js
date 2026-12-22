import { FOLIAGE_TIME } from './foliage.js';
// Deformable height-field terrain: the ground you dig, pile, haul and level.
// One grid of heights (0.5 m cells) drawn as chunk meshes that are rebuilt only where they change.
import * as THREE from 'three';
import { clamp } from '../core/util.js';

export const MAT = { GRASS: 0, DIRT: 1, GRAVEL: 2, BASE: 3, SAND: 4 };

const CHUNK = 64; // cells per chunk side
const STRIDE = 10; // floats per vertex: position 3, normal 3, splat 4
export const LOW_SUN = 0.5; // height over distance of the lowest sun of all looks (checked in tools/mobile-test.mjs)

export class Terrain {
  constructor(size = 224, cell = 0.5) {
    this.size = size;
    this.cell = cell;
    this.half = size / 2;
    this.N = Math.round(size / cell) + 1;
    const n = this.N * this.N;
    this.h = new Float32Array(n);
    this.h0 = new Float32Array(n);
    this.hard = new Uint8Array(n); // 1 = cannot be dug below `floor` (roads, slabs, plant yards)
    this.floor = new Float32Array(n).fill(-1e9);
    this.mat = new Uint8Array(n);
    this.mat0 = new Uint8Array(n);
    this.chunks = [];
    this.cps = Math.ceil((this.N - 1) / CHUNK);
    this.dirty = new Set();
    this.cellArea = cell * cell;
    this.version = 0;
    this.listeners = [];
  }

  gi(x) {
    return (x + this.half) / this.cell;
  }
  wx(i) {
    return i * this.cell - this.half;
  }
  idx(i, j) {
    return j * this.N + i;
  }
  inside(i, j) {
    return i >= 0 && j >= 0 && i < this.N && j < this.N;
  }

  generate(fn) {
    const N = this.N;
    const out = { h: 0, mat: 0, hard: 0, floor: null };
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        out.h = 0;
        out.mat = MAT.GRASS;
        out.hard = 0;
        out.floor = null;
        fn(this.wx(i), this.wx(j), out);
        const k = j * N + i;
        this.h[k] = this.h0[k] = out.h;
        this.mat[k] = this.mat0[k] = out.mat;
        this.hard[k] = out.hard;
        this.floor[k] = out.hard ? (out.floor !== null ? out.floor : out.h) : -1e9;
      }
    }
  }

  heightAt(x, z) {
    const N = this.N;
    let fi = (x + this.half) / this.cell, fj = (z + this.half) / this.cell;
    fi = clamp(fi, 0, N - 1.001);
    fj = clamp(fj, 0, N - 1.001);
    const i = fi | 0, j = fj | 0;
    const tx = fi - i, tz = fj - j;
    const k = j * N + i;
    const h = this.h;
    const a = h[k], b = h[k + 1], c = h[k + N], d = h[k + N + 1];
    return a + (b - a) * tx + (c - a) * tz + (a - b - c + d) * tx * tz;
  }

  // how far the ground is piled up here (negative: dug out)
  raisedAt(x, z) {
    return this.heightAt(x, z) - this.h0[this.idx(Math.round(this.gi(x)), Math.round(this.gi(z)))];
  }

  normalAt(x, z, out = new THREE.Vector3()) {
    const e = this.cell;
    const hl = this.heightAt(x - e, z), hr = this.heightAt(x + e, z);
    const hd = this.heightAt(x, z - e), hu = this.heightAt(x, z + e);
    out.set(hl - hr, 2 * e, hd - hu).normalize();
    return out;
  }

  matAt(x, z) {
    const i = Math.round(this.gi(x)), j = Math.round(this.gi(z));
    if (!this.inside(i, j)) return MAT.GRASS;
    return this.mat[this.idx(i, j)];
  }
  hardAt(x, z) {
    const i = Math.round(this.gi(x)), j = Math.round(this.gi(z));
    if (!this.inside(i, j)) return 1;
    return this.hard[this.idx(i, j)];
  }

  // ---------- rendering ----------
  buildMeshes(material, parent) {
    const verts = CHUNK + 1;
    const idx = [];
    for (let j = 0; j < CHUNK; j++) {
      for (let i = 0; i < CHUNK; i++) {
        const a = j * verts + i, b = a + 1, c = a + verts, d = c + 1;
        // alternate the diagonal for a less regular look
        if ((i + j) & 1) idx.push(a, c, b, b, c, d);
        else idx.push(a, c, d, a, d, b);
      }
    }
    const index = new THREE.BufferAttribute(new Uint16Array(idx), 1);
    // half-resolution index for distant chunks (same vertices, every other row/column)
    const half = [];
    for (let j = 0; j < CHUNK; j += 2) {
      for (let i = 0; i < CHUNK; i += 2) {
        const a = j * verts + i, b = a + 2, c = a + verts * 2, d = c + 2;
        half.push(a, c, d, a, d, b);
      }
    }
    this.indexFull = index;
    this.indexHalf = new THREE.BufferAttribute(new Uint16Array(half), 1);
    for (let cj = 0; cj < this.cps; cj++) {
      for (let ci = 0; ci < this.cps; ci++) {
        const g = new THREE.BufferGeometry();
        // one buffer for all: every buffer that changes can make the GPU queue wait
        const data = new THREE.InterleavedBuffer(new Float32Array(verts * verts * STRIDE), STRIDE);
        g.setAttribute('position', new THREE.InterleavedBufferAttribute(data, 3, 0));
        g.setAttribute('normal', new THREE.InterleavedBufferAttribute(data, 3, 3));
        g.setAttribute('splat', new THREE.InterleavedBufferAttribute(data, 4, 6));
        g.setIndex(index);
        const mesh = new THREE.Mesh(g, material);
        mesh.receiveShadow = true;
        mesh.matrixAutoUpdate = false;
        mesh.userData.ci = ci;
        mesh.userData.cj = cj;
        parent.add(mesh);
        this.chunks.push(mesh);
        this._fillChunk(mesh, true);
      }
    }
  }

  _fillChunk(mesh, full) {
    const { ci, cj } = mesh.userData;
    const N = this.N, verts = CHUNK + 1, cell = this.cell;
    const g = mesh.geometry;
    const data = g.attributes.position.data, d = data.array;
    const h = this.h, h0 = this.h0, mat = this.mat;
    const i0 = ci * CHUNK, j0 = cj * CHUNK;
    let minY = Infinity, maxY = -Infinity, rise = 0;
    for (let vj = 0; vj < verts; vj++) {
      const j = Math.min(j0 + vj, N - 1);
      for (let vi = 0; vi < verts; vi++) {
        const i = Math.min(i0 + vi, N - 1);
        const k = j * N + i;
        const v = (vj * verts + vi) * STRIDE;
        const y = h[k];
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (full) {
          d[v] = i * cell - this.half;
          d[v + 2] = j * cell - this.half;
        }
        d[v + 1] = y;
        const il = i > 0 ? k - 1 : k, ir = i < N - 1 ? k + 1 : k;
        const jd = j > 0 ? k - N : k, ju = j < N - 1 ? k + N : k;
        let nx = h[il] - h[ir], ny = 2 * cell, nz = h[jd] - h[ju];
        rise = Math.max(rise, Math.abs(h[ir] - y), Math.abs(h[ju] - y));
        const l = 1 / Math.hypot(nx, ny, nz);
        d[v + 3] = nx * l;
        d[v + 4] = ny * l;
        d[v + 5] = nz * l;
        // material weights blurred over the 3x3 neighbourhood
        let wg = 0, wd = 0, wv = 0;
        for (let dj = -1; dj <= 1; dj++) {
          const jj = j + dj;
          if (jj < 0 || jj >= N) continue;
          for (let di = -1; di <= 1; di++) {
            const ii = i + di;
            if (ii < 0 || ii >= N) continue;
            const m = mat[jj * N + ii];
            if (m === MAT.GRASS) wg++;
            else if (m === MAT.DIRT) wd++;
            else if (m === MAT.GRAVEL) wv++;
            else if (m === MAT.SAND) { wd += 0.4; wv += 0.6; }
            else { wv += 0.55; wd += 0.45; }
          }
        }
        const sum = wg + wd + wv || 1;
        d[v + 6] = wg / sum;
        d[v + 7] = wd / sum;
        const moved = y - h0[k];
        d[v + 8] = moved > 0 ? Math.min(1, moved) : 0; // raised (spoil heaps)
        d[v + 9] = moved < 0 ? Math.min(1, -moved) : 0; // lowered (fresh cut)
      }
    }
    data.needsUpdate = true;
    // The shadow map holds the faces turned away from the sun. Ground gentler than the lowest sun has none:
    // only chunks with a pit, a heap or a bank are drawn there (steepest possible face: rise both ways).
    mesh.castShadow = rise * Math.SQRT2 > LOW_SUN * cell;
    const x0 = i0 * cell - this.half, z0 = j0 * cell - this.half, s = CHUNK * cell;
    if (!g.boundingBox) g.boundingBox = new THREE.Box3();
    g.boundingBox.min.set(x0, minY - 0.1, z0);
    g.boundingBox.max.set(x0 + s, maxY + 0.1, z0 + s);
    if (!g.boundingSphere) g.boundingSphere = new THREE.Sphere();
    g.boundingBox.getBoundingSphere(g.boundingSphere);
  }

  // pick full or half resolution per chunk from the camera distance
  updateLod(cam, far = 75) {
    const f2 = far * far;
    for (const m of this.chunks) {
      const bs = m.geometry.boundingSphere;
      if (!bs) continue;
      const dx = bs.center.x - cam.x, dz = bs.center.z - cam.z;
      const d2 = Math.max(0, Math.hypot(dx, dz) - bs.radius * 0.7) ** 2;
      const want = d2 > f2 ? this.indexHalf : this.indexFull;
      if (m.geometry.index !== want) m.geometry.setIndex(want);
    }
  }

  markDirty(i0, j0, i1, j1) {
    const a = Math.max(0, Math.floor((i0 - 1) / CHUNK)), b = Math.min(this.cps - 1, Math.floor((i1 + 1) / CHUNK));
    const c = Math.max(0, Math.floor((j0 - 1) / CHUNK)), d = Math.min(this.cps - 1, Math.floor((j1 + 1) / CHUNK));
    for (let cj = c; cj <= d; cj++) for (let ci = a; ci <= b; ci++) this.dirty.add(cj * this.cps + ci);
    this.version++;
  }

  // true = there was something to send to the GPU
  flush(max = 8) {
    if (!this.dirty.size) return false;
    let n = 0;
    for (const key of this.dirty) {
      this._fillChunk(this.chunks[key], false);
      this.dirty.delete(key);
      if (++n >= max) break;
    }
    return true;
  }

  // ---------- editing ----------
  // Lower the ground under a set of spheres (the bucket shell).
  // capacity: how much the bucket can still take; anything beyond is not removed.
  // dry = true only measures: out.want (m³ of ground inside the spheres) and out.hardPen
  // (how far the spheres reach into ground that cannot be dug).
  carveSpheres(spheres, capacity, out = {}, dry = false) {
    const N = this.N, cell = this.cell, h = this.h;
    out.removed = 0;
    out.want = 0;
    out.hardPen = 0;
    let i0 = N, j0 = N, i1 = -1, j1 = -1;
    const best = this._best || (this._best = new Map());
    best.clear();
    let hardPen = 0;
    for (const s of spheres) {
      const r = s.r;
      const ci = this.gi(s.x), cj = this.gi(s.z), rc = r / cell;
      const a = Math.max(0, Math.floor(ci - rc)), b = Math.min(N - 1, Math.ceil(ci + rc));
      const c = Math.max(0, Math.floor(cj - rc)), d = Math.min(N - 1, Math.ceil(cj + rc));
      for (let j = c; j <= d; j++) {
        for (let i = a; i <= b; i++) {
          const dx = this.wx(i) - s.x, dz = this.wx(j) - s.z;
          const d2 = dx * dx + dz * dz;
          if (d2 > r * r) continue;
          let bottom = s.y - Math.sqrt(r * r - d2);
          const k = j * N + i;
          const fl = this.floor[k];
          if (bottom < fl) {
            hardPen += Math.min(h[k], fl) - bottom > 0 ? (Math.min(h[k], fl) - bottom) : 0;
            bottom = fl;
          }
          if (h[k] > bottom + 0.002) {
            const prev = best.get(k);
            if (prev === undefined || bottom < prev) best.set(k, bottom);
          }
        }
      }
    }
    out.hardPen = hardPen * this.cellArea;
    let want = 0;
    for (const [k, b] of best) want += (h[k] - b) * this.cellArea;
    out.want = want;
    if (dry || want <= 1e-6) return out;
    const scale = capacity >= want ? 1 : Math.max(0, capacity / want);
    if (scale <= 0) return out;
    for (const [k, b] of best) {
      const dh = (h[k] - b) * scale;
      h[k] -= dh;
      out.removed += dh * this.cellArea;
      if (this.mat[k] === MAT.GRASS) this.mat[k] = MAT.DIRT;
      const i = k % N, j = (k / N) | 0;
      if (i < i0) i0 = i;
      if (i > i1) i1 = i;
      if (j < j0) j0 = j;
      if (j > j1) j1 = j;
    }
    this.markDirty(i0, j0, i1, j1);
    this._relaxRect(i0 - 2, j0 - 2, i1 + 2, j1 + 2, 2, 0.42);
    return out;
  }

  // Add material at a point, cone shaped, then let it slump to its angle of repose.
  deposit(x, z, volume, radius = 0.7, mat = MAT.DIRT) {
    const N = this.N, cell = this.cell, h = this.h;
    const ci = this.gi(x), cj = this.gi(z), rc = radius / cell;
    const a = Math.max(0, Math.floor(ci - rc)), b = Math.min(N - 1, Math.ceil(ci + rc));
    const c = Math.max(0, Math.floor(cj - rc)), d = Math.min(N - 1, Math.ceil(cj + rc));
    let wsum = 0;
    for (let j = c; j <= d; j++) {
      for (let i = a; i <= b; i++) {
        const dd = Math.hypot(this.wx(i) - x, this.wx(j) - z);
        if (dd < radius) wsum += 1 - dd / radius;
      }
    }
    if (wsum <= 0) {
      const i = clamp(Math.round(ci), 0, N - 1), j = clamp(Math.round(cj), 0, N - 1);
      h[j * N + i] += volume / this.cellArea;
      this.mat[j * N + i] = mat;
      this.markDirty(i, j, i, j);
      return;
    }
    const per = volume / this.cellArea / wsum;
    for (let j = c; j <= d; j++) {
      for (let i = a; i <= b; i++) {
        const dd = Math.hypot(this.wx(i) - x, this.wx(j) - z);
        if (dd >= radius) continue;
        const k = j * N + i;
        h[k] += per * (1 - dd / radius);
        this.mat[k] = mat;
      }
    }
    this.markDirty(a, c, b, d);
    this._relaxRect(a - 3, c - 3, b + 3, d + 3, 4, mat === MAT.GRAVEL ? 0.36 : 0.4);
  }

  // Thermal erosion: material above the talus slope slides to its neighbours (mass conserving).
  _relaxRect(i0, j0, i1, j1, iters, talus) {
    const N = this.N, h = this.h, floor = this.floor, mat = this.mat;
    i0 = Math.max(1, i0); j0 = Math.max(1, j0);
    i1 = Math.min(N - 2, i1); j1 = Math.min(N - 2, j1);
    const td = talus * Math.SQRT2;
    const offs = [1, -1, N, -N, N + 1, N - 1, -N + 1, -N - 1];
    let mi0 = i1, mj0 = j1, mi1 = i0, mj1 = j0, moved = false;
    for (let it = 0; it < iters; it++) {
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const k = j * N + i;
          const room = h[k] - floor[k];
          if (room <= 0.001) continue;
          for (let o = 0; o < 8; o++) {
            const n = k + offs[o];
            const d = h[k] - h[n];
            const t = o < 4 ? talus : td;
            if (d > t) {
              const m = Math.min((d - t) * (o < 4 ? 0.2 : 0.1), h[k] - floor[k]);
              if (m <= 0) break;
              h[k] -= m;
              h[n] += m;
              if (mat[n] === MAT.GRASS || m > 0.01) mat[n] = mat[k] === MAT.GRASS ? MAT.DIRT : mat[k];
              moved = true;
              if (i < mi0) mi0 = i;
              if (i > mi1) mi1 = i;
              if (j < mj0) mj0 = j;
              if (j > mj1) mj1 = j;
            }
          }
        }
      }
    }
    if (moved) this.markDirty(mi0 - 1, mj0 - 1, mi1 + 1, mj1 + 1);
    return moved;
  }

  relaxAround(x, z, r, iters = 3, talus = 0.42) {
    const ci = this.gi(x), cj = this.gi(z), rc = r / this.cell;
    return this._relaxRect(Math.floor(ci - rc), Math.floor(cj - rc), Math.ceil(ci + rc), Math.ceil(cj + rc), iters, talus);
  }

  // Set a rectangle to an exact level (used when the crew grades a pit floor or landscapes a yard).
  levelRect(x0, z0, x1, z1, fn) {
    const N = this.N;
    const i0 = clamp(Math.floor(this.gi(x0)), 0, N - 1), i1 = clamp(Math.ceil(this.gi(x1)), 0, N - 1);
    const j0 = clamp(Math.floor(this.gi(z0)), 0, N - 1), j1 = clamp(Math.ceil(this.gi(z1)), 0, N - 1);
    // Restoring a lot often changes only a strip near the slab. Only send
    // chunks and grass texels covering changed surface samples.
    let left = N, top = N, right = -1, bottom = -1;
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const k = j * N + i, height = this.h[k], material = this.mat[k];
        fn(k, this.wx(i), this.wx(j));
        if (height === this.h[k] && material === this.mat[k]) continue;
        left = Math.min(left, i);
        right = Math.max(right, i);
        top = Math.min(top, j);
        bottom = j;
      }
    }
    if (right >= 0) this.markDirty(left, top, right, bottom);
  }

  // Sum over a world rectangle (axis aligned).
  forRect(x0, z0, x1, z1, fn) {
    const N = this.N;
    const i0 = clamp(Math.ceil(this.gi(x0)), 0, N - 1), i1 = clamp(Math.floor(this.gi(x1)), 0, N - 1);
    const j0 = clamp(Math.ceil(this.gi(z0)), 0, N - 1), j1 = clamp(Math.floor(this.gi(z1)), 0, N - 1);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * N + i, this.wx(i), this.wx(j));
  }

  // ---------- persistence: only the cells that differ from the generated ground ----------
  serialize() {
    const n = this.h.length;
    const parts = [];
    let k = 0;
    while (k < n) {
      if (Math.abs(this.h[k] - this.h0[k]) < 0.005 && this.mat[k] === this.mat0[k]) { k++; continue; }
      const start = k;
      const vals = [];
      while (k < n && (Math.abs(this.h[k] - this.h0[k]) >= 0.005 || this.mat[k] !== this.mat0[k]) && vals.length < 4000) {
        vals.push(Math.round((this.h[k] - this.h0[k]) * 100), this.mat[k]);
        k++;
      }
      parts.push(start, vals.length / 2, ...vals);
    }
    const arr = new Int16Array(parts.length * 2);
    // start indexes can exceed int16, store as two halves
    let p = 0;
    for (let q = 0; q < parts.length;) {
      const start = parts[q++], len = parts[q++];
      arr[p++] = start & 0xffff;
      arr[p++] = (start >>> 16) & 0xffff;
      arr[p++] = len;
      for (let t = 0; t < len; t++) {
        arr[p++] = parts[q++];
        arr[p++] = parts[q++];
      }
    }
    const bytes = new Uint8Array(arr.buffer, 0, p * 2);
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }

  deserialize(str) {
    if (!str) return;
    try {
      const bin = atob(str);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const arr = new Int16Array(bytes.buffer, 0, bytes.length >> 1);
      let p = 0;
      while (p < arr.length) {
        const start = (arr[p++] & 0xffff) | ((arr[p++] & 0xffff) << 16);
        const len = arr[p++];
        for (let t = 0; t < len; t++) {
          const k = start + t;
          const dh = arr[p++], m = arr[p++];
          if (k >= 0 && k < this.h.length) {
            this.h[k] = this.h0[k] + dh / 100;
            this.mat[k] = m;
          }
        }
      }
      for (const c of this.chunks) this._fillChunk(c, false);
    } catch (e) {
      console.warn('terrain restore failed', e);
    }
  }
}

// Terrain material: MeshStandardMaterial with a splat blend of grass, soil and gravel, bare soil on
// steep banks and darker, freshly moved soil. A texture is only read where its layer shows, and from
// the side on banks, so pit walls and heaps do not smear. With GROUND_DETAIL (every preset but low,
// see World.setQuality) soil and gravel are normal mapped, their relief decides which layer wins
// along a border and fresh soil has a damp sheen.
export function makeTerrainMaterial(tex) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, metalness: 0 });
  const U = Object.assign(mat.userData, {
    tGrass: { value: tex.grass }, tDirt: { value: tex.dirt }, tGravel: { value: tex.gravel }, tMacro: { value: tex.macro },
    tDirtN: { value: null }, tGravelN: { value: null },
    uPit: { value: new THREE.Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 },
    uLot: { value: new THREE.Vector4() }, uLotOn: { value: 0 },
  });
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, U);
    shader.uniforms.uCloudTime = FOLIAGE_TIME;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uCloudTime; varying float vCloudShade;\nattribute vec4 splat;\nvarying vec4 vSplat;\nvarying vec3 vTPos;\nvarying vec3 vTNor;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSplat = splat;\nvTPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvTNor = normal;\nvec2 drift = vTPos.xz + uCloudTime * vec2(1.35, 0.52);\nvCloudShade = smoothstep(0.15, 1.8, sin(dot(drift, vec2(0.095, 0.041))) + sin(dot(drift, vec2(-0.044, 0.13))));');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
varying float vCloudShade;
uniform sampler2D tGrass; uniform sampler2D tDirt; uniform sampler2D tGravel; uniform sampler2D tMacro;
uniform vec4 uPit; uniform float uPitY; uniform float uPitOn; uniform vec4 uLot; uniform float uLotOn;
varying vec4 vSplat; varying vec3 vTPos; varying vec3 vTNor;
#ifdef GROUND_DETAIL
uniform sampler2D tDirtN; uniform sampler2D tGravelN;
vec3 tBump; float tRough;
#define SOIL tDirt, tDirtN
#define STONES tGravel, tGravelN
#else
#define SOIL tDirt
#define STONES tGravel
#endif
// Two copies of a ground texture trade places in patches (m), so no repeat shows: one lies flat, the
// other is turned and larger or, on a bank, projected from the side. The position steps (dx, dy) come
// from outside, so this can run in a branch. s = bump in world space, relief.
const mat2 TURN = mat2(-0.4, -0.75, 0.75, -0.4);
vec3 ground(sampler2D tc,
#ifdef GROUND_DETAIL
  sampler2D tn,
#endif
  float k, vec3 dx, vec3 dy, vec3 n, float m, inout vec4 s) {
  float tilt = 1.0 - n.y;
  bool bank = tilt > 0.13, east = abs(n.x) > abs(n.z);
  vec2 p = vTPos.xz * k, px = dx.xz * k, py = dy.xz * k, q, qx, qy;
  if (bank) {
    q = (east ? vTPos.zy : vTPos.xy) * k; qx = (east ? dx.zy : dx.xy) * k; qy = (east ? dy.zy : dy.xy) * k;
    m = smoothstep(0.13, 0.3, tilt);
  } else {
    q = TURN * p; qx = TURN * px; qy = TURN * py;
    m = smoothstep(0.35, 0.65, m) * smoothstep(0.13, 0.05, tilt);
  }
#ifdef GROUND_DETAIL
  vec4 a = textureGrad(tn, p, px, py), b = textureGrad(tn, q, qx, qy);
  vec2 g = b.xy * 2.0 - 1.0;
  if (!bank) g = g * TURN;
  m = smoothstep(0.3, 0.7, m + (b.a - a.a) * 0.3);
  s = mix(vec4(a.x * 2.0 - 1.0, 0.0, a.y * 2.0 - 1.0, a.a), vec4(!bank ? vec3(g.x, 0.0, g.y) : east ? vec3(0.0, g.y, g.x) : vec3(g, 0.0), b.a), m);
#endif
  return mix(textureGrad(tc, p, px, py).rgb, textureGrad(tc, q, qx, qy).rgb, m);
}`)
      .replace('#include <map_fragment>', `
vec3 tdx = dFdx(vTPos), tdy = dFdy(vTPos), tN = normalize(vTNor);
vec2 tp = vTPos.xz, tpx = tdx.xz, tpy = tdy.xz;
// large-scale variation: lush and dry meadow patches, darker clumps, so the tiling disappears
vec3 mac = texture2D(tMacro, tp * 0.0105).rgb;
vec3 mac2 = texture2D(tMacro, tp * 0.047 + 0.31).rgb;
vec3 tW = vec3(vSplat.r, vSplat.g, max(0.0, 1.0 - vSplat.r - vSplat.g));
float tMoved = clamp((vSplat.b + vSplat.a) * 1.6, 0.0, 0.75);
float steep = smoothstep(0.18, 0.42, 1.0 - tN.y);
tW.r *= 1.0 - steep;
tW.g += steep * 0.9 * (1.0 - tW.b);
vec3 cg = vec3(0.0), cd = vec3(0.0), cv = vec3(0.0), hgt = vec3(0.0);
vec4 sd = vec4(0.0, 0.0, 0.0, 0.5), sv = sd;
if (tW.r > 0.08) {
  const mat2 WIDE = mat2(0.061, 0.035, -0.035, 0.061);
  cg = mix(textureGrad(tGrass, tp * 0.34, tpx * 0.34, tpy * 0.34).rgb, textureGrad(tGrass, WIDE * tp, WIDE * tpx, WIDE * tpy).rgb, 0.4);
  cg *= mix(vec3(0.76, 0.88, 0.66), vec3(1.22, 1.08, 0.74), smoothstep(0.32, 0.7, mac.r * 0.7 + mac2.g * 0.3));
  cg *= 0.8 + 0.34 * mac2.b + 0.12 * mac.g;
  hgt.r = dot(cg, vec3(0.33));
}
if (tW.g > 0.08) {
  cd = ground(SOIL, 1.0 / 3.0, tdx, tdy, tN, mac2.r, sd) * (0.88 + 0.24 * mac2.g);
  hgt.g = 0.2 + (sd.w - 0.5) * 0.7;
}
if (tW.b > 0.08) {
  cv = ground(STONES, 1.0 / 2.3, tdx, tdy, tN, mac2.g, sv) * (0.86 + 0.28 * mac2.r);
  hgt.b = 0.25 + (sv.w - 0.5) * 0.7;
}
// sharpen the transitions, whatever stands proud wins
tW = pow(max(tW, 0.0001) * (0.6 + hgt), vec3(3.0));
tW /= (tW.r + tW.g + tW.b);
vec3 groundCol = cg * tW.r + cd * tW.g + cv * tW.b;
groundCol *= 1.0 - tMoved * 0.42;
#ifdef GROUND_DETAIL
if (tW.r > 0.92) sd.xz = textureGrad(tDirtN, tp / 3.0, tpx / 3.0, tpy / 3.0).xy * 2.0 - 1.0; // lumpy turf
tBump = sd.xyz * (tW.g + tW.r * 0.3) + sv.xyz * tW.b;
tRough = 0.97 - tW.g * tMoved * (0.46 - sd.w * 0.3) - tW.b * sv.w * 0.1;
#endif
// job overlays: pit to dig (orange hatch above target, green when deep enough) and spoil to clear
if (uPitOn > 0.5 && vTPos.x > uPit.x && vTPos.x < uPit.z && vTPos.z > uPit.y && vTPos.z < uPit.w) {
  float hatch = step(0.5, fract((vTPos.x + vTPos.z) * 1.1));
  float edge = min(min(vTPos.x - uPit.x, uPit.z - vTPos.x), min(vTPos.z - uPit.y, uPit.w - vTPos.z));
  float above = vTPos.y - uPitY;
  if (above > 0.06) groundCol = mix(groundCol, mix(vec3(1.0, 0.55, 0.1), vec3(1.0, 0.75, 0.2), hatch), 0.16 + 0.14 * hatch * smoothstep(0.06, 0.4, above));
  else groundCol = groundCol * vec3(0.92, 1.42, 0.8) + vec3(0.004, 0.011, 0.002); // shifts the soil's own colour: a finished pit still looks dug
  groundCol = mix(groundCol, vec3(0.97, 0.96, 0.9), (1.0 - smoothstep(0.08, 0.16, edge)) * 0.9);
}
if (uLotOn > 0.5 && vTPos.x > uLot.x && vTPos.x < uLot.z && vTPos.z > uLot.y && vTPos.z < uLot.w) {
  float raised = smoothstep(0.06, 0.25, vSplat.b);
  float hatch2 = step(0.5, fract((vTPos.x - vTPos.z) * 1.1));
  groundCol = mix(groundCol, mix(vec3(0.95, 0.2, 0.15), vec3(1.0, 0.45, 0.3), hatch2), raised * 0.3);
}
diffuseColor.rgb *= groundCol * mix(vec3(1.0), vec3(0.81, 0.85, 0.91), vCloudShade);
`)
      .replace('#include <roughnessmap_fragment>', `#ifdef GROUND_DETAIL
float roughnessFactor = tRough;
#else
float roughnessFactor = roughness;
#endif`)
      .replace('#include <normal_fragment_maps>', `#ifdef GROUND_DETAIL
normal = normalize((viewMatrix * vec4(tN + tBump, 0.0)).xyz);
#endif`);
  };
  return mat;
}
