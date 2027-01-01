import { listen } from '../core/session.js';
// On-screen controls for phones and tablets: two sticks plus context buttons with icons.
// Everything feeds the same Input axes/buttons as the keyboard.
import { ICON } from './glyphs.js';
import { t, tk } from '../core/i18n.js';

const ring = '<div class="ring"><i class="chev u"></i><i class="chev d"></i><i class="chev l"></i><i class="chev r"></i></div>';

// Icon and name of every button, here once so that Help shows what is on the screen.
export const BUTTONS = {
  enter: ['enter', tk('Get in')], exit: ['exit', tk('Get out')], camera: ['camera', tk('Camera')], jump: ['jump', tk('Jump')],
  dig: ['dig', tk('Dig')], drive: ['drive', tk('Drive')], scoop: ['dig', tk('Scoop')], stop: ['dig', tk('Stop')],
  tip: ['tip', tk('Tip')], brake: ['brake', tk('Brake')], setup: ['setup', tk('Set up')], stow: ['stow', tk('Stow')],
  hook: ['hook', tk('Hook')], release: ['hook', tk('Release')], turnL: ['rotL', tk('Turn')], turnR: ['rotR', tk('Turn')],
};
const face = ([icon, label]) => `<i>${ICON[icon]}</i><span>${t(label)}</span>`;

// What stands under the two sticks in a machine ({ type, mode, controlScheme }, null = on foot).
export function stickNames(a) {
  const work = a?.mode === 'work', dig = a?.mode === 'dig', simple = a?.controlScheme === 'simple';
  switch (a?.type) {
    case 'excavator':
      if (!dig) return [t('Drive'), t('Boom · Bucket')];
      return a.controlScheme === 'pro' ? [t('Boom · Swing'), t('Stick · Bucket')] : [t('Arm · Swing'), t('Reach · Bucket')];
    case 'truck': return [t('Drive'), t('Tip body')];
    case 'mixer': return [t('Drive'), '↑ ' + t('Pour') + ' · ↔ ' + t('Turn')];
    case 'crane':
      if (!work) return [t('Drive'), ''];
      return simple ? [t('Move hook'), t('Hoist')] : [t('Slew · Boom'), t('Tele · Hoist')];
  }
  return [t('Walk'), ''];
}

const DEAD = 0.14, FULL = 0.92; // share of the travel that counts as neutral / as a full push
const LEAN = 0.2; // sideways drift that still counts as straight, per unit of push
const TAP_PX = 14; // a fingertip rolls further than a mouse

// Thumb offset -> stick axes. A thumb never pushes exactly straight and has nothing to feel for:
// small drifts off an axis are ignored (the truck keeps its lane, the arm lifts without swinging),
// and both axes reach full in the corners, so steering never costs throttle.
export function stickAxes(dx, dy, R, out = {}) {
  out.x = out.y = 0;
  const d = Math.hypot(dx, dy) / R;
  if (d <= DEAD) return out;
  const push = Math.min(1, (d - DEAD) / (FULL - DEAD));
  const ax = Math.abs(dx), ay = Math.abs(dy), major = Math.max(ax, ay);
  const share = (a) => Math.max(0, (a / major - LEAN) / (1 - LEAN)) * push;
  out.x = share(ax) * Math.sign(dx);
  out.y = -share(ay) * Math.sign(dy);
  return out;
}

export class TouchControls {
  constructor(game) {
    this.game = game;
    const input = game.input;
    const root = document.createElement('div');
    root.className = 'touch';
    root.innerHTML = `
      <div class="stick left" data-axis="move">${ring}<div class="nub"></div><div class="lbl" id="t-lbl-l"></div></div>
      <div class="stick right" data-axis="tool">${ring}<div class="nub"></div><div class="lbl" id="t-lbl-r"></div></div>
      <button class="tbtn" data-btn="camera"></button>
      <button class="tbtn" data-btn="interact"></button>
      <button class="tbtn" data-aux="-1">${face(BUTTONS.turnL)}</button>
      <button class="tbtn" data-aux="1">${face(BUTTONS.turnR)}</button>
      <button class="tbtn" data-btn="mode"></button>
      <button class="tbtn" data-btn="action"></button>
    `;
    document.body.appendChild(root);
    this.root = root;
    this.btn = {};
    for (const b of root.querySelectorAll('[data-btn]')) this.btn[b.dataset.btn] = b;
    this.aux = [...root.querySelectorAll('[data-aux]')];
    // Each control owns its captured pointers until release, cancellation or reset.
    const releases = new Map();
    const bind = (el, start, end, canvas = false) => {
      const ids = new Set();
      const release = (id, cancelled) => {
        if (!ids.delete(id)) return;
        if (el.hasPointerCapture(id)) el.releasePointerCapture(id);
        if (canvas || !ids.size) end(id, cancelled);
      };
      const reset = () => ids.forEach(id => release(id, true));
      releases.set(el, reset);
      input.resetHandlers.push(reset);
      listen(el, 'pointerdown', (e) => {
        if (!input.enabled || (canvas && e.pointerType !== 'touch')) return;
        e.preventDefault();
        e.stopPropagation();
        if (el.dataset.axis && ids.size) return;
        try { el.setPointerCapture(e.pointerId); } catch { return; }
        ids.add(e.pointerId);
        if (canvas || ids.size === 1) start(e);
        game.audio?.unlock();
      });
      const lift = (e) => release(e.pointerId, e.type !== 'pointerup');
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(el, type, lift);
    };
    this.display = (el, value) => {
      if (el.style.display === value) return;
      if (value === 'none') releases.get(el)();
      el.style.display = value;
    };
    // sticks
    const v = { x: 0, y: 0 };
    for (const st of root.querySelectorAll('.stick')) {
      const nub = st.querySelector('.nub');
      const axis = st.dataset.axis;
      let id = null, R = 1;
      let hx = 0, hy = 0; // where the stick stands on the screen
      let cx = 0, cy = 0; // the neutral point under this thumb
      const move = (e) => {
        let dx = e.clientX - cx, dy = e.clientY - cy;
        const d = Math.hypot(dx, dy);
        // the base trails a thumb that slides off it, so turning back answers at once
        const over = d - R * 1.2;
        if (over > 0) {
          cx += dx / d * over;
          cy += dy / d * over;
          const off = Math.hypot(cx - hx, cy - hy), most = Math.max(R, st._float || 0);
          if (off > most) { cx = hx + (cx - hx) / off * most; cy = hy + (cy - hy) / off * most; }
          dx = e.clientX - cx;
          dy = e.clientY - cy;
        }
        const k = Math.min(1, R / (Math.hypot(dx, dy) || 1));
        st.style.transform = `translate(${cx - hx}px, ${cy - hy}px)`;
        nub.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
        stickAxes(dx, dy, R, v);
        st.classList.toggle('on', !!(v.x || v.y));
        input.setTouchAxis(axis, v.x, v.y);
      };
      st.setAttribute('role', 'group');
      st.setAttribute('aria-labelledby', st.querySelector('.lbl').id);
      bind(st, (e) => {
        id = e.pointerId;
        const r = st.getBoundingClientRect();
        R = r.width * 0.4;
        cx = hx = r.left + r.width / 2;
        cy = hy = r.top + r.height / 2;
        // A thumb that lands near the middle, or beside the stick, starts from neutral right there.
        // On the ring it presses the arrow it can see.
        const d = Math.hypot(e.clientX - hx, e.clientY - hy);
        const float = d < R * 0.45 || d > r.width / 2 + 10;
        st._float = float ? d : 0;
        if (float) { cx = e.clientX; cy = e.clientY; }
        move(e);
      }, () => {
        id = null;
        st.style.transform = nub.style.transform = '';
        st.classList.remove('on');
        input.setTouchAxis(axis, 0, 0);
      });
      listen(st, 'pointermove', (e) => { if (e.pointerId === id) move(e); });
    }
    for (const [name, b] of Object.entries(this.btn)) {
      let as = name; // the button can change its job while it is held
      bind(b, () => {
        as = b._as || name;
        input.touchPress(as);
        b.classList.add('on');
      }, (_, cancelled) => {
        input.touchRelease(as, cancelled);
        b.classList.remove('on');
      });
    }
    let turn = 0;
    for (const b of this.aux) {
      const v = +b.dataset.aux;
      const change = (on) => {
        turn += on ? v : -v;
        input.setTouchAxis('aux', turn, 0);
        b.classList.toggle('on', on);
      };
      bind(b, () => change(true), () => change(false));
    }
    // one finger on the open screen turns the camera, two fingers pinch-zoom
    const pts = new Map();
    let lastPinch = 0;
    const canvas = game.renderer.domElement;
    bind(canvas, (e) => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), moved: pts.size ? Infinity : 0 });
      lastPinch = 0;
    }, (id, cancelled) => {
      const p = pts.get(id);
      if (p && !cancelled) input.tap(p.moved, performance.now() - p.t, TAP_PX);
      pts.delete(id);
      lastPinch = 0;
    }, true);
    listen(canvas, 'pointermove', (e) => {
      if (e.pointerType !== 'touch' || !pts.has(e.pointerId)) return;
      const p = pts.get(e.pointerId);
      if (pts.size === 1) input.touchLook((e.clientX - p.x) * 1.3, (e.clientY - p.y) * 1.3);
      p.moved = Math.max(p.moved, Math.hypot(e.clientX - p.x0, e.clientY - p.y0));
      p.x = e.clientX;
      p.y = e.clientY;
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (lastPinch) input.touchZoom((lastPinch - d) * 0.02);
        lastPinch = d;
      }
    });
    // Browsers turn only a lone finger into a click. With a thumb on a stick, taps on the machine bar
    // and the other HUD buttons were lost, and so were taps that slid a little: press those here.
    const last = { t: -Infinity, x: 0, y: 0 };
    listen(document, 'click', (e) => { // the browser's own click for a press handled below
      if (!e.isTrusted || performance.now() - last.t > 500 || Math.hypot(e.clientX - last.x, e.clientY - last.y) > 4) return;
      e.stopPropagation();
      e.preventDefault();
    }, true);
    listen(document, 'touchend', (e) => {
      const b = e.target?.closest?.('button'), p = e.changedTouches?.[0];
      if (!b || !p) return;
      const hud = b.closest('#ui');
      if (!hud && !(e.touches.length && b.closest('.modal'))) return; // menus scroll: leave them to the browser
      // no second, late click: it would land on the menu that just opened
      if (e.cancelable) e.preventDefault();
      last.t = performance.now();
      last.x = p.clientX;
      last.y = p.clientY;
      const r = b.getBoundingClientRect(), slack = 16;
      if (p.clientX > r.left - slack && p.clientX < r.right + slack && p.clientY > r.top - slack && p.clientY < r.bottom + slack) b.click();
    }, { passive: false });
    // a long press (SCOOP is held for a whole load) must not open the browser's menu
    for (const el of [root, document.getElementById?.('ui')]) if (el) listen(el, 'contextmenu', (e) => e.preventDefault());
    // iOS ignores user-scalable=no: a pinch or a second tap that begins on a panel must not zoom the page
    for (const type of ['gesturestart', 'gesturechange', 'dblclick']) listen(document, type, (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    // turning the phone moves every control: let go of the ones held in the old place
    let upright = window.innerHeight > window.innerWidth;
    listen(window, 'resize', () => {
      if (upright === (upright = window.innerHeight > window.innerWidth)) return;
      for (const reset of releases.values()) reset();
    });
  }

  show(on) {
    this.root.classList.toggle('show', on);
    document.body.classList.toggle('is-touch', on);
  }

  // relabel buttons for the machine in use
  update() {
    const g = this.game, a = g.active;
    const set = (b, name, vis = true, hot = false) => {
      if (!b) return;
      const [icon, label] = BUTTONS[name], key = icon + t(label);
      if (b._t !== key) {
        b.innerHTML = face(BUTTONS[name]);
        b.classList.toggle('long', t(label).length > 8); // "Aussteigen" has to fit the same circle
        b._t = key;
      }
      this.display(b, vis ? 'flex' : 'none');
      b.classList.toggle('hot', hot);
    };
    const wants = (btn) => !!g.tutorial?.wants?.(btn);
    const near = !a && g.nearestVehicle();
    this.btn.action._as = '';
    set(this.btn.interact, a ? 'exit' : 'enter', !!a || !!near, !!near);
    if (a && a.type === 'excavator') set(this.btn.mode, a.mode === 'dig' ? 'drive' : 'dig', true, a.mode !== 'dig' && wants('mode'));
    else if (a && a.type === 'crane') set(this.btn.mode, a.mode === 'work' ? 'stow' : 'setup', true, a.mode === 'work' ? !!g.jobs?.craneAway?.(a) : wants('mode'));
    else set(this.btn.mode, 'dig', false);
    if (a && a.type === 'crane' && a.mode === 'work') set(this.btn.action, a.load ? 'release' : 'hook', true, wants('action'));
    else if (a && a.type === 'excavator' && a.mode === 'dig' && a.controlScheme === 'assist') set(this.btn.action, a.assist?.auto ? 'stop' : 'scoop', true, !a.assist?.active && (wants('action') || a.fill < 0.05));
    else if (a && a.type === 'truck' && (a.autoTip || a.canTip())) {
      this.btn.action._as = 'tip';
      set(this.btn.action, 'tip', true, !a.autoTip);
    }
    else if (a) set(this.btn.action, 'brake', a.type !== 'excavator', wants('action'));
    else set(this.btn.action, 'jump');
    set(this.btn.camera, 'camera', !!a);
    this.btn.action.classList.toggle('lock', !!(a && (a.assist?.auto || a.autoTip)));
    const showAux = !!a && a.type === 'crane' && a.mode === 'work';
    for (const b of this.aux) {
      this.display(b, showAux ? 'flex' : 'none');
      const label = t('Turn the load') + (b.dataset.aux === '-1' ? ' ←' : ' →');
      if (b.title !== label) {
        b.title = label;
        b.setAttribute('aria-label', label);
        b.querySelector('span').textContent = t('Turn');
      }
    }
    const lbl = this._lbl || (this._lbl = {
      L: this.root.querySelector('#t-lbl-l'), R: this.root.querySelector('#t-lbl-r'), rs: this.root.querySelector('.stick.right'),
    });
    const L = lbl.L, R = lbl.R;
    const [l, r] = stickNames(a);
    if (L.textContent !== l) L.textContent = l;
    if (R.textContent !== r) R.textContent = r;
    this.display(lbl.rs, r ? 'block' : 'none');
  }
}
