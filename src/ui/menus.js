// Modal screens: pause, settings, controls, upgrades shop and the "house handed over" results.
import { formatMoney } from '../core/util.js';
import { ICON } from './glyphs.js';
import { STREAK } from '../game/meta.js';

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
  { id: 'gold', title: 'Streak Gold', color: 0xd9a92b, price: null, streak: 7, metal: true },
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
        <div class="row2"><button class="mbtn" id="m-daily">Daily</button><button class="mbtn" id="m-medals">Medals</button></div>
        <button class="mbtn" id="m-settings">Settings</button>
        ${this.game.active ? '<button class="mbtn" id="m-free">Machine stuck? Free it</button>' : ''}
        ${this.game.jobs.plot ? '' : '<button class="mbtn" id="m-valley">Start a new valley (+25% pay)</button>'}
      </div>`);
    this.bind('#m-valley', () => this.game.newValley());
    this.bind('#m-free', () => { this.close(); this.game.recoverVehicle(); });
    this.bind('#m-resume', () => this.close());
    this.bind('#m-shop', () => this.openShop());
    this.bind('#m-help', () => this.openHelp());
    this.bind('#m-train', () => { this.game.tutorial.restart(); this.close(); });
    this.bind('#m-daily', () => this.openDaily());
    this.bind('#m-medals', () => this.openMedals());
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
        <h3>On foot</h3>${row(k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), 'Walk')}${row(k('KeyF'), 'Get in / out')}${row('1 – 4', 'Call a machine')}${row('Drag / wheel', 'Camera')}${row(k('KeyR'), 'Free a stuck machine')}${row(k('KeyC'), 'Chase / cab / hook camera')}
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
      const can = owned || (p.price !== null && g.jobs.money >= p.price);
      const col = '#' + p.color.toString(16).padStart(6, '0');
      const label = on ? 'In use' : owned ? 'Paint' : p.streak ? `${p.streak}-day streak` : formatMoney(p.price);
      return `<div class="shop-item"><div style="display:flex;gap:10px;align-items:center"><span class="swatch${p.metal ? ' metal' : ''}" style="background:${col}"></span><div><div class="si-t">${p.title}</div>${p.streak && !owned ? '<div class="si-d">Log in 7 days in a row to unlock</div>' : ''}</div></div>
        <button class="mbtn ${on ? '' : can ? 'primary' : ''}" data-paint="${p.id}" ${on || !can ? 'disabled' : ''}>${label}</button></div>`;
    }).join('');
    this.show('shop', `<h2>Upgrades</h2><div class="money-line">Cash: ${formatMoney(g.jobs.money)}</div>${items}<h2 style="font-size:26px;margin-top:16px">Fleet paint</h2>${paints}
      <div class="mbtns"><button class="mbtn" id="m-back">Close</button></div>`);
    for (const b of this.box.querySelectorAll('[data-up]')) b.onclick = () => { if (g.buyUpgrade(b.dataset.up)) this.openShop(); };
    for (const b of this.box.querySelectorAll('[data-paint]')) b.onclick = () => { if (g.buyPaint(b.dataset.paint)) this.openShop(); };
    this.bind('#m-back', () => this.close());
  }

  // what the next visit holds, shown under the payout
  resultMeta() {
    const M = this.game.meta;
    if (!M) return '';
    const rph = M.rentPerHour();
    return `<div class="res-meta">
      <div>${ICON.house}<span>Your houses now pay <b>${formatMoney(rph)}/h</b> in rent — even while you are away.</span></div>
      <div id="res-daily">${this.resultDaily()}</div>
    </div>`;
  }

  resultDaily() {
    const M = this.game.meta;
    if (M.daily.claimed) return `${ICON.calendar}<span>Come back tomorrow: <b>day ${M.daily.streak + 1}</b> bonus <b>${formatMoney(M.streakReward(M.daily.streak + 1))}</b> + the rent that piled up.</span>`;
    return `${ICON.calendar}<span>Your <b>day ${M.daily.streak}</b> streak bonus is ready.</span><button class="mini-claim" id="res-claim">Claim ${formatMoney(M.streakReward())}</button>`;
  }

  // daily streak, daily jobs, rank and rent — also the welcome-back card
  openDaily(welcome = false) {
    const g = this.game, M = g.meta;
    if (!M) return;
    M.accrueRent();
    const day = Math.min(M.daily.streak, 7);
    const cells = STREAK.map((amt, i) => {
      const d = i + 1;
      const got = d < day || (d === day && M.daily.claimed);
      const cls = got ? 'got' : d === day ? 'now' : 'next';
      return `<div class="sk ${cls}${d === 7 ? ' seven' : ''}"><span>Day ${d}</span>${d === 7 ? `<i class="sk-gift">${ICON.gift}</i>` : ''}<b>${formatMoney(Math.round(amt * M.mult))}</b>${got ? `<i class="sk-ok">${ICON.check}</i>` : ''}</div>`;
    }).join('');
    const jobs = (M.jobs ? M.jobs.list : []).map((j) => {
      const f = M.jobInfo(j);
      if (!f) return '';
      const have = f.unit === '$' ? formatMoney(f.have) : (Number.isInteger(f.have) ? f.have : f.have.toFixed(1)) + (f.unit && f.unit !== '$' ? ' ' + f.unit : '');
      const tgt = f.unit === '$' ? formatMoney(f.target) : f.target + (f.unit ? ' ' + f.unit : '');
      return `<div class="dj-row ${f.done ? 'done' : ''}"><div class="dj-t"><span>${f.text}</span><b>${f.done ? ICON.check : '+' + formatMoney(f.reward)}</b></div><div class="bar"><i style="width:${Math.round(f.progress * 100)}%"></i></div><div class="dj-n">${f.done ? 'Done' : have + ' / ' + tgt}</div></div>`;
    }).join('');
    const ms = M.msToMidnight();
    const hh = Math.floor(ms / 3.6e6), mm = Math.floor(ms / 6e4) % 60;
    const r = M.rank();
    const claimNow = M.canClaimDaily() ? M.streakReward() : 0;
    const rentNow = welcome ? Math.floor(M.rent.bank) : 0;
    const total = claimNow + rentNow;
    const rph = M.rentPerHour();
    const claimBtns = total > 0 ? `<div class="mbtns d-cta">
        <button class="mbtn primary" id="d-claim">Collect ${formatMoney(total)}</button>
        ${g.sdk.active ? `<button class="mbtn ad" id="d-double">Collect ${formatMoney(total * 2)} — watch an ad</button>` : ''}
      </div>` : '';
    this.show('daily', `<h2>${welcome ? 'Welcome back!' : 'Daily'}</h2>
      ${welcome && rentNow > 0 ? `<div class="wb-rent">${ICON.house}<div>Your ${M.houses} house${M.houses === 1 ? '' : 's'} earned <b>${formatMoney(rentNow)}</b> in rent while you were away.</div></div>` : ''}
      <div class="sk-row">${cells}</div>
      <div class="sk-note">${M.daily.claimed ? `Come back tomorrow for <b>${formatMoney(M.streakReward(M.daily.streak + 1))}</b>.` : `Your <b>day ${M.daily.streak}</b> bonus is ready!`} Day 7 unlocks the <b>gold paint</b>. Miss a day and the streak starts over.</div>
      ${claimBtns}
      <h3 class="dj-h"><span>Daily jobs</span><span class="dj-time">new jobs in ${hh}h ${mm}m</span></h3>
      <div class="dj">${jobs}</div>
      <div class="dj-all ${M.jobs && M.jobs.all ? 'done' : ''}">All three done: <b>+${formatMoney(M.allBonus())}</b></div>
      <div class="rk-line"><div class="rk-big"><b>${r.level}</b></div><div class="rk-info"><div class="rk-name"><b>${r.name}</b><span>level ${r.level}</span></div><div class="bar"><i style="width:${Math.round(Math.max(0, Math.min(1, r.progress)) * 100)}%"></i></div><div class="small">${formatMoney(Math.max(0, r.next - g.jobs.earned))} more earnings to level ${r.level + 1}</div></div></div>
      <button class="medal-link" id="d-medals">${ICON.star}<span>Medals <b>${M.ach.length} / ${M.achievementList().length}</b></span><i>›</i></button>
      <div class="rent-info">${ICON.house}<span>${rph > 0 ? `Your houses pay <b>${formatMoney(rph)}/h</b> in rent, even while you are away (up to 10 hours).` : 'Every house you hand over pays rent from then on — even while you are away.'}</span></div>
      <div class="mbtns"><button class="mbtn" id="d-close">${total > 0 ? 'Later' : 'Back to work'}</button></div>`);
    const collect = (times) => {
      M.claimDaily(times);
      if (welcome) M.collectRent(times, 'Rent while you were away');
      g.audio?.play('cashBig', { volume: 0.7 });
      this.close();
      g.hud?.refreshMeta();
    };
    this.bind('#d-claim', () => collect(1));
    this.bind('#d-medals', () => this.openMedals());
    this.bind('#d-close', () => this.close());
    this.bind('#d-double', async () => {
      const btn = this.box.querySelector('#d-double');
      btn.disabled = true;
      btn.textContent = 'Loading ad…';
      const ok = await g.showRewardedAd();
      if (ok) collect(2);
      else btn.textContent = 'No ad available right now';
    });
  }

  openMedals() {
    const g = this.game, M = g.meta;
    const list = M.achievementList();
    const tiles = list.map((a) => `<div class="md ${a.got ? 'got' : ''}"><div class="md-ic">${ICON[a.icon] || ICON.star}</div><div class="md-tx"><b>${a.title}</b><span>${a.desc}</span>${a.got ? '' : `<div class="bar"><i style="width:${Math.round(a.progress * 100)}%"></i></div>`}</div><div class="md-r">${a.got ? ICON.check : '+' + formatMoney(a.reward)}</div></div>`).join('');
    this.show('medals', `<h2>Medals</h2><p>${M.ach.length} of ${list.length} unlocked. Each one pays once.</p><div class="md-list">${tiles}</div>
      <div class="mbtns"><button class="mbtn" id="m-back">Back</button></div>`);
    this.bind('#m-back', () => this.openDaily());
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
      ${this.resultMeta()}
      <p class="small" style="text-align:center">Total earned: ${formatMoney(g.jobs.earned)} · Houses built: ${g.jobs.stats.built}</p>`);
    this.bind('#m-next', async () => {
      this.close();
      if (!this.watchedReward) await g.showMidgameAd();
      this.watchedReward = false;
      g.focusNextPlot();
    });
    this.bind('#m-valley', () => this.game.newValley());
    const wireClaim = () => this.bind('#res-claim', () => {
      g.meta.claimDaily(1);
      g.audio?.play('cashBig', { volume: 0.7 });
      const row = this.box.querySelector('#res-daily');
      if (row) row.innerHTML = this.resultDaily();
      g.hud?.refreshMeta();
    });
    wireClaim();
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
