// Action sports use the same stage, raycaster and animation loop as 3D lessons.
// No real-time deadlines, no lives. Each sport also works with just taps.
export const actions = [
 ['bowl','Boardwalk Bowling','Harbor Lanes','Knock down three racks of pins. Can you roll a strike?'],
 ['hoops','Rainbow Hoops','Sunset Court','Shoot the ball through three colorful baskets.'],
 ['putt','Pebble Golf','Clover Green','Putt around the river bend to reach the flag.'],
 ['skate','Skate Stars','Pine Halfpipe','Time your jumps and learn three skateboard tricks.'],
 ['hurdle','Garden Dash','Hedge Maze','Leap over hedges and duck under hanging vines.'],
 ['glide','Sky Glider','Cloud Summit','Pilot a glider through a course of golden rings.'],
 ['lava','Lava Leap','Firefly Cavern','Leap across stepping stones to rescue a stranded pup.'],
 ['balloons','Splash Cannon','Lagoon Fair','Launch water drops at floating balloons.'],
 ['snow','Powder Run','Snowdrop Ridge','Carve fresh tracks through the slalom gates.'],
 ['dive','Reef Rescue','Coral Cove','Guide a little submarine and free tangled sea creatures.']
].map(([id,title,place,description])=>({id,title,place,description}));

const cream=0xfff4d8, pine=0x116a61, navy=0x25385b, gold=0xffbd22, red=0xf14a47,
 blue=0x257bd1, mint=0x4fdbbd, grape=0x7c46af, pink=0xff7486, brown=0xa0502d;
const pi=Math.PI, mix=(a,b,t)=>a+(b-a)*t, ease=t=>t*(2-t), arc=t=>4*t*(1-t);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const hoop=(s,p,x,y,z,r,c,t=.03)=>{const o=s.ring(p,x,y,z,r,t,c);o.rotation.x=pi/2;return o};
const orb=(s,p,x,y,z,r,c)=>s.ball(p,x,y,z,r,r,r,c);
const dirt=(s,x,z,r,y)=>{const o=s.blob(null,x,z,r);o.position.y=y+.005;return o};
function flag(s,p,x,y,z,c){
 s.cyl(p,x,y+.53,z,.027,.027,1.06,cream);
 s.box(p,x+.19,y+.89,z,.4,.25,.045,c,.02);
 orb(s,p,x,y+1.08,z,.054,gold);
}

export function playAction(stage,id,api){
 const game={bowl,hoops,putt,skate,hurdle:run,glide:run,lava,balloons,snow:run,dive}[id];
 const meta=actions.find(a=>a.id===id);
 if(!meta)throw new Error('Unknown sport');
 playRound(stage,meta,api,game);
}

export function playRound(stage,{id,title,description},api,game){
 function start(){
  const m={id,round:0,steps:0};
  stage.draw(s=>{
   if(m.won){
    s.theme('village');s.view(5,.4,1);
    s.person(null,-.65,.124,0,'teal',1,'wave');s.pet(null,.67,.124,0,.9);
    s.cyl(null,0,.06,0,1.25,1.32,.12,gold);
    for(const d of [-1,1]){
     flag(s,null,d*1.48,0,-.5,d===1?blue:red);
     s.burst(d*.85,1.11,-.2);
    }
    s.tell(m.won);s.note('Rounds won • '+api.state[id]);
    s.action('Play again',start,true);s.action('More games',api.home);s.action('Town',api.exit);
    return;
   }
   // A portrait switch cancels the uncommitted animation, never the score.
   let motion=null;
   const ctx={s,m,sound:api.sound,
    busy:()=>!!motion||!!m.won,
    animate(duration,frame,finish){
     if(motion||m.won)return;
     let elapsed=0;
     motion=dt=>{
      elapsed+=dt;
      const t=Math.min(1,elapsed/(s.reduced?duration*.48:duration));
      frame(t);
      if(t===1){motion=null;finish()}
     };
    },
    win(message){
     if(m.won)return;
     m.won=message;
     api.state[id]=(api.state[id]||0)+1;
     api.save();api.win(id,message);s.refresh();
    }
   };
   game(ctx);
   s.listen?.(()=>api.say(title+'. '+description));
   s.action('More games',api.home);
   s.tick((_,dt)=>motion?.(dt));
  });
 }
 start();
}

function bowl({s,m,sound,busy,animate,win}){
 s.theme('harbor');s.view(8,.88,.42);
 s.tell('Tap a pin to roll. Clear three racks!');
 const fallen=m.fallen??=new Set();
 const score=()=>s.note('Rack '+(m.round+1)+' of 3 • '+(10-fallen.size)+' left • '+m.steps+(m.steps===1?' roll':' rolls'));
 score();
 for(let i=-5;i<=5;i++)s.box(null,i*.34,.08,0,.338,.16,5.85,[0xe3a25d,0xf4be72,0xffcf86][Math.abs(i)%3]);
 for(const d of [-1,1]){
  s.box(null,d*1.96,.16,0,.2,.31,6,pine,.07);
  s.box(null,d*1.97,.32,0,.045,.03,5.89,gold);
  s.person(null,d*2.59,0,0,d===1?'mia':'leo',.78,'wave');
  for(let i=0;i<4;i++)s.box(null,d*(.2+i*.31),.166,.35+i*.1,.08,.012,.08,navy).rotation.y=.78;
 }
 const ball=s.group(null,0,.5,2.17);
 orb(s,ball,0,0,0,.335,blue);
 for(const [x,z] of [[-.09,-.06],[.09,-.06],[0,.13]])orb(s,ball,x,.302,z,.052,navy);
 const shadow=dirt(s,0,2.17,.4,.16);
 const pins=[];
 for(let i=0;i<4;i++)for(let j=0;j<=i;j++){
  const x=(j-i/2)*.69,z=-.47-.57*i,p=s.group(null,x,.16,z);
  s.ball(p,0,.23,0,.2,.265,.2,cream);
  s.cyl(p,0,.47,0,.077,.152,.34,cream);
  s.cyl(p,0,.56,0,.099,.116,.108,red);
  orb(s,p,0,.717,0,.145,cream);
  const index=pins.length;
  pins.push({x,z,p,index});p.visible=!fallen.has(index);
  s.tap(p,()=>roll(index),'Pin '+(index+1));
 }
 function roll(index){
  if(busy()||fallen.has(index))return;
  const {x,z}=pins[index];
  const hit=pins.filter(p=>!fallen.has(p.index)&&p.z<=z+.1&&Math.abs(x-p.x)<.32+(z-p.z)*.64);
  sound('fetch');
  let impact=false;
  animate(1.18,t=>{
   const k=Math.min(1,t*1.7);
   ball.position.set(k*x,.5, mix(2.17,z,k));
   shadow.position.set(ball.position.x,.168,ball.position.z);
   ball.rotation.x=-k*13;
   if(t>.55&&!impact){impact=true;sound('build')}
   for(const p of hit){
    const a=clamp((t-.5-(z-p.z)*.06)*2.6,0,1);
    p.p.rotation.x=-1.54*a;
    p.p.position.set(p.x+(p.x-x)*a,.16+.4*arc(a),p.z-.5*a);
   }
  },()=>{
   const strike=fallen.size===0&&hit.length===10;
   for(const p of hit){p.p.visible=false;fallen.add(p.index)}
   m.steps++;score();ball.rotation.x=0;ball.position.set(0,.5,2.17);shadow.position.set(0,.166,2.17);
   if(fallen.size===10){
    m.round++;
    if(m.round===3){win('Thirty pins down in '+m.steps+' rolls!');return}
    sound('collect');fallen.clear();
    s.note((strike?'Strike! ':'Rack clear! ')+'Next up • Rack '+(m.round+1));
    for(const a of pins){a.p.visible=true;a.p.rotation.x=0}
    animate(.67,t=>{
     for(const a of pins)a.p.position.set(a.x,.16+.38*(1-ease(t)),a.z);
    },score);
   }
  });
 }
 s.drag(ball,(p,q)=>{
  if(busy())return;
  const nearest=pins.filter(a=>a.p.visible).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0];
  if(nearest)roll(pins.find(a=>a.p===p)?.index??nearest.index);
 });
}

function hoops({s,m,busy,sound,animate,win}){
 s.theme('village');s.view(8.5,.59,1.16);
 s.tell('Tap a hoop or drag the ball to it. Score in all three!');
 s.box(null,0,.046,0,6.95,.095,5.4,0x409891,.05);
 for(let i=-4;i<=4;i++)s.box(null,i*.75,.095,0,.744,.014,5.1,i%2?0xf7aa6c:0xfcb576);
 hoop(s,null,0,.11,1.6,.81,cream);
 const ball=s.group(null,0,.47,1.6);
 orb(s,ball,0,0,0,.352,0xff6d22);
 for(let i=0;i<3;i++)s.ring(ball,0,0,0,.352,.017,navy).rotation.y=i*pi/3;
 hoop(s,ball,0,0,0,.352,navy,.018);
 const done=m.done??=new Set();
 const rims=[-2.25,0,2.25].map((x,i)=>{
  const y=i===1?2.12:1.53;
  const g=s.group(null,x,y,-1.11);
  s.cyl(g,0,-y/2,-.82,.072,.12,y,navy);
  s.box(g,0,.28,-.66,1.7,1.05,.15,cream,.08);
  const border=s.box(g,0,.26,-.572,.91,.67,.028,done.has(i)?pine:[red,grape,blue][i]);
  s.box(g,0,.26,-.548,.73,.51,.025,cream);
  const net=s.group(g);
  hoop(s,net,0,0,0,.54,red,.06);hoop(s,net,0,-.52,0,.36,cream,.023);
  for(let j=0;j<10;j++){
   const a=j*pi/5;
   s.rod(net,.54*Math.cos(a),0,.54*Math.sin(a),.36*Math.cos(a+.44),-.52,.36*Math.sin(a+.44),.015,cream);
  }
  const badge=orb(s,g,0,.28,-.51,.155,gold);badge.visible=done.has(i);
  s.tap(g,()=>shoot(i),['Left hoop','Middle hoop','Right hoop'][i]);
  return {x,y,g,border,badge,net};
 });
 const score=()=>s.note(done.size+' of 3 • Aim for a hoop without a gold dot');
 score();
 function shoot(i){
  if(busy())return;
  if(i<0){ball.position.set(0,.47,1.6);s.note('Try dropping right on a basket.');return}
  const from=ball.position.x;
  const r=rims[i];sound('fetch');
  let landed=false;
  animate(1.25,t=>{
   const a=Math.min(1,t*1.31),b=Math.max(0,t-.76)/.24;
   ball.position.set(mix(from,r.x,a),mix(.47,r.y,a)+1.39*arc(a)-(r.y-.47)*b,-1.11*a+1.6*(1-a));
   ball.rotation.x=-9*t;
   r.net.scale.y=1+.27*arc(b);
   if(b>0&&!landed){landed=true;sound('collect')}
  },()=>{
   done.add(i);r.badge.visible=true;r.net.scale.y=1;
   ball.position.set(0,.47,1.6);score();
   if(done.size===3)win('Three baskets! A perfect rainbow.');
  });
 }
 s.drag(ball,p=>shoot(rims.findIndex(a=>a.g===p)),q=>{if(!busy())ball.position.x=clamp(q.x,-2.3,2.3)});
}

function putt({s,m,sound,busy,animate,win}){
 s.theme('garden');s.view(8.3,.94,.38);
 s.tell('Tap the grass to putt. Go around the pond to the red flag.');
 const pos=m.pos??={x:-2.5,z:1.34};
 const turf=s.group();
 for(let i=-4;i<=4;i++)s.box(turf,i*.72,.092,0,.722,.18,4.5,i%2?0x68c451:0x74ce54);
 for(const d of [-1,1]){
  s.box(null,d*3.29,.23,0,.15,.33,4.75,pine,.055);
  s.box(null,0,.23,d*2.3,6.63,.33,.17,pine,.05);
 }
 const pond=s.cyl(null,0,.2,0,1,1,.055,blue);pond.scale.z=1.21;
 for(let i=0;i<4;i++){
  const a=i*1.87;
  s.cyl(null,Math.cos(a)*.56,.245,Math.sin(a)*.63,.18,.18,.044,mint);
  if(i%2)orb(s,null,Math.cos(a)*.56,.315,Math.sin(a)*.63,.105,pink);
 }
 const hole=s.cyl(null,2.52,.21,-1.34,.31,.31,.053,navy);
 const pin=s.group(null,2.52,.22,-1.34);
 flag(s,pin,0,0,0,red);
 const ball=orb(s,null,pos.x,.34,pos.z,.165,cream);
 const shadow=dirt(s,pos.x,pos.z,.23,.183);
 const score=()=>s.note(m.steps+(m.steps===1?' putt':' putts')+' • Aim for the red flag');
 score();
 function hit(q){
  if(busy())return;
  const x=clamp(q.x,-3,3),z=clamp(q.z,-2.02,2.02);
  let blocked=false,goal=false;
  const end={...pos};
  for(let k=1;k<=100;k++){
   const X=mix(pos.x,x,k/100),Z=mix(pos.z,z,k/100);
   if(Math.hypot(X/1.16,Z/1.37)<=1){blocked=true;break}
   end.x=X;end.z=Z;
   if(Math.hypot(X-2.52,Z+1.34)<.31){goal=true;break}
  }
  sound('tap');
  animate(.86,t=>{
   ball.position.x=shadow.position.x=mix(pos.x,end.x,ease(t));
   ball.position.z=shadow.position.z=mix(pos.z,end.z,ease(t));
  },()=>{
   Object.assign(pos,end);m.steps++;score();
   if(blocked)s.note('The pond blocked your shot. Aim around it!');
   if(goal)win('In the cup in '+m.steps+' putts!');
  });
 }
 s.tap(turf,hit,'Putt across the green');s.drag(ball,(_,q)=>hit(q));
 for(const d of [-1,1]){
  const target=s.group(null,2.16*d,.202,1.73*d);
  hoop(s,target,0,0,0,.221,cream,.026);
  s.cyl(target,0,0,0,.183,.183,.03,mint);
  s.tap(target,()=>hit(target.position),d<0?'Upper stepping mark':'Lower stepping mark');
 }
 for(const o of [pin,hole])s.tap(o,()=>hit(pin.position),'Putt to the flag');
 s.action('Start over',()=>{if(!busy()){m.pos=null;m.steps=0;s.refresh()}});
}


function board(s,p,color){
 s.box(p,0,0,0,1.04,.092,.29,color,.046);
 for(const d of [-1,1]){
  s.box(p,d*.54,.025,0,.2,.092,.29,color,.041).rotation.z=d*.3;
  for(const side of [-1,1])s.rod(p,d*.37,-.084,side*.09,d*.37,-.084,side*.17,.075,navy);
 }
}

function skate({s,m,sound,busy,animate,win}){
 s.theme('forest');s.view(8.6,.47,1.47);
 s.tell('At the gold edges, tap a trick. Land all three!');
 const ramp=y=>.32+1.65*Math.pow(y/3.08,4);
 for(let i=-10;i<=10;i++){
  const x=i*.3,y=ramp(x),dy=(ramp(x+.15)-ramp(x-.15))/.3;
  const c=Math.abs(i)>6?gold:(i%2?0xf3a466:0xd88443);
  s.box(null,x,y-.052,0,.304*Math.hypot(1,dy),.12,2.8,c).rotation.z=Math.atan(dy);
  s.box(null,x,y*.48,0,.304,y*.95,2.76,navy);
 }
 for(const d of [-1,1]){
  s.rod(null,d*3.15,ramp(3.15),-1.46,d*3.15,ramp(3.15),1.46,.08,mint);
  s.person(null,d*2.34,0,1.87,d===1?'bella':'hana',.69,'wave');
 }
 const rider=s.group(),body=s.group(rider),deck=s.group(body);
 board(s,deck,pine);s.person(body,0,.076,0,'coral',.68);
 const tricks=['Spin','Flip','Kickflip'],learned=m.learned??=new Set();
 let x=0,tilt=0,clock=0;
 const score=()=>s.note(learned.size+' of 3 tricks learned');
 score();
 function ride(x){
  tilt=.67*Math.pow(x/2.72,3);
  rider.rotation.z=tilt;rider.position.set(x,ramp(x)+.17,0);
 }
 s.tick((_,dt)=>{
  if(busy())return;
  clock+=dt;
  x=s.reduced?2.33:Math.sin(clock*1.52)*2.72;
  ride(x);
 });
 const buttons=[];
 function trick(i){
  if(busy())return;
  if(Math.abs(x)<1.78&&!s.reduced){s.note('Wait until you reach either gold end.');return}
  const y=rider.position.y;
  sound('fetch');
  animate(1.06,t=>{
   rider.position.y=y+1.24*arc(t);
   if(i===0)body.rotation.y=t*2*pi;
   if(i===1)body.rotation.z=-Math.sign(x)*t*2*pi;
   if(i===2){deck.rotation.x=t*2*pi;deck.position.y=-.19*arc(t)}
  },()=>{
   learned.add(i);buttons[i].disabled=true;
   sound('collect');score();
   if(learned.size===3)win('A spin, a flip and a kickflip! You mastered the ramp.');
  });
 }
 for(let i=0;i<3;i++)buttons[i]=s.action(tricks[i],()=>trick(i),false,learned.has(i));
 s.tap(rider,()=>trick(tricks.findIndex((_,i)=>!learned.has(i))),'Next trick');
}

function plane(s,p){
 s.ball(p,0,0,0,.189,.15,.68,red);
 s.box(p,0,.055,0,1.83,.078,.32,gold,.037);
 s.box(p,0,.08,.47,.68,.083,.19,red,.037);
 s.box(p,0,.2,.435,.054,.32,.25,red,.034);
 s.ball(p,0,.133,-.16,.134,.126,.21,0x84dcff);
 for(const d of [-1,1])s.box(p,.8*d,.065,0,.111,.081,.33,red);
}

function run({s,m,busy,sound,win}){
 const flying=m.id==='glide',ski=m.id==='snow';
 const course=flying?[1,2,1,0,1,2,2,0,1]:[0,2,1,2,0,1,0,2];
 s.theme(flying?'space':ski?'ice':'orchard');
 s.view(8.1,flying?.55:.74,flying?1.18:.77);
 s.tell(flying?'Fly through four gold rings. Choose your height!':ski?'Steer through the flags to catch four snow crystals.':'Clear four obstacles! Jump hedges and slide under vines.');
 const xFor=i=>flying?0:(i-1)*1.72, yFor=i=>flying?.74+i*.99:.206;
 const track=s.group(),player=s.group();
 if(flying){
  // A high-altitude backdrop covers the stage floor and horizon.
  s.box(null,0,.123,0,24,.28,22,0x6cc2ed);
  s.box(null,0,3.04,-3.44,24,8,.21,0x69bdea);
  for(const side of [-1,1])for(let i=0;i<6;i++){
   const x=side*(2.33+i*.82),h=.62+.64*Math.sin(i*2.11+.44);
   s.ball(null,x,.182,-2.86,1.64,h+.218,.622,i%2?0x599fc1:0x4587b0);
   if(i%2)s.ball(null,x,.55+h,-2.96,1.13,.18,.437,cream);
  }
  plane(s,player);
  for(let i=0;i<9;i++){
   const x=(i%2?1:-1)*(1.86+Math.cos(i)*.54),y=.63+Math.sin(8*i)*.55,z=-3+i*.7;
   s.ball(null,x,y,z,.76,.36,.48,cream);s.ball(null,x+.37,y+.18,z,.42,.47,.49,cream);
  }
 }else{
  for(let i=-1;i<=1;i++)s.box(null,i*1.74,.073,0,1.738,.15,6.39,
    ski?(i%2?0xbbe2f8:0xeaf4fb):(i%2?0xe8bd78:0xebb875));
  for(const d of [-1,1])s.box(null,d*2.71,.23,0,.18,.25,6.39,ski?0xd3eeff:pine,.064);
  if(ski){board(s,player,red);player.rotation.y=.82}
  s.person(player,0,ski?.06:0,0,'teal',.79,ski?'idle':'walk').rotation.y=pi;
 }
 // Recycle the trees and markers as the course scrolls toward the player.
 const scenery=[];
 for(let i=0;i<12;i++){
  const g=s.group(null,(i%2?1:-1)*3.09,0,0);scenery.push(g);
  if(flying){s.ball(g,0,1.58,.37,.44,.38,.54,cream);s.ball(g,0,1.29,0,.52,.49,.54,cream)}
  else{
   s.cyl(g,0,.44,0,.078,.12,.88,brown);
   s.cyl(g,0,.88,0,.06,.49,.93,pine,9);
   s.cyl(g,0,1.18,0,.02,.34,.79,ski?cream:0x86bd32,9);
  }
 }
 let lane=1,x=0,y=yFor(1),distance=0,started=false,pose=null,poseTime=0;
 m.index??=0;
 const gates=[];
 for(let i=0;i<course.length;i++){
  const high=course[i]===2;
  const g=s.group(track,xFor(flying||ski?course[i]:1),yFor(course[i]),-3);
  if(flying){
   s.ring(g,0,0,0,1.08,.08,gold);
   for(let j=0;j<8;j++)orb(s,g,1.08*Math.cos(j*pi/4),1.08*Math.sin(j*pi/4),0,.092,cream);
  }else if(ski){
   for(const d of [-1,1])flag(s,g,d*.69,0,0,i%2?blue:red);
   const gem=s.box(g,0,.48,0,.29,.29,.29,blue,.04);gem.rotation.z=pi/4;
   s.tick(t=>{if(!s.reduced)gem.rotation.y=t*2});
  }else{
   const h=high?.91:.28;
   s.box(g,0,h,0,3.74,.42,.39,high?0x3a9555:0x75bc3e,.15);
   for(let j=-3;j<=3;j++)orb(s,g,j*.49,h+.047,.194,j%2?.098:.132,high?gold:pink);
   if(high)for(const d of [-1,1])s.cyl(g,d*1.97,.78,0,.09,.13,1.67,brown);
  }
  s.tap(g,()=>choose(flying||ski?course[i]:high?2:0),'Gate '+(i+1));
  gates.push(g);
 }
 const names=flying?['Low','Middle','High']:ski?['Left','Middle','Right']:['Jump','','Slide'];
 const cue=()=>s.note(m.steps+' cleared • '+(started?'Next • '+(flying||ski?names[course[m.index]]:course[m.index]===2?'Slide':'Jump'):'Tap a move to start'));
 cue();
 function choose(i){
  if(busy())return;
  lane=i;started=true;sound('step');
  if(!flying&&!ski){pose=i;poseTime=0}
  cue();
 }
 for(let i=0;i<names.length;i++)if(names[i])s.action(names[i],()=>choose(i),i===1);
 if(flying||ski)s.drag(player,(_,q)=>choose(flying?(q.z<-.5?2:q.z>.6?0:1):Math.round(clamp(1+q.x/1.72,0,2))));
 s.tick((_,dt)=>{
  if(busy())return;
  // A slower tap-per-gate mode for reduced motion.
  if(started)distance+=dt*(s.reduced?4.2:2.1);
  const u=Math.min(1,dt*8.5);
  x=mix(x,xFor(lane),u);y=mix(y,yFor(lane),u);
  for(let i=0;i<scenery.length;i++)scenery[i].position.z=((i>>1)*1.14+distance)%6.84-3.45;
  for(let i=0;i<gates.length;i++){
   const z=-2.84+(m.index-i)*4.14+distance;
   gates[i].position.z=z;gates[i].visible=i>=m.index&&z>=-3.22;
  }
  player.position.set(x,y,1.3);
  if(flying)player.rotation.x=(yFor(lane)-y)*.43;
  if(ski)player.rotation.z=(x-xFor(lane))*.24;
  if(!flying&&!ski&&pose!==null){
   // Hold the chosen jump while the next obstacle approaches, then land.
   poseTime=clamp((distance-2.6)/1.45,0,1);
   if(pose===0)player.position.y+=1.07*Math.sin(poseTime*pi*.5);
   else player.rotation.x=-poseTime*1.08;
  }
  if(distance<4.14)return;
  const target=course[m.index],pass=flying?Math.abs(y-yFor(target))<.56:ski?Math.abs(x-xFor(target))<.62:pose===(target===2?2:0);
  if(pass){m.steps++;sound('collect')}
  else{sound('retry');s.feedback('Missed that one. Keep going!')}
  m.index++;distance-=4.14;pose=null;player.rotation.x=0;
  if(s.reduced)started=false;
  if(m.index===course.length){
   if(m.steps>=4){win(m.steps+' of '+course.length+' on your run. Great finish!');return}
   m.index=0;started=false;m.steps=0;s.feedback('Try for four. Tap a move to start again.');
  }
  cue();
 });
}

function lava({s,m,busy,sound,animate,win}){
 s.theme('cave');s.view(8.47,.85,.47);
 s.tell('Jump to a nearby rock. Find a path to the puppy!');
 s.box(null,0,.035,0,7.31,.115,5.72,0xe34318,.05);
 for(let i=0;i<27;i++){
  const x=(i%7-3)*1.04+.12*Math.sin(i),z=((i/7|0)-1.5)*1.36;
  const glow=s.ball(null,x,.09,z,.59,.081,.4,i%2?0xff7923:0xfc9326);
  if(!s.reduced)s.tick(t=>glow.position.y=.095+Math.sin(t*2+i)*.046);
 }
 const grid=[[0,0],[0,1],[1,1],[2,1],[2,0],[3,0],[4,0],[2,2],[1,3],[2,3],[3,3],[4,3],[4,2]];
 m.stone??=0;
 const stones=grid.map(([col,row],i)=>{
  const x=(col-2)*1.33,z=(1.5-row)*1.25,y=.37+.145*(i%3),g=s.group(null,x,y,z);
  s.cyl(g,0,-y/2,0,.55,.63,y,navy,8);
  s.cyl(g,0,.017,0,.548,.56,.094,0x796890,8);
  const rim=hoop(s,g,0,.086,0,.46,mint,.036);
  s.tap(g,()=>jump(i),'Rock '+(i+1));return {x,y:y+.075,z,g,rim,col,row};
 });
 const goal=stones[11];s.pet(null,goal.x,goal.y,goal.z,.75);
 const start=stones[m.stone],kid=s.person(null,start.x,start.y,start.z,'teal',.56);
 function nearby(i){
  const a=stones[m.stone],b=stones[i];
  return Math.abs(b.col-a.col)+Math.abs(b.row-a.row)===1;
 }
 function mark(){for(let i=0;i<stones.length;i++)stones[i].rim.visible=nearby(i);s.note(m.steps+' jumps • Follow the mint rings')}
 mark();
 function jump(i){
  if(busy())return;
  if(!nearby(i)){s.note('Too far. Try a rock with a mint ring.');return}
  const a=stones[m.stone],b=stones[i];sound('fetch');
  kid.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);
  animate(.62,t=>kid.position.set(mix(a.x,b.x,t),mix(a.y,b.y,t)+arc(t)*.8,mix(a.z,b.z,t)),()=>{
   m.stone=i;m.steps++;mark();sound('step');
   if(i===11)win('You made it! The puppy is safe.');
  });
 }
}


function balloons({s,m,sound,busy,animate,win}){
 s.theme('beach');s.view(8.36,.46,1.55);
 s.tell('Tap the floating balloons to splash them with water.');
 const popped=m.popped??=new Set();
 const score=()=>s.note(popped.size+' of 8 balloons splashed');
 score();
 const base=s.group(null,0,.52,1.91);
 s.cyl(base,0,-.28,0,.65,.76,.44,pine);
 hoop(s,base,0,-.09,0,.6,cream,.06);
 const barrel=s.group(base);
 s.rod(barrel,0,0,0,0,0,-1,.254,red);s.ring(barrel,0,0,-1,.262,.052,gold);
 orb(s,base,0,0,0,.322,gold);
 const drop=orb(s,null,0,0,0,.218,0x299cdb);drop.visible=false;
 const spray=Array.from({length:9},(_,i)=>orb(s,null,0,0,0,i%2?.094:.06,i%2?mint:0x359cdf));
 spray.forEach(o=>o.visible=false);
 const colors=[red,gold,grape,pine,blue,pink,red,0xff8c18];
 colors.forEach((c,i)=>{
  const x=(i%4-1.5)*1.53,y=i<4?2.65:1.23,z=i<4?-1.7:-.65;
  const g=s.group(null,x,y,z);
  s.ball(g,0,0,0,.48,.54,.46,c);
  s.ball(g,-.16,.23,.376,.07,.13,.045,cream);
  s.cyl(g,0,-.56,0,.04,.095,.118,c);
  s.rod(g,0,-.58,0,.06,-.95,0,.015,cream);
  g.visible=!popped.has(i);
  if(!s.reduced)s.tick(t=>{
   if(busy())return;
   g.position.x=x+.32*Math.sin(t+i);
   g.position.y=y+.16*Math.sin(1.2*t+i);
  });
  s.tap(g,()=>{
   if(busy()||!g.visible)return;
   const {x,y,z}=g.position;
   const a=base.position;
   sound('water');drop.visible=true;
   barrel.lookAt(-x,a.y*2-y,a.z*2-z);
   animate(.78,t=>{
    const f=Math.min(1,t/.65),k=Math.max(0,t-.65)/.35;
    drop.position.set(x*f,mix(a.y,y,f)+arc(f)*.22,mix(a.z,z,f));
    if(t>=.65){
     g.visible=drop.visible=false;
     spray.forEach((o,j)=>{
      o.visible=true;o.position.set(x+.72*k*Math.sin(j*2.45),y+.74*k*Math.cos(j*2.45)-k*k*.4,z+.5*k);
     });
    }
   },()=>{
    spray.forEach(o=>o.visible=false);
    popped.add(i);score();sound('collect');
    if(popped.size===8)win('Eight splashes! The beach is sparkling.');
   });
  },'Balloon '+(i+1));
 });
}

function fish(s,g,c){
 s.ball(g,0,0,0,.4,.25,.22,c);
 s.ball(g,.39,.01,0,.128,.22,.081,c);
 s.ball(g,.058,.21,0,.154,.094,.083,c);
 s.ball(g,.052,-.082,.19,.125,.082,.053,gold);
 for(const d of [-1,1]){
  orb(s,g,-.215,.048,.165*d,.079,cream);
  orb(s,g,-.239,.063,.213*d,.037,navy);
 }
}

function dive({s,m,busy,sound,animate,win}){
 s.theme('harbor');s.view(8.85,.5,1.44);
 s.tell('Use your submarine to untangle the fish. Tap a net or drag the sub to it.');
 const freed=m.freed??=new Set();
 const score=()=>s.note(freed.size+' of 5 fish swimming free');
 score();
 const pos=m.pos??={x:0,y:1.52,z:.52};
 const sub=s.group(null,pos.x,pos.y,pos.z);
 s.ball(sub,0,0,0,.613,.34,.38,gold);
 s.ball(sub,0,.28,0,.29,.181,.21,gold);
 s.ring(sub,0,0,.34,.184,.036,navy);
 orb(s,sub,0,0,.317,.173,0x65ceee);
 s.rod(sub,0,.33,0,0,.598,0,.046,brown);s.rod(sub,0,.598,0,.18,.598,0,.046,brown);
 const screw=s.group(sub,-.68,0,0);
 s.rod(screw,0,-.238,0,0,.238,0,.043,red);s.rod(sub,-.69,0,0,-.49,0,0,.048,navy);
 if(!s.reduced)s.tick(t=>{screw.rotation.x=t*10});
 // Curved reef backdrop and sandy floor.
 s.box(null,0,1.33,-2.81,32,18,.25,0x077494);
 s.box(null,0,.031,3,32,.09,12,0x1fa2b8);
 for(const side of [-1,1]){
  for(let i=0;i<6;i++){
   const h=.46+i*.31;
   s.ball(null,side*(3.3+i*.18),.06,1.26-i*.42,.54,h,.61,i%2?0x0b6a78:0x216b89);
   s.ball(null,side*(3.2+i*.18),h,1.26-i*.42,.087,.7,.09,i%2?mint:0x5db39f).rotation.z=side*Math.sin(i*1.7)*.58;
  }
 }
 for(let i=-6;i<=6;i++){
  const x=i*.63,z=-1.82+Math.cos(i*4)*.29,h=.55+.39*Math.cos(i*4.6);
  s.ball(null,x,.044,z,.61,h,.58,i%2?0x177b91:0x328e91);
  for(let j=-1;j<=1;j++)s.ball(null,x+j*.18,h,z,.078,.39+j*.126,.092,i%2?pink:mint).rotation.z=-j*.37;
  s.ball(null,x,.08,1.74,.63,.18,.63,0xf3c889);
  if(i%3)orb(s,null,x,.25,1.7,.115,cream);
 }
 for(let i=0;i<16;i++){
  const b=s.ring(null,Math.sin(i*6.88)*3.32,.2*(i+1),-2,.047+.038*(i%3),.012,0x7dcfdd);
  if(!s.reduced)s.tick(t=>b.position.y=(t*.359+.249*i)%4);
 }
 const nets=[[-2.58,.84],[2.51,1.07],[0,2.99],[2.5,2.87],[-2.4,2.74]].map(([x,y],i)=>{
  const z=-.28,g=s.group(null,x,y,z),animal=s.group(g),net=s.group(g);
  fish(s,animal,[gold,red,mint,pink,0xff8031][i]);
  s.ring(net,0,0,.23,.53,.039,cream);
  for(let k=-1;k<=1;k++){
   const a=k*.235,b=Math.sqrt(.53**2-a*a);
   s.rod(net,a,-b,.24,a,b,.24,.013,cream);s.rod(net,-b,a,.24,b,a,.24,.013,cream);
  }
  net.visible=!freed.has(i);
  s.tap(g,()=>rescue(i),'Fish '+(i+1));
  s.tick(t=>{
   if(!s.reduced){
    animal.rotation.y=.34*Math.sin(4*t+i);
    if(!net.visible){animal.position.x=Math.sin(t*.99+i)*.66;animal.position.y=Math.cos(t*1.43+i)*.26}
   }
  });
  return {x,y,z,g,net};
 });
 function rescue(i){
  if(busy()||freed.has(i))return;
  const {x,y,net}=nets[i];
  const X=x===0?1.12:x-Math.sign(x)*1.08;
  sound('water');
  sub.rotation.y=X>=pos.x?0:pi;
  animate(1.03,t=>{
   sub.position.set(mix(pos.x,X,ease(t)),mix(pos.y,y,ease(t)),pos.z);
   net.rotation.z=clamp((t-.68)*3,0,1);
   net.scale.setScalar(1-clamp((t-.68)*3,0,1));
  },()=>{
   freed.add(i);pos.x=X;pos.y=y;net.visible=false;score();sound('collect');
   if(freed.size===5)win('All five fish are free! Thank you for helping the reef.');
  });
 }
 s.drag(sub,p=>{const i=nets.findIndex(n=>n.g===p);if(i>=0)rescue(i)});
}
