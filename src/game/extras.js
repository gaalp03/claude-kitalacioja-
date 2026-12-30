// What the player can add to a finished house: a garden, a terrace and solar panels, bought in that
// order. Each one raises the rent. All of it is scenery without colliders, placed from the doors and
// gates of the design, and drawn with at most three materials that the valley uses anyway.
import * as THREE from 'three';
import { mats } from '../world/materials.js';
import { box, cyl, mesh, bake, tint } from '../world/geo.js';
import { MAT } from '../world/terrain.js';
import { makeRng } from '../core/util.js';
import { tk } from '../core/i18n.js';
import { doorstep } from './home.js';

// share: of the plot's contract
export const EXTRAS = [
  { id: 'garden', title: tk('Garden'), desc: tk('Flower beds, small trees and a fence'), share: 0.15 },
  { id: 'terrace', title: tk('Terrace'), desc: tk('A wooden deck with a table, chairs and a parasol'), share: 0.25 },
  { id: 'solar', title: tk('Solar panels'), desc: tk('Clean power from the roof'), share: 0.4 },
];
export const EXTRA_RENT = 0.5; // of the house's base rent, for each step

const DRIVE = 3; // half the width kept free where the driveway meets the lot
const BLOSSOMS = [0xe8485a, 0xf4c430, 0xf2f0ea, 0xb06ad0, 0xf08a3c];
const CANOPIES = [0xc7453a, 0xe2a72e, 0x3f7fa6, 0x4f8f5a, 0xd97b3a, 0xece4d2];

// Colours for tint(), which only reads the colour: the parts become one vertex-coloured mesh.
const shades = new Map();
function shade(hex) {
  if (!shades.has(hex)) shades.set(hex, { color: new THREE.Color(hex) });
  return shades.get(hex);
}

// Doors and gates in the front wall, [from, to] in building coordinates.
function frontOpenings(plot, type) {
  return plot.elements.filter(({ e }) => e.kind === 'wall' && e.side === 'front').flatMap(({ e }) => e.openings
    .filter((o) => o[4] === type).map(([c, w]) => [e.pos[0] - e.len / 2 + c - w / 2, e.pos[0] - e.len / 2 + c + w / 2]));
}

// The stretches of the front wall that neither the garden path, a door, a gate nor the resident needs.
function frontBays(plot) {
  const end = plot.design.W / 2 + 0.4, stand = doorstep(plot).x;
  const taken = [[-0.75, 0.75], [stand - 0.7, stand + 0.7]];
  for (const [a, b] of [...frontOpenings(plot, 'door'), ...frontOpenings(plot, 'garage')]) taken.push([a - 0.3, b + 0.3]);
  taken.sort((a, b) => a[0] - b[0]);
  const bays = [];
  let x = -end;
  for (const [a, b] of [...taken, [end, end]]) {
    if (a > x) bays.push([x, a]);
    x = Math.max(x, b);
  }
  return bays;
}

// Where the terrace goes, in building coordinates: the widest free stretch of the front, or the side
// with the door where gates take up the whole front.
export function terraceArea(plot) {
  const { W, D } = plot.design;
  const [a, b] = frontBays(plot).reduce((best, bay) => (bay[1] - bay[0] > best[1] - best[0] ? bay : best));
  if (b - a < 2.4) return { x0: -W / 2 - 3.3, x1: -W / 2 - 0.1, z0: -2.1, z1: 2.1 };
  const mid = (a + b) / 2, half = Math.min(4.2, b - a) / 2;
  return { x0: mid - half, x1: mid + half, z0: D / 2 + 0.1, z1: D / 2 + 3.1 };
}

function flowerBed(g, rng, x0, x1, z0, z1) {
  box(x1 - x0, 0.12, z1 - z0, shade(0x4a3526), g, (x0 + x1) / 2, 0.06, (z0 + z1) / 2);
  const n = Math.max(2, Math.round((x1 - x0) / 0.3));
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i + 0.5) / n) * (x1 - x0), z = (z0 + z1) / 2 + (rng() - 0.5) * (z1 - z0) * 0.5, h = 0.22 + rng() * 0.12;
    mesh(new THREE.IcosahedronGeometry(0.17, 0), shade(i % 2 ? 0x4c7a34 : 0x3f6b2c), g, x, h - 0.06, z).rotation.y = rng() * 3;
    mesh(new THREE.IcosahedronGeometry(0.1, 0), shade(BLOSSOMS[Math.floor(rng() * BLOSSOMS.length)]), g, x + (rng() - 0.5) * 0.1, h + 0.13, z + 0.04);
  }
}

function smallTree(g, rng, x, z) {
  cyl(0.06, 0.1, 1.5, 7, shade(0x5a4330), g, x, 0.75, z);
  for (const [dx, y, dz, r] of [[0, 2.0, 0, 0.85], [0.4, 1.7, 0.25, 0.55], [-0.35, 1.75, -0.3, 0.6]]) {
    mesh(new THREE.IcosahedronGeometry(r, 1), shade(r > 0.8 ? 0x5d8a35 : 0x4a7730), g, x + dx, y, z + dz).rotation.y = rng() * 3;
  }
}

// Two in the back corners, one in front where the terrace will not go: [x, z] in building coordinates.
export function gardenTrees(plot) {
  const X = plot.def.lotW / 2 - 0.3, Z = plot.def.lotD / 2 - 0.3, deck = terraceArea(plot);
  return [[1.8 - X, 1.8 - Z], [X - 1.8, 1.8 - Z], [(deck.x0 + deck.x1 > 0 ? -1 : 1) * (X - 1.7), Z - 2.2]];
}

// Where the front fence leaves room for the driveway and the gates: [from, to] in building coordinates.
function fenceGap(plot) {
  const gates = frontOpenings(plot, 'garage');
  return [Math.min(-DRIVE, ...gates.map(([a]) => a - 0.4)), Math.max(DRIVE, ...gates.map(([, b]) => b + 0.4))];
}

function addGarden(g, plot) {
  const rng = makeRng(plot.index * 13 + 5), { W, D } = plot.design, white = shade(0xefeee8);
  const X = plot.def.lotW / 2 - 0.3, Z = plot.def.lotD / 2 - 0.3; // the fence line
  const [left, right] = fenceGap(plot);
  const fence = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0), alongX = z0 === z1, n = Math.round(len / 0.36);
    for (const y of [0.32, 0.68]) box(alongX ? len : 0.04, 0.07, alongX ? 0.04 : len, white, g, (x0 + x1) / 2, y, (z0 + z1) / 2);
    for (let i = 0; i <= n; i++) {
      const post = i % 6 === 0 || i === n, w = post ? 0.1 : 0.07, h = post ? 1 : 0.85;
      box(w, h, w * (post ? 1 : 0.8), white, g, x0 + ((x1 - x0) * i) / n, h / 2, z0 + ((z1 - z0) * i) / n);
    }
  };
  fence(-X, -Z, X, -Z);
  fence(-X, -Z, -X, Z);
  fence(X, -Z, X, Z);
  fence(-X, Z, left, Z);
  fence(right, Z, X, Z);
  // beds behind the front fence, and under the windows where the terrace will not go
  flowerBed(g, rng, -X + 0.6, left - 0.2, Z - 0.75, Z - 0.2);
  flowerBed(g, rng, right + 0.2, X - 0.6, Z - 0.75, Z - 0.2);
  const deck = terraceArea(plot);
  for (const [a, b] of frontBays(plot)) {
    const x0 = Math.max(a, -W / 2), x1 = Math.min(b, W / 2);
    if (x1 - x0 < 0.7 || (deck.z1 > D / 2 && deck.x0 < x1 && deck.x1 > x0)) continue;
    flowerBed(g, rng, x0, x1, D / 2 + 0.06, D / 2 + 0.55);
  }
  for (const [x, z] of gardenTrees(plot)) smallTree(g, rng, x, z);
}

function addTerrace(g, plot) {
  const { x0, x1, z0, z1 } = terraceArea(plot), M = mats();
  const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, top = 0.15;
  box(w - 0.06, 0.1, d - 0.06, shade(0x3b2c20), g, cx, 0.05, cz);
  for (let i = 0, n = Math.round(d / 0.3); i < n; i++) {
    box(w, 0.05, d / n - 0.02, M.wood, g, cx, top - 0.025, z0 + ((i + 0.5) / n) * d).castShadow = false;
  }
  const dark = shade(0x4b4238), seat = shade(0xe9e4d8);
  cyl(0.52, 0.52, 0.05, 16, shade(0x9a6b43), g, cx, top + 0.72, cz);
  cyl(0.22, 0.26, 0.05, 12, dark, g, cx, top + 0.03, cz);
  cyl(0.035, 0.035, 2.2, 8, shade(0xd8d4ca), g, cx, top + 1.1, cz);
  const canopy = shade(CANOPIES[plot.index % CANOPIES.length]);
  cyl(0.05, 1.25, 0.42, 8, canopy, g, cx, top + 2.15, cz);
  // chairs around the table, their backs to the outside
  for (const a of w > 3.6 || d > 3.6 ? [0, 1, 2, 3] : [1, 3]) {
    const chair = new THREE.Group();
    box(0.44, 0.05, 0.44, seat, chair, 0, 0.44, 0);
    box(0.44, 0.46, 0.05, seat, chair, 0, 0.7, 0.21);
    for (const sx of [-0.19, 0.19]) for (const sz of [-0.19, 0.19]) box(0.04, 0.44, 0.04, dark, chair, sx, 0.22, sz);
    const turn = (a * Math.PI) / 2;
    chair.position.set(cx + Math.sin(turn) * 0.88, top, cz + Math.cos(turn) * 0.88);
    chair.rotation.y = turn;
    g.add(chair);
  }
  // a planter in each outer corner
  for (const x of [x0 + 0.25, x1 - 0.25]) {
    box(0.36, 0.34, 0.36, shade(0xb0603c), g, x, top + 0.17, z1 - 0.25);
    mesh(new THREE.IcosahedronGeometry(0.27, 1), shade(0x4c7a34), g, x, top + 0.52, z1 - 0.25);
  }
}

// One panel, lying flat: frame, dark glass and the fine lines between its cells.
function solarPanel(parent, w, d, x, z) {
  const line = shade(0x8d99a8);
  box(w, 0.05, d, shade(0xc9ced3), parent, x, 0, z);
  box(w - 0.07, 0.02, d - 0.07, mats().glassDark, parent, x, 0.025, z).castShadow = false;
  for (const s of [-1, 1]) box(0.012, 0.01, d - 0.07, line, parent, x + (s * w) / 6, 0.032, z);
  box(w - 0.07, 0.01, 0.012, line, parent, x, 0.032, z);
}

function addSolar(g, plot) {
  const roof = plot.elements.find(({ e }) => e.kind === 'roof').e, { W, D } = plot.design;
  const base = plot.slabTop - plot.lotLevel + roof.pos[1];
  if (roof.roof === 'gable') {
    // on the front slope, just above the covering and the lifting lugs (see roofGableHalf in elements.js)
    const run = D / 2, drop = (roof.ov * roof.rise) / run, len = Math.hypot(run + roof.ov, drop + roof.rise);
    const slope = new THREE.Group();
    slope.position.set(0, base + (roof.rise - drop) / 2 + 0.1, (run + roof.ov) / 2);
    slope.rotation.x = Math.atan2(roof.rise, run);
    const rows = Math.floor((len - 0.6) / 1.5), d = Math.min(1.7, (len - 0.6) / rows - 0.05), cols = Math.floor((W - 0.4) / 1.05);
    const field = new THREE.Group();
    field.position.y = 0.23;
    slope.add(field);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      solarPanel(field, 1, d, (c - (cols - 1) / 2) * 1.05, (r - (rows - 1) / 2) * (d + 0.05) + 0.05);
    }
    g.add(slope);
    return;
  }
  // rows of tilted racks on a flat roof
  const top = base + 0.32, rows = Math.floor((D - 1) / 2.3), cols = Math.floor((W - 1) / 1.8);
  for (let r = 0; r < rows; r++) {
    const z = (r - (rows - 1) / 2) * 2.3, rack = new THREE.Group();
    rack.position.set(0, top + 0.42, z);
    rack.rotation.x = 0.5;
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * 1.8;
      solarPanel(rack, 1.7, 1.2, x, 0);
      for (const s of [-0.6, 0.6]) {
        box(0.05, 0.64, 0.05, shade(0x9aa0a6), g, x + s, top + 0.32, z - 0.45);
        box(0.05, 0.2, 0.05, shade(0x9aa0a6), g, x + s, top + 0.1, z + 0.45);
      }
    }
    g.add(rack);
  }
}

const BUILD = [addGarden, addTerrace, addSolar];

// The first `steps` extras of a finished house as one group of at most three meshes.
export function buildExtras(plot, steps) {
  const g = new THREE.Group(), M = mats();
  for (let i = 0; i < steps; i++) BUILD[i](g, plot);
  bake(tint(g, M.tinted, [M.wood, M.glassDark]));
  for (const o of [...g.children]) if (!o.isMesh) g.remove(o); // the emptied chairs and racks
  g.position.set(plot.def.x, plot.lotLevel, plot.def.z);
  g.rotation.y = plot.yaw;
  // no grass blades through the deck
  if (steps > 1) {
    const { x0, x1, z0, z1 } = terraceArea(plot), T = plot.game.world.terrain;
    const a = plot.toWorld(x0, z0), b = plot.toWorld(x1, z1);
    T.levelRect(Math.min(a.x, b.x), Math.min(a.z, b.z), Math.max(a.x, b.x), Math.max(a.z, b.z), (k) => { T.mat[k] = MAT.GRAVEL; });
  }
  return g;
}

// Where the dust goes up when a step is built: [x, height above the lot, z] in building coordinates.
export function extraSpots(plot, step) {
  const { W, D } = plot.design, X = plot.def.lotW / 2 - 2, Z = plot.def.lotD / 2 - 1.5;
  if (step === 0) return [[-X, 0.5, Z], [X, 0.5, Z], [-X, 0.5, -Z], [X, 0.5, -Z]];
  if (step === 1) {
    const { x0, x1, z0, z1 } = terraceArea(plot);
    return [[(x0 + x1) / 2, 0.6, (z0 + z1) / 2]];
  }
  const y = plot.elements.find(({ e }) => e.kind === 'roof').e.pos[1] + 1.2;
  return [[-W / 4, y, D / 4], [W / 4, y, D / 4]];
}

// Where a step can be recognised, [x, height above the lot, z] in building coordinates. seen: points that
// must not be covered in a picture of it, edge: how far it reaches beyond them.
export function extraView(plot, step) {
  const { W, D } = plot.design;
  if (step === 0) {
    // the front of the garden; what lies behind the house only shows beside it
    const X = plot.def.lotW / 2 - 0.3, Z = plot.def.lotD / 2 - 0.3, [x, z] = gardenTrees(plot)[2], [left, right] = fenceGap(plot);
    return {
      seen: [...[-X, (left - X) / 2, (right + X) / 2, X].map((at) => [at, 1, Z]), [left - 1, 0.6, Z], [right + 1, 0.6, Z], [1 - X, 0.5, Z - 0.5], [X - 1, 0.5, Z - 0.5], [x, 3, z]],
      edge: [[-X, 0, Z], [X, 0, Z]],
    };
  }
  if (step === 1) {
    const { x0, x1, z0, z1 } = terraceArea(plot), x = (x0 + x1) / 2, z = (z0 + z1) / 2, a = 0.3;
    return {
      seen: [[x0 + a, 0.3, z0 + a], [x1 - a, 0.3, z0 + a], [x0 + a, 0.3, z1 - a], [x1 - a, 0.3, z1 - a], [x, 2.65, z]],
      edge: [[x0, 0, z1], [x1, 0, z1], [x - 1.25, 2.1, z], [x + 1.25, 2.1, z]],
    };
  }
  const roof = plot.elements.find(({ e }) => e.kind === 'roof').e, base = plot.slabTop - plot.lotLevel + roof.pos[1], seen = [];
  const half = W / 2 - 0.8;
  if (roof.roof === 'gable') {
    const top = (z) => base + roof.rise * (1 - z / (D / 2)) + 0.6; // just above the panels
    for (const z of [0.5, D / 4, D / 2 - 0.2]) for (const x of [-half, 0, half]) seen.push([x, top(z), z]);
  } else {
    const rows = Math.floor((D - 1) / 2.3);
    for (let r = 0; r < rows; r++) for (const x of [-half, 0, half]) seen.push([x, base + 1.1, (r - (rows - 1) / 2) * 2.3 - 0.45]);
  }
  return { seen, edge: [] };
}
