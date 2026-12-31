// Five short outdoors adventures. Only completed movements are saved, so
// turning the device during a jump or a drag returns to a safe starting point.
import {tree} from './transport-art.js';

export const wildGames=[
 ['safari','Wildlife Safari','Fernwood Meadow','Find four animals by their clues and take a photo of each.'],
 ['rafting','River Raft','Ripple Rapids','Paddle through the gold buoys and steer around rocks.'],
 ['horseback','Pony Show','Willow Stables','Ride a pony over fences, flowers and the water jump.'],
 ['climbing','Summit Scramble','Sunset Crag','Find a path up the climbing wall and plant your flag.'],
 ['camping','Starlight Camp','Pine Glade','Build a tent, make a bed and light the campsite.']
].map(([id,title,place,description])=>({id,title,place,description}));

const honey=0xffbb25,cream=0xfff0ca,moss=0x479a4b,mint=0x18b59c,sky=0x38a5d8,
 coral=0xf24f38,plum=0x694b96,ink=0x25344b,oak=0x854527,straw=0xffbe72;
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),mix=(a,b,p)=>a+(b-a)*p;
const hoop=(s,parent,x,y,z,r,col,t=.045)=>{
 const obj=s.ring(parent,x,y,z,r,t,col);obj.rotation.x=Math.PI/2;return obj;
};
const jump=t=>4*t*(1-t);
const ease=t=>t*t*(3-2*t);
const games={safari,rafting,horseback,climbing,camping};

export function playWild(stage,id,api){
 const info=wildGames.find(game=>game.id===id);
 if(!info)throw new RangeError('Unknown outdoor game');
 const saved=api.state.trails??={};
 let progress=saved[id]||{step:0},victory='';
 function play(s){
  if(victory){
   if(id==='camping'){
    camping({s,step:4,api});
   }else if(id==='safari'){
    s.theme('forest');s.view(7.98,.524,.57,0);
    for(let i=0;i<4;i++){
     const slot=s.group(null,(i-1.5)*1.741,0,0);
     s.box(slot,0,.503,-.386,1.609,2.31,.136,cream,.081);
     s.box(slot,0,.619,-.287,1.419,1.824,.063,[0x9fdbeb,0x84c75b,0xf59581,0xb499eb][i],.039);
     animal(s,slot,0,0,i);
     s.label(slot,['Fox','Rabbit','Bear','Owl'][i],0,.048,.632,1.39,.38);
    }
   }else{
   s.theme('forest');s.view(5.24,.583,1);
   s.person(null,-.54,.13,0,'teal',1.12,'happy');
   s.pet(null,.71,.13,0,1.031);
   s.cyl(null,0,.072,0,1.58,1.69,.144,0xb37a44);
   s.cyl(null,0,.151,0,1.58,1.58,.043,moss);
   }
   s.tell(victory);s.note('Trail complete');
   s.action('Play again',()=>{progress={step:0};victory='';s.refresh()},true);
   s.action('More games',api.home);s.action('Town',api.exit);
   s.burst(0,1.38,0);return;
  }
  let motion;
  function animate(duration,update,finish){
   if(motion)return;
   let t=0;
   motion=dt=>{
    t=Math.min(1,t+dt/(s.reduced?duration*.57:duration));
    update(t);
    if(t===1){motion=null;finish()}
   };
  }
  function go(extra={},final=''){
   if(victory)return;
   if(final){victory=final;delete saved[id]}
   else{progress={...progress,...extra,step:progress.step+1};saved[id]=progress}
   api.save();
   if(final)api.win(id,victory);
   else api.sound('collect');
   s.refresh();
  }
  games[id]({s,api,go,animate,busy:()=>!!motion,...progress});
  s.action('More games',api.home);
  s.tick((_,dt)=>motion?.(dt));
 }
 stage.draw(play);
 api.say(info.description);
}

// Hand-built plush animal shapes with independent heads and wings.
function animal(s,p,x,z,i){
 const g=s.group(p,x,0,z),head=s.group(g,0,.692,.116);
 const fur=[0xff8338,0xe6e0d8,0x78412f,0xf1a530][i];
 const feet=i===3?0xc37420:fur;
 s.blob(g,0,0,.628,.244);
 s.ball(g,0,.367,0,.327,.381,.314,fur);
 s.ball(g,0,.347,.212,.268,.307,.141,cream);
 s.ball(head,0,0,0,.378,.318,.311,fur);
 for(const k of [-1,1]){
  s.ball(g,.198*k,.108,.138,.15,.118,.197,feet);
  s.ball(g,.291*k,.388,.021,.116,.212,.128,fur).rotation.z=k*.31;
  if(i===0||i===3){
   s.cyl(head,.223*k,.262,0,.022,.134,.289,fur,9).rotation.z=-k*.305;
  }else{
   const h=i===1?.321:.147;
   s.ball(head,.192*k,.262+h*.47,0,.14,h,.105,fur).rotation.z=-k*.226;
   s.ball(head,.192*k,.262+h*.47,.06,.081,h*.77,.059,0xe69379).rotation.z=-k*.226;
  }
  const eye=i===3?.092:.057;
  if(i===3)s.ball(head,k*.146,.045,.26,.161,.164,.075,cream);
  s.ball(head,k*.145,.04,i===3?.336:.292,.055,eye,.043,ink);
  s.ball(head,k*.145+.016,.066,i===3?.374:.33,.018,.021,.014,0xffffff);
 }
 s.ball(head,0,-.085,.281,.142,.105,.077,i===3?0xfc7139:cream);
 if(i!==3)s.ball(head,0,-.052,.36,.053,.036,.026,i===1?0xe48585:ink);
 if(i===0){
  s.ball(g,-.381,.378,-.061,.199,.384,.169,fur).rotation.z=.727;
  s.ball(g,-.565,.573,-.061,.163,.172,.151,cream);
 }
 return {g,head};
}
function safari({s,step,go,animate,busy,api}){
 s.theme('forest');s.view(7.96,.57,.61,0);
 const names=['Fox','Rabbit','Bear','Owl'],order=[1,3,0,2],goal=order[step];
 const clues=['an orange tail with a cream tip','two long ears','round brown ears','a beak and big round eyes'];
 s.tell('Find '+clues[goal]+'. Tap an animal to focus.');
 s.note(step+' of 4 photos');
 const stage=s.group(null),animals=[],spots=[[-2.08,1.41],[2.34,-1.33],[-1.62,-1.372],[1.181,1.441]];
 for(const [x,z,r] of [[-3.38,-1.02,1.71],[.34,-1.89,2.18],[3.23,.84,1.47],[-.487,.64,1.374]])tree(s,stage,x,z,r);
 for(let i=0;i<4;i++){
  const [x,z]=spots[i],a=animal(s,stage,x,z,i);
  animals.push(a);
  if(i===3){
   s.cyl(stage,x,.321,z,.369,.492,.642,oak,10);
   s.cyl(stage,x,.649,z,.377,.367,.032,straw,10);
   a.g.position.y=.66;
  }
  if(order.indexOf(i)<step)hoop(s,a.g,0,.039,0,.573,mint);
  for(let n=0;n<4;n++){
   const k=n%2?1:-1;
   const b=s.group(stage,x+k*(.452+.124*n),0,z+.237);
   s.ball(b,0,.113,0,.269,.161+n*.048,.218,n%2?0x72b83a:moss);
   s.ball(b,.066,.276+n*.037,.014,.069,.074,.058,n%2?0xf7928c:honey);
  }
  if(!s.reduced)s.tick(t=>a.head.rotation.y=.32*Math.sin(1.92*t+i*2.18));
  s.tap(a.g,()=>focus(i),names[i]);
 }
 const frame=s.group(null);
 for(let i=0;i<4;i++){
  const x=i%2?1:-1,y=i<2?1:-1;
  s.box(frame,.49*x,.685*y,0,.276,.059,.063,cream);
  s.box(frame,.621*x,.586*y,0,.056,.258,.063,cream);
 }
 let subject=-1;frame.visible=false;
 const shutter=s.action('Take photo',take,true,true);
 function focus(i){
  if(busy())return;
  const a=animals[i].g;
  subject=i;frame.visible=true;shutter.disabled=false;
  frame.position.copy(a.position);frame.position.y+=.73;frame.position.z+=.257;
  frame.rotation.x=-.427;
  api.sound('tap');s.note('In focus • '+names[i]);
 }
 function take(){
  if(busy()||subject<0)return;
  if(subject!==goal){
   s.feedback('That’s the '+names[subject].toLowerCase()+'. Look for '+clues[goal]+'.');
   return;
  }
  api.sound('collect');
  const a=animals[subject].g;
  s.burst(a.position.x,a.position.y+.64,a.position.z);
  animate(.612,t=>{frame.scale.setScalar(1-jump(t)*.141);a.scale.setScalar(1+jump(t)*.211)},
   ()=>go({},step===3?'Four forest portraits! Your album is complete.':''));
 }
 s.action('Look around',()=>focus((subject+1)%4));
}
function rafting({s,step,go,animate,busy,api,lane=1}){
 s.theme('forest');s.view(8.31,.906,.324,-.11);
 const safe=[0,2,1,0,1,2],names=['Left','Middle','Right'],x=i=>(i-1)*1.832;
 s.tell('Paddle to the gold ring. Watch out for rocks!');
 s.note(step+' of '+safe.length+' rapids');
 const river=s.group(null);
 s.box(null,0,.032,0,5.87,.116,6.401,0x229dc4,.037);
 for(let i=0;i<28;i++){
  const mark=s.box(null,Math.sin(i*74+.75)*2.697,.098,(i%14)*.41-2.85,.038,.013,.117+.073*(i%4),i%3?0x97e3ec:0x137ca8);
  if(!s.reduced)s.tick(t=>mark.position.z=((i%14)*.41+t*1.82)%5.78-2.89);
 }
 for(const k of [-1,1])for(let i=0;i<9;i++){
  s.ball(null,3.208*k,.025,(i-4)*.793,.472,.264+i%3*.098,.551,i%2?0x80605b:0xb89471);
  if(i%3===0)tree(s,null,3.377*k,(i-4)*.773,1.317);
 }
 const boat=s.group(null,x(lane),.177,1.572);
 const float=hoop(s,boat,0,.111,0,.583,coral,.163);float.scale.y=1.329;
 s.ball(boat,0,.05,0,.531,.095,.791,0xfb9b15);
 s.box(boat,0,.186,0,1.075,.087,.246,oak,.03);
 s.person(boat,0,.183,0,'teal',.672,'sit').rotation.y=Math.PI;
 const oar=s.group(boat,0,.603,0);
 s.rod(oar,-.914,0,0,.914,0,0,.038,cream);
 for(const n of [-1,1])s.box(oar,n*.984,0,0,.39,.177,.076,honey,.037);
 for(let i=0;i<3;i++){
  const g=s.group(river,x(i),.09,-1.423);
  if(i===safe[step]){
   hoop(s,g,0,.119,0,.479,honey,.089);
   for(const k of [-1,1]){
    s.cyl(g,k*.74,.207,0,.082,.172,.419,coral);
    s.cyl(g,k*.74,.243,0,.122,.145,.095,cream);
   }
  }else{
   s.ball(g,0,.201,0,.617,.462,.428,0x726974);
   s.ball(g,.286,.143,.172,.377,.298,.334,0x9d9392);
  }
  s.tap(g,()=>paddle(i),'Paddle '+names[i]);
  s.action(names[i],()=>paddle(i));
 }
 s.drag(boat,(_,v)=>paddle(clamp(Math.round(v.x/1.832)+1,0,2)));
 function paddle(i){
  if(busy())return;
  const success=i===safe[step];
  api.sound('water');
  animate(1.18,t=>{
   const p=success?ease(t):jump(t)*.574;
   boat.position.x=mix(x(lane),x(i),clamp(p*1.872,0,1));
   boat.position.y=.177+.058*Math.sin(Math.PI*4*t);
   boat.rotation.z=.145*jump(t)*(lane-i);
   river.position.z=4.565*p;
   oar.rotation.z=.732*Math.sin(t*Math.PI*4);
  },()=>{
   if(success)go({lane:i},step===safe.length-1?'You paddled safely through all six rapids!':'');
   else s.feedback('Rock ahead! Choose a lane with a gold ring.');
  });
 }
}
function pony(s,g){
 const brown=0xac542b,hoof=0x462c35,legs=[];
 s.ball(g,0,.636,0,.562,.32,.262,brown);
 s.ball(g,0,.741,0,.371,.262,.283,sky);
 s.ball(g,.371,.931,0,.228,.428,.226,brown).rotation.z=-.419;
 s.ball(g,.626,1.172,0,.339,.281,.245,brown);
 s.ball(g,.856,1.063,0,.217,.171,.208,straw);
 for(const k of [-1,1]){
  s.cyl(g,.476,1.448,k*.142,.011,.089,.303,brown).rotation.z=.326;
  s.ball(g,.711,1.228,.227*k,.047,.071,.041,ink);
  s.ball(g,.723,1.262,.259*k,.016,.019,.016,cream);
  s.ball(g,.987,1.087,.146*k,.03,.027,.02,hoof);
  for(const j of [-1,1]){
   const leg=s.group(g,.288*j,.591,.149*k);
   s.cyl(leg,0,-.214,0,.093,.069,.44,brown);
   s.cyl(leg,0,-.503,0,.086,.105,.153,hoof);
   legs.push(leg);
  }
 }
 for(let i=0;i<4;i++)s.ball(g,.252+.073*i,1.013+.096*i,0,.147,.128,.153,hoof);
 s.ball(g,-.561,.539,0,.118,.32,.135,hoof).rotation.z=-.427;
 s.person(g,-.095,.797,0,'teal',.67,'sit').rotation.y=Math.PI/2;
 return legs;
}
function horseback({s,step,go,busy,api,animate}){
 s.theme('orchard');s.view(8.08,.329,1.182,.092);
 const jumps=[0,2,1,2,0],names=['Hop','High jump','Long jump'];
 const kind=jumps[step];
 const prompts=['Hop over the flowers.','Leap over the tall fence.','Stretch across the stream.'];
 s.tell(prompts[kind]);s.note(step+' of 5 jumps');
 const arena=s.group(null);
 s.box(null,0,.017,0,8,.046,2.313,0xdfa255,.019);
 for(let i=0;i<7;i++){
  s.cyl(null,-3.342+i*1.112,.558,-1.545,.067,.102,1.116,oak);
  s.ball(null,-3.342+i*1.112,1.081,-1.545,.118,.114,.114,honey);
 }
 for(const y of [.28,.87])s.box(null,0,y,-1.542,6.864,.119,.111,straw);
 const rider=s.group(null,-2.37,.049,.03),legs=pony(s,rider);
 if(kind===0)for(let i=0;i<6;i++){
  s.cyl(arena,0,.172,(i-2.5)*.244,.033,.028,.301,moss);
  s.ball(arena,0,.322,(i-2.5)*.244,.133,.129,.133,i%2?honey:coral);
 }
 if(kind===1){
  for(const k of [-1,1]){
   s.box(arena,0,.624,k*.649,.133,1.208,.14,cream);
   s.ball(arena,0,1.244,k*.649,.136,.133,.132,coral);
  }
  for(const h of [.362,.89])s.box(arena,0,h,0,.141,.149,1.396,h<.6?cream:coral);
 }
 if(kind===2){
  s.box(arena,0,.066,0,2.19,.054,2.431,sky);
  for(let i=0;i<8;i++)s.box(arena,Math.cos(i*2.81)*.829,.096,i*.25-.948,.052,.009,.168,0x9bfcff);
 }
 let selected=0;
 const ring=hoop(s,null,0,.14,.05,.321,honey);
 const heights=[.741,1.336,.86],spans=[1.767,1.74,3.648];
 function jumpWith(i){
  if(busy())return;
  selected=i;
  const clears=kind===0||kind===1&&heights[i]>1||kind===2&&spans[i]>3;
  api.sound('step');
  animate(1.71,t=>{
   const u=clears?t:jump(t)*.268,x=mix(-2.37,2.37,u);
   const v=clamp(.5+x/spans[selected],0,1);
   rider.position.x=x;rider.position.y=.049+jump(v)*heights[selected];
   rider.rotation.z=.186*Math.sin(2*Math.PI*v);
   legs.forEach((leg,k)=>leg.rotation.z=.479*Math.sin(Math.PI*(12*t+k)));
   ring.visible=!clears;
  },()=>{
   if(clears)go({},step===4?'Five clean jumps! Your pony earns a ribbon.':'');
   else s.feedback(kind===1?'Try a higher leap.':'Try a longer leap.');
  });
 }
 names.forEach((name,i)=>s.action(name,()=>jumpWith(i)));
 s.tap(rider,()=>jumpWith(kind),'Ride over obstacle');
 s.drag(rider,(_,v)=>jumpWith(v.x>1.12?2:v.x>-.331?1:0));
}
function climbing({s,step,go,busy,api,animate,lane=1}){
 s.theme('forest');s.view(8.61,.219,2.297,0);
 s.tell('Climb one row at a time. Use a green grip within reach.');
 s.note(step+' of 6 rows');
 const wall=s.group(null,0,0,-.55),columns=['Left','Center','Right'];
 const green=[[0,2],[1],[0,2],[0,2],[1],[0,1,2]];
 const x=i=>(i-1)*1.596,y=i=>.15+i*.649;
 s.box(wall,0,2.204,0,5.388,4.477,.74,0xc5885b,.174);
 for(let i=0;i<7;i++){
  s.box(wall,0,.28+i*.617,.343,5.252,.565,.102,i%2?0xf2af6f:0xec9b69,.047);
  for(const k of [-1,1])s.ball(wall,k*2.459,.286+i*.616,.408,.059,.066,.041,ink);
 }
 for(const k of [-1,1])tree(s,null,k*3.341,-.612,k<0?2.041:1.78);
 s.cyl(wall,.085,4.772,.071,.026,.031,.797,oak);
 s.box(wall,.411,4.979,.071,.619,.366,.049,coral);
 const climber=s.person(null,x(lane),y(step),.379,'teal',.621,'idle');
 climber.rotation.y=Math.PI;
 const line=s.cyl(null,0,0,0,.024,.024,1,ink);
 const pivot=new s.T.Vector3(0,4.553,.281),up=new s.T.Vector3(0,1,0);
 function belay(){
  const harness=climber.position.clone().add(new s.T.Vector3(0,.446,.109));
  line.position.copy(harness).lerp(pivot,.5);
  const dir=pivot.clone().sub(harness);
  line.scale.y=dir.length();
  line.quaternion.setFromUnitVectors(up,dir.normalize());
 }
 belay();
 for(let j=0;j<6;j++)for(let i=0;i<3;i++){
  const ok=green[j].includes(i);
  const o=s.group(wall,x(i),y(j+1),.521);
  s.ball(o,0,0,0,.297,.151,.212,ok?(j===step?0x1fbb5e:0x248460):0xad5b52);
  s.ball(o,0,.025,.197,.04,.038,.032,ink);
  if(!ok)for(const k of [-1,1])s.box(o,0,0,.228,.177,.041,.024,cream).rotation.z=k*.764;
  if(j===step){
   if(ok&&Math.abs(i-lane)<=1)s.ring(o,0,0,-.102,.271,.029,honey);
   s.tap(o,()=>reach(i),'Grip '+columns[i]);
   s.action(columns[i],()=>reach(i));
  }
 }
 function reach(i){
  if(busy())return;
  if(!green[step].includes(i))return s.feedback('That hold is closed. Try a green grip.');
  if(Math.abs(i-lane)>1)return s.feedback('Too far to reach. Try a closer grip.');
  api.sound('step');
  animate(.684,t=>{
   climber.position.x=mix(x(lane),x(i),ease(t));
   climber.position.y=y(step)+.649*ease(t)+.092*jump(t);
   climber.rotation.z=(lane-i)*jump(t)*.172;
   belay();
  },()=>go({lane:i},step===5?'You reached the flag at the summit!':''));
 }
 s.drag(climber,(target,v)=>{
  if(!target)return;
  const i=clamp(Math.round(target.position.x/1.596)+1,0,2);
  reach(i);
 });
}
function camping({s,step,go,busy,api,animate}){
 s.theme('forest');s.view(8.12,.963,.486,.026);
 const pieces=['tent poles','canvas','sleeping bag','lantern'];
 const positions=[[-.783,-1.098],[-.783,-1.098],[-.755,.199],[1.771,-.337]];
 const [tx,tz]=positions[step]||[0,0];
 if(step<4)s.tell('Set up camp. Place the '+pieces[step]+' in the gold ring.');
 s.note(step+' of 4 things unpacked');
 s.pet(null,-2.823,.029,-.826,.719);
 for(const k of [-1,1])tree(s,null,k*3.227,-1.94,1.317);
 s.box(null,0,.054,1.827,6.843,.071,1.237,0xaf5a39,.035);
 for(const x of [-3.135,3.135])s.box(null,x,.099,1.827,.097,.018,1.223,cream);
 for(let j=0;j<11;j++)s.ball(null,1.771+.512*Math.sin(j*.572),.086,-.337+.513*Math.cos(j*.572),.136,.115,.129,0x817577);
 const drop=s.group(null,tx,0,tz);
 hoop(s,drop,0,.068,0,.552,honey,.071);
 const arrow=s.cyl(drop,0,.709,0,.191,.002,.317,honey,7);
 if(!s.reduced)s.tick(t=>arrow.position.y=.709+Math.sin(t*3.12)*.049);
 if(step<4)s.tap(drop,()=>place(selected),'Camp spot');
 const items=[];
 let selected=-1;
 for(let i=0;i<pieces.length;i++){
  const unpacked=i<step,g=s.group(null);
  if(unpacked)g.position.set(positions[i][0],0,positions[i][1]);
  else{g.position.set(-2.289+i*1.526,.089,1.827);g.scale.setScalar(i===3?.794:.476)}
  if(i===0){
   for(const k of [-1,1])for(const j of [-1,1])s.rod(g,1.209*j,.021,.873*k,0,1.666,.873*k,.061,oak);
   s.rod(g,0,1.666,-.992,0,1.666,.992,.063,straw);
  }
  if(i===1){
   for(const k of [-1,1]){
    s.box(g,.633*k,.834,0,2.128,.083,1.667,k>0?mint:sky,.032).rotation.z=-k*.921;
    s.box(g,.633*k,.84,.642,2.154,.094,.128,cream,.027).rotation.z=-k*.921;
   }
   s.rod(g,0,1.712,-.883,0,1.712,.884,.061,honey);
  }
  if(i===2){
   s.box(g,0,.133,-.198,1.004,.237,1.774,plum,.111);
   s.box(g,0,.201,-.781,.821,.221,.462,cream,.106);
   for(let j=0;j<4;j++)s.box(g,0,.273,.448-j*.27,.904,.044,.081,0xc599ec,.019);
  }
  if(i===3){
   s.cyl(g,0,.424,0,.296,.296,.658,honey);
   s.cyl(g,0,.742,0,.178,.369,.232,ink);
   s.cyl(g,0,.102,0,.357,.367,.181,ink);
   for(const k of [-1,1])s.rod(g,k*.236,.179,.161,k*.236,.678,.161,.034,ink);
   s.ring(g,0,.942,0,.162,.032,ink);
  }
  const home=g.position.clone(),size=g.scale.x;
  items.push({g,home,size});
  if(!unpacked){
   // Poles and open canvas have air in the middle. Give small fingers a
   // continuous pickup volume covering the entire item, including the gaps.
   const hit=new s.T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
   s.box(g,0,.591,0,i===3?1.234:2.424,1.138,i===3?1.171:1.896,hit);
   s.tap(g,()=>pick(i),pieces[i]);
   s.drag(g,(hit,v)=>{
    if(busy())return;
    if(hit===drop||Math.hypot(v.x-tx,v.z-tz)<.999)place(i);
    else{g.position.copy(home);pick(i)}
   },v=>{if(!busy())g.position.set(v.x,.4,v.z)});
  }
 }
 if(step===4){
  drop.visible=false;
  const lamp=items[3].g;
  lamp.add(new s.T.PointLight(0xffaf22,4.7,4.2,2));
  lamp.children.at(-1).position.y=.543;
  for(let i=0;i<17;i++){
   const firefly=s.ball(null,Math.cos(i*1.54)*2.563,.67+.37*Math.sin(i*6.789),Math.sin(i*6.78),.03,.03,.03,honey);
   if(!s.reduced)s.tick(t=>firefly.position.y=.679+.471*Math.sin(i+t));
  }
  s.person(null,-.675,.103,1.66,'teal',.886,'sit');
  return;
 }
 function pick(i){
  if(busy())return;
  if(i!==step){s.feedback('First find the '+pieces[step]+'.');return}
  selected=i;items[i].g.position.y=.366;pickup.textContent='Place';
  s.tell('Tap the gold ring to place the '+pieces[i]+'.');
  api.sound('tap');
 }
 function place(i){
  if(busy())return;
  if(i!==step){
   if(items[i])items[i].g.position.copy(items[i].home);
   s.feedback('Pick up the '+pieces[step]+' first.');return;
  }
  const {g,size}=items[i],start=g.position.clone();
  api.sound('build');drop.visible=false;
  animate(step===3?1.79:.735,t=>{
   const p=ease(Math.min(1,t*(step===3?2.19:1)));
   g.position.set(mix(start.x,tx,p),start.y*(1-p)+.762*jump(p),mix(start.z,tz,p));
   g.scale.setScalar(mix(size,1,p));
   if(i===3&&p===1)g.children[0].scale.x=1+.114*Math.sin(t*16);
  },()=>go({},step===3?'Your lantern is shining. Camp is ready!':''));
 }
 s.action('Pack list',()=>s.read('First set up the wooden poles, then add the blue canvas. Put the purple sleeping bag inside. Stand the lantern in its ring of stones.'));
 const pickup=s.action('Pick up',()=>selected<0?pick(step):place(step),true);
}
