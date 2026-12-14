import * as T from 'three';
import {batch} from './render.js';

// Salt-stained boards share one grain map. Turn alternate boards around
// to break up the pattern between seams.
function driftwood(){
 const canvas=document.createElement('canvas');
 canvas.width=512;canvas.height=96;
 const c=canvas.getContext('2d');
 let seed=731;
 const r=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296);
 c.fillStyle='#e6d7c5';c.fillRect(0,0,512,96);
 for(let i=0;i<690;i++){
  const x=r()*600-120,y=r()*96,w=r()*180;
  c.strokeStyle=i%3?'#53283926':'#fff7d28a';
  c.lineWidth=.12+r()*1.53;c.beginPath();c.moveTo(x,y);
  c.bezierCurveTo(x+w*.32,y+r()*5-2.5,x+w*.76,y+r()*5-2.5,x+w,y+1);c.stroke();
 }
 for(const [x,y] of [[74,24],[365,66]]){
   for(let k=1;k<7;k++){
    c.beginPath();c.ellipse(x,y,k*4,k*1.34,0,0,Math.PI*2);
    c.lineWidth=k===1?3:1;c.strokeStyle='#673b3461';c.stroke();
   }
 }
 c.fillStyle='#52213455';c.fillRect(0,0,512,3);c.fillRect(0,94,512,2);
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
 texture.anisotropy=4;return texture;
}

// The quay stands on piles below the island's edge. Keep the wet planks
// level with the paths and leave a broad landing in front of the boathouse.
export function harbor(root){
 const deck=new T.Group(),wood=driftwood(),quay=new T.Group(), fleet=[],birds=[], mats=new Map();
 const material=c=>{
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.68}));
  return mats.get(c);
 };
 const oak=0xa76036,trim=0xffd392,rope=0xffe4a7,iron=0x284356;
 const cube=new T.BoxGeometry(),pole=new T.CylinderGeometry(1,1,1,10),orb=new T.SphereGeometry(1,12,8);
 function part(g,geo,c,x,y,z,a,b,d){
   const o=new T.Mesh(geo,material(c));o.position.set(x,y,z);o.scale.set(a,b,d);o.castShadow=o.receiveShadow=true;g.add(o);return o;
 }
 const plank=(g,c,...p)=>part(g,cube,c,...p);
 const pin=(g,c,x,y,z,r,h)=>part(g,pole,c,x,y,z,r,h,r);
 const pebble=(g,c,...p)=>part(g,orb,c,...p);
 for(let i=0;i<42;i++){
   const z=13.29+i*.254;
   for(let j=0;j<3;j++){
    const x=-9.1+j*3.1;
    const board=plank(deck,[0xb78051,0xcc8a55,0xc19265,0xb9764c][(i*3+j)%4],x,-.104,z,3.087,.22,.245);
    board.rotation.y=i%2?Math.PI:0;
    Object.assign(board.material,{name:'quay',map:wood,bumpMap:wood,bumpScale:.044,roughness:.37});
    for(const a of [-1,1])pin(quay,iron,x+a*1.43,.009,z,.022,.009);
   }
 }
 for(let s of [-1,1]){
   const x=-6+s*4.54;
   for(let j=0;j<8;j++){
    let z=13.56+j*1.41;
    pin(quay,oak,x,-.21,z,.153,2.13);
    for(let h of [.53,.61,.69,.85])pin(quay,h===.85?trim:rope,x,h,z,.167,.069);
    if(j<7)for(let k=0;k<6;k++){
      const y=u=>.6-.234*Math.sin(u*Math.PI/6);
      plank(quay,rope,x,(y(k)+y(k+1))*.5,z+(k+.5)*.235,.056,.058,.274).rotation.x=-Math.atan2(y(k+1)-y(k),.235);
    }
   }
   const ring=part(quay,new T.TorusGeometry(.309,.082,8,32),0xeb5042,x,.524,14.965,1,1,1);
   ring.rotation.y=Math.PI/2;
   for(let i=0;i<4;i++){
    const a=i*Math.PI/2;
    part(quay,new T.TorusGeometry(.309,.086,6,5,.46),0xffefcb,x,.524,14.965,1,1,1)
      .rotation.set(a-.23,Math.PI/2,0);
   }
   const bird=new T.Group(),ink=0x172943,milk=0xfff9e2;
   bird.position.set(-6+s*2.44,.741,16.37);
   for(const a of [-1,1]){
     pebble(bird,0xff9918,a*.14,.055,.1,.132,.062,.214);
     pebble(bird,ink,a*.332,.445,0,.087,.298,.118).rotation.z=.5*a;
     pebble(bird,milk,a*.13,.88,.195,.183,.22,.134);
     pebble(bird,ink,a*.133,.93,.315,.051,.058,.035);
     pebble(bird,0xffffff,a*.132,.951,.349,.015,.015,.009);
   }
   pebble(bird,ink,0,.45,0,.331,.43,.303);
   pebble(bird,milk,0,.435,.171,.269,.362,.162);
   pebble(bird,ink,0,.89,0,.356,.33,.317);
   pebble(bird,0xffaf16,0,.812,.322,.108,.057,.119);
   pin(bird,s===1?0xe64339:0x37baa5,0,.632,0,.325,.102);
   batch(bird);bird.userData.action='enter:pier';root.add(bird);birds.push(bird);
   for(let i=0;i<3;i++){
    const xx=-6+s*(2.44+i*.66),z=16.37;
    pin(quay,oak,xx,.359,z,.397,.73);
    for(let y of [.11,.55,.708])pin(quay,iron,xx,y,z,.405,.053);
    pin(quay,trim,xx,.73,z,.343,.023);
   }
 }
 for(let j=0;j<3;j++){
  const g=new T.Group();g.position.set([4.8,-14,13.5][j],-.58,[29.65,17,24.85][j]);g.rotation.y=[.08,-.75,-.65][j];root.add(g);
  g.scale.setScalar(j===2?1.08:.94);
  pebble(g,0x773922,0,0,0,2,.54,.823);
  pebble(g,[0xb8412b,0x236ea1,0x279477][j],0,.16,0,1.98,.405,.826);
  pebble(g,trim,0,.33,0,2.03,.245,.851);
  pebble(g,oak,0,.39,0,1.89,.23,.728);
  pin(g,oak,0,2.33,0,.052,3.7);
  plank(g,oak,0,1,0,3.31,.082,.069);
  for(const s of [-1,1]){
    const verts=[],idx=[];
    for(let row=0;row<=9;row++)for(let col=0;col<=9;col++){
      const t=row/9,u=col/9,i=row*10+col;
      verts.push(s*(.08+u*1.55*(1-t)),1.1+t*(s===1?2.89:2.32),.38*Math.sin(u*Math.PI)*(1-t));
      if(col&&row)idx.push(i-11,i-10,i,i-11,i,i-1);
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();
    part(g,geo,s===1?0xfff5ce:0xffce84,0,0,0,1,1,1).material.side=T.DoubleSide;
  }
  plank(g,0xeb4934,.29,4.06,0,.58,.257,.043);
  batch(g);fleet.push(g);
 }
 // Stone borders, paired planters and bronze caps frame the central paths.
 for(const side of [-1,1])for(const end of [-1,1]){
   for(let i=0;i<6;i++){
     let a=.52+i*.107,x=Math.cos(a)*4.46*side,z=Math.sin(a)*4.46*end;
     for(let k=0;k<3;k++){
       const p=plank(quay,k===2?0xf4dbb4:[0xb0907e,0xba9e8c,0xc5ac93][(i+k)%3],x,.072+k*.149,z,k===2?.44:.36,.141,.464);
       p.rotation.y=-side*end*a;
     }
   }
 }
 batch(quay);batch(deck);root.add(quay,deck);
 return {deck,tick:t=>{
   birds.forEach((b,i)=>{b.rotation.y=Math.PI+(i?1:-1)*.56+.23*Math.sin(t+i);b.rotation.z=.061*Math.cos(t*2+i)});
   fleet.forEach((g,i)=>{g.position.y=-.58+.065*Math.sin(t*1.45+i);g.rotation.z=.044*Math.sin(t+i);g.rotation.x=.048*Math.cos(t*1.25+i)});
 }};
}
