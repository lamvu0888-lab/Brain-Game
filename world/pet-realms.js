// Self-contained play sessions. Care is always free and pets never lose anything.
import {playRound} from './action-realms.js';

export const petGames=[
 ['agility','Puppy Agility','Clover Meadow','Guide your puppy through the hoop, across the beam and between the poles.'],
 ['puppyspa','Puppy Spa','Bubbles Salon','Wash, rinse and brush your muddy puppy. Pick a bow to wear.'],
 ['scent','Sniff & Seek','Orchard Hideout','Watch flowerpots change places and sniff out the toy bone.'],
 ['petschool','Paw Dance School','Garden Theater','Learn a dance from the teacher pup. Hop, spin and bow!'],
 ['rescuepaws','Rescue Paws','Willow Stream','Turn wooden bridges to help a puppy get home.']
].map(([id,title,place,description])=>({id,title,place,description}));

export function playPetGame(stage,id,api){
 const meta=petGames.find(g=>g.id===id);
 if(!meta)throw new Error('Unknown pet game');
 playRound(stage,meta,api,{agility,puppyspa,scent,petschool,rescuepaws}[id]);
}
const cream=0xfff0ca,rose=0xe74a67,honey=0xffbb14,pine=0x106859,blue=0x2179bd,
 mint=0x61e4bc,sea=0x60cceb,navy=0x213357,sand=0xf8b56e,wood=0xaf592f,purple=0x874aba;
const pi=Math.PI,clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,
 arc=t=>4*t*(1-t),ease=t=>t*t*(3-2*t);
const orb=(s,p,x,y,z,r,c)=>s.ball(p,x,y,z,r,r,r,c);
function band(s,p,x,y,z,r,c,t=.04){s.ring(p,x,y,z,r,t,c).rotation.x=pi/2}
function paw(s,p,x,y,z,c){
 s.ball(p,x,y,z,.126,.032,.112,c);
 for(const d of [-1,0,1])s.ball(p,x+d*.133,y,z-.174+.051*Math.abs(d),.052,.034,.065,c);
}
function pooch(s,x,y,z,k=1){
 const g=s.group(null,x,y,z),model=s.pet(g,0,0,0,k);
 // Stage advances the puppy rig's clock. Pose the same rig at the current time.
 const dog=model.children[0]?.userData;
 s.tick(t=>{
  const pose=g.userData.pose;
  if(dog?.tick&&pose&&!s.reduced)dog.tick(t,0,pose==='run'?2.8:0,pose);
 });
 return g;
}
function sprig(s,p,x,y,z,c){
 s.cyl(p,x,y+.12,z,.133,.095,.238,wood);
 s.cyl(p,x,y+.245,z,.153,.153,.047,sand);
 s.ball(p,x,y+.278,z,.19,.11,.185,pine);
 for(let i=0;i<4;i++)orb(s,p,x+.09*Math.cos(i*pi*.5),y+.363,z+.09*Math.sin(i*pi*.5),.068,c);
}

function agility({s,m,busy,animate,sound,win}){
 s.theme('orchard');s.view(8.7,.77,.63);
 s.tell('Guide your pup around the course. Tap the glowing obstacle.');
 s.box(null,0,.058,0,6.98,.12,4.99,0x78bd58,.054);
 for(let i=0;i<6;i++)s.box(null,-2.75+1.1*i,.121,0,1.06,.014,4.85,i%2?0x82c661:0x8dce6b);
 const steps=[[0,1.48],[2.47,0],[0,-1.47],[-2.47,0]],ends=[[-2.47,1.48],[2.47,1.48],[2.47,-1.47],[-2.47,-1.47],[-2.47,1.48]];
 const names=['Hoop','Balance beam','Weave poles','Hurdle'];
 for(const [x,z] of ends.slice(0,4)){
  s.cyl(null,x,.143,z,.639,.65,.034,cream);paw(s,null,x,.166,z+.075,blue);
 }
 const lamp=[];
 steps.forEach(([x,z],i)=>{
  const g=s.group(null,x,.132,z);
  if(i===0){
   s.ring(g,0,1,0,.66,.093,rose).rotation.y=1.03;
   for(const d of [-1,1]){
    s.cyl(g,0,.32,d*.506,.065,.083,.64,cream);orb(s,g,0,.66,d*.506,.094,honey);
   }
  }
  if(i===1){
   s.box(g,0,.28,0,.7,.45,.88,blue,.045);s.box(g,0,.528,0,.733,.094,.9,honey,.03);
   for(const d of [-1,1]){
    s.box(g,0,.299,d*.88,.73,.09,1.04,blue,.041).rotation.x=d*.517;
    for(let k=0;k<3;k++)s.box(g,0,.221+k*.133,d*(1.136-k*.23),.69,.042,.076,cream);
   }
  }
  if(i===2){
   for(const k of [-1,0,1]){
    const x=k*.835;
    s.cyl(g,x,.49,0,.071,.082,.98,pine);orb(s,g,x,1,0,.112,honey);
    for(let j=0;j<3;j++)s.cyl(g,x,.19+.27*j,0,.087,.087,.119,cream);
   }
  }
  if(i===3){
   for(const d of [-1,1])s.cyl(g,d*.57,.36,0,.081,.107,.72,rose);
   s.rod(g,-.57,.47,0,.57,.47,0,.068,honey);
   for(const d of [-1,0,1])s.rod(g,d*.31-.059,.47,0,d*.31+.059,.47,0,.077,rose);
  }
  const light=s.group(g);lamp.push(light);
  band(s,light,0,.036,0,i===2?1.11:.76,honey,.071);
  const arrow=s.cyl(light,0,i===0?2.03:1.42,0,.183,.013,.226,honey,5);
  if(!s.reduced)s.tick(t=>arrow.position.y=(i===0?2.03:1.42)+.112*Math.sin(t*4));
  s.tap(g,()=>go(i),names[i]);
 });
 const [x,z]=ends[m.steps],pet=pooch(s,x,.167,z,1.04);
 function guide(){
  lamp.forEach((o,i)=>o.visible=i===m.steps);
  s.note('Next • '+names[m.steps]+'  ('+m.steps+' of 4)');
 }
 guide();
 function go(i){
  if(busy())return;
  if(i!==m.steps){s.note('Look for the gold arrow above the '+names[m.steps].toLowerCase()+'.');return}
  const [x,z]=ends[i],[X,Z]=ends[i+1];
  sound('fetch');pet.userData.pose='run';
  animate(i===2?2.56:1.75,t=>{
   const a=mix(x,X,t),b=mix(z,Z,t);
   let h=0,off=0,turn=0;
   if(i===0||i===3)h=.672*arc(clamp((t-.171)/.658));
   if(i===1)h=.53*clamp(1.51-Math.abs(t-.5)*3.29);
   if(i===2){
    const u=(a+.833)*pi/.833;
    off=.407*Math.cos(u)*clamp(8*Math.min(t,1-t));turn=Math.atan(1.5*Math.sin(u));
   }
   pet.position.set(a,.167+h,b+off);pet.rotation.y=Math.atan2(X-x,Z-z)+turn;
  },()=>{
   m.steps++;pet.rotation.y=0;pet.userData.pose='happy';sound('collect');
   if(m.steps===4)win('Four obstacles and a happy pup!');
   else guide();
  });
 }
 s.action('Go, pup!',()=>go(m.steps),true);
}

function puppyspa({s,m,busy,sound,animate,win}){
 s.theme('garden');s.view(6.81,.425,1.02);
 s.tell('Drag a tool to your pup, or tap it. Finish with a bow!');
 s.cyl(null,0,.096,0,1.326,1.47,.198,pine);
 s.cyl(null,0,.206,0,1.298,1.325,.097,sea);band(s,null,0,.274,0,1.302,cream,.062);
 const pet=pooch(s,0,.257,0,2.17);pet.userData.pose='sit';
 const marks=s.group(pet),suds=s.group(pet);
 for(let i=0;i<10;i++){
  const d=i%2?1:-1,x=d*(.34+.158*Math.sin(i*8)),y=.637+(i%5)*.2,z=i%5<2?.738:.963;
  s.ball(marks,x,y,z,.099,.11,.042,wood);
  orb(s,suds,x,y+.096,z,.132,cream);orb(s,suds,x+d*.115,y,z,.084,sea);
 }
 for(const side of [-1,1]){
  s.box(null,side*2.14,.378,0,.979,.765,2.5,side===1?mint:sea,.107);
  s.box(null,side*2.14,.765,0,1.112,.083,2.646,cream,.031);
  sprig(s,null,side*2.35,.823,-1.029,side===1?rose:honey);
 }
 const names=['Sponge','Shower','Brush'];
 const tools=[s.group(null,-2.14,1.071,.662),s.group(null,-2.14,1.225,-.406),s.group(null,2.14,1.038,.61)];
 s.box(tools[0],0,0,0,.73,.361,.47,honey,.142);
 for(const [x,y] of [[-.21,0],[.08,.047],[.208,-.056]])orb(s,tools[0],x,y,.22,.048,sand);
 s.rod(tools[1],-.31,.295,0,.311,-.19,0,.086,blue);
 s.ball(tools[1],-.235,.189,0,.245,.236,.14,navy);
 s.ball(tools[1],-.235,.189,.073,.213,.213,.132,sea);
 for(let i=0;i<5;i++)orb(s,tools[1],-.235+.118*Math.cos(i*1.26),.189+.118*Math.sin(i*1.26),.19,.023,cream);
 s.rod(tools[2],0,0,0,.37,.472,0,.097,pine);
 s.ball(tools[2],-.094,0,0,.31,.181,.19,rose);
 for(let k=-2;k<=2;k++)s.rod(tools[2],k*.091-.098,-.101,0,k*.091-.098,-.209,0,.032,cream);
 const choices=[rose,blue,purple],bows=[];
 for(let i=0;i<3;i++){
  const bow=s.group(null,(i-1)*1.22,1.91,1.22);bows.push(bow);
  for(const d of [-1,1])s.ball(bow,.19*d,0,0,.186,.163,.117,choices[i]);
  orb(s,bow,0,0,.036,.121,honey);
  s.tap(bow,()=>{
   if(busy()||m.steps!==3)return;
   for(const o of bows)o.visible=o===bow;
   sound('collect');
   animate(1.36,t=>{
    const k=clamp(t*2);
    bow.position.set(mix((i-1)*1.22,0,k),mix(1.91,.689,k),mix(1.22,.875,k));bow.scale.setScalar(1-.32*k);
   },()=>win('Fluffy fur and a fresh bow. Ready for a walk!'));
  },['Pink bow','Blue bow','Purple bow'][i]);
 }
 const rain=Array.from({length:15},(_,i)=>s.ball(null,(i%5-2)*.218,0,.876,.044,.111,.048,blue));
 const base=tools.map(t=>t.position.clone());
 function guide(){
  marks.visible=m.steps===0;suds.visible=m.steps===1;
  for(const o of rain)o.visible=false;
  for(const o of bows)o.visible=m.steps===3;
  tools.forEach((o,i)=>o.position.copy(base[i]));
  s.note(['Use the yellow sponge to wash the mud.','Rinse the bubbles with the blue shower.','Use the pink brush on the fur.','Tap the bow you like best!'][m.steps]);
 }
 guide();
 function clean(i){
  if(busy())return;
  guide();if(i!==m.steps)return;
  pet.userData.pose='brush';const o=tools[i];sound(['bath','water','brush'][i]);
  animate(1.56,t=>{
   const u=clamp(Math.min(t,1-t)*6),q=base[i];
   o.position.set(mix(q.x,.43*Math.sin(t*18),u),mix(q.y,i===1?2.17:.981+.196*Math.cos(t*15),u),mix(q.z,1.164,u));
   if(i===1)rain.forEach((r,j)=>{r.visible=t>.14&&t<.87;r.position.y=1.989-1.576*((t*3+j*.248)%1)});
   if(i===0)marks.scale.setScalar(1-.67*u);
   if(i===1)suds.scale.setScalar(1-.67*u);
  },()=>{pet.userData.pose='sit';m.steps++;guide();sound('collect')});
 }
 tools.forEach((o,i)=>{
  s.tap(o,()=>clean(i),names[i]);
  s.drag(o,p=>{if(!busy()){if(p===pet)clean(i);else guide()}},q=>{
   if(!busy())o.position.set(Math.max(-2.36,Math.min(2.36,q.x)),1.16,.917);
  });
 });
 s.tap(pet,()=>{if(!busy()){sound('feed');guide()}},'Puppy');
}


function bone(s,p,x,y,z){
 const g=s.group(p,x,y,z);
 s.rod(g,-.248,0,0,.248,0,0,.084,cream);
 for(const d of [-1,1])for(const h of [-1,1])orb(s,g,d*.239,0,h*.087,.117,cream);
 return g;
}

function scent({s,m,busy,sound,animate,win}){
 s.theme('orchard');s.view(7.9,.69,.773);
 s.tell('Watch the bone. After the pots move, tap where it is hiding.');
 const hint=()=>s.note('Round '+(m.round+1)+' of 3 • Hide the bone to begin');
 hint();
 s.box(null,0,.216,0,6.8,.414,2.23,wood,.086);
 for(let j=-3;j<=3;j++)s.box(null,0,.433,.322*j,6.89,.117,.319,j%2?sand:0xe39148,.039);
 const pet=pooch(s,0,0,1.75,1.26);
 const xs=[-2.11,0,2.11],pots=[];
 // The slot permutation is fixed at the start of a round, including on rotate.
 const hidden=m.hidden??=Math.floor(Math.random()*3);
 const toy=bone(s,null,xs[hidden],.615,.18);
 toy.scale.setScalar(1.63);
 let waiting=false,target=hidden;
 const order=[0,1,2],missed=new Set();
 for(let i=0;i<3;i++){
  const g=s.group(null,xs[i],1.34,0);
  s.cyl(g,0,.42,0,.493,.719,.84,0xd97449);
  s.cyl(g,0,.095,0,.751,.751,.189,pine);
  s.cyl(g,0,.838,0,.495,.496,.054,sand);
  band(s,g,0,.223,0,.65,honey,.034);
  for(let j=0;j<5;j++)orb(s,g,.156*Math.cos(j*1.256),.909,.156*Math.sin(j*1.256),.113,cream);
  orb(s,g,0,.944,0,.117,honey);
  pots.push(g);s.tap(g,()=>pick(i),'Flowerpot '+(i+1));
 }
 function hide(){
  if(busy()||waiting)return;
  s.note('Watch your pot!');
  const swaps=m.round+1;
  // Always include the pot hiding the bone in the first swap.
  const pairs=[[hidden,(hidden+1+m.round%2)%3],[0,1],[1,2]];
  sound('tap');
  function swap(j){
   if(j===swaps){
    waiting=true;target=order.indexOf(hidden);
    toy.position.x=xs[target];toy.visible=true;
    s.note('Which pot has the bone? Try a sniff if you need help.');
    return;
   }
   const [a,b]=pairs[j],A=pots[order[a]],B=pots[order[b]];
   animate(s.reduced?1.56:1.05,t=>{
    A.position.x=mix(xs[a],xs[b],ease(t));A.position.z=.966*arc(t);
    B.position.x=mix(xs[b],xs[a],ease(t));B.position.z=-.966*arc(t);
   },()=>{[order[a],order[b]]=[order[b],order[a]];swap(j+1)});
  }
  animate(.67,t=>{for(const p of pots)p.position.y=mix(1.34,.49,t)},()=>{toy.visible=false;swap(0)});
 }
 function sniff(){
  if(busy())return;
  if(!waiting){hide();return}
  const x=pet.position.x;
  pet.userData.pose='run';sound('feed');
  animate(1.31,t=>{
   pet.position.x=mix(x,xs[target],ease(clamp(t*2)));pet.rotation.y=pi*t;
  },()=>{pet.userData.pose='happy';s.note('Look where the puppy is sniffing!')});
 }
 function pick(i){
  if(busy())return;
  if(!waiting){hide();return}
  if(missed.has(i))return;
  const g=pots[i],found=i===hidden;
  sound('tap');
  animate(.86,t=>g.position.y=.49+ease(t)*1.137,()=>{
   if(!found){missed.add(i);s.note('That one is empty. Try another pot!');return}
   sound('collect');pet.userData.pose='happy';
   const x=pet.position.x;
   animate(1.07,t=>{
    pet.position.x=mix(x,xs[target],ease(t));
    pet.rotation.y=pi*t;pet.position.y=.36*arc(t);
   },()=>{
    if(++m.round===3){win('Three hidden bones found! A super nose.');return}
    m.hidden=null;s.refresh();
   });
  });
 }
 s.action('Hide bone',hide,true);s.action('Sniff',sniff);
}

function petschool({s,m,busy,sound,animate,win}){
 s.theme('garden');s.view(7.9,.45,1.07);
 s.tell('Watch the teacher on the left. Repeat the moves with your puppy.');
 for(const d of [-1,1]){
  s.cyl(null,d*1.45,.103,0,1.221,1.286,.197,d===1?blue:pine);
  s.cyl(null,d*1.45,.227,0,1.174,1.175,.09,cream);
  band(s,null,d*1.45,.278,0,1.068,d===1?sea:honey,.043);
  s.label(null,d===1?'Your pup':'Teacher',d*1.45,.54,1.449,1.53,.39);
  sprig(s,null,d*2.98,0,.778,rose);sprig(s,null,d*3.149,0,.421,honey);
 }
 const teacher=pooch(s,-1.45,.277,0,1.92),student=pooch(s,1.45,.277,0,1.92);
 // The teacher's party hat moves with every trick.
 s.cyl(teacher,0,1.93,.55,.02,.282,.525,purple,14);orb(s,teacher,0,2.215,.55,.08,honey);
 const words=['Hop','Spin','Bow'],dance=[[0,1],[2,0,2],[1,2,0,1]];
 const moves=dance[m.round];
 m.progress??=0;
 let watching=false;
 function cue(){
  s.note('Dance '+(m.round+1)+' of 3 • '+(watching?'Watch the teacher!':m.progress+' of '+moves.length+' moves • Your turn'));
 }
 function pose(p,i,done){
  sound(['fetch','brush','feed'][i]);
  animate(.966,t=>{
   if(i===0)p.position.y=.277+.693*arc(t);
   if(i===1)p.rotation.y=2*pi*ease(t);
   if(i===2)p.rotation.x=.583*arc(t);
  },()=>{
   p.rotation.set(0,0,0);p.position.y=.277;done();
  });
 }
 function show(j=0){
  if(busy())return;
  watching=true;
  if(j===moves.length){watching=false;cue();return}
  s.note('Watch • '+words[moves[j]]);
  pose(teacher,moves[j],()=>show(j+1));
 }
 function tryMove(i){
  if(busy()||watching)return;
  pose(student,i,()=>{
   if(i!==moves[m.progress]){s.note('Try a '+words[moves[m.progress]].toLowerCase()+' next.');return}
   sound('collect');m.progress++;
   if(m.progress!==moves.length){cue();return}
   m.progress=0;
   if(++m.round===dance.length)win('Your pup learned all three dances!');
   else s.refresh();
  });
 }
 words.forEach((word,i)=>s.action(word,()=>tryMove(i)));
 s.tap(teacher,()=>show(),'Show dance');s.action('Watch',()=>show(),true);
 watching=true;cue();animate(.793,()=>{},()=>show());
}

// Rotating planks connect a horizontal pair of islands, then two L-shaped routes.
// A bend starts by joining north and east. A quarter turn rotates both ends.
function rescuepaws({s,m,sound,busy,animate,win}){
 s.theme('beach');s.view(8.83,.875,.536);
 s.tell('Tap a bridge to turn it. Connect the puppy to the red house.');
 const routes=[
  [[-3,0],[-1.5,0],[0,0],[1.5,0],[3,0]],
  [[-3,1.5],[-1.5,1.5],[-1.5,0],[-1.5,-1.5],[0,-1.5],[1.5,-1.5],[3,-1.5]],
  [[-3,-1.5],[-1.5,-1.5],[0,-1.5],[0,0],[0,1.5],[1.5,1.5],[3,1.5]]
 ];
 const route=routes[m.round],last=route.length-1;
 const [x,z]=route[0],[X,Z]=route[last];
 s.box(null,0,.061,0,8.17,.121,5.84,0x3bb7d4,.048);
 for(let i=0;i<12;i++){
  const a=(i%2?1:-1)*(2.88+(i%3)*.41),b=Math.sin(i)*2.13;
  const g=s.group(null,a,.14,b);
  if(Math.hypot(a-x,b-z)<.91||Math.hypot(a-X,b-Z)<.91)continue;
  s.cyl(g,0,0,0,.199,.201,.036,pine,14);
  if(i%3===1)orb(s,g,0,.067,0,.089,rose);
 }
 for(const [a,b] of [route[0],route[last]]){
  s.cyl(null,a,.254,b,.706,.914,.364,wood,10);
  s.cyl(null,a,.431,b,.735,.754,.111,0x8fc94c,10);
 }
 const hut=s.group(null,X,.486,Z-.19);
 s.box(hut,0,.382,0,.858,.755,.669,sand,.056);
 for(const d of [-1,1])s.box(hut,d*.248,.842,0,.683,.108,.935,rose,.045).rotation.z=-d*.47;
 s.box(hut,0,.248,.339,.437,.548,.048,navy,.024);
 const pet=pooch(s,x,.489,z,1.09);
 const bridges=[];
 m.rot??=route.slice(1,-1).map((_,i)=>(i+m.round)%2);
 function direction([a,b],[c,d]){
  return c>a?1:c<a?3:d>b?2:0;
 }
 for(let i=1;i<last;i++){
  const [x,z]=route[i],g=s.group(null,x,.39,z);
  const a=direction(route[i],route[i-1]),b=direction(route[i],route[i+1]);
  const straight=Math.abs(a-b)===2;
  s.cyl(null,x,.223,z,.315,.397,.287,wood);
  for(const side of [0,straight?2:1]){
   const arm=s.group(g);arm.rotation.y=-side*pi/2;
   for(let k=0;k<4;k++)s.box(arm,0,0,-.0937-.1875*k,.604,.134,.182,k%2?sand:0xe5984b,.018);
   for(const d of [-1,1])s.box(arm,d*.264,.081,-.502,.043,.046,.486,cream,.018);
  }
  s.cyl(g,0,.082,0,.27,.281,.053,pine);paw(s,g,0,.109,.059,cream);
  g.rotation.y=-m.rot[i-1]*pi/2;
  bridges.push({g,a,b,straight});
  s.tap(g,()=>turn(i-1),'Bridge '+i);
 }
 function joined({a,b,straight},i){
  const r=m.rot[i],end=(r+(straight?2:1))%4;
  return (a===r&&b===end)||(b===r&&a===end);
 }
 function guide(){
  const count=bridges.filter(joined).length;
  s.note('Stream '+(m.round+1)+' of 3 • '+count+' of '+bridges.length+' bridges lined up');
 }
 guide();
 function turn(i){
  if(busy())return;
  const {g}=bridges[i],r=m.rot[i];
  sound('build');
  animate(.32,t=>{
   g.rotation.y=-(r+ease(t))*pi/2;g.position.y=.39+.206*arc(t);
  },()=>{
   m.rot[i]=(r+1)%4;guide();
  });
 }
 function cross(){
  if(busy())return;
  const gap=bridges.findIndex((b,i)=>!joined(b,i));
  if(gap>=0){
   const {g}=bridges[gap];
   s.note('Turn the bouncing bridge. Both ends must meet the path.');
   animate(.978,t=>g.position.y=.39+.228*Math.abs(Math.sin(3*pi*t)),()=>g.position.y=.39);
   return;
  }
  pet.userData.pose='run';sound('fetch');
  animate(2.49,t=>{
   const k=Math.min(last-1,Math.floor(t*last)),[a,b]=route[k],[c,d]=route[k+1],u=t*last-k;
   pet.position.set(mix(a,c,u),.49,mix(b,d,u));pet.rotation.y=Math.atan2(c-a,d-b);
  },()=>{
   pet.rotation.y=0;sound('collect');pet.userData.pose='happy';
   if(++m.round===routes.length){win('Three streams crossed! Everyone made it home.');return}
   m.rot=null;s.refresh();
  });
 }
 s.tap(pet,cross,'Send puppy');s.action('Cross',cross,true);
}
