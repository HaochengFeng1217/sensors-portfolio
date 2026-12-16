import { PoolPhysics } from '../physics/pool-physics.js';
import { EightBallMatch, GameTypes } from './eight-ball.js';
export { GameTypes };
import { MAX_PULLBACK_MM } from '../physics/config.js';

export const States = Object.freeze({ AIMING: 'AIMING', READY: 'READY', BACKSWING: 'BACKSWING',
  STRIKING: 'STRIKING', BALLS_MOVING: 'BALLS_MOVING', FINISHED: 'FINISHED', FAULT: 'FAULT' });
export const Modes = Object.freeze({ KEYBOARD: 'keyboard', HARDWARE: 'sticks3', DIRECT_WIFI: 'sticks3-wifi', SENSOR_LAB: 'sensor-lab', SIMULATION: 'simulation' });
export const stickTransport = mode => mode===Modes.HARDWARE?'usb':mode===Modes.DIRECT_WIFI?'wifi':null;
export const normalizeAngle = angle => ((angle % 360) + 360) % 360;
const validPower = power => Number.isFinite(power) && power >= 0 && power <= 100;
const aimStates = new Set([States.AIMING, States.READY, States.BACKSWING]);
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

export class GameController {
  constructor(onEvent = () => {}) {
    this.onEvent = onEvent;
    this.physics = new PoolPhysics(event => this.handlePhysicsEvent(event));
    this.mode = Modes.KEYBOARD;
    this.gameType=GameTypes.PRACTICE;
    this.match=new EightBallMatch();
    this.shotSerial=0;
    this.connections = { hardware: false, 'sensor-lab': false, simulation: false };
    this.hardwareTransport = null;
    this.resetGame();
  }
  resetGame() {
    this.physics.reset();
    this.match.reset();
    this.angle = 0;
    this.power = 65;
    this.pullbackMm = 65;
    this.locked = false;
    this.shots = 0;
    this.scratch = false;
    this.strikeAnimation = null;
    this.lastShotId = null;
    this.lastShotUid=null;
    this.state = this.readyState();
    this.onEvent({ type: 'reset' });
    return true;
  }
  get remainingNumbers(){return this.physics.active.map(ball=>ball.number).filter(n=>n>0);}
  get firstContactTargets() {
    return this.gameType===GameTypes.VERSUS&&this.canAim ? this.match.firstContactTargets(this.remainingNumbers) : null;
  }

  setGameType(type){
    if(!Object.values(GameTypes).includes(type)||this.strikeAnimation||this.state===States.BALLS_MOVING)return false;
    if(type===this.gameType)return true;
    this.gameType=type;return this.resetGame();
  }
  setPlayerName(index,name){return this.match.rename(index,name);}
  get connectionSource() { if (this.mode === Modes.SENSOR_LAB) return 'sensor-lab';
    return this.mode === Modes.SIMULATION ? 'simulation' : 'hardware'; }
  get remoteConnected() {
    const transport=stickTransport(this.mode);
    return this.connections[this.connectionSource]&&(!transport||transport===this.hardwareTransport);
  }
  readyState() {
    return this.mode !== Modes.KEYBOARD && !this.remoteConnected ? States.FAULT : States.AIMING;
  }
  get canAim() { return aimStates.has(this.state) && !this.strikeAnimation; }
  setAimAngle(angleDeg) {
    if (!this.canAim || this.locked || !Number.isFinite(angleDeg)) return false;
    this.angle = normalizeAngle(angleDeg);
    return true;
  }
  setShotPower(power) {
    if (!this.canAim || !validPower(power)) return false;
    this.power = power;
    return true;
  }
  setPullback(distanceMm) {
    if (!this.canAim || !Number.isFinite(distanceMm) || distanceMm < 0 || distanceMm > MAX_PULLBACK_MM) return false;
    this.pullbackMm = distanceMm;
    if (this.locked) this.state = distanceMm > 0 ? States.BACKSWING : States.READY;
    return true;
  }
  lockAim() {
    if (!this.canAim) return false;
    this.locked = true;
    this.state = States.READY;
    return true;
  }
  unlockAim() {
    if (!this.canAim) return false;
    this.locked = false;
    this.state = States.AIMING;
    return true;
  }
  strike(power = this.power, { source = 'keyboard', shotId = null, angle = this.angle } = {}) {
    if (!this.canAim || !this.physics.canStrike() || !validPower(power) || power <= 0 || !Number.isFinite(angle)) return false;
    if (source === 'keyboard' ? this.mode !== Modes.KEYBOARD :
      (source !== this.connectionSource || this.mode === Modes.KEYBOARD || !this.remoteConnected)) return false;
    const requestedAngle = normalizeAngle(angle);
    const angleError = Math.abs(((requestedAngle - this.angle + 540) % 360) - 180);
    if (this.locked && angleError > 1) return false;
    if (!this.locked) this.angle = requestedAngle;
    this.power = power;
    this.lockAim();
    const initialPullbackMm = this.pullbackMm;
    this.pullbackMm = Math.max(this.pullbackMm, Math.min(220, 25 + power * 1.7));
    this.state = States.BACKSWING;
    this.strikeAnimation = { source, shotId, time: 0, initialPullbackMm, pullbackMm: this.pullbackMm, duration: 0.27, angle: this.angle, power, player:this.gameType===GameTypes.VERSUS?this.match.active:null };
    return true;
  }
  setConnectionStatus(connected, source = 'hardware', transport = null) {
    if (!Object.hasOwn(this.connections, source)) return false;
    this.connections[source] = Boolean(connected);
    if(source==='hardware')this.hardwareTransport=connected?(transport??this.hardwareTransport??'usb'):null;
    if (this.mode !== Modes.KEYBOARD && source === this.connectionSource) {
      if (!this.remoteConnected && this.state !== States.BALLS_MOVING && this.state !== States.FINISHED) {
        this.strikeAnimation = null;
        this.locked = false;
        this.state = States.FAULT;
      } else if (this.remoteConnected && this.state === States.FAULT) this.state = States.AIMING;
    }
    return true;
  }
  setControlMode(mode) {
    if (!Object.values(Modes).includes(mode)) return false;
    if (mode === this.mode) return true;
    this.mode = mode;
    if (this.state !== States.BALLS_MOVING && this.state !== States.FINISHED) {
      this.strikeAnimation = null;
      this.locked = false;
      this.state = this.readyState();
    }
    return true;
  }
  get cuePullbackMm() {
    const anim = this.strikeAnimation;
    if (!anim) return this.pullbackMm;
    if (anim.time < 0.11) return anim.initialPullbackMm + (anim.pullbackMm - anim.initialPullbackMm) * anim.time / 0.11;
    const t = clamp((anim.time - 0.11) / (anim.duration - 0.11), 0, 1);
    return anim.pullbackMm * (1 - t * t);
  }
  update(seconds) {
    const dt = clamp(seconds, 0, 0.1);
    let physicsDt = dt;
    if (this.strikeAnimation) {
      const anim = this.strikeAnimation;
      anim.time += dt;
      physicsDt = 0;
      if (anim.time >= 0.11) this.state = States.STRIKING;
      if (anim.time >= anim.duration) {
        const accepted = this.physics.strike(anim.angle, anim.power);
        this.strikeAnimation = null;
        if (accepted) {
          this.shots++;
          this.lastShotUid=++this.shotSerial;
          this.lastShotId = anim.shotId;
          if(this.gameType===GameTypes.VERSUS)this.match.begin(this.remainingNumbers,this.lastShotUid);
          this.scratch = false;
          this.state = States.BALLS_MOVING;
          this.onEvent({ type: 'strike', speed: anim.power / 100, shotId: anim.shotId, shotUid:this.lastShotUid, player:anim.player });
          physicsDt = Math.max(0, anim.time - anim.duration);
        } else {
          this.locked = false;
          this.state = this.readyState();
        }
      }
    }
    if (this.state === States.BALLS_MOVING) {
      this.physics.update(physicsDt);
      if (this.physics.atRest) {
        if (this.physics.cue.pocketed) {
          this.physics.respotCue();
          this.onEvent({ type: 'respot' });
        }
        const result=this.gameType===GameTypes.VERSUS?this.match.complete():null;
        if(result?.respotEight){
          if(!this.physics.respotBall(8)){
            // This cannot normally occur on a legal table. End safely rather than leave a missing 8.
            this.match.winner=1-result.player; result.winner=this.match.winner;
            result.message='Unable to re-spot 8-ball · rack ended';
          }else this.onEvent({type:'respot',number:8});
        }
        this.locked = false;
        const finished=this.gameType===GameTypes.VERSUS?this.match.winner!==null:this.physics.remaining===0;
        this.state=finished?States.FINISHED:this.readyState();
        if(result)this.onEvent({type:'turn_complete',...result});
        this.onEvent({type:'shot_end',shotUid:this.lastShotUid});
        if (finished) this.onEvent({ type: 'finished',winner:this.match.winner });
      }
    }
  }
  handlePhysicsEvent(event) {
    if (event.type === 'pocket' && event.number === 0) this.scratch = true;
    if(this.gameType===GameTypes.VERSUS)this.match.event(event);
    this.onEvent(event);
  }
  getGameState() {
    return { state: this.state, angle_deg: this.angle, power: this.power,
      pullback_mm: this.pullbackMm, locked: this.locked, shots: this.shots,
      score: 15 - this.physics.remaining, remaining_balls: this.physics.remaining,
      shot_id: this.lastShotId, shot_uid:this.lastShotUid, game_type:this.gameType,
      match:this.gameType===GameTypes.VERSUS?this.match.snapshot(this.remainingNumbers):null, scratch: this.scratch, mode: this.mode,
      connected: this.connections.hardware, sensor_lab_connected: this.connections['sensor-lab'], simulation_connected: this.connections.simulation };
  }
}
