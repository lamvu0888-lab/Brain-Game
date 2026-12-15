// Physical instruments for the original labs. All decisions, grades, routes
// and saved observations still pass through the original lab controllers.
import {growth,phase,shadowWidth,planets} from './science-model.mjs';

const {PI,sin,cos,max,min,abs}=Math;
const navy=0x1a4152,iron=0x859cab,ivory=0xfff0cc,gold=0xffba41,teal=0x229697,rose=0xe75842,wood=0xa96a40,leaf=0x52a453;
const green='#175e57', white='#fff8db';
const angle=(v)=>v*PI/180;
function glass(s,color,opacity=.28){
 return new s.T.MeshStandardMaterial({color,roughness:.19,transparent:true,opacity,depthWrite:false,side:s.T.DoubleSide});
}
function light(s,color){return new s.T.MeshBasicMaterial({color,toneMapped:false})}
function disc(s,p,x,y,z,r,thick,c){return s.ring(p,x,y,z,r,thick,c).rotateX(PI/2)}
function base(s,p,r,c=teal){
 s.blob(p,0,0,r*1.08);s.cyl(p,0,.08,0,r,r*.96,.16,navy);
 s.cyl(p,0,.18,0,r*.96,r,.075,c);disc(s,p,0,.222,0,r*.87,.016,ivory);
}
function eyes(s,p,x,y,z,r){
 for(const d of [-1,1]){
   s.ball(p,x*d,y,z,r,r*1.23,r*.74,0x251e2a);
   s.ball(p,x*d-r*.15,y+.37*r,z+.56*r,r*.34,r*.32,r*.31,0xffffff);
 }
}
function dollLabel(s,p,text,w=1.7,z=.95){s.label(p,text,0,.33,z,w,.44,green,white)}
function dragTo(s,obj,destinations,drop){
 const {x,y,z}=obj.position;
 s.drag(obj,(target)=>{
  obj.position.set(x,y,z);
  for(let p=target;p;p=p.parent){
   const n=destinations.indexOf(p);
   if(n!==-1){drop(n);return}
  }
 },pt=>{if(pt)obj.position.set(pt.x,max(y,.7),pt.z)});
}
function dial(s,value,lo,hi,step,change,tint=teal,labels=['−','+'],dragObj=null){
 const g=s.group(null,0,0,1.86);
 const pos=v=>-2.3+4.6*(v-lo)/(hi-lo);
 const unit=x=>lo+step*Math.round((hi-lo)*max(0,min(1,(x+2.3)/4.6))/step);
 const track=s.box(g,0,.12,0,5,.22,.48,navy,.1);
 s.box(g,0,.24,0,4.62,.045,.08,0x8ad9d6,.02);
 for(let k=0;k<=10;k++)s.box(g,(k-5)*.46,.238,-.12,.035,.03,.1,ivory);
 const knob=s.group(g,pos(value),.35,0);
 s.cyl(knob,0,0,0,.21,.255,.24,tint);
 s.cyl(knob,0,.14,0,.16,.19,.05,gold);
 const by=v=>change(max(lo,min(hi,value+v)));
 const release=(other,p)=>{if(p)change(unit(p.x))};
 const move=p=>{if(p)knob.position.x=pos(unit(p.x))};
 s.tap(g,pt=>change(unit(pt.x)),'Set the dial');
 s.tap(track,pt=>change(unit(pt.x)),'Slide the dial');
 s.tap(knob,()=>by(step),'Move one mark');
 for(const o of [g,track,knob])s.drag(o,release,move);
 if(dragObj)s.drag(dragObj,release,move);
 for(const d of [-1,1]){
   const k=s.group(g,d*2.87,.16,0);
   s.cyl(k,0,0,0,.28,.32,.3,d<0?0x376fa2:rose);
   const n=labels[d<0?0:1];
   s.label(k,n,0,.34,0,min(1.25,.5+n.length*.1),.42);
   s.tap(k,()=>by(d*step),n);
 }
}
function tree(s,p,x,y,z,r){
 s.cyl(p,x,y+.42*r,z,.12*r,.15*r,.86*r,wood);
 for(let i=0;i<3;i++)s.cyl(p,x,y+(.74+i*.31)*r,z,.03*r,(.54-i*.087)*r,.85*r,[0x176254,0x26866c,0x6dab53][i],9);
}
function seedling(s,p,x,y,z,height,healthy){
 const stem=s.group(p,x,y,z);
 const h=healthy?leaf:0x919630;
 s.rod(stem,0,0,0,.04,height,0,.038,h);
 for(let j=0;j<6;j++){
  const level=height*(.3+.115*j),t=j*2.6,l=min(.38,.21+height*.112)*(1.08-j*.06);
  const a=s.group(stem,0,level,0);
  a.rotation.y=t;
  a.rotation.z=healthy?.3+.065*j:-.45+.064*j;
  s.ball(a,l*.8,0,0,l,.065,l*.52,healthy?(j%2?0x8abb3d:leaf):0xbab855);
  s.rod(a,0,.057,0,l*1.5,.046,0,.013,0xd8e788);
 }
 if(!s.reduced)s.tick(t=>stem.rotation.z=sin(t*1.7+x)*.026);
 return stem;
}

function nursery(s,m,o,{act}){
 s.theme('garden');s.view(6.42,.584,.972);
 const trays=[];
 const a=m.stage===1,watering=o.factor==='water';
 const next=()=>act(!m.planted?'plant':!m.supplied?'supply':'day');
 const verb=!m.planted?'Plant both seedlings':!m.supplied?watering?'Water the control':'Light the control':'Grow one day';
 const d=m.day;
 for(let i=0;i<2;i++){
   const full=!!(m.twin||i),size=growth(d,full),x=i?1.23:-1.23;
   const tray=s.group(null,x,0,-.35);trays.push(tray);
   s.blob(tray,0,0,1.2);
   s.cyl(tray,0,.12,0,.96,.86,.22,0x77402e);
   s.cyl(tray,0,.47,0,.87,.63,.7,0xe57746);
   s.cyl(tray,0,.77,0,.93,.93,.19,0x9d4f37);
   s.cyl(tray,0,.87,0,.854,.854,.05,0x503321);
   for(let k=0;k<8;k++)s.ball(tray,.63*cos(k*2),.904,.62*sin(k*2),.06,.05,.055,k%2?0x95774a:0x67432f);
   const ruler=s.group(null,x+(i?.82:-.82),.86,-.6);
   s.box(ruler,0,.918,0,.21,1.84,.11,ivory,.02);
   for(let j=0;j<19;j++)s.box(ruler,0,j*.099,.065,j%5?.075:.17,.018,.015,navy);
   if(m.planted){
    const stem=seedling(s,tray,0,.9,0,size*.099,full||!d);
    if(d&&!s.reduced)s.tick(t=>stem.scale.y=1-max(0,1-t*1.7)*(size-growth(d-1,full))/size);
   }
   if(!watering&&m.supplied&&!full){
     s.box(tray,0,2.46,0,1.44,.15,1.4,0x445872,.08);
     for(const n of [-1,1])s.rod(tray,.65*n,.9,-.46,.65*n,2.46,-.46,.04,iron);
   }
   const desc=(i?(m.stage?'Control':'Supplied'):m.twin?'Supplied':'Deprived')+(m.planted?' · '+size+' cm':'');
   s.label(tray,desc,0,.52,.97,2.15,.45,green,white);
   if(!m.stage){
     const guess=i?'The supplied tray':'The deprived tray';
     s.tap(tray,()=>act('predict',guess),guess);
   }
   if(a&&(!m.planted||i||m.supplied))s.tap(tray,next,verb);
 }
 if(!a){
  if(!m.stage){
   const cue=s.group(null,0,.04,1.54);
   s.box(cue,0,.117,0,1.79,.245,.7,wood,.091);
   for(const j of [-1,1]){s.cyl(cue,j*.4,.314,0,.25,.18,.29,0x5d412a);seedling(s,cue,j*.4,.46,0,.39,true)}
   s.label(cue,'Same growth?',0,.19,.516,1.791,.384);
   s.tap(cue,()=>act('predict','The same amount'),'The same amount');
  }
  return;
 }
 const g=s.group(null,0,.29,1.87);
 if(!m.planted){
  s.box(g,0,-.12,0,1.8,.28,.7,wood,.075);
  for(let j of [-1,1]){s.cyl(g,j*.4,.09,0,.25,.18,.29,0x5d412a);seedling(s,g,j*.4,.23,0,.39,true)}
 }else if(!m.supplied&&watering){
  s.cyl(g,0,.18,0,.36,.44,.69,teal);
  disc(s,g,0,.52,0,.35,.051,navy);
  s.ring(g,-.41,.21,0,.3,.07,teal);s.rod(g,.3,0,0,.9,.61,0,.084,teal);
  s.cyl(g,.9,.61,0,.19,.09,.25,gold).rotation.z=-.74;
 }else{
  sun(s,g,0,.36,0,.36);
 }
 s.tap(g,next,verb);
 if(!m.supplied)dragTo(s,g,m.planted?[trays[1]]:trays,next);
 s.action(verb,next,true);
 s.note('Day '+d+' / 3 · Model seedlings · Same soil and starting height');
}
function sun(s,g,x,y,z,r){
 const p=s.group(g,x,y,z);
 s.ball(p,0,0,0,r,r,r,light(s,0xffba1c));
 s.ball(p,0,0,0,r*1.18,r*1.18,r*1.18,glass(s,0xffcf38,.24));
 for(let j=0;j<10;j++){
  const u=PI*.2*j;
  s.rod(p,1.31*r*cos(u),1.31*r*sin(u),0,1.59*r*cos(u),1.59*r*sin(u),0,.084*r,gold);
 }
 if(!s.reduced)s.tick(t=>p.rotation.z=t*.16);
 return p;
}
function animal(s,p,name){
 const turtle=name==='sea turtle',frog=name==='tree frog',fox=!turtle&&!frog;
 const c=fox?0xe89f4e:frog?0x76c943:0x679848;
 const pet=s.group(p);
 s.ball(pet,0,.47,0,.47,.37,.62,c);
 if(turtle){
  s.ball(pet,0,.64,-.07,.55,.34,.69,0x355a3e);
  for(let i=0;i<6;i++)s.ball(pet,.28*cos(i*1.047),.905,.37*sin(i*1.047)-.07,.164,.064,.166,0x88ad49);
  s.ball(pet,0,.982,-.07,.2,.073,.22,0xa9c262);
 }
 for(const d of [-1,1])for(const z of [-.31,.24]){
  const limb=s.ball(pet,d*(turtle?.55:.37),turtle?.38:.25,z,turtle?.38:.16,turtle?.086:.24,.21,c);
  if(turtle)limb.rotation.y=d*.6;
  if(!turtle)s.ball(pet,.39*d,.1,z+.07,.19,.1,.2,fox?ivory:0xf59829);
 }
 const h=s.group(pet,0,fox?1.02:.75,.51);
 s.ball(h,0,0,0,.55,.45,.45,c);
 s.ball(h,0,-.17,.244,.44,.24,.27,ivory);
 if(fox){
   for(const d of [-1,1]){
    const ear=s.group(h,.37*d,.39,0);ear.rotation.z=-d*.35;
    s.cyl(ear,0,.125,0,.047,.29,.72,c,6);s.ball(ear,0,.13,.15,.117,.25,.08,0xea976c);
   }
   s.ball(h,0,-.06,.482,.108,.078,.086,0x492e29);
   s.ball(pet,.32,.54,-.56,.32,.24,.55,c).rotation.x=.33;
 }else if(frog){
   for(const d of [-1,1])s.ball(h,d*.28,.24,.21,.218,.24,.2,0xf9582a);
 }
 eyes(s,h,.264,frog?.24:.056,.403,.098);
 if(!fox)s.ball(h,0,-.159,.512,.114,.024,.02,0x532d21);
 if(!s.reduced)s.tick(t=>{h.rotation.y=sin(t*2)*.26;pet.position.y=(1+sin(3*t))*.038});
 return pet;
}
function island(s,p,i){
 base(s,p,.95,[0x4cc5da,0x8bb940,0xe1ad5f][i]);
 if(i===0){
  for(let j=0;j<6;j++){
   const g=s.group(p,.55*cos(j*1.07),.21,.41*sin(j*1.07)),h=.49+.26*sin(j*3.52),c=j%2?rose:0xff9a61;
   s.rod(g,0,0,0,0,h,0,.069,c);s.rod(g,0,.19,0,.16,h*.89,0,.059,c);
  }
  s.ball(p,0,.92,0,.37,.19,.135,gold);s.ball(p,.37,.92,0,.13,.19,.056,rose);
  s.ball(p,-.22,.95,.107,.036,.036,.036,navy);
 }else if(i===1){tree(s,p,0,.22,-.27,.93);tree(s,p,-.45,.22,.13,.54);tree(s,p,.42,.22,.2,.65)}
 else{
  s.ball(p,.11,.42,0,.67,.376,.53,0xf4c878);
  s.cyl(p,-.2,.89,.05,.132,.146,.96,leaf);
  s.ball(p,-.2,1.35,.05,.134,.134,.134,leaf);
  for(const d of [-1,1]){
    s.rod(p,-.2,.89,.05,-.2+d*.31,.96,.05,.09,leaf);
    s.rod(p,-.2+d*.31,.96,.05,-.2+d*.31,1.22,.05,.09,leaf);
  }
  s.ball(p,.35,.52,.38,.25,.24,.16,0x613f31);
 }
}
function snack(s,p,n){
 if(n==='Insects'||n==='Beetles'){
  s.ball(p,0,.48,0,.32,.26,.38,n==='Insects'?0x9dd859:rose);
  s.ball(p,0,.5,.32,.21,.18,.2,navy);
  for(let i=0;i<6;i++)s.ball(p,.18*sin(i*1.047),.7,.21*cos(i*1.047),.057,.055,.054,navy);
  if(n==='Insects')for(const d of [-1,1])s.ball(p,d*.31,.59,-.1,.21,.06,.29,0xc9e9fb);
 }else if(n==='Seagrass'){
  for(let i=-3;i<=3;i++)s.ball(p,i*.127,.61,0,.091,.47,.066,i%2?leaf:0x87bf3a).rotation.z=-i*.23;
 }else for(let i=0;i<5;i++){
   const x=.32*cos(i*1.25),z=.32*sin(i*1.25);
   if(n==='Grass seeds')s.ball(p,x,.28,z,.105,.08,.21,gold).rotation.y=i;
   else{
    s.ball(p,x,.46,z,.16,.26,.16,wood);
    for(let j=0;j<(n==='Pine cones'?3:1);j++)s.cyl(p,x,.63-j*.11,z,.115,.176,.12,0x744225,8);
   }
 }
}
function rescue(s,m,o,{act,meals}){
 s.theme('forest');s.view(7.01,.61,.78);
 const mode=m.stage===0?'predict':m.home?'meal':'home';
 const choices=mode==='meal'?meals:['Reef','Forest','Desert'];
 const choices3D=[];
 const done=m.stage===2;
 const player=s.group(null,0,0,done?0:1.2);
 base(s,player,1.01,0xdf924a);
 const passenger=animal(s,s.group(player,0,.22,0),o.animal);
 passenger.rotation.y=.28;
 s.label(player,o.animal,0,.32,1.14,1.72,.45);
 if(done){
   island(s,s.group(null,-2.12,0,-.25),['Reef','Forest','Desert'].indexOf(o.home));
   const dish=s.group(null,2,0,-.25);base(s,dish,.81);snack(s,dish,o.food);
   return;
 }
 for(let i=0;i<3;i++){
   const platform=s.group(null,(i-1)*2.26,0,-1.25);
   choices3D.push(platform);
   if(mode==='meal'){base(s,platform,.82);snack(s,platform,choices[i])}
   else island(s,platform,i);
   dollLabel(s,platform,choices[i],1.73,.95);
   s.tap(platform,()=>act(mode,choices[i]),choices[i]);
   if(mode==='meal')dragTo(s,platform,[player],()=>act('meal',choices[i]));
 }
 s.tap(player,()=>s.note(mode==='meal'?'Bring a meal to the animal.':'Tap the right habitat, or drag your passenger to it.'),o.animal);
 if(mode!=='meal')dragTo(s,player,choices3D,i=>act(mode,choices[i]));
 if(mode==='meal')s.tell('What can the '+o.animal+' eat? Tap a meal or bring it to your friend.');
}

function specimen(s,p,icon){
 const g=s.group(p);g.rotation.y=.4;
 const metal=()=>new s.T.MeshStandardMaterial({color:0xd9e5f1,metalness:.55,roughness:.27});
 if(icon==='copper'){
  s.ring(g,0,0,0,.38,.114,0xe67f3d).rotation.x=-1.14;
 }else if(icon==='marble'){
  s.ball(g,0,0,0,.38,.38,.38,glass(s,0x77cbe7,.52));
  s.ball(g,0,0,0,.21,.33,.22,0x3f8fde).rotation.z=.44;
  s.ring(g,0,0,0,.25,.036,ivory).rotation.x=.99;
  s.ball(g,-.17,.21,.27,.059,.047,.049,0xffffff);
 }else if(icon==='nail'||icon==='bolt'){
  const bolt=icon==='bolt';
  g.rotation.z=PI/2;
  const c=metal(),r=bolt?.145:.091;
  s.cyl(g,0,.05,0,r,r,.98,c);s.cyl(g,0,.52,0,bolt?.293:.219,r*2.2,bolt?.26:.116,c,bolt?6:21);
  if(bolt){for(let i=0;i<8;i++)disc(s,g,0,.16-i*.083,0,.16,.028,iron).rotation.z=.14}
  else s.cyl(g,0,-.55,0,r,.012,.24,c);
 }else if(icon==='cork'){
  s.cyl(g,0,0,0,.34,.302,.72,0xe7b267);
  for(let i=0;i<18;i++)s.ball(g,.317*sin(i*2),.25*sin(i*1.83),.317*cos(i*2),.026,.028,.025,0x9b6042);
  disc(s,g,0,.371,0,.23,.021,0xc78951);
 }else if(icon==='clip'){
  const a=metal();
  g.rotation.x=1.07;
  for(const [x1,y1,x2,y2] of [[-.39,.23,.37,.23],[.36,-.23,-.38,-.23],[-.4,.071,.24,.071],[.22,-.082,-.17,-.082]])s.rod(g,x1,y1,0,x2,y2,0,.048,a);
  for(const [x,y,r,d] of [[.36,0,.23,1],[-.38,-.079,.153,-1],[.23,-.006,.078,1]]){
   for(let i=0;i<9;i++){
    const u=i*PI/9,v=u+PI/9;
    s.rod(g,x+d*r*sin(u),y+r*cos(u),0,x+d*r*sin(v),y+r*cos(v),0,.049,a);
   }
  }
 }else{
   s.box(g,0,0,0,.85,.69,.73,0xe0a668,.067);
   for(let i=0;i<5;i++)s.box(g,0,.2-i*.114,.365,.746,.017,.005,0xb87948);
   for(let i=0;i<2;i++)s.ring(g,.421,.048,0,.072+.067*i,.012,0xc78a4d).rotation.y=PI/2;
 }
 return g;
}
function floatTank(s,m,o,{act}){
 s.theme('harbor');s.view(6.84,.37,1.23);
 const tank=s.group(null,.55,0,-.14);
 const clear=glass(s,0xbbe5ea,.19),blue=glass(s,0x46c5f6,.35);
 s.box(tank,0,.163,0,3.94,.32,2.49,navy,.13);
 s.box(tank,0,.31,0,3.69,.14,2.32,0xdab270,.06);
 s.box(tank,0,.926,0,3.59,1.13,2.21,blue,.04);
 s.box(tank,0,.385,0,3.54,.034,2.12,0xe2c488);
 for(const d of [-1,1]){
   s.box(tank,0,1.38,d*1.14,3.74,2.12,.041,clear);
   s.box(tank,1.823*d,1.38,0,.047,2.12,2.22,clear);
   s.box(tank,0,2.44,d*1.14,3.84,.076,.076,teal);
   s.box(tank,d*1.84,2.44,0,.076,.076,2.34,teal);
   for(const k of [-1,1])s.cyl(tank,d*1.84,1.32,k*1.14,.051,.051,2.2,teal);
   s.box(tank,0,1.49,d*1.14,3.64,.022,.012,0xc7f3ff);
 }
 for(let i=0;i<9;i++)s.box(tank,1.58,.54+i*.2,1.184,i%2?.16:.29,.023,.014,navy);
 const g=s.group(null,-2.26,1.44,.08);
 const item=specimen(s,g,o.icon);
 const perch=s.group(null,-2.26,0,0);
 base(s,perch,.78);
 s.cyl(perch,0,.57,0,.25,.45,.8,0x2b7285);s.cyl(perch,0,1,0,.73,.6,.16,gold);
 s.label(perch,o.name,0,.38,1.08,1.79,.42);
 if(m.tested){
  const y=o.floats?1.64:o.icon==='bolt'?.686:.8;
  const start=s.reduced?1:0;
  const motion=t=>{
    const u=min(1,t*1.5),v=min(1,max(0,(t-.68)*1.6)),bob=o.floats&&!s.reduced?.066*sin(t*4.3):0;
    g.position.set(-2.26+2.51*u,(1-u)*1.44+u*3+2.08*sin(PI*u)-(3-y-bob)*v*v,0);
  };
  motion(start?1.4:0);
  if(!s.reduced)s.tick(motion);
  const ripple=disc(s,tank,-.29,1.49,.04,.57,.024,0xc6f5ff);
  if(!s.reduced)s.tick(t=>{ripple.visible=t>1&&t<2.4;ripple.scale.setScalar(max(.1,(t-.96)*1.22))});
  else ripple.visible=false;
 }else{
  if(!s.reduced)s.tick(t=>item.rotation.y=.49+.34*sin(t));
  if(m.stage===1){
   const release=()=>act('release');
   s.tap(tank,release,'Release into the water');s.tap(g,release,'Release '+o.name);
   dragTo(s,g,[tank],release);
   s.action('Release '+o.name.toLowerCase(),release,true);
   s.note('Tap the sample, or drag it into fresh water.');
  }
 }
}
function magnet(s,m,o,{dial:change,act}){
 s.theme('workshop');s.view(7.13,.72,.51);
 const board=s.group(null,0,0,-.4);
 s.box(board,0,.16,0,6.08,.31,2.93,wood,.13);
 s.box(board,0,.323,0,5.94,.08,2.79,0xf4d39c,.08);
 disc(s,board,1.74,.371,0,.74,.025,navy);
 const mark=s.cyl(board,1.74,.371,0,.726,.726,.018,ivory);
 for(const d of [-1,1]){
  s.box(board,-.672,.39,d*.9,3.84,.059,.094,0x6e4b36);
  for(let j=0;j<8;j++)s.box(board,-2.34+j*.38,.44,d*.934,.028,.053,.2,0x815c3a);
 }
 const mag=s.group(board,-2.04+2.13*m.distance/100,.61,0);
 s.box(mag,-.45,0,0,.42,.47,1.48,rose,.12);
 for(const d of [-1,1]){
  s.box(mag,0,0,d*.521,1.04,.47,.45,d===1?rose:0x3269ac,.072);
  s.box(mag,.574,0,d*.521,.32,.459,.444,0xc9d8e0,.076);
  s.label(mag,d===1?'N':'S',.33,.449,d*.52,.41,.36,d===1?'#ad2c27':'#1a4d87',white);
 }
 s.label(board,o.name,1.66,1.08,-.98,2.35,.48);
 const grab=o.pull&&m.distance>=75;
 const sample=s.group(board,1.74,.63,0);
 const specimenModel=specimen(s,sample,o.icon);
 specimenModel.rotation.y=-.22;
 if(o.icon==='block')sample.position.y=.72;
 if(o.icon==='nail')sample.position.y=.594;
 if(grab){
  const end=mag.position.x+1.33;
  sample.position.x=end;
  if(!s.reduced)s.tick(t=>sample.position.x=end+(1.74-end)*max(0,1-3*t)**2);
 }
 if(m.stage===1){
  const closer=()=>change(min(100,m.distance+25));
  s.tap(mag,closer,'Bring magnet closer');
  s.tap(mark,()=>change(100),'Bring magnet to the sample');
  s.tap(sample,()=>change(100),'Attract sample');
  dial(s,m.distance,0,100,10,change,rose,['Far','Near']);
  s.drag(mag,(_,p)=>{if(p)change(max(0,min(100,Math.round((p.x+2.04)*100/2.13))))},p=>{if(p)mag.position.x=max(-2.04,min(.09,p.x))});
  s.note('Tap or drag the magnet toward the sample.');
  s.action('Record observation',()=>act('test'),true);
 }
}
function water(s,m,o,{dial:change,act}){
 s.theme('laboratory');s.view(7.16,.42,1.15);
 const g=s.group(null,-.32,0,-.47);
 const ice=m.temp<=0,liquid=m.temp>=0&&m.temp<=100,hot=m.temp>=100;
 const rim=0x8dd7e2;
 base(s,g,1.33,m.temp<0?0x5599cf:m.temp>74?rose:teal);
 disc(s,g,0,.24,0,1.05,.07,hot?gold:0x264a57);
 s.cyl(g,0,1.41,0,1.02,.92,2.29,glass(s,0xc7e7ef,.19));
 disc(s,g,0,2.55,0,1.025,.061,rim);
 disc(s,g,0,.332,0,.925,.042,rim);
 for(let j=0;j<8;j++)s.box(g,.49,.59+j*.232,.83+j*.012,j%2?.18:.33,.023,.029,ivory).rotateY(.5);
 if(liquid){
  s.cyl(g,0,.91,0,.943,.9,1.14,glass(s,0x2197e7,.53));disc(s,g,0,1.48,0,.926,.023,0xc8f6ff);
 }
 if(ice){
  for(let j=0;j<7;j++){
   const x=.484*cos(j*2.39),z=.489*sin(j*2.39);
   s.box(g,x,(liquid?1.4:.649)+.441*Math.floor(j/3),z,.627,.592,.626,0xa9e1fa,.094).rotateY(2*j);
  }
 }
 if(hot){
  for(let j=0;j<16;j++){
   const steam=s.ball(g,.7*cos(j*2.1),1.5+.8*sin(j*3.6),.67*sin(j*2.1),.065,.065,.065,light(s,0xd9f6ff));
   if(!s.reduced)s.tick(t=>steam.position.y=.45+2.12*((t*.52+j*.156)%1));
  }
 }
 const thermometer=s.group(null,1.746,0,-.47);
 base(s,thermometer,.481);
 s.box(thermometer,0,1.4,0,.47,2.4,.19,ivory,.093);
 const h=.135+1.771*(m.temp+20)/140;
 s.cyl(thermometer,0,.52+h/2,.14,.063,.063,h,rose);
 s.ball(thermometer,0,.46,.15,.159,.159,.155,rose);
 for(let j=0;j<=7;j++)s.box(thermometer,.146,.654+j*.253,.113,.11,.017,.027,navy);
 s.label(thermometer,' '+m.temp+' °C',0,2.99,0,1.45,.514,green,white);
 if(m.stage!==0)s.label(g,phase(m.temp),0,.5,1.21,2.51,.46);
 s.person(null,-2.39,0,-.74,'greenhouse',1.23,m.stage===2?'happy':'idle');
 if(m.stage===1){
  s.tap(thermometer,()=>change(m.temp===120?-20:m.temp+5),'Adjust temperature');
  dial(s,m.temp,-20,120,5,change,0xd35d3b,['Cool','Heat']);
  s.action('Record temperature',()=>act('test'),true);
  s.note('Pure water at sea level · Model dots show invisible vapor at high temperatures.');
 }
}
function puppet(s,p,c,solid){
 // The shadow is a scaled silhouette of the very same rabbit.
 s.ball(p,0,0,0,.423,.381,.145,c);
 for(const d of [-1,1]){
  s.ball(p,d*.201,.462,0,.124,.313,.093,c).rotation.z=-d*.194;
  if(solid)s.ball(p,d*.201,.462,.064,.063,.21,.059,0xf39797).rotation.z=-d*.194;
 }
 if(solid){
   eyes(s,p,.167,.061,.131,.043);
   s.ball(p,0,-.055,.159,.054,.035,.029,0xcf607f);
 }
}
function theater(s,m,o,{dial:change,act}){
 s.theme('castle');s.view(7.53,.45,1.141);
 const g=s.group(null,-.64,0,-.14);g.rotation.y=angle(-58);
 const L=4.44;
 const screen=s.group(g,0,0,-L/2);
 s.box(screen,0,1.49,-.08,3.89,2.923,.16,0x8f5226,.1);
 s.box(screen,0,1.49,.023,3.64,2.67,.059,light(s,0xffecb6),.085);
 for(const d of [-1,1]){
  s.box(screen,d*1.8,1.494,.11,.117,3,.114,gold,.034);
  s.ball(screen,d*1.8,3,.116,.119,.119,.119,gold);
 }
 const source=s.group(g,0,0,L/2);
 base(s,source,.515);
 s.cyl(source,0,.679,0,.079,.112,1.06,navy);
 s.cyl(source,0,1.199,.142,.316,.211,.436,gold).rotation.x=-PI/2;
 s.ball(source,0,1.207,0,.143,.142,.142,light(s,0xfff6c4));
 s.box(g,0,.042,0,.242,.084,L,0x7f5a3e);
 const pos=s.group(g,0,0,L/2-m.distance*L/420);
 s.cyl(pos,0,.158,0,.272,.321,.28,teal);
 s.cyl(pos,0,.669,0,.04,.04,1.12,wood);
 const figure=s.group(pos,0,1.208,0);figure.scale.setScalar(.554);
 puppet(s,figure,ivory,true);
 const shadow=s.group(screen,0,1.208,.098);
 shadow.scale.set(.554*420/m.distance,.554*420/m.distance,.125);
 puppet(s,shadow,0x423457,false);
 s.label(screen,shadowWidth(m.distance)+' units',0,2.81,.228,1.59,.436);
 s.label(source,'Lamp',0,.288,.654,1.074,.386);
 if(m.stage===1){
  const v=d=>change(min(330,max(120,m.distance+d)));
  s.tap(source,()=>v(-30),'Move toward lamp');
  s.tap(screen,()=>v(30),'Move toward screen');
  s.tap(pos,()=>v(o.target==='Larger'?-30:30),'Slide the puppet');
  dial(s,m.distance,120,330,10,change,teal,['Lamp','Screen']);
  const distance=p=>max(120,min(330,10*Math.round((.5+(p.x+.64)/3.766)*42)));
  s.drag(pos,(_,p)=>{if(p)change(distance(p))},p=>{
    if(!p)return;
    const d=distance(p);pos.position.z=L/2-d*L/420;
    shadow.scale.set(.554*420/d,.554*420/d,.125);
  });
  s.note('Start · '+shadowWidth(220)+' units. Drag the rabbit, or tap the lamp or screen.');
  s.action('Record shadow',()=>act('test'),true);
 }
}

function conductor(s,g,n){
 if(n==='metal paper clip'){
  const clip=specimen(s,g,'clip');
  clip.rotation.set(PI/2,0,0);clip.scale.set(1.37,1.1,1);
 }else{
  const copper=n==='copper strip';
  s.box(g,0,0,0,1.76,.114,.3,copper?0xec7e3a:wood,.046);
  if(copper)for(const d of [-1,1])s.cyl(g,d*.707,.066,0,.075,.08,.038,gold);
  else for(let i=0;i<3;i++)s.box(g,0,.06,.071*(i-1),1.52,.009,.016,0x78402b);
 }
}
function lighthouse(s,m,o,{act}){
 s.theme('harbor');s.view(7.14,.67,.798);
 const lit=m.switched&&m.joined,a=m.stage===1;
 const board=s.group(null,0,0,-.388);
 s.box(board,0,.168,0,5.83,.332,3.23,0x7f492e,.126);
 s.box(board,0,.344,0,5.56,.067,3.03,0xa9ddc9,.11);
 for(const d of [-1,1])for(const z of [-1,1])s.cyl(board,d*2.6,.391,z*1.34,.074,.076,.039,gold);
 const posts=[[-1.48,-.944],[1.61,-.944],[1.86,-.63],[1.86,.803],[.82,.803],[-.82,.803],[-1.87,.803],[-1.87,-.62]];
 function line(u,v,c){s.rod(board,u[0],.488,u[1],v[0],.488,v[1],.065,c)}
 for(let j=0;j<8;j++){
  if([0,2,4,7].includes(j))continue;
  line(posts[j],posts[(j+1)%8],j<4?rose:navy);
 }
 line(posts[0],[-.657,-.944],navy);line([.489,-.944],posts[1],rose);
 const cell=s.group(board,0,.641,-.944);
 s.cyl(cell,0,0,0,.245,.246,1.372,navy).rotation.z=PI/2;
 s.cyl(cell,.419,0,0,.251,.251,.51,0xde823f).rotation.z=PI/2;
 s.cyl(cell,.719,0,0,.131,.132,.119,gold).rotation.z=PI/2;
 s.label(cell,'−   Cell   +',0,.52,0,1.73,.405);
 const tower=s.group(board,-1.87,.387,-.846);
 s.cyl(tower,0,.127,0,.63,.74,.248,navy);
 s.cyl(tower,0,.777,0,.328,.501,1.23,ivory);
 for(let i=0;i<2;i++)s.cyl(tower,0,.524+i*.476,0,.442-i*.065,.47-i*.065,.219,rose);
 s.cyl(tower,0,1.45,0,.54,.488,.145,navy);
 s.cyl(tower,0,1.818,0,.331,.331,.622,lit?light(s,0xffed72):0x498099);
 for(let i=0;i<6;i++)s.cyl(tower,.34*cos(1.047*i),1.836,.34*sin(1.047*i),.026,.026,.64,navy);
 s.cyl(tower,0,2.282,0,.049,.49,.38,rose);
 s.ball(tower,0,2.48,0,.11,.11,.11,gold);
 if(lit){
   const beam=s.group(tower,0,1.848,0);
   s.cyl(beam,1.422,0,0,.205,.474,2.84,glass(s,0xffe37e,.24)).rotation.z=PI/2;
   s.ball(beam,0,0,0,.448,.47,.448,glass(s,gold,.27));
   if(!s.reduced)s.tick(t=>beam.rotation.y=-1.2*sin(1.7*t));
 }
 const lever=s.group(board,1.86,.377,.082);
 s.box(lever,0,.082,0,.764,.15,1.72,navy,.065);
 for(const z of [-.665,.665])s.cyl(lever,0,.206,z,.161,.176,.212,gold);
 const tip=m.switched?[.312,-.665]:[1.33,-.204];
 s.rod(lever,0,.312,.665,0,tip[0],tip[1],.09,0xe18845);
 s.ball(lever,0,tip[0]+.113,tip[1],.206,.206,.206,m.switched?teal:rose);
 const switchCaption=a?(m.switched?'Open switch':'Close switch'):(m.switched?'Closed':'Open');
 s.label(lever,switchCaption,0,.632,1.072,1.788,.432,green,white);
 const gap=s.group(board,0,.45,.803);
 for(const d of [-1,1])s.cyl(gap,.82*d,.05,0,.118,.133,.182,gold);
 if(m.material)conductor(s,s.group(gap,0,.211,0),m.material);
 else s.label(gap,'Gap',0,.243,0,.909,.417);
 if(!a)return;
 s.tap(lever,()=>act('switch'),m.switched?'Open switch':'Close switch');
 s.tap(gap,()=>s.note('Drag a material here to bridge the gap.'),'Circuit gap');
 for(const [d,n] of [[-1,o.wire],[1,'wooden stick']]){
   const g=s.group(null,1.361*d,.291,1.66);
   s.box(g,0,-.109,0,2.431,.25,.732,m.material===n?gold:teal,.096);
   conductor(s,s.group(g,0,.119,0),n);
   s.label(g,n,0,.005,.592,2.33,.429);
   const choose=()=>act('bridge',n);
   s.tap(g,choose,n);dragTo(s,g,[gap],choose);
 }
 s.note(m.message||'Tap a material or drag it across the gap. Then close the switch.');
 s.action(m.switched?'Open switch':'Close switch',()=>act('switch'));
 s.action('Check lamp',()=>act('test'),true);
}
function planet(s,p,n,r){
 const colors=[0x927968,0xe7b65c,0x397ee1,0xd2613d,0xde9963,0xffdb8c,0x64d8cb,0x4e60df];
 const g=s.group(p);
 const i=planets.indexOf(n);
 const sphere=s.ball(g,0,0,0,r,r,r,colors[i]);
 if(i===2){
   // Stitched green land patches over the blue sphere.
   for(let j=0;j<15;j++){
    const a=j*2.314,b=.763*sin(j*4.26);
    const patch=s.ball(g,r*.96*cos(b)*sin(a),r*.96*sin(b),r*.96*cos(b)*cos(a),r*(.151+(j%3)*.096),r*.19,r*.064,j%2?0x799f3c:0x61be62);
    patch.rotation.order='YXZ';patch.rotation.set(-b,a,0,'YXZ');
   }
   for(const d of [-1,1])s.ball(g,0,d*.92*r,0,r*.4,r*.119,r*.4,ivory);
 }else if(i===0||i===3){
   for(let j=0;j<7;j++){
    const a=j*2.19,b=.783*sin(j*1.32);
    s.ball(g,.917*r*cos(a)*cos(b),.924*r*sin(b),.917*r*sin(a)*cos(b),.154*r,.154*r,.154*r,i===0?0x766151:0x9b4337);
   }
   if(i===3)s.ball(g,0,.94*r,0,.344*r,.09*r,.344*r,ivory);
 }else{
   const tints=[[0],[0xffd892,0xd79051],[0],[0],[0xf7d39d,0x9e593c],[0xecc583,0xf5ddab],[0x87eddf,0x4ec7bd],[0x8bbbee,0x4e8aed]][i];
   for(let j=0;j<6;j++){
    const h=(j-2.5)*r*.262;s.cyl(g,0,h,0,Math.sqrt(r*r-h*h)*1.01,Math.sqrt(r*r-h*h)*1.01,.12*r,tints[j%2],28);
   }
   if(i===4)s.ball(g,.116*r,-.257*r,.96*r,.235*r,.126*r,.083*r,0xb64e3f);
   if(i===5)for(let j=0;j<3;j++)disc(s,p,0,0,0,r*(1.27+j*.141),r*.058,j===1?0xc49769:0xfde5ba).rotateX(.21).rotateY(.29);
 }
 if(!s.reduced)s.tick(t=>{g.rotation.y=.292*t;sphere.rotation.y=.01*t});
}
function solar(s,m,o,{act,choices,route}){
 s.theme('space');s.view(7.83,.49,.942);
 const order=m.stage===0?choices:route;
 const sunStar=sun(s,null,0,1.67,-1.361,.591);
 s.label(sunStar,'Sun',0,-.912,.077,1,.421,green,white);
 const points=new Map();
 // Show the shuffled pieces before sorting. Only correctly placed bodies
 // acquire an orbit in the model.
 const gap=6.71/order.length;
 o.route.forEach((n,i)=>{
   const p=s.group(null,(i-(order.length-1)/2)*gap,0,-.77);
   const chosen=m.planets.includes(n);
   if(!chosen)return;
   const x=(i-(m.planets.length-1)/2)*gap;
   p.position.set(x,.36,-.32);
   disc(s,p,0,-.249,0,.547,.03,light(s,0xffdd60));
   planet(s,p,n,n==='Saturn'?.296:.398);
   s.label(p,n,0,-.042,.863,gap*.95,.394,green,white);
   points.set(n,x);
 });
 if(m.stage<2){
  order.forEach((n,i)=>{
    if(m.planets.includes(n))return;
    const p=s.group(null,(i-(order.length-1)/2)*gap,1.05,1.58);
    const r=(n==='Saturn'?.323:n==='Jupiter'?.491:.433);
    planet(s,p,n,r);
    s.label(p,n,0,-.718,.066,gap*.928,.405);
    s.tap(p,()=>act(m.stage?'planet':'predict',n),n);
    if(!s.reduced)s.tick(t=>p.position.y=1.05+.077*sin(t+i));
  });
 }
 if(m.planets.length){
  const n=m.planets[m.planets.length-1],x=points.get(n);
  const ship=s.group(null,x,1.38,-.152);
  ship.scale.setScalar(.71);ship.rotation.z=-.491;
  s.cyl(ship,0,0,0,.195,.242,.616,ivory);s.cyl(ship,0,.506,0,.023,.195,.407,rose);
  s.ball(ship,0,.082,.226,.118,.118,.062,0x2a6b8b);
  for(const d of [-1,1])s.ball(ship,.218*d,-.203,0,.126,.249,.089,rose).rotation.z=d*.36;
  s.cyl(ship,0,-.49,0,.135,.02,.359,gold);
  if(!s.reduced)s.tick(t=>{ship.position.x=x-max(0,1-1.7*t)*gap;ship.position.y=1.38+.084*sin(2*t)});
 }
 if(m.stage===1)s.note('Tap the next planet · '+m.planets.length+' / '+o.route.length+' · Model sizes and spacing');
}
const labs={plant:nursery,water,animal:rescue,magnet,float:floatTank,shadow:theater,circuit:lighthouse,space:solar};
export function scienceLab(s,kind,m,o,l,controls){
 const {act,choices}=controls;
 const done=m.stage===2;
 const speech=!m.stage?l.question:done?m.message:l.goal;
 s.tell(speech);
 s.listen?.(()=>s.ctx.say(done?speech+' '+l.success:speech,undefined,'guide',true));
 if(!m.stage){
  s.note('Make a prediction');
  for(const v of choices)s.action(v,()=>act('predict',v));
 }else if(done){
  s.note(l.success);
  if(kind==='plant')s.action(m.twin?'Restore original trial':'Try supplying both trays',()=>act('compare'));
  s.action('Save discovery',()=>act('log'),true);
 }else s.note(m.message||'Run your investigation');
 labs[kind](s,m,o,controls);
}

function bones(s,p,i,color,detail=navy){
 // Lying face-up in its tray. Negative x is always the head of the fish.
 if(i===0){
   s.ball(p,0,0,0,.563,.09,.41,color);
   s.ball(p,-.486,.005,.059,.301,.076,.202,color);
   s.cyl(p,-.117,.094,-.106,.129,.131,.024,detail);
   s.rod(p,-.676,.086,.25,.128,.084,.356,.052,color);
   s.rod(p,.213,.09,-.26,.405,.067,.179,.044,detail);
 }else if(i===1){
   s.rod(p,-.848,0,0,.848,0,0,.075,color);
   for(let j=-3;j<=3;j++){
    s.ball(p,j*.208,0,0,.087,.091,.108,color);
    const h=.49-.067*abs(j);
    for(const d of [-1,1])s.rod(p,j*.208,0,0,j*.208+.11,0,d*h,.039,color);
   }
 }else{
   for(let j=-4;j<=4;j++)s.rod(p,-.631,0,0,.411+.061*abs(j),.018,j*.138,.058,color);
   s.ball(p,-.44,0,0,.181,.105,.156,color);
 }
}
function brush(s,p){
 const b=s.group(p);
 b.rotation.set(.31,0,-.62);
 s.cyl(b,0,.413,0,.113,.073,.832,rose);s.ball(b,0,.831,0,.12,.103,.117,rose);
 s.cyl(b,0,.071,0,.152,.162,.241,gold);
 for(let i=-2;i<=2;i++)s.cyl(b,.086*i,-.138,0,.038,.066,.263,ivory).rotation.z=.131*i;
 return b;
}
function fossilDig(s,m,{shuffled,parts,run}){
 s.theme('cave');s.view(7.24,.857,.635);
 if(m.bones.length<3){
   const sites=[];
   for(let i=0;i<3;i++){
     const x=(i-1)*2.212,p=s.group(null,x,0,-.531+i%2*.23),found=m.bones.includes(i);
     s.blob(p,0,0,1.26);
     for(let j=0;j<4;j++)s.box(p,0,.123+.214*j,0,2,.268,2.167,[0x8b5642,0xbe7751,0xdaab77,0xf3c78f][j],.12);
     if(found)bones(s,s.group(p,0,.955,0),shuffled[i],ivory,0x895840);
     else{
      for(let j=0;j<11;j++){
       const z=.413*sin(j*1.721);
       s.ball(p,.517*cos(j*.902),.857,z,.334,.27,.321,j%2?0xb7814a:0xbf9362);
      }
      for(let j=0;j<4;j++)s.ball(p,(j-1.5)*.26,1.118,.11*sin(j*2.9),.153,.066,.098,ivory);
     }
     const n=found?parts[shuffled[i]]:'Site '+(i+1);
     s.label(p,n,0,.52,1.157,1.45,.472,found?green:'#71432c',white);
     if(m.p===1&&!found){
       const uncover=()=>run('dig',i);
       s.tap(p,uncover,'Brush '+n.toLowerCase());s.drag(p,uncover);
     }
     sites.push(p);
   }
   if(m.p===1){
    const b=s.group(null,0,.511,1.563);
    brush(s,b);s.label(b,'Brush',0,.053,.67,1.37,.414);
    s.tap(b,()=>s.note('Drag the brush onto a site or tap the rock.'),'Brush');
    dragTo(s,b,sites,i=>run('dig',i));
    s.note(m.msg||'Drag the brush or swipe across a site.');
   }
   return;
 }
 const done=m.slots.length===3;
 const tray=s.group(null,0,0,done?0:-1.052);
 s.box(tray,0,.29,0,6.63,.543,2.173,wood,.12);
 s.box(tray,0,.549,0,6.4,.166,2.051,gold,.061);
 const targets=[];
 for(let i=0;i<3;i++){
   const p=s.group(tray,(i-1)*2.057,.684,0),placed=m.slots.includes(i);
   s.box(p,0,-.024,0,2.03,.117,1.945,0x524840,.066);
   bones(s,s.group(p,0,.106,0),i,placed?ivory:0x83776b,0x544135);
   s.label(p,placed?parts[i]:'Frame '+(i+1),0,.03,.941,1.72,.428,placed?green:'#6f4a30',white);
   if(!placed)s.tap(p,()=>run('slot',i),'Frame '+(i+1));
   targets.push(p);
 }
 if(done){
   if(!s.reduced)s.tick(t=>tray.rotation.x=min(.46,.96*t));
   else tray.rotation.x=.46;
   tray.position.y=.34;
   return;
 }
 shuffled.forEach((i,k)=>{
   if(m.slots.includes(i))return;
   const part=s.group(null,(k-1)*1.977,.207,1.382);
   s.box(part,0,.006,0,1.904,.22,1.332,m.selected===i?gold:teal,.119);
   bones(s,s.group(part,0,.184,0),i,ivory);
   s.label(part,parts[i],0,.141,.905,1.5,.43);
   s.tap(part,()=>run('select',i),parts[i]);
   dragTo(s,part,targets,j=>{
    if(m.slots.includes(j))return;
    run('select',i);run('slot',j);
   });
 });
}
function lakeModel(s,m,{run,cool}){
 s.theme('forest');s.view(7.52,.48,1.081);
 const g=s.group(null,0,0,-.22);
 const land=s.group(g,0,.045,0);
 s.ball(land,0,0,0,3.4,.232,2.02,0xc28d4a);
 s.ball(land,0,.125,0,3.287,.232,1.989,0x8db846);
 s.ball(land,-.828,.28,.231,1.952,.192,1.479,0x36a8e8);
 for(let i=0;i<3;i++)disc(s,land,-.88,.463-i*.021,.31,.267+i*.296,.014,0xa3ecf5);
 for(let j=0;j<3;j++){
   const x=-1.06+1.07*j,h=j===1?1.43:.985;
   s.cyl(land,x,.22+h/2,-1.231,.022,.86,h,0x6a8471,7);
   s.cyl(land,x,.247+h*.856,-1.231,.01,.277,h*.31,ivory,7);
 }
 for(let j=0;j<7;j++)tree(s,land,1.624+.59*cos(j*2.084)+j*.058,.26,-.991+j*.319,.48+.115*(j%3));
 const star=sun(s,g,-2.245,2.441,-.857,.506);
 if(m.p===1&&!m.day){
  s.tap(star,()=>run('warm'),'Warm the lake');s.action('Warm the lake',()=>run('warm'),true);
 }
 if(m.day){
  const dots=light(s,0xfbf4ba);
  for(let j=0;j<11;j++){
    const b=s.ball(g,0,0,0,.043,.045,.044,dots);
    const f=t=>{
      const a=(.091*j+t*.33)%1;
      b.position.set(-1.56+2.926*a,.542+1.923*sin(1.447*a),.483+.14*cos(6*a+j));
    };
    f(0);if(!s.reduced)s.tick(f);
  }
  if(m.day===1){
    s.label(g,m.cool+' °C',1.483,2.482,0,1.48,.49,green,white);
    dial(s,m.cool,0,30,5,cool,0x368ac2,['Cool','Warm']);
    s.action('Observe the air',()=>run('cloud'),true);
    s.note(m.msg.includes('10 °C')?m.msg:'Slide the dial to cool the rising moist air. The dots represent invisible vapor.');
  }
 }
 if(m.day>=2){
  const cloud=s.group(g,1.627,2.484,0);
  for(let i=0;i<7;i++)s.ball(cloud,(i-3)*.279,.25*cos(i*2.093),.081*sin(i*3),.484,.41+.154*cos(i*2),.435,m.day===2?0xf6f9ff:0x95bbd7);
  if(!s.reduced)s.tick(t=>cloud.position.x=1.57+.158*sin(.76*t));
  if(m.day===2){s.tap(cloud,()=>run('rain'),'Let the droplets grow');s.action('Let the droplets grow',()=>run('rain'),true)}
  if(m.day===3){
   const drops=light(s,0x74ccff);
   for(let j=0;j<29;j++){
     const d=s.ball(g,.552+(j*13%29)*.068,.42+(j*17%29)*.063,.051+.44*cos(3*j),.029,.094,.028,drops);
     if(!s.reduced)s.tick(t=>d.position.y=.528+1.731*((2.267*j+4e4-t*1.36)%1));
   }
  }
 }
}
export function expedition(s,kind,m,ctl){
 const {title,labels,run,mystery}=ctl;
 s.tell(title);
 if(!m.p){
   s.note('Make a prediction');
   for(const n of labels)s.action(n,()=>run('prediction',n));
 }else if(m.p===1)s.note(m.msg||'Run your investigation');
 else{
  const record=m.mystery;
  s.note(m.msg);
  if(!record.open)s.action('Try an evidence mystery',()=>run('mystery-open'));
  else if(!record.solved){
   s.tell(mystery.question);
   s.note(record.missed.length?'Clue: '+mystery.clue:'Use your observations. This bonus does not change your score.');
   for(const [i,choice] of mystery.choices.entries())s.action(choice,()=>run('mystery-answer',i),false,record.missed.includes(i));
  }else{s.tell('Case solved!');s.note(mystery.why)}
  s.action('Save discovery',()=>run('save'),true);
 }
 const readout=m.mystery.open?(m.mystery.solved?mystery.why:mystery.question+' '+mystery.choices.join('. ')):title+' '+(m.msg||'');
 s.listen?.(()=>s.ctx.say(readout,undefined,'guide',true));
 if(kind==='fossil')fossilDig(s,m,ctl);
 else lakeModel(s,m,ctl);
}
