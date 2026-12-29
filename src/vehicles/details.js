import * as THREE from 'three';
import { box, cyl, keep, outside } from '../world/geo.js';
import { mats } from '../world/materials.js';
import { decalTexture } from '../world/textures.js';

// Keep the rotor separate from the baked cab. An off-axis reflector makes
// the sweep visible even when looking down from the chase camera.
export function beacon(v, cab, x, y, z) {
  const M = mats();
  cyl(0.13, 0.14, 0.05, 12, M.black, cab, x, y - 0.08, z);
  const lens = M.beacon.clone();
  lens.emissiveIntensity = 0;
  const rotor = keep(cyl(0.09, 0.11, 0.17, 12, lens, cab, x, y + 0.02, z));
  const strip = box(0.095, 0.135, 0.04, lens, rotor, 0, 0, 0.1);
  strip.castShadow = rotor.castShadow = false;
  (v.rotors ||= []).push(rotor);
}

export function lights(v) {
  if (!v.lenses) {
    v.lenses = mats().lightLens.clone();
    v.lenses.emissiveIntensity = 0;
  }
  return v.lenses;
}

// The machine's name on its bodywork. White letters tinted by the material, so that a fleet paint
// can change their colour (see paintMachine() in grime.js).
export function lettering(v, text, stock = '#1b1b1b', font) {
  const material = new THREE.MeshStandardMaterial({ map: decalTexture(text, { color: '#ffffff', font }), color: stock, transparent: true, roughness: 0.5 });
  v.lettering = { material, stock };
  return material;
}

export function operatorCab(v, cab, roof, front) {
  const M = mats();
  for (const s of [-1, 1]) {
    const x = s * 0.32;
    outside(box(0.26, 0.17, 0.16, M.black, cab, x, roof, front));
    outside(box(0.21, 0.115, 0.035, lights(v), cab, x, roof, front + 0.09));
    box(0.12, 0.14, 0.56, M.seat, cab, x, 0.64, -0.1);
    cyl(0.023, 0.03, 0.21, 8, M.black, cab, x, 0.8, 0.12);
    cyl(0.045, 0.04, 0.085, 8, M.steel, cab, x, 0.92, 0.12);
  }
  outside(box(0.32, 0.04, 0.04, M.black, cab, 0.59, 1.4, front - 0.1));
  box(0.18, 0.31, 0.06, M.black, cab, 0.73, 1.28, front - 0.1);
  box(0.15, 0.28, 0.02, M.chrome, cab, 0.73, 1.28, front - 0.14);
  box(0.23, 0.05, 0.64, M.steel, cab, 0.57, 0.04, 0);
  cyl(0.026, 0.026, 1.1, 8, M.steel, cab, 0.52, 0.85, -front + 0.06);
}
