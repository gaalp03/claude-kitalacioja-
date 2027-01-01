// Where to go next, impossible to miss: a big arrow floating over you (or your machine) that
// turns toward the destination, and a tall beam of light standing on the destination itself,
// visible from anywhere in the valley. Both step aside once you are close. At speed the arrow shrinks
// and flies ahead of the machine, above the road instead of in front of it.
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

// At full travel: metres ahead of the machine, metres higher, and size. Further away it also looks
// smaller: on screen this comes to about half.
const AHEAD = 9, HIGHER = 1.1, SMALL = 0.75;
const TILT = -0.8, TILT_FAST = -0.95; // rad, the chase camera is lower at speed
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);

// The outline of a parked machine with an arrow in the driving direction. +Z is its front.
// `ring`: also show where the slewing ring comes to rest, in the middle.
function bay(width, length, ring) {
  const canvas = document.createElement('canvas');
  const W = canvas.width = 256, H = canvas.height = Math.round(256 * length / width);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(57,36,0,.4)';
  ctx.fillRect(18, 30, W - 36, H - 60);
  ctx.beginPath();
  ctx.rect(18, 30, W - 36, H - 60);
  const tip = ring ? H - 102 : H / 2 + 70;
  ctx.moveTo(52, tip - 83);
  ctx.lineTo(128, tip);
  ctx.lineTo(204, tip - 83);
  ctx.moveTo(128, tip);
  ctx.lineTo(128, tip - 141);
  if (ring) {
    ctx.moveTo(128, H / 2 - 70);
    ctx.arc(128, H / 2, 70, -Math.PI / 2, Math.PI * 1.5);
  }
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#301e00';
  ctx.lineWidth = 28;
  ctx.stroke();
  ctx.strokeStyle = '#ffcb28';
  ctx.lineWidth = 17;
  ctx.stroke();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, length, width < 4 ? 6 : 1, width < 4 ? 8 : 1), new THREE.MeshBasicMaterial({
    map, transparent: true, depthWrite: false, toneMapped: false, opacity: .9,
  }));
  mesh.visible = false;
  mesh.renderOrder = 29;
  mesh.layers.set(1);
  return mesh;
}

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
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, 0.78, 0.06), depthFunc: THREE.AlwaysDepth, depthWrite: false, transparent: true, opacity: 0.96, toneMapped: false });
    const edge = new THREE.MeshBasicMaterial({ color: 0x120d04, depthFunc: THREE.AlwaysDepth, depthWrite: false, transparent: true, opacity: 0.7, toneMapped: false });
    this.arrow = new THREE.Group();
    // tipped up toward the chase camera, so it reads as an arrow instead of a flat sliver
    const tilt = new THREE.Group();
    this.arrow.add(tilt);
    this.tilt = tilt;
    this.turn = 0; // heading of the arrow
    this._q = new THREE.Quaternion();
    this._p = new THREE.Quaternion();
    const back = new THREE.Mesh(geo, edge);
    back.scale.set(1.14, 1, 1.14);
    back.position.y = -0.06;
    const front = new THREE.Mesh(geo, mat);
    back.renderOrder = 30;
    front.renderOrder = 31;
    back.layers.set(1); // drawn after the ambient occlusion, which must not see it
    front.layers.set(1);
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
    // ground decals: where to park the crane, and where to dig on
    this.parking = bay(4, 12, true);
    this.stand = bay(3.6, 5, false);
    this.stand.geometry.rotateX(-Math.PI / 2); // lies on the ground, bent to it by layStand()
    this.stand.frustumCulled = false;
    this.standAt = null;
    game.scene.add(this.parking, this.stand);
    this.alpha = 0;
    this.beamAlpha = 0;
    this.front = mat;
    this.blue = false;
  }

  // the player's own waypoint, the tutorial's target while it is running, otherwise the job's next stop
  target() {
    const g = this.game, own = g.nav?.target();
    if (own) return own;
    if (g.active?.type === 'crane' && g.active.mode === 'drive') {
      const spot = g.jobs?.waypoint();
      if (spot?.heading != null) return spot;
    }
    if (g.active?.type === 'excavator') {
      const p = g.jobs?.plot;
      if (p?.state === 'dig' && p.stand) return p.stand;
    }
    const tut = g.tutorial;
    if (tut && !tut.off && !tut.finished && tut.cur && tut.prompt?.target && tut.preOk !== false) {
      const t = tut.prompt.target();
      if (t) return t;
    }
    return g.jobs ? g.jobs.waypoint() : null;
  }

  // blue on the way to the player's own waypoint, yellow for the job
  tint(blue) {
    this.blue = blue;
    this.beamU.uColor.value.setRGB(...(blue ? [0.5, 1.5, 2.4] : [2.2, 1.6, 0.35]));
    this.front.color.setRGB(...(blue ? [0.12, 0.62, 1.15] : [1.15, 0.78, 0.06]));
  }

  // the outline of the next digging spot, draped over the ground
  layStand(spot) {
    if (this.standAt === spot) return;
    this.standAt = spot;
    const pos = this.stand.geometry.attributes.position, T = this.game.world.terrain;
    const s = Math.sin(spot.heading), c = Math.cos(spot.heading);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, T.heightAt(spot.x + x * c + z * s, spot.z - x * s + z * c) + .12);
    }
    pos.needsUpdate = true;
    this.stand.position.set(spot.x, 0, spot.z);
    this.stand.rotation.y = spot.heading;
  }

  update(dt) {
    const g = this.game;
    this.t += dt;
    this.beamU.uTime.value = this.t;
    const t = g.menus?.open ? null : this.target();
    const v = g.active;
    const f = v ? v.pos : g.player.pos;
    if (t && !!t.nav !== this.blue) this.tint(!!t.nav);
    this.parking.visible = t?.heading != null && v?.type === 'crane'; // set up as well, where it is of no use
    if (this.parking.visible) {
      this.parking.position.set(t.x, g.world.terrain.heightAt(t.x, t.z) + .11, t.z);
      this.parking.rotation.set(-Math.PI / 2, t.heading, 0, 'YXZ');
    }
    this.stand.visible = t?.heading != null && v?.type === 'excavator';
    if (this.stand.visible) this.layStand(t);
    let dist = 0, dx = 0, dz = 0;
    if (t) {
      dx = t.x - f.x;
      dz = t.z - f.z;
      dist = t.dist ?? Math.hypot(dx, dz);
      // The stowed boom blocks the centre of the bay on a straight approach.
      if (this.parking.visible) this.parking.material.depthTest = dist > 20;
    }
    // arrow over the head / cab while the destination is a fair way off
    const wantA = t && dist > 14 ? 1 : 0;
    this.alpha += (wantA - this.alpha) * Math.min(1, dt * 5);
    this.arrow.visible = this.alpha > 0.02;
    if (this.arrow.visible) {
      const lift = v ? (v.type === 'crane' ? 6.2 : v.type === 'excavator' ? 6.0 : 5.6) : 2.9;
      const fy = v ? v.y : f.y;
      const go = v && g.rig.mode === 'orbit' ? g.rig.pace : 0; // the cab view keeps it overhead
      const ahead = AHEAD * go;
      this.arrow.position.set(f.x + (v ? Math.sin(v.heading) * ahead : 0), fy + lift + HIGHER * go + Math.sin(this.t * 3) * 0.18, f.z + (v ? Math.cos(v.heading) * ahead : 0));
      const want = Math.atan2(dx, dz);
      const cur = this.turn;
      let d = want - cur;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      this.turn = cur + d * Math.min(1, dt * 8);
      const q = this.arrow.quaternion.setFromAxisAngle(Y, this.turn).multiply(this._p.setFromAxisAngle(X, TILT));
      if (go) {
        // seen from low behind, a tip that always points up would read "straight on" for a target behind:
        // turn the arrow within a plane that faces the camera instead
        const view = g.rig.yaw + Math.PI;
        this._q.setFromAxisAngle(Y, view).multiply(this._p.setFromAxisAngle(X, TILT_FAST)).multiply(this._p.setFromAxisAngle(Y, this.turn - view));
        q.slerp(this._q, go);
      }
      const s = (v ? 1.25 : 0.7) * (0.94 + 0.06 * Math.sin(this.t * 6)) * (1 - (1 - SMALL) * go);
      this.arrow.scale.setScalar(s * Math.max(0.2, this.alpha));
      const cd = g.camera.position.distanceTo(this.arrow.position);
      const camFade = Math.min(1, Math.max(0, (cd - 3) / 4));
      const seen = this.alpha * camFade;
      for (const m of this.tilt.children) {
        m.material.opacity = (m.renderOrder === 31 ? 0.96 : 0.7) * seen;
        // against the far hills it would be washed out by their haze: let it count at its own distance
        m.material.depthWrite = go > 0.02 && seen > 0.5;
      }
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
