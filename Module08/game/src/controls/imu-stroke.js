// Independent USB IMU stroke recognition. No ToF displacement or physical force claim.
// Initial thresholds derived from three actual handheld strokes on 2026-12-09.
// The short USB cable makes a slow rear movement difficult to observe inertially;
// after an explicit aim lock, a sustained forward pulse plus signed braking is required.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function strokePower(peak, impulse) {
  // Measured filtered peaks: .351, 1.741, 3.494 g; positive integrals: .0512, .1643, .2310 g*s.
  const strength=.65*clamp(impulse/.231,0,1)+.35*clamp(peak/3.494,0,1);
  return Math.round(clamp(5+95*Math.pow(strength,1.12),8,100));
}
export class ImuStrokeDetector {
  constructor(){this.reset();}
  reset(){this.phase='WAIT_STILL';this.lastMs=null;this.filtered=0;this.quiet=0;this.backImpulse=0;this.backAt=null;this.candidate=[];this.forward=null;this.pullback=0;this.reason='Hold still after locking aim';}
  get status(){return {phase:this.phase,reason:this.reason,pullback:this.pullback};}
  abort(reason){this.phase='WAIT_STILL';this.quiet=0;this.candidate=[];this.forward=null;this.pullback=0;this.backAt=null;this.backImpulse=0;this.reason=reason;}
  beginForward(){
    this.phase='FORWARD';this.reason='Forward stroke · waiting for braking';this.pullback=Math.max(this.pullback,35);
    this.forward={elapsed:0,positiveTime:0,impulse:0,peak:0,axialEnergy:0,lateralEnergy:0,braking:0,brakeTime:0,negative:0,rawPositive:0};
    for(const p of this.candidate)this.accumulate(p);this.candidate=[];
  }
  accumulate(p){
    const f=this.forward;f.elapsed+=p.dt;
    if(p.axial>.055)f.rawPositive++;
    if(p.filtered>.06){f.positiveTime+=p.dt;f.impulse+=p.filtered*p.dt;f.peak=Math.max(f.peak,p.filtered);f.axialEnergy+=p.axial*p.axial*p.dt;f.lateralEnergy+=p.lateral*p.lateral*p.dt;}
    if(p.filtered<-.06){f.brakeTime+=p.dt;f.braking+=-p.filtered*p.dt;f.negative++;}
    else if(p.filtered>.06){f.negative=0;f.brakeTime=0;f.braking=0;}
  }
  update({timestamp_ms,axial_g,lateral_g,gyro_dps}){
    if(this.phase==='FIRED')return null; // Re-arm only via an explicit reset/new game lock.
    if(![timestamp_ms,axial_g,lateral_g,gyro_dps].every(Number.isFinite))return null;
    const dt=this.lastMs===null?0:(timestamp_ms-this.lastMs)/1000;this.lastMs=timestamp_ms;
    if(dt<=0){if(dt<0)this.reset();return null;}
    if(dt>.15){this.reset();return null;}
    this.filtered+=dt/(.025+dt)*(axial_g-this.filtered);
    const filtered=this.filtered;
    const quiet=Math.abs(filtered)<.07&&lateral_g<.14&&gyro_dps<40;
    if(this.phase==='WAIT_STILL'){
      this.quiet=quiet?this.quiet+dt:0;
      if(this.quiet>=.20){this.phase='READY';this.reason='Ready · short straight thrust, then stop';}
      return null;
    }
    const p={dt,filtered,axial:axial_g,lateral:lateral_g};
    if(this.phase==='READY'||this.phase==='BACKSWING'){
      if(filtered<-.055&&Math.abs(axial_g)>.04){
        this.backImpulse+=-filtered*dt;this.backAt=timestamp_ms;
        if(this.backImpulse>.007){this.phase='BACKSWING';this.reason='Rear motion detected';this.pullback=clamp(20+this.backImpulse*900,20,100);}
      }else if(this.backAt!==null&&timestamp_ms-this.backAt>3000){this.phase='READY';this.reason='Ready · short straight thrust, then stop';this.pullback=0;this.backImpulse=0;this.backAt=null;}
      if(filtered>.055){
        this.candidate.push(p);
        // At least two successive samples, not a single shock.
        if(this.candidate.length>=2){this.beginForward();}
      }else this.candidate=[];
      return null;
    }
    if(this.phase==='FORWARD'){
      this.accumulate(p);const f=this.forward;
      const dominance=f.axialEnergy/(f.axialEnergy+f.lateralEnergy+1e-9);
      if(f.negative>=2&&f.brakeTime>=.030&&f.braking>=.0025){
        const accepted=f.peak>=.12&&f.impulse>=.012&&f.positiveTime>=.045&&f.rawPositive>=2&&f.elapsed<=.75&&dominance>=.52;
        if(!accepted){this.abort('Rejected: incomplete or lateral stroke · hold still');return null;}
        const power=strokePower(f.peak,f.impulse);
        const event={power,peak_g:f.peak,impulse_gs:f.impulse,axial_share:dominance,positive_seconds:f.positiveTime,braking_gs:f.braking};
        this.phase='FIRED';this.reason='Stroke recognized';return event;
      }
      if(f.elapsed>.75||(f.elapsed>.25&&f.positiveTime<.04)){this.abort('No valid forward/brake sequence · hold still');}
    }
    return null;
  }
}
