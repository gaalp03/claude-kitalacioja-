// Builds the valley: terrain, roads, work zones, props, trees and the static colliders.
import * as THREE from 'three';
import { Terrain, MAT, makeTerrainMaterial } from './terrain.js';
import { Noise2D, smoothstep, clamp, makeRng, lerp } from '../core/util.js';
import * as L from './layout.js';
import * as TX from './textures.js';
import { mats, SURFACES } from './materials.js';
import * as P from './props.js';
import { Forest } from './foliage.js';
import { houseSolids } from './sightline.js';
import { box, cyl, mesh, bake, tint } from './geo.js';
import { loosen } from './loose.js';
import { Headquarters } from './headquarters.js';
import { disposeTree } from './dispose.js';
import { t } from '../core/i18n.js';

function rectDist(x, z, cx, cz, w, d) {
  const dx = Math.max(Math.abs(x - cx) - w / 2, 0), dz = Math.max(Math.abs(z - cz) - d / 2, 0);
  return Math.hypot(dx, dz);
}
export function segDist(x, z, s) {
  const vx = s.x1 - s.x0, vz = s.z1 - s.z0;
  const l2 = vx * vx + vz * vz;
  let t = ((x - s.x0) * vx + (z - s.z0) * vz) / l2;
  t = clamp(t, 0, 1);
  return { d: Math.hypot(x - (s.x0 + vx * t), z - (s.z0 + vz * t)), t };
}

// Farther than `reach` from the segment's bounding box, so from the segment too: cheap to test first.
const farFrom = (x, z, s, reach) => x < Math.min(s.x0, s.x1) - reach || x > Math.max(s.x0, s.x1) + reach ||
  z < Math.min(s.z0, s.z1) - reach || z > Math.max(s.z0, s.z1) + reach;

export class World {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'world';
    // everything static and opaque goes in here and gets merged per material after building
    this.props = new THREE.Group();
    this.group.add(this.props);
    this.houses = []; // the neighbours' houses as seen by the chase camera: {x,z,r,solids}
    this.colliders = []; // {x,z,r} circles or {box:true,x,z,hx,hz,yaw}
    this.loose = []; // cones, barriers and reels that machines knock over (see loose.js)
    this.noise = new Noise2D(2024);
    this.signs = {};
    this.street = 0; // which houses are built here (see streetPlots() in layout.js), set before build()
    this.drives = [...L.DRIVES, ...L.PLOTS.map((p) => this.plotDrive(p))]; // the ground asks 200,000 times
  }

  lowFreq(x, z) {
    return 1.5 * this.noise.fbm(x * 0.0085 + 3.1, z * 0.0085 - 1.7, 3);
  }

  // Ground height outside the playable area (hills around the valley).
  hillHeight(x, z) {
    const edge = Math.max(Math.abs(x), Math.abs(z));
    const ramp = smoothstep(95, 170, edge);
    if (!ramp) return 0; // the valley floor
    // A second ridgeline beyond the wooded slopes, baked into the existing hill mesh.
    const ridge = edge > 190 ? smoothstep(190, 350, edge) *
      (36 + 22 * (1 - Math.abs(this.noise.fbm(x * 0.026, z * 0.026, 3))) + 44 * this.noise.fbm(x * 0.012, z * 0.012, 3)) : 0;
    return ridge + ramp * (8 + this.noise.fbm(x * 0.006 + 20, z * 0.006 - 8, 4) * 16 + Math.max(0, edge - 150) * 0.08);
  }

  plotDrive(p) {
    // from road edge (access) straight to the nearest lot edge
    const dx = p.access.x - p.x, dz = p.access.z - p.z;
    let ex = p.x, ez = p.z;
    if (Math.abs(dx) > Math.abs(dz)) ex = p.x + Math.sign(dx) * lotHalf(p).hx;
    else ez = p.z + Math.sign(dz) * lotHalf(p).hz;
    return { x0: p.access.x, z0: p.access.z, x1: Math.abs(dx) > Math.abs(dz) ? ex : p.access.x, z1: Math.abs(dx) > Math.abs(dz) ? p.access.z : ez, w: 5 };
  }

  groundAt(x, z, out) {
    const lf = this.lowFreq(x, z);
    let h = lf + this.noise.fbm(x * 0.045 + 7, z * 0.045 - 3, 3) * 0.32 + this.hillHeight(x, z);
    out.mat = MAT.GRASS;
    if (this.noise.fbm(x * 0.07 + 40, z * 0.07, 2) > 0.5) out.mat = MAT.DIRT;
    // zones
    for (const k in L.ZONES) {
      const zn = L.ZONES[k];
      if (Math.abs(x - zn.x) > zn.w / 2 + 9 || Math.abs(z - zn.z) > zn.d / 2 + 9) continue;
      const d = rectDist(x, z, zn.x, zn.z, zn.w, zn.d);
      if (d > 9) continue;
      const lvl = this.lowFreq(zn.x, zn.z);
      h = lerp(h, lvl, 1 - smoothstep(0, 9, d));
      if (d <= 0) {
        if (zn.surface === 'gravel') { out.mat = MAT.GRAVEL; out.hard = 1; }
        else if (zn.surface === 'concrete') { out.mat = MAT.BASE; out.hard = 1; }
        else out.mat = MAT.DIRT;
        if (zn.pit) {
          const pd = rectDist(x, z, zn.x, zn.z, zn.pit.w, zn.pit.d);
          const inner = Math.min(zn.pit.w / 2 - Math.abs(x - zn.x), zn.pit.d / 2 - Math.abs(z - zn.z));
          if (pd <= 0) h -= Math.min(zn.pit.depth, inner * 0.75);
        }
      }
    }
    // plots: flat lots
    for (const p of L.PLOTS) {
      const lh = lotHalf(p);
      if (Math.abs(x - p.x) > lh.hx + 10 || Math.abs(z - p.z) > lh.hz + 10) continue;
      const d = rectDist(x, z, p.x, p.z, lh.hx * 2 + 4, lh.hz * 2 + 4);
      if (d > 8) continue;
      const lvl = this.lowFreq(p.x, p.z);
      h = lerp(h, lvl, 1 - smoothstep(0, 8, d));
      if (rectDist(x, z, p.x, p.z, lh.hx * 2, lh.hz * 2) <= 0) out.mat = MAT.GRASS;
    }
    // quarry stockpiles (soft material on a hard floor)
    const q = L.ZONES.quarry;
    if (rectDist(x, z, q.x, q.z, q.w, q.d) <= 0) {
      out.floor = h;
      for (const pile of QUARRY_PILES) {
        const dd = Math.hypot(x - (q.x + pile.x), z - (q.z + pile.z));
        if (dd < pile.r) {
          h += (pile.r - dd) * 0.62;
          out.mat = pile.sand ? MAT.SAND : MAT.GRAVEL;
        }
      }
    }
    // driveways
    for (const s of this.drives) {
      const hw = s.w / 2;
      if (farFrom(x, z, s, hw + 6)) continue;
      const { d, t } = segDist(x, z, s);
      if (d > hw + 6) continue;
      const a = this.roadLevelAt(s.x0, s.z0), b = this.lowFreq(s.x1 + (s.x1 - s.x0) * 0.01, s.z1 + (s.z1 - s.z0) * 0.01);
      const lvl = lerp(a, b, smoothstep(0, 1, t));
      h = lerp(h, lvl, 1 - smoothstep(hw, hw + 6, d));
      if (d <= hw) {
        out.mat = MAT.GRAVEL;
        out.hard = 1;
        out.floor = null;
      }
    }
    // the bank round the Spoil Yard's pit, on top of what its drive has levelled
    const y = L.ZONES.spoil, bank = L.TIP_BANK, rim = rectDist(x, z, y.x, y.z, y.pit.w, y.pit.d);
    if (rim < bank.w && (rim > 0 || Math.abs(x - y.x) === y.pit.w / 2 || Math.abs(z - y.z) === y.pit.d / 2)) {
      h += bank.h * (1 - (rim / bank.w) ** 2) * (0.95 + 0.3 * this.noise.fbm(x * 0.6, z * 0.6, 2));
      out.hard = 1; // tipped soil slides off it, but never takes it along
      out.floor = null;
    }
    // roads last
    for (const r of L.ROADS) {
      const hw = r.w / 2;
      if (farFrom(x, z, r, hw + 7)) continue;
      const { d } = segDist(x, z, r);
      if (d > hw + 7) continue;
      const lvl = this.roadLevelAt(x, z, r);
      h = lerp(h, lvl, 1 - smoothstep(hw + 0.6, hw + 7, d));
      if (d <= hw + 0.9) {
        out.mat = d <= hw ? MAT.BASE : MAT.GRAVEL;
        out.hard = 1;
        out.floor = null;
      }
    }
    out.h = h;
  }

  roadLevelAt(x, z, road = null) {
    // the avenue follows the low-frequency ground along its own axis
    if (!road) {
      // nearest road
      let best = null, bd = 1e9;
      for (const r of L.ROADS) {
        const { d } = segDist(x, z, r);
        if (d < bd) { bd = d; best = r; }
      }
      road = best;
    }
    if (road.z0 === road.z1) return this.lowFreq(x, road.z0);
    return this.lowFreq(road.x0, z);
  }

  prepareGround() {
    this.terrain = new Terrain(224, 0.5);
    this.terrain.generate((x, z, out) => this.groundAt(x, z, out));
    const tex = {
      grass: TX.grassTexture(512),
      dirt: TX.surfaceMaps('dirt', false).map,
      gravel: TX.surfaceMaps('gravel', false).map,
      macro: TX.macroTexture(256),
    };
    this.tex = tex;
    this.terrainMaterial = makeTerrainMaterial(tex);
    this.terrain.buildMeshes(this.terrainMaterial, this.group);
  }

  build(renderer) {
    const tex = this.tex;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    for (const k in tex) tex[k].anisotropy = Math.min(8, maxAniso);
    this.buildOuter();
    this.buildRoads();
    this.buildDepot();
    this.buildPlant();
    this.buildSpoilYard();
    this.buildQuarry();
    this.buildPlotDecor();
    // what stands in the yards and along the roads, for the map (the plots' stores leave at handover)
    this.footprints = this.colliders.filter((c) => !c.store);
    this.buildNeighbourhood();
    this.buildTrees();
    this.buildBoundary();
    bake(this.props);
    // one lit pane for the boot to warm up with (see Game.warmUp), never seen in play
    this.litPane = mesh(new THREE.PlaneGeometry(0.01, 0.01), mats().windowLit, this.group, 0, 0, 0, false);
    this.litPane.frustumCulled = false;
    this.litPane.visible = false;
  }

  // The low preset draws the ground from its colour maps alone.
  setQuality(q) {
    const m = this.terrainMaterial, detail = q !== 'low';
    if (detail === 'GROUND_DETAIL' in m.defines) return;
    if (detail) {
      m.defines.GROUND_DETAIL = '';
      m.userData.tDirtN.value = this.tex.dirtN = TX.surfaceMaps('dirt').normalMap;
      m.userData.tGravelN.value = this.tex.gravelN = TX.surfaceMaps('gravel').normalMap;
    } else delete m.defines.GROUND_DETAIL;
    m.needsUpdate = true;
  }

  buildOuter() {
    // big low-res ring of hills; vertices inside the playable square sink below the real terrain
    const size = 960, step = 8;
    const n = size / step;
    const g = new THREE.PlaneGeometry(size, size, n, n);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const lim = this.terrain.half;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      let y;
      if (Math.abs(x) <= lim + 0.01 && Math.abs(z) <= lim + 0.01) {
        const onEdge = Math.abs(Math.abs(x) - lim) < 0.01 || Math.abs(Math.abs(z) - lim) < 0.01;
        y = onEdge ? this.terrain.heightAt(clamp(x, -lim, lim), clamp(z, -lim, lim)) : this.terrain.heightAt(x, z) - 3;
      } else {
        y = this.lowFreq(x, z) + this.hillHeight(x, z) + this.noise.fbm(x * 0.045 + 7, z * 0.045 - 3, 3) * 0.32;
      }
      p.setY(i, y);
    }
    g.computeVertexNormals();
    const spl = new Float32Array(p.count * 4);
    for (let i = 0; i < p.count; i++) {
      const ny = g.attributes.normal.getY(i);
      spl[i * 4] = ny > 0.9 ? 1 : 0.6;
      spl[i * 4 + 1] = ny > 0.9 ? 0 : 0.4;
    }
    g.setAttribute('splat', new THREE.BufferAttribute(spl, 4));
    const m = new THREE.Mesh(g, this.terrainMaterial);
    m.receiveShadow = true;
    this.group.add(m);
    this.outer = m;
  }

  buildRoads() {
    const M = mats();
    const T = this.terrain;
    const lineTex = (() => {
      const c = document.createElement('canvas');
      c.width = 32;
      c.height = 256;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 32, 256);
      ctx.fillStyle = 'rgba(240,240,230,0.95)';
      ctx.fillRect(10, 0, 12, 150);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    })();
    const lineMat = new THREE.MeshStandardMaterial({ map: lineTex, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e0, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 });
    for (const r of L.ROADS) {
      const len = Math.hypot(r.x1 - r.x0, r.z1 - r.z0);
      const segs = Math.ceil(len / 2);
      const ux = (r.x1 - r.x0) / len, uz = (r.z1 - r.z0) / len;
      const px = -uz, pz = ux;
      const across = 16;
      const pos = [], uv = [], shade = [], idx = [];
      for (let i = 0; i <= segs; i++) {
        const t = (i / segs) * len;
        for (let k = 0; k <= across; k++) {
          const s = (k / across - 0.5) * r.w;
          const x = r.x0 + ux * t + px * s, z = r.z0 + uz * t + pz * s;
          pos.push(x, T.heightAt(x, z) + 0.035, z);
          uv.push(s / SURFACES.asphalt.tile, t / SURFACES.asphalt.tile);
          // older and newer stretches, wheel tracks and dusty edges: too large to repeat with the texture
          const lane = Math.abs(Math.abs(s) - r.w / 4) - r.w * 0.11, dust = smoothstep(r.w / 2 - 1, r.w / 2, Math.abs(s)) * 0.3;
          const v = 1.02 + this.noise.fbm(x * 0.1, z * 0.1, 2) * 0.5 - Math.exp(-lane * lane * 9) * 0.2;
          shade.push(v + dust * 1.2, v + dust, v + dust * 0.75);
        }
      }
      for (let i = 0; i < segs; i++) {
        for (let k = 0; k < across; k++) {
          const a = i * (across + 1) + k, b = a + 1, c = a + across + 1, d = c + 1;
          idx.push(a, b, c, b, d, c);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(shade, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, M.asphalt);
      m.receiveShadow = true;
      this.group.add(m);
      // centre line + edge lines
      const strip = (offset, width, mat, repeat) => {
        const sp = [], su = [], si = [];
        for (let i = 0; i <= segs; i++) {
          const t = (i / segs) * len;
          for (const e of [-0.5, 0.5]) {
            const s = offset + e * width;
            const x = r.x0 + ux * t + px * s, z = r.z0 + uz * t + pz * s;
            sp.push(x, T.heightAt(x, z) + 0.05, z);
            su.push(e + 0.5, t / repeat);
          }
        }
        for (let i = 0; i < segs; i++) {
          const a = i * 2;
          si.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
        const sg = new THREE.BufferGeometry();
        sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
        sg.setAttribute('uv', new THREE.Float32BufferAttribute(su, 2));
        sg.setIndex(si);
        sg.computeVertexNormals();
        const sm = new THREE.Mesh(sg, mat);
        sm.receiveShadow = true;
        this.group.add(sm);
      };
      if (r.line) strip(0, 0.16, lineMat, 6);
      strip(-r.w / 2 + 0.3, 0.14, edgeMat, 1);
      strip(r.w / 2 - 0.3, 0.14, edgeMat, 1);
    }
    // street lamps along the avenue, kept clear of every junction
    const junctions = [...L.DRIVES.map((d) => ({ x: d.x0, side: Math.sign(d.z1 - d.z0) })), ...L.PLOTS.map((p) => ({ x: p.access.x, side: Math.sign(p.access.z) })), { x: -50, side: -1 }];
    for (let x = -96; x <= 96; x += 24) {
      for (const sd of [-1, 1]) {
        const lx = x + (sd > 0 ? 12 : 0);
        if (junctions.some((j) => j.side === sd && Math.abs(j.x - lx) < 10)) continue;
        const lamp = P.streetLamp();
        const z = sd * 5.6;
        lamp.position.set(lx, T.heightAt(lx, z), z);
        lamp.rotation.y = sd > 0 ? Math.PI : 0;
        this.props.add(lamp);
        this.colliders.push({ x: lx, z, r: 0.25 });
      }
    }
  }

  place(obj, x, z, yaw = 0, colliders = null) {
    obj.position.set(x, this.terrain.heightAt(x, z), z);
    obj.rotation.y = yaw;
    this.props.add(obj);
    if (colliders) for (const c of colliders) this.colliders.push(c);
    return obj;
  }

  addBoxCollider(x, z, hx, hz, yaw = 0, top = 3) {
    this.colliders.push({ box: true, x, z, hx, hz, yaw, top });
  }

  buildDepot() {
    const M = mats();
    const z = L.ZONES.depot;
    this.hq = new Headquarters(this);
    const o3 = P.containerOffice(M.paintGrey, true, t('STORE'));
    this.place(o3, z.x + 15, z.z + 10, Math.PI / 2 + Math.PI);
    this.addBoxCollider(z.x + 15, z.z + 10, 3.2, 1.4, 0);
    // workshop canopy
    const canopy = new THREE.Group();
    for (const x of [-5, 5]) for (const zz of [-3, 3]) box(0.25, 5, 0.25, M.paintGrey, canopy, x, 2.5, zz);
    this.place(canopy, z.x + 8, z.z - 7);
    // Keep the roof out of the static batch so only these two layers fade.
    const roof = this.workshopRoof = new THREE.Group();
    roof.position.copy(canopy.position);
    this.group.add(roof);
    box(11, 0.3, 7, M.steelDark.clone(), roof, 0, 5.1, 0);
    box(11.4, 0.12, 7.4, M.roofFlat.clone(), roof, 0, 5.3, 0);
    for (const layer of roof.children) {
      layer.material.transparent = true;
      layer.material.depthWrite = false;
    }
    for (const x of [-5, 5]) for (const zz of [-3, 3]) this.colliders.push({ x: z.x + 8 + x, z: z.z - 7 + zz, r: 0.3 });
    // fuel tank, toilets, light tower, materials
    const ft = P.fuelTank();
    this.place(ft, z.x + 16, z.z - 5, 0);
    this.addBoxCollider(z.x + 16, z.z - 5, 1.0, 2.6);
    for (let i = 0; i < 2; i++) {
      const pt = P.portaloo();
      this.place(pt, z.x - 17.5, z.z - 10 + i * 1.3, Math.PI / 2);
      this.colliders.push({ x: z.x - 17.5, z: z.z - 10 + i * 1.3, r: 0.7 });
    }
    const lt = P.lightTower();
    this.place(lt, z.x - 3, z.z + 12, 0.6);
    this.colliders.push({ x: z.x - 3, z: z.z + 12, r: 1.2 });
    const ps = P.pipeStack();
    this.place(ps, z.x + 2, z.z + 11, Math.PI / 2);
    this.addBoxCollider(z.x + 2, z.z + 11, 2.6, 1.1, 0);
    const rng = makeRng(4);
    for (let i = 0; i < 4; i++) {
      const pl = P.pallet(['bricks', 'bags', 'blocks', 'bricks'][i]);
      this.place(pl, z.x + 9 + (i % 2) * 1.5, z.z + 11 - Math.floor(i / 2) * 1.4, rng() * 0.2);
    }
    this.addBoxCollider(z.x + 9.75, z.z + 10.3, 1.5, 1.4, 0);
    for (let i = 0; i < 5; i++) {
      const b = P.barrel(i % 2 ? M.paintBlue : M.paintRed);
      this.place(b, z.x + 18 + (i % 3) * 0.65, z.z + 3 + Math.floor(i / 3) * 0.65, 0);
    }
    this.colliders.push({ x: z.x + 18.6, z: z.z + 3.3, r: 1.1 });
    // parking bay lines
    const lineMat = mats().lime;
    for (let i = 0; i < 6; i++) {
      const x = z.x - 10 + i * 6;
      const g = new THREE.PlaneGeometry(0.15, 8);
      g.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(g, lineMat);
      m.position.set(x, this.terrain.heightAt(x, z.z - 4) + 0.04, z.z - 4);
      this.props.add(m);
    }
    const sign = P.signBoard([t('DEPOT'), 'Hardhat Valley Works'], { width: 3.4, height: 1.6 });
    this.place(sign, -64, 7.5, 0);
    this.colliders.push({ x: -64, z: 7.5, r: 0.3 });
  }

  buildPlant() {
    const z = L.ZONES.plant;
    const T = this.terrain;
    const M = mats();
    // concrete pad
    const pad = new THREE.PlaneGeometry(z.w - 0.5, z.d - 0.5);
    pad.rotateX(-Math.PI / 2);
    mesh(pad, M.concrete, this.group, z.x, T.heightAt(z.x, z.z) + 0.03, z.z, false);
    const { group, colliders } = P.batchingPlant();
    const bx = L.PLANT_BAY.x, bz = L.PLANT_BAY.z;
    group.position.set(bx, T.heightAt(bx, bz), bz);
    this.props.add(group);
    for (const c of colliders) this.colliders.push({ ...c, x: c.x + bx, z: c.z + bz });
    this.plantChute = group.children.find((c) => c.userData.chute);
    const sign = P.signBoard([t('CONCRETE'), t('Load under the chute')], { width: 3.4, height: 1.6, bg: '#e8e8e8' });
    this.place(sign, 64, 7.5, 0);
    this.colliders.push({ x: 64, z: 7.5, r: 0.3 });
    // bay markings
    const ring = new THREE.Mesh(new THREE.RingGeometry(L.PLANT_BAY.r - 0.2, L.PLANT_BAY.r, 40), M.lime);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(bx, T.heightAt(bx, bz) + 0.06, bz);
    this.group.add(ring);
  }

  buildSpoilYard() {
    const z = L.ZONES.spoil;
    const sign = P.signBoard([t('SPOIL YARD'), t('Tip loads into the pit')], { width: 3.4, height: 1.6 });
    this.place(sign, 71, -6.5, 0);
    this.colliders.push({ x: 71, z: -6.5, r: 0.3 });
    const rng = makeRng(8);
    const M = mats();
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const x = z.x + Math.cos(a) * (z.w / 2 - 2), zz = z.z + Math.sin(a) * (z.d / 2 - 2);
      if (Math.abs(x - 66) < 6 && zz > z.z) continue;
      const s = 0.8 + rng() * 0.7;
      const m = mesh(P.boulder(rng, s), M.rock, null);
      this.place(m, x, zz, rng() * 6);
      this.colliders.push({ x, z: zz, r: s * 0.9 });
    }
    // wheel stops against the bank: two on the entrance side, one on each of the others
    const stop = (x, zz, yaw) => {
      const g = new THREE.Group();
      box(2.7, 0.24, 0.26, M.hazard, g, 0, 0.12);
      for (const s of [-1, 1]) box(0.12, 0.3, 0.34, M.steelDark, g, s * 1.05, 0.13);
      this.place(g, x, zz, yaw);
    };
    const off = L.TIP_BANK.w - 0.4, ex = z.pit.w / 2 + off, ez = z.pit.d / 2 + off;
    for (const x of [-2.6, 2.6]) stop(z.x + x, z.z + ez, 0);
    stop(z.x, z.z - ez, 0);
    for (const s of [-1, 1]) stop(z.x + s * ex, z.z, Math.PI / 2);
    // on their own, not part of the static props: they can be knocked over
    const cones = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const x = 63 + (i % 2) * 6, zz = -40 - Math.floor(i / 2) * 1.5;
      this.loose.push(loosen(P.cone(cones, x, this.terrain.heightAt(x, zz), zz), 'cone'));
    }
    this.group.add(bake(tint(cones, M.tinted, [])));
  }

  buildQuarry() {
    const z = L.ZONES.quarry;
    const M = mats();
    const sign = P.signBoard([t('GRAVEL PIT'), t('Gravel & sand')], { width: 3.4, height: 1.6 });
    this.place(sign, -80, -6.5, 0);
    this.colliders.push({ x: -80, z: -6.5, r: 0.3 });
    // the screening plant: its conveyor carries the gravel up to a chute that fills trucks (see gravel.js)
    const g = new THREE.Group(), OUT = 8.4, yaw = 1.9, bay = L.GRAVEL_BAY;
    box(3, 2.2, 6, M.paintGreen, g, 0, 1.9, 0);
    box(3.2, 0.3, 6.4, M.steelDark, g, 0, 0.8, 0);
    const conv = new THREE.Group();
    conv.position.set(0, 3.6, 5.3);
    conv.rotation.x = -0.52;
    g.add(conv);
    box(1.0, 0.22, 7, M.steelDark, conv);
    box(0.8, 0.08, 6.9, M.gravel, conv, 0, 0.14);
    for (const s of [-1, 1]) {
      box(0.08, 0.34, 7, M.paintGreen, conv, s * 0.52, 0.12);
      box(0.16, 4.2, 0.16, M.hazard, g, s * 0.6, 2.1, 5.9);
    }
    box(1.3, 0.9, 1.1, M.paintGreen, g, 0, 5.75, OUT);
    cyl(0.52, 0.3, 0.8, 12, M.steelDark, g, 0, 4.95, OUT);
    bake(g);
    const px = bay.x - OUT * Math.sin(yaw), pz = bay.z - OUT * Math.cos(yaw);
    this.place(g, px, pz, yaw);
    this.addBoxCollider(px, pz, 1.6, 3.2, yaw);
    this.colliders.push({ x: px + 5.9 * Math.sin(yaw), z: pz + 5.9 * Math.cos(yaw), r: 0.7 });
  }

  buildPlotDecor() {
    this.plotDecor = {};
    const M = mats();
    const warning = P.signBoard([t('HARD HAT AREA')], { width: 2, height: 0.65, post: 1.1, h: 168 });
    for (const p of L.streetPlots(this.street)) {
      const g = new THREE.Group();
      const lh = lotHalf(p);
      const T = this.terrain;
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const s = P.stake();
        const x = p.x + sx * lh.hx, z = p.z + sz * lh.hz;
        s.position.set(x, T.heightAt(x, z), z);
        g.add(s);
      }
      // plot sign at the driveway
      const d = this.plotDrive(p);
      const sx = d.x1 + (Math.abs(d.x1 - d.x0) > 0.1 ? 0 : -5), sz = d.z1 + (Math.abs(d.x1 - d.x0) > 0.1 ? -5 : 0);
      const sign = P.signBoard([t('PLOT {id}', { id: p.id }), t(p.name)], { width: 2.6, height: 1.3, bg: '#ffffff' });
      sign.position.set(sx, T.heightAt(sx, sz), sz);
      sign.rotation.y = Math.atan2(p.access.x - p.x, p.access.z - p.z);
      g.add(sign);
      // Keep the west driveway of the villa clear by staging on its east side.
      const side = d.x0 < d.x1 ? -1 : 1;
      const rail = warning.clone();
      const face = P.shareFaces([sign.children[1], rail.children[1]]);
      const { barrier, cones, reel, solids } = P.siteStores(g, T, p.x - side * (lh.hx + 1), p.z, side, rail);
      this.loose.push(loosen(barrier, 'barrier', p.id), ...cones.map((c) => loosen(c, 'cone', p.id)), loosen(reel, 'reel', p.id));
      this.colliders.push(...solids);
      // its own few meshes rather than part of the static props: the site clears up at handover
      this.group.add(bake(tint(g, M.tinted, [M.wood, face])));
      this.plotDecor[p.id] = { group: g, face, solids };
    }
  }

  // The house is handed over: barriers, cones, stores, stakes and the plot sign leave the lot.
  clearPlotDecor(id) {
    const decor = this.plotDecor[id];
    if (!decor) return;
    disposeTree(decor.group, { geometryOnly: true });
    for (let i = this.loose.length - 1; i >= 0; i--) if (this.loose[i].plot === id) this.loose.splice(i, 1);
    for (const c of decor.solids) this.colliders.splice(this.colliders.indexOf(c), 1);
    decor.face.map.dispose();
    decor.face.dispose();
    delete this.plotDecor[id];
  }

  buildNeighbourhood() {
    const rng = makeRng(99);
    const spots = [
      { x: -92, z: 22, yaw: Math.PI }, { x: -92, z: -22, yaw: 0 }, { x: 90, z: 22, yaw: Math.PI }, { x: 92, z: -24, yaw: 0 },
      { x: -58, z: 80, yaw: Math.PI }, { x: -22, z: 74, yaw: Math.PI }, { x: 14, z: 76, yaw: Math.PI }, { x: 58, z: 82, yaw: Math.PI },
      { x: 10, z: -80, yaw: 0 }, { x: 40, z: -82, yaw: 0 },
    ];
    for (const s of spots) {
      const hs = P.simpleHouse(rng, rng() < 0.35 ? 1 : 0);
      this.place(hs.group, s.x, s.z, s.yaw);
      this.addBoxCollider(s.x, s.z, hs.w / 2 + 0.3, hs.d / 2 + 0.3, s.yaw, 6);
      this.houses.push({ x: s.x, z: s.z, r: Math.hypot(hs.w, hs.d) / 2 + 1, plan: { w: hs.w, d: hs.d, ov: hs.ov, yaw: s.yaw, roof: hs.roof }, solids: houseSolids(hs, s.x, hs.group.position.y, s.z, s.yaw) });
      // garden hedge
    }
  }

  buildTrees() {
    const forest = new Forest(this.group);
    const rng = makeRng(31);
    const T = this.terrain;
    const blocked = (x, z, m = 0) => {
      for (const r of L.ROADS) if (segDist(x, z, r).d < r.w / 2 + 3 + m) return true;
      for (const s of this.drives) if (segDist(x, z, s).d < s.w / 2 + 3 + m) return true;
      for (const k in L.ZONES) {
        const zn = L.ZONES[k];
        if (rectDist(x, z, zn.x, zn.z, zn.w, zn.d) < 3 + m) return true;
      }
      for (const p of L.PLOTS) {
        const lh = lotHalf(p);
        if (rectDist(x, z, p.x, p.z, lh.hx * 2, lh.hz * 2) < 4 + m) return true;
      }
      for (const c of this.colliders) if (!c.store && Math.hypot(c.x - x, c.z - z) < (c.r || Math.max(c.hx, c.hz)) + 2.5) return true;
      return false;
    };
    // inside the valley: scattered groups
    let placed = 0;
    for (let i = 0; i < 2400 && placed < 120; i++) {
      const x = (rng() * 2 - 1) * 94, z = (rng() * 2 - 1) * 94;
      if (blocked(x, z)) continue;
      const dens = this.noise.fbm(x * 0.03 + 11, z * 0.03 - 5, 2) + Math.max(Math.abs(x), Math.abs(z)) / 200;
      if (dens < 0.3 && rng() > 0.15) continue;
      const kind = rng() < 0.45 ? 'conif' : rng() < 0.5 ? 'blob' : 'blob2';
      const s = 0.75 + rng() * 0.6;
      forest.add(x, T.heightAt(x, z) - 0.1, z, kind, s, rng() * 6);
      this.colliders.push({ x, z, r: 0.45 * s, tree: true });
      if (rng() < 0.5) {
        const bx = x + (rng() - 0.5) * 4, bz = z + (rng() - 0.5) * 4;
        if (!blocked(bx, bz, -1)) forest.add(bx, T.heightAt(bx, bz), bz, 'bush', 0.6 + rng() * 0.8, rng() * 6);
      }
      placed++;
    }
    // dense woods on the hills around the valley
    for (let i = 0; i < 1100; i++) {
      const a = rng() * Math.PI * 2, r = 104 + rng() * 150;
      let x = Math.cos(a) * r, z = Math.sin(a) * r;
      const m = Math.max(Math.abs(x), Math.abs(z));
      if (m < 103) continue;
      if (Math.abs(z) < 9 && Math.abs(x) > 100) continue; // keep the road corridor open
      const y = Math.abs(x) <= 112 && Math.abs(z) <= 112 ? T.heightAt(x, z) : this.lowFreq(x, z) + this.hillHeight(x, z);
      const kind = rng() < 0.6 ? 'conif' : rng() < 0.5 ? 'blob' : 'blob2';
      forest.add(x, y - 0.2, z, kind, 0.9 + rng() * 0.9, rng() * 6);
    }
    forest.build();
    this.woods = forest.items; // for the map
    this.trees = forest.items.filter((it) => it.kind !== 'bush' && Math.max(Math.abs(it.x), Math.abs(it.z)) < 112); // for the photo of a finished house
  }

  buildBoundary() {
    // simple invisible walls at the boundary (vehicles and the player are clamped in code)
    this.bound = L.BOUND;
  }

  // Push a circle out of the static colliders. Returns true if it hit something.
  collide(pos, r, out) {
    let hit = false;
    for (const c of this.colliders) {
      if (c.box) {
        const dx = pos.x - c.x, dz = pos.z - c.z;
        const cs = Math.cos(c.yaw || 0), sn = Math.sin(c.yaw || 0);
        const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs;
        const qx = clamp(lx, -c.hx, c.hx), qz = clamp(lz, -c.hz, c.hz);
        let ex = lx - qx, ez = lz - qz;
        let d = Math.hypot(ex, ez);
        if (d < r) {
          if (d < 1e-5) {
            // centre inside the box: push out along the shallowest axis
            const px = c.hx - Math.abs(lx), pz = c.hz - Math.abs(lz);
            if (px < pz) { ex = Math.sign(lx) || 1; ez = 0; d = 0; }
            else { ex = 0; ez = Math.sign(lz) || 1; d = 0; }
            const push = (px < pz ? px : pz) + r;
            const wx = ex * cs + ez * sn, wz = -ex * sn + ez * cs;
            pos.x += wx * push;
            pos.z += wz * push;
          } else {
            const push = r - d;
            const nx = ex / d, nz = ez / d;
            const wx = nx * cs + nz * sn, wz = -nx * sn + nz * cs;
            pos.x += wx * push;
            pos.z += wz * push;
            if (out) { out.nx = wx; out.nz = wz; }
          }
          hit = true;
        }
      } else {
        const dx = pos.x - c.x, dz = pos.z - c.z;
        const rr = r + c.r;
        const d2 = dx * dx + dz * dz;
        if (d2 < rr * rr) {
          const d = Math.sqrt(d2) || 1e-4;
          const push = rr - d;
          pos.x += (dx / d) * push;
          pos.z += (dz / d) * push;
          if (out) { out.nx = dx / d; out.nz = dz / d; }
          hit = true;
        }
      }
    }
    const b = this.bound;
    if (pos.x < -b) { pos.x = -b; hit = true; }
    if (pos.x > b) { pos.x = b; hit = true; }
    if (pos.z < -b) { pos.z = -b; hit = true; }
    if (pos.z > b) { pos.z = b; hit = true; }
    return hit;
  }
}

export const QUARRY_PILES = [
  // trucks drive straight to the chute and out again around the middle one
  { x: 12, z: 3.5, r: 5, sand: false },
  { x: 12, z: -10.5, r: 5, sand: true },
  { x: -1.5, z: 1, r: 4, sand: false },
];

export function lotHalf(p) {
  // called for every terrain vertex while the valley is generated: cache it on the plot
  if (p._lh) return p._lh;
  const rot = Math.abs(Math.sin(p.yaw)) > 0.7;
  p._lh = rot ? { hx: p.lotD / 2, hz: p.lotW / 2 } : { hx: p.lotW / 2, hz: p.lotD / 2 };
  return p._lh;
}
