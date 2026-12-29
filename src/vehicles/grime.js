// Worn-machine look: every machine gets its own copies of the shared materials with a
// clear-coated paint, plus mud that climbs up from the ground (a per-vertex amount baked from
// the height of each vertex when the machine is built) broken up by noise, and a film of dust
// on the upward faces.
import * as THREE from 'three';
import { mats, wear, setFinish } from '../world/materials.js';

const variants = new Map(); // shared material -> copies by machine mud uniform
const processed = new WeakSet();
let noiseTex = null;

function strengthFor(m, M) {
  if (m === M.tire || m === M.rubber) return 0.6;
  if (m === M.chrome || m === M.rim) return 0.75;
  if (m === M.seat || m === M.black) return 0.4;
  return 1;
}

function eligible(m) {
  return m && m.isMeshStandardMaterial && !m.transparent && !(m.emissive && m.emissive.getHex() !== 0);
}

function patch(mat, k, mud) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.tGrimeNoise = { value: noiseTex };
    sh.uniforms.uMud = mud;
    sh.uniforms.uGrimeK = { value: k };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGrime;\nvarying float vGrime;\nvarying vec3 vGPos;\nvarying vec3 vGNor;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGrime = aGrime;\nvGPos = position;\nvGNor = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform sampler2D tGrimeNoise; uniform float uGrimeK, uMud;
varying float vGrime; varying vec3 vGPos; varying vec3 vGNor;
float gMudAmt; float gDust;
vec4 gTri(vec3 p, vec3 n) {
  vec3 w = pow(abs(n), vec3(4.0));
  w /= (w.x + w.y + w.z + 1e-4);
  return texture2D(tGrimeNoise, p.yz) * w.x + texture2D(tGrimeNoise, p.xz) * w.y + texture2D(tGrimeNoise, p.xy) * w.z;
}`,
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
{
  vec3 gn = normalize(vGNor);
  vec4 nA = gTri(vGPos * 0.16, gn);
  vec4 nB = gTri(vGPos * 0.71 + 0.37, gn);
  float g = vGrime * 1.4 - 0.32 + (nA.g - 0.5) * 0.9 + (nB.b - 0.5) * 0.5;
  gMudAmt = smoothstep(0.3, 0.62, g + uMud * vGrime * 0.32) * uGrimeK * mix(0.22, 1.0, uMud);
  vec3 mudCol = mix(vec3(0.2, 0.15, 0.1), vec3(0.43, 0.35, 0.26), nB.r);
  diffuseColor.rgb = mix(diffuseColor.rgb, mudCol, gMudAmt * 0.9);
  // dust settles on anything facing up, and a faint film all over
  gDust = (smoothstep(0.45, 0.95, gn.y) * 0.22 + 0.06) * smoothstep(0.3, 0.75, nB.g) * uGrimeK;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.56, 0.5, 0.42), gDust);
}`,
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.97, max(gMudAmt, gDust * 1.5));')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1.0 - gMudAmt;')
      // caked mud buries the brushing and scratches under it
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n#ifdef USE_NORMALMAP\nnormal = normalize(mix(normal, nonPerturbedNormal, gMudAmt * 0.9));\n#endif')
      // the lacquer follows the sheet metal under it, only smoother
      .replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\n#if defined(USE_CLEARCOAT) && defined(USE_NORMALMAP)\nclearcoatNormal = normalize(mix(clearcoatNormal, normal, 0.6));\n#endif')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= 1.0 - max(gMudAmt, gDust * 2.5);\n#endif');
  };
  mat.customProgramCacheKey = () => 'grime' + (mat.isMeshPhysicalMaterial ? 'P' : 'S');
}

const clean = { value: 0 };
export function machineMaterial(src, mud = clean) {
  if (!eligible(src)) return src;
  if (!variants.has(src)) variants.set(src, new Map());
  const copies = variants.get(src);
  let v = copies.get(mud);
  if (v) return v;
  const M = mats();
  const isPaint = /^paint|^rimYellow$/.test(Object.keys(M).find((k) => M[k] === src) || '');
  if (isPaint) {
    v = new THREE.MeshPhysicalMaterial({
      color: src.color.clone(),
      roughness: src.roughness,
      metalness: src.metalness,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
    });
    // its own copy of the surface settings: a fleet colour can bring another finish
    wear(v, { ...src.userData.surface });
  } else {
    v = wear(src.clone());
  }
  patch(v, strengthFor(src, M), mud);
  copies.set(mud, v);
  return v;
}

// Fleet paint on one machine: recolours its own copies of the materials in v.livery, so finds, props
// and the supplier's truck keep the shared colours. paint = { color, metal } or null for the stock look.
const METALLIC = { metalness: 0.8, roughness: 0.28 };
const _c = new THREE.Color();
export function paintMachine(v, paint = null) {
  for (const src of v.livery || []) {
    const m = variants.get(src)?.get(v.mud);
    if (!m) continue;
    if (paint) m.color.setHex(paint.color);
    else m.color.copy(src.color);
    setFinish(m, paint?.metal ? METALLIC : { metalness: src.metalness, roughness: src.userData.surface.rough });
  }
  // the lettering stays readable: dark on light paints, light on dark ones
  if (!v.lettering) return;
  const { material, stock } = v.lettering;
  if (!paint) material.color.set(stock);
  else {
    const { r, g, b } = _c.setHex(paint.color);
    material.color.set(0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? '#1b1b1b' : '#f4f2ea');
  }
}

function smooth(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function applyGrime(root, tex, mud, { lo = 0.25, hi = 1.9 } = {}) {
  noiseTex = noiseTex || tex;
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const m = new THREE.Matrix4(), v = new THREE.Vector3();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const list = Array.isArray(o.material) ? o.material : [o.material];
    if (!list.some(eligible)) return;
    o.material = Array.isArray(o.material) ? o.material.map(mat => machineMaterial(mat, mud)) : machineMaterial(o.material, mud);
    if (processed.has(o.geometry)) o.geometry = o.geometry.clone();
    const g = o.geometry;
    processed.add(g);
    const p = g.attributes.position;
    const arr = new Float32Array(p.count);
    m.multiplyMatrices(inv, o.matrixWorld);
    let bucket = false;
    for (let node = o.parent; node; node = node.parent) {
      if (node.userData.mudContact) bucket = true;
    }
    for (let i = 0; i < p.count; i++) {
      if (o.isInstancedMesh) {
        arr[i] = 1;
        continue;
      }
      v.fromBufferAttribute(p, i).applyMatrix4(m);
      arr[i] = bucket ? 0.55 + 0.35 * smooth(0, 1.3, p.getZ(i)) : 0.1 + 0.9 * (1 - smooth(lo, hi, v.y));
    }
    g.setAttribute('aGrime', new THREE.BufferAttribute(arr, 1));
  });
}

// In the cab the windows must be see-through (they are dark tinted boxes seen from outside).
export function setCabGlass(on) {
  const M = mats();
  for (const src of [M.glassDark, M.glass]) {
    for (const m of [src, ...variants.get(src)?.values() || []]) {
      if (!m.userData.cabBase) m.userData.cabBase = { transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite };
      const b = m.userData.cabBase;
      m.transparent = on ? true : b.transparent;
      m.opacity = on ? 0.14 : b.opacity;
      m.depthWrite = on ? false : b.depthWrite;
      m.needsUpdate = true;
    }
  }
}
