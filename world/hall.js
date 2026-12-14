// An open-air library. Each action goes back to the shared learning engines.
// Shelf IDs and individual book IDs are intentionally distinct.
import * as T from 'three';
import {nav} from './nav.mjs';
import {dispose} from './render.js';
import {cinemaBooks} from '../docs/cinema4-data.js';

const {PI,cos,sin,hypot}=Math;
const cream=0xffefd2,gold=0xf9b945,plum=0x553655,teal=0x19777c,rose=0xdb4356;
const books=[
 ['gardenbook',0x137049,'The Secret of the','Forgotten Garden'],
 ['bakerybook',0xae3e42,'The Fourth','Picnic Basket'],
 ['birthdaybook',0x723894,'The Invitation','with No Address'],
 ['reefbook',0x046c9d,'A Shell','by the Jetty'],
 ['marsbook',0x384698,'A Bridge','for Mars']
];
const shelves=[
 ['math','Math',-5.55,2.7,0xc34a2e],
 ['english','Reading',5.55,2.7,0x8e3990],
 ['science','Science',-6.85,-2.12,0x137260],
 ['logic','Logic',6.85,-2.12,0x325694],
 ['books','Stories',0,-.82,0x8640a3],
 ['museum','Museum',-4.02,7.37,0x975623],
 ['weekly','Weekly project',4.02,7.37,0x166c93]
];

export function hall({learn,activity,reduced,quality}){
 const root=new T.Group(),spawn={x:0,z:8.2},obstacles=[],targets=new Map(),frame=[];
 const low=quality==='low';
 let alive=true,seed=194456;
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function group(parent,x=0,y=0,z=0){
  const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
 }
 const garden=group(root);
 const shapes={
  box:new T.BoxGeometry(),orb:new T.SphereGeometry(1,12,8),
  leaf:new T.DodecahedronGeometry(1),crystal:new T.OctahedronGeometry(1),
  disc:new T.CylinderGeometry(1,1,1,low?14:24),
  arch:new T.TorusGeometry(1,.095,6,22,PI),
  loop:new T.TorusGeometry(1,.053,6,20),
  roof:new T.CylinderGeometry(.27,1,1,16)
 };
 const material=new T.MeshStandardMaterial({roughness:.7});
 const layers=new Map(),tmp=new T.Object3D();
 function draw(parent,shape,color,x,y,z,w,h=w,d=w,rx=0,ry=0,rz=0){
  if(!layers.has(parent))layers.set(parent,new Map());
  const out=layers.get(parent);
  if(!out.has(shape))out.set(shape,[]);
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d);
  tmp.rotation.set(rx,ry,rz);tmp.updateMatrix();
  out.get(shape).push([tmp.matrix.clone(),new T.Color(color)]);
 }
 const box=(p,...a)=>draw(p,'box',...a),orb=(p,...a)=>draw(p,'orb',...a);
 const disc=(p,...a)=>draw(p,'disc',...a),leaf=(p,...a)=>draw(p,'leaf',...a);
 function seal(){
  for(const [p,items] of layers)for(const [shape,list] of items){
   const mesh=new T.InstancedMesh(shapes[shape],material,list.length);
   list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
   mesh.castShadow=!low&&p===garden;mesh.receiveShadow=true;p.add(mesh);
  }
  layers.clear();
 }
 function paint(p,x,y,z,w,h,base,width,height,art,angle=0){
  if(typeof document==='undefined')return;
  const c=document.createElement('canvas');c.width=width;c.height=height;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#'+base.toString(16).padStart(6,'0');ctx.fillRect(0,0,width,height);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}));
  mesh.position.set(x,y,z);mesh.rotation.x=angle;p.add(mesh);
  art(ctx,map);
 }
 function label(p,text,c,y,z,w=2.46){
  box(p,gold,0,y,z,w+.073,.645,.09);
  paint(p,0,y,z+.048,w,.59,c,512,124,ctx=>{
   ctx.font='bold 66px system-ui, sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';
   ctx.fillStyle='#fff9dc';ctx.fillText(text,256,60,480);
   ctx.strokeStyle='#fdda90';ctx.lineWidth=4;ctx.strokeRect(7,7,498,110);
  });
 }
 function register(id,title,x,z,a,w,d,distance,open){
  const p=group(root,x,0,z);p.rotation.y=a;p.userData.action='trail:'+id;
  obstacles.push({x,z,w,d});targets.set(id,{x:x+sin(a)*distance,z:z+cos(a)*distance,title,open});return p;
 }
 function book([key,c,row1,row2],i){
  const info=cinemaBooks[key],x=(i-2)*3.85,z=-7.08+.15*Math.abs(i-2);
  const p=register(key,info.title,x,z,-.181*(i-2),2.68,1.59,1.75,()=>activity(key));
  // Marble dais, ribbon bookmark, spine bands, deckled page edges.
  disc(p,teal,0,.135,0,1.445,.27,1.224);disc(p,gold,0,.267,0,1.412,.084,1.197);
  disc(p,cream,0,.396,0,1.349,.196,1.122);
  box(p,cream,0,2,0,2.21,2.95,.44);
  for(const s of [-1,1])box(p,c,0,2,s*.244,2.357,3.08,.084);
  box(p,rose,.742,.641,.068,.183,.65,.035);
  disc(p,c,-1.123,2,0,.304,3.072,.307);
  for(const y of [.68,.832,3.183,3.32])disc(p,gold,-1.126,y,0,.314,.074,.314);
  for(let j=0;j<5;j++)box(p,0xd7ac74,1.105,2,(j-2)*.076,.012,2.94,.008);
  paint(p,.122,2,.294,2.046,2.969,c,448,650,(ctx,texture)=>{
   ctx.lineWidth=6;ctx.strokeStyle='#ffdb76';ctx.strokeRect(10,10,428,630);
   ctx.fillStyle='#fff8dd';ctx.font='bold 44px Georgia,serif';ctx.textAlign='center';
   ctx.fillText(row1,224,87,392);ctx.fillText(row2,224,145,388);
   ctx.fillStyle='#f5cd68';ctx.fillRect(28,178,392,381);
   ctx.font='bold 32px Georgia,serif';ctx.fillText('✦     '+(i+1)+'     ✦',224,609);
   const pic=new Image();
   pic.onload=()=>{
    if(!alive)return;
    const size=Math.min(pic.width,pic.height);
    ctx.drawImage(pic,(pic.width-size)*.5,(pic.height-size)*.5,size,size,35,185,378,367);
    texture.needsUpdate=true;
   };
   const file=info.asset?'cinema4/'+info.asset+'-1.webp':'daily4/festival.webp';
   pic.src=new URL('assets/'+file,document.baseURI).href;
  });
 }
 function pavilion([key,title,x,z,c]){
  const a=x===0?0:-Math.sign(x)*(z>6?.91:.61),portal=key==='museum'||key==='weekly';
  const p=register(key,title,x,z,a,2.72,2.54,2.17,()=>portal?activity(key):learn(key));
  disc(p,c,0,.182,0,1.356,.364,1.356);
  disc(p,cream,0,.49,0,1.169,.293,1.169);disc(p,gold,0,.663,0,1.268,.1,1.268);
  label(p,title,c,.553,1.18);
  const model=group(p,0,.73,0);
  if(key==='math'){
   for(const side of [-1,1])box(model,plum,side*.999,.85,0,.143,1.703,.17);
   for(const y of [.05,1.64])box(model,plum,0,y,0,2.149,.182,.216);
   for(let i=0;i<3;i++){
    box(model,gold,0,.38+.47*i,0,1.94,.066,.066);
    for(let j=0;j<5;j++)orb(model,[teal,rose,gold][i],-.772+j*.284+(j>i?.42:0),.38+.47*i,0,.129,.21,.213);
   }
  }else if(key==='science'){
   orb(model,0x008eb3,0,.92,0,.849);
   for(let i=0;i<13;i++){
    const a=i*2.4,t=i*.84;
    leaf(model,i%2?0x89cb57:0x50ac69,.765*sin(a)*cos(t),.92+.77*sin(t),.765*cos(a)*cos(t),.246,.313,.256);
   }
   draw(model,'loop',gold,0,.92,0,1,1,1,0,0,.19);
   frame.push(t=>model.rotation.y=t*.39);
  }else if(key==='logic'){
   const palette=[teal,gold,rose,cream,0x586acd];
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let j=-1;j<=1;j++)
     box(model,palette[(9+a+2*b+j)%5],.49*a,.814+.49*b,.49*j,.456,.456,.456);
   frame.push(t=>model.rotation.y=t*.318);
  }else if(key==='english'){
   for(const [letter,color,x,y] of [['A',teal,-.495,.496],['B',rose,.495,.496],['C',0x584295,0,1.461]]){
    box(model,gold,x,y,0,.951,.951,.936);
    paint(model,x,y,.471,.839,.839,color,192,192,ctx=>{
     ctx.fillStyle='#fffcdf';ctx.font='bold 156px Georgia,serif';ctx.textAlign='center';ctx.fillText(letter,96,152);
    });
   }
  }else if(key==='books'){
   for(let i=0;i<3;i++){
    const cover=[teal,rose,0x664898][i],r=(i-1)*.25;
    box(model,cream,0,.122+i*.258,0,1.7,.182,1.1,0,r);
    for(const y of [.022,.228])box(model,cover,0,y+i*.258,0,1.774,.064,1.177,0,r);
   }
   for(const s of [-1,1]){
    box(model,c,.514*s,1.014,0,1.169,.096,1.348,0,0,s*.34);
    box(model,cream,.505*s,1.115,0,1.102,.149,1.249,0,0,s*.34);
    for(let i=0;i<4;i++)box(model,plum,.466*s,1.188,i*.227-.279,.582,.013,.046,0,0,s*.34);
   }
   const gem=group(model,0,1.581);
   draw(gem,'crystal',gold,0,0,0,.208,.35,.208);
   frame.push(t=>{gem.rotation.y=t;gem.position.y=1.64+.12*sin(t*2)});
  }else if(key==='museum'){
   // A miniature classical portico for the fossil gallery.
   for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2)disc(model,cream,.788*i,.681,.494*j,.143,1.283,.143);
   box(model,c,0,.062,0,2.132,.151,1.482);box(model,c,0,1.354,0,2.132,.18,1.482);
   for(const s of [-1,1])box(model,teal,s*.568,1.617,0,1.323,.156,1.566,0,0,-s*.416);
   orb(model,cream,0,.646,0,.523,.513,.459);
   for(let i=0;i<9;i++)leaf(model,gold,.41*sin(i*.53),.646+.382*cos(i*.53),.363,.119);
  }else{
   // Bridge model.
   for(let i=-4;i<=4;i++)box(model,0xcb7745,i*.248,.414-.019*i*i,0,.244,.13,.97,0,0,-i*.15);
   for(let s of [-1,1])for(let j of [-1,1]){
    box(model,c,.778*s,.802,j*.43,.142,1.315,.146);
    orb(model,gold,.778*s,1.485,j*.43,.124);
    box(model,gold,.387*s,1.072,j*.43,.99,.081,.073,0,0,s*.533);
   }
  }
 }
 function landscape(){
  const G=garden;
  box(G,0x8cbd58,0,-.31,0,57,.534,57);
  box(G,cream,0,-.15,0,21,.27,22);
  for(let x=-10;x<=10;x++)for(let z=-9;z<=10;z++)
    box(G,[0xe4c495,0xf4d7ac,0xf1d1a3,0xf2d5ab][Math.floor(rnd()*4)],x,-.077,z,.983,.151,.982);
  for(const r of [2.02,2.242,4.846])draw(G,'loop',r===2.02?teal:gold,0,.003,-.82,r,r,.027,PI/2);
  for(let i=-3;i<=2;i++){
   const x=(i+.5)*3.85;
   box(G,cream,x,2.151,-8.52,.366,4.32,.39);
   for(const y of [.18,3.9,4.17])box(G,gold,x,y,-8.52,.518,.161,.5);
   orb(G,teal,x,6.33,-8.52,.292);
  }
  for(let i=-2;i<=2;i++){
   const x=i*3.85;
   draw(G,'arch',cream,x,4.08,-8.52,1.932,1.93,2.483);
   draw(G,'arch',gold,x,4.08,-8.309,1.923,1.919,.34);
   for(const s of [-1,1])box(G,teal,x+s*.952,6.097,-8.56,2.182,.21,1.321,0,0,-s*.41);
   draw(G,'crystal',gold,x,5.22,-8.51,.301,.511,.301);
   disc(G,gold,x,5.854,-8.51,.036,.849,.036);
   for(let j=-3;j<=3;j++)leaf(G,j%2?0x519b41:0x6eb647,x+j*.51,6.23-.167*Math.abs(j),-8.09,.49,.269,.421);
  }
  for(const s of [-1,1])disc(G,gold,1.44*s,4.991,-8.156,.031,.892,.031);
  label(G,'Learning Hall',teal,4.583,-8.015,3.641);
  for(let s of [-1,1]){
   for(let i=-4;i<=4;i++){
    const z=i*2.319, x=s*10.467;
    box(G,cream,x,1.728,z,.32,3.456,.32);
    box(G,gold,x,3.36,z,.483,.18,.483);
    for(let j=0;j<3;j++)box(G,teal,x+s*(j-1)*.615,3.62,z,.193,.196,2.388);
    box(G,0xa75b38,x,3.569,z,1.992,.136,.214);
    orb(G,0x6baf43,x,3.668,z,.819,.428,1.543);
    orb(G,0x468442,x,.362,z,.901,.639,1.497);
    for(let j=0;j<11;j++)leaf(G,[rose,gold,cream,0xf799c2][j%4],x-.632*s,.637+rnd()*.308,z+rnd()*2.31-1.155,.14);
   }
  }
  for(let i=0;i<49;i++){
   const a=i*2.4,r=15.45+rnd()*7.98,x=r*sin(a),z=r*cos(a),h=3.31+rnd()*5;
   disc(G,0x975632,x,h*.416,z,.251,h*.832,.251);
   for(let j=0;j<7;j++)leaf(G,i%5?[0x4e9b41,0x7bb743,0xaaca41][j%3]:[0xeb849f,0xe997bb,0xf6bdd2][j%3],
    x+sin(2.4*j)*1.247,h+.417*j-.8,z+cos(2.4*j)*1.222,1.61,1.422,1.492);
  }
  const petals=group(root);
  for(let i=0;i<(low?39:108);i++)leaf(petals,i%2?0xffd46c:0xf08aa7,rnd()*21-10.5,rnd()*8,rnd()*22-11,.046,.024,.078);
  frame.push(t=>{petals.rotation.y=t*.044;petals.position.y=-1.69+1.23*sin(t*.47)});
 }
 landscape();books.forEach(book);shelves.forEach(pavilion);seal();
 return {root,spawn,obstacles,nav:nav(obstacles,[-9.09,9.09,-7.14,10.1]),
  hint:()=> 'Tap a big book to read it, or pick a subject at a round table.',
  near(pos){
   let best=null,d=1.891;
   for(const [id,o] of targets){
    const delta=hypot(pos.x-o.x,pos.z-o.z);
    if(delta<d){best={id,label:o.title};d=delta}
   }
   return best;
  },
  target(id){const t=targets.get(id);return t?{x:t.x,z:t.z}:null},
  interact(id){targets.get(id)?.open()},
  tick(dt,t){if(!reduced)for(const f of frame)f(t)},
  dispose(){alive=false;root.traverse(o=>{if(o.isInstancedMesh)o.dispose()});dispose(root)}
 };
}
