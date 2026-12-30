// What a new step of the headquarters looks like, for the player who just paid for it. The depot is far
// from every plot and mostly behind the player, so when the shop closes the camera flies there, stands
// in front of the building as it was, the new part goes up in dust, and the camera flies back to exactly
// the view before. The valley stands still meanwhile (see Game.updatePause); any key, click, tap or
// gamepad button ends it at once and does nothing else.
import * as THREE from 'three';
import { later, listen } from '../core/session.js';
import { clamp, lerp, smoothstep } from '../core/util.js';
import { deviceInUse, PREVENT } from '../core/input.js';
import { insideSolid, lineHitsSolid, makeSolid } from '../world/sightline.js';
import { HQ_STEPS } from '../world/headquarters.js';
import { obstacles } from './photo.js';
import { t } from '../core/i18n.js';

export const FLY = 0.9; // s there, and the same back
export const BEFORE = 0.9; // s with what stood there
export const AFTER = 2.2; // s with the new part
const STAND = BEFORE + AFTER;
const FOV = 58; // degrees, as in the chase view
const BACK = 1.06; // the camera drifts in from this much further out
const RISE = 0.2; // how high the flight goes, as a share of its length
const DUST = [0.74, 0.69, 0.6];
const rad = Math.PI / 180;
// Where the camera may stand: angle off the front and above the ground (degrees), the best ones first.
const TURNS = [26, -26, 18, -18, 34, -34, 10, -10, 42, -42, 0, 50, -50];
const TILTS = [9, 13, 18, 24, 32];
// The part of the picture that is left for the building (-1..1), above the caption.
const SIDE = 0.93, TOP = 0.92;
const bottom = (aspect) => (aspect < 0.9 ? 0.48 : 0.46);

// The camera for the building with all of it in the picture and nothing in front, whatever is parked
// around it. -> { eye, quat, out, dist, inTheWay: what has to be hidden for that, hidden: points still covered }
export function hqCamera(game, from, to, aspect) {
  const { world } = game, { hq } = world, T = world.terrain, points = [...(from ? [] : hq.outline(0)), ...hq.outline(to)]; // every step but the first adds to the one before
  const target = new THREE.Box3().setFromPoints(points).getCenter(new THREE.Vector3());
  const blocks = obstacles(game, target, hq.building, 48), apron = hq.apron();
  // the depot's sheds, fences and huts
  for (const c of world.colliders) {
    if (c.tree || (!c.box && c.r <= 0.5) || hq.solids.includes(c) || Math.hypot(c.x - target.x, c.z - target.z) > 48) continue;
    blocks[0].solids.push(makeSolid(c.x, T.heightAt(c.x, c.z), c.z, c.yaw || 0, c.hx || c.r, -(c.hz || c.r), c.hz || c.r, 0, c.top ?? 2.4));
  }
  const tv = Math.tan(FOV / 2 * rad), X = tv * aspect * SIDE, Y1 = tv * TOP, Y0 = tv * bottom(aspect);
  const out = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(), rel = new THREE.Vector3(), eye = new THREE.Vector3();
  const aside = (turn, tilt) => {
    const yaw = Math.PI + turn * rad, c = Math.cos(tilt * rad);
    return out.set(Math.sin(yaw) * c, Math.sin(tilt * rad), Math.cos(yaw) * c);
  };
  // the best angles first, the lit side a little before the other, so the search is mostly over at once
  const angles = TURNS.flatMap((turn, a) => TILTS.map((tilt, b) => ({ turn, tilt, base: a * 0.35 + b * 0.6 - (game.sky ? aside(turn, tilt).dot(game.sky.sunDir) : 0) * 1.5 }))).sort((a, b) => a.base - b.base);
  let best = null;
  for (const { turn, tilt, base } of angles) {
    if (best && best.score <= base) break;
    const yaw = Math.PI + turn * rad;
    aside(turn, tilt);
    right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    up.crossVectors(out, right);
    // as close as the four edges allow, and moved sideways and up to where they all fit
    let l = -Infinity, r = -Infinity, hi = -Infinity, lo = -Infinity;
    for (const q of points) {
      rel.subVectors(q, target);
      const x = rel.dot(right), y = rel.dot(up), o = rel.dot(out);
      r = Math.max(r, x + X * o);
      l = Math.max(l, X * o - x);
      hi = Math.max(hi, y + Y1 * o);
      lo = Math.max(lo, Y0 * o - y);
    }
    const dist = Math.max((l + r) / (2 * X), (hi + lo) / (Y1 + Y0));
    eye.copy(target).addScaledVector(out, dist).addScaledVector(right, (r - l) / 2).addScaledVector(up, (hi - Y1 * dist + Y0 * dist - lo) / 2);
    let score = base, hidden = 0;
    if (eye.y < T.heightAt(eye.x, eye.z) + 1.2) score += 1000;
    const inTheWay = [];
    for (const { solids, movable } of blocks) {
      if (solids.some((s) => insideSolid(s, eye.x, eye.y, eye.z, 1))) score += movable ? 5 : 1000;
      const covers = (q) => solids.some((s) => lineHitsSolid(s, eye.x, eye.y, eye.z, q.x, q.y, q.z)), n = points.filter(covers).length;
      score += apron.filter(covers).length * 0.7; // a clear foreground, where there is one
      if (!n) continue;
      if (movable) {
        inTheWay.push(...movable); // better another angle, else that machine sits this one out
        score += 5;
      } else {
        hidden += n;
        score += n * 10;
      }
    }
    if (!best || score < best.score) best = { score, hidden, inTheWay, turn, tilt, dist, eye: eye.clone(), out: out.clone() };
  }
  const look = new THREE.Matrix4().lookAt(best.eye, rel.copy(best.eye).sub(best.out), THREE.Object3D.DEFAULT_UP);
  return { ...best, quat: new THREE.Quaternion().setFromRotationMatrix(look) };
}

export class HqShow {
  constructor(game) {
    this.game = game;
    this.on = false;
    this.from = null; // the step before the first purchase of this visit to the shop
    this.told = 0; // up to which step the show has named what was built
    this.time = 0;
    this.was = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), up: new THREE.Vector3(), fov: FOV };
    this._p = new THREE.Vector3();
    this.off = []; // hidden while the show runs
    const el = this.el = document.createElement('div');
    el.className = 'hqs';
    el.innerHTML = '<div class="hqs-tx"><b></b><span role="status"></span><em></em></div>';
    document.body.appendChild(el);
    [this.title, this.text, this.skip] = ['b', 'span', 'em'].map((s) => el.querySelector(s));
    // before anything else hears of it, and nothing else does
    const stop = (e) => { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); };
    listen(window, 'keydown', (e) => {
      if (!this.on) return;
      if (PREVENT.has(e.code) || e.code === 'Enter') e.preventDefault();
      e.stopImmediatePropagation();
      if (!e.repeat) this.end();
    }, true);
    listen(window, 'pointerdown', (e) => {
      this.swallow = this.on; // the click that belongs to this press must not reach a button below
      if (!this.on) return;
      stop(e);
      this.game.audio?.unlock?.();
      this.end();
    }, true);
    for (const type of ['pointerup', 'pointercancel', 'click']) listen(window, type, (e) => {
      if (!this.swallow) return;
      stop(e);
      if (type === 'click') this.swallow = false;
      else later(() => { this.swallow = false; }, 300); // a finger that slid brings no click
    }, true);
  }

  // A step was bought in the shop; the show waits until that closes.
  bought(before) {
    this.from ??= before;
  }

  // The work comes first: nothing may hang in the air, or change hands, while the player looks away.
  get free() {
    const g = this.game;
    return !(g.crane?.load || g.handovers?.length || g.adPending || g.adPaused || g.delivery?.state === 'unloading'
      || g.switching || g.moving || g.contextLost || g.inactive || g.debugCam);
  }

  // The last menu has just closed. -> does the show begin?
  begin() {
    const { from, game: g } = this, to = g.meta?.hq;
    this.from = null;
    if (from === null || this.on || !(to > from)) return false;
    if (!this.free) {
      this.dust(from, to);
      return false;
    }
    const { camera: cam, world, guide } = g;
    Object.assign(this, { on: true, start: from, to, built: false, time: 0, began: g.last || 0 });
    // out of a cab it is a cut as well: a flight would go through its walls
    this.fly = g.rig?.mode === 'cab' || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : FLY;
    this.was.pos.copy(cam.position);
    this.was.quat.copy(cam.quaternion);
    this.was.up.copy(cam.up);
    this.was.fov = cam.fov;
    world.hq.set(from);
    this.aim();
    for (const o of [guide?.arrow, guide?.beam, guide?.parking, guide?.stand, g.crane?.hookMarker, g.mixer?.aimRing, g.excavator?.assist?.ring, g.tutorial?.marker?.group]) this.hide(o);
    g.hud?.holdToasts?.();
    document.activeElement?.blur?.();
    this.title.textContent = this.text.textContent = '';
    const device = deviceInUse(g);
    this.skip.textContent = device === 'touch' ? t('Tap to skip') : device === 'gamepad' ? t('Press any button to skip') : t('Press any key to skip');
    document.body.classList.add('hq-show');
    this.place(cam);
    return true;
  }

  hide(o) {
    if (!o?.visible) return;
    o.visible = false;
    this.off.push(o);
  }

  // Choose the place in front of the building (again when the screen is turned).
  aim() {
    this.aspect = this.game.camera.aspect;
    this.shot = hqCamera(this.game, this.start, this.to, this.aspect);
    this.shot.inTheWay.forEach((o) => this.hide(o));
  }

  // where light and shadows are needed: at the building, or still at the machine (null)
  get focus() {
    return this.on && this.away > 0.5 ? this.game.world.hq.group.position : null;
  }

  // Once per frame, before anything else happens in it.
  update(dt) {
    if (this.game.input?.padPressed) return this.end();
    this.time += dt;
    if (!this.built && this.time >= this.fly + BEFORE - 1e-6) this.build();
    if (this.time >= this.fly * 2 + STAND - 1e-6) this.end();
  }

  build() {
    const { start, to, game: g } = this;
    this.built = true;
    g.world.hq.set(to);
    this.dust(start, to);
    g.audio?.play('placed');
    g.audio?.play('stageDone', { volume: 0.8 });
    this.title.textContent = HQ_STEPS.slice(start, to).map((s) => t(s.title)).join(' · ');
    this.text.textContent = t('Your headquarters at the depot has grown');
    this.title.classList.toggle('many', to - start > 2);
    this.told = to;
  }

  dust(from, to) {
    const { hq } = this.game.world;
    for (let step = from + 1; step <= to; step++) {
      for (const [x, y, z] of hq.spots(step)) this.game.dirt.puff(x, y, z, 5, 2.1, DUST, 0.26, 0.7, false, 1.2);
    }
  }

  place(cam) {
    if (cam.aspect !== this.aspect) this.aim();
    const { was, shot, fly, time } = this, p = cam.position;
    const stood = clamp(time - fly, 0, STAND), k = fly ? Math.min(time / fly, (fly * 2 + STAND - time) / fly) : 1;
    const go = this.away = k >= 1 ? 1 : smoothstep(0, 1, k);
    const back = fly ? lerp(BACK, 1, smoothstep(0, STAND, stood)) - 1 : 0;
    this._p.copy(shot.eye).addScaledVector(shot.out, back * shot.dist);
    p.lerpVectors(was.pos, this._p, go);
    if (go > 0 && go < 1) {
      // up and over: steep at both ends, so it clears the trees and roofs around a plot
      p.y += Math.hypot(this._p.x - was.pos.x, this._p.z - was.pos.z) * RISE * (1 - Math.abs(2 * go - 1) ** 3);
      p.y = Math.max(p.y, Math.min(was.pos.y, this.game.world.terrain.heightAt(p.x, p.z) + 1.5));
    }
    cam.quaternion.slerpQuaternions(was.quat, shot.quat, go);
    this.fov = lerp(was.fov, FOV, go);
    cam.updateMatrixWorld();
  }

  end() {
    if (!this.on) return;
    const { game: g, was } = this, { camera: cam, rig } = g;
    this.on = false;
    if (!this.built) g.world.hq.set(this.to);
    for (const o of this.off) o.visible = true;
    this.off.length = 0;
    cam.position.copy(was.pos);
    cam.quaternion.copy(was.quat);
    cam.up.copy(was.up);
    cam.fov = was.fov;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    if (rig) rig.lastLook += (g.last || 0) - this.began; // the player's own view is left alone as long as before
    document.body.classList.remove('hq-show');
    g.hud?.releaseToasts?.();
    g.updateGroundLod?.(cam);
    g.updatePause();
    g.input?.holdOff?.();
  }
}
