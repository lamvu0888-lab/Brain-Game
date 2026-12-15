import {readingStage} from './reading-3d.js';
import {art} from './reading-art.js';
import {shuffled, wordFor, sentenceFor, bookTitles, caseFor, chapters, questions, directions, robotBoard, move} from './reading-data.js';

const button=(act,label,style='',attrs='')=>`<button type="button" class="rd-btn ${style}" data-rd="${act}" ${attrs}>${label}</button>`;
const safeGrade=g=>Math.max(1,Math.min(5,Math.floor(g)||2));
function stage(ctx,defaults,render,action,details) {
  const root=ctx.root;
  let state={...defaults,...(ctx.draft||{})}, stopped=false, timer, dragged=null, tapSuppressed=0;
  const save=patch=>{Object.assign(state,patch);ctx.save({...state})};
  // Both views dispatch the same lesson commands. Only this controller owns
  // the seeded questions, answers, timers and draft saved to the journal.
  let scene,last;
  const choose=(key,drop)=>{
    const target=root.querySelector('[data-rd="'+key+'"]');
    if(stopped||!target||target.disabled)return;
    last=key;
    action(key,target,controls,drop);
  };
  const draw=()=>{
    if(stopped)return;
    root.innerHTML='<section class="rd-stage">'+render(state)+'</section>';
    ctx.stage?.draw(s=>{
      scene=readingStage(s,{id:ctx.id,state,root,choose,last,...details()});
      last=null;
    });
  };
  const controls={
    root,save,draw,state,animate:(...args)=>scene?.animate?.(...args),highlight:(...args)=>scene?.highlight?.(...args),done:text=>{if(!stopped){stopped=true;clearTimeout(timer);ctx.complete(text)}},
    later:(fn,ms)=>{clearTimeout(timer);timer=setTimeout(()=>{if(!stopped)fn()},ms)},
    cancel:()=>clearTimeout(timer),
    announce:text=>{const out=root.querySelector('[data-note]');if(out)out.textContent=text;scene?.announce?.(text)},
    say:text=>ctx.say(text)
  };
  const click=e=>{
    const target=e.target.closest('[data-rd]');
    if(stopped||!target||target.disabled||Date.now()<tapSuppressed||!root.contains(target))return;
    action(target.dataset.rd,target,controls);
  };
  const pd=e=>{
    const t=e.target.closest('[data-drag]');
    if(t&&!t.disabled&&root.contains(t)){dragged={t,x:e.clientX,y:e.clientY,id:e.pointerId};t.setPointerCapture?.(e.pointerId)}
  };
  const pm=e=>{if(dragged&&dragged.id===e.pointerId){const x=e.clientX-dragged.x,y=e.clientY-dragged.y;dragged.t.style.transform=`translate(${x}px,${y}px)`; dragged.t.style.zIndex=5}};
  const pu=e=>{
    if(!dragged||dragged.id!==e.pointerId)return;
    const {t,x,y}=dragged;
    t.style.transform='';t.style.zIndex='';dragged=null;
    if(e.type==='pointercancel')return;
    if(Math.hypot(e.clientX-x,e.clientY-y)>10){
      tapSuppressed=Date.now()+300;
      const hit=document.elementFromPoint(e.clientX,e.clientY);
      const drop=hit?.closest('[data-drop]');
      if(drop&&root.contains(drop))action(t.dataset.rd,t,controls,drop.dataset.drop);
    }
  };
  root.addEventListener('click',click);root.addEventListener('pointerdown',pd);root.addEventListener('pointermove',pm);root.addEventListener('pointerup',pu);root.addEventListener('pointercancel',pu);
  draw();return()=>{stopped=true;clearTimeout(timer);root.removeEventListener('click',click);root.removeEventListener('pointerdown',pd);root.removeEventListener('pointermove',pm);root.removeEventListener('pointerup',pu);root.removeEventListener('pointercancel',pu)};
}
const note=()=>'<p class="rd-note" role="status" data-note></p>';
const choices=(values,scope='answer')=>'<div class="rd-choices">'+values.map((c,i)=>button(scope+i,c)).join('')+'</div>';
function transfer(source, target, glyph) {
  if(!target||!source||matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('reduced-motion'))return;
  const a=source.getBoundingClientRect(),b=target.getBoundingClientRect();
  const piece=document.createElement('i');piece.className='rd-flight';piece.textContent=glyph;
  piece.style.left=(a.left+a.width/2)+'px';piece.style.top=(a.top+a.height/2)+'px';
  document.body.append(piece);
  if(!piece.animate){piece.remove();return}
  piece.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(calc(-50% + ${b.left+b.width/2-a.left-a.width/2}px),calc(-50% + ${b.top+b.height/2-a.top-a.height/2}px)) scale(.52)`,opacity:.4}],{duration:340,easing:'ease-in',fill:'forwards'}).onfinish=()=>piece.remove();
}
function tiles(ctx,isSentence) {
  const grade=safeGrade(ctx.grade), [word,meaning,example]=wordFor(grade,ctx.seed);
  const sentence=sentenceFor(grade,ctx.seed),target=isSentence?sentence.split(' '):word.toUpperCase().split('');
  let bank=shuffled(target.map((s,i)=>({s,i})),ctx.seed^991);
  if(bank.every((t,i)=>t.s===target[i]))bank=[...bank.slice(1),bank[0]];
  ctx.hint(()=>isSentence?'Start with the capital letter. Read your growing sentence aloud.':meaning+' Sound out the word from left to right.');
  return stage(ctx,{used:[]},s=>{
    const used=Array.isArray(s.used)?s.used:[];
    const output=used.map(i=>bank[i]?.s||'');
    const prompt=isSentence?'Couple the word cars to build a sentence.':'Feed Mallow the letters that spell this picture.';
    return `<div class="rd-scene ${!isSentence?"word-library":""} ${isSentence?'rd-rail':'rd-meadow'}"><div class="rd-cloud"></div><div class="rd-hill"></div><div class="rd-hill two"></div><div class="rd-witness ${isSentence?'engine':'monster'}" data-drop>${art(isSentence?'train':'monster',isSentence?'Island engine':'Mallow the green word monster')}</div>${isSentence?'':`<div class="rd-picture">${art(word,word)}</div>`}<div class="rd-floor"></div></div>
    <p class="rd-task">${prompt}</p>
    <div class="rd-answerline ${isSentence?'cars':''}" data-drop aria-label="Your answer">${target.map((t,i)=>`<span class="${i<output.length?'filled':''}">${output[i]||'&nbsp;'}</span>`).join('')}</div>
    <div class="rd-tiles">${bank.map((t,i)=>button('t'+i,t.s,'rd-tile',`data-drag="true" aria-label="Add ${t.s}" ${used.includes(i)?'disabled':''}`)).join('')}</div>
    <div class="rd-actions">${button('listen',isSentence?'Hear the sentence':'Hear the word')}${button('undo','Undo','',used.length?'':'disabled')}${button('check',isSentence?'Depart':'Feed Mallow','rd-primary',used.length===target.length?'':'disabled')}</div>${note()}`;
  },(id,el,c)=>{
    const used=c.state.used||[];
    if(/^t\d+$/.test(id)){let i=+id.slice(1);if(!bank[i]||used.includes(i)||used.length>=target.length)return;if(!ctx.stage)transfer(el,c.root.querySelector('[data-drop]'),bank[i].s);c.save({used:[...used,i]});ctx.sound('tap');c.draw()}
    else if(id==='listen')ctx.say(isSentence?sentence:word+'. '+meaning,undefined,'guide',true);
    else if(id==='undo'){c.save({used:used.slice(0,-1)});c.draw()}
    else if(id==='check'){
      if(used.length===target.length&&used.every((i,j)=>bank[i].s===target[j])){c.done(isSentence?'All aboard! '+sentence:word.toUpperCase()+'! '+example)}
      else {const miss=used.findIndex((i,j)=>bank[i].s!==target[j]);c.save({used:used.slice(0,Math.max(0,miss))});c.draw();const msg=isSentence?'Listen for what comes next. The matching cars stayed coupled.':'Try the next sound. Mallow kept the letters already in order.';ctx.mistake(msg);c.announce(msg)}
    }
  },()=>({bank,word,isSentence}));
}

function shelf(ctx,defaultBook) {
  const grade=safeGrade(ctx.grade),seed=ctx.seed>>>0;
  let busyReview=false;
  const supported=()=>typeof window!=='undefined'&&'speechSynthesis' in window;
  const stop=()=>{if(ctx.stopSpeech)ctx.stopSpeech();else if(supported())speechSynthesis.cancel()};
  const initial={book:defaultBook,phase:'shelf',mode:'Read to Me',page:0,q:0,route:'',find:false,boards:0};
  const current=(s)=>chapters(s.book,s.route);
  ctx.hint(()=> 'Look back at the scene where the event happened. Look for who acted, why they acted, and what changed.');
  const read=(c,override=false)=>{
    if(c.state.mode==='Read by Myself'&&!override)return;
    const txt=current(c.state)[c.state.page];
    ctx.say(txt,(index,length)=>{
      if(!c.root.isConnected||c.state.mode!=='Read Along')return;
      c.highlight(index,length);
      for(const piece of c.root.querySelectorAll('[data-offset]')){
        const start=+piece.dataset.offset,end=start+piece.textContent.length;
        piece.classList.toggle('spoken',start<index+(length||1)&&end>index);
      }
    },'narrator',override)
  };
  const passage=(txt)=>{
    let off=0;
    return txt.split(/(\s+)/).map(w=>{const o=off;off+=w.length;return w.trim()?`<span data-offset="${o}">${w}</span>`:w}).join('')
  };
  const panorama=(s)=>{
    const pool=s.book==='pool', bridge=s.book==='dragon'&&s.page===2&&!busyReview;
    const selectable=s.page===0&&s.book==='dragon'&&!s.find&&!busyReview;
    return `<div class="rd-scene rd-storypic ${pool?'pool':s.book==='dragon'?'forest quest':'forest'} rd-page${s.page}">
      ${pool?`<div class="rd-cloud"></div><div class="rd-ledges"></div><div class="rd-tide"></div><div class="rd-ripple"></div><div class="rd-critter">${art(s.route==='shell'?'shell':'crab','Tide pool animal')}</div>`:'<div class="rd-firefly"></div>'}
      ${selectable?`<button class="rd-clue" data-rd="find" aria-label="Collect the red feather">${art('feather')}</button>`:''}
      ${bridge?`<div class="rd-crossing" aria-label="${s.boards} of 3 boards">${[0,1,2].map(i=>`<i class="${i<s.boards?'set':''}"></i>`).join('')}</div>`:''}
    </div>`;
  };
  const choose = (s)=>s.book==='pool'?['Follow the shell','Follow the claw']:['Follow the ridge','Follow the brook'];
  const cleanup=stage(ctx,initial,s=>{
    if(s.phase==='shelf') {
      const titles=defaultBook==='pool'?['pool']:['dragon','mia','pool'];
      return `<div class="rd-cover ${s.book==='pool'?'pool':''}"></div><p class="rd-task">Choose a book to explore.</p><div class="rd-books">${titles.map(k=>button('book-'+k,`<strong>${bookTitles[k]}</strong><small>${k==='mia'?'A short read':k==='pool'?'Tide-pool field journal':'A branching forest mystery'}</small>`,k===s.book?'selected':'')).join('')}</div><div class="rd-modes" role="group" aria-label="Reading mode">${['Read to Me','Read Along','Read by Myself'].map((v,i)=>button('mode'+i,v,s.mode===v?'selected':'',`aria-pressed="${s.mode===v}"`)).join('')}</div>${button('begin','Open my book','rd-primary')}`;
    }
    if(s.phase==='quiz'&&!busyReview){
      const q=questions(s.book,s.route)[s.q],a=shuffled(q.choices,seed+33+s.q);
      return `<div class="rd-mini-cover ${s.book==='pool'?'pool':''}">${art(s.book==='pool'?'shell':'feather')}</div><span class="rd-label">Field journal · ${s.q+1} of 5</span><h3>${q.prompt}</h3>${choices(a)}${button('review','Look back in the story')}${note()}`;
    }
    const pages=current(s);
    let controls='';
    if(busyReview)controls=button('prev','Previous page','',s.page===0?'disabled':'')+button('next','Next page','',s.page>=pages.length-1?'disabled':'')+button('backq','Return to journal','rd-primary');
    else if(s.book==='dragon'&&s.page===0&&!s.find)controls='<span class="rd-label">Tap the red feather in the picture.</span>';
    else if((s.book==='dragon'||s.book==='pool')&&s.page===0&&!s.route)controls=choose(s).map((str,i)=>button('route'+i,str,'rd-primary')).join('');
    else if(s.book==='dragon'&&s.page===2&&s.boards<3)controls=button('board','Lay a bridge board · '+s.boards+'/3','rd-primary');
    else controls=button('next',s.page===pages.length-1?'Open my field journal':'Turn the page','rd-primary');
    return panorama(s)+`<span class="rd-label">${bookTitles[s.book]} · ${s.page+1}/${pages.length}</span><p class="rd-prose">${passage(pages[s.page])}</p><div class="rd-actions">${controls}${button('replay','Read this page')}</div>${note()}`;
  },(id,el,c)=>{
    const s=c.state;
    if(id.startsWith('book-')){c.save({book:id.slice(5)});c.draw();return}
    if(id.startsWith('mode')){c.save({mode:['Read to Me','Read Along','Read by Myself'][+id.slice(4)]});c.draw();return}
    if(id==='begin'){c.save({phase:'pages'});c.draw();read(c);return}
    if(id==='replay'){read(c,true);return}
    if(id==='find'){ctx.sound('collect');c.save({find:true});c.draw();c.announce('A red feather! Now choose a trail.');return}
    if(id.startsWith('route')){stop();c.save({route:(s.book==='pool'?['shell','claw']:['ridge','brook'])[+id.slice(5)],page:1});c.draw();read(c);return}
    if(id==='board'){ctx.sound('tap');c.save({boards:Math.min(3,s.boards+1)});c.draw();return}
    if(id==='review'){ctx.helpUsed?.();busyReview=true;c.save({page:0});c.draw();read(c);return}
    if(id==='backq'){stop();busyReview=false;c.draw();return}
    if(id==='prev'){stop();c.save({page:Math.max(0,s.page-1)});c.draw();read(c);return}
    if(id==='next'){stop();if(s.page+1>=current(s).length){c.save({phase:'quiz',q:0});c.draw()}else{c.save({page:s.page+1});c.draw();read(c)}return}
    if(id.startsWith('answer')){
      const q=questions(s.book,s.route)[s.q],v=shuffled(q.choices,seed+33+s.q)[+id.slice(6)];
      if(v!==q.answer){ctx.mistake('Think back to the scene. You can look back in the story.');el.disabled=true;c.announce('That clue does not match this story.');return}
      ctx.sound('success');
      if(s.q===4)c.done(q.why+' Your field journal is complete.');
      else {c.save({q:s.q+1});c.draw();c.announce(q.why)}
    }
  },()=>({busyReview}));return()=>{stop();cleanup()};
}

function rover(ctx) {
  const grade=safeGrade(ctx.grade),b=robotBoard(grade,ctx.seed,ctx.level);
  const symbols={N:'↑',S:'↓',E:'→',W:'←'},dirs={N:'north',S:'south',E:'east',W:'west'};
  let running=false, at=b.start, head=-1;
  ctx.hint(()=> 'Start at the rover. Trace a clear route to the star with your finger, then enter each arrow.');
  return stage(ctx,{commands:[]},s=>{
    const commands=s.commands;
    return `<p class="rd-task">Program Pip’s rover to deliver its lens to the star. The dark stones block its wheels.</p><div class="rd-workshop"><div class="rd-grid" style="--n:${b.size}" role="img" aria-label="Rover map, ${b.size} columns. Start at bottom left; goal at top right. Rocks: ${b.rocks.map(i=>'row '+(Math.floor(i/b.size)+1)+', column '+(i%b.size+1)).join('; ')}">
      ${Array.from({length:b.size*b.size},(_,i)=>`<span class="${b.rocks.includes(i)?'blocked':''}">${b.rocks.includes(i)?art('rock'):i===b.goal?art('star'):''}</span>`).join('')}
      <div class="rd-moving-rover" style="--x:${at%b.size};--y:${Math.floor(at/b.size)}">${art('rover')}</div>
      </div></div><div class="rd-program" aria-label="Your program">${commands.length?commands.map((v,i)=>`<b class="${i===head?'current':''}">${v.length===2?'2×':''}${symbols[v[0]]}</b>`).join(''):'Add arrows to the program'}</div>
      <div class="rd-directions">${Object.keys(symbols).map(k=>button('add'+k,symbols[k],'',`aria-label="Add step ${dirs[k]}" ${running?'disabled':''}`)).join('')}${grade>=3?button('double','×2','',`aria-label="Repeat the last direction twice" ${running||!commands.length?'disabled':''}`):''}</div>
      <div class="rd-actions">${button('undo','Undo','',running||!commands.length?'disabled':'')}${button('clear','Clear','',running||!commands.length?'disabled':'')}${button('run','Run program','rd-primary',running||!commands.length?'disabled':'')}</div>${note()}`;
  },(id,el,c)=>{
    if(running)return;const commands=c.state.commands;
    if(id.startsWith('add')){if(commands.length>=30){c.announce('Your program tray is full. Remove a command and try a shorter route.');return}head=-1;at=b.start;c.save({commands:[...commands,id.slice(3)]});c.draw();ctx.sound('tap');return}
    if(id==='double'){if(!commands.length)return;head=-1;at=b.start;const edited=[...commands];edited[edited.length-1]=edited.at(-1)[0]+(edited.at(-1).length===1?'2':'');c.save({commands:edited});c.draw();return}
    if(id==='undo'||id==='clear'){at=b.start;head=-1;c.save({commands:id==='clear'?[]:commands.slice(0,-1)});c.draw();return}
    if(id!=='run'||!commands.length)return;
    at=b.start;head=-1;running=true;c.draw();
    const steps=commands.flatMap((token,i)=>Array(token.length===2?2:1).fill([token[0],i]));
    let index=0;
    function tick(){
      if(index>=steps.length){
        running=false;c.draw();
        if(at===b.goal)c.done('The rover followed your program to the observatory!');
        else {ctx.mistake('The rover stopped short of the star. Add or change a command.');c.announce('The last arrow ends here. Edit the program and run again.')}
        return;
      }
      const [dir,command]=steps[index++];head=command;const next=move(b,at,dir);
      if(next===null){running=false;c.draw();ctx.mistake('That step reaches a rock or the edge. Change the arrows and run again.');c.announce('Check command '+(head+1)+'.');return}
      at=next;
      // Preserve the SVG element between ticks so the CSS position transition runs.
      const token=c.root.querySelector('.rd-moving-rover');
      token.style.setProperty('--x',at%b.size);token.style.setProperty('--y',Math.floor(at/b.size));
      c.root.querySelectorAll('.rd-program b').forEach((e,i)=>e.classList.toggle('current',i===head));
      c.animate(at,head);ctx.sound('tap');c.later(tick,300);
    }
    c.later(tick,180);
  },()=>({board:b,at,head,running}));
}

function matching(ctx){
  const n=Math.min(6,2+safeGrade(ctx.grade)+(ctx.level>=4?1:0));
  const cards=shuffled(['shell','star','leaf','moon','fish','compass'].slice(0,n).flatMap(v=>[v,v]),ctx.seed);
  ctx.hint(()=> 'Look at two pictures. Remember one place before turning the cards back.');
  return stage(ctx,{seen:[],matched:[]},s=>{
    const mismatch=s.seen.length===2;
    return `<p class="rd-task">Match the illustrated stamps for Pip’s field journal.</p><div class="rd-memory">${cards.map((v,i)=>button('flip'+i,s.matched.includes(i)||s.seen.includes(i)?art(v):'<span class="rd-cardback">✦</span>',s.matched.includes(i)?'pair':s.seen.includes(i)?'up':'down',`aria-label="${s.matched.includes(i)?v+' matched':s.seen.includes(i)?v:'Turn card '+(i+1)}" ${s.matched.includes(i)||s.seen.includes(i)||mismatch?'disabled':''}`)).join('')}</div><p class="rd-label">${s.matched.length/2} of ${n} pairs</p>${mismatch?button('cover','Turn them back','rd-primary'):''}${note()}`;
  },(id,el,c)=>{
    const s=c.state;
    if(id==='cover'){c.save({seen:[]});c.draw();return}
    if(!id.startsWith('flip')||s.seen.length>=2)return;
    const key=+id.slice(4),seen=[...s.seen,key];ctx.sound('tap');
    if(seen.length===2&&cards[seen[0]]===cards[seen[1]]){
      const matched=[...s.matched,...seen];c.save({seen:[],matched});c.draw();if(matched.length===cards.length)c.done('Your field journal has every matching pair!');else c.announce('A matching pair of '+cards[key]+' stamps.');
    } else {c.save({seen});c.draw();if(seen.length===2){ctx.mistake('Remember these two places, then turn the cards back.');c.announce('Two different stamps. Look carefully before turning them back.')}}
  },()=>({cards}));
}
function hunt(ctx){
  const grade=safeGrade(ctx.grade);
  const all=[['compass','Find the instrument whose needle points north.'],['lantern','Find a portable light used after sunset.'],['feather','Find a light covering that grows on a bird.'],['shell','Find the hard covering that protects a snail.'],['leaf','Find the part of a plant that collects sunlight.'],['anchor','Find the heavy object that keeps a boat in place.']];
  const items=shuffled(all,ctx.seed).slice(0,Math.min(6,grade+3)),marks=shuffled(items.map((_,i)=>i),ctx.seed^337);
  const spots=[[16,68],[74,23],[83,68],[44,43],[54,77],[21,27]];
  const count=Math.min(items.length,grade+1);
  ctx.hint(()=> 'Say each object’s name. Which object could do the job in the clue?');
  return stage(ctx,{found:0},s=>{
    const target=items[marks[s.found]];
    return `<p class="rd-task">${target[1]}</p><div class="rd-hunt"><div class="rd-glow"></div>${items.map(([obj],i)=>`<button type="button" class="rd-hidden-object" style="left:${spots[i][0]}%;top:${spots[i][1]}%" data-rd="pick${i}" aria-label="${obj}" ${marks.slice(0,s.found).includes(i)?'disabled':''}>${art(obj)}</button>`).join('')}</div><div class="rd-actions">${button('hear','Hear the clue')}<span class="rd-label">${s.found} of ${count} clues</span></div>${note()}`;
  },(id,el,c)=>{
    const index=c.state.found,[name,clue]=items[marks[index]];
    if(id==='hear'){ctx.say(clue,undefined,'guide',true);return}
    if(+id.slice(4)!==marks[index]){ctx.mistake('Look for a different object. '+clue);c.announce(clue);return}
    ctx.sound('collect');if(index+1===count){c.done('You followed the clues and found the '+name+'!');return}
    c.save({found:index+1});c.draw();c.announce('Found the '+name+'!');
  },()=>({items,count}));
}

function patterns(ctx) {
  const grade=safeGrade(ctx.grade), colors=shuffled(['leaf','moon','star','shell'],ctx.seed);
  const sequence=grade===1?[0,1]:grade===2?[0,0,1]:grade<5?[0,1,1,2]:[0,0,1,2,2];
  const tiles=sequence.concat(sequence), expected=tiles.slice(-2);
  ctx.hint(()=> 'Point to the beginning of each repeated group. Match each missing tile with the same place in the first group.');
  return stage(ctx,{slots:[]},s=>`<p class="rd-task">Restore the two missing pieces of the lantern maker’s border.</p><div class="rd-pattern">${tiles.map((v,i)=>`<span>${i<tiles.length-2?art(colors[v],colors[v]):s.slots[i-tiles.length+2]!==undefined?art(colors[s.slots[i-tiles.length+2]],colors[s.slots[i-tiles.length+2]]):'?'}</span>`).join('')}</div><div class="rd-choices">${colors.map((name,i)=>button('pick'+i,art(name)+name,'',s.slots.length===2?'disabled':'')).join('')}</div><div class="rd-actions">${button('undo','Undo','',!s.slots.length?'disabled':'')}${button('seal','Set the border','rd-primary',s.slots.length<2?'disabled':'')}</div>${note()}`,(id,el,c)=>{
    if(id.startsWith('pick')&&c.state.slots.length<2){c.save({slots:[...c.state.slots,+id.slice(4)]});c.draw()}
    else if(id==='undo'){c.save({slots:c.state.slots.slice(0,-1)});c.draw()}
    else if(id==='seal'){if(c.state.slots.every((s,i)=>s===expected[i]))c.done('Your lantern border repeats the whole pattern.');else {ctx.mistake('Follow the first group with your finger and try those spaces again.');c.save({slots:[]});c.draw()}}
  },()=>({colors,tiles}));
}

function mosaic(ctx){
  const n=safeGrade(ctx.grade)>2?6:4, target=shuffled(Array.from({length:n},(_,i)=>(i+ctx.seed)%4),ctx.seed);
  const start=target.map((t,i)=>(t+1+(i%3))%4);
  const glyph=(r,i)=>`<svg width="100%" viewBox="0 0 50 50" aria-hidden="true" style="transform:rotate(${r*90}deg)"><path d="M0 0H50L0 50Z" fill="#388986"/><path d="M0 0H30L0 30Z" fill="#72c7b2"/><path d="M0 0H13L0 13Z" fill="#fee1a4"/><path d="M50 0V50H0Z" fill="${i%2?'#edaa67':'#d99172'}"/><circle cx="39" cy="39" r="4" fill="#fff2c0"/></svg>`;
  ctx.hint(()=> 'Follow the pale corner. Each tap turns it one quarter turn.');
  return stage(ctx,{turns:start},s=>`<p class="rd-task">Turn the glass tiles to match the lighthouse window plan.</p><div class="rd-glass-wrap"><div><span class="rd-label">Plan</span><div class="rd-glass plan" style="--cols:${n/2}">${target.map((r,i)=>`<span aria-label="Tile ${i+1}, pale corner ${['top left','top right','bottom right','bottom left'][r]}">${glyph(r,i)}</span>`).join('')}</div></div><div><span class="rd-label">Your window</span><div class="rd-glass" style="--cols:${n/2}">${s.turns.map((r,i)=>button('turn'+i,glyph(r,i),'',`aria-label="Rotate tile ${i+1}, pale corner ${['top left','top right','bottom right','bottom left'][r]}"`)).join('')}</div></div></div>${button('check','Light the window','rd-primary')}${note()}`,(id,el,c)=>{
    if(id.startsWith('turn')){const a=[...c.state.turns],i=+id.slice(4);a[i]=(a[i]+1)%4;c.save({turns:a});c.draw();ctx.sound('tap')}
    else if(id==='check'){if(target.every((r,i)=>r===c.state.turns[i]))c.done('The lighthouse window matches its plan!');
      else {ctx.mistake('One or more pale corners point another way. Compare the two windows.');c.announce('Compare one row at a time.')}}
  },()=>({target}));
}
function difference(ctx){
  const keys=shuffled(['leaf','shell','compass','apple','feather','moon'],ctx.seed),wrong=shuffled([0,1,2,3,4,5],ctx.seed^819).slice(0,safeGrade(ctx.grade)>2?3:2);
  const other=[...keys];wrong.forEach((i,n)=>other[i]=['lantern','cup','star'][n]);
  ctx.hint(()=> 'Compare the two shelves in the same order. Start with the top left.');
  return stage(ctx,{found:[]},s=>`<p class="rd-task">Two display cases should match. Tap the changed objects in the lower case.</p><div class="rd-cases"><div aria-label="Original display">${keys.map(k=>`<span>${art(k,k)}</span>`).join('')}</div><div aria-label="Look for changes">${other.map((k,i)=>button('diff'+i,art(k,k),s.found.includes(i)?'selected':'',`aria-label="Compare ${k} in position ${i+1}" ${s.found.includes(i)?'disabled':''}`)).join('')}</div></div><span class="rd-label">${s.found.length}/${wrong.length} changes found</span>${note()}`,(id,el,c)=>{
    const i=+id.slice(4);
    if(!wrong.includes(i)){ctx.mistake('That object matches. Compare the next shelf position.');c.announce('This object stayed the same.');return}
    const found=[...c.state.found,i];if(found.length===wrong.length)c.done('You found every changed object.');else{c.save({found});c.draw()}
  },()=>({keys,other,wrong}));
}
export const readingGames={vocab,word:ctx=>tiles(ctx,false),sentence:ctx=>tiles(ctx,true),story:ctx=>shelf(ctx,'dragon'),nonfiction:ctx=>shelf(ctx,'pool'),robot:rover,hunt,memory:matching,pattern:patterns,shape:mosaic,difference};

function vocab(ctx){
  const card=caseFor(safeGrade(ctx.grade),ctx.seed);
  ctx.hint(n=>n>1?'Try replacing “'+card.word+'” with “'+card.tiles.find(t=>t.type==='same').text+'”. The scene still makes sense.':'Read the scene again. Which words tell almost the same story? Which would change it to the opposite?');
  const file=(index,s,kind)=>{
    const label=card.tiles[index].text;
    return button('tile'+index,label,'rd-slip'+(s.pick===index?' picked':''),`data-drag="true" aria-label="Select word ${label}${kind?', filed as '+kind:''}" aria-pressed="${s.pick===index}"`);
  };
  return stage(ctx,{pick:null,files:[null,null,null,null]},s=>{
    const first=card.scene.indexOf(card.word), quote=card.scene.slice(0,first)+'<strong>'+card.word+'</strong>'+card.scene.slice(first+card.word.length);
    return `<div class="rd-casefile">${art(card.icon)}<p>“${quote}”</p></div><p class="rd-task">File the words that mean the same as <b>${card.word}</b> and those that mean the opposite.</p><div class="rd-tiles">${card.tiles.map((t,i)=>s.files[i]?'':file(i,s,'')).join('')}</div><div class="rd-folders">${['same','opposite'].map((type,j)=>`<div class="rd-folder" data-drop="${type}">${button('file'+type,j?'Opposite meaning':'Same meaning','rd-pocket',`aria-label="File selected word under ${type} meaning"`)}<small>${j?'Antonyms':'Synonyms'}</small><div>${card.tiles.map((t,i)=>s.files[i]===type?file(i,s,type):'').join('')}</div></div>`).join('')}</div>
    <div class="rd-actions">${button('hear','Read the clue')}${button('seal','Seal the case','rd-primary',s.files.every(Boolean)?'':'disabled')}</div>${note()}`;
  },(id,el,c,drop)=>{
    const s=c.state;
    const place=(i,type)=>{
      const files=[...s.files];files[i]=type;c.save({files,pick:null});c.draw();ctx.sound('tap');c.announce(card.tiles[i].text+' filed under '+type+'.');
    };
    if(id.startsWith('tile')){
      const i=Number(id.slice(4));
      if(drop==='same'||drop==='opposite')place(i,drop);
      else {c.save({pick:i});c.draw();c.announce('Choose a folder for '+card.tiles[i].text+'.')}
    } else if(id.startsWith('file')){
      if(s.pick===null){c.announce('Choose a word slip first.');return}
      place(s.pick,id.slice(4));
    } else if(id==='hear')ctx.say(card.scene,undefined,'guide',true);
    else if(id==='seal'){
      const bad=card.tiles.findIndex((t,i)=>s.files[i]!==t.type);
      if(bad===-1){
        const same=card.tiles.find(t=>t.type==='same').text, opposite=card.tiles.find(t=>t.type==='opposite').text;
        c.done('Case closed! '+same+' is a synonym for '+card.word+'. '+opposite+' is an antonym.');
      } else {
        const word=card.tiles[bad].text;
        ctx.mistake('Try “'+word+'” in place of “'+card.word+'” in the clue. Does the meaning stay the same or change?');
        c.save({files:s.files.map((folder,i)=>folder===card.tiles[i].type?folder:null),pick:null});c.draw();c.announce('The matching slips stayed filed. Try the other slips again.');
      }
    }
  },()=>({card}));
}
