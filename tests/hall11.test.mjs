import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {hall} from '../world/hall.js';
import {originalTitles} from '../docs/archive.js';
import {cinemaBooks} from '../docs/cinema4-data.js';
test('Learning Hall offers every storybook, subject, museum and weekly project at walkable tables',()=>{
 const scene=new Group(),opened=[],shelves=[];
 const h=hall({learn:key=>shelves.push(key),activity:key=>opened.push(key),quality:'balanced'});
 scene.add(h.root);
 const titles=[...Object.keys(cinemaBooks),'museum','weekly'],subjects=['math','english','science','logic','books'];
 const all=h.root.children.map(x=>x.userData.action).filter(Boolean);
 assert.equal(all.length,subjects.length+titles.length);
 for(const key of [...titles,...subjects]){
  assert.ok(all.includes('trail:'+key),key);
  const goal=h.target(key);
  assert.ok(h.nav.free(goal.x,goal.z),key);
  let pos=h.spawn;
  for(const step of h.nav.path(pos,goal)){assert.ok(h.nav.clear(pos,step));pos=step}
  assert.equal(h.near(pos)?.id,key);
  h.interact(key);h.tick(.025,5.41);
 }
 assert.deepEqual(opened,titles);
 assert.deepEqual(shelves,subjects);
 assert.ok(opened.every(k=>originalTitles[k]));
 h.dispose();assert.equal(scene.children.length,0);
});
