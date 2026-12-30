// Shared interface glyphs: SVG icons, keycaps and gamepad buttons that light up while they are
// held, and a tiny updater that keeps every glyph on screen in sync with the real input.

const S = (d, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${d}</svg>`;
const ST = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
// drawings that are also parts of the scoop pictures below
const ARM = '<path d="M5 9l6-5 5 3-2 2.5-3.5-2L8 11z" fill="currentColor"/><path d="M14 9.5l4 7.5-6 .5z" fill="currentColor"/>';
const TRUCK = '<path d="M2 7h12v9H2zM14 10h4l3 3.5V16h-7z" fill="currentColor"/><circle cx="6" cy="17.5" r="2" fill="currentColor"/><circle cx="17" cy="17.5" r="2" fill="currentColor"/>';

export const ICON = {
  up: S('<path d="M12 6l6.5 9h-13z" fill="currentColor"/>'),
  down: S('<path d="M12 18l6.5-9h-13z" fill="currentColor"/>'),
  left: S('<path d="M6 12l9-6.5v13z" fill="currentColor"/>'),
  right: S('<path d="M18 12l-9-6.5v13z" fill="currentColor"/>'),
  mouse: S(`<rect x="5" y="2.5" width="14" height="19" rx="7" ${ST}/><path d="M12 2.5v7" ${ST}/><path class="m-l" d="M6.2 9.2V9a5.8 5.8 0 0 1 4.9-5.7v5.9z" fill="currentColor"/>`),
  wheel: S(`<rect x="5" y="2.5" width="14" height="19" rx="7" ${ST}/><rect class="m-w" x="10.6" y="5.5" width="2.8" height="5" rx="1.4" fill="currentColor"/>`),
  enter: S(`<path d="M10 4h8a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-8" ${ST}/><path d="M3 12h10M9.5 8.5L13 12l-3.5 3.5" ${ST}/>`),
  exit: S(`<path d="M14 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h8" ${ST}/><path d="M10 12h11M17.5 8.5L21 12l-3.5 3.5" ${ST}/>`),
  camera: S(`<path d="M4 7.5h3l1.8-2.5h6.4L17 7.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1z" ${ST}/><circle cx="12" cy="13" r="3.4" ${ST}/>`),
  hook: S(`<path d="M12 2.5V10" ${ST}/><path d="M12 10a4.6 4.6 0 1 1-4.6 4.6" ${ST}/><path d="M7.4 14.6l-1.9-1.4" ${ST}/><rect x="9" y="2" width="6" height="3" rx="1" fill="currentColor"/>`),
  brake: S(`<circle cx="12" cy="12" r="6.5" ${ST}/><path d="M5 6.5a9 9 0 0 0 0 11M19 6.5a9 9 0 0 1 0 11" ${ST}/><path d="M12 8.6v4.2" ${ST}/><circle cx="12" cy="15.6" r="1.2" fill="currentColor"/>`),
  jump: S(`<path d="M6 14l6-6 6 6M6 20l6-6 6 6" ${ST}/>`),
  dig: S(`<path d="M3 20h18" ${ST}/>${ARM}`),
  drive: S(`<circle cx="12" cy="12" r="8.5" ${ST}/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M3.8 10.5c3 .9 5.6.9 8.2.9s5.2 0 8.2-.9M12 14.2v6" ${ST}/>`),
  setup: S(`<path d="M7 10h10v5H7z" fill="currentColor"/><path d="M7 13L3 18M17 13l4 5M2 19h4M18 19h4" ${ST}/><path d="M12 10V4l7 2" ${ST}/>`),
  stow: S(`<path d="M4 16h16M6 16l2-5h8l2 5" ${ST}/><path d="M12 11V5M9 8l3-3 3 3" ${ST}/>`),
  rotL: S(`<path d="M19 12a7 7 0 1 1-2.05-4.95" ${ST}/><path d="M19.5 3.5v4.5H15" ${ST}/>`, '0 0 24 24').replace('<svg', '<svg style="transform:scaleX(-1)"'),
  rotR: S(`<path d="M19 12a7 7 0 1 1-2.05-4.95" ${ST}/><path d="M19.5 3.5v4.5H15" ${ST}/>`),
  horn: S(`<path d="M4 10v4h3l6 4V6L7 10z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" ${ST}/>`),
  pour: S(`<path d="M5 5h9l-3 5H8z" fill="currentColor"/><path d="M11 10c1 3 4 4.5 4 7.5a3 3 0 0 1-6 0c0-2 1.5-3.5 2-7.5z" fill="currentColor" opacity=".75"/>`),
  tip: S(`<path d="M3 17h18" ${ST}/><path d="M5 15l11-7 2.5 4-11 5z" fill="currentColor"/><circle cx="7" cy="18.5" r="1.6" fill="currentColor"/><circle cx="17" cy="18.5" r="1.6" fill="currentColor"/>`),
  sound: S(`<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" ${ST}/>`),
  mute: S(`<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" ${ST}/>`),
  wrench: S(`<path d="M14.5 4.5a4.5 4.5 0 0 0-4.2 6.1L4 16.9 7.1 20l6.3-6.3a4.5 4.5 0 0 0 6.1-4.2l-2.8 2.1-2.6-.6-.6-2.6z" ${ST}/>`),
  help: S(`<circle cx="12" cy="12" r="9" ${ST}/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.8-2.4 2.1-2.4 3.7" ${ST}/><circle cx="12" cy="17" r="1.2" fill="currentColor"/>`),
  pause: S('<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/>'),
  check: S(`<path d="M5 12.5l4.5 4.5L19 7.5" ${ST} stroke-width="3"/>`),
  close: S(`<path d="M6 6l12 12M18 6L6 18" ${ST}/>`),
  run: S(`<circle cx="14.5" cy="4.5" r="2" fill="currentColor"/><path d="M8 21l3-6 3 2.5V21M10.5 10.5l2.5-2 3 3 3 .5M5 12l4-3.5 2.5 2" ${ST}/>`),
  look: S(`<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" ${ST}/><circle cx="12" cy="12" r="3" fill="currentColor"/>`),
  truck: S(TRUCK),
  radio: S(`<path d="M6.5 8L17 3.5" ${ST}/><rect x="3" y="8" width="18" height="12" rx="2.5" ${ST}/><circle cx="8.5" cy="14" r="2.6" fill="currentColor"/><path d="M14 12h4M14 16h4" ${ST}/>`),
  power: S(`<path d="M12 3.5v8M7 6.8a7 7 0 1 0 10 0" ${ST}/>`),
  map: S(`<path d="M3 6l6-2.5 6 2.5 6-2.5V18l-6 2.5L9 18l-6 2.5z" ${ST}/><path d="M9 3.5V18M15 6v14.5" ${ST}/>`),
  target: S(`<circle cx="12" cy="12" r="8" ${ST}/><circle cx="12" cy="12" r="3" fill="currentColor"/>`),
  flawless: S(`<path d="M12 2.5l2.1 6.4 6.4 2.1-6.4 2.1L12 19.5l-2.1-6.4-6.4-2.1 6.4-2.1z" fill="currentColor"/><path d="M19 17v4M17 19h4" ${ST} stroke-width="1.8"/>`),
  client: S(`<path d="M12 3l7 2.8v5.4c0 4.6-3 8-7 9.8-4-1.8-7-5.2-7-9.8V5.8z" ${ST}/><path d="M8.8 12l2.4 2.4 4-4.6" ${ST} stroke-width="2.4"/>`),
  onTime: S(`<circle cx="12" cy="13" r="8" ${ST}/><path d="M12 8.5V13l3 2M9.5 2.5h5" ${ST}/>`),
  star: S('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor"/>'),
  umbrella: S(`<path d="M3 12.5a9 9 0 0 1 18 0z" ${ST}/><path d="M12 3.5V2M12 12.5v6.2a2.2 2.2 0 0 0 4.4 0" ${ST}/>`),
  calendar: S(`<rect x="3.5" y="5" width="17" height="15.5" rx="2" ${ST}/><path d="M3.5 10h17M8 3v4M16 3v4" ${ST}/><path d="M8.2 14.6l2.2 2.2 4.4-4.4" ${ST}/>`),
  house: S('<path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="currentColor"/>'),
  office: S('<path d="M3 21V9.5h9V21H9v-4H6.5v4zM13.5 21V6.2L17.2 2 21 6.2V21zM5 11.5v2h2v-2zM8.3 11.5v2h2v-2z" fill="currentColor" fill-rule="evenodd"/><circle cx="17.2" cy="9.4" r="2.1" fill="#fff3cf"/>'),
  gift: S(`<rect x="3.5" y="9" width="17" height="11.5" rx="1.5" ${ST}/><path d="M2.5 9h19M12 9v11.5M12 9c-1.5-4-6-4.5-6-1.5S10.5 9 12 9zm0 0c1.5-4 6-4.5 6-1.5S13.5 9 12 9z" ${ST}/>`),
  coin: S('<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M12 6.5v11M14.8 8.8c-.6-.9-1.6-1.3-2.8-1.3-1.6 0-2.8.8-2.8 2.1 0 3 5.7 1.6 5.7 4.6 0 1.3-1.2 2.2-2.9 2.2-1.3 0-2.4-.5-3-1.5" fill="none" stroke="#5a3e00" stroke-width="1.8" stroke-linecap="round"/>'),
  school: S(`<path d="M2 9l10-5 10 5-10 5z" fill="currentColor"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M21 9v6" ${ST}/>`),
  // the finds, see src/game/finds.js
  bone: S('<path d="M8 13.5l5.5-5.5a2.6 2.6 0 1 1 4.4-2 2.6 2.6 0 1 1-1.9 4.5L10.5 16a2.6 2.6 0 1 1-4.4 2 2.6 2.6 0 1 1 1.9-4.5z" fill="currentColor"/>'),
  horseshoe: S(`<path d="M7.5 20C4.5 16.5 4 13 4.5 10a7.6 7.6 0 0 1 15 0c.5 3 0 6.5-3 10" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>`),
  fossil: S(`<path d="M12.5 12.5a1.5 1.5 0 1 0-1.5-2 3.6 3.6 0 1 0 5.5 3.5A6 6 0 1 0 7 17.5a8.5 8.5 0 0 0 13.5-3" ${ST}/>`),
  key: S(`<circle cx="7.5" cy="8" r="4" ${ST}/><path d="M10.5 11l9 9M16 16.5l2.5-2.5M18.5 19l2.2-2.2" ${ST}/>`),
  chest: S(`<path d="M3.5 11V9.5A4.5 4.5 0 0 1 8 5h8a4.5 4.5 0 0 1 4.5 4.5V11zM3.5 12.8h6.2v2.4h4.6v-2.4h6.2V19h-17z" fill="currentColor"/>`),
  boot: S('<path d="M7 3h7v9.5l5 2a3 3 0 0 1 2 3H7zM7 19h14v2H7z" fill="currentColor"/>'),
  vase: S('<path d="M8.5 3h7l-1.5 3.5c3 1.5 4.5 4 4.5 6.5 0 3.5-2 6-3.5 8H9c-1.5-2-3.5-4.5-3.5-8 0-2.5 1.5-5 4.5-6.5z" fill="currentColor"/>'),
  anchor: S(`<circle cx="12" cy="4.8" r="2.2" ${ST}/><path d="M12 7v13.5M8 10.5h8M4 13.5c.5 4.5 4 7 8 7s7.5-2.5 8-7" ${ST}/>`),
  bell: S('<path d="M12 3a5.5 5.5 0 0 1 5.5 5.5c0 5 1.5 6.5 2.5 8.5H4c1-2 2.5-3.5 2.5-8.5A5.5 5.5 0 0 1 12 3zM9.5 18.5h5a2.5 2.5 0 0 1-5 0z" fill="currentColor"/>'),
  crystal: S('<path d="M12 2l3.5 5v14h-7V7zM7 10.5V21H3.5v-7.5zM17 10.5V21h3.5v-7.5z" fill="currentColor"/>'),
  // the ranks' equipment by its id, see src/vehicles/rank-gear.js, and the helmet of those without any
  helmet: S(`<path d="M5 15a7 7 0 0 1 14 0z" fill="currentColor"/><path d="M2.8 18h18.4" ${ST}/><path d="M12 9V6.4" fill="none" stroke="currentColor" stroke-width="4"/>`),
  stripes: S(`<rect x="2.8" y="5" width="18.4" height="14" rx="2.2" ${ST}/><path d="M3 12h18" fill="none" stroke="currentColor" stroke-width="4.4"/>`),
  lightbar: S(`<path d="M3.5 19.5h17" ${ST}/><path d="M5 17v-3.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V17z" fill="currentColor"/><path d="M12 8V4.5M6.5 8.3L4.3 5.6M17.5 8.3l2.2-2.7" ${ST}/>`),
  guards: S('<path d="M3 15a9 9 0 0 1 18 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="12" cy="15.6" r="4.8" fill="currentColor"/>'),
  chrome: S(`<path d="M5.5 20V9.5l6-3V20z" fill="currentColor"/><path d="M3.5 20.5h10" ${ST}/><path d="M18 3l1.2 3.3 3.3 1.2-3.3 1.2L18 12l-1.2-3.3-3.3-1.2 3.3-1.2z" fill="currentColor"/>`),
  sign: S(`<rect x="2.8" y="3.5" width="18.4" height="12" rx="1.6" ${ST}/><path d="M7 16v5M17 16v5" ${ST}/><path d="M12 5.8l4.4 3.4v3.9H7.6V9.2z" fill="currentColor"/>`),
  gold: S(`<path d="M3 8.5V3h5.5M15.5 3H21v5.5M21 15.5V21h-5.5M8.5 21H3v-5.5" ${ST}/><path d="M6.5 9.2l2.9 2.3L12 7.7l2.6 3.8 2.9-2.3-1.1 7H7.6z" fill="currentColor"/>`),
  crown: S('<path d="M3 7l4.8 4L12 4.5 16.2 11 21 7l-1.8 10H4.8zM4.8 18.5h14.4v2H4.8z" fill="currentColor"/>'),
};

// One phase of an automatic scoop: 'cut', 'lift', 'swing' or 'dump'. The arm of the dig icon works between
// the pit and the truck of the truck icon. Three layers, so only the arm and the soil move (see .tg-scoop).
const layer = (cls, d) => `<i class="${cls}">${S(d, '0 0 48 32')}</i>`;
export function scoopArt(phase) {
  const soil = phase === 'cut' || phase === 'dump' ? '' : '<circle class="ts-load" cx="14.8" cy="14.4" r="2.4"/>';
  return `<span class="tg-scoop ${phase}">${
    layer('ts-site', `<path d="M1.2 29H6l2.6 2.8h10.8L22 29h24.8" ${ST}/><g transform="translate(25.5 8.5)">${TRUCK}</g>`)}${
    layer('ts-dirt', '<circle cx="30.8" cy="17" r="1.6"/><circle cx="34" cy="18.6" r="2"/><circle cx="36.8" cy="16.6" r="1.5"/>')}${
    layer('ts-arm', `<g transform="translate(-3.4 -4) scale(1.3)">${ARM}${soil}</g>`)}</span>`;
}

const ARROWS = { ArrowUp: ICON.up, ArrowDown: ICON.down, ArrowLeft: ICON.left, ArrowRight: ICON.right };
// the arrow keys share their job with I J K L, up and down with Z X as well
const ALSO = { ArrowUp: ['KeyI', 'KeyZ', 'KeyY'], ArrowDown: ['KeyK', 'KeyX'], KeyZ: ['KeyY'], ArrowLeft: ['KeyJ'], ArrowRight: ['KeyL'], ShiftLeft: ['ShiftRight'], KeyF: ['Enter'], Tab: ['KeyG'], KeyC: ['KeyV'] };

export function keycap(input, code, opts = {}) {
  const label = opts.label || (ARROWS[code] ? '' : input.keyLabel(code));
  const codes = [code, ...(ALSO[code] || [])];
  const inner = ARROWS[code] || label;
  const wide = !ARROWS[code] && label.length > 1 ? (label.length > 3 ? ' xwide' : ' wide') : '';
  return `<span class="kc${wide}${opts.cls ? ' ' + opts.cls : ''}" data-codes="${codes.join(' ')}">${inner}</span>`;
}

export function wasd(input) {
  return `<span class="kcl"><span class="kr">${keycap(input, 'KeyW')}</span><span class="kr">${keycap(input, 'KeyA')}${keycap(input, 'KeyS')}${keycap(input, 'KeyD')}</span></span>`;
}
export function arrows(input) {
  return `<span class="kcl"><span class="kr">${keycap(input, 'ArrowUp')}</span><span class="kr">${keycap(input, 'ArrowLeft')}${keycap(input, 'ArrowDown')}${keycap(input, 'ArrowRight')}</span></span>`;
}
// the same job on two sets of keys, one above the other: arrows and the letters for small keyboards
export function either(input, arrowCodes, letterCodes) {
  return `<span class="kcl"><span class="kr">${keys(input, ...arrowCodes)}</span><span class="kr">${keys(input, ...letterCodes)}</span></span>`;
}
export function keys(input, ...codes) {
  return codes.map((c) => keycap(input, c)).join('');
}

// standard gamepad layout (Xbox naming)
const PAD = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, Back: 8, Start: 9, L3: 10, R3: 11 };
export function pad(name) {
  if (name === 'LS' || name === 'RS') return `<span class="pst" data-stick="${name[0]}"><i></i><em>${name}</em></span>`;
  if (name === 'DPAD') return `<span class="pdp" data-dpad="1"><i class="u" data-pad="12"></i><i class="d" data-pad="13"></i><i class="l" data-pad="14"></i><i class="r" data-pad="15"></i></span>`;
  const shape = /^[ABXY]$/.test(name) ? 'face' : 'shoulder';
  return `<span class="pb ${shape} pb-${name}" data-pad="${PAD[name]}">${name}</span>`;
}

export function mouse(kind = 'drag') {
  return `<span class="ms" data-mouse="${kind}">${kind === 'wheel' ? ICON.wheel : ICON.mouse}</span>`;
}

// Collect the live glyphs inside an element once; call refresh() every frame.
export class GlyphSync {
  constructor() {
    this.caps = [];
    this.pads = [];
    this.sticks = [];
    this.mice = [];
  }
  scan(root) {
    this.caps = [...root.querySelectorAll('[data-codes]')].map((el) => ({ el, codes: el.dataset.codes.split(' '), on: false }));
    this.pads = [...root.querySelectorAll('[data-pad]')].map((el) => ({ el, i: +el.dataset.pad, on: false }));
    this.sticks = [...root.querySelectorAll('[data-stick]')].map((el) => ({ el, dot: el.querySelector('i'), side: el.dataset.stick, x: 0, y: 0 }));
    this.mice = [...root.querySelectorAll('[data-mouse]')].map((el) => ({ el, kind: el.dataset.mouse, on: false }));
  }
  refresh(input) {
    for (const c of this.caps) {
      let on = false;
      for (const k of c.codes) if (input.keys.has(k)) { on = true; break; }
      if (on !== c.on) { c.on = on; c.el.classList.toggle('down', on); }
    }
    const p = input.pad;
    for (const b of this.pads) {
      const on = !!(p && p.buttons[b.i]);
      if (on !== b.on) { b.on = on; b.el.classList.toggle('down', on); }
    }
    for (const s of this.sticks) {
      const ax = p ? (s.side === 'L' ? [p.axes[0], p.axes[1]] : [p.axes[2], p.axes[3]]) : [0, 0];
      const x = Math.round((ax[0] || 0) * 6), y = Math.round((ax[1] || 0) * 6);
      if (x !== s.x || y !== s.y) {
        s.x = x;
        s.y = y;
        s.dot.style.transform = `translate(${x}px, ${y}px)`;
        s.el.classList.toggle('down', !!(x || y));
      }
    }
    for (const m of this.mice) {
      const on = m.kind === 'drag' ? input.mouse.dragging : performance.now() - (input.mouse.lastWheel || 0) < 250;
      if (on !== m.on) { m.on = on; m.el.classList.toggle('down', on); }
    }
  }
}

// Resolve physical codes only when drawing a card, after any keyboard layout changes.
export function keyLabels(input, letters) {
  const labels = {};
  for (const letter of letters) {
    const code = (letter >= '0' && letter <= '9' ? 'Digit' : 'Key') + letter;
    labels[code] = input.keyLabel(code);
  }
  return labels;
}
