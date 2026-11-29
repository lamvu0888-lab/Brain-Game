// Casual, ungraded seaside play. The field guide saves observations and awards no currency.
const fish=[
 ['mackerel','Atlantic mackerel','Look for the dark, wavy bars across its back.'],
 ['flounder','Flounder','Both eyes sit on the same side of its flat body.'],
 ['bass','Striped bass','Look for the long dark stripes running along its sides.'],
 ['searobin','Sea robin','Its wide side fins spread like fans.']
];
export function renderFishing(root,p,api,back){
 const state=p.town4;
 const seen=state.fishGuide=Array.isArray(state.fishGuide)?[...new Set(state.fishGuide.filter(id=>fish.some(f=>f[0]===id)))]:[];
 let stage='cast',location=0,chosen=0,tugs=0,castTimer=0,dragY,stopped=false;
 const art=id=>'./assets/village4/'+id+'.webp';
 const btn=(key,label,attrs='')=>'<button type="button" data-fish="'+key+'" '+attrs+'>'+label+'</button>';
 function draw(){
  const selected=fish[chosen];
  const body=stage==='cast'||stage==='wait'||stage==='reel'?
    '<div class="vt-fish-pools">'+(stage==='cast'?['the pier','the reeds','the open cove'].map((name,i)=>btn('cast','Cast here','aria-label="Cast beside '+name+'" data-pool="'+i+'" style="--pool:'+i+'"')).join(''):
    '<div class="vt-float '+(stage==='reel'?'biting':'')+'" style="--pool:'+location+'"></div>')+'</div>':
    '<div class="vt-fish-card"><img src="'+art(selected[0])+'" alt=""><h3>'+selected[1]+'</h3><p>'+selected[2]+'</p></div>';
  const instruction=stage==='cast'?'Tap a ripple to cast your line.':stage==='wait'?'The float is on the water…':stage==='reel'?'The float dipped! Pull or tap the reel three times.':'Saved to your field guide. Let’s send this fish home.';
  root.innerHTML='<section class="vt vt-fishing'+(p.reducedMotion?' vt-still':'')+'"><header class="vt-context"><h2>Catch and release</h2>'+btn('back','‹ Penguin pier')+'</header><div class="vt-fish-scene"><img class="vt-background" src="'+art('fishing-cove')+'" alt="">'+body+'</div><div class="vt-mat"><p class="vt-status" role="status">'+instruction+'</p><div class="vt-actions">'+(stage==='reel'?btn('reel','Reel in · '+tugs+'/3'):stage==='found'?btn('release','Release fish'):'')+'</div></div><div class="vt-fish-guide" aria-label="Your fish field guide">'+fish.map(([id,name])=>'<span class="'+(seen.includes(id)?'discovered':'undiscovered')+'"><img src="'+art(id)+'" alt=""><small>'+(seen.includes(id)?name:'Undiscovered')+'</small></span>').join('')+'</div></section>';
 }
 function pull(){
  if(stage!=='reel')return;
  tugs++;api.sound?.('tap');
  if(tugs>=3){
   stage='found';const f=fish[chosen];if(!seen.includes(f[0]))seen.push(f[0]);
   state.casts=(Number.isSafeInteger(state.casts)&&state.casts>=0?state.casts:0)+1;
   api.save?.();api.say?.(f[1]+'. '+f[2]);
  }
  draw();
 }
 function click(e){
  const b=e.target.closest('[data-fish]');if(!b)return;
  const key=b.dataset.fish;
  if(key==='back'){back();return;}
  if(key==='cast'&&stage==='cast'){
   location=Number(b.dataset.pool);chosen=((state.casts||0)+location)%fish.length;tugs=0;stage='wait';draw();api.sound?.('tap');
   castTimer=setTimeout(()=>{if(!stopped){stage='reel';draw();}},p.reducedMotion?100:650);
  }else if(key==='reel')pull();
  else if(key==='release'&&stage==='found'){stage='cast';api.sound?.('tap');draw();}
 }
 function down(e){dragY=stage==='reel'&&e.target.closest('.vt-fish-scene')?e.clientY:null;}
 function up(e){if(dragY!=null&&e.clientY-dragY>20)pull();dragY=null;}
 draw();root.addEventListener('click',click);root.addEventListener('pointerdown',down);root.addEventListener('pointerup',up);
 return ()=>{stopped=true;clearTimeout(castTimer);root.removeEventListener('click',click);root.removeEventListener('pointerdown',down);root.removeEventListener('pointerup',up);};
}
