import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {creativeGames,playCreative,bump,flight,hoops,pour,scriptFor} from '../world/creative-realms.js';
import {makers,playMaker} from '../world/maker-realms.js';

// Run the real stage callbacks with a deterministic clock and Three.js
// transforms, without requiring GPU acceleration in the Node test suite.
function mount(play,id,state={}){
 const buttons=new Map(),targets=new Map(),won=[];
 let time=0,loop=[],builder,note='',saves=0;
 const shape=(p,x=0,y=0,z=0)=>{
  const g=new T.Group();g.position.set(x,y,z);if(p)p.add(g);return g;
 };
 const stub=()=>{};
 const s={T,
  draw(f){time=0;loop=[];buttons.clear();targets.clear();builder=f;f(s)},
  refresh(){s.draw(builder)},tick(f){loop.push(f)},note(line){note=line},
  action(label,cb){buttons.set(label,cb);return {style:{},setAttribute:stub}},
  tap(g,f,label){targets.set(label,f)},
  group:shape,person:shape,pet:shape,ball:shape,rod:shape,box:shape,cyl:shape,ring:shape,
  tell:stub,theme:stub,view:stub,feedback:stub,drag:stub,burst:stub
 };
 play(s,id,{state,save(){saves++},sound:stub,say:stub,win(i){won.push(i)},home:stub,exit:stub});
 const click=k=>{
  const fn=buttons.get(k)||targets.get(k);assert.ok(fn,'Missing control '+k);fn();
 };
 const tap=i=>{
  const label=[...targets.keys()].find(k=>k.endsWith(' '+(i+1)));
  assert.ok(label,'Missing target '+i);click(label);
 };
 const step=n=>{
  for(let i=0;i<n*30;i++){time+=1/30;for(const f of loop)f(time,1/30)}
 };
 return {click,tap,step,won,note:()=>note,saves:()=>saves};
}

const fixes={marble:[1],coaster:[1],domino:[8,8],race:[1],quest:[12],boat:[19],treehouse:[6],home:[8],aquarium:[16],robot:[13,13]};
for(const {id,test:run} of makers){
 test(id+' can be edited, undone, saved, resumed and played to completion',()=>{
  const state={},editor=mount(playMaker,id,state);
  editor.tap(fixes[id][0]);editor.click('Undo');
  assert.equal(state[id].cells[fixes[id][0]],null);
  for(const i of fixes[id])editor.tap(i);
  assert.ok(editor.saves()>=3);
  const {click,tap,step,won}=mount(playMaker,id,JSON.parse(JSON.stringify(state)));
  click(run);
  if(id==='quest')for(const i of [1,6,11,12,13,14,19])tap(i);
  if(id==='treehouse')tap(12);
  if(id==='home')for(const i of [1,9,8])tap(i);
  if(id==='aquarium')tap(16);
  step(14);
  assert.deepEqual(won,[id]);
  click('Edit');
 });
}

test('Playable physics and choice rules preserve inputs and respond to every option',()=>{
 assert.equal(creativeGames.length,5);
 const levels=[0,1,2];assert.deepEqual(pour(levels,1),[0,2,2]);assert.deepEqual(levels,[0,1,2]);
 assert.deepEqual(pour(levels,2),levels);
 const bots=[{x:0,z:0,u:25,v:0},{x:1.11,z:0,u:0,v:0}];
 assert.equal(bump(bots,.12),true);assert.ok(bots[1].u>bots[0].u);
 for(const [d,h] of hoops){
  const scores=[];
  for(let n=0;n<3;n++)for(let p=0;p<3;p++)scores.push(Math.abs(flight(n,p,d).height-h)<.324);
  assert.ok(scores.includes(true)&&scores.includes(false));
 }
 const scripts=new Set();
 for(let place=0;place<3;place++)for(let hero=0;hero<3;hero++)for(let ending=0;ending<3;ending++)
  scripts.add(scriptFor({place,hero,ending}).join(' '));
 assert.equal(scripts.size,27);
});

test('Paper Pilots must clear all three hoops',()=>{
 const {click,step,won}=mount(playCreative,'paper');
 click('Launch');step(5);assert.deepEqual(won,[]);
 for(const [n,p] of [[1,0],[2,1],[0,1]]){
  for(let i=0;i<n;i++)click('Nose');
  if(p)click('Push');
  click('Launch');step(5);
 }
 assert.deepEqual(won,['paper']);
});

test('Splash Factory rewards only after final ride',()=>{
 const {click,step,won}=mount(playCreative,'waterpark');
 for(let i=0;i<6;i++){click('Splash');step(1)}
 assert.deepEqual(won,[]);step(3);assert.deepEqual(won,['waterpark']);
});

test('Bumper Bots transfers momentum, clears all three and awards once',()=>{
 const {click,step,won}=mount(playCreative,'roboplay');
 for(let i=0;i<8;i++){click('Bump');step(6)}
 assert.deepEqual(won,['roboplay']);
});

test('Rhythm game responds to colors and preserves child-created patterns',()=>{
 const state={};
 const {click,step,won,note}=mount(playCreative,'band',state);
 for(let r=0;r<3;r++){
  const colors=[];step(.4);colors.push(note());
  for(let i=0;i<=r;i++){step(.8);colors.push(note())}
  step(1);
  for(const color of colors)click(color+' drum');
 }
 assert.deepEqual(won,['band']);click('Record');click('Green drum');click('Red drum');
 assert.deepEqual(state.beats,[2,0]);
});

test('Theater choices persist through each act and the ending',()=>{
 const state={};
 const {click,step,won}=mount(playCreative,'theater',state);
 for(const key of ['Setting','Star','Ending','Curtain up','Bark','Next scene','Roll','Next scene','Finale']){
  click(key);step(1);
 }
 assert.deepEqual(state.playbill,{place:1,hero:1,ending:1});assert.deepEqual(won,['theater']);
});
