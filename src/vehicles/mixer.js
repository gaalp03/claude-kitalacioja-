import { LoadingStream } from '../game/loading-stream.js';
import { dustColor, POUR_STEP } from '../game/dirt.js';
// Concrete mixer truck: rotating drum, loads under the plant chute, pours through a swinging chute.
import * as THREE from 'three';
import { Vehicle } from './vehicle.js';
import { buildTruckBase, truckColliders, truckContacts } from './truck.js';
import { mats } from '../world/materials.js';
import { box, cyl, cylZ, mesh, bake, keep, extra, bakeExtra, Ram } from '../world/geo.js';
import { clamp, damp, approach } from '../core/util.js';
import { PLANT_BAY, PLANT_POSTS } from '../world/layout.js';
import { SLOW } from '../game/potholes.js';
import { pourSides } from '../game/parking.js';

const WAIT_M = 16; // m around the bay in which a mixer the crew has parked there still waits to be filled
const HOPPER_Z = -3.55; // m from the middle of the mixer to the hopper at its rear
const HOPPER_R = 3.2; // m around the chute in which the hopper catches the concrete
const STILL = 0.3; // m/s below which the mixer counts as standing under the chute
const SETTLE_S = 0.6; // s it has to stand there before the drum fills
const GUIDE_M = 10; // m from the hopper to the chute within which the driver is told how to get it there
const BODY = { front: 3.3, rear: -2.8, r: 1.25 }; // m, the foremost and rearmost of its round colliders
const AIM_M = 6; // m around the open formwork in which the landing mark helps to aim
const LEAVE_M = 16; // m from the formwork at which a mixer that creeps away has left it
const CHUTE_MAX = 1.45; // rad the chute swings to either side
const FLOW = 1.6; // m/s at which concrete leaves the chute
const SHUNT_M = 8; // m the mixer is told to back up or pull forward at most
const SURE = 0.15, AMPLE = 0.5; // m inside the formwork the concrete should land after swinging the chute, and after shunting

function aimMarker(hit) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d');
  c.fillStyle = '#10212b';
  c.beginPath();
  c.arc(64, 64, 62, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = hit ? '#52ffac' : '#ff8158';
  c.lineWidth = 10;
  c.beginPath();
  c.arc(64, 64, 52, 0, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.lineWidth = 14;
  c.lineCap = c.lineJoin = 'round';
  if (hit) {
    c.moveTo(38, 64); c.lineTo(56, 82); c.lineTo(89, 46);
  } else {
    c.moveTo(45, 45); c.lineTo(83, 83);
    c.moveTo(83, 45); c.lineTo(45, 83);
  }
  c.stroke();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map, depthTest: false, depthWrite: false, toneMapped: false, sizeAttenuation: false }));
  marker.renderOrder = 100;
  return marker;
}

function drumTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e9ecee';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#2f5fa8';
  for (let i = -2; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 128, 0);
    ctx.lineTo(i * 128 + 60, 0);
    ctx.lineTo(i * 128 + 60 + 256, 256);
    ctx.lineTo(i * 128 + 256, 256);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export class Mixer extends Vehicle {
  constructor(game) {
    super(game, {
      type: 'mixer',
      name: 'Concrete Mixer',
      colliders: truckColliders(),
      contacts: truckContacts(),
      drive: { maxSpeed: 14, reverseSpeed: 4.5, accel: 2.3, brake: 7, wheelbase: 4.75, maxSteer: 0.6, steerRate: 1.6 },
      door: new THREE.Vector3(2.0, 0, 3.3),
      camHeight: 3.0,
      camDist: 13,
      boundR: 5,
    });
    this.springK = 120;
    this.springC = 14;
    this.capacity = 8;
    this.load = 0;
    this.drumAngle = 0;
    this.drumSpeed = 0.5;
    this.chuteYaw = 0;
    this.chuteVel = 0;
    this.pour = 0;
    this.pourAcc = 0;
    this.loading = false;
    this.bayTimer = 0;
    this.shuntCue = ''; // which way the driver was told to go last, to get the chute to the formwork
    this.aiming = false; // has stopped, and only shunts since
    this.slab = null; // the plot whose formwork the camera watches
    this._slabView = { chute: 0, left: 0, right: 0 }; // for the camera: the chute's angle, and how much hides the concrete from either side
    this.waiting = false; // parked in front of the bay by the crew, not filled yet
    this.build();
    this.stream = new LoadingStream();
    this.game.scene.add(this.stream);
    this._hopper = new THREE.Vector3();
  }

  setUpgradeVisuals({ engine = 0, drum = 0 }) {
    this.setTurbo(engine);
    // Expand radially so the discharge mouth stays aligned with the hopper.
    const radius = 1 + drum * 0.12;
    this.drum.scale.set(radius, radius, 1);
    this.drum.parent.position.y = 2.55 + drum * 0.12;
    this.bands.visible = drum > 2;
  }

  build() {
    const M = mats();
    buildTruckBase(this, M.paintWhite, { brand: 'VALLEY MIX', brandColor: '#2f5fa8', rimMat: M.rim });
    const b = this.body;
    // drum on its cradle; the discharge end (rear) sits higher
    const pivot = new THREE.Group();
    pivot.position.set(0, 2.55, -0.7);
    pivot.rotation.x = 0.2;
    b.add(pivot);
    const prof = [];
    const pts = [[0.05, -2.45], [0.45, -2.4], [0.95, -1.9], [1.18, -0.9], [1.2, 0.2], [1.05, 1.3], [0.7, 2.1], [0.5, 2.45], [0.45, 2.5]];
    for (const [r, z] of pts) prof.push(new THREE.Vector2(r, z));
    const dg = new THREE.LatheGeometry(prof, 28);
    dg.rotateX(-Math.PI / 2); // lathe axis Y -> Z: the narrow mouth ends up at the rear (-Z)
    const dmat = new THREE.MeshStandardMaterial({ map: drumTexture(), roughness: 0.4, metalness: 0.2 });
    dmat.map.repeat.set(2, 1);
    this.drum = mesh(dg, dmat, pivot);
    keep(this.drum);
    // level 3: steel bands around the drum that turn with it
    this.bands = extra(this.drum);
    for (const [r, z] of [[1.18, -0.9], [1.2, 0.2], [1.05, 1.3]]) mesh(new THREE.TorusGeometry(r, 0.055, 6, 28), M.paintOrange, this.bands, 0, 0, z);
    bakeExtra(this.bands);
    // rollers and frame
    box(0.3, 1.2, 0.3, M.steelDark, b, 0.9, 1.7, 1.5);
    box(0.3, 1.2, 0.3, M.steelDark, b, -0.9, 1.7, 1.5);
    box(2.0, 0.2, 0.3, M.steelDark, b, 0, 2.3, 1.5);
    box(0.25, 1.6, 0.25, M.steelDark, b, 0.75, 1.9, -3.1);
    box(0.25, 1.6, 0.25, M.steelDark, b, -0.75, 1.9, -3.1);
    box(1.8, 0.2, 0.3, M.steelDark, b, 0, 2.7, -3.1);
    // water tank behind the cab
    cylZ(0.45, 0.9, 16, M.paintBlue, b, 0, 2.2, 2.0);
    // hopper above the drum mouth
    const hg = new THREE.CylinderGeometry(0.6, 0.22, 0.75, 14, 1, true);
    mesh(hg, M.sheetDark, b, 0, 3.55, -3.55);
    // ladder
    for (let i = 0; i < 7; i++) box(0.5, 0.04, 0.04, M.steel, b, -0.95, 1.1 + i * 0.32, -3.9);
    box(0.04, 2.2, 0.04, M.steel, b, -0.7, 2.1, -3.9);
    box(0.04, 2.2, 0.04, M.steel, b, -1.2, 2.1, -3.9);
    // swinging chute
    const cp = new THREE.Group();
    cp.position.set(0, 2.85, -3.95);
    cp.userData.keep = true;
    b.add(cp);
    this.chutePivot = cp;
    this.swingRam = new Ram(b, M, 0.065, 0.038, M.paintBlue);
    this.ramBase = new THREE.Vector3(0.75, 1.65, -3.27);
    this.ramPin = new THREE.Vector3();
    // Anchor on the rear upright and keep the pin close to the pivot so
    // the full swing fits the fixed barrel and a single rod stroke.
    this.chutePin = new THREE.Vector3(0, -0.61, -0.38);
    cyl(0.06, 0.06, 0.5, 8, M.steel, cp, 0, -0.36, this.chutePin.z);
    this.poseChute();
    const chute = new THREE.Group();
    chute.rotation.x = -0.42; // tilted down toward the rear
    cp.add(chute);
    this.chute = chute;
    const cg = new THREE.CylinderGeometry(0.26, 0.26, 2.6, 12, 1, true, -Math.PI / 2, Math.PI);
    cg.rotateX(Math.PI / 2);
    cg.translate(0, 0, -1.3);
    mesh(cg, M.sheetWorn, chute, 0, 0, 0);
    box(0.06, 0.06, 2.6, M.paintBlue, chute, 0.27, 0.0, -1.3);
    box(0.06, 0.06, 2.6, M.paintBlue, chute, -0.27, 0.0, -1.3);
    this.chuteEnd = new THREE.Object3D();
    this.chuteEnd.position.set(0, -0.05, -2.6);
    chute.add(this.chuteEnd);
    // mark where the concrete will land
    const ring = new THREE.Group();
    this.hitMarker = aimMarker(true);
    this.missMarker = aimMarker(false);
    ring.add(this.hitMarker, this.missMarker);
    this._landing = {};
    this._discharge = { mat: 'concrete' };
    ring.visible = false;
    this.game.scene.add(ring);
    this.aimRing = ring;
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    bake(chute);
    bake(b);
  }

  hopperWorld(out = this._hopper) {
    return this.body.localToWorld(out.set(0, 3.8, -3.55));
  }

  // Distance of the hopper from the plant's chute.
  get hopperGap() {
    const hopper = this.toWorld(0, HOPPER_Z);
    return Math.hypot(hopper.x - PLANT_BAY.x, hopper.z - PLANT_BAY.z);
  }
  get hopperInBay() { return this.hopperGap < HOPPER_R; }
  get standing() { return Math.abs(this.speed) < STILL; }

  // What brings the hopper under the chute, once it is close: 'forward', 'back' or 'align', and in the bay
  // 'brake' or 'hold'. '' further away.
  get bayCue() {
    const gap = this.hopperGap;
    if (gap < HOPPER_R) return this.standing ? 'hold' : 'brake';
    if (gap > GUIDE_M) return '';
    const s = Math.sin(this.heading), c = Math.cos(this.heading);
    const dx = PLANT_BAY.x - this.pos.x, dz = PLANT_BAY.z - this.pos.z;
    const ahead = dx * s + dz * c - HOPPER_Z; // m to drive until the hopper is level with the chute
    if (Math.abs(dx * c - dz * s) > HOPPER_R - 0.6) return 'align'; // it would pass beside it
    // or the mixer would run into one of the posts on the way
    for (let i = 0; i < 4; i++) {
      const px = dx + (i & 1 ? PLANT_POSTS.x : -PLANT_POSTS.x), pz = dz + (i & 2 ? PLANT_POSTS.z : -PLANT_POSTS.z);
      const reach = BODY.r + PLANT_POSTS.r, z = px * s + pz * c;
      if (Math.abs(px * c - pz * s) > reach) continue;
      if (ahead > 0 ? z > BODY.rear && z < BODY.front + ahead + reach : z < BODY.front && z > BODY.rear + ahead - reach) return 'align';
    }
    return ahead > 0 ? 'forward' : 'back';
  }

  // Does the concrete land in the open formwork from here? A mixer that rolls backwards throws it further:
  // it has to land there from a standstill as well.
  get onTarget() {
    const plot = this.game.jobs?.plot;
    return this.aiming && this.load > 0 && plot?.state === 'pour' && !!this._landing.hit && !this._landing.hole && (this.standing || !this.aimAdvice(plot));
  }

  // What brings the concrete into the open formwork, for whoever has stopped near it: 'left' or 'right' (which
  // way the control swings the chute), 'back', 'forward' or 'align' when no angle reaches, and 'pour' when it
  // would land inside. '' on the way, and while it runs into the formwork.
  get aimCue() {
    const plot = this.game.jobs?.plot;
    if (!this.aiming || this.load <= 0 || plot?.state !== 'pour') return '';
    if (this.onTarget) return this.pour > 0.02 ? '' : 'pour';
    return this.aimAdvice(plot);
  }

  // The same for concrete that misses, however fast the mixer is. '' too far away, or if it would land
  // inside from a standstill.
  aimAdvice(plot) {
    const { x, z } = this.pos, land = this._landing;
    if (!plot.inPit(land.x, land.z, AIM_M) && !plot.inPit(x, z, AIM_M + 2)) return '';
    const from = this.chutePivot.getWorldPosition(this._v), end = this.chuteEnd.getWorldPosition(this._v2);
    const px = from.x, pz = from.z, out = Math.hypot(end.x - px, end.z - pz);
    let y = end.y;
    const dir = end.set(0, -0.35, -1).transformDirection(this.chuteEnd.matrixWorld);
    // how far from the chute's pivot the concrete passes the edge of the pit, and where it lands in there
    const flow = Math.hypot(dir.x, dir.z) * FLOW, surface = plot.concreteSurface() + 0.2, edge = Math.max(surface, plot.slabTop + 0.05);
    let vy = dir.y * FLOW, reach = out, rim = 0;
    while (y > surface) {
      vy -= 9.81 * POUR_STEP;
      y += vy * POUR_STEP;
      reach += flow * POUR_STEP;
      if (!rim && y <= edge) rim = reach;
    }
    const s = Math.sin(this.heading), c = Math.cos(this.heading);
    const lands = (yaw, shunt, inside = SURE) => {
      const dx = -Math.sin(this.heading + yaw), dz = -Math.cos(this.heading + yaw), x0 = px + s * shunt, z0 = pz + c * shunt;
      return plot.inPit(x0 + dx * reach, z0 + dz * reach, -inside) && plot.inPit(x0 + dx * rim, z0 + dz * rim, -inside);
    };
    if (lands(this.chuteYaw, 0)) return '';
    for (let d = 0.05; d < CHUTE_MAX * 2; d += 0.05) {
      if (this.chuteYaw + d <= CHUTE_MAX && lands(this.chuteYaw + d, 0)) return 'left';
      if (this.chuteYaw - d >= -CHUTE_MAX && lands(this.chuteYaw - d, 0)) return 'right';
    }
    // the mixer itself has to stay out of the formwork
    const clear = (at) => !plot.inPit(x + s * at, z + c * at, BODY.r);
    // Steps in a row from which some angle reaches. A driver needs more than one to stop at, but the way that
    // was given last stays right for as long as there is any.
    const count = (cue, n, shunt) => {
      const same = this.shuntCue === cue;
      for (let yaw = -CHUTE_MAX; yaw <= CHUTE_MAX; yaw += 0.145) if (lands(yaw, shunt, same ? SURE : AMPLE)) return same ? 3 : n + 1;
      return 0;
    };
    let back = 0, ahead = 0;
    for (let d = 0.25; d <= SHUNT_M; d += 0.25) {
      if (back >= 0) back = clear(BODY.rear - d) ? count('back', back, -d) : -1;
      if (ahead >= 0) ahead = clear(BODY.front + d) ? count('forward', ahead, d) : -1;
      if (back >= 3) return (this.shuntCue = 'back');
      if (ahead >= 3) return (this.shuntCue = 'forward');
    }
    this.shuntCue = '';
    return 'align';
  }

  poseChute() {
    this.chutePivot.rotation.y = this.chuteYaw;
    this.ramPin.copy(this.chutePin).applyQuaternion(this.chutePivot.quaternion).add(this.chutePivot.position);
    this.swingRam.set(this.ramBase, this.ramPin, 0.82);
  }

  // The camera watches the slab from the first stop with the rear at the formwork until the mixer drives off,
  // also while it shunts and once the drum is empty.
  watchesSlab() {
    const { x, z } = this.pos, plot = this.game.jobs?.plot, land = this._landing;
    if (!this.aiming) this.slab = null;
    else if (this.slab) {
      if (!this.slab.inPit(x, z, LEAVE_M)) this.slab = null;
    } else if (this.load > 0 && plot?.state === 'pour' && plot.inPit(land.x, land.z, AIM_M)) {
      const dx = plot.def.x - x, dz = plot.def.z - z;
      if (-dx * Math.sin(this.heading) - dz * Math.cos(this.heading) > 0.5 * Math.hypot(dx, dz)) {
        this.slab = plot;
        pourSides(this.game, this, land, this._slabView);
      }
    }
    return !!this.slab;
  }

  // Behind the mixer the potholes would be out of the picture: the camera looks at where the concrete lands.
  focus() {
    const f = super.focus();
    if (this.watchesSlab()) {
      f.pour = this._landing;
      f.slab = this._slabView;
      f.slab.chute = this.chuteYaw;
    } else if (this.patching && Math.abs(this.speed) < SLOW) f.pour = this._landing;
    return f;
  }

  // the chute sticks out behind
  outline() {
    super.outline();
    this.outlineBox(1, 0, 0.35, -2.5, 0, this.chuteYaw, this.chutePivot.position.z);
    return this._outline;
  }

  resetTools() {
    this.chuteVel = this.chuteYaw = this.pour = this.pourAcc = this.bayTimer = 0;
    this.filling = this.slab = null;
    this.shuntCue = '';
    this.poseChute();
    this.loading = false;
    this.stream.visible = false;
  }

  update(dt, input) {
    this.baseUpdate(dt);
    let thr = 0, st = 0, brake = false, pourIn = 0, swing = 0;
    if (input) {
      const mv = input.axis('move'), tl = input.axis('tool'), aux = input.axis('aux');
      thr = mv.y;
      st = mv.x;
      brake = input.down('action') || input.fleetIndex != null;
      pourIn = tl.y > 0.2 ? tl.y : 0;
      swing = -(aux.x || tl.x);
    }
    const eb = this.engineBoost || 1;
    this.drive.accel = (2.4 * eb * eb) / (1 + this.load / 12);
    this.drive.maxSpeed = 14 * eb;
    this.driveWheeled(dt, thr, st, brake || !this.occupied);
    // advice for the chute starts when the mixer stops, and stays while it shunts
    if (!this.occupied || Math.abs(this.speed) > SLOW) this.aiming = false;
    else if (this.standing) this.aiming = true;
    if (!this.aiming) this.shuntCue = '';
    // chute swing
    this.chuteVel = approach(this.chuteVel, swing * 0.9, 3 * dt);
    this.chuteYaw = clamp(this.chuteYaw + this.chuteVel * dt, -CHUTE_MAX, CHUTE_MAX);
    this.poseChute();
    // loading at the plant
    const inBay = this.hopperInBay;
    if (inBay && this.standing && this.load < this.capacity) this.bayTimer += dt;
    else this.bayTimer = 0;
    this.loading = this.bayTimer > SETTLE_S;
    if (this.loading) {
      this.load = Math.min(this.capacity, this.load + 1.5 * dt);
      this.loading = this.load < this.capacity;
    }
    this.inBay = inBay;
    if (this.waiting && (this.loading || Math.hypot(this.pos.x - PLANT_BAY.x, this.pos.z - PLANT_BAY.z) > WAIT_M)) this.waiting = false;
    // pouring
    if (this.slabFull(pourIn > 0) || (pourIn > 0 && this.holeFull())) this.pour = pourIn = 0;
    this.pour = damp(this.pour, this.load > 0 && pourIn > 0 ? pourIn : 0, 5, dt);
    const flowing = this.pour > 0.02 && this.load > 0;
    if (flowing) {
      const dv = Math.min(this.load, this.pour * 0.95 * dt);
      this.load -= dv;
      this.pourAcc += dv;
    }
    // drum: slow mixing, fast reverse when discharging
    const target = this.pour > 0.05 ? -2.6 : this.engineOn ? (this.load > 0 ? 0.9 : 0.45) : 0;
    this.drumSpeed = damp(this.drumSpeed, target, 2, dt);
    this.drumAngle += this.drumSpeed * dt;
    this.drum.rotation.z = this.drumAngle;
    this._settle(dt);
    this.applyTransform();
    this.updateWheels(dt);
    if (this.loading) {
      const hopper = this.hopperWorld();
      this.stream.flow(this.game.world.plantChute, hopper, this.game.settings.quality, dt);
      this.game.onMixerLoading?.(hopper, dt);
    } else this.stream.visible = false;
    // landing mark (predicted landing point of the stream)
    if (!flowing && this.pourAcc > 0) this.flushPour();
    this.aimRing.visible = this.occupied && this.load > 0;
    this.patching = false;
    if (!flowing && !this.aimRing.visible) return;
    this.root.updateMatrixWorld(true);
    const p = this.chuteEnd.getWorldPosition(this._v);
    const dir = this._v2.set(0, -0.35, -1).transformDirection(this.chuteEnd.matrixWorld);
    const shot = this._discharge;
    shot.x = p.x; shot.y = p.y; shot.z = p.z;
    shot.vx = Math.sin(this.heading) * this.speed + dir.x * FLOW;
    shot.vy = dir.y * FLOW;
    shot.vz = Math.cos(this.heading) * this.speed + dir.z * FLOW;
    shot.age = 0;
    if (this.pourAcc > 0.03 || this.load === 0) this.flushPour();
    if (this.aimRing.visible) this.predictLanding(Object.assign(this._landing, shot), flowing);
  }

  // The slab fills up while POUR is held: the chute shuts until the control is let go, and the rest
  // stays in the drum.
  slabFull(held) {
    const plot = this.game.jobs?.plot;
    if (!held) this.filling = null;
    else if (plot?.state === 'pour' || plot?.state === 'cure') this.filling = plot;
    return !!this.filling && this.filling.state !== 'pour';
  }

  // Over a pothole the chute shuts as soon as enough is on its way down, and opens again over the next one.
  holeFull() {
    return !!this.game.jobs?.potholes?.enough(this._landing.hole, this.airborne);
  }

  // m³ that have left the drum and not landed yet
  get airborne() {
    return this.pourAcc + this.game.dirt.falling('concrete');
  }

  flushPour() {
    const { x, y, z, vx, vy, vz, mat } = this._discharge;
    if (Math.random() < 0.18) this.game.dirt.puff(x, y, z, 2, 0.52, dustColor(mat), 0.16, 0.18);
    this.game.dirt.emit(x, y, z, vx, vy, vz, this.pourAcc, mat, this);
    this.pourAcc = 0;
  }

  // Out on the road the mark only shows while concrete really comes out.
  predictLanding(shot, flowing) {
    const land = this.game.dirt.previewPour(shot), plot = this.game.jobs?.plot;
    this.patching = !!this.game.jobs?.potholes?.near(land.x, land.z, AIM_M);
    this.aimRing.visible = flowing || (plot?.state === 'pour' && plot.inPit(land.x, land.z, AIM_M)) || this.patching;
    this.hitMarker.visible = land.hit;
    this.missMarker.visible = !land.hit && !land.surplus; // a full slab needs no mark at all
    this.aimRing.scale.setScalar(0.055 * (1 + this.pour * 0.08 * Math.sin(this.game.time * 9)));
    this.aimRing.position.set(land.x, land.y + 0.05, land.z);
  }

  hud() {
    return { speed: Math.abs(this.speed) * 3.6, gear: this.gear, rpm: this.rpm, load: this.load, capacity: this.capacity, pour: this.pour, loading: this.loading, inBay: this.inBay };
  }

  serialize() {
    return { ...super.serialize(), l: this.load, ...(this.waiting && { w: 1 }) };
  }
  restore(s) {
    super.restore(s);
    if (!s) return;
    this.load = s.l || 0;
    this.waiting = s.w === 1;
  }
}
