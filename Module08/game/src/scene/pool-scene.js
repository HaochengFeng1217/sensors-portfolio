import * as THREE from 'three';
import { buildTable } from '../models/table.js';
import { BallModels } from '../models/balls.js';
import { CueModel } from '../models/cue.js';
import { AimGuide } from './aim-guide.js';
import { CameraRig } from './camera-rig.js';

function buildRoom(scene) {
  const floorCanvas=document.createElement('canvas');floorCanvas.width=floorCanvas.height=512;
  const ctx=floorCanvas.getContext('2d');
  ctx.fillStyle='#202a2a';ctx.fillRect(0,0,512,512);
  for(let x=0;x<512;x+=64) for(let y=0;y<512;y+=128) {
    const c=29+((x*7+y*3)%15);ctx.fillStyle=`rgb(${c},${c+7},${c+6})`;
    ctx.fillRect(x+1,y+1,62,126);
  }
  const floorMap=new THREE.CanvasTexture(floorCanvas);floorMap.colorSpace=THREE.SRGBColorSpace;
  floorMap.wrapS=floorMap.wrapT=THREE.RepeatWrapping;floorMap.repeat.set(9,9);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(17,17),new THREE.MeshStandardMaterial({map:floorMap,roughness:.9}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-.86;floor.receiveShadow=true;scene.add(floor);
  const carpet=new THREE.Mesh(new THREE.PlaneGeometry(4.7,3.1),new THREE.MeshStandardMaterial({color:0x172323,roughness:1}));
  carpet.rotation.x=-Math.PI/2;carpet.position.y=-.857;carpet.receiveShadow=true;scene.add(carpet);
  const outline=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-2.25,-.854,-1.45),new THREE.Vector3(2.25,-.854,-1.45),new THREE.Vector3(2.25,-.854,1.45),new THREE.Vector3(-2.25,-.854,1.45)]),
    new THREE.LineBasicMaterial({color:0x655138,transparent:true,opacity:.7}));scene.add(outline);
  const wall=new THREE.MeshStandardMaterial({color:0x182323,roughness:.94,side:THREE.DoubleSide});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(12,3.5),wall);back.position.set(0,.89,-4.6);scene.add(back);
  const side=new THREE.Mesh(new THREE.PlaneGeometry(12,3.5),wall);side.rotation.y=Math.PI/2;side.position.set(-5.4,.89,0);scene.add(side);
  // Discreet ceiling lighting. Keep fixtures outside the overhead playing area.
  const accent=new THREE.MeshBasicMaterial({color:0x988264});
  for(const x of [-2,0,2]) {const strip=new THREE.Mesh(new THREE.BoxGeometry(.82,.035,.035),accent);strip.position.set(x,1.65,-4.57);scene.add(strip);}
}

export class PoolScene {
  constructor(container) {
    this.container=container;
    this.scene=new THREE.Scene();this.scene.background=new THREE.Color(0x11191a);this.scene.fog=new THREE.Fog(0x11191a,6,15);
    this.renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
    this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.12;
    this.renderer.domElement.setAttribute('aria-label','Interactive 3D pool table');this.renderer.domElement.tabIndex=0;
    container.append(this.renderer.domElement);
    this.camera=new THREE.PerspectiveCamera(44,1,.035,25);
    this.rig=new CameraRig(this.camera,this.renderer.domElement);
    this.scene.add(new THREE.HemisphereLight(0xe6f4ff,0x40504c,1.7));
    const key=new THREE.DirectionalLight(0xffe7c5,2.7);key.position.set(-1.4,3.8,1.7);key.castShadow=true;
    key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.1,far:9});
    key.shadow.normalBias=.009;key.shadow.bias=-.00025;key.shadow.radius=4;this.scene.add(key);
    const fill=new THREE.DirectionalLight(0xbbd9e8,.95);fill.position.set(1.8,2,-2);this.scene.add(fill);
    buildRoom(this.scene);this.scene.add(buildTable());
    this.balls=new BallModels(this.scene);this.cue=new CueModel(this.scene);this.guide=new AimGuide(this.scene);
    this.raycaster=new THREE.Raycaster();this.plane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
    this.pointer=new THREE.Vector2();this.intersection=new THREE.Vector3();
    this.resize=()=>{
      const w=Math.max(1,container.clientWidth),h=Math.max(1,container.clientHeight);
      this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
    };
    this.observer=new ResizeObserver(this.resize);this.observer.observe(container);this.resize();
  }
  aimFromPointer(event,game) {
    const rect=this.renderer.domElement.getBoundingClientRect();
    this.pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);
    this.raycaster.setFromCamera(this.pointer,this.camera);
    if(!this.raycaster.ray.intersectPlane(this.plane,this.intersection))return false;
    const cue=game.physics.cue.body.position,dx=this.intersection.x-cue.x,dz=this.intersection.z-cue.z;
    if(Math.hypot(dx,dz)<.045)return false;
    return game.setAimAngle(Math.atan2(dz,dx)*180/Math.PI);
  }
  render(game,dt,guide) {
    this.balls.sync(game.physics.balls);this.cue.sync(game);this.guide.sync(game,guide);this.rig.update(game,dt);
    this.renderer.render(this.scene,this.camera);
  }
}
