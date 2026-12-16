import { stickTransport } from '../game/controller.js';

const activePhases = new Set(['connecting', 'live', 'stopping']);
const labels = { usb: 'USB', wifi: 'Wi-Fi' };

export class ControllerPanel {
  constructor(game, transport) {
    this.game = game;
    this.transport = transport;
    this.label = labels[transport];
    this.panel = document.getElementById(`direct-${transport}-panel`);
    this.button = document.getElementById(`direct-${transport}-toggle`);
    this.status = document.getElementById(`direct-${transport}-status`);
    this.state = null;
    this.requestError = '';
    this.actionError = '';
    this.pending = false;
    this.button.onclick = () => this.request(activePhases.has(this.state?.phase) ? 'DELETE' : 'POST');
    this.panel.ontoggle = () => { if (this.panel.open && !this.pending) this.request('GET'); };
    setInterval(() => { if (!this.panel.hidden && this.panel.open && !this.pending) this.request('GET'); }, 1000);
    this.refresh();
  }

  async request(method) {
    if (this.pending) return;
    this.pending = true;
    if (method !== 'GET') this.actionError = '';
    this.refresh();
    try {
      const response = await fetch(`/api/sticks3/${this.transport}`, { method, headers: { 'X-Motion-Pool-Control': '1' } });
      const state = await response.json();
      if (!response.ok) throw new Error(state.error || 'Local controller controls are unavailable.');
      this.state = state;
      this.requestError = '';
    } catch (error) {
      const message = error instanceof SyntaxError ? 'Use the local Motion Pool launcher for controller controls.' : error.message;
      if (method === 'GET') { this.state = null; this.requestError = message; }
      else this.actionError = message;
    } finally {
      this.pending = false;
      this.refresh();
    }
  }

  refresh() {
    const show = stickTransport(this.game.mode) === this.transport;
    if (show && this.panel.hidden) {
      this.panel.hidden = false;
      this.panel.open = true;
    }
    this.panel.hidden = !show;
    const phase = this.state?.phase;
    const other = this.state?.activeTransport;
    const otherActive = other && other !== this.transport;
    this.button.disabled = !this.state || this.pending || phase === 'stopping' || Boolean(otherActive);
    const buttonText = `${activePhases.has(phase) ? 'Disconnect' : 'Connect'} ${this.label}`;
    if (this.button.textContent !== buttonText) this.button.textContent = buttonText;
    const frames = this.state?.frames.toLocaleString();
    const capture = this.state?.capture ? ` · ${this.state.capture}` : '';
    const copy = {
      idle: `${this.label} bridge stopped.`, connecting: 'Waiting for valid StickS3 frames…',
      live: `Receiving · ${frames} frames · ${this.state?.hz.toFixed(1)} Hz`,
      stopping: `Stopping ${this.label} bridge…`, error: `${this.label} bridge stopped unexpectedly. Try connecting again.`
    };
    const message = this.requestError || this.actionError || (otherActive && `Select StickS3 · ${other === 'wifi' ? 'Direct Wi-Fi' : 'USB'} to disconnect it first.`) ||
      this.state?.detail || `${copy[phase] || 'Checking local bridge…'}${capture}`;
    if (this.status.textContent !== message) this.status.textContent = message;
  }
}
