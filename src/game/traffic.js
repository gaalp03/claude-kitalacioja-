import * as THREE from 'three';
import { RoadUser, boxesTouch } from './road.js';
import { bake, box, cylX, profileX, tint } from '../world/geo.js';
import { mats } from '../world/materials.js';

const LANE = 1.9, AXLE = 1.21, R = 0.33;
const paints = ['paintBlue', 'paintRed', 'paintWhite', 'paintGreen'];

// Bake the trim into vertex colours. Only the moving car needs a separate wheel batch.
function model(index, rolling) {
  const M = mats(), paint = M[paints[index % 4]];
  const shell = new THREE.Group(), wheels = rolling ? new THREE.Group() : shell;
  profileX([[-1.95,.31],[-1.95,.84],[-1.65,.95],[1.13,.95],[1.96,.79],[1.96,.31]], 1.78, paint, shell, 0,0,0,.045);
  profileX([[-1.65,.91],[-1.22,1.48],[.42,1.48],[1.14,.91]], 1.64, M.glassDark, shell);
  box(1.67,.08,1.7,paint,shell,0,1.49,-.4);
  box(1.68,.56,.11,paint,shell,0,1.2,-.32);
  box(1.4,.18,.06,M.rubber,shell,0,.52,1.99);
  for (const side of [-1,1]) {
    box(.39,.15,.06,M.paintWhite,shell,side*.62,.71,1.99);
    box(.36,.23,.06,M.paintRed,shell,side*.63,.68,-1.99);
    box(.19,.12,.19,paint,shell,side*.91,1.04,.83);
    for (const z of [-AXLE,AXLE]) {
      cylX(R,.23,12,M.rubber,wheels,side*.82,R,z);
      cylX(.205,.04,10,M.rim,wheels,side*.94,R,z);
      box(.025,.065,.32,M.steelDark,wheels,side*.96,R,z);
    }
  }
  bake(tint(shell,M.tinted,[]));
  if (rolling) shell.add(bake(tint(wheels,M.tinted,[])).children[0]);
  return shell;
}

function ground(game, root, x, z, heading) {
  const terrain = game.world.terrain, dx = AXLE*Math.sin(heading), dz = AXLE*Math.cos(heading);
  const a = terrain.heightAt(x-dx,z-dz), b = terrain.heightAt(x+dx,z+dz);
  root.position.set(x,(a+b)*.5+.035,z);
  root.rotation.set(Math.atan2(a-b,2*AXLE),heading,0,'YXZ');
}

class Car extends RoadUser {
  constructor(game) {
    super(game,{ type:'car', plan:{ x:1.04,z0:-2.1,z1:2.1 } });
    const mesh = model(0,true);
    this.body.add(mesh);
    this.rims = mesh.children[1].geometry;
    this.rest = this.rims.attributes.position.array.slice();
    this.normals = this.rims.attributes.normal.array.slice();
    this.path.push({x:0,z:0});
    this.honk = { pos:this.pos, volume:.35, rate:1.45, vary:false };
    this.clearRoad();
    this.leave();
  }

  leave() {
    this.engineOn = this.root.visible = false;
    this.speed = 0;
  }

  start(dir) {
    this.engineOn = this.root.visible = true;
    this.pos.x = -110*dir;
    this.lane(dir);
    this.speed = 10;
    this.spin = this.turn = this.stopT = this.stopRun = 0;
    this.braking = this.returning = false;
  }

  lane(dir) {
    this.dir = dir;
    this.heading = dir*Math.PI/2;
    this.path[0].x = dir*115;
    this.path[0].z = this.pos.z = dir*LANE;
  }

  aim() { return this.path[0]; }
  reach() { return 1; }

  gatherTraffic(range) {
    const near = super.gatherTraffic(range), { delivery } = this.game;
    this.addTruck(near, delivery);
    if (delivery.tail) this.addTruck(near, delivery.tail);
    return near;
  }

  addTruck(near, truck) {
    if (!truck.root.visible) return;
    const box = truck.outline()[0];
    box.who = 'delivery';
    near.push(box);
  }

  waitForRoad(dt) {
    if (!this.stopT) this.game.audio.play('horn',this.honk);
    this.stopT += dt;
    this.stopRun = 0;
  }

  // Check the whole semicircle before committing, including the rear overhang.
  canTurn() {
    const b = this._body, near = this.gatherTraffic(6);
    for (let i=0; i<=24; i++) {
      const angle = i*Math.PI/24;
      b.s = this.dir*Math.cos(angle);
      b.c = -this.dir*Math.sin(angle);
      b.x = this.pos.x - LANE*b.c;
      b.z = LANE*b.s;
      for (const other of near) if (boxesTouch(b,other)) return false;
    }
    return true;
  }

  spinWheels(distance) {
    this.spin += distance/R;
    const c = Math.cos(this.spin), s = Math.sin(this.spin);
    const {position,normal} = this.rims.attributes;
    for (let i=1; i<this.rest.length; i+=3) {
      const center = this.rest[i+1]>0 ? AXLE : -AXLE;
      const y = this.rest[i]-R, z = this.rest[i+1]-center;
      position.array[i] = R+c*y-s*z;
      position.array[i+1] = center+s*y+c*z;
      normal.array[i] = c*this.normals[i]-s*this.normals[i+1];
      normal.array[i+1] = s*this.normals[i]+c*this.normals[i+1];
    }
    position.needsUpdate = normal.needsUpdate = true;
  }

  update(dt) {
    let distance;
    if (!this.turn) {
      const brake = this.giveWay(dt);
      this.speed = brake ? Math.max(0,this.speed-10*dt*brake) : Math.min(10,this.speed+3*dt);
      distance = this.speed*dt;
      this.pos.x += this.dir*distance;
      if (this.pos.x*this.dir > 110) return this.leave();
      if (this.stopT >= 8 && brake && !this.speed) {
        if (this.returning || !this.canTurn()) return this.leave();
        this.turnX = this.pos.x;
        this.turn = dt * 1.6;
      }
    } else {
      this.turn = Math.min(Math.PI,this.turn+dt*1.6);
      this.heading = this.dir*Math.PI/2+this.turn;
      this.pos.x = this.turnX+this.dir*LANE*Math.sin(this.turn);
      this.pos.z = this.dir*LANE*Math.cos(this.turn);
      distance = LANE*dt*1.6;
      if (this.turn === Math.PI) {
        this.lane(-this.dir);
        this.returning = true;
        this.turn = this.stopT = 0;
      }
    }
    ground(this.game,this.root,this.pos.x,this.pos.z,this.heading);
    this.pos.y = this.root.position.y;
    this.rpm = 850+95*this.speed;
    if (distance) this.spinWheels(distance);
    // A machine can drive into us even when stopped. Never trap it or delay a delivery.
    const body = this.outline()[0];
    for (const other of this.gatherTraffic(0)) if (boxesTouch(body,other)) return this.leave();
  }
}

export class Traffic {
  constructor(game) {
    this.game = game;
    this.car = new Car(game);
    this.next = 40+30*Math.random();
    this.dir = -1;
    this.parked = game.jobs.plots.map((plot,i) => {
      const {access,yaw} = plot.def, s = Math.sin(yaw), c = Math.cos(yaw);
      const x = access.x-5*s, z = access.z-5*c;
      const root = model(i,false);
      root.visible = false;
      game.scene.add(root);
      ground(game,root,x,z,yaw);
      return {plot,root,x,z,s,c,hx:1.08,hz:2.15};
    });
  }

  update(dt) {
    const {game,car} = this;
    let done = false;
    for (const spot of this.parked) if (spot.plot.state === 'done') done = true;
    if (!done || game.settings.quality === 'low') return car.leave();
    this.next -= dt;
    if (!car.root.visible && this.next<=0 && !game.delivery.root.visible && !game.delivery.tail?.root.visible) {
      car.start(this.dir);
      this.dir *= -1;
      this.next = 40+30*Math.random();
    }
    if (car.root.visible) car.update(dt);
  }

  park(focus) {
    const g = this.game, eye = g.camera.position;
    const dx = focus.x-eye.x, dz = focus.z-eye.z;
    spots: for (const p of this.parked) {
      p.root.visible = false;
      if (p.plot.state !== 'done' || (g.hqShow?.on && g.hqShow.shot.inTheWay.includes(p.root))) continue;
      // Only project onto the portion of the sightline below roof height.
      const roof = p.root.position.y + 2.2;
      if (eye.y <= roof || focus.y <= roof) {
        const lo = eye.y > roof ? (eye.y-roof)/(eye.y-focus.y) : 0;
        const hi = focus.y > roof ? (roof-eye.y)/(focus.y-eye.y) : 1;
        const t = Math.max(lo,Math.min(hi,((p.x-eye.x)*dx+(p.z-eye.z)*dz)/(dx*dx+dz*dz || 1)));
        if ((eye.x+t*dx-p.x)**2+(eye.z+t*dz-p.z)**2 < 6.25) continue;
      }
      for (const v of g.vehicles) {
        if (Math.abs(v.pos.x-p.x)>18 || Math.abs(v.pos.z-p.z)>18) continue;
        for (const box of v.outline()) if (boxesTouch(p,box)) continue spots;
      }
      p.root.visible = true;
    }
  }
}
