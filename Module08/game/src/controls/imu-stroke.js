// V3 relative stroke detector: quiet baseline, signed motion sequence, multi-frame evidence,
// adaptive noise-aware thresholds and calibrated gameplay power. No ToF/force inference.
import {DEFAULT_PROFILE,SENSITIVITY,normalizeProfile,strokePower,median} from './stroke-profile.js';
export {strokePower};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class ImuStrokeDetector {
  constructor(profile=DEFAULT_PROFILE,sensitivity='normal',{fastThrust=false}={}){
    this.fastThrust=fastThrust;
    this.configure(profile,sensitivity);
  }
  configure(profile,sensitivity='normal'){
    this.profile=normalizeProfile(profile);this.sensitivity=Object.hasOwn(SENSITIVITY,sensitivity)?sensitivity:'normal';this.reset();
  }
  reset(){
    this.phase='WAIT_STILL';this.lastMs=null;this.filtered=0;this.raw=0;this.quiet=0;this.quietSamples=[];
    this.baseline=this.profile.baseline;this.noise=this.profile.noise;this.backImpulse=0;this.backAt=null;
    this.candidate=[];this.forward=null;this.pullback=0;this.reason='Hold still after locking aim';this.lastDecision=null;
  }
  get thresholds(){
    const factor=SENSITIVITY[this.sensitivity].threshold;
    return {start:clamp(Math.max(this.profile.minPeak*.46,this.noise*5)*factor,.04,.16),
      peak:clamp(Math.max(this.profile.minPeak,this.noise*7)*factor,.065,.32),
      impulse:clamp(this.profile.minImpulse*factor,.006,.06),
      duration:this.profile.minDuration,brake:clamp(Math.max(.045,this.noise*3.5)*factor,.03,.11)};
  }
  get status(){
    const f=this.forward;
    return {phase:this.phase,reason:this.reason,pullback:this.pullback,filtered:this.filtered,raw:this.raw,baseline:this.baseline,noise:this.noise,
      metrics:f?this.features(f):null,lastDecision:this.lastDecision,thresholds:this.thresholds};
  }
  features(f){
    const share=f.axialEnergy/(f.axialEnergy+f.lateralEnergy+1e-9);
    return {power:strokePower(f.peak,f.impulse,this.profile,this.sensitivity),peak_g:f.peak,impulse_gs:f.impulse,
      velocity_proxy_ms:f.impulse*9.80665,axial_share:share,positive_seconds:f.positiveTime,braking_gs:f.braking,
      mean_gyro_dps:f.gyroTime/(f.positiveTime||1),rear_evidence:f.rearEvidence};
  }
  abort(reason){
    this.lastDecision={accepted:false,reason,features:this.forward?this.features(this.forward):null};
    this.phase='WAIT_STILL';this.quiet=0;this.quietSamples=[];this.candidate=[];this.forward=null;this.pullback=0;this.backAt=null;this.backImpulse=0;this.reason=reason;
  }
  beginForward(){
    this.phase='FORWARD';this.reason='Forward stroke · waiting for braking';this.pullback=Math.max(this.pullback,35);
    this.forward={elapsed:0,positiveTime:0,impulse:0,peak:0,axialEnergy:0,lateralEnergy:0,gyroTime:0,
      braking:0,brakeTime:0,negative:0,rawPositive:0,stopTime:0,rearEvidence:this.backImpulse>.007,
      consecutiveThrust:0,fastReadyAt:null};
    for(const p of this.candidate)this.accumulate(p);this.candidate=[];
  }
  accumulate(p){
    const f=this.forward,t=this.thresholds;f.elapsed+=p.dt;
    if(this.fastThrust&&f.rearEvidence){
      // A sharp axial push can finish a confirmed draw, even when later braking is hard to isolate.
      if(p.dt>.035||!Number.isFinite(p.roll)||p.roll>100){
        f.consecutiveThrust=0;f.fastReadyAt=null;
      }else{
        const strong=p.axial>=Math.max(.75,t.peak)&&p.axial>=p.lateral;
        f.consecutiveThrust=strong?f.consecutiveThrust+1:0;
        if(f.consecutiveThrust===2&&f.fastReadyAt===null)f.fastReadyAt=f.elapsed+.04;
      }
    }
    if(p.axial>t.start)f.rawPositive++;
    if(p.filtered>t.start){
      f.positiveTime+=p.dt;f.impulse+=p.filtered*p.dt;f.peak=Math.max(f.peak,p.filtered);
      f.axialEnergy+=p.axial*p.axial*p.dt;f.lateralEnergy+=p.lateral*p.lateral*p.dt;f.gyroTime+=p.gyro*p.dt;
      f.negative=0;f.brakeTime=0;f.braking=0;f.stopTime=0;
    }else if(p.filtered< -t.brake){
      f.brakeTime+=p.dt;f.braking+=-p.filtered*p.dt;f.negative++;f.stopTime=0;
    }else if(p.quiet){f.stopTime+=p.dt;}
    else f.stopTime=0;
  }
  finish(metrics,completion){
    const event={...metrics,completion};
    this.phase='FIRED';this.reason='Stroke recognized';this.lastDecision={accepted:true,reason:this.reason,features:event};return event;
  }
  update({timestamp_ms,axial_g,lateral_g,gyro_dps,roll_dps}){
    if(this.phase==='FIRED')return null;
    if(![timestamp_ms,axial_g,lateral_g,gyro_dps].every(Number.isFinite)||lateral_g<0||gyro_dps<0)return null;
    const dt=this.lastMs===null?0:(timestamp_ms-this.lastMs)/1000;this.lastMs=timestamp_ms;
    if(dt<=0){if(dt<0)this.reset();return null;}
    if(dt>.15){this.reset();this.reason='Sample gap · re-arm while still';return null;}
    this.raw=axial_g-this.baseline;
    // Faster response when a coherent edge starts, stronger smoothing near rest.
    const tau=Math.abs(this.raw-this.filtered)>.09?.023:.035;
    this.filtered+=dt/(tau+dt)*(this.raw-this.filtered);
    const filtered=this.filtered,t=this.thresholds;
    const quiet=Math.abs(filtered)<Math.max(.06,this.noise*4)&&lateral_g<.14&&gyro_dps<35;
    if(this.phase==='WAIT_STILL'){
      if(quiet){this.quiet+=dt;this.quietSamples.push(axial_g);}
      else{this.quiet=0;this.quietSamples=[];}
      if(this.quiet>=.20&&this.quietSamples.length>=6){
        const m=median(this.quietSamples),mad=median(this.quietSamples.map(v=>Math.abs(v-m)));
        if(Math.abs(m-this.profile.baseline)<.10){this.baseline=m;this.noise=clamp(Math.max(this.profile.noise,1.4826*mad),.001,.04);}
        this.filtered=0;this.phase='READY';this.reason='Ready · short straight thrust, then stop';
      }
      return null;
    }
    const p={dt,filtered,axial:this.raw,lateral:lateral_g,gyro:gyro_dps,roll:roll_dps,quiet};
    if(this.phase==='READY'||this.phase==='BACKSWING'){
      if(this.backAt!==null&&timestamp_ms-this.backAt>2800){this.phase='READY';this.pullback=0;this.backImpulse=0;this.backAt=null;}
      if(filtered< -t.start&&this.raw<-.035){
        this.backImpulse+=-filtered*dt;this.backAt=timestamp_ms;
        if(this.backImpulse>.007){this.phase='BACKSWING';this.reason='Rear motion detected';this.pullback=clamp(20+this.backImpulse*900,20,100);}
      }
      if(filtered>t.start){
        this.candidate.push(p);
        if(this.candidate.length>=2)this.beginForward();
      }else this.candidate=[];
      return null;
    }
    if(this.phase==='FORWARD'){
      this.accumulate(p);const f=this.forward,m=this.features(f);
      const dominanceLimit=m.mean_gyro_dps>180?.57:.52;
      const basic=f.peak>=t.peak&&f.impulse>=t.impulse&&f.positiveTime>=t.duration&&f.rawPositive>=2&&f.elapsed<=.85&&m.axial_share>=dominanceLimit;
      const braking=f.negative>=2&&f.brakeTime>=.030&&f.braking>=Math.max(.0018,t.brake*.040);
      // Short rear-pull + coherent thrust + return-to-rest covers weak braking on a short cable.
      // Without rear evidence we require a signed braking pulse, not simply a falling peak.
      const quietStop=f.rearEvidence&&f.stopTime>=.105&&f.positiveTime>=Math.max(.075,t.duration)&&f.impulse>=t.impulse*1.22&&m.axial_share>=.64;
      if(basic&&(braking||quietStop))return this.finish(m,braking?'signed_brake':'rear_thrust_stop');
      if(f.fastReadyAt!==null&&f.elapsed>=f.fastReadyAt&&f.elapsed<=.85&&
          f.peak>=t.peak&&f.impulse>=t.impulse&&f.positiveTime>=t.duration){
        return this.finish(m,'rear_fast_thrust');
      }
      if(braking||quietStop){
        if(f.fastReadyAt!==null&&f.elapsed<f.fastReadyAt)return null;
        if(f.peak<t.peak*.90||f.impulse<t.impulse*.75){
          // A weak preparatory pulse must not create a blind interval before the real thrust.
          this.lastDecision={accepted:false,reason:'Small preparatory pulse ignored',features:m};
          this.phase=this.backImpulse>.007?'BACKSWING':'READY';this.forward=null;this.candidate=[];this.reason='Ready · small preparatory pulse ignored';this.pullback=0;
        }else this.abort(m.axial_share<dominanceLimit?'Rejected · lateral/rotational motion':'Rejected · incomplete stroke');
        return null;
      }
      if(f.elapsed>.85||(f.elapsed>.25&&f.positiveTime<.04))this.abort('Rejected · no valid forward/brake sequence');
    }
    return null;
  }
}
