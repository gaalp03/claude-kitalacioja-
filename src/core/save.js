// Progress save: money, upgrades, every plot's state, machine positions and the dug ground.
// Stored through the CrazyGames data module when available (synced to the player's account).
import { Vector3 } from 'three';
import { t } from './i18n.js';

const KEY = 'hardhat-valley-save-v1';
const SETTINGS_KEY = 'hardhat-valley-settings-v1';
const AUTOSAVE_S = 20; // between autosaves, and between retries while saves are rejected

export class SaveSystem {
  constructor(game) {
    this.game = game;
    this.dirty = false;
    this.timer = 0;
    this.urgent = false;
    this.failing = false; // no store took the last save
    this.warned = false; // what the player was last told about it
    this.base = null; // time stamp of the save the CrazyGames store holds
  }

  // A save the CrazyGames store rejected went to local storage instead. It is the latest one as long
  // as it continues the save that store still holds, not one from another account or device.
  load() {
    const { sdk } = this.game;
    const main = this.read(sdk.getItem(KEY)), local = this.read(sdk.getLocalItem?.(KEY));
    const held = main ? main.t : null, base = local?.base ?? null; // older saves have no base
    if (local && (local.t === held || base === held)) {
      this.base = base;
      return local;
    }
    this.base = held;
    return main;
  }

  read(s) {
    try {
      const data = s && JSON.parse(s);
      return data && data.v === 1 ? data : null;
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
    try {
      this.game.sdk.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (_) { /* rejected: they still apply until the page is closed */ }
  }

  // ask for a save soon (urgent = right away, at milestones)
  mark(urgent = false) {
    this.dirty = true;
    if (urgent) this.urgent = true;
  }

  // runs while the game is being played, so its messages are seen
  update(dt) {
    this.timer += dt;
    // while saves are rejected, milestones wait for the interval as well
    // and the start of a handover has enough to do (leaving the page saves at once)
    if (!this.game.partyStarts?.() && ((this.dirty && this.timer > AUTOSAVE_S) || (this.urgent && !this.failing))) this.write();
    if (this.warned === this.failing) return;
    this.warned = this.failing;
    if (this.failing) this.game.hud?.toast(t('Could not save your progress'), t('keep the game open · it will try again by itself'), 'warn', 7);
    else this.game.hud?.toast(t('Progress saved again'), '', 'money');
  }

  truckSoil() {
    const { truck, excavator, mixer, dirt } = this.game;
    if (!truck?.spills || !dirt) return;
    const packets = [];
    for (let i = 0; i < dirt.packetCount; i++) {
      const p = dirt.packets[i];
      if (!p.source) continue;
      const source = p.source === truck ? 'truck' : p.source === excavator ? 'excavator' :
        p.source === mixer ? 'mixer' : null;
      if (!source) continue;
      const { x, y, z, vx, vy, vz, vol, mat, age } = p;
      packets.push({ source, pending: p.pending, x, y, z, vx, vy, vz, vol, mat, age });
    }
    let bucket, pour;
    if (excavator?.spillAcc > 0) {
      const { x, y, z } = excavator.spillPoint;
      bucket = { x, y, z, vx: excavator.spillVx, vz: excavator.spillVz,
        vol: excavator.spillAcc, mat: excavator.spillMat };
    }
    if (mixer?.pourAcc > 0) pour = { ...mixer._discharge, vol: mixer.pourAcc };
    if (!bucket && !pour && !packets.length && !truck.spills.some(s => s.vol)) return;
    const spills = truck.spills.map(({ pos, vx, vz, vol, mat }) =>
      vol ? { x: pos.x, y: pos.y, z: pos.z, vx, vz, vol, mat } : null);
    return { spills, packets, bucket, pour };
  }

  // Called at boot after machine restore, with an empty packet pool.
  restoreTruckSoil(saved) {
    if (!saved) return;
    const { truck, excavator, mixer, dirt } = this.game;
    const valid = (p, concrete = false) => p && p.vol > 0 &&
      [p.x, p.y, p.z, p.vx, p.vz, p.vol].every(Number.isFinite) &&
      (concrete ? p.mat === 'concrete' : Number.isFinite(p.mat));
    truck.spills.forEach((slot, i) => {
      const p = saved.spills?.[i];
      if (!valid(p)) return;
      slot.pos.set(p.x, p.y, p.z);
      slot.vx = p.vx;
      slot.vz = p.vz;
      slot.vol = p.vol;
      slot.mat = p.mat;
    });
    const { bucket, pour } = saved;
    if (excavator && valid(bucket)) {
      excavator.spillPoint = new Vector3(bucket.x, bucket.y, bucket.z);
      excavator.spillVx = bucket.vx;
      excavator.spillVz = bucket.vz;
      excavator.spillMat = bucket.mat;
      excavator.spillAcc = bucket.vol;
    }
    if (mixer && valid(pour, true) && Number.isFinite(pour.vy)) {
      const { x, y, z, vx, vy, vz } = pour;
      Object.assign(mixer._discharge, { x, y, z, vx, vy, vz, age: 0 });
      mixer.pourAcc = pour.vol;
    }
    if (!Array.isArray(saved.packets)) return;
    for (const p of saved.packets) {
      // The final pool entry is reserved for immediate overflow deposits.
      if (dirt.packetCount >= dirt.packets.length - 1) break;
      // Before source tags, only truck packets were saved.
      const source = p?.source === undefined || p.source === 'truck' ? truck :
        p.source === 'excavator' ? excavator : p.source === 'mixer' ? mixer : null;
      if (!source || !valid(p, source === mixer) || !Number.isFinite(p.vy) || !Number.isFinite(p.age)) continue;
      dirt.emit(p.x, p.y, p.z, p.vx, p.vy, p.vz, p.vol, p.mat, source);
      const packet = dirt.packets[dirt.packetCount - 1];
      packet.age = p.age;
      if (source === mixer && p.pending > 0 && p.pending < 1 / 60) packet.pending = p.pending;
    }
  }

  write() {
    const g = this.game;
    if (!g.jobs) return;
    this.timer = 0;
    this.urgent = false;
    return this.store({
      v: 1,
      t: Date.now(),
      jobs: g.jobs.serialize(),
      truckSoil: this.truckSoil(),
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
    });
  }

  // Returns false when no store took the save: the progress stays dirty for the next retry, and
  // the page must not be reloaded.
  store(data) {
    try {
      if (this.game.sdk.setItem(KEY, JSON.stringify({ ...data, base: this.base }))) this.base = data.t;
    } catch (e) {
      if (!this.failing) console.warn('save failed, will retry', e);
      this.dirty = this.failing = true;
      return false;
    }
    this.dirty = this.failing = false;
    return true;
  }

  clear() {
    this.game.sdk.removeItem(KEY);
  }
}
