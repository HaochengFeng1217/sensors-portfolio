// Relative yaw from a six-axis IMU. Gravity corrects tilt, not absolute heading.
// The cue-forward axis is -X in the StickS3 coordinate convention used here.
// Clockwise screen-up physical turns produced negative GZ in the real bring-up trace.
import { normalizeAngle } from '../game/controller.js';
const RAD = Math.PI / 180;
const GRAVITY_GAIN = 1.5;
const GYRO_DEAD_ZONE = 0.65;
const CALIBRATION_MS = 1600;
const TAU = 0.055;
const axes = ['ax','ay','az','gx','gy','gz'];
const norm = a => Math.hypot(...a);
const unit = a => { const n = norm(a); return a.map(v => v/n); };
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const signed = a => ((a + 540) % 360) - 180;
const clamp = (a,b,c) => Math.max(b,Math.min(c,a));
function rotate(q,v) {
  const [w,x,y,z] = q;
  const t = cross([x,y,z],v).map(a=>2*a);
  const c = cross([x,y,z],t);
  return v.map((a,i)=>a+w*t[i]+c[i]);
}
function heading(q) {
  const [x,y] = rotate(q,[-1,0,0]);
  return Math.hypot(x,y) > .25 ? Math.atan2(y,x)/RAD : null;
}
function gravityAlignment(a) {
  const [x,y,z] = unit(a);
  return z < -.9999 ? [0,1,0,0] : unit([1+z,y,-x,0]);
}
function integrate(q,gyro,dt) {
  const [w,x,y,z]=q, [gx,gy,gz]=gyro;
  return unit([w+(-x*gx-y*gy-z*gz)*dt/2, x+(w*gx+y*gz-z*gy)*dt/2,
    y+(w*gy+z*gx-x*gz)*dt/2, z+(w*gz+x*gy-y*gx)*dt/2]);
}
export class RelativeImuAim {
  constructor(){this.reset();}
  reset(){this.state='uncalibrated';this.angle=null;this.bias=null;this.q=null;this.lastMs=null;this.calStart=null;this.samples=[];this.progress=0;this.reason='Calibrate with cue held still';}
  start(origin){this.reset();this.origin=normalizeAngle(origin);this.state='calibrating';this.reason='Keep StickS3 still for 1.6 seconds';}
  get status(){ return {state:this.state,progress:this.progress,angle:this.angle,bias:this.bias?.slice()??null,reason:this.reason}; }
  reanchor(origin){
    if(this.state!=='tracking'||!this.q)return false;
    const h=heading(this.q);if(h===null){this.reset();this.reason='Cue near vertical · recalibrate aim';return false;}
    this.reference=h;this.origin=normalizeAngle(origin);this.angle=this.origin;
    return true;
  }
  linearAcceleration(sample) {
    if (this.state !== 'tracking' || !this.q || !axes.every(k=>Number.isFinite(sample[k])) || !Number.isFinite(sample.sensor_timestamp_ms)) return null;
    const g=rotate([this.q[0],-this.q[1],-this.q[2],-this.q[3]],[0,0,1]);
    const x=sample.ax-g[0],y=sample.ay-g[1],z=sample.az-g[2];
    return {timestamp_ms:sample.sensor_timestamp_ms,axial_g:-x,lateral_g:Math.hypot(y,z),gyro_dps:Math.hypot(sample.gx,sample.gy,sample.gz),roll_dps:Math.abs(sample.gx-this.bias[0])};
  }
  update(sample){
    if(this.state==='uncalibrated'||!axes.every(k=>Number.isFinite(sample[k]))||!Number.isFinite(sample.sensor_timestamp_ms))return null;
    const ms=sample.sensor_timestamp_ms, a=[sample.ax,sample.ay,sample.az], g=[sample.gx,sample.gy,sample.gz], an=norm(a);
    const dt=this.lastMs===null?0:(ms-this.lastMs)/1000; this.lastMs=ms;
    if(dt<0||dt>.15){this.reset();this.reason='Sensor timing interrupted; recalibrate';return null;}
    if(this.state==='calibrating'){
      if(an<.94||an>1.06||norm(g)>3){this.calStart=null;this.samples=[];this.progress=0;this.reason='Movement detected; hold still';return null;}
      if(this.calStart===null)this.calStart=ms;
      this.samples.push({a,g});this.progress=clamp((ms-this.calStart)/CALIBRATION_MS,0,1);
      if(this.progress<1||this.samples.length<40)return null;
      const average=field=>[0,1,2].map(i=>this.samples.reduce((sum,s)=>sum+s[field][i],0)/this.samples.length);
      const bias=average('g'), gravity=average('a');
      const maxGyroStd=Math.max(...[0,1,2].map(i=>Math.sqrt(this.samples.reduce((sum,s)=>sum+(s.g[i]-bias[i])**2,0)/this.samples.length)));
      const maxAccelStd=Math.max(...[0,1,2].map(i=>Math.sqrt(this.samples.reduce((sum,s)=>sum+(s.a[i]-gravity[i])**2,0)/this.samples.length)));
      if(maxGyroStd>.7||maxAccelStd>.025){this.calStart=null;this.samples=[];this.progress=0;this.reason='Hold still until calibration completes';return null;}
      this.q=gravityAlignment(gravity);this.reference=heading(this.q);
      if(this.reference===null){this.reset();this.reason='Cue too vertical; hold it nearer horizontal';return null;}
      this.bias=bias;this.angle=this.origin;this.state='tracking';this.reason='Relative aim active';this.samples=[];return this.angle;
    }
    if(dt<=0)return this.angle;
    let gyro=g.map((v,i)=>v-this.bias[i]).map(v=>Math.abs(v)<GYRO_DEAD_ZONE?0:v).map(v=>v*RAD);
    // Correct pitch/roll when acceleration resembles gravity; never correct yaw from accelerometer.
    if(an>.92&&an<1.08&&norm(g)<150){
      const predicted=rotate([this.q[0],-this.q[1],-this.q[2],-this.q[3]],[0,0,1]);
      const error=cross(unit(a),predicted); gyro=gyro.map((v,i)=>v+GRAVITY_GAIN*error[i]);
    }
    this.q=integrate(this.q,gyro,dt);
    const h=heading(this.q);
    if(h===null){this.reason='Cue near vertical; horizontal aim held';return this.angle;}
    this.reason='Relative aim active';
    const target=normalizeAngle(this.origin-signed(h-this.reference));
    this.angle=normalizeAngle(this.angle+dt/(TAU+dt)*signed(target-this.angle));
    return this.angle;
  }
}
