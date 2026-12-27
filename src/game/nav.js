// The waypoint the player set on the map. Until it is reached the arrow, the beam, the chip and the
// minimap lead there instead of to the job's next stop.
import { t } from '../core/i18n.js';

const NEAR = 2.5; // m, the closest anyone has to get

export class Nav {
  constructor(game) {
    this.game = game;
    this.spot = null; // { nav: true, id, x, z, label, reach, vehicle }
  }

  // place: { id, x, z, label, reach, vehicle }; `vehicle` when it may still move
  set(place) {
    const f = this.game.focusInfo().pos;
    const away = Math.hypot(place.x - f.x, place.z - f.z);
    this.spot = {
      nav: true, id: place.id, x: place.x, z: place.z, label: place.label, vehicle: place.vehicle || null,
      reach: Math.min(place.reach || 6, Math.max(NEAR, away * 0.5)), // set from close by: there is still a way to go
    };
  }

  clear() {
    this.spot = null;
  }

  // Digging and lifting have targets of their own, and nobody travels meanwhile.
  target() {
    const mode = this.game.active?.mode;
    return mode === 'dig' || mode === 'work' ? null : this.spot;
  }

  update() {
    const s = this.spot, g = this.game;
    if (!s) return;
    const v = s.vehicle;
    if (v) {
      if (v === g.active) return this.clear(); // on board
      if (v.root?.visible === false) return this.clear(); // the flatbed drove off
      s.x = v.pos.x;
      s.z = v.pos.z;
    }
    const f = g.focusInfo().pos;
    if (Math.hypot(s.x - f.x, s.z - f.z) > s.reach) return;
    this.clear();
    g.hud?.toast(t('Waypoint reached'), s.id === 'point' ? '' : t(s.label), 'money');
    g.audio?.play('uiConfirm', { volume: 0.7 });
  }
}
