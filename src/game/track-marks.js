import * as THREE from 'three';
import { MAT } from '../world/terrain.js';
import { TRUCK } from '../vehicles/truck.js';

const MAX = 192, LIFE = 24;

// One world-space batch. Instanced RGBA vertex colours let each shoe fade independently.
class PrintBatch {
  constructor(scene, terrain, geometry) {
    this.terrain = terrain;
    this.halfWidth = geometry.parameters.width / 2;
    this.halfLength = geometry.parameters.height / 2;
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
    this.mesh.visible = false;
    this.mesh.count = this.next = 0;
  }

  clear() {
    this.mesh.visible = false;
    this.mesh.count = this.next = 0;
    for (const mark of this.pool) mark.age = LIFE;
  }

  setQuality(q) {
    this.limit = q === 'low' ? 0 : q === 'medium' ? 96 : MAX;
    if (this.next >= this.limit) this.next = 0;
    for (let i = this.limit; i < MAX; i++) this.pool[i].age = LIFE;
    if (!this.limit) this.clear();
  }

  // Reject unsupported edges as well as the centre, including after a cut or fill.
  supported(m) {
    const t = this.terrain, e = m.elements;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const u = i * this.halfWidth, v = j * this.halfLength;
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
    // Fit the plane's local X and Y axes across and backwards along the vehicle.
    const m = this.scratch ||= new THREE.Matrix4();
    m.set(c, -s, 0, x, dx*c - dz*s, -dx*s - dz*c, 1, y + 0.004,
      -s, -c, 0, z, 0, 0, 0, 1);
    if (!this.supported(m)) return;
    mark.matrix.copy(m);
    mark.age = 0;
    this.next = (this.next + 1) % this.limit;
  }

  render(dt) {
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

// Two slanted rubber blocks separated by a narrow centre groove.
function treadGeometry() {
  const g = new THREE.PlaneGeometry(0.64, 0.20, 3, 1);
  const p = g.attributes.position;
  for (let i = 0; i < 8; i++) {
    const inner = i % 4 === 1 || i % 4 === 2;
    p.setXY(i, Math.sign(p.getX(i)) * (inner ? 0.018 : 0.32),
      (i < 4 ? 0.06 : -0.06) + (inner ? 0.04 : -0.04));
  }
  g.setIndex([0,4,1, 4,5,1, 2,6,3, 6,7,3]);
  return g;
}

export class TrackMarks extends PrintBatch {
  constructor(scene, terrain) {
    super(scene, terrain, new THREE.PlaneGeometry(0.56, 0.16));
    this.scene = scene;
    this.sides = [{ offset: 1.15 }, { offset: -1.15 }];
    this.haulers = [{}, {}];
  }

  clear() {
    super.clear();
    for (const side of this.sides) side.distance = 0;
    this.ready = false;
    this.tires?.clear();
    for (const h of this.haulers) h.ready = false;
  }

  setQuality(q) {
    super.setQuality(q);
    this.spacing = q === 'medium' ? 0.34 : 0.205;
    this.quality = q;
    this.tires?.setQuality(q);
  }

  sampleRear(v, h, dt) {
    const c = Math.cos(v.heading), s = Math.sin(v.heading);
    const axle = TRUCK.axles[2];
    const x = v.pos.x + axle * s, z = v.pos.z + axle * c;
    const y = v.y + axle * Math.tan(v.pitch), roll = Math.tan(v.roll);
    const dx = x - h.x, dz = z - h.z;
    const length = Math.hypot(dx, dz);
    // Keep both sides in phase along the axle centreline, even in reverse.
    if (!h.ready || length > Math.max(0.75, dt * 20) || h.placement !== v.placement) {
      h.distance = 0;
    } else if (length > 0) {
      const spacing = this.quality === 'medium' ? 0.42 : 0.27;
      h.distance += length;
      while (h.distance >= spacing) {
        h.distance -= spacing;
        const f = 1 - h.distance / length;
        const angle = h.heading + f * Math.atan2(s*h.c - c*h.s, c*h.c + s*h.s);
        const cos = Math.cos(angle), sin = Math.sin(angle);
        for (let side = -1; side <= 1; side += 2) {
          const offset = side * TRUCK.trackX;
          this.tires.stamp(h.x + dx*f + offset*cos, h.z + dz*f - offset*sin, cos, sin,
            h.y + (y-h.y)*f + offset*(h.roll + (roll-h.roll)*f));
        }
      }
    }
    h.ready = true;
    h.x = x; h.z = z; h.y = y; h.roll = roll;
    h.c = c; h.s = s; h.heading = v.heading; h.placement = v.placement;
  }

  update(dt, vehicle, truck, mixer) {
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
    this.render(dt);
    if (!this.tires && (truck || mixer)) {
      this.tires = new PrintBatch(this.scene, this.terrain, treadGeometry());
      this.tires.setQuality(this.quality);
    }
    if (truck) this.sampleRear(truck, this.haulers[0], dt);
    if (mixer) this.sampleRear(mixer, this.haulers[1], dt);
    this.tires?.render(dt);
  }
}
