import {missions} from './catalog.js';
import {escapeText as esc,icon} from './icons.js';
import {themes,projects,subjects,itemNames} from './daily-content4.js';

const durations=[10,15,20,30,45], subjectIds=Object.keys(subjects);
const defaultWeights={math:40,science:25,english:25,logic:10};
const factorTasks=new Set(['array','cookie','penguin','boxes','supplies']);
const books=new Set(['story','nonfiction','gardenbook','reefbook','marsbook','bakerybook','birthdaybook']);
const extraBooks=['bakerybook','reefbook','gardenbook','marsbook','birthdaybook'];
const newBookLines=['Read how the bakery divided its orders for the big day.','Follow a reef rescue for the wildlife desk.','Discover how an explorer restored a forgotten garden.','Read the rover crew’s mission log before the star fair.','Read the invitation and follow its clues to the birthday table.'];
const weekdays=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const number=(n,lo,hi,fallback)=>Number.isInteger(n)&&n>=lo&&n<=hi?n:fallback;
const pad=n=>String(n).padStart(2,'0');
function keyFor(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
export function dayKey(now=Date.now()){return keyFor(new Date(now));}
export function weekKey(now=Date.now()){
  const d=new Date(now);d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return keyFor(d);
}
const serial=date=>Math.floor(Date.parse(date+'T12:00:00Z')/86400000);
const safe=(v)=>v&&typeof v==='object'&&!Array.isArray(v);
const bool=(v,fallback)=>typeof v==='boolean'?v:fallback;
function hash(text) {
  let n=2166136261;
  for(const ch of String(text))n=Math.imul(n^ch.charCodeAt(0),16777619);
  return n>>>0;
}
export function dailySettings(p) {
  const s=safe(p.dailySettings)?p.dailySettings:{};
  const weights=Object.fromEntries(subjectIds.map(k=>[k,number(s.weights?.[k],0,100,0)]));
  return {
    duration:durations.includes(s.duration)?s.duration:30,
    weights:Object.values(weights).reduce((a,b)=>a+b,0)===100?weights:{...defaultWeights},
    factors:bool(s.factors,true),wordProblems:bool(s.wordProblems,true),stories:bool(s.stories,true),
    review:bool(s.review,true),bonus:bool(s.bonus,true),vacation:bool(s.vacation,false),
    restDays:Array.isArray(s.restDays)?[...new Set(s.restDays.filter(n=>Number.isInteger(n)&&n>=0&&n<7))].sort():[],
    goal:number(s.goal,1,7,5)
  };
}
function calendar(p) {
  if(!safe(p.learningCalendar))p.learningCalendar={};
  const c=p.learningCalendar;
  for(const k of ['days','weeks','dayClaims','weekClaims'])if(!safe(c[k]))c[k]={};
  return c;
}
function isRest(settings,now){return settings.vacation||settings.restDays.includes(new Date(now).getDay());}
function apportion(minutes,weights) {
  const shares=subjectIds.map(subject=>({subject,exact:minutes*weights[subject]/100}));
  const result=Object.fromEntries(shares.map(({subject,exact})=>[subject,Math.floor(exact)]));
  const remainder=minutes-Object.values(result).reduce((a,b)=>a+b,0);
  shares.sort((a,b)=>(b.exact%1)-(a.exact%1));
  for(const {subject} of shares.slice(0,remainder))result[subject]++;
  return result;
}
function selected(p,settings,theme,date) {
  const jobs={...theme.jobs};
  if(missions.supplies)jobs.supplies=theme.id==='harbor'?'Pack the quay’s deliveries and finish the two-part order.':'Pack the village supplies and finish the two-part order.';
  const themeIndex=themes.indexOf(theme),book=extraBooks[themeIndex];
  if(missions[book])jobs[book]=newBookLines[themeIndex];
  // Independent notes are chosen once the player has practiced enough on this grade.
  const ready=p.independent&&Object.values(p.records||{}).some(r=>r.subject==='math'&&r.grade===p.grades?.math&&r.independent>=3);
  if(ready&&settings.wordProblems)jobs.check='Write a fresh answer in the field notebook for the crew.';
  const minutes=apportion(settings.duration,settings.weights);
  const endOfDay=new Date(date+'T23:59:59').getTime();
  const result=[],groups={};
  for(const subject of subjectIds){
    const budget=minutes[subject];
    if(!budget)continue;
    const all=Object.keys(jobs).filter(id=>{
      const spec=missions[id];
      if(!spec||spec.subject!==subject)return false;
      if(subject==='math'&&(!settings.factors&&factorTasks.has(id)||!settings.wordProblems&&['story','assessment'].includes(spec.type)))return false;
      return settings.stories||!books.has(id);
    });
    if(!all.length)continue;
    const list=groups[subject]=[];
    const count=Math.min(all.length,Math.max(1,Math.round(budget/({english:3.8,science:3.4,math:2.8,logic:2.7}[subject]))));
    const grade=p.grades?.[subject==='logic'?'math':subject]||2;
    const mathMix={story:p.wordWeight??40,arithmetic:p.arithmeticWeight??40,logic:Math.max(0,100-(p.wordWeight??40)-(p.arithmeticWeight??40))};
    const usedTypes={story:0,arithmetic:0,logic:0};
    for(let i=0;i<count;i++){
      const used=new Set(list.map(x=>x.id));
      const priority=id=>{
        const rec=p.records?.[id+'@'+grade],spec=missions[id];
        let score=hash(date+':'+(p.uid||'')+':'+id+':'+i)/4294967296*2;
        if(settings.review && p.adaptive!==false && rec){
          if(rec.due<=endOfDay)score+=1.9;
          if(rec.recent?.slice(-2).some(r=>!r.independent))score+=1.6;
        }
        if(p.favorite===id)score+=1.1;
        if(p.lastSkills?.slice(-3).includes(id))score-=1;
        if(id===book&&settings.stories&&budget>=5)score+=2;
        if(subject==='math'){
          const type=spec.type==='assessment'?'story':spec.type;
          score+=(i+1)*(mathMix[type]||0)/100-usedTypes[type];
          if(!mathMix[type])score-=4;
        }
        return score;
      };
      const id=all.filter(k=>!used.has(k)).sort((a,b)=>priority(b)-priority(a))[0];
      const type=missions[id].type==='assessment'?'story':missions[id].type;
      if(subject==='math')usedTypes[type]=(usedTypes[type]||0)+1;
      list.push({id,subject,title:missions[id].title,line:jobs[id],minutes:0,done:false});
    }
    // A story receives a larger share of its subject's minutes than a short word puzzle.
    const shares=list.map(x=>books.has(x.id)?2:1);
    let left=budget-count;
    list.forEach((stop,i)=>{stop.minutes=1+Math.floor((budget-count)*shares[i]/shares.reduce((a,b)=>a+b));left-=stop.minutes-1;});
    for(let i=0;i<left;i++)list[i%list.length].minutes++;
  }
  // Alternate subject stops so the child can work in different ways.
  while(Object.values(groups).some(g=>g.length)) {
    for(const subject of subjectIds)if(groups[subject]?.length)result.push(groups[subject].shift());
  }
  return result;
}
function describe(plan,theme,p,rest=false) {
  const done=plan.stops.filter(x=>x.done).length;
  return {...plan,title:theme.title,intro:theme.intro,end:theme.end,host:theme.host,item:theme.item,
    itemName:itemNames[theme.item],image:theme.id==='birthday'?'./assets/island5/birthday.webp':'./assets/daily4/'+theme.id+'.webp',done,
    finished:done===plan.stops.length,rest,next:plan.stops.findIndex(s=>!s.done),bonusEnabled:dailySettings(p).bonus};
}
function snapshot(plan,type) {
  const done=plan.stops.filter(x=>safe(x)&&x.done===true);
  return {date:plan.date,week:plan.week,title:plan.title,done:done.length,total:plan.stops.length,
    minutes:done.reduce((n,s)=>n+(s.minutes||0),0),finished:done.length===plan.stops.length,
    bonus:plan.bonus||0,rest:!!(plan.rest&&!done.length),type};
}
function archive(store,key,summary,max) {
  store[key]=summary;
  const keys=Object.keys(store).sort();
  for(const k of keys.slice(0,Math.max(0,keys.length-max)))delete store[k];
}
function validPlan(plan,key,value) {
  return safe(plan)&&plan[key]===value&&Number.isSafeInteger(plan.revision)&&plan.revision>0&&
    Array.isArray(plan.stops)&&plan.stops.length>0&&plan.stops.length<=45&&plan.stops.every(s=>
      safe(s)&&Object.hasOwn(missions,s.id)&&s.subject===missions[s.id].subject&&
      typeof s.title==='string'&&typeof s.line==='string'&&typeof s.done==='boolean'&&
      Number.isSafeInteger(s.minutes)&&s.minutes>0&&s.minutes<=45);
}
function removePending(p,prefix){
  for(const key of Object.keys(p.paused||{}))if(key.startsWith(prefix))delete p.paused[key];
  if(p.round?.slot?.startsWith(prefix))p.round=null;
}
export function getDaily(p,now=Date.now()){
  const c=calendar(p),date=dayKey(now),s=dailySettings(p),rest=isRest(s,now);
  if(!validPlan(c.day,'date',date)){
    if(c.day?.date&&Array.isArray(c.day.stops)){
      archive(c.days,c.day.date,snapshot(c.day,'daily'),370);
      if(c.day.date!==date)for(const k of Object.keys(p.paused||{}))if(k.startsWith('daily:'))delete p.paused[k];
    }
    // Older day keys keep the four-theme calendar used when those plans were authored.
    const count=date<'2026-11-29'?4:themes.length;
    const theme=themes[((serial(date)+hash(p.uid||'')%4)%count+count)%count];
    const stops=selected(p,s,theme,date);
    c.day={date,theme:theme.id,title:theme.title,duration:s.duration,stops,revision:number(c.nextRevision,0,Number.MAX_SAFE_INTEGER-1,0)+1,rest,bonus:0};
    c.nextRevision=c.day.revision;
  }
  c.day.rest=rest;
  const theme=themes.find(t=>t.id===c.day.theme)||themes[0];
  return describe(c.day,theme,p,rest);
}
export function getWeekly(p,now=Date.now()){
  const c=calendar(p),week=weekKey(now);
  if(!validPlan(c.week,'week',week)){
    if(c.week?.week&&Array.isArray(c.week.stops))archive(c.weeks,c.week.week,snapshot(c.week,'weekly'),54);
    for(const k of Object.keys(p.paused||{}))if(k.startsWith('weekly:'))delete p.paused[k];
    const which=((Math.floor(serial(week)/7)%projects.length)+projects.length)%projects.length,proj=projects[which];
    const goal=dailySettings(p).goal;
    c.week={week,which,title:proj.title,revision:1,bonus:0,stops:proj.tasks.slice(0,goal).map(([id,title])=>({id,title,line:title+'.',subject:missions[id].subject,done:false,minutes:3}))};
  }
  const proj=projects[c.week.which]||projects[0],done=c.week.stops.filter(s=>s.done).length;
  return {...c.week,title:proj.title,intro:proj.intro,item:proj.item,itemName:itemNames[proj.item],done,finished:done===c.week.stops.length,next:c.week.stops.findIndex(s=>!s.done)};
}
export function dailySlot(p,index,now=Date.now()){
  const d=getDaily(p,now),stop=d.stops[index];
  if(!Number.isInteger(index)||!stop||d.rest||d.finished||d.next!==index)return null;
  return {...stop,source:stop.id==='check'?d.stops.slice(0,index).reverse().find(s=>s.subject==='math'&&['array','boxes','cookie','penguin','pizza','apple','shop','clock','rocket','bridge'].includes(s.id))?.id:undefined,
    slot:'daily:'+d.date+':'+d.revision+':'+index};
}
export function weeklySlot(p,index,now=Date.now()){
  const w=getWeekly(p,now),s=w.stops[index];
  return !Number.isInteger(index)||!s||s.done?null:{...s,slot:'weekly:'+w.week+':'+w.revision+':'+index};
}
function award(p,amount){p.lifetimeStars=Math.max(p.lifetimeStars||0,p.stars||0)+amount;p.stars=(p.stars||0)+amount;}
function grantItem(p,item,unlocks){
  if(!Array.isArray(p.projectItems))p.projectItems=[];
  if(!p.projectItems.includes(item)){p.projectItems.push(item);unlocks.push(itemNames[item]);}
}
export function completeDailyStop(p,r,now=Date.now()){
  const result={bonus:0,unlocks:[],completedDaily:false,completedWeekly:false,dailyProgress:false,weeklyProgress:false};
  if(!r?.completed||!r.uid||!p.recentIds?.includes(r.uid)||p.round?.uid!==r.uid)return result;
  const c=calendar(p),d=getDaily(p,now);
  const stop=dailySlot(p,d.next,now);
  if(stop&&stop.id===r.id&&stop.slot===r.slot){
    c.day.stops[d.next].done=true;result.dailyProgress=true;
    if(c.day.stops.every(s=>s.done)){
      result.completedDaily=true;
      if(!Object.hasOwn(c.dayClaims,d.date)){
        const amount=dailySettings(p).bonus?100:0;
        c.dayClaims[d.date]=amount;c.day.bonus=amount;
        if(amount){award(p,amount);result.bonus+=amount;grantItem(p,d.item,result.unlocks);}
      }
    }
  }
  const w=getWeekly(p,now),i=w.stops.findIndex(s=>s.id===r.id&&!s.done);
  if(i>=0 && (result.dailyProgress||weeklySlot(p,i,now)?.slot===r.slot)){
    c.week.stops[i].done=true;result.weeklyProgress=true;
    if(c.week.stops.every(s=>s.done)){
      result.completedWeekly=true;
      if(!Object.hasOwn(c.weekClaims,w.week)){
        c.weekClaims[w.week]=250;c.week.bonus=250;award(p,250);result.bonus+=250;grantItem(p,w.item,result.unlocks);
      }
    }
  }
  return result;
}
export function resetToday(p,now=Date.now()){
  const c=calendar(p),date=dayKey(now);
  if(c.day?.date!==date)getDaily(p,now);
  delete c.day;delete c.days[date];removePending(p,'daily:');
  return getDaily(p,now);
}
export function resetCalendarLearning(p){
  const c=calendar(p);
  delete c.day;delete c.week;c.days={};c.weeks={};
  removePending(p,'daily:');removePending(p,'weekly:');
}
export function dailyReport(p,now=Date.now()){
  const d=getDaily(p,now),w=getWeekly(p,now),c=calendar(p);
  const sorted=(obj,key,current)=>Object.values({...obj,[current[key]]:current}).filter(s=>safe(s)&&typeof s[key]==='string'&&Number.isSafeInteger(s.done)&&Number.isSafeInteger(s.total)).sort((a,b)=>String(b[key]).localeCompare(String(a[key])));
  return {days:sorted(c.days,'date',snapshot(d,'daily')),weeks:sorted(c.weeks,'week',snapshot(w,'weekly'))};
}
export function updateDailySettings(p,raw,now=Date.now()){
  const old=dailySettings(p);
  if(!raw||!durations.includes(raw.duration)||!subjectIds.every(k=>Number.isInteger(raw.weights?.[k])&&raw.weights[k]>=0&&raw.weights[k]<=100)||Object.values(raw.weights).reduce((a,b)=>a+b,0)!==100)return false;
  p.dailySettings=dailySettings({dailySettings:raw});
  const c=calendar(p);
  const changed=['duration','factors','wordProblems','stories','review'].some(k=>old[k]!==p.dailySettings[k])||subjectIds.some(s=>old.weights[s]!==p.dailySettings.weights[s]);
  if(changed&&c.day?.date===dayKey(now)&&!c.day.stops.some(s=>s?.done)&&!p.round?.slot?.startsWith('daily:')&&!Object.keys(p.paused||{}).some(k=>k.startsWith('daily:')))delete c.day;
  if(old.goal!==p.dailySettings.goal&&c.week?.week===weekKey(now)&&!c.week.stops.some(s=>s?.done)&&!p.round?.slot?.startsWith('weekly:')&&!Object.keys(p.paused||{}).some(k=>k.startsWith('weekly:')))delete c.week;
  return true;
}

const subjectIcon={math:'compass',science:'bulb',english:'book',logic:'flag'};
const weeklyArt=['./assets/daily4/museum.webp','./assets/daily4/aquarium.webp','./assets/daily4/garden.webp'];
function routeGraphic(stops) {
  return '<div class="dq-stamps" aria-hidden="true">'+stops.map((s,i)=>'<span class="'+(s.done?'sealed':'')+'" style="--dq-index:'+i+'">'+icon(subjectIcon[s.subject],15)+'</span>').join('')+'</div>';
}
export function renderDaily4(root,p,api,view='day') {
  let tab=view==='week'?'week':'day';
  const draw=()=>{
    const d=getDaily(p),w=getWeekly(p),weekly=tab==='week',plan=weekly?w:d;
    const restful=!weekly&&d.rest,active=!plan.finished&&!restful;
    const image=weekly?weeklyArt[w.which]:d.image;
    api.save?.();
    const state=plan.finished?'Complete':plan.done+' of '+plan.stops.length+' stops';
    let title=plan.title,description=weekly?w.intro:d.intro;
    if(restful&&!d.finished){title='A day to wander';description='Your village and pet are ready for a visit. The next learning adventure will be here on your next learning day.';}
    if(plan.finished)description=weekly?'Your weekly project is ready for its visitors.':d.end;
    const reward=weekly?250:(d.bonusEnabled?100:0);
    const awarded=weekly?calendar(p).weekClaims[w.week]:calendar(p).dayClaims[d.date];
    const gift=plan.finished&&awarded>0?'Earned '+awarded+' stars':reward>0&&awarded===undefined?reward+' bonus stars':'';
    const nextButton=active?'<button class="dq-start" data-go>'+icon('play',16)+(plan.done?'Continue':'Begin')+(weekly?' project':' adventure')+'</button>':'<button class="dq-start" data-world>'+icon('world',17)+'Visit my village</button>';
    const museumLink=weekly&&w.which===0&&api.fossil?'<button class="dq-start" data-fossil-chapter>Open The Missing Fossil</button>':'';
    const status=restful?'Rest day':weekly?'This week':new Intl.DateTimeFormat(undefined,{weekday:'long',month:'short',day:'numeric'}).format(new Date());
    root.innerHTML='<section class="dq-page"><div class="dq-tabs" aria-label="Choose adventure"><button data-dqtab="day" aria-pressed="'+(!weekly)+'">'+icon('compass',17)+' Today’s adventure</button><button data-dqtab="week" aria-pressed="'+weekly+'">'+icon('flag',17)+' Weekly project</button></div>'+
    '<div class="dq-hero"><img class="dq-art" alt="" src="'+image+'"><div class="dq-shade"></div><div class="dq-poster"><span class="dq-date">'+esc(status)+'</span><h1>'+esc(title)+'</h1><p>'+esc(description)+'</p><div class="dq-hero-actions">'+nextButton+museumLink+'<button data-read class="dq-read" aria-label="Listen to the invitation">'+icon('sound',18)+'</button></div></div></div>'+
    (restful&&!plan.finished?'':'<div class="dq-log"><div class="dq-loghead"><div><h2>'+(weekly?'Project journal':'Your trail')+'</h2><p>'+esc(state)+(weekly?' · Choose any open task':' · About '+d.duration+' min in all')+'</p></div>'+(gift?'<div class="dq-gift">'+icon('star',17)+esc(gift)+'</div>':'')+'</div>'+
    routeGraphic(plan.stops)+'<ol class="dq-stops">'+plan.stops.map((s,i)=>{
      const available=!s.done&&(weekly||i===plan.next);
      const content='<span class="dq-pin '+(s.done?'done':'')+'">'+(s.done?'✓':i+1)+'</span><span class="dq-task"><strong>'+esc(weekly?s.title:s.line)+'</strong><small>'+esc(subjects[s.subject])+' · '+(weekly?esc(missions[s.id].title):s.minutes+' min')+'</small></span>'+(available?icon('chevron',17):'');
      return '<li>'+(available?'<button data-stop="'+i+'">'+content+'</button>':'<div>'+content+'</div>')+'</li>';
    }).join('')+'</ol>'+(plan.finished&&awarded>0?'<p class="dq-keepsake">'+esc(itemNames[plan.item])+' is in your village decoration collection.</p>':'')+'</div>')+'</section>';
    root.querySelectorAll('[data-dqtab]').forEach(b=>b.onclick=()=>{tab=b.dataset.dqtab;draw();});
    const go=index=>{api.sound?.('tap');if(weekly)api.startWeekly(index);else api.startDaily(index);};
    root.querySelector('[data-go]')?.addEventListener('click',()=>go(plan.next));
    root.querySelector('[data-fossil-chapter]')?.addEventListener('click',api.fossil);
    root.querySelector('[data-world]')?.addEventListener('click',()=>api.world?.());
    root.querySelector('[data-read]').onclick=()=>api.say?.(description);
    root.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>go(Number(b.dataset.stop)));
  };
  draw();
  // A device left open across midnight should show the new day's available objective.
  const refresh=()=>{if(!document.hidden)draw();};
  document.addEventListener('visibilitychange',refresh);
  const tick=setInterval(()=>{if(!document.hidden&&(p.learningCalendar?.day?.date!==dayKey()||p.learningCalendar?.week?.week!==weekKey()))draw();},30000);
  return ()=>{document.removeEventListener('visibilitychange',refresh);clearInterval(tick);};
}
function rowReport(report) {
  const days=report.days.slice(0,7), weeks=report.weeks.slice(0,4);
  const row=(s,key)=>'<li><span>'+esc(s[key])+' · '+esc(s.title)+'</span><b>'+s.done+'/'+s.total+(s.rest?' · Rest day':'')+(s.bonus?' · +'+s.bonus+' stars':'')+'</b></li>';
  return '<details class="dq-history"><summary>Daily and weekly learning history</summary><h4>Daily adventures</h4><ul>'+days.map(x=>row(x,'date')).join('')+'</ul><h4>Weekly projects</h4><ul>'+weeks.map(x=>row(x,'week')).join('')+'</ul></details>';
}
export function renderDailyPreferences(root,p,onSave=()=>{}) {
  const settings=dailySettings(p);
  const flag=(key,label)=>'<label class="dq-check"><input type="checkbox" name="'+key+'" '+(settings[key]?'checked':'')+'><span>'+label+'</span></label>';
  root.innerHTML='<div class="dq-prefs"><form><label>Daily adventure length <select name="duration">'+durations.map(n=>'<option value="'+n+'" '+(settings.duration===n?'selected':'')+'>'+n+' minutes</option>').join('')+'</select></label>'+
    '<fieldset><legend>Share of learning time</legend><div class="dq-weights">'+subjectIds.map(k=>'<label>'+subjects[k]+' (%)<input name="'+k+'" type="number" inputmode="numeric" min="0" max="100" value="'+settings.weights[k]+'" required></label>').join('')+'</div><p data-budget></p></fieldset>'+
    '<fieldset><legend>Daily activities</legend>'+flag('factors','Include multiplication and division')+flag('wordProblems','Include math word problems')+flag('stories','Include storybooks')+flag('review','Prioritize skills due for review')+flag('bonus','Give the daily completion bonus and keepsake')+'</fieldset>'+
    '<fieldset><legend>Flexible schedule</legend><label>Tasks in the weekly project <select name="goal">'+Array.from({length:7},(_,i)=>'<option value="'+(i+1)+'" '+(settings.goal===i+1?'selected':'')+'>'+(i+1)+'</option>').join('')+'</select></label><p>Rest days</p><div class="dq-days">'+weekdays.map((day,i)=>'<label><input type="checkbox" name="rest" value="'+i+'" '+(settings.restDays.includes(i)?'checked':'')+'>'+day+'</label>').join('')+'</div>'+flag('vacation','Pause daily adventures for vacation')+'</fieldset>'+
    '<button type="submit" class="dq-save">Save daily plan</button><p class="dq-msg" role="status" data-message></p></form>'+rowReport(dailyReport(p))+'</div>';
  const form=root.querySelector('form'),budget=root.querySelector('[data-budget]'),msg=root.querySelector('[data-message]');
  const show=()=>{
    const n=Number(form.elements.duration.value);
    const total=subjectIds.reduce((sum,k)=>sum+Number(form.elements[k].value),0);
    budget.textContent=total===100?subjectIds.map(k=>subjects[k]+' '+(Number(form.elements[k].value)*n/100).toFixed(1)+' min').join(' · '):'Subject shares total '+total+'%. Adjust them to add up to 100%.';
  };
  form.oninput=show;show();
  form.onsubmit=e=>{
    e.preventDefault();
    const raw={duration:Number(form.elements.duration.value),goal:Number(form.elements.goal.value),
      weights:Object.fromEntries(subjectIds.map(k=>[k,Number(form.elements[k].value)])),
      restDays:[...form.querySelectorAll('[name="rest"]:checked')].map(el=>Number(el.value))};
    for(const k of ['factors','wordProblems','stories','review','bonus','vacation'])raw[k]=form.elements[k].checked;
    if(!updateDailySettings(p,raw)){msg.textContent='Set the four subject shares to a total of 100%.';return;}
    msg.textContent='Daily plan saved. A trail already in progress keeps its stops.';onSave();
  };
}
