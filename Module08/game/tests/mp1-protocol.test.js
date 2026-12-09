import test from 'node:test';
import assert from 'node:assert/strict';
import { parseMp1 } from '../server/mp1-protocol.mjs';
test('MP1 independent USB protocol parses only declared finite numeric data', () => {
  assert.deepEqual(parseMp1('MP1,2,120,0.2,-0.1,0.99,0.0,1.5,-0.3'), {
    sequence: 2, sensor_timestamp_ms: 120, ax: 0.2, ay: -0.1, az: 0.99, gx: 0, gy: 1.5, gz: -0.3
  });
  for (const bad of ['# MP1 boot', 'MP2,2,120,0,0,1,0,0,0', 'MP1,2,120,0,,1,0,0,0',
    'MP1,2,120,0,0,1,0,NaN,0', 'MP1,-1,120,0,0,1,0,0,0', 'MP1,2,120,0,0,1,0,0,0,999']) assert.equal(parseMp1(bad), null);
});

test('MP2 carries a validated button counter',()=>{assert.equal(parseMp1('MP2,2,120,0,0,1,0,0,0,3').button_presses,3);assert.equal(parseMp1('MP2,2,120,0,0,1,0,0,0,-1'),null);});
