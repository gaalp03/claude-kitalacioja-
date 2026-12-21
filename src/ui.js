// VR-ban is használható 3D felület: menü panel, eredményjelző, felugró üzenetek
import * as THREE from 'three';

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function makeCanvasPlane(cw, ch, width, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = cw; canvas.height = ch;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const height = (width * ch) / cw;
  const mat = new THREE.MeshBasicMaterial({
    map: tex, transparent: true, depthWrite: false,
    depthTest: opts.depthTest !== false, side: THREE.DoubleSide, fog: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.renderOrder = opts.renderOrder || 0;
  return { canvas, ctx, tex, mesh, width, height };
}

/** Menü panel gombokkal. */
export class MenuPanel {
  constructor() {
    const p = makeCanvasPlane(1024, 1280, 1.05, { depthTest: false, renderOrder: 50 });
    Object.assign(this, p);
    this.items = [];
    this.hover = -1;
    this.page = null;
    this.mesh.visible = false;
    this.rowH = 104;
    this.top = 250;
  }

  show(page) {
    this.page = page;
    this.items = page.items;
    this.hover = -1;
    this.mesh.visible = true;
    this.draw();
  }

  hide() { this.mesh.visible = false; this.page = null; }

  get visible() { return this.mesh.visible; }

  draw() {
    const g = this.ctx;
    const W = this.canvas.width;
    const page = this.page;
    g.clearRect(0, 0, W, this.canvas.height);
    const used = this.top + this.items.length * this.rowH + 70 + (page.footer ? 60 : 0);
    g.fillStyle = 'rgba(8, 18, 38, 0.88)';
    roundRect(g, 8, 8, W - 16, used, 46);
    g.fill();
    g.lineWidth = 6;
    g.strokeStyle = 'rgba(255, 200, 80, 0.9)';
    g.stroke();
    // cím
    g.fillStyle = '#ffd25a';
    g.font = `800 84px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(page.title, W / 2, 105);
    if (page.subtitle) {
      g.fillStyle = '#cfe3ff';
      g.font = `500 38px ${FONT}`;
      const lines = String(page.subtitle).split('\n');
      lines.forEach((ln, i) => g.fillText(ln, W / 2, 180 + i * 44 - (lines.length - 1) * 22));
    }
    this.items.forEach((it, i) => {
      const y = this.top + i * this.rowH;
      const hov = i === this.hover;
      g.fillStyle = it.disabled ? 'rgba(80,90,110,0.5)' : hov ? 'rgba(255, 196, 64, 0.95)' : it.primary ? 'rgba(40, 120, 255, 0.9)' : 'rgba(40, 70, 120, 0.85)';
      roundRect(g, 60, y, W - 120, this.rowH - 18, 26);
      g.fill();
      g.fillStyle = hov ? '#14213d' : '#ffffff';
      g.font = `700 46px ${FONT}`;
      if (it.value !== undefined) {
        g.textAlign = 'left';
        g.fillText(it.label, 95, y + (this.rowH - 18) / 2 + 2);
        g.textAlign = 'right';
        g.font = `600 42px ${FONT}`;
        g.fillText(`◀ ${it.value} ▶`, W - 95, y + (this.rowH - 18) / 2 + 2);
      } else {
        g.textAlign = 'center';
        g.fillText(it.label, W / 2, y + (this.rowH - 18) / 2 + 2);
      }
    });
    if (page.footer) {
      g.textAlign = 'center';
      g.fillStyle = '#9fb7d9';
      g.font = `500 32px ${FONT}`;
      g.fillText(page.footer, W / 2, this.top + this.items.length * this.rowH + 40);
    }
    this.tex.needsUpdate = true;
  }

  /** uv → gomb index (−1 ha semmi). */
  itemAt(uv) {
    if (!uv) return -1;
    const x = uv.x * this.canvas.width;
    const y = (1 - uv.y) * this.canvas.height;
    if (x < 60 || x > this.canvas.width - 60) return -1;
    const i = Math.floor((y - this.top) / this.rowH);
    if (i < 0 || i >= this.items.length) return -1;
    if ((y - this.top) % this.rowH > this.rowH - 18) return -1;
    return i;
  }

  setHover(i) {
    if (i !== this.hover) { this.hover = i; this.draw(); return true; }
    return false;
  }

  /** Bal/jobb oldali kattintás – értékek visszaléptetéséhez. */
  sideAt(uv) { return uv && uv.x < 0.5 ? -1 : 1; }
}

/** Eredményjelző tábla. */
export class Scoreboard {
  constructor() {
    const p = makeCanvasPlane(1024, 400, 2.4);
    Object.assign(this, p);
    this.state = null;
  }

  set(state) {
    const key = JSON.stringify(state);
    if (key === this._key) return;
    this._key = key;
    const g = this.ctx;
    const W = 1024, H = 400;
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(10, 16, 30, 0.92)';
    roundRect(g, 6, 6, W - 12, H - 12, 36);
    g.fill();
    g.lineWidth = 6;
    g.strokeStyle = '#ffb02e';
    g.stroke();
    g.textBaseline = 'middle';
    if (state.kind === 'match') {
      g.font = `700 46px ${FONT}`;
      g.textAlign = 'center';
      g.fillStyle = '#7fd0ff';
      g.fillText('TE', 230, 64);
      g.fillStyle = '#ff8a7a';
      g.fillText('GÉP', 794, 64);
      g.font = `900 170px ${FONT}`;
      g.fillStyle = '#ffffff';
      g.fillText(String(state.p), 230, 190);
      g.fillText(String(state.a), 794, 190);
      g.font = `700 44px ${FONT}`;
      g.fillStyle = '#ffd25a';
      g.fillText(`SZETT ${state.ps} : ${state.as}`, 512, 110);
      g.fillStyle = '#ffffff';
      g.font = `600 38px ${FONT}`;
      g.fillText(`${state.target} pontig`, 512, 170);
      // adogató jelző
      g.fillStyle = '#ffd25a';
      g.beginPath();
      g.arc(state.server === 'player' ? 230 + 140 : 794 - 140, 190, 16, 0, Math.PI * 2);
      g.fill();
    } else {
      g.textAlign = 'center';
      g.font = `800 60px ${FONT}`;
      g.fillStyle = '#ffd25a';
      g.fillText(state.title, 512, 70);
      g.font = `800 100px ${FONT}`;
      g.fillStyle = '#ffffff';
      g.fillText(state.big, 512, 180);
      g.font = `600 40px ${FONT}`;
      g.fillStyle = '#cfe3ff';
      g.fillText(state.small || '', 512, 250);
    }
    if (state.hint) {
      g.font = `600 34px ${FONT}`;
      g.fillStyle = '#b8ffcf';
      g.textAlign = 'center';
      const lines = state.hint.split('\n');
      lines.forEach((ln, i) => g.fillText(ln, 512, 310 + i * 40 - (lines.length - 1) * 20));
    }
    this.tex.needsUpdate = true;
  }
}

/** Felugró üzenet ("Kint!", "Pont!", stb.) */
export class Toast {
  constructor() {
    const p = makeCanvasPlane(1024, 256, 1.7, { depthTest: false, renderOrder: 40 });
    Object.assign(this, p);
    this.mesh.visible = false;
    this.timer = 0;
  }

  show(text, sub = '', color = '#ffffff', seconds = 2) {
    const g = this.ctx;
    g.clearRect(0, 0, 1024, 256);
    g.fillStyle = 'rgba(0, 0, 0, 0.55)';
    roundRect(g, 20, 20, 984, 216, 60);
    g.fill();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `900 ${sub ? 96 : 120}px ${FONT}`;
    g.fillStyle = color;
    g.fillText(text, 512, sub ? 100 : 128);
    if (sub) {
      g.font = `600 46px ${FONT}`;
      g.fillStyle = '#e8eefc';
      g.fillText(sub, 512, 185);
    }
    this.tex.needsUpdate = true;
    this.mesh.visible = true;
    this.timer = seconds;
    this.age = 0;
  }

  update(dt) {
    if (!this.mesh.visible) return;
    this.timer -= dt;
    this.age += dt;
    const s = Math.min(1, this.age * 6);
    const k = 0.7 + 0.3 * s;
    this.mesh.scale.set(k, k, 1);
    this.mesh.material.opacity = Math.min(1, this.timer * 3);
    if (this.timer <= 0) this.mesh.visible = false;
  }
}
