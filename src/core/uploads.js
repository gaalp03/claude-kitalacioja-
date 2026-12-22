// Hands new geometry to the GPU one vertex buffer per frame. Every new buffer can cost the browser a
// submission of its own, and each of those waits while the GPU is busy: a garden or a merged house
// all in one frame froze the picture for 0.1 to 0.2 s.
import * as THREE from 'three';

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

  // Upload the meshes under `root` (not in the scene yet, or hidden), then call `done`.
  add(root, done) {
    root.traverse((o) => { if (o.isMesh) this.queue.push(...Object.values(o.geometry.attributes)); });
    if (done) this.queue.push(done);
  }

  // Once per frame, before rendering.
  update() {
    const { loader, queue } = this;
    while (typeof queue[0] === 'function') queue.shift()();
    loader.visible = queue.length > 0;
    // the attribute counts as the loader's position, whatever it holds: three keeps one buffer per attribute
    if (loader.visible) loader.geometry.setAttribute('position', queue.shift());
  }
}
