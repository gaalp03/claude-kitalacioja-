// Sky dome with drifting clouds and a sun, plus the matching lights and environment map.
import * as THREE from 'three';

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
  vec3 col = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.5));
  col = mix(col, uGround, smoothstep(0.0, -0.12, h));
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSun * (pow(sd, 1400.0) * 30.0 + pow(sd, 60.0) * 0.35 + pow(sd, 6.0) * 0.12);
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.15) * 1.6 + vec2(uTime * 0.004, uTime * 0.0015);
    float c = fbm(uv);
    float cov = smoothstep(0.62 - uClouds * 0.25, 0.9, c) * smoothstep(0.0, 0.2, h);
    vec3 cc = mix(vec3(1.0, 0.99, 0.97), uHorizon * 0.82, smoothstep(0.55, 1.0, c) * 0.6);
    cc += uSun * pow(sd, 5.0) * 0.25;
    col = mix(col, cc, cov * 0.9);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Sky {
  constructor(scene, renderer) {
    this.scene = scene;
    this.sunDir = new THREE.Vector3(-0.55, 0.62, 0.42).normalize();
    this.colors = {
      top: new THREE.Color(0x2f6fc0),
      horizon: new THREE.Color(0xbcd6ea),
      ground: new THREE.Color(0x8c8f80),
      sun: new THREE.Color(0xfff0d6),
    };
    this.uniforms = {
      uSunDir: { value: this.sunDir },
      uTop: { value: this.colors.top },
      uHorizon: { value: this.colors.horizon },
      uGround: { value: this.colors.ground },
      uSun: { value: this.colors.sun },
      uTime: { value: 0 },
      uClouds: { value: 0.55 },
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

    this.hemi = new THREE.HemisphereLight(0xc4dcf5, 0x7a6a4c, 0.85);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff0dc, 2.7);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -42; sc.right = 42; sc.top = 42; sc.bottom = -42;
    sc.near = 1; sc.far = 260;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.035;
    scene.add(this.sun);
    scene.add(this.sun.target);
    scene.fog = new THREE.Fog(this.colors.horizon.clone(), 140, 640);

    // Environment map from a sky-only scene, for glossy paint and glass.
    const envScene = new THREE.Scene();
    const envDome = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), mat.clone());
    envDome.material.uniforms = this.uniforms;
    envScene.add(envDome);
    const groundDisc = new THREE.Mesh(new THREE.CircleGeometry(90, 24), new THREE.MeshBasicMaterial({ color: 0x6f6a55 }));
    groundDisc.rotation.x = -Math.PI / 2;
    groundDisc.position.y = -6;
    envScene.add(groundDisc);
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envMap = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();
    scene.environment = this.envMap;
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.55;
  }

  setQuality(q) {
    const size = q === 'low' ? 1024 : q === 'medium' ? 2048 : 4096;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      if (this.sun.shadow.map) {
        this.sun.shadow.map.dispose();
        this.sun.shadow.map = null;
      }
    }
    const r = q === 'low' ? 34 : q === 'medium' ? 42 : 52;
    const sc = this.sun.shadow.camera;
    sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r;
    sc.updateProjectionMatrix();
  }

  update(dt, focus, camera) {
    this.uniforms.uTime.value += dt;
    this.dome.position.copy(camera.position);
    // Keep the shadow camera around the action, snapped to texels to avoid shimmering.
    const d = 120;
    const sc = this.sun.shadow.camera;
    const texel = (sc.right - sc.left) / this.sun.shadow.mapSize.x;
    const fx = Math.round(focus.x / texel) * texel, fz = Math.round(focus.z / texel) * texel;
    this.sun.target.position.set(fx, focus.y, fz);
    this.sun.position.set(fx + this.sunDir.x * d, focus.y + this.sunDir.y * d, fz + this.sunDir.z * d);
  }
}
