import { cancel, later, listen } from '../core/session.js';
// On-screen interface: contract card, money, machine panel, key hints, prompts, minimap, waypoint.
import * as THREE from 'three';
import { formatMoney, formatTime, clamp } from '../core/util.js';
import { MAT } from '../world/terrain.js';
import { drawValley } from './map-art.js';
import { ICON, keycap, pad } from './glyphs.js';
import { FINDS, SHOW_S } from '../game/finds.js';
import { nextValley, valleyText } from './valley-card.js';
import { RadioCard } from './radio-card.js';
import { ControlsPanel } from './controls.js';
import { deviceInUse } from '../core/input.js';
import { t, tk } from '../core/i18n.js';
import { nextGoal } from '../game/goals.js';
import { concreteGoal, needsConcrete } from '../game/jobs.js';
import { tomorrowItems } from './menus.js';

// the minimap's picture of the valley: pixels, and metres from its middle to the edge
const BASE = 720, BASE_M = 172;

// good news waits its turn: a contract banner has at least this long to itself (2 s and its fading in),
// a medal card stays up, a banner fades out, and one message follows the other (s)
const READ_S = 2.4, CARD_S = 3.6, SLIDE_S = 0.6, FADE_S = 0.4, TOAST_GAP_S = 1.5;

const ARC = 'M16.7 85 A50 50 0 1 1 103.3 85';
const ARC2 = 'M24.5 80.5 A41 41 0 1 1 95.5 80.5';

const ICONS = {
  excavator: '<svg viewBox="0 0 64 40"><path d="M6 30h30v6H6z M10 24h22v6H10z M16 14h10v10H16z M26 18l14-12 14 6-4 4-10-3-10 9z M50 12l6 14-8 2-4-10z" fill="currentColor"/></svg>',
  truck: '<svg viewBox="0 0 64 40"><path d="M4 12h32l6 10v10H4z M42 16h10l8 8v8H42z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="26" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',
  mixer: '<svg viewBox="0 0 64 40"><ellipse cx="24" cy="18" rx="18" ry="11" fill="currentColor"/><path d="M42 14h10l8 8v10H42z M4 28h40v4H4z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',
  crane: '<svg viewBox="0 0 64 40"><path d="M4 26h52v6H4z M20 20h14v6H20z M24 22L58 4l2 3-34 18z M56 6v22" stroke="currentColor" stroke-width="2" fill="currentColor"/><circle cx="12" cy="34" r="4" fill="currentColor"/><circle cx="46" cy="34" r="4" fill="currentColor"/></svg>',
};

const NAMES = { excavator: tk('Excavator'), truck: tk('Dump Truck'), mixer: tk('Mixer'), crane: tk('Crane') };

export class Hud {
  constructor(game) {
    this.game = game;
    const root = document.getElementById('ui');
    this.root = root;
    root.innerHTML = `
      <div class="hud-tl">
        <div class="tl-row"><div class="money"><span class="coin">$</span><span id="money">0</span></div><button class="rank" id="rank" title="${t('Your builder rank and daily rewards')}"><svg viewBox="0 0 40 40"><circle class="rk-bg" cx="20" cy="20" r="16"/><circle class="rk-fg" cx="20" cy="20" r="16" pathLength="100"/></svg><b id="rank-n">1</b><span id="rank-t">${t('Apprentice')}</span></button></div>
        <button class="goal" id="goal"><span class="g-ic"></span><span class="g-tx"><em></em><b></b></span><span class="g-v"></span><span class="bar"><i></i></span></button>
        <div class="rent-line" id="rent-line"></div>
        <div class="contract" id="contract">
          <div class="c-head">
            <div class="c-title" id="c-title"></div>
            <span id="c-clock" role="timer" aria-live="off" hidden></span>
          </div>
          <div class="c-sub" id="c-sub"></div>
          <button class="c-job" id="c-job" hidden><span class="j-ic">${ICONS.truck}</span><span class="j-tx"><em>${t('Extra job')}</em><b></b></span><span class="j-v"></span><span class="j-k"></span></button>
          <div class="c-rate"><span class="c-rating" id="c-rating"></span><b class="c-streak" id="c-streak"></b></div>
          <div class="c-wish" id="c-wish"></div>
          <div class="c-items" id="c-items"></div>
          <div class="c-pay" id="c-pay"></div>
        </div>
        <button class="valley-card" id="valley" aria-keyshortcuts="N" hidden></button>
      </div>
      <div class="hud-tr">
        <button class="ibtn rb" id="btn-radio" title="${t('Radio')}" aria-label="${t('Radio')}" aria-keyshortcuts="U" aria-controls="radio" aria-expanded="false" hidden>${ICON.radio}<span class="rb-k"></span></button>
        <button class="mm" id="btn-map" title="${t('Map')}" aria-label="${t('Map')}" aria-keyshortcuts="M"><canvas id="minimap" width="180" height="180"></canvas><span class="mm-k"></span></button>
        <div class="tr-buttons">
          <button class="ibtn" id="btn-daily" title="${t('Daily rewards and jobs')}">${ICON.calendar}<i class="badge-dot"></i></button>
          <button class="ibtn" id="btn-mute" title="${t('Sound on / off')}">${ICON.sound}</button>
          <button class="ibtn" id="btn-shop" title="${t('Upgrades (O)')}">${ICON.wrench}</button>
          <button class="ibtn" id="btn-help" title="${t('Controls (F1)')}">${ICON.help}</button>
          <button class="ibtn" id="btn-pause" title="${t('Pause (P)')}">${ICON.pause}</button>
        </div>
      </div>
      <div class="hud-bl ctl" id="keys"></div>
      <div class="hud-br" id="machine"></div>
      <button class="digsw" id="digsw" role="switch" hidden><span class="ds-k"></span><span class="ds-o">${t('Auto')}</span><span class="ds-o">${t('Manual')}</span></button>
      <div class="prompt" id="prompt"></div>
      <div class="hint" id="hint"></div>
      <div class="radio" id="radio"></div>
      <div class="toasts" id="toasts"></div>
      <div class="toasts over-card" id="news"></div>
      <div class="banner" id="banner"><div class="b-title"></div><div class="b-text"></div></div>
      <div class="waypoint" id="waypoint"><div class="wp-arrow"></div><div class="wp-label"></div></div>
      <div class="fleet" id="fleet"></div>
      <div class="fade" id="fade"></div>
      <div class="lmi" id="lmi"></div>
    `;
    this.el = (id) => root.querySelector('#' + id);
    this.moneyEl = this.el('money');
    this.titleEl = this.el('c-title');
    this.clockEl = this.el('c-clock');
    this.subEl = this.el('c-sub');
    this.wishEl = this.el('c-wish');
    this.ratingEl = this.el('c-rating');
    this.streakEl = this.el('c-streak');
    this.itemsEl = this.el('c-items');
    this.payEl = this.el('c-pay');
    this.contractEl = this.el('contract');
    const job = this.el('c-job');
    this.jobEl = { box: job, name: job.querySelector('b'), val: job.querySelector('.j-v'), key: job.querySelector('.j-k') };
    this.job = { stage: '', pct: 0, pay: 0, device: '', label: '', seat: '' }; // what the line shows now
    job.onclick = () => game.callMachine(game.truck);
    this.valleyEl = this.el('valley');
    this.valleyEl.onclick = () => game.menus?.openValley();
    // the rescue button lives in the prompt
    listen(this.el('prompt'), 'pointerdown', (e) => {
      if (e.target.closest && e.target.closest('#rescue')) {
        e.stopPropagation();
        game.recoverVehicle();
      }
    });
    this.keysEl = this.el('keys');
    this.machineEl = this.el('machine');
    this.promptEl = this.el('prompt');
    this.hintEl = this.el('hint');
    this.toastsEl = this.el('toasts');
    this.newsEl = this.el('news'); // phones held sideways: money and jobs, in the place of the machine card
    this.bannerEl = this.el('banner');
    this.wpEl = this.el('waypoint');
    this.digEl = this.el('digsw');
    this.digEl.title = t('Digging: Auto or Manual');
    this.digEl.setAttribute('aria-keyshortcuts', 'T');
    this.digEl.onclick = () => game.toggleAutoDig();
    this.fleetEl = this.el('fleet');
    this.fadeEl = this.el('fade');
    this.map = this.el('minimap');
    this.mapCtx = this.map.getContext('2d', { willReadFrequently: true });
    this.lastKeys = '';
    this.lastItems = '';
    this.lastMachine = '';
    this.hintTimer = 0;
    this.bannerTimer = 0;
    this.news = []; // ranks, medals and daily jobs that still wait for their moment
    this.newsWait = 0;
    this.cardUp = null;
    this.shownMoney = 0;
    this._v = new THREE.Vector3();
    this.controls = new ControlsPanel(game, this.keysEl);
    this.buildFleet();
    this.radio = new RadioCard(game, root);
    this.el('btn-pause').onclick = () => game.menus?.openPause();
    this.el('btn-daily').onclick = () => game.menus?.openDaily();
    this.el('rank').onclick = () => game.menus?.openDaily();
    this.rankEl = { n: this.el('rank-n'), t: this.el('rank-t'), fg: root.querySelector('.rk-fg'), box: this.el('rank') };
    this.rentEl = this.el('rent-line');
    const goal = this.el('goal');
    this.goalEl = { box: goal, ic: goal.querySelector('.g-ic'), label: goal.querySelector('em'), name: goal.querySelector('b'), val: goal.querySelector('.g-v'), bar: goal.querySelector('.bar i') };
    goal.onclick = () => (this.goal?.kind === 'level' ? game.menus?.openDaily() : game.menus?.openShop(this.goal?.id));
    this.dailyBtn = this.el('btn-daily');
    this.mapBtn = this.el('btn-map');
    this.mapBtn.onclick = () => game.map?.open();
    this.el('btn-help').onclick = () => game.menus?.openHelp();
    this.el('btn-shop').onclick = () => game.menus?.openShop();
    const mute = this.el('btn-mute');
    const syncMute = () => { mute.innerHTML = game.settings.master > 0 ? ICON.sound : ICON.mute; };
    mute.onclick = () => {
      if (game.settings.master > 0) { this._lastMaster = game.settings.master; game.setSetting('master', 0); }
      else game.setSetting('master', this._lastMaster || 0.85);
      syncMute();
    };
    syncMute();
    listen(window, 'resize', () => { this._stackT = 0; this._pr = null; }); // turned: lay out on the next frame
    for (const b of root.querySelectorAll('button')) listen(b, 'pointerdown', (e) => e.stopPropagation());
    this.drawMapBase();
  }

  buildFleet() {
    const g = this.game;
    this.fleetEl.innerHTML = '';
    g.vehicles.forEach((v, i) => {
      const b = document.createElement('button');
      b.className = 'fleet-btn';
      b.innerHTML = `<span class="fk">${i + 1}</span>${ICONS[v.type] || ''}<span class="fn">${t(NAMES[v.type] || v.name)}</span>`;
      b.onclick = () => g.callMachine(v);
      listen(b, 'pointerdown', (e) => e.stopPropagation());
      this.fleetEl.appendChild(b);
      v._fleetBtn = b;
      v._fleetKey = b.querySelector('.fk');
    });
  }

  // ---------- rank, rent, daily badge ----------
  refreshMeta() {
    const g = this.game, M = g.meta;
    if (!M || !this.rankEl) return;
    const r = M.rank();
    if (this.rankEl.n.textContent !== String(r.level)) {
      this.rankEl.n.textContent = r.level;
      this.rankEl.box.classList.remove('up');
      void this.rankEl.box.offsetWidth;
      this.rankEl.box.classList.add('up');
    }
    if (this.rankEl.t.textContent !== t(r.name)) this.rankEl.t.textContent = t(r.name);
    const pct = Math.round(Math.max(0, Math.min(1, r.progress)) * 100);
    if (this._rankPct !== pct) { this._rankPct = pct; this.rankEl.fg.style.strokeDasharray = pct + ' 100'; }
    const rph = M.rentPerHour();
    const rent = rph > 0 ? `${ICON.house}<span>${M.houses === 1 ? t('Rent <b>+{v}</b>/h · 1 house', { v: formatMoney(rph) }) : t('Rent <b>+{v}</b>/h · {n} houses', { v: formatMoney(rph), n: M.houses })}</span>` : '';
    if (rent !== this._rent) { this._rent = rent; this.rentEl.innerHTML = rent; }
    const claim = M.canClaimDaily() || M.pendingRent;
    this.dailyBtn.classList.toggle('has', claim);
  }

  // the goal chip: what the money is being saved for and how far along it is
  refreshGoal() {
    const g = this.game, E = this.goalEl;
    if (!g.meta || !E) return;
    const o = nextGoal(g), was = this.goal;
    this.goal = o;
    const device = deviceInUse(g);
    const controller = o.ready && device === 'gamepad';
    const binding = o.ready && device === 'keyboard' ? g.input.keyLabel('KeyO') : '';
    const key = `${o.kind} ${o.id} ${o.have} ${o.need} ${controller} ${binding}`;
    if (key === this._goalKey) return;
    this._goalKey = key;
    if (!was || was.kind !== o.kind || was.id !== o.id || was.ready !== o.ready || was.need !== o.need) {
      const name = o.kind === 'level' ? t('level {n}', { n: o.id }) : o.place ? `${t(o.title)} · ${t(o.place)}` : t(o.title);
      E.ic.innerHTML = o.kind === 'level' ? ICON.star : o.kind === 'extra' ? ICON.house : o.kind === 'hq' ? ICON.office : ICON.wrench;
      E.label.textContent = o.ready ? t('Ready to buy!') : o.kind === 'upgrade' ? t('Next upgrade') : t('Next goal');
      E.name.textContent = name;
      E.box.classList.toggle('ready', o.ready);
      E.box.classList.toggle('hq', o.kind === 'hq');
      // only when it was just earned, not when a save with enough money loads
      if (was && o.ready && !was.ready) {
        // for the very first one the training card says it, between the pay, a medal and a banner
        if (!g.tutorial?.awaits('upgrade')) this.toast(name, t('Ready to buy!'), 'money');
        g.audio?.play('uiConfirm', { volume: 0.7 });
      }
    }
    // six figures twice would leave no room for the name on a phone
    const sum = o.kind === 'hq' ? (v) => `$${Math.floor(v / 1000)}k` : formatMoney;
    const val = o.ready ? formatMoney(o.need) : `${sum(o.have)} / ${sum(o.need)}`;
    // an upright phone shows what is still missing instead, so that the name has a line of its own (style.css)
    const amount = o.ready ? val : `<span class="g-sum">${val}</span><span class="g-left">${t('{v} to go', { v: formatMoney(o.need - o.have) })}</span>`;
    const route = controller ? `Start → ${t('Upgrades')}` : binding;
    E.val.innerHTML = controller ? `${amount}<span class="g-route">${pad('Start')} → ${t('Upgrades')}</span>`
      : binding ? `${amount} ${keycap(g.input, 'KeyO', { label: binding })}` : amount;
    E.bar.style.width = Math.round(o.progress * 100) + '%';
    E.box.setAttribute('aria-label', `${E.label.textContent} ${E.name.textContent} ${val} ${route}`.trim());
  }

  // all plots done: the next valley's card takes the place of the contract
  refreshValley() {
    const g = this.game, on = g.valleyReady, device = deviceInUse(g);
    const key = on ? `${g.jobs.cycle} ${device} ${g.input.keyLabel('KeyN')}` : '';
    if (key === this._valleyKey) return;
    this._valleyKey = key;
    this.contractEl.hidden = on;
    this.valleyEl.hidden = !on;
    const button = device === 'gamepad' ? pad('Back') : device === 'touch' ? '' : keycap(g.input, 'KeyN');
    this.valleyEl.innerHTML = on ? `${valleyText(nextValley(g))}<i class="v-go">${button}${t('Start the next valley')}</i>` : '';
  }

  // coins fly from the middle of the screen into the money counter
  coinBurst(amount = 0) {
    const n = Math.min(10, 3 + Math.floor(Math.log10(Math.max(10, amount)) * 1.5));
    const target = this.moneyEl.getBoundingClientRect();
    const tx = target.left + 6, ty = target.top + target.height / 2;
    const W = window.innerWidth, H = window.innerHeight;
    for (let i = 0; i < n; i++) {
      const c = document.createElement('div');
      c.className = 'fly-coin';
      c.innerHTML = ICON.coin;
      const sx = W / 2 + (Math.random() - 0.5) * 160, sy = H * 0.42 + (Math.random() - 0.5) * 90;
      c.style.left = sx + 'px';
      c.style.top = sy + 'px';
      this.root.appendChild(c);
      const delay = i * 55;
      c.animate([
        { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 },
        { transform: `translate(calc(-50% + ${(Math.random() - 0.5) * 60}px), calc(-50% - 40px)) scale(1.1)`, opacity: 1, offset: 0.25 },
        { transform: `translate(calc(-50% + ${tx - sx}px), calc(-50% + ${ty - sy}px)) scale(.55)`, opacity: 0.9 },
      ], { duration: 820, delay, easing: 'cubic-bezier(.5,0,.75,.2)', fill: 'forwards' }).onfinish = () => {
        c.remove();
        this.bumpMoney();
      };
    }
  }

  // "+$300" rising from where the money was earned, under a label if there is one
  floatMoney(amount, pos, label = '') {
    this.floatText((label && label + '\n') + '+' + formatMoney(amount), pos, 'float-money' + (amount >= 1000 ? ' big' : '') + (label ? ' streak' : ''));
  }

  // any short label rising from a point in the world (e.g. "+0.8 m³" from the bucket)
  floatText(text, pos, cls = 'float-money', rise = 1.6) {
    const el = document.createElement('div');
    el.className = cls;
    el.textContent = text;
    this.root.appendChild(el);
    const list = this.floaters || (this.floaters = []);
    list.push({ el, x: pos.x, y: pos.y, z: pos.z, t: 0, rise });
    while (list.length > 8) list.shift().el.remove();
  }

  // a contract bar just moved: make the tick visible (glow + label pop)
  tickObjective(i = 0) {
    const it = this.itemsEl?.children[i];
    if (!it) return;
    it.classList.remove('tick');
    void it.offsetWidth;
    it.classList.add('tick');
  }

  updateFloaters(dt) {
    const list = this.floaters;
    if (!list || !list.length) return;
    const cam = this.game.camera, W = window.innerWidth, H = window.innerHeight;
    for (let i = list.length - 1; i >= 0; i--) {
      const f = list[i];
      f.t += dt;
      const p = this._v.set(f.x, f.y + (f.rise ?? 1.6) + f.t * 1.3, f.z).project(cam);
      const vis = p.z < 1 && f.t < 1.6;
      if (!vis) {
        f.el.remove();
        list.splice(i, 1);
        continue;
      }
      const sc = f.t < 0.15 ? 0.6 + f.t / 0.15 * 0.5 : 1.1 - Math.min(0.1, (f.t - 0.15));
      let x = (p.x * 0.5 + 0.5) * W;
      if (x > 0 && x < W) { // a place at the edge of a phone: the whole label stays on the screen
        const half = (f.half ??= f.el.offsetWidth / 2) * 1.1 + 6;
        x = Math.max(half, Math.min(W - half, x));
      }
      f.el.style.transform = `translate(${x}px, ${(-p.y * 0.5 + 0.5) * H}px) translate(-50%, -50%) scale(${sc.toFixed(3)})`;
      f.el.style.opacity = String(Math.max(0, Math.min(1, (1.6 - f.t) / 0.4)));
    }
  }

  medal(a, amount) {
    const more = a.steps > 1;
    this.card(a.icon, more ? t('Medal · step {a} of {b}', { a: a.step, b: a.steps }) : t('Medal unlocked'), a.title, a.desc, amount, more ? ' t' + a.step : '');
  }

  // several medals at once: an older save catching up
  medals(n, amount) {
    this.card('star', t('Medals'), t('{n} steps earned', { n }), t('For everything you have built so far'), amount);
  }

  // something came up from the pit; have: how many of the finds the player owns now. The card waits
  // until the find itself was on show: on a phone it would cover it.
  find(f, amount, have) {
    later(() => this.reward('card', () => this.card(f.id, t('Found in the pit'), t(f.title), t('Collection: {a} / {b}', { a: have, b: FINDS.length }), amount)), SHOW_S * 1000);
  }

  // A card slides in under the minimap. Goes through reward(), so there is only one at a time.
  card(icon, caption, title, desc, amount, tier = '') {
    this.putCard(`<div class="mp-ic${tier}">${ICON[icon] || ICON.star}</div><div class="mp-tx"><span>${caption}</span><b>${title}</b><em>${desc}</em></div><div class="mp-r">+${formatMoney(amount)}</div>`);
  }

  putCard(html) {
    const el = document.createElement('div');
    el.className = 'medal-pop';
    el.innerHTML = html;
    this.root.appendChild(el);
    this.cardUp = { el, html, time: 0, in: false };
    this._stackT = 0;
  }

  // ---------- good news ----------
  // Ranks, medals and daily jobs are paid and saved at once; telling the player waits for a quiet moment.
  // kind: where show() puts it ('banner', 'card' or 'toast').
  reward(kind, show) {
    this.news.push({ kind, show });
  }

  // The work goes first: good news on the screen makes room. If it was hardly up, it comes back later.
  makeRoom() {
    if (this.bannerTimer > 0 && this.bannerAgain && this.bannerSeen < READ_S) this.news.unshift({ kind: 'banner', show: this.bannerAgain });
    const card = this.cardUp;
    if (!card) return;
    this.cardUp = null;
    if (card.time < READ_S) this.news.unshift({ kind: 'card', show: () => this.putCard(card.html) });
    card.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, fill: 'forwards' }).onfinish = () => card.el.remove();
  }

  nextNews() {
    const g = this.game, next = this.news[0];
    // a handover belongs to the house, up to the result card and the ad behind it
    if (!next || this.newsWait > 0 || g.handovers?.length || g.adPending) return;
    const up = this.bannerTimer > 0;
    if (up && !this.bannerAgain && this.bannerSeen < READ_S) return;
    if (next.kind === 'banner' && ((up && this.bannerAgain) || this.cardUp)) return;
    if (next.kind === 'card' && (up || this.cardUp)) return; // on phones they share a place
    this.news.shift();
    next.show();
    if (next.kind === 'toast') this.newsWait = TOAST_GAP_S;
  }

  // No menu, ad, handover, banner, medal or training card: room for a message that is not about the work.
  get quiet() {
    const g = this.game;
    return !g.paused && !g.adPending && !g.handovers?.length && !this.news.length && this.newsWait <= 0
      && this.bannerTimer <= 0 && !this.cardUp && !g.tutorial?.el?.classList.contains('show');
  }

  // the training card fades out: its place is free after that
  cardGone() {
    this.newsWait = Math.max(this.newsWait, FADE_S);
  }

  // Banner and medal card by the game's own clock: behind a menu they are hidden and keep their time.
  updateNews(dt) {
    const play = !this.game.paused, card = this.cardUp;
    if (play) {
      this.nextNews();
      if (this.newsWait > 0) this.newsWait -= dt;
    }
    const banner = play && this.bannerTimer > 0;
    if (banner) {
      this.bannerTimer -= dt;
      this.bannerSeen += dt;
      if (this.bannerTimer <= 0) this.newsWait = Math.max(this.newsWait, FADE_S);
    }
    const show = play && this.bannerTimer > 0;
    if (show !== this._bannerOn) { this._bannerOn = show; this.bannerEl.classList.toggle('show', show); }
    if (!card) return; // a new one starts outside the screen and slides in from the next frame on
    if (play) card.time += dt;
    const visible = play && card.time < CARD_S;
    if (visible !== card.in) { card.in = visible; card.el.classList.toggle('in', visible); }
    if (card.time >= CARD_S + SLIDE_S) {
      card.el.remove();
      this.cardUp = null;
    }
  }

  // the machine card lights up when an upgrade has just been fitted
  glowMachine() {
    this.machineEl.classList.remove('kit');
    void this.machineEl.offsetWidth;
    this.machineEl.classList.add('kit');
  }

  bumpMoney() {
    const m = this.moneyEl.parentElement;
    m.classList.remove('bump');
    void m.offsetWidth;
    m.classList.add('bump');
  }

  // ---------- messages ----------
  // type: 'money', 'job' and 'soon' are about money and jobs, anything else about the work itself.
  // note: a second short text, beside the title where the room is narrow.
  toast(text, sub = '', type = '', time = 2.3, note = '') {
    const d = document.createElement('div');
    d.className = 'toast ' + type + (note ? ' noted' : '');
    if (note) sub = `<em>${sub}</em><i> · </i><em class="t-note">${note}</em>`;
    d.innerHTML = `<b>${text}</b>${sub ? `<span>${sub}</span>` : ''}`;
    this.putToast(d, time);
  }

  putToast(d, time) {
    if (this.heldToasts) { this.heldToasts.push([d, time]); return; }
    const home = this.toastHome(d);
    home.appendChild(d);
    this._stackT = 0; // make room for the new toast before the next paint
    d.timers = [later(() => { d.classList.add('out'); this._stackT = 0; }, time * 1000), later(() => d.remove(), time * 1000 + 600)];
    this.trimToasts(home);
  }

  // The screen belongs to something else for a while (see HqShow): what is up, and what comes meanwhile,
  // is shown afterwards for its full time.
  holdToasts() {
    this.heldToasts = [];
    for (const box of [this.toastsEl, this.newsEl]) {
      for (const d of [...box.children]) {
        d.timers.forEach(cancel);
        d.remove();
        if (!d.classList.contains('out')) this.heldToasts.push([d, 2.3]);
      }
    }
  }

  releaseToasts() {
    const held = this.heldToasts || [];
    this.heldToasts = null;
    for (const [d, time] of held) this.putToast(d, time);
  }

  // the oldest message goes when there are too many
  trimToasts(home) {
    while (home.children.length > (this.game.touch ? 2 : 4)) home.firstElementChild.remove();
  }

  // On phones held sideways the middle below the machine card is where the bucket, the hook and the target
  // are: messages about money and jobs stand over that card instead. Not while the training card or the
  // radio is there, nor while the card itself warns of an overload.
  get overCard() {
    return !!this.game.touch && !this._portrait && !this._radioTop && this.mVals?.cls !== 'over'
      && !document.querySelector('.tut.show');
  }

  toastHome(d) {
    const { classList: c } = d;
    return this.overCard && !c.contains('kit') && (c.contains('money') || c.contains('job') || c.contains('soon')) ? this.newsEl : this.toastsEl;
  }

  // Messages follow when their place is taken or the phone is turned; the machine card is back once they fade.
  placeToasts() {
    for (const from of [this.newsEl, this.toastsEl]) {
      for (const d of [...from.children]) {
        const home = this.toastHome(d);
        if (home === from) continue;
        home.appendChild(d);
        this.trimToasts(home);
      }
    }
    const news = [...this.newsEl.children].some((d) => !d.classList.contains('out'));
    if (news !== this._newsOn) { this._newsOn = news; this.root.classList.toggle('news-on', news); }
  }

  // what the next visit brings, in passing
  tomorrow() {
    const items = tomorrowItems(this.game.meta);
    if (items.length) this.toast(t('Tomorrow'), items.map(([, text]) => `<span>${text}</span>`).join(' · '), 'soon', 6);
  }

  // What the work needs to say comes at once. good: good news that got its turn (see reward).
  banner(title, text, time = 4.5, good = false) {
    if (this.quietHint) {
      this.hintEl.hidden = true; // even the fade must be over before the banner appears
      this.clearHint(this.quietHint);
    }
    if (!good) this.makeRoom();
    this.bannerAgain = good ? () => this.banner(title, text, time, true) : null;
    this.bannerSeen = 0;
    this.bannerEl.querySelector('.b-title').textContent = title;
    this.bannerEl.querySelector('.b-text').textContent = text;
    this._bannerOn = true;
    this.bannerEl.classList.add('show');
    this._stackT = 0;
    this.titlePop?.cancel();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.titlePop = this.bannerEl.querySelector('.b-title').animate([
        { transform: 'scale(0.7)', opacity: 0 },
        { transform: 'scale(1.06)', opacity: 1, offset: 0.58 },
        { transform: 'scale(1)' },
      ], { duration: 480, easing: 'ease-out' });
    }
    this.bannerTimer = time;
  }

  hint(text, time = 4, quiet = false) {
    this.quietHint = quiet ? text : null;
    this.hintEl.hidden = false;
    this._pr = null; // the waypoint must make room for the hint on this frame
    this._stackT = 0;
    this.hintEl.textContent = text;
    this.hintEl.classList.add('show');
    this.hintTimer = time;
  }

  // the player did what this hint asks for: away with it, unless another one took its place
  clearHint(text) {
    if (!text || this.hintEl.textContent !== text) return;
    this.quietHint = null;
    this.hintTimer = 0;
    this.hintEl.classList.remove('show');
  }

  fade(on) {
    this.fadeEl.classList.toggle('on', on);
  }

  // Keep the clock out of the objective key. Only format and write on a new scored second.
  updateBuildClock(p) {
    const g = this.game, el = this.clockEl;
    if (p !== this._clockPlot) {
      this._clockPlot = p;
      this._targets = g.jobs.buildTargets(p);
      this._clockSecond = -1;
      this._clockGoal = 0;
    }
    const hide = !this._targets || g.paused;
    if (el.hidden !== hide) el.hidden = hide;
    if (hide) return;
    const time = g.jobs.buildTime(p);
    if (time === this._clockSecond) return;

    // A tie wins the seal, but misses the record. Once both are out of reach
    // keep the last available target in grey, including after a reload.
    const { seal, best } = this._targets;
    const schedule = seal && (time <= seal || best <= seal + 1);
    const goal = schedule ? seal : best;
    const late = schedule ? time > seal : time >= best;
    const amber = !late && goal - time <= 30;
    const pulse = amber && this._clockSecond >= 0 && !p.timed &&
      (this._clockGoal !== goal || goal - this._clockSecond > 30);
    if (this._clockGoal !== goal) {
      el.setAttribute('aria-label', schedule ? t('Build time and target for the On schedule seal') : t('Build time and personal best'));
    }
    el.textContent = formatTime(time) + ' / ' + formatTime(goal);
    el.className = late ? 'late' : pulse ? 'amber pulse' : amber ? 'amber' : '';
    if (pulse) g.audio?.play('uiClick', { volume: 0.35 });
    this._clockSecond = time;
    this._clockGoal = goal;
  }

  // The gravel job in the contract card: an offer while the crane waits for its first parts, then how far it
  // is. One press leads into the truck. Runs on every frame and writes only what has changed.
  updateJob() {
    const g = this.game, { gravel } = g.jobs, was = this.job;
    const stage = gravel?.stage?.() || '';
    if (!stage && !was.stage) return;
    const seat = !stage ? '' : g.active === g.truck ? 'truck' : g.active === g.crane ? 'crane' : 'other';
    const pct = stage === 'load' ? gravel.loaded() : 0, pay = stage ? gravel.worth() : 0;
    const device = !stage || seat === 'truck' ? '' : deviceInUse(g), label = device === 'keyboard' ? g.input.keyLabel('Digit2') : '';
    if (stage === was.stage && pct === was.pct && pay === was.pay && seat === was.seat && device === was.device && label === was.label) return;
    const { box, name, val, key } = this.jobEl, { classList } = this.contractEl;
    if (device !== was.device || label !== was.label) key.innerHTML = device === 'gamepad' ? pad('Y') : label ? keycap(g.input, 'Digit2') : '';
    Object.assign(was, { stage, pct, pay, seat, device, label });
    box.hidden = !stage;
    classList.toggle('has-job', !!stage);
    classList.toggle('lifting', seat === 'crane');
    if (!stage) return;
    const text = stage === 'offer' ? t('Gravel for the driveway') : stage === 'fetch' ? t('Fetch the gravel') : stage === 'load' ? t('Loading gravel…')
      : stage === 'bring' ? t('Deliver the gravel') : t('Tip the gravel');
    name.textContent = text;
    val.textContent = stage === 'load' ? pct + '%' : '+' + formatMoney(pay);
    box.classList.toggle('offer', stage === 'offer');
    box.disabled = seat === 'truck'; // already there
    const job = `${stage === 'offer' ? t('Extra job') + ': ' : ''}${text}, ${val.textContent}`;
    box.setAttribute('aria-label', box.disabled ? job : t('Switch to the dump truck. {job}', { job }));
    if (label) box.setAttribute('aria-keyshortcuts', label);
    else box.removeAttribute?.('aria-keyshortcuts');
  }

  updateContract() {
    const g = this.game, finished = g.handovers?.[0]?.plot;
    this.updateJob();
    this.updateBuildClock(finished || g.jobs.plot);
    // Keep the finishing card with its final time until the results take over.
    if (finished) return;
    const o = g.jobs.objectives(!!this._targets);
    const key = JSON.stringify(o);
    // Training can mount after the contract has already rendered.
    const targets = g.tutorial?.targetValues;
    if (targets && (targets !== this.lastTargets || key !== this.lastItems)) {
      this.lastTargets = targets;
      const digging = g.jobs.plot?.state === 'dig';
      targets.forEach((value, i) => {
        const label = digging ? o.items[i].label : '';
        if (value.textContent !== label) value.textContent = label;
      });
    }
    if (key !== this.lastItems) {
      this.lastItems = key;
      if (this.titleEl.textContent !== o.title) this.titleEl.textContent = o.title;
      if (this.subEl.textContent !== o.sub) this.subEl.textContent = o.sub;
      this.wishEl.textContent = o.wish || '';
      if (this.ratingEl.textContent !== (o.rating || '')) this.ratingEl.textContent = o.rating || '';
      if (this.streakEl.textContent !== (o.streak || '')) this.streakEl.textContent = o.streak || '';
      // same rows as before: update them in place so the bars animate (and visibly tick) instead
      // of being rebuilt at their new width every time a number changes
      const shape = o.title + '|' + o.items.map((it) => it.text).join('|');
      const rows = this.itemsEl.children;
      if (shape === this._itemsShape && rows.length === o.items.length) {
        o.items.forEach((it, i) => {
          const row = rows[i];
          row.classList.toggle('done', it.progress >= 1);
          const val = row.querySelector('.c-val');
          if (val.textContent !== it.label) val.textContent = it.label;
          const w = Math.round(it.progress * 100) + '%';
          const bar = row.querySelector('.bar i');
          if (bar.style.width !== w) bar.style.width = w;
        });
      } else {
        this._itemsShape = shape;
        this.itemsEl.innerHTML = o.items
          .map((it) => `<div class="c-item ${it.progress >= 1 ? 'done' : ''}"><div class="c-row"><span>${it.text}</span><span class="c-val">${it.label}</span></div><div class="bar${it.stages ? ' stages' : ''}"><i style="width:${Math.round(it.progress * 100)}%"></i></div></div>`)
          .join('');
      }
      // what the house is worth: the handover price and the rent it pays from then on
      const p = g.jobs.plot;
      let pay = '';
      if (p && p.design) {
        const v = g.meta.houseValue(p);
        pay = `${ICON.house}<span>${t('Handover <b>{a}</b> · then <b>+{b}/h</b> rent', { a: formatMoney(v.price), b: formatMoney(v.rent) })}</span>`;
      }
      // A changing progress bar shouldn't rebuild the house icon and rent line.
      if (pay !== this._pay) this.payEl.innerHTML = this._pay = pay;
    }
  }

  // ---------- per frame ----------
  update(dt) {
    const g = this.game;
    // money counter rolls up
    const m = g.jobs.money;
    this.shownMoney += (m - this.shownMoney) * Math.min(1, dt * 6);
    if (Math.abs(m - this.shownMoney) < 1) this.shownMoney = m;
    const money = formatMoney(this.shownMoney).slice(1);
    if (money !== this._money) { this._money = money; this.moneyEl.textContent = money; }
    if (m !== this._goalMoney) { this._goalMoney = m; this.refreshGoal(); }
    this.updateContract();
    this.refreshValley();
    // timers
    if (this.hintTimer > 0) {
      this.hintTimer -= dt;
      if (this.hintTimer <= 0) this.hintEl.classList.remove('show');
    }
    this.updateNews(dt);
    this._metaT = (this._metaT || 0) - dt;
    if (this._metaT <= 0) { this._metaT = 0.4; this.refreshMeta(); this.refreshGoal(); }
    this._stackT = (this._stackT || 0) - dt;
    if (this._stackT <= 0) { this._stackT = 0.2; this.stackLayout(); }
    this.updateFloaters(dt);
    this._wp = this.currentWaypoint(); // shared by the chip and the minimap this frame
    this.updatePrompt();
    this.updateDigSwitch();
    this.updateKeys();
    this.updateMachine();
    this.updateWaypoint();
    this.updateFleet();
    this.updateMapButton();
    this.radio.update(dt);
    this.drawMap();
  }

  // how to open the big map with what the player has in hand
  updateMapButton() {
    const device = deviceInUse(this.game), taken = device === 'gamepad' && !!this.game.valleyReady; // Back opens the valley card then
    const key = device + taken + this.game.input.keyLabel('KeyM');
    if (key === this._mapKey) return;
    this._mapKey = key;
    this.mapBtn.dataset.device = device;
    this.mapBtn.lastElementChild.innerHTML = device === 'touch' || taken ? ICON.map : ICON.map + (device === 'gamepad' ? pad('Back') : keycap(this.game.input, 'KeyM'));
  }

  // How to get the mixer's hopper under the plant's chute (see Mixer.bayCue).
  bayText(cue, press) {
    if (cue === 'forward') return t('Pull forward - rear hopper under the chute');
    if (cue === 'back') return t('Reverse - rear hopper under the chute');
    if (cue === 'align') return t('Line the mixer up with the chute');
    if (cue === 'brake') return press('Space', 'A', t('Brake - the hopper is under the chute'), t('Hold BRAKE - the hopper is under the chute'));
    return t('Hold still - loading starts');
  }

  // How to get the concrete into the formwork (see Mixer.aimCue).
  aimText(cue, press, pushUp) {
    if (cue === 'pour') return pushUp(t('Hold to pour'), t('Hold the right stick up to pour'));
    if (cue === 'left') return press('KeyQ', 'LB', t('Aim the chute at the formwork'), t('Push the right stick left to aim the chute'));
    if (cue === 'right') return press('KeyE', 'RB', t('Aim the chute at the formwork'), t('Push the right stick right to aim the chute'));
    return this.game.jobs.aimText(cue);
  }

  updatePrompt() {
    const g = this.game;
    let txt = '';
    const device = deviceInUse(g);
    // the key or gamepad button for it; a finger has the button's name in the text instead
    const glyph = (code, button) => (device === 'touch' ? '' : device === 'gamepad' ? pad(button) : keycap(g.input, code));
    const press = (code, button, text, tap = text) => (device === 'touch' ? tap : glyph(code, button) + ' ' + text);
    // the arrow key or the letter next to it, the stick, or the stick's name
    const pushUp = (text, tap) => (device === 'touch' ? tap : (device === 'gamepad' ? pad('RS') + '<b>↑</b>' : keycap(g.input, 'ArrowUp') + '<i class="kor">/</i>' + keycap(g.input, 'KeyZ')) + ' ' + text);
    if (g.active && g.stuck) {
      txt = `<button class="rescue" id="rescue">${glyph('KeyR', 'Back')}<span>${t('Stuck? <b>Free the machine</b>')}</span></button>`;
      if (txt !== this._prompt) {
        this._prompt = txt;
        this.promptEl.innerHTML = txt;
        this.promptEl.classList.add('show', 'has-btn');
      }
      return;
    }
    this.promptEl.classList.remove('has-btn');
    if (!g.active) {
      const v = g.nearestVehicle();
      if (v) txt = press('KeyF', 'Y', t('Get in the {name}', { name: t(NAMES[v.type] || v.name) }));
    } else {
      const a = g.active;
      if (a.type === 'excavator' && a.mode === 'dig' && g.jobs.plot?.stand) {
        if (a.assist?.movesOn) txt = press('Space', 'A', t('Move to the next digging spot'), t('Tap SCOOP to move to the next digging spot'));
        else if (a.controlScheme !== 'assist') txt = press('Tab', 'X', t('Drive to the yellow outline'), t('Tap DRIVE and go to the yellow outline'));
      }
      if (a.type === 'truck' && g.jobs.truckAtYard?.() && g.jobs.truckWanted) {
        // the fleet's first machine is one step to the left of this one
        const go = device === 'gamepad' ? pad('Y') + '<i class="kor">+</i><b>←</b>' : keycap(g.input, 'Digit1');
        txt = device === 'touch' ? t('Tap EXCAVATOR - the crew brings the truck') : go + ' ' + t('To the excavator - the crew brings the truck');
      } else if (a.type === 'truck') txt = g.jobs.gravel?.prompt(a) || '';
      if (a.type === 'mixer') {
        const h = a.hud();
        if (h.loading && needsConcrete(a, g.jobs.plot)) txt = t('Loading concrete…') + ' ' + Math.floor(h.load / concreteGoal(a, g.jobs.plot) * 100) + '%';
        else if (h.loading) txt = t('Enough for the slab - drive to the formwork');
        else if (g.jobs.plot?.state !== 'pour' && g.jobs.potholes?.busy(a)) txt = t('Fill the potholes: +{v} each', { v: g.jobs.potholes.offer() });
        else if (g.jobs.plot?.state === 'pour' && a.bayCue && needsConcrete(a, g.jobs.plot)) txt = this.bayText(a.bayCue, press);
        else if (h.inBay && h.load >= a.capacity) txt = t('Drum full - drive to the formwork');
        else if (a.aimCue && concreteGoal(a, g.jobs.plot) > 0 && !needsConcrete(a, g.jobs.plot)) txt = this.aimText(a.aimCue, press, pushUp);
      }
      if (a.type === 'crane' && a.mode === 'work' && a.outrig < 0.98) txt = t('Setting up outriggers…');
      if (a.type === 'crane' && a.mode === 'work' && a.outrig >= 0.98 && !a.load) {
        const c = g.jobs.pickupCandidate(a.hook);
        if (c) txt = press('Space', 'A', t('Hook on'), t('Tap HOOK to hook on'));
      }
      // it has to move: no need to wait for the outriggers, or to hook on what it cannot carry to its place
      if (a.type === 'crane' && g.jobs.craneAway?.(a)) txt = press('Tab', 'X', t('Stow, then drive to the mark'), t('Tap STOW, then drive to the mark'));
      if (a.type === 'crane' && a.load) {
        const h = a.hud();
        if (h.slot?.heightHint) txt = h.slot.heightHint;
        else if (h.slot?.ok) txt = press('Space', 'A', t('Release - it fits!'), t('Tap RELEASE - it fits!'));
        else if (h.toLift) txt = pushUp(t('Lift the load'), t('Push the right stick up to lift the load'));
        else if (h.held) txt = t('Raise the load');
        else if (h.resting) txt = press('Space', 'A', t('Put it down - not in place yet'), t('Not in place yet - tap RELEASE to put it down'));
      }
    }
    if (txt !== this._prompt) {
      this._prompt = txt;
      this._pr = null; // the waypoint must not cover it
      this.promptEl.innerHTML = txt;
      this.promptEl.classList.toggle('show', !!txt);
    }
  }

  updateKeys() {
    this.controls.update();
  }

  // Auto / Manual: there whenever the player digs, whatever else is on the screen
  updateDigSwitch() {
    const g = this.game, a = g.active;
    const on = a?.type === 'excavator' && a.mode === 'dig', device = deviceInUse(g);
    const key = on ? `${a.manual ? 'manual' : 'auto'} ${device} ${g.input.keyLabel('KeyT')}` : '';
    if (key === this._digKey) return;
    this._digKey = key;
    this._stackT = 0; // the legend comes or goes with it
    const el = this.digEl;
    el.hidden = !on;
    if (!on) return;
    const [k, auto, manual] = el.children;
    k.innerHTML = device === 'touch' ? '' : device === 'gamepad' ? pad('L3') : keycap(g.input, 'KeyT');
    auto.classList.toggle('on', !a.manual);
    manual.classList.toggle('on', a.manual);
    el.setAttribute('aria-checked', String(!a.manual));
    el.setAttribute('aria-label', `${t('Digging: Auto or Manual')}: ${a.manual ? t('Manual') : t('Auto')}`);
  }

  updateMachine() {
    const g = this.game, a = g.active;
    const el = this.machineEl;
    if (!a) {
      if (this.mKey) { el.innerHTML = ''; el.classList.remove('show'); this.mKey = ''; }
      return;
    }
    const h = a.hud();
    const crane = a.type === 'crane' && h.mode === 'work', hauls = a.type === 'truck' || a.type === 'mixer';
    const key = a.type + '|' + (h.mode || '');
    if (key !== this.mKey) {
      this.mKey = key;
      this.mVals = {};
      const modeLbl = h.mode ? `<span class="ch-m ${h.mode}">${h.mode === 'dig' ? t('Dig') : h.mode === 'work' ? t('Crane') : t('Drive')}</span>` : '';
      const stat = (id, label, cls = '') => `<div class="st ${cls}" id="st-${id}"><div class="st-r"><span>${t(label)}</span><b></b></div><div class="bar"><i></i></div></div>`;
      let stats = '';
      if (a.type === 'excavator') stats = stat('a', tk('Bucket'));
      if (a.type === 'truck') stats = stat('a', tk('Load')) + stat('b', tk('Body'), 'thin');
      if (a.type === 'mixer') stats = stat('a', tk('Concrete'), 'grey');
      if (a.type === 'crane' && !crane) stats = `<div class="st-note">${t('Outriggers stowed')}</div>`;
      if (crane) stats = `<div class="cgrid"><div><span>${t('Radius')}</span><b id="cr-r"></b></div><div><span>${t('Boom')}</span><b id="cr-b"></b></div><div><span>${t('Hook height')}</span><b id="cr-h"></b></div><div><span>${t('Load')}</span><b id="cr-l"></b></div></div>`;
      el.innerHTML = `
        <div class="mh"><span class="mh-ic">${ICONS[a.type] || ''}</span><span class="mh-n">${t(NAMES[a.type] || a.name)}</span>${modeLbl}</div>
        <div class="mb">
          <div class="dial${crane ? ' lmi' : ''}">
            <svg viewBox="0 0 120 100"><path class="d-bg" d="${ARC}"/>${crane ? '' : `<path class="d-bg2" d="${ARC2}"/><path class="d-rpm" d="${ARC2}" pathLength="100"/>`}<path class="d-val" d="${ARC}" pathLength="100"/></svg>
            <div class="d-num"><b>0</b><span>${crane ? t('load moment') : 'km/h'}</span></div>
            ${crane ? '' : '<div class="d-gear">N</div>'}
          </div>
          <div class="mstats">${stats}</div>
        </div>
        ${hauls ? `<div class="haul" hidden><span>${t('Smooth haul')}</span><div class="bar"><i></i></div><b></b></div>` : ''}
        <div class="mnote"></div>`;
      const q = (s2) => el.querySelector(s2);
      this.mEl = {
        num: q('.d-num b'), val: q('.d-val'), rpm: q('.d-rpm'), gear: q('.d-gear'), dial: q('.dial'), note: q('.mnote'), haul: hauls ? q('.haul') : null,
        a: q('#st-a'), b: q('#st-b'), cr: crane ? { r: q('#cr-r'), b: q('#cr-b'), h: q('#cr-h'), l: q('#cr-l') } : null,
      };
      el.classList.remove('show');
      void el.offsetWidth;
      el.classList.add('show');
    }
    const E = this.mEl, V = this.mVals;
    const set = (k, elx, txt) => { if (elx && V[k] !== txt) { V[k] = txt; elx.textContent = txt; } };
    const dash = (k, elx, f) => {
      const v = Math.round(clamp(f, 0, 1) * 1000) / 10;
      if (elx && V[k] !== v) { V[k] = v; elx.style.strokeDasharray = `${v} 100`; elx.style.opacity = v > 0.4 ? 1 : 0; }
    };
    const statSet = (k, elx, val, max, unit, dec = 1) => {
      if (!elx) return;
      set(k + 't', elx.querySelector('b'), `${val.toFixed(dec)} / ${max.toFixed(dec)}${unit}`);
      const w = Math.round(clamp(val / max, 0, 1) * 100);
      if (V[k + 'w'] !== w) { V[k + 'w'] = w; elx.querySelector('i').style.width = w + '%'; }
      elx.classList.toggle('full', val >= max - 0.01);
    };
    let note = '';
    if (crane) {
      const util = clamp(h.util, 0, 1.25);
      set('num', E.num, Math.round(util * 100) + '%');
      dash('val', E.val, util / 1.25);
      const cls = h.overload ? 'over' : util > 0.85 ? 'warn' : '';
      if (V.cls !== cls) { V.cls = cls; E.dial.classList.remove('warn', 'over'); if (cls) E.dial.classList.add(cls); }
      set('r', E.cr.r, h.radius.toFixed(1) + ' m');
      set('b', E.cr.b, h.boom.toFixed(1) + ' m');
      set('h', E.cr.h, h.hookH.toFixed(1) + ' m');
      set('l', E.cr.l, h.load.toFixed(1) + ' / ' + h.capacity.toFixed(1) + ' t');
      if (h.overload) note = `<span class="warn">${t('Overload — raise the boom or pull it in')}</span>`;
    } else {
      const max = (a.drive?.maxSpeed || 10) * 3.6;
      set('num', E.num, String(Math.round(h.speed)));
      dash('val', E.val, h.speed / max);
      dash('rpm', E.rpm, (h.rpm || 0) / 2400);
      if (h.gear === undefined) { if (E.gear) E.gear.style.display = 'none'; }
      else set('gear', E.gear, h.gear < 0 ? 'R' : h.speed < 0.5 ? 'N' : 'D');
    }
    if (a.type === 'excavator') statSet('a', E.a, h.fill, h.capacity, ' m³');
    if (a.type === 'truck') {
      statSet('a', E.a, h.load, h.capacity, ' m³');
      if (E.b) {
        set('bt', E.b.querySelector('b'), Math.round(h.tip * 57) + '°');
        const w = Math.round(clamp(h.tip / 0.9, 0, 1) * 100);
        if (V.bw !== w) { V.bw = w; E.b.querySelector('i').style.width = w + '%'; }
      }
    }
    if (a.type === 'mixer') {
      statSet('a', E.a, h.load, h.capacity, ' m³');
      if (h.loading) note = `<span class="info">${t('Loading concrete…')}</span>`;
      else if (h.pour > 0.05) note = `<span class="info">${t('Pouring…')}</span>`;
    }
    if (E.haul) this.updateHaul(E.haul, a);
    if (note !== V.note) { V.note = note; E.note.innerHTML = note; }
  }

  // the time left for a smooth haul and what it pays; grey once it is missed
  updateHaul(el, a) {
    const haul = this.game.jobs.haul, V = this.mVals, trip = haul?.trip?.type === a.type ? haul.trip : null;
    const w = trip ? Math.ceil(clamp(trip.left / trip.par, 0, 1) * 100) : -1, ok = !!trip?.ok;
    if (V.haulW === w && V.haulOk === ok) return;
    if ((V.haulW >= 0) !== w >= 0) { el.hidden = !trip; this._stackT = 0; } // the messages below move along
    const [, bar, pay] = el.children;
    if (V.haulOk !== ok || V.haulW === undefined || V.haulW < 0) {
      el.classList.toggle('missed', !ok);
      pay.textContent = ok ? '+' + haul.offer() : '–';
    }
    bar.firstElementChild.style.width = Math.max(w, 0) + '%';
    V.haulW = w;
    V.haulOk = ok;
  }

  // the same stop the 3D guide arrow points at (the training step's target while it runs)
  currentWaypoint() {
    const g = this.game;
    const tg = g.guide ? g.guide.target() : null;
    if (!tg) return g.jobs.waypoint();
    if (tg.label) return tg;
    // the same stop as the job's own waypoint: use its name (Next element, Target, Formwork...)
    const jw = g.jobs.waypoint();
    if (jw && Math.hypot(jw.x - tg.x, jw.z - tg.z) < 1.5) return jw;
    let label = tk('Go here');
    for (const v of g.vehicles) if (Math.hypot(v.pos.x - tg.x, v.pos.z - tg.z) < 4.5) label = NAMES[v.type] || label;
    const p = g.jobs.plot;
    if (label === 'Go here' && p && Math.hypot(p.def.x - tg.x, p.def.z - tg.z) < 8) label = tk('Pit');
    if (label === 'Go here' && g.jobs.inSpoilYard(tg.x, tg.z, 4)) label = tk('Spoil Yard');
    if (label === 'Go here' && Math.hypot(tg.x - 50, tg.z - 44) < 14) label = tk('Concrete Plant');
    return { ...tg, y: undefined, label };
  }

  waypointLabel(w, dist) {
    return t(w.label) + (dist > (w.near ?? 8) ? ' · ' + Math.max(1, Math.round(dist)) + ' m' : '');
  }

  updateWaypoint() {
    const g = this.game;
    const w = this._wp;
    if (!w || w.there || g.menus?.open) {
      this.wpShow(false);
      return;
    }
    const T = g.world.terrain;
    const y = w.y !== undefined ? w.y + 1.2 : T.heightAt(w.x, w.z) + 3.5;
    const p = this._v.set(w.x, y, w.z);
    const cam = g.camera;
    const focus = g.active ? g.active.pos : g.player.pos;
    const dist = w.dist ?? Math.hypot(w.x - focus.x, w.z - focus.z);
    p.project(cam);
    const W = window.innerWidth, H = window.innerHeight;
    let x = (p.x * 0.5 + 0.5) * W, yy = (-p.y * 0.5 + 0.5) * H;
    const behind = p.z > 1;
    if (behind) { x = W - x; yy = H - yy; }
    const m = 46;
    // keep clear of the bottom panels (controls, machine card, machine buttons)
    const bottom = H * 0.7;
    const off = behind || x < m || x > W - m || yy < m + 60 || yy > bottom;
    // Give the parking outline room once the driver can see it under the boom.
    const hideAt = w === g.jobs.plot?.parking ? 15 : 7;
    if (dist < hideAt && !off && w.label !== 'Target' && w.label !== 'Next element') {
      this.wpShow(false);
      return;
    }
    // label first, so the chip is kept on screen by its real width
    const label = this.waypointLabel(w, dist);
    const lab = this.wpEl.querySelector('.wp-label');
    if (label !== this._wpLabel) {
      this._wpLabel = label;
      lab.textContent = label;
      this._wpHalf = 0;
    }
    if (!this._wpHalf) { this.wpShow(true); this._wpHalf = Math.max(24, lab.offsetWidth / 2); }
    const hw = this._wpHalf + 8;
    x = clamp(x, hw, W - hw);
    yy = clamp(yy, m + 60, bottom);
    // never on top of a HUD panel: slide the chip above or below whatever it would cover
    const rects = this.panelRects();
    let sunk = false; // once below a panel, keep going down instead of back onto it
    for (let pass = 0; pass < 4; pass++) {
      const box = { l: x - hw, r: x + hw, t: yy - 30, b: yy + 42 };
      const hit = rects.find((r) => box.l < r.right && box.r > r.left && box.t < r.bottom && box.b > r.top);
      if (!hit) break;
      const up = hit.top - 46, down = hit.bottom + 32;
      const rise = !sunk && up > m + 60 && (yy < (hit.top + hit.bottom) / 2 || down > bottom);
      sunk = !rise;
      yy = rise ? up : down;
      if (yy > H - 40) { yy = up; break; }
    }
    // phones: above the prompt, and between the two thumbs' buttons (or above them when there is no room)
    const lane = g.touch && this.lane;
    if (lane) {
      yy = Math.min(yy, lane.floor - 42);
      if (yy + 38 > lane.top) {
        if (lane.r - lane.l > hw * 2) x = clamp(x, lane.l + hw, lane.r - hw);
        else yy = lane.top - 42;
      }
    }
    this.wpShow(true);
    // whole pixels: no style write (and no restyle) while the chip stands still
    const tf = `translate(${Math.round(x)}px, ${Math.round(yy)}px)`;
    if (tf !== this._wpTf) { this._wpTf = tf; this.wpEl.style.transform = tf; }
    this.wpEl.classList.toggle('edge', off);
    this.wpEl.classList.toggle('nav', !!w.nav);
    const arrow = this._wpArrow || (this._wpArrow = this.wpEl.querySelector('.wp-arrow'));
    const at = off ? `rotate(${(Math.atan2(yy - H / 2, x - W / 2) + Math.PI / 2).toFixed(2)}rad)` : '';
    if (at !== this._wpAt) { this._wpAt = at; arrow.style.transform = at; }
  }

  wpShow(on) {
    if (on === this._wpOn) return;
    this._wpOn = on;
    this.wpEl.style.display = on ? 'block' : 'none';
  }

  // the centre column holds the training card, the toasts, the banner and the hint: stack them
  // by their real sizes so none sits on another (sizes change with language and device)
  stackLayout() {
    const box = (el) => (el && el.offsetParent !== null ? el.getBoundingClientRect() : null);
    const tut = document.querySelector('.tut.show');
    // narrow upright windows get their own layout (see body.portrait in style.css)
    const portrait = window.innerHeight > window.innerWidth && window.innerWidth < 760;
    if (portrait !== this._portrait) {
      this._portrait = portrait;
      document.body.classList.toggle('portrait', portrait);
      this.game.tutorial?.holdSize?.(false); // a card that keeps its size may have taken it before the turn
    }
    // small screens: at most two panels at once (training > contract > machine > controls)
    // the legend of manual digging was asked for: it stays (on touch it has a place of its own)
    const small = window.innerWidth < 1000;
    const legend = !!this.keysEl?.classList.contains('legend'), touch = !!this.game.touch;
    const want = [
      ['tut', !!tut],
      ['keys', legend && !touch],
      ['contract', true],
      ['machine', !!this.game.active],
      ['keys', !legend && !!this.keysEl?.classList.contains('show')],
    ].filter((w) => w[1]).map((w) => w[0]);
    const tiny = !!this.game.touch && window.innerWidth < 660;
    // the legend takes the room of the machine card on a short upright phone, of the contract on a tiny one
    const short = legend && portrait && window.innerHeight < 700;
    const keep = tiny && !portrait && legend ? (tut ? ['tut'] : []) : portrait ? (tut ? ['tut'] : want.slice(0, short ? 1 : 2)) : small ? want.slice(0, tiny ? 1 : legend && !touch && !tut ? 3 : 2) : want;
    for (const n of ['contract', 'machine', 'keys']) document.body.classList.toggle('np-' + n, small && want.includes(n) && !keep.includes(n));

    // Measure after panel visibility changes, including rotation and tutorial dismissal.
    const header = box(this.root.querySelector('.hud-tl'));
    if (portrait && header) this.root.style.setProperty('--header-end', Math.ceil(header.bottom + 8) + 'px');
    const machineVisible = this.game.touch && this.machineEl.classList.contains('show');
    const center = tut || (machineVisible ? this.machineEl : null);
    const panel = box(center) || (portrait && header);
    // the radio card comes first in the middle column, everything else moves down below it
    const radio = this.radio.el, radioOn = radio.classList.contains('show');
    // on the smallest phones held sideways it takes the place of the training or machine card (see style.css)
    this._radioTop = radioOn && tiny && !portrait;
    if (radioOn) radio.style.top = panel && (portrait || !tiny) ? Math.ceil(panel.bottom + 8) + 'px' : '';
    this.placeToasts();
    let news = this.newsEl.children.length ? box(this.newsEl) : null;
    // two long messages do not fit over the radio: the older one goes first
    if (news && radioOn && this.newsEl.children.length > 1 && news.bottom > radio.offsetTop - 2) {
      this.newsEl.firstElementChild.remove();
      news = box(this.newsEl);
    }
    let above = radioOn ? { bottom: radio.offsetTop + radio.offsetHeight } : panel;
    if (news && news.bottom > (above?.bottom || 0)) above = news;
    const toastTop = above ? Math.ceil(above.bottom + 8) + 'px' : '';
    if (this.toastsEl.style.top !== toastTop) this.toastsEl.style.top = toastTop;
    let hintTop = above ? above.bottom + 10 : 0;
    const tb = this.toastsEl.children.length ? box(this.toastsEl) : null;
    if (tb && tb.height > 4) hintTop = Math.max(hintTop, tb.bottom + 8);
    const pop = this.cardUp?.el; // never together with a banner (see nextNews)
    const medal = (portrait || this._medalMid) && pop?.classList.contains('in') && box(pop); // it stands in this column
    if (medal) hintTop = Math.max(hintTop, medal.bottom + 8);
    const bannerTop = hintTop > window.innerHeight * 0.3 ? Math.ceil(hintTop) + 'px' : '';
    if (this.bannerEl.style.top !== bannerTop) this.bannerEl.style.top = bannerTop;
    if (this.bannerEl.classList.contains('show')) {
      const bb = box(this.bannerEl);
      if (bb) hintTop = Math.max(hintTop, bb.bottom + 10);
    }
    const hv = hintTop ? Math.round(hintTop) + 'px' : '';
    if (this.hintEl.style.top !== hv) {
      this.hintEl.style.top = hv;
      if (this.hintTimer > 0) this._pr = null;
    }
    // short screens: if the controls card reaches up into the contract card, drop its small print
    const cc = header, kc = box(this.root.querySelector('#keys'));
    const tight = !touch && !!(cc && kc && kc.height > 4 && kc.top < cc.bottom + 6);
    // tightened for this card at this window size: it stays so while its full height would not fit
    const tightFor = `${this.controls.key} ${window.innerWidth} ${window.innerHeight}`;
    const stay = this._tight === tightFor && !!kc && kc.bottom - this._fullH < cc.bottom + 6;
    if (!this._tight && tight) {
      this._tight = tightFor;
      this._fullH = kc.height;
      document.body.classList.add('hud-tight');
    } else if (this._tight && !stay) {
      this._tight = '';
      this._stackT = 0; // measured again at its full height on the next frame
      document.body.classList.remove('hud-tight');
    }
    this.trackControlsUse();
    // on touch the prompt moves up over the legend
    const lift = touch && legend ? Math.ceil(kc?.height || 0) + 6 + 'px' : '0px';
    if (lift !== this._lift) { this._lift = lift; this.root.style.setProperty('--legend', lift); }
    if (this.game.touch) this.lane = this.touchLane();
    // medal cards slide in under the top-right buttons, wherever those ended up
    const btns = box(this.root.querySelector('.hud-tr'));
    this.medalTop = btns ? Math.round(btns.bottom + 10) : null;
    // on phones the training card reaches under them: go below it (and, upright, below the toasts)
    const card = box(tut);
    if (portrait && panel) this.medalTop = Math.round(Math.max(above.bottom + 8, Math.min(above.bottom + 82, (this.lane?.top ?? Infinity) - 72)));
    else if (card && card.right > window.innerWidth - 300 && this.medalTop < card.bottom) this.medalTop = Math.round(card.bottom + 8);
    // A narrow mouse/keyboard frame can put the first-scoop medal in the toast column.
    if (!touch && pop && tb && tb.right + 8 > window.innerWidth - pop.offsetWidth - 14) {
      this.medalTop = Math.max(this.medalTop, Math.ceil(tb.bottom + 8));
    }
    if (news && pop && news.right + 8 > window.innerWidth - pop.offsetWidth - 14) this.medalTop = Math.max(this.medalTop, Math.ceil(news.bottom + 8));
    // phones held sideways: no room left between those buttons and the thumb's own? Then the middle column.
    const mid = touch && !portrait && !!panel && this.medalTop + (pop?.offsetHeight || 52) + 4 > this.lane.right;
    if (mid) {
      this.medalTop = Math.round(Math.max(above.bottom, tb?.height > 4 ? tb.bottom : 0) + 8);
      // two messages, a medal and the legend do not fit under each other: the older message goes first
      if (medal && this.toastsEl.children.length > 1 && this.medalTop + medal.height > this.lane.floor) {
        this.toastsEl.firstChild.remove();
        this._stackT = 0;
      }
    }
    if (mid !== this._medalMid) { this._medalMid = mid; this.root.classList.toggle('medal-mid', mid); }
    if (this.medalTop !== this._medalTop) {
      this._medalTop = this.medalTop;
      this.root.style.setProperty('--medal-top', this.medalTop + 'px');
    }
  }

  // the free strip between the left and the right thumb's buttons, and where those begin
  touchLane() {
    const W = window.innerWidth, H = window.innerHeight, lane = { l: 0, r: W, top: H, floor: H, right: H };
    const legend = this.keysEl.classList.contains('legend') && this.keysEl.getBoundingClientRect();
    if (legend?.height) lane.floor = legend.top;
    if (this._prompt) lane.floor = Math.min(lane.floor, this.promptEl.getBoundingClientRect().top);
    for (const el of document.querySelectorAll('.touch.show .stick, .touch.show .tbtn, #digsw')) {
      const r = el.getBoundingClientRect();
      if (r.width < 4) continue;
      if (r.left + r.width / 2 < W / 2 - 2) lane.l = Math.max(lane.l, r.right + 4);
      else { lane.r = Math.min(lane.r, r.left - 4); lane.right = Math.min(lane.right, r.top); }
      lane.top = Math.min(lane.top, r.top);
    }
    return lane;
  }

  // first successful use of each machine (and of walking) retires its controls card
  trackControlsUse() {
    const g = this.game, J = g.jobs;
    if (!J) return;
    const seen = g.settings.ctlSeen || {};
    if (!g.active && g.player) {
      const p = g.player.pos, l = this._lastFoot;
      if (l) this._walked = (this._walked || 0) + Math.min(3, Math.hypot(p.x - l.x, p.z - l.z));
      this._lastFoot = { x: p.x, z: p.z };
    } else this._lastFoot = null;
    const done = {
      foot: (this._walked || 0) > 12,
      excavator: g.truck && g.truck.load() > 0.3,
      truck: (J.stats.hauled || 0) > 0.5,
      mixer: (J.stats.poured || 0) > 0.5,
      crane: (J.stats.lifted || 0) > 0,
    };
    let changed = false;
    for (const k in done) if (done[k] && !seen[k]) { seen[k] = 1; changed = true; }
    if (changed) g.setSetting('ctlSeen', { ...seen });
  }

  // screen boxes of the HUD panels the waypoint chip must not cover (re-read twice a second)
  panelRects() {
    const now = performance.now();
    if (this._pr && now - this._prT < 500) return this._pr;
    this._prT = now;
    const sel = ['.hud-tl', '.hud-tr', '#keys', '#machine', '#digsw', '#fleet', '.tut.show', '#toasts', '#news', '#radio.show', '#banner.show', '#hint.show', '#prompt.show', '.medal-pop.in', '.touch.show .stick', '.touch.show .tbtn'];
    const out = [];
    for (const q of sel) for (const el of document.querySelectorAll(q)) {
      if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
      const r = el.getBoundingClientRect();
      if (r.width > 4 && r.height > 4) out.push(r);
    }
    this._pr = out;
    return out;
  }

  updateFleet() {
    const { vehicles, active, input } = this.game;
    const device = deviceInUse(this.game), onPad = device === 'gamepad';
    this.fleetEl.classList.toggle('on-pad', onPad);
    this.fleetEl.classList.toggle('on-keys', device === 'keyboard'); // fingers get no key names
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      v._fleetBtn.classList.toggle('active', v === active);
      v._fleetBtn.classList.toggle('pad-focus', input.fleetIndex === i);
      const label = onPad ? 'Y' : String(i + 1);
      if (v._fleetKey.textContent !== label) v._fleetKey.textContent = label;
    }
  }

  // ---------- minimap ----------
  // The valley as on the big map, small. Painted once; the plots change on top of it.
  drawMapBase() {
    const { world, map } = this.game, c = document.createElement('canvas');
    c.width = c.height = BASE;
    const ctx = c.getContext('2d', { willReadFrequently: true }), k = BASE / (BASE_M * 2);
    map.paint();
    ctx.setTransform(k, 0, 0, k, BASE / 2, BASE / 2);
    drawValley(ctx, world, [], null, map.art, { x0: -BASE_M, z0: -BASE_M, x1: BASE_M, z1: BASE_M });
    this.mapBase = c;
  }

  drawMap() {
    const g = this.game;
    const ctx = this.mapCtx;
    const S = 180;
    const range = 70; // metres shown from centre to edge
    const f = g.active ? g.active.pos : g.player.pos;
    const k = S / 2 / range;
    const w = this._wp !== undefined ? this._wp : this.currentWaypoint();
    if (!this.mapChanged(f, w)) return;
    ctx.save();
    ctx.clearRect(0, 0, S, S);
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2);
    ctx.clip();
    // north-up map centred on the player
    const bs = BASE / (BASE_M * 2);
    const bx = (f.x + BASE_M) * bs, bz = (f.z + BASE_M) * bs;
    const span = (range * 2) * bs;
    ctx.drawImage(this.mapBase, bx - span / 2, bz - span / 2, span, span, 0, 0, S, S);
    // plots
    for (const p of g.jobs.plots) {
      const x = S / 2 + (p.def.x - f.x) * k, y = S / 2 + (p.def.z - f.z) * k;
      const cur = p === g.jobs.plot;
      ctx.fillStyle = p.state === 'done' ? '#c9b9a0' : cur ? 'rgba(242,183,5,0.6)' : 'rgba(255,255,255,0.3)';
      ctx.fillRect(x - p.lot.hx * k, y - p.lot.hz * k, p.lot.hx * 2 * k, p.lot.hz * 2 * k);
      if (p.state === 'done') {
        ctx.fillStyle = '#a0522d';
        ctx.fillRect(x - p.pit.hx * k, y - p.pit.hz * k, p.pit.hx * 2 * k, p.pit.hz * 2 * k);
      }
    }
    // machines
    for (const v of g.vehicles) {
      const x = S / 2 + (v.pos.x - f.x) * k, y = S / 2 + (v.pos.z - f.z) * k;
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
    if (w) {
      let x = S / 2 + (w.x - f.x) * k, y = S / 2 + (w.z - f.z) * k;
      const dx = x - S / 2, dy = y - S / 2, d = Math.hypot(dx, dy);
      if (d > S / 2 - 10) { x = S / 2 + (dx / d) * (S / 2 - 10); y = S / 2 + (dy / d) * (S / 2 - 10); }
      ctx.fillStyle = w.nav ? '#4fc3ff' : '#ffc21a';
      ctx.strokeStyle = w.nav ? '#fff' : '#1b1f24';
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

  // The minimap only redraws when something on it moved by about half a pixel or more (or turned).
  mapChanged(f, w) {
    const g = this.game;
    const st = this._mapState || (this._mapState = []);
    let i = 0, dirty = false;
    const put = (v) => { if (st[i] !== v) { st[i] = v; dirty = true; } i++; };
    const q = (v) => Math.round(v * 2) / 2; // 0.5 m ≈ 0.6 px at this scale
    put(q(f.x)); put(q(f.z)); put(Math.round(g.rig.yaw * 60));
    put(g.active ? g.vehicles.indexOf(g.active) : -1);
    for (const v of g.vehicles) { put(q(v.pos.x)); put(q(v.pos.z)); put(Math.round(v.heading * 30)); }
    put(g.jobs.plot ? g.jobs.plot.id : -1);
    for (const p of g.jobs.plots) put(p.state);
    put(w ? q(w.x) : 'none'); put(w ? q(w.z) : 'none'); put(!!w?.nav);
    if (st.length !== i) { st.length = i; dirty = true; }
    return dirty;
  }
}
