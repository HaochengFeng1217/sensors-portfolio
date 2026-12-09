import { Modes, normalizeAngle } from '../game/controller.js';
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
  }
  result(ok, reason) {
    return this.lastResult = { ok, reason, type: 'game_state', ...this.game.getGameState() };
  }
  receive(message, source) {
    if (!['hardware', 'simulation'].includes(source)) return this.result(false, 'unknown_source');
    if (!message || typeof message !== 'object' || Array.isArray(message)) return this.result(false, 'invalid_message');
    if (message.type === 'connection') {
      if (typeof message.connected !== 'boolean') return this.result(false, 'invalid_connection');
      this.game.setConnectionStatus(message.connected, source);
      if (!message.connected) this.telemetry[source] = null;
      return this.result(true, 'connection');
    }
    if (!this.game.connections[source]) return this.result(false, 'disconnected');
    if (message.type === 'telemetry') {
      const next = {};
      for (const field of ['ax', 'ay', 'az', 'gx', 'gy', 'gz', 'tof_mm', 'hz', 'angle_deg', 'power']) {
        if (typeof message[field] === 'number' && Number.isFinite(message[field])) next[field] = message[field];
      }
      if (typeof message.esp_now_connected === 'boolean') next.esp_now_connected = message.esp_now_connected;
      this.telemetry[source] = next;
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
