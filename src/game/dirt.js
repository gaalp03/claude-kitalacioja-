// Loose material in motion: falling clumps (which carry real volume), dust, and the little
// height-field heaps that sit in truck bodies and buckets.
import * as THREE from 'three';
import { MAT } from '../world/terrain.js';
import { puffTexture } from '../world/textures.js';
import { clamp, makeRng } from '../core/util.js';
import { HOLE_VOL } from './potholes.js';

const CAPACITY = 350;
const MAX_CHUNKS = CAPACITY * 7;
const EARTH = [0.55, 0.46, 0.36], SAND = [0.74, 0.65, 0.5], STONE = [0.62, 0.62, 0.6];
const EMBER = [2, 0.91, 0.33], GOLD = [2.4, 1.15, 0.08], GOLD_LOW = [1, 0.7, 0.1]; // Low has no tone mapping: anything above 1 turns lemon
const CHIP = [0.32, 0.28, 0.24];
export function dustColor(mat) {
  return mat === MAT.SAND ? SAND : mat === MAT.GRAVEL || mat === 'concrete' ? STONE : EARTH;
}
const MAX_DUST = 500;

const rng = makeRng(17);

export const MAT_COLORS = {
  [MAT.DIRT]: [0x5e4129, 0x6f4e31, 0x4d3521],
  [MAT.GRAVEL]: [0x8d8b85, 0x6f6d68, 0xa9a59c],
  [MAT.SAND]: [0xc9ac76, 0xb89a63, 0xd8bd88],
  [MAT.GRASS]: [0x5e4129, 0x4f6b2a, 0x6f4e31],
  [MAT.BASE]: [0x8d8b85, 0x6f6d68, 0xa9a59c],
  concrete: [0x9a9a96, 0x8c8c88, 0xa8a8a2],
};

export const SOIL_VY = -0.3;
export const POUR_STEP = 1 / 60;

export class DirtSystem {
  constructor(game) {
    this.game = game;
    // Active prefixes, plus one scratch packet for immediate overflow deposits.
    this.packetCount = this.dustCount = 0;
    this.packets = Array.from({ length: CAPACITY + 1 }, () => ({
      x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, vol: 0, mat: 0, age: 0,
      source: null, col: 0, off: new Float32Array(35),
    }));
    this.dustList = Array.from({ length: MAX_DUST }, () => ({
      x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, size: 0, grow: 0,
      a: 0, life: 0, max: 0, r: 0, g: 0, b: 0, ballistic: false,
    }));
    this._tryCatch = r => {
      const p = this._falling;
      if (!this._caught && r !== p.source && r.catchPacket) this._caught = r.catchPacket(p);
    };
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

    const paper = this.paper = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.27, 0.14),
      new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false }), 120);
    const palette = [0xffce14, 0x22dbff, 0xff3858, 0x66ff80, 0xffffff, 0xff69dc];
    for (let i = 0; i < paper.count; i++) paper.setColorAt(i, col.setHex(palette[i % palette.length]));
    paper.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    paper.frustumCulled = false;
    this.clearConfetti();
    game.scene.add(paper);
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
    dg.setDrawRange(0, 0);
  }

  setScale(h) {
    this.dust.material.uniforms.scale.value = h * 0.8;
  }

  emit(x, y, z, vx, vy, vz, vol, mat, source = null) {
    const p = this.packets[this.packetCount];
    p.x = x; p.y = y; p.z = z;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.vol = vol; p.mat = mat; p.age = p.pending = 0; p.source = source;
    if (this.packetCount === CAPACITY) {
      if (!this._catch(p)) this._land(p, true);
      p.source = null;
      return;
    }
    this.packetCount++;
    p.col = rng() * 3;
    for (let i = 0; i < 35; i += 5) {
      const spread = i < 15 ? 0.24 : 0.46;
      p.off[i] = (rng() - 0.5) * spread;
      p.off[i + 1] = (rng() - 0.5) * spread;
      p.off[i + 2] = (rng() - 0.5) * spread;
      p.off[i + 3] = (i < 15 ? 1 : 0.45) * (0.8 + rng() * 0.75);
      p.off[i + 4] = rng() * 6;
    }
  }

  // m³ of one material in the air
  falling(mat) {
    let vol = 0;
    for (let i = 0; i < this.packetCount; i++) if (this.packets[i].mat === mat) vol += this.packets[i].vol;
    return vol;
  }

  // m³ in the air that came out of one machine
  fallingFrom(source) {
    let vol = 0;
    for (let i = 0; i < this.packetCount; i++) if (this.packets[i].source === source) vol += this.packets[i].vol;
    return vol;
  }

  _catch(p) {
    this._falling = p;
    this._caught = false;
    this.receivers.forEach(this._tryCatch);
    return this._caught;
  }

  // How many of n wanted particles the graphics preset and the pool have room for.
  _room(n) {
    const q = this.game.settings.quality;
    const limit = q === 'low' ? 160 : q === 'medium' ? 320 : MAX_DUST;
    return Math.min(limit - this.dustCount, Math.ceil(n * (q === 'low' ? 0.45 : q === 'medium' ? 0.75 : 1)));
  }

  puff(x, y, z, n = 3, size = 1.4, color = EARTH, alpha = 0.45, rise = 0.6, ballistic = false, lifeScale = 1) {
    n = this._room(n);
    for (let i = 0; i < n; i++) {
      const d = this.dustList[this.dustCount++];
      const fine = i % 2 === 1;
      const spread = ballistic ? 0.1 : Math.min(size * 0.45, 0.6);
      d.x = x + (rng() - 0.5) * spread;
      d.y = y + rng() * spread * 0.45;
      d.z = z + (rng() - 0.5) * spread;
      const speed = ballistic ? 5 : fine ? 1.9 : 0.8;
      d.vx = (rng() - 0.5) * speed;
      d.vz = (rng() - 0.5) * speed;
      d.vy = rise * (0.55 + rng());
      d.size = size * (fine ? 0.42 : 0.8) * (0.8 + rng() * 0.5);
      d.grow = ballistic ? 0 : size * (fine ? 1.45 : 0.78);
      d.a = alpha; d.life = 0; d.ballistic = ballistic;
      d.max = ballistic ? 0.19 + rng() * 0.18 : lifeScale * ((fine ? 0.85 : 1.6) + rng() * 0.8);
      const tint = ballistic && fine ? CHIP : color;
      d.r = tint[0]; d.g = tint[1]; d.b = tint[2];
    }
  }

  // A perfect fit: gold sparks fly off the edges of the element, more and higher with every one
  // in a row (up to the eighth).
  goldSparks(el, run) {
    const step = Math.min(run, 8), [hx, hz] = el.built.half;
    const c = Math.cos(el.yaw), s = Math.sin(el.yaw), gold = this.game.settings.quality === 'low' ? GOLD_LOW : GOLD;
    for (let i = this._room(6 + step * 8); i > 0; i--) {
      // a random spot on the outline, thrown outward
      const long = rng() * (hx + hz) < hx, side = rng() < 0.5 ? -1 : 1, along = rng() * 2 - 1;
      const x = long ? along * hx : side * hx, z = long ? side * hz : along * hz;
      const out = side * (0.5 + rng() * 1.6), drift = rng() - 0.5;
      const vx = long ? drift : out, vz = long ? out : drift;
      const d = this.dustList[this.dustCount++];
      d.x = el.pos.x + x * c + z * s;
      d.y = el.pos.y + rng() * el.built.top;
      d.z = el.pos.z - x * s + z * c;
      d.vx = vx * c + vz * s;
      d.vz = vz * c - vx * s;
      d.vy = (2 + rng() * 2.5) * (1 + step * 0.08);
      d.size = 0.28 + rng() * 0.2;
      d.grow = 0;
      d.a = 1; d.life = 0; d.ballistic = true;
      d.max = 0.8 + rng() * 0.5;
      d.r = gold[0]; d.g = gold[1]; d.b = gold[2];
    }
  }

  impact(p, strength = 0.3) {
    this.puff(p.x, p.y + 0.06, p.z, 10, 0.16, EMBER, 1, 2.4, true);
    this.puff(p.x, p.y, p.z, 3, 0.85, STONE, 0.32);
    this.game.rig.shake = Math.max(this.game.rig.shake, strength);
  }

  _land(p, silent = false) {
    if (p.mat === 'concrete') {
      if (!silent) this.puff(p.x, p.y, p.z, 2, 0.8, STONE, 0.25, 0.2);
      this.game.onConcreteWasted?.(p.vol);
      return;
    }
    const T = this.game.world.terrain;
    T.deposit(p.x, p.z, p.vol, 0.62, p.mat);
    this.game.onDeposit?.(p.x, p.z, p.vol, p.mat);
    if (silent) return;
    // All three discharge slots share the first contact of each burst.
    if (p.source?.type === 'truck') {
      if (this.game.time < p.source.nextGroundImpact) return;
      p.source.nextGroundImpact = this.game.time + 0.3;
      const { x, y, z } = p;
      this.game.audio?.play('dirtThud', { pos: { x, y, z }, volume: 0.5 });
      this.puff(x, y, z, 6, 1.15, dustColor(p.mat));
    } else if (rng() < 0.35) this.puff(p.x, T.heightAt(p.x, p.z), p.z, 3, 1.3, dustColor(p.mat), 0.32, 0.4);
  }

  clearConfetti() {
    this.paper.visible = false;
    this.paper.count = 0;
  }

  burst(x, y, z) {
    this.burstX = x;
    this.burstY = y;
    this.burstZ = z;
    this.burstAge = 0;
    this.burstAngle = Math.random() * Math.PI * 2;
    const q = this.game.settings.quality;
    this.paper.count = q === 'low' ? 42 : q === 'medium' ? 78 : 120;
    this.paper.visible = true;
    this.updatePaper(0);
  }

  updatePaper(dt) {
    const t = this.burstAge += dt;
    if (t >= 2.1) return this.clearConfetti();
    // Fast initial spray slows to a drifting fall. Stagger the peaks and tumble
    // rates by instance index so the whole burst needs only one clock.
    const spread = 1 - Math.exp(-3 * t);
    const fade = Math.min(1, (2.1 - t) * 4);
    for (let i = 0; i < this.paper.count; i++) {
      const angle = this.burstAngle + i * 2.39996;
      const phase = i + t * (5 + i % 5);
      const radius = 0.6 + spread * (1 + (i * 13 % 31) * 0.16);
      const lift = spread * (3 + (i % 11) * 0.21) - 2.5 * t;
      this._p.set(this.burstX + radius * Math.cos(angle) + 0.28 * Math.sin(phase),
        this.burstY + lift + 0.12 * Math.cos(phase),
        this.burstZ + radius * Math.sin(angle) + 0.3 * Math.cos(phase));
      this._q.setFromEuler(this._e.set(phase, angle + t * 3, phase * 0.6));
      this._s.setScalar(fade);
      this.paper.setMatrixAt(i, this._m.compose(this._p, this._q, this._s));
    }
    this.paper.instanceMatrix.needsUpdate = true;
  }

  previewPour(p) {
    p.hit = p.surplus = false;
    p.hole = null;
    while (!this._stepPacket(p, POUR_STEP, true)) { /* advance to first contact */ }
    return p;
  }

  previewSoil(point, vx, vz, mat, dt, truck) {
    const p = this._soilPreview ??= {};
    p.x = point.x; p.y = point.y; p.z = point.z;
    p.vx = vx; p.vy = SOIL_VY; p.vz = vz;
    p.mat = mat; p.age = 0; p.hit = false;
    while (!this._stepPacket(p, dt, true, truck)) { /* advance to first contact */ }
    return p.hit;
  }

  _stepPacket(p, dt, preview = false, truck = null) {
    p.age += dt;
    p.vy -= 9.81 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.z += p.vz * dt;
    if (truck) {
      if (truck.canCatchPacket(p)) {
        p.hit = true;
        return true;
      }
    } else if (preview) {
      const plot = this.game.jobs.plot;
      if (plot?.canCatchPacket(p)) {
        p.hit = true;
        p.y = plot.concreteSurface();
        return true;
      }
      const hole = p.mat === 'concrete' && this.game.jobs.potholes?.at(p);
      if (hole) {
        p.y = hole.y;
        p.hole = hole;
        if (hole.fill < HOLE_VOL) p.hit = true;
        else p.surplus = true;
        return true;
      }
    } else if (this._catch(p)) return true;
    if (p.mat === 'concrete' && this.game.jobs?.plot?.isSurplus?.(p)) {
      if (preview) p.surplus = true;
      return true; // neither poured nor wasted
    }
    const g = this.game.world.terrain.heightAt(p.x, p.z);
    if (p.y > g + 0.05 && p.age <= 6) return false;
    p.y = g;
    if (!preview) this._land(p);
    return true;
  }

  update(dt) {
    if (this.paper.visible) this.updatePaper(dt);
    const list = this.packets;
    for (let i = this.packetCount - 1; i >= 0; i--) {
      const p = list[i];
      let landed = false;
      if (p.mat === 'concrete') {
        p.pending += dt;
        while (!landed && p.pending >= POUR_STEP) {
          p.pending -= POUR_STEP;
          landed = this._stepPacket(p, POUR_STEP);
        }
      } else landed = this._stepPacket(p, dt);
      if (landed) {
        list[i] = list[this.packetCount - 1];
        p.source = null;
        list[--this.packetCount] = p;
      }
    }
    this.updateDust(dt);
  }

  updateDust(dt) {
    const dl = this.dustList;
    for (let i = this.dustCount - 1; i >= 0; i--) {
      const d = dl[i];
      d.life += dt;
      if (d.life > d.max) { dl[i] = dl[--this.dustCount]; dl[this.dustCount] = d; continue; }
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      if (d.ballistic) d.vy -= 9.81 * dt;
      else d.vy *= 1 - dt * 0.8;
      d.vx *= 1 - dt * 0.6;
      d.vz *= 1 - dt * 0.6;
      d.size += d.grow * dt;
    }
  }

  // Write the instance and dust buffers once per rendered frame (update() runs once per
  // simulation substep). Nothing in the air and nothing drawn last frame: skip the upload.
  sync() {
    if (this.packetCount || this.chunks.count) this._syncChunks();
    if (this.dustCount || this._dustDrawn) this._syncDust();
  }

  _syncChunks() {
    const list = this.packets;
    let n = 0;
    const m = this._m, q = this._q, s = this._s, pos = this._p, e = this._e, col = this._c;
    const ql = this.game.settings.quality;
    const count = ql === 'low' ? 3 : ql === 'medium' ? 5 : 7;
    for (let i = 0; i < this.packetCount; i++) {
      const p = list[i];
      const cols = MAT_COLORS[p.mat] || MAT_COLORS[MAT.DIRT];
      for (let k = 0; k < count && n < MAX_CHUNKS; k++) {
        const o = k * 5;
        pos.set(p.x + p.off[o], p.y + p.off[o + 1], p.z + p.off[o + 2]);
        e.set(p.age * 4 + p.off[o + 4], p.off[o + 4], p.age * 3);
        q.setFromEuler(e);
        const sc = p.off[o + 3] * clamp(p.vol * 9, 0.5, 1.4);
        s.set(sc * 1.18, sc * 0.78, sc);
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
    const n = Math.min(MAX_DUST, Math.max(this.dustCount, this._dustDrawn || 0));
    this._dustDrawn = this.dustCount;
    for (let i = 0; i < n; i++) {
      const d = dl[i];
      if (i < this.dustCount) {
        this.dPos[i * 3] = d.x;
        this.dPos[i * 3 + 1] = d.y;
        this.dPos[i * 3 + 2] = d.z;
        this.dSize[i] = d.size;
        const t = d.life / d.max;
        this.dAlpha[i] = d.a * (d.ballistic ? 1 : Math.min(1, d.life * 9)) * (1 - t) * (1 - t);
        this.dCol[i * 3] = d.r;
        this.dCol[i * 3 + 1] = d.g;
        this.dCol[i * 3 + 2] = d.b;
      } else {
        this.dAlpha[i] = 0;
        this.dSize[i] = 0;
      }
    }
    this.dust.geometry.setDrawRange(0, this.dustCount);
    const a = this.dust.geometry.attributes;
    a.position.needsUpdate = a.size.needsUpdate = a.alpha.needsUpdate = a.dcolor.needsUpdate = true;
  }

  inFlight() {
    let v = 0;
    for (let i = 0; i < this.packetCount; i++) v += this.packets[i].vol;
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
