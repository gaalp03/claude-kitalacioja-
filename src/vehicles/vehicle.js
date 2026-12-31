// Base class for every machine: driving physics on the height field, suspension,
// collisions, engine state and the camera hooks.
import * as THREE from 'three';
import { clamp, damp, approach, wrapAngle } from '../core/util.js';

import { dustColor } from '../game/dirt.js';
import { MAT } from '../world/terrain.js';
import { TIP_BANK, ZONES } from '../world/layout.js';

const G = 9.81;
const BANK_BRAKE = 18; // m/s²: how hard the ground in front of the Spoil Yard's bank slows a wheel that comes too fast
const BANK_NEAR = 20; // m around the pit: farther away nothing has to be slowed yet
const BANK_SLIDE = 0.5; // sine of the angle to the bank below which wheels slide along it instead of stopping
const _v = new THREE.Vector3();
const _p = { x: 0, z: 0 };

export class Vehicle {
  constructor(game, opts) {
    this.game = game;
    this.mud = { value: 0 };
    this.type = opts.type;
    this.name = opts.name;
    this.root = new THREE.Group();
    this.root.rotation.order = 'YXZ';
    this.body = new THREE.Group(); // sprung mass (gets suspension pitch/roll)
    this.root.add(this.body);
    game.scene.add(this.root);
    this.pos = new THREE.Vector3();
    this.heading = 0;
    this.pitch = 0;
    this.roll = 0;
    this.y = 0;
    this.vy = 0;
    this.vPitch = 0;
    this.vRoll = 0;
    this.speed = 0;
    this.accel = 0;
    this.steer = 0;
    this.yawRate = 0;
    this.engineOn = false;
    this.rpm = 0;
    this.engineLoad = 0;
    this._exv = new THREE.Vector3();
    this._smokeColor = new Float32Array(3);
    this.gear = 1;
    this.handbrake = true;
    this.occupied = false;
    this.colliders = opts.colliders || [{ x: 0, z: 0, r: 1.5 }];
    // half width, rear and front end, a little inside the bodywork: what the chase camera keeps in sight
    this.extent = { x: 0, z0: 0, z1: 0 };
    for (const c of this.colliders) {
      this.extent.x = Math.max(this.extent.x, Math.abs(c.x) + c.r * 0.8);
      this.extent.z0 = Math.min(this.extent.z0, c.z - c.r * 0.8);
      this.extent.z1 = Math.max(this.extent.z1, c.z + c.r * 0.8);
    }
    // the full ground plan, corners included: what traffic keeps clear of (see outline())
    this.plan = { x: 0, z0: 0, z1: 0 };
    for (const c of this.colliders) {
      this.plan.x = Math.max(this.plan.x, Math.abs(c.x) + c.r);
      this.plan.z0 = Math.min(this.plan.z0, c.z - c.r);
      this.plan.z1 = Math.max(this.plan.z1, c.z + c.r);
    }
    this._outline = [];
    this.contacts = opts.contacts || [{ x: 1, z: 2 }, { x: -1, z: 2 }, { x: 1, z: -2 }, { x: -1, z: -2 }];
    this.drive = Object.assign({ maxSpeed: 12, reverseSpeed: 4, accel: 2.6, brake: 7, wheelbase: 4, maxSteer: 0.6, steerRate: 1.8, climb: 0.7, mass: 14 }, opts.drive || {});
    this.seat = opts.seat || new THREE.Vector3(0.4, 2.4, 1.5); // local, for the cab camera
    this.door = opts.door || new THREE.Vector3(1.4, 0, 1.4); // local, where the player gets in/out
    this.camHeight = opts.camHeight || 2.4;
    this.camDist = opts.camDist || 11;
    this.idleTimer = 0;
    this.horn = 0;
    this.beacon = false;
    this.bumpCooldown = 0;
    this.distance = 0;
    this.lastSurface = 'grass';
    this._out = { nx: 0, nz: 0 };
    this.wheels = []; // {obj, r, steer, x, z, side}
    this.boundR = opts.boundR || 5;
  }

  // ---------- coordinate helpers ----------
  toWorld(lx, lz, out = _p) {
    const c = Math.cos(this.heading), s = Math.sin(this.heading);
    out.x = this.pos.x + lx * c + lz * s;
    out.z = this.pos.z - lx * s + lz * c;
    return out;
  }
  toLocal(wx, wz, out = _p) {
    const c = Math.cos(this.heading), s = Math.sin(this.heading);
    const dx = wx - this.pos.x, dz = wz - this.pos.z;
    out.x = dx * c - dz * s;
    out.z = dx * s + dz * c;
    return out;
  }
  forward() {
    return { x: Math.sin(this.heading), z: Math.cos(this.heading) };
  }

  // The ground this machine covers right now, as boxes in world coordinates (pooled).
  outline() {
    this.outlineBox(0, 0, this.plan.x, this.plan.z0, this.plan.z1);
    return this._outline;
  }
  // Box `i`: `hx` to both sides of local `x`, from `z0` to `z1`, all turned by `turn` about a pivot
  // `pz` ahead of the centre.
  outlineBox(i, x, hx, z0, z1, turn = 0, pz = 0) {
    const o = this._outline[i] || (this._outline[i] = { x: 0, z: 0, s: 0, c: 1, hx: 0, hz: 0 });
    const s = Math.sin(this.heading + turn), c = Math.cos(this.heading + turn), z = (z0 + z1) / 2;
    o.x = this.pos.x + pz * Math.sin(this.heading) + x * c + z * s;
    o.z = this.pos.z + pz * Math.cos(this.heading) - x * s + z * c;
    o.s = s;
    o.c = c;
    o.hx = hx;
    o.hz = (z1 - z0) / 2;
  }

  place(x, z, heading) {
    this.placement = (this.placement || 0) + 1;
    this.pos.set(x, 0, z);
    this.heading = heading;
    this.speed = 0;
    this._settle(1, true);
    this.applyTransform();
  }

  // ---------- terrain following ----------
  _settle(dt, snap = false) {
    const T = this.game.world.terrain;
    let sx = 0, sz = 0, sh = 0, n = this.contacts.length;
    const hs = this._hs || (this._hs = new Float32Array(n));
    for (let i = 0; i < n; i++) {
      const c = this.contacts[i];
      const w = this.toWorld(c.x, c.z);
      let h = T.heightAt(w.x, w.z);
      if (this.extraGround) h = Math.max(h, this.extraGround(w.x, w.z, h));
      hs[i] = h;
      sx += c.x;
      sz += c.z;
      sh += h;
    }
    const mx = sx / n, mz = sz / n, mh = sh / n;
    let cxx = 0, czz = 0, cxh = 0, czh = 0;
    for (let i = 0; i < n; i++) {
      const c = this.contacts[i];
      const dx = c.x - mx, dz = c.z - mz, dh = hs[i] - mh;
      cxx += dx * dx;
      czz += dz * dz;
      cxh += dx * dh;
      czh += dz * dh;
    }
    const bx = cxx > 1e-6 ? cxh / cxx : 0, bz = czz > 1e-6 ? czh / czz : 0;
    let base = mh - bx * mx - bz * mz;
    // don't let a contact sink into a bump: lift the plane toward the highest contact
    let lift = 0;
    for (let i = 0; i < n; i++) {
      const c = this.contacts[i];
      const ph = base + bx * c.x + bz * c.z;
      lift = Math.max(lift, hs[i] - ph);
    }
    base += lift * 0.75;
    const targetPitch = Math.atan(bz) + clamp(this.accel * 0.006, -0.03, 0.03);
    const targetRoll = Math.atan(bx) + clamp(-this.yawRate * this.speed * 0.004, -0.04, 0.04);
    if (snap) {
      this.y = base;
      this.pitch = targetPitch;
      this.roll = targetRoll;
      this.vy = this.vPitch = this.vRoll = 0;
    } else {
      const k = this.springK || 140, c = this.springC || 17;
      this.vy += ((base - this.y) * k - this.vy * c) * dt;
      this.y += this.vy * dt;
      if (this.y < base - 0.08) { this.y = base - 0.08; this.vy = Math.max(0, this.vy); }
      if (this.y > base + 0.6) { this.y = base + 0.6; }
      const kp = (this.springK || 140) * 0.8, cp = (this.springC || 17) * 0.9;
      this.vPitch += ((targetPitch - this.pitch) * kp - this.vPitch * cp) * dt;
      this.pitch += this.vPitch * dt;
      this.vRoll += ((targetRoll - this.roll) * kp - this.vRoll * cp) * dt;
      this.roll += this.vRoll * dt;
    }
    this.groundSlope = bz; // forward slope (rise per metre)
    this.groundY = base;
    this._contactHeights = hs;
  }

  applyTransform() {
    this.root.position.set(this.pos.x, this.y, this.pos.z);
    this.root.rotation.set(-this.pitch, this.heading, this.roll, 'YXZ');
    this.pos.y = this.y;
  }

  surfaceAt() {
    const T = this.game.world.terrain;
    const m = T.matAt(this.pos.x, this.pos.z);
    return m === 3 ? 'road' : m === 2 ? 'gravel' : m === 1 ? 'dirt' : m === 4 ? 'sand' : 'grass';
  }

  // ---------- driving ----------
  get reversing() { return this.speed < -0.15 && this.type !== 'excavator'; }

  driveWheeled(dt, throttle, steerIn, brakeIn) {
    const d = this.drive;
    const surf = this.surfaceAt();
    this.lastSurface = surf;
    const roll = surf === 'road' ? 0.012 : surf === 'gravel' ? 0.03 : surf === 'dirt' || surf === 'sand' ? 0.06 : 0.045;
    const prevSpeed = this.speed;
    let a = 0;
    const moving = Math.abs(this.speed) > 0.3;
    const counterBraking = moving && throttle * Math.sign(this.speed) < -0.02;
    if (throttle > 0.02) {
      if (counterBraking) a = d.brake * throttle;
      else a = d.accel * throttle * clamp(1.15 - this.speed / d.maxSpeed, 0, 1);
    } else if (throttle < -0.02) {
      if (counterBraking) a = -d.brake * -throttle;
      else a = -d.accel * 0.8 * -throttle * clamp(1.1 + this.speed / d.reverseSpeed, 0, 1);
    }
    // crawler gear: plenty of pull at walking pace, so heaps, ramps and pit edges can be climbed
    if (Math.abs(throttle) > 0.02 && Math.abs(this.speed) < 3) {
      const uphill = Math.max(0, (this.groundSlope || 0) * Math.sign(throttle));
      a += throttle * Math.min(3.4, 1.0 + uphill * 5) * (1 - Math.abs(this.speed) / 3);
    }
    if (brakeIn) a = -Math.sign(this.speed) * d.brake * 1.3;
    // slope: gravity along the heading
    const slopeA = -G * Math.sin(Math.atan(this.groundSlope || 0)) * 0.55;
    if (Math.abs(throttle) > 0.02 || moving) a += slopeA;
    this.speed += a * dt;
    // rolling resistance and drag
    this.speed -= this.speed * (roll + Math.abs(this.speed) * 0.002) * dt * 3;
    if (Math.abs(throttle) < 0.02 && !brakeIn) this.speed = approach(this.speed, 0, (0.6 + roll * 8) * dt);
    if (Math.abs(throttle) < 0.02 && Math.abs(this.speed) < 0.35) this.speed = 0;
    if (brakeIn && Math.abs(this.speed) < 0.4) this.speed = 0;
    this.speed = clamp(this.speed, -d.reverseSpeed, d.maxSpeed);
    // too steep to climb
    const climb = (this.groundSlope || 0) * Math.sign(this.speed);
    if (climb > d.climb) this.speed *= Math.max(0, 1 - (climb - d.climb) * 12 * dt);
    this._slowAtBank(dt);
    this.accel = (this.speed - prevSpeed) / Math.max(dt, 1e-4);
    // steering (less lock at speed)
    const lock = d.maxSteer * (1 - clamp(Math.abs(this.speed) / d.maxSpeed, 0, 1) * 0.55);
    this.steer = approach(this.steer, -steerIn * lock, d.steerRate * dt);
    this.yawRate = (this.speed * Math.tan(this.steer)) / d.wheelbase;
    this._integrate(dt);
    this._keepOffBank(dt);
    // engine
    const gears = d.gears || [0, 2.8, 5.2, 8, 11.5, 15, 19];
    const sp = Math.abs(this.speed);
    let g = 1;
    while (g < gears.length - 1 && sp > gears[g]) g++;
    if (this.brakeLens) {
      // Ignore the automatic parking hold on unattended machines.
      this.brakeLens.emissiveIntensity = this.occupied && (brakeIn || counterBraking) ? 24 : 0.6;
      this.reverseLens.emissiveIntensity = this.engineOn && this.reversing ? 4 : 0;
    }
    this.gear = this.speed < -0.1 ? -1 : g;
    const lo = gears[g - 1], hi = gears[g];
    const frac = clamp((sp - lo) / (hi - lo), 0, 1);
    const targetRpm = Math.max(750 + Math.abs(throttle) * 500 * (sp < 0.5 ? 1 : 0.3), 900 + frac * 1250);
    this.rpm = damp(this.rpm || 750, this.engineOn ? targetRpm : 0, 6, dt);
    this.engineLoad = damp(this.engineLoad, clamp(Math.abs(throttle) * (0.55 + Math.max(0, climb) * 2) + (a > 0 ? 0.2 : 0), 0, 1), 5, dt);
  }

  driveTracked(dt, fwd, turn, maxSpeed, turnRate) {
    const target = fwd * maxSpeed;
    const prev = this.speed;
    const climb = (this.groundSlope || 0) * Math.sign(target || this.speed);
    let lim = target;
    if (climb > (this.drive.climb || 0.7)) lim *= 0.2;
    this.speed = approach(this.speed, lim, (Math.abs(lim) > Math.abs(this.speed) ? 1.6 : 3.5) * dt);
    this.accel = (this.speed - prev) / Math.max(dt, 1e-4);
    this.yawRate = approach(this.yawRate, -turn * turnRate * (fwd < -0.1 ? -1 : 1), 2.2 * dt);
    this.trackL = (this.speed - this.yawRate * 1.15);
    this.trackR = (this.speed + this.yawRate * 1.15);
    this.lastSurface = this.surfaceAt();
    this._integrate(dt);
    const effort = Math.max(Math.abs(fwd), Math.abs(turn));
    this.rpm = damp(this.rpm || 750, this.engineOn ? 900 + effort * 900 + (this.hydraulicDemand || 0) * 700 : 0, 5, dt);
    this.engineLoad = damp(this.engineLoad, clamp(effort * 0.6 + (this.hydraulicDemand || 0) * 0.6, 0, 1), 5, dt);
  }

  // Where every wheel is from the rim of the Spoil Yard's pit: metres and the direction away from it, three
  // numbers per wheel. Null far away, and with a wheel past the rim: the bank only holds from outside, so
  // whatever an older save left in the pit drives out.
  _bankWheels() {
    const { x, z, pit } = ZONES.spoil, hx = pit.w / 2, hz = pit.d / 2;
    if (Math.abs(this.pos.x - x) > hx + BANK_NEAR || Math.abs(this.pos.z - z) > hz + BANK_NEAR) return null;
    const out = this._bank || (this._bank = new Float64Array(this.contacts.length * 3));
    for (let i = 0; i < this.contacts.length; i++) {
      const w = this.toWorld(this.contacts[i].x, this.contacts[i].z), dx = w.x - x, dz = w.z - z;
      const ox = Math.max(0, Math.abs(dx) - hx), oz = Math.max(0, Math.abs(dz) - hz), d = Math.sqrt(ox * ox + oz * oz);
      if (d === 0) return null;
      out[i * 3] = d;
      out[i * 3 + 1] = Math.sign(dx) * ox / d;
      out[i * 3 + 2] = Math.sign(dz) * oz / d;
    }
    return out;
  }

  // Wheels rolling at the bank come to rest against it, softly from any speed, and that is no bump.
  _slowAtBank(dt) {
    const bank = this.speed ? this._bankWheels() : null;
    if (!bank) return;
    const dir = Math.sign(this.speed), sx = Math.sin(this.heading) * dir, sz = Math.cos(this.heading) * dir;
    let most = Math.abs(this.speed);
    for (let i = 0; i < bank.length; i += 3) {
      const into = -(sx * bank[i + 1] + sz * bank[i + 2]), room = Math.max(0, bank[i] - TIP_BANK.hold);
      if (into <= 0) continue;
      // at a flat angle they may touch it on the move, and only lose what goes into the bank
      const glance = Math.max(0, 1 - into / BANK_SLIDE);
      most = Math.min(most, (Math.min(Math.sqrt(2 * BANK_BRAKE * room), room / dt) + 1.5 * glance) / into);
      if (glance && room < 0.02) most *= 1 - into * into;
    }
    this.speed = dir * most;
  }

  // ...and what still slides or swings into it is moved out sideways, never faster than the machine drives.
  _keepOffBank(dt) {
    const bank = this.speed ? this._bankWheels() : null;
    if (!bank) return;
    let deep = 0, at = 0;
    for (let i = 0; i < bank.length; i += 3) if (TIP_BANK.hold - bank[i] > deep) { deep = TIP_BANK.hold - bank[i]; at = i; }
    const push = Math.min(deep, Math.abs(this.speed) * dt);
    this.pos.x += bank[at + 1] * push;
    this.pos.z += bank[at + 2] * push;
  }

  _integrate(dt) {
    const prevX = this.pos.x, prevZ = this.pos.z, prevH = this.heading;
    this.heading = wrapAngle(this.heading + this.yawRate * dt);
    const f = this.forward();
    this.pos.x += f.x * this.speed * dt;
    this.pos.z += f.z * this.speed * dt;
    this.distance += this.speed * dt;
    // collisions: world and other machines
    const hit = this.resolveCollisions();
    if (hit) {
      const impact = Math.abs(this.speed);
      if (impact > 2.2 && this.bumpCooldown <= 0) {
        if (this.game.active === this) this.game.haptics?.play('collision', impact);
        this.game.audio?.play('bump', { pos: this.pos, volume: clamp(impact / 8, 0.3, 1) });
        this.game.rig.shake = Math.min(1, impact / 6);
        this.bumpCooldown = 0.6;
        this.game.jobs?.haul?.onBump(this);
      }
      // keep part of the motion along the obstacle, kill the rest
      const mx = this.pos.x - prevX, mz = this.pos.z - prevZ;
      const moved = mx * f.x + mz * f.z;
      if (Math.abs(this.speed) * dt > 1e-5) {
        const ratio = clamp(moved / (this.speed * dt), -0.5, 1);
        this.speed *= Math.max(0, ratio) * 0.6;
      }
      if (Math.abs(this.yawRate) > 0.01 && Math.abs(moved) < 1e-4) this.heading = prevH + (this.heading - prevH) * 0.5;
    }
    if (this.bumpCooldown > 0) this.bumpCooldown -= dt;
  }

  resolveCollisions() {
    let hit = false;
    const W = this.game.world;
    for (let iter = 0; iter < 2; iter++) {
      for (const c of this.colliders) {
        const w = this.toWorld(c.x, c.z);
        _v.set(w.x, 0, w.z);
        const before = _v.x, beforeZ = _v.z;
        let h = W.collide(_v, c.r, this._out);
        h = this.game.collideWithVehicles(_v, c.r, this) || h;
        if (h) {
          this.pos.x += _v.x - before;
          this.pos.z += _v.z - beforeZ;
          hit = true;
        }
      }
    }
    return hit;
  }

  // Push a foreign circle (player, other machine part) out of this machine.
  collideCircle(pos, r) {
    const dx0 = pos.x - this.pos.x, dz0 = pos.z - this.pos.z;
    if (dx0 * dx0 + dz0 * dz0 > (this.boundR + r) * (this.boundR + r)) return false;
    let hit = false;
    for (const c of this.colliders) {
      const w = this.toWorld(c.x, c.z);
      const dx = pos.x - w.x, dz = pos.z - w.z;
      const rr = r + c.r;
      const d2 = dx * dx + dz * dz;
      if (d2 < rr * rr) {
        const d = Math.sqrt(d2) || 1e-4;
        pos.x += (dx / d) * (rr - d);
        pos.z += (dz / d) * (rr - d);
        hit = true;
      }
    }
    return hit;
  }

  // ---------- wheels ----------
  updateWheels(dt) {
    const T = this.game.world.terrain;
    for (const w of this.wheels) {
      w.spin = (w.spin || 0) + (this.speed * dt) / w.r * (w.side || 1);
      w.obj.rotation.x = w.spin;
      if (w.steer) w.pivot.rotation.y = this.steer * w.steer;
      // suspension travel: wheel follows the ground under it
      const p = this.toWorld(w.x, w.z);
      const gh = T.heightAt(p.x, p.z);
      // height of the body plane at that wheel
      const plane = this.y + Math.tan(this.pitch) * w.z + Math.tan(this.roll) * w.x;
      const off = clamp(gh - plane, -0.16, 0.16);
      w.pivot.position.y = w.y + damp(w.pivot.position.y - w.y, off, 18, dt);
    }
  }

  // ---------- engine / audio state ----------
  startEngine() {
    if (this.engineOn) return;
    this.engineOn = true;
    this.rpm = 400;
    this.game.audio?.play('engineStart', { pos: this.pos, volume: 0.9 });
  }
  stopEngine() {
    this.engineOn = false;
  }

  enter() {
    this.occupied = true;
    this.handbrake = false;
    this.startEngine();
    this.idleTimer = 0;
  }
  exit() {
    this.occupied = false;
    this.handbrake = true;
    if (Math.abs(this.speed) < 3) this.speed = 0;
    this.idleTimer = 0;
  }

  // world position of the door (where the player appears)
  doorWorld() {
    const w = this.toWorld(this.door.x, this.door.z);
    return { x: w.x, z: w.z };
  }

  // what the driver sits in: its outside parts are left out of the cab view (see showOutside)
  get cabShell() { return this.body; }

  cabWorld() {
    this.root.updateMatrixWorld(true);
    const pos = this.seatObject ? this.seatObject.getWorldPosition(new THREE.Vector3()) : this.root.localToWorld(this.seat.clone());
    const quat = this.seatObject ? this.seatObject.getWorldQuaternion(new THREE.Quaternion()) : this.root.getWorldQuaternion(new THREE.Quaternion());
    return { pos, quat };
  }

  focus() {
    return {
      pos: this.pos,
      heading: this.heading,
      speed: this.speed,
      height: this.camHeight,
      body: this,
      follow: true,
      cab: this.cabWorld(),
      accel: this.accel || 0,
      vy: this.vy || 0,
    };
  }

  // exhaust smoke and dust, called from baseUpdate
  effects(dt) {
    const dirt = this.game.dirt;
    if (!dirt) return;
    if (this.engineOn && this.exhaust) {
      this._smokeT = (this._smokeT || 0) - dt;
      const load = Math.min(1, this.engineLoad + (this.pour || 0) * 0.45);
      if (this._smokeT <= 0) {
        this._smokeT = 0.32 - load * 0.22 + Math.random() * 0.1;
        const p = this.exhaustWorld();
        const g = 0.32 - load * 0.12;
        this._smokeColor.fill(g);
        dirt.puff(p.x, p.y, p.z, 1, 0.31 + load * 0.42, this._smokeColor, 0.16 + load * 0.22, 1.1 + load * 0.6);
      }
    }
    const sp = Math.abs(this.speed);
    if (sp < 0.35) return;
    this._dustT = (this._dustT || 0) - dt * sp;
    if (this._dustT > 0) return;
    this._dustT = this.game.settings.quality === 'low' ? 1.25 : 0.68;
    const terrain = this.game.world.terrain;
    let rear = this.contacts[0].z;
    for (let i = 1; i < this.contacts.length; i++) {
      const z = this.contacts[i].z;
      if ((z - rear) * this.speed < 0) rear = z;
    }
    for (let i = 0; i < this.contacts.length; i++) {
      const c = this.contacts[i];
      if (c.z !== rear) continue;
      const w = this.toWorld(c.x, c.z);
      const mat = terrain.matAt(w.x, w.z);
      if (mat !== MAT.DIRT && mat !== MAT.GRAVEL && mat !== MAT.SAND) continue;
      dirt.puff(w.x, terrain.heightAt(w.x, w.z) + 0.08, w.z, 1, 0.62 + Math.min(sp, 10) * 0.08,
        dustColor(mat), 0.17 + Math.min(sp, 10) * 0.012, 0.28);
    }
  }

  exhaustWorld() {
    const o = this.exhaust;
    const v = this._exv;
    v.copy(o.pos);
    (o.parent || this.root).updateWorldMatrix(true, false);
    return v.applyMatrix4((o.parent || this.root).matrixWorld);
  }

  baseUpdate(dt) {
    this.effects(dt);
    if (this.lenses) this.lenses.emissiveIntensity = this.engineOn ? 2.4 : 0;
    if (this.rotors) {
      for (const rotor of this.rotors) {
        if (this.engineOn) rotor.rotation.y += dt * 8;
        const sweep = Math.cos(rotor.rotation.y + rotor.position.x);
        rotor.material.emissiveIntensity = this.engineOn ? 0.65 + 3 * sweep ** 8 : 0;
      }
    }
    const travel = Math.max(Math.abs(this.speed), Math.abs(this.trackL || 0), Math.abs(this.trackR || 0));
    this.mud.value = Math.min(1, this.mud.value + travel * dt / 120);
    if (!this.occupied) {
      // parked machines idle for a bit, then shut down
      if (this.engineOn) {
        this.idleTimer += dt;
        if (this.idleTimer > 25) this.stopEngine();
      }
      this.rpm = damp(this.rpm, this.engineOn ? 750 : 0, 3, dt);
      this.engineLoad = damp(this.engineLoad, 0, 3, dt);
    }
  }

  // HUD info override
  hud() {
    return { speed: Math.abs(this.speed) * 3.6, gear: this.gear, rpm: this.rpm };
  }

  serialize() {
    return { x: +this.pos.x.toFixed(2), z: +this.pos.z.toFixed(2), h: +this.heading.toFixed(3) };
  }
  restore(s) {
    if (!s) return;
    this.place(s.x, s.z, s.h);
  }
}
