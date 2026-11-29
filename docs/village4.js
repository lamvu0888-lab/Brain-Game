import {layoutSnapshot,restoreLayout} from './village4-model.js';
import {parkPlay} from './park5.js';
import {dragTo} from './touch5.js';
import { renderFishing } from './fishing4.js';
import { missions } from './catalog.js';
import { escapeText as esc } from './icons.js';
import { petImage, itemImage, ensurePetState } from './pet-catalog.js';
import { structures, districts, furnishings, ensureTown, owns, placePiece, clearPlot, buyStructure, buyDistrict, upgradePrice, upgradeBuilding, buildLevel, buyFurniture, furnitureOwned, putFurniture, nodes, walkPath } from './village4-model.js';
export { resetVillageLayout, resetVillage4 } from './village4-model.js';

const base='./assets/village4/';
const pic=id=>base+id+'.webp';
const srcImage=(url,attrs='')=>'<img src="'+url+'" alt="" draggable="false" '+attrs+'>';
const picture=(id,attrs='')=>srcImage(pic(id),attrs);
const button=(action,label,extra='')=>'<button type="button" data-vt="'+action+'" '+extra+'>'+label+'</button>';
const places={
 orchard:{name:'Hill cottages',xy:[16,15],room:'sunroom',guide:'keeper',line:'Welcome home! The apple trees along the hill are full of clues.'},
 castle:{name:'Harbor library',xy:[52,17],room:'library',guide:'keeper',line:'A book can take us miles from our front door. Which shelf shall we visit?'},
 greenhouse:{name:'Glasshouse lab',xy:[84,17],room:'glasshouse',guide:'botanist',line:'I set out two trays of seedlings. Let’s see what they need to grow.'},
 bakery:{name:'Sunrise bakery',xy:[24,40],room:'oven',guide:'baker',line:'Our oven is warm! Will you help me prepare the next order?'},
 market:{name:'Pawprint market',xy:[79,39],room:'shop',guide:'baker',line:'The shelves are stocked. You can preview a treat or help at the market till.'},
 harbor:{name:'Penguin pier',xy:[26,67],room:'dock',guide:'keeper',line:'The ferry brought a basket of fish. Our penguin friends are waiting!'},
 workshop:{name:'Play park',xy:[74,68],room:'park',guide:'botanist',line:'Bring your companion to the playground or join the inventors in their workshop.'}
};
const townArt={shop:'./assets/pets4/shop.webp',dock:pic('beach'),park:pic('meadow')};
const direct=(id,title)=>'<button type="button" data-vt="'+id+'">'+esc(title)+'</button>';
const placeExtra={
 orchard:[['room','Come inside your home'],['grounds','Visit your land']],castle:[['books','Open the story shelf']],greenhouse:[],bakery:[],
 market:[['petshop','Pet supplies'],['fashion','Pet fashion']],harbor:[['fish','Go fishing']],workshop:[['playground','Play with your pet'],['golf','Mini golf'],['studio','Art studio']]
};
const meadowSites=[[18,24],[36,18],[54,20],[74,18],[24,39],[40,37],[64,31],[83,34],[15,54],[31,57],[60,50],[78,51],[21,68],[41,69],[63,66],[83,65]];
const moreSites=[[18,34],[35,30],[58,28],[76,35],[23,52],[39,48],[62,46],[83,53],[17,70],[35,72],[61,67],[77,70]];
const roomSites=[[17,77],[39,84],[63,80],[83,76]];
const pointStyle=(x,y)=>'left:'+x+'%;top:'+y+'%';
function pieceArt(key,p){if(key==='cottage')return ['treehouse','lighthouse'].includes(p.house)?p.house:'cottage';return structures[key]?.art||'sign';}
function pieceName(key,p){return key==='cottage'&&p.house==='lighthouse'?'Lighthouse':key==='cottage'&&p.house==='treehouse'?'Treehouse':structures[key]?.label||'Empty meadow';}
const lower=name=>name.toLocaleLowerCase('en');
const stars=n=>n+' star'+(n===1?'':'s');
const measure=(a,b)=>Math.hypot((a[0]-b[0])*1.5,a[1]-b[1]);
function pathSample(path,distances,amount) {
 let i=0;while(i<distances.length-1&&amount>distances[i])amount-=distances[i++];
 const a=path[i],b=path[i+1]||a,u=distances[i]?Math.min(1,amount/distances[i]):1;
 return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
}
export function renderVillage4(root,p,api,{mode='play'}={}) {
 const t=ensureTown(p);let scene=mode==='world'?'grounds':'map',place='bakery',editing=false,palette='pieces',selected='cottage',focusLot=null,zoom=1,showDirectory=false,wholeMap=false;
 let fishingCleanup;
 let undoLayout=null,turning=false;
 let roomEditing=false,roomPiece='chair',sitting=false,status='',fromHome=false,last=[...nodes.south],frame=0,disposed=false,pan=null,ignoreTap=false;
 const calm=()=>Boolean(p.reducedMotion||window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const $=s=>root.querySelector(s);
 const save=()=>api.save?.();
 const say=text=>{status=text;const out=$('.vt-status');if(out)out.textContent=text;api.say?.(text);};
 const coin=()=>api.sound?.('build');
 const pet=()=>srcImage(petImage(p.pet,sitting?'happy':'idle'));
 const balance=()=>'<span class="vt-balance" aria-label="'+esc(stars(p.stars))+'">★ '+esc(p.stars)+'</span>';
 const logText=txt=>'<p class="vt-status" role="status">'+esc(status||txt)+'</p>';
 const navBack=()=>button('town','‹ Town square','class="vt-back"');
 const header=(title,actions)=>'<header class="vt-context"><h2>'+esc(title)+'</h2><div>'+actions+'</div></header>';
 const abs=(el,point)=>{el.style.left=point[0]+'%';el.style.top=point[1]+'%';};
 const mount=html=>{cancelAnimationFrame(frame);root.innerHTML='<section class="vt'+(calm()?' vt-still':'')+'">'+html+'</section>';};
 const gameButton=id=>missions[id]?'<button type="button" data-game="'+id+'">'+esc(missions[id].title)+'</button>':'';
 function jump(next){fishingCleanup?.();fishingCleanup=null;scene=next;status='';focusLot=null;showDirectory=false;roomEditing=false;sitting=false;pan=null;render();}
 function openPlace(key){
  if(!Object.hasOwn(places,key))return;
  place=key;jump('interior');api.say?.(places[key].line);api.sound?.('door');
 }
 function travel(target,arrive){
  const hero=$('.vt-explorer'),friend=$('.vt-follower');if(!hero||!friend)return;
  cancelAnimationFrame(frame);
  const path=walkPath(last,target),distances=path.slice(1).map((b,i)=>measure(path[i],b));
  const total=distances.reduce((a,b)=>a+b,0),duration=calm()?0:Math.min(1350,Math.max(180,total*25)),start=performance.now();
  const frameEl=$('.vt-viewport'),stage=$('.vt-stage');
  hero.classList.add('vt-walking');friend.classList.add('vt-walking');if(!calm())friend.querySelector('img').src=petImage(p.pet,'run');
  const navigate=now=>{
   if(disposed||!hero.isConnected)return;
   const u=duration?Math.min(1,(now-start)/duration):1,amount=total*u*u*(3-2*u),pos=pathSample(path,distances,amount);
   if(Math.abs(pos[0]-last[0])>.01)hero.style.setProperty('--face',pos[0]>last[0]?1:-1);
   last=pos;abs(hero,pos);
   const tail=pathSample(path,distances,Math.max(0,amount-2.8));abs(friend,[tail[0]-1.5,tail[1]+1.2]);
   if(frameEl&&stage&&stage.clientWidth>frameEl.clientWidth+1){
    const left=pos[0]*stage.clientWidth/100-frameEl.scrollLeft;
    const top=pos[1]*stage.clientHeight/100-frameEl.scrollTop;
    if(left<50||left>frameEl.clientWidth-50)frameEl.scrollLeft+=left-frameEl.clientWidth/2;
    if(top<40||top>frameEl.clientHeight-40)frameEl.scrollTop+=top-frameEl.clientHeight/2;
   }
   if(u<1)frame=requestAnimationFrame(navigate);
   else{hero.classList.remove('vt-walking');friend.classList.remove('vt-walking');friend.querySelector('img').src=petImage(p.pet);arrive?.();}
  };frame=requestAnimationFrame(navigate);
 }
 function renderMap(){
  const exp=['scout','ranger','cartographer'].includes(p.explorer)?p.explorer:'scout';
  const stops=Object.entries(places).map(([id,v])=>'<button data-place="'+id+'" class="vt-pin" aria-label="Visit '+v.name+'" style="'+pointStyle(...v.xy)+'"><span>'+v.name+'</span></button>').join('');
  const environment=picture('sailboat','class="vt-boat"')+picture('gull','class="vt-gull"')+picture('butterfly','class="vt-butterfly"')+'<i class="vt-sparkle"></i>';
  mount('<div class="vt-map-wrap '+(t.night?'vt-night':'')+'"><div class="vt-viewport '+(wholeMap?'vt-whole':'')+'"><div class="vt-stage">'+picture('harbortown','class="vt-background" fetchpriority="high"')+'<div class="vt-twilight"></div>'+environment+stops+'<button type="button" data-vt="villager" class="vt-town-guide" aria-label="Talk to the village gardener">'+picture('botanist')+'</button><div class="vt-explorer" aria-hidden="true">'+srcImage('./assets/arrival4/'+exp+'-walk.webp')+'</div><button type="button" class="vt-follower" data-vt="meet" aria-label="Talk to '+esc(p.petName)+'">'+pet()+'</button></div></div><div class="vt-map-tools">'+button('fit',wholeMap?'Close up':'Whole map','class="vt-fit-control" aria-pressed="'+wholeMap+'"')+button('night',t.night?'Day':'Night','aria-label="Switch to '+(t.night?'day':'night')+'"')+button('zoom-out','−','aria-label="Zoom out"'+(zoom<=1?' disabled':''))+button('zoom-in','+','aria-label="Zoom in"'+(zoom>=2?' disabled':''))+'</div></div><div class="vt-mat">'+logText('Tap a building to visit or a path to walk with '+p.petName+'.')+'<div class="vt-actions">'+button('grounds','My land')+button('directory','Places','aria-expanded="'+showDirectory+'"')+'</div></div>'+(showDirectory?'<nav class="vt-dir" aria-label="Fast travel">'+Object.entries(places).map(([id,v])=>'<button data-direct="'+id+'">'+v.name+'</button>').join('')+'</nav>':''));
  abs($('.vt-explorer'),last);abs($('.vt-follower'),[last[0]-3,last[1]+1.5]);applyZoom(false);
 }
 function applyZoom(center=true){
  const stage=$('.vt-stage'),port=$('.vt-viewport');if(!stage||!port)return;
  stage.style.setProperty('--vt-zoom',zoom);
  const left=last[0]*stage.offsetWidth/100-port.clientWidth/2,top=last[1]*stage.offsetHeight/100-port.clientHeight/2;
  port.scrollTo({left,top,behavior:center&&!calm()?'smooth':'auto'});
 }
 function renderInterior(){
  const dst=places[place],sceneArt=townArt[dst.room]||pic(dst.room);
  const games=Object.entries(missions).filter(([,m])=>m.place===place).map(([id])=>gameButton(id)).join('');
  mount(header(dst.name,navBack())+'<div class="vt-interior">'+srcImage(sceneArt,'class="vt-interior-art"')+picture(dst.guide,'class="vt-guide"')+'<button class="vt-dialogue" data-vt="hear">'+esc(dst.line)+'</button></div><div class="vt-room-choices">'+placeExtra[place].map(v=>direct(...v)).join('')+games+'</div>');
 }
 function editLayout(change,success,error){
  const before=layoutSnapshot(p),ok=change();if(ok)undoLayout=before;changed(ok,success,error)
 }
 function renderGrounds(){
  const district=districts[t.district],sites=t.district==='meadow'?meadowSites:moreSites;
  const lotButtons=sites.slice(0,district.count).map((pos,i)=>{
   const lot=district.start+i,raw=t.lots[lot],key=Object.hasOwn(structures,raw)?raw:null,level=key?buildLevel(p,key):1;
   const bare=!key;const title=pieceName(key,p);
   return '<button type="button" class="vt-lot '+(bare?'vt-empty':'vt-built')+'" data-lot="'+lot+'" aria-label="Plot '+(lot+1)+', '+esc(title)+'" style="'+pointStyle(...pos)+';--level:'+level+';--facing:'+(t.facing?.['lot'+lot]?-1:1)+';z-index:'+Math.round(pos[1])+'">'+(key?picture(pieceArt(key,p))+ (level>1?'<span class="vt-upgraded">'+(level===3?'III':'II')+'</span>':''):'<span class="vt-spot">+</span>')+'</button>';
  }).join('');
  let tools=button('edit',editing?'Finish building':'Build &amp; decorate','aria-pressed="'+editing+'"')+button('room','Inside my home')+button('lands','Districts');
  let panel='';
  if(editing){
   const tabs=button('rotate',turning?'Choose a building':'Turn building','aria-pressed="'+turning+'"')+button('undo-layout','Undo placement',undoLayout?'':'disabled')+button('pieces','My pieces','aria-pressed="'+(palette==='pieces')+'"')+button('shop','Builder’s shop','aria-pressed="'+(palette==='shop')+'"')+button('remove','Put away','aria-pressed="'+(selected==='remove')+'"');
   const cards=Object.entries(structures).filter(([k,v])=>palette==='shop'?v.price>0&&!owns(p,k):owns(p,k)).map(([k,v])=>pieceButton(k,pieceName(k,p),pic(pieceArt(k,p)),palette==='shop'?'buy':'piece',palette==='shop'?stars(v.price):'')).join('');
   panel='<div class="vt-build-tools"><div class="vt-actions">'+tabs+'</div><div class="vt-carousel">'+(cards||'<p>You own every piece in this shop.</p>')+'</div></div>';
  }
  mount(header(district.label,navBack()+balance())+'<div class="vt-grounds-window"><div class="vt-grounds '+(editing?'vt-building':'')+'">'+picture(t.district,'class="vt-background"')+lotButtons+'</div></div><div class="vt-mat">'+logText(editing?'Choose a piece and tap a glowing spot.':'Tap your home or a building to visit.')+'<div class="vt-actions">'+tools+'</div></div>'+panel);
 }
 function pieceButton(key,label,art,data,detail){
  return '<button type="button" data-'+data+'="'+key+'" class="vt-inventory" '+(data==='piece'?'aria-pressed="'+(selected===key)+'"':data==='furnish'?'aria-pressed="'+(roomPiece===key)+'"':'')+'>'+srcImage(art)+'<b>'+esc(label)+'</b>'+(detail?'<small>'+esc(detail)+'</small>':'')+'</button>';
 }
 function renderDistricts(){
  mount(header('Village districts',button('grounds','‹ My land')+balance())+'<div class="vt-districts">'+Object.entries(districts).map(([key,v])=>{
   const available=key==='meadow'||t.expansions.includes(key);
   return '<article>'+picture(key)+'<div><h3>'+v.label+'</h3><p>'+v.count+' building spots</p>'+button(available?'travel-land':'expand',available?'Visit':'Open for '+stars(v.price),'data-id="'+key+'"')+'</div></article>';
  }).join('')+'</div>'+logText('New land adds room to build.'));
 }
 function visitLot(lot){
  const key=t.lots[lot];if(!key||!structures[key]){say('You can build here. Choose Build & decorate.');return;}
  if(key==='cottage'){fromHome=true;jump('room');return;}
  if(structures[key].type==='building'){focusLot=lot;scene='building';status='';render();api.say?.('Welcome to your '+lower(pieceName(key,p))+'!');return;}
  say(key==='bench'?'A quiet seat for you and '+p.petName+'.':pieceName(key,p)+' makes this spot your own.');
 }
 function renderBuilding(){
  const key=t.lots[focusLot],s=structures[key];
  if(!s||s.type!=='building'){jump('grounds');return;}
  const level=buildLevel(p,key),price=upgradePrice(level),which=s.activities.slice(0,level);
  const art=['cookie','pizza','apple','shop'].includes(key)?'oven':['word','story','robot'].includes(key)?'library':key==='penguin'?'dock':'glasshouse';
  mount(header((level===3?'Grand ':level===2?'Village ':'Little ')+lower(s.label),button('grounds','‹ My land')+balance())+'<div class="vt-interior">'+srcImage(townArt[art]||pic(art),'class="vt-interior-art"')+picture(art==='oven'?'baker':art==='glasshouse'?'botanist':'keeper','class="vt-guide"')+'<div class="vt-dialogue">Level '+level+' · '+esc(s.label)+'</div></div><div class="vt-room-choices">'+which.map(gameButton).join('')+(price?button('upgrade','Add '+esc(missions[s.activities[level]]?.title||'a workbench')+' · '+stars(price),'data-level="'+level+'"'):'')+'</div>'+logText('Choose a workbench to begin.'));
 }
 function renderRoom(){
  const owned=ensurePetState(p).owned;
  const slots=roomSites.map((point,i)=>{
   const key=t.rooms[i],s=furnishings[key],label=s?s.label:'Open spot';
   const art=s?s.item?itemImage(key):pic(s.art):'';
   return '<button data-room-slot="'+i+'" aria-label="'+esc(label)+', spot '+(i+1)+'" class="vt-room-slot '+(s?'':'empty')+'" style="'+pointStyle(...point)+'">'+(s?srcImage(art):'+')+'</button>';
  }).join('');
  let panel='';
  if(roomEditing){
   panel='<div class="vt-carousel">'+Object.entries(furnishings).filter(([k])=>furnitureOwned(p,k,owned)).map(([k,s])=>pieceButton(k,s.label,s.item?itemImage(k):pic(s.art),'furnish','')).join('')+(!furnitureOwned(p,'lamp',owned)?pieceButton('lamp','Floor lamp',pic('lamp'),'buy-room',stars(50)):'')+'</div>';
  }
  const chairSpot=roomSites[Object.keys(t.rooms).find(i=>t.rooms[i]==='chair')];
  const seat=sitting&&chairSpot?' style="'+pointStyle(chairSpot[0],chairSpot[1]-9)+'"':'';
  mount(header('Home sweet home',button(fromHome?'grounds':'town',fromHome?'‹ My land':'‹ Town square')+balance())+'<div class="vt-interior vt-room '+(roomEditing?'vt-furnishing':'')+'">'+picture('sunroom','class="vt-interior-art"')+slots+'<button data-vt="meet" class="vt-house-pet '+(sitting?'vt-seated':'')+'"'+seat+' aria-label="Greet '+esc(p.petName)+'">'+pet()+'</button></div><div class="vt-mat">'+logText(roomEditing?'Choose furniture, then tap its new spot.':'Tap the reading chair to settle in with your companion.')+'<div class="vt-actions">'+button('furnish-mode',roomEditing?'Finish decorating':'Arrange furniture')+(roomEditing?button('undo-layout','Undo placement',undoLayout?'':'disabled')+button('room-store','Put furniture away','aria-pressed="'+(roomPiece==='remove')+'"'):'')+button('petshop','Pet furnishings')+'</div></div>'+panel);
 }
 function render(){
  if(disposed)return;
  if(scene==='map')renderMap();
  else if(scene==='interior')renderInterior();
  else if(scene==='grounds')renderGrounds();
  else if(scene==='lands')renderDistricts();
  else if(scene==='building')renderBuilding();
  else if(scene==='golf'||scene==='studio')fishingCleanup=parkPlay(root,p,scene,{back:()=>openPlace('workshop'),save,sound:k=>api.sound?.(k)});
  else if(scene==='fishing')fishingCleanup=renderFishing(root,p,api,()=>openPlace('harbor'));
  else renderRoom();
 }
 function changed(ok,good,bad){
  status=ok?good:bad;if(ok){save();coin();}render();
 }
 function action(act,el){
  if(act==='town'){jump('map');return;}
  if(act==='golf'||act==='studio'){jump(act);return}
  if(act==='fish'){jump('fishing');return;}
  if(act==='grounds'){editing=false;jump('grounds');return;}
  if(act==='room'){fromHome=scene==='grounds';jump('room');return;}
  if(act==='books'){api.book?.();return;}
  if(['petshop','fashion','playground'].includes(act)){api.pet?.(act==='petshop'?'shop':act);return;}
  if(act==='meet'){say((p.petName||'Your friend')+' is ready for a walk. Shall we visit the bakery?');return;}
  if(act==='hear'){api.say?.(places[place].line);return;}
  if(act==='villager'){say('I’m Fern, the village gardener. Follow the upper path to my glasshouse and we can grow a seed together.');return;}
  if(act==='fit'){wholeMap=!wholeMap;zoom=1;renderMap();return;}
  if(act==='night'){t.night=!t.night;save();renderMap();return;}
  if(act==='zoom-in'||act==='zoom-out'){
   zoom=Math.max(1,Math.min(2,zoom+(act==='zoom-in'?.5:-.5)));applyZoom();
   $('[data-vt="zoom-in"]').disabled=zoom>=2;$('[data-vt="zoom-out"]').disabled=zoom<=1;return;
  }
  if(act==='directory'){showDirectory=!showDirectory;renderMap();return;}
  if(act==='undo-layout'){if(restoreLayout(p,undoLayout)){undoLayout=null;changed(true,'Last layout change undone.','')}return}
  if(act==='rotate'){turning=!turning;status=turning?'Tap a building to face the other way.':'';render();return}
  if(act==='edit'){turning=false;editing=!editing;status='';if(editing){palette='pieces';selected='cottage';}render();return;}
  if(act==='pieces'||act==='shop'){palette=act;selected='cottage';status='';render();return;}
  if(act==='remove'){selected='remove';status='Tap a decoration or building to put it back in your collection.';render();return;}
  if(act==='lands'){jump('lands');return;}
  const id=el.dataset.id;
  if(act==='travel-land'&&Object.hasOwn(districts,id)&&(id==='meadow'||t.expansions.includes(id))){
   t.district=id;save();jump('grounds');return;
  }
  if(act==='expand'&&Object.hasOwn(districts,id)){
   const ok=buyDistrict(p,id);
   if(ok){t.district=id;save();coin();editing=false;jump('grounds');say('Welcome to '+districts[id].label+'!');}
   else say('Save '+stars(districts[id].price)+' to open this district.');
   return;
  }
  if(act==='upgrade'&&focusLot!=null){
   const key=t.lots[focusLot],expected=Number(el.dataset.level);
   changed(upgradeBuilding(p,key,expected),'Your new workbench is ready!','Save '+stars(upgradePrice(expected))+' for this upgrade.');return;
  }
  if(act==='furnish-mode'){roomEditing=!roomEditing;roomPiece='chair';status='';render();return;}
  if(act==='room-store'){roomPiece='remove';status='Tap the furniture you want to put away.';render();}
 }
 function onClick(e){
  if(disposed||ignoreTap)return;
  const el=e.target.closest('button');
  if(el?.disabled)return;
  if(!el){
   const stage=e.target.closest('.vt-stage');if(stage){const r=stage.getBoundingClientRect();travel([(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]);}
   return;
  }
  const d=el.dataset;
  if(d.vt){action(d.vt,el);return;}
  if(d.game&&missions[d.game]){api.play?.(d.game);return;}
  if(d.direct){openPlace(d.direct);return;}
  if(d.place&&Object.hasOwn(places,d.place)){travel(nodes[d.place],()=>openPlace(d.place));return;}
  if(d.piece&&owns(p,d.piece)){
   turning=false;selected=d.piece;status='Tap an empty spot for your '+lower(pieceName(selected,p))+'.';render();return;
  }
  if(d.buy&&Object.hasOwn(structures,d.buy)){
   if(buyStructure(p,d.buy)){selected=d.buy;palette='pieces';changed(true,'Blueprint ready. Choose a spot for your '+lower(pieceName(d.buy,p))+'.','');}
   else say('This blueprint costs '+stars(structures[d.buy].price)+'.');return;
  }
  if(d.lot!=null){
   const lot=Number(d.lot);
   if(!editing){visitLot(lot);return;}
   if(turning){editLayout(()=>{if(!t.lots[lot])return false;t.facing||={};t.facing['lot'+lot]=!t.facing['lot'+lot];return true},'Building turned.','Tap a building to turn it.');return}
   if(selected==='remove'){editLayout(()=>clearPlot(p,lot),'Back in your collection.','Choose a building or decoration. Move your home by choosing it in My pieces.');return;}
   editLayout(()=>placePiece(p,selected,lot),'Placed '+lower(pieceName(selected,p))+'!','That spot is taken. Choose another one.');return;
  }
  if(d.furnish&&Object.hasOwn(furnishings,d.furnish)){roomPiece=d.furnish;status='Tap an open spot for the '+lower(furnishings[roomPiece].label)+'.';render();return;}
  if(d.buyRoom){const ok=buyFurniture(p,d.buyRoom);if(ok)roomPiece=d.buyRoom;changed(ok,'Lamp bought. Choose a spot.','This lamp costs 50 stars.');return;}
  if(d.roomSlot!=null){
   const slot=Number(d.roomSlot),key=t.rooms[slot];
   if(roomEditing){
    if(roomPiece==='remove'){if(key){editLayout(()=>{delete t.rooms[slot];return true},'Back in your furniture collection.','');}return;}
    editLayout(()=>putFurniture(p,roomPiece,slot,ensurePetState(p).owned),'Furniture placed.','Choose an open spot.');return;
   }
   if(key==='bed'||key==='blanket'){api.pet?.('sleep');return;}
   if(key==='jump'||key==='teddy'){api.pet?.('playground');return;}
   if(key==='bowl'){api.pet?.('pet');return;}
   if(key==='lamp'){$('.vt-room').classList.toggle('vt-lamplight');say('A little pool of golden light.');return;}
   if(key==='chair'){sitting=!sitting;render();say(sitting?p.petName+' snuggles up for a story.':'Ready for another walk.');}
  }
 }
 function down(e){
  const port=e.target.closest('.vt-viewport');
  if(!port||port.scrollWidth<=port.clientWidth+1||e.pointerType==='touch'||e.button!==0)return;
  pan={x:e.clientX,y:e.clientY,left:port.scrollLeft,top:port.scrollTop,port,id:e.pointerId,drag:false};
 }
 function move(e){
  if(!pan||e.pointerId!==pan.id)return;
  const dx=e.clientX-pan.x,dy=e.clientY-pan.y;
  if(!pan.drag&&Math.hypot(dx,dy)<6)return;
  if(!pan.drag){pan.drag=true;pan.port.setPointerCapture?.(e.pointerId);}
  pan.port.scrollLeft=pan.left-dx;pan.port.scrollTop=pan.top-dy;
 }
 let resetClick=0;
 function up(){if(pan?.drag){ignoreTap=true;clearTimeout(resetClick);resetClick=setTimeout(()=>{ignoreTap=false;},100);}pan=null;}
 render();
 const gestures=new AbortController();
 let pinch=null;
 function pinchPoints(e){const [a,b]=e.touches;return {distance:Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY),x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}}
 root.addEventListener('touchstart',e=>{
  const port=e.target.closest('.vt-viewport');if(!port||e.touches.length!==2)return;
  if(![...e.touches].every(touch=>port.contains(touch.target)))return;
  e.preventDefault();const mid=pinchPoints(e),stage=port.querySelector('.vt-stage'),r=stage.getBoundingClientRect();
  pinch={port,stage,start:zoom,distance:Math.max(1,mid.distance),x:(mid.x-r.left)/r.width,y:(mid.y-r.top)/r.height}
 },{passive:false,signal:gestures.signal});
 root.addEventListener('touchmove',e=>{
  if(!pinch||e.touches.length!==2)return;e.preventDefault();
  const mid=pinchPoints(e),{port,stage}=pinch,r=port.getBoundingClientRect();
  zoom=Math.max(1,Math.min(2,pinch.start*mid.distance/pinch.distance));
  stage.style.setProperty('--vt-zoom',zoom);port.scrollLeft=pinch.x*stage.offsetWidth-mid.x+r.left;
  port.scrollTop=pinch.y*stage.offsetHeight-mid.y+r.top;
  $('[data-vt="zoom-in"]').disabled=zoom>=2;$('[data-vt="zoom-out"]').disabled=zoom<=1;
 },{passive:false,signal:gestures.signal});
 for(const type of ['touchend','touchcancel'])root.addEventListener(type,()=>{pinch=null},{signal:gestures.signal});
 const detach=dragTo(root,{source:'[data-piece],[data-furnish],.vt-building .vt-built,.vt-furnishing [data-room-slot]:not(.empty)',target:'[data-lot],[data-room-slot]',
  accept:(s,d)=>editing&&d.hasAttribute('data-lot')&&(s.dataset.piece||s.dataset.lot!=null)&&!t.lots[d.dataset.lot]||
    roomEditing&&d.hasAttribute('data-room-slot')&&(s.dataset.furnish||s.dataset.roomSlot!=null)&&!t.rooms[d.dataset.roomSlot],
  drop:(s,d)=>{
    if(d.dataset.lot!=null){
      const before=layoutSnapshot(p),key=s.dataset.piece||t.lots[s.dataset.lot],success=placePiece(p,key,+d.dataset.lot);
      if(success&&s.dataset.lot!=null&&t.lots[s.dataset.lot])clearPlot(p,+s.dataset.lot);
      if(success)undoLayout=before;changed(success,'Placed '+lower(pieceName(key,p))+'!','Try an open spot.')
    }else{
      const key=s.dataset.furnish||t.rooms[s.dataset.roomSlot];
      editLayout(()=>putFurniture(p,key,+d.dataset.roomSlot,ensurePetState(p).owned),'Furniture placed.','Try an open spot.')
    }
  }});
 root.addEventListener('click',onClick);root.addEventListener('pointerdown',down);root.addEventListener('pointermove',move);
 root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);
 return ()=>{disposed=true;gestures.abort();detach();fishingCleanup?.();cancelAnimationFrame(frame);clearTimeout(resetClick);root.removeEventListener('click',onClick);root.removeEventListener('pointerdown',down);root.removeEventListener('pointermove',move);root.removeEventListener('pointerup',up);root.removeEventListener('pointercancel',up);};
}
