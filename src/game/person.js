// A construction worker: shaped torso and limbs with knees and elbows, a face, gloves, boots,
// a hi-vis vest with reflective bands and a hard hat with a brim. Each moving part is one mesh
// with vertex colours (one shared material), so a person costs about a dozen draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mats } from '../world/materials.js';

const SKINS = [0xe2b896, 0xc68f66, 0x8f5d3e, 0xf0caa9, 0xa86f4c];
const HAIRS = [0x5a3d26, 0x3b2a1c, 0x8a6a42, 0x2a2420, 0x9a9590, 0x6b4a2e];
let bodyMat = null;
const hatMats = new Map();

function material() {
  if (!bodyMat) bodyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0 });
  return bodyMat;
}
function hatMaterial(hex) {
  if (!hatMats.has(hex)) hatMats.set(hex, new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }));
  return hatMats.get(hex);
}

const _c = new THREE.Color();
// give a geometry one colour, or a colour per vertex from fn(x, y, z)
function paint(geo, hexOrFn, perFace = false) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    let hex = hexOrFn;
    if (typeof hexOrFn === 'function') {
      if (perFace) {
        // one colour per triangle (its centre decides): crisp stripes instead of smeared ones
        const f = i - (i % 3);
        hex = hexOrFn((p.getX(f) + p.getX(f + 1) + p.getX(f + 2)) / 3, (p.getY(f) + p.getY(f + 1) + p.getY(f + 2)) / 3, (p.getZ(f) + p.getZ(f + 1) + p.getZ(f + 2)) / 3);
      } else hex = hexOrFn(p.getX(i), p.getY(i), p.getZ(i));
    }
    _c.setHex(hex);
    col[i * 3] = _c.r;
    col[i * 3 + 1] = _c.g;
    col[i * 3 + 2] = _c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
  return g;
}
function at(geo, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0) {
  if (rx) geo.rotateX(rx);
  geo.scale(sx, sy, sz);
  geo.translate(x, y, z);
  return geo;
}
// a tapered limb segment hanging down from the joint: radius r0 at the top, r1 at the bottom
function limb(len, r0, r1, seg = 8) {
  const pts = [];
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const r = r0 + (r1 - r0) * t;
    // rounded ends
    const cap = Math.sin(Math.min(1, Math.min(t, 1 - t) * 6) * Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.001, r * (0.55 + 0.45 * cap)), -t * len));
  }
  pts.unshift(new THREE.Vector2(0.001, 0.01));
  pts.push(new THREE.Vector2(0.001, -len - 0.01));
  // lathe profiles run bottom to top for outward-facing normals
  pts.reverse();
  return new THREE.LatheGeometry(pts, seg);
}
function mergeInto(parent, geos, mat, name) {
  const m = new THREE.Mesh(mergeGeometries(geos, false), mat);
  m.name = name;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function hexOf(m, fallback) {
  return m && m.color ? m.color.getHex(THREE.SRGBColorSpace) : fallback;
}

// opts.casual: everyday clothes, bare hands and a full head of hair instead of the site gear
export function buildPerson(g, opts = {}) {
  const M = mats();
  const mat = material();
  const skin = opts.skin ?? SKINS[Math.floor(Math.random() * SKINS.length)];
  const shirt = opts.shirtColor ?? 0x34506f;
  const trousers = opts.trousersColor ?? 0x4b5262;
  const vest = opts.vestColor ?? hexOf(opts.vest, hexOf(M.hivis, 0xff7a18));
  const band = 0xd9dde0;
  const casual = !!opts.casual;
  const glove = casual ? skin : 0x2e3238, boot = 0x4b3424, sole = 0x161616;
  const hatHex = opts.hatColor ?? hexOf(opts.hat, hexOf(M.helmet, 0xf6c21c));

  const body = new THREE.Group();
  g.add(body);

  // ---------- torso, hips, vest, neck ----------
  const torsoPts = [[0.001, 0.86], [0.155, 0.87], [0.175, 0.93], [0.17, 1.0], [0.152, 1.08], [0.16, 1.18], [0.185, 1.3], [0.205, 1.39], [0.19, 1.45], [0.125, 1.5], [0.05, 1.52], [0.001, 1.525]];
  const torso = new THREE.LatheGeometry(torsoPts.map(([r, y]) => new THREE.Vector2(r, y)), 14);
  torso.scale(1, 1, 0.62);
  const vestPts = [[0.17, 1.0], [0.162, 1.08], [0.17, 1.12], [0.172, 1.128], [0.174, 1.16], [0.176, 1.168], [0.19, 1.27], [0.198, 1.31], [0.2, 1.318], [0.2, 1.35], [0.199, 1.358], [0.19, 1.43], [0.14, 1.475]];
  const vestG = new THREE.LatheGeometry(vestPts.map(([r, y]) => new THREE.Vector2(r, y)), 14);
  vestG.scale(1.035, 1, 0.66);
  const neck = at(new THREE.CylinderGeometry(0.052, 0.058, 0.12, 10), 0, 1.53, 0);
  mergeInto(body, [
    paint(torso, (x, y) => (y < 0.97 ? trousers : shirt), true),
    ...(casual ? [] : [paint(vestG, (x, y) => ((y > 1.125 && y < 1.17) || (y > 1.315 && y < 1.36) ? band : vest), true)]),
    paint(neck, skin),
    // belt
    paint(at(new THREE.CylinderGeometry(0.168, 0.168, 0.035, 14), 0, 0.965, 0, 1, 1, 0.64), 0x1d1f22),
  ], mat, 'torso');

  // ---------- head ----------
  const head = new THREE.Group();
  head.position.set(0, 1.66, 0);
  body.add(head);
  const skull = at(new THREE.SphereGeometry(0.112, 16, 12), 0, 0, 0.005, 1, 1.13, 1.05);
  const jaw = at(new THREE.SphereGeometry(0.085, 12, 8), 0, -0.06, 0.03, 1, 0.8, 1);
  const nose = at(new THREE.ConeGeometry(0.018, 0.045, 6), 0, -0.01, 0.12, 1, 1, 1, Math.PI / 2);
  const ears = [-1, 1].map((s) => at(new THREE.SphereGeometry(0.026, 8, 6), s * 0.11, 0, 0.0, 0.45, 1, 0.8));
  const eyes = [-1, 1].map((s) => at(new THREE.SphereGeometry(0.0135, 8, 6), s * 0.04, 0.018, 0.103));
  const brows = [-1, 1].map((s) => at(new THREE.BoxGeometry(0.04, 0.008, 0.01), s * 0.041, 0.045, 0.104));
  const hair = casual
    ? at(new THREE.SphereGeometry(0.122, 14, 9, 0, Math.PI * 2, 0, Math.PI * 0.52), 0, 0, 0, 1, 1.12, 1.06, -0.42)
    : at(new THREE.SphereGeometry(0.116, 14, 8, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.4), 0, 0.005, -0.004, 1, 1.12, 1.06);
  mergeInto(head, [
    paint(skull, skin), paint(jaw, skin), paint(nose, skin), ...ears.map((e) => paint(e, skin)),
    ...eyes.map((e) => paint(e, 0x1a1410)), ...brows.map((b) => paint(b, 0x3a2a1c)), paint(hair, opts.hair ?? HAIRS[Math.floor(Math.random() * HAIRS.length)]),
  ], mat, 'head');
  // hard hat
  if (!casual) {
    const dome = at(new THREE.SphereGeometry(0.135, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.045, 0.0, 1, 0.9, 1.12);
    const brim = at(new THREE.CylinderGeometry(0.15, 0.155, 0.012, 20), 0, 0.048, 0.025, 1, 1, 1.22);
    const peak = at(new THREE.BoxGeometry(0.11, 0.012, 0.08), 0, 0.05, 0.17);
    const ridge = at(new THREE.BoxGeometry(0.03, 0.02, 0.27), 0, 0.165, 0.0);
    const hat = new THREE.Mesh(mergeGeometries([dome, brim, peak, ridge].map((x) => (x.index ? x.toNonIndexed() : x)).map((x) => { for (const k of Object.keys(x.attributes)) if (k !== 'position' && k !== 'normal') x.deleteAttribute(k); return x; }), false), hatMaterial(hatHex));
    hat.castShadow = true;
    head.add(hat);
  }

  // ---------- arms (shoulder -> elbow -> glove) ----------
  const arm = (side) => {
    const a = new THREE.Group();
    a.position.set(side * 0.215, 1.43, 0);
    const upper = limb(0.29, 0.064, 0.05);
    mergeInto(a, [paint(upper, shirt), paint(at(new THREE.SphereGeometry(0.058, 10, 8), side * -0.012, -0.01, 0), shirt)], mat, 'upperArm');
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.29, 0);
    elbow.rotation.x = -0.25;
    a.add(elbow);
    const fore = limb(0.25, 0.05, 0.04);
    const hand = at(new THREE.BoxGeometry(0.085, 0.11, 0.05), 0, -0.305, 0.005);
    const thumb = at(new THREE.BoxGeometry(0.028, 0.055, 0.028), side * -0.04, -0.275, 0.028);
    const cuff = at(new THREE.CylinderGeometry(0.05, 0.05, 0.045, 10), 0, -0.235, 0);
    mergeInto(elbow, [paint(fore, (x, y) => (y > -0.14 ? shirt : skin), true), paint(cuff, glove), paint(hand, glove), paint(thumb, glove)], mat, 'foreArm');
    body.add(a);
    return { a, elbow };
  };
  const L = arm(1), R = arm(-1);

  // ---------- legs (hip -> knee -> boot) ----------
  const leg = (side) => {
    const l = new THREE.Group();
    l.position.set(side * 0.092, 0.9, 0);
    mergeInto(l, [paint(limb(0.44, 0.1, 0.072), trousers)], mat, 'thigh');
    const knee = new THREE.Group();
    knee.position.set(0, -0.43, 0);
    l.add(knee);
    const shin = limb(0.4, 0.072, 0.058);
    const bootG = at(new THREE.BoxGeometry(0.13, 0.12, 0.29), 0, -0.415, 0.04);
    const toe = at(new THREE.SphereGeometry(0.066, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0, -0.475, 0.16, 0.98, 0.95, 0.85);
    const soleG = at(new THREE.BoxGeometry(0.14, 0.028, 0.31), 0, -0.48, 0.045);
    const pocket = at(new THREE.BoxGeometry(0.03, 0.12, 0.09), side * 0.062, -0.0, 0.0);
    mergeInto(knee, [paint(shin, trousers), paint(bootG, boot), paint(toe, boot), paint(soleG, sole)], mat, 'shin');
    mergeInto(l, [paint(pocket, 0x31353c)], mat, 'pocket');
    body.add(l);
    return { l, knee };
  };
  const LL = leg(1), LR = leg(-1);
  return { body, legL: LL.l, legR: LR.l, kneeL: LL.knee, kneeR: LR.knee, armL: L.a, armR: R.a, elbowL: L.elbow, elbowR: R.elbow, head };
}

// Shared walk pose: phase in radians, amount 0..1.3 (0 = standing).
export function walkPose(p, phase, amount, opts = {}) {
  const sw = Math.sin(phase) * amount * 0.55;
  p.legL.rotation.x = sw;
  p.legR.rotation.x = -sw;
  // knees bend while the leg swings forward from behind
  p.kneeL.rotation.x = Math.max(0, Math.sin(phase - 1.1)) * amount * 1.05 + amount * 0.06;
  p.kneeR.rotation.x = Math.max(0, Math.sin(phase + Math.PI - 1.1)) * amount * 1.05 + amount * 0.06;
  if (!opts.keepArms) {
    p.armL.rotation.set(-sw * 0.85, 0, 0.11);
    p.armR.rotation.set(sw * 0.85, 0, -0.11);
    p.elbowL.rotation.x = -0.25 - Math.max(0, -sw) * 0.6;
    p.elbowR.rotation.x = -0.25 - Math.max(0, sw) * 0.6;
  }
}
