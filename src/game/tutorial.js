import { listen, later, cancel } from '../core/session.js';
// Training: a guided first job, one small verified action at a time. Each step has a big live
// illustration of the controls (keycaps / gamepad / touch), an arrow in the world pointing at
// the target, a progress bar where it makes sense, and a check mark when it is done.
// Steps run in order; anything the player already did is skipped, and if a step's
// precondition breaks (bucket emptied, mixer out of concrete...) the card says how to recover.
// Steps that end in a payout say so up front (pays), so the next reward is always in sight.
import * as THREE from 'three';
import { keyLabels, ICON, scoopArt, wasd, either, keys, pad, mouse, GlyphSync } from '../ui/glyphs.js';
import { ZONES, PLANT_BAY } from '../world/layout.js';
import { wrapAngle, formatMoney } from '../core/util.js';
import { PRICES, deliveryText, concreteGoal, needsConcrete, pourProgress } from './jobs.js';
import { nextGoal } from './goals.js';
import { tippable } from '../vehicles/truck.js';
import { t, tk } from '../core/i18n.js';
import { deviceInUse } from '../core/input.js';

const DEVICE = { keyboard: 'kb', gamepad: 'pad', touch: 'touch' }; // the name of its words and pictures on a card
const DEMO_S = 9; // seconds of nobody touching the first card before the excavator demonstrates it

const NEAR_M = 25, AWAY_M = 35; // m from the Spoil Yard: closer, the card says to back in; beyond, to drive there again

const AT_PIT_M = 20; // m from the pit: as long as the truck is closer, a part load is to be filled up first

const PHASES = [tk('On foot'), tk('Digging'), tk('Hauling'), tk('Concrete'), tk('Crane')];

// mini on-screen controls for the touch version of the illustrations
const tStick = (dir, label) => `<span class="tg-stick"><i class="d-${dir}"></i><em>${label}</em></span>`;
const tBtn = (icon, label) => `<span class="tg-btn"><i>${ICON[icon]}</i><em>${label}</em></span>`;
const plus = '<i class="tg-plus">+</i>';

class Marker {
  constructor(scene) {
    const hdr = (r, g, b) => new THREE.Color(r, g, b);
    this.group = new THREE.Group();
    const matA = new THREE.MeshBasicMaterial({ color: hdr(2.4, 1.6, 0.15), depthTest: false, depthWrite: false, transparent: true, opacity: 0.95, toneMapped: false });
    this.matA = matA;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.9, 20), matA);
    cone.rotation.x = Math.PI;
    cone.position.y = 0.45;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.8, 12), matA);
    shaft.position.y = 1.3;
    this.arrow = new THREE.Group();
    this.arrow.add(cone, shaft);
    this.arrow.renderOrder = 20;
    cone.renderOrder = shaft.renderOrder = 20;
    const ringMat = new THREE.MeshBasicMaterial({ color: hdr(2.2, 1.5, 0.1), transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    this.ring = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.45, 48), ringMat);
    this.ring.rotation.x = -Math.PI / 2;
    this.group.add(this.arrow, this.ring);
    this.group.visible = false;
    scene.add(this.group);
    this.t = 0;
  }
  show(target, terrain, dt, camera = null) {
    if (!target) {
      this.group.visible = false;
      return;
    }
    this.t += dt;
    this.group.visible = true;
    const gy = terrain.heightAt(target.x, target.z);
    this.ring.visible = target.ring !== false;
    this.ring.position.set(target.x, (target.ringY ?? gy) + 0.06, target.z);
    const s = (target.r || 1.3) / 1.3 * (1 + 0.08 * Math.sin(this.t * 4));
    this.ring.scale.setScalar(s);
    this.ring.material.opacity = 0.55 + 0.3 * Math.sin(this.t * 4);
    const y = (target.y ?? gy + 2.2) + 0.35 * Math.abs(Math.sin(this.t * 3));
    this.arrow.position.set(target.x, y, target.z);
    this.arrow.rotation.y += dt * 1.6;
    // right in front of the lens it is just a yellow blur: fade it out up close
    const cd = camera ? camera.position.distanceTo(this.arrow.position) : 99;
    this.matA.opacity = 0.95 * Math.min(1, Math.max(0, (cd - 4) / 6));
  }
}

export class Tutorial {
  constructor(game) {
    this.game = game;
    this.done = new Set();
    this.seen = new Set(); // steps this player has had a card for: the counter counts these
    this.off = false;
    this.finished = false;
    this.cur = null;
    this.el = null;
    this.timer = 0;
    this.okTimer = 0;
    this.sync = new GlyphSync();
    this.marker = new Marker(game.scene);
    this.mem = {}; // values captured when a step starts
    this.yawAcc = 0;
    this.lastYaw = null;
    this.stepTime = 0;
    this.steps = this.buildSteps();
    this.bonus = true; // still to be earned: only by a new player's first course, finished without skipping
  }

  // ---------- the course ----------
  buildSteps() {
    const g = this.game;
    const I = g.input;
    const ex = () => g.excavator, tr = () => g.truck, mx = () => g.mixer, cr = () => g.crane;
    const plot = () => g.jobs?.plot;
    const st = () => (plot() ? plot().state : 'none');
    // A shipment may already be staged while the previous phase is still playable.
    const craneIndex = () => st() === 'delivery' ? plot().pendingPhase : plot()?.phaseIndex;
    const cranePhase = () => plot()?.phases?.[craneIndex()] || plot()?.phases?.[0];
    const hookTitle = () => {
      switch (cranePhase()?.title) {
        case 'Set the floor slabs': return t('Hook a floor slab');
        case 'Set the roof slabs': return t('Hook a roof slab');
        case 'Set the roof': return t('Hook a roof section');
        default: return t('Hook a wall panel');
      }
    };
    const elementPhase = () => !['dig', 'pour', 'cure', 'finish', 'done', 'locked', 'delivery', 'none'].includes(st());
    const after = (s) => {
      const order = ['dig', 'pour', 'cure', 'delivery'];
      const i = order.indexOf(st());
      return i === -1 ? true : i > order.indexOf(s);
    };
    // on the outlined spot or anywhere else that reaches every part; near the house if there is no outline
    const parked = () => {
      if (st() !== 'delivery' && !elementPhase()) return false;
      const spot = g.jobs.parkingSpot();
      return spot ? d2(cr().pos, spot) < 2 : !!plot().parking || d2(cr().pos, plot().def) < 15;
    };
    const d2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
    const vehTarget = (v, h = 4.4) => ({ x: v.pos.x, z: v.pos.z, y: g.world.terrain.heightAt(v.pos.x, v.pos.z) + h, r: 2.6 });
    const pitTarget = () => { const p = plot(); return { x: p.def.x, z: p.def.z, r: 2.4 }; };
    const bedWorld = () => { const t = tr(); const w = t.toWorld(0, -1.2); return { x: w.x, z: w.z, y: t.y + 3.6, ring: false }; };
    const spoil = ZONES.spoil;
    // Metres still to drive to the yard, by its road: plot C is closer than that as the crow flies.
    const yardMetres = () => {
      const { x, z } = tr().pos;
      return g.jobs.inSpoilYard(x, z, 4) ? 0 : Math.abs(x - spoil.x) + Math.abs(z - spoil.z - spoil.d / 2);
    };
    let near = false;
    const backingUp = () => (near = yardMetres() < (near ? AWAY_M : NEAR_M));
    // Both cards describe one delivery. Let the driver reposition until unloading starts.
    const unloading = () => this.cur?.id === 'tip' && (tr().tip > 0 || !!tr().autoTip);
    const delivered = () => {
      if (st() !== 'dig') return true;
      // While tipping, allow the last trickle. Once lowered, TIP is unavailable below MIN_TIP.
      const load = tr().load();
      if (tippable(load) || (load >= 0.3 && unloading())) return false;
      return plot().spoil > (this.cur?.id === 'tip' ? this.mem.creditTarget : 0);
    };
    const loaded = () => g.active === tr() && (tippable(tr().load()) || unloading());
    // In the truck with less than the pit still needs, and not yet on the way: no load to send a new player off with.
    const lacking = () => {
      const p = plot(), truck = tr(), J = g.jobs;
      if (st() !== 'dig' || g.active !== truck || J.spoilNeeded(p) <= 0 || d2(truck.pos, p.def) > AT_PIT_M) return false;
      const load = truck.load();
      return load < J.loadTarget() && !J.soilForYard(load) && !J.inSpoilYard(truck.pos.x, truck.pos.z, 4);
    };
    const filled = () => tr().load() >= g.jobs.loadTarget() || (loaded() && !lacking()) || st() !== 'dig';
    const reload = (dev) => g.active !== tr() ? back('dump truck', '2')(dev) : t('The truck is empty — head back and load it up again.');
    const assist = () => ex().controlScheme === 'assist';
    // "get back into X" in the words of the device in use
    const shortcut = t('Hold <b>Y</b>, choose with ← →, then release <b>Y</b>.');
    const BACK = {
      excavator: [tk('Get back into the excavator — tap its button at the bottom.'), tk('Get back into the excavator.'), tk('Get back into the excavator (<b>{key}</b>).')],
      'dump truck': [tk('Get back into the dump truck — tap its button at the bottom.'), tk('Get back into the dump truck.'), tk('Get back into the dump truck (<b>{key}</b>).')],
      mixer: [tk('Get back into the mixer — tap its button at the bottom.'), tk('Get back into the mixer.'), tk('Get back into the mixer (<b>{key}</b>).')],
      crane: [tk('Get back into the crane — tap its button at the bottom.'), tk('Get back into the crane.'), tk('Get back into the crane (<b>{key}</b>).')],
    };
    const back = (name, key) => (dev) => t(BACK[name][dev === 'touch' ? 0 : dev === 'pad' ? 1 : 2], { key: I.keyLabel('Digit' + key) }) + (dev === 'pad' ? ' ' + shortcut : '');
    const base = (amount) => () => Math.round(amount * g.jobs.payMultiplier());
    const modeKey = (dev, kb, padBtn, touchBtn) => (dev === 'kb' ? `<b>${I.keyLabel(kb)}</b>` : dev === 'pad' ? `<b>${padBtn}</b>` : `<b>${t(touchBtn)}</b>`);
    // the keyboard's arrows in a text, each with its letter for keyboards where the arrows are hard to reach:
    // the digging lessons need all four, the other machines only up and down
    const ijkl = () => ({
      ...keyLabels(I, 'WSAD'),
      up: '↑ / ' + I.keyLabel('KeyI'), down: '↓ / ' + I.keyLabel('KeyK'),
      left: '← / ' + I.keyLabel('KeyJ'), right: '→ / ' + I.keyLabel('KeyL'),
    });
    const zx = () => ({ ...keyLabels(I, 'WASDQE'), up: '↑ / ' + I.keyLabel('KeyZ'), down: '↓ / ' + I.keyLabel('KeyX') });
    const requiresDig = {
      pre: () => g.active === ex() && ex().mode === 'dig',
      alt: dev => g.active !== ex() ? back('excavator', '1')(dev)
        : t('Switch to dig mode with {key}.', { key: modeKey(dev, 'Tab', 'X', tk('DIG')) }),
    };
    // Keep phase prompts stable between ticks. Only complete() fills the last 10%.
    // hold: the card keeps the size it had with the button on it, so nothing jumps while the arm works.
    const cycle = (text, art, fraction) => ({
      ...requiresDig, title: t('Scoop and load'), text: { kb: text },
      kb: () => scoopArt(art), progress: () => fraction, hold: true,
    });
    // press: the card asks for one press of one key, and its picture can be clicked instead (pressKey). It names
    // the button behind the key; 'action' is the row of scoops, as a mouse cannot hold the key down.
    // locked on by a thumb, or by a click on the key of the card: a gamepad has only its button
    const repeating = () => this.device() !== 'pad' && g.active === ex() && assist() && ex().mode === 'dig'
      && ex().assist?.auto && tr().load() < g.jobs.loadTarget();
    const repeatCue = {
      ...requiresDig, title: t('Scoop and load'), press: 'action', lit: true,
      kb: () => keys(I, 'Space'), touch: () => tBtn('dig', t('Stop')),
      text: { kb: t('Click or press <b>Space</b> to finish after this scoop.'), touch: t('Lift your thumb. Tap <b>STOP</b> to finish after this scoop.') },
      progress: () => scoopPhases[ex().assist.state]?.progress() ?? 0, hold: true,
    };
    const repeatFill = { ...repeatCue, title: t('Fill the truck'), progress: () => tr().load() / g.jobs.loadTarget() };
    // "1.2 of 3 m³ loaded": the whole amount reads like the one on the contract card
    let topped, toppedFor;
    const topUp = () => {
      const { spoilTarget, spoil } = plot(), load = tr().load();
      const n = Math.floor(load * 10 + 1e-6) / 10, of = Math.round(Math.min(tr().capacity * 0.9, spoilTarget - spoil) * 10) / 10;
      if (toppedFor !== n + '/' + of) {
        toppedFor = n + '/' + of;
        topped = {
          title: t('Fill the truck'), press: 'v1', pre: () => g.active === tr(), alt: back('excavator', '1'),
          kb: () => keys(I, 'Digit1'), pad: () => pad('Y'), touch: () => tBtn('dig', t('Excavator')),
          text: {
            get kb() { return t('<b>{n}</b> of {of} m³ loaded. Back to the excavator (<b>{key}</b>) and fill it up.', { n, of, key: I.keyLabel('Digit1') }); },
            pad: t('<b>{n}</b> of {of} m³ loaded. Back to the excavator and fill it up.', { n, of }) + ' ' + shortcut,
            touch: t('<b>{n}</b> of {of} m³ loaded. Tap <b>Excavator</b> and fill it up.', { n, of }),
          },
          target: () => vehTarget(ex()),
          progress: () => tr().load() / g.jobs.loadTarget(),
        };
      }
      return topped;
    };
    const digging = cycle(t('Digging…'), 'cut', 0.2);
    const dumping = cycle(t('Dumping into the truck…'), 'dump', 0.9);
    const scoopPhases = {
      aim: digging, cut: digging, scoop: digging,
      lift: cycle(t('Lifting the bucket…'), 'lift', 0.5),
      swing: cycle(t('Swinging to the truck…'), 'swing', 0.75),
      dump: dumping, rest: dumping,
    };
    const steps = [
      {
        id: 'look', ph: 0, title: t('Look around'),
        kb: () => mouse('drag'), pad: () => pad('RS'), touch: () => tStick('any', t('swipe')),
        text: { kb: t('Hold the <b>left mouse button</b> and drag to turn the camera. The wheel zooms.'), pad: t('Use the <b>right stick</b> to look around.'), touch: t('Swipe on an empty part of the screen to look around.') },
        progress: () => Math.min(1, this.yawAcc / 1.2),
        done: () => this.yawAcc > 1.2 || this.stepTime > 14 || !!g.active,
      },
      {
        id: 'walk', ph: 0, title: t('Walk to the excavator'),
        kb: () => wasd(I), pad: () => pad('LS'), touch: () => tStick('up', t('left stick')),
        text: { get kb() { return t('<b>{KeyW} {KeyA} {KeyS} {KeyD}</b> to walk, hold <b>Shift</b> to run. Follow the yellow arrow.', keyLabels(I, 'WASD')); }, pad: t('Walk with the <b>left stick</b>. Follow the yellow arrow.'), touch: t('Walk with the <b>left stick</b>. Follow the yellow arrow.') },
        target: () => vehTarget(ex()),
        done: () => !!g.active || d2(g.player.pos, ex().pos) < 6.5,
      },
      {
        id: 'getin', ph: 0, title: t('Climb in'), wants: 'interact',
        kb: () => keys(I, 'KeyF'), pad: () => pad('Y'), touch: () => tBtn('enter', t('Get in')),
        text: { get kb() { return t('Press <b>{KeyF}</b> next to the machine to climb into the cab.', keyLabels(I, 'F')); }, pad: t('Press <b>Y</b> next to the machine to climb in.'), touch: t('Tap <b>GET IN</b>.') },
        target: () => vehTarget(ex()),
        pre: () => (!g.active && d2(g.player.pos, ex().pos) < 9) || g.active === ex(),
        alt: (dev) => (g.active && g.active !== ex()
          ? (dev === 'touch' ? t('You are in another machine — tap the <b>Excavator</b> button.') : dev === 'pad' ? t('Excavator') + ' · ' + shortcut : t('You are in another machine — press <b>{Digit1}</b> for the excavator.', keyLabels(I, '1')))
          : t('Walk back to the excavator first.')),
        done: () => g.active === ex() || this.done.has('digmode'),
      },
      {
        id: 'digmode', ph: 1, title: t('Switch to dig mode'), wants: 'mode',
        kb: () => keys(I, 'Tab'), pad: () => pad('X'), touch: () => tBtn('dig', t('Dig')),
        text: { kb: t('Press <b>Tab</b>. In dig mode the keys work the arm instead of the tracks.'), pad: t('Press <b>X</b>. In dig mode the sticks work the arm.'), touch: t('Tap <b>DIG</b>. The sticks now work the arm.') },
        pre: () => g.active === ex(), alt: back('excavator', '1'),
        done: () => ex().mode === 'dig',
      },
      {
        id: 'auto', ph: 1, title: t('Scoop and load'), wants: 'action', way: 'auto', starter: 'bucket',
        phase: () => repeating() ? repeatCue : scoopPhases[ex().assist?.state],
        progress: () => 0,
        kb: () => keys(I, 'Space'), pad: () => pad('A'), touch: () => tBtn('dig', t('Scoop')),
        text: { kb: t('Press <b>Space</b> or click: the arm digs, swings and loads by itself.'), pad: t('Press <b>A</b>: the arm digs, swings and loads by itself.'), touch: t('Tap <b>SCOOP</b> once to dig and load. Hold to repeat.') },
        target: pitTarget,
        ...requiresDig,
        done: () => tr().load() > 0.3,
      },
      {
        phase: () => lacking() ? topUp() : repeating() ? repeatFill : null,
        id: 'fillauto', ph: 1, title: t('Fill the truck'), wants: 'action', way: 'auto', starter: 'load',
        press: 'action',
        kb: () => keys(I, 'Space'), pad: () => pad('A'), touch: () => tBtn('dig', t('Scoop')),
        text: { kb: t('Hold <b>Space</b> or click it here to dig until the bar is full.'), pad: t('Hold <b>A</b> to keep digging until the bar is full.'), touch: t('Hold <b>SCOOP</b> to repeat until the bar fills.') },
        ...requiresDig,
        progress: () => tr().load() / g.jobs.loadTarget(),
        done: filled,
      },
      {
        id: 'lower', ph: 1, way: 'hand', title: t('Lower the bucket'),
        kb: () => keys(I, 'KeyS') + plus + either(I, ['ArrowUp'], ['KeyI']), pad: () => pad('LS') + plus + pad('RS'), touch: () => tStick('down', t('left')) + plus + tStick('up', t('right')),
        text: { get kb() { return t('Hold <b>{KeyS}</b> to lower the arm and <b>{up}</b> to reach out, until the bucket bites inside the <b>white outline</b>.', ijkl()); }, pad: t('Left stick <b>down</b> lowers the arm, right stick <b>up</b> reaches out. Dig inside the <b>white outline</b>.'), touch: t('Left stick <b>down</b> lowers the arm, right stick <b>up</b> reaches out. Dig inside the <b>white outline</b>.') },
        target: pitTarget,
        ...requiresDig,
        done: () => (g.active === ex() && ex().mode === 'dig' && ex()._before && ex()._before.want > 0.02) || ex().fill > 0.05 || tr().load() > 0.3,
      },
      {
        id: 'scoop', ph: 1, way: 'hand', title: t('Scoop it up'),
        kb: () => either(I, ['ArrowDown'], ['KeyK']) + plus + either(I, ['ArrowLeft'], ['KeyJ']), pad: () => pad('RS'), touch: () => tStick('left', t('right stick')),
        text: { get kb() { return t('Pull the bucket toward you with <b>{down}</b> and curl it with <b>{left}</b> to fill it.', ijkl()); }, pad: t('Right stick <b>down</b> pulls in, <b>left</b> curls the bucket to fill it.'), touch: t('Right stick <b>down</b> pulls in, <b>left</b> curls the bucket to fill it.') },
        target: pitTarget,
        progress: () => ex().fill / ex().capacity,
        pre: () => g.active === ex(), alt: back('excavator', '1'),
        done: () => ex().fill >= ex().capacity * 0.55 || tr().load() > 0.3,
      },
      {
        id: 'swing', ph: 1, way: 'hand', title: t('Swing over the truck'),
        kb: () => keys(I, 'KeyW') + plus + either(I, ['ArrowUp'], ['KeyI']) + plus + keys(I, 'KeyA', 'KeyD'), pad: () => pad('LS') + plus + pad('RS'), touch: () => tStick('up', t('left')) + plus + tStick('up', t('right')),
        text: { get kb() { return t('Lift with <b>{KeyW}</b>, reach out with <b>{up}</b> and swing with <b>{KeyA}</b> / <b>{KeyD}</b> until the bucket is over the truck body.', ijkl()); }, pad: t('Left stick <b>up</b> lifts, right stick <b>up</b> reaches out, left stick <b>sideways</b> swings. Get the bucket over the truck body.'), touch: t('Left stick <b>up</b> lifts, right stick <b>up</b> reaches out, left stick <b>sideways</b> swings. Get the bucket over the truck body.') },
        target: bedWorld,
        pre: () => g.active === ex() && (ex().fill > 0.12 || tr().load() > 0.3),
        alt: (dev) => (g.active !== ex() ? back('excavator', '1')(dev) : t('The bucket is empty — scoop another load inside the <b>white outline</b>.')),
        done: () => tr().load() > 0.3 || ex().predictsCatch(tr()),
      },
      {
        id: 'dump', ph: 1, way: 'hand', title: t('Dump it in the truck'), starter: 'bucket',
        kb: () => either(I, ['ArrowRight'], ['KeyL']), pad: () => pad('RS'), touch: () => tStick('right', t('right stick')),
        text: { get kb() { return t('Open the bucket with <b>{right}</b> to drop the dirt into the body.', ijkl()); }, pad: t('Right stick <b>right</b> opens the bucket.'), touch: t('Right stick <b>right</b> opens the bucket.') },
        target: bedWorld,
        start: () => ({ load: tr().load() }),
        pre: () => g.active === ex() && (ex().fill > 0.05 || tr().load() > 0.3),
        alt: (dev) => (g.active !== ex() ? back('excavator', '1')(dev) : t('The bucket is empty — scoop another load inside the <b>white outline</b>.')),
        done: (m) => tr().load() > Math.max(0.3, (m.load || 0) + 0.25),
      },
      {
        phase: () => lacking() ? topUp() : null,
        id: 'fill', ph: 1, way: 'hand', title: t('Fill the truck'), starter: 'load',
        kb: () => `<span class="tg-ic">${ICON.truck}</span>`, pad: () => `<span class="tg-ic">${ICON.truck}</span>`, touch: () => `<span class="tg-ic">${ICON.truck}</span>`,
        text: {
          kb: t('Dig, swing, dump — again, until the bar is full. One trip does the job.'),
          pad: t('Dig, swing, dump — again, until the bar is full. One trip does the job.'),
          touch: t('Dig, swing, dump — again, until the bar is full. One trip does the job.'),
        },
        ...requiresDig,
        // enough for what the plot still needs, never more than the body holds
        progress: () => tr().load() / g.jobs.loadTarget(),
        done: filled,
      },
      {
        id: 'totruck', ph: 2, title: t('Take the truck'), press: 'v2',
        kb: () => keys(I, 'Digit2'), pad: () => pad('Y'), touch: () => tBtn('truck', t('Truck')),
        text: { get kb() { return t('Press <b>{Digit2}</b> to jump straight into the dump truck.', keyLabels(I, '2')); }, pad: t('Dump Truck') + ' · ' + shortcut, touch: t('Tap the <b>Dump Truck</b> button at the bottom.') },
        target: () => vehTarget(tr(), 4.6),
        // once the truck was filled, a little lost on the way does not count
        done: () => (loaded() && this.done.has(assist() ? 'fillauto' : 'fill')) || st() !== 'dig',
      },
      {
        // the road there; close to the yard its phase takes over: turn round and back in
        id: 'haul', ph: 2, title: t('Drive to the Spoil Yard'),
        kb: () => wasd(I), pad: () => pad('RT') + pad('LS'), touch: () => tStick('up', t('left stick')),
        text: { get kb() { return t('<b>{KeyW}</b> gas, <b>{KeyS}</b> brake / reverse, <b>{KeyA} {KeyD}</b> steer. Follow the arrow to the Spoil Yard.', keyLabels(I, 'WSAD')); }, pad: t('<b>RT</b> gas, <b>left stick</b> steers. Follow the arrow to the Spoil Yard.'), touch: t('Left stick <b>↑</b> drives, <b>← →</b> steers. Follow the arrow to the Spoil Yard.') },
        phase: () => backingUp() && backIn,
        target: () => ({ x: spoil.x - 8, z: spoil.z + 16, r: 4 }),
        start: () => ({ d0: Math.max(30, Math.hypot(tr().pos.x - spoil.x, tr().pos.z - spoil.z)) }),
        progress: (m) => 1 - Math.hypot(tr().pos.x - spoil.x, tr().pos.z - spoil.z) / m.d0,
        pre: loaded, alt: reload,
        when: () => !unloading() && !tr().canTip(),
        done: delivered,
      },
      {
        id: 'tip', ph: 2, title: t('Tip the load'), wants: 'tip',
        kb: () => either(I, ['ArrowUp'], ['KeyZ']), pad: () => pad('RS'), touch: () => tBtn('tip', t('Tip')),
        text: { get kb() { return t('Stop. Hold <b>{up}</b> to unload, then <b>{down}</b> to lower the bed.', zx()); }, pad: t('Stop. Hold the <b>right stick up</b> to unload.'), touch: t('Stop and tap <b>TIP</b>. The bed empties and lowers itself.') },
        start: () => ({ creditTarget: plot().spoil + Math.min(0.5, tr().load() / 2) }),
        pre: loaded, alt: reload,
        done: delivered,
      },
      {
        id: 'finishdig', ph: 2, title: t('Finish the pit'), pays: base(PRICES.pitDone),
        kb: () => keys(I, 'Digit1') + keys(I, 'Digit2'), pad: () => pad('Y'), touch: () => tBtn('dig', t('Machines')),
        text: { get kb() { return t('Scoop by scoop, dig out everything inside the <b>white outline</b> and haul the spoil. <b>{Digit1}</b> and <b>{Digit2}</b> swap machines in a blink.', keyLabels(I, '12')); }, pad: t('Scoop by scoop, dig out everything inside the <b>white outline</b> and haul the spoil away.') + ' ' + shortcut, touch: t('Scoop by scoop, dig out everything inside the <b>white outline</b> and haul the spoil. The buttons at the bottom swap machines.') },
        phase: () => pitPrompt(),
        progress: () => {
          const p = plot();
          const needed = g.jobs.spoilNeeded(p);
          if (p.dug >= p.digTarget && needed === 0) return 1;
          return Math.min(0.99, (Math.min(1, p.dug / p.digTarget) + 1 - needed / p.spoilTarget) / 2);
        },
        done: () => st() !== 'dig',
      },
      {
        // the pit has just paid for the first upgrade, and the next drive is the one it speeds up.
        // Never in the way: getting into the mixer or half a minute without buying moves on
        id: 'upgrade', ph: 3, title: t('Your first upgrade'), press: 'shop',
        when: () => st() === 'pour' && nextGoal(g).ready,
        skipIf: () => st() === 'pour' && (g.active === mx() || plot().poured > 0.3 || (this.cur?.id === 'upgrade' && this.stepTime > 30)),
        kb: () => keys(I, 'KeyO'), pad: () => pad('Start'), touch: () => tBtn('wrench', t('Upgrades')),
        text: { get kb() { return t('You earned faster engines. Press <b>{KeyO}</b> or click the green button by your cash to buy them.', keyLabels(I, 'O')); }, pad: t('You earned faster engines. Press <b>Start</b> and open <b>Upgrades</b> to buy them.'), touch: t('You earned faster engines. Tap the green button by your cash and buy them.') },
        done: () => Object.values(g.upgrades || {}).some((n) => n > 0),
      },
      {
        id: 'mixer', ph: 3, title: t('Concrete time!'), press: 'v3',
        kb: () => keys(I, 'Digit3'), pad: () => pad('Y'), touch: () => tBtn('pour', t('Mixer')),
        text: { get kb() { return t('The formwork is set. Press <b>{Digit3}</b> to take the concrete mixer.', keyLabels(I, '3')); }, pad: t('Mixer') + ' · ' + shortcut, touch: t('The formwork is set. Tap the <b>Mixer</b> button.') },
        target: () => vehTarget(mx(), 4.6),
        pre: () => st() === 'pour' || after('pour'), alt: t('Finish the pit first.'),
        done: () => g.active === mx() || after('pour'),
      },
      {
        id: 'plant', ph: 3, title: t('Load at the plant'),
        kb: () => wasd(I), pad: () => pad('LS'), touch: () => tStick('up', t('left stick')),
        text: { kb: t('Drive <b>under the chute</b> at the Concrete Plant until the <b>hopper at the back</b> is below it, then stop. The drum fills itself.'), pad: t('Drive <b>under the chute</b> at the Concrete Plant until the <b>hopper at the back</b> is below it, then stop.'), touch: t('Drive <b>under the chute</b> at the Concrete Plant until the <b>hopper at the back</b> is below it, then stop.') },
        phase: () => bayCards[mx().bayCue],
        target: () => ({ x: PLANT_BAY.x, z: PLANT_BAY.z, r: 3.2 }),
        progress: () => mx().load / concreteGoal(mx(), plot()),
        pre: () => g.active === mx(), alt: back('mixer', '3'),
        skipIf: () => st() === 'pour' && !needsConcrete(mx(), plot()),
        done: () => after('pour'),
      },
      {
        id: 'pour', ph: 3, title: t('Pour the slab'), pays: base(PRICES.slabDone),
        kb: () => either(I, ['ArrowUp'], ['KeyZ']) + plus + keys(I, 'KeyQ', 'KeyE'), pad: () => pad('RS') + plus + pad('LB') + pad('RB'), touch: () => tStick('up', t('pour')) + plus + tStick('right', t('chute')),
        text: { get kb() { return t('Back up to the formwork. Hold <b>{up}</b> to pour, aim the chute with <b>{KeyQ}</b> / <b>{KeyE}</b> — ✓ or ✗ shows where it lands.', zx()); }, pad: t('Back up to the formwork. Right stick <b>up</b> pours, <b>LB</b> / <b>RB</b> aim the chute.'), touch: t('Back up to the formwork. Right stick <b>up</b> pours, <b>sideways</b> aims the chute.') },
        target: pitTarget,
        progress: () => { const p = plot(); return p ? pourProgress(p) : 1; },
        done: () => after('pour'),
      },
      {
        id: 'wait', ph: 3, title: t('Nice pour!'), info: true,
        kb: () => `<span class="tg-ic">${ICON.star}</span>`, pad: () => `<span class="tg-ic">${ICON.star}</span>`, touch: () => `<span class="tg-ic">${ICON.star}</span>`,
        text: { get kb() { return t('The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile (<b>{Digit4}</b>).', keyLabels(I, '4')); }, pad: t('The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile.'), touch: t('The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile.') },
        done: () => elementPhase() || g.active === cr(),
      },
      {
        id: 'crane', ph: 4, title: t('Take the crane'), press: 'v4',
        kb: () => keys(I, 'Digit4'), pad: () => pad('Y'), touch: () => tBtn('hook', t('Crane')),
        text: { get kb() { return t('Press <b>{Digit4}</b> to take the mobile crane.', keyLabels(I, '4')); }, pad: t('Crane') + ' · ' + shortcut, touch: t('Tap the <b>Crane</b> button.') },
        target: () => vehTarget(cr(), 5),
        done: () => g.active === cr() || this.done.has('setup'),
      },
      {
        id: 'park', ph: 4, title: t('Park by the house'),
        kb: () => wasd(I), pad: () => pad('LS'), touch: () => tStick('up', t('left stick')),
        text: { get kb() { return t(cranePhase()?.title || 'Set the wall panels') + ' · ' + t('Park where the crane can reach the parts and their blue outlines.'); } },
        // the slab still cures for a moment before the spot is known
        target: () => { const p = plot(); return g.jobs.parkingSpot() || (p && !p.parking ? { x: p.def.x, z: p.def.z, r: 5, label: tk('Park by the house') } : null); },
        pre: () => g.active === cr(), alt: back('crane', '4'),
        done: () => cr().mode === 'work' || (g.active === cr() && Math.abs(cr().speed) < 0.6 && parked()),
      },
      {
        id: 'setup', ph: 4, title: t('Set up the crane'), wants: 'mode', press: 'mode',
        kb: () => keys(I, 'Tab'), pad: () => pad('X'), touch: () => tBtn('setup', t('Set up')),
        text: { kb: t('Press <b>Tab</b> to put the outriggers down. No driving while they are out.'), pad: t('Press <b>X</b> to put the outriggers down.'), touch: t('Tap <b>SET UP</b> to put the outriggers down.') },
        pre: () => g.active === cr() && cr().mode === 'drive',
        alt: dev => g.active !== cr() ? back('crane', '4')(dev) : t('Setting up outriggers…'),
        done: () => cr().mode === 'work' && cr().outrig > 0.98,
      },
      {
        id: 'hook', ph: 4, get title() { return hookTitle(); }, wants: 'action',
        kb: () => wasd(I) + plus + either(I, ['ArrowDown'], ['KeyX']) + plus + keys(I, 'Space'), pad: () => pad('LS') + plus + pad('RS') + plus + pad('A'), touch: () => tStick('any', t('hook')) + plus + tStick('down', t('hoist')) + plus + tBtn('hook', t('Hook')),
        text: { get kb() { return t('Move the hook over the piece with <b>{KeyW} {KeyA} {KeyS} {KeyD}</b>, lower it with <b>{down}</b> onto the lugs, then press <b>Space</b>.', zx()); }, pad: t('Left stick moves the hook, right stick <b>down</b> lowers it. Press <b>A</b> over the lugs.'), touch: t('Left stick moves the hook, right stick <b>down</b> lowers it. Tap <b>HOOK</b> over the lugs.') },
        target: () => { const w = g.jobs.waypoint(); return w ? { x: w.x, z: w.z, y: (w.y ?? 0) + 2.2, ring: false, dist: w.dist } : null; },
        pre: () => elementPhase() && g.active === cr() && cr().mode === 'work',
        alt: (dev) => (!elementPhase() ? t(deliveryText(cranePhase())[0]) : g.active !== cr() ? back('crane', '4')(dev) : t('Put the outriggers down with {key}.', { key: modeKey(dev, 'Tab', 'X', tk('SET UP')) })),
        done: () => !!cr().load || g.jobs.stats.lifted > (this.mem.lifted0 ?? 1e9),
      },
      {
        id: 'place', ph: 4, get title() { return t(cranePhase()?.title || tk('Set it in place')); }, wants: 'action', pays: base(PRICES.element),
        kb: () => either(I, ['ArrowUp'], ['KeyZ']) + plus + wasd(I) + plus + keys(I, 'KeyQ', 'KeyE') + plus + keys(I, 'Space'), pad: () => pad('RS') + plus + pad('LS') + plus + pad('LB') + pad('RB') + plus + pad('A'), touch: () => tStick('up', t('lift')) + plus + tStick('any', t('move')) + plus + tBtn('hook', t('Release')),
        text: { get kb() { return t('Lift with <b>{up}</b>, carry it to the <b>blue outline</b>, turn it with <b>{KeyQ} {KeyE}</b>, lower until it turns <b>green</b> and press <b>Space</b>.', zx()); }, pad: t('Lift, carry it to the <b>blue outline</b>, turn it with <b>LB RB</b>, lower until it turns <b>green</b>, press <b>A</b>.'), touch: t('Lift, carry it to the <b>blue outline</b>, turn it with <b>⟲ ⟳</b>, lower until it turns <b>green</b>, tap <b>RELEASE</b>.') },
        target: () => { const w = g.jobs.waypoint(); return w && cr().load ? { x: w.x, z: w.z, y: (w.y ?? 0) + 1.2, ring: false, dist: w.dist } : null; },
        start: () => ({ n: g.jobs.stats.lifted }),
        pre: () => !!cr().load || g.jobs.stats.lifted > (this.mem.n ?? 1e9), alt: hookTitle,
        done: (m) => g.jobs.stats.lifted > (m.n ?? 1e9),
      },
    ];
    const cards = Object.fromEntries(steps.map(s => [s.id, s]));
    const enter = {
      kb: () => keys(I, 'Digit1'), pad: () => pad('Y'), touch: () => tBtn('dig', t('Excavator')),
      pre: () => false, alt: back('excavator', '1'),
    };
    // Reuse fleet illustrations without replacing the lesson, progress or starter pay.
    cards.getin.recovery = () => g.active && g.active !== ex() && enter;
    for (const step of steps) {
      if (step.ph === 1) step.recovery = () => g.active !== ex() ? enter : ex().mode !== 'dig' && cards.digmode;
    }
    const backIn = {
      ...cards.haul, twin: cards.haul,
      pad: () => pad('LT') + pad('LS'), touch: () => tStick('down', t('left stick')),
      text: { get kb() { return t('Turn round, then back up with <b>{KeyS}</b> until the rear is inside the Spoil Yard.', keyLabels(I, 'S')); }, pad: t('Turn round, then back up with <b>LT</b> until the rear is inside the Spoil Yard.'), touch: t('Turn round, then back up with left stick <b>↓</b> until the rear is inside the Spoil Yard.') },
    };
    cards.haul.twin = backIn;
    cards.haul.recovery = cards.tip.recovery = () => g.active !== tr() && cards.totruck;
    cards.plant.recovery = () => g.active !== mx() && cards.mixer;
    cards.park.recovery = cards.setup.recovery = () => g.active !== cr() && cards.crane;
    cards.hook.recovery = () => elementPhase() && (g.active !== cr() ? cards.crane : cards.setup);
    // Close to the chute the plant's card says what is left to do (Mixer.bayCue). It keeps its size meanwhile.
    const bayCard = (pictures, text, more) => Object.assign(Object.create(cards.plant), { hold: true, text: { kb: text }, ...pictures, ...more });
    const pourIcon = () => `<span class="tg-ic">${ICON.pour}</span>`;
    const underChute = t('The hopper is under the chute. <b>Brake and hold still</b>: the drum fills itself.');
    const bayCards = {
      forward: bayCard({ kb: () => keys(I, 'KeyW'), pad: () => pad('LS') + '<b>↑</b>', touch: () => tStick('up', t('left stick')) }, t('Concrete goes into the <b>hopper at the back</b>. <b>Pull forward</b> until it is under the chute.')),
      back: bayCard({ kb: () => keys(I, 'KeyS'), pad: () => pad('LS') + '<b>↓</b>', touch: () => tStick('down', t('left stick')) }, t('Concrete goes into the <b>hopper at the back</b>. <b>Reverse</b> until it is under the chute.')),
      align: bayCard({ kb: () => wasd(I), pad: () => pad('LS'), touch: () => tStick('any', t('left stick')) }, t('<b>Line the mixer up</b> straight with the chute, so that it fits between the posts.')),
      brake: bayCard({ kb: () => keys(I, 'Space'), pad: () => pad('A'), touch: () => tBtn('brake', t('Brake')) }, underChute, { wants: 'action' }),
      hold: bayCard({ kb: pourIcon, pad: pourIcon, touch: pourIcon }, underChute),
    };
    let lastAction, lastVolume, lastDig, cached;
    function pitPrompt() {
      const p = plot();
      const digging = p.dug < p.digTarget;
      const spoil = g.jobs.spoilNeeded(p);
      if (digging === (spoil > 0)) return null;
      const tipping = tr().tip > 0 || tr().autoTip;
      let action;
      if (!digging && (g.jobs.soilForYard(tr().load()) || tipping)) {
        if (g.active !== tr()) action = cards.totruck;
        else action = tipping || tr().canTip() ? cards.tip : cards.haul.phase() || cards.haul;
      } else if (g.active !== ex()) action = enter;
      else if (ex().mode !== 'dig') action = cards.digmode;
      else action = assist() ? cards.auto : cards.fill;

      // Round up so even the last fraction shows a positive goal.
      const remaining = digging ? (p.digTarget - p.dug) * p.pitVolume : spoil;
      const n = Math.max(1, Math.ceil(remaining * 10 - 1e-9)) / 10;
      if (action !== lastAction || n !== lastVolume || digging !== lastDig) {
        lastAction = action;
        lastVolume = n;
        lastDig = digging;
        const title = digging ? t('Dig {n} m³ of ground', { n }) : t('Haul {n} m³ of spoil', { n });
        cached = { ...action, title, progress: cards.finishdig.progress };
        if (action === cards.tip) cached.pre = null;
        if (action === cards.auto || action === cards.fill) {
          cached.text = { kb: digging ? t('Dig out everything inside the <b>white outline</b>.') : t('Fill the truck') };
          cached.target = digging ? pitTarget : bedWorld;
        }
      }
      return cached;
    }
    return steps;
  }

  // ---------- ui ----------
  ensureEl() {
    if (this.el) return;
    const el = document.createElement('div');
    el.className = 'tut';
    el.innerHTML = `
      <div class="tut-top"><span class="tut-tag">${ICON.school}<b>${t('Training')}</b></span><span class="tut-ph"></span><span class="tut-n"></span><button class="tut-skip" title="${t('Skip the training')}">${t('Skip')}</button></div>
      <div class="tut-seg">${PHASES.map(() => '<i><b></b></i>').join('')}</div>
      <div class="tut-body"><div class="tut-g"></div><div class="tut-tx"><div class="tut-hd"><div class="tut-ti"></div><span class="tut-pay"></span></div><div class="tut-te"></div><div class="tut-te tut-tw" aria-hidden="true"></div></div></div>
      <div class="tut-targets"><span>${t('Pit')} <b></b></span><span>${t('Spoil Yard')} <b></b></span></div>
      <div class="tut-pr"><i></i></div>
      <div class="tut-ok">${ICON.check}</div>`;
    document.getElementById('ui').appendChild(el);
    listen(window, 'resize', () => this.holdSize(false));
    const skip = el.querySelector('.tut-skip');
    listen(skip, 'pointerdown', (e) => {
      e.stopPropagation();
      if (!skip.classList.contains('sure')) {
        skip.classList.add('sure');
        skip.textContent = t('Skip training?');
        cancel(this._skipT);
        this._skipT = later(() => { skip.classList.remove('sure'); skip.textContent = t('Skip'); }, 3000);
        return;
      }
      this.off = true;
      this.bonus = false;
      this.hide();
      this.game.audio?.play('uiClose');
      this.game.save?.mark();
    });
    listen(el.querySelector('.tut-g'), 'click', () => this.pressKey());
    this.targetValues = el.querySelectorAll('.tut-targets b');
    this.el = el;
    this.q = (s) => el.querySelector(s);
  }

  hide() {
    if (this.el) this.el.classList.remove('show', 'nudge');
    this.game.hud?.cardGone?.();
    this.nudging = false;
    document.body.classList.remove('tut-on');
    this.marker.group.visible = false;
    this.cur = null;
  }

  // The key on the card can be clicked now: only where one press of it is the whole step, everywhere else a
  // click or a drag goes through the card to the open screen.
  get keyOpen() {
    return !!this.prompt?.press && this.preOk && this.dev === 'kb' && !this.off && !!this.cur && this.okTimer <= 0;
  }

  // The picture was clicked: the same as its key, except that a click starts or stops the row of scoops.
  pressKey() {
    const g = this.game, ex = g.excavator;
    if (!this.keyOpen || !g.input.enabled) return;
    const { press, pre } = this.prompt;
    if (pre && !pre()) return; // the card is up to one tick old: a double click must not take the step back
    if (press !== 'action') {
      g.input.click(press);
      this.timer = 0; // the card answers in the frame that does it
      return;
    }
    if (g.active !== ex || ex.mode !== 'dig' || ex.manual || !ex.assist) return;
    g.input.hasPlayed = true;
    g.input.lastDevice = 'keyboard';
    ex.assist.toggleRepeat();
    this.tick(); // the card answers at once
  }

  // touch buttons ask this to pulse the one the current step needs
  wants(btn) {
    return !this.off && !!this.cur && this.preOk && this.prompt?.wants === btn && this.okTimer <= 0;
  }

  // is this step still to come (or on screen right now)?
  awaits(id) {
    return !this.off && !this.finished && !this.done.has(id);
  }

  restart() {
    this.bonus = false;
    this.done.clear();
    this.seen.clear();
    this.off = false;
    this.finished = false;
    this.okTimer = 0;
    if (this.el) this.el.classList.remove('final', 'ok');
    this.cur = null;
    this.yawAcc = 0;
    this.timer = 0;
    this.game.save?.mark(true);
  }

  onEnter() { this.timer = 0; }

  device() {
    return DEVICE[deviceInUse(this.game)];
  }

  render(step, prompt) {
    this.prompt = prompt;
    this.trainingPlotPhase = this.game.jobs.plot?.phaseIndex;
    const dev = this.device();
    this.dev = dev;
    this.holdSize(!!prompt.hold && step === this.drawn);
    this.drawn = step;
    this.labelVersion = this.game.input.labelVersion;
    const ok = !prompt.pre || prompt.pre();
    this.preOk = ok;
    this.q('.tut-ph').textContent = t(PHASES[step.ph]);
    this.q('.tut-ti').textContent = prompt.title;
    this.el.classList.toggle('pit-training', step.ph === 1 || step.ph === 2);
    this.el.classList.toggle('starter', !!step.starter);
    const pays = step.starter ? this.game.jobs.starterPay(step.starter) : step.pays?.();
    this.q('.tut-pay').textContent = pays ? '+' + formatMoney(pays) : '';
    const alt = typeof prompt.alt === 'function' ? prompt.alt(dev) : prompt.alt;
    this.altShown = ok ? '' : alt;
    const says = (p) => p.text[dev] || p.text.kb;
    this.q('.tut-te').innerHTML = ok ? says(prompt) : `<span class="tut-alt">${alt}</span>`;
    // two texts that take turns on one card (twin): the other one lies unseen below, so the card has room for both
    this.q('.tut-tw').innerHTML = ok && prompt.twin ? says(prompt.twin) : '';
    const controls = (!ok && step.recovery?.()) || prompt;
    this.q('.tut-g').innerHTML = (controls[dev] || controls.kb)();
    this.sync.scan(this.q('.tut-g'));
    this.el.classList.toggle('press', this.keyOpen);
    this.el.classList.toggle('repeat', this.keyOpen && !!prompt.lit);
    this.el.classList.toggle('noprog', !prompt.progress);
    this.el.classList.toggle('info', !!step.info);
    this.el.classList.toggle('blocked', !ok);
    const segs = this.el.querySelectorAll('.tut-seg i');
    segs.forEach((s, i) => {
      const inPh = this.steps.filter((x) => x.ph === i);
      const n = inPh.filter((x) => this.done.has(x.id)).length;
      s.classList.toggle('cur', i === step.ph);
      s.querySelector('b').style.width = Math.round((n / inPh.length) * 100) + '%';
    });
  }

  // Keep picture and text at least as large as they are now (on), or let them fit their content again.
  holdSize(on) {
    if (on === !!this.held) return;
    const pic = this.q('.tut-g'), body = this.q('.tut-body');
    let size = ['', '', ''];
    if (on && pic.offsetWidth) { // computed, not offset sizes: those are rounded, and the card would grow by a pixel
      const p = getComputedStyle(pic);
      size = [p.width, p.height, getComputedStyle(body).height];
    }
    [pic.style.minWidth, pic.style.minHeight, body.style.minHeight] = size;
    this.held = on;
  }

  // "3 / 16" on this player's own path: the cards already behind them, this one, and those still to come.
  // Steps that were done before their card came up, and the other way of digging, are not on it.
  countText() {
    const at = this.steps.indexOf(this.cur);
    let n = 1, left = 0;
    this.steps.forEach((s, i) => {
      if (i === at) return;
      const done = this.done.has(s.id);
      if (this.seen.has(s.id) && (done || i < at)) n++;
      else if (!done && i > at) left++;
    });
    return `${n} / ${n + left}`;
  }

  // taught only to those who dig the other way (Auto or by hand)
  otherWay(s, scheme = this.game.excavator?.controlScheme) {
    return !!s.way && (s.way === 'auto') !== (scheme === 'assist');
  }

  update(dt, cameraInput) {
    const g = this.game;
    if (!g.hud) return;
    // camera turning, for the first step
    const yaw = g.rig.yaw;
    if (this.lastYaw !== null) this.yawAcc += Math.abs(wrapAngle(yaw - this.lastYaw));
    this.lastYaw = yaw;
    if (this.off || this.finished) {
      // the final card stays up a few seconds, then everything goes away
      if (this.okTimer > 0) {
        this.okTimer -= dt;
        if (this.okTimer <= 0) this.hide();
      } else if (this.el && this.el.classList.contains('show')) this.hide();
      this.marker.group.visible = false;
      return;
    }
    this.stepTime += dt;
    if (this.okTimer > 0) {
      this.okTimer -= dt;
      this.marker.show(null);
      if (this.okTimer > 0) return;
      this.el.classList.remove('ok');
    }
    this.timer -= dt;
    if (this.timer <= 0) {
      this.timer = 0.15;
      this.tick();
    }
    if (this.cur) {
      this.updateNudge(dt, cameraInput);
      this.sync.refresh(g.input);
      const t = this.preOk && this.prompt.target ? this.prompt.target() : null;
      this.marker.show(g.menus?.open ? null : t, g.world.terrain, dt, g.camera);
    }
  }

  // nobody touching anything while a card is up: pulse the controls it shows, so the next key is
  // impossible to miss (sooner on the very first card, the one a brand-new player sees)
  updateNudge(dt, cameraInput) {
    const g = this.game, a = g.active, s = this.cur;
    const pos = a ? a.pos : g.player?.pos;
    let busy = false;
    if (a) busy = (a.hydraulicDemand || 0) > 0.06 || Math.abs(a.speed || 0) > 0.4 || !!a.assist?.active;
    // Opposing tracks cancel forward speed during a pivot. Ignore drift below 0.1 m/s.
    if (a && a === g.excavator && Math.max(Math.abs(a.trackL || 0), Math.abs(a.trackR || 0)) > 0.1) busy = true;
    if (pos) {
      const lp = this._lp || (this._lp = { x: pos.x, z: pos.z });
      if (Math.abs(pos.x - lp.x) + Math.abs(pos.z - lp.z) > 0.05) busy = true;
      lp.x = pos.x; lp.z = pos.z;
    }
    if (cameraInput?.dx || cameraInput?.dy || cameraInput?.wheel) busy = true;
    this.idleT = busy ? 0 : (this.idleT || 0) + dt;
    const want = !!(this.preOk && !s.info && s.id !== 'look' && this.okTimer <= 0 && !g.menus?.open && this.idleT > (this.firstCard ? 2.5 : 6));
    if (want !== this.nudging) {
      this.nudging = want;
      this.el?.classList.toggle('nudge', want);
    }
    // still only watching: the machine shows the first scoop itself, and the card asks for the next
    if (want && this.firstCard && s.id === 'auto' && this.idleT > DEMO_S) g.excavator.assist?.start();
  }

  // a step belongs to a stage of the job; once the job is past that stage it is moot
  past(s) {
    const p = this.game.jobs.plot;
    const st = p ? p.state : 'none';
    if (st === 'none' || st === 'done' || st === 'finish') return true;
    if (s.ph <= 2) return st !== 'dig' && st !== 'locked';
    if (s.ph === 3 && st === 'delivery') return p.pendingPhase > 0;
    if (s.ph === 3) return !['dig', 'locked', 'pour', 'cure', 'delivery'].includes(st);
    return false;
  }

  // Auto <-> Manual in the middle of the digging lessons: the other way of digging gets its own cards,
  // as far as the bucket and the truck load they teach are still to come.
  digSchemeChanged(auto) {
    const open = (id) => !this.done.has(id);
    const bucket = open('auto') || open('dump'), load = open('fillauto') || open('fill');
    const again = [];
    if (bucket) again.push(...(auto ? ['auto'] : ['lower', 'scoop', 'swing', 'dump']));
    if (load) again.push(auto ? 'fillauto' : 'fill');
    for (const id of again) {
      this.done.delete(id);
      this.seen.delete(id);
    }
  }

  tick() {
    const g = this.game;
    // Show the first control on the first playable frame, even when shader warmup is slow.
    const seated = g.active === g.excavator && g.excavator.mode === 'dig';
    if (!seated && !this.cur && this.done.size === 0 && (g.playTime || 0) < 3.5) return;
    // everything already done (in any order) counts
    let next = null;
    for (const s of this.steps) {
      if (this.done.has(s.id)) continue;
      if (this.otherWay(s)) {
        this.done.add(s.id);
        this.seen.delete(s.id); // its card gives way to those of the way switched on now
        if (s === this.cur) this.cur = null;
        continue;
      }
      if (s.skipIf && s.skipIf()) {
        this.done.add(s.id);
        if (s === this.cur) this.cur = null;
        continue;
      }
      const m = s === this.cur ? this.mem : {};
      if (this.past(s)) {
        this.done.add(s.id);
        if (s === this.cur) this.cur = null;
        continue;
      }
      if (s.done(m)) {
        this.done.add(s.id);
        if (s === this.cur) this.complete(s);
        continue;
      }
      if (!next && (!s.when || s.when())) next = s;
    }
    if (this.okTimer > 0) return;
    if (!next) {
      this.finish();
      return;
    }
    this.ensureEl();
    // Keep dump's load baseline, course position and pay while coaching a retry.
    let prompt = next.phase?.() || next;
    if (next.id === 'plant' || next.id === 'pour') {
      if (g.active !== g.mixer) prompt = this.steps.find(s => s.id === 'mixer');
      else if (needsConcrete(g.mixer, g.jobs.plot)) {
        const plant = this.steps.find(s => s.id === 'plant');
        prompt = plant.phase() || plant;
      }
    } else if (next.id === 'place') {
      // Only change the instructions. Keep the original placement counter and pay.
      if (g.active !== g.crane) prompt = this.steps.find(s => s.id === 'crane');
      else if (!g.crane.load) {
        const park = this.steps.find(s => s.id === 'park');
        const setup = this.steps.find(s => s.id === 'setup');
        prompt = !park.done() ? park : !setup.done() ? setup : this.steps.find(s => s.id === 'hook');
      }
    } else if (next.id === 'dump') {
      const ex = g.excavator;
      const refilling = this.cur === next && this.prompt?.id === 'scoop';
      if (ex.fill <= 0.12 || (refilling && ex.fill < ex.capacity * 0.55)) {
        prompt = this.steps.find(s => s.id === 'scoop');
      } else if (!ex.predictsCatch(g.truck)) {
        prompt = this.steps.find(s => s.id === 'swing');
      }
    }
    if (next !== this.cur) {
      this.cur = next;
      this.seen.add(next.id);
      this.drawn = null;
      this.stepTime = 0;
      this.mem = next.start ? next.start() : {};
      if (next.id === 'hook') this.mem.lifted0 = g.jobs.stats.lifted;
      if (next.id === 'look') this.yawAcc = 0;
      this.render(next, prompt);
      this.el.classList.remove('show', 'final');
      void this.el.offsetWidth;
      this.el.classList.add('show');
      document.body.classList.add('tut-on');
      if (next.id !== 'look') g.audio?.play('uiTick', { volume: 0.6 });
      this.idleT = 0;
      this.firstCard = !this.shownAny;
      if (!this.shownAny) {
        this.shownAny = true;
        // the first card sits where the welcome banner is on short screens: clear it away
        if (g.hud && g.hud.bannerTimer > 0) g.hud.bannerTimer = Math.min(g.hud.bannerTimer, 0.01);
      }
    } else {
      const ok = !prompt.pre || prompt.pre();
      const altNow = !ok && typeof prompt.alt === 'function' ? prompt.alt(this.device()) : '';
      if (this.trainingPlotPhase !== g.jobs.plot?.phaseIndex || prompt !== this.prompt || ok !== this.preOk || this.device() !== this.dev || this.labelVersion !== g.input.labelVersion || altNow !== this.altShown) this.render(next, prompt);
    }
    // also while a card stays up: switching between Auto and Manual changes what is still to come
    const count = this.countText();
    if (count !== this.counted) this.q('.tut-n').textContent = this.counted = count;
    const pr = prompt.progress ? Math.max(0, Math.min(1, prompt.progress(this.mem))) : 0;
    this.q('.tut-pr i').style.width = Math.round(pr * 100) + '%';
  }

  complete(s) {
    this.ensureEl();
    this.el.classList.remove('press', 'repeat');
    if ((this.dev === 'touch' && s.id === 'auto') || (s.id === 'fillauto' && (this.dev === 'touch' || this.prompt?.hold))) {
      // The success card lingers while the player can already stop or switch machines.
      this.q('.tut-te').innerHTML = s.id === 'auto' ? t('Dumping into the truck…') : t('Complete');
      this.q('.tut-g').innerHTML = s.id === 'auto' ? scoopArt('dump') : `<span class="tg-ic">${ICON.truck}</span>`;
    }
    if (s.starter) this.q('.tut-pay').textContent = '';
    this.el.classList.add('ok');
    this.el.classList.remove('nudge');
    this.nudging = false;
    this.q('.tut-pr i').style.width = '100%';
    this.okTimer = 0.85;
    const phaseEnd = !this.steps.some((x) => x.ph === s.ph && !this.done.has(x.id));
    this.game.audio?.play(phaseEnd ? 'stageDone' : 'uiConfirm', { volume: phaseEnd ? 0.8 : 0.7 });
    const segs = this.el.querySelectorAll('.tut-seg i');
    const inPh = this.steps.filter((x) => x.ph === s.ph);
    const n = inPh.filter((x) => this.done.has(x.id)).length;
    if (segs[s.ph]) segs[s.ph].querySelector('b').style.width = Math.round((n / inPh.length) * 100) + '%';
    this.cur = null;
  }

  finish() {
    if (this.finished) return;
    const g = this.game, earned = this.bonus;
    // paid, used up and finished in one go, so that no save can hold only a part of it
    this.finished = true;
    this.bonus = false;
    if (earned) g.jobs.money += 500;
    g.save?.mark(true);
    this.ensureEl();
    this.q('.tut-ph').textContent = t('Complete');
    this.q('.tut-n').textContent = this.counted = '';
    this.holdSize(false);
    this.q('.tut-ti').textContent = t('Training complete!');
    this.q('.tut-pay').textContent = '';
    this.q('.tut-te').innerHTML = earned ? t('You can dig, haul, pour and lift. The valley is yours — <b>+$500</b> training bonus.')
      : t('You can dig, haul, pour and lift. The valley is yours!');
    this.q('.tut-tw').innerHTML = '';
    this.q('.tut-g').innerHTML = `<span class="tg-ic big">${ICON.star}</span>`;
    this.el.classList.remove('ok', 'blocked', 'info');
    this.el.classList.add('show', 'final', 'noprog');
    for (const s of this.el.querySelectorAll('.tut-seg b')) s.style.width = '100%';
    this.okTimer = 6;
    if (earned) g.hud?.toast('+$500', t('Training bonus'), 'money');
    g.audio?.play('fanfare', { volume: 0.7 });
  }

  serialize() {
    return { d: [...this.done], s: [...this.seen], off: this.off, fin: this.finished, bonus: this.bonus };
  }
  restore(s) {
    // Saves without the flag cannot tell a new player from a replay or a skipped course: no bonus.
    this.bonus = s?.bonus === true && !s.off && !s.fin;
    s ||= {};
    this.done = new Set(s.d || []);
    // Older saves completed haul on approach, even with the rear outside.
    if (!this.done.has('tip')) this.done.delete('haul');
    // Saves from before the counter followed the player: a first game starts in the cab in dig mode, so
    // take it that the cards after that were shown. (The excavator gets its setting only after the restore.)
    const scheme = this.game.settings?.scheme;
    const shown = (x) => this.done.has(x.id) && x.ph > 0 && x.id !== 'digmode' && !this.otherWay(x, scheme);
    this.seen = new Set(Array.isArray(s.s) ? s.s : this.steps.filter(shown).map((x) => x.id));
    this.off = !!s.off;
    this.finished = !!s.fin;
    // a save from before the training existed, with a house already built: don't lecture
    if (!this.finished && !this.off && !this.bonus && this.game.jobs?.plots?.some((p) => p.state === 'done')) this.off = true;
  }
}
