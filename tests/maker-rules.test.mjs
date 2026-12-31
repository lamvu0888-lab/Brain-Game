import test from 'node:test';
import assert from 'node:assert/strict';
import {makers,startBoard,loadBoard,last,change,trace,next,adventure,flotation,designCheck} from '../world/maker-rules.mjs';
import {rails} from '../world/maker-models.js';

test('Ten independent editable studios with immutable starter layouts',()=>{
 assert.equal(new Set(makers.map(m=>m.id)).size,10);
 for(const {id,tools} of makers){
  const source=startBoard(id);
  assert.deepEqual(loadBoard(id,JSON.parse(JSON.stringify(source))),source);
  const i=source.cells.findIndex(p=>p===null),board=change(id,source,i,tools[0]);
  assert.equal(source.cells[i],null);assert.equal(board.cells[i].k,tools[0]);
  let rotated=board;
  for(let j=0;j<4;j++)rotated=change(id,rotated,i,tools[0]);
  assert.deepEqual(rotated,board);
  assert.deepEqual(change(id,rotated,i,'Erase'),source);
  assert.deepEqual(loadBoard(id,{cells:[{}]}),source);
 }
});

test('Dragging swaps pieces, protects start and finish, and never mutates old saves',()=>{
 const b=startBoard('robot'),swapped=change('robot',b,3,'Arrow',2);
 assert.deepEqual(swapped.cells[3],b.cells[2]);assert.deepEqual(swapped.cells[2],b.cells[3]);
 for(const i of [-1,0,last,20,1.5]){
  assert.equal(change('robot',b,i,'Erase'),b);
  assert.equal(change('robot',b,1,'Arrow',i),b);
 }
 assert.equal(next(4,0),-1);assert.equal(next(5,2),-1);
 const saved=structuredClone(b);saved.cells[0]=null;saved.cells[2].k='Fish';
 assert.deepEqual(loadBoard('robot',saved),b);
});

for(const id of ['marble','race','coaster']){
 test(id+' rails must align, connect and keep endpoint heights continuous',()=>{
  const starter=startBoard(id),tool=id==='race'?'Road':'Rail';
  assert.equal(trace(id,starter).bad,1);
  const complete=change(id,starter,1,tool),route=trace(id,complete);
  assert.equal(route.ok,true);
  assert.equal(trace(id,change(id,complete,2,tool)).ok,false);
  const sample=rails(id,complete,route.path);
  route.path.slice(1).forEach((i,n)=>{
   const prev=sample(route.path[n],1,0,true),curr=sample(i,0,0,true);
   assert.ok(Math.hypot(...prev.map((v,j)=>v-curr[j]))<.0001);
   if(id==='marble')assert.ok(sample(i,0,0,true)[1]>=sample(i,1,0,true)[1]);
  });
  if(id!=='marble'){
   const plain=change(id,change(id,change(id,complete,7,'Erase'),7,tool),7,tool);
   assert.equal(trace(id,plain).ok,false);
  }
 });
}

test('Dominoes detect loops and can reach their bell',()=>{
 let b=startBoard('domino');assert.equal(trace('domino',b).ok,false);
 b=change('domino',change('domino',b,8,'Gold'),8,'Gold');
 assert.equal(trace('domino',b).ok,true);
 b=change('domino',change('domino',b,1,'Blue'),1,'Blue');
 assert.match(trace('domino',b).message,/loop/);
});

test('A robot route must actually pass both power cells',()=>{
 const b=startBoard('robot');
 const done=change('robot',change('robot',b,13,'Arrow'),13,'Arrow');
 assert.equal(trace('robot',done).ok,true);
 let short=startBoard('robot',true);
 for(const i of [1,2,3,4,9,14]){
  short=change('robot',short,i,'Arrow');
  if(i>=4)short=change('robot',short,i,'Arrow');
 }
 assert.match(trace('robot',short).message,/energy/);
});

test('Treasure rules count unique keys and prevent skipping or stepping through bushes',()=>{
 const b=change('quest',startBoard('quest'),12,'Path');
 assert.deepEqual(adventure(b,[0],5).trail,[0]);
 assert.deepEqual(adventure(b,[0],19).trail,[0]);
 let walk=[0];
 for(const i of [1,0,1,6,11,12,13,14])walk=adventure(b,walk,i).trail;
 assert.equal(adventure(b,walk,19).ok,true);
 assert.equal(adventure({...b,need:3},walk,19).ok,undefined);
 assert.deepEqual(loadBoard('quest',{...b,prize:'Bloom',need:3}),{...b,prize:'Bloom',need:3});
});

test('Penguin raft checks both capacity and balance, including off-center sails',()=>{
 const starter=startBoard('boat');
 assert.equal(flotation(starter).load,12);assert.equal(flotation(starter).lift,9);
 assert.equal(flotation(starter).ok,false);
 const b=change('boat',starter,19,'Float');
 assert.equal(flotation(b).ok,true);
 assert.match(flotation(change('boat',b,19,'Float',1)).message,/tips/);
 assert.match(flotation(change('boat',startBoard('boat',true),7,'Float')).message,/heavy/);
});

test('Playable room requirements use actual objects, including connected tree fort',()=>{
 for(const [id,tool,i] of [['home','Ball',8],['aquarium','Kelp',16],['treehouse','Slide',6]]){
  const starter=startBoard(id);
  assert.ok(designCheck(id,starter));
  assert.equal(designCheck(id,change(id,starter,i,tool)),'');
 }
 assert.ok(designCheck('treehouse',change('treehouse',startBoard('treehouse'),16,'Slide')));
});
