// Simple convex solids standing in for walls and roofs, so the chase camera can tell whether a house is
// in its way. A solid is an upright box turned by yaw, optionally cut off by one roof slope:
// |x| <= hx, z0 <= z <= z1, y0 <= y <= y1 and y + slope * z <= top (local axes, y in world height).

export function makeSolid(x, y, z, yaw, hx, z0, z1, y0, y1, slope = 0, top = 0) {
  return { x, z, cos: Math.cos(yaw), sin: Math.sin(yaw), hx, z0, z1, y0: y + y0, y1: y + y1, slope, top: y + top, tilt: Math.hypot(1, slope) };
}

// One roof half: a wedge from the ridge at local z = 0 down to z = run, where it is `drop` lower.
function roofHalf(x, y, z, yaw, hx, run, drop) {
  return makeSolid(x, y, z, yaw, hx, 0, run, -drop - 0.25, 0, drop / run, 0);
}

// A prefab element standing in its slot (see game/elements.js for the shapes).
export function elementSolid(e, slot) {
  if (e.roof === 'gable') {
    const run = e.D / 2 + e.ov;
    const back = -e.D / 4; // the ridge, seen from the middle of this half
    return roofHalf(slot.x + Math.sin(slot.yaw) * back, slot.y + e.rise + 0.25, slot.z + Math.cos(slot.yaw) * back,
      slot.yaw, e.W / 2 + 0.35, run, run * e.rise / (e.D / 2));
  }
  if (e.roof === 'flat') return makeSolid(slot.x, slot.y, slot.z, slot.yaw, e.W / 2, -e.D / 2, e.D / 2, 0, e.kind === 'floor' ? 0.22 : 0.56);
  return makeSolid(slot.x, slot.y, slot.z, slot.yaw, e.len / 2, -e.t / 2, e.t / 2, 0, e.h);
}

// A finished neighbourhood house (props.js simpleHouse): its ridge runs along local z.
export function houseSolids({ w, d, h, rh, ov }, x, y, z, yaw) {
  const eave = 0.35 + h, run = w / 2 + ov;
  return [
    makeSolid(x, y, z, yaw, w / 2, -d / 2, d / 2, 0, eave),
    roofHalf(x, y + eave + rh + 0.15, z, yaw + Math.PI / 2, d / 2 + ov, run, rh),
    roofHalf(x, y + eave + rh + 0.15, z, yaw - Math.PI / 2, d / 2 + ov, run, rh),
  ];
}

export function insideSolid(s, x, y, z, m = 0) {
  if (y < s.y0 - m || y > s.y1 + m) return false;
  const dx = x - s.x, dz = z - s.z;
  const lx = dx * s.cos - dz * s.sin;
  if (lx < -s.hx - m || lx > s.hx + m) return false;
  const lz = dx * s.sin + dz * s.cos;
  return lz >= s.z0 - m && lz <= s.z1 + m && (!s.slope || y + s.slope * lz <= s.top + m * s.tilt);
}

// Does the line from a to b enter the solid? A line that starts inside does not count.
const span = new Float64Array(2); // the part of the line still inside all sides so far, 0..1
function clip(p, dir, lo, hi) {
  if (Math.abs(dir) < 1e-9) return p >= lo && p <= hi;
  const a = (lo - p) / dir, b = (hi - p) / dir;
  span[0] = Math.max(span[0], Math.min(a, b));
  span[1] = Math.min(span[1], Math.max(a, b));
  return span[0] <= span[1];
}
export function lineHitsSolid(s, ax, ay, az, bx, by, bz) {
  span[0] = 0; span[1] = 1;
  if (!clip(ay, by - ay, s.y0, s.y1)) return false;
  const px = ax - s.x, pz = az - s.z, dx = bx - ax, dz = bz - az;
  if (!clip(px * s.cos - pz * s.sin, dx * s.cos - dz * s.sin, -s.hx, s.hx)) return false;
  const lz = px * s.sin + pz * s.cos, dl = dx * s.sin + dz * s.cos;
  if (!clip(lz, dl, s.z0, s.z1)) return false;
  if (s.slope && !clip(ay + s.slope * lz, by - ay + s.slope * dl, -Infinity, s.top)) return false;
  return span[0] > 0;
}
