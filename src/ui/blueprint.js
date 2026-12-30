// A small drawing of a house, made from the same design data as the crane's elements: what already
// stands is painted in, the rest is still lines on blueprint paper. Shown wherever a menu talks about
// the house being built or the one that is up next. Given a look's house colours, it draws the finished
// house in those instead (the first one of the next valley), leaving the materials alone.
import { WALL_H, FLOOR_T } from '../game/designs.js';
import { mats } from '../world/materials.js';

// Walls and roofs take the colour of the house's own material, which changes with the valley.
const COLORS = { slab: 0xa9adb1, window: 0x86c3e8, door: 0x8a5a36, garage: 0xe3e6e8 };
const shade = (name, k, house) => {
  const hex = COLORS[name] ?? house?.[name] ?? mats()[name].color.getHex();
  return '#' + [16, 8, 0].map((s) => Math.round(((hex >> s) & 255) * k).toString(16).padStart(2, '0')).join('');
};

export function houseSketch(plot, house = null) {
  const { W, D, wallMat, roofMat } = plot.design;
  const placed = new Set(plot.elements.filter((el) => el.state === 'placed').map((el) => el.e));
  const slab = !!house || !['locked', 'dig', 'pour'].includes(plot.state);
  const box = { l: Infinity, r: -Infinity, t: Infinity, b: -Infinity };
  let out = '';
  // building coordinates seen from above the front corner; later faces cover earlier ones
  const face = (on, color, k, ...pts) => {
    const at = pts.map(([x, y, z]) => {
      const u = (x - z) * 0.866, v = (x + z) * 0.5 - y;
      box.l = Math.min(box.l, u); box.r = Math.max(box.r, u);
      box.t = Math.min(box.t, v); box.b = Math.max(box.b, v);
      return u.toFixed(2) + ',' + v.toFixed(2);
    });
    out += `<polygon points="${at.join(' ')}"${on ? ` class="on" style="fill:${shade(color, k, house)}"` : ''}/>`;
  };
  // the three sides of a slab that can be seen
  const block = (on, color, x0, x1, y0, y1, d) => {
    face(on, color, 1, [x0, y1, -d], [x1, y1, -d], [x1, y1, d], [x0, y1, d]);
    face(on, color, 0.85, [x0, y0, d], [x1, y0, d], [x1, y1, d], [x0, y1, d]);
    face(on, color, 0.7, [x1, y0, d], [x1, y0, -d], [x1, y1, -d], [x1, y1, d]);
  };
  const wall = (e, on) => {
    const [x, y, z] = e.pos, c = Math.cos(e.yaw), s = Math.sin(e.yaw), k = e.side === 'left' ? 0.8 : 1;
    const part = (color, a, b, y0, y1) => face(on, color, k, [x + a * c, y + y0, z - a * s], [x + b * c, y + y0, z - b * s], [x + b * c, y + y1, z - b * s], [x + a * c, y + y1, z - a * s]);
    part(wallMat, -e.len / 2, e.len / 2, 0, e.h);
    if (e.side !== 'front' && e.side !== 'left') return; // the far walls show their inside
    if (e.band) part(e.band, -e.len / 2, e.len / 2, 0, 0.45);
    for (const [mid, w, h, b, type, paint] of e.openings) part(paint || type, mid - w / 2 - e.len / 2, mid + w / 2 - e.len / 2, b, b + h);
    if (e.clock) {
      const { y: cy, r } = e.clock, ring = (color, r) => face(on, color, k, ...Array.from({ length: 12 }, (_, i) => [x + Math.cos((i * Math.PI) / 6) * r, y + cy + Math.sin((i * Math.PI) / 6) * r, z]));
      ring('steelDark', r);
      ring('frameWhite', r * 0.8);
    }
  };
  const gable = (e, on) => {
    const s = e.side === 'front' ? 1 : -1, H = e.pos[1], x = W / 2 + e.ov, z = s * (D / 2 + e.ov), eave = H - (e.rise * e.ov) / (D / 2);
    const slope = () => face(on, roofMat, s > 0 ? 1 : 0.75, [-x, eave, z], [x, eave, z], [x, H + e.rise, 0], [-x, H + e.rise, 0]);
    if (s < 0) slope();
    face(on, wallMat, 0.8, [W / 2, H, (s * D) / 2], [W / 2, H, 0], [W / 2, H + e.rise, 0]);
    if (s > 0) slope();
  };
  block(slab, 'slab', -W / 2 - 0.2, W / 2 + 0.2, -0.35, 0, D / 2 + 0.2);
  for (const ph of plot.phases) {
    // far parts first
    for (const e of [...ph.elements].sort((a, b) => a.pos[0] + a.pos[2] - b.pos[0] - b.pos[2])) {
      const on = !!house || placed.has(e);
      if (e.roof === 'gable') gable(e, on);
      else if (e.roof) block(on, e.kind === 'floor' ? 'slab' : roofMat, e.pos[0] - e.W / 2, e.pos[0] + e.W / 2, e.pos[1], e.pos[1] + (e.kind === 'floor' ? FLOOR_T : 0.4), e.D / 2);
      else wall(e, on);
    }
  }
  const m = WALL_H * 0.2;
  const view = [box.l - m, box.t - m, box.r - box.l + 2 * m, box.b - box.t + 2 * m].map((v) => v.toFixed(2)).join(' ');
  return `<svg class="bp${slab ? ' started' : ''}" viewBox="${view}" aria-hidden="true">${out}</svg>`;
}
