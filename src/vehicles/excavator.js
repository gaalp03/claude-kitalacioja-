import { beacon, operatorCab, lettering } from './details.js';
// Crawler excavator: tracks, a 360° swinging house, boom / stick / bucket with hydraulics,
// and a bucket that really digs into the height field.
import { dustColor, SOIL_VY } from '../game/dirt.js';
import * as THREE from 'three';
import { Vehicle } from './vehicle.js';
import { mats } from '../world/materials.js';
import { box, rbox, cyl, cylX, cylZ, mesh, profileX, Ram, bake, keep, outside, extra, bakeExtra, surfaceUV } from '../world/geo.js';
import { clamp, damp, approach } from '../core/util.js';
import { MAT } from '../world/terrain.js';
import { DigAssist, ScoopFeel } from './dig-assist.js';
import { digView } from '../game/parking.js';

const L1 = 5.2; // boom pivot -> stick pivot
const L2 = 2.7; // stick pivot -> bucket pivot
const LB = 1.3; // bucket pivot -> teeth
const PIVOT = new THREE.Vector3(-0.2, 0.62, 0.95); // boom foot in house coordinates
const HOUSE_Y = 1.0;
const LIM = { boom: [-0.7, 1.05], stick: [0.42, 2.62], bucket: [-0.95, 2.7] };

// Bucket shell spheres in bucket coordinates (the volume that carves the ground). They widen with
// the bucket, so an upgraded one gets more columns to leave no ridges in between.
const shell = (columns) => columns.flatMap((x) => [[0.42, 0.28, 0.3], [0.82, 0.3, 0.3], [1.14, 0.12, 0.26]]
  .map(([z, y, r]) => ({ p: new THREE.Vector3(x, y, z), r })));
const SHELL = shell([-0.36, 0, 0.36]), WIDE_SHELL = shell([-0.36, -0.18, 0, 0.18, 0.36]);
const STOCK_BUCKET = 1.2; // m³
const BED_IN_VIEW = 10; // m to the truck body: further off it is not being loaded
const BED_WEIGHT = 0.5; // of the truck body against the pit, for the middle of the digging view

export class Excavator extends Vehicle {
  constructor(game) {
    super(game, {
      type: 'excavator',
      name: 'Excavator',
      colliders: [{ x: 0.85, z: 1.35, r: 0.95 }, { x: -0.85, z: 1.35, r: 0.95 }, { x: 0.85, z: -1.35, r: 0.95 }, { x: -0.85, z: -1.35, r: 0.95 }],
      contacts: (() => {
        const c = [];
        for (const x of [1.15, -1.15]) for (const z of [-1.7, -0.85, 0, 0.85, 1.7]) c.push({ x, z });
        return c;
      })(),
      drive: { climb: 0.9 },
      door: new THREE.Vector3(2.2, 0, 0.6),
      camHeight: 3.0,
      camDist: 13,
      boundR: 3.5,
    });
    this.springK = 220;
    this.springC = 30;
    this.swing = 0;
    this.boomElev = 0.4;
    this.stickAng = 2.2;
    this.bucketAng = 2.2;
    this.vel = { swing: 0, boom: 0, stick: 0, bucket: 0, r: 0, y: 0, phi: 0 };
    this.mode = 'drive';
    this.controlScheme = 'simple';
    this.fill = 0;
    this.fillMat = MAT.DIRT;
    this.capacity = STOCK_BUCKET;
    this.prevWant = 0;
    this.prevHard = 0;
    this.resist = 0;
    this.spillAcc = 0;
    this.digRate = 0;
    this.spillRate = 0;
    this.trackOffL = 0;
    this.trackOffR = 0;
    this.hydraulicDemand = 0;
    this.lastTeeth = new THREE.Vector3();
    this.mouth = new THREE.Vector3();
    this.target = { r: 0, y: 0, phi: 0 };
    this._spheres = [];
    this._v = new THREE.Vector3();
    this._carve = { removed: 0 };
    this.feel = new ScoopFeel();
    this.build();
    this.applyArm();
  }

  get capacity() { return this._capacity; }
  // more capacity means a wider bucket: it shows, and it takes in more soil on the same path
  set capacity(v) {
    this._capacity = v;
    if (this.bucket) this.bucket.scale.x = v / STOCK_BUCKET;
  }

  setUpgradeVisuals({ hydraulics = 0, bucket = 0 }) {
    const width = 1 + Math.min(hydraulics, 2) * 0.4; // any thicker and the rams sink into the boom
    for (const ram of Object.values(this.rams)) ram.group.scale.set(width, width, 1);
    this.accumulators.visible = hydraulics > 2;
    this.armour.visible = bucket > 2;
  }

  build() {
    const M = mats();
    const paint = M.paintYellow;
    this.livery = [paint];
    const b = this.body;
    // ---------- undercarriage ----------
    const under = new THREE.Group();
    b.add(under);
    for (const s of [1, -1]) {
      const x = s * 1.15;
      box(0.42, 0.42, 3.1, M.steelDark, under, x, 0.44, 0);
      box(0.2, 0.3, 2.6, M.steelDark, under, x - s * 0.25, 0.5, 0);
      cylX(0.37, 0.46, 18, M.steelDark, under, x, 0.445, -1.72); // sprocket
      cylX(0.37, 0.46, 18, M.steelDark, under, x, 0.445, 1.72); // idler
      for (let i = 0; i < 5; i++) cylX(0.11, 0.4, 10, M.steel, under, x, 0.19, -1.15 + i * 0.575);
      for (const z of [-0.6, 0.6]) cylX(0.09, 0.3, 8, M.steel, under, x, 0.72, z);
      // sprocket teeth hub
      cylX(0.18, 0.5, 8, M.steelWorn, under, x, 0.445, -1.72);
    }
    box(1.5, 0.45, 2.1, M.steelDark, under, 0, 0.62, 0);
    cyl(0.95, 0.95, 0.14, 24, M.steelDark, under, 0, 0.92, 0);
    // dozer blade on the front
    box(2.6, 0.55, 0.12, paint, under, 0, 0.35, 2.38);
    box(2.5, 0.08, 0.14, M.steelWorn, under, 0, 0.08, 2.4);
    for (const s of [1, -1]) {
      const arm = box(0.12, 0.12, 0.7, paint, under, s * 0.7, 0.42, 2.05);
      arm.rotation.x = 0.15;
    }
    bake(under);
    // track shoes (instanced, animated along the loop)
    const shoeG = new THREE.BoxGeometry(0.6, 0.06, 0.19);
    const grouser = new THREE.BoxGeometry(0.6, 0.05, 0.035);
    grouser.translate(0, -0.05, 0);
    const shoe = surfaceUV(mergeTwo(shoeG, grouser), M.steelWorn.userData.surface);
    this.trackLen = 2 * 3.44 + 2 * Math.PI * 0.395;
    this.shoeCount = Math.round(this.trackLen / 0.205);
    this.shoes = [];
    for (const s of [1, -1]) {
      const im = new THREE.InstancedMesh(shoe, M.steelWorn, this.shoeCount);
      im.castShadow = true;
      im.receiveShadow = true;
      im.position.x = s * 1.15;
      im.frustumCulled = false;
      b.add(im);
      this.shoes.push(im);
    }
    this._layTracks();
    // ---------- house ----------
    const house = new THREE.Group();
    house.position.y = HOUSE_Y;
    house.userData.keep = true;
    b.add(house);
    this.house = house;
    const shell = new THREE.Group();
    house.add(shell);
    box(2.5, 0.24, 3.75, M.steelDark, shell, 0, 0.12, -0.35);
    rbox(2.5, 0.95, 0.85, 0.2, paint, shell, 0, 0.7, -2.02);
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.32), M.hazard);
    stripe.position.set(0, 0.62, -2.455);
    stripe.rotation.y = Math.PI;
    shell.add(stripe);
    rbox(1.45, 0.78, 1.95, 0.12, paint, shell, -0.5, 0.62, -0.9);
    for (let i = 0; i < 5; i++) box(0.9, 0.02, 0.06, M.black, shell, -0.5, 1.02, -1.5 + i * 0.22).castShadow = false;
    rbox(0.95, 0.68, 1.15, 0.1, paint, shell, -0.74, 0.56, 0.82);
    cyl(0.07, 0.07, 0.6, 10, M.black, shell, -0.95, 1.3, -0.55);
    cyl(0.09, 0.09, 0.08, 10, M.steel, shell, -0.95, 1.6, -0.55);
    this.exhaust = { pos: new THREE.Vector3(-0.95, 1.7, -0.55), parent: house };
    // brand decal on the counterweight sides
    const decal = lettering(this, 'HV 220');
    for (const s of [1, -1]) {
      const d = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), decal);
      d.position.set(s * 1.26, 0.82, -1.25);
      d.rotation.y = s * Math.PI / 2;
      shell.add(d);
    }
    // cab
    const cab = new THREE.Group();
    cab.position.set(0.72, 0.24, 0.55);
    shell.add(cab);
    box(0.98, 1.62, 1.48, M.glassDark, cab, 0, 0.83, 0);
    const posts = [[0.47, 0.72], [-0.47, 0.72], [0.47, -0.72], [-0.47, -0.72]];
    for (const [x, z] of posts) outside(box(0.07, 1.64, 0.07, paint, cab, x, 0.83, z));
    outside(rbox(1.04, 0.12, 1.56, 0.04, paint, cab, 0, 1.68, -0.02));
    box(1.0, 0.36, 1.5, paint, cab, 0, 0.18, 0);
    outside(box(0.07, 0.07, 1.46, paint, cab, 0.47, 1.0, 0));
    // door handle + steps
    box(0.02, 0.05, 0.2, M.steel, cab, 0.5, 0.95, 0.2);
    box(0.3, 0.05, 0.25, M.steel, shell, 1.32, 0.05, 0.6);
    // seat and operator seat camera anchor
    box(0.5, 0.12, 0.5, M.seat, cab, 0, 0.5, -0.2);
    box(0.5, 0.6, 0.12, M.seat, cab, 0, 0.82, -0.45);
    // handrails
    for (const z of [-1.7, -0.2]) cyl(0.025, 0.025, 0.45, 6, M.steel, shell, -0.4, 1.25, z);
    const rail = cylZ(0.025, 1.5, 6, M.steel, shell, -0.4, 1.47, -0.95);
    rail.castShadow = false;
    // beacon on the cab roof
    beacon(this, cab, -0.3, 1.83, -0.5);
    operatorCab(this, cab, 1.68, 0.78);
    this.seatObject = new THREE.Object3D();
    this.seatObject.position.set(0.72, 1.56, 0.58);
    house.add(this.seatObject);
    // level 3 of the pump: a bank of pressure bottles on the deck behind the cab
    this.accumulators = extra(house);
    for (const x of [0.48, 0.84, 1.2 - 0.02]) {
      cyl(0.15, 0.15, 0.95, 14, M.paintBlue, this.accumulators, x, 0.72, -0.95);
      const cap = new THREE.SphereGeometry(0.15, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2);
      mesh(cap, M.paintBlue, this.accumulators, x, 1.195, -0.95);
      cyl(0.045, 0.045, 0.16, 8, M.paintBlue, this.accumulators, x, 1.4, -0.95);
    }
    for (const y of [0.5, 0.95]) box(1.06, 0.07, 0.36, M.paintBlue, this.accumulators, 0.83, y, -0.95);
    bakeExtra(this.accumulators);
    // boom foot bracket
    box(0.7, 0.5, 0.6, M.steelDark, shell, PIVOT.x, PIVOT.y - 0.15, PIVOT.z - 0.1);
    bake(shell);
    // ---------- boom ----------
    const boom = new THREE.Group();
    boom.position.copy(PIVOT);
    house.add(boom);
    this.boom = boom;
    profileX([[-0.35, -0.25], [0.4, -0.4], [2.35, 0.42], [5.25, -0.2], [5.42, 0.12], [5.2, 0.42], [2.6, 1.22], [0.25, 0.45], [-0.4, 0.18]], 0.56, paint, boom, 0, 0, 0, 0.03);
    cylX(0.17, 0.7, 14, M.steelDark, boom, 0, 0, 0);
    cylX(0.15, 0.62, 14, M.steelDark, boom, 0, 0, L1);
    box(0.58, 0.04, 0.6, M.black, boom, 0, 0.92, 2.55).rotation.x = -0.32;
    // ---------- stick ----------
    const stick = new THREE.Group();
    stick.position.set(0, 0, L1);
    boom.add(stick);
    this.stick = stick;
    profileX([[-0.85, 0.32], [-0.62, 0.6], [0.3, 0.3], [2.75, 0.16], [2.8, -0.12], [0.05, -0.3], [-0.82, -0.02]], 0.42, paint, stick, 0, 0, 0, 0.02);
    cylX(0.13, 0.5, 12, M.steelDark, stick, 0, 0, L2);
    // ---------- bucket ----------
    const bucket = new THREE.Group();
    bucket.position.set(0, 0, L2);
    stick.add(bucket);
    this.bucket = bucket;
    bucket.userData.mudContact = true;
    this.buildBucket(bucket, M);
    // ---------- hydraulics ----------
    this.rams = {
      boomL: new Ram(house, M, 0.1, 0.055),
      boomR: new Ram(house, M, 0.1, 0.055),
      stick: new Ram(boom, M, 0.1, 0.055),
      bucket: new Ram(stick, M, 0.085, 0.045),
    };
    // dirt in the bucket
    const fillG = new THREE.BoxGeometry(1.12, 0.7, 0.91, 12, 1, 12);
    fillG.clearGroups();
    this.fillTemplate = fillG.attributes.position.array.slice();
    fillG.attributes.position.setUsage(THREE.DynamicDrawUsage);
    fillG.attributes.normal.setUsage(THREE.DynamicDrawUsage);
    this.fillMesh = mesh(fillG, M.dirt, bucket);
    fillG.boundingBox.set(new THREE.Vector3(-0.58, -0.35, 0.22), new THREE.Vector3(0.58, 0.78, 1.16));
    fillG.boundingSphere = fillG.boundingBox.getBoundingSphere(new THREE.Sphere());
    this.fillMesh.visible = false;
    this.fillMesh.userData.keep = true;
    // merge each rigid arm segment (inner moving parts are kept)
    stick.userData.keep = true;
    bucket.userData.keep = true;
    bake(bucket);
    bake(stick);
    bake(boom);
  }

  buildBucket(g, M) {
    // curved back plate swept across the width, side plates, teeth
    const curve = [[0, 0], [-0.06, 0.3], [0.12, 0.6], [0.52, 0.78], [0.94, 0.64], [1.2, 0.34], [1.3, 0.08], [LB + 0.02, -0.02]];
    const w = 1.16;
    const pos = [], idx = [];
    // an outer and an inner skin, so the plate wears the fleet paint like the rest of the machine
    for (const skin of [0, 1]) {
      for (const [z, y] of curve) pos.push(-w / 2, y, z, w / 2, y, z);
      for (let i = 0; i < curve.length - 1; i++) {
        const a = (skin * curve.length + i) * 2, b = a + 1 + skin, c = a + 2 - skin;
        idx.push(a, b, c, b, a + 3, c);
      }
    }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    bg.setIndex(idx);
    bg.computeVertexNormals();
    mesh(bg, M.paintYellow, g);
    for (const s of [-1, 1]) profileX(curve, 0.04, M.paintYellow, g, s * (w / 2 + 0.02), 0, 0);
    // wear strips and the cutting edge
    box(w + 0.06, 0.05, 0.16, M.steelWorn, g, 0, 0.02, LB - 0.06);
    for (let i = 0; i < 5; i++) {
      const tooth = box(0.09, 0.07, 0.26, M.steelWorn, g, -0.46 + i * 0.23, 0.0, LB + 0.1);
      tooth.scale.set(1, 1, 1);
    }
    // Level 3: wear straps over the back and cutters on the sides. The bucket is twice as wide by then,
    // so everything is half as wide here.
    this.armour = extra(g);
    for (let i = 1; i < 6; i++) {
      const [z0, y0] = curve[i], [z1, y1] = curve[i + 1], l = Math.hypot(z1 - z0, y1 - y0);
      for (const x of [-0.4, 0, 0.4]) {
        const strap = box(0.07, 0.06, l + 0.04, M.steel, this.armour, x, (y0 + y1) / 2 + 0.03 * (z1 - z0) / l, (z0 + z1) / 2 - 0.03 * (y1 - y0) / l);
        strap.rotation.x = -Math.atan2(y1 - y0, z1 - z0);
      }
    }
    for (const s of [-1, 1]) box(0.03, 0.3, 0.34, M.steel, this.armour, s * (w / 2 + 0.05), 0.14, LB - 0.1);
    bakeExtra(this.armour);
    // ears for the pins
    for (const s of [-1, 1]) box(0.05, 0.4, 0.4, M.steelDark, g, s * 0.2, 0.15, 0.02);
    cylX(0.1, 0.5, 10, M.steelDark, g, 0, 0, 0);
  }

  _layTracks() {
    const d = new THREE.Object3D();
    const L = this.trackLen, R = 0.395, cy = 0.445, half = 1.72;
    for (let side = 0; side < 2; side++) {
      const im = this.shoes[side];
      const off = side === 0 ? this.trackOffL : this.trackOffR;
      for (let i = 0; i < this.shoeCount; i++) {
        let s = (((i / this.shoeCount) * L + off) % L + L) % L;
        let y, z, ang;
        if (s < 2 * half) { // bottom run, front -> rear
          z = half - s; y = cy - R; ang = 0;
        } else if ((s -= 2 * half) < Math.PI * R) { // around the sprocket (rear)
          const a = s / R;
          z = -half - Math.sin(a) * R; y = cy - Math.cos(a) * R; ang = -a;
        } else if ((s -= Math.PI * R) < 2 * half) { // top run, rear -> front
          z = -half + s; y = cy + R; ang = Math.PI;
        } else { // around the idler (front)
          s -= 2 * half;
          const a = s / R;
          z = half + Math.sin(a) * R; y = cy + Math.cos(a) * R; ang = Math.PI - a;
        }
        d.position.set(0, y, z);
        d.rotation.set(ang, 0, 0);
        d.updateMatrix();
        im.setMatrixAt(i, d.matrix);
      }
      im.instanceMatrix.needsUpdate = true;
    }
  }

  applyArm() {
    this.house.rotation.y = this.swing;
    this.boom.rotation.x = -this.boomElev;
    this.stick.rotation.x = this.stickAng;
    this.bucket.rotation.x = this.bucketAng;
  }

  // tracks, the swinging house, and the arm with its bucket
  outline() {
    super.outline();
    const elbow = L1 * Math.cos(this.boomElev);
    const wrist = elbow + L2 * Math.cos(this.boomElev - this.stickAng);
    this.outlineBox(1, 0, 1.3, -2.5, 1.4, this.swing);
    this.outlineBox(2, PIVOT.x, 0.7, 0, PIVOT.z + Math.max(elbow + 0.4, wrist + 1.5), this.swing);
    return this._outline;
  }

  _updateRams() {
    const r = this.rams, v = this._v;
    this.boom.updateMatrix();
    this.stick.updateMatrix();
    this.bucket.updateMatrix();
    for (const [ram, x] of [[r.boomL, 0.3], [r.boomR, -0.3]]) {
      const a = new THREE.Vector3(PIVOT.x + x, 0.35, PIVOT.z + 0.6);
      v.set(x, -0.34, 2.05).applyMatrix4(this.boom.matrix);
      ram.set(a, v.clone(), 1.5);
    }
    const sa = new THREE.Vector3(0, 1.08, 2.4);
    v.set(0, 0.55, -0.72).applyMatrix4(this.stick.matrix);
    r.stick.set(sa, v.clone(), 1.6);
    const ba = new THREE.Vector3(0, 0.42, 0.05);
    v.set(0, 0.62, 0.05).applyMatrix4(this.bucket.matrix);
    r.bucket.set(ba, v.clone(), 1.1);
  }

  // forward kinematics in the arm plane (relative to the boom pivot): r forward, y up
  fk(b = this.boomElev, s = this.stickAng, k = this.bucketAng) {
    const sig = b - s, phi = sig - k;
    const ex = L1 * Math.cos(b), ey = L1 * Math.sin(b);
    const bx = ex + L2 * Math.cos(sig), by = ey + L2 * Math.sin(sig);
    return { r: bx, y: by, phi, sig };
  }

  ik(r, y, phi) {
    let d = Math.hypot(r, y);
    d = clamp(d, Math.abs(L1 - L2) + 0.6, L1 + L2 - 0.05);
    const beta = Math.atan2(y, r);
    const alpha = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
    const gamma = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    const b = beta + alpha;
    const s = Math.PI - gamma;
    const k = b - s - phi;
    return { b, s, k };
  }

  enter() {
    super.enter();
    this._syncTarget();
  }

  // the targets of the easy controls start from where the arm is
  _syncTarget() {
    const f = this.fk();
    this.target.r = f.r;
    this.target.y = f.y;
    this.target.phi = f.phi;
  }

  // the player works the arm: no automatic scoops
  get manual() {
    return this.controlScheme !== 'assist';
  }

  // 'assist' digs by itself, 'simple' and 'pro' are worked by hand
  setScheme(scheme) {
    if (scheme === this.controlScheme) return;
    const joints = scheme === 'pro' || this.controlScheme === 'pro';
    this.controlScheme = scheme;
    this.assist?.cancel();
    if (!joints) return;
    // the other kind of control moved the arm: neither its speeds nor the old target count any more
    const { swing } = this.vel;
    for (const key in this.vel) this.vel[key] = 0;
    this.vel.swing = swing;
    this._syncTarget();
  }

  setMode(m) {
    this.mode = m;
    this._syncTarget();
    this.game.audio?.play('lever', { volume: 0.6 });
  }

  resetTools() {
    this.launchDt = 0;
    this.spillAcc = 0;
    this.lastCentroid = null;
    this.resist = this.digRate = this.spillRate = 0;
    this.assist?.cancel();
    this.feel.reset();
    for (const key in this.vel) this.vel[key] = 0;
    this.swing = 0;
    this.boomElev = 0.4;
    this.stickAng = this.bucketAng = 2.2;
    this.setMode('drive');
    this.applyArm();
    this.root.updateMatrixWorld(true);
    this.lastTeeth.copy(this._teeth());
  }

  update(dt, input) {
    this.baseUpdate(dt);
    let fwd = 0, turn = 0;
    const prev = { swing: this.swing, b: this.boomElev, s: this.stickAng, k: this.bucketAng };
    const T0 = this.game.world.terrain;
    const before = T0.carveSpheres(this._shell(), 0, this._before || (this._before = {}), true);
    prev.want = before.want;
    prev.hard = before.hardPen;
    let armInput = { up: 0, reach: 0, curl: 0, swing: 0 };
    if (input) {
      if (input.consume('mode')) this.setMode(this.mode === 'drive' ? 'dig' : 'drive');
      if (input.consume('autodig') && this.mode === 'dig') this.game.toggleAutoDig?.();
      const mv = input.axis('move'), tl = input.axis('tool');
      if (this.mode === 'drive') {
        fwd = mv.y;
        turn = mv.x;
        armInput = { up: tl.y, reach: 0, curl: tl.x, swing: 0 };
      } else {
        armInput = { up: mv.y, reach: tl.y, curl: tl.x, swing: -mv.x };
      }
    }
    // auto-assist: DIG runs a whole scoop-swing-dump cycle; touching a stick takes over
    if (!this.assist) this.assist = new DigAssist(this);
    if (this.mode !== 'dig' || !input) this.assist.cancel();
    else {
      const push = Math.abs(armInput.up) + Math.abs(armInput.reach) + Math.abs(armInput.curl) + Math.abs(armInput.swing);
      // a click or tap on the open screen scoops as well: it is the first thing many players try
      const finger = input.fingerOn('action'), press = input.consume('action'), tap = input.consume('tap');
      if (this.manual) {
        this.assist.cancel();
        if (press) this.assist.tellManual();
      }
      else if (this.assist.drive(dt, press || tap, input.down('action'), push, finger)) armInput = this.assist.step(dt);
    }
    this.assist.update(dt, this.mode === 'dig' ? armInput : null);
    this.driveTracked(dt, fwd, turn, 1.7, 0.55);
    // track animation
    this.trackOffL += (this.trackL || 0) * dt;
    this.trackOffR += (this.trackR || 0) * dt;
    if (Math.abs(this.trackL || 0) + Math.abs(this.trackR || 0) > 0.01) this._layTracks();
    // ---------- arm ----------
    const boost = (this.speedBoost || 1) * this.assist.pace; // the hydraulic pump and a well timed scoop: swing and every joint
    const slow = (1 - this.resist * 0.6) * boost;
    const acc = 5 * boost * dt;
    const vel = this.vel;
    const auto = this.assist.active; // the assist never overshoots, so it may swing faster
    vel.swing = approach(vel.swing, armInput.swing * (auto ? 0.85 : 0.62) * boost, (auto ? 2.2 : 1.4) * boost * boost * dt);
    this.swing += vel.swing * dt;
    let demand = Math.abs(vel.swing) * 1.2;
    if (this.controlScheme !== 'pro' && this.mode === 'dig') {
      vel.y = approach(vel.y, armInput.up * 1.7 * slow, acc * 1.6);
      vel.r = approach(vel.r, armInput.reach * 1.9 * slow, acc * 1.6);
      vel.phi = approach(vel.phi, armInput.curl * 1.9 * slow, acc * 2.5);
      const t = this.target;
      t.y += vel.y * dt;
      t.r += vel.r * dt;
      t.phi = clamp(t.phi + vel.phi * dt, -3.95, 0.35);
      const sol = this.ik(t.r, t.y, t.phi);
      // hydraulic speed limits per joint
      this.boomElev = approach(this.boomElev, clamp(sol.b, LIM.boom[0], LIM.boom[1]), 0.9 * boost * dt);
      this.stickAng = approach(this.stickAng, clamp(sol.s, LIM.stick[0], LIM.stick[1]), 1.5 * boost * dt);
      const f0 = this.fk(this.boomElev, this.stickAng, 0);
      const kWanted = f0.sig - t.phi;
      this.bucketAng = approach(this.bucketAng, clamp(kWanted, LIM.bucket[0], LIM.bucket[1]), 2.4 * boost * dt);
      // stop the target running away from what the arm can actually do
      const act = this.fk();
      t.r = damp(t.r, act.r, 4, dt);
      t.y = damp(t.y, act.y, 4, dt);
      t.phi = damp(t.phi, act.phi, 4, dt);
      demand += Math.abs(vel.y) + Math.abs(vel.r) + Math.abs(vel.phi) * 0.5;
    } else {
      // direct joint control (also used for the arm while driving)
      vel.boom = approach(vel.boom, armInput.up * 0.55 * slow, acc * 0.7);
      vel.stick = approach(vel.stick, -armInput.reach * 0.8 * slow, acc * 0.9);
      vel.bucket = approach(vel.bucket, -armInput.curl * 1.3 * slow, acc * 1.4);
      this.boomElev = clamp(this.boomElev + vel.boom * dt, LIM.boom[0], LIM.boom[1]);
      this.stickAng = clamp(this.stickAng + vel.stick * dt, LIM.stick[0], LIM.stick[1]);
      this.bucketAng = clamp(this.bucketAng + vel.bucket * dt, LIM.bucket[0], LIM.bucket[1]);
      demand += Math.abs(vel.boom) * 2 + Math.abs(vel.stick) * 1.5 + Math.abs(vel.bucket);
    }
    this.hydraulicDemand = damp(this.hydraulicDemand, clamp(demand, 0, 1.5), 8, dt);
    this._settle(dt);
    this.applyTransform();
    this.applyArm();
    this.root.updateMatrixWorld(true);
    this._dig(dt, prev);
    this._updateRams();
    this._updateFill(dt);
  }

  _shell() {
    const m = this.bucket.matrixWorld, from = this.capacity > STOCK_BUCKET ? WIDE_SHELL : SHELL, out = this._spheres;
    while (out.length < from.length) out.push({ x: 0, y: 0, z: 0, r: 0 });
    out.length = from.length;
    for (let i = 0; i < from.length; i++) {
      this._v.copy(from[i].p).applyMatrix4(m);
      const s = out[i];
      s.x = this._v.x;
      s.y = this._v.y;
      s.z = this._v.z;
      s.r = from[i].r;
    }
    return out;
  }

  _dig(dt, prev) {
    const T = this.game.world.terrain;
    const m = T.carveSpheres(this._shell(), 0, this._measure || (this._measure = {}), true);
    const hardPen = m.hardPen;
    // bucket mouth direction (bucket local -Y) and position
    const q = this.bucket.getWorldQuaternion(this._q || (this._q = new THREE.Quaternion()));
    this.mouth.set(0, -1, 0).applyQuaternion(q);
    const mouthUp = this.mouth.y;
    const revert = () => {
      this.swing = prev.swing;
      this.boomElev = prev.b;
      this.stickAng = prev.s;
      this.bucketAng = prev.k;
      this.vel.boom = this.vel.stick = this.vel.bucket = this.vel.r = this.vel.y = this.vel.phi = 0;
      this.vel.swing *= 0.3;
      this.applyArm();
      this.root.updateMatrixWorld(true);
      const f = this.fk();
      this.target.r = f.r; this.target.y = f.y; this.target.phi = f.phi;
    };
    if (hardPen > prev.hard + 0.004) {
      revert();
      if (!this._clunkT || this.game.time - this._clunkT > 0.5) {
        this._clunkT = this.game.time;
        this.game.audio?.play('clunk', { pos: this._teeth(), volume: 0.7 });
        this.game.dirt.impact(this._teeth(), 0.32);
      }
      this.digRate = damp(this.digRate, 0, 8, dt);
      this._feel(dt, 0);
      return;
    }
    let removed = 0, taken = 0;
    const capLeft = Math.max(0, this.capacity - this.fill);
    // which way is the bucket moving relative to its mouth?
    const sp = this._spheres;
    let cx = 0, cy = 0, cz = 0;
    for (const q2 of sp) { cx += q2.x; cy += q2.y; cz += q2.z; }
    cx /= sp.length; cy /= sp.length; cz /= sp.length;
    const lc = this.lastCentroid || (this.lastCentroid = new THREE.Vector3(cx, cy, cz));
    const mvx = cx - lc.x, mvy = cy - lc.y, mvz = cz - lc.z;
    const mvl = Math.hypot(mvx, mvy, mvz);
    lc.set(cx, cy, cz);
    const backFirst = mvl > 1e-4 && (mvx * this.mouth.x + mvy * this.mouth.y + mvz * this.mouth.z) / mvl < -0.4;
    // pushing the back of the bucket into the ground still cuts, just slower (more resistance)
    if (backFirst && m.want > prev.want + 0.0006) this.resist = Math.min(1, this.resist + 0.15);
    if (m.want > 0.0004) {
      if (mouthUp > -0.25 && capLeft < 0.002 && m.want > prev.want + 0.0004) {
        // full bucket moving through the ground: shove the soil aside (heavy, but it never jams;
        // blocking here left a buried, full bucket unable to move at all)
        const r = T.carveSpheres(this._shell(), 0.05, this._carve);
        removed = r.removed;
        if (removed > 0) {
          const t = this._teeth();
          let dx = t.x - this.lastTeeth.x, dz = t.z - this.lastTeeth.z;
          let l = Math.hypot(dx, dz);
          if (l < 0.01) { dx = t.x - this.pos.x; dz = t.z - this.pos.z; l = Math.hypot(dx, dz) || 1; }
          T.deposit(t.x + (dx / l) * 1.1, t.z + (dz / l) * 1.1, removed, 0.8, T.matAt(t.x, t.z) || MAT.DIRT);
        }
        this.resist = Math.min(0.85, this.resist + 0.12);
        removed = 0;
      } else if (mouthUp > -0.25) {
        const r = T.carveSpheres(this._shell(), capLeft, this._carve);
        removed = r.removed;
        if (removed > 0) {
          const t = this._teeth();
          const mt = T.matAt(t.x, t.z);
          this.fillMat = mt === MAT.GRASS || mt === MAT.BASE ? MAT.DIRT : mt;
          this.fill += removed;
          taken = removed;
          this.game.onDug?.(removed, t);
        }
      } else {
        // bucket upside down: push the soil around instead of collecting it
        const r = T.carveSpheres(this._shell(), 0.06, this._carve);
        removed = r.removed;
        if (removed > 0) {
          const t = this._teeth();
          const dx = t.x - this.lastTeeth.x, dz = t.z - this.lastTeeth.z;
          const l = Math.hypot(dx, dz) || 1;
          T.deposit(t.x + (dx / l) * 0.9, t.z + (dz / l) * 0.9, removed, 0.8, T.matAt(t.x, t.z) || MAT.DIRT);
        }
      }
    }
    this.digRate = damp(this.digRate, removed / dt, 8, dt);
    if (taken > 0) this.mud.value = Math.min(1, this.mud.value + taken * 0.15);
    this._feel(dt, taken);
    this.resist = damp(this.resist, clamp(removed / dt / 1.2, 0, 0.8), 6, dt);
    this._spill(dt, m.want);
    this.lastTeeth.copy(this._teeth());
  }

  _launchPoint(out) {
    return this.dropPoint(out).addScaledVector(this.mouth, 0.1);
  }

  predictsCatch(truck) {
    if (!this.launchDt || this.fill <= 0.0005) return false;
    const p = this._launchPoint(this.previewPoint ??= new THREE.Vector3());
    return this.game.dirt.previewSoil(p, this.launchVx, this.launchVz, this.fillMat, this.launchDt, truck);
  }

  _spill(dt, penetration) {
    const mouth = this.mouth;
    // Sample before lastTeeth advances, even while the bucket is curled shut.
    if (this.fill > 0.0005) {
      const t = this._teeth();
      this.launchDt = dt;
      this.launchVx = (t.x - this.lastTeeth.x) / dt * 0.15 + mouth.x * 0.35;
      this.launchVz = (t.z - this.lastTeeth.z) / dt * 0.15 + mouth.z * 0.35;
    }
    if (this.fill > 0.0005 && mouth.y < 0.12 && penetration < 0.01) {
      const rate = (0.12 - mouth.y) * 2.6;
      const dv = this.fill - rate * dt <= 0.0005 ? this.fill : rate * dt;
      this.fill -= dv;
      this.spillAcc += dv;
      this.spillRate = damp(this.spillRate, dv / dt, 10, dt);

      // Keep the last flowing frame's trajectory even if the arm moves before flush.
      this._launchPoint(this.spillPoint ??= new THREE.Vector3());
      this.spillVx = this.launchVx;
      this.spillVz = this.launchVz;
      this.spillMat = this.fillMat;
      if (this.spillAcc <= 0.022 && this.fill > 0) return;
    } else {
      this.spillRate = damp(this.spillRate, 0, 10, dt);
      if (!this.spillAcc) return;
    }

    const p = this.spillPoint;
    if (this.game.time >= (this.nextSpill || 0)) {
      this.game.dirt.puff(p.x, p.y, p.z, 5, 0.8, dustColor(this.spillMat));
      this.game.audio?.play('dirtThud', { pos: p, volume: 0.38 });
      this.nextSpill = this.game.time + 0.55;
    }
    this.game.dirt.emit(p.x, p.y, p.z, this.spillVx, SOIL_VY, this.spillVz, this.spillAcc, this.spillMat, this);
    this.spillAcc = 0;
  }

  // the cut made tangible: a thud and a dust burst when the teeth bite, dust while soil comes in,
  // and the scooped volume reported once the bucket stops taking soil
  _feel(dt, taken) {
    const f = this.feel.update(dt, taken);
    if (!f.bite && !f.dust && !f.scoop) return;
    const g = this.game;
    const t = this._teeth();
    if (f.dust) {
      const col = dustColor(this.fillMat);
      g.dirt?.puff?.(t.x, t.y + 0.1, t.z, f.bite ? 6 : 1, f.bite ? 1.1 : 0.8, col, f.bite ? 0.5 : 0.32, f.bite ? 0.9 : 0.5);
    }
    if (f.bite) {
      g.audio?.play('bucketThud', { pos: t, volume: 0.55 });
      if (g.active === this) {
        g.haptics?.play('bite');
        const p = g.jobs?.plot;
        if (p?.state === 'dig' && p.inPit(t.x, t.z, 0.6)) g.hud?.tickObjective(0);
        if (g.rig) g.rig.shake = Math.max(g.rig.shake || 0, 0.35);
      }
    }
    if (f.scoop && g.active === this) g.onScoop?.(f.scoop, t);
  }

  // where spilled soil leaves the bucket (world space)
  dropPoint(out = new THREE.Vector3()) {
    return out.set(0, 0.35, 0.42).applyMatrix4(this.bucket.matrixWorld);
  }

  _teeth() {
    return (this._tv || (this._tv = new THREE.Vector3())).set(0, 0, LB + 0.15).applyMatrix4(this.bucket.matrixWorld);
  }

  _updateFill() {
    const f = this.fill / this.capacity;
    if (f < 0.02) {
      this.fillMesh.visible = false;
      return;
    }
    this.fillMesh.visible = true;
    const M = mats();
    this.fillMesh.material = this.fillMat === MAT.GRAVEL ? M.gravel : this.fillMat === MAT.SAND ? M.sand : M.dirt;
    const flow = Math.min(1, this.spillRate / 1.5);
    if (this.heapFill === f && Math.abs(this.heapFlow - flow) < 0.005) return;
    this.heapFill = f;
    this.heapFlow = flow;

    // Local -Y faces out of the scoop. Fit the closed underside to the three
    // back plate spans between the pin ears (z <= .22) and blade (z >= 1.16).
    const g = this.fillMesh.geometry, p = g.attributes.position, base = this.fillTemplate;
    const size = Math.cbrt(Math.min(1, f));
    const spread = 0.42 + 0.58 * size;
    const center = 0.56 + 0.13 * spread + flow * 0.38 * (1 - spread);
    for (let i = 0; i < base.length; i += 3) {
      const u = base[i] / 0.56, v = base[i + 2] / 0.455;
      const corner = u * u * v * v;
      const z = center + base[i + 2] * spread * (1 - 0.09 * corner);
      const back = Math.min(0.78 + (z - 0.52) * 0.45, 0.78 - (z - 0.52) / 3,
        0.64 - (z - 0.94) * 0.30 / 0.26) - 0.012;
      let y = back;
      if (base[i + 1] < 0) {
        const d = v - 0.48 * flow;
        const crest = Math.max(0, 1 - u * u) * Math.max(0, 1 - d * d);
        const grit = 0.028 * Math.sin(37 * u + 21 * v) + 0.018 * Math.cos(13 * u - 31 * v);
        y -= size * (1 - 0.25 * corner) * (back - 0.09 + 0.31 * crest + grit);
      }
      p.setXYZ(i / 3, base[i] * spread * (1 - 0.09 * corner), y, z);
    }
    p.needsUpdate = true;
    g.computeVertexNormals();
  }

  focus() {
    const f = super.focus();
    f.cabYawHint = this.swing;
    f.cabPitchHint = this.mode === 'dig' ? -0.25 : -0.08;
    // in dig mode the orbit camera centres between the cab and the bucket
    if (this.mode === 'dig') {
      const t = this._teeth();
      f.pos = (this._fp || (this._fp = new THREE.Vector3())).set((this.pos.x * 2 + t.x) / 3, this.pos.y, (this.pos.z * 2 + t.z) / 3);
      f.heading = this.heading + this.swing;
      f.follow = true;
      f.followAlways = true;
      if (!this.manual) this._lookPast(f);
    }
    return f;
  }

  // On Auto the view stands beside the arm. The side is chosen once per stand and kept while the arm works.
  _lookPast(f) {
    const p = this.game.jobs?.plot, tr = this.game.truck;
    if (p?.state !== 'dig' || !p.pit) return;
    const v = this._view || (this._view = { x: NaN, z: 0, heading: 0, angle: 0, plot: null, at: new THREE.Vector3(), bed: new THREE.Vector3() });
    if (v.plot !== p || !(Math.hypot(this.pos.x - v.x, this.pos.z - v.z) < 0.5) || Math.abs(this.heading - v.heading) > 0.2) {
      v.plot = p;
      v.x = this.pos.x;
      v.z = this.pos.z;
      v.heading = this.heading;
      v.angle = digView(p, this.game.world.colliders, this.pos.x, this.pos.z, this.heading);
    }
    f.beside = v.angle;
    f.between = v.at.set(p.def.x, 0, p.def.z);
    if (!tr) return;
    tr.toWorld(0, -1.2, v.bed);
    // with the truck away only the pit counts
    if (Math.hypot(v.bed.x - this.pos.x, v.bed.z - this.pos.z) < BED_IN_VIEW) v.at.lerp(v.bed, BED_WEIGHT);
  }

  hud() {
    return {
      speed: Math.abs(this.speed) * 3.6,
      mode: this.mode,
      fill: this.fill,
      capacity: this.capacity,
      fillMat: this.fillMat,
      rpm: this.rpm,
    };
  }

  serialize() {
    return { ...super.serialize(), sw: +this.swing.toFixed(3), b: +this.boomElev.toFixed(3), s: +this.stickAng.toFixed(3), k: +this.bucketAng.toFixed(3), f: this.fill, fm: this.fillMat, m: this.mode };
  }
  restore(s) {
    this.launchDt = 0;
    this.spillAcc = 0;
    super.restore(s);
    if (!s) return;
    this.swing = s.sw ?? this.swing;
    this.boomElev = s.b ?? this.boomElev;
    this.stickAng = s.s ?? this.stickAng;
    this.bucketAng = s.k ?? this.bucketAng;
    this.fill = s.f || 0;
    this.fillMat = s.fm ?? MAT.DIRT;
    // dig or drive, so a reloaded operator gets the same controls back (older saves: drive)
    if (s.m === 'dig' || s.m === 'drive') this.mode = s.m;
    this.applyArm();
  }
}

function mergeTwo(a, b) {
  const ga = a.toNonIndexed(), gb = b.toNonIndexed();
  const pos = new Float32Array(ga.attributes.position.count * 3 + gb.attributes.position.count * 3);
  pos.set(ga.attributes.position.array, 0);
  pos.set(gb.attributes.position.array, ga.attributes.position.array.length);
  const nor = new Float32Array(pos.length);
  nor.set(ga.attributes.normal.array, 0);
  nor.set(gb.attributes.normal.array, ga.attributes.normal.array.length);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return g;
}
