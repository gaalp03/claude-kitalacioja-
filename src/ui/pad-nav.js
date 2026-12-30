// Operates the menus with a gamepad: the D-pad or left stick moves a focus ring through the buttons,
// sliders and choices, left and right change a slider or choice, A presses and B goes back.
// LB and RB jump between the parts of a card with shortcuts at the top (the shop).
// The ring goes by where things are on screen, so it follows every layout without a list per menu.

import { deviceInUse } from '../core/input.js';

const STOPS = 'button, .seg, input, select';
const KEYS = ['id', 'up', 'extra', 'color', 'paint', 'hq', 'go', 'key']; // what names a control when a menu is drawn anew
const FIRST = 0.38, REPEAT = 0.12; // s until a held direction repeats, and between repeats
const PUSH = 0.55, LET_GO = 0.35; // how far the stick moves for a step, and back to end it
const STEP = 0.6; // of the visible height: scrolled at once where there is only text
const MARGIN = 12; // px kept free around the control in focus
const SETTLE = 450; // ms the result screen, which opens by itself in the middle of work, ignores A and B

const mid = (r) => (r.left + r.right) / 2;

export class PadNav {
  constructor(menus) {
    this.menus = menus;
    this.el = null; // the control in focus
    this.key = null; // its name
    this.shown = false; // the ring is on screen
    this.dir = ''; // direction held right now
    this.next = 0; // s until it repeats
    this.last = 0; // time of the frame before
    this.wait = false; // the stick has to come back first (it may still be steering a machine)
    this.deaf = 0;
  }

  get active() { return this.menus.game.input?.lastDevice === 'gamepad'; }

  // A menu was drawn: fresh is false when it is the one that was open already.
  opened(name, fresh, fromPlay) {
    this.mark(null);
    if (fresh) {
      this.key = null;
      this.wait = true;
    }
    if (fromPlay) this.deaf = name === 'result' ? performance.now() + SETTLE : 0;
    this.show(this.active);
  }

  show(on) {
    this.shown = on;
    this.menus.wrap.classList.toggle('pad', on);
    this.menus.wrap.classList.toggle('by-touch', deviceInUse(this.menus.game) === 'touch'); // nothing to press Esc on
  }

  // once per frame while a menu is open
  update(input) {
    const m = this.menus, before = this.shown;
    if (this.active !== before) {
      this.show(!before);
      if (before) this.mark(null, true);
    }
    const dir = this.steer(input.pad);
    if (!this.shown || m.payoutPending || m.game.adPending) return;
    if (!this.el || !this.el.isConnected || !this.usable(this.el)) this.focus(this.find(this.key) || this.start());
    // the first press after using the mouse only brings the ring back
    if (!before || performance.now() < this.deaf) return;
    if (dir || input.pressed('back') || input.pressed('confirm')) m.reveal?.finish();
    if (input.pressed('back')) this.back();
    else if (input.pressed('confirm')) this.press();
    else if (input.pressed('partPrev')) this.jump(-1);
    else if (input.pressed('partNext')) this.jump(1);
    else if (dir === 'up' || dir === 'down') this.move(dir === 'down');
    else if (dir) this.change(dir === 'right' ? 1 : -1);
  }

  // The direction to act on in this frame, or '': once when it is pushed, then repeating.
  steer({ buttons, axes }) {
    const x = axes[0] || 0, y = axes[1] || 0, far = Math.max(Math.abs(x), Math.abs(y));
    let dir = buttons[12] ? 'up' : buttons[13] ? 'down' : buttons[14] ? 'left' : buttons[15] ? 'right' : '';
    if (!dir && far > (this.dir ? LET_GO : PUSH)) {
      // keep to the direction the push began with, also on a slanted one
      dir = this.dir || (Math.abs(y) >= Math.abs(x) ? (y > 0 ? 'down' : 'up') : x > 0 ? 'right' : 'left');
      const along = dir === 'up' ? -y : dir === 'down' ? y : dir === 'left' ? -x : x;
      if (along < LET_GO) dir = '';
    }
    const t = performance.now(), held = dir && dir === this.dir;
    // one long frame (a new graphics preset being set up) must not count as holding on
    this.next -= Math.min(0.1, (t - this.last) / 1000);
    this.last = t;
    this.dir = dir;
    if (!dir) this.wait = false;
    if (!dir || this.wait) return '';
    if (held && this.next > 0) return '';
    this.next = held ? REPEAT : FIRST;
    return dir;
  }

  // ---------- what can have the focus ----------
  // Things in the shop that cost too much count as well: that is how the list gets read.
  usable(el) {
    return (!el.disabled || !!el.closest('.shop-item')) && el.getBoundingClientRect().height > 0;
  }

  stops() {
    return [...this.menus.box.querySelectorAll(STOPS)].filter((el) => !el.parentElement.closest('.seg') && this.usable(el));
  }

  // the shortcuts between the title and the contents
  bar() {
    return [...(this.menus.bar?.querySelectorAll('button') || [])];
  }

  start() {
    const m = this.menus, all = this.stops(), one = (sel) => all.find((el) => el.closest(sel));
    const main = all.find((el) => el.classList.contains('primary') && !el.disabled);
    if (m.open === 'result' && one('#m-wish')) return one('#m-wish');
    if (m.open === 'reset') return one('#m-no'); // never on the button that wipes everything
    if (m.open === 'shop') return one('.aim') || main || all[0];
    return main || all.filter((el) => el.classList.contains('mbtn')).pop() || m.dismissButton;
  }

  keyOf(el) {
    for (const k of KEYS) {
      const v = k === 'id' ? el.id : el.dataset[k];
      if (v) return k + ' ' + v;
    }
    return null;
  }

  find(key) {
    return key && [...this.bar(), ...this.stops()].find((el) => this.keyOf(el) === key);
  }

  // ---------- focus ----------
  // The ring goes around the whole line of a setting.
  mark(el, keep) {
    const ring = (x) => x.closest('.setting') || x;
    if (this.el) {
      ring(this.el).classList.remove('pad-focus', 'pick');
      if (this.picked !== undefined) this.el.value = this.picked; // a language that was not confirmed
    }
    this.picked = undefined;
    if (el) ring(el).classList.add('pad-focus');
    if (!keep) this.el = el;
    else this.el = null; // the mouse took over; the key brings the place back
  }

  focus(el) {
    this.mark(el);
    this.key = el === this.menus.dismissButton ? null : this.keyOf(el);
    if (el === this.menus.dismissButton || el.closest('.foot, .modal-bar')) return;
    const box = this.menus.box, v = box.getBoundingClientRect(), r = (el.closest('.shop-item, .setting') || el).getBoundingClientRect();
    if (r.top < v.top + MARGIN) box.scrollTop -= v.top + MARGIN - r.top;
    else if (r.bottom > v.bottom - MARGIN) box.scrollTop += r.bottom - v.bottom + MARGIN;
  }

  step(el) {
    this.focus(el);
    this.menus.game.audio?.play('uiTick');
  }

  // into a part that was just brought into view
  enter(part) {
    const el = this.stops().find((x) => x.closest('[data-part]') === part);
    if (el) this.focus(el);
  }

  // the part before or after the one the ring is in
  jump(by) {
    const go = this.bar(), at = this.el.dataset.go || this.el.closest('[data-part]')?.dataset.part;
    // above the list the first part comes next, below it the last one comes before
    const i = at ? go.findIndex((b) => b.dataset.go === at) + by : this.el === this.menus.dismissButton ? 0 : go.length - 1;
    go[Math.max(0, Math.min(go.length - 1, i))]?.click();
  }

  scroll(down) {
    const box = this.menus.box, was = box.scrollTop;
    box.scrollTop = was + (down ? 1 : -1) * box.clientHeight * STEP;
    return Math.abs(box.scrollTop - was) > MARGIN; // less is only the rim of the list
  }

  // One control up or down. Where the next one is far off, or there is none, the text scrolls instead,
  // so nothing in a long menu is skipped. From top to bottom: close button, shortcuts, contents, pinned button.
  move(down) {
    const { box, dismissButton: close } = this.menus, cur = this.el, bar = this.bar(), inBar = bar.includes(cur);
    if (bar.length && (inBar ? !down : cur === close && down)) return this.step(inBar ? close : bar[0]);
    const v = box.getBoundingClientRect(), all = this.stops(), foot = all.filter((el) => el.closest('.foot'));
    // Settings can span two columns. Left/right edit the value, so visit both columns in order.
    if (this.menus.open === 'settings') {
      const next = all[all.indexOf(cur) + (down ? 1 : -1)];
      if (next || (!down && cur !== close)) this.step(next || close);
      return;
    }
    const list = all.filter((el) => !foot.includes(el)).map((el) => ({ el, r: el.getBoundingClientRect() }));
    const low = foot.length ? foot[0].getBoundingClientRect().top : v.bottom;
    let from = cur.getBoundingClientRect(), near = list;
    if (cur === close || inBar) {
      if (!down) return;
      from = { top: v.top - 1, bottom: v.top - 1, left: from.left, right: from.right };
    } else if (foot.includes(cur)) {
      // the contents end behind it: go on with what it covers, or back to the last thing in sight
      const edge = down ? low - 1 : low + 1;
      from = { top: edge, bottom: edge, left: from.left, right: from.right };
      if (down) near = list.filter(({ r }) => r.bottom > low);
      else near = list.filter(({ r }) => r.top >= v.top - 1 && r.top < low);
    } else if (down ? from.bottom <= v.top : from.top >= low) {
      // scrolled away from it and now coming back
      from = { top: down ? v.top : low, bottom: down ? v.top : low, left: from.left, right: from.right };
    }
    // whole rows: the closest one, then the control straight ahead in it
    const off = ({ r }) => (down ? r.top - from.bottom : from.top - r.bottom);
    if (!foot.includes(cur)) near = near.filter((c) => c.el !== cur && off(c) > -4);
    let best = null;
    if (near.length) {
      const row = near.reduce((a, b) => (off(b) < off(a) ? b : a)), at = (row.r.top + row.r.bottom) / 2;
      for (const c of near) {
        if (c.r.top > at || c.r.bottom < at) continue;
        if (!best || Math.abs(mid(c.r) - mid(from)) < Math.abs(mid(best.r) - mid(from)) - 1) best = c;
      }
    }
    const reach = box.clientHeight * STEP;
    if (best && (down ? best.r.top - low : v.top - best.r.bottom) < reach) return this.step(best.el);
    if (this.scroll(down)) return;
    if (best) this.step(best.el);
    else if (down) { if (foot.length && !foot.includes(cur)) this.step(foot[0]); }
    else if (cur !== close) this.step(bar[0] || close);
  }

  // Left or right: the next value, or the control beside this one.
  change(by) {
    const el = this.el;
    if (el.matches('.seg')) this.choose(el, by);
    else if (el.matches('input')) {
      const was = el.value, min = +el.min, max = +el.max;
      el.value = String(Math.round(Math.min(max, Math.max(min, +was + by * el.step)) * 100) / 100);
      if (el.value === was) return;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      this.menus.game.audio?.play('uiTick');
    } else if (el.matches('select')) {
      // the game restarts in the new language: show it first, A confirms it
      const values = [...el.options].map((o) => o.value), i = values.indexOf(el.value) + by;
      if (i < 0 || i >= values.length) return;
      this.picked ??= el.value;
      el.value = values[i];
      el.closest('.setting').classList.toggle('pick', el.value !== this.picked);
      this.menus.game.audio?.play('uiTick');
    } else {
      const r = el.getBoundingClientRect(), side = (c) => (mid(c.getBoundingClientRect()) - mid(r)) * by;
      const row = (el.closest('.modal-bar') ? this.bar() : this.stops()).filter((c) => {
        const q = c.getBoundingClientRect();
        return c !== el && q.top < r.bottom - 4 && q.bottom > r.top + 4 && side(c) > 1 && !!c.closest('.foot') === !!el.closest('.foot');
      });
      if (el !== this.menus.dismissButton && row.length) this.step(row.reduce((a, b) => (side(b) < side(a) ? b : a)));
    }
  }

  choose(seg, by, round) {
    const all = [...seg.querySelectorAll('button')], i = all.findIndex((b) => b.classList.contains('on')) + by;
    all[round ? i % all.length : i]?.click();
  }

  press() {
    const el = this.el;
    if (el.matches('.seg')) this.choose(el, 1, true);
    else if (el.matches('select')) {
      if (this.picked === undefined || el.value === this.picked) return;
      this.picked = undefined;
      el.closest('.setting').classList.remove('pick');
      el.dispatchEvent(new Event('change', { bubbles: true }));
    } else if (el.disabled) this.menus.game.audio?.play('uiError');
    else if (!el.matches('input')) el.click();
  }

  // the menu's own way back where it has one, else what its close button does
  back() {
    const own = this.menus.box.querySelector(this.menus.open === 'reset' ? '#m-no' : '#m-back, #d-close');
    if (own) own.click();
    else this.menus.dismiss();
  }
}
