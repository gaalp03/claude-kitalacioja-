import { wrapAngle } from '../core/util.js';
import { segDist } from '../world/world.js';
import { ROADS } from '../world/layout.js';
import { lineHitsSolid } from '../world/sightline.js';
import { SLAB_ANGLE } from '../core/camera.js';

export const CLEARED = 2; // m around the lot in which the crew clears spoil heaps before the pour

function lug(p, yaw, lift) {
  return { x: p.x + lift.z * Math.sin(yaw), z: p.z + lift.z * Math.cos(yaw) };
}

// What the crane has to reach and keep clear of to lift `elements`, on the ground or still on the flatbed.
function craneJob(plot, crane, elements) {
  const parts = elements.filter(el => el.state !== 'placed').map(el => ({
    from: lug(el.pos, el.yaw, el.built.lift), to: lug(el.slot, el.slot.yaw, el.built.lift),
    limit: Math.min(24, Math.pow(crane.capacityTable.k / el.e.weight, 1 / crane.capacityTable.p)),
    pos: el.pos, half: el.built.half, c: Math.cos(el.yaw), s: Math.sin(el.yaw),
  }));
  const footprint = crane.colliders.slice();
  for (const o of crane.outriggers) {
    for (const d of [1.8, 2.5, 3.23]) footprint.push({ x: o.s * d, z: o.z + o.s * .13, r: .45 });
  }
  // How many parts can be lifted with the slewing centre at x, z, and the smallest radial allowance
  // for parking error across both ends of each lift.
  function reach(x, z) {
    let count = 0, margin = Infinity;
    for (const a of parts) {
      const u = Math.hypot(x - a.from.x, z - a.from.z), v = Math.hypot(x - a.to.x, z - a.to.z);
      const slack = Math.min(u - 3.7, v - 3.7, a.limit - u, a.limit - v);
      if (slack > 0) { count++; margin = Math.min(margin, slack); }
    }
    return { count, margin };
  }
  // Is the carrier with its outriggers out off the pit, the parts and the roads?
  function offSite(x, z, c, s, air) {
    for (const col of footprint) {
      const px = x + col.x * c + col.z * s, pz = z - col.x * s + col.z * c, r = col.r + air;
      if (plot.inPit(px, pz, r)) return false;
      for (const a of parts) {
        const dx = px - a.pos.x, dz = pz - a.pos.z;
        if (Math.abs(dx * a.c - dz * a.s) < a.half[0] + r && Math.abs(dx * a.s + dz * a.c) < a.half[1] + r) return false;
      }
      for (const road of ROADS) {
        const m = road.w / 2 + r;
        if (px >= Math.min(road.x0, road.x1) - m && px <= Math.max(road.x0, road.x1) + m &&
            pz >= Math.min(road.z0, road.z1) - m && pz <= Math.max(road.z0, road.z1) + m) return false;
      }
    }
    return true;
  }
  return { parts, footprint, reach, offSite };
}

// Can the crane lift every one of `elements` from right where it stands?
export function craneStandsWell(plot, crane, elements) {
  const { parts, reach, offSite } = craneJob(plot, crane, elements);
  const c = Math.cos(crane.heading), s = Math.sin(crane.heading), { x, z } = crane.pos;
  return reach(x + crane.pivotZ * s, z + crane.pivotZ * c).count === parts.length && offSite(x, z, c, s, 0);
}

// Is there a part among `elements` that the crane can hook on and carry to its slot from where it stands?
// Generous, unlike the search for a parking spot: `hook` and `slot` are how far beside a part's lugs and
// beside its slot the hook may be.
export function craneReachesAny(crane, elements, hook, slot) {
  const x = crane.pos.x + crane.pivotZ * Math.sin(crane.heading), z = crane.pos.z + crane.pivotZ * Math.cos(crane.heading);
  const { k, p } = crane.capacityTable;
  return elements.some((el) => {
    if (el.state === 'placed') return false;
    const from = lug(el.pos, el.yaw, el.built.lift), to = lug(el.slot, el.slot.yaw, el.built.lift);
    const far = Math.min(crane.maxReach, Math.pow(k / el.e.weight, 1 / p));
    return Math.hypot(x - from.x, z - from.z) < far + hook && Math.hypot(x - to.x, z - to.z) < far + slot;
  });
}

// Search the slewing centre on a half-metre grid. Rank by coverage, then by allowance.
export function craneParking(plot, crane, elements) {
  const { parts, footprint, reach, offSite } = craneJob(plot, crane, elements);
  if (!parts.length) return null;
  const game = plot.game, q = {};
  function clear(x, z, c, s) {
    if (!offSite(x, z, c, s, .1)) return false;
    // Only scan the valley colliders after the entire footprint fits locally.
    for (const col of footprint) {
      const r = col.r + .1;
      q.x = x + col.x * c + col.z * s;
      q.z = z - col.x * s + col.z * c;
      if (game.collideWithVehicles(q, r, crane) || game.world.collide(q, r)) return false;
    }
    return true;
  }
  const candidates = [];
  for (let i = -14; i <= 14; i += .5) for (let j = 0; j <= 14; j += .5) for (const side of [1, -1]) {
    const p = plot.toWorld(i, j * side);
    if (plot.inPit(p.x, p.z, 1.4)) continue;
    const { count, margin } = reach(p.x, p.z);
    if (count) candidates.push({ p, count, margin });
  }
  candidates.sort((a, b) => b.count - a.count || b.margin - a.margin);
  for (const { p, count, margin } of candidates) {
    for (let k = 0; k < 72; k++) {
      const angle = k * Math.PI / 36;
      const heading = plot.yaw + angle, c = Math.cos(heading), s = Math.sin(heading);
      const x = p.x - crane.pivotZ * s, z = p.z - crane.pivotZ * c;
      if (!clear(x, z, c, s)) continue;
      return { x, z, heading, count, margin, ring: false };
    }
  }
  return null;
}

// ---------- the dig stand ----------
const BED_NEAR = 3.2, BED_FAR = 7.9; // m from the boom foot to the truck body, inside the assist's 2.6 to 8.4
const DIG_NEAR = 4.75, DIG_FAR = 7.95; // m from the slewing centre in which the assist digs: 3.8 to 7 from the boom foot, which swings along
export const FOOT = 0.95; // boom foot ahead of the slewing centre
const BED = -1.2; // body centre behind the truck's
const TAIL = 3.1; // m around the slewing centre that the house needs to turn
const CELL = 0.6; // m between the samples of a pit
const VIEW = 18; // m behind the excavator where no tree may hide it from the digging view
const BESIDE = -0.65, BESIDE_OPEN = 0.45; // rad the digging view stands beside the arm: past the cab, and on the side without one
const CAM = { dist: 13, pitch: 0.42, ahead: 2.1, up: 2.6, tan: Math.tan(29 * Math.PI / 180) }; // the excavator's chase camera: `ahead` and `up` from the machine to the middle of the picture
const GAIN = 0.5; // m³ that moving to another stand has to bring into reach
const GAP = 0.8; // m of firm ground between the pit and the machines
const BUCKET_R = 1.2; // m around the bucket
const TURN_BACK = 1; // rad of swing worth one rad that the truck faces away from its road beyond a right angle
const BED_WIDE = 6.2; // m from the slewing centre at which a body behind the excavator's shoulder still shows on an upright phone
const CLEAR_BODY = 4; // m above the ground at which the bucket clears a truck body

// Does a tree stand between the excavator at x, z and a chase camera looking along `dir`?
function treeInView(trees, x, z, dir) {
  const s = Math.sin(dir), c = Math.cos(dir);
  for (let i = 0; i < trees.length; i++) {
    const t = trees[i];
    if (!t.tree) continue;
    const back = (x - t.x) * s + (z - t.z) * c;
    if (back > 0 && back < VIEW && Math.abs((t.x - x) * c - (t.z - z) * s) < 4) return true;
  }
  return false;
}

// How many corners of the pit lie outside a wide picture from the chase camera looking along `dir`.
function cornersLost({ def, pit }, x, z, heading, dir) {
  const s = Math.sin(dir), c = Math.cos(dir), sp = Math.sin(CAM.pitch), cp = Math.cos(CAM.pitch);
  const ox = x + CAM.ahead * Math.sin(heading), oz = z + CAM.ahead * Math.cos(heading);
  let lost = 0;
  for (let i = 0; i < 4; i++) {
    const px = def.x + (i & 1 ? pit.hx : -pit.hx) - ox, pz = def.z + (i & 2 ? pit.hz : -pit.hz) - oz;
    const fwd = px * s + pz * c, depth = CAM.dist + fwd * cp + CAM.up * sp;
    if (depth <= 0 || Math.abs(px * c - pz * s) > CAM.tan * 1.76 * depth || Math.abs(fwd * sp - CAM.up * cp) > CAM.tan * depth) lost++;
  }
  return lost;
}

// How far beside the arm the camera stands while the excavator digs at x, z, facing `heading`: on the
// side of the cab, from where the arm hides least and the whole pit shows, unless a tree is in the way there
// or more of the pit leaves the picture.
export function digView(plot, colliders, x, z, heading) {
  const cost = (beside) => (treeInView(colliders, x, z, heading + beside) ? 10 : 0) + cornersLost(plot, x, z, heading, heading + beside);
  return cost(BESIDE_OPEN) < cost(BESIDE) ? BESIDE_OPEN : BESIDE;
}

// How much stands between the concrete landing at `land` and a chase camera to the left (-) or right (+) of
// the mixer's cab: trees and houses, and other machines too high to look over. Written to `out`.
export function pourSides({ world, rig, vehicles }, mixer, land, out) {
  out.left = out.right = 0;
  const far = CAM.dist * Math.cos(CAM.pitch), up = CAM.up + CAM.dist * Math.sin(CAM.pitch);
  for (let side = -1; side <= 1; side += 2) {
    const yaw = mixer.heading + side * SLAB_ANGLE, s = Math.sin(yaw), c = Math.cos(yaw);
    // does something at x, z, `r` wide and `h` high, reach the line of sight?
    const hides = (x, z, r, h) => {
      const at = (x - land.x) * s + (z - land.z) * c;
      return at > 0 && at < far + r && Math.abs((x - land.x) * c - (z - land.z) * s) < r && h > up * (at - r) / far;
    };
    let n = 0;
    for (const t of world.colliders) if (t.tree && hides(t.x, t.z, 3, Infinity)) n++;
    for (const v of vehicles) if (v !== mixer && hides(v.pos.x, v.pos.z, 2, 3)) n++;
    const { x, y, z } = land;
    for (const b of rig?.buildings || []) if (b.solids.some((o) => lineHitsSolid(o, x, y, z, x + s * far, y + up, z + c * far))) n += 2;
    if (side < 0) out.left = n; else out.right = n;
  }
}

// What is left to dig in the pit, as [x, z, m of soil].
function soilLeft(plot) {
  const T = plot.game.world.terrain, floor = plot.lotLevel - plot.pitDepth, { x, z } = plot.def, { hx, hz } = plot.pit;
  const out = [];
  for (let i = x - hx + CELL / 2; i < x + hx; i += CELL) for (let j = z - hz + CELL / 2; j < z + hz; j += CELL) {
    const left = T.heightAt(i, j) - floor;
    if (left > 0.06) out.push([i, j, left]);
  }
  return out;
}

// Can the bucket of an excavator standing at `at` dig at x, z?
export function canReach(at, x, z) {
  const d2 = (x - at.x) ** 2 + (z - at.z) ** 2;
  return d2 > DIG_NEAR * DIG_NEAR && d2 < DIG_FAR * DIG_FAR;
}

function inReach(soil, at) {
  let sum = 0;
  for (const [x, z, left] of soil) if (canReach(at, x, z)) sum += left;
  return sum * CELL * CELL;
}

// m³ the excavator can dig from where it stands.
export function soilInReach(plot, ex) {
  return inReach(soilLeft(plot), ex.pos);
}

// Where the crew parks the excavator and the truck for a new pit: the free stand with the most soil in
// reach, preferably with no tree in the player's view, that also has room for the truck body beside it.
// Returns { excavator, truck } as { x, z, heading }; truck is null if only the excavator fits, and the
// whole answer is null if that does not either.
// `gain`: only stands that bring this many m³ more into reach than the current one.
// `keepOff`: only stands the excavator can drive to with the truck left where it is now.
// `at`: only the truck is wanted, beside this stand and clear of the excavator where it is now.
export function digStand(plot, ex, truck, { gain = 0, keepOff = false, at: stay = null } = {}) {
  const { game, def, pit, design } = plot, { world, jobs } = game, T = world.terrain;
  const near = (c, r) => Math.abs(c.x - def.x) < plot.lot.hx + r && Math.abs(c.z - def.z) < plot.lot.hz + r;
  // only what stands around this lot
  const site = Object.assign(Object.create(world), { colliders: world.colliders.filter((c) => near(c, 14 + (c.r || Math.hypot(c.hx, c.hz)))) });
  const loose = (world.loose || []).filter((p) => near(p.pos, 14));
  const roads = [...ROADS, ...(world.drives || [])];
  const lots = jobs.plots.filter((p) => p !== plot && p.lot);
  // the strip beside the house where the prefab parts are laid down
  const strip = { x0: -def.lotW / 2, x1: -design.W / 2 - 1, hz: Math.max(design.W, design.D) / 2 };
  const q = { x: 0, z: 0 }, out = {};

  // Does machine `v` fit at x, z? `parked`: other machines in the way.
  const fits = (v, x, z, heading, parked, onRoad = false) => {
    const c = Math.cos(heading), s = Math.sin(heading);
    for (const col of v.colliders) {
      const px = x + col.x * c + col.z * s, pz = z - col.x * s + col.z * c, { r } = col;
      if (plot.inPit(px, pz, r + GAP)) return false;
      if (!onRoad) {
        const l = plot.toLocal(px, pz);
        if (l.x > strip.x0 - r && l.x < strip.x1 + r && Math.abs(l.z) < strip.hz + r) return false;
        for (const road of roads) if (segDist(px, pz, road).d < road.w / 2 + r + 0.2) return false;
      }
      for (const p of lots) if (p.inLot(px, pz, r)) return false;
      // batter boards at the ends of the string lines
      for (const [bx, bz] of [[pit.hx, pit.hz + 1.6], [pit.hx + 1.6, pit.hz]]) {
        if (Math.hypot(Math.abs(px - def.x) - bx, Math.abs(pz - def.z) - bz) < r + 0.4) return false;
      }
      for (const p of loose) if (Math.hypot(px - p.pos.x, pz - p.pos.z) < r + p.def.r) return false;
      q.x = px; q.z = pz;
      if (site.collide(q, r + 0.4, out)) return false;
      for (const other of parked) {
        q.x = px; q.z = pz;
        if (other.collideCircle?.(q, r + 0.5)) return false;
      }
    }
    // flat enough under every wheel
    let lo = Infinity, hi = -Infinity;
    for (const ct of v.contacts) {
      const h = T.heightAt(x + ct.x * c + ct.z * s, z - ct.x * s + ct.z * c);
      lo = Math.min(lo, h);
      hi = Math.max(hi, h);
    }
    return hi - lo <= 0.45;
  };

  // The truck's body within reach, a short swing from the pit, and free to drive off towards the road.
  const truckBeside = (at, parked, bucket = null) => {
    let best = null;
    const fx = at.x + FOOT * Math.sin(at.heading), fz = at.z + FOOT * Math.cos(at.heading);
    for (let i = 0; i < 24; i++) {
      const swing = (i - 11.5) * Math.PI / 12, dir = at.heading + swing;
      for (let d = 5.4; d <= 8; d += 0.4) {
        const bx = at.x + d * Math.sin(dir), bz = at.z + d * Math.cos(dir);
        const reach = Math.hypot(bx - fx, bz - fz);
        if (reach < BED_NEAR || reach > BED_FAR || plot.inPit(bx, bz, 1)) continue;
        const wide = Math.abs(swing) > Math.PI / 2 ? Math.max(0, d - BED_WIDE) * 0.6 : 0;
        for (let k = 0; k < 24; k++) {
          const heading = k * Math.PI / 12, s = Math.sin(heading), c = Math.cos(heading);
          const x = bx - BED * s, z = bz - BED * c;
          const away = Math.abs(wrapAngle(heading - Math.atan2(def.access.x - x, def.access.z - z)));
          const cost = Math.abs(swing) + away * 0.4 + Math.max(0, away - Math.PI / 2) * TURN_BACK + Math.abs(d - 6.4) * 0.15 + wide;
          if (best && cost >= best.cost) continue;
          if (truck.colliders.some((col) => Math.hypot(x + col.z * s - at.x, z + col.z * c - at.z) < TAIL + col.r)) continue;
          if (bucket && truck.colliders.some((col) => Math.hypot(x + col.z * s - bucket.x, z + col.z * c - bucket.z) < BUCKET_R + col.r)) continue;
          if (!fits(truck, x, z, heading, parked)) continue;
          if (![2.5, 5].every((m) => fits(truck, x + m * s, z + m * c, heading, parked, true))) continue;
          best = { x, z, heading, cost };
        }
      }
    }
    return best;
  };

  const others = game.vehicles.filter((v) => v !== ex && v !== truck);
  if (stay) {
    if (!near(stay, 8)) return null;
    const bucket = ex.dropPoint(); // hanging low, it needs room as well
    const beside = truckBeside(stay, [...others, ex], bucket.y < ex.y + CLEAR_BODY ? bucket : null);
    return beside && { excavator: stay, truck: { x: beside.x, z: beside.z, heading: beside.heading } };
  }

  const trees = world.colliders.filter((c) => c.tree && near(c, VIEW + 12));
  const hidden = (x, z, heading) => treeInView(trees, x, z, heading + digView(plot, trees, x, z, heading));

  const soil = soilLeft(plot), stands = [];
  const total = soil.reduce((sum, s) => sum + s[2], 0) * CELL * CELL;
  if (!total) return null;
  const least = gain && inReach(soil, ex.pos) + gain;
  const road = Math.hypot(def.access.x - def.x, def.access.z - def.z);
  for (let i = -pit.hx - 7; i <= pit.hx + 7; i += 0.5) for (let j = -pit.hz - 7; j <= pit.hz + 7; j += 0.5) {
    const x = def.x + i, z = def.z + j;
    if (plot.inPit(x, z, 2)) continue;
    const heading = Math.atan2(-i, -j), sum = inReach(soil, { x, z });
    if (!sum || sum < least) continue;
    // a clear view is worth a tenth of the pit; of two equal ones, the side towards the road
    const rank = sum / total - (hidden(x, z, heading) ? 0.1 : 0) - 0.03 * Math.hypot(def.access.x - x, def.access.z - z) / road;
    stands.push({ x, z, heading, rank });
  }
  stands.sort((a, b) => b.rank - a.rank);
  const withTruck = [...others, truck];
  let alone = null;
  for (const { x, z, heading } of stands) {
    if (!fits(ex, x, z, heading, keepOff ? withTruck : others)) continue;
    const at = { x, z, heading }, beside = truckBeside(at, others);
    if (beside) return { excavator: at, truck: { x: beside.x, z: beside.z, heading: beside.heading } };
    if (!alone && fits(ex, x, z, heading, withTruck)) alone = at;
  }
  return alone && { excavator: alone, truck: null };
}

// ---------- spoil heaps ----------
const HEAP_R = 2.2; // m from the middle of a heap to its foot
const HEAP_TOP = 1, HEAP_HIGH = 1.6; // m, no more soil on a heap this high while there is room elsewhere, and at all
const HEAP_NEAR = 5, HEAP_FAR = 8; // m from the slewing centre: clear of the tracks, in reach with the bucket up

// Where the excavator can empty its bucket beside the pit once no more spoil has to be hauled: the spot
// with the shortest swing whose heap stays out of the pit, off the road and clear of machines and stores,
// inside the area the crew clears for the formwork. Returns { x, z } or null.
// `loaded`: the bucket is full already, so a heap that has grown a little too high since will do.
export function heapSpot(plot, ex, loaded = false) {
  const more = loaded ? 0.5 : 0;
  return lowHeap(plot, ex, HEAP_TOP + more) || lowHeap(plot, ex, HEAP_HIGH + more);
}

function lowHeap(plot, ex, top) {
  const { game, def, lot } = plot, { world } = game, T = world.terrain, { x: cx, z: cz } = ex.pos;
  const roads = [...ROADS, ...(world.drives || [])], yaw = ex.heading + ex.swing;
  const q = { x: 0, z: 0 }, spots = [];
  const hx = lot.hx + CLEARED - HEAP_R, hz = lot.hz + CLEARED - HEAP_R;
  for (let x = def.x - hx; x <= def.x + hx; x += 0.5) for (let z = def.z - hz; z <= def.z + hz; z += 0.5) {
    const d = Math.hypot(x - cx, z - cz);
    if (d < HEAP_NEAR || d > HEAP_FAR || plot.inPit(x, z, 0.6 + HEAP_R)) continue;
    if (T.raisedAt(x, z) > top) continue;
    spots.push({ x, z, cost: Math.abs(wrapAngle(Math.atan2(x - cx, z - cz) - yaw)) + Math.abs(d - 6.5) * 0.1 });
  }
  spots.sort((a, b) => a.cost - b.cost);
  const free = ({ x, z }) => {
    if (roads.some((road) => segDist(x, z, road).d < road.w / 2 + HEAP_R)) return false;
    if ((world.loose || []).some((p) => Math.hypot(x - p.pos.x, z - p.pos.z) < HEAP_R + p.def.r)) return false;
    if (game.crew?.workers?.some((w) => w.group.visible && Math.hypot(x - w.pos.x, z - w.pos.z) < 1.5)) return false;
    // both push the point they test, so it is set again for each
    for (const v of game.vehicles) {
      q.x = x; q.z = z;
      if (v !== ex && v.collideCircle?.(q, HEAP_R)) return false;
    }
    q.x = x; q.z = z;
    return !world.collide(q, HEAP_R);
  };
  const best = spots.find(free);
  return best ? { x: best.x, z: best.z } : null;
}

// Where to dig on once a stand is used up: its outline is on the ground, so it stays clear of the
// truck as well, unless the only room left is where the truck stands now (SCOOP moves both).
export function nextStand(plot, ex, truck) {
  return digStand(plot, ex, truck, { gain: GAIN, keepOff: true })
    || (ex.controlScheme === 'assist' ? digStand(plot, ex, truck, { gain: GAIN }) : null);
}

// Where the crew parks the empty truck when it is fetched from the yard: beside the excavator, or beside
// its next stand once nothing is left in reach of this one and the bucket is empty. Null if there is no room.
export function truckStand(plot, ex, truck) {
  const next = ex.fill <= ex.capacity * 0.35 && !soilInReach(plot, ex) && (plot.stand || nextStand(plot, ex, truck)?.excavator);
  return digStand(plot, ex, truck, { at: next || { x: ex.pos.x, z: ex.pos.z, heading: ex.heading } })?.truck || null;
}
