import {play} from "./experience.js";
import * as T from 'three';
import {houses} from './houses.js';
import {props} from './props.js';
import {road} from './road.js';
import {trees} from './trees.js';
import {sky} from './sky.js';
import {batch,illuminate} from './light.js';
import {pipeline} from './camera.js';
function rng(seed){let s=seed>>>0;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
function center(z){return .76*Math.sin((z-5)*.113)+.9*Math.sin((5-z)*.055)+.012*(5-z)}
function glowMaker(){
  let canvas=document.createElement('canvas');canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),gradient=c.createRadialGradient(64,64,0,64,64,64);
  for(const [t,v] of [[0,1],[.07,.76],[.15,.48],[.26,.24],[.5,.073],[.81,.016],[1,0]])gradient.addColorStop(t,'rgba(255,255,255,'+v+')');
  c.fillStyle=gradient;c.fillRect(0,0,128,128);
  const map=new T.CanvasTexture(canvas);
  return (parent,x,y,z,color,size,opacity)=>{
    const sprite=new T.Sprite(new T.SpriteMaterial({color,map,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending,fog:false}));
    sprite.scale.set(size,size,1);
    sprite.position.set(x,y,z);parent.add(sprite);
  }
}
function makeLots(scene){
  const lots=[];
  for(const side of [-1,1]){
    let start=19;
    const widths=side>0?[8.5,9.8,8.3,9.4,8.6,10.5,8.4,10]:[9.8,8.7,9.4,8,10.3,8,9.6,10];
    widths.forEach((width,i)=>{
      const z=start-width/2, yaw=Math.atan((center(start)-center(start-width))/width);
      const g=new T.Group();
      g.rotation.y=yaw-side*Math.PI/2;
      g.position.set(.5*(center(start)+center(start-width))+side*2.45,0,z);
      scene.add(g);
      lots.push({g,side,i,width,z});
      start-=width;
    });
  }
  return lots;
}
// Small T junctions keep the sky visible above a believable continuation.
function crossStreets(ctx) {
  const paving=new T.MeshStandardMaterial({color:0x404148,roughness:.62});
  const wire=new T.MeshStandardMaterial({color:0x1d1e29,roughness:.51});
  for(const sign of [-1,1]){
    const z=sign===-1?-55:21, x=center(z);
    const road=new T.Mesh(new T.BoxGeometry(42,.1,6),paving);
    road.position.set(x,-.058,z+sign*.8);ctx.scene.add(road);
    for(let i=-1;i<=1;i++){
      const g=new T.Group();
      g.position.set(x+i*8.2+(sign===1?1.7:-2),0,z+sign*3.35);
      g.rotation.y=sign===1?Math.PI:0;
      ctx.scene.add(g);
      ctx.buildLot({g,width:8.2,i:11+i,side:sign});
    }
    for(let i=0;i<5;i++){
      const points=[];
      for(let j=0;j<=20;j++){
        const t=j/20;
        points.push(new T.Vector3(x+(t-.5)*32,7.3+i*.24-1.06*4*t*(1-t),z+sign*(2+.04*i)));
      }
      ctx.scene.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),20,.015,4),wire));
    }
  }
}
const canvas=document.querySelector('canvas');
async function boot(){
 const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',antialias:false});
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFShadowMap;
 renderer.shadowMap.autoUpdate=false;
 renderer.shadowMap.needsUpdate=true;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.055,159);
 camera.layers.enable(1);
 const ctx={exposure:.94,renderer,scene,camera,rng,center,lamps:[],sources:[],lots:makeLots(scene),glow:glowMaker(),
   bounce(parent,x,y,z,color,power,radius){this.sources.push({pos:parent.localToWorld(new T.Vector3(x,y,z)),color:new T.Color(color),power,radius})}};
 const pipe=pipeline(ctx);
 const stage=(n,text)=>new Promise(resolve=>{
   document.getElementById('status').textContent=text;
   document.getElementById('bar').style.width=n+'%';
   requestAnimationFrame(()=>requestAnimationFrame(resolve));
 });
 if(!renderer.extensions.has('EXT_color_buffer_float')&&!renderer.extensions.has('EXT_color_buffer_half_float')){
   throw new Error('HDR color buffers unavailable');
 }
 await stage(12,'Lighting the evening sky…');sky(ctx);
 await stage(31,'Opening the shutters…');houses(ctx);crossStreets(ctx);
 await stage(45,'Filling the puddles…');road(ctx);props(ctx);
 ctx.asphalt.streaks.value=.82;ctx.asphalt.dampness.value=.055;
 await stage(62,'Planting the gardens…');trees(ctx);
 await stage(76,'Tracing the light…');batch(scene);
 const lights=illuminate(ctx);
 renderer.shadowMap.needsUpdate=true;
 camera.rotation.order='YXZ';
 await stage(93,'Switching on the streetlights…');
 play(ctx,pipe,lights);
}
function failed(e){
 console.error(e);
 const loading=document.getElementById('loading');
 if(!loading){location.reload();return}
 document.getElementById('status').innerHTML='This walk needs WebGL 2 and HDR support.<br>Open it in a browser with hardware acceleration enabled.'+
 (document.documentElement.dataset.village?'<a class="secondary" href="./index.html">Back to Brain Quest</a>':'');
 document.getElementById('track').hidden=true;
}
canvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault();
 canvas.addEventListener('webglcontextrestored',()=>location.reload(),{once:true});
});
boot().catch(failed);
