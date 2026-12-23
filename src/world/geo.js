// Geometry helpers for building the procedural models.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Lay a surface texture (see SURFACES in materials.js) over a part at its real size, face by face
// along the axis each one faces. x, y, z is where the part sits in its group: the pattern runs on
// from one part to the next and similar parts get different patches of it.
//   lay 'up'    v is height, so rain streaks and form boards stay upright and level
//       'grain' u follows the part's longest side: brushed steel, sawn timber
//       'fit'   whole tiles across big faces, a piece without joints on small ones
export function surfaceUV(geo, { tile, lay }, x = 0, y = 0, z = 0) {
  // smooth shapes share vertices between faces that point different ways: give each face its own
  const g = geo.index && geo.type !== 'BoxGeometry' && geo.type !== 'PlaneGeometry' ? geo.toNonIndexed() : geo;
  const p = g.attributes.position.array, nor = g.attributes.normal.array, count = p.length / 3;
  const uv = new Float32Array(count * 2), at = [x, y, z];
  g.computeBoundingBox();
  const lo = g.boundingBox.min.toArray(), size = g.boundingBox.max.toArray().map((v, i) => v - lo[i]);
  const long = size[1] >= size[0] && size[1] >= size[2] ? 1 : size[0] >= size[2] ? 0 : 2;
  const put = (axis, v) => {
    if (lay !== 'fit') return (v + at[axis]) / tile;
    const s = size[axis];
    if (s >= tile * 0.9) return ((v - lo[axis]) / s) * Math.round(s / tile);
    const spot = at[axis] * 0.37 + at[(axis + 1) % 3] * 0.23;
    return 0.5 + (v - lo[axis] - s / 2) / tile + (spot - Math.floor(spot) - 0.5) * (1 - s / tile) * 0.85;
  };
  for (let i = 0; i < count; i += g.index ? 1 : 3) {
    let nx, ny, nz;
    const a = i * 3;
    if (g.index) [nx, ny, nz] = [nor[a], nor[a + 1], nor[a + 2]];
    else {
      const ux = p[a + 3] - p[a], uy = p[a + 4] - p[a + 1], uz = p[a + 5] - p[a + 2];
      const vx = p[a + 6] - p[a], vy = p[a + 7] - p[a + 1], vz = p[a + 8] - p[a + 2];
      nx = uy * vz - uz * vy;
      ny = uz * vx - ux * vz;
      nz = ux * vy - uy * vx;
    }
    nx = Math.abs(nx);
    ny = Math.abs(ny);
    nz = Math.abs(nz);
    // the two axes this face spans, [u, v]
    let u = nx > ny && nx > nz ? 2 : 0, v = ny >= nx && ny >= nz ? 2 : 1;
    if (lay === 'grain' && v === long) [u, v] = [v, u];
    for (let k = i, end = g.index ? i + 1 : i + 3; k < end; k++) {
      uv[k * 2] = put(u, p[k * 3 + u]);
      uv[k * 2 + 1] = put(v, p[k * 3 + v]);
    }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

// Roof covering on a flat slab: whole courses counted up from the eave. `axis` (0 = x, 2 = z) is the
// slab's own axis that runs down the slope, `dir` the sign that points downhill.
export function roofUV(m, axis, dir = 1) {
  const { tile } = m.material.userData.surface, p = m.geometry.attributes.position, uv = m.geometry.attributes.uv;
  m.geometry.computeBoundingBox();
  const { min, max } = m.geometry.boundingBox, eave = dir > 0 ? max.getComponent(axis) : -min.getComponent(axis);
  for (let i = 0; i < p.count; i++) {
    // the thin edges just carry on over the side by their thickness
    uv.setXY(i, p.getComponent(i, 2 - axis) / tile, (p.getComponent(i, axis) * dir - eave + p.getY(i) * 0.5) / tile);
  }
  return m;
}

export function mesh(geo, mat, parent, x = 0, y = 0, z = 0, shadow = true) {
  const surface = mat.userData?.surface; // (sign boards bring a list of materials)
  const m = new THREE.Mesh(surface ? surfaceUV(geo, surface, x, y, z) : geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}

export function box(w, h, d, mat, parent, x = 0, y = 0, z = 0) {
  return mesh(new THREE.BoxGeometry(w, h, d), mat, parent, x, y, z);
}

export function rbox(w, h, d, r, mat, parent, x = 0, y = 0, z = 0, seg = 2) {
  return mesh(new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)), mat, parent, x, y, z);
}

// Cylinder along Y.
export function cyl(rt, rb, h, seg, mat, parent, x = 0, y = 0, z = 0) {
  return mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat, parent, x, y, z);
}

// Cylinder along X (axles, drums, wheels).
export function cylX(r, len, seg, mat, parent, x = 0, y = 0, z = 0) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.rotateZ(Math.PI / 2);
  return mesh(g, mat, parent, x, y, z);
}

// Cylinder along Z.
export function cylZ(r, len, seg, mat, parent, x = 0, y = 0, z = 0, r2 = r) {
  const g = new THREE.CylinderGeometry(r2, r, len, seg);
  g.rotateX(Math.PI / 2);
  return mesh(g, mat, parent, x, y, z);
}

// Prism from a 2D profile (in the Y/Z plane) extruded along X - for buckets, cabs, booms.
export function profileX(points, width, mat, parent, x = 0, y = 0, z = 0, bevel = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: width - bevel * 2,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1,
  });
  // shape x -> local Z (forward), shape y -> Y, extrude -> X
  g.translate(0, 0, -(width - bevel * 2) / 2);
  g.rotateY(-Math.PI / 2);
  return mesh(g, mat, parent, x, y, z);
}

// A hydraulic cylinder: barrel + chrome rod, re-aimed every frame between two points.
export class Ram {
  constructor(parent, mats, rBarrel = 0.09, rRod = 0.05, barrelMat = null) {
    this.group = new THREE.Group();
    this.group.userData.keep = true;
    parent.add(this.group);
    const bg = new THREE.CylinderGeometry(rBarrel, rBarrel, 1, 12);
    bg.translate(0, 0.5, 0);
    bg.rotateX(Math.PI / 2);
    this.barrel = mesh(bg, barrelMat || mats.paintYellow, this.group);
    // Hydraulic return line and gland in unit barrel coordinates. Both
    // follow barrel compression without stretching the exposed chrome rod.
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(rBarrel * 0.9, 0, 0.12),
      new THREE.Vector3(rBarrel * 1.65, 0, 0.23),
      new THREE.Vector3(rBarrel * 1.4, 0, 0.76),
      new THREE.Vector3(rBarrel * 0.9, 0, 0.86),
    ]);
    mesh(new THREE.TubeGeometry(path, 12, rBarrel * 0.16, 6), mats.steelDark, this.barrel);
    cylZ(rBarrel * 1.14, 0.085, 12, mats.steelDark, this.barrel, 0, 0, 0.95);
    bake(this.barrel);
    const rg = new THREE.CylinderGeometry(rRod, rRod, 1, 10);
    rg.translate(0, -0.5, 0);
    rg.rotateX(Math.PI / 2);
    this.rod = mesh(rg, mats.chrome, this.group);
    const cap = new THREE.SphereGeometry(rBarrel * 1.15, 10, 8);
    this.capA = mesh(cap, mats.steelDark, this.group);
    this.capB = mesh(cap, mats.steelDark, this.group);
    this._a = new THREE.Vector3();
    this._b = new THREE.Vector3();
    this.minBarrel = 0.4;
  }
  // a, b in the parent's local space
  set(a, b, barrelLen = null) {
    const g = this.group;
    g.position.copy(a);
    const len = a.distanceTo(b);
    this._b.copy(b).sub(a).multiplyScalar(1 / Math.max(1e-6, len));
    g.quaternion.setFromUnitVectors(Ram.Z, this._b);
    const bl = barrelLen || Math.max(this.minBarrel, len * 0.58);
    this.barrel.scale.set(1, 1, Math.min(bl, len));
    this.rod.position.set(0, 0, len);
    this.rod.scale.set(1, 1, Math.max(0.05, len - bl * 0.85));
    this.capA.position.set(0, 0, 0);
    this.capB.position.set(0, 0, len);
  }
}
Ram.Z = new THREE.Vector3(0, 0, 1);

// Merge all meshes under `root` that share a material into one mesh per material.
// Keeps children that are flagged userData.keep (moving parts). Parts flagged outside() go to the end of
// their mesh, so the view from the seat can leave them out without a mesh (and a draw call) of their own.
// Loose pieces (see loose.js) are told which stretch of vertices is theirs.
export function bake(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const byMat = new Map();
  const remove = [];
  root.traverse((o) => {
    if (!o.isMesh || o === root || o.userData.keep || o.isInstancedMesh || Array.isArray(o.material) || o.isSkinnedMesh) return;
    let p = o.parent, skip = false;
    while (p && p !== root) {
      if (p.userData.keep) { skip = true; break; }
      p = p.parent;
    }
    if (skip) return;
    const g = o.geometry.clone();
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    g.applyMatrix4(m);
    const key = o.material;
    if (!byMat.has(key)) byMat.set(key, { geos: [], outside: [], loose: [], shadow: false, count: 0 });
    const e = byMat.get(key);
    // normalise attributes so geometries merge
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv' && !(name === 'color' && key.vertexColors)) g.deleteAttribute(name);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const flat = g.index ? g.toNonIndexed() : g;
    (o.userData.outside ? e.outside : e.geos).push(flat);
    if (!o.userData.outside) {
      const { count } = flat.attributes.position, { loose } = o.userData, last = e.loose.at(-1);
      if (loose && last?.piece === loose && last.start + last.count === e.count) last.count += count;
      else if (loose) e.loose.push({ piece: loose, start: e.count, count });
      e.count += count;
    }
    e.shadow = e.shadow || o.castShadow;
    remove.push(o);
  });
  for (const o of remove) o.parent.remove(o);
  for (const [mat, e] of byMat) {
    e.geos.push(...e.outside);
    const merged = mergeGeometries(e.geos, false);
    if (!merged) continue;
    const m = new THREE.Mesh(merged, mat);
    if (e.outside.length) m.userData.inside = e.count; // vertices to draw from the seat
    m.castShadow = e.shadow;
    m.receiveShadow = true;
    root.add(m);
    for (const g of e.geos) g.dispose();
    for (const { piece, start, count } of e.loose) piece.parts.push({ geometry: merged, start, count, range: { start: 0, count: 0 }, normalRange: { start: 0, count: 0 } });
  }
  return root;
}

// Swap every part's material (but the `spared` ones) for one shared vertex-coloured material that keeps
// its colour, so bake() makes one mesh of them all. For small props that can do without a texture.
export function tint(root, shared, spared) {
  root.traverse((o) => {
    const m = o.material;
    if (!o.isMesh || spared.includes(m)) return;
    const n = o.geometry.attributes.position.count, col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) m.color.toArray(col, i * 3);
    o.geometry = o.geometry.clone();
    o.geometry.setAttribute('color', new THREE.BufferAttribute(col, 3));
    o.material = shared;
  });
  return root;
}

// A part on the outside of a cab that would hang in the driver's picture: visor, roof lights, window posts.
export function outside(o) {
  o.userData.outside = true;
  return o;
}

// Draw the outside parts of the machine (or half machine) baked under `root`, or leave them out.
export function showOutside(root, on) {
  root.traverse((o) => {
    if (o.userData.inside !== undefined) o.geometry.setDrawRange(0, on ? Infinity : o.userData.inside);
  });
}

export function keep(o) {
  o.userData.keep = true;
  return o;
}

// The part that shows an upgrade's third level: one hidden mesh on `parent`, without a shadow of its own,
// so that it costs a single draw call. Build it from one material, then bakeExtra().
export function extra(parent) {
  const g = keep(new THREE.Group());
  g.visible = false;
  parent.add(g);
  return g;
}
export function bakeExtra(g) {
  bake(g);
  for (const m of g.children) m.castShadow = false;
}

// Wheel: tire + rim + hub, axis along X. Returns a group that spins about X.
export function wheel(mats, r, w, opts = {}) {
  const g = new THREE.Group();
  const tireG = new THREE.CylinderGeometry(r, r, w, 28, 1, false);
  tireG.rotateZ(Math.PI / 2);
  // tread uv: wrap around
  const t = mesh(tireG, mats.tire, g);
  const sideG = new THREE.TorusGeometry(r * 0.86, r * 0.14, 8, 28);
  sideG.rotateY(Math.PI / 2);
  mesh(sideG, mats.tire, g, w * 0.5 - r * 0.06, 0, 0);
  mesh(sideG.clone(), mats.tire, g, -w * 0.5 + r * 0.06, 0, 0);
  const rimG = new THREE.CylinderGeometry(r * 0.6, r * 0.6, w * 0.92, 18);
  rimG.rotateZ(Math.PI / 2);
  mesh(rimG, opts.rimMat || mats.rim, g);
  const hubG = new THREE.CylinderGeometry(r * 0.2, r * 0.26, w * 1.02, 10);
  hubG.rotateZ(Math.PI / 2);
  mesh(hubG, opts.rimMat || mats.rim, g);
  // lug nuts
  const nutG = new THREE.CylinderGeometry(r * 0.035, r * 0.035, w * 1.06, 6);
  nutG.rotateZ(Math.PI / 2);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    mesh(nutG, opts.rimMat || mats.rim, g, 0, Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36, false);
  }
  t.userData.tire = true;
  bake(g);
  return g;
}
