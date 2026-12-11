// On-screen interface: contract card, money, machine panel, key hints, prompts, minimap, waypoint.
import * as THREE from 'three';
import { formatMoney, clamp } from '../core/util.js';
import { MAT } from '../world/terrain.js';
import * as L from '../world/layout.js';

const ICONS = {
  excavator: '<svg viewBox="0 0 64 40"><path d="M6 30h30v6H6z M10 24h22v6H10z M16 14h10v10H16z M26 18l14-12 14 6-4 4-10-3-10 9z M50 12l6 14-8 2-4-10z" fill="currentColor"/></svg>',
  truck: '<svg viewBox="0 0 64 40"><path d="M4 12h32l6 10v10H4z M42 16h10l8 8v8H42z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="26" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',
  mixer: '<svg viewBox="0 0 64 40"><ellipse cx="24" cy="18" rx="18" ry="11" fill="currentColor"/><path d="M42 14h10l8 8v10H42z M4 28h40v4H4z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',
  crane: '<svg viewBox="0 0 64 40"><path d="M4 26h52v6H4z M20 20h14v6H20z M24 22L58 4l2 3-34 18z M56 6v22" stroke="currentColor" stroke-width="2" fill="currentColor"/><circle cx="12" cy="34" r="4" fill="currentColor"/><circle cx="46" cy="34" r="4" fill="currentColor"/></svg>',
};

const NAMES = { excavator: 'Excavator', truck: 'Dump Truck', mixer: 'Mixer', crane: 'Crane' };

export class Hud {
  constructor(game) {
    this.game = game;
    const root = document.getElementById('ui');
    this.root = root;
    root.innerHTML = `
      <div class="hud-tl">
        <div class="money"><span class="coin">$</span><span id="money">0</span></div>
        <div class="contract" id="contract">
          <div class="c-title" id="c-title"></div>
          <div class="c-sub" id="c-sub"></div>
          <div class="c-items" id="c-items"></div>
        </div>
      </div>
      <div class="hud-tr">
        <canvas id="minimap" width="180" height="180"></canvas>
        <div class="tr-buttons">
          <button class="ibtn" id="btn-mute" title="Sound on / off">🔊</button>
          <button class="ibtn" id="btn-shop" title="Upgrades (O)">🛠</button>
          <button class="ibtn" id="btn-help" title="Controls (F1)">?</button>
          <button class="ibtn" id="btn-pause" title="Pause (P)">❚❚</button>
        </div>
      </div>
      <div class="hud-bl" id="keys"></div>
      <div class="hud-br" id="machine"></div>
      <div class="prompt" id="prompt"></div>
      <div class="hint" id="hint"></div>
      <div class="toasts" id="toasts"></div>
      <div class="banner" id="banner"><div class="b-title"></div><div class="b-text"></div></div>
      <div class="waypoint" id="waypoint"><div class="wp-arrow"></div><div class="wp-label"></div></div>
      <div class="fleet" id="fleet"></div>
      <div class="fade" id="fade"></div>
      <div class="lmi" id="lmi"></div>
    `;
    this.el = (id) => root.querySelector('#' + id);
    this.moneyEl = this.el('money');
    this.titleEl = this.el('c-title');
    this.subEl = this.el('c-sub');
    this.itemsEl = this.el('c-items');
    this.keysEl = this.el('keys');
    this.machineEl = this.el('machine');
    this.promptEl = this.el('prompt');
    this.hintEl = this.el('hint');
    this.toastsEl = this.el('toasts');
    this.bannerEl = this.el('banner');
    this.wpEl = this.el('waypoint');
    this.fleetEl = this.el('fleet');
    this.fadeEl = this.el('fade');
    this.map = this.el('minimap');
    this.mapCtx = this.map.getContext('2d');
    this.lastKeys = '';
    this.lastItems = '';
    this.lastMachine = '';
    this.hintTimer = 0;
    this.bannerTimer = 0;
    this.shownMoney = 0;
    this._v = new THREE.Vector3();
    this.buildFleet();
    this.el('btn-pause').onclick = () => game.menus?.openPause();
    this.el('btn-help').onclick = () => game.menus?.openHelp();
    this.el('btn-shop').onclick = () => game.menus?.openShop();
    const mute = this.el('btn-mute');
    const syncMute = () => { mute.textContent = game.settings.master > 0 ? '🔊' : '🔇'; };
    mute.onclick = () => {
      if (game.settings.master > 0) { this._lastMaster = game.settings.master; game.setSetting('master', 0); }
      else game.setSetting('master', this._lastMaster || 0.85);
      syncMute();
    };
    syncMute();
    for (const b of root.querySelectorAll('button')) b.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.drawMapBase();
  }

  buildFleet() {
    const g = this.game;
    this.fleetEl.innerHTML = '';
    g.vehicles.forEach((v, i) => {
      const b = document.createElement('button');
      b.className = 'fleet-btn';
      b.innerHTML = `<span class="fk">${i + 1}</span>${ICONS[v.type] || ''}<span class="fn">${NAMES[v.type] || v.name}</span>`;
      b.onclick = () => g.callMachine(v);
      b.addEventListener('pointerdown', (e) => e.stopPropagation());
      this.fleetEl.appendChild(b);
      v._fleetBtn = b;
    });
  }

  // ---------- messages ----------
  toast(text, sub = '', type = '') {
    const d = document.createElement('div');
    d.className = 'toast ' + type;
    d.innerHTML = `<b>${text}</b>${sub ? `<span>${sub}</span>` : ''}`;
    this.toastsEl.appendChild(d);
    setTimeout(() => d.classList.add('out'), 2300);
    setTimeout(() => d.remove(), 2900);
    while (this.toastsEl.children.length > 4) this.toastsEl.firstChild.remove();
  }

  banner(title, text, time = 4.5) {
    this.bannerEl.querySelector('.b-title').textContent = title;
    this.bannerEl.querySelector('.b-text').textContent = text;
    this.bannerEl.classList.add('show');
    this.bannerTimer = time;
  }

  hint(text, time = 4) {
    this.hintEl.textContent = text;
    this.hintEl.classList.add('show');
    this.hintTimer = time;
  }

  fade(on) {
    this.fadeEl.classList.toggle('on', on);
  }

  // ---------- per frame ----------
  update(dt) {
    const g = this.game;
    // money counter rolls up
    const m = g.jobs.money;
    this.shownMoney += (m - this.shownMoney) * Math.min(1, dt * 6);
    if (Math.abs(m - this.shownMoney) < 1) this.shownMoney = m;
    this.moneyEl.textContent = formatMoney(this.shownMoney).slice(1);
    // contract card
    const o = g.jobs.objectives();
    const key = JSON.stringify(o);
    if (key !== this.lastItems) {
      this.lastItems = key;
      this.titleEl.textContent = o.title;
      this.subEl.textContent = o.sub;
      this.itemsEl.innerHTML = o.items
        .map((it) => `<div class="c-item ${it.progress >= 1 ? 'done' : ''}"><div class="c-row"><span>${it.text}</span><span class="c-val">${it.label}</span></div><div class="bar"><i style="width:${Math.round(it.progress * 100)}%"></i></div></div>`)
        .join('');
    }
    // timers
    if (this.hintTimer > 0) {
      this.hintTimer -= dt;
      if (this.hintTimer <= 0) this.hintEl.classList.remove('show');
    }
    if (this.bannerTimer > 0) {
      this.bannerTimer -= dt;
      if (this.bannerTimer <= 0) this.bannerEl.classList.remove('show');
    }
    this.updatePrompt();
    this.updateKeys();
    this.updateMachine();
    this.updateWaypoint();
    this.updateFleet();
    this.drawMap();
  }

  updatePrompt() {
    const g = this.game;
    let txt = '';
    const k = (c) => `<kbd>${g.input.keyLabel(c)}</kbd>`;
    if (!g.active) {
      const v = g.nearestVehicle();
      if (v) txt = (g.touch ? '' : k('KeyF') + ' ') + 'Get in the ' + (NAMES[v.type] || v.name);
    } else {
      const a = g.active;
      if (a.type === 'mixer') {
        const h = a.hud();
        if (h.loading) txt = 'Loading concrete… ' + Math.round((h.load / a.capacity) * 100) + '%';
        else if (h.inBay && h.load >= a.capacity - 0.01) txt = 'Drum full - drive to the formwork';
      }
      if (a.type === 'crane' && a.mode === 'work' && a.outrig < 0.98) txt = 'Setting up outriggers…';
      if (a.type === 'crane' && a.mode === 'work' && a.outrig >= 0.98 && !a.load) {
        const c = g.jobs.pickupCandidate(a.hook);
        if (c) txt = (g.touch ? 'Tap HOOK' : k('Space')) + ' Hook on';
      }
      if (a.type === 'crane' && a.load) {
        const h = a.hud();
        if (h.slot && h.slot.ok && h.resting) txt = (g.touch ? 'Tap HOOK' : k('Space')) + ' Release - it fits!';
        else if (h.resting) txt = (g.touch ? 'Tap HOOK' : k('Space')) + ' Release here';
      }
    }
    if (txt !== this._prompt) {
      this._prompt = txt;
      this.promptEl.innerHTML = txt;
      this.promptEl.classList.toggle('show', !!txt);
    }
  }

  updateKeys() {
    const g = this.game;
    if (g.touch || !g.settings.hints) {
      if (this.lastKeys) { this.keysEl.innerHTML = ''; this.lastKeys = ''; }
      return;
    }
    const k = (c) => `<kbd>${g.input.keyLabel(c)}</kbd>`;
    const rows = [];
    const a = g.active;
    if (!a) {
      rows.push([k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), 'Walk'], [k('ShiftLeft'), 'Run'], [k('KeyF'), 'Get in'], ['1-4', 'Call a machine'], ['Mouse drag', 'Look']);
    } else if (a.type === 'excavator') {
      if (a.mode === 'drive') {
        rows.push([k('KeyW') + k('KeyS'), 'Tracks fwd / back'], [k('KeyA') + k('KeyD'), 'Turn'], [k('ArrowUp') + k('ArrowDown'), 'Boom up / down'], [k('ArrowLeft') + k('ArrowRight'), 'Bucket curl / open'], [k('Tab'), '<b>DIG mode</b>']);
      } else {
        rows.push([k('KeyW') + k('KeyS'), 'Raise / lower arm'], [k('KeyA') + k('KeyD'), 'Swing'], [k('ArrowUp') + k('ArrowDown'), 'Reach out / pull in'], [k('ArrowLeft'), 'Scoop (curl)'], [k('ArrowRight'), 'Dump (open)'], [k('Tab'), 'DRIVE mode']);
      }
    } else if (a.type === 'truck') {
      rows.push([k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), 'Drive'], [k('Space'), 'Brake'], [k('ArrowUp') + k('ArrowDown'), 'Tip body up / down'], [k('KeyH'), 'Horn']);
    } else if (a.type === 'mixer') {
      rows.push([k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), 'Drive'], [k('Space'), 'Brake'], ['Stop under chute', 'Load concrete'], [k('ArrowUp'), 'Pour (hold)'], [k('KeyQ') + k('KeyE'), 'Swing chute']);
    } else if (a.type === 'crane') {
      if (a.mode === 'drive') rows.push([k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), 'Drive'], [k('Space'), 'Brake'], [k('Tab'), '<b>Set up outriggers</b>']);
      else if (a.controlScheme === 'simple') rows.push([k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), 'Move the hook'], [k('ArrowUp') + k('ArrowDown'), 'Hoist up / down'], [k('KeyQ') + k('KeyE'), 'Turn load'], [k('Space'), 'Hook / release'], [k('KeyC'), 'Hook camera'], [k('Tab'), 'Stow & drive']);
      else rows.push([k('KeyA') + k('KeyD'), 'Slew'], [k('KeyW') + k('KeyS'), 'Boom up / down'], [k('ArrowLeft') + k('ArrowRight'), 'Telescope in / out'], [k('ArrowUp') + k('ArrowDown'), 'Hoist up / down'], [k('KeyQ') + k('KeyE'), 'Turn load'], [k('Space'), 'Hook / release'], [k('Tab'), 'Stow & drive']);
    }
    if (a) rows.push([k('KeyF'), 'Get out'], [k('KeyC'), 'Camera']);
    const html = rows.map(([kk, t]) => `<div class="krow"><span class="kk">${kk}</span><span>${t}</span></div>`).join('');
    if (html !== this.lastKeys) {
      this.lastKeys = html;
      this.keysEl.innerHTML = html;
    }
  }

  updateMachine() {
    const g = this.game, a = g.active;
    if (!a) {
      if (this.lastMachine) { this.machineEl.innerHTML = ''; this.machineEl.classList.remove('show'); this.lastMachine = ''; }
      return;
    }
    const h = a.hud();
    let html = `<div class="m-name">${NAMES[a.type] || a.name}${h.mode ? `<span class="badge ${h.mode}">${h.mode === 'dig' ? 'DIG' : h.mode === 'work' ? 'CRANE' : 'DRIVE'}</span>` : ''}</div>`;
    const gauge = (label, val, max, unit, cls = '') => `<div class="gauge ${cls}"><div class="g-row"><span>${label}</span><span>${val.toFixed(val < 10 ? 1 : 0)}${unit} / ${max}${unit}</span></div><div class="bar"><i style="width:${clamp((val / max) * 100, 0, 100)}%"></i></div></div>`;
    if (a.type !== 'crane' || h.mode !== 'work') html += `<div class="speed"><b>${Math.round(h.speed)}</b> km/h${h.gear !== undefined ? `<span class="gear">${h.gear < 0 ? 'R' : h.speed < 0.5 ? 'N' : h.gear}</span>` : ''}</div>`;
    if (a.type === 'excavator') html += gauge('Bucket', h.fill, h.capacity, ' m³');
    if (a.type === 'truck') html += gauge('Load', h.load, h.capacity, ' m³') + (h.tip > 0.02 ? `<div class="g-note">Body raised ${Math.round(h.tip * 57)}°</div>` : '');
    if (a.type === 'mixer') html += gauge('Concrete', h.load, h.capacity, ' m³', 'grey') + (h.pour > 0.05 ? '<div class="g-note pour">Pouring…</div>' : '');
    if (a.type === 'crane' && h.mode === 'work') {
      const util = clamp(h.util, 0, 1.2);
      html += `<div class="crane-info"><div><span>Radius</span><b>${h.radius.toFixed(1)} m</b></div><div><span>Boom</span><b>${h.boom.toFixed(1)} m</b></div><div><span>Hook</span><b>${h.hookH.toFixed(1)} m</b></div><div><span>Load</span><b>${h.load.toFixed(1)} t</b></div></div>`;
      html += `<div class="gauge lmi-g ${h.overload ? 'over' : util > 0.85 ? 'warn' : ''}"><div class="g-row"><span>Load moment</span><span>${Math.round(util * 100)}% · max ${h.capacity.toFixed(1)} t</span></div><div class="bar"><i style="width:${Math.min(100, util * 100)}%"></i></div></div>`;
      if (h.overload) html += '<div class="g-note warn">OVERLOAD - raise the boom or pull it in</div>';
    }
    if (html !== this.lastMachine) {
      this.lastMachine = html;
      this.machineEl.innerHTML = html;
      this.machineEl.classList.add('show');
    }
  }

  updateWaypoint() {
    const g = this.game;
    const w = g.jobs.waypoint();
    if (!w || g.menus?.open) {
      this.wpEl.style.display = 'none';
      return;
    }
    const T = g.world.terrain;
    const y = w.y !== undefined ? w.y + 1.2 : T.heightAt(w.x, w.z) + 3.5;
    const p = this._v.set(w.x, y, w.z);
    const cam = g.camera;
    const focus = g.active ? g.active.pos : g.player.pos;
    const dist = Math.hypot(w.x - focus.x, w.z - focus.z);
    p.project(cam);
    const W = window.innerWidth, H = window.innerHeight;
    let x = (p.x * 0.5 + 0.5) * W, yy = (-p.y * 0.5 + 0.5) * H;
    const behind = p.z > 1;
    if (behind) { x = W - x; yy = H - yy; }
    const m = 46;
    const off = behind || x < m || x > W - m || yy < m + 60 || yy > H - m - 70;
    if (dist < 7 && !off && w.label !== 'Target' && w.label !== 'Next element') {
      this.wpEl.style.display = 'none';
      return;
    }
    x = clamp(x, m, W - m);
    yy = clamp(yy, m + 60, H - m - 70);
    this.wpEl.style.display = 'block';
    this.wpEl.style.transform = `translate(${x}px, ${yy}px)`;
    this.wpEl.classList.toggle('edge', off);
    if (off) {
      const ang = Math.atan2(yy - H / 2, x - W / 2);
      this.wpEl.querySelector('.wp-arrow').style.transform = `rotate(${ang + Math.PI / 2}rad)`;
    } else this.wpEl.querySelector('.wp-arrow').style.transform = '';
    const label = w.label + (dist > 8 ? ' · ' + Math.round(dist) + ' m' : '');
    if (label !== this._wpLabel) {
      this._wpLabel = label;
      this.wpEl.querySelector('.wp-label').textContent = label;
    }
  }

  updateFleet() {
    for (const v of this.game.vehicles) v._fleetBtn && v._fleetBtn.classList.toggle('active', v === this.game.active);
  }

  // ---------- minimap ----------
  drawMapBase() {
    const c = document.createElement('canvas');
    c.width = c.height = 360;
    const ctx = c.getContext('2d');
    const s = 360 / 224;
    const tx = (x) => (x + 112) * s;
    ctx.fillStyle = '#3d5a2e';
    ctx.fillRect(0, 0, 360, 360);
    ctx.fillStyle = '#2d4523';
    ctx.fillRect(0, 0, 360, 10 * s); ctx.fillRect(0, 350 - 10 * s, 360, 30);
    // zones
    const zc = { depot: '#7d7a72', plant: '#a7a7a2', spoil: '#6b4a2f', quarry: '#8a8579' };
    for (const k in L.ZONES) {
      const z = L.ZONES[k];
      ctx.fillStyle = zc[k];
      ctx.fillRect(tx(z.x - z.w / 2), tx(z.z - z.d / 2), z.w * s, z.d * s);
    }
    // roads
    ctx.strokeStyle = '#2b2d30';
    ctx.lineCap = 'butt';
    for (const r of L.ROADS) {
      ctx.lineWidth = r.w * s;
      ctx.beginPath(); ctx.moveTo(tx(r.x0), tx(r.z0)); ctx.lineTo(tx(r.x1), tx(r.z1)); ctx.stroke();
    }
    ctx.strokeStyle = '#8f8a80';
    for (const r of L.DRIVES) {
      ctx.lineWidth = r.w * s;
      ctx.beginPath(); ctx.moveTo(tx(r.x0), tx(r.z0)); ctx.lineTo(tx(r.x1), tx(r.z1)); ctx.stroke();
    }
    // labels
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = 'bold 15px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('DEPOT', tx(L.ZONES.depot.x), tx(L.ZONES.depot.z) + 5);
    ctx.fillText('PLANT', tx(L.ZONES.plant.x), tx(L.ZONES.plant.z) + 5);
    ctx.fillText('SPOIL', tx(L.ZONES.spoil.x), tx(L.ZONES.spoil.z) + 5);
    ctx.fillText('GRAVEL', tx(L.ZONES.quarry.x), tx(L.ZONES.quarry.z) + 5);
    this.mapBase = c;
  }

  drawMap() {
    const g = this.game;
    const ctx = this.mapCtx;
    const S = 180;
    const range = 70; // metres shown from centre to edge
    const f = g.active ? g.active.pos : g.player.pos;
    const k = S / 2 / range;
    ctx.save();
    ctx.clearRect(0, 0, S, S);
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2);
    ctx.clip();
    // north-up map centred on the player
    const bs = 360 / 224;
    const bx = (f.x + 112) * bs, bz = (f.z + 112) * bs;
    const span = (range * 2) * bs;
    ctx.drawImage(this.mapBase, bx - span / 2, bz - span / 2, span, span, 0, 0, S, S);
    const P = (x, z) => [S / 2 + (x - f.x) * k, S / 2 + (z - f.z) * k];
    // plots
    for (const p of g.jobs.plots) {
      const [x, y] = P(p.def.x, p.def.z);
      const cur = p === g.jobs.plot;
      ctx.fillStyle = p.state === 'done' ? '#c9b9a0' : cur ? 'rgba(242,183,5,0.55)' : 'rgba(255,255,255,0.18)';
      ctx.fillRect(x - p.lot.hx * k, y - p.lot.hz * k, p.lot.hx * 2 * k, p.lot.hz * 2 * k);
      if (p.state === 'done') {
        ctx.fillStyle = '#a0522d';
        ctx.fillRect(x - p.pit.hx * k, y - p.pit.hz * k, p.pit.hx * 2 * k, p.pit.hz * 2 * k);
      }
    }
    // machines
    for (const v of g.vehicles) {
      const [x, y] = P(v.pos.x, v.pos.z);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-v.heading);
      ctx.fillStyle = v === g.active ? '#ffd23f' : '#f0a020';
      ctx.strokeStyle = '#222';
      ctx.lineWidth = 1;
      ctx.fillRect(-3, -5, 6, 10);
      ctx.strokeRect(-3, -5, 6, 10);
      ctx.restore();
    }
    // waypoint
    const w = g.jobs.waypoint();
    if (w) {
      let [x, y] = P(w.x, w.z);
      const dx = x - S / 2, dy = y - S / 2, d = Math.hypot(dx, dy);
      if (d > S / 2 - 10) { x = S / 2 + (dx / d) * (S / 2 - 10); y = S / 2 + (dy / d) * (S / 2 - 10); }
      ctx.fillStyle = '#4fc3ff';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // player arrow (camera facing)
    ctx.translate(S / 2, S / 2);
    const yaw = g.rig.yaw;
    ctx.rotate(-yaw);
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(5, 6); ctx.lineTo(0, 3); ctx.lineTo(-5, 6); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('N', S / 2, 14);
  }
}
