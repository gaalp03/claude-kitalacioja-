// The controls card (bottom left): what every key does right now, drawn as real keycaps that
// light up while held. Switches to gamepad glyphs as soon as a pad is used.
import { keyLabels, ICON, wasd, arrows, either, keys, pad, mouse, GlyphSync } from './glyphs.js';
import { deviceInUse } from '../core/input.js';
import { t, tk } from '../core/i18n.js';

const NAMES = { excavator: tk('Excavator'), truck: tk('Dump Truck'), mixer: tk('Mixer'), crane: tk('Crane') };

// Each row: kb = keyboard glyphs, gp = gamepad glyphs, t = label, s = small print (English keys, translated when drawn)
export function controlRows(g) {
  const I = g.input, a = g.active;
  const R = (kb, gp, label, s = '') => ({ kb, gp, t: label, s });
  const upDown = () => either(I, ['ArrowUp', 'ArrowDown'], ['KeyZ', 'KeyX']);
  const out = { title: tk('On foot'), icon: ICON.run, mode: '', rows: [], extra: [] };
  if (!a) {
    out.rows.push(R(wasd(I), pad('LS'), tk('Walk')), R(mouse('drag'), pad('RS'), tk('Look around')));
    out.extra.push(R(keys(I, 'ShiftLeft'), pad('L3'), tk('Run')), R(keys(I, 'Space'), pad('A'), tk('Jump')), R(keys(I, 'KeyF'), pad('Y'), tk('Get in')), R(keys(I, 'Digit1') + '<i class="kdash">–</i>' + keys(I, 'Digit4'), '', tk('Call a machine')));
    return out;
  }
  out.title = NAMES[a.type] || a.name;
  out.icon = '';
  if (a.type === 'excavator') {
    if (a.mode === 'drive') {
      out.mode = 'drive';
      out.rows.push(R(wasd(I), pad('LS'), tk('Drive'), tk('{KeyW} {KeyS} tracks · {KeyA} {KeyD} turn')), R(arrows(I), pad('RS'), tk('Arm'), tk('↑ ↓ {KeyI} {KeyK} boom · ← → {KeyJ} {KeyL} bucket')));
      out.extra.push(R(keys(I, 'Tab'), pad('X'), tk('<b>Dig mode</b>')));
    } else if (a.controlScheme === 'assist') {
      out.mode = 'dig';
      out.rows.push(R(keys(I, 'Space'), pad('A'), tk('Scoop & load'), tk('digs, swings and dumps by itself')), R(wasd(I), pad('LS'), tk('Arm · Swing'), tk('optional: take over by hand')));
      out.extra.push(R(keys(I, 'Tab'), pad('X'), tk('Drive mode')));
    } else {
      out.mode = 'dig'; // the legend below has the arm
      out.extra.push(R(keys(I, 'Tab'), pad('X'), tk('Drive mode')));
    }
  } else if (a.type === 'truck') {
    out.rows.push(R(wasd(I), pad('LS'), tk('Drive')), R(upDown(), pad('RS'), tk('Tipper body'), tk('↑ raise · ↓ lower')));
    out.extra.push(R(keys(I, 'Space'), pad('A'), tk('Brake')), R(keys(I, 'KeyH'), pad('R3'), tk('Horn')));
  } else if (a.type === 'mixer') {
    out.rows.push(R(wasd(I), pad('LS'), tk('Drive'), tk('stop under the plant chute to load')), R(either(I, ['ArrowUp'], ['KeyZ']), pad('RS'), tk('Pour'), tk('hold ↑')), R(keys(I, 'KeyQ', 'KeyE'), pad('LB') + pad('RB'), tk('Swing chute')));
    out.extra.push(R(keys(I, 'Space'), pad('A'), tk('Brake')));
  } else if (a.type === 'crane') {
    if (a.mode === 'drive') {
      out.mode = 'drive';
      out.rows.push(R(wasd(I), pad('LS'), tk('Drive')));
      out.extra.push(R(keys(I, 'Space'), pad('A'), tk('Brake')), R(keys(I, 'Tab'), pad('X'), tk('<b>Set up</b>')));
    } else {
      out.mode = 'work';
      if (a.controlScheme === 'simple') {
        out.rows.push(R(wasd(I), pad('LS'), tk('Move the hook')), R(upDown(), pad('RS'), tk('Hoist'), tk('↑ up · ↓ down')), R(keys(I, 'KeyQ', 'KeyE'), pad('LB') + pad('RB'), tk('Turn the load')));
      } else {
        out.rows.push(R(wasd(I), pad('LS'), tk('Boom · Slew'), tk('{KeyW} {KeyS} boom · {KeyA} {KeyD} slew')), R(arrows(I), pad('RS'), tk('Hoist · Telescope'), tk('↑ ↓ {KeyI} {KeyK} hoist · ← → {KeyJ} {KeyL} telescope')), R(keys(I, 'KeyQ', 'KeyE'), pad('LB') + pad('RB'), tk('Turn the load')));
      }
      out.extra.push(R(keys(I, 'Space'), pad('A'), tk('<b>Hook</b>')), R(keys(I, 'Tab'), pad('X'), tk('Stow')));
    }
  }
  out.extra.push(R(keys(I, 'KeyF'), pad('Y'), tk('Get out')), R(keys(I, 'KeyC'), pad('B'), tk('Camera')), R(keys(I, 'KeyR'), pad('Back'), tk('Unstick')));
  return out;
}

// Digging by hand, one row per movement, grouped by the stick that does it. arrows = for the touch sticks.
export function manualRows(I) {
  const R = (kb, gp, arrows, label) => ({ kb, gp, arrows, t: label });
  const or = '<i class="kor">/</i>';
  return [
    { stick: tk('left stick'), rows: [
      R(keys(I, 'KeyA', 'KeyD'), pad('LS'), ['left', 'right'], tk('Swing left / right')),
      R(keys(I, 'KeyW', 'KeyS'), pad('LS'), ['up', 'down'], tk('Boom up / down')),
    ] },
    { stick: tk('right stick'), rows: [
      R(keys(I, 'ArrowUp', 'ArrowDown') + or + keys(I, 'KeyI', 'KeyK'), pad('RS'), ['up', 'down'], tk('Stick out / in')),
      R(keys(I, 'ArrowLeft') + or + keys(I, 'KeyJ'), pad('RS'), ['left'], tk('Bucket: scoop')),
      R(keys(I, 'ArrowRight') + or + keys(I, 'KeyL'), pad('RS'), ['right'], tk('Bucket: dump')),
    ] },
  ];
}

const digsByHand = (a) => !!a && a.type === 'excavator' && a.mode === 'dig' && a.controlScheme !== 'assist';

export class ControlsPanel {
  constructor(game, el) {
    this.game = game;
    this.el = el;
    this.sync = new GlyphSync();
    this.key = '';
  }
  update() {
    const g = this.game;
    // once a machine has been used successfully its card steps aside (F1 still shows every key)
    const used = (g.settings.ctlSeen || {})[g.active ? g.active.type : 'foot'];
    // digging by hand is worth a legend every time, also on a phone
    const manual = digsByHand(g.active);
    if (!g.settings.hints || (!manual && (g.touch || used))) {
      if (this.key) {
        this.el.innerHTML = '';
        this.el.classList.remove('show', 'legend');
        this.key = '';
      }
      return;
    }
    const device = deviceInUse(g), gp = device === 'gamepad', touch = device === 'touch';
    const a = g.active;
    const key = [a ? a.type : 'foot', a ? a.mode : '', a ? a.controlScheme : '', device, used ? 1 : 0, g.input.labelVersion].join('|');
    if (key !== this.key) {
      this.key = key;
      const c = controlRows(g);
      const row = (r, small) => {
        const glyph = gp ? r.gp : r.kb;
        if (!glyph) return '';
        return `<div class="${small ? 'cx' : 'cr'}"><div class="cg">${glyph}</div><div class="ct"><b>${t(r.t)}</b>${r.s && !small && !gp ? `<span>${t(r.s, keyLabels(g.input, 'WSADIKJL'))}</span>` : ''}</div></div>`;
      };
      this.el.classList.toggle('legend', manual);
      const arrow = (names) => names.map((n) => ICON[n]).join('');
      // between the touch controls there is little room: there the gamepad's stick is drawn once per group
      const head = (stick, rows) => (touch ? `<em>${t(stick)}</em>` : gp && g.touch ? `<em>${rows[0].gp}</em>` : '');
      const glyph = (r) => (touch || (gp && g.touch) ? '' : gp ? r.gp : r.kb) + (gp || touch ? `<i class="lg-a">${arrow(r.arrows)}</i>` : '');
      const legend = () => manualRows(g.input).map(({ stick, rows }) => `<div class="lg-g">${head(stick, rows)}${rows.map((r) =>
        `<div class="lg-r"><span class="lg-k">${glyph(r)}</span><b>${t(r.t)}</b></div>`).join('')}</div>`).join('');
      this.el.innerHTML = manual ? `
        <div class="ch"><span class="ch-t">${t('Manual digging')}</span></div>
        <div class="lgs">${legend()}</div>
        ${used || g.touch ? '' : `<div class="cxs">${c.extra.map((r) => row(r, true)).join('')}</div>`}` : `
        <div class="ch"><span class="ch-t">${c.icon ? `<i class="ch-ic">${c.icon}</i>` : ''}${t(c.title)}</span>${c.mode ? `<span class="ch-m ${c.mode}">${c.mode === 'dig' ? t('Dig') : c.mode === 'work' ? t('Crane') : t('Drive')}</span>` : ''}</div>
        <div class="crs">${c.rows.map((r) => row(r)).join('')}</div>
        <div class="cxs">${c.extra.map((r) => row(r, true)).join('')}</div>`;
      this.sync.scan(this.el);
      this.el.classList.remove('show');
      void this.el.offsetWidth;
      this.el.classList.add('show');
    }
    this.sync.refresh(g.input);
  }
}
