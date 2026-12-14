import * as T from 'three';
import {dispose} from './render.js';

export const species=[
 {name:'Goldfish',color:0xff8322,fin:0xffc143,mark:0xffebaa,cm:15,fact:'Gills help fish take oxygen from the water.'},
 {name:'Bluegill',color:0x3ac1ca,fin:0x4861b4,mark:0x204a70,cm:21,fact:'A bluegill guards its nest in shallow water.'},
 {name:'Rainbow trout',color:0x78b699,fin:0xff917b,mark:0xff9cae,cm:32,fact:'Trout thrive in cool water rich in oxygen.'}
];
const V=(...v)=>new T.Vector3(...v),sea=-.69,up=V(0,1,0),tau=Math.PI*2;
const intro='Look for the ripples. Tap the water to cast your line.';
export function fishing({scene,boat,hero,play,say,display,record,reduced,start=0}){
 const root=new T.Group();scene.add(root);
 const origin=boat.position.clone();origin.y=sea;
 const angle=origin.distanceTo(V(6,sea,21))>3?Math.atan2(6-origin.x,21-origin.z):0;
 const forward=V(Math.sin(angle),0,Math.cos(angle)),right=V(forward.z,0,-forward.x);
 const world=(d,x,y)=>origin.clone().addScaledVector(forward,d).addScaledVector(right,x).setY(y);
 const geo=new T.SphereGeometry(1,14,10),ink=0x202441;
 function mesh(group,g,c,x,y,z){
  const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.47}));
  group.add(m);m.position.set(x,y,z);return m;
 }
 function oval(g,c,x,y,z,w,h=w,d=w){
  const m=mesh(g,geo,c,x,y,z);m.scale.set(w,h,d);return m;
 }
 function ripple(p,r,c){
  const m=new T.Mesh(new T.RingGeometry(r-.026,r,40),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.copy(p);root.add(m);return m;
 }
 function fish(i){
  const group=new T.Group(),s=species[i];root.add(group);
  oval(group,s.color,0,0,0,.41,.224,.156);
  oval(group,0xffedc8,.045,-.11,0,.315,.119,.132);
  const tail=new T.Group();group.add(tail);tail.position.x=-.318;
  for(const side of [-1,1]){
   oval(tail,s.fin,-.119,side*.082,0,.15,.071,.036).rotation.z=-side*.62;
   oval(group,0xfffdf7,.225,.065,side*.124,.083,.093,.045);
   oval(group,ink,.246,.065,side*.151,.05,.058,.032);
   oval(group,0xffffff,.261,.089,side*.177,.015);
   oval(group,s.fin,-.04,-.06,side*.153,.134,.052,.034).rotation.z=.4;
   for(let j=0;j<3;j++)oval(group,s.mark,-.23+.095*j,.046,side*(.112+j*.016),.03,i===1?.102:.033,.017);
   if(i===2)oval(group,s.mark,-.01,.01,side*.152,.209,.032,.015);
  }
  oval(group,s.fin,-.08,.197,0,.155,.083,.025).rotation.z=-.14;
  oval(group,0xe65e58,.389,-.035,0,.037,.022,.053);
  group.visible=false;return {group,tail};
 }
 const shoal=species.map((_,i)=>{
  const p=world(3.85+(i===1?.8:0),(1-i)*1.52,sea+.034);
  const body=fish(i),ring=ripple(p,.56,0xfff0a1),wake=ripple(p,.69,0xb7ffff);
  ring.userData.action='pool:'+i;
  return {...body,p,ring,wake};
 });
 const bob=new T.Group();root.add(bob);
 oval(bob,0xff513f,0,.04,0,.122,.16,.122);
 oval(bob,0xfffcd9,0,-.001,0,.129,.054,.129);
 oval(bob,0xffe350,0,.214,0,.044,.106,.044);
 const rod=mesh(root,new T.CylinderGeometry(.012,.035,1,8),0xb76531,0,0,0);
 const grip=oval(root,0xffc854,0,0,0,.09);
 const strand=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({color:0xfffae2}));
 strand.frustumCulled=false;root.add(strand);
 const spray=Array.from({length:14},()=>oval(root,0xbef7fb,0,0,0,.028,.048,.028));
 const hand=V(),tip=V(),aim=V(),burst=V(),dir=V();
 let phase='aim',clock=0,splash=-1,current=start%3,theta=0;
 const controls=()=>{
  const [tip,label]={
   aim:['Choose a ripple or cast straight ahead.','Cast line'],
   cast:['Watch the float…',''],wait:['A fish is swimming closer…',''],
   bite:['A bite! Pull the fish in.','Reel in'],reel:['Here it comes!',''],
   catch:[species[current].name+' · '+species[current].cm+' cm. '+species[current].fact,'Release fish'],
   release:['Back into the water!','']
  }[phase];
  display(tip,label,act);
 };
 function change(next){
  phase=next;clock=0;controls();
  if(next==='wait'||next==='release'){splash=0;burst.copy(aim);play('splash')}
  if(next==='bite'){play('bite');say('A bite! Reel it in!')}
  if(next==='catch'){record(current);play('collect');say('What a beautiful fish! Let’s set it free.')}
 }
 function act(point){
  if(phase==='aim'){
   if(point?.isVector3){
    let best=Infinity;
    shoal.forEach(({p},i)=>{const d=p.distanceTo(point);if(d<best){best=d;current=i}});
   }
   aim.copy(shoal[current].p);play('cast');change('cast');
  }else if(phase==='bite'){play('reel');change('reel')}
  else if(phase==='catch')change('release');
 }
 function tick(dt,time){
  clock+=dt;
  if(phase==='cast'&&clock>.62)change('wait');
  if(phase==='wait'&&clock>1.45)change('bite');
  if(phase==='reel'&&clock>.89)change('catch');
  if(phase==='release'&&clock>.85){current=(current+1)%3;change('aim')}
  const lift=phase==='reel'?clock/.89:phase==='catch'?1:phase==='cast'?1-clock/.62:0;
  theta=angle+(phase==='aim'?0:(1-current)*.29);hero.rotation.y=theta;
  hero.updateMatrixWorld(true);
  hero.userData.hand.getWorldPosition(hand);
  tip.copy(hand).addScaledVector(dir.set(Math.sin(theta),.39+lift*.91,Math.cos(theta)).normalize(),1.79);
  grip.position.copy(hand).lerp(tip,.12);
  rod.position.copy(hand).lerp(tip,.5);rod.scale.y=1.79;rod.quaternion.setFromUnitVectors(up,dir);
  bob.position.copy(tip);bob.position.y-=.55;
  if(phase==='cast'){
   const u=clock/.62;bob.position.lerp(aim,u);bob.position.y+=Math.sin(u*Math.PI)*1.15;
  }else if(phase!=='aim'){
   bob.position.copy(aim);
   bob.position.y+=phase==='bite'?.14*Math.sin(time*12):.027*Math.cos(time*4);
  }
  bob.visible=strand.visible=!['catch','release'].includes(phase);
  const line=strand.geometry.attributes.position;
  const showcase=world(1.86,-.44,1.11);
  for(const [i,{group,tail,p,ring,wake}] of shoal.entries()){
   const active=i===current,ready=phase==='aim';
   group.visible=ready||active;
   ring.visible=wake.visible=ready||active&&['wait','bite'].includes(phase);
   ring.scale.setScalar(active&&phase==='bite'?1+.21*Math.sin(time*10):1);
   wake.scale.setScalar(1+.13*Math.sin(time*3+i));
   group.position.copy(p);group.position.y-=.054;
   group.position.x+=.168*Math.cos(time*1.5+i);
   group.rotation.set(0,-.42+Math.sin(time*.93+i)*.39+angle,0);
   group.scale.setScalar(.76);
   tail.rotation.y=Math.sin(time*8+i)*.54;
   if(active&&['reel','catch','release'].includes(phase)){
    const u=phase==='catch'?1:phase==='reel'?clock/.89:1-clock/.85;
    group.position.copy(aim).lerp(showcase,u);group.position.y+=Math.sin(u*Math.PI)*.97;
    group.scale.setScalar(.84+u*.71);
    group.rotation.set(0,angle+.33+Math.sin(time*2)*.18,.11*Math.sin(time*3));
    bob.position.copy(group.position).y+=.28;
   }
  }
  line.setXYZ(0,tip.x,tip.y,tip.z);line.setXYZ(1,bob.position.x,bob.position.y,bob.position.z);line.needsUpdate=true;
  if(splash>=0)splash+=dt;
  for(const [i,m] of spray.entries()){
    m.visible=!reduced&&splash>0&&splash<.51;
    if(m.visible){
      const u=splash/.51,a=i*tau/spray.length;
      m.position.copy(burst).add(V(u*.56*Math.sin(a),Math.sin(u*Math.PI)*(.24+.15*(i%3)),u*.56*Math.cos(a)));
    }
  }
 }
 function camera(eye,at,aspect){
  const close=phase==='catch'&&!reduced;
  const tall=Math.max(0,.95-aspect);
  // Keep the whole catch in frame on phones, and stay above the pier roof.
  // The long axis of the fish is perpendicular to the sight line.
  if(close){
   at.copy(world(1.86,-.44,1.08));
   eye.copy(world(-1.49,-.77,2.58));
  }else{
   const side=aspect<.9?-.22:-1.77;
   eye.copy(world(-2.51,side,4.32+tall*4.35));
   if(eye.x<0&&eye.z<23.9)eye.y=Math.max(eye.y,6.68);
   at.copy(world(1.94,0,.05));
  }
 }
 controls();say(intro);
 return {tick,camera,act,hint:()=>phase==='aim'?intro:phase==='bite'?'A bite! Reel it in!':'Watch the float and follow the buttons.',get phase(){return phase},dispose:()=>dispose(root)};
}
