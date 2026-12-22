// Birds: two loose flocks that circle over the trees and the avenue, and a few birds on the ridge of
// every finished house that take off when a horn sounds or a machine drives up. All of them are one
// instanced mesh (one draw call, no shadows). The CPU steers each bird, the vertex shader moves its wings.
import * as THREE from 'three';
import { clamp, damp, dampAngle, lerp, smoothstep, makeRng } from '../core/util.js';

// how many birds each preset draws: per flock and per finished roof
const COUNTS = { high: { flocks: [10, 8], roof: 3 }, medium: { flocks: [7, 5], roof: 2 }, low: { flocks: [7, 0], roof: 0 } };
const ROOFS = 6; // building plots
const MAX = COUNTS.high.flocks[0] + COUNTS.high.flocks[1] + ROOFS * COUNTS.high.roof;

// The rounds as [x, z, height, height of the low pass]. The crane's boom tip works about 15 m above
// the ground, so everything a crane can reach is passed well above that. The first flock comes in past
// the quarry and sweeps low across the lane west of the first plot, in view of the opening camera, but only while
// that corner is clear (see `calm`).
const CRUISE = 21.5;
const ROUNDS = [
  { speed: 7.5, start: 18, points: [
    [-92, -71, CRUISE, 12], [-78, -58, CRUISE, 9.6], [-64, -46, CRUISE, 8.2], [-54, -36, CRUISE, 5.8], [-46, -26, CRUISE, 3.6], [-44.5, -16, CRUISE, 3.8],
    [-44, -5, CRUISE, 9.5], [-37, 7, CRUISE, 16.5], [-20, 15, CRUISE, CRUISE], [4, 11, CRUISE, CRUISE], [14, -10, CRUISE, CRUISE], [2, -38, CRUISE, CRUISE],
    [-26, -60, CRUISE, CRUISE], [-54, -78, CRUISE, CRUISE], [-80, -82, CRUISE, 17],
  ] },
  { speed: 8.6, start: 0.5, points: [
    [-84, -86, 17], [-91, -66, 14.5], [-91, -42, 14.5], [-87, -12, 17], [-62, 6, CRUISE], [-20, -2, CRUISE], [24, 5, CRUISE], [62, -2, CRUISE], [86, -14, 20],
    [90, -44, 20], [66, -72, 20], [26, -62, CRUISE], [-14, -78, CRUISE], [-52, -90, 20],
  ] },
];
const CORNER = { x0: -62, z0: -54, x1: -36, z1: 2 }; // no low pass over machines or people in here
const CORNER_CRANE = 36; // m from its middle to a raised crane

const FLIGHT = 9; // s a roof bird stays up
const ORBIT_R = 7, ORBIT_H = 4.6; // m around and above the perch
const HORN_RANGE = 45; // m
const DRIVE_UP = 15, DRIVE_OFF = 20; // m from a machine to the house: takes off, dares to be surprised again
const FLOCK_SIZE = 1.65, ROOF_SIZE = 1.5; // times the model's 1.3 m from wing tip to wing tip
const BEATS = Math.PI * 16; // eight beats of the wings make one spell of beating and gliding
const BOOM_ROOM = 13; // m a raised boom must keep from the house before anybody takes off

const VS = /* glsl */ `
#include <common>
#include <fog_pars_vertex>
attribute vec3 aColor;
varying vec3 vColor;
varying vec3 vAt;
varying float vWing;
const float ARM = 0.3; // m from the body to the wrist
void main() {
  // the unused bottom row of the matrix carries the pose
  mat4 m = instanceMatrix;
  float beat = m[0].w, effort = m[1].w, fold = m[2].w;
  m[0].w = m[1].w = m[2].w = 0.0;
  vColor = aColor;
  vec3 p = position;
  float span = abs(p.x), side = sign(p.x);
  vWing = step(0.09, span);
  // bursts of wing beats with a glide in between; a climbing bird keeps beating
  float burst = max(effort, smoothstep(-0.75, -0.3, sin(beat * 0.125)));
  float a1 = 0.2 + burst * 0.75 * sin(beat);
  float a2 = a1 - 0.22 + burst * 0.6 * sin(beat - 1.1);
  float arm = min(span, ARM), hand = max(span - ARM, 0.0);
  vec3 open = vec3(side * (arm * cos(a1) + hand * cos(a2)), p.y + arm * sin(a1) + hand * sin(a2), p.z);
  // sitting: a plump, half upright body with a level head, the wings flat against its sides
  float along = min(p.z, 0.2);
  vec3 body = vec3(p.x * 1.6, p.y * 1.6 + along * 0.55, along * 0.72 + max(p.z - 0.2, 0.0));
  float tip = 0.16 - span * 0.62;
  vec3 wing = vec3(side * (0.15 - span * 0.12), 0.05 + tip * 0.6 + p.z * 0.45, tip);
  p = mix(open, mix(body, wing, vWing), fold);
  vec4 world = modelMatrix * m * vec4(p, 1.0);
  // far away a little larger than life, so a flock still reads as birds
  vec3 centre = m[3].xyz;
  world.xyz = centre + (world.xyz - centre) * (1.0 + clamp((distance(cameraPosition, centre) - 25.0) / 70.0, 0.0, 0.8));
  vAt = world.xyz - cameraPosition;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
const FS = /* glsl */ `
#include <common>
#include <fog_pars_fragment>
uniform vec3 uSunDir, uSun, uSky, uGround;
varying vec3 vColor;
varying vec3 vAt;
varying float vWing;
void main() {
  vec3 n = normalize(cross(dFdx(vAt), dFdy(vAt)));
  if (dot(n, vAt) > 0.0) n = -n;
  float sun = dot(n, uSunDir);
  float light = max(sun, 0.0) + max(-sun, 0.0) * vWing * 0.4; // feathers let some light through
  gl_FragColor = vec4(vColor * (uSun * light + mix(uGround, uSky, n.y * 0.5 + 0.5)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

// One bird with spread wings, looking along +z; 1.3 m from tip to tip.
function birdGeometry() {
  const pos = [], col = [];
  // slate wings read against haze, sky and grass alike, the pale breast against dark trees
  const BREAST = [0.72, 0.66, 0.58], BACK = [0.07, 0.085, 0.115], WING = [0.085, 0.1, 0.135], TIP = [0.03, 0.034, 0.045], BEAK = [0.75, 0.36, 0.05];
  const tri = (c, ...pts) => { for (const p of pts) { pos.push(...p); col.push(...c); } };
  // body: rings of four corners from the beak to the tail
  const rings = [[0.38, 0.035, 0], [0.3, 0.045, 0.03], [0.26, 0.05, 0.062], [0.18, 0.03, 0.055], [0.03, 0, 0.088], [-0.2, 0.01, 0.04]];
  const corner = ([z, y, r], i) => [[r, y, z], [0, y + r, z], [-r, y, z], [0, y - r, z]][i % 4];
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < 4; i++) {
    const c = !k ? BEAK : i < 2 ? BACK : BREAST, a = corner(rings[k], i), b = corner(rings[k], i + 1), d = corner(rings[k + 1], i), e = corner(rings[k + 1], i + 1);
    if (k) tri(c, a, b, d);
    tri(c, b, e, d);
  }
  tri(BACK, [0, 0.03, -0.12], [0.065, 0.01, -0.4], [-0.065, 0.01, -0.4]);
  for (const s of [-1, 1]) {
    const w = (x, z) => [s * x, 0.03, z];
    tri(WING, w(0.03, 0.19), w(0.3, 0.23), w(0.03, -0.13));
    tri(WING, w(0.3, 0.23), w(0.3, -0.08), w(0.03, -0.13));
    tri(WING, w(0.3, 0.23), w(0.48, 0.13), w(0.3, -0.08));
    tri(TIP, w(0.48, 0.13), w(0.65, -0.12), w(0.3, -0.08));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aColor', new THREE.Float32BufferAttribute(col, 3));
  return g;
}

// A closed round as evenly spaced samples [x, z, height, low height], so a bird keeps its speed.
export class Round {
  constructor(points, step = 1) {
    const at = (k) => { const [x, z, y, low = y] = points[k]; return new THREE.Vector3(x, y, z).toArray().concat(low); };
    const plan = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
    plan.arcLengthDivisions = 600;
    this.length = plan.getLength();
    this.n = Math.round(this.length / step);
    this.step = this.length / this.n;
    this.data = new Float32Array(this.n * 4);
    const v = new THREE.Vector3();
    for (let i = 0; i < this.n; i++) {
      const u = plan.getUtoTmapping(i / this.n), k = Math.floor(u * points.length) % points.length;
      const f = smoothstep(0, 1, u * points.length - Math.floor(u * points.length));
      const a = at(k), b = at((k + 1) % points.length);
      plan.getPoint(u, v);
      this.data.set([v.x, v.z, lerp(a[1], b[1], f), lerp(a[3], b[3], f)], i * 4);
    }
  }

  // [x, y, z] at out[0] metres; calm (out[1]): 0 = up high, 1 = the low pass
  at(out) {
    const d = this.data, n = this.n;
    const calm = out[1];
    let f = (out[0] / this.step) % n;
    if (f < 0) f += n;
    const i = Math.floor(f) % n, a = i * 4, b = ((i + 1) % n) * 4;
    f -= Math.floor(f);
    out[0] = lerp(d[a], d[b], f);
    out[1] = lerp(lerp(d[a + 2], d[b + 2], f), lerp(d[a + 3], d[b + 3], f), calm);
    out[2] = lerp(d[a + 1], d[b + 1], f);
    return out;
  }
}

const inCorner = (p) => p.x > CORNER.x0 && p.x < CORNER.x1 && p.z > CORNER.z0 && p.z < CORNER.z1;
const here = new Float64Array(3), ahead = new Float64Array(3), behind = new Float64Array(3);
// The pose of the bird being placed. As arguments these numbers would all go on the heap, and so do the
// results of Math.hypot: thousands a second.
const pose = { size: ROOF_SIZE, at: new Float64Array(3), dir: new Float64Array(2), wing: new Float64Array(3), tilt: new Float64Array(2) };


export class Birds {
  constructor(game) {
    this.game = game;
    this.time = 0;
    this.calm = 1;
    const c = () => ({ value: new THREE.Color() });
    this.uniforms = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uSunDir: { value: new THREE.Vector3() }, uSun: c(), uSky: c(), uGround: c() };
    const material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.InstancedMesh(birdGeometry(), material, MAX);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false; // always drawn, so the boot has already used the shader (see Game.warmUp)
    this.mesh.castShadow = this.mesh.receiveShadow = false;
    this.mesh.layers.set(1); // drawn after the ambient occlusion, which must not see them
    game.scene.add(this.mesh);
    const rng = makeRng(77);
    this.flocks = ROUNDS.map(({ speed, start, points }, f) => {
      const round = new Round(points);
      const birds = Array.from({ length: COUNTS.high.flocks[f] }, (_, i) => ({
        // a loose, uneven wedge behind the leader
        back: i * 1.5 + rng() * 0.8, side: (i % 2 ? 1 : -1) * (0.8 + (i % 5) * 0.75 + rng() * 0.5), up: (rng() - 0.5) * 1.3,
        phase: rng() * 60, rate: 10.5 + rng() * 2.5, wander: rng() * 6,
      }));
      return { round, speed, birds, s: start * round.step };
    });
    this.roofs = game.jobs.plots.map((plot) => this.makeRoof(plot, rng));
    for (const r of this.roofs) r.here = r.plot.state === 'done';
    this.setQuality(game.settings.quality);
  }

  // The perches of a house: on the ridge clear of the chimney, or on the front parapet of a flat roof.
  makeRoof(plot, rng) {
    const roof = plot.design.phases().at(-1).elements[0], { W, D } = plot.design, gable = roof.roof === 'gable';
    const y = plot.slabTop + roof.pos[1] + (gable ? roof.rise + 0.37 : 0.56) + 0.24;
    const birds = Array.from({ length: COUNTS.high.roof }, (_, i) => {
      const at = plot.toWorld(-W / 2 + 0.55 + i * (0.85 + rng() * 0.15), gable ? 0 : (D + 0.4) / 2 - 0.08);
      const yaw = plot.yaw + (rng() - 0.5) * 1.4;
      return { x: at.x, y, z: at.z, yaw, home: yaw, look: yaw, lookT: rng() * 5, phase: rng() * 60, up: -1,
        turn: Math.atan2(at.x - plot.def.x, at.z - plot.def.z), late: i * 0.22 + rng() * 0.15, px: at.x, py: y, pz: at.z };
    });
    return { plot, birds, x: plot.def.x, z: plot.def.z, here: false, near: false, spin: plot.index % 2 ? 1 : -1 };
  }

  setQuality(q) {
    this.count = COUNTS[q] || COUNTS.low;
    this.update(0);
  }

  // The light of the valley's look; the numbers match what three's own materials make of it.
  setLook({ sunDir, sun, hemi, sky }) {
    const u = this.uniforms, soft = new THREE.Color(sky.horizon).multiplyScalar(0.22);
    u.uSunDir.value.fromArray(sunDir).normalize();
    u.uSun.value.setHex(sun.color).multiplyScalar(sun.intensity / Math.PI);
    u.uSky.value.setHex(hemi.sky).multiplyScalar(hemi.intensity / Math.PI).add(soft);
    u.uGround.value.setHex(hemi.ground).multiplyScalar(hemi.intensity / Math.PI).add(soft);
  }

  // The horn of the machine at `pos` sends the birds on nearby roofs up, unless they already fly.
  hearHorn(pos) {
    for (const r of this.roofs) if (Math.hypot(pos.x - r.x, pos.z - r.z) < HORN_RANGE) this.takeOff(r);
  }

  takeOff(r) {
    if (!r.here || this.boomNear(r.x, r.z, BOOM_ROOM)) return;
    for (const b of r.birds) if (b.up >= 0) return;
    for (const b of r.birds) b.up = 0;
  }

  // Is the raised boom of the crane within `room` metres of this spot?
  boomNear(x, z, room) {
    const c = this.game.crane;
    if (!c || c.luff < 0.1) return false;
    // from the crane's middle to the hook, which hangs from the tip
    const dx = c.hook.x - c.pos.x, dz = c.hook.z - c.pos.z;
    const t = clamp(((x - c.pos.x) * dx + (z - c.pos.z) * dz) / (dx * dx + dz * dz || 1), 0, 1);
    return Math.hypot(x - c.pos.x - dx * t, z - c.pos.z - dz * t) < room;
  }

  // Nobody works below the low pass.
  cornerClear() {
    const g = this.game;
    for (const v of g.vehicles) if (inCorner(v.pos)) return false;
    if (g.delivery?.root.visible && inCorner(g.delivery.pos)) return false;
    if (!g.active && g.player && inCorner(g.player.pos)) return false;
    return !this.boomNear((CORNER.x0 + CORNER.x1) / 2, (CORNER.z0 + CORNER.z1) / 2, CORNER_CRANE);
  }

  // A new house gets its birds while nobody is looking at it.
  unseen(r) {
    const c = this.game.camera, e = c.matrixWorld?.elements;
    if (!e) return true;
    const dx = r.x - c.position.x, dz = r.z - c.position.z, d = Math.hypot(dx, dz);
    return d > 110 || -(dx * e[8] + dz * e[10]) < 0.1 * d;
  }

  // Once per frame while the game runs.
  update(dt) {
    this.time += dt;
    this.n = 0;
    this.calm = damp(this.calm, this.cornerClear() ? 1 : 0, 1.1, dt);
    for (let f = 0; f < this.flocks.length; f++) this.updateFlock(this.flocks[f], this.count.flocks[f], dt);
    for (const r of this.roofs) this.updateRoof(r, dt);
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  updateFlock(flock, count, dt) {
    const { round, birds } = flock, { at, dir, tilt, wing } = pose;
    flock.s = (flock.s + flock.speed * dt) % round.length;
    for (let i = 0; i < count; i++) {
      const b = birds[i], t = this.time * 0.45 + b.wander, s = flock.s - b.back - Math.sin(t * 0.8) * 0.6;
      b.phase += b.rate * dt;
      here[0] = s; ahead[0] = s + 2.5; behind[0] = s - 2.5;
      here[1] = ahead[1] = behind[1] = this.calm;
      round.at(here);
      round.at(ahead);
      round.at(behind);
      const dx = ahead[0] - behind[0], dz = ahead[2] - behind[2], l = Math.sqrt(dx * dx + dz * dz) || 1, fx = dx / l, fz = dz / l;
      const side = b.side + Math.sin(t) * 0.5, climb = (ahead[1] - behind[1]) / l;
      // how sharply the round bends here, for the lean into the curve
      const ax = ahead[0] - here[0], az = ahead[2] - here[2], bx = here[0] - behind[0], bz = here[2] - behind[2];
      const bend = (bz * ax - bx * az) / 6.25;
      pose.size = FLOCK_SIZE;
      at[0] = here[0] + fz * side; at[1] = here[1] + b.up + Math.sin(t * 1.3) * 0.35; at[2] = here[2] - fx * side;
      dir[0] = fx; dir[1] = fz;
      tilt[0] = climb; tilt[1] = clamp(bend * 5, -0.7, 0.7);
      wing[0] = b.phase; wing[1] = clamp(climb * 5, 0, 1); wing[2] = 0;
      this.put();
    }
  }

  updateRoof(r, dt) {
    const g = this.game;
    if (!r.here) {
      if (r.plot.state !== 'done' || !this.unseen(r)) return;
      r.here = true;
    }
    if (dt) {
      let close = false, away = true;
      for (let i = 0; i <= g.vehicles.length; i++) {
        const v = i < g.vehicles.length ? g.vehicles[i] : g.delivery;
        if (!v || (v === g.delivery && !v.root.visible)) continue;
        const vx = v.pos.x - r.x, vz = v.pos.z - r.z, d2 = vx * vx + vz * vz;
        if (d2 < DRIVE_OFF * DRIVE_OFF) away = false;
        if (d2 < DRIVE_UP * DRIVE_UP && Math.abs(v.speed) > 1) close = true;
      }
      // a machine that keeps working there scares them only once
      if (close && !r.near) {
        r.near = true;
        this.takeOff(r);
      } else if (away) r.near = false;
    }
    for (let i = 0; i < this.count.roof; i++) this.updateRoofBird(r, r.birds[i], dt);
    // birds this preset does not draw stay on the ridge
    for (let i = this.count.roof; i < r.birds.length; i++) r.birds[i].up = -1;
  }

  updateRoofBird(r, b, dt) {
    const { at, dir, tilt, wing } = pose;
    pose.size = ROOF_SIZE;
    if (b.up >= 0) b.up += dt;
    const u = b.up - b.late, end = FLIGHT;
    if (u >= end) b.up = -1;
    if (b.up < 0 || u <= 0) {
      // sitting: now and then it turns to look somewhere else
      b.lookT -= dt;
      if (b.lookT < 0) {
        b.lookT = 2.5 + (b.phase % 1) * 4;
        b.look = b.home + Math.sin(b.phase * 7.3) * 0.9;
      }
      b.phase += dt * 0.7;
      b.yaw = dampAngle(b.yaw, b.look, 7, dt);
      b.px = b.x; b.py = b.y; b.pz = b.z;
      at[0] = b.x; at[1] = b.y; at[2] = b.z;
      dir[0] = Math.sin(b.yaw); dir[1] = Math.cos(b.yaw);
      tilt[0] = tilt[1] = wing[1] = 0;
      wing[0] = b.phase; wing[2] = 1;
      this.put();
      return;
    }
    b.phase += dt * 13;
    // out from the ridge onto a round above the house, and back: up first, so the roof and the chimney stay clear
    const w = smoothstep(0, 1.9, u) * (1 - smoothstep(end - 2.4, end, u));
    const a = b.turn + r.spin * u * 1.15, R = ORBIT_R + Math.sin(b.home * 9) * 0.8;
    const x = lerp(b.x, r.x + Math.sin(a) * R, w), z = lerp(b.z, r.z + Math.cos(a) * R, w);
    const y = b.y + (ORBIT_H + Math.sin(b.home * 5) * 0.6) * (1 - (1 - w) * (1 - w));
    const dx = x - b.px, dy = y - b.py, dz = z - b.pz, l = Math.sqrt(dx * dx + dz * dz);
    let climb = 0;
    if (dt && l > 1e-4) {
      b.yaw = dampAngle(b.yaw, Math.atan2(dx, dz), 8, dt);
      climb = clamp(dy / l, -0.5, 0.7);
    }
    b.px = x; b.py = y; b.pz = z;
    b.look = b.yaw;
    at[0] = x; at[1] = y; at[2] = z;
    dir[0] = Math.sin(b.yaw); dir[1] = Math.cos(b.yaw);
    tilt[0] = climb; tilt[1] = r.spin * 0.35 * w;
    wing[0] = b.phase; wing[1] = w < 0.9 || dy > 0 ? 1 : 0; wing[2] = Math.max(1 - smoothstep(0, 0.22, u), smoothstep(end - 0.3, end, u));
    this.put();
  }

  // Writes the next instance from `pose`: size, position, level heading, tilt (rise per metre, lean) and wings.
  put() {
    const { size, at, dir, tilt, wing } = pose, fx = dir[0], fz = dir[1], climb = tilt[0];
    const m = this.mesh.instanceMatrix.array, i = this.n++ * 16;
    const k = 1 / Math.sqrt(1 + climb * climb), c = Math.cos(tilt[1]) * size, s = Math.sin(tilt[1]) * size;
    // forward, level left and the up that belongs to them, then turned around forward by the lean
    const zx = fx * k, zy = climb * k, zz = fz * k, xx = fz, xz = -fx;
    const ux = zy * xz, uy = zz * xx - zx * xz, uz = -zy * xx;
    m[i] = xx * c - ux * s; m[i + 1] = -uy * s; m[i + 2] = xz * c - uz * s; m[i + 3] = wing[0] % BEATS;
    m[i + 4] = ux * c + xx * s; m[i + 5] = uy * c; m[i + 6] = uz * c + xz * s; m[i + 7] = wing[1];
    m[i + 8] = zx * size; m[i + 9] = zy * size; m[i + 10] = zz * size; m[i + 11] = wing[2];
    m[i + 12] = at[0]; m[i + 13] = at[1]; m[i + 14] = at[2]; m[i + 15] = 1;
  }
}
