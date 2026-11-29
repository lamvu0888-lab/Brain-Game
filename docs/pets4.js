import {
  pets, petItems, petImage, itemImage, ensurePetState, petUnlocked, petUnlockText,
  adoptPet, buyPetItem, equipPetItem, practiceCare, friendLabel
} from './pet-catalog.js';
import {escapeText as esc, icon} from './icons.js';

const outfitColors={teal:'#208977',coral:'#cb684e',plum:'#795a88'};
const wear=['back','neck','head'];
const names={head:'Stroke head',nose:'Boop nose',belly:'Belly rub',feed:'Give food',water:'Give water',brush:'Brush',bath:'Bubble bath',dance:'Dance',sleep:'Nap',wake:'Wake gently',call:'Call name',fetch:'Play fetch',seek:'Hide & seek',jump:'Jump course',toy:'Cuddle bear',walk:'Visit village'};
const meals={puppy:'biscuits',kitten:'fish',fox:'fish',panda:'leaves',rabbit:'leaves',dino:'leaves',dragon:'fruit',penguin:'fish',owl:'fish',tiger:'biscuits',unicorn:'fruit',robot:'cell'};
const equipment={feed:'bowl',water:'bowl',brush:'brush',bath:'duck',sleep:'bed',fetch:'ball',jump:'jump',toy:'teddy'};
const motion={head:'nuzzle',nose:'boop',belly:'roll',feed:'nibble',water:'sip',brush:'nuzzle',bath:'splash',dance:'dance',sleep:'sleep',wake:'stretch',call:'listen',toy:'cuddle'};
const reactions={
 head:'leans into your hand.',nose:'gives your finger a curious sniff.',belly:'rolls over for another rub.',
 feed:'enjoys a little snack.',water:'takes a refreshing drink.',brush:'shines after a gentle brush.',
 bath:'pops the bath bubbles.',dance:'finds the beat!',sleep:'curls up for a nap.',wake:'stretches and opens sleepy eyes.',
 call:'turns toward your voice.',toy:'snuggles the honey bear.'
};
const poseFor={head:'happy',belly:'happy',feed:'happy',water:'happy',brush:'happy',bath:'happy',dance:'happy',sleep:'sleep',toy:'happy'};
function figure(id,name,gear={},pose='idle') {
  return '<div class="p4-figure" data-animal="'+id+'"><img class="p4-body" src="'+petImage(id,pose)+'" alt="'+esc(name)+'" draggable="false">'+
    (!gear.neck&&gear.trailScarf?'<img class="p4-gear p4-neck p4-trail-'+gear.trailScarf+'" src="'+itemImage('scarf')+'" alt="Trail scarf" draggable="false">':'')+
    wear.filter(slot=>gear[slot]).map(slot=>'<img class="p4-gear p4-'+slot+'" src="'+itemImage(gear[slot])+'" alt="" draggable="false">').join('')+'</div>';
}
function actBtn(id,label=names[id],source){
  return '<button type="button" class="p4-action" data-care="'+id+'">'+((source||equipment[id])?'<img src="'+(source||itemImage(equipment[id]))+'" alt="" draggable="false">':'')+'<span>'+esc(label)+'</span></button>';
}
function linkBtn(view,label,current){return '<button type="button" data-room="'+view+'"'+(view===current?' aria-current="page"':'')+'>'+label+'</button>';}
function btn(data,label,cls=''){return '<button type="button" class="'+cls+'" '+data+'>'+label+'</button>';}

export function renderPet4(root,p,api,view='pet') {
  let room=['shop','fashion','playground','adopt','closet'].includes(view)?view:'pet';
  let selected=room==='fashion'?'scarf':'ball', candidate=p.pet||'fox', notice='', state='idle', mode='', seeking=-1, jumps=0, timer=0;
  let held=null, skipClick=null, disposed=false, introSleep=view==='sleep';
  const $=s=>root.querySelector(s);
  const care=()=>ensurePetState(p);
  const gearFor=()=>({...care().worn,trailScarf:care().trailScarf&&Object.hasOwn(outfitColors,p.petScarf)?p.petScarf:null});
  const species=()=>pets.find(a=>a.id===p.pet)||pets[2];
  const petName=()=>String(p.petName||species().defaultName);
  const save=()=>api.save?.();
  const supply=(id)=>id==='feed'?'./assets/pets4/care-'+meals[p.pet]+'.webp':id==='water'?'./assets/pets4/care-jug.webp':null;
  const fetchBall=()=>care().worn.toy==='ball'?itemImage('ball'):'./assets/supply-toy4.webp';
  function message(text){notice=text;const n=$('[data-pet-note]');if(n)n.textContent=text;}
  function voice(text,role='guide'){if(p.voice!==false)api.say?.(text,undefined,role);}
  function cue(action){
    const reaction=['nose','call','head','belly','fetch','seek','jump','dance','wake','toy'].includes(action);
    api.sound?.(reaction?'pet:'+p.pet:action);
  }
  function credit(action){
    practiceCare(p,action);save();
    const v=$('[data-bond]');if(v)v.textContent=friendLabel(care().friends[p.pet]||0);
  }
  function stopTimer(){clearTimeout(timer);timer=0;}
  function stopDrag(){throwStart=null;if(held?.ghost)held.ghost.remove();held=null;}
  function leave(){disposed=true;stopTimer();stopDrag();document.removeEventListener('visibilitychange',background);}
  function background(){if(document.hidden){stopDrag();}}
  function schedule(fn,delay){stopTimer();timer=setTimeout(()=>{timer=0;if(!disposed&&root.isConnected)fn()},delay);}
  function heroHud(){
    return '<div class="p4-caption"><b>'+esc(petName())+'</b><span data-bond>'+esc(friendLabel(care().friends[p.pet]||0))+'</span></div>';
  }
  function roomObjects(){
    const owned=care().worn;
    const spots=[['dish',owned.dish],['toy',owned.toy],['rest',owned.rest]];
    return spots.filter(([,id])=>id).map(([slot,id])=>'<button class="p4-room-object p4-floor-'+slot+'" type="button" data-use-owned="'+id+'" aria-label="Use '+petItems[id].name+'"><img src="'+itemImage(id)+'" alt=""></button>').join('');
  }
  function nav(){
    return '<nav class="p4-nav" aria-label="Companion places">'+linkBtn('pet','Pet room',room)+linkBtn('playground','Playground',room)+linkBtn('shop','Pet shop',room==='fashion'?'shop':room)+linkBtn('closet','Wardrobe',room)+linkBtn('adopt','Meet pets',room)+'</nav>';
  }
  function draw() {
    stopTimer();stopDrag();state='idle';mode='';seeking=-1;jumps=0;
    const s=species();let content;
    if(room==='shop'||room==='fashion')content=shopMarkup();
    else if(room==='adopt')content=adoptMarkup();
    else if(room==='closet')content=closetMarkup();
    else {
      const outside=room==='playground';
      content='<div class="p4-scene '+(outside?'p4-meadow':'p4-cabin')+'" data-pet-scene>'+heroHud()+
        '<div class="p4-shadow"></div><button type="button" class="p4-creature" data-touch-pet aria-label="Pet '+esc(petName())+'">'+figure(p.pet,petName(),gearFor())+'</button>'+
        (!outside?roomObjects():'')+'<div class="p4-stage-objects" aria-hidden="true"></div><div class="p4-interact"></div></div>'+
        '<div class="p4-bench">'+(outside?['fetch','seek','jump','dance','walk']:['feed','water','brush','bath','sleep','dance']).map(id=>actBtn(id,id==='feed'&&p.pet==='robot'?'Recharge':names[id],supply(id))).join('')+
        (!outside&&care().owned.includes('teddy')?actBtn('toy'):'')+'</div>'+
        (!outside?'<details class="p4-touch-choices"><summary>More ways to play</summary><div class="p4-actions">'+['head','nose','belly','call','wake','walk'].map(id=>actBtn(id,id==='feed'&&p.pet==='robot'?'Recharge':names[id],supply(id))).join('')+'</div></details>':'');
      if(!notice)notice=outside?'Choose a playground game.':s.personality+'. Try stroking '+petName()+'’s head.';
    }
    root.innerHTML='<section class="p4 p4-view-'+room+'"><header class="p4-title"><div><h1>'+({pet:'My Pet',shop:'Pet Supply Shop',fashion:'Pet Fashion',playground:'Pet Playground',adopt:'Meet the companions',closet:'My Wardrobe'}[room])+'</h1></div></header>'+
       content+'<div class="p4-note" role="status" aria-live="polite" data-pet-note>'+esc(notice)+'</div>'+nav()+'</section>';
    if(introSleep){introSleep=false;react('sleep');}
  }
  function shopMarkup(){
    const c=care(), clothing=room==='fashion';
    const available=Object.values(petItems).filter(it=>wear.includes(it.slot)===clothing);
    if(!available.some(it=>it.id===selected))selected=available[0].id;
    const it=petItems[selected],owned=c.owned.includes(selected),afford=p.stars>=it.price;
    const gear=gearFor();if(wear.includes(it.slot))gear[it.slot]=it.id;
    const goal=petItems[c.goal];
    return '<div class="p4-scene p4-shop-scene"><div class="p4-coins">'+icon('star',18)+' '+p.stars+'</div>'+
       '<div class="p4-shopkeeper"><img src="'+petImage('owl')+'" alt="Cora the shopkeeper"><button data-keeper>Talk to Cora</button></div>'+
       '<div class="p4-fitting">'+figure(p.pet,petName(),gear)+'</div>'+
       (wear.includes(it.slot)?'':'<img class="p4-sample" src="'+itemImage(it.id)+'" alt="'+esc(it.name)+' preview">')+
       '</div><div class="p4-categories">'+btn('data-room="shop" aria-pressed="'+(!clothing)+'"','Toys & home')+btn('data-room="fashion" aria-pressed="'+clothing+'"','Clothes')+'</div>'+
       '<div class="p4-shelf" aria-label="Shop shelves">'+available.map(o=>'<button data-product="'+o.id+'" aria-pressed="'+(selected===o.id)+'"><img src="'+itemImage(o.id)+'" alt=""><span>'+o.name+'</span><small>'+(c.owned.includes(o.id)?'Owned':o.price+' stars')+'</small></button>').join('')+'</div>'+
       '<div class="p4-checkout"><div><strong>'+it.name+'</strong><p>'+it.description+'</p></div><div>'+(
         owned?btn('data-equip="'+it.id+'"',c.worn[it.slot]===it.id?'Put away':'Use this item','p4-primary'):
         '<button class="p4-primary" data-buy="'+it.id+'" '+(afford?'':'disabled')+'>'+(!afford?'Need '+Math.max(0,it.price-p.stars)+' more':'Buy · '+it.price+' stars')+'</button>'+btn('data-goal="'+it.id+'"',c.goal===it.id?'Clear goal':'Save toward this'))+'</div></div>'+
       (goal?'<div class="p4-goal"><label for="p4saving">Saving for '+goal.name+' · '+Math.min(p.stars,goal.price)+' / '+goal.price+' stars</label><progress id="p4saving" max="'+goal.price+'" value="'+Math.min(p.stars,goal.price)+'"></progress></div>':'');
  }
  function adoptMarkup(){
    const c=care(),cat=pets.find(x=>x.id===candidate)||species(),allowed=petUnlocked(p,cat.id);
    return '<div class="p4-adoptstage">'+figure(cat.id,c.names[cat.id]||cat.defaultName)+
      '<div><h2>'+cat.name+'</h2><p>'+cat.personality+'. Loves '+esc(cat.favorite.toLowerCase())+'.</p>'+
      (allowed?'<label>Companion name<input maxlength="24" data-newpet-name value="'+esc(cat.id===p.pet?petName():(c.names[cat.id]||cat.defaultName))+'"></label>'+btn('data-adopt="'+cat.id+'"',cat.id===p.pet?'Save name':'Bring home','p4-primary'):'<p>'+petUnlockText(cat)+'</p>')+'</div></div>'+
      '<div class="p4-petshelf">'+pets.map(a=>'<button type="button" data-preview-pet="'+a.id+'" aria-pressed="'+(a.id===candidate)+'"><img loading="lazy" src="'+petImage(a.id)+'" alt=""><b>'+a.name+'</b><small>'+(a.id===p.pet?'With you':petUnlocked(p,a.id)?'Available':'Learning unlock')+'</small></button>').join('')+'</div>';
  }
  function closetMarkup(){
    const c=care();
    return '<div class="p4-scene p4-cabin">'+heroHud()+'<div class="p4-fitting">'+figure(p.pet,petName(),gearFor())+'</div></div>'+
      '<div class="p4-closet"><h2>Pet belongings</h2>'+(c.owned.length?'<div class="p4-shelf">'+c.owned.map(id=>'<button data-equip="'+id+'" aria-pressed="'+(c.worn[petItems[id].slot]===id)+'"><img src="'+itemImage(id)+'" alt=""><span>'+petItems[id].name+'</span><small>'+(c.worn[petItems[id].slot]===id?'In use':'Use item')+'</small></button>').join('')+'</div>':'<p>Visit the pet shop to choose your first item.</p>')+
      '<h2>Trail scarf</h2><div class="p4-actions">'+Object.entries(outfitColors).map(([key,color])=>'<button data-trail="'+key+'" aria-pressed="'+(c.trailScarf&&p.petScarf===key&&!c.worn.neck)+'"><i style="background:'+color+'"></i>'+key+'</button>').join('')+btn('data-remove-trail','Remove scarf')+'</div>'+
      ((p.lifetimeStars||p.stars)>=90?'<h2>Explorer cap</h2><div class="p4-actions">'+['trail','gold'].map(k=>btn('data-cap="'+k+'" aria-pressed="'+(p.hat===k)+'"',k==='gold'?'Golden cap':'Trail cap')).join('')+'</div>':'')+
      '<h2>Explorer jacket</h2><div class="p4-actions">'+Object.entries(outfitColors).map(([key,color])=>'<button data-jacket="'+key+'" aria-pressed="'+(p.outfit===key)+'"><i style="background:'+color+'"></i>'+key+'</button>').join('')+'</div></div>';
  }
  function restore(){
    const stage=$('[data-pet-scene]');if(!stage)return;
    state='idle';stage.dataset.pose='idle';stage.style.removeProperty('--dest');stage.style.removeProperty('--dy');
    const body=stage.querySelector('.p4-body');if(body)body.src=petImage(p.pet);
    stage.querySelector('.p4-stage-objects').replaceChildren();
    stage.querySelector('.p4-creature').removeAttribute('style');
  }
  function effect(art=''){
    const holder=$('.p4-stage-objects');if(!holder)return;
    holder.innerHTML=art;
  }
  function react(action) {
    const stage=$('[data-pet-scene]');
    if(!stage||!motion[action])return;
    stopTimer();mode='';$('.p4-interact').replaceChildren();restore();
    state=action;stage.dataset.pose=motion[action];
    stage.querySelector('.p4-body').src=petImage(p.pet,poseFor[action]||'idle');
    let art='';
    if(action==='feed'||action==='water')art='<img class="p4-prop p4-dish" src="'+supply(action)+'" alt="">';
    if(action==='brush'&&care().worn.tool==='brush')stage.classList.add('p4-groomed');
    if(action==='brush')art='<img class="p4-prop p4-groom" src="'+itemImage('brush')+'" alt="">';
    if(action==='toy')art='<img class="p4-prop p4-teddy" src="'+itemImage('teddy')+'" alt="">';
    if(action==='sleep'&&care().worn.rest)art='<img class="p4-prop p4-bedding" src="'+itemImage(care().worn.rest)+'" alt="">';
    if(action==='bath')art=Array.from({length:14},(_,i)=>'<i class="p4-bubble" style="--x:'+(18+(i*43)%65)+'%;--d:'+i*.07+'s;--r:'+(10+i%4*8)+'px"></i>').join('')+
       (care().worn.toy==='duck'?'<img class="p4-prop p4-duck" src="'+itemImage('duck')+'" alt="">':'');
    effect(art);
    cue(action);credit(action);
    const line=petName()+' '+(p.pet==='robot'&&action==='feed'?'charges up for the next adventure.':reactions[action]);
    message(line);if(action==='call')voice(petName()+'! '+species().reaction.replace(/^./,c=>c.toUpperCase())+'.','pet');
    if(action!=='sleep')schedule(restore,action==='dance'?3100:1750);
  }
  function startGame(kind) {
    const stage=$('[data-pet-scene]');if(!stage)return;
    stopTimer();restore();const ui=$('.p4-interact');mode=kind;seeking=-1;jumps=0;
    if(kind==='fetch'){
      ui.innerHTML='<button class="p4-throwfield" aria-label="Throw the ball here" data-throw></button>'+btn('data-toss','Throw ball','p4-playprompt');
      effect('<img class="p4-waitball" src="'+fetchBall()+'" alt="">');message('Flick across the grass to throw the ball, or tap Throw ball.');
    }
    if(kind==='seek'){
      seeking=Math.floor(Math.random()*3);stage.dataset.pose='hidden';
      ui.innerHTML='<div class="p4-hides">'+['By the tent','In the grass','Behind the hedge'].map((s,i)=>'<button data-find="'+i+'">'+(i===seeking?'<img class="p4-peek" src="'+petImage(p.pet)+'" alt="">':'')+'<span>'+s+'</span></button>').join('')+'</div>';
      message(petName()+' is hiding! Look for the peeking ears.');
    }
    if(kind==='jump'){showJump();message('Lead '+petName()+' over the hurdles from left to right.');}
  }
  function showJump(){
    const ui=$('.p4-interact');
    ui.innerHTML='<div class="p4-hurdles">'+[0,1,2].map(i=>'<button data-hop="'+i+'" '+(i<jumps?'disabled':'')+' aria-label="Hurdle '+(i+1)+'"><img src="'+itemImage('jump')+'" alt=""><b>'+(i<jumps?'Done':i+1)+'</b></button>').join('')+'</div>';
  }
  function toss(x=.76,y=.47){
    if(mode!=='fetch')return;
    const stage=$('[data-pet-scene]');mode='fetching';$('.p4-interact').replaceChildren();
    x=Math.max(.12,Math.min(.88,x));y=Math.max(.3,Math.min(.72,y));
    const dx=(x-.5)*stage.clientWidth,dy=(y-.73)*stage.clientHeight;
    stage.style.setProperty('--dest',dx+'px');stage.style.setProperty('--dy',dy+'px');stage.dataset.pose='fetch';stage.querySelector('.p4-body').src=petImage(p.pet,'run');
    effect('<img class="p4-flyingball" src="'+fetchBall()+'" alt="">');message(petName()+' is fetching the ball…');cue('fetch');
    schedule(()=>{restore();mode='';message(petName()+' brought the ball back!');credit('fetch');},1700);
  }
  function hop(i){
    if(mode!=='jump')return;
    if(i!==jumps){message('Try hurdle '+(jumps+1)+' next.');return;}
    jumps++;cue('jump');showJump();
    const stage=$('[data-pet-scene]');stage.dataset.pose='hop';stage.querySelector('.p4-creature').style.left=(23+i*25)+'%';
    if(jumps===3){
      mode='';credit('jump');message(petName()+' cleared all three hurdles!');
      schedule(()=>{$('.p4-interact').replaceChildren();restore()},1100);
    }else{message('Over! Head for hurdle '+(jumps+1)+'.');schedule(()=>{stage.dataset.pose='idle'},400);}
  }
  function navigate(next){
    if(!['pet','playground','shop','fashion','closet','adopt'].includes(next))return;
    room=next;notice='';candidate=p.pet;draw();
  }
  function click(e){
    const b=e.target.closest('button');if(!b||!root.contains(b)||b.disabled)return;
    if(skipClick?.button===b && Date.now()-skipClick.time<180){skipClick=null;return;}
    if(b.dataset.room){navigate(b.dataset.room);return;}
    if(b.dataset.useOwned){
      const id=b.dataset.useOwned;
      if(!care().owned.includes(id))return;
      if(id==='ball'){navigate('playground');startGame('fetch');}
      else react(({bed:'sleep',blanket:'sleep',teddy:'toy',bowl:'water',duck:'bath'})[id]);
      return;
    }
    if(b.hasAttribute('data-keeper')){const t='I’m Cora. Try something on, or save your stars for a favorite.';message(t);voice(t,'shopkeeper');return;}
    if(b.dataset.product){selected=b.dataset.product;notice='';draw();return;}
    if(b.dataset.buy){
      const result=buyPetItem(p,b.dataset.buy);
      if(result==='bought'){api.sound?.('purchase');notice=petItems[b.dataset.buy].name+' is yours!';save();}draw();return;
    }
    if(b.dataset.goal){const c=care();c.goal=c.goal===b.dataset.goal?null:b.dataset.goal;save();notice=c.goal?'Savings goal set.':'Savings goal cleared.';draw();return;}
    if(b.dataset.equip){
      if(equipPetItem(p,b.dataset.equip)){save();notice=petItems[b.dataset.equip].name+' '+(care().worn[petItems[b.dataset.equip].slot]===b.dataset.equip?'is in use.':'put away.');}draw();return;
    }
    if(b.dataset.previewPet){candidate=b.dataset.previewPet;notice='';draw();return;}
    if(b.dataset.adopt){if(adoptPet(p,b.dataset.adopt,$('[data-newpet-name]').value)){save();room='pet';notice='Welcome home, '+petName()+'!';voice(notice);draw();}return;}
    if(b.dataset.trail&&Object.hasOwn(outfitColors,b.dataset.trail)){const c=care();c.trailScarf=true;delete c.worn.neck;p.petScarf=b.dataset.trail;save();notice='Trail scarf fitted.';draw();return;}
    if(b.hasAttribute('data-remove-trail')){const c=care();c.trailScarf=false;delete c.worn.neck;save();notice='Scarf put away.';draw();return;}
    if(['trail','gold'].includes(b.dataset.cap)&&(p.lifetimeStars||p.stars)>=90){p.hat=b.dataset.cap;save();notice='Explorer cap fitted.';draw();return;}
    if(b.dataset.jacket&&Object.hasOwn(outfitColors,b.dataset.jacket)){p.outfit=b.dataset.jacket;save();notice='Your jacket color is saved.';draw();return;}
    if(b.hasAttribute('data-throw')){
      const rect=b.getBoundingClientRect();toss(e.detail===0?.76:(e.clientX-rect.left)/rect.width,e.detail===0?.47:(e.clientY-rect.top)/rect.height);return;
    }
    if(b.hasAttribute('data-toss')){toss();return;}
    if(b.dataset.find!==undefined&&mode==='seek'){
      if(Number(b.dataset.find)===seeking){mode='';$('.p4-interact').replaceChildren();restore();react('head');credit('seek');message('Found you, '+petName()+'!');}
      else{b.disabled=true;message('A quiet spot. Try another hiding place.');}return;
    }
    if(b.dataset.hop!==undefined){hop(Number(b.dataset.hop));return;}
    if(b.hasAttribute('data-touch-pet')){react(state==='sleep'?'wake':'nose');return;}
    const action=b.dataset.care;if(!action)return;
    if(action==='walk'){credit('walk');(api.walk||api.world)?.();return;}
    if(['fetch','seek','jump'].includes(action)){startGame(action);return;}
    if(action==='sleep'&&state==='sleep'){react('wake');return;}
    react(action);
  }
  let throwStart=null;
  function down(e){
    const field=e.target.closest('[data-throw]');
    if(field&&mode==='fetch'){throwStart={id:e.pointerId,field,x:e.clientX,y:e.clientY};field.setPointerCapture(e.pointerId);return}

    if(!e.isPrimary||e.button!==0)return;
    const touch=e.target.closest('[data-touch-pet]'),tool=e.target.closest('[data-care]');
    if(!touch&&!['feed','water','brush','bath'].includes(tool?.dataset.care))return;
    held={id:e.pointerId,x:e.clientX,y:e.clientY,touch,tool,drag:false,ghost:null};
    try{e.target.closest('button').setPointerCapture(e.pointerId);}catch{}
  }
  function move(e){
    if(!held||held.id!==e.pointerId)return;
    const dist=Math.hypot(e.clientX-held.x,e.clientY-held.y);if(dist<8&&!held.drag)return;
    held.drag=true;
    if(held.tool&&!held.ghost){
      const g=document.createElement('img');g.className='p4-dragtool';g.alt='';g.src=supply(held.tool.dataset.care)||itemImage(equipment[held.tool.dataset.care]);root.append(g);held.ghost=g;
    }
    if(held.ghost){held.ghost.style.left=e.clientX+'px';held.ghost.style.top=e.clientY+'px';}
  }
  function up(e){
    if(throwStart?.id===e.pointerId){const start=throwStart;throwStart=null;
      if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>8){const r=start.field.getBoundingClientRect();toss((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}return}

    if(!held||held.id!==e.pointerId)return;const h=held;stopDrag();
    if(h.touch){
      skipClick={button:h.touch,time:Date.now()};
      const rect=h.touch.getBoundingClientRect(),y=(h.y-rect.top)/rect.height;
      const kind=state==='sleep'?'wake':h.drag?(y>.58?'belly':'head'):(y>.63?'belly':'nose');react(kind);return;
    }
    if(h.drag&&h.tool){skipClick={button:h.tool,time:Date.now()};const target=$('[data-touch-pet]')?.getBoundingClientRect();
      if(target&&e.clientX>=target.left-8&&e.clientX<=target.right+8&&e.clientY>=target.top-8&&e.clientY<=target.bottom+8)react(h.tool.dataset.care);
      else message('Drop the item on '+petName()+', or tap its button.');}
  }
  root.addEventListener('click',click);root.addEventListener('pointerdown',down);root.addEventListener('pointermove',move);root.addEventListener('pointerup',up);root.addEventListener('pointercancel',stopDrag);
  document.addEventListener('visibilitychange',background);draw();
  if(room==='pet'&&p.audio5?.auto!==false){voice('Hello, explorer! I am ready to play.','pet')}
  return ()=>{leave();root.removeEventListener('click',click);root.removeEventListener('pointerdown',down);root.removeEventListener('pointermove',move);root.removeEventListener('pointerup',up);root.removeEventListener('pointercancel',stopDrag);};
}
