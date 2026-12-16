import csv from '../../docs/measurements/stroke_calibration_trace.csv?raw';
import { replayRecordedStrokes } from '../controls/recorded-strokes.js';
import { DEFAULT_PROFILE, LEVELS, TRIALS_PER_LEVEL, validateProfile } from '../controls/stroke-profile.js';
import { stickTransport } from '../game/controller.js';
import { readPreference, savePreference } from './preferences.js';

const $ = id => document.getElementById(id);
function drawSignal(canvas, trace) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height, left = 56, right = w - 24;
  ctx.clearRect(0,0,w,h);
  const amplitude = Math.max(.25, ...trace.map(p=>Math.max(Math.abs(p.raw),Math.abs(p.filtered ?? 0))));
  const start = trace[0]?.ms ?? 0, duration = Math.max(1,(trace.at(-1)?.ms ?? 0) - start);
  const x = t => left + (t - start) / duration * (right-left);
  const y = value => h*.46 - value / amplitude * h*.36;
  ctx.font = '14px monospace';
  ctx.lineWidth = 1;
  for (const fraction of [-1,0,1]) {
    const value = fraction * amplitude;
    ctx.fillStyle = '#b6c3d4';
    ctx.fillText(value.toFixed(1),5,y(value)+4);
    ctx.strokeStyle = '#394350';
    ctx.beginPath(); ctx.moveTo(left,y(value)); ctx.lineTo(right,y(value)); ctx.stroke();
  }
  ctx.fillText('g',8,h-12);
  ctx.fillText('0 s',left,h-9);
  if (!trace.length) return;
  ctx.fillText((duration/1000).toFixed(2)+' s',right-56,h-9);
  for (const [key,color,width] of [['raw','#9e9abf',1.8],['filtered','#61e0df',3]]) {
    let move = true;
    ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = width;
    for (const point of trace) {
      if (!Number.isFinite(point[key])) { move = true; continue; }
      if (move) ctx.moveTo(x(point.ms), y(point[key]));
      else ctx.lineTo(x(point.ms), y(point[key]));
      move = false;
    }
    ctx.stroke();
  }
  for (const point of trace.filter(point=>point.fired)) {
    ctx.fillStyle = '#ffae65'; ctx.beginPath(); ctx.arc(x(point.ms),y(point.filtered ?? point.raw),5,0,Math.PI*2); ctx.fill();
  }
}
function features(event) {
  if (!event) return 'No accepted stroke';
  return [event.power+'% power',event.peak_g.toFixed(2)+' g peak',
    event.impulse_gs.toFixed(3)+' g·s forward integral',Math.round(event.positive_seconds*1000)+' ms forward',
    Math.round(event.axial_share*100)+'% axial',event.completion?.replaceAll('_',' ')??''].join('   ·   ');
}
export class StrokeLabUI {
  constructor(game,protocol) {
    this.game = game;
    this.protocol = protocol;
    this.selected = 0;
    this.source = $('lab-source');
    this.lastDraw = 0;
    const saved = readPreference('profile-v3');
    if (saved) protocol.configureStroke(saved.profile,saved.sensitivity);
    $('sensitivity').value = protocol.sensitivity;
    this.replay();
    const update = () => this.refresh(true);
    $('open-lab').onclick = () => {
      $('stroke-lab').open = true;
      $('stroke-lab').scrollIntoView({block:'start'});
      update();
    };
    $('stroke-lab').ontoggle = update;
    this.source.onchange = update;
    for (const [index,button] of [...$('examples').children].entries()) {
      button.onclick = () => { this.selected = index; update(); };
    }
    const configure = (profile,sensitivity) => {
      if (!protocol.configureStroke(profile,sensitivity)) return false;
      savePreference('profile-v3',{profile,sensitivity});
      this.replay();
      return true;
    };
    $('sensitivity').onchange = e => {configure(protocol.strokeProfile,e.target.value); update();};
    $('cal-start').onclick = () => {
      if (protocol.startStrokeCalibration()) this.source.value = 'live';
      update();
    };
    $('cal-capture').onclick = () => {protocol.strokeCalibration.capture(); update();};
    $('cal-retry').onclick = () => {protocol.strokeCalibration.retryLast(); update();};
    $('cal-cancel').onclick = () => {protocol.endStrokeCalibration('Calibration cancelled'); update();};
    $('cal-apply').onclick = () => {
      if (protocol.applyStrokeCalibration()) {savePreference('profile-v3',{profile:protocol.strokeProfile,sensitivity:protocol.sensitivity});this.replay();}
      update();
    };
    $('cal-default').onclick = () => {configure(DEFAULT_PROFILE,'normal'); update();};
  }
  replay() { this.examples = replayRecordedStrokes(csv,this.protocol.strokeProfile,this.protocol.sensitivity); }
  refresh(force = false) {
    if (!$('stroke-lab').open || (!force && performance.now()-this.lastDraw < 150)) return;
    this.lastDraw = performance.now();
    const p = this.protocol, c = p.strokeCalibration.status, calibrating = p.strokeCalibration.active, g = this.game;
    const recorded = this.source.value === 'recorded', example = this.examples[this.selected];
    const canCalibrate = stickTransport(g.mode) && g.remoteConnected && g.canAim && !g.locked && p.motionAim.state === 'tracking';
    const busy = g.locked || !!g.strikeAnimation || g.state === 'BALLS_MOVING';
    $('examples').hidden = !recorded;
    [...$('examples').children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===this.selected)));
    $('lab-note').textContent = recorded
      ? 'USB recording · Dec 9, 2026 · ' + example.events.length + (example.events.length === 1 ? ' stroke detected.' : ' strokes detected.') + ' Offline replay.'
      : (p.strokeTrace.length ? (calibrating ? c.reason : p.strokeStatus?.reason ?? '') : 'Waiting for calibrated StickS3 telemetry.');
    const event = recorded ? example.events[0] : calibrating ? Object.values(c.trials).flat().at(-1) : p.lastStroke;
    $('lab-metrics').textContent = features(event);
    drawSignal($('stroke-chart'),recorded ? example.trace : p.strokeTrace);
    $('profile-name').textContent = p.strokeProfile.source === 'personal' ? 'Personal' : 'Default';
    $('sensitivity').disabled = busy || calibrating;
    $('sensitivity').value = p.sensitivity;
    $('cal-progress').textContent = calibrating ? ('Baseline ' + Math.round(c.progress*100)+'%  ·  ' +
      LEVELS.map(level=>level+' '+c.trials[level].length+'/'+TRIALS_PER_LEVEL).join('  ·  ')) : 'Three short strokes at each level: light, medium and strong.';
    const level = c.level;
    $('cal-instructions').textContent = calibrating ? (level && ['ready','capturing'].includes(c.phase) ? level+' · ' : '') + c.reason+(c.warning?' · '+c.warning:'') :
      (!canCalibrate ? 'Connect StickS3, select StickS3 control, calibrate aim and keep aim unlocked to record a profile.' : c.reason);
    $('cal-start').hidden = calibrating; $('cal-start').disabled = !canCalibrate;
    $('cal-capture').hidden = c.phase !== 'ready';
    $('cal-retry').hidden = !(['ready','complete','review'].includes(c.phase) && c.total);
    $('cal-apply').hidden = c.phase !== 'complete'; $('cal-apply').disabled = !validateProfile(c.profile);
    $('cal-cancel').hidden = c.phase === 'idle';
    $('cal-default').disabled = busy || calibrating;
  }
}
