import {fossilClues,fossilIntro,fossilFinish,cleanFossilDraft} from './fossil-chapter-data.mjs';
import {fossilArtwork} from './fossil-art.mjs';
import {icon,escapeText as esc} from './icons.js';
import {petImage} from './pet-catalog.js';

const button=(action,label,{value='',primary=false}={})=>'<button type="button" class="fossil-button'+(primary?' fossil-primary':'')+'" data-fossil-action="'+action+'" data-value="'+value+'">'+label+'</button>';
const gemSymbols={shell:'◉',strata:'≋',bone:'◇'};
export function renderFossilChapter(root,profile,api) {
 const draft=cleanFossilDraft(profile.missingFossil);
 let lessonOpen=false,hint=0,response='',transferOpen=false;
 const saved=()=>{profile.missingFossil=cleanFossilDraft(draft);api.save?.()};
 const done=()=>fossilClues.every(c=>draft.clues[c.id].solved);
 const count=()=>fossilClues.filter(c=>draft.clues[c.id].solved).length;
 const clue=()=>fossilClues.find(c=>c.id===draft.view);
 const pet=()=>'<div class="fossil-pet"><img src="'+petImage(profile.pet,'happy')+'" alt="" width="64" height="64"><div><strong>'+esc(profile.petName||'Pip')+'</strong><span>Your museum guide</span></div></div>';
 const next=(view)=>{
   api.cancel?.();draft.view=view;lessonOpen=false;hint=0;response='';transferOpen=false;saved();draw();
   root.querySelector('[data-fossil-heading]')?.focus();
 };
 const audioTools=(caption)=>'<div class="fossil-audio" aria-label="Narration controls">'+button('listen',icon('sound',17)+' Listen')+
    button('pause','Pause narration')+button('replay','Replay')+'</div><p class="fossil-caption">'+esc(caption)+'</p>';
 const caption=()=>draft.view==='lobby'?fossilIntro[1]:draft.view==='exhibit'?fossilFinish[1]:clue().lesson[1];
 const play=()=>{
   if(profile.voice===false){
      const el=root.querySelector('[data-fossil-announcement]');
      if(el)el.textContent='Narration is muted. Turn it on using the speaker at the top; the caption is always here.';
      return;
   }
   root.querySelector('[data-fossil-action="pause"]').textContent='Pause narration';
   api.listen?.(caption());
 };
 const cards=()=>'<div class="fossil-clue-grid">'+fossilClues.map(c=>{
   const solved=draft.clues[c.id].solved;
   return '<button type="button" class="fossil-card" data-fossil-action="go" data-value="'+c.id+'"><span class="fossil-card-symbol" aria-hidden="true">'+gemSymbols[c.icon]+'</span><span><strong>'+esc(c.title)+'</strong><small>'+esc(c.short)+'</small><small class="fossil-card-state">'+(solved?'Clue collected ✓':'Ready to explore')+'</small></span></button>';
 }).join('')+'</div>';
 function lobby(){
   return '<div class="fossil-hero">'+fossilArtwork('lobby')+'<div class="fossil-title"><p>Story Loft · Museum chapter</p><h1 tabindex="-1" data-fossil-heading>The Missing Fossil</h1></div></div>'+
   '<div class="fossil-panel">'+pet()+audioTools(fossilIntro[1])+'<h2>Choose any clue room</h2>'+cards()+
   (done()?button('go','Open the finished exhibit',{value:'exhibit',primary:true}):'')+'</div>';
 }
 function options(item,action){
   return '<div class="fossil-options">'+item.options.map(([id,label])=>button(action,esc(label),{value:id})).join('')+'</div>';
 }
 function scene(c){
   const status=draft.clues[c.id];
   const grade=profile.grades?.science??2;
   const question=grade>=3||profile.difficulty>=4?c.expert:c.question;
   const lesson=lessonOpen?'<section class="fossil-lesson" aria-label="Learn with your pet"><h2>Learn with your pet</h2>'+
      fossilArtwork(c.id)+audioTools(c.lesson[1])+button('teach-close','Back to the question')+'</section>':'';
   const clueText=hint?'<p class="fossil-hint"><strong>Clue '+hint+':</strong> '+esc(c.hints[hint-1])+'</p>':'';
   const transfer=status.transfer?'<p class="fossil-why"><strong>Bonus solved.</strong> '+esc(c.transfer.why)+'</p>':
      transferOpen?'<div class="fossil-transfer"><h3>'+esc(c.transfer.question)+'</h3>'+options(c.transfer,'transfer')+'</div>':button('another','Try a new example');
   const questionArt=c.id==='traces'?fossilArtwork('leaves'):c.id==='layers'?fossilArtwork('layers'):
     fossilArtwork('puzzle');
   return '<div class="fossil-panel">'+pet()+'<p class="fossil-eyebrow">Clue room · Any order</p><h1 tabindex="-1" data-fossil-heading>'+esc(c.title)+'</h1>'+
      '<p>'+esc(c.narrative)+'</p>'+
      (status.solved?(c.id==='assembly'?'<div class="fossil-fitted">'+fossilArtwork('assembly')+'</div>':'')+'<p class="fossil-why"><strong>Clue collected: '+esc(c.exhibit)+'.</strong> '+esc(c.explanation)+'</p>'+transfer:
       lesson+'<section id="fossil-question" aria-label="Solve the clue">'+questionArt+
        '<h2>'+esc(question)+'</h2>'+options(c,'answer')+'<div class="fossil-audio">'+
        (!lessonOpen?button('teach','Teach me'):'')+button('hint',hint?'Another hint':'Get a hint')+'</div>'+clueText+'</section>')+
      '<div class="fossil-audio">'+button('go','Choose another room',{value:'lobby'})+
      (done()?button('go','Open the finished exhibit',{value:'exhibit',primary:true}):'')+'</div></div>';
 }
 function exhibit(){
   return '<div class="fossil-hero">'+fossilArtwork('exhibit')+'<div class="fossil-title"><p>Museum gallery · Exhibit restored</p><h1 tabindex="-1" data-fossil-heading>The Fossil Exhibit</h1></div></div>'+
   '<div class="fossil-panel">'+pet()+audioTools(fossilFinish[1])+'<ul class="fossil-exhibit">'+fossilClues.map(c=>
     '<li><span aria-hidden="true">'+gemSymbols[c.icon]+'</span><div><strong>'+esc(c.exhibit)+'</strong><p>'+esc(c.explanation)+'</p></div></li>').join('')+
   '</ul>'+button('go','Revisit the clue rooms',{value:'lobby'})+'</div>';
 }
 function draw(){
   root.innerHTML='<section class="fossil-chapter"><p class="fossil-progress">'+count()+' of 3 clues collected <progress max="3" value="'+count()+'" aria-label="Clues collected"></progress></p>'+
    (draft.view==='lobby'?lobby():draft.view==='exhibit'?exhibit():scene(clue()))+
    '<p data-fossil-announcement class="fossil-announcement" role="status">'+esc(response)+'</p></section>';
 }
 function redraw(focusQuery){
   draw();root.querySelector(focusQuery)?.focus();
 }
 function click(e){
   const b=e.target.closest('[data-fossil-action]');if(!b||!root.contains(b))return;
   const {fossilAction:action,value}=b.dataset,c=clue(),status=c&&draft.clues[c.id];
   if(action==='go'){
      if(value==='exhibit'&&!done())return;
      if(value==='lobby'||value==='exhibit'||fossilClues.some(row=>row.id===value))next(value);
      return;
   }
   if(action==='listen'||action==='replay'){play();return;}
   if(action==='pause'){b.textContent=api.pause?.()?'Resume narration':'Pause narration';return;}
   if(!c)return;
   if(action==='teach'){lessonOpen=true;response='';redraw('[data-fossil-action="listen"]');if(profile.audio5?.auto!==false&&profile.voice!==false)play();return;}
   if(action==='teach-close'){api.cancel?.();lessonOpen=false;redraw('[data-fossil-action="answer"]');return;}
   if(action==='hint'){hint=Math.min(c.hints.length,hint+1);response=c.hints[hint-1];redraw('[data-fossil-action="hint"]');return;}
   if(action==='another'&&status.solved){transferOpen=true;response='';redraw('[data-fossil-action="transfer"]');return;}
   if(action==='answer'&&!status.solved&&c.options.some(x=>x[0]===value)){
      if(value===c.correct){
        api.cancel?.();status.solved=true;api.sound?.('collect');response='Clue collected: '+c.exhibit+'.';saved();redraw('[data-fossil-action="another"]');
      }else{
        hint=Math.min(c.hints.length,hint+1);response='Try again. '+c.hints[hint-1];redraw('[data-fossil-action="answer"][data-value="'+value+'"]');
      }
      return;
   }
   if(action==='transfer'&&status.solved&&transferOpen&&!status.transfer&&c.transfer.options.some(x=>x[0]===value)){
      if(value===c.transfer.correct){
        status.transfer=true;api.sound?.('collect');response='Bonus solved. '+c.transfer.why;saved();redraw('[data-fossil-action="go"]');
      }else{response='Try again. Think about the clue you just collected.';redraw('[data-fossil-action="transfer"][data-value="'+value+'"]');}
   }
 }
 root.addEventListener('click',click);draw();
 return ()=>{root.removeEventListener('click',click);api.cancel?.()};
}
