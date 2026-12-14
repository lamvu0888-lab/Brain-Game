// The village green. A deterministic atlas carries path joints, grass and soft contact shadows.
import * as THREE from 'three';
const {sin,cos,PI,hypot,max,min,abs}=Math;
const circle=2*PI, V=(...a)=>new THREE.Vector3(...a), C=c=>new THREE.Color(c);
function canvas(n){
 const c=document.createElement('canvas');c.height=c.width=n;
 return c.getContext('2d',{willReadFrequently:true});
}
function texture(g) {
 const tex=new THREE.CanvasTexture(g.canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;return tex;
}
export function pathDistance(x,z){
 // Signed distance to the traffic-free street.
 const r=hypot(x,z)-4.12;
 const lane=abs(x-.42*sin(z*.38))-1.92;
 const east=max(abs(z-1.8+cos(x*.24)*.78)-1.35,abs(x)-12.3);
 const north=max(abs(z+5.7-.7*cos(x*.56))-1.24,abs(x)-11.7);
 const branch=max(abs(abs(x)-10.92)-1.08,z+5.55,-z-9.6);
 const pier=max(abs(x+min(6,2.2+(z-8)*.71))-1.14,7-z);
 return min(r,lane,east,north,branch,pier,max(abs(z-9.6-.35*cos(x*.61))-1.14,abs(x)-12));
}
function floorMap(g,r){
 const k=g.canvas.width/40;g.scale(k,k);g.translate(20,20);
 g.fillStyle='#59833e';g.fillRect(-20,-20,40,40);
 for(let i=0;i<1700;i++){
  let x=r()*40-20,z=r()*40-20,s=r()*1.95+.28;
  let grd=g.createRadialGradient(x,z,0,x,z,s);
  grd.addColorStop(0,r()>.5?'#d6cf6494':'#19573a9e');grd.addColorStop(1,'#93cc5d00');
  g.fillStyle=grd;g.fillRect(x-s,z-s,s*2,s*2);
 }
 for(let i=0;i<62000;i++){
  const x=r()*40-20,y=r()*40-20;
  g.fillStyle=r()>.44?'#d4df7680':'#153e2482';
  g.fillRect(x,y,.018+r()*.038,.034+r()*.042);
 }
 const sand=['#b09383','#b8aaa3','#ac9385','#bba896','#99877a','#c3b1a5','#ab9d97','#b5a292','#988f91','#b8a293'];
 const edge=['#886051','#a26c58','#af856c','#8e6b5d'];
 for(let row=0;row<121;row++){
  let z=row*.24-10.8;
  for(let x=-13-r()*.43;x<13;){
   let w=.28+.19*r(),d=pathDistance(x+w*.5,z+.12);
   if(d<.33+r()*.1){
    const border=d>-.13;
    g.fillStyle=border?'#4b5440':'#645453';g.fillRect(x-.018,z-.018,w+.036,.276);
    g.fillStyle=border?edge[Math.floor(r()*edge.length)]:sand[Math.floor(r()*sand.length)];
    const cut=.018+r()*.045;
    g.beginPath();g.roundRect(x+.008,z+.009,w-.017,.218,[cut,.064-cut*.75,cut,.033]);g.fill();
    g.strokeStyle='#ffe5c486';g.lineWidth=.018;g.beginPath();g.moveTo(x+.021,z+.155);g.lineTo(x+.032,z+.047);g.quadraticCurveTo(x+.05,z+.019,x+.123,z+.019);g.lineTo(x+w-.043,z+.019);g.stroke();
    g.strokeStyle='#49273348';g.lineWidth=.021;g.beginPath();g.moveTo(x+w-.028,z+.091);g.lineTo(x+w-.032,z+.169);g.quadraticCurveTo(x+w-.043,z+.217,x+w-.119,z+.217);g.lineTo(x+.062,z+.217);g.stroke();
    if(cut<.024){
     g.strokeStyle='#4a383366';g.lineWidth=.012;g.beginPath();g.moveTo(x+.114,z+.015);g.lineTo(x+.162,z+.068);g.lineTo(x+.148,z+.1);g.lineTo(x+.237,z+.177);g.stroke();
    }
    for(let j=0;j<7;j++){
     g.fillStyle=r()>.58?'#fff6da35':'#49374530';
     g.fillRect(x+.032+r()*(w-.099),z+.041+.153*r(),.031+.021*r(),.018+.015*r());
    }
   }
   x+=w;
  }
 }
 // Labyrinth of concentric stone rings around the fountain.
 for(let i=0;i<3;i++){
  const radius=1.59+i*.29, n=30+i*5;
  for(let j=0;j<n;j++){
   g.save();g.rotate(circle*(j/n+i*.31));g.beginPath();
   g.arc(0,0,radius,-PI/n,PI/n);g.arc(0,0,radius+.294,PI/n,-PI/n,true);g.closePath();
   g.strokeStyle='#694f47';g.lineWidth=.023;
   g.fillStyle=(i===1?(j%5?'#d5bba2':'#c28a44'):edge[Math.floor(r()*edge.length)]);
   g.fill();g.stroke();g.restore();
  }
 }
 const img=g.getImageData(0,0,g.canvas.width,g.canvas.height);
 for(let i=0;i<img.data.length;i+=4){
  const f=(r()-.5)*27;
  img.data[i]+=f;img.data[i+1]+=f;img.data[i+2]+=f;
 }
 g.putImageData(img,0,0);
}
function foliageTexture(r){
 const g=canvas(256);
 g.translate(128,128);
 for(let i=0;i<148;i++){
  const a=r()*circle,d=(1-r()**2)*96,x=d*cos(a),y=d*sin(a);
  g.save();g.translate(x,y);g.rotate(a+r()*1.74-.87);
  const l=8+r()*20,s=.19*l+r()*.29*l,b=144+Math.floor(111*r());
  g.fillStyle='rgb('+b+','+b+','+b+')';g.beginPath();g.moveTo(-l,0);g.bezierCurveTo(-l/2,-s*1.6,l*.6,-s,l,0);
  g.bezierCurveTo(l*.4,s,-l*.5,s*1.6,-l,0);g.fill();
  g.fillStyle='#ffffff44';g.beginPath();g.moveTo(-l,0);g.bezierCurveTo(-l/2,-s*1.6,l*.6,-s,l,0);g.fill();
  g.restore();
 }
 return texture(g);
}

// Stream primitives into a small number of draw calls with per-vertex colour.
// Normals are transformed separately so foliage receives soft gradient lighting.
class Batch{
 constructor(){this.p=[];this.n=[];this.col=[];this.uv=[];this.idx=[]}
 vert(p,n,col,f=1,u=0,v=0){
  this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.col.push(col.r*f,col.g*f,col.b*f);this.uv.push(u,v)
 }
 add(geo,pos,sc,color,q){
  const off=this.p.length/3, v=V(),n=V(),c=C(color),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).multiply(sc);n.fromBufferAttribute(geo.attributes.normal,i).divide(sc).normalize();
   if(q){v.applyQuaternion(q);n.applyQuaternion(q)}
   this.vert(v.add(pos),n,c,.82+.18*(p.getY(i)+.5));
  }
  if(geo.index)for(let t of geo.index.array)this.idx.push(t+off);
  else for(let i=0;i<p.count;i++)this.idx.push(i+off);
 }
 mesh(mat){
  const geo=new THREE.BufferGeometry();
  for(const [key,attr,width] of [['position',this.p,3],['normal',this.n,3],['color',this.col,3],['uv',this.uv,2]])geo.setAttribute(key,new THREE.Float32BufferAttribute(attr,width));
  geo.setIndex(this.idx);
  const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,...mat}));
  o.castShadow=o.receiveShadow=true;return o
 }
}
export function land(ctx){
 const {root,obstacles}=ctx,low=ctx.quality==='low',high=ctx.quality==='high';
 let seed=30265;
 const r=()=>((seed=Math.imul(48271,seed)+173)>>>0)/4294967296;
 const terrain=canvas(low?1024:2048);floorMap(terrain,r);
 const solid=new Batch(),distant=new Batch(),leaf=new Batch(),grass=new Batch(),petal=new Batch();
 const orb=new THREE.IcosahedronGeometry(1,1),rock=new THREE.DodecahedronGeometry(1,0),cube=new THREE.BoxGeometry(1,1,1),rod=new THREE.CylinderGeometry(1,1,1,7),cone=new THREE.CylinderGeometry(.14,1,1,8);
 const up=V(0,1,0), shade=(c,f)=>C(c).multiplyScalar(f);
 const angle=(x=0,y=0,z=0)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));
 const box=(x,y,z,w,h,d,c,q)=>solid.add(cube,V(x,y,z),V(w,h,d),c,q);
 const ball=(x,y,z,w,h,d,c,geom=orb,b=solid,q)=>b.add(geom,V(x,y,z),V(w,h,d),c,q);
 const beam=(a,b,rad,c,geo=rod)=>solid.add(geo,a.clone().lerp(b,.5),V(rad,a.distanceTo(b),rad),c,new THREE.Quaternion().setFromUnitVectors(up,b.clone().sub(a).normalize()));
 const hit=(x,z,w,d=w)=>obstacles.push({x,z,w,d});
 function shadow(x,z,w,d=w,alpha=.45){
   const g=terrain;g.save();g.translate(x,z);g.scale(w,d);
   const s=g.createRadialGradient(0,0,0,0,0,1);
   s.addColorStop(0,'rgba(53,30,23,'+alpha+')');s.addColorStop(.55,'rgba(56,34,30,'+alpha*.67+')');s.addColorStop(1,'rgba(53,48,32,0)');
   g.fillStyle=s;g.fillRect(-1,-1,2,2);g.restore();
 }
 shadow(0,-9.3,6.4,3.3,.74);
 for(const side of [-1,1]){
  for(const end of [-1,1])for(const a of [.55,.78,1.02])hit(side*cos(a)*4.55,end*sin(a)*4.55,.89,.89);
  shadow(11*side,-9.5,6,3.35,.62);shadow(13.5*side,2,3.4,5.5,.58);
 }
 function spray(p,n,size,c) {
  const i=leaf.p.length/3, tangent=V().crossVectors(abs(n.y)<.93?up:V(1,0,0),n).normalize(),v=V().crossVectors(n,tangent);
  for(const [u,t] of [[0,0],[1,0],[1,1],[0,1]]){
   leaf.vert(p.clone().addScaledVector(tangent,(u-.5)*size).addScaledVector(v,(t-.5)*size),n,c,.78+t*.33,u,t);
  }
  leaf.idx.push(i,i+1,i+2,i,i+2,i+3);
 }
 function crown(p,size,c,count,scale=1){
  const phase=r()*circle;
  ball(p.x,p.y,p.z,size*.73,size*.64*scale,size*.74,shade(c,.74),rock,solid,angle(.1,phase,.1));
  for(let j=0;j<count;j++){
   const t=j*2.39996,u=2*(j+.5)/count-1,v=Math.sqrt(1-u*u),n=V(cos(t)*v,u,sin(t)*v);
   const lobe=.12*sin(t*4+phase)*v+.08*sin(5*u+phase);
   const o=p.clone().addScaledVector(n.clone().multiply(V(1,.79*scale,1)),size*(.74+r()*.35+lobe));
   spray(o,n, size*(count>23?.87:1.11)*(.85+.46*r()),shade(c,(1.25+.72*n.y)*(.85+.52*r())));
  }
 }
 const palettes=[0x397445,0x619344,0x9fac42,0x397650,0x558c42];
 function tree(x,z,h,blossom=false){
  const bark=0x67402e,stem=V(x+.15,h*.4,z-.06);
  hit(x,z,.64);shadow(x,z,1.22,1.3,.68);shadow(x,z,h*.6,h*.55,.27);
  const trunkBase=V(x,-.074,z),bend=V(x+.023,h*.18,z+.062);
  beam(trunkBase,bend,h*.046,bark,new THREE.CylinderGeometry(.779,1,1,9));
  beam(bend,stem,h*.036,bark,new THREE.CylinderGeometry(.72,1,1,9));
  if(!low)for(let k=0;k<8;k++){
   const a=k*PI*.25,c=shade(bark,1.09+.34*cos(17*a+h));
   beam(V(x+.239*cos(a),0,z+.239*sin(a)),bend.clone().add(V(.17*cos(a),h*.041*cos(a+h),.17*sin(a))),.048,c,cone);
  }
  for(let i=0;i<5;i++){
   const theta=i*1.256;
   beam(V(x,.53,z),V(x+.54*cos(theta),-.02,z+.54*sin(theta)),.12,bark,cone);
   const a=theta+.41, distal=h*(.176+r()*.129),b=V(x+distal*cos(a),h*(.56+.21*r()),z+distal*sin(a));
   const joint=stem.clone().lerp(b,.51);joint.y-=.233+.33*sin(theta+h);joint.x+=sin(theta*15+h)*.168;
   const branch=joint.clone().lerp(b,.5);branch.x+=.14*cos(h+theta);branch.z+=.11*sin(h+theta);
   const twig=branch.clone().add(V(.71*sin(theta+h),.52,.64*cos(theta+h)));
   beam(branch,twig,.047,bark,cone);
   beam(V(x+.12,h*(.26+.11*r()),z),joint,h*.021,bark);
   beam(joint,branch,h*.015,bark);beam(branch,b,h*.012,bark,cone);
   crown(twig,h*.108,blossom?0xffb2ae:palettes[(i+1)%5],low?7:15);
   crown(b,h*(.117+r()*.118),blossom?[0xff9dac,0xf77696,0xffb9b7][i%3]:palettes[i],low?12:29,1+.23*sin(i*13+h));
  }
  const tip=V(x-.35,h*.855,z+.04);
  beam(stem,tip,h*.024,bark,cone);
  crown(tip,h*.217,blossom?0xffafbb:0x75a245,low?18:41);
 }
 for(const t of [[-7.9,4.84,5.82],[7.99,5.35,5.3,1],[-5.5,-8.2,6.6,1],[5.55,-8.15,6.5],[-15.7,-5.2,6.1],[15.6,-5,6],[-18.2,9.4,4.63],[4.97,12.7,5.77],[15.91,12.2,6.5]])tree(...t);
 function bush(x,z,rad,tint){
  shadow(x,z,rad*1.29,rad, .57);
  crown(V(x,rad*.53,z),rad,tint||palettes[Math.floor(r()*5)],low?9:17);
 }
 function blossom(x,z,s,col,base=0){
  // A cluster of raised blossoms and leaves with a softly curving stem.
  const size=.064*s,p=V(x,base+(.195+.22*r())*s,z),stem=V(x,base,z),dir=V(1,0,0);
  const i=grass.p.length/3;
  grass.vert(stem,up,C(0x216331));grass.vert(stem.clone().addScaledVector(dir,.014),up,C(0x286325));grass.vert(p,up,C(0x6a9a26));
  grass.idx.push(i,i+2,i+1);
  const y=.37+r()*.58,a=r()*circle,k=Math.sqrt(1-y*y),n=V(cos(a)*k,y,sin(a)*k),u=V().crossVectors(n,up).normalize(),v=V().crossVectors(n,u);
  for(let m=0;m<5;m++){
   const t=m*circle/5,o=petal.p.length/3;
   for(const [alpha,l] of [[0,0],[-.54,.74],[.04,1.12],[.54,.81]]){
    const pt=p.clone().addScaledVector(u,cos(t+alpha)*l*size).addScaledVector(v,sin(t+alpha)*l*size).addScaledVector(n,size*.37*l*l);
    petal.vert(pt,n,C(col),l?1.34:.52);
   }
   petal.idx.push(o,o+1,o+2,o,o+2,o+3);
  }
  const o=petal.p.length/3;
  for(let m=0;m<4;m++){
   const t=PI*m/2;
   petal.vert(p.clone().addScaledVector(n,.011).addScaledVector(u,cos(t)*size*.35).addScaledVector(v,sin(t)*size*.35),n,C(0xffc123),1.5);
  }
  petal.idx.push(o,o+1,o+2,o,o+2,o+3);
 }
 const flowers=[0xff5772,0xffbf0a,0xfff3d4,0xaf62eb,0xff6337];
 // Four planted stone arcs frame the fountain without narrowing the lanes.
 for(const sx of [-1,1])for(const sz of [-1,1])for(let j=0;j<7;j++){
  const a=.52+.091*j,x=sx*4.91*cos(a),z=sz*4.91*sin(a);
  shadow(x,z,.71,.71,.47);
  crown(V(x,.334,z),.346+r()*.075,palettes[j%5],low?9:19,.79);
  for(let n=0;n<(low?6:11);n++){
   const t=n*2.4,d=.28*r();
   blossom(x+d*cos(t),z+d*sin(t),.86+.26*r(),flowers[(j+Math.floor(n/4))%5],.433);
  }
 }
 for(const [x,z,w,d] of [[-4.01,5.45,1.37,.54],[3.37,8.46,.63,.54],[-3.69,11.43,.82,.44],[-10.68,4.89,.47,.52],[10.76,4.73,.53,.48],[4.67,5.07,1.28,.48],[-7.64,-5.23,1.03,.54],[7.67,-5.26,1.46,.48],[-10.44,-.96,.62,1.02],[10.49,-.95,.64,1.04],[-2.5,-5.78,.45,.45],[2.44,-5.78,.57,.45],[-9.2,12.91,1.02,.21],[4.87,12.6,1.29,.65]]){
  hit(x,z,w*1.43,d*1.58);
  for(let j=0;j<4;j++)bush(x+(r()-.5)*w*1.46,z+(r()-.5)*d,(.36+r()*.39)*(x===-9.2?.55:1));
  for(let j=0;j<(low?15:32);j++){
   const a=r()*circle;
   blossom(x+(w+.55*r())*cos(a),z+(d+.47*r())*sin(a),1.2+r()*.62,flowers[j%5]);
  }
 }
 for(let k=0;k<(low?1600:high?6100:4000);k++){
  const x=r()*34-17,z=r()*25-10,d=pathDistance(x,z);
  if(d<.22||z>12.92||x< -7&&z>6||x>5&&z>6||abs(x)>12&&z<6||z<-7&&abs(x)<10)continue;
  if(r()<.062)blossom(x,z,.47+r()*.37,flowers[k%5]);
  const c=C(k%4===1?0xb4bc48:0x629737);
  for(let j=0;j<5;j++){
   const a=r()*circle,u=cos(a),v=sin(a),s=(.064+r()*.154)*(d<.63?.68:1),idx=grass.p.length/3;
   const p=V(x+.054*u,0,z+.054*v);
   grass.vert(p,up,c,.42);
   grass.vert(V(p.x+v*.029,.004,p.z-u*.029),up,c,.7);
   grass.vert(V(p.x+u*s*.62,s,p.z+v*s*.62),up,c,1.53);
   grass.idx.push(idx,idx+1,idx+2);
  }
 }
 // Repeat the scalloped cream fence at meadow boundaries.
 function fence(x,z,n,axis=0){
  const w=n*.31;
  for(let j=0;j<=n;j++){
   const u=j*.31-w*.5,xx=x+(axis?0:u),zz=z+(axis?u:0);
   const h=j%6?.69+.052*cos(j*PI/3):.89;
   box(xx,h*.5,zz,axis?.072:.177,h,axis?.177:.072,0xffe4b3);
   ball(xx,h,zz,axis?.042:.088,.11,axis?.088:.042,0xffe9bf,rock);
  }
  for(const h of [.25,.54])box(x,h,z,axis?.07:w,h===.25?.115:.093,axis?w:.07,0xc7905c);
  shadow(x,z,axis?.34:w*.6,axis?w*.6:.34);
  if(z<=15&&abs(x)<=17)hit(x,z,axis?.12:w,axis?w:.12);
 }
 for(let side of [-1,1]){
  fence(5.4*side,-9.6,7);
  fence(16.8*side,10.45,24,1);
  fence(side*12.95,13,23);
  fence(13.89*side,-4.48,8,1);
 }
 // Lanterns, warm glass and tapered ironwork.
 const iron=0x273344,gold=0xdca454,wood=0x844938,lightWood=0xc37e48;
 const glass=new Batch();
 ctx.lamps=[];
 function post(x,z,h=2.7){
  hit(x,z,.28);
  ctx.lamps.push(V(x,h+.224,z));
  shadow(x,z,.42);
  for(let [y,a,w,c] of [[.075,.15,.205,iron],[.34,.5,.114,iron],[.58,.077,.128,gold],[h*.5,h,.063,iron],[h-.27,.094,.112,gold],[h-.13,.119,.088,iron],[h,.08,.237,iron],[h+.48,.048,.308,iron],[h+.42,.032,.264,gold],[h+.64,.269,.34,iron]]){
   solid.add(y>h+.6?cone:rod,V(x,y,z),V(w,a,w),c);
  }
  for(let j=0;j<6;j++){
   const u=cos(j*PI/3),v=sin(j*PI/3);
   beam(V(x+.191*u,h+.015,z+.191*v),V(x+.271*u,h+.434,z+.271*v),.016,iron);
   beam(V(x+.325*u,h+.509,z+.325*v),V(x+.045*u,h+.762,z+.045*v),.012,gold);
  }
  for(const [dy,rad] of [[.168,.182],[.234,.132],[.491,.141],[h-.333,.083],[h+.53,.29]]){
    solid.add(rod,V(x,dy,z),V(rad,.025,rad),gold);
  }
  glass.add(new THREE.CylinderGeometry(.258,.18,.415,6,1,false,PI/6),V(x,h+.224,z),V(1,1,1),0xffd483);
  ball(x,h+.806,z,.084,.111,.084,gold);
  for(let s of [-1,1]){
   box(x+.22*s,h-.16,z,.42,.045,.05,iron);
   beam(V(x+.05*s,h-.47,z),V(x+.39*s,h-.16,z),.023,iron);
   ball(x+s*.427,h-.162,z,.058,.072,.064,gold,rock);
  }
 }
 for(const side of [-1,1]){
  post(side*6.47,-1.12);post(side*3.29,7.17);post(side*2.32,-5.75,2.25);post(side*2.63,12.65);
 }
 // A handful of festival garlands crossing the path above head height.
 const swatches=[0xf96249,0xffcc39,0x40c1ba,0xfff5c5,0xf17d9b];
 function bunting(a,b,dip,amount){
  const curve=t=>a.clone().lerp(b,t).addScaledVector(up,-dip*4*t*(1-t));
  for(let j=0;j<amount;j++){
   let p=curve(j/amount),q=curve((j+1)/amount);
   beam(p,q,.011,0x875035);
   glass.add(rock,p,V(.041,.052,.041),0xffbb50);
   if(j===0||j===amount-1)continue;
   const i=petal.p.length/3,c=C(swatches[j%swatches.length]),n=V(0,.15,1).normalize();
   petal.vert(p.clone().lerp(q,.144),n,c,1.03);
   petal.vert(p.clone().lerp(q,.5).add(V(-.058,-.344-r()*.065,.114)),n,c,.87);
   petal.vert(p.clone().lerp(q,.856),n,c);
   petal.idx.push(i,i+1,i+2);
  }
 }
 bunting(V(-6.47,2.47,-1.12),V(-2.32,2.16,-5.75),.23,13);
 bunting(V(6.47,2.47,-1.12),V(2.32,2.16,-5.75),.23,13);
 function live(o,name){
  o.userData.dynamic=true;
  if(name)o.userData.action=name;
  root.add(o);return o;
 }
 // Local batches on moving pieces double as raycast targets.
 const part=(batch,name,extras={})=>live(batch.mesh(extras),name);
 const lights=part(glass,null,{emissive:0xffa742,emissiveIntensity:2.6,roughness:.36});
 lights.castShadow=lights.receiveShadow=false;
 for(const side of [-1,1]){
  const x=side*5.82, z=3.78,b=new Batch();
  const yaw=side*.45;
  function slat(u,v,w,s,t,d,c){
   b.add(cube,V(x+u*cos(yaw)+w*sin(yaw),v,z-u*sin(yaw)+w*cos(yaw)),V(s,t,d),c,angle(0,yaw));
  }
  for(let j=0;j<4;j++)slat(0,.477,j*.144-.21,1.85,.072,.133,j%2?lightWood:wood);
  for(let h of [.69,.877])slat(0,h,.229,1.85,.154,.062,lightWood);
  for(let s of [-1,1]){
   slat(.721*s,.474,.245,.072,.948,.072,iron);
   slat(.721*s,.222,-.218,.072,.444,.072,iron);
   slat(.72*s,.425,0,.09,.092,.582,iron);
  }
  hit(x,z,1.7,.72);shadow(x,z,1.23,.68);part(b,side<0?'bench:left':'bench:right');
 }
 const blue=0x1e95b2,red=0xf15d35;
 const swing=new Batch(),frame=new Batch();
 function strut(b,a,to,radius,tint,geo=rod){
  b.add(geo,a.clone().lerp(to,.5),V(radius,a.distanceTo(to),radius),tint,new THREE.Quaternion().setFromUnitVectors(up,to.clone().sub(a).normalize()));
 }
 for(const s of [-1,1]){
  const x=10.6+s*1.42;
  for(const v of [-1,1]){
   strut(frame,V(x,.04,11.6+.93*v),V(10.6+s*1.31,2.68,11.6),.078,blue);
   frame.add(rod,V(x,.111,11.6+.93*v),V(.145,.222,.145),red);
  }
  frame.add(cube,V(10.6+s*1.365,.93,11.6),V(.157,.11,1.28),red);
  frame.add(orb,V(10.6+s*1.66,2.63,11.6),V(.135,.135,.135),red);
  for(const t of [-1,1]){
   const line=.59*s+t*.31;
   strut(swing,V(line+t*.09,0,0),V(line,-1.56,0),.023,0xe6b375);
   strut(swing,V(line,-1.56,0),V(line,-2.05,0),.025,0xe6b375);
   swing.add(orb,V(line,-1.95,0),V(.046,.062,.046),blue);
   frame.add(orb,V(10.6+line+t*.09,2.63,11.6),V(.078,.126,.125),iron);
  }
  swing.add(cube,V(.59*s,-2.05,0),V(.76,.115,s===1?.65:.279),s===1?gold:red);
 }
 strut(frame,V(8.95,2.63,11.6),V(12.25,2.63,11.6),.093,gold);
 part(frame,'swing');
 hit(10.6,11.6,3.17,1.64);shadow(10.6,11.6,2.45,1.47,.32);
 const swings=part(swing,'swing');swings.position.set(10.6,2.63,11.6);
 const slide=new Batch();
 const deck=(x,y,z,w,h,d,c)=>slide.add(cube,V(x,y,z),V(w,h,d),c);
 for(const x of [9.48,8.5])for(const z of [7,8]){
  deck(x,1.665,z,.121,3.33,.121,blue);
  slide.add(orb,V(x,2.24,z),V(.112,.143,.112),gold);
 }
 deck(9,1.34,7.5,1.19,.134,1.18,wood);
 for(let j=0;j<5;j++)deck(9.57,.19+j*.234,7.5,.224,.083,.93,j%2?gold:lightWood);
 for(const z of [7,8]){
  deck(8.99,3.28,z,1.31,.145,.14,wood);
  for(let i=0;i<4;i++)deck(8.68+.206*i,1.71,z,.065,.59,.065,gold);
  for(let x of [8.5,9.48])deck(x,.13,z,.19,.26,.19,red);
 }
 for(let x of [8.5,9.48])deck(x,3.28,7.5,.14,.145,1.31,wood);
 deck(9,4.26,7.5,.039,.57,.039,iron);
 deck(9.18,4.42,7.5,.355,.212,.034,red);
 slide.add(orb,V(9,4.566,7.5),V(.049,.049,.049),gold);
 for(let z of [7,8])deck(8.99,2.01,z,1.13,.125,.147,red);
 slide.add(new THREE.ConeGeometry(1.26,.833,4),V(9,3.752,7.5),V(1,1,1),0xdb3b22,angle(0,PI*.25));
 function chute(t){
  return V(8.48-2.65*t,1.42-1.13*t*t*(3-2*t),7.5)
 }
 for(let j=0;j<13;j++){
  const a=chute(j/13), b=chute((j+1)/13);
  slide.add(cube,a.clone().lerp(b,.5),V(a.distanceTo(b)+.026,.077,.963),gold,angle(0,0,Math.atan2(b.y-a.y,b.x-a.x)));
  for(const s of [-1,1]){
   const o=V(0,.093,.46*s);
   strut(slide,a.clone().add(o),b.clone().add(o),.109,red);
  }
 }
 for(const x of [6.11,7.57]){
   const h=chute((8.48-x)/2.65).y;
   for(const z of [7.168,7.832])deck(x,h*.5,z,.087,h,.087,blue);
 }
 ctx.park={swings,chute,riding:false};
 part(slide,'slide');hit(7.74,7.5,3.89,1.16);shadow(7.74,7.5,2.92,.96);
 const marble=live(new THREE.Mesh(orb,new THREE.MeshStandardMaterial({color:0x199ac8,roughness:.22})),'slide');
 marble.scale.setScalar(.225);marble.visible=false;
 // The fountain stonework and sculpted star finial.
 const limestone=0xd6b486,slate=0x66868b;
 const basin=new Batch();
 function disk(y,a,b,h,color){
  basin.add(new THREE.CylinderGeometry(a,b,h,32),V(0,y,0),V(1,1,1),color);
 }
 hit(0,0,2.94);shadow(0,0,2.21,2.21,.72);
 disk(.085,1.55,1.596,.17,slate);disk(.21,1.412,1.43,.17,0xbca885);
 disk(.176,1.474,1.536,.065,limestone);disk(.256,1.495,1.475,.044,slate);
 for(let i=0;i<22;i++){
  const t=i*circle/22;
  basin.add(cube,V(1.358*cos(t),.378,1.358*sin(t)),V(.303,.207,.372),shade(limestone,.88+.26*r()),angle(0,-t));
  const cap=new THREE.CylinderGeometry(1.55,1.586,.075,3,1,true,t+PI/2,.28);
  const top=new THREE.RingGeometry(1.185,1.55,3,1,t,.28).rotateX(-PI/2);
  const tint=shade(limestone,1.12+.19*r());
  basin.add(cap,V(0,.487,0),V(1,1,1),tint);
  basin.add(top,V(0,.524,0),V(1,1,1),tint);
  if(i%2===0){
   const gem=V(1.521*cos(t),.36,1.521*sin(t));
   basin.add(cube,gem,V(.028,.11,.11),gold,angle(0,-t).multiply(angle(PI/4)));
   basin.add(rock,V(1.54*cos(t),.36,1.54*sin(t)),V(.035,.048,.048),0x208797);
  }
 }
 disk(.485,1.209,1.21,.078,slate);
 disk(.522,.25,.405,.371,slate);disk(.767,.175,.24,.48,limestone);
 disk(.945,.34,.214,.13,slate);disk(1.085,.678,.305,.174,limestone);
 disk(1.198,.696,.704,.076,slate);disk(1.293,.084,.217,.204,gold);
 for(const [y,a,b,h] of [[.676,.293,.308,.05],[.889,.269,.228,.041],[1.17,.713,.69,.039],[1.232,.702,.716,.027]])disk(y,a,b,h,gold);
 const starPath=new THREE.Shape();
 for(let i=0;i<10;i++){
  const t=i*.2*PI+PI/2,v=i%2?.132:.244;
  starPath[i?'lineTo':'moveTo'](cos(t)*v,sin(t)*v);
 }
 starPath.closePath();
 const starGeo=new THREE.ExtrudeGeometry(starPath,{depth:.107,bevelEnabled:true,bevelSegments:2,bevelSize:.039,bevelThickness:.028});
 basin.add(starGeo,V(0,1.622,-.045),V(1,1,1),gold);
 part(basin,'fountain');
 const water=new Batch();
 for(const [y,radius] of [[.365,1.245],[1.239,.678]]){
  water.add(new THREE.CylinderGeometry(radius,radius,.032,44),V(0,y,0),V(1,1,1),0x248ea4);
 }
 const jet=(i,t)=>{
  const theta=i*circle/10,d=.454+t*.657;
  return V(cos(theta)*d,1.24+.58*t-1.46*t*t,sin(theta)*d);
 };
 for(let i=0;i<10;i++)for(let j=0;j<10;j++)strut(water,jet(i,j/10),jet(i,(j+1)/10),.028-.0013*j,0x95faff);
 part(water,'fountain',{roughness:.12,metalness:.28,emissive:0x105469});
 const drops=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.029,0),new THREE.MeshBasicMaterial({color:0xc8fcff}),low?20:60);
 drops.frustumCulled=false;live(drops,'fountain');
 const rings=[];
 for(let i=0;i<3;i++){
  const o=live(new THREE.Mesh(new THREE.TorusGeometry(1,.014,4,38), new THREE.MeshBasicMaterial({color:0xe3ffff,transparent:true,opacity:.45,depthWrite:false})),'fountain');
  o.position.y=.389;o.rotation.x=PI/2;rings.push(o);
 }
 // Ridgelines instead of rows of identical domes. The inlet opens toward
 // the pier and a saddle at the northwest keeps the evening sun in view.
 const forest=new Batch(),twigs=canvas(256);
 twigs.lineCap='round';twigs.lineJoin='round';
 twigs.strokeStyle='#97897e';twigs.lineWidth=4;
 twigs.beginPath();twigs.moveTo(128,5);twigs.lineTo(128,256);twigs.stroke();
 for(let k=0;k<102;k++){
  const t=(k+3)/112,s=k%2?1:-1,rad=(.38+r()*.62)*110*t**.74;
  const y=5+t*213,ink=155+Math.floor(95*r());
  twigs.strokeStyle='rgb('+ink+','+ink+','+ink+')';
  twigs.lineWidth=1.6+3.8*t;
  twigs.beginPath();twigs.moveTo(128,y);
  twigs.quadraticCurveTo(128+s*rad*.44,y+rad*.32,128+s*rad,y+rad*.07);twigs.stroke();
  for(let j=0;j<11;j++){
    const d=j/12,x=128+s*rad*d,yy=y+rad*(.61*d-.54*d*d);
    twigs.lineWidth=1+3*r();
    twigs.beginPath();twigs.moveTo(x,yy);
    twigs.lineTo(x+s*(1-d*.85)*rad*(.09+r()*.18),yy+rad*(r()-.57)*.28);twigs.stroke();
  }
 }
 function fir(x,y,z,h,col){
  const b=r()*PI,w=h*(.215+r()*.143);
  for(let j=0;j<2;j++){
   const a=b+j*PI/2,u=cos(a),v=sin(a),off=forest.p.length/3;
   for(const [tx,ty] of [[0,0],[1,0],[1,1],[0,1]]){
    const d=(tx*2-1)*w;
    forest.vert(V(x+u*d,y+ty*h,z+v*d),V(.31*tx-.155,.866,.42).normalize(),col,.55+.63*ty,tx,ty);
   }
   forest.idx.push(off,off+1,off+2,off,off+2,off+3);
  }
 }
 const saddle=a=>1-.57*Math.exp(-((cos(a)+.32)**2+(sin(a)+.947)**2)*11);
 const ridge=(a,j)=>{
  const broad=sin(6*a+.57*j)+.47*cos(13*a+.31*j)+.27*sin(32*a+j)+.17*cos(61*a+j*.821)+.11*sin(113*a-j);
  return saddle(a)*([0,1.15,3.5,5.7,4.7,8.1,15.7,8.1][j]+broad*[0,.41,1.1,1.82,1.76,3,4.1,1.54][j]);
 };
 const shore=a=>25.3+1.82*sin(7*a)+1.4*cos(13*a)+6.2*max(0,sin(a))**8;
 const count=low?124:224,farBase=distant.p.length/3;
 const tones=[0x535751,0x6c753b,0x66864a,0x42725b,0x264942,0x405b65,0x5f7681,0x777fa5];
 for(let i=0;i<=count;i++){
  const a=i*circle/count,u=cos(a),v=sin(a);
  for(let j=0;j<8;j++){
   const radius=shore(a)+[0,1.34,4.7,8,13,20,31,40][j],h=j?ridge(a,j):-2.25;
   const tint=C(tones[j]).multiplyScalar(.85+.22*r());
   if(j===6&&h>17)tint.lerp(C(0xdbd8c6),min(.96,(h-17)*.19));
   const n=V(-u,1.27+.56*sin(12*a),-v).normalize();
   const k=farBase+i*8+j;
   distant.vert(V(u*radius,h,v*radius),n,tint);
   if(i&&j)distant.idx.push(k-9,k-1,k,k-9,k,k-8);
   if((j===3||j===2||j===5||j===1)&&r()<(low?.52:.78)){
    const size=(j===1?3.2:4.6)+r()*5;
    fir(u*radius,h-.74,v*radius,size*saddle(a),C(j===5?0x416273:j===1?0x3c704b:0x326051).multiplyScalar(.83+.52*r()));
   }
  }
 }
 // The forest uses two crossing cutout quads per tree, all in one draw.
 const trees=forest.mesh({map:texture(twigs),emissive:0x112d2e,emissiveIntensity:.48,alphaTest:.31,side:THREE.DoubleSide});
 trees.castShadow=trees.receiveShadow=false;root.add(trees);
 // Layered hedge and a line of pollards behind the village fences.
 for(let i=0;i<60;i++) {
  const a=i*circle/60,d=(18.7+1.2*r())/max(abs(cos(a)),abs(sin(a)));
  const x=cos(a)*d,z=sin(a)*d;
  if(z>12)continue;
  const h=1.1+1.8*r();
  if(low)ball(x,.08,z,2,h,2,palettes[i%5],orb,distant);
  else crown(V(x,.3,z),2.28,palettes[i%5],22,h*.59);
  if(i%3===0){
   const tx=x*1.07,tz=z*1.07;
   const th=(4.4+2.7*r())*saddle(a);
   distant.add(rod,V(tx,th*.5,tz),V(.29,th,.3),0x704831);
   for(let j=0;j<4;j++){
    const b=i*1.11+j*circle/4;
    const tint=i%12===0?[0xe89495,0xffafb7,0xff9caf,0xe9859e][j]:palettes[(i+j)%5];
    const at=V(tx+cos(b)*1.37,th+.79*sin(i+j*.88),tz+sin(b)*1.32);
    if(low)ball(at.x,at.y,at.z,2.1,2.24,2.1,tint,orb,distant);
    else crown(at,2.44,tint,32,1.28);
   }
  }
 }
 const lakeTexture=canvas(512);
 lakeTexture.fillStyle='#73cae1';lakeTexture.fillRect(0,0,512,512);
 for(let k=0;k<340;k++){
   const x=r()*512,y=r()*512,g=lakeTexture.createRadialGradient(x,y,0,x,y,56);
   g.addColorStop(0,k%2?'#1176a52f':'#d4ffff3a');g.addColorStop(1,'#6acfe000');
   lakeTexture.fillStyle=g;lakeTexture.fillRect(x-56,y-56,112,112);
 }
 for(let j=0;j<800;j++){
  lakeTexture.fillStyle=j%3?'#f4fffd65':'#1ba6c733';
  lakeTexture.fillRect(r()*512,r()*512,5+23*r(),.62+1.3*r());
 }
 const waves=texture(lakeTexture);
 waves.wrapS=waves.wrapT=THREE.RepeatWrapping;waves.repeat.set(7,12);
 const lake=live(new THREE.Mesh(new THREE.PlaneGeometry(95,95),new THREE.MeshStandardMaterial({map:waves,bumpMap:waves,bumpScale:.32,color:0x44bdd7,roughness:.145,metalness:.36,envMapIntensity:1.1})));
 ctx.lake=lake;lake.rotation.x=-PI/2;lake.position.set(0,-.69,0);
 // Rounded edge of the meadow and small rocks along the shore.
 for(const s of [-1,1]){
  for(let i=0;i<32;i++){
   const a=i*1.32-20,d=s*(19.79+.67*r());
   for(const [x,z] of [[a,d],[d,a]])if(z<13)ball(x,-.57,z,1.36,.61+r()*.59,1.36,i%4?0x83b449:0x9b9d8b,rock,distant);
  }
 }
 const groundPlane=new THREE.PlaneGeometry(40,40,72,72);
 groundPlane.rotateX(-PI/2);
 const pos=groundPlane.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),edge=max(abs(x),abs(z));
  if(z>13.34)pos.setY(i,-2.5);else if(edge>17.4)pos.setY(i,(edge-17.4)*(.06+.14*sin(x*.73+z*.7))-(edge>19?.51:0));
 }
 groundPlane.computeVertexNormals();
 hit(7.99,15,22.02,3.28);hit(-14.5,15,11.1,3.28);
 for(let i=-20;i<20;i++)if(i< -9||i> -4){
   const z=13.31+.32*r();
   ball(i,-.45,z,.76+.31*r(),.45+.23*r(),.69+.23*r(),i%3?0x827972:0x918885,rock,distant,angle(.23*r(),r()*circle,.26*r()));
   ball(i+.46,-.58,z+.51,.27+r()*.43,.34,.35+r()*.36,0x685e54,rock,distant,angle(.08,r()*circle,.1));
 }
 const floor=texture(terrain);
 const ground=new THREE.Mesh(groundPlane,new THREE.MeshStandardMaterial({map:floor,roughness:.87,bumpMap:low?null:floor,bumpScale:.046}));
 ctx.ground=ground;ground.receiveShadow=true;ground.userData.terrain=true;ground.userData.dynamic=true;
 root.add(ground);
 const backdrop=distant.mesh({});backdrop.castShadow=false;backdrop.receiveShadow=false;
 root.add(solid.mesh({}),backdrop,leaf.mesh({map:foliageTexture(r),alphaTest:.41,side:THREE.DoubleSide}),grass.mesh({side:THREE.DoubleSide}),petal.mesh({side:THREE.DoubleSide}));
 // Tiny animated butterflies follow closed loops above planted beds.
 const butterflies=[];
 for(let i=0;i<(low?3:8);i++){
  const wing=new Batch();
  for(let s of [-1,1]){
   const c=[0xff8020,0x6a7afa,0xffc636,0xfa658a][i%4];
   wing.add(rock,V(s*.075,.01,.023),V(.093,.017,.067),c);
   wing.add(rock,V(s*.051,0,-.056),V(.047,.015,.051),c);
   wing.add(rock,V(s*.112,.024,.023),V(.025,.01,.02),0x241924);
  }
  const o=part(wing,null,{emissive:0x492202});o.castShadow=false;
  butterflies.push(o);
 }
 let time=0,started={swing:-10,slide:-10,fountain:-10};
 ctx.play=action=>{if(Object.hasOwn(started,action))started[action]=time};
 const matrix=new THREE.Matrix4();
 return t=>{
  time=t;
  waves.offset.x=.017*t;waves.offset.y=.004*t;
  const kick=Math.max(0,1-(t-started.swing)/6);
  if(!ctx.park.riding)swings.rotation.x=sin(2.73*t)*.033+sin((t-started.swing)*3.12)*kick*.53;
  const roll=(t-started.slide)*.52;marble.visible=roll<1.23;
  if(marble.visible){
   const q=Math.min(1,roll*roll*1.65);
   marble.position.copy(chute(q));marble.position.y+=.242;
   if(q===1){
    const elapsed=roll-.779;
    marble.position.x-=3.9*elapsed;
    marble.position.y=.225+Math.abs(cos(elapsed*14))*.297*(1-elapsed/.45);
   }
  }
  const fountainBurst=max(0,1-(t-started.fountain)/2.75);
  for(let i=0;i<drops.count;i++){
   const u=(i*.61803+t*(.84+i%3*.12))%1;
   const p=jet(i%10,u);p.y+=.12+sin(PI*u)*(.38+.16*sin(i*17)+fountainBurst*1.55);
   drops.setMatrixAt(i,matrix.makeTranslation(p.x,p.y,p.z));
  }
  drops.instanceMatrix.needsUpdate=true;
  for(let i=0;i<rings.length;i++){
   const q=(i/3+t*.578)%1;
   rings[i].scale.setScalar(.48+.742*q);rings[i].material.opacity=.58*(1-q);
  }
  for(let i=0;i<butterflies.length;i++){
   const o=butterflies[i],a=t*(.52+i*.038)+i*5.18;
   o.position.set((i%2?1:-1)*(4.4+1.75*cos(a)),.97+.31*sin(a*3.5),5.44-(i%3)*4+1.28*sin(a));
   o.scale.x=.62+.36*sin(a*29);o.rotation.set(.18*cos(t*2),-a,.69*sin(t*6+i));
  }
 }
}
