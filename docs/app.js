import {mapScene,rewardScene,festival} from './atlas9.js';
import {renderWorld} from './world.js';
import {SAVE_KEY,saveIssue,load,persist,newRound,finishRound,chooseRoute} from './journal.js';
import {renderCommunity} from './community.js';
import {missions,places} from './catalog.js';
import {brandMark,escapeText as esc,icon} from './icons.js';
import {makeAudio} from './audio.js';
import {renderOnboarding} from './onboarding4.js';
import {renderPet4} from './pets4.js';
import {petImage,petItems,creditPetAdventure} from './pet-catalog.js';
import {renderVillage4} from './village4.js';
import {renderDaily4,getDaily,dailySlot,weeklySlot,completeDailyStop} from './daily4.js';
import {chapterImage} from './cinema4-data.js';
import {gameLoaders as games,mathIds} from './mission-registry4.js';
import {renderBookshelf} from './cinema4.js';
import {renderFossilChapter} from './fossil-chapter.js';
import {originalTitles} from './archive.js';
import {parkPlay} from './park5.js';
import {renderFishing} from './fishing4.js';
import {ensureTown} from './village4-model.js';
import './pwa.js';

const requestId=new URLSearchParams(location.hash.slice(1)).get('world')||new URLSearchParams(location.search).get('world');
function inWorld(){
 if(parent===window||!Object.hasOwn(originalTitles,requestId))return false;
 try{return parent.location.origin===location.origin}catch{return false}
}
const embedded=inWorld();
const state=load(),child=()=>state.profiles[state.active];
const silent=()=>embedded&&!(child().sunbeam7?.settings?.audio??(child().soundChoice5==='enabled'));
// A world mute is temporary for this view. Preserve Classic volume preferences.
const audio=makeAudio(()=>silent()?{...child(),sfx:false,voice:false,music:false}:child());
const main=document.querySelector('#screen'),mast=document.querySelector('#mast'),notice=document.querySelector('#notice');
const phoneLayout=window.matchMedia('(max-width:760px)');
const phoneNavigation=document.getElementById('phone-navigation');
let page='play',cleanup,epoch=0,hintProvider,filter='all',pendingUpdate,storageFailed=false;
const subjectLabel={math:'Math',science:'Science',english:'Reading',logic:'Puzzles'};
const covers={bakery:'cookie',harbor:'penguin',orchard:'apple',greenhouse:'apple',castle:'dragon',market:'cookie',workshop:'island'};
const trails=[
 {title:'The island picnic',intro:'Pip is planning lunch for the island. Help prepare the picnic!',end:'The picnic is ready. There is a seat for everyone!',ids:['cookie','penguin','apple','shop','pizza','hunt']},
 {title:'Restore the Moon Ferry',intro:'The night ferry needs a new launch crew. Pip saved a place for you.',end:'The ferry can make its next trip to the stars.',ids:['rocket','space','robot','bridge','clock','circuit']},
 {title:'The woodland festival',intro:'The forest friends are getting ready for a festival. Help the garden bloom.',end:'The forest festival is ready for its first visitors.',ids:['plant','array','hunt','animal','word','story']}
];
function imageFor(key){return key==='island'?'./assets/island.webp':'./assets/postcard-'+key+'.webp'}
let syncing=false,refreshQueued=false,calendarDay='',calendarTimer;
function refreshCalendar(){
 if(!['play','daily'].includes(page)||document.hidden)return;
 if(calendarDay!==new Date().toDateString()){page==='daily'?dailyPage():home();return;}
 const midnight=new Date();midnight.setHours(24,0,0,50);clearTimeout(calendarTimer);
 calendarTimer=setTimeout(refreshCalendar,Math.max(100,midnight.getTime()-Date.now()));
}
document.addEventListener('visibilitychange',refreshCalendar);
function syncFromStorage(){
 if(refreshQueued)return;refreshQueued=true;
 queueMicrotask(()=>{
   refreshQueued=false;const latest=load();
   if(latest.writeId===state.writeId)return;
   syncing=true;
   try{Object.assign(state,latest);home()}finally{syncing=false}
   notice.textContent='Your latest saved progress is ready here.';
   setTimeout(()=>{if(notice.textContent==='Your latest saved progress is ready here.')notice.replaceChildren()},4800);
 });
}
function save(){
 if(syncing)return true;
 if(persist(state))return true;
 if(saveIssue(state)==='stale'){syncFromStorage();return false;}
 if(!storageFailed){storageFailed=true;notice.textContent='This browser could not save progress. Keep the page open to continue playing.'}
 return false;
}
window.addEventListener('storage',event=>{if(event.key===SAVE_KEY)syncFromStorage()});
function reset(name,{keepReward=false}={}){clearTimeout(calendarTimer);epoch++;if(typeof cleanup==='function')cleanup();cleanup=null;hintProvider=null;audio.stop({keepReward,keepMusic:true});page=name;if(page!=='play'&&notice.querySelector('#apply-update'))notice.replaceChildren();calendarDay=new Date().toDateString();refreshCalendar();main.replaceChildren();document.body.dataset.page=page;document.body.classList.toggle('reduced-motion',!!child().reducedMotion);main.scrollTop=0;window.scrollTo(0,0);header();if(pendingUpdate&&page==='play')showUpdate()}
function placeNavigation(nav){
 if(!nav)return;
 if(phoneLayout.matches&&page!=='arrival')phoneNavigation.replaceChildren(nav);
 else{
   mast.querySelector('.brand').after(nav);
   phoneNavigation.replaceChildren();
 }
}
phoneLayout.addEventListener('change',()=>placeNavigation(document.querySelector('.main-nav')));
function header(){
 if(embedded)return worldHeader();
 const p=child(),active=['world','pet','shop','parents'].includes(page)?page:'play';
 mast.innerHTML='<div class="mast-inner"><button class="brand" data-home aria-label="Brain Quest, back to map">'+brandMark+'Brain Quest</button><nav class="main-nav" aria-label="Main navigation">'+[['play','map','Explore'],['pet','pet','My Pet'],['world','world','My Town'],['shop','star','Shop']].map(([id,i,label])=>'<button data-nav="'+id+'" aria-current="'+(id===active?'page':'false')+'">'+icon(i)+'<span>'+label+'</span></button>').join('')+'</nav><div class="stats"><span class="stars" aria-label="'+p.stars+' stars">'+icon('star',20)+'<b>'+p.stars+'</b></span><button class="soundbtn" data-voice title="'+(p.voice?'Mute narration':'Enable narration')+'" aria-label="'+(p.voice?'Mute narration':'Enable narration')+'">'+icon(p.voice?'sound':'mute')+'</button><button class="parent-shortcut" data-nav="parents" aria-label="Parents">'+icon('parents',18)+'</button></div></div>';
 mast.querySelector('[data-home]').onclick=home;
 mast.querySelector('[data-nav="parents"]').onclick=parents;
 const nav=mast.querySelector('.main-nav');
 nav.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>navigate(b.dataset.nav));
 placeNavigation(nav);
 mast.querySelector('[data-voice]').onclick=()=>{p.voice=!p.voice;if(!p.voice)audio.cancel();save();header()};
}
function bar(extra=''){
 if(embedded){
   const label=returnCaption();
   if(!label&&!extra)return '';
   return '<div class="shellbar">'+(label?'<button class="back-btn" data-back>'+icon('back',17)+' '+label+'</button>':'')+extra+'</div>';
 }
 return '<div class="shellbar"><button class="back-btn" data-back>'+icon('back',17)+' Back to Map</button>'+extra+'</div>'}
function bindBack(){main.querySelector('[data-back]')?.addEventListener('click',embedded?returnToList:home)}
function refresh(){
 header();document.body.classList.toggle('reduced-motion',!!child().reducedMotion);
 if(!child().voice)audio.cancel();audio.ambience();save();
}
function navigate(name){
 if(name!=='parents'&&!child().onboardingComplete)return onboarding();
 if(name==='play')return home();
 if(name==='world')return villagePage();
 if(name==='pet')return petPage();
 if(name==='shop')return petPage('shop');
 parents();
}
function chooseSound(enabled){
 const p=child();p.soundChoice5=enabled?'enabled':'quiet';
 p.voice=enabled;p.music=enabled;p.sfx=enabled;save();
 if(enabled){audio.activate();audio.sound('collect')}else audio.stop();
 header();
}
function onboarding(){
 reset('arrival');
 cleanup=renderOnboarding(main,child(),{save,chooseSound,say:audio.say,sound:audio.sound,parents,complete:()=>{save();home()}});
}
function parents(){
 reset('parents');main.innerHTML=bar()+'<div id="community"></div>';bindBack();
 cleanup=renderCommunity(main.querySelector('#community'),'parents',state,{refresh,settingsChanged:refresh,audio,save,onboarding,play:begin,say:audio.say,sound:audio.sound});
}
function townAPI(){
 return {home,play:begin,pet:petPage,book:books,daily:dailyPage,world:villagePage,destination,save:()=>{save();header()},changed:refresh,say:audio.say,sound:audio.sound,location:audio.location};
}
function villagePage(){
 reset('world');main.innerHTML=bar()+'<div id="town"></div>';bindBack();audio.location('market');
 const town=main.querySelector('#town');
 if(embedded)town.addEventListener('click',e=>{
   if(e.target.closest('[data-vt="town"]')){e.stopImmediatePropagation();home()}
 },true);
 cleanup=renderVillage4(town,child(),townAPI(),{mode:'world'});
}
function petPage(view='pet'){
 reset(view==='shop'?'shop':'pet');main.innerHTML=bar()+'<div id="pet-care"></div>';bindBack();audio.location(view==='shop'||view==='fashion'?'market':'orchard');
 cleanup=renderPet4(main.querySelector('#pet-care'),child(),{...townAPI(),go:where=>where==='world'?villagePage():petPage(where),changed:header,walk:villagePage},view);
}
function books(){
 reset('books');main.innerHTML=bar()+'<div id="reading-room"></div>';bindBack();audio.location('castle');
 cleanup=renderBookshelf(main.querySelector('#reading-room'),{play:begin,home,say:audio.say,sound:audio.sound,fossil:()=>fossilChapter(books)});
}
function fossilChapter(back=books){
 reset('fossil-chapter');main.innerHTML=bar().replace('Back to Map','Back')+'<div id="fossil-chapter"></div>';
 main.querySelector('[data-back]')?.addEventListener('click',back);audio.location('museum');
 cleanup=renderFossilChapter(main.querySelector('#fossil-chapter'),child(),{save,listen:text=>{audio.activate();audio.say(text,undefined,'guide',{preferRecording:true})},pause:audio.pause,cancel:audio.cancel,sound:audio.sound});
}
function dailyPage(view='day'){
 if(view!=='week')view='day';
 reset('daily');main.innerHTML=bar()+'<div id="daily-journal"></div>';bindBack();
 cleanup=renderDaily4(main.querySelector('#daily-journal'),child(),{...townAPI(),startDaily:index=>startScheduled(false,index),startWeekly:index=>startScheduled(true,index),fossil:()=>fossilChapter(()=>dailyPage('week'))},view);
 save();
}
function startScheduled(weekly,index){
 const p=child(),stop=weekly?weeklySlot(p,index):dailySlot(p,index);
 if(!stop||!games[stop.id])return dailyPage();
 const r=activate(stop.id,stop.slot);
 r.schedule={weekly,index,line:stop.line||''};r.source??=stop.source;save();mission();
}
function card(id,art){const m=missions[id];return '<button class="mission-card" data-game="'+id+'"><img alt="" width="88" height="88" src="'+imageFor(art)+'"><span><strong>'+m.title+'</strong><small>'+m.skill+'</small></span>'+icon('chevron',16)+'</button>'}
function bindGames(){main.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>begin(b.dataset.game))}
function validRoute(p){return p.route&&Array.isArray(p.route.ids)&&p.route.ids.every(id=>games[id])&&Number.isInteger(p.route.index)&&p.route.index>=0&&p.route.index<p.route.ids.length}
function home(){
 if(embedded)return leaveWorldLesson();
 if(!child().onboardingComplete)return onboarding();
 reset('play');const p=child(),day=getDaily(p);
 const title=p.name==='Explorer'?'My Adventure World':esc(p.name)+'’s village';
 const resume=p.round&&!p.round.completed&&games[p.round.id]&&!p.round.schedule&&!p.round.slot?.startsWith('route:');
 main.innerHTML='<div class="town-heading island-welcome"><img class="welcome-pet" alt="" src="'+petImage(p.pet,'happy')+'"><div><h1>'+title+'</h1><p>'+esc(p.petName||'Your companion')+' is ready to explore.</p></div><button class="daily-launch" id="start-daily"><img src="'+esc(day.image)+'" alt=""><span><strong>My Daily Adventure</strong><small>'+esc(day.title)+'</small></span>'+icon('chevron',20)+'</button></div>'+(p.soundChoice5?'':'<div class="sound-welcome"><button data-enable-sound>Enable Sound &amp; Play</button><button data-quiet-play>Keep my settings</button></div>')+'<div id="town"></div><div class="play-trail"><button id="enter-world">Explore 3D World</button>'+
  (resume?'<button class="soft-btn" data-resume>Resume '+esc(missions[p.round.id].title)+'</button>':'')+
  '<button id="start-adventure">'+icon('play',17)+(validRoute(p)?'Resume Adventure':'Quick Adventure')+'</button><button data-all>'+icon('compass',19)+' All missions</button><button data-books>'+icon('book',19)+' Story library</button><button data-legacy-map>'+icon('map',19)+' Adventure Island</button></div>';
 cleanup=renderVillage4(main.querySelector('#town'),p,townAPI(),{mode:'play'});
 main.querySelector('[data-enable-sound]')?.addEventListener('click',()=>{chooseSound(true);main.querySelector('.sound-welcome').remove()});
 main.querySelector('[data-quiet-play]')?.addEventListener('click',()=>{p.soundChoice5='saved';save();main.querySelector('.sound-welcome').remove()});
 main.querySelector("#enter-world").onclick=()=>location.assign("./");
 main.querySelector('#start-daily').onclick=dailyPage;main.querySelector('#start-adventure').onclick=startAdventure;
 main.querySelector('[data-resume]')?.addEventListener('click',()=>mission());main.querySelector('[data-all]').onclick=gallery;
 main.querySelector('[data-books]').onclick=books;main.querySelector('[data-legacy-map]').onclick=legacyMap;audio.location('market');save();
}
function legacyMap(){
 reset('atlas');main.innerHTML=bar()+'<h1>Adventure Island</h1><div class="home-grid"><div class="map-box" id="atlas"></div><aside class="board"><h2>Mission board</h2><div class="cards">'+card('cookie','cookie')+card('penguin','penguin')+card('story','dragon')+'</div><button class="soft-btn" data-all>All missions</button></aside></div>';
 bindBack();bindGames();main.querySelector('[data-all]').onclick=gallery;
 cleanup=renderWorld(main.querySelector('#atlas'),{play:startAdventure,say:audio.say,profile:child(),select:destination});
}
function missionArt(id){
 const covers5={pizza:'pizza',shop:'market',word:'library'};
 if(covers5[id])return './assets/island5/'+covers5[id]+'.webp';
 const covers4={supplies:'supply-counter4.webp',cookie:'cookie-workshop.webp',penguin:'penguin-cove.webp',apple:'picnic-orchard.webp',plant:'greenhouse-lab.webp',nonfiction:'tide-pool.webp',story:'dragon-glade.webp',bridge:'lantern-bridge.webp'};
 if(covers4[id])return './assets/'+covers4[id];
 if(missions[id].book||['birthdaybook','gardenbook','reefbook','marsbook','bakerybook'].includes(id))return chapterImage(id,0);
 return imageFor(covers[missions[id].place]);
}
function listItem(id){const m=missions[id];return '<button class="list-item" data-game="'+id+'"><img loading="lazy" alt="" src="'+missionArt(id)+'"><span class="list-info">'+m.title+'<small>'+m.invite+'</small></span>'+icon('chevron',16)+'</button>'}
function auxiliary(title){
 const stage=parent.mountLearningScene({root:main,profile:child(),id:page,title,aux:true,sound:audio.sound});
 if(stage)cleanup=stage.destroy;
 return stage;
}
function gallery(){
 if(embedded&&requestId==='gallery'&&parent.mountLearningScene?.aux){
   reset('directory');
   const stage=auxiliary('Adventure islands');
   if(stage){
    mapScene(stage,child(),begin,()=>{
     const p=child();
     if(!validRoute(p))p.route={uid:'festival-'+Date.now(),index:0,ids:[...festival],title:'Village festival',intro:'Let’s gather food, build a bridge and light up the festival!',end:'Everyone made it to the village festival!'};
     startAdventure();
    });
    return;
   }
 }
 reset('directory');main.innerHTML=bar()+'<h1>Mission board</h1><div class="filter-row">'+['all','math','science','english','logic'].map(k=>'<button data-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+(subjectLabel[k]||'All')+'</button>').join('')+'</div><div class="mission-list new-gallery">'+Object.keys(missions).filter(id=>games[id]&&(filter==='all'||missions[id].subject===filter)).map(listItem).join('')+'</div>';
 bindBack();bindGames();main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;gallery()});
}
function destination(id){
 if(!places[id])return;reset('destination');const dest=places[id];audio.location(id);
 main.innerHTML=bar()+'<section class="place-panel"><div class="place-hero"><img alt="" src="'+imageFor(dest.art)+'"><div><h1>'+dest.name+'</h1><p>'+dest.prompt+'</p></div></div><div class="mission-list new-gallery">'+Object.keys(missions).filter(k=>games[k]&&missions[k].place===id&&k!=='check').map(listItem).join('')+'</div></section>';
 bindBack();bindGames();audio.say(dest.prompt);
}
function activate(id,slot){
 const p=child();p.paused||={};
 if(p.round?.slot===slot && p.round.id===id && (slot.startsWith('route:')||!p.round.completed))return p.round;
 if(p.round?.slot && !p.round.completed)p.paused[p.round.slot]=p.round;
 const old=p.paused[slot];delete p.paused[slot];
 const r=old&&old.id===id&&!old.completed?(p.round=old):newRound(p,id);
 r.slot=slot;r.table??=p.table;save();return r;
}
function begin(id){if(!games[id])return;activate(id,'solo:'+id);mission()}
function startAdventure(){
 const p=child();if(!validRoute(p)){
   // Rotate connected adventures, with an open adaptive expedition between themed trips.
   const count=p.finishedTrips||0,t=trails[Math.floor(count/2)%trails.length],open=count%2===1;
   const ids=chooseRoute(p,missions,open?undefined:t.ids);
   p.route={ids,index:0,uid:String(Date.now()),title:open?'Explorer’s trail':t.title,intro:open?'Pip picked a new trail from your discoveries.':t.intro,end:open?'Your new discoveries are safely in the journal.':t.end};
 }
 const r=activate(p.route.ids[p.route.index],'route:'+p.route.uid+':'+p.route.index);
 if(r.id==='check'&&!r.source)r.source=p.route.ids.slice(0,p.route.index).reverse().find(id=>mathIds.includes(id));
 save();mission();
}
function tripFor(p,r){return validRoute(p)&&r.slot==='route:'+p.route.uid+':'+p.route.index?p.route:null}
function showFeedback(text){const node=main.querySelector('#response');if(node){node.textContent=text;node.hidden=!text}}
function mission(){
 const p=child(),r=p.round;if(!r||!games[r.id])return home();
 if(r.completed)return result();reset('mission');const stamp=epoch,m=missions[r.id],trip=tripFor(p,r),scheduled=r.schedule;
 const extra=trip?'<div class="trip-info"><span>Stop '+(trip.index+1)+' of '+trip.ids.length+'</span><span class="dots" aria-hidden="true">'+trip.ids.map((_,i)=>'<i class="'+(i<=trip.index?'on':'')+'"></i>').join('')+'</span></div>':'';
 main.innerHTML=bar(extra)+'<div class="mission-head"><div><h1>'+m.title+'</h1>'+(scheduled?'<p class="section-blurb">'+esc(scheduled.line)+'</p>':trip?'<p class="section-blurb">'+esc(trip.index===0?trip.intro:trip.title)+'</p>':'')+'</div></div><div class="session-panel"><div id="gameplay" class="mission-stage"></div><div id="response" role="status" class="feedback" hidden></div><div class="tools"><button class="toolbtn" id="pip-hint">'+icon('bulb',18)+' Hint</button><button class="toolbtn" id="listen">'+icon('sound',18)+' Listen</button><button class="toolbtn" aria-label="Pause narration" id="pause">'+icon('pause',15)+'</button><button class="toolbtn" aria-label="Stop narration" id="stop-speech">'+icon('stop',15)+'</button></div></div>';
 bindBack();audio.location(m.place);
 const valid=()=>page==='mission'&&epoch===stamp&&p.round?.uid===r.uid&&!r.completed;
 let last=m.invite;
 const speechOptions={preferRecording:r.id==='pizza'};
 function speak(txt,boundary,voiceRole,manual=false){if(valid()){last=txt;if(p.audio5?.auto!==false||manual)audio.say(txt,boundary,voiceRole,speechOptions)}}
 const helpUsed=()=>{if(valid()){r.hints++;save()}};
 const ctx={root:main.querySelector('#gameplay'),id:r.id,grade:r.grade,level:r.level,seed:r.seed,table:r.table,draft:r.draft,source:r.source,profile:p,
   save(obj){if(valid()){r.draft={...r.draft,...obj};save()}},
   say:speak,stopSpeech:audio.cancel,sound:audio.sound,helpUsed,
   hint(fn){hintProvider=fn},mistake(text){if(valid()){r.errors++;showFeedback(text);audio.sound('retry');speak(text);save()}},
   complete(why){if(!valid())return;r.why=String(why||'Discovery saved.');const reward=finishRound(p,r);if(reward.awarded){creditPetAdventure(p,r.uid);const project=completeDailyStop(p,r);r.project=project;r.reward={...reward,stars:reward.stars+(project?.bonus||0),unlocks:[...reward.unlocks,...(project?.unlocks||[])]}}save();result(true)}
 };
 main.querySelector('#pip-hint').onclick=()=>{helpUsed();const text=hintProvider?.(r.hints)||m.invite;showFeedback(text);speak(text,undefined,'guide',true)};
 main.querySelector('#listen').onclick=()=>{if(!p.voice||silent())return showFeedback('Narration is muted. Tap the speaker at the top to turn it on.');audio.activate();audio.say(last,undefined,undefined,speechOptions)};
 main.querySelector('#pause').onclick=e=>{const paused=audio.pause();e.currentTarget.setAttribute('aria-label',paused?'Resume narration':'Pause narration');e.currentTarget.innerHTML=icon(paused?'play':'pause',15)};
 main.querySelector('#stop-speech').onclick=audio.cancel;
 games[r.id]().then(render=>{
   if(!valid())return;
   if(embedded&&parent.mountLearningScene)ctx.stage=parent.mountLearningScene(ctx);
   let unmount;
   cleanup=()=>{try{if(typeof unmount==='function')unmount()}finally{ctx.stage?.destroy()}};
   unmount=render(ctx);
   if(valid()&&last===m.invite)speak(m.invite);
 }).catch(error=>{
   if(!valid())return;
   ctx.stage?.destroy();
   console.error('Unable to open scene',r.id,error);
   ctx.root.innerHTML='<p>This scene could not open. Your progress is saved.</p><button data-retry-scene>Open again</button>';
   ctx.root.querySelector('[data-retry-scene]').onclick=mission;
 });
}
function result(fresh=false){
 const p=child(),r=p.round;if(!r?.completed)return home();
 const pizzaReward=fresh&&r.id==='pizza';reset('result',{keepReward:pizzaReward});const m=missions[r.id],trip=tripFor(p,r),last=trip&&trip.index===trip.ids.length-1;
 const goal=Object.hasOwn(petItems,p.petCare?.goal)?petItems[p.petCare.goal]:null;
 main.innerHTML=bar()+'<section class="session-panel completion"><img class="result-pet" alt="" src="'+petImage(p.pet,'happy')+'"><div class="award">'+icon('star')+' +'+(r.reward?.stars??10)+' stars</div><h1>'+(r.project?.completedDaily?'Daily adventure complete!':r.project?.completedWeekly?'Weekly project complete!':last?'Adventure complete!':'Mission complete!')+'</h1><p>'+esc(r.why)+'</p>'+(last?'<p>'+esc(trip.end)+'</p>':'')+(r.reward?.unlocks?.length?'<p><b>Unlocked · '+r.reward.unlocks.map(esc).join(', ')+'</b></p>':'')+(goal?'<div class="reward-saving"><label>Saving for '+esc(goal.name)+' · '+Math.min(p.stars,goal.price)+' / '+goal.price+' stars <progress max="'+goal.price+'" value="'+Math.min(p.stars,goal.price)+'"></progress></label></div>':'')+'<div class="button-row"><button class="primary-btn" id="continue-mission">'+(r.schedule?'Adventure journal':trip&&!last?'Next stop':embedded?(returnCaption()||'Back to 3D'):'Back to Map')+' '+icon('arrow',18)+'</button><button class="soft-btn" id="visit-island">Visit my world</button><button class="soft-btn" id="visit-store">Pet shop</button></div></section>';
 bindBack();function settle(){if(last){p.finishedTrips=(p.finishedTrips||0)+1;p.route=null;p.round=null;save()}}
 if(last){settle()} // Arriving at the ending completes the itinerary once, even if the child closes the game.
 main.querySelector('#continue-mission').onclick=()=>{if(r.schedule)return dailyPage(r.schedule.weekly?'week':'day');if(trip&&!last){trip.index++;save();startAdventure()}else if(embedded)returnToList();else home()};
 if(embedded){main.querySelector('#visit-island').remove()}else main.querySelector('#visit-island').onclick=villagePage;main.querySelector('#visit-store').onclick=()=>petPage('shop');
 if(embedded&&parent.mountLearningScene?.aux){
   const stage=auxiliary(main.querySelector('.completion h1').textContent);
   if(stage)rewardScene(stage,p,r,main,!!(last||r.project?.completedDaily||r.project?.completedWeekly));
 }
 if(fresh){if(!pizzaReward)audio.sound('success');if(p.audio5?.auto!==false)audio.say(last?trip.end:r.why);if(!document.documentElement.classList.contains('immersive')&&!p.reducedMotion&&!matchMedia('(prefers-reduced-motion:reduce)').matches)starFlight()}
}
function starFlight(){
 const a=main.querySelector('.award')?.getBoundingClientRect(),b=mast.querySelector('.stars')?.getBoundingClientRect();if(!a||!b)return;
 for(let i=0;i<4;i++){const s=document.createElement('span');s.className='burst-star';s.innerHTML=icon('star',20);document.body.append(s);const x=a.left+a.width/2+i*9,y=a.top;
 s.style.left=x+'px';s.style.top=y+'px';requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.transform='translate('+(b.left+b.width/2-x)+'px,'+(b.top-y)+'px) scale(.5)';s.style.opacity='0'}));setTimeout(()=>s.remove(),900)}
}
function showUpdate(){notice.innerHTML='A new adventure update is ready. <button id="apply-update">Update</button><button aria-label="Later" id="later">Later</button>';notice.querySelector('#apply-update').onclick=()=>{save();pendingUpdate.apply()};notice.querySelector('#later').onclick=()=>{notice.replaceChildren();pendingUpdate=null}}
window.addEventListener('bq:update-ready',e=>{pendingUpdate=e.detail;if(page==='play')showUpdate()});
// The original game still owns every scene, assessment, award and save.
// Only the enclosing controls and initial destination differ inside 3D.
let leaving=false;
function leaveWorldLesson(){
 if(leaving)return;
 leaving=true;epoch++;clearTimeout(calendarTimer);
 try{if(typeof cleanup==='function')cleanup()}finally{
   audio.stop();
   parent.postMessage({type:'bq:original-done'},location.origin);
 }
}
function worldHeader(){
 const p=child(),enabled=p.voice&&!silent();
 mast.innerHTML='<div class="mast-inner"><button class="back-btn" data-return-world>'+icon('back',18)+' '+(parent.mountLearningScene&&['directory','result','mission'].includes(page)?'Village':'Back to 3D')+'</button><div class="stats"><span class="stars" aria-label="'+p.stars+' stars">'+icon('star',19)+'<b>'+p.stars+'</b></span><button class="soundbtn" data-voice aria-label="'+(enabled?'Mute narration':'Enable narration')+'">'+icon(enabled?'sound':'mute')+'</button></div></div>';
 mast.querySelector('[data-return-world]').onclick=leaveWorldLesson;
 mast.querySelector('[data-voice]').onclick=()=>{
   if(p.sunbeam7?.settings)p.sunbeam7.settings.audio=!enabled;
   else p.soundChoice5=enabled?'quiet':'enabled';
   if(enabled)audio.stop({keepLocation:true});
   else{
    p.voice=true;p.soundChoice5='enabled';audio.activate();
    main.querySelector('#listen')?.click();
   }
   save();header();
 };
}
function returnCaption(){
 if(!['mission','result','fossil-chapter'].includes(page))return '';
 if(['daily','weekly'].includes(requestId))return page==='fossil-chapter'||child().round?.schedule?.weekly?'Weekly project':'Daily adventure';
 return ({books:'Story loft',gallery:'All missions'})[requestId]||'';
}
function returnToList(){
 if(!returnCaption())return home();
 if(requestId==='books')return books();
 if(requestId==='gallery')return gallery();
 dailyPage(child().round?.schedule?.weekly?'week':'day');
}
function parkActivity(id){
 reset('recreation');
 if(id==='fishing'){
   ensureTown(child());audio.location('harbor');
   cleanup=renderFishing(main,child(),townAPI(),home);
 }else{
   audio.location('workshop');
   cleanup=parkPlay(main,child(),id==='drawing'?'studio':'golf',{back:home,save,sound:audio.sound});
 }
}
function openOriginal(){
 document.body.dataset.world=requestId;
 document.title=originalTitles[requestId]+' · Brain Quest';
 addEventListener('message',e=>{
   if(e.origin===location.origin&&e.source===parent&&e.data?.type==='bq:leave-original')leaveWorldLesson();
 });
 addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!e.defaultPrevented&&!document.querySelector('dialog[open]')){
     e.preventDefault();leaveWorldLesson();
   }
 });
 if(!silent())audio.activate();
 if(Object.hasOwn(games,requestId))begin(requestId);
 else if(requestId==='museum')fossilChapter(home);
 else if(requestId==='books')books();
 else if(requestId==='adventure')startAdventure();
 else if(requestId==='gallery')gallery();
 else if(requestId==='parents')parents();
 else if(requestId==='daily'||requestId==='weekly')dailyPage(requestId==='daily'?'day':'week');
 else if(requestId==='resume')child().round&&!child().round.completed?mission():gallery();
 else if(requestId==='town')villagePage();
 else if(['golf','drawing','fishing'].includes(requestId))parkActivity(requestId);
 else petPage(requestId==='petshop'?'shop':requestId);
 parent.postMessage({type:'bq:original-ready'},location.origin);
}
if(embedded)openOriginal();else if(location.hash==='#parents')parents();else home();
