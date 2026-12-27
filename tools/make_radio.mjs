// Composes and renders the music of the machine radio: original pieces for this game, played by small
// synthesised bands (no samples, no recordings). Notes, chords and arrangements are all below.
//   node tools/make_radio.mjs [id ...]     needs ffmpeg with libmp3lame, writes assets/audio/radio_*.mp3
// The noise is seeded, so the same source always gives the same music.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SR = 32000;
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'audio');
const TAU = Math.PI * 2;

let seed = 1;
const rnd = () => { // mulberry32
  seed = (seed + 0x6D2B79F5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rnd() * 2 - 1;

// ---------- notes and chords ----------
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const pc = (s) => STEP[s[0]] + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0);
const midi = (s) => pc(s) + 12 * (+s.slice(-1) + 1);
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const KINDS = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 9: [0, 4, 10, 14], m9: [0, 3, 10, 14], m7b5: [0, 3, 6, 10] };
function chord(name) {
  const [, root, kind] = /^([A-G][#b]?)(.*)$/.exec(name);
  return { root: (pc(root) + 12) % 12, notes: KINDS[kind].map((i) => (pc(root) + 12 + i) % 12), fifth: kind === 'm7b5' ? 6 : 7 };
}
// "D5:2 r:1" -> [{ at, len, m }], in eighths
function line(text) {
  const out = [];
  let at = 0;
  for (const w of text.replaceAll('|', ' ').trim().split(/\s+/)) {
    const [n, l] = w.split(':');
    if (n !== 'r') out.push({ at, len: +l, m: midi(n) });
    at += +l;
  }
  if (at % 64) throw new Error(`the line is ${at} eighths long: ${text}`);
  return out;
}
const near = (cls, around) => { let m = around - 6 + (((cls - around + 6) % 12) + 12) % 12; return m; };
// a second voice: the next chord note at least a minor third below the tune
function below(m, ch, least = 3) {
  for (let k = m - least; ; k--) if (ch.notes.includes(((k % 12) + 12) % 12)) return k;
}

// ---------- the desk ----------
class Mix {
  constructor(seconds) {
    this.n = Math.ceil(seconds * SR);
    this.l = new Float32Array(this.n);
    this.r = new Float32Array(this.n);
    this.wet = new Float32Array(this.n);
  }
  // add a mono voice: gain, pan (-1 left .. 1 right), share sent to the room
  add(buf, t, g, pan = 0, send = 0.15) {
    const o = Math.max(0, Math.round(t * SR)), a = (pan + 1) * Math.PI / 4, gl = g * Math.cos(a), gr = g * Math.sin(a), gs = g * send;
    const n = Math.min(buf.length, this.n - o);
    for (let i = 0; i < n; i++) {
      const v = buf[i];
      this.l[o + i] += v * gl;
      this.r[o + i] += v * gr;
      this.wet[o + i] += v * gs;
    }
  }
  // small room: four damped combs per side into two allpasses
  room(size, decay) {
    const side = (out, spread) => {
      const sum = new Float32Array(this.n);
      for (const ms of [29.7, 37.1, 41.1, 43.7]) {
        const d = Math.round((ms * size + spread) * SR / 1000), line = new Float32Array(d), fb = 10 ** (-3 * d / SR / decay);
        let k = 0, lp = 0;
        for (let i = 0; i < this.n; i++) {
          const y = line[k];
          lp += (y - lp) * 0.45;
          line[k] = this.wet[i] + lp * fb;
          sum[i] += y * 0.25;
          if (++k === d) k = 0;
        }
      }
      for (const ms of [5, 1.7]) {
        const d = Math.round((ms + spread * 0.1) * SR / 1000), line = new Float32Array(d);
        let k = 0;
        for (let i = 0; i < this.n; i++) {
          const y = line[k], x = sum[i] + y * 0.6;
          sum[i] = y - x * 0.6;
          line[k] = x;
          if (++k === d) k = 0;
        }
      }
      for (let i = 0; i < this.n; i++) out[i] += sum[i];
    };
    side(this.l, 0);
    side(this.r, 0.73);
  }
  // even level, soft ceiling, 16 bit stereo
  pcm() {
    let e = 0;
    for (let i = 0; i < this.n; i++) e += this.l[i] ** 2 + this.r[i] ** 2;
    const g = 0.17 / Math.sqrt(e / this.n / 2), out = new Int16Array(this.n * 2);
    for (const [c, x] of [this.l, this.r].entries()) {
      let hp = 0;
      for (let i = 0; i < this.n; i++) {
        hp += (x[i] - hp) * 0.006; // nothing below 30 Hz
        out[i * 2 + c] = Math.tanh((x[i] - hp) * g * 1.1) / 1.1 * 32000;
      }
    }
    return out;
  }
}

// ---------- instruments: each returns a mono buffer ----------
const memo = new Map();
const once = (key, make) => { if (!memo.has(key)) memo.set(key, make()); return memo.get(key); };
const buffer = (s) => new Float32Array(Math.ceil(s * SR));

// saw without aliasing edges
function blep(p, dp) {
  let v = 2 * p - 1;
  if (p < dp) { const x = p / dp; v -= x + x - x * x - 1; }
  else if (p > 1 - dp) { const x = (p - 1) / dp; v -= x * x + x + x + 1; }
  return v;
}

// A horn section: three players slightly apart, sliding into the note, brighter the harder they blow.
function brass(m, len, { bright = 7, attack = 0.028, vib = 0, players = 3, formant = 1300 } = {}) {
  const f = hz(m), out = buffer(len + 0.12), ph = [], det = [], n = out.length;
  for (let k = 0; k < players; k++) { ph.push(rnd()); det.push(2 ** ((k - (players - 1) / 2) * 7 / 1200)); }
  let a = 0, b = 0, c = 0, bp1 = 0, bp2 = 0, air = 0;
  const fq = 2 * Math.sin(Math.PI * formant / SR);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.min(1, t / attack) * (t > len ? Math.max(0, 1 - (t - len) / 0.11) ** 1.5 : 1) * (0.72 + 0.28 * Math.exp(-t * 6));
    const slide = 1 - 0.035 * Math.exp(-t * 55), wob = 1 + vib * Math.min(1, Math.max(0, t - 0.18) * 5) * Math.sin(TAU * 5.4 * t);
    let x = 0;
    for (let k = 0; k < players; k++) {
      const dp = f * det[k] * slide * wob / SR;
      ph[k] = (ph[k] + dp) % 1;
      x += blep(ph[k], dp);
    }
    x = x / players + noise() * 0.05 * Math.exp(-t * 18);
    // three gentle poles that open with the breath
    const cut = 1 - Math.exp(-TAU * Math.min(9000, f * (1 + bright * env * env) + 200) / SR);
    a += (x - a) * cut; b += (a - b) * cut; c += (b - c) * cut;
    bp1 += fq * bp2; bp2 += fq * (c - bp1 - 0.7 * bp2);
    air = Math.tanh((c + bp2 * 0.7) * 1.7);
    out[i] = air * env * 0.62;
  }
  return out;
}

// Plucked string (Karplus-Strong): body = share of the bright attack, ring = seconds
function pluck(m, len, { bright = 0.5, ring = 2.2, slide = 0 } = {}) {
  const f = hz(m), out = buffer(len + 0.08), d = SR / f, size = Math.ceil(d * 1.2) + 4, s = new Float32Array(size);
  const n = Math.floor(d);
  let lp = 0;
  for (let i = 0; i < n; i++) { lp += (noise() - lp) * (0.15 + bright * 0.8); s[i] = lp; }
  const at = Math.round(n * 0.19); // the pick stands near the bridge
  const src = s.slice(0, n);
  for (let i = 0; i < n; i++) s[i] = src[i] - src[(i + n - at) % n] * 0.8;
  const fb = 10 ** (-3 / (f * ring)), damp = 0.5 - bright * 0.28;
  let w = n % size, prev = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, dd = d * 2 ** (slide * Math.exp(-t * 16) / 12) - damp;
    let rp = w - dd;
    while (rp < 0) rp += size;
    const k = Math.floor(rp), fr = rp - k;
    const x = s[k % size] * (1 - fr) + s[(k + 1) % size] * fr;
    const y = (x * (1 - damp) + prev * damp) * fb;
    prev = x;
    s[w] = y;
    w = (w + 1) % size;
    out[i] = y * Math.min(1, t * 900) * (t > len ? Math.max(0, 1 - (t - len) / 0.07) : 1) * 1.5;
  }
  return out;
}

// Electric piano: a sine rung by another, with the short bell of the tine
function keys(m, len, soft = 1) {
  const f = hz(m), out = buffer(len + 0.5);
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, env = Math.min(1, t / 0.006) * Math.exp(-t * (0.9 + f / 900)) * (t > len ? Math.exp(-(t - len) * 9) : 1);
    const bell = Math.sin(TAU * f * 7 * t) * Math.exp(-t * 14) * 0.16 * soft;
    out[i] = Math.sin(TAU * f * t + Math.sin(TAU * f * t) * (0.25 + 1.3 * soft * Math.exp(-t * 4)) + bell) * env;
  }
  return out;
}

// Vibraphone with its slow shimmer
function vibes(m, len) {
  const f = hz(m), out = buffer(len + 1.2);
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    out[i] = (Math.sin(TAU * f * t) + 0.22 * Math.sin(TAU * f * 3.98 * t) * Math.exp(-t * 7)) * Math.min(1, t / 0.004) * Math.exp(-t * 1.7) * (1 + 0.16 * Math.sin(TAU * 4.6 * t)) * (t > len ? Math.exp(-(t - len) * 4) : 1);
  }
  return out;
}

// Warm held chords behind the band
function pad(m, len) {
  const f = hz(m), out = buffer(len + 0.9), ph = [rnd(), rnd()];
  let a = 0, b = 0;
  const cut = 1 - Math.exp(-TAU * 750 / SR);
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    let x = 0;
    for (let k = 0; k < 2; k++) { const dp = f * (k ? 1.003 : 0.997) / SR; ph[k] = (ph[k] + dp) % 1; x += blep(ph[k], dp); }
    a += (x - a) * cut; b += (a - b) * cut;
    out[i] = b * 0.5 * Math.min(1, t / 0.5) * (t > len ? Math.max(0, 1 - (t - len) / 0.9) : 1);
  }
  return out;
}

// Pedal steel: one long singing string that slides up into the note
function steel(m, len) {
  const f = hz(m), out = buffer(len + 0.3);
  let p = 0, a = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, bend = -2 * Math.exp(-t * 9);
    const dp = f * 2 ** ((bend + 0.13 * Math.min(1, t * 1.5) * Math.sin(TAU * 5.2 * t)) / 12) / SR;
    p = (p + dp) % 1;
    const x = blep(p, dp);
    a += (x - a) * (1 - Math.exp(-TAU * f * (1.4 + 2.6 * Math.exp(-t * 2.5)) / SR));
    out[i] = a * Math.min(1, t / 0.05) * Math.exp(-t * 0.45) * (t > len ? Math.max(0, 1 - (t - len) / 0.28) : 1) * 0.8;
  }
  return out;
}

function bass(m, len, grit = 0) {
  const f = hz(m), out = buffer(len + 0.06);
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, x = Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * 2 * f * t) * Math.exp(-t * 5) + 0.16 * Math.sin(TAU * 3 * f * t) * Math.exp(-t * 9);
    out[i] = Math.tanh(x * (1 + grit)) * Math.min(1, t / 0.008) * Math.exp(-t * 1.6) * (t > len ? Math.max(0, 1 - (t - len) / 0.05) : 1);
  }
  return out;
}

// drums
const kick = (punch) => once('kick' + punch, () => {
  const out = buffer(0.32);
  let p = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    p += (46 + 120 * punch * Math.exp(-t * 34)) / SR;
    out[i] = Math.tanh(Math.sin(TAU * p) * 1.6) * Math.exp(-t * 11) * Math.min(1, t * 1200) * (1 - i / out.length) + noise() * 0.25 * punch * Math.exp(-t * 260);
  }
  return out;
});
// noise through a band: low and high edge in Hz, decay per second
const hiss = (key, len, lo, hi, decay, tone = 0, toneHz = 190) => once(key, () => {
  const out = buffer(len), cl = 1 - Math.exp(-TAU * lo / SR), ch = 1 - Math.exp(-TAU * hi / SR);
  let a = 0, b = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, x = noise();
    a += (x - a) * ch;
    b += (a - b) * cl;
    out[i] = ((a - b) * Math.exp(-t * decay) + tone * Math.sin(TAU * toneHz * t * (1 + 0.3 * Math.exp(-t * 60))) * Math.exp(-t * 24)) * (1 - i / out.length) * Math.min(1, t * 2500);
  }
  return out;
});
const snare = () => hiss('snare', 0.24, 900, 9000, 19, 0.55);
const brush = () => hiss('brush', 0.2, 1500, 7000, 17, 0.12, 170);
const rim = () => hiss('rim', 0.05, 1200, 5000, 90, 0.7, 830);
const hat = () => hiss('hat', 0.06, 6500, 15000, 70);
const open = () => hiss('open', 0.22, 6000, 15000, 15);
const shaker = () => hiss('shaker', 0.09, 4500, 12000, 38);
const crash = () => hiss('crash', 1.6, 3500, 14000, 2.8);
const clap = () => once('clap', () => {
  const out = buffer(0.24), one = hiss('clap1', 0.2, 900, 5200, 24);
  for (const [t, g] of [[0, 0.6], [0.011, 0.7], [0.023, 1]]) for (let i = 0; i < one.length && i + t * SR < out.length; i++) out[Math.round(i + t * SR)] += one[i] * g;
  return out;
});

// ---------- the bands ----------
// A piece: bpm, swing (share of a beat the first eighth takes), parts { chords, tune }, order = [part, what plays, ...]
function play(piece) {
  const beat = 60 / piece.bpm, bars = piece.order.length * 8;
  const mix = new Mix(bars * 4 * beat + 3.4);
  const at = (e) => (Math.floor(e / 2) + (e % 2 >= 1 ? piece.swing + (e % 1) * (1 - piece.swing) : (e % 2) * piece.swing)) * beat; // eighths -> seconds
  let e0 = 0;
  piece.order.forEach(([part, ...layers], nr) => {
    const { chords, tune } = piece.parts[part];
    const bar = chords.trim().split(/\s+/).map((c) => c.split('/').map(chord));
    const at0 = e0, on = new Set(layers);
    piece.band({
      mix, beat, on, nr, last: nr === piece.order.length - 1,
      tune: line(tune),
      T: (e) => at(at0 + e),
      D: (e, l, gate = 0.9) => (at(at0 + e + l) - at(at0 + e)) * gate,
      chordAt: (e) => { const b = bar[Math.floor(e / 8)]; return b[Math.min(b.length - 1, Math.floor((e % 8) / 8 * b.length))]; },
    });
    e0 += 64;
  });
  piece.end({ mix, beat, t: at(e0) });
  mix.room(piece.room, piece.decay);
  return mix;
}

function brassBand({ mix, on, tune, T, D, chordAt, nr }) {
  const human = () => (rnd() - 0.5) * 0.009;
  if (nr) mix.add(crash(), T(0), 0.12, 0.3, 0.3);
  for (let e = 0; e < 64; e++) {
    const b = e % 8, bar = e >> 3, ch = chordAt(e), fill = bar === 7 && b >= 4;
    // drums: four on the floor, claps on two and four, open hat between the beats
    if (on.has('drums')) {
      if (b % 2 === 0 && !fill) mix.add(kick(1), T(e), 0.62, 0, 0.02);
      if (b === 2 || b === 6) { mix.add(snare(), T(e), 0.32, 0.05, 0.25); mix.add(clap(), T(e), 0.3, -0.1, 0.35); }
      if (b % 2) mix.add(open(), T(e) + human(), 0.13, 0.35, 0.1);
      mix.add(shaker(), T(e) + human(), b % 2 ? 0.12 : 0.07, -0.4, 0.1);
      if (fill) { mix.add(snare(), T(e), 0.2 + (b - 4) * 0.05, 0, 0.25); mix.add(snare(), T(e + 0.5), 0.15, 0, 0.25); }
      if (b === 3 || b === 7) mix.add(snare(), T(e + 0.5), 0.07, 0, 0.2); // ghost note
    }
    // sousaphone: root, fifth and a step up into the next bar
    if (on.has('tuba')) {
      const root = near(ch.root, 37), next = near(chordAt((e + 8) % 64).root, 37);
      const note = { 0: root, 3: root, 4: root + ch.fifth - 12 < 32 ? root + ch.fifth : root + ch.fifth - 12, 6: root, 7: next > root ? next - 2 : next + 2 }[b];
      if (note !== undefined) {
        mix.add(brass(note, D(e, b === 0 ? 1.6 : 0.8), { bright: 5, attack: 0.02, players: 1, formant: 420 }), T(e), 0.42, 0, 0.06);
        mix.add(bass(note, D(e, b === 0 ? 1.6 : 0.8)), T(e), 0.3, 0, 0);
      }
    }
    // trombones: short chords off the beat
    if (on.has('stabs') && (b === 1 || b === 3 || b === 5 || b === 7) && !(bar % 4 === 3 && b === 7)) {
      ch.notes.slice(0, 3).forEach((c, i) => mix.add(brass(near(c, 55), D(e, 0.5), { bright: 6, players: 2, formant: 800 }), T(e) + human(), 0.11, -0.45 + i * 0.12, 0.22));
    }
    // and long ones that swell under the second theme
    if (on.has('swell') && b === 0) {
      ch.notes.slice(0, 3).forEach((c, i) => mix.add(brass(near(c, 57), D(e, 7), { bright: 3.5, attack: 0.18, players: 2, formant: 700 }), T(e), 0.1, 0.25 + i * 0.12, 0.3));
    }
  }
  if (on.has('lead')) for (const { at, len, m } of tune) {
    const ch = chordAt(at), L = D(at, len, len > 1 ? 0.86 : 0.72), long = len >= 3 ? 0.007 : 0;
    mix.add(brass(m, L, { bright: 9, vib: long }), T(at) + human(), 0.38, 0.12, 0.26);
    if (on.has('harmony')) {
      const h = below(m, ch);
      mix.add(brass(h, L, { bright: 7, vib: long }), T(at) + human(), 0.21, 0.42, 0.26);
      mix.add(brass(below(h, ch), L, { bright: 6, formant: 850 }), T(at) + human(), 0.18, -0.3, 0.26);
    }
  }
  // answers in the gaps of the tune
  if (on.has('answer')) for (const bar of [1, 3, 5]) {
    const ch = chordAt(bar * 8 + 6);
    [6, 6.5, 7].forEach((e, i) => mix.add(brass(near(ch.notes[i], 70), D(e, 0.45), { bright: 8 }), T(bar * 8 + e), 0.14, -0.5, 0.3));
  }
}
function brassEnd(notes) {
  return ({ mix, beat, t }) => {
    for (const [k, len] of [[0, 0.22], [beat, 1.1]]) {
      notes.forEach((n, i) => mix.add(brass(midi(n), len, { bright: 8, vib: 0.006, formant: i < 2 ? 700 : 1300 }), t + k, 0.2, -0.4 + i * 0.22, 0.3));
      mix.add(bass(midi(notes[0]) - 12, len), t + k, 0.5);
      mix.add(kick(1), t + k, 0.6);
      mix.add(snare(), t + k, 0.3, 0, 0.3);
    }
    mix.add(crash(), t + beat, 0.2, 0.2, 0.3);
  };
}

function loungeBand({ mix, on, tune, T, D, chordAt }) {
  const late = () => 0.008 + rnd() * 0.012; // everything leans back a little
  for (let e = 0; e < 64; e++) {
    const b = e % 8, bar = e >> 3, ch = chordAt(e);
    if (on.has('keys') && (b === 0 || b === 5 || (b === 3 && bar % 2))) {
      const len = b === 0 ? 4.6 : 2.6;
      ch.notes.forEach((c, i) => mix.add(keys(near(c, 60 + (i > 2 ? 4 : 0)), D(e, len), b ? 0.5 : 0.8), T(e) + i * 0.009 + late(), b ? 0.1 : 0.15, i % 2 ? 0.35 : -0.35, 0.3));
    }
    if (on.has('pad') && b === 0) ch.notes.forEach((c, i) => mix.add(pad(near(c, 57), D(e, 8, 0.98)), T(e), 0.055, i % 2 ? 0.6 : -0.6, 0.5));
    if (on.has('bass')) {
      const root = near(ch.root, 38);
      if (b === 0) mix.add(bass(root, D(e, 3)), T(e), 0.42, 0, 0.02);
      if (b === 3 && bar % 2) mix.add(bass(root + 12, D(e, 0.8)), T(e), 0.2, 0, 0.02);
      if (b === 5) mix.add(bass(root + (bar % 2 ? 7 : 0), D(e, 2)), T(e), 0.33, 0, 0.02);
    }
    if (on.has('drums')) {
      if (b === 0 || b === 5) mix.add(kick(0.55), T(e), b ? 0.34 : 0.45, 0, 0.04);
      if (b === 2 || b === 6) mix.add(b === 2 ? rim() : brush(), T(e) + late(), 0.22, 0.08, 0.35);
      mix.add(hat(), T(e) + late(), b % 2 ? 0.045 : 0.075, 0.3, 0.12);
      if (bar % 4 === 3 && b === 7) mix.add(open(), T(e), 0.05, 0.3, 0.2);
    }
    if (on.has('arp')) mix.add(pluck(near(ch.notes[[0, 2, 1, 3, 2, 1, 3, 2][b] % ch.notes.length], 67), D(e, 2.5), { bright: 0.18, ring: 1.6 }), T(e) + late(), 0.12, -0.5, 0.35);
  }
  for (const { at, len, m } of tune) {
    if (on.has('guitar')) mix.add(pluck(m, D(at, len, 1.05), { bright: 0.28, ring: 2.8, slide: len > 2 ? -0.6 : 0 }), T(at) + late(), 0.42, 0.15, 0.32);
    if (on.has('vibes')) mix.add(vibes(m, D(at, len, 1)), T(at) + late(), 0.23, on.has('guitar') ? -0.35 : 0.1, 0.4);
  }
}
function loungeEnd(notes) {
  return ({ mix, t }) => {
    notes.forEach((n, i) => { mix.add(keys(midi(n), 2.4, 0.6), t + i * 0.05, 0.16, i % 2 ? 0.3 : -0.3, 0.4); });
    mix.add(vibes(midi(notes.at(-1)) + 12, 1.8), t + 0.35, 0.12, 0.2, 0.5);
    mix.add(bass(midi(notes[0]) - 12, 2.2), t, 0.4);
  };
}

function countryBand({ mix, on, tune, T, D, chordAt }) {
  const human = () => rnd() * 0.008;
  for (let e = 0; e < 64; e++) {
    const b = e % 8, bar = e >> 3, ch = chordAt(e), root = near(ch.root, 41);
    if (on.has('bass')) {
      if (b === 0 || b === 4) mix.add(bass(b ? (root + ch.fifth > 46 ? root + ch.fifth - 12 : root + ch.fifth) : root, D(e, 1.7), 0.4), T(e), 0.42, 0, 0.03);
      if (b === 6 && bar % 4 === 3) mix.add(bass(near(chordAt((e + 2) % 64).root, 41) - 1, D(e, 1.6), 0.4), T(e), 0.3, 0, 0.03);
    }
    // strummed guitar: down on two and four, a light up stroke after it
    if (on.has('strum') && (b === 2 || b === 6 || b === 3 || b === 7)) {
      const down = b % 4 === 2, set = [near(ch.notes[0], 52), near(ch.notes[2], 57), near(ch.notes[0], 64), near(ch.notes[1], 64), near(ch.notes[2], 69)].sort((x, y) => x - y);
      (down ? set : set.slice(2).reverse()).forEach((m, i) => mix.add(pluck(m, D(e, down ? 1.1 : 0.8), { bright: 0.62, ring: 0.9 }), T(e) + i * 0.007 + human(), down ? 0.13 : 0.08, -0.45, 0.14));
    }
    // rolling picking on the other side
    if (on.has('roll')) mix.add(pluck(near(ch.notes[[0, 1, 2, 0, 1, 2, 0, 2][b]], [57, 62, 67, 71, 62, 67, 71, 67][b]), D(e, 1.6), { bright: 0.8, ring: 0.7 }), T(e) + human(), 0.15, 0.5, 0.14);
    if (on.has('drums')) {
      if (b === 0 || b === 4) mix.add(kick(0.7), T(e), 0.45, 0, 0.03);
      if (b === 2 || b === 6) mix.add(brush(), T(e), 0.34, 0.05, 0.2);
      // the train beat: brushes running underneath
      mix.add(brush(), T(e) + human(), b % 2 ? 0.09 : 0.06, 0.12, 0.1);
      mix.add(brush(), T(e + 0.5) + human(), 0.045, 0.12, 0.1);
      if (b % 2 === 0) mix.add(hat(), T(e), 0.07, 0.35, 0.08);
    }
  }
  for (const { at, len, m } of tune) {
    if (on.has('pick')) {
      mix.add(pluck(m, D(at, len, 1.15), { bright: 0.75, ring: 1.7, slide: len >= 3 ? -1 : 0 }), T(at) + human(), 0.38, 0.12, 0.2);
      if (on.has('twin')) mix.add(pluck(below(m, chordAt(at)), D(at, len, 1.15), { bright: 0.65, ring: 1.5 }), T(at) + human(), 0.2, 0.32, 0.2);
    }
    if (on.has('steel')) mix.add(steel(m, D(at, len, 0.98)), T(at), 0.17, -0.15, 0.4);
  }
}
function countryEnd(notes) {
  return ({ mix, t }) => {
    notes.forEach((n, i) => mix.add(pluck(midi(n), 2.6, { bright: 0.6, ring: 3 }), t + i * 0.03, 0.26, -0.3 + i * 0.13, 0.3));
    mix.add(bass(midi(notes[0]) - 12, 2, 0.4), t, 0.45);
    mix.add(kick(0.7), t, 0.45);
    mix.add(crash(), t, 0.07, 0.2, 0.3);
  };
}

// ---------- the music ----------
const PIECES = {
  radio_brass_1: { // Hi-Vis Parade
    bpm: 132, swing: 0.5, room: 0.9, decay: 0.9, band: brassBand, end: brassEnd(['G3', 'D4', 'G4', 'Bb4', 'D5', 'G5']),
    parts: {
      a: { chords: 'Gm Gm Cm Gm D7 D7 Gm Gm', tune: `D5:1 D5:1 r:1 Bb4:1 D5:1 r:1 C5:1 Bb4:1 | A4:1 Bb4:1 r:1 G4:1 G4:2 r:2 | Eb5:1 Eb5:1 r:1 C5:1 Eb5:1 r:1 D5:1 C5:1 | D5:3 Bb4:1 G4:2 r:2
        | F#5:1 r:1 D5:1 F#5:1 r:1 D5:1 F#5:1 G5:1 | A5:2 F#5:1 D5:1 C5:1 A4:1 F#4:1 A4:1 | Bb4:1 r:1 D5:1 r:1 G5:2 F#5:1 G5:1 | G5:1 r:1 D5:1 r:1 G4:2 r:2` },
      b: { chords: 'Bb F Gm D7 Eb Bb Cm/D7 Gm', tune: `F5:3 D5:1 Bb4:2 D5:2 | C5:3 A4:1 F4:2 A4:2 | Bb4:1 C5:1 D5:1 r:1 G5:2 D5:2 | F#5:4 A5:2 r:2
        | G5:3 Eb5:1 Bb4:2 Eb5:2 | F5:3 D5:1 Bb4:2 r:2 | Eb5:1 D5:1 C5:2 F#5:1 G5:1 A5:2 | G5:4 r:4` },
    },
    order: [['a', 'drums', 'tuba', 'lead', 'answer'], ['a', 'drums', 'tuba', 'stabs', 'lead', 'harmony'], ['b', 'drums', 'tuba', 'swell', 'lead', 'harmony'], ['a', 'drums', 'tuba', 'stabs', 'answer'], ['a', 'drums', 'tuba', 'stabs', 'lead', 'harmony', 'answer']],
  },
  radio_brass_2: { // Scoop and Strut
    bpm: 118, swing: 0.58, room: 0.9, decay: 0.8, band: brassBand, end: brassEnd(['F3', 'C4', 'F4', 'A4', 'C5', 'F5']),
    parts: {
      a: { chords: 'F F Bb F Dm G7 C7 F', tune: `A4:1 C5:1 r:1 A4:1 C5:1 D5:1 r:1 C5:1 | A4:1 C5:1 r:1 F5:3 r:2 | D5:1 F5:1 r:1 D5:1 F5:1 G5:1 r:1 F5:1 | D5:1 C5:1 r:1 A4:3 r:2
        | F5:1 r:1 F5:1 E5:1 D5:1 r:1 A4:2 | B4:1 r:1 D5:1 F5:1 r:1 D5:1 B4:2 | C5:1 D5:1 E5:1 G5:1 r:1 E5:1 Bb4:1 C5:1 | A4:1 F4:1 r:1 C5:1 F5:2 r:2` },
      b: { chords: 'Bb C Am Dm Gm C7 F C7', tune: `D5:4 F5:2 D5:2 | E5:4 G5:2 E5:2 | C5:3 E5:1 A5:4 | F5:3 E5:1 D5:4
        | Bb4:1 D5:1 G5:2 F5:1 D5:1 Bb4:2 | C5:1 E5:1 G5:2 Bb5:2 G5:2 | A5:3 F5:1 C5:2 A4:2 | G4:1 C5:1 E5:1 G5:1 C5:2 r:2` },
    },
    order: [['a', 'drums', 'tuba', 'stabs', 'lead'], ['a', 'drums', 'tuba', 'stabs', 'lead', 'harmony', 'answer'], ['b', 'drums', 'tuba', 'swell', 'lead', 'harmony'], ['a', 'drums', 'tuba', 'stabs', 'lead', 'harmony', 'answer']],
  },
  radio_chill_1: { // Sunset over Birch Lane
    bpm: 78, swing: 0.57, room: 1.3, decay: 1.8, band: loungeBand, end: loungeEnd(['C3', 'G3', 'B3', 'E4', 'G4']),
    parts: {
      a: { chords: 'Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 G Am7 G', tune: `r:2 A4:1 C5:1 E5:3 D5:1 | B4:4 r:2 G4:1 B4:1 | D5:3 C5:1 A4:2 F4:2 | G4:6 r:2
        | r:2 C5:1 D5:1 E5:2 G5:2 | D5:4 r:1 B4:1 D5:1 B4:1 | C5:3 B4:1 A4:2 E4:2 | G4:5 r:3` },
    },
    order: [['a', 'keys', 'pad', 'bass', 'drums', 'arp'], ['a', 'keys', 'pad', 'bass', 'drums', 'guitar'], ['a', 'keys', 'pad', 'bass', 'drums', 'vibes', 'arp']],
  },
  radio_chill_2: { // Tea Break
    bpm: 84, swing: 0.6, room: 1.3, decay: 1.6, band: loungeBand, end: loungeEnd(['E3', 'B3', 'D4', 'G4', 'B4']),
    parts: {
      a: { chords: 'Am9 D9 Gmaj7 Cmaj7 F#m7b5 B7 Em7 Em7', tune: `E5:3 D5:1 C5:2 B4:2 | A4:4 r:2 F#4:1 A4:1 | B4:3 A4:1 F#4:2 D4:2 | E4:6 r:2
        | r:2 A4:1 C5:1 E5:2 C5:2 | D#5:4 B4:2 A4:2 | G4:3 F#4:1 E4:4 | r:4 G4:1 A4:1 B4:2` },
    },
    order: [['a', 'keys', 'bass', 'drums', 'vibes'], ['a', 'keys', 'pad', 'bass', 'drums', 'guitar', 'arp'], ['a', 'keys', 'pad', 'bass', 'drums', 'guitar', 'vibes']],
  },
  radio_country_1: { // Six Wheels Home
    bpm: 108, swing: 0.54, room: 0.8, decay: 0.8, band: countryBand, end: countryEnd(['G3', 'D4', 'G4', 'B4', 'D5', 'G5']),
    parts: {
      a: { chords: 'G G C G C G D7 G', tune: `B4:1 D5:1 G5:1 D5:1 B4:1 D5:1 E5:1 D5:1 | B4:2 A4:1 G4:1 A4:1 B4:1 D4:2 | E5:1 G5:1 E5:1 C5:1 E5:1 D5:1 C5:1 A4:1 | B4:3 A4:1 G4:4
        | C5:1 E5:1 G5:1 E5:1 C5:2 E5:2 | D5:1 B4:1 G4:1 B4:1 D5:2 B4:2 | A4:1 C5:1 D5:1 F#5:1 A5:1 F#5:1 D5:1 C5:1 | B4:1 A4:1 G4:2 G5:2 r:2` },
      b: { chords: 'Em C G D Em C D D7', tune: 'G5:6 F#5:2 | E5:4 G5:4 | D5:6 B4:2 | A4:8 | B4:4 E5:4 | G5:4 E5:4 | F#5:6 G5:2 | A5:6 r:2' },
    },
    order: [['a', 'bass', 'strum', 'drums', 'pick'], ['a', 'bass', 'strum', 'drums', 'pick', 'roll', 'twin'], ['b', 'bass', 'strum', 'drums', 'steel', 'roll'], ['a', 'bass', 'strum', 'drums', 'pick', 'twin']],
  },
  radio_country_2: { // Tailgate Two-Step
    bpm: 124, swing: 0.5, room: 0.8, decay: 0.8, band: countryBand, end: countryEnd(['A3', 'E4', 'A4', 'C#5', 'E5', 'A5']),
    parts: {
      a: { chords: 'A A D A E7 E7 A A', tune: `C#5:1 E5:1 A5:1 E5:1 F#5:1 E5:1 C#5:1 A4:1 | B4:1 C#5:1 r:1 A4:1 E4:2 A4:2 | D5:1 F#5:1 A5:1 F#5:1 D5:1 F#5:1 E5:1 D5:1 | C#5:3 B4:1 A4:4
        | E5:1 G#4:1 B4:1 E5:1 D5:1 B4:1 G#4:1 B4:1 | E5:1 F#5:1 E5:1 D5:1 B4:4 | C#5:1 E5:1 A5:1 G#5:1 F#5:1 E5:1 C#5:1 B4:1 | A4:4 r:4` },
      b: { chords: 'F#m D A E F#m D E E7', tune: 'A5:6 G#5:2 | F#5:4 D5:4 | C#5:6 E5:2 | B4:8 | C#5:4 F#5:4 | A5:4 F#5:4 | G#5:6 A5:2 | B5:6 r:2' },
    },
    order: [['a', 'bass', 'strum', 'drums', 'roll', 'pick'], ['b', 'bass', 'strum', 'drums', 'steel', 'roll'], ['a', 'bass', 'strum', 'drums', 'pick', 'twin'], ['a', 'bass', 'strum', 'drums', 'roll', 'pick', 'twin']],
  },
};

const wanted = process.argv.slice(2);
for (const [id, piece] of Object.entries(PIECES)) {
  if (wanted.length && !wanted.includes(id)) continue;
  seed = 20261227;
  memo.clear();
  const mix = play(piece), pcm = mix.pcm();
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', String(SR), '-ac', '2', '-i', '-', '-af', `loudnorm=I=-20:TP=-2:LRA=11,aresample=${SR}`,
    '-codec:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', '-fflags', '+bitexact', path.join(OUT, id + '.mp3')], { input: Buffer.from(pcm.buffer) });
  if (r.status !== 0) throw new Error(`${id}: ${r.error || r.stderr}`);
  console.log(id, (mix.n / SR).toFixed(1) + ' s');
}
