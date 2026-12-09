import * as THREE from 'three';
import { RADIUS } from '../physics/config.js';

const COLORS = ['#f5eddc','#edb735','#2166c9','#d73936','#764ba2','#e88a27','#13835c','#a32739','#161922'];
const ballGeometry = new THREE.SphereGeometry(RADIUS, 40, 26);
function ballTexture(number) {
  const w=1024,h=512,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  const striped=number>=9, color=COLORS[striped?number-8:number];
  ctx.fillStyle=striped?COLORS[0]:color;ctx.fillRect(0,0,w,h);
  if(striped) {ctx.fillStyle=color;ctx.fillRect(0,h*.31,w,h*.38);}
  if(number) {
    for(const x of [w*.25,w*.75]) {
      ctx.fillStyle='#f7f0dd';ctx.beginPath();ctx.ellipse(x,h*.5,h*.113,h*.113,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#171a1c';ctx.font=`bold ${number>=10?76:89}px Arial`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(number,x,h*.5+3);
    }
  }
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=8;return texture;
}

export class BallModels {
  constructor(scene) {
    this.meshes=new Map();this.previous=new Map();this.bodyRefs=new Map();
    for(let number=0;number<=15;number++) {
      const mesh=new THREE.Mesh(ballGeometry,new THREE.MeshStandardMaterial({map:ballTexture(number),roughness:.22,metalness:.02}));
      mesh.castShadow=true;mesh.receiveShadow=true;mesh.name=`Ball ${number}`;
      mesh.quaternion.setFromAxisAngle(new THREE.Vector3(1,0,0),-Math.PI/2);
      this.meshes.set(number,mesh);scene.add(mesh);
    }
    this.axis=new THREE.Vector3();this.rotation=new THREE.Quaternion();
  }
  reset() {this.previous.clear();this.bodyRefs.clear();}
  sync(balls) {
    for(const ball of balls) {
      const mesh=this.meshes.get(ball.number);const b=ball.body;
      mesh.visible=!ball.pocketed;
      if(ball.pocketed) {this.previous.delete(ball.number);continue;}
      const p=b.position;
      if(this.bodyRefs.get(ball.number)!==b) {
        this.previous.delete(ball.number);this.bodyRefs.set(ball.number,b);
        mesh.quaternion.setFromAxisAngle(new THREE.Vector3(1,0,0),-Math.PI/2);
      }
      const old=this.previous.get(ball.number);
      if(old) {
        const dx=p.x-old.x,dz=p.z-old.z,d=Math.hypot(dx,dz);
        if(d>1e-7 && d<.35) {
          this.axis.set(dz/d,0,-dx/d);this.rotation.setFromAxisAngle(this.axis,d/RADIUS);mesh.quaternion.premultiply(this.rotation).normalize();
        }
      }
      mesh.position.set(p.x,p.y,p.z);this.previous.set(ball.number,{x:p.x,z:p.z});
    }
  }
}
