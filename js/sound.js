// Rövid sípolások Web Audióval, hangfájl nélkül.
import { getState } from './store.js';

let ctx;

// Csak kattintásból hívható: a böngésző így engedi a hangot.
export function unlockAudio() {
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state !== 'running') ctx.resume();
  } catch {}
}

export function beep(freq = 660, ms = 120, delay = 0) {
  if (!ctx || !getState().settings.sound) return;
  if (ctx.state !== 'running') ctx.resume();
  const t = ctx.currentTime + delay / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.5, t + 0.01);
  gain.gain.setValueAtTime(0.5, t + ms / 1000 - 0.03);
  gain.gain.linearRampToValueAtTime(0, t + ms / 1000);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + ms / 1000);
}
export const countBeep = () => beep(620, 110);
export const goBeep = () => beep(930, 420);
export const doneBeep = () => [620, 780, 930].forEach((f, i) => beep(f, i === 2 ? 480 : 150, i * 180));
