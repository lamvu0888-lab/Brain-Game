import {renderDailyPreferences,resetToday,resetCalendarLearning} from './daily4.js';
import {resetVillageLayout} from './village4-model.js';
import {resetDescriptions,resetExplorer,readBackup,downloadExplorer,renameExplorer} from './profile4.js';
import {ensurePetState} from './pet-catalog.js';
import { missions } from './catalog.js';
import { persist, makeProfile, blueprints, outfits, learningStage } from './journal.js';
import { island, mascot, stamp, blueprintsName } from './community-art.js';

const escapeText = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const cap = s => s[0].toUpperCase()+s.slice(1);
const choices = (values, current) => values.map(([id,label])=>`<option value="${escapeText(id)}" ${String(id)===String(current)?'selected':''}>${escapeText(label)}</option>`).join('');
const input = (key,label,value,values) => `<label class="cq-select"><span>${label}</span><select data-setting="${key}">${choices(values,value)}</select></label>`;
const toggle = (key,label,on)=>`<label class="cq-toggle"><input type="checkbox" data-setting="${key}" ${on?'checked':''}><span>${label}</span></label>`;
const numberOptions = (first,last)=>Array.from({length:last-first+1},(_,i)=>[i+first,i+first]);
const group = (title,body,open=false)=>`<details class="cq-group"${open?' open':''}><summary>${title}</summary><div>${body}</div></details>`;
const decorations=['pine','flowers','path','bench'];

function lessonEvidence(p) {
  const map = new Map();
  for(const rec of Object.values(p.records)) {
    const key = rec.skill+'@'+rec.grade;
    const t=map.get(key)||{skill:rec.skill,grade:rec.grade,total:0,independent:0,attempts:0,hints:0,first:0,last:0,recent:[],due:Infinity,reading:0,listening:0};
    for(const field of ['total','independent','attempts','hints','first','reading','listening'])t[field]+=rec[field]||0;
    t.last=Math.max(t.last,rec.last);t.due=Math.min(t.due,rec.due);
    t.recent=[...t.recent,...rec.recent].sort((a,b)=>a.date-b.date).slice(-12);map.set(key,t);
  }
  return [...map.values()].sort((a,b)=>b.last-a.last);
}
import {mountSoundPanel} from "./sound-panel5.js";

export function renderCommunity(root,page,state,api) {
  let p=state.profiles[state.active];
  let mode='visit',selected='cottage',message='',gateOpen=false,celebrate=false;
  const say = text=>{if(p.voice)api.say?.(text)};
  const save = ()=>api.save?api.save():persist(state);
  const $ = sel=>root.querySelector(sel);
  const all = sel=>[...root.querySelectorAll(sel)];
  const heading = (title,sub)=>`<header class="cq-heading"><h1>${title}</h1><p>${sub}</p></header>`;
  const dataText = (sel,text)=>{const node=$(sel);if(node)node.textContent=text;};
  function drawWorld() {
    const next = blueprints.filter(b=>!p.unlocked.includes(b.id)).map(b=>({...b,credits:Object.values(p.records).filter(r=>r.id===b.activity).reduce((s,r)=>s+r.independent,0)})).sort((a,b)=>b.credits/b.required-a.credits/a.required);
    root.innerHTML=`<section class="cq-page cq-world">${heading(escapeText(p.name)+'’s island','Your buildings open adventures. Tap a plot to visit or build.')}
      <div class="cq-board">${island(p)}</div><div class="cq-paper">
      <div class="cq-mode" aria-label="Island tools"><button data-mode="visit" aria-pressed="${mode==='visit'}">Explore</button><button data-mode="build" aria-pressed="${mode==='build'}">Build &amp; decorate</button></div>
      <p class="cq-message" role="status">${escapeText(message||(mode==='build'?'Choose a piece, then tap a free plot.':'Visit your cottage to choose something to build.'))}</p>
      ${mode==='build'?`<div class="cq-palette">${[...p.unlocked,...decorations].map(id=>`<button class="cq-piece" data-piece="${id}" aria-pressed="${id===selected}">${stamp(id)}<span>${escapeText(blueprintsName(id))}</span></button>`).join('')}</div>`:''}
      ${next[0]?`<div class="cq-next">${stamp(next[0].id)}<div><b>Build the ${escapeText(next[0].name.toLowerCase())}</b><p>Finish ${escapeText(missions[next[0].activity]?.title||next[0].activity)} independently. ${next[0].credits} of ${next[0].required} discoveries.</p></div><button data-practice="${next[0].activity}">Play</button></div>`:''}</div></section>`;
    all('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;message='';drawWorld()});
    all('[data-piece]').forEach(b=>b.onclick=()=>{selected=b.dataset.piece;message='Tap an empty plot to place the '+blueprintsName(selected).toLowerCase()+'.';drawWorld()});
    all('[data-lot]').forEach(b=>{
      const handle=()=>{
        const lot=Number(b.dataset.lot), occupant=Object.keys(p.homeLots).find(k=>p.homeLots[k]===lot);
        if(mode==='visit') {
          const building=blueprints.find(x=>x.id===occupant);
          if(building?.activity){api.play(building.activity);return;}
          mode='build';message='Choose a piece for the island.';
          if(occupant)selected=occupant;
        } else if(occupant && occupant!==selected) {
          selected=occupant;message='Tap an empty plot to move the '+blueprintsName(occupant).toLowerCase()+'.';
        } else if(decorations.includes(selected)) {
          if(p.decorations[lot]===selected){delete p.decorations[lot];message='The plot is clear.';}
          else {p.decorations[lot]=selected;message=blueprintsName(selected)+' placed.';}
          save();api.sound?.('build');
        } else if(p.unlocked.includes(selected)) {
          p.homeLots[selected]=lot;delete p.decorations[lot];save();api.sound?.('build');
          message=blueprintsName(selected)+' is ready.';
        }
        drawWorld();
        if(mode==='build') {
          const plot=$('[data-lot="'+lot+'"]');plot?.focus({preventScroll:true});
          plot?.classList.add('cq-constructed');
        }
      };
      b.onclick=handle;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();handle();}};
    });
    all('[data-practice]').forEach(b=>b.onclick=()=>api.play(b.dataset.practice));
  }
  function drawPet(){
    const stage=p.stars>=90?2:p.stars>=30?1:0;
    root.innerHTML=`<section class="cq-page cq-pet">${heading('Meet '+escapeText(p.petName),'Your trail companion')}
    <div class="cq-habitat">${meadowScene()}${mascot(p.pet,p.petScarf,stage)}
    <button data-hello class="cq-hello">Say hello</button></div>
    <div class="cq-paper"><h2>Dress for the trail</h2>
    <div class="cq-settingline"><span>Companion</span><div class="cq-mode"><button data-species="fox" aria-pressed="${p.pet==='fox'}">Fox</button><button data-species="dino" aria-pressed="${p.pet==='dino'}" ${p.stars<30?'disabled':''}>Dinosaur</button></div></div>
    <div class="cq-settingline"><span>Companion scarf</span><div class="cq-colors">${colorButtons('scarf',p.petScarf)}</div></div>
    <div class="cq-settingline"><span>Explorer jacket</span><div class="cq-colors">${colorButtons('jacket',p.outfit)}</div></div>
    ${stage>=2?`<div class="cq-settingline"><span>Explorer cap</span><div class="cq-mode"><button data-hat="trail" aria-pressed="${p.hat!=='gold'}">Trail cap</button><button data-hat="gold" aria-pressed="${p.hat==='gold'}">Golden cap</button></div></div>`:''}
    <p class="cq-message" role="status">${escapeText(message||(stage===0?'Find 30 stars to meet the dinosaur companion.':stage===1?'Find 90 stars for a ranger hat.':'Your companion has earned the ranger hat.'))}</p>
    </div></section>`;
    if(celebrate)$('.cq-critter')?.classList.add('cq-pet-wave');
    $('[data-hello]').onclick=()=>{
      const responses=['Shall we pack cookies for the next picnic?','I wonder which path you’ll choose today.','My favorite part of exploring is going with you!'];
      const text=p.petName+' says, “'+responses[Math.floor(Math.random()*responses.length)]+'”';
      dataText('.cq-message',text);say(text);api.sound?.('pet');
      const art=$('.cq-critter');art.classList.remove('cq-pet-wave');void art.getBoundingClientRect();art.classList.add('cq-pet-wave');
    };
    all('[data-species]').forEach(b=>b.onclick=()=>{if(b.disabled)return; p.pet=b.dataset.species;p.petName=p.pet==='dino'?'Dino':'Pip';message='';celebrate=true;save();drawPet()});
    all('[data-hat]').forEach(b=>b.onclick=()=>{p.hat=b.dataset.hat;save();message='Your explorer cap is saved.';drawPet()});
    all('[data-scarf],[data-jacket]').forEach(b=>b.onclick=()=>{if(b.dataset.scarf)p.petScarf=b.dataset.scarf;else p.outfit=b.dataset.jacket;save();celebrate=false;message='Trail colors saved.';drawPet()});
  }
  let releasePanel;
  function drawParents(){
    releasePanel?.();
    if(!gateOpen){
      root.innerHTML=`<section class="cq-page cq-gate">${heading('Parent settings','Grown-ups can adjust the adventure and see learning progress here.')}
      <form class="cq-paper" data-gate><label for="cq-answer">What is 9 × 6?</label>
      <input id="cq-answer" inputmode="numeric" autocomplete="off" required maxlength="3">
      <button type="submit" class="cq-primary">Open settings</button><p role="status" class="cq-message"></p></form></section>`;
      $('[data-gate]').onsubmit=e=>{e.preventDefault();if($('#cq-answer').value.trim()!=='54'){dataText('.cq-message','Try the multiplication again.');$('#cq-answer').select();return;}gateOpen=true;drawParents()};return;
    }
    const records=lessonEvidence(p), levels=numberOptions(1,5);
    const due=records.filter(r=>r.due<=Date.now() || (r.recent.length>=2 && r.recent.slice(-2).every(x=>!x.independent))).slice(0,3);
    const profileControls=`<label class="cq-select"><span>Active explorer</span><select data-profile>${choices(state.profiles.map((q,i)=>[i,q.name]),state.active)}</select></label>
      <form class="cq-inline" data-add><label><span>New explorer</span><input name="name" placeholder="First name or nickname" maxlength="32" required></label><button type="submit">Add</button></form>`;
    const manage=`<form class="cq-inline" data-rename><label><span>Explorer nickname</span><input name="name" maxlength="32" required value="${escapeText(p.name)}"></label><button type="submit">Save name</button></form>
      <button type="button" data-revisit>Revisit explorer setup</button><p class="cq-note">Choose an explorer, companion and house again. Keep your learning, stars and village.</p>
      <div class="pf-backups"><button data-export>Export explorer backup</button><label class="pf-import">Import a backup as another explorer<input type="file" accept=".json,application/json" data-import></label></div>
      <p class="cq-note">A backup contains this explorer’s saved game on your device. Import creates a separate explorer.</p>
      <div class="pf-resets">${[['learning','Reset learning progress'],['daily','Reset today’s mission'],['layout','Reset village layout'],['entire','Reset entire explorer'],['delete','Delete explorer']].map(([key,title])=>`<button type="button" data-reset="${key}">${title}</button>`).join('')}</div>
      <div data-confirm-area></div><p role="status" class="cq-note" data-manage-message></p>`;
    const overrides=[[0,'Use starting challenge'],...levels];
    const settings=['math','science','english'].map(s=>input('grade-'+s,cap(s)+' grade',p.grades[s],levels)).join('')+
      input('preferredSubject','Subject priority',p.preferredSubject,[['any','Balanced'],...['math','english','science','logic'].map(s=>[s,cap(s)])])+
      input('favorite','Favorite mission',p.favorite,[['any','Mix it up'],...Object.entries(missions).filter(([id])=>id!=='check').map(([id,m])=>[id,m.title])])+
      input('duration','Adventure length',p.duration,[[5,'Short · about 5 min'],[10,'Regular · about 10 min'],[15,'Long · about 15 min']])+
      input('storyDifficulty','Story challenge',p.storyDifficulty,overrides)+
      input('difficulty','Starting challenge',p.difficulty,[[1,'1 · Gentle'],[2,'2 · Steady'],[3,'3 · Stretch'],[4,'4 · Advanced'],[5,'5 · Expert']])+
      toggle('adaptive','Adjust challenge within each grade',p.adaptive)+toggle('independent','Include an independent field note',p.independent);
    const weights=Array.from({length:11},(_,i)=>[i*10,i*10+'%']);
    const numbers=input('table','Multiplication and division table',p.table,[[0,'Vary with grade'],...numberOptions(1,12).map(([v])=>[v,'Table of '+v])])+
      input('wordDifficulty','Word problem challenge',p.wordDifficulty,overrides)+
      input('wordWeight','Word problem preference',p.wordWeight,weights)+
      input('arithmeticWeight','Arithmetic preference',p.arithmeticWeight,weights.filter(([v])=>v<=100-p.wordWeight))+
      `<p class="cq-note" data-logic>Logic and patterns · ${100-p.wordWeight-p.arithmeticWeight}%</p><p class="cq-note">These weights apply when an adventure can choose among different math activities. A destination or story can request a specific mission.</p>`;
    root.innerHTML=`<section class="cq-page cq-parent">${heading('Parent settings','Changes are saved on this device. New rounds use the selected grades.')}
      ${group('Explorers',profileControls)}
      ${group('Daily adventure and weekly project','<div data-daily-prefs></div>')}
      ${group('Manage profile and backups',manage)}
      ${group('Learning preferences',settings,true)}
      ${group('Math settings',numbers)}
      ${group('Sound and motion',toggle('voice','Character voices',p.voice)+toggle('sfx','Interaction sounds',p.sfx)+toggle('music','Island music',p.music)+toggle('reducedMotion','Gentle motion',p.reducedMotion)+'<div data-sound-panel></div>')}
      ${group('Learning record',records.length?`<p class="cq-note">Independent means completed without a hint or a retry. Each result reflects a particular mission. Consistency requires independent success on more than one day.</p>
        ${due.length?`<p class="cq-recommend"><b>Practice next</b> ${due.map(r=>escapeText(r.skill)+' (grade '+r.grade+')').join(', ')}.</p>`:''}
        <div class="cq-records">${records.map(r=>`<article><div><b>${escapeText(r.skill)}</b><span>Grade ${r.grade} · ${learningStage(r)}</span></div>
        <p>${r.independent} independent / ${r.total} finished · ${r.hints} hints · ${r.attempts} attempts · ${Math.round(100*r.first/r.total)}% first try${r.reading+r.listening?' · '+r.reading+' read / '+r.listening+' listened':''}</p></article>`).join('')}</div>`:'<p>Finish a mission to start a learning record. Previous stars and buildings carry over.</p>',true)}
      ${Object.keys(p.vocabulary).length?group('Vocabulary notebook','<div class="cq-records">'+Object.entries(p.vocabulary).map(([word,v])=>'<article><b>'+escapeText(cap(word))+'</b><p>'+v.independent+' independently spelled / '+v.total+' completions</p></article>').join('')+'</div>'):''}
      <p class="cq-message" aria-live="polite"></p></section>`;
    releasePanel=mountSoundPanel($('[data-sound-panel]'),p,api.audio,save);
    renderDailyPreferences($('[data-daily-prefs]'),p,save);
    const changedActive=()=>{
      p=state.profiles[state.active];save();api.refresh?.();
      if(!p.onboardingComplete && api.onboarding){api.onboarding();return;}
      drawParents();
    };
    $('[data-profile]').onchange=e=>{state.active=Number(e.target.value);changedActive()};
    $('[data-add]').onsubmit=e=>{
      e.preventDefault();const name=new FormData(e.target).get('name').trim();
      if(!name)return;
      state.profiles.push(makeProfile(name));state.active=state.profiles.length-1;changedActive();
    };
    $('[data-rename]').onsubmit=e=>{
      e.preventDefault();
      if(!renameExplorer(p,new FormData(e.target).get('name'))){dataText('[data-manage-message]','Enter a name of up to 32 characters.');return;}
      $('[data-profile]').options[state.active].textContent=p.name;
      save();api.refresh?.();dataText('[data-manage-message]','Name saved.');
    };
    $('[data-revisit]').onclick=()=>{
      p.arrival={step:0,name:p.name==='Explorer'?'':p.name,pet:p.pet,petName:p.petName,explorer:p.explorer,house:p.house,revisit:true};
      p.onboardingComplete=false;save();api.onboarding?.();
    };
    $('[data-export]').onclick=()=>{downloadExplorer(p);dataText('[data-manage-message]','Your explorer backup is ready to save.')};
    $('[data-import]').onchange=async e=>{
      const el=e.currentTarget,file=el.files[0];if(!file)return;
      const owner=p.uid;el.value='';
      try{
        if(file.size>4*1024*1024)throw Error('This backup exceeds the supported size.');
        const restored=readBackup(await file.text());
        if(!root.isConnected || state.profiles[state.active]?.uid!==owner)return;
        const area=$('[data-confirm-area]');if(!area)return;
        area.innerHTML='<section class="pf-confirm"><h3>Restore '+escapeText(restored.name)+'?</h3><p>Open a new explorer with '+restored.stars+' stars. Other explorers keep their progress.</p><button data-restore>Restore copy</button> <button data-cancel>Cancel</button></section>';
        area.querySelector('[data-restore]').onclick=()=>{state.profiles.push(restored);state.active=state.profiles.length-1;changedActive()};
        area.querySelector('[data-cancel]').onclick=()=>area.replaceChildren();
        area.querySelector('[data-restore]').focus();
      }catch(error){dataText('[data-manage-message]',error.message||'This backup could not be read.');}
    };
    all('[data-reset]').forEach(btn=>btn.onclick=()=>{
      const scope=btn.dataset.reset,area=$('[data-confirm-area]');
      const exactName=scope==='entire'||scope==='delete';
      area.innerHTML='<form class="pf-confirm"><h3>'+escapeText(btn.textContent)+' for '+escapeText(p.name)+'?</h3><p>'+escapeText(resetDescriptions[scope])+'</p><button type="button" data-copy>Save a backup first</button>'+
        (exactName?'<label>Type the explorer’s name to confirm<input data-confirm-name autocomplete="off" required maxlength="32"></label>':'')+
        '<div><button type="submit" data-confirm-reset>Confirm '+(scope==='delete'?'deletion':'reset')+'</button> <button type="button" data-cancel>Cancel</button></div><p role="status" data-confirm-message></p></form>';
      area.querySelector('[data-copy]').onclick=()=>downloadExplorer(p);
      area.querySelector('[data-cancel]').onclick=()=>{area.replaceChildren();btn.focus()};
      area.querySelector('form').onsubmit=e=>{
        e.preventDefault();
        if(exactName&&area.querySelector('[data-confirm-name]').value.trim()!==p.name){dataText('[data-confirm-message]','Enter the explorer’s name as shown.');return;}
        // Record already earned species before clearing the evidence that unlocked them.
        if(scope==='learning')ensurePetState(p);
        resetExplorer(state,state.active,scope,{resetToday,resetCalendarLearning,resetVillageLayout});
        if(scope==='entire'||scope==='delete'){changedActive();return;}
        save();drawParents();dataText('.cq-message','Changes saved for '+p.name+'.');
      };
      (area.querySelector('[data-confirm-name]')||area.querySelector('[data-cancel]')).focus();
    });
    all('[data-setting]').forEach(el=>el.onchange=()=>{
      const key=el.dataset.setting;
      if(key.startsWith('grade-'))p.grades[key.slice(6)]=+el.value;
      else if(el.type==='checkbox')p[key]=el.checked;
      else p[key]=typeof p[key]==='number'?Number(el.value):el.value;
      if(key==='wordWeight'||key==='arithmeticWeight') {
        p.arithmeticWeight=Math.min(p.arithmeticWeight,100-p.wordWeight);
        $('[data-setting=arithmeticWeight]').innerHTML=choices(weights.filter(([n])=>n<=100-p.wordWeight),p.arithmeticWeight);
        dataText('[data-logic]','Logic and patterns · '+(100-p.wordWeight-p.arithmeticWeight)+'%');
      }
      if(key==='voice' && !p.voice)globalThis.speechSynthesis?.cancel();
      if(key==='reducedMotion')document.documentElement.classList.toggle('gentle',p.reducedMotion);
      save();api.settingsChanged?.();dataText('.cq-message','Settings saved.');
    });
  }
  function colorButtons(key,current){return Object.entries(outfits).map(([id,label])=>`<button data-${key}="${id}" aria-pressed="${current===id}"><i class="cq-swatch cq-${id}"></i>${label}</button>`).join('');}
  if(page==='world')drawWorld();else if(page==='pet')drawPet();else drawParents();
  return ()=>releasePanel?.();
}
function meadowScene(){
 return `<svg class="cq-backdrop" viewBox="0 0 600 265" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><linearGradient id="cqSky" x2="0" y2="1"><stop stop-color="#a5d7d5"/><stop offset="1" stop-color="#f8eac3"/></linearGradient><g id="cqFir"><path d="m0 -67 -16 28h6l-14 24h7l-13 16q32 12 58 -2l-11 -14h6l-15 -24h6Z" fill="currentColor"/><path d="M-3 1v9h6V0" fill="#897453"/></g></defs>
 <rect width="600" height="265" fill="url(#cqSky)"/><circle cx="420" cy="57" r="31" fill="#ffedb0"/>
 <path d="M0 174 73 105 113 134 212 53 298 135 351 87 452 158 529 101 600 135v50H0Z" fill="#8eb0a0"/>
 <path d="m145 119 67 -66 47 45 -35 -18 -14 10 -11 -6Z" fill="#e9e9c5"/>
 <path d="M0 160Q95 114 202 160 330 197 443 145 540 109 600 137v128H0Z" fill="#8eb682"/>
 <g color="#6c9d77">${[22,46,79,102,485,527,554,580].map((x,i)=>`<use href="#cqFir" transform="translate(${x} ${161+i%4*5}) scale(${0.54+i%3*.17})"/>`).join('')}</g>
 <path d="M0 205q108 -58 209 -33 100 26 182 7 117 -26 209 5v81H0Z" fill="#a7c77e"/>
 <path d="M0 241q164 -51 302 -26 107 17 298 -16v66H0Z" fill="#94b86f"/>
 <path d="M307 200q-9 11 -69 23t-38 42h164q-97 -20 -43 -37t-14 -28" fill="#e6d7a2"/>
 <g color="#448868"><use href="#cqFir" transform="translate(40 216) scale(1.3)"/><use href="#cqFir" transform="translate(570 206) scale(1.15)"/></g>
 </svg>`;
}
