// Draws the valley from above out of the same data the 3D world is built from: ground heights and
// materials (with every pit and heap dug so far), roads, trees, houses, yards and plots. The world map
// and the minimap share it. All drawing is in metres: the caller scales the canvas.
import { MAT } from '../world/terrain.js';
import * as L from '../world/layout.js';
import { mats } from '../world/materials.js';

const TAU = Math.PI * 2;
const HILLS = 400; // m from the middle of the valley to the edge of the painted hills
const HILL_PX = 640;
const RIM = 24; // height samples over which the playable ground blends into them
const CONTOUR = 6; // m of height between two contour lines
// the light comes from the north-west, as on printed maps: relief reads the wrong way round otherwise
const SUN = { x: -0.52, y: 0.68, z: -0.52 };
const COLOR = { [MAT.GRASS]: [124, 154, 74], [MAT.DIRT]: [156, 119, 78], [MAT.GRAVEL]: [186, 176, 154], [MAT.BASE]: [168, 168, 162], [MAT.SAND]: [222, 194, 138] };
const LUSH = [98, 134, 62], DRY = [154, 170, 88], SOIL = [104, 74, 48], WOODS = [78, 110, 58], RIDGE = [142, 150, 116];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

// how bright a slope is, 1 on flat ground (dx, dz: rise per metre to the east and south)
function light(dx, dz, strength) {
  const k = (SUN.y - SUN.x * dx * strength - SUN.z * dz * strength) / (SUN.y * Math.hypot(dx * strength, 1, dz * strength));
  return clamp(k, 0.42, 1.5);
}

// Patches of lusher and drier grass: how much at sample i, j of a picture that starts at x0, z0 (metres).
function meadow(noise, n, x0, z0, m) {
  const STEP = 6, W = Math.ceil(n / STEP) + 2, grid = new Float32Array(W * W);
  for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) grid[j * W + i] = noise.fbm((x0 + i * STEP * m) * 0.05 + 9, (z0 + j * STEP * m) * 0.05 + 4, 2);
  return (i, j) => {
    const a = i / STEP | 0, b = j / STEP | 0, u = i / STEP - a, v = j / STEP - b, k = b * W + a;
    return (grid[k] * (1 - u) + grid[k + 1] * u) * (1 - v) + (grid[k + W] * (1 - u) + grid[k + W + 1] * u) * v;
  };
}
const grain = (i, j) => 0.97 + ((Math.imul(i * 374761393 + j * 668265263, 1274126177) >>> 24) / 255) * 0.06;

// The playable ground, a pixel per height sample.
export function paintGround(world) {
  const T = world.terrain, { N, h, h0, mat, cell } = T;
  const c = canvas(N, N), ctx = c.getContext('2d'), img = ctx.getImageData(0, 0, N, N), px = img.data;
  const tint = meadow(world.noise, N, -T.half, -T.half, cell);
  for (let j = 0, k = 0; j < N; j++) {
    const up = j ? N : 0, down = j < N - 1 ? N : 0;
    for (let i = 0; i < N; i++, k++) {
      const left = i ? 1 : 0, right = i < N - 1 ? 1 : 0;
      const b = light((h[k + right] - h[k - left]) / (2 * cell), (h[k + down] - h[k - up]) / (2 * cell), 1.5);
      let [r, g, bl] = COLOR[mat[k]] || COLOR[MAT.GRASS];
      const cut = h0[k] - h[k];
      if (mat[k] === MAT.GRASS && cut < 0.12) {
        const v = tint(i, j), to = v > 0 ? DRY : LUSH, a = Math.min(0.8, Math.abs(v) * 1.5);
        r += (to[0] - r) * a; g += (to[1] - g) * a; bl += (to[2] - bl) * a;
      } else if (cut > 0.12 && T.hard[k] === 0) { // dug out: the deeper, the darker
        const a = Math.min(0.85, 0.35 + cut * 0.25);
        r += (SOIL[0] - r) * a; g += (SOIL[1] - g) * a; bl += (SOIL[2] - bl) * a;
      }
      const q = b * grain(i, j), o = k * 4, rim = Math.min(i, j, N - 1 - i, N - 1 - j); // fades into the hills
      px[o] = r * q; px[o + 1] = g * q; px[o + 2] = bl * q; px[o + 3] = Math.min(255, rim * 255 / RIM);
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// The mesh of the hills has 8 m cells: round off their edges (a running mean, along the rows and columns).
function smooth(a, S, R = 5) {
  const row = new Float32Array(S);
  for (const [step, line] of [[1, S], [S, 1], [1, S], [S, 1]]) {
    for (let n = 0; n < S; n++) {
      const at = n * line, val = (i) => a[at + clamp(i, 0, S - 1) * step];
      let sum = 0;
      for (let i = -R; i <= R; i++) sum += val(i);
      for (let i = 0; i < S; i++) { row[i] = sum / (R * 2 + 1); sum += val(i + R + 1) - val(i - R); }
      for (let i = 0; i < S; i++) a[at + i * step] = row[i];
    }
  }
}

// The hills around it, from the mesh the 3D view shows there.
export function paintHills(world) {
  const pos = world.outer.geometry.attributes.position, n = Math.round(Math.sqrt(pos.count));
  const x0 = pos.getX(0), step = pos.getX(1) - x0;
  // under the playable ground that mesh is sunk by 3 m
  const lim = world.terrain.half - 0.1, y = new Float32Array(pos.count);
  for (let k = 0; k < y.length; k++) y[k] = pos.getY(k) + (Math.abs(pos.getX(k)) < lim && Math.abs(pos.getZ(k)) < lim ? 3 : 0);
  const at = (x, z) => {
    const fi = clamp((x - x0) / step, 0, n - 1.001), fj = clamp((z - x0) / step, 0, n - 1.001);
    const i = fi | 0, j = fj | 0, u = fi - i, v = fj - j, k = j * n + i;
    return (y[k] * (1 - u) + y[k + 1] * u) * (1 - v) + (y[k + n] * (1 - u) + y[k + n + 1] * u) * v;
  };
  const S = HILL_PX, m = HILLS * 2 / S, heights = new Float32Array(S * S);
  for (let j = 0, k = 0; j < S; j++) for (let i = 0; i < S; i++, k++) heights[k] = at((i + 0.5) * m - HILLS, (j + 0.5) * m - HILLS);
  smooth(heights, S);
  const tint = meadow(world.noise, S, -HILLS, -HILLS, m);
  const c = canvas(S, S), ctx = c.getContext('2d'), img = ctx.getImageData(0, 0, S, S), px = img.data;
  const R = 3;
  for (let j = 0, k = 0; j < S; j++) {
    for (let i = 0; i < S; i++, k++) {
      const l = Math.max(0, i - R), r = Math.min(S - 1, i + R), u = Math.max(0, j - R), d = Math.min(S - 1, j + R);
      const b = light((heights[j * S + r] - heights[j * S + l]) / ((r - l) * m), (heights[d * S + i] - heights[u * S + i]) / ((d - u) * m), 1.1);
      const y = heights[k], wood = clamp(y / 14, 0, 1), top = clamp((y - 34) / 40, 0, 1), o = k * 4;
      const dry = tint(i, j), level = Math.floor(y / CONTOUR), line = y > 5 && (level !== Math.floor(heights[j * S + Math.min(S - 1, i + 1)] / CONTOUR) || level !== Math.floor(heights[Math.min(S - 1, j + 1) * S + i] / CONTOUR));
      for (let q = 0; q < 3; q++) {
        let v = COLOR[MAT.GRASS][q];
        v += ((dry > 0 ? DRY : LUSH)[q] - v) * Math.min(0.8, Math.abs(dry) * 1.5);
        v += (WOODS[q] - v) * wood;
        v += (RIDGE[q] - v) * top;
        px[o + q] = v * b * (line ? 0.86 : 1);
      }
      px[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// ---------- trees, seen from above ----------
const TREES = {
  conif: { r: 2.1, base: '#2f5a37', lit: '#4f8148', dark: '#1f4029', spikes: 9 },
  blob: { r: 2.6, base: '#4f7d35', lit: '#7ba74b', dark: '#35592a', spikes: 0 },
  blob2: { r: 2.5, base: '#6d9440', lit: '#9cbb5a', dark: '#4a6c2f', spikes: 0 },
  bush: { r: 1.1, base: '#55813a', lit: '#7fa650', dark: '#3b5f2c', spikes: 0 },
};
let sprites = null;
function treeSprites() {
  if (sprites) return sprites;
  sprites = {};
  for (const kind in TREES) {
    const { base, lit, dark, spikes } = TREES[kind], S = 72, c = canvas(S, S), ctx = c.getContext('2d'), m = 32, R = 23;
    ctx.fillStyle = 'rgba(18,28,14,.36)';
    ctx.beginPath(); ctx.arc(m + 7, m + 8, R, 0, TAU); ctx.fill();
    const crown = (r, dx, dy, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      if (spikes) {
        for (let i = 0; i < spikes * 2; i++) {
          const a = i / spikes * Math.PI, q = i % 2 ? r * 0.72 : r;
          ctx.lineTo(m + dx + Math.cos(a) * q, m + dy + Math.sin(a) * q);
        }
      } else {
        for (let i = 0; i < 6; i++) {
          const a = i / 6 * TAU, x = m + dx + Math.cos(a) * r * 0.5, y = m + dy + Math.sin(a) * r * 0.5;
          ctx.moveTo(x + r * 0.52, y);
          ctx.arc(x, y, r * 0.52, 0, TAU);
        }
      }
      ctx.fill();
    };
    crown(R, 0, 0, dark);
    crown(R * 0.9, -1.5, -1.5, base);
    crown(R * 0.5, -5, -5, lit);
    sprites[kind] = c;
  }
  return sprites;
}

// ---------- shapes ----------
const seg = (ctx, r) => { ctx.beginPath(); ctx.moveTo(r.x0, r.z0); ctx.lineTo(r.x1, r.z1); ctx.stroke(); };

// run fn in the local axes of something turned by yaw
function turned(ctx, x, z, yaw, fn) {
  ctx.save();
  ctx.translate(x, z);
  ctx.rotate(-yaw);
  fn();
  ctx.restore();
}

function shadow(ctx, x, z, hx, hz, yaw, tall) {
  ctx.fillStyle = 'rgba(20,24,16,.34)';
  turned(ctx, x + tall, z + tall, yaw, () => ctx.fillRect(-hx, -hz, hx * 2, hz * 2));
}

// how much a roof slope falling towards (dx, dz) is lit: over white, or under black
function slopeTone(dx, dz) {
  const k = -(dx + dz) / Math.SQRT2;
  return k > 0 ? `rgba(255,244,214,${(0.05 + k * 0.2).toFixed(2)})` : `rgba(20,16,24,${(0.05 - k * 0.24).toFixed(2)})`;
}
const css = (material, fallback) => (material?.color ? '#' + material.color.getHexString() : fallback);

// one half of a gable roof: the ridge along local x at z = 0, falling towards +z
function roofHalf(ctx, hx, run, color, yaw) {
  ctx.fillStyle = color;
  ctx.fillRect(-hx, 0, hx * 2, run);
  ctx.fillStyle = slopeTone(Math.sin(yaw), Math.cos(yaw));
  ctx.fillRect(-hx, 0, hx * 2, run);
  ctx.strokeStyle = 'rgba(0,0,0,.13)';
  ctx.lineWidth = 0.09;
  ctx.beginPath();
  for (let z = 0.8; z < run; z += 0.8) { ctx.moveTo(-hx, z); ctx.lineTo(hx, z); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(30,20,14,.55)';
  ctx.lineWidth = 0.16;
  ctx.strokeRect(-hx, 0, hx * 2, run);
}

function drawHouse(ctx, { x, z, plan: p }) {
  const color = css(p.roof, '#a5523a'), run = p.w / 2 + p.ov, hx = p.d / 2 + p.ov;
  shadow(ctx, x, z, run, hx, p.yaw, 1.4);
  for (const s of [-1, 1]) turned(ctx, x, z, p.yaw + s * Math.PI / 2, () => roofHalf(ctx, hx, run, color, p.yaw + s * Math.PI / 2));
  turned(ctx, x, z, p.yaw, () => { ctx.fillStyle = '#6b6660'; ctx.fillRect(p.w * 0.22 - 0.4, -p.d * 0.2 - 0.4, 0.8, 0.8); });
}

// Offices, tanks, silos, lamps and rocks: whatever stands in the yards, by the outline machines bump into.
function drawFootprints(ctx, world) {
  for (const c of world.footprints || []) {
    if (c.box) {
      shadow(ctx, c.x, c.z, c.hx, c.hz, c.yaw || 0, Math.min(1.8, (c.top || 3) * 0.28));
      turned(ctx, c.x, c.z, c.yaw || 0, () => {
        ctx.fillStyle = '#d9d8cf';
        ctx.fillRect(-c.hx, -c.hz, c.hx * 2, c.hz * 2);
        ctx.strokeStyle = '#6f6e66';
        ctx.lineWidth = 0.22;
        ctx.strokeRect(-c.hx, -c.hz, c.hx * 2, c.hz * 2);
        ctx.strokeStyle = 'rgba(0,0,0,.16)';
        ctx.lineWidth = 0.12;
        ctx.beginPath();
        for (let q = -c.hx + 0.8; q < c.hx; q += 0.8) { ctx.moveTo(q, -c.hz); ctx.lineTo(q, c.hz); }
        ctx.stroke();
      });
    } else {
      const r = Math.max(0.35, c.r);
      ctx.fillStyle = 'rgba(20,24,16,.3)';
      ctx.beginPath(); ctx.arc(c.x + r * 0.5, c.z + r * 0.5, r, 0, TAU); ctx.fill();
      const silo = r > 0.6 && Math.abs(c.x - L.ZONES.plant.x) < L.ZONES.plant.w / 2 && Math.abs(c.z - L.ZONES.plant.z) < L.ZONES.plant.d / 2;
      ctx.fillStyle = silo ? '#e2e2dc' : '#97917f';
      ctx.beginPath(); ctx.arc(c.x, c.z, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(40,40,36,.6)';
      ctx.lineWidth = 0.15;
      ctx.stroke();
    }
  }
  const roof = world.workshopRoof;
  if (roof) {
    const { x, z } = roof.position;
    shadow(ctx, x, z, 5.7, 3.7, 0, 1.5);
    ctx.fillStyle = '#5d6670';
    ctx.fillRect(x - 5.7, z - 3.7, 11.4, 7.4);
    ctx.strokeStyle = 'rgba(255,255,255,.16)';
    ctx.lineWidth = 0.14;
    ctx.beginPath();
    for (let q = -5; q < 5.7; q += 1) { ctx.moveTo(x + q, z - 3.7); ctx.lineTo(x + q, z + 3.7); }
    ctx.stroke();
  }
}

// What has been put up on a plot so far: pit outline, slab, panels, roof.
const BUILT = ['cure', 'finish', 'done'];
export function drawPlot(ctx, p, current) {
  const { x, z } = p.def, { hx, hz } = p.lot, pit = p.pit, done = p.state === 'done';
  ctx.fillStyle = done ? 'rgba(150,196,92,.38)' : current ? 'rgba(255,205,70,.2)' : 'rgba(255,255,255,.1)';
  ctx.fillRect(x - hx, z - hz, hx * 2, hz * 2);
  ctx.setLineDash(done ? [] : [1.7, 1.1]);
  ctx.strokeStyle = done ? 'rgba(236,248,206,.75)' : current ? '#ffc21a' : 'rgba(255,255,255,.72)';
  ctx.lineWidth = current ? 0.6 : 0.34;
  ctx.strokeRect(x - hx, z - hz, hx * 2, hz * 2);
  ctx.setLineDash([]);
  if (done) { // the path from the door
    const a = p.toWorld(0, p.design.D / 2), b = p.toWorld(0, p.def.lotD / 2);
    ctx.strokeStyle = '#cfccc0';
    ctx.lineWidth = 1.1;
    seg(ctx, { x0: a.x, z0: a.z, x1: b.x, z1: b.z });
  }
  const slab = p.elements.length || BUILT.includes(p.state) ? 1 : p.state === 'pour' || p.state === 'delivery' ? clamp(p.state === 'delivery' ? 1 : p.poured / p.pourTarget, 0, 1) : 0;
  if (slab) {
    ctx.fillStyle = `rgba(200,200,194,${(0.35 + slab * 0.65).toFixed(2)})`;
    ctx.fillRect(x - pit.hx, z - pit.hz, pit.hx * 2, pit.hz * 2);
  }
  if (!done) {
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 0.28;
    ctx.strokeRect(x - pit.hx, z - pit.hz, pit.hx * 2, pit.hz * 2);
  }
  const M = mats();
  if (p.elements.some((el) => el.state === 'placed' && el.e.kind === 'roof')) shadow(ctx, x, z, pit.hx + 0.3, pit.hz + 0.3, 0, 1.5);
  for (const el of p.elements) {
    const e = el.e, at = el.state === 'placed' ? el.slot : { x: el.pos.x, z: el.pos.z, yaw: el.yaw };
    turned(ctx, at.x, at.z, at.yaw, () => {
      if (e.roof === 'gable') {
        ctx.translate(0, -e.D / 4);
        roofHalf(ctx, e.W / 2 + 0.35, e.D / 2 + e.ov, css(p.paint?.roof || M[e.style] || M.roofRed, '#b5533a'), at.yaw);
        return;
      }
      const [w, d] = e.roof ? [e.W, e.D] : [e.len, 0.5];
      ctx.fillStyle = e.roof ? (e.kind === 'floor' ? '#c2c1ba' : css(p.paint?.roof || M.roofFlat, '#64676c')) : '#f3ead8';
      ctx.fillRect(-w / 2, -d / 2, w, d);
      ctx.strokeStyle = 'rgba(40,34,28,.6)';
      ctx.lineWidth = 0.14;
      ctx.strokeRect(-w / 2, -d / 2, w, d);
    });
  }
}

function drawRoads(ctx, world) {
  ctx.lineCap = 'round';
  for (const d of world.drives) { ctx.strokeStyle = 'rgba(92,78,54,.5)'; ctx.lineWidth = d.w + 0.7; seg(ctx, d); }
  for (const d of world.drives) { ctx.strokeStyle = '#cbbf9f'; ctx.lineWidth = d.w; seg(ctx, d); }
  ctx.lineCap = 'butt';
  for (const r of L.ROADS) { ctx.strokeStyle = 'rgba(200,188,158,.9)'; ctx.lineWidth = r.w + 1.8; seg(ctx, r); }
  for (const r of L.ROADS) { ctx.strokeStyle = '#4c5055'; ctx.lineWidth = r.w; seg(ctx, r); }
  for (const r of L.ROADS) {
    const flat = r.z0 === r.z1, o = r.w / 2 - 0.4;
    ctx.strokeStyle = 'rgba(240,240,228,.75)';
    ctx.lineWidth = 0.22;
    for (const s of [-o, o]) seg(ctx, flat ? { x0: r.x0, x1: r.x1, z0: s, z1: s } : { x0: r.x0 + s, x1: r.x0 + s, z0: r.z0, z1: r.z1 });
    if (!r.line) continue;
    ctx.setLineDash([3.5, 2.5]);
    ctx.lineWidth = 0.34;
    seg(ctx, r);
    ctx.setLineDash([]);
  }
  const main = L.ROADS[0]; // the lane's edge lines stop where it meets the avenue
  ctx.fillStyle = '#4c5055';
  for (const r of L.ROADS.slice(1)) ctx.fillRect(r.x0 - r.w / 2, -main.w / 2 - 0.2, r.w, 0.8);
}

function drawPlant(ctx) {
  const p = L.ZONES.plant, bay = L.PLANT_BAY;
  ctx.fillStyle = '#c4c4bd';
  ctx.fillRect(p.x - p.w / 2, p.z - p.d / 2, p.w, p.d);
  ctx.strokeStyle = 'rgba(70,70,66,.28)';
  ctx.lineWidth = 0.14;
  ctx.beginPath();
  for (let x = p.x - p.w / 2 + 5; x < p.x + p.w / 2; x += 5) { ctx.moveTo(x, p.z - p.d / 2); ctx.lineTo(x, p.z + p.d / 2); }
  for (let z = p.z - p.d / 2 + 5; z < p.z + p.d / 2; z += 5) { ctx.moveTo(p.x - p.w / 2, z); ctx.lineTo(p.x + p.w / 2, z); }
  ctx.stroke();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 0.35;
  ctx.beginPath(); ctx.arc(bay.x, bay.z, bay.r, 0, TAU); ctx.stroke();
}

// Everything that stands still. `view` ({ x0, z0, x1, z1 } in metres) is what the canvas shows.
export function drawValley(ctx, world, plots, current, art, view) {
  if (art.hills) ctx.drawImage(art.hills, -HILLS, -HILLS, HILLS * 2, HILLS * 2);
  const T = world.terrain, edge = T.half + T.cell / 2;
  ctx.drawImage(art.ground, -edge, -edge, edge * 2, edge * 2);
  drawPlant(ctx);
  drawRoads(ctx, world);
  for (const p of plots) drawPlot(ctx, p, p === current);
  drawFootprints(ctx, world);
  for (const h of world.houses) if (h.plan) drawHouse(ctx, h);
  const S = treeSprites();
  for (const it of world.woods || []) {
    const r = TREES[it.kind].r * it.scale * 1.55; // the sprite has room for the shadow
    if (it.x + r < view.x0 || it.x - r > view.x1 || it.z + r < view.z0 || it.z - r > view.z1) continue;
    ctx.drawImage(S[it.kind], it.x - r, it.z - r, r * 2, r * 2);
  }
}
