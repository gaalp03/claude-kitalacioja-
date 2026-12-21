// Labda fizika: gravitáció, légellenállás, háló ütközés, előrejelzés, ütés-megoldó
import * as THREE from 'three';
import { BALL_R, GRAVITY, DRAG_K } from './config.js';

const _tmp = new THREE.Vector3();
const _q = new THREE.Vector3();

/** Egy integrációs lépés (félig implicit Euler). */
export function stepBall(pos, vel, dt) {
  const k = DRAG_K * Math.hypot(vel.x, vel.y, vel.z);
  vel.x -= vel.x * k * dt;
  vel.z -= vel.z * k * dt;
  vel.y -= (GRAVITY + vel.y * k) * dt;
  pos.x += vel.x * dt;
  pos.y += vel.y * dt;
  pos.z += vel.z * dt;
}

/**
 * Háló ütközés. A háló a z=0 síkban van, x∈[-hw,hw], y∈[bottom,top].
 * Visszaadja az ütközési sebességet (0 ha nincs ütközés).
 */
export function collideNet(pos, vel, net) {
  const qx = Math.max(-net.hw, Math.min(net.hw, pos.x));
  const qy = Math.max(net.bottom, Math.min(net.top, pos.y));
  const dx = pos.x - qx, dy = pos.y - qy, dz = pos.z;
  const d2 = dx * dx + dy * dy + dz * dz;
  if (d2 >= BALL_R * BALL_R) return 0;
  let d = Math.sqrt(d2);
  let nx, ny, nz;
  if (d < 1e-5) {
    nx = 0; ny = 0; nz = vel.z > 0 ? -1 : 1; d = 0;
  } else {
    nx = dx / d; ny = dy / d; nz = dz / d;
  }
  pos.x = qx + nx * BALL_R;
  pos.y = qy + ny * BALL_R;
  pos.z = nz * BALL_R;
  const vn = vel.x * nx + vel.y * ny + vel.z * nz;
  if (vn >= 0) return 0;
  const onTape = qy >= net.top - 1e-4 && ny > 0.2;
  const e = onTape ? 0.35 : 0.1;       // felső szalag pattanósabb, a háló puha
  const tangentKeep = onTape ? 0.85 : 0.55;
  // érintő irányú komponens csillapítása
  const tx = vel.x - vn * nx, ty = vel.y - vn * ny, tz = vel.z - vn * nz;
  vel.x = tx * tangentKeep - e * vn * nx;
  vel.y = ty * tangentKeep - e * vn * ny;
  vel.z = tz * tangentKeep - e * vn * nz;
  return -vn;
}

/**
 * Röppálya szimuláció. cb(t, pos, vel) minden lépésben; ha true-t ad vissza, megáll.
 * Visszaadja a földet érés adatait.
 */
export function simulate(p0, v0, { net = null, maxT = 5, dt = 1 / 120, cb = null } = {}) {
  const pos = p0.clone();
  const vel = v0.clone();
  let t = 0;
  let prevZ = pos.z;
  const out = { landed: false, t: maxT, pos: null, cross: null };
  while (t < maxT) {
    stepBall(pos, vel, dt);
    t += dt;
    if (net) collideNet(pos, vel, net);
    if (!out.cross && Math.sign(pos.z) !== Math.sign(prevZ) && prevZ !== 0) {
      out.cross = { t, pos: pos.clone() };
    }
    prevZ = pos.z;
    if (cb && cb(t, pos, vel)) { out.t = t; out.pos = pos.clone(); out.vel = vel.clone(); return out; }
    if (pos.y <= BALL_R) {
      out.landed = true; out.t = t; out.pos = pos.clone(); out.pos.y = BALL_R; out.vel = vel.clone();
      return out;
    }
  }
  out.pos = pos.clone();
  out.vel = vel.clone();
  return out;
}

/** Hol éri el a labda a talajt. */
export function predictLanding(pos, vel, net) {
  return simulate(pos, vel, { net, maxT: 6 });
}

/** Pozíció t idő múlva (háló nélkül). */
export function positionAt(p0, v0, T, dt = 1 / 240) {
  const pos = p0.clone();
  const vel = v0.clone();
  let t = 0;
  while (t + dt <= T) { stepBall(pos, vel, dt); t += dt; }
  if (T - t > 1e-6) stepBall(pos, vel, T - t);
  return pos;
}

/**
 * Kiszámolja azt a kezdősebességet, amivel a labda `from`-ból indulva T idő múlva `target`-ben lesz
 * (légellenállással). Iteratív lövéses módszer.
 */
export function solveShot(from, target, T) {
  const v = new THREE.Vector3(
    (target.x - from.x) / T,
    (target.y - from.y + 0.5 * GRAVITY * T * T) / T,
    (target.z - from.z) / T,
  );
  for (let i = 0; i < 10; i++) {
    const p = positionAt(from, v, T, 1 / 180);
    _tmp.subVectors(target, p);
    if (_tmp.lengthSq() < 1e-4) break;
    v.addScaledVector(_tmp, 1.05 / T);
  }
  return v;
}

/** Repülési idő adott csúcsmagassághoz (közelítés, légellenállás nélkül). */
export function flightTimeForApex(y0, y1, apex) {
  const H = Math.max(apex, y0 + 0.05, y1 + 0.05);
  return Math.sqrt((2 * (H - y0)) / GRAVITY) + Math.sqrt((2 * (H - y1)) / GRAVITY);
}

/**
 * Lövés a háló fölött: T-t addig növeli, amíg a labda átjut a háló fölött (margin-nal).
 */
export function solveOverNet(from, target, T, netTop, margin = 0.12, maxT = 3.2) {
  let t = T;
  let v = solveShot(from, target, t);
  for (let i = 0; i < 14; i++) {
    const h = heightAtNet(from, v);
    if (h === null || h > netTop + BALL_R + margin) return { v, T: t };
    t += 0.08;
    if (t > maxT) break;
    v = solveShot(from, target, t);
  }
  return { v, T: t };
}

/** Milyen magasan van a labda, amikor átlépi a z=0 síkot (null ha nem lépi át). */
export function heightAtNet(from, v) {
  if (Math.abs(v.z) < 1e-4) return null;
  const pos = from.clone();
  const vel = v.clone();
  const dt = 1 / 240;
  const s0 = Math.sign(pos.z);
  for (let t = 0; t < 4; t += dt) {
    stepBall(pos, vel, dt);
    if (Math.sign(pos.z) !== s0) return pos.y;
    if (pos.y < 0) return null;
  }
  return null;
}

/** Legközelebbi pont egy szakaszon. */
export function closestOnSegment(p, a, b, out) {
  _q.subVectors(b, a);
  const len2 = _q.lengthSq();
  let t = len2 > 1e-9 ? _tmp.subVectors(p, a).dot(_q) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return out.copy(a).addScaledVector(_q, t);
}
