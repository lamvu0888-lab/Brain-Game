// A small open-top roadster. The driver faces local +Z and sits on Y=.42.
// Merge the painted chassis and share the wheel geometry across the four hubs.
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {spot} from './render.js';

export function townKart(){
 const root=new T.Group(),bits=[],wheels=[];
 root.name='Meadow racing kart';
 const paint=0xeb4629,cream=0xffe8ac,bronze=0xd87920,navy=0x173046,teal=0x107372,
  yellow=0xffc036,steel=0xabc2c6,tire=0x1a202f,stop=0xfc2a14,leather=0x693829;
 const pi=Math.PI,V=(...xyz)=>new T.Vector3(...xyz),up=V(0,1,0);
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.12});
 function paintPart(c,geo,x,y,z){
  const g=geo.index?geo.toNonIndexed():geo;
  g.translate(x,y,z);g.deleteAttribute('uv');
  const tint=new T.Color(c),count=g.attributes.position.count,rgb=new Float32Array(count*3);
  for(let i=0;i<count;i++)tint.toArray(rgb,i*3);
  g.setAttribute('color',new T.BufferAttribute(rgb,3));bits.push(g);
 }
 function block(c,x,y,z,w,h,d,r=.01,ax=0,az=0){
  const shape=r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d);
  paintPart(c,shape.rotateX(ax).rotateZ(az),x,y,z);
 }
 function bar(c,x,y,z,X,Y,Z,r,n=10){
  const v=V(X-x,Y-y,Z-z);
  const shape=new T.CylinderGeometry(r,r,v.length(),n);
  shape.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()));
  paintPart(c,shape,(x+X)/2,(y+Y)/2,(z+Z)/2);
 }
 function ring(c,x,y,z,r,t,ax=0,ay=0){
  paintPart(c,new T.TorusGeometry(r,t,7,24).rotateX(ax).rotateY(ay),x,y,z);
 }
 function fuse(){
  const shape=mergeGeometries(bits);bits.length=0;
  const m=new T.Mesh(shape,mat);m.castShadow=m.receiveShadow=true;return m;
 }
 // Sidewall pinstripes and a visible valve mark show actual wheel rotation.
 const radius=.158;
 bar(tire,-.073,0,0,.073,0,0,radius,24);
 for(const side of [-1,1]){
  ring(tire,.071*side,0,0,.139,.019,0,pi/2);
  ring(cream,.079*side,0,0,.111,.009,0,pi/2);
 }
 bar(steel,-.084,0,0,.084,0,0,.091,20);
 bar(navy,-.088,0,0,.088,0,0,.074,18);
 for(let i=0;i<5;i++){
  const a=i*pi*2/5;
  bar(yellow,.089,.021*Math.cos(a),.021*Math.sin(a),.089,.07*Math.cos(a),.07*Math.sin(a),.011,6);
 }
 bar(paint,.084,0,0,.102,0,0,.032,12);
 const wheel=fuse();
 for(const z of [-.341,.491])for(const side of [-1,1]){
  const roller=wheel.clone();
  roller.position.set(side*.358,radius,z);
  if(side<0)roller.rotation.y=pi;
  wheels.push(roller);root.add(roller);
 }
 // Seat and low footwell match the explorer's existing sit skeleton.
 block(navy,0,.17,.075,.653,.081,1.179,.037);
 block(teal,0,.268,-.229,.578,.196,.654,.067);
 block(paint,0,.343,-.217,.62,.096,.626,.042);
 block(leather,0,.387,-.046,.453,.066,.299,.029);
 block(leather,0,.531,-.211,.45,.334,.092,.044,-.15);
 block(cream,0,.686,-.241,.388,.029,.073,.014,-.15);
 block(paint,0,.293,.541,.548,.206,.333,.056);
 block(cream,0,.399,.541,.103,.012,.268,.005);
 block(cream,0,.294,.707,.103,.164,.013,.004);
 block(teal,0,.191,.713,.733,.091,.105,.041);
 block(cream,0,.17,.757,.483,.031,.031,.012);
 // Handle positions correspond to the animated hand sockets.
 bar(navy,0,.374,.463,0,.674,.226,.026);
 ring(navy,0,.674,.226,.137,.017,-.629);
 bar(steel,-.135,.674,.226,.135,.674,.226,.012);
 bar(steel,0,.674,.226,0,.563,.307,.012);
 bar(yellow,0,.662,.235,0,.69,.212,.038);
 for(const side of [-1,1]){
  block(paint,side*.277,.294,.074,.083,.179,.509,.039);
  block(cream,side*.317,.299,.074,.012,.041,.43,.005);
  block(cream,side*.292,.403,-.292,.035,.19,.03,.009,-.32);
  bar(bronze,side*.178,.316,.676,side*.178,.316,.719,.064,18);
  bar(0xfff9db,side*.178,.316,.719,side*.178,.316,.731,.048,18);
  block(navy,side*.219,.274,-.556,.164,.11,.045,.022);
  block(stop,side*.219,.283,-.583,.126,.064,.023,.011);
  block(yellow,side*.219,.293,-.595,.096,.011,.006,.003);
  bar(navy,side*.199,.347,-.405,side*.199,.547,-.481,.022);
  block(teal,side*.338,.554,-.499,.048,.127,.195,.018);
 }
 // Spoiler, checkered trim, plate and a star made of five tapered points.
 block(paint,0,.552,-.493,.682,.052,.173,.022,-.11);
 for(let i=0;i<12;i++)for(let row=0;row<2;row++){
  block((i+row)%2?cream:navy,(i-5.5)*.048,.579+(row-.5)*.0053,-.494+(row-.5)*.048,.048,.007,.048,0,-.11);
 }
 block(yellow,0,.261,-.578,.216,.112,.029,.014);
 bar(cream,0,.261,-.594,0,.261,-.601,.045,16);
 for(let i=0;i<5;i++){
  const a=2*pi*i/5;
  bar(bronze,0,.261,-.604,.033*Math.sin(a),.261+.033*Math.cos(a),-.604,.008,6);
 }
 const body=fuse();body.name='Striped chassis';root.add(body);
 if(typeof document!=='undefined'){
  const shadow=spot(.974,0x291736,.49);
  shadow.scale.x=.69;shadow.position.z=.071;root.add(shadow);
 }
 return {root,update(crank){
  const angle=crank/(1.95*radius);
  for(const wheel of wheels)wheel.rotation.x=angle;
 }};
}
