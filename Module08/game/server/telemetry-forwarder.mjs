// Task 1: normalized game telemetry transport, NOT a Sensor Lab packet parser.
// Call accept() only from the existing, verified serial owner or its live feed.
// This module never opens a serial device and cannot send aim/strike commands.
let wsModule;
try { wsModule = await import('ws'); }
catch { wsModule = await import('../vendor/ws/wrapper.mjs'); }
const { WebSocket } = wsModule;
const axes = ['ax', 'ay', 'az', 'gx', 'gy', 'gz'];
const finite = value => typeof value === 'number' && Number.isFinite(value);

export class TelemetryForwarder {
  constructor({ url = 'ws://127.0.0.1:8765/motion-pool?role=controller',
    transport = null, staleMs = 1000, reconnectMs = 1500, onStatus = () => {} } = {}) {
    const endpoint = new URL(url);
    if (endpoint.protocol !== 'ws:' || endpoint.hostname !== '127.0.0.1' ||
        endpoint.pathname !== '/motion-pool' || endpoint.searchParams.get('role') !== 'controller') {
      throw new Error('Expected a loopback Motion Pool controller endpoint');
    }
    if (!finite(staleMs) || staleMs < 100 || !finite(reconnectMs) || reconnectMs < 100) {
      throw new Error('Invalid timeout');
    }
    Object.assign(this, { url, transport, staleMs, reconnectMs, onStatus });
    this.socket = null;
    this.running = false;
    this.connected = false;
    this.lastSample = -Infinity;
    this.arrivals = [];
  }
  start() {
    if (this.running) return;
    this.running = true;
    this.connect();
    this.watchdog = setInterval(() => {
      if (performance.now() - this.lastSample >= this.staleMs) this.sourceOffline();
    }, Math.min(100, this.staleMs / 2));
  }
  connect() {
    if (!this.running) return;
    const ws = this.socket = new WebSocket(this.url);
    ws.on('open', () => { if (this.socket === ws) this.onStatus('bridge_online_waiting_for_sample'); });
    ws.on('error', () => {}); // The close handler owns retry scheduling.
    ws.on('close', (code, reason) => {
      if (this.socket !== ws) return;
      this.connected = false;
      // Do not compete with another active controller for the single bridge slot.
      if (code === 1000 && reason.toString() === 'Replaced by another controller') {
        this.stop();
        this.onStatus('controller_replaced');
        return;
      }
      this.onStatus('bridge_offline');
      if (this.running) this.retry = setTimeout(() => this.connect(), this.reconnectMs);
    });
  }
  send(message) {
    if (this.socket?.readyState !== WebSocket.OPEN) return false;
    // Do not accumulate stale samples when the game cannot keep up.
    if (this.socket.bufferedAmount > 65536) { this.socket.terminate(); return false; }
    this.socket.send(JSON.stringify(message));
    return true;
  }
  accept(sample) {
    if (!this.running || !sample || !axes.every(key => finite(sample[key]))) return false;
    // Never infer a radio connection from mere USB/WebSocket connectivity.
    if (sample.esp_now_connected === false) { this.sourceOffline(); return false; }
    const now = performance.now();
    if (now - this.lastSample >= this.staleMs) this.arrivals = [];
    this.lastSample = now;
    this.arrivals.push(now);
    this.arrivals = this.arrivals.filter(t => now - t <= 1000).slice(-2000);
    const telemetry = { type: 'telemetry', received_at_ms: Date.now() };
    for (const key of axes) telemetry[key] = sample[key];
    if (['usb', 'wifi'].includes(this.transport)) telemetry.transport = this.transport;
    if (Number.isSafeInteger(sample.valid_frames) && sample.valid_frames > 0) telemetry.valid_frames = sample.valid_frames;
    if (Number.isInteger(sample.button_presses) && sample.button_presses >= 0 && sample.button_presses <= 0xffffffff) telemetry.button_presses = sample.button_presses;
    if (finite(sample.tof_mm) && sample.tof_mm >= 0) telemetry.tof_mm = sample.tof_mm;
    if (finite(sample.sensor_timestamp_ms) && sample.sensor_timestamp_ms >= 0 &&
        sample.sensor_timestamp_ms <= Number.MAX_SAFE_INTEGER) telemetry.sensor_timestamp_ms = sample.sensor_timestamp_ms;
    if (typeof sample.esp_now_connected === 'boolean') telemetry.esp_now_connected = sample.esp_now_connected;
    const span = now - this.arrivals[0];
    if (this.arrivals.length > 1 && span >= 250) telemetry.hz = (this.arrivals.length - 1) * 1000 / span;
    // No replay on reconnect: connection is asserted only on a new valid sample.
    if (!this.connected) {
      if (!this.send({ type: 'connection', connected: true })) return false;
      this.connected = true;
      this.onStatus('live_samples');
    }
    return this.send(telemetry);
  }
  sourceOffline() {
    this.lastSample = -Infinity;
    this.arrivals = [];
    if (!this.connected) return;
    this.send({ type: 'connection', connected: false });
    this.connected = false;
    this.onStatus('source_offline');
  }
  stop() {
    this.running = false;
    clearInterval(this.watchdog);
    clearTimeout(this.retry);
    this.sourceOffline();
    this.socket?.close();
  }
}
