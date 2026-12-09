import { Modes, normalizeAngle } from '../game/controller.js';
import { RelativeImuAim } from '../controls/motion-aim.js';
import { ImuStrokeDetector } from '../controls/imu-stroke.js';
import { MAX_PULLBACK_MM } from '../physics/config.js';
const range = (v, min, max) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
const angleValid = value => range(value, -360, 360);
const modeFor = source => source === 'simulation' ? Modes.SIMULATION : Modes.HARDWARE;

export class GameProtocol {
  constructor(game) {
    this.game = game;
    this.latestIds = { hardware: -1, simulation: -1 };
    this.telemetry = { hardware: null, simulation: null };
    this.lastResult = null;
    this.motionAim = new RelativeImuAim();
    this.hardwareTrim = 0;
    this.stroke = new ImuStrokeDetector();
    this.strokeArmed = false;
    this.lastStroke = null;
    this.buttonCounter = null;
  }
  result(ok, reason) {
    return this.lastResult = { ok, reason, type: 'game_state', ...this.game.getGameState() };
  }
  resetMotionAim() { this.motionAim.reset(); this.hardwareTrim = 0; this.stroke.reset(); this.strokeArmed = false; this.lastStroke = null; }
  startMotionCalibration() {
    if (this.game.mode !== Modes.HARDWARE || !this.game.connections.hardware || !this.game.canAim || this.game.locked) return false;
    this.hardwareTrim = 0;
    this.motionAim.start(this.game.angle);
    return true;
  }
  fineAim(delta) {
    if (!this.game.canAim || this.game.locked || !Number.isFinite(delta)) return false;
    if (this.game.mode === Modes.HARDWARE && this.game.connections.hardware) {
      if (!this.game.setAimAngle(this.game.angle + delta)) return false;
      if (['tracking','calibrating'].includes(this.motionAim.state)) this.hardwareTrim += delta;
      return true;
    }
    return this.game.mode === Modes.KEYBOARD && this.game.setAimAngle(this.game.angle + delta);
  }
  get strokeStatus() {
    if (this.game.mode !== Modes.HARDWARE) return null;
    if (!this.game.canAim) return {phase:'BUSY',reason:'Wait until all balls stop'};
    if (!this.game.locked) return {phase:'AIMING',reason:'Lock aim to arm the next stroke'};
    return this.stroke.status;
  }
  processStroke(sample) {
    if (!this.game.connections.hardware) return null;
    if (this.game.mode!==Modes.HARDWARE||!this.game.canAim||!this.game.locked||this.motionAim.state!=='tracking') {
      if(this.strokeArmed){this.stroke.reset();this.strokeArmed=false;}
      return null;
    }
    if(!this.strokeArmed){this.stroke.reset();this.strokeArmed=true;this.game.setPullback(0);}
    const input=this.motionAim.linearAcceleration(sample);if(!input)return null;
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
      this.game.setConnectionStatus(message.connected, source);
      if (!message.connected) {
        this.telemetry[source] = null;
        if (source === 'hardware') { this.resetMotionAim(); this.buttonCounter = null; }
      }
      return this.result(true, 'connection');
    }
    if (!this.game.connections[source]) return this.result(false, 'disconnected');
    if (message.type === 'telemetry') {
      const next = {};
      for (const field of ['ax', 'ay', 'az', 'gx', 'gy', 'gz', 'tof_mm', 'hz', 'angle_deg', 'power']) {
        if (typeof message[field] === 'number' && Number.isFinite(message[field])) next[field] = message[field];
      }
      // Timestamps are optional; retain their declared clock domains independently.
      if (range(message.sensor_timestamp_ms, 0, Number.MAX_SAFE_INTEGER)) next.sensor_timestamp_ms = message.sensor_timestamp_ms;
      if (range(message.received_at_ms, 0, 8.64e15)) next.received_at_ms = message.received_at_ms;
      if (typeof message.esp_now_connected === 'boolean') next.esp_now_connected = message.esp_now_connected;
      if (source === 'hardware' && this.game.mode === Modes.HARDWARE) {
        const angle = this.motionAim.update(next);
        if (angle !== null) {
          next.angle_deg = angle;
          if (this.game.canAim && !this.game.locked) this.game.setAimAngle(angle + this.hardwareTrim);
        }
      }
      if (source==='hardware' && Number.isInteger(message.button_presses) && range(message.button_presses,0,0xffffffff)) {
        const count=message.button_presses, previous=this.buttonCounter;
        this.buttonCounter=count;
        // Baseline on connect; consume presses even when game is busy.
        if(previous!==null && ((count-previous)>>>0)===1 && this.game.mode===Modes.HARDWARE && this.game.canAim && this.motionAim.state==='tracking'){
          if(this.game.locked)this.game.unlockAim();else this.game.lockAim();
          this.stroke.reset();this.strokeArmed=false;
          this.game.setPullback(0);
        }
      }
      this.telemetry[source] = next;
      if(source==='hardware') {
        const strikeResult=this.processStroke(next);
        if(this.lastStroke) next.power=this.lastStroke.power;
        if(strikeResult)return strikeResult;
      }
      return this.result(true, 'telemetry');
    }
    if (this.game.mode !== modeFor(source)) return this.result(false, 'inactive_mode');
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
