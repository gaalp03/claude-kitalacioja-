// The radio in the machines, in plain Node: node tools/radio-test.mjs
// Stations and "off" in turn, volume, damaged settings, B on the gamepad, and that radio and game music never
// play together, whatever pauses or mutes the game.
import assert from 'node:assert/strict';
import fs from 'node:fs';

const pads = [null];
globalThis.window = new EventTarget();
globalThis.document = new EventTarget();
Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => pads }, configurable: true });
const players = [];
globalThis.Audio = class extends EventTarget {
  constructor() { super(); this.paused = true; this.currentTime = 0; players.push(this); }
  pause() { this.paused = true; }
  async play() { this.paused = false; }
};
globalThis.fetch = async (url) => ({ ok: true, blob: async () => new Blob([url]) });
const { AudioSystem } = await import('../src/core/audio.js');
const { STATIONS, FIRST, LATER, audioPath } = await import('../src/core/audioAssets.js');
const { Radio } = await import('../src/game/radio.js');
const { Input } = await import('../src/core/input.js');
const settle = () => new Promise((r) => setTimeout(r, 20));

const param = () => ({ value: 1, setTargetAtTime(v) { this.value = v; }, setValueAtTime(v) { this.value = v; } });
const node = () => ({ gain: param(), connect() {} });
function makeGame(saved = {}) {
  const audio = new AudioSystem();
  audio.play = () => null;
  audio.ctx = { currentTime: 0, createMediaElementSource: node };
  for (const k of ['master', 'sfx', 'ui', 'musicBus', 'radioBus', 'worldBus']) audio[k] = node();
  const g = { audio, active: null, switching: null, settings: { master: 1, sfx: 1, music: 0.45, radio: 0.6, station: 'brass', radioOn: false, ...saved } };
  g.setSetting = (k, v) => { g.settings[k] = v; if (k in audio.settings) { audio.settings[k] = v; audio.applyVolumes(); } };
  g.radio = new Radio(g);
  return g;
}

// every track is shipped, and none of them is loaded before it is wanted
for (const s of STATIONS) for (const [file] of s.tracks) {
  assert.ok(fs.existsSync(new URL('../' + audioPath(file), import.meta.url)), file);
  assert.ok(![...FIRST, ...LATER].includes(file));
}
assert.ok(STATIONS.length >= 3);
assert.match(fs.readFileSync(new URL('./release.mjs', import.meta.url), 'utf8'), /files\.push\(.*STATIONS/, 'the release zip has them too');

{ // round through the stations and off, both ways
  const g = makeGame(); g.active = {};
  const at = () => (g.settings.radioOn ? g.settings.station : 'off'), ids = STATIONS.map((s) => s.id);
  const seen = []; for (let i = 0; i <= ids.length; i++) { g.radio.step(1); seen.push(at()); }
  assert.deepEqual(seen, [...ids, 'off']);
  g.radio.step(-1); assert.equal(at(), ids.at(-1));
  for (let i = 0; i < 20; i++) g.radio.turn(-1);
  assert.equal(g.settings.radio, 0);
  for (let i = 0; i < 20; i++) g.radio.turn(1);
  assert.equal(g.settings.radio, 1);
}
{ // damaged settings
  const g = makeGame({ station: 'nope', radio: 'loud', radioOn: 'yes' });
  assert.deepEqual([g.settings.station, g.settings.radio, g.settings.radioOn], ['brass', 0.6, false]);
}
{ // one of the two at a time
  players.length = 0;
  const g = makeGame(), a = g.audio;
  a.startMusic(); await settle();
  const music = a.musicEl;
  assert.ok(!music.paused);
  g.settings.radioOn = true; g.radio.update(); await settle();
  assert.ok(!music.paused && !a.radioEl, 'on foot there is no radio');
  g.active = {}; g.radio.update();
  assert.ok(music.paused, 'the game music rests at once'); await settle();
  assert.ok(!a.radioEl.paused && a.onAir === 'brass0');
  const silent = (why) => assert.ok(a.radioEl.paused && music.paused, why), plays = (why) => assert.ok(!a.radioEl.paused && music.paused, why);
  a.setWorldPaused(true); silent('pause'); a.applyVolumes(); silent('a slider in the pause menu'); a.setWorldPaused(false); plays('resumed');
  for (const k of ['sdkMuted', 'adMuted', 'suspended']) { a[k] = true; a.applyVolumes(); silent(k); a[k] = false; a.applyVolumes(); plays('after ' + k); }
  // a track left halfway goes on from there; the next one follows by itself
  a.radioEl.currentTime = 31;
  g.radio.step(1); await settle(); assert.equal(a.onAir, 'chill0');
  g.radio.step(-1); await settle(); assert.equal(a.onAir, 'brass0'); assert.equal(a.radioEl.currentTime, 31);
  a.radioEl.paused = true; a.radioEl.dispatchEvent(new Event('ended'));
  await new Promise((r) => setTimeout(r, 1000)); assert.equal(a.onAir, 'brass1'); plays('next track');
  // the horn and the reversing beeper are heard over it
  const level = a.radioLevel; a.beeping = true; a.duckRadio(); assert.ok(a.radioBus.gain.value < level * 0.5); a.beeping = false; a.duckRadio(); assert.equal(a.radioBus.gain.value, level);
  // switched off while its track is still on the way: it must not start afterwards
  g.settings.station = 'country'; g.radio.update(); g.active = null; g.radio.update(); await settle();
  assert.ok(a.radioEl.paused && !music.paused, 'out of the seat: the game music again');
  assert.equal(players.length, 2);
}
{ // B: a tap is the camera, held it is the radio, and the tool stays still
  const input = new Input(new EventTarget()), buttons = Array.from({ length: 16 }, () => ({ pressed: false, value: 0 }));
  pads[0] = { connected: true, buttons, axes: [0, 0, 0, 0] };
  const now = performance.now; let clock = 1000; performance.now = () => clock;
  const step = (ms, ...down) => { clock += ms; buttons.forEach((b, i) => { b.pressed = down.includes(i); b.value = +b.pressed; }); input.endFrame(); input.update(0); return input; };
  step(16); step(16, 1); assert.ok(!input.pressed('camera')); assert.ok(step(100).pressed('camera'));
  step(16); step(16, 1); step(400, 1); assert.ok(input.radioHeld); assert.ok(!step(16).pressed('camera') && !input.radioHeld);
  step(16, 1); step(16, 1, 15); assert.ok(input.pressed('radio')); assert.equal(input.axis('tool').x, 0);
  assert.ok(!step(1000, 1, 15).pressed('radio'), 'one station per press'); step(16, 1); assert.ok(step(16, 1, 14).pressed('radioPrev'));
  step(16, 1); assert.ok(step(16, 1, 12).pressed('radioUp')); assert.ok(!step(100, 1, 12).pressed('radioUp')); assert.ok(step(400, 1, 12).pressed('radioUp'), 'held, the volume goes on');
  assert.ok(!step(16).pressed('camera')); step(16, 13); assert.equal(input.axis('tool').y, -1, 'without B the D-pad moves the tool');
  performance.now = now;
}
console.log('radio: ok');
process.exit(0);
