// A dimensionless gameplay strength model. No physical force or displacement measurement.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const LEVELS=['light','medium','strong'];
export const TRIALS_PER_LEVEL=3;
export const SENSITIVITY=Object.freeze({
  low:{threshold:1.18,gain:.91},normal:{threshold:1,gain:1},high:{threshold:.82,gain:1.09}
});
export const strengthScore=(peak,impulse)=>.75*Math.max(0,impulse)/.231+.25*Math.max(0,peak)/3.494;
const defaultAnchors=[strengthScore(.351,.0512),strengthScore(1.741,.1643),strengthScore(3.494,.231)];
export const DEFAULT_PROFILE=Object.freeze({version:3,source:'default',baseline:0,noise:.004,minPeak:.12,minImpulse:.012,minDuration:.045,anchors:Object.freeze(defaultAnchors)});
export const median=values=>{
  const a=[...values].sort((x,y)=>x-y),i=Math.floor(a.length/2);
  return a.length?(a.length%2?a[i]:(a[i-1]+a[i])/2):NaN;
};
export function validateProfile(p){
  return !!p&&p.version===3&&['default','personal'].includes(p.source)&&
    Number.isFinite(p.baseline)&&Math.abs(p.baseline)<=.15&&Number.isFinite(p.noise)&&p.noise>=0&&p.noise<=.04&&
    Number.isFinite(p.minPeak)&&p.minPeak>=.075&&p.minPeak<=.26&&
    Number.isFinite(p.minImpulse)&&p.minImpulse>=.006&&p.minImpulse<=.045&&
    Number.isFinite(p.minDuration)&&p.minDuration>=.035&&p.minDuration<=.085&&
    Array.isArray(p.anchors)&&p.anchors.length===3&&p.anchors.every((x,i,a)=>Number.isFinite(x)&&x>.025&&x<=20&&(!i||x>a[i-1]*1.10));
}
export function normalizeProfile(p){
  const s=validateProfile(p)?p:DEFAULT_PROFILE;
  return {...s,anchors:[...s.anchors]};
}
export function strokePower(peak,impulse,profile=DEFAULT_PROFILE,sensitivity='normal'){
  const p=validateProfile(profile)?profile:DEFAULT_PROFILE;
  const value=strengthScore(peak,impulse)*(SENSITIVITY[sensitivity]?.gain??1);
  const [a,b,c]=p.anchors;
  // Reserve headroom beyond the calibrated strong gesture.
  const xs=[0,a,b,c,c*1.36],ys=[0,18,53,85,100];
  for(let i=1;i<xs.length;i++)if(value<=xs[i])return Math.round(clamp(ys[i-1]+(ys[i]-ys[i-1])*(value-xs[i-1])/(xs[i]-xs[i-1]),4,100));
  return 100;
}
export function profileFromTrials(trials,baseline){
  if(!baseline||!Number.isFinite(baseline.offset)||!Number.isFinite(baseline.noise))return {ok:false,reason:'A stationary baseline is required'};
  const rows=LEVELS.map(level=>trials[level]??[]);
  if(rows.some(list=>list.length<TRIALS_PER_LEVEL))return {ok:false,reason:'Capture three trials at each strength'};
  if(rows.some(list=>list.some(r=>![r.peak_g,r.impulse_gs,r.positive_seconds].every(x=>Number.isFinite(x)&&x>0))))return {ok:false,reason:'Invalid trial features'};
  const scores=rows.map(list=>list.map(r=>strengthScore(r.peak_g,r.impulse_gs)));
  const anchors=scores.map(median);
  if(anchors[1]<anchors[0]*1.20||anchors[2]<anchors[1]*1.20)return {ok:false,reason:'Strength groups overlap; repeat with three distinct comfortable speeds'};
  const spread=scores.map((values,i)=>(Math.max(...values)-Math.min(...values))/anchors[i]);
  const p={version:3,source:'personal',baseline:clamp(baseline.offset,-.15,.15),noise:clamp(baseline.noise,.001,.04),
    minPeak:clamp(Math.max(baseline.noise*5,median(rows[0].map(r=>r.peak_g))*.30),.075,.26),
    minImpulse:clamp(median(rows[0].map(r=>r.impulse_gs))*.24,.006,.045),
    minDuration:clamp(median(rows[0].map(r=>r.positive_seconds))*.36,.035,.085),anchors};
  if(!validateProfile(p))return {ok:false,reason:'Calibration outside supported bounds; retry'};
  return {ok:true,profile:p,warning:spread.some(x=>x>.65)?'Trials vary widely; repeat for more consistent strength.':''};
}
