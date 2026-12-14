// Ride choreography uses the exact centreline and moving swing pivot from
// land.js. Each ride owns the two character poses until dismount or cancel.
const {sin,cos,PI,max,min}=Math;
const clamp=x=>min(1,max(0,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const landing=5.04;
const flight=4.82;
const length=6.15;

export function parkRide(terrain,kind,hero,pup,{reduced=false,play=()=>{}}={}){
 const {park}=terrain;
 const slide=kind==='slide',swing=kind==='swing';
 const side=kind==='bench:left'?-1:kind==='bench:right'?1:Math.sign(hero.position.x)||1;
 const who=hero.position,pet=pup.position;
 const shadows=[hero,pup].map(actor=>actor.children.find(child=>child.isMesh&&child.material.transparent&&child.geometry.type==='PlaneGeometry'));
 const seat=park.swings.position;
 const previous=shadows.map(mesh=>mesh?.visible);
 let elapsed=0,clock=0,phase='',done=false,angle=0,amplitude=reduced?.16:.39;
 const clear=()=>{
  hero.rotation.set(0,0,0,'XYZ');pup.rotation.set(0,0,0,'XYZ');
  for(const [i,mesh] of shadows.entries())if(mesh)mesh.visible=previous[i];
 };
 function placeSlide(dt){
   const t=elapsed;
   const feet=t>=flight,step=ease(t/2.14)*6;
   const start=clamp((t-2.14)/.66),run=clamp((t-3.10)/1.4);
   const q=run*run*(1.68-.68*run);
   const end=clamp((t-4.50)/.32),follow=ease((t-2.67)/2.47);
   const slope=Math.atan(1.13*6*q*(1-q)/2.65);
   const next=t<2.14?'climb':t<3.1?'ready':feet?'land':'slide';
   if(next!==phase){
     if(next==='land')play('collect');
     phase=next;
   }
   if(phase==='climb'){
     const lift=Math.floor(step)+ease(step%1);
     who.set(9.86-.10*ease(step)-.33*ease(step-5),lift*.2345,7.5);
   }else if(phase==='ready'){
     who.set(9.43-.95*ease(start),1.407+.054*ease(start),7.5);
   }else if(feet)who.set(landing,0,7.5);
   else{
     who.copy(park.chute(q));
     who.x-=.79*end;
     who.y+=.04-.33*end+.102*sin(PI*end);
   }
   if(shadows[0])shadows[0].visible=feet;
   const pose=feet?'happy':phase==='climb'?'climb':start<.90?'walk':'slide';
   hero.rotation.set(pose==='slide'?slope*.61:0,-PI*.5+.69*ease((t-flight)/.51),0,'YXZ');
   hero.userData.tick(clock,dt,pose==='walk'?1.6:0,pose);
   pet.set(8.69-4.21*follow,0,8.70-.23*follow);
   pup.rotation.y=2.45+(2*PI-3.97)*ease((t-2.54)/.48)-(2*PI-4.11)*ease((t-4.89)/.46);
   pup.userData.tick(clock,dt,follow>0&&follow<1?2.75:0,follow===1?'happy':'idle');
   done=t>=length;
 }
 function placeSwing(dt){
   // A 2 m pendulum has a natural period of about 2.85 seconds.
   amplitude=max(reduced?.085:.155,amplitude*Math.exp(-dt*.12));
   angle+=dt*2.21;
   const lean=-sin(angle)*amplitude;
   park.swings.rotation.x=lean;
   for(const [actor,offset] of [[hero,-.59],[pup,.59]]){
     const drop=2.05-.0575;
     actor.position.set(seat.x+offset,seat.y-drop*cos(lean),seat.z-drop*sin(lean));
     actor.rotation.set(lean,0,0);
     actor.userData.tick(clock,dt,0,actor===hero?'swing':'sit');
   }
   phase='swing';
 }
 function placeBench(dt){
   const yaw=side*.45;
   for(const [actor,x] of [[hero,.32],[pup,-.37]]){
     actor.position.set(side*5.82+x*cos(yaw)-.118*sin(yaw),.513,3.78-x*sin(yaw)-.118*cos(yaw));
     actor.rotation.y=yaw+PI;
     actor.userData.tick(clock,dt,0,'sit');
   }
   phase='sit';
 }
 function camera(eye,at,aspect){
   if(slide){
     // Track the descent from the open side. Stay clear of the swings
     // and of the tree by the end of the chute, including in portrait.
     const fit=clamp((.97-aspect)*1.8);
     const travel=ease((elapsed-2.36)/2.71);
     const x=reduced?7.68:9.28-3.91*travel;
     const y=reduced?1.54:1.79-.89*travel;
     if(reduced){
       at.set(x,y,7.5);eye.set(2.15-fit*.92,2.44,10.8-fit*2.01);
     }else{
       const ladder=1-ease((elapsed-1.22)/1.88);
       at.set(x+.39*ladder,y-.29*ladder,7.50);
       eye.set(x-1.55-fit*.84+ladder*(3.11+fit*1.41),2.22+fit*.17+.42*(1-travel),10.35-ladder*.34);
     }
   }else if(swing){
     const distance=max(4.27,min(7.12,3.12/aspect));
     at.set(seat.x,1.29,seat.z);
     eye.set(seat.x-.265*distance,2.04,seat.z+distance);
   }else{
     const d=max(2.8,min(4.62,1.63/aspect));
     at.set(5.82*side,1.07,3.78);
     eye.set(side*(5.82-.55*d),1.72,3.78-d*.834);
   }
 }
 function tick(dt,time){
   if(done)return;
   clock=time;elapsed+=dt;
   if(slide)placeSlide(dt);
   else if(swing)placeSwing(dt);
   else placeBench(dt);
 }
 function finish(){
   done=true;
   clear();
   if(slide){
     who.set(landing,0,7.5);pet.set(4.48,0,8.47);hero.rotation.y=-.88;
   }else if(swing){
     park.riding=false;park.swings.rotation.x=0;
     who.set(10.01,0,10.08);pet.set(11.19,0,10.08);hero.rotation.y=PI;
   }else{
     who.set(5.82*side,0,2.88);pet.set(5.82*side-.82,0,2.88);hero.rotation.y=side*.45+PI;
   }
   hero.userData.tick(clock,.21,0,'idle');
   pup.userData.tick(clock,.21,0,'idle');
 }
 function push(){
   if(done)return;
   amplitude=min(reduced?.24:.61,amplitude+(reduced?.05:.16));play('tap');
 }
 if(swing)park.riding=true;
 for(const mesh of shadows)if(mesh)mesh.visible=false;
 tick(0,0);
 return {tick,camera,finish,push:swing?push:undefined,get phase(){return phase},get done(){return done}};
}
