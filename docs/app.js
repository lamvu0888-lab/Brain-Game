import {renderWorld} from './world.js';
import {mathGames} from './math.js';
import {scienceGames} from './science.js';
import {readingGames} from './reading.js';
import {extraGames} from './extra.js';
import {fieldCheck} from './field-note.js';
import {load,persist,newRound,finishRound,chooseRoute} from './journal.js';
import {renderCommunity} from './community.js';
import {missions,places} from './catalog.js';
import {brandMark,escapeText as esc,icon} from './icons.js';
import {makeAudio} from './audio.js';
import './pwa.js';

const games={...mathGames,...scienceGames,...readingGames,...extraGames,check:fieldCheck};
const state=load(),child=()=>state.profiles[state.active],audio=makeAudio(child);
const main=document.querySelector('#screen'),mast=document.querySelector('#mast'),notice=document.querySelector('#notice');
let page='play',place='',cleanup,epoch=0,hintProvider,filter='all',pendingUpdate,storageFailed=false;
const subjectLabel={math:'Math',science:'Science',english:'Reading',logic:'Puzzles'};
const subjects={math:'compass',science:'bulb',english:'book',logic:'flag'};
const covers={bakery:'cookie',harbor:'penguin',orchard:'apple',greenhouse:'apple',castle:'dragon',market:'cookie',workshop:'island'};
const trails=[
 {title:'The island picnic',intro:'Pip is planning lunch for the island. Help prepare the picnic!',end:'The picnic is ready. There is a seat for everyone!',ids:['cookie','penguin','apple','shop','pizza','hunt']},
 {title:'Restore the Moon Ferry',intro:'The night ferry needs a new launch crew. Pip saved a place for you.',end:'The ferry can make its next trip to the stars.',ids:['rocket','space','robot','bridge','clock','circuit']},
 {title:'The woodland festival',intro:'The forest friends are getting ready for a festival. Help the garden bloom.',end:'The forest festival is ready for its first visitors.',ids:['plant','array','hunt','animal','word','story']}
];
function imageFor(key){return key==='island'?'./assets/island.webp':'./assets/postcard-'+key+'.webp'}
function save(){if(!persist(state)&&!storageFailed){storageFailed=true;notice.textContent='This browser could not save progress. Keep the page open to continue playing.'}}
function reset(name){epoch++;if(typeof cleanup==='function')cleanup();cleanup=null;hintProvider=null;audio.stop();page=name;main.replaceChildren();document.body.dataset.page=page;document.body.classList.toggle('reduced-motion',!!child().reducedMotion);window.scrollTo(0,0);header();if(pendingUpdate&&page==='play')showUpdate()}
function header(){
 const p=child(),active=['world','pet','parents'].includes(page)?page:'play';
 mast.innerHTML='<div class="mast-inner"><button class="brand" data-home aria-label="Brain Quest, back to map">'+brandMark+'Brain Quest</button><nav class="main-nav" aria-label="Main navigation">'+[['play','map','Play'],['world','world','My World'],['pet','pet','My Pet'],['parents','parents','Parents']].map(([id,i,label])=>'<button data-nav="'+id+'" aria-current="'+(id===active?'page':'false')+'">'+icon(i)+'<span>'+label+'</span></button>').join('')+'</nav><div class="stats"><span class="stars" aria-label="'+p.stars+' stars">'+icon('star',20)+'<b>'+p.stars+'</b></span><button class="soundbtn" data-voice title="'+(p.voice?'Mute narration':'Enable narration')+'" aria-label="'+(p.voice?'Mute narration':'Enable narration')+'">'+icon(p.voice?'sound':'mute')+'</button></div></div>';
 mast.querySelector('[data-home]').onclick=home;
 mast.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>b.dataset.nav==='play'?home():community(b.dataset.nav));
 mast.querySelector('[data-voice]').onclick=()=>{p.voice=!p.voice;if(!p.voice)audio.cancel();save();header()};
}
function bar(extra=''){return '<div class="shellbar"><button class="back-btn" data-back>'+icon('back',17)+' Back to Map</button>'+extra+'</div>'}
function bindBack(){main.querySelector('[data-back]')?.addEventListener('click',home)}
function community(name){
 reset(name);main.innerHTML=bar()+'<div id="community"></div>';bindBack();
 const refresh=()=>{header();document.body.classList.toggle('reduced-motion',!!child().reducedMotion);if(!child().voice)audio.cancel();audio.ambience();save()};
 cleanup=renderCommunity(main.querySelector('#community'),name,state,{refresh,settingsChanged:refresh,play:id=>begin(id),say:audio.say,sound:audio.sound});
}
function card(id,art){const m=missions[id];return '<button class="mission-card" data-game="'+id+'"><img alt="" width="88" height="88" src="'+imageFor(art)+'"><span><strong>'+m.title+'</strong><small>'+m.skill+'</small></span>'+icon('chevron',16)+'</button>'}
function bindGames(){main.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>begin(b.dataset.game))}
function validRoute(p){return p.route&&Array.isArray(p.route.ids)&&p.route.ids.every(id=>games[id])&&Number.isInteger(p.route.index)&&p.route.index>=0&&p.route.index<p.route.ids.length}
function home(){
 reset('play');const p=child();const resume=p.round&&!p.round.completed&&games[p.round.id];
 main.innerHTML='<div class="page-head"><div><h1>Adventure Island</h1><p>Tap a path to walk or visit a building with Pip.</p></div><div class="button-row">'+(resume&&!p.round.slot?.startsWith('route:')?'<button class="soft-btn" data-resume>Resume '+esc(missions[p.round.id].title)+'</button>':'')+'<button id="start-adventure" class="primary-btn">'+icon('play',19)+(validRoute(p)?'Resume Adventure':'Play Adventure')+'</button></div></div><div class="home-grid"><div class="map-box" id="atlas"></div><aside class="board"><div class="board-title"><span class="round-icon">'+icon('flag')+'</span><h2>Mission board</h2></div><p>Choose a mission to play.</p><div class="cards">'+card('cookie','cookie')+card('penguin','penguin')+card('story','dragon')+'</div><button class="soft-btn board-all" data-all>'+icon('compass',18)+' Explore all missions</button></aside></div>';
 cleanup=renderWorld(main.querySelector('#atlas'),{play:startAdventure,say:audio.say,profile:p,select:destination});
 main.querySelector('#start-adventure').onclick=startAdventure;main.querySelector('[data-resume]')?.addEventListener('click',()=>mission());main.querySelector('[data-all]').onclick=()=>gallery();bindGames();audio.location('orchard');
}
function listItem(id){const m=missions[id];return '<button class="list-item" data-game="'+id+'"><span class="round-icon">'+icon(subjects[m.subject])+'</span><span class="list-info">'+m.title+'<small>'+m.invite+'</small></span>'+icon('chevron',16)+'</button>'}
function gallery(){
 reset('directory');main.innerHTML=bar()+'<h1>Mission board</h1><div class="filter-row">'+['all','math','science','english','logic'].map(k=>'<button data-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+(subjectLabel[k]||'All')+'</button>').join('')+'</div><div class="mission-list">'+Object.keys(missions).filter(id=>games[id]&&(filter==='all'||missions[id].subject===filter)).map(listItem).join('')+'</div>';
 bindBack();bindGames();main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;gallery()});
}
function destination(id){
 if(!places[id])return;place=id;reset('destination');const dest=places[id];audio.location(id);
 main.innerHTML=bar()+'<section class="place-panel"><div class="place-hero"><img alt="" src="'+imageFor(dest.art)+'"><div><h1>'+dest.name+'</h1><p>'+dest.prompt+'</p></div></div><div class="mission-list">'+Object.keys(missions).filter(k=>games[k]&&missions[k].place===id&&k!=='check').map(listItem).join('')+'</div></section>';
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
 if(r.id==='check'&&!r.source)r.source=p.route.ids.slice(0,p.route.index).reverse().find(id=>Object.hasOwn(mathGames,id));
 save();mission();
}
function tripFor(p,r){return validRoute(p)&&r.slot==='route:'+p.route.uid+':'+p.route.index?p.route:null}
function showFeedback(text){const node=main.querySelector('#response');if(node){node.textContent=text;node.hidden=!text}}
function mission(){
 const p=child(),r=p.round;if(!r||!games[r.id])return home();
 if(r.completed)return result();reset('mission');const stamp=epoch,m=missions[r.id],trip=tripFor(p,r);
 const extra=trip?'<div class="trip-info"><span>Stop '+(trip.index+1)+' of '+trip.ids.length+'</span><span class="dots" aria-hidden="true">'+trip.ids.map((_,i)=>'<i class="'+(i<=trip.index?'on':'')+'"></i>').join('')+'</span></div>':'';
 main.innerHTML=bar(extra)+'<div class="mission-head"><div><h1>'+m.title+'</h1>'+(trip?'<p class="section-blurb">'+esc(trip.index===0?trip.intro:trip.title)+'</p>':'')+'</div></div><div class="session-panel"><div id="gameplay" class="mission-stage"></div><div id="response" role="status" class="feedback" hidden></div><div class="tools"><button class="toolbtn" id="pip-hint">'+icon('bulb',18)+' Hint</button><button class="toolbtn" id="listen">'+icon('sound',18)+' Listen</button><button class="toolbtn" aria-label="Pause narration" id="pause">'+icon('pause',15)+'</button><button class="toolbtn" aria-label="Stop narration" id="stop-speech">'+icon('stop',15)+'</button></div></div>';
 bindBack();audio.location(m.place);
 const valid=()=>page==='mission'&&epoch===stamp&&p.round?.uid===r.uid&&!r.completed;
 let last=m.invite;
 function speak(txt,boundary){if(valid()){last=txt;audio.say(txt,boundary)}}
 const helpUsed=()=>{if(valid()){r.hints++;save()}};
 const ctx={root:main.querySelector('#gameplay'),id:r.id,grade:r.grade,level:r.level,seed:r.seed,table:r.table,draft:r.draft,source:r.source,profile:p,
   save(obj){if(valid()){r.draft={...r.draft,...obj};save()}},
   say:speak,stopSpeech:audio.cancel,sound:audio.sound,helpUsed,
   hint(fn){hintProvider=fn},mistake(text){if(valid()){r.errors++;showFeedback(text);audio.sound('retry');speak(text);save()}},
   complete(why){if(!valid())return;r.why=String(why||'Discovery saved.');const reward=finishRound(p,r);r.reward=reward;save();result(true)}
 };
 main.querySelector('#pip-hint').onclick=()=>{helpUsed();const text=hintProvider?.(r.hints)||m.invite;showFeedback(text);speak(text)};
 main.querySelector('#listen').onclick=()=>speak(last);
 main.querySelector('#pause').onclick=e=>{const paused=audio.pause();e.currentTarget.setAttribute('aria-label',paused?'Resume narration':'Pause narration');e.currentTarget.innerHTML=icon(paused?'play':'pause',15)};
 main.querySelector('#stop-speech').onclick=audio.cancel;
 const unmount=games[r.id](ctx);if(valid()&&typeof unmount==='function')cleanup=unmount;
 if(valid()&&last===m.invite)speak(m.invite);
}
function result(fresh=false){
 reset('result');const p=child(),r=p.round;if(!r?.completed)return home();const m=missions[r.id],trip=tripFor(p,r),last=trip&&trip.index===trip.ids.length-1;
 main.innerHTML=bar()+'<section class="session-panel completion"><img alt="" src="'+imageFor(covers[m.place])+'"><div class="award">'+icon('star')+' +10 discovery stars</div><h1>'+(last?'Adventure complete!':'Mission complete!')+'</h1><p>'+esc(r.why)+'</p>'+(last?'<p>'+esc(trip.end)+'</p>':'')+(r.reward?.unlocks?.length?'<p><b>Unlocked · '+r.reward.unlocks.map(esc).join(', ')+'</b></p>':'')+'<div class="button-row"><button class="primary-btn" id="continue-mission">'+(trip&&!last?'Next stop':'Back to Map')+' '+icon('arrow',18)+'</button><button class="soft-btn" id="visit-island">Visit my world</button></div></section>';
 bindBack();function settle(){if(last){p.finishedTrips=(p.finishedTrips||0)+1;p.route=null;p.round=null;save()}}
 if(last){settle()} // Arriving at the ending completes the itinerary once, even if the child closes the game.
 main.querySelector('#continue-mission').onclick=()=>{if(trip&&!last){trip.index++;save();startAdventure()}else home()};
 main.querySelector('#visit-island').onclick=()=>community('world');
 if(fresh){audio.sound('success');audio.say(last?trip.end:r.why);if(!p.reducedMotion&&!matchMedia('(prefers-reduced-motion:reduce)').matches)starFlight()}
}
function starFlight(){
 const a=main.querySelector('.award')?.getBoundingClientRect(),b=mast.querySelector('.stars')?.getBoundingClientRect();if(!a||!b)return;
 for(let i=0;i<4;i++){const s=document.createElement('span');s.className='burst-star';s.innerHTML=icon('star',20);document.body.append(s);const x=a.left+a.width/2+i*9,y=a.top;
 s.style.left=x+'px';s.style.top=y+'px';requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.transform='translate('+(b.left+b.width/2-x)+'px,'+(b.top-y)+'px) scale(.5)';s.style.opacity='0'}));setTimeout(()=>s.remove(),900)}
}
function showUpdate(){notice.innerHTML='A new adventure update is ready. <button id="apply-update">Update</button><button aria-label="Later" id="later">Later</button>';notice.querySelector('#apply-update').onclick=()=>{save();pendingUpdate.apply()};notice.querySelector('#later').onclick=()=>{notice.replaceChildren();pendingUpdate=null}}
window.addEventListener('bq:update-ready',e=>{pendingUpdate=e.detail;if(page==='play')showUpdate()});
home();
