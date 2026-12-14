import test from 'node:test';
import assert from 'node:assert/strict';
import {SAVE_KEY,load,persist,saveIssue,makeProfile,levelFor,newRound,finishRound} from '../docs/journal.js';
import {exportExplorer,readBackup} from '../docs/profile4.js';
import {progress,record,award,nextStop} from '../world/gameplay.mjs';
import {nav,entry,walls,places,inside} from '../world/nav.mjs';

function storage(seed={}){
  const data=new Map(Object.entries(seed));
  return {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};
}

test('7.0 festival rewards each stop exactly once, even out of order and after reloading',()=>{
  const db=storage(),save=load(db),p=save.profiles[0],w=progress(p);
  p.stars=12;p.lifetimeStars=57;
  assert.strictEqual(progress(p),w);
  for(const id of ['home','unknown','constructor','__proto__'])assert.equal(award(p,id),0);
  assert.deepEqual([p.stars,p.lifetimeStars],[12,57]);
  assert.equal(nextStop(w),'bakery');
  for(const [id,stars] of [['build',5],['greenhouse',10],['bakery',10]]){
    assert.equal(award(p,id),stars);
    assert.equal(award(p,id),0);
    assert.equal(w.stops[id].stars,stars);
    assert.ok(!w.ribbon);
  }
  assert.equal(nextStop(w),'library');
  assert.equal(award(p,'library'),10);
  assert.equal(w.ribbon,true);
  assert.equal(nextStop(w),undefined);
  assert.equal(persist(save,db),true);
  const restored=load(db).profiles[0];
  assert.deepEqual(progress(restored).stops,w.stops);
  for(const id of Object.keys(w.stops))assert.equal(award(restored,id),0);
  assert.deepEqual([restored.stars,restored.lifetimeStars],[47,92]);
  assert.deepEqual(restored.masteryClaims,{});
  assert.deepEqual(restored.records,{});
});

test('7.0 attempts alone grant no stars, no festival stop and no classroom mastery',()=>{
  const p=makeProfile(),w=progress(p);
  const lesson=w.lessons.bakery={grade:2,level:3,hints:1};
  record(p,'bakery',false,'multiplication');
  record(p,'bakery',true,'multiplication');
  record(p,'bakery',true,'division');
  assert.deepEqual([lesson.tries,lesson.errors],[3,1]);
  assert.deepEqual(w.history.map(e=>e.correct),[false,true,true]);
  assert.deepEqual(w.stops,{});
  assert.deepEqual([p.stars,p.lifetimeStars],[0,0]);
  assert.equal(award(p,'bakery'),10);
  assert.equal(w.stops.bakery.errors,1);
  assert.equal(w.stops.bakery.hints,1);
  assert.deepEqual(p.records,{});
  assert.deepEqual(p.masteryClaims,{});
  assert.equal(levelFor(p,'cookie',2),p.difficulty);
});

test('7.0 history retains only the latest 120 interactions without changing lesson totals',()=>{
  const p=makeProfile(),w=progress(p);
  w.lessons.library={grade:2,level:2};
  for(let i=0;i<140;i++)record(p,'library',i%2===0,'detail '+i);
  assert.equal(w.history.length,120);
  assert.equal(w.history[0].topic,'detail 20');
  assert.equal(w.history.at(-1).topic,'detail 139');
  assert.deepEqual([w.lessons.library.tries,w.lessons.library.errors],[140,70]);
});

test('7.0 a resumed lesson reports its original grade, level and actual use of help',()=>{
  const p=makeProfile(),w=progress(p);
  w.lessons.greenhouse={grade:2,level:1};
  p.grades.science=5;
  record(p,'greenhouse',false,'control');
  record(p,'greenhouse',true,'control');
  w.lessons.greenhouse.hints=2;
  record(p,'greenhouse',true,'explanation');
  assert.deepEqual(w.history.map(e=>[e.subject,e.grade,e.level,e.hints,e.assisted]),[
    ['science',2,1,0,false],['science',2,1,0,true],['science',2,1,2,true]
  ]);
  award(p,'greenhouse');
  assert.deepEqual([w.stops.greenhouse.grade,w.stops.greenhouse.errors,w.stops.greenhouse.hints],[2,1,2]);
  assert.equal(p.grades.science,5);
});

test('7.0 classic adaptive levels stay specific to subject, grade and explorer',()=>{
  const p=makeProfile();
  p.grades={math:3,science:1,english:4};p.storyDifficulty=4;
  for(let i=0;i<4;i++)finishRound(p,newRound(p,'cookie'));
  assert.equal(levelFor(p,'cookie',3),3);
  assert.equal(levelFor(p,'cookie',2),2);
  assert.equal(levelFor(p,'plant',1),2);
  assert.equal(levelFor(p,'story',4),4);
  assert.equal(levelFor(makeProfile(),'cookie',3),2);
  const w=progress(p),before=structuredClone(p.records);
  for(const [id,key,grade] of [['bakery','cookie',3],['greenhouse','plant',1],['library','story',4]]){
    w.lessons[id]={grade,level:levelFor(p,key,grade)};
    record(p,id,true,'review');
  }
  assert.deepEqual(w.history.map(e=>e.grade),[3,1,4]);
  assert.deepEqual(w.history.map(e=>e.level),[3,2,4]);
  assert.deepEqual(w.history.map(e=>e.subject),['math','science','english']);
  assert.ok(w.history.every(e=>!e.assisted));
  assert.deepEqual(p.records,before);
  p.adaptive=false;
  assert.equal(levelFor(p,'cookie',3),2);
});

test('7.0 legacy migration, classic in-progress rounds and profile backups keep separate worlds',()=>{
  const v1=JSON.stringify({grade:3,stars:46,done:{apple:true},voice:false});
  const db=storage({'bq-web-v1':v1}),save=load(db),p=save.profiles[0],w=progress(p);
  const classic=newRound(p,'cookie');classic.draft.plates=[2,1,2];
  w.build.villagePieces=[{slot:3,kind:'Bakery',turn:2}];
  w.pet='Nova';w.settings.quality='low';
  w.lessons.greenhouse={grade:3,level:2,day:4,hints:1};
  record(p,'greenhouse',false,'conditions');
  award(p,'build');
  const second=makeProfile('Second');
  save.profiles.push(second);save.active=1;
  progress(second).build.roomPieces=[{slot:0,kind:'Sofa',turn:1}];
  assert.equal(persist(save,db),true);
  const reloaded=load(db),[first,other]=reloaded.profiles;
  assert.equal(reloaded.active,1);
  assert.equal(db.getItem('bq-web-v1'),v1);
  assert.deepEqual([first.stars,first.lifetimeStars,first.voice],[51,51,false]);
  assert.deepEqual(first.round,classic);
  assert.deepEqual(first.unlocked,p.unlocked);
  assert.deepEqual(progress(first),w);
  assert.deepEqual(progress(other),progress(second));
  assert.equal(other.stars,0);
  assert.equal(progress(other).build.villagePieces,undefined);
  const restored=readBackup(exportExplorer(first));
  assert.notEqual(restored.uid,first.uid);
  assert.deepEqual(restored.round,classic);
  assert.deepEqual(progress(restored),w);
  progress(restored).build.villagePieces[0].slot=8;
  assert.equal(progress(first).build.villagePieces[0].slot,3);
  assert.equal(award(restored,'build'),0);
});

test('7.0 an older tab cannot overwrite the latest 3D reward and saved lesson',()=>{
  const db=storage(),latest=load(db),stale=load(db);
  const p=latest.profiles[0];
  progress(p).lessons.library={page:3,grade:2,level:2};
  award(p,'bakery');
  assert.equal(persist(latest,db),true);
  const snapshot=db.getItem(SAVE_KEY);
  award(stale.profiles[0],'build');
  assert.equal(persist(stale,db),false);
  assert.equal(saveIssue(stale),'stale');
  assert.equal(db.getItem(SAVE_KEY),snapshot);
  const current=load(db);
  assert.deepEqual(progress(current.profiles[0]),progress(p));
  assert.equal(current.profiles[0].stars,10);
  assert.equal(persist(current,db),true);
});

function checkRoute(area,start,path){
  assert.ok(path.length);
  let from=start;
  for(const to of path){
    const n=Math.ceil(Math.hypot(to.x-from.x,to.z-from.z)/.015);
    for(let i=0;i<=n;i++){
      const t=n?i/n:0;
      assert.ok(area.free(from.x*(1-t)+to.x*t,from.z*(1-t)+to.z*t),'crossed blocked space');
    }
    from=to;
  }
}

test('7.0 routes around obstacles with room for an explorer and keeps direct walks straight',()=>{
  const area=nav([{x:0,z:0,w:2,d:3}],[-6,6,-5,5]);
  const start={x:-4,z:0},goal={x:4,z:0},direct={x:-4,z:-4};
  assert.equal(area.free(1.2,0),false);
  assert.equal(area.free(1.4,0),true);
  assert.equal(area.clear(start,goal),false);
  assert.deepEqual(area.path(start,direct),[direct]);
  const route=area.path(start,goal);
  assert.ok(route.length>1);
  checkRoute(area,start,route);
  assert.deepEqual(route.at(-1),goal);
});

test('7.0 blocked and off-map destinations cannot cross the table or room bounds',()=>{
  const area=nav([{x:0,z:-1.5,w:4,d:2.4}],inside);
  const start={x:0,z:3.23};
  for(const target of [{x:0,z:-1.5},{x:16,z:20},{x:-17,z:3}]){
    assert.equal(area.free(target.x,target.z),false);
    const route=area.path(start,target);
    checkRoute(area,start,route);
    assert.notDeepEqual(route.at(-1),target);
  }
});

test('7.0 missing and non-finite raycast results do not become paths',()=>{
  const area=nav([]),spawn={x:0,z:7.25};
  for(const invalid of [undefined,null,{}, {x:NaN,z:1},{x:0,z:Infinity}]){
    assert.equal(area.clear(spawn,invalid),false);
    assert.deepEqual(area.path(spawn,invalid),[]);
    assert.deepEqual(area.path(invalid,spawn),[]);
  }
});

test('7.0 all rotated entrances are reachable while each building footprint is blocked',()=>{
  const village=nav([...walls(),{x:0,z:0,w:3,d:3}]),spawn={x:0,z:7.25};
  for(const place of Object.values(places)){
    const door=entry(place),route=village.path(spawn,door);
    assert.equal(village.free(place.x,place.z),false);
    assert.equal(village.free(door.x,door.z),true);
    checkRoute(village,spawn,route);
    assert.deepEqual(route.at(-1),door);
  }
});

test('Harbor activities pay once across reloads and preserve festival progress',()=>{
 const db=storage(),save=load(db),p=save.profiles[0],before=p.stars;
 for(const id of ['market','pier'])assert.equal(award(p,id),5);
 persist(save,db);
 const again=load(db).profiles[0];
 for(const id of ['market','pier'])assert.equal(award(again,id),0);
 assert.equal(again.stars,before+10);
 assert.equal(nextStop(progress(again)),'bakery');
 assert.deepEqual(progress(again).stops,{});
});
