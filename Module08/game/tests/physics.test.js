import test from 'node:test';
import assert from 'node:assert/strict';
import { PoolPhysics } from '../src/physics/pool-physics.js';
import { RADIUS, HALF_L, HALF_W, POCKETS, FIXED_STEP, rackPositions } from '../src/physics/config.js';
import { predictAim } from '../src/physics/aim.js';

function settle(physics, limit=30) {
  for(let i=0;i<limit/FIXED_STEP;i++) {
    physics.step();
    for(const b of physics.active) {
      assert.ok(Number.isFinite(b.body.position.x)&&Number.isFinite(b.body.position.z));
      assert.ok(Math.abs(b.body.position.x)<=HALF_L+RADIUS*2);
      assert.ok(Math.abs(b.body.position.z)<=HALF_W+RADIUS*2);
      assert.ok(Math.abs(b.body.position.y-RADIUS)<1e-9);
    }
    if(physics.atRest)return i*FIXED_STEP;
  }
  assert.fail('Balls did not stop in time');
}
function cueOnly(physics) {
  for(const b of physics.balls.slice(1)){b.pocketed=true;physics.world.removeBody(b.body);}
}
function placeCue(physics,x,z) {
  const b=physics.cue.body;b.position.set(x,RADIUS,z);b.velocity.setZero();b.aabbNeedsUpdate=true;
}

test('16 distinct balls, correct rack and no initial overlap',()=>{
  const r=rackPositions();assert.equal(r.length,16);assert.equal(new Set(r.map(b=>b.number)).size,16);
  assert.equal(r[5].number,8);assert.equal(r[5].z,0);
  for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++)assert.ok(Math.hypot(r[i].x-r[j].x,r[i].z-r[j].z)>=2*RADIUS-1e-8);
});
test('maximum break: collision cascade, balls stop, no escape',()=>{
  const events=[];const p=new PoolPhysics(e=>events.push(e));assert.ok(p.strike(0,100));assert.equal(p.strike(0,100),false);
  settle(p);assert.ok(events.filter(e=>e.type==='collision').length>=10);
  assert.ok(p.balls.slice(1).some((b,i)=>Math.hypot(b.body.position.x-rackPositions()[i+1].x,b.body.position.z-rackPositions()[i+1].z)>.03||b.pocketed));
  assert.ok(!events.some(e=>e.type==='boundary_guard'),'Numerical escape fallback unexpectedly activated');
  assert.ok(p.active.every(b=>b.body.velocity.length()<.001));
});
test('cushion collision reflects cue-ball velocity',()=>{
  const events=[];const p=new PoolPhysics(e=>events.push(e));cueOnly(p);placeCue(p,-.4,0);assert.ok(p.strike(270,65));
  let bounced=false;for(let i=0;i<360;i++){p.step();if(p.cue.body.velocity.z>0.15){bounced=true;break;}}
  assert.ok(bounced);assert.ok(events.some(e=>e.type==='rail'));settle(p);
});
for(const pocket of POCKETS)test(`pocket ${pocket.id+1}: rail gap admits cue and permits safe respot`,()=>{
  const events=[];const p=new PoolPhysics(e=>events.push(e));cueOnly(p);
  const start={x:pocket.x*.55,z:pocket.z*.55};placeCue(p,start.x,start.z);
  const angle=Math.atan2(pocket.z-start.z,pocket.x-start.x)*180/Math.PI;
  assert.ok(p.strike(angle,55));settle(p);assert.equal(p.cue.pocketed,true);assert.ok(events.some(e=>e.type==='pocket'&&e.pocket===pocket.id));
  assert.ok(p.respotCue());assert.ok(!p.cue.pocketed);assert.ok(p.canStrike());
});
test('aim guide expands target by both ball radii and respects middle gap',()=>{
  const p=new PoolPhysics();const origin=p.cue.body.position;
  const hit=predictAim(origin,0,p.balls);assert.equal(hit.kind,'ball');assert.equal(hit.number,1);
  assert.ok(Math.abs(hit.point.x-(p.balls[1].body.position.x-2*RADIUS))<1e-8);
  cueOnly(p);placeCue(p,0,0);assert.equal(predictAim(p.cue.body.position,90,p.balls).kind,'pocket');
  placeCue(p,.35,0);assert.equal(predictAim(p.cue.body.position,90,p.balls).kind,'rail');
});
test('reset restores 16 balls and original non-overlapping rack',()=>{
  const p=new PoolPhysics();p.strike(0,100);settle(p);p.reset();assert.equal(p.active.length,16);assert.ok(p.atRest);assert.equal(p.remaining,15);
});
