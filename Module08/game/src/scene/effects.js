import * as THREE from 'three';
// Bounded, preallocated particles: cosmetic only, never part of physics.
const COUNT=96;
export class TableEffects {
  constructor(scene){
    this.enabled=false;this.positions=new Float32Array(COUNT*3);this.colors=new Float32Array(COUNT*3);
    this.particles=Array.from({length:COUNT},()=>({life:0,vx:0,vy:0,vz:0,duration:1}));
    this.geometry=new THREE.BufferGeometry();
    this.geometry.setAttribute('position',new THREE.BufferAttribute(this.positions,3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('color',new THREE.BufferAttribute(this.colors,3).setUsage(THREE.DynamicDrawUsage));
    const mat=new THREE.PointsMaterial({vertexColors:true,size:.022,transparent:true,opacity:.86,depthWrite:false,blending:THREE.AdditiveBlending});
    this.points=new THREE.Points(this.geometry,mat);this.points.frustumCulled=false;this.points.visible=false;scene.add(this.points);
    this.cursor=0;
  }
  setEnabled(value){this.enabled=Boolean(value);if(!this.enabled){for(const p of this.particles)p.life=0;this.points.visible=false;}}
  burst(x,z,count=18){
    if(!this.enabled)return;
    for(let i=0;i<count;i++){
      const j=this.cursor++%COUNT,p=this.particles[j],angle=Math.random()*Math.PI*2,speed=.09+Math.random()*.32;
      p.life=p.duration=.32+Math.random()*.46;p.vx=Math.cos(angle)*speed;p.vz=Math.sin(angle)*speed;p.vy=.2+Math.random()*.26;
      this.positions.set([x,.045,z],j*3);this.colors.set(j%2?[.95,.25,.75]:[.12,.84,1],j*3);
    }
    this.points.visible=true;
  }
  update(dt){
    if(!this.enabled)return;
    let alive=false;
    for(let i=0;i<COUNT;i++){
      const p=this.particles[i],k=i*3;p.life-=dt;
      if(p.life<=0){this.positions[k+1]=-10;continue;}
      alive=true;this.positions[k]+=p.vx*dt;this.positions[k+1]+=p.vy*dt;this.positions[k+2]+=p.vz*dt;p.vy-=.7*dt;
      const f=p.life/p.duration;this.colors.set(i%2?[.95*f,.25*f,.75*f]:[.12*f,.84*f,f],k);
    }
    this.points.visible=alive;this.geometry.attributes.position.needsUpdate=true;this.geometry.attributes.color.needsUpdate=true;
  }
}
