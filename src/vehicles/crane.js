import { beacon, lights, operatorCab, lettering } from './details.js';
// All-terrain mobile crane: outriggers, slewing house, telescopic luffing boom, a hook on a real
// pendulum, load moment limiter, and the logic for picking up and setting prefab elements.
import * as THREE from 'three';
import { Vehicle } from './vehicle.js';
import { mats } from '../world/materials.js';
import { box, rbox, cyl, cylX, cylZ, mesh, wheel, bake, keep, outside, extra, bakeExtra, Ram } from '../world/geo.js';
import { clamp, damp, approach, angleDiff } from '../core/util.js';
import { t } from '../core/i18n.js';
import { lugAt } from '../game/plot.js';

const AXLES = [3.55, 1.95, -3.05];
const TRACK = 1.08;
const WHEEL_R = 0.66;
const UPPER = new THREE.Vector3(0, 1.95, -1.4);
const BOOM_FOOT = new THREE.Vector3(-0.25, 1.35, -1.9); // in house coordinates
const BASE_LEN = 9.6;
const SECTIONS = 3;
const SEC_MAX = 5.8;
const HANG_SPEED = 1.2; // m/s at which a load hooked on from beside its lugs swings under the hook
const LIFTED_M = 0.25; // m a load has to rise to count as lifted off
const STEP_UP = 0.2; // m a load slips up onto something by itself; anything higher holds it back
const MAX_CLIMB = 0.22; // m a load may rise within one frame, winch included
const SLANT = 0.6; // m the boom tip may run ahead of a load that hangs against a wall
const HELD_S = 0.4; // s the cue stays after the last touch
const SIZES = [[0.92, 1.02], [0.8, 0.88], [0.68, 0.74], [0.56, 0.6]];

const neutral = { color: 0x40c4ff, ghost: 'ghost' };
const ready = { color: 0x40ff7a, ghost: 'ghostOk' };
const perfect = { color: 0xffc329, ghost: 'ghostGold' };

function placementCue(fit) {
  return !fit?.ok ? neutral : fit.perfect ? perfect : ready;
}

export class Crane extends Vehicle {
  constructor(game) {
    super(game, {
      type: 'crane',
      name: 'Mobile Crane',
      colliders: [{ x: 0, z: 4.0, r: 1.35 }, { x: 0, z: 1.4, r: 1.35 }, { x: 0, z: -1.2, r: 1.35 }, { x: 0, z: -3.9, r: 1.35 }],
      contacts: (() => { const c = []; for (const z of AXLES) for (const x of [TRACK, -TRACK]) c.push({ x, z }); return c; })(),
      drive: { maxSpeed: 12, reverseSpeed: 4, accel: 1.9, brake: 6.5, wheelbase: 6.2, maxSteer: 0.55, steerRate: 1.4 },
      door: new THREE.Vector3(2.0, 0, 4.0),
      camHeight: 4,
      camDist: 18,
      boundR: 5.5,
    });
    this.springK = 110;
    this.springC = 14;
    this.mode = 'drive';
    this.liftFrom = null; // height at which the load was hooked on, until it has been lifted off
    this.outrig = 0; // 0 stowed .. 1 deployed
    this.outrigTarget = 0;
    this.slew = 0;
    this.luff = 0.0;
    this.ext = 0; // total telescopic extension
    this.ropeLen = 3.2;
    this.vel = { slew: 0, luff: 0, ext: 0, rope: 0, rot: 0 };
    this.hook = new THREE.Vector3();
    this.hookVel = new THREE.Vector3();
    this.load = null; // attached element
    this.told = ''; // the help this crane last put on the screen
    this.hang = { x: 0, z: 0 }; // m from the hook to the lugs of a load that was hooked on from beside them
    this.wall = { x: 0, z: 0 }; // directions in which a wall holds the load back (-1, 0 or 1; plots lie along the axes)
    this.held = 0; // s left of the cue to raise it
    this.loadYaw = 0;
    this.loadYawVel = 0;
    this.rigging = 1.6;
    this.resting = false;
    this.capacityTable = { k: 165, p: 1.2, max: 16 };
    this.utilization = 0;
    this.overload = false;
    this.winchBoost = 1;
    this.boomBoost = 0;
    this.controlScheme = 'simple';
    this._t = new THREE.Vector3();
    this._a = new THREE.Vector3();
    this._b = new THREE.Vector3();
    this.build();
    this.hookInit = false;
  }

  build() {
    const M = mats();
    const paint = M.paintYellow, dark = M.steelDark;
    this.livery = [paint];
    const b = this.body;
    // ---------- carrier ----------
    const car = new THREE.Group();
    b.add(car);
    rbox(2.55, 0.95, 10.4, 0.1, paint, car, 0, 1.38, -0.05);
    box(2.3, 0.4, 10.0, dark, car, 0, 0.95, -0.05);
    // fenders
    for (const z of AXLES) for (const s of [1, -1]) box(0.75, 0.08, 1.7, dark, car, s * 1.12, 1.47, z);
    // carrier cab (front left)
    const cab = new THREE.Group();
    cab.position.set(0.6, 1.85, 4.25);
    b.add(cab); // baked once, with the body: the outside parts stay at the end of their mesh
    box(1.15, 1.45, 1.9, M.glassDark, cab, 0, 0.72, 0);
    outside(rbox(1.2, 0.12, 1.98, 0.04, paint, cab, 0, 1.47, 0));
    for (const [x, z] of [[0.55, 0.92], [-0.55, 0.92], [0.55, -0.92], [-0.55, -0.92]]) outside(box(0.07, 1.45, 0.07, paint, cab, x, 0.72, z));
    box(1.2, 0.4, 1.96, paint, cab, 0, 0.2, 0);
    // front bumper and lights
    box(2.6, 0.45, 0.3, dark, car, 0, 1.0, 5.25);
    for (const s of [1, -1]) box(0.35, 0.16, 0.05, lights(this), car, s * 0.95, 1.15, 5.41);
    box(2.0, 0.12, 0.08, M.hazard, car, 0, 1.55, 5.21).castShadow = false;
    box(2.4, 0.12, 0.08, M.hazard, car, 0, 1.2, -5.26).castShadow = false;
    for (const s of [1, -1]) box(0.3, 0.12, 0.05, M.tailLens, car, s * 1.0, 1.0, -5.27);
    // exhaust stack behind the carrier cab
    cyl(0.08, 0.08, 1.1, 10, M.steel, car, -0.95, 2.4, 3.0);
    cyl(0.105, 0.105, 0.08, 12, M.chrome, car, -0.95, 2.93, 3);
    this.exhaust = { pos: new THREE.Vector3(-0.95, 3.0, 3.0), parent: null };
    // boom rest at the front
    box(0.25, 0.9, 0.25, dark, car, -0.25, 2.25, 3.9);
    box(0.9, 0.12, 0.35, dark, car, -0.25, 2.7, 3.9);
    // outrigger boxes
    this.outriggers = [];
    for (const z of [2.75, -4.4]) {
      box(2.56, 0.46, 0.62, dark, car, 0, 1.0, z);
      for (const s of [1, -1]) {
        // the two beams sit side by side in the box so each can span most of the width
        const beam = new THREE.Group();
        beam.position.set(0, 1.0, z + s * 0.13);
        car.add(beam);
        box(2.4, 0.3, 0.24, paint, beam, s * 0.05, 0, 0);
        const jack = new THREE.Group();
        jack.position.set(s * 1.18, 0, 0);
        beam.add(jack);
        cyl(0.13, 0.13, 0.8, 12, paint, jack, 0, 0.15, 0);
        const rod = cyl(0.09, 0.09, 1.0, 10, M.chrome, jack, 0, -0.4, 0);
        const pad = cyl(0.38, 0.42, 0.1, 16, dark, jack, 0, -0.95, 0);
        keep(beam);
        this.outriggers.push({ beam, jack, rod, pad, s, z });
      }
    }
    // wheels
    for (let a = 0; a < AXLES.length; a++) {
      for (const s of [1, -1]) {
        const pivot = new THREE.Group();
        pivot.position.set(s * TRACK, WHEEL_R, AXLES[a]);
        pivot.userData.keep = true;
        b.add(pivot);
        const w = wheel(M, WHEEL_R, 0.55, { rimMat: M.rimYellow });
        pivot.add(w);
        this.wheels.push({ obj: w, pivot, r: WHEEL_R, x: s * TRACK, z: AXLES[a], y: WHEEL_R, steer: a === 0 ? 1 : a === 1 ? 0.55 : 0 });
      }
    }
    const decal = lettering(this, 'HV LIFT 60');
    for (const s of [1, -1]) {
      const d = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), decal);
      d.position.set(s * 1.285, 1.4, 0.8);
      d.rotation.y = s * Math.PI / 2;
      car.add(d);
    }
    bake(car);
    this.seatObject = new THREE.Object3D();
    this.seatObject.position.set(0.6, 2.9, 4.05);
    b.add(this.seatObject);
    // ---------- house ----------
    const house = new THREE.Group();
    house.position.copy(UPPER);
    house.userData.keep = true;
    b.add(house);
    this.house = house;
    const hs = new THREE.Group();
    house.add(hs);
    cyl(1.15, 1.15, 0.25, 24, dark, hs, 0, 0.1, 0);
    rbox(2.35, 0.9, 4.0, 0.08, paint, hs, -0.15, 0.7, -0.6);
    rbox(2.45, 1.15, 1.25, 0.12, paint, hs, 0, 0.75, -3.0); // counterweight
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.3), M.hazard);
    stripe.position.set(0, 0.7, -3.63);
    stripe.rotation.y = Math.PI;
    hs.add(stripe);
    this.winch = keep(cylX(0.42, 1.2, 16, dark, hs, -0.25, 1.45, -2.55));
    // level 3: flanges and a motor at both ends of the big drum
    this.winchMotors = extra(house);
    for (const s of [1, -1]) {
      cylX(0.9, 0.1, 24, M.paintBlue, this.winchMotors, -0.25 + s * 1.06, 1.77, -2.55);
      cylX(0.4, 0.34, 16, M.paintBlue, this.winchMotors, -0.25 + s * 1.25, 1.77, -2.55);
      for (let i = 0; i < 6; i++) cylX(0.07, 0.16, 8, M.paintBlue, this.winchMotors, -0.25 + s * 1.1, 1.77 + Math.sin(i * Math.PI / 3) * 0.68, -2.55 + Math.cos(i * Math.PI / 3) * 0.68);
    }
    bakeExtra(this.winchMotors);
    // operator cab (left of the boom)
    const oc = new THREE.Group();
    oc.position.set(0.95, 0.25, 0.65);
    hs.add(oc);
    box(0.92, 1.55, 1.7, M.glassDark, oc, 0, 0.78, 0);
    outside(rbox(0.98, 0.1, 1.76, 0.03, paint, oc, 0, 1.58, 0));
    for (const [x, z] of [[0.43, 0.82], [-0.43, 0.82], [0.43, -0.82], [-0.43, -0.82]]) outside(box(0.06, 1.55, 0.06, paint, oc, x, 0.78, z));
    box(0.96, 0.35, 1.74, paint, oc, 0, 0.17, 0);
    beacon(this, oc, 0, 1.72, -0.5);
    operatorCab(this, oc, 1.58, 0.88);
    box(0.5, 0.12, 0.5, M.seat, oc, 0, 0.5, -0.2);
    box(0.5, 0.6, 0.12, M.seat, oc, 0, 0.82, -0.45);
    // boom foot
    box(0.7, 0.9, 0.8, dark, hs, BOOM_FOOT.x, BOOM_FOOT.y - 0.45, BOOM_FOOT.z);
    bake(hs);
    this.opSeat = new THREE.Object3D();
    this.opSeat.position.set(0.95, 1.6, 0.75);
    house.add(this.opSeat);
    // ---------- boom ----------
    const boom = new THREE.Group();
    boom.position.copy(BOOM_FOOT);
    house.add(boom);
    this.boom = boom;
    this.sections = [];
    for (let i = 0; i <= SECTIONS; i++) {
      const sec = new THREE.Group();
      boom.add(sec);
      const [w, h] = SIZES[i];
      const len = BASE_LEN + (i ? 0.2 : 0);
      rbox(w, h, len, 0.08, paint, sec, 0, 0, len / 2 - (i ? 0.6 : 0.4));
      if (i === 0) {
        cylX(0.2, 1.0, 12, dark, sec, 0, -0.1, -0.2);
        const dec = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), decal);
        dec.position.set(w / 2 + 0.005, 0, 3.5);
        dec.rotation.y = Math.PI / 2;
        sec.add(dec);
      }
      this.sections.push(sec);
    }
    // Intermediate telescoping sleeve and its exposed locking collar.
    this.sleeve = keep(new THREE.Group());
    boom.add(this.sleeve);
    box(0.62, 0.67, BASE_LEN, M.steel, this.sleeve, 0, 0, BASE_LEN / 2);
    box(1.02, 1.12, 0.55, dark, this.sleeve, 0, 0, BASE_LEN - 0.15);
    this.sleeve.visible = false;
    // boom head with sheaves (on the last section)
    const head = new THREE.Group();
    this.sections[SECTIONS].add(head);
    head.position.set(0, 0, BASE_LEN - 0.4);
    box(0.5, 0.65, 0.7, dark, head, 0, 0, 0.2);
    cylX(0.34, 0.36, 18, M.steel, head, 0, 0.05, 0.55);
    this.head = head;
    this.tipObj = new THREE.Object3D();
    this.tipObj.position.set(0, -0.2, 0.75);
    head.add(this.tipObj);
    // luffing ram
    this.luffRam = new Ram(house, M, 0.17, 0.12);
    for (let i = 1; i <= SECTIONS; i++) this.sections[i].userData.keep = true;
    for (let i = SECTIONS; i >= 0; i--) bake(this.sections[i]);
    // ---------- hook block (in world space) ----------
    const hb = new THREE.Group();
    this.game.scene.add(hb);
    this.hookBlock = hb;
    box(0.5, 0.7, 0.32, paint, hb, 0, -0.1, 0);
    cylX(0.24, 0.36, 16, M.steel, hb, 0, 0.1, 0);
    const hookG = new THREE.TorusGeometry(0.17, 0.05, 8, 16, Math.PI * 1.5);
    const hk = mesh(hookG, M.steelDark, hb, 0, -0.7, 0);
    hk.rotation.y = Math.PI / 2;
    cyl(0.05, 0.05, 0.3, 8, M.steelDark, hb, 0, -0.42, 0);
    // ropes as thin boxes stretched each frame
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.6, metalness: 0.6 });
    const rg = new THREE.BoxGeometry(0.035, 0.035, 1);
    rg.translate(0, 0, 0.5);
    this.ropes = [mesh(rg, ropeMat, this.game.scene), mesh(rg, ropeMat, this.game.scene)];
    for (const r of this.ropes) r.castShadow = false;
    // slings from the hook to the load lugs
    const sg = new THREE.BoxGeometry(0.025, 0.025, 1);
    sg.translate(0, 0, 0.5);
    this.slings = [];
    for (let i = 0; i < 4; i++) {
      const m = mesh(sg, new THREE.MeshStandardMaterial({ color: 0xd8b21c, roughness: 0.7 }), this.game.scene);
      m.visible = false;
      m.castShadow = false;
      this.slings.push(m);
    }
    // a little ground marker under the hook
    const shadowRing = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 24), new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0.85, depthWrite: false }));
    shadowRing.rotation.x = -Math.PI / 2;
    shadowRing.visible = false;
    this.game.scene.add(shadowRing);
    this.hookMarker = shadowRing;
    bake(hb);
    bake(b);
  }

  // up in the operator's cab at work, the roof of the empty one down on the carrier stays on
  get cabShell() {
    return this.mode === 'work' ? this.house : this.body;
  }

  boomLen() {
    return BASE_LEN + this.ext;
  }

  applyBoom() {
    this.house.rotation.y = this.slew;
    this.boom.rotation.x = -this.luff;
    const per = this.ext / (SECTIONS + Number(this.sleeve.visible));
    for (let i = 1; i <= SECTIONS; i++) this.sections[i].position.z = per * i;
    if (this.sleeve.visible) {
      this.sleeve.position.z = per * SECTIONS;
      this.sections[SECTIONS].position.z = this.ext;
    }
  }

  setUpgradeVisuals({ winch = 0, boom = 0 }) {
    const size = Math.min(winch, 2), radius = 1 + size * 0.38;
    this.winch.scale.set(1 + size * 0.35, radius, radius);
    this.winch.position.y = 1.45 + size * 0.16;
    this.winchMotors.visible = winch > 2;
    this.sleeve.visible = boom > 0;
    this.applyBoom();
  }

  tipWorld(out = this._t) {
    return this.tipObj.getWorldPosition(out);
  }

  // horizontal distance from the slewing centre to the hook
  radius() {
    const c = this.toWorld(UPPER.x, UPPER.z);
    return Math.hypot(this.hook.x - c.x, this.hook.z - c.z);
  }

  get pivotZ() { return UPPER.z; }

  // m from the slewing centre the hook gets to with the telescope all the way out
  get maxReach() {
    return (BASE_LEN + 0.35 + SECTIONS * SEC_MAX + this.boomBoost - 1.9) * 0.97;
  }

  capacityAt(r) {
    const t = this.capacityTable;
    return clamp(t.k / Math.pow(Math.max(r, 2.5), t.p), 0.5, t.max);
  }

  setMode(m) {
    if (m === 'work' && Math.abs(this.speed) > 0.3) return;
    if (m === 'drive' && this.load) {
      this.tell(t('Set the load down before stowing the outriggers.'));
      return;
    }
    this.untell();
    this.mode = m;
    this.reach = null;
    this.simpleReady = false;
    this.outrigTarget = m === 'work' ? 1 : 0;
    this.game.audio?.play('outrigger', { pos: this.pos, volume: 0.8 });
    // the hook view only makes sense with the boom up
    if (m === 'drive' && this.game.active === this && this.game.rig.mode === 'hook') this.game.rig.mode = 'orbit';
  }

  enter() {
    super.enter();
    if (!this.hookInit) this.resetHook();
  }

  exit() {
    super.exit();
    this.untell();
  }

  // Help with the hook. It stays until its time is up or the player has done what it says (untell).
  tell(text) {
    this.told = text;
    this.game.hint?.(text);
  }

  // Takes that help off the screen; a hint from somewhere else that took its place stays.
  untell() {
    if (!this.told) return;
    this.game.hud?.clearHint?.(this.told);
    this.told = '';
  }

  resetHook() {
    this.root.updateMatrixWorld(true);
    const t = this.tipWorld();
    this.hook.set(t.x, t.y - this.ropeLen, t.z);
    this.hookVel.set(0, 0, 0);
    this._lastTip?.copy(t);
    this.hookInit = true;
  }

  // The outriggers reach well past the carrier, and so does the boom. Once raised, traffic fits under it.
  outline() {
    super.outline();
    this.outlineBox(1, BOOM_FOOT.x, 0.55, 0, this.luff < 0.1 ? BOOM_FOOT.z + BASE_LEN + this.ext + 0.6 : 0, this.slew, UPPER.z);
    if (this.outrig > 0) this._outline[0].hx = Math.max(this.plan.x, 1.6 + clamp(this.outrig * 1.6, 0, 1) * 2.05);
    return this._outline;
  }

  // Ready for the road: in drive mode with the outriggers in and the boom down on its rest.
  get folded() {
    return this.mode === 'drive' && !this.outrig && !this.luff && !this.ext && !this.slew;
  }

  // The crew folds the crane up where it stands. Returns false if there was nothing to do.
  fold() {
    if (this.folded || this.load) return false;
    this.place(this.pos.x, this.pos.z, this.heading); // down from its jacks
    this.resetTools();
    this.update(0, null); // everything is in place at once: the game stands still behind the result card
    return true;
  }

  resetTools() {
    const el = this.load;
    if (el) {
      el.pos.copy(el.bearer.pos);
      el.yaw = el.bearer.yaw;
      el.obj.position.copy(el.pos);
      el.obj.rotation.y = el.yaw;
      el.state = 'laydown';
      el.hooked = el.ghost.visible = false;
      el.plot.addCollider(el);
      this.load = null;
    }
    this.setMode('drive');
    for (const key in this.vel) this.vel[key] = 0;
    this.outrig = this.jackLift = this.slew = this.luff = this.ext = 0;
    this.ropeLen = 2;
    this.slotCheck = null;
    this.resting = this._wasResting = false;
    this.hang.x = this.hang.z = 0;
    this.freeLoad();
    this.applyBoom();
    this.resetHook();
  }

  update(dt, input) {
    this.baseUpdate(dt);
    let thr = 0, st = 0, brake = false;
    let slewIn = 0, luffIn = 0, extIn = 0, ropeIn = 0, rotIn = 0, hookMove = null;
    if (input) {
      if (input.consume('mode')) this.setMode(this.mode === 'drive' ? 'work' : 'drive');
      const mv = input.axis('move'), tl = input.axis('tool'), aux = input.axis('aux');
      if (this.mode === 'drive') {
        thr = mv.y;
        st = mv.x;
        brake = input.down('action') || input.fleetIndex != null;
      } else {
        if (this.controlScheme === 'simple') {
          hookMove = mv;
        } else {
          slewIn = -mv.x;
          luffIn = mv.y;
          extIn = tl.x;
        }
        ropeIn = -tl.y;
        rotIn = -aux.x;
        if (input.consume('action')) this.toggleHook();
      }
    }
    const working = this.outrig > 0.98;
    if (this.mode === 'work' || this.outrig > 0) brake = true;
    this.driveWheeled(dt, this.mode === 'drive' && this.outrig < 0.02 ? thr : 0, st, brake || !this.occupied);
    // outriggers
    this.outrig = approach(this.outrig, this.outrigTarget, dt / 3.2);
    for (const o of this.outriggers) {
      const ext = clamp(this.outrig * 1.6, 0, 1);
      const down = clamp(this.outrig * 1.6 - 0.6, 0, 1);
      o.beam.position.x = o.s * ext * 2.05;
      o.jack.position.y = 0;
      o.rod.position.y = -0.4 - down * 0.45;
      o.pad.position.y = -0.95 - down * 0.45;
    }
    this.jackLift = clamp(this.outrig * 1.6 - 0.6, 0, 1) * 0.12;
    // ---------- crane functions (only with outriggers down) ----------
    const v = this.vel;
    let r = this.radius();
    // a wall that keeps the load further out than the boom tip does not keep the winch from raising it
    if (this.held > 0) {
      const C = this.toWorld(UPPER.x, UPPER.z), tip = this.tipWorld();
      r = Math.min(r, Math.hypot(tip.x - C.x, tip.z - C.z));
    }
    const weight = this.load ? this.load.e.weight : 0;
    const cap = this.capacityAt(r);
    this.capacity = cap;
    this.utilization = weight / cap;
    this.overload = this.utilization >= 1;
    // LMI: no boom down, telescope out or hoist up while overloaded
    if (this.overload) {
      if (luffIn < 0) luffIn = 0;
      if (extIn > 0) extIn = 0;
      if (ropeIn < 0) ropeIn = 0;
    }
    const f = working ? 1 : 0;
    const maxExt = SECTIONS * SEC_MAX + this.boomBoost;
    v.rope = approach(v.rope, ropeIn * 2.6 * this.winchBoost * f, 5 * dt);
    if (this.controlScheme === 'simple' && this.mode === 'work') {
      if (working) this.simpleControl(dt, hookMove, maxExt);
      else this.reach = null;
    } else {
      this.reach = null;
      v.slew = approach(v.slew, slewIn * 0.26 * this.winchBoost * f, 0.35 * dt);
      v.luff = approach(v.luff, luffIn * 0.13 * f, 0.4 * dt);
      v.ext = approach(v.ext, extIn * 1.25 * f, 3 * dt);
      if (this.wall.x || this.wall.z) this.stopAtWall();
      this.slew += v.slew * dt;
      this.luff = clamp(this.luff + v.luff * dt, 0, 1.38);
      if (this.luff === 0 || this.luff === 1.38) v.luff = 0;
      this.ext = clamp(this.ext + v.ext * dt, 0, maxExt);
      if (this.ext === 0 || this.ext === maxExt) v.ext = 0;
    }
    // when stowed, the boom must be lowered and centred
    if (!working && this.outrig < 0.5) {
      this.slew = approach(this.slew, Math.round(this.slew / (Math.PI * 2)) * Math.PI * 2, 0.4 * dt);
      this.luff = approach(this.luff, 0, 0.2 * dt);
      this.ext = approach(this.ext, 0, 2 * dt);
      this.ropeLen = approach(this.ropeLen, 2.0, 2 * dt);
    }
    this.hydraulicDemand = Math.abs(v.slew) * 2 + Math.abs(v.luff) * 4 + Math.abs(v.ext) * 0.5 + Math.abs(v.rope) * 0.3;
    this.applyBoom();
    // body: levelled on the outriggers, otherwise on its wheels
    this._settle(dt);
    if (this.outrig > 0.6) {
      const k = clamp((this.outrig - 0.6) / 0.4, 0, 1);
      this.pitch *= 1 - k;
      this.roll *= 1 - k;
      this.y += this.jackLift;
    }
    this.applyTransform();
    this.updateWheels(dt);
    this.root.updateMatrixWorld(true);
    // luff ram
    this.boom.updateMatrix();
    this._a.set(-0.25, 0.55, 0.9);
    this._b.set(0, -0.5, 3.6).applyMatrix4(this.boom.matrix);
    this.luffRam.set(this._a, this._b.clone(), 1.9);
    // ---------- hook and load ----------
    this.ropeLen = clamp(this.ropeLen + v.rope * dt, 1.2, 40);
    this.updateHook(dt, rotIn);
    // no slack piling up while the hook rests on the ground or on a load: otherwise lifting
    // first has to wind in metres of loose rope and the hook seems stuck down there
    const tipNow = this.tipWorld();
    const slackMax = tipNow.distanceTo(this.hook) + 0.4;
    if (this.ropeLen > slackMax) {
      this.ropeLen = Math.max(1.2, slackMax);
      if (v.rope > 0) v.rope = 0;
    }
  }

  // Easy mode: steer the hook itself as seen from the operator's seat, wherever the camera looks: forward
  // and back along the boom, left and right around the crane. Slew, luff and telescope follow.
  simpleControl(dt, mv, maxExt) {
    const C = this.toWorld(UPPER.x, UPPER.z), tip = this.tipWorld();
    const tipR = Math.hypot(tip.x - C.x, tip.z - C.z);
    const sp = 3.2 * this.winchBoost;
    const Lmin = BASE_LEN + 0.35, Lmax = BASE_LEN + 0.35 + maxExt;
    let rMax = this.maxReach;
    // Never integrate the hook's swing or the sheave offset back into the target.
    if (this.overload) rMax = Math.min(rMax, this.reach ?? tipR);
    // the same pace sideways as outwards, but never faster than the slewing gear turns
    const prevS = this.slew;
    let r = clamp((this.reach ?? tipR) + (mv ? mv.y : 0) * sp * dt, 3.5, rMax);
    if (mv) this.slew -= mv.x * Math.min(sp / r, 0.3 * this.winchBoost) * dt;
    if (this.wall.x || this.wall.z) r = clamp(this.steerAlongWall(C, tipR, r, prevS, sp * dt * 0.6), 3.5, rMax);
    this.reach = r;
    // boom geometry for this radius: tip about 10.5 m above the pivot (clears a two-storey roof
    // with slings), so the hook never ends up 20 m in the air
    const rf = r + 1.9;
    const L = clamp(Math.hypot(rf, 10.5), Lmin, Lmax);
    const a = clamp(Math.acos(clamp(rf / L, 0, 1)), 0, 1.38);
    const v = this.vel;
    const prevL = this.luff, prevE = this.ext;
    const tipH0 = (BASE_LEN + this.ext) * Math.sin(this.luff);
    this.luff = approach(this.luff, a, 0.16 * dt);
    this.ext = approach(this.ext, clamp(L - Lmin, 0, maxExt), 1.6 * dt);
    // Also stop pending outward motion from a previous command.
    if (this.overload) {
      this.luff = Math.max(prevL, this.luff);
      this.ext = Math.min(prevE, this.ext);
    }
    // once the boom has swung up into its working pose the hook keeps its height while the
    // boom moves (the winch pays out or takes in); during set-up it rises with the boom
    const tipH1 = (BASE_LEN + this.ext) * Math.sin(this.luff);
    if (this.simpleReady) this.ropeLen = clamp(this.ropeLen + (tipH1 - tipH0), 1.2, 40);
    else if (Math.abs(this.luff - a) < 0.03 && Math.abs(this.ext - clamp(L - Lmin, 0, maxExt)) < 0.15) this.simpleReady = true;
    v.slew = (this.slew - prevS) / dt;
    v.luff = (this.luff - prevL) / dt;
    v.ext = (this.ext - prevE) / dt;
    // keep the target from running far ahead of the real boom
    this.reach = this.overload ? Math.min(r, tipR) : clamp(r, tipR - 3, tipR + 3);
  }

  // Easy mode while a wall holds the load back: the target gives up the part of its way that leads further
  // into the wall and keeps the part along it. A tip that was far ahead already comes back over the load, by
  // `back` m at most. Turns the crane and returns the reach.
  steerAlongWall(C, tipR, r, prevS, back) {
    const h = this.hook, wall = this.wall, a0 = this.heading + prevS, a1 = this.heading + this.slew;
    const sin = Math.sin(a0), cos = Math.cos(a0);
    // a target far ahead of the boom comes back first, to where the tip may still go
    let r0 = this.reach ?? tipR;
    for (const [n, slope, c, at] of [[wall.x, sin, C.x, h.x], [wall.z, cos, C.z, h.z]]) {
      const lead = (r0 - tipR) * slope * n, room = Math.max(0, SLANT - (c + tipR * slope - at) * n);
      if (n && lead > room) r0 = tipR + room / (slope * n);
    }
    r += r0 - (this.reach ?? tipR);
    const x0 = r0 * sin, z0 = r0 * cos;
    let x = r * Math.sin(a1), z = r * Math.cos(a1);
    if (wall.x) x -= wall.x * Math.max(0, (x - x0) * wall.x - Math.max(-back, SLANT - (C.x + x0 - h.x) * wall.x));
    if (wall.z) z -= wall.z * Math.max(0, (z - z0) * wall.z - Math.max(-back, SLANT - (C.z + z0 - h.z) * wall.z));
    this.slew = prevS + angleDiff(a0, Math.atan2(x, z));
    return Math.hypot(x, z);
  }

  // Manual controls while a wall holds the load back: no function pulls the boom tip further past it.
  stopAtWall() {
    const C = this.toWorld(UPPER.x, UPPER.z), tip = this.tipWorld(), h = this.hook, v = this.vel, L = this.boomLen();
    const dx = tip.x - C.x, dz = tip.z - C.z, R = Math.max(0.1, Math.hypot(dx, dz));
    for (const axis of ['x', 'z']) {
      const n = this.wall[axis];
      if (!n || (tip[axis] - h[axis]) * n < SLANT) continue;
      const out = (axis === 'x' ? dx : dz) * n / R, turn = (axis === 'x' ? dz : -dx) * n;
      if (v.slew * turn > 0) v.slew = 0;
      if (-L * Math.sin(this.luff) * v.luff * out > 0) v.luff = 0;
      if (v.ext * out > 0) v.ext = 0;
    }
  }

  freeLoad() {
    this.wall.x = this.wall.z = this.held = 0;
  }

  // May the load go where it was just put? `deep`: how deep it was in something before, `y`: its height then.
  fits(el, plot, deep, y) {
    const d = this.depthOf(el, plot);
    return d <= Math.max(0, deep) || (d <= Math.max(0, deep) + STEP_UP && el.pos.y + d - y <= MAX_CLIMB);
  }

  // Moves hook and load by (x, z) if they fit there.
  nudge(el, plot, deep, y, x, z) {
    const P = this.hook, px = P.x, pz = P.z;
    P.x += x;
    P.z += z;
    if (this.fits(this.hangLoad(el), plot, deep, y)) return true;
    P.x = px;
    P.z = pz;
    return false;
  }

  // The hook has swung from (x0, hookY, z0) to where it is now. A load that would run into something higher than a
  // small step stays on this side of it and slides along; the rope hangs at a slant until it is raised.
  holdBack(dt, el, plot, x0, z0, hookY) {
    const P = this.hook, V = this.hookVel, T = this.tipWorld(), wall = this.wall, y = el.pos.y;
    const mx = P.x - x0, mz = P.z - z0, wx = wall.x, wz = wall.z;
    const taut = P.distanceTo(T) > this.ropeLen - 0.02;
    wall.x = wall.z = 0;
    this.held = Math.max(0, this.held - dt);
    if (!plot) return;
    P.x = x0;
    P.z = z0;
    const deep = this.depthOf(this.hangLoad(el), plot);
    // in short steps, so that it stops close to the wall and never jumps over a thin one
    const n = Math.max(1, Math.ceil(Math.hypot(mx, mz) / 0.08)), sx = mx / n, sz = mz / n;
    const alongX = Math.abs(sx) > Math.abs(sz); // the longer part of the way goes first
    for (let i = 0; i < n; i++) {
      if (this.nudge(el, plot, deep, y, sx, sz)) continue;
      if (!alongX && !this.nudge(el, plot, deep, y, 0, sz)) wall.z = Math.sign(sz);
      if (!this.nudge(el, plot, deep, y, sx, 0)) wall.x = Math.sign(sx);
      if (alongX && !this.nudge(el, plot, deep, y, 0, sz)) wall.z = Math.sign(sz);
    }
    const hits = wall.x || wall.z;
    // still there until it gets past it, or the tip is back on this side
    if (this.held && !wall.x && (P.x - x0) * wx < 0.005 && (T.x - P.x) * wx > 0) wall.x = wx;
    if (this.held && !wall.z && (P.z - z0) * wz < 0.005 && (T.z - P.z) * wz > 0) wall.z = wz;
    if (!hits) return;
    // only the winch moves it up or down the wall, not the pull of the slanted rope: that pays out instead
    if (taut) {
      P.y = hookY - this.vel.rope * dt;
      this.ropeLen = Math.max(1.2, P.distanceTo(T));
      V.y = 0;
    }
    const hit = Math.max(V.x * wall.x, V.z * wall.z);
    if (V.x * wall.x > 0) V.x = 0;
    if (V.z * wall.z > 0) V.z = 0;
    if (!wx && !wz && hit > 0.25) this.game.audio?.play('bump', { pos: P, volume: clamp(hit * 0.15, 0.15, 0.4) });
    this.held = HELD_S;
  }

  updateHook(dt, rotIn) {
    if (!this.hookInit) this.resetHook();
    const T = this.tipWorld();
    const P = this.hook, V = this.hookVel;
    const x0 = P.x, z0 = P.z, hookY = P.y;
    const g = 9.81;
    V.y -= g * dt;
    // air drag and a touch of damping so the swing settles in a few seconds
    const dampK = this.load ? 0.35 : 0.5;
    V.multiplyScalar(1 - dampK * dt);
    // anti-sway: damp the hook's swing relative to the boom tip (strong in easy mode)
    const lt = this._lastTip || (this._lastTip = T.clone());
    let tvx = (T.x - lt.x) / Math.max(dt, 1e-4), tvz = (T.z - lt.z) / Math.max(dt, 1e-4);
    // a tip that comes back over a load at a wall does not push it away from there
    const wall = this.wall;
    if (this.load && tvx * wall.x < 0 && (T.x - P.x) * wall.x > 0) tvx = 0;
    if (this.load && tvz * wall.z < 0 && (T.z - P.z) * wall.z > 0) tvz = 0;
    lt.copy(T);
    // Approach critical damping for the current pendulum length.
    const critical = 2 * Math.sqrt(g / this.ropeLen);
    const sway = critical * (this.controlScheme === 'simple' ? 1 : 0.65);
    const blend = 1 - Math.exp(-sway * dt);
    V.x += (tvx - V.x) * blend;
    V.z += (tvz - V.z) * blend;
    P.addScaledVector(V, dt);
    // rope constraint
    const dx = P.x - T.x, dy = P.y - T.y, dz = P.z - T.z;
    const d = Math.hypot(dx, dy, dz);
    if (d > this.ropeLen) {
      const nx = dx / d, ny = dy / d, nz = dz / d;
      P.set(T.x + nx * this.ropeLen, T.y + ny * this.ropeLen, T.z + nz * this.ropeLen);
      const vr = V.x * nx + V.y * ny + V.z * nz;
      if (vr > 0) V.set(V.x - vr * nx, V.y - vr * ny, V.z - vr * nz);
    }
    // ground / support contact
    this.resting = false;
    const plot = this.game.jobs?.plotNear(P.x, P.z);
    const support = (x, z, ex) => (plot ? plot.supportAt(x, z, ex) : this.game.world.terrain.heightAt(x, z));
    if (this.load) {
      const el = this.load, y0 = el.pos.y;
      this.holdBack(dt, el, plot, x0, z0, hookY);
      // load yaw: Q/E rotator + ground crew alignment near the target
      this.loadYawVel = approach(this.loadYawVel, rotIn * 0.55, 1.5 * dt);
      if (this.loadYawVel) {
        const yaw = el.yaw, deep = this.depthOf(this.hangLoad(el), plot);
        el.yaw += this.loadYawVel * dt;
        if (!this.fits(this.hangLoad(el), plot, deep, y0)) {
          el.yaw = yaw;
          this.loadYawVel = 0;
          this.held = HELD_S;
        }
      }
      const s = el.slot, lug = lugAt(el, s);
      const hd = Math.hypot(P.x - lug.x, P.z - lug.z);
      const lowEnough = P.y - this.rigging - el.built.lift.y < s.y + 2.2;
      // the crew turns it on the way in, so it soon hangs the way its outline lies
      if (hd < 6 && Math.abs(rotIn) < 0.01) {
        let dyaw = angleDiff(el.yaw, s.yaw);
        if (el.e.kind === 'floor' || el.e.roof === 'flat') {
          const alt = angleDiff(el.yaw, s.yaw + Math.PI);
          if (Math.abs(alt) < Math.abs(dyaw)) dyaw = alt;
        }
        // not into a wall beside it: they wait until it hangs above or clear of it
        const yaw = el.yaw, deep = this.depthOf(this.hangLoad(el), plot);
        el.yaw += clamp(dyaw, -0.5 * dt, 0.5 * dt) * (hd < 1.5 ? 1.5 : 0.8);
        if (!this.fits(this.hangLoad(el), plot, deep, y0)) {
          el.yaw = yaw;
          this.held = HELD_S;
        }
        if (hd < 1.4 && lowEnough) {
          // taglines: the crew guides it the last bit
          V.x += ((lug.x - P.x) * 0.9 - V.x * 0.6) * dt;
          V.z += ((lug.z - P.z) * 0.9 - V.z * 0.6) * dt;
        }
      }
      // place the load under the hook
      // Hooked on from beside the lugs, it stays where it lies and swings under the hook once it has been
      // lifted off, as soon as no wall is in the way.
      const hang = this.hang, beside = Math.hypot(hang.x, hang.z);
      if (beside > 0 && this.liftFrom == null) {
        const k = Math.max(0, 1 - HANG_SPEED * dt / beside);
        this.hangLoad(el, k);
        if (this.depthOf(el, plot) < 0 && this.depthOf(el, plot, 0.35) < 0) { hang.x *= k; hang.z *= k; }
      }
      this.hangLoad(el);
      // feet against the ground / building
      const pen = this.depthOf(el, plot);
      if (pen > -0.01) {
        el.pos.y += Math.max(0, pen);
        P.y += Math.max(0, pen);
        if (V.y < 0) V.y = 0;
        V.x *= 1 - Math.min(1, 7 * dt);
        V.z *= 1 - Math.min(1, 7 * dt);
        this.resting = true;
        if (!this._wasResting && this._lastVy < -0.8) {
          this.game.audio?.play('panelDown', { pos: P, volume: 0.7 });
          this.game.dirt.impact(el.pos, Math.min(0.48, -this._lastVy * 0.18));
        }
      }
      if (this.liftFrom != null && !this.resting && el.pos.y > this.liftFrom + LIFTED_M) this.liftFrom = null;
      this._lastVy = V.y;
      this._wasResting = this.resting;
      el.obj.position.copy(el.pos);
      el.obj.rotation.y = el.yaw;
      // ghost feedback
      const chk = plot && el.plot === plot ? plot.checkSlot(el) : null;
      if (chk?.ok && !this.slotCheck?.ok && this.occupied && this.game.time >= (this.nextTick || 0)) {
        this.game.audio?.play('uiTick', { volume: 0.55 });
        this.nextTick = this.game.time + 0.6;
      }
      if (chk?.ok && !this.slotCheck?.ok) this.untell(); // from now on the prompt says to release it
      this.slotCheck = chk;
      if (el.ghost) {
        el.ghost.visible = true;
        const M = mats();
        const material = M[placementCue(chk).ghost];
        if (el.ghostMaterial !== material) {
          el.ghostMaterial = material;
          el.ghost.traverse((o) => { if (o.isMesh) o.material = material; });
        }
      }
    } else {
      const hb = support(P.x, P.z, null) + 0.75;
      if (P.y < hb) {
        P.y = hb;
        if (V.y < 0) V.y = 0;
        V.x *= 1 - Math.min(1, 6 * dt);
        V.z *= 1 - Math.min(1, 6 * dt);
        this.resting = true;
      }
      this.slotCheck = null;
    }
    // visuals: hook block, ropes, slings, marker
    const hbk = this.hookBlock;
    hbk.position.set(P.x, P.y + 0.45, P.z);
    hbk.rotation.y = this.load ? this.load.yaw : this.heading + this.slew;
    for (let i = 0; i < 2; i++) {
      const rp = this.ropes[i];
      const off = (i - 0.5) * 0.18;
      const ax = T.x + Math.cos(this.heading + this.slew) * off, az = T.z - Math.sin(this.heading + this.slew) * off;
      const bx = P.x + Math.cos(this.heading + this.slew) * off, by = P.y + 0.55, bz = P.z - Math.sin(this.heading + this.slew) * off;
      rp.position.set(ax, T.y, az);
      const len = Math.hypot(bx - ax, by - T.y, bz - az);
      rp.scale.set(1, 1, Math.max(0.01, len));
      rp.lookAt(bx, by, bz);
    }
    if (this.load) {
      const el = this.load, rig = el.built.rigging;
      const c = Math.cos(el.yaw), sn = Math.sin(el.yaw);
      for (let i = 0; i < 4; i++) {
        const sl = this.slings[i];
        if (i >= rig.length) { sl.visible = false; continue; }
        const [rx, ry, rz] = rig[i];
        const wx = el.pos.x + rx * c + rz * sn, wy = el.pos.y + ry, wz = el.pos.z - rx * sn + rz * c;
        sl.visible = true;
        sl.position.set(P.x, P.y - 0.7, P.z);
        sl.scale.set(1, 1, Math.max(0.01, Math.hypot(wx - P.x, wy - P.y + 0.7, wz - P.z)));
        sl.lookAt(wx, wy, wz);
      }
    } else for (const sl of this.slings) sl.visible = false;
    const showMarker = this.occupied && this.mode === 'work';
    this.hookMarker.visible = showMarker;
    if (showMarker) {
      const fit = this.slotCheck;
      const marker = this.hookMarker;
      marker.material.color.setHex(!this.load ? 0xffd54a : placementCue(fit).color);
      marker.material.depthTest = !fit?.ok;
      marker.renderOrder = fit?.ok ? 10 : 0;
      marker.scale.setScalar(fit?.ok ? 1.65 + 0.12 * Math.sin(this.game.time * 8) : 1);
      const gy = support(P.x, P.z, this.load);
      this.hookMarker.position.set(P.x, gy + 0.06, P.z);
    }
  }

  toggleHook() {
    const jobs = this.game.jobs;
    if (this.load) {
      // Snap within the slot tolerance. Elsewhere only unhook a supported load.
      const fit = this.load.plot?.checkSlot(this.load);
      if (!this.resting && !fit?.ok) {
        this.tell(fit?.heightHint || t('Lower the load until it rests, then release it.'));
        this.game.audio?.play('uiError', { volume: 0.5 });
        return;
      }
      const el = this.load;
      this.load = null;
      this.hang.x = this.hang.z = 0;
      this.freeLoad();
      this.slotCheck = null;
      el.hooked = false;
      this.untell();
      jobs?.onRelease(el, this);
      this.game.audio?.play('chain', { pos: this.hook, volume: 0.7 });
      return;
    }
    const el = jobs?.pickupCandidate(this.hook);
    if (!el) {
      this.tell(t('Bring the hook right above a lifting point (the steel lugs) to hook on.'));
      this.game.audio?.play('uiError', { volume: 0.5 });
      return;
    }
    this.untell();
    this.load = el;
    this.liftFrom = el.pos.y;
    el.state = 'hooked';
    el.hooked = true;
    // hang the element from the hook at its current height
    const lift = el.built.lift;
    this.rigging = clamp(this.hook.y - (el.pos.y + lift.y), 0.9, 2.4);
    this.hangFrom(el);
    this.loadYawVel = 0;
    this.game.audio?.play('chain', { pos: this.hook, volume: 0.8 });
    jobs?.onHook(el, this);
  }

  // Puts a load where the hook holds it; `k`: share of its distance beside the hook that is left.
  hangLoad(el, k = 1) {
    const { lift } = el.built, c = Math.cos(el.yaw), s = Math.sin(el.yaw), P = this.hook;
    el.pos.set(P.x + this.hang.x * k - lift.x * c - lift.z * s, P.y - this.rigging - lift.y, P.z + this.hang.z * k + lift.x * s - lift.z * c);
    return el;
  }

  // How deep the feet of a load are in the ground or the building. `air`: m around them that count as well.
  depthOf(el, plot, air = 0) {
    const c = Math.cos(el.yaw), s = Math.sin(el.yaw), T = this.game.world.terrain;
    let deepest = -Infinity;
    for (const [fx, fz] of el.built.feet) {
      const lx = fx + Math.sign(fx) * air, lz = fz + Math.sign(fz) * air;
      const x = el.pos.x + lx * c + lz * s, z = el.pos.z - lx * s + lz * c;
      deepest = Math.max(deepest, (plot ? plot.supportAt(x, z, el) : T.heightAt(x, z)) - el.pos.y);
    }
    // the feet of a flat slab stand just inside the walls it lies on: over its slot it rests at that height
    if (plot && el.plot === plot && plot.overSlot(el)) deepest = Math.max(deepest, el.slot.y - el.pos.y);
    return deepest;
  }

  // The load stays where it is, however far beside its lugs the hook is.
  hangFrom(el) {
    const lug = lugAt(el);
    this.hang.x = lug.x - this.hook.x;
    this.hang.z = lug.z - this.hook.z;
  }

  // Horizontal clearance keeps the orbit still throughout the vertical approach. With a load only its own
  // outline counts: while it is raised from the stack the view settles beside the boom again.
  nearLiftTarget() {
    const h = this.hook;
    if (this.load) {
      const s = this.load.slot, lug = lugAt(this.load, s);
      return Math.hypot(h.x - s.x, h.z - s.z) <= 1.5 || Math.hypot(h.x - lug.x, h.z - lug.z) <= 1.5;
    }
    const parts = this.game.jobs?.plotNear(h.x, h.z)?.elements;
    if (!parts) return false;
    for (let i = 0; i < parts.length; i++) {
      const el = parts[i];
      if (el.state !== 'laydown' && el.state !== 'free') continue;
      const lug = lugAt(el);
      if (Math.hypot(h.x - lug.x, h.z - lug.z) <= 1.5) return true;
    }
    return false;
  }

  // The lifting point Jobs.waypoint() marks: over the outline with a load, else on the next part. Both
  // stand still, so it is only worked out when another one is up.
  liftTarget() {
    let el = this.load;
    if (!el) {
      const parts = this.game.jobs?.plot?.elements;
      if (!parts) return null;
      for (let i = 0; i < parts.length; i++) {
        if (parts[i].state === 'laydown' || parts[i].state === 'free') { el = parts[i]; break; }
      }
    }
    const at = el && (this.load ? el.slot : el.pos);
    if (at !== this._destination) {
      this._destination = at;
      this._lug = at ? lugAt(el, at) : null;
    }
    return this._lug;
  }

  focus() {
    const f = super.focus();
    if (this.mode === 'work') {
      // centre the orbit camera between crane and hook
      f.pos = (this._fp || (this._fp = new THREE.Vector3())).set((this.pos.x + this.hook.x) / 2, Math.min(this.hook.y, this.pos.y + 6), (this.pos.z + this.hook.z) / 2);
      // while the outriggers go down the view may still find its place, however close the part is
      f.follow = this.outrig < 0.98 || !this.nearLiftTarget();
      f.lug = this.liftTarget();
      f.pivot = this.toWorld(0, this.pivotZ, this._pivot || (this._pivot = { x: 0, z: 0 }));
      f.height = 1;
      f.lift = this; // keep the hook and its load in sight instead of the chassis
      this.root.updateMatrixWorld(true);
      f.cab = { pos: this.opSeat.getWorldPosition(new THREE.Vector3()), quat: this.house.getWorldQuaternion(new THREE.Quaternion()) };
      f.cabYawHint = 0;
      f.cabPitchHint = 0.25;
    }
    const t = this.tipWorld(new THREE.Vector3());
    f.hook = { from: new THREE.Vector3(t.x, t.y - 0.6, t.z), at: new THREE.Vector3(this.hook.x, this.hook.y - 2, this.hook.z) };
    f.heading = this.heading + this.slew;
    return f;
  }

  hud() {
    return {
      speed: Math.abs(this.speed) * 3.6,
      mode: this.mode,
      outrig: this.outrig,
      radius: this.radius(),
      boom: this.boomLen(),
      luff: this.luff,
      hookH: this.hook.y - this.game.world.terrain.heightAt(this.hook.x, this.hook.z),
      load: this.load ? this.load.e.weight : 0,
      capacity: this.capacity || this.capacityAt(this.radius()),
      util: this.utilization,
      overload: this.overload,
      resting: this.resting,
      toLift: this.liftFrom != null,
      held: this.held > 0, // against a wall, too low to pass
      slot: this.slotCheck,
      rpm: this.rpm,
    };
  }

  serialize() {
    const el = this.load;
    const lift = el && {
      plot: el.plot.id, phase: el.plot.phaseIndex, index: el.plot.elements.indexOf(el),
      hook: this.hook.toArray(), velocity: this.hookVel.toArray(), rigging: this.rigging,
      pos: el.pos.toArray(), yaw: el.yaw, spin: this.loadYawVel, ready: this.simpleReady, from: this.liftFrom,
    };
    return { x: this.pos.x, z: this.pos.z, h: this.heading, sl: this.slew, lf: this.luff,
      ex: this.ext, rl: this.ropeLen, m: this.mode, lift };
  }

  // Jobs has already rebuilt the delivery. Reuse its mesh and skip pickup events.
  restoreLift(lift) {
    const plot = this.game.jobs.plot;
    if (!plot || plot.id !== lift.plot || plot.phaseIndex !== lift.phase ||
        !Number.isInteger(lift.index)) return;
    const el = plot.elements[lift.index];
    const phase = plot.phases[plot.phaseIndex];
    if (el?.state !== 'laydown' || phase?.id !== plot.state || !phase.elements.includes(el.e)) return;
    const vector = v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite);
    if (!vector(lift.hook) || !vector(lift.velocity) || !vector(lift.pos) ||
        ![lift.yaw, lift.spin, lift.rigging].every(Number.isFinite) ||
        lift.rigging < 0.9 || lift.rigging > 2.4) return;

    this.hook.fromArray(lift.hook);
    this.hookVel.fromArray(lift.velocity);
    this.rigging = lift.rigging;
    this.loadYawVel = lift.spin;
    this.simpleReady = !!lift.ready;
    this.load = el;
    // older saves do not tell: still at its place in the stack, it has not been lifted yet
    const { from, pos } = lift, moved = Math.hypot(pos[0] - el.pos.x, pos[2] - el.pos.z) > 0.5;
    this.liftFrom = from === null || Number.isFinite(from) ? from : moved ? null : el.pos.y;
    el.plot = plot;
    el.state = 'hooked';
    el.hooked = true;
    el.pos.fromArray(lift.pos);
    el.yaw = lift.yaw;
    this.hangFrom(el);
    el.obj.position.copy(el.pos);
    el.obj.rotation.y = el.yaw;
    this.game.jobs.prepareHook(el);
    this.slotCheck = plot.checkSlot(el);
  }
  restore(s) {
    super.restore(s);
    if (!s) return;
    this.slew = s.sl || 0;
    this.luff = s.lf || 0;
    this.ext = s.ex || 0;
    this.ropeLen = s.rl || 3.2;
    if (s.m === 'work') { this.mode = 'work'; this.outrig = this.outrigTarget = 1; }
    this.applyBoom();
    this.root.updateMatrixWorld(true);
    this.resetHook();
    if (s.m === 'work' && s.lift) this.restoreLift(s.lift);
  }
}
