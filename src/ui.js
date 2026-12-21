// VR-ban is használható 3D felület: neon üveg menü, LED kivetítős eredményjelző, felugró üzenetek
import * as THREE from 'three';

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

function roundRect(g, x, y, w, h, r) {
  r = Math.min(r, h / 2, w / 2);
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
  tex.anisotropy = 8;
  const height = (width * ch) / cw;
  const mat = new THREE.MeshBasicMaterial({
    map: tex, transparent: true, depthWrite: false,
    depthTest: opts.depthTest !== false, side: THREE.DoubleSide, fog: false,
  });
  // a tónusleképezés (ACES) kicsit tompít: ezt egyenlítjük ki
  mat.color.setScalar(opts.gain || 1.25);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.renderOrder = opts.renderOrder || 0;
  return { canvas, ctx, tex, mesh, width, height };
}

/** Kis röplabda ikon (adogató jelző, díszítés). */
function ballIcon(g, x, y, r) {
  g.save();
  g.translate(x, y);
  g.fillStyle = '#ffd23a';
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#1b4fc4';
  g.lineWidth = r * 0.16;
  for (let i = 0; i < 3; i++) {
    g.rotate((Math.PI * 2) / 3);
    g.beginPath(); g.arc(r * 0.95, 0, r * 0.95, Math.PI * 0.62, Math.PI * 1.38); g.stroke();
  }
  g.restore();
}

/** Menü panel gombokkal – neon keretes üveg. */
export class MenuPanel {
  constructor() {
    const p = makeCanvasPlane(1024, 1280, 1.05, { depthTest: false, renderOrder: 50, gain: 1.2 });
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
    const W = this.canvas.width, Hc = this.canvas.height;
    const page = this.page;
    const n = this.items.length;
    const subLines = page.subtitle ? String(page.subtitle).split('\n') : [];
    const subTop = 188 - (subLines.length - 1) * 21;
    this.top = Math.max(236, subLines.length ? subTop + subLines.length * 42 + 8 : 200);
    const footH = page.footer ? 74 : 34;
    this.rowH = Math.min(104, Math.floor((Hc - 30 - this.top - footH) / Math.max(1, n)));
    const k = this.rowH / 104;
    const used = this.top + n * this.rowH + footH;
    g.clearRect(0, 0, W, Hc);

    // háttér üveg + külső fény
    g.save();
    g.shadowColor = 'rgba(70, 190, 255, 0.55)';
    g.shadowBlur = 30;
    const bg = g.createLinearGradient(0, 0, 0, used);
    bg.addColorStop(0, 'rgba(10, 22, 50, 0.93)');
    bg.addColorStop(1, 'rgba(26, 10, 46, 0.93)');
    g.fillStyle = bg;
    roundRect(g, 20, 20, W - 40, used - 12, 52);
    g.fill();
    g.restore();
    g.save();
    roundRect(g, 20, 20, W - 40, used - 12, 52);
    g.clip();
    const sh = g.createLinearGradient(0, 0, W * 0.7, used * 0.55);
    sh.addColorStop(0, 'rgba(255,255,255,0.11)');
    sh.addColorStop(0.42, 'rgba(255,255,255,0.025)');
    sh.addColorStop(0.43, 'rgba(255,255,255,0)');
    g.fillStyle = sh;
    g.fillRect(0, 0, W, used);
    g.strokeStyle = 'rgba(120, 200, 255, 0.045)';
    g.lineWidth = 2;
    for (let y = 44; y < used; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.restore();
    const bd = g.createLinearGradient(0, 0, W, used);
    bd.addColorStop(0, '#3ee8ff');
    bd.addColorStop(0.5, '#b46bff');
    bd.addColorStop(1, '#ffa040');
    g.save();
    g.lineWidth = 5;
    g.strokeStyle = bd;
    g.shadowColor = 'rgba(140, 170, 255, 0.95)';
    g.shadowBlur = 16;
    roundRect(g, 20, 20, W - 40, used - 12, 52);
    g.stroke();
    g.restore();

    // cím
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.save();
    g.font = `900 84px ${FONT}`;
    const tg = g.createLinearGradient(0, 55, 0, 130);
    tg.addColorStop(0, '#fff4c8');
    tg.addColorStop(1, '#ffae35');
    g.shadowColor = 'rgba(255, 160, 50, 0.95)';
    g.shadowBlur = 26;
    g.fillStyle = tg;
    g.fillText(page.title, W / 2, 96);
    g.restore();
    const tw = Math.min(W * 0.7, g.measureText(page.title).width * 1.0 + 160);
    const lg = g.createLinearGradient(W / 2 - tw / 2, 0, W / 2 + tw / 2, 0);
    lg.addColorStop(0, 'rgba(62,232,255,0)');
    lg.addColorStop(0.5, 'rgba(62,232,255,0.95)');
    lg.addColorStop(1, 'rgba(62,232,255,0)');
    g.fillStyle = lg;
    g.fillRect(W / 2 - tw / 2, 146, tw, 3);
    if (subLines.length) {
      g.fillStyle = '#cfe6ff';
      g.font = `500 36px ${FONT}`;
      subLines.forEach((ln, i) => g.fillText(ln, W / 2, subTop + i * 42));
    }

    // gombok
    this.items.forEach((it, i) => {
      const y = this.top + i * this.rowH;
      const bh = this.rowH - 16, x0 = 64, bw = W - 128;
      const hov = i === this.hover && !it.disabled;
      g.save();
      let txt = '#eef7ff';
      if (it.disabled) {
        g.fillStyle = 'rgba(255,255,255,0.035)';
        roundRect(g, x0, y, bw, bh, bh / 2);
        g.fill();
        txt = '#9fb4d0';
      } else if (hov) {
        const hg = g.createLinearGradient(x0, y, x0 + bw, y + bh);
        hg.addColorStop(0, '#ffe066');
        hg.addColorStop(1, '#ff8a3d');
        g.shadowColor = 'rgba(255, 160, 60, 0.95)';
        g.shadowBlur = 28;
        g.fillStyle = hg;
        roundRect(g, x0, y, bw, bh, bh / 2);
        g.fill();
        txt = '#1c0f2e';
      } else if (it.primary) {
        const pg = g.createLinearGradient(x0, y, x0 + bw, y + bh);
        pg.addColorStop(0, 'rgba(24, 150, 255, 0.96)');
        pg.addColorStop(1, 'rgba(130, 70, 255, 0.96)');
        g.shadowColor = 'rgba(70, 150, 255, 0.8)';
        g.shadowBlur = 16;
        g.fillStyle = pg;
        roundRect(g, x0, y, bw, bh, bh / 2);
        g.fill();
        txt = '#ffffff';
      } else {
        g.fillStyle = 'rgba(255,255,255,0.075)';
        roundRect(g, x0, y, bw, bh, bh / 2);
        g.fill();
        const sg = g.createLinearGradient(x0, 0, x0 + bw, 0);
        sg.addColorStop(0, 'rgba(62,232,255,0.75)');
        sg.addColorStop(1, 'rgba(180,107,255,0.75)');
        g.lineWidth = 2.5;
        g.strokeStyle = sg;
        g.stroke();
      }
      g.restore();
      g.fillStyle = txt;
      const cy = y + bh / 2 + 2;
      g.font = `700 ${Math.round(44 * Math.max(0.82, k))}px ${FONT}`;
      if (it.value !== undefined) {
        g.textAlign = 'left';
        g.fillText(it.label, x0 + 40, cy);
        g.textAlign = 'right';
        g.font = `600 ${Math.round(38 * Math.max(0.85, k))}px ${FONT}`;
        const vx = x0 + bw - 74;
        g.fillText(it.value, vx, cy);
        const vw = g.measureText(it.value).width;
        // nyíl chipek
        g.fillStyle = hov ? 'rgba(28,15,46,0.85)' : 'rgba(62,232,255,0.9)';
        const tri = (x, dir) => {
          g.beginPath();
          g.moveTo(x + dir * 10, cy);
          g.lineTo(x - dir * 8, cy - 12);
          g.lineTo(x - dir * 8, cy + 12);
          g.closePath();
          g.fill();
        };
        tri(vx + 36, 1);
        tri(vx - vw - 30, -1);
      } else {
        g.textAlign = 'center';
        g.fillText(it.label, W / 2, cy);
      }
    });
    if (page.footer) {
      g.textAlign = 'center';
      g.fillStyle = '#a9c3e6';
      g.font = `500 30px ${FONT}`;
      g.fillText(page.footer, W / 2, this.top + n * this.rowH + 30);
    }
    this.tex.needsUpdate = true;
  }

  /** uv → gomb index (−1 ha semmi). */
  itemAt(uv) {
    if (!uv) return -1;
    const x = uv.x * this.canvas.width;
    const y = (1 - uv.y) * this.canvas.height;
    if (x < 64 || x > this.canvas.width - 64) return -1;
    const i = Math.floor((y - this.top) / this.rowH);
    if (i < 0 || i >= this.items.length) return -1;
    if ((y - this.top) % this.rowH > this.rowH - 16) return -1;
    return i;
  }

  setHover(i) {
    if (i !== this.hover) { this.hover = i; this.draw(); return true; }
    return false;
  }

  /** Bal/jobb oldali kattintás – értékek visszaléptetéséhez. */
  sideAt(uv) { return uv && uv.x < 0.5 ? -1 : 1; }
}

// LED fal: a vászon tartalma pixelenként (LED pontokként) jelenik meg, távolról simán összemosódik
const LED_VS = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const LED_FS = /* glsl */`
uniform sampler2D map;
uniform vec2 uGrid;
uniform float uGain;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 cells = vUv * uGrid;
  vec2 cid = floor(cells) + 0.5;
  vec3 c = textureGrad(map, cid / uGrid, dFdx(vUv), dFdy(vUv)).rgb;
  vec2 f = fract(cells) - 0.5;
  float d = length(f);
  float px = max(fwidth(cells.x), fwidth(cells.y));
  float dotm = 1.0 - smoothstep(0.36 - px * 0.5, 0.36 + px * 0.5, d);
  float m = mix(dotm * 1.55, 0.62, smoothstep(0.35, 0.9, px));
  float scan = 0.96 + 0.04 * sin(vUv.y * 40.0 - uTime * 6.0);
  vec3 col = c * m * uGain * scan + vec3(0.004, 0.006, 0.01);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Eredményjelző: LED kivetítő fém kerettel és lábakkal. */
export class Scoreboard {
  constructor() {
    const cw = 1024, ch = 400;
    const canvas = document.createElement('canvas');
    canvas.width = cw; canvas.height = ch;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 8;
    const SW = 2.4, SH = (SW * ch) / cw;
    this.SW = SW; this.SH = SH;
    this.mesh = new THREE.Group();
    this.screenMat = new THREE.ShaderMaterial({
      uniforms: { map: { value: this.tex }, uGrid: { value: new THREE.Vector2(384, 150) }, uGain: { value: 2.1 }, uTime: { value: 0 } },
      vertexShader: LED_VS, fragmentShader: LED_FS, fog: false,
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), this.screenMat);
    screen.position.z = 0.061;
    this.screen = screen;
    const metal = new THREE.MeshStandardMaterial({ color: 0x252a33, metalness: 0.75, roughness: 0.38 });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(SW + 0.18, SH + 0.18, 0.12), metal);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(SW + 0.18, 0.045, 0.125), new THREE.MeshStandardMaterial({
      color: 0x101010, emissive: new THREE.Color(1.0, 0.55, 0.15), emissiveIntensity: 2.2,
    }));
    strip.position.y = -SH / 2 - 0.09;
    const top = new THREE.Mesh(new THREE.BoxGeometry(SW + 0.18, 0.03, 0.125), new THREE.MeshStandardMaterial({
      color: 0x101010, emissive: new THREE.Color(0.2, 0.8, 1.2), emissiveIntensity: 2.0,
    }));
    top.position.y = SH / 2 + 0.09;
    this.legs = [];
    const legGeo = new THREE.CylinderGeometry(0.05, 0.06, 1, 12);
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(legGeo, metal);
      leg.position.x = s * SW * 0.36;
      leg.position.z = -0.02;
      leg.castShadow = true;
      this.legs.push(leg);
      this.mesh.add(leg);
    }
    frame.castShadow = true;
    this.mesh.add(frame, screen, strip, top);
    this.state = null;
  }

  /** Elhelyezés: a lábak mindig a földig érnek. */
  place(x, y, z, s) {
    this.mesh.position.set(x, y, z);
    this.mesh.scale.setScalar(s);
    const legTop = -this.SH / 2 - 0.09;
    const len = Math.max(0.1, y / s + legTop);
    for (const L of this.legs) {
      L.scale.y = len;
      L.position.y = legTop - len / 2;
    }
  }

  update(dt) { this.screenMat.uniforms.uTime.value += dt; }

  set(state) {
    const key = JSON.stringify(state);
    if (key === this._key) return;
    this._key = key;
    const g = this.ctx;
    const W = 1024, H = 400;
    g.fillStyle = '#000000';
    g.fillRect(0, 0, W, H);
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    const glowText = (txt, x, y, font, color, blur = 18) => {
      g.save();
      g.font = font;
      g.shadowColor = color;
      g.shadowBlur = blur;
      g.fillStyle = color;
      g.fillText(txt, x, y);
      g.restore();
    };
    if (state.kind === 'match') {
      // csapat panelek
      const team = (x, label, col, bgc) => {
        const grd = g.createLinearGradient(0, 20, 0, 300);
        grd.addColorStop(0, bgc);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = grd;
        roundRect(g, x - 200, 20, 400, 290, 30);
        g.fill();
        glowText(label, x, 62, `800 48px ${FONT}`, col, 12);
      };
      team(222, 'TE', '#5fe0ff', 'rgba(20,110,200,0.55)');
      team(802, 'GÉP', '#ff7a5c', 'rgba(200,50,30,0.55)');
      glowText(String(state.p), 222, 196, `900 180px ${FONT}`, '#ffffff', 22);
      glowText(String(state.a), 802, 196, `900 180px ${FONT}`, '#ffffff', 22);
      glowText('SZETT', 512, 70, `800 40px ${FONT}`, '#ffd25a', 10);
      glowText(`${state.ps} : ${state.as}`, 512, 135, `900 76px ${FONT}`, '#ffd25a', 16);
      glowText(`${state.target} pontig`, 512, 205, `600 34px ${FONT}`, '#cfe6ff', 6);
      // adogató jelző
      ballIcon(g, state.server === 'player' ? 222 + 155 : 802 - 155, 196, 22);
    } else {
      glowText(state.title, 512, 66, `800 58px ${FONT}`, '#ffd25a', 14);
      glowText(state.big, 512, 172, `900 104px ${FONT}`, '#ffffff', 20);
      glowText(state.small || '', 512, 250, `600 38px ${FONT}`, '#9fe8ff', 8);
      ballIcon(g, 80, 66, 26);
      ballIcon(g, W - 80, 66, 26);
    }
    // alsó futó sáv
    const bar = g.createLinearGradient(0, 0, W, 0);
    bar.addColorStop(0, 'rgba(62,232,255,0.0)');
    bar.addColorStop(0.5, 'rgba(62,232,255,0.8)');
    bar.addColorStop(1, 'rgba(62,232,255,0.0)');
    g.fillStyle = bar;
    g.fillRect(40, 282, W - 80, 3);
    if (state.hint) {
      const lines = state.hint.split('\n');
      lines.forEach((ln, i) => glowText(ln, 512, 330 + i * 40 - (lines.length - 1) * 20, `700 36px ${FONT}`, '#9dffc0', 8));
    } else {
      glowText('★ STRAND KUPA ★', 512, 330, `800 34px ${FONT}`, '#ff9fd0', 8);
    }
    this.tex.needsUpdate = true;
  }
}

const backOut = (x) => {
  const c1 = 1.9, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

/** Felugró üzenet ("Kint!", "Pont!", stb.) – neon felirat, rugós megjelenés. */
export class Toast {
  constructor() {
    const p = makeCanvasPlane(1024, 256, 1.7, { depthTest: false, renderOrder: 40, gain: 1.25 });
    Object.assign(this, p);
    this.mesh.visible = false;
    this.timer = 0;
    this.age = 0;
  }

  show(text, sub = '', color = '#ffffff', seconds = 2) {
    const g = this.ctx;
    g.clearRect(0, 0, 1024, 256);
    g.save();
    const bg = g.createLinearGradient(0, 30, 0, 230);
    bg.addColorStop(0, 'rgba(8, 14, 32, 0.8)');
    bg.addColorStop(1, 'rgba(30, 10, 44, 0.8)');
    g.fillStyle = bg;
    roundRect(g, 26, 30, 972, 196, 98);
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = color;
    g.shadowColor = color;
    g.shadowBlur = 22;
    g.stroke();
    g.restore();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const y = sub ? 104 : 128;
    g.font = `900 ${sub ? 92 : 112}px ${FONT}`;
    g.save();
    g.shadowColor = color;
    g.shadowBlur = 30;
    g.fillStyle = color;
    g.fillText(text, 512, y);
    g.restore();
    g.fillStyle = 'rgba(255,255,255,0.5)';
    g.fillText(text, 512, y);
    if (sub) {
      g.font = `600 44px ${FONT}`;
      g.fillStyle = '#e8eefc';
      g.fillText(sub, 512, 182);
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
    const x = Math.min(1, this.age / 0.38);
    const k = 0.45 + 0.55 * backOut(x);
    this.mesh.scale.set(k, k, 1);
    this.mesh.material.opacity = Math.min(1, this.timer * 3.5, this.age * 8);
    if (this.timer <= 0) this.mesh.visible = false;
  }
}
