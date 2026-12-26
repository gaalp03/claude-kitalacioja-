import { mats } from '../src/world/materials.js';
import assert from 'node:assert/strict';
import { Scene, Vector3, Group } from 'three';
import { Game } from '../src/game/game.js';
import { Plot } from '../src/game/plot.js';
import { Crane } from '../src/vehicles/crane.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { Mixer } from '../src/vehicles/mixer.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Player } from '../src/game/player.js';

// Allow procedural textures to be built without a renderer in Node.
const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document = { createElement: () => ({ getContext: () => ctx }) };
const game = Object.assign(Object.create(Game.prototype), {
  scene: new Scene(), dirt: { receivers: new Set() }, vehicles: [], jobs: { plots: [], plotNear: () => null },
  rig: { snap() {} }, audio: { play() {} }, input: { pressed: k => k === 'reset' },
  world: { terrain: { heightAt: () => 0 }, collide: p => Math.hypot(p.x, p.z) < 31 },
});
game.player = new Player(game);
for (const Type of [null, Excavator, DumpTruck, Mixer, Crane]) {
  const v = game.active = Type && new Type(game);
  const actor = v || game.player;
  actor.speed = 4;
  if (v) v.accel = 5;
  if (v instanceof Excavator) {
    v.mode = 'dig';
    v.lastCentroid = new Vector3();
    v.resist = v.digRate = v.spillRate = 1;
    v.fill = 0.5;
  }
  if (v instanceof DumpTruck) v.tip = 0.8;
  if (v instanceof Mixer) v.pour = 1;
  let panel;
  if (v instanceof Crane) {
    game.rig.mode = 'hook';
    v.mode = 'work';
    v.outrig = 1;
    v.hookVel.setScalar(5);
    v._lastTip = new Vector3();
    panel = v.load = {
      pos: new Vector3(), obj: new Group(), ghost: new Group(), hooked: true,
      bearer: { pos: new Vector3(3, 1, 5), yaw: 1 },
      plot: { addCollider(el) { el.collider = true; } },
    };
  }
  game.handleGlobalInput();
  assert.ok(actor.pos.length() >= 31);
  assert.equal(actor.speed, 0);
  if (v) assert.equal(v.pitch, 0, 'rescue on level ground must discard acceleration pitch');
  if (v instanceof Excavator) {
    assert.equal(v.mode, 'drive');
    assert.equal(v.lastCentroid, null);
    assert.deepEqual([v.resist, v.digRate, v.spillRate], [0, 0, 0]);
    assert.equal(v.fill, 0.5);
  }
  if (v instanceof DumpTruck) assert.equal(v.tip, 0);
  if (v instanceof Mixer) assert.equal(v.pour, 0);
  if (panel) {
    assert.equal(v.load, null);
    assert.equal(v.outrig, 0);
    assert.equal(game.rig.mode, 'orbit');
    assert.ok(panel.collider && !panel.hooked && panel.obj.position.equals(panel.bearer.pos));
    v.updateHook(1 / 60, 0);
    assert.ok(Math.hypot(v.hookVel.x, v.hookVel.z) < 1e-6);
  }
}
delete globalThis.document;

// Both cues require a valid release height.
const crane = game.active;
crane.mode = 'work';
crane.occupied = true;
crane.rigging = 1;
game.time = 1;
const plot = { supportAt: () => -10, checkSlot: Plot.prototype.checkSlot, overSlot: Plot.prototype.overSlot };
game.jobs.plotNear = () => plot;
for (const kind of ['wall', 'roof']) {
  const slot = { x: crane.hook.x, z: crane.hook.z, y: crane.hook.y - 3, yaw: 0 };
  crane.load = {
    e: { kind }, slot, yaw: 0, pos: new Vector3(), obj: new Group(), ghost: new Group(),
    plot, built: { lift: new Vector3(), feet: [[0, 0]], rigging: [] },
  };
  const M = mats();
  for (const [offset, height, color, ghost] of [
    [1, 0, 0x40c4ff, M.ghost],
    [0.5, 0, 0x40ff7a, M.ghostOk],
    [0, 0.46, 0x40c4ff, M.ghost],
    [0, 0.44, 0xffc329, M.ghostGold],
  ]) {
    slot.y = crane.hook.y - crane.rigging - height;
    slot.x = crane.hook.x + offset;
    crane.updateHook(1 / 60, 0);
    assert.equal(crane.hookMarker.material.color.getHex(), color);
    assert.equal(crane.load.ghostMaterial, ghost);
    assert.equal(crane.slotCheck.ok, ghost !== M.ghost);
  }
}
