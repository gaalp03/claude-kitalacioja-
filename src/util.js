// Közös segédfüggvények: determinisztikus véletlen, zaj, procedurális textúrák, geometria összefűzés
import * as THREE from 'three';

/** Determinisztikus véletlen (mindig ugyanúgy néz ki a strand). */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Periodikus (csempézhető) érték-zaj: period = rácsméret. */
export function makeNoise2(seed, period) {
  const r = rng(seed);
  const grid = new Float32Array(period * period);
  for (let i = 0; i < grid.length; i++) grid[i] = r();
  const at = (x, y) => grid[(((y % period) + period) % period) * period + (((x % period) + period) % period)];
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const fx = x - xi, fy = y - yi;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

/** Csempézhető fbm 0..1 (u,v ∈ [0,1)), base = alap rácsméret. */
export function makeFbm(seed, base, octaves = 4) {
  const ns = [];
  for (let o = 0; o < octaves; o++) ns.push(makeNoise2(seed + o * 101, base << o));
  return (u, v) => {
    let s = 0, a = 0.5, norm = 0;
    for (let o = 0; o < octaves; o++) {
      const p = base << o;
      s += ns[o](u * p, v * p) * a;
      norm += a;
      a *= 0.5;
    }
    return s / norm;
  };
}

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function canvasTex(w, h, draw, { srgb = true, repeat = null, anisotropy = 8, mipmaps = true } = {}) {
  const c = canvas(w, h);
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = anisotropy;
  t.generateMipmaps = mipmaps;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

/** Pixelenkénti kitöltés: fn(u, v) → [r,g,b,a] (0..255). */
export function pixelTex(w, h, fn, opts = {}) {
  return canvasTex(w, h, (g) => {
    const img = g.createImageData(w, h);
    const d = img.data;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const c = fn(x / w, y / h, x, y);
        const i = (y * w + x) * 4;
        d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = c.length > 3 ? c[3] : 255;
      }
    }
    g.putImageData(img, 0, 0);
  }, opts);
}

/** Magasság-függvényből (u,v → h, csempézhető) normal map. */
export function normalMapFromHeight(w, h, heightFn, strength = 2, opts = {}) {
  const H = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) H[y * w + x] = heightFn(x / w, y / h);
  const at = (x, y) => H[((y + h) % h) * w + ((x + w) % w)];
  return pixelTex(w, h, (u, v, x, y) => {
    const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
    const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
    const l = Math.hypot(dx, dy, 1);
    // OpenGL normal map: +Y felfelé (a kép v tengelye lefelé nő → előjelcsere)
    return [(-dx / l * 0.5 + 0.5) * 255, (dy / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255];
  }, { srgb: false, ...opts });
}

/** Lágy kör alakú fénytextúra (glow). */
export function glowTexture(size = 128, stops = [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]) {
  return canvasTex(size, size, (g) => {
    const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [o, c] of stops) gr.addColorStop(o, c);
    g.fillStyle = gr;
    g.fillRect(0, 0, size, size);
  }, { srgb: false, anisotropy: 1 });
}

/**
 * Geometriák összefűzése egybe (egy rajzolási hívás). Minden geometriát nem-indexeltté alakít,
 * a hiányzó uv/színt kitölti. opts.color: [r,g,b] az adott darab színe (vertex color).
 */
export function mergeGeos(parts) {
  const geos = parts.map((p) => {
    const src = p.geo || p;
    let g = src.index ? src.toNonIndexed() : src.clone();
    if (p.matrix) g.applyMatrix4(p.matrix);
    if (!g.attributes.normal) g.computeVertexNormals();
    return { g, color: p.color, emissive: p.emissive || 0 };
  });
  let n = 0;
  for (const { g } of geos) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3);
  let o = 0;
  const c = new THREE.Color();
  for (const { g, color } of geos) {
    const cnt = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    if (g.attributes.color && color === undefined) {
      const a = g.attributes.color;
      for (let i = 0; i < cnt; i++) { col[(o + i) * 3] = a.getX(i); col[(o + i) * 3 + 1] = a.getY(i); col[(o + i) * 3 + 2] = a.getZ(i); }
    } else {
      if (color === undefined) c.setRGB(1, 1, 1); else if (typeof color === 'number') c.setHex(color); else c.copy(color);
      for (let i = 0; i < cnt; i++) { col[(o + i) * 3] = c.r; col[(o + i) * 3 + 1] = c.g; col[(o + i) * 3 + 2] = c.b; }
    }
    o += cnt;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.computeBoundingSphere();
  return out;
}

const _o = new THREE.Object3D();
/** Gyors mátrix: pozíció, forgatás (euler), skála. */
export function mat(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  _o.position.set(x, y, z);
  _o.rotation.set(rx, ry, rz);
  _o.scale.set(sx, sy, sz);
  _o.updateMatrix();
  return _o.matrix.clone();
}

/** Szakasz mátrix: egységnyi (0..1 y irányú) geometriát A→B-re feszít, r vastagsággal. */
const _up = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
export function segmentMatrix(a, b, rx, rz = rx, out = new THREE.Matrix4()) {
  _dir.subVectors(b, a);
  const len = _dir.length();
  if (len < 1e-6) _dir.set(0, 1, 0); else _dir.divideScalar(len);
  _q.setFromUnitVectors(_up, _dir);
  _s.set(rx, Math.max(len, 1e-4), rz);
  return out.compose(a, _q, _s);
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** GLSL zaj függvények (sky, víz, homok shaderekhez). */
export const GLSL_NOISE = /* glsl */`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3){ p3 = fract(p3 * .1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash12(i), hash12(i+vec2(1.0,0.0)), u.x), mix(hash12(i+vec2(0.0,1.0)), hash12(i+vec2(1.0,1.0)), u.x), u.y); }
float vnoise3(vec3 p){ vec3 i = floor(p), f = fract(p); vec3 u = f*f*(3.0-2.0*f);
  float a = hash13(i), b = hash13(i+vec3(1,0,0)), c = hash13(i+vec3(0,1,0)), d = hash13(i+vec3(1,1,0));
  float e = hash13(i+vec3(0,0,1)), f1 = hash13(i+vec3(1,0,1)), g = hash13(i+vec3(0,1,1)), h = hash13(i+vec3(1,1,1));
  return mix(mix(mix(a,b,u.x), mix(c,d,u.x), u.y), mix(mix(e,f1,u.x), mix(g,h,u.x), u.y), u.z); }
`;
