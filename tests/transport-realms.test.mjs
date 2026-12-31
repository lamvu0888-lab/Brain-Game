import assert from 'node:assert/strict';
import {test} from 'node:test';
import * as T from 'three';
import {rides,playRide} from '../world/transport-realms.js';
import {wildGames,playWild} from '../world/wild-realms.js';
import {circuit} from '../world/transport-land.js';

// Exercise the real stage callbacks and Three transforms without a GPU.
function fixture(id,previous={},reduced=false){
 const attach=(p,x=0,y=0,z=0)=>{
  const g=new T.Group();g.position.set(x,y,z);(p||stage.root).add(g);return g;
 };
 const state=structuredClone(previous),wins=[],speech=[];
 let saved={},ticks,buttons,touches,elapsed,prompt,redraw;
 const stage={T,low:reduced,reduced,
  refresh(){stage.draw(redraw)},draw(start){redraw=start;stage.root=new T.Group();ticks=[];buttons=[];touches=[];elapsed=0;start(stage)},
  group:attach,ball:attach,box:attach,cyl:attach,ring:attach,rod:attach,person:attach,pet:attach,
  blob:(p,x,z)=>attach(p,x,.012,z),label:(p,_,x,y,z)=>attach(p,x,y,z),
  tap(o,fn,label){touches.push({o,fn,label})},
  drag(o,drop,move){const entry=touches.find(t=>t.o===o);if(entry)Object.assign(entry,{drop,move});else touches.push({o,drop,move})},
  tick(fn){ticks.push(fn)},
  action(textContent,fn,primary){const b={textContent,fn,primary};buttons.push(b);return b},
  theme(){},view(){},burst(){},feedback(){},note(){},tell(textContent){return prompt={textContent}}
 };
 const run=wildGames.some(game=>game.id===id)?playWild:playRide;
 run(stage,id,{state,save(){saved=structuredClone(state)},sound(){},say(line){speech.push(line)},win(name){wins.push(name)},exit(){},home(){}});
 function frames(count,dt=.04){
  for(let i=0;i<count;i++){
   elapsed+=dt;
   ticks.forEach(t=>t(elapsed,dt));
  }
  stage.root.updateMatrixWorld(true);
  stage.root.traverse(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite),'valid 3D pose'));
 }
 return {stage,wins,speech,frames,get save(){return saved},get buttons(){return buttons},get targets(){return touches},get prompt(){return prompt.textContent},
  act(){const b=buttons.find(b=>b.primary);assert.ok(b&&!b.disabled);b.fn()}
 };
}

test('The railway closes smoothly and maps taps to the track',()=>{
 const track=circuit(T);
 assert.deepEqual(track.at(0),track.at(track.length));
 for(let d=0;d<track.length;d+=.25){
  const a=track.at(d),b=track.at(track.nearest(a.x,a.z));
  assert.ok(Math.hypot(b.x-a.x,b.z-a.z)<.1);
 }
});

test('Ride ids are unique and unsupported trips do not open',()=>{
 assert.equal(new Set(rides.map(r=>r.id)).size,10);
 assert.throws(()=>fixture('constructor'),RangeError);
});

for(const {id} of rides)test(id+' can be completed, resumed and replayed without duplicate rewards',()=>{
 let f=fixture(id);
 f.frames(150);assert.equal(f.wins.length,0,'no idle rewards');
 assert.equal(f.speech.length,1);
 f.act();f.frames(125);
 assert.ok(f.save.journeys[id]);
 const first=f.prompt;
 f=fixture(id,f.save,true);
 assert.equal(f.prompt,first);
 for(let i=0;i<16&&!f.wins.length;i++){f.act();f.frames(50,.12)}
 assert.deepEqual(f.wins,[id],f.prompt);
 assert.equal(f.save.journeys[id],undefined);
 f.frames(500);assert.deepEqual(f.wins,[id]);
 f.act();f.frames(2);
 assert.equal(f.save.journeys[id].step,0);
 assert.notEqual(f.buttons[0].textContent,'Play again');
});

test('Steering, braking, touch targets and profile separation',()=>{
 const a=fixture('plane'),b=fixture('plane');
 const {move,drop}=a.targets[0];
 move(new T.Vector3(2,0,0));a.frames(6);drop(null,new T.Vector3(2,0,-1));a.frames(7);
 a.buttons.find(b=>b.textContent==='Brake').fn();
 assert.ok(a.save.journeys.plane.x>-2.4);
 assert.equal(a.save.journeys.plane.step,0);
 a.targets.find(t=>t.label==='Hoop 1').fn();a.frames(100);
 assert.equal(a.save.journeys.plane.step,1);
 assert.deepEqual(b.save,{});
});

const routes={
 safari:[['Rabbit','Take photo'],['Owl','Take photo'],['Fox','Take photo'],['Bear','Take photo']],
 rafting:[['Left'],['Right'],['Middle'],['Left'],['Middle'],['Right']],
 horseback:[['Hop'],['Long jump'],['High jump'],['Long jump'],['Hop']],
 climbing:[['Left'],['Center'],['Right'],['Right'],['Center'],['Left']],
 camping:[['tent poles','Camp spot'],['canvas','Camp spot'],['sleeping bag','Camp spot'],['lantern','Camp spot']]
};
function press(f,label){
 const ctrl=f.buttons.find(b=>b.textContent===label)||f.targets.find(t=>t.label===label);
 assert.ok(ctrl&&!ctrl.disabled,'Control active • '+label);
 ctrl.fn();
}
for(const {id} of wildGames)test(id+' saves stable moves, restores the trail and awards exactly once',()=>{
 let f=fixture(id);
 f.frames(50);
 assert.equal(f.wins.length,0);
 for(const [i,actions] of routes[id].entries()){
  for(const name of actions)press(f,name);
  f.frames(60);
  if(i<routes[id].length-1){
   assert.equal(f.save.trails[id].step,i+1);
   f=fixture(id,f.save,i%2===0);
  }
 }
 assert.deepEqual(f.wins,[id]);
 assert.equal(f.save.trails[id],undefined);
 f.frames(100);assert.deepEqual(f.wins,[id]);
 press(f,'Play again');
 assert.ok(f.buttons.some(b=>b.textContent==='More games'));
});
test('Unsafe jumps, wrong lanes, closed holds and wrong animals can be retried',()=>{
 for(const [id,seq] of [['rafting',['Right']],['climbing',['Center']],['safari',['Owl','Take photo']],['camping',['canvas','Camp spot']]]){
  const f=fixture(id);
  seq.forEach(x=>press(f,x));f.frames(64);
  assert.deepEqual(f.save,{});assert.deepEqual(f.wins,[]);
 }
 const pony=fixture('horseback');press(pony,'Hop');pony.frames(53);press(pony,'Hop');pony.frames(53);
 assert.equal(pony.save.trails.horseback.step,1);
});
test('Interrupted campsite construction can resume with a real drop and no duplicate item',()=>{
 const f=fixture('camping');
 function poles(){
  const t=f.targets.find(t=>t.label==='tent poles'),v=new T.Vector3(-.78,0,-1.1);
  t.move(v);t.drop(null,v);
 }
 poles();f.frames(4);f.stage.refresh();f.frames(33);
 assert.deepEqual(f.save,{});
 poles();f.frames(33);assert.equal(f.save.trails.camping.step,1);
 assert.equal(f.targets.find(t=>t.label==='tent poles'),undefined);
});
