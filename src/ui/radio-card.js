// The radio on the screen: a button beside the minimap while the player sits in a machine, and a card with
// station, track and volume. A key or the gamepad shows the card for a moment, with the keys to use; the
// button opens it with buttons for finger and mouse, and it closes by itself once it is left alone.
import { ICON, keycap, pad } from './glyphs.js';
import { deviceInUse } from '../core/input.js';
import { listen } from '../core/session.js';
import { t, tk } from '../core/i18n.js';

const STYLE = { brass: tk('Brass to dance to'), chill: tk('Calm and relaxed'), country: tk('Country guitars') };
const SHOWN = 3.2, OPEN = 6; // seconds on the screen: just to read / to use
const BARS = 10;

export class RadioCard {
  constructor(game, root) {
    this.game = game;
    this.time = 0;
    const btn = this.btn = root.querySelector('#btn-radio');
    const el = this.el = root.querySelector('#radio');
    const b = (act, icon, label) => `<button data-act="${act}" title="${label}" aria-label="${label}">${icon}</button>`;
    el.innerHTML = `
      <div class="rd-top"><span class="rd-eq">${ICON.radio}<span class="rd-bars"><i></i><i></i><i></i><i></i></span></span>
        <span class="rd-tx" role="status"><b></b><span></span><em></em></span>${b('power', ICON.power, t('Radio on / off'))}</div>
      <div class="rd-row">${b('prev', ICON.left, t('Previous station'))}${b('down', '−', t('Radio quieter'))}<span class="rd-vol">${'<i></i>'.repeat(BARS)}</span>${b('up', '+', t('Radio louder'))}${b('next', ICON.right, t('Next station'))}</div>
      <div class="rd-keys"></div>`;
    this.name = el.querySelector('.rd-tx b');
    this.sub = el.querySelector('.rd-tx span');
    this.genre = el.querySelector('.rd-tx > em');
    this.vol = [...el.querySelectorAll('.rd-vol i')];
    this.keysEl = el.querySelector('.rd-keys');
    this.powerBtn = el.querySelector('[data-act="power"]');
    btn.onclick = () => (this.open ? this.hide() : this.show(true));
    const act = { power: () => game.radio.power(), prev: () => game.radio.step(-1), next: () => game.radio.step(1), down: () => game.radio.turn(-1), up: () => game.radio.turn(1) };
    for (const x of el.querySelectorAll('button')) x.onclick = () => act[x.dataset.act]();
    listen(el, 'pointerdown', (e) => { e.stopPropagation(); this.time = OPEN; });
  }

  // open: with buttons. A card that has them keeps them until it closes.
  show(open = false) {
    this.open ||= open;
    this.time = this.open ? OPEN : SHOWN;
    this.draw();
    this.el.classList.toggle('open', this.open);
    this.el.classList.add('show');
    this.btn.setAttribute('aria-expanded', String(this.open));
    this.game.hud._stackT = 0; // find its place before the next paint
  }

  hide() {
    this.time = 0;
    this.open = false;
    this.el.classList.remove('show');
    this.btn.setAttribute('aria-expanded', 'false');
    this.game.hud._stackT = 0;
  }

  draw() {
    const g = this.game, r = g.radio, on = r.onAir;
    this.el.dataset.station = this.btn.dataset.station = on ? on.id : '';
    const name = on ? `${on.name} <em>${on.mhz}</em>` : t('Radio off');
    if (this.name.innerHTML !== name) this.name.innerHTML = name;
    const sub = on ? `♪ ${r.track}` : g.settings.music > 0 ? t('The game music plays instead') : t('Engine sounds only');
    if (this.sub.textContent !== sub) this.sub.textContent = sub;
    const genre = on ? t(STYLE[on.id]) : '';
    if (this.genre.textContent !== genre) this.genre.textContent = genre;
    const lit = on ? Math.round(g.settings.radio * BARS) : 0;
    this.vol.forEach((x, i) => x.classList.toggle('on', i < lit));
    this.powerBtn.setAttribute('aria-pressed', String(!!on));
  }

  // the way to use it with what the player has in hand
  hints(device) {
    const I = this.game.input;
    if (device === 'touch') return '';
    const row = device === 'gamepad'
      ? [[pad('B') + '<i class="kor">+</i>' + ICON.left + ICON.right, t('Station')], ['', '', ICON.up + ICON.down, t('Volume')]]
      : [[keycap(I, 'KeyU'), t('Station')], [keycap(I, 'Comma') + keycap(I, 'Period'), t('Volume')]];
    return row.map((x) => `<span>${x.filter(Boolean).map((y, i) => (i ? `<b>${y}</b>` : y)).join('')}</span>`).join('');
  }

  update(dt) {
    const g = this.game, seated = !!g.active, device = deviceInUse(g);
    if (seated !== this.seated) {
      this.seated = seated;
      this.btn.hidden = !seated;
      document.body.classList.toggle('has-radio', seated);
      this.draw();
    }
    const key = device + g.input.keyLabel('KeyU') + g.input.keyLabel('Comma') + g.input.keyLabel('Period');
    if (key !== this.key) {
      this.key = key;
      this.btn.querySelector('.rb-k').innerHTML = device === 'keyboard' ? keycap(g.input, 'KeyU') : '';
      this.keysEl.innerHTML = this.hints(device);
    }
    if (g.input.radioHeld && seated && this.time < 0.6) this.show(); // B is held: here is what it does
    if (!this.time) return;
    this.time = seated ? Math.max(0, this.time - dt) : 0;
    if (this.time) this.draw(); // the next track may have begun
    else this.hide();
  }
}
