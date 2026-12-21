// Játékos bemenet: VR kontrollerek / kézkövetés, ütközők (tenyér + alkar), sebesség, haptika, középre állítás
import * as THREE from 'three';

const HAND_JOINTS = [
  'wrist', 'thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip',
  'index-finger-metacarpal', 'index-finger-phalanx-proximal', 'index-finger-phalanx-intermediate', 'index-finger-phalanx-distal', 'index-finger-tip',
  'middle-finger-metacarpal', 'middle-finger-phalanx-proximal', 'middle-finger-phalanx-intermediate', 'middle-finger-phalanx-distal', 'middle-finger-tip',
  'ring-finger-metacarpal', 'ring-finger-phalanx-proximal', 'ring-finger-phalanx-intermediate', 'ring-finger-phalanx-distal', 'ring-finger-tip',
  'pinky-finger-metacarpal', 'pinky-finger-phalanx-proximal', 'pinky-finger-phalanx-intermediate', 'pinky-finger-phalanx-distal', 'pinky-finger-tip',
];

const FOREARM_LEN = 0.27;
const UP = new THREE.Vector3(0, 1, 0);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();

class HandState {
  constructor(index) {
    this.index = index;
    this.handedness = 'none';
    this.source = null;
    this.connected = false;
    this.isHand = false;
    this.active = false;          // van érvényes póz ebben a frame-ben
    this.palm = new THREE.Vector3();
    this.palmPrev = new THREE.Vector3();
    this.elbow = new THREE.Vector3();
    this.elbowPrev = new THREE.Vector3();
    this.wrist = new THREE.Vector3();
    this.vel = new THREE.Vector3();     // tenyér sebesség (valós m/s, világ)
    this.elbowVel = new THREE.Vector3();
    this.hist = [];                     // [{p, t}]
    this.ehist = [];
    this.squeezing = false;
    this.selecting = false;
    this.buttonsPrev = [];
    this.fresh = true;
  }
}

export class PlayerInput {
  constructor(renderer, scene, camera, rig) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.rig = rig;
    this.hands = [new HandState(0), new HandState(1)];
    this.listeners = {};
    this.head = new THREE.Vector3(0, 1.65, 1.5);
    this.headPrev = new THREE.Vector3();
    this.fwd = new THREE.Vector3(0, 0, -1);
    this.right = new THREE.Vector3(1, 0, 0);
    this.platform = { active: false, normal: new THREE.Vector3(0, 1, 0) };
    this.setPose = false;
    this.time = 0;
    this.skinMat = new THREE.MeshStandardMaterial({ color: 0xe0ac8a, roughness: 0.7 });
    this.gloveMat = new THREE.MeshStandardMaterial({ color: 0x2c6fe0, roughness: 0.6 });
    this.sleeveMat = new THREE.MeshStandardMaterial({ color: 0xe0ac8a, roughness: 0.8, transparent: true, opacity: 0.55 });

    for (let i = 0; i < 2; i++) this.setupXRHand(i);
  }

  on(name, fn) { (this.listeners[name] ||= []).push(fn); }
  emit(name, ...args) { (this.listeners[name] || []).forEach((f) => f(...args)); }

  setupXRHand(i) {
    const r = this.renderer;
    const h = this.hands[i];
    const controller = r.xr.getController(i);
    const grip = r.xr.getControllerGrip(i);
    const hand = r.xr.getHand(i);
    this.rig.add(controller, grip, hand);
    h.controller = controller;
    h.grip = grip;
    h.handObj = hand;

    // kesztyű (kontroller módban)
    const glove = new THREE.Group();
    const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), this.gloveMat);
    palm.scale.set(0.028, 0.06, 0.045);
    palm.position.set(0, -0.015, 0);
    glove.add(palm);
    const fingers = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), this.gloveMat);
    fingers.scale.set(0.03, 0.035, 0.045);
    fingers.position.set(0, -0.065, 0);
    glove.add(fingers);
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.035, 2, 6), this.gloveMat);
    thumb.position.set(0, -0.01, -0.05);
    thumb.rotation.x = Math.PI / 2;
    glove.add(thumb);
    glove.visible = false;
    grip.add(glove);
    h.glove = glove;

    // alkar (világtérben pozícionálva)
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, 1, 10, 1, true), this.sleeveMat);
    sleeve.visible = false;
    this.scene.add(sleeve);
    h.sleeve = sleeve;

    // kézkövetés ízületek
    const joints = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), this.skinMat, HAND_JOINTS.length);
    joints.frustumCulled = false;
    joints.visible = false;
    this.scene.add(joints);
    h.jointMesh = joints;

    // lézer (menühöz)
    const laserGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, -1)]);
    const laser = new THREE.Line(laserGeo, new THREE.LineBasicMaterial({ color: 0x66ccff, transparent: true, opacity: 0.8 }));
    laser.scale.z = 3;
    laser.visible = false;
    controller.add(laser);
    h.laser = laser;

    controller.addEventListener('connected', (e) => {
      h.source = e.data;
      h.handedness = e.data.handedness || 'none';
      h.connected = true;
      h.isHand = !!e.data.hand;
      h.fresh = true;
    });
    controller.addEventListener('disconnected', () => {
      h.connected = false;
      h.source = null;
      h.active = false;
      glove.visible = false;
      sleeve.visible = false;
      joints.visible = false;
      laser.visible = false;
    });
    controller.addEventListener('selectstart', () => { h.selecting = true; this.emit('selectstart', h); });
    controller.addEventListener('selectend', () => { h.selecting = false; this.emit('selectend', h); });
    controller.addEventListener('squeezestart', () => { h.squeezing = true; this.emit('squeezestart', h); });
    controller.addEventListener('squeezeend', () => { h.squeezing = false; this.emit('squeezeend', h); });
  }

  /** Fej pozíció/irány frissítése (világtér). */
  updateHead() {
    this.camera.updateMatrixWorld(true);
    this.camera.getWorldPosition(this.head);
    this.camera.getWorldDirection(this.fwd);
    this.fwd.y = 0;
    if (this.fwd.lengthSq() < 1e-6) this.fwd.set(0, 0, -1);
    this.fwd.normalize();
    this.right.set(-this.fwd.z, 0, this.fwd.x);
  }

  shoulder(side, out) {
    return out.copy(this.head).addScaledVector(UP, -0.26).addScaledVector(this.right, side * 0.18).addScaledVector(this.fwd, -0.06);
  }

  /** Minden frame elején: kézpozíciók, sebességek, testtartás. */
  update(dt, xrActive, settings) {
    this.time += dt;
    this.updateHead();
    for (const h of this.hands) {
      h.palmPrev.copy(h.palm);
      h.elbowPrev.copy(h.elbow);
      h.active = false;
      if (!xrActive || !h.connected) { h.glove.visible = false; h.sleeve.visible = false; h.jointMesh.visible = false; continue; }

      let ok = false;
      if (h.isHand && h.handObj.joints && h.handObj.joints['wrist'] && h.handObj.joints['wrist'].visible) {
        const J = h.handObj.joints;
        J['wrist'].getWorldPosition(h.wrist);
        const mid = J['middle-finger-metacarpal'] || J['wrist'];
        mid.getWorldPosition(h.palm);
        // ízület gömbök
        let k = 0;
        for (const name of HAND_JOINTS) {
          const j = J[name];
          if (j) {
            j.updateWorldMatrix(true, false);
            const r = Math.max(0.006, (j.jointRadius || 0.008));
            _m.copy(j.matrixWorld).scale(_v.set(r, r, r));
            h.jointMesh.setMatrixAt(k, _m);
          }
          k++;
        }
        h.jointMesh.instanceMatrix.needsUpdate = true;
        h.jointMesh.visible = true;
        h.glove.visible = false;
        ok = true;
      } else if (!h.isHand && h.grip.visible !== false) {
        h.grip.updateWorldMatrix(true, false);
        h.grip.getWorldPosition(h.palm);
        h.wrist.copy(h.palm);
        h.glove.visible = true;
        h.jointMesh.visible = false;
        ok = true;
      }
      if (!ok) { h.glove.visible = false; h.sleeve.visible = false; h.jointMesh.visible = false; continue; }
      h.active = true;

      // alkar / könyök becslés a váll felől
      let side = h.handedness === 'left' ? -1 : h.handedness === 'right' ? 1 : Math.sign(_v.subVectors(h.palm, this.head).dot(this.right)) || 1;
      const sh = this.shoulder(side, _v2);
      const start = h.isHand ? h.wrist : h.palm;
      _v.subVectors(sh, start);
      const dist = _v.length();
      _v.normalize();
      h.elbow.copy(start).addScaledVector(_v, FOREARM_LEN);
      if (dist < 0.52) {
        h.elbow.y -= (0.52 - dist) * 0.9;
        _v.subVectors(h.elbow, start).setLength(FOREARM_LEN);
        h.elbow.copy(start).add(_v);
      }

      // sebesség (véges különbség, 2 frame ablak)
      const t = this.time;
      if (h.fresh) { h.hist.length = 0; h.ehist.length = 0; h.palmPrev.copy(h.palm); h.elbowPrev.copy(h.elbow); h.vel.set(0, 0, 0); h.elbowVel.set(0, 0, 0); h.fresh = false; }
      h.hist.push({ p: h.palm.clone(), t });
      h.ehist.push({ p: h.elbow.clone(), t });
      while (h.hist.length > 3) h.hist.shift();
      while (h.ehist.length > 3) h.ehist.shift();
      if (h.hist.length >= 2) {
        const a = h.hist[0], b = h.hist[h.hist.length - 1];
        const ddt = Math.max(1e-3, b.t - a.t);
        h.vel.subVectors(b.p, a.p).divideScalar(ddt);
        const ea = h.ehist[0], eb = h.ehist[h.ehist.length - 1];
        h.elbowVel.subVectors(eb.p, ea.p).divideScalar(ddt);
      }
      // pózból jövő sebesség, ha a rendszer adja (pontosabb)
      if (!h.isHand && h.grip.hasLinearVelocity && h.grip.linearVelocity) {
        this.rig.getWorldQuaternion(_q);
        _v.copy(h.grip.linearVelocity).applyQuaternion(_q);
        h.vel.lerp(_v, 0.6);
      }

      // alkar megjelenítés
      _v.subVectors(h.elbow, start);
      const len = _v.length();
      h.sleeve.position.copy(start).addScaledVector(_v, 0.5);
      h.sleeve.quaternion.setFromUnitVectors(UP, _v.normalize());
      h.sleeve.scale.set(1, len, 1);
      h.sleeve.visible = true;
    }

    // testtartás felismerés: alkar-alátét (alás) és kosárérintés (feladás)
    const [a, b] = this.hands;
    this.platform.active = false;
    this.setPose = false;
    if (a.active && b.active) {
      const sep = a.palm.distanceTo(b.palm);
      const lowY = this.head.y - 0.25;
      if (sep < 0.24 && a.palm.y < lowY && b.palm.y < lowY) {
        // alkar irány átlaga (kéz → könyök)
        _v.subVectors(a.elbow, a.palm).add(_v2.subVectors(b.elbow, b.palm)).normalize();
        const n = this.platform.normal.crossVectors(this.right, _v).normalize();
        if (n.y < 0) n.negate();
        this.platform.active = true;
      } else if (sep < 0.45 && a.palm.y > this.head.y - 0.08 && b.palm.y > this.head.y - 0.08) {
        this.setPose = true;
      }
    }

    // gombok (menü, középre állítás, joystick)
    for (const h of this.hands) {
      const gp = h.source && h.source.gamepad;
      if (!gp || !xrActive) continue;
      const pressed = gp.buttons.map((bt) => bt.pressed);
      const was = h.buttonsPrev;
      const edge = (i) => pressed[i] && !was[i];
      if (edge(4) || edge(5)) this.emit('menu', h);
      if (edge(3)) this.emit('recenter', h);
      h.buttonsPrev = pressed;
      if (settings.locomotion && gp.axes.length >= 4) {
        const ax = gp.axes[2], ay = gp.axes[3];
        if (Math.hypot(ax, ay) > 0.2) {
          const speed = 2.2 * dt;
          this.rig.position.addScaledVector(this.right, ax * speed).addScaledVector(this.fwd, -ay * speed);
        }
      }
    }
  }

  /** A játékos fejét a megadott pontra helyezi, a háló (−Z) felé fordítva. */
  recenter(target, anchorLocal = null) {
    this.camera.updateMatrixWorld(true);
    // fej pozíció (vagy a játéktér közepe) a rig koordinátarendszerében
    const local = anchorLocal ? anchorLocal.clone() : this.camera.position.clone();
    const fwdLocal = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    const yawLocal = Math.atan2(-fwdLocal.x, -fwdLocal.z);
    const rot = -yawLocal;
    this.rig.rotation.set(0, rot, 0);
    const rotated = new THREE.Vector3(local.x, 0, local.z).applyAxisAngle(UP, rot);
    this.rig.position.set(target.x - rotated.x, this.floorOffset || 0, target.z - rotated.z);
    this.rig.updateMatrixWorld(true);
    for (const h of this.hands) h.fresh = true;
  }

  setLaser(visible) {
    for (const h of this.hands) h.laser.visible = visible && h.connected && !!h.source && h.source.targetRayMode === 'tracked-pointer';
  }

  pulse(h, intensity = 0.6, ms = 60) {
    const gp = h && h.source && h.source.gamepad;
    if (!gp) return;
    try {
      if (gp.hapticActuators && gp.hapticActuators[0] && gp.hapticActuators[0].pulse) gp.hapticActuators[0].pulse(intensity, ms);
      else if (gp.vibrationActuator && gp.vibrationActuator.playEffect) {
        gp.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: intensity, weakMagnitude: intensity });
      }
    } catch { /* nem támogatott */ }
  }

  /** Aktív kezek listája. */
  activeHands() { return this.hands.filter((h) => h.active); }
}

/** Asztali (nem VR) vezérlés: egér nézelődés, WASD mozgás, kattintás = ütés. */
export class DesktopControls {
  constructor(dom, rig, camera) {
    this.dom = dom;
    this.rig = rig;
    this.camera = camera;
    this.yaw = 0;
    this.pitch = -0.35;
    this.keys = {};
    this.enabled = false;
    this.listeners = {};
    this.locked = false;
    camera.position.set(0, 1.65, 0);
    camera.rotation.order = 'YXZ';

    window.addEventListener('keydown', (e) => {
      if (!this.enabled) return;
      this.keys[e.code] = true;
      if (e.code === 'Space') { this.emit('bump'); e.preventDefault(); }
      if (e.code === 'KeyE') this.emit('serve');
      if (e.code === 'KeyF') this.emit('set');
      if (e.code === 'Escape' || e.code === 'KeyM') this.emit('menu');
    });
    window.addEventListener('keyup', (e) => { this.keys[e.code] = false; });
    dom.addEventListener('mousedown', (e) => {
      if (!this.enabled) return;
      if (!this.locked) { this.emit('click', e); return; }
      if (e.button === 0) this.emit('hit');
      if (e.button === 2) this.emit('bump');
    });
    dom.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => { this.locked = document.pointerLockElement === dom; });
    document.addEventListener('mousemove', (e) => {
      if (!this.enabled) return;
      if (this.locked) {
        this.yaw -= e.movementX * 0.0022;
        this.pitch -= e.movementY * 0.0022;
        this.pitch = Math.max(-1.3, Math.min(1.3, this.pitch));
      }
      this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });
  }

  on(name, fn) { (this.listeners[name] ||= []).push(fn); }
  emit(name, ...a) { (this.listeners[name] || []).forEach((f) => f(...a)); }

  lock() { if (!this.locked && this.dom.requestPointerLock) this.dom.requestPointerLock(); }
  unlock() { if (this.locked) document.exitPointerLock(); }

  update(dt) {
    if (!this.enabled) return;
    this.camera.rotation.set(this.pitch, this.yaw, 0);
    const speed = (this.keys.ShiftLeft ? 4.5 : 3.0) * dt;
    const f = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const r = new THREE.Vector3(-f.z, 0, f.x);
    if (this.keys.KeyW || this.keys.ArrowUp) this.rig.position.addScaledVector(f, speed);
    if (this.keys.KeyS || this.keys.ArrowDown) this.rig.position.addScaledVector(f, -speed);
    if (this.keys.KeyA || this.keys.ArrowLeft) this.rig.position.addScaledVector(r, -speed);
    if (this.keys.KeyD || this.keys.ArrowRight) this.rig.position.addScaledVector(r, speed);
  }
}
