import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { angleVector, HALF_L, HALF_W } from '../physics/config.js';

export const CameraModes = ['overhead', 'cue', 'orbit'];
export class CameraRig {
  constructor(camera, canvas) {
    this.camera=camera;this.canvas=canvas;this.mode='overhead';
    this.target=new THREE.Vector3();this.goalPos=new THREE.Vector3();this.goalTarget=new THREE.Vector3();
    this.goalUp=new THREE.Vector3(0,1,0);this.transition=0;
    camera.position.set(-.12,3.45,1.25); camera.lookAt(0,0,0);
    this.controls=new OrbitControls(camera,canvas);
    this.controls.enableDamping=true;this.controls.dampingFactor=.12;
    this.controls.minDistance=1.35;this.controls.maxDistance=7;
    this.controls.minPolarAngle=.18;this.controls.maxPolarAngle=1.23;
    this.controls.enablePan=true; this.controls.panSpeed=.5;
    this.controls.enabled=false;
    this.zoom=1;
    canvas.addEventListener('wheel',event=>{
      if(this.mode==='orbit') return;
      event.preventDefault();this.zoom=THREE.MathUtils.clamp(this.zoom*Math.exp(event.deltaY*.0008),.75,1.65);
    },{passive:false});
  }
  setMode(mode) {
    if(!CameraModes.includes(mode)||mode===this.mode)return false;
    this.mode=mode;this.zoom=1;this.transition=.65;this.controls.enabled=false;
    return true;
  }
  cycle() {this.setMode(CameraModes[(CameraModes.indexOf(this.mode)+1)%CameraModes.length]);}
  update(game,dt) {
    const {camera}=this;
    if(this.mode==='orbit'&&this.transition<=0) {
      this.controls.enabled=true;
      this.controls.update();
      this.controls.target.x=THREE.MathUtils.clamp(this.controls.target.x,-HALF_L,HALF_L);
      this.controls.target.z=THREE.MathUtils.clamp(this.controls.target.z,-HALF_W,HALF_W);
      this.controls.target.y=THREE.MathUtils.clamp(this.controls.target.y,-.2,.35);
      camera.position.y=Math.max(camera.position.y,.25);
      return;
    }
    if(this.mode==='overhead') {
      // Almost exactly vertical; the chosen up vector preserves +X right, +Z down.
      const fit=Math.max(1,1.4/camera.aspect);
      this.goalPos.set(0,3.18*this.zoom*fit,.035);
      this.goalTarget.set(0,0,0);this.goalUp.set(0,0,-1);
    } else if(this.mode==='cue') {
      const cue=game.physics.cue.body.position,dir=angleVector(game.angle),distance=1.52*this.zoom;
      this.goalPos.set(cue.x-dir.x*distance,.53,cue.z-dir.z*distance);
      this.goalTarget.set(cue.x+dir.x*.62,.04,cue.z+dir.z*.62);this.goalUp.set(0,1,0);
    } else {
      this.goalPos.set(-2.55,2.5,2.5);this.goalTarget.set(0,0,0);this.goalUp.set(0,1,0);
    }
    const factor=1-Math.exp(-dt*(this.transition>0?8:11));
    camera.position.lerp(this.goalPos,factor);
    this.target.lerp(this.goalTarget,factor);
    camera.up.lerp(this.goalUp,factor).normalize();
    camera.lookAt(this.target);
    if(this.transition>0) {
      this.transition=Math.max(0,this.transition-dt);
      if(this.mode==='orbit'&&this.transition===0) {camera.up.set(0,1,0);this.controls.target.copy(this.target);this.controls.update();}
    }
  }
}
