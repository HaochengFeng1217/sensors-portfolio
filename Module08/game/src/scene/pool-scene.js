import * as THREE from 'three';
import { buildTable } from '../models/table.js';
import { BallModels } from '../models/balls.js';
import { CueModel } from '../models/cue.js';
import { AimGuide } from './aim-guide.js';
import { POCKETS } from '../physics/config.js';
import { TableEffects } from './effects.js';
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
  // Original neon arcade skyline, assembled from static low-poly primitives.
  const cyber=new THREE.Group();cyber.name='Night Grid arcade environment';scene.add(cyber);
  const cyan=new THREE.MeshBasicMaterial({color:0x23b9d8}),magenta=new THREE.MeshBasicMaterial({color:0xbb3f9c});
  const grid=new THREE.GridHelper(16,32,0x16869d,0x193e53);grid.position.y=-.85;grid.material.transparent=true;grid.material.opacity=.46;cyber.add(grid);
  const facade=new THREE.MeshBasicMaterial({color:0x0d172a});
  for(let i=0;i<16;i++){
    const x=-5.6+i*.74,h=.45+((i*29)%17)*.105;
    const tower=new THREE.Mesh(new THREE.BoxGeometry(.55,h,.12),facade);tower.position.set(x,-.82+h/2,-4.45);cyber.add(tower);
    for(let j=.2;j<h-.08;j+=.23){
      const led=new THREE.Mesh(new THREE.BoxGeometry(.26,.028,.02),i%3===0?magenta:cyan);
      led.position.set(x,-.82+j,-4.37);cyber.add(led);
    }
  }
  for(const x of [-4.1,-2.7,2.7,4.1]){
    const panel=new THREE.Mesh(new THREE.BoxGeometry(.028,2.15,.035),x<0?magenta:cyan);panel.position.set(x,.48,-4.34);cyber.add(panel);
  }
  const signCanvas=document.createElement('canvas');signCanvas.width=768;signCanvas.height=240;
  const signCtx=signCanvas.getContext('2d');signCtx.fillStyle='#0b1325';signCtx.fillRect(0,0,768,240);
  signCtx.strokeStyle='#307d9a';signCtx.lineWidth=5;signCtx.strokeRect(9,9,750,222);
  signCtx.font='bold 78px Arial';signCtx.fillStyle='#91f9ff';signCtx.textAlign='center';signCtx.fillText('NIGHT GRID',384,110);
  signCtx.font='bold 30px Arial';signCtx.fillStyle='#e78bda';signCtx.fillText('MOTION POOL  /  SECTOR 08',384,170);
  const signMap=new THREE.CanvasTexture(signCanvas);signMap.colorSpace=THREE.SRGBColorSpace;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.1,.656),new THREE.MeshBasicMaterial({map:signMap}));sign.position.set(0,1.93,-4.31);cyber.add(sign);
  cyber.visible=false;
  return {cyber,setTheme(on){
    cyber.visible=on;
    floor.material.map=on?null:floorMap;floor.material.color.setHex(on?0x142335:0xffffff);floor.material.needsUpdate=true;
    carpet.material.color.setHex(on?0x0d192b:0x172323);
    outline.material.color.setHex(on?0xb73c9d:0x655138);
    wall.color.setHex(on?0x0b1324:0x182323);
    accent.color.setHex(on?0x62c8e4:0x988264);
  }};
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
    this.hemi=new THREE.HemisphereLight(0xe6f4ff,0x40504c,1.7);this.scene.add(this.hemi);
    const key=new THREE.DirectionalLight(0xffe7c5,2.7);key.position.set(-1.4,3.8,1.7);key.castShadow=true;
    key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.1,far:9});
    key.shadow.normalBias=.009;key.shadow.bias=-.00025;key.shadow.radius=4;this.scene.add(key);
    const fill=new THREE.DirectionalLight(0xbbd9e8,.95);fill.position.set(1.8,2,-2);this.scene.add(fill);
    this.key=key;this.fill=fill;this.room=buildRoom(this.scene);this.table=buildTable();this.scene.add(this.table);
    this.balls=new BallModels(this.scene);this.cue=new CueModel(this.scene);this.guide=new AimGuide(this.scene);
    this.effects=new TableEffects(this.scene);this.theme="classic";this.effectsEnabled=true;
    this.raycaster=new THREE.Raycaster();this.plane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
    this.pointer=new THREE.Vector2();this.intersection=new THREE.Vector3();
    this.resize=()=>{
      const w=Math.max(1,container.clientWidth),h=Math.max(1,container.clientHeight);
      this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
    };
    this.observer=new ResizeObserver(this.resize);this.observer.observe(container);this.resize();
  }
  setTheme(theme,effects=this.effectsEnabled) {
    this.theme=theme==='cyberpunk'?'cyberpunk':'classic';this.effectsEnabled=Boolean(effects);
    const cyber=this.theme==='cyberpunk';
    this.scene.background.setHex(cyber?0x080f1d:0x11191a);this.scene.fog.color.copy(this.scene.background);
    this.hemi.color.setHex(cyber?0xccecff:0xe6f4ff);this.hemi.groundColor.setHex(cyber?0x31324c:0x40504c);
    this.key.color.setHex(cyber?0xe9f4ff:0xffe7c5);this.fill.color.setHex(cyber?0xc6a9e9:0xbbd9e8);
    this.room.setTheme(cyber);this.table.userData.setTheme(cyber,effects);this.cue.setTheme(cyber);this.guide.setTheme(cyber);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,effects?1.7:1));
    this.renderer.shadowMap.enabled=Boolean(effects);this.effects.setEnabled(cyber&&effects);
    this.resize();
  }
  event(event,game) {
    if(event.type==='pocket'&&POCKETS[event.pocket]){const p=POCKETS[event.pocket];this.effects.burst(p.x,p.z,22);}
    if(event.type==='strike'){const p=game.physics.cue.body.position;this.effects.burst(p.x,p.z,10);}
    if(event.type==='finished')this.effects.burst(0,0,48);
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
    this.balls.sync(game.physics.balls);this.cue.sync(game);this.guide.sync(game,guide,game.firstContactTargets);this.rig.update(game,dt);
    this.effects.update(dt);this.renderer.render(this.scene,this.camera);
  }
}
