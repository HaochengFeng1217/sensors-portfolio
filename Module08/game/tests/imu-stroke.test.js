import test from 'node:test';
import assert from 'node:assert/strict';
import {ImuStrokeDetector,strokePower} from '../src/controls/imu-stroke.js';
import {GameProtocol} from '../src/communication/protocol.js';
import {GameController,Modes,States} from '../src/game/controller.js';
const steps=(d,values,ms=0,lateral=.02)=>{let fired=[];for(const a of values){ms+=20;const e=d.update({timestamp_ms:ms,axial_g:a,lateral_g:lateral,gyro_dps:3});if(e)fired.push(e);}return {ms,fired};};
const repeat=(x,n)=>Array(n).fill(x);
const stroke=[...repeat(0,20),...repeat(-.08,8),...repeat(0,6),.1,.24,.4,.5,.4,.3,.2,.1,-.2,-.35,-.4,-.3,-.1,...repeat(0,20)];
test('signed forward and braking pulse fires once, not a peak, lateral motion, or rear-only motion',()=>{
  let d=new ImuStrokeDetector();assert.equal(steps(d,stroke).fired.length,1);
  assert.equal(steps(d,stroke,2000).fired.length,0);
  for(const v of [[...repeat(0,20),5,...repeat(0,20)],[...repeat(0,20),...repeat(-.6,12),...repeat(0,50)],[...repeat(0,20),...repeat(.3,15),...repeat(0,60)]])assert.equal(steps(new ImuStrokeDetector(),v).fired.length,0);
  assert.equal(steps(new ImuStrokeDetector(),stroke,0,1.5).fired.length,0);
  assert.ok(strokePower(.351,.0512)<strokePower(1.741,.1643));assert.ok(strokePower(1.741,.1643)<strokePower(3.494,.231));
});
test('hardware stroke requires lock, uses one unique ID, and rejects motion while balls move',()=>{
  let g=new GameController();let p=new GameProtocol(g);let ms=0;g.setControlMode(Modes.HARDWARE);p.receive({type:'connection',connected:true},'hardware');p.startMotionCalibration();
  const send=a=>p.receive({type:'telemetry',sensor_timestamp_ms:ms+=20,ax:-a,ay:0,az:1,gx:0,gy:0,gz:0},'hardware');
  for(let i=0;i<90;i++)send(0);
  assert.equal(p.motionAim.state,'tracking');for(const a of stroke)send(a);assert.equal(g.shots,0);assert.equal(g.state,States.AIMING);
  g.lockAim();for(const a of stroke)send(a);assert.ok(g.strikeAnimation);assert.equal(p.latestIds.hardware,0);
  for(let i=0;i<30;i++)g.update(1/60);assert.equal(g.shots,1);assert.equal(g.state,States.BALLS_MOVING);
  for(const a of stroke)send(a);assert.equal(g.shots,1);assert.equal(p.latestIds.hardware,0);
});
test('button counts toggle once, ignore baseline and duplicate events',()=>{
 const g=new GameController(),p=new GameProtocol(g);let ms=0;
 g.setControlMode(Modes.HARDWARE);p.receive({type:'connection',connected:true},'hardware');p.startMotionCalibration();
 const sample=n=>p.receive({type:'telemetry',sensor_timestamp_ms:ms+=20,ax:0,ay:0,az:1,gx:0,gy:0,gz:0,button_presses:n},'hardware');
 for(let i=0;i<90;i++)sample(8);
 assert.equal(g.locked,false);sample(9);assert.equal(g.locked,true);sample(9);assert.equal(g.locked,true);sample(10);assert.equal(g.locked,false);
});
