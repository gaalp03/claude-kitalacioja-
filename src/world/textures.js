// Procedural textures painted at load time (no image files to download): canvases for the drawn
// ones (grass, tread, decals), plain typed arrays for the PBR surfaces further down.
import * as THREE from 'three';
import { makeRng, clamp, smoothstep } from '../core/util.js';

// Periodic value noise: tiles seamlessly over the texture. A periodY of its own stretches it into streaks.
export function tileNoise(size, period, octaves, seed, gain = 0.5, periodY = period) {
  const out = new Float32Array(size * size), ease = new Float32Array(size), cell = new Uint16Array(size);
  const rand = makeRng(seed);
  let amp = 1, norm = 0;
  for (let o = 0; o < octaves; o++) {
    const P = Math.min(size, period << o), Q = Math.min(size, periodY << o);
    const lat = new Float32Array(P * Q), line = new Float32Array(P + 1);
    for (let i = 0; i < lat.length; i++) lat[i] = rand();
    for (let x = 0; x < size; x++) {
      const u = (x * P) / size, fx = u - Math.floor(u);
      cell[x] = u;
      ease[x] = fx * fx * (3 - 2 * fx);
    }
    for (let y = 0, i = 0; y < size; y++) {
      const v = (y * Q) / size, y0 = Math.floor(v);
      let fy = v - y0;
      fy = fy * fy * (3 - 2 * fy);
      const r0 = y0 * P, r1 = ((y0 + 1) % Q) * P;
      for (let c = 0; c < P; c++) line[c] = (lat[r0 + c] + (lat[r1 + c] - lat[r0 + c]) * fy) * amp;
      line[P] = line[0];
      for (let x = 0; x < size; x++, i++) {
        const a = line[cell[x]];
        out[i] += a + (line[cell[x] + 1] - a) * ease[x];
      }
    }
    norm += amp;
    amp *= gain;
  }
  for (let i = 0; i < out.length; i++) out[i] /= norm;
  return out;
}

function canvas(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return c;
}

function toTexture(c, { srgb = true, repeat = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.needsUpdate = true;
  return t;
}

function mix3(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function fillFromNoise(ctx, size, fn) {
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let i = 0, p = 0; i < size * size; i++, p += 4) {
    const c = fn(i % size, (i / size) | 0, i);
    d[p] = c[0];
    d[p + 1] = c[1];
    d[p + 2] = c[2];
    d[p + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

// Draw a shape at all wrap offsets so the texture stays tileable.
function wrapDraw(size, x, y, r, draw) {
  for (let ox = -1; ox <= 1; ox++) {
    for (let oy = -1; oy <= 1; oy++) {
      const px = x + ox * size, py = y + oy * size;
      if (px + r < 0 || py + r < 0 || px - r > size || py - r > size) continue;
      draw(px, py);
    }
  }
}

export function grassTexture(size = 512) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n1 = tileNoise(size, 4, 4, 11), n2 = tileNoise(size, 16, 3, 12);
  const dark = [56, 76, 32], light = [102, 124, 56], dry = [152, 140, 84];
  fillFromNoise(ctx, size, (x, y, i) => {
    let col = mix3(dark, light, n1[i]);
    col = mix3(col, dry, Math.max(0, n2[i] - 0.55) * 1.6);
    const s = 0.85 + n2[i] * 0.3;
    return [col[0] * s, col[1] * s, col[2] * s];
  });
  const rand = makeRng(5);
  ctx.lineCap = 'round';
  for (let i = 0; i < size * 9; i++) {
    const x = rand() * size, y = rand() * size;
    const len = 3 + rand() * 7, ang = -Math.PI / 2 + (rand() - 0.5) * 1.3;
    const g = 70 + rand() * 90;
    ctx.strokeStyle = `rgba(${(g * 0.55) | 0},${g | 0},${(g * 0.3) | 0},${0.35 + rand() * 0.4})`;
    ctx.lineWidth = 0.8 + rand() * 1.1;
    const dx = Math.cos(ang) * len, dy = Math.sin(ang) * len;
    wrapDraw(size, x, y, len, (px, py) => {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + dx, py + dy);
      ctx.stroke();
    });
  }
  for (let i = 0; i < 90; i++) {
    const x = rand() * size, y = rand() * size;
    ctx.fillStyle = rand() < 0.5 ? 'rgba(240,236,210,0.9)' : 'rgba(236,206,70,0.9)';
    wrapDraw(size, x, y, 3, (px, py) => {
      ctx.beginPath();
      ctx.arc(px, py, 1 + rand() * 1.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  return toTexture(c);
}

// Large-scale variation for the ground (R: ~90 m patches, G: ~20 m patches, B: fine mottling).
export function macroTexture(size = 256) {
  const a = tileNoise(size, 4, 4, 31), b = tileNoise(size, 8, 3, 32), c = tileNoise(size, 32, 2, 33);
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    data[i * 4] = a[i] * 255;
    data[i * 4 + 1] = b[i] * 255;
    data[i * 4 + 2] = c[i] * 255;
    data[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export function treadTexture() {
  const W = 64, H = 256;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1c1c1c';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0c0c0c';
  for (let i = 0; i < 16; i++) {
    const y = (i / 16) * H;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W * 0.45, y + 6);
    ctx.lineTo(W * 0.45, y + 11);
    ctx.lineTo(0, y + 5);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(W, y + 8);
    ctx.lineTo(W * 0.55, y + 14);
    ctx.lineTo(W * 0.55, y + 19);
    ctx.lineTo(W, y + 13);
    ctx.fill();
  }
  const t = toTexture(c);
  return t;
}

export function hazardTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 32;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2b705';
  ctx.fillRect(0, 0, 128, 32);
  ctx.fillStyle = '#1a1a1a';
  for (let x = -32; x < 160; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 32);
    ctx.lineTo(x + 16, 32);
    ctx.lineTo(x + 32, 0);
    ctx.lineTo(x + 16, 0);
    ctx.fill();
  }
  return toTexture(c);
}

// Brand decal text on transparent background.
export function decalTexture(text, { w = 512, h = 128, color = '#1b1b1b', font = '900 86px Arial Black, Arial, sans-serif', stroke = null, sub = null } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = font;
  if (stroke) {
    ctx.lineWidth = 8;
    ctx.strokeStyle = stroke;
    ctx.strokeText(text, w / 2, sub ? h * 0.42 : h / 2);
  }
  ctx.fillStyle = color;
  ctx.fillText(text, w / 2, sub ? h * 0.42 : h / 2);
  if (sub) {
    ctx.font = '700 ' + Math.round(h * 0.2) + 'px Arial, sans-serif';
    ctx.fillText(sub, w / 2, h * 0.82);
  }
  const t = toTexture(c, { repeat: false });
  return t;
}

// Soft round sprite for dust and smoke.
export function puffTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function windowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 128, 128);
  g.addColorStop(0, '#9fc4dc');
  g.addColorStop(0.5, '#4d6d86');
  g.addColorStop(1, '#2a3f52');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.lineTo(50, 0);
  ctx.lineTo(0, 60);
  ctx.lineTo(0, 20);
  ctx.fill();
  return toTexture(c, { repeat: false });
}

// The same pane with the light on: a warm room, a curtain to each side and a brighter lamp.
export function litWindowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const room = ctx.createRadialGradient(68, 44, 6, 64, 60, 92);
  room.addColorStop(0, '#fff0c0');
  room.addColorStop(0.35, '#ffc765');
  room.addColorStop(1, '#c9701f');
  ctx.fillStyle = room;
  ctx.fillRect(0, 0, 128, 128);
  for (const s of [0, 1]) {
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? '#e39a4c' : '#c97c36';
      ctx.fillRect(s ? 121 - i * 7 : i * 7, 0, 7, 128);
    }
  }
  return toTexture(c, { repeat: false });
}

// ---------- PBR surfaces ----------
// Seamless colour, height and roughness fields for the shared materials and the ground. They are
// painted straight into typed arrays: every stamp wraps round the tile and nothing is read back
// from a canvas (some privacy modes fill that with noise). Heights are in texels, so a slope of 1
// is 45 degrees. Sizes must be powers of two; stamps are laid out for 512 and scaled by `k`.

// Noise shared by the painters. Each reads it at offsets of its own, so nothing lines up.
let bank = null;
function noises(size) {
  if (!bank || bank.size !== size) {
    const grain = new Float32Array(size * size), rand = makeRng(505);
    for (let i = 0; i < grain.length; i++) grain[i] = rand();
    bank = {
      size,
      grain,
      low: tileNoise(size, 4, 4, 501),
      mid: tileNoise(size, 16, 3, 502),
      fine: tileNoise(size, 64, 2, 503),
      streak: tileNoise(size, 2, 4, 504, 0.65, 64), // long in x, tight in y
    };
  }
  return bank;
}

function fields(size) {
  const n = size * size;
  return { rgb: new Uint8ClampedArray(n * 4).fill(255), height: new Float32Array(n), rough: new Float32Array(n) };
}

function tint(rgb, i, r, g, b) {
  rgb[i * 4] = r;
  rgb[i * 4 + 1] = g;
  rgb[i * 4 + 2] = b;
}

// A hairline scratch, faded at both ends. Overlapping stamps keep the deepest.
function scratch(map, size, x, y, ang, len, width, depth) {
  const m = size - 1, dx = Math.cos(ang), dy = Math.sin(ang), hw = Math.ceil(width);
  for (let s = 0; s < len; s += 0.7) {
    const a = depth * Math.min(1, s / 5, (len - s) / 5);
    const cx = x + dx * s, cy = y + dy * s, fx = Math.floor(cx), fy = Math.floor(cy);
    for (let py = fy - hw; py <= fy + hw; py++) {
      for (let px = fx - hw; px <= fx + hw; px++) {
        const v = a * (1 - Math.abs((px + 0.5 - cx) * dy - (py + 0.5 - cy) * dx) / width);
        const i = (py & m) * size + (px & m);
        if (v > map[i]) map[i] = v;
      }
    }
  }
}

// A wandering crack made of short overlapping scratches.
function crack(map, size, rand, x, y, len, depth) {
  let ang = rand() * Math.PI * 2;
  for (let s = 0; s < len;) {
    const seg = 5 + rand() * 9;
    scratch(map, size, x, y, ang, seg + 7, 1.1, depth);
    x += Math.cos(ang) * seg;
    y += Math.sin(ang) * seg;
    s += seg;
    ang += (rand() - 0.5) * 1.1;
  }
}

// An irregular spot (paint chip, pore, rust pit): a disc with its edge broken up by noise.
function blot(map, size, x, y, r, noise) {
  const m = size - 1, R = Math.ceil(r * 1.5) + 1, fx = Math.floor(x), fy = Math.floor(y);
  for (let py = fy - R; py <= fy + R; py++) {
    for (let px = fx - R; px <= fx + R; px++) {
      const i = (py & m) * size + (px & m);
      const dx = px + 0.5 - x, dy = py + 0.5 - y;
      const v = Math.min(1, r * (0.4 + noise[i] * 1.2) - Math.sqrt(dx * dx + dy * dy) + 0.5);
      if (v > map[i]) map[i] = v;
    }
  }
}

// Broken stone: convex chips with bevelled edges and tilted faces. The highest chip wins each
// texel, as in a real layer of gravel. `seat` sinks (-) or lifts (+) each one from the surface it
// lands on; `id` receives a random value per stone (0 where the base shows).
function packStones(h, id, size, rand, { count, r0, r1, bias = 1, relief = 0.6, tilt = 0.3, seat = 0, spread = 0, sides = 6 }) {
  const m = size - 1;
  const ax = new Float32Array(sides), ay = new Float32Array(sides), row = new Float64Array(sides);
  const base = h.slice();
  for (let s = 0; s < count; s++) {
    const x = rand() * size, y = rand() * size, r = r0 + (r1 - r0) * Math.pow(rand(), bias);
    const rot = rand() * Math.PI * 2;
    for (let e = 0; e < sides; e++) {
      const a = rot + ((e + (rand() - 0.5) * 0.7) / sides) * Math.PI * 2, d = 1 / (r * (0.7 + rand() * 0.4));
      ax[e] = Math.cos(a) * d;
      ay[e] = Math.sin(a) * d;
    }
    const fx = Math.floor(x), fy = Math.floor(y), R = Math.ceil(r * 1.25);
    const z = base[(fy & m) * size + (fx & m)] + (seat + rand() * spread) * r;
    const gx = (rand() - 0.5) * tilt, gy = (rand() - 0.5) * tilt, tone = 0.02 + rand() * 0.98;
    const top = z + relief * r + (Math.abs(gx) + Math.abs(gy)) * (R + 1);
    for (let py = fy - R; py <= fy + R; py++) {
      const oy = py + 0.5 - y, line = (py & m) * size;
      for (let e = 0; e < sides; e++) row[e] = oy * ay[e];
      for (let px = fx - R; px <= fx + R; px++) {
        const i = line + (px & m);
        if (h[i] >= top) continue; // buried
        const ox = px + 0.5 - x;
        let d = 0;
        for (let e = 0; e < sides && d < 1; e++) {
          const q = ox * ax[e] + row[e];
          if (q > d) d = q;
        }
        if (d >= 1) continue;
        const b = Math.min(1, (1 - d) * 2.1);
        const v = z + relief * r * b * (2 - b) + ox * gx + oy * gy;
        if (v > h[i]) {
          h[i] = v;
          id[i] = tone;
        }
      }
    }
  }
}

// How far each texel stands out of its surroundings: 0 = deep crevice, 0.5 = level, 1 = proud.
function cavity(h, size, radius, gain) {
  const m = size - 1, w = radius * 2 + 1;
  const a = new Float32Array(h.length), out = new Float32Array(h.length);
  for (let y = 0; y < size; y++) {
    const row = y * size;
    let sum = 0;
    for (let x = -radius; x <= radius; x++) sum += h[row + (x & m)];
    for (let x = 0; x < size; x++) {
      a[row + x] = sum / w;
      sum += h[row + ((x + radius + 1) & m)] - h[row + ((x - radius) & m)];
    }
  }
  const sums = new Float64Array(size);
  for (let y = -radius; y <= radius; y++) for (let x = 0, i = (y & m) * size; x < size; x++, i++) sums[x] += a[i];
  for (let y = 0, i = 0; y < size; y++) {
    const next = ((y + radius + 1) & m) * size, last = ((y - radius) & m) * size;
    for (let x = 0; x < size; x++, i++) {
      out[i] = clamp(0.5 + (h[i] - sums[x] / w) * gain, 0, 1);
      sums[x] += a[next + x] - a[last + x];
    }
  }
  return out;
}

// Machine paint: sheet metal a little out of true under a film of dust, soft rain runs, hairline
// scuffs and a few knocks with ragged flakes of paint gone. The colour only tints the material's
// own, so marks stay pale and irregular: a dark round one looks like a bullet hole.
function paintSurface(size) {
  const { low, mid, fine, grain } = noises(size);
  const f = fields(size), m = size - 1, k = size / 512, rand = makeRng(611);
  const wash = tileNoise(size, 2, 2, 612, 0.5, 22); // long in x, read sideways below
  const scuff = new Float32Array(size * size), chip = new Float32Array(size * size);
  for (let i = 0; i < 36; i++) scratch(scuff, size, rand() * size, rand() * size, (rand() - 0.5) * 1.2, (16 + rand() * rand() * 150) * k, 1 + rand() * 0.4, 0.3 + rand() * 0.5);
  for (let i = 0; i < 9; i++) {
    const x = rand() * size, y = rand() * size, a = rand() * Math.PI;
    for (let j = 0; j < 11; j++) scratch(scuff, size, x + (rand() - 0.5) * 36 * k, y + (rand() - 0.5) * 36 * k, a + (rand() - 0.5) * 0.4, (10 + rand() * 34) * k, 1, 0.3 + rand() * 0.45);
  }
  for (let i = 0; i < 10; i++) {
    const x = rand() * size, y = rand() * size, a = (rand() - 0.5) * 1.8, dx = Math.cos(a), dy = Math.sin(a), len = (6 + rand() * 20) * k;
    scratch(scuff, size, x - dx * 6 * k, y - dy * 6 * k, a, len * 1.4 + 12 * k, 1.3, 0.9);
    for (let j = 0; j < 8 + rand() * 8; j++) {
      const at = rand() * len, off = (rand() - 0.5) * 5 * k;
      blot(chip, size, x + dx * at - dy * off, y + dy * at + dx * off, (0.4 + rand() * rand() * 1.3) * k, grain);
    }
  }
  for (let y = 0, i = 0; y < size; y++) {
    for (let x = 0; x < size; x++, i++) {
      const run = wash[((x + 90) & m) * size + y], film = low[((y + 60) & m) * size + ((x + 200) & m)];
      const c = chip[i], sc = scuff[i] * (1 - c);
      f.height[i] = low[i] * 3.6 + mid[i] * 0.8 + fine[i] * 0.3 - sc * 0.4 - c * 0.6;
      f.rough[i] = 0.42 + (mid[i] - 0.5) * 0.4 + (film - 0.5) * 0.5 + (run - 0.5) * 0.35 + sc * 0.3 + c * 0.5;
      const t = 246 + (film - 0.5) * 34 + (mid[i] - 0.5) * 12 - Math.max(0, run - 0.48) * 62 - sc * 22 - grain[i] * 6;
      tint(f.rgb, i, t + (156 - t) * c * 0.85, t + (142 - t) * c * 0.85, t + (132 - t) * c * 0.85);
    }
  }
  return f;
}

// Steel: hairline brushing along the part with a few scores across it. `wear` takes it from clean
// stock to digging gear: knocked about, pitted and scoured, with rust left in the low spots.
function steelSurface(size, wear = 0) {
  const { low, mid, fine, streak, grain } = noises(size);
  const f = fields(size), m = size - 1, k = size / 512, rand = makeRng(622 + wear);
  const hair = tileNoise(size, 3, 2, 623, 0.7, 170);
  const score = new Float32Array(size * size);
  for (let i = 0; i < 34 + wear * 90; i++) scratch(score, size, rand() * size, rand() * size, (rand() - 0.5) * (i % 3 ? 0.3 : 2.6), (20 + rand() * rand() * 210) * k, 1 + rand() * 0.5 * wear, 0.3 + rand() * (0.4 + wear * 0.3));
  for (let y = 0, i = 0; y < size; y++) {
    for (let x = 0; x < size; x++, i++) {
      const j = ((y + 201) & m) * size + ((x + 77) & m);
      const h = hair[i] - 0.5, b = streak[i] - 0.5, sc = score[i], cloud = low[i] - 0.5;
      const rust = wear * smoothstep(0.5, 0.7, low[j] * 0.55 + mid[j] * 0.45) * (0.35 + fine[i] * 1.1);
      const pit = wear * smoothstep(0.66, 0.82, fine[j]) * (0.25 + rust * 0.75);
      f.height[i] = h * 0.7 + b * 0.45 + mid[i] * (0.8 + wear * 2.2) - pit * 1.3 - sc * (0.5 + wear * 0.4) + rust * fine[i] * 1.2;
      f.rough[i] = 0.46 + h * 0.34 + b * 0.24 + cloud * 0.4 + rust * 0.34 + pit * 0.2 - sc * 0.16;
      const t = 230 + h * 34 + b * 22 + cloud * 40 + sc * 20 - pit * 40 - grain[i] * 9;
      tint(f.rgb, i, t + (178 - t) * rust * 0.55, t + (122 - t) * rust * 0.55, t + (84 - t) * rust * 0.55);
    }
  }
  return f;
}

// Asphalt: fine mixed aggregate rolled flat into dark binder, some of it worn bare, and a few
// cracks. Evenly toned, because patches would show the tile along a road: see World.buildRoads.
function asphaltSurface(size) {
  const { low, mid, fine, grain } = noises(size);
  const f = fields(size), k = size / 512, n = size * size, rand = makeRng(633);
  const h = new Float32Array(n), id = new Float32Array(n), hair = new Float32Array(n);
  for (let i = 0; i < n; i++) h[i] = fine[i] * 0.6 + mid[i] * 0.4;
  packStones(h, id, size, rand, { count: 17000, r0: 0.95 * k, r1: 3 * k, bias: 3, relief: 0.5, tilt: 0.1, seat: -0.12, spread: 0.2, sides: 5 });
  for (let i = 0; i < 2; i++) crack(hair, size, rand, rand() * size, rand() * size, (90 + rand() * 110) * k, 0.5 + rand() * 0.3);
  const cav = cavity(h, size, 3, 0.4);
  for (let i = 0; i < n; i++) {
    const worn = smoothstep(0.3, 0.7, mid[i]); // binder worn off the stones here
    const stone = id[i] > 0 ? 1 : 0, c = cav[i], ck = hair[i];
    f.height[i] = Math.min(h[i], 1.5 + mid[i] * 0.5) * 0.9 + low[i] * 2.4 - ck * 1.1;
    // stone by stone only: patches of sheen repeat down the whole road as soon as it faces the sun
    f.rough[i] = 0.6 - stone * 0.06 + (0.5 - c) * 0.24 + (grain[i] - 0.5) * 0.14;
    let t = 56 + mid[i] * 12 + low[i] * 8 + (grain[i] - 0.5) * 9;
    if (stone) t += (4 + id[i] * id[i] * 50) * (0.45 + worn * 0.55);
    t *= (0.64 + c * 0.68) * (1 - ck * 0.45);
    const warm = stone * (((id[i] * 7.3) % 1) - 0.5) * 9 * (0.4 + worn * 0.6);
    tint(f.rgb, i, t + warm, t + warm * 0.3, t * 1.03 - warm * 0.6);
  }
  return f;
}

// Power-floated slab: saw-cut control joints round every tile, hairline cracks, pores and clouding.
function slabSurface(size) {
  const { low, mid, fine, grain } = noises(size);
  const f = fields(size), m = size - 1, k = size / 512, rand = makeRng(644);
  const pore = new Float32Array(size * size), hair = new Float32Array(size * size);
  for (let i = 0; i < 210; i++) blot(pore, size, rand() * size, rand() * size, (0.7 + rand() * rand() * 1.7) * k, fine);
  for (let i = 0; i < 5; i++) crack(hair, size, rand, rand() * size, rand() * size, (90 + rand() * 170) * k, 0.55 + rand() * 0.35);
  for (let y = 0, i = 0; y < size; y++) {
    for (let x = 0; x < size; x++, i++) {
      const edge = Math.min(x + 0.5, size - x - 0.5, y + 0.5, size - y - 0.5) / k;
      const cut = 1 - smoothstep(1.4, 3.6, edge), p = pore[i], c = hair[i];
      const cloud = low[((y + 60) & m) * size + ((x + 310) & m)];
      f.height[i] = low[i] * 5 + mid[i] * 1.8 + fine[i] * 0.8 - p * 1.6 - c * 1.1 - cut * 4;
      f.rough[i] = 0.6 + (cloud - 0.5) * 0.35 + (mid[i] - 0.5) * 0.25 + p * 0.15 + cut * 0.2;
      const t = 222 + (cloud - 0.5) * 60 + (mid[i] - 0.5) * 26 + (grain[i] - 0.5) * 9 - p * 62 - c * 58 - cut * 104 - (1 - smoothstep(3, 26, edge)) * 13;
      tint(f.rgb, i, t, t * 0.99, t * 0.965);
    }
  }
  return f;
}

// Poured, board-marked concrete: eight lifts of form boards with their grain, slurry fins at the
// form lines and butt joints, tie holes with a stain under them and air pockets.
function formworkSurface(size) {
  const { low, mid, fine, streak, grain } = noises(size);
  const f = fields(size), m = size - 1, k = size / 512, n = size * size, B = size / 8, rand = makeRng(655);
  const pore = new Float32Array(n), hole = new Float32Array(n), stain = new Float32Array(n), joint = new Float32Array(size);
  for (let i = 0; i < 330; i++) blot(pore, size, rand() * size, rand() * size, (0.7 + Math.pow(rand(), 3) * 2.8) * k, fine);
  for (const [hx, hy] of [[size * 0.25, B * 1.5], [size * 0.75, B * 5.5]]) {
    for (let y = hy - 210 * k; y < hy + 14 * k; y++) {
      for (let x = hx - 16 * k; x < hx + 16 * k; x++) {
        const dx = (x + 0.5 - hx) / k, dy = (hy - y - 0.5) / k, d = Math.sqrt(dx * dx + dy * dy), i = (y & m) * size + (x & m);
        hole[i] = 1 - smoothstep(4.2, 6, d) - 0.12 * Math.exp(-(d - 8.5) * (d - 8.5) * 0.22); // cone and its proud rim
        if (dy > 0) stain[i] = Math.exp(-dx * dx * 0.022 - dy * 0.014) * smoothstep(3, 9, dy) * smoothstep(210, 120, dy);
      }
    }
  }
  for (let board = 0, i = 0; board < 8; board++) {
    const lift = rand() * 1.5, tone = 220 + (rand() - 0.5) * 24, butt = rand() * size, ooze = 0.5 + rand() * 0.9;
    const ox = (rand() * size) | 0, oy = (rand() * size) | 0;
    for (let x = 0; x < size; x++) {
      const d = Math.abs(x - butt), dj = Math.min(d, size - d) / k;
      joint[x] = Math.exp(-dj * dj * 0.5) * 0.8;
    }
    for (let row = 0; row < B; row++) {
      const y = board * B + row, line = Math.min(row + 0.5, B - row - 0.5) / k;
      const seam = Math.exp(-line * line * 0.5) * ooze, shade = Math.exp(-(line - 3.4) * (line - 3.4) * 0.16) * 20; // dirt gathers beside the fin
      for (let x = 0; x < size; x++, i++) {
        const g = streak[((y + oy) & m) * size + ((x + ox) & m)] - 0.5, cloud = low[((y + 128) & m) * size + ((x + 40) & m)] - 0.5;
        const fin = Math.max(seam, joint[x]) * (0.4 + mid[i] * 1.2), p = pore[i], o = hole[i], st = stain[i];
        f.height[i] = lift + g * 2.4 + low[i] * 4 + fine[i] * 0.7 + fin * 1.9 - p * 2 - o * 7;
        f.rough[i] = 0.62 + g * 0.3 + cloud * 0.25 + p * 0.1 - st * 0.14;
        const t = tone + g * 48 + cloud * 66 + (grain[i] - 0.5) * 9 + fin * 14 - shade - p * 74 - Math.abs(o) * 124 - st * 34;
        tint(f.rgb, i, t, t * 0.985 - st * 4, t * 0.955 - st * 10);
      }
    }
  }
  return f;
}

// Sawn softwood: growth rings along x that bend round knots, raised latewood, drying checks.
function woodSurface(size) {
  const { low, mid, fine, streak, grain } = noises(size);
  const f = fields(size), m = size - 1, k = size / 512, n = size * size, rand = makeRng(666);
  const warp = tileNoise(size, 2, 3, 667, 0.45, 6);
  const check = new Float32Array(n), bend = new Float32Array(n), core = new Float32Array(n), eye = new Float32Array(n);
  for (let i = 0; i < 26; i++) scratch(check, size, rand() * size, rand() * size, (rand() - 0.5) * 0.06, (30 + rand() * 170) * k, 1.1, 0.5 + rand() * 0.5);
  for (let q = 0; q < 5; q++) {
    const kx = rand() * size, ky = ((q + 0.2 + rand() * 0.6) / 5) * size, r = (7 + rand() * 7) * k;
    for (let y = Math.floor(ky - r * 4); y <= ky + r * 4; y++) {
      for (let x = Math.floor(kx - r * 8.4); x <= kx + r * 8.4; x++) {
        const dx = (x - kx) / (r * 2.1), dy = (y - ky) / r, d2 = dx * dx + dy * dy, i = (y & m) * size + (x & m);
        if (d2 >= 16) continue;
        bend[i] += dy * r * 0.8 * Math.exp(-d2 * 0.42) * (1 - d2 / 16);
        if (d2 >= 1.21) continue;
        const d = Math.sqrt(d2);
        core[i] = 1 - smoothstep(0.78, 1.1, d);
        eye[i] = (d * 3.2) % 1;
      }
    }
  }
  for (let y = 0, i = 0; y < size; y++) {
    for (let x = 0; x < size; x++, i++) {
      const ph = ((y - bend[i]) / size) * 44 + warp[i] * 4.6, knot = core[i], ck = check[i];
      let late = ph - Math.floor(ph);
      late = late * late * smoothstep(1, 0.86, late); // slow build-up, sharp outer edge
      late += (eye[i] - late) * knot;
      const fibre = streak[((y * 2 + 31) & m) * size + x] - 0.5;
      f.height[i] = late * 1.7 + fibre * 1.6 + fine[i] * 0.3 - ck * 2.2 - knot * 0.6;
      f.rough[i] = 0.62 - late * 0.12 + fibre * 0.3 + (mid[i] - 0.5) * 0.14 + ck * 0.15 - knot * 0.12;
      const v = 0.9 + (low[i] - 0.5) * 0.36 + fibre * 0.3 + (grain[i] - 0.5) * 0.05 - ck * 0.42, a = late * 0.72, q = knot * 0.55;
      tint(f.rgb, i, (241 - a * 60 - q * 128) * v, (217 - a * 80 - q * 138) * v, (169 - a * 84 - q * 114) * v);
    }
  }
  return f;
}

// Fine render / grit: a neutral, evenly grained tint for plaster, sand and roofing felt.
function stuccoSurface(size) {
  const { low, mid, fine, grain } = noises(size);
  const f = fields(size), m = size - 1;
  for (let y = 0, i = 0; y < size; y++) {
    for (let x = 0; x < size; x++, i++) {
      const j = ((y + 140) & m) * size + ((x + 220) & m);
      f.height[i] = fine[i] * 2.6 + mid[i] * 2 + fine[j] * 1.2 + grain[i] * 0.35;
      f.rough[i] = 0.62 + (fine[i] - 0.5) * 0.4 + (low[j] - 0.5) * 0.2;
      const t = 240 + (low[j] - 0.5) * 34 + (fine[i] - 0.5) * 34 + (grain[i] - 0.5) * 9;
      tint(f.rgb, i, t, t, t);
    }
  }
  return f;
}

// Clay pantiles, eight by eight and staggered: barrels with a raised lower lip (y grows downhill).
function roofSurface(size) {
  const { low, mid, fine, grain } = noises(size);
  const f = fields(size), T = size / 8, k = size / 512, rand = makeRng(677);
  const tones = Array.from({ length: 64 }, () => 222 + (rand() - 0.5) * 46);
  const barrel = new Float32Array(T), gap = new Float32Array(T);
  for (let x = 0; x < T; x++) {
    const u = (x + 0.5) / T;
    barrel[x] = Math.pow(Math.sin(Math.PI * u), 0.7);
    gap[x] = 1 - smoothstep(0.02, 0.09, Math.min(u, 1 - u));
  }
  for (let y = 0, i = 0; y < size; y++) {
    const row = (y / T) | 0, v = (y + 0.5) / T - row, shift = (row & 1) * (T >> 1);
    const lip = smoothstep(0.9, 0.98, v) * 12, under = (1 - smoothstep(0, 0.16, v)) * 84; // shadow under the row above
    for (let x = 0; x < size; x++, i++) {
      const u = (x + shift) & (size - 1), c = u % T, B = barrel[c], G = gap[c];
      f.height[i] = (B * 12 + v * 7 - G * 4) * k + mid[i] * 1.5 + fine[i];
      f.rough[i] = 0.58 + (low[i] - 0.5) * 0.5 + G * 0.15 + (fine[i] - 0.5) * 0.2;
      const t = tones[row * 8 + ((u / T) | 0)] + (mid[i] - 0.5) * 40 + (grain[i] - 0.5) * 10 + lip - G * 72 - under - (1 - B) * 26;
      tint(f.rgb, i, t, t, t);
    }
  }
  return f;
}

// Dug earth: lumpy, crumbling soil with a few clods and pebbles. Alpha carries the cavity.
function dirtSurface(size) {
  const { low, mid, fine, grain } = noises(size);
  const f = fields(size), m = size - 1, k = size / 512, n = size * size, rand = makeRng(688);
  const h = f.height, clod = new Float32Array(n), stone = new Float32Array(n);
  for (let y = 0, i = 0; y < size; y++) {
    for (let x = 0; x < size; x++, i++) {
      // Folded noise gives puffy lumps with creases; warping it hides the noise grid.
      const wx = x + mid[i] * 38, wy = y + mid[((y + 171) & m) * size + ((x + 59) & m)] * 38;
      const w = (wy & m) * size + (wx & m);
      h[i] = low[i] * 14 + (1 - Math.abs(mid[w] * 2 - 1)) * 9 + (1 - Math.abs(fine[w] * 2 - 1)) * 3.6 + fine[i] * 2.6 + grain[i] * 0.5;
    }
  }
  packStones(h, clod, size, rand, { count: 620, r0: 3 * k, r1: 13 * k, bias: 2.2, relief: 0.42, tilt: 0.2, seat: -0.3, spread: 0.16, sides: 9 });
  for (let i = 0; i < n; i++) if (clod[i] > 0) h[i] += fine[i] * 3 + grain[i] * 0.4; // rough, crumbly faces
  packStones(h, stone, size, rand, { count: 300, r0: 1.5 * k, r1: 5.5 * k, bias: 2.6, relief: 0.6, tilt: 0.2, seat: -0.2, sides: 6 });
  const cav = cavity(h, size, 6, 0.12);
  for (let i = 0; i < n; i++) {
    const c = cav[i], dry = clamp(0.1 + low[i] * 0.72 + (c - 0.5) * 0.8 + (mid[i] - 0.5) * 0.3 + (clod[i] > 0 ? 0.1 : 0), 0, 1);
    const v = 0.52 + c * 0.86 + (grain[i] - 0.5) * 0.16;
    let r = (70 + dry * 84) * v, g = (49 + dry * 66) * v, b = (32 + dry * 48) * v;
    if (stone[i] > 0) {
      const t = (92 + stone[i] * 58) * (0.5 + c * 0.75);
      r = t * 1.06;
      g = t * 0.96;
      b = t * 0.83;
    }
    tint(f.rgb, i, r, g, b);
    f.rough[i] = 0.42 + dry * 0.3 + (0.5 - c) * 0.1;
  }
  f.cavity = cav;
  return f;
}

// Crushed stone, several layers deep, in mixed greys and buffs. Alpha carries the cavity.
function gravelSurface(size) {
  const { low, mid, fine, grain } = noises(size);
  const f = fields(size), k = size / 512, n = size * size, rand = makeRng(699);
  const h = f.height, id = new Float32Array(n);
  for (let i = 0; i < n; i++) h[i] = mid[i] * 3 + fine[i] * 2;
  packStones(h, id, size, rand, { count: 4400, r0: 3.4 * k, r1: 11 * k, bias: 1.9, relief: 0.62, tilt: 0.75, seat: 0, spread: 0.75 });
  const cav = cavity(h, size, 5, 0.12);
  const kinds = [[150, 146, 137], [122, 120, 116], [164, 150, 127], [98, 98, 101], [138, 126, 110], [176, 172, 163]];
  for (let i = 0; i < n; i++) {
    const c = cav[i], s = id[i];
    const base = s > 0 ? kinds[(s * 997) % kinds.length | 0] : [84, 78, 70];
    const v = (0.3 + c * 1.02) * (0.86 + ((s * 61) % 1) * 0.28 + (grain[i] - 0.5) * 0.12 + (fine[i] - 0.5) * 0.18 + (low[i] - 0.5) * 0.24);
    tint(f.rgb, i, base[0] * v, base[1] * v, base[2] * v);
    f.rough[i] = 0.6 + (0.5 - c) * 0.35 + (grain[i] - 0.5) * 0.12;
  }
  f.cavity = cav;
  return f;
}

export const SURFACE_PAINTERS = {
  paint: paintSurface, steel: steelSurface, worn: (size) => steelSurface(size, 1), asphalt: asphaltSurface, slab: slabSurface, formwork: formworkSurface,
  wood: woodSurface, stucco: stuccoSurface, roof: roofSurface, dirt: dirtSurface, gravel: gravelSurface,
};

// Tangent-space normals (y up) of a tileable height field, dithered so that gentle slopes do not
// band in glossy reflections. `alpha` rides along in the fourth channel. RGBA bytes, written a
// whole texel at a time.
const DITHER = new Float32Array(4096);
export function normalMap(h, size, alpha = null) {
  const m = size - 1, d = new Uint32Array(size * size);
  if (!DITHER[0]) for (let i = 0, rand = makeRng(3); i < 4096; i++) DITHER[i] = rand();
  for (let y = 0, i = 0; y < size; y++) {
    const row = y * size, up = ((y + 1) & m) * size, down = ((y - 1) & m) * size, noise = (y * 1543) & 4095;
    for (let x = 0; x < size; x++, i++) {
      const nx = (h[row + ((x - 1) & m)] - h[row + ((x + 1) & m)]) * 0.5, ny = (h[down + x] - h[up + x]) * 0.5;
      const l = 127.5 / Math.sqrt(nx * nx + ny * ny + 1);
      d[i] = (127.5 + nx * l + DITHER[(noise + x) & 4095]) | ((127.5 + ny * l + DITHER[(noise + x + 2048) & 4095]) << 8)
        | (Math.min(255, 128 + l) << 16) | ((alpha ? alpha[i] * 255 : 255) << 24);
    }
  }
  return new Uint8Array(d.buffer);
}

// Roughness for three.js (green channel) at half size. It averages ROUGH_MEAN, so a material sets
// its own overall roughness and the map only adds the variation.
export const ROUGH_MEAN = 0.5;
export function roughnessMap(rough, size) {
  const half = size >> 1, d = new Uint8Array(half * half * 4).fill(255);
  let sum = 0;
  for (let i = 0; i < rough.length; i++) sum += rough[i];
  const scale = (ROUGH_MEAN * 255 * rough.length) / sum / 4;
  for (let y = 0; y < half; y++) {
    for (let x = 0; x < half; x++) {
      const i = (y * size + x) * 2;
      d[(y * half + x) * 4 + 1] = clamp((rough[i] + rough[i + 1] + rough[i + size] + rough[i + size + 1]) * scale + 0.5, 0, 255);
    }
  }
  return d;
}

// A texture without pixels: materials and shaders can already be set up with it.
function blank(size, srgb = false) {
  const t = new THREE.DataTexture(null, size, size, THREE.RGBAFormat);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  return t;
}

function fill(t, pixels) {
  t.image.data = pixels;
  t.needsUpdate = true;
}

const GROUND = new Set(['dirt', 'gravel']);
const made = new Map(); // surface -> { size, map, normalMap, roughnessMap }
const waiting = new Set(); // surfaces to be painted

// The maps of one surface. They stay blank until paintNextSurface() gets to them, so the game can have
// the shaders compiled meanwhile. Without `detail` there is only a colour map, a small one unless
// the full set is there already: the low preset never paints or uploads normal and roughness maps,
// and stepping down to it mid-game paints nothing at all. (The ground keeps its full-size colour on
// every preset, it fills most of the screen.)
export function surfaceMaps(kind, detail = true) {
  let s = made.get(kind);
  if (!s || (detail && !s.normalMap)) {
    const size = detail || GROUND.has(kind) ? 512 : 256, old = s?.map;
    s = { size, map: old?.image.width === size ? old : blank(size, true) };
    if (old && old !== s.map) old.dispose();
    if (detail) {
      s.normalMap = blank(size);
      s.roughnessMap = blank(size >> 1);
    }
    made.set(kind, s);
    waiting.add(kind);
  }
  return detail ? s : { map: s.map };
}

// Paint the next surface that needs it. Returns false when there was none left.
export function paintNextSurface() {
  const [kind] = waiting;
  if (!kind) {
    bank = null; // the painters' shared noise
    return false;
  }
  waiting.delete(kind);
  const { size, map, normalMap: normal, roughnessMap: rough } = made.get(kind);
  const f = SURFACE_PAINTERS[kind](size);
  if (!map.image.data) fill(map, f.rgb);
  if (normal) {
    fill(normal, normalMap(f.height, size, f.cavity));
    fill(rough, roughnessMap(f.rough, size));
  }
  return true;
}

// The low preset bypasses these: free their GPU copies. They upload again by themselves if the
// player switches back.
export function freeDetailMaps() {
  for (const s of made.values()) {
    s.normalMap?.dispose();
    s.roughnessMap?.dispose();
  }
}
