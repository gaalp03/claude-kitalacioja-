// Progress save: money, upgrades, every plot's state, machine positions and the dug ground.
// Stored through the CrazyGames data module when available (synced to the player's account).

const KEY = 'hardhat-valley-save-v1';
const SETTINGS_KEY = 'hardhat-valley-settings-v1';

export class SaveSystem {
  constructor(game) {
    this.game = game;
    this.dirty = false;
    this.timer = 0;
    this.urgent = false;
  }

  load() {
    try {
      const s = this.game.sdk.getItem(KEY);
      if (!s) return null;
      const data = JSON.parse(s);
      if (!data || data.v !== 1) return null;
      return data;
    } catch (e) {
      console.warn('save unreadable, starting fresh', e);
      return null;
    }
  }

  loadSettings() {
    try {
      const s = this.game.sdk.getItem(SETTINGS_KEY);
      return s ? JSON.parse(s) : null;
    } catch (_) {
      return null;
    }
  }

  saveSettings(settings) {
    this.game.sdk.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  // ask for a save soon (urgent = right away, at milestones)
  mark(urgent = false) {
    this.dirty = true;
    if (urgent) this.urgent = true;
  }

  update(dt) {
    this.timer += dt;
    if ((this.dirty && this.timer > 20) || this.urgent) this.write();
  }

  write() {
    const g = this.game;
    if (!g.jobs) return;
    this.timer = 0;
    this.dirty = false;
    this.urgent = false;
    const data = {
      v: 1,
      t: Date.now(),
      jobs: g.jobs.serialize(),
      upgrades: g.upgrades,
      paint: g.paint,
      ownedPaints: g.ownedPaints,
      machines: Object.fromEntries(g.vehicles.map((v) => [v.type, v.serialize()])),
      player: g.active ? null : { x: +g.player.pos.x.toFixed(2), z: +g.player.pos.z.toFixed(2) },
      // the seat the operator was in (null = on foot); older saves lack it and load on foot
      active: g.active ? g.active.type : null,
      terrain: g.world.terrain.serialize(),
      tutorial: g.tutorial ? g.tutorial.serialize() : null,
      meta: g.meta ? g.meta.serialize() : null,
      playTime: Math.round(g.playTime || 0),
    };
    try {
      g.sdk.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('save failed', e);
    }
  }

  clear() {
    this.game.sdk.removeItem(KEY);
  }
}
