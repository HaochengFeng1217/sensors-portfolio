import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { WebSocketServer } from 'ws';

function waitFor(check) {
  return new Promise((resolve,reject) => {
    const start=performance.now();
    const timer=setInterval(() => {
      if (check()) { clearInterval(timer); resolve(); }
      else if (performance.now()-start>6000) { clearInterval(timer); reject(new Error('Bridge did not reach expected state')); }
    },20);
  });
}

test('direct Wi-Fi relays MP2 frames and reconnects after stalled telemetry',async t=>{
  let connections=0;
  let peer;
  const board=createServer(socket=>{
    socket.on('error',()=>{});
    peer=socket;
    connections++;
    if (connections===1) socket.write('invalid\nMP2,1,20,0,0,');
    else socket.write('MP2,3,60,0,0,1,0,0,0,42\n');
  });
  board.listen(0,'127.0.0.1');
  await once(board,'listening');
  const wss=new WebSocketServer({host:'127.0.0.1',port:0});
  await once(wss,'listening');
  const messages=[];
  wss.on('connection',ws=>ws.on('message',raw=>messages.push(JSON.parse(raw.toString()))));
  const captureDirectory=mkdtempSync(join(tmpdir(),'motion-pool-wifi-'));
  const child=spawn(process.execPath,['server/sticks3-wifi.mjs','--host','127.0.0.1',
    '--port',String(board.address().port),'--log-dir',captureDirectory,'--ws',`ws://127.0.0.1:${wss.address().port}/motion-pool?role=controller`],
    {stdio:'ignore'});
  t.after(async()=>{
    if (child.exitCode===null && !child.signalCode) { child.kill(); await once(child,'exit'); }
    rmSync(captureDirectory,{recursive:true,force:true});
    peer?.destroy();
    board.close();
    for(const ws of wss.clients) ws.terminate();
    wss.close();
  });
  await waitFor(()=>connections===1 && wss.clients.size===1);
  peer.write('1,0,0,0,40\nMP2,2,40,0,0,1,0,0,0,41\nMP2,2,40,0,0,1,0,0,0,41\n');
  await waitFor(()=>messages.some(m=>m.valid_frames===3));
  assert.deepEqual(messages.filter(m=>m.type==='connection').map(m=>m.connected),[true,false,true]);
  const frames=messages.filter(m=>m.type==='telemetry');
  assert.deepEqual(frames.map(m=>m.button_presses),[40,41,42]);
  assert.ok(frames.every(m=>m.transport==='wifi'));
  child.kill();
  await once(child,'exit');
  const [capture] = readdirSync(captureDirectory);
  const rows = readFileSync(join(captureDirectory,capture),'utf8').trim().split('\n').map(line=>JSON.parse(line));
  assert.deepEqual(rows.map(row=>row.button_presses),[40,41,42]);
  assert.ok(rows.every(row=>row.valid && row.raw.startsWith('MP2,')));

});
