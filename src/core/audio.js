import { listen, later } from './session.js';
// Web Audio mixer: buses, positional one-shots, per-machine sound (engine RPM layers, hydraulics,
// tracks, dirt, concrete, reverse beeper), ambience and a streamed music playlist.
import * as THREE from 'three';
import { clamp } from './util.js';

const BASE = 'assets/audio/';
const VARIANTS = {
  dig: ['dig_0', 'dig_1', 'dig_2', 'dig_3'],
  dirtThud: ['dirt_drop_0', 'dirt_drop_1'],
  rockslide: ['rockslide_0', 'rockslide_1', 'rockslide_2'],
  chain: ['chain_0', 'chain_1'],
  panelDown: ['panel_down', 'panel_down_1'],
  step_grass: ['step_grass_0', 'step_grass_1', 'step_grass_2', 'step_grass_3'],
  step_concrete: ['step_concrete_0', 'step_concrete_1', 'step_concrete_2', 'step_concrete_3'],
  step_dirt: ['step_dirt_0', 'step_dirt_1', 'step_dirt_2', 'step_dirt_3'],
};
const ALIAS = {
  engineStart: 'engine_start', engineStop: 'engine_stop', bump: 'bump', clunk: 'clunk', bucketThud: 'bucket_thud', lever: 'lever',
  outrigger: 'hydraulic_hit', placed: 'placed', perfect: 'perfect', stageDone: 'stage_done', cash: 'cash', cashBig: 'cash_big',
  fanfare: 'fanfare', confetti: 'confetti', horn: 'horn', airBrake: 'air_brake', door: 'door',
};
const LOOPS = ['engine_idle', 'engine_load', 'tracks', 'machine_work', 'hydraulic', 'tip_hydraulic', 'dirt_pour', 'mixer_drum', 'concrete_pour', 'winch'];
const FIRST = [...LOOPS, 'engine_start', 'engine_stop', 'bump', 'clunk', 'bucket_thud', 'lever', 'cash', 'door', ...VARIANTS.dig, ...VARIANTS.dirtThud, ...VARIANTS.step_grass, ...VARIANTS.step_dirt, ...VARIANTS.step_concrete];
const LATER = ['air_brake', 'horn', 'hydraulic_hit', 'placed', 'perfect', 'stage_done', 'cash_big', 'fanfare', 'confetti', ...VARIANTS.rockslide, ...VARIANTS.chain, ...VARIANTS.panelDown, 'amb_birds', 'amb_site'];
const MUSIC = ['music_construction', 'music_funshine', 'music_keep_moving'];

export class AudioSystem {
  constructor() {
    this.ctx = null;
    this.buffers = {};
    this.pending = {};
    this.settings = { master: 0.85, sfx: 1, music: 0.45 };
    this.sdkMuted = false;
    this.adMuted = false;
    this.voices = new Map();
    this._f = new THREE.Vector3();
    this._u = new THREE.Vector3();
    this.lastStep = 0;
    this.musicIndex = Math.floor(Math.random() * MUSIC.length);
  }

  // Must run inside a user gesture the first time.
  unlock() {
    if (this.suspended || this.adMuted) return;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC({ latencyHint: 'interactive' });
      const c = this.ctx;
      this.master = c.createGain();
      this.master.connect(c.destination);
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 3;
      comp.connect(this.master);
      this.sfx = c.createGain();
      this.sfx.connect(comp);
      this.ui = c.createGain();
      this.ui.connect(this.master);
      this.amb = c.createGain();
      this.amb.gain.value = 0.9;
      this.amb.connect(this.sfx);
      this.musicBus = c.createGain();
      this.musicBus.connect(this.master);
      this.applyVolumes();
      this.loadAll(FIRST).then(() => this.loadAll(LATER)).then(() => this.startAmbience());
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    if (!this.musicStarted && this.settings.music > 0) this.startMusic();
  }

  get ready() {
    return !!this.ctx;
  }

  get muted() {
    return this.suspended || this.sdkMuted || this.adMuted || this.settings.master <= 0;
  }

  applyVolumes() {
    if (!this.ctx) return;
    const muted = this.muted;
    const t = this.ctx.currentTime;
    if (muted) this.master.gain.setValueAtTime(0, t);
    else this.master.gain.setTargetAtTime(this.settings.master, t, 0.05);
    this.sfx.gain.setTargetAtTime(this.settings.sfx, t, 0.05);
    this.ui.gain.setTargetAtTime(this.settings.sfx * 0.8, t, 0.05);
    this.musicBus.gain.setTargetAtTime(this.settings.music * 0.5, t, 0.2);
    if (this.musicEl) {
      if (muted || this.settings.music <= 0) this.musicEl.pause();
      else if (this.musicStarted) {
        if (this.musicEl.src) this.musicEl.play().catch(() => {});
        else this.playTrack();
      }
    }
  }

  async loadAll(names) {
    await Promise.all(names.map((n) => this.loadBuffer(n)));
  }

  loadBuffer(name) {
    if (this.buffers[name]) return Promise.resolve(this.buffers[name]);
    if (this.pending[name]) return this.pending[name];
    const ext = LOOPS.includes(name) ? '.wav' : '.mp3';
    const p = fetch(BASE + name + ext)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(name))))
      .then((ab) => new Promise((res, rej) => this.ctx.decodeAudioData(ab, res, rej)))
      .then((buf) => {
        this.buffers[name] = buf;
        // mp3 loops: skip encoder padding at both ends; one-shots start at the first sound
        if (ext === '.mp3') {
          buf._trim = trimBounds(buf);
          buf._lead = leadIn(buf);
        }
        return buf;
      })
      .catch(() => null);
    this.pending[name] = p;
    return p;
  }

  resolve(key) {
    if (VARIANTS[key]) {
      const v = VARIANTS[key];
      return v[Math.floor(Math.random() * v.length)];
    }
    return ALIAS[key] || key;
  }

  panner(pos) {
    const p = this.ctx.createPanner();
    p.panningModel = 'equalpower';
    p.distanceModel = 'inverse';
    p.refDistance = 7;
    p.rolloffFactor = 1.1;
    p.maxDistance = 400;
    if (pos) setPannerPos(p, pos);
    return p;
  }

  play(key, opts = {}) {
    if (!this.ctx) return null;
    if (UI_SYNTH[key]) return this.synth(key, opts.volume ?? 1);
    const name = this.resolve(key);
    const buf = this.buffers[name];
    if (!buf) {
      if (!this.pending[name]) this.loadBuffer(name);
      return null;
    }
    const c = this.ctx;
    const src = c.createBufferSource();
    src.buffer = buf;
    const rate = (opts.rate || 1) * (opts.vary === false ? 1 : 0.94 + Math.random() * 0.12);
    src.playbackRate.value = rate;
    const g = c.createGain();
    const vol = opts.volume ?? 1;
    // a few milliseconds of fade at both ends: recordings that start or stop on a non-zero
    // sample (or sit on a DC offset) otherwise click
    const t0 = c.currentTime;
    const off = buf._lead || 0;
    const dur = Math.max(0.02, (buf.duration - off) / rate);
    const att = Math.min(0.006, dur * 0.2), rel = Math.min(0.04, dur * 0.3);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + att);
    g.gain.setValueAtTime(vol, t0 + Math.max(att, dur - rel));
    g.gain.linearRampToValueAtTime(0, t0 + dur);
    src.connect(g);
    const isUi = key === 'cash' || key === 'cashBig' || key === 'placed' || key === 'perfect' || key === 'stageDone' || key === 'fanfare' || key === 'confetti';
    if (opts.pos && !isUi) {
      const p = this.panner(opts.pos);
      g.connect(p);
      p.connect(this.sfx);
    } else g.connect(isUi ? this.ui : this.sfx);
    src.start(t0, off);
    src.stop(t0 + dur + 0.01);
    return src;
  }

  // Interface sounds made on the spot: soft, short and clean (no file, no clicks).
  synth(key, volume = 1) {
    const c = this.ctx;
    const def = UI_SYNTH[key];
    const t0 = c.currentTime + 0.005;
    const out = c.createGain();
    out.gain.value = volume * def.vol;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = def.lp || 5000;
    lp.Q.value = 0.4;
    out.connect(lp);
    lp.connect(this.ui);
    let end = t0;
    for (const n of def.notes) {
      const o = c.createOscillator();
      o.type = n.type || 'sine';
      const s = t0 + (n.at || 0);
      o.frequency.setValueAtTime(n.f, s);
      if (n.f2) o.frequency.exponentialRampToValueAtTime(n.f2, s + (n.glide || n.d * 0.6));
      const g = c.createGain();
      const peak = n.g ?? 1;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.linearRampToValueAtTime(peak, s + (n.a || 0.004));
      g.gain.exponentialRampToValueAtTime(0.0001, s + n.d);
      o.connect(g);
      g.connect(out);
      o.start(s);
      o.stop(s + n.d + 0.02);
      end = Math.max(end, s + n.d + 0.03);
    }
    later(() => { try { out.disconnect(); lp.disconnect(); } catch (_) { /* gone */ } }, (end - c.currentTime) * 1000 + 50);
    return null;
  }

  footstep(surface, vol, pos) {
    const now = performance.now();
    if (now - this.lastStep < 120) return;
    this.lastStep = now;
    const key = surface === 'grass' ? 'step_grass' : surface === 'concrete' ? 'step_concrete' : 'step_dirt';
    this.play(key, { pos, volume: (surface === 'grass' ? 0.3 : 0.4) * vol });
  }

  // A continuously playing loop whose volume/rate the game drives every frame.
  makeLoop(name, bus, pos = null) {
    const c = this.ctx;
    const buf = this.buffers[name];
    if (!buf) {
      this.loadBuffer(name);
      return null;
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    if (buf._trim) {
      src.loopStart = buf._trim[0];
      src.loopEnd = buf._trim[1];
    }
    const g = c.createGain();
    g.gain.value = 0;
    src.connect(g);
    let out = g;
    let pan = null;
    if (pos) {
      pan = this.panner(pos);
      g.connect(pan);
      out = pan;
    }
    out.connect(bus || this.sfx);
    src.start(0, Math.random() * buf.duration * 0.9);
    return { src, g, pan, vol: 0 };
  }

  // ---------- per-machine sound ----------
  machineVoice(v) {
    let voice = this.voices.get(v);
    if (!voice) {
      voice = { loops: {}, beep: null, beepPhase: 0, digT: 0, wasMoving: false, wasTip: false };
      this.voices.set(v, voice);
    }
    return voice;
  }

  setLoop(voice, name, vol, rate, pos, active) {
    let l = voice.loops[name];
    if (vol < 0.002 && (!l || l.vol < 0.002)) {
      if (l && !l.stopped && this.ctx.currentTime - (l.silentSince || 0) > 1.5) {
        try { l.src.stop(); } catch (_) { /* ignore */ }
        l.stopped = true;
        delete voice.loops[name];
      } else if (l && !l.silentSince) l.silentSince = this.ctx.currentTime;
      if (l) l.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      return;
    }
    if (!l) {
      l = this.makeLoop(name, this.sfx, pos);
      if (!l) return;
      voice.loops[name] = l;
    }
    l.silentSince = 0;
    l.vol = vol;
    const t = this.ctx.currentTime;
    l.g.gain.setTargetAtTime(vol, t, 0.06);
    l.src.playbackRate.setTargetAtTime(rate, t, 0.05);
    if (l.pan && pos) setPannerPos(l.pan, pos);
  }

  updateMachine(v, isActive, cabView) {
    if (!this.ctx) return;
    const voice = this.machineVoice(v);
    const pos = v.pos;
    const near = isActive ? 1.25 : 1;
    const rpm = v.rpm || 0;
    const on = v.engineOn && rpm > 200;
    const r = clamp((rpm - 750) / 1300, 0, 1.4);
    const load = v.engineLoad || 0;
    // engine: idle layer pitched with rpm, rough load layer fading in under effort
    this.setLoop(voice, 'engine_idle', on ? (0.42 - load * 0.15) * near : 0, 0.88 + r * 1.15, pos, isActive);
    this.setLoop(voice, 'engine_load', on ? (0.06 + load * 0.38 + r * 0.12) * near : 0, 0.78 + r * 0.75, pos, isActive);
    const type = v.type;
    if (type === 'excavator') {
      const ts = Math.abs(v.trackL || 0) + Math.abs(v.trackR || 0);
      this.setLoop(voice, 'tracks', on ? clamp(ts * 0.35, 0, 0.6) : 0, 0.8 + clamp(ts * 0.15, 0, 0.5), pos, isActive);
      const hd = v.hydraulicDemand || 0;
      this.setLoop(voice, 'hydraulic', on ? clamp(hd * 0.3, 0, 0.42) : 0, 0.85 + clamp(hd * 0.25, 0, 0.5), pos, isActive);
      this.setLoop(voice, 'dirt_pour', clamp((v.spillRate || 0) * 0.5, 0, 0.75), 0.9, pos, isActive);
      voice.digT -= 1 / 60;
      if ((v.digRate || 0) > 0.08 && voice.digT <= 0) {
        voice.digT = 0.28 + Math.random() * 0.25;
        this.play('dig', { pos: v.lastTeeth || pos, volume: clamp(v.digRate * 0.6, 0.25, 0.9) });
      }
    } else if (type === 'truck') {
      this.setLoop(voice, 'tip_hydraulic', v.tipMoving ? 0.35 : 0, 1, pos, isActive);
      this.setLoop(voice, 'dirt_pour', clamp((v.outRate || 0) * 0.35, 0, 0.8), 0.85, pos, isActive);
      if ((v.outRate || 0) > 0.5 && !voice.slid) {
        voice.slid = true;
        this.play('rockslide', { pos, volume: 0.8 });
      }
      if ((v.outRate || 0) < 0.05) voice.slid = false;
    } else if (type === 'mixer') {
      this.setLoop(voice, 'mixer_drum', on ? clamp(Math.abs(v.drumSpeed || 0) * 0.25, 0, 0.5) : 0, 0.8 + clamp(Math.abs(v.drumSpeed || 0) * 0.12, 0, 0.4), pos, isActive);
      this.setLoop(voice, 'concrete_pour', clamp((v.pour || 0) * 0.6, 0, 0.6), 1, pos, isActive);
      this.setLoop(voice, 'dirt_pour', v.loading ? 0.35 : 0, 0.7, pos, isActive);
    } else if (type === 'crane') {
      const vv = v.vel || {};
      this.setLoop(voice, 'winch', on ? clamp(Math.abs(vv.rope || 0) * 0.25, 0, 0.45) : 0, 0.85 + clamp(Math.abs(vv.rope || 0) * 0.1, 0, 0.3), pos, isActive);
      this.setLoop(voice, 'hydraulic', on ? clamp((v.hydraulicDemand || 0) * 0.25, 0, 0.35) : 0, 0.8, pos, isActive);
    }
    // air brake when a truck comes to a stop
    const moving = Math.abs(v.speed) > 1.5;
    if (voice.wasMoving && Math.abs(v.speed) < 0.05 && v.type !== 'excavator') this.play('airBrake', { pos, volume: 0.5 });
    if (moving) voice.wasMoving = true;
    else if (Math.abs(v.speed) < 0.05) voice.wasMoving = false;
    // reverse beeper
    const rev = v.speed < -0.15 && v.type !== 'excavator';
    this.updateBeeper(voice, rev && on, pos);
  }

  updateBeeper(voice, on, pos) {
    const c = this.ctx;
    if (on && !voice.beep) {
      const osc = c.createOscillator();
      osc.type = 'square';
      osc.frequency.value = 1180;
      const f = c.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1180;
      f.Q.value = 2;
      const g = c.createGain();
      g.gain.value = 0;
      const p = this.panner(pos);
      osc.connect(f);
      f.connect(g);
      g.connect(p);
      p.connect(this.sfx);
      osc.start();
      // gate: 0.45 s on, 0.4 s off
      const t0 = c.currentTime + 0.05;
      for (let i = 0; i < 400; i++) {
        g.gain.setValueAtTime(0.16, t0 + i * 0.85);
        g.gain.setValueAtTime(0, t0 + i * 0.85 + 0.45);
      }
      voice.beep = { osc, g, p };
    } else if (!on && voice.beep) {
      const b = voice.beep;
      b.g.gain.cancelScheduledValues(c.currentTime);
      b.g.gain.setValueAtTime(0, c.currentTime);
      try { b.osc.stop(c.currentTime + 0.05); } catch (_) { /* ignore */ }
      voice.beep = null;
    }
    if (voice.beep && pos) setPannerPos(voice.beep.p, pos);
  }

  // ---------- ambience & music ----------
  startAmbience() {
    if (this.ambStarted || !this.ctx) return;
    const birds = this.makeLoop('amb_birds', this.amb);
    const site = this.makeLoop('amb_site', this.amb);
    if (!birds && !site) return;
    this.ambStarted = true;
    const t = this.ctx.currentTime;
    if (birds) birds.g.gain.setTargetAtTime(0.5, t, 1.5);
    if (site) site.g.gain.setTargetAtTime(0.22, t, 2);
  }

  startMusic() {
    if (!this.ctx) return;
    this.musicStarted = true;
    if (!this.musicEl) {
      const el = new Audio();
      el.preload = 'auto';
      el.crossOrigin = 'anonymous';
      listen(el, 'ended', () => {
        this.musicIndex = (this.musicIndex + 1) % MUSIC.length;
        // a short breather between tracks
        later(() => this.playTrack(), 12000);
      });
      this.musicEl = el;
      try {
        const node = this.ctx.createMediaElementSource(el);
        node.connect(this.musicBus);
      } catch (_) {
        el.volume = this.settings.music * 0.5;
      }
    }
    this.playTrack();
  }

  dispose() {
    this.disposed = true;
    this.musicEl?.pause();
    for (const url of Object.values(this.musicBlobs || {})) URL.revokeObjectURL(url);
    this.ctx?.close().catch(() => {});
  }

  playTrack() {
    if (!this.musicEl || this.settings.music <= 0 || this.muted) return;
    const name = MUSIC[this.musicIndex];
    const el = this.musicEl;
    // fetched as a blob: works on any host, including sandboxed frames that block media URLs
    this.musicBlobs = this.musicBlobs || {};
    const start = (url) => {
      el.src = url;
      el.play().catch(() => {});
    };
    if (this.musicBlobs[name]) return start(this.musicBlobs[name]);
    fetch(BASE + name + '.mp3')
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(name))))
      .then((b) => {
        if (this.disposed || this.musicBlobs[name]) return;
        const url = URL.createObjectURL(b);
        this.musicBlobs[name] = url;
        if (!this.muted && this.settings.music > 0) start(url);
      })
      .catch(() => {});
  }

  update(camera) {
    if (!this.ctx) return;
    const L = this.ctx.listener;
    const p = camera.position;
    const f = this._f.set(0, 0, -1).applyQuaternion(camera.quaternion);
    const u = this._u.set(0, 1, 0).applyQuaternion(camera.quaternion);
    if (L.positionX) {
      const t = this.ctx.currentTime;
      L.positionX.setTargetAtTime(p.x, t, 0.02);
      L.positionY.setTargetAtTime(p.y, t, 0.02);
      L.positionZ.setTargetAtTime(p.z, t, 0.02);
      L.forwardX.setTargetAtTime(f.x, t, 0.02);
      L.forwardY.setTargetAtTime(f.y, t, 0.02);
      L.forwardZ.setTargetAtTime(f.z, t, 0.02);
      L.upX.setTargetAtTime(u.x, t, 0.02);
      L.upY.setTargetAtTime(u.y, t, 0.02);
      L.upZ.setTargetAtTime(u.z, t, 0.02);
    } else {
      L.setPosition(p.x, p.y, p.z);
      L.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z);
    }
  }

  suspend() {
    this.suspended = true;
    this.applyVolumes();
    if (this.ctx) this.ctx.suspend().catch(() => {});
  }
  resume() {
    this.suspended = false;
    this.applyVolumes();
    if (this.ctx) this.ctx.resume().catch(() => {});
  }
}

function setPannerPos(p, pos) {
  if (p.positionX) {
    const t = p.context.currentTime;
    p.positionX.setTargetAtTime(pos.x, t, 0.03);
    p.positionY.setTargetAtTime(pos.y + 1, t, 0.03);
    p.positionZ.setTargetAtTime(pos.z, t, 0.03);
  } else p.setPosition(pos.x, pos.y + 1, pos.z);
}

// first audible sample (minus 2 ms), so short sounds react instantly
function leadIn(buf) {
  const d = buf.getChannelData(0);
  const n = Math.min(d.length, Math.floor(buf.sampleRate * 0.15));
  for (let i = 0; i < n; i++) if (Math.abs(d[i]) > 0.004) return Math.max(0, i / buf.sampleRate - 0.002);
  return 0;
}

// interface sounds: notes { f: Hz, f2: glide target, d: decay s, at: start s, type, g: level }
const UI_SYNTH = {
  uiClick: { vol: 0.22, lp: 3200, notes: [{ f: 620, f2: 420, glide: 0.05, d: 0.09, g: 1 }, { f: 1240, f2: 840, glide: 0.04, d: 0.05, g: 0.25 }] },
  uiTick: { vol: 0.1, lp: 4000, notes: [{ f: 1050, d: 0.06, g: 1 }] },
  uiOpen: { vol: 0.16, lp: 2600, notes: [{ f: 330, f2: 520, glide: 0.09, d: 0.2, type: 'triangle' }, { f: 660, f2: 1040, glide: 0.09, d: 0.14, g: 0.2 }] },
  uiClose: { vol: 0.13, lp: 2400, notes: [{ f: 520, f2: 330, glide: 0.09, d: 0.18, type: 'triangle' }] },
  uiConfirm: { vol: 0.17, lp: 4500, notes: [{ f: 659.3, d: 0.35, type: 'triangle' }, { f: 987.8, d: 0.5, at: 0.075, type: 'triangle' }, { f: 1975.5, d: 0.3, at: 0.075, g: 0.12 }] },
  uiError: { vol: 0.12, lp: 900, notes: [{ f: 196, d: 0.11, type: 'square', g: 0.7 }, { f: 185, d: 0.13, at: 0.12, type: 'square', g: 0.7 }] },
};

function trimBounds(buf) {
  const d = buf.getChannelData(0);
  const th = 1e-4;
  let a = 0, b = d.length - 1;
  while (a < d.length && Math.abs(d[a]) < th) a++;
  while (b > a && Math.abs(d[b]) < th) b--;
  return [a / buf.sampleRate, (b + 1) / buf.sampleRate];
}
