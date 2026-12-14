import test from 'node:test';
import assert from 'node:assert/strict';
import {orderFor} from '../docs/math-rules.mjs';
import {mathIds} from '../docs/mission-registry4.js';
import {takeFor,mathTakes,decodeTake} from '../docs/expressive.js';
import {tale,checks} from '../world/rules.mjs';
import {places} from '../world/nav.mjs';
import {species} from '../world/fishing.js';

test('Every keeper, Lost Sun page, question, clue and journal entry has a performance',()=>{
 for(const line of [...tale,...checks.flatMap(q=>[q.ask,q.hint]),...Object.values(places).map(p=>p.line),
    ...species.map(s=>s.name+'. '+s.cm+' centimeters. '+s.fact)]){
   const [file,start,end]=takeFor(line);
   assert.ok(file.startsWith('./assets/voices10/')&&end>start&&start>=0,line);
 }
 assert.equal(takeFor('A brand new name'),null);
});

test('Classic math orders have an offline reading, including numbers over 100 and clock times',()=>{
 for(const kind of mathIds)for(let grade=1;grade<=5;grade++)for(let table=0;table<=12;table++)for(let seed=1;seed<=10;seed++){
   const {prompt}=orderFor(kind,{grade,table,seed,level:5});
   assert.ok(takeFor(prompt)||mathTakes(prompt),prompt);
 }
 assert.deepEqual(mathTakes('9:05'),[takeFor('math:9'),takeFor('math:05')]);
 assert.deepEqual(mathTakes('1:00'),[takeFor('math:1'),takeFor('math:00')]);
 assert.deepEqual(mathTakes('308'),[takeFor('math:300'),takeFor('math:8')]);
 assert.equal(mathTakes('not a script 15'),null);
});

test('Concurrent reads share a decode, evict old banks and retry failures',async t=>{
 let fetches=0;
 const context={decodeAudioData:async()=>({duration:100})};
 t.mock.method(globalThis,'fetch',async()=>({ok:++fetches>1,arrayBuffer:async()=>new ArrayBuffer(1)}));
 const get=n=>decodeTake(context,['bank'+n,0,1]);
 await assert.rejects(get(1));
 await Promise.all([get(1),get(1)]);assert.equal(fetches,2);
 await get(2);await get(3);await get(1);assert.equal(fetches,5);
 await assert.rejects(decodeTake(context,['bank1',3,104]));
});
