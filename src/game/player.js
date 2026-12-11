// The site worker you walk around with between machines.
import * as THREE from 'three';
import { mats } from '../world/materials.js';
import { box, cyl, mesh, rbox } from '../world/geo.js';
import { clamp, damp, dampAngle } from '../core/util.js';

// A person in work clothes. Returns the moving parts.
export function buildPerson(g, opts = {}) {
  const M = mats();
  const body = new THREE.Group();
  g.add(body);
  const legG = new THREE.CapsuleGeometry(0.085, 0.62, 4, 8);
  legG.translate(0, -0.36, 0);
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  legL.position.set(0.11, 0.92, 0);
  legR.position.set(-0.11, 0.92, 0);
  const trousers = opts.trousers || M.jeans;
  mesh(legG, trousers, legL);
  mesh(legG, trousers, legR);
  box(0.15, 0.1, 0.28, M.boot, legL, 0, -0.84, 0.05);
  box(0.15, 0.1, 0.28, M.boot, legR, 0, -0.84, 0.05);
  body.add(legL, legR);
  // torso with hi-vis vest
  rbox(0.42, 0.56, 0.24, 0.08, opts.vest || M.hivis, body, 0, 1.22, 0);
  box(0.43, 0.05, 0.25, M.reflect, body, 0, 1.12, 0).castShadow = false;
  box(0.43, 0.05, 0.25, M.reflect, body, 0, 1.3, 0).castShadow = false;
  rbox(0.4, 0.14, 0.22, 0.05, trousers, body, 0, 0.94, 0);
  const armG = new THREE.CapsuleGeometry(0.065, 0.5, 4, 8);
  armG.translate(0, -0.27, 0);
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  armL.position.set(0.27, 1.45, 0);
  armR.position.set(-0.27, 1.45, 0);
  const shirt = opts.shirt || (buildPerson._shirt || (buildPerson._shirt = new THREE.MeshStandardMaterial({ color: 0x3a4a5a, roughness: 0.8 })));
  mesh(armG, shirt, armL);
  mesh(armG, shirt, armR);
  const handG = new THREE.SphereGeometry(0.065, 8, 6);
  mesh(handG, M.skin, armL, 0, -0.6, 0);
  mesh(handG, M.skin, armR, 0, -0.6, 0);
  body.add(armL, armR);
  const head = new THREE.Group();
  head.position.set(0, 1.66, 0);
  body.add(head);
  mesh(new THREE.SphereGeometry(0.13, 14, 10), M.skin, head, 0, 0, 0);
  const hatMat = opts.hat || M.helmet;
  const hat = new THREE.SphereGeometry(0.155, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  mesh(hat, hatMat, head, 0, 0.05, 0);
  cyl(0.19, 0.19, 0.02, 16, hatMat, head, 0, 0.05, 0.02);
  box(0.08, 0.035, 0.12, hatMat, head, 0, 0.06, 0.17);
  g.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  return { body, legL, legR, armL, armR, head };
}

export class Player {
  constructor(game) {
    this.game = game;
    this.group = new THREE.Group();
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.heading = 0;
    this.speed = 0;
    this.walkPhase = 0;
    this.onGround = true;
    this.radius = 0.38;
    this.active = true;
    this.stepTimer = 0;
    this._build();
    game.scene.add(this.group);
  }

  _build() {
    Object.assign(this, buildPerson(this.group));
  }

  setPosition(x, z, heading = 0) {
    const T = this.game.world.terrain;
    this.pos.set(x, T.heightAt(x, z), z);
    this.heading = heading;
    this.vel.set(0, 0, 0);
    this._apply();
  }

  setVisible(v) {
    this.group.visible = v;
    this.active = v;
  }

  update(dt, input, camYaw) {
    if (!this.active) return;
    const T = this.game.world.terrain;
    const mv = input.axis('move');
    const run = input.down('run');
    const len = Math.min(1, Math.hypot(mv.x, mv.y));
    // camera-relative movement: forward = away from the camera
    const fwdX = -Math.sin(camYaw), fwdZ = -Math.cos(camYaw);
    const rightX = -fwdZ, rightZ = fwdX;
    let wx = fwdX * mv.y + rightX * mv.x, wz = fwdZ * mv.y + rightZ * mv.x;
    const wl = Math.hypot(wx, wz);
    const maxSpeed = run ? 6.4 : 3.3;
    if (wl > 0.01) {
      wx /= wl;
      wz /= wl;
      this.heading = dampAngle(this.heading, Math.atan2(wx, wz), 12, dt);
    }
    const target = len * maxSpeed;
    this.speed = damp(this.speed, target, len > 0.01 ? 8 : 12, dt);
    const dirX = wl > 0.01 ? wx : Math.sin(this.heading), dirZ = wl > 0.01 ? wz : Math.cos(this.heading);
    this.pos.x += dirX * this.speed * dt;
    this.pos.z += dirZ * this.speed * dt;
    // jump and gravity
    const ground = T.heightAt(this.pos.x, this.pos.z);
    if (this.onGround && input.consume('action')) {
      this.vel.y = 4.2;
      this.onGround = false;
    }
    if (!this.onGround) {
      this.vel.y -= 13 * dt;
      this.pos.y += this.vel.y * dt;
      if (this.pos.y <= ground) {
        this.pos.y = ground;
        this.vel.y = 0;
        this.onGround = true;
        this.game.audio?.footstep(this.surface(), 1.2, this.pos);
      }
    } else {
      // follow the ground, but drop off ledges instead of snapping down
      if (ground < this.pos.y - 0.35) {
        this.onGround = false;
        this.vel.y = 0;
      } else this.pos.y = ground;
    }
    // collide with the world and with machines
    this.game.world.collide(this.pos, this.radius);
    this.game.collideWithVehicles(this.pos, this.radius, null);
    // walking animation
    const sp = this.speed;
    this.walkPhase += dt * (sp > 0.2 ? 2.2 + sp * 1.35 : 0);
    const sw = Math.sin(this.walkPhase * 1.0) * clamp(sp / 3.3, 0, 1.3) * 0.55;
    this.legL.rotation.x = sw;
    this.legR.rotation.x = -sw;
    this.armL.rotation.x = -sw * 0.8;
    this.armR.rotation.x = sw * 0.8;
    this.body.position.y = Math.abs(Math.cos(this.walkPhase)) * 0.04 * clamp(sp / 3, 0, 1.2);
    // footsteps
    if (sp > 0.6 && this.onGround) {
      this.stepTimer -= dt * (sp / (run ? 2.6 : 1.6));
      if (this.stepTimer <= 0) {
        this.stepTimer = 0.62;
        this.game.audio?.footstep(this.surface(), run ? 1 : 0.7, this.pos);
      }
    }
    this._apply();
  }

  surface() {
    const T = this.game.world.terrain;
    const m = T.matAt(this.pos.x, this.pos.z);
    if (this.game.onConcrete && this.game.onConcrete(this.pos.x, this.pos.z)) return 'concrete';
    return m === 0 ? 'grass' : m === 1 ? 'dirt' : m === 3 ? 'concrete' : 'gravel';
  }

  _apply() {
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.heading;
  }
}
