// How long the player takes per prefab part, so that the next load can be on time.
const LAST = 4; // parts that count
const SHORTEST = 1, LONGEST = 40; // s: nobody sets a part faster, and one long break is no new pace

export class Pace {
  constructor() {
    this.times = []; // s per part, the last few
    this.next = 0; // the entry to replace
    this.clock = 0; // s worked on the current part
    this.phase = null;
    this.left = 0;
  }

  // Every frame with parts to set. `left`: parts of `phase` that do not stand yet; `working`: the player sits in
  // a crane that is set up. The way there, the parking and everything done in between do not count.
  update(dt, phase, left, working) {
    if (phase !== this.phase) {
      this.phase = phase;
      this.clock = 0;
    } else if (left < this.left) {
      const each = this.clock / (this.left - left);
      if (each >= SHORTEST) {
        this.times[this.next] = Math.min(each, LONGEST);
        this.next = (this.next + 1) % LAST;
      }
      this.clock = 0;
    }
    this.left = left;
    if (working) this.clock += dt;
  }

  // Average s per part, 0 before the first one.
  get perPart() {
    let sum = 0;
    for (const s of this.times) sum += s;
    return sum && sum / this.times.length;
  }

  // s until the parts that are left will stand; Infinity as long as nobody knows.
  due() {
    const each = this.perPart;
    return each ? this.left * each - Math.min(this.clock, each) : Infinity;
  }
}
