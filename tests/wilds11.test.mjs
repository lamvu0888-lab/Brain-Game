import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Vector3,Raycaster} from 'three';
import {bridgeProject,wilds} from '../world/wilds.js';

function actionAlong(area,point,from=[0,2.43,13.5]){
 const origin=new Vector3(...from);
 const ray=new Raycaster(origin,new Vector3(...point).sub(origin).normalize());
 area.root.updateMatrixWorld();
 for(const hit of ray.intersectObject(area.root)){
  let action=null,visible=true;
  for(let o=hit.object;o;o=o.parent){
   visible&&=o.visible;
   action??=o.userData.action;
  }
  if(visible)return action??null;
 }
 return null;
}

test('Crystal Lake permits all 24 exact ways to span six metres, with reloads mid-build',()=>{
 let count=0;
 function route(prefix,n){
  if(!n){
   count++;
   const s={};let model=bridgeProject(s);
   assert.equal(model.build(),'measure');
   assert.equal(model.build(),'choose');
   prefix.forEach((length,index)=>{
    assert.equal(model.pick(length),true);
    model=bridgeProject(s);
    assert.equal(model.build(),index===prefix.length-1?'finish':'fit');
   });
   const done=bridgeProject(structuredClone(s));
   assert.equal(done.total,6);
   assert.equal(done.build(),'done');
   assert.equal(done.pick(1),false);
   return;
  }
  for(let k=1;k<=Math.min(n,3);k++)route([...prefix,k],n-k);
 }
 route([],6);assert.equal(count,24);
});

test('A long board can be replaced without losing progress or counting an extra metre',()=>{
 const s={lengths:[3,2,'2',-1],piece:2};
 const model=bridgeProject(s);
 assert.equal(model.total,5);assert.equal(model.build(),'long');
 assert.equal(s.piece,0);assert.deepEqual(s.lengths,[3,2]);
 assert.equal(model.pick(9),false);
 model.pick(1);assert.equal(model.build(),'finish');assert.equal(s.bridge,true);
 assert.equal(bridgeProject({bridge:true}).total,6);
});

test('Forest access, reachable landmarks and bridge reward survive a round trip',t=>{
 // Canvas painting is covered by the browser. Exercise real geometry, rules,
 // movement and disposal without underlying graphics devices in Node.
 const draw=new Proxy({createRadialGradient(){return {addColorStop(){}}}},{get:(obj,k)=>obj[k]??(()=>{})});
 const document=globalThis.document;
 globalThis.document={createElement(){const c={getContext:()=>draw};draw.canvas=c;return c}};
 t.after(()=>{if(document)globalThis.document=document;else delete globalThis.document});
 const state={},wins=[],stops=[],games=[];
 const create=()=>wilds({state,quality:'low',win:id=>wins.push(id),travel:id=>stops.push(id),activity:id=>games.push(id)});
 const area=create();
 assert.ok(area.nav.free(0,9));
 assert.equal(actionAlong(area,[1.52,1.63,3.5]),'trail:measure');
 assert.equal(actionAlong(area,[-1.90,2.06,4.18]),'trail:measure');
 assert.equal(actionAlong(area,[-3.65,1.35,5.34]),'trail:plank1');
 assert.equal(actionAlong(area,[6.6,1.35,6.57]),'trail:plank2');
 assert.equal(actionAlong(area,[3.76,1.35,5.16]),'trail:plank3');
 for(let x=-14;x<=14;x+=.04)assert.equal(area.nav.free(x,0),false);
 assert.equal(area.nav.clear(area.spawn,{x:0,z:-5.5}),false);
 area.interact('animal');assert.deepEqual(games,[]);
 for(const id of ['measure','plank3','measure','plank3','measure']){
   const to=area.target(id);assert.ok(area.nav.free(to.x,to.z));
   assert.equal(area.near(to)?.id,id);
   area.interact(id);
 }
 assert.deepEqual(wins,['bridge']);assert.equal(state.bridge,true);
 area.dispose();
 const revisit=create();
 assert.equal(revisit.nav.clear(revisit.spawn,{x:0,z:-5.5}),true);
 assert.equal(actionAlong(revisit,[0,0,.41],[0,3,.41]),null,'deck taps are normal walking input');
 assert.equal(revisit.nav.free(1.9,.35),false);
 revisit.tick(.1,32,revisit.spawn);
 const ids=new Set();
 revisit.root.traverse(o=>{if(o.userData.action?.startsWith('trail:'))ids.add(o.userData.action.slice(6))});
 for(const id of ids){
  const goal=revisit.target(id);
  assert.ok(goal&&revisit.nav.free(goal.x,goal.z),id+' blocked');
  const route=revisit.nav.path(revisit.spawn,goal);
  assert.deepEqual(route.at(-1),goal,id+' unreachable');
  assert.equal(revisit.near(goal)?.id,id);
 }
 revisit.interact('measure');assert.deepEqual(wins,['bridge']);
 revisit.interact('animal');revisit.interact('mountain');
 assert.deepEqual(games,['bridge','animal']);assert.deepEqual(stops,['mountain']);
 revisit.dispose();
});
