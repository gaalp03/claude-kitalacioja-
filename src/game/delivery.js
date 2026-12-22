// The supplier's flatbed: drives in along Valley Road with the prefab elements, drops them at the
// plot and drives off again. Purely scripted (it doesn't collide with anything).
import * as THREE from 'three';
import { Vehicle } from '../vehicles/vehicle.js';
import { buildTruckBase, truckContacts } from '../vehicles/truck.js';
import { mats } from '../world/materials.js';
import { box, bake } from '../world/geo.js';
import { clamp, angleDiff } from '../core/util.js';

const UNLOAD_TIME = 1.2;
const DRIVE_SHARE = 0.9;

export class DeliveryTruck extends Vehicle {
  constructor(game) {
    super(game, { type: 'delivery', name: 'Delivery', colliders: [], contacts: truckContacts(), boundR: 0 });
    const M = mats();
    buildTruckBase(this, M.paintGreen, { brand: 'VALLEY PREFAB', brandColor: '#ffffff', rimMat: M.rim });
    // flatbed with stakes and a stack of panels under a tarp
    const b = this.body;
    box(2.45, 0.16, 6.4, M.wood, b, 0, 1.42, -1.0);
    for (const s of [1, -1]) for (let z = -4; z <= 2; z += 1.5) box(0.08, 0.9, 0.08, M.steelDark, b, s * 1.18, 1.95, z);
    this.cargo = box(2.2, 1.4, 5.6, new THREE.MeshStandardMaterial({ color: 0x3b6e8f, roughness: 0.8 }), b, 0, 2.2, -1.1);
    this.cargo.userData.keep = true;
    bake(b);
    this.springK = 120;
    this.springC = 14;
    this.root.visible = false;
    this.state = 'idle';
    this.path = [];
    this.target = 0;
  }

  dispatch(plot, onArrive) {
    const roadZ = 1.9; // eastbound lane
    const stopX = plot.def.access.x;
    const side = plot.def.access.z < 0 ? -1 : 1; // which side of the road the plot is on
    this.plot = plot;
    this.onArrive = onArrive;
    // plots off the avenue (Birch Lane) get a turn
    if (Math.abs(plot.def.access.z) > 6) {
      this.path = [{ x: -104, z: roadZ }, { x: -54, z: roadZ }, { x: -51.6, z: -6 }, { x: -51.6, z: plot.def.access.z }, { x: -51.6, z: plot.def.access.z - 10 }, { x: -51.6, z: -86 }];
      this.stopIndex = 3;
    } else {
      this.path = [{ x: -104, z: roadZ }, { x: stopX - 6, z: roadZ }, { x: stopX + 2, z: roadZ }, { x: 112, z: roadZ }];
      this.stopIndex = 2;
    }
    this.routeLength = 0;
    this.deliveredProgress = 0;
    for (let i = 1; i <= this.stopIndex; i++) {
      const a = this.path[i - 1], b = this.path[i];
      b.offset = this.routeLength;
      b.length = Math.hypot(b.x - a.x, b.z - a.z);
      this.routeLength += b.length;
    }
    this.place(this.path[0].x, this.path[0].z, Math.PI / 2);
    this.root.visible = true;
    this.cargo.visible = true;
    this.engineOn = true;
    this.rpm = 900;
    this.target = 1;
    this.state = 'driving';
    this.waitT = 0;
    this.side = side;
  }

  progress() {
    if (this.state === 'driving') return this.deliveredProgress;
    if (this.state === 'unloading' && this.cargo.visible) {
      // The HUD rounds to whole percentages. Keep 100% for onArrive.
      return Math.min(0.99, DRIVE_SHARE + (1 - DRIVE_SHARE) * this.waitT / UNLOAD_TIME);
    }
    return 1;
  }

  update(dt) {
    if (this.state === 'idle') return;
    this.baseUpdate(dt);
    this.occupied = true;
    let thr = 0, steer = 0;
    if (this.state === 'driving' || this.state === 'leaving') {
      const tg = this.path[this.target];
      const dx = tg.x - this.pos.x, dz = tg.z - this.pos.z;
      const dist = Math.hypot(dx, dz);
      const want = Math.atan2(dx, dz);
      const err = angleDiff(this.heading, want);
      steer = clamp(-err * 2.2, -1, 1);
      const stopping = this.state === 'driving' && this.target === this.stopIndex;
      const vmax = stopping ? clamp(dist * 0.7, 0, 13) : Math.abs(err) > 0.4 ? 5 : 13;
      thr = this.speed < vmax ? 0.8 : this.speed > vmax + 1 ? -0.6 : 0;
      if (dist < (stopping ? 1.2 : 4)) {
        if (stopping) {
          this.state = 'unloading';
          this.speed = 0;
          this.waitT = 0;
        } else this.target++;
        if (this.target >= this.path.length) {
          this.state = 'idle';
          this.root.visible = false;
          this.engineOn = false;
          return;
        }
      }
    } else if (this.state === 'unloading') {
      this.waitT += dt;
      thr = 0;
      if (this.waitT > UNLOAD_TIME && this.cargo.visible) {
        this.cargo.visible = false;
        this.game.audio?.play('panelDown', { pos: this.pos, volume: 0.8 });
        this.onArrive && this.onArrive();
      }
      if (this.waitT > 3) {
        this.state = 'leaving';
        this.target = this.stopIndex + 1;
      }
    }
    this.driveWheeled(dt, thr, steer, this.state === 'unloading');
    if (this.state === 'driving') {
      const a = this.path[this.target - 1], b = this.path[this.target];
      const projection = ((this.pos.x - a.x) * (b.x - a.x) + (this.pos.z - a.z) * (b.z - a.z)) / b.length;
      const distance = b.offset + clamp(projection, 0, b.length);
      this.deliveredProgress = Math.max(this.deliveredProgress, DRIVE_SHARE * distance / this.routeLength);
    }
    this._settle(dt);
    this.applyTransform();
    this.updateWheels(dt);
  }

  // it never blocks anyone
  collideCircle() {
    return false;
  }
  resolveCollisions() {
    return false;
  }
}
