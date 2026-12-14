import {test} from 'node:test';
import assert from 'node:assert/strict';
import {missions} from '../docs/catalog.js';
import {originalTitles} from '../docs/archive.js';
import {gameLoaders} from '../docs/mission-registry4.js';
import {journal,neighbors,played,notePattern,regions,shelves} from '../world/passport.mjs';
import {progress} from '../world/gameplay.mjs';
import {load,persist} from '../docs/journal.js';
import {places} from '../world/nav.mjs';

test('every original generator or book has a shelf in a physical place and a direct link',()=>{
 const ids=Object.keys(missions).sort();
 assert.equal(ids.length,41);
 assert.deepEqual(Object.keys(gameLoaders).sort(),ids);
 assert.deepEqual([...new Set(Object.values(shelves).flat())].sort(),ids);
 for(const id of ids)assert.equal(originalTitles[id],missions[id].title);
 for(const key of Object.keys(shelves)){
   assert.ok(Object.hasOwn(places,key)||Object.hasOwn(regions,key));
   assert.equal(new Set(shelves[key]).size,shelves[key].length);
 }
});
test('saved projects and memories follow the active child, without creating mastery records or replay rewards',()=>{
 const store=new Map(),device={getItem:key=>store.get(key),setItem:(key,value)=>store.set(key,value)};
 const data=load(device),first=data.profiles[0],balance=first.stars;
 const second=structuredClone(first);second.uid='another';data.profiles.push(second);
 const j=journal(progress(first));const previous=JSON.stringify(first.records);
 assert.equal(played(first,'soccer','leo'),2);
 assert.equal(played(first,'soccer','leo'),0);
 j.lengths=[1,3];j.projects.farm={pieces:2,done:false};
 assert.ok(persist(data,device));
 const updated=load(device);
 assert.equal(updated.profiles[0].stars,balance+2);
 assert.equal(JSON.stringify(updated.profiles[0].records),previous);
 const a=journal(progress(updated.profiles[0])),b=journal(progress(updated.profiles[1]));
 assert.equal(a.memories.leo.soccer,2);
 assert.deepEqual(a.lengths,[1,3]);assert.equal(a.projects.farm.pieces,2);
 assert.deepEqual(b.earned,{});assert.equal(b.projects.farm,undefined);
 assert.equal(updated.profiles[1].stars,balance);
 assert.equal(played(updated.profiles[0],'soccer','leo'),0);
 assert.equal(played(updated.profiles[1],'soccer','leo'),2);
 assert.equal(Object.keys(neighbors).length,5);
});
test('duet melodies remain playable, gradual and repeatable',()=>{
 const white=[0,2,4,5,7,9,11,12];
 assert.deepEqual(notePattern(0,5),[0,2,4]);
 for(let level=0;level<40;level++){
  const melody=notePattern(level,level+5);
  assert.deepEqual(melody,notePattern(level,level+5));
  assert.equal(melody.length,Math.min(6,3+Math.floor(level/2)));
  assert.ok(melody.every(n=>white.includes(n)));
 }
});
