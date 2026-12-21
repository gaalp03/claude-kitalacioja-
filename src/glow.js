// Kamera felé forduló, instancolt "billboard" rendszer: fények izzása, lángok, részecskék.
// Egyetlen rajzolási hívás mindegyik rendszer; VR-ban szemenként helyes (nézet-térben fordul).
import * as THREE from 'three';
import { GLSL_NOISE } from './util.js';

const vertGlow = /* glsl */`
attribute vec3 iPos;
attribute vec4 iCol;
attribute vec4 iPar; // méret, fázis/forgás, villogás, alak
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec4 vCol;
varying float vShape;
void main() {
  vUv = position.xy * 2.0;
  float fl = 1.0 + iPar.z * (0.22 * sin(uTime * 11.0 + iPar.y) + 0.12 * sin(uTime * 27.0 + iPar.y * 3.1));
  vCol = vec4(iCol.rgb * uIntensity * fl, iCol.a);
  vShape = iPar.w;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  vec2 q = position.xy;
  if (iPar.w > 1.5) {
    float c = cos(iPar.y), s = sin(iPar.y);
    q = vec2(c * q.x - s * q.y, s * q.x + c * q.y) * vec2(1.0, 0.55);
  }
  mv.xy += q * iPar.x;
  if (iPar.w < 0.5) mv.xyz += normalize(-mv.xyz) * iPar.x * 0.35; // ne vágja bele a lámpa testébe
  gl_Position = projectionMatrix * mv;
}`;

const fragGlow = /* glsl */`
varying vec2 vUv;
varying vec4 vCol;
varying float vShape;
void main() {
  float r2 = dot(vUv, vUv);
  float a;
  if (vShape < 0.5) a = exp(-r2 * 5.0) * 0.6 + exp(-r2 * 30.0) * 0.9;
  else if (vShape < 1.5) a = smoothstep(1.0, 0.45, sqrt(r2));
  else a = 1.0;
  a *= vCol.a;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vCol.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const vertFlame = /* glsl */`
attribute vec3 iPos;
attribute vec4 iCol;
attribute vec4 iPar;
uniform float uTime;
varying vec2 vUv;
varying float vPhase;
varying float vAlpha;
void main() {
  vUv = vec2(position.x, position.y + 0.5);
  vPhase = iPar.y;
  vAlpha = iCol.a;
  vec3 wc = (modelMatrix * vec4(iPos, 1.0)).xyz;
  vec3 toCam = cameraPosition - wc;
  toCam.y = 0.0;
  vec3 right = normalize(vec3(toCam.z, 0.0, -toCam.x) + vec3(1e-5, 0.0, 0.0));
  float sway = sin(uTime * 3.1 + iPar.y) * 0.06 * vUv.y;
  vec3 wp = wc + right * (position.x * iPar.x * 0.62 + sway * iPar.x) + vec3(0.0, vUv.y * iPar.x, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`;

const fragFlame = /* glsl */`
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying float vPhase;
varying float vAlpha;
${GLSL_NOISE}
void main() {
  vec2 uv = vUv;
  float t = uTime * 2.3 + vPhase;
  float n = vnoise(vec2(uv.x * 4.0 + vPhase, uv.y * 3.0 - t * 2.0)) * 0.6 + vnoise(vec2(uv.x * 9.0, uv.y * 7.0 - t * 3.7)) * 0.4;
  float x = uv.x + (n - 0.5) * 0.34 * uv.y;
  float width = 0.34 * (1.0 - uv.y * 0.92) * (0.75 + 0.25 * sin(uv.y * 3.5 + 0.5));
  float body = smoothstep(width, width * 0.25, abs(x)) * smoothstep(0.0, 0.07, uv.y) * smoothstep(1.0, 0.5 + 0.25 * n, uv.y);
  float core = smoothstep(width * 0.6, 0.0, abs(x)) * smoothstep(0.7, 0.08, uv.y);
  vec3 col = mix(vec3(2.6, 0.55, 0.08), vec3(4.4, 2.5, 0.7), core);
  col = mix(col, vec3(6.0, 5.0, 3.0), core * smoothstep(0.4, 0.05, uv.y));
  float a = clamp(body * 1.25, 0.0, 1.0) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(col * uIntensity, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Billboards {
  /**
   * @param {number} max  maximális példányszám
   * @param {object} o    { blending, flame, depthWrite, renderOrder }
   */
  constructor(max, o = {}) {
    this.max = max;
    const g = new THREE.InstancedBufferGeometry();
    const quad = o.flame
      ? new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0])
      : new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]);
    g.setAttribute('position', new THREE.BufferAttribute(quad, 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 4);
    this.par = new Float32Array(max * 4);
    this.aPos = new THREE.InstancedBufferAttribute(this.pos, 3);
    this.aCol = new THREE.InstancedBufferAttribute(this.col, 4);
    this.aPar = new THREE.InstancedBufferAttribute(this.par, 4);
    for (const a of [this.aPos, this.aCol, this.aPar]) a.setUsage(o.dynamic ? THREE.DynamicDrawUsage : THREE.StaticDrawUsage);
    g.setAttribute('iPos', this.aPos);
    g.setAttribute('iCol', this.aCol);
    g.setAttribute('iPar', this.aPar);
    g.instanceCount = 0;
    this.uniforms = { uTime: { value: 0 }, uIntensity: { value: 1 } };
    const m = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: o.flame ? vertFlame : vertGlow,
      fragmentShader: o.flame ? fragFlame : fragGlow,
      transparent: true,
      depthWrite: !!o.depthWrite,
      blending: o.blending !== undefined ? o.blending : THREE.AdditiveBlending,
    });
    this.mesh = new THREE.Mesh(g, m);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = o.renderOrder || 5;
    this.geometry = g;
    this.count = 0;
  }

  /** Új példány: pozíció, HDR szín (+alfa), méret (m), fázis, villogás, alak (0 izzás, 1 korong, 2 téglalap). */
  add(x, y, z, r, g, b, size, phase = 0, flicker = 0, shape = 0, a = 1) {
    if (this.count >= this.max) return -1;
    const i = this.count++;
    this.set(i, x, y, z, r, g, b, size, phase, flicker, shape, a);
    this.geometry.instanceCount = this.count;
    return i;
  }

  set(i, x, y, z, r, g, b, size, phase = 0, flicker = 0, shape = 0, a = 1) {
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.col[i * 4] = r; this.col[i * 4 + 1] = g; this.col[i * 4 + 2] = b; this.col[i * 4 + 3] = a;
    this.par[i * 4] = size; this.par[i * 4 + 1] = phase; this.par[i * 4 + 2] = flicker; this.par[i * 4 + 3] = shape;
  }

  /** Feltöltés a GPU-ra (count = élő példányok száma). */
  commit(count = this.count) {
    this.count = count;
    this.geometry.instanceCount = count;
    for (const a of [this.aPos, this.aCol, this.aPar]) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, count * a.itemSize);
      a.needsUpdate = true;
    }
  }
}
