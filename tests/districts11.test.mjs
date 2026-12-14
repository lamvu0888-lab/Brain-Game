import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {originalTitles} from '../docs/archive.js';
import {friendTakes} from '../docs/voices11.js';
import {district} from '../world/districts.js';

for(const id of ['farm','beach','city','mountain','dream']){
 test(id+' has four reachable original activities and a resumable three-piece project',()=>{
  const scene=new Group(),won=[],opened=[],spoken=[];
  let snapshot={};
  function visit(reduced=false){
   const state=structuredClone(snapshot);
   const d=district({id,state,reduced,quality:reduced?'low':'balanced',
    save(){snapshot=structuredClone(state)},play(){},say(line){spoken.push(line)},notify(){},
    win(name){won.push(name)},activity(key){opened.push(key)}
   });
   scene.add(d.root);
   return d;
  }
  let d=visit(),pos=d.spawn;
  const actions=d.root.children.map(node=>node.userData.action).filter(Boolean).map(a=>a.replace(/^trail:/,''));
  assert.equal(new Set(actions).size,8);
  function walkTo(key){
   const goal=d.target(key);
   assert.ok(goal&&d.nav.free(goal.x,goal.z),key);
   const route=d.nav.path(pos,goal);
   assert.ok(route.length,key);
   for(const step of route){
    assert.ok(d.nav.clear(pos,step),key);
    pos=step;
   }
   assert.equal(d.near(pos)?.id,key);
   d.interact(key);
   d.tick(.05,36,pos);
  }
  for(const key of actions.filter(k=>!k.startsWith('piece')&&k!=='finish')){
   assert.ok(Object.hasOwn(originalTitles,key),key);
   walkTo(key);assert.equal(opened.at(-1),key);
  }
  walkTo('finish');
  assert.ok(friendTakes[spoken[0]],'prompt has bundled speech');
  assert.equal(won.length,0);
  walkTo('piece2');d.interact('piece2');
  assert.deepEqual(snapshot.projects[id],{done:false,pieces:4});
  d.dispose();assert.equal(scene.children.length,0);

  d=visit(true);pos=d.spawn;
  assert.equal(d.target('piece2'),null);
  walkTo('piece0');walkTo('piece1');
  assert.equal(snapshot.projects[id].pieces,7);
  assert.match(d.hint(),/gold diamond/);
  walkTo('finish');assert.equal(snapshot.projects[id].done,true);
  d.interact('finish');d.dispose();
  d=visit();pos=d.spawn;
  walkTo('finish');d.tick(.05,37,pos);d.tick(.05,42,pos);
  assert.deepEqual(won,[id]);
  for(const i of [0,1,2])assert.equal(d.target('piece'+i),null);
  d.dispose();assert.equal(scene.children.length,0);
 });
}
