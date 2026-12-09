import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { WebSocket } from 'ws';
import { attachBridge } from '../server/bridge.mjs';
import { GameController, Modes } from '../src/game/controller.js';
import { GameProtocol } from '../src/communication/protocol.js';

const open = socket => new Promise((resolve,reject)=>{socket.once('open',resolve);socket.once('error',reject);});
function until(socket, predicate) {
 return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{socket.off('message',listener);reject(new Error('WebSocket response timed out'));},3000);
 function listener(raw){const m=JSON.parse(raw);if(predicate(m)){clearTimeout(timer);socket.off('message',listener);resolve(m);}}
 socket.on('message',listener);});
}

test('WebSocket routes simulated control through the real protocol and returns state',async()=>{
 const server=http.createServer((req,res)=>res.end('ok'));attachBridge(server);
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base=`ws://127.0.0.1:${server.address().port}/motion-pool`;
 const game=new GameController(),protocol=new GameProtocol(game);game.setControlMode(Modes.SIMULATION);
 const g=new WebSocket(base+'?role=game');
 const sim=new WebSocket(base+'?role=simulator');
 g.on('message',raw=>{const msg=JSON.parse(raw);g.send(JSON.stringify(protocol.receive(msg.message,msg.source)));});
 try {
  await Promise.all([open(g),open(sim)]);
  let response=until(sim,m=>m.reason==='connection'&&m.simulation_connected);sim.send(JSON.stringify({type:'connection',connected:true}));assert.ok((await response).ok);
  response=until(sim,m=>m.reason==='aim');sim.send(JSON.stringify({type:'aim',angle_deg:12.5,power:80,pullback_mm:90}));assert.equal((await response).angle_deg,12.5);
  response=until(sim,m=>m.reason==='strike_accepted');const shot={type:'strike',shot_id:1,angle_deg:12.5,power:80};sim.send(JSON.stringify(shot));assert.ok((await response).ok);
  response=until(sim,m=>m.reason==='duplicate_or_stale_shot');sim.send(JSON.stringify(shot));assert.equal((await response).ok,false);
  for(let i=0;i<100;i++)game.update(1/60);assert.equal(game.shots,1);
  response=until(sim,m=>m.reason==='invalid_aim');sim.send(JSON.stringify({type:'aim',angle_deg:'bad'}));assert.equal((await response).ok,false);
  response=until(sim,m=>m.reason==='invalid_json');sim.send('not json');assert.equal((await response).type,'error');
 } finally {g.terminate();sim.terminate();await new Promise(resolve=>server.close(resolve));}
});
