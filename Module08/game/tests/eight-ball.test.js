import test from 'node:test';
import assert from 'node:assert/strict';
import {RADIUS} from '../src/physics/config.js';
import {EightBallMatch} from '../src/game/eight-ball.js';
import {GameController,GameTypes,States} from '../src/game/controller.js';
const rack=Array.from({length:15},(_,i)=>i+1);
function fire(m,{first=1,pockets=[],remaining=rack}={}){
  assert.ok(m.begin(remaining,1));if(first!==null)m.event({type:'cue_contact',number:first});
  for(const number of pockets)m.event({type:'pocket',number});
  return m.complete();
}
function assigned(){const m=new EightBallMatch();fire(m,{pockets:[1]});fire(m,{pockets:[2]});return m;}
test('break stays open, eight on break is re-spotted and later pocket assigns groups',()=>{
 const m=new EightBallMatch();let r=fire(m,{pockets:[8,1]});assert.equal(r.respotEight,true);assert.equal(m.winner,null);assert.equal(m.players[0].group,null);
 r=fire(m,{first:9,pockets:[9,2]});assert.equal(r.assigned,'stripes');assert.equal(m.players[1].group,'solids');assert.equal(m.active,0);
});
test('miss, wrong first contact, scratch and no contact swap turns',()=>{
 const m=assigned();assert.equal(m.players[0].group,'solids');assert.equal(m.active,0);
 assert.equal(fire(m,{first:4}).foul,null);assert.equal(m.active,1);
 assert.match(fire(m,{first:4,pockets:[9]}).foul,/wrong/);assert.equal(m.active,0);
 assert.match(fire(m,{first:3,pockets:[0,3]}).foul,/Scratch/);assert.equal(m.active,1);
 assert.match(fire(m,{first:null}).foul,/no object/);assert.equal(m.active,0);
});
test('legal own pocket keeps turn; opponent pocket alone passes',()=>{
 const m=assigned();assert.equal(fire(m,{first:3,pockets:[3,9]}).keepTurn,true);
 assert.equal(fire(m,{first:4,pockets:[10]}).keepTurn,false);assert.equal(m.active,1);
});
test('early eight or scratch on eight loses; legal eight wins',()=>{
 let m=assigned();fire(m,{first:3,pockets:[8]});assert.equal(m.winner,1);
 m=assigned();fire(m,{first:8,pockets:[8,0],remaining:[8,9]});assert.equal(m.winner,1);
 m=assigned();fire(m,{first:8,pockets:[8],remaining:[8,9]});assert.equal(m.winner,0);
 assert.equal(m.begin([9],2),false);
});
test('eight may only be played when own group was cleared before the shot',()=>{
 const m=assigned();fire(m,{first:7,pockets:[7,8],remaining:[7,8,9]});assert.equal(m.winner,1);
});
test('controller reports actual cue contact and settles turn once, rejects switching mid-shot',()=>{
 const g=new GameController();assert.ok(g.setGameType(GameTypes.VERSUS));g.setPlayerName(0,'Harry');
 assert.ok(g.strike(100));assert.equal(g.setGameType(GameTypes.PRACTICE),false);
 for(let i=0;i<35;i++)g.update(1/60);
 let state=g.getGameState();assert.equal(state.match.active,0);assert.equal(state.match.shotPlayer,0);assert.equal(g.state,States.BALLS_MOVING);
 assert.equal(g.strike(90),false);
 for(let i=0;i<30*60&&g.state===States.BALLS_MOVING;i++)g.update(1/60);
 state=g.getGameState();assert.equal(state.match.last.firstContact,1);assert.equal(state.match.last.player,0);assert.equal(state.match.players[0].shots,1);
 assert.equal(state.match.shotPlayer,null);assert.equal(state.shot_uid,1);
 const uid=g.shotSerial;g.resetGame();assert.equal(g.match.players[0].name,'Harry');assert.equal(g.match.players[0].group,null);assert.equal(g.shotSerial,uid);
});
test('respot eight at rest uses existing collision-free search',()=>{
 const g=new GameController(),p=g.physics;const ball=p.balls.find(b=>b.number===8);
 ball.pocketed=true;p.world.removeBody(ball.body);assert.ok(p.respotBall(8));assert.ok(p.active.some(b=>b.number===8));
});
test('a touching object registers when the next shot travels into it', () => {
  const events=[];
  const g=new GameController(e=>events.push(e));g.setGameType(GameTypes.VERSUS);
  const ball=g.physics.balls.find(b=>b.number===1);
  ball.body.position.copy(g.physics.cue.body.position);
  ball.body.position.x+=2*RADIUS;
  ball.body.aabbNeedsUpdate=true;
  assert.ok(g.strike(15));
  for(let i=0;i<100;i++)g.update(1/60);
  assert.equal(events.filter(e=>e.type==='cue_contact').length,1);
  assert.equal(events.find(e=>e.type==='cue_contact').number,1);
});

test('first-contact targets follow assignment, a foul handoff, and eligibility for the eight', () => {
  const open=new EightBallMatch();
  assert.equal(open.snapshot(rack).firstContactTargets,null);
  const match=assigned();
  const remaining=[3,4,8,9,10];
  assert.deepEqual(match.snapshot(remaining).firstContactTargets,[3,4]);
  assert.ok(match.begin(remaining,3));
  assert.equal(match.snapshot(remaining).firstContactTargets,null);
  match.event({type:'cue_contact',number:9});
  const result=match.complete();
  assert.match(result.foul,/wrong first contact/);
  assert.equal(result.active,1);
  assert.deepEqual(match.snapshot(remaining).firstContactTargets,[9,10]);
  assert.deepEqual(match.snapshot([3,4,8]).firstContactTargets,[8]);
  assert.match(fire(match,{first:3,remaining:[3,4,8]}).foul,/contact the 8-ball first/);
});
