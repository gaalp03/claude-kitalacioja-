// Sky dome with drifting clouds and a sun, plus the matching lights and environment map.
import * as THREE from 'three';
import { LOOKS } from './looks.js';

const SKY_VS = `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;

const SKY_FS = `
uniform vec3 uSunDir; uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uGround; uniform vec3 uSun;
uniform float uTime; uniform float uClouds;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 sdir = normalize(uSunDir);
  float sd = max(dot(d, sdir), 0.0);
  // sky gradient with a bright, slightly warm haze band at the horizon
  vec3 col = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.45));
  col = mix(col, uHorizon * 1.08 + vec3(0.03, 0.025, 0.01), exp(-max(h, 0.0) * 14.0) * 0.6);
  col = mix(col, uGround, 1.0 - smoothstep(-0.1, 0.0, h));
  // sun disc, glare and a wide forward-scattering glow
  col += uSun * (smoothstep(0.99972, 0.9999, sd) * 18.0 + pow(sd, 520.0) * 2.4
               + pow(sd, 42.0) * 0.72 + pow(sd, 5.0) * 0.24);
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.12) * 1.25 + vec2(uTime * 0.005, uTime * 0.002);
    float c = fbm(uv);
    float cov = smoothstep(0.58 - uClouds * 0.25, 0.86, c);
    // cheap self-shadowing: denser toward the sun -> darker underside
    float c2 = fbm(uv + normalize(sdir.xz + 1e-4) * 0.09);
    float lit = clamp(0.62 + (c - c2) * 4.0, 0.0, 1.0);
    vec3 dark = mix(uHorizon, vec3(0.5, 0.55, 0.64), 0.55);
    vec3 bright = vec3(1.0, 0.985, 0.96) + uSun * pow(sd, 6.0) * 0.45;
    vec3 cc = mix(dark, bright, lit);
    cc += uSun * pow(sd, 16.0) * (1.0 - cov) * 0.6; // silver lining
    float fade = smoothstep(0.0, 0.14, h);
    col = mix(col, cc, cov * fade * 0.94);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Sky {
  // The environment map is baked by refreshEnvironment(), once the valley's look is known.
  constructor(scene) {
    this.scene = scene;
    this.sunDir = new THREE.Vector3();
    this.colors = { top: new THREE.Color(), horizon: new THREE.Color(), ground: new THREE.Color(), sun: new THREE.Color() };
    this.uniforms = {
      uSunDir: { value: this.sunDir },
      uTop: { value: this.colors.top },
      uHorizon: { value: this.colors.horizon },
      uGround: { value: this.colors.ground },
      uSun: { value: this.colors.sun },
      uTime: { value: 0 },
      uClouds: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: SKY_VS,
      fragmentShader: SKY_FS,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 16), mat);
    this.dome.renderOrder = -10;
    this.dome.frustumCulled = false;
    scene.add(this.dome);

    this.hemi = new THREE.HemisphereLight();
    this.hemi.layers.enable(1);
    this.hemi.layers.enable(2);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight();
    this.sun.castShadow = true;
    this.shadowRight = new THREE.Vector3();
    this.shadowUp = new THREE.Vector3();
    this.shadowPosition = new THREE.Vector3();
    this.setQuality('medium');
    this.sun.layers.enable(1);
    this.sun.layers.enable(2);
    scene.add(this.sun);
    scene.add(this.sun.target);
    this.fog = new THREE.Fog(0xffffff);
    scene.fog = this.fog;
    this.setLook(LOOKS[0]);
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.6;
  }

  // Light, sky and haze of one of the LOOKS.
  setLook(look) {
    const { sky, sun, hemi, haze } = look;
    this.sunDir.fromArray(look.sunDir).normalize();
    for (const k in this.colors) this.colors[k].setHex(sky[k]);
    this.uniforms.uClouds.value = sky.clouds;
    this.sun.color.setHex(sun.color);
    this.sun.intensity = sun.intensity;
    this.sun.position.copy(this.sunDir).multiplyScalar(96);
    this.shadowRight.crossVectors(this.sun.up, this.sunDir).normalize();
    this.shadowUp.crossVectors(this.sunDir, this.shadowRight);
    this.hemi.color.setHex(hemi.sky);
    this.hemi.groundColor.setHex(hemi.ground);
    this.hemi.intensity = hemi.intensity;
    this.fog.color.copy(this.colors.horizon);
    this.fog.near = haze.near;
    this.fog.far = haze.far;
  }

  refreshEnvironment(scene, renderer) {
    // Environment map from a sky-only scene, for glossy paint and glass.
    const envScene = new THREE.Scene();
    const envDome = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), this.dome.material.clone());
    envDome.material.uniforms = this.uniforms;
    envScene.add(envDome);
    const groundDisc = new THREE.Mesh(new THREE.CircleGeometry(90, 24), new THREE.MeshBasicMaterial({ color: 0x6f6a55 }));
    groundDisc.rotation.x = -Math.PI / 2;
    groundDisc.position.y = -6;
    envScene.add(groundDisc);
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envTarget = pmrem.fromScene(envScene, 0.04);
    this.envMap = this.envTarget.texture;
    for (const mesh of envScene.children) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    pmrem.dispose();
    scene.environment = this.envMap;
  }

  setQuality(q, saver = false) {
    this.saver = saver;
    const size = q === 'low' ? 1024 : q === 'medium' ? 2048 : 4096;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      if (this.sun.shadow.map) {
        this.sun.shadow.map.dispose();
        this.sun.shadow.map = null;
      }
    }
    const r = q === 'low' ? 25 : q === 'medium' ? 32 : 40;
    const sc = this.sun.shadow.camera;
    sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r;
    sc.near = 12;
    sc.far = 180;
    sc.updateProjectionMatrix();
    const texel = 2 * r / size;
    this.sun.shadow.bias = -0.35 * texel / (sc.far - sc.near);
    this.sun.shadow.normalBias = 0.85 * texel;
    this.sun.shadow.radius = q === 'high' ? 2 : 1.35;
  }

  update(dt, focus, camera, handoverStage) {
    this.uniforms.uTime.value += dt;
    this.dome.position.copy(camera.position);
    // Keep the shadow camera around the action, snapped to texels to avoid shimmering.
    const sc = this.sun.shadow.camera;
    const texel = (sc.right - sc.left) / this.sun.shadow.mapSize.x;
    const target = this.sun.target.position.copy(focus);
    const x = target.dot(this.shadowRight), y = target.dot(this.shadowUp);
    target.addScaledVector(this.shadowRight, Math.round(x / texel) * texel - x);
    target.addScaledVector(this.shadowUp, Math.round(y / texel) * texel - y);
    this.sun.position.copy(target).addScaledVector(this.sunDir, 96);

    // Keep the full 4K map, but leave GPU time for uploads and the celebration.
    // A changed focus or new set of casters always gets fresh shadows immediately.
    const shadow = this.sun.shadow;
    this.shadowAge = (this.shadowAge || 0) + dt;
    shadow.autoUpdate = !handoverStage || shadow.mapSize.x < 4096 || !shadow.map ||
      this.shadowStage !== handoverStage || !this.shadowPosition.equals(this.sun.position) ||
      this.shadowAge >= 1 / 15;
    // the phones' last step: every second frame (the shadow camera waits with the map, so nothing swims)
    if (this.saver && shadow.map) shadow.autoUpdate = this.shadowSkip = !this.shadowSkip;
    if (shadow.autoUpdate) {
      this.shadowAge = 0;
      this.shadowStage = handoverStage;
      this.shadowPosition.copy(this.sun.position);
    }
  }
}
