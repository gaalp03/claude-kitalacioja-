import { ROADS } from '../world/layout.js';

function lug(p, yaw, lift) {
  return { x: p.x + lift.z * Math.sin(yaw), z: p.z + lift.z * Math.cos(yaw) };
}

// Search the slewing centre on a half-metre grid. Rank by coverage, then
// the smallest radial allowance for parking error across both ends of each lift.
export function craneParking(plot, crane) {
  const parts = plot.activeElements().filter(el => el.state !== 'placed').map(el => ({
    from: lug(el.pos, el.yaw, el.built.lift), to: lug(el.slot, el.slot.yaw, el.built.lift),
    limit: Math.min(24, Math.pow(crane.capacityTable.k / el.e.weight, 1 / crane.capacityTable.p)),
    pos: el.pos, half: el.built.half, c: Math.cos(el.yaw), s: Math.sin(el.yaw),
  }));
  if (!parts.length) return null;
  const footprint = crane.colliders.slice();
  for (const o of crane.outriggers) {
    for (const d of [1.8, 2.5, 3.23]) footprint.push({ x: o.s * d, z: o.z + o.s * .13, r: .45 });
  }
  const game = plot.game, q = {};
  function clear(x, z, c, s) {
    for (const col of footprint) {
      const px = x + col.x * c + col.z * s, pz = z - col.x * s + col.z * c, r = col.r + .1;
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
    let count = 0, margin = Infinity;
    for (const a of parts) {
      const u = Math.hypot(p.x - a.from.x, p.z - a.from.z), v = Math.hypot(p.x - a.to.x, p.z - a.to.z);
      const slack = Math.min(u - 3.7, v - 3.7, a.limit - u, a.limit - v);
      if (slack > 0) { count++; margin = Math.min(margin, slack); }
    }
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
