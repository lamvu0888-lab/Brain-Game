import {cinemaBooks,chapterImage,readingModes,readingQuestions,supportWords,foregroundRegions} from './cinema4-data.js';
import {icon,escapeText as escape} from './icons.js';
import {petImage} from './pet-catalog.js';
import {stageBook} from './cinema-3d.js';
import {shuffled} from './reading-data.js';

const button = (action,label,more='') => '<button type="button" data-film="'+action+'" '+more+'>'+label+'</button>';
const chapterCount = book => book.pages.length;
const clean = text => String(text).toLowerCase().replace(/[^a-z0-9 ]+/g,' ').trim().replace(/\s+/g,' ');
const smallInt=(n,min,max,fallback)=>Number.isInteger(n)&&n>=min&&n<=max?n:fallback;
const leadPhrases = /^(?:(?:it was|it is|the answer is|he found|she found|he put|there was) )?(?:(?:a|an|the) )?/;
const answerObject = text => clean(text).replace(leadPhrases,'').replace(/ (?:in his pocket|on the path|in the way)$/, '');
export function checkResponse(q,value) {
  if(q.kind==='order')return Array.isArray(value)&&value.length===q.steps.length&&value.every((n,i)=>n===i);
  if(q.kind==='number')return /^\d+$/.test(String(value).trim())&&Number(value)===q.right;
  if(q.kind==='short')return q.answers.some(a=>answerObject(value)===answerObject(a));
  return value===q.right;
}
export function renderBookshelf(root,api){
  const covers=Object.entries(cinemaBooks).map(([id,b])=>'<button type="button" class="film-book" data-title="'+id+'"><img loading="lazy" src="'+chapterImage(id,0)+'" alt=""><span><strong>'+escape(b.title)+'</strong><small>'+escape(b.theme)+'</small></span></button>').join('');
  root.innerHTML='<section class="film-shelf"><div class="film-shelf-head"><h1>The Story Loft</h1><p>Choose a cover to open your book.</p></div><div class="film-library">'+covers+(api.fossil?'<button type="button" class="film-book" data-title="missing-fossil"><img loading="lazy" src="./assets/daily4/museum.webp" alt=""><span><strong>The Missing Fossil</strong><small>A museum story you can solve</small></span></button>':'')+'</div><h2>More from the island</h2><div class="film-legacy">'+legacyBook('story','Dragon Tales','dragon-glade')+legacyBook('nonfiction','Tide Pool Field Notes','tide-pool')+'</div></section>';
  const click=e=>{const b=e.target.closest('[data-title]');if(b?.dataset.title==='missing-fossil')api.fossil?.();else if(b)api.play(b.dataset.title)};
  root.addEventListener('click',click);
  return ()=>root.removeEventListener('click',click);
}
function legacyBook(id,title,art){
  return '<button type="button" data-title="'+id+'"><img src="./assets/'+art+'.webp" loading="lazy" alt=""><span>'+title+'</span>'+icon('chevron',19)+'</button>';
}
function passage(text,glossary){
  let offset=0;
  return text.split(/(\s+)/).map(word=>{
    const start=offset;
    offset+=word.length;
    if(!word.trim())return word;
    const key=clean(word), cls=Object.hasOwn(glossary,key)?'film-word target':'film-word';
    return '<span class="'+cls+'" data-offset="'+start+'">'+escape(word)+'</span>';
  }).join('');
}
function openBook(ctx,id){
  const book=cinemaBooks[id],questions=readingQuestions(id,ctx.grade,ctx.level),lastPage=chapterCount(book)-1,lastQuestion=questions.length-1;
  const raw=ctx.draft||{}, root=ctx.root;
  let state={sceneSteps:book.pages.map((_,i)=>smallInt(raw.sceneSteps?.[i],0,12,0)),phase:['pages','quiz','review'].includes(raw.phase)?raw.phase:'cover',
    mode:readingModes.includes(raw.mode)?raw.mode:'Read to Me',
    page:smallInt(raw.page,0,lastPage,0),q:smallInt(raw.q,0,lastQuestion,0),
    solved:raw.solved===true,usedChapterAudio:raw.usedChapterAudio===true, written:String(raw.written??'').slice(0,100),
    order:Array.isArray(raw.order)?[...new Set(raw.order.filter(n=>Number.isInteger(n)&&n>=0&&n<3))]:[],
    evidence:Array.isArray(raw.evidence)?raw.evidence.slice(0,questions.length):[],
    mistakes:smallInt(raw.mistakes,0,999,0),assisted:raw.assisted===true};
  let scenery,alive=true,speechTicket=0,helpCue='',bankOpen=false;
  const save = patch=>{Object.assign(state,patch);ctx.save({...state})};
  const q=()=>questions[state.q];
  const page=()=>book.pages[state.page];
  const stop=()=>{speechTicket++;ctx.stopSpeech?.()};
  const onNote=text=>{
    helpCue=text;
    const box=root.querySelector('.film-note');
    if(box)box.textContent=text;
    scenery?.note(text);
  };
  function readChapter(force=false) {
    if(state.mode==='Read by Myself'&&!force)return;
    if(force&&state.mode==='Read by Myself'&&ctx.profile?.voice!==false&&!state.usedChapterAudio)save({usedChapterAudio:true});
    const ticket=++speechTicket,span=root.querySelector('.film-prose');
    ctx.say(page().text,(at,len)=>{
      if(!alive||ticket!==speechTicket||state.mode!=='Read Along'||!span?.isConnected)return;
      scenery?.highlight(at,len);
      for(const t of span.querySelectorAll('[data-offset]')){
        const a=Number(t.dataset.offset);
        t.classList.toggle('speaking',a<at+(len||1)&&a+t.textContent.length>at);
      }
    },page().speaker,force);
  }
  function readPrompt(force=false) {
    if(!state.solved&&(force||state.mode!=='Read by Myself'))ctx.say(q().prompt,undefined,'narrator',force);
  }
  function go(patch,{read=false}={}){
    stop();helpCue='';bankOpen=false;save(patch);draw();
    const screen=root.closest('#screen');if(screen)screen.scrollTop=0;
    const heading=root.querySelector('[data-film-heading]');
    heading?.focus({preventScroll:true});
    if(read){
      if(state.phase==='pages'||state.phase==='review')readChapter();
      if(state.phase==='quiz')readPrompt();
    }
  }
  function cover(){
    const name=ctx.profile?.name||'',petName=ctx.profile?.petName||'';
    return '<div class="film-cover"><img src="'+chapterImage(id,0)+'" alt="'+escape(book.pages[0].alt)+'"><div class="film-cover-copy"><p>'+escape(book.theme)+'</p><h2 tabindex="-1" data-film-heading>'+escape(book.title)+'</h2></div></div><div class="film-panel">'+(name?'<p class="film-dedication">'+(petName?'<img alt="" src="'+petImage(ctx.profile.pet)+'">':'')+'<span>A story for '+escape(name)+(petName?' and '+escape(petName):'')+'</span></p>':'')+'<p class="film-invite">'+escape(book.invite)+'</p><div class="film-modes" role="group" aria-label="Choose a reading mode">'+readingModes.map((m,i)=>button('mode-'+i,escape(m),'aria-pressed="'+(state.mode===m)+'"')).join('')+'</div>'+button('begin',icon('book',20)+' Open the book','class="film-main"')+'</div>';
  }
  function illustration(){
    const sc=page(),h=sc.hotspot,[fx,fy,rx,ry]=foregroundRegions[id][state.page];
    const depth='--fx:'+fx+'%;--fy:'+fy+'%;--rx:'+rx+'%;--ry:'+ry+'%';
    return '<div class="film-scene '+book.atmosphere+'"><div class="film-camera"><img src="'+chapterImage(id,state.page)+'" alt="'+escape(sc.alt)+'" width="768" height="512"><div aria-hidden="true" class="film-depth" style="'+depth+'"><img alt="" src="'+chapterImage(id,state.page)+'"></div><div class="film-weather"  aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>'+button('look',icon('compass',22),'class="film-hotspot" style="--x:'+h.x+'%;--y:'+h.y+'%" aria-label="Explore the '+escape(h.object)+'"')+'<div class="film-scene-caption" aria-hidden="true">'+(state.page+1)+' / '+chapterCount(book)+'</div></div>';
  }
  function pages(){
    return illustration()+'<div class="film-panel"><div class="film-byline"><small>'+escape(book.title)+'</small>'+button('listen',icon('sound',18),'class="film-listen" aria-label="Read this chapter aloud"')+'</div><h2 tabindex="-1" data-film-heading>'+escape(page().name)+'</h2><p class="film-prose">'+passage(page().text,book.glossary)+'</p><details class="film-gloss"><summary>Story words</summary><div>'+Object.keys(book.glossary).map((word,i)=>button('word-'+i,escape(word))).join('')+'</div></details><p aria-live="polite" role="status" class="film-note">'+escape(helpCue)+'</p><div class="film-turn">'+button('prev',icon('back',17)+' Back','class="film-quiet" '+(state.page===0?'disabled':''))+(state.phase==='review'?button('return','Back to question','class="film-main"'):'')+(state.phase==='review'&&state.page===lastPage?'':button('next',(state.page===lastPage?'Finish the story':'Turn the page')+' '+icon('arrow',17),'class="'+(state.phase==='review'?'film-quiet':'film-main')+'"'))+'</div></div>';
  }
  function questionControls(item){
    const seed=(ctx.seed||1)+state.q*37;
    if(item.kind==='picture'||item.kind==='choice'){
      const options=shuffled(item.options,seed);
      return '<div class="'+(item.kind==='picture'?'film-pictures':'film-choices')+'">'+options.map((v,i)=>{
        const label=item.kind==='picture'?'<img alt="" src="'+chapterImage(id,v)+'"><span>'+escape(book.pages[v].name)+'</span>':escape(v);
        return button('answer-'+i,label);
      }).join('')+'</div>';
    }
    if(item.kind==='order'){
      return '<div class="film-sequence"><ol aria-label="Your sequence">'+item.steps.map((_,i)=>'<li>'+(state.order[i]!==undefined?escape(item.steps[state.order[i]]):'<span>Choose event '+(i+1)+'</span>')+'</li>').join('')+'</ol><div class="film-choicebank">'+shuffled(item.steps.map((_,i)=>i),seed).map(i=>button('step-'+i,escape(item.steps[i]),state.order.includes(i)?'disabled':'')).join('')+'</div></div><div class="film-turn">'+button('undo','Undo','class="film-quiet" '+(!state.order.length?'disabled':''))+button('check','Check order','class="film-main" '+(state.order.length!==item.steps.length?'disabled':''))+'</div>';
    }
    const numeric=item.kind==='number',bank=supportWords(id,item,ctx.grade,ctx.level);
    const support=bank.length?(bankOpen?'<div class="film-choicebank">'+shuffled(bank,seed).map(w=>button('bank-'+bank.indexOf(w),escape(w))).join('')+'</div>':button('bank','Show a word bank','class="film-quiet"')):'';
    return '<form class="film-written"><label for="film-response">'+(numeric?'Number of '+(id==='gardenbook'?'buckets':'cookies'):'Your answer')+'</label><div><input id="film-response" type="text" '+(numeric?'inputmode="numeric" pattern="[0-9]*"':'autocomplete="off"')+' maxlength="100" value="'+escape(state.written)+'"><button type="submit" class="film-main">Check answer</button></div></form>'+support;
  }
  function quiz(){
    const item=q();
    return '<div class="film-assessment"><div class="film-small-cover"><img src="'+chapterImage(id,3)+'" alt=""><div><small>'+escape(book.title)+'</small><strong>Story journal</strong></div></div><div class="film-panel"><div class="film-byline"><small>Question '+(state.q+1)+' of '+questions.length+'</small>'+button('listen',icon('sound',18),'class="film-listen" aria-label="Read the question aloud"')+'</div><h2 tabindex="-1" data-film-heading>'+escape(item.prompt)+'</h2>'+(state.solved?'<div class="film-insight"><strong>That fits the story.</strong><p>'+escape(item.why)+'</p></div>'+button('advance',(state.q===lastQuestion?'Close my journal':'Next question')+' '+icon('arrow',17),'class="film-main"'):questionControls(item)+'<p class="film-note" role="status" aria-live="polite">'+escape(helpCue)+'</p>'+button('review',icon('book',17)+' Look back at the story','class="film-quiet"'))+'</div></div>';
  }
  function draw(){root.innerHTML='<section class="film-reader">'+(state.phase==='cover'?cover():state.phase==='quiz'?quiz():pages())+'</section>';
    ctx.stage?.draw(s=>{
      scenery=stageBook(s,{id,book,state,questions,root,save,helpCue,readingModes});
    });
  }
  function assess(value) {
    if(state.phase!=='quiz'||state.solved)return;
    if(!checkResponse(q(),value)){
      save({mistakes:state.mistakes+1,...(q().kind==='order'?{order:[]}: {})});
      ctx.mistake('Look for a clue in the story, then try again.');
      if(q().kind==='order')draw();
      onNote(q().kind==='short'?'Try the word or object from the story. You can open its page for a clue.':'Try again, or look back at the story.');
      return;
    }
    stop();
    const evidence=[...state.evidence];
    evidence[state.q]={type:q().kind,firstTry:state.mistakes===0,lookedBack:state.assisted};
    save({solved:true,evidence});
    ctx.sound('success');draw();
    root.querySelector('[data-film="advance"]')?.focus({preventScroll:true});
    if(state.mode!=='Read by Myself')ctx.say(q().why);
  }
  function activate(e){
    const el=e.target.closest('[data-film]');if(!el||!root.contains(el)||el.disabled)return;
    const action=el.dataset.film;
    if(action.startsWith('mode-')){save({mode:readingModes[Number(action.slice(5))]});draw();root.querySelector('[data-film="'+action+'"]')?.focus({preventScroll:true});return}
    if(action==='begin'){go({phase:'pages',page:0},{read:true});return}
    if(action==='listen'){state.phase==='quiz'?(state.solved?ctx.say(q().why):readPrompt(true)):readChapter(true);return}
    if(action==='look'){const text=page().hotspot.discovery;onNote(text);ctx.sound('collect');if(state.mode!=='Read by Myself')ctx.say(text);return}
    if(action.startsWith('word-')){const word=Object.keys(book.glossary)[Number(action.slice(5))];const msg=word+' — '+book.glossary[word];onNote(msg);if(state.mode!=='Read by Myself')ctx.say(msg);return}
    if(action==='prev'){go({page:Math.max(0,state.page-1)},{read:true});return}
    if(action==='next'){
      if(state.page<lastPage){go({page:state.page+1},{read:true});return}
      if(state.phase==='pages')go({phase:'quiz',q:0},{read:true});return;
    }
    if(action==='review'){ctx.helpUsed?.();go({phase:'review',page:q().page,assisted:true},{read:true});return}
    if(action==='return'){go({phase:'quiz'},{read:true});return}
    if(action==='advance'&&state.solved){
      if(state.q===lastQuestion){if(!alive)return;alive=false;stop();ctx.complete('You finished '+book.title+' and its story journal.');return}
      go({q:state.q+1,solved:false,written:'',order:[],mistakes:0,assisted:false},{read:true});return
    }
    if(action.startsWith('answer-')){assess(shuffled(q().options,(ctx.seed||1)+state.q*37)[Number(action.slice(7))]);return}
    if(action.startsWith('step-')){const i=Number(action.slice(5));if(!state.order.includes(i)){save({order:[...state.order,i]});draw()}return}
    if(action==='bank'){if(!bankOpen){ctx.helpUsed?.();save({assisted:true});bankOpen=true;draw()}return}
    if(action.startsWith('bank-')){const bank=supportWords(id,q(),ctx.grade,ctx.level);const word=bank[Number(action.slice(5))];if(word){save({written:word});draw();root.querySelector('.film-written button')?.focus({preventScroll:true})}return}
    if(action==='undo'){save({order:state.order.slice(0,-1)});draw();return}
    if(action==='check')assess(state.order);
  }
  function parallax(e){
    const scene=e.target.closest('.film-scene');
    if(!scene||!alive||ctx.profile?.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const bounds=scene.getBoundingClientRect();
    scene.style.setProperty('--film-dx',((e.clientX-bounds.left)/bounds.width*2-1)*2+'px');
    scene.style.setProperty('--film-dy',((e.clientY-bounds.top)/bounds.height*2-1)*1.5+'px');
  }
  function input(e){if(e.target.id==='film-response')save({written:e.target.value.slice(0,100)})}
  function submit(e){if(!e.target.matches('.film-written'))return;e.preventDefault();const text=e.target.querySelector('input').value;if(text.trim())assess(text);else onNote('Write an answer first.')}
  ctx.hint(()=>state.phase==='quiz'?'Try looking back at “'+book.pages[q().page].name+'.”':state.phase==='cover'?'Choose how you want to read, then open the book.':ctx.stage?'Try touching the objects near the golden star.':'Look for the little compass on the picture to discover more.');
  root.addEventListener('pointermove',parallax,{passive:true});root.addEventListener('click',activate);root.addEventListener('input',input);root.addEventListener('submit',submit);draw();
  return ()=>{alive=false;stop();root.removeEventListener('pointermove',parallax);root.removeEventListener('click',activate);root.removeEventListener('input',input);root.removeEventListener('submit',submit)};
}
export const cinemaGames=Object.fromEntries(Object.keys(cinemaBooks).map(id=>[id,ctx=>openBook(ctx,id)]));
