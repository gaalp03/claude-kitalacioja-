// Training: a guided first job, one small verified action at a time. Each step has a big live
// illustration of the controls (keycaps / gamepad / touch), an arrow in the world pointing at
// the target, a progress bar where it makes sense, and a check mark when it is done.
// Steps run in order; anything the player already did is skipped, and if a step's
// precondition breaks (bucket emptied, mixer out of concrete...) the card says how to recover.
import * as THREE from 'three';
import { ICON, wasd, arrows, keys, pad, mouse, GlyphSync } from '../ui/glyphs.js';
import { ZONES, PLANT_BAY } from '../world/layout.js';
import { wrapAngle } from '../core/util.js';

const PHASES = ['On foot', 'Digging', 'Hauling', 'Concrete', 'Crane'];

// mini on-screen controls for the touch version of the illustrations
const tStick = (dir, label) => `<span class="tg-stick"><i class="d-${dir}"></i><em>${label}</em></span>`;
const tBtn = (icon, label) => `<span class="tg-btn"><i>${ICON[icon]}</i><em>${label}</em></span>`;
const plus = '<i class="tg-plus">+</i>';

class Marker {
  constructor(scene) {
    const hdr = (r, g, b) => new THREE.Color(r, g, b);
    this.group = new THREE.Group();
    const matA = new THREE.MeshBasicMaterial({ color: hdr(2.4, 1.6, 0.15), depthTest: false, depthWrite: false, transparent: true, opacity: 0.95, toneMapped: false });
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
  show(target, terrain, dt) {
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
  }
}

export class Tutorial {
  constructor(game) {
    this.game = game;
    this.done = new Set();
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
    this.fresh = true; // a brand-new player earns the bonus at the end
  }

  // ---------- the course ----------
  buildSteps() {
    const g = this.game;
    const I = g.input;
    const ex = () => g.excavator, tr = () => g.truck, mx = () => g.mixer, cr = () => g.crane;
    const plot = () => g.jobs.plot;
    const st = () => (plot() ? plot().state : 'none');
    const elementPhase = () => !['dig', 'pour', 'cure', 'finish', 'done', 'locked', 'delivery', 'none'].includes(st());
    const after = (s) => {
      const order = ['dig', 'pour', 'cure', 'delivery'];
      const i = order.indexOf(st());
      return i === -1 ? true : i > order.indexOf(s);
    };
    const d2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
    const vehTarget = (v, h = 4.4) => ({ x: v.pos.x, z: v.pos.z, y: g.world.terrain.heightAt(v.pos.x, v.pos.z) + h, r: 2.6 });
    const pitTarget = () => { const p = plot(); return { x: p.def.x, z: p.def.z, r: 2.4 }; };
    const bedWorld = () => { const t = tr(); const w = t.toWorld(0, -1.2); return { x: w.x, z: w.z, y: t.y + 3.6, ring: false }; };
    const bucketPos = () => ex().dropPoint(this._v || (this._v = new THREE.Vector3()));
    const spoil = ZONES.spoil;
    // "get back into X" in the words of the device in use
    const back = (name, key) => (dev) => (dev === 'touch' ? `Get back into the ${name} — tap its button at the bottom.` : dev === 'pad' ? `Get back into the ${name}.` : `Get back into the ${name} (<b>${key}</b>).`);
    const modeKey = (dev, kb, padBtn, touchBtn) => (dev === 'kb' ? `<b>${kb}</b>` : dev === 'pad' ? `<b>${padBtn}</b>` : `<b>${touchBtn}</b>`);
    return [
      {
        id: 'look', ph: 0, title: 'Look around',
        kb: () => mouse('drag'), pad: () => pad('RS'), touch: () => tStick('any', 'swipe'),
        text: { kb: 'Hold the <b>left mouse button</b> and drag to turn the camera. The wheel zooms.', pad: 'Use the <b>right stick</b> to look around.', touch: 'Swipe on an empty part of the screen to look around.' },
        progress: () => Math.min(1, this.yawAcc / 1.2),
        done: () => this.yawAcc > 1.2 || this.stepTime > 14 || !!g.active,
      },
      {
        id: 'walk', ph: 0, title: 'Walk to the excavator',
        kb: () => wasd(I), pad: () => pad('LS'), touch: () => tStick('up', 'left stick'),
        text: { kb: '<b>W A S D</b> to walk, hold <b>Shift</b> to run. Follow the yellow arrow.', pad: 'Walk with the <b>left stick</b>. Follow the yellow arrow.', touch: 'Walk with the <b>left stick</b>. Follow the yellow arrow.' },
        target: () => vehTarget(ex()),
        done: () => !!g.active || d2(g.player.pos, ex().pos) < 6.5,
      },
      {
        id: 'getin', ph: 0, title: 'Climb in', wants: 'interact',
        kb: () => keys(I, 'KeyF'), pad: () => pad('Y'), touch: () => tBtn('enter', 'Get in'),
        text: { kb: 'Press <b>F</b> next to the machine to climb into the cab.', pad: 'Press <b>Y</b> next to the machine to climb in.', touch: 'Tap <b>GET IN</b>.' },
        target: () => vehTarget(ex()),
        pre: () => (!g.active && d2(g.player.pos, ex().pos) < 9) || g.active === ex(),
        alt: (dev) => (g.active && g.active !== ex()
          ? (dev === 'touch' ? 'You are in another machine — tap the <b>Excavator</b> button.' : dev === 'pad' ? 'Get out with <b>Y</b> and walk to the excavator.' : 'You are in another machine — press <b>1</b> for the excavator.')
          : 'Walk back to the excavator first.'),
        done: () => g.active === ex() || this.done.has('digmode'),
      },
      {
        id: 'digmode', ph: 1, title: 'Switch to dig mode', wants: 'mode',
        kb: () => keys(I, 'Tab'), pad: () => pad('X'), touch: () => tBtn('dig', 'Dig'),
        text: { kb: 'Press <b>Tab</b>. In dig mode the keys work the arm instead of the tracks.', pad: 'Press <b>X</b>. In dig mode the sticks work the arm.', touch: 'Tap <b>DIG</b>. The sticks now work the arm.' },
        pre: () => g.active === ex(), alt: back('excavator', '1'),
        done: () => ex().mode === 'dig',
      },
      {
        id: 'lower', ph: 1, title: 'Lower the bucket',
        kb: () => keys(I, 'KeyS') + plus + keys(I, 'ArrowUp'), pad: () => pad('LS') + plus + pad('RS'), touch: () => tStick('down', 'left') + plus + tStick('up', 'right'),
        text: { kb: 'Hold <b>S</b> to lower the arm and <b>↑</b> to reach out, until the bucket bites into the <b>orange</b> area.', pad: 'Left stick <b>down</b> lowers the arm, right stick <b>up</b> reaches out. Dig into the <b>orange</b> area.', touch: 'Left stick <b>down</b> lowers the arm, right stick <b>up</b> reaches out. Dig into the <b>orange</b> area.' },
        target: pitTarget,
        pre: () => g.active === ex() && ex().mode === 'dig',
        alt: (dev) => (g.active !== ex() ? back('excavator', '1')(dev) : `Switch to dig mode with ${modeKey(dev, 'Tab', 'X', 'DIG')}.`),
        done: () => (g.active === ex() && ex().mode === 'dig' && ex()._before && ex()._before.want > 0.02) || ex().fill > 0.05 || tr().load() > 0.3,
      },
      {
        id: 'scoop', ph: 1, title: 'Scoop it up',
        kb: () => keys(I, 'ArrowDown') + plus + keys(I, 'ArrowLeft'), pad: () => pad('RS'), touch: () => tStick('left', 'right stick'),
        text: { kb: 'Pull the bucket toward you with <b>↓</b> and curl it with <b>←</b> to fill it.', pad: 'Right stick <b>down</b> pulls in, <b>left</b> curls the bucket to fill it.', touch: 'Right stick <b>down</b> pulls in, <b>left</b> curls the bucket to fill it.' },
        target: pitTarget,
        progress: () => ex().fill / ex().capacity,
        pre: () => g.active === ex(), alt: back('excavator', '1'),
        done: () => ex().fill >= ex().capacity * 0.55 || tr().load() > 0.3,
      },
      {
        id: 'swing', ph: 1, title: 'Swing over the truck',
        kb: () => keys(I, 'KeyW') + plus + keys(I, 'ArrowUp') + plus + keys(I, 'KeyA', 'KeyD'), pad: () => pad('LS') + plus + pad('RS'), touch: () => tStick('up', 'left') + plus + tStick('up', 'right'),
        text: { kb: 'Lift with <b>W</b>, reach out with <b>↑</b> and swing with <b>A</b> / <b>D</b> until the bucket is over the truck body.', pad: 'Left stick <b>up</b> lifts, right stick <b>up</b> reaches out, left stick <b>sideways</b> swings. Get the bucket over the truck body.', touch: 'Left stick <b>up</b> lifts, right stick <b>up</b> reaches out, left stick <b>sideways</b> swings. Get the bucket over the truck body.' },
        target: bedWorld,
        pre: () => g.active === ex() && (ex().fill > 0.12 || tr().load() > 0.3),
        alt: (dev) => (g.active !== ex() ? back('excavator', '1')(dev) : 'The bucket is empty — scoop another load in the <b>orange</b> area.'),
        done: () => {
          if (tr().load() > 0.3) return true;
          const b = bucketPos(), w = tr().toWorld(0, -1.2);
          return Math.hypot(b.x - w.x, b.z - w.z) < 1.8 && b.y > tr().y + 2.4;
        },
      },
      {
        id: 'dump', ph: 1, title: 'Dump it in the truck',
        kb: () => keys(I, 'ArrowRight'), pad: () => pad('RS'), touch: () => tStick('right', 'right stick'),
        text: { kb: 'Open the bucket with <b>→</b> to drop the dirt into the body.', pad: 'Right stick <b>right</b> opens the bucket.', touch: 'Right stick <b>right</b> opens the bucket.' },
        target: bedWorld,
        start: () => ({ load: tr().load() }),
        pre: () => g.active === ex() && (ex().fill > 0.05 || tr().load() > 0.3),
        alt: (dev) => (g.active !== ex() ? back('excavator', '1')(dev) : 'The bucket is empty — scoop another load in the <b>orange</b> area.'),
        done: (m) => tr().load() > Math.max(0.3, (m.load || 0) + 0.25),
      },
      {
        id: 'fill', ph: 1, title: 'Fill the truck',
        kb: () => `<span class="tg-ic">${ICON.truck}</span>`, pad: () => `<span class="tg-ic">${ICON.truck}</span>`, touch: () => `<span class="tg-ic">${ICON.truck}</span>`,
        text: {
          kb: 'Dig, swing, dump — again, until the bar is full. One trip does the job.',
          pad: 'Dig, swing, dump — again, until the bar is full. One trip does the job.',
          touch: 'Dig, swing, dump — again, until the bar is full. One trip does the job.',
        },
        // enough for what the plot still needs, never more than the body holds
        progress: () => tr().load() / Math.max(1, Math.min(tr().capacity * 0.9, (plot() ? plot().spoilTarget - plot().spoil : 5))),
        done: () => tr().load() >= Math.max(1, Math.min(tr().capacity * 0.9, (plot() ? plot().spoilTarget - plot().spoil : 5))) || g.active === tr() || st() !== 'dig',
      },
      {
        id: 'totruck', ph: 2, title: 'Take the truck',
        kb: () => keys(I, 'Digit2'), pad: () => pad('Y'), touch: () => tBtn('truck', 'Truck'),
        text: { kb: 'Press <b>2</b> to jump straight into the dump truck.', pad: 'Press <b>Y</b> to get out, walk to the truck and press <b>Y</b> again.', touch: 'Tap the <b>Dump Truck</b> button at the bottom.' },
        target: () => vehTarget(tr(), 4.6),
        done: () => g.active === tr() || st() !== 'dig',
      },
      {
        id: 'haul', ph: 2, title: 'Drive to the Spoil Yard',
        kb: () => wasd(I), pad: () => pad('RT') + pad('LS'), touch: () => tStick('up', 'left stick'),
        text: { kb: '<b>W</b> gas, <b>S</b> brake / reverse, <b>A D</b> steer. Follow the arrow.', pad: '<b>RT</b> gas, <b>LT</b> brake, left stick steers. Follow the arrow.', touch: 'Left stick: <b>up</b> to drive, sideways to steer. Follow the arrow.' },
        target: () => ({ x: spoil.x - 8, z: spoil.z + 16, r: 4 }),
        start: () => ({ d0: Math.max(30, Math.hypot(tr().pos.x - spoil.x, tr().pos.z - spoil.z)) }),
        progress: (m) => 1 - Math.hypot(tr().pos.x - spoil.x, tr().pos.z - spoil.z) / m.d0,
        pre: () => g.active === tr(), alt: back('dump truck', '2'),
        done: () => Math.hypot(tr().pos.x - spoil.x, tr().pos.z - spoil.z) < 24 || (plot() && plot().spoil > 0.5) || st() !== 'dig',
      },
      {
        id: 'tip', ph: 2, title: 'Tip the load',
        kb: () => keys(I, 'ArrowUp'), pad: () => pad('RS'), touch: () => tStick('up', 'right stick'),
        text: { kb: 'Back up to the edge of the pit, stop, and hold <b>↑</b> to raise the body. <b>↓</b> lowers it.', pad: 'Back up to the pit edge and push the <b>right stick up</b> to tip.', touch: 'Back up to the pit edge and push the <b>right stick up</b> to tip.' },
        target: () => ({ x: spoil.x, z: spoil.z + 9, r: 5 }),
        start: () => ({ s0: plot() ? plot().spoil : 0 }),
        pre: () => g.active === tr() && tr().load() > 0.2,
        alt: (dev) => (g.active !== tr() ? back('dump truck', '2')(dev) : 'The truck is empty — head back and load it up again.'),
        done: (m) => !plot() || plot().spoil > (m.s0 || 0) + 0.5 || st() !== 'dig',
      },
      {
        id: 'finishdig', ph: 2, title: 'Finish the pit',
        kb: () => keys(I, 'Digit1') + keys(I, 'Digit2'), pad: () => pad('Y'), touch: () => tBtn('dig', 'Machines'),
        text: { kb: 'Dig out the whole orange area and haul the spoil. <b>1</b> and <b>2</b> swap machines in a blink.', pad: 'Dig out the whole orange area and haul the spoil away.', touch: 'Dig out the whole orange area and haul the spoil. The buttons at the bottom swap machines.' },
        progress: () => { const p = plot(); return p ? Math.min(1, Math.min(1, p.dug / p.digTarget) * 0.5 + Math.min(1, p.spoil / p.spoilTarget) * 0.5) : 1; },
        done: () => st() !== 'dig',
      },
      {
        id: 'mixer', ph: 3, title: 'Concrete time!',
        kb: () => keys(I, 'Digit3'), pad: () => pad('Y'), touch: () => tBtn('pour', 'Mixer'),
        text: { kb: 'The formwork is set. Press <b>3</b> to take the concrete mixer.', pad: 'The formwork is set. Walk to the concrete mixer and get in.', touch: 'The formwork is set. Tap the <b>Mixer</b> button.' },
        target: () => vehTarget(mx(), 4.6),
        pre: () => st() === 'pour' || after('pour'), alt: 'Finish the pit first.',
        done: () => g.active === mx() || after('pour'),
      },
      {
        id: 'plant', ph: 3, title: 'Load at the plant',
        kb: () => wasd(I), pad: () => pad('LS'), touch: () => tStick('up', 'left stick'),
        text: { kb: 'Drive <b>under the chute</b> at the Concrete Plant and stop. The drum fills itself.', pad: 'Drive <b>under the chute</b> at the Concrete Plant and stop.', touch: 'Drive <b>under the chute</b> at the Concrete Plant and stop.' },
        target: () => ({ x: PLANT_BAY.x, z: PLANT_BAY.z, r: 3.2 }),
        progress: () => mx().load / mx().capacity,
        pre: () => g.active === mx(), alt: back('mixer', '3'),
        done: () => mx().load >= mx().capacity * 0.95 || (plot() && plot().poured > 0.3) || after('pour'),
      },
      {
        id: 'pour', ph: 3, title: 'Pour the slab',
        kb: () => keys(I, 'ArrowUp') + plus + keys(I, 'KeyQ', 'KeyE'), pad: () => pad('RS') + plus + pad('LB') + pad('RB'), touch: () => tStick('up', 'pour') + plus + tStick('right', 'chute'),
        text: { kb: 'Back up to the formwork. Hold <b>↑</b> to pour, aim the chute with <b>Q</b> / <b>E</b> — the blue ring shows where it lands.', pad: 'Back up to the formwork. Right stick <b>up</b> pours, <b>LB</b> / <b>RB</b> aim the chute.', touch: 'Back up to the formwork. Right stick <b>up</b> pours, <b>sideways</b> aims the chute.' },
        target: pitTarget,
        progress: () => { const p = plot(); return p ? p.poured / p.pourTarget : 1; },
        pre: () => mx().load > 0.15 || after('pour'), alt: 'Out of concrete — back to the plant for another load.',
        done: () => after('pour'),
      },
      {
        id: 'wait', ph: 3, title: 'Nice pour!', info: true,
        kb: () => `<span class="tg-ic">${ICON.star}</span>`, pad: () => `<span class="tg-ic">${ICON.star}</span>`, touch: () => `<span class="tg-ic">${ICON.star}</span>`,
        text: { kb: 'The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile (<b>4</b>).', pad: 'The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile.', touch: 'The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile.' },
        done: () => elementPhase() || g.active === cr(),
      },
      {
        id: 'crane', ph: 4, title: 'Take the crane',
        kb: () => keys(I, 'Digit4'), pad: () => pad('Y'), touch: () => tBtn('hook', 'Crane'),
        text: { kb: 'Press <b>4</b> to take the mobile crane.', pad: 'Walk to the mobile crane and get in.', touch: 'Tap the <b>Crane</b> button.' },
        target: () => vehTarget(cr(), 5),
        done: () => g.active === cr() || this.done.has('setup'),
      },
      {
        id: 'park', ph: 4, title: 'Park by the house',
        kb: () => wasd(I), pad: () => pad('LS'), touch: () => tStick('up', 'left stick'),
        text: { kb: 'Drive next to the slab — close enough to reach both the panels and the walls.', pad: 'Drive next to the slab — close enough to reach both the panels and the walls.', touch: 'Drive next to the slab — close enough to reach both the panels and the walls.' },
        target: () => { const p = plot(); return p ? { x: p.def.x, z: p.def.z, r: 5 } : null; },
        pre: () => g.active === cr(), alt: back('crane', '4'),
        done: () => cr().mode === 'work' || (plot() && d2(cr().pos, plot().def) < 15 && Math.abs(cr().speed) < 0.6),
      },
      {
        id: 'setup', ph: 4, title: 'Set up the crane', wants: 'mode',
        kb: () => keys(I, 'Tab'), pad: () => pad('X'), touch: () => tBtn('setup', 'Set up'),
        text: { kb: 'Press <b>Tab</b> to put the outriggers down. No driving while they are out.', pad: 'Press <b>X</b> to put the outriggers down.', touch: 'Tap <b>SET UP</b> to put the outriggers down.' },
        pre: () => g.active === cr(), alt: back('crane', '4'),
        done: () => cr().mode === 'work' && cr().outrig > 0.98,
      },
      {
        id: 'hook', ph: 4, title: 'Hook a wall panel', wants: 'action',
        kb: () => wasd(I) + plus + keys(I, 'ArrowDown') + plus + keys(I, 'Space'), pad: () => pad('LS') + plus + pad('RS') + plus + pad('A'), touch: () => tStick('any', 'hook') + plus + tStick('down', 'hoist') + plus + tBtn('hook', 'Hook'),
        text: { kb: 'Move the hook over a panel with <b>W A S D</b>, lower it with <b>↓</b> onto the lugs, then press <b>Space</b>.', pad: 'Left stick moves the hook, right stick <b>down</b> lowers it. Press <b>A</b> over the lugs.', touch: 'Left stick moves the hook, right stick <b>down</b> lowers it. Tap <b>HOOK</b> over the lugs.' },
        target: () => { const w = g.jobs.waypoint(); return w ? { x: w.x, z: w.z, y: (w.y ?? 0) + 2.2, ring: false } : null; },
        pre: () => elementPhase() && g.active === cr() && cr().mode === 'work',
        alt: (dev) => (!elementPhase() ? 'Hang on — the delivery truck is bringing the panels.' : g.active !== cr() ? back('crane', '4')(dev) : `Put the outriggers down with ${modeKey(dev, 'Tab', 'X', 'SET UP')}.`),
        done: () => !!cr().load || g.jobs.stats.lifted > (this.mem.lifted0 ?? 1e9),
      },
      {
        id: 'place', ph: 4, title: 'Set it in place', wants: 'action',
        kb: () => keys(I, 'ArrowUp') + plus + wasd(I) + plus + keys(I, 'KeyQ', 'KeyE') + plus + keys(I, 'Space'), pad: () => pad('RS') + plus + pad('LS') + plus + pad('LB') + pad('RB') + plus + pad('A'), touch: () => tStick('up', 'lift') + plus + tStick('any', 'move') + plus + tBtn('hook', 'Release'),
        text: { kb: 'Lift with <b>↑</b>, carry it to the <b>blue outline</b>, turn it with <b>Q E</b>, lower until it turns <b>green</b> and press <b>Space</b>.', pad: 'Lift, carry it to the <b>blue outline</b>, turn it with <b>LB RB</b>, lower until it turns <b>green</b>, press <b>A</b>.', touch: 'Lift, carry it to the <b>blue outline</b>, turn it with <b>⟲ ⟳</b>, lower until it turns <b>green</b>, tap <b>RELEASE</b>.' },
        target: () => { const w = g.jobs.waypoint(); return w && cr().load ? { x: w.x, z: w.z, y: (w.y ?? 0) + 3, ring: false } : null; },
        start: () => ({ n: g.jobs.stats.lifted }),
        pre: () => !!cr().load || g.jobs.stats.lifted > (this.mem.n ?? 1e9), alt: 'Hook another panel first.',
        done: (m) => g.jobs.stats.lifted > (m.n ?? 1e9),
      },
    ];
  }

  // ---------- ui ----------
  ensureEl() {
    if (this.el) return;
    const el = document.createElement('div');
    el.className = 'tut';
    el.innerHTML = `
      <div class="tut-top"><span class="tut-tag">${ICON.school}<b>Training</b></span><span class="tut-ph"></span><span class="tut-n"></span><button class="tut-skip" title="Skip the training">Skip</button></div>
      <div class="tut-seg">${PHASES.map(() => '<i><b></b></i>').join('')}</div>
      <div class="tut-body"><div class="tut-g"></div><div class="tut-tx"><div class="tut-ti"></div><div class="tut-te"></div></div></div>
      <div class="tut-pr"><i></i></div>
      <div class="tut-ok">${ICON.check}</div>`;
    document.getElementById('ui').appendChild(el);
    const skip = el.querySelector('.tut-skip');
    skip.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (!skip.classList.contains('sure')) {
        skip.classList.add('sure');
        skip.textContent = 'Skip training?';
        clearTimeout(this._skipT);
        this._skipT = setTimeout(() => { skip.classList.remove('sure'); skip.textContent = 'Skip'; }, 3000);
        return;
      }
      this.off = true;
      this.hide();
      this.game.audio?.play('uiClose');
      this.game.save?.mark();
    });
    this.el = el;
    this.q = (s) => el.querySelector(s);
  }

  hide() {
    if (this.el) this.el.classList.remove('show');
    document.body.classList.remove('tut-on');
    this.marker.group.visible = false;
    this.cur = null;
  }

  // touch buttons ask this to pulse the one the current step needs
  wants(btn) {
    return !this.off && !!this.cur && this.cur.wants === btn && this.okTimer <= 0;
  }

  restart() {
    this.fresh = false;
    this.done.clear();
    this.off = false;
    this.finished = false;
    this.okTimer = 0;
    if (this.el) this.el.classList.remove('final', 'ok');
    this.cur = null;
    this.yawAcc = 0;
    this.timer = 0;
  }

  onEnter() {}

  device() {
    const g = this.game;
    if (g.touch) return 'touch';
    return g.input.lastDevice === 'gamepad' ? 'pad' : 'kb';
  }

  render(step) {
    const dev = this.device();
    this.dev = dev;
    const ok = !step.pre || step.pre();
    this.preOk = ok;
    this.q('.tut-ph').textContent = PHASES[step.ph];
    const idx = this.steps.indexOf(step);
    this.q('.tut-n').textContent = `${idx + 1} / ${this.steps.length}`;
    this.q('.tut-ti').textContent = step.title;
    const alt = typeof step.alt === 'function' ? step.alt(dev) : step.alt;
    this.altShown = ok ? '' : alt;
    this.q('.tut-te').innerHTML = ok ? step.text[dev] || step.text.kb : `<span class="tut-alt">${alt}</span>`;
    this.q('.tut-g').innerHTML = (step[dev] || step.kb)();
    this.sync.scan(this.q('.tut-g'));
    this.el.classList.toggle('noprog', !step.progress);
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

  update(dt) {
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
      this.sync.refresh(g.input);
      const t = this.preOk && this.cur.target ? this.cur.target() : null;
      this.marker.show(g.menus?.open ? null : t, g.world.terrain, dt);
    }
  }

  // a step belongs to a stage of the job; once the job is past that stage it is moot
  past(s) {
    const p = this.game.jobs.plot;
    const st = p ? p.state : 'none';
    if (st === 'none' || st === 'done' || st === 'finish') return true;
    if (s.ph <= 2) return st !== 'dig' && st !== 'locked';
    if (s.ph === 3) return !['dig', 'locked', 'pour', 'cure', 'delivery'].includes(st);
    return false;
  }

  tick() {
    const g = this.game;
    if (!this.cur && this.done.size === 0 && (g.playTime || 0) < 3.5) return; // let the title banner breathe
    // everything already done (in any order) counts
    let next = null;
    for (const s of this.steps) {
      if (this.done.has(s.id)) continue;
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
      if (!next) next = s;
    }
    if (this.okTimer > 0) return;
    if (!next) {
      this.finish();
      return;
    }
    this.ensureEl();
    if (next !== this.cur) {
      this.cur = next;
      this.stepTime = 0;
      this.mem = next.start ? next.start() : {};
      if (next.id === 'hook') this.mem.lifted0 = g.jobs.stats.lifted;
      if (next.id === 'look') this.yawAcc = 0;
      this.render(next);
      this.el.classList.remove('show', 'final');
      void this.el.offsetWidth;
      this.el.classList.add('show');
      document.body.classList.add('tut-on');
      if (next.id !== 'look') g.audio?.play('uiTick', { volume: 0.6 });
    } else {
      const ok = !next.pre || next.pre();
      const altNow = !ok && typeof next.alt === 'function' ? next.alt(this.device()) : '';
      if (ok !== this.preOk || this.device() !== this.dev || altNow !== this.altShown) this.render(next);
    }
    const pr = next.progress ? Math.max(0, Math.min(1, next.progress(this.mem))) : 0;
    this.q('.tut-pr i').style.width = Math.round(pr * 100) + '%';
  }

  complete(s) {
    this.ensureEl();
    this.el.classList.add('ok');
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
    this.finished = true;
    const g = this.game;
    this.ensureEl();
    this.q('.tut-ph').textContent = 'Complete';
    this.q('.tut-n').textContent = '';
    this.q('.tut-ti').textContent = 'Training complete!';
    this.q('.tut-te').innerHTML = 'You can dig, haul, pour and lift. The valley is yours — <b>+$500</b> training bonus.';
    this.q('.tut-g').innerHTML = `<span class="tg-ic big">${ICON.star}</span>`;
    this.el.classList.remove('ok', 'blocked', 'info');
    this.el.classList.add('show', 'final', 'noprog');
    for (const s of this.el.querySelectorAll('.tut-seg b')) s.style.width = '100%';
    this.okTimer = 6;
    if (this.fresh) {
      g.jobs.money += 500;
      g.hud?.toast('+$500', 'Training bonus', 'money');
    } else this.q('.tut-te').innerHTML = 'You can dig, haul, pour and lift. The valley is yours!';
    g.audio?.play('fanfare', { volume: 0.7 });
    g.save?.mark(true);
  }

  serialize() {
    return { d: [...this.done], off: this.off, fin: this.finished };
  }
  restore(s) {
    if (!s) return;
    this.done = new Set(s.d || []);
    this.off = !!s.off;
    this.finished = !!s.fin;
    this.fresh = this.done.size === 0;
    // a save from before the training existed, with a house already built: don't lecture
    if (!this.finished && !this.off && this.game.jobs?.plots?.some((p) => p.state === 'done')) this.off = true;
  }
}
