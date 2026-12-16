import { Modes, normalizeAngle, stickTransport } from '../game/controller.js';
import { RelativeImuAim } from '../controls/motion-aim.js';
import { ImuStrokeDetector } from '../controls/imu-stroke.js';
import { StrokeCalibration } from '../controls/stroke-calibration.js';
import { DEFAULT_PROFILE, normalizeProfile, SENSITIVITY, validateProfile } from '../controls/stroke-profile.js';
import { MAX_PULLBACK_MM } from '../physics/config.js';
const range = (v, min, max) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
const angleValid = value => range(value, -360, 360);
const matchesMode = (mode, source) => source==='simulation'?mode===Modes.SIMULATION:Boolean(stickTransport(mode));
const transportOf = message => ['usb','wifi'].includes(message.transport)?message.transport:null;

export class GameProtocol {
  constructor(game) {
    this.game = game;
    this.latestIds = { hardware: -1, simulation: -1 };
    this.telemetry = { hardware: null, simulation: null };
    this.lastResult = null;
    this.motionAim = new RelativeImuAim();
    this.hardwareTrim = 0;
    this.strokeProfile=normalizeProfile(DEFAULT_PROFILE);
    this.sensitivity='normal';
    this.stroke = new ImuStrokeDetector(this.strokeProfile,this.sensitivity,{fastThrust:true});
    this.strokeCalibration=new StrokeCalibration();
    this.strokeTrace=[];this.lastStrokeSample=null;this.lastAimShotUid=game.lastShotUid;
    this.lastHardwareMs=null;
    this.strokeArmed = false;
    this.lastStroke = null;
    this.buttonCounter = null; this.buttonFeedback = "Waiting for MP2 button sample";
  }
  result(ok, reason) {
    return this.lastResult = { ok, reason, type: 'game_state', ...this.game.getGameState() };
  }
  resetMotionAim() {
    this.motionAim.reset();this.hardwareTrim=0;this.stroke.reset();this.strokeArmed=false;this.lastStroke=null;
    this.strokeCalibration.cancel();this.strokeTrace=[];this.lastStrokeSample=null;this.lastAimShotUid=this.game.lastShotUid;
  }
  configureStroke(profile,sensitivity='normal'){
    if(!validateProfile(profile)||!Object.hasOwn(SENSITIVITY,sensitivity)||this.game.locked||this.game.strikeAnimation||this.game.state==='BALLS_MOVING'||this.strokeCalibration.active)return false;
    this.strokeProfile=normalizeProfile(profile);this.sensitivity=sensitivity;this.stroke.configure(this.strokeProfile,sensitivity);this.strokeArmed=false;return true;
  }
  startStrokeCalibration(){
    if(!stickTransport(this.game.mode)||!this.game.remoteConnected||!this.game.canAim||this.game.locked||this.motionAim.state!=='tracking')return false;
    this.strokeCalibration.start();this.strokeArmed=false;this.stroke.reset();this.strokeTrace=[];return true;
  }
  endStrokeCalibration(reason){
    this.strokeCalibration.cancel(reason);
    if(this.motionAim.reanchor(this.game.angle))this.hardwareTrim=0;
    this.stroke.reset();this.strokeArmed=false;
  }
  applyStrokeCalibration(){
    const profile=this.strokeCalibration.status.profile;
    if(!validateProfile(profile)||this.game.locked||!this.game.canAim)return false;
    this.endStrokeCalibration('Personal profile applied');
    return this.configureStroke(profile,this.sensitivity);
  }
  toggleHardwareLock(){
    if(!stickTransport(this.game.mode)||!this.game.remoteConnected)return {ok:false,reason:'Select connected StickS3 Controller'};
    if(!this.game.canAim)return {ok:false,reason:'Ignored: balls moving'};
    if(this.strokeCalibration.active)return {ok:false,reason:'Ignored: stroke calibration in progress'};
    if(this.motionAim.state!=='tracking')return {ok:false,reason:'Calibrate aim first'};
    if(this.game.locked){
      this.game.unlockAim();
      if(this.motionAim.reanchor(this.game.angle))this.hardwareTrim=0;
    }else this.game.lockAim();
    this.stroke.reset();this.strokeArmed=false;this.game.setPullback(0);
    return {ok:true,reason:this.game.locked?'Button: aim locked':'Button: aim unlocked'};
  }
  startMotionCalibration() {
    if (this.strokeCalibration.active || !stickTransport(this.game.mode) || !this.game.remoteConnected || !this.game.canAim || this.game.locked) return false;
    this.strokeCalibration.cancel();this.lastAimShotUid=this.game.lastShotUid;
    this.hardwareTrim = 0;
    this.motionAim.start(this.game.angle);
    return true;
  }
  fineAim(delta) {
    if (this.strokeCalibration.active || !this.game.canAim || this.game.locked || !Number.isFinite(delta)) return false;
    if (stickTransport(this.game.mode) && this.game.remoteConnected) {
      if (!this.game.setAimAngle(this.game.angle + delta)) return false;
      if (['tracking','calibrating'].includes(this.motionAim.state)) this.hardwareTrim += delta;
      return true;
    }
    return this.game.mode === Modes.KEYBOARD && this.game.setAimAngle(this.game.angle + delta);
  }
  get strokeStatus() {
    if (!stickTransport(this.game.mode)) return null;
    if(this.strokeCalibration.active)return {phase:'CALIBRATION',reason:'Stroke Lab active · gameplay strikes disabled'};
    if (!this.game.canAim) return {phase:'BUSY',reason:'Wait until all balls stop'};
    if (!this.game.locked) return {phase:'AIMING',reason:'Lock aim to arm the next stroke'};
    return this.stroke.status;
  }
  processStroke(sample,input=this.motionAim.linearAcceleration(sample)) {
    if (!this.game.remoteConnected||this.strokeCalibration.active) return null;
    if (!stickTransport(this.game.mode)||!this.game.canAim||!this.game.locked||this.motionAim.state!=='tracking') {
      if(this.strokeArmed){this.stroke.reset();this.strokeArmed=false;}
      return null;
    }
    if(!this.strokeArmed){this.stroke.reset();this.strokeArmed=true;this.game.setPullback(0);}
    if(!input)return null;
    const event=this.stroke.update(input);
    if (this.game.pullbackMm!==this.stroke.pullback) this.game.setPullback(this.stroke.pullback);
    if(!event)return null;
    this.lastStroke=event;
    const result=this.receive({type:'strike',shot_id:this.latestIds.hardware+1,angle_deg:this.game.angle,power:event.power},'hardware');
    return result;
  }
  receive(message, source) {
    if (!['hardware', 'simulation'].includes(source)) return this.result(false, 'unknown_source');
    if (!message || typeof message !== 'object' || Array.isArray(message)) return this.result(false, 'invalid_message');
    if (message.type === 'connection') {
      if (typeof message.connected !== 'boolean') return this.result(false, 'invalid_connection');
      this.game.setConnectionStatus(message.connected, source, transportOf(message));
      if (!message.connected) {
        this.telemetry[source] = null;
        if (source === 'hardware') { this.resetMotionAim(); this.buttonCounter = null; this.lastHardwareMs=null;this.buttonFeedback = 'Disconnected'; }
      }
      return this.result(true, 'connection');
    }
    if (!this.game.connections[source]) return this.result(false, 'disconnected');
    if (message.type === 'telemetry') {
      const next = {};
      for (const field of ['ax', 'ay', 'az', 'gx', 'gy', 'gz', 'tof_mm', 'hz', 'angle_deg', 'power']) {
        if (typeof message[field] === 'number' && Number.isFinite(message[field])) next[field] = message[field];
      }
      if(source==='hardware'){
        const transport=transportOf(message);
        if(transport&&transport!==this.game.hardwareTransport){
          this.game.setConnectionStatus(true,source,transport);
          this.resetMotionAim();this.buttonCounter=null;this.lastHardwareMs=null;
        }
        if(stickTransport(this.game.mode)&&!this.game.remoteConnected){
          this.telemetry.hardware=null;
          return this.result(false,'wrong_transport');
        }
        if(transport)next.transport=transport;
      }
      if (source === 'hardware' && Number.isSafeInteger(message.valid_frames) && message.valid_frames > 0) next.valid_frames = message.valid_frames;
      // Timestamps are optional; retain their declared clock domains independently.
      if (range(message.sensor_timestamp_ms, 0, Number.MAX_SAFE_INTEGER)) next.sensor_timestamp_ms = message.sensor_timestamp_ms;
      if (range(message.received_at_ms, 0, 8.64e15)) next.received_at_ms = message.received_at_ms;
      if (typeof message.esp_now_connected === 'boolean') next.esp_now_connected = message.esp_now_connected;
      if(source==='hardware'&&Number.isFinite(next.sensor_timestamp_ms)){
        const dt=this.lastHardwareMs===null?0:next.sensor_timestamp_ms-this.lastHardwareMs;
        this.lastHardwareMs=next.sensor_timestamp_ms;
        if(dt<0||dt>150){
          this.buttonCounter=null;this.buttonFeedback='Timing gap · recalibrate aim';
          this.resetMotionAim();this.motionAim.reason='Sensor timing interrupted; recalibrate';
          if(stickTransport(this.game.mode)&&this.game.canAim&&this.game.locked){this.game.unlockAim();this.game.setPullback(0);}
        }
      }
      let strokeInput=null;
      const capturing=this.strokeCalibration.phase==='capturing';
      const trialCount=capturing?this.strokeCalibration.total:0;
      if (source === 'hardware' && stickTransport(this.game.mode)) {
        const angle = this.motionAim.update(next);
        if (angle !== null) {
          // Re-anchor after the balls settle: the gesture itself cannot move the next aim.
          if(this.game.canAim&&!this.game.locked&&this.game.lastShotUid!==this.lastAimShotUid){
            this.lastAimShotUid=this.game.lastShotUid;
            if(this.motionAim.reanchor(this.game.angle))this.hardwareTrim=0;
          }
          if(this.motionAim.state==='tracking'&&Number.isFinite(this.motionAim.angle)){
            next.angle_deg=this.motionAim.angle;
            if(this.game.canAim&&!this.game.locked&&!this.strokeCalibration.active)this.game.setAimAngle(this.motionAim.angle+this.hardwareTrim);
          }
        }
        strokeInput=this.motionAim.linearAcceleration(next);
        if(strokeInput){this.lastStrokeSample={...strokeInput};if(this.strokeCalibration.active)this.strokeCalibration.update(strokeInput);}
        else if(this.strokeCalibration.active&&this.motionAim.state!=='tracking')this.strokeCalibration.cancel('Aim calibration lost · recalibrate aim first');
      }
      if (source==='hardware' && Number.isInteger(message.button_presses) && range(message.button_presses,0,0xffffffff)) {
        const count=message.button_presses, previous=this.buttonCounter;
        this.buttonCounter=count;
        next.button_presses=count;
        // Baseline on connect; consume presses even when game is busy.
        if(previous===null) this.buttonFeedback='Button connected';
        else if(count!==previous){
          const delta=(count-previous)>>>0;
          if(delta!==1) this.buttonFeedback='Skipped counter jump; press again';
          else this.buttonFeedback=this.toggleHardwareLock().reason;
        }
        next.button_feedback=this.buttonFeedback;
      }
      this.telemetry[source] = next;
      if(source==='hardware') {
        const strikeResult=this.processStroke(next,strokeInput);
        if(strokeInput){
          const detector=this.strokeCalibration.active?this.strokeCalibration.detector:this.stroke;
          this.strokeTrace.push({ms:strokeInput.timestamp_ms,raw:strokeInput.axial_g,filtered:capturing?detector?.filtered??null:this.strokeArmed?detector.filtered:null,fired:!!strikeResult?.ok||(capturing&&this.strokeCalibration.total>trialCount)});
          if(this.strokeTrace.length>170)this.strokeTrace.splice(0,this.strokeTrace.length-170);
        }
        if(this.lastStroke) next.power=this.lastStroke.power;
        if(strikeResult)return strikeResult;
      }
      return this.result(true, 'telemetry');
    }
    if(this.strokeCalibration.active&&source==='hardware'&&['aim','ready','strike','calibration'].includes(message.type)){
      if(message.type==='strike'&&Number.isSafeInteger(message.shot_id)&&message.shot_id>=0&&
        angleValid(message.angle_deg)&&range(message.power,1,100))this.latestIds.hardware=Math.max(this.latestIds.hardware,message.shot_id);
      return this.result(false,'stroke_calibration_active');
    }
    if (!matchesMode(this.game.mode,source)) return this.result(false, 'inactive_mode');
    if (message.type === 'aim') {
      if (!angleValid(message.angle_deg) || (message.power !== undefined && !range(message.power, 0, 100)) ||
          (message.pullback_mm !== undefined && !range(message.pullback_mm, 0, MAX_PULLBACK_MM))) return this.result(false, 'invalid_aim');
      if (!this.game.canAim) return this.result(false, 'state_rejected');
      // While locked, the pullback and power can change; angle stays fixed.
      if (!this.game.locked) this.game.setAimAngle(message.angle_deg);
      if (message.power !== undefined) this.game.setShotPower(message.power);
      if (message.pullback_mm !== undefined) this.game.setPullback(message.pullback_mm);
      return this.result(true, 'aim');
    }
    if (message.type === 'ready') return this.result(this.game.lockAim(), 'ready');
    if (message.type === 'calibration') {
      if (!this.game.unlockAim()) return this.result(false, 'state_rejected');
      this.game.setAimAngle(0);
      this.game.setPullback(0);
      return this.result(true, 'calibration');
    }
    if (message.type === 'strike') {
      if (!Number.isSafeInteger(message.shot_id) || message.shot_id < 0 || !angleValid(message.angle_deg) ||
          !range(message.power, 1, 100)) return this.result(false, 'invalid_strike');
      if (message.shot_id <= this.latestIds[source]) return this.result(false, 'duplicate_or_stale_shot');
      // Consume new valid events even when rejected by game state. Delayed replays cannot fire later.
      this.latestIds[source] = message.shot_id;
      const accepted = this.game.strike(message.power, { source, shotId: message.shot_id, angle: normalizeAngle(message.angle_deg) });
      return this.result(accepted, accepted ? 'strike_accepted' : 'strike_rejected');
    }
    return this.result(false, 'unknown_message');
  }
}
