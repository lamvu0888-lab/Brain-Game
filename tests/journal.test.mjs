import { test } from 'node:test';
import assert from 'node:assert/strict';
import { missions } from '../docs/catalog.js';
import { wordFor } from '../docs/reading-data.js';
import { SAVE_KEY, makeProfile, persist,load, chooseRoute, newRound,finishRound,levelFor,learningStage } from '../docs/journal.js';

function memory(values={}) {
  const cache=new Map(Object.entries(values));
  return {getItem:k=>cache.get(k)??null,setItem:(k,v)=>cache.set(k,v)};
}
test('v1 stars, grade, voice, achievements and pet survive a fresh load and second launch',()=>{
  const legacy=JSON.stringify({stars:80,grade:4,voice:false,done:{apple:true,plant:1,pizza:true,story:true,robot:true,animal:true}});
  const db=memory({'bq-web-v1':legacy});
  const p=load(db).profiles[0];assert.equal(p.stars,80);assert.equal(p.voice,false);assert.equal(p.pet,'dino');
  assert.deepEqual(p.grades,{math:4,science:4,english:4});
  assert.equal(p.unlocked.length,7);assert.equal(new Set(Object.values(p.homeLots)).size,7);
  assert.equal(db.getItem('bq-web-v1'),legacy);assert.deepEqual(load(db).profiles[0],p);assert.deepEqual(p.records,{});
});
test('invalid v3 payload recovers legacy progress',()=>{
  const db=memory({[SAVE_KEY]:'{','bq-web-v1':'{"grade":2,"stars":20}'});
  assert.equal(load(db).profiles[0].stars,20);
});
test('seed, route, board and explorer remain separate across saves',()=>{
  const db=memory(),state=load(db),p=state.profiles[0];
  const r=newRound(p,'cookie');
  r.draft.plates=[2,1,3];p.route={ids:['cookie','penguin'],index:0,title:'Picnic'};
  state.profiles.push(makeProfile('Nora'));persist(state,db);
  const restored=load(db);assert.deepEqual(restored.profiles[0].round,r);
  assert.deepEqual(restored.profiles[0].route,p.route);assert.equal(restored.profiles[1].round,null);
});
test('one reward per round, even when repeated or replayed after a later round',()=>{
  const p=makeProfile(),first=newRound(p,'cookie');first.hints++;first.errors+=2;
  assert.equal(finishRound(p,first).awarded,true);assert.equal(finishRound(p,first).awarded,false);
  for(let i=0;i<2;i++)finishRound(p,newRound(p,'cookie'));
  assert.equal(finishRound(p,{...first,completed:false}).awarded,false);
  assert.equal(p.stars,30);assert.ok(p.unlocked.includes('cookie'));
  const r=p.records['cookie@2'];assert.deepEqual([r.total,r.first,r.independent,r.hints,r.attempts],[3,2,2,1,5]);
});
test('estimated consistency needs repeated, independent work spanning days',()=>{
  const p=makeProfile();for(let i=0;i<5;i++)finishRound(p,newRound(p,'cookie'),1700000000000);
  assert.notEqual(learningStage(p.records['cookie@2']),'Consistent');assert.equal(levelFor(p,'cookie',2),3);
  finishRound(p,newRound(p,'cookie'),1700172800000);assert.equal(learningStage(p.records['cookie@2']),'Consistent');
  p.grades.math=4;const r=newRound(p,'cookie');assert.equal(r.grade,4);assert.equal(r.level,2);
});
test('mixed routes are finite, varied and end at an independent assessment',()=>{
  const p=makeProfile();
  for(const [minutes,n] of [[5,3],[10,5],[15,7]]) {
    p.duration=minutes;
    for(let i=0;i<80;i++){const ids=chooseRoute(p,missions);assert.equal(ids.length,n);assert.equal(ids[n-1],'check');assert.equal(new Set(ids).size,n);}
  }
  p.independent=false;assert.ok(!chooseRoute(p,missions).includes('check'));
});
test('word problems, arithmetic and logic honor a single-category setting when eligible',()=>{
  const math=Object.fromEntries(Object.entries(missions).filter(([,s])=>s.subject==='math' && s.type!=='assessment'));
  for(const [story,arithmetic,expected] of [[100,0,'story'],[0,100,'arithmetic'],[0,0,'logic']]){
    const p=makeProfile();p.wordWeight=story;p.arithmeticWeight=arithmetic;
    for(let i=0;i<50;i++){const [first]=chooseRoute(p,math);assert.equal(math[first].type,expected);}
  }
});
test('vocabulary reappears when due and reading modes are recorded',()=>{
  const p=makeProfile(),r=newRound(p,'word');r.errors=1;
  const word=wordFor(2,r.seed)[0];finishRound(p,r,Date.now()-172800000);
  const review=newRound(p,'word');assert.equal(review.review,true);assert.equal(wordFor(2,review.seed)[0],word);
  const book=newRound(p,'story');book.draft.mode='Read Along';finishRound(p,book);
  assert.equal(p.records['story@2'].listening,1);
});
