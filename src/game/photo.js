// One picture of a finished house for the result card. It is drawn by the game's own render path with
// a camera of its own (same canvas, same render targets, same shaders: nothing new on the GPU) and
// copied into a small 2D canvas before the normal frame is drawn over it.
import * as THREE from 'three';
import { insideSolid, lineHitsSolid, makeSolid } from '../world/sightline.js';
import { showOutside } from '../world/geo.js';

const ASPECT = 2; // of the picture
const MAX_WIDTH = 960; // px
const FOV = 28; // degrees, up and down
const FILL = 0.9; // the house and its front garden take up this much of the picture
const rad = Math.PI / 180;
// Where the photographer may stand: angle off the front of the house and above the ground (degrees),
// the most flattering ones first.
const TURNS = [36, -36, 28, -28, 44, -44, 20, -20, 52, -52, 12, -12];
const TILTS = [13, 17, 22, 28, 36];

// What a tree covers: [half width, from, to] at scale 1 (see foliage.js)
const CROWNS = {
  conif: [[2.6, 0.4, 4.2], [1.7, 4.2, 7], [0.8, 7, 10]],
  blob: [[0.3, 0, 2.2], [3, 2, 7.4]],
};
CROWNS.blob2 = CROWNS.blob;

function treeSolids(trees, at, reach, out) {
  for (const { x, y, z, kind, scale } of trees) {
    if (Math.hypot(x - at.x, z - at.z) > reach) continue;
    for (const [r, y0, y1] of CROWNS[kind]) out.push(makeSolid(x, y, z, 0, r * scale, -r * scale, r * scale, y0 * scale, y1 * scale));
  }
}

// A machine or a person as a row of small boxes along each of its parts, wherever its boom or arm is.
const mid = new THREE.Vector3(), size = new THREE.Vector3(), p = new THREE.Vector3();
export function partSolids(root, out) {
  root.updateWorldMatrix(true, true);
  root.traverseVisible((o) => {
    if (!o.isMesh) return;
    const { geometry: g } = o;
    if (!g.boundingBox) g.computeBoundingBox();
    g.boundingBox.getCenter(mid);
    g.boundingBox.getSize(size);
    const order = [0, 1, 2].sort((a, b) => size.getComponent(b) - size.getComponent(a));
    const long = size.getComponent(order[0]), r = size.getComponent(order[1]) / 2;
    if (!(r > 0.08)) return; // ropes and rails hide nothing
    const n = Math.min(24, Math.max(1, Math.round(long / (r * 2))));
    for (let i = 0; i < n; i++) {
      p.copy(mid).setComponent(order[0], mid.getComponent(order[0]) + ((i + 0.5) / n - 0.5) * long).applyMatrix4(o.matrixWorld);
      out.push(makeSolid(p.x, p.y, p.z, 0, r, -r, r, -r, r));
    }
  });
}

// Corners and middles of the walls and roofs that stand, in world space.
export function housePoints(plot) {
  const out = [];
  for (const s of plot.building.solids) {
    for (const z of s.z1 - s.z0 > 1 ? [s.z0, s.z1] : [(s.z0 + s.z1) / 2]) {
      const top = s.slope ? s.top - s.slope * z : s.y1;
      for (const y of s.slope ? [top] : [s.y0 + 0.15, top]) {
        for (const x of [-s.hx, 0, s.hx]) out.push(new THREE.Vector3(s.x + x * s.cos + z * s.sin, y, s.z - x * s.sin + z * s.cos));
      }
    }
  }
  return out;
}

// Everything that could stand between the camera and the building `own` at { x, z }: [{ solids, movable }]
export function obstacles(game, at, own, reach) {
  const { world } = game, fixed = [];
  treeSolids(world.trees || [], at, reach, fixed);
  for (const b of game.rig?.buildings || []) {
    if (b !== own && Math.hypot(b.x - at.x, b.z - at.z) < reach + b.r) fixed.push(...b.solids);
  }
  // lamps and sign posts
  for (const c of world.colliders) {
    if (c.box || c.tree || c.r > 0.5 || Math.hypot(c.x - at.x, c.z - at.z) > reach) continue;
    fixed.push(makeSolid(c.x, world.terrain.heightAt(c.x, c.z), c.z, 0, 0.15, -0.15, 0.15, 0, 6));
  }
  const out = [{ solids: fixed, movable: null }];
  const add = (movable, ...roots) => {
    const solids = [];
    for (const root of roots) if (root?.visible) partSolids(root, solids);
    if (solids.length) out.push({ solids, movable });
  };
  for (const v of [...game.vehicles, game.delivery, game.delivery?.tail]) {
    if (v?.root) add([v.root, ...(v.hookBlock ? [v.hookBlock, ...v.ropes, ...v.slings] : [])], v.root, v.hookBlock);
  }
  add([game.player?.group], game.player?.group);
  return out;
}

// The camera for the picture: from a front corner, everything of the house in the frame and nothing in
// front of it. -> { camera, hidden: points of the house that stay covered, inTheWay: machines that do it }
export function photoCamera(game, plot, canvasAspect = ASPECT) {
  const points = housePoints(plot), T = game.world.terrain, { W, D } = plot.design;
  const box = new THREE.Box3().setFromPoints(points), target = box.getCenter(new THREE.Vector3());
  const frame = [...points];
  for (const x of [-W / 2 - 0.8, W / 2 + 0.8]) {
    const c = plot.toWorld(x, D / 2 + 2);
    frame.push(new THREE.Vector3(c.x, T.heightAt(c.x, c.z), c.z));
  }
  const people = (game.crew?.workers || []).filter((w) => w.group.visible).map((w) => new THREE.Vector3(w.pos.x, w.pos.y + 1, w.pos.z));
  const houseR = box.getSize(size).length() / 2, blocks = obstacles(game, plot.def, plot.building, 45);
  const tv = Math.tan(FOV / 2 * rad), th = tv * ASPECT;
  const out = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(), rel = new THREE.Vector3(), eye = new THREE.Vector3();
  const near = (s) => { // could the solid touch a line from the eye to the house at all?
    const dx = target.x - eye.x, dz = target.z - eye.z, l2 = dx * dx + dz * dz;
    const t = Math.min(1, Math.max(0, ((s.x - eye.x) * dx + (s.z - eye.z) * dz) / l2));
    return Math.hypot(eye.x + dx * t - s.x, eye.z + dz * t - s.z) < houseR * t + Math.hypot(s.hx, Math.max(-s.z0, s.z1)) + 0.5;
  };
  const covered = (q) => {
    for (let i = 1; i < 12; i++) {
      const t = i / 12, y = eye.y + (q.y - eye.y) * t;
      if (T.heightAt(eye.x + (q.x - eye.x) * t, eye.z + (q.z - eye.z) * t) > y + 0.1) return true;
    }
    return false;
  };
  const inFrame = (o, closer) => {
    rel.setFromMatrixPosition(o.matrixWorld).sub(eye);
    const depth = -rel.dot(out);
    return depth > 0 && depth < closer && Math.abs(rel.dot(right)) < th * depth * 1.2 && Math.abs(rel.dot(up)) < tv * depth * 1.5;
  };
  let best = null;
  TURNS.forEach((turn, a) => TILTS.forEach((tilt, b) => {
    const yaw = plot.yaw + turn * rad, c = Math.cos(tilt * rad);
    out.set(Math.sin(yaw) * c, Math.sin(tilt * rad), Math.cos(yaw) * c);
    right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    up.crossVectors(out, right);
    // as close as the frame allows
    let d = 6;
    for (const q of frame) {
      rel.subVectors(q, target);
      const depth = rel.dot(out);
      d = Math.max(d, Math.abs(rel.dot(right)) / (th * FILL) + depth, Math.abs(rel.dot(up)) / (tv * FILL) + depth);
    }
    eye.copy(target).addScaledVector(out, d);
    // the light side of the house a little before the other one
    const lit = game.sky ? out.dot(game.sky.sunDir) : 0;
    let score = a * 0.35 + b * 0.8 - lit * 1.5, hidden = 0;
    if (eye.y < T.heightAt(eye.x, eye.z) + 1) score += 1000;
    const inTheWay = [];
    const list = blocks.map(({ solids, movable }) => ({ movable, solids: solids.filter(near) }));
    for (const { solids } of list) if (solids.some((s) => insideSolid(s, eye.x, eye.y, eye.z, 0.8))) score += 1000;
    for (const q of points) if (covered(q)) hidden++;
    score += hidden * 10;
    for (const { solids, movable } of list) {
      let n = 0;
      for (const q of points) if (solids.some((s) => lineHitsSolid(s, eye.x, eye.y, eye.z, q.x, q.y, q.z))) n++;
      if (!movable) {
        hidden += n;
        score += n * 10;
      } else if (n) {
        // better another angle, but not a view from straight above: then the machine sits this one out
        inTheWay.push(...movable);
        score += 5;
      }
      // clear of the house, but filling the foreground
      else if (movable.some((o) => o && inFrame(o, d - houseR))) score += 2.5;
    }
    // the cheering crew belongs in the picture
    for (const w of people) {
      rel.subVectors(w, target);
      const depth = d - rel.dot(out);
      if (Math.abs(rel.dot(right)) < th * depth * 0.95 && Math.abs(rel.dot(up)) < tv * depth * 0.9 && depth > 5 &&
        !plot.building.solids.some((s) => lineHitsSolid(s, eye.x, eye.y, eye.z, w.x, w.y, w.z))) score -= 0.9;
    }
    if (!best || score < best.score) best = { score, hidden, inTheWay, turn, tilt, eye: eye.clone() };
  }));
  // the picture is cut out of the middle of the canvas
  const fov = canvasAspect >= ASPECT ? FOV : 2 * Math.atan(th / canvasAspect) / rad;
  const camera = new THREE.PerspectiveCamera(fov, canvasAspect, 0.3, game.camera?.far ?? 1000);
  camera.position.copy(best.eye);
  camera.lookAt(target);
  camera.updateMatrixWorld();
  return { camera, ...best };
}

// -> a small canvas, or null when there is no picture (lost WebGL context, any error)
export function takePhoto(game, plot) {
  const { renderer: r, post, sky, world, scene, guide, mixer, crane, excavator, tutorial, cockpit } = game;
  if (game.contextLost || r.getContext().isContextLost()) return null;
  const gl = r.domElement, pit = world.terrainMaterial.userData.uPitOn;
  const was = { tone: r.toneMapping, clear: r.autoClear, shadow: r.shadowMap.autoUpdate, cockpit: post.cockpitOn, pit: pit.value };
  const off = [];
  const hide = (o) => { if (o?.visible) { o.visible = false; off.push(o); } };
  let picture = null;
  try {
    const { camera, inTheWay } = photoCamera(game, plot, gl.width / gl.height);
    [guide?.arrow, guide?.beam, guide?.parking, guide?.stand, crane?.hookMarker, mixer?.aimRing, excavator?.assist?.ring, tutorial?.marker?.group, cockpit?.root, ...inTheWay].forEach(hide);
    pit.value = 0;
    post.cockpitOn = false;
    if (game._cabShell) showOutside(game._cabShell, true);
    // light, grass and ground for this camera; the frame that follows sets them back for the game's own
    sky.update(0, new THREE.Vector3(plot.def.x, plot.slabTop, plot.def.z), camera, null);
    game.grass?.update(0, camera);
    game.updateGroundLod(camera);
    post.render(scene, camera, 0, sky.sunDir);
    if (!r.getContext().isContextLost()) {
      const w = Math.min(gl.width, gl.height * ASPECT), h = w / ASPECT;
      picture = document.createElement('canvas');
      picture.width = Math.round(Math.min(MAX_WIDTH, w));
      picture.height = Math.round(picture.width / ASPECT);
      const ctx = picture.getContext('2d', { alpha: false });
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(gl, (gl.width - w) / 2, (gl.height - h) / 2, w, h, 0, 0, picture.width, picture.height);
    }
  } catch (e) {
    console.warn('no photo of the house', e);
    picture = null;
  } finally {
    for (const o of off) o.visible = true;
    pit.value = was.pit;
    post.cockpitOn = was.cockpit;
    if (game._cabShell) showOutside(game._cabShell, false);
    r.setRenderTarget(null);
    r.toneMapping = was.tone;
    r.autoClear = was.clear;
    r.shadowMap.autoUpdate = was.shadow;
    game.updateGroundLod(game.camera);
  }
  return picture;
}
