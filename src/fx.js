// Látványeffektek: ütés lökéshullám + szikrák, homokfelverődés + labdanyom, konfetti, tűzijáték.
// Minden részecske két instancolt billboard rendszerben fut (additív + normál keverés) → 2 rajzolási hívás.
import * as THREE from 'three';
import { Billboards } from './glow.js';

const rand = (a, b) => a + Math.random() * (b - a);

const ringVert = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const ringFrag = /* glsl */`
uniform vec3 uColor;
uniform float uAlpha;
uniform float uInner;
varying vec2 vUv;
void main() {
  float r = length(vUv);
  float a = smoothstep(uInner - 0.12, uInner + 0.02, r) * smoothstep(1.0, 0.86, r);
  a *= uAlpha;
  if (a < 0.003) discard;
  gl_FragColor = vec4(uColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const craterVert = /* glsl */`
attribute float iAlpha;
varying vec2 vUv;
varying float vA;
void main() {
  vUv = uv * 2.0 - 1.0;
  vA = iAlpha;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}`;
const craterFrag = /* glsl */`
uniform float uLight;
varying vec2 vUv;
varying float vA;
void main() {
  float r = length(vUv);
  float ang = atan(vUv.y, vUv.x);
  float jag = 0.06 * sin(ang * 7.0) + 0.04 * sin(ang * 13.0 + 1.0);
  float dark = smoothstep(0.62 + jag, 0.15, r);
  float rim = smoothstep(1.0, 0.8 + jag, r) * smoothstep(0.5 + jag, 0.78 + jag, r);
  vec3 c = mix(vec3(0.22, 0.15, 0.08), vec3(1.0, 0.9, 0.74), rim / (dark + rim + 1e-3)) * uLight;
  float a = (dark * 0.42 + rim * 0.3) * vA;
  if (a < 0.003) discard;
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`;

class Pool {
  constructor(bb, max) {
    this.bb = bb;
    this.max = max;
    this.list = [];
    this.queue = [];
  }
  spawn(p) {
    if (this.list.length + this.queue.length >= this.max) return;
    this.queue.push(p);
  }
  update(dt) {
    const L = this.list;
    for (const q of this.queue) L.push(q);
    this.queue.length = 0;
    let n = 0;
    for (let i = 0; i < L.length; i++) {
      const p = L[i];
      p.life += dt;
      if (p.life >= p.max) continue;
      const dr = Math.exp(-p.drag * dt);
      p.vx *= dr; p.vy = p.vy * dr - p.grav * dt; p.vz *= dr;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.floor !== undefined && p.y < p.floor) { p.y = p.floor; p.vy *= -0.2; p.vx *= 0.5; p.vz *= 0.5; }
      p.rot += p.rotV * dt;
      if (p.trail && (p.tt = (p.tt || 0) + dt) > 0.016) { p.tt = 0; p.trail(p); }
      const k = p.life / p.max;
      const size = p.s0 + (p.s1 - p.s0) * k;
      const a = p.a0 * (p.fadeIn ? Math.min(1, k * 8) : 1) * (1 - Math.pow(k, p.fadePow || 1.5));
      const tw = p.twinkle ? (0.55 + 0.45 * Math.sin(p.life * 40 + p.rot * 7)) : 1;
      this.bb.set(n, p.x, p.y, p.z, p.r * tw, p.g * tw, p.b * tw, size, p.rot, 0, p.shape, a);
      L[n++] = p;
    }
    L.length = n;
    this.bb.commit(n);
  }
}

export class FX {
  constructor(scene, quality = 'high') {
    this.scene = scene;
    this.setQuality(quality);
    this.addBB = new Billboards(1800, { dynamic: true, renderOrder: 8 });
    this.alphaBB = new Billboards(1200, { dynamic: true, blending: THREE.NormalBlending, renderOrder: 7 });
    scene.add(this.addBB.mesh, this.alphaBB.mesh);
    this.glow = new Pool(this.addBB, 1800);
    this.soft = new Pool(this.alphaBB, 1200);
    this.audio = null;
    this.rockets = [];
    this.pending = [];
    this.time = 0;
    // lökéshullám gyűrűk
    this.rings = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color() }, uAlpha: { value: 0 }, uInner: { value: 0.7 } },
        vertexShader: ringVert, fragmentShader: ringFrag,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      }));
      m.visible = false;
      m.renderOrder = 9;
      scene.add(m);
      this.rings.push({ m, life: 1, max: 1, r0: 0.1, r1: 1 });
    }
    // labdanyomok a homokban
    this.craterN = 24;
    const cg = new THREE.PlaneGeometry(1, 1);
    cg.rotateX(-Math.PI / 2);
    this.craterAlpha = new Float32Array(this.craterN);
    cg.setAttribute('iAlpha', new THREE.InstancedBufferAttribute(this.craterAlpha, 1));
    this.craterU = { uLight: { value: 0.85 } };
    this.craters = new THREE.InstancedMesh(cg, new THREE.ShaderMaterial({
      uniforms: this.craterU, vertexShader: craterVert, fragmentShader: craterFrag,
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    }), this.craterN);
    this.craters.frustumCulled = false;
    this.craters.renderOrder = 2;
    this.craterLife = new Float32Array(this.craterN).fill(99);
    this.craterIdx = 0;
    const o = new THREE.Object3D();
    o.position.y = -50;
    o.updateMatrix();
    for (let i = 0; i < this.craterN; i++) this.craters.setMatrixAt(i, o.matrix);
    scene.add(this.craters);
  }

  setQuality(q) {
    this.quality = q;
    this.mul = q === 'high' ? 1 : 0.5;
  }

  setNight(night) { this.craterU.uLight.value = night ? 0.28 : 0.85; }

  n(count) { return Math.max(1, Math.round(count * this.mul)); }

  ring(pos, normal, color, r1 = 0.6, life = 0.35) {
    const R = this.rings.find((r) => r.life >= r.max) || this.rings[0];
    R.life = 0; R.max = life; R.r0 = 0.05; R.r1 = r1;
    R.m.position.copy(pos);
    R.m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal.clone().normalize());
    R.m.material.uniforms.uColor.value.copy(color);
    R.m.visible = true;
  }

  /** Ütés: lökéshullám gyűrű, szikrák, villanás. strength ≈ sebességváltozás (m/s). */
  impact(pos, normal, strength, color = new THREE.Color(0.4, 0.9, 1.6)) {
    const s = Math.min(1.5, strength / 10);
    this.ring(pos, normal, color.clone().multiplyScalar(1.2 + s), 0.25 + s * 0.45, 0.28 + s * 0.12);
    this.glow.spawn({ x: pos.x, y: pos.y, z: pos.z, vx: 0, vy: 0, vz: 0, life: 0, max: 0.14, s0: 0.35 + s * 0.4, s1: 0.1, r: color.r * 2, g: color.g * 2, b: color.b * 2, a0: 1, grav: 0, drag: 0, shape: 0, rot: 0, rotV: 0 });
    const cnt = this.n(strength > 4 ? 10 + strength * 2.2 : 5);
    const n = normal.clone().normalize();
    for (let i = 0; i < cnt; i++) {
      const d = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().addScaledVector(n, 1.2).normalize();
      const sp = rand(1.5, 3.5) + s * 4;
      const hot = Math.random() < 0.5;
      this.glow.spawn({
        x: pos.x, y: pos.y, z: pos.z, vx: d.x * sp, vy: d.y * sp, vz: d.z * sp,
        life: 0, max: rand(0.25, 0.5), s0: rand(0.03, 0.06), s1: 0.01,
        r: hot ? 3 : color.r * 2, g: hot ? 2.2 : color.g * 2, b: hot ? 1 : color.b * 2, a0: 1,
        grav: 5, drag: 2.5, shape: 0, rot: Math.random() * 6, rotV: 0,
      });
    }
  }

  /** Becsapódás a homokban: homokszemek, porfelhő, nyom. */
  sand(pos, strength) {
    const s = Math.min(1.4, strength / 7);
    const cnt = this.n(14 + s * 30);
    for (let i = 0; i < cnt; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = rand(0.6, 2.2) * (0.5 + s);
      const k = rand(0.75, 1.05);
      this.soft.spawn({
        x: pos.x + rand(-0.06, 0.06), y: 0.03, z: pos.z + rand(-0.06, 0.06),
        vx: Math.cos(a) * sp, vy: rand(1.2, 3.2) * (0.5 + s), vz: Math.sin(a) * sp,
        life: 0, max: rand(0.5, 0.9), s0: rand(0.018, 0.035), s1: 0.015,
        r: 0.78 * k, g: 0.62 * k, b: 0.42 * k, a0: 0.95, grav: 9.8, drag: 0.6, shape: 1, rot: 0, rotV: 0, floor: 0.01, fadePow: 4,
      });
    }
    for (let i = 0; i < this.n(5 + s * 6); i++) {
      const a = Math.random() * Math.PI * 2;
      this.soft.spawn({
        x: pos.x, y: 0.08, z: pos.z, vx: Math.cos(a) * rand(0.2, 0.7), vy: rand(0.2, 0.6), vz: Math.sin(a) * rand(0.2, 0.7),
        life: 0, max: rand(0.9, 1.5), s0: 0.12, s1: 0.45 + s * 0.3,
        r: 0.85, g: 0.7, b: 0.52, a0: 0.22, grav: -0.1, drag: 2.2, shape: 1, rot: 0, rotV: 0, fadeIn: true,
      });
    }
    // nyom
    const i = this.craterIdx;
    this.craterIdx = (i + 1) % this.craterN;
    const o = new THREE.Object3D();
    const r = 0.3 + s * 0.12;
    o.position.set(pos.x, 0.004, pos.z);
    o.rotation.y = Math.random() * 6.28;
    o.scale.set(r, 1, r);
    o.updateMatrix();
    this.craters.setMatrixAt(i, o.matrix);
    this.craters.instanceMatrix.needsUpdate = true;
    this.craterLife[i] = 0;
  }

  /** Konfetti eső. */
  confetti(at, count = 260) {
    const cols = [[1, 0.25, 0.3], [1, 0.85, 0.2], [0.25, 0.7, 1], [0.35, 1, 0.5], [1, 0.45, 1], [1, 1, 1]];
    for (let i = 0; i < this.n(count); i++) {
      const c = cols[i % cols.length];
      const a = Math.random() * Math.PI * 2, sp = rand(0.5, 3.5);
      this.soft.spawn({
        x: at.x, y: at.y, z: at.z, vx: Math.cos(a) * sp, vy: rand(2, 6), vz: Math.sin(a) * sp,
        life: 0, max: rand(2.6, 4), s0: rand(0.035, 0.055), s1: 0.04,
        r: c[0], g: c[1], b: c[2], a0: 1, grav: 3.2, drag: 1.6, shape: 2, rot: Math.random() * 6, rotV: rand(-12, 12), floor: 0.01, fadePow: 6,
      });
    }
  }

  /** Tűzijáték a tenger fölött (a gép térfele mögött). */
  fireworks(count = 6, spread = 1) {
    for (let i = 0; i < count; i++) this.pending.push({ at: this.time + i * rand(0.25, 0.55) * spread });
  }

  launchRocket() {
    const x = rand(-28, 28), z = rand(-38, -62);
    const p = {
      x, y: 0.5, z, vx: rand(-1.5, 1.5), vy: rand(24, 30), vz: rand(-1, 1),
      life: 0, max: rand(1.0, 1.35), s0: 0.22, s1: 0.16, r: 3, g: 2, b: 1, a0: 1, grav: 9.8, drag: 0.2, shape: 0, rot: 0, rotV: 0,
    };
    p.trail = (q) => {
      this.glow.spawn({ x: q.x, y: q.y, z: q.z, vx: rand(-0.4, 0.4), vy: rand(-1, 0), vz: rand(-0.4, 0.4), life: 0, max: 0.45, s0: 0.16, s1: 0.02, r: 2.5, g: 1.4, b: 0.5, a0: 0.8, grav: 2, drag: 1, shape: 0, rot: 0, rotV: 0 });
    };
    this.glow.spawn(p);
    this.rockets.push(p);
  }

  burst(p) {
    const pal = [[3.2, 0.6, 0.5], [3.4, 2.4, 0.5], [0.6, 1.6, 3.6], [0.8, 3.4, 1.2], [3.2, 0.8, 3.2], [3.4, 3.4, 3.2]];
    const c = pal[Math.floor(Math.random() * pal.length)];
    const c2 = Math.random() < 0.4 ? pal[Math.floor(Math.random() * pal.length)] : c;
    const cnt = this.n(130);
    const sp0 = rand(8, 11);
    for (let i = 0; i < cnt; i++) {
      const d = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1));
      if (d.lengthSq() > 1) { i--; continue; }
      d.normalize();
      const cc = i % 2 ? c : c2;
      const sp = sp0 * rand(0.85, 1.05);
      this.glow.spawn({
        x: p.x, y: p.y, z: p.z, vx: d.x * sp, vy: d.y * sp, vz: d.z * sp,
        life: 0, max: rand(1.6, 2.4), s0: rand(0.35, 0.5), s1: 0.12,
        r: cc[0], g: cc[1], b: cc[2], a0: 1, grav: 3.2, drag: 1.3, shape: 0, rot: Math.random() * 6, rotV: 0, twinkle: Math.random() < 0.5,
      });
    }
    this.glow.spawn({ x: p.x, y: p.y, z: p.z, vx: 0, vy: 0, vz: 0, life: 0, max: 0.35, s0: 9, s1: 4, r: c[0], g: c[1], b: c[2], a0: 0.6, grav: 0, drag: 0, shape: 0, rot: 0, rotV: 0 });
    if (this.audio) this.audio.play('boom', null, 0.55, rand(0.85, 1.1));
  }

  update(dt) {
    this.time += dt;
    for (let i = this.pending.length - 1; i >= 0; i--) {
      if (this.time >= this.pending[i].at) { this.pending.splice(i, 1); this.launchRocket(); }
    }
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      if (r.life >= r.max - dt) { this.burst(r); this.rockets.splice(i, 1); }
    }
    this.glow.update(dt);
    this.soft.update(dt);
    for (const R of this.rings) {
      if (R.life >= R.max) { R.m.visible = false; continue; }
      R.life += dt;
      const k = Math.min(1, R.life / R.max);
      const e = 1 - Math.pow(1 - k, 3);
      const s = R.r0 + (R.r1 - R.r0) * e;
      R.m.scale.set(s, s, s);
      R.m.material.uniforms.uAlpha.value = (1 - k) * 0.9;
      R.m.material.uniforms.uInner.value = 0.55 + 0.35 * k;
    }
    let dirty = false;
    for (let i = 0; i < this.craterN; i++) {
      if (this.craterLife[i] > 12) continue;
      this.craterLife[i] += dt;
      const a = this.craterLife[i] < 9 ? 1 : Math.max(0, 1 - (this.craterLife[i] - 9) / 3);
      this.craterAlpha[i] = a;
      dirty = true;
    }
    if (dirty) this.craters.geometry.attributes.iAlpha.needsUpdate = true;
  }
}
