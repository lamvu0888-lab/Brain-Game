import test from 'node:test';
import assert from 'node:assert/strict';
import {Box3,Group,Vector3} from 'three';
import {explorer} from '../world/actors.js';
import {companion} from '../world/companions.js';
import {friends,friendModel} from '../world/friends.js';
import {nav,walls} from '../world/nav.mjs';

const ids=['hana','leo','mia','oliver','bella'];
function village(){
 const town=new Group(),lines=[];
 const map=nav([...walls(),{x:0,z:0,w:2.94,d:2.94}]);
 const crew=friends({town,nav:map,chat:(id,line)=>lines.push([id,line])});
 const actors=ids.map(crew.get);
 const ball=town.children[0].children.find(o=>o.userData.action==='friend:leo'&&!o.userData.tick);
 return {crew,actors,ball,lines,map};
}

test('All five playmates have animated expressions and one mesh per moving part',()=>{
 for(const id of ids){
   const actor=friendModel(id),tick=actor.userData.tick;
   const meshes=actor.getObjectsByProperty('isMesh',true);
   assert.ok(meshes.length<=8);
   assert.ok(meshes.reduce((n,m)=>n+m.geometry.index.count/3,0)<9000);
   assert.ok(Math.abs(new Box3().setFromObject(actor,true).min.y)<.001);
   const mouth=actor.getObjectByName('talk');
   assert.equal(mouth.visible,false);
   tick(1,.1,0,'talk');
   assert.equal(mouth.visible,true);
   const old=mouth.scale.y;
   tick(1.1,.1,0,'talk');
   assert.notEqual(mouth.scale.y,old);
   tick(1.2,0,0,'kick',.3);
   assert.ok(actor.getObjectsByProperty('name','leg')[1].rotation.x<-1);
   tick(1.3,0,0,'idle');
   assert.equal(mouth.visible,false);
 }
});

test('Hana and Leo trade passes and speak in sequence, then stop to meet a visitor',()=>{
 const {crew,actors,ball,lines,map}=village();
 const visitor={x:0,z:7.25},hana=actors[0];
 const xs=[];
 for(let i=0;i<85;i++){
   crew.tick(.05,i*.05,visitor);
   assert.ok(ball.visible&&ball.position.y>=.16);
   xs.push(ball.position.x);
 }
 assert.ok(Math.max(...xs)-Math.min(...xs)>1.5);
 assert.deepEqual(lines.map(([id])=>id),['hana','leo']);
 assert.equal(crew.near(visitor),null);
 const goal=crew.approach('hana'),start=hana.position.clone();
 assert.ok(map.clear(hana.position,goal));
 assert.equal(crew.near(goal),'hana');
 for(let i=0;i<44;i++)crew.tick(.05,4.25+.05*i,goal);
 assert.ok(hana.position.equals(start));
 assert.equal(hana.userData.pose,'wave');
 assert.ok(ball.position.y<.18);
 const saved=actors.map(actor=>actor.position.clone());
 crew.pause(true);
 crew.tick(.5,8,goal);
 assert.ok(actors.every((actor,i)=>actor.position.equals(saved[i])));
 assert.equal(crew.near(goal),null);
 crew.pause(false);
 assert.equal(crew.near(goal),'hana');
});

test('Friends tour on foot, keep clear of the fountain and walk around a stationary visitor',()=>{
 const {crew,actors,map}=village(),visitor={x:0,z:-6};
 const previous=actors.map(a=>a.position.clone()),walked=actors.map(()=>0);
 for(let i=0;i<1500;i++){
   crew.tick(.05,i*.05,visitor);
   for(const [j,actor] of actors.entries()){
     const p=actor.position,step=p.distanceTo(previous[j]);
     assert.ok(map.free(p.x,p.z));
     assert.ok(Math.hypot(p.x-visitor.x,p.z-visitor.z)>.71);
     for(let k=0;k<j;k++)assert.ok(p.distanceTo(actors[k].position)>.63);
     assert.ok(step<.08);
     previous[j].copy(p);
     walked[j]+=step;
   }
 }
 assert.ok(walked.every(d=>d>18));
});

test('The cyclist follows the crank, reaches the bars and releases them for piano keys',()=>{
 const hero=explorer(),boots=hero.getObjectsByProperty('name','boot');
 const hand=()=>hero.userData.hand.getWorldPosition(new Vector3());
 const keyHeights=[];
 for(let i=0;i<16;i++){
   const a=i*Math.PI/8;
   hero.userData.tick(i,.1,2.8,'cycle',a);
   assert.ok(hand().distanceTo(new Vector3(.198,.476,.296))<.01);
   for(const [j,boot] of boots.entries()){
     const side=j===0?-1:1;
     const pedal=new Vector3(side*.103,-.185+side*.116*Math.cos(a),.08+side*.116*Math.sin(a));
     assert.ok(boot.localToWorld(new Vector3(0,-.124,.041)).distanceTo(pedal)<.002);
   }
   hero.userData.tick(i*.12,.1,0,'piano');
   keyHeights.push(hand().y);
   assert.ok(hand().z>.26&&hand().z<.30);
 }
 assert.ok(Math.max(...keyHeights)-Math.min(...keyHeights)>.03);
});

test('Classic companions support seated rides, grooming, fetch and food at ground level',()=>{
 assert.equal(companion().name,'puppy');
 assert.equal(companion('unknown').name,'puppy');
 for(const id of ['panda','fox','kitten']){
   const pet=companion(id),tick=pet.userData.tick;
   const grip=()=>pet.userData.mouth.getWorldPosition(new Vector3());
   assert.equal(pet.name,id);
   assert.equal(pet.getObjectsByProperty('name','pup paw').length,4);
   for(let i=0;i<8;i++){
     const t=i*.31;
     tick(t,0,0,'sit');
     assert.ok(Math.abs(new Box3().setFromObject(pet,true).min.y)<.01);
     tick(t,0,0,'eat');
     assert.ok(grip().y>=0&&grip().y<.16);
     tick(t,0,0,'brush');
     assert.ok(pet.getObjectByName('tongue').visible);
     tick(t,.06,2,'carry');
     assert.ok(!pet.getObjectByName('tongue').visible);
     assert.ok(grip().y>.34);
   }
 }
});
