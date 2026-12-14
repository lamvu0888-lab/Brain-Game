import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3, PerspectiveCamera, Scene} from 'three';
import {explorer, puppy} from '../world/actors.js';
import {playGame} from '../world/games.js';
import {dispose} from '../world/render.js';

// Run the actual game loop with the real articulated actors. Canvas paint is
// checked separately in-browser. Here we only need the mesh for raycasting.
function field(t,id,reduced=false){
 const context=new Proxy({createRadialGradient:()=>({addColorStop(){}})},{get:(o,key)=>o[key]??(()=>{})});
 const oldDocument=globalThis.document;
 globalThis.document={createElement:()=>({getContext:()=>context})};
 const scene=new Scene(),hero=explorer('teal'),pup=puppy(),wins=[];
 let actions,clock=0,game;
 try{
  game=playGame({hero,pup,id,reduced,friend:'leo',win:name=>wins.push(name),play(){},say(){},
   display:(label,buttons)=>{actions=new Map(buttons)}});
 }finally{
  if(oldDocument===undefined)delete globalThis.document;
  else globalThis.document=oldDocument;
 }
 scene.add(game.root,hero,pup);
 t.after(()=>{
  game.dispose();
  assert.equal(game.root.parent,null);
  assert.deepEqual(scene.children,[hero,pup]);
  dispose(scene);
 });
 function step(seconds,x=0,z=0,run=false){
  for(let j=0;j<Math.round(seconds*30);j++)game.tick(1/30,clock+=1/30,x,z,run);
 }
 function press(name){assert.ok(actions.has(name),name+' should be available in '+game.phase);actions.get(name)()}
 function hit(key){
  const action='playfield:'+key;
  assert.ok(game.root.children.some(c=>c.userData.action===action));
  game.tap(null,action);
 }
 function check(total){
  assert.equal(game.phase,'complete');
  assert.equal(game.score,total);
  step(2);
  assert.deepEqual(wins,[id]);
  press('Again');
  assert.equal(game.score,0);
  assert.notEqual(game.phase,'complete');
 }
 return {game,hero,pup,step,press,hit,check};
}

test('soccer: keeper blocks a central shot, teammates pass and finish a hat trick',t=>{
 const {game,hero,step,press,hit,check}=field(t,'soccer');
 game.tap(new Vector3(0,0,-4.5),'playfield:goal');step(2.7);
 assert.equal(game.score,0);
 assert.equal(game.phase,'carry');
 press('Pass');step(4);assert.equal(game.phase,'assist');
 press('Pass');step(2);assert.equal(game.phase,'carry');
 for(let i=0;i<3;i++){
  if(i===1)press('Pass');else hit('kid:0');
  step(1.1);
  assert.equal(game.phase,'assist');
  step(6); // A reader may need a few seconds to choose what to do next.
  assert.equal(game.phase,'assist');
  if(i===0)press('Kick');else hit('goal');
  step(3.2);
  assert.equal(game.score,i+1);
 }
 check(3);
 for(const aspect of [.458,1,1.78]){
  const eye=new Vector3(),at=new Vector3();
  const cam=new PerspectiveCamera(game.camera(eye,at,aspect),aspect,.05,130);
  cam.position.copy(eye);cam.lookAt(at);cam.updateMatrixWorld();
  for(const point of [hero.position,new Vector3(-4.44,0,4.22),new Vector3(4.44,0,4.22),new Vector3(2.2,2.1,-4.5)]){
   const p=point.clone().project(cam);
   assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y),Math.abs(p.z))<1,'field must fit on screen');
  }
 }
});

test('tag: switch runners, dash away, then take another turn',t=>{
 const {game,step,press,hit,check}=field(t,'tag');
 hit('kid:0');
 for(let i=0;i<90&&game.phase==='chase';i++)step(1/30);
 assert.equal(game.phase,'run');
 step(6);assert.equal(game.phase,'run');
 press('Dash');step(6);
 assert.equal(game.phase,'chase');
 press('Chase');step(6);assert.equal(game.phase,'run');
 press('Dash');step(6);assert.equal(game.phase,'chase');
 press('Chase');step(6);
 check(3);
});

test('hide-and-seek: puppy points to an occupied spot and friends can be uncovered only once',t=>{
 const {game,pup,step,press,hit,check}=field(t,'seek');
 const start=pup.position.clone();
 press('Puppy clue');step(2.5);
 assert.ok(start.distanceTo(pup.position)>1);
 for(let j=0;j<5&&game.phase!=='complete';j++){
  hit('cover:'+j);step(3);
  const score=game.score;
  hit('cover:'+j);step(.1);
  assert.equal(game.score,score);
 }
 check(3);
});

test('trampolines: wrong hoop gives a jump but no point, then five clean landings',t=>{
 const {game,hero,step,press,hit,check}=field(t,'bounce',true);
 hit('pad:4');step(.96);
 assert.ok(hero.position.y>1&&hero.position.y<2);
 step(1);
 assert.equal(game.score,0);
 for(let i=0;i<5;i++){
  press('Next hoop');step(3);
  assert.equal(game.score,i+1);
 }
 check(5);
 step(5,1,1,true);
 assert.ok(hero.position.x<=4.44&&hero.position.z>=-4.22);
});
