// A labda: varratos panelminta (normal map), lakk réteg, valódi + kontakt árnyék, becsapódás-jelző, fénycsík
import * as THREE from 'three';
import { BALL_R } from './config.js';

const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const _axis = new THREE.Vector3();
const _col = new THREE.Color();

/** Panel textúra + varrat normal map egyszerre (18 panel, 3 szín). */
function ballMaps() {
  const W = 1024, H = 512;
  const pal = {
    x: [[247, 196, 26], [20, 78, 196]],
    y: [[20, 78, 196], [250, 250, 245]],
    z: [[250, 250, 245], [247, 196, 26]],
  };
  const height = new Float32Array(W * H);
  const cc = document.createElement('canvas');
  cc.width = W; cc.height = H;
  const g = cc.getContext('2d');
  const img = g.createImageData(W, H);
  const d = img.data;
  for (let py = 0; py < H; py++) {
    const theta = ((py + 0.5) / H) * Math.PI;
    const st = Math.sin(theta), ct = Math.cos(theta);
    for (let px = 0; px < W; px++) {
      const phi = ((px + 0.5) / W) * Math.PI * 2;
      const x = -Math.cos(phi) * st, y = ct, z = Math.sin(phi) * st;
      const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
      let face, t, a1, a2;
      if (ax >= ay && ax >= az) { face = 'x'; t = y / ax; a1 = ax; a2 = Math.max(ay, az); }
      else if (ay >= az) { face = 'y'; t = z / ay; a1 = ay; a2 = Math.max(ax, az); }
      else { face = 'z'; t = x / az; a1 = az; a2 = Math.max(ax, ay); }
      const band = Math.abs(t) < 1 / 3 ? 1 : 0;
      const e1 = (a1 - a2) / a1;
      const e2 = Math.abs(Math.abs(t) - 1 / 3);
      const groove = Math.min(sstep(0, 0.045, e1), sstep(0, 0.04, e2));
      // enyhén domború panelek + mély varrat
      const hgt = groove * (0.75 + 0.25 * Math.min(1, Math.min(e1, e2) * 8));
      const i = py * W + px;
      height[i] = hgt;
      const c = pal[face][band];
      const ao = 0.5 + 0.5 * groove;
      // finom bőr szemcse
      const grain = 0.97 + ((Math.sin(px * 12.9898 + py * 78.233) * 43758.5453) % 1) * 0.03;
      d[i * 4] = c[0] * ao * grain;
      d[i * 4 + 1] = c[1] * ao * grain;
      d[i * 4 + 2] = c[2] * ao * grain;
      d[i * 4 + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // logó csík a sárga panelen (egyszerű, saját)
  g.save();
  g.font = '900 34px system-ui, Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(20,40,110,0.75)';
  g.fillText('STRAND · PRO', W * 0.5, H * 0.5);
  g.fillText('STRAND · PRO', 0, H * 0.5);
  g.fillText('STRAND · PRO', W, H * 0.5);
  g.restore();
  const map = new THREE.CanvasTexture(cc);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const nc = document.createElement('canvas');
  nc.width = W; nc.height = H;
  const ng = nc.getContext('2d');
  const nimg = ng.createImageData(W, H);
  const nd = nimg.data;
  const S = 2.2;
  for (let py = 0; py < H; py++) {
    const up = Math.max(0, py - 1), dn = Math.min(H - 1, py + 1);
    for (let px = 0; px < W; px++) {
      const l = (px - 1 + W) % W, r = (px + 1) % W;
      const nx = (height[py * W + l] - height[py * W + r]) * S;
      const ny = (height[dn * W + px] - height[up * W + px]) * S;
      const inv = 1 / Math.hypot(nx, ny, 1);
      const i = (py * W + px) * 4;
      nd[i] = (nx * inv * 0.5 + 0.5) * 255;
      nd[i + 1] = (ny * inv * 0.5 + 0.5) * 255;
      nd[i + 2] = (inv * 0.5 + 0.5) * 255;
      nd[i + 3] = 255;
    }
  }
  ng.putImageData(nimg, 0, 0);
  const normalMap = new THREE.CanvasTexture(nc);
  normalMap.anisotropy = 8;
  return { map, normalMap };
}

function radialTexture(inner, outer) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, inner);
  gr.addColorStop(1, outer);
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// --- fénycsík (szalag, nézet felé forduló, szemenként helyes VR-ban)
const TRAIL_VS = /* glsl */`
attribute vec3 aTan;
attribute float aSide;
attribute float aT;
uniform float uWidth;
varying float vT;
varying float vSide;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 tv = (modelViewMatrix * vec4(aTan, 0.0)).xyz;
  vec3 side = cross(tv, normalize(mv.xyz));
  float l = length(side);
  side = l > 1e-6 ? side / l : vec3(0.0, 1.0, 0.0);
  float w = uWidth * (1.0 - aT * 0.85);
  mv.xyz += side * aSide * w;
  vT = aT;
  vSide = aSide;
  gl_Position = projectionMatrix * mv;
}`;
const TRAIL_FS = /* glsl */`
uniform vec3 uColor;
uniform vec3 uCore;
uniform float uAlpha;
varying float vT;
varying float vSide;
void main() {
  float across = 1.0 - vSide * vSide;
  float along = pow(1.0 - vT, 1.6);
  float core = pow(across, 6.0);
  vec3 col = mix(uColor, uCore, core * (1.0 - vT));
  float a = uAlpha * along * (across * 0.55 + core * 0.6);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// --- becsapódás jelző (pulzáló célkereszt)
const MARK_FS = /* glsl */`
uniform vec3 uColor;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float ring = smoothstep(0.075, 0.0, abs(r - 0.62));
  float dotc = smoothstep(0.16, 0.1, r);
  float ph = fract(uTime * 1.4);
  float wave = smoothstep(0.06, 0.0, abs(r - mix(0.15, 0.98, ph))) * (1.0 - ph);
  float ang = atan(p.y, p.x);
  float ticks = step(0.86, abs(cos(ang * 2.0))) * smoothstep(0.05, 0.0, abs(r - 0.8));
  float fill = (1.0 - smoothstep(0.0, 0.62, r)) * 0.18;
  float a = clamp(ring * 0.95 + dotc + wave * 0.7 + ticks * 0.9 + fill, 0.0, 1.0) * smoothstep(1.0, 0.94, r);
  gl_FragColor = vec4(uColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const MARK_VS = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const TRAIL_N = 24;

export class Ball {
  constructor(scene, quality = 'high') {
    this.pos = new THREE.Vector3(0, 1.5, 1);
    this.vel = new THREE.Vector3();
    this.spin = new THREE.Vector3();
    const { map, normalMap } = ballMaps();
    this.matHigh = new THREE.MeshPhysicalMaterial({
      map, normalMap, normalScale: new THREE.Vector2(1.1, 1.1),
      roughness: 0.46, clearcoat: 0.5, clearcoatRoughness: 0.3, sheen: 0.25, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xffffff),
    });
    this.matNormal = new THREE.MeshStandardMaterial({ map, normalMap, normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.45 });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 48, 32), this.matHigh);
    scene.add(this.mesh);

    // kontakt árnyék (mindig) – a valódi árnyék mellett is segít a magasság becslésében
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: radialTexture('rgba(40,22,8,0.8)', 'rgba(40,22,8,0)'), transparent: true, depthWrite: false }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.renderOrder = 1;
    scene.add(this.shadow);

    // gyors labda körüli izzás
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: radialTexture('rgba(255,236,200,1)', 'rgba(255,140,40,0)'), color: 0xffffff,
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0,
    }));
    this.glow.scale.setScalar(0.6);
    this.glow.renderOrder = 6;
    scene.add(this.glow);

    // becsapódás jelző
    this.markerMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(0.25, 1.6, 0.65) }, uTime: { value: 0 } },
      vertexShader: MARK_VS, fragmentShader: MARK_FS,
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
    });
    this.marker = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), this.markerMat);
    this.marker.rotation.x = -Math.PI / 2;
    this.marker.position.y = 0.014;
    this.marker.visible = false;
    this.marker.renderOrder = 2;
    scene.add(this.marker);
    this.markerRing = this.marker; // régi név kompatibilitás

    // fénycsík
    const n = TRAIL_N;
    const geo = new THREE.BufferGeometry();
    this.trailPos = new Float32Array(n * 2 * 3);
    this.trailTan = new Float32Array(n * 2 * 3);
    const side = new Float32Array(n * 2), tt = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { side[i * 2] = -1; side[i * 2 + 1] = 1; tt[i * 2] = tt[i * 2 + 1] = i / (n - 1); }
    const idx = [];
    for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    geo.setIndex(idx);
    geo.setAttribute('position', new THREE.BufferAttribute(this.trailPos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aTan', new THREE.BufferAttribute(this.trailTan, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSide', new THREE.BufferAttribute(side, 1));
    geo.setAttribute('aT', new THREE.BufferAttribute(tt, 1));
    this.trailMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color() }, uCore: { value: new THREE.Color(2.2, 2.1, 1.9) }, uAlpha: { value: 0 }, uWidth: { value: BALL_R * 0.95 } },
      vertexShader: TRAIL_VS, fragmentShader: TRAIL_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.trail = new THREE.Mesh(geo, this.trailMat);
    this.trail.frustumCulled = false;
    this.trail.renderOrder = 5;
    scene.add(this.trail);
    this.trailPts = Array.from({ length: n }, () => new THREE.Vector3());
    this.trailTimer = 0;
    this.trailAlpha = 0;
    this.setQuality(quality);
  }

  setQuality(q) {
    const high = q === 'high';
    this.mesh.material = high ? this.matHigh : this.matNormal;
    this.mesh.castShadow = high;
    this.shadowMul = high ? 0.6 : 1;
  }

  setVisible(v) {
    this.mesh.visible = v;
    this.shadow.visible = v;
    if (!v) { this.marker.visible = false; this.trail.visible = false; this.glow.visible = false; }
  }

  resetTrail() {
    for (const p of this.trailPts) p.copy(this.pos);
    this.trailAlpha = 0;
  }

  showMarker(point, inCourt) {
    if (!point) { this.marker.visible = false; return; }
    this.marker.visible = true;
    this.marker.position.x = point.x;
    this.marker.position.z = point.z;
    const c = this.markerMat.uniforms.uColor.value;
    if (inCourt) c.setRGB(0.25, 1.6, 0.65); else c.setRGB(1.8, 0.22, 0.16);
  }

  /** Látvány frissítése (pozíció, pörgés, árnyék, csík). */
  updateVisual(dt, time) {
    this.mesh.position.copy(this.pos);
    const w = this.spin.length();
    if (w > 1e-3) this.mesh.rotateOnWorldAxis(_axis.copy(this.spin).divideScalar(w), w * dt);
    const h = Math.max(0, this.pos.y - BALL_R);
    const s = 0.22 + h * 0.06;
    this.shadow.scale.set(s, s, 1);
    this.shadow.position.set(this.pos.x, 0.008, this.pos.z);
    this.shadow.material.opacity = Math.max(0.15, 0.9 - h * 0.12) * this.shadowMul;
    if (this.marker.visible) {
      this.markerMat.uniforms.uTime.value = time;
      const p = 1 + Math.sin(time * 8) * 0.06;
      this.marker.scale.set(p, p, 1);
    }

    // fénycsík: pontok rögzítése ~90 Hz-en, a feje mindig a labdánál
    const speed = this.vel.length();
    const pts = this.trailPts;
    this.trailTimer += dt;
    if (this.trailTimer >= 1 / 90) {
      this.trailTimer = 0;
      for (let i = TRAIL_N - 1; i > 0; i--) pts[i].copy(pts[i - 1]);
    }
    pts[0].copy(this.pos);
    // ugrás (teleport) esetén ne húzzon csíkot
    if (pts[1].distanceToSquared(pts[0]) > 4) this.resetTrail();
    const want = this.mesh.visible ? sstep(5.5, 10, speed) : 0;
    this.trailAlpha += (want - this.trailAlpha) * Math.min(1, dt * (want > this.trailAlpha ? 20 : 4));
    const vis = this.trailAlpha > 0.01;
    this.trail.visible = vis;
    if (vis) {
      const P = this.trailPos, T = this.trailTan;
      for (let i = 0; i < TRAIL_N; i++) {
        const p = pts[i];
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(TRAIL_N - 1, i + 1)];
        const o = i * 6;
        P[o] = P[o + 3] = p.x; P[o + 1] = P[o + 4] = p.y; P[o + 2] = P[o + 5] = p.z;
        T[o] = T[o + 3] = a.x - b.x; T[o + 1] = T[o + 4] = a.y - b.y; T[o + 2] = T[o + 5] = a.z - b.z;
      }
      const g = this.trail.geometry;
      g.attributes.position.needsUpdate = true;
      g.attributes.aTan.needsUpdate = true;
      // szín: hideg fehér-kék → izzó narancs a leütéseknél
      const heat = sstep(10, 16, speed);
      _col.setRGB(0.45 + heat * 1.9, 0.95 - heat * 0.25, 1.6 - heat * 1.4);
      this.trailMat.uniforms.uColor.value.copy(_col);
      this.trailMat.uniforms.uAlpha.value = this.trailAlpha;
    }
    // izzás
    const ga = sstep(9, 15, speed) * (this.mesh.visible ? 1 : 0);
    this.glow.visible = ga > 0.01;
    if (this.glow.visible) {
      this.glow.position.copy(this.pos);
      this.glow.material.opacity = ga * 0.75;
      this.glow.scale.setScalar(0.45 + ga * 0.35);
    }
  }
}
