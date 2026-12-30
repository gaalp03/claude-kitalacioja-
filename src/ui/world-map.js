// The full-screen map of the valley. The ground, roads, woods, houses and plots are painted from the
// world's own data (map-art.js); on top lie the markers: plots with their progress, yards, machines, the
// current job, the waypoint and the player. The game stands still while it is open and nothing of the 3D
// view is drawn behind it.
//
// Mouse: drag, wheel, click. Touch: drag, pinch, tap. Keys: WASD / arrows, + -, Enter. Gamepad: left stick,
// triggers, D-pad from place to place, A.
import * as L from '../world/layout.js';
import { listen } from '../core/session.js';
import { clamp, formatMoney } from '../core/util.js';
import { deviceInUse } from '../core/input.js';
import { placementScore } from '../game/placement-score.js';
import { lookFor } from '../world/looks.js';
import { t, tk } from '../core/i18n.js';
import { ICON, keycap, mouse, pad } from './glyphs.js';
import { paintGround, paintHills, drawValley } from './map-art.js';

const VIEW = 104; // m from the middle of the valley to the edge of the first view
const ZOOM = 7; // the closest view, times the first one
const STEP = 1.5; // one press of + or -
const TAP = 8; // px a click or tap may slide
const SNAP = 26; // px around the crosshair in which it takes hold of a place
const PAN = 620; // px/s with keys or a stick
const TILT = 0.2; // of a stick, before it moves the map

export const PLACE_NAMES = { excavator: tk('Excavator'), truck: tk('Dump Truck'), mixer: tk('Mixer'), crane: tk('Crane') };
const MACHINE = {
  excavator: '<path d="M4 17h11v3H4zM6 12h7v4H6zM11 11l5-6 4 3-1 1-3-1-3 5zM18 9l3 5-4 1z"/>',
  truck: '<path d="M2 7h12v9H2zM14 10h4l3 3.5V16h-7z"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  mixer: '<ellipse cx="9" cy="10.5" rx="7" ry="4.6"/><path d="M15 9h4l3 4v3H2v-1.6h13z"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  crane: '<path d="M2 14h18v3H2zM7 10h5v4H7zM9 11L20 3l1 1-10 8zM19.5 4v6h-1V4z"/><circle cx="6" cy="18.5" r="2"/><circle cx="16" cy="18.5" r="2"/>',
};
const svg = (d) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`;
const ART = {
  depot: svg('<path d="M2 10l10-6 10 6v11h-3v-9H5v9H2zM7 14h10v2H7zM7 18h10v3H7z"/>'),
  plant: svg('<path d="M4 3h8v9l-2.5 4h-3L4 12zM6.8 17h2.4v4H6.8zM14 9h6v12h-6zM15.5 5h3v3h-3z"/>'),
  spoil: svg('<path d="M1.5 20L8 9l3.5 5L15 8l7.5 12z"/>'),
  quarry: svg('<circle cx="7" cy="16.5" r="4"/><circle cx="16.5" cy="16.5" r="4.4"/><circle cx="12" cy="8.5" r="4.2"/>'),
  gravel: svg('<path d="M12 2l10 10-10 10L2 12z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="9" cy="14" r="2.300"/><circle cx="15" cy="14" r="2.300"/><circle cx="12" cy="9.500" r="2.300"/>'),
  holes: svg('<path d="M12 2l10 10-10 10L2 12z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 14.500a3 3 0 0 1 6 0 3 3 0 0 1 6 0z"/>'),
  drop: svg('<path d="M10.4 2h3.2v6.5H18L12 15 6 8.500h4.400zM3 16h3v3h12v-3h3v6H3z"/>'),
  job: svg('<path d="M10 3h4l-.7 11h-2.600zM12 16.200a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.600z"/>'),
  nav: svg('<path d="M6 2h2.200v20H6zM9.5 3.500h10L16.8 8l2.7 4.500h-10z"/>'),
  you: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7.5 19L12 16.8 4.5 21z" fill="#fff" stroke="#14181d" stroke-width="1.8" stroke-linejoin="round"/></svg>',
};
const DPAD = svg('<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>').replace('<svg', '<svg class="wm-dpad"');
for (const type in MACHINE) ART[type] = svg(MACHINE[type]);
ART.delivery = ART.truck;

// How far a plot has come, 0 to 1: pit and spoil, slab, prefab parts, finishing.
export function plotProgress(p) {
  const parts = p.phases.reduce((n, phase) => n + phase.elements.length, 0);
  const set = p.elements.filter((el) => el.state === 'placed').length;
  const built = parts ? set / parts : 1;
  switch (p.state) {
    case 'locked': return 0;
    case 'dig': return 0.15 * clamp(p.dug / p.digTarget, 0, 1) + 0.15 * clamp(p.spoil / p.spoilTarget, 0, 1);
    case 'pour': return 0.3 + 0.15 * clamp(p.poured / p.pourTarget, 0, 1);
    case 'cure': return 0.45;
    case 'finish': return 0.97;
    case 'done': return 1;
  }
  return 0.47 + 0.5 * built; // parts on the way or going up
}

// Everything worth a marker. `reach`: how close counts as being there.
export function mapPlaces(g) {
  const Z = L.ZONES, J = g.jobs, out = [];
  for (const p of J.plots) out.push({ id: 'plot-' + p.id, kind: 'plot', plot: p, x: p.def.x, z: p.def.z, label: p.def.name, reach: 9, rank: p === J.plot ? 1 : 4 });
  out.push(
    { id: 'spoil', kind: 'spoil', x: Z.spoil.x, z: Z.spoil.z, label: tk('Spoil Yard'), reach: 16, rank: 2, text: tk('Tip your spoil here') },
    { id: 'plant', kind: 'plant', x: L.PLANT_BAY.x, z: L.PLANT_BAY.z, label: tk('Concrete Plant'), reach: 5, rank: 2, text: tk('Load concrete under the chute') },
    { id: 'depot', kind: 'depot', x: Z.depot.x, z: Z.depot.z, label: tk('Depot'), reach: 12, rank: 3, text: tk('Workshop, office and parking') },
    { id: 'quarry', kind: 'quarry', x: Z.quarry.x, z: Z.quarry.z, label: tk('Gravel Pit'), reach: 12, rank: 3, text: J.gravel?.open ? tk('Load gravel for the driveway under the chute') : tk('Gravel and sand') },
  );
  const p = J.plot;
  if (p && p.state !== 'finish') { // where the flatbed drops the parts, beside the house
    const at = p.toWorld(-(p.design.W / 2 + p.def.lotW / 2 + 0.6) / 2, 0); // as in Plot.prepareElements()
    out.push({ id: 'drop', kind: 'drop', x: at.x, z: at.z, label: tk('Delivery point'), reach: 5, rank: 6, text: tk('Wall and roof parts are dropped here') });
  }
  if (J.gravel?.open) out.push({ id: 'gravel', kind: 'gravel', x: J.gravel.spot.x, z: J.gravel.spot.z, label: tk('Gravel for the driveway'), reach: 6, rank: 3, text: tk('Tip a load from the Gravel Pit here') });
  const holes = J.potholes;
  if (holes?.open) {
    const [, at] = holes.holes;
    out.push({ id: 'holes', kind: 'holes', x: at.x, z: at.z, label: tk('Potholes'), reach: 9, rank: 3, text: tk('Fill them with concrete left in the drum') });
  }
  for (const v of g.vehicles) if (v !== g.active) out.push({ id: v.type, kind: v.type, vehicle: v, x: v.pos.x, z: v.pos.z, label: PLACE_NAMES[v.type] || v.name, reach: 5, rank: 5 });
  const d = g.delivery;
  if (d?.root?.visible) out.push({ id: 'delivery', kind: 'delivery', vehicle: d, x: d.pos.x, z: d.pos.z, label: tk('Delivery truck'), reach: 7, rank: 3 });
  return out;
}

// Markers that would lie on each other make room: each keeps as close to its place as it can. The heavier
// one (`w`) moves less. Works on `px`, `py` with the radius `r`.
// (in a tight spot the heavy ones give way like the light ones after a while)
export function spread(list, gap = 3) {
  for (let pass = 0; pass < 200; pass++) {
    let moved = false;
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j], need = a.r + b.r + gap;
      let dx = b.px - a.px, dy = b.py - a.py, d = Math.hypot(dx, dy);
      if (d >= need - 0.05) continue;
      if (d < 0.5) { const turn = (i * 7 + j * 3) * 0.7; dx = Math.cos(turn); dy = Math.sin(turn); d = 1; } // on the same spot
      const push = Math.max(0, need - Math.hypot(b.px - a.px, b.py - a.py)), even = pass > 20, wa = even ? Math.max(1, a.w / 1000) : a.w, wb = even ? Math.max(1, b.w / 1000) : b.w, sum = wa + wb;
      a.px -= dx / d * push * wb / sum; a.py -= dy / d * push * wb / sum;
      b.px += dx / d * push * wa / sum; b.py += dy / d * push * wa / sum;
      moved = true;
    }
    if (!moved) break;
  }
  return list;
}

const canvasFit = (c, w, h, dpr) => {
  const W = Math.round(w * dpr), H = Math.round(h * dpr);
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
};

export class WorldMap {
  constructor(game) {
    this.game = game;
    this.isOpen = false;
    this.art = { ground: null, hills: null, version: -1 };
    this.x = this.z = 0; // the place in the middle of the free area
    this.fit = this.s = 3; // px per metre: whole valley, now
    this.selected = null;
    this.keys = new Set();
    this.pointers = new Map();
    this.padWas = [];
    this.cross = false; // the crosshair is in use (keys or gamepad)
    this.marks = new Map(); // id -> element
    this.build();
  }

  build() {
    const el = document.createElement('div');
    el.className = 'wmap';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'wm-title');
    el.innerHTML = `
      <canvas class="wm-base"></canvas>
      <canvas class="wm-lines"></canvas>
      <div class="wm-marks"></div>
      <div class="wm-cross" aria-hidden="true"></div>
      <div class="wm-top">
        <div class="wm-head"><b id="wm-title">${t('Valley map')}</b><span class="wm-sub"></span></div>
        <div class="wm-hint"></div>
        <button class="wm-btn" id="wm-key" aria-expanded="false" aria-controls="wm-legend">${svg('<circle cx="5" cy="6" r="2.4"/><circle cx="5" cy="12" r="2.4"/><circle cx="5" cy="18" r="2.4"/><path d="M10 4.8h11v2.4H10zM10 10.8h11v2.4H10zM10 16.8h11v2.4H10z"/>')}<span>${t('Legend')}</span></button>
        <button class="modal-close wm-close" id="wm-close" aria-label="${t('Close')}"><b></b><i aria-hidden="true">×</i></button>
      </div>
      <div class="wm-legend" id="wm-legend">${this.legendHtml()}</div>
      <div class="wm-tools">
        <button class="ibtn" id="wm-in" title="${t('Zoom in')}" aria-label="${t('Zoom in')}">${svg('<path d="M10.5 4h3v6.500H20v3h-6.500V20h-3v-6.500H4v-3h6.500z"/>')}</button>
        <button class="ibtn" id="wm-out" title="${t('Zoom out')}" aria-label="${t('Zoom out')}">${svg('<path d="M4 10.500h16v3H4z"/>')}</button>
        <button class="ibtn" id="wm-me" title="${t('My position')}" aria-label="${t('My position')}">${ICON.target}</button>
      </div>
      <div class="wm-scale" aria-hidden="true"><b>N</b>${svg('<path d="M12 2l5 11h-3.500v9h-3v-9H7z"/>')}<span><i></i><em></em></span></div>
      <div class="wm-card" aria-live="polite"></div>`;
    document.body.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.el = el;
    this.base = q('.wm-base');
    this.lines = q('.wm-lines');
    this.marksEl = q('.wm-marks');
    this.crossEl = q('.wm-cross');
    this.legendEl = q('.wm-legend');
    this.legendBtn = q('#wm-key');
    this.cardEl = q('.wm-card');
    this.subEl = q('.wm-sub');
    this.hintEl = q('.wm-hint');
    this.closeKey = q('#wm-close').querySelector('b');
    this.scaleEl = q('.wm-scale');
    this.scaleBar = this.scaleEl.querySelector('i');
    this.scaleText = this.scaleEl.querySelector('em');
    q('#wm-close').onclick = () => this.close();
    this.legendBtn.onclick = () => this.showLegend(!this.legendOn);
    q('#wm-in').onclick = () => this.zoomBy(STEP);
    q('#wm-out').onclick = () => this.zoomBy(1 / STEP);
    q('#wm-me').onclick = () => this.toPlayer();
    this.bindPointers();
    listen(window, 'keydown', (e) => this.onKey(e));
    listen(window, 'keyup', (e) => this.keys.delete(e.code));
    listen(window, 'blur', () => this.letGo());
    listen(window, 'resize', () => { if (this.isOpen) this.layout(true); });
  }

  legendHtml() {
    const row = (cls, icon, text) => `<div class="wl"><i class="wm-ic ${cls}">${icon}</i><span>${text}</span></div>`;
    const area = (cls, text) => `<div class="wl"><i class="wl-a ${cls}"></i><span>${text}</span></div>`;
    return `<div class="wl-g">
        ${row('you', ART.you, t('You, facing this way'))}
        ${row('job', ART.job, t('Current job'))}
        ${row('nav', ART.nav, t('Your waypoint'))}
        ${row('machine', ART.excavator, t('Your machines'))}
        ${row('delivery', ART.delivery, t('Delivery truck'))}
        ${row('drop', ART.drop, t('Delivery point'))}
        ${row('holes', ART.holes, t('Potholes'))}
        ${row('gravel', ART.gravel, t('Gravel for the driveway'))}
        ${row('spoil', ART.spoil, t('Spoil Yard'))}
        ${row('plant', ART.plant, t('Concrete Plant'))}
        ${row('depot', ART.depot, t('Depot'))}
        ${row('quarry', ART.quarry, t('Gravel Pit'))}
      </div><div class="wl-g">
        ${row('plot now', 'A', t('Plot under construction'))}
        ${row('plot', 'B', t('Planned plot'))}
        ${row('plot done', 'C', t('Finished house'))}
        ${area('road', t('Road'))}
        ${area('track', t('Gravel track'))}
        ${area('wood', t('Woods and hills'))}
        ${area('home', t('Neighbour'))}
        ${area('soil', t('Dug ground'))}
      </div>`;
  }

  // ---------- open and close ----------
  // back: what to show again afterwards (the pause menu), else the game goes on
  open(back = null) {
    const g = this.game, M = g.menus;
    if (this.isOpen || M.payoutPending || g.adPending || (M.open && !back)) return false;
    this.back = back;
    this.isOpen = true;
    M.cover('map');
    this.paint();
    this.places = [];
    this.drawn = ''; // what the painted picture shows
    this.selected = null;
    this.cross = false;
    this.padWas = g.input.pad.buttons.slice(); // a button still held from the game does nothing here
    this.el.classList.add('show');
    this.device = null;
    const look = lookFor(g.jobs.cycle), built = g.jobs.plots.filter((p) => p.state === 'done').length;
    this.subEl.textContent = `${t(look.title)} · ${t('{a} / {b} houses built', { a: built, b: g.jobs.plots.length })}`;
    this.showLegend(window.innerWidth >= 860 && window.innerHeight >= 480);
    this.x = this.z = 0;
    this.layout(false);
    this.s = this.fit;
    const p = g.jobs.plot;
    this.select(p ? 'plot-' + p.id : null);
    this.update(0);
    return true;
  }

  close() {
    if (!this.isOpen) return;
    const { game: g, back } = this;
    this.letGo();
    this.isOpen = false;
    this.back = null;
    this.el.classList.remove('show');
    g.menus.uncover(back);
    if (!back) g.input.holdOff(); // triggers and bumpers that zoomed must not drive off
  }

  letGo() {
    this.keys.clear();
    for (const id of this.pointers.keys()) if (this.lines.hasPointerCapture?.(id)) this.lines.releasePointerCapture(id);
    this.pointers.clear();
    this.el.classList.remove('drag');
  }

  // The ground changes with every scoop: painted again when it did.
  paint() {
    const { world } = this.game, a = this.art;
    a.hills ||= paintHills(world);
    if (a.version === world.terrain.version) return;
    a.version = world.terrain.version;
    a.ground = paintGround(world);
  }

  showLegend(on) {
    this.legendOn = on;
    this.el.classList.toggle('legend', on);
    this.legendBtn.setAttribute('aria-expanded', String(on));
  }

  // ---------- view ----------
  layout(keep) {
    const W = this.w = window.innerWidth, H = this.h = window.innerHeight, up = H > W;
    this.up = up;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasFit(this.base, W, H, this.dpr);
    canvasFit(this.lines, W, H, this.dpr);
    // the panels lie beside the valley on a wide screen, above and below it on an upright one
    const top = this.el.querySelector('.wm-top').offsetHeight || 48, low = up ? this.cardEl.offsetHeight || 130 : 0;
    this.cx = W / 2;
    this.cy = (top + H - low) / 2;
    const zoom = this.s / this.fit;
    this.fit = Math.min(W - 12, H - top - low - 12) / (VIEW * 2);
    if (keep) this.s = this.fit * zoom;
    this.clampView();
    this.dirty = true;
  }

  sx(x) { return this.cx + (x - this.x) * this.s; }
  sy(z) { return this.cy + (z - this.z) * this.s; }
  wx(px) { return this.x + (px - this.cx) / this.s; }
  wz(py) { return this.z + (py - this.cy) / this.s; }

  clampView() {
    this.s = clamp(this.s, this.fit, this.fit * ZOOM);
    this.x = clamp(this.x, -L.BOUND, L.BOUND);
    this.z = clamp(this.z, -L.BOUND, L.BOUND);
    this.dirty = true;
  }

  // keeps what lies under px, py in its place
  zoomBy(k, px = this.cx, py = this.cy) {
    const x = this.wx(px), z = this.wz(py);
    this.s = clamp(this.s * k, this.fit, this.fit * ZOOM);
    this.x = x - (px - this.cx) / this.s;
    this.z = z - (py - this.cy) / this.s;
    this.clampView();
  }

  pan(dx, dy) {
    this.x -= dx / this.s;
    this.z -= dy / this.s;
    this.clampView();
  }

  centre(x, z, zoom = 0) {
    this.x = x;
    this.z = z;
    if (zoom) this.s = Math.max(this.s, this.fit * zoom);
    this.clampView();
  }

  toPlayer() {
    const { pos } = this.game.focusInfo();
    this.centre(pos.x, pos.z, 2.4);
  }

  // ---------- mouse and touch ----------
  bindPointers() {
    const c = this.lines, P = this.pointers;
    const pinch = () => {
      const [a, b] = P.values();
      return b && { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)) };
    };
    const down = (e) => {
      if (!this.isOpen || (e.pointerType === 'mouse' && e.button)) return;
      e.preventDefault();
      try { c.setPointerCapture(e.pointerId); } catch { return; }
      P.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: P.size ? Infinity : 0, panned: P.size > 0 });
      if (P.size > 1) for (const p of P.values()) { p.moved = Infinity; p.panned = true; } // a pinch is no tap
      this.cross = false;
      this.el.classList.add('drag');
    };
    const move = (e) => {
      const p = P.get(e.pointerId);
      if (!p) return;
      const { x, y } = p;
      const spread0 = pinch();
      p.x = e.clientX;
      p.y = e.clientY;
      if (P.size === 1) {
        p.moved = Math.max(p.moved, Math.hypot(p.x - p.x0, p.y - p.y0));
        if (p.moved > TAP) {
          this.pan(p.x - (p.panned ? x : p.x0), p.y - (p.panned ? y : p.y0));
          p.panned = true;
        }
      } else if (P.size === 2) { // both fingers keep hold of the ground under them
        const now = pinch();
        this.pan(now.x - spread0.x, now.y - spread0.y);
        this.zoomBy(now.d / spread0.d, now.x, now.y);
      }
    };
    const up = (e) => {
      const p = P.get(e.pointerId);
      if (!p) return;
      P.delete(e.pointerId);
      if (!P.size) this.el.classList.remove('drag');
      if (e.type === 'pointerup' && p.moved <= TAP) this.pick(e.clientX, e.clientY);
    };
    listen(c, 'pointerdown', down);
    listen(c, 'pointermove', move);
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(c, type, up);
    listen(this.el, 'wheel', (e) => {
      e.stopPropagation();
      if (e.target.closest('.wm-legend')) return;
      e.preventDefault();
      this.zoomBy(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * 0.0022), e.clientX, e.clientY);
    }, { passive: false });
    listen(this.el, 'contextmenu', (e) => e.preventDefault());
    listen(this.el, 'pointerdown', (e) => e.stopPropagation());
  }

  // ---------- keys and gamepad ----------
  onKey(e) {
    if (!this.isOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    const { code } = e, onButton = document.activeElement?.tagName === 'BUTTON' && this.el.contains(document.activeElement);
    if (/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(code)) {
      e.preventDefault();
      this.keys.add(code);
      this.cross = true;
    } else if (code === 'Equal' || code === 'NumpadAdd' || e.key === '+') this.zoomBy(STEP);
    else if (code === 'Minus' || code === 'NumpadSubtract' || e.key === '-') this.zoomBy(1 / STEP);
    else if ((code === 'Enter' || code === 'Space') && !onButton && !e.repeat) { e.preventDefault(); this.confirm(); }
    else if (code === 'KeyL' && !e.repeat) this.showLegend(!this.legendOn);
    else if ((code === 'KeyC' || code === 'Home') && !e.repeat) this.toPlayer();
  }

  steer(dt) {
    const { pad: P } = this.game.input, K = this.keys, on = (a, b) => (K.has(a) || K.has(b) ? 1 : 0);
    let x = on('ArrowRight', 'KeyD') - on('ArrowLeft', 'KeyA'), y = on('ArrowDown', 'KeyS') - on('ArrowUp', 'KeyW');
    const [lx = 0, ly = 0, , ry = 0] = P.axes, was = this.padWas, B = P.buttons;
    if (P.connected && Math.hypot(lx, ly) > TILT) { x += lx; y += ly; this.cross = true; }
    if (x || y) this.pan(-x * PAN * dt, -y * PAN * dt);
    const hit = (i) => B[i] && !was[i];
    let zoom = 0;
    if (P.connected) {
      zoom = (B[7] || B[5] ? 1 : 0) - (B[6] || B[4] ? 1 : 0);
      if (Math.abs(ry) > TILT) zoom -= ry;
      if (hit(2)) this.showLegend(!this.legendOn);
      if (hit(3)) this.toPlayer();
      for (const [i, dx, dy] of [[12, 0, -1], [13, 0, 1], [14, -1, 0], [15, 1, 0]]) if (hit(i)) this.hop(dx, dy);
      if (hit(0)) this.confirm();
    }
    if (zoom) this.zoomBy(Math.exp(zoom * dt * 1.8));
    for (let i = 0; i < 16; i++) was[i] = !!B[i];
    if (x || y) this.aim();
  }

  // the crosshair takes hold of a place close by, else of the ground under it
  aim() {
    let best = null, bd = SNAP;
    for (const p of this.places) {
      const d = Math.hypot(p.px - this.cx, p.py - this.cy);
      if (d < bd) { bd = d; best = p; }
    }
    if (best) this.select(best.id);
    else this.selectPoint(this.x, this.z);
  }

  // D-pad: the next place in that direction
  hop(dx, dy) {
    const from = this.current() || { x: this.x, z: this.z };
    let best = null, score = Infinity;
    for (const p of this.places) {
      const x = p.x - from.x, z = p.z - from.z, along = x * dx + z * dy, off = Math.abs(x * dy) + Math.abs(z * dx);
      if (p.id === this.selected?.id || along < 1 || off > along * 1.6) continue;
      if (along + off * 1.8 < score) { score = along + off * 1.8; best = p; }
    }
    if (!best) return;
    this.cross = true;
    this.centre(best.x, best.z, 1.6);
    this.select(best.id);
    this.game.audio?.play('uiTick');
  }

  // ---------- choosing a place ----------
  pick(px, py) {
    const x = this.wx(px), z = this.wz(py);
    this.game.audio?.play('uiTick');
    this.selectPoint(x, z);
  }

  selectPoint(x, z) {
    const m = L.BOUND - 3;
    this.selected = { id: 'point', kind: 'point', x: clamp(x, -m, m), z: clamp(z, -m, m), label: tk('Waypoint'), reach: 5 };
    this.dirty = true;
  }

  select(id) {
    this.selected = id ? { id } : null;
    this.dirty = true;
  }

  // the chosen place as it is now
  current() {
    const s = this.selected;
    if (!s) return null;
    return s.kind === 'point' ? s : this.places.find((p) => p.id === s.id) || null;
  }

  isSet(p) {
    const s = this.game.nav.spot;
    return !!s && !!p && s.id === p.id && (p.id !== 'point' || Math.hypot(s.x - p.x, s.z - p.z) < 0.5);
  }

  // set the waypoint at the chosen place, or take it away again
  confirm() {
    const p = this.current(), { nav, audio } = this.game;
    if (!p) return;
    if (this.isSet(p)) {
      nav.clear();
      audio?.play('uiClick');
    } else {
      nav.set(p);
      audio?.play('uiConfirm', { volume: 0.7 });
    }
    this.dirty = true;
  }

  // ---------- per frame while open ----------
  update(dt) {
    if (!this.isOpen) return;
    this.steer(dt);
    const device = deviceInUse(this.game), key = device + this.game.input.labelVersion;
    if (key !== this.device) { this.device = key; this.drawHints(device); }
    this.el.classList.toggle('cross', this.cross);
    if (!this.dirty) return;
    this.dirty = false;
    this.places = mapPlaces(this.game);
    this.drawCard();
    if (this.drawn !== `${this.x} ${this.z} ${this.s} ${this.cx} ${this.cy} ${this.w} ${this.h}`) this.drawBase();
    this.placeMarks();
    this.drawLines();
    if (this.up && this.cardEl.offsetHeight !== this._cardH) { // another card height moves the map's middle
      this._cardH = this.cardEl.offsetHeight;
      this.layout(true);
    }
  }

  drawBase() {
    const { game: g, dpr, s } = this, ctx = this.base.getContext('2d');
    this.drawn = `${this.x} ${this.z} ${s} ${this.cx} ${this.cy} ${this.w} ${this.h}`;
    const view = { x0: this.wx(0), z0: this.wz(0), x1: this.wx(this.w), z1: this.wz(this.h) };
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#4c6b3c';
    ctx.fillRect(0, 0, this.base.width, this.base.height);
    ctx.setTransform(s * dpr, 0, 0, s * dpr, this.sx(0) * dpr, this.sy(0) * dpr);
    drawValley(ctx, g.world, g.jobs.plots, g.jobs.plot, this.art, view);
    // the scale: the longest round length that fits
    const m = [100, 50, 25, 10, 5].find((n) => n * s <= 96) || 5;
    this.scaleBar.style.width = Math.round(m * s) + 'px';
    this.scaleText.textContent = m + ' m';
  }

  job() {
    return this.game.jobs.waypoint();
  }

  // The markers: elements that are kept and only moved.
  placeMarks() {
    const g = this.game, me = g.focusInfo(), nav = g.nav.spot, job = this.job(), r = this.w < 860 || this.h < 480 ? 13 : 15;
    const items = this.places.map((p) => ({ ...p, r: p.kind === 'plot' ? r + 2 : r, w: p.kind === 'plot' ? 6 : p.vehicle || p.kind === 'drop' ? 1 : 4 }));
    for (const it of items) { it.ax = it.px = this.sx(it.x); it.ay = it.py = this.sy(it.z); }
    const player = { id: 'you', kind: 'you', r: r - 2, w: 1e6, px: this.sx(me.pos.x), py: this.sy(me.pos.z), rank: 0, label: g.active ? PLACE_NAMES[g.active.type] || g.active.name : tk('You') };
    player.ax = player.px; player.ay = player.py;
    spread([player, ...items]);
    this.places = items;
    this.player = player;
    // pins stand on their place: beside a marker there, they point at the marker
    const pin = (id, at) => {
      const on = items.find((p) => Math.hypot(p.x - at.x, p.z - at.z) < 2.5);
      return { id, kind: id, pin: true, r, x: at.x, z: at.z, px: on ? on.px : this.sx(at.x), py: on ? on.py - on.r + 1 : this.sy(at.z), rank: 0, label: at.label };
    };
    const pins = [];
    if (job) pins.push(pin('job', job));
    if (nav) pins.push(pin('nav', nav));
    if (pins.length === 2 && Math.hypot(pins[0].px - pins[1].px, pins[0].py - pins[1].py) < r * 2) { pins[0].px -= r + 1; pins[1].px += r + 1; }
    const all = [...items, player, ...pins], seen = new Set(), chosen = this.selected?.id;
    for (const p of all) {
      seen.add(p.id);
      let m = this.marks.get(p.id);
      if (!m) this.marks.set(p.id, m = this.makeMark(p));
      this.dressMark(m, p, me);
      m.classList.toggle('sel', p.id === chosen);
      m.style.transform = `translate(${p.px.toFixed(1)}px, ${p.py.toFixed(1)}px)`;
    }
    for (const [id, m] of this.marks) if (!seen.has(id)) { m.remove(); this.marks.delete(id); }
    this.placeLabels(all, chosen);
  }

  makeMark(p) {
    const still = p.pin || p.kind === 'you', m = document.createElement(still ? 'div' : 'button');
    m.className = `wm-mark ${p.pin ? 'pin ' : ''}${p.vehicle && p.kind !== 'delivery' ? 'machine' : p.kind}`;
    m.innerHTML = p.kind === 'plot'
      ? `<i class="wm-ic"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.5"/><circle class="ring" cx="20" cy="20" r="17.5" pathLength="100"/></svg><b>${p.plot.id}</b></i><span></span>`
      : `<i class="wm-ic">${ART[p.kind]}</i><span></span>`;
    if (!still) {
      m.dataset.id = p.id;
      m.onclick = () => { this.cross = false; this.game.audio?.play('uiTick'); this.select(p.id); };
      m.onfocus = () => { if (this.isOpen && m.matches(':focus-visible')) this.select(p.id); };
    }
    this.marksEl.appendChild(m);
    return m;
  }

  dressMark(m, p, me) {
    let name = t(p.label);
    if (p.kind === 'plot') {
      const done = p.plot.state === 'done', now = p.plot === this.game.jobs.plot, share = Math.round(plotProgress(p.plot) * 100);
      m.classList.toggle('done', done);
      m.classList.toggle('now', now);
      m.querySelector('.ring').style.strokeDasharray = share + ' 100';
      name += now ? ` · ${share}%` : done ? ' ✓' : '';
    } else if (p.kind === 'you') {
      const heading = me.heading ?? this.game.player.heading;
      m.firstElementChild.style.transform = `rotate(${(Math.PI - heading).toFixed(3)}rad)`;
      name = this.game.active ? `${t('You')} · ${t(p.label)}` : t('You');
    }
    p.name = name;
    const text = m.lastElementChild;
    if (text.textContent !== name) {
      text.textContent = name;
      m._w = 0;
      if (m.tagName === 'BUTTON') m.setAttribute('aria-label', name);
    }
    m.style.setProperty('--r', p.r + 'px');
  }

  // Names go where there is room, the most important first; the chosen place always gets its own.
  placeLabels(all, chosen) {
    const taken = all.map((p) => (p.pin ? { l: p.px - p.r, r: p.px + p.r, t: p.py - p.r * 2.5, b: p.py, id: p.id } : { l: p.px - p.r, r: p.px + p.r, t: p.py - p.r, b: p.py + p.r, id: p.id }));
    const order = all.filter((p) => !p.pin).sort((a, b) => (b.id === chosen) - (a.id === chosen) || a.rank - b.rank);
    const clear = this.panels ||= [];
    clear.length = 0;
    for (const el of this.el.querySelectorAll('.wm-top, .wm-card, .wm-tools, .wm-legend, .wm-scale')) {
      const r = el.getBoundingClientRect();
      if (r.width) clear.push({ l: r.left, r: r.right, t: r.top, b: r.bottom });
    }
    this.taken = [...taken, ...clear];
    for (const p of all) if (p.pin) this.marks.get(p.id).lastElementChild.style.display = 'none';
    for (const p of order) {
      const m = this.marks.get(p.id), text = m.lastElementChild;
      text.style.display = '';
      const w = (m._w ||= text.offsetWidth) || 60, h = 18, sides = [
        [p.px - w / 2, p.py + p.r + 2, 'below'], [p.px + p.r + 4, p.py - h / 2, 'right'], [p.px - p.r - 4 - w, p.py - h / 2, 'left'], [p.px - w / 2, p.py - p.r - 2 - h, 'above'],
        [p.px - p.r + 4, p.py + p.r + 2, 'below from'], [p.px + p.r - 4 - w, p.py + p.r + 2, 'below to'], [p.px - p.r + 4, p.py - p.r - 2 - h, 'above from'], [p.px + p.r - 4 - w, p.py - p.r - 2 - h, 'above to']];
      const free = sides.find(([l, top]) => {
        const box = { l: l - 1, r: l + w + 1, t: top, b: top + h };
        return ![...taken, ...clear].some((o) => o.id !== p.id && box.l < o.r && box.r > o.l && box.t < o.b && box.b > o.t);
      });
      // no free side for the chosen one: where the least of it is covered
      const covered = ([l, top]) => [...taken, ...clear].reduce((sum, o) => sum + (o.id === p.id ? 0 : Math.max(0, Math.min(l + w, o.r) - Math.max(l, o.l)) * Math.max(0, Math.min(top + h, o.b) - Math.max(top, o.t))), 0);
      const at = free || (p.id === chosen ? sides.reduce((a, b) => (covered(b) < covered(a) ? b : a)) : null);
      text.style.display = at ? '' : 'none';
      if (!at) continue;
      text.className = at[2];
      const box = { l: at[0], r: at[0] + w, t: at[1], b: at[1] + h, id: 'label' };
      taken.push(box);
      this.taken.push(box);
    }
  }

  // Between ground and markers: road names, where the view goes, the way to the waypoint, and the threads
  // from a marker that had to move aside to its place.
  drawLines() {
    const { game: g, dpr, s } = this, ctx = this.lines.getContext('2d'), nav = g.nav.spot, me = this.player;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${clamp(s * 3.2, 11, 22).toFixed(1)}px 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif`;
    const road = (text, x, z, turn) => {
      ctx.save();
      ctx.translate(this.sx(x), this.sy(z));
      ctx.rotate(turn);
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(44,48,53,.9)';
      ctx.strokeText(text, 0, 0);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fillText(text, 0, 0);
      ctx.restore();
    };
    // at the first places along the road where no marker or name lies on them
    const name = (text, along, x, z) => {
      const half = ctx.measureText(text).width / 2 + 5;
      const used = [];
      for (const a of along) {
        const px = this.sx(x ?? a), py = this.sy(z ?? a), hx = x === null ? half : 9, hy = x === null ? 9 : half;
        if (used.some((p) => Math.hypot(p.px - px, p.py - py) < half * 2 + 170) || this.taken.some((o) => px - hx < o.r && px + hx > o.l && py - hy < o.b && py + hy > o.t)) continue;
        road(text, x ?? a, z ?? a, x === null ? 0 : -Math.PI / 2);
        used.push({ px, py });
      }
    };
    name(t('Valley Road'), [42, -24, 4, 88, -86, 60, 24, -8, -70], null, 0.2);
    name(t('Birch Lane'), [-42, -62, -24, -74, -14], -50, null);
    // the way the camera looks
    ctx.save();
    ctx.translate(me.px, me.py);
    ctx.rotate(-g.rig.yaw);
    const reach = clamp(24 * s, 44, 150), cone = ctx.createRadialGradient(0, 0, 6, 0, 0, reach);
    cone.addColorStop(0, 'rgba(255,255,255,.55)');
    cone.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = cone;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, reach, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (nav) {
      const x = this.sx(nav.x), y = this.sy(nav.z);
      for (const [w, color] of [[6, 'rgba(12,32,48,.55)'], [3, '#59c8ff']]) {
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        ctx.lineCap = 'round';
        ctx.setLineDash([9, 8]);
        ctx.beginPath(); ctx.moveTo(me.px, me.py); ctx.lineTo(x, y); ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    for (const p of this.places) {
      if (Math.hypot(p.px - p.ax, p.py - p.ay) < 4) continue;
      ctx.strokeStyle = 'rgba(16,20,26,.8)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.ax, p.ay); ctx.stroke();
      ctx.fillStyle = '#ffc21a';
      ctx.beginPath(); ctx.arc(p.ax, p.ay, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    const c = this.current();
    if (c?.kind === 'point' && !this.isSet(c)) {
      const x = this.sx(c.x), y = this.sy(c.z);
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(12,20,28,.6)';
      ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.fillStyle = '#59c8ff';
      ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fill();
    }
  }

  // ---------- texts ----------
  drawHints(device) {
    const I = this.game.input, part = (glyph, text) => `<span>${glyph}${text}</span>`;
    this.el.dataset.device = device;
    this.closeKey.innerHTML = device === 'gamepad' ? pad('B') : device === 'touch' ? '' : 'Esc';
    this.hintEl.innerHTML = device === 'gamepad'
      ? part(pad('LS'), t('Move')) + part(pad('LT') + pad('RT'), t('Zoom')) + part(DPAD, t('Next place')) + part(pad('Y'), t('My position')) + part(pad('X'), t('Legend'))
      : device === 'touch' ? '' : part(mouse('drag'), t('Move')) + part(mouse('wheel'), t('Zoom')) + part(keycap(I, 'KeyC'), t('My position')) + part(keycap(I, 'KeyM'), t('Close'));
    this._card = '';
    this.dirty = true;
  }

  drawCard() {
    const p = this.current(), g = this.game, device = deviceInUse(g);
    let html = `<div class="wc-t">${t('Choose a place')}</div><p>${device === 'touch' ? t('Tap the map to set a waypoint. Drag to move, pinch to zoom.') : t('Pick any spot on the map to set a waypoint there.')}</p>`;
    if (p) {
      const f = g.focusInfo().pos, dist = Math.hypot(p.x - f.x, p.z - f.z), on = this.isSet(p);
      const bar = (text, val, share, stages) => `<div class="c-item${share >= 1 ? ' done' : ''}"><div class="c-row"><span>${text}</span><span class="c-val">${val}</span></div><div class="bar${stages ? ' stages' : ''}"><i style="width:${Math.round(share * 100)}%"></i></div></div>`;
      let title = t(p.label), tag = '', body = p.text ? `<p>${t(p.text)}</p>` : '';
      if (p.kind === 'holes') body = `<p>${t(p.text)}: <b>${t('+{v} each', { v: g.jobs.potholes.offer() })}</b></p>`;
      if (p.kind === 'gravel') body = `<p>${t(p.text)}: <b>+${g.jobs.gravel.offer()}</b></p>`;
      if (p.kind === 'point') title = t('Spot on the map');
      if (p.kind === 'plot') {
        const o = g.jobs, plot = p.plot, share = plotProgress(plot);
        title = t('Plot {id} · {name}', { id: plot.id, name: t(plot.def.name) });
        if (plot === o.plot) {
          const job = o.objectives();
          tag = `<em class="now">${t('Active contract')} · ${Math.round(share * 100)}%</em>`;
          body = `<p>${job.sub}</p>${job.items.map((it) => bar(it.text, it.label, it.progress, it.stages)).join('')}`;
        } else if (plot.state === 'done') {
          const { stars } = placementScore(plot);
          tag = `<em class="done">${t('Finished house')}</em>`;
          body = `<p class="wc-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} <span>${t('{v}/h rent', { v: formatMoney(g.meta.houseRent(plot)) })}</span></p>`;
        } else {
          tag = `<em>${t('Planned plot')}</em>`;
          body = `<p>${t('Work starts here after the plots before it.')}</p>`;
        }
      } else if (p.vehicle && p.vehicle !== g.delivery) {
        const h = p.vehicle.hud?.() || {};
        if (p.kind === 'truck') body = bar(t('Load'), `${h.load.toFixed(1)} / ${h.capacity.toFixed(1)} m³`, clamp(h.load / h.capacity, 0, 0.99));
        if (p.kind === 'mixer') body = bar(t('Concrete'), `${h.load.toFixed(1)} / ${h.capacity.toFixed(1)} m³`, clamp(h.load / h.capacity, 0, 0.99));
      }
      const glyph = device === 'gamepad' ? pad('A') : device === 'keyboard' ? keycap(g.input, 'Enter') : '';
      html = `<div class="wc-h">${tag || `<em>${t('Distance')}</em>`}<span class="wc-d">${Math.round(dist)} m</span></div><div class="wc-t">${title}</div>${body}<div class="wc-go"><button class="mbtn ${on ? '' : 'primary'}" id="wm-set">${glyph}<span>${on ? t('Remove waypoint') : t('Set waypoint')}</span></button></div>`;
    }
    if (html === this._card) return;
    this._card = html;
    this.cardEl.innerHTML = html;
    const b = this.cardEl.querySelector('#wm-set');
    if (b) b.onclick = () => this.confirm();
  }
}
