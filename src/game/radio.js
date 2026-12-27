// The radio in the machines: which station is on, how loud, and what the player pressed. The sound is
// AudioSystem.tune() (it plays only while someone sits in a machine), the picture is ui/radio-card.js.
import { STATIONS } from '../core/audioAssets.js';
import { clamp } from '../core/util.js';

export const VOLUME_STEP = 0.1;

export class Radio {
  constructor(game) {
    this.game = game;
    const s = game.settings;
    // an old or damaged save starts with the first station
    if (!STATIONS.some((x) => x.id === s.station)) s.station = STATIONS[0].id;
    s.radio = Number.isFinite(s.radio) ? clamp(s.radio, 0, 1) : 0.6;
    s.radioOn = s.radioOn === true;
    game.audio.settings.radio = s.radio;
  }

  get station() {
    return STATIONS.find((x) => x.id === this.game.settings.station);
  }

  // the station that can be heard, or null: switched off
  get onAir() {
    return this.game.settings.radioOn ? this.station : null;
  }

  // title of the track that is on
  get track() {
    const { tracks } = this.station;
    return tracks[this.game.audio.shows?.[this.station.id]?.nr || 0][1];
  }

  get seated() {
    return !!(this.game.active || this.game.switching);
  }

  update() {
    this.game.audio.tune?.(this.seated && this.onAir ? this.station.id : null);
  }

  input(inp) {
    if (!this.game.active) return;
    if (inp.pressed('radio')) this.step(1);
    if (inp.pressed('radioPrev')) this.step(-1);
    if (inp.pressed('radioUp')) this.turn(1);
    if (inp.pressed('radioDown')) this.turn(-1);
  }

  // Through the stations and "off", round and round.
  step(dir) {
    const { settings } = this.game, n = STATIONS.length;
    const at = settings.radioOn ? STATIONS.indexOf(this.station) : n;
    const next = (at + dir + n + 1) % (n + 1);
    if (next < n) settings.station = STATIONS[next].id;
    this.power(next < n);
  }

  power(on = !this.game.settings.radioOn) {
    const g = this.game;
    g.setSetting('radioOn', on);
    if (on && !g.settings.radio) g.setSetting('radio', 0.6); // turned down to nothing: on means on
    g.audio.play('radioTune');
    this.update();
    g.hud?.radio?.show();
  }

  turn(dir) {
    const g = this.game, was = g.settings.radio;
    if (!g.settings.radioOn) return dir > 0 ? this.power(true) : g.hud?.radio?.show();
    const v = clamp(Math.round((was + dir * VOLUME_STEP) * 10) / 10, 0, 1);
    if (v !== was) g.setSetting('radio', v);
    g.hud?.radio?.show();
  }
}
