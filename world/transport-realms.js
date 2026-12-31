import {vehicle,parcel,duck} from './transport-art.js';
import {circuit,landscape} from './transport-land.js';

export const rides=[
 ['kart','Go-kart Rally','Ribbon Raceway','Steer through five gold gates. Boost down the straights!'],
 ['bus','School Bus','Bellflower Square','Pick up three friends and take them to school.'],
 ['taxi','Town Taxi','Lantern Lane','Find two riders and bring each one to their stop.'],
 ['delivery','Parcel Express','Post Office Row','Collect two packages, then deliver them by van.'],
 ['train','Steam Railway','Apple Valley','Load fruit, sound the whistle and take the train to market.'],
 ['plane','Cloud Pilot','Sunrise Airfield','Take off, fly through sky hoops and land on the runway.'],
 ['helicopter','Puppy Airlift','Tiny Islands','Lower your rescue basket and fly two pups home.'],
 ['duckboat','Duckling Parade','Crystal Lake','Gather three toy ducks. Lead the flock to the pier.'],
 ['tractor','Harvest Helper','Golden Fields','Sweep the wheat rows with a tractor and harvest every stalk.'],
 ['excavator','Sandcastle Crew','Pebble Beach','Dig up sand, carry it and build a castle with the scoop.']
].map(([id,title,place,description])=>({id,title,place,description}));

const roadJobs={
 kart:[[.1,'Gate 1'],[.322,'Gate 2'],[.50,'Gate 3'],[.695,'Gate 4'],[.877,'Finish']],
 bus:[[.13,'Mia','Open doors'],[.365,'Leo','Open doors'],[.619,'Hana','Open doors'],[.872,'School','Let friends out']],
 taxi:[[.137,'Oliver','Pick up'],[.39,'Library','Drop off'],[.632,'Bella','Pick up'],[.871,'Bakery','Drop off']],
 delivery:[[.15,'Post office','Load van'],[.4,'Library','Deliver box'],[.715,'School','Deliver box']],
 train:[[.18,'Orchard','Load apples'],[.468,'Station','Whistle'],[.817,'Market','Unload apples']]
};
const freeJobs={
 plane:[[-1.9,-1.38,'Hoop 1'],[.568,-.34,'Hoop 2'],[2.68,-1.3,'Hoop 3'],[2.41,1.663,'Hoop 4'],[-2.57,1.74,'Runway','Land']],
 helicopter:[[-2.48,-1.52,'Puppy','Lift pup'],[-2.48,1.521,'Base','Lower pup'],[2.57,-1.07,'Puppy','Lift pup'],[-2.48,1.521,'Base','Lower pup']],
 duckboat:[[-1.67,-1.485,'Pip'],[1.98,-1.147,'Dot'],[2.58,1.295,'Sunny'],[-2.193,1.517,'Pier','Ring bell']],
 tractor:[[-2.46,1.43,'Row 1'],[2.46,1.43,'Harvest'],[2.46,0,'Row 2'],[-2.46,0,'Harvest'],[-2.46,-1.43,'Row 3'],[2.46,-1.43,'Harvest']],
 excavator:[[-1.65,-1.35,'Sand','Dig'],[.982,.08,'Base','Dump sand'],[-1.71,1.36,'Sand','Dig'],[.982,.08,'Towers','Dump sand'],[.463,-1.87,'Sand','Dig'],[.982,.08,'Flag','Dump sand']]
};
const starts={plane:[-2.64,1.74],helicopter:[-2.48,1.521],duckboat:[-2.193,1.517],tractor:[-2.87,.29],excavator:[0,1.79]};
const seaRocks=[[-.62,-.17],[2.53,-2.27],[-3.12,-2.05],[1.19,2.15]];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const forward=(d,end,length)=>(end-d+length)%length;
const angle=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const gold=0xffac12,blue=0x1462bd;

function route(id,course){
 if(course)return roadJobs[id].map(([portion,name,task])=>{
  const d=portion*course.length;
  return {...course.at(d),d,name,task};
 });
 return freeJobs[id].map(([x,z,name,task],i)=>{
  const [px,pz]=freeJobs[id][i-1]||starts[id];
  return {x,z,name,task,a:-Math.atan2(z-pz,x-px)};
 });
}

function checkpoint(s,parent,id,stop,i){
 const g=s.group(parent,stop.x,0,stop.z),beam=s.group(g);
 const round=id==='plane'&&i<4,gate=id==='kart',air=id==='helicopter'||round;
 const ring=s.ring(beam,0,air?1.12:.077,0,round?.714:.452,.047,gold);
 if(round)ring.rotation.y=stop.a+Math.PI/2;
 else ring.rotation.x=Math.PI/2;
 if(gate){
  const posts=s.group(g);posts.rotation.y=stop.a;
  for(const k of [-1,1]){
   s.cyl(posts,0,.35,k*.5,.034,.045,.67,blue);
   s.box(posts,0,.582,k*.534,.213,.178,.042,k===1?0xea423c:gold);
  }
 }
 const label=s.label(beam,stop.name,0,air?1.98:1.235,0,1.49,.414,'#fff0a3','#3b2e30');
 const pulse=s.cyl(beam,0,air?1.66:.904,0,.123,.002,.187,gold,6);
 let prop;
 if(id==='duckboat'&&i<3)prop=duck(s,g,0,.052,0);
 if(id==='helicopter'&&i%2===0)prop=s.pet(g,0,.19,0,.413);
 if((id==='bus'&&i<3)||(id==='taxi'&&i%2===0)){
  prop=s.person(g,-.633*Math.sin(stop.a),.035,-.633*Math.cos(stop.a),stop.name.toLowerCase(),.458);
 }
 if(id==='delivery'||id==='train'&&i!==1){
  const side=-.65;
  prop=s.group(g,side*Math.sin(stop.a),.169,side*Math.cos(stop.a));
  if(id==='delivery')parcel(s,prop,0,0,0);
  else for(let j=0;j<3;j++)s.ball(prop,.154*(j-1),j%2*.083,0,.126,.123,.118,0xe8372d);
 }
 return {g,beam,ring,label,pulse,prop};
}

export function playRide(stage,id,api){
 const ride=rides.find(r=>r.id===id);
 if(!ride)throw new RangeError('Unknown ride');
 const course=Object.hasOwn(roadJobs,id)?circuit(stage.T):null;
 const stops=route(id,course),n=stops.length;
 const flights=id==='helicopter'||id==='plane',hops=id==='helicopter',boat=id==='duckboat';
 const dig=id==='excavator',farm=id==='tractor',race=id==='kart',plane=id==='plane';
 const speed=race?3.8:flights?2.87:farm||dig?1.94:2.49;
 const trips=api.state.journeys??={};
 function start(){
  const pos=course?course.at(0):{x:starts[id][0],z:starts[id][1],a:0};
  return {step:0,...pos,d:0,crops:[]};
 }
 const old=trips[id];
 let run=old&&Number.isInteger(old.step)&&old.step>=0&&old.step<n&&
  [old.x,old.z,old.a,old.d].every(Number.isFinite)&&Array.isArray(old.crops)?old:start();
 function save(){
  if(run.step<n)trips[id]={...run,crops:[...run.crops]};
  else delete trips[id];
  api.save();
 }
 const say=text=>api.say(text);
 function replay(){run=start();save();stage.draw(draw)}
 function draw(s){
  s.view(8.31,flights?.89:1.001,.434,0);
  const base=s.group(null,0,.108,0),terrain=landscape(s,id,base,course);
  const car=vehicle(s,id,base),{g,parts}=car;
  g.scale.setScalar(.87);
  const points=stops.map((r,i)=>checkpoint(s,base,id,r,i));
  const shade=s.blob(base,0,0,.749,.288);shade.position.y=.048;
  const aim=s.ring(base,0,.06,0,.169,.023,0xffffff);
  aim.rotation.x=Math.PI/2;

  const boots=[];
  if(hops)for(let i=0;i<2;i++)boots.push(s.pet(base,-3.157+i*.716,.055,2.04,.317));
  const to=()=>stops[run.step];
  const near=()=>!!to()&&distance(run,to())<.181;
  let destination=null,working=0,boost=0,airborne=plane&&run.step>0?1:0;
  let prevReady=null;
  const button=s.action('Go',act,true);
  const extra=race?s.action('Boost',()=>{
   if(working||run.step===n)return;
   if(!destination)steer(to());
   boost=.92;api.sound('fetch');
  }):s.action('Brake',()=>{
   if(!working&&destination){destination=null;save();update()}
  });
  const help=s.action('Listen',()=>say(s.tell(guide()).textContent));
  s.action('More games',api.home);
  function guide(){
   if(!to())return ride.title+' complete! '+(farm?'You harvested all 27 plants.':'Great teamwork!');
   if(near()&&to().task)return to().name+' • '+to().task+' to continue.';
   const verb=flights?'Fly':boat?'Sail':id==='train'?'Ride':'Drive';
   return verb+' to '+to().name+'. Tap a goal or drag to steer.';
  }
  function update(){
   const done=!to(),ready=near()&&to()?.task;
   prevReady=!!ready;
   s.tell(guide());
   s.note(farm?run.crops.length+' of 27 harvested':ride.place+' · '+run.step+' of '+n);
   button.textContent=done?'Play again':ready||((flights?'Fly':boat?'Sail':'Go')+' to '+to().name);
   button.disabled=!!working;
   extra.hidden=done;help.hidden=done;
   points.forEach(({beam,g,prop},i)=>{
    beam.visible=run.step===i;g.visible=true;
    if(prop)prop.visible=(id==='delivery'||id==='train')&&i>0?i<run.step:i>=run.step;
   });
   parts.boxes?.forEach((o,i)=>o.visible=run.step>=1&&run.step<=2-i);
   parts.riders?.forEach((o,i)=>o.visible=id==='bus'?run.step>i&&run.step<4:run.step%2===1);
   if(parts.car)for(let i=1;i<=3;i++)parts.car.children[i].visible=run.step>0&&run.step<3;
   if(parts.sand)parts.sand.visible=run.step%2===1;
   if(parts.rescue)parts.rescue.visible=run.step%2===1;
   boots.forEach((o,i)=>o.visible=run.step>=2*i+2);
   terrain.piles?.forEach((o,i)=>o.visible=run.step<=i*2);
   terrain.castle?.forEach((o,i)=>o.visible=run.step>=i*2+2);
   terrain.crops?.forEach(({wheat},i)=>wheat.visible=!run.crops.includes(i));
  }
  function steer(pos){
   if(!to()||working||!pos)return;
   if(course){
    let d=pos.d??course.nearest(pos.x,pos.z);
    const target=forward(run.d,to().d,course.length);
    if(distance(pos,to())<.611||forward(run.d,d,course.length)>target)d=to().d;
    if(near()&&to().task)return;
    destination={...course.at(d),d};
   }else{
    const stick=distance(pos,to())<.581;
    destination=stick?{...to()}:{x:clamp(pos.x,-3.35,3.35),z:clamp(pos.z,-2.11,2.11)};
    // Keep the tug off shore and guide it around the four tree islands.
    if(boat)for(const [x,z] of seaRocks){
     if(Math.hypot(destination.x-x,destination.z-z)<.64){destination=null;return}
    }
   }
   if(destination)aim.position.set(destination.x,.081,destination.z);
  }
  function act(){
   if(working)return;
   if(!to())return replay();
   if(near()&&to().task){
    destination=null;working=.001;button.disabled=true;api.sound(hops?'fetch':dig?'build':boat?'water':'door');
   }else{steer(to());api.sound('tap')}
  }
  function complete(){
   if(!to())return;
   const oldStep=run.step;
   if(farm&&run.step%2===1){
    const z=to().z;
    const left=terrain.crops.filter(({wheat,z:row})=>wheat.visible&&row===z);
    if(left.length){
     destination={x:left.sort((a,b)=>distance(b,run)-distance(a,run))[0].x,z};
     s.feedback('Collect the last wheat in this row.');
     return;
    }
   }
   destination=null;working=0;run.step++;
   if(course)Object.assign(run,{...course.at(stops[oldStep].d),d:stops[oldStep].d});
   s.burst(run.x,.61,run.z);
   save();update();
   if(!to())api.win(id,guide());
   else{api.sound('collect');if(oldStep===0)say(guide())}
  }
  s.tap(base,v=>steer(v),'Steer '+ride.title);
  s.drag(base,(_,v)=>steer(v),v=>steer(v));
  for(const [i,p] of points.entries()){
   s.tap(p.g,()=>{
    if(i===run.step&&near()&&to().task)act();
    else steer(stops[i]);
   },stops[i].name);
   s.drag(p.g,(_,v)=>steer(v),v=>steer(v));
  }
  update();
  if(run.step===0)say(ride.description);
  function advance(dt){
   if(!destination||!to())return 0;
   const step=speed*dt*(boost>0?1.86:1);
   let dist;
   if(course){
    const gap=forward(run.d,destination.d,course.length);
    dist=Math.min(step,gap);
    run.d=gap<=step?destination.d:(run.d+dist)%course.length;
    Object.assign(run,course.at(run.d));
    if(gap<=step)destination=null;
   }else{
    const gap=distance(run,destination),dir=-Math.atan2(destination.z-run.z,destination.x-run.x);
    if(gap>.01)run.a+=angle(run.a,dir)*Math.min(1,dt*8.5);
    dist=Math.min(gap,step);
    let x=run.x+dist*Math.cos(dir),z=run.z-dist*Math.sin(dir);
    if(dig&&run.step>=2&&Math.abs(z)<1.01&&x>1.075)x=1.075;
    if(boat)for(const [cx,cz] of seaRocks){
     const r=.61;
     if(Math.hypot(x-cx,z-cz)<r){
      const a=Math.atan2(run.z-cz,run.x-cx);
      const side=Math.sign(Math.sin(Math.atan2(destination.z-cz,destination.x-cx)-a))||1;
      x=cx+r*Math.cos(a+side*step/r);z=cz+r*Math.sin(a+side*step/r);
     }
    }
    run.x=x;run.z=z;
    if(distance(destination,run)<.002||dig&&x===1.075&&destination.x>x)destination=null;
    if(farm){
     const count=run.crops.length;
     terrain.crops.forEach((crop,i)=>{
      if(crop.wheat.visible&&distance(crop,run)<.433){crop.wheat.visible=false;run.crops.push(i)}
     });
     if(count!==run.crops.length){s.note(run.crops.length+' of 27 harvested');api.sound('step')}
    }
   }
   if(near()&&(!to().task||!destination)){
    if(!to().task)complete();
    else{update();save();api.sound('tap')}
   }else if(!destination){save();update()}
   else if(!!(near()&&to().task)!==prevReady)update();
   return dist;
  }
  const trail=parts.ducks?.map((_,i)=>({x:run.x-.41*(i+1),z:run.z}));
  function render(t,dt){
   boost=Math.max(0,boost-dt);
   const d=advance(dt);
   if(working)working=Math.min(1,working+dt*(hops||dig?1:1.74));
   const dip=Math.sin(Math.PI*working),flying=!!destination||run.step>0;
   if(plane)airborne=clamp(airborne+(flying?1:-1)*dt*2.6,0,1);
   const bob=s.reduced?0:Math.sin(t*3)*.029;
   const alt=plane?.126+airborne*.784*(run.step===n?0:run.step===4?1-working:1):hops?1.051+bob:boat?.065+bob*.52:.046;
   g.position.set(run.x,alt,run.z);g.rotation.y=run.a;
   shade.position.set(run.x,.055,run.z);
   if(dig){
    if(near())run.a+=angle(run.a,run.step%2?0:Math.PI)*Math.min(1,dt*9);
    parts.arm.rotation.z=-dip*.47;
   }
   car.animate(d,t,!!destination);
   if(parts.car){
    const {x,z,a}=course.at(run.d-.894);parts.car.position.set(x,.048,z);parts.car.rotation.y=a;
   }
   if(parts.ducks)parts.ducks.forEach((o,i)=>{
    o.visible=i<run.step;
    const lead=i?trail[i-1]:run,pt=trail[i];
    const gap=distance(lead,pt);
    if(gap>.411){
     const blend=Math.min(1-.411/gap,dt*8);
     pt.x+=(lead.x-pt.x)*blend;pt.z+=(lead.z-pt.z)*blend;
    }
    o.position.set(pt.x,.06+bob*.41,pt.z);
    o.rotation.y=-Math.atan2(lead.z-pt.z,lead.x-pt.x);
   });
   if(hops){
    const delivering=run.step%2;
    const drop=working?(delivering?working:1-working):0;
    parts.rope.scale.y=.146+.839*drop;
    parts.rope.position.y=-parts.rope.scale.y/2;
    parts.rescue.position.y=-parts.rope.scale.y;
    parts.rope.visible=parts.rescue.visible=!!working||!!delivering;
    if(working&&!delivering)points[run.step].prop.visible=false;
   }
   if(working&&to()&&['bus','taxi','delivery'].includes(id)){
    const prop=points[run.step].prop;
    if(prop){
     const reverse=id==='delivery'&&run.step!==0;
     prop.visible=true;
     const spread=(reverse?working:1-working)*-.65;
     prop.position.set(spread*Math.sin(to().a),.133+dip*.47,spread*Math.cos(to().a));
    }
   }
   aim.visible=!!destination;
   if(to()){
    const pt=points[run.step];pt.label.position.y=(flights?1.932:1.24)+bob;
    pt.pulse.position.y=(flights?1.605:.903)+bob;
    if(!s.reduced)pt.ring.scale.setScalar(1+.064*Math.sin(t*5));
   }
   if(working===1)complete();
  }
  render(0,0);s.tick(render);
 }
 stage.draw(draw);
}
