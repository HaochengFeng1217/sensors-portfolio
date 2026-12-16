// Read USB through one Python process, record real samples, and forward normalized telemetry.
// ToF and ESP-NOW remain unknown. This program cannot send cue motion or strike commands.
import { spawn } from 'node:child_process';
import { createWriteStream, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import readline from 'node:readline';
import { parseArgs } from 'node:util';
import { parseMp1 } from './mp1-protocol.mjs';
import { TelemetryForwarder } from './telemetry-forwarder.mjs';
const { values } = parseArgs({ options: {
  port: { type: 'string' }, python: { type: 'string', default: process.platform === 'win32' ? 'python' : 'python3' },
  'log-dir': { type: 'string', default: 'measurements' },
  ws: { type: 'string', default: 'ws://127.0.0.1:8765/motion-pool?role=controller' }
} });
if (!values.port) { console.error('Usage: node server/sticks3-usb.mjs --port <COM or /dev/cu.*> [--python <path>]'); process.exit(2); }
const dir = resolve(values['log-dir']);
mkdirSync(dir, { recursive: true });
const log = resolve(dir, `sticks3-usb-${new Date().toISOString().replace(/[:.]/g, '-')}.ndjson`);
const recording = createWriteStream(log, { flags: 'wx' });
const reportToParent = (type, fields = {}) => {
  if (process.connected) process.send({ type, ...fields });
};
console.log(`Recording real USB input: ${log}`);
reportToParent('capture', { file: log });
const forwarder = new TelemetryForwarder({ url: values.ws, transport: 'usb', onStatus: status => {
  console.log(`Motion Pool: ${status}`);
  if (status === 'live_samples') reportToParent('live');
  if (['source_offline','bridge_offline'].includes(status)) reportToParent('offline');
  if (status === 'controller_replaced') stop();
} });
forwarder.start();
const child = spawn(values.python, ['-u', fileURLToPath(new URL('./serial-source.py', import.meta.url)), values.port], { stdio: ['ignore','pipe','inherit'] });
const lines = readline.createInterface({ input: child.stdout, crlfDelay: Infinity });
let count = 0, invalid = 0, lastSeq = null, lastDeviceTime = null, start = performance.now(), lastReport = start, reportCount = 0;
let stopping = false;
const record = obj => recording.write(JSON.stringify(obj) + '\n');
lines.on('line', line => {
  const received_at_ms = Date.now();
  const sample = parseMp1(line);
  if (!sample) {
    if (/^# MP[12] boot/.test(line)) { lastSeq = lastDeviceTime = null; forwarder.sourceOffline(); }
    else if (!line.startsWith('#')) invalid++;
    record({ received_at_ms, raw: line, valid: false });
    return;
  }
  if (lastSeq !== null && sample.sequence === lastSeq) { invalid++; return; }
  // A device reboot restarts uptime and sequence; a wrap is also a new clock segment.
  if (lastDeviceTime !== null && sample.sensor_timestamp_ms < lastDeviceTime) forwarder.sourceOffline();
  lastSeq = sample.sequence; lastDeviceTime = sample.sensor_timestamp_ms;
  count++; reportCount++;
  record({ received_at_ms, raw: line, valid: true, ...sample });
  forwarder.accept({...sample,valid_frames:count});
  const now = performance.now();
  if (now - lastReport >= 1000) {
    const hz = reportCount * 1000 / (now - lastReport);
    reportToParent('stats', { frames: count, hz });
    console.log(`${count} real frames | ${hz.toFixed(1)} Hz | AX ${sample.ax.toFixed(3)} AY ${sample.ay.toFixed(3)} AZ ${sample.az.toFixed(3)} | invalid ${invalid}`);
    lastReport = now; reportCount = 0;
  }
});
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  forwarder.stop();
  if (child.exitCode === null) child.kill();
  recording.end();
  console.log(`Stopped: ${count} valid frames, ${invalid} invalid frames; elapsed ${(performance.now()-start).toFixed(0)} ms.`);
  process.exitCode = code;
  if (process.connected) process.disconnect();
}
recording.on('error', error => { console.error(error.message); stop(1); });
child.on('error', error => { console.error(error.message); stop(1); });
child.on('exit', code => stop(code ?? 0));
process.once('disconnect', () => stop());
process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
