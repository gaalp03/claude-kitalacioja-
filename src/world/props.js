// Static props for the town and the work sites.
import { PLANT_POSTS } from './layout.js';
import * as THREE from 'three';
import { mats } from './materials.js';
import { box, cyl, cylX, cylZ, mesh, rbox, bake, roofUV } from './geo.js';
import { makeRng } from '../core/util.js';

// ---------- signs ----------
export function signTexture(lines, { w = 512, h = 256, bg = '#f2b705', fg = '#1a1a1a', border = '#1a1a1a' } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = border;
  ctx.lineWidth = 12;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const n = lines.length;
  lines.forEach((ln, i) => {
    const big = i === 0;
    ctx.font = (big ? '900 ' + Math.round(h * 0.26) : '700 ' + Math.round(h * 0.14)) + 'px Arial, Helvetica, sans-serif';
    const y = n === 1 ? h / 2 : big ? h * 0.36 : h * (0.36 + (i * 0.5) / Math.max(1, n - 1)) - h * 0.04;
    ctx.fillText(ln, w / 2, y, w - 50);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function signBoard(lines, opts = {}) {
  const M = mats();
  const g = new THREE.Group();
  const w = opts.width || 3, h = opts.height || 1.5, post = opts.post || 1.4;
  const tex = signTexture(lines, opts);
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 });
  // Single-material parts let bake() batch every board, including cloned warnings.
  // Leave the +Z side open so the print never fights the steel for depth.
  const shell = new THREE.BoxGeometry(w, h, 0.08);
  const front = shell.groups[4];
  shell.setIndex(Array.from(shell.index.array).filter((_, i) => i < front.start || i >= front.start + front.count));
  shell.clearGroups();
  mesh(shell, M.steelDark, g, 0, post + h / 2, 0);
  mesh(new THREE.PlaneGeometry(w, h), face, g, 0, post + h / 2, 0.04);
  for (const sx of [-w / 2 + 0.15, w / 2 - 0.15]) box(0.1, post + h * 0.9, 0.1, M.steelDark, g, sx, (post + h * 0.9) / 2, -0.08);
  return g;
}

// Print several sign faces on one sheet, so their boards can be drawn together. Returns the new material.
export function shareFaces(faces) {
  const prints = faces.map((f) => f.material.map.image);
  const c = document.createElement('canvas');
  c.width = Math.max(...prints.map((p) => p.width));
  c.height = prints.reduce((h, p) => h + p.height, 0);
  const ctx = c.getContext('2d'), map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const material = new THREE.MeshStandardMaterial({ map, roughness: 0.6 });
  let y = 0;
  faces.forEach((f, i) => {
    const { width, height } = prints[i];
    ctx.drawImage(prints[i], 0, y);
    f.geometry = f.geometry.clone(); // (cloned boards share theirs)
    f.material = material;
    const uv = f.geometry.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * width / c.width, 1 - (y + (1 - uv.getY(k)) * height) / c.height);
    y += height;
  });
  return material;
}

// ---------- trees ----------
function coniferGeo() {
  const parts = [];
  const cone = (r, h, y) => {
    const c = new THREE.ConeGeometry(r, h, 9, 1);
    c.translate(0, y + h / 2, 0);
    return c;
  };
  parts.push(cone(1.9, 3.2, 1.6), cone(1.5, 2.8, 3.2), cone(1.05, 2.4, 4.7), cone(0.6, 1.8, 6.1));
  return parts;
}

export class Forest {
  constructor(parent) {
    const M = mats();
    this.parent = parent;
    this.items = [];
    // geometry variants
    const trunk = new THREE.CylinderGeometry(0.16, 0.26, 2.4, 7);
    trunk.translate(0, 1.2, 0);
    const conif = mergeSimple(coniferGeo());
    const blob = new THREE.IcosahedronGeometry(2.2, 1);
    {
      const p = blob.attributes.position, rng = makeRng(77), v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        v.multiplyScalar(0.85 + rng() * 0.3);
        v.y *= 0.85;
        p.setXYZ(i, v.x, v.y, v.z);
      }
      blob.computeVertexNormals();
      blob.translate(0, 3.6, 0);
    }
    const bush = new THREE.IcosahedronGeometry(0.9, 1);
    bush.scale(1.2, 0.75, 1.2);
    bush.translate(0, 0.5, 0);
    this.geo = { trunk, conif, blob, bush };
    this.mats = { trunk: M.bark, conif: M.leafDark, blob: M.leaf, blob2: M.leafLight, bush: M.leaf };
  }
  add(x, y, z, kind, scale = 1, rot = 0) {
    this.items.push({ x, y, z, kind, scale, rot });
  }
  build() {
    const groups = { conif: [], blob: [], blob2: [], bush: [] };
    for (const it of this.items) groups[it.kind].push(it);
    const dummy = new THREE.Object3D();
    const make = (geo, mat, list, castShadow = true) => {
      if (!list.length) return;
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((it, i) => {
        dummy.position.set(it.x, it.y, it.z);
        dummy.rotation.set(0, it.rot, 0);
        dummy.scale.setScalar(it.scale);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
      });
      im.castShadow = castShadow;
      im.receiveShadow = true;
      im.computeBoundingSphere();
      this.parent.add(im);
    };
    const trees = [...groups.conif, ...groups.blob, ...groups.blob2];
    make(this.geo.trunk, this.mats.trunk, trees);
    make(this.geo.conif, this.mats.conif, groups.conif);
    make(this.geo.blob, this.mats.blob, groups.blob);
    make(this.geo.blob, this.mats.blob2, groups.blob2);
    make(this.geo.bush, this.mats.bush, groups.bush);
  }
}

function mergeSimple(geos) {
  // tiny merge for non-indexed + indexed mix
  const list = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  let n = 0;
  for (const g of list) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
  let o = 0;
  for (const g of list) {
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return out;
}

// ---------- fences (Heras style mobile fence panels, instanced) ----------
export function fenceTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(210,214,218,1)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 128; i += 16) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 128); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(128, i); ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class FenceBuilder {
  constructor(parent) {
    this.parent = parent;
    this.panels = [];
  }
  // Panels along a line from (x0,z0) to (x1,z1), heights from terrain.
  line(x0, z0, x1, z1, terrain, gaps = []) {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const n = Math.max(1, Math.round(len / 3.45));
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      if (gaps.some((g) => Math.hypot(g.x - x, g.z - z) < g.r)) continue;
      this.panels.push({ x, z, y: terrain.heightAt(x, z), yaw: Math.atan2(x1 - x0, z1 - z0), w: len / n });
    }
  }
  rect(cx, cz, w, d, terrain, gaps = []) {
    const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
    this.line(x0, z0, x1, z0, terrain, gaps);
    this.line(x1, z0, x1, z1, terrain, gaps);
    this.line(x1, z1, x0, z1, terrain, gaps);
    this.line(x0, z1, x0, z0, terrain, gaps);
  }
  build() {
    const M = mats();
    if (!this.panels.length) return;
    const tex = fenceTexture();
    tex.repeat.set(3.4 / 0.7, 2 / 0.7);
    const meshMat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.6, color: 0xd9dde0 });
    const panel = new THREE.PlaneGeometry(1, 1.9);
    panel.rotateY(Math.PI / 2);
    panel.translate(0, 1.05, 0);
    const frame = new THREE.BoxGeometry(0.05, 2.0, 1);
    frame.translate(0, 1.05, 0);
    const foot = new THREE.BoxGeometry(0.22, 0.14, 0.62);
    foot.translate(0, 0.07, 0);
    const n = this.panels.length;
    const imP = new THREE.InstancedMesh(panel, meshMat, n);
    const imF = new THREE.InstancedMesh(foot, M.fenceFoot, n);
    const tubeG = new THREE.CylinderGeometry(0.025, 0.025, 2.0, 5);
    tubeG.translate(0, 1.05, 0);
    const imT = new THREE.InstancedMesh(tubeG, M.steel, n * 2);
    const railG = new THREE.CylinderGeometry(0.02, 0.02, 1, 5);
    railG.rotateX(Math.PI / 2);
    const imR = new THREE.InstancedMesh(railG, M.steel, n * 2);
    const d = new THREE.Object3D();
    this.panels.forEach((p, i) => {
      d.position.set(p.x, p.y, p.z);
      d.rotation.set(0, p.yaw, 0);
      d.scale.set(1, 1, p.w);
      d.updateMatrix();
      imP.setMatrixAt(i, d.matrix);
      d.scale.set(1, 1, 1);
      const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
      d.position.set(p.x + fx * p.w * 0.5, p.y, p.z + fz * p.w * 0.5);
      d.updateMatrix();
      imF.setMatrixAt(i, d.matrix);
      for (let k = 0; k < 2; k++) {
        const s = k ? 0.5 : -0.5;
        d.position.set(p.x + fx * p.w * s * 0.98, p.y, p.z + fz * p.w * s * 0.98);
        d.scale.set(1, 1, 1);
        d.updateMatrix();
        imT.setMatrixAt(i * 2 + k, d.matrix);
        d.position.set(p.x, p.y + (k ? 2.03 : 0.1), p.z);
        d.scale.set(1, 1, p.w);
        d.updateMatrix();
        imR.setMatrixAt(i * 2 + k, d.matrix);
      }
    });
    for (const im of [imP, imF, imT, imR]) {
      im.castShadow = true;
      im.receiveShadow = true;
      im.computeBoundingSphere();
      this.parent.add(im);
    }
  }
}

// ---------- site cabins ----------
export function containerOffice(colorMat, withStairs = true, label = null) {
  const M = mats();
  const g = new THREE.Group();
  const L = 6.06, W = 2.44, H = 2.6;
  rbox(W, H, L, 0.04, colorMat, g, 0, H / 2 + 0.12, 0);
  // corrugation ribs
  for (let i = -2.7; i <= 2.7; i += 0.3) box(W + 0.03, H - 0.25, 0.06, colorMat, g, 0, H / 2 + 0.12, i);
  // corner castings
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const sy of [0, 1]) box(0.18, 0.18, 0.18, M.steelDark, g, sx * (W / 2 - 0.05), 0.2 + sy * (H - 0.12), sz * (L / 2 - 0.05));
  // windows on the long side (+X face)
  for (const z of [-1.6, 1.4]) {
    box(0.06, 0.95, 1.3, M.frameWhite, g, W / 2 + 0.03, 1.7, z);
    box(0.08, 0.82, 1.17, M.windowGlass, g, W / 2 + 0.04, 1.7, z);
  }
  // door
  box(0.06, 2.0, 0.95, M.frameWhite, g, W / 2 + 0.03, 1.15, 0);
  box(0.08, 1.9, 0.85, M.door, g, W / 2 + 0.04, 1.12, 0);
  // skids
  for (const sx of [-0.9, 0.9]) box(0.18, 0.14, L, M.steelDark, g, sx, 0.07, 0);
  if (label) {
    const tex = signTexture([label], { w: 512, h: 96, bg: '#ffffff', fg: '#1a1a1a', border: '#f2b705' });
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 });
    const pl = mesh(new THREE.PlaneGeometry(4, 0.75), m, g, W / 2 + 0.07, 2.42, 0);
    pl.rotation.y = Math.PI / 2;
  }
  if (withStairs) {
    for (let i = 0; i < 3; i++) box(0.9, 0.08, 0.3, M.steelWorn, g, W / 2 + 0.6 + i * 0.3, 0.25 + i * 0.22, 0);
  }
  return g;
}

export function portaloo() {
  const M = mats();
  const g = new THREE.Group();
  const blue = new THREE.MeshStandardMaterial({ color: 0x2d6fb5, roughness: 0.55 });
  rbox(1.15, 2.2, 1.15, 0.08, blue, g, 0, 1.1, 0);
  rbox(1.25, 0.12, 1.25, 0.05, M.white, g, 0, 2.26, 0);
  box(0.9, 1.9, 0.04, M.white, g, 0, 1.05, 0.59);
  return g;
}

export function fuelTank() {
  const M = mats();
  const g = new THREE.Group();
  const green = M.paintGreen;
  cylZ(0.9, 3.6, 20, green, g, 0, 1.6, 0);
  for (const z of [-1.8, 1.8]) {
    const cap = new THREE.SphereGeometry(0.9, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    cap.rotateX(z > 0 ? Math.PI / 2 : -Math.PI / 2);
    mesh(cap, green, g, 0, 1.6, z);
  }
  for (const z of [-1.1, 1.1]) box(1.5, 0.7, 0.2, M.steelDark, g, 0, 0.35, z);
  box(0.5, 0.6, 0.4, M.steelDark, g, 0.95, 1.2, 0);
  return g;
}

export function lightTower() {
  const M = mats();
  const g = new THREE.Group();
  rbox(1.4, 1.2, 2.4, 0.08, M.paintYellow, g, 0, 0.9, 0);
  cylX(0.3, 0.2, 12, M.tire, g, 0.75, 0.32, 0);
  cylX(0.3, 0.2, 12, M.tire, g, -0.75, 0.32, 0);
  cyl(0.07, 0.1, 7, 8, M.steel, g, 0, 4.9, -0.6);
  const bar = box(2.0, 0.12, 0.12, M.steelDark, g, 0, 8.4, -0.6);
  bar.castShadow = false;
  for (const x of [-0.8, -0.27, 0.27, 0.8]) {
    box(0.42, 0.42, 0.18, M.steelDark, g, x, 8.25, -0.5);
    box(0.36, 0.36, 0.05, M.lightLens, g, x, 8.25, -0.4);
  }
  return g;
}

export function streetLamp() {
  const M = mats();
  const g = new THREE.Group();
  cyl(0.07, 0.11, 6.5, 8, M.paintGrey, g, 0, 3.25, 0);
  const arm = box(0.08, 0.08, 1.6, M.paintGrey, g, 0, 6.45, 0.75);
  arm.castShadow = false;
  box(0.32, 0.12, 0.6, M.paintGrey, g, 0, 6.38, 1.5);
  box(0.26, 0.04, 0.5, M.lightLens, g, 0, 6.31, 1.5);
  return g;
}

export function cone(parent, x, y, z) {
  const M = mats();
  const g = new THREE.Group();
  cyl(0.02, 0.17, 0.7, 12, M.cone, g, 0, 0.38, 0);
  cyl(0.12, 0.135, 0.12, 12, M.white, g, 0, 0.42, 0).castShadow = false;
  box(0.42, 0.04, 0.42, M.cone, g, 0, 0.02, 0);
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

export function barrel(colorMat) {
  const M = mats();
  const g = new THREE.Group();
  cyl(0.29, 0.29, 0.88, 14, colorMat, g, 0, 0.44, 0);
  for (const y of [0.25, 0.62]) cyl(0.3, 0.3, 0.03, 14, M.steelDark, g, 0, y, 0).castShadow = false;
  return g;
}

export function pallet(withLoad = null) {
  const M = mats();
  const g = new THREE.Group();
  for (const z of [-0.45, 0, 0.45]) box(1.2, 0.1, 0.1, M.wood, g, 0, 0.05, z);
  for (const x of [-0.5, -0.25, 0, 0.25, 0.5]) box(0.12, 0.03, 1.0, M.wood, g, x, 0.115, 0);
  if (withLoad === 'bricks') {
    box(1.1, 0.75, 0.95, M.brick, g, 0, 0.51, 0);
    for (let y = 0.2; y < 0.9; y += 0.15) box(1.12, 0.012, 0.97, M.concrete, g, 0, y, 0).castShadow = false;
  } else if (withLoad === 'bags') {
    const bag = new THREE.MeshStandardMaterial({ color: 0xd8d0b8, roughness: 0.9 });
    for (let y = 0; y < 4; y++) for (const x of [-0.27, 0.27]) rbox(0.5, 0.14, 0.9, 0.05, bag, g, x, 0.2 + y * 0.14, 0);
  } else if (withLoad === 'blocks') {
    for (let y = 0; y < 3; y++) for (const x of [-0.3, 0.3]) for (const z of [-0.25, 0.25]) box(0.56, 0.24, 0.46, M.concreteDark, g, x, 0.25 + y * 0.245, z);
  }
  return g;
}

export function pipeStack() {
  const M = mats();
  const g = new THREE.Group();
  const pipe = new THREE.MeshStandardMaterial({ color: 0xc8662a, roughness: 0.6 });
  const rows = [4, 3, 2];
  rows.forEach((n, r) => {
    for (let i = 0; i < n; i++) cylZ(0.22, 5, 14, pipe, g, (i - (n - 1) / 2) * 0.46, 0.33 + r * 0.4, 0);
  });
  for (const z of [-1.8, 1.8]) box(2.2, 0.1, 0.12, M.wood, g, 0, 0.05, z);
  return g;
}

export function stake(color = 0xff3d7f) {
  const M = mats();
  const g = new THREE.Group();
  box(0.06, 1.0, 0.06, M.wood, g, 0, 0.5, 0);
  const tape = new THREE.MeshStandardMaterial({ color, roughness: 0.6 });
  box(0.07, 0.12, 0.07, tape, g, 0, 0.92, 0).castShadow = false;
  return g;
}

// Batter boards: two posts with a cross board, used in pairs to hold the string lines of a pit.
export function batterBoard() {
  const M = mats();
  const g = new THREE.Group();
  box(0.08, 1.0, 0.08, M.wood, g, -0.6, 0.5, 0);
  box(0.08, 1.0, 0.08, M.wood, g, 0.6, 0.5, 0);
  box(1.4, 0.15, 0.04, M.wood, g, 0, 0.85, 0.05);
  return g;
}

export function boulder(rng, s = 1) {
  const g = new THREE.IcosahedronGeometry(s, 1);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(0.75 + rng() * 0.45);
    v.y *= 0.7;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

// ---------- concrete plant ----------
export function batchingPlant() {
  const M = mats();
  const g = new THREE.Group();
  const white = M.paintWhite, grey = M.paintGrey, yellow = M.paintYellow;
  // three silos
  const silos = [];
  for (let i = 0; i < 3; i++) {
    const sx = 6 + i * 4.0, sz = -6;
    cyl(1.6, 1.6, 9, 20, white, g, sx, 9.5, sz);
    cyl(1.6, 0.25, 2.6, 20, white, g, sx, 3.7, sz); // the discharge hopper narrows downwards
    const top = new THREE.SphereGeometry(1.6, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    top.scale(1, 0.25, 1);
    mesh(top, white, g, sx, 14, sz);
    for (const [lx, lz] of [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]]) box(0.18, 5, 0.18, grey, g, sx + lx, 2.5, sz + lz);
    // band stripes
    cyl(1.62, 1.62, 0.5, 20, yellow, g, sx, 12.4, sz).castShadow = false;
    silos.push({ x: sx, z: sz, r: 1.9 });
    // screw conveyor to the mixer tower
    const sc = cylX(0.18, 6, 8, grey, g, sx - 3, 4.5, sz + 2.5);
    sc.rotation.z = 0.25;
  }
  // mixer tower over the loading bay (bay is at local 0,0)
  const { x: postX, z: postZ, r: postR } = PLANT_POSTS;
  const posts = [[-postX, -postZ], [postX, -postZ], [-postX, postZ], [postX, postZ]];
  for (const [x, z] of posts) box(0.34, 6.4, 0.34, grey, g, x, 3.2, z);
  box(7.0, 3.2, 6.4, grey, g, 0, 8, 0);
  box(7.2, 0.25, 6.6, yellow, g, 0, 6.35, 0);
  box(6.2, 2.2, 0.08, M.windowGlass, g, 0, 8.4, 3.22);
  // drive-through markings
  box(0.25, 0.02, 6.0, M.hazard, g, -2.0, 0.02, 0).castShadow = false;
  box(0.25, 0.02, 6.0, M.hazard, g, 2.0, 0.02, 0).castShadow = false;
  // the discharge chute hanging over the bay
  const chuteHeight = 1.6;
  const chute = cyl(0.55, 0.25, chuteHeight, 12, M.steelDark, g, 0, 5.4, 0);
  // The static mesh is baked away. Keep its outlet transform in the plant.
  const outlet = new THREE.Object3D();
  outlet.position.copy(chute.position);
  outlet.position.y -= chuteHeight / 2;
  outlet.userData.chute = true;
  g.add(outlet);
  // aggregate bins with sand and gravel heaps
  const binMat = M.concreteDark;
  for (let i = 0; i < 3; i++) {
    const bx = -10, bz = -6 + i * 4.6;
    box(4.2, 2.2, 0.3, binMat, g, bx, 1.1, bz - 2.15);
    box(0.3, 2.2, 4.4, binMat, g, bx - 2.1, 1.1, bz);
    const heap = new THREE.ConeGeometry(2.1, 1.8, 12);
    mesh(heap, i === 1 ? M.sand : M.gravel, g, bx - 0.2, 0.9, bz);
  }
  box(0.3, 2.2, 4.4, binMat, g, -7.9, 1.1, -1.4);
  // inclined belt conveyor from bins to tower top
  const belt = box(14, 0.35, 1.0, grey, g, -5.5, 6.0, 0.5);
  belt.rotation.z = 0.43;
  // control cabin
  const cab = containerOffice(M.paintWhite, true, 'PLANT CONTROL');
  cab.position.set(10, 0, 7);
  cab.rotation.y = Math.PI;
  g.add(cab);
  // water tank
  cyl(1.4, 1.4, 3, 16, M.paintBlue, g, -12, 1.5, 9);
  const colliders = [
    ...silos.map((s) => ({ x: s.x, z: s.z, r: s.r })),
    ...posts.map(([x, z]) => ({ x, z, r: postR })),
    { box: true, x: -10, z: 0.3, hx: 2.3, hz: 7.2 },
    { box: true, x: 10, z: 7, hx: 1.3, hz: 3.1 },
    { x: -12, z: 9, r: 1.5 },
  ];
  return { group: g, colliders };
}

// ---------- house shell used by finished neighbourhood houses ----------
export function simpleHouse(rng, style = 0) {
  const M = mats();
  const g = new THREE.Group();
  const w = 8 + rng() * 3, d = 7 + rng() * 2, h = 2.8 + (style === 1 ? 2.8 : 0);
  const wallMat = [M.plaster, M.plasterWarm, M.plasterGrey][Math.floor(rng() * 3)];
  box(w + 0.4, 0.35, d + 0.4, M.concrete, g, 0, 0.17, 0);
  box(w, h, d, wallMat, g, 0, 0.35 + h / 2, 0);
  // gable roof
  const rh = 2.4, ov = 0.45;
  const roofMat = rng() < 0.5 ? M.roofRed : M.roofGrey;
  const half = Math.hypot(w / 2 + ov, rh);
  for (const s of [-1, 1]) {
    const r = roofUV(box(half, 0.18, d + ov * 2, roofMat, g, (s * (w / 2 + ov)) / 2, 0.35 + h + rh / 2, 0), 0, s);
    r.rotation.z = -s * Math.atan2(rh, w / 2 + ov);
  }
  const tri = new THREE.Shape();
  tri.moveTo(-w / 2, 0);
  tri.lineTo(w / 2, 0);
  tri.lineTo(0, rh);
  tri.closePath();
  const tg = new THREE.ExtrudeGeometry(tri, { depth: d - 0.02, bevelEnabled: false });
  tg.translate(0, 0, -(d - 0.02) / 2);
  mesh(tg, wallMat, g, 0, 0.35 + h, 0);
  // windows and door on the front (+Z)
  const nW = Math.floor(w / 2.6);
  for (let f = 0; f < (style === 1 ? 2 : 1); f++) {
    for (let i = 0; i < nW; i++) {
      const x = -w / 2 + (i + 0.5) * (w / nW);
      if (f === 0 && i === Math.floor(nW / 2)) {
        box(1.0, 2.1, 0.08, M.door, g, x, 0.35 + 1.05, d / 2 + 0.03);
        continue;
      }
      box(1.3, 1.25, 0.06, M.frameWhite, g, x, 0.35 + 1.55 + f * 2.8, d / 2 + 0.02);
      box(1.15, 1.1, 0.08, M.windowGlass, g, x, 0.35 + 1.55 + f * 2.8, d / 2 + 0.03);
    }
  }
  for (let i = 0; i < 2; i++) {
    const z = -d / 4 + i * (d / 2);
    for (const s of [-1, 1]) {
      box(0.06, 1.25, 1.3, M.frameWhite, g, s * (w / 2 + 0.02), 0.35 + 1.55, z);
      box(0.08, 1.1, 1.15, M.windowGlass, g, s * (w / 2 + 0.03), 0.35 + 1.55, z);
    }
  }
  // chimney
  box(0.6, 1.6, 0.6, M.concreteDark, g, w * 0.22, 0.35 + h + 1.6, -d * 0.2);
  bake(g);
  return { group: g, w, d, h, rh, ov, roof: roofMat };
}

// Inward-facing storage strip. Sample each base separately along the verge. Returns the loose pieces, which
// machines knock over, and the colliders of the solid ones.
export function siteStores(parent, terrain, x, z, side, warning) {
  const M = mats();
  function put(g, offset) {
    const pz = z - side * offset;
    g.position.set(x, terrain.heightAt(x, pz), pz);
    g.rotation.y = side * Math.PI / 2;
    parent.add(g);
    return g;
  }
  const rail = put(warning, -2);
  for (const dx of [-0.85, 0.85]) {
    box(0.26, 0.1, 0.72, M.black, rail, dx, 0.05, 0);
    box(0.09, 1, 0.09, M.steel, rail, dx, 0.55, 0);
  }
  for (const y of [0.42, 0.88]) {
    box(2.6, 0.24, 0.09, M.white, rail, 0, y, 0.09);
    for (let i = -3; i <= 3; i++)
      box(0.16, 0.2, 0.012, M.cone, rail, i * 0.36, y, 0.14).rotation.z = -0.36;
  }
  const cones = [-3.7, -0.3].map((offset) => put(cone(parent, 0, 0, 0), offset));

  const stack = put(pallet(), 1.4);
  for (let i = 0; i < 4; i++) {
    for (const dz of [-0.32, 0, 0.32])
      box(2.24 - i * 0.035, 0.14, 0.3, M.wood, stack, 0, 0.2 + i * 0.15, dz);
  }
  for (const dx of [-0.72, 0.72]) box(0.05, 0.61, 0.96, M.steelDark, stack, dx, 0.43, 0);
  for (let i = -3; i <= 3; i++)
    cylX(0.043, 2.45, 7, M.steelWorn, stack, 0, 0.78, i * 0.09);

  const reel = put(new THREE.Group(), 4.65); // at the end, where a machine gets at it
  for (const dz of [-0.38, 0.38]) {
    cylZ(0.57, 0.08, 20, M.wood, reel, 0, 0.57, dz);
    cylZ(0.15, 0.11, 12, M.steelDark, reel, 0, 0.57, dz);
  }
  for (let i = -4; i <= 4; i++)
    cylZ(0.45, 0.073, 16, M.black, reel, 0, 0.57, i * 0.076);

  const chest = put(new THREE.Group(), 3.3); // beside the timber: one solid block, clear of the first drive
  box(1.05, 0.54, 0.56, M.cone, chest, 0, 0.27, 0);
  box(1.1, 0.09, 0.6, M.steelDark, chest, 0, 0.58, 0);
  for (const dx of [-0.32, 0.32]) box(0.09, 0.17, 0.05, M.steel, chest, dx, 0.51, 0.3);
  // both stand across the strip, so their length runs along z
  const solid = (g, hx, hz) => ({ box: true, x: g.position.x, z: g.position.z, hx, hz, yaw: 0, top: 1, store: true });
  return { barrier: rail, cones, reel, solids: [solid(stack, 0.52, 1.23), solid(chest, 0.32, 0.56)] };
}
