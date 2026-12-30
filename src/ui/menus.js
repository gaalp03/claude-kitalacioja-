import { placementScore } from '../game/placement-score.js';
import { listen, later } from '../core/session.js';
// Modal screens: pause, settings, controls, upgrades shop and the "house handed over" results.
import { formatMoney, formatTime } from '../core/util.js';
import { ICON, keycap, pad } from './glyphs.js';
import { houseSketch } from './blueprint.js';
import { FINDS, FINDS_BONUS } from '../game/finds.js';
import { isHome } from '../game/home.js';
import { nextValley, valleyCard } from './valley-card.js';
import { PadNav } from './pad-nav.js';
import { SMOOTH_HELP, touchHelp } from './touch-help.js';
import { deviceInUse } from '../core/input.js';
import { Reveal } from './reveal.js';
import { STREAK, RAIN_DAYS, WEEK } from '../game/meta.js';
import { EXTRAS } from '../game/extras.js';
import { HOUSE_COLORS, ORIGINAL, houseColor, stockPaint } from '../game/house-colors.js';
import { HQ_STEPS, hqHours } from '../world/headquarters.js';
import { upgradeOffer } from '../game/build-estimate.js';
import { SEALS, SEAL_SHARE, ALL_SEALS, sealSeconds, sealCount } from '../game/seals.js';
import { DESIGNS } from '../game/designs.js';
import { streetPlots } from '../world/layout.js';
import { t, tk, LANGS, lang } from '../core/i18n.js';
import { nextGear } from '../vehicles/rank-gear.js';

// Attribution for every third-party asset (CC BY 4.0 requires it to be shown in the game); mirrors
// CREDITS.md and stays in English like the licences. Plain text only: URLs are written out but never
// linked, because the game runs inside the CrazyGames iframe and must not open external pages.
export function creditsHtml() {
  const row = (a, b) => `<div class="cred-row"><b>${a}</b><span>${b}</span></div>`;
  return `<div class="cred">
      <p>Game design, code, 3D models, textures, shaders and interface: made for this game. Every model and texture is generated in code. The interface clicks and the reversing beeper are synthesised in the game; every other sound is a real recording, cut, looped, re-pitched, filtered and level-matched for this game.</p>
      <h3>Sound effects</h3>
      ${row('Oculus Audio Pack 01 — CC BY 4.0', '"Oculus Audio Pack 01" by Oculus VR, LLC (developers.meta.com/vr/downloads/package/oculus-audio-pack-1), licensed under CC BY 4.0 (creativecommons.org/licenses/by/4.0). Changes: trimmed, faded, re-pitched, filtered and transcoded to MP3 / WAV. Used for the distant site ambience, outrigger hydraulics, control lever, cab door, dirt footsteps and pouring concrete.')}
      ${row('Freesound.org — CC0 1.0', 'Recordings by kyles, qubodup, DAVESTALKER, christerljung, cognito perceptu, mpuffenbarger, MillennialGhost, dr19, AlanCat, Breviceps, rabbydaw, Roxis_Boy and nickmaysoundmusic (engines, tracks, hydraulics, digging, rock slides, mixer, air brake, horn, chains, birds).')}
      ${row('Kenney Impact Sounds — CC0 1.0', 'Machine bumps, bucket clunks, panels landing, grass and concrete footsteps (kenney.nl).')}
      ${row('Wyzowl SFX Kit — CC0 1.0', 'Payments, placement and success jingles, confetti (github.com/wyzowl/sfx-kit).')}
      <h3>Music — CC0 1.0, via FreePD.com</h3>
      ${row('"Construction"', 'Alexander Nakarada')}${row('"Funshine"', 'Kevin MacLeod')}${row('"Gotta Keep On Movin\'"', 'Bryan Teoh')}
      <h3>Machine radio</h3>
      ${row('Brass Yard, Golden Hour, Gravel Road', 'Original music composed in code for this game (tools/make_radio.mjs). No samples and no third-party recordings.')}
      <h3>Font</h3>
      ${row('Barlow Condensed — SIL Open Font License 1.1', 'Copyright 2017 The Barlow Project Authors (Jeremy Tribby). Licence text in assets/fonts/OFL.txt.')}
      <h3>Libraries</h3>
      ${row('three.js — MIT License', 'Copyright © 2010-2026 three.js authors (threejs.org). Bundled into the game.')}
      ${row('esbuild — MIT License', 'Copyright (c) 2020 Evan Wallace. Build tool only.')}
      <p>Full licence details are in CREDITS.md, shipped with the game.</p>
    </div>`;
}

// The shop's machine upgrades, cheapest first: the goal chip points at the cheapest one left, so the
// order follows the job - engines for the first concrete run, the winch for the first lifts, then the
// excavator for the next, bigger pit. at(level) is what the machines get and what the card shows.
// The third level is what a new valley is worth moving on for: levelLocked() until then.
const pct = (v) => '+' + Math.round((v - 1) * 100) + '%';
const m3 = (v) => +v.toFixed(1) + ' m³';
export const UPGRADES = [
  { id: 'engine', title: tk('Turbo engines'), desc: tk('Trucks and mixer: 25% faster, with more pull'), prices: [2000, 7000, 14000], at: (n) => 1 + 0.25 * n, show: pct, on: ['truck', 'mixer'] },
  { id: 'winch', title: tk('Crane winch & slew motors'), desc: tk('Hoist and slew 35% faster'), prices: [2500, 6500, 15000], at: (n) => 1 + 0.35 * n, show: pct, on: ['crane'] },
  { id: 'bucket', title: tk('Bigger bucket'), desc: tk('A wider bucket: +0.4 m³ per scoop'), prices: [3000, 7500, 16500], at: (n) => 1.2 + 0.4 * n, show: m3, on: ['excavator'] },
  { id: 'hydraulics', title: tk('Hydraulic pump'), desc: tk('Excavator arm moves 25% faster'), prices: [3500, 8000, 18000], at: (n) => 1 + 0.25 * n, show: pct, on: ['excavator'] },
  { id: 'drum', title: tk('Large mixer drum'), desc: tk('+2 m³ of concrete per trip'), prices: [4500, 8500, 20000], at: (n) => 8 + 2 * n, show: m3, on: ['mixer'] },
  { id: 'body', title: tk('Truck body extension'), desc: tk('+3 m³ per load'), prices: [5000, 9500, 22000], at: (n) => 10 + 3 * n, show: m3, on: ['truck'] },
  { id: 'boom', title: tk('Extra boom section'), desc: tk('+6 m of reach'), prices: [9000], at: (n) => 6 * n, show: (v) => '+' + v + ' m', on: ['crane'] },
];
// Is the step up from level `lv` still out of reach in this valley (cycle 0 is the first one)?
export const levelLocked = (lv, cycle) => lv >= 2 && !(cycle >= 1);

export const PAINTS = [
  { id: 'yellow', title: tk('Hardhat Yellow'), color: 0xf0b21a, price: 0 },
  { id: 'orange', title: tk('Safety Orange'), color: 0xe8761c, price: 3000 },
  { id: 'white', title: tk('Arctic White'), color: 0xe9ecee, price: 3000 },
  { id: 'green', title: tk('Forest Green'), color: 0x3d7a43, price: 4000 },
  { id: 'blue', title: tk('Royal Blue'), color: 0x2f5fa8, price: 4000 },
  { id: 'black', title: tk('Night Black'), color: 0x2a2c30, price: 6000 },
  // not for sale: these come with the streak bonus of that day
  { id: 'copper', title: tk('Sunrise Copper'), color: 0xc4693a, price: null, streak: 2, metal: true },
  { id: 'gold', title: tk('Streak Gold'), color: 0xd9a92b, price: null, streak: 7, metal: true },
  // nor are these: one per completed weekly goal, in this order
  { id: 'ruby', title: tk('Ruby Red'), color: 0xc02540, price: null, weekly: true, metal: true },
  { id: 'lagoon', title: tk('Lagoon Teal'), color: 0x22b8c8, price: null, weekly: true, metal: true },
  { id: 'violet', title: tk('Dusk Violet'), color: 0x8c58cf, price: null, weekly: true, metal: true },
  { id: 'chrome', title: tk('Polished Chrome'), color: 0xbcc6cf, price: null, weekly: true, metal: true },
];
const swatch = (p) => `<span class="swatch${p.metal ? ' metal' : ''}" style="background-color:#${p.color.toString(16).padStart(6, '0')}"></span>`;

// The six colours of a finished house, each a round button with the roof above the wall. The one in use
// stays a button that does nothing, so the focus has somewhere to be.
function houseColors(g, p) {
  const price = g.jobs.colorPrice(true), css = (hex) => '#' + hex.toString(16).padStart(6, '0');
  const [wall, roof] = stockPaint(p.design).map((m) => m.color.getHex());
  const buttons = [{ id: null, title: ORIGINAL, wall, roof }, ...HOUSE_COLORS].map((c) => {
    const on = c.id === p.color, name = c.id ? `${t(c.title)} · ${formatMoney(price)}` : t(c.title);
    return `<button class="hc-b${on ? ' on' : ''}" data-color="${p.id}-${c.id || ''}" style="--wall:${css(c.wall)};--roof:${css(c.roof)}" title="${on ? t(c.title) : name}" aria-label="${on ? t(c.title) : name}" aria-pressed="${on}" ${!on && c.id && g.jobs.money < price ? 'disabled' : ''}>${on ? `<i>${ICON.check}</i>` : ''}</button>`;
  }).join('');
  return `<div class="hc"><div class="hc-t"><span>${t('Colours: <b>{name}</b>', { name: t(houseColor(p.color)?.title ?? ORIGINAL) })}</span><span>${t('New colours: {v}', { v: formatMoney(price) })}</span></div><div class="hc-r">${buttons}</div></div>`;
}

const PART_GAP = 10; // px above a part of the shop that was jumped to

// A card's own way out: "Back" where it has one to the menu before, else the label, and the game goes on.
const leaveButton = (back, label, cls = '', id = 'm-back') => `<button class="mbtn${cls}${back ? ' back' : ''}" id="${id}">${back ? t('Back') : label}</button>`;

const weekPrize = ({ paint, cash }) => (paint ? t(paint.title) : formatMoney(cash));

// What the next visit brings, as short labels: [icon, text]
export function tomorrowItems(meta) {
  const T = meta.tomorrow();
  return [
    T.bonus > 0 && [ICON.gift, t('Day {d} bonus <b>{v}</b>', { d: T.day, v: formatMoney(T.bonus) })],
    T.paint && [swatch(T.paint), t(T.paint.title)],
    T.rent > 0 && [ICON.house, t('Rent up to <b>{v}</b>', { v: formatMoney(T.rent) })],
    T.jobs > 0 && [ICON.calendar, t('3 new jobs <b>{v}</b>', { v: formatMoney(T.jobs) })],
    T.week && [T.week.paint ? swatch(T.week.paint) : ICON.target, t('Weekly goal: {n} jobs <b>{v}</b>', { n: T.week.need, v: weekPrize(T.week) })],
  ].filter(Boolean);
}

function jobCount({ have, target, unit }) {
  if (unit === '$') return formatMoney(have) + ' / ' + formatMoney(target);
  const suffix = unit ? ' ' + unit : '';
  return (Number.isInteger(have) ? have.toLocaleString('en-US') : have.toFixed(1)) + suffix + ' / ' + target.toLocaleString('en-US') + suffix;
}

export class Menus {
  constructor(game) {
    this.game = game;
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap';
    wrap.innerHTML = `<div class="modal" id="modal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header><button class="modal-back" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg></button><button class="modal-close" aria-keyshortcuts="Escape"><b>Esc</b>${pad('B')}<i aria-hidden="true">×</i></button></header><div class="modal-body"></div></div>`;
    document.body.appendChild(wrap);
    this.wrap = wrap;
    this.box = wrap.querySelector('.modal-body');
    this.header = wrap.querySelector('header');
    this.dismissButton = wrap.querySelector('.modal-close');
    this.dismissButton.onclick = () => this.dismiss();
    this.backButton = wrap.querySelector('.modal-back');
    this.backButton.onclick = () => this.goBack();
    this.open = null;
    if (game.input) game.input.onLabelsChanged = () => {
      if (this.open !== 'help') return;
      for (const cap of this.box.querySelectorAll('kbd[data-code]')) {
        cap.textContent = game.input.keyLabel(cap.dataset.code);
      }
    };
    this.nav = new PadNav(this);
    listen(wrap, 'pointerdown', (e) => e.stopPropagation());
    listen(wrap, 'click', (e) => {
      if (e.target === wrap && this.open !== 'result') this.dismiss();
    });
    // any key, click or tap completes the result card at once, and still does what it is meant for
    for (const type of ['pointerdown', 'keydown', 'click']) listen(window, type, (e) => { if (!e.repeat) this.reveal?.finish(); }, true);
    // a key still held from the menu before must not press the button that has the focus now
    listen(wrap, 'keydown', (e) => { if (e.repeat && (e.code === 'Enter' || e.code === 'Space')) e.preventDefault(); });
    // Q and E, the bumpers of the keyboard, change the part of the shop
    listen(window, 'keydown', (e) => {
      const by = { KeyQ: -1, KeyE: 1 }[e.code];
      if (by && this.open === 'shop' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) this.nextPart(by);
    });
  }

  show(name, html) {
    const g = this.game;
    const fromPlay = !this.open, fresh = this.open !== name;
    this.reveal?.finish();
    this.wrap.classList.toggle('result', name === 'result');
    if (fromPlay) {
      g.setPaused(true);
      g.audio?.play('uiOpen');
    }
    const scroll = fresh ? 0 : this.box.scrollTop;
    this.open = name;
    this.box.innerHTML = html;
    const title = this.box.querySelector('h2');
    title.id = 'modal-title';
    this.header.querySelector('h2')?.remove();
    this.dismissButton.before(title);
    // shortcuts of a long card stay in place below the title while the rest scrolls
    this.bar?.remove();
    this.bar = this.box.querySelector('.modal-bar');
    if (this.bar) this.box.before(this.bar);
    // the card's own "Back", also at the top: on a long card that button is far down
    const own = this.ownBack;
    this.backButton.hidden = !own;
    if (own) this.backButton.setAttribute('aria-label', own.textContent);
    // The header shortcut also advances the plot. Tab through the offers first.
    this.dismissButton.tabIndex = name === 'result' && this.box.querySelector('#m-wish') ? -1 : 0;
    this.dismissButton.setAttribute('aria-label', name === 'result'
      ? this.box.querySelector('#m-next').textContent : t('Close'));
    this.wrap.classList.add('show');
    if (fresh) this.wrap.querySelector('#modal').focus({ preventScroll: true }); // Tab starts in the menu, not at the HUD behind it
    this.box.scrollTop = scroll;
    this.nav.opened(name, fresh, fromPlay);
  }

  // The map lies over everything and holds the game still like a menu.
  cover(name) {
    const g = this.game, fromPlay = !this.open;
    this.wrap.classList.remove('show');
    this.open = name;
    if (fromPlay) g.setPaused(true);
    g.audio?.play('uiOpen');
  }

  // back: the menu to show again, else the game goes on
  uncover(back) {
    this.open = null;
    if (back) return back();
    this.game.audio?.play('uiClose');
    this.game.setPaused(false);
  }

  // the button of the open card that leads to the menu before, if it has one
  get ownBack() { return this.box.querySelector('#m-back.back, #d-close.back'); }

  goBack() {
    if (!this.open || this.payoutPending || this.game.adPending) return;
    this.ownBack?.click();
  }

  dismiss() {
    if (!this.open || this.payoutPending || this.game.adPending) return;
    // Continue through normal handover logic, including reward and ad bookkeeping.
    if (this.open === 'result') this.box.querySelector('#m-next').click();
    else if (this.open === 'valley') this.leaveValley();
    else if (this.open === 'map') this.game.map.close();
    else this.close();
  }

  close() {
    if (this.payoutPending) return;
    if (!this.open) return;
    this.reveal?.finish();
    this.dropResult();
    this.open = null;
    this.wrap.classList.remove('show');
    this.game.audio?.play('uiClose');
    this.game.setPaused(false);
  }

  bind(sel, fn) {
    const el = this.box.querySelector(sel);
    if (el) el.onclick = (e) => { this.game.audio?.play('uiClick'); fn(e); };
  }

  // Plays the rewarded ad that the button offers; true when its reward is due. Until the ad is over
  // nothing in the menu can be pressed or closed, afterwards everything but this button works again.
  async watchAd(btn) {
    if (btn.disabled || this.payoutPending) return false;
    this.payoutPending = true;
    const controls = [this.dismissButton, this.backButton, ...this.box.querySelectorAll('button:enabled')];
    for (const control of controls) control.disabled = true;
    btn.textContent = t('Loading ad…');
    let ok = false;
    try {
      ok = await this.game.showRewardedAd();
    } catch {
      // Treat a rejected request like an unavailable ad.
    } finally {
      this.payoutPending = false;
      for (const control of controls) if (control !== btn) control.disabled = false;
    }
    if (!ok) btn.textContent = t('No ad available right now');
    return ok;
  }

  // The action needs a page reload, which would lose the progress that could not be saved: say why
  // nothing happened, right above the control.
  saveFailed(el) {
    this.box.querySelector('.save-failed')?.remove();
    el.insertAdjacentHTML('beforebegin', `<p class="save-failed" role="alert">${t('Could not save your progress')}</p>`);
  }

  // all plots done: the next valley's card with its start button
  valleyOffer(cls = '') {
    const v = nextValley(this.game);
    return v ? `${valleyCard(v)}<button class="mbtn ${cls}" id="m-valley">${t('Start the next valley')}</button>` : '';
  }

  // The client's wish for the plot that is about to begin: as it is (chosen already) or a harder one for more.
  wishPick() {
    const J = this.game.jobs, p = J.plot;
    if (!J.wishOpen?.(p)) return '';
    const option = (hard) => {
      const on = !!p.wish.hard === hard;
      return `<button class="wish-op${on ? ' on' : ''}" id="${hard ? 'm-wish-hard' : 'm-wish'}" aria-pressed="${on}"><span>${J.wishOffer(p, hard)}</span><b>+${Math.round(J.wishShare(hard) * 100)}% · ${formatMoney(J.wishPay(p, hard))}</b></button>`;
    };
    return `<div class="wish-pick" role="group" aria-labelledby="wish-h"><div class="wish-h" id="wish-h">${t('Choose the next client wish')}</div><div class="wish-row">${option(false)}${option(true)}</div></div>`;
  }

  // The card stays as it is, only the mark moves.
  wireWish() {
    const both = [['#m-wish', false], ['#m-wish-hard', true]];
    for (const [sel, hard] of both) this.bind(sel, () => {
      const J = this.game.jobs;
      if (!J.chooseWish(J.plot, hard)) return;
      for (const [other, h] of both) {
        const b = this.box.querySelector(other);
        b.classList.toggle('on', h === hard);
        b.setAttribute('aria-pressed', String(h === hard));
      }
    });
  }

  // Asks once, because the finished houses stay behind. back: where "Keep playing" leads.
  openValley(back = () => this.close()) {
    const v = nextValley(this.game);
    if (!v || this.payoutPending || this.game.adPending) return;
    this.leaveValley = back;
    this.show('valley', `<h2>${t('Start the next valley?')}</h2>${valleyCard(v)}
      <p>${t('The houses you built here stay behind, but they keep paying rent. Six new plots are waiting.')}</p>
      <div class="mbtns"><button class="mbtn primary" id="m-start">${t('Start the next valley')}</button><button class="mbtn" id="m-no">${t('Keep playing')}</button></div>`);
    this.bind('#m-start', () => this.startValley());
    this.bind('#m-no', () => back());
    if (!this.game.touch) this.box.querySelector('#m-start').focus({ preventScroll: true });
  }

  startValley() {
    if (!this.game.newValley()) this.saveFailed(this.box.querySelector('#m-start'));
  }

  openPause() {
    if (this.payoutPending) return;
    if (this.open === 'pause') return this.close();
    const o = this.game.jobs.objectives();
    // Back to work and out of a jam come first: offers and bonuses of any height push nothing off a short screen.
    this.show('pause', `<h2>${t('Paused')}</h2>${this.game.jobs.plot ? this.houseCard(this.game.jobs.plot, o.title) : `<p>${o.title}</p>`}
      <div class="row2 p-go"><button class="mbtn primary" id="m-resume">${t('Resume')}</button>${this.game.active ? `<button class="mbtn" id="m-free">${t('Machine stuck? Free it')}</button>` : ''}</div>
      <div class="mbtns v-offer">${this.valleyOffer()}</div>
      ${this.wishPick()}
      <div id="strip">${this.dailyStrip()}</div>
      <div class="mbtns">
        <div class="row2"><button class="mbtn" id="m-shop">${t('Upgrades')}</button><button class="mbtn" id="m-map">${t('Map')}</button></div>
        <div class="row2"><button class="mbtn" id="m-help">${t('Controls')}</button><button class="mbtn" id="m-train">${t('Replay training')}</button></div>
        <div class="row2"><button class="mbtn" id="m-daily">${t('Daily')}</button><button class="mbtn" id="m-medals">${t('Medals')}</button></div>
        <div class="row2"><button class="mbtn" id="m-settings">${t('Settings')}</button><button class="mbtn" id="m-credits">${t('Credits')}</button></div>
      </div>`);
    this.wireStrip();
    this.wireWish();
    const back = (id) => this.backTo(() => this.openPause(), id);
    this.bind('#m-valley', () => this.openValley(back('m-valley')));
    this.bind('#m-free', () => { this.close(); this.game.recoverVehicle(); });
    this.bind('#m-resume', () => this.close());
    this.bind('#m-map', () => this.game.map.open(back('m-map')));
    this.bind('#m-shop', () => this.openShop(null, null, back('m-shop')));
    this.bind('#m-help', () => this.openHelp(back('m-help')));
    this.bind('#m-train', () => { this.game.tutorial.restart(); this.close(); });
    this.bind('#m-daily', () => this.openDaily(false, back('m-daily')));
    this.bind('#m-medals', () => this.openMedals(back('m-medals')));
    this.bind('#m-settings', () => this.openSettings(back('m-settings')));
    this.bind('#m-credits', () => this.openCredits(back('m-credits')));
  }

  // The way back from a card that a button of the open menu leads to: to that button, not to the top.
  // draw: opens this menu again. Without a way back, a card closes and the game goes on.
  backTo(draw, id) {
    const { scrollTop } = this.box;
    return () => {
      draw();
      this.box.scrollTop = scrollTop;
      this.box.querySelector('#' + id)?.focus({ preventScroll: true });
      this.nav.key = 'id ' + id;
    };
  }

  refreshVibration() {
    if (this.open === 'settings') this.box.querySelector('.vibration').hidden = !this.game.haptics?.supported;
  }

  openSettings(back) {
    const g = this.game, s = g.settings;
    const seg = (key, opts) => `<span class="seg" data-key="${key}">${opts.map(([v, label]) => `<button data-v="${v}" class="${String(s[key]) === String(v) ? 'on' : ''}">${t(label)}</button>`).join('')}</span>`;
    const langs = `<select class="lang-sel" data-key="lang"><option value="auto">${t('Automatic')}</option>${LANGS.map(([id, name]) => `<option value="${id}" ${s.lang === id ? 'selected' : ''}>${name}</option>`).join('')}</select>`;
    this.show('settings', `<h2>${t('Settings')}</h2>
      <div class="settings-options">
        <div class="setting"><span>${t('Language')}</span>${langs}</div>
        <div class="setting"><span>${t('Master volume')}</span><input type="range" min="0" max="1" step="0.05" value="${s.master}" data-key="master"></div>
        <div class="setting"><span>${t('Effects')}</span><input type="range" min="0" max="1" step="0.05" value="${s.sfx}" data-key="sfx"></div>
        <div class="setting"><span>${t('Music')}</span><input type="range" min="0" max="1" step="0.05" value="${s.music}" data-key="music"></div>
        <div class="setting"><span>${t('Radio')}</span><input type="range" min="0" max="1" step="0.05" value="${s.radio}" data-key="radio"></div>
        <div class="setting"><span>${t('Graphics')}</span>${seg('quality', [['low', tk('Low')], ['medium', tk('Medium')], ['high', tk('High')]])}</div>
        <div class="setting"><span>${t('Excavator controls')}</span>${seg('scheme', [['assist', tk('Auto')], ['simple', tk('Simple')], ['pro', tk('Pro')]])}</div>
        <div class="setting"><span>${t('Key hints')}</span>${seg('hints', [['true', tk('On')], ['false', tk('Off')]])}</div>
        <div class="setting"><span>${t('Camera follows machine')}</span>${seg('follow', [['true', tk('On')], ['false', tk('Off')]])}</div>
        <div class="setting vibration"><span>${t('Vibration')}</span>${seg('vibration', [['true', tk('On')], ['false', tk('Off')]])}</div>
      </div>
      <div class="mbtns">${leaveButton(back, t('Done'), ' primary')}<div class="row2"><button class="mbtn" id="m-credits">${t('Credits')}</button><button class="mbtn" id="m-reset">${t('Start over')}</button></div></div>`);
    this.refreshVibration();
    for (const r of this.box.querySelectorAll('input[type=range]')) {
      r.oninput = () => g.setSetting(r.dataset.key, parseFloat(r.value));
    }
    for (const sg of this.box.querySelectorAll('.seg')) {
      for (const b of sg.querySelectorAll('button')) {
        b.setAttribute('aria-pressed', String(b.classList.contains('on')));
        b.onclick = () => {
          g.audio?.play('uiClick');
          let v = b.dataset.v;
          if (v === 'true') v = true;
          else if (v === 'false') v = false;
          g.setSetting(sg.dataset.key, v);
          for (const o of sg.querySelectorAll('button')) {
            o.classList.toggle('on', o === b);
            o.setAttribute('aria-pressed', String(o === b));
          }
        };
      }
    }
    const ls = this.box.querySelector('.lang-sel');
    if (ls) {
      ls.value = s.lang || 'auto';
      ls.onchange = () => {
        // texts are set up once per page load: restart in the new language once progress is saved
        if (g.save?.write?.() === false) {
          ls.value = s.lang || 'auto';
          this.saveFailed(ls.parentElement);
          return;
        }
        g.setSetting('lang', ls.value);
        later(() => location.reload(), 120);
      };
    }
    this.bind('#m-back', () => (back ? back() : this.close()));
    this.bind('#m-reset', () => this.openReset(back));
    this.bind('#m-credits', () => this.openCredits(this.backTo(() => this.openSettings(back), 'm-credits')));
  }

  openCredits(back) {
    this.show('credits', `<h2>${t('Credits')}</h2>${creditsHtml()}<div class="mbtns foot">${leaveButton(back)}</div>`);
    this.bind('#m-back', () => back());
  }

  // back: where the settings behind it lead
  openReset(back) {
    this.show('reset', `<h2>${t('Start over?')}</h2><p>${t('This wipes your money, upgrades and every building in the valley.')}</p>
      <div class="row2"><button class="mbtn back" id="m-no">${t('Keep playing')}</button><button class="mbtn primary" id="m-yes">${t('Start over')}</button></div>`);
    this.bind('#m-no', () => this.openSettings(back));
    this.bind('#m-yes', () => this.game.resetProgress());
  }

  openHelp(back) {
    if (this.payoutPending) return;
    const g = this.game, device = deviceInUse(g);
    const k = (c) => `<kbd data-code="${c}">${g.input.keyLabel(c)}</kbd>`;
    // arrows first, then the letters that do the same on keyboards where the arrows are small or missing
    const or = '<i class="kor">/</i>';
    const upDown = k('ArrowUp') + k('ArrowDown') + or + k('KeyI') + k('KeyK') + or + k('KeyZ') + k('KeyX');
    const row = (a, b) => `<div class="krow"><span>${t(b)}</span><span>${a}</span></div>`;
    const timing = (key) => `<p class="help-tip">${t('On Auto, press {key} just as the ring turns green: the next scoop is faster.', { key })}</p>`;
    const smooth = `<p class="help-tip">${t(SMOOTH_HELP)}</p>`;
    this.show('help', `<h2>${t('How to build')}</h2>
      <p>${t('1. Dig the pit with the <b>excavator</b> and load the <b>dump truck</b>. 2. Tip the spoil at the <b>Spoil Yard</b>. 3. Fetch concrete with the <b>mixer</b> and pour the slab. 4. Set the walls and roof with the <b>crane</b>.')}</p>
      ${device === 'touch' ? touchHelp(g) : device === 'gamepad' ? `
      <h3>${t('Call a machine')}</h3>
      <p>${t('Hold <b>Y</b>, choose with ← →, then release <b>Y</b>.')} ${t('Use the D-pad or left stick. B cancels.')}</p>
      <div class="help-grid">
        ${row('LS', tk('Walk'))}${row('Y', tk('Get in / out'))}${row('RS', tk('Camera'))}${row('B', tk('Chase / cab / hook camera'))}${row('Back', tk('Map'))}${row(t('Hold {key}', { key: 'Back' }), tk('Free a stuck machine'))}${row(t('Hold {key}', { key: 'B' }) + ' + ← →', tk('Radio station'))}${row(t('Hold {key}', { key: 'B' }) + ' + ↑ ↓', tk('Radio volume'))}${row('Start', tk('Paused'))}
        <h3>${t('Excavator')}</h3>${row('X', tk('Drive / Dig mode'))}${row('A / RS ←', tk('Scoop'))}${row('LS ↕', tk('Arm up / down'))}${row('LS ↔', tk('Swing'))}${row('RS ↕', tk('Reach out / in'))}${row('RS →', tk('Dump'))}${row('L3', tk('Auto / Manual digging'))}${row('LB / RB', tk('Camera'))}${timing('<b>A</b>')}
        <h3>${t('Trucks')}</h3>${row('LS / RT / LT', tk('Drive'))}${row('A', tk('Brake'))}${row('RS ↕', tk('Tip body'))}${row('RS ↑', tk('Pour (mixer)'))}${row('LB / RB', tk('Swing chute'))}${row('R3', tk('Horn'))}${smooth}
        <h3>${t('Crane')}</h3>${row('X', tk('Outriggers'))}${row('LS ↔', tk('Slew'))}${row('LS ↕', tk('Boom up / down'))}${row('RS ↔', tk('Telescope'))}${row('RS ↕', tk('Hoist'))}${row('LB / RB', tk('Turn load'))}${row('A', tk('Hook / release'))}${row('B', tk('Hook camera'))}
      </div>` : `
      <div class="help-grid">
        <h3>${t('On foot')}</h3>${row(k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), tk('Walk'))}${row(k('KeyF'), tk('Get in / out'))}${row(k('Digit1') + ' – ' + k('Digit4'), tk('Call a machine'))}${row(t('Drag / wheel'), tk('Camera'))}${row(k('KeyM'), tk('Map'))}${row(k('KeyR'), tk('Free a stuck machine'))}${row(k('KeyU'), tk('Radio station'))}${row(k('Comma') + k('Period'), tk('Radio volume'))}${row(k('KeyC'), tk('Chase / cab / hook camera'))}
        <h3>${t('Excavator')}</h3>${row(k('Tab'), tk('Drive / Dig mode'))}${row(k('KeyW') + k('KeyS'), tk('Arm up / down'))}${row(k('KeyA') + k('KeyD'), tk('Swing'))}${row(upDown, tk('Reach out / in'))}${row(k('ArrowLeft') + or + k('KeyJ'), tk('Scoop'))}${row(k('ArrowRight') + or + k('KeyL'), tk('Dump'))}${row(k('KeyT'), tk('Auto / Manual digging'))}${row(k('KeyQ') + k('KeyE'), tk('Camera'))}${timing(k('Space'))}
        <h3>${t('Trucks')}</h3>${row(k('KeyW') + k('KeyA') + k('KeyS') + k('KeyD'), tk('Drive'))}${row(k('Space'), tk('Brake'))}${row(upDown, tk('Tip body'))}${row(k('ArrowUp') + or + k('KeyI') + or + k('KeyZ'), tk('Pour (mixer)'))}${row(k('KeyQ') + k('KeyE'), tk('Swing chute'))}${row(k('KeyH'), tk('Horn'))}${smooth}
        <h3>${t('Crane')}</h3>${row(k('Tab'), tk('Outriggers'))}${row(k('KeyA') + k('KeyD'), tk('Slew'))}${row(k('KeyW') + k('KeyS'), tk('Boom up / down'))}${row(k('ArrowLeft') + k('ArrowRight') + or + k('KeyJ') + k('KeyL'), tk('Telescope'))}${row(upDown, tk('Hoist'))}${row(k('KeyQ') + k('KeyE'), tk('Turn load'))}${row(k('Space'), tk('Hook / release'))}${row(k('KeyC'), tk('Hook camera'))}
      </div>
      <p class="small">${t('No arrow keys at hand? {letters} work like ↑ ↓ ← →, and {pair} like ↑ ↓.', { letters: ['KeyI', 'KeyK', 'KeyJ', 'KeyL'].map(k).join(' '), pair: k('KeyZ') + ' ' + k('KeyX') })}</p>
      <p class="small">${t('Gamepad: left stick drives, right stick works the tool, A = action, Y = get in/out, X = mode, B = camera.')}</p>`}
      <div class="mbtns row2 foot">${leaveButton(back, t('Got it'), ' primary')}<button class="mbtn" id="m-train2">${t('Replay training')}</button></div>`);
    this.bind('#m-back', () => (back ? back() : this.close()));
    this.bind('#m-train2', () => { this.game.tutorial.restart(); this.close(); });
  }

  // goal: id of the upgrade, paint or plot the HUD's goal chip points at, brought into view
  // bought: id of the upgrade, or of the plot whose extra was just paid for
  openShop(goal, bought, back) {
    if (this.payoutPending) return;
    const g = this.game;
    const up = g.upgrades;
    const items = UPGRADES.map((u) => {
      const lv = up[u.id] || 0;
      const max = lv >= u.prices.length;
      const price = max ? 0 : u.prices[lv];
      const locked = !max && levelLocked(lv, g.jobs.cycle);
      const can = !max && !locked && g.jobs.money >= price;
      const gain = `<span class="si-st">${u.show(u.at(lv))}${max ? '' : ` → <b>${u.show(u.at(lv + 1))}</b>`}</span>`;
      return `<div class="shop-item${u.id === bought ? ' bought' : ''}"><div><div class="si-t">${t(u.title)}</div><div class="si-d">${t(u.desc)}</div><div class="si-lv">${t('Level {a} / {b}', { a: lv, b: u.prices.length })}${gain}</div>${u.id === bought ? `<div class="si-ok">${ICON.check}${t('Upgrade installed')}</div>` : ''}</div>
        <button class="mbtn ${can ? 'primary' : locked ? 'locked' : ''}" data-up="${u.id}" ${can ? '' : 'disabled'}>${max ? t('Maxed') : locked ? t('Unlocks in valley {n}', { n: 2 }) : formatMoney(price)}</button></div>`;
    }).join('');
    // the finished houses of this valley, each with its next extra
    const houses = g.jobs.plots.filter((p) => p.state === 'done').map((p) => {
      const step = EXTRAS[p.extras], price = g.jobs.extraPrice(p), can = !!step && g.jobs.money >= price;
      const rent = (n) => t('{v}/h rent', { v: formatMoney(g.meta.houseRent(p, n)) });
      const gain = `<span class="si-st">${step ? `${formatMoney(g.meta.houseRent(p))} → <b>${rent(p.extras + 1)}</b>` : rent(p.extras)}</span>`;
      const text = step ? `<b>${t(step.title)}</b> · ${t(step.desc)}` : EXTRAS.map((x) => t(x.title)).join(' · ');
      return `<div class="shop-item house${p.id === bought ? ' bought' : ''}"><div><div class="si-t">${t(p.def.name)}</div><div class="si-d">${text}</div><div class="si-lv">${t('Level {a} / {b}', { a: p.extras, b: EXTRAS.length })}${gain}</div>${p.id === bought ? `<div class="si-ok">${ICON.check}${t('Built: {name}', { name: t(EXTRAS[p.extras - 1].title) })}</div>` : ''}</div>
        <button class="mbtn ${can ? 'primary' : ''}" data-extra="${p.id}" ${can ? '' : 'disabled'}>${step ? formatMoney(price) : t('Maxed')}</button>${houseColors(g, p)}</div>`;
    }).join('');
    // the company's own building, with what it does for the rent
    const at = g.meta?.hq || 0, next = HQ_STEPS[at], price = g.meta?.hqPrice() || 0, can = !!next && g.jobs.money >= price;
    const hours = (n) => t('{n} h of rent while away', { n: hqHours(n) });
    const hq = `<div class="shop-item${bought === 'hq' ? ' bought' : ''}"><div class="si-hq">${ICON.office}<div><div class="si-t">${t('Headquarters')}</div><div class="si-d">${next ? `<b>${t(next.title)}</b> · ${t(next.desc)}` : HQ_STEPS.map((x) => t(x.title)).join(' · ')}</div><div class="si-lv">${t('Level {a} / {b}', { a: at, b: HQ_STEPS.length })}<span class="si-st">${next ? `${hqHours(at)} h → <b>${hours(at + 1)}</b>` : hours(at)}</span></div>${bought === 'hq' ? `<div class="si-ok">${ICON.check}${t('Built: {name}', { name: t(HQ_STEPS[at - 1].title) })}</div>` : ''}</div></div>
        <button class="mbtn ${can ? 'primary' : ''}" data-hq="hq" ${can ? '' : 'disabled'}>${next ? formatMoney(price) : t('Maxed')}</button></div>`;
    const heading = (text) => `<h2 style="font-size:26px;margin-top:16px">${text}</h2>`;
    const weekly = g.meta?.weeklyPaint();
    const paints = PAINTS.map((p, i) => {
      const owned = (g.ownedPaints || []).includes(p.id) || p.price === 0;
      const on = g.paint === p.id;
      const can = owned || (p.price !== null && g.jobs.money >= p.price);
      const label = on ? t('In use') : owned ? t('Paint') : p.streak ? t('{n}-day streak', { n: p.streak }) : p.weekly ? t('Weekly goal') : formatMoney(p.price);
      const how = owned ? '' : p.streak ? t('Log in {n} days in a row to unlock', { n: p.streak })
        : p.weekly ? (p === weekly ? t('Finish {n} daily jobs in one week to unlock', { n: WEEK[2].need }) : t('Comes after {name}', { name: t(PAINTS[i - 1].title) })) : '';
      return `<div class="shop-item"><div style="display:flex;gap:10px;align-items:center">${swatch(p)}<div><div class="si-t">${t(p.title)}</div>${how && `<div class="si-d">${how}</div>`}</div></div>
        <button class="mbtn ${on ? '' : can ? 'primary' : ''}" data-paint="${p.id}" ${on || !can ? 'disabled' : ''}>${label}</button></div>`;
    }).join('');
    const parts = [['upgrades', t('Upgrades'), items + hq], ['houses', t('Your houses'), houses], ['paint', t('Fleet paint'), paints]].filter(([, , rows]) => rows);
    this.show('shop', `<h2 class="shop-h"><span>${t('Upgrades')}</span> <span class="cash" title="${t('Cash: {v}', { v: formatMoney(g.jobs.money) })}">${formatMoney(g.jobs.money)}</span></h2>
      <nav class="modal-bar">${pad('LB')}${keycap(g.input, 'KeyQ')}${parts.map(([id, name]) => `<button class="bar-b" data-go="${id}">${name}</button>`).join('')}${keycap(g.input, 'KeyE')}${pad('RB')}</nav>
      ${parts.map(([id, name, rows], i) => `<section class="shop-part" data-part="${id}" tabindex="-1">${i ? heading(name) : ''}${rows}</section>`).join('')}
      <div class="mbtns">${leaveButton(back, t('Close'))}</div>`);
    const aim = goal && this.box.querySelector(`[data-up="${goal}"], [data-extra="${goal}"], [data-hq="${goal}"], [data-paint="${goal}"]`)?.closest('.shop-item');
    aim?.classList.add('aim');
    (aim || this.box.querySelector('.bought'))?.scrollIntoView({ block: 'nearest' });
    for (const b of this.bar?.querySelectorAll('[data-go]') || []) b.onclick = () => this.goToPart(b.dataset.go, document.activeElement === b);
    // Draws the shop anew after a purchase. The keyboard stays where it was: on the same button, or on its
    // row when there is nothing left to press.
    const again = (b, sel, bought) => {
      const focused = document.activeElement === b;
      this.openShop(null, bought, back);
      const now = focused && this.box.querySelector(sel);
      if (!now) return;
      const at = now.disabled ? now.closest('.shop-item') : now;
      if (now.disabled) at.tabIndex = -1;
      at.focus({ preventScroll: true });
    };
    const wire = (name, buy, mark) => {
      for (const b of this.box.querySelectorAll(`[data-${name}]`)) b.onclick = (e) => {
        const id = b.dataset[name];
        if (buy(id, e)) again(b, `[data-${name}="${id}"]`, mark ? id : null);
      };
    };
    wire('up', (id) => g.buyUpgrade(id), true);
    wire('extra', (id) => g.buyExtra(id), true);
    wire('color', (key) => {
      const [id, color] = key.split('-');
      return g.buyColor(id, color || null);
    });
    wire('hq', (_, e) => {
      g.audio?.play('uiClick');
      return !(e?.detail > 1) && g.buyHq(); // a double click buys one step
    }, true);
    wire('paint', (id) => g.buyPaint(id));
    this.bind('#m-back', () => (back ? back() : this.close()));
  }

  // Brings a part of the shop to the top of the list. focus: the keyboard goes along, to the part and not to
  // its first button, so that a second press of Enter buys nothing.
  goToPart(id, focus) {
    const part = this.box.querySelector(`[data-part="${id}"]`);
    if (!part) return;
    this.game.audio?.play('uiTick');
    this.box.scrollTop += part.getBoundingClientRect().top - this.box.getBoundingClientRect().top - PART_GAP;
    if (this.nav.shown) this.nav.enter(part);
    else if (focus) part.focus({ preventScroll: true });
  }

  // the part before or after the one with the focus, else the one in view
  nextPart(by) {
    const parts = [...this.box.querySelectorAll('[data-part]')], top = this.box.getBoundingClientRect().top + PART_GAP;
    const own = document.activeElement?.closest?.('[data-part]');
    const at = parts.includes(own) ? parts.indexOf(own) : parts.findIndex((p) => p.getBoundingClientRect().bottom > top);
    const next = parts[Math.max(0, Math.min(parts.length - 1, at + by))];
    if (next) this.goToPart(next.dataset.part, true);
  }

  // The three seals of a design as small icons: earned ones lit, `fresh` (bits) stamped in just now. The hard
  // wish of the training house cannot be fulfilled there.
  sealsOf(design) {
    return this.game.jobs.sealMask?.(design) || 0;
  }

  sealIcons(design, fresh = 0, index = -1) {
    const mask = this.sealsOf(design), icons = ['flawless', 'client', 'onTime'];
    return `<span class="seals">${SEALS.map((x, i) => {
      const na = x.bit === 2 && index === 0;
      return `<i class="seal${mask & x.bit ? ' got' : ''}${fresh & x.bit ? ' new' : ''}${na ? ' na' : ''}" title="${t(x.title)}">${ICON[icons[i]]}</i>`;
    }).join('')}</span>`;
  }

  // the house being built, or the one that is up next: its drawing, what it pays and the rent after that
  houseCard(plot, title, label = '') {
    const v = this.game.meta.houseValue(plot), J = this.game.jobs, time = J.buildTime(plot), best = J.timeToBeat(plot);
    const times = [time && [t('Build time'), time], best && [t('Time to beat'), best]].filter(Boolean)
      .map(([text, s]) => `<i>${text} <b>${formatTime(s)}</b></i>`).join(' · ');
    const note = plot.index === 0 && !(this.sealsOf(plot.def.design) & 2) ? `<span class="hc-note">${t('Demanding client: when this house stands on another plot')}</span>` : '';
    return `<div class="house-card"><div class="hc-pic">${houseSketch(plot)}${this.sealIcons(plot.def.design, 0, plot.index)}</div><div>${label ? `<em>${label}</em>` : ''}<b>${title}</b><span>${t('Handover <b>{a}</b> · then <b>+{b}/h</b> rent', { a: formatMoney(v.price), b: formatMoney(v.rent) })}</span>${times && `<span class="hc-time">${times}</span>`}${note}</div></div>`;
  }

  // the calendar in short: today's bonus while it is still there, and what tomorrow holds
  dailyStrip() {
    const M = this.game.meta;
    const now = M.canClaimDaily() ? `<div class="tm-now">${ICON.calendar}<span>${t('Your <b>day {d}</b> bonus is ready!', { d: M.daily.streak })}</span><button class="mini-claim" id="strip-claim">${t('Claim {v}', { v: formatMoney(M.dailyBonus()) })}</button></div>` : '';
    return now + this.tomorrowHtml();
  }

  tomorrowHtml() {
    const items = tomorrowItems(this.game.meta);
    return !items.length ? '' : `<div class="tm"><b class="tm-h">${t('Tomorrow')}</b>${items.map(([icon, text]) => `<span class="tm-i">${icon}<span>${text}</span></span>`).join('')}</div>`;
  }

  // the weekly goal: a bar over its three steps, each with what it pays
  weekHtml() {
    const W = this.game.meta.weekInfo();
    if (!W) return '';
    const goal = W.steps[W.steps.length - 1].need, done = Math.min(W.done, goal), next = W.steps.find((s) => !s.got);
    const steps = W.steps.map((s, i) => `<div class="wk-st${s.got ? ' got' : s === next ? ' next' : ''}" style="flex-grow:${s.need - (W.steps[i - 1]?.need || 0)}"><i>${s.got ? ICON.check : s.need}</i><b>${s.paint ? swatch(s.paint) : ''}${weekPrize(s)}</b></div>`).join('');
    return `<h3 class="dj-h"><span>${t('Weekly goal')} <b class="wk-n">${done} / ${goal}</b></span><span class="dj-time">${W.days === 1 ? t('last day') : t('{n} days left', { n: W.days })}</span></h3>
      <div class="wk"><div class="bar"><i style="width:${done / goal * 100}%"></i></div><div class="wk-row">${steps}</div>
        <div class="wk-tx">${next ? t('Every finished daily job counts, from Monday to Sunday.') : t('All steps done! A new goal starts on Monday.')}</div></div>`;
  }

  wireStrip() {
    this.bind('#strip-claim', () => {
      const g = this.game;
      g.meta.claimDaily(1);
      g.audio?.play('cashBig', { volume: 0.7 });
      this.box.querySelector('#strip').innerHTML = this.dailyStrip();
      g.hud?.refreshMeta();
    });
  }

  // under the payout: the rent that starts now, the next house and the next visit
  resultMeta() {
    const M = this.game.meta, next = this.game.jobs.plot;
    if (!M) return '';
    const remaining = next && M.jobs ? M.jobs.list.map(j => M.jobInfo(j))
      .filter(f => f && !f.done).sort((a, b) => b.progress - a.progress) : [];
    const job = remaining[0], medal = M.nearestMedal(), wk = job && M.weekAhead();
    return `<div class="res-meta">
      <div>${ICON.house}<span>${t('Your houses now pay <b>{v}/h</b> in rent — even while you are away.', { v: formatMoney(M.rentPerHour()) })}</span></div>
      ${next ? this.houseCard(next, t('Plot {id} · {name}', { id: next.id, name: t(next.def.name) }), t('Up next')) : ''}
      ${job ? `<div class="res-job">${ICON.calendar}<span><b>${t('Daily jobs')}</b> · ${job.text}<br>${jobCount(job)} · <b>+${formatMoney(job.reward)}</b>
        ${remaining.length === 1 ? '<br>' + t('All three done: <b>+{v}</b>', { v: formatMoney(M.allBonus()) }) : ''}
        ${wk ? `<br>${t('Weekly goal: {n} jobs <b>{v}</b>', { n: wk.step.need, v: weekPrize(wk.step) })} · ${wk.done} / ${wk.step.need}` : ''}</span></div>` : ''}
      ${medal ? `<div class="res-job res-medal">${ICON[medal.icon]}<span><b>${t('Medals')}</b> · ${medal.text}<br>${jobCount(medal)} · <b>+${formatMoney(medal.reward)}</b></span></div>` : ''}
      <div id="strip">${this.dailyStrip()}</div>
    </div>`;
  }

  // daily streak, daily jobs, rank and rent — also the welcome-back card
  openDaily(welcome = false, back = null) {
    if (this.payoutPending) return;
    this.dailySeen = true;
    const g = this.game, M = g.meta;
    if (!M) return;
    M.accrueRent();
    const day = Math.min(M.daily.streak, 7), ready = M.canClaimDaily(), rain = M.daily.rain || 0;
    const prize = (d) => { const p = PAINTS.find((x) => x.streak === d); return p ? `<i class="sk-gift" title="${t(p.title)}">${swatch(p)}</i>` : ''; };
    const cells = STREAK.map((amt, i) => {
      const d = i + 1;
      const got = d < day || (d === day && M.daily.claimed);
      const cls = got ? 'got' : d === day && ready ? 'now' : 'next';
      return `<div class="sk ${cls}${d === 7 ? ' seven' : ''}"><span>${t('Day {d}', { d })}</span>${prize(d)}<b>${formatMoney(Math.round(amt * M.mult))}</b>${got ? `<i class="sk-ok">${ICON.check}</i>` : ''}</div>`;
    }).join('');
    const swap = M.earthworksOffer();
    const jobs = (M.jobs ? M.jobs.list : []).map((j) => {
      const f = M.jobInfo(j);
      if (!f) return '';
      const button = swap?.job === j ? `<button class="mbtn" id="d-swap">${t('Swap once for {job}', { job: swap.next.text(swap.target) })}</button>` : '';
      return `<div class="dj-row ${f.done ? 'done' : ''}"><div class="dj-t"><span>${f.text}</span><b>${f.done ? ICON.check : '+' + formatMoney(f.reward)}</b></div><div class="bar"><i style="width:${Math.round(f.progress * 100)}%"></i></div><div class="dj-n">${f.done ? t('Done') : jobCount(f)}</div>${button}</div>`;
    }).join('');
    const ms = M.msToNewJobs();
    const hh = Math.floor(ms / 3.6e6), mm = Math.floor(ms / 6e4) % 60;
    const r = M.rank(), medals = M.medalCount(), kit = nextGear(M.rankShown);
    const offer = M.dailyOffer(), claimNow = offer.amount;
    const rentNow = welcome || M.pendingRent ? Math.floor(M.rent.bank) : 0;
    // rent from playing is paid along, but it did not come in while the player was away
    const awayRent = Math.min(rentNow, M.away.rent), moreRent = rentNow - awayRent;
    const total = claimNow + rentNow, kept = claimNow && M.daily.kept;
    const rph = M.rentPerHour();
    const claimBtns = total > 0 ? `<div class="mbtns d-cta">
        <button class="mbtn primary" id="d-claim">${t('Collect {v}', { v: formatMoney(total) })}</button>
        ${g.sdk.active ? `<button class="mbtn ad" id="d-double">${t('Collect {v} — watch an ad', { v: formatMoney(total * 2) })}</button>` : ''}
      </div>` : '';
    this.show('daily', `<h2>${welcome ? t('Welcome back!') : t('Daily')}</h2>
      ${rentNow > 0 ? `<div class="wb-rent">${ICON.house}<div>${[
        awayRent > 0 && (M.houses === 1 ? t('Your house earned <b>{v}</b> in rent while you were away.', { v: formatMoney(awayRent) }) : t('Your {n} houses earned <b>{v}</b> in rent while you were away.', { n: M.houses, v: formatMoney(awayRent) })),
        moreRent > 0 && t('More rent waiting for you: <b>{v}</b>', { v: formatMoney(moreRent) }),
      ].filter(Boolean).join(' ')}</div></div>` : ''}
      ${ready && M.daily.saved ? `<div class="sk-saved">${ICON.umbrella}<div>${t('Your <b>rain day</b> saved your streak: it goes on with <b>day {d}</b>!', { d: M.daily.streak })}</div></div>` : ''}
      <div class="sk-row">${cells}</div>
      <div class="sk-note">${ready ? t('Your <b>day {d}</b> bonus is ready!', { d: M.daily.streak }) + ' ' : ''}${kept ? t('Includes <b>{v}</b> from last time.', { v: formatMoney(kept) }) + ' ' : ''}${t('Day 2 and day 7 come with an exclusive <b>fleet paint</b>.')}</div>
      <div class="sk-rain${rain ? ' used' : ''}">${ICON.umbrella}<span>${rain ? t('<b>Rain day used:</b> miss a day and the streak starts over. Back after {n} claimed days: {a} / {n}', { a: RAIN_DAYS - rain, n: RAIN_DAYS }) : t('<b>Rain day ready:</b> miss one day and your streak goes on.')}</span></div>
      ${claimBtns}
      ${this.tomorrowHtml()}
      ${this.weekHtml()}
      <h3 class="dj-h"><span>${t('Daily jobs')}</span><span class="dj-time">${t('new jobs in {h}h {m}m', { h: hh, m: mm })}</span></h3>
      <div class="dj">${jobs}</div>
      <div class="dj-all ${M.jobs && M.jobs.all ? 'done' : ''}">${t('All three done: <b>+{v}</b>', { v: formatMoney(M.allBonus()) })}</div>
      <button class="rk-line" id="d-career"><div class="rk-big"><b>${r.level}</b></div><div class="rk-info"><div class="rk-name"><b>${t(r.name)}</b><span>${t('level {n}', { n: r.level })}<i>›</i></span></div><div class="bar"><i style="width:${Math.round(Math.max(0, Math.min(1, r.progress)) * 100)}%"></i></div><div class="small">${t('{v} more earnings to level {n}', { v: formatMoney(Math.max(0, r.next - g.jobs.earned)), n: r.level + 1 })}</div><div class="small rk-kit">${kit ? t('Next for all machines: <b>{kit}</b> at level {n}', { kit: t(kit.title), n: kit.level }) : t('Your machines wear the equipment of every rank.')}</div></div></button>
      <button class="medal-link" id="d-medals">${ICON.star}<span>${t('Medals')} <b>${medals.have} / ${medals.all}</b></span><i>›</i></button>
      <div class="rent-info">${ICON.house}<span>${rph > 0 ? t('Your houses pay <b>{v}/h</b> in rent, even while you are away (up to {n} hours).', { v: formatMoney(rph), n: M.rentHours() }) : t('Every house you hand over pays rent from then on — even while you are away.')}</span></div>
      <div class="mbtns${total > 0 ? '' : ' foot'}">${leaveButton(back, total > 0 ? t('Later') : t('Back to work'), '', 'd-close')}</div>`);
    // pays what the buttons show, whatever came in since the card was drawn
    const collect = (times) => {
      M.claimDaily(times, offer);
      if (rentNow > 0) M.collectRent(times, moreRent > 0 ? M.rentReason() : t('Rent while you were away'), rentNow);
      g.audio?.play('cashBig', { volume: 0.7 });
      this.close();
      g.hud?.refreshMeta();
    };
    if (swap) this.bind('#d-swap', () => {
      if (!this.payoutPending && M.swapEarthworks(swap.job)) this.openDaily(welcome, back);
    });
    this.bind('#d-claim', () => collect(1));
    const here = (id) => this.backTo(() => this.openDaily(welcome, back), id);
    this.bind('#d-career', () => this.openCareer(here('d-career')));
    this.bind('#d-medals', () => this.openMedals(here('d-medals')));
    this.bind('#d-close', () => (back ? back() : this.close()));
    this.bind('#d-double', async () => {
      if (await this.watchAd(this.box.querySelector('#d-double'))) collect(2);
    });
  }

  // the whole ladder of named ranks, with the equipment that each one brings
  openCareer(back = () => this.openDaily()) {
    const M = this.game.meta;
    const rows = M.career().map((r) => {
      const cls = `md cr${r.worn ? ' got' : r.reached ? ' part' : ''}${r.now ? ' now' : ''}`;
      const way = r.now ? `<div class="bar"><i style="width:${Math.round(Math.max(0, Math.min(1, r.progress)) * 100)}%"></i></div><span class="cr-to">${t('{v} more earnings to level {n}', { v: formatMoney(Math.max(0, r.missing)), n: r.to })}</span>` : '';
      return `<li class="${cls}"${r.now ? ' aria-current="step"' : ''}><div class="md-ic">${ICON[r.kit ? r.kit.id : 'helmet']}</div><div class="md-tx"><b>${t(r.name)}</b><span>${r.kit ? t(r.kit.title) : t('No equipment yet')}</span>${way}</div><span class="cr-lv">${t('level {n}', { n: r.level })}</span><div class="md-r">${r.worn ? ICON.check : ''}</div></li>`;
    }).join('');
    this.show('career', `<h2>${t('Career')}</h2><p>${t('You are at level {n}. Every new piece of equipment goes on all your machines.', { n: M.rank().level })}</p><ol class="cr-list">${rows}</ol>
      <div class="mbtns foot">${leaveButton(back)}</div>`);
    this.bind('#m-back', () => back());
  }

  openMedals(back = () => this.openDaily()) {
    const g = this.game, M = g.meta;
    const list = M.achievementList(), count = M.medalCount(list);
    // a medal with several steps: a pip for each, and its icon in the metal of the last one earned
    const pips = (a) => `<div class="md-st">${[1, 2, 3].map((n) => `<i class="${n <= a.done ? 't' + n : ''}"></i>`).join('')}<span>${t('{a} of {b} steps done', { a: a.done, b: a.steps })}</span></div>`;
    const tiles = list.map((a) => `<div class="md${a.got ? ' got' : a.done ? ' part' : ''}"><div class="md-ic${a.steps > 1 && a.done ? ' t' + a.done : ''}">${ICON[a.icon] || ICON.star}</div><div class="md-tx"><b>${a.title}</b><span>${a.desc}</span>${a.steps > 1 ? pips(a) : ''}${a.got ? '' : `<div class="bar"><i style="width:${Math.round(a.progress * 100)}%"></i></div>`}</div><div class="md-r">${a.got ? ICON.check : '+' + formatMoney(a.reward)}</div></div>`).join('');
    this.show('medals', `<h2>${t('Medals')}</h2><p>${t('{a} of {b} medal steps done. Each one pays once.', { a: count.have, b: count.all })}</p><div class="md-list">${tiles}</div>
      <button class="medal-link" id="md-seals">${ICON.client}<span>${t('Building seals')} <b>${this.sealTotal()} / ${Object.keys(DESIGNS).length * 3}</b></span><i>›</i></button>
      ${this.findsHtml()}
      <div class="mbtns foot">${leaveButton(back)}</div>`);
    this.bind('#m-back', () => back());
    this.bind('#md-seals', () => this.openSeals(this.backTo(() => this.openMedals(back), 'md-seals')));
  }

  sealTotal() {
    return Object.keys(DESIGNS).reduce((n, d) => n + sealCount(this.sealsOf(d)), 0);
  }

  // all eight designs with their three seals, and what is still missing for each
  openSeals(back = () => this.openMedals()) {
    const g = this.game, J = g.jobs, names = {}, icons = ['flawless', 'client', 'onTime'];
    for (let s = 0; s < 3; s++) for (const d of streetPlots(s)) names[d.design] ??= d.name;
    const rows = Object.keys(DESIGNS).map((id) => {
      const mask = this.sealsOf(id), left = SEALS.filter((x) => !(mask & x.bit));
      const how = (x) => x.bit === 4 ? t('Build in {time} or less', { time: formatTime(sealSeconds(id)) }) : t(x.how);
      const text = !left.length ? t('All three seals: a weathervane on the house') : left.map((x) => `${t(x.title)}: ${x.bit === 2 && id === 'bungalow' ? t('{how} (only when it stands on another plot)', { how: how(x) }) : how(x)}`).join(' · ');
      return `<li class="md sl${mask === ALL_SEALS ? ' got' : ''}"><div class="md-tx"><b>${t(names[id])}</b><span>${text}</span></div><span class="seals">${SEALS.map((x, i) => `<i class="seal${mask & x.bit ? ' got' : ''}" title="${t(x.title)}">${ICON[icons[i]]}</i>`).join('')}</span></li>`;
    }).join('');
    this.show('seals', `<h2>${t('Building seals')}</h2><p>${t('Earn three seals for each design: {a}, {b} and {c}. Each new seal pays <b>{v}%</b> of the contract; all three put a weathervane on the house.', { a: t(SEALS[0].title), b: t(SEALS[1].title), c: t(SEALS[2].title), v: SEAL_SHARE * 100 })}</p><ul class="sl-list">${rows}</ul>
      <div class="mbtns foot">${leaveButton(back)}</div>`);
    this.bind('#m-back', () => back());
  }

  // what came up from the pits so far, and which plot hides each of the others (never what it is)
  findsHtml() {
    const J = this.game.jobs, all = J.finds.length === FINDS.length;
    const tiles = FINDS.map((f) => {
      if (J.finds.includes(f.id)) return `<div class="fd got"><div class="md-ic">${ICON[f.id]}</div><b>${t(f.title)}</b></div>`;
      const at = J.findPlace(f);
      const hint = at ? `<span class="fd-at">${at.next ? `<i>${t('Next valley')}</i>` : ''}${t('Plot {n}', { n: at.plot })}</span>` : '';
      return `<div class="fd"><div class="md-ic">?</div>${hint}</div>`;
    }).join('');
    return `<h3 class="dj-h"><span>${t('Finds')}</span><span class="dj-time">${J.finds.length} / ${FINDS.length}</span></h3>
      <p>${all ? t('All {n} finds collected!', { n: FINDS.length }) : t('Every foundation pit hides one. Collect all {n} for <b>+{v}</b>.', { n: FINDS.length, v: formatMoney(Math.round(FINDS_BONUS * J.payMultiplier())) })}</p>
      <div class="fd-list">${tiles}</div>`;
  }

  // ---------- the house is handed over ----------
  // pay: everything credited at the handover; bonus: the part of it that the stars earned
  openResult(plot, pay, bonus = 0) {
    const g = this.game;
    const { total: els, perfect, stars } = placementScore(plot);
    // the card comes back as it was from the question about the next valley
    const back = this.result?.plot === plot;
    if (!back) {
      this.dropResult();
      this.result = { plot, paid: pay, photo: null, due: true, bought: [], offer: this.nextOffer() };
    }
    const R = this.result, doubled = R.paid > pay;
    const canAd = g.sdk.active && !this.adUsedFor?.has(plot.id);
    const wish = plot.wish?.bonus || 0, wishes = g.jobs.valleyWishes;
    const { timed } = plot, record = timed?.bonus || 0, seals = plot.sealed?.pay || 0;
    const name = t(plot.def.name), pick = this.wishPick(), up = !!(R.offer || R.bought.length);
    this.show('result', `<h2>${t('{name} is finished!', { name })}</h2>
      <div class="res${g.jobs.plot ? '' : ' last'}${pick ? ' pick' : ''}${up ? ' up' : ''}${timed ? ' timed' : ''}${record ? ' record' : ''}${seals ? ' sealed' : ''}">
        <figure class="res-photo"><div class="ph">${houseSketch(plot)}</div><figcaption>${name}${this.sealIcons(plot.def.design, plot.sealed?.won || 0, plot.index)}</figcaption></figure>
        <div class="res-score">
          <div class="stars">${'<i class="star">★</i>'.repeat(stars)}${'<i>☆</i>'.repeat(3 - stars)}</div>
          <div class="result-big">+${formatMoney(R.paid)}</div>
          ${bonus || plot.wish || record || seals ? `<div class="res-pay">
            <div><span>${t('Contract')}</span><b>${formatMoney(pay - bonus - wish - record - seals)}</b></div>
            ${bonus ? `<div class="res-star"><span>${t('Star bonus')}</span><b>+${formatMoney(bonus)}</b></div>` : ''}
            ${plot.wish ? `<div${wish ? ' class="res-star"' : ''}><span>${g.jobs.wishTitle(plot)} ${wishes.done}/${wishes.total}</span><b>${wish ? '+' + formatMoney(wish) : '✗'}</b></div>` : ''}
            ${record ? `<div class="res-star"><span>${t('New record!')}</span><b>+${formatMoney(record)}</b></div>` : ''}
            ${seals ? `<div class="res-star"><span>${sealCount(plot.sealed.won) > 1 ? t('New seals') : t('New seal')}</span><b>+${formatMoney(seals)}</b></div>` : ''}
          </div>` : ''}
          ${timed ? `<div class="res-time"><span>${t('Build time')} <b>${formatTime(timed.time)}</b></span> · <span>${t('Previous best')} <b>${timed.prior ? formatTime(timed.prior) : '—'}</b></span></div>` : ''}
        </div>
        ${pick || up ? `<div${pick ? ' class="res-decision"' : ''}>${pick}` : ''}
        ${up ? `<div class="res-up" role="group">${this.offerHtml()}</div>` : ''}
        <div class="mbtns">
          ${canAd || doubled ? `<button class="mbtn ad" id="m-double"${doubled ? ' disabled' : ''}>${doubled ? t('Payout doubled!') : t('Double the payout (watch an ad)')}</button>` : ''}
          ${this.valleyOffer('primary')}
          <button class="mbtn ${g.jobs.plot ? 'primary' : ''}" id="m-next">${g.jobs.plot ? t('Next plot: {name}', { name: t(g.jobs.plot.def.name) }) : t('Keep exploring')}</button>
        </div>
        ${pick || up ? '</div>' : ''}
      </div>
      <p style="text-align:center"><strong>★ ${t('Valley stars')} ${g.jobs.valleyStars}/18 · ${t('Previous best')} ${g.jobs.priorBest || '—'}${g.jobs.plot || !wishes.total ? '' : `<br>${t('Client wishes')} ${wishes.done}/${wishes.total} · ${wishes.record ? `<span class="res-star">${t('New record!')}</span> · ` : ''}<span style="white-space:nowrap">${t('Previous best')} ${g.jobs.priorWishes ? g.jobs.priorWishes + '/5' : '—'}</span>`}</strong></p>
      <p style="text-align:center">${isHome(plot) ? t('{a} of {b} elements set perfectly. The new owners are moving in!', { a: perfect, b: els }) : t('{a} of {b} elements set perfectly. Open to the whole village!', { a: perfect, b: els })}<br><strong>${t('Best perfect streak')} · ${g.jobs.stats.bestPerfectRun}</strong></p>
      ${this.resultMeta()}
      <p class="small" style="text-align:center">${t('Total earned: {v} · Houses built: {n}', { v: formatMoney(g.jobs.earned), n: g.jobs.stats.built })}</p>`);
    if (R.photo) this.box.querySelector('.ph').append(R.photo);
    if (!back) this.celebrate(0, pay, [...this.box.querySelectorAll('.star')]);
    this.bind('#m-next', async () => {
      g.startDigging();
      this.close();
      if (!this.watchedReward) await g.showMidgameAd();
      this.watchedReward = false;
      g.focusNextPlot();
    });
    this.bind('#m-valley', () => this.openValley(() => this.openResult(plot, pay, bonus)));
    this.wireStrip();
    this.wireWish();
    this.wireOffer();
    this.bind('#m-double', async () => {
      const btn = this.box.querySelector('#m-double');
      if (!await this.watchAd(btn)) return;
      (this.adUsedFor ??= new Set()).add(plot.id);
      this.watchedReward = true;
      g.jobs.credit(pay, isHome(plot) ? t('Bonus from the happy owners') : t('Bonus from the grateful village')); // pay is already scaled
      g.audio?.play('cashBig');
      R.paid = pay * 2;
      this.celebrate(pay, R.paid);
      btn.textContent = t('Payout doubled!');
    });
  }

  // The upgrade that helps most with the house that is up next.
  nextOffer() {
    const g = this.game;
    return upgradeOffer(g.jobs.plot, g.upgrades, g.jobs.money, g.jobs.cycle);
  }

  // One row, always as high: the offer, or what was bought last. The card offers one more after the first.
  offerHtml() {
    const { offer, bought } = this.result, last = bought.at(-1);
    const row = (head, name, step, button = '') => `<div><div class="ru-h">${head}</div><div class="ru-t"><b>${name}</b> <span class="si-st">${step}</span></div></div>${button}`;
    if (!offer) return row(t('Upgrade installed'), ICON.check + t(last.title), `<b>${last.show(last.at(this.game.upgrades[last.id]))}</b>`);
    const { upgrade: u, level, price } = offer, name = t(u.title);
    return row(last ? `<span class="ru-ok">${ICON.check}${t('Installed: {name}', { name: t(last.title) })}</span>` : t('Saves the most time on the next house'),
      name, `${u.show(u.at(level))} → <b>${u.show(u.at(level + 1))}</b>`,
      `<button class="mbtn" id="m-up" aria-label="${name}: ${formatMoney(price)}">${formatMoney(price)}</button>`);
  }

  wireOffer() {
    this.bind('#m-up', (e) => {
      const R = this.result, { upgrade } = R.offer, had = document.activeElement === e?.currentTarget;
      if (e?.detail > 1 || !this.game.buyUpgrade(upgrade.id)) return; // a double click buys one, not the next as well
      R.bought.push(upgrade);
      R.offer = R.bought.length < 2 ? this.nextOffer() : null;
      const el = this.box.querySelector('.res-up');
      el.innerHTML = this.offerHtml();
      el.classList.add('got');
      this.wireOffer();
      if (had) (this.box.querySelector('#m-up') || this.box.querySelector('#m-next')).focus();
    });
  }

  // Stars pop in and the sum counts up; the card itself already shows how it ends.
  celebrate(from, to, stars = []) {
    this.reveal?.finish();
    const money = this.box.querySelector('.result-big');
    if (money) this.reveal = new Reveal({ stars, money, from, to, play: (rate) => this.game.audio?.play('perfect', { volume: 0.8, rate, vary: false }) });
  }

  // The plot whose picture the open card is still waiting for (see Game.frame).
  get photoDue() {
    return this.open === 'result' && this.result?.due ? this.result.plot : null;
  }

  // Without a picture the drawing stays.
  showPhoto(photo) {
    this.result.due = false;
    this.result.photo = photo;
    if (photo) this.box.querySelector('.ph').append(photo);
  }

  // The card is done with: an empty canvas gives its memory back at once.
  dropResult() {
    const photo = this.result?.photo;
    if (photo) photo.width = photo.height = 0;
    this.result = null;
  }
}
