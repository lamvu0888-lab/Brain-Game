import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {spot} from './render.js';
const pi=Math.PI,V=(...a)=>new T.Vector3(...a);
const up=V(0,1,0);
function parts(){
 const chunks=[];
 function draw(g,c,pos,q=new T.Quaternion()){
   const geo=g.index?g.toNonIndexed():g;
   geo.applyQuaternion(q);geo.translate(...pos);
   const count=geo.attributes.position.count,tint=new T.Color(c),rgb=new Float32Array(count*3);
   for(let i=0;i<count;i++)tint.toArray(rgb,3*i);
   geo.setAttribute('color',new T.BufferAttribute(rgb,3));geo.deleteAttribute('uv');chunks.push(geo);
 }
 const box=(c,x,y,z,w,h,d)=>draw(new T.BoxGeometry(w,h,d),c,[x,y,z]);
 const bar=(c,a,b,r)=>{const d=V(...b).sub(V(...a));draw(new T.CylinderGeometry(r,r,d.length(),8),c,V(...a).lerp(V(...b),.5),new T.Quaternion().setFromUnitVectors(up,d.normalize()))};
 const ring=(c,x,y,z,r,w)=>draw(new T.TorusGeometry(r,w,7,28).rotateY(pi*.5),c,[x,y,z]);
 function mesh(){
  const shape=mergeGeometries(chunks);chunks.length=0;
  const m=new T.Mesh(shape,new T.MeshStandardMaterial({vertexColors:true,roughness:.47}));
  m.castShadow=m.receiveShadow=true;return m;
 }
 return {box,bar,ring,mesh};
}
export function bicycle(){
 const root=new T.Group(),{box,bar,ring,mesh}=parts();
 const paint=0xff5c33,gold=0xffbf36,cream=0xfff0be,steel=0x9bbac4,black=0x132d47;
 const wheels=[];
 for(const z of [-.38,.47]){
  ring(black,0,0,0,.279,.037);ring(cream,0,0,0,.25,.021);ring(paint,0,0,0,.23,.01);
  bar(gold,[-.08,0,0],[.08,0,0],.043);
  for(let i=0;i<7;i++){
   const y=Math.cos(i*pi/7)*.227,d=Math.sin(i*pi/7)*.227;
   bar(steel,[0,y,d],[0,-y,-d],.006);
  }
  const wheel=mesh();wheels.push(wheel);wheel.position.set(0,.312,z);root.add(wheel);
 }
 for(const s of [-1,1]){
  bar(black,[s*.061,.312,-.38],[s*.061,.616,0],.016);
  bar(paint,[s*.061,.312,-.38],[s*.061,.435,.08],.02);
  bar(paint,[s*.06,.312,.47],[0,.77,.35],.025);
 }
 bar(paint,[0,.433,.08],[0,.808,.343],.032);bar(paint,[0,.439,.08],[0,.62,0],.033);
 bar(paint,[0,.585,0],[0,.793,.345],.028);
 bar(steel,[0,.664,.374],[0,1.102,.306],.021);
 bar(steel,[-.21,1.102,.306],[.21,1.102,.306],.02);
 for(const s of [-1,1])bar(black,[.13*s,1.102,.306],[.251*s,1.102,.306],.029);
 box(0x522e31,0,.603,0,.199,.045,.226);ring(black,.039,.435,.08,.094,.013);
 for(let h=0;h<4;h++)box(h%2?0xcd712d:gold,0,.795+h*.048,.498,.32+h*.019,.038,.199+h*.013);
 box(cream,0,.98,.498,.368,.034,.241);
 const body=mesh();root.add(body);
 const shade=spot(.98);shade.scale.x=.53;root.add(shade);
 // The cranks counterbalance each other, keeping the pedals horizontal.
 const pedalsPair=[];
 for(let i=0;i<2;i++){
  box(black,(i?1:-1)*.12,0,0,.105,.037,.099);
  const foot=mesh();pedalsPair.push(foot);root.add(foot);
 }
 return {root,update(angle){
  for(const wheel of wheels)wheel.rotation.x=angle*1.64;
  pedalsPair.forEach((q,i)=>{const s=i?1:-1;q.position.set(0,.435+s*.116*Math.cos(angle),.08+s*.116*Math.sin(angle))});
 }};
}

function plank(words,color){
 const c=document.createElement('canvas');c.width=512;c.height=112;
 const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,512,112);
 ctx.strokeStyle='#f8d693';ctx.lineWidth=5;ctx.strokeRect(6,6,500,100);
 ctx.font='bold 57px BQ, sans-serif';ctx.fillStyle='#fff8df';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(words,256,57,463);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 return new T.Mesh(new T.PlaneGeometry(1.94,.422),new T.MeshBasicMaterial({map:tex,toneMapped:false}));
}
export function kiosk(town){
 const g=new T.Group(),{bar,box,mesh}=parts();
 bar(0x794128,[0,.02,0],[0,2.31,0],.084);bar(0xf6be44,[0,2.14,0],[0,2.29,0],.124);
 for(const [i,[title,color,id]] of [['Crystal Lake','#207178','lake'],['Play field','#ac4934','games'],['Learning Hall','#645092','learn']].entries()){
   const sign=plank(title,color);sign.position.set((i%2?1:-1)*.083,1.93-i*.478,.089);
   sign.userData.action='sign:'+id;
   box(0x64331b,sign.position.x,sign.position.y,0,2,.46,.15);
   g.add(sign);
 }
 g.add(mesh(),spot(.73));g.position.set(3.28,0,5.65);g.rotation.y=-.72;town.add(g);
}
export function mobileWeather(scene,quality){
 const count={low:130,balanced:340,high:680}[quality]||320;
 const coords=new Float32Array(count*3),v=new Float32Array(count*3);
 for(let i=0;i<v.length;i++)v[i]=Math.random();
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(coords,3));
 const m=new T.PointsMaterial({transparent:true,depthWrite:false});
 const snow=new T.Points(geo,m);scene.add(snow);snow.frustumCulled=false;snow.visible=false;
 const wrap=a=>a-Math.floor(a);
 return function update(t,player,type){
   const rain=type==='rain',glow=type==='glow',leaf=type==='leaves';
   snow.visible=rain||glow||leaf||type==='snow';
   if(!snow.visible)return;
   snow.position.copy(player);
   m.color.set(rain?0xa5dffc:glow?0xffeb72:leaf?0xff9441:0xffffff);m.opacity=rain?.61:glow?.91:.82;
   m.size=rain?.044:glow?.078:leaf?.089:.057;
   const n=glow||leaf?Math.floor(count*.19):count;
   geo.setDrawRange(0,n);
   for(let i=0;i<n*3;i+=3){
     const a=t*(1.3+v[i])*.65+v[i+2]*43;
     coords[i]=(v[i]-.5)*20+Math.sin(a)*(rain?.04:.55);
     coords[i+1]=glow?1.5+Math.sin(a)*.62+v[i+1]*1.55:.14+9*wrap(v[i+1]-t*(rain?.95:leaf?.116:.073));
     coords[i+2]=(v[i+2]-.5)*20+Math.cos(a)*.34;
   }
   geo.attributes.position.needsUpdate=true;
 };
}
