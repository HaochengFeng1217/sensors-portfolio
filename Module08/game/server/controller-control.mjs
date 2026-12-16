// The production page can start one of the two fixed local controller bridges.
import { fork } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const endpoints = new Map([['/api/sticks3/wifi', 'wifi'], ['/api/sticks3/usb', 'usb']]);
const idle = () => ({ phase: 'idle', frames: 0, hz: 0, capture: null });

function findUsbPort() {
  const devices = readdirSync('/dev').filter(name => /^cu\.usbmodem[\w.-]+$/.test(name));
  if (!devices.length) throw new Error('Plug StickS3 into the Mac with a USB data cable.');
  if (devices.length !== 1) throw new Error('Leave only one USB serial controller attached.');
  return `/dev/${devices[0]}`;
}

export function createControllerControl(server, {
  logDir, hasHardwareController, launch = fork, usbPort = findUsbPort
}) {
  const states = { usb: idle(), wifi: idle() };
  let active = null;

  function stop() {
    if (!active || states[active.transport].phase === 'stopping') return;
    const running = active;
    states[running.transport].phase = 'stopping';
    running.child.kill('SIGTERM');
    running.stopTimer = setTimeout(() => running.child.kill('SIGKILL'), 2500);
    running.stopTimer.unref();
  }

  function start(transport, port) {
    const args = ['--log-dir', logDir, '--ws', `ws://127.0.0.1:${port}/motion-pool?role=controller`];
    if (transport === 'usb') {
      args.push('--port', usbPort(), '--python', process.env.MOTION_POOL_PYTHON || 'python3');
    }
    const entry = fileURLToPath(new URL(`./sticks3-${transport}.mjs`, import.meta.url));
    const status = states[transport] = { ...idle(), phase: 'connecting' };
    const child = launch(entry, args, { stdio: ['ignore', 'ignore', 'pipe', 'ipc'] });
    const running = active = { child, transport, stderr: '' };
    child.stderr?.on('data', chunk => { running.stderr = (running.stderr + chunk).slice(-4096); });
    child.on('message', message => {
      if (active !== running || status.phase === 'stopping') return;
      if (message.type === 'capture') status.capture = basename(message.file);
      if (message.type === 'live') status.phase = 'live';
      if (message.type === 'offline') status.phase = 'connecting';
      if (message.type === 'stats') {
        status.frames = message.frames;
        status.hz = message.hz;
      }
    });
    child.on('error', () => { if (active === running) status.phase = 'error'; });
    child.once('close', () => {
      if (active !== running) return;
      clearTimeout(running.stopTimer);
      active = null;
      status.phase = status.phase === 'stopping' ? 'idle' : 'error';
      if (status.phase !== 'error' || transport !== 'usb') return;
      if (/operation not permitted|permission denied/i.test(running.stderr)) {
        status.detail = 'USB access unavailable. Open Motion Pool with the Finder launcher, then connect again.';
      } else if (/No module named ['"]serial|spawn .*ENOENT/i.test(running.stderr)) {
        status.detail = 'USB requires Python with pyserial. Check the launcher setup.';
      } else {
        status.detail = 'USB reader stopped. Check the cable and close any other serial monitor, then reconnect.';
      }
    });
  }

  server.on('close', stop);
  return function controllerControl(req, res, pathname) {
    const transport = endpoints.get(pathname);
    if (!transport) return false;
    const port = server.address()?.port;
    const host = `127.0.0.1:${port}`;
    const status = () => ({ ...states[transport], activeTransport: active?.transport ?? null });
    const reply = (code, body) => {
      res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(body));
      return true;
    };
    if (req.headers.host !== host) return reply(403, { error: 'Open the game at its 127.0.0.1 address.' });
    if (req.method === 'GET') return reply(200, status());
    if (!['POST', 'DELETE'].includes(req.method)) return reply(405, { error: 'Method not allowed.' });
    if (req.headers.origin !== `http://${host}` || req.headers['x-motion-pool-control'] !== '1') {
      return reply(403, { error: 'Use the controls on the local game page.' });
    }
    if (req.method === 'DELETE') {
      if (active?.transport === transport) stop();
    } else if (active && active.transport !== transport) {
      return reply(409, { error: `Disconnect ${active.transport === 'usb' ? 'USB' : 'Direct Wi-Fi'} first.` });
    } else if (!active) {
      if (hasHardwareController()) return reply(409, { error: 'Stop the external controller bridge first.' });
      try { start(transport, port); }
      catch (error) { states[transport] = { ...idle(), phase: 'error', detail: error.message }; }
    }
    return reply(200, status());
  };
}
