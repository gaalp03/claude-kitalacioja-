// Building designs: footprint, pit, concrete and the prefab elements the crane sets.
import { tk } from '../core/i18n.js';
// All element positions are in building coordinates: origin at the slab top centre,
// +Z = front of the building (faces the road), +X = left when looking at the front from outside... (x across).

export const WALL_H = 2.7;
export const WALL_T = 0.24;
export const FLOOR_T = 0.22;

// openings: [along (centre, from the left end), width, height, bottom, type]
function wallsRect(W, D, opts) {
  const t = WALL_T, H = WALL_H;
  const els = [];
  const y = opts.y || 0;
  const tag = opts.tag || 'wall';
  const frontSplit = opts.frontSplit || 2, backSplit = opts.backSplit || 2;
  const make = (side, n, len, x0, z, yaw, openingsFor) => {
    const seg = len / n;
    for (let i = 0; i < n; i++) {
      const cx = x0 + (i + 0.5) * seg;
      els.push({ kind: tag, side, len: seg, h: H, t, openings: openingsFor(i, seg), pos: [cx, y, z], yaw, weight: +(seg * 0.9).toFixed(1) });
    }
  };
  // front (+Z) and back (-Z) walls run along X over the full width
  make('front', frontSplit, W, -W / 2, D / 2 - t / 2, 0, opts.front);
  make('back', backSplit, W, -W / 2, -D / 2 + t / 2, Math.PI, opts.back);
  // side walls fit between them
  const sl = D - 2 * t;
  for (const s of [-1, 1]) {
    els.push({ kind: tag, side: s < 0 ? 'right' : 'left', len: sl, h: H, t, openings: opts.side(s), pos: [s * (W / 2 - t / 2), y, 0], yaw: s * Math.PI / 2, weight: +(sl * 0.9).toFixed(1) });
  }
  // positions along x for back walls are mirrored because the panel faces outward (yaw PI)
  for (const e of els) if (e.side === 'back') e.pos[0] = -e.pos[0];
  return els;
}

const win = (c, w = 1.4, h = 1.3, b = 0.9) => [c, w, h, b, 'window'];
// `paint`: a material instead of the plain grey
const gate = (c, w, h, paint) => [c, w, h, 0, 'garage', paint];
const door = (c, w = 1.0, h = 2.15) => [c, w, h, 0, 'door'];
const garageDoor = (c, w = 3.0, h = 2.3) => [c, w, h, 0, 'garage'];

function gableRoof(W, D, H, rise, ov, style) {
  // two halves split along the ridge (ridge runs along X)
  return [
    { kind: 'roof', side: 'front', roof: 'gable', W, D, rise, ov, pos: [0, H, D / 4], yaw: 0, weight: +(W * 0.5).toFixed(1), style },
    { kind: 'roof', side: 'back', roof: 'gable', W, D, rise, ov, pos: [0, H, -D / 4], yaw: Math.PI, weight: +(W * 0.5).toFixed(1), style },
  ];
}

function flatRoof(W, D, H, n, style) {
  const els = [];
  const seg = W / n;
  for (let i = 0; i < n; i++) {
    els.push({ kind: 'roof', roof: 'flat', side: 'flat' + i, len: seg, W: seg, D: D + 0.4, pos: [-W / 2 + (i + 0.5) * seg, H, 0], yaw: 0, weight: +(seg * 1.6).toFixed(1), style, last: i === n - 1, first: i === 0 });
  }
  return els;
}

function floorSlabs(W, D, H, n) {
  const els = [];
  const seg = W / n;
  for (let i = 0; i < n; i++) {
    els.push({ kind: 'floor', roof: 'flat', side: 'floor' + i, len: seg, W: seg, D, pos: [-W / 2 + (i + 0.5) * seg, H, 0], yaw: 0, weight: +(seg * 1.8).toFixed(1), style: 'floor' });
  }
  return els;
}

// The crane phases of a building with a flat roof on its second storey.
function twoStoreys(d, ground, upper, slabs) {
  const { W, D } = d;
  return [
    { id: 'walls', title: tk('Set the ground-floor walls'), elements: ground },
    { id: 'floor', title: tk('Set the floor slabs'), elements: floorSlabs(W, D, WALL_H, slabs) },
    { id: 'walls2', title: tk('Set the upper walls'), elements: upper },
    { id: 'roof', title: tk('Set the roof slabs'), elements: flatRoof(W, D, 2 * WALL_H + FLOOR_T, slabs, 'flat') },
  ];
}

export const DESIGNS = {
  bungalow: {
    title: 'Bungalow',
    // the first house is the training: a small, shallow pit (three buckets, the crew levels the
    // rest), one trip with the spoil, one drum of concrete and four wall panels. The same three
    // buckets meet both targets, so nobody is sent back for a second trip in the first two minutes
    W: 6.5, D: 5.5, pitDepth: 0.25, digTarget: 0.33, concrete: 6, spoilFactor: 0.34, wallMat: 'plaster', roofMat: 'roofRed', pay: 9000,
    phases() {
      const W = this.W, D = this.D;
      const walls = wallsRect(W, D, {
        frontSplit: 1,
        backSplit: 1,
        front: () => [door(W * 0.3), win(W * 0.72, 1.3)],
        back: () => [win(W * 0.5)],
        side: () => [win(2.5, 1.3)],
      });
      return [
        { id: 'walls', title: tk('Set the wall panels'), elements: walls },
        { id: 'roof', title: tk('Set the roof'), elements: gableRoof(W, D, WALL_H, 1.7, 0.45, 'roofRed') },
      ];
    },
  },
  garage: {
    title: 'Garage',
    W: 10, D: 8, pitDepth: 0.25, digTarget: 0.68, concrete: 8, spoilFactor: 0.4, wallMat: 'plasterGrey', roofMat: 'roofFlat', pay: 10500,
    phases() {
      const W = this.W, D = this.D;
      const walls = wallsRect(W, D, {
        front: (i, l) => (i === 0 ? [garageDoor(l * 0.5)] : [garageDoor(l * 0.5)]),
        back: (i, l) => [win(l * 0.5, 1.2, 0.8, 1.4)],
        side: (s) => (s < 0 ? [door(2.0), win(5.0, 1.2, 0.8, 1.4)] : [win(3.8, 1.2, 0.8, 1.4)]),
      });
      return [
        { id: 'walls', title: tk('Set the wall panels'), elements: walls },
        { id: 'roof', title: tk('Set the roof slabs'), elements: flatRoof(W, D, WALL_H, 2, 'flat') },
      ];
    },
  },
  house2: {
    title: 'Two-storey house',
    W: 9, D: 8, pitDepth: 0.35, digTarget: 0.85, concrete: 11, spoilFactor: 0.45, wallMat: 'plasterWarm', roofMat: 'roofGrey', pay: 15000,
    phases() {
      const W = this.W, D = this.D;
      const g = wallsRect(W, D, {
        frontSplit: 1, backSplit: 1,
        front: (i, l) => [win(l * 0.2), door(l * 0.5), win(l * 0.8)],
        back: (i, l) => [win(l * 0.3, 1.8), win(l * 0.72)],
        side: () => [win(3.75, 1.2)],
      });
      const up = wallsRect(W, D, {
        frontSplit: 1, backSplit: 1, y: WALL_H + FLOOR_T, tag: 'wall2',
        front: (i, l) => [win(l * 0.2), win(l * 0.5, 1.0), win(l * 0.8)],
        back: (i, l) => [win(l * 0.3), win(l * 0.72)],
        side: () => [win(3.75, 1.0)],
      });
      return [
        { id: 'walls', title: tk('Set the ground-floor walls'), elements: g },
        { id: 'floor', title: tk('Set the floor slabs'), elements: floorSlabs(W, D, WALL_H, 2) },
        { id: 'walls2', title: tk('Set the upper walls'), elements: up },
        { id: 'roof', title: tk('Set the roof'), elements: gableRoof(W, D, 2 * WALL_H + FLOOR_T, 2.3, 0.45, 'roofGrey') },
      ];
    },
  },
  cottage: {
    title: 'Cottage',
    W: 8, D: 7, pitDepth: 0.4, digTarget: 0.85, concrete: 10, wallMat: 'plasterWarm', roofMat: 'roofRed', pay: 9500,
    phases() {
      const W = this.W, D = this.D;
      const walls = wallsRect(W, D, {
        front: (i, l) => (i === 1 ? [door(l * 0.4)] : [win(l * 0.5, 1.6)]),
        back: (i, l) => [win(l * 0.5)],
        side: () => [win(3.25, 1.2)],
      });
      return [
        { id: 'walls', title: tk('Set the wall panels'), elements: walls },
        { id: 'roof', title: tk('Set the roof'), elements: gableRoof(W, D, WALL_H, 2.4, 0.4, 'roofRed') },
      ];
    },
  },
  workshop: {
    title: 'Workshop',
    W: 13, D: 9, pitDepth: 0.4, concrete: 16, spoilFactor: 0.45, wallMat: 'plasterGrey', roofMat: 'roofFlat', pay: 16000,
    phases() {
      const W = this.W, D = this.D;
      const walls = wallsRect(W, D, {
        front: (i, l) => (i === 0 ? [garageDoor(l * 0.5, 3.6, 2.4)] : [door(l * 0.25), win(l * 0.65, 2.4)]),
        back: (i, l) => [win(l * 0.3, 2.0, 0.8, 1.5), win(l * 0.72, 2.0, 0.8, 1.5)],
        side: () => [win(2.5, 1.6, 0.8, 1.5), win(6.0, 1.6, 0.8, 1.5)],
      });
      return [
        { id: 'walls', title: tk('Set the wall panels'), elements: walls },
        { id: 'roof', title: tk('Set the roof slabs'), elements: flatRoof(W, D, WALL_H, 3, 'flat') },
      ];
    },
  },
  villa: {
    title: 'Villa',
    W: 11, D: 9, pitDepth: 0.4, concrete: 18, wallMat: 'plaster', roofMat: 'roofGrey', pay: 22000,
    phases() {
      const W = this.W, D = this.D;
      const g = wallsRect(W, D, {
        front: (i, l) => (i === 0 ? [win(l * 0.35, 1.8), door(l * 0.8)] : [win(l * 0.5, 2.4)]),
        back: (i, l) => [win(l * 0.5, 2.0)],
        side: () => [win(2.4, 1.2), win(6.0, 1.2)],
      });
      const up = wallsRect(W, D, {
        y: WALL_H + FLOOR_T, tag: 'wall2',
        front: (i, l) => [win(l * 0.3, 1.2), win(l * 0.72, 1.2)],
        back: (i, l) => [win(l * 0.5, 1.6)],
        side: () => [win(4.25, 1.4)],
      });
      return [
        { id: 'walls', title: tk('Set the ground-floor walls'), elements: g },
        { id: 'floor', title: tk('Set the floor slabs'), elements: floorSlabs(W, D, WALL_H, 2) },
        { id: 'walls2', title: tk('Set the upper walls'), elements: up },
        { id: 'roof', title: tk('Set the roof'), elements: gableRoof(W, D, 2 * WALL_H + FLOOR_T, 2.6, 0.5, 'roofGrey') },
      ];
    },
  },
  // Third street. Both stand on the workshop's footprint, so its pit, heaps and stands fit them too, and
  // both have two storeys: the crane's boom tip clears no third one.
  school: {
    title: 'Village School',
    W: 13, D: 9, pitDepth: 0.4, concrete: 16, spoilFactor: 0.45, wallMat: 'plasterWarm', roofMat: 'roofFlat', pay: 26000,
    phases() {
      const row = (l, w = 1.0, n = 3) => Array.from({ length: n }, (_, i) => win((l * (i + 0.5)) / n, w));
      const sides = { back: (i, l) => row(l, 1.3), side: () => row(this.D - 2 * WALL_T, 1.4) };
      const ground = wallsRect(this.W, this.D, {
        ...sides, frontSplit: 3,
        front: (i, l) => (i === 1 ? [win(0.5, 0.6), door(l / 2, 2.2, 2.3), win(l - 0.5, 0.6)] : row(l)),
      });
      const upper = wallsRect(this.W, this.D, {
        ...sides, frontSplit: 3, y: WALL_H + FLOOR_T, tag: 'wall2',
        front: (i, l) => (i === 1 ? [win(0.7, 0.8), win(l - 0.7, 0.8)] : row(l)),
      });
      upper[1].clock = { y: 1.55, r: 0.55 }; // in the middle of the front, over the entrance
      return twoStoreys(this, ground, upper, 3);
    },
  },
  fireStation: {
    title: 'Fire Station',
    W: 13, D: 9, pitDepth: 0.4, concrete: 16, spoilFactor: 0.45, wallMat: 'plaster', roofMat: 'roofFlat', pay: 30000,
    phases() {
      const ground = wallsRect(this.W, this.D, {
        frontSplit: 3,
        front: (i, l) => [gate(l / 2, 3.3, 2.4, 'paintRed')],
        back: (i, l) => [win(l * 0.3, 1.8, 0.8, 1.4), win(l * 0.72, 1.8, 0.8, 1.4)],
        side: (s) => (s < 0 ? [door(2.6), win(6.0, 1.6, 0.8, 1.4)] : [win(2.5, 1.6, 0.8, 1.4), win(6.0, 1.6, 0.8, 1.4)]),
      });
      const upper = wallsRect(this.W, this.D, {
        frontSplit: 3, y: WALL_H + FLOOR_T, tag: 'wall2',
        front: (i, l) => [win(l * 0.27, 1.2), win(l * 0.73, 1.2)],
        back: (i, l) => [win(l * 0.3, 1.4), win(l * 0.72, 1.4)],
        side: () => [win(2.5, 1.4), win(6.0, 1.4)],
      });
      for (const e of upper) e.band = 'paintRed'; // a red stripe around the house
      return twoStoreys(this, ground, upper, 3);
    },
  },
};
