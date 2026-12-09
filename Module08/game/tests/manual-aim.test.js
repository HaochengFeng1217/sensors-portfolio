import test from 'node:test';
import assert from 'node:assert/strict';
import {AIM_TAP_DEG,AIM_HOLD_DEG_PER_SECOND,AIM_HOLD_DELAY_SECONDS,heldAimDelta} from '../src/controls/manual.js';

test('keyboard fine aim: fixed quarter-degree tap and delayed 8 degrees/s hold',()=>{
  assert.equal(AIM_TAP_DEG,.25);
  assert.equal(AIM_HOLD_DEG_PER_SECOND,8);
  assert.equal(AIM_HOLD_DELAY_SECONDS,.18);
  assert.equal(heldAimDelta(0,.10),0);
  assert.ok(Math.abs(heldAimDelta(.15,.10)-.56)<1e-9);
  assert.ok(Math.abs(heldAimDelta(.20,1)-8)<1e-9);
  let total=0,elapsed=0;
  for(let i=0;i<60;i++){total+=heldAimDelta(elapsed,1/60);elapsed+=1/60;}
  assert.ok(Math.abs(total-(1-.18)*8)<1e-9);
});
