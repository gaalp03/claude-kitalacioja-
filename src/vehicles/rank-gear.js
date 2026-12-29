// What the builder ranks put on the machines: one piece of equipment per named rank, worn by all four.
// Everything on one rigid part of a machine is a single mesh, sorted by rank, so a new rank only draws
// more of it: two meshes per machine at most, without shadows. Colours and finish sit in the vertices.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { keep } from '../world/geo.js';
import { tk } from '../core/i18n.js';

export const RANK_GEAR = [
  { level: 4, id: 'stripes', title: tk('Side stripes') },
  { level: 6, id: 'lightbar', title: tk('Roof light bar') },
  { level: 9, id: 'guards', title: tk('Guards in your fleet paint') },
  { level: 12, id: 'chrome', title: tk('Chrome trim') },
  { level: 16, id: 'sign', title: tk('Company sign') },
  { level: 21, id: 'gold', title: tk('Gold edging') },
];

// pieces that come with the levels after `from`, up to `to`
export const gearBetween = (from, to) => RANK_GEAR.filter((p) => p.level > from && p.level <= to);
export const nextGear = (level) => RANK_GEAR.find((p) => p.level > level) || null;

// [colour, roughness, metalness, glow]
const LOOK = {
  red: [0xc22a22, 0.4, 0.1, 0],
  white: [0xf4f2ea, 0.45, 0.05, 0],
  black: [0x141414, 0.65, 0.1, 0],
  amber: [0xff9a1a, 0.3, 0, 0.3],
  lamp: [0xfff3d6, 0.25, 0, 0.12],
  chrome: [0xe6eaee, 0.16, 1, 0],
  gold: [0xffc648, 0.24, 0.9, 0],
  fleet: [0xffffff, 0.42, 0.15, 0], // recoloured by paintGear()
  sign: [0xffffff, 0.5, 0, 0],
};
const PLAIN = [0.5, 0.06]; // a white spot of the texture
const _c = new THREE.Color();

// ---------- the parts, collected piece by piece ----------
class Kit {
  constructor() {
    this.parts = new Map(RANK_GEAR.map((p) => [p.id, []]));
  }
  piece(id) {
    this.id = id;
    return this;
  }
  add(geo, look, x, y, z, uv = null) {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count;
    g.translate(x, y, z);
    const [hex, rough, metal, glow] = LOOK[look], col = new Float32Array(n * 3), fin = new Float32Array(n * 3);
    _c.setHex(hex);
    for (let i = 0; i < n; i++) {
      _c.toArray(col, i * 3);
      fin.set([rough, metal, glow], i * 3);
      if (uv) g.attributes.uv.setY(i, uv[0] + g.attributes.uv.getY(i) * (uv[1] - uv[0]));
      else g.attributes.uv.setXY(i, ...PLAIN);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('aFinish', new THREE.BufferAttribute(fin, 3));
    g.userData.fleet = look === 'fleet';
    this.parts.get(this.id).push(g);
  }
  box(look, w, h, d, x, y, z) {
    this.add(new THREE.BoxGeometry(w, h, d), look, x, y, z);
  }
  tube(look, axis, r, l, x, y, z, r2 = r) {
    const g = new THREE.CylinderGeometry(r2, r, l, 14);
    if (axis === 'x') g.rotateZ(Math.PI / 2);
    if (axis === 'z') g.rotateX(Math.PI / 2);
    this.add(g, look, x, y, z);
  }
  // a red stripe between white lines, on both sides of the machine
  stripe(x, y, z, l, h = 0.16) {
    for (const s of [1, -1]) {
      this.box('white', 0.016, h, l, s * x, y, z);
      this.box('red', 0.028, h * 0.56, l, s * x, y, z);
    }
  }
  // the same across the back
  stripeBack(w, y, z, h = 0.14) {
    this.box('white', w, h, 0.016, 0, y, z);
    this.box('red', w, h * 0.56, 0.028, 0, y, z);
  }
  // gold on a thin dark line: it has to show on yellow paint too
  edge(w, h, d, x, y, z) {
    const long = Math.max(w, h, d), thin = Math.min(w, h, d);
    const grow = (v) => (v === long ? v : v === thin ? v * 0.6 : v + 0.03);
    this.box('black', grow(w), grow(h), grow(d), x, y, z);
    this.box('gold', w, h, d, x, y, z);
  }
  lightBar(w, x, y, z) {
    this.box('black', w, 0.05, 0.2, x, y - 0.06, z);
    this.box('lamp', w * 0.3, 0.11, 0.17, x, y + 0.02, z);
    for (const s of [1, -1]) {
      this.box('amber', w * 0.3, 0.13, 0.2, x + s * w * 0.32, y + 0.03, z);
      this.box('black', 0.03, 0.15, 0.22, x + s * w * 0.16, y + 0.025, z);
    }
  }
  // The sign carries the emblem of its rank; the last rank puts its own over it. out: 'z' (read from both
  // ends), 'back' or 'side' (a plate on each side)
  sign(w, x, y, z, out = 'z') {
    const h = w * 0.22;
    const faces = out === 'side' ? [[Math.PI / 2, x], [-Math.PI / 2, -x]] : out === 'back' ? [[Math.PI, x]] : [[0, x], [Math.PI, x]];
    this.piece('sign');
    if (out === 'side') for (const s of [1, -1]) this.box('black', 0.03, h + 0.06, w + 0.06, s * x, y, z);
    else this.box('black', w + 0.06, h + 0.06, 0.05, x, y, z);
    for (const [id, uv, off] of [['sign', [0.5625, 1], 0.03], ['gold', [0.125, 0.5625], 0.045]]) {
      this.piece(id);
      for (const [turn, px] of faces) {
        const g = new THREE.PlaneGeometry(w, h);
        g.rotateY(turn);
        this.add(g, 'sign', px + Math.sin(turn) * off, y, z + Math.cos(turn) * off, uv);
      }
    }
  }
  build(parent) {
    const geos = [], pieces = [], fleet = [];
    let start = 0;
    for (const { level, id } of RANK_GEAR) {
      const from = start;
      for (const g of this.parts.get(id)) {
        const { count } = g.attributes.position;
        if (g.userData.fleet) fleet.push([start, count]);
        geos.push(g);
        start += count;
      }
      if (start > from) pieces.push({ id, level, start: from, count: start - from });
    }
    const m = keep(new THREE.Mesh(mergeGeometries(geos, false), material()));
    for (const g of geos) g.dispose();
    m.receiveShadow = true;
    m.visible = false;
    m.userData.gear = { pieces, fleet, on: false, hidden: false };
    parent.add(m);
    return m;
  }
}

// ---------- texture and material, shared by all machines ----------
// Two signs above each other (Developer: a house, Tycoon: a crown) and a white strip for plain parts.
function signTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 512, 256);
  const shape = (points) => {
    x.beginPath();
    points.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py)));
    x.closePath();
    x.fill();
  };
  const board = (y, back, ink) => {
    x.fillStyle = ink;
    x.fillRect(0, y, 512, 112);
    x.fillStyle = back;
    x.fillRect(6, y + 6, 500, 100);
    x.fillStyle = ink;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = '900 50px Arial Black, Arial, sans-serif';
    x.fillText('HARDHAT', 312, y + 40, 360);
    x.font = '900 34px Arial Black, Arial, sans-serif';
    x.fillText('VALLEY', 312, y + 82, 360);
  };
  board(0, '#17456b', '#ffffff');
  shape([[18, 54], [62, 18], [106, 54], [94, 54], [94, 94], [72, 94], [72, 66], [52, 66], [52, 94], [30, 94], [30, 54]]);
  board(112, '#1b1712', '#ffc648');
  shape([[18, 142], [40, 168], [62, 130], [84, 168], [106, 142], [98, 206], [26, 206]]);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

let shared = null;
function material() {
  if (shared) return shared;
  shared = new THREE.MeshStandardMaterial({ map: signTexture(), vertexColors: true });
  shared.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aFinish;\nvarying vec3 vFinish;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFinish = aFinish;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFinish;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vFinish.x;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFinish.y;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vFinish.z;');
  };
  shared.customProgramCacheKey = () => 'rankGear';
  return shared;
}

// ---------- where it sits on each machine ----------
// Parts on a slewing house stay above everything below it, parts on the chassis below the house; see
// tools/rank-test.mjs, which measures the gaps.
function excavatorGear(v) {
  const low = new Kit(), top = new Kit();
  top.piece('stripes');
  top.stripe(1.256, 0.12, -0.35, 3.6, 0.17);
  top.stripe(1.256, 0.5, -2.02, 0.44, 0.14);
  top.stripeBack(2.06, 0.9, -2.452);
  top.piece('lightbar');
  top.lightBar(0.92, 0.72, 2.07, 0.66);
  // guards over the tracks, hanging outside the shoes
  low.piece('guards');
  for (const s of [1, -1]) {
    low.box('fleet', 0.74, 0.035, 3.1, s * 1.16, 0.96, 0);
    low.box('fleet', 0.04, 0.3, 3.1, s * 1.51, 0.827, 0);
  }
  top.piece('chrome');
  top.tube('chrome', 'y', 0.12, 0.44, -0.95, 1.25, -0.55);
  for (const z of [-1.7, -0.2]) top.tube('chrome', 'y', 0.042, 0.46, -0.4, 1.25, z);
  top.tube('chrome', 'z', 0.042, 1.58, -0.4, 1.47, -0.95);
  top.box('chrome', 0.24, 0.38, 0.05, 1.45, 1.52, 1.27);
  top.tube('chrome', 'x', 0.05, 2.1, 0, 0.36, -2.48);
  top.piece('sign');
  for (const s of [1, -1]) top.box('black', 0.08, 0.28, 0.05, s * 0.8, 1.27, -2.2);
  top.sign(1.9, 0, 1.52, -2.2);
  top.piece('gold');
  for (const s of [1, -1]) {
    top.edge(0.03, 0.07, 3.7, s * 1.262, 0.255, -0.35);
    top.edge(0.03, 0.07, 1.5, 0.72 + s * 0.53, 1.92, 0.53);
  }
  top.edge(1.0, 0.07, 0.03, 0.72, 1.92, -0.26);
  top.edge(2.1, 0.07, 0.03, 0, 1.0, -2.46);
  low.piece('gold');
  for (const s of [1, -1]) low.edge(0.03, 0.07, 3.1, s * 1.536, 0.7, 0);
  return [low.build(v.body), top.build(v.house)];
}

// cab and chassis of the dump truck and the mixer
function truckGear() {
  const k = new Kit();
  k.piece('stripes');
  k.stripe(1.232, 1.42, 3.2, 1.66, 0.18);
  k.piece('lightbar');
  k.lightBar(1.5, 0, 3.42, 3.4);
  k.piece('guards');
  for (const s of [1, -1]) {
    k.box('fleet', 0.045, 0.2, 2.8, s * 1.44, 1.33, -2.0);
    k.box('fleet', 0.12, 0.04, 2.8, s * 1.38, 1.41, -2.0);
    k.box('fleet', 0.05, 0.5, 2.1, s * 1.2, 0.88, 0.62);
    k.box('fleet', 0.07, 0.09, 1.3, s * 1.27, 1.24, 2.75);
  }
  k.piece('chrome');
  k.tube('chrome', 'y', 0.18, 1.2, -1.05, 2.48, 2.15);
  k.tube('chrome', 'y', 0.19, 0.66, 1.05, 2.77, 2.15);
  for (const s of [1, -1]) {
    k.box('chrome', 0.11, 0.62, 0.32, s * 1.57, 2.75, 4.05);
    k.tube('chrome', 'y', 0.045, 0.66, s * 0.5, 1.1, 4.4);
  }
  for (const y of [0.8, 1.4]) k.tube('chrome', 'x', 0.055, 2.3, 0, y, 4.4);
  k.piece('sign');
  for (const s of [1, -1]) k.box('black', 0.08, 0.3, 0.05, s * 0.6, 3.4, 2.5);
  k.sign(1.7, 0, 3.74, 2.5);
  k.piece('gold');
  for (const s of [1, -1]) {
    k.edge(0.03, 0.07, 1.6, s * 1.235, 2.59, 3.2);
    k.edge(0.03, 0.07, 2.1, s * 1.235, 1.1, 0.62);
    k.edge(0.03, 0.07, 2.8, s * 1.47, 1.26, -2.0);
    k.edge(0.07, 0.7, 0.03, s * 0.78, 1.75, 4.215);
  }
  for (const y of [1.39, 2.11]) k.edge(1.6, 0.07, 0.03, 0, y, 4.215);
  return k;
}

function dumpTruckGear(v) {
  const bed = new Kit(), { L, W } = v.bedDim, x = W / 2 + 0.075; // the sides at their stock height: they grow with them
  bed.piece('stripes');
  bed.stripe(x, 0.42, L / 2, L - 0.1, 0.26);
  bed.sign(1.7, x + 0.02, 0.84, L * 0.6, 'side');
  bed.piece('gold');
  for (const s of [1, -1]) for (const y of [0.17, 1.13]) bed.edge(0.03, 0.07, L - 0.04, s * x, y, L / 2);
  return [truckGear().build(v.body), bed.build(v.walls)];
}

function mixerGear(v) {
  const k = truckGear(), drum = new Kit();
  k.sign(1.1, 0, 1.75, -3.29, 'back');
  // bands lying on the drum: its radius grows along z between these points of the profile
  const r = (z) => 0.95 + 0.23 * (z + 1.9), band = (look, z, l, lift) => {
    const g = new THREE.CylinderGeometry(r(z + l / 2) + lift, r(z - l / 2) + lift, l, 28, 1, true);
    g.rotateX(Math.PI / 2);
    drum.add(g, look, 0, 0, z);
  };
  drum.piece('stripes');
  band('white', -1.45, 0.42, 0.012);
  band('red', -1.45, 0.24, 0.022);
  drum.piece('gold');
  for (const z of [-1.78, -1.12]) {
    band('black', z, 0.13, 0.016);
    band('gold', z, 0.07, 0.03);
  }
  return [k.build(v.body), drum.build(v.drum)];
}

function craneGear(v) {
  const low = new Kit(), top = new Kit();
  low.piece('stripes');
  low.stripe(1.282, 1.69, -0.05, 10.1, 0.13);
  top.piece('stripes');
  top.stripe(1.232, 0.6, -3.0, 0.98, 0.2);
  top.stripeBack(2.15, 1.05, -3.632, 0.16);
  top.piece('lightbar');
  top.lightBar(0.88, 0.95, 1.97, 0.95);
  // Wheel guards; the jacks next to the front ones slide out between them.
  low.piece('guards');
  for (const s of [1, -1]) {
    for (const [a, b] of [[3.08, 4.4], [1.1, 2.4], [-3.9, -2.2]]) low.box('fleet', 0.045, 0.18, b - a, s * 1.52, 1.47, (a + b) / 2);
    low.box('fleet', 0.05, 0.4, 2.8, s * 1.22, 0.74, -0.55);
  }
  low.piece('chrome');
  low.tube('chrome', 'y', 0.15, 0.9, -0.95, 2.32, 3.0);
  low.tube('chrome', 'x', 0.055, 2.5, 0, 0.84, 5.47);
  low.box('chrome', 2.62, 0.2, 0.04, 0, 0.96, 5.41);
  low.tube('chrome', 'x', 0.055, 2.3, 0, 0.78, -5.2);
  top.piece('chrome');
  top.box('chrome', 0.24, 0.38, 0.05, 1.68, 1.53, 1.43);
  top.tube('chrome', 'z', 0.042, 2.5, -1.2, 1.5, -0.1);
  for (const z of [-1.3, -0.1, 1.1]) top.tube('chrome', 'y', 0.042, 0.38, -1.2, 1.32, z);
  top.piece('sign');
  for (const s of [1, -1]) top.box('black', 0.08, 0.3, 0.05, s * 0.8, 1.4, -3.57);
  top.sign(2.0, 0, 1.68, -3.57);
  low.piece('gold');
  for (const s of [1, -1]) {
    low.edge(0.03, 0.07, 10.1, s * 1.268, 1.805, -0.05);
    low.edge(0.03, 0.07, 2.8, s * 1.25, 0.56, -0.55);
  }
  top.piece('gold');
  for (const s of [1, -1]) {
    top.edge(0.03, 0.07, 1.7, 0.95 + s * 0.5, 1.83, 0.65);
    top.edge(0.03, 0.07, 0.98, s * 1.236, 0.8, -3.0);
  }
  top.edge(2.15, 0.07, 0.03, 0, 0.92, -3.64);
  top.edge(0.98, 0.07, 0.03, 0.95, 1.83, -0.24);
  return [low.build(v.body), top.build(v.house)];
}

const BUILD = { excavator: excavatorGear, truck: dumpTruckGear, mixer: mixerGear, crane: craneGear };

// ---------- on the machine ----------
const show = (m) => { m.visible = m.userData.gear.on && !m.userData.gear.hidden; };

// The machine wears everything up to this level.
export function fitGear(v, level) {
  v.rankGear ||= BUILD[v.type](v);
  for (const m of v.rankGear) {
    const { gear } = m.userData;
    const count = gear.pieces.reduce((sum, p) => (p.level <= level ? p.start + p.count : sum), 0);
    m.geometry.setDrawRange(0, count);
    gear.on = count > 0;
    show(m);
  }
}

// Out of the driver's picture in the cab view (see showOutside() in geo.js).
export function hideGear(v, hidden) {
  for (const m of v?.rankGear || []) {
    m.userData.gear.hidden = hidden;
    show(m);
  }
}

// The guards follow the fleet paint; stock ones have the colour the machine was built in.
export function paintGear(v, paint = null) {
  if (!v.rankGear) return;
  if (paint) _c.setHex(paint.color);
  else _c.copy(v.livery[0].color);
  const [, rough, metal] = LOOK.fleet, finish = paint?.metal ? [0.28, 0.8] : [rough, metal];
  for (const m of v.rankGear) {
    const { color, aFinish } = m.geometry.attributes, { fleet } = m.userData.gear;
    for (const [start, count] of fleet) {
      for (let i = start; i < start + count; i++) {
        color.setXYZ(i, _c.r, _c.g, _c.b);
        aFinish.setXY(i, ...finish);
      }
    }
    if (fleet.length) color.needsUpdate = aFinish.needsUpdate = true;
  }
}
