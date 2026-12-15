// Exercise each native lab through its public 3D controls, including restored
// drafts. The recording stage uses actual Three.js transforms, no GPU or DOM.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import * as T from 'three';
import {labOrder} from '../docs/science-model.mjs';
import {fieldMystery} from '../docs/field-mysteries.mjs';
import {scienceGames} from '../docs/science.js';

function rig(kind,seed,grade,level){
 const actions=new Map(),targets=new Map(),drops=new Map(),ticks=[];
 let saved={},errors=0,completion=0,close,prompt;
 const group=(parent,x=0,y=0,z=0)=>{
  const node=new T.Group();
  parent?.add(node);
  node.position.set(x,y,z);
  return node;
 };
 const stage={
  T,reduced:seed%2===0,root:group(),group,person:group,box:group,ball:group,
  cyl:group,ring:group,rod:group,blob:group,label:(p,t,x,y,z)=>group(p,x,y,z),
  theme(){},view(){},note(){},tell(text){prompt=text},tick(fn){ticks.push(fn)},
  action(name,fn,primary,disabled){if(!disabled)actions.set(name,fn)},
  tap(obj,fn,name){actions.set(name,fn);targets.set(name,obj)},
  drag(obj,release){drops.set(obj,release)},
  draw(build){
   stage.root.clear();actions.clear();targets.clear();drops.clear();ticks.length=0;
   build(stage);
   for(const tick of ticks)tick(1,.016);
   assert.ok(prompt);
  }
 };
 const slider={dataset:{labDial:kind==='water'?'temp':'distance'},matches:()=>true};
 const root={
  addEventListener(){},removeEventListener(){},
  querySelector(sel){
   if(sel==='h3')return {textContent:prompt};
   if(sel.includes('data-field-action'))return null;
   return slider;
  }
 };
 function resume(){
  close?.();
  close=scienceGames[kind]({
   root,grade,seed,level,stage,draft:structuredClone(saved),hint(){},say(){},sound(){},
   save:s=>{saved=structuredClone(s)},mistake:()=>errors++,complete:()=>completion++
  });
 }
 resume();
 return {
  resume,
  press(name){assert.ok(actions.has(name),'Missing '+name+' at '+prompt);actions.get(name)()},
  drop(from,to){
   const release=drops.get(targets.get(from));
   assert.ok(release&&targets.has(to),'No drag path from '+from+' to '+to);
   release(targets.get(to));
  },
  finish(){
   this.press('Save discovery');this.press('Save discovery');
   assert.equal(completion,1);assert.equal(errors,0);
   close();
  },
  get draft(){return saved}
 };
}

for(const kind of Object.keys(scienceGames)){
 test('3D '+kind+' accepts original seeded trials, persists steps and awards once',()=>{
  for(const [grade,level] of [[2,1],[5,4]])for(let seed=0;seed<9;seed++){
   const field=kind==='weather'||kind==='fossil';
   const o=field?null:labOrder(kind,grade,level,seed);
   const answers={
    plant:'The supplied tray',animal:o?.home,water:o?.result,
    float:o?.floats?'Float':'Sink',magnet:o?.pull?'It will move':'It will stay',
    shadow:o?.target,circuit:o?.wire,space:o?.route?.[0],
    weather:grade===5?'Cloud droplets':'Evaporate',fossil:'Soft sediment'
   };
   const lab=rig(kind,seed,grade,level);
   const {press,resume,drop}=lab;
   press(answers[kind]);resume();
   switch(kind){
    case 'plant':
     press('Plant both seedlings');press(o.factor==='water'?'Water the control':'Light the control');
     for(let i=0;i<3;i++)press('Grow one day');
     press('Try supplying both trays');press('Restore original trial');
     break;
    case 'animal':
     drop(o.animal,o.home);resume();drop(o.food,o.animal);break;
    case 'water':
     for(let i=0;i<Math.abs(o.target-15)/5;i++)press(o.target>15?'Heat':'Cool');
     press('Record temperature');break;
    case 'magnet':press('Bring magnet to the sample');press('Record observation');break;
    case 'float':drop('Release '+o.name,'Release into the water');break;
    case 'circuit':drop(o.wire,'Circuit gap');resume();press('Close switch');press('Check lamp');break;
    case 'space':for(const planet of o.route)press(planet);break;
    case 'shadow':
     press(o.target==='Larger'?'Move toward lamp':'Move toward screen');
     press('Record shadow');break;
    case 'fossil':
     for(let i=1;i<=3;i++)press('Brush site '+i);
     for(const [j,name] of ['Skull','Spine','Tail'].entries()){drop(name,'Frame '+(j+1));resume()}
     break;
    case 'weather':
     press('Warm the lake');press('Cool');press('Cool');press('Observe the air');
     press('Let the droplets grow');break;
   }
   resume();
   if(field){
    const q=fieldMystery(kind,grade,level,seed);
    press('Try an evidence mystery');resume();press(q.choices[q.answer]);resume();
    assert.equal(lab.draft.mystery.solved,true);
   }
   lab.finish();
  }
 });
}
