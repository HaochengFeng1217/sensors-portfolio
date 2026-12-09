import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { WebSocket } from 'ws';
import { attachBridge } from '../server/bridge.mjs';
import { TelemetryForwarder } from '../server/telemetry-forwarder.mjs';
import { GameController, Modes } from '../src/game/controller.js';
import { GameProtocol } from '../src/communication/protocol.js';

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
async function until(predicate, timeout = 2000) {
  const start = Date.now();
  while (!predicate()) {
    if (Date.now() - start > timeout) throw new Error('Timed out waiting for test condition');
    await wait(10);
  }
}

test('normalized telemetry reaches game, remains read-only, expires and reconnects (synthetic fixture only)', async () => {
  const server = http.createServer();
  attachBridge(server);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = `ws://127.0.0.1:${server.address().port}/motion-pool`;
  const game = new GameController();
  const protocol = new GameProtocol(game);
  game.setControlMode(Modes.HARDWARE);
  const gameClient = new WebSocket(`${url}?role=game`);
  gameClient.on('message', raw => {
    const {message, source} = JSON.parse(raw);
    protocol.receive(message, source);
  });
  const states = [];
  const forwarder = new TelemetryForwarder({url: `${url}?role=controller`, staleMs: 400, reconnectMs: 100, onStatus: state => states.push(state)});
  const fixture = {ax: 0.1, ay: -0.2, az: 0.98, gx: 1, gy: 2, gz: 3,
    tof_mm: 150, sensor_timestamp_ms: 1234, esp_now_connected: true};
  try {
    await until(() => gameClient.readyState === WebSocket.OPEN);
    forwarder.start();
    await until(() => states.includes('bridge_online_waiting_for_sample'));
    assert.equal(forwarder.accept({ax: 1}), false);
    assert.equal(game.connections.hardware, false);
    assert.equal(forwarder.accept(fixture), true);
    await until(() => protocol.telemetry.hardware?.sensor_timestamp_ms === 1234);
    assert.equal(protocol.telemetry.hardware.tof_mm, 150);
    assert.ok(protocol.telemetry.hardware.received_at_ms > 0);
    assert.equal(protocol.telemetry.hardware.esp_now_connected, true);
    assert.equal(game.angle, 0);
    assert.equal(game.shots, 0);
    // Rate is measured over the actual receipt window, not a default 50 Hz.
    for (let i = 0; i < 7; i++) { await wait(50); forwarder.accept(fixture); }
    await until(() => protocol.telemetry.hardware?.hz > 0);
    await until(() => !game.connections.hardware);
    assert.equal(protocol.telemetry.hardware, null);
    // Explicit radio loss must not assert connection.
    assert.equal(forwarder.accept({...fixture, esp_now_connected: false}), false);
    assert.equal(game.connections.hardware, false);
    assert.equal(forwarder.accept({...fixture, esp_now_connected: undefined, tof_mm: -1}), true);
    await until(() => protocol.telemetry.hardware !== null);
    assert.equal('esp_now_connected' in protocol.telemetry.hardware, false);
    assert.equal('tof_mm' in protocol.telemetry.hardware, false);
    forwarder.socket.terminate();
    await until(() => states.filter(s => s === 'bridge_online_waiting_for_sample').length >= 2);
    assert.equal(game.connections.hardware, false);
    forwarder.accept(fixture);
    await until(() => game.connections.hardware);
    forwarder.sourceOffline();
    await until(() => !game.connections.hardware);
    assert.equal(game.shots, 0);
  } finally {
    forwarder.stop();
    gameClient.terminate();
    await new Promise(resolve => server.close(resolve));
  }
});

test('timestamp domains are optional and invalid timestamps are omitted', () => {
  const p = new GameProtocol(new GameController());
  p.receive({type: 'connection', connected: true}, 'hardware');
  p.receive({type: 'telemetry', sensor_timestamp_ms: -10, received_at_ms: 9e15}, 'hardware');
  assert.deepEqual(p.telemetry.hardware, {});
  p.receive({type: 'telemetry', sensor_timestamp_ms: 0, received_at_ms: 1700000000000}, 'hardware');
  assert.deepEqual(p.telemetry.hardware, {sensor_timestamp_ms: 0, received_at_ms: 1700000000000});
});
