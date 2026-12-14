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
export function lighting(renderer,scene,quality){
 const low=quality==='low',hi=quality==='high';
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
 renderer.shadowMap.enabled=!low;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const sun=new T.DirectionalLight(0xffe6bd,2.32);
 sun.position.set(-13,14,5);
 const hemi=new T.HemisphereLight(0xe3f4ff,0xffd0a5,1.4);
 const rim=new T.DirectionalLight(0xffdda4,1.03);
 rim.position.set(6,6,-9);
 sun.castShadow=true;sun.shadow.mapSize.setScalar(hi?2048:1024);
 Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:60});
 sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.bias=-.00024;sun.shadow.normalBias=.024;
 scene.add(sun,hemi,rim);
 // An HDR hemisphere with a wide soft sun is convolved for indirect and specular light.
 const w=128,h=64,pixels=new Uint16Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const v=y/h,u=x/w,sky=v>.5,spot=6*Math.exp(-210*((u-.32)**2+(v-.75)**2));
   const rgb=sky?[.85-.46*v+spot,1.12-.42*v+spot*.86,1.3+spot*.5,1]:[.36,.32,.23,1];
   rgb.forEach((s,i)=>pixels[(x+y*w)*4+i]=T.DataUtils.toHalfFloat(s));
 }
 const env=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.HalfFloatType);
 env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true;
 const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromEquirectangular(env).texture;pm.dispose();env.dispose();
 scene.environmentIntensity=.42;
 const sky=new T.Mesh(new T.SphereGeometry(105,32,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{uTime:{value:0},dusk:{value:0}},
  vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 ray;uniform float uTime,dusk;
  float hash(vec2 p){return fract(sin(dot(p,vec2(83.1,71.32)))*43523.23);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
  void main(){
   vec3 d=normalize(ray);float y=max(.0,d.y);
   vec3 c=mix(vec3(1.52,1.82,1.85),vec3(.033,.35,1.05),smoothstep(-.04,.55,y));
   vec2 uv=d.xz/(y+.09)*2.1+uTime*.008;
   float n=noise(uv)*.56+noise(uv*2.2)*.28+noise(uv*5.)*.11+noise(uv*11.)*.05;
   c=mix(c,vec3(2.3,2.42,2.55),smoothstep(.51,.66,n)*smoothstep(.025,.22,y));
   c=mix(c,mix(vec3(2.,.64,.27),vec3(.19,.15,.54),smoothstep(.01,.4,y))+n*.21,dusk);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));
 scene.add(sky);
 scene.fog=new T.FogExp2(0xc2e3ec,.020);
 return (camera,time,indoors,dusk)=>{
   sky.position.copy(camera.position);sky.material.uniforms.uTime.value=time;
   sky.material.uniforms.dusk.value=dusk?1:0;
   scene.fog.density=indoors?.004:.019;
   scene.fog.color.set(dusk?0xf7b39c:0xc2e3ec);
   sun.intensity=indoors?1.2:dusk?1.42:2.32;sun.color.set(dusk?0xffa05b:0xffefd0);
   hemi.intensity=indoors?1.93:dusk?.91:1.07;hemi.color.set(dusk?0xc6bdfb:0xe3f4ff);
   rim.intensity=dusk?.65:.87;
 };
}
export function spot(r,color=0x362044,opacity=.43){
 const c=document.createElement('canvas');c.width=c.height=64;
 const g=c.getContext('2d'),a=g.createRadialGradient(32,32,0,32,32,32);
 a.addColorStop(0,'white');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,64,64);
 const m=new T.Mesh(new T.PlaneGeometry(2*r,2*r),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),color,transparent:true,opacity,depthWrite:false}));
 m.rotation.x=-Math.PI/2;m.position.y=.028;return m;
}
