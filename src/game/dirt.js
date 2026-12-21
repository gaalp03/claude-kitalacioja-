// Loose material in motion: falling clumps (which carry real volume), dust, and the little
// height-field heaps that sit in truck bodies and buckets.
import * as THREE from 'three';
import { MAT } from '../world/terrain.js';
import { puffTexture } from '../world/textures.js';
import { clamp, makeRng } from '../core/util.js';

const MAX_CHUNKS = 1400;
const MAX_DUST = 500;
const CHUNKS_PER_PACKET = 4;
const rng = makeRng(17);

export const MAT_COLORS = {
  [MAT.DIRT]: [0x5e4129, 0x6f4e31, 0x4d3521],
  [MAT.GRAVEL]: [0x8d8b85, 0x6f6d68, 0xa9a59c],
  [MAT.SAND]: [0xc9ac76, 0xb89a63, 0xd8bd88],
  [MAT.GRASS]: [0x5e4129, 0x4f6b2a, 0x6f4e31],
  [MAT.BASE]: [0x8d8b85, 0x6f6d68, 0xa9a59c],
  concrete: [0x9a9a96, 0x8c8c88, 0xa8a8a2],
};

export class DirtSystem {
  constructor(game) {
    this.game = game;
    this.packets = [];
    this.receivers = new Set();
    const geo = new THREE.IcosahedronGeometry(0.11, 0);
    const mat = new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: false });
    this.chunks = new THREE.InstancedMesh(geo, mat, MAX_CHUNKS);
    this.chunks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.chunks.count = 0;
    this.chunks.castShadow = true;
    this.chunks.frustumCulled = false;
    const col = new THREE.Color();
    for (let i = 0; i < MAX_CHUNKS; i++) this.chunks.setColorAt(i, col.setHex(0x6f4e31));
    game.scene.add(this.chunks);
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._s = new THREE.Vector3();
    this._p = new THREE.Vector3();
    this._e = new THREE.Euler();
    this._c = new THREE.Color();
    // dust sprites
    const dg = new THREE.BufferGeometry();
    this.dPos = new Float32Array(MAX_DUST * 3);
    this.dSize = new Float32Array(MAX_DUST);
    this.dAlpha = new Float32Array(MAX_DUST);
    this.dCol = new Float32Array(MAX_DUST * 3);
    dg.setAttribute('position', new THREE.BufferAttribute(this.dPos, 3));
    dg.setAttribute('size', new THREE.BufferAttribute(this.dSize, 1));
    dg.setAttribute('alpha', new THREE.BufferAttribute(this.dAlpha, 1));
    dg.setAttribute('dcolor', new THREE.BufferAttribute(this.dCol, 3));
    const dm = new THREE.ShaderMaterial({
      uniforms: { tex: { value: puffTexture() }, scale: { value: 600 } },
      vertexShader: `uniform float scale; attribute float size; attribute float alpha; attribute vec3 dcolor; varying float vA; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * scale / max(0.5, -mv.z); vA = alpha; vC = dcolor; }`,
      fragmentShader: `uniform sampler2D tex; varying float vA; varying vec3 vC;
        void main(){ vec4 t = texture2D(tex, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA); if (gl_FragColor.a < 0.01) discard; }`,
      transparent: true,
      depthWrite: false,
    });
    this.dust = new THREE.Points(dg, dm);
    this.dust.frustumCulled = false;
    this.dust.renderOrder = 5;
    game.scene.add(this.dust);
    this.dustList = [];
  }

  setScale(h) {
    this.dust.material.uniforms.scale.value = h * 0.8;
  }

  emit(x, y, z, vx, vy, vz, vol, mat, source = null) {
    if (this.packets.length > MAX_CHUNKS / CHUNKS_PER_PACKET - 2) {
      // too many in flight: deposit straight away to keep volume exact
      this._land({ x, y, z, vol, mat }, true);
      return;
    }
    const off = [];
    for (let i = 0; i < CHUNKS_PER_PACKET; i++) off.push((rng() - 0.5) * 0.35, (rng() - 0.5) * 0.25, (rng() - 0.5) * 0.35, 0.6 + rng() * 0.9, rng() * 6);
    this.packets.push({ x, y, z, vx, vy, vz, vol, mat, age: 0, off, source, col: rng() * 3 });
  }

  puff(x, y, z, n = 3, size = 1.4, color = [0.55, 0.47, 0.38], alpha = 0.45, rise = 0.6) {
    for (let i = 0; i < n; i++) {
      if (this.dustList.length >= MAX_DUST) this.dustList.shift();
      this.dustList.push({
        x: x + (rng() - 0.5) * 0.6, y: y + rng() * 0.3, z: z + (rng() - 0.5) * 0.6,
        vx: (rng() - 0.5) * 0.9, vy: rise * (0.5 + rng()), vz: (rng() - 0.5) * 0.9,
        size: size * (0.7 + rng() * 0.6), grow: size * 0.9, a: alpha, life: 0, max: 1.6 + rng() * 1.4, col: color,
      });
    }
  }

  _land(p, silent = false) {
    for (const r of this.receivers) {
      if (r.catchPacket && r.catchPacket(p)) return;
    }
    if (p.mat === 'concrete') {
      if (!silent) this.puff(p.x, p.y, p.z, 1, 0.8, [0.6, 0.6, 0.58], 0.25, 0.2);
      this.game.onConcreteWasted?.(p.vol);
      return;
    }
    const T = this.game.world.terrain;
    T.deposit(p.x, p.z, p.vol, 0.62, p.mat);
    this.game.onDeposit?.(p.x, p.z, p.vol, p.mat);
    if (!silent && rng() < 0.35) this.puff(p.x, T.heightAt(p.x, p.z), p.z, 1, 1.3, p.mat === MAT.SAND ? [0.72, 0.64, 0.5] : [0.52, 0.45, 0.37], 0.32, 0.4);
  }

  update(dt) {
    const T = this.game.world.terrain;
    const list = this.packets;
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.age += dt;
      p.vy -= 9.81 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      let landed = false;
      // receivers (truck bodies, formwork) catch packets as they fall into them
      for (const r of this.receivers) {
        if (r !== p.source && r.catchPacket && r.catchPacket(p)) { landed = true; break; }
      }
      if (!landed) {
        const g = T.heightAt(p.x, p.z);
        if (p.y <= g + 0.05 || p.age > 6) {
          p.y = g;
          this._land(p);
          landed = true;
        }
      }
      if (landed) {
        list[i] = list[list.length - 1];
        list.pop();
      }
    }
    // dust
    const dl = this.dustList;
    for (let i = dl.length - 1; i >= 0; i--) {
      const d = dl[i];
      d.life += dt;
      if (d.life > d.max) { dl.splice(i, 1); continue; }
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      d.vy *= 1 - dt * 0.8;
      d.vx *= 1 - dt * 0.6;
      d.vz *= 1 - dt * 0.6;
      d.size += d.grow * dt;
    }
  }

  // Write the instance and dust buffers once per rendered frame (update() runs once per
  // simulation substep). Nothing in the air and nothing drawn last frame: skip the upload.
  sync() {
    const list = this.packets;
    if (list.length || this.chunks.count) this._syncChunks();
    const dl = this.dustList;
    if (dl.length || this._dustDrawn) this._syncDust();
  }

  _syncChunks() {
    const list = this.packets;
    let n = 0;
    const m = this._m, q = this._q, s = this._s, pos = this._p, e = this._e, col = this._c;
    for (const p of list) {
      const cols = MAT_COLORS[p.mat] || MAT_COLORS[MAT.DIRT];
      for (let k = 0; k < CHUNKS_PER_PACKET && n < MAX_CHUNKS; k++) {
        const o = k * 5;
        pos.set(p.x + p.off[o], p.y + p.off[o + 1], p.z + p.off[o + 2]);
        e.set(p.age * 4 + p.off[o + 4], p.off[o + 4], p.age * 3);
        q.setFromEuler(e);
        const sc = p.off[o + 3] * clamp(p.vol * 9, 0.5, 1.4);
        s.set(sc, sc, sc);
        m.compose(pos, q, s);
        this.chunks.setMatrixAt(n, m);
        col.setHex(cols[(k + Math.floor(p.col)) % cols.length]);
        this.chunks.setColorAt(n, col);
        n++;
      }
    }
    this.chunks.count = n;
    this.chunks.instanceMatrix.needsUpdate = true;
    if (this.chunks.instanceColor) this.chunks.instanceColor.needsUpdate = true;
  }

  _syncDust() {
    const dl = this.dustList;
    // only the slots used now or last frame can hold anything to write or clear
    const n = Math.min(MAX_DUST, Math.max(dl.length, this._dustDrawn || 0));
    this._dustDrawn = dl.length;
    for (let i = 0; i < n; i++) {
      const d = dl[i];
      if (d) {
        this.dPos[i * 3] = d.x;
        this.dPos[i * 3 + 1] = d.y;
        this.dPos[i * 3 + 2] = d.z;
        this.dSize[i] = d.size;
        const t = d.life / d.max;
        this.dAlpha[i] = d.a * Math.min(1, d.life * 6) * (1 - t) * (1 - t);
        this.dCol[i * 3] = d.col[0];
        this.dCol[i * 3 + 1] = d.col[1];
        this.dCol[i * 3 + 2] = d.col[2];
      } else {
        this.dAlpha[i] = 0;
        this.dSize[i] = 0;
      }
    }
    const a = this.dust.geometry.attributes;
    a.position.needsUpdate = a.size.needsUpdate = a.alpha.needsUpdate = a.dcolor.needsUpdate = true;
  }

  inFlight() {
    let v = 0;
    for (const p of this.packets) v += p.vol;
    return v;
  }
}

// A heap of loose material inside a container (truck body), as a small height field in the
// container's local frame. Cells are `cell` metres; x is across, z along (rear = 0).
export class Heap {
  constructor(nx, nz, cell, mat) {
    this.nx = nx;
    this.nz = nz;
    this.cell = cell;
    this.h = new Float32Array(nx * nz);
    this.mat = MAT.DIRT;
    this.dirty = true;
    const g = new THREE.PlaneGeometry(nx * cell, nz * cell, nx + 1, nz + 1);
    g.rotateX(-Math.PI / 2);
    const uv = g.attributes.uv; // metres, not 0..1: the ground textures repeat every 2 to 3 m
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * nx * cell) / 2.6, (uv.getY(i) * nz * cell) / 2.6);
    this.geo = g;
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.visible = false;
    this.material = mat;
  }
  volume() {
    let s = 0;
    for (let i = 0; i < this.h.length; i++) s += this.h[i];
    return s * this.cell * this.cell;
  }
  clear() {
    this.h.fill(0);
    this.dirty = true;
  }
  // add volume around local (x across from -w/2..w/2, z along from -l/2..l/2)
  addAt(x, z, vol, maxH = 2) {
    const nx = this.nx, nz = this.nz, c = this.cell;
    const ci = clamp(Math.floor(x / c + nx / 2), 0, nx - 1), cj = clamp(Math.floor(z / c + nz / 2), 0, nz - 1);
    const per = vol / (c * c);
    // spread over a 3x3 kernel
    const kern = [1, 2, 1, 2, 4, 2, 1, 2, 1];
    let ks = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const i = ci + di, j = cj + dj;
      if (i >= 0 && j >= 0 && i < nx && j < nz) ks += kern[(dj + 1) * 3 + di + 1];
    }
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const i = ci + di, j = cj + dj;
      if (i >= 0 && j >= 0 && i < nx && j < nz) this.h[j * nx + i] += (per * kern[(dj + 1) * 3 + di + 1]) / ks;
    }
    this.relax(3, 0.45 * c * 2);
    this.dirty = true;
  }
  relax(iters, talus) {
    const nx = this.nx, nz = this.nz, h = this.h;
    for (let it = 0; it < iters; it++) {
      for (let j = 0; j < nz; j++) {
        for (let i = 0; i < nx; i++) {
          const k = j * nx + i;
          const nb = [i > 0 ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, j > 0 ? k - nx : -1, j < nz - 1 ? k + nx : -1];
          for (const n of nb) {
            if (n < 0) continue;
            const d = h[k] - h[n];
            if (d > talus) {
              const m = (d - talus) * 0.22;
              h[k] -= m;
              h[n] += m;
            }
          }
        }
      }
    }
  }
  // Tip: material slides toward row 0 (the rear). Returns volume that left over the rear edge,
  // as an array of {x, vol} across the width.
  tip(dt, angle, out) {
    out.length = 0;
    const nx = this.nx, nz = this.nz, h = this.h, c = this.cell;
    const rate = clamp((angle - 0.2) / 0.45, 0, 1) * 2.2 * dt;
    if (rate <= 0) return out;
    // rear row empties out
    for (let i = 0; i < nx; i++) {
      const k = i;
      const v = Math.min(h[k], h[k] * rate * 2.2 + 0.0008 * (rate > 0 ? 1 : 0));
      if (v > 1e-5) {
        h[k] -= v;
        out.push({ x: (i + 0.5 - nx / 2) * c, vol: v * c * c });
      }
    }
    // everything shifts toward the rear
    for (let j = 1; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const k = j * nx + i;
        const m = h[k] * rate;
        h[k] -= m;
        h[k - nx] += m;
      }
    }
    this.relax(1, 0.12);
    this.dirty = true;
    return out;
  }
  syncMesh(floorY = 0) {
    if (!this.dirty) return;
    this.dirty = false;
    const nx = this.nx, nz = this.nz, h = this.h;
    const p = this.geo.attributes.position;
    const vx = nx + 2, vz = nz + 2;
    let any = false;
    for (let j = 0; j < vz; j++) {
      for (let i = 0; i < vx; i++) {
        // plane vertex grid (nx+2)x(nz+2): edges sit at the walls, sampled from neighbouring cells
        const ci = clamp(i - 1, 0, nx - 1), cj = clamp(j - 1, 0, nz - 1);
        let v = h[cj * nx + ci];
        if (i === 0 || j === 0 || i === vx - 1 || j === vz - 1) v *= 0.85;
        if (v > 0.01) any = true;
        p.setY(j * vx + i, floorY + Math.max(-0.02, v - 0.02));
      }
    }
    p.needsUpdate = true;
    this.geo.computeVertexNormals();
    this.mesh.visible = any;
  }
}
