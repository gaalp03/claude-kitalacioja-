// Third-person orbit camera that follows the active machine, plus cab and hook views.
import * as THREE from 'three';
import { clamp, damp, dampAngle, wrapAngle } from './util.js';

export class CameraRig {
  constructor(camera, terrain) {
    this.camera = camera;
    this.terrain = terrain;
    this.yaw = 0; // orbit angle around the target (0 = camera south of target looking north)
    this.pitch = 0.42;
    this.dist = 10;
    this.distTarget = 10;
    this.target = new THREE.Vector3();
    this.smoothTarget = new THREE.Vector3();
    this.mode = 'orbit';
    this.lastLook = 0;
    this.cabYaw = 0;
    this.cabPitch = -0.08;
    this.shake = 0;
    this._v = new THREE.Vector3();
    this._q = new THREE.Quaternion();
    this.first = true;
    this.minDist = 3;
    this.maxDist = 40;
  }

  snap() {
    this.first = true;
  }

  // focus: { pos, heading, speed, height, dist, cab:{pos(world), quat} , hook:{pos} }
  update(dt, mouse, focus, now) {
    const sens = 0.0055;
    if (mouse.dx || mouse.dy) this.lastLook = now;
    if (this.mode === 'orbit') {
      this.yaw -= mouse.dx * sens;
      this.pitch = clamp(this.pitch + mouse.dy * sens, -0.15, 1.35);
      if (mouse.wheel) this.distTarget = clamp(this.distTarget * Math.pow(1.12, mouse.wheel), this.minDist, this.maxDist);
      // drift back behind the machine while driving, unless the player looked around recently
      if (focus.follow && (Math.abs(focus.speed) > 1.2 || focus.followAlways) && now - this.lastLook > 1800) {
        const behind = focus.heading + Math.PI + (focus.speed < -0.5 ? Math.PI : 0);
        this.yaw = dampAngle(this.yaw, behind, focus.followAlways ? 1.1 : 1.6, dt);
      }
      this.target.copy(focus.pos);
      this.target.y += focus.height || 1.6;
      if (this.first) {
        this.smoothTarget.copy(this.target);
        this.dist = this.distTarget;
      } else {
        this.smoothTarget.x = damp(this.smoothTarget.x, this.target.x, 10, dt);
        this.smoothTarget.y = damp(this.smoothTarget.y, this.target.y, 6, dt);
        this.smoothTarget.z = damp(this.smoothTarget.z, this.target.z, 10, dt);
      }
      this.dist = damp(this.dist, this.distTarget, 6, dt);
      const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
      // narrow (portrait) screens see little sideways: stand further back
      let d = this.dist * (this.camera && this.camera.aspect < 0.9 ? 1 + (0.9 - this.camera.aspect) * 0.9 : 1);
      const dir = this._v.set(Math.sin(this.yaw) * cp, sp, Math.cos(this.yaw) * cp);
      // pull in when the ground is in the way
      const T = this.terrain;
      for (let s = 0.25; s <= 1.0; s += 0.125) {
        const px = this.smoothTarget.x + dir.x * d * s, pz = this.smoothTarget.z + dir.z * d * s;
        const py = this.smoothTarget.y + dir.y * d * s;
        const gy = T.heightAt(px, pz) + 0.45;
        if (py < gy) {
          d = Math.max(this.minDist * 0.6, d * s - 0.3);
          break;
        }
      }
      const cam = this.camera;
      cam.position.set(this.smoothTarget.x + dir.x * d, this.smoothTarget.y + dir.y * d, this.smoothTarget.z + dir.z * d);
      const gy = T.heightAt(cam.position.x, cam.position.z) + 0.5;
      if (cam.position.y < gy) cam.position.y = gy;
      cam.up.set(0, 1, 0);
      cam.lookAt(this.smoothTarget);
    } else if (this.mode === 'cab' && focus.cab) {
      this.cabYaw = clamp(this.cabYaw - mouse.dx * sens, -2.2, 2.2);
      this.cabPitch = clamp(this.cabPitch - mouse.dy * sens, -1.0, 0.7);
      if (now - this.lastLook > 2500) {
        this.cabYaw = damp(this.cabYaw, focus.cabYawHint || 0, 1.2, dt);
        this.cabPitch = damp(this.cabPitch, focus.cabPitchHint ?? -0.08, 1.2, dt);
      }
      const cam = this.camera;
      // the head sways with braking and accelerating and bobs over bumps
      this.cabLean = damp(this.cabLean || 0, clamp(-(focus.accel || 0) * 0.012, -0.06, 0.06), 5, dt);
      this.cabBob = damp(this.cabBob || 0, clamp((focus.vy || 0) * 0.02, -0.04, 0.04), 8, dt);
      cam.position.copy(focus.cab.pos);
      this._q.setFromEuler(new THREE.Euler(this.cabPitch + this.cabLean * 0.8, this.cabYaw + Math.PI, 0, 'YXZ'));
      cam.quaternion.copy(focus.cab.quat).multiply(this._q);
      this._v.set(0, this.cabBob, this.cabLean).applyQuaternion(focus.cab.quat);
      cam.position.add(this._v);
    } else if (this.mode === 'hook' && focus.hook) {
      const cam = this.camera;
      cam.position.copy(focus.hook.from);
      cam.up.set(Math.sin(focus.heading), 0, Math.cos(focus.heading));
      cam.lookAt(focus.hook.at);
    }
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 2.5);
      const s = this.shake * 0.065;
      this.camera.position.x += Math.sin(this.shake * 32) * s * 0.45;
      this.camera.position.y += Math.sin(this.shake * 43) * s * 0.45;
    }
    this.first = false;
  }

  setOrbitBehind(heading, dist = null) {
    this.yaw = wrapAngle(heading + Math.PI);
    if (dist) this.distTarget = this.dist = dist;
  }
}
