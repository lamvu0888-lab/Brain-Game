import * as T from 'three';
import {$,sheet} from './ui.js';
export function controls(api){
 const canvas=$('game'),stick=$('stick'),pointers=new Map(),keys=new Set();
 let joy=null,sx=0,sy=0,drag=false,zoom=0;
 function reset(){keys.clear();joy=null;sx=sy=0;stick.querySelector('i').style.transform='';pointers.clear();api.cancel();drag=false;zoom=0}
 addEventListener('blur',reset);
 new MutationObserver(reset).observe(sheet,{attributes:true,attributeFilter:['open']});
 addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  keys.add(e.code);
  if(e.code==='Escape')$('pause').click();
  if(e.code==='KeyE'&&!$('context').hidden)$('context').click();
  if(e.code==='KeyV')$('view').click();
  if(e.code==='KeyM')$('map').click();
  if(e.code==='KeyJ'||e.code==='Space'&&(e.target===canvas||e.target===document.body)){e.preventDefault();api.jump()}
 });
 addEventListener('keyup',e=>keys.delete(e.code));
 const down=(a,b)=>Number(keys.has(a)||keys.has(b));
 function steer(e){
   if(joy!==e.pointerId)return;
   const r=stick.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,s=Math.max(r.width*.34,Math.hypot(x,y));
   sx=x/s;sy=-y/s;stick.querySelector('i').style.transform='translate('+sx*27+'px,'+(-sy)*27+'px)';
 }
 stick.onpointerdown=e=>{if(joy===null){joy=e.pointerId;stick.setPointerCapture(joy);steer(e)}};
 stick.onpointermove=steer;stick.onlostpointercapture=e=>{if(e.pointerId===joy){joy=null;sx=sy=0;stick.querySelector('i').style.transform=''}};
 canvas.addEventListener('wheel',e=>{e.preventDefault();api.zoom(e.deltaY*.005)},{passive:false});
 const gap=()=>{const [p,q]=pointers.values();return Math.hypot(p.x-q.x,p.y-q.y)};
 canvas.onpointerdown=e=>{
  if(e.button!==0)return;
  canvas.setPointerCapture(e.pointerId);
  const x=e.clientX,y=e.clientY;
  pointers.set(e.pointerId,{x,y,x0:x,y0:y,hit:api.hit(x,y)});
  if(pointers.size>1){zoom=gap();drag=false;api.cancel();for(const p of pointers.values())p.skip=true}
 };
 canvas.onpointermove=e=>{
  const p=pointers.get(e.pointerId);if(!p)return;
  const x=e.clientX,y=e.clientY,dx=x-p.x,dy=y-p.y;
  p.x=x;p.y=y;
  if(pointers.size>1){const g=gap();api.zoom((zoom-g)*.016);zoom=g;return}
  if(p.skip)return;
  if(!drag&&Math.hypot(x-p.x0,y-p.y0)<7)return;
  if(!drag)api.drag(p.hit,p.x0,p.y0,0,0);
  drag=true;api.drag(p.hit,x,y,dx,dy);
 };
 canvas.onpointerup=e=>{
  const p=pointers.get(e.pointerId);pointers.delete(e.pointerId);
  if(!p||p.skip)return;
  if(drag)api.drop(p.hit,e.clientX,e.clientY);
  else api.tap(p.hit,p.x0,p.y0);
  drag=false;
 };
 canvas.onpointercancel=reset;
 canvas.onlostpointercapture=e=>{if(pointers.has(e.pointerId))reset()};
 return {reset,read(){return [sx+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),sy+down('KeyW','ArrowUp')-down('KeyS','ArrowDown'),down('Equal','KeyQ')-down('KeyR'),keys.has('ShiftLeft')]}};
}
