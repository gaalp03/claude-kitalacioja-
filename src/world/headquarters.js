// The company's headquarters at the depot: two stacked cabins at first, then five steps bought in the
// shop, each adding to the one before. At most four meshes (brick, plain parts, panes, printed faces).
import * as THREE from 'three';
import { mats } from './materials.js';
import { box, cyl, mesh, bake, tint } from './geo.js';
import { containerOffice } from './props.js';
import { makeSolid } from './sightline.js';
import * as L from './layout.js';
import { t, tk } from '../core/i18n.js';

// hours: what the rent box holds from this step on (see Meta.rentCap)
export const HQ_STEPS = [
  { id: 'office', title: tk('Brick office'), desc: tk('A solid building in place of the two cabins'), price: 20000, hours: 12 },
  { id: 'storey', title: tk('Second storey'), desc: tk('Room for planners and bookkeepers'), price: 45000, hours: 14 },
  { id: 'glass', title: tk('Glass front'), desc: tk('With the company sign in your fleet colour'), price: 90000, hours: 16 },
  { id: 'forecourt', title: tk('Forecourt'), desc: tk('Lawn, hedges and three flagpoles'), price: 160000, hours: 20 },
  { id: 'tower', title: tk('Clock tower'), desc: tk('With a lit clock, in sight from all over the valley'), price: 250000, hours: 24 },
];
export const CABIN_HOURS = 10;
export const hqHours = (step) => (step ? HQ_STEPS[step - 1].hours : CABIN_HOURS);
// a whole step, whatever a save says
export const hqStep = (n) => Math.min(HQ_STEPS.length, Math.max(0, Math.floor(n) || 0));

// Building coordinates: +Z is the front, which faces the road (north), so the group is turned round.
const W = 8.8, D = 7.4, STOREY = 3.3, BASE = 0.3;
const AT = { x: L.ZONES.depot.x - 15, z: L.ZONES.depot.z + 6.4 };
const CABINS = { x: L.ZONES.depot.x - 14, z: L.ZONES.depot.z + 4 };
const TOWER = { x: 3, z: 2.35, w: 3.1, h: 12.6 };
const GLASS = { x: -1.55, w: 5.1 }; // the glazed part of the front, beside the tower
const POLES = [0.8, 2.3, 3.8], POLE_Z = D / 2 + 4;
const BEDS = [[-4.3, -2.6], [0.1, 4.3]]; // hedges along the forecourt, the way to the door between them

const shades = new Map();
function shade(hex) {
  if (!shades.has(hex)) shades.set(hex, { color: new THREE.Color(hex) });
  return shades.get(hex);
}
const STONE = 0xe6dfd0, PLINTH = 0x8b8780, DARK = 0x3a4046, FRAME = 0xf4f4f2, LEAF = 0x3f6b2c, LAWN = 0x6d9440;

// ---------- the printed faces: company sign, flags and clock on one sheet ----------
const SHEET = { sign: [0, 0, 1, 0.375], flag: [0, 0.4, 0.48, 0.72], clock: [0.5, 0.4, 1, 0.9] }; // u0, v0, u1, v1 from the top
function drawSheet(ctx, S, color) {
  const css = '#' + color.toString(16).padStart(6, '0');
  const light = (0.299 * (color >> 16) + 0.587 * ((color >> 8) & 255) + 0.114 * (color & 255)) > 130;
  const ink = light ? '#1a1a1a' : '#ffffff';
  const at = ([u0, v0, u1, v1]) => [u0 * S, v0 * S, (u1 - u0) * S, (v1 - v0) * S];
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, S, S);
  const helmet = (x, y, r) => {
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(x - r * 1.35, y + r * 0.08, r * 2.7, r * 0.24);
  };
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let [x, y, w, h] = at(SHEET.sign);
  ctx.strokeStyle = ctx.fillStyle = ink;
  ctx.lineWidth = S * 0.012;
  ctx.strokeRect(x + S * 0.02, y + S * 0.02, w - S * 0.04, h - S * 0.04);
  helmet(x + w * 0.14, y + h * 0.56, h * 0.2);
  ctx.font = `900 ${Math.round(h * 0.34)}px Arial, Helvetica, sans-serif`;
  ctx.fillText('HARDHAT', x + w * 0.61, y + h * 0.36, w * 0.66);
  ctx.font = `700 ${Math.round(h * 0.21)}px Arial, Helvetica, sans-serif`;
  ctx.fillText('VALLEY WORKS', x + w * 0.61, y + h * 0.7, w * 0.66);
  [x, y, w, h] = at(SHEET.flag);
  helmet(x + w / 2, y + h * 0.58, h * 0.22);
  [x, y, w, h] = at(SHEET.clock);
  const cx = x + w / 2, cy = y + h / 2, r = w / 2;
  ctx.fillStyle = '#fff3cf';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#2a2c30';
  ctx.lineWidth = r * 0.12;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
  ctx.stroke();
  const hand = (turn, from, to, width) => {
    const a = turn * Math.PI * 2;
    ctx.lineWidth = r * width;
    ctx.beginPath();
    ctx.moveTo(cx + Math.sin(a) * r * from, cy - Math.cos(a) * r * from);
    ctx.lineTo(cx + Math.sin(a) * r * to, cy - Math.cos(a) * r * to);
    ctx.stroke();
  };
  for (let i = 0; i < 12; i++) hand(i / 12, i % 3 ? 0.72 : 0.62, 0.82, i % 3 ? 0.06 : 0.11);
  hand(10.15 / 12, -0.1, 0.48, 0.13); // ten past ten
  hand(1 / 6, -0.12, 0.7, 0.09);
}

function onSheet(geo, [u0, v0, u1, v1]) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), 1 - (v1 + uv.getY(i) * (v0 - v1)));
  return geo;
}

// ---------- parts ----------
function pane(g, w, h, x, y, z, turn = 0) {
  const p = new THREE.Group();
  p.position.set(x, y, z);
  p.rotation.y = turn;
  g.add(p);
  box(w + 0.2, h + 0.2, 0.08, shade(FRAME), p, 0, 0, 0.02);
  mesh(new THREE.PlaneGeometry(w, h), mats().windowGlass, p, 0, 0, 0.07, false);
  box(0.06, h, 0.05, shade(FRAME), p, 0, 0, 0.07).castShadow = false;
  box(w + 0.36, 0.1, 0.24, shade(STONE), p, 0, -h / 2 - 0.12, 0.08);
}

function floor(g, n, glazed, tower) {
  const y = BASE + STOREY * n, mid = y + 1.75;
  if (!glazed) for (const x of n ? [-3.2, -1.55, 0.1] : [-3.2, 0.1]) pane(g, 1.15, 1.45, x, mid, D / 2);
  if (!tower) pane(g, 1.5, 1.45, TOWER.x, mid, D / 2);
  for (const z of [-2.1, 0.1, 2.3]) {
    pane(g, 1.15, 1.45, -W / 2, mid, z, -Math.PI / 2);
    if (!tower || z < 0) pane(g, 1.15, 1.45, W / 2, mid, z, Math.PI / 2);
  }
  for (const x of [-2.6, 0, 2.6]) pane(g, 1.15, 1.45, x, mid, -D / 2, Math.PI);
  box(W + 0.24, 0.24, D + 0.24, shade(STONE), g, 0, y + STOREY - 0.12, 0);
}

function door(g, x, z) {
  box(1.5, 2.35, 0.1, shade(FRAME), g, x, BASE + 1.17, z + 0.02);
  box(1.2, 2.15, 0.1, shade(0x835b46), g, x, BASE + 1.07, z + 0.06);
  box(0.06, 0.34, 0.08, shade(0xd9b24a), g, x + 0.44, BASE + 1.05, z + 0.14);
  for (let i = 0; i < 2; i++) box(2.1 - i * 0.3, 0.15, 1 - i * 0.4, shade(STONE), g, x, 0.075 + i * 0.15, z + 0.5 - i * 0.2);
}

function glassFront(g) {
  const { x, w } = GLASS, h = STOREY * 2 - 0.5, z = D / 2 + 0.3, y = BASE + 0.1, cols = 4, rows = 4;
  box(w, h, 0.6, shade(DARK), g, x, y + h / 2, D / 2);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const way = j === 0 && i === 2; // the glass door
    mesh(new THREE.PlaneGeometry(w / cols - 0.1, h / rows - (way ? 0.02 : 0.1)), mats().windowGlass, g, x - w / 2 + ((i + 0.5) * w) / cols, y + ((j + 0.5) * h) / rows, z + 0.02, false);
  }
  const dx = x - w / 2 + (2.5 * w) / cols;
  box(0.05, 0.5, 0.08, shade(FRAME), g, dx + 0.42, y + 0.75, z + 0.06);
  box(2, 0.12, 1.2, shade(FRAME), g, dx, y + h / rows + 0.08, z + 0.55);
  box(2, 0.15, 1, shade(STONE), g, dx, 0.075, z + 0.5);
  box(w + 0.2, 0.18, 0.8, shade(FRAME), g, x, y + h + 0.05, D / 2 + 0.02);
}

function companySign(g, face, top) {
  const w = 5.2, h = w * 0.375, y = top + 0.45 + h / 2, z = D / 2 - 0.25;
  box(w + 0.16, h + 0.16, 0.14, shade(DARK), g, GLASS.x, y, z - 0.09);
  mesh(onSheet(new THREE.PlaneGeometry(w, h), SHEET.sign), face, g, GLASS.x, y, z, false);
  for (const s of [-1.9, 1.9]) {
    box(0.12, h + 0.5, 0.12, shade(DARK), g, GLASS.x + s, y - 0.25, z - 0.2);
    box(0.1, 0.1, 1.4, shade(DARK), g, GLASS.x + s, y, z - 0.85).rotation.x = -0.75;
  }
}

function forecourt(g, face) {
  const z0 = D / 2, z1 = POLE_Z + 0.35, zc = (z0 + z1) / 2, d = z1 - z0;
  box(W, 0.08, d, shade(0xcfc9bb), g, 0, 0.02, zc).castShadow = false; // paving
  for (const [a, b] of BEDS) {
    box(b - a, 0.12, d - 1.3, shade(LAWN), g, (a + b) / 2, 0.04, zc + 0.5).castShadow = false;
    box(b - a, 0.62, 0.5, shade(LEAF), g, (a + b) / 2, 0.36, z1 - 0.3);
  }
  for (const [x, z] of [[-3.9, z0 + 1.7], [3.6, z0 + 2], [1.2, z0 + 2]]) {
    cyl(0.06, 0.09, 1.3, 7, shade(0x5a4330), g, x, 0.65, z);
    for (const [y, r] of [[1.5, 0.62], [2.05, 0.46], [2.5, 0.28]]) mesh(new THREE.IcosahedronGeometry(r, 1), shade(0x4a7730), g, x, y, z);
  }
  const BLOOM = [0xe8485a, 0xf4c430, 0xf2f0ea];
  for (let i = 0; i < 9; i++) mesh(new THREE.IcosahedronGeometry(0.15, 0), shade(BLOOM[i % 3]), g, 0.5 + i * 0.42, 0.24, z0 + 1.15).castShadow = false;
  for (const x of POLES) {
    cyl(0.05, 0.08, 7.4, 8, shade(0xe4e7ea), g, x, 3.7, POLE_Z);
    mesh(new THREE.SphereGeometry(0.11, 8, 6), shade(0xd9b24a), g, x, 7.45, POLE_Z);
    // both sides of the cloth, in a light breeze
    for (const side of [1, -1]) {
      const cloth = onSheet(new THREE.PlaneGeometry(1.36, 0.91, 8, 1), SHEET.flag), p = cloth.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, side * Math.sin((side * p.getX(i) + 0.675) * 4.2) * 0.1);
      cloth.computeVertexNormals();
      const m = mesh(cloth, face, g, x + 0.74, 6.75, POLE_Z, false);
      if (side < 0) m.rotation.y = Math.PI;
    }
  }
}

function tower(g, face) {
  const { x, z, w, h } = TOWER, y = h - 1.75;
  box(w, h, w, mats().brick, g, x, h / 2, z);
  box(w + 0.16, BASE + 0.1, w + 0.16, shade(PLINTH), g, x, BASE / 2, z);
  for (const at of [h - 3.3, h]) box(w + 0.34, 0.26, w + 0.34, shade(STONE), g, x, at, z);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.32, 3.2, 0.32, shade(STONE), g, x + sx * w / 2, h - 1.65, z + sz * w / 2);
  const roof = mesh(new THREE.ConeGeometry((w + 0.5) / Math.SQRT2, 2.5, 4, 1), shade(0x4f6b62), g, x, h + 1.38, z);
  roof.rotation.y = Math.PI / 4;
  cyl(0.04, 0.06, 1.1, 6, shade(0xd9b24a), g, x, h + 3, z);
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    p.rotation.y = (i * Math.PI) / 2;
    g.add(p);
    const rim = cyl(1.22, 1.22, 0.12, 28, shade(STONE), p, 0, 0, w / 2 + 0.03);
    rim.rotation.x = Math.PI / 2;
    mesh(onSheet(new THREE.CircleGeometry(1.1, 28), SHEET.clock), face, p, 0, 0, w / 2 + 0.11, false);
  }
  for (const wy of [BASE + 1.75, BASE + STOREY + 1.75]) pane(g, 0.85, 1.6, x, wy, z + w / 2);
}

function building(g, step, face) {
  const M = mats(), storeys = step > 1 ? 2 : 1, h = STOREY * storeys, top = BASE + h;
  box(W, h, D, M.brick, g, 0, BASE + h / 2, 0);
  box(W + 0.16, BASE + 0.1, D + 0.16, shade(PLINTH), g, 0, (BASE + 0.1) / 2, 0);
  for (let n = 0; n < storeys; n++) floor(g, n, step > 2, step > 4);
  // parapet around a flat roof
  for (const s of [-1, 1]) {
    box(W + 0.1, 0.5, 0.22, M.brick, g, 0, top + 0.25, s * (D / 2 - 0.08));
    box(0.22, 0.5, D - 0.1, M.brick, g, s * (W / 2 - 0.08), top + 0.25, 0);
    box(W + 0.24, 0.1, 0.34, shade(STONE), g, 0, top + 0.54, s * (D / 2 - 0.08));
    box(0.34, 0.1, D + 0.1, shade(STONE), g, s * (W / 2 - 0.08), top + 0.54, 0);
  }
  box(W - 0.3, 0.08, D - 0.3, shade(0x77746d), g, 0, top + 0.04, 0);
  box(1.5, 0.9, 1.1, shade(0xc9ced3), g, -2, top + 0.5, -1.6);
  cyl(0.38, 0.38, 0.08, 14, shade(DARK), g, -2, top + 0.98, -1.6);
  if (step < 3) {
    door(g, GLASS.x, D / 2);
    box(2.3, 0.12, 1.1, shade(DARK), g, GLASS.x, BASE + 2.75, D / 2 + 0.5);
  } else {
    glassFront(g);
    companySign(g, face, top);
  }
  if (step > 3) forecourt(g, face);
  if (step > 4) tower(g, face);
}

// The two cabins every company starts with.
function cabins(g) {
  const M = mats(), low = containerOffice(M.paintWhite, true, t('SITE OFFICE')), high = containerOffice(M.paintBlue, false, null);
  const label = low.children.find((o) => o.material?.map?.isCanvasTexture && o.geometry.type === 'PlaneGeometry').material;
  high.position.y = 2.75;
  for (const o of [low, high]) o.rotation.y = -Math.PI / 2;
  g.add(low, high);
  return label;
}

export class Headquarters {
  constructor(world) {
    this.world = world;
    this.color = 0xf0b21a;
    this.solids = []; // colliders now in the world's list
    this.building = { x: AT.x, z: AT.z, r: Math.hypot(W, D) / 2 + 1, solids: [] }; // for the camera, see CameraRig.buildings
    this.group = null;
    this.set(0);
  }

  // Build it as it is after `step` steps, in place of what stood there.
  set(step) {
    const { world } = this, M = mats(), g = new THREE.Group();
    this.dispose();
    this.step = hqStep(step);
    if (this.step) {
      if (this.step > 2) {
        this.sheet = document.createElement('canvas');
        this.sheet.width = this.sheet.height = 512;
        const map = new THREE.CanvasTexture(this.sheet);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        // glows a little by itself: the clock is lit, and the sign is easy to read in the shade
        this.face = new THREE.MeshStandardMaterial({ map, roughness: 0.6, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.35 });
        this.print();
      }
      building(g, this.step, this.face);
    } else this.face = cabins(g);
    bake(tint(g, M.tinted, [M.brick, M.windowGlass, this.face]));
    for (const o of [...g.children]) if (!o.isMesh) g.remove(o); // emptied groups
    for (const o of g.children) if (o.material !== M.brick && o.material !== M.tinted) o.castShadow = false;
    const at = this.step ? AT : CABINS, y = world.terrain.heightAt(at.x, at.z);
    g.position.set(at.x, y, at.z);
    g.rotation.y = Math.PI;
    world.group.add(g);
    this.group = g;
    this.stand(y);
  }

  // What machines and people bump into, and what the camera keeps clear of.
  stand(y) {
    const { step, world } = this, box = (x, z, hx, hz, top) => ({ box: true, x: AT.x - x, z: AT.z - z, hx, hz, yaw: 0, top });
    if (!step) this.solids = [{ box: true, x: CABINS.x, z: CABINS.z, hx: 3.2, hz: 1.4, yaw: 0, top: 5.4 }];
    else {
      const h = BASE + STOREY * (step > 1 ? 2 : 1) + 0.6, out = step > 2 ? 0.35 : 0;
      this.solids = [box(0, out / 2, W / 2 + 0.1, D / 2 + 0.1 + out / 2, h)];
      if (step > 3) {
        for (const [a, b] of BEDS) this.solids.push(box((a + b) / 2, POLE_Z + 0.05, (b - a) / 2, 0.3, 0.7));
        for (const x of POLES) this.solids.push({ x: AT.x - x, z: AT.z - POLE_Z, r: 0.2 });
      }
      this.building.solids = [makeSolid(AT.x, y, AT.z, Math.PI, W / 2, -D / 2, D / 2 + out, 0, h)];
      if (step > 4) this.building.solids.push(makeSolid(AT.x - TOWER.x, y, AT.z - TOWER.z, Math.PI, TOWER.w / 2, -TOWER.w / 2, TOWER.w / 2, 0, TOWER.h + 1.5));
    }
    world.colliders.push(...this.solids);
    world.footprints?.push(...this.solids);
  }

  // Does a circle on the ground touch what stands here?
  touches(x, z, r) {
    return this.solids.some((c) => (c.box
      ? Math.hypot(Math.max(0, Math.abs(x - c.x) - c.hx), Math.max(0, Math.abs(z - c.z) - c.hz)) < r
      : Math.hypot(x - c.x, z - c.z) < r + c.r));
  }

  // The fleet's new paint is on the sign and the flags as well.
  setColor(color) {
    if (color === this.color) return;
    this.color = color;
    if (this.sheet) this.print();
  }

  print() {
    drawSheet(this.sheet.getContext('2d'), this.sheet.width, this.color);
    this.face.map.needsUpdate = true;
  }

  // where the dust goes up when `step` is built
  spots(step = this.step) {
    const y = this.group.position.y, at = (x, h, z) => [AT.x - x, y + h, AT.z - z];
    const row = (from, to, n, f) => Array.from({ length: n }, (_, i) => f(from + ((to - from) * i) / (n - 1), i % 2));
    if (step === 4) return row(-W / 2, W / 2, 9, (x, odd) => at(x, 0.4, odd ? POLE_Z : D / 2 + 1.6));
    if (step === 5) return row(0.5, TOWER.h + 1, 10, (h, odd) => at(TOWER.x + (odd ? 1.3 : -1.3), h, TOWER.z + 1.9));
    const low = step === 2 ? STOREY + 0.8 : 0.5;
    return row(-W / 2 - 0.3, W / 2 + 0.3, 12, (x, odd) => at(x, low + odd * 1.7, D / 2 + 0.7));
  }

  // Points around everything that stands after `step` steps, in world space: all of it is in a picture that
  // has these in it.
  outline(step) {
    const T = this.world.terrain, out = [];
    const block = (at, x0, x1, y0, y1, z0, z1) => {
      const y = T.heightAt(at.x, at.z);
      for (const x of [x0, (x0 + x1) / 2, x1]) for (const h of [y0, (y0 + y1) / 2, y1]) for (const z of [z0, z1]) out.push(new THREE.Vector3(at.x - x, y + h, at.z - z));
    };
    if (!step) {
      block(CABINS, -3.3, 3.3, 0, 5.6, -1.5, 2.8);
      return out;
    }
    const top = BASE + STOREY * (step > 1 ? 2 : 1);
    block(AT, -W / 2 - 0.25, W / 2 + 0.25, 0, top + 1.1, -D / 2 - 0.3, D / 2 + 1.1);
    if (step > 2) block(AT, GLASS.x - 2.7, GLASS.x + 2.7, top, top + 2.6, D / 2 - 1, D / 2);
    if (step > 3) block(AT, -W / 2 - 0.1, POLES[2] + 1.5, 0, 7.6, D / 2, POLE_Z + 0.4);
    if (step > 4) {
      const r = TOWER.w / 2 + 0.3, { x, z, h } = TOWER;
      block(AT, x - r, x + r, h / 2, h + 0.3, z - r, z + r);
      block(AT, x - 0.1, x + 0.1, h + 2.6, h + 3.6, z - 0.1, z + 0.1);
    }
    return out;
  }

  // the ground in front, up to where visitors would stop
  apron() {
    const y = this.group.position.y + 0.3;
    return [-4, 0, 4].flatMap((x) => [5, 8, 11].map((z) => new THREE.Vector3(AT.x - x, y, AT.z - D / 2 - z)));
  }

  dispose() {
    if (!this.group) return;
    const { world, solids } = this;
    for (const list of [world.colliders, world.footprints]) {
      for (const c of solids) if (list?.includes(c)) list.splice(list.indexOf(c), 1);
    }
    this.group.removeFromParent();
    for (const o of this.group.children) o.geometry.dispose();
    this.face?.map.dispose();
    this.face?.dispose();
    this.sheet = this.face = null;
    this.building.solids = [];
  }
}
