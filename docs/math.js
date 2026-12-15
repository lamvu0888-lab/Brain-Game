import {dragTo} from './touch5.js';
import { orderFor, clockTime } from './math-rules.mjs';
import { mathStage } from './math-3d.js';
import { critter,piece,backdrop,orchardTree,pizzaWheel,clockFace } from './math-art.js';

const kinds=['cookie','penguin','array','boxes','apple','pizza','shop','bridge','clock','rocket'];
const friends=['Finn','Clover','Bruno','Miso','Panda','Otto','Rae','Junie','Ash','Maple','Sunny','Tess'];
const $=(el,s)=>el.querySelector(s);
const sum=a=>a.reduce((n,x)=>n+x,0);
const cap=(n,lo,hi)=>Math.min(hi,Math.max(lo,Number.isFinite(Number(n))?Math.trunc(Number(n)):lo));
const uniq=(a,n)=>Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<n))]:[];
const action=(key,text,attrs='')=>`<button type="button" class="mm-key" data-act="${key}" ${attrs}>${text}</button>`;
const edible=type=>['cookie','fish','apple','basket'].includes(type)?'<img class="food-art" src="./assets/supplies4/'+type+'.webp" alt="" draggable="false">':piece(type);
const token=(type,cls='')=>`<span class="mm-piece ${cls}">${edible(type)}</span>`;
const button=(key,text)=>`<button type="button" class="mm-submit" data-act="${key}">${text}<span aria-hidden="true"> →</span></button>`;
const counter=(n,label='')=>`<span class="mm-counter">${n}${label?' '+label:''}</span>`;
const meter=(value,max)=>`<span class="mm-meter" aria-hidden="true"><i style="width:${100*Math.min(1,value/max)}%"></i></span>`;
const stepper=(name,value,unit)=>`<div class="mm-stepper"><button data-act="down" data-field="${name}" aria-label="Fewer ${unit}">−</button><span><b>${value}</b> ${unit}</span><button data-act="up" data-field="${name}" aria-label="More ${unit}">+</button></div>`;
const peg=(n)=>Array.from({length:n},(_,i)=>`<i style="--i:${i}"></i>`).join('');
function wireMath(kind,ctx) {
  const order=orderFor(kind,ctx), host=ctx.root;
  const o=order, d=ctx.draft||{}, controller=new AbortController();
  const {signal}=controller;
  const model={
    plates:Array.from({length:o.groups},(_,i)=>cap(d.plates?.[i],0,Math.min(144,o.total))),
    tiles:uniq(d.tiles,kind==='pizza'?o.slices:kind==='apple'?o.needed+3:kind==='shop'?o.qty+1:5),
    tray:cap(d.tray,0,16), gifts:cap(d.gifts,0,o.gift||0),
    rows:cap(d.rows||1,1,12), columns:cap(d.columns||1,1,12),
    coins:Array.isArray(d.coins)?d.coins.filter(n=>[1,5,10,25].includes(n)).slice(0,150):[],
    paying:!!d.paying, hand:d.hand==='hour'?'hour':'minute',
    minutes:cap(d.minutes,0,719), batch:Math.max(1,cap(d.batch,1,3)), removing:!!d.removing
  };
  let localMessage='',ready=false,closed=false,winTimer=0,suppressClickUntil=0,drag=null;
  const overlays=new Set();
  let firstThankYou=false;
  const batches=kind==='penguin'||kind==='cookie';
  const peng=kind==='penguin';
  const food=peng?'fish':'cookie';
  let celebrate;
  // Both views use the same order, controls, round draft and assessment.
  function fromStage(act,i,field){
    if(closed||ready)return;
    const button=$(host,`[data-act="${act}"]${Number.isInteger(i)?`[data-i="${i}"]`:''}${field?`[data-field="${field}"]`:''}`);
    if(button&&!button.disabled)adjust(act,i,button,null,true);
  }
  function publish() {ctx.save({...model,plates:[...model.plates],tiles:[...model.tiles],coins:[...model.coins]});}
  function select(i) {
    if(model.tiles.includes(i)) model.tiles=model.tiles.filter(x=>x!==i); else model.tiles.push(i);
  }
  function pos(el) {return el?.getBoundingClientRect();}
  function fly(type, start, destination) {
    if(!start||!destination||!Element.prototype.animate||document.body.classList.contains('reduced-motion')||document.documentElement.dataset.motion==='reduced'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const target=destination.getBoundingClientRect(),startX=start.left+start.width/2-17,startY=start.top+start.height/2-17,
      x=target.left+target.width/2-startX-17,y=target.top+target.height/2-startY-17;
    const el=document.createElement('span');el.className='mm-fly';el.style.left=startX+'px';el.style.top=startY+'px';el.innerHTML=edible(type);el.ariaHidden='true';document.body.append(el);overlays.add(el);
    const motion=el.animate([{transform:'translate(0,0) rotate(-15deg) scale(.8)',opacity:.6},{offset:.54,transform:`translate(${x*.52}px,${y*.52-30}px) rotate(10deg) scale(1.2)`,opacity:1},{transform:`translate(${x}px,${y}px) rotate(0) scale(.65)`,opacity:1}],{duration:350,easing:'ease-out'});
    motion.onfinish=()=>{el.remove();overlays.delete(el);};
  }
  function groupScene() {
    const qty=sum(model.plates), word=peng?'fish':'cookies';
    const stages=model.plates.map((n,i)=>{
      const name=peng?['Pipkin','Waddle','Pebble','Frost','Splash','Skipper','Icecap','Puddle','Flip','Snow','Moss','Pico'][i]:friends[i];
      return `<button class="mm-guest" data-act="feed" data-i="${i}" aria-label="${model.removing?'Return from':'Give to'} ${name}, ${n} ${word}" ${ready?'disabled':''}><span class="mm-animal ${n===o.each?'mm-pleased':''}"><img src="./assets/pets4/${peng?'penguin':['puppy','rabbit','fox','kitten','panda','dino'][i%6]}${n===o.each?'-happy':''}.webp" alt="" draggable="false"></span><span class="mm-plate">${peg(Math.min(n,16))}</span><span class="mm-name">${name} <b>${n}</b></span></button>`;
    }).join('');
    return `<div class="mm-room ${peng?'mm-polar':'mm-bakery'}"><div class="mm-groupstage" style="--slots:${Math.min(3,o.groups)}">${stages}</div></div>
    <div class="mm-tools"><div class="mm-source" role="img" aria-label="Drag ${word} to a plate, or tap a customer" data-source="food">${token(food)}<div><b>${peng?o.total-qty:qty} ${!peng&&qty===1?'cookie':word}</b><small>${peng?'in the bucket':'on the plates'}</small></div></div>
    <div class="mm-switch">${action('give','Give',`aria-pressed="${!model.removing}"`)}${action('return','Return',`aria-pressed="${model.removing}"`)}</div>
    ${o.each>=6? action('batch','Move '+model.batch+' at a time','aria-label="Change number per tap"'):''}</div>
    <p class="mm-instruction">Tap a ${peng?'penguin':'customer'} or drag from the ${peng?'bucket':'bakery tray'} to a plate.</p>`;
  }
  function orchard() {
    const apples=Array.from({length:o.needed+3},(_,i)=>{
      const col=i%5,row=Math.floor(i/5);
      return `<button type="button" class="mm-fruit ${model.tiles.includes(i)?'mm-picked':''}" style="--x:${19+col*14+Math.sin(i*45)*2}%;--y:${17+row*12+Math.cos(col)*3}%" data-act="pick" data-i="${i}" data-source="apple" aria-label="Pick apple ${i+1}" ${model.tiles.includes(i)?'disabled':''}>${edible('apple')}</button>`;
    }).join('');
    return `<div class="mm-room mm-orchard"><div class="mm-tree">${orchardTree()}${apples}</div><div class="mm-harvest" data-drop="apple">${edible('basket')}<b>${o.start+model.tiles.length-model.gifts} in basket</b></div></div>
    <div class="mm-tools">${counter(model.tiles.length,'picked')}${action('undo','Put one back',model.tiles.length?'':'disabled')}${o.gift?`${action('gift','Share with Owl',model.gifts>=o.gift||model.tiles.length-model.gifts<1?'disabled':'')}<span>${model.gifts} / ${o.gift} shared</span>`:''}</div>`;
  }
  function pizza() {
    return `<div class="mm-room mm-kitchen kitchen-pizza"><button type="button" data-chef="topping" class="topping-pot" aria-label="Drag tomatoes to a slice or tap a slice"><img src="./assets/island5/tomato.svg" alt="" draggable="false">Tomatoes</button><div class="mm-pizzaboard">${pizzaWheel(o.slices,model.tiles)}</div></div><div class="mm-tools">${counter(model.tiles.length+' / '+o.slices,'slices topped')}<span>Order <strong>${o.num}/${o.den}</strong> tomato</span></div>`;
  }
  function garden() {
    const rows=model.rows,cols=model.columns;
    return `<div class="mm-room mm-garden"><div class="mm-bed" style="--cols:${cols}">${Array.from({length:rows*cols},()=>token('bulb')).join('')}</div></div><div class="mm-tools">${stepper('rows',rows,'rows')}${stepper('columns',cols,'flowers across')}</div>`;
  }
  function boxes() {
    return `<div class="mm-room mm-boxroom"><div class="mm-boxgrid">${Array.from({length:model.tray},(_,i)=>`<div class="mm-crate">${piece('crate')}<b>${o.each}</b></div>`).join('')}</div></div><div class="mm-tools"><div>${counter(model.tray,'crates')} ${counter(Math.max(0,o.stock-model.tray*o.each),'loose parcels')}</div>${action('pack','Pack a full crate')}${action('unpack','Unpack last',model.tray?'':'disabled')}</div>`;
  }
  function market() {
    const items=Array.from({length:o.qty+1},(_,i)=>{const name=i===0?'bread':'pear',done=model.tiles.includes(i);
      return `<button data-grocery="true" class="mm-product ${done?'mm-scanned':''}" data-act="scan" data-i="${i}" ${done?'disabled':''}>${piece(name)}<b>${name==='bread'?'Loaf':'Pear'} · ${i===0?o.bread:o.pear}¢</b><small>${done?'Scanned':'Tap to scan'}</small></button>`;
    }).join('');
    return `<div class="mm-room mm-kitchen mm-market"><div class="mm-belt">${items}</div><span class="market-scanner" data-scanner>Scan here</span></div>${o.discount?`<p class="mm-instruction">Coupon · ${o.discount}¢ off the bill</p>`:''}
    <div class="mm-tools">${model.paying?`<div class="mm-spread">${counter(sum(model.coins),o.grade===1?'¢ paid':'¢ change')}<span>Bill <b>${o.cost}¢</b>${o.grade===1?'':' · Paid <b>'+o.tender+'¢</b>'}</span></div><div class="mm-coinrow">${[1,5,10,25].map(n=>action('coin',n+'¢',`data-i="${n}"`)).join('')}${action('takeCoin','Undo coin',model.coins.length?'':'disabled')}</div>`:counter(model.tiles.length+' / '+(o.qty+1),'scanned')}</div>`;
  }
  function construction(){
    const bridge=kind==='bridge', total=model.tiles.reduce((n,i)=>n+o.pieces[i],0);
    return `<div class="mm-room ${bridge?'mm-river':'mm-space'}"><div class="mm-scenery">${backdrop(bridge?'garden':'rocket')}</div>${bridge?'<div class="mm-channel"></div>':'<div class="mm-ship">'+piece('rocket')+'</div>'}<div class="mm-span">${model.tiles.map(i=>`<button data-act="part" data-i="${i}" style="flex:0 0 ${o.pieces[i]*100/o.goal}%" aria-label="Remove ${o.pieces[i]}">${o.pieces[i]}</button>`).join('')}</div></div>
    <div class="mm-tools">${counter(total+' / '+o.goal,bridge?'meters':'power')}${meter(total,o.goal)}</div>
    <div class="mm-parts">${o.pieces.map((v,i)=>`<button type="button" data-act="part" data-i="${i}" aria-pressed="${model.tiles.includes(i)}" aria-label="${model.tiles.includes(i)?'Remove':'Place'} ${v}-unit ${bridge?'plank':'cell'}">${piece(bridge?'plank':'fuel')}<b>${v}</b></button>`).join('')}</div>`;
  }
  function station(){
    return `<div class="mm-room mm-clockroom"><button class="mm-dial" data-dial="true" aria-label="Use hour and minute controls below the clock">${clockFace(model.minutes)}</button></div>
    <div class="mm-tools">${action('hour','Hour hand',`aria-pressed="${model.hand==='hour'}"`)}${action('minute','Minute hand',`aria-pressed="${model.hand==='minute'}"`)}${action('backtick','−','aria-label="Move hand back"')}${action('tick','+','aria-label="Move hand forward"')}${counter(clockTime(model.minutes))}</div>
    <p class="mm-instruction">Select a hand, then tap or drag it around the clock. You can also use − and +.</p>`;
  }
  function draw(focus,change) {
    const body=batches?groupScene():kind==='apple'?orchard():kind==='pizza'?pizza():kind==='array'?garden():kind==='boxes'?boxes():kind==='shop'?market():kind==='clock'?station():construction();
    const labels={cookie:'Ring the bell',penguin:'Serve lunch',apple:'Deliver basket',pizza:'Bake and serve',shop:model.paying?(o.grade===1?'Pay the bill':'Return change'):'Open till',array:'Plant the garden',boxes:'Ship the crates',bridge:'Open the crossing',rocket:'Launch ferry',clock:'Call the train'};
    host.innerHTML=`<section class="math-mission" data-math="${kind}"><p class="mm-prompt">${o.prompt}</p>${body}
    <div class="mm-bottom">${button('check',labels[kind])}${action('reset','Start again')}</div><p class="mm-message" role="status">${localMessage}</p></section>`;
    if(focus){ const target=$(host,focus); if(target&&!target.disabled)target.focus({preventScroll:true}); }
    ctx.stage?.draw(s=>{
      celebrate=mathStage(s,o,model,fromStage,setAngle,labels[kind],change,localMessage);
    });
  }
  function fail(text){
    localMessage=text;
    const scene=$(host,'.mm-room');scene?.classList.remove('mm-retry');
    if(scene){void scene.offsetWidth;scene.classList.add('mm-retry');}
    if(!document.querySelector('#response'))$(host,'.mm-message').textContent=text;
    ctx.mistake(text);
  }
  function win(){
    if(ready)return;
    ready=true;
    if(kind==='pizza')ctx.sound('pizza-reward');
    $(host,'.math-mission').classList.add('mm-celebrate');
    $(host,'.mm-message').textContent=o.explanation;
    celebrate?.();
    winTimer=setTimeout(()=>{if(!closed)ctx.complete(o.explanation)},450);
  }
  function check(){
    if(batches){
      return model.plates.every(n=>n===o.each)?win():fail(peng?(sum(model.plates)===o.total?'All the fish are out. Compare the plates and move a fish from a larger share.':'There are still fish in the bucket. Give every penguin the same share.'):'Check each plate against the order. Add or return cookies, then ring again.');
    }
    if(kind==='apple')return model.tiles.length===o.needed&&model.gifts===o.gift?win():fail(model.gifts<o.gift?'Owl is waiting for the promised apples.':'Check how many apples the picnic basket needs.');
    if(kind==='pizza')return model.tiles.length===o.covered?win():fail('Look at the whole pizza. Is the covered part the fraction Pip asked for?');
    if(kind==='array')return model.rows===o.groups&&model.columns===o.each?win():fail('Check both directions: count the rows, then count across one row.');
    if(kind==='boxes')return model.tray===o.groups?win():fail('Look at the loose parcels. Can you fill one more crate?');
    if(kind==='shop'){
      if(!model.paying){
        if(model.tiles.length<o.qty+1)return fail('Scan each item on the counter first.');
        model.paying=true; publish(); draw(); ctx.sound('tap'); return;
      }
      return sum(model.coins)===o.due?win():fail(o.grade===1?'Check the value of the coins against the bill.':'Add the bill to the change. It should match the money Pip paid.');
    }
    if(kind==='clock')return model.minutes===o.time?win():fail('Look at each hand. Check the hour, then the minutes.');
    return model.tiles.reduce((n,i)=>n+o.pieces[i],0)===o.goal?win():fail('Compare your total with the goal. Try switching one piece.');
  }
  function adjust(act,i,el,sourceOverride,inWorld=false) {
    if(ready||closed)return;
    if(act==='check'){check();return}
    const keyboard=document.activeElement===el && el.matches(':focus-visible');
    const focus=keyboard?`[data-act="${act}"]${Number.isInteger(i)?`[data-i="${i}"]`:''}`:'';
    const before=sourceOverride||pos(el);
    let origin=before, to='', item='', feedback='';
    if(act==='reset'){
      model.tiles=[];model.plates.fill(0);model.tray=0;model.gifts=0;model.rows=1;model.columns=1;model.coins=[];model.paying=false;model.minutes=0;model.removing=false;model.batch=1;
    }else if(act==='give'||act==='return'){model.removing=act==='return';}
    else if(act==='batch'){model.batch=model.batch===1?3:1;}
    else if(act==='feed'){
      const n=model.plates[i],left=o.total-sum(model.plates);
      if(model.removing){
        if(!n){feedback='This plate is empty.';} else {model.plates[i]-=Math.min(n,model.batch);to='[data-source="food"]';item=food;}
      }else{
        const add=peng?Math.min(model.batch,left):Math.min(model.batch,Math.max(0,o.each+3-n));
        if(add<=0){feedback=peng?'The bucket is empty. Return fish from a plate to share again.':'This plate is full. Try another friend.';}
        else{model.plates[i]+=add;origin=sourceOverride||pos($(host,'[data-source="food"]'));to=`[data-act="feed"][data-i="${i}"] .mm-plate`;item=food;}
      }
    }else if(act==='pick'){
      if(!model.tiles.includes(i)){model.tiles.push(i);to='[data-drop="apple"]';item='apple';}
    }else if(act==='undo'){model.tiles.pop();model.gifts=Math.min(model.gifts,model.tiles.length);}
    else if(act==='gift'){model.gifts=Math.min(o.gift,model.tiles.length,model.gifts+1);}
    else if(act==='slice'||act==='part'){select(i);}
    else if(act==='up'||act==='down'){
      const key=el.dataset.field,max=12;model[key]=cap(model[key]+(act==='up'?1:-1),1,max);
    }else if(act==='pack'){
      if((model.tray+1)*o.each<=o.stock)model.tray++;
      else {fail('A full crate needs more parcels than are left. Check the dock and ship the full crates.');return;}
    }else if(act==='unpack'){model.tray=Math.max(0,model.tray-1);}
    else if(act==='scan'){if(!model.tiles.includes(i))model.tiles.push(i);}
    else if(act==='coin'){if(sum(model.coins)<=o.tender+25)model.coins.push(i);}
    else if(act==='takeCoin'){model.coins.pop();}
    else if(act==='hour'||act==='minute')model.hand=act;
    else if(act==='tick'||act==='backtick')model.minutes=(model.minutes+720+(act==='tick'?1:-1)*(model.hand==='hour'?60:o.step))%720;
    else return;
    localMessage=feedback;
    ctx.sound(act==='slice'?(model.tiles.includes(i)?'pizza-place':'tap'):['pick','feed','scan','coin'].includes(act)?'collect':['part','pack'].includes(act)?'build':'tap');
    publish();draw(focus,{act,i,field:el.dataset.field});
    if(to&&!inWorld)fly(item,origin,$(host,to));
    if(act==='feed'&&!model.removing&&model.plates[i]===o.each&&!firstThankYou){
      firstThankYou=true;
      const guest=$(host,`[data-act="feed"][data-i="${i}"]`);guest?.classList.add('mm-thanks');
      if(!peng)ctx.say('My plate has '+o.each+'! Thank you, chef!');
    }
  }
  function placeHand(ev,rect){
    const x=ev.clientX-(rect.left+rect.width/2),y=ev.clientY-(rect.top+rect.height/2);
    const deg=(Math.atan2(x,-y)*180/Math.PI+360)%360;
    setAngle(deg);
  }
  function setAngle(deg){
    if(ready||closed)return;
    model.minutes=model.hand==='hour'?(Math.round(deg/30)%12)*60+model.minutes%60:Math.floor(model.minutes/60)*60+(Math.round(deg/6/o.step)*o.step)%60;
    publish();draw();
  }
  function onPointerDown(ev) {
    if(ready||drag||ev.button!==0)return;
    const el=ev.target.closest('[data-source],[data-dial]');
    if(!el||el.disabled)return;
    el.setPointerCapture?.(ev.pointerId);drag={id:ev.pointerId,el,rect:pos(el),x:ev.clientX,y:ev.clientY,moved:false,ghost:null};
  }
  function onPointerMove(ev) {
    if(!drag||drag.id!==ev.pointerId)return;
    const g=drag;
    if(!g.moved&&Math.hypot(ev.clientX-g.x,ev.clientY-g.y)<8)return;
    g.moved=true;
    if(g.el.dataset.dial)return;
    if(!g.ghost){g.ghost=document.createElement('span');g.ghost.className='mm-fly mm-dragghost';g.ghost.innerHTML=edible(g.el.dataset.source==='apple'?'apple':food);g.ghost.ariaHidden='true';document.body.append(g.ghost);}
    g.ghost.style.left=ev.clientX-17+'px';g.ghost.style.top=ev.clientY-17+'px';
  }
  function endPointer(ev) {
    if(!drag||ev.pointerId!==drag.id)return;
    const g=drag;drag=null;g.ghost?.remove();
    if(ev.type==='pointercancel')return;
    if(g.el.dataset.dial){placeHand(ev,g.rect);suppressClickUntil=performance.now()+350;return;}
    if(!g.moved)return;
    suppressClickUntil=performance.now()+350;
    const target=document.elementFromPoint(ev.clientX,ev.clientY);
    if(g.el.dataset.source==='food'){
      const plate=target?.closest('[data-act="feed"]');
      if(plate&&host.contains(plate)){model.removing=false;adjust('feed',Number(plate.dataset.i),plate,g.rect);}
    }else if(target?.closest('[data-drop="apple"]'))adjust('pick',Number(g.el.dataset.i),g.el,g.rect);
  }
  const detach=dragTo(host,{source:'[data-chef],[data-grocery]',target:'[data-act="slice"],[data-scanner]',
    eligible:()=>!ready,
    pickup:src=>{if(src.hasAttribute('data-chef'))ctx.sound('pizza-pickup')},
    accept:(src,t)=>src.hasAttribute('data-chef')?t.dataset.act==='slice':t.hasAttribute('data-scanner'),
    drop:(src,t)=>{if(ready)return;if(src.hasAttribute('data-chef')){if(!model.tiles.includes(+t.dataset.i))adjust('slice',+t.dataset.i,t)}
      else adjust('scan',+src.dataset.i,src)}
  });
  host.addEventListener('click',ev=>{
    if(ev.target.closest('[data-chef]')){localMessage='Drag tomatoes onto a slice, or tap the slice you want to top.';$(host,'.mm-message').textContent=localMessage;return}
    if(performance.now()<suppressClickUntil)return;
    const el=ev.target.closest('[data-act]');if(el&&host.contains(el)&&!el.disabled)adjust(el.dataset.act,el.hasAttribute('data-i')?Number(el.dataset.i):null,el);
  },{signal});
  host.addEventListener('keydown',ev=>{
    const el=ev.target.closest('.mm-wedge');
    if(el&&(ev.key===' '||ev.key==='Enter')){ev.preventDefault();adjust('slice',Number(el.dataset.i),el);}
  },{signal});
  host.addEventListener('pointerdown',onPointerDown,{signal});
  window.addEventListener('pointermove',onPointerMove,{signal});window.addEventListener('pointerup',endPointer,{signal});window.addEventListener('pointercancel',endPointer,{signal});
  let hintStep=0;
  ctx.hint(()=>o.hints[Math.min(hintStep++,o.hints.length-1)]);
  draw();
  ctx.say(o.prompt);
  return ()=>{closed=true;detach();clearTimeout(winTimer);controller.abort();drag?.ghost?.remove();overlays.forEach(el=>el.remove());};
}
export const mathGames = Object.fromEntries(kinds.map(k=>[k,ctx=>wireMath(k,ctx)]));
