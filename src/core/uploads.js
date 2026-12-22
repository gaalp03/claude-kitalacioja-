// Hands new geometry to the GPU one mesh per frame, all its vertex data in a single buffer. Every new buffer can cost the browser a
// submission of its own, and each of those waits while the GPU is busy: a garden or a merged house
// all in one frame froze the picture for 0.1 to 0.2 s.
import * as THREE from 'three';
import { interleaveAttributes } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export class Uploads {
  constructor(scene) {
    this.queue = [];
    // An invisible material: three uploads the attributes of such a mesh, but draws nothing.
    this.loader = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ visible: false }));
    this.loader.geometry.boundingSphere = new THREE.Sphere();
    this.loader.frustumCulled = false;
    this.loader.visible = false;
    scene.add(this.loader);
  }

  // Upload the baked meshes under `root` (not in the scene yet, or hidden), then call `done`.
  add(root, done) {
    root.traverse((o) => {
      if (!o.isMesh) return;
      const { attributes } = o.geometry, names = Object.keys(attributes);
      interleaveAttributes(Object.values(attributes)).forEach((a, i) => o.geometry.setAttribute(names[i], a));
      this.queue.push(o.geometry.attributes.position);
    });
    if (done) this.queue.push(done);
  }

  // Once per frame, before rendering. `wait` = this frame already sends other data.
  update(wait = false) {
    const { loader, queue } = this;
    loader.visible = false;
    if (wait) return;
    while (typeof queue[0] === 'function') queue.shift()();
    loader.visible = queue.length > 0;
    if (loader.visible) loader.geometry.setAttribute('position', queue.shift());
  }
}
