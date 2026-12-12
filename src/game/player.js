// The site worker you walk around with between machines.
import * as THREE from 'three';
import { mats } from '../world/materials.js';
import { buildPerson, walkPose } from './person.js';
import { clamp, damp, dampAngle } from '../core/util.js';

// A person in work clothes (see person.js). Re-exported for the crew.
export { buildPerson } from './person.js';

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
    const amt = clamp(sp / 3.3, 0, 1.3);
    walkPose(this, this.walkPhase, amt);
    // a little bob, lean into a run, and breathing when standing still
    this.idleT = (this.idleT || 0) + dt;
    this.body.position.y = Math.abs(Math.cos(this.walkPhase)) * 0.04 * clamp(sp / 3, 0, 1.2) + (sp < 0.2 ? Math.sin(this.idleT * 2.1) * 0.006 : 0);
    this.body.rotation.x = clamp((sp - 3.3) / 3, 0, 1) * 0.12;
    if (!this.onGround) { this.kneeL.rotation.x = this.kneeR.rotation.x = 0.7; this.legL.rotation.x = this.legR.rotation.x = -0.35; }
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
