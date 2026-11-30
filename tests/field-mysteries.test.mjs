import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldMystery} from '../docs/field-mysteries.mjs';

test('museum and weather each have three distinct, answerable mysteries per difficulty band',()=>{
 const ids=new Set();
 for(const kind of ['fossil','weather'])for(const grade of [2,4])for(let seed=0;seed<3;seed++){
  const mystery=fieldMystery(kind,grade,2,seed);
  assert.ok(!ids.has(mystery.id));ids.add(mystery.id);
  assert.equal(new Set(mystery.choices).size,3);
  assert.equal(typeof mystery.choices[mystery.answer],'string');
  for(const text of [mystery.question,mystery.why,mystery.clue])assert.ok(text.length>15);
  assert.deepEqual(mystery,fieldMystery(kind,grade,2,seed+3));
 }
 assert.equal(ids.size,12);
 assert.equal(fieldMystery('weather',1,4,7).id,fieldMystery('weather',5,2,7).id);
 assert.notEqual(fieldMystery('weather',2,2,7).id,fieldMystery('weather',2,4,7).id);
});
