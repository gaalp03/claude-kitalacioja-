// Csuklós, procedurálisan animált sportoló: két-csontos IK karok és lábak, futó ciklus, ugrás, fej követés.
// Kevés rajzolási hívás: végtagok és ízületek instancolva, törzs/nadrág/fej egy-egy mesh.
import * as THREE from 'three';
import { canvasTex, mergeGeos, mat, segmentMatrix, clamp } from './util.js';

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _d = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
const DEFAULT_POLE = new THREE.Vector3(0.4, -0.35, -0.3); // könyök irány: kifelé, fel, előre

/** Két-csontos IK: vállból (S) a célba (T), a könyök a pole felé hajlik. */
function ik(S, T, l1, l2, pole, outMid, outEnd) {
  _a.subVectors(T, S);
  let L = _a.length();
  const maxL = l1 + l2 - 1e-3;
  if (L < 1e-4) { _a.set(0, -1, 0); L = 1e-4; }
  _a.divideScalar(L);
  L = clamp(L, Math.abs(l1 - l2) + 0.02, maxL);
  outEnd.copy(S).addScaledVector(_a, L);
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  _b.subVectors(pole, S);
  _b.addScaledVector(_a, -_b.dot(_a));
  if (_b.lengthSq() < 1e-8) _b.set(0, 0, 1).addScaledVector(_a, -_a.z);
  _b.normalize();
  outMid.copy(S).addScaledVector(_a, x).addScaledVector(_b, h);
}

function jerseyTexture(base, accent, number) {
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    // oldalcsíkok
    g.fillStyle = accent;
    for (const x of [w * 0.25, w * 0.75]) g.fillRect(x - 14, 0, 28, h);
    g.fillRect(0, 0, w, 18);
    // szám elöl és hátul
    g.font = '900 120px system-ui, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 8;
    g.strokeStyle = accent;
    g.fillStyle = '#ffffff';
    for (const x of [w * 0.5, 0, w]) {
      g.strokeText(number, x, h * 0.52);
      g.fillText(number, x, h * 0.52);
    }
  });
}

export class Athlete {
  constructor(o = {}) {
    const skinCol = new THREE.Color(o.skin || 0xb97850);
    this.root = new THREE.Group();
    this.skinMat = new THREE.MeshStandardMaterial({ color: skinCol, roughness: 0.55 });
    const cyl = new THREE.CylinderGeometry(0.82, 1, 1, 10, 1);
    cyl.translate(0, 0.5, 0);
    this.limbs = new THREE.InstancedMesh(cyl, this.skinMat, 9);
    this.joints = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 10), this.skinMat, 10);
    // törzs (trikó)
    const prof = [[0.135, -0.03], [0.15, 0.04], [0.148, 0.14], [0.162, 0.26], [0.182, 0.36], [0.19, 0.43], [0.175, 0.49], [0.13, 0.535], [0.07, 0.555]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const torsoGeo = new THREE.LatheGeometry(prof, 20, Math.PI);
    torsoGeo.scale(1, 1, 0.66);
    const tex = jerseyTexture(o.jersey || '#e0463a', o.accent || '#ffffff', String(o.number || 7));
    this.torso = new THREE.Mesh(torsoGeo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65 }));
    // nadrág
    const sp = [[0.155, 0.06], [0.166, 0.0], [0.176, -0.12], [0.186, -0.25]].map(([r, y]) => new THREE.Vector2(r, y));
    const shortsGeo = new THREE.LatheGeometry(sp, 18);
    shortsGeo.scale(1, 1, 0.75);
    this.shorts = new THREE.Mesh(shortsGeo, new THREE.MeshStandardMaterial({ color: o.shorts || 0x1d2a44, roughness: 0.7, side: THREE.DoubleSide }));
    // fej: arc, haj, napszemüveg, fejpánt
    const head = [];
    head.push({ geo: new THREE.SphereGeometry(0.1, 18, 14), matrix: mat(0, 0, 0, 0, 0, 0, 0.92, 1.1, 1), color: skinCol.getHex() });
    head.push({ geo: new THREE.SphereGeometry(0.105, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), matrix: mat(0, 0.012, -0.008, -0.2, 0, 0, 0.95, 1.08, 1.04), color: o.hair || 0x24160c });
    head.push({ geo: new THREE.TorusGeometry(0.099, 0.012, 6, 24), matrix: mat(0, 0.045, -0.005, Math.PI / 2 - 0.15, 0, 0, 0.94, 1.02, 1), color: o.band || 0xffffff });
    head.push({ geo: new THREE.BoxGeometry(0.15, 0.032, 0.03), matrix: mat(0, 0.012, 0.088), color: 0x0b0b12 });
    for (const s of [-1, 1]) head.push({ geo: new THREE.SphereGeometry(0.03, 8, 6), matrix: mat(s * 0.04, 0.012, 0.094, 0, 0, 0, 1, 0.65, 0.5), color: 0x10131c });
    head.push({ geo: new THREE.ConeGeometry(0.016, 0.04, 6), matrix: mat(0, -0.012, 0.1, Math.PI / 2, 0, 0), color: skinCol.getHex() });
    for (const s of [-1, 1]) head.push({ geo: new THREE.SphereGeometry(0.022, 8, 6), matrix: mat(s * 0.092, 0, 0, 0, 0, 0, 0.5, 1, 0.8), color: skinCol.getHex() });
    this.head = new THREE.Mesh(mergeGeos(head), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 }));
    this.root.add(this.limbs, this.joints, this.torso, this.shorts, this.head);
    for (const m of [this.limbs, this.joints, this.torso, this.shorts, this.head]) {
      m.castShadow = true;
      m.frustumCulled = false;
    }
    // állapot
    this.crouch = 0.3;
    this.lean = 0.2;
    this.twist = 0;
    this.hand = [new THREE.Vector3(-0.22, 0.2, 0.3), new THREE.Vector3(0.22, 0.2, 0.3)];
    this.phase = 0;
    this.gait = 0;
    this.headYaw = 0;
    this.headPitch = 0;
    this.P = new THREE.Vector3();
    this.shoulderC = new THREE.Vector3();
    this.handWorld = [new THREE.Vector3(), new THREE.Vector3()];
    // munka vektorok
    this.v = Array.from({ length: 16 }, () => new THREE.Vector3());
    this.hip = [new THREE.Vector3(), new THREE.Vector3()];
    this.pole = new THREE.Vector3();
    this._tw = new THREE.Quaternion();
    this.armPole = DEFAULT_POLE.clone();
  }

  /**
   * s: { move: Vector2 (helyi sebesség x,z), jump, crouch, lean, hands: [V3,V3] (medence-relatív), look: V3|null (helyi),
   *      armsBusy, handRate, armPole: V3 (könyök irány: x kifelé, y fel, z előre) }
   */
  update(dt, s) {
    const k = 1 - Math.exp(-dt * 12);
    const kh = 1 - Math.exp(-dt * (s.handRate || 16));
    this.crouch += (s.crouch - this.crouch) * k;
    this.lean += (s.lean - this.lean) * k;
    for (let i = 0; i < 2; i++) this.hand[i].lerp(s.hands[i], kh);
    this.armPole.lerp(s.armPole || DEFAULT_POLE, k);
    const speed = s.move.length();
    const run = clamp(speed / 2.2, 0, 1);
    this.gait += (run - this.gait) * k;
    this.phase += dt * (3.0 + speed * 2.6);
    const air = s.jump > 0.03;
    const [P, U, F, Rt, C, S0, S1, E0, E1, H0, H1, K0, K1, A0, A1, N] = this.v;

    // medence + gerinc
    const bob = Math.abs(Math.sin(this.phase)) * 0.035 * this.gait;
    P.set(0, 0.98 - this.crouch * 0.36 + bob, 0);
    const lean = this.lean + this.gait * 0.12;
    U.set(0, Math.cos(lean), Math.sin(lean));
    F.set(0, -Math.sin(lean), Math.cos(lean));
    this.twist = Math.sin(this.phase) * 0.18 * this.gait;
    Rt.set(Math.cos(this.twist), 0, -Math.sin(this.twist));
    Rt.addScaledVector(U, -Rt.dot(U)).normalize();
    this.P.copy(P);
    C.copy(P).addScaledVector(U, 0.47);
    this.shoulderC.copy(C);
    S0.copy(C).addScaledVector(Rt, -0.205);
    S1.copy(C).addScaledVector(Rt, 0.205);
    N.copy(P).addScaledVector(U, 0.53);

    // karok: célok a medencéhez képest + futás közbeni lendítés
    const swing = Math.sin(this.phase) * this.gait;
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const T = i === 0 ? H0 : H1;
      T.copy(this.hand[i]).add(P);
      if (!s.armsBusy) {
        T.z += swing * side * -0.22;
        T.y += Math.abs(swing) * 0.06;
      }
      const S = i === 0 ? S0 : S1;
      const ap = this.armPole;
      const pole = _c.copy(S).addScaledVector(Rt, side * ap.x).addScaledVector(U, ap.y).addScaledVector(F, ap.z);
      ik(S, T, 0.3, 0.29, pole, i === 0 ? E0 : E1, T);
    }

    // lábak
    const stance = 0.16 + this.crouch * 0.1;
    const mdir = speed > 0.05 ? _d.set(s.move.x, 0, s.move.y).normalize() : _d.set(0, 0, 0);
    const amp = Math.min(0.42, speed * 0.17);
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const ph = this.phase + (i === 0 ? 0 : Math.PI);
      const A = i === 0 ? A0 : A1;
      A.set(side * stance, 0.075, (i === 0 ? 0.05 : -0.05) * (1 - this.gait));
      A.addScaledVector(mdir, Math.sin(ph) * amp);
      A.y += Math.max(0, Math.cos(ph)) * 0.16 * this.gait;
      if (air) { A.y += 0.12; A.z -= 0.08; }
      const hip = this.hip[i].copy(P).addScaledVector(Rt, side * 0.095).addScaledVector(U, -0.05);
      const pole = this.pole.copy(hip).addScaledVector(F, 0.6).addScaledVector(Rt, side * 0.08);
      ik(hip, A, 0.46, 0.45, pole, i === 0 ? K0 : K1, A);
    }

    // ---- mátrixok
    const L = this.limbs;
    L.setMatrixAt(0, segmentMatrix(S0, E0, 0.057, 0.057, _m));
    L.setMatrixAt(1, segmentMatrix(S1, E1, 0.057, 0.057, _m));
    L.setMatrixAt(2, segmentMatrix(E0, H0, 0.046, 0.046, _m));
    L.setMatrixAt(3, segmentMatrix(E1, H1, 0.046, 0.046, _m));
    L.setMatrixAt(4, segmentMatrix(this.hip[0], K0, 0.088, 0.088, _m));
    L.setMatrixAt(5, segmentMatrix(this.hip[1], K1, 0.088, 0.088, _m));
    L.setMatrixAt(6, segmentMatrix(K0, A0, 0.062, 0.062, _m));
    L.setMatrixAt(7, segmentMatrix(K1, A1, 0.062, 0.062, _m));
    L.setMatrixAt(8, segmentMatrix(_c.copy(N).addScaledVector(U, -0.04), _b.copy(N).addScaledVector(U, 0.08), 0.05, 0.05, _m));
    L.instanceMatrix.needsUpdate = true;

    const J = this.joints;
    const sph = (i, p, r, ry = r, rz = r, q = null) => {
      _s.set(r, ry, rz);
      _m.compose(p, q || _q.identity(), _s);
      J.setMatrixAt(i, _m);
    };
    sph(0, S0, 0.066);
    sph(1, S1, 0.066);
    sph(2, E0, 0.048);
    sph(3, E1, 0.048);
    sph(4, K0, 0.068);
    sph(5, K1, 0.068);
    // kezek a alkar irányában
    for (let i = 0; i < 2; i++) {
      const E = i === 0 ? E0 : E1, H = i === 0 ? H0 : H1;
      _a.subVectors(H, E).normalize();
      _q.setFromUnitVectors(UP, _a);
      const hp = _b.copy(H).addScaledVector(_a, 0.045);
      sph(6 + i, hp, 0.034, 0.07, 0.022, _q);
      this.handWorld[i].copy(hp);
    }
    // lábfejek előre
    for (let i = 0; i < 2; i++) {
      const A = i === 0 ? A0 : A1;
      _q.identity();
      sph(8 + i, _b.set(A.x, Math.max(0.035, A.y - 0.04), A.z + 0.06), 0.048, 0.035, 0.12, _q);
    }
    J.instanceMatrix.needsUpdate = true;

    // törzs
    _q.setFromUnitVectors(UP, U);
    this._tw.setFromAxisAngle(U, -this.twist * 0.6);
    this.torso.position.copy(P);
    this.torso.quaternion.copy(this._tw).multiply(_q);
    this.shorts.position.copy(P);
    this.shorts.quaternion.setFromAxisAngle(UP, 0);
    this.shorts.rotation.x = lean * 0.4;

    // fej: a célpont felé fordul
    const hc = _a.copy(N).addScaledVector(U, 0.15);
    let yaw = 0, pitch = 0;
    if (s.look) {
      _b.subVectors(s.look, hc);
      yaw = clamp(Math.atan2(_b.x, _b.z), -1.2, 1.2);
      pitch = clamp(-Math.atan2(_b.y, Math.hypot(_b.x, _b.z)), -0.7, 0.6);
    }
    this.headYaw += (yaw - this.headYaw) * k;
    this.headPitch += (pitch - this.headPitch) * k;
    this.head.position.copy(hc);
    this.head.rotation.set(this.headPitch + lean * 0.3, this.headYaw, 0, 'YXZ');
  }
}
