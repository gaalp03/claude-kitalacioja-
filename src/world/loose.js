// Cones, barriers and cable reels that machines knock over. A piece stays part of the merged mesh of its
// plot (see bake() in geo.js) and only its own vertices are rewritten while it moves, so a knocked piece
// costs no draw call and one at rest costs nothing. Nothing here ever blocks a machine, the crew or a pit:
// pieces only give way. Positions are not saved, a reload stands everything up again.
import * as THREE from 'three';
import { clamp, makeRng, wrapAngle } from '../core/util.js';
import { dustColor } from '../game/dirt.js';

const G = 9.81;
const REST = 3.4; // s after the last push at which a piece lies still, whatever it was doing
const KNOCK_GAP = 0.15; // s between two sounds
const MACHINE_TOP = 2.6; // m above the ground a machine reaches as far as flying pieces are concerned
const STEP = 0.4; // m a piece may be lifted at once; more is a wall
const BUMPER = 0.6; // m above the ground a machine hits things

// Rim of a cable reel: both discs, the lower half only, since it always stands on it.
const REEL_R = 0.57, REEL_W = 0.42;
const rim = [];
for (const z of [-REEL_W, REEL_W]) for (let i = 0; i <= 6; i++) {
  const a = Math.PI * (1 + i / 6);
  rim.push([Math.cos(a) * REEL_R, REEL_R + Math.sin(a) * REEL_R, z]);
}
// com: height of the centre of mass, k2: squared radius of gyration, r: reach from the centre,
// body: radius against walls, top: height when upright, hull: the points that touch the ground
export const LOOSE = {
  cone: { com: 0.2, k2: 0.06, r: 0.56, body: 0.22, top: 0.73, hull: [[0.21, 0, 0.21], [-0.21, 0, 0.21], [0.21, 0, -0.21], [-0.21, 0, -0.21], [0, 0.73, 0]] },
  barrier: {
    com: 0.7, k2: 0.4, r: 1.6, body: 0.6, top: 1.75,
    hull: [[-0.98, 0, 0.36], [0.98, 0, 0.36], [-0.98, 0, -0.36], [0.98, 0, -0.36], [0, 0, 0], [-1.3, 0.3, 0.14], [1.3, 0.3, 0.14], [-1.3, 1, 0.14], [1.3, 1, 0.14],
      [-0.45, 0.3, 0.14], [0.45, 0.3, 0.14], [-1, 1.75, 0.04], [1, 1.75, 0.04], [-0.85, 1.7, -0.13], [0.85, 1.7, -0.13]],
  },
  sign: { com: 1.1, k2: 0.35, r: 1.3, body: 0.3, top: 2.19, hull: [[0.05, 0, 0.05], [-0.05, 0, 0.05], [0.05, 0, -0.05], [-0.05, 0, -0.05], [0.64, 1.55, 0], [-0.64, 1.55, 0], [0, 2.19, 0]] },
  reel: { com: REEL_R, k2: 0.2, r: 0.75, body: 0.6, top: REEL_R * 2, hull: rim, rolls: true },
};

const _q = new THREE.Quaternion(), _spin = new THREE.Quaternion(), _m = new THREE.Matrix4();
const _v = new THREE.Vector3();
const _n = { x: 0, y: 1, z: 0 };
const _at = { x: 0, z: 0 };
const AXIS_X = new THREE.Vector3(1, 0, 0), AXIS_Y = new THREE.Vector3(0, 1, 0), AXIS_Z = new THREE.Vector3(0, 0, 1);

// Make the group of a cone, barrier or reel a loose piece. Call before tint() and bake(), with the group
// where it stands and its parent at the origin.
export function loosen(group, kind, plot = '') {
  const def = LOOSE[kind];
  const piece = {
    kind, def, plot, parts: [], // parts: its stretch of vertices in each merged mesh, filled in by bake()
    home: new THREE.Vector3(group.position.x, group.position.y + def.com, group.position.z), homeYaw: group.rotation.y,
    pos: new THREE.Vector3(), quat: new THREE.Quaternion(), vel: new THREE.Vector3(), spin: new THREE.Vector3(),
    yaw: 0, roll: 0, tilt: 0, // reels only
    hull: new Float32Array(def.hull.length * 3),
    awake: false, dirty: false, moved: false, age: 0, still: 0, wallT: 0,
    way: 0, pushes: 0, // the side it gives way to and how often it was pushed, until it lies still
  };
  standUp(piece);
  group.traverse((o) => { if (o.isMesh) o.userData.loose = piece; });
  return piece;
}

function standUp(p) {
  p.pos.copy(p.home);
  p.quat.setFromAxisAngle(AXIS_Y, p.homeYaw);
  p.vel.set(0, 0, 0);
  p.spin.set(0, 0, 0);
  p.yaw = p.homeYaw;
  p.roll = p.tilt = p.age = p.still = p.wallT = 0;
  p.way = p.pushes = 0;
  p.awake = p.moved = false;
  placeHull(p, p.quat);
}

function placeHull(p, quat) {
  const { hull, com } = p.def, out = p.hull;
  for (let i = 0; i < hull.length; i++) {
    const h = hull[i];
    _v.set(h[0], h[1] - com, h[2]).applyQuaternion(quat);
    out[i * 3] = p.pos.x + _v.x;
    out[i * 3 + 1] = p.pos.y + _v.y;
    out[i * 3 + 2] = p.pos.z + _v.z;
  }
}

export class LooseStores {
  constructor(game) {
    this.game = game;
    this.pieces = game.world.loose; // the world takes out those of a handed-over plot
    this.awake = 0;
    this.quiet = 0; // s until the next knock may sound
    this.rng = makeRng(23);
  }

  update(dt) {
    if (this.quiet > 0) this.quiet -= dt;
    const g = this.game, { pieces } = this;
    for (let i = 0, n = g.vehicles.length; i <= n + 1; i++) {
      const v = i < n ? g.vehicles[i] : i === n ? g.delivery : g.delivery?.tail;
      if (!v || !v.plan || !v.root.visible) continue;
      const moving = Math.abs(v.speed) > 0.02 || Math.abs(v.yawRate) > 0.01;
      if (!moving && !this.awake) continue;
      const reach = Math.max(v.plan.z1, -v.plan.z0) + v.plan.x;
      for (let k = 0; k < pieces.length; k++) {
        const p = pieces[k];
        if (!moving && !p.awake) continue;
        const dx = p.pos.x - v.pos.x, dz = p.pos.z - v.pos.z, d = reach + p.def.r;
        if (dx * dx + dz * dz < d * d) this.push(p, v);
      }
    }
    this.awake = 0;
    for (let k = 0; k < pieces.length; k++) {
      const p = pieces[k];
      if (!p.awake) continue;
      p.age += dt;
      p.wallT -= dt;
      if (p.def.rolls) this.rollOn(p, dt);
      else this.tumble(p, dt);
      // Ignore settling and tiny nudges. A reel rolls away instead of tipping over.
      if (p.plot && (p.pos.distanceToSquared(p.home) > 0.04 || p.quat.x ** 2 + p.quat.z ** 2 > 0.15)) {
        g.jobs?.onStoreMoved?.(p.plot);
      }
      if (p.awake) this.awake++;
    }
  }

  // Machine `v` drives into the piece (or the piece flies into it): out of its way at once, with its speed.
  push(p, v) {
    const { hull, def } = p, { plan } = v;
    const c = Math.cos(v.heading), s = Math.sin(v.heading), top = v.pos.y + MACHINE_TOP;
    let front = 0, back = 0, left = 0, right = 0, side = 0, n = 0;
    for (let i = 0; i < hull.length; i += 3) {
      if (hull[i + 1] > top) continue;
      const dx = hull[i] - v.pos.x, dz = hull[i + 2] - v.pos.z;
      const lx = dx * c - dz * s, lz = dx * s + dz * c;
      if (Math.abs(lx) >= plan.x || lz >= plan.z1 || lz <= plan.z0) continue;
      front = Math.max(front, plan.z1 - lz);
      back = Math.max(back, lz - plan.z0);
      right = Math.max(right, plan.x - lx);
      left = Math.max(left, lx + plan.x);
      side += lx;
      n++;
    }
    if (!n) return;
    side /= n * plan.x;
    // the shortest way out, `nx, nz` in world coordinates
    const depth = Math.min(front, back, left, right);
    const ends = depth === front || depth === back, sign = depth === front || depth === right ? 1 : -1;
    const nx = (ends ? s : c) * sign, nz = (ends ? c : -s) * sign;
    const rx = p.pos.x - v.pos.x, rz = p.pos.z - v.pos.z;
    const un = (s * v.speed + v.yawRate * rz) * nx + (c * v.speed - v.yawRate * rx) * nz;
    const vn = p.vel.x * nx + p.vel.z * nz;
    p.pos.x += nx * (depth + 0.01);
    p.pos.z += nz * (depth + 0.01);
    p.awake = p.moved = true;
    p.age = p.still = 0;
    const kick = Math.max(0, un * 1.15 - vn);
    p.vel.x += nx * kick;
    p.vel.z += nz * kick;
    // sideways as well and more with every push, or it would be shoved along for ever
    const pinned = p.wallT > 0;
    if (!p.way) p.way = Math.sign(side) || 1;
    const slip = p.way * (pinned ? 6 : Math.min(kick, 5) * (0.2 + 0.3 * Math.abs(side) + 0.2 * Math.min(p.pushes, 5)));
    const tx = ends ? c : s, tz = ends ? -s : c;
    p.vel.x += tx * slip;
    p.vel.z += tz * slip;
    if (kick > 0.4) {
      const { spin } = p;
      p.pushes++;
      if (p.vel.y < 0.5) p.vel.y = Math.min(2.4, 0.4 + kick * 0.32);
      if (!def.rolls) {
        // hit above the centre of mass it goes over forwards, and turns a little about itself
        const arm = Math.min(BUMPER, def.top) - def.com * 0.9, turn = Math.min(9, kick * arm * 0.35 / def.k2);
        spin.x += nz * turn;
        spin.z -= nx * turn;
        spin.y += (this.rng() - 0.5) * Math.min(6, kick * 2);
      }
    }
    // no more than a lively hop, even from the avenue at full speed
    const flat = Math.sqrt(p.vel.x * p.vel.x + p.vel.z * p.vel.z), most = def.rolls ? 4.5 : 8;
    if (flat > most) { p.vel.x *= most / flat; p.vel.z *= most / flat; }
    if (kick > 0.4) this.knock(p, v, kick);
    placeHull(p, p.quat);
  }

  knock(p, v, kick) {
    if (this.quiet > 0) return;
    this.quiet = KNOCK_GAP;
    const g = this.game, power = Math.min(1, kick / 5), { pos } = p;
    g.audio?.play('clunk', { pos, rate: p.kind === 'cone' ? 2.3 : p.kind === 'reel' ? 1.5 : 1.8, volume: 0.16 + 0.2 * power });
    g.dirt?.puff(pos.x, pos.y - 0.1, pos.z, 3, 0.5 + 0.3 * power, dustColor(g.world.terrain.matAt(pos.x, pos.z)), 0.22, 0.3);
    if (v !== g.active) return;
    g.rig.shake = Math.max(g.rig.shake || 0, 0.08 + 0.12 * power);
    g.haptics?.play('collision', kick * (p.kind === 'cone' ? 0.3 : 0.6)); // it gives way: softer than a wall
    v.speed *= 0.985;
  }

  // What a piece at height `y` stands on: soil or a slab, not the top of the wall it leans against.
  ground(x, z, y) {
    const h = this.game.groundAt(x, z);
    return h > y + 0.5 ? this.game.world.terrain.heightAt(x, z) : h;
  }

  // Slope of the ground under the piece, as an upward normal.
  slope(p) {
    const { x, y, z } = p.pos, e = 0.3;
    const nx = this.ground(x - e, z, y) - this.ground(x + e, z, y), nz = this.ground(x, z - e, y) - this.ground(x, z + e, y), ny = 2 * e;
    const l = Math.sqrt(nx * nx + ny * ny + nz * nz);
    _n.x = nx / l;
    _n.y = ny / l;
    _n.z = nz / l;
  }

  // Houses, props, solid stores and the edge of the map throw it back.
  walls(p) {
    _at.x = p.pos.x;
    _at.z = p.pos.z;
    if (!this.game.world.collide(_at, p.def.body)) return;
    const dx = _at.x - p.pos.x, dz = _at.z - p.pos.z, l = Math.sqrt(dx * dx + dz * dz);
    if (l < 1e-6) return;
    p.pos.x = _at.x;
    p.pos.z = _at.z;
    p.wallT = 0.1;
    const vn = (p.vel.x * dx + p.vel.z * dz) / l;
    if (vn < 0) {
      p.vel.x -= 1.3 * vn * dx / l;
      p.vel.z -= 1.3 * vn * dz / l;
    }
  }

  // Lift the piece out of the ground. True when it touches it.
  land(p) {
    const { hull } = p;
    let deep = -1, at = 0;
    for (let i = 0; i < hull.length; i += 3) {
      const d = this.ground(hull[i], hull[i + 2], p.pos.y) - hull[i + 1];
      if (d > deep) { deep = d; at = i; }
    }
    if (deep > STEP) { // the wall of a pit: away from it, not up to its edge
      const dx = p.pos.x - hull[at], dz = p.pos.z - hull[at + 2], l = Math.sqrt(dx * dx + dz * dz) || 1;
      p.pos.x += dx / l * 0.06;
      p.pos.z += dz / l * 0.06;
    } else if (deep > 0) {
      p.pos.y += deep;
      for (let i = 1; i < hull.length; i += 3) hull[i] += deep;
    }
    return deep > -0.02;
  }

  // Cones and barriers: a small rigid body that hits the ground with the points of its hull.
  tumble(p, dt) {
    const { pos, vel, spin, quat, hull, def: { k2 } } = p;
    vel.y -= G * dt;
    pos.addScaledVector(vel, dt);
    const w = spin.length();
    if (w > 1e-4) quat.premultiply(_q.setFromAxisAngle(_v.copy(spin).divideScalar(w), w * dt)).normalize();
    this.walls(p);
    placeHull(p, quat);
    this.slope(p);
    for (let i = 0; i < hull.length; i += 3) {
      if (hull[i + 1] >= this.ground(hull[i], hull[i + 2], pos.y)) continue;
      const rx = hull[i] - pos.x, ry = hull[i + 1] - pos.y, rz = hull[i + 2] - pos.z;
      const px = vel.x + spin.y * rz - spin.z * ry, py = vel.y + spin.z * rx - spin.x * rz, pz = vel.z + spin.x * ry - spin.y * rx;
      const vn = px * _n.x + py * _n.y + pz * _n.z;
      if (vn >= 0) continue;
      const j = this.impulse(p, rx, ry, rz, _n.x, _n.y, _n.z, vn < -1 ? -1.3 * vn : -vn, k2, Infinity);
      const tx = px - vn * _n.x, ty = py - vn * _n.y, tz = pz - vn * _n.z, slide = Math.sqrt(tx * tx + ty * ty + tz * tz);
      if (slide > 1e-4) this.impulse(p, rx, ry, rz, -tx / slide, -ty / slide, -tz / slide, slide, k2, j * 0.6);
    }
    const grounded = this.land(p);
    // the older the push, the more the ground holds on to it
    const hold = Math.exp(-dt * (grounded ? 2.5 + Math.max(0, p.age - 1.2) * 5 : 0.3));
    vel.x *= hold;
    vel.z *= hold;
    spin.multiplyScalar(hold);
    this.settle(p, grounded, vel.lengthSq() + spin.lengthSq() * k2 < 0.04, dt);
  }

  // Change the speed of the contact point by `dv` along n, with an impulse of at most `most`.
  impulse(p, rx, ry, rz, nx, ny, nz, dv, k2, most) {
    const ax = ry * nz - rz * ny, ay = rz * nx - rx * nz, az = rx * ny - ry * nx;
    const j = Math.min(most, dv / (1 + (ax * ax + ay * ay + az * az) / k2));
    p.vel.x += nx * j;
    p.vel.y += ny * j;
    p.vel.z += nz * j;
    p.spin.x += ax * j / k2;
    p.spin.y += ay * j / k2;
    p.spin.z += az * j / k2;
    return j;
  }

  // Cable reels: swing round into the direction they were pushed and roll off on their discs.
  rollOn(p, dt) {
    const { pos, vel } = p;
    this.slope(p);
    const speed = Math.sqrt(vel.x * vel.x + vel.z * vel.z);
    if (speed > 0.3) {
      let turn = wrapAngle(Math.atan2(-vel.z, vel.x) - p.yaw); // it rolls along its local x, either way
      if (Math.abs(turn) > Math.PI / 2) turn -= Math.sign(turn) * Math.PI;
      p.yaw += clamp(turn, -9 * dt, 9 * dt);
    }
    const dx = Math.cos(p.yaw), dz = -Math.sin(p.yaw);
    let along = vel.x * dx + vel.z * dz, across = vel.x * -dz + vel.z * dx;
    if (p.grounded) {
      along += (_n.x * dx + _n.z * dz) * G * 0.6 * dt;
      const drag = (0.9 + Math.max(0, p.age - 1.6) * 4) * dt;
      along = Math.sign(along) * Math.max(0, Math.abs(along) - drag);
      across *= Math.exp(-6 * dt);
    }
    vel.x = along * dx - across * dz;
    vel.z = along * dz + across * dx;
    vel.y -= G * dt;
    pos.addScaledVector(vel, dt);
    p.roll -= along * dt / REEL_R;
    this.walls(p);
    // lean with the ground from disc to disc
    const ax = Math.sin(p.yaw) * REEL_W, az = Math.cos(p.yaw) * REEL_W;
    const lean = Math.atan2(this.ground(pos.x - ax, pos.z - az, pos.y) - this.ground(pos.x + ax, pos.z + az, pos.y), 2 * REEL_W);
    p.tilt += (clamp(lean, -0.5, 0.5) - p.tilt) * Math.min(1, dt * 14);
    // the hull does not turn with the disc: its lower half is always down
    _q.setFromAxisAngle(AXIS_Y, p.yaw).multiply(_spin.setFromAxisAngle(AXIS_X, p.tilt));
    placeHull(p, _q);
    p.grounded = this.land(p);
    if (p.grounded && vel.y < 0) vel.y = 0;
    p.quat.copy(_q).multiply(_spin.setFromAxisAngle(AXIS_Z, p.roll));
    this.settle(p, p.grounded, Math.abs(along) + Math.abs(across) < 0.12, dt);
  }

  settle(p, grounded, slow, dt) {
    p.dirty = true;
    p.still = grounded && slow ? p.still + dt : 0;
    if (p.still < 0.2 && (p.age < REST || !grounded)) return;
    p.awake = false;
    p.way = p.pushes = 0;
    p.vel.set(0, 0, 0);
    p.spin.set(0, 0, 0);
  }

  // The ground at x, z was dug away or heaped up: whatever lost its footing there moves again.
  disturb(x, z) {
    for (let k = 0; k < this.pieces.length; k++) {
      const p = this.pieces[k];
      if ((p.pos.x - x) ** 2 + (p.pos.z - z) ** 2 < 9) this.footing(p);
    }
  }

  footing(p) {
    if (p.awake) return;
    const { hull } = p;
    let gap = Infinity;
    for (let i = 0; i < hull.length; i += 3) gap = Math.min(gap, hull[i + 1] - this.ground(hull[i], hull[i + 2], p.pos.y));
    if (Math.abs(gap) < 0.06) return;
    p.awake = p.moved = true;
    p.age = p.still = 0;
    this.awake++;
  }

  // The crew puts back what lies where the next stage of plot `plot` is built.
  tidy(plot) {
    const whole = plot.state === 'finish';
    for (let k = 0; k < this.pieces.length; k++) {
      const p = this.pieces[k], { x, z } = p.pos;
      if (!p.moved || !plot.inLot(x, z, 0.6)) continue;
      if (whole || plot.inPit(x, z, 1)) {
        standUp(p);
        p.dirty = true;
      } else this.footing(p); // the stage may have levelled the ground there
    }
  }

  // Once per frame: write the vertices of the pieces that moved.
  sync() {
    for (let k = 0; k < this.pieces.length; k++) {
      const p = this.pieces[k];
      if (!p.dirty) continue;
      p.dirty = false;
      _q.setFromAxisAngle(AXIS_Y, -p.homeYaw).premultiply(p.quat);
      const e = _m.makeRotationFromQuaternion(_q).elements;
      for (let i = 0; i < p.parts.length; i++) writePart(p, p.parts[i], e);
    }
  }
}

function writePart(p, part, e) {
  const { geometry, start, count } = part, { position, normal } = geometry.attributes;
  if (!part.points) { // as built, kept from the first knock on
    part.points = position.array.slice(start * 3, (start + count) * 3);
    part.normals = normal.array.slice(start * 3, (start + count) * 3);
    if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  }
  const { home, pos } = p, P = position.array, N = normal.array, p0 = part.points, n0 = part.normals;
  for (let i = 0, o = start * 3; i < count * 3; i += 3, o += 3) {
    const x = p0[i] - home.x, y = p0[i + 1] - home.y, z = p0[i + 2] - home.z;
    P[o] = e[0] * x + e[4] * y + e[8] * z + pos.x;
    P[o + 1] = e[1] * x + e[5] * y + e[9] * z + pos.y;
    P[o + 2] = e[2] * x + e[6] * y + e[10] * z + pos.z;
    const nx = n0[i], ny = n0[i + 1], nz = n0[i + 2];
    N[o] = e[0] * nx + e[4] * ny + e[8] * nz;
    N[o + 1] = e[1] * nx + e[5] * ny + e[9] * nz;
    N[o + 2] = e[2] * nx + e[6] * ny + e[10] * nz;
  }
  const ball = geometry.boundingSphere;
  ball.radius = Math.max(ball.radius, ball.center.distanceTo(pos) + p.def.r);
  upload(position, part.range, start, count);
  upload(normal, part.normalRange, start, count);
}

// Send only this stretch. Three.js joins and forgets the ranges when it uploads, so they can be used again.
function upload(attribute, range, start, count) {
  range.start = start * 3;
  range.count = count * 3;
  if (!attribute.updateRanges.includes(range)) attribute.updateRanges.push(range);
  attribute.needsUpdate = true;
}
