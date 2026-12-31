import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sagas,careers,active,log,advance,select,daily,lessonId,prize} from '../world/expeditions.mjs';
import {load,makeProfile,newRound,finishRound,persist} from '../docs/journal.js';
import {progress} from '../world/gameplay.mjs';
import {missions} from '../docs/catalog.js';
import {actions} from '../world/action-realms.js';
import {makers} from '../world/maker-rules.mjs';
import {rides} from '../world/transport-realms.js';
import {creativeGames} from '../world/creative-realms.js';
import {wildGames} from '../world/wild-realms.js';
import {petGames} from '../world/pet-realms.js';
import {places} from '../world/nav.mjs';
const games=[...actions,...rides,...makers,...creativeGames,...wildGames,...petGames];
const make=()=>{const p=makeProfile();progress(p);return p};
test('45 different activities, 12 careers and 12 adventures have real destinations and valid steps',()=>{
 assert.equal(games.length,45);assert.equal(new Set(games.map(g=>g.id)).size,45);
 assert.equal(careers.length,12);assert.equal(sagas.length,12);
 for(const quest of [...sagas,...careers]){
  assert.ok(places[quest.site]);const p=make();
  select(p,quest);
  for(const step of quest.steps){
   const id=lessonId(step);
   if(games.some(g=>g.id===step)){
    assert.equal(advance(p,id,true),false);
    assert.equal(advance(p,id),true);
   }else{
    assert.ok(missions[id],step);
    assert.equal(advance(p,id),false);
    assert.equal(advance(p,id,true),false);
    const r=newRound(p,id);r.hints=1;finishRound(p,r);
    assert.equal(advance(p,id,true),true,id);
    assert.equal(p.records[id+'@2'].independent,0)
   }
  }
  assert.equal(active(p).index,quest.steps.length);
 }
});
test('local calendar field trips rotate through all original activities',()=>{
 const ids=new Set(Array.from({length:41},(_,i)=>lessonId(daily(new Date(2026,10,i+1,23)).steps[0])));
 assert.deepEqual([...ids].sort(),Object.keys(missions).sort());
});
test('returning learner resumes an active career and draft without cross-profile changes or double credit',()=>{
 const p=make(),other=make();
 p.stars=47;p.sunbeam7.stops.bakery={stars:10};p.unlocked.push('apple');
 const job=careers[0],id=lessonId(job.steps[0]);
 finishRound(p,newRound(p,id));
 select(p,job);
 assert.equal(advance(p,id,true),false);
 const round=newRound(p,id);round.draft={selected:4};
 const db=new Map(),storage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 const state={version:4,active:0,profiles:[p,other]};
 assert.equal(prize(p,'play/hoops',3),3);
 assert.equal(persist(state,storage),true);
 const a=load(storage),[q,b]=a.profiles;
 assert.equal(q.stars,p.stars);assert.equal(q.uid,p.uid);
 assert.equal(q.round.draft.selected,4);assert.equal(q.sunbeam7.stops.bakery.stars,10);
 assert.equal(prize(q,'play/hoops',3),0);assert.equal(active(q).index,0);
 assert.equal(log(b.sunbeam7).current,undefined);assert.equal(b.stars,0);
 finishRound(q,q.round);assert.equal(advance(q,id,true),true);assert.equal(active(q).index,1);
 assert.equal(advance(q,id,true),false);
 assert.equal(persist(a,storage),true);assert.equal(persist(state,storage),false);
});
