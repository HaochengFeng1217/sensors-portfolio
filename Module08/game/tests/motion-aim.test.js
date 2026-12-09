import test from 'node:test';
import assert from 'node:assert/strict';
import { RelativeImuAim } from '../src/controls/motion-aim.js';
import { GameProtocol } from '../src/communication/protocol.js';
import { GameController, Modes } from '../src/game/controller.js';
const bias=[-.185,.308,-.362]; // Representative measured bias; all test motions below are synthetic.
let time;
function sample(g=[0,0,0], a=[0,0,1]) {
  time+=20; return {sensor_timestamp_ms:time,ax:a[0],ay:a[1],az:a[2],gx:g[0]+bias[0],gy:g[1]+bias[1],gz:g[2]+bias[2]};
}
function calibrate(aim){time=0;aim.start(0);for(let i=0;i<85;i++)aim.update(sample());assert.equal(aim.state,'tracking');}
test('relative aim rejects moving calibration, removes bias, and maps clockwise rotation',()=>{
  const a=new RelativeImuAim();time=0;a.start(0);for(let i=0;i<100;i++)a.update(sample([0,0,10]));assert.equal(a.state,'calibrating');
  calibrate(a);for(let i=0;i<500;i++)a.update(sample());assert.ok(Math.min(a.angle,360-a.angle)<.1);
  for(let i=0;i<100;i++)a.update(sample([0,0,-45]));for(let i=0;i<25;i++)a.update(sample());assert.ok(Math.abs(a.angle-90)<.6);
  for(let i=0;i<100;i++)a.update(sample([0,0,45]));for(let i=0;i<25;i++)a.update(sample());assert.ok(Math.min(a.angle,360-a.angle)<.6);
});
test('pitch is not interpreted as horizontal aiming and invalid timestamp requires calibration',()=>{
  const a=new RelativeImuAim();calibrate(a);let pitch=0;
  for(let i=0;i<50;i++){pitch+=.6*Math.PI/180;a.update(sample([0,30,0],[-Math.sin(pitch),0,Math.cos(pitch)]));}
  for(let i=0;i<30;i++)a.update(sample([0,0,0],[-Math.sin(pitch),0,Math.cos(pitch)]));
  assert.ok(Math.min(a.angle,360-a.angle)<.1);time+=300;a.update(sample());assert.equal(a.state,'uncalibrated');
});
test('hardware A/D trim persists across telemetry frames; lock and disconnect are respected',()=>{
  time=0;const game=new GameController(), p=new GameProtocol(game);game.setControlMode(Modes.HARDWARE);
  p.receive({type:'connection',connected:true},'hardware');assert.ok(p.startMotionCalibration());
  const send=(g=[0,0,0])=>p.receive({type:'telemetry',...sample(g)},'hardware');
  for(let i=0;i<85;i++)send();p.fineAim(.25);for(let i=0;i<30;i++)send();assert.ok(Math.abs(game.angle-.25)<.001);
  for(let i=0;i<100;i++)send([0,0,-45]);for(let i=0;i<25;i++)send();assert.ok(Math.abs(game.angle-90.25)<.6);
  game.lockAim();const locked=game.angle;assert.equal(p.fineAim(.25),false);for(let i=0;i<100;i++)send([0,0,45]);assert.equal(game.angle,locked);
  p.receive({type:'connection',connected:false},'hardware');assert.equal(p.motionAim.state,'uncalibrated');assert.equal(p.hardwareTrim,0);
});
