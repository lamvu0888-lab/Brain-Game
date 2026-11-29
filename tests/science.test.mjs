import test from 'node:test';
import assert from 'node:assert/strict';
import {labOrder,phase,planets,growth,shadowWidth} from '../docs/science-model.mjs';
test('water phase and transition boundaries',()=>assert.deepEqual([-10,0,20,99,100,110].map(phase),['Ice','Melting or freezing','Liquid','Liquid','Boiling or condensing','Water vapor']));
test('seeded investigations have accessible controls and outcomes in grades 1–5',()=>{
 for(let seed=0;seed<200;seed++)for(let grade=1;grade<=5;grade++)for(let level=1;level<=5;level++){
  const water=labOrder('water',grade,level,seed);assert.equal(water.target%5+0,0);assert.ok(water.target>=-20&&water.target<=120);assert.equal(phase(water.target),water.result);
  const list=labOrder('space',grade,level,seed).route;assert.ok(list.length>=3&&list.length<=5);assert.deepEqual(list,planets.slice(planets.indexOf(list[0]),planets.indexOf(list[0])+list.length));
  assert.ok(['Reef','Forest','Desert'].includes(labOrder('animal',grade,level,seed).home));
  assert.equal(typeof labOrder('float',grade,level,seed).floats,'boolean');
  assert.equal(typeof labOrder('magnet',grade,level,seed).pull,'boolean');
 }
});
test('measured plant and shadow changes reflect controlled conditions',()=>{assert.equal(growth(0,false),growth(0,true));assert.ok(growth(3,true)>growth(3,false));assert.ok(shadowWidth(120)>shadowWidth(220));assert.ok(shadowWidth(330)<shadowWidth(220))});
