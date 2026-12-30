// A crane load that hangs too low stays on this side of a wall it is steered into: it is not thrown up onto
// it, it slides along it, asks to be raised and goes on once it is high enough. The real crane with the easy
// controls takes every part of all six plots from its laydown spot straight to its slot.
// Run from tools/test-unit.mjs (plain Node, no renderer). `--report` prints every plot and phase.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
const { boot } = await import('./stand-world.mjs');
const { lugAt } = await import('../src/game/plot.js');
const { Hud } = await import('../src/ui/hud.js');

const report = process.argv.includes('--report');
const MAX_RISE = 0.25; // m per frame
const unit = (v) => Math.max(-1, Math.min(1, v));
const failures = [];
// `--run=2` for one of them only
const only = process.argv.find((a) => a.startsWith('--run='))?.slice(6);
const runs = [[30, 1, 0], [60, 1, 0], [30, 2.05, 0], [60, 2.05, 0], [30, 2.05, 1], [30, 1, 2]].filter((_, i) => i === +only);

// Sit in the crane with a stick for the hook and one for the winch.
function seat(g) {
  const c = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 }, idle: { x: 0, y: 0 } };
  g.input = { fleetIndex: null, lastDevice: 'keyboard', keyLabel: (code) => code.slice(3), axis: (n) => c[n] || c.idle, down: () => false, consume: () => false };
  g.active = g.crane;
  g.crane.occupied = true;
  g.crane.resolveCollisions = () => {}; // it stands on its outriggers: two thirds of the time went into this
  return c;
}
// Push the sticks towards a point; returns how far the hook is from it.
function aim(crane, c, to) {
  const C = crane.toWorld(0, crane.pivotZ, {}), h = crane.hook;
  const r = Math.hypot(h.x - C.x, h.z - C.z), want = Math.hypot(to.x - C.x, to.z - C.z);
  const d = Math.atan2(to.x - C.x, to.z - C.z) - Math.atan2(h.x - C.x, h.z - C.z);
  c.move.y = unit((want - r) * 0.8 / crane.winchBoost);
  c.move.x = unit(-Math.atan2(Math.sin(d), Math.cos(d)) * want * 0.8 / crane.winchBoost);
  return Math.hypot(h.x - to.x, h.z - to.z);
}
// m the boom tip is past the wall that holds the load
function ahead({ wall, hook, tipObj }) {
  const tip = tipObj.getWorldPosition(hook.clone());
  return Math.max((tip.x - hook.x) * wall.x, (tip.z - hook.z) * wall.z);
}

if (!only) {
  // every run in a thread of its own
  const { Worker } = await import('node:worker_threads');
  await Promise.all(['0', '1', '2', '3', '4', '5', 'hold'].map((run) => new Promise((done, fail) => {
    const w = new Worker(new URL(import.meta.url), { argv: [...process.argv.slice(2), '--run=' + run] });
    w.on('error', fail).on('exit', (code) => (code ? fail(new Error(`wall-test --run=${run} failed`)) : done()));
  })));
} else try {
  for (const [fps, winch, street] of runs) {
    const g = boot({}, { street }), { crane } = g, c = seat(g), sounds = [];
    g.audio.play = (name) => sounds.push(name);
    crane.winchBoost = winch;
    crane.controlScheme = 'simple';
    const step = () => { g.time += 1 / fps; crane.update(1 / fps, g.input); };
    for (let i = street === 2 ? 4 : 0; i < 6; i++) { // (A to D of the third street are those of the first)
      const p = g.jobs.plots[i];
      g.jobs.current = i;
      g.jobs.fastForward(p, { ph: 0, el: [] }, false);
      for (let ph = 0; ph < p.phases.length; ph++) {
        if (ph) p.startElements(ph);
        crane.resetTools();
        crane.place(200, 200, 0);
        const spot = g.jobs.parkingSpot(crane);
        crane.place(spot.x, spot.z, spot.heading);
        crane.setMode('work');
        crane.outrig = 1;
        c.move.x = c.move.y = c.tool.y = 0;
        for (let k = 0; k < 14 * fps; k++) step();
        let worst = 0, wide = 0, fast = 0, held = 0, bumps = 0, longest = 0;
        for (const el of p.activeElements().reverse()) {
          const start = { pos: el.pos.clone(), yaw: el.yaw };
          let pose = null; // of the boom right above its lugs
          for (const lift of [0.5, 1.2, 2.4]) {
            const name = `street ${street + 1}, ${p.id} ${p.phases[ph].id} ${p.activeElements().indexOf(el)}, lifted ${lift} m, ${fps} fps, winch ${winch}`;
            // hooked on right above its lugs, with the boom where it would be by then
            const lug = lugAt(el);
            c.tool.y = 0;
            if (pose) {
              for (const key of ['slew', 'luff', 'ext', 'reach']) crane[key] = pose[key];
              for (const key in crane.vel) crane.vel[key] = 0;
              crane.applyBoom();
              crane.root.updateMatrixWorld(true);
              crane.resetHook();
              crane.hook.copy(pose.at);
            } else for (let k = 0, still = 0; still < fps / 2; k++) {
              still = aim(crane, c, lug) < 0.15 ? still + 1 : 0;
              assert.ok(k < 60 * fps, name + ': never above its lugs');
              step();
            }
            c.move.x = c.move.y = 0;
            if (!pose) for (let k = 0; k < fps; k++) step();
            pose ||= { slew: crane.slew, luff: crane.luff, ext: crane.ext, reach: crane.reach, at: crane.hook.clone() };
            crane.ropeLen = crane.tipWorld().y - lug.y - 1.4;
            crane.hook.y = lug.y + 1.4;
            crane.hookVel.set(0, 0, 0);
            crane.toggleHook();
            assert.ok(crane.load === el, name + ': hooked on'); // no equal(): its message would print the whole valley
            let rise = 0, blocked = 0, free = 0, touch = 0, swing = 0, fling = 0, y = el.pos.y, n = 0;
            const s0 = sounds.length;
            const tick = () => {
              step();
              rise = Math.max(rise, el.pos.y - y);
              y = el.pos.y;
              if (crane.held > 0) { blocked++; free = 0; } else free++;
              // let go by the wall it does not shoot off: steered both ways at once it does 3.2 * 1.41 m/s
              touch = crane.wall.x || crane.wall.z ? touch + 1 : 0;
              if (touch > 1.5 * fps) swing = Math.max(swing, ahead(crane));
              if (blocked && free < fps * 2) fling = Math.max(fling, Math.hypot(crane.hookVel.x, crane.hookVel.z) / crane.winchBoost);
              n++;
            };
            c.tool.y = 1;
            while (el.pos.y < start.pos.y + lift && n < 30 * fps) tick();
            c.tool.y = 0;
            // straight to the slot; the player raises it when asked to, and lowers it over its slot
            const goal = lugAt(el, el.slot);
            let done = false, wait = 0;
            for (n = 0; n < 90 * fps && !done; ) {
              const off = aim(crane, c, goal), s = p.checkSlot(el);
              // half a second to read the cue
              wait = crane.held > 0 ? wait + 1 : 0;
              c.tool.y = wait > fps / 2 || (s.aligned && el.pos.y < el.slot.y - 0.3) ? 1 : off < 0.3 && s.dyaw < 0.1 && el.pos.y > el.slot.y + 0.05 ? -1 : 0;
              tick();
              done = s.ok && s.dist < 0.3 && s.dyaw < 0.1;
            }
            c.move.x = c.move.y = c.tool.y = 0;
            worst = Math.max(worst, rise);
            wide = Math.max(wide, swing);
            fast = Math.max(fast, fling);
            if (swing > 1.2) failures.push(`${name}: the boom tip stayed ${swing.toFixed(2)} m past the wall`);
            if (fling > 4.8) failures.push(`${name}: flung at ${fling.toFixed(1)} m/s`);
            longest = Math.max(longest, n / fps);
            held += blocked > 0;
            bumps = Math.max(bumps, sounds.slice(s0).filter((s) => s === 'bump').length);
            if (rise > MAX_RISE) failures.push(`${name}: thrown up by ${rise.toFixed(2)} m`);
            if (!done) failures.push(`${name}: not in its slot, ${JSON.stringify([p.checkSlot(el), el.pos.y - el.slot.y, crane.held])}`);
            // back to where it waited
            crane.load = null;
            crane.freeLoad();
            crane.hang.x = crane.hang.z = 0;
            el.hooked = el.ghost.visible = false;
            el.state = 'laydown';
            el.pos.copy(start.pos);
            el.yaw = start.yaw;
          }
          p.place(el, true);
        }
        if (report) console.log(`street ${street + 1}, ${p.id} ${p.phases[ph].id}, ${fps} fps, winch ${winch}: up by ${worst.toFixed(2)} m at most, held back ${held} times, ${bumps} bumps, ${wide.toFixed(2)} m past the wall, ${fast.toFixed(1)} m/s, ${longest.toFixed(0)} s`);
      }
    }
  }
  assert.deepEqual(failures.slice(0, 12), [], `${failures.length} failures`);

  // ---------- the stick held into a wall, with either set of controls ----------
  if (only === 'hold') for (const scheme of ['simple', 'full']) for (const winch of [1, 2.05]) for (const fps of [30, 60]) {
    const name = `${scheme} controls, ${fps} fps, winch ${winch}`;
    const g = boot({}, { street: 0 }), { crane } = g, c = seat(g), p = g.jobs.plots[0], sounds = [];
    g.audio.play = (n) => sounds.push(n);
    g.jobs.current = 0;
    g.jobs.fastForward(p, { ph: 0, el: [] }, false);
    crane.winchBoost = winch;
    crane.controlScheme = 'simple';
    // behind the back wall, the boom across the house: outwards and back lead through it
    crane.place(p.def.x, p.def.z + p.design.D / 2 + 5, Math.PI);
    crane.setMode('work');
    crane.outrig = 1;
    const step = () => { g.time += 1 / fps; crane.update(1 / fps, g.input); };
    for (let k = 0; k < 14 * fps; k++) step();
    // three walls stand, the fourth panel hangs in the room, a metre above the slab
    const el = p.activeElements().reduce((a, b) => (b.slot.x < a.slot.x ? b : a));
    for (const o of p.activeElements()) if (o !== el) p.place(o, true);
    const beside = { x: p.def.x, z: p.def.z }; // inside the house
    for (let k = 0; k < 8 * fps; k++) { aim(crane, c, beside); step(); }
    c.move.x = c.move.y = 0;
    for (let k = 0; k < fps; k++) step();
    el.plot = p;
    el.state = 'hooked';
    el.hooked = true;
    el.yaw = el.slot.yaw + 0.3;
    crane.load = el;
    crane.rigging = 1.5;
    crane.liftFrom = null;
    const low = el.slot.y + 1;
    crane.hang.x = crane.hang.z = 0;
    crane.hook.y = low + crane.rigging + el.built.lift.y;
    crane.ropeLen = crane.tipWorld().y - crane.hook.y;
    crane.hookVel.set(0, 0, 0);
    crane.controlScheme = scheme;
    let y = null, rise = 0;
    const tick = () => { step(); if (y != null) rise = Math.max(rise, el.pos.y - y); y = el.pos.y; };
    tick();
    for (const way of ['x', 'turn', 'y', 'back']) {
      c.move.x = way === 'x' ? 1 : 0;
      c.move.y = way === 'y' ? 1 : way === 'back' ? -1 : 0;
      c.aux.x = way === 'turn' ? 1 : 0;
      let far = 0, touch = 0;
      const s0 = sounds.length;
      for (let k = 0; k < 8 * fps; k++) {
        tick();
        touch = crane.wall.x || crane.wall.z ? touch + 1 : 0;
        if (touch > 2 * fps) far = Math.max(far, ahead(crane));
      }
      const knocks = sounds.slice(s0).filter((s) => s === 'bump').length;
      assert.ok(rise <= MAX_RISE, `${name}, ${way}: up by ${rise.toFixed(2)} m in one frame`);
      if (report) console.log(`${name}, ${way}: tip ${far.toFixed(2)} m ahead, load ${(el.pos.y - low).toFixed(2)} m, held ${crane.held > 0}, ${knocks} bumps, wall ${JSON.stringify(crane.wall)}`);
      assert.ok(knocks <= 2, `${name}, ${way}: ${knocks} bumps in 8 s`);
      if (way === 'x') assert.ok(crane.held > 0 && knocks && Math.abs(el.pos.y - low) < 0.5, `${name}: held at its height, ${(el.pos.y - low).toFixed(2)}`);
      if (way === 'x') {
        const hud = Object.assign(Object.create(Hud.prototype), { game: g, promptEl: document.createElement('div') });
        hud.updatePrompt();
        assert.equal(hud._prompt, 'Raise the load', name);
      }
      if (scheme === 'simple') assert.ok(far < 1.2, `${name}, ${way}: tip ${far.toFixed(2)} m ahead`);
    }
  }
} finally {
  globalThis.document = previous;
}
if (!only) console.log('walls passed');
