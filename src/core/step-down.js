// Gets the shaders of a lower graphics preset ready while the game goes on with the present one, a few
// programs per frame, so the switch itself does not stop the picture (see Game.stepDown). Each program is
// compiled, then waited for where the browser can tell (KHR_parallel_shader_compile), then drawn once:
// drivers finish a program, and may stop for it, on its first draw.
import { Vector2 } from 'three';

const LAYER = 30; // the drawn sample wears this layer for one call
const DRAWS = 16; // materials drawn per frame, unless new programs stop it earlier
const TRIES = 60; // materials looked at per frame; most of them share a program
export const WAIT_S = 15; // then the switch comes anyway

// The variants three.js makes of one material for the objects that wear it.
const variant = (o, m) => `${m.id} ${o.isInstancedMesh ? 1 : 0}${o.instanceColor ? 1 : 0}${o.geometry.attributes.color?.itemSize || 0}${Object.keys(o.geometry.morphAttributes).length}`;

export class StepDown {
  // as(fn): runs fn with the scene's materials set up as on the lower preset
  // reveal(): shows what play still hides, as at boot, and returns the way back
  constructor(to, { renderer, scene, camera, as, reveal }) {
    Object.assign(this, { to, renderer, scene, camera, as, reveal });
    this.parallel = !!renderer.extensions.has('KHR_parallel_shader_compile');
    this.seen = new Set();
    this.queue = [];
    this.at = 0; // compiled so far
    this.drawn = 0;
    this.used = new Set(); // programs that were drawn
    this.waited = 0;
    // stands in for an object without its children: compile() only walks it
    this.one = { object: null, traverse(fn) { fn(this.object); }, traverseVisible() {} };
    this.collect();
  }

  collect() {
    const before = this.queue.length;
    this.scene.traverse((o) => {
      if (!o.material || !o.geometry) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        const key = variant(o, m);
        if (this.seen.has(key)) continue;
        this.seen.add(key);
        this.queue.push({ object: o, material: m, program: null });
      }
    });
    return this.queue.length > before;
  }

  inScene(o) {
    while (o.parent) o = o.parent;
    return o === this.scene;
  }

  // Once per drawn frame, before the frame itself, which paints over the samples. True when all is ready.
  update(dt) {
    if (this.renderer.getContext().isContextLost()) return false;
    try {
      return this.advance(dt);
    } catch (e) {
      console.warn('graphics step: shaders not prepared', e);
      return true; // they compile on first use then
    }
  }

  advance(dt) {
    const share = dt > 0.1 ? 2 : 1; // below 10 FPS the relief is needed sooner
    if (this.at < this.queue.length) this.compileSome(this.parallel ? 4 : share);
    else if (this.waited < WAIT_S && !this.renderer.info.programs.every((p) => p.isReady())) this.waited += dt;
    else if (this.drawn < this.queue.length) this.drawSome(share);
    else return !this.collect(); // a new part may have come into the scene meanwhile
    return false;
  }

  // The lower preset draws all layers at once, straight to the canvas.
  lower(fn) {
    const { camera, renderer } = this, { mask } = camera.layers, { shadowMap } = renderer, { autoUpdate, needsUpdate } = shadowMap;
    camera.layers.enable(1);
    camera.layers.enable(2);
    shadowMap.autoUpdate = shadowMap.needsUpdate = false;
    try {
      this.as(fn);
    } finally {
      camera.layers.mask = mask;
      shadowMap.autoUpdate = autoUpdate;
      shadowMap.needsUpdate = needsUpdate;
    }
  }

  compileSome(share) {
    const { renderer, one, queue } = this, { programs } = renderer.info, limit = programs.length + share;
    this.lower(() => {
      for (let n = 0; n < TRIES && this.at < queue.length && programs.length < limit; n++) {
        const entry = queue[this.at++];
        if (!this.inScene(entry.object)) continue; // gone since
        one.object = entry.object;
        renderer.compile(one, this.camera, this.scene);
        entry.program = renderer.properties.get(entry.material).currentProgram;
        entry.material.needsUpdate = true; // back to the present preset's program in this frame
      }
      one.object = null;
    });
  }

  drawSome(share) {
    const { queue, used, scene, camera, renderer } = this, batch = [], lights = [];
    for (let fresh = 0; this.drawn < queue.length && batch.length < DRAWS; this.drawn++) {
      const { object, material, program } = queue[this.drawn];
      if (!program || !this.inScene(object)) continue;
      if (!used.has(program)) {
        if (fresh++ === share) break;
        used.add(program);
      }
      batch.push({ object, material, mask: object.layers.mask, culled: object.frustumCulled });
    }
    if (!batch.length) return;
    this.lower(() => {
      const hide = this.reveal(), { x, y } = renderer.getSize(new Vector2());
      scene.traverse((o) => { if (o.isLight) lights.push([o, o.layers.mask]); });
      for (const [light] of lights) light.layers.enable(LAYER);
      for (const { object } of batch) {
        object.layers.enable(LAYER);
        object.frustumCulled = false;
      }
      camera.layers.set(LAYER);
      renderer.setViewport(0, 0, 8, 8);
      try {
        renderer.render(scene, camera);
      } finally {
        renderer.setViewport(0, 0, x, y);
        for (const { object, mask, culled } of batch) {
          object.layers.mask = mask;
          object.frustumCulled = culled;
        }
        for (const [light, mask] of lights) light.layers.mask = mask;
        hide();
      }
    });
    for (const { material } of batch) material.needsUpdate = true;
  }
}
