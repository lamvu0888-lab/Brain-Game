import * as T from 'three';
import {pathDistance} from './land.js';

const V=(...a)=>new T.Vector3(...a);
const clamp=x=>Math.min(1,Math.max(0,x));
// Stationary light and dampness fields in world space. Build once using metres,
// independent of the pixel density of the screen or the paving texture.
function bake(lamps,low){
 const size=low?384:768,bytes=new Uint8Array(4*size*size);
 let seed=11920;
 const random=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296);
 const grain=new Float32Array(256*256).map(random);
 function noise(x,z){
  const i=Math.floor(x),j=Math.floor(z),a=x-i,b=z-j;
  const u=a*a*(3-2*a),v=b*b*(3-2*b);
  const left=i&255,right=(i+1)&255,bottom=(j&255)*256,top=((j+1)&255)*256;
  return (1-v)*((1-u)*grain[left+bottom]+u*grain[right+bottom])+v*((1-u)*grain[left+top]+u*grain[right+top]);
 }
 for(let j=0,k=0;j<size;j++)for(let i=0;i<size;i++){
   const x=(i+.5)/size*40-20,z=(j+.5)/size*40-20;
   const road=clamp((.23-pathDistance(x,z))*8);
   const pool=noise(x*.83,z*.98)*.52+noise(x*1.63,z*1.71)*.22+noise(x*4.8,z*4.8)*.15+noise(x*11,z*11)*.08+random()*.03;
   bytes[k++]=255*road;
   bytes[k++]=255*pool;
   bytes[k++]=255*(.42*noise(x*5,z*5)+.48*noise(x*9,z*11)+.1*random());
   bytes[k++]=0;
 }
 for(const lamp of lamps){
   const x=(lamp.x+20)*size/40,z=(lamp.z+20)*size/40,r=(lamp.y>2.2?4.4:3.3)*size/40;
   for(let j=Math.max(0,Math.floor(z-r));j<=Math.min(size-1,z+r);j++){
    for(let i=Math.max(0,Math.floor(x-r));i<=Math.min(size-1,x+r);i++){
     const d=((i-x)**2+(j-z)**2)/(r*r),k=(i+j*size)*4+3;
     bytes[k]=Math.min(255,bytes[k]+Math.round(221*clamp(1-d)**3/(1+6*d)));
    }
   }
 }
 const map=new T.DataTexture(bytes,size,size);
 map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true;
 return map;
}

// Each lantern gets soft scattered light with depth-tested occlusion. All
// the quads are drawn at once to keep draw calls down on mobile.
function glows(points){
 const verts=[],coords=[],idx=[];
 for(const [p,w] of points){
   const i=verts.length/3;
   for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    verts.push(p.x,p.y,p.z);coords.push(x,y,w);
   }
   idx.push(i,i+1,i+2,i,i+2,i+3);
 }
 const g=new T.BufferGeometry();
 g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 g.setAttribute('corner',new T.Float32BufferAttribute(coords,3));
 const halos=new T.Mesh(g,new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`attribute vec3 corner; varying vec2 v; varying float power;
   void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     float d=length(p.xyz);v=corner.xy;
     power=smoothstep(.37,1.65,d)*min(1.,corner.z*1.35);
     p.xyz-=normalize(p.xyz)*min(.42,corner.z*.24);
     p.xy+=v*corner.z*(.96+.012*d);
     gl_Position=projectionMatrix*p;
   }`,
   fragmentShader:`varying vec2 v; varying float power;
   void main(){
     float d=length(v);
     float glow=pow(max(0.,1.-d),3.)*.39+exp(-d*d*52.)*.29;
     gl_FragColor=vec4(1.,.52,.144,glow*power);
   }`
 }));
 halos.frustumCulled=false;halos.renderOrder=5;halos.raycast=()=>{};
 return halos;
}

// The mirror is updated from the camera reflected about the pavement.
// Keeping projective coordinates from the same pass lets us reuse it while
// standing still. Low settings skip this pass, using streaks and IBL instead.
function mirror(renderer,scene,ground,water,deck,quality,uniforms){
 const high=quality==='high',low=quality==='low';
 if(low)return ()=>{};
 const hdr=renderer.extensions.has('EXT_color_buffer_float');
 const target=new T.WebGLRenderTarget(high?512:320,high?320:208,{type:hdr?T.HalfFloatType:T.UnsignedByteType});
 const view=new T.PerspectiveCamera(),aim=V(),last=V(0,-900,0),rotation=new T.Quaternion();
 let prev=-500,aspect=0,fov=0;
 uniforms.reflection.value=target.texture;
 return (camera,enabled,now)=>{
   uniforms.live.value=enabled?1:0;
   if(!enabled){prev=-999;return}
   const moving=camera.position.distanceToSquared(last)>.001||rotation.angleTo(camera.quaternion)>.004;
   if(aspect===camera.aspect&&fov===camera.fov&&now-prev<(moving?(high?30:49):310))return;
   prev=now;aspect=camera.aspect;fov=camera.fov;
   last.copy(camera.position);rotation.copy(camera.quaternion);
   view.position.copy(last);view.position.y*=-1;
   camera.getWorldDirection(aim).add(last);aim.y*=-1;
   view.up.set(0,-1,0);view.lookAt(aim);
   view.projectionMatrix.copy(camera.projectionMatrix);
   view.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
   view.updateMatrixWorld();
   uniforms.toMirror.value.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse);
   const old=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
   renderer.shadowMap.needsUpdate=false;
   ground.visible=water.visible=deck.visible=false;
   try{
    renderer.setRenderTarget(target);renderer.render(scene,view);
   }finally{
    renderer.setRenderTarget(old);renderer.shadowMap.needsUpdate=shadow;
    ground.visible=water.visible=deck.visible=true;
   }
 };
}

const lampCode=`
uniform sampler2D weatherMap;
uniform float night;
varying vec3 street;
`;
const wetCode=`
uniform mat4 toMirror;
uniform sampler2D reflection;
uniform float live;
uniform vec3 lanterns[8];
uniform float phase;
vec3 laneReflection(vec3 p,vec2 distort,float pool){
  vec3 toEye=normalize(cameraPosition-p);
  vec4 q=toMirror*vec4(p.x,0.,p.z,1.);
  vec2 uv=.5+.5*q.xy/max(.001,q.w);
  vec3 reflected=vec3(.31,.184,.282);
  if(live>.5){
    vec2 b=uv+distort;
    vec2 d=vec2(0.,mix(.015,.003,pool));
    reflected=texture2D(reflection,b).rgb*.52;
    reflected+=(texture2D(reflection,b+d).rgb+texture2D(reflection,b-d).rgb)*.24;
  }
  // Stretch the small lamp cores through capillary ripples.
  vec3 streak=vec3(0.);
  for (int i=0;i<8;i++){
    vec3 delta=lanterns[i]-p;
    float f=dot(normalize(delta),vec3(-toEye.x,toEye.y,-toEye.z));
    float s=max(0.,1.-f+distort.x*.16);
    streak+=vec3(1.82,.72,.13)*max(0.,1.-length(delta)*.066)/(1.+s*412.);
  }
  return reflected+streak;
}
`;
const shine=`
 vec2 plane=street.xz;
 vec4 rain=texture2D(weatherMap,plane*.025+.5);
 float wet=smoothstep(.275,.68,rain.g);
 float pool=smoothstep(.553,.608,rain.g);
 vec2 ripple=(vec2(rain.b,texture2D(weatherMap,plane*.025+.56).b)-.5);
 float grazing=1.-clamp(dot(normalize(cameraPosition-street),vec3(0.,1.,0.)),0.,1.);
 vec2 spread=ripple*mix(vec2(.072,.14),vec2(.016,.031),pool);
 // Occasional drops from the trees disturb the brightest puddles.
 vec2 cell=floor(plane*.83);
 vec2 key=fract(sin(vec2(dot(cell,vec2(25.1,71.2)),dot(cell,vec2(52.1,11.4))))*1357.158);
 vec2 offset=fract(plane*.83)-.2-.6*key;
 float stamp=fract(phase*.26+key.y*4.);
 float peak=length(offset)-stamp*.68;
 float wave=(1.-smoothstep(.003,.016,abs(peak)))*(1.-smoothstep(.08,.41,stamp))*pool;
 spread+=wave*offset*.075;
 vec3 mirrorColor=laneReflection(street,spread,pool)+wave*vec3(.18,.14,.1);
 float amount=(.13+.31*wet+.42*pool)*(.48+.68*grazing);
 vec3 soaked=outgoingLight*mix(.53,.29,wet)+mirrorColor*amount;
 outgoingLight=mix(outgoingLight,soaked,rain.r*night);
`;
const boards=`
 vec2 grain=vec2(texture2D(weatherMap,fract(street.xz*.075)).b,texture2D(weatherMap,fract(street.zx*.063)).g)-.5;
 vec3 timber=laneReflection(street,grain*vec2(.064,.153),.2);
 outgoingLight=mix(outgoingLight,.69*outgoingLight+timber*.23,night);
`;
const sea=`
 vec2 flow=street.xz*.045;
 vec2 ripple=vec2(texture2D(weatherMap,fract(flow+phase*.004)).b,texture2D(weatherMap,fract(flow-phase*.009)).b)-.5;
 vec3 shimmer=laneReflection(street,ripple*vec2(.072,.24),.37);
 outgoingLight=mix(outgoingLight,outgoingLight*vec3(.28,.62,.83)+shimmer*mix(.19,.45,live),night);
`;

export function rainlight(renderer,scene,terrain,buildings,quality){
 const town=terrain.root,lamps=terrain.lamps;
 const glow=lamps.map(p=>[p,1.77]),pools=lamps.slice();
 const {ground,lake:water}=terrain;
 for(const [id,b] of Object.entries(buildings)){
  const lab=id==='greenhouse';
  for(const s of [-1,1]){
    const bulb=b.localToWorld(V(s*(lab?1.59:1.064),1.96,.56));
    glow.push([bulb,.95]);pools.push(bulb);
    if(id==='library')glow.push([b.localToWorld(V(s*2.195,4.54,.24)),1.04]);
    if(id!=='home'&&!lab)glow.push([b.localToWorld(V(s*2.355,1.47,.58)),.59]);
  }
 }
 const halos=glows(glow);town.add(halos);
 const field=bake(pools,quality==='low');
 const uniforms={weatherMap:{value:field},night:{value:1},reflection:{value:field},live:{value:0},
  toMirror:{value:new T.Matrix4()},lanterns:{value:lamps},phase:{value:0}};
 const seen=new Set();
 function receive(o){
   const m=o.material;
   if(!m?.isMeshStandardMaterial||seen.has(m))return;
   seen.add(m);
   const kind=o===ground?'stone':o===water?'water':m.name==='quay'?'plank':'bounce';
   m.customProgramCacheKey=()=>kind;
   m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader='varying vec3 street;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      street=(modelMatrix*vec4(transformed,1.)).xyz;`);
    shader.fragmentShader=lampCode+(kind==='bounce'?'':wetCode)+shader.fragmentShader.replace('#include <opaque_fragment>',`
      float lightField=texture2D(weatherMap,street.xz*.025+.5).a;
      float power=lightField*night*clamp(1.4-abs(street.y-1.57)*.36,0.,1.);
      outgoingLight+=power*diffuseColor.rgb*vec3(1.08,.423,.121);
      if(night>.0){
        ${kind==='stone'?shine:kind==='water'?sea:kind==='plank'?boards:''}
      }
      #include <opaque_fragment>`);
   };
 }
 town.traverse(receive);
 const update=mirror(renderer,scene,ground,water,terrain.deck,quality,uniforms);
 return (camera,dusk,mode,inside,now,time)=>{
  halos.visible=dusk;
  uniforms.night.value=dusk?mode==='atlas'?.64:1:0;
  uniforms.phase.value=time;
  update(camera,dusk&&['explore','boat','fish','ride'].includes(mode)&&!inside,now);
 };
}
