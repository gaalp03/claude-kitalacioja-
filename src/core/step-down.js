// Gets the shaders of a lower graphics preset ready while the game goes on with the present one, a few
// programs per frame, so the switch itself does not stop the picture (see Game.stepDown). Each program is
// compiled, then waited for where the browser can tell (KHR_parallel_shader_compile), then drawn once:
// drivers finish a program, and may stop for it, on its first draw. Vulkan and Metal do so again for every
// sample count, so a step that keeps the shaders still draws them all once, into a small target of its own.
import { Vector2 } from 'three';

const LAYER = 30; // the drawn sample wears this layer for one call
const DRAWS = 16; // materials drawn per frame, unless new programs stop it earlier
const TRIES = 60; // materials looked at per frame; most of them share a program
export const WAIT_S = 15; // then the switch comes anyway

// The variants three.js makes of one material for the objects that wear it.
const variant = (o, m) => `${m.id} ${o.isInstancedMesh ? 1 : 0}${o.instanceColor ? 1 : 0}${o.geometry.attributes.color?.itemSize || 0}${Object.keys(o.geometry.morphAttributes).length}`;

// Let the next call draw an object on the sample layer, also one that play hides at the moment or that has
// nothing to show yet. Returns the way back.
function show(o) {
  const hidden = [], { frustumCulled, count, layers, geometry } = o, { drawRange, instanceCount } = geometry, { mask } = layers, { count: range } = drawRange;
  for (let p = o; p; p = p.parent) {
    if (p.visible) continue;
    p.visible = true;
    hidden.push(p);
  }
  layers.enable(LAYER);
  o.frustumCulled = false;
  if (o.isInstancedMesh && !count) o.count = Math.min(1, o.instanceMatrix.count);
  if (instanceCount === 0) geometry.instanceCount = 1;
  if (!range) drawRange.count = Infinity;
  return () => {
    for (const p of hidden) p.visible = false;
    layers.mask = mask;
    o.frustumCulled = frustumCulled;
    if (o.isInstancedMesh) o.count = count;
    if (instanceCount === 0) geometry.instanceCount = 0;
    drawRange.count = range;
  };
}

export class StepDown {
  // as(fn): runs fn with the scene's materials set up as on the lower preset
  // target: a small one like the lower preset's own when it draws off screen, with the shaders of the
  // present one; null when it draws to the canvas
  constructor(to, { renderer, scene, camera, as, target = null }) {
    Object.assign(this, { to, renderer, scene, camera, as, target });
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

  dispose() {
    this.target?.dispose();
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

  // Every layer at once, into the kind of target the lower preset draws to.
  lower(fn) {
    const { camera, renderer, target } = this, { mask } = camera.layers, { shadowMap } = renderer, { autoUpdate, needsUpdate } = shadowMap;
    camera.layers.enable(1);
    camera.layers.enable(2);
    shadowMap.autoUpdate = shadowMap.needsUpdate = false;
    try {
      if (target) renderer.setRenderTarget(target);
      this.as(fn);
    } finally {
      if (target) renderer.setRenderTarget(null);
      camera.layers.mask = mask;
      shadowMap.autoUpdate = autoUpdate;
      shadowMap.needsUpdate = needsUpdate;
    }
  }

  compileSome(share) {
    const { renderer, one, queue, target } = this, { programs } = renderer.info, limit = programs.length + share;
    this.lower(() => {
      for (let n = 0; n < TRIES && this.at < queue.length && programs.length < limit; n++) {
        const entry = queue[this.at++];
        if (!this.inScene(entry.object)) continue; // gone since
        const known = renderer.properties.get(entry.material);
        if (!target || !known.currentProgram) {
          one.object = entry.object;
          renderer.compile(one, this.camera, this.scene);
        }
        entry.program = known.currentProgram;
        if (!target) entry.material.needsUpdate = true; // back to the present preset's program in this frame
      }
      one.object = null;
    });
  }

  drawSome(share) {
    const { queue, used, scene, camera, renderer, target } = this, batch = [], back = [];
    for (let fresh = 0; this.drawn < queue.length && batch.length < DRAWS; this.drawn++) {
      const { object, material, program } = queue[this.drawn];
      if (!program || !this.inScene(object)) continue;
      if (!used.has(program)) {
        if (fresh++ === share) break;
        used.add(program);
      }
      batch.push({ object, material });
    }
    if (!batch.length) return;
    this.lower(() => {
      const { x, y } = renderer.getSize(new Vector2());
      try {
        // the lights that shine now and no others: their number is part of every shader
        scene.traverseVisible((o) => {
          if (!o.isLight) return;
          const { mask } = o.layers;
          back.push(() => { o.layers.mask = mask; });
          o.layers.enable(LAYER);
        });
        for (const { object } of batch) back.push(show(object));
        camera.layers.set(LAYER);
        if (!target) renderer.setViewport(0, 0, 8, 8);
        renderer.render(scene, camera);
      } finally {
        if (!target) renderer.setViewport(0, 0, x, y);
        while (back.length) back.pop()(); // last first: two samples may share an object or a parent
      }
    });
    if (!target) for (const { material } of batch) material.needsUpdate = true;
  }
}
