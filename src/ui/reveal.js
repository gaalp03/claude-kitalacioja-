// The payoff on the result card: the earned stars pop in one after the other, each a little higher in
// pitch, then the money counts up. The markup already holds the final state, so finish() can put it back
// at any moment. Runs on timers of its own: the game is paused, and its loop may be stopped.
import { formatMoney } from '../core/util.js';
import { later, cancel } from '../core/session.js';

const FIRST = 0.2, NEXT = 0.22; // s until the first star, and between stars
const COUNT = 0.42; // s for the money
const TICK = 16; // ms
const LONGEST = 0.1; // s one tick may count for: taking the photo must not swallow a star
export const starRate = (i) => 2 ** ((i * 4) / 12); // a major third up per star

export class Reveal {
  constructor({ stars, money, from = 0, to, play }) {
    Object.assign(this, { stars, money, from, to, play, time: 0, shown: 0, done: false });
    for (const s of stars) s.textContent = '☆';
    // the sum keeps its place while it grows
    if (money.offsetWidth) money.style.minWidth = money.offsetWidth + 'px';
    this.countAt = stars.length ? FIRST + NEXT * (stars.length - 1) + 0.12 : 0;
    this.say(from);
    this.last = performance.now();
    this.next();
  }

  next() {
    this.timer = later(() => this.tick(), TICK);
  }

  say(v) {
    this.money.textContent = '+' + formatMoney(v);
  }

  tick() {
    const now = performance.now();
    this.time += Math.min(LONGEST, (now - this.last) / 1000);
    this.last = now;
    if (this.shown < this.stars.length && this.time >= FIRST + NEXT * this.shown) {
      this.play(starRate(this.shown));
      this.show(this.stars[this.shown++], true);
    }
    const k = Math.min(1, Math.max(0, (this.time - this.countAt) / COUNT));
    if (k >= 1 && this.shown === this.stars.length) return this.finish();
    if (k > 0) this.say(this.from + (this.to - this.from) * (1 - (1 - k) ** 3));
    this.next();
  }

  show(star, pop) {
    star.textContent = '★';
    if (pop) star.classList?.add('pop');
  }

  // The final state, without the sounds that were still to come.
  finish() {
    if (this.done) return;
    this.done = true;
    cancel(this.timer);
    while (this.shown < this.stars.length) this.show(this.stars[this.shown++]);
    this.say(this.to);
    // Let the final amount reflow on rotation. Keeping a child here would also
    // retain the detached card and its button handlers after the next menu opens.
    if (this.money.style) this.money.style.minWidth = '';
    this.stars = this.money = this.play = null;
  }
}
