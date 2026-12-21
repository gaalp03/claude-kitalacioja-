// Környezet: trópusi strand naplementében vagy éjszakai fényekben.
// HDR égbolt + környezeti fény, tükröződő tenger hullámtöréssel, homokdűnék, pálmák,
// lelátók animált közönséggel, reflektorok, fényfüzérek, fáklyák, sirályok, hajók – és a pálya.
import * as THREE from 'three';
import { Sky, SUN_DIR } from './sky.js';
import { Billboards } from './glow.js';
import {
  rng, makeFbm, makeNoise2, pixelTex, canvasTex, normalMapFromHeight, mergeGeos, mat,
  clamp, smoothstep,
} from './util.js';

export const WATER_Y = -0.45;
const shoreZ = (x) => -16 + 2.5 * Math.sin(x * 0.045) + 1.2 * Math.sin(x * 0.11 + 1.0);

/** A terep magassága (a pálya környéke sík, y = 0). */
export function terrainH(x, z) {
  let h = clamp((z - shoreZ(x)) * 0.075, -2.6, 0);
  const r = Math.hypot(x, Math.max(z, 0));
  const m = smoothstep(30, 62, r) * smoothstep(-14, 8, z);
  if (m > 0) {
    const dune = 1.4 + 1.1 * Math.sin(x * 0.055 + 0.6 * Math.sin(z * 0.04)) * Math.cos(z * 0.05 + 0.3)
      + 0.7 * Math.sin(x * 0.12 + z * 0.08) + 0.35 * Math.sin(x * 0.27 - z * 0.19);
    h += m * Math.max(0, dune) * 1.3 + smoothstep(110, 260, r) * 14 * (0.7 + 0.3 * Math.sin(x * 0.02 + z * 0.015));
  }
  // öböl: a két oldalon dombok futnak le a tengerig
  h += smoothstep(150, 330, Math.abs(x)) * 16 * (0.75 + 0.25 * Math.sin(z * 0.03 + x * 0.01));
  return h;
}

function axis(ranges) {
  const out = [];
  for (const [a, b, step] of ranges) {
    const n = Math.max(1, Math.round((b - a) / step));
    for (let i = 0; i < n; i++) out.push(a + ((b - a) * i) / n);
  }
  out.push(ranges[ranges.length - 1][1]);
  return out;
}

// napszak beállítások (lineáris színek)
const TOD = {
  sunset: {
    exposure: 0.92, env: 1.0,
    sun: [1.0, 0.6, 0.34], sunI: 3.1, elev: 0.38,
    hemiSky: [0.42, 0.36, 0.62], hemiGround: [0.5, 0.32, 0.18], hemiI: 0.25,
    fog: [0.86, 0.43, 0.27], fogD: 0.0036,
    lamps: 0.32, cones: 0.06, pools: 0.18, flames: 0.8,
    deep: [0.010, 0.032, 0.065], shallow: [0.035, 0.16, 0.18], glint: [26, 13, 5], foam: [0.95, 0.7, 0.58],
    island: [0.26, 0.12, 0.2], birds: true, screen: 1.0,
  },
  night: {
    exposure: 1.05, env: 0.55,
    sun: [0.8, 0.88, 1.0], sunI: 2.5, elev: 1.05,
    hemiSky: [0.12, 0.16, 0.3], hemiGround: [0.2, 0.13, 0.08], hemiI: 0.55,
    fog: [0.014, 0.019, 0.036], fogD: 0.0055,
    lamps: 1.0, cones: 0.32, pools: 1.0, flames: 1.15,
    deep: [0.002, 0.006, 0.014], shallow: [0.006, 0.02, 0.028], glint: [4, 4.4, 5.2], foam: [0.08, 0.09, 0.11],
    island: [0.006, 0.008, 0.016], birds: false, screen: 1.25,
  },
};

// -------------------------------------------------------------------- textúrák
function sandAlbedo() {
  const f = makeFbm(11, 16, 4);
  const sp = rng(3);
  return pixelTex(512, 512, (u, v) => {
    const n = f(u, v);
    let k = 0.9 + (n - 0.5) * 0.22;
    const s = sp();
    if (s > 0.985) k *= 1.18; else if (s < 0.012) k *= 0.72;
    return [232 * k, 222 * k, 205 * k];
  }, { repeat: [1, 1] });
}

function sandNormal() {
  const f = makeFbm(21, 4, 3);
  const g = makeFbm(23, 64, 2);
  return normalMapFromHeight(512, 512, (u, v) => {
    const ph = (v * 14 + f(u, v) * 1.6) * Math.PI * 2;
    const ripple = Math.pow(0.5 + 0.5 * Math.sin(ph), 1.6);
    return ripple * 0.9 + g(u, v) * 0.5;
  }, 2.2, { repeat: [1, 1] });
}

function waterNormal() {
  const f = makeFbm(41, 8, 5);
  return normalMapFromHeight(256, 256, (u, v) => f(u, v), 5, { repeat: [1, 1] });
}

function noiseTex() {
  const f = makeFbm(51, 8, 4);
  return pixelTex(256, 256, (u, v) => { const n = f(u, v) * 255; return [n, n, n]; }, { srgb: false, repeat: [1, 1] });
}

function barkTextures() {
  const f = makeFbm(61, 8, 3);
  const ringH = (u, v) => {
    const ph = v * 26;
    const fr = ph - Math.floor(ph);
    return Math.pow(fr, 3) * 0.8 + f(u, v) * 0.35;
  };
  const map = pixelTex(128, 512, (u, v) => {
    const h = ringH(u, v);
    const k = 0.55 + h * 0.5;
    return [120 * k, 98 * k, 74 * k];
  }, { repeat: [1, 1] });
  const normal = normalMapFromHeight(128, 512, ringH, 3, { repeat: [1, 1] });
  return { map, normal };
}

function frondTexture() {
  const R = rng(71);
  return canvasTex(256, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.lineCap = 'round';
    const N = 58;
    for (let i = 0; i < N; i++) {
      const t = 0.06 + (i / N) * 0.92;
      const y = h * (1 - t);
      const env = Math.sin(Math.PI * Math.min(1, t * 1.05));
      for (const s of [-1, 1]) {
        const len = w * 0.47 * (0.55 + 0.45 * env);
        const shade = 0.75 + R() * 0.35;
        const tip = t > 0.8 ? 0.4 : 0;
        g.strokeStyle = `rgb(${(70 + tip * 80) * shade},${(128 + tip * 30) * shade},${46 * shade})`;
        g.lineWidth = 4.5 + 5.5 * env;
        g.beginPath();
        g.moveTo(w / 2, y);
        g.quadraticCurveTo(w / 2 + s * len * 0.45, y - 8 - 10 * env, w / 2 + s * len, y - 22 * env - 10);
        g.stroke();
      }
    }
    g.strokeStyle = '#7d7a32';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(w / 2, h);
    g.lineTo(w / 2, 4);
    g.stroke();
  }, { anisotropy: 4 });
}

function grassTexture() {
  const R = rng(81);
  return canvasTex(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.lineCap = 'round';
    for (let i = 0; i < 34; i++) {
      const x = 10 + R() * (w - 20);
      const bend = (R() - 0.5) * 50;
      const hh = h * (0.45 + R() * 0.5);
      const c = 0.7 + R() * 0.4;
      g.strokeStyle = `rgb(${150 * c},${150 * c},${70 * c})`;
      g.lineWidth = 2 + R() * 2;
      g.beginPath();
      g.moveTo(x, h);
      g.quadraticCurveTo(x + bend * 0.3, h - hh * 0.6, x + bend, h - hh);
      g.stroke();
    }
  }, { anisotropy: 4 });
}

function bannerTexture() {
  return canvasTex(2048, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, '#0b2a6b'); gr.addColorStop(0.5, '#1050c8'); gr.addColorStop(1, '#0b2a6b');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffb02e';
    g.fillRect(0, 0, w, 8);
    g.fillRect(0, h - 8, w, 8);
    g.font = '900 72px system-ui, Arial, sans-serif';
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    const items = ['STRAND KUPA', '★', 'VR RÖPLABDA', '☀', 'BEACH SERIES', '★'];
    for (let i = 0; i < 6; i++) {
      g.fillStyle = i % 2 ? '#ffd25a' : '#ffffff';
      g.fillText(items[i], (i + 0.5) * (w / 6), h / 2 + 4);
    }
  }, { anisotropy: 8 });
}

function netTexture() {
  const t = canvasTex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#202020';
    g.lineWidth = 3;
    const step = 32;
    for (let x = 0; x <= w; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = '#111';
    for (let x = 0; x <= w; x += step) for (let y = 0; y <= h; y += step) g.fillRect(x - 2.5, y - 2.5, 5, 5);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function netBandTexture() {
  const t = canvasTex(1024, 64, (g, w, h) => {
    g.fillStyle = '#f4f6f8';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#1050c8';
    g.font = '900 40px system-ui, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('STRAND KUPA', w * 0.25, h / 2 + 2);
    g.fillStyle = '#e0342f';
    g.fillText('VR RÖPLABDA', w * 0.75, h / 2 + 2);
  });
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

function stripeTexture(a, b, n = 10) {
  return canvasTex(16, 256, (g, w, h) => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = i % 2 ? a : b;
      g.fillRect(0, (i * h) / n, w, h / n);
    }
  });
}

function signTexture(text, color) {
  return canvasTex(512, 160, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.font = '900 96px system-ui, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = color;
    g.shadowBlur = 26;
    g.lineWidth = 10;
    g.strokeStyle = color;
    g.strokeText(text, w / 2, h / 2 + 6);
    g.shadowBlur = 8;
    g.fillStyle = '#ffffff';
    g.fillText(text, w / 2, h / 2 + 6);
  });
}

// -------------------------------------------------------------------- shaderek
const seaVert = /* glsl */`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const seaFrag = /* glsl */`
uniform samplerCube uSky;
uniform sampler2D uNormal;
uniform sampler2D uNoise;
uniform float uTime;
uniform float uWater;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uFoam;
varying vec3 vW;
float shoreZ(float x) { return -16.0 + 2.5 * sin(x * 0.045) + 1.2 * sin(x * 0.11 + 1.0); }
float groundH(vec2 p) { return clamp((p.y - shoreZ(p.x)) * 0.075, -2.6, 0.0); }
void main() {
  vec3 toCam = cameraPosition - vW;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  vec2 p = vW.xz;
  float t = uTime;
  vec2 n1 = texture2D(uNormal, p * 0.045 + vec2(t * 0.010, t * 0.006)).xy * 2.0 - 1.0;
  vec2 n2 = texture2D(uNormal, p * 0.12 + vec2(-t * 0.018, t * 0.012)).xy * 2.0 - 1.0;
  vec2 n3 = texture2D(uNormal, p * 0.016 + vec2(t * 0.004, -t * 0.005)).xy * 2.0 - 1.0;
  vec2 nn = n1 + n2 * 0.55 + n3 * 0.9;
  float far = clamp(dist / 240.0, 0.0, 1.0);
  nn *= mix(0.5, 0.1, far);
  vec3 N = normalize(vec3(nn.x, 1.0, nn.y));
  vec3 R = reflect(-V, N);
  R.y = max(R.y, 0.003);
  vec3 refl = textureCube(uSky, R).rgb;
  float cosT = clamp(dot(N, V), 0.0, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - cosT, 5.0);
  float depth = uWater - groundH(p);
  vec3 body = mix(uShallow, uDeep, smoothstep(0.0, 2.3, depth));
  vec3 col = mix(body, refl, F);
  float sd = max(dot(R, uSunDir), 0.0);
  col += uSunCol * (pow(sd, 1400.0) * 1.2 + pow(sd, 160.0) * 0.05);
  // part menti hab és befutó hullámvonalak
  float fn = texture2D(uNoise, p * 0.22 + vec2(t * 0.02, -t * 0.013)).r;
  float fn2 = texture2D(uNoise, p * 0.6 - vec2(t * 0.03, 0.0)).r;
  float edge = smoothstep(0.16, 0.0, depth - 0.05 * fn);
  float lines = smoothstep(0.82, 1.0, sin(depth * 7.5 - t * 1.5 + fn * 2.6)) * smoothstep(1.7, 0.25, depth) * smoothstep(0.02, 0.15, depth);
  float foam = clamp(edge * (0.45 + 0.75 * fn2) + lines * 0.6 * fn2, 0.0, 1.0);
  col = mix(col, uFoam, foam);
  vec3 hz = textureCube(uSky, normalize(vec3(-V.x, 0.006, -V.z))).rgb;
  col = mix(col, hz, smoothstep(140.0, 640.0, dist) * 0.92);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const coneVert = /* glsl */`
varying vec3 vN;
varying vec3 vV;
varying float vT;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vV = cameraPosition - w.xyz;
  vT = uv.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const coneFrag = /* glsl */`
uniform float uIntensity;
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vV;
varying float vT;
void main() {
  float f = abs(dot(normalize(vN), normalize(vV)));
  float a = pow(f, 2.0) * pow(vT, 1.6) * uIntensity;
  gl_FragColor = vec4(uColor * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const poolVert = /* glsl */`
attribute float aPhase;
uniform float uTime;
varying vec2 vUv;
varying float vFl;
void main() {
  vUv = uv * 2.0 - 1.0;
  vFl = 1.0 + 0.18 * sin(uTime * 9.0 + aPhase) + 0.1 * sin(uTime * 23.0 + aPhase * 2.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const poolFrag = /* glsl */`
uniform float uIntensity;
varying vec2 vUv;
varying float vFl;
void main() {
  float r2 = dot(vUv, vUv);
  float a = exp(-r2 * 3.2) * uIntensity * vFl;
  gl_FragColor = vec4(vec3(1.0, 0.55, 0.22) * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// -------------------------------------------------------------------- világ
export class World {
  constructor(scene, renderer, opts = {}) {
    this.scene = scene;
    this.renderer = renderer;
    this.quality = opts.quality || 'high';
    this.timeMode = opts.time || 'sunset';
    this.time = 0;
    this.excite = 0;
    this.netAnim = 0;
    this.netAnimX = 0;
    this.courtGroup = new THREE.Group();
    scene.add(this.courtGroup);
    this.crowdU = { uTime: { value: 0 }, uExcite: { value: 0 } };
    this.swayU = { uTime: { value: 0 } };
    this.sky = new Sky(renderer, opts.skySize || 1024);
    this.casters = [];
    this.buildLights();
    this.buildTerrain();
    this.buildSea();
    this.buildFarAway();
    this.buildPalms();
    this.buildGrass();
    this.buildStands();
    this.buildProps();
    this.buildLightRig();
    this.buildBirds();
    this.setQuality(this.quality);
    this.setTimeOfDay(this.timeMode);
  }

  // ---------------------------------------------------------------- fények
  buildLights() {
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    const s = this.sun.shadow;
    s.mapSize.set(2048, 2048);
    s.camera.left = -18; s.camera.right = 18; s.camera.top = 18; s.camera.bottom = -18;
    s.camera.near = 1; s.camera.far = 160;
    s.bias = -0.0004;
    s.normalBias = 0.035;
    s.radius = 2.5;
    this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.3);
    this.scene.add(this.hemi);
    this.scene.fog = new THREE.FogExp2(0xffffff, 0.004);
  }

  // ---------------------------------------------------------------- terep
  buildTerrain() {
    const xs = axis([[-420, -150, 12], [-150, -60, 5], [-60, 60, 2], [60, 150, 5], [150, 420, 12]]);
    const zs = axis([[-110, -42, 4], [-42, -8, 1.5], [-8, 40, 2], [40, 110, 5], [110, 360, 12]]);
    const nx = xs.length, nz = zs.length;
    const pos = new Float32Array(nx * nz * 3);
    const uv = new Float32Array(nx * nz * 2);
    const col = new Float32Array(nx * nz * 3);
    const noise = makeNoise2(31, 512);
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j];
        const h = terrainH(x, z);
        const k = j * nx + i;
        pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
        uv[k * 2] = x / 4; uv[k * 2 + 1] = -z / 4;
        const n = noise(x * 0.06 + 100, z * 0.06 + 100) * 0.6 + noise(x * 0.23 + 300, z * 0.23) * 0.4;
        const v = 0.88 + n * 0.2;
        let r = 0.92 * v, g = 0.74 * v, b = 0.52 * v;
        const wet = smoothstep(-0.02, -0.4, h);
        r += (0.5 - r) * wet; g += (0.38 - g) * wet; b += (0.27 - b) * wet;
        const under = smoothstep(WATER_Y, WATER_Y - 0.5, h);
        r += (0.3 - r) * under; g += (0.25 - g) * under; b += (0.19 - b) * under;
        const veg = smoothstep(3, 9, h) * (0.6 + 0.4 * n);
        r += (0.3 - r) * veg; g += (0.33 - g) * veg; b += (0.18 - b) * veg;
        col[k * 3] = r; col[k * 3 + 1] = g; col[k * 3 + 2] = b;
      }
    }
    const idx = [];
    for (let j = 0; j < nz - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    this.sandMat = new THREE.MeshStandardMaterial({
      map: sandAlbedo(), normalMap: sandNormal(), normalScale: new THREE.Vector2(0.32, 0.32),
      vertexColors: true, roughness: 0.96, metalness: 0,
    });
    this.terrain = new THREE.Mesh(geo, this.sandMat);
    this.terrain.receiveShadow = true;
    this.terrain.renderOrder = -2;
    this.scene.add(this.terrain);
  }

  // ---------------------------------------------------------------- tenger
  buildSea() {
    const geo = new THREE.PlaneGeometry(1600, 760, 1, 1);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, -14 - 380);
    this.seaU = {
      uSky: { value: null },
      uNormal: { value: waterNormal() },
      uNoise: { value: noiseTex() },
      uTime: { value: 0 },
      uWater: { value: WATER_Y },
      uSunDir: { value: SUN_DIR.clone() },
      uSunCol: { value: new THREE.Color() },
      uDeep: { value: new THREE.Color() },
      uShallow: { value: new THREE.Color() },
      uFoam: { value: new THREE.Color() },
    };
    this.sea = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: this.seaU, vertexShader: seaVert, fragmentShader: seaFrag }));
    this.sea.position.y = WATER_Y;
    this.sea.renderOrder = -1;
    this.scene.add(this.sea);
  }

  buildFarAway() {
    const R = rng(91);
    const parts = [];
    for (const [x, z, r, h] of [[-150, -270, 46, 22], [115, -300, 60, 30], [270, -235, 34, 14], [-300, -210, 40, 18]]) {
      const g = new THREE.SphereGeometry(1, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i);
        const k = 1 + (R() - 0.5) * 0.18 * y;
        p.setXYZ(i, p.getX(i) * k, y * (0.85 + R() * 0.3), p.getZ(i) * k);
      }
      g.computeVertexNormals();
      parts.push({ geo: g, matrix: mat(x, WATER_Y - 1, z, 0, R() * 3, 0, r, h, r * 0.4) });
    }
    this.islandMat = new THREE.MeshBasicMaterial({ color: 0x442233, fog: true });
    this.scene.add(new THREE.Mesh(mergeGeos(parts), this.islandMat));
    // világítótorony a jobb oldali szigeten
    const lh = new THREE.Mesh(
      mergeGeos([
        { geo: new THREE.CylinderGeometry(1.2, 1.8, 16, 10), matrix: mat(118, 34, -300), color: 0xdddddd },
        { geo: new THREE.CylinderGeometry(1.5, 1.5, 2.2, 10), matrix: mat(118, 43, -300), color: 0x332222 },
      ]),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }),
    );
    this.scene.add(lh);
    this.lighthouse = new THREE.Vector3(118, 43, -300);
    // hajók: vitorlás és jacht
    const boat = [];
    const hull = new THREE.CylinderGeometry(0.9, 0.5, 7, 8, 1);
    hull.rotateX(Math.PI / 2);
    hull.scale(1, 0.5, 1);
    boat.push({ geo: hull, matrix: mat(0, 0.25, 0), color: 0x2a2f3a });
    boat.push({ geo: new THREE.CylinderGeometry(0.06, 0.08, 9, 6), matrix: mat(0, 4.8, 0.3), color: 0xbbbbbb });
    const sail = new THREE.BufferGeometry();
    sail.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 0.4, 0, 9, 0.35, 0, 1.2, -2.8, 0, 1, 0.4, 0, 1.2, -2.8, 0, 9, 0.35], 3));
    sail.computeVertexNormals();
    boat.push({ geo: sail, color: 0xf2ece0 });
    const jib = new THREE.BufferGeometry();
    jib.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 0.6, 0, 8, 0.4, 0, 1, 3.2, 0, 1, 0.6, 0, 1, 3.2, 0, 8, 0.4], 3));
    jib.computeVertexNormals();
    boat.push({ geo: jib, color: 0xe8dcc8 });
    const boatMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide });
    this.boat = new THREE.Mesh(mergeGeos(boat), boatMat);
    this.boat.position.set(-62, WATER_Y, -120);
    this.boat.rotation.y = 0.9;
    this.scene.add(this.boat);
    const yacht = [];
    yacht.push({ geo: new THREE.BoxGeometry(3, 1.4, 14), matrix: mat(0, 0.6, 0), color: 0xf4f4f4 });
    yacht.push({ geo: new THREE.BoxGeometry(2.4, 1.2, 6), matrix: mat(0, 1.9, -1), color: 0xe8e8e8 });
    yacht.push({ geo: new THREE.BoxGeometry(2.45, 0.4, 5.6), matrix: mat(0, 2.0, -1), color: 0x16202c });
    this.yacht = new THREE.Mesh(mergeGeos(yacht), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 }));
    this.yacht.position.set(84, WATER_Y, -175);
    this.yacht.rotation.y = -0.5;
    this.yacht.updateMatrixWorld();
    this.scene.add(this.yacht);
  }

  // ---------------------------------------------------------------- pálmák
  buildPalms() {
    const R = rng(5);
    const spots = [
      [-15, -9], [-17.5, 3], [-14.5, 13.5], [-23, -3], [-20.5, 18],
      [16, -18], [17.5, 4], [14.5, 14.5], [23.5, -2], [21, 19.5],
      [-6, 23], [5.5, 25], [-12.5, 28], [13.5, 30], [-11, -20], [-27, -13], [28, -12], [0.5, 35],
    ];
    const tg = new THREE.CylinderGeometry(0.02, 0.034, 1, 9, 16, true);
    tg.translate(0, 0.5, 0);
    const p = tg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      const bulge = 1 + 0.07 * Math.max(0, Math.sin(y * 150));
      p.setXYZ(i, p.getX(i) * bulge + 0.16 * y * y, y, p.getZ(i) * bulge);
    }
    tg.computeVertexNormals();
    const bark = barkTextures();
    const trunkMat = new THREE.MeshStandardMaterial({ map: bark.map, normalMap: bark.normal, roughness: 0.92 });
    const FR = 11;
    this.palmTrunks = new THREE.InstancedMesh(tg, trunkMat, spots.length);
    this.palmFronds = new THREE.InstancedMesh(frondGeometry(), new THREE.MeshStandardMaterial({
      map: frondTexture(), alphaTest: 0.45, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.75,
    }), spots.length * FR);
    this.palmCocos = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshStandardMaterial({ color: 0x4a3418, roughness: 0.6 }), spots.length * 3);
    this.palms = [];
    const o = new THREE.Object3D();
    spots.forEach(([x, z], i) => {
      const h = 6 + R() * 3.2;
      const yaw = R() * Math.PI * 2;
      const lean = 0.6 + R() * 0.8;
      const y0 = terrainH(x, z);
      o.position.set(x, y0 - 0.1, z);
      o.rotation.set(0, yaw, 0);
      o.scale.set(6 * lean, h, 6);
      o.updateMatrix();
      this.palmTrunks.setMatrixAt(i, o.matrix);
      const top = new THREE.Vector3(0.16, 1, 0).applyMatrix4(o.matrix);
      const fronds = [];
      for (let k = 0; k < FR; k++) {
        fronds.push({ a: (k / FR) * Math.PI * 2 + R() * 0.35, d: -0.05 - R() * 0.5 + (k % 3 === 0 ? 0.35 : 0), s: 0.8 + R() * 0.35, tw: (R() - 0.5) * 0.4 });
      }
      this.palms.push({ top, yaw, fronds, phase: R() * 10, index: i });
    });
    this.palmTrunks.instanceMatrix.needsUpdate = true;
    for (const m of [this.palmTrunks, this.palmFronds, this.palmCocos]) {
      m.castShadow = true;
      m.receiveShadow = true;
      m.frustumCulled = false;
      this.scene.add(m);
    }
    this.updatePalms(0);
  }

  updatePalms(time) {
    const o = this._po || (this._po = new THREE.Object3D());
    o.rotation.order = 'YZX';
    const c = this._pc || (this._pc = new THREE.Object3D());
    let li = 0;
    for (const p of this.palms) {
      const wind = Math.sin(time * 0.9 + p.phase) * 0.5 + Math.sin(time * 2.3 + p.phase * 1.7) * 0.2;
      for (const f of p.fronds) {
        o.position.copy(p.top);
        o.rotation.set(f.tw + wind * 0.05, p.yaw + f.a + Math.sin(time * 0.7 + f.a) * 0.03, f.d + wind * 0.06 * (0.6 + Math.sin(f.a * 3.0)));
        o.scale.setScalar(f.s);
        o.updateMatrix();
        this.palmFronds.setMatrixAt(li++, o.matrix);
      }
      for (let k = 0; k < 3; k++) {
        const a = p.yaw + k * 2.1;
        c.position.set(p.top.x + Math.cos(a) * 0.17, p.top.y - 0.2 - (k === 2 ? 0.08 : 0), p.top.z + Math.sin(a) * 0.17);
        c.updateMatrix();
        this.palmCocos.setMatrixAt(p.index * 3 + k, c.matrix);
      }
    }
    this.palmFronds.instanceMatrix.needsUpdate = true;
    this.palmCocos.instanceMatrix.needsUpdate = true;
  }

  buildGrass() {
    const R = rng(13);
    const g = [];
    for (let k = 0; k < 3; k++) {
      const q = new THREE.PlaneGeometry(0.9, 0.6);
      q.translate(0, 0.3, 0);
      q.rotateY((k / 3) * Math.PI);
      g.push(q);
    }
    const geo = mergeGeos(g);
    const m = new THREE.MeshStandardMaterial({ map: grassTexture(), alphaTest: 0.4, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.9 });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = this.swayU.uTime;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          #ifdef USE_INSTANCING
          float ph = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z * 0.3;
          #else
          float ph = 0.0;
          #endif
          transformed.x += sin(uTime * 1.9 + ph) * 0.07 * position.y;
          transformed.z += cos(uTime * 1.4 + ph) * 0.05 * position.y;`);
    };
    const N = 320;
    const inst = new THREE.InstancedMesh(geo, m, N);
    const o = new THREE.Object3D();
    let n = 0;
    for (let tries = 0; tries < 6000 && n < N; tries++) {
      const x = (R() - 0.5) * 160, z = -12 + R() * 90;
      const h = terrainH(x, z);
      const nearPalm = this.palms.some((p) => Math.hypot(p.top.x - x, p.top.z - z) < 2.2);
      if (h < 0.25 && !nearPalm) continue;
      if (Math.abs(x) < 13 && z < 22) continue;
      o.position.set(x, h - 0.03, z);
      o.rotation.set(0, R() * 6.28, 0);
      o.scale.setScalar(0.7 + R() * 0.9);
      o.updateMatrix();
      inst.setMatrixAt(n++, o.matrix);
    }
    inst.count = n;
    inst.receiveShadow = true;
    this.scene.add(inst);
  }

  // ---------------------------------------------------------------- lelátók és közönség
  buildStands() {
    const R = rng(17);
    const rows = 5, cols = 18;
    const steps = [];
    const rails = [];
    const seatCols = [0xff7a1a, 0x16a0c8];
    const standM = (side) => new THREE.Matrix4().makeTranslation(side * 8.5, 0, 0.5).multiply(new THREE.Matrix4().makeRotationY(side < 0 ? Math.PI : 0));
    for (const side of [-1, 1]) {
      const G = standM(side);
      for (let r = 0; r < rows; r++) {
        const hh = 0.4 + r * 0.45;
        steps.push({ geo: new THREE.BoxGeometry(0.9, hh, 13.4), matrix: G.clone().multiply(mat(r * 0.9 + 0.45, hh / 2, 0)), color: r % 2 ? 0x3b5470 : 0x34495e });
        steps.push({ geo: new THREE.BoxGeometry(0.42, 0.06, 13.2), matrix: G.clone().multiply(mat(r * 0.9 + 0.62, hh + 0.03, 0)), color: seatCols[r % 2] });
      }
      const topY = 0.4 + (rows - 1) * 0.45;
      rails.push({ geo: new THREE.CylinderGeometry(0.035, 0.035, 13.4, 6), matrix: G.clone().multiply(mat(rows * 0.9 - 0.05, topY + 1.0, 0, Math.PI / 2, 0, 0)) });
      for (let i = 0; i <= 6; i++) {
        rails.push({ geo: new THREE.CylinderGeometry(0.03, 0.03, 1.0, 6), matrix: G.clone().multiply(mat(rows * 0.9 - 0.05, topY + 0.5, -6.6 + i * 2.2)) });
      }
      for (let i = 0; i <= 4; i++) {
        rails.push({ geo: new THREE.BoxGeometry(0.08, topY, 0.08), matrix: G.clone().multiply(mat(rows * 0.9 - 0.04, topY / 2, -6.6 + i * 3.3)) });
      }
    }
    const stepsMesh = new THREE.Mesh(mergeGeos(steps), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.35 }));
    stepsMesh.castShadow = true;
    stepsMesh.receiveShadow = true;
    const railMesh = new THREE.Mesh(mergeGeos(rails.map((r) => ({ ...r, color: 0xc8cdd2 }))), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.85 }));
    this.scene.add(stepsMesh, railMesh);
    // reklámtábla a lelátók előtt
    const bt = bannerTexture();
    const banners = [];
    for (const side of [-1, 1]) {
      banners.push({ geo: new THREE.PlaneGeometry(13.2, 0.7), matrix: mat(side * 8.42, 0.42, 0.5, 0, -side * Math.PI / 2, 0) });
    }
    this.bannerMat = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.5, emissive: 0xffffff, emissiveMap: bt, emissiveIntensity: 0.15 });
    this.scene.add(new THREE.Mesh(mergeGeos(banners), this.bannerMat));

    // közönség: egyetlen instancolt mesh, a mozgás (ugrálás, integetés) a GPU-n fut
    const personParts = [];
    const addP = (geo, matrix, part, arm = 0) => {
      const g = geo.index ? geo.toNonIndexed() : geo;
      g.applyMatrix4(matrix);
      const n = g.attributes.position.count;
      g.setAttribute('aPart', new THREE.Float32BufferAttribute(new Float32Array(n).fill(part), 1));
      g.setAttribute('aArm', new THREE.Float32BufferAttribute(new Float32Array(n).fill(arm), 1));
      personParts.push(g);
    };
    addP(new THREE.CylinderGeometry(0.075, 0.07, 0.5, 6), mat(-0.1, 0.25, 0), 3);
    addP(new THREE.CylinderGeometry(0.075, 0.07, 0.5, 6), mat(0.1, 0.25, 0), 3);
    addP(new THREE.CylinderGeometry(0.17, 0.2, 0.55, 8), mat(0, 0.76, 0), 1);
    addP(new THREE.SphereGeometry(0.115, 10, 8), mat(0, 1.17, 0), 0);
    addP(new THREE.SphereGeometry(0.12, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), mat(0, 1.19, -0.01), 2);
    addP(new THREE.CylinderGeometry(0.05, 0.045, 0.56, 6), mat(-0.235, 0.74, 0), 0, -1);
    addP(new THREE.CylinderGeometry(0.05, 0.045, 0.56, 6), mat(0.235, 0.74, 0), 0, 1);
    const pg = new THREE.BufferGeometry();
    {
      let n = 0;
      for (const g of personParts) n += g.attributes.position.count;
      const P = new Float32Array(n * 3), N = new Float32Array(n * 3), A = new Float32Array(n), B = new Float32Array(n);
      let o = 0;
      for (const g of personParts) {
        const c = g.attributes.position.count;
        P.set(g.attributes.position.array, o * 3);
        N.set(g.attributes.normal.array, o * 3);
        A.set(g.attributes.aPart.array, o);
        B.set(g.attributes.aArm.array, o);
        o += c;
      }
      pg.setAttribute('position', new THREE.BufferAttribute(P, 3));
      pg.setAttribute('normal', new THREE.BufferAttribute(N, 3));
      pg.setAttribute('aPart', new THREE.BufferAttribute(A, 1));
      pg.setAttribute('aArm', new THREE.BufferAttribute(B, 1));
    }
    const count = rows * cols * 2;
    const shirt = new Float32Array(count * 3), skin = new Float32Array(count * 3), par = new Float32Array(count * 4);
    const shirtCols = [0xe74c3c, 0xf1c40f, 0x3498db, 0xffffff, 0x2ecc71, 0xe67e22, 0x9b59b6, 0x1abc9c, 0xff6b9a, 0x222831, 0xff3b6b, 0x00b4d8];
    const skins = [[0.62, 0.36, 0.24], [0.48, 0.27, 0.16], [0.26, 0.14, 0.08], [0.75, 0.5, 0.36], [0.16, 0.09, 0.05]];
    const c = new THREE.Color();
    const cm = new THREE.MeshStandardMaterial({ roughness: 0.8 });
    this.crowd = new THREE.InstancedMesh(pg, cm, count);
    const o3 = new THREE.Object3D();
    let k = 0;
    for (const side of [-1, 1]) {
      const G = standM(side);
      for (let r = 0; r < rows; r++) {
        for (let i = 0; i < cols; i++) {
          const empty = R() < 0.12;
          const local = new THREE.Vector3(r * 0.9 + 0.55, 0.4 + r * 0.45 + 0.02, -6.1 + (i / (cols - 1)) * 12.2 + (R() - 0.5) * 0.25);
          o3.position.copy(local.applyMatrix4(G));
          if (empty) o3.position.y = -50;
          o3.rotation.set(0, (side > 0 ? -Math.PI / 2 : Math.PI / 2) + (R() - 0.5) * 0.5, 0);
          o3.scale.setScalar(0.92 + R() * 0.16);
          o3.updateMatrix();
          this.crowd.setMatrixAt(k, o3.matrix);
          c.setHex(shirtCols[Math.floor(R() * shirtCols.length)]);
          shirt.set([c.r, c.g, c.b], k * 3);
          skin.set(skins[Math.floor(R() * skins.length)], k * 3);
          par.set([R() * 6.28, R(), R() * 0.6 + 0.4, R() < 0.85 ? 0.55 + R() * 0.45 : 0.15], k * 4);
          k++;
        }
      }
    }
    pg.setAttribute('iShirt', new THREE.InstancedBufferAttribute(shirt, 3));
    pg.setAttribute('iSkin', new THREE.InstancedBufferAttribute(skin, 3));
    pg.setAttribute('iPar', new THREE.InstancedBufferAttribute(par, 4));
    const U = this.crowdU;
    cm.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = U.uTime;
      sh.uniforms.uExcite = U.uExcite;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
          attribute float aPart; attribute float aArm; attribute vec3 iShirt; attribute vec3 iSkin; attribute vec4 iPar;
          uniform float uTime; uniform float uExcite;
          varying vec3 vCrowd;
          float crowdArm(){ float ex = uExcite * iPar.w;
            float idle = 0.1 + 0.06 * sin(uTime * 1.3 + iPar.x);
            float wave = 2.55 + 0.35 * sin(uTime * 11.0 + iPar.x + aArm);
            return mix(idle, wave, clamp(ex * 1.4, 0.0, 1.0)); }
          vec3 rotArm(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }`)
        .replace('#include <beginnormal_vertex>', `vec3 objectNormal = vec3(normal);
          if (abs(aArm) > 0.5) objectNormal = rotArm(objectNormal, crowdArm() * aArm);`)
        .replace('#include <begin_vertex>', `vec3 transformed = vec3(position);
          if (abs(aArm) > 0.5) { vec3 piv = vec3(0.235 * aArm, 1.02, 0.0); transformed = piv + rotArm(transformed - piv, crowdArm() * aArm); }
          float ex2 = uExcite * iPar.w;
          transformed.y += max(0.0, sin(uTime * 8.5 + iPar.x)) * 0.3 * ex2 + 0.012 * sin(uTime * 1.7 + iPar.x);
          vCrowd = aPart < 0.5 ? iSkin : aPart < 1.5 ? iShirt : aPart < 2.5 ? vec3(0.03, 0.022, 0.016) * (0.5 + iPar.y * 2.0) : iShirt * 0.3 + vec3(0.02);`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vCrowd;')
        .replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse * vCrowd, opacity );');
    };
    this.crowd.receiveShadow = true;
    this.crowd.frustumCulled = false;
    this.scene.add(this.crowd);
  }

  // ---------------------------------------------------------------- kellékek
  buildProps() {
    const R = rng(23);
    const parts = [];
    const add = (geo, m, color) => parts.push({ geo, matrix: m, color });
    // napernyők + nyugágyak
    const umb = [[-6.5, 18.5, 0xff5a5a], [6.5, 21, 0x4ab0ff], [-13.5, 10, 0xffd24a], [-2.5, 27, 0x50e3a4], [-19, 25, 0xff7ab6]];
    for (const [x, z, col] of umb) {
      const y = terrainH(x, z);
      add(new THREE.CylinderGeometry(0.03, 0.03, 2.4, 6), mat(x, y + 1.2, z), 0xeeeeee);
      add(new THREE.ConeGeometry(1.35, 0.5, 12, 1, true), mat(x, y + 2.4, z), col);
      for (const s of [-1, 1]) {
        const cx = x + s * 0.95, cz = z + 0.4;
        add(new THREE.BoxGeometry(0.62, 0.06, 1.3), mat(cx, y + 0.3, cz, -0.08, 0, 0), 0xffffff);
        add(new THREE.BoxGeometry(0.62, 0.06, 0.7), mat(cx, y + 0.55, cz - 0.85, 0.75, 0, 0), 0xffffff);
        add(new THREE.BoxGeometry(0.56, 0.02, 1.2), mat(cx, y + 0.34, cz, -0.08, 0, 0), col);
        add(new THREE.BoxGeometry(0.66, 0.3, 0.05), mat(cx, y + 0.15, cz + 0.6), 0xdddddd);
      }
    }
    // bár hátul jobbra
    const bx = 9.5, bz = 18.5, by = terrainH(bx, bz);
    add(new THREE.BoxGeometry(4.2, 1.1, 0.9), mat(bx, by + 0.55, bz - 0.9), 0x7a4a26);
    add(new THREE.BoxGeometry(4.4, 0.08, 1.1), mat(bx, by + 1.14, bz - 0.9), 0xd9b07a);
    add(new THREE.BoxGeometry(4.2, 1.5, 0.2), mat(bx, by + 1.0, bz + 1.0), 0x5c3a1e);
    for (const sx of [-2, 2]) for (const sz of [-1.3, 1.2]) add(new THREE.CylinderGeometry(0.08, 0.09, 2.8, 6), mat(bx + sx, by + 1.4, bz + sz), 0x6e4a2a);
    add(new THREE.ConeGeometry(3.6, 1.6, 4, 1, false), mat(bx, by + 3.5, bz, 0, Math.PI / 4, 0, 1.25, 1, 0.95), 0xc9a25a);
    for (let i = 0; i < 9; i++) {
      const c = [0x2ecc71, 0xe74c3c, 0xf1c40f, 0x3498db][i % 4];
      add(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 6), mat(bx - 1.6 + i * 0.4, by + 1.6, bz + 0.85), c);
    }
    for (let i = 0; i < 4; i++) {
      add(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 10), mat(bx - 1.5 + i, by + 0.75, bz - 1.75), 0xd63a3a);
      add(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 6), mat(bx - 1.5 + i, by + 0.37, bz - 1.75), 0xaaaaaa);
    }
    // szörfdeszkák
    [0xff5a5a, 0x00b4d8, 0xffd24a, 0x9b59b6, 0x2ecc71].forEach((col, i) => {
      add(new THREE.SphereGeometry(1, 12, 8), mat(bx - 4.2 + i * 0.55, by + 1.0, bz + 2.4, 0.12, 0.1 * i, 0.08 * (i - 2), 0.24, 1.15, 0.05), col);
    });
    // sziklák a parton
    for (let i = 0; i < 9; i++) {
      const g = new THREE.IcosahedronGeometry(1, 1);
      const p = g.attributes.position;
      for (let j = 0; j < p.count; j++) p.setXYZ(j, p.getX(j) * (0.8 + R() * 0.4), p.getY(j) * (0.6 + R() * 0.3), p.getZ(j) * (0.8 + R() * 0.4));
      g.computeVertexNormals();
      const side = i % 2 ? 1 : -1;
      const x = side * (30 + R() * 30), z = -16 - R() * 8;
      const s = 0.8 + R() * 1.8;
      add(g, mat(x, terrainH(x, z) - 0.2, z, R(), R() * 3, R(), s, s * 0.8, s), 0x6b625a);
    }
    // fáklyák rúdjai
    this.torchSpots = [];
    for (const sx of [-1, 1]) for (const z of [-11.5, -4, 3.5, 11]) this.torchSpots.push([sx * 6.7, z]);
    this.torchSpots.push([6.4, 16.5], [12.6, 16.2], [-2.5, 15.8]);
    for (const [x, z] of this.torchSpots) {
      const y = terrainH(x, z);
      add(new THREE.CylinderGeometry(0.035, 0.045, 1.75, 6), mat(x, y + 0.875, z), 0x8a6a3c);
      add(new THREE.CylinderGeometry(0.11, 0.06, 0.2, 8), mat(x, y + 1.8, z), 0x3a2a1a);
    }
    const propMesh = new THREE.Mesh(mergeGeos(parts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }));
    propMesh.castShadow = true;
    propMesh.receiveShadow = true;
    this.scene.add(propMesh);
    // neon felirat a báron
    this.neonMat = new THREE.MeshBasicMaterial({ map: signTexture('STRAND BÁR', '#ff3bd4'), transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.0), this.neonMat);
    sign.position.set(bx, by + 2.45, bz - 1.33);
    sign.rotation.y = Math.PI;
    this.scene.add(sign);
    this.bar = new THREE.Vector3(bx, by, bz);
  }

  // ---------------------------------------------------------------- fények: reflektorok, füzérek, fáklyák
  buildLightRig() {
    this.glows = new Billboards(700);
    this.flames = new Billboards(24, { flame: true });
    this.scene.add(this.glows.mesh, this.flames.mesh);
    const parts = [];
    const add = (geo, m, color) => parts.push({ geo, matrix: m, color });
    const lampParts = [];
    const cones = [];
    // reflektor tornyok
    const towers = [[-14, -13], [14, -13], [-14, 14.5], [14, 14.5]];
    for (const [x, z] of towers) {
      const H = 11.5;
      add(new THREE.CylinderGeometry(0.12, 0.2, H, 8), mat(x, H / 2, z), 0x9aa3ad);
      const head = new THREE.Vector3(x * 0.98, H + 0.6, z * 0.98);
      const aim = new THREE.Vector3(x * 0.15, 0, z * 0.15);
      const look = new THREE.Object3D();
      look.position.copy(head);
      look.lookAt(aim);
      look.updateMatrix();
      add(new THREE.BoxGeometry(2.4, 1.5, 0.25), look.matrix.clone().multiply(mat(0, 0, -0.15)), 0x2b3138);
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 2; j++) {
          const lm = look.matrix.clone().multiply(mat(-0.75 + i * 0.75, -0.35 + j * 0.7, 0.03, Math.PI / 2, 0, 0));
          lampParts.push({ geo: new THREE.CylinderGeometry(0.28, 0.28, 0.06, 14), matrix: lm });
          const lp = new THREE.Vector3().setFromMatrixPosition(lm);
          this.glows.add(lp.x, lp.y, lp.z, 2.4, 2.3, 2.0, 1.7, i + j * 3, 0, 0);
        }
      }
      const dir = aim.clone().sub(head);
      const L = dir.length();
      const cone = new THREE.CylinderGeometry(0.9, 6.5, L, 24, 1, true);
      cone.translate(0, -L / 2, 0);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.normalize());
      cones.push({ geo: cone, matrix: new THREE.Matrix4().compose(head, q, new THREE.Vector3(1, 1, 1)) });
    }
    // fényfüzér oszlopok és huzalok
    const R = rng(29);
    const wires = [];
    const bulbs = [];
    const lines = [];
    const posts = [];
    for (const sx of [-1, 1]) {
      const zs = [-12.5, -4.5, 3.5, 11.5];
      for (const z of zs) posts.push([sx * 7.6, z, 4.0]);
      for (let i = 0; i < zs.length - 1; i++) lines.push([[sx * 7.6, 4.0, zs[i]], [sx * 7.6, 4.0, zs[i + 1]], 0.55]);
    }
    lines.push([[-7.6, 4.0, 11.5], [7.6, 4.0, 11.5], 0.8]);
    const b = this.bar;
    posts.push([b.x - 3.4, b.z - 2.8, 3.3], [b.x + 3.4, b.z - 2.8, 3.3]);
    lines.push([[b.x - 3.4, 3.3, b.z - 2.8], [b.x + 3.4, 3.3, b.z - 2.8], 0.45]);
    lines.push([[b.x - 3.4, 3.3, b.z - 2.8], [b.x - 2.1, 2.75, b.z - 1.4], 0.12]);
    lines.push([[b.x + 3.4, 3.3, b.z - 2.8], [b.x + 2.1, 2.75, b.z - 1.4], 0.12]);
    lines.push([[7.6, 4.0, 11.5], [b.x - 3.4, 3.3, b.z - 2.8], 0.5]);
    for (const [x, z, h] of posts) add(new THREE.CylinderGeometry(0.06, 0.08, h, 6), mat(x, h / 2, z), 0x6e4a2a);
    const bulbCols = [[3.2, 1.7, 0.7], [3.2, 1.0, 0.5], [1.2, 2.6, 3.2], [2.6, 0.9, 2.6], [1.6, 3.0, 1.2]];
    for (const [a, c, sag] of lines) {
      const A = new THREE.Vector3(...a), C = new THREE.Vector3(...c);
      const n = Math.max(2, Math.round(A.distanceTo(C) / 0.55));
      let prev = null;
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const p = A.clone().lerp(C, t);
        p.y -= Math.sin(Math.PI * t) * sag;
        if (prev) wires.push(prev.x, prev.y, prev.z, p.x, p.y, p.z);
        prev = p;
        if (i > 0 && i < n) {
          const col = bulbCols[Math.floor(R() * bulbCols.length)];
          bulbs.push([p.x, p.y - 0.05, p.z, col]);
          this.glows.add(p.x, p.y - 0.06, p.z, col[0] * 0.5, col[1] * 0.5, col[2] * 0.5, 0.55, R() * 6, 0.15, 0);
        }
      }
    }
    const wireGeo = new THREE.BufferGeometry();
    wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3));
    this.scene.add(new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x1a1a1a })));
    this.bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), bulbs.length);
    const o = new THREE.Object3D();
    const cc = new THREE.Color();
    bulbs.forEach(([x, y, z, col], i) => {
      o.position.set(x, y, z);
      o.updateMatrix();
      this.bulbs.setMatrixAt(i, o.matrix);
      this.bulbs.setColorAt(i, cc.setRGB(col[0], col[1], col[2]));
    });
    this.scene.add(this.bulbs);
    // fáklya lángok + fénytócsák
    const poolPos = [], poolUv = [], poolPh = [];
    this.torchSpots.forEach(([x, z], i) => {
      const y = terrainH(x, z);
      const ph = i * 1.7;
      this.flames.add(x, y + 1.86, z, 1, 1, 1, 0.42, ph, 0, 0);
      this.glows.add(x, y + 2.0, z, 2.6, 1.15, 0.35, 1.5, ph, 0.6, 0);
      const r = 2.6;
      const q = [[-r, -r, 0, 0], [r, -r, 1, 0], [r, r, 1, 1], [-r, -r, 0, 0], [r, r, 1, 1], [-r, r, 0, 1]];
      for (const [dx, dz, u, v] of q) {
        poolPos.push(x + dx, y + 0.02, z + dz);
        poolUv.push(u, v);
        poolPh.push(ph);
      }
    });
    // világítótorony, jacht fények
    this.lighthouseGlow = this.glows.add(this.lighthouse.x, this.lighthouse.y, this.lighthouse.z, 6, 5, 3.5, 14, 0, 0, 0);
    for (let i = 0; i < 5; i++) {
      const p = new THREE.Vector3(-1.2 + i * 0.6, 2.0, 1.5).applyMatrix4(this.yacht.matrixWorld);
      this.glows.add(p.x, p.y, p.z, 2.5, 2.2, 1.6, 1.3, i, 0.05, 0);
    }
    this.glows.commit();
    this.flames.commit();
    const poolGeo = new THREE.BufferGeometry();
    poolGeo.setAttribute('position', new THREE.Float32BufferAttribute(poolPos, 3));
    poolGeo.setAttribute('uv', new THREE.Float32BufferAttribute(poolUv, 2));
    poolGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(poolPh, 1));
    this.poolU = { uTime: { value: 0 }, uIntensity: { value: 1 } };
    const pools = new THREE.Mesh(poolGeo, new THREE.ShaderMaterial({
      uniforms: this.poolU, vertexShader: poolVert, fragmentShader: poolFrag,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    }));
    pools.renderOrder = 1;
    this.scene.add(pools);
    const rig = new THREE.Mesh(mergeGeos(parts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5 }));
    rig.castShadow = true;
    this.lampMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.scene.add(rig, new THREE.Mesh(mergeGeos(lampParts), this.lampMat));
    this.coneU = { uIntensity: { value: 0.2 }, uColor: { value: new THREE.Color(1.0, 0.95, 0.85) } };
    this.cones = new THREE.Mesh(mergeGeos(cones), new THREE.ShaderMaterial({
      uniforms: this.coneU, vertexShader: coneVert, fragmentShader: coneFrag,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.cones.renderOrder = 6;
    this.scene.add(this.cones);
  }

  buildBirds() {
    const g = new THREE.BufferGeometry();
    const P = [
      0, 0, 0.35, 0, 0, -0.3, -0.75, 0.05, -0.05,
      0, 0, 0.35, 0.75, 0.05, -0.05, 0, 0, -0.3,
      -0.75, 0.05, -0.05, -1.25, -0.08, -0.2, 0, 0, -0.1,
      0.75, 0.05, -0.05, 0, 0, -0.1, 1.25, -0.08, -0.2,
    ];
    const W = [0, 0, 0.6, 0, 0.6, 0, 0.6, 1, 0, 0.6, 0, 1];
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('aWing', new THREE.Float32BufferAttribute(W, 1));
    this.birdU = { uTime: { value: 0 }, uColor: { value: new THREE.Color(0.06, 0.04, 0.06) } };
    const m = new THREE.ShaderMaterial({
      uniforms: this.birdU,
      side: THREE.DoubleSide,
      vertexShader: /* glsl */`
        attribute float aWing; uniform float uTime;
        void main(){
          vec3 p = position;
          float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.11;
          p.y += sin(uTime * 7.0 + ph) * 0.45 * aWing;
          gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */`uniform vec3 uColor; void main(){ gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }`,
    });
    this.birds = new THREE.InstancedMesh(g, m, 7);
    this.birds.frustumCulled = false;
    const R = rng(37);
    this.birdData = [];
    for (let i = 0; i < 7; i++) this.birdData.push({ cx: (R() - 0.5) * 70, cz: -30 - R() * 50, r: 8 + R() * 14, h: 12 + R() * 16, sp: (0.12 + R() * 0.12) * (R() < 0.5 ? -1 : 1), ph: R() * 6.28 });
    this.scene.add(this.birds);
  }

  updateBirds(t) {
    const o = this._bo || (this._bo = new THREE.Object3D());
    this.birdData.forEach((b, i) => {
      const a = b.ph + t * b.sp;
      o.position.set(b.cx + Math.cos(a) * b.r, b.h + Math.sin(t * 0.5 + b.ph) * 1.5, b.cz + Math.sin(a) * b.r);
      o.rotation.set(0, -a + (b.sp > 0 ? Math.PI : 0), Math.sign(b.sp) * 0.25);
      o.scale.setScalar(0.55);
      o.updateMatrix();
      this.birds.setMatrixAt(i, o.matrix);
    });
    this.birds.instanceMatrix.needsUpdate = true;
  }

  // ---------------------------------------------------------------- beállítások
  setQuality(q) {
    this.quality = q;
    const high = q === 'high';
    this.renderer.shadowMap.enabled = high;
    this.sun.castShadow = high;
    this.renderer.shadowMap.needsUpdate = true;
    this.scene.traverse((o) => {
      if (o.material) {
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) m.needsUpdate = true;
      }
    });
  }

  setTimeOfDay(mode) {
    this.timeMode = mode;
    const T = TOD[mode] || TOD.sunset;
    const night = mode === 'night';
    const env = this.sky.bake(mode);
    this.scene.background = env.background;
    this.scene.environment = env.environment;
    this.scene.environmentIntensity = T.env;
    this.renderer.toneMappingExposure = T.exposure;
    // főfény: naplementekor a nap felől (kicsit magasabbról), éjjel a reflektorok felől
    const dir = night
      ? new THREE.Vector3(-0.35, 1.0, 0.55).normalize()
      : new THREE.Vector3(SUN_DIR.x, 0, SUN_DIR.z).normalize().multiplyScalar(Math.cos(T.elev)).setY(Math.sin(T.elev));
    this.sun.position.copy(dir).multiplyScalar(70);
    this.sun.target.position.set(0, 0, 0);
    this.sun.color.setRGB(...T.sun);
    this.sun.intensity = T.sunI;
    this.hemi.color.setRGB(...T.hemiSky);
    this.hemi.groundColor.setRGB(...T.hemiGround);
    this.hemi.intensity = T.hemiI;
    this.scene.fog.color.setRGB(...T.fog);
    this.scene.fog.density = T.fogD;
    const s = this.seaU;
    s.uSky.value = env.background;
    s.uSunDir.value.copy(this.sky.material.uniforms.uSun.value);
    s.uSunCol.value.setRGB(...T.glint);
    s.uDeep.value.setRGB(...T.deep);
    s.uShallow.value.setRGB(...T.shallow);
    s.uFoam.value.setRGB(...T.foam);
    this.islandMat.color.setRGB(...T.island);
    this.glows.uniforms.uIntensity.value = T.lamps;
    this.flames.uniforms.uIntensity.value = T.flames;
    this.poolU.uIntensity.value = T.pools;
    this.coneU.uIntensity.value = T.cones;
    this.lampMat.color.setRGB(3.0 * T.lamps + 0.6, 2.9 * T.lamps + 0.6, 2.6 * T.lamps + 0.55);
    this.bulbs.material.color.setScalar(0.35 + T.lamps * 0.65);
    this.neonMat.color.setScalar(night ? 2.2 : 1.2);
    this.bannerMat.emissiveIntensity = night ? 0.55 : 0.12;
    this.birds.visible = T.birds;
    this.screenBoost = T.screen;
    if (this.onTimeChange) this.onTimeChange(mode, T);
  }

  // ---------------------------------------------------------------- pálya
  buildCourt(w, d, netH) {
    const g = this.courtGroup;
    while (g.children.length) {
      const ch = g.children.pop();
      ch.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    }
    this.court = { w, d, netH };
    if (!this.courtMats) {
      this.courtMats = {
        line: new THREE.MeshStandardMaterial({ color: 0x1565ff, roughness: 0.35, emissive: 0x0a2a80, emissiveIntensity: 0.25 }),
        metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.85 }),
        pads: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }),
        net: new THREE.MeshStandardMaterial({ map: netTexture(), color: 0x2a2a2a, alphaTest: 0.35, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.85 }),
        band: new THREE.MeshStandardMaterial({ map: netBandTexture(), roughness: 0.6 }),
        antenna: new THREE.MeshStandardMaterial({ map: stripeTexture('#ffffff', '#e01e1e', 18), roughness: 0.4, emissive: 0x330000 }),
        rope: new THREE.LineBasicMaterial({ color: 0xd8d8d8 }),
      };
    }
    const M = this.courtMats;
    // pályavonalak (kissé kiemelkedő szalagok)
    const lw = 0.06;
    const lines = [
      { geo: new THREE.BoxGeometry(lw, 0.012, 2 * d), matrix: mat(-w / 2 + lw / 2, 0.006, 0) },
      { geo: new THREE.BoxGeometry(lw, 0.012, 2 * d), matrix: mat(w / 2 - lw / 2, 0.006, 0) },
      { geo: new THREE.BoxGeometry(w, 0.012, lw), matrix: mat(0, 0.006, -d + lw / 2) },
      { geo: new THREE.BoxGeometry(w, 0.012, lw), matrix: mat(0, 0.006, d - lw / 2) },
    ];
    const lineMesh = new THREE.Mesh(mergeGeos(lines), M.line);
    lineMesh.receiveShadow = true;
    g.add(lineMesh);
    const cones = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) cones.push({ geo: new THREE.ConeGeometry(0.06, 0.16, 10), matrix: mat(sx * (w / 2 + 0.12), 0.08, sz * (d + 0.12)), color: 0xff7a1a });
    // háló oszlopok, párnák
    const netDepth = 1.0;
    const hw = w / 2 + 0.5;
    const metal = [];
    const pads = [];
    for (const s of [-1, 1]) {
      metal.push({ geo: new THREE.CylinderGeometry(0.05, 0.05, netH + 0.25, 14), matrix: mat(s * (hw + 0.15), (netH + 0.25) / 2, 0), color: 0xdfe4ea });
      metal.push({ geo: new THREE.SphereGeometry(0.06, 10, 8), matrix: mat(s * (hw + 0.15), netH + 0.25, 0), color: 0xdfe4ea });
      pads.push({ geo: new THREE.CylinderGeometry(0.12, 0.12, 1.6, 16), matrix: mat(s * (hw + 0.15), 0.8, 0), color: 0xd62839 });
      pads.push({ geo: new THREE.CylinderGeometry(0.122, 0.122, 0.12, 16), matrix: mat(s * (hw + 0.15), 1.25, 0), color: 0xffffff });
      pads.push({ geo: new THREE.CylinderGeometry(0.122, 0.122, 0.12, 16), matrix: mat(s * (hw + 0.15), 0.45, 0), color: 0x1565ff });
    }
    const bands = [{ geo: new THREE.BoxGeometry(2 * hw, 0.045, 0.012), matrix: mat(0, netH - netDepth + 0.022, 0), color: 0xf4f6f8 }];
    for (const s of [-1, 1]) bands.push({ geo: new THREE.BoxGeometry(0.05, netDepth, 0.013), matrix: mat(s * (w / 2), netH - netDepth / 2, 0), color: 0xf4f6f8 });
    const metalMesh = new THREE.Mesh(mergeGeos(metal), M.metal);
    const padMesh = new THREE.Mesh(mergeGeos([...pads, ...cones, ...bands]), M.pads);
    for (const m of [metalMesh, padMesh]) { m.castShadow = true; m.receiveShadow = true; g.add(m); }
    // háló
    M.net.map.repeat.set((2 * hw) / 0.1 / 8, netDepth / 0.1 / 8);
    const netGeo = new THREE.PlaneGeometry(2 * hw, netDepth, 28, 6);
    this.netMesh = new THREE.Mesh(netGeo, M.net);
    this.netMesh.position.set(0, netH - netDepth / 2, 0);
    this.netMesh.castShadow = true;
    this.netBase = netGeo.attributes.position.array.slice();
    g.add(this.netMesh);
    M.band.map.repeat.set(Math.max(1, Math.round((2 * hw) / 3)), 1);
    const topBand = new THREE.Mesh(new THREE.BoxGeometry(2 * hw, 0.075, 0.014), M.band);
    topBand.position.set(0, netH - 0.0375, 0);
    topBand.castShadow = true;
    g.add(topBand);
    for (const s of [-1, 1]) {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.8, 6), M.antenna);
      ant.position.set(s * (w / 2), netH - netDepth + 0.9, 0);
      g.add(ant);
    }
    // feszítő kötél + kikötések
    const ropes = [-hw - 0.15, netH, 0, hw + 0.15, netH, 0];
    for (const s of [-1, 1]) {
      const top = [s * (hw + 0.15), netH + 0.2, 0];
      ropes.push(...top, s * (hw + 1.4), 0, 0.7, ...top, s * (hw + 1.4), 0, -0.7);
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.Float32BufferAttribute(ropes, 3));
    g.add(new THREE.LineSegments(rg, M.rope));
    this.netInfo = { top: netH, bottom: netH - netDepth, hw };
    return this.netInfo;
  }

  /** Háló rezgése labda becsapódáskor. */
  hitNet(x, strength) {
    this.netAnim = Math.min(1, this.netAnim + strength * 0.12);
    this.netAnimX = x;
  }

  update(dt, cheer) {
    this.time += dt;
    const t = this.time;
    this.seaU.uTime.value = t;
    const swash = 0.035 * Math.sin(t * 0.55) + 0.018 * Math.sin(t * 1.27 + 1.0);
    this.sea.position.y = WATER_Y + swash;
    this.seaU.uWater.value = WATER_Y + swash;
    this.glows.uniforms.uTime.value = t;
    this.flames.uniforms.uTime.value = t;
    this.poolU.uTime.value = t;
    this.swayU.uTime.value = t;
    this.birdU.uTime.value = t;
    this.crowdU.uTime.value = t;
    this.updatePalms(t);
    if (this.birds.visible) this.updateBirds(t);
    // világítótorony villog
    const i = this.lighthouseGlow;
    if (i >= 0) {
      const k = (this.timeMode === 'night' ? 1.0 : 0.25) * (0.15 + Math.pow(Math.max(0, Math.sin(t * 1.4)), 12));
      this.glows.col[i * 4] = 6 * k; this.glows.col[i * 4 + 1] = 5 * k; this.glows.col[i * 4 + 2] = 3.5 * k;
      this.glows.aCol.clearUpdateRanges();
      this.glows.aCol.addUpdateRange(i * 4, 4);
      this.glows.aCol.needsUpdate = true;
    }
    // hajók ringatózása
    this.boat.position.y = WATER_Y + Math.sin(t * 0.8) * 0.15;
    this.boat.rotation.z = Math.sin(t * 0.6) * 0.05;
    this.yacht.position.y = WATER_Y + Math.sin(t * 0.5 + 1) * 0.1;
    // közönség
    this.excite = Math.max(cheer ? 1 : 0, this.excite - dt * 0.35);
    this.crowdU.uExcite.value = this.excite;
    // háló rezgés
    if (this.netMesh && this.netAnim > 0.001) {
      this.netAnim *= Math.exp(-dt * 3.5);
      const pos = this.netMesh.geometry.attributes.position;
      const base = this.netBase;
      for (let k = 0; k < pos.count; k++) {
        const x = base[k * 3], y = base[k * 3 + 1];
        const fall = Math.exp(-Math.pow((x - this.netAnimX) / 0.9, 2)) * (0.5 - y);
        pos.array[k * 3 + 2] = Math.sin(t * 22) * this.netAnim * 0.12 * fall;
      }
      pos.needsUpdate = true;
    }
  }
}

function frondGeometry() {
  const segs = 12, L = 3.1;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const x = t * L;
    const y = Math.sin(t * Math.PI * 0.62) * 0.6 - t * t * 1.55;
    const hw = 0.62 * (0.2 + 0.8 * Math.sin(Math.PI * Math.min(1, t * 1.06 + 0.03)));
    const fold = 0.45;
    const ey = Math.sin(fold) * hw, ez = Math.cos(fold) * hw;
    pos.push(x, y + ey, -ez, x, y, 0, x, y + ey, ez);
    uv.push(0, t, 0.5, t, 1, t);
  }
  for (let i = 0; i < segs; i++) {
    const a = i * 3;
    idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4);
    idx.push(a + 1, a + 4, a + 2, a + 2, a + 4, a + 5);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
