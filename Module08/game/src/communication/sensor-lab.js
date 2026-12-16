import { Modes, States, normalizeAngle } from '../game/controller.js';
import { MAX_PULLBACK_MM } from '../physics/config.js';

const axes = ['ax', 'ay', 'az', 'gx', 'gy', 'gz'];
const sources = new Set(['connection', 'aim', 'ready', 'motion', 'calibration', 'strike']);
const validPower = value => Number.isFinite(value) && value >= 0 && value <= 100;
const validAngle = value => Number.isFinite(value) && Math.abs(value) <= 360;
const validPullback = value => Number.isFinite(value) && value >= 0 && value <= 350;
const validShot = value => Number.isSafeInteger(value) && value > 0;
const timeoutMs = 1000;

export function sensorLabEndpoint(value) {
  const url = new URL(value || 'http://127.0.0.1:8766');
  if (url.protocol !== 'http:' || !['127.0.0.1', 'localhost'].includes(url.hostname) ||
      url.username || url.password) throw new Error('Use a local Sensor Lab URL such as http://127.0.0.1:8766');
  return new URL('/ws/game', url.origin.replace('http:', 'ws:')).href;
}

export class SensorLabClient {
  constructor(game, { now = () => performance.now(), WebSocketClass = globalThis.WebSocket } = {}) {
    this.game = game;
    this.now = now;
    this.WebSocketClass = WebSocketClass;
    this.endpoint = sensorLabEndpoint();
    this.socket = null;
    this.nextConnect = 0;
    this.latestShot = 0;
    this.note = 'Start Sensor Lab and select the MiniKit port.';
    this.clearLink();
  }

  get online() { return this.socket?.readyState === 1; }

  setAddress(value) {
    this.endpoint = sensorLabEndpoint(value);
    this.disconnect();
    this.nextConnect = 0;
    this.note = 'Connecting to Sensor Lab';
  }

  clearLink() {
    this.game.setConnectionStatus(false, 'sensor-lab');
    this.bridgeSession = null;
    this.epoch = null;
    this.status = null;
    this.statusSession = null;
    this.statusEpoch = null;
    this.telemetry = {};
    this.trim = 0;
    this.baseAngle = null;
  }

  disconnect() {
    const socket = this.socket;
    this.socket = null;
    socket?.close();
    this.clearLink();
  }

  tick() {
    if (this.game.mode !== Modes.SENSOR_LAB) {
      if (this.socket) this.disconnect();
      return;
    }
    const now = this.now();
    if (this.socket && now - this.lastState > timeoutMs) {
      this.disconnect();
      this.note = 'Waiting for a fresh Sensor Lab connection';
    }
    if (!this.socket && now >= this.nextConnect) this.connect(now);
    if (this.online && now - this.lastWrite >= 150) this.sendState();
  }

  connect(now) {
    this.nextConnect = now + 1500;
    this.lastState = now;
    let socket;
    try { socket = new this.WebSocketClass(this.endpoint); }
    catch { this.note = 'Could not open the local Sensor Lab socket'; return; }
    this.socket = socket;
    socket.onopen = () => {
      if (this.socket !== socket) return;
      this.note = 'Sensor Lab online · waiting for MiniKit data';
      this.sendState();
    };
    socket.onmessage = event => {
      if (this.socket !== socket || typeof event.data !== 'string' || event.data.length > 65536) return;
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      this.handle(message);
    };
    socket.onclose = () => {
      if (this.socket !== socket) return;
      this.socket = null;
      this.clearLink();
      this.note = 'Sensor Lab disconnected · check the local service and close any other game tab';
    };
  }

  send(payload) {
    if (!this.online) return false;
    this.socket.send(JSON.stringify(payload));
    return true;
  }

  sendState(reply = {}) {
    const game = this.game.getGameState();
    // Sensor Lab treats READY as the armed interval, including the pullback preview.
    const state = game.state === States.BACKSWING && !this.game.strikeAnimation ? States.READY : game.state;
    this.lastWrite = this.now();
    this.send({type:'game_state', state, controlMode:'sticks3', angleDeg:game.angle_deg,
      score:game.score, power:game.power, shots:game.shots, shot_id:game.shot_id, ...reply});
  }

  updateTelemetry(message) {
    const { controller, telemetry } = message;
    if (!controller || !telemetry || typeof controller.connected !== 'boolean') return;
    if (this.bridgeSession !== null &&
        (message.bridge_session !== this.bridgeSession || message.control_epoch < this.epoch)) return;
    this.lastState = this.now();
    this.status = controller;
    this.statusSession = message.bridge_session;
    this.statusEpoch = message.control_epoch;
    if (controller.connected !== true || controller.imu_healthy !== true) {
      this.game.setConnectionStatus(false, 'sensor-lab');
    }
    const data = {};
    if (controller.connected && controller.imu_healthy && telemetry.imu_valid === true) {
      for (const axis of axes) if (Number.isFinite(telemetry[axis])) data[axis] = telemetry[axis];
    }
    if (controller.connected && telemetry.tof_valid === true &&
        Number.isFinite(telemetry.distance_mm) && telemetry.distance_mm > 0 && telemetry.distance_mm < 65535) data.tof_mm = telemetry.distance_mm;
    const timestamp = typeof telemetry.host_timestamp === 'string' ? Date.parse(telemetry.host_timestamp) : NaN;
    if (controller.connected && Number.isFinite(timestamp)) data.received_at_ms = timestamp;
    if (controller.connected && Number.isFinite(telemetry.device_timestamp_ms)) data.sensor_timestamp_ms = telemetry.device_timestamp_ms;
    if (Number.isFinite(telemetry.receive_hz)) data.hz = telemetry.receive_hz;
    if (typeof telemetry.espnow_state === 'string') data.esp_now_connected = telemetry.espnow_state === 'LINK';
    if (controller.calibrated && validAngle(controller.angle_deg)) data.angle_deg = controller.angle_deg;
    if (controller.calibrated && validPower(controller.power)) data.power = controller.power;
    this.telemetry = data;
  }

  handle(message) {
    if (this.game.mode !== Modes.SENSOR_LAB || !message || typeof message !== 'object') return;
    if (message.type === 'controller_response') {
      this.note = message.ok ? 'Sensor Lab accepted the request.' : String(message.error || 'Request rejected');
      return;
    }
    const {type, bridge_session:session, control_epoch:epoch, event_age_ms:age} = message;
    if (typeof session !== 'string' || !session || !Number.isSafeInteger(epoch) || epoch < 0 ||
        !Number.isFinite(age) || age < 0 || message.simulation === true) return;
    if (age > 250 && type !== 'strike') return;
    if (type === 'controller_state') { this.updateTelemetry(message); return; }
    if (!sources.has(type)) return;
    if (type === 'connection') {
      if (typeof message.connected !== 'boolean' || (this.bridgeSession !== null &&
          (session !== this.bridgeSession || epoch < this.epoch))) return;
      if (this.bridgeSession !== session || this.epoch !== epoch) {
        this.game.setConnectionStatus(false, 'sensor-lab');
        this.bridgeSession = session;
        this.epoch = epoch;
        this.trim = 0;
        this.baseAngle = null;
      }
      this.game.setConnectionStatus(message.connected && this.statusSession === session && this.statusEpoch === epoch &&
        this.status?.connected === true &&
        this.status.imu_healthy === true && this.now() - this.lastState <= timeoutMs, 'sensor-lab');
      return;
    }
    if (session !== this.bridgeSession || epoch !== this.epoch || this.statusSession !== session ||
        this.statusEpoch !== epoch || this.now() - this.lastState > timeoutMs) return;

    if (type === 'strike') {
      if (!validShot(message.shot_id) || !validAngle(message.angle_deg) || !validPower(message.power) || message.power === 0) return;
      const duplicate = message.shot_id <= this.latestShot;
      this.latestShot = Math.max(this.latestShot, message.shot_id);
      const accepted = !duplicate && age <= 250 && this.game.remoteConnected && this.status?.calibrated === true &&
        this.status.imu_healthy === true && this.game.locked && this.game.strike(message.power, {
          source:'sensor-lab', shotId:message.shot_id, angle:normalizeAngle(message.angle_deg + this.trim)
        });
      this.sendState({shot_id:message.shot_id, accepted, reason:accepted ? 'strike_accepted' :
        duplicate || age > 250 ? 'duplicate_or_stale_shot' : 'strike_rejected'});
      return;
    }

    if (!this.game.remoteConnected || !this.game.canAim) return;
    if (type === 'calibration') {
      this.game.unlockAim();
      this.game.setPullback(0);
    } else if (this.status?.calibrated === true) {
      if (type === 'aim' && !this.game.locked && validAngle(message.angle_deg)) {
        this.baseAngle = message.angle_deg;
        this.game.setAimAngle(this.baseAngle + this.trim);
      } else if (type === 'ready' && !this.game.locked && this.baseAngle !== null) {
        this.game.setPullback(0);
        this.game.lockAim();
        this.sendState();
      } else if (type === 'motion' && this.game.locked) {
        if (validPower(message.power)) this.game.setShotPower(message.power);
        if (validPullback(message.pullback_mm)) this.game.setPullback(Math.min(message.pullback_mm, MAX_PULLBACK_MM));
      }
    }
  }

  fineAim(delta) {
    if (this.game.mode !== Modes.SENSOR_LAB || this.status?.calibrated !== true || !this.game.remoteConnected ||
        this.baseAngle === null || !this.game.setAimAngle(this.game.angle + delta)) return false;
    this.trim = normalizeAngle(this.trim + delta + 180) - 180;
    return true;
  }

  calibrate() {
    if (!this.game.remoteConnected || !this.game.canAim) return false;
    this.trim = 0;
    this.sendState();
    return this.send({type:'controller_calibrate'});
  }
}
