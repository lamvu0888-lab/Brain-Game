import {expedition} from './science-3d.js';
/* A small museum expedition and water-cycle model. Diagrams are drawn for this game. */
import {fieldMystery} from './field-mysteries.mjs';
const svg=(body,label)=>'<svg class="lab-illustration" viewBox="0 0 680 300" role="img" aria-label="'+label+'">'+body+'</svg>';
const rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const path=(d,fill,stroke='none',width=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
const txt=(x,y,t,size,color)=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-weight="750" font-size="'+size+'" font-family="system-ui,sans-serif" text-anchor="middle">'+t+'</text>';
const group=(x,y,f,body,attrs='')=>'<g transform="translate('+x+' '+y+') scale('+f+')" '+attrs+'>'+body+'</g>';
const act=(action,value,body)=>'<g class="lab-hotspot" data-field-action="'+action+'" data-value="'+value+'">'+body+'</g>';
const btn=(action,value,label,strong=false)=>'<button type="button" class="lab-button'+(strong?' lab-primary':'')+'" data-field-action="'+action+'" data-value="'+value+'">'+label+'</button>';
const parts=['Skull','Spine','Tail'];
const bone=(i,color='#f4dcb1',edge='#705339')=>{
 if(i===0)return path('M-39-3Q-24-29 11-26L32-13L42 2L24 10L2 12L-15 26L-31 20L-11 2Z',color,edge,3)+circle(6,-14,6,edge);
 if(i===1){
  let b=path('M-46-2Q-4 5 46 0','none',color,7);
  for(let k=-33;k<40;k+=12)b+=path('M'+k+' 0l-9-18m9 18l-8 17','none',color,4)+circle(k,0,4,edge);
  return b;
 }
 return path('M-35 1Q-12-4 22-25L12-3L29 18Q-10 9-35 1Z',color,edge,3)+path('M-24 1L16-17M-24 1l42 13','none',edge,2);
};
const setNumber=(seed,size)=>Math.abs(Math.floor(Number(seed)||0))%size;
export const digPositions=[[146,113],[456,104],[322,194]];
export function fossilMap(seed){
 const shift=setNumber(seed,3);return parts.map((_,idx)=>(shift+idx)%3);
}
function quarry(s,seed){
 const shuffled=fossilMap(seed);
 let art=rect(0,0,680,300,0,'#e8cca3')+path('M0 0h680v48q-113-7-200 10T245 52Q120 31 0 53Z','#98ae79')+
 path('M0 53q123-23 245 0t225 5q110-25 210-10v44q-122-18-219 8t-239-3Q90 67 0 87Z','#b18b64')+
 path('M0 130q100-25 224 1t237 4q99-24 219-7v51q-114-18-219 11t-230-3Q77 157 0 182Z','#d8b487')+
 path('M0 224q98-24 225 1t231 9q127-28 224-6v72H0Z','#bc946c');
 for(let i=0;i<55;i++)art+=circle((i*127+13)%680,68+(i*43)%215,1.2+(i%3),i%2?'#c09d75':'#eee0b9');
 if(s.bones.length<3){
  for(let i=0;i<3;i++){
   const [x,y]=digPositions[i],found=s.bones.includes(i),p=shuffled[i];
   let item=rect(-49,-30,98,59,20,found?'#aa8665':'#cba981')+
     (found?bone(p):path('M-29 14q12-20 24-3t27-3','none','#efe2b9',4)+path('M-24-16l14-4m19 5l11 1','none','#927653',3))+
    txt(0,53,found?parts[p]:'Site '+(i+1),15,'#543c2e');
   art+=group(x,y,1,act('dig',i,item));
  }
 }else{
  art+=rect(74,65,532,176,16,'#ddc095')+rect(88,77,504,151,13,'#806b58');
  for(let i=0;i<3;i++)art+=group(191+i*144,141,1.28,act('slot',i,rect(-53,-43,106,80,9,'#87715e')+bone(i,s.slots.includes(i)?'#fae4b8':'#a48c70','#69594b')+txt(0,53,'Frame '+(i+1),12,'#fff0d1')));
 }
 return svg(art,'Sedimentary layers and a fish fossil reconstruction');
}
function lake(stage){
 const steam=Array.from({length:8},(_,i)=>'<path class="lab-vapor" style="--delay:'+i*.13+'s" d="M'+(111+i*20)+' 181q-8-12 3-24t4-23" fill="none" stroke="#fff9d3" stroke-width="3" stroke-dasharray="3 6"/>').join('');
 const droplets=Array.from({length:10},(_,i)=>'<path class="lab-rain" style="--delay:'+i*.12+'s" d="M'+(337+i*12)+' '+(90+i%3*7)+'l-5 11" stroke="#4c93ac" stroke-width="4" stroke-linecap="round"/>').join('');
 let b=rect(0,0,680,300,0,'#b8dbdc')+
 path('M0 141L129 77L196 123L270 44L354 130L451 67L526 128L603 61L680 120V215H0Z','#95b7ad')+
 path('M218 100L270 44L302 80L278 73L264 83L255 75Z','#eff3da')+
 path('M0 151q86-53 194-5t201-4q83-41 155-14t130-1v109H0Z','#77a683')+
 path('M0 178q89-32 194 2q133 28 243-4q110-39 243-1v125H0Z','#a5bb78')+
 path('M0 230q89-49 207-27t253-5q-63 34-139 53t-209 49H0Z','#66b4bc')+
 path('M1 266q68-22 133-13m-51-24q38-10 80-5m41 8q35 2 59-8','none','#b4e1d2',4);
 for(let i=0;i<21;i++){
  const x=414+i*14,y=165+(i%4)*12;
  b+=group(x,y,.48+(i%4)*.08,path('M0-54L-14-23L-8-26L-20-1H20L8-25L15-22Z',i%2?'#468575':'#578e6d')+rect(-2,0,5,10,1,'#7b7155'));
 }
 b+=group(105,72,1,act('warm',0,circle(0,0,stage>0?38:32,'#ffde95')+circle(0,0,24,'#f5b660')));
 if(stage>=1)b+=steam;
 if(stage>=2)b+=group(379,69,1,act('rain',0,path('M-71 18q-12-22 17-33 10-36 40-19 25-20 45 5 38-7 43 25 0 24-43 22Z',stage===3?'#91b6c3':'#e7ece0','#8cabb0',3)));
 if(stage===3)b+=droplets;
 return svg(b,'A model lake with sunlight, water vapor, cloud droplets and rain');
}
export function fieldLab(kind,ctx){
 const fossil=kind==='fossil',advanced=ctx.grade>=3||ctx.level>=4;
 const s={p:0,pred:'',bones:[],slots:[],selected:-1,cool:20,day:0,msg:'',...ctx.draft};
 const root=ctx.root, question=fossil?'Which place could gently bury and preserve parts of an ancient fish?':advanced?'What can cooling rising moist air produce?':'What can sunshine help lake water do?';
 const correct=fossil?'Soft sediment':advanced?'Cloud droplets':'Evaporate';
 const labels=fossil?['Hot lava','Soft sediment']:advanced?['Cloud droplets','Pebbles']:['Evaporate','Turn to soil'];
 const conclusion=fossil?'These mineralized remains preserve the shape of a fish skeleton. Fossils in sedimentary rock give us evidence of life long ago.':'Sunlight helped liquid water evaporate. As moist air cooled, droplets condensed to form a cloud. Larger drops fell as rain.';
 const mystery=fieldMystery(kind,ctx.grade,ctx.level,ctx.seed);
 const oldMystery=s.mystery?.id===mystery.id?s.mystery:null;
 s.mystery={id:mystery.id,open:oldMystery?.open===true,solved:oldMystery?.solved===true,
   missed:Array.isArray(oldMystery?.missed)?[...new Set(oldMystery.missed.filter(i=>Number.isInteger(i)&&i>=0&&i<mystery.choices.length&&i!==mystery.answer))]:[]};
 let claimed=false;
 const hint=()=>fossil?'Find all three bones. The skull is at the head, the spine joins the pieces, and the tail goes last.':'Warm the lake, cool the moist air, then let cloud droplets grow and fall.';
 ctx.hint(hint);
 const store=()=>ctx.save({...s,bones:[...s.bones],slots:[...s.slots],mystery:{...s.mystery,missed:[...s.mystery.missed]}});
 function set(msg){s.msg=msg;store();draw()}
 function fail(msg){set(msg);ctx.mistake(msg)}
 function found(){
   s.p=2;if(s.pred!==correct)ctx.mistake('Compare the new evidence to your prediction.');set(conclusion);ctx.say(conclusion);
 }
 function run(action,value){
  if(claimed)return;
  if(action==='save'&&s.p===2){claimed=true;ctx.complete(conclusion);return}
  if(action==='mystery-open'&&s.p===2){
    s.mystery.open=true;store();draw();
    root.querySelector('[data-field-action="mystery-answer"]')?.focus({preventScroll:true});
    return
  }
  if(action==='mystery-answer'&&s.p===2&&s.mystery.open&&!s.mystery.solved){
    const selected=Number(value);
    if(!Number.isInteger(selected)||selected<0||selected>=mystery.choices.length||s.mystery.missed.includes(selected))return;
    if(selected===mystery.answer){s.mystery.solved=true;ctx.sound('collect')}
    else s.mystery.missed.push(selected);
    store();draw();
    root.querySelector(s.mystery.solved?'[data-field-action="save"]':'[data-field-action="mystery-answer"]:not([disabled])')?.focus({preventScroll:true});
    return
  }
  if(action==='prediction'&&s.p===0&&labels.includes(value)){s.pred=value;s.p=1;set('');return}
  if(s.p!==1)return;
  const i=Number(value);
  if(action==='dig'&&fossil&&Number.isInteger(i)&&i>=0&&i<3&&!s.bones.includes(i)){
    s.bones.push(i);ctx.sound('collect');set(s.bones.length===3?'All three pieces are ready for the museum.':'You uncovered the '+parts[fossilMap(ctx.seed)[i]].toLowerCase()+'.');return
  }
  if(action==='select'&&fossil&&s.bones.length===3&&[0,1,2].includes(i)&&!s.slots.includes(i)){s.selected=i;set(parts[i]+' selected. Tap its matching frame.');return}
  if(action==='slot'&&fossil&&s.bones.length===3&&[0,1,2].includes(i)&&!s.slots.includes(i)){
    if(s.selected<0)return set('Choose a bone, then touch its frame.');
    if(s.selected!==i)return fail('Look at the head, spine and tail in order.');
    s.slots.push(i);s.selected=-1;ctx.sound('collect');if(s.slots.length===3)return found();set('The '+parts[i].toLowerCase()+' fits.');return
  }
  if(action==='warm'&&!fossil&&s.day===0){s.day=1;set('Follow the dotted path of invisible water vapor rising from the lake.');return}
  if(action==='cloud'&&!fossil&&s.day===1){
    if(s.cool>10)return set('Cool the parcel of moist air to 10 °C or lower in this model.');
    s.day=2;set('Droplets have condensed. Many tiny droplets together make a cloud.');return
  }
  if(action==='rain'&&!fossil&&s.day===2){s.day=3;found()}
 }
 const shuffled=fossilMap(ctx.seed);
 function tools(){
   if(s.p===0)return labels.map(v=>btn('prediction',v,v)).join('');
   if(s.p===2)return btn('save','yes','Save discovery',true);
   if(fossil&&s.bones.length<3)return digPositions.map((_,i)=>s.bones.includes(i)?'':btn('dig',i,'Brush site '+(i+1))).join('');
   if(fossil)return '<div class="lab-fossil-tools">'+shuffled.filter(i=>!s.slots.includes(i)).map(i=>btn('select',i,svg(group(340,144,2.5,bone(i)),parts[i])+parts[i],s.selected===i)).join('')+'</div><div class="lab-options">'+[0,1,2].filter(i=>!s.slots.includes(i)).map(i=>btn('slot',i,'Frame '+(i+1))).join('')+'</div>';
   if(s.day===0)return btn('warm',0,'Warm the lake',true);
   if(s.day===1)return '<div class="lab-dial"><label>Moist air <output class="lab-value">'+s.cool+' °C</output></label><input type="range" aria-label="Moist air temperature" min="0" max="30" step="5" value="'+s.cool+'" data-field-dial></div>'+btn('cloud',0,'Observe the air',true);
   return btn('rain',0,'Let the droplets grow',true);
 }
 function evidenceTools(){
  if(s.p!==2)return '';
  if(!s.mystery.open)return '<p>'+btn('mystery-open','yes','Try an evidence mystery')+'</p>';
  const heading='Evidence mystery: '+mystery.question;
  const feedback=s.mystery.solved?'Case solved! '+mystery.why:s.mystery.missed.length?'Clue: '+mystery.clue:'Use what you saw in the lab. This bonus does not change your score.';
  return '<section aria-label="Evidence mystery"><h4>'+heading+'</h4>'+
    (s.mystery.solved?'':'<div class="lab-options">'+mystery.choices.map((choice,i)=>
      '<button type="button" class="lab-button" data-field-action="mystery-answer" data-value="'+i+'"'+
      (s.mystery.missed.includes(i)?' disabled':'')+'>'+choice+'</button>').join('')+'</div>')+
    '<p role="status">'+feedback+'</p></section>';
 }
 function draw(){
  const title=s.p===0?question:s.p===2?(fossil?'Your fossil is on display.':'Rain returns to the lake.'):fossil?(s.bones.length<3?'Brush the three marked sites in the rock.':'Assemble the fish for the museum display.'):(s.day===0?'Touch the sun to warm the lake.':s.day===1?'Cool the rising moist air.':'Grow cloud droplets until they can fall.');
  root.innerHTML='<section class="bq-lab" data-lab="'+kind+'"><div class="lab-status"><span>'+['Make a prediction','Run your investigation','In your notebook'][s.p]+'</span></div><div class="lab-picture">'+(fossil?quarry(s,ctx.seed):lake(s.day))+'</div><div class="lab-copy"><h3>'+title+'</h3><div class="lab-field-tools">'+tools()+'</div><p role="status">'+s.msg+'</p>'+evidenceTools()+(!fossil?'<p class="lab-model">This model follows a single parcel of moist air. Its condensation temperature depends on how much water vapor it holds.</p>':'')+'</div></section>';
  stage(title);
 }
 function stage(title=root.querySelector('h3').textContent){
  ctx.stage?.draw(view=>expedition(view,kind,s,{title,labels,parts,mystery,shuffled,run,
    cool(value){
      const slider=root.querySelector('[data-field-dial]');if(!slider)return;
      slider.value=String(value);input({target:slider});
    }
  }));
 }
 function click(e){const item=e.target.closest('[data-field-action]');if(item&&root.contains(item))run(item.dataset.fieldAction,item.dataset.value)}
 function input(e){if(e.target.matches('[data-field-dial]')){s.cool=Number(e.target.value);root.querySelector('.lab-value').textContent=s.cool+' °C';store();stage()}}
 root.addEventListener('click',click);root.addEventListener('input',input);draw();
 if(ctx.stage&&!s.p)ctx.say(question);
 return ()=>{root.removeEventListener('click',click);root.removeEventListener('input',input)};
}
