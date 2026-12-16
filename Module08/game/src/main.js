import './ui/styles.css';
import { GameController } from './game/controller.js';
import { GameProtocol } from './communication/protocol.js';
import { GameSocket,DebugSimulator } from './communication/socket.js';
import { PoolScene } from './scene/pool-scene.js';
import { ManualControls } from './controls/manual.js';
import { GameUI } from './ui/interface.js';
import { ControllerPanel } from './ui/controller-panel.js';
import { PoolSound } from './audio/sound.js';

const sound=new PoolSound();
let ui=null,scene=null;
const game=new GameController(event=>{sound.play(event);ui?.event(event);if(scene)scene.event(event,game);});
const protocol=new GameProtocol(game);
const socket=new GameSocket(protocol,on=>ui?.setBridgeStatus(on));
const simulator=new DebugSimulator(socket,on=>ui?.setSimulationStatus(on));
try {scene=new PoolScene(document.getElementById('viewport'));}
catch(error) {
  socket.stop();
  document.getElementById('viewport').innerHTML='<div style="padding:40px;color:#e1eddf"><h2>WebGL 2 is unavailable</h2><p>Open Motion Pool in a browser with hardware acceleration enabled.</p></div>';
  console.error('Unable to initialize Motion Pool',error);
  throw error;
}
ui=new GameUI(game,scene,sound,protocol,simulator);
const controllerPanels=['usb','wifi'].map(transport=>new ControllerPanel(game,transport));
const controls=new ManualControls(game,scene,sound,()=>ui.mouseAimEnabled,()=>ui.reset(),delta=>protocol.fineAim(delta));

// Public controller contract. Only the controller may mutate gameplay.
window.motionPool=Object.freeze({
  setAimAngle:angle=>game.setAimAngle(angle),
  setShotPower:power=>game.setShotPower(power),
  setPullback:distance=>game.setPullback(distance),
  lockAim:()=>game.lockAim(),unlockAim:()=>game.unlockAim(),
  strike:power=>game.strike(power),resetGame:()=>ui.reset(),
  getGameState:()=>game.getGameState(),
  setConnectionStatus:connected=>game.setConnectionStatus(connected),
  setControlMode:mode=>game.setControlMode(mode),
  getDiagnostics:()=>({ theme:scene.theme, calibration:protocol.strokeCalibration.phase, button:protocol.buttonFeedback, camera:scene.rig.mode,guideVisible:scene.guide.group.visible,cueVisible:scene.cue.group.visible,
    balls:game.physics.balls.map(b=>({number:b.number,pocketed:b.pocketed,x:b.body.position.x,y:b.body.position.y,z:b.body.position.z})),
    webSocketOnline:ui.bridgeOnline,simulationOnline:ui.simOnline, lastProtocolResult:protocol.lastResult, telemetry:structuredClone(protocol.telemetry), motionAim:protocol.motionAim.status, hardwareTrim:protocol.hardwareTrim, stroke:protocol.strokeStatus, lastStroke:protocol.lastStroke })
});
let previous=performance.now(),lastUI=0,lastSend=0,lastState='';
function animate(now) {
  const dt=Math.min((now-previous)/1000,.1);previous=now;
  controls.update(dt);game.update(dt);
  scene.render(game,dt,ui.aimGuideEnabled);
  if(now-lastUI>70){ui.refresh();for(const panel of controllerPanels)panel.refresh();lastUI=now;}
  if(now-lastSend>100){
    const state=JSON.stringify({type:'game_state',...game.getGameState()});
    if(state!==lastState){socket.send(JSON.parse(state));lastState=state;}
    lastSend=now;
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
