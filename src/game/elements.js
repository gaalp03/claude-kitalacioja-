// Meshes for prefab building elements: wall panels with openings, roof halves, slabs.
import * as THREE from 'three';
import { mats } from '../world/materials.js';
import { box, cylZ, mesh, bake, roofUV } from '../world/geo.js';
import { WALL_H, WALL_T } from './designs.js';

function wallMaterial(name) {
  const M = mats();
  return M[name] || M.plaster;
}

// A round clock on the outer face of a panel, at ten past ten.
function wallClock(g, { y, r }, z) {
  const M = mats(), flat = (o) => { o.castShadow = false; return o; };
  flat(cylZ(r, 0.08, 28, M.steelDark, g, 0, y, z + 0.03));
  flat(cylZ(r * 0.88, 0.02, 28, M.frameWhite, g, 0, y, z + 0.075));
  const hand = (turn, from, to, w) => {
    const at = (from + to) / 2;
    flat(box(w, to - from, 0.015, M.steelDark, g, Math.sin(turn) * at, y + Math.cos(turn) * at, z + 0.09)).rotation.z = -turn;
  };
  for (let i = 0; i < 12; i++) hand((i * Math.PI) / 6, r * (i % 3 ? 0.74 : 0.66), r * 0.82, i % 3 ? 0.025 : 0.045);
  hand((-55 * Math.PI) / 180, -0.05, r * 0.45, 0.06);
  hand(Math.PI / 3, -0.05, r * 0.68, 0.045);
}

// Panel in local coords: length along X (-len/2..len/2), y 0..h, outer face at +Z.
export function wallPanel(e, wallMatName) {
  const M = mats();
  const g = new THREE.Group();
  const { len, h, t } = e;
  const wm = wallMaterial(wallMatName);
  const ops = (e.openings || []).map(([c, w, oh, b, type, paint]) => ({ x0: c - w / 2 - len / 2, x1: c + w / 2 - len / 2, b, top: b + oh, type, paint, w, oh })).sort((a, b) => a.x0 - b.x0);
  // solid pieces
  let x = -len / 2;
  const seg = (a, b2, y0, y1) => {
    if (b2 - a < 0.01 || y1 - y0 < 0.01) return;
    box(b2 - a, y1 - y0, t, wm, g, (a + b2) / 2, (y0 + y1) / 2, 0);
  };
  for (const o of ops) {
    seg(x, o.x0, 0, h);
    seg(o.x0, o.x1, 0, o.b); // sill
    seg(o.x0, o.x1, o.top, h); // lintel
    x = o.x1;
  }
  seg(x, len / 2, 0, h);
  // plinth band and top edge
  if (e.band) box(len + 0.01, 0.45, 0.04, M[e.band], g, 0, 0.225, t / 2 + 0.012).castShadow = false;
  else box(len + 0.01, 0.28, 0.03, M.concreteDark, g, 0, 0.14, t / 2 + 0.012).castShadow = false;
  if (e.clock) wallClock(g, e.clock, t / 2);
  // openings
  for (const o of ops) {
    const cx = (o.x0 + o.x1) / 2, cy = (o.b + o.top) / 2;
    if (o.type === 'window') {
      const fz = t / 2 - 0.05;
      const fw = 0.07;
      box(o.w, fw, 0.1, M.frameWhite, g, cx, o.b + fw / 2, fz);
      box(o.w, fw, 0.1, M.frameWhite, g, cx, o.top - fw / 2, fz);
      box(fw, o.oh, 0.1, M.frameWhite, g, o.x0 + fw / 2, cy, fz);
      box(fw, o.oh, 0.1, M.frameWhite, g, o.x1 - fw / 2, cy, fz);
      if (o.w > 1.3) box(fw * 0.8, o.oh, 0.08, M.frameWhite, g, cx, cy, fz);
      box(o.w - 0.1, o.oh - 0.1, 0.03, M.windowGlass, g, cx, cy, fz - 0.01).castShadow = false;
      // sill
      box(o.w + 0.12, 0.05, 0.16, M.concrete, g, cx, o.b - 0.03, t / 2 + 0.03);
    } else if (o.type === 'door' && o.w > 1.6) {
      // a wide entrance: two glazed leaves under a small canopy
      const z = t / 2 - 0.08;
      for (const s of [-1, 1]) {
        box(o.w / 2 - 0.03, o.oh, 0.06, M.door, g, cx + s * (o.w / 4), o.oh / 2, z);
        box(o.w / 2 - 0.4, o.oh * 0.5, 0.05, M.windowGlass, g, cx + s * (o.w / 4), o.oh * 0.63, z + 0.03).castShadow = false;
        box(0.05, 0.5, 0.06, M.steel, g, cx + s * 0.12, 1.05, z + 0.06).castShadow = false;
        box(0.08, o.oh, 0.12, M.frameWhite, g, cx + s * (o.w / 2), o.oh / 2, z + 0.02);
      }
      box(o.w + 0.5, 0.1, 0.34, M.concrete, g, cx, o.top + 0.1, t / 2 + 0.15);
    } else if (o.type === 'door') {
      box(o.w, o.oh, 0.06, M.door, g, cx, o.oh / 2, t / 2 - 0.08);
      box(0.06, o.oh, 0.12, M.frameWhite, g, o.x0, o.oh / 2, t / 2 - 0.06);
      box(0.06, o.oh, 0.12, M.frameWhite, g, o.x1, o.oh / 2, t / 2 - 0.06);
      box(0.12, 0.03, 0.05, M.steel, g, o.x1 - 0.18, 1.0, t / 2 - 0.02);
      box(0.3, 0.35, 0.05, M.windowGlass, g, cx, o.oh - 0.45, t / 2 - 0.045);
    } else if (o.type === 'garage') {
      const gd = M[o.paint] || new THREE.MeshStandardMaterial({ color: 0xd8dadc, roughness: 0.5, metalness: 0.3 });
      box(o.w, o.oh, 0.05, gd, g, cx, o.oh / 2, t / 2 - 0.08);
      for (let i = 1; i < 5; i++) box(o.w, 0.03, 0.06, M.paintGrey, g, cx, (o.oh * i) / 5, t / 2 - 0.05).castShadow = false;
      if (o.paint) for (let i = 0; i < 4; i++) box(o.w / 4 - 0.18, 0.32, 0.03, M.windowGlass, g, o.x0 + ((i + 0.5) * o.w) / 4, o.oh * 0.7, t / 2 - 0.045).castShadow = false;
    }
  }
  // lifting lugs
  for (const s of [-0.25, 0.25]) box(0.08, 0.14, 0.08, M.steelDark, g, s * len, h + 0.07, 0);
  bake(g);
  return { group: g, lift: new THREE.Vector3(0, h + 0.15, 0), feet: [[-len / 2 + 0.15, 0], [len / 2 - 0.15, 0], [0, 0]], half: [len / 2, t / 2], top: h, rigging: [[-0.25 * len, h + 0.14, 0], [0.25 * len, h + 0.14, 0]] };
}

// Gable roof half. Local origin at the building's wall-top level, a quarter depth in front of the ridge.
export function roofGableHalf(e, wallMatName) {
  const M = mats();
  const g = new THREE.Group();
  const { W, D, rise, ov } = e;
  const roofMat = M[e.style] || M.roofRed;
  const wm = wallMaterial(wallMatName);
  const run = D / 2;
  const slope = Math.atan2(rise, run);
  const len = Math.hypot(run + ov, (ov * rise) / run + rise);
  // slab: from ridge (local z = -D/4, y = rise) out to the eave
  const slab = roofUV(box(W + 0.7, 0.18, len, roofMat, g, 0, 0, 0), 2);
  const zr = -D / 4, yr = rise + 0.1;
  const ze = D / 4 + ov, ye = -(ov * rise) / run + 0.1;
  slab.position.set(0, (yr + ye) / 2, (zr + ze) / 2);
  slab.rotation.x = slope;
  // underside (soffit) a bit darker
  const soffit = box(W + 0.6, 0.04, len - 0.1, M.woodDark, g, 0, 0, 0);
  soffit.position.copy(slab.position).add(new THREE.Vector3(0, -0.11 / Math.cos(slope), 0));
  soffit.rotation.x = slope;
  // gable triangles at both ends (half each)
  const tri = new THREE.Shape();
  tri.moveTo(-D / 4, 0);
  tri.lineTo(D / 4, 0);
  tri.lineTo(-D / 4, rise);
  tri.closePath();
  const tg = new THREE.ExtrudeGeometry(tri, { depth: WALL_T, bevelEnabled: false });
  tg.rotateY(-Math.PI / 2);
  for (const s of [-1, 1]) {
    const m = mesh(tg, wm, g, s * (W / 2 - WALL_T / 2) + WALL_T / 2, 0, 0);
    m.position.x = s > 0 ? W / 2 : -W / 2 + WALL_T;
  }
  // ridge cap on the front half
  if (e.side === 'front') {
    const cap = box(W + 0.75, 0.16, 0.32, M.roofGrey, g, 0, rise + 0.2, -D / 4);
    cap.rotation.x = Math.PI / 4;
  }
  // gutter
  const gutter = mesh(new THREE.CylinderGeometry(0.07, 0.07, W + 0.7, 8, 1, true, 0, Math.PI), M.paintGrey, g, 0, ye - 0.05, ze + 0.06, false);
  gutter.rotation.z = Math.PI / 2;
  gutter.rotation.x = Math.PI;
  // lifting lugs on top
  for (const s of [-0.3, 0.3]) box(0.08, 0.12, 0.08, M.steelDark, g, s * W, (yr + ye) / 2 + 0.16, (zr + ze) / 2);
  bake(g);
  return {
    group: g,
    lift: new THREE.Vector3(0, (yr + ye) / 2 + 0.3, (zr + ze) / 2),
    feet: [[-W / 2 + 0.2, -D / 4 + 0.2], [W / 2 - 0.2, -D / 4 + 0.2], [-W / 2 + 0.2, D / 4 - 0.2], [W / 2 - 0.2, D / 4 - 0.2]],
    half: [W / 2, D / 4],
    top: rise,
    rigging: [[-0.3 * W, (yr + ye) / 2 + 0.2, (zr + ze) / 2], [0.3 * W, (yr + ye) / 2 + 0.2, (zr + ze) / 2]],
  };
}

// Flat roof or floor slab: local origin at its underside centre.
export function slabElement(e) {
  const M = mats();
  const g = new THREE.Group();
  const isFloor = e.kind === 'floor';
  const th = isFloor ? 0.22 : 0.26;
  const W = e.W, D = e.D;
  box(W - 0.02, th, D, isFloor ? M.concrete : M.concreteDark, g, 0, th / 2, 0);
  if (!isFloor) {
    // roofing membrane + parapet edges on the outer ends
    box(W - 0.02, 0.04, D, M.roofFlat, g, 0, th + 0.02, 0).castShadow = false;
    for (const s of [-1, 1]) box(W, 0.3, 0.16, M.concreteDark, g, 0, th + 0.15, s * (D / 2 - 0.08));
    if (e.first) box(0.16, 0.3, D, M.concreteDark, g, W / 2 - 0.08, th + 0.15, 0);
    if (e.last) box(0.16, 0.3, D, M.concreteDark, g, -W / 2 + 0.08, th + 0.15, 0);
  }
  for (const [sx, sz] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) box(0.08, 0.12, 0.08, M.steelDark, g, sx * W, th + 0.06, sz * D);
  bake(g);
  const fx = W / 2 - 0.3, fz = D / 2 - 0.3;
  return {
    group: g,
    lift: new THREE.Vector3(0, th + 0.15, 0),
    feet: [[-fx, -fz], [fx, -fz], [-fx, fz], [fx, fz]],
    half: [W / 2, D / 2],
    top: th,
    rigging: [[-0.3 * W, th + 0.12, -0.3 * D], [0.3 * W, th + 0.12, -0.3 * D], [-0.3 * W, th + 0.12, 0.3 * D], [0.3 * W, th + 0.12, 0.3 * D]],
  };
}

export function buildElement(e, design) {
  if (e.kind === 'wall' || e.kind === 'wall2') return wallPanel(e, design.wallMat);
  if (e.roof === 'gable') return roofGableHalf(e, design.wallMat);
  return slabElement(e);
}
