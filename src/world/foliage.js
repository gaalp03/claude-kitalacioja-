// Trees and bushes built from alpha-cut leaf and needle cards around a trunk and a few
// branches. Crowns use soft "volume" normals so they light like a cloud of leaves rather than
// a faceted blob, and everything sways a little in the wind. One atlas, one material.
import * as THREE from 'three';
import { makeRng } from '../core/util.js';

export const FOLIAGE_TIME = { value: 0 };

// atlas regions [u0, v0, u1, v1] (v up; canvas top = v 1)
const R = {
  leaf: [0, 0.5, 0.5, 1],
  needle: [0.5, 0.5, 1, 1],
  leaf2: [0, 0, 0.5, 0.5],
  bark: [0.5, 0, 1, 0.5],
};

function paintLeaves(ctx, ox, oy, S, rng, pal, count) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox + 6, oy + 6, S - 12, S - 12);
  ctx.clip();
  const cx = ox + S / 2, cy = oy + S / 2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    const a = rng() * Math.PI * 2, len = S * (0.22 + rng() * 0.2);
    ctx.strokeStyle = 'rgb(72,56,40)';
    ctx.lineWidth = 3 + rng() * 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(cx + Math.cos(a + 0.4) * len * 0.5, cy + Math.sin(a + 0.4) * len * 0.5, cx + Math.cos(a) * len, cy + Math.sin(a) * len);
    ctx.stroke();
  }
  for (let i = 0; i < count; i++) {
    const t = i / count; // drawn later = in front = brighter
    const a = rng() * Math.PI * 2;
    const edge = 0.82 + 0.18 * Math.sin(a * 3 + 1.3) * Math.cos(a * 5 + 0.4);
    const rr = Math.pow(rng(), 0.6) * S * 0.44 * edge;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    const len = S * (0.034 + rng() * 0.03), wid = len * (0.4 + rng() * 0.16);
    const rot = a + (rng() - 0.5) * 1.8;
    const b = 0.5 + 0.5 * t + (rng() - 0.5) * 0.22;
    ctx.fillStyle = `rgb(${(pal[0] * b) | 0},${(pal[1] * b) | 0},${(pal[2] * b) | 0})`;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(-len / 2, 0);
    ctx.quadraticCurveTo(0, -wid, len / 2, 0);
    ctx.quadraticCurveTo(0, wid, -len / 2, 0);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,210,0.13)';
    ctx.beginPath();
    ctx.moveTo(-len / 2, 0);
    ctx.quadraticCurveTo(0, -wid, len / 2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function paintNeedles(ctx, ox, oy, S, rng) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox + 4, oy + 4, S - 8, S - 8);
  ctx.clip();
  ctx.lineCap = 'round';
  const line = (xa, ya, xb, yb) => {
    ctx.beginPath();
    ctx.moveTo(xa, ya);
    ctx.lineTo(xb, yb);
    ctx.stroke();
  };
  const twig = (xa, ya, ang, len, depth) => {
    const xb = xa + Math.cos(ang) * len, yb = ya + Math.sin(ang) * len;
    ctx.strokeStyle = 'rgb(66,50,36)';
    ctx.lineWidth = depth === 0 ? 5 : 2.5;
    line(xa, ya, xb, yb);
    const n = Math.floor(len / 3.4);
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const px = xa + (xb - xa) * t, py = ya + (yb - ya) * t;
      const nl = (depth === 0 ? 15 : 12) * (1 - t * 0.45) * (0.75 + rng() * 0.5);
      for (const s of [-1, 1]) {
        const na = ang + s * (0.85 + rng() * 0.35);
        const g = 0.62 + rng() * 0.3 + t * 0.25;
        ctx.strokeStyle = `rgb(${(36 * g) | 0},${(76 * g) | 0},${(42 * g) | 0})`;
        ctx.lineWidth = 2.2;
        line(px, py, px + Math.cos(na) * nl, py + Math.sin(na) * nl);
      }
    }
    if (depth === 0) {
      for (let k = 0; k < 13; k++) {
        const t = 0.06 + (k / 13) * 0.86;
        const px = xa + (xb - xa) * t, py = ya + (yb - ya) * t;
        const bl = S * 0.4 * Math.pow(1 - t, 0.8) + 10;
        for (const s of [-1, 1]) twig(px, py, ang + s * (0.62 + rng() * 0.25), bl * (0.8 + rng() * 0.35), 1);
      }
    }
  };
  twig(ox + S * 0.02, oy + S / 2, (rng() - 0.5) * 0.05, S * 0.95, 0);
  ctx.restore();
}

function paintBark(ctx, ox, oy, S, rng) {
  ctx.fillStyle = 'rgb(86,68,52)';
  ctx.fillRect(ox, oy, S, S);
  for (let i = 0; i < 900; i++) {
    const x = ox + rng() * S, y = oy + rng() * S;
    const l = 10 + rng() * 40, b = rng();
    ctx.strokeStyle = b < 0.5 ? `rgba(40,30,22,${0.3 + rng() * 0.4})` : `rgba(140,120,100,${0.15 + rng() * 0.25})`;
    ctx.lineWidth = 1 + rng() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 3, y + l);
    ctx.stroke();
  }
}

let atlas = null;
function foliageAtlas() {
  if (atlas) return atlas;
  const A = 1024, S = A / 2;
  const c = document.createElement('canvas');
  c.width = c.height = A;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, A, A);
  const rng = makeRng(404);
  paintLeaves(ctx, 0, 0, S, rng, [92, 128, 52], 700);
  paintNeedles(ctx, S, 0, S, rng);
  paintLeaves(ctx, 0, S, S, rng, [118, 146, 62], 620);
  paintBark(ctx, S, S, S, rng);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  atlas = t;
  return t;
}

let material = null;
export function foliageMaterial() {
  if (material) return material;
  const m = new THREE.MeshStandardMaterial({ map: foliageAtlas(), vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8, metalness: 0 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = FOLIAGE_TIME;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nattribute float aSway;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
{
  vec3 ip = vec3(0.0);
  #ifdef USE_INSTANCING
  ip = instanceMatrix[3].xyz;
  #endif
  float ph = uTime * 1.05 + ip.x * 0.13 + ip.z * 0.09;
  float gust = sin(uTime * 0.84 + dot(ip.xz, vec2(0.18, 0.11)));
  float bend = transformed.y * transformed.y * (0.0019 + 0.0007 * gust);
  #ifdef USE_COLOR
    vColor.rgb *= 1.0 + aSway * 0.07 * gust;
  #endif
  transformed.x += (sin(ph) + 0.35 * sin(uTime * 2.3 + ip.z)) * bend;
  transformed.z += cos(ph * 0.87 + 0.6) * bend * 0.8;
  transformed += vec3(sin(uTime * 5.3 + transformed.y * 2.1 + ip.x), sin(uTime * 4.1 + transformed.x * 2.7), cos(uTime * 4.7 + transformed.z * 2.3)) * aSway * 0.03;
}`,
      );
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <alphatest_fragment>',
        `{
  // keep the leaves from thinning out in the distance: raise alpha with the mip level
  vec2 ts = vec2(textureSize(map, 0));
  vec2 ddx = dFdx(vMapUv * ts), ddy = dFdy(vMapUv * ts);
  float mip = max(0.0, 0.5 * log2(max(dot(ddx, ddx), dot(ddy, ddy))));
  diffuseColor.a *= 1.0 + mip * 0.38;
}
#include <alphatest_fragment>`,
      )
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
  };
  material = m;
  return m;
}

const V = THREE.Vector3;
const UP = new V(0, 1, 0);

class GeoBuilder {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.uv = [];
    this.col = [];
    this.sway = [];
    this.idx = [];
  }
  vert(p, n, u, v, c, s) {
    this.pos.push(p.x, p.y, p.z);
    this.nor.push(n.x, n.y, n.z);
    this.uv.push(u, v);
    this.col.push(c, c, c);
    this.sway.push(s);
    return this.pos.length / 3 - 1;
  }
  // a card: centre, half axes (ax along u, ay along v), atlas rect, per-vertex normal/colour functions
  quad(c, ax, ay, rect, nf, cf, sway = 1) {
    const [u0, v0, u1, v1] = rect;
    const pad = 0.004;
    const corners = [
      [-1, -1, u0 + pad, v0 + pad],
      [1, -1, u1 - pad, v0 + pad],
      [1, 1, u1 - pad, v1 - pad],
      [-1, 1, u0 + pad, v1 - pad],
    ];
    const base = this.pos.length / 3;
    const p = new V();
    for (const [sx, sy, u, v] of corners) {
      p.copy(c).addScaledVector(ax, sx).addScaledVector(ay, sy);
      this.vert(p, nf(p), u, v, cf(p), sway);
    }
    this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  // tapered tube between two points, bark-mapped
  tube(a, b, r0, r1, sides, col = 1) {
    const [u0, v0, u1, v1] = R.bark;
    const axis = new V().subVectors(b, a);
    const len = axis.length();
    axis.normalize();
    const t1 = new V().crossVectors(axis, Math.abs(axis.y) > 0.9 ? new V(1, 0, 0) : UP).normalize();
    const t2 = new V().crossVectors(axis, t1);
    const base = this.pos.length / 3;
    const p = new V(), n = new V();
    for (let ring = 0; ring < 2; ring++) {
      const r = ring ? r1 : r0, c = ring ? b : a;
      for (let i = 0; i <= sides; i++) {
        const ang = (i / sides) * Math.PI * 2;
        n.copy(t1).multiplyScalar(Math.cos(ang)).addScaledVector(t2, Math.sin(ang));
        p.copy(c).addScaledVector(n, r);
        this.vert(p, n, u0 + (u1 - u0) * (i / sides), v0 + (v1 - v0) * Math.min(1, ring ? len / 4 : 0), col * (ring ? 1 : 0.8), 0);
      }
    }
    for (let i = 0; i < sides; i++) {
      const a0 = base + i, a1 = base + i + 1, b0 = base + sides + 1 + i, b1 = b0 + 1;
      this.idx.push(a0, a1, b1, a0, b1, b0);
    }
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('aSway', new THREE.Float32BufferAttribute(this.sway, 1));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

function randUnit(rng, out = new V()) {
  const z = rng() * 2 - 1, a = rng() * Math.PI * 2, r = Math.sqrt(1 - z * z);
  return out.set(Math.cos(a) * r, z, Math.sin(a) * r);
}

function deciduousGeo(seed, { clumps = 30, cards = 3, rect = R.leaf } = {}) {
  const rng = makeRng(seed);
  const b = new GeoBuilder();
  const H = 2.6;
  const C = new V(0, H + 1.7, 0), rad = new V(2.5, 2.05, 2.5);
  b.tube(new V(0, -0.3, 0), new V(0, H + 1.0, 0), 0.24, 0.12, 7);
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + rng();
    const s = new V(0, H * (0.65 + rng() * 0.25), 0);
    b.tube(s, s.clone().add(new V(Math.cos(a) * 1.5, 1.3 + rng() * 0.6, Math.sin(a) * 1.5)), 0.1, 0.04, 5);
  }
  const nf = (p) => new V().subVectors(p, C).divide(rad).normalize().addScaledVector(UP, 0.3).normalize();
  const cf = (p) => {
    const d = new V().subVectors(p, C).divide(rad);
    return Math.min(1.12, Math.max(0.3, 0.38 + 0.55 * Math.min(1.15, d.length()) + 0.14 * d.y));
  };
  const dir = new V(), n = new V(), t1 = new V(), t2 = new V(), rnd = new V();
  for (let i = 0; i < clumps; i++) {
    randUnit(rng, dir);
    if (dir.y < -0.55) dir.y = -0.55 + rng() * 0.3;
    dir.normalize();
    const r = 0.45 + 0.55 * Math.sqrt(rng());
    const p = new V(C.x + dir.x * rad.x * r, C.y + dir.y * rad.y * r, C.z + dir.z * rad.z * r);
    const size = 1.25 + rng() * 0.8;
    for (let c = 0; c < cards; c++) {
      n.copy(dir).addScaledVector(randUnit(rng, rnd), 0.95).normalize();
      t1.crossVectors(n, randUnit(rng, rnd)).normalize();
      t2.crossVectors(n, t1);
      b.quad(p, t1.clone().multiplyScalar(size / 2), t2.clone().multiplyScalar(size / 2), rect, nf, cf, 1);
    }
  }
  return b.build();
}

function coniferGeo(seed, { levels = 11, branches = 7, crossW = 0.32 } = {}) {
  const rng = makeRng(seed);
  const b = new GeoBuilder();
  const H = 8.6;
  b.tube(new V(0, -0.3, 0), new V(0, H * 0.94, 0), 0.26, 0.04, 7);
  const lenAt = (t) => 2.5 * Math.pow(1 - t, 0.85) + 0.32;
  for (let l = 0; l < levels; l++) {
    const t = l / (levels - 1);
    const y = 0.9 + t * (H - 1.7);
    const len = lenAt(t);
    const k = Math.max(3, Math.round(branches - t * 3));
    const nf = (p) => {
      const rr = Math.hypot(p.x, p.z);
      const h = rr > 0.05 ? new V(p.x / rr, 0, p.z / rr) : new V(1, 0, 0);
      return h.multiplyScalar(0.78).addScaledVector(UP, 0.6).normalize();
    };
    const cf = (p) => Math.min(1.1, 0.4 + 0.55 * Math.min(1, Math.hypot(p.x, p.z) / (len + 0.1)) + 0.12 * t);
    for (let j = 0; j < k; j++) {
      const a = (j / k) * Math.PI * 2 + l * 0.7 + rng() * 0.5;
      const droop = 0.16 + rng() * 0.22 + (1 - t) * 0.12;
      const d = new V(Math.cos(a), -droop, Math.sin(a)).normalize();
      const side = new V().crossVectors(d, UP).normalize();
      const wide = len * 0.62 + 0.28;
      const L = len * (0.85 + rng() * 0.3);
      const c = new V(0, y, 0).addScaledVector(d, L * 0.5);
      b.quad(c, d.clone().multiplyScalar(L * 0.5), side.clone().multiplyScalar(wide * 0.5), R.needle, nf, cf, 1);
      // a second card turned around the branch so the tree also reads from the side
      const s2 = side.clone().multiplyScalar(Math.cos(1.2)).addScaledVector(new V().crossVectors(d, side), Math.sin(1.2));
      b.quad(c, d.clone().multiplyScalar(L * 0.5), s2.multiplyScalar(wide * crossW), R.needle, nf, cf, 1);
    }
  }
  // leader at the top
  const top = new V(0, H - 0.45, 0);
  const nTop = () => UP.clone();
  const cTop = () => 1.0;
  b.quad(top, new V(0, 0.75, 0), new V(0.32, 0, 0), R.needle, nTop, cTop, 0.5);
  b.quad(top, new V(0, 0.75, 0), new V(0, 0, 0.32), R.needle, nTop, cTop, 0.5);
  return b.build();
}

function bushGeo(seed) {
  const rng = makeRng(seed);
  const b = new GeoBuilder();
  const C = new V(0, 0.55, 0), rad = new V(1.05, 0.68, 1.05);
  const nf = (p) => new V().subVectors(p, C).divide(rad).normalize().addScaledVector(UP, 0.4).normalize();
  const cf = (p) => Math.min(1.1, Math.max(0.35, 0.45 + 0.5 * new V().subVectors(p, C).divide(rad).length()));
  const dir = new V(), n = new V(), t1 = new V(), t2 = new V(), rnd = new V();
  for (let i = 0; i < 10; i++) {
    randUnit(rng, dir);
    dir.y = Math.abs(dir.y) * 0.8;
    dir.normalize();
    const p = new V(C.x + dir.x * rad.x * 0.6, C.y + dir.y * rad.y * 0.6, C.z + dir.z * rad.z * 0.6);
    const size = 0.9 + rng() * 0.5;
    for (let c = 0; c < 2; c++) {
      n.copy(dir).addScaledVector(randUnit(rng, rnd), 0.9).normalize();
      t1.crossVectors(n, randUnit(rng, rnd)).normalize();
      t2.crossVectors(n, t1);
      b.quad(p, t1.clone().multiplyScalar(size / 2), t2.clone().multiplyScalar(size / 2), R.leaf2, nf, cf, 0.6);
    }
  }
  return b.build();
}

// Collects tree placements, then builds instanced meshes split into spatial clusters so the
// camera and the shadow camera can skip the groups they do not see.
export class Forest {
  constructor(parent) {
    this.parent = parent;
    this.items = [];
    this.geo = {
      conif: coniferGeo(11),
      decid: deciduousGeo(21),
      decid2: deciduousGeo(23, { rect: R.leaf2 }),
      bush: bushGeo(31),
      conifFar: coniferGeo(12, { levels: 7, branches: 5, crossW: 0.5 }),
      decidFar: deciduousGeo(22, { clumps: 13, cards: 2 }),
    };
  }
  add(x, y, z, kind, scale = 1, rot = 0) {
    this.items.push({ x, y, z, kind, scale, rot });
  }
  build() {
    const mat = foliageMaterial();
    const groups = new Map();
    const rng = makeRng(99);
    for (const it of this.items) {
      const far = Math.max(Math.abs(it.x), Math.abs(it.z)) > 100;
      let kind = it.kind === 'conif' ? 'conif' : it.kind === 'bush' ? 'bush' : it.kind === 'blob2' ? 'decid2' : 'decid';
      if (far && kind !== 'bush') kind = kind === 'conif' ? 'conifFar' : 'decidFar';
      const cluster = far ? 'h' + Math.floor(((Math.atan2(it.z, it.x) + Math.PI) / (Math.PI * 2)) * 10) : 'v' + (it.x > 0 ? 1 : 0) + (it.z > 0 ? 1 : 0);
      const key = kind + ':' + cluster;
      if (!groups.has(key)) groups.set(key, { kind, list: [] });
      groups.get(key).list.push(it);
    }
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    for (const { kind, list } of groups.values()) {
      const im = new THREE.InstancedMesh(this.geo[kind], mat, list.length);
      list.forEach((it, i) => {
        dummy.position.set(it.x, it.y, it.z);
        dummy.rotation.set((rng() - 0.5) * 0.06, it.rot, (rng() - 0.5) * 0.06);
        dummy.scale.set(it.scale, it.scale * (0.86 + rng() * 0.3), it.scale);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
        const k = kind.startsWith('conif') ? 0.92 + rng() * 0.16 : 0.88 + rng() * 0.24;
        col.setRGB(k * (0.96 + rng() * 0.1), k, k * (0.9 + rng() * 0.12));
        im.setColorAt(i, col);
      });
      im.castShadow = true;
      im.receiveShadow = true;
      im.computeBoundingSphere();
      this.parent.add(im);
    }
  }
}
