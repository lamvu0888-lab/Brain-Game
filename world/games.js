// Sunbeam Meadow. Load one field and only the actors needed by this game.
// Distances use metres. Input is a world-space point or a camera-relative stick.
import * as T from 'three';
import {friendModel} from './friends.js';
import {dispose,spot} from './render.js';
import {nav} from './nav.mjs';

const {sin,cos,min,max,hypot,PI,abs}=Math,clamp=T.MathUtils.clamp;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const cream=0xfff3d5,red=0xe04f4b,gold=0xffbc32,teal=0x24b5b1,
 blue=0x388ada,ink=0x233957,wood=0x904a2f,oak=0xde9652,leaf=0x599b39;
const hints={
 soccer:'Pass to your teammate or tap the goal to shoot!',
 tag:'Tag the friend with the golden star, then run away!',
 seek:'Find three friends. Tap a hiding spot or ask your pet for a clue.',
 bounce:'Bounce through the hoops. Tap a trampoline or follow the stars!'
};
const palette=[red,gold,teal,blue,0xea71a8];
const shapes={
 box:new T.BoxGeometry(),beam:new T.CylinderGeometry(1,1,1,8),
 tent:new T.CylinderGeometry(.001,1,1,12),round:new T.SphereGeometry(1,9,6),
 bloom:new T.IcosahedronGeometry(1,0)
};
const up=V(0,1,0);
// Merge each interactive target into a single pickable, shaded mesh. The
// background, including all of the flowers and trees, uses one draw call.
class Art{
 p=[];n=[];c=[];i=[];
 add(g,color,x,y,z,w,h,d,rot){
  const {position,normal}=g.attributes,start=this.p.length/3,p=V(),n=V(),col=new T.Color(color);
  for(let i=0;i<position.count;i++){
   p.fromBufferAttribute(position,i);n.fromBufferAttribute(normal,i);
   const light=.9+.16*n.y+.1*p.y;
   p.set(p.x*w,p.y*h,p.z*d);n.set(n.x/w,n.y/h,n.z/d).normalize();
   if(rot){p.applyQuaternion(rot);n.applyQuaternion(rot)}
   this.p.push(x+p.x,y+p.y,z+p.z);this.n.push(n.x,n.y,n.z);
   this.c.push(col.r*light,col.g*light,col.b*(light+.03));
   if(!g.index)this.i.push(start+i);
  }
  if(g.index)for(const i of g.index.array)this.i.push(start+i);
 }
 box(c,x,y,z,w,h,d,a=0){this.add(shapes.box,c,x,y,z,w,h,d,a&&new T.Quaternion().setFromAxisAngle(V(0,0,1),a))}
 ball(c,x,y,z,r,h=r,d=r){this.add(shapes.round,c,x,y,z,r,h,d)}
 bud(c,x,y,z,r,h=r,d=r){this.add(shapes.bloom,c,x,y,z,r,h,d)}
 beam(c,a,b,r){
  const n=b.clone().sub(a),len=n.length();
  this.add(shapes.beam,c,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,r,len,r,new T.Quaternion().setFromUnitVectors(up,n.normalize()));
 }
 mesh(parent,action=''){
  const g=new T.BufferGeometry();
  for(const [name,values] of [['position',this.p],['normal',this.n],['color',this.c]])g.setAttribute(name,new T.Float32BufferAttribute(values,3));
  g.setIndex(this.i);
  const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.79}));
  m.castShadow=m.receiveShadow=true;
  if(action)m.userData.action='playfield:'+action;
  parent.add(m);return m;
 }
}
function turf(root,id,random){
 const size=26;
 let map=null;
 if(typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=c.height=1024;
  const g=c.getContext('2d');g.scale(1024/size,1024/size);g.translate(size/2,size/2);
  g.fillStyle='#75aa47';g.fillRect(-13,-13,26,26);
  for(let i=-5;i<=4;i++){
   g.fillStyle=i%2?'#80b756':'#79af50';g.fillRect(-5.6,i*1.18,11.2,1.18);
  }
  g.strokeStyle='#e1b171';g.lineWidth=1.94;g.beginPath();g.roundRect(-7.1,-7.4,14.2,14.8,2.35);g.stroke();
  if(id==='soccer'){
   g.strokeStyle='#fefdd6';g.lineWidth=.083;g.strokeRect(-4.6,-4.5,9.2,9);
   g.strokeRect(-2.82,-4.5,5.64,1.92);g.beginPath();g.moveTo(-4.6,.54);g.lineTo(4.6,.54);g.stroke();
   g.beginPath();g.arc(0,.54,1.37,0,2*PI);g.stroke();
   g.fillStyle=g.strokeStyle;g.beginPath();g.arc(0,.54,.11,0,2*PI);g.fill();
  }
  g.globalAlpha=.15;
  for(let i=0;i<32000;i++){
   g.fillStyle=i%2?'#e7f495':'#164431';
   g.fillRect(random()*26-13,random()*26-13,.019+random()*.036,.02+random()*.082);
  }
  g.globalAlpha=1;
  for(const side of [-1,1]){
   for(const z of [-7,7]){
    const grad=g.createRadialGradient(7*side,z,0,7*side,z,5.7);
    grad.addColorStop(0,'#22341480');grad.addColorStop(1,'#31563300');
    g.fillStyle=grad;g.fillRect(7*side-6,z-6,12,12);
   }
  }
  map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 }
 const floor=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshStandardMaterial({color:map?0xffffff:0x81b551,map,roughness:1}));
 floor.rotation.x=-PI/2;floor.receiveShadow=true;root.add(floor);
}
function meadow(root,id){
 let seed=1097;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
 turf(root,id,random);
 const a=new Art();
 a.box(0x76a449,0,-.26,0,105,.38,105);
 for(let i=0;i<24;i++){
  const angle=i*PI/12;
  a.ball(i%2?0x648990:0x619694,34*sin(angle),-2,34*cos(angle),9,8+random()*9,9);
  a.ball(0x6eaf65,24*sin(angle),-2,24*cos(angle),8,4+random()*5,7);
 }
 // Painted gables and bakery-striped awnings beyond the rear fence.
 for(let i=-2;i<=2;i++){
  const x=i*7,z=-14-random()*3,h=3.1+random()*2.1,c=palette[i+2];
  a.box(cream,x,h*.5,z,5,h,4.8);
  a.box(wood,x,h-.14,z+2.46,5.12,.18,.24);
  a.box(oak,x+1.59,h+1.3,z,.54,2.7,.53);
  for(const s of [-1,1]){
   a.box(wood,x+s*2.37,h*.5,z+2.45,.2,h,.17);
   a.box(c,x+s*1.36,h+.93,z,3.65,.25,5.54,-s*.62);
   a.box(wood,x+s*1.36,h+.83,z+2.81,3.72,.27,.15,-s*.62);
   for(let j=0;j<6;j++)a.box(0xffe4ae,x+s*(.23+j*.41),h+(.5-j*.043)*1.71,z+2.4,.48,(1-j/5.52)*1.81,.15);
   a.box(blue,x+s*1.37,h-.97,z+2.44,.89,1.02,.17);
   for(const side of [-1,1])a.box(c,x+s*1.37+side*.63,h-.97,z+2.49,.28,1.16,.19);
   a.box(cream,x+s*1.37,h-.97,z+2.58,.07,1.06,.08);
   a.box(cream,x+s*1.37,h-.97,z+2.58,.91,.065,.07);
  }
  for(let j=-4;j<=4;j++)a.beam(j%2?cream:c,V(x+j*.28,1.97,z+2.44),V(x+j*.28,1.55,z+3.31),.17);
 }
 for(let i=0;i<34;i++){
  const x=i<12?(i-5.5)*2.6:(i%2?1:-1)*(8+random()*4),z=i<12?-10-random()*2:(i-12)-11;
  const h=3.4+random()*3.1,blossom=i%5===1;
  a.beam(wood,V(x,0,z),V(x-.24,h*.79,z),.19);
  for(let k=0;k<6;k++){
   const p=V(x+cos(k*2.47),h-.28*k,z+sin(k*2.47));
   a.beam(wood,V(x-.13,h*.36,z),p,.078);
   a.ball((blossom?[0xf4a6b5,0xf87994,0xe96584]:[0x87b932,0x5a9c38,0x39753e])[k%3],p.x,p.y,p.z,1.4,1.23,1.36);
   for(let l=0;l<3;l++)a.bud(blossom?0xffb7c0:0xa0c951,p.x+random()*2-1,p.y+.37,p.z+.86,.49);
  }
 }
 // Bleachers, boundary fence, wildflowers and pennants.
 for(let i=-13;i<=13;i++){
  const v=i*.56;
  for(const s of [-1,1]){
   a.box(0xd8945a,7.82*s,.43,v,.20,.87,.19);
   if(i%4===0)a.ball(gold,7.82*s,.91,v,.109);
  }
  a.box(oak,v,.44,-8.2,.22,.89,.19);
  for(let j=0;j<3;j++){
   const x=j===0?v:j===1?-7.26:7.26,z=j===0?-7.71:v;
   a.bud(i%2?leaf:0x417c3a,x,.28,z,.55,.46+random()*.38,.53);
   for(let k=0;k<4;k++){
    const u=x+(random()-.5)*.95,w=z+(random()-.5)*.95;
    a.bud([gold,cream,red,0xff80b4][k],.97*u,.34+random()*.29,.96*w,.084);
   }
  }
 }
 for(const h of [.34,.67]){
  for(const s of [-1,1])a.box(0xeab77d,7.83*s,h,0,.095,.12,15);
  a.box(0xeab77d,0,h,-8.23,15.6,.13,.08);
 }
 for(const s of [-1,1]){
  const x=s*6.27;
  for(let i=0;i<3;i++){
   a.box(oak,x+i*s*.26,.24+i*.22,-.84,.29,.13,3.6);
   for(const z of [-2.24,.56])a.box(wood,x+i*s*.26,.11+i*.11,z,.16,.26+i*.22,.16);
  }
  // Frame the long view on phones with a garden gate and cottage flowers.
  for(let j=0;j<10;j++){
   const u=s*(1.86+j*.56),z=8.68+.16*sin(j);
   a.box(oak,u,.47,z,.14,.94,.14);
   a.bud(j%2?leaf:0x4b8335,u,.26,z+.28,.65,.52+.22*sin(j),.57);
   for(let k=0;k<3;k++){
    const x=u+.21*(k-1),y=.64+random()*.42,w=z+random()*.37;
    a.beam(leaf,V(x,.18,w),V(x,y,w),.022);
    a.bud([cream,0xf36e89,gold][k],x,y,w,.13);
   }
  }
  for(const h of [.32,.67])a.box(0xeab77d,4.52*s,h,8.67,5.36,.13,.11);
  a.beam(wood,V(s*1.64,0,8.64),V(s*1.64,1.34,8.64),.12);
  a.ball(gold,s*1.64,1.44,8.64,.16);
  for(const z of [-4.85,4.85]){
   a.beam(cream,V(x*.80,0,z),V(x*.80,1.34,z),.036);
   a.ball(gold,x*.80,1.39,z,.073);
   a.box(s<0?teal:red,x*.80+.24*s,1.17,z,.48,.31,.06);
  }
 }
 for(const x of [-6.56,0,6.56]){
  a.beam(oak,V(x,0,-7.21),V(x,3.74,-7.21),.076);
  a.ball(gold,x,3.8,-7.21,.135);
  if(x===0)continue;
  let last=V(x,3.63,-7.21);
  for(let j=1;j<=14;j++){
   const t=j/14,p=V(x*(1-t),3.63-.75*sin(t*PI),-7.21);
   a.beam(ink,last,p,.016);
   a.add(shapes.tent,palette[j%5],p.x,p.y-.24,p.z,.21,.46,.07,new T.Quaternion(1,0,0,0));last=p;
  }
 }
 a.mesh(root);
}

function marker(parent){
 const s=new T.Shape();
 for(let i=0;i<10;i++){
  const a=PI/2+i*PI/5,r=i%2?.142:.291;
  if(!i)s.moveTo(0,r);else s.lineTo(cos(a)*r,sin(a)*r);
 }
 s.closePath();
 const star=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.065,bevelSize:.024,bevelThickness:.028,bevelSegments:2}),new T.MeshStandardMaterial({color:gold,emissive:0x9c4900}));
 star.rotation.x=-.44;parent.add(star);return star;
}
function conceal(root,x,z,i){
 const a=new Art();
 if(i===0){ // flower cart
  a.box(wood,0,.64,0,1.84,.54,.93);
  for(let j=0;j<8;j++)a.box(oak,(j-3.5)*.234,.68,.48,.211,.62,.08);
  for(const s of [-1,1]){
   a.ball(ink,.66*s,.29,.38,.3,.3,.16);
   a.ball(gold,.66*s,.29,.518,.12,.12,.073);
  }
  for(let k=0;k<12;k++){
   const v=k*.136-.75,h=1+.24*abs(sin(k));
   a.ball(leaf,v,h-.12,0,.25,.35,.32);
   a.ball(palette[k%5],v,h+.07,.28,.129);
  }
 }else if(i===1){ // teepee
  a.add(shapes.tent,0xffa43c,0,.91,0,1.07,1.82,.79);
  a.add(shapes.tent,cream,0,1.16,0,.747,1.37,.554);
  a.add(shapes.tent,teal,0,1.46,0,.433,.86,.355);
  for(const s of [-1,1])a.beam(wood,V(.65*s,.04,.62),V(-.21*s,2,.04),.05);
 }else if(i===2){ // reading nook
  for(let j=0;j<3;j++){
   const u=j*.45+.25;
   a.box(palette[j],0,u,0,1.72,.44,1);
   a.box(cream,0,u,.055,1.56,.29,.95);
   a.box(0xd5334a,.32,u,.55,.185,.39,.02);
  }
 }else if(i===3){ // mushroom cluster
  for(const [u,h] of [[-.5,.82],[.42,.67],[0,1.15]]){
   a.ball(cream,u,h*.51,0,.28,h*.51,.3);a.ball(red,u,h,0,.57,.39,.54);
   for(const s of [-1,1])a.ball(cream,u+.23*s,h+.16,.418,.108,.102,.068);
  }
 }else{ // hedge
  for(let j=0;j<6;j++){
   const x=(j-2.5)*.26;
   a.ball(j%2?leaf:0x87bf59,x,.65,0,.44,.64+.24*sin(j),.51);
   for(let k=0;k<4;k++)a.ball(k%2?cream:gold,x+.12*cos(k*3),.57+.16*k,.456,.071);
  }
 }
 const prop=a.mesh(root,'cover:'+i);prop.position.set(x,0,z);
 return {prop,x,z};
}

function soccerProps(root){
 const bars=new Art();
 for(const s of [-1,1]){
  bars.beam(cream,V(s*2.14,0,0),V(s*2.14,2,0),.074);
  for(let j=0;j<3;j++)bars.beam(red,V(s*2.14,.11+j*.63,0),V(s*2.14,.42+j*.63,0),.076);
  bars.beam(blue,V(s*2.14,0,-1.06),V(s*2.14,2,0),.067);
 }
 bars.beam(cream,V(-2.14,2,0),V(2.14,2,0),.078);
 for(let j=0;j<=18;j++){
  const x=(j/9-1)*2.14;
  bars.beam(cream,V(x,0,-1.06),V(x,2,-.015),.012);
 }
 for(let j=1;j<9;j++)bars.beam(cream,V(-2.16,.22*j,-1.06+.115*j),V(2.16,.22*j,-1.06+.115*j),.012);
 const net=bars.mesh(root,'goal');net.position.z=-4.5;
 const hit=new T.Mesh(new T.BoxGeometry(4.34,2,.14),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));
 hit.userData.action='playfield:goal';hit.position.set(0,1,-4.5);root.add(hit);
 const leather=new Art();
 leather.add(new T.SphereGeometry(1,24,14),cream,0,0,0,.25,.25,.25);
 const corners=new T.IcosahedronGeometry(1).attributes.position,seen=new Set();
 for(let i=0;i<corners.count;i++){
  const p=V().fromBufferAttribute(corners,i);
  const key=p.toArray().join();
  if(seen.has(key))continue;seen.add(key);
  const n=p.clone().normalize(),q=new T.Quaternion().setFromUnitVectors(up,n);
  leather.add(new T.CylinderGeometry(1,1,1,5),ink,p.x*.243,p.y*.243,p.z*.243,.093,.016,.093,q);
 }
 const ball=leather.mesh(root,'ball');ball.castShadow=false;
 const shadow=spot(.4,0x172a38,.59);root.add(shadow);
 return {ball,shadow,net};
}
function trampoline(root,x,z,index){
 const a=new Art(),c=palette[index];
 for(let i=0;i<8;i++){
  const u=.77*cos(i*PI*.25),v=.77*sin(i*PI*.25);
  a.beam(ink,V(u,0,v),V(u,.32,v),.05);
 }
 a.add(shapes.beam,ink,0,.255,0,.92,.093,.92);
 for(let i=0;i<24;i++){
  const t=i*PI/12;
  a.beam(i%4?c:cream,V(cos(t),.332,sin(t)),V(cos(t+.262),.332,sin(t+.262)),.117);
 }
 const m=a.mesh(root,'pad:'+index);m.position.set(x,0,z);
 const hoop=new T.Mesh(new T.TorusGeometry(.83,.064,8,32),new T.MeshStandardMaterial({color:gold,emissive:0xae4900}));
 hoop.position.set(x,1.55,z);hoop.rotation.x=PI/2;hoop.userData.action=m.userData.action;
 root.add(hoop);
 return {m,x,z,hoop};
}

export function playGame({id,hero,pup,species='puppy',friend,display,play,say,win,reduced}){
 const root=new T.Group();
 meadow(root,id);
 const ids=['leo','hana','mia','oliver','bella'];
 const cast=ids.includes(friend)?[friend,...ids.filter(v=>v!==friend)]:ids;
 const people=cast.slice(0,{tag:1,bounce:1,soccer:2,seek:3}[id]).map((name,i)=>{
  const p=friendModel(name);
  p.userData.action='playfield:kid:'+i;
  p.add(spot(.69,0x243539,.51));root.add(p);return p;
 });
 const [buddy,keeper]=people;
 const player=hero.position,puppy=pup.position;
 const heroSpot=hero.children.find(o=>o.isMesh&&o.material.transparent&&o.geometry.type==='PlaneGeometry');
 const oldY=heroSpot?.position.y;
 hero.visible=pup.visible=true;
 hero.rotation.set(0,PI,0);pup.rotation.set(0,PI,0);
 const mark=marker(root),celebration=[];
 for(let i=0;i<13;i++){
  const piece=new T.Mesh(mark.geometry,mark.material);piece.visible=false;
  root.add(piece);celebration.push(piece);
 }
 const energy=V(),direction=V();
 let phase='',score=0,clock=0,elapsed=0,flash=2,toast='',moving=false;
 let route=[],speed=0,pose='',kickTime=-1;
 let stage,touch,reset;
 const obstacles=[],ground=nav(obstacles,[-4.44,4.44,-4.22,4.22],.295);
 let puppyGoal=null,puppyRoute=[],puppyTimer=0;
 function title(msg,buttons){toast=msg;display(msg,buttons)}
 function change(next){phase=next;elapsed=0}
 function burst(p){
  energy.copy(p);flash=0;play('collect');
 }
 function finish(){
  change('complete');route=[];mark.visible=false;
  win(id);play('success');say('You did it! Let’s play again!');
  title({soccer:'Hat trick! Three goals!',tag:'Three tags! Great running!',seek:'You found all three friends!',bounce:'Five hoops! Fantastic!'}[id],[['Again',start,true]]);
 }
 const angle=(o,goal)=>Math.atan2(goal.x-o.position.x,goal.z-o.position.z);
 function look(o,goal,dt){
  const d=angle(o,goal)-o.rotation.y;
  o.rotation.y+=Math.atan2(sin(d),cos(d))*min(1,18*dt);
 }
 function go(o,goal,step){
  const p=o.position,d=dist(p,goal);
  if(d<.001)return 0;
  o.rotation.y=angle(o,goal);
  const k=min(1,step/d);
  p.x+=(goal.x-p.x)*k;p.z+=(goal.z-p.z)*k;
  return d*k;
 }
 function walk(point){
  if(!point)return;
  route=ground.path(player,{x:clamp(point.x,-4.25,4.25),z:clamp(point.z,id==='soccer'?-2.94:-4,3.96)});
 }
 function follow(dt,t){
  const walking=speed>.1;
  if(id==='soccer'){
   puppyGoal={x:4.98,z:1.65};
   if(dist(puppy,puppyGoal)<.13){
    look(pup,player,dt);pup.userData.tick(t,dt,0,flash<1?'happy':'sit');return;
   }
  }
  puppyTimer-=dt;
  if(puppyTimer<=0){
   puppyTimer=.3;
   const goal=puppyGoal||{x:player.x+.91,z:player.z+.52};
   puppyRoute=ground.path(puppy,ground.free(goal.x,goal.z)?goal:player);
  }
  let s=0;
  if(puppyRoute.length&&(dist(puppy,player)>.56||puppyGoal||walking)){
   s=go(pup,puppyRoute[0],dt*4.78)/dt;
   if(dist(puppy,puppyRoute[0])<.031)puppyRoute.shift();
  }
  pup.userData.tick(t,dt,s,flash<1?'happy':s>0?'run':'idle');
 }
 function controls(dt,x,z,run){
  speed=0;
  if(x||z){
   route=[];
   const d=max(1,hypot(x,z));
   direction.set(x/d,0,-z/d);
   const step=(run?5.85:4.48)*dt,count=Math.ceil(step/.1);
   for(let i=0;i<count;i++){
    const nx=player.x+direction.x*step/count,nz=player.z+direction.z*step/count;
    if(ground.free(nx,player.z))player.x=nx;
    if(ground.free(player.x,nz))player.z=nz;
   }
   hero.rotation.y=Math.atan2(x,-z);speed=step/dt;
  }else if(route.length){
   speed=go(hero,route[0],4.75*dt)/dt;
   if(dist(player,route[0])<.04)route.shift();
  }
  moving=speed>0;
 }
 function start(){
  score=0;clock=0;flash=2;kickTime=-1;route=[];puppyRoute=[];puppyTimer=0;puppyGoal=null;
  player.set(0,0,3.06);hero.rotation.set(0,PI,0);
  puppy.set(id==='soccer'?4.98:.93,0,id==='soccer'?1.65:3.56);
  mark.visible=true;
  reset();say(hints[id]);
 }
 function pointStar(p,h=2.05){
  mark.position.set(p.x,h+.079*sin(clock*3.5),p.z);
  mark.rotation.y=.39*sin(clock*2.1);
 }

 if(id==='soccer'){
  const {ball,net,shadow}=soccerProps(root);
  const from=V(),to=V(),lastBall=V();
  const glove=keeper.position;
  let pending=null,owner=hero,launch=0,flight=1,assist=false,passTime=-10,goalTime=-10;
  const ready=()=>{
   title(score+' / 3 goals · Tap the net or pass!',[['Kick',()=>kick('shot'),true],['Pass',()=>kick('pass')]]);
  };
  function foot(o,out){
   // Keep the ball in view beside the outside foot, even when facing the net.
   const a=o.rotation.y,side=o===hero?-.61:.61;
   out.set(clamp(o.position.x+side+.16*sin(a),-4.35,4.35),.257,o.position.z+.31*cos(a));
  }
  const carry=()=>foot(owner,ball.position);
  function kickoff(){
   change('carry');owner=hero;assist=false;pending=null;
   player.set(-.85,0,2.98);hero.rotation.set(0,PI,0);
   buddy.position.set(2.34,0,.84);buddy.rotation.y=-1.12;
   glove.set(0,0,-3.69);keeper.rotation.y=0;
   carry();ready();
  }
  reset=()=>{passTime=goalTime=-10;kickoff()};
  function kick(kind,x){
   if(!['carry','assist'].includes(phase))return;
   if(kind==='pass'&&owner===buddy)kind='return';
   if(kind==='shot'){
    const corner=glove.x>0?-1.64:1.64;
    to.set(clamp(x??corner,-1.79,1.79),.64,-4.7);
   }else foot(kind==='pass'?buddy:hero,to);
   route=[];
   pending=kind;
   if(owner===hero)kickTime=clock;else passTime=clock;
   owner.rotation.y=angle(owner,to);carry();from.copy(ball.position);
   launch=clock+.25;flight=clamp(dist(from,to)/8.1,.34,1.1);
   change('windup');
  }
  touch=(p,key)=>{
   if(key==='kid:0')kick('pass');
   else if(key==='goal'||key==='kid:1'||key==='ball'||p&&p.z< -4&&abs(p.x)<2.4)kick('shot',key==='ball'?undefined:p?.x);
   else walk(p);
  };
  stage=(dt,t)=>{
   const old=glove.x;
   const shot=phase==='flight'&&pending==='shot';
   const x=shot?clamp(to.x*(assist?-.45:.67),-1.26,1.26):sin(clock*1.32)*1.15;
   if(phase!=='complete')glove.x+=clamp(x-glove.x,-dt*1.45,dt*1.45);
   const time=(clock-launch)/flight;
   glove.y=shot&&time>.56&&time<1?.28*sin((time-.56)/.44*PI):0;
   keeper.userData.tick(t,dt,abs(old-glove.x)/dt,glove.y?'jump':'idle');
   let pace=0;
   if(phase==='carry'){
    if(player.z< -2.94)player.z=-2.94;
    const target={x:player.x>.45?-2.8:2.8,z:clamp(player.z-1.34,-2.32,1.47)};
    if(dist(buddy.position,target)>.11)pace=go(buddy,target,dt*2.62)/dt;
    else look(buddy,player,dt);
    if(!moving)look(hero,glove,dt);
    carry();
   }else if(phase==='assist'){
    // Keep the teammate in possession while the child chooses. The Kick
    // and Pass buttons must stay actionable even after a long pause.
    carry();
   }else if(phase==='windup'){
    carry();
    if(clock>=launch){play('fetch');change('flight')}
   }else if(phase==='flight'){
    const u=clamp(time,0,1);
    if(pending==='return')foot(hero,to);
    ball.position.lerpVectors(from,to,u);
    ball.position.y+=4*u*(1-u)*(pending==='shot'?.72:.42);
    if(shot&&ball.position.z<-3.36&&abs(ball.position.x-glove.x)<.73&&!assist){
     // A saved shot ricochets back to the explorer. Passing opens a clear shot.
     play('tap');pending='return';from.copy(ball.position);launch=clock;flight=.71;
     title('Great save! Try a pass.',[]);
    }else if(u>=1){
     if(pending==='shot'){
      score++;change('goal');goalTime=clock;
      burst(ball.position);say('Goal! What a team!');
      title('Goal! · '+score+' / 3',[]);
     }else if(pending==='pass'){
      owner=buddy;assist=true;change('assist');play('tap');
      buddy.rotation.y=angle(buddy,glove);
      title('Teamwork! Shoot or pass back.',[['Kick',()=>kick('shot'),true],['Pass',()=>kick('return')]]);
     }else{
      owner=hero;change('carry');play('tap');ready();
     }
    }
   }else if(phase==='goal'){
    ball.position.y=max(.25,.64-3.8*elapsed**2);
    hero.rotation.y=buddy.rotation.y=0;
    if(elapsed>1.62){if(score===3)finish();else kickoff()}
   }
   ball.rotation.x+=(ball.position.z-lastBall.z)*4;
   ball.rotation.z-=(ball.position.x-lastBall.x)*4;
   lastBall.copy(ball.position);
   shadow.position.set(ball.position.x,.015,ball.position.z);
   shadow.scale.setScalar(1+.13*ball.position.y);
   net.scale.z=1+.12*max(0,1-(clock-goalTime)*2)*sin((clock-goalTime)*13);
   const cue=clock-passTime;
   const happy=phase==='goal'||phase==='complete';
   buddy.userData.tick(t,dt,pace,happy?'happy':cue<.56?'kick':'idle',cue);
   if(clock-kickTime<.56)pose='kick';
   if(happy)pose='happy';
   pointStar({x:0,z:-4.49},2.52);
  };
 }else if(id==='tag'){
  let chase=false,away=0,startedRunning=false;
  const path=[[-3,-2.66],[2.66,-2.66],[3.28,1.85],[-2.52,2.3],[-3.52,.14],[.6,-1.9],[3.2,.3]];
  function hunt(){
   change('chase');chase=false;
   title(score+' / 3 tags · Catch the star!',[['Chase',()=>{chase=true;route=[]},true]]);
  }
  reset=()=>{away=0;buddy.position.set(-2.8,0,-.92);hunt()};
  touch=(p,key)=>{
   if(phase==='chase'&&(key==='kid:0'||p&&dist(p,buddy.position)<.93)){chase=true;route=[]}
   else{chase=false;walk(p)}
  };
  stage=(dt,t,x,z)=>{
   const p=buddy.position;
   let pace=0;
   if(phase==='chase'){
    const [u,v]=path[away],goal={x:u,z:v};
    pace=go(buddy,goal,dt*2.13)/dt;
    if(dist(p,goal)<.16)away=(away+1)%path.length;
    if(x||z)chase=false;
    if(chase)speed=go(hero,p,dt*4.72)/dt;
    if(dist(player,p)<.82){
     score++;burst(p);route=[];chase=false;
     if(score===3)finish();
     else{
      startedRunning=false;change('run');say('Tag! Your turn to run!');
      title(score+' / 3 tags · Tap Dash or move to run!',[['Dash',()=>{
       walk({x:p.x<0?3.83:-3.83,z:p.z<0?3.45:-3.45});
      },true]]);
     }
    }
   }else if(phase==='run'){
    if(!startedRunning){startedRunning=moving;elapsed=0}
    if(elapsed<1.25)look(buddy,player,dt);
    else{
     pace=go(buddy,player,dt*min(5.4,2.57+elapsed*.27))/dt;
     if(dist(player,p)<.83){
      play('tap');change('swap');title('Your turn to chase!',[]);
      away=path.findIndex(([x,z])=>hypot(x-player.x,z-player.z)>4.4);
      if(away<0)away=0;
     }
    }
   }else if(phase==='swap'){
    const [x,z]=path[away];pace=go(buddy,{x,z},dt*3.23)/dt;
    if(elapsed>.79)hunt();
   }
   pointStar(phase==='run'?player:p);
   buddy.userData.tick(t,dt,pace,phase==='complete'?'happy':phase==='run'&&elapsed<1?'wave':pace?'run':'idle');
  };
 }else if(id==='seek'){
  const covers=[[-3.37,-2.65],[0,-2.96],[3.34,-2.64],[-2.43,1.36],[2.45,1.31]].map(([x,z],i)=>conceal(root,x,z,i));
  for(const p of covers)obstacles.push({x:p.x,z:p.z,w:1.8,d:1.09});
  let wanted=null,clue=null,empty=null;
  function sniff(){
   clue=covers.find(v=>v.child&&!v.found);
   if(!clue)return;
   play(species==='puppy'?'bark':'pet-'+species);puppyTimer=0;
   puppyGoal={x:clue.x+.52,z:clue.z+1.12};mark.visible=true;
  }
  function peek(v){
   if(!v||v.found)return;
   wanted=v;empty=null;
   walk({x:v.x,z:v.z+1.05});
  }
  function show(){
   title(score+' / 3 · '+(empty?'Try another hiding spot.':'Tap a hiding spot!'),[[species==='puppy'?'Puppy clue':'Pet clue',sniff,true]]);
  }
  reset=()=>{
   change('seek');mark.visible=false;wanted=clue=empty=null;
   const order=[...people,null,null];
   for(let i=order.length-1;i;i--){
    const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];
   }
   covers.forEach((v,i)=>{
    v.child=order[i];v.found=false;v.tried=false;
    if(v.child){
     v.child.visible=false;
     v.child.position.set(v.x,0,v.z-.61);
    }
   });
   show();
  };
  touch=(p,key)=>{
   const item=key?.startsWith('cover:')?covers[Number(key.slice(6))]:p&&covers.find(v=>dist(v,p)<1.16);
   if(item)peek(item);else{wanted=null;walk(p)}
  };
  stage=(dt,t,x,z)=>{
   if(x||z)wanted=null;
   if(clue)pointStar(clue,2.19);
   for(const v of covers){
    const child=v.child;
    if(v.found){
     const pace=go(child,v.side,dt*2.76)/dt;
     if(!pace)look(child,player,dt);
     child.userData.tick(t,dt,pace,pace?'walk':phase==='complete'?'happy':'wave');
     continue;
    }
    if(!v.tried&&phase!=='complete'&&dist(player,v)<1.49&&(!wanted||wanted===v)){
     v.tried=true;wanted=null;
     if(!child){empty=v;play('tap');show();continue}
     child.visible=true;
     v.found=true;empty=null;
     // The friend steps out at the edge of the hideaway and waves.
     const side=v.x>0?-1:1;
     v.side={x:v.x+1.26*side,z:v.z+.36};
     child.position.set(v.side.x,0,v.z-.4);
     score++;burst(child.position);play('success');
     if(v===clue){puppyGoal=clue=null;mark.visible=false}
     if(score===3)finish();
     else{show();say('You found me!')}
    }
   }
  };
 }else{
  const pads=[[-2.35,1.79],[-3.1,-1.48],[0,-3.04],[3.06,-1.44],[2.25,1.86]].map(([x,z],i)=>trampoline(root,x,z,i));
  let jumping=null,queued=null,cleared=false;
  function show(){
   title(score+' / 5 · Bounce through the gold hoop!',[['Next hoop',()=>approach(pads[score]),true]]);
  }
  function approach(pad){
   if(!pad)return;
   if(phase==='air'){queued=pad;return}
   walk(pad);
  }
  reset=()=>{
   change('bounce');jumping=queued=null;
   buddy.position.set(0,0,-.4);buddy.rotation.y=0;
   show();
  };
  touch=(p,key)=>{
   const pad=key?.startsWith('pad:')?pads[Number(key.slice(4))]:p&&pads.find(v=>dist(v,p)<1.18);
   if(pad)approach(pad);else if(phase!=='air')walk(p);
  };
  stage=(dt,t)=>{
   const target=pads[score];
   if(target)pointStar(target,2.35);
   for(const p of pads){
    p.hoop.visible=target===p&&(phase!=='air'||!cleared);
    p.m.scale.y=jumping===p?1-.36*max(0,1-elapsed*6):1;
   }
   if(phase==='bounce'&&target){
    const pad=pads.find(p=>dist(p,player)<.79);
    if(pad&&pad!==jumping){
     jumping=pad;cleared=false;route=[];
     change('air');play('jump');
    }
    if(!pad)jumping=null;
   }
   if(phase==='air'){
    const u=min(1,elapsed/1.14);
    player.x+=(jumping.x-player.x)*min(1,dt*16);
    player.z+=(jumping.z-player.z)*min(1,dt*16);
    player.y=.31+4*u*(1-u)*(reduced?1.34:2.23);
    hero.rotation.y=0;pose='jump';
    if(!cleared&&u>.35&&jumping===target){
     burst(player);score++;cleared=true;
    }
    if(u===1){
     play('land');change('bounce');
     if(score===pads.length)finish();
     else{show();if(queued&&queued!==jumping)walk(queued);queued=null}
    }
   }else player.y=pads.some(p=>dist(player,p)<1)?.31:0;
   look(buddy,player,dt);
   buddy.userData.tick(t,dt,0,flash<.96?'happy':'wave');
  };
 }


 function tick(dt,t,x=0,z=0,run=false){
  dt=clamp(dt,.0001,.21);
  elapsed+=dt;clock+=dt;flash+=dt;pose='';moving=false;speed=0;
  if(!['complete','goal','windup','air'].includes(phase))controls(dt,x,z,run);
  stage(dt,t,x,z);
  if(phase==='complete'){hero.rotation.y=0;pose='happy'}
  hero.userData.tick(t,dt,speed,pose||(speed?'run':'idle'),clock-kickTime);
  if(heroSpot)heroSpot.position.y=.027-player.y;
  follow(dt,t);
  for(const [i,p] of celebration.entries()){
   p.visible=flash<.93&&!reduced;
   if(!p.visible)continue;
   const f=flash/.93,r=.32+f*(.9+.48*sin(i));
   p.position.copy(energy).add(V(cos(i*2.41)*r,.66+f*(1-f)*(7+2*sin(i*5)),sin(i*2.41)*r));
   p.scale.setScalar(.44*(1-f));p.rotation.z=clock*3+i*1.64;
  }
 }
 function tap(point,action){
  if(phase==='complete'||phase==='goal')return;
  touch(point,action?.replace(/^playfield:/,''));
 }
 function camera(eye,at,aspect){
  const fov=clamp(51+(1-aspect)*16,49,68);
  const r=max(13.2,6.48/(Math.tan(fov*PI/360)*aspect));
  eye.set(0,r*.641,.76+r*.768);
  at.set(0,.65,.76);
  return fov;
 }
 start();tick(.001,0);
 return {root,tap,tick,camera,hint:()=>phase==='complete'?toast:hints[id],
  get phase(){return phase},get score(){return score},
  dispose(){
   if(heroSpot)heroSpot.position.y=oldY;
   dispose(root);
  }
 };
}
