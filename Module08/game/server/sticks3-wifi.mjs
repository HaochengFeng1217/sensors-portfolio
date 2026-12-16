// Receive newline-delimited MP2 over direct Wi-Fi and relay the original measurements.
import { createConnection } from 'node:net';
import { createWriteStream, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { parseMp1 } from './mp1-protocol.mjs';
import { TelemetryForwarder } from './telemetry-forwarder.mjs';

const { values } = parseArgs({options:{
  host:{type:'string',default:'192.168.4.1'},
  port:{type:'string',default:'4210'},
  'log-dir':{type:'string'},
  ws:{type:'string',default:'ws://127.0.0.1:8765/motion-pool?role=controller'}
}});
const port = Number(values.port);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid TCP port');

const reportToParent = (type, fields = {}) => {
  if (process.connected) process.send({ type, ...fields });
};
let recording;
if (values['log-dir']) {
  const directory = resolve(values['log-dir']);
  mkdirSync(directory,{recursive:true});
  const time = new Date().toISOString().replace(/[:.]/g,'-');
  const log = resolve(directory,`sticks3-wifi-${time}.ndjson`);
  recording = createWriteStream(log,{flags:'wx'});
  recording.on('error',error=>{
    console.error('Cannot save capture:',error.message);
    process.exitCode = 1;
    stop();
  });
  console.log('Recording direct Wi-Fi samples:',log);
  reportToParent('capture', { file: log });
}

const timeoutMs = 1000;
const forwarder = new TelemetryForwarder({url:values.ws,transport:'wifi',onStatus:status=>{
  console.log('Motion Pool:', status);
  if (status === 'live_samples') reportToParent('live');
  if (['source_offline','bridge_offline'].includes(status)) reportToParent('offline');
  if (status === 'controller_replaced') stop();
}});
let running = true;
let socket, retry, watchdog;
let count = 0, invalid = 0, previousCount = 0, previousReport = performance.now();

function connect() {
  const tcp = socket = createConnection({host:values.host,port});
  let pending = '', discarding = false, previous = null;
  let lastFrame = performance.now();
  tcp.setNoDelay(true);
  tcp.setEncoding('ascii');
  tcp.once('connect', () => console.log('StickS3 TCP connected; waiting for MP2 samples'));
  tcp.on('data', chunk => {
    const pieces = chunk.split('\n');
    for (let i=0; i<pieces.length; i++) {
      if (!discarding) {
        pending += pieces[i];
        if (pending.length > 200) { pending=''; discarding=true; invalid++; }
      }
      if (i===pieces.length-1) break;
      const sample = discarding ? null : parseMp1(pending);
      if (sample?.button_presses !== undefined &&
          !(previous && sample.sequence === previous.sequence)) {
        if (previous && sample.sensor_timestamp_ms < previous.sensor_timestamp_ms) forwarder.sourceOffline();
        previous = sample;
        lastFrame = performance.now();
        const valid_frames=++count;
        if (recording && !recording.write(JSON.stringify({
          received_at_ms:Date.now(), raw:pending, valid:true, transport:'wifi', valid_frames, ...sample
        })+'\n') && !tcp.isPaused()) {
          tcp.pause();
          recording.once('drain',()=>{if (running && socket===tcp) tcp.resume();});
        }
        forwarder.accept({...sample,valid_frames});
      } else if (!discarding) invalid++;
      pending = '';
      discarding = false;
    }
  });
  tcp.on('error', error => console.log('StickS3 TCP:', error.code ?? error.message));
  tcp.once('close', () => {
    clearInterval(watchdog);
    forwarder.sourceOffline();
    if (running) retry = setTimeout(connect, 1000);
  });
  watchdog = setInterval(() => {
    if (performance.now()-lastFrame >= timeoutMs) tcp.destroy();
  }, 100);
}

const report = setInterval(() => {
  const now = performance.now();
  const hz = (count-previousCount) * 1000 / (now-previousReport);
  console.log(`Direct Wi-Fi: ${count} valid frames | ${hz.toFixed(1)} Hz | ${invalid} rejected`);
  reportToParent('stats', { frames: count, hz });
  previousCount = count;
  previousReport = now;
}, 1000);

function stop() {
  if (!running) return;
  running = false;
  clearTimeout(retry);
  clearInterval(watchdog);
  clearInterval(report);
  forwarder.stop();
  socket?.destroy();
  recording?.end();
  if (process.connected) process.disconnect();
}
process.once('disconnect', stop);
process.once('SIGINT', stop);
process.once('SIGTERM', stop);
forwarder.start();
console.log(`Waiting for MotionPool-S3 at ${values.host}:${port}`);
connect();
