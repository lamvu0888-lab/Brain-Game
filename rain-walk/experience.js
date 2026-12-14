import * as T from 'three';
import {ambience} from './audio.js';

const $=id=>document.getElementById(id);
const clamp=T.MathUtils.clamp;
const questions=[
 {id:'weather',name:'Cloud Observatory',title:'A sky in a puddle',hint:'Look down at a puddle, then up at the clouds.',
  question:'The sun comes out and the puddle gets smaller. Where does some of the water go?',
  options:['Into the air as water vapor','Into the sunlight as light','Nowhere. The water is gone.'], answer:0,
  why:'Heat helps liquid water change into invisible water vapor. This is evaporation. As the vapor cools, it can form tiny drops in clouds.'},
 {id:'plant',name:'Plant Lab',title:'A garden in a pot',hint:'Look for the little pots along the fences.',
  question:'Which part of a plant takes up most of the rainwater from the soil?',
  options:['The petals','The stem','The roots'],answer:2,
  why:'Tiny hairs on the roots take up water from the soil. Water travels up the stem to the leaves.'},
 {id:'shadow',name:'Shadow Theater',title:'Light on the lane',hint:'Walk toward a streetlamp and look at the ground.',
  question:'What happens to your shadow on flat ground as you walk toward the lamp directly overhead?',
  options:['It grows longer','It gets shorter','It stays the same length'],answer:1,
  why:'The closer you get to the spot under the lamp, the more steeply the light shines down. Your shadow shrinks toward your feet.'}
];
export function play(ctx,pipe,lights){
  const {camera,renderer,center}=ctx,canvas=renderer.domElement;
  const panel=$('panel'),content=$('content'),body=document.body;
  const sound=ambience();
  const embedded=!!document.documentElement.dataset.village;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let profile=null;
  if(embedded)try{const s=JSON.parse(localStorage.getItem('bq-web-v4'));profile=s?.profiles?.[s.active]}catch{}
  const key='rain-notes-1-'+(profile?.uid||'guest');
  const done=new Set();
  try{for(let n of JSON.parse(localStorage.getItem(key)||'[]'))if([0,1,2].includes(n))done.add(n)}catch{}
  let bob=!reduce&&!profile?.reducedMotion;
  let x,z,yaw,pitch,phase=0,go=0,strafe=0,stickX=0,stickY=0;
  const keys=new Set();
  let look=null,thumb=null,force=true,elapsed=0,still=1,steps=0;
  const isTouch=matchMedia('(pointer:coarse)').matches;
  let quality=1,frames=0,frameTime=0,low=false;
  const reset=()=>{
    x=.13;z=5.55;yaw=.002;pitch=.049;phase=0;go=strafe=steps=0;
    body.classList.remove('walking');force=true;
  };
  reset();
  if(embedded)try{
    const resumed=JSON.parse(sessionStorage.getItem('rain-return'));
    sessionStorage.removeItem('rain-return');
    if(resumed?.length===4&&resumed.every(Number.isFinite))[x,z,yaw,pitch]=resumed;
  }catch{}
  function sizing(){
    const pixels=isTouch?1140000:2250000;
    const ratio=Math.min(devicePixelRatio,Math.sqrt(pixels/(innerWidth*innerHeight)))*quality;
    pipe.size(Math.max(1,Math.round(innerWidth*ratio)),Math.max(1,Math.round(innerHeight*ratio)));
    force=true;
  }
  window.addEventListener('resize',sizing);
  function release(){
    keys.clear();stickX=stickY=go=strafe=0;
    thumb=look=null;
    $('knob').style.transform='';
  }
  function open(html){
    release();content.innerHTML=html;
    if(!panel.open)panel.showModal();
    panel.scrollTop=0;
  }
  $('close').onclick=()=>panel.close();
  panel.addEventListener('click',e=>{
    if(e.target===panel){
      const r=panel.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
    }
  });
  panel.onclose=()=>{canvas.focus();force=true};
  function count(){$('count').textContent=done.size+' / 3'}
  count();
  function list(){
    open('<div class="sub">Aobachō</div><h2>Field notes</h2><p>'+(done.size===3?'All three discoveries are in your notebook.':'Look around the lane and solve three little science puzzles.')+'</p>'+
     questions.map((q,i)=>'<button class="choice" data-q="'+i+'"><i>'+(done.has(i)?'✓':'0'+(i+1))+'</i><span>'+q.title+'<small>'+q.hint+'</small></span></button>').join('')+
     '<button class="secondary" id="return">Continue walking</button>');
    for(const btn of content.querySelectorAll('[data-q]'))btn.onclick=()=>ask(Number(btn.dataset.q));
    $('return').onclick=()=>panel.close();
  }
  function ask(i){
    const q=questions[i];
    const heading='<div class="sub">Field note &nbsp; 0'+(i+1)+'</div><h2>'+q.title+'</h2>';
    function reveal(){
      open(heading+'<h3>Discovery saved</h3><p>'+q.why+'</p>'+
        (embedded?'<a class="primary" id="mission" href="./index.html?walk='+q.id+'">Play '+q.name+' →</a>':'')+
        '<button class="secondary" id="back">All field notes</button>');
      if($('mission'))$('mission').onclick=()=>{try{sessionStorage.setItem('rain-return',JSON.stringify([x,z,yaw,pitch]))}catch{}};
      $('back').onclick=list;
    }
    if(done.has(i))return reveal();
    open(heading+'<p>'+q.question+'</p>'+q.options.map((s,k)=>'<button class="choice" data-answer="'+k+'">'+s+'</button>').join('')+
      '<p role="status" id="feedback"></p><button id="back" class="secondary">All field notes</button>');
    $('back').onclick=list;
    for(const b of content.querySelectorAll('[data-answer]'))b.onclick=()=>{
      if(+b.dataset.answer!==q.answer){
        $('feedback').textContent=['Think of wet clothes drying in the sunshine.','Which part grows under the soil?','Imagine standing right under the light.'][i];
        b.style.opacity='.56';return;
      }
      done.add(i);count();try{localStorage.setItem(key,JSON.stringify([...done]))}catch{}
      reveal();
    };
  }
  function settings(){
    open('<div class="sub">After the Rain</div><h2>Walking controls</h2>'+
      '<p>Use the stick to walk and drag the scene to look around. On a keyboard, walk with WASD or the arrow keys. Use Q and E to turn, or drag with the mouse.</p>'+
      '<p>Press H to hide or show the controls, N for field notes, or R to return to the start.</p>'+
      '<label><input id="bob" type="checkbox" '+(bob?'checked':'')+'> Gentle head movement</label>'+
      '<button class="primary" id="resume">Continue walking</button>'+
      '<button class="secondary" id="reset">Return to the start</button>'+
      (embedded?'<a class="secondary" href="./index.html">Back to Brain Quest</a>':''));
    $('bob').onchange=e=>{bob=e.target.checked};
    $('reset').onclick=()=>{reset();panel.close()};
    $('resume').onclick=()=>panel.close();
  }
  $('menu').onclick=settings;$('journal').onclick=list;
  $('sound').onclick=async()=>{
    try{
      const on=await sound.toggle();
      $('sound').setAttribute('aria-pressed',String(on));
      $('sound').querySelector('use').setAttribute('href',on?'#audible':'#muted');
    }catch{$('sound').hidden=true}
  };
  if(!document.fullscreenEnabled)$('full').hidden=true;
  $('full').onclick=async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}
  };
  addEventListener('blur',release);
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||panel.open)return;
    const k=e.code;
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k)&&e.target===canvas)e.preventDefault();
    if(e.repeat)return;
    keys.add(k);
    if(k==='KeyH')body.classList.toggle('immersed');
    if(k==='KeyM')$('sound').click();
    if(k==='KeyN')list();
    if(k==='KeyR')reset();
    if(k==='KeyF')$('full').click();
    if(k==='Escape'){if(body.classList.contains('immersed'))body.classList.remove('immersed');else settings()}
  });
  addEventListener('keyup',e=>keys.delete(e.code));
  canvas.onpointerdown=e=>{
    if(look||e.button!==0)return;
    canvas.focus();canvas.setPointerCapture(e.pointerId);look={id:e.pointerId,x:e.clientX,y:e.clientY};
  };
  canvas.onpointermove=e=>{
    if(e.pointerId!==look?.id)return;
    const rate=e.pointerType==='touch'?.0051:.0033;
    yaw-=(e.clientX-look.x)*rate;
    pitch=clamp(pitch-(e.clientY-look.y)*rate,-1.31,1.39);
    look.x=e.clientX;look.y=e.clientY;body.classList.add('walking');
    still=0;
  };
  canvas.onlostpointercapture=e=>{if(e.pointerId===look?.id)look=null};
  const stick=$('stick');
  function steer(e){
    if(e.pointerId!==thumb)return;
    const box=stick.getBoundingClientRect();
    let u=e.clientX-box.left-box.width*.5,v=e.clientY-box.top-box.height*.5;
    const scale=Math.max(box.width*.31,Math.hypot(u,v));
    stickX=u/scale;stickY=-v/scale;
    $('knob').style.transform='translate('+stickX*30+'px,'+(-stickY)*30+'px)';
  }
  stick.onpointerdown=e=>{if(thumb!==null)return;thumb=e.pointerId;stick.setPointerCapture(thumb);steer(e)};
  stick.onpointermove=steer;
  stick.onlostpointercapture=e=>{if(thumb===e.pointerId){thumb=null;stickX=stickY=0;$('knob').style.transform=''}};
  const down=(a,b)=>keys.has(a)||keys.has(b)?1:0;
  function move(dt){
    const forward=stickY+down('KeyW','ArrowUp')-down('KeyS','ArrowDown');
    const right=stickX+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft');
    const turn=down('KeyQ')-down('KeyE');
    yaw+=turn*1.66*dt;
    const gain=(keys.has('ShiftLeft')?2.85:1.67)/Math.max(1,Math.hypot(forward,right));
    const damp=1-Math.exp(-11.3*dt);
    go+=(forward*gain-go)*damp;strafe+=(right*gain-strafe)*damp;
    if(Math.abs(go)+Math.abs(strafe)<.014)go=strafe=0;
    const oldZ=z,oldX=center(z)+x;
    const dx=dt*(strafe*Math.cos(yaw)-go*Math.sin(yaw)),dz=-dt*(go*Math.cos(yaw)+strafe*Math.sin(yaw));
    z=clamp(z+dz,-47.8,14.8);
    if(dx||dz)x=clamp(oldX+dx-center(z),-1.58,1.55);
    // Expanded footprint of the parked kei car, in road coordinates.
    if(z>-36.12&&z<-31.88&&x>-.32){
      if(oldZ>=-31.88)z=-31.88;
      else if(oldZ<=-36.12)z=-36.12;
      else x=-.32;
    }
    const dist=Math.hypot(center(z)+x-oldX,z-oldZ);
    phase+=dist*Math.PI/.79;
    if(Math.floor(phase/Math.PI)>steps){steps=Math.floor(phase/Math.PI);sound.step(steps%2?1:-1)}
    const motion=bob?Math.min(1,Math.hypot(go,strafe)/1.67):0;
    const sway=Math.sin(phase)*motion;
    camera.position.set(center(z)+x+.019*sway,1.58+.025*motion*Math.sin(phase*2),z);
    camera.rotation.set(pitch+.0024*motion*Math.cos(phase*2),yaw,-.006*sway,'YXZ');
    if(dist>.0001||turn||forward||right){still=0;body.classList.add('walking')}
  }
  // Do not queue a backlog of expensive mirror passes when the GPU is busy.
  // The controls keep moving while the previous frame is being presented.
  const gl=renderer.getContext();
  let fence;
  function present(t,dt,rebuild){
    lights(camera);pipe.render(t,dt,rebuild);
    fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  }
  sizing();move(0);present(0,10,true);force=false;
  let prev=performance.now(),lastDraw=prev;
  const lastCamera=camera.matrixWorld.clone();
  let wasMoving=false;
  const tick=()=>{
    requestAnimationFrame(tick);
    const now=performance.now(),real=(now-prev)*.001;prev=now;
    if(document.hidden||panel.open||gl.isContextLost())return;
    const dt=Math.min(.28,Math.max(0,real));
    elapsed+=dt;still+=dt;move(dt);
    if(fence){
      if(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return;
      gl.deleteSync(fence);fence=null;
      const cost=now-lastDraw;
      if(cost>250)low=true;
      if(wasMoving){
        frames++;frameTime+=cost;
        if(frames>=14){
          const ms=frameTime/frames;
          const next=ms>44?Math.max(.58,quality*.8):ms<22?Math.min(1,quality*1.10):quality;
          if(next!==quality&&!low){quality=next;sizing()}
          low=ms>110;frameTime=frames=0;
        }
      }
    }
    camera.updateMatrixWorld();
    const moving=!camera.matrixWorld.equals(lastCamera);
    if(low){
      // Software rendering and power saving devices get a sharp resting image.
      const q=still<.28&&moving?.57:1;
      if(quality!==q){quality=q;sizing()}
      if(!force&&!moving)return;
    }else if(!force&&!moving&&now-lastDraw<82)return;
    present(elapsed,Math.min(1,(now-lastDraw)*.001),force);
    lastDraw=now;force=false;wasMoving=moving;
    lastCamera.copy(camera.matrixWorld);
  };
  requestAnimationFrame(()=>{
    $('loading').style.opacity='0';
    setTimeout(()=>$('loading').remove(),550);
    canvas.focus();
    requestAnimationFrame(tick);
  });
}
