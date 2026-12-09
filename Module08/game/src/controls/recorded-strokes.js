// Explicit offline replay of three measured example windows. Never connected to gameplay.
import {ImuStrokeDetector} from './imu-stroke.js';
import {DEFAULT_PROFILE} from './stroke-profile.js';
export const RECORDED_WINDOWS=Object.freeze([
  {level:'light',start:22.8,end:24.5,oldPower:19},
  {level:'medium',start:29.5,end:31.8,oldPower:62},
  {level:'strong',start:34,end:36,oldPower:99}
]);
export function replayRecordedStrokes(csv,profile=DEFAULT_PROFILE,sensitivity='normal'){
  const lines=csv.trim().split(/\r?\n/),keys=lines.shift().split(',');
  const rows=lines.map(l=>Object.fromEntries(l.split(',').map((v,i)=>[keys[i],Number(v)])));
  return RECORDED_WINDOWS.map(window=>{
    const detector=new ImuStrokeDetector(profile,sensitivity),trace=[],events=[];
    for(const r of rows){
      if(r.elapsed_s<window.start||r.elapsed_s>window.end)continue;
      const s={timestamp_ms:r.sensor_timestamp_ms,axial_g:r.gravity_compensated_forward_g,lateral_g:r.lateral_g,
        gyro_dps:Math.hypot(r.gx_dps,r.gy_dps,r.gz_dps)};
      const event=detector.update(s);if(event)events.push(event);
      trace.push({ms:s.timestamp_ms,raw:s.axial_g,filtered:detector.phase==='FIRED'&&!event?null:detector.filtered,fired:!!event});
    }
    return {...window,trace,events,samples:trace.length,decision:detector.lastDecision};
  });
}
