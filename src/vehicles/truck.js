import { beacon, lights, lettering } from './details.js';
// Three-axle truck chassis + cab shared by the dump truck, the mixer and the delivery truck,
// and the tipper itself.
import * as THREE from 'three';
import { Vehicle } from './vehicle.js';
import { mats } from '../world/materials.js';
import { box, rbox, cyl, cylX, cylZ, mesh, wheel, bake, keep, outside, extra, bakeExtra, Ram } from '../world/geo.js';
import { clamp, damp, approach } from '../core/util.js';
import { Heap, dustColor } from '../game/dirt.js';
import { MAT } from '../world/terrain.js';

export const TRUCK = {
  wheelR: 0.53,
  axles: [2.75, -1.3, -2.7],
  trackX: 1.02,
};

// The least a load has to be for the TIP button, and with it for a trip to the Spoil Yard: the Auto loading
// stop, the arrow, the smooth hauls and the crew's empty return all go by it.
export const MIN_TIP = 0.35; // m³
export const tippable = (load) => load > MIN_TIP - 1e-6; // a save rounds the last digits

const FLOWS = 0.2; // rad: soil runs out of a body raised further than this

export function truckColliders() {
  return [{ x: 0, z: 3.3, r: 1.25 }, { x: 0, z: 1.3, r: 1.25 }, { x: 0, z: -0.8, r: 1.25 }, { x: 0, z: -2.8, r: 1.25 }];
}
export function truckContacts() {
  const c = [];
  for (const z of TRUCK.axles) for (const x of [TRUCK.trackX, -TRUCK.trackX]) c.push({ x, z });
  return c;
}

// Builds cab, chassis and wheels into vehicle.body. Returns nothing; fills vehicle.wheels.
export function buildTruckBase(v, cabMat, opts = {}) {
  const M = mats();
  const b = v.body;
  const chassis = new THREE.Group();
  b.add(chassis);
  // frame rails and cross members
  for (const x of [0.48, -0.48]) box(0.22, 0.3, 7.6, M.steelDark, chassis, x, 0.98, -0.3);
  for (const z of [-3.6, -2, -0.4, 1.2, 2.6]) box(0.96, 0.12, 0.14, M.steelDark, chassis, 0, 0.98, z);
  // fenders over the rear axles
  for (const x of [1.02, -1.02]) {
    box(0.66, 0.06, 2.75, M.steelDark, chassis, x, 1.36, -2.0);
    box(0.66, 0.4, 0.06, M.black, chassis, x, 1.17, -3.4);
  }
  // fuel tank, battery box, air tanks
  cylZ(0.3, 1.2, 14, M.steel, chassis, 0.85, 0.95, 0.6);
  box(0.5, 0.45, 0.7, M.black, chassis, -0.85, 0.95, 0.6);
  cylZ(0.15, 0.9, 10, M.steelDark, chassis, -0.75, 0.86, -0.6);
  // rear bumper / underrun bar and tail lights
  box(2.3, 0.12, 0.12, M.steelDark, chassis, 0, 0.62, -3.95);
  // Each pair bakes together, with independent materials for each truck.
  v.brakeLens = M.tailLens.clone();
  v.reverseLens = M.lightLens.clone();
  v.reverseLens.color.setHex(0x9299a1);
  v.reverseLens.emissive.setHex(0xffffff);
  v.reverseLens.emissiveIntensity = 0;
  for (const s of [-1, 1]) {
    const x = s * 0.95;
    box(0.56, 0.22, 0.1, M.black, chassis, s * 0.85, 0.85, -3.98);
    box(0.32, 0.16, 0.05, v.brakeLens, chassis, x, 0.85, -4.05);
    box(0.16, 0.16, 0.05, v.reverseLens, chassis, s * 0.69, 0.85, -4.05);
    box(0.05, 0.3, 0.05, M.steelDark, chassis, x * 0.6, 0.75, -3.95);
  }
  // cab
  const cab = new THREE.Group();
  cab.position.set(0, 0, 3.2);
  b.add(cab);
  rbox(2.45, 1.5, 1.9, 0.14, cabMat, cab, 0, 1.92, 0);
  rbox(2.45, 0.62, 1.9, 0.1, cabMat, cab, 0, 2.95, -0.05);
  // windscreen (slightly raked) and side windows
  const ws = box(2.2, 0.95, 0.05, M.glassDark, cab, 0, 2.86, 0.94);
  ws.rotation.x = -0.08;
  for (const s of [1, -1]) {
    box(0.05, 0.75, 1.0, M.glassDark, cab, s * 1.23, 2.86, 0.25);
    box(0.04, 0.95, 0.04, M.black, cab, s * 1.23, 2.0, -0.05); // door gap
    box(0.05, 0.06, 0.25, M.steel, cab, s * 1.25, 2.25, 0.5); // handle
    // mirrors
    box(0.05, 0.05, 0.5, M.black, cab, s * 1.35, 2.9, 0.8).rotation.y = s * 0.4;
    box(0.06, 0.55, 0.28, M.black, cab, s * 1.55, 2.75, 0.85);
    // steps
    box(0.5, 0.05, 0.3, M.steel, cab, s * 1.05, 0.72, 0.3);
    box(0.5, 0.05, 0.3, M.steel, cab, s * 1.05, 1.05, 0.3);
  }
  // grille, bumper, lights
  box(1.5, 0.7, 0.06, M.black, cab, 0, 1.75, 0.97);
  for (let i = 0; i < 6; i++) box(1.4, 0.03, 0.03, M.steel, cab, 0, 1.47 + i * 0.11, 1.0).castShadow = false;
  rbox(2.5, 0.38, 0.32, 0.06, M.steelDark, cab, 0, 0.95, 0.9);
  for (const s of [1, -1]) {
    box(0.42, 0.18, 0.06, lights(v), cab, s * 0.85, 1.02, 1.06);
    box(0.18, 0.1, 0.06, M.beacon, cab, s * 1.12, 1.02, 1.06);
  }
  // sun visor, roof lights, beacon
  outside(box(2.3, 0.06, 0.32, cabMat, cab, 0, 3.32, 1.0)).rotation.x = -0.15;
  for (const s of [-1, 1]) {
    beacon(v, cab, s * 0.6, 3.36, -0.3);
    box(0.05, 0.48, 0.24, M.chrome, cab, s * 1.59, 2.75, 0.85);
    outside(box(0.075, 1.02, 0.075, M.black, cab, s * 1.12, 2.86, 0.96));
    box(0.08, 0.055, 0.34, M.black, cab, s * 1.3, 1.05, 0.3);
    outside(box(0.25, 0.12, 0.12, lights(v), cab, s * 0.86, 3.33, 0.78));
  }
  cyl(0.11, 0.11, 0.08, 12, M.chrome, b, -1.05, 3.53, 2.15);
  // exhaust stack and air intake behind the cab
  cyl(0.08, 0.08, 1.7, 10, M.steel, b, -1.05, 2.7, 2.15);
  v.exhaust = { pos: new THREE.Vector3(-1.05, 3.6, 2.15), parent: null };
  cyl(0.16, 0.16, 0.9, 12, M.black, b, 1.05, 2.9, 2.15);
  // One merged pair of turbo pipes, anchored below the stock outlets.
  const pipes = keep(new THREE.Group());
  b.add(pipes);
  pipes.position.set(0, 3.1, 2.15);
  for (const x of [-1.05, 1.05]) {
    cyl(0.13, 0.13, 1, 12, M.chrome, pipes, x, 0.5);
    cyl(0.16, 0.16, 0.09, 12, M.chrome, pipes, x, 0.94);
  }
  bake(pipes);
  pipes.visible = false;
  // Level 3 swaps them for twin stacks of the same height with heat shields: still one mesh.
  const twins = keep(new THREE.Group());
  b.add(twins);
  twins.position.copy(pipes.position);
  for (const s of [-1, 1]) {
    for (const x of [1.02, 1.32]) {
      cyl(0.12, 0.12, 1.85, 12, M.chrome, twins, s * x, 0.925);
      cyl(0.17, 0.12, 0.16, 12, M.chrome, twins, s * x, 1.8);
    }
    for (const y of [0.3, 0.75, 1.2]) rbox(0.62, 0.26, 0.32, 0.06, M.chrome, twins, s * 1.17, y);
  }
  bake(twins);
  twins.visible = false;
  v.setTurbo = (level) => {
    twins.visible = level > 2;
    pipes.visible = level > 0 && !twins.visible;
    pipes.scale.y = 0.55 + 0.65 * Math.min(level, 2);
    v.exhaust.pos.y = level ? pipes.position.y + pipes.scale.y : 3.6;
  };
  v.livery = [cabMat]; // what a fleet paint colours, see paintMachine()
  // brand decal on the doors
  const decal = lettering(v, opts.brand || 'HARDHAT', opts.brandColor, '900 70px Arial Black, Arial, sans-serif');
  for (const s of [1, -1]) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.28), decal);
    d.position.set(s * 1.235, 1.8, 3.35);
    d.rotation.y = s * Math.PI / 2;
    b.add(d);
  }
  bake(chassis);
  // seat + steering wheel (for the cab view)
  box(0.5, 0.12, 0.5, M.seat, cab, 0.55, 1.95, -0.25);
  const sw = cyl(0.2, 0.2, 0.04, 16, M.black, cab, 0.55, 2.35, 0.45);
  sw.rotation.x = -1.0;
  v.seatObject = new THREE.Object3D();
  v.seatObject.position.set(0.55, 3.0, 0.05);
  cab.add(v.seatObject);
  // wheels
  for (let a = 0; a < TRUCK.axles.length; a++) {
    const z = TRUCK.axles[a];
    for (const s of [1, -1]) {
      const pivot = new THREE.Group();
      pivot.position.set(s * TRUCK.trackX, TRUCK.wheelR, z);
      pivot.userData.keep = true;
      b.add(pivot);
      const wd = a === 0 ? 0.42 : 0.68;
      const w = wheel(M, TRUCK.wheelR, wd, { rimMat: opts.rimMat });
      pivot.add(w);
      v.wheels.push({ obj: w, pivot, r: TRUCK.wheelR, x: s * TRUCK.trackX, z, y: TRUCK.wheelR, steer: a === 0 ? 1 : 0 });
    }
    box(1.9, 0.14, 0.14, M.steelDark, b, 0, TRUCK.wheelR, z);
  }
}

export class DumpTruck extends Vehicle {
  constructor(game) {
    super(game, {
      type: 'truck',
      name: 'Dump Truck',
      colliders: truckColliders(),
      contacts: truckContacts(),
      drive: { maxSpeed: 15, reverseSpeed: 4.5, accel: 2.4, brake: 7, wheelbase: 4.75, maxSteer: 0.6, steerRate: 1.6 },
      door: new THREE.Vector3(2.0, 0, 3.3),
      camHeight: 2.8,
      camDist: 13,
      boundR: 5,
    });
    this.springK = 120;
    this.springC = 14;
    this.tip = 0;
    this.tipVel = 0;
    this.capacity = 10;
    this.nextImpact = this.nextGroundImpact = 0;
    this.initOutflow();
    this.outRate = 0;
    this.build();
    game.dirt.receivers.add(this);
  }

  build() {
    const M = mats();
    buildTruckBase(this, M.paintOrange, { brand: 'HARDHAT', rimMat: M.rim });
    // Wheel travel follows terrain independently of payload compression.
    for (const w of this.wheels) this.root.add(w.pivot);
    // tipper body, hinged at the rear
    const bed = new THREE.Group();
    bed.position.set(0, 1.32, -3.78);
    bed.userData.keep = true;
    this.body.add(bed);
    this.bed = bed;
    const steel = M.paintYellow;
    this.livery.push(steel);
    const L = 5.35, W = 2.38, H = 1.2;
    this.bedDim = { L, W, H, floor: 0.12 };
    box(W, 0.12, L, M.steelDark, bed, 0, 0.06, L / 2);
    const walls = this.walls = keep(new THREE.Group());
    bed.add(walls);
    for (const s of [1, -1]) {
      box(0.08, H, L, steel, walls, s * (W / 2 - 0.04), H / 2 + 0.1, L / 2);
      box(0.14, 0.12, L, steel, walls, s * (W / 2 + 0.02), H + 0.12, L / 2);
      for (let i = 1; i < 6; i++) box(0.06, H - 0.2, 0.08, steel, walls, s * (W / 2 + 0.03), H / 2 + 0.1, i * (L / 6));
    }
    box(W, H + 0.25, 0.1, steel, walls, 0, (H + 0.25) / 2 + 0.1, L - 0.05);
    // cab protector (canopy over the cab back)
    box(W, 0.08, 0.7, steel, walls, 0, H + 0.38, L + 0.3);
    // Level 3: striped guard rails along the top of the sides, set to its height
    const rails = this.rails = extra(bed);
    for (const s of [1, -1]) box(0.1, 0.3, L - 0.1, M.hazard, rails, s * (W / 2 + 0.11), 2.2, L / 2);
    box(W + 0.1, 0.3, 0.08, M.hazard, rails, 0, 2.62, L + 0.66);
    bakeExtra(rails);
    // sub-frame under the body
    bake(walls);
    for (const x of [0.48, -0.48]) box(0.16, 0.16, L, M.steelDark, bed, x, -0.08, L / 2);
    // tailgate (hangs from the top rear edge, swings open when tipping)
    const gate = new THREE.Group();
    gate.position.set(0, H + 0.1, 0);
    bed.add(gate);
    box(W - 0.04, H, 0.08, steel, gate, 0, -H / 2, -0.05);
    for (const x of [-0.7, 0, 0.7]) box(0.08, H - 0.1, 0.06, steel, gate, x, -H / 2, -0.11);
    this.gate = gate;
    // load heap
    const nx = 9, nz = 21;
    this.heap = new Heap(nx, nz, (W - 0.16) / nx, M.dirt);
    this.heap.mesh.scale.z = (L - 0.15) / (nz * this.heap.cell);
    this.heap.mesh.position.set(0, 0.13, L / 2);
    bed.add(this.heap.mesh);
    // hydraulic ram (front of the body)
    this.ram = new Ram(this.body, M, 0.12, 0.08, M.steelDark);
    // merge the static parts of the body (bed contents separately, keeping the gate and heap)
    this.gate.userData.keep = true;
    this.heap.mesh.userData.keep = true;
    bake(this.bed);
    bake(this.body);
    this._ramA = new THREE.Vector3(0, 0.95, 0.75);
    this._ramB = new THREE.Vector3();
    this._inv = new THREE.Matrix4();
    this._lp = new THREE.Vector3();
  }

  setUpgradeVisuals({ engine = 0, body: level = 0 }) {
    this.setTurbo(engine);
    // Keep the floor and heap fixed. Raise the hinge with the side rails.
    const height = 1.2 + 0.32 * level;
    this.bedDim.H = height;
    this.walls.scale.y = (height + 0.1) / 1.3;
    this.gate.position.y = height + 0.1;
    this.gate.scale.y = height / 1.2;
    this.rails.visible = level > 2;
  }

  // Receiver for falling material
  canCatchPacket(p) {
    if (p.mat === 'concrete') return false;
    const lp = this._lp.set(p.x, p.y, p.z);
    if (Math.abs(p.x - this.pos.x) > 7 || Math.abs(p.z - this.pos.z) > 7) return false;
    this._inv.copy(this.bed.matrixWorld).invert();
    lp.applyMatrix4(this._inv);
    const { L, W, floor } = this.bedDim;
    // a little forgiving at the edges: soil that brushes the top of a side board still goes in
    if (Math.abs(lp.x) > W / 2 + 0.4 || lp.z < -0.15 || lp.z > L + 0.1) return false;
    lp.x = clamp(lp.x, -W / 2 + 0.08, W / 2 - 0.08);
    lp.z = clamp(lp.z, 0.08, L - 0.1);
    const hz = (lp.z - L / 2) / this.heap.mesh.scale.z;
    const surf = floor + this.heapHeight(lp.x, hz);
    if (lp.y > surf + 0.12 || lp.y < floor - 0.6) return false;
    lp.y = surf; // Keep the pre-deposit contact for catchPacket.
    return this.heap.volume() <= this.capacity * 1.18;
  }

  catchPacket(p) {
    if (!this.canCatchPacket(p)) return false;
    const lp = this._lp;
    const hz = (lp.z - this.bedDim.L / 2) / this.heap.mesh.scale.z;
    this.heap.addAt(lp.x, hz, p.vol);
    this.game.jobs?.payStarters?.(true);
    if (p.mat !== MAT.DIRT && p.mat !== MAT.GRASS) this.heap.mat = p.mat;
    else if (this.heap.volume() < 0.3) this.heap.mat = MAT.DIRT;
    const { time, settings, dirt, audio } = this.game;
    if (time >= this.nextImpact) {
      this.nextImpact = time + 0.2;
      lp.applyMatrix4(this.bed.matrixWorld);
      if (settings.quality !== 'low') dirt.puff(lp.x, lp.y, lp.z, 5, 0.85, dustColor(p.mat), 0.42, 0.9, false, 0.3);
      audio?.play('dirtThud', { pos: lp, volume: clamp(p.vol * 12, 0.2, 0.7) });
    }
    return true;
  }

  heapHeight(x, z) {
    const hp = this.heap;
    const i = clamp(Math.floor(x / hp.cell + hp.nx / 2), 0, hp.nx - 1), j = clamp(Math.floor(z / hp.cell + hp.nz / 2), 0, hp.nz - 1);
    return hp.h[j * hp.nx + i];
  }

  load() {
    return this.heap.volume();
  }

  initOutflow() {
    this.flowOut = [];
    this.spills = Array.from({ length: 3 }, () => ({
      pos: new THREE.Vector3(), vol: 0, vx: 0, vz: 0, mat: MAT.DIRT,
    }));
  }

  resetTools() {
    this.nextImpact = this.nextGroundImpact = 0;
    for (const spill of this.spills) spill.vol = 0;
    this.tip = this.tipVel = this.outRate = 0;
    this.autoTip = '';
  }

  updateSuspension(volume, dt) {
    // Rotate about the front axle line for ~17 cm of travel at the last axle.
    const target = -0.032 * clamp(volume / this.capacity, 0, 1);
    const angle = dt === undefined ? target : damp(this.body.rotation.x, target, 8, dt);
    this.body.rotation.x = angle;
    this.body.position.y = TRUCK.axles[0] * Math.sin(angle);
  }

  // m³ that have left the body and not landed yet
  get airborne() {
    let vol = this.game.dirt.fallingFrom(this);
    for (const spill of this.spills) vol += spill.vol;
    return vol;
  }

  // Soil is running out of the raised body or still falling. The last crumbs don't count.
  // They do when the plot still needs them.
  get unloading() {
    return (this.tip > FLOWS && (this.load() > 0.05 || !!this.game.jobs?.lastLoad)) || this.game.dirt.fallingFrom(this) > 0;
  }

  // Tipping by itself pays here: a load on, or the rest of one in the raised body (after a reload, say),
  // and the back of the body inside the Spoil Yard, or gravel aboard and the driveway's spot behind it.
  canTip() {
    const back = this.toWorld(0, -4.6), load = this.load(), jobs = this.game.jobs;
    return (tippable(load) || (this.tip > FLOWS && load > 0.05)) && (!!jobs?.inSpoilYard(back.x, back.z, 2) || !!jobs?.gravel?.takes(this));
  }

  // One tap on TIP: brake to a stop, raise the body, wait until it is empty, bring it down again.
  // The right stick or driving off takes over. Returns the stick value for the body.
  stepAutoTip(dt, thr, tipIn, load) {
    if (tipIn) {
      this.autoTip = '';
      return tipIn;
    }
    if (Math.abs(thr) < 0.1) this.tipHands = true; // the stick held while tapping TIP does not count
    else if (this.tipHands && Math.abs(thr) > 0.3) this.autoTip = 'down';
    if (this.autoTip === 'up') {
      if (Math.abs(this.speed) > 0.2) return 0;
      // fully up with only crumbs left: they trickle for seconds and are not worth the wait
      if (this.tip > 0.88) this.tipT += dt;
      // ...nor is a long tail, unless the plot still needs it: that would take a second tip
      const more = this.game.jobs?.yardNeeds?.() > 0;
      if (load > 0.05 && (this.tip < 0.88 || (load > 0.25 && (this.tipT < 5 || more)))) return 1;
      if (more && this.game.jobs.lastLoad) return 1; // down to the crumbs, if they finish the quota
      this.autoTip = 'down';
    }
    if (this.tip === 0) this.autoTip = '';
    return this.autoTip ? -1 : 0;
  }

  update(dt, input) {
    this.baseUpdate(dt);
    let thr = 0, st = 0, brake = false, tipIn = 0;
    if (input) {
      const mv = input.axis('move'), tl = input.axis('tool'), aux = input.axis('aux');
      thr = mv.y;
      st = mv.x;
      brake = input.down('action') || input.fleetIndex != null;
      tipIn = tl.y || aux.x;
    } else this.autoTip = '';
    const loadV = this.heap.volume();
    if (input?.consume('tip')) {
      this.autoTip = this.autoTip === 'up' ? 'down' : 'up'; // tapped again: down with it
      this.tipHands = false;
      this.tipT = 0;
    }
    if (this.autoTip) {
      tipIn = this.stepAutoTip(dt, thr, tipIn, loadV);
      if (this.autoTip === 'up') {
        thr = st = 0;
        brake = true;
      }
    } else if (this.tip > 0 && !tipIn && Math.abs(thr) > 0.2 && this.game.settings.scheme !== 'pro' && (loadV < 0.2 || Math.abs(this.speed) > 1.6)) {
      tipIn = -1; // driving off with the body still up: it comes down by itself, or the truck would crawl
    }
    const eb = this.engineBoost || 1;
    this.drive.accel = (2.5 * eb * eb) / (1 + loadV / 14); // drag grows with speed²: so does the pull
    this.drive.maxSpeed = this.tip > 0.06 ? 2.2 : 15 * eb;
    this.driveWheeled(dt, thr, st, brake || !this.occupied);
    // tipping
    this.tipVel = approach(this.tipVel, tipIn * (tipIn > 0 ? 0.24 : 0.36), 1.5 * dt);
    const prevTip = this.tip;
    this.tip = clamp(this.tip + this.tipVel * dt, 0, 0.9);
    if (this.tip === 0 || this.tip === 0.9) this.tipVel = 0;
    this.tipMoving = Math.abs(this.tip - prevTip) > 1e-5;
    this.bed.rotation.x = -this.tip;
    this.gate.rotation.x = Math.min(this.tip * 1.15, 1.1);
    this._settle(dt);
    this.applyTransform();
    this.updateSuspension(loadV, dt);
    this.updateWheels(dt);
    this.root.updateMatrixWorld(true);
    // ram between chassis and body front
    this.bed.updateMatrix();
    this._ramB.set(0, -0.05, 3.9).applyMatrix4(this.bed.matrix);
    this.ram.set(this._ramA, this._ramB, 0.9);
    // material sliding out of the raised body
    this.updateOutflow(dt);
    this.heap.syncMesh(0);
    const M = mats();
    this.heap.mesh.material = this.heap.mat === MAT.GRAVEL ? M.gravel : this.heap.mat === MAT.SAND ? M.sand : M.dirt;
  }

  updateOutflow(dt) {
    this.heap.tip(dt, this.tip, this.flowOut);
    let out = 0, flowing = 0;
    for (const f of this.flowOut) {
      const slot = clamp(Math.floor(f.x / this.bedDim.W * 3 + 1.5), 0, 2);
      flowing |= 1 << slot;
      this.spills[slot].vol += f.vol;
      out += f.vol;
    }
    const m = this.bed.matrixWorld;
    for (let s = 0; s < 3; s++) {
      const spill = this.spills[s];
      if (!spill.vol) continue;
      const p = spill.pos;
      // On the first dry frame flush from the last wet frame's pose and velocity.
      if (flowing & (1 << s)) {
        p.set((s - 1) * 0.7, 0.35, -0.25).applyMatrix4(m);
        const back = this._lp.set(0, 0, -1).transformDirection(m);
        spill.vx = Math.sin(this.heading) * this.speed + back.x * 1.1;
        spill.vz = Math.cos(this.heading) * this.speed + back.z * 1.1;
        spill.mat = this.heap.mat;
        if (spill.vol <= 0.035) continue;
      }
      this.game.dirt.emit(p.x, p.y, p.z, spill.vx, -0.2, spill.vz, spill.vol, spill.mat, this);
      spill.vol = 0;
    }
    this.outRate = damp(this.outRate, out / dt, 6, dt);
  }

  hud() {
    return { speed: Math.abs(this.speed) * 3.6, gear: this.gear, rpm: this.rpm, load: this.heap.volume(), capacity: this.capacity, tip: this.tip, mat: this.heap.mat };
  }

  serialize() {
    return { ...super.serialize(), heap: Array.from(this.heap.h, (v) => v * 100), hm: this.heap.mat, tip: +this.tip.toFixed(3) };
  }
  restore(s) {
    super.restore(s);
    if (!s) return;
    if (s.heap && s.heap.length === this.heap.h.length) for (let i = 0; i < s.heap.length; i++) this.heap.h[i] = s.heap[i] / 100;
    this.heap.mat = s.hm ?? MAT.DIRT;
    this.heap.dirty = true;
    this.tip = s.tip || 0;
  }
}
