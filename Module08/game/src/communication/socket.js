export class GameSocket {
  constructor(protocol, bridgeStatus) {
    this.protocol = protocol;
    this.bridgeStatus = bridgeStatus;
    this.socket = null;
    this.closed = false;
    this.reconnect = null;
    this.connect();
  }
  url(role) { return `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/motion-pool?role=${role}`; }
  connect() {
    if (this.closed) return;
    const ws = new WebSocket(this.url('game'));
    this.socket = ws;
    ws.onopen = () => this.bridgeStatus(true);
    ws.onmessage = e => {
      try {
        const envelope = JSON.parse(e.data);
        const result = this.protocol.receive(envelope.message, envelope.source);
        this.send(result);
      } catch {
        this.send({ type: 'game_state', ok: false, reason: 'invalid_json', ...this.protocol.game.getGameState() });
      }
    };
    ws.onclose = () => {
      this.bridgeStatus(false);
      this.protocol.receive({ type: 'connection', connected: false }, 'hardware');
      this.protocol.receive({ type: 'connection', connected: false }, 'simulation');
      if (!this.closed) this.reconnect = setTimeout(() => this.connect(), 1500);
    };
    ws.onerror = () => this.bridgeStatus(false);
  }
  send(value) { if (this.socket?.readyState === WebSocket.OPEN) this.socket.send(JSON.stringify(value)); }
  stop() { this.closed = true; clearTimeout(this.reconnect); this.socket?.close(); }
}

export class DebugSimulator {
  constructor(gameSocket, onStatus = () => {}) { this.gameSocket = gameSocket; this.onStatus = onStatus; this.socket = null; this.shotId = 0; }
  connect() {
    if (this.socket && this.socket.readyState < WebSocket.CLOSING) return;
    this.socket = new WebSocket(this.gameSocket.url('simulator'));
    this.socket.onopen = () => { this.send({ type: 'connection', connected: true }); this.onStatus(true); };
    this.socket.onclose = () => this.onStatus(false);
    this.socket.onerror = () => this.onStatus(false);
  }
  send(message) {
    if (this.socket?.readyState !== WebSocket.OPEN) return false;
    this.socket.send(JSON.stringify(message));
    return true;
  }
  disconnect() { this.send({ type: 'connection', connected: false }); this.socket?.close(); }
  aim(angle, power, pullback) { return this.send({ type: 'aim', angle_deg: angle, power, pullback_mm: pullback }); }
  strike(angle, power) { return this.send({ type: 'strike', shot_id: ++this.shotId, angle_deg: angle, power }); }
}
