import * as THREE from 'three';
import { RADIUS, angleVector } from '../physics/config.js';
import { States } from '../game/controller.js';

export class CueModel {
  constructor(scene) {
    this.group=new THREE.Group();this.group.name='Cue';scene.add(this.group);
    const maple=new THREE.MeshStandardMaterial({color:0xcfa973,roughness:.32});
    const grip=new THREE.MeshStandardMaterial({color:0x292b29,roughness:.6});
    const butt=new THREE.MeshStandardMaterial({color:0x64452d,roughness:.3});
    const ivory=new THREE.MeshStandardMaterial({color:0xeee9d9,roughness:.38});
    const chalk=new THREE.MeshStandardMaterial({color:0x6da7d5,roughness:.76});
    const metal=new THREE.MeshStandardMaterial({color:0xd5c293,metalness:.65,roughness:.3});
    const segment=(start,end,backRadius,frontRadius,material)=>{
      const mesh=new THREE.Mesh(new THREE.CylinderGeometry(frontRadius,backRadius,end-start,24),material);
      mesh.rotation.z=-Math.PI/2;mesh.position.x=(start+end)/2;mesh.castShadow=true;this.group.add(mesh);
    };
    this.setTheme=cyber=>{
      maple.color.setHex(cyber?0x9abad3:0xcfa973);
      grip.color.setHex(cyber?0x192333:0x292b29);
      butt.color.setHex(cyber?0x3d4268:0x64452d);
      metal.color.setHex(cyber?0x27e6ef:0xd5c293);metal.emissive.setHex(cyber?0x12596e:0);
      chalk.color.setHex(cyber?0x68f3ff:0x6da7d5);
    };
    segment(-1.46,-1.42,.014,.014,ivory);
    segment(-1.42,-1.13,.014,.013,butt);
    segment(-1.13,-.79,.013,.0117,grip);
    segment(-.79,-.77,.012,.012,metal);
    segment(-.77,-.018,.0117,.0064,maple);
    segment(-.018,-.006,.0064,.0064,ivory);
    segment(-.006,0,.0064,.0061,chalk);
  }
  sync(game) {
    const hide=[States.BALLS_MOVING,States.FINISHED,States.FAULT].includes(game.state)||game.physics.cue.pocketed;
    this.group.visible=!hide;
    if(hide)return;
    const p=game.physics.cue.body.position,dir=angleVector(game.angle);
    const distance=RADIUS + .004 + game.cuePullbackMm/1000;
    this.group.position.set(p.x-dir.x*distance,RADIUS,p.z-dir.z*distance);
    // A modest visual cue elevation keeps the shaft above the usual rail crossing.
    // The shot impulse itself remains horizontal (no jump or masse simulation).
    this.group.rotation.order='YXZ';
    this.group.rotation.set(0,-game.angle*Math.PI/180,-5*Math.PI/180);
  }
}
