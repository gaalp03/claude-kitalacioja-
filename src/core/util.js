// Small math helpers shared by every module.

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => clamp((v - a) / (b - a), 0, 1);
export const smoothstep = (a, b, v) => {
  const t = invLerp(a, b, v);
  return t * t * (3 - 2 * t);
};
// Frame-rate independent exponential smoothing.
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));

// Critically damped follower of s = { x, v }: starts and stops softly, no overshoot, and (solved exactly
// for a target that holds still during the step) the same at every frame rate.
export function settle(s, target, omega, dt) {
  const a = s.x - target, b = s.v + omega * a, e = Math.exp(-omega * dt);
  s.x = target + (a + b * dt) * e;
  s.v = (b - omega * (a + b * dt)) * e;
  return s.x;
}

export function approach(v, target, maxStep) {
  if (v < target) return Math.min(v + maxStep, target);
  return Math.max(v - maxStep, target);
}

export function wrapAngle(a) {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
}

export function angleDiff(from, to) {
  return wrapAngle(to - from);
}

export function dampAngle(a, b, lambda, dt) {
  return a + angleDiff(a, b) * (1 - Math.exp(-lambda * dt));
}

// Deterministic PRNG (mulberry32).
export function makeRng(seed) {
  let s = seed >>> 0;
  return function rand() {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 2D gradient noise (Perlin style) with fractal helpers.
export class Noise2D {
  constructor(seed = 1) {
    const rand = makeRng(seed);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
    this.perm = new Uint8Array(512);
    for (let i = 0; i < 512; i++) this.perm[i] = p[i & 255];
    this.gx = new Float32Array(256);
    this.gy = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const a = rand() * TAU;
      this.gx[i] = Math.cos(a);
      this.gy[i] = Math.sin(a);
    }
  }
  noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const X = xi & 255, Y = yi & 255;
    const perm = this.perm, gx = this.gx, gy = this.gy;
    const aa = perm[X + perm[Y]], ab = perm[X + perm[Y + 1]];
    const ba = perm[X + 1 + perm[Y]], bb = perm[X + 1 + perm[Y + 1]];
    const d00 = gx[aa] * xf + gy[aa] * yf;
    const d10 = gx[ba] * (xf - 1) + gy[ba] * yf;
    const d01 = gx[ab] * xf + gy[ab] * (yf - 1);
    const d11 = gx[bb] * (xf - 1) + gy[bb] * (yf - 1);
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
    const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    const x1 = d00 + (d10 - d00) * u;
    const x2 = d01 + (d11 - d01) * u;
    return (x1 + (x2 - x1) * v) * 1.41;
  }
  fbm(x, y, octaves = 4, lac = 2, gain = 0.5) {
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += amp * this.noise(x * freq, y * freq);
      norm += amp;
      amp *= gain;
      freq *= lac;
    }
    return sum / norm;
  }
  // Tileable noise on a torus (period in noise units) for seamless textures.
  tile(x, y, period, octaves = 4) {
    let amp = 1, sum = 0, norm = 0, f = 1;
    for (let o = 0; o < octaves; o++) {
      const P = period * f;
      const u = x * f, v = y * f;
      const a = this.noise(u, v), b = this.noise(u - P, v);
      const c = this.noise(u, v - P), d = this.noise(u - P, v - P);
      const s = u / P, t = v / P;
      const n = a * (1 - s) * (1 - t) + b * s * (1 - t) + c * (1 - s) * t + d * s * t;
      sum += n * amp;
      norm += amp;
      amp *= 0.5;
      f *= 2;
    }
    return sum / norm;
  }
}

export function formatMoney(v) {
  const s = Math.round(v).toString();
  return '$' + s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// 754 s -> '12:34', from an hour on '1:02:34'
export function formatTime(s) {
  const two = (v) => String(v).padStart(2, '0'), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
  return (h ? h + ':' + two(m) : m) + ':' + two(Math.floor(s % 60));
}

export function formatVolume(v) {
  return v.toFixed(v < 10 ? 1 : 0) + ' m³';
}

// Point inside oriented rectangle (center cx,cz, half sizes hx,hz, yaw).
export function inOBB(x, z, cx, cz, hx, hz, yaw) {
  const dx = x - cx, dz = z - cz;
  const c = Math.cos(yaw), s = Math.sin(yaw);
  // local axes: right = (cos, -sin) in x/z for yaw rotation about Y (three.js convention)
  const lx = dx * c - dz * s;
  const lz = dx * s + dz * c;
  return Math.abs(lx) <= hx && Math.abs(lz) <= hz;
}
