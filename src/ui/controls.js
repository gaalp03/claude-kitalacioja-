// The controls card (bottom left): what every key does right now, drawn as real keycaps that
// light up while held. Switches to gamepad glyphs as soon as a pad is used.
import { ICON, wasd, arrows, keys, pad, mouse, GlyphSync } from './glyphs.js';

const NAMES = { excavator: 'Excavator', truck: 'Dump Truck', mixer: 'Mixer', crane: 'Crane' };

// Each row: kb = keyboard glyphs, gp = gamepad glyphs, t = label, s = small print
export function controlRows(g) {
  const I = g.input, a = g.active;
  const R = (kb, gp, t, s = '') => ({ kb, gp, t, s });
  const out = { title: 'On foot', icon: ICON.run, mode: '', rows: [], extra: [] };
  if (!a) {
    out.rows.push(R(wasd(I), pad('LS'), 'Walk'), R(mouse('drag'), pad('RS'), 'Look around'));
    out.extra.push(R(keys(I, 'ShiftLeft'), pad('L3'), 'Run'), R(keys(I, 'Space'), pad('A'), 'Jump'), R(keys(I, 'KeyF'), pad('Y'), 'Get in'), R(keys(I, 'Digit1') + '<i class="kdash">–</i>' + keys(I, 'Digit4'), '', 'Call a machine'));
    return out;
  }
  out.title = NAMES[a.type] || a.name;
  out.icon = '';
  if (a.type === 'excavator') {
    if (a.mode === 'drive') {
      out.mode = 'drive';
      out.rows.push(R(wasd(I), pad('LS'), 'Drive', 'W S tracks · A D turn'), R(arrows(I), pad('RS'), 'Arm', '↑ ↓ boom · ← → bucket'));
      out.extra.push(R(keys(I, 'Tab'), pad('X'), '<b>Dig mode</b>'));
    } else {
      out.mode = 'dig';
      const pro = a.controlScheme === 'pro';
      out.rows.push(
        R(wasd(I), pad('LS'), pro ? 'Boom · Swing' : 'Arm · Swing', 'W S raise / lower · A D swing'),
        R(arrows(I), pad('RS'), pro ? 'Stick · Bucket' : 'Reach · Bucket', '↑ ↓ reach · ← scoop · → dump'),
      );
      out.extra.push(R(keys(I, 'Tab'), pad('X'), 'Drive mode'));
    }
  } else if (a.type === 'truck') {
    out.rows.push(R(wasd(I), pad('LS'), 'Drive'), R(arrows(I), pad('RS'), 'Tipper body', '↑ raise · ↓ lower'));
    out.extra.push(R(keys(I, 'Space'), pad('A'), 'Brake'), R(keys(I, 'KeyH'), pad('R3'), 'Horn'));
  } else if (a.type === 'mixer') {
    out.rows.push(R(wasd(I), pad('LS'), 'Drive', 'stop under the plant chute to load'), R(arrows(I), pad('RS'), 'Pour', 'hold ↑'), R(keys(I, 'KeyQ', 'KeyE'), pad('LB') + pad('RB'), 'Swing chute'));
    out.extra.push(R(keys(I, 'Space'), pad('A'), 'Brake'));
  } else if (a.type === 'crane') {
    if (a.mode === 'drive') {
      out.mode = 'drive';
      out.rows.push(R(wasd(I), pad('LS'), 'Drive'));
      out.extra.push(R(keys(I, 'Space'), pad('A'), 'Brake'), R(keys(I, 'Tab'), pad('X'), '<b>Set up</b>'));
    } else {
      out.mode = 'work';
      if (a.controlScheme === 'simple') {
        out.rows.push(R(wasd(I), pad('LS'), 'Move the hook'), R(arrows(I), pad('RS'), 'Hoist', '↑ up · ↓ down'), R(keys(I, 'KeyQ', 'KeyE'), pad('LB') + pad('RB'), 'Turn the load'));
      } else {
        out.rows.push(R(wasd(I), pad('LS'), 'Boom · Slew', 'W S boom · A D slew'), R(arrows(I), pad('RS'), 'Hoist · Telescope', '↑ ↓ hoist · ← → telescope'), R(keys(I, 'KeyQ', 'KeyE'), pad('LB') + pad('RB'), 'Turn the load'));
      }
      out.extra.push(R(keys(I, 'Space'), pad('A'), '<b>Hook</b>'), R(keys(I, 'Tab'), pad('X'), 'Stow'));
    }
  }
  out.extra.push(R(keys(I, 'KeyF'), pad('Y'), 'Get out'), R(keys(I, 'KeyC'), pad('B'), 'Camera'), R(keys(I, 'KeyR'), pad('Back'), 'Unstick'));
  return out;
}

export class ControlsPanel {
  constructor(game, el) {
    this.game = game;
    this.el = el;
    this.sync = new GlyphSync();
    this.key = '';
  }
  update() {
    const g = this.game;
    if (g.touch || !g.settings.hints) {
      if (this.key) {
        this.el.innerHTML = '';
        this.el.classList.remove('show');
        this.key = '';
      }
      return;
    }
    const gp = g.input.lastDevice === 'gamepad';
    const a = g.active;
    const key = [a ? a.type : 'foot', a ? a.mode : '', a ? a.controlScheme : '', gp ? 'gp' : 'kb', g.input.layoutMap ? 1 : 0].join('|');
    if (key !== this.key) {
      this.key = key;
      const c = controlRows(g);
      const row = (r, small) => {
        const glyph = gp ? r.gp : r.kb;
        if (!glyph) return '';
        return `<div class="${small ? 'cx' : 'cr'}"><div class="cg">${glyph}</div><div class="ct"><b>${r.t}</b>${r.s && !small ? `<span>${r.s}</span>` : ''}</div></div>`;
      };
      this.el.innerHTML = `
        <div class="ch"><span class="ch-t">${c.icon ? `<i class="ch-ic">${c.icon}</i>` : ''}${c.title}</span>${c.mode ? `<span class="ch-m ${c.mode}">${c.mode === 'dig' ? 'Dig' : c.mode === 'work' ? 'Crane' : 'Drive'}</span>` : ''}</div>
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
