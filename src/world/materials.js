// Shared materials (created once, reused by every model).
import * as THREE from 'three';
import * as TX from './textures.js';
import { LOOKS } from './looks.js';

// The procedural surfaces: metres covered by one repeat of the texture, and how it lies on a part
// (see surfaceUV in geo.js).
export const SURFACES = {
  paint: { tile: 3, lay: 'up' },
  steel: { tile: 1.6, lay: 'grain' },
  worn: { tile: 1.6, lay: 'grain' },
  asphalt: { tile: 2.4, lay: 'up' },
  slab: { tile: 3, lay: 'fit' },
  formwork: { tile: 1.6, lay: 'up' },
  wood: { tile: 1.1, lay: 'grain' },
  stucco: { tile: 1.8, lay: 'up' },
  roof: { tile: 2.4, lay: 'up' },
  dirt: { tile: 3, lay: 'up' },
  gravel: { tile: 2.3, lay: 'up' },
};

let M = null;
let detail = true; // false on the low preset: colour maps only
const worn = new Set(); // every material that wears a surface, the machines' copies included

function dress(m) {
  const { kind, bump, rough } = m.userData.surface;
  const s = TX.surfaceMaps(kind, detail);
  m.map = s.map;
  m.normalMap = s.normalMap || null;
  m.roughnessMap = s.roughnessMap || null;
  m.normalScale.set(bump, bump);
  m.roughness = rough / (detail ? TX.ROUGH_MEAN : 1);
}

// Put a surface on a material and keep it in step with the graphics preset. Copies made with
// clone() know their surface but have to be registered here too.
export function wear(m, surface = m.userData.surface) {
  if (!surface) return m;
  m.userData.surface = surface;
  worn.add(m);
  dress(m);
  return m;
}

export function forgetSurface(event) {
  worn.delete(event.target);
}

// A copy of `m` in another colour, for one owner, who also disposes of it. Textures and shader are shared.
export function paintedCopy(m, hex) {
  const copy = wear(m.clone());
  copy.color.setHex(hex);
  copy.addEventListener('dispose', forgetSurface);
  return copy;
}

// Overall roughness and metalness of a material, whether or not a map varies them.
export function setFinish(m, { roughness, metalness }) {
  const s = m.userData.surface;
  if (s) s.rough = roughness;
  m.roughness = s && detail ? roughness / TX.ROUGH_MEAN : roughness;
  m.metalness = metalness;
}

// Preset change: the low preset bypasses the normal and roughness maps altogether.
export function setSurfaceDetail(on) {
  if (on === detail) return;
  detail = on;
  for (const m of worn) {
    dress(m);
    m.needsUpdate = true;
  }
  if (!on) TX.freeDetailMaps();
  while (TX.paintNextSurface());
}

// Run fn with every surface as on the low preset, colour maps only: to compile its shaders ahead of time.
export function withoutSurfaceDetail(fn) {
  const was = detail;
  const wearAll = (on) => {
    detail = on;
    for (const m of worn) dress(m);
  };
  if (was) wearAll(false);
  try {
    fn();
  } finally {
    if (was) wearAll(true);
  }
}

// The surfaces' textures are still blank after this: the boot paints them, see Game.bootGame.
export function initMaterials(withDetail = true) {
  if (M) return M;
  detail = withDetail;
  const std = (o) => new THREE.MeshStandardMaterial(o);
  // colour and roughness are the averages; the surface's maps vary around them
  const surf = (kind, { bump = 1, ...o }) => wear(std(o), { kind, bump, rough: o.roughness, ...SURFACES[kind] });
  const paint = (color, roughness, metalness) => surf('paint', { color, roughness, metalness });
  const tread = TX.treadTexture();
  const hazard = TX.hazardTexture();
  const litWindow = TX.litWindowTexture();
  const { house } = LOOKS[0];
  M = {
    paintYellow: paint(0xf0b21a, 0.42, 0.15),
    paintOrange: paint(0xe8761c, 0.45, 0.15),
    paintWhite: paint(0xeef0f0, 0.4, 0.12),
    paintRed: paint(0xc7302a, 0.42, 0.15),
    paintBlue: paint(0x2f5fa8, 0.42, 0.15),
    paintGrey: paint(0x6d7378, 0.5, 0.25),
    paintGreen: paint(0x3d7a43, 0.45, 0.12),
    steelDark: surf('steel', { color: 0x34363a, roughness: 0.6, metalness: 0.55 }),
    steel: surf('steel', { color: 0xa2a8ae, roughness: 0.45, metalness: 0.7 }),
    steelWorn: surf('worn', { color: 0x746c62, roughness: 0.68, metalness: 0.5, bump: 1.5 }),
    // thin sheet metal, seen from both sides
    sheetDark: surf('steel', { color: 0x34363a, roughness: 0.6, metalness: 0.55, side: THREE.DoubleSide }),
    sheetWorn: surf('worn', { color: 0x746c62, roughness: 0.68, metalness: 0.5, bump: 1.5, side: THREE.DoubleSide }),
    chrome: std({ color: 0xdfe3e6, roughness: 0.15, metalness: 1.0 }),
    rubber: std({ color: 0x1b1b1b, roughness: 0.92, metalness: 0 }),
    tire: std({ color: 0x232323, roughness: 0.9, metalness: 0, map: tread }),
    rim: surf('steel', { color: 0xcdd1d4, roughness: 0.38, metalness: 0.85, bump: 0.6 }),
    rimYellow: paint(0xe2a51a, 0.4, 0.4),
    glass: std({ color: 0x33475a, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.55, envMapIntensity: 2.4 }),
    glassDark: std({ color: 0x1c2833, roughness: 0.05, metalness: 0.1, envMapIntensity: 2.8 }),
    seat: std({ color: 0x242424, roughness: 0.8 }),
    black: std({ color: 0x111111, roughness: 0.7 }),
    lightLens: std({ color: 0xfff6dd, emissive: 0xfff2cc, emissiveIntensity: 0.6, roughness: 0.2 }),
    tailLens: std({ color: 0xaa1010, emissive: 0x660000, emissiveIntensity: 0.6, roughness: 0.25 }),
    beacon: std({ color: 0xff9a00, emissive: 0xff7700, emissiveIntensity: 0.4, roughness: 0.3, transparent: true, opacity: 0.9 }),
    hazard: std({ map: hazard, roughness: 0.5, metalness: 0.1 }),
    // loose material in buckets, truck bodies and bins: the ground's own textures
    dirt: surf('dirt', { color: 0xd8d0c8, roughness: 0.94 }),
    gravel: surf('gravel', { color: 0xffffff, roughness: 0.92 }),
    sand: surf('stucco', { color: 0xd4b780, roughness: 0.96 }),
    concreteWet: surf('stucco', { color: 0x969792, roughness: 0.32, bump: 0.5 }),
    concrete: surf('slab', { color: 0xc2bfb6, roughness: 0.86 }),
    concreteDark: surf('formwork', { color: 0xaeaba2, roughness: 0.88 }),
    asphalt: surf('asphalt', { color: 0xffffff, roughness: 0.9, vertexColors: true }), // shaded along the road, see World.buildRoads
    wood: surf('wood', { color: 0xf9ede1, roughness: 0.82 }),
    woodDark: surf('wood', { color: 0xaf9683, roughness: 0.88 }),
    plywood: surf('wood', { color: 0xffffff, roughness: 0.84, bump: 0.6 }),
    plaster: surf('stucco', { color: house.plaster, roughness: 0.92 }),
    plasterWarm: surf('stucco', { color: house.plasterWarm, roughness: 0.92 }),
    plasterGrey: surf('stucco', { color: house.plasterGrey, roughness: 0.92 }),
    roofRed: surf('roof', { color: house.roofRed, roughness: 0.78 }),
    roofGrey: surf('roof', { color: house.roofGrey, roughness: 0.72 }),
    roofFlat: surf('stucco', { color: house.roofFlat, roughness: 0.9, bump: 1.4 }),
    brick: surf('stucco', { color: 0xb05a38, roughness: 0.86, bump: 1.4 }),
    rock: surf('stucco', { color: 0x98928a, roughness: 0.94, bump: 1.8 }),
    windowGlass: std({ color: 0xffffff, roughness: 0.08, metalness: 0.3, map: TX.windowTexture(), envMapIntensity: 1.5 }),
    // somebody is home: curtains and a lamp behind the glass
    windowLit: std({ color: 0x8a8078, roughness: 0.12, metalness: 0.1, map: litWindow, emissive: 0xffffff, emissiveMap: litWindow, emissiveIntensity: 1.1, envMapIntensity: 0.6 }),
    tinted: std({ color: 0xffffff, roughness: 0.62, vertexColors: true }), // small plain parts, see tint() in geo.js
    frameWhite: std({ color: 0xf4f4f2, roughness: 0.5 }),
    door: surf('wood', { color: 0x835b46, roughness: 0.58, bump: 0.7 }),
    leaf: std({ color: 0x3f6b2c, roughness: 0.9 }),
    leafLight: std({ color: 0x5d8a35, roughness: 0.9 }),
    leafDark: std({ color: 0x2c4d24, roughness: 0.9 }),
    bark: std({ color: 0x5a4330, roughness: 0.95 }),
    fenceFoot: std({ color: 0x4a4d50, roughness: 0.8 }),
    cone: std({ color: 0xf05a14, roughness: 0.5 }),
    white: std({ color: 0xf2f2f2, roughness: 0.6 }),
    rebar: std({ color: 0x6a4a35, roughness: 0.7, metalness: 0.5 }),
    hivis: std({ color: 0xff7a18, roughness: 0.65 }),
    helmet: std({ color: 0xf6c21c, roughness: 0.35, metalness: 0.05 }),
    stringLine: new THREE.MeshBasicMaterial({ color: 0xff4fa0 }), // shared by all pits: a new one would compile again at every handover
    ghost: new THREE.MeshBasicMaterial({ color: 0x40c4ff, transparent: true, opacity: 0.28, depthWrite: false }),
    ghostGold: new THREE.MeshBasicMaterial({ color: 0xffc329, transparent: true, opacity: 0.55, depthWrite: false }),
    ghostOk: new THREE.MeshBasicMaterial({ color: 0x40ff7a, transparent: true, opacity: 0.38, depthWrite: false }),
    lime: new THREE.MeshBasicMaterial({ color: 0xf4f1e6, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
  };
  M.textures = { tread, hazard };
  return M;
}

// Walls and roofs in the colours of the valley's look: the built houses, the neighbours' and the
// drawings in the menus all read them from these materials.
export function setHouseColors(house) {
  for (const name in house) mats()[name].color.setHex(house[name]);
}

export function mats() {
  return M || initMaterials();
}
