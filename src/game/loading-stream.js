import * as THREE from 'three';

const sides = 10, maxSteps = 24;

// Horizontal rings keep both ends flush even when the truck stops off-centre.
export class LoadingStream extends THREE.Mesh {
  constructor() {
    const geometry = new THREE.BufferGeometry();
    const positions = new THREE.BufferAttribute(new Float32Array((maxSteps + 1) * sides * 3), 3);
    geometry.setAttribute('position', positions.setUsage(THREE.DynamicDrawUsage));
    const indices = [];
    for (let i = 0; i < maxSteps; i++) {
      for (let j = 0; j < sides; j++) {
        const a = i * sides + j, b = i * sides + (j + 1) % sides;
        indices.push(a, b, a + sides, b, b + sides, a + sides);
      }
    }
    geometry.setIndex(indices);
    super(geometry, new THREE.MeshStandardMaterial({ color: 0x99958b, roughness: 0.52, flatShading: true }));
    this.visible = false;
    this.frustumCulled = false;
    this.phase = 0;
    this.end = new THREE.Vector3();
  }

  flow(outlet, hopper, quality, dt) {
    outlet.getWorldPosition(this.position);
    const delta = this.end.copy(hopper).sub(this.position);
    const steps = quality === 'low' ? 8 : quality === 'medium' ? 16 : maxSteps;
    const p = this.geometry.attributes.position;
    this.phase = (this.phase + dt * 18) % (2 * Math.PI);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      // Turn down into the hopper before crossing its rim.
      const u = Math.min(1, t / 0.8);
      const travel = u * u * (3 - 2 * u);
      const wave = t * 14 - this.phase;
      const radius = 0.195 - 0.045 * t + 0.018 * Math.sin(wave);
      for (let j = 0; j < sides; j++) {
        const angle = j * 2 * Math.PI / sides;
        const r = radius + 0.014 * Math.cos(3 * angle + wave);
        p.setXYZ(i * sides + j, delta.x * travel + r * Math.cos(angle),
          delta.y * t, delta.z * travel + r * Math.sin(angle));
      }
    }
    p.needsUpdate = true;
    this.geometry.setDrawRange(0, steps * sides * 6);
    this.visible = true;
  }
}
