import test from 'node:test';
import assert from 'node:assert/strict';
import { SensorLabClient, sensorLabEndpoint } from '../src/communication/sensor-lab.js';
import { GameController, GameTypes, Modes } from '../src/game/controller.js';

function setup() {
  const game = new GameController();
  game.setGameType(GameTypes.VERSUS);
  game.setControlMode(Modes.SENSOR_LAB);
  let now = 100;
  const client = new SensorLabClient(game, { now: () => now, WebSocketClass: class {
    constructor(url) { this.url=url; this.readyState=1; this.sent=[]; }
    send(text) { this.sent.push(JSON.parse(text)); }
    close() {this.readyState=3;}
  }});
  client.connect(now);
  const event = (type, fields={}, epoch=1, session='lab') =>
    client.handle({type, bridge_session:session, control_epoch:epoch, event_age_ms:5, ...fields});
  const state = (controller={}, epoch=1) => event('controller_state',{
    controller:{connected:true,calibrated:true,imu_healthy:true,...controller},
    telemetry:{imu_valid:true,ax:.01,az:1,tof_valid:false,distance_mm:65535,espnow_state:'LINK',receive_hz:48}
  }, epoch);
  const link = (epoch=1) => {state({},epoch);event('connection',{connected:true},epoch);};
  return {game,client,event,state,link, advance:ms=>{now+=ms;}};
}

test('loopback Sensor Lab endpoint rejects remote and credentialed addresses', () => {
  assert.equal(sensorLabEndpoint('http://127.0.0.1:8767/'), 'ws://127.0.0.1:8767/ws/game');
  assert.throws(() => sensorLabEndpoint('http://example.org'));
  assert.throws(() => sensorLabEndpoint('http://user:pass@127.0.0.1'));
});

test('wireless aim, trim, pullback and strike run through the shared two-player controller', () => {
  const {game,client,event,link}=setup();
  link();
  assert.equal(game.state,'AIMING');
  event('aim',{angle_deg:12});
  assert.equal(client.fineAim(.25),true);
  event('aim',{angle_deg:18});
  assert.equal(game.angle,18.25);
  event('ready');
  event('motion',{power:45,pullback_mm:350});
  assert.equal(game.pullbackMm,250);
  assert.equal(game.state,'BACKSWING');
  client.sendState();
  assert.equal(client.socket.sent.at(-1).state,'READY');
  event('strike',{angle_deg:18,power:45,shot_id:501});
  assert.equal(client.socket.sent.at(-1).accepted,true);
  assert.equal(client.socket.sent.at(-1).controlMode,'sticks3');
  assert.equal(client.socket.sent.at(-1).state,'BACKSWING');
  for(let i=0;i<30;i++)game.update(1/60);
  assert.equal(game.shots,1);
  assert.equal(game.getGameState().match.players[0].shots,1);
  event('strike',{angle_deg:18,power:45,shot_id:501});
  assert.equal(client.socket.sent.at(-1).accepted,false);
  assert.equal(game.shots,1);
  assert.equal(client.telemetry.tof_mm,undefined);
});

test('expired, unarmed and prior-epoch strikes cannot start a shot', () => {
  const {game,client,event,link,state}=setup();
  link();
  event('aim',{angle_deg:0});
  event('strike',{angle_deg:0,power:50,shot_id:10});
  assert.equal(client.socket.sent.at(-1).accepted,false);
  event('ready');
  const stale={angle_deg:0,power:50,shot_id:11};
  event('strike',{...stale,event_age_ms:300});
  event('strike',stale);
  assert.equal(client.socket.sent.at(-1).accepted,false);
  state({},2);
  event('strike',{angle_deg:0,power:50,shot_id:12},1);
  assert.equal(game.strikeAnimation,null);
  link(2);
  assert.equal(game.locked,false);
  event('aim',{angle_deg:0},2);event('ready',{},2);
  event('strike',{angle_deg:0,power:50,shot_id:12},2,'wrong-server');
  assert.equal(game.strikeAnimation,null);
});

test('a stale wireless link cancels a queued strike and preserves wired and manual inputs', () => {
  const {game,client,event,link,advance}=setup();
  link();event('aim',{angle_deg:0});event('ready');
  event('strike',{angle_deg:0,power:50,shot_id:15});
  assert.ok(game.strikeAnimation);
  advance(1100);client.tick();
  assert.equal(game.state,'FAULT');
  assert.equal(game.strikeAnimation,null);
  assert.deepEqual(client.telemetry,{});
  game.setConnectionStatus(true,'hardware');
  game.setControlMode(Modes.HARDWARE);client.tick();
  assert.equal(game.remoteConnected,true);
  assert.equal(game.state,'AIMING');
  game.setControlMode(Modes.KEYBOARD);
  assert.ok(game.strike(40));
});
