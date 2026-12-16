import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import http from 'node:http';
import test from 'node:test';
import { createControllerControl } from '../server/controller-control.mjs';

test('USB and Wi-Fi use different bridge processes and cannot take over each other', async t => {
  const launches = [];
  const server = http.createServer((req, res) => control(req, res, req.url));
  const control = createControllerControl(server, {
    logDir: '/tmp/recordings', hasHardwareController: () => false,
    usbPort: () => '/dev/cu.usbmodem-test',
    launch(entry, args) {
      const process = new EventEmitter();
      process.kill = () => queueMicrotask(() => process.emit('close'));
      launches.push({ entry, args, process });
      return process;
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const origin = `http://127.0.0.1:${server.address().port}`;
  const request = (transport, method = 'GET', from = origin) => fetch(`${origin}/api/sticks3/${transport}`, {
    method, headers: { origin: from, 'X-Motion-Pool-Control': '1' }
  });
  assert.equal((await request('usb','POST','https://example.com')).status,403);
  assert.equal((await (await request('usb','POST')).json()).phase,'connecting');
  assert.match(launches[0].entry,/sticks3-usb\.mjs$/);
  assert.ok(launches[0].args.includes('/dev/cu.usbmodem-test'));
  launches[0].process.emit('message',{type:'live'});
  assert.equal((await (await request('usb')).json()).phase,'live');
  assert.equal((await request('wifi','POST')).status,409);
  await request('wifi','DELETE');
  assert.equal((await (await request('usb')).json()).phase,'live');
  await request('usb','DELETE');
  assert.equal((await (await request('usb')).json()).phase,'idle');
  await request('wifi','POST');
  assert.match(launches[1].entry,/sticks3-wifi\.mjs$/);
  assert.ok(!launches[1].args.includes('--port'));
  await request('wifi','DELETE');
});
