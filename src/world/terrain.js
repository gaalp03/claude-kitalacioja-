// Deformable height-field terrain: the ground you dig, pile, haul and level.
// One grid of heights (0.5 m cells) drawn as chunk meshes that are rebuilt only where they change.
import * as THREE from 'three';
import { clamp } from '../core/util.js';

export const MAT = { GRASS: 0, DIRT: 1, GRAVEL: 2, BASE: 3, SAND: 4 };

const CHUNK = 64; // cells per chunk side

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
        const pos = new Float32Array(verts * verts * 3);
        const nor = new Float32Array(verts * verts * 3);
        const spl = new Float32Array(verts * verts * 4);
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
        g.setAttribute('splat', new THREE.BufferAttribute(spl, 4));
        g.setIndex(index);
        const mesh = new THREE.Mesh(g, material);
        mesh.receiveShadow = true;
        mesh.castShadow = true;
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
    const pos = g.attributes.position.array, nor = g.attributes.normal.array, spl = g.attributes.splat.array;
    const h = this.h, h0 = this.h0, mat = this.mat;
    const i0 = ci * CHUNK, j0 = cj * CHUNK;
    let minY = Infinity, maxY = -Infinity;
    for (let vj = 0; vj < verts; vj++) {
      const j = Math.min(j0 + vj, N - 1);
      for (let vi = 0; vi < verts; vi++) {
        const i = Math.min(i0 + vi, N - 1);
        const k = j * N + i;
        const v = vj * verts + vi;
        const y = h[k];
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (full) {
          pos[v * 3] = i * cell - this.half;
          pos[v * 3 + 2] = j * cell - this.half;
        }
        pos[v * 3 + 1] = y;
        const il = i > 0 ? k - 1 : k, ir = i < N - 1 ? k + 1 : k;
        const jd = j > 0 ? k - N : k, ju = j < N - 1 ? k + N : k;
        let nx = h[il] - h[ir], ny = 2 * cell, nz = h[jd] - h[ju];
        const l = 1 / Math.hypot(nx, ny, nz);
        nor[v * 3] = nx * l;
        nor[v * 3 + 1] = ny * l;
        nor[v * 3 + 2] = nz * l;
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
        spl[v * 4] = wg / sum;
        spl[v * 4 + 1] = wd / sum;
        const moved = y - h0[k];
        spl[v * 4 + 2] = moved > 0 ? Math.min(1, moved) : 0; // raised (spoil heaps)
        spl[v * 4 + 3] = moved < 0 ? Math.min(1, -moved) : 0; // lowered (fresh cut)
      }
    }
    g.attributes.position.needsUpdate = true;
    g.attributes.normal.needsUpdate = true;
    g.attributes.splat.needsUpdate = true;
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

  flush(max = 8) {
    if (!this.dirty.size) return;
    let n = 0;
    for (const key of this.dirty) {
      this._fillChunk(this.chunks[key], false);
      this.dirty.delete(key);
      if (++n >= max) break;
    }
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
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const k = j * N + i;
        fn(k, this.wx(i), this.wx(j));
      }
    }
    this.markDirty(i0, j0, i1, j1);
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

// Terrain material: MeshStandardMaterial with a splat blend of three tiling ground textures,
// slope-based dirt, darker freshly-moved soil and a shared detail normal map.
export function makeTerrainMaterial(tex) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, metalness: 0 });
  mat.userData.uPit = { value: new THREE.Vector4() };
  mat.userData.uPitY = { value: 0 };
  mat.userData.uPitOn = { value: 0 };
  mat.userData.uLot = { value: new THREE.Vector4() };
  mat.userData.uLotOn = { value: 0 };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.tGrass = { value: tex.grass };
    shader.uniforms.tDirt = { value: tex.dirt };
    shader.uniforms.tGravel = { value: tex.gravel };
    shader.uniforms.tDetailN = { value: tex.detailN };
    shader.uniforms.tMacro = { value: tex.macro };
    shader.uniforms.uPit = mat.userData.uPit;
    shader.uniforms.uPitY = mat.userData.uPitY;
    shader.uniforms.uPitOn = mat.userData.uPitOn;
    shader.uniforms.uLot = mat.userData.uLot;
    shader.uniforms.uLotOn = mat.userData.uLotOn;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 splat;\nvarying vec4 vSplat;\nvarying vec3 vTPos;\nvarying vec3 vTNor;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSplat = splat;\nvTPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvTNor = normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D tGrass; uniform sampler2D tDirt; uniform sampler2D tGravel; uniform sampler2D tDetailN; uniform sampler2D tMacro;
uniform vec4 uPit; uniform float uPitY; uniform float uPitOn; uniform vec4 uLot; uniform float uLotOn;
varying vec4 vSplat; varying vec3 vTPos; varying vec3 vTNor;
float tSlope; vec3 tW;`)
      .replace('#include <map_fragment>', `
vec2 tuv = vTPos.xz * 0.34;
vec2 tuv2 = vec2(vTPos.x * 0.061 - vTPos.z * 0.035, vTPos.z * 0.061 + vTPos.x * 0.035);
vec3 cg = mix(texture2D(tGrass, tuv).rgb, texture2D(tGrass, tuv2).rgb, 0.4);
vec3 cd = mix(texture2D(tDirt, tuv * 0.8).rgb, texture2D(tDirt, tuv2 * 1.3).rgb, 0.35);
// large-scale variation: lush and dry meadow patches, darker clumps, so the tiling disappears
vec3 mac = texture2D(tMacro, vTPos.xz * 0.0105).rgb;
vec3 mac2 = texture2D(tMacro, vTPos.xz * 0.047 + 0.31).rgb;
float dryA = smoothstep(0.32, 0.7, mac.r * 0.7 + mac2.g * 0.3);
cg *= mix(vec3(0.76, 0.88, 0.66), vec3(1.22, 1.08, 0.74), dryA);
cg *= 0.8 + 0.34 * mac2.b + 0.12 * mac.g;
cd *= 0.88 + 0.24 * mac2.g;
vec3 cv = texture2D(tGravel, tuv * 1.3).rgb;
tSlope = 1.0 - normalize(vTNor).y;
tW = vec3(vSplat.r, vSplat.g, max(0.0, 1.0 - vSplat.r - vSplat.g));
float tMoved = clamp((vSplat.b + vSplat.a) * 1.6, 0.0, 0.75);
float steep = smoothstep(0.18, 0.42, tSlope);
tW.r *= 1.0 - steep;
tW.g += steep * 0.9 * (1.0 - tW.b);
// sharpen transitions using texture brightness as a height cue
vec3 hgt = vec3(dot(cg, vec3(0.33)), dot(cd, vec3(0.33)), dot(cv, vec3(0.33)));
tW = pow(max(tW, 0.0001) * (0.6 + hgt), vec3(3.0));
tW /= (tW.r + tW.g + tW.b);
vec3 groundCol = cg * tW.r + cd * tW.g + cv * tW.b;
groundCol *= 1.0 - tMoved * 0.42;
// job overlays: pit to dig (orange hatch above target, green when deep enough) and spoil to clear
if (uPitOn > 0.5 && vTPos.x > uPit.x && vTPos.x < uPit.z && vTPos.z > uPit.y && vTPos.z < uPit.w) {
  float hatch = step(0.5, fract((vTPos.x + vTPos.z) * 1.1));
  float edge = min(min(vTPos.x - uPit.x, uPit.z - vTPos.x), min(vTPos.z - uPit.y, uPit.w - vTPos.z));
  float above = vTPos.y - uPitY;
  vec3 tint = above > 0.06 ? mix(vec3(1.0, 0.55, 0.1), vec3(1.0, 0.75, 0.2), hatch) : vec3(0.45, 0.85, 0.35);
  float amt = above > 0.06 ? 0.16 + 0.14 * hatch * smoothstep(0.06, 0.4, above) : 0.12;
  groundCol = mix(groundCol, tint, amt);
  groundCol = mix(groundCol, vec3(0.97, 0.96, 0.9), (1.0 - smoothstep(0.08, 0.16, edge)) * 0.9);
}
if (uLotOn > 0.5 && vTPos.x > uLot.x && vTPos.x < uLot.z && vTPos.z > uLot.y && vTPos.z < uLot.w) {
  float raised = smoothstep(0.06, 0.25, vSplat.b);
  float hatch2 = step(0.5, fract((vTPos.x - vTPos.z) * 1.1));
  groundCol = mix(groundCol, mix(vec3(0.95, 0.2, 0.15), vec3(1.0, 0.45, 0.3), hatch2), raised * 0.3);
}
diffuseColor.rgb *= groundCol;
`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{
  vec3 dn = texture2D(tDetailN, tuv * 0.8).xyz * 2.0 - 1.0;
  float ds = 0.55 * (tW.g + tW.b) + 0.25 * tW.r;
  vec3 wn = normalize(normalize(vTNor) + vec3(dn.x, 0.0, -dn.y) * ds);
  normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = mix(0.97, 0.84, tMoved * tW.g);`);
  };
  return mat;
}
