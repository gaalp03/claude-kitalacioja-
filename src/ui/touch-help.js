// Help for phones and tablets: every stick and button under the name it has on the screen.
import { ICON } from './glyphs.js';
import { BUTTONS, stickNames } from './touch.js';
import { manualRows } from './controls.js';
import { t, tk } from '../core/i18n.js';

export const SMOOTH_HELP = tk('Smooth haul: bring a load to the Spoil Yard or the formwork before the bar in the machine panel runs out and without a hard bump for a bonus.');

const btn = (name) => `<span class="hb"><i>${ICON[BUTTONS[name][0]]}</i><b>${t(BUTTONS[name][1])}</b></span>`;
const way = (arrows, label) => `<span class="hw"><i>${arrows.map((n) => ICON[n]).join('')}</i>${t(label)}</span>`;
const row = (text, ...names) => `<div class="krow"><span>${text}</span><span>${names.map(btn).join('')}</span></div>`;
const UD = ['up', 'down'], LR = ['left', 'right'];

// side 0 = left, 1 = right; ways: [arrows, what it does]
function stick(a, side, ...ways) {
  return `<div class="krow"><span><em>${side ? t('right stick') : t('left stick')}</em>${ways.map((w) => way(...w)).join('')}</span><span><span class="hb hs"><i></i><b>${stickNames(a)[side]}</b></span></span></div>`;
}

export function touchHelp(g) {
  const pro = g.settings?.byHand === 'pro';
  const digging = { type: 'excavator', mode: 'dig', controlScheme: pro ? 'pro' : 'simple' }, auto = { ...digging, controlScheme: 'assist' };
  const excavator = { type: 'excavator', mode: 'drive' }, truck = { type: 'truck' }, mixer = { type: 'mixer' };
  const crane = { type: 'crane', mode: 'work', controlScheme: pro ? 'pro' : 'simple' };
  const [left, right] = manualRows(g.input).map(({ rows }) => rows.map((r) => [r.arrows, r.t]));
  const head = (text, mode = '') => `<h3>${t(text)}${mode && ' · ' + t(mode)}</h3>`;
  return `<p>${t('Swipe over the open screen to look around, pinch to zoom. Tap a machine in the bar at the bottom to call it.')} ${t('Tap the small map to open the map of the valley.')} ${t('The pause menu also frees a stuck machine.')}</p>
      <div class="help-grid by-touch">
        ${head(tk('On foot'))}${stick(null, 0)}${row(t('Get in / out'), 'enter', 'exit')}${row(t('Jump'), 'jump')}${row(t('Chase / cab / hook camera'), 'camera')}<div class="krow"><span>${t('Radio')} · ${t('Tap it for stations, volume and off')}</span><span><span class="hb"><i>${ICON.radio}</i></span></span></div>
        ${head(tk('Excavator'))}${stick(excavator, 0)}${stick(excavator, 1, [UD, tk('Boom up / down')], right[1], right[2])}${row(t('Drive / Dig mode'), 'dig', 'drive')}<div class="krow"><span>${t('Auto / Manual digging')}</span><span><span class="hb hd"><b>${t('Auto')}</b><b>${t('Manual')}</b></span></span></div>
        ${head(tk('Excavator'), tk('Auto'))}${row(t('Tap <b>SCOOP</b> once to dig and load. Hold to repeat.'), 'scoop')}${row(t('Tap <b>SCOOP</b> just as the ring turns green: the next scoop is faster.'), 'scoop')}${row(t('Lift your thumb. Tap <b>STOP</b> to finish after this scoop.'), 'stop')}${stick(auto, 0, ...left)}${stick(auto, 1, ...right)}
        ${head(tk('Excavator'), tk('Manual'))}${stick(digging, 0, ...left)}${stick(digging, 1, ...right)}
        ${head(tk('Dump Truck'))}${stick(truck, 0)}${stick(truck, 1, [UD, tk('Tip body')])}${row(t('Stop and tap <b>TIP</b>. The bed empties and lowers itself.'), 'tip')}${row(t('Brake'), 'brake')}<p class="help-tip">${t(SMOOTH_HELP)}</p>
        ${head(tk('Mixer'))}${stick(mixer, 0)}${stick(mixer, 1, [['up'], tk('Pour (mixer)')], [LR, tk('Swing chute')])}${row(t('Brake'), 'brake')}
        ${head(tk('Crane'))}${stick({ ...crane, mode: 'drive' }, 0)}${row(t('Brake'), 'brake')}${row(t('Outriggers'), 'setup', 'stow')}
        ${pro ? stick(crane, 0, [LR, tk('Slew')], [UD, tk('Boom up / down')]) + stick(crane, 1, [LR, tk('Telescope')], [UD, tk('Hoist')])
    : stick(crane, 0, [[...UD, ...LR], tk('Move the hook')]) + stick(crane, 1, [UD, tk('Hoist')])}
        ${row(t('Turn load'), 'turnL', 'turnR')}${row(t('Hook / release'), 'hook', 'release')}
      </div>`;
}
