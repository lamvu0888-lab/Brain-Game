// The town and every activity share one GPU context. An embedded lesson owns its
// state, audio and accessible controls. It borrows the idle renderer until exit.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {walkCamera} from './stage-walk.js';
import {landscape} from './stage-land.js';
import {villager,puppy,explorer,friendModel} from './actors.js';
import {spot} from './render.js';
import {icon} from '../docs/icons.js';

const clamp=T.MathUtils.clamp, V=(...v)=>new T.Vector3(...v);
function release(root){
 if(!root)return;
 const resources=new Set();
 root.traverse(o=>{
  if(o.isInstancedMesh)resources.add(o);
  if(o.geometry&&!o.isSprite)resources.add(o.geometry);
  for(const m of [o.material].flat())if(m){
    for(const val of Object.values(m))if(val?.isTexture)resources.add(val);
    resources.add(m);
  }
 });
 resources.forEach(r=>r.dispose());root.removeFromParent();
}
function sign(text,w,h,bg,fg){
 const c=document.createElement('canvas');
 c.height=Math.round(clamp(470*h,120,360));c.width=Math.round(clamp(c.height*w/h,80,1536));
 const g=c.getContext('2d',{willReadFrequently:true}),W=c.width,H=c.height;
 const col=x=>typeof x==='number'?'#'+x.toString(16).padStart(6,'0'):x;
 if(bg&&bg!=='transparent'){
  g.beginPath();g.roundRect(3,3,W-6,H-6,Math.min(36,H*.34,W*.28));
  g.fillStyle=col(bg);g.fill();g.strokeStyle='#ffffff96';g.lineWidth=5;g.stroke();
 }
 let lines=[],size=Math.min(H*.68,W*.86);
 for(;size>8;size*=.94){
  g.font='800 '+size+'px BQ, sans-serif';lines=[];
  for(const para of String(text).split('\n')){
   let line='';
   for(const word of para.split(' ')){
    const plus=line?line+' '+word:word;
    if(line&&g.measureText(plus).width>W*.90){lines.push(line);line=word}else line=plus;
   }
   lines.push(line);
  }
  if(lines.length*size*1.07<H*.91&&lines.every(l=>g.measureText(l).width<=W*.91))break;
 }
 g.fillStyle=col(fg);g.textAlign='center';g.textBaseline='middle';
 lines.forEach((l,i)=>g.fillText(l,W/2,H*.516+(i-(lines.length-1)/2)*size*1.07,W*.93));
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const o=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,depthTest:false,toneMapped:false,fog:false}));
 o.scale.set(w,h,1);o.renderOrder=80;return o;
}
export function shareStage(renderer,world,quality,reset){
 let active;
 const low=quality==='low';
 function close(){active?.destroy();active=null}
 function mount(ctx){
  close();
  const doc=ctx.root.ownerDocument,win=doc.defaultView,body=doc.body;
  const host=document.querySelector('#original-host');
  if(!host||win.frameElement!==host.querySelector('iframe'))return;
  const hud=doc.createElement('section');
  hud.id='studio';
  hud.innerHTML='<div class="stage-touch" tabindex="0" aria-label="Interactive 3D activity. Drag to look. Pinch to zoom."></div>'+
    '<header><div class="stage-title"></div><div class="stage-prompt"></div><div class="stage-note"></div></header>'+
    '<div class="stage-tools"></div><div class="stage-dock"><div class="stage-msg" role="status" hidden></div><div class="stage-panel"></div><div class="stage-actions"></div></div>'+
    '<div class="stage-targets"></div><dialog class="stage-opts"></dialog>';
  body.append(hud);
  const $=sel=>hud.querySelector(sel),touch=$('.stage-touch'),prompt=$('.stage-prompt'),note=$('.stage-note'),
        actions=$('.stage-actions'),panel=$('.stage-panel'),tools=$('.stage-tools'),msg=$('.stage-msg'),opts=$('.stage-opts'),targets=$('.stage-targets');
  $('.stage-title').textContent=ctx.title||doc.querySelector('.mission-head h1')?.textContent;
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(43,1,.04,160),ray=new T.Raycaster();
  const hemi=new T.HemisphereLight(0xfff9fa,0xffdaa4,1.53),sun=new T.DirectionalLight(0xffebc9,2.17),
   rim=new T.DirectionalLight(0xffecd0,1.04);
  scene.add(hemi,sun,rim);sun.position.set(-5,10,4);rim.position.set(3,5,-6);
  sun.castShadow=!low;
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.2,far:32});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.019;sun.shadow.bias=-.00034;
  sun.shadow.mapSize.setScalar(quality==='high'?1536:1024);
  scene.environment=world.environment;scene.environmentIntensity=.39;
  const exposure=renderer.toneMappingExposure,gl=renderer.getContext();
  let fence=null,slow=0,stable=0,resolution=1;
  function adjust(){
   const n=quality==='high'?1760000:low?540000:984000;
   const px=resolution*Math.min(devicePixelRatio,Math.sqrt(n/(innerWidth*innerHeight)));
   renderer.setSize(Math.round(innerWidth*px),Math.round(innerHeight*px),false);
  }
  function releaseFence(){if(fence){gl.deleteSync(fence);fence=null}}
  const hits=new Map(),pool=new Map(),used=new Map(),pointers=new Map();
  const reduced=!!ctx.profile.reducedMotion||win.matchMedia('(prefers-reduced-motion:reduce)').matches;
  let walking=null,illustrated=false,root,decor,themeName='',stopLand,ticks=[],backTicks=[],serial=0,closed=false,shown=false,
    lastDraw,elapsed=0,total=0,rotation=0,pitch=0,zoom=1,width=8,angle=.61,cy=.72,cz=0,portrait=win.innerWidth<win.innerHeight,
    raf=0,tipTimer=0,reading=null,last=0,frame=0,pinch=0,changed=true,prevSize='';
  let materials=new Map(),geometry=new Map();
  function place(p,o,x,y,z){o.position.set(x,y,z);(p||root).add(o);return o}
  function geo(key,build){if(!geometry.has(key))geometry.set(key,build());return geometry.get(key)}
  function mesh(p,x,y,z,shape,c){
   if(!c?.isMaterial){
    if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.68}));
    c=materials.get(c);
   }
   const o=new T.Mesh(shape,c);o.receiveShadow=true;o.castShadow=!c.transparent;
   return place(p,o,x,y,z);
  }
  function actor(key,p,x,y,z,scale,pose,make){
   const n=used.get(key)||0;used.set(key,n+1);
   if(!pool.has(key))pool.set(key,[]);
   const list=pool.get(key),o=list[n]??=make();
   const wrap=s.group(p,x,y,z);wrap.scale.setScalar(scale);wrap.add(o);
   o.traverse(m=>{if(m.isMesh)m.castShadow=!low});
   o.userData.tick(0,0,0,pose);
   s.tick((t,dt)=>{if(!reduced)o.userData.tick(t+n,dt,pose==='walk'?1.5:0,pose)});
   return wrap;
  }
  function detachCast(){for(const list of pool.values())for(const o of list)o.removeFromParent();used.clear()}
  function control(parent,name,fn,hot=false,disabled=false,symbol){
   const b=doc.createElement('button');b.type='button';b.className=hot?'sun':'';
   if(symbol){b.innerHTML=icon(symbol);b.setAttribute('aria-label',name);b.title=name}
   else b.textContent=name;
   b.disabled=!!disabled;
   b.onclick=()=>{if(!closed&&!b.disabled){hideTip();fn()}};
   parent.append(b);return b;
  }
  function theme(name){
   if(name===themeName)return;
   stopLand?.();release(decor);decor=new T.Group();scene.add(decor);themeName=name;backTicks=[];
   const dusk=['space','mars','cave'].includes(name),inside=['bakery','library','laboratory','workshop','castle'].includes(name);
   scene.background=new T.Color(dusk?0x182451:inside?0xf6c28a:0x9bdbfb);
   scene.fog=new T.FogExp2(dusk?0x35406d:inside?0xfbc988:0xc4e6f9,dusk?.018:inside?.012:.026);
   sun.color.set(inside?0xffdfb1:dusk?0xe7e5ff:0xffebc9);
   const env={root:decor,scene,T,low,reduced,id:ctx.id,tick:f=>backTicks.push(f)};
   stopLand=landscape(env,name);
  }
  function hideTip(){clearTimeout(tipTimer);msg.hidden=true}
  function feedback(line){
   if(closed)return;
   hideTip();msg.textContent=line;msg.hidden=false;tipTimer=setTimeout(hideTip,6800);
  }
  function read(text){
   opts.replaceChildren();const p=doc.createElement('p');p.textContent=text;opts.append(p);
   control(opts,'Close',()=>opts.close(),true);opts.showModal();
  }
  function draw(build){
   if(closed)return;
   lastDraw=build;elapsed=0;ticks=[];hits.clear();detachCast();release(root);
   geometry=new Map();materials=new Map();root=new T.Group();scene.add(root);changed=true;serial++;
   reading=null;actions.replaceChildren();targets.replaceChildren();panel.replaceChildren();prompt.replaceChildren();note.replaceChildren();
   s.view();build(s);
   if(!themeName)theme('village');
   root.updateMatrixWorld(true);
   if(!closed&&!illustrated)display(true);
  }
  const s={T,scene,ctx,id:ctx.id,low,reduced,draw,theme,feedback,panel,read,
   get portrait(){return portrait},get root(){return root},
   view(w=8,a=.61,y=.72,z=0){width=w;angle=a;cy=y;cz=z;changed=true},
   refresh:()=>lastDraw&&draw(lastDraw),tick:f=>ticks.push(f),
   group:(p,x=0,y=0,z=0)=>place(p,new T.Group(),x,y,z),
   box(p,x,y,z,w,h,d,c,r=0){
    const g=r?geo(['round',w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,1,r)):geo('box',()=>new T.BoxGeometry());
    const o=mesh(p,x,y,z,g,c);if(!r)o.scale.set(w,h,d);return o;
   },
   ball(p,x,y,z,w,h,d,c){
    const o=mesh(p,x,y,z,geo('orb',()=>new T.SphereGeometry(1,low?14:20,low?10:14)),c);
    o.scale.set(w,h,d);return o;
   },
   cyl(p,x,y,z,r,b,h,c,n=24){
    return mesh(p,x,y,z,geo(['c',r,b,h,n].join(),()=>new T.CylinderGeometry(r,b,h,n)),c);
   },
   ring(p,x,y,z,r,t,c){
    return mesh(p,x,y,z,geo(['ring',r,t].join(),()=>new T.TorusGeometry(r,t,8,32)),c);
   },
   rod(p,x,y,z,X,Y,Z,r,c){
    const dir=V(X-x,Y-y,Z-z),o=s.cyl(p,(x+X)/2,(y+Y)/2,(z+Z)/2,r,r,dir.length(),c,10);
    o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o;
   },
   blob:(p,x,z,r,opacity=.26)=>place(p,spot(r,0x351938,opacity),x,.012,z),
   label:(p,text,x,y,z,w=1.6,h=.45,bg='#fff3ce',fg='#322339')=>place(p,sign(text,w,h,bg,fg),x,y,z),
   person:(p,x,y,z,role='teal',scale=1,pose='idle')=>actor(role,p,x,y,z,scale,pose,()=>
    ['hana','mia','leo','oliver','bella'].includes(role)?friendModel(role):['teal','coral','plum'].includes(role)?explorer(role):villager(role)),
   pet:(p,x,y,z,scale=1)=>actor('puppy',p,x,y,z,scale,'idle',puppy),
   tap(o,fn,label){
    const a=hits.get(o)||{};Object.assign(a,{o,fn,label:String(label||'Use object')});hits.set(o,a);
    const b=control(targets,a.label,()=>fn(new T.Box3().setFromObject(o).getCenter(V()),o));
    b.onfocus=()=>{note.textContent=a.label};return o;
   },
   drag(o,drop,move){hits.set(o,{...(hits.get(o)||{o}),drop,move});return o},
   burst(x,y,z){
    if(reduced)return;
    const start=elapsed,g=s.group(null,x,y,z);
    for(let i=0;i<14;i++){
     const dot=s.ball(g,0,0,0,.05,.075,.05,i%2?0xffbc32:0xfff4a0);
     const a=i*2.4;
     s.tick(t=>{const d=(t-start)*1.7;dot.visible=d<1;
      if(dot.visible){dot.position.set(Math.cos(a)*d,d*(3-2*d),Math.sin(a)*d);dot.rotation.z=d*10}});
    }
   },
   tell(text){prompt.textContent=text;return prompt},note(text){note.textContent=text;return note},
   listen(fn){reading=fn},action:(...a)=>control(actions,...a),destroy
  };
  function display(on){
   if(shown===on)return;
   shown=on;host.classList.toggle('on-stage',on);document.body.classList.toggle('in-studio',on);
   doc.documentElement.classList.toggle('immersive',on);hud.hidden=!on;toggle.hidden=on;
   renderer.toneMappingExposure=on?1.035:exposure;
   renderer.shadowMap.needsUpdate=true;
   if(!on)endWalk();
   if(on){adjust();last=0;changed=true;raf=requestAnimationFrame(loop)}else{cancelAnimationFrame(raf);releaseFence()}
  }
  const toggle=control(doc.querySelector('.mission-head')||hud,'Play in 3D',()=>{illustrated=false;display(true)});
  toggle.hidden=true;hud.hidden=true;
  function endWalk(){
   if(walking){walking.dispose();release(walking.group);walking=null}
   stepBtn.textContent='Walk';stepBtn.setAttribute('aria-pressed','false');changed=true;
  }
  const stepBtn=control(tools,'Walk',()=>{
    if(walking){endWalk();center();return}
    walking=walkCamera({ctx,scene,cam,hud,reduced});
    stepBtn.textContent='Table';stepBtn.setAttribute('aria-pressed','true');
    feedback('Move with the stick. Drag to look. Tap Table to see everything.');
    zoom=1;
  });
  stepBtn.className='stage-walk';
  function center(){endWalk();rotation=0;pitch=0;zoom=1;changed=true}
  if(ctx.aux)tools.hidden=true;
  control(tools,'Hint',()=>doc.getElementById('pip-hint').click(),false,false,'bulb');
  control(tools,'Listen',()=>{
   const voice=doc.querySelector('[data-voice]');
   if(voice?.ariaLabel==='Enable narration'||voice?.getAttribute('aria-label')==='Enable narration')voice.click();
   else if(reading)reading();
   else doc.getElementById('listen').click();
  },false,false,'sound');
  control(tools,'Recenter',center,false,false,'compass');
  control(tools,'More controls',()=>{
    opts.replaceChildren();
    control(opts,'Pause or resume voice',()=>{doc.getElementById('pause').click();opts.close()});
    control(opts,'Stop voice',()=>{doc.getElementById('stop-speech').click();opts.close()});
    control(opts,'Closer',()=>{zoom=clamp(zoom*1.21,.78,1.86);changed=true;opts.close()});
    control(opts,'Farther',()=>{zoom=clamp(zoom/1.21,.78,1.86);changed=true;opts.close()});
    if(doc.querySelector('[data-back]'))control(opts,doc.querySelector('[data-back]').textContent,()=>doc.querySelector('[data-back]').click());
    control(opts,'Illustrated view',()=>{opts.close();illustrated=true;display(false)});
    control(opts,'Close',()=>opts.close(),true);opts.showModal();
  }).textContent='•••';
  tools.lastChild.setAttribute('aria-label','More controls');
  msg.onclick=hideTip;
  const watcher=new win.MutationObserver(()=>{
   const f=doc.getElementById('response');
   if(f&&!f.hidden&&f.textContent)feedback(f.textContent);
  });
  if(!ctx.aux)watcher.observe(doc.getElementById('response'),{childList:true,subtree:true,attributes:true});
  function fit(){
   const w=win.innerWidth,h=win.innerHeight;
   if(w<2||h<2)return;
   const top=$('header').getBoundingClientRect().bottom,bottom=$('.stage-dock').getBoundingClientRect().top;
   const height=Math.max(h*.35,bottom-top-8),size=[top,bottom,w,h].join('/');
   if(size===prevSize&&!changed)return;
   prevSize=size;changed=false;
   const d=width*1.45,visible=Math.max(width*h/(w-(w>520?88:26)),.7*width*h/height)/zoom;
   cam.aspect=w/h;cam.fov=T.MathUtils.radToDeg(Math.atan2(visible/2,d)*2);
   const a=clamp(angle+pitch,.16,1.53);
   cam.position.set(d*Math.sin(rotation)*Math.cos(a),cy+d*Math.sin(a),cz+d*Math.cos(rotation)*Math.cos(a));
   cam.lookAt(0,cy,cz);
   cam.setViewOffset(w,h,0,(h-top-bottom)/2,w,h);
   cam.updateProjectionMatrix();cam.updateMatrixWorld();
   renderer.shadowMap.needsUpdate=true;
  }
  const flat=new T.Plane(V(0,1,0),0);
  function cast(x,y,skip){
   ray.setFromCamera({x:x/win.innerWidth*2-1,y:1-y/win.innerHeight*2},cam);
   const ground=ray.ray.intersectPlane(flat,V())||V();
   let best;
   for(const h of ray.intersectObject(root,true)){
    let o=h.object,entry,blocked=false;
    while(o){if(o===skip||!o.visible)blocked=true;if(!entry&&hits.has(o))entry=hits.get(o);o=o.parent}
    if(!entry||blocked)continue;
    if(!best||h.object.isSprite)best={...entry,point:h.point};
    if(h.object.isSprite)break;
   }
   return {...best,ground};
  }
  function distance(){const [a,b]=pointers.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
  touch.onpointerdown=e=>{
   if(e.button!==0)return;
   e.preventDefault();hideTip();touch.setPointerCapture(e.pointerId);
   const x=e.clientX,y=e.clientY;
   pointers.set(e.pointerId,{x,y,x0:x,y0:y,hit:cast(x,y),serial});
   if(pointers.size>1){pinch=distance();for(const p of pointers.values())p.ignore=true}
  };
  touch.onpointermove=e=>{
   const p=pointers.get(e.pointerId);if(!p)return;
   const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
   if(pointers.size>1){const d=distance();zoom=clamp(zoom*d/pinch,.78,1.86);pinch=d;changed=true;return}
   if(p.ignore||p.serial!==serial)return;
   if(!p.moved&&Math.hypot(p.x-p.x0,p.y-p.y0)<7)return;
   p.moved=true;
   if(p.hit.drop)p.hit.move?.(cast(p.x,p.y,p.hit.o).ground);
   else if(walking)walking.turn(dx,dy);
   else{rotation=clamp(rotation-dx*.006,-.68,.68);pitch=clamp(pitch+dy*.005,-.51,.64);changed=true}
  };
  // Some touch engines dispatch a compatibility click after pointerup. If the
  // last object completed the round, the new reward screen now lives under it.
  function swallowTouchClick(e){
   if(e.pointerType!=='touch')return;
   const stop=new win.AbortController();
   doc.addEventListener('click',event=>{
    if(!event.isTrusted||event.detail===0||Math.hypot(event.clientX-e.clientX,event.clientY-e.clientY)>24)return;
    event.preventDefault();event.stopImmediatePropagation();stop.abort();
   },{capture:true,signal:stop.signal});
   doc.addEventListener('pointerdown',()=>stop.abort(),{capture:true,signal:stop.signal});
   win.setTimeout(()=>stop.abort(),500);
  }
  touch.onpointerup=e=>{
   swallowTouchClick(e);
   const p=pointers.get(e.pointerId);pointers.delete(e.pointerId);
   if(!p||p.ignore||p.serial!==serial)return;
   if(p.moved){
    if(p.hit.drop){const q=cast(e.clientX,e.clientY,p.hit.o);p.hit.drop(q.o||null,q.ground)}
   }else if(p.hit.fn){
    walking?.use();p.hit.fn(p.hit.point,p.hit.o);
   }else walking?.move(p.hit.ground);
  };
  touch.onpointercancel=touch.onlostpointercapture=e=>{
   const p=pointers.get(e.pointerId);pointers.delete(e.pointerId);
   if(p?.hit.move&&p.moved&&p.serial===serial)s.refresh();
  };
  touch.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.78,1.86);changed=true},{passive:false});
  touch.ondblclick=()=>{if(!pointers.size&&zoom!==1)center()};
  touch.onkeydown=e=>{
   if(!walking&&e.key.startsWith('Arrow')){
    rotation=clamp(rotation+(e.key==='ArrowLeft'?.12:e.key==='ArrowRight'?-.12:0),-.68,.68);
    pitch=clamp(pitch+(e.key==='ArrowDown'?.1:e.key==='ArrowUp'?-.1:0),-.51,.64);changed=true;e.preventDefault();
   }
  };
  // At most one frame in flight. Never block an input event waiting for the GPU.
  function loop(now){
   if(!shown||closed)return;
   if(!host.isConnected){destroy();return}
   raf=requestAnimationFrame(loop);
   if(document.hidden||!root||renderer.getContext().isContextLost())return;
   if(!changed&&last&&now-last<(low?32:15))return;
   if(fence){
    if(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return;
    releaseFence();
    const cost=now-last;
    if(!changed&&cost>62){slow++;stable=0}else if(cost<23){stable++;slow=0}
    if(slow>5&&resolution>.68){resolution=Math.max(.68,resolution*.85);slow=0;adjust()}
    if(stable>70&&resolution<1){resolution=Math.min(1,resolution+.08);stable=0;adjust()}
   }
   if(portrait!==(win.innerWidth<win.innerHeight)){portrait=!portrait;s.refresh()}
   fit();
   const dt=last?Math.min((now-last)/1e3,.12):0;last=now;total+=dt;elapsed+=dt;
   if(walking){
    const mid=($('header').getBoundingClientRect().bottom+$('.stage-dock').getBoundingClientRect().top)/2;
    walking.update(dt,win.innerWidth,win.innerHeight,mid,zoom);
   }
   for(const f of backTicks)f(total,dt);
   for(const f of ticks){f(elapsed,dt);if(closed)return}
   if(!shown||closed)return;
   renderer.render(scene,cam);fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);frame++;
  }
  if(location.hash==='#qa')win.bqLesson=()=>{
   const goals=[];root?.updateMatrixWorld(true);
   for(const {o,label} of hits.values()){
    const box=new T.Box3().setFromObject(o);
    const v=box.isEmpty()?o.getWorldPosition(V()):box.getCenter(V());
    v.project(cam);goals.push({name:label,x:(v.x+1)*win.innerWidth/2,y:(1-v.y)*win.innerHeight/2});
   }
   return {frame,id:ctx.id,theme:themeName,serial,targets:goals,shown,walk:!!walking,zoom,rotation,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles};
  };
  function destroy(){
   if(closed)return;
   closed=true;display(false);watcher.disconnect();clearTimeout(tipTimer);
   hud.remove();toggle.remove();stopLand?.();release(root);release(decor);
   for(const list of pool.values())for(const o of list)if(!o.parent)release(o);
   sun.shadow.dispose();scene.clear();renderer.renderLists.dispose();reset();
   if(win.bqLesson)delete win.bqLesson;
  }
  active=s;return s;
 }
 return {mount,close};
}
