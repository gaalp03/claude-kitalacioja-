// What the supplier's flatbed and the valley's car share: they follow a scripted route, look along it
// for machines and people in the way and stop short of them.
import { Vehicle } from '../vehicles/vehicle.js';
import { clamp, approach, angleDiff } from '../core/util.js';

const KEEP = 3; // m it stays short of whatever is in the way
const CREEP = 1; // m of extra room before it pulls up again
const EASY = 2; // m/s², an unhurried stop
const NEW_STOP = 5; // m driven until the next halt counts as another stop
const STEP = 0.5; // m between two looks along the route
export const NEARLY = 6; // m short of where it wants to wait it settles for where it stands instead of asking

// The box of a vehicle (see Vehicle.outline()) standing at x, z.
function setBody(o, x, z, heading) {
  const s = Math.sin(heading), c = Math.cos(heading), { mid } = o;
  o.x = x + mid * s;
  o.z = z + mid * c;
  o.s = s;
  o.c = c;
}
// Is there a line along one of `a`'s sides with the two boxes on either side of it?
function parted(a, b) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const cos = Math.abs(a.c * b.c + a.s * b.s), sin = Math.abs(a.c * b.s - a.s * b.c);
  return Math.abs(dx * a.c - dz * a.s) > a.hx + b.hx * cos + b.hz * sin ||
    Math.abs(dx * a.s + dz * a.c) > a.hz + b.hx * sin + b.hz * cos;
}
export const boxesTouch = (a, b) => !parted(a, b) && !parted(b, a);

// A subclass sets its `plan`, `path` and `target` and brings waitForRoad(dt), reach(target) and aim().
export class RoadUser extends Vehicle {
  constructor(game, opts) {
    super(game, opts);
    const { x, z0, z1 } = Object.assign(this.plan, opts.plan);
    this.path = [];
    this.target = 0;
    this.probing = false; // looking at a way it does not have to take: whoever is beside it counts too
    this._body = { x: 0, z: 0, s: 0, c: 1, hx: x, hz: (z1 - z0) / 2, mid: (z0 + z1) / 2 };
    this._ghost = { x: 0, z: 0, heading: 0, steer: 0, target: 0 };
    this._aim = { x: 0, z: 0 };
    this._foot = { who: 'player', x: 0, z: 0, s: 0, c: 1, hx: 0, hz: 0 };
    this._near = [];
  }

  clearRoad() {
    this.braking = false;
    this.blocker = '';
    this.stopT = 0; // s waited at the current stop
    this.stopRun = 0; // m driven since
    this.carT = 0; // s waited for a car
    this.passing = []; // who it no longer waits for: machine types or 'player'
  }

  // How far it has to turn to face its route from x, z.
  bearing(x, z, heading, target) {
    const at = this.aim(x, z, target);
    return angleDiff(heading, Math.atan2(at.x - x, at.z - z));
  }

  // Everyone within `range` who could be in the way.
  gatherTraffic(range) {
    const near = this._near, g = this.game;
    near.length = 0;
    const reach = range + 16; // both bodies, with an arm stretched out
    for (const v of g.vehicles) {
      if (Math.abs(v.pos.x - this.pos.x) > reach || Math.abs(v.pos.z - this.pos.z) > reach) continue;
      for (const box of v.outline()) {
        box.who = v.type;
        near.push(box);
      }
    }
    const p = g.player;
    if (!g.active && p?.pos) {
      const foot = this._foot;
      foot.x = p.pos.x;
      foot.z = p.pos.z;
      foot.hx = foot.hz = p.radius;
      near.push(foot);
    }
    return near;
  }

  // Metres it can roll along its route before it touches something; Infinity if `range` is clear.
  // Follows the same steering as update(), so corners are covered as they will be driven.
  roomAhead(range) {
    const near = this.gatherTraffic(range), body = this._body, g = this._ghost, d = this.drive;
    const met = this._met || (this._met = new Set());
    met.clear();
    g.x = this.pos.x;
    g.z = this.pos.z;
    g.heading = this.heading;
    g.steer = this.steer;
    g.target = this.target;
    setBody(body, g.x, g.z, g.heading);
    let n = 0;
    for (const box of near) {
      if (boxesTouch(body, box)) {
        if (this.passing.includes(box.who)) met.add(box.who);
        else if ((box.x - g.x) * body.s + (box.z - g.z) * body.c > this.plan.z1) {
          this.blocker = box.who;
          return 0;
        } else if (this.probing) return 0;
        else continue; // beside or under the bed already: waiting would not help
      }
      near[n++] = box;
    }
    near.length = n;
    for (let s = 0; n && s < range; s += STEP) {
      const goal = this.path[g.target];
      if (!goal) break;
      const dx = goal.x - g.x, dz = goal.z - g.z;
      const err = this.bearing(g.x, g.z, g.heading, g.target);
      const x = g.x, z = g.z, heading = g.heading;
      const v = clamp(this.speed, 4, Math.abs(err) > 0.4 ? 5 : d.maxSpeed);
      const lock = d.maxSteer * (1 - v / d.maxSpeed * 0.55);
      g.steer = approach(g.steer, clamp(err * 2.2, -1, 1) * lock, d.steerRate * STEP / v);
      g.heading += STEP * Math.tan(g.steer) / d.wheelbase;
      g.x += Math.sin(g.heading) * STEP;
      g.z += Math.cos(g.heading) * STEP;
      if (Math.hypot(dx, dz) < this.reach(g.target)) g.target++;
      setBody(body, g.x, g.z, g.heading);
      let first = null, room = 1;
      for (const box of near) {
        if (!boxesTouch(body, box)) continue;
        if (this.passing.includes(box.who)) { met.add(box.who); continue; }
        // where within this step
        let lo = 0, hi = 1;
        for (let i = 0; i < 5; i++) {
          const m = (lo + hi) / 2;
          setBody(body, x + (g.x - x) * m, z + (g.z - z) * m, heading + (g.heading - heading) * m);
          if (boxesTouch(body, box)) hi = m; else lo = m;
        }
        setBody(body, g.x, g.z, g.heading);
        if (!first || lo < room) { first = box; room = lo; }
      }
      if (first) {
        this.blocker = first.who;
        return s + room * STEP;
      }
    }
    // whoever it drove past may stop it again later
    if (this.passing.length) this.passing = this.passing.filter(who => met.has(who));
    this.blocker = '';
    return Infinity;
  }

  // Brake for whoever is in the way within `rest` metres. Returns the pedal, 0 (drive on) to 1 (hold).
  giveWay(dt, rest = Infinity) {
    const v = Math.max(0, this.speed);
    if (this.stopT > 0) {
      this.stopRun += v * dt;
      if (this.stopRun > NEW_STOP) this.stopT = this.stopRun = 0;
    }
    const room = this.roomAhead(Math.min(v * v / (2 * EASY) + KEEP + 4, rest + KEEP)) - KEEP;
    const need = room > 0.02 ? v * v / (2 * room) : Infinity;
    if (room === Infinity) this.braking = false;
    else if (v < 0.3) this.braking = room <= CREEP;
    else if (need > EASY) this.braking = true;
    else if (need < EASY / 2) this.braking = false;
    if (!this.braking) return 0;
    if (v < 0.3 && rest > NEARLY) this.waitForRoad(dt);
    return v < 0.6 ? 1 : Math.min(1, need / this.drive.brake);
  }

  // nothing pushes it around
  resolveCollisions() {
    return false;
  }
}
