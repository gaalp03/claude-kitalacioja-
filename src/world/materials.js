// Shared materials (created once, reused by every model).
import * as THREE from 'three';
import * as TX from './textures.js';

let M = null;

export function initMaterials() {
  if (M) return M;
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const tread = TX.treadTexture();
  const hazard = TX.hazardTexture();
  M = {
    paintYellow: std({ color: 0xf0b21a, roughness: 0.42, metalness: 0.15 }),
    paintOrange: std({ color: 0xe8761c, roughness: 0.45, metalness: 0.15 }),
    paintWhite: std({ color: 0xeef0f0, roughness: 0.4, metalness: 0.12 }),
    paintRed: std({ color: 0xc7302a, roughness: 0.42, metalness: 0.15 }),
    paintBlue: std({ color: 0x2f5fa8, roughness: 0.42, metalness: 0.15 }),
    paintGrey: std({ color: 0x6d7378, roughness: 0.5, metalness: 0.25 }),
    paintGreen: std({ color: 0x3d7a43, roughness: 0.45, metalness: 0.12 }),
    steelDark: std({ color: 0x2b2d30, roughness: 0.62, metalness: 0.55 }),
    steel: std({ color: 0x8a9096, roughness: 0.45, metalness: 0.7 }),
    steelWorn: std({ color: 0x5c564e, roughness: 0.75, metalness: 0.5 }),
    chrome: std({ color: 0xdfe3e6, roughness: 0.15, metalness: 1.0 }),
    rubber: std({ color: 0x1b1b1b, roughness: 0.92, metalness: 0 }),
    tire: std({ color: 0x232323, roughness: 0.9, metalness: 0, map: tread }),
    rim: std({ color: 0xb8bcbf, roughness: 0.35, metalness: 0.85 }),
    rimYellow: std({ color: 0xe2a51a, roughness: 0.4, metalness: 0.4 }),
    glass: std({ color: 0x33475a, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.55, envMapIntensity: 2.4 }),
    glassDark: std({ color: 0x1c2833, roughness: 0.05, metalness: 0.1, envMapIntensity: 2.8 }),
    seat: std({ color: 0x242424, roughness: 0.8 }),
    black: std({ color: 0x111111, roughness: 0.7 }),
    lightLens: std({ color: 0xfff6dd, emissive: 0xfff2cc, emissiveIntensity: 0.6, roughness: 0.2 }),
    tailLens: std({ color: 0xaa1010, emissive: 0x660000, emissiveIntensity: 0.6, roughness: 0.25 }),
    beacon: std({ color: 0xff9a00, emissive: 0xff7700, emissiveIntensity: 0.4, roughness: 0.3, transparent: true, opacity: 0.9 }),
    hazard: std({ map: hazard, roughness: 0.5, metalness: 0.1 }),
    dirt: std({ color: 0x6b4a2f, roughness: 1 }),
    dirtLight: std({ color: 0x8a6544, roughness: 1 }),
    gravel: std({ color: 0x8c8a84, roughness: 1 }),
    sand: std({ color: 0xc9ac76, roughness: 1 }),
    concreteWet: std({ color: 0x8e8f8c, roughness: 0.35, metalness: 0 }),
    concrete: std({ color: 0xb9b6ae, roughness: 0.88, map: TX.concreteTexture(256, 176) }),
    concreteDark: std({ color: 0x9a978f, roughness: 0.9, map: TX.concreteTexture(256, 150) }),
    asphalt: std({ color: 0xffffff, roughness: 0.93, map: TX.asphaltTexture(256) }),
    wood: std({ color: 0xffffff, roughness: 0.85, map: TX.woodTexture(256) }),
    woodDark: std({ color: 0x8f6b45, roughness: 0.9 }),
    plywood: std({ color: 0xd2b98a, roughness: 0.85 }),
    plaster: std({ color: 0xffffff, roughness: 0.92, map: TX.plasterTexture(256, [236, 228, 212]) }),
    plasterWarm: std({ color: 0xffffff, roughness: 0.92, map: TX.plasterTexture(256, [228, 196, 160]) }),
    plasterGrey: std({ color: 0xffffff, roughness: 0.92, map: TX.plasterTexture(256, [196, 200, 204]) }),
    roofRed: std({ color: 0xffffff, roughness: 0.8, map: TX.roofTileTexture(256, [156, 64, 44]) }),
    roofGrey: std({ color: 0xffffff, roughness: 0.75, map: TX.roofTileTexture(256, [84, 88, 96]) }),
    roofFlat: std({ color: 0x5b5e63, roughness: 0.9 }),
    windowGlass: std({ color: 0xffffff, roughness: 0.08, metalness: 0.3, map: TX.windowTexture(), envMapIntensity: 1.5 }),
    frameWhite: std({ color: 0xf4f4f2, roughness: 0.5 }),
    frameDark: std({ color: 0x2f3236, roughness: 0.55, metalness: 0.3 }),
    door: std({ color: 0x6b3f22, roughness: 0.6 }),
    leaf: std({ color: 0x3f6b2c, roughness: 0.9 }),
    leafLight: std({ color: 0x5d8a35, roughness: 0.9 }),
    leafDark: std({ color: 0x2c4d24, roughness: 0.9 }),
    bark: std({ color: 0x5a4330, roughness: 0.95 }),
    fence: std({ color: 0xa6adb3, roughness: 0.5, metalness: 0.7, transparent: true, opacity: 0.75 }),
    fenceFoot: std({ color: 0x4a4d50, roughness: 0.8 }),
    cone: std({ color: 0xf05a14, roughness: 0.5 }),
    white: std({ color: 0xf2f2f2, roughness: 0.6 }),
    rebar: std({ color: 0x6a4a35, roughness: 0.7, metalness: 0.5 }),
    hivis: std({ color: 0xff7a18, roughness: 0.65 }),
    hivisYellow: std({ color: 0xd8f028, roughness: 0.6 }),
    reflect: std({ color: 0xdadada, roughness: 0.3, metalness: 0.6 }),
    jeans: std({ color: 0x2c3f5c, roughness: 0.85 }),
    skin: std({ color: 0xc89878, roughness: 0.7 }),
    boot: std({ color: 0x3a2a1c, roughness: 0.8 }),
    helmet: std({ color: 0xf6c21c, roughness: 0.35, metalness: 0.05 }),
    ghost: new THREE.MeshBasicMaterial({ color: 0x40c4ff, transparent: true, opacity: 0.28, depthWrite: false }),
    ghostGold: new THREE.MeshBasicMaterial({ color: 0xffc329, transparent: true, opacity: 0.55, depthWrite: false }),
    ghostOk: new THREE.MeshBasicMaterial({ color: 0x40ff7a, transparent: true, opacity: 0.38, depthWrite: false }),
    marker: new THREE.MeshBasicMaterial({ color: 0xffc400, transparent: true, opacity: 0.85, depthWrite: false }),
    lime: new THREE.MeshBasicMaterial({ color: 0xf4f1e6, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
  };
  M.textures = { tread, hazard };
  return M;
}

export function mats() {
  return M || initMaterials();
}
