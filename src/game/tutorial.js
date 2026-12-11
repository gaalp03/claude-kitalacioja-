// In-game coaching: one short tip at a time, shown only until the player has done the thing.
// No separate tutorial level - the first house is the tutorial.

export class Tutorial {
  constructor(game) {
    this.game = game;
    this.done = new Set();
    this.off = false;
    this.current = null;
    this.el = null;
    this.timer = 0;
  }

  steps() {
    const g = this.game, ex = g.excavator, tr = g.truck, mx = g.mixer, cr = g.crane;
    const p = g.jobs.plot;
    const t = g.touch;
    const st = p ? p.state : 'none';
    const elementPhase = p && !['dig', 'pour', 'cure', 'finish', 'done', 'locked'].includes(st);
    const nearSpoil = Math.hypot(tr.pos.x - 66, tr.pos.z + 62) < 30;
    return [
      { id: 'walk', when: st === 'dig' && !g.active, done: () => g.active === ex,
        text: t ? 'Walk to the yellow excavator with the left stick and tap GET IN.' : 'Walk to the excavator (W A S D) and press <kbd>F</kbd> to climb in.' },
      { id: 'digmode', when: st === 'dig' && g.active === ex && ex.mode === 'drive', done: () => ex.mode === 'dig',
        text: t ? 'Tap DIG to switch the controls to digging.' : 'Press <kbd>Tab</kbd> to switch to DIG mode.' },
      { id: 'lower', when: st === 'dig' && g.active === ex && ex.mode === 'dig', done: () => ex.fill > 0.25 || tr.load() > 0.5,
        text: t ? 'Left stick: arm up/down and swing. Right stick: reach and bucket. Drag the open bucket through the orange area.' : '<kbd>S</kbd> lowers the arm, <kbd>↑</kbd><kbd>↓</kbd> reach out and pull in. Pull the bucket through the <b>orange</b> area.' },
      { id: 'scoop', when: st === 'dig' && g.active === ex && ex.mode === 'dig', done: () => ex.fill > 0.75 || tr.load() > 0.5,
        text: t ? 'Push the right stick left to curl the bucket and scoop.' : '<kbd>←</kbd> curls the bucket to scoop. Fill it up!' },
      { id: 'dump', when: st === 'dig' && g.active === ex && ex.fill > 0.3, done: () => tr.load() > 0.4,
        text: t ? 'Raise the arm, swing over the truck body and push the right stick right to dump.' : 'Raise with <kbd>W</kbd>, swing with <kbd>A</kbd> <kbd>D</kbd> over the truck body, dump with <kbd>→</kbd>.' },
      { id: 'fill', when: st === 'dig' && tr.load() > 0.4, done: () => tr.load() > 6 || g.active === tr,
        text: t ? 'Keep loading. When the truck is full, tap the truck button at the bottom.' : 'Keep loading! When the truck is full, press <kbd>2</kbd> to jump into it.' },
      { id: 'haul', when: st === 'dig' && g.active === tr && tr.load() > 1, done: () => nearSpoil,
        text: 'Drive to the <b>Spoil Yard</b> - follow the blue marker.' },
      { id: 'tip', when: st === 'dig' && g.active === tr && nearSpoil, done: () => p.spoil > 0.5,
        text: t ? 'Back up to the edge of the pit and push the right stick up to tip.' : 'Back up to the pit edge and hold <kbd>↑</kbd> to tip the body. <kbd>↓</kbd> lowers it again.' },
      { id: 'repeat', when: st === 'dig' && p.spoil > 0.5, done: () => st !== 'dig',
        text: 'Dig until the pit bar is full and haul enough spoil. Then the crew sets up the formwork.' },
      { id: 'mixer', when: st === 'pour' && g.active !== mx && mx.load < 1, done: () => g.active === mx,
        text: t ? 'Tap the mixer button to take the concrete mixer.' : 'Press <kbd>3</kbd> to take the concrete mixer.' },
      { id: 'load', when: st === 'pour' && g.active === mx && mx.load < 1, done: () => mx.load > 1.5,
        text: 'Drive to the <b>Concrete Plant</b> and stop with the back of the truck under the chute.' },
      { id: 'pour', when: st === 'pour' && g.active === mx && mx.load > 1.5, done: () => p.poured > 1,
        text: t ? 'Back up to the formwork. Right stick up pours, left/right swings the chute - the blue ring shows where it lands.' : 'Back up to the formwork. Hold <kbd>↑</kbd> to pour, <kbd>Q</kbd> <kbd>E</kbd> aim the chute (the blue ring shows where it lands).' },
      { id: 'crane', when: elementPhase && g.active !== cr, done: () => g.active === cr,
        text: t ? 'Tap the crane button and drive it next to the building.' : 'Press <kbd>4</kbd> for the crane and park it next to the building.' },
      { id: 'setup', when: elementPhase && g.active === cr && cr.mode === 'drive', done: () => cr.mode === 'work',
        text: t ? 'Tap SETUP to lower the outriggers.' : 'Press <kbd>Tab</kbd> to lower the outriggers.' },
      { id: 'hook', when: elementPhase && g.active === cr && cr.mode === 'work' && !cr.load, done: () => !!cr.load,
        text: t ? 'Move the hook over a panel with the left stick, lower it with the right stick, then tap HOOK.' : (cr.controlScheme === 'simple' ? '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move the hook, <kbd>↑</kbd><kbd>↓</kbd> hoist. Lower it onto a panel\'s lugs and press <kbd>Space</kbd>.' : 'Slew <kbd>A</kbd><kbd>D</kbd>, boom <kbd>W</kbd><kbd>S</kbd>, telescope <kbd>←</kbd><kbd>→</kbd>, hoist <kbd>↑</kbd><kbd>↓</kbd>. Hook on over the lugs with <kbd>Space</kbd>.') },
      { id: 'place', when: elementPhase && g.active === cr && !!cr.load, done: () => g.jobs.stats.lifted > 0,
        text: t ? 'Lift it to the blue outline, turn it with ⟲ ⟳, lower until it sits, then tap HOOK.' : 'Lift it to the <b>blue outline</b>, turn it with <kbd>Q</kbd> <kbd>E</kbd>, lower until it sits (it turns green) and press <kbd>Space</kbd>.' },
    ];
  }

  ensureEl() {
    if (this.el) return;
    const el = document.createElement('div');
    el.className = 'coach';
    el.innerHTML = '<div class="coach-ic">!</div><div class="coach-t"></div><button class="coach-x" title="Hide tips">✕</button>';
    document.getElementById('ui').appendChild(el);
    el.querySelector('.coach-x').addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      this.off = true;
      this.hide();
      this.game.audio?.play('uiClose');
    });
    this.el = el;
    this.textEl = el.querySelector('.coach-t');
  }

  hide() {
    if (this.el) this.el.classList.remove('show');
    this.current = null;
  }

  onEnter() {}

  update(dt) {
    if (this.off || !this.game.hud) return;
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = 0.25;
    const steps = this.steps();
    for (const s of steps) if (!this.done.has(s.id) && s.when && s.done()) this.done.add(s.id);
    const next = steps.find((s) => !this.done.has(s.id) && s.when);
    if (!next) {
      this.hide();
      return;
    }
    if (this.current !== next.id) {
      this.ensureEl();
      this.current = next.id;
      this.textEl.innerHTML = next.text;
      this.el.classList.remove('show');
      void this.el.offsetWidth;
      this.el.classList.add('show');
    }
  }

  serialize() {
    return { d: [...this.done], off: this.off };
  }
  restore(s) {
    if (!s) return;
    this.done = new Set(s.d || []);
    this.off = !!s.off;
  }
}
