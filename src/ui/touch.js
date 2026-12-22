import { listen } from '../core/session.js';
// On-screen controls for phones and tablets: two sticks plus context buttons with icons.
// Everything feeds the same Input axes/buttons as the keyboard.
import { ICON } from './glyphs.js';
import { t, tk } from '../core/i18n.js';

const ring = '<div class="ring"><i class="chev u"></i><i class="chev d"></i><i class="chev l"></i><i class="chev r"></i></div>';

export class TouchControls {
  constructor(game) {
    this.game = game;
    const input = game.input;
    const root = document.createElement('div');
    root.className = 'touch';
    root.innerHTML = `
      <div class="stick left" data-axis="move">${ring}<div class="nub"></div><div class="lbl" id="t-lbl-l"></div></div>
      <div class="stick right" data-axis="tool">${ring}<div class="nub"></div><div class="lbl" id="t-lbl-r"></div></div>
      <div class="touch-actions">
        <button class="tbtn" data-btn="camera"></button>
        <button class="tbtn big" data-btn="interact"></button>
        <button class="tbtn" data-aux="-1"><i>${ICON.rotL}</i><span>${t('Turn')}</span></button>
        <button class="tbtn" data-aux="1"><i>${ICON.rotR}</i><span>${t('Turn')}</span></button>
        <button class="tbtn" data-btn="action"></button>
        <button class="tbtn" data-btn="mode"></button>
      </div>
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
    for (const st of root.querySelectorAll('.stick')) {
      const nub = st.querySelector('.nub');
      const axis = st.dataset.axis;
      let id = null, cx = 0, cy = 0;
      let R;
      const move = (e) => {
        let dx = e.clientX - cx, dy = e.clientY - cy;
        const d = Math.hypot(dx, dy);
        if (d > R) { dx *= R / d; dy *= R / d; }
        nub.style.transform = `translate(${dx}px, ${dy}px)`;
        st.classList.toggle('on', d > 8);
        const nx = dx / R, ny = -dy / R;
        input.setTouchAxis(axis, Math.abs(nx) < 0.12 ? 0 : nx, Math.abs(ny) < 0.12 ? 0 : ny);
      };
      st.setAttribute('role', 'group');
      st.setAttribute('aria-labelledby', st.querySelector('.lbl').id);
      bind(st, (e) => {
        id = e.pointerId;
        const r = st.getBoundingClientRect();
        R = r.width * 0.4;
        cx = r.left + r.width / 2;
        cy = r.top + r.height / 2;
        move(e);
      }, () => {
        id = null;
        nub.style.transform = '';
        st.classList.remove('on');
        input.setTouchAxis(axis, 0, 0);
      });
      listen(st, 'pointermove', (e) => { if (e.pointerId === id) move(e); });
    }
    for (const [name, b] of Object.entries(this.btn)) {
      bind(b, () => {
        input.touchPress(name);
        b.classList.add('on');
      }, (_, cancelled) => {
        input.touchRelease(name, cancelled);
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
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now(), moved: pts.size ? Infinity : 0 });
      lastPinch = 0;
    }, (id, cancelled) => {
      const p = pts.get(id);
      if (p && !cancelled) input.tap(p.moved, performance.now() - p.t);
      pts.delete(id);
      lastPinch = 0;
    }, true);
    listen(canvas, 'pointermove', (e) => {
      if (e.pointerType !== 'touch' || !pts.has(e.pointerId)) return;
      const p = pts.get(e.pointerId);
      if (pts.size === 1) input.touchLook((e.clientX - p.x) * 1.3, (e.clientY - p.y) * 1.3);
      p.moved += Math.abs(e.clientX - p.x) + Math.abs(e.clientY - p.y);
      p.x = e.clientX;
      p.y = e.clientY;
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (lastPinch) input.touchZoom((lastPinch - d) * 0.02);
        lastPinch = d;
      }
    });
  }

  show(on) {
    this.root.classList.toggle('show', on);
    document.body.classList.toggle('is-touch', on);
  }

  // relabel buttons for the machine in use
  update() {
    const g = this.game, a = g.active;
    const set = (b, icon, label, vis = true, hot = false) => {
      if (!b) return;
      const key = icon + t(label);
      if (b._t !== key) { b.innerHTML = `<i>${ICON[icon]}</i><span>${t(label)}</span>`; b._t = key; }
      this.display(b, vis ? 'flex' : 'none');
      b.classList.toggle('hot', hot);
    };
    const near = !a && g.nearestVehicle();
    set(this.btn.interact, a ? 'exit' : 'enter', a ? tk('Get out') : tk('Get in'), !!a || !!near, !!near);
    if (a && a.type === 'excavator') set(this.btn.mode, a.mode === 'dig' ? 'drive' : 'dig', a.mode === 'dig' ? tk('Drive') : tk('Dig'), true, a.mode !== 'dig' && g.tutorial?.wants?.('mode'));
    else if (a && a.type === 'crane') set(this.btn.mode, a.mode === 'work' ? 'stow' : 'setup', a.mode === 'work' ? tk('Stow') : tk('Set up'), true, a.mode !== 'work' && g.tutorial?.wants?.('mode'));
    else set(this.btn.mode, 'dig', tk('Mode'), false);
    if (a && a.type === 'crane' && a.mode === 'work') set(this.btn.action, 'hook', a.load ? tk('Release') : tk('Hook'), true, g.tutorial?.wants?.('action'));
    else if (a && a.type === 'excavator' && a.mode === 'dig' && a.controlScheme === 'assist') set(this.btn.action, 'dig', tk('Scoop'), true, !a.assist?.active && (g.tutorial?.wants?.('action') || a.fill < 0.05));
    else if (a) set(this.btn.action, 'brake', tk('Brake'), a.type !== 'excavator');
    else set(this.btn.action, 'jump', tk('Jump'));
    set(this.btn.camera, 'camera', tk('Camera'), !!a);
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
    let l = tk('Walk'), r = '';
    if (a && a.type === 'excavator') { l = a.mode === 'dig' ? tk('Arm · Swing') : tk('Drive'); r = a.mode === 'dig' ? tk('Reach · Bucket') : tk('Boom · Bucket'); }
    else if (a && a.type === 'crane' && a.mode === 'work' && a.controlScheme === 'simple') { l = tk('Move hook'); r = tk('Hoist'); }
    else if (a && a.type === 'truck') { l = tk('Drive'); r = tk('Tip body'); }
    else if (a && a.type === 'mixer') { l = tk('Drive'); r = '↑ ' + t('Pour') + ' · ↔ ' + t('Turn'); }
    else if (a && a.type === 'crane') { l = a.mode === 'work' ? tk('Slew · Boom') : tk('Drive'); r = a.mode === 'work' ? tk('Tele · Hoist') : ''; }
    if (a?.type === 'excavator' && a.mode === 'dig' && a.controlScheme === 'pro') {
      l = tk('Boom · Swing');
      r = tk('Stick · Bucket');
    }
    if (L.textContent !== t(l)) L.textContent = t(l);
    if (R.textContent !== t(r)) R.textContent = t(r);
    this.display(lbl.rs, r ? 'block' : 'none');
  }
}
