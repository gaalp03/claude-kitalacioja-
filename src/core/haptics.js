// One output at a time, driven by work events. Only a perfect fit needs a timer.
import { deviceInUse } from './input.js';
import { later, cancel } from './session.js';

const GAP = 80; // ms between starts, across devices and even after cancelling
// Duration in ms (also the phone's only intensity control), low and high frequency motors.
const pulses = {
  bite:     [42, 0.55, 0.06],
  timed:    [14, 0.05, 0.25],
  fit:      [30, 0.25, 0.4],
  perfect:  [22, 0.15, 0.6],
  accent:   [34, 0.35, 0.65],
  tip:      [54, 0.45, 0.2],
  pour:     [68, 0.3, 0.35],
  handover: [150, 0.65, 0.55],
};
const quiet = () => {};

function actuator(input) {
  try {
    const pad = input.gamepad;
    const motor = pad?.connected && pad.vibrationActuator;
    if (typeof motor?.playEffect === 'function' && (!motor.effects || motor.effects.includes('dual-rumble'))) return motor;
  } catch { /* disconnected */ }
  return null;
}

export class Haptics {
  constructor(game) {
    this.game = game;
    game.input.onDeviceChange = () => this.stop();
    this.last = -Infinity;
    this.until = 0;
  }

  get supported() {
    return (this.game.touch && navigator.userActivation && typeof navigator.vibrate === 'function') || !!actuator(this.game.input);
  }

  play(event, speed = 0) {
    if (this.repeat !== undefined) return; // reserve both beats of a perfect fit
    const g = this.game;
    if (!g.settings.vibration || g.paused || g.menus?.open || g.sdk.adRunning || document.hidden || g.disposed) return;
    const now = performance.now();
    if (now - this.last < GAP) return;
    const device = deviceInUse(g);
    let duration, strongMagnitude, weakMagnitude;
    if (event === 'collision') {
      const force = Math.min(1, speed / 15);
      duration = Math.round(20 + 80 * force);
      strongMagnitude = force;
      weakMagnitude = force * 0.6;
    } else {
      [duration, strongMagnitude, weakMagnitude] = pulses[event];
    }
    let motor = null;
    try {
      if (device === 'touch') {
        // Even vibrate(0) before a gesture can print a Chrome intervention in an iframe.
        if (!navigator.userActivation?.hasBeenActive || !navigator.vibrate) return;
        const result = navigator.vibrate(duration);
        if (result === false) return;
        result?.catch?.(quiet);
      } else if (device === 'gamepad') {
        motor = actuator(g.input);
        if (!motor) return;
        motor.playEffect('dual-rumble', { duration, strongMagnitude, weakMagnitude })?.catch?.(quiet);
      } else return;
    } catch { return; }
    this.motor = motor;
    this.last = now;
    this.until = now + duration;
    if (event === 'perfect') {
      this.repeat = later(() => {
        this.repeat = undefined;
        // Input cancels this timer on a change of device. Recheck availability in play.
        this.play('accent');
      }, 120);
    }
  }

  stop() {
    cancel(this.repeat);
    this.repeat = undefined;
    if (this.until && performance.now() < this.until) {
      try {
        if (this.motor) this.motor.reset?.()?.catch?.(quiet);
        else if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(0)?.catch?.(quiet);
      } catch { /* the device can disappear during a pulse */ }
    }
    this.motor = null;
    this.until = 0;
  }
}
