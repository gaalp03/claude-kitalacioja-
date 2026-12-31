// Third-person orbit camera that follows the active machine, plus cab and hook views.
import * as THREE from 'three';
import { clamp, damp, dampAngle, lerp, settle, smoothstep, wrapAngle } from './util.js';
import { insideSolid, lineHitsSolid } from '../world/sightline.js';

const GAP = 0.3; // room between the lens and a wall
const STEP = 0.75; // how finely the way in is searched, m
const MAX_PULL = 30; // m/s: fast, but still a move and not a cut
const SOON = [0.08, 0.16, 0.26, 0.4]; // s: where a turning camera will be, checked in time to get there
const FLICK = 3.5; // rad/s: above this the picture is a blur and the camera may cut
// Looking a little to both sides and lower makes the camera give way before a corner gets in between:
// yaw and pitch offset (rad), and how much further out than there it may still be (m).
const AHEAD = [[-0.12, 0, 1.7], [0.12, 0, 1.7], [-0.28, 0, 4], [0.28, 0, 4], [-0.5, 0, 7], [0.5, 0, 7], [0, -0.15, 2], [0, -0.35, 5]];
// At speed the camera sinks and backs off a little and the lens opens, so the valley comes into the
// picture and the road rushes by. All of it is added to the player's own angle and zoom.
const CRUISE_FROM = 10 / 3.6; // m/s: below this nothing changes
const CRUISE_FULL = 0.55; // of the rated top speed: what a loaded machine reaches on the avenue
const CRUISE_DROP = 0.2; // rad lower
const CRUISE_LOW = 0.12; // rad: a player already looking this flat is not taken any lower
const CRUISE_BACK = 0.1; // further out, as a share of the distance
const CRUISE_LENS = 6; // degrees wider
const CRUISE_RATE = 6.5; // 1/s: settled within about a second
const CRUISE_ROOM = [0.8, 2.6]; // m between the low line of sight and the ground: off below the first, full above the second
const BOOM_ANGLE = 0.36; // rad to one side of the boom during lifts: right behind it the boom hides the hook
const BOOM_RATE = 2; // 1/s: how closely that view keeps up with the slewing crane
const POUR_ANGLE = 0.6; // rad to one side of a mixer at the potholes, to see past its drum
export const SLAB_ANGLE = 0.72; // rad to one side of the cab at the formwork: chute, stream and landing spot are clear of the drum
const CHUTE_ROOM = 0.3; // rad further round than a chute that swings to the camera's side
const SLAB_AT = 0.75; // of the way from the mixer to where the concrete lands: the middle of that picture
const SLAB_LOW = 1.6; // m lower on upright screens, where the prompt sits higher up
const DIG_WIDE = 0.2, DIG_TALL = 0.55; // of the way from the orbit centre to what the arm works between, on wide and on upright screens
const DIG_BACK = 1.3; // further out on upright screens, so that pit and truck body fit side by side
const DIG_STEEP = 0.22; // rad steeper there: over the tops of the trees behind, with the pit filling the tall picture
const FRAME_RATE = 2.5; // 1/s: how fast the picture moves on to the next lifting point
const LOOK_HOLD = 1800; // ms after looking around until the camera takes over again

// 0 = standing or manoeuvring, 1 = travelling; only for a machine on the move, not for digging, crane work or walking
function travel(focus) {
  const top = focus.body?.drive?.maxSpeed;
  if (!top || focus.lift || focus.followAlways) return 0;
  return smoothstep(CRUISE_FROM, Math.max(CRUISE_FROM * 2, top * CRUISE_FULL), Math.abs(focus.speed));
}

export class CameraRig {
  constructor(camera, terrain) {
    this.camera = camera;
    this.terrain = terrain;
    this.yaw = 0; // orbit angle around the target (0 = camera south of target looking north)
    this.pitch = 0.42;
    this.dist = 10;
    this.distTarget = 10;
    this.target = new THREE.Vector3();
    this.smoothTarget = new THREE.Vector3();
    this.mode = 'orbit';
    this.lastLook = 0;
    this.boomSide = 0; // 1 or -1: which side of the boom the automatic view stands on, 0 = not chosen
    this.boomTarget = null; // the lifting point it was chosen for
    this.manualOrbit = false; // turned by the player: left alone until the crane slews again
    this.slabSide = 0; // 1 or -1: which side of the mixer the view of the slab stands on, 0 = not chosen
    this.frameX = this.frameZ = 0; // m from the usual orbit centre towards hook and lifting point
    this.frameY = 0; // m up
    this.back = 1; // times the usual distance
    this.cabYaw = 0;
    this.cabPitch = -0.08;
    this.shake = 0;
    this._v = new THREE.Vector3();
    this._q = new THREE.Quaternion();
    this.first = true;
    this.minDist = 3;
    this.maxDist = 40;
    this.buildings = []; // {x,z,r,solids}: neighbouring houses and what stands on the plots
    this.near = []; // those within reach this frame
    this.points = new Float64Array(5 * 3); // what has to stay in sight
    this.pointN = 0;
    this.way = 0; // how far out the camera is on its way from the machine, m
    this.yielding = false;
    this.work = 0; // 0 = pull in to the machine, 1 = rise above the hook at the same distance
    this.lastYaw = this.lastPitch = 0;
    this.turnYaw = this.turnPitch = 0; // rad/s
    this.framed = false;
    this._c = new THREE.Vector3();
    this.viewDist = 0;
    this.viewPitch = 0;
    this._pace = { x: 0, v: 0 };
    this._cruise = { x: 0, v: 0 };
    this.pace = 0; // how much the machine is travelling, eased
    this.cruise = 0; // the same, but 0 while the player looks around: how much of the speed view is on
    this.aim = this.pitch; // the player's pitch with the speed view on top
    this.lens = 0; // degrees the chase view is wider than normal
  }

  updateCruise(dt, focus, now) {
    const to = travel(focus);
    let shown = now - this.lastLook > LOOK_HOLD ? to : 0;
    if (shown && this.mode === 'orbit') shown *= smoothstep(CRUISE_ROOM[0], CRUISE_ROOM[1], this.groundRoom(focus));
    this.pace = this.ease(this._pace, to, dt);
    this.cruise = this.ease(this._cruise, shown, dt);
    this.lens = this.mode === 'orbit' ? CRUISE_LENS * this.cruise : 0;
  }

  // Leaving a pit or dropping off a bank, the ground rises behind the machine: how much air would be left
  // under the low camera there, looking a little further back than it stands.
  groundRoom(focus) {
    const p = focus.pos, y = p.y + (focus.height || 1.6), low = this.lowAim(1), slope = Math.sin(low);
    const c = Math.cos(low), sx = Math.sin(this.yaw) * c, sz = Math.cos(this.yaw) * c, d = this.dist * (1 + CRUISE_BACK);
    let room = Infinity;
    for (let s = 0.25; s <= 1.5; s += 0.125) {
      const at = d * s, h = y + slope * Math.min(at, d);
      room = Math.min(room, h - this.terrain.heightAt(p.x + sx * at, p.z + sz * at));
    }
    return room;
  }

  lowAim(cruise) {
    return this.pitch - cruise * clamp(this.pitch - CRUISE_LOW, 0, CRUISE_DROP);
  }

  ease(s, to, dt) {
    if (!this.first) settle(s, to, CRUISE_RATE, dt);
    // a cut starts settled, and a machine at rest gets exactly the player's own view back
    if (this.first || (Math.abs(s.x - to) < 5e-4 && Math.abs(s.v) < 5e-3)) { s.x = to; s.v = 0; }
    return s.x = clamp(s.x, 0, 1);
  }

  snap() {
    this.first = true;
  }

  // focus: { pos, heading, speed, height, dist, cab:{pos(world), quat} , hook:{pos} }
  update(dt, mouse, focus, now) {
    const sens = 0.0055;
    if (mouse.dx || mouse.dy) this.lastLook = now;
    this.updateCruise(dt, focus, now);
    if (!focus.lift) {
      this.boomSide = 0;
      this.boomTarget = null;
    }
    if (!focus.slab) this.slabSide = 0;
    if (this.mode === 'orbit') {
      this.yaw -= mouse.dx * sens;
      this.pitch = clamp(this.pitch + mouse.dy * sens, -0.15, 1.35);
      if (mouse.wheel) this.distTarget = clamp(this.distTarget * Math.pow(1.12, mouse.wheel), this.minDist, this.maxDist);
      this.target.copy(focus.pos);
      if (mouse.dx || mouse.dy) this.manualOrbit = true;
      if (focus.follow && now - this.lastLook > LOOK_HOLD) {
        if (focus.lift) {
          if (this.manualOrbit && focus.lift.vel.slew) {
            this.manualOrbit = false;
            this.boomSide = 0; // choose afresh
          }
          if (!this.manualOrbit) this.followBoom(focus, dt);
        } else if (focus.slab) {
          if (!this.manualOrbit) this.followPour(focus, dt);
        } else if (focus.pour) {
          if (!this.manualOrbit) this.yaw = dampAngle(this.yaw, focus.heading + Math.PI + POUR_ANGLE * (this.camera?.aspect < 0.9 ? 0.6 : 1), 1.6, dt);
        } else if (Math.abs(focus.speed) > 1.2 || focus.followAlways) {
          // drift back behind the machine while driving, unless the player looked around recently
          this.manualOrbit = false;
          // `beside`: digging, a little to one side of the arm, or it covers the bucket
          const behind = focus.heading + Math.PI + (focus.beside || 0) + (focus.speed < -0.5 ? Math.PI : 0);
          this.yaw = this.first && focus.beside ? wrapAngle(behind) : dampAngle(this.yaw, behind, focus.followAlways ? 1.1 : 1.6, dt);
        }
      }
      this.frameWork(focus, dt);
      this.target.y += focus.height || 1.6;
      if (this.first) {
        this.smoothTarget.copy(this.target);
        this.dist = this.distTarget;
      } else {
        this.smoothTarget.x = damp(this.smoothTarget.x, this.target.x, 10, dt);
        this.smoothTarget.y = damp(this.smoothTarget.y, this.target.y, 6, dt);
        this.smoothTarget.z = damp(this.smoothTarget.z, this.target.z, 10, dt);
      }
      this.dist = damp(this.dist, this.distTarget, 6, dt);
      // narrow (portrait) screens see little sideways: stand further back
      let d = this.dist * (this.camera && this.camera.aspect < 0.9 ? 1 + (0.9 - this.camera.aspect) * 0.9 : 1);
      d *= (1 + CRUISE_BACK * this.cruise) * this.back;
      this.aim = this.lowAim(this.cruise);
      if (this.back > 1) this.aim = Math.max(this.aim, Math.min(1.35, this.aim + DIG_STEEP * (this.back - 1) / (DIG_BACK - 1)));
      this.giveWay(dt, d, focus);
      d = this.viewDist;
      const cp = Math.cos(this.viewPitch), sp = Math.sin(this.viewPitch);
      const dir = this._v.set(Math.sin(this.yaw) * cp, sp, Math.cos(this.yaw) * cp);
      // pull in when the ground is in the way
      const T = this.terrain;
      for (let s = 0.25; s <= 1.0; s += 0.125) {
        const px = this.smoothTarget.x + dir.x * d * s, pz = this.smoothTarget.z + dir.z * d * s;
        const py = this.smoothTarget.y + dir.y * d * s;
        const gy = T.heightAt(px, pz) + 0.45;
        if (py < gy) {
          d = Math.max(this.minDist * 0.6, d * s - 0.3);
          break;
        }
      }
      const cam = this.camera;
      cam.position.set(this.smoothTarget.x + dir.x * d, this.smoothTarget.y + dir.y * d, this.smoothTarget.z + dir.z * d);
      const gy = T.heightAt(cam.position.x, cam.position.z) + 0.5;
      if (cam.position.y < gy) cam.position.y = gy;
      cam.up.set(0, 1, 0);
      cam.lookAt(this.smoothTarget);
    } else if (this.mode === 'cab' && focus.cab) {
      this.cabYaw = clamp(this.cabYaw - mouse.dx * sens, -2.2, 2.2);
      this.cabPitch = clamp(this.cabPitch - mouse.dy * sens, -1.0, 0.7);
      if (now - this.lastLook > 2500) {
        this.cabYaw = damp(this.cabYaw, focus.cabYawHint || 0, 1.2, dt);
        this.cabPitch = damp(this.cabPitch, focus.cabPitchHint ?? -0.08, 1.2, dt);
      }
      const cam = this.camera;
      // the head sways with braking and accelerating and bobs over bumps
      this.cabLean = damp(this.cabLean || 0, clamp(-(focus.accel || 0) * 0.012, -0.06, 0.06), 5, dt);
      this.cabBob = damp(this.cabBob || 0, clamp((focus.vy || 0) * 0.02, -0.04, 0.04), 8, dt);
      cam.position.copy(focus.cab.pos);
      this._q.setFromEuler(new THREE.Euler(this.cabPitch + this.cabLean * 0.8, this.cabYaw + Math.PI, 0, 'YXZ'));
      cam.quaternion.copy(focus.cab.quat).multiply(this._q);
      this._v.set(0, this.cabBob, this.cabLean).applyQuaternion(focus.cab.quat);
      cam.position.add(this._v);
    } else if (this.mode === 'hook' && focus.hook) {
      const cam = this.camera;
      cam.position.copy(focus.hook.from);
      cam.up.set(Math.sin(focus.heading), 0, Math.cos(focus.heading));
      cam.lookAt(focus.hook.at);
    }
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 2.5);
      const s = this.shake * 0.065;
      this.camera.position.x += Math.sin(this.shake * 32) * s * 0.45;
      this.camera.position.y += Math.sin(this.shake * 43) * s * 0.45;
    }
    if (this.workshopRoof) this.clearWorkshop();
    this.first = false;
  }

  // Crane work: stand a little to one side of the boom and turn with it.
  followBoom(focus, dt) {
    const { lift, lug, heading } = focus;
    // The side the lifting point is on: there the view looks past the boom at it, and trails on that side
    // while the crane turns to it. Chosen on the way to the first part and again with a load on the hook,
    // while it is raised. In between it is kept: neither a swinging hook nor the empty way back sends the
    // view across the boom.
    if (!this.boomSide || (lift.load && this.boomTarget !== lug)) {
      this.boomTarget = lug;
      const c = focus.pivot || focus.pos, at = lug || lift.hook;
      const turn = wrapAngle(Math.atan2(at.x - c.x, at.z - c.z) - heading);
      if (!this.boomSide || turn * this.boomSide > 0.1) this.boomSide = turn > 0 ? -1 : 1;
    }
    if (!lift.load) this.boomTarget = null; // set down and picked up again counts as new
    const slew = lift.vel.slew, side = this.boomSide;
    const limit = (slew ? Math.abs(slew) * 0.85 : 1.1) * dt;
    let next = dampAngle(this.yaw, heading + Math.PI + side * BOOM_ANGLE, slew ? BOOM_RATE : 0.8, dt);
    // The boom comes towards the camera: move off with it at once, or it sweeps across the hook. Only a
    // view that is far out to the side has the room to wait for it.
    if (slew * side > 0) {
      const lead = wrapAngle(this.yaw - heading - Math.PI) * side;
      next = lerp(this.yaw + slew * dt, next, smoothstep(BOOM_ANGLE * 1.5, BOOM_ANGLE * 3, lead));
    }
    this.yaw += clamp(wrapAngle(next - this.yaw), -limit, limit);
  }

  // Pouring the slab: past the cab, on the side with fewer things in the way or else the nearer one, and
  // there for the whole pour. A chute that swings to that side takes the view with it.
  followPour({ slab, heading }, dt) {
    if (!this.slabSide) this.slabSide = Math.sign(slab.left - slab.right) || (wrapAngle(this.yaw - heading) < 0 ? -1 : 1);
    const side = this.slabSide, to = heading + side * Math.max(SLAB_ANGLE, slab.chute * side + CHUTE_ROOM);
    this.yaw = this.first ? wrapAngle(to) : dampAngle(this.yaw, to, 1.6, dt);
  }

  // The usual orbit centre is halfway between crane and hook. Beside the boom it goes further out, and
  // towards a distant lifting point, so that narrow screens show hook and lugs together.
  // At the potholes it lies just past where the concrete lands, which keeps that above the prompt.
  // At the slab, seen from the cab, it stays a little short of that.
  // While digging it moves a little towards the truck body and the pit, whichever way the arm points.
  frameWork({ lift, lug, pour, slab, beside, between, follow }, dt) {
    let x = 0, y = 0, z = 0, back = 1;
    if (beside && between && follow) {
      const tall = this.camera?.aspect < 0.9, k = tall ? DIG_TALL : DIG_WIDE;
      x = (between.x - this.target.x) * k;
      z = (between.z - this.target.z) * k;
      if (tall) back = DIG_BACK;
    }
    this.back = this.first ? back : damp(this.back, back, FRAME_RATE, dt);
    if (Math.abs(this.back - back) < 1e-3) this.back = back;
    if (pour && (follow || !slab)) {
      const past = slab ? SLAB_AT : this.camera?.aspect < 0.9 ? 1.65 : 1.25; // an upright screen has the prompt higher up
      x = (pour.x - this.target.x) * past;
      z = (pour.z - this.target.z) * past;
      if (slab && this.camera?.aspect < 0.9) y = -SLAB_LOW;
    }
    if (lift && this.boomSide) {
      const h = lift.hook, t = this.target;
      const dx = lug ? lug.x - h.x : 0, dz = lug ? lug.z - h.z : 0;
      const wide = smoothstep(7, 12, Math.hypot(dx, dz)) * 0.25;
      x = (h.x - t.x) * (0.75 - wide) + dx * wide;
      z = (h.z - t.z) * (0.75 - wide) + dz * wide;
    }
    if (this.first) {
      this.frameX = x;
      this.frameY = y;
      this.frameZ = z;
    } else {
      this.frameX = damp(this.frameX, x, FRAME_RATE, dt);
      this.frameZ = damp(this.frameZ, z, FRAME_RATE, dt);
      this.frameY = Math.abs(this.frameY - y) < 1e-3 ? y : damp(this.frameY, y, FRAME_RATE, dt);
      if (!lift && Math.abs(this.frameX) + Math.abs(this.frameZ) < 0.005) this.frameX = this.frameZ = 0;
    }
    this.target.x += this.frameX;
    this.target.y += this.frameY;
    this.target.z += this.frameZ;
  }

  // Pulling in and rising (as for walls) would put the lens through this low roof.
  // Fade by horizontal clearance so even a fast orbit clears it before crossing an edge.
  clearWorkshop() {
    const roof = this.workshopRoof, a = this.smoothTarget, b = this.camera.position;
    let opacity = 1;
    if (this.mode === 'orbit') {
      // Separating axes of the projected sightline and the rectangular eaves.
      const dx = b.x - a.x, dz = b.z - a.z;
      const x = roof.position.x - a.x, z = roof.position.z - a.z;
      const gap = Math.max(
        Math.abs(x - dx / 2) - Math.abs(dx) / 2 - 5.7,
        Math.abs(z - dz / 2) - Math.abs(dz) / 2 - 3.7,
        (Math.abs(x * dz - z * dx) - 5.7 * Math.abs(dz) - 3.7 * Math.abs(dx)) / Math.max(0.001, Math.hypot(dx, dz))
      );
      // Leave room for the cab and the strip of road beyond the bumper.
      opacity = smoothstep(5, 10, gap);
    }
    roof.visible = opacity > 0;
    for (let i = 0; i < roof.children.length; i++) roof.children[i].material.opacity = opacity;
  }

  // ---------- houses in the way ----------
  // The camera stands on a path that starts at its normal place (way = full) and leads in to the machine,
  // rising at the end so that it never dips into the bodywork. During crane work it leads up instead, so
  // the hook stays as large and as central as before. Nothing in the way: exactly the normal place.
  giveWay(dt, full, focus) {
    const now = focus.lift ? 1 : 0;
    this.work = this.first ? now : damp(this.work, now, 4, dt);
    if (Math.abs(this.work - now) < 0.01) this.work = now;
    const dy = wrapAngle(this.yaw - this.lastYaw), dp = this.aim - this.lastPitch;
    const flick = Math.abs(dy) + Math.abs(dp) > FLICK * dt;
    // mouse input arrives unevenly: judge the turn over a few frames
    this.turnYaw = this.first || flick || dt <= 0 ? 0 : damp(this.turnYaw, dy / dt, 25, dt);
    this.turnPitch = this.first || flick || dt <= 0 ? 0 : damp(this.turnPitch, dp / dt, 25, dt);
    this.lastYaw = this.yaw;
    this.lastPitch = this.aim;
    this.inner = lerp(Math.min(focus.body ? 3.5 : 1.5, full * 0.6), full * 0.1, this.work);
    this.rise = lerp(Math.min(focus.body ? 7 : 3, full), full, this.work);

    let hard = full, soft = full;
    this.collectNear(full);
    if (this.near.length) {
      this.collectPoints(focus);
      hard = this.clearWay(full, full, 0, 0);
      if (Math.abs(this.turnYaw) + Math.abs(this.turnPitch) > 0.05) {
        for (let i = 0; i < SOON.length; i++) {
          const t = SOON[i], room = t * MAX_PULL * 0.8;
          if (hard > this.inner + room) hard = Math.min(hard, room + this.clearWay(full, hard - room, this.turnYaw * t, this.turnPitch * t));
        }
      }
      soft = hard;
      for (let i = 0; i < AHEAD.length; i++) {
        const a = AHEAD[i];
        if (soft > this.inner + a[2]) soft = Math.min(soft, a[2] + this.clearWay(full, soft - a[2], a[0], a[1]));
      }
    }
    if (this.first) {
      this.way = soft;
      this.yielding = soft < full;
    } else if (!this.yielding && soft >= full) this.way = full;
    else {
      this.yielding = true;
      const from = Math.min(this.way, full), least = from - MAX_PULL * dt;
      if (soft < from) {
        this.way = Math.max(damp(from, soft, 12, dt), least);
        if (this.way > hard) this.way = flick ? hard : Math.max(hard, least);
      } else {
        this.way = damp(from, soft, 2.5, dt);
        if (full - this.way < 0.02) { this.way = full; this.yielding = false; }
      }
    }
    this.setView(full, this.way, this.aim);
  }

  setView(full, way, pitch) {
    const up = this.rise > this.inner ? 1 - smoothstep(this.inner, this.rise, way) : 0;
    this.viewPitch = way >= full ? pitch : lerp(pitch, Math.max(pitch, 1.3), up);
    this.viewDist = lerp(way, full, this.work);
  }

  collectNear(full) {
    const s = this.smoothTarget;
    let n = 0;
    for (let i = 0; i < this.buildings.length; i++) {
      const b = this.buildings[i], reach = b.r + full + 1;
      if (b.solids.length && (b.x - s.x) ** 2 + (b.z - s.z) ** 2 < reach * reach) this.near[n++] = b;
    }
    this.near.length = n;
  }

  addPoint(x, y, z) {
    const i = this.pointN++ * 3;
    this.points[i] = x;
    this.points[i + 1] = y;
    this.points[i + 2] = z;
  }

  collectPoints(focus) {
    this.pointN = 0;
    const crane = focus.lift, v = focus.body, s = this.smoothTarget;
    if (crane) {
      const h = crane.hook, el = crane.load;
      this.addPoint(h.x, h.y, h.z);
      if (el) this.addPoint(el.pos.x, el.pos.y + el.built.top + 0.1, el.pos.z);
      return;
    }
    this.addPoint(s.x, s.y, s.z);
    if (!v) {
      this.addPoint(focus.pos.x, focus.pos.y + 0.3, focus.pos.z);
      return;
    }
    const c = Math.cos(v.heading), sn = Math.sin(v.heading), e = v.extent;
    for (let i = 0; i < 4; i++) {
      const x = i & 1 ? e.x : -e.x, z = i & 2 ? e.z1 : e.z0;
      this.addPoint(v.pos.x + x * c + z * sn, v.pos.y + 0.6, v.pos.z - x * sn + z * c);
    }
  }

  // The furthest place on the path, no further out than `from`, with everything in sight.
  clearWay(full, from, dyaw, dpitch) {
    const yaw = this.yaw + dyaw, pitch = Math.max(this.aim + dpitch, Math.min(this.aim, -0.15));
    this.framed = false;
    if (this.work) this.framed = this.hookFramed(full, full, yaw, pitch);
    if (this.isClear(full, from, yaw, pitch)) return from;
    let out = from;
    while (out > this.inner) {
      const at = Math.max(this.inner, out - STEP);
      if (this.isClear(full, at, yaw, pitch)) {
        let lo = at, hi = out;
        for (let i = 0; i < 6; i++) {
          const mid = (lo + hi) / 2;
          if (this.isClear(full, mid, yaw, pitch)) lo = mid; else hi = mid;
        }
        return lo;
      }
      out = at;
    }
    // no better view of the hook from above: leave the camera to the player
    return this.work > 0.5 ? from : this.inner;
  }

  place(full, way, yaw, pitch) {
    this.setView(full, way, pitch);
    const s = this.smoothTarget, h = Math.cos(this.viewPitch) * this.viewDist;
    return this._c.set(s.x + Math.sin(yaw) * h, s.y + Math.sin(this.viewPitch) * this.viewDist, s.z + Math.cos(yaw) * h);
  }

  isClear(full, way, yaw, pitch) {
    const c = this.place(full, way, yaw, pitch), p = this.points;
    for (let i = 0; i < this.near.length; i++) {
      const solids = this.near[i].solids;
      for (let j = 0; j < solids.length; j++) {
        const s = solids[j];
        if (insideSolid(s, c.x, c.y, c.z, GAP)) return false;
        for (let k = 0; k < this.pointN * 3; k += 3) if (lineHitsSolid(s, p[k], p[k + 1], p[k + 2], c.x, c.y, c.z)) return false;
      }
    }
    return !this.framed || this.hookFramed(full, way, yaw, pitch);
  }

  // Is the hook (the first point) inside the picture from there?
  hookFramed(full, way, yaw, pitch) {
    const c = this.place(full, way, yaw, pitch), p = this.points;
    const x = p[0] - c.x, y = p[1] - c.y, z = p[2] - c.z;
    const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(this.viewPitch), cp = Math.cos(this.viewPitch);
    const out = x * sy + z * cy;
    const ahead = -(out * cp + y * sp), side = x * cy - z * sy, up = y * cp - out * sp;
    const t = Math.tan((this.camera.fov || 58) * Math.PI / 360) * 0.99 * ahead;
    return ahead > 0 && Math.abs(up) < t && Math.abs(side) < t * (this.camera.aspect || 1);
  }

  setOrbitBehind(heading, dist = null) {
    this.manualOrbit = false;
    this.boomSide = 0;
    this.yaw = wrapAngle(heading + Math.PI);
    if (dist) this.distTarget = this.dist = dist;
  }
}
