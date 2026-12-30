// Post-processing: HDR scene with MSAA -> depth-only ambient occlusion (half res, bilateral blur)
// -> dual-filter bloom -> composite with aerial haze, filmic tone mapping, colour grading,
// vignette and a touch of grain. Written for this game; no external effect library.
import * as THREE from 'three';
import { presets } from './gpu.js';

const VS = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const COMMON = /* glsl */ `
uniform sampler2D tDepth;
uniform mat4 uInvProj;
vec3 viewPosAt(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  return v.xyz / v.w;
}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`;

const AO_FS = /* glsl */ `
${COMMON}
uniform mat4 uProj;
uniform vec2 uTexel;     // full-res depth texel
uniform float uRadius;
uniform float uPower;
uniform float uIntensity;
varying vec2 vUv;
// Scalable ambient obscurance: samples real scene points around the pixel, so flat ground
// never shadows itself and only true creases and contacts darken.
void main() {
  // half-res pass: snap to one full-res texel centre so the +-1 texel neighbours are exact
  // (sampling on texel edges picks neighbours inconsistently and draws stripes)
  vec2 uv0 = (floor(gl_FragCoord.xy) * 2.0 + 0.5) * uTexel;
  float d = texture2D(tDepth, uv0).x;
  if (d >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec3 p = viewPosAt(uv0);
  vec3 pl = viewPosAt(uv0 - vec2(uTexel.x, 0.0)), pr = viewPosAt(uv0 + vec2(uTexel.x, 0.0));
  vec3 pd = viewPosAt(uv0 - vec2(0.0, uTexel.y)), pu = viewPosAt(uv0 + vec2(0.0, uTexel.y));
  vec3 dx = abs(pr.z - p.z) < abs(p.z - pl.z) ? pr - p : p - pl;
  vec3 dy = abs(pu.z - p.z) < abs(p.z - pd.z) ? pu - p : p - pd;
  vec3 n = normalize(cross(dx, dy));
  float dist = -p.z;
  float radius = uRadius * (1.0 + dist * 0.01);
  vec2 rUv = vec2(uProj[0][0], uProj[1][1]) * 0.5 * radius / dist;
  rUv = min(rUv, vec2(0.12));
  float rot = ign(gl_FragCoord.xy) * 6.2831853;
  float r2 = radius * radius;
  float occ = 0.0;
  for (int i = 0; i < SAMPLES; i++) {
    float t = (float(i) + 0.5) / float(SAMPLES);
    float a = t * 6.2831853 * 3.0 + rot;
    vec2 suv = uv0 + vec2(cos(a), sin(a)) * rUv * t;
    vec3 q = viewPosAt(suv);
    vec3 v = q - p;
    float vv = dot(v, v);
    float vn = dot(v, n);
    float f = max(r2 - vv, 0.0);
    occ += f * f * f * max((vn - 0.015 * dist - 0.02) / (0.02 + vv), 0.0);
  }
  float ao = max(0.0, 1.0 - occ * uIntensity / (float(SAMPLES) * r2 * r2 * r2 / radius));
  ao = pow(ao, uPower);
  ao = mix(ao, 1.0, smoothstep(60.0, 130.0, dist));
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}`;

const BLUR_FS = /* glsl */ `
${COMMON}
uniform sampler2D tAO;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  float z0 = viewPosAt(vUv).z;
  float sum = 0.0, wsum = 0.0;
  for (int i = -3; i <= 3; i++) {
    vec2 uv = vUv + uDir * float(i);
    float z = viewPosAt(uv).z;
    float w = exp(-float(i * i) / 8.0) * exp(-abs(z - z0) * 3.0 / max(1.0, -z0 * 0.05));
    sum += texture2D(tAO, uv).r * w;
    wsum += w;
  }
  float ao = sum / max(wsum, 1e-4);
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}`;

const PREFILTER_FS = /* glsl */ `
uniform sampler2D tSrc;
uniform float uThreshold;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-0.5, -0.5)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-0.5, 0.5)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.5, 0.5)).rgb;
  c *= 0.25;
  c = min(c, vec3(24.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + 0.5, 0.0, 1.0);
  soft = soft * soft * 0.5;
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  gl_FragColor = vec4(c * contrib, 1.0);
}`;

const DOWN_FS = /* glsl */ `
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
  c += texture2D(tSrc, vUv - uTexel).rgb;
  c += texture2D(tSrc, vUv + uTexel).rgb;
  c += texture2D(tSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb;
  c += texture2D(tSrc, vUv - vec2(uTexel.x, -uTexel.y)).rgb;
  gl_FragColor = vec4(c / 8.0, 1.0);
}`;

const UP_FS = /* glsl */ `
uniform sampler2D tSrc;
uniform sampler2D tAdd;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + vec2(-uTexel.x * 2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(-uTexel.x, uTexel.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(0.0, uTexel.y * 2.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(uTexel.x, uTexel.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(uTexel.x * 2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(0.0, -uTexel.y * 2.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(-uTexel.x, -uTexel.y)).rgb * 2.0;
  gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
}`;

const COMPOSITE_FS = /* glsl */ `
${COMMON}
uniform sampler2D tScene;
uniform sampler2D tAO;
uniform sampler2D tBloom;
uniform mat4 uViewInv;
uniform float uAOAmount;
uniform float uBloom;
uniform float uExposure;
uniform float uSaturation;
uniform float uContrast;
uniform vec3 uShadowTint;
uniform vec3 uHighTint;
uniform float uVignette;
uniform float uGrain;
uniform float uTime;
uniform vec3 uFogColor;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uFogDensity;
uniform float uFogFalloff;
uniform float uFogStart;
uniform vec2 uRes;
varying vec2 vUv;
vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}
vec3 acesFilmic(vec3 c) {
  const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  c = inM * (c / 0.6);
  c = RRTAndODTFit(c);
  return clamp(outM * c, 0.0, 1.0);
}
uniform float uDebug;
void main() {
  if (uDebug > 0.5) { float a = texture2D(tAO, vUv).r; gl_FragColor = vec4(a, a, a, 1.0); return; }
  vec3 col = texture2D(tScene, vUv).rgb;
  float d = texture2D(tDepth, vUv).x;
  if (uAOAmount > 0.0) {
    float ao = texture2D(tAO, vUv).r;
    col *= mix(1.0, ao, uAOAmount);
  }
  if (d < 0.99999) {
    // aerial perspective: thicker near the ground, warmer toward the sun
    vec3 vp = viewPosAt(vUv);
    vec3 wp = (uViewInv * vec4(vp, 1.0)).xyz;
    vec3 camW = (uViewInv * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vec3 dir = normalize(wp - camW);
    float dist = max(0.0, length(wp - camW) - uFogStart);
    float hf = exp(-max(0.0, wp.y) * uFogFalloff);
    float fog = 1.0 - exp(-dist * uFogDensity * (0.55 + 0.65 * hf + smoothstep(100.0, 410.0, dist)));
    float sunAmt = pow(max(dot(dir, uSunDir), 0.0), 6.0);
    vec3 fc = mix(uFogColor, uSunColor, sunAmt * 0.78);
    col = mix(col, fc, clamp(fog, 0.0, 1.0));
  }
  col += texture2D(tBloom, vUv).rgb * uBloom;
  col = acesFilmic(col * uExposure);
  // grade
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, uSaturation);
  col *= mix(uShadowTint, uHighTint, smoothstep(0.05, 0.75, l));
  col = clamp((col - 0.5) * uContrast + 0.5 + (uContrast - 1.0) * 0.02, 0.0, 1.0);
  vec2 q = vUv - 0.5;
  col *= 1.0 - dot(q, q) * uVignette;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (ign(vUv * uRes + fract(uTime) * 91.0) - 0.5) * uGrain;
}`;

function fsTriangle() {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  return g;
}

export class Post {
  constructor(renderer) {
    this.renderer = renderer;
    this.enabled = true;
    this.aoEnabled = true;
    this.msaa = presets.high.samples;
    this.bloomLevels = presets.high.bloom;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(fsTriangle(), null);
    this.quad.frustumCulled = false;
    this.time = 0;
    this.w = 1;
    this.h = 1;
    this.settings = {
      ao: 0.66,
      bloom: 0.085,
      threshold: 1.55,
      exposure: 1.0,
      saturation: 1.05,
      contrast: 1.035,
      vignette: 0.32,
      grain: 0.008,
      shadowTint: new THREE.Color(0.94, 0.99, 1.06),
      highTint: new THREE.Color(1.02, 1.0, 0.98),
      fogColor: new THREE.Color(0.62, 0.72, 0.84),
      sunColor: new THREE.Color(1.0, 0.86, 0.66),
      fogDensity: 0.00225,
      fogFalloff: 0.035,
      fogStart: 45,
    };
    this.uDepth = { value: null };
    this.uInvProj = { value: new THREE.Matrix4() };
    const mk = (fs, uniforms, defines = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, defines, depthTest: false, depthWrite: false, toneMapped: false });
    this.aoMat = mk(AO_FS, {
      tDepth: this.uDepth, uInvProj: this.uInvProj, uProj: { value: new THREE.Matrix4() }, uTexel: { value: new THREE.Vector2() },
      uRadius: { value: 1.35 }, uPower: { value: 1.2 }, uIntensity: { value: 16 },
    }, { SAMPLES: 12 });
    this.blurMat = mk(BLUR_FS, { tDepth: this.uDepth, uInvProj: this.uInvProj, tAO: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.preMat = mk(PREFILTER_FS, { tSrc: { value: null }, uThreshold: { value: 1 }, uTexel: { value: new THREE.Vector2() } });
    this.downMat = mk(DOWN_FS, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.upMat = mk(UP_FS, { tSrc: { value: null }, tAdd: { value: null }, uTexel: { value: new THREE.Vector2() } });
    const s = this.settings;
    this.compMat = mk(COMPOSITE_FS, {
      tDepth: this.uDepth, uInvProj: this.uInvProj, tScene: { value: null }, tAO: { value: null }, tBloom: { value: null },
      uViewInv: { value: new THREE.Matrix4() }, uAOAmount: { value: s.ao }, uBloom: { value: s.bloom }, uExposure: { value: s.exposure },
      uSaturation: { value: s.saturation }, uContrast: { value: s.contrast }, uShadowTint: { value: s.shadowTint }, uHighTint: { value: s.highTint },
      uVignette: { value: s.vignette }, uGrain: { value: s.grain }, uTime: { value: 0 }, uFogColor: { value: s.fogColor },
      uSunColor: { value: s.sunColor }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uFogDensity: { value: s.fogDensity },
      uFogFalloff: { value: s.fogFalloff }, uFogStart: { value: s.fogStart }, uRes: { value: new THREE.Vector2() }, uDebug: { value: 0 },
    });
    this.passes = [this.aoMat, this.blurMat, this.preMat, this.downMat, this.upMat, this.compMat];
    this.targets = null;
  }

  // Haze of the valley's look (see world/looks.js), fading into the sky's horizon.
  setLook({ sky, haze }) {
    const s = this.settings;
    s.fogColor.setHex(sky.horizon).multiplyScalar(1.05);
    s.sunColor.fromArray(haze.glow);
    s.fogDensity = haze.density;
  }

  setQuality(q) {
    const { samples: msaa, bloom, ao } = presets[q];
    this.enabled = bloom > 0;
    this.aoEnabled = ao;
    this.bloomLevels = bloom;
    // Free the targets when the sample count changes or the pass turns off (low keeps no
    // full-screen buffers around); the next setSize / render allocates them once.
    if (msaa !== this.msaa || !this.enabled) this.releaseTargets();
    this.msaa = msaa;
  }

  setSize(w, h) {
    w = Math.max(2, Math.floor(w));
    h = Math.max(2, Math.floor(h));
    if (w === this.w && h === this.h && this.targets) return;
    this.w = w;
    this.h = h;
    if (this.enabled) this.alloc(w, h);
    else this.releaseTargets();
  }

  // What the scene is drawn into. The step down from High prepares the shaders in a small one.
  sceneTarget(w, h, samples = this.msaa) {
    return new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      samples,
      depthTexture: new THREE.DepthTexture(w, h, THREE.FloatType),
    });
  }

  alloc(w, h) {
    this.releaseTargets();
    const scene = this.sceneTarget(w, h);
    const hw = Math.max(1, w >> 1), hh = Math.max(1, h >> 1);
    const lin = { type: THREE.HalfFloatType, depthBuffer: false };
    const t = { scene, ao: null, ao2: null, down: [], up: [] };
    if (this.aoEnabled) {
      t.ao = new THREE.WebGLRenderTarget(hw, hh, { depthBuffer: false });
      t.ao2 = new THREE.WebGLRenderTarget(hw, hh, { depthBuffer: false });
    }
    // Medium starts bloom at quarter resolution to cut fill and bandwidth.
    const bw = this.aoEnabled ? hw : Math.max(1, hw >> 1);
    const bh = this.aoEnabled ? hh : Math.max(1, hh >> 1);
    t.pre = new THREE.WebGLRenderTarget(bw, bh, lin);
    let lw = bw, lh = bh;
    const levels = this.bloomLevels;
    for (let i = 0; i < levels; i++) {
      lw = Math.max(1, lw >> 1);
      lh = Math.max(1, lh >> 1);
      t.down.push(new THREE.WebGLRenderTarget(lw, lh, lin));
      // The smallest downsample feeds the first upsample directly.
      if (i < levels - 1) t.up.push(new THREE.WebGLRenderTarget(lw, lh, lin));
    }
    t.upPre = new THREE.WebGLRenderTarget(bw, bh, lin);
    this.targets = t;
    this.uDepth.value = scene.depthTexture;
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.releaseTargets();
    this.quad.geometry.dispose();
    for (const mat of this.passes) mat.dispose();
  }

  releaseTargets() {
    const t = this.targets;
    if (!t) return;
    for (const k of ['scene', 'ao', 'ao2', 'pre', 'upPre']) t[k]?.dispose();
    for (const r of [...t.down, ...t.up]) r.dispose();
    for (const mat of this.passes) {
      for (const uniform of Object.values(mat.uniforms)) {
        if (uniform.value?.isTexture) uniform.value = null;
      }
    }
    this.targets = null;
  }

  pass(mat, target) {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quad, this.cam);
  }

  // Compile the scene's shaders ahead of the first frame, in the variants render() asks for: the
  // off-screen target has another output colour space and tone mapping than the canvas.
  compileAsync(scene, camera) {
    const r = this.renderer, tone = r.toneMapping;
    if (this.enabled) {
      if (!this.targets) this.alloc(this.w, this.h);
      r.toneMapping = THREE.NoToneMapping;
      r.setRenderTarget(this.targets.scene);
    }
    try {
      if (r.extensions && !r.extensions.has('KHR_parallel_shader_compile')) {
        r.compile(scene, camera);
        return Promise.resolve();
      }
      return r.compileAsync(scene, camera); // the variants are settled here, the promise only waits
    } finally {
      r.setRenderTarget(null);
      r.toneMapping = tone;
    }
  }

  render(scene, camera, dt, sunDir) {
    const r = this.renderer;
    if (!this.enabled) {
      camera.layers.enable(1);
      camera.layers.enable(2);
      r.setRenderTarget(null);
      r.render(scene, camera);
      camera.layers.disable(1);
      camera.layers.disable(2);
      return;
    }
    if (!this.targets) this.alloc(this.w, this.h);
    const t = this.targets;
    this.time += dt;
    const prevTM = r.toneMapping;
    r.toneMapping = THREE.NoToneMapping;
    r.setRenderTarget(t.scene);
    r.render(scene, camera);
    this.uInvProj.value.copy(camera.projectionMatrixInverse);
    // ambient occlusion
    if (this.aoEnabled) {
      const u = this.aoMat.uniforms;
      u.uProj.value.copy(camera.projectionMatrix);
      u.uTexel.value.set(1 / this.w, 1 / this.h);
      this.pass(this.aoMat, t.ao);
      const b = this.blurMat.uniforms;
      b.tAO.value = t.ao.texture;
      b.uDir.value.set(2 / this.w, 0);
      this.pass(this.blurMat, t.ao2);
      b.tAO.value = t.ao2.texture;
      b.uDir.value.set(0, 2 / this.h);
      this.pass(this.blurMat, t.ao);
    }
    // layer 1 (grass blades) goes in after the AO so thin blades do not smudge it
    camera.layers.set(1);
    const autoShadow = r.shadowMap.autoUpdate, autoClear = r.autoClear;
    r.shadowMap.autoUpdate = false;
    r.autoClear = false;
    r.setRenderTarget(t.scene);
    r.render(scene, camera);
    // layer 2 (the cab dashboard and frame) goes on top of everything
    if (this.cockpitOn) {
      camera.layers.set(2);
      r.render(scene, camera);
    }
    r.autoClear = autoClear;
    r.shadowMap.autoUpdate = autoShadow;
    camera.layers.set(0);
    // bloom
    const s = this.settings;
    this.preMat.uniforms.tSrc.value = t.scene.texture;
    this.preMat.uniforms.uThreshold.value = s.threshold;
    this.preMat.uniforms.uTexel.value.set(1 / this.w, 1 / this.h);
    this.pass(this.preMat, t.pre);
    let src = t.pre;
    for (const d of t.down) {
      this.downMat.uniforms.tSrc.value = src.texture;
      this.downMat.uniforms.uTexel.value.set(0.5 / src.width, 0.5 / src.height);
      this.pass(this.downMat, d);
      src = d;
    }
    // upsample: smallest -> biggest
    let up = t.down[t.down.length - 1];
    for (let i = t.down.length - 2; i >= -1; i--) {
      const add = i >= 0 ? t.down[i] : t.pre;
      const dst = i >= 0 ? t.up[i] : t.upPre;
      this.upMat.uniforms.tSrc.value = up.texture;
      this.upMat.uniforms.tAdd.value = add.texture;
      this.upMat.uniforms.uTexel.value.set(0.5 / up.width, 0.5 / up.height);
      this.pass(this.upMat, dst);
      up = dst;
    }
    // composite to screen
    const c = this.compMat.uniforms;
    c.tScene.value = t.scene.texture;
    c.tAO.value = t.ao?.texture ?? null;
    c.tBloom.value = t.upPre.texture;
    c.uAOAmount.value = this.aoEnabled ? s.ao : 0;
    // The additive pyramid contributes once per level.
    c.uBloom.value = s.bloom * 6 / (1 + t.down.length);
    c.uExposure.value = s.exposure;
    c.uSaturation.value = s.saturation;
    c.uContrast.value = s.contrast;
    c.uVignette.value = s.vignette;
    c.uGrain.value = s.grain;
    c.uTime.value = this.time;
    c.uFogDensity.value = s.fogDensity;
    c.uFogFalloff.value = s.fogFalloff;
    c.uFogStart.value = s.fogStart;
    c.uViewInv.value.copy(camera.matrixWorld);
    if (sunDir) c.uSunDir.value.copy(sunDir);
    c.uRes.value.set(this.w, this.h);
    c.uDebug.value = this.debugAO ? 1 : 0;
    this.pass(this.compMat, null);
    r.toneMapping = prevTM;
  }
}
