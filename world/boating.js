import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const {sin,cos,PI,abs,hypot}=Math;
const V=(...args)=>new T.Vector3(...args);
const clamp=T.MathUtils.clamp;
const sea=-.69, deck=.343;
const mooring=V(1,sea,17.18);
const spot=Object.freeze({x:.65,z:12.35});
const gold=0xffbd51, honey=0xe5a259, oak=0x884828, cream=0xfff3cd, ink=0x163857, red=0xec563c, teal=0x097e81;

// Convex limits leave room for the bow to turn at the quay, moored
// sailboats and far shore. Tap paths between legal points are safe.
export function channel(x,z){
 x=clamp(x,.9,13.7);
 return {x,z:clamp(z,17.1,27.8-.61*x)};
}

// Fold each set of fixed fittings into one vertex-coloured geometry.
function fittings(parent,m){
 const chunks=[];
 function add(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0){
   if(g.index)g=g.toNonIndexed();
   g.deleteAttribute('uv');
   g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z);
   const n=g.attributes.normal,tint=new T.Color(col),rgb=new Float32Array(n.count*3);
   for(let i=0;i<n.count;i++){
     const f=.88+.14*n.getY(i);
     rgb[i*3]=tint.r*f;rgb[i*3+1]=tint.g*f;rgb[i*3+2]=tint.b*f;
   }
   g.setAttribute('color',new T.BufferAttribute(rgb,3));
   chunks.push(g);
 }
 const box=(c,x,y,z,w,h,d,...r)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,...r);
 const pin=(c,x,y,z,r,h,...a)=>add(new T.CylinderGeometry(r,r,h,12),c,x,y,z,...a);
 const ring=(c,x,y,z,r,t,...a)=>add(new T.TorusGeometry(r,t,6,24),c,x,y,z,...a);
 function rope(c,points,width){
   add(new T.TubeGeometry(new T.CatmullRomCurve3(points),Math.max(8,points.length*2),width,6,false),c);
 }
 function end(){
  const mesh=new T.Mesh(mergeGeometries(chunks),m);
  mesh.receiveShadow=true;parent.add(mesh);
  return mesh;
 }
 return {box,pin,ring,rope,add,end};
}

function landing(m,light){
 const dock=new T.Group();
 dock.position.set(spot.x,0,13);
 const {box,pin,ring,rope,end}=fittings(dock,m);
 for(let i=0;i<10;i++){
   const z=i*.215-.32;
   box([0xb2764a,0xca875b,0xc48754,0xae6b43][i%4],0,-.069,z,2.12,.158,.205);
   for(const side of [-1,1]){
    pin(ink,.846*side,.015,z,.021,.011);
    box(oak,.57*side,.011,z+.038,.24+.13*sin(i*3+side),.003,.006);
   }
 }
 for(const x of [-.94,.94]){
  for(const z of [-.29,.65,1.61]){
   pin(oak,x,-.28,z,.12,1.64);
   for(const y of [.29,.36,.43,.54])pin(y===.54?gold:cream,x,y,z,.13,.058);
  }
  for(let i=0;i<2;i++)rope(cream,[V(x,.42,-.29+i*.95),V(x,.26,.19+i*.95),V(x,.42,.66+i*.95)],.029);
 }
 // Round ferry crest and the guiding beacon face the path.
 pin(oak,.94,1.19,-.29,.048,1.44);
 pin(teal,.94,1.31,-.29,.35,.1,PI/2);
 ring(gold,.94,1.31,-.352,.31,.025);
 box(cream,.94,1.23,-.357,.387,.072,.023);
 box(cream,.94,1.39,-.357,.035,.252,.023);
 for(let i=0;i<6;i++)box(cream,.857,1.3+.036*i,-.357,.128-i*.018,.036,.02);
 for(const y of [1.8,2.07])pin(ink,.94,y,-.29,.168,.075);
 const bulb=new T.Mesh(new T.CylinderGeometry(.125,.125,.255,10),light);
 bulb.position.set(.94,1.935,-.29);dock.add(bulb);
 pin(gold,.94,2.143,-.29,.052,.103);
 end().castShadow=true;
 dock.userData.action='boat';
 return dock;
}

// Lapstrake runabout with a tapered bow and raised gunwales.
function runabout(m,light){
 const craft=new T.Group(),helm=new T.Group();
 const {box,pin,ring,rope,add,end}=fittings(craft,m);
 const hull=(u,side,scale,h)=>{
   const w=.925-.241*(1-u)**3-.894*u**5;
   return V(side*w*scale,h+.12*u**5+.056*(1-u)**4,(u*3.62-1.71)*scale);
 };
 const courses=[[-.36,.68,ink],[.04,.875,teal],[.114,.912,cream],[.18,.934,0x106f79],[.45,1,0x0e6590],[.494,1.005,cream],[.59,1.03,oak],[.623,1.036,honey]];
 for(let j=1;j<courses.length;j++){
  const [h,s,c]=courses[j],[bottom,k]=courses[j-1],vertices=[];
  function quad(a,b,d,e){for(const v of [a,b,d,a,d,e])vertices.push(v.x,v.y,v.z)}
  for(const side of [-1,1]){
    for(let i=0;i<20;i++){
      const a=i/20,b=(i+1)/20;
      quad(hull(a,side,k,bottom),hull(a,side,s,h),hull(b,side,s,h),hull(b,side,k,bottom));
    }
    const a=side===1?1:0;
    quad(hull(a,-1,k,bottom),hull(a,-1,s,h),hull(a,1,s,h),hull(a,1,k,bottom));
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.computeVertexNormals();add(g,c);
 }
 // Fit the boards to the hull's actual cross-section at the deck height.
 function plank(a,b,color){
   const vertices=[];
   for(const [u,side] of [[a,-1],[b,-1],[b,1],[a,-1],[b,1],[a,1]]){
     const h=deck-.12*u**5-.056*(1-u)**4;
     const p=hull(u,side,.934+.066*(h-.18)/.27,h);
     vertices.push(p.x,p.y,p.z);
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
   g.computeVertexNormals();add(g,color);
 }
 for(let j=0;j<25;j++){
   plank(j/25,(j+.96)/25,[honey,0xe8ad68,0xcc854a,0xd99557][j%4]);
   plank((j+.96)/25,(j+1)/25,oak);
 }
 for(const side of [-1,1]){
   const line=Array.from({length:21},(_,j)=>hull(j/20,side,1.035,.612));
   rope(cream,line,.045);
   for(const z of [-.84,.1,.88]){
    const x=hull((z+1.71)/3.62,side,1.014,0).x;
    pin(gold,x,.698,z,.033,.17);
    pin(oak,x,.785,z,.048,.038);
    pin(gold,x,.394,z,.068,.052,0,0,PI/2);
   }
   box(honey,side*.627,.461,-1.21,.11,.312,.22);
 }
 box(oak,0,.574,-1.205,1.414,.104,.416);
 box(cream,0,.642,-1.205,1.336,.057,.367);
 box(red,0,.69,-1.2,1.218,.07,.327);
 box(oak,.23,.699,.19,.239,.74,.258);
 box(ink,.23,1.08,.17,.403,.18,.311);
 box(honey,.23,1.2,.17,.439,.078,.313);
 pin(gold,.23,1.282,.17,.078,.11);
 // Helm turns with the rudder.
 helm.position.set(.23,1.177,-.025);
 const wheel=fittings(helm,m);
 wheel.ring(oak,0,0,0,.194,.025);wheel.pin(gold,0,0,0,.06,.108,PI/2);
 for(let i=0;i<4;i++)wheel.pin(honey,0,0,0,.014,.501,0,0,i*PI/4);
 wheel.end();craft.add(helm);
 // Lifebuoy on the transom, twin brass lights, pennant to port.
 ring(red,0,.408,-1.759,.183,.057);
 for(let i=0;i<4;i++)add(new T.TorusGeometry(.183,.059,6,5,.41),cream,0,.408,-1.759,0,0,i*PI/2-.205);
 for(const side of [-1,1]){
   pin(ink,.591*side,.688,-1.62,.073,.137);
   const lamp=new T.Mesh(new T.SphereGeometry(.069,8,6),light);
   lamp.position.set(.591*side,.783,-1.62);craft.add(lamp);
 }
 pin(oak,-.694,1.012,-1.43,.019,.847);
 pin(gold,-.694,1.448,-1.43,.044,.064);
 for(let j=0;j<8;j++)box(j===2?cream:red,-.694-j*.043,1.26+.018*sin(j),-1.433+.035*sin(j*.7),.048,.245-j*.029,.027);
 end();craft.userData.action='boat';
 return {craft,helm};
}

// A small pool of foam flecks travels aft. No objects are allocated per fleck.
function spray(){
 const foam=new T.InstancedMesh(new T.SphereGeometry(1,6,4),new T.MeshBasicMaterial({
  color:0xb0effa,transparent:true,opacity:.69,depthWrite:false
 }),72);
 foam.frustumCulled=false;foam.raycast=()=>{};foam.visible=false;
 const m=new T.Matrix4();
 return {foam,update(t,speed){
   foam.visible=abs(speed)>.14;
   if(!foam.visible)return;
   for(let i=0;i<foam.count;i++){
     const age=(i*.61803+t*1.08)%1;
     const width=(1-age)*Math.min(.084,abs(speed)*.033);
     const x=(i%2?1:-1)*(.87+.44*age+.085*sin(i*43));
     m.makeScale(width,.036*(1-age),width*1.84);
     m.setPosition(x,.012+sin(age*PI)*.058,Math.sign(speed)*(.66-age*3.66+.231*sin(i*12)));
     foam.setMatrixAt(i,m);
   }
   foam.instanceMatrix.needsUpdate=true;
 }};
}

export function boating(town){
 const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.52,side:T.DoubleSide});
 const light=new T.MeshStandardMaterial({color:0xffd990,emissive:0xffae47,emissiveIntensity:2.48});
 const dock=landing(paint,light),{craft,helm}=runabout(paint,light);
 const {foam,update}=spray();
 town.add(dock,craft,foam);
 let pilot=null,companion=null,heading=.46,speed=0,course=null,reduced=false;
 const position=craft.position.copy(mooring);
 craft.rotation.order='YXZ';craft.rotation.y=heading;
 const shoe=V(.23,deck,-.329),paw=V(-.432,deck,.213);
 function rock(t){
  const bob=reduced?0:sin(1.88*t)*.035+cos(t*2.42)*.012;
  position.y=sea+bob;
  craft.rotation.set(reduced?0:.015*sin(1.61*t)-.009*speed,heading,reduced?0:.028*cos(1.91*t),'YXZ');
 }
 function pose(actor,foot,yaw,dt,t,action){
   actor.position.copy(foot).applyQuaternion(craft.quaternion).add(position);
   actor.rotation.set(0,yaw,0);
   actor.userData.tick(t,dt,0,action);
 }
 function tick(dt,t,x=0,z=0,turn=0,fishing=false){
   if(!pilot){rock(t);return}
   if(x||z||turn||fishing)course=null;
   if(fishing)speed=0;
   let steer=fishing?0:clamp(turn-x,-1,1);
   let goal=fishing?0:z*(z<0?1.69:3.15);
   if(course){
    const dx=course.x-position.x,dz=course.z-position.z,d=hypot(dx,dz);
    if(d<.16){course=null;speed=0}
    else{
     const angle=Math.atan2(dx,dz)-heading;
     const delta=Math.atan2(sin(angle),cos(angle));
     steer=clamp(delta/(1.62*Math.max(.18,dt)),-1,1);
     goal=Math.min(3.13,2.9*d)*Math.max(0,cos(delta))**3;
    }
   }
   heading+=steer*1.62*dt;
   helm.rotation.z=T.MathUtils.damp(helm.rotation.z,steer*.78,9,dt);
   speed=T.MathUtils.damp(speed,goal,5.3,dt);
   const fromX=position.x,fromZ=position.z;
   const p=channel(fromX+sin(heading)*speed*dt,fromZ+cos(heading)*speed*dt);
   position.x=p.x;position.z=p.z;
   const step=hypot(p.x-fromX,p.z-fromZ);
   if(step<.0001&&dt>.001)speed=0;
   rock(t);foam.position.set(p.x,sea,p.z);foam.rotation.y=heading;
   update(t,reduced?0:Math.sign(speed)*Math.min(abs(speed),step/Math.max(.001,dt)));
   pose(pilot,shoe,heading,dt,t,fishing?'fish':'sail');
   pose(companion,paw,heading+2.79,dt,t,'sit');
 }
 return {
   board(hero,pup,lowMotion=false){
    pilot=hero;companion=pup;reduced=lowMotion;course=null;speed=0;heading=.46;
    position.copy(mooring);pilot.visible=companion.visible=true;tick(0,0);
   },
   tick,
   target(p){
    if(pilot&&Number.isFinite(p?.x)&&Number.isFinite(p?.z))course=channel(p.x,p.z);
   },
   camera(eye,at,aspect,orbit=0){
     const a=heading+orbit,s=sin(a),c=cos(a);
     // Crank up the boom as it approaches the pier or a moored sailboat.
     const radius=aspect<.75?5:4.55;
     let reach=radius;
     for(let d=1.44;d<radius;d+=.18){
       const x=position.x-s*d,z=position.z-c*d;
       if((x<-.48&&z<24.53)||hypot(x-13.5,z-24.85)<1.72||hypot(x-4.8,z-29.65)<1.62||
           z<12.26||x>15.46||z>30-.48*x){
         reach=d;break;
       }
     }
     const lift=Math.sqrt(radius**2+2.85**2-reach**2);
     eye.set(position.x-s*reach,sea+lift+.44,position.z-c*reach);
     at.set(position.x+s*.56,sea+1.02,position.z+c*.56);
   },
   finish(){
     if(!pilot)return;
     pilot.position.set(spot.x,0,spot.z);companion.position.set(spot.x+1,0,spot.z);
     pilot.rotation.set(0,PI,0);companion.rotation.set(0,PI,0);
     pilot.userData.tick(0,0,0,'idle');companion.userData.tick(0,0,0,'idle');
     pilot=companion=course=null;speed=0;heading=.46;
     position.copy(mooring);craft.rotation.set(0,heading,0);
     helm.rotation.z=0;foam.visible=false;
   },
   get spot(){return spot},get position(){return position},
   get heading(){return heading},get speed(){return speed}
 };
}
