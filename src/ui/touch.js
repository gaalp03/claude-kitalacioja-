// On-screen controls for phones and tablets: two sticks plus context buttons.
// Everything feeds the same Input axes/buttons as the keyboard.

export class TouchControls {
  constructor(game) {
    this.game = game;
    const input = game.input;
    const root = document.createElement('div');
    root.className = 'touch';
    root.innerHTML = `
      <div class="stick left" data-axis="move"><div class="nub"></div><div class="lbl" id="t-lbl-l"></div></div>
      <div class="stick right" data-axis="tool"><div class="nub"></div><div class="lbl" id="t-lbl-r"></div></div>
      <button class="tbtn" data-btn="interact" style="right:188px;bottom:18px">GET<br>IN</button>
      <button class="tbtn" data-btn="mode" style="right:30px;bottom:182px">MODE</button>
      <button class="tbtn" data-btn="action" style="right:100px;bottom:182px">BRAKE</button>
      <button class="tbtn" data-btn="camera" style="left:188px;bottom:18px">CAM</button>
      <button class="tbtn" data-aux="-1" style="left:186px;bottom:88px">⟲</button>
      <button class="tbtn" data-aux="1" style="left:252px;bottom:88px">⟳</button>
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
      const R = 58;
      const move = (e) => {
        let dx = e.clientX - cx, dy = e.clientY - cy;
        const d = Math.hypot(dx, dy);
        if (d > R) { dx *= R / d; dy *= R / d; }
        nub.style.transform = `translate(${dx}px, ${dy}px)`;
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
    const set = (b, txt, vis = true) => {
      if (!b) return;
      if (b._t !== txt) { b.innerHTML = txt; b._t = txt; }
      b.style.display = vis ? 'flex' : 'none';
    };
    set(this.btn.interact, a ? 'GET<br>OUT' : 'GET<br>IN', !!a || !!g.nearestVehicle());
    set(this.btn.mode, a && a.type === 'excavator' ? (a.mode === 'dig' ? 'DRIVE' : 'DIG') : a && a.type === 'crane' ? (a.mode === 'work' ? 'STOW' : 'SETUP') : 'MODE', !!a && (a.type === 'excavator' || a.type === 'crane'));
    set(this.btn.action, a && a.type === 'crane' && a.mode === 'work' ? 'HOOK' : a ? 'BRAKE' : 'JUMP', true);
    set(this.btn.camera, 'CAM', !!a);
    const showAux = !!a && (a.type === 'crane' && a.mode === 'work');
    for (const b of this.aux) b.style.display = showAux ? 'flex' : 'none';
    const L = this.root.querySelector('#t-lbl-l'), R = this.root.querySelector('#t-lbl-r');
    let l = 'MOVE', r = '';
    if (a && a.type === 'excavator') { l = a.mode === 'dig' ? 'ARM / SWING' : 'DRIVE'; r = a.mode === 'dig' ? 'REACH / BUCKET' : 'BOOM / BUCKET'; }
    else if (a && a.type === 'crane' && a.mode === 'work' && a.controlScheme === 'simple') { l = 'MOVE HOOK'; r = 'HOIST'; }
    else if (a && a.type === 'truck') { l = 'DRIVE'; r = 'TIP'; }
    else if (a && a.type === 'mixer') { l = 'DRIVE'; r = 'POUR / CHUTE'; }
    else if (a && a.type === 'crane') { l = a.mode === 'work' ? 'SLEW / BOOM' : 'DRIVE'; r = a.mode === 'work' ? 'TELE / HOIST' : ''; }
    if (L.textContent !== l) L.textContent = l;
    if (R.textContent !== r) R.textContent = r;
    const rs = this.root.querySelector('.stick.right');
    rs.style.display = r ? 'block' : 'none';
  }
}
