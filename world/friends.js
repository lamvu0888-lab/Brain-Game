import * as T from 'three';
import {friendModel} from './actors.js';
export {friendModel};

const {PI,sin,cos,hypot,max,min,atan2}=Math;
const point=(x,z)=>({x,z});
const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const ids=['hana','leo','mia','oliver','bella'];
const lines={
  hana:'Pass it here, Leo!',
  leo:'Here it comes, Hana!',
  mia:'Oliver, can we build a little birdhouse?',
  oliver:'Yes! Let’s give it a bright blue roof.',
  bella:'I learned a new song today!'
};
const waitFor={hana:1.72,leo:1.68,mia:3,oliver:2.74,bella:2.28};
const passTime=1.64;

// Each pair has a tour with meeting points, not a timed teleport schedule.
// A child who arrives first looks back and waits for the other one.
const tours=[
 {members:['hana','leo'],stops:[
   [12,-1.29,4.91,1.29,4.91,'pass'],
   [3,3.4,5.93,5.32,6.07],
   [10,5.19,9.3,8.61,9.3,'pass'],
   [3,7.62,1.8,8.71,2.38],
   [10,5.14,-.62,8.4,-.62,'pass'],
   [4,2.9,1.14,4.56,1.23]
 ]},
 {members:['mia','oliver'],stops:[
   [7,-7.24,1.57,-8.69,1.81],
   [6,-2.43,.94,-3.27,-.63],
   [7,-5.12,-6.17,-4.58,-4.72],
   [5,-.8,-5.92,.78,-5.97],
   [6,-6.3,-3.55,-7.33,-2.65],
   [7,-5.62,2.51,-7.07,2.53]
 ]},
 {members:['bella'],stops:[
   [4,5.4,2.3],[4,2.18,-.25],[4,.34,-4.2],
   [5,6.12,-6.23],[3,6.4,-2.32],[4,5.64,1.42],
   [4,1.04,2.75],[5,-1.76,8.4],[5,-5.72,12.08],[3,-1.53,6.91]
 ]}
];

function label(id,index){
 if(typeof document==='undefined')return;
 const canvas=document.createElement('canvas');
 canvas.width=192;canvas.height=66;
 const g=canvas.getContext('2d');
 const pill=(w,h,color)=>{
   const x=(192-w)/2,y=(66-h)/2,r=h/2;
   g.fillStyle=color;g.beginPath();g.arc(x+r,y+r,r,Math.PI/2,3*Math.PI/2);
   g.arc(x+w-r,y+r,r,-Math.PI/2,Math.PI/2);g.fill();
 };
 pill(184,60,'#fff6de');
 pill(178,54,['#963352','#185487','#186255','#923c10','#613596'][index]);
 g.font='800 39px BQ, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff7df';
 g.fillText(id[0].toUpperCase()+id.slice(1),96,34,155);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const sprite=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,toneMapped:false}));
 sprite.renderOrder=1;sprite.position.y=id==='mia'?1.94:1.91;
 sprite.scale.set(.93,.32,1);sprite.visible=false;
 return sprite;
}

function football(){
 const ball=new T.Group();
 const shell=new T.Mesh(new T.SphereGeometry(.165,18,12),new T.MeshStandardMaterial({color:0xffefc7}));
 ball.add(shell);
 const dots=new T.InstancedMesh(new T.CircleGeometry(.056,5),new T.MeshStandardMaterial({color:0x16325a}),12);
 const golden=(1+Math.sqrt(5))/2,axis=new T.Vector3(0,0,1),m=new T.Matrix4(),q=new T.Quaternion();
 let i=0;
 for(const s of [-1,1])for(const v of [-golden,golden])for(const dir of [[0,s,v],[v,0,s],[s,v,0]]){
  const normal=new T.Vector3(...dir).normalize();
  m.makeRotationFromQuaternion(q.setFromUnitVectors(axis,normal)).setPosition(normal.multiplyScalar(.165));
  dots.setMatrixAt(i++,m);
 }
 ball.add(dots);ball.userData.action='friend:leo';
 return ball;
}

// Soft contact shadows are instanced, including the little jumping ball.
function shade(parent){
 const samples=new Uint8Array(32*32*4);
 for(let i=0;i<1024;i++){
  const alpha=max(0,1-hypot(i%32-15.5,Math.floor(i/32)-15.5)/16);
  samples[4*i+3]=Math.floor(alpha**1.5*136);
 }
 const map=new T.DataTexture(samples,32,32);map.magFilter=T.LinearFilter;map.needsUpdate=true;
 const mesh=new T.InstancedMesh(new T.PlaneGeometry(2,2).rotateX(-PI/2),
  new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),6);
 mesh.raycast=()=>{};mesh.frustumCulled=false;parent.add(mesh);
 const matrix=new T.Matrix4();
 return (i,p,r)=>{
  mesh.setMatrixAt(i,matrix.makeScale(r,1,r*.87).setPosition(p.x,.031,p.z));
  if(i===5)mesh.instanceMatrix.needsUpdate=true;
 };
}

export function friends({town,nav,reduced=false,quality='balanced',chat=()=>{}}){
 const root=new T.Group();root.name='Town friends';town.add(root);
 const cast={},shadow=shade(root),ball=football();
 root.add(ball);ball.visible=false;
 let now=0,player,dialogUntil=0,lastSpeaker='';
 for(const [index,id] of ids.entries()){
   const model=friendModel(id),tag=label(id,index);
   if(tag)model.add(tag);
   model.userData.action='friend:'+id;
   root.add(model);
   cast[id]={id,index,model,p:model.position,tag,path:[],hold:0,wave:0,nextWave:0,talk:0,
    yaw:0,elapsed:0,pace:1.28+.19*sin(index*3.72),stalled:0};
 }
 const groups=tours.map(tour=>({
   actors:tour.members.map(id=>cast[id]),stops:tour.stops,cursor:0,rest:0,arrived:false,
   speaker:-1,sayAt:0,cooldown:0
 }));
 function locate(group,initial){
   const [,ax,az,bx,bz]=group.stops[group.cursor];
   group.arrived=initial;group.rest=0;group.speaker=-1;
   for(const [index,actor] of group.actors.entries()){
     const to=index?point(bx,bz):point(ax,az);
     actor.goal=to;
     if(initial){
       actor.p.set(to.x,0,to.z);
       actor.yaw=actor.model.rotation.y=index?PI*1.5:PI*.5;
     }else actor.path=nav.path(actor.p,to);
   }
 }
 for(const g of groups)locate(g,true);
 // Set off for the square in the opening view.
 for(const group of groups.slice(1)){group.cursor++;locate(group,false)}

 const actors=Object.values(cast);
 function get(id){return cast[id]?.model}
 function near(pos){
   if(!root.visible||!pos)return null;
   let best=null,range=2.5;
   for(const {id,p} of actors){
     const d=distance(p,pos);
     if(d<range&&nav.clear(pos,p)){best=id;range=d}
   }
   return best;
 }
 function approach(id){
   const actor=cast[id];
   if(!actor)return null;
   // Hold still long enough for a child walking from a distant point, then
   // rejoin the tour even if they changed routes or ignored the invitation.
   actor.hold=now+12;actor.wave=now+1.3;
   const p=actor.p,base=player?atan2(player.x-p.x,player.z-p.z):actor.yaw;
   for(let i=0;i<12;i++){
     const theta=base+Math.ceil(i/2)*PI/6*(i%2?1:-1);
     const to=point(p.x+1.21*sin(theta),p.z+1.21*cos(theta));
     if(nav.clear(p,to)&&!actors.some(a=>distance(a.p,to)<.65))return to;
   }
   return point(p.x,p.z);
 }
 function speak(actor){
   actor.talk=now+waitFor[actor.id];lastSpeaker=actor.id;
   chat(actor.id,lines[actor.id]);
 }
 function conversation(group){
   if(!group.arrived)return;
   const pair=group.actors;
   if(group.speaker<0&&group.rest>.95&&group.cooldown<=now&&dialogUntil<=now&&
      pair.every(a=>a.hold<=now&&distance(a.p,player)<4.6&&nav.clear(a.p,player))){
     group.speaker=0;group.sayAt=now;group.cooldown=now+60;
     dialogUntil=now+17;
   }
   if(group.speaker>=0&&group.sayAt<=now){
     const actor=pair[group.speaker];
     if(actor.hold<=now&&distance(actor.p,player)<5.4){
        speak(actor);group.sayAt=actor.talk+.89;
     }
     if(++group.speaker>=pair.length)group.speaker=-1;
   }
 }
 function advance(actor,dt){
   if(!actor.path.length||actor.hold>now)return 0;
   const p=actor.p,target=actor.path[0],d=distance(p,target);
   actor.yaw=atan2(target.x-p.x,target.z-p.z);
   if(d<.008){actor.path.shift();return 0}
   const step=min(d,actor.pace*dt),dx=step*sin(actor.yaw),dz=step*cos(actor.yaw);
   const next=point(p.x+dx,p.z+dz);
   // The navigation grid uses 14 cm visibility samples. Along tight curves
   // test the precise step too, sliding around the corner of a flowerbed.
   if(!nav.free(next.x,next.z)){
     if(nav.free(next.x,p.z))next.z=p.z;
     else if(nav.free(p.x,next.z))next.x=p.x;
     else {actor.path=nav.path(p,actor.goal);return 0}
   }
   const blocked=q=>{
     if(distance(q,player)<.72&&distance(q,player)<distance(p,player))return player;
     for(const b of actors)if(b!==actor&&distance(q,b.p)<.64&&distance(q,b.p)<distance(p,b.p))return b.p;
   };
   const neighbor=blocked(next);
   if(neighbor){
     actor.stalled+=dt;
     // A visitor may be standing on the meeting point. Stop short or
     // skip the corner if we can see the next waypoint.
     if(d<.89&&(actor.path.length===1||nav.clear(p,actor.path[1]))){
       actor.path.shift();actor.stalled=0;return 0;
     }
     // Follow the tangent of the neighbor's personal space. Sidestepping
     // perpendicular to our own heading can push us directly into them.
     const vx=p.x-neighbor.x,vz=p.z-neighbor.z;
     const side=vz*dx>vx*dz?1:-1;
     for(const s of [side,-side]){
       const heading=atan2(vx,vz)+s*PI*.5;
       const avoid=point(p.x+step*sin(heading),p.z+step*cos(heading));
       if(!blocked(avoid)&&nav.free(avoid.x,avoid.z)){
         p.set(avoid.x,0,avoid.z);actor.yaw=heading;
         if(!nav.clear(p,target))actor.path=nav.path(p,actor.goal);
         return actor.pace;
       }
     }
     if(actor.stalled>=1.4){actor.path=nav.path(p,actor.goal);actor.stalled=0}
     return 0;
   }
   p.set(next.x,0,next.z);actor.stalled=0;
   if(step>=d)actor.path.shift();
   return actor.pace;
 }
 function pass(a,b,seconds){
   const span=passTime,n=Math.floor(seconds/span),phase=seconds-n*span;
   const from=n%2?a:b,to=n%2?b:a;
   if(phase<.56){from.kick=phase}
   const u=max(0,min(1,(phase-.25)/(span-.14)));
   const d=distance(from.p,to.p),slide=.41/max(2,d);
   const x=from.p.x+(to.p.x-from.p.x)*(slide+u*(1-2*slide));
   const z=from.p.z+(to.p.z-from.p.z)*(slide+u*(1-2*slide));
   const y=.17+(reduced?.037:.275)*Math.abs(sin(u*PI*2))*(1-u*.58);
   ball.visible=true;ball.position.set(x,y,z);
   ball.rotation.z=(n%2?1-u:u)*(d-.82)/.165;
 }
 function tick(dt,t,pos){
   if(!root.visible)return;
   now+=dt;player=pos;ball.visible=false;
   for(const group of groups){
     const pair=group.actors;
     const [a,b]=pair;
     const step=group.stops[group.cursor];
     const waiting=pair.some(c=>c.hold>now);
     const playing=group.arrived&&step[5]==='pass';
     for(const c of pair)c.kick=undefined;
     if(group.arrived){
       if(!waiting)group.rest+=dt;
       // A visitor may tap a friend as the ball is in flight. Finish the
       // pass and leave the ball at the receiver's feet while they chat.
       else if(playing)group.rest=min(group.rest+dt,Math.ceil(group.rest/passTime)*passTime);
       if(playing)pass(a,b,group.rest);
       conversation(group);
       if(group.rest>step[0]&&!waiting&&group.speaker<0&&pair.every(c=>c.talk<=now)){
         group.cursor=(group.cursor+1)%group.stops.length;
         locate(group,false);
       }
     }
     for(const actor of pair){
       const {model,id,p,index,tag}=actor,other=actor===a?b:a;
       const d=distance(p,pos),held=actor.hold>now;
       const speed=advance(actor,dt);
       if(!held&&!playing&&d<2.1&&actor.nextWave<=now){
         actor.wave=now+1.3;actor.nextWave=now+24;
       }
       let pose=speed?'walk':'idle';
       const face=held||actor.wave>now?pos:other?.p;
       if(!speed){
         actor.yaw=face?atan2(face.x-p.x,face.z-p.z):.52*sin(now*1.5);
         if(actor.kick!=null&&!held)pose='kick';
         else if(actor.talk>now)pose='talk';
         else if(held||actor.wave>now)pose='wave';
         else if(!playing&&group.arrived&&pair.length===2)pose=(group.rest%4<2)===(actor===a)?'talk':'idle';
       }else if(actor.wave>now)pose='wave';
       const delta=actor.yaw-model.rotation.y;
       model.rotation.y+=atan2(sin(delta),cos(delta))*(1-Math.exp(-9*dt));
       model.userData.pose=pose;
       model.userData.speaking=actor.talk>now;
       actor.elapsed+=dt;
       if(d<(quality==='low'?6:10)||actor.elapsed>=.1){
         model.userData.tick(now,actor.elapsed,speed,pose,actor.kick);actor.elapsed=0;
       }
       if(tag){
         tag.visible=d>1.15&&d<(id===lastSpeaker&&actor.talk>now?5.8:4.65);
         const width=max(.72,min(1.34,d*.21));
         tag.scale.set(width,width*.344,1);
       }
       shadow(index,p,.56);
     }
     if(!group.arrived&&pair.every(c=>!c.path.length))group.arrived=true;
   }
   shadow(5,ball.position,ball.visible?.255:0);
 }
 return {tick,get,near,approach,pause(on){root.visible=!on}};
}
