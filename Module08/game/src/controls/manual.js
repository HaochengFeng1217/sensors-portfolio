import { Modes } from '../game/controller.js';

// Keyboard is deliberately tuned for fine aiming; mouse and remote input are unchanged.
export const AIM_TAP_DEG = 0.25;
export const AIM_HOLD_DEG_PER_SECOND = 8;
export const AIM_HOLD_DELAY_SECONDS = 0.18;

export function heldAimDelta(previous, dt) {
  return AIM_HOLD_DEG_PER_SECOND * (Math.max(0, previous + dt - AIM_HOLD_DELAY_SECONDS)
    - Math.max(0, previous - AIM_HOLD_DELAY_SECONDS));
}

export class ManualControls {
  constructor(game, scene, sound, mouseAim, onReset, fineAim = delta => game.setAimAngle(game.angle + delta)) {
    this.game=game;this.scene=scene;this.sound=sound;this.mouseAim=mouseAim;this.onReset=onReset;this.fineAim=fineAim;
    this.pressed=new Set();this.dragging=false;this.aimHeldSeconds=0;
    const editable=target=>target instanceof HTMLElement && (['INPUT','SELECT','TEXTAREA'].includes(target.tagName)||target.isContentEditable);
    window.addEventListener('keydown',event=>{
      if(editable(event.target)||event.metaKey||event.ctrlKey||event.altKey)return;
      const code=event.code;
      if(code==='Space'&&event.target instanceof HTMLButtonElement)return;
      if(!['KeyA','KeyD','KeyW','KeyS','Space','KeyC','KeyR'].includes(code))return;
      event.preventDefault();
      if(code==='KeyC'&&!event.repeat){scene.rig.cycle();return;}
      if(code==='KeyR'&&!event.repeat){onReset();return;}
      if(game.mode!==Modes.KEYBOARD&&!([Modes.HARDWARE,Modes.DIRECT_WIFI,Modes.SENSOR_LAB].includes(game.mode)&&['KeyA','KeyD'].includes(code)))return;
      this.sound.activate();
      if(code==='Space'&&!event.repeat){game.strike();return;}
      if((code==='KeyA'||code==='KeyD')&&!event.repeat&&!this.pressed.has(code)){
        // A quick tap always moves exactly one quarter of a degree.
        this.fineAim((code==='KeyD'?1:-1)*AIM_TAP_DEG);
        this.aimHeldSeconds=0;
      }
      this.pressed.add(code);
    });
    window.addEventListener('keyup',e=>{
      this.pressed.delete(e.code);
      if(e.code==='KeyA'||e.code==='KeyD')this.aimHeldSeconds=0;
    });
    window.addEventListener('blur',()=>{this.pressed.clear();this.dragging=false;this.aimHeldSeconds=0;});
    const canvas=scene.renderer.domElement;
    canvas.addEventListener('pointerdown',event=>{
      sound.activate();canvas.focus({preventScroll:true});
      if(scene.rig.mode==='orbit')return;
      if(event.button===2||!mouseAim()) {scene.rig.setMode('orbit');return;}
      if(event.button!==0||game.mode!==Modes.KEYBOARD)return;
      this.dragging=true;canvas.setPointerCapture(event.pointerId);scene.aimFromPointer(event,game);
    });
    canvas.addEventListener('pointermove',event=>{
      if(this.dragging&&game.mode===Modes.KEYBOARD&&scene.rig.mode!=='orbit')scene.aimFromPointer(event,game);
    });
    canvas.addEventListener('pointerup',()=>this.dragging=false);
    canvas.addEventListener('pointercancel',()=>this.dragging=false);
    canvas.addEventListener('contextmenu',event=>event.preventDefault());
  }
  update(dt) {
    if(![Modes.KEYBOARD,Modes.HARDWARE,Modes.DIRECT_WIFI,Modes.SENSOR_LAB].includes(this.game.mode)||!this.game.canAim){this.aimHeldSeconds=0;return;}
    const key=this.pressed;
    const turn=Number(key.has('KeyD'))-Number(key.has('KeyA'));
    const power=Number(key.has('KeyW'))-Number(key.has('KeyS'));
    if(turn){
      const delta=heldAimDelta(this.aimHeldSeconds,dt);
      this.aimHeldSeconds+=dt;
      if(delta)this.fineAim(turn*delta);
    }else this.aimHeldSeconds=0;
    if(power&&this.game.mode===Modes.KEYBOARD)this.game.setShotPower(Math.max(0,Math.min(100,this.game.power+power*35*dt)));
  }
}
