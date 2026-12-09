// Calibration is isolated from gameplay. No trial can emit a game strike.
import { ImuStrokeDetector } from './imu-stroke.js';
import { LEVELS,TRIALS_PER_LEVEL,DEFAULT_PROFILE,median,profileFromTrials } from './stroke-profile.js';
const emptyTrials=()=>Object.fromEntries(LEVELS.map(level=>[level,[]]));
export class StrokeCalibration {
  constructor(){this.cancel();}
  get active(){return ['baseline','ready','capturing','complete','review'].includes(this.phase);}
  get level(){return LEVELS.find(level=>this.trials[level].length<TRIALS_PER_LEVEL)??null;}
  get total(){return LEVELS.reduce((n,l)=>n+this.trials[l].length,0);}
  get status(){
    return {phase:this.phase,reason:this.reason,level:this.level,total:this.total,trials:structuredClone(this.trials),
      baseline:this.baseline,progress:this.progress,profile:this.result?.profile??null,warning:this.result?.warning??'',
      detector:this.detector?.status??null};
  }
  cancel(reason='Start with a still, calibrated StickS3; no shots will be fired.'){
    this.phase='idle';this.reason=reason;this.baseline=null;this.baselineSamples=[];this.lastMs=null;this.baselineSince=null;
    this.trials=emptyTrials();this.detector=null;this.progress=0;this.result=null;this.trialStart=null;
  }
  start(){this.cancel();this.phase='baseline';this.reason='Hold still for 1.2 seconds to measure residual noise';}
  capture(){
    if(this.phase!=='ready'||!this.level)return false;
    this.phase='capturing';this.trialStart=null;
    this.detector=new ImuStrokeDetector({...DEFAULT_PROFILE,baseline:this.baseline.offset,noise:this.baseline.noise},'high');
    this.reason=`Hold still briefly, then make one ${this.level} stroke`;
    return true;
  }
  retryLast(){
    if(!['ready','complete','review'].includes(this.phase)||this.total===0)return false;
    const level=[...LEVELS].reverse().find(l=>this.trials[l].length);
    this.trials[level].pop();this.result=null;this.detector=null;this.phase='ready';this.reason=`Retake a ${level} trial`;return true;
  }
  update(s){
    if(!this.active||!s||![s.timestamp_ms,s.axial_g,s.lateral_g,s.gyro_dps].every(Number.isFinite))return;
    const ms=s.timestamp_ms,dt=this.lastMs===null?0:ms-this.lastMs;this.lastMs=ms;
    if(dt<0||dt>150){
      if(this.phase==='baseline'){this.baselineSamples=[];this.baselineSince=null;this.progress=0;}
      else if(this.phase==='capturing'){this.phase='ready';this.detector=null;this.reason='Sample gap · capture again';}
      return;
    }
    if(this.phase==='baseline'){
      if(Math.abs(s.axial_g)>.14||s.lateral_g>.09||s.gyro_dps>5){
        this.baselineSamples=[];this.baselineSince=null;this.progress=0;this.reason='Movement detected · hold still';return;
      }
      if(this.baselineSince===null)this.baselineSince=ms;
      this.baselineSamples.push(s.axial_g);this.progress=Math.min(1,(ms-this.baselineSince)/1200);
      if(this.progress>=1&&this.baselineSamples.length>=35){
        const offset=median(this.baselineSamples),noise=Math.max(.001,1.4826*median(this.baselineSamples.map(v=>Math.abs(v-offset))));
        if(noise>.04){this.baselineSamples=[];this.baselineSince=null;this.progress=0;this.reason='Noisy baseline · keep the cue still';return;}
        this.baseline={offset,noise};this.phase='ready';this.reason='Baseline recorded · capture light trial 1';
      }
    }else if(this.phase==='capturing'){
      if(this.trialStart===null)this.trialStart=ms;
      const event=this.detector.update(s);
      this.reason=this.detector.reason;
      if(event){
        this.trials[this.level].push(event);
        if(this.total===LEVELS.length*TRIALS_PER_LEVEL){
          this.result=profileFromTrials(this.trials,this.baseline);
          this.phase=this.result.ok?'complete':'review';this.reason=this.result.ok?'Personal profile ready · Apply to use it':this.result.reason;
        }else{this.phase='ready';this.reason=`Trial recorded · capture next ${this.level} stroke`;}
      }else if(ms-this.trialStart>8000){
        this.phase='ready';this.reason='No accepted stroke in 8 seconds · retry';this.detector=null;
      }
    }
  }
}
