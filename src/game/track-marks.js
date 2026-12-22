import * as THREE from 'three';
import { MAT } from '../world/terrain.js';

const MAX = 192, LIFE = 24;

// One world-space batch. Instanced RGBA vertex colours let each shoe fade independently.
export class TrackMarks {
  constructor(scene, terrain) {
    this.terrain = terrain;
    const geometry = new THREE.PlaneGeometry(0.56, 0.16);
    this.colors = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4).fill(1), 4);
    geometry.setAttribute('color', this.colors.setUsage(THREE.DynamicDrawUsage));
    const material = new THREE.MeshBasicMaterial({
      color: 0x321f10, transparent: true, vertexColors: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    });
    this.mesh = new THREE.InstancedMesh(geometry, material, MAX);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    this.pool = Array.from({ length: MAX }, () => ({ matrix: new THREE.Matrix4(), age: LIFE }));
    this.sides = [{ offset: 1.15 }, { offset: -1.15 }];
    this.clear();
  }

  clear() {
    this.mesh.visible = false;
    this.mesh.count = this.next = 0;
    for (const mark of this.pool) mark.age = LIFE;
    for (const side of this.sides) side.distance = 0;
    this.ready = false;
  }

  setQuality(q) {
    this.limit = q === 'low' ? 0 : q === 'medium' ? 96 : MAX;
    this.spacing = q === 'medium' ? 0.34 : 0.205;
    if (this.next >= this.limit) this.next = 0;
    for (let i = this.limit; i < MAX; i++) this.pool[i].age = LIFE;
    if (!this.limit) this.clear();
  }

  // Reject unsupported edges as well as the centre, including after a cut or fill.
  supported(m) {
    const t = this.terrain, e = m.elements;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const u = i * 0.28, v = j * 0.08;
      const x = e[12] + u * e[0] + v * e[4], z = e[14] + u * e[2] + v * e[6];
      const mat = t.matAt(x, z);
      if (t.hardAt(x, z) || mat === MAT.BASE || mat === MAT.GRAVEL ||
          Math.abs(t.heightAt(x, z) - e[13] - u * e[1] - v * e[5]) > 0.018) return false;
    }
    return true;
  }

  stamp(x, z, c, s, contact) {
    const t = this.terrain, y = t.heightAt(x, z);
    if (Math.abs(contact - y) > 0.18) return;
    const dx = (t.heightAt(x + 0.25, z) - t.heightAt(x - 0.25, z)) * 2;
    const dz = (t.heightAt(x, z + 0.25) - t.heightAt(x, z - 0.25)) * 2;
    const mark = this.pool[this.next];
    // Fit the plane's local X and Y axes across and backwards along the crawler.
    const m = this.scratch ||= new THREE.Matrix4();
    m.set(c, -s, 0, x, dx*c - dz*s, -dx*s - dz*c, 1, y + 0.004,
      -s, -c, 0, z, 0, 0, 0, 1);
    if (!this.supported(m)) return;
    mark.matrix.copy(m);
    mark.age = 0;
    this.next = (this.next + 1) % this.limit;
  }

  update(dt, vehicle) {
    if (!this.limit) return;
    const c = Math.cos(vehicle.heading), s = Math.sin(vehicle.heading);
    for (const side of this.sides) {
      const x = vehicle.pos.x + c * side.offset, z = vehicle.pos.z - s * side.offset;
      // Project actual displacement onto the belt, including opposite travel in a pivot.
      const travel = (x - side.x) * s + (z - side.z) * c;
      if (!this.ready || Math.hypot(x - side.x, z - side.z) > 0.75) side.distance = 0;
      else {
        side.distance += Math.abs(travel);
        while (side.distance >= this.spacing) {
          side.distance -= this.spacing;
          const back = Math.sign(travel) * side.distance;
          this.stamp(x - s * back, z - c * back, c, s, vehicle.y + side.offset * Math.sin(vehicle.roll));
        }
      }
      side.x = x;
      side.z = z;
    }
    this.ready = true;
    const changed = this.version !== this.terrain.version;
    this.version = this.terrain.version;
    let count = 0;
    for (let i = 0; i < this.limit; i++) {
      const mark = this.pool[i];
      if (mark.age >= LIFE || (mark.age += dt) >= LIFE) continue;
      if (changed && !this.supported(mark.matrix)) {
        mark.age = LIFE;
        continue;
      }
      this.mesh.setMatrixAt(count, mark.matrix);
      this.colors.setW(count++, 0.42 * Math.min(1, (LIFE - mark.age) / 12));
    }
    this.mesh.count = count;
    this.mesh.visible = count > 0;
    if (count) this.mesh.instanceMatrix.needsUpdate = this.colors.needsUpdate = true;
  }
}
