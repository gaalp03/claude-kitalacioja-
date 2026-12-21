// Szintetizált hangok (nincs külső fájl): ütés, háló, homok, síp, közönség, hullámok, tűzijáték
import * as THREE from 'three';

function makeBuffer(ctx, seconds, fn) {
  const sr = ctx.sampleRate;
  const len = Math.max(1, Math.floor(seconds * sr));
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  let state = { lp: 0, lp2: 0, hp: 0, prev: 0, b0: 0, b1: 0, b2: 0 };
  for (let i = 0; i < len; i++) d[i] = fn(i / sr, i, state, sr);
  // normalizálás
  let peak = 0;
  for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
  if (peak > 0) for (let i = 0; i < len; i++) d[i] /= peak;
  return buf;
}

const rnd = () => Math.random() * 2 - 1;

export class GameAudio {
  constructor(camera) {
    this.camera = camera;
    this.enabled = true;
    this.ready = false;
    this.listener = null;
    this.pool = [];
    this.poolIdx = 0;
  }

  /** Felhasználói interakció után kell hívni (böngésző szabály). */
  init(scene) {
    if (this.ready) {
      if (this.listener.context.state === 'suspended') this.listener.context.resume();
      return;
    }
    this.listener = new THREE.AudioListener();
    this.camera.add(this.listener);
    const ctx = this.listener.context;
    this.buffers = {
      bump: makeBuffer(ctx, 0.22, (t, i, s) => {
        const env = Math.exp(-t * 38);
        s.lp += (rnd() - s.lp) * 0.18;
        return (Math.sin(2 * Math.PI * 95 * t) * 0.9 + s.lp * 1.4) * env;
      }),
      hit: makeBuffer(ctx, 0.25, (t, i, s) => {
        const env = Math.exp(-t * 30);
        const n = rnd();
        s.hp = n - s.prev; s.prev = n;
        s.lp += (n - s.lp) * 0.35;
        return (s.lp * 1.2 + s.hp * 0.25 + Math.sin(2 * Math.PI * 160 * t) * 0.6) * env;
      }),
      spike: makeBuffer(ctx, 0.3, (t, i, s) => {
        const env = Math.exp(-t * 22);
        const n = rnd();
        s.hp = n - s.prev; s.prev = n;
        s.lp += (n - s.lp) * 0.5;
        return (s.lp * 1.3 + s.hp * 0.6 + Math.sin(2 * Math.PI * 210 * t) * 0.5) * env;
      }),
      net: makeBuffer(ctx, 0.45, (t, i, s) => {
        const env = Math.exp(-t * 8) * (1 - Math.exp(-t * 200));
        s.lp += (rnd() - s.lp) * 0.25;
        s.hp = s.lp - s.lp2; s.lp2 = s.lp;
        return s.hp * env * (0.7 + 0.3 * Math.sin(t * 90));
      }),
      sand: makeBuffer(ctx, 0.35, (t, i, s) => {
        const env = Math.exp(-t * 16);
        s.lp += (rnd() - s.lp) * 0.08;
        s.lp2 += (rnd() - s.lp2) * 0.6;
        return (s.lp * 1.5 + s.lp2 * 0.25 * Math.exp(-t * 6) + Math.sin(2 * Math.PI * 70 * t) * 0.4) * env;
      }),
      whistle: makeBuffer(ctx, 0.75, (t) => {
        const env = Math.min(1, t * 40) * Math.min(1, (0.75 - t) * 12);
        const trill = 1 + 0.5 * Math.sign(Math.sin(2 * Math.PI * 28 * t));
        const f = 2950 + 90 * Math.sin(2 * Math.PI * 28 * t);
        return Math.sin(2 * Math.PI * f * t) * env * (0.6 + 0.4 * trill) + rnd() * 0.05 * env;
      }),
      cheer: makeBuffer(ctx, 2.6, (t, i, s) => {
        const env = Math.min(1, t * 3) * Math.exp(-Math.max(0, t - 0.8) * 1.4);
        s.lp += (rnd() - s.lp) * 0.12;
        s.hp = s.lp - s.lp2; s.lp2 = s.lp;
        const mod = 0.6 + 0.4 * Math.sin(t * 23 + Math.sin(t * 7) * 3) * Math.sin(t * 13.3);
        const claps = Math.max(0, Math.sin(t * 61) * Math.sin(t * 47.3) - 0.6) * rnd() * 3;
        return (s.hp * 1.5 * mod + claps * 0.3) * env;
      }),
      groan: makeBuffer(ctx, 1.4, (t, i, s) => {
        const env = Math.min(1, t * 5) * Math.exp(-t * 1.8);
        s.lp += (rnd() - s.lp) * 0.05;
        const f = 180 - t * 60;
        return (s.lp * 1.2 + Math.sin(2 * Math.PI * f * t) * 0.15 + Math.sin(2 * Math.PI * f * 1.5 * t) * 0.1) * env;
      }),
      boom: makeBuffer(ctx, 2.4, (t, i, s) => {
        // távoli tűzijáték: tompa dörrenés + morajlás + sercegés
        const thump = Math.sin(2 * Math.PI * (58 - t * 22) * t) * Math.exp(-t * 7) * Math.min(1, t * 300);
        s.lp += (rnd() - s.lp) * 0.06;
        s.lp2 += (s.lp - s.lp2) * 0.2;
        const rumble = s.lp2 * 3.2 * Math.exp(-t * 2.4) * Math.min(1, t * 60);
        if (t > 0.3 && Math.random() < 0.0018 * Math.exp(-(t - 0.3) * 1.1)) s.b0 = 50 + Math.random() * 140;
        let cr = 0;
        if (s.b0 > 0) { s.b0--; cr = rnd() * 0.8; }
        return thump * 1.2 + rumble + cr;
      }),
      click: makeBuffer(ctx, 0.06, (t) => Math.sin(2 * Math.PI * 1400 * t) * Math.exp(-t * 90)),
      whoosh: makeBuffer(ctx, 0.35, (t, i, s) => {
        const env = Math.sin(Math.PI * Math.min(1, t / 0.35));
        s.lp += (rnd() - s.lp) * (0.05 + t * 0.6);
        return s.lp * env;
      }),
      waves: makeBuffer(ctx, 9.0, (t, i, s) => {
        // hullámzás – loopolható (sin periódus illeszkedik a 9 mp-hez)
        s.lp += (rnd() - s.lp) * 0.04;
        s.lp2 += (s.lp - s.lp2) * 0.3;
        const swell = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin((2 * Math.PI * t) / 4.5), 2);
        return s.lp2 * swell;
      }),
    };
    for (let i = 0; i < 6; i++) {
      const holder = new THREE.Object3D();
      const pa = new THREE.PositionalAudio(this.listener);
      pa.setRefDistance(2.5);
      pa.setRolloffFactor(1.2);
      holder.add(pa);
      scene.add(holder);
      this.pool.push({ holder, pa });
    }
    // háttér: tenger
    this.ambient = new THREE.Audio(this.listener);
    this.ambient.setBuffer(this.buffers.waves);
    this.ambient.setLoop(true);
    this.ambient.setVolume(0.16);
    if (this.enabled) this.ambient.play();
    this.ready = true;
  }

  setEnabled(on) {
    this.enabled = on;
    if (!this.ready) return;
    if (on) { if (!this.ambient.isPlaying) this.ambient.play(); }
    else if (this.ambient.isPlaying) this.ambient.stop();
  }

  play(name, position = null, volume = 1, rate = 1) {
    if (!this.ready || !this.enabled) return;
    const buf = this.buffers[name];
    if (!buf) return;
    if (!position) {
      const a = new THREE.Audio(this.listener);
      a.setBuffer(buf);
      a.setVolume(volume);
      a.setPlaybackRate(rate);
      a.play();
      a.source.onended = () => { a.disconnect(); };
      return;
    }
    const slot = this.pool[this.poolIdx];
    this.poolIdx = (this.poolIdx + 1) % this.pool.length;
    if (slot.pa.isPlaying) slot.pa.stop();
    slot.holder.position.copy(position);
    slot.holder.updateMatrixWorld();
    slot.pa.setBuffer(buf);
    slot.pa.setVolume(volume);
    slot.pa.setPlaybackRate(rate);
    slot.pa.play();
  }
}
