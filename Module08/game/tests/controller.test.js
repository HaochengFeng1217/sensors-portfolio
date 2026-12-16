import test from 'node:test';import assert from 'node:assert/strict';
import {GameController,States,Modes} from '../src/game/controller.js';import {GameProtocol} from '../src/communication/protocol.js';
function animate(g,t){for(let i=0;i<t*60;i++)g.update(1/60);}

test('360-degree angle, lock, pullback and single strike animation',()=>{
 const g=new GameController();g.setAimAngle(-5);assert.equal(g.angle,355);g.setAimAngle(365);assert.equal(g.angle,5);
 g.lockAim();assert.equal(g.state,States.READY);assert.equal(g.setAimAngle(12),false);g.setPullback(100);assert.equal(g.state,States.BACKSWING);
 assert.ok(g.strike(80));assert.equal(g.strike(80),false);animate(g,.15);assert.equal(g.state,States.STRIKING);
 animate(g,.3);assert.equal(g.state,States.BALLS_MOVING);assert.equal(g.shots,1);assert.equal(g.strike(80),false);
 animate(g,20);assert.equal(g.state,States.AIMING);g.resetGame();assert.equal(g.shots,0);assert.equal(g.physics.remaining,15);
});
test('unconnected remote blocked; simulated messages validate, lock and deduplicate',()=>{
 const g=new GameController(),p=new GameProtocol(g);g.setControlMode(Modes.SIMULATION);assert.equal(g.state,States.FAULT);
 assert.equal(p.receive({type:'strike',shot_id:1,angle_deg:0,power:65},'simulation').ok,false);
 assert.ok(p.receive({type:'connection',connected:true},'simulation').ok);assert.equal(g.state,States.AIMING);
 assert.equal(p.receive({type:'aim',angle_deg:'abc',power:50},'simulation').ok,false);
 assert.ok(p.receive({type:'aim',angle_deg:30,pullback_mm:80,power:65},'simulation').ok);assert.equal(g.angle,30);
 assert.ok(p.receive({type:'ready'},'simulation').ok);assert.ok(p.receive({type:'aim',angle_deg:90,pullback_mm:95},'simulation').ok);assert.equal(g.angle,30);
 assert.equal(p.receive({type:'strike',shot_id:1,angle_deg:30,power:101},'simulation').ok,false);
 assert.ok(p.receive({type:'strike',shot_id:1,angle_deg:30,power:65},'simulation').ok);
 assert.equal(p.receive({type:'strike',shot_id:1,angle_deg:30,power:65},'simulation').reason,'duplicate_or_stale_shot');
 animate(g,.5);assert.equal(g.shots,1);assert.equal(p.receive({type:'strike',shot_id:2,angle_deg:30,power:65},'simulation').ok,false);
 animate(g,20);assert.equal(p.receive({type:'strike',shot_id:2,angle_deg:30,power:65},'simulation').ok,false);
});
test('disconnect cancels pending remote shot and does not interrupt moving balls',()=>{
 const g=new GameController(),p=new GameProtocol(g);g.setControlMode(Modes.HARDWARE);p.receive({type:'connection',connected:true},'hardware');
 assert.ok(p.receive({type:'strike',shot_id:10,angle_deg:0,power:65},'hardware').ok);animate(g,.1);p.receive({type:'connection',connected:false},'hardware');animate(g,1);assert.equal(g.shots,0);assert.equal(g.state,States.FAULT);
 p.receive({type:'connection',connected:true},'hardware');assert.ok(p.receive({type:'strike',shot_id:11,angle_deg:0,power:100},'hardware').ok);animate(g,.5);assert.equal(g.state,States.BALLS_MOVING);
 p.receive({type:'connection',connected:false},'hardware');assert.equal(g.state,States.BALLS_MOVING);animate(g,20);assert.equal(g.state,States.FAULT);g.setControlMode(Modes.KEYBOARD);assert.equal(g.state,States.AIMING);
});
test('telemetry is source-labeled and cleared on disconnect; unknown data rejected',()=>{
 const g=new GameController(),p=new GameProtocol(g);assert.equal(p.telemetry.hardware,null);
 p.receive({type:'connection',connected:true},'hardware');p.receive({type:'telemetry',ax:.2,hz:50,gy:'no',esp_now_connected:true},'hardware');assert.deepEqual(p.telemetry.hardware,{ax:.2,hz:50,esp_now_connected:true});
 p.receive({type:'connection',connected:false},'hardware');assert.equal(p.telemetry.hardware,null);assert.equal(p.receive(null,'hardware').ok,false);
});
test('last ball transitions to FINISHED, reset restarts',()=>{
 const g=new GameController();for(const b of g.physics.balls.slice(1)){b.pocketed=true;g.physics.world.removeBody(b.body);}
 assert.ok(g.strike(1));animate(g,5);assert.equal(g.state,States.FINISHED);assert.equal(g.strike(70),false);g.resetGame();assert.equal(g.state,States.AIMING);
});

test('USB and direct Wi-Fi modes take input only from their selected transport', () => {
  const game=new GameController(), protocol=new GameProtocol(game);
  game.setControlMode(Modes.HARDWARE);
  protocol.receive({type:'connection',connected:true},'hardware');
  const telemetry={type:'telemetry',ax:0,ay:0,az:1,gx:0,gy:0,gz:0};
  assert.ok(protocol.receive({...telemetry,transport:'usb'},'hardware').ok);
  assert.equal(game.remoteConnected,true);
  game.setControlMode(Modes.DIRECT_WIFI);
  assert.equal(game.state,States.FAULT);
  assert.equal(protocol.receive({...telemetry,transport:'usb'},'hardware').reason,'wrong_transport');
  assert.equal(protocol.startMotionCalibration(),false);
  protocol.receive({type:'connection',connected:false},'hardware');
  protocol.receive({type:'connection',connected:true},'hardware');
  assert.ok(protocol.receive({...telemetry,transport:'wifi'},'hardware').ok);
  assert.equal(game.state,States.AIMING);
  assert.ok(protocol.startMotionCalibration());
  game.setControlMode(Modes.HARDWARE);
  assert.equal(game.state,States.FAULT);
  assert.equal(protocol.receive({...telemetry,transport:'wifi'},'hardware').reason,'wrong_transport');
});
