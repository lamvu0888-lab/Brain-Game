// Small side trips. Each district owns one instanced environment, a transfer
// project, and walk-up exhibits that open the original learning activities.
import * as T from 'three';
import {nav as walkMap} from './nav.mjs';
import {dispose} from './render.js';

const {PI,sin,cos,min,max,hypot}=Math;
const TAU=PI*2, up=new T.Vector3(0,1,0), V=(...a)=>new T.Vector3(...a);
const butter=0xffdc62,cream=0xfff1d5,red=0xf54c44,blue=0x238eac,ink=0x213953;
const cocoa=0x683838,wood=0xac653b,honey=0xe99c47,leaf=0x6aaf32,green=0x257c58,snow=0xf4fbff;
const trips={
 farm:{
  ground:'#7fae43',path:'#d1a269',tint:0x36854b,
  prompt:'Pick three apples, then press them into juice!',
  collect:'Pick apple',part:'apples',finish:'Press juice',again:'Make more juice',
  result:'Three apples made a jug of juice!',
  exhibits:[['apple','Apple Farm'],['animal','Animal Rescue'],['array','Flower rows'],['gardenbook','Garden story']]
 },
 beach:{
  ground:'#f2cb8e',path:'#f9e0af',tint:0x007499,
  prompt:'Fill your bucket, then build a sandcastle!',
  collect:'Scoop sand',part:'scoops',finish:'Build castle',again:'Fly the flag',
  result:'Three towers! A castle for the crabs.',
  exhibits:[['float','Float lab'],['treasure','Treasure'],['reefbook','Reef story'],['tower','Lighthouse']]
 },
 city:{
  ground:'#81ad76',path:'#cdb8a3',tint:0x3556b0,
  prompt:'Find three parts to launch a rocket!',
  collect:'Fit part',part:'parts',finish:'Launch rocket',again:'Launch again',
  result:'Three, two, one… lift off!',
  exhibits:[['museum','Museum'],['space','Planets'],['robot','Rover lab'],['rocket','Moon ferry']]
 },
 mountain:{
  ground:'#d7eaef',path:'#bed8e9',tint:0xb34442,
  prompt:'Roll three snowballs to make a snowman!',
  collect:'Roll snowball',part:'snowballs',finish:'Add hat & scarf',again:'Wave hello',
  result:'You made a snow friend!',
  exhibits:[['weather','Weather'],['fossil','Fossil dig'],['water','Ice lab'],['clock','Cable clock']]
 },
 dream:{
  ground:'#9b97dc',path:'#e3bbdf',tint:0x7951b8,
  prompt:'Find the three crystals and wake the rainbow!',
  collect:'Take crystal',part:'crystals',finish:'Wake rainbow',again:'Make a wish',
  result:'The rainbow is shining again!',
  exhibits:[['story','Dragon Tales'],['word','Word Monster'],['shadow','Shadows'],['mosaic','Tile studio']]
 }
};
const order=[[-1.72,3.83],[-4.45,1.15],[4.6,-1.35]];
const magnets=[[-5.8,-7.5],[5.6,-7.5],[-8,4.75],[8,4.75]];
const limits=[-9.8,9.8,-8.65,10.25];

export function district({id,state,save,play,say,notify,win,travel,activity,reduced,quality}){
 const trip=trips[id], farm=id==='farm',mountain=id==='mountain',beach=id==='beach',city=id==='city',dream=id==='dream';
 if(!trip)throw Error('Unknown trip');
 const low=quality==='low',root=new T.Group(),obstacles=[],frames=[],stops=new Map();
 const spawn={x:0,z:8},nav=walkMap(obstacles,limits);
 const block=(x,z,w,d=w)=>obstacles.push({x,z,w,d});
 let seed=3141592;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 function group(p,x=0,y=0,z=0){
  const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;
 }

 // Stage each shape into instance tables keyed by parent and prototype. A
 // moving assembly can still rotate as one pivot with its children batched.
 const groups=new Map(),scratch=new T.Object3D();
 const templates={
  box:new T.BoxGeometry(),
  ball:new T.SphereGeometry(1,low?9:12,low?6:8),
  crown:new T.IcosahedronGeometry(1,0),
  tuft:new T.DodecahedronGeometry(1,0),
  disc:new T.CylinderGeometry(1,1,1,low?12:18),
  trim:new T.TorusGeometry(1,.048,6,24),
  cone:new T.CylinderGeometry(.015,1,1,low?10:16),
  cap:new T.CylinderGeometry(.75,1,1,14),
  stone:new T.OctahedronGeometry(1,0)
 };
 const finishMat=new T.MeshStandardMaterial({roughness:.74});
 const shineMat=new T.MeshBasicMaterial({toneMapped:false});
 function form(p,type,c,x,y,z,w,h=w,d=w,a=0,b=0,k=0,glow=false){
   const n=type+Number(glow);
   if(!groups.has(p))groups.set(p,new Map());
   const byType=groups.get(p);
   if(!byType.has(n))byType.set(n,{type,glow,list:[]});
   scratch.position.set(x,y,z);scratch.scale.set(w,h,d);scratch.rotation.set(a,b,k);
   scratch.updateMatrix();
   byType.get(n).list.push([scratch.matrix.clone(),new T.Color(c)]);
 }
 function seal(){
  for(const [p,tables] of groups)for(const {type,glow,list} of tables.values()){
   const obj=new T.InstancedMesh(templates[type],glow?shineMat:finishMat,list.length);
   for(let i=0;i<list.length;i++){obj.setMatrixAt(i,list[i][0]);obj.setColorAt(i,list[i][1])}
   obj.castShadow=!glow&&!low&&p===landscape;
   obj.receiveShadow=!glow;
   p.add(obj);
  }
  groups.clear();
 }
 const box=(p,...a)=>form(p,'box',...a),ball=(p,...a)=>form(p,'ball',...a);
 const cyl=(p,...a)=>form(p,'disc',...a),cone=(p,...a)=>form(p,'cone',...a);
 const crown=(p,...a)=>form(p,'crown',...a);
 const cap=(p,...a)=>form(p,'cap',...a);
 const ring=(p,c,x,y,z,r,tilt=PI/2,b=0)=>form(p,'trim',c,x,y,z,r,r,r,tilt,b);
 function pole(p,c,x,y,z,u,v,w,r){
   const dir=V(u-x,v-y,w-z),len=dir.length(),rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(up,dir.normalize()));
   cyl(p,c,(x+u)/2,(y+v)/2,(z+w)/2,r,len,r,rot.x,rot.y,rot.z);
 }
 const landscape=group(root);
 const die=(p,c,x,y,z,s)=>form(p,'tuft',c,x,y,z,s,s,s,.19,.5);
 const shadowMarks=[];
 const base=(x,z,r,d=r)=>shadowMarks.push([x,z,r,d]);
 const point2=(x,z)=>({x,z});
 function canvas(w,h){
  if(typeof document==='undefined')return null;
  const node=document.createElement('canvas');node.width=w;node.height=h;return node.getContext('2d');
 }
 const texture=ctx=>{
  const m=new T.CanvasTexture(ctx.canvas);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m
 };
 function floor(){
  const size=low?512:1024;
  const ctx=canvas(size,size);
  if(ctx){
   const span=size/25;
   ctx.scale(span,span);ctx.translate(12.5,12.5);
   ctx.fillStyle=trip.ground;ctx.fillRect(-13,-13,26,26);
   for(let j=0;j<440;j++){
    const x=26*rand()-13,z=26*rand()-13,r=rand()*2.5+.01;
    const grad=ctx.createRadialGradient(x,z,0,x,z,r);
    grad.addColorStop(0,j%2?'#36164422':'#ffeea138');grad.addColorStop(1,'#ffffff00');ctx.fillStyle=grad;
    ctx.fillRect(x-r,z-r,2*r,2*r);
   }
   ctx.lineJoin='round';ctx.lineCap='round';
   ctx.beginPath();
   for(const [x,z] of [[0,11],[-8,5.7],[8,5.7],[-6,-6],[6,-6],[0,-4]]){
    ctx.moveTo(0,.36);ctx.quadraticCurveTo(x*.12,z*.72,x,z);
   }
   ctx.moveTo(-5,2);ctx.lineTo(4.9,0);
   ctx.lineWidth=2.73;ctx.strokeStyle='#80574161';ctx.stroke();
   ctx.strokeStyle=trip.path;ctx.lineWidth=2.58;ctx.stroke();
   if(city){
    ctx.strokeStyle='#8265544f';ctx.lineWidth=.018;
    for(let y=-12;y<=12;y+=.66)for(let x=-12;x<=12;x+=.66)ctx.strokeRect(x,y,.66,.66);
   }
   for(let i=0;i<18500;i++){
    const x=rand()*25-12.5,z=rand()*25-12.5;
    ctx.fillStyle=i%2?'#41254b25':'#fffcd643';ctx.fillRect(x,z,.02+rand()*.11,.02+rand()*.05);
   }
   for(const [x,z,r,d] of shadowMarks){
    ctx.save();ctx.translate(x,z);ctx.scale(r,d);
    const grad=ctx.createRadialGradient(0,0,0,0,0,1);
    grad.addColorStop(0,'#271b42a8');grad.addColorStop(.53,'#40264070');grad.addColorStop(1,'#45274500');
    ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore();
   }
  }
  const mat=new T.MeshStandardMaterial(ctx?{map:texture(ctx),roughness:.95}:{color:trip.ground});
  const ground=new T.Mesh(new T.PlaneGeometry(25,25),mat);
  ground.rotation.x=-PI/2;ground.receiveShadow=true;root.add(ground);
  box(landscape,beach?0xd7a667:dream?0xc79dcf:0x90785c,0,-.56,0,25,1.1,25);
 }
 function sign(p,title,y,z,w=2.45){
  const h=w*.255;
  box(p,cocoa,0,y,z,w+.07,h+.06,.11);
  const ctx=canvas(512,132);
  if(!ctx)return;
  ctx.fillStyle=trip.tint?'#'+trip.tint.toString(16).padStart(6,'0'):'#446884';ctx.fillRect(0,0,512,132);
  ctx.strokeStyle='#ffdab1';ctx.lineWidth=5;ctx.strokeRect(8,8,496,116);
  ctx.fillStyle='#fffce6';ctx.font='bold 55px system-ui,sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(title,256,64,457);
  const img=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(ctx),toneMapped:false}));
  img.position.set(0,y,z+.062);p.add(img);
 }
 function register(key,p,tx,tz,label,action){
  p.userData.action='trail:'+key;
  stops.set(key,{key,p,tx,tz,label,action});
 }
 const count=()=>Number(Boolean(progress.pieces&1))+Number(Boolean(progress.pieces&2))+Number(Boolean(progress.pieces&4));
 const record=v=>v&&typeof v==='object'&&!Array.isArray(v);
 if(!record(state.projects))state.projects={};
 if(!record(state.projects[id]))state.projects[id]={pieces:0,done:false};
 const progress=state.projects[id];
 progress.done=progress.done===true;
 progress.pieces=progress.done?7:Number(progress.pieces)&7;
 let time=0,burst=-10;
 const pieceNodes=[],levels=[],spinners=[];
 function clue(){
  if(progress.done)return 'Try a sign for a new adventure, or visit the map.';
  if(count()===3)return trip.finish+' at the gold diamond!';
  return trip.prompt;
 }


 // Foliage, props and silhouettes share the same meadow coordinate system.
 const L=landscape;
 function tree(x,z,h,palette){
  const p=L;
  base(x,z,h*.4);cyl(p,cocoa,x,.34*h,z,.047*h,.68*h,.047*h);
  if(mountain){
   for(let j=0;j<4;j++){
    const y=h*(.38+j*.15),width=h*(.29-.043*j);
    cone(p,j%2?0x22566a:0x28736e,x,y,z,width,h*.43,width);
    cone(p,snow,x,y+h*.068,z,width*.8,h*.36,width*.8);
   }
  }else if(beach){
   for(let j=1;j<9;j++)cap(p,wood,x,h*.078*j,z,h*.055,.08*h,h*.055);
   for(let i=0;i<10;i++){
    const a=i*2.4,k=i%2?1:-1;
    for(let j=0;j<4;j++){
     const f=(j+.3)*.127;
     form(p,'tuft',k===1?0x46ad55:0x87c631,x+sin(a)*h*f,(.72+sin(f*6.7)*.09+f*k*.11)*h,z+cos(a)*h*f,h*(.09-.012*j),.035*h,.135*h,j*.28-.34,a);
    }
   }
   for(let i=0;i<3;i++)ball(p,wood,x+sin(2.1*i)*.23,h*.65,z+cos(2.1*i)*.23,.16,.22,.16);
  }else{
   const colors=palette||(dream?[0xb92497,0xf683c3,0xd187ed,0x9772e2]:[0x398b45,0x5eb544,0x9cc939,0x84bb3a]);
   for(let i=0;i<7;i++){
    const a=i*2.4,r=(i<5?.21:.082)*h;
    const u=x+sin(a)*r,v=z+cos(a)*r,y=h*(.65+.21*(i/7)+.047*sin(i*3.6));
    if(i<4)pole(p,wood,x,h*.29,z,u,y,v,.026*h);
    form(p,'tuft',colors[i%colors.length],u,y,v,.216*h,.222*h,.214*h,a,.12,.36);
    if(!low)for(let j=0;j<4;j++)crown(p,colors[(i+1)%colors.length],u+sin(j*1.61)*h*.149,y+h*.085,v+cos(j*1.61)*h*.149,h*.094);
   }
  }
 }
 function pennant(p,x,y,z,c){
  cyl(p,cocoa,x,y+.42,z,.025,.89,.025);
  ball(p,butter,x,y+.88,z,.054);
  cone(p,c,x+.255,y+.65,z,.19,.5,.07,0,0,-PI/2);
 }
 function flower(x,z){
  const c=[0xffbe3a,0xec5071,0xb695ff,cream][Math.floor(4*rand())];
  const h=.22+rand()*.25;
  pole(L,green,x,0,z,x,h,z,.017);
  crown(L,leaf,x+.05,.12,z,.043,.135,.04,0,.42,-.69);
  for(let i=0;i<5;i++)crown(L,c,x+.067*sin(i*TAU/5),h+.063*cos(i*TAU/5),z,.06,.055,.059);
  crown(L,butter,x,h,z+.042,.054);
 }
 function bush(x,z){
   const r=.42+rand()*.53;
   for(let k=0;k<4;k++)die(L,mountain?snow:beach?0xb89a7d:dream?0x956bbf:k%2?leaf:green,x+sin(1.57*k)*r*.55,.33*r,z+cos(1.57*k)*r*.58,.62*r);
   base(x,z,r*1.3);
 }
 function environment(){
  // Place the outer terrain beyond the walkable border; no invisible gaps
  // in the floor between the exhibits, even with all projects complete.
  if(!beach&&!dream)box(L,mountain?0xdeedf3:city?0x658263:0x75a342,0,-.62,0,116,.98,116);
  if(dream)box(L,0xa38bdd,0,-3,0,120,.4,120);
  if(beach){
   const sea=new T.Mesh(new T.PlaneGeometry(146,146),new T.MeshStandardMaterial({color:0x1babb8,metalness:.18,roughness:.27}));
   sea.rotation.x=-PI/2;sea.position.y=-.18;root.add(sea);
   const ripples=group(root);
   for(let i=0;i<310;i++){
    const x=(rand()-.5)*86,z=(rand()-.5)*86;if(max(Math.abs(x),Math.abs(z))<12.7)continue;
    ball(ripples,i%5?0x56cbc7:0xcaf8ec,x,-.179,z,.18+rand()*.74,.021,.042);
   }
   for(let j=0;j<4;j++)for(let i=-12;i<=12;i++){
    const a=j*PI/2;
    const x=12.55*sin(a)+i*cos(a),z=12.55*cos(a)-i*sin(a);
    ball(L,0xe5c084,x,-.29,z,.93,.267,.85);
    ball(ripples,0xdff8ee,x+.52*sin(a),-.16,z+.52*cos(a),.83,.1,.74);
   }
   frames.push(t=>{ripples.position.x=.11*sin(t*1.2);ripples.position.z=.15*sin(t*1.4);ripples.position.y=.009*sin(t*1.21)});
   for(let i=0;i<5;i++){
    const x=-30+i*14,z=-21-10*rand();
    ball(L,0xc2ac62,x,-.47,z,4.7,1.22,4.1);
    tree(x,z,3.7+rand()*2);
   }
  }
  for(let i=0;i<28;i++){
   const a=i*TAU/28,r=25+rand()*12,x=sin(a)*r,z=cos(a)*r;
   const h=5+rand()*8;
   if(city){
    const w=3.2+rand()*3;
    box(L,[0x748db5,0x90afce,0xbcc8df,0x5d799c][i%4],x,h*.54,z,w,h*1.24,w);
    box(L,0xcfe4f7,x,h*1.17,z,w*.74,.69,w*.74);
    if(i%3===1)cyl(L,ink,x,h*1.27,z,.066,h*.29,.066);
    for(let k=1;k<h*1.09;k+=.92)box(L,0x486d9f,x,k,z,w+.04,.32,w+.04);
   }else if(dream){
    const y=rand()*4.5-1;
    for(let j=0;j<4;j++)form(L,'ball',j%2?0xffeff4:0xeadbff,x+j*1.8,y+rand()*1.3,z,3.8,1.9,2);
    if(i%3===1){
     cone(L,0x8266ba,x,y+3,z,3.36,7.43,3.6,PI);
     cyl(L,0xe5aff9,x,y+6.9,z,3.42,.62,3.64);
     for(let j=0;j<4;j++)cone(L,0x9168ca,x+cos(j*1.6)*2.2,y+8.1,z+sin(j*1.6)*2.2,.88,2.9,.88);
    }
   }else if(!beach){
    const tall=mountain?h*1.73:h*.69;
    const c=mountain?[0x7785a6,0x4d6d8e,0x66769a][i%3]:[0x428d57,0x659957,0x418754][i%3];
    cone(L,c,x,tall*.45,z,8,tall,8);
    if(mountain)cone(L,snow,x,tall*.82,z,2.8,tall*.355,2.8);
   }
  }
  for(let s of [-1,1]){
   for(let i=0;i<9;i++){
    if(!beach||i%3===0)tree(s*(10.82+rand()*.8),i*2.72-10.54,3.45+rand()*2.4);
    if(!beach&&i%2===1)tree(i*2.6-11,s*11.68,3.81+rand()*1.7);
   }
   for(let i=0;i<17;i++){
    bush(10.49*s,i*1.31-10.4);
    if(i%3===0||!beach)bush(i*1.3-10.5,11*s);
   }
  }
  for(let j=0;j<(low?95:230);j++){
   const x=21*rand()-10.5,z=20*rand()-10;
   if(hypot(x,z)<4||Math.abs(x)<2||Math.abs(z-.5)<1.75)continue;
   if(beach){
    if(j%4)continue;
    form(L,'crown',j%3?cream:0xeb9e77,x,.034,z,.126,.065,.101);
   }else if(mountain){
    form(L,'ball',snow,x,.008,z,.23,.067,.19);
   }else{
    if(j%4===0)flower(x,z);
    for(let i=-1;i<2;i++)crown(L,dream?0x888aea:i%2?0x88bf3e:leaf,x+i*.07,.089,z,.033,.17,.042,0,.28,-.37*i);
   }
  }
 }
 // Exhibits use physical signs so they still read with HUD controls off.
 function windowPane(p,x,y,z,w,h){
  box(p,cream,x,y,z,w+.12,h+.12,.104);
  box(p,0x4c849b,x,y,z+.049,w,h,.061);
  box(p,butter,x,y,z+.08,w,.044,.065);
  box(p,cream,x,y,z+.08,.057,h,.051);
  box(p,honey,x,y-h/2-.08,z+.018,w+.32,.124,.22);
 }
 function stripedAwning(p,x,y,z,w,c){
  for(let i=0;i<11;i++){
   const u=x+(i-5)*w/11,v=i%2?cream:c;
   box(p,v,u,y,z,w/11+.01,.093,1.26,.34);
   ball(p,v,u,y-.22,z+.58,w/21,.174,.066);
  }
 }
 function exhibit(x,z,i){
  const [key,label]=trip.exhibits[i],p=group(root,x,0,z),c=trip.tint;
  const a=x<0?.38:-.38;p.rotation.y=a;
  const big=i<2;
  if(big){
   block(x,z,4.84,3.85);base(x,z,3.96,2.48);
   if(beach){
    box(p,0xf5d490,0,.113,0,3.89,.23,2.84);
    for(let side of [-1,1]){
      for(let front of [-1,1])cyl(p,wood,1.49*side,1.4,front,.09,2.8,.09);
      box(p,cream,1.48*side,.7,0,.17,.93,2.16);
    }
    box(p,0x31869a,0,1.34,-1,3.2,2.37,.12);
    box(p,i?0xff7d68:0x71bfb1,0,.64,1,3.26,1.07,.38);
    box(p,honey,0,1.18,1,3.51,.14,.64);
    cone(p,i?0xfc7157:0x1997ad,0,3.07,0,2.45,1.12,2.44);
    stripedAwning(p,0,2.44,1,3.35,i?red:blue);
    for(let j=0;j<8;j++)ball(p,j%2?butter:0x64d87c,-1.19+j*.31,1.33,.99,.144);
    pennant(p,0,3.57,0,i?blue:red);
   }else if(city){
    cyl(p,i?0x4f75aa:0xe0e7e9,0,1.79,0,1.95,3.58,1.95);
    for(let j=0;j<3;j++){
     cyl(p,blue,0,1.02+j,0,1.993,.58,1.993);
     cyl(p,cream,0,1.32+j,0,2.02,.146,2.02);
    }
    ball(p,0x317bb9,0,3.61,0,1.79,1.21,1.79);
    for(let j=0;j<13;j++){
     const b=j*TAU/13;
     cyl(p,cream,sin(b)*1.99,1.8,cos(b)*1.99,.116,3.61,.116);
    }
    cyl(p,i?0x35bad1:butter,0,3.53,0,2.08,.32,2.08);
    if(i){
     pole(p,ink,0,4,0,1.17,5.52,0,.338);
     pole(p,cream,.22,4.44,0,1.16,5.55,0,.43);
     pole(p,blue,1.16,5.55,0,1.4,5.81,0,.512);
    }else{
     const atom=group(p,0,5.8,0);
     for(let j=0;j<3;j++)ring(atom,butter,0,0,0,1.023,0,j*PI/3);
     ball(atom,red,0,0,0,.38);ball(atom,blue,0,1,0,.16);
     frames.push(t=>{atom.rotation.y=t*.52;atom.rotation.z=.39});
    }
   }else{
    const walls=mountain?0x9e5132:dream?0xffd6e4:i?0xec9934:0xc54330;
    const roof=mountain?0x4c657d:dream?0x6d45ac:0x355c60;
    box(p,walls,0,1.54,0,3.85,3.09,2.68);
    for(let s of [-1,1]){
     for(let k=0;k<6;k++)box(p,cream,s*(.16+.266*k),1.5,1.35,.044,3.04,.065);
     box(p,cream,s*1.83,1.54,1.36,.163,3.09,.174);
     box(p,roof,s*1.056,3.62,0,2.65,.22,3.38,0,0,-s*.62);
     box(p,mountain?snow:honey,s*1.056,3.71,1.686,2.77,.215,.14,0,0,-s*.62);
     if(mountain)box(p,snow,s*1.074,3.76,0,2.75,.19,3.39,0,0,-s*.62);
     if(!mountain)for(let j=0;j<7;j++)box(p,ink,s*1.057,3.672,1.46-j*.49,2.7,.11,.041,0,0,-s*.62);
     windowPane(p,s*1.28,1.58,1.436,.676,.84);
    }
    box(p,walls,0,3.04,0,1.95,1.96,2.69,0,0,PI*.25);
    box(p,cream,0,.967,1.42,1.71,1.94,.18);
    box(p,mountain?cocoa:dream?0x8464ca:red,0,.89,1.52,1.45,1.78,.13);
    box(p,cream,0,.88,1.61,.075,1.81,.057);
    if(farm)for(const d of [-1,1])box(p,cream,0,.89,1.61,2.17,.106,.07,0,0,d*.86);
    else windowPane(p,0,1.26,1.61,.665,.53);
    if(!farm)box(p,cocoa,1,3.77,-.66,.565,1.456,.55);
    if(!farm)box(p,mountain?snow:honey,1,4.4,-.66,.703,.284,.694);
    if(dream||mountain)pennant(p,0,4.29,0,butter);
   }
   sign(p,label,2.31,city?2.15:beach?1.73:1.62,2.84);
   register(key,p,x+sin(a)*2.8,z+cos(a)*2.8,()=>label,()=>activity(key));
  }else{
   block(x,z,2.8,2.06);base(x,z,2.33,1.41);
   for(let s of [-1,1])cyl(p,wood,s*1.11,1.28,0,.076,2.56,.076);
   box(p,cream,0,.427,0,2.32,.86,1.09);
   box(p,wood,0,.911,0,2.63,.136,1.13);
   stripedAwning(p,0,2.525,0,2.85,i===2?red:blue);
   sign(p,label,2.12,.69,2.62);
   for(let j=-2;j<3;j++){
    const q=j%2?butter:c;
    box(p,q,.37*j,1.25,0,.306,.505,.51,0,.08,-.07*j);
    box(p,cream,.37*j,1.418,.255,.245,.06,.032);
   }
   register(key,p,x+sin(a)*1.98,z+cos(a)*1.98,()=>label,()=>activity(key));
  }
 }


 function apple(p,x=0,y=0,z=0){
   for(let s of [-1,1])ball(p,red,x+s*.069,y,z,.156,.194,.174);
   pole(p,cocoa,x,y+.09,z,x+.055,y+.31,z,.016);
   crown(p,leaf,x-.043,y+.22,z,.114,.057,.061,0,.32,-.38);
 }
 function chicken(x,z,k){
  const g=group(root,x,.015,z);
  ball(g,cream,0,.388,0,.247,.29,.359);
  ball(g,cream,0,.58,.209,.201);
  for(let s of [-1,1]){
   ball(g,ink,s*.095,.602,.38,.029);
   ball(g,honey,s*.204,.392,-.035,.077,.153,.194);
   cyl(g,honey,s*.116,.099,0,.029,.17,.029);
   ball(g,honey,s*.12,.031,.012,.058,.026,.083);
  }
  cone(g,honey,0,.538,.437,.074,.175,.052,PI/2);
  for(let i=0;i<3;i++)ball(g,red,0,.78,.15+i*.063,.055,.081,.05);
  frames.push(t=>{
   g.position.x=x+.67*sin(t*.81+k);g.position.z=z+.38*cos(t*.81+k);
   g.rotation.y=.72*cos(t*.81+k);g.rotation.x=.16+.147*sin(5*t+k);
  });
 }
 function landmarks(){
  if(farm){
   // Windmill with sailcloth paddles.
   const x=.43,z=-9.8;
   cap(L,0xf5d699,x,2.48,z,1.68,4.95,1.68);
   cone(L,0x44777a,x,5.558,z,1.665,1.43,1.665);
   ring(L,cocoa,x,4.95,z,1.34);ring(L,cocoa,x,1.44,z,1.58);
   windowPane(L,x,1,z+1.53,.754,1.685);
   const rotor=group(root,x,4.243,z+1.79);
   for(let j=0;j<4;j++){
    const a=PI*.5*j;
    box(rotor,wood,-sin(a)*1.305,cos(a)*1.305,0,.087,2.71,.156,0,0,a);
    box(rotor,cream,-sin(a)*1.8+.218*cos(a),cos(a)*1.8+.218*sin(a),.02,.455,1.78,.1,0,0,a);
    for(let k=0;k<5;k++)box(rotor,honey,-sin(a)*(1+k*.4)+.232*cos(a),cos(a)*(1+k*.4)+.232*sin(a),.11,.482,.043,.042,0,0,a);
   }
   ball(rotor,red,0,0,.22,.289);
   frames.push(t=>rotor.rotation.z=.6+t*.38);
   block(x,-8.45,3.22,1.34);base(x,z,2.38);
   for(let u of [-1,1]){
    for(let i=0;i<8;i++){
     const z=2.5-i*.98;
     cyl(L,wood,u*7.58,.52,z,.087,1.04,.087);
     if(i===7)break;
     for(let k of [.29,.76])box(L,honey,u*7.58,k,z-.5,.1,.14,1.08);
    }
    block(u*7.58,-.957,.28,7.24);
    for(let i=0;i<11;i++){
     const z=2.385-i*.566;
     ball(L,0xf2912e,u*(8.52+.091*sin(i)),.236,z,.316,.25,.306);
     crown(L,green,u*8.52,.47,z,.19,.087,.155);
    }
    chicken(u*6.4,.3,u);
   }
  }else if(beach){
   const x=1,z=-17.4;
   ball(L,0xab8769,x,-.45,z,3.85,1.11,3.32);
   for(let j=0;j<5;j++)cyl(L,j%2?red:cream,x,1.2+j*1.14,z,1.25-j*.089,1.15,1.25-j*.089);
   cyl(L,blue,x,6.16,z,1.32,.25,1.32);
   cyl(L,butter,x,6.77,z,.815,1.17,.815);
   for(let i=0;i<8;i++)cyl(L,cocoa,x+sin(i*.785)*.86,6.77,z+cos(i*.785)*.86,.052,1.17,.052);
   cone(L,red,x,7.84,z,1.312,1.05,1.312);
   pennant(L,x,8.21,z,red);
   for(let s of [-1,1]){
    const x=s*7.34,z=s*1.39;
    block(x,z,1.015);base(x,z,1.76);
    cyl(L,cream,x,1.11,z,.05,2.22,.05);cone(L,s>0?0xefa734:0xf5747c,x,2.472,z,1.53,.663,1.53);
    for(let k=0;k<12;k++){
     const a=k*TAU/12;
     pole(L,cream,x,2.83,z,x+sin(a)*1.441,2.161,z+cos(a)*1.441,.029);
     ball(L,k%2?cream:s===1?0xeea42b:0xf5747c,x+sin(a)*1.373,2.13,z+cos(a)*1.373,.401,.133,.377);
    }
    for(let k=0;k<7;k++)box(L,k%2?cream:blue,x+s*.758,.018,z-.87+k*.295,.996,.034,.293);
   }
   for(let i=0;i<4;i++){
    const x=i*4.45-7,z=-1.4+2.08*sin(i*4.94),g=group(root,x,0,z);
    ball(g,0xe55a37,0,.167,0,.249,.146,.158);
    for(let s of [-1,1]){
     ball(g,red,.304*s,.192,0,.103);
     for(let k=0;k<3;k++)cyl(g,red,.164*s,.095,k*.107-.114,.027,.245,.027,0,0,-.91*s);
     ball(g,ink,.106*s,.294,.073,.042);
    }
    frames.push(t=>{g.position.x=x+.65*sin(t*1.8+i);g.position.y=.028*Math.abs(sin(t*10))});
   }
  }else if(mountain){
   for(let side of [-1,1]){
    cyl(L,wood,side*9,3.6,-8.2,.226,7.2,.226);
    pole(L,ink,-9,7,-8.2+side*.65,9,7,-8.2+side*.65,.037);
    const car=group(root,0,5.6,-8.2+side*.65);
    box(car,side<0?red:blue,0,0,0,1.45,1.25,1.06);
    box(car,ink,0,.13,0,1.489,.605,1.087);
    box(car,snow,0,.7,0,1.58,.168,1.189);
    for(let j=-1;j<=1;j++)box(car,honey,j*.63,.11,.54,.04,.644,.044);
    pole(car,ink,0,.745,0,0,1.4,0,.055);
    frames.push(t=>car.position.x=side*8.7*sin(.35*t+.38));
   }
   const j=group(root);
   for(let i=0;i<(low?65:180);i++){
    const scale=.016+rand()*.038;
    crown(j,snow,rand()*23-11.5,rand()*9,rand()*24-12,scale);
   }
   frames.push(t=>{j.position.y=-(t*.72%4.45);j.position.x=.37*cos(t*.53)});
  }else if(city){
   const tram=group(root);
   for(let x=-2;x<=2;x+=2){
    box(tram,cream,x,2.75,-10.15,1.96,1.217,1.322);
    box(tram,0x2f779c,x,2.882,-10.15,1.99,.57,1.34);
    box(tram,0xf7aa38,x,2.367,-10.15,1.97,.157,1.358);
    for(let d of [-1,1])box(tram,cream,x+.45*d,2.882,-9.47,.058,.657,.051);
   }
   for(let x=-16;x<=16;x+=4)cyl(L,0x596479,x,1.1,-10.15,.168,2.21,.168);
   box(L,0x334c6b,0,1.96,-10.15,44,.27,1.56);
   frames.push(t=>tram.position.x=16*sin(.24*t));
   for(let side of [-1,1]){
    const x=side*8,z=.87;block(x,z,.75);base(x,z,1);
    cyl(L,ink,x,1.3,z,.069,2.6,.069);cyl(L,blue,x,.25,z,.163,.49,.163);
    ball(L,cream,x,2.74,z,.26);
    box(L,side===1?red:blue,x+.473*side,1.88,z,.735,1.123,.06);
    die(L,butter,x+.473*side,1.88,z+.084,.255);
   }
  }else if(dream){
   for(let i=-1;i<=1;i++){
    const x=i*1.99,z=-10+Math.abs(i)*.72,h=4.3+(!i?2.17:0);
    cyl(L,cream,x,h/2,z,1.066,h,1.066);
    for(const y of [h*.37,h*.75,h-.19])ring(L,honey,x,y,z,1.07);
    for(let k=0;k<3;k++){
     const a=(k-1)*.84;
     ball(L,0x5954b0,x+sin(a)*1.046,h*.58,z+cos(a)*1.046,.232,.612,.219);
    }
    cone(L,i?0xa452c4:0x5267c6,x,h+1.123,z,1.44,2.67,1.44);
    pennant(L,x,h+2.4,z,butter);
   }
   const motes=group(root);
   for(let i=0;i<92;i++)form(motes,'stone',0xfff093,rand()*19-9.5,.62+rand()*4,rand()*20-10,.049,.118,.052,0,0,0,true);
   frames.push(t=>{motes.position.y=.28*sin(2*t);motes.rotation.y=t*.08});
  }
 }


 // Each glowing ring is a world-space interaction, including on the return
 // trip. A partial project reappears in exactly the same physical stage.
 const focus=group(root,0,0,-3.15),ready=group(focus),done=group(focus),award=group(focus);
 const sparkle=group(focus);
 const jewels=[0xff7d86,0xffde51,0x52efed];
 block(0,-3.15,2.85,1.922);base(0,-3.15,2.49,1.61);
 function gem(p,i,x,y,z){
  form(p,'stone',jewels[i],x,y,z,.32,.677,.32);
  form(p,'stone',cream,x-.081,y+.17,z+.161,.066,.154,.066,0,0,0,true);
 }
 function rocketPart(p,i){
  if(!i){
   cyl(p,red,0,.378,0,.44,.56,.44);
   for(let j of [-1,1]){
    box(p,red,.513*j,.33,0,.195,.68,.34,0,0,j*.33);
    cyl(p,ink,.57*j,.086,0,.15,.17,.155);
   }
  }else if(i===1){
   cyl(p,cream,0,.562,0,.434,1.12,.434);
   ball(p,ink,0,.63,.405,.23,.23,.05);
   ring(p,blue,0,.63,.461,.233,0);
   ball(p,snow,-.053,.707,.466,.049);
  }else{
   cone(p,red,0,.478,0,.44,.952,.44);
   ball(p,butter,0,.93,0,.055);
  }
 }
 function marker(p,y){
  const b=group(p,0,y,0);
  form(b,'stone',butter,0,0,0,.166,.253,.166,0,0,0,true);
  ring(b,cream,0,0,0,.273,0);
  spinners.push({b,y});
  return b;
 }
 const touchMat=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,transparent:true,opacity:0});
 function resource(x,z,i){
  const mount=group(root,x,0,z),sprite=group(mount);
  const d=farm?1.035:.81;
  const obstacle={x,z,w:1.24,d:1.09};
  obstacles.push(obstacle);base(x,z,d*(mountain?.74:1.54));
  const halo=group(mount);ring(halo,butter,0,.047,0,d);
  // Make the hollow ring and the gap under its floating marker tappable.
  const hit=new T.Mesh(templates.disc,touchMat);
  const h=city||dream?2.26:1.63;
  hit.scale.set(.63,h,.63);hit.position.set(0,h/2,farm?.773:0);halo.add(hit);
  pieceNodes.push({mount,sprite,halo,obstacle});
  if(farm){
   tree(x,z,3.014);
   sprite.position.set(0,1.486,.626);apple(sprite);sprite.scale.setScalar(1.78);
  }else if(mountain){
   sprite.position.y=.465;ball(sprite,snow,0,0,0,.48);
   for(let k=0;k<6;k++)crown(sprite,0xcbe7fe,.395*sin(k),.099*cos(k),.252*cos(k),.079);
  }else if(beach){
   ball(mount,0xedbc6e,0,.025,0,.64,.118,.54);
   sprite.position.y=.35;cap(sprite,i===0?red:i===1?blue:butter,0,0,0,.302,.52,.302,PI);
   ring(sprite,cream,0,.22,0,.326);ball(sprite,0xf2c681,0,.225,0,.311,.108,.311);
   pole(sprite,wood,0,.204,0,.19,.659,.127,.036);
   ring(sprite,red,.205,.696,.146,.116,0);
  }else{
   cyl(mount,city?ink:0x7760a7,0,.118,0,.621,.26,.621);
   ring(mount,butter,0,.253,0,.546);
   sprite.position.y=city?.28:1.016;
   if(city)rocketPart(sprite,i);else gem(sprite,i,0,0,0);
  }
  const emblem=marker(halo,farm?1.519:city||dream?2.1:1.43);
  if(farm)emblem.position.z=1.291;
  const start=sprite.position.clone();
  let picked=-10;
  frames.push(t=>{
   if(progress.pieces&(1<<i)){
    const u=min(1,max(0,(t-picked)/.812));
    sprite.visible=!reduced&&u<1;halo.visible=false;
    if(!sprite.visible)return;
    sprite.position.lerpVectors(start,V(-x,.6,-3.15-z),u);
    sprite.position.y+=sin(PI*u)*(mountain?.13:2.04);
    if(mountain)sprite.rotation.x=-10*u;
   }else if(dream){sprite.rotation.y=t;sprite.position.y=1.016+.111*sin(t*2+i)}
  });
  register('piece'+i,mount,x,z+(farm?1.74:1.32),()=>trip.collect+' · '+count()+'/3',()=>{
   if(progress.pieces&(1<<i))return;
   picked=time;progress.pieces|=1<<i;save();play(mountain?'swoosh':'collect');refresh();
   notify(count()===3?clue():count()+' of 3 '+trip.part+'!');
  });
 }
 function project(){
  const signNames={farm:'Juice press',beach:'Sandcastle',city:'Launch pad',mountain:'Snow friend',dream:'Wish stones'};
  sign(focus,signNames[id],.39,1.003,2.099);
  cyl(focus,trip.tint,0,.132,0,1.189,.271,1.189);
  ring(focus,butter,0,.244,0,1.155);
  const badge=marker(ready,1.239);badge.position.z=1.054;
  if(farm){
   for(let s of [-1,1])box(focus,cocoa,s*.651,.986,0,.152,1.435,.23);
   box(focus,wood,0,1.662,0,1.51,.176,.341);
   cyl(focus,wood,0,1.883,0,.071,.676,.071);
   box(focus,honey,0,2.15,0,.66,.074,.072);
   cap(focus,honey,0,.468,0,.53,.411,.53,PI);
   ring(focus,cocoa,0,.625,0,.562);
   cyl(done,0xf39921,0,.959,.556,.312,.68,.312);
   cyl(done,cream,0,1.321,.556,.281,.073,.281);
   ring(done,honey,.329,.948,.554,.16,0);
  }
  if(beach){
   ball(focus,0xe8a95a,0,.254,0,1.268,.297,1.047);
   for(let k=0;k<7;k++){
    const m=k*TAU/7;
    ball(focus,k%2?cream:0xff9682,sin(m),.38,.85*cos(m),.15,.092,.086);
   }
   pennant(done,0,2.074,0,red);
  }
  if(mountain){
   for(let s of [-1,1]){
    pole(done,wood,s*.31,1.319,0,s*1.04,1.657,0,.061);
    pole(done,wood,s*.89,1.587,0,s*.94,1.812,0,.043);
    ball(done,ink,s*.124,1.879,.243,.048);
    ball(done,0xfc98a1,s*.166,1.742,.238,.055);
   }
   cone(done,0xff7620,0,1.782,.413,.068,.345,.063,PI/2);
   cyl(done,ink,0,2.045,0,.413,.089,.413);
   cyl(done,ink,0,2.218,0,.282,.303,.282);
   cyl(done,red,0,2.122,0,.289,.076,.289);
   cyl(done,red,0,1.566,0,.376,.142,.376);
   box(done,red,.205,1.387,.387,.172,.49,.095,0,0,.25);
  }
  if(dream){
   for(let i=0;i<6;i++){
    const c=[red,0xff894b,butter,0x75d35e,0x72d7fd,0xc58afd][i];
    const arch=new T.Mesh(new T.TorusGeometry(8.91-.324*i,.184,6,45,PI),new T.MeshBasicMaterial({color:c}));
    arch.position.set(0,2.08,-6.87);done.add(arch);
   }
   for(let s of [-1,1])for(let j=0;j<8;j++)ball(done,cream,s*(8+(rand()-.5)*3.64),1+rand(),-6.53,1.47,1.26,1.29);
  }
  for(let i=0;i<3;i++){
   const g=group(award);levels.push(g);
   const x=(i-1)*.64;
   if(farm)apple(g,x*.56,.731,0);
   if(mountain){
    const r=[.546,.427,.311][i];
    ball(g,snow,0,[.708,1.324,1.802][i],0,r);
    if(i<2)ball(g,ink,0,[.785,1.25][i],r,.053);
   }
   if(city)rocketPart(g,i);
   if(dream)gem(g,i,x,1.275-Math.abs(x)*.419,0);
   if(beach){
    const tx=[0,-.749,.749][i],h=i===0?1.653:1.15;
    cap(g,0xf7c268,tx,.39+h/2,0,.439,h,.439);
    cyl(g,0xe99740,tx,.417+h,0,.411,.128,.411);
    for(let j=0;j<7;j++)box(g,0xfac271,tx+.311*sin(j*.897),h+.553,.311*cos(j*.897),.182,.16,.153);
    ball(g,cocoa,tx,h-.036,.368,.093,.168,.044);
   }
  }
  for(let i=0;i<26;i++){
   const a=TAU*i/26;
   form(sparkle,'stone',jewels[i%3],sin(a)*1.39,.35+rand()*1.639,cos(a)*1.39,.054,.14,.054,a,a,.41,true);
  }
  if(city){
   for(let s of [-1,1]){
    cyl(focus,ink,s*.994,1.288,-.366,.062,2.44,.062);
    ball(focus,red,s*.994,2.539,-.366,.115);
   }
   cone(sparkle,0xff8c16,0,.74,0,.295,1.44,.295,PI);
  }
  done.visible=progress.done;
  frames.push(t=>{
   const seconds=max(0,t-burst);
   sparkle.visible=!reduced&&seconds<1.669;
   sparkle.rotation.y=seconds*2.6;
   sparkle.position.y=seconds*1.35;
   if(city){
    const u=min(1,seconds/5);
    award.position.y=u<.6?14*((u/.6)**2):14*((1-u)/.4)**2;
    if(u<.6)sparkle.position.y=award.position.y-1.27;
   }else if(seconds<2.6){
    done.rotation.y=.21*sin(7.1*seconds)*(1-seconds/2.6);
   }else done.rotation.y=0;
  });
  register('finish',focus,1.03,-1.258,()=>progress.done?trip.again:count()===3?trip.finish:signNames[id]+' · '+count()+'/3',()=>{
   if(count()!==3){say(trip.prompt);notify(trip.prompt);return}
   const first=!progress.done;progress.done=true;
   burst=time;refresh();notify(trip.result);
   if(city)play('swoosh');
   if(first){win(id);save()}else if(!city)play('success');
  });
 }
 function refresh(){
  let rocketY=.264;
  for(let i=0;i<3;i++){
   const collected=!!(progress.pieces&(1<<i));
   const {mount,sprite,halo,obstacle}=pieceNodes[i];
   mount.userData.action=collected?null:'trail:piece'+i;
   sprite.visible=halo.visible=!collected;
   if((mountain||beach)&&collected&&obstacles.includes(obstacle))obstacles.splice(obstacles.indexOf(obstacle),1);
   levels[i].visible=(city||dream)?collected:count()>i;
   // Rest the nose on the pad if it was found before the other parts.
   if(city&&collected){levels[i].position.y=rocketY;rocketY+=[.644,1.098,.953][i]}
  }
  done.visible=!!progress.done;
  ready.visible=!progress.done;
  if(farm)award.visible=!progress.done;
  sparkle.visible=false;
 }
 environment();landmarks();project();
 magnets.forEach(([x,z],i)=>exhibit(x,z,i));
 order.forEach(([x,z],i)=>resource(x,z,i));
 floor();seal();refresh();
 const active=key=>stops.has(key)&&!(key.startsWith('piece')&&progress.pieces&(1<<Number(key.slice(-1))));
 function near(pos){
   let best=null,d=1.921;
   for(const {key,tx,tz,label} of stops.values()){
    if(!active(key))continue;
    const q=hypot(pos.x-tx,pos.z-tz);
    if(q<d){best={id:key,label:label()};d=q}
   }
   return best;
 }
 function tick(dt,t){
   if(reduced)return;
   time=t;
   for(const {b,y} of spinners){b.rotation.y=.19*sin(t*2.32);b.position.y=y+.081*sin(t*3.41)}
   for(const run of frames)run(t);
 }
 return {root,spawn,nav,obstacles,tick,near,hint:clue,
  interact(key){if(active(key))stops.get(key).action()},
  target(key){const p=stops.get(key);return active(key)?point2(p.tx,p.tz):null},
  dispose(){
   root.traverse(o=>{if(o.isInstancedMesh)o.dispose()});
   dispose(root);
  }
 };
}
