// The ground crew: a few people at the active plot. They lean on shovels, step out of the way of
// machines, act as banksman when the crane is setting a load and cheer when a house is handed over.
import * as THREE from 'three';
import { buildPerson, walkPose } from './person.js';
import { mats } from '../world/materials.js';
import { box, cyl, mesh, bake } from '../world/geo.js';
import { clamp, damp, dampAngle, lerp } from '../core/util.js';

const PUMP_S = 1.1; // the banksman's fist after a perfect fit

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
    this.raise = 0; // arms up: 0..1
    this.pumpT = 0;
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
      this.speed = this.raise = this.pumpT = this.dodgeT = 0;
    }
    this.group.visible = true;
  }

  ground(x, z) {
    return this.game.groundAt(x, z);
  }

  update(dt, crane) {
    if (!this.group.visible) return;
    const g = this.game;
    // keep clear of machines: step away from all of them at once (one at a time used to bounce a
    // worker back and forth between the truck and the excavator)
    let rx = 0, rz = 0, near = 1e9;
    for (let i = 0, n = g.vehicles.length; i <= n + 1; i++) {
      const v = i < n ? g.vehicles[i] : i === n ? g.delivery : g.delivery?.tail;
      if (!v || !v.pos || (v.root && !v.root.visible)) continue;
      const dx = this.pos.x - v.pos.x, dz = this.pos.z - v.pos.z, l = Math.hypot(dx, dz) || 0.01;
      const d = l - (v.boundR || 4) * 0.55;
      near = Math.min(near, d);
      if (d < 3.5) { const w = (3.5 - d) / 3.5; rx += (dx / l) * w; rz += (dz / l) * w; }
    }
    let tx = this.home.x, tz = this.home.z;
    if (near < 3.5) {
      const l = Math.hypot(rx, rz) || 1;
      tx = this.pos.x + (rx / l) * 4;
      tz = this.pos.z + (rz / l) * 4;
      this.state = 'dodge';
      this.dodgeT = (this.dodgeT || 0) + dt;
      // boxed in for a while: slip out to a free spot
      if (this.dodgeT > 3 && this.crew) {
        const spot = this.crew.freeSpot(this.pos.x, this.pos.z);
        if (spot) { this.pos.set(spot.x, this.ground(spot.x, spot.z), spot.z); this.home.set(spot.x, 0, spot.z); }
        this.dodgeT = 0;
      }
    } else if (this.crew?.party) this.state = 'cheer';
    else if (this.pumpT > 0) {
      tx = this.pos.x;
      tz = this.pos.z;
      this.state = 'pump';
    } else if (this.kind === 'banksman' && crane && crane.load && crane.mode === 'work') {
      // stand off the slot, facing the load
      const s = crane.load.slot;
      const vx = s.x - crane.pos.x, vz = s.z - crane.pos.z, l = Math.hypot(vx, vz) || 1;
      tx = s.x + (vz / l) * 4.5;
      tz = s.z - (vx / l) * 4.5;
      this.state = 'signal';
    } else this.state = 'idle';
    if (this.state !== 'dodge') this.dodgeT = 0;
    this.pumpT = Math.max(0, this.pumpT - dt);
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
    if (this.state === 'cheer') face = Math.atan2(this.crew.plot.def.x - this.pos.x, this.crew.plot.def.z - this.pos.z);
    else if (this.speed > 0.2 && this.state !== 'pump') face = Math.atan2(dx, dz);
    else if ((this.state === 'signal' || this.state === 'pump') && crane) face = Math.atan2(crane.hook.x - this.pos.x, crane.hook.z - this.pos.z);
    else if (this.kind !== 'banksman' && g.active && Math.hypot(g.active.pos.x - this.pos.x, g.active.pos.z - this.pos.z) < 25) face = Math.atan2(g.active.pos.x - this.pos.x, g.active.pos.z - this.pos.z);
    this.heading = dampAngle(this.heading, face, 4, dt);
    // animation
    this.phase += dt;
    this.walk += dt * this.speed * 3.2;
    const amt = clamp(this.speed / 1.6, 0, 1);
    const sw = Math.sin(this.walk) * amt * 0.6;
    walkPose(this, this.walk, amt, { keepArms: true });
    const up = this.state === 'cheer' || this.state === 'pump';
    this.raise = damp(this.raise, up && this.speed < 0.3 ? 1 : 0, 10, dt);
    let hop = 0;
    if (up) {
      const k = this.raise, beat = Math.sin(this.phase * 9);
      this.body.rotation.x = 0;
      if (this.state === 'cheer') {
        // both arms up and waving, with little jumps
        this.armL.rotation.set(0, 0, lerp(0.11, 2.6 + beat * 0.25, k));
        this.armR.rotation.set(0, 0, lerp(-0.11, -2.6 + beat * 0.25, k));
        this.elbowL.rotation.x = this.elbowR.rotation.x = -0.25;
        hop = Math.abs(Math.sin(this.phase * 6)) * 0.09 * k;
      } else {
        // one fist, bent at the elbow
        this.armL.rotation.set(0, 0, 0.11);
        this.armR.rotation.set(lerp(0, -2.3 + beat * 0.45, k), 0, -0.11);
        this.elbowR.rotation.x = lerp(-0.25, -0.9 + beat * 0.5, k);
      }
    } else if (this.state === 'signal' && this.speed < 0.3) {
      // banksman: one arm up, the other beckoning
      this.elbowR.rotation.x = -0.25;
      this.armL.rotation.set(0, 0, 2.6 + Math.sin(this.phase * 2) * 0.15);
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
    this.group.position.y += hop;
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
    this.checkT = 0;
    this.party = false; // cheering at the plot just handed over
    for (const w of this.workers) w.crew = this;
  }

  // a standing spot with no machine (or wall) nearby, out of the pit and off the spoil heaps
  clear(x, z) {
    const g = this.game;
    for (const v of [...g.vehicles, g.delivery, g.delivery?.tail]) {
      if (!v || !v.pos || (v.root && !v.root.visible)) continue;
      if (Math.hypot(x - v.pos.x, z - v.pos.z) - (v.boundR || 4) * 0.55 < 4.5) return false;
    }
    const p = this.plot;
    if (p && (p.state === 'dig' || p.state === 'pour') && p.inPit(x, z, 0.8)) return false;
    if (p?.state === 'dig' && g.world.terrain?.raisedAt?.(x, z) > 0.2) return false; // a spoil heap
    if (g.world.collide({ x, z }, 0.6)) return false;
    return true;
  }

  freeSpot(x, z) {
    const p = this.plot;
    const cx = p ? p.def.x : x, cz = p ? p.def.z : z;
    const hx = p ? p.lot.hx + 1 : 6, hz = p ? p.lot.hz + 1 : 6;
    let best = null, bd = Infinity;
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      // points around the lot edge
      const k = Math.min(hx / Math.abs(Math.cos(a) || 1e-6), hz / Math.abs(Math.sin(a) || 1e-6)) * 0.85;
      const px = cx + Math.cos(a) * k, pz = cz + Math.sin(a) * k;
      if (!this.clear(px, pz)) continue;
      if (this.workers.some((w) => w.home && Math.hypot(w.home.x - px, w.home.z - pz) < 2.5 && w.home.x !== x)) continue;
      const d = Math.hypot(px - x, pz - z);
      if (d < bd) { bd = d; best = { x: px, z: pz }; }
    }
    return best;
  }

  // The house is handed over: everybody cheers right where they are. Whoever stood inside while
  // guiding the last load comes out.
  celebrate() {
    for (const w of this.workers) {
      if (this.plot.inPit(w.pos.x, w.pos.z, 0.5) || this.game.world.collide({ x: w.pos.x, z: w.pos.z }, 0.35)) {
        const spot = this.freeSpot(w.pos.x, w.pos.z);
        if (spot) {
          w.speed = 0;
          w.pos.set(spot.x, w.ground(spot.x, spot.z), spot.z);
          w.heading = Math.atan2(this.plot.def.x - spot.x, this.plot.def.z - spot.z);
        }
      }
      w.home.copy(w.pos);
    }
  }

  // a perfect fit: the banksman pumps a fist, then goes on signalling
  onPerfectFit() {
    for (const w of this.workers) if (w.kind === 'banksman') w.pumpT = PUMP_S;
  }

  update(dt) {
    const g = this.game;
    const cue = g.handovers?.[0]; // waits until the result card opens, which pauses the game
    const party = !!cue && cue.plot === this.plot;
    if (party && !this.party) this.celebrate();
    this.party = party;
    if (!party) this.followJob(dt);
    for (const w of this.workers) w.update(dt, g.crane);
  }

  followJob(dt) {
    const p = this.game.jobs.plot;
    // the next plot is across the valley: be there, nobody walks that far
    if (p !== this.plot) for (const w of this.workers) w.group.visible = false;
    if (p !== this.plot || (p && p.state !== this.state)) {
      this.plot = p;
      this.state = p ? p.state : '';
      if (p) this.game.loose?.tidy(p);
      this.place(p);
    }
    // every so often: anyone whose spot now has a machine parked on it moves somewhere clear
    this.checkT -= dt;
    if (this.checkT <= 0 && this.plot) {
      this.checkT = 1.5;
      for (const w of this.workers) {
        if (!w.group.visible || this.clear(w.home.x, w.home.z)) continue;
        const spot = this.freeSpot(w.home.x, w.home.z);
        if (spot) w.home.set(spot.x, 0, spot.z);
      }
    }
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
    this.plot = p;
    this.workers.forEach((w, i) => {
      const [lx, lz] = list[i];
      let wp = p.toWorld(lx, lz);
      if (!this.clear(wp.x, wp.z)) wp = this.freeSpot(wp.x, wp.z) || wp;
      const c = p.toWorld(0, 0);
      w.setHome(wp.x, wp.z, Math.atan2(c.x - wp.x, c.z - wp.z));
    });
  }
}
