// The supplier's flatbed: drives in along Valley Road with the prefab elements, drops them at the
// plot and drives off again. Scripted: nothing pushes it around, but it gives way to machines and
// to the player on foot. When the crane is quick, the next load follows on a second flatbed (`tail` below).
import * as THREE from 'three';
import { RoadUser, NEARLY } from './road.js';
import { buildTruckBase, truckContacts } from '../vehicles/truck.js';
import { mats } from '../world/materials.js';
import { box, bake } from '../world/geo.js';
import { clamp, angleDiff, smoothstep } from '../core/util.js';
import { t } from '../core/i18n.js';

const UNIT = new THREE.Vector3(1, 1, 1);
const UNLOAD_TIME = 1.2;
const DRIVE_SHARE = 0.9;
const STRAPS_OFF = 0.24; // s of it for the straps: they can come off before there is room on the ground
// How long a trip takes from the gate until the load is on the ground: s, s per metre, s for a bend.
const TRIP = 5.4, TRIP_M = 0.112, TRIP_BEND = 2;

// Giving way: the bodywork plus some air to both sides, seen from the centre.
const HALF_W = 1.45, FRONT = 4.3, REAR = -4.2;
const PATIENCE = 10; // s before it clears the road itself
export const ASIDE = 7.5; // m from the road edge to the middle of a machine moved aside: a crane's boom or a mixer's chute stays clear
const STOP_GAP = 0.8; // m from the waiting point where an early delivery stops
const SHORT = 18; // m before the plot's driveway where an early load waits for the crane
const LOOK = 9; // m ahead on its lane that it steers for on the way there

const MOTION = ['heading', 'speed', 'steer', 'y', 'pitch', 'roll', 'vy', 'vPitch', 'vRoll',
  'target', 'waitT', 'deliveredProgress'];

export class DeliveryTruck extends RoadUser {
  constructor(game) {
    super(game, { type: 'delivery', name: 'Delivery', colliders: [], contacts: truckContacts(), boundR: 0, plan: { x: HALF_W, z0: REAR, z1: FRONT } }); // nothing stops it, but it knocks cones over
    const M = mats();
    buildTruckBase(this, M.paintGreen, { brand: 'VALLEY PREFAB', brandColor: '#ffffff', rimMat: M.rim });
    // Flatbed with fixed stakes and two retractable tie-downs.
    const b = this.body;
    box(2.45, 0.16, 6.4, M.wood, b, 0, 1.42, -1.0);
    for (const s of [1, -1]) for (let z = -4; z <= 2; z += 1.5) box(0.08, 0.9, 0.08, M.steelDark, b, s * 1.18, 1.95, z);
    bake(b);
    this.cargo = new THREE.Group();
    this.cargo.position.set(0, 1.5, -1.1);
    b.add(this.cargo);
    this.straps = [];
    for (const z of [-1.45, 1.45]) for (const side of [-1, 1]) {
      const reel = new THREE.Group();
      reel.position.set(side * 1.1, 0, z);
      this.cargo.add(reel);
      box(0.035, 1, 0.13, M.paintOrange, reel, 0, 0.5);
      box(0.075, 0.13, 0.18, M.steelDark, reel, side * 0.02, 0.42);
      const top = box(1.1, 0.025, 0.13, M.paintOrange, reel, 0, 1);
      this.straps.push({ reel, top, side });
    }
    this.springK = 120;
    this.springC = 14;
    this.root.visible = false;
    this.state = 'idle';
    this.path = [];
    this.target = 0;
    this.early = false; // the crane still needs the last parts: hold short of the plot
    this.called = false; // the last one is on its way up: come to the driveway, but do not unload yet
    this.tail = null; // the flatbed that drives off empty while this one brings the next load
    this.holdAt = 0; // m along the route
    this.clearRoad();
  }

  // Pack the actual pickup meshes. Walls travel upright, slabs and roof halves
  // lie one above another. Only their transport transforms differ from laydown.
  loadCargo(plot) {
    const parts = plot.prepareElements(plot.pendingPhase);
    const first = parts[0].e;
    const upright = first.kind === 'wall' || first.kind === 'wall2';
    const across = upright || first.roof === 'gable';
    const count = parts.length;
    this.loadHeight = upright ? 2.45 : first.roof === 'gable' ? 2.1 : count * 0.42;
    this.pack = parts.map((el, i) => {
      const obj = el.obj;
      obj.removeFromParent();
      obj.position.set(0, 0, 0);
      obj.rotation.set(0, 0, 0);
      obj.scale.setScalar(1);
      const local = new THREE.Box3().setFromObject(obj);
      this.cargo.add(obj);
      obj.rotation.y = across ? Math.PI / 2 : 0;
      const size = local.getSize(new THREE.Vector3());
      const width = upright ? 2.14 / count : 2.14;
      const height = upright ? this.loadHeight : this.loadHeight / count;
      obj.scale.set((across ? 5.65 : width) / size.x, height / size.y, (across ? width : 5.65) / size.z);
      local.getCenter(obj.position).multiply(obj.scale).applyQuaternion(obj.quaternion).negate();
      if (upright) obj.position.x -= (i - (count - 1) / 2) * width;
      obj.position.y += height * (upright ? 0.5 : i + 0.5);
      return { el, scale: obj.scale.clone() };
    });
    this.releaseStraps(0);
  }

  releaseStraps(t) {
    for (const { reel, top, side } of this.straps) {
      const span = 1 - smoothstep(0, 0.12, t);
      top.scale.x = span;
      top.position.x = -side * 0.55 * span;
      reel.scale.y = this.loadHeight * (1 - smoothstep(0.12, 0.24, t));
      reel.visible = t < 0.24;
    }
  }

  transfer(t, origins) {
    this.releaseStraps(t);
    if (t <= 0.2) return;
    const travel = smoothstep(0.27, 0.94, t);
    const expand = smoothstep(0.36, 0.92, t);
    const lift = smoothstep(0.2, 0.39, t);
    const lower = smoothstep(0.69, 1, t);
    for (const item of this.pack) {
      const { el, scale } = item;
      const obj = el.obj;
      if (!item.start) {
        this.game.scene.attach(obj);
        item.start = obj.position.clone();
        item.rotation = obj.quaternion.clone();
        // Suspension can settle further after lift-off.
        const origin = origins?.[this.pack.indexOf(item)];
        if (Array.isArray(origin) && origin.length === 7 && origin.every(Number.isFinite)) {
          item.start.fromArray(origin);
          item.rotation.fromArray(origin, 3);
        }
        item.end = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), el.yaw);
      }
      obj.position.lerpVectors(item.start, el.pos, travel);
      const peak = Math.max(item.start.y, el.pos.y) + 3.5;
      obj.position.y = item.start.y + (peak - item.start.y) * lift + (el.pos.y - peak) * lower;
      obj.quaternion.slerpQuaternions(item.rotation, item.end, travel);
      obj.scale.copy(scale).lerp(UNIT, expand);
    }
  }

  serialize() {
    if (!this.pack || !this.cargo.visible) return;
    const save = { state: this.state, x: this.pos.x, z: this.pos.z };
    if (this.early) save.early = true;
    if (this.called) save.called = true;
    for (const key of MOTION) save[key] = this[key];
    if (this.stopT > 0 || this.passing.length) save.stop = { t: this.stopT, run: this.stopRun, passing: [...this.passing] };
    if (this.pack[0].start) save.origins = this.pack.map(item =>
      [...item.start.toArray(), ...item.rotation.toArray()]);
    return save;
  }

  resume(plot, onArrive, save) {
    this.setupRoute(plot, onArrive);
    this.early = !!save.early && plot.state !== 'delivery';
    const called = this.early && !!save.called;
    if (!['driving', 'unloading'].includes(save.state) || (this.early && save.state === 'unloading' && !(called && save.waitT <= STRAPS_OFF)) ||
        ![save.x, save.z].every(Number.isFinite) || !MOTION.every(key => Number.isFinite(save[key])) ||
        !Number.isInteger(save.target) || save.target < 1 || save.target > this.stopIndex ||
        save.waitT < 0 || save.waitT >= UNLOAD_TIME) return;
    this.place(save.x, save.z, save.heading);
    for (const key of MOTION) this[key] = save[key];
    this.state = save.state;
    this.called = called;
    const stop = save.stop; // missing in older saves and on an open road
    if (stop && stop.t >= 0 && stop.run >= 0 && Array.isArray(stop.passing)) {
      this.stopT = stop.t;
      this.stopRun = stop.run;
      this.passing = stop.passing.filter(who => typeof who === 'string');
    }
    this.applyTransform();
    this.updateWheels(0);
    if (this.state === 'unloading') this.transfer(this.waitT / UNLOAD_TIME, save.origins);
  }

  // `early`: wait short of the plot with the load strapped down until release().
  dispatch(plot, onArrive, early = false) {
    if (this.emptied) this.handOver();
    this.setupRoute(plot, onArrive);
    this.early = early;
  }

  // The last part is about to stand: up to the driveway already, where the straps come off.
  call() {
    this.called = this.early;
  }

  release() {
    this.early = this.called = false;
  }

  // Waiting, or on its way to the place where it waits.
  get holding() {
    return this.early && !this.called;
  }

  // The load is on the ground and the truck still in sight, with nobody driving off in front of it.
  get emptied() {
    return this.state !== 'idle' && !this.pack && (this.tail?.state ?? 'idle') === 'idle';
  }

  // The same truck once more, down to the geometry and the materials.
  makeTail() {
    const tail = this.tail = new DeliveryTruck(this.game), mine = [];
    this.root.traverse((o) => { if (o.isMesh && !this.within(o, this.cargo)) mine.push(o); });
    let n = 0;
    tail.root.traverse((o) => {
      if (!o.isMesh || tail.within(o, tail.cargo)) return;
      const { geometry, material } = mine[n++];
      if (o.geometry !== geometry) o.geometry.dispose();
      o.geometry = geometry;
      o.material = material;
    });
    tail.cargo.visible = false;
    return tail;
  }

  within(o, group) {
    for (; o; o = o.parent) if (o === group) return true;
    return false;
  }

  // The empty truck becomes the tail, which finishes its drive; this one is free for the next load.
  handOver() {
    const tail = this.tail || this.makeTail();
    tail.place(this.pos.x, this.pos.z, this.heading);
    for (const key of MOTION) tail[key] = this[key];
    for (const key of ['plot', 'path', 'stopIndex', 'routeLength', 'holdAt', 'state', 'rpm', 'braking', 'blocker', 'stopT', 'stopRun', 'passing']) tail[key] = this[key];
    tail.engineOn = tail.root.visible = true;
    tail.applyTransform();
    tail.updateWheels(0);
  }

  // Seconds from the gate until the load for this plot is on the ground, on a clear road.
  tripTime({ def }) {
    const { x, z } = def.access, bend = Math.abs(z) > 6;
    return TRIP + (bend ? TRIP_BEND : 0) + TRIP_M * (bend ? 52 + Math.abs(z) : x + 106);
  }

  setupRoute(plot, onArrive) {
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
    const stop = this.path[this.stopIndex], { access } = plot.def;
    // the stop is a little past the driveway on the avenue, right at it in Birch Lane
    this.holdAt = this.routeLength - SHORT - (this.stopIndex === 2 ? stop.x - access.x : 0);
    this.early = this.called = false;
    this.place(this.path[0].x, this.path[0].z, Math.PI / 2);
    this.root.visible = true;
    this.loadCargo(plot);
    this.cargo.visible = true;
    this.engineOn = true;
    this.rpm = 900;
    this.target = 1;
    this.state = 'driving';
    this.waitT = 0;
    this.clearRoad();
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

  get waitingForCrane() {
    return this.holding && this.holdAt - this.routeDistance() < STOP_GAP;
  }

  // Metres driven along the route to the stop.
  routeDistance() {
    const a = this.path[this.target - 1], b = this.path[this.target];
    const projection = ((this.pos.x - a.x) * (b.x - a.x) + (this.pos.z - a.z) * (b.z - a.z)) / b.length;
    return b.offset + clamp(projection, 0, b.length);
  }

  // Where to steer from x, z. To wait in its lane it closes in on the line sooner than on a drive right
  // through, which only meets it at the stop.
  aim(x, z, target) {
    const b = this.path[target];
    if (!this.holding || target !== this.stopIndex) return b;
    const a = this.path[target - 1], ux = (b.x - a.x) / b.length, uz = (b.z - a.z) / b.length;
    const along = Math.min(b.length, (x - a.x) * ux + (z - a.z) * uz + LOOK);
    this._aim.x = a.x + ux * along;
    this._aim.z = a.z + uz * along;
    return this._aim;
  }

  // m around the next point of the route that count as being there
  reach(target) {
    return this.state === 'driving' && target === this.stopIndex ? 1.2 : 4;
  }

  // Two flatbeds on the road: the one in front counts as well.
  gatherTraffic(range) {
    const near = super.gatherTraffic(range), { tail } = this;
    if (tail?.root.visible) {
      const box = tail.outline()[0];
      box.who = 'delivery';
      near.push(box);
    }
    return near;
  }

  // Standing in front of someone: ask once, and after a while clear the road or drive on.
  waitForRoad(dt) {
    const g = this.game;
    if (this.called || this.blocker === 'delivery') return; // no hurry before the last part stands, and a colleague drives on
    if (!this.stopT) {
      g.soundHorn(this.pos);
      g.hint(t('The delivery truck is waiting: clear the road.'));
    }
    this.stopT += dt;
    this.stopRun = 0;
    if (this.stopT < PATIENCE) return;
    const v = g.vehicles.find(m => m.type === this.blocker);
    if (!v || v === g.active || v === g.switching || !g.moveAside(v, v.pos, ASIDE)) this.passing.push(this.blocker);
  }

  update(dt) {
    this.tail?.update(dt);
    if (this.state === 'idle') return;
    this.baseUpdate(dt);
    this.occupied = true;
    let thr = 0, steer = 0, hold = false;
    if (this.state === 'driving' || this.state === 'leaving') {
      const tg = this.path[this.target];
      const dx = tg.x - this.pos.x, dz = tg.z - this.pos.z;
      const dist = Math.hypot(dx, dz);
      const at = this.aim(this.pos.x, this.pos.z, this.target);
      const want = Math.atan2(at.x - this.pos.x, at.z - this.pos.z);
      const err = angleDiff(this.heading, want);
      steer = clamp(-err * 2.2, -1, 1);
      const stopping = this.state === 'driving' && this.target === this.stopIndex;
      const rest = this.holding ? this.holdAt - this.routeDistance() : Infinity; // m to where it waits
      const vmax = Math.min(stopping ? clamp(dist * 0.7, 0, 13) : Math.abs(err) > 0.4 ? 5 : 13, Math.max(0, rest * 0.7));
      thr = this.speed < vmax ? 0.8 : this.speed > vmax + 1 ? -0.6 : 0;
      if (rest < STOP_GAP) hold = true; // the crane is not ready: nobody is asked to clear the road
      else if (dist < this.reach(this.target)) {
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
      if (this.state !== 'unloading' && !hold) {
        const pedal = this.giveWay(dt, rest);
        if (pedal) thr = -pedal;
        hold = pedal === 1;
      }
    } else if (this.state === 'unloading') {
      this.waitT += dt;
      if (this.early) this.waitT = Math.min(this.waitT, STRAPS_OFF); // the crane still has the last part
      thr = 0;
      if (this.cargo.visible) this.transfer(Math.min(1, this.waitT / UNLOAD_TIME));
      if (this.waitT >= UNLOAD_TIME && this.cargo.visible) {
        this.cargo.visible = false;
        this.game.audio?.play('panelDown', { pos: this.pack[0].el.pos, volume: 0.8 });
        this.pack = null;
        this.onArrive && this.onArrive();
      }
      if (this.waitT > 3) {
        this.state = 'leaving';
        this.target = this.stopIndex + 1;
      }
    }
    this.driveWheeled(dt, thr, steer, hold || this.state === 'unloading');
    if (this.state === 'driving') {
      this.deliveredProgress = Math.max(this.deliveredProgress, DRIVE_SHARE * this.routeDistance() / this.routeLength);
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
