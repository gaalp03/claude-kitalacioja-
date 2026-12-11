// Modal screens: pause, settings, controls, upgrades shop and the "house handed over" results.
import { formatMoney } from '../core/util.js';

export const UPGRADES = [
  { id: 'bucket', title: 'Bigger bucket', desc: '+0.4 m³ per scoop', prices: [5000, 9000] },
  { id: 'hydraulics', title: 'Hydraulic pump', desc: 'Excavator arm moves 25% faster', prices: [4000, 8000] },
  { id: 'body', title: 'Truck body extension', desc: '+3 m³ per load', prices: [6000, 10000] },
  { id: 'engine', title: 'Turbo engines', desc: 'Trucks and mixer: +20% power and top speed', prices: [4000, 8000] },
  { id: 'drum', title: 'Large mixer drum', desc: '+2 m³ of concrete per trip', prices: [5000, 9000] },
  { id: 'winch', title: 'Crane winch & slew motors', desc: 'Hoist and slew 35% faster', prices: [4000, 7000] },
  { id: 'boom', title: 'Extra boom section', desc: '+6 m of reach', prices: [9000] },
];

export const PAINTS = [
  { id: 'yellow', title: 'Hardhat Yellow', color: 0xf0b21a, price: 0 },
  { id: 'orange', title: 'Safety Orange', color: 0xe8761c, price: 3000 },
  { id: 'white', title: 'Arctic White', color: 0xe9ecee, price: 3000 },
  { id: 'green', title: 'Forest Green', color: 0x3d7a43, price: 4000 },
  { id: 'blue', title: 'Royal Blue', color: 0x2f5fa8, price: 4000 },
  { id: 'black', title: 'Night Black', color: 0x2a2c30, price: 6000 },
];

export class Menus {
  constructor(game) {
    this.game = game;
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap';
    wrap.innerHTML = '<div class="modal" id="modal"></div>';
    document.body.appendChild(wrap);
    this.wrap = wrap;
    this.box = wrap.querySelector('#modal');
    this.open = null;
    wrap.addEventListener('pointerdown', (e) => e.stopPropagation());
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap && this.open !== 'result') this.close();
    });
  }

  show(name, html) {
    const g = this.game;
    if (!this.open) {
      g.setPaused(true);
      g.audio?.play('uiOpen');
    }
    this.open = name;
    this.box.innerHTML = html;
    this.wrap.classList.add('show');
    for (const b of this.box.querySelectorAll('button')) b.addEventListener('pointerenter', () => g.audio?.play('uiTick', { volume: 0.4 }));
  }

  close() {
    if (!this.open) return;
    this.open = null;
    this.wrap.classList.remove('show');
    this.game.audio?.play('uiClose');
    this.game.setPaused(false);
  }

  bind(sel, fn) {
    const el = this.box.querySelector(sel);
    if (el) el.onclick = (e) => { this.game.audio?.play('uiClick'); fn(e); };
  }

  openPause() {
    if (this.open === 'pause') return this.close();
    this.show('pause', `<h2>Paused</h2><p>${this.game.jobs.objectives().title}</p>
      <div class="mbtns">
        <button class="mbtn primary" id="m-resume">Resume</button>
        <button class="mbtn" id="m-shop">Upgrades</button>
        <div class="row2"><button class="mbtn" id="m-help">Controls</button><button class="mbtn" id="m-train">Replay training</button></div>
        <button class="mbtn" id="m-settings">Settings</button>
        ${this.game.jobs.plot ? '' : '<button class="mbtn" id="m-valley">Start a new valley (+25% pay)</button>'}
      </div>`);
    this.bind('#m-valley', () => this.game.newValley());
    this.bind('#m-resume', () => this.close());
    this.bind('#m-shop', () => this.openShop());
    this.bind('#m-help', () => this.openHelp());
    this.bind('#m-train', () => { this.game.tutorial.restart(); this.close(); });
    this.bind('#m-settings', () => this.openSettings());
  }

  openSettings() {
    const g = this.game, s = g.settings;
    const seg = (key, opts) => `<span class="seg" data-key="${key}">${opts.map(([v, t]) => `<button data-v="${v}" class="${String(s[key]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</span>`;
    this.show('settings', `<h2>Settings</h2>
      <div class="setting"><span>Master volume</span><input type="range" min="0" max="1" step="0.05" value="${s.master}" data-key="master"></div>
      <div class="setting"><span>Effects</span><input type="range" min="0" max="1" step="0.05" value="${s.sfx}" data-key="sfx"></div>
      <div class="setting"><span>Music</span><input type="range" min="0" max="1" step="0.05" value="${s.music}" data-key="music"></div>
      <div class="setting"><span>Graphics</span>${seg('quality', [['low', 'Low'], ['medium', 'Medium'], ['high', 'High']])}</div>
      <div class="setting"><span>Excavator controls</span>${seg('scheme', [['simple', 'Simple'], ['pro', 'Pro']])}</div>
      <div class="setting"><span>Key hints</span>${seg('hints', [['true', 'On'], ['false', 'Off']])}</div>
      <div class="setting"><span>Camera follows machine</span>${seg('follow', [['true', 'On'], ['false', 'Off']])}</div>
      <div class="mbtns"><button class="mbtn primary" id="m-back">Done</button><button class="mbtn" id="m-reset">Start over</button></div>`);
    for (const r of this.box.querySelectorAll('input[type=range]')) {
      r.oninput = () => g.setSetting(r.dataset.key, parseFloat(r.value));
    }
    for (const sg of this.box.querySelectorAll('.seg')) {
      for (const b of sg.querySelectorAll('button')) {
        b.onclick = () => {
          g.audio?.play('uiClick');
          let v = b.dataset.v;
          if (v === 'true') v = true;
          else if (v === 'false') v = false;
          g.setSetting(sg.dataset.key, v);
          for (const o of sg.querySelectorAll('button')) o.classList.toggle('on', o === b);
        };
      }
    }
    this.bind('#m-back', () => this.close());
    this.bind('#m-reset', () => this.openReset());
  }

  openReset() {
    this.show('reset', `<h2>Start over?</h2><p>This wipes your money, upgrades and every building in the valley.</p>
      <div class="row2"><button class="mbtn" id="m-no">Keep playing</button><button class="mbtn primary" id="m-yes">Start over</button></div>`);
    this.bind('#m-no', () => this.openSettings());
    this.bind('#m-yes', () => this.game.resetProgress());
  }

  openHelp() {
    const g = this.game;
    const k = (c) => `<kbd>${g.input.keyLabel(c)}</kbd>`;
    const row = (a, b) => `<div class="krow"><span>${b}</span><span>${a}</span></div>`;
    this.show('help', `<h2>How to build</h2>
      <p>1. Dig the pit with the <b>excavator</b> and load the <b>dump truck</b>. 2. Tip the spoil at the <b>Spoil Yard</b>. 3. Fetch concrete with the <b>mixer</b> and pour the slab. 4. Set the walls and roof with the <b>crane</b>.</p>
      <div class="help-grid">
        <h3>On foot</h3>${row(k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), 'Walk')}${row(k('KeyF'), 'Get in / out')}${row('1 – 4', 'Call a machine')}${row('Drag / wheel', 'Camera')}
        <h3>Excavator</h3>${row(k('Tab'), 'Drive / Dig mode')}${row(k('KeyW') + k('KeyS'), 'Arm up / down')}${row(k('KeyA') + k('KeyD'), 'Swing')}${row(k('ArrowUp') + k('ArrowDown'), 'Reach out / in')}${row(k('ArrowLeft'), 'Scoop')}${row(k('ArrowRight'), 'Dump')}
        <h3>Trucks</h3>${row(k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), 'Drive')}${row(k('Space'), 'Brake')}${row(k('ArrowUp') + k('ArrowDown'), 'Tip body')}${row(k('ArrowUp'), 'Pour (mixer)')}${row(k('KeyQ') + k('KeyE'), 'Swing chute')}${row(k('KeyH'), 'Horn')}
        <h3>Crane</h3>${row(k('Tab'), 'Outriggers')}${row(k('KeyA') + k('KeyD'), 'Slew')}${row(k('KeyW') + k('KeyS'), 'Boom up / down')}${row(k('ArrowLeft') + k('ArrowRight'), 'Telescope')}${row(k('ArrowUp') + k('ArrowDown'), 'Hoist')}${row(k('KeyQ') + k('KeyE'), 'Turn load')}${row(k('Space'), 'Hook / release')}${row(k('KeyC'), 'Hook camera')}
      </div>
      <p class="small">Gamepad: left stick drives, right stick works the tool, A = action, Y = get in/out, X = mode, B = camera.</p>
      <div class="mbtns row2"><button class="mbtn primary" id="m-back">Got it</button><button class="mbtn" id="m-train2">Replay training</button></div>`);
    this.bind('#m-back', () => this.close());
    this.bind('#m-train2', () => { this.game.tutorial.restart(); this.close(); });
  }

  openShop() {
    const g = this.game;
    const up = g.upgrades;
    const items = UPGRADES.map((u) => {
      const lv = up[u.id] || 0;
      const max = lv >= u.prices.length;
      const price = max ? 0 : u.prices[lv];
      const can = !max && g.jobs.money >= price;
      return `<div class="shop-item"><div><div class="si-t">${u.title}</div><div class="si-d">${u.desc}</div><div class="si-lv">Level ${lv} / ${u.prices.length}</div></div>
        <button class="mbtn ${can ? 'primary' : ''}" data-up="${u.id}" ${can ? '' : 'disabled'}>${max ? 'Maxed' : formatMoney(price)}</button></div>`;
    }).join('');
    const paints = PAINTS.map((p) => {
      const owned = (g.ownedPaints || []).includes(p.id) || p.price === 0;
      const on = g.paint === p.id;
      const can = owned || g.jobs.money >= p.price;
      const col = '#' + p.color.toString(16).padStart(6, '0');
      return `<div class="shop-item"><div style="display:flex;gap:10px;align-items:center"><span style="width:30px;height:30px;border-radius:8px;background:${col};display:inline-block;border:2px solid rgba(255,255,255,.4)"></span><div class="si-t">${p.title}</div></div>
        <button class="mbtn ${on ? '' : can ? 'primary' : ''}" data-paint="${p.id}" ${on || !can ? 'disabled' : ''}>${on ? 'In use' : owned ? 'Paint' : formatMoney(p.price)}</button></div>`;
    }).join('');
    this.show('shop', `<h2>Upgrades</h2><div class="money-line">Cash: ${formatMoney(g.jobs.money)}</div>${items}<h2 style="font-size:26px;margin-top:16px">Fleet paint</h2>${paints}
      <div class="mbtns"><button class="mbtn" id="m-back">Close</button></div>`);
    for (const b of this.box.querySelectorAll('[data-up]')) b.onclick = () => { if (g.buyUpgrade(b.dataset.up)) this.openShop(); };
    for (const b of this.box.querySelectorAll('[data-paint]')) b.onclick = () => { if (g.buyPaint(b.dataset.paint)) this.openShop(); };
    this.bind('#m-back', () => this.close());
  }

  openResult(plot, pay) {
    const g = this.game;
    const els = plot.elements.length;
    const perfect = plot.elements.filter((e) => e.perfect).length;
    const stars = 1 + (perfect >= els * 0.5 ? 1 : 0) + (perfect >= els * 0.85 ? 1 : 0);
    const canAd = g.sdk.active && !this.adUsedFor?.has(plot.id);
    this.show('result', `<h2>${plot.def.name} is finished!</h2>
      <div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <div class="result-big">+${formatMoney(pay)}</div>
      <p style="text-align:center">${perfect} of ${els} elements set perfectly. The new owners are moving in!</p>
      <div class="mbtns">
        ${canAd ? `<button class="mbtn ad" id="m-double">Double the payout (watch an ad)</button>` : ''}
        <button class="mbtn primary" id="m-next">${g.jobs.plot ? 'Next plot: ' + g.jobs.plot.def.name : 'Keep exploring'}</button>
        ${g.jobs.plot ? '' : '<button class="mbtn" id="m-valley">Start a new valley (+25% pay)</button>'}
      </div>
      <p class="small" style="text-align:center">Total earned: ${formatMoney(g.jobs.earned)} · Houses built: ${g.jobs.stats.built}</p>`);
    this.bind('#m-next', async () => {
      this.close();
      if (!this.watchedReward) await g.showMidgameAd();
      this.watchedReward = false;
      g.focusNextPlot();
    });
    this.bind('#m-valley', () => this.game.newValley());
    this.bind('#m-double', async () => {
      const btn = this.box.querySelector('#m-double');
      btn.disabled = true;
      btn.textContent = 'Loading ad…';
      const ok = await g.showRewardedAd();
      this.adUsedFor = this.adUsedFor || new Set();
      if (ok) {
        this.adUsedFor.add(plot.id);
        this.watchedReward = true;
        g.jobs.pay(pay, 'Bonus from the happy owners');
        g.audio?.play('cashBig');
        btn.textContent = 'Payout doubled!';
      } else {
        btn.textContent = 'No ad available right now';
      }
    });
  }
}
