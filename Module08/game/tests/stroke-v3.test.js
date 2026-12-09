import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ImuStrokeDetector } from '../src/controls/imu-stroke.js';
import { RelativeImuAim } from '../src/controls/motion-aim.js';
import { replayRecordedStrokes } from '../src/controls/recorded-strokes.js';
import { DEFAULT_PROFILE, validateProfile } from '../src/controls/stroke-profile.js';
import { GameController, Modes } from '../src/game/controller.js';
import { GameProtocol } from '../src/communication/protocol.js';

const measurement = name => fs.readFileSync(new URL('../docs/measurements/'+name,import.meta.url),'utf8');
const csv = measurement('stroke_calibration_trace.csv');
test('three labelled USB excerpts give distinct ordered power and one event per lock', () => {
  const runs=replayRecordedStrokes(csv);
  assert.deepEqual(runs.map(r=>r.events.length),[1,1,1]);
  assert.deepEqual(runs.map(r=>r.events[0].power),[17,54,85]);
  const low=replayRecordedStrokes(csv,DEFAULT_PROFILE,'low'), high=replayRecordedStrokes(csv,DEFAULT_PROFILE,'high');
  runs.forEach((r,i)=>{
    assert.ok(low[i].events[0].power < r.events[0].power);
    assert.ok(r.events[0].power < high[i].events[0].power);
    assert.equal(r.trace.filter(p=>p.fired).length,1);
  });
});
test('earlier measured still and rotation trace produces zero stroke events while armed', () => {
  const aim=new RelativeImuAim(), detector=new ImuStrokeDetector(); aim.start(0);
  const rows=measurement('task1_imu_trace.csv').trim().split(/\r?\n/);
  const header=rows.shift().split(',');
  let tracking=0, events=0;
  for (const row of rows) {
    const sample=Object.fromEntries(row.split(',').map((v,i)=>[header[i],Number(v)]));
    aim.update(sample);
    const input=aim.linearAcceleration(sample);
    if(input) {tracking++; if(detector.update(input))events++;}
  }
  assert.ok(tracking>400); assert.equal(events,0);
});
const repeat=(n,x)=>Array(n).fill(x);
function hardware() {
  const g=new GameController(), p=new GameProtocol(g);
  g.setControlMode(Modes.HARDWARE);
  p.receive({type:'connection',connected:true},'hardware');
  p.startMotionCalibration();
  let time=0,count=5;
  const sample=(a=0,delta=20)=>p.receive({type:'telemetry',sensor_timestamp_ms:time+=delta,
    ax:-a,ay:0,az:1,gx:0,gy:0,gz:0,button_presses:count},'hardware');
  const press=()=>{count++;sample();};
  for(let i=0;i<90;i++)sample();
  return {g,p,sample,press};
}
test('personal calibration uses nine isolated samples, consumes button presses, and never queues a game shot', () => {
  const {g,p,sample,press}=hardware();
  assert.ok(p.startStrokeCalibration());
  for(let i=0;i<70;i++)sample();
  assert.equal(p.strokeCalibration.phase,'ready');
  press();assert.equal(g.locked,false);
  const remote={type:'strike',angle_deg:0,shot_id:19,power:60};
  assert.equal(p.receive(remote,'hardware').reason,'stroke_calibration_active');
  for(const a of [.28,.30,.32,.6,.62,.65,1.3,1.36,1.31]){
    assert.ok(p.strokeCalibration.capture());
    for(const axial of [...repeat(20,0),...repeat(5,-.10),...repeat(5,0),...repeat(6,a),...repeat(5,-a*.7),...repeat(10,0)]) sample(axial);
  }
  assert.equal(p.strokeCalibration.phase,'complete');
  assert.ok(validateProfile(p.strokeCalibration.status.profile));
  assert.ok(p.applyStrokeCalibration());
  assert.equal(p.receive(remote,'hardware').reason,'duplicate_or_stale_shot');
  assert.equal(g.shots,0); assert.equal(g.strikeAnimation,null);assert.equal(p.strokeArmed,false);
  press();assert.equal(g.locked,true);
});
test('sample timeout, timestamp gap and disconnect discard stale calibration or button state', () => {
  const {g,p,sample,press}=hardware();
  p.startStrokeCalibration(); for(let i=0;i<70;i++)sample(); p.strokeCalibration.capture();
  for(let i=0;i<410;i++)sample();
  assert.equal(p.strokeCalibration.phase,'ready'); assert.equal(p.strokeCalibration.total,0);
  sample(0,200); assert.equal(p.motionAim.state,'uncalibrated'); assert.equal(p.strokeCalibration.active,false);
  press(); assert.equal(g.locked,false); assert.equal(p.buttonFeedback,'Calibrate aim first');
  p.receive({type:'connection',connected:false},'hardware');
  assert.equal(p.buttonCounter,null);assert.equal(p.strokeTrace.length,0);
});
test('invalid personal anchors cannot replace defaults', () => {
  const {p}=hardware();
  for(const anchors of [[0,0,0],[.05,.049,.16],[.1,NaN,.3],[.08,.081,.09]]) {
    assert.equal(p.configureStroke({...DEFAULT_PROFILE,anchors},'normal'),false);
  }
  assert.equal(p.configureStroke(DEFAULT_PROFILE,'other'),false);
  assert.deepEqual(p.strokeProfile,DEFAULT_PROFILE);
});
test('MP2 ignores a skipped counter, handles wrap, and re-anchors on unlock', () => {
  const {g,p,sample}=hardware();
  const next=(count,gz=0)=>p.receive({type:'telemetry',sensor_timestamp_ms:p.lastHardwareMs+20,
    ax:0,ay:0,az:1,gx:0,gy:0,gz,button_presses:count},'hardware');
  sample(0); next(0xffffffff); assert.equal(g.locked,false);
  next(0); assert.equal(g.locked,true);
  for(let i=0;i<20;i++) next(0,30);
  const frozen=g.angle; next(1); assert.equal(g.locked,false);
  next(1); assert.ok(Math.abs(g.angle-frozen)<.02);
});
