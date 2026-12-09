export class PoolSound {
  constructor() {this.enabled=true;this.ctx=null;this.previous=new Map();}
  activate() {
    if(!this.enabled)return;
    try {this.ctx??=new (window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});} catch {}
  }
  setEnabled(enabled) {this.enabled=enabled;if(enabled)this.activate();}
  play(event) {
    if(!this.enabled||!this.ctx||this.ctx.state!=='running')return;
    const type=event.type;
    if(!['strike','collision','rail','pocket','finished'].includes(type))return;
    const now=this.ctx.currentTime;
    if(now-(this.previous.get(type)??-10)<.035)return;
    this.previous.set(type,now);
    const levels={strike:.23,collision:.12,rail:.085,pocket:.16,finished:.11};
    const intensity=Math.min(1,.25+(event.speed??1)/3);
    const gain=this.ctx.createGain();gain.connect(this.ctx.destination);
    gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(levels[type]*intensity,now+.006);
    const duration=type==='finished'?.48:type==='pocket'?.2:.07;
    gain.gain.exponentialRampToValueAtTime(.001,now+duration);
    const oscillator=this.ctx.createOscillator();oscillator.type=type==='collision'?'triangle':'sine';
    const hz={strike:145,collision:620,rail:190,pocket:95,finished:392}[type];
    oscillator.frequency.setValueAtTime(hz,now);
    oscillator.frequency.exponentialRampToValueAtTime(type==='finished'?784:hz*.42,now+duration);
    oscillator.connect(gain);oscillator.start(now);oscillator.stop(now+duration+.02);
  }
}
