import { Modes, States, GameTypes, stickTransport } from '../game/controller.js';
import { StrokeLabUI } from './stroke-lab.js';
import { readPreference, savePreference } from './preferences.js';
const $ = id => document.getElementById(id);
const colors=['','#e4b73d','#3871c2','#c44742','#8a62a7','#d98843','#329471','#a93c53','#131c22'];
const stateCopy={AIMING:'AIMING',READY:'READY',BACKSWING:'BACKSWING',STRIKING:'STRIKING',BALLS_MOVING:'BALLS MOVING',FINISHED:'FINISHED',FAULT:'CONTROLLER OFFLINE'};
const telemetryLabels=[['transport','Input source'],['valid_frames','Valid frames'],['ax','AX (g)'],['ay','AY (g)'],['az','AZ (g)'],['gx','GX (°/s)'],['gy','GY (°/s)'],['gz','GZ (°/s)'],['tof_mm','ToF (mm)'],['hz','Receive rate (Hz)'],['sensor_timestamp_ms','Source timestamp (ms)'],['received_at_ms','PC receipt time'],['angle_deg','Motion angle (°)'],['power','Motion power (%)'],['esp_now_connected','ESP-NOW'],['button_presses','Button presses'],['button_feedback','Button feedback'],['shot_id','Last shot ID']];

export class GameUI {
  constructor(game,scene,sound,protocol,simulator) {
    Object.assign(this,{game,scene,sound,protocol,simulator});this.bridgeOnline=false;this.simOnline=false;this.feedbackTimer=null;this.foulTimer=null;
    $('dismiss-foul').onclick=()=>this.hideFoul();
    this.ids={};for(const id of ['mode','power','pullback','strike','aim-left','aim-right','lock-aim','score','remaining','shots','game-state','angle','power-value','pullback-value','progress-bar','hardware-status','bridge-dot','bridge-label','mode-detail','lock-indicator','finished','finish-copy','aim-assist','mouse-aim','view-hint','sim-panel','sim-connect','sim-angle','sim-power','sim-result','debug','mute','motion-calibration','motion-calibrate','motion-calibration-status','stroke-status'])this.ids[id]=$(id);
    this.miniBalls=[];
    for(let n=1;n<=15;n++) {
      const el=document.createElement('div');el.className='mini-ball';el.title=`Ball ${n}`;
      const color=colors[n>=9?n-8:n];el.style.background=n>=9?`linear-gradient(#eee7d7 0 26%,${color} 26% 74%,#eee7d7 74%)`:color;
      const number=document.createElement('span');number.textContent=n;el.append(number);$('ball-rack').append(el);this.miniBalls.push(el);
    }
    this.telemetryCells={};for(const [key,label] of telemetryLabels){const cell=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent='N/A';cell.append(dt,dd);$('telemetry').append(cell);this.telemetryCells[key]=dd;}
    const manual=()=>game.mode===Modes.KEYBOARD;
    const act=(fn)=>{sound.activate();if(manual())fn();this.refresh();};
    this.ids.power.addEventListener('input',()=>act(()=>game.setShotPower(Number(this.ids.power.value))));
    this.ids.pullback.addEventListener('input',()=>act(()=>game.setPullback(Number(this.ids.pullback.value))));
    this.ids['aim-left'].onclick=()=>act(()=>game.setAimAngle(game.angle-5));
    this.ids['aim-right'].onclick=()=>act(()=>game.setAimAngle(game.angle+5));
    this.ids['lock-aim'].onclick=()=>{if((game.mode===Modes.KEYBOARD||stickTransport(game.mode))){sound.activate();if(stickTransport(game.mode))protocol.buttonFeedback=protocol.toggleHardwareLock().reason;else if(game.locked)game.unlockAim();else game.lockAim();}this.refresh();};
    this.ids['motion-calibrate'].onclick=()=>{protocol.startMotionCalibration();this.refresh();};
    $('game-type').onchange=()=>{
      if(game.setGameType($('game-type').value)){protocol.resetMotionAim();scene.balls.reset();this.notice('New rack');}
      this.refresh();
    };
    for(let index=0;index<2;index++){
      const field=$(`player-name-${index}`);
      field.oninput=()=>game.setPlayerName(index,field.value);
      field.onchange=()=>{game.setPlayerName(index,field.value);this.refresh();};
    }
    this.theme=readPreference('theme')==='cyberpunk'?'cyberpunk':'classic';
    $('visual-effects').checked=readPreference('effects')??!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.applyTheme=theme=>{
      this.theme=theme==='cyberpunk'?'cyberpunk':'classic';
      document.documentElement.dataset.theme=this.theme;
      scene.setTheme(this.theme,$('visual-effects').checked);
      for(const button of document.querySelectorAll('button[data-theme]'))button.setAttribute('aria-pressed',String(button.dataset.theme===this.theme));
    };
    for(const button of document.querySelectorAll('button[data-theme]'))button.onclick=()=>{this.applyTheme(button.dataset.theme);savePreference('theme',this.theme);};
    $('visual-effects').onchange=()=>{this.applyTheme(this.theme);savePreference('effects',$('visual-effects').checked);};
    this.applyTheme(this.theme);
    this.ids.strike.onclick=()=>act(()=>{if(!game.strike())this.notice('Wait until the table is ready',true);});
    const query=new URLSearchParams(location.search);
    this.ids.mode.onchange=()=>{
      protocol.resetMotionAim();
      game.setControlMode(this.ids.mode.value);
      if(game.mode!==Modes.KEYBOARD)this.ids.debug.open=true;
      this.refresh();
    };
    if(query.get('hardware')==='1') {
      this.ids.mode.value=Modes.HARDWARE;
      this.ids.mode.onchange();
    }
    for(const btn of document.querySelectorAll('[data-camera]'))btn.onclick=()=>scene.rig.setMode(btn.dataset.camera);
    $('reset').onclick=()=>this.reset();$('play-again').onclick=()=>this.reset();
    this.ids.mute.onclick=()=>{sound.setEnabled(!sound.enabled);this.ids.mute.innerHTML=sound.enabled?'♪ <span>Sound on</span>':'× <span>Muted</span>';this.ids.mute.setAttribute('aria-label',sound.enabled?'Mute sound':'Enable sound');};
    this.ids['sim-connect'].onclick=()=>this.simOnline?simulator.disconnect():simulator.connect();
    $('sim-aim').onclick=()=>{
      const ok=simulator.aim(Number(this.ids['sim-angle'].value),Number(this.ids['sim-power'].value),80);
      this.ids['sim-result'].textContent=ok?'Aim message sent':'Connect simulator first';
    };
    $('sim-strike').onclick=()=>{sound.activate();const ok=simulator.strike(Number(this.ids['sim-angle'].value),Number(this.ids['sim-power'].value));this.ids['sim-result'].textContent=ok?'Strike message sent':'Connect simulator first';};
    this.lab=new StrokeLabUI(game,protocol);
    this.refresh();
  }
  get aimGuideEnabled(){return this.ids['aim-assist'].checked;}
  get mouseAimEnabled(){return this.ids['mouse-aim'].checked;}
  reset(){this.protocol.resetMotionAim();this.game.resetGame();this.scene.balls.reset();this.notice('New rack');this.refresh();}
  notice(text,warn=false){const f=$('feedback');f.textContent=text;f.classList.toggle('warn',warn);f.classList.add('active');clearTimeout(this.feedbackTimer);this.feedbackTimer=setTimeout(()=>f.classList.remove('active'),1700);}
  hideFoul(){
    clearTimeout(this.foulTimer);
    $('foul-popup').hidden=true;
  }
  showFoul(event){
    this.hideFoul();
    const {players}=this.game.match;
    $('foul-reason').textContent=`${players[event.player].name} · ${event.foul.replace(/^Foul · /,'')}`;
    $('foul-next').textContent=`${players[event.active].name} takes the next shot`;
    $('foul-popup').hidden=false;
    this.foulTimer=setTimeout(()=>this.hideFoul(),5500);
  }
  event(event){
    if(event.type==='reset'||event.type==='strike')this.hideFoul();
    if(event.type==='pocket')this.notice(event.number===0?'Scratch · cue ball pocketed':`Ball ${event.number} pocketed`,event.number===0);
    if(event.type==='respot')this.notice(event.number===8?'8-ball re-spotted':'Cue ball re-spotted',true);
    if(event.type==='turn_complete'&&event.winner===null){
      if(event.foul&&event.active!==event.player){
        $('feedback').classList.remove('active');
        this.showFoul(event);
      }else this.notice(event.keepTurn?event.message:`${this.game.match.players[event.active].name} · at the table`);
    }
    if(event.type==='finished')this.notice(this.game.gameType===GameTypes.VERSUS?'Match complete':'Table cleared');
  }
  setBridgeStatus(on){this.bridgeOnline=on;}
  setSimulationStatus(on){this.simOnline=on;}
  refresh(){
    const g=this.game,s=g.getGameState(),i=this.ids,manual=s.mode===Modes.KEYBOARD;
    const canAim=g.canAim&&manual;
    const transport=stickTransport(s.mode);
    const hardwareReady=Boolean(transport&&g.remoteConnected);
    this.lab?.refresh();
    i['game-state'].textContent=stateCopy[s.state];
    const versus=s.game_type===GameTypes.VERSUS,match=s.match;
    $('game-type').value=s.game_type;$('game-type').disabled=!!g.strikeAnimation||g.state===States.BALLS_MOVING||this.protocol.strokeCalibration.active;
    $('header-mode').textContent=versus?'TWO PLAYERS / 8-BALL':'SINGLE PLAYER / PRACTICE';
    $('session-title').textContent=versus?'Local 8-ball':'Practice table';
    $('session-tip').textContent=versus?'Share one controller. Turns change after all balls stop.':'Practice at your own pace. Switch modes to start a new rack.';
    $('versus-panel').classList.toggle('hidden',!versus);
    if(match){
      $('turn-label').textContent=`TURN ${String(match.turn).padStart(2,'0')}`;
      $('break-label').textContent=match.winner!==null?'MATCH COMPLETE':match.breakPending?'BREAK SHOT':match.players[0].group?'GROUPS SET':'OPEN TABLE';
      for(let n=0;n<2;n++){
        const p=match.players[n],active=match.active===n&&match.winner===null;
        const card=$(`player-card-${n}`);card.classList.toggle('current',active);card.classList.toggle('winner',match.winner===n);
        card.dataset.group=p.group??'open';
        $(`player-active-${n}`).textContent=match.winner===n?'WINNER':active?'AT TABLE':'WAITING';
        const name=$(`player-name-${n}`);if(document.activeElement!==name)name.value=p.name;
        $(`player-group-${n}`).textContent=p.onEight?'ON THE 8':p.group??'Open table';
        $(`player-count-${n}`).textContent=p.cleared===null?'— / 7':`${p.cleared} / 7`;
        $(`player-stats-${n}`).textContent=`${p.shots} shots · ${p.fouls} fouls`;
      }
      $('match-feedback').textContent=match.shotPlayer!==null?`${match.players[match.shotPlayer].name} · settling shot`:match.last?`${match.last.message}${match.winner===null?` · ${match.players[match.active].name}`:''}`:`${match.players[match.active].name} breaks · table open`;
      $('match-feedback').classList.toggle('foul',Boolean(match.last?.foul));
    }
    i.angle.textContent=`${s.angle_deg.toFixed(2)}°`;
    i['power-value'].textContent=`${Math.round(s.power)}%`;
    i.power.value=s.power;i.power.style.background=`linear-gradient(to right,var(--accent) 0 ${s.power}%,var(--track,#33443b) ${s.power}% 100%)`;
    i.pullback.value=s.pullback_mm;i['pullback-value'].textContent=`${Math.round(s.pullback_mm)} mm`;
    i['lock-indicator'].textContent=s.locked?'LOCKED':'UNLOCKED';i['lock-aim'].textContent=s.locked?'Unlock aim':'Lock aim';
    i['aim-left'].disabled=i['aim-right'].disabled=!canAim||s.locked;i['lock-aim'].disabled=this.protocol.strokeCalibration.active||!(canAim||(hardwareReady&&g.canAim&&(s.locked||this.protocol.motionAim.state==='tracking')));
    i.power.disabled=i.pullback.disabled=!canAim;i.strike.disabled=!canAim||s.power<=0;
    i.score.textContent=String(s.score).padStart(2,'0');i.remaining.textContent=String(s.remaining_balls).padStart(2,'0');i.shots.textContent=String(s.shots).padStart(2,'0');
    i['progress-bar'].style.width=`${s.score/15*100}%`;
    const targets=g.canAim ? match?.firstContactTargets : null;
    const rule=$('first-contact-rule'), aim=$('first-contact-aim');
    rule.hidden=!targets;
    if(targets){
      const p=match.players[match.active];
      rule.textContent=p.onEight?'First contact: 8-ball only':`First contact: ${p.group} only`;
    }
    const predicted=targets&&this.aimGuideEnabled ? this.scene.guide.firstContact : null;
    aim.hidden=!predicted;
    if(predicted){
      aim.dataset.allowed=String(predicted.allowed);
      aim.textContent=predicted.allowed?`✓ Ball ${predicted.number} · legal first contact`:`× Ball ${predicted.number} · wrong first contact`;
    }
    for(const ball of g.physics.balls){
      if(ball.number===0)continue;
      const icon=this.miniBalls[ball.number-1];
      icon.classList.toggle('pocketed',ball.pocketed);
      const role=targets&&!ball.pocketed?(targets.includes(ball.number)?'allowed':'blocked'):'';
      if(icon.dataset.contact!==role){
        icon.dataset.contact=role;
        const label=`Ball ${ball.number}${role==='allowed'?' · legal first contact':role==='blocked'?' · wrong first contact':''}`;
        icon.title=label;icon.setAttribute('aria-label',label);
      }
    }
    const motion=this.protocol.motionAim.status;
    i['motion-calibration'].classList.toggle('hidden',!transport);
    $('button-status').textContent='Blue button · '+this.protocol.buttonFeedback;
    i['motion-calibrate'].disabled=this.protocol.strokeCalibration.active||!hardwareReady||!g.canAim||s.locked||motion.state==='calibrating';
    i['motion-calibrate'].textContent=motion.state==='tracking'?'Recalibrate aim':'Calibrate aim';
    i['stroke-status'].textContent=this.protocol.strokeStatus?.reason??'';
    document.querySelector('label[for="pullback"]').textContent=transport?'Virtual pullback':'Pullback';
    i['motion-calibration-status'].textContent=motion.state==='calibrating'?`${motion.reason} · ${Math.round(motion.progress*100)}%`:motion.state==='tracking'?`${motion.reason} · A/D trim ${this.protocol.hardwareTrim.toFixed(2)}°`:motion.reason;
    const directLabel=transport==='wifi'?'StickS3 · Direct Wi-Fi':'StickS3 · USB';
    i.mode.value=s.mode;i['mode-detail'].textContent=manual?'Manual input · No hardware needed':s.mode===Modes.SIMULATION?(s.simulation_connected?'Simulated controller connected':'Connect simulator in diagnostics'):(hardwareReady?directLabel+' connected':`Waiting for ${directLabel}`);
    const hardwareOnline=hardwareReady;
    i['hardware-status'].innerHTML=`<span class="dot"></span> ${hardwareOnline?'Hardware connected':'Hardware offline'}`;i['hardware-status'].classList.toggle('online',hardwareOnline);
    i['bridge-dot'].classList.toggle('online',this.bridgeOnline);i['bridge-label'].textContent=this.bridgeOnline?'Local WebSocket bridge online · Hardware telemetry requires a controller.':'Local WebSocket bridge offline · Manual play remains available.';
    i['sim-panel'].classList.toggle('hidden',s.mode!==Modes.SIMULATION);i['sim-connect'].textContent=this.simOnline?'Disconnect simulator':'Connect simulator';
    i.finished.classList.toggle('hidden',s.state!==States.FINISHED);
    $('finish-title').textContent=versus&&match.winner!==null?`${match.players[match.winner].name} wins.`:'Table cleared.';
    i['finish-copy'].textContent=versus&&match.winner!==null?`${match.last?.message??'Match complete'} · ${s.shots} total shots`:`All 15 target balls pocketed in ${s.shots} shots.`;
    for(const btn of document.querySelectorAll('[data-camera]'))btn.classList.toggle('active',btn.dataset.camera===this.scene.rig.mode);
    i['view-hint'].textContent=this.scene.rig.mode==='orbit'?'Drag to orbit · Scroll to zoom · Right drag to pan':this.mouseAimEnabled?'Drag to aim · Scroll to zoom':'Drag to enter free view · Scroll to zoom';
    const source=s.mode===Modes.SIMULATION?'simulation':'hardware';
    const connected=source==='simulation'?s.simulation_connected:hardwareReady;
    const data=connected?(this.protocol.telemetry[source]??{}):{};
    for(const [name,cell] of Object.entries(this.telemetryCells)){
      const value=name==='transport'?(hardwareReady?directLabel:null):name==='shot_id'?(s.mode===Modes.KEYBOARD||!connected?null:s.shot_id):data[name];
      cell.textContent=value==null?'N/A':name==='received_at_ms'?new Date(value).toISOString().slice(11,23)+' UTC':typeof value==='boolean'?(value?'Connected':'Offline'):typeof value==='number'?(['shot_id','valid_frames'].includes(name)?String(value):value.toFixed(2)):String(value);
    }
    if(s.mode===Modes.SIMULATION&&this.protocol.lastResult)i['sim-result'].textContent=this.protocol.lastResult.reason.replaceAll('_',' ');
  }
}
