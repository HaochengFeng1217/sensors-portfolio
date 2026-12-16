import * as THREE from 'three';
import { predictAim } from '../physics/aim.js';
import { RADIUS,angleVector } from '../physics/config.js';
import { States } from '../game/controller.js';

export class AimGuide {
  constructor(scene) {
    this.group=new THREE.Group();scene.add(this.group);
    this.line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),
      new THREE.LineDashedMaterial({color:0xe8f4e4,transparent:true,opacity:.8,dashSize:.032,gapSize:.02,depthTest:false}));
    this.line.renderOrder=3;this.line.frustumCulled=false;this.group.add(this.line);
    this.ghost=new THREE.Mesh(new THREE.RingGeometry(RADIUS-.002,RADIUS+.0015,48),new THREE.MeshBasicMaterial({color:0xe3eee4,transparent:true,opacity:.83,side:THREE.DoubleSide,depthTest:false}));
    this.ghost.rotation.x=-Math.PI/2;this.ghost.renderOrder=4;this.group.add(this.ghost);
    this.direction=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xf6c96c,transparent:true,opacity:.8,depthTest:false}));
    this.group.add(this.direction);this.direction.renderOrder=4;this.direction.frustumCulled=false;
  }
  setTheme(cyber){
    this.lineColor=cyber?0x9bfbff:0xe8f4e4;
    this.ghostColor=cyber?0x41edf8:0xe3eee4;
    this.direction.material.color.setHex(cyber?0xfaa4ec:0xf6c96c);
  }
  sync(game, enabled, targets) {
    this.firstContact=null;
    this.group.visible=enabled&&[States.AIMING,States.READY,States.BACKSWING].includes(game.state)&&!game.strikeAnimation&&!game.physics.cue.pocketed;
    if(!this.group.visible)return;
    const origin=game.physics.cue.body.position;
    const hit=predictAim(origin,game.angle,game.physics.balls);
    if (targets && hit.kind==='ball') this.firstContact={number:hit.number,allowed:targets.includes(hit.number)};
    const color=this.firstContact ? (this.firstContact.allowed ? 0x9bfdab : 0xff876f) : null;
    this.line.material.color.setHex(color??this.lineColor??0xe8f4e4);
    this.ghost.material.color.setHex(color??this.ghostColor??0xe3eee4);
    const dir=angleVector(game.angle);
    const p=this.line.geometry.attributes.position;
    p.setXYZ(0,origin.x+dir.x*RADIUS,.005,origin.z+dir.z*RADIUS);
    p.setXYZ(1,hit.point.x,.005,hit.point.z);p.needsUpdate=true;this.line.computeLineDistances();
    this.ghost.position.set(hit.point.x,.007,hit.point.z);
    this.ghost.visible=hit.distance>=RADIUS;
    this.direction.visible=hit.kind==='ball';
    if(this.direction.visible) {
      const dx=hit.target.x-hit.point.x,dz=hit.target.z-hit.point.z,d=Math.hypot(dx,dz)||1;
      const q=this.direction.geometry.attributes.position;
      q.setXYZ(0,hit.target.x+dx/d*RADIUS,.009,hit.target.z+dz/d*RADIUS);
      q.setXYZ(1,hit.target.x+dx/d*.25,.009,hit.target.z+dz/d*.25);q.needsUpdate=true;
    }
  }
}
