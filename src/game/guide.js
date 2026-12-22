// Where to go next, impossible to miss: a big arrow floating over you (or your machine) that
// turns toward the destination, and a tall beam of light standing on the destination itself,
// visible from anywhere in the valley. Both step aside once you are close.
import * as THREE from 'three';

const BEAM_VS = /* glsl */ `
varying float vH;
void main() {
  vH = uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const BEAM_FS = /* glsl */ `
uniform vec3 uColor;
uniform float uAlpha;
uniform float uTime;
varying float vH;
void main() {
  float a = pow(1.0 - vH, 1.6) * (0.75 + 0.25 * sin(uTime * 3.0 - vH * 18.0));
  gl_FragColor = vec4(uColor * a, a * uAlpha);
}`;

export class Guide {
  constructor(game) {
    this.game = game;
    this.t = 0;
    // arrow: a chunky chevron lying flat, pointing along +z, tipped toward the camera a little
    const sh = new THREE.Shape();
    sh.moveTo(0, 1.25);
    sh.lineTo(1.0, 0.05);
    sh.lineTo(0.42, 0.05);
    sh.lineTo(0.42, -1.0);
    sh.lineTo(-0.42, -1.0);
    sh.lineTo(-0.42, 0.05);
    sh.lineTo(-1.0, 0.05);
    sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 1 });
    geo.translate(0, 0, -0.11);
    geo.rotateX(-Math.PI / 2); // shape +y -> world -z ... flip below so the tip points +z
    geo.rotateY(Math.PI);
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, 0.78, 0.06), depthTest: false, depthWrite: false, transparent: true, opacity: 0.96, toneMapped: false });
    const edge = new THREE.MeshBasicMaterial({ color: 0x120d04, depthTest: false, depthWrite: false, transparent: true, opacity: 0.7, toneMapped: false });
    this.arrow = new THREE.Group();
    // tipped up toward the chase camera, so it reads as an arrow instead of a flat sliver
    const tilt = new THREE.Group();
    tilt.rotation.x = -0.8;
    this.arrow.add(tilt);
    this.tilt = tilt;
    const back = new THREE.Mesh(geo, edge);
    back.scale.set(1.14, 1, 1.14);
    back.position.y = -0.06;
    const front = new THREE.Mesh(geo, mat);
    back.renderOrder = 30;
    front.renderOrder = 31;
    tilt.add(back, front);
    this.arrow.visible = false;
    game.scene.add(this.arrow);
    // beam of light on the destination
    this.beamU = { uColor: { value: new THREE.Color(2.2, 1.6, 0.35) }, uAlpha: { value: 0 }, uTime: { value: 0 } };
    const bg = new THREE.CylinderGeometry(1.1, 1.1, 60, 24, 1, true);
    bg.translate(0, 30, 0);
    this.beam = new THREE.Mesh(bg, new THREE.ShaderMaterial({
      uniforms: this.beamU, vertexShader: BEAM_VS, fragmentShader: BEAM_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
    }));
    this.beam.frustumCulled = false;
    this.beam.renderOrder = 5;
    this.beam.visible = false;
    game.scene.add(this.beam);
    this.alpha = 0;
    this.beamAlpha = 0;
  }

  // the tutorial's target while it is running, otherwise the job's next stop
  target() {
    const g = this.game;
    const tut = g.tutorial;
    if (tut && !tut.off && !tut.finished && tut.cur && tut.prompt?.target && tut.preOk !== false) {
      const t = tut.prompt.target();
      if (t) return t;
    }
    return g.jobs ? g.jobs.waypoint() : null;
  }

  update(dt) {
    const g = this.game;
    this.t += dt;
    this.beamU.uTime.value = this.t;
    const t = g.menus?.open ? null : this.target();
    const v = g.active;
    const f = v ? v.pos : g.player.pos;
    let dist = 0, dx = 0, dz = 0;
    if (t) {
      dx = t.x - f.x;
      dz = t.z - f.z;
      dist = Math.hypot(dx, dz);
    }
    // arrow over the head / cab while the destination is a fair way off
    const wantA = t && dist > 14 ? 1 : 0;
    this.alpha += (wantA - this.alpha) * Math.min(1, dt * 5);
    this.arrow.visible = this.alpha > 0.02;
    if (this.arrow.visible) {
      const lift = v ? (v.type === 'crane' ? 6.2 : v.type === 'excavator' ? 6.0 : 5.6) : 2.9;
      const fy = v ? v.y : f.y;
      this.arrow.position.set(f.x, fy + lift + Math.sin(this.t * 3) * 0.18, f.z);
      const want = Math.atan2(dx, dz);
      let cur = this.arrow.rotation.y;
      let d = want - cur;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      this.arrow.rotation.y = cur + d * Math.min(1, dt * 8);
      const s = (v ? 1.25 : 0.7) * (0.94 + 0.06 * Math.sin(this.t * 6));
      this.arrow.scale.setScalar(s * Math.max(0.2, this.alpha));
      const cd = g.camera.position.distanceTo(this.arrow.position);
      const camFade = Math.min(1, Math.max(0, (cd - 3) / 4));
      for (const m of this.tilt.children) m.material.opacity = (m.renderOrder === 31 ? 0.96 : 0.7) * this.alpha * camFade;
    }
    // beam on the destination, fading in with distance
    const wantB = t ? Math.min(1, Math.max(0, (dist - 8) / 10)) : 0;
    this.beamAlpha += (wantB - this.beamAlpha) * Math.min(1, dt * 3);
    this.beam.visible = this.beamAlpha > 0.02;
    if (this.beam.visible && t) {
      const gy = g.world.terrain.heightAt(t.x, t.z);
      this.beam.position.set(t.x, gy - 0.5, t.z);
      // fade out when the camera is right next to it: up close it is a wall of yellow, not a marker
      const c = g.camera.position;
      const near = Math.min(1, Math.max(0, (Math.hypot(c.x - t.x, c.z - t.z) - 7) / 16));
      this.beamU.uAlpha.value = 0.55 * this.beamAlpha * near;
      // a bit wider far away so it stays a few pixels thick on screen
      const w = Math.min(3.2, Math.max(1, dist / 40));
      this.beam.scale.set(w, 1, w);
    }
  }
}
