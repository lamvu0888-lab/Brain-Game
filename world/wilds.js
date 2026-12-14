// Crystal Lake. The shoreline, navigation and ruler share a scale in metres.
import * as T from 'three';
import {nav as navigate} from './nav.mjs';
import {dispose as release} from './render.js';
import {friendModel} from './friends.js';

const {sin,cos,abs,max,min,PI,hypot}=Math;
const v=(...a)=>new T.Vector3(...a);
const rot=(x=0,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z));
const shade=(c,f)=>new T.Color(c).multiplyScalar(f);
const shore=x=>3+max(0,abs(x)-2)*.245+.15*max(0,abs(x)-9)*sin(.4*x);
const up=v(0,1,0);
const timber=0x884629,cream=0xffe69b,slate=0x304252,leaf=0x67994f;
const shapes={
 box:new T.BoxGeometry(1,1,1),round:new T.IcosahedronGeometry(1,1),
 rock:new T.DodecahedronGeometry(1,0),stone:new T.IcosahedronGeometry(1,0),
 beam:new T.CylinderGeometry(.88,1,1,7),cone:new T.CylinderGeometry(.02,1,1,11),
 card:new T.PlaneGeometry(1,1)
};

// Fold a ring of broad, irregular boughs around the trunk. Separate faces
// keep the light upper branches distinct from their shadowed undersides.
function boughs(count){
 const mesh=new T.BufferGeometry(),arr=[];
 const at=(a,r,y)=>[cos(a)*r,y,sin(a)*r];
 const apex=[0,.5,0],base=[0,-.26,0];
 const edge=i=>at(i*2*PI/count,.69,-.31+.056*sin(i*2.6));
 for(let i=0;i<count;i++){
  const q=(i+.5)*2*PI/count;
  const left=edge(i),right=edge((i+1)%count),tip=at(q,1+.141*sin(i*4.8),-.47+.083*cos(i*2.4));
  const brow=at(q,.551,-.041);
  arr.push(...apex,...brow,...left,...apex,...right,...brow,
           ...brow,...tip,...left,...brow,...right,...tip,
           ...base,...left,...tip,...base,...tip,...right);
 }
 mesh.setAttribute('position',new T.Float32BufferAttribute(arr,3));
 mesh.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(arr.length/3*2),2));
 mesh.computeVertexNormals();return mesh;
}
const pineTop=boughs(11),distantTop=boughs(7);

// Batches hold static colour geometry or the moving parts of one object.
class Paint{
 constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.i=[]}
 add(g,x,y,z,w,h,d,tint,q){
  const {position:p,normal:n,uv}=g.attributes,a=v(),b=v(),off=this.p.length/3;
  const col=new T.Color(tint);
  for(let i=0;i<p.count;i++){
   a.fromBufferAttribute(p,i).set(a.x*w,a.y*h,a.z*d);
   b.fromBufferAttribute(n,i).set(b.x/w,b.y/h,b.z/d).normalize();
   if(q){a.applyQuaternion(q);b.applyQuaternion(q)}
   const light=.88+p.getY(i)*.22;
   this.p.push(a.x+x,a.y+y,a.z+z);
   this.n.push(b.x,b.y,b.z);
   this.c.push(col.r*light,col.g*light,col.b*light);
   this.u.push(uv.getX(i),uv.getY(i));
  }
  if(g.index)for(const k of g.index.array)this.i.push(off+k);
  else for(let i=0;i<p.count;i++)this.i.push(off+i);
 }
 box(...args){this.add(shapes.box,...args)}
 ball(...args){this.add(shapes.round,...args)}
 rod(a,b,r,c){
  this.add(shapes.beam,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,r,b.distanceTo(a),r,c,new T.Quaternion().setFromUnitVectors(up,b.clone().sub(a).normalize()));
 }
 mesh(parent,material,action){
  const g=new T.BufferGeometry();
  for(const [name,buf] of [['position',this.p],['normal',this.n],['color',this.c],['uv',this.u]])
   g.setAttribute(name,new T.Float32BufferAttribute(buf,name==='uv'?2:3));
  g.setIndex(this.i);
  const m=new T.Mesh(g,material);
  m.castShadow=m.receiveShadow=true;
  if(action)m.userData.action='trail:'+action;
  parent.add(m);return m;
 }
}
function canvas(w,h=w){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 return c.getContext('2d');
}
function texture(g){
 const map=new T.CanvasTexture(g.canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}
function path(x,z){
 return min(abs(x-.52*sin(z*.55)),abs(z+11+.55*cos(x*.59)),abs(z-9.8+.94*sin(x*.47)),abs(z-6.9+.2*sin(x)));
}
function earth(root,g,r,low){
 const size=g.canvas.width,m=size/50;
 g.setTransform(m,0,0,m,size/2,size/2);
 g.fillStyle='#7da448';g.fillRect(-25,-25,50,50);
 for(let i=0;i<(low?16000:36000);i++){
  const x=r()*50-25,z=r()*50-25,a=(r()**4)*.83+.07;
  const light=sin(.77*x+.31*z)+cos(z*.57-.38*x)+r()*2;
  g.fillStyle=light>1.9?'#d1da5a33':light<.2?'#044c4431':'#85b54444';
  g.fillRect(x,z,a,a*.5);
 }
 for(let i=0;i<(low?48000:72000);i++){
  const x=r()*38-19,z=r()*44-22,h=path(x,z);
  if(h>1.19+.14*sin(2*x-2*z)+r()*.39)continue;
  const b=.06+r()*.36;
  g.fillStyle=h<1.13?['#d0a267','#e9bd7a','#deb477','#f2d696','#e4b87c'][Math.floor(r()*5)]:'#c9ac5caa';
  g.beginPath();g.ellipse(x,z,b,b*.66,r()*3,0,PI*2);g.fill();
 }
 for(let i=0;i<16000;i++){
  const x=r()*35-17.5,z=r()*37-18.5;
  g.fillStyle=r()<.5?'#252f1844':'#fff9c573';g.fillRect(x,z,r()*.075+.01,.04);
 }
 const geom=new T.PlaneGeometry(50,50,90,2);
 geom.rotateX(-PI/2);
 const {position:p,uv}=geom.attributes;
 const material=new T.MeshStandardMaterial({map:texture(g),roughness:.94});
 for(const side of [-1,1]){
  const bank=geom.clone(),pos=bank.attributes.position;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),j=.5+p.getZ(i)/50,edge=shore(x);
   const z=side===1?edge+(25-edge)*j:-25+(25-edge)*j;
   pos.setZ(i,z);bank.attributes.uv.setXY(i,uv.getX(i),.5-z/50);
  }
  const ground=new T.Mesh(bank,material);ground.receiveShadow=true;root.add(ground);
 }
 geom.dispose();
}

// The reflection camera renders on High, never during a nested pass.
function lake(root,renderer,scene,quality){
 const y=-.46,map=quality==='high'&&renderer&&scene?new T.WebGLRenderTarget(320,200):null;
 const view=new T.PerspectiveCamera(),dir=v(),last=v(),rotation=new T.Quaternion();
 const u={phase:{value:0},mirror:{value:map?.texture||null},projector:{value:new T.Matrix4()},live:{value:0}};
 const water=new T.Mesh(new T.PlaneGeometry(50,23),new T.ShaderMaterial({
  uniforms:u,vertexShader:'varying vec3 w; void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader:`
  uniform float phase,live;uniform mat4 projector;uniform sampler2D mirror;
  varying vec3 w;
  void main(){
   vec3 E=normalize(cameraPosition-w);
   vec2 p=w.xz;
   float a=sin(p.x*7.+p.y*24.+sin(p.x*10.+phase)+phase*2.);
   float b=sin(p.y*34.+p.x*6.+sin(p.x*3.+phase)-phase*1.7);
   float s=sin(p.x*2.+p.y*15.+phase*1.7+cos(p.y*7.));
   vec2 film=vec2((a+b)*.0025,(b+s)*.008);
   vec3 reflectColor=vec3(.31,.48,.77);
   if(live>.5){
    vec4 q=projector*vec4(w,1.);
    reflectColor=texture2D(mirror,.5+q.xy/max(.001,q.w)*.5+film).rgb;
   }
   vec3 col=mix(vec3(.018,.20,.29),vec3(.043,.41,.43),smoothstep(.2,3.,abs(w.z)+.16*s));
   col=mix(col,reflectColor,.25+.50*pow(1.-E.y,2.));
   float ray=dot(normalize(E+vec3(film.x*4.,film.y,0.)),normalize(vec3(.34,.28,1.)));
   col+=vec3(1.2,.58,.11)*pow(max(ray,0.),39.)*pow(max(.0,.38+.26*b+.17*s+.15*a),2.);
   col+=vec3(.67,.85,1.)*smoothstep(2.42,3.,a+b+s);
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 }));
 water.rotation.x=-PI/2;water.position.y=y;root.add(water);
 let rendered=-1000;
 if(map)water.onBeforeRender=(gl,s,c)=>{
  if(gl.getRenderTarget()||c===view||s!==scene)return;
  const now=performance.now();
  if(now-rendered<(last.distanceToSquared(c.position)>.008||rotation.angleTo(c.quaternion)>.005?105:520))return;
  rendered=now;last.copy(c.position);rotation.copy(c.quaternion);
  view.position.copy(last);view.position.y=2*y-last.y;
  c.getWorldDirection(dir).add(last);dir.y=2*y-dir.y;view.up.set(0,-1,0);view.lookAt(dir);
  view.projectionMatrix.copy(c.projectionMatrix);view.projectionMatrixInverse.copy(c.projectionMatrixInverse);
  view.updateMatrixWorld();u.projector.value.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse);
  const shadow=gl.shadowMap.needsUpdate;
  water.visible=false;gl.shadowMap.needsUpdate=false;
  try{gl.setRenderTarget(map);gl.render(s,view);u.live.value=1}
  finally{gl.setRenderTarget(null);water.visible=true;gl.shadowMap.needsUpdate=shadow}
 };
 return {tick:t=>{u.phase.value=t},dispose(){map?.dispose()}};
}
const measureHint='Let’s fix the bridge! Tap the yellow ruler to measure the gap.';
const measured='Six meters! Pick some wood, then bring it to the bridge.';
const won='We did it! Let’s cross into Whispering Forest.';
const long='That piece is too long. Pick a shorter one.';
const remaining=['','One meter to go.','Two meters to go.','Three meters to go.','Four meters to go.','Five meters to go.'];

// A single continuous mesh keeps the distant skyline closed when facing
// either end of the lake. Colour rock and snow by slope and elevation.
function mountains(far,r){
 const cols=216,rows=10,start=far.p.length/3;
 const ridge=new T.PlaneGeometry(1,1,cols,rows);
 const p=ridge.attributes.position;
 for(let i=0;i<=cols;i++){
  const a=-(i%cols)*2*PI/cols;
  const peak=13+sin(a*11+.61)*3.7+sin(a*17)*1.8+cos(a*27)*1.6+sin(a*46)*.86;
  for(let j=0;j<=rows;j++){
   const h=j/rows,d=27+h*16+sin(a*19)*1.4+r()*1.1;
   const q=a+(r()-.5)*.012;
   p.setXYZ(j*(cols+1)+i,d*cos(q),peak*h-1.8+(r()-.5)*1.2,d*sin(q));
  }
 }
 for(let j=0;j<=rows;j++){
  const i=j*(cols+1);p.setXYZ(i+cols,p.getX(i),p.getY(i),p.getZ(i));
 }
 ridge.computeVertexNormals();
 far.add(ridge,0,0,0,1,1,1,0xffffff);
 for(let i=0;i<p.count;i++){
  const h=p.getY(i),light=.85+r()*.27;
  const k=h>12.5+r()*2?0xffecd6:h>8?0x7b8ca2:0x486b71;
  shade(k,light).toArray(far.c,(start+i)*3);
 }
 ridge.dispose();
}
// Keep valid pieces only. An earned bridge is never taken away.
export function bridgeProject(state){
 let total=0;
 state.lengths=(Array.isArray(state.lengths)?state.lengths:[]).filter(n=>{
   if(![1,2,3].includes(n)||total+n>6)return false;
   total+=n;return true;
 });
 if(state.bridge&&total<6){total=6;state.lengths=[3,3]}
 state.bridge=total===6;state.measured=!!(total||state.measured);
 state.piece=!state.bridge&&[1,2,3].includes(state.piece)?state.piece:0;
 return {
  get total(){return total},
  hint(){
   if(state.bridge)return won;
   if(!state.measured)return measureHint;
   return state.piece?'Bring the '+state.piece+' m piece to the yellow ruler.':remaining[6-total]||measured;
  },
  pick(n){
   if(state.bridge||![1,2,3].includes(n))return false;
   state.piece=n;return true;
  },
  build(){
   if(state.bridge)return 'done';
   if(!state.measured){state.measured=true;return 'measure'}
   if(!state.piece)return 'choose';
   if(total+state.piece>6){state.piece=0;return 'long'}
   total+=state.piece;state.lengths.push(state.piece);state.piece=0;
   state.bridge=total===6;
   return state.bridge?'finish':'fit';
  }
 };
}


export function wilds({state={},save=()=>{},play=()=>{},say=()=>{},notify=()=>{},win=()=>{},travel=()=>{},activity=()=>{},reduced=false,quality='balanced',renderer,scene,hero}){
 const root=new T.Group(),obstacles=[],blocked=[],spots=new Map(),project=bridgeProject(state);
 const low=quality==='low',hi=quality==='high',solid=new Paint(),foliage=new Paint(),far=new Paint(),bright=new Paint(),petals=new Paint();
 const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.84});
 const lit=new T.MeshBasicMaterial({vertexColors:true});
 const size=low?768:hi?1536:1024,g=canvas(size);
 let seed=17501;
 const r=()=>((seed=Math.imul(16807,seed)+7119)>>>0)/4294967296;
 earth(root,g,r,low);
 const water=lake(root,renderer,scene,quality);
 const shadeSpot=(x,z,w,d=w,a=.44)=>{
   g.save();g.translate(x,z);g.scale(w,d);
   const grad=g.createRadialGradient(0,0,0,0,0,1);
   grad.addColorStop(0,'rgba(31,24,40,'+a+')');grad.addColorStop(.54,'rgba(24,14,43,'+a*.61+')');grad.addColorStop(1,'rgba(38,22,48,0)');
   g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore();
 };
 function hit(x,z,w,d=w){const b={x,z,w,d};obstacles.push(b);blocked.push(b)}
 // Narrow rectangles keep the curved bank walkable and leave exactly one
 // opening in the middle. Water isn't a camera obstacle.
 for(const side of [-1,1])for(let i=0;i<29;i++){
   const x=side*(1.6+i*.5);
   blocked.push({x,z:0,w:.5,d:2*shore(abs(x)+.25)});
 }
 const barrier={x:0,z:0,w:3,d:6};if(!state.bridge)blocked.push(barrier);
 const nav=navigate(blocked,[-14.2,14.2,-17.5,16.2]);
 const spawn={x:0,z:9};
 let talking=0,clock=0;
 function speak(line,caption=line){say(line,'oliver');notify(caption,4900);talking=clock+min(4,1+line.length*.036)}
 function sign(x,y,z,label,w,id,theme='#205765',angle=0){
   const h=.46,txt=canvas(384,100);
   txt.fillStyle='#64351b';txt.fillRect(0,0,384,100);
   txt.fillStyle='#ffdc83';txt.fillRect(5,5,374,90);
   txt.fillStyle=theme;txt.fillRect(9,9,366,82);
   txt.fillStyle='#fff7d5';
   for(const dx of [20,364]){txt.beginPath();txt.arc(dx,49,4,0,PI*2);txt.fill()}
   function write(s){
     txt.fillStyle=theme;txt.fillRect(27,9,330,82);
     txt.fillStyle='#fff7d5';txt.font='bold '+(s.length>12?'43':s.length>6?'52':'61')+'px sans-serif';
     txt.textAlign='center';txt.textBaseline='middle';txt.fillText(s,192,52,321);
   }
   write(label);
   const map=texture(txt),mat=new T.MeshBasicMaterial({map,toneMapped:false});
   const group=new T.Group();root.add(group);group.position.set(x,y,z);group.rotation.y=angle;
   group.userData.action='trail:'+id;
   group.relabel=s=>{write(s);map.needsUpdate=true};
   const plank=new T.Mesh(new T.BoxGeometry(w,h,.1),new T.MeshStandardMaterial({color:0xb67a41}));
   group.add(plank);
   for(const side of [-1,1]){
    const name=new T.Mesh(new T.PlaneGeometry(w-.012,h-.01),mat);
    name.position.z=side*.052;name.rotation.y=side===1?0:PI;group.add(name);
   }
   return group;
 }
 const register=(id,x,z,label,run,radius=1.74)=>spots.set(id,{x,z,label,run,radius});
 function lantern(x,y,z){
  solid.box(x,y+.19,z,.29,.056,.29,slate);solid.box(x,y-.19,z,.26,.067,.26,slate);
  bright.box(x,y,z,.183,.35,.183,new T.Color(4.5,2.25,.40));
  for(const side of [-1,1])solid.box(x+side*.105,y,z,.027,.36,.2,slate);
  solid.add(shapes.cone,x,y+.284,z,.182,.17,.182,slate);
 }
 function portal(id,title,x,z,angle=0,mission=false){
  const post=new Paint();
  post.box(x,.73,z,.18,1.46,.18,timber);
  post.add(shapes.cone,x,1.65,z,.20,.25,.2,0xf5c873);
  post.mesh(root,paint,id);
  sign(x,1.25,z,title,max(1.58,title.length*.154),id,mission?'#7d475d':'#1c5962',angle);
  shadeSpot(x,z,.71);hit(x,z,.4);
  const direction=z<0?1:-1;
  register(id,x+sin(angle)*direction,z+cos(angle)*direction,mission?'Try '+title:'Visit '+title,()=>mission?activity(id):travel(id),1.96);
 }
 portal('town','Sunbeam Village',-1.91,14.92,.15);
 portal('beach','Sunny Beach',11.45,10.98,-.7);
 portal('farm','Happy Farm',-11.64,11,.53);
 portal('city','Discovery City',7.47,13.8,-.44);
 portal('mountain','Adventure Mountain',-11,-12.2,.5);
 portal('dream','Dream Island',11.43,-11.95,-.45);
 portal('float','Float Lab',-8.14,6.81,.69,true);
 portal('bridge','Bridge Builders',3.82,11.63,-.48,true);
 portal('plant','Plant Lab',-6.5,-8.46,.27,true);
 portal('hunt','Word Hunt',-4.26,-13.64,.42,true);
 portal('nonfiction','Field Notes',7.1,-8.63,-.47,true);
 portal('treasure','Treasure Survey',5.98,-13.84,-.46,true);

 // An arched welcome for the far bank, with a hanging forest sign and bunting.
 for(const x of [-1.78,1.78]){
  solid.box(x,1.7,-4.37,.22,3.40,.22,timber);
  solid.rod(v(x,2.24,-4.37),v(x*.48,3.14,-4.37),.082,0xb9753c);
  solid.box(x,.20,-4.37,.39,.4,.39,slate);
  lantern(x,1.87,-4.13);hit(x,-4.37,.34);
 }
 solid.box(0,3.21,-4.37,4.42,.17,.35,timber);
 for(const side of [-1,1]){
  solid.box(side*1.09,3.55,-4.37,2.38,.16,.74,0x4d8063,rot(0,0,-side*.25));
  for(let i=0;i<8;i++)solid.box(side*(.15+.284*i),3.675-.071*i,-4.37,.255,.08,.84,shade(0x66a67f,.87+.4*r()),rot(0,0,-side*.25));
 }
 sign(0,2.94,-4.33,'Whispering Forest',2.93,'forest');
 register('forest',0,-4.88,'Explore the forest',()=>speak('Follow the trail to meet a spotted fawn.'));
 for(let i=-5;i<=5;i++){
   const k=i%2===0?0xf4ae32:i<0?0x43b4af:0xf47162;
   solid.add(shapes.cone,i*.265,2.62+.004*i*i,-4.35,.139,.23,.036,k,rot(0,0,PI));
 }
 const ruler=new Paint(),wood=[],labels=[],markers=[];
 for(let j=0;j<6;j++){
   const planks=new Paint(),z=2.5-j;
   for(let i=0;i<4;i++){
    const a=z+.125*(2*i-3);
    planks.box(0,-.068,a,2.62,.16,.238,shade(0xdc9956,.8+r()*.45));
    for(const x of [-1.09,1.09])planks.add(shapes.beam,x,.018,a,.043,.017,.043,slate);
    if(!low)for(let k=0;k<4;k++)planks.box(r()*2-1,.0135,a+.17*(r()-.5),.22+r()*.36,.005,.007,0xb17442);
   }
   for(const x of [-1.22,1.22])planks.rod(v(x,.76,z-.5),v(x,.76,z+.5),.057,cream);
   // The finished deck must accept a normal tap-to-walk, even when the
   // explorer is already on it. Only Oliver and the ruler start activities.
   const mesh=planks.mesh(root,paint);mesh.visible=j<project.total;
   wood.push(mesh);
 }
 for(const x of [-1.24,1.24]){
  solid.box(x,-.19,0,.17,.17,6.61,0x715142);
  for(let j=-3;j<=3;j++){
    solid.add(shapes.beam,x,.01,j,.09,1.79,.09,timber);
    solid.add(shapes.beam,x,.73,j,.094,.104,.094,cream);
    if(j%3===0)lantern(x,1.04,j);
    if(x<0)ruler.box(x,.21,j,.32,.07,.059,0x3b3831);
  }
 }
 ruler.box(-1.24,.14,0,.17,.10,6.02,0xffd239);
 const tool=ruler.mesh(root,lit,'measure');
 const dial=sign(1.52,1.63,3.5,'Measure',1.65,'measure','#9c5d0f',-.23);
 const rulePost=new Paint();
 rulePost.box(1.55,.8,3.5,.16,1.6,.16,0xf4b52a);
 for(let i=0;i<13;i++)rulePost.box(1.55,.14+i*.092,3.585,i%3===0?.14:.07,.033,.018,slate);
 rulePost.mesh(root,paint,'measure');hit(1.55,3.5,.26);
 // Flashing diamond marks the next physical action.
 function marker(x,y,z,id){
  const p=new Paint();p.add(new T.OctahedronGeometry(.14),x,y,z,.97,1.6,.97,new T.Color(6,2.7,.14));
  const m=p.mesh(root,lit,id);markers.push(m);return m;
 }
 marker(1.57,2.23,3.50,'measure');
 const stacks=[[-3.65,5.34],[6.6,6.57],[3.76,5.16]];
 stacks.forEach(([x,z],i)=>{
   const id='plank'+(i+1),length=i+1,color=[0xd77945,0x349b91,0x5359a8][i];
   const stack=new Paint();
   stack.box(x,.145,z,.87,.29,1.05,timber);
   for(const s of [-1,1])stack.box(x+s*.49,.14,z,.153,.28,1.25,slate);
   for(let h=0;h<3;h++){
    stack.box(x,.343+h*.125,z,length,.12,.83,shade(0xe7a751,.8+r()*.28));
    for(const s of [-1,1])stack.box(x+s*length*.346,.501,z,.071,.45,.88,color);
   }
   stack.box(x,.96,z,.12,.69,.12,timber);
   stack.mesh(root,paint,id);hit(x,z,length,.95);shadeSpot(x,z,1.15,.81);
   labels.push(sign(x,1.35,z,(i+1)+' m',1.18,id,['#8f3f2e','#136259','#374286'][i],x<0?.36:-.44));
   marker(x,1.92,z,id);
   register(id,x-Math.sign(x)*.4,z+1.05,()=>state.bridge?'Try Bridge Builders':'Take '+length+' m',()=>{
     if(state.bridge)return activity('bridge');
     project.pick(length);save();play('collect');sync();
     if(!state.measured)speak(measureHint);
     else notify('Carrying '+length+' m. Tap the yellow ruler to fit it.',4400);
   },1.84);
 });
 // An armful of boards travels with the explorer between the piles and
 // the ruler. Its length matches the chosen pile.
 const parcel=new Paint();
 for(let i=0;i<3;i++)parcel.box(-.386,.77+i*.089,0,.19,.081,1,shade(0xf5b961,.85+i*.14));
 for(const side of [-1,1])parcel.box(-.386,.865,side*.346,.208,.277,.042,0x625040);
 const bundle=parcel.mesh(root,paint);
 bundle.raycast=()=>{};bundle.visible=false;bundle.castShadow=false;
 let dropTime=-9,dropStart=0,measuredAt=-9;
 function sync(){
  wood.forEach((piece,i)=>{piece.visible=i<project.total});
  tool.visible=state.measured&&!state.bridge;
  markers.forEach((marker,i)=>{marker.visible=!state.bridge&&(i===0?!state.measured||!!state.piece:state.measured&&!state.piece&&i<=6-project.total)});
  labels.forEach((label,i)=>{label.position.y=state.piece===i+1?1.57:1.35});
  dial.visible=!state.bridge;
  dial.relabel(!state.measured?'Measure':state.piece?'Fit '+state.piece+' m':(6-project.total)+' m left');
 }
 function build(){
  const previous=project.total,result=project.build();
  if(result==='done')return activity('bridge');
  sync();save();
  if(result==='measure'){
    measuredAt=clock;
    play('tap');speak(measured,state.piece?'6 m to cross. Place your '+state.piece+' m piece.':'The gap is 6 m. Choose a wood pile.');
  }else if(result==='long'){
    play('retry');speak(long,long+' '+remaining[6-project.total]);
  }else if(result==='choose'){
    speak(remaining[6-project.total]||measured,project.total+' of 6 m. Tap a pile of boards.');
  }else{
    dropTime=clock;dropStart=previous;
    play('build');
    if(result==='finish'){
      blocked.splice(blocked.indexOf(barrier),1);
      win('bridge');speak(won,state.lengths.join(' + ')+' = 6 m. The forest is open!');
    }else speak(remaining[6-project.total],(state.lengths.length>1?state.lengths.join(' + ')+' = ':'')+project.total+' m placed. '+remaining[6-project.total]);
  }
 }
 register('measure',.25,4.47,()=>!state.measured?'Measure the gap':state.bridge?'Try Bridge Builders':state.piece?'Place '+state.piece+' m':'Need '+(6-project.total)+' m',build,2.4);
 sync();

 const oliver=friendModel('oliver');oliver.position.set(-1.91,0,4.18);oliver.rotation.y=.65;
 oliver.userData.action='trail:measure';root.add(oliver);shadeSpot(-1.91,4.18,.71);
 hit(-1.91,4.18,.47);
 sign(-1.90,2.06,4.18,'Oliver',1.12,'measure','#2f605d',.51);


 // Young muntjac with paired spots, striped muzzle and independently
 // bobbing ears. It observes the child from the far side of the bridge.
 const coat=new Paint(),fur=0xcc733b,dark=0x38212c,milk=0xffedcf;
 coat.ball(0,.72,-.08,.34,.34,.59,fur);
 coat.ball(0,.63,-.14,.303,.215,.52,milk);
 coat.ball(0,.96,.21,.275,.43,.249,fur,rot(.27));
 coat.ball(0,1.31,.31,.358,.353,.366,fur);
 coat.ball(0,1.17,.56,.245,.155,.198,milk);
 coat.ball(0,1.23,.709,.093,.065,.073,dark);
 coat.ball(0,.795,-.609,.106,.104,.22,milk,rot(.62));
 for(const side of [-1,1]){
   for(const z of [-.34,.16]){
    coat.rod(v(.17*side,.074,z),v(.198*side,.769,z+.05),.069,fur);
    coat.ball(.17*side,.069,z+.021,.088,.075,.111,dark);
   }
   coat.ball(.183*side,1.37,.591,.072,.094,.057,dark);
   coat.ball(.169*side,1.4,.639,.021,.021,.021,milk);
   coat.ball(.321*side,1.564,.31,.118,.254,.074,fur,rot(0,0,-.83*side));
   coat.ball(.337*side,1.572,.359,.077,.174,.039,0xf7bea2,rot(0,0,-.83*side));
   for(let i=0;i<4;i++)coat.ball(side*(.289-.027*cos(i)),.86+.053*(i%2),-.367+.135*i,.041,.04,.045,milk);
 }
 const deer=coat.mesh(root,paint,'animal');
 deer.position.set(1.81,0,-9.67);shadeSpot(1.81,-9.67,.715);hit(1.81,-9.67,.63,.87);
 register('animal',1.3,-8.64,'Help the fawn',()=>activity('animal'),2.64);
 // A carved chest on the fieldwork trail.
 const chest=new Paint();
 chest.box(4.06,.35,-13.49,1.19,.7,.73,0xa44622);
 chest.add(shapes.beam,4.06,.68,-13.49,.41,1.20,.38,0x984322,rot(0,0,PI/2));
 for(const side of [-1,1])for(const y of [.24,.64,.95]){
  chest.box(4.06+.42*side,y,-13.49,.11,.29,.841,cream);
 }
 chest.box(4.06,.568,-13.07,.22,.23,.04,cream);chest.ball(4.06,.581,-13.045,.041,.061,.014,slate);
 chest.mesh(root,paint,'treasure');hit(4.06,-13.49,1.16,.84);shadeSpot(4.06,-13.49,1.03);
 // A tent, map table and a circle of lanterns.
 for(const [x,z] of [[-9.6,-15.6],[9.65,-15.8]]){
  const tent=new Paint();
  for(const s of [-1,1]){
   tent.box(x+s*.962,1.23,z,.063,3.25,3.5,s<0?0xe99b4e:0xfdda89,rot(0,0,s*.644));
   tent.rod(v(x+s*1.95,.025,z+1.77),v(x,2.59,z+1.77),.095,timber);
   tent.rod(v(x+s*1.95,.025,z-1.77),v(x,2.59,z-1.77),.064,timber);
  }
  tent.rod(v(x,2.49,z-1.93),v(x,2.49,z+1.93),.103,timber);
  tent.box(x,.038,z,3.69,.096,3.45,0xc88157);
  for(let i=0;i<2;i++){
   tent.box(x-.58+i*1.16,.193,z,.92,.21,2.16,i===1?0xbe3c52:0x46a29a);
   tent.ball(x-.58+i*1.16,.34,z-.83,.41,.103,.32,milk);
  }
  tent.mesh(root,paint,x<0?'mountain':'dream');hit(x,z,3.87,3.48);shadeSpot(x,z,2.64);
 }
 for(const [x,z] of [[-3.09,-7.24],[3.92,-7.5],[.0,-16.45],[-8.83,9.7],[8.7,8.92],[-2.28,12.4]]){
  solid.add(shapes.beam,x,.56,z,.083,1.17,.083,timber);
  lantern(x,1.34,z);hit(x,z,.22);shadeSpot(x,z,.32);
 }
 // Broadleaf crowns. A few crossed cut-outs give the silhouettes individual
 // leaves while large opaque lobes keep mobile overdraw low.
 const leaves=canvas(192);leaves.translate(96,96);
 for(let i=0;i<129;i++){
  const a=r()*PI*2,d=Math.sqrt(r())*73,b=.45+r()*.55;
  leaves.save();leaves.translate(d*cos(a),d*sin(a));leaves.rotate(a+.65*r()-.325);
  leaves.fillStyle='rgb('+Math.floor(255*b)+' '+Math.floor(251*b)+' '+Math.floor(238*b)+')';
  leaves.beginPath();leaves.moveTo(-14,0);leaves.quadraticCurveTo(0,-11,18,0);leaves.quadraticCurveTo(0,11,-14,0);leaves.fill();leaves.restore();
 }
 const pineColours=[0x2d7955,0x4a9469,0x559962,0x488478];
 const grove=[0x8dbc46,0xbccc54,0x609c4d,0xc7723f,0x82a844,0x3f9b6d,0xba8249];
 function crown(x,y,z,h,color){
  solid.add(shapes.rock,x,y,z,h,h*.77,h,shade(color,.85),rot(.45,r(),r()-.5));
  for(let i=0;i<(low?5:10);i++){
   const a=i*2.39,q=cos(i*1.77)*.45,b=new T.Quaternion().setFromUnitVectors(v(0,0,1),v(cos(a),q,sin(a)).normalize());
   foliage.add(shapes.card,x+cos(a)*h*.81,y+h*q,z+sin(a)*h*.81,h*1.44,h*1.42,1,shade(color,1.01+q),b);
  }
 }
 function tree(x,z,h,pine=false){
  const bark=0x7d5034,ax=x+.14*r(),az=z+.17*r();
  if(abs(x)<15&&abs(z)<18.3)hit(x,z,.71);
  shadeSpot(x,z,1.4,.95);shadeSpot(x+.4,z+.93,h*.49,h*.59,.34);
  solid.add(shapes.beam,x,h*.31,z,h*.047,h*.63,h*.047,bark);
  for(let i=0;i<5;i++){
   const q=i*1.257;
   solid.rod(v(x+.61*cos(q),0,z+.61*sin(q)),v(x,h*.14,z),.104,bark);
  }
  if(pine){
   const hue=pineColours[Math.floor(r()*4)];
   for(let k=0;k<6;k++){
    const d=h*(.263-.032*k),s=h*(.404+.098*k);
    solid.add(pineTop,x,s,z,d,h*.343,d,shade(hue,.73+.16*k),rot(.03*sin(k),k*.51));
   }
  }else{
   const hue=grove[Math.floor(r()*grove.length)];
   for(let j=0;j<5;j++){
    const q=j*1.257+.55,dx=h*.247*cos(q),dz=h*.247*sin(q),py=h*(.54+r()*.2);
    solid.rod(v(x,h*.29,z),v(ax+dx*.74,py*.76,az+dz*.72),h*.021,bark);
    solid.rod(v(ax+dx*.74,py*.76,az+dz*.72),v(ax+dx,py,az+dz),h*.016,bark);
    crown(ax+dx,py,az+dz,h*.143,shade(hue,.86+.29*r()));
   }
   crown(x,h*.84,z,h*.24,shade(hue,1.12));
  }
 }
 for(const [x,z,h,p] of [
  [-6.14,5.26,5.45],[-9.83,7.6,6.2,1],[9.12,7.06,5.62],[13.79,7.44,7,1],
  [6.35,12,5.25],[-4.77,11.08,6],[-13,14.51,7.3,1],[12.13,14.7,6],[-7.74,15,6.7,1],
  [-4.21,-5.3,7.2,1],[4.58,-5.23,6.4],[-9.43,-6.66,6.35],[11.1,-7.09,7.93,1],
  [-3.75,-9,6.55],[4.15,-9.37,5.84,1],[-13.56,-8.57,7.36,1],[13.53,-14.44,7.14],
  [2.23,-15.5,7.55,1],[-2.25,-16.01,7.69],[-7.09,-17.26,6.1,1],[6.36,-17.73,7.4,1]
 ])tree(x,z,h,p);
 // Evergreen silhouettes in receding layers, with ragged alpine peaks behind.
 for(let j=0;j<(low?1:2);j++)for(let i=0;i<98;i++){
  const a=i*PI*2/98+r()*.03,d=1+r()*.127+j*.2;
  const x=17.86*d*Math.sign(sin(a))*abs(sin(a))**.59,z=19.22*d*Math.sign(cos(a))*abs(cos(a))**.61;
  if(abs(z)<shore(x))continue;
  const h=4.3+r()*6.12+j*3.13,base=0x48725f;
  far.add(shapes.beam,x,.77,z,.194,3.5,.193,timber);
  for(let k=0;k<4;k++){
   const w=h*(.267-k*.044);
   far.add(distantTop,x,h*(.295+k*.166),z,w,h*.426,w,shade(base,.58+.38*r()+k*.214),rot(.036*sin(i),i+k*.41));
  }
 }
 mountains(far,r);
 for(const side of [-1,1])for(let i=0;i<90;i++){
   const x=side*(i+4)*.244,z=shore(x);
   for(const a of [-1,1]){
     solid.add(shapes.rock,x,-.493,a*z,.34+r()*.32,.52+r()*.26,.54,shade(0x847876,.71+r()*.6),rot(.11,a*x,.3));
     if(r()>.76){
       for(let k=0;k<4;k++)solid.rod(v(x+.175*r(),-.58,a*z-.18*a),v(x+.24*r()-.1,.40*r(),a*z-.31*a),.019,0x78974f);
     }
   }
 }
 // Shoreline accents and clusters of woodland flowers.
 for(let j=0;j<(low?110:220);j++){
   const x=32*r()-16,z=r()*36-18;
   if(abs(z)<shore(x)+.72||path(x,z)<1.25)continue;
   const color=[0xf14e77,0xfd9d3a,0xece3ff,0x9959c4,0xffde69][Math.floor(5*r())];
   if(path(x,z)>2.2&&r()<.38)crown(x,.31,z,.42+r()*.36,grove[Math.floor(r()*4)]);
   for(let k=0;k<6;k++){
    const a=x+r()-.5,b=z+r()-.5,h=.19+r()*.29;
    petals.rod(v(a,0,b),v(a+.079,h,b),.017,leaf);
    petals.add(shapes.stone,a+.074,h,b,.092,.072,.084,color);
    petals.add(shapes.stone,a+.074,h+.056,b,.047,.033,.047,cream);
   }
 }
 for(let i=0;i<(low?1100:2800);i++){
   const x=r()*31-15.5,z=r()*35-17.5;
   if(abs(z)<shore(x)||path(x,z)<1.1)continue;
   const h=.05+.19*r(),k=shade(0x8dbe58,.74+r()*.49);
   petals.add(shapes.card,x,.45*h,z,.051,h,1,k,rot(r()*.47,PI*r(),.51*r()));
 }
 // Lily pads, water lilies, floating ripples and a pair of swimming ducks.
 const ducks=[];
 for(const side of [-1,1]){
  for(let i=0;i<24;i++){
    const x=side*(3+r()*11),z=(r()<.5?-1:1)*(shore(x)-.62-.83*r());
    solid.add(shapes.beam,x,-.444,z,.27,.025,.24,0x639f56);
    if(i%4===0){
     for(let k=0;k<6;k++){
      const a=k*1.047;
      solid.add(shapes.stone,x+.075*cos(a),-.398,z+.075*sin(a),.075,.085,.075,0xffbdcb);
     }
     solid.ball(x,-.331,z,.046,.047,.044,cream);
    }
  }
  const duck=new Paint();
  duck.ball(0,0,0,.21,.149,.297,0xeacc95);
  duck.ball(0,.225,.18,.148,.139,.14,side===1?0x2f8167:0xe4ae54);
  duck.ball(0,.199,.328,.079,.043,.126,0xe98322);
  for(const a of [-1,1]){
   duck.ball(.104*a,.245,.255,.025,.029,.026,slate);
   duck.ball(.15*a,.03,-.014,.088,.092,.211,0x996947);
  }
  ducks.push(duck.mesh(root,paint,'float'));
 }
 const bugs=new Paint();
 for(let i=0;i<(low?18:48);i++)bugs.ball(r()*24-12,r()*1.69+.31,r()*12-17,.026,.027,.026,new T.Color(5,3,.62));
 const fireflies=bugs.mesh(root,lit);fireflies.raycast=()=>{};
 const b=solid.mesh(root,paint);b.receiveShadow=true;
 const foliageMesh=foliage.mesh(root,new T.MeshStandardMaterial({vertexColors:true,map:texture(leaves),alphaTest:.46,side:T.DoubleSide}));
 const distance=far.mesh(root,paint);distance.castShadow=false;distance.raycast=()=>{};
 const grass=petals.mesh(root,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));
 bright.mesh(root,lit).castShadow=false;
 for(const o of [fireflies,grass,foliageMesh]){
  o.castShadow=false;o.raycast=()=>{};
 }
 function tick(dt,t,pos){
  clock=t;
  const tm=reduced?0:t;
  water.tick(tm);
  tool.scale.z=reduced?1:min(1,max(.01,(t-measuredAt)*1.35));
  tool.position.z=3*(1-tool.scale.z);
  bundle.visible=!!(hero?.visible&&state.piece);
  if(bundle.visible){
    bundle.position.copy(hero.position);bundle.rotation.y=hero.rotation.y;
    bundle.scale.z=state.piece;
  }
  const d=pos?hypot(pos.x-oliver.position.x,pos.z-oliver.position.z):9;
  const heading=d<5?Math.atan2(pos.x-oliver.position.x,pos.z-oliver.position.z):.65;
  oliver.rotation.y+=Math.atan2(sin(heading-oliver.rotation.y),cos(heading-oliver.rotation.y))*min(1,dt*6);
  oliver.userData.tick(tm,dt,0,t<talking?'talk':'idle');
  markers.forEach((m,i)=>{m.position.y=.068*sin(3*tm+i)});
  for(let i=dropStart;i<project.total;i++){
    wood[i].position.y=reduced?0:.75*max(0,min(1,1-(t-dropTime-(i-dropStart)*.088)/.39))**2;
  }
  deer.rotation.y=-.35+.18*sin(tm*1.26);deer.scale.y=1+.02*sin(tm*1.9);
  fireflies.position.set(.47*sin(.82*tm),.12*cos(tm),.57*cos(.58*tm));
  ducks.forEach((o,i)=>{
   const a=tm*.31+i*2.7;
   o.position.set(-5.28+2.41*cos(a),-.4+.036*sin(2*tm+2*i),sin(a)*1.68);
   o.rotation.y=Math.atan2(-2.41*sin(a),1.68*cos(a));
  });
 }
 tick(0,0);
 const available=id=>spots.has(id)&&(state.bridge||spots.get(id).z>0);
 function target(id){
  const s=spots.get(id);if(!s)return null;
  if(!available(id))return {x:.25,z:4.47};
  return {x:s.x,z:s.z};
 }
 function near(pos){
  let dist=Infinity,action=null;
  for(const [id,s] of spots){
   if(!available(id))continue;
   const d=hypot(pos.x-s.x,pos.z-s.z);
   if(d>dist||d>s.radius)continue;
   dist=d;action={id,label:typeof s.label==='function'?s.label():s.label};
  }
  return action;
 }
 function interact(id){
  if(!spots.has(id))return;
  if(!available(id)){speak(project.hint());return}
  spots.get(id).run();
 }
 function hint(){
  if(state.bridge)return 'Cross the bridge to meet the fawn and explore the forest.';
  return project.hint();
 }
 return {root,nav,obstacles,spawn,near,target,interact,tick,hint,dispose(){water.dispose();release(root)}};
}
