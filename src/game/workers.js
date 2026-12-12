// The ground crew: a few people at the active plot. They lean on shovels, step out of the way of
// machines and act as banksman when the crane is setting a load.
import * as THREE from 'three';
import { buildPerson, walkPose } from './person.js';
import { mats } from '../world/materials.js';
import { box, cyl, mesh, bake } from '../world/geo.js';
import { clamp, damp, dampAngle, angleDiff } from '../core/util.js';

class Worker {
  constructor(game, kind, opts) {
    this.game = game;
    this.kind = kind;
    this.group = new THREE.Group();
    Object.assign(this, buildPerson(this.group, opts));
    this.pos = new THREE.Vector3();
    this.home = new THREE.Vector3();
    this.heading = 0;
    this.homeHeading = 0;
    this.speed = 0;
    this.phase = Math.random() * 10;
    this.walk = 0;
    this.state = 'idle';
    if (kind === 'shovel' || kind === 'rake') {
      // tool in the right hand
      const M = mats();
      const tool = new THREE.Group();
      cyl(0.02, 0.02, 1.4, 6, M.wood, tool, 0, -0.1, 0);
      if (kind === 'shovel') box(0.24, 0.3, 0.03, M.steelWorn, tool, 0, -0.85, 0.02);
      else box(0.4, 0.05, 0.06, M.steelWorn, tool, 0, -0.8, 0.04);
      tool.position.set(0, -0.55, 0.05);
      tool.rotation.x = 0.25;
      bake(tool);
      this.armR.add(tool);
    }
    game.scene.add(this.group);
    this.group.visible = false;
  }

  setHome(x, z, heading) {
    this.home.set(x, 0, z);
    this.homeHeading = heading;
    if (!this.group.visible) {
      this.pos.set(x, this.ground(x, z), z);
      this.heading = heading;
    }
    this.group.visible = true;
  }

  ground(x, z) {
    return this.game.groundAt(x, z);
  }

  update(dt, crane) {
    if (!this.group.visible) return;
    const g = this.game;
    // keep clear of machines
    let away = null, near = 1e9;
    for (const v of g.vehicles) {
      const d = Math.hypot(v.pos.x - this.pos.x, v.pos.z - this.pos.z) - v.boundR * 0.55;
      if (d < near) { near = d; away = v; }
    }
    let tx = this.home.x, tz = this.home.z;
    if (away && near < 3.5) {
      const dx = this.pos.x - away.pos.x, dz = this.pos.z - away.pos.z, l = Math.hypot(dx, dz) || 1;
      tx = this.pos.x + (dx / l) * 4;
      tz = this.pos.z + (dz / l) * 4;
      this.state = 'dodge';
    } else if (this.kind === 'banksman' && crane && crane.load && crane.mode === 'work') {
      // stand off the slot, facing the load
      const s = crane.load.slot;
      const vx = s.x - crane.pos.x, vz = s.z - crane.pos.z, l = Math.hypot(vx, vz) || 1;
      tx = s.x + (vz / l) * 4.5;
      tz = s.z - (vx / l) * 4.5;
      this.state = 'signal';
    } else this.state = 'idle';
    const dx = tx - this.pos.x, dz = tz - this.pos.z, dist = Math.hypot(dx, dz);
    const want = dist > 0.4 ? Math.min(this.state === 'dodge' ? 3.2 : 1.6, dist * 1.5) : 0;
    this.speed = damp(this.speed, want, 6, dt);
    if (dist > 0.05) {
      this.pos.x += (dx / dist) * this.speed * dt;
      this.pos.z += (dz / dist) * this.speed * dt;
    }
    g.world.collide(this.pos, 0.35);
    this.pos.y = this.ground(this.pos.x, this.pos.z);
    let face = this.homeHeading;
    if (this.speed > 0.2) face = Math.atan2(dx, dz);
    else if (this.state === 'signal' && crane) face = Math.atan2(crane.hook.x - this.pos.x, crane.hook.z - this.pos.z);
    else if (this.kind !== 'banksman' && g.active && Math.hypot(g.active.pos.x - this.pos.x, g.active.pos.z - this.pos.z) < 25) face = Math.atan2(g.active.pos.x - this.pos.x, g.active.pos.z - this.pos.z);
    this.heading = dampAngle(this.heading, face, 4, dt);
    // animation
    this.phase += dt;
    this.walk += dt * this.speed * 3.2;
    const amt = clamp(this.speed / 1.6, 0, 1);
    const sw = Math.sin(this.walk) * amt * 0.6;
    walkPose(this, this.walk, amt, { keepArms: true });
    if (this.state === 'signal' && this.speed < 0.3) {
      // banksman: one arm up, the other beckoning
      this.armL.rotation.set(0, 0, -2.6 + Math.sin(this.phase * 2) * 0.15);
      this.armR.rotation.set(-1.2 + Math.sin(this.phase * 3) * 0.5, 0, 0);
    } else if (this.speed < 0.3 && (this.kind === 'shovel' || this.kind === 'rake')) {
      // working the ground
      const w = Math.sin(this.phase * 1.7);
      this.armR.rotation.set(-0.5 + w * 0.35, 0, 0);
      this.armL.rotation.set(-0.7 + w * 0.3, 0, -0.2);
      this.body.rotation.x = 0.15 + w * 0.08;
    } else {
      this.armL.rotation.set(-sw * 0.8, 0, 0.11);
      this.armR.rotation.set(sw * 0.8, 0, -0.11);
      this.elbowL.rotation.x = -0.25;
      this.elbowR.rotation.x = -0.25;
      this.body.rotation.x = 0;
    }
    this.head.rotation.y = Math.sin(this.phase * 0.4) * 0.4;
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.heading;
  }
}

export class Crew {
  constructor(game) {
    this.game = game;
    const M = mats();
    const yellow = new THREE.MeshStandardMaterial({ color: 0xd8f028, roughness: 0.6 });
    const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.35 });
    this.workers = [
      new Worker(game, 'shovel', {}),
      new Worker(game, 'rake', { vest: yellow }),
      new Worker(game, 'banksman', { vest: yellow, hat: white }),
    ];
    this.plot = null;
    this.state = '';
  }

  update(dt) {
    const g = this.game;
    const p = g.jobs.plot;
    if (p !== this.plot || (p && p.state !== this.state)) {
      this.plot = p;
      this.state = p ? p.state : '';
      this.place(p);
    }
    for (const w of this.workers) w.update(dt, g.crane);
  }

  place(p) {
    if (!p || p.state === 'done' || p.state === 'locked') {
      for (const w of this.workers) w.group.visible = false;
      return;
    }
    const W = p.design.W, D = p.design.D;
    // spots in plot coordinates (+z = front), around the building, away from the road side
    const spots = {
      dig: [[W / 2 + 1.6, -D / 2 - 1.2], [-W / 2 - 1.4, -D / 2 + 1], [W / 2 + 2.5, D / 2 + 2]],
      pour: [[W / 2 + 1.2, 0], [-W / 2 - 1.2, -D / 4], [W / 2 + 2.5, D / 2 + 2.5]],
      other: [[W / 2 + 2.2, -D / 2 - 1.5], [-W / 2 - 1.0, -D / 2 - 1.6], [W / 2 + 1.8, D / 2 + 1.8]],
    };
    const list = spots[p.state] || spots.other;
    this.workers.forEach((w, i) => {
      const [lx, lz] = list[i];
      const wp = p.toWorld(lx, lz);
      const c = p.toWorld(0, 0);
      w.setHome(wp.x, wp.z, Math.atan2(c.x - wp.x, c.z - wp.z));
    });
  }
}
