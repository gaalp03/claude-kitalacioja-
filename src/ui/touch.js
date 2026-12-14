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
      <button class="tbtn big" data-btn="interact" style="right:192px;bottom:16px"></button>
      <button class="tbtn" data-btn="mode" style="right:28px;bottom:188px"></button>
      <button class="tbtn" data-btn="action" style="right:100px;bottom:188px"></button>
      <button class="tbtn" data-btn="camera" style="left:192px;bottom:16px"></button>
      <button class="tbtn" data-aux="-1" style="left:190px;bottom:92px"><i>${ICON.rotL}</i><span>${t('Turn')}</span></button>
      <button class="tbtn" data-aux="1" style="left:258px;bottom:92px"><i>${ICON.rotR}</i><span>${t('Turn')}</span></button>
    `;
    document.body.appendChild(root);
    this.root = root;
    this.btn = {};
    for (const b of root.querySelectorAll('[data-btn]')) this.btn[b.dataset.btn] = b;
    this.aux = [...root.querySelectorAll('[data-aux]')];
    // sticks
    for (const st of root.querySelectorAll('.stick')) {
      const nub = st.querySelector('.nub');
      const axis = st.dataset.axis;
      let id = null, cx = 0, cy = 0;
      const R = 60;
      const move = (e) => {
        let dx = e.clientX - cx, dy = e.clientY - cy;
        const d = Math.hypot(dx, dy);
        if (d > R) { dx *= R / d; dy *= R / d; }
        nub.style.transform = `translate(${dx}px, ${dy}px)`;
        st.classList.toggle('on', d > 8);
        const nx = dx / R, ny = -dy / R;
        input.setTouchAxis(axis, Math.abs(nx) < 0.12 ? 0 : nx, Math.abs(ny) < 0.12 ? 0 : ny);
      };
      st.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        id = e.pointerId;
        const r = st.getBoundingClientRect();
        cx = r.left + r.width / 2;
        cy = r.top + r.height / 2;
        st.setPointerCapture(id);
        move(e);
        game.audio?.unlock();
      });
      st.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
      const end = (e) => {
        if (e.pointerId !== id) return;
        id = null;
        nub.style.transform = '';
        st.classList.remove('on');
        input.setTouchAxis(axis, 0, 0);
      };
      st.addEventListener('pointerup', end);
      st.addEventListener('pointercancel', end);
    }
    // buttons
    for (const b of root.querySelectorAll('[data-btn]')) {
      const name = b.dataset.btn;
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        input.touchPress(name);
        b.classList.add('on');
        game.audio?.unlock();
      });
      const up = () => { input.touchRelease(name); b.classList.remove('on'); };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('pointerleave', up);
    }
    for (const b of this.aux) {
      const v = +b.dataset.aux;
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); input.setTouchAxis('aux', v, 0); b.classList.add('on'); });
      const up = () => { input.setTouchAxis('aux', 0, 0); b.classList.remove('on'); };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('pointerleave', up);
    }
    // one finger on the open screen turns the camera, two fingers pinch-zoom
    const pts = new Map();
    let lastPinch = 0;
    const canvas = game.renderer.domElement;
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      game.audio?.unlock();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'touch' || !pts.has(e.pointerId)) return;
      const p = pts.get(e.pointerId);
      if (pts.size === 1) input.touchLook((e.clientX - p.x) * 1.3, (e.clientY - p.y) * 1.3);
      p.x = e.clientX;
      p.y = e.clientY;
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (lastPinch) input.touchZoom((lastPinch - d) * 0.02);
        lastPinch = d;
      }
    });
    const lift = (e) => { pts.delete(e.pointerId); if (pts.size < 2) lastPinch = 0; };
    canvas.addEventListener('pointerup', lift);
    canvas.addEventListener('pointercancel', lift);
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
      const key = icon + label;
      if (b._t !== key) { b.innerHTML = `<i>${ICON[icon]}</i><span>${t(label)}</span>`; b._t = key; }
      b.style.display = vis ? 'flex' : 'none';
      b.classList.toggle('hot', hot);
    };
    const near = !a && g.nearestVehicle();
    set(this.btn.interact, a ? 'exit' : 'enter', a ? tk('Get out') : tk('Get in'), !!a || !!near, !!near);
    if (a && a.type === 'excavator') set(this.btn.mode, a.mode === 'dig' ? 'drive' : 'dig', a.mode === 'dig' ? tk('Drive') : tk('Dig'), true, a.mode !== 'dig' && g.tutorial?.wants?.('mode'));
    else if (a && a.type === 'crane') set(this.btn.mode, a.mode === 'work' ? 'stow' : 'setup', a.mode === 'work' ? tk('Stow') : tk('Set up'), true, a.mode !== 'work' && g.tutorial?.wants?.('mode'));
    else set(this.btn.mode, 'dig', tk('Mode'), false);
    if (a && a.type === 'crane' && a.mode === 'work') set(this.btn.action, 'hook', a.load ? tk('Release') : tk('Hook'), true, g.tutorial?.wants?.('action'));
    else if (a && a.type === 'excavator' && a.mode === 'dig' && a.controlScheme === 'assist') set(this.btn.action, 'dig', tk('Scoop'), true, !a.assist?.active && (g.tutorial?.wants?.('action') || a.fill < 0.05));
    else if (a) set(this.btn.action, 'brake', tk('Brake'));
    else set(this.btn.action, 'jump', tk('Jump'));
    set(this.btn.camera, 'camera', tk('Camera'), !!a);
    const showAux = !!a && a.type === 'crane' && a.mode === 'work';
    for (const b of this.aux) b.style.display = showAux ? 'flex' : 'none';
    const L = this.root.querySelector('#t-lbl-l'), R = this.root.querySelector('#t-lbl-r');
    let l = tk('Walk'), r = '';
    if (a && a.type === 'excavator') { l = a.mode === 'dig' ? tk('Arm · Swing') : tk('Drive'); r = a.mode === 'dig' ? tk('Reach · Bucket') : tk('Boom · Bucket'); }
    else if (a && a.type === 'crane' && a.mode === 'work' && a.controlScheme === 'simple') { l = tk('Move hook'); r = tk('Hoist'); }
    else if (a && a.type === 'truck') { l = tk('Drive'); r = tk('Tip body'); }
    else if (a && a.type === 'mixer') { l = tk('Drive'); r = tk('Pour'); }
    else if (a && a.type === 'crane') { l = a.mode === 'work' ? tk('Slew · Boom') : tk('Drive'); r = a.mode === 'work' ? tk('Tele · Hoist') : ''; }
    if (L.textContent !== t(l)) L.textContent = t(l);
    if (R.textContent !== t(r)) R.textContent = t(r);
    const rs = this.root.querySelector('.stick.right');
    rs.style.display = r ? 'block' : 'none';
  }
}
