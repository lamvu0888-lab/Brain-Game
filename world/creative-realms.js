// Tiny playgrounds that share the original lesson renderer and sound bank.
import {ink,cream,rose,gold,teal,sky,purple,wood,leaf,traveler} from './maker-models.js';
export const creativeGames=[
 ['paper','Paper Pilots','Breezy Hill','Fold a glider, adjust its nose and fly through three hoops.'],
 ['waterpark','Splash Factory','Otter Falls','Steer the water, fill three pools and ride a waterslide.'],
 ['roboplay','Bumper Bots','Lunar Arena','Aim a spring robot and nudge all the pucks into the stars.'],
 ['band','Rainbow Rhythm','Echo Meadow','Play four drums, echo a pattern and save a beat of your own.'],
 ['theater','Puppet Premiere','Velvet Theater','Direct a tiny play. Choose scenes, actors and a happy ending.']
].map(([id,title,place,description])=>({id,title,place,description}));
export function playCreative(s,id,api){
 const game={paper,waterpark,roboplay,band,theater}[id];
 if(!game)throw new Error('Unknown playground');
 game(s,api);
}
const {sin,cos,PI,min,max,sqrt,hypot}=Math;
const bound=(n,lo=0,hi=1)=>min(hi,max(lo,n));
const colors=[rose,gold,teal,purple];
const flatRing=(s,g,x,y,z,r,w,c)=>{const o=s.ring(g,x,y,z,r,w,c);o.rotation.x=-PI/2;return o};
const again=(s,api,reset)=>{s.action('Again',reset,true);s.action('Inventors',api.home)};

// A simple side-view model. Nose angle changes the initial vertical velocity,
// while power controls horizontal speed. Hoops are sampled in distance space.
export function flight(nose,power,distance){
 const speed=2.5+power*.94,t=distance/speed;
 return {height:1.02+(1.39+.754*nose)*t-1.676*t*t,slope:Math.atan2((1.39+.754*nose)-3.352*t,speed),speed};
}
export const hoops=[[3.55,1.445],[4.81,2.124],[4.17,.609]];
function paper(s,api){
 let round=0,nose=0,power=1,color=0,done=false;
 function draw(){
  s.theme('village');s.view(8.04,.28,1.32);
  s.tell('Fly through the hoop. Match the dotted path to its center.');
  s.note('Hoop '+(round+1)+' / 3 • Nose '+['low','level','high'][nose]+' • Push '+(power+1));
  const [goal,h]=hoops[round],x0=-2.87;
  const gate=s.group(null,goal+x0,h,0);
  const ring=s.ring(gate,0,0,0,.534,.066,gold);ring.rotation.y=1.1;
  const band=s.ring(gate,0,0,0,.588,.027,rose);band.rotation.y=1.1;
  s.cyl(gate,0,-h*.5-.236,0,.047,.063,max(.001,h-.47),ink);
  s.cyl(gate,0,-h+.08,0,.289,.344,.16,teal);
  for(const d of [-1,1])s.ball(gate,.24*d,0,-.48*d,.078,.078,.078,cream);
  s.cyl(null,x0,.4,0,.227,.334,.82,wood);
  s.box(null,x0,.822,0,1.12,.113,.833,teal,.046);
  const glider=s.group(null,x0,1.02,0);
  // Two creased wings and a folded keel, each with a contrasting tip.
  function fold(points,color){
   const T=s.T,geom=new T.BufferGeometry();
   geom.setAttribute('position',new T.Float32BufferAttribute(points,3));geom.computeVertexNormals();
   const part=new T.Mesh(geom,new T.MeshStandardMaterial({color,side:T.DoubleSide}));
   part.castShadow=true;glider.add(part);
  }
  for(const z of [-1,1]){
   fold([.731,0,0,-.578,0,0,-.587,.126,z*.54],cream);
   fold([.731,.014,0,-.579,.131,z*.549,-.56,.091,z*.361],colors[color]);
  }
  fold([.73,0,0,-.59,0,0,-.517,-.255,0],colors[color]);
  glider.rotation.z=flight(nose,power,0).slope;
  let flying=false,distance=0,passed=false;
  const guide=s.group();
  for(let j=0;j<18;j++){
   const d=goal*(j+1)/18,y=flight(nose,power,d).height;
   if(y>.04)s.ball(guide,x0+d,y,0,.047,.047,.047,j%2?cream:teal);
  }
  function launch(){
   if(flying)return;
   flying=true;guide.visible=false;api.sound('step');
   s.note('Watch it glide!');
  }
  function choose(what){
   if(flying)return;
   if(what==='nose')nose=(nose+1)%3;
   if(what==='power')power=(power+1)%3;
   if(what==='paint')color=(color+1)%4;
   api.sound('tap');s.refresh();
  }
  s.tap(glider,launch,'Launch plane');s.tap(gate,()=>choose('nose'),'Change nose');
  s.action('Launch',launch,true);s.action('Nose',()=>choose('nose'));s.action('Push',()=>choose('power'));
  s.action('Paint',()=>choose('paint'));s.action('Inventors',api.home);
  s.tick((t,dt)=>{
   if(!flying||done)return;
   distance+=flight(nose,power,0).speed*dt*.722;
   const {height,slope}=flight(nose,power,distance);
   glider.position.set(x0+distance,max(.133,height),0);glider.rotation.z=slope;
   if(distance>=goal&&!passed&&Math.abs(flight(nose,power,goal).height-h)<.324){
    passed=true;api.sound('collect');s.burst(x0+goal,h,0);
    s.note('Right through the ring!');
   }
   if(distance>6.13||height<.132){
    if(passed){
     if(round===2){
      done=true;
      s.draw(()=>{
       s.tell('All three hoops!');s.note('Change the nose and push to steer your flight.');
       s.person(null,0,0,0,'hana',1,'cheer');s.pet(null,1.2,0,0,.84);
       s.burst(0,1.44,0);again(s,api,()=>paper(s,api));
      });
      api.win('paper','Three perfect flights!');
     }else{round++;nose=0;power=1;s.refresh()}
    }else{
     s.refresh();s.note(flight(nose,power,goal).height<h?'It flew too low. Lift the nose or push harder.':'Too high. Lower the nose or ease the push.');
     api.sound('retry');
    }
   }
  });
 }
 s.draw(draw);
}

export function pour(levels,target){
 const next=levels.slice();
 if(Number.isInteger(target)&&target>=0&&target<3)next[target]=min(2,next[target]+1);
 return next;
}
function waterpark(s,api){
 let levels=[0,0,0],lane=1,done=false;
 s.draw(()=>{
  s.theme('harbor');s.view(8.51,.544,1.26,-.136);
  s.tell('Tap a pool to aim. Send two splashes to each pool.');
  const score=()=>s.note('Red '+levels[0]+'/2  •  Gold '+levels[1]+'/2  •  Green '+levels[2]+'/2');
  score();
  s.box(null,0,.065,0,7.42,.146,4.64,sky,.071);
  s.box(null,0,2.46,-1.52,2.05,.291,1.154,wood,.06);
  for(const d of [-1,1])s.cyl(null,d*.813,1.28,-1.532,.122,.17,2.48,teal);
  const rider=s.person(null,.218,2.63,-1.59,'leo',.619);
  const water=[],ticks=[];
  let progress=-1;
  function chute(u,i){
   const a=u*u*(3-2*u);
   return [2.2*(i-1)*a,2.616-1.991*(1-cos(u*PI))*.5,-1.137+2.367*u];
  }
  function aim(i){
   if(progress>=0||done)return;
   lane=i;api.sound('tap');score();
  }
  for(let i=0;i<3;i++){
   const x=(i-1)*2.2;
   const pool=s.group(null,x,0,1.26);
   s.cyl(pool,0,.254,0,.922,.913,.274,colors[i]);
   flatRing(s,pool,0,.49,0,.878,.126,colors[i]);
   water[i]=s.cyl(pool,0,.377+levels[i]*.057,0,.806,.806,.048,0x269ecd);
   const highlight=flatRing(s,pool,0,.536,0,1.009,.041,cream);
   ticks.push(()=>highlight.visible=i===lane&&!done);
   for(let j=0;j<11;j++){
    const a=chute(j/11,i),b=chute((j+1)/11,i);
    s.rod(null,...a,...b,.167,colors[i]);
    s.rod(null,a[0],a[1]+.11,a[2],b[0],b[1]+.11,b[2],.111,cream);
   }
   for(let j=0;j<2;j++){
    const bead=s.ball(pool,(j-.5)*.374,.757,.523,.127,.127,.127,gold);
    ticks.push(()=>bead.visible=j<levels[i]);
   }
   s.tap(pool,()=>aim(i),'Aim at pool '+(i+1));
  }
  const marker=s.group();
  s.cyl(marker,0,.206,0,.16,.027,.286,cream);
  s.ball(marker,0,.382,0,.139,.164,.139,gold);
  const drop=s.ball(null,0,0,0,.201,.23,.201,0x219cea);
  function splash(){
   if(done||progress>=0)return;
   if(levels[lane]===2){s.note('That pool is full. Choose another one.');return}
   progress=0;api.sound('water');
  }
  s.tap(rider,splash,'Start splash');
  s.action('Splash',splash,true);s.action('Switch pool',()=>aim((lane+1)%3));s.action('Inventors',api.home);
  s.tick((t,dt)=>{
   ticks.forEach(f=>f());marker.position.set((lane-1)*2.2,1.12+(s.reduced?0:sin(t*4)*.068),1.36);
   marker.visible=progress<0&&!done;drop.visible=progress>=0&&!done;
   if(progress<0)return;
   progress=min(1,progress+dt*(done?.673:1.193));
   const [x,y,z]=chute(progress,lane);
   (done?rider:drop).position.set(x,y+(done?.19:.316),z);
   if(progress<1)return;
   progress=-1;api.sound('water');s.burst(x,y,z);
   if(done){api.win('waterpark','Splash! You filled the water park.');return}
   levels=pour(levels,lane);score();water[lane].position.y=.377+.057*levels[lane];
   if(levels.every(v=>v===2)){
    done=true;progress=0;s.tell('All pools are full. Here comes Leo!');
    s.action('Again',()=>waterpark(s,api),true);
   }else if(levels[lane]===2)lane=levels.findIndex(v=>v<2);
  });
 });
}

// Equal-mass disk impulses. Small fixed substeps keep a quick robot from
// passing through pucks when rendering runs at a low frame rate.
export function bump(disks,dt){
 const steps=max(1,Math.ceil(dt/.015)),h=dt/steps;
 let contact=false;
 for(let a=0;a<steps;a++){
  for(const p of disks){
   if(p.off)continue;
   p.x+=p.u*h;p.z+=p.v*h;
   p.u*=Math.exp(-1.72*h);p.v*=Math.exp(-1.72*h);
   if(hypot(p.x,p.z)>3.12)p.off=true;
  }
  for(let i=0;i<disks.length;i++)for(let j=i+1;j<disks.length;j++){
   const p=disks[i],q=disks[j];
   if(p.off||q.off)continue;
   const gap=hypot(q.x-p.x,q.z-p.z);
   if(gap>=.804||gap<.00001)continue;
   const nx=(q.x-p.x)/gap,nz=(q.z-p.z)/gap;
   const speed=(p.u-q.u)*nx+(p.v-q.v)*nz,split=(.805-gap)/2;
   p.x-=split*nx;p.z-=split*nz;q.x+=split*nx;q.z+=split*nz;
   if(speed>0){
    p.u-=nx*speed;p.v-=nz*speed;q.u+=nx*speed;q.v+=nz*speed;
    contact=true;
   }
  }
 }
 return contact;
}
function roboplay(s,api){
 s.draw(()=>{
  s.theme('space');s.view(8.74,.907,.36);
  s.tell('Tap a glowing puck to aim. Bump all three off the ring.');
  const disk=(x,z)=>({x,z,u:0,v:0});
  const disks=[disk(0,.41),disk(-1.77,-.652),disk(.62,-1.858),disk(1.794,.927)];
  s.cyl(null,0,.126,0,3.225,3.261,.329,ink,48);
  for(const r of [1.12,2.12,3.07])flatRing(s,null,0,.281,0,r,r>3?.052:.024,r>3?gold:teal);
  for(let j=0;j<24;j++)s.ball(null,3.136*sin(j*PI/12),.312,3.136*cos(j*PI/12),.068,.044,.068,cream);
  const robot=disks[0];
  let active=false,won=false,selected=1,prevNote='';
  function aim(i){
   if(active||won||disks[i].off)return;
   selected=i;api.sound('tap');
  }
  const models=disks.map((p,i)=>{
   const body=s.group(null,p.x,.329,p.z);
   s.cyl(body,0,.117,0,.38,.382,.241,i?colors[i-1]:sky,18);
   flatRing(s,body,0,.229,0,.336,.057,cream);
   if(!i){
    const bot=s.group(body,0,.463,0);traveler(s,bot,'robot');
   }else{
    s.ball(body,0,.266,0,.267,.136,.267,colors[i-1]);
    for(const d of [-1,1])s.ball(body,.103*d,.329,.177,.039,.066,.046,ink);
    s.tap(body,()=>aim(i),'Aim at puck '+i);
   }
   return body;
  });
  const marker=flatRing(s,null,0,.364,0,.521,.047,gold);
  const dots=Array.from({length:7},()=>s.ball(null,0,.47,0,.052,.052,.052,cream));
  function shoot(){
   if(active||won)return;
   const p=disks[selected],dx=p.x-robot.x,dz=p.z-robot.z;
   const speed=(hypot(dx,dz)+4.21)*1.78/hypot(dx,dz);
   robot.u=dx*speed;robot.v=dz*speed;active=true;api.sound('step');
  }
  function reset(){
   const points=[[0,.41],[0,0],[0,-1.14],[-1.22,.22],[1.22,.22],[0,1.46]];
   const [x,z]=points.find(([x,z])=>disks.slice(1).every(p=>p.off||hypot(p.x-x,p.z-z)>.85))||[0,0];
   Object.assign(robot,disk(x,z),{off:false});active=false;
  }
  s.tap(models[0],shoot,'Bump with robot');s.action('Bump',shoot,true);
  s.action('Aim',()=>{for(let j=1;j<=3;j++){
   const i=1+(selected-1+j)%3;
   if(!disks[i].off){aim(i);break}
  }});
  s.action('Center',()=>{if(!active&&!won)reset()});s.action('Inventors',api.home);
  s.tick((t,dt)=>{
   if(won)return;
   if(active&&bump(disks,dt))api.sound('build');
   disks.forEach((p,i)=>{
    const model=models[i];
    if(p.off&&i&&model.visible)s.burst(p.x,.419,p.z);
    model.visible=!p.off;model.position.set(p.x,.329,p.z);
   });
   const removed=disks.slice(1).filter(p=>p.off).length;
   const line=removed+' / 3 pucks • '+(removed===3?'Ring clear!':active?'Rolling…':'Tap Bump to launch.');
   if(prevNote!==line){s.note(line);prevNote=line}
   if(removed===3){
    won=true;s.action('Again',()=>roboplay(s,api),true);api.win('roboplay','You cleared the whole ring!');return;
   }
   if(active&&disks.every(p=>p.off||hypot(p.u,p.v)<.31)){
    active=false;if(robot.off)reset();
    if(disks[selected].off)selected=disks.findIndex((p,i)=>i&& !p.off);
   }
   const p=disks[selected],dx=p.x-robot.x,dz=p.z-robot.z;
   marker.visible=!active;marker.position.set(p.x,.36,p.z);
   models[0].rotation.y=Math.atan2(-dz,dx);
   dots.forEach((dot,i)=>{
    dot.visible=!active;
    dot.position.set(robot.x+dx*(i+1)/8,.47,robot.z+dz*(i+1)/8);
   });
  });
 });
}

// A visual memory game using the existing short foley cues. In free play
// the child supplies the sequence and can replay it on the four drum pads.
const drumNames=['Red','Gold','Green','Purple'];
const cues=['build','collect','water','tap'];
function band(s,api){
 let record=false,steps=Array.isArray(api.state.beats)?api.state.beats.filter(i=>Number.isInteger(i)&&i>=0&&i<4).slice(0,12):[];
 let round=0,won=false;
 s.draw(()=>{
  s.theme('garden');s.view(8.21,.516,.871);
  s.tell(record?'Tap the drums to record your own sound pattern.':'Watch the colors. Then tap the drums in order.');
  s.box(null,0,.159,0,7.14,.286,3.96,wood,.128);
  const drums=[],glows=[],sequence=[Math.floor(Math.random()*4)];
  // Distinct neighboring colors make each cue readable without audio.
  while(sequence.length<round+2)sequence.push((sequence.at(-1)+1+Math.floor(Math.random()*3))%4);
  let idx=0,queue=[],timer=0,locked=false;
  const describe=()=>s.note(record?(steps.map(i=>drumNames[i]).join(' • ')||'Up to 12 taps'):
    'Echo '+(round+1)+' / 3 • '+idx+' of '+sequence.length+' taps');
  function hit(i){
   api.sound(cues[i]);drums[i].position.y=.453;glows[i].visible=true;
  }
  function replay(){
   if(won&&!record)return;
   idx=0;queue=(record?steps:sequence).slice();timer=.34;locked=!!queue.length;
   if(locked)s.note('Watch and listen…');
   else describe();
  }
  function touch(i){
   if(locked||won&&!record)return;
   hit(i);
   if(record){
    if(steps.length<12){steps.push(i);api.state.beats=steps.slice();api.save();describe()}
    else s.note('Full! Listen back or clear your pattern.');
    return;
   }
   if(i!==sequence[idx]){
    s.note('Try that color again. Tap Show to see the pattern.');
    return;
   }
   idx++;describe();
   if(idx===sequence.length){
    if(round===2){
     won=true;s.note('Three patterns! Try your own with Record.');
     api.win('band','You echoed all three patterns!');
    }else{
     locked=true;round++;s.refresh();
    }
   }
  }
  drumNames.forEach((name,i)=>{
   const x=(i-1.5)*1.616,d=s.group(null,x,.31,.56);
   drums.push(d);
   s.person(null,x,.303,-.861,['hana','leo','oliver','bella'][i],.798);
   s.cyl(d,0,.326,0,.628,.558,.623,colors[i]);
   for(const y of [.073,.612])flatRing(s,d,0,y,0,.603,.052,gold);
   s.cyl(d,0,.661,0,.589,.571,.064,cream);
   for(let n=0;n<8;n++)s.rod(d,.561*sin(n*PI/4),.06,.561*cos(n*PI/4),.613*sin((n+1)*PI/4),.613,.613*cos((n+1)*PI/4),.021,cream);
   s.cyl(d,0,.701,0,.424,.424,.037,colors[i]);
   const glow=s.group(d);
   flatRing(s,glow,0,.751,0,.688,.083,gold);
   s.ball(glow,0,1.21,0,.278,.278,.278,colors[i]);
   glow.visible=false;glows.push(glow);
   s.tap(d,()=>touch(i),name+' drum');
  });
  s.tick((t,dt)=>{
   drums.forEach((d,i)=>{
    d.position.y=max(.31,d.position.y-dt*.373);
    if(d.position.y<=.31)glows[i].visible=false;
   });
   if(!locked)return;
   timer-=dt;if(timer>0)return;
   if(queue.length){
    const i=queue.shift();hit(i);timer=.76;s.note(drumNames[i]);
   }else{locked=false;describe()}
  });
  s.action(record?'Listen':'Show',replay,true);
  if(record){
   s.action('Clear',()=>{steps=[];api.state.beats=[];api.save();s.refresh()});
  }
  s.action(record?'Echo game':'Record',()=>{record=!record;won=false;round=0;s.refresh()});
  s.action('Inventors',api.home);
  if(record)describe();else replay();
 });
}

const places=['forest','space','beach'];
const cast=[['Mia','mia'],['Leo','leo'],['Hana','hana']];
export function scriptFor({place,hero,ending}){
 const name=cast[hero][0],where=['in the woods','on the moon','by the sea'][place];
 return [
  'One day '+where+', '+name+' heard a tiny sound. A puppy had lost its ball!',
  name+' looked '+['under the ferns','behind a moon rock','inside a shell'][place]+'. There it was! But the ball rolled away.',
  [name+' ran to catch it. The puppy wagged its tail and they played fetch all day.',
   name+' and the puppy turned the chase into a happy dance. Even the ball bounced along!',
   'The puppy caught the ball and brought it to '+name+'. They curled up for a nap together.'][ending]
 ];
}
function theater(s,api){
 const saved=api.state.playbill||{},settings={place:0,hero:0,ending:0};
 for(const key of Object.keys(settings))if([0,1,2].includes(saved[key]))settings[key]=saved[key];
 let act=-1,finished=false;
 function select(key){
  settings[key]=(settings[key]+1)%3;
  api.state.playbill={...settings};api.save();api.sound('tap');s.refresh();
 }
 function next(){
  act++;api.sound('door');
  s.refresh();
  api.say(scriptFor(settings)[act]);
 }
 s.draw(()=>{
  const {place,hero,ending}=settings;
  s.theme(places[place]);s.view(8.33,.246,1.61);
  const story=scriptFor(settings);
  const block=s.group();
  s.box(block,0,.134,0,7.513,.336,3.268,wood,.124);
  for(let i=0;i<12;i++)s.box(block,(i-5.5)*.611,.31,0,.596,.059,3.09,0xe4924a,.023);
  s.box(block,0,3.61,-.42,7.517,.297,.264,wood,.075);
  for(let i=0;i<8;i++)s.ball(block,(i-3.5)*.914,3.504,-.42,.563,.394,.257,rose);
  for(const d of [-1,1]){
   s.box(block,d*3.461,1.872,-.42,.24,3.43,.236,wood);
   for(let i=0;i<4;i++){
    const r=s.cyl(block,d*(3.464-i*.184),1.968,-.232,.195,.129,3.229,i%2?rose:0xb32652,12);
    r.rotation.z=d*i*.056;
   }
   s.box(block,d*3.27,1.371,-.232,.758,.142,.404,gold,.066);
   for(let j=0;j<3;j++)s.ball(block,d*(2.967+j*.238),3.619,-.125,.069,.07,.075,gold);
  }
  for(let i=0;i<9;i++)s.ball(block,(i-4)*.759,.228,1.67,.079,.079,.079,gold);
  const friend=s.person(block,-1.43,.334,.041,cast[hero][1],1.193,act===1?'walk':'idle');
  const dog=s.pet(block,1.597,.35,.076,1.084);
  const ball=s.group(block,.641,.582,.622);
  s.ball(ball,0,0,0,.236,.236,.236,rose);
  s.ring(ball,0,0,0,.217,.036,gold).rotation.x=.616;
  const scene=s.group(block,0,0,-.938);
  if(place===0){
   for(const x of [-2.228,2.228]){
    s.cyl(scene,x,1.12,0,.138,.21,1.54,wood);
    s.ball(scene,x,2.012,0,.57,.66,.422,leaf);
    s.ball(scene,x-.316,1.858,.139,.394,.411,.334,teal);
   }
  }else if(place===1){
   s.ball(scene,1.364,2.41,0,.57,.582,.593,gold);
   s.ring(scene,1.364,2.41,0,.799,.072,cream).rotation.x=1.22;
   s.ball(scene,-2.19,.722,0,.573,.502,.536,0x8276a4);
  }else{
   for(const d of [-1,1])for(let i=0;i<5;i++){
    s.ball(scene,d*2.117+(i-2)*.189,.66,0,.212,.43,.235,i%2?cream:0xfa9a91).rotation.z=-(i-2)*.316;
   }
  }
  let triggered=false;
  if(act<0){
   s.tell('Choose your setting, star and ending. Put on a show!');
   s.note(['Woods','Moon','Beach'][place]+' • '+cast[hero][0]+' • '+['Fetch','Dance','Nap'][ending]);
   s.action('Curtain up',next,true);
   for(const [key,label,toy] of [['place','Setting',scene],['hero','Star',friend],['ending','Ending',dog]]){
    s.tap(toy,()=>select(key),'Choose '+label.toLowerCase());s.action(label,()=>select(key));
   }
  }else{
   s.tell(story[act]);s.note('Scene '+(act+1)+' of 3 • '+['Tap the puppy.','Tap the ball.','Tap your star.'][act]);
   const cue=()=>{
    if(triggered)return;
    triggered=true;
    api.sound(['fetch','tap','collect'][act]);
    if(act<2){s.note('Ready for the next scene.');s.action('Next scene',next,true)}
    else if(!finished){
     finished=true;s.burst(0,1.19,.3);api.win('theater','What a show! Your puppy play is saved.');
     s.action('Play again',()=>{act=-1;finished=false;s.refresh()},true);
    }
   };
   const target=[dog,ball,friend][act];
   s.tap(target,cue,'Act out scene '+(act+1));
   s.action(['Bark','Roll','Finale'][act],cue);
   s.action('Read it',()=>api.say(story[act]));
   s.action('Direct',()=>{act=-1;finished=false;s.refresh()});
  }
  s.action('Inventors',api.home);
  let elapsed=0;
  s.tick((t,dt)=>{
   if(!triggered)return;
   elapsed+=dt;
   if(act===0)dog.position.y=.347+Math.abs(sin(min(PI*2,elapsed*6)))*.371;
   if(act===1){
    const q=min(1,elapsed/1.64);
    ball.position.x=.641-3.096*q;ball.rotation.z=q*10;friend.position.x=-1.43+.824*q;
   }
   if(act===2){
    if(ending===0){
     ball.position.x=1.89*cos(elapsed*1.818);ball.position.y=.593+.671*Math.abs(sin(elapsed*1.818));
     dog.position.x=1.392*cos(elapsed*1.818-.47);dog.position.z=.921;
    }else if(ending===1){
     friend.rotation.y=.812*sin(elapsed*4);dog.rotation.y=-friend.rotation.y;
     dog.position.y=.35+.321*Math.abs(sin(elapsed*5));ball.position.y=.576+.911*Math.abs(cos(elapsed*4));
    }else{
     const q=min(1,elapsed/1.258);dog.position.x=1.597-2.103*q;
     ball.position.x=.641-1.454*q;dog.rotation.z=-q*1.48;dog.position.y=.35+q*.162;
    }
   }
  });
 });
}
