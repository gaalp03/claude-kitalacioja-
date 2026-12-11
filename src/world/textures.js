// Procedural textures painted on canvases at load time (no image files to download).
import * as THREE from 'three';
import { makeRng } from '../core/util.js';

// Periodic value noise: tiles seamlessly over the texture.
export function tileNoise(size, period, octaves, seed, gain = 0.5) {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 1, norm = 0;
  for (let o = 0; o < octaves; o++) {
    const P = period << o;
    const lat = new Float32Array(P * P);
    for (let i = 0; i < lat.length; i++) lat[i] = rand();
    const scale = P / size;
    for (let y = 0; y < size; y++) {
      const v = y * scale;
      const y0 = Math.floor(v);
      let fy = v - y0;
      fy = fy * fy * (3 - 2 * fy);
      const r0 = (y0 % P) * P, r1 = ((y0 + 1) % P) * P;
      for (let x = 0; x < size; x++) {
        const u = x * scale;
        const x0 = Math.floor(u);
        let fx = u - x0;
        fx = fx * fx * (3 - 2 * fx);
        const c0 = x0 % P, c1 = (x0 + 1) % P;
        const a = lat[r0 + c0], b = lat[r0 + c1], c = lat[r1 + c0], d = lat[r1 + c1];
        out[y * size + x] += amp * (a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy);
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

// Dirt albedo + a height field used for the shared ground normal map.
export function dirtTextures(size = 512) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n1 = tileNoise(size, 4, 5, 21), n2 = tileNoise(size, 32, 2, 22);
  const a = [92, 66, 44], b = [140, 104, 70], damp = [70, 50, 34];
  fillFromNoise(ctx, size, (x, y, i) => {
    let col = mix3(a, b, n1[i]);
    col = mix3(col, damp, Math.max(0, 0.45 - n1[i]) * 1.2);
    const s = 0.85 + n2[i] * 0.3;
    return [col[0] * s, col[1] * s, col[2] * s];
  });
  // Height field for normals: noise + pebbles.
  const hgt = new Float32Array(size * size);
  for (let i = 0; i < hgt.length; i++) hgt[i] = n1[i] * 0.6 + n2[i] * 0.4;
  const rand = makeRng(9);
  for (let i = 0; i < size * 1.4; i++) {
    const x = rand() * size, y = rand() * size, r = 1.2 + rand() * rand() * 5;
    const g = 90 + rand() * 80;
    const tint = rand();
    ctx.fillStyle = `rgb(${(g * (1.05 + tint * 0.15)) | 0},${(g * 0.95) | 0},${(g * (0.8 - tint * 0.1)) | 0})`;
    wrapDraw(size, x, y, r + 2, (px, py) => {
      ctx.beginPath();
      ctx.ellipse(px, py, r, r * (0.6 + rand() * 0.4), rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    });
    // stamp into height
    const ir = Math.ceil(r);
    for (let dy = -ir; dy <= ir; dy++) {
      for (let dx = -ir; dx <= ir; dx++) {
        const d2 = (dx * dx + dy * dy) / (r * r);
        if (d2 > 1) continue;
        const px = ((Math.round(x) + dx) % size + size) % size, py = ((Math.round(y) + dy) % size + size) % size;
        hgt[py * size + px] += Math.sqrt(1 - d2) * 0.6;
      }
    }
  }
  return { map: toTexture(c), height: hgt, size };
}

export function gravelTexture(size = 256) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n = tileNoise(size, 8, 3, 31);
  fillFromNoise(ctx, size, (x, y, i) => {
    const g = 78 + n[i] * 34;
    return [g * 1.03, g, g * 0.94];
  });
  const rand = makeRng(33);
  for (let i = 0; i < size * 7; i++) {
    const x = rand() * size, y = rand() * size, r = 1 + rand() * 2.6;
    const g = 92 + rand() * 62, w = rand() * 22;
    ctx.fillStyle = `rgb(${(g + w) | 0},${(g + w * 0.6) | 0},${g | 0})`;
    wrapDraw(size, x, y, r + 1, (px, py) => {
      ctx.beginPath();
      ctx.ellipse(px, py, r, r * (0.55 + rand() * 0.45), rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  return toTexture(c);
}

export function asphaltTexture(size = 256) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n = tileNoise(size, 8, 4, 41), m = tileNoise(size, 2, 2, 42);
  const rand = makeRng(43);
  fillFromNoise(ctx, size, (x, y, i) => {
    let g = 52 + n[i] * 22 + m[i] * 14;
    if (rand() < 0.08) g += 30 * rand();
    return [g, g, g * 1.03];
  });
  return toTexture(c);
}

export function concreteTexture(size = 256, tone = 168) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n = tileNoise(size, 4, 5, 51), m = tileNoise(size, 16, 2, 52);
  const rand = makeRng(53);
  fillFromNoise(ctx, size, (x, y, i) => {
    let g = tone - 18 + n[i] * 30 + m[i] * 10;
    if (rand() < 0.015) g -= 40;
    return [g, g * 0.99, g * 0.96];
  });
  return toTexture(c);
}

// Normal map from a height field (tileable).
export function normalFromHeight(hgt, size, strength = 2.5) {
  const c = canvas(size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const l = hgt[y * size + ((x - 1 + size) % size)], r = hgt[y * size + ((x + 1) % size)];
      const u = hgt[((y - 1 + size) % size) * size + x], dn = hgt[((y + 1) % size) * size + x];
      let nx = (l - r) * strength, ny = (u - dn) * strength, nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const p = (y * size + x) * 4;
      d[p] = (nx * 0.5 + 0.5) * 255;
      d[p + 1] = (ny * 0.5 + 0.5) * 255;
      d[p + 2] = (nz * 0.5 + 0.5) * 255;
      d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return toTexture(c, { srgb: false });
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

export function brickTexture(size = 256) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n = tileNoise(size, 8, 3, 61);
  fillFromNoise(ctx, size, (x, y, i) => {
    const g = 196 + n[i] * 24;
    return [g, g * 0.97, g * 0.92];
  });
  return toTexture(c);
}

export function plasterTexture(size = 256, rgb = [232, 224, 208]) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n = tileNoise(size, 8, 4, 71), m = tileNoise(size, 32, 2, 72);
  fillFromNoise(ctx, size, (x, y, i) => {
    const s = 0.9 + n[i] * 0.12 + m[i] * 0.05;
    return [rgb[0] * s, rgb[1] * s, rgb[2] * s];
  });
  return toTexture(c);
}

export function roofTileTexture(size = 256, rgb = [150, 62, 42]) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n = tileNoise(size, 8, 3, 81);
  fillFromNoise(ctx, size, (x, y, i) => {
    const row = Math.floor(y / (size / 8));
    const ty = (y % (size / 8)) / (size / 8);
    const off = row % 2 ? size / 16 : 0;
    const tx = ((x + off) % (size / 8)) / (size / 8);
    let s = 0.75 + ty * 0.3 + n[i] * 0.15;
    if (tx < 0.04 || tx > 0.96) s *= 0.7;
    if (ty > 0.93) s *= 0.55;
    return [rgb[0] * s, rgb[1] * s, rgb[2] * s];
  });
  return toTexture(c);
}

export function woodTexture(size = 256) {
  const c = canvas(size), ctx = c.getContext('2d');
  const n = tileNoise(size, 2, 4, 91);
  fillFromNoise(ctx, size, (x, y, i) => {
    const grain = Math.sin((y / size) * Math.PI * 2 * 18 + n[i] * 9) * 0.5 + 0.5;
    const s = 0.8 + grain * 0.2;
    return [196 * s, 156 * s, 104 * s];
  });
  return toTexture(c);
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
