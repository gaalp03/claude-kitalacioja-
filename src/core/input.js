import { listen, later } from './session.js';
// Unified input: keyboard (physical key codes, so WASD stays WASD on AZERTY), mouse,
// gamepad and on-screen touch controls all feed the same axes and buttons.
//
// Axes:    move (WASD / left stick)  tool (arrows or I J K L, up / down also Z X / right stick)  aux (Q/E / bumpers)
// Buttons: action (Space)  interact (F)  mode (Tab)  camera (C)  horn (H)  run (Shift)
//          pause (P / Esc)  map (M)  help (F1 / ?)  tap (click / tap on the open screen)
//          autodig (T / left stick click: Auto or Manual digging)
//          radio (U: next station)  radioDown / radioUp (, and .: volume)
//          valley (N)  view (the gamepad's Back button goes down; a tap is then map, a long press reset)
// Gamepad: Y held chooses a machine, B held is the radio: D-pad left / right for the station (radioPrev, radio), up / down for the volume
// While a menu is open only pause gets through, and from a gamepad confirm (A), back (B) and the
// bumpers (partPrev, partNext); the menus read its D-pad and left stick from `pad` (src/ui/pad-nav.js).

export const KEY_AXES = {
  KeyW: ['move', 'y', 1], KeyS: ['move', 'y', -1], KeyA: ['move', 'x', -1], KeyD: ['move', 'x', 1],
  ArrowUp: ['tool', 'y', 1], ArrowDown: ['tool', 'y', -1], ArrowLeft: ['tool', 'x', -1], ArrowRight: ['tool', 'x', 1],
  KeyI: ['tool', 'y', 1], KeyK: ['tool', 'y', -1], KeyJ: ['tool', 'x', -1], KeyL: ['tool', 'x', 1],
  // for keyboards without comfortable arrow keys. Z and Y swap places on German keyboards: both go up, so
  // the key called Z does it even where the browser cannot tell its label
  KeyZ: ['tool', 'y', 1], KeyY: ['tool', 'y', 1], KeyX: ['tool', 'y', -1],
  KeyQ: ['aux', 'x', -1], KeyE: ['aux', 'x', 1],
};
export const KEY_BUTTONS = {
  Space: 'action', KeyF: 'interact', Enter: 'interact', Tab: 'mode', KeyG: 'mode', KeyC: 'camera', KeyV: 'camera',
  KeyH: 'horn', ShiftLeft: 'run', ShiftRight: 'run', KeyP: 'pause', Escape: 'pause', KeyM: 'map',
  F1: 'help', Slash: 'help', KeyR: 'reset', KeyB: 'beacon', Digit1: 'v1', Digit2: 'v2', Digit3: 'v3', Digit4: 'v4',
  KeyU: 'radio', Comma: 'radioDown', Period: 'radioUp',
  Digit5: 'v5', KeyO: 'shop', KeyN: 'valley', KeyT: 'autodig', Digit0: 'shop', // the letter O reads like a zero next to the machines' 1 - 4
};
const MENU_PAD = { 0: 'confirm', 1: 'back', 4: 'partPrev', 5: 'partNext', 8: 'map', 9: 'pause' };
const MENU_HELD = [0, 1, 9, 12, 13, 14, 15]; // still down when a menu closes, these do nothing until let go
const BACK_HOLD = 600; // ms
const RADIO_PAD = { 12: 'radioUp', 13: 'radioDown', 14: 'radioPrev', 15: 'radio' };
const RADIO_REPEAT = new Set(['radioUp', 'radioDown']);
// a press on the open screen that is shorter and moves less than this is a tap, not a camera drag
const TAP_MS = 350, TAP_PX = 8;
export const PREVENT = new Set(['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'F1', 'Slash']);

export class Input {
  constructor(dom) {
    this.dom = dom;
    this.hasPlayed = false;
    this.keys = new Set();
    this.axes = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 } };
    this.touchAxes = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 } };
    this.touchButtons = new Set();
    this.touchPressed = new Set();
    this.held = new Set();
    this.pressedSet = new Set();
    this.mouse = { dx: 0, dy: 0, wheel: 0, dragging: false, lastMove: 0 };
    this.homeDevice = this.lastDevice = 'keyboard';
    this.backSince = null; // when the gamepad's Back button went down, until it was a tap or a long press
    this.bSince = null; // when B went down, until it was a tap (camera) or held for the radio
    this.radioHeld = false;
    this.enabled = true;
    this.resetHandlers = [];
    this.layoutMap = null;
    this.learnedLabels = new Map();
    this.labelVersion = 0;
    this.cancelFleet();
    this.gamepadPrev = {};
    this.padMuted = new Set();
    this.padPressed = false; // a gamepad button went down in this frame while the game is held
    this.pad = { connected: false, buttons: [], axes: [0, 0, 0, 0] }; // raw state, for on-screen glyphs
    this._bind();
    if (navigator.keyboard && navigator.keyboard.getLayoutMap) {
      Promise.resolve().then(() => navigator.keyboard.getLayoutMap()).then((map) => {
        this.layoutMap = map;
        this.labelsChanged();
      }).catch(() => {});
    }
  }

  get lastDevice() { return this._lastDevice; }
  set lastDevice(device) {
    if (device !== this._lastDevice) this.onDeviceChange?.();
    this._lastDevice = device;
  }

  // What the player has in hand before anything was pressed: a phone starts with its touch controls.
  startWith(device) {
    this.homeDevice = this.lastDevice = device;
  }

  setPaused(paused) {
    if (this.enabled === !paused) return;
    this.enabled = !paused;
    this.reset();
    if (!paused) for (const i of MENU_HELD) if (this.pad.buttons[i]) this.padMuted.add(i);
  }

  // Whatever is held on the gamepad does nothing until it is let go.
  holdOff() {
    this.pad.buttons.forEach((down, i) => { if (down) this.padMuted.add(i); });
  }

  cancelFleet() {
    this.ySince = null;
    this.fleetIndex = null;
    this.fleetDir = 0;
  }

  reset() {
    this.cancelFleet();
    this.backSince = this.bSince = null;
    this.radioHeld = false;
    for (const reset of this.resetHandlers) reset();
    this.keys.clear();
    this.touchButtons.clear();
    this.held.clear();
    this.pressedSet.clear();
    this.touchPressed.clear();
    for (const axes of [this.axes, this.touchAxes]) {
      for (const k in axes) axes[k].x = axes[k].y = 0;
    }
    this.takeMouse();
  }

  _bind() {
    // a clicked button keeps keyboard focus, and Space / Enter would click it again later
    listen(document, 'click', (e) => {
      const b = e.target && e.target.closest && e.target.closest('button');
      if (b) later(() => b.blur(), 0);
    }, true);
    // in a menu, any use of the mouse, a finger or a key hides the gamepad's focus ring
    const offPad = (e) => {
      if (this.enabled || this.lastDevice !== 'gamepad') return;
      if (e.type === 'pointermove' && !e.movementX && !e.movementY) return; // the page moved, not the mouse
      this.lastDevice = e.pointerType === 'touch' ? 'touch' : 'keyboard';
    };
    for (const type of ['pointerdown', 'pointermove', 'keydown']) listen(window, type, offPad, true);
    listen(window, 'keydown', (e) => {
      this.learnLabel(e);
      if (!this.enabled && KEY_BUTTONS[e.code] !== 'pause' && KEY_BUTTONS[e.code] !== 'map') return;
      if (PREVENT.has(e.code)) e.preventDefault();
      if (e.repeat) {
        if (this.enabled && this.keys.has(e.code) && RADIO_REPEAT.has(KEY_BUTTONS[e.code])) this.pressedSet.add(KEY_BUTTONS[e.code]);
        return;
      }
      if ((e.code === 'Space' || e.code === 'Enter') && document.activeElement && document.activeElement.tagName === 'BUTTON') document.activeElement.blur();
      if (e.code !== 'Escape' && e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      if (KEY_AXES[e.code] || KEY_BUTTONS[e.code]) this.lastDevice = 'keyboard'; // not a phone's volume or back key
      if (!this.keys.has(e.code)) {
        const b = KEY_BUTTONS[e.code];
        if (b) this.pressedSet.add(b);
      }
      if (KEY_AXES[e.code] || KEY_BUTTONS[e.code]) this.hasPlayed = true;
      this.keys.add(e.code);
    }, true);
    listen(window, 'keyup', (e) => {
      this.keys.delete(e.code);
    });
    listen(window, 'blur', () => this.reset());
    listen(document, 'visibilitychange', () => this.reset());
    // Mouse drag on the canvas orbits the camera.
    const dom = this.dom;
    let lx = 0, ly = 0, dragId = null, t0 = 0, moved = 0;
    const stopDrag = () => {
      const id = dragId;
      dragId = null;
      this.mouse.dragging = false;
      if (id !== null && dom.hasPointerCapture(id)) dom.releasePointerCapture(id);
    };
    this.resetHandlers.push(stopDrag);
    listen(dom, 'pointerdown', (e) => {
      if (!this.enabled || e.pointerType === 'touch' || dragId !== null) return;
      try { dom.setPointerCapture(e.pointerId); } catch { return; }
      dragId = e.pointerId;
      lx = e.clientX;
      ly = e.clientY;
      t0 = performance.now();
      moved = e.button ? Infinity : 0; // only the main button taps
      this.hasPlayed = true;
      this.mouse.dragging = true;
      this.lastDevice = 'keyboard';
    });
    listen(dom, 'pointermove', (e) => {
      if (e.pointerId !== dragId) return;
      this.mouse.dx += e.clientX - lx;
      this.mouse.dy += e.clientY - ly;
      moved += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly);
      lx = e.clientX;
      ly = e.clientY;
      this.mouse.lastMove = performance.now();
    });
    const up = (e) => {
      if (e.pointerId !== dragId) return;
      if (e.type === 'pointerup') this.tap(moved, performance.now() - t0);
      stopDrag();
    };
    listen(dom, 'pointerup', up);
    listen(dom, 'pointercancel', up);
    listen(dom, 'lostpointercapture', up);
    listen(window, 'wheel', (e) => {
      // menus scroll normally (and the camera stays put behind them)
      if (e.target && e.target.closest && e.target.closest('.modal, .modal-wrap')) return;
      e.preventDefault();
      this.hasPlayed = true;
      this.mouse.wheel += Math.sign(e.deltaY) * Math.min(3, Math.abs(e.deltaY) / 60 + 0.5);
      this.mouse.lastWheel = performance.now();
    }, { passive: false });
    listen(dom, 'contextmenu', (e) => e.preventDefault());
  }

  // A press on the open screen ended: count it as a tap when it was short and stayed put.
  tap(movedPx, ms, slop = TAP_PX) {
    if (this.enabled && movedPx <= slop && ms <= TAP_MS) this.pressedSet.add('tap');
  }

  // A key drawn on the screen was clicked: one press of the button behind it (KEY_BUTTONS), as from the keyboard.
  click(name) {
    if (!this.enabled) return;
    this.hasPlayed = true;
    this.lastDevice = 'keyboard';
    this.pressedSet.add(name);
  }

  // Touch UI calls these.
  setTouchAxis(name, x, y) {
    if (x || y) this.hasPlayed = true;
    this.touchAxes[name].x = x;
    this.touchAxes[name].y = y;
    this.lastDevice = 'touch';
  }
  touchPress(name) {
    this.hasPlayed = true;
    this.touchPressed.add(name);
    this.touchButtons.add(name);
    this.lastDevice = 'touch';
  }
  touchRelease(name, cancelled) {
    if (cancelled) this.touchPressed.delete(name);
    this.touchButtons.delete(name);
  }
  // Camera drag from touch (one finger on empty screen area).
  touchLook(dx, dy) {
    this.hasPlayed = true;
    this.mouse.dx += dx;
    this.mouse.dy += dy;
    this.mouse.lastMove = performance.now();
  }
  touchZoom(d) {
    this.hasPlayed = true;
    this.mouse.wheel += d;
  }

  update(current = 0) {
    const ax = this.axes;
    for (const k in ax) { ax[k].x = 0; ax[k].y = 0; }
    this.held.clear();
    if (!this.enabled) {
      this._pollGamepad();
      return;
    }
    for (const code of this.keys) {
      const a = KEY_AXES[code];
      if (a) ax[a[0]][a[1]] += a[2];
      const b = KEY_BUTTONS[code];
      if (b) this.held.add(b);
    }
    for (const k in ax) {
      ax[k].x = Math.max(-1, Math.min(1, ax[k].x + this.touchAxes[k].x));
      ax[k].y = Math.max(-1, Math.min(1, ax[k].y + this.touchAxes[k].y));
    }
    for (const b of this.touchButtons) this.held.add(b);
    this._pollGamepad(current);
  }

  _pollGamepad(current) {
    let pads;
    try { pads = this.padBlocked ? [] : navigator.getGamepads?.() || []; }
    catch { this.padBlocked = true; pads = []; } // Embedding policy may block gamepad access.
    let gp = null;
    for (const p of pads) if (p && p.connected) { gp = p; break; }
    // Retain the pad driving these controls. Feedback must never go to another connected pad.
    const changed = this.pad.connected !== !!gp || this.gamepad?.index !== gp?.index;
    this.gamepad = gp;
    this.pad.connected = !!gp;
    if (changed) this.onPadChange?.();
    if (!gp) {
      this.cancelFleet();
      this.bSince = null;
      this.radioHeld = false;
      if (this.pad.buttons.length) {
        this.pad.buttons.length = 0;
        this.pad.axes.fill(0);
        this.gamepadPrev = {};
        this.padMuted.clear();
      }
      if (this.lastDevice === 'gamepad') this.lastDevice = this.homeDevice;
      return;
    }
    for (let i = 0; i < 16; i++) this.pad.buttons[i] = !!(gp.buttons[i] && gp.buttons[i].pressed);
    for (let i = 0; i < 4; i++) this.pad.axes[i] = Math.abs(gp.axes[i] || 0) < 0.15 ? 0 : gp.axes[i];
    for (const i of this.padMuted) if (!this.pad.buttons[i]) this.padMuted.delete(i);
    // Keep edge history current in menus so holding Start cannot immediately reopen them.
    if (!this.enabled) {
      for (const i in MENU_PAD) if (this.pad.buttons[i] && !this.gamepadPrev[i]) this.pressedSet.add(MENU_PAD[i]);
      let used = Math.abs(this.pad.axes[0]) > 0.5 || Math.abs(this.pad.axes[1]) > 0.5;
      for (let i = 0; i < 16; i++) {
        if (this.pad.buttons[i] && !this.gamepadPrev[i]) used = this.padPressed = true;
        this.gamepadPrev[i] = this.pad.buttons[i];
      }
      if (used) this.lastDevice = 'gamepad';
      return;
    }
    const dz = (v) => (Math.abs(v) < 0.15 ? 0 : (v - Math.sign(v) * 0.15) / 0.85);
    const lx = dz(gp.axes[0] || 0), ly = dz(gp.axes[1] || 0), rx = dz(gp.axes[2] || 0), ry = dz(gp.axes[3] || 0);
    const ax = this.axes;
    if (lx || ly || rx || ry || this.pad.buttons.some((down, i) => down && !this.padMuted.has(i))) {
      this.hasPlayed = true;
      this.lastDevice = 'gamepad';
    }
    const buttons = this.pad.buttons;
    if (buttons[3] && !this.gamepadPrev[3]) { this.ySince = performance.now(); this.bSince = null; this.radioHeld = false; }
    if (this.ySince !== null) {
      if (this.fleetIndex === null && performance.now() - this.ySince >= 350) {
        this.fleetIndex = Math.max(0, current);
      }
      if (this.fleetIndex !== null) {
        const dir = buttons[14] ? -1 : buttons[15] ? 1 : Math.abs(lx) > .5 ? Math.sign(lx) : 0;
        if (dir && dir !== this.fleetDir) this.fleetIndex = (this.fleetIndex + dir + 4) % 4;
        this.fleetDir = dir;
        if (buttons[9] && !this.gamepadPrev[9]) this.pressedSet.add('pause');
        if (buttons[1] || !buttons[3]) {
          if (!buttons[1]) this.pressedSet.add('v' + (this.fleetIndex + 1));
          this.cancelFleet();
        }
        for (const k in ax) ax[k].x = ax[k].y = 0;
        for (let i = 0; i < 16; i++) this.gamepadPrev[i] = buttons[i];
        return;
      }
      if (!buttons[3]) {
        this.pressedSet.add('interact');
        this.cancelFleet();
      }
    }
    ax.move.x = clamp1(ax.move.x + lx);
    ax.move.y = clamp1(ax.move.y - ly);
    ax.tool.x = clamp1(ax.tool.x + rx);
    ax.tool.y = clamp1(ax.tool.y - ry);
    const btn = (i) => this.pad.buttons[i] && !this.padMuted.has(i);
    const map = { 0: 'action', 2: 'mode', 9: 'pause', 10: 'run', 11: 'horn' };
    for (const i in map) {
      const p = btn(+i);
      if (p) {
        this.held.add(map[i]);
        if (!this.gamepadPrev[i]) { this.pressedSet.add(map[i]); this.lastDevice = 'gamepad'; }
      }
      if (+i === 10 && p && !this.gamepadPrev[i]) this.pressedSet.add('autodig'); // nobody runs in a machine
    }
    if (btn(8)) {
      if (!this.gamepadPrev[8]) {
        this.pressedSet.add('view');
        this.backSince = performance.now();
      } else if (this.backSince !== null && performance.now() - this.backSince >= BACK_HOLD) {
        this.pressedSet.add('reset');
        this.backSince = null;
      }
    } else if (this.backSince !== null) {
      this.pressedSet.add('map');
      this.backSince = null;
    }
    const now = performance.now();
    if (btn(1)) {
      if (!this.gamepadPrev[1]) this.bSince = now;
      if (this.bSince !== null) {
        for (const i in RADIO_PAD) {
          if (!btn(+i)) continue;
          const again = this.gamepadPrev[i] && RADIO_REPEAT.has(RADIO_PAD[i]) && now >= this.radioNext;
          if (this.gamepadPrev[i] && !again) continue;
          this.pressedSet.add(RADIO_PAD[i]);
          this.radioNext = now + (again ? 110 : 420);
          this.radioHeld = true;
        }
        if (now - this.bSince >= 350) this.radioHeld = true;
      }
    } else {
      if (this.bSince !== null && !this.radioHeld) this.pressedSet.add('camera');
      this.bSince = null;
      this.radioHeld = false;
    }
    for (let i = 0; i < 16; i++) this.gamepadPrev[i] = this.pad.buttons[i];
    // Bumpers = aux axis, triggers scale throttle on the move axis when sticks are idle.
    if (btn(4)) ax.aux.x -= 1;
    if (btn(5)) ax.aux.x += 1;
    ax.aux.x = clamp1(ax.aux.x);
    const rt = gp.buttons[7] && !this.padMuted.has(7) ? gp.buttons[7].value : 0;
    const lt = gp.buttons[6] && !this.padMuted.has(6) ? gp.buttons[6].value : 0;
    if (rt > 0.05 || lt > 0.05) {
      this.lastDevice = 'gamepad';
      ax.move.y = clamp1(ax.move.y + rt - lt);
    }
    if (this.bSince !== null) return; // the D-pad belongs to the radio
    // D-pad mirrors the tool axis.
    if (btn(12)) ax.tool.y = 1;
    if (btn(13)) ax.tool.y = -1;
    if (btn(14)) ax.tool.x = -1;
    if (btn(15)) ax.tool.x = 1;
  }

  axis(name) {
    return this.axes[name];
  }
  down(name) {
    return this.held.has(name);
  }
  pressed(name) {
    return this.pressedSet.has(name) || this.touchPressed.has(name);
  }
  // the touch button is held, or was tapped since the last frame
  fingerOn(name) {
    return this.touchButtons.has(name) || this.touchPressed.has(name);
  }
  consume(name) {
    const had = this.pressed(name);
    this.touchPressed.delete(name);
    this.pressedSet.delete(name);
    return had;
  }
  takeMouse() {
    const m = { dx: this.mouse.dx, dy: this.mouse.dy, wheel: this.mouse.wheel };
    this.mouse.dx = 0;
    this.mouse.dy = 0;
    this.mouse.wheel = 0;
    return m;
  }
  endFrame() {
    this.padPressed = false;
    this.pressedSet.clear();
    this.touchPressed.clear();
  }

  // Human readable label for a physical key code, respecting the keyboard layout when known.
  labelsChanged() {
    this.labelVersion++;
    this.onLabelsChanged?.();
  }

  learnLabel(e) {
    if (this.layoutMap || e.isTrusted === false || e.repeat || e.isComposing ||
        e.shiftKey || e.ctrlKey || e.altKey || e.metaKey || e.getModifierState?.('AltGraph') ||
        !/^Key[A-Z]$/.test(e.code) || !/^\p{L}$/u.test(e.key)) return;
    const label = e.key.toUpperCase();
    if (label === this.keyLabel(e.code)) return;
    this.learnedLabels.set(e.code, label);
    this.labelsChanged();
  }

  keyLabel(code) {
    const special = { Space: 'Space', Tab: 'Tab', ShiftLeft: 'Shift', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Escape: 'Esc', Enter: 'Enter' };
    const signs = { Comma: ',', Period: '.' };
    if (special[code]) return special[code];
    if (this.layoutMap && this.layoutMap.get(code)) return this.layoutMap.get(code).toUpperCase();
    if (code.startsWith('Key')) return (!this.layoutMap && this.learnedLabels?.get(code)) || code.slice(3);
    if (code.startsWith('Digit')) return code.slice(5);
    if (signs[code]) return signs[code];
    return code;
  }
}

// Whose controls to name in a text: 'keyboard', 'gamepad' or 'touch'. A tablet gets the keys once one was
// used, and a computer with a touch screen never gets buttons it does not show.
export function deviceInUse({ input, touch }) {
  const last = input?.lastDevice;
  if (last === 'gamepad') return last;
  return touch && last !== 'keyboard' ? 'touch' : 'keyboard';
}

function clamp1(v) {
  return v < -1 ? -1 : v > 1 ? 1 : v;
}
