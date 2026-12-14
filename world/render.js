import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export function batch(group){
 group.updateWorldMatrix(true,true);
 const inverse=group.matrixWorld.clone().invert(),sets=new Map();
 function visit(o){
   if(o.userData.dynamic||o.userData.action||!o.visible)return;
   if(o.isMesh&&!o.children.length&&!o.isInstancedMesh&&!Array.isArray(o.material)){
     const key=[o.material.id,!!o.geometry.index,Object.keys(o.geometry.attributes).sort()].join('/');
     if(!sets.has(key))sets.set(key,[]);
     sets.get(key).push(o);
   }
   o.children.forEach(visit);
 }
 visit(group);
 for(const list of sets.values()){
   if(list.length<2)continue;
   const geo=mergeGeometries(list.map(o=>o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld))));
   if(!geo)continue;
   for(const o of list)o.removeFromParent();
   group.add(new T.Mesh(geo,list[0].material));
 }
}
export function dispose(root){
 const trash=new Set();
 root.traverse(o=>{if(o.geometry)trash.add(o.geometry);if(o.material)for(const m of [o.material].flat()){
  trash.add(m);for(const v of Object.values(m))if(v?.isTexture)trash.add(v)
 }});
 for(const obj of trash)obj.dispose();root.removeFromParent();
}
// A mobile panorama of our volumetric sky, baked by tools/bake-horizon.mjs.
// The panorama stores sqrt(radiance / (1 + radiance)) in each channel.
export async function lighting(renderer,scene,quality){
 const low=quality==='low',hi=quality==='high';
 renderer.toneMapping=T.ACESFilmicToneMapping;
 renderer.shadowMap.enabled=!low;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const sun=new T.DirectionalLight(0xffbe72,1);
 const hemi=new T.HemisphereLight(0xd6dbff,0xd9a785,1);
 const rim=new T.DirectionalLight(0xffebbc,1);
 sun.castShadow=true;sun.shadow.mapSize.setScalar(hi?2048:1024);
 Object.assign(sun.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:.3,far:80});
 sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.bias=-.00029;sun.shadow.normalBias=.024;
 scene.add(sun,hemi,rim);
 let horizon;
 try{
   horizon=await new T.TextureLoader().loadAsync(new URL('assets/horizon.webp',document.baseURI).href);
   if(low){
     const c=document.createElement('canvas');c.width=1792;c.height=448;
     c.getContext('2d').drawImage(horizon.image,0,0,c.width,c.height);
     horizon.image=c;horizon.needsUpdate=true;
   }
 }catch{
   // An interrupted asset download still leaves a playable village.
   horizon=new T.DataTexture(new Uint8Array([211,165,142,255,97,81,135,255]),1,2);
   horizon.magFilter=horizon.minFilter=T.LinearFilter;horizon.needsUpdate=true;
 }
 horizon.wrapS=T.RepeatWrapping;
 const sky=new T.Mesh(new T.SphereGeometry(105,36,22),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,fog:false,uniforms:{uTime:{value:0},dusk:{value:1},skyMap:{value:horizon}},
  vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}`,
  fragmentShader:`varying vec3 ray;uniform float uTime,dusk; uniform sampler2D skyMap;
  void main(){
   vec3 d=normalize(ray);
   float alt=asin(clamp(d.y,-1.,1.)),a=atan(d.x,-d.z);
   float v=max(.0,alt-.228);
   vec2 uv=vec2(.5+(a+.219)/6.2831853,.63661977*v);
   uv.x+=.022*sin(uTime*.017)*smoothstep(.052,.52,v);
   vec3 sampleSky=texture2D(skyMap,uv).rgb;
   vec3 sunset=sampleSky*sampleSky;
   sunset= sunset/max(vec3(.035),1.-sunset);
   float sunDistance=length(d-normalize(vec3(-.304,.296,-1.)));
   sunset= mix(vec3(.29,.21,.36),sunset,smoothstep(.012,.249,alt));
   sunset+=vec3(1.,.34,.086)*exp(-12.*sunDistance)*1.62;
   sunset*=vec3(1.01,.87,1.25);
   vec3 morning=mix(vec3(1.45,1.85,2.),vec3(.04,.31,.95),smoothstep(-.05,.91,alt));
   float clouds=smoothstep(.21,.46,sampleSky.r)*smoothstep(.23,.41,alt);
   morning=mix(morning,vec3(1.9,2.34,2.5),clouds);
   gl_FragColor=vec4(mix(morning,sunset,dusk),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));
 sky.renderOrder=2;scene.add(sky);
 scene.fog=new T.FogExp2(0xb795b1,.023);
 // Two small convolved lighting probes, stored in linear half-float.
 const pm=new T.PMREMGenerator(renderer);
 function probe(evening){
   const w=128,h=64,pixels=new Uint16Array(w*h*4);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const v=y/h,u=x/w,top=v>.5,spot=10*Math.exp(-420*((u-.202)**2+(v-.584)**2));
     const rgb=evening?
       top?[.83-.72*v+spot,.62-.46*v+spot*.5,.83-.25*v+spot*.2,1]:[.22,.137,.15,1]:
       top?[.85-.46*v+spot,1.12-.42*v+spot*.86,1.3+spot*.5,1]:[.36,.32,.23,1];
     rgb.forEach((s,i)=>pixels[(x+y*w)*4+i]=T.DataUtils.toHalfFloat(s));
   }
   const env=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.HalfFloatType);
   env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true;
   const mapped=pm.fromEquirectangular(env);env.dispose();
   return mapped.texture;
 }
 const day=probe(false),evening=probe(true);pm.dispose();
 let last='';
 return (camera,time,indoors,dusk,overview)=>{
   const key=[indoors,dusk,overview].join('|');
   sky.position.copy(camera.position);sky.material.uniforms.uTime.value=time;
   if(key===last)return;
   last=key;renderer.shadowMap.needsUpdate=true;
   sky.material.uniforms.dusk.value=dusk?1:0;
   scene.environment=indoors||!dusk?day:evening;
   scene.environmentIntensity=indoors?.29:dusk?.36:.37;
   renderer.toneMappingExposure=indoors?1.01:dusk?overview?1.25:.927:1.03;
   scene.fog.density=indoors?.004:overview?.0045:dusk?.027:.019;
   scene.fog.color.set(dusk?0x9281aa:0xc2e3ec);
   if(indoors){
     sun.position.set(-8,14,7);sun.color.set(0xffddbb);sun.intensity=1.35;
     hemi.color.set(0xffeed9);hemi.groundColor.set(0xffcab6);hemi.intensity=1.73;
     rim.position.set(3,4,-6);rim.color.set(0xffc383);rim.intensity=1.13;
   }else if(dusk){
     sun.position.set(-10,12,-29);sun.color.set(0xffad65);sun.intensity=2.19;
     hemi.color.set(0xb1c6ff);hemi.groundColor.set(0xc695b5);hemi.intensity=overview?1.31:.6;
     rim.position.set(5,6,9);rim.color.set(0xffe1d8);rim.intensity=.29;
   }else{
     sun.position.set(-13,17,5);sun.color.set(0xffe6bd);sun.intensity=2.13;
     hemi.color.set(0xd6edff);hemi.groundColor.set(0xffc8a1);hemi.intensity=1.04;
     rim.position.set(6,6,-9);rim.color.set(0xffdc98);rim.intensity=.84;
   }
 };
}
export function spot(r,color=0x362044,opacity=.43){
 const c=document.createElement('canvas');c.width=c.height=64;
 const g=c.getContext('2d'),a=g.createRadialGradient(32,32,0,32,32,32);
 a.addColorStop(0,'white');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,64,64);
 const m=new T.Mesh(new T.PlaneGeometry(2*r,2*r),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),color,transparent:true,opacity,depthWrite:false}));
 m.rotation.x=-Math.PI/2;m.position.y=.028;return m;
}
