import {cleanProfile,makeProfile} from './journal.js';
import {ensurePetState} from './pet-catalog.js';
import {structures,districts,furnishings} from './village4-model.js';

const MAX_BYTES=4*1024*1024;
const FORMAT='brain-quest-explorer';
const unsafeKeys=new Set(['__proto__','prototype','constructor']);
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const invalid=()=>new Error('This file is not a supported Brain Quest explorer backup.');
const number=n=>Number.isSafeInteger(n)&&n>=0;
const cleanText=s=>typeof s==='string'&&!/[\u0000-\u001f\u007f]/u.test(s);

export function renameExplorer(profile,text){
  if(!cleanText(text)||!text.trim()||text.trim().length>32)return false;
  profile.name=text.trim();return true;
}
export function exportExplorer(p){
  return JSON.stringify({format:FORMAT,version:4,exported:new Date().toISOString(),profile:p},null,2);
}
export function downloadExplorer(p){
  const url=URL.createObjectURL(new Blob([exportExplorer(p)],{type:'application/json'}));
  const a=document.createElement('a');
  a.href=url;
  const safeName=p.name.replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'Explorer';
  a.download='BrainQuest-'+safeName+'-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function checkTree(v,depth=0){
  if(depth>26)throw invalid();
  if(v===undefined)return;
  if(typeof v==='string'){
    if(v.length>16000 || /[<>]|(?:javascript|data):\s*[^\s]|\bon[a-z]+\s*=|url\(\s*['"]?https?:/i.test(v))throw invalid();
    return;
  }
  if(v===null||typeof v==='boolean')return;
  if(typeof v==='number'){if(!Number.isFinite(v))throw invalid();return}
  if(Array.isArray(v)){if(v.length>10000)throw invalid();for(const item of v)checkTree(item,depth+1);return}
  if(!object(v))throw invalid();
  for(const [key,value] of Object.entries(v)){
    if(unsafeKeys.has(key)||key.length>150||/[<>"\u0000-\u001f]/u.test(key))throw invalid();
    checkTree(value,depth+1);
  }
}
const safeBase = r => object(r)&&cleanText(r.name)&&r.name.trim().length>0&&r.name.trim().length<=32&&number(r.stars)&&
  object(r.grades)&&['math','science','english'].every(s=>[1,2,3,4,5].includes(r.grades[s]))&&object(r.records)&&Array.isArray(r.unlocked);
function checkRecord(r){
  if(!object(r)||!number(r.total)||!number(r.independent)||!number(r.first)||!number(r.attempts)||!number(r.hints)||
     !cleanText(r.id)||!cleanText(r.skill)||!['math','science','english','logic'].includes(r.subject)||
     ![1,2,3,4,5].includes(r.grade)||!Array.isArray(r.recent)||!r.recent.every(x=>object(x)&&number(x.date)&&typeof x.independent==='boolean'))throw invalid();
}
export function readBackup(text){
  if(typeof text!=='string'||text.length>MAX_BYTES)throw invalid();
  let bundle;
  try{bundle=JSON.parse(text)}catch{throw invalid()}
  if(!object(bundle))throw invalid();
  const envelope=bundle.format===FORMAT;
  const store=Array.isArray(bundle.profiles)&&Number.isSafeInteger(bundle.active);
  if(![3,4].includes(bundle.version)||(!envelope&&!store))throw invalid();
  const raw=envelope?bundle.profile:bundle.profiles[bundle.active];
  if(!safeBase(raw))throw invalid();
  checkTree({...raw,name:'',petName:'',arrival:raw.arrival&&{...raw.arrival,name:'',petName:''},petCare:raw.petCare&&{...raw.petCare,names:{}}});
  if(raw.petName!=null&&(!cleanText(raw.petName)||raw.petName.length>24))throw invalid();
  Object.values(raw.records).forEach(checkRecord);
  if(raw.vocabulary!==undefined){
    if(!object(raw.vocabulary)||!Object.entries(raw.vocabulary).every(([k,x])=>k.length>0&&object(x)&&number(x.total)&&number(x.independent)))throw invalid();
  }
  for(const key of ['paused','masteryClaims','petCare','learningCalendar','dailySettings','town4']){
    if(raw[key]!=null&&!object(raw[key]))throw invalid();
  }
  for(const key of ['projectItems','recentIds','lastSkills']){
    if(raw[key]!=null&&(!Array.isArray(raw[key])||raw[key].some(v=>typeof v!=='string')))throw invalid();
  }
  if(raw.town4){
    const t=raw.town4;
    const has=(dict,key)=>typeof key==='string'&&Object.hasOwn(dict,key);
    if(t.version!==1||!object(t.lots)||!object(t.levels)||!object(t.rooms)||!Array.isArray(t.owned)||
       t.owned.some(id=>!has(structures,id)&&!(typeof id==='string'&&id.startsWith('room-')&&has(furnishings,id.slice(5))))||
       !Object.entries(t.lots).every(([i,id])=>/^(?:0|[1-9]\d?)$/.test(i)&&Number(i)<64&&has(structures,id))||
       !Object.entries(t.levels).every(([id,level])=>has(structures,id)&&[1,2,3].includes(level))||
       !Object.entries(t.rooms).every(([i,id])=>/^[0-3]$/.test(i)&&has(furnishings,id))||
       (t.expansions!=null&&(!Array.isArray(t.expansions)||t.expansions.some(id=>!has(districts,id)))))throw invalid();
  }
  const c=raw.learningCalendar;
  if(c){
    for(const key of ['days','weeks','dayClaims','weekClaims'])if(c[key]!=null&&!object(c[key]))throw invalid();
    for(const key of ['day','week'])if(c[key]!=null){
      const plan=c[key];
      if(!object(plan)||!Array.isArray(plan.stops)||!plan.stops.every(s=>object(s)&&typeof s.id==='string'&&typeof s.done==='boolean'&&number(s.minutes)))throw invalid();
    }
    for(const key of ['days','weeks'])if(!Object.values(c[key]||{}).every(s=>object(s)&&number(s.done)&&number(s.total)))throw invalid();
  }
  const next=cleanProfile(raw,bundle.version===3);
  if(next.petCare)ensurePetState(next);
  // Import creates a separate explorer. Existing profiles, even one with the same
  // name and source identifier, continue to own their original progress.
  next.uid=makeProfile().uid;
  return next;
}
const scopeDescriptions={
  learning:'Clear learning records, review dates and unfinished missions. Keep stars, companions, shops, owned items and village.',
  daily:'Start today’s adventure again. Earned items and previously claimed bonuses stay recorded.',
  layout:'Return village buildings and furniture to their starting positions. Keep purchased land, buildings and upgrades.',
  entire:'Start this explorer again with no progress or stars. The next visit opens adoption and house selection.',
  delete:'Remove this explorer from this device. Other explorers keep their own progress.'
};
export const resetDescriptions=scopeDescriptions;
export function resetExplorer(state,index,scope,actions){
  const p=state.profiles[index];
  if(!p||!Object.hasOwn(scopeDescriptions,scope))throw Error('Choose an explorer and a reset option.');
  if(scope==='daily')actions.resetToday(p);
  if(scope==='layout')actions.resetVillageLayout(p);
  if(scope==='learning'){
    const fresh=makeProfile();
    for(const key of ['records','vocabulary','recentIds','lastSkills','round','route','paused','legacyDone'])p[key]=fresh[key];
    p.finishedTrips=0;
    actions.resetCalendarLearning(p);
  }
  if(scope==='entire')state.profiles[index]=makeProfile();
  if(scope==='delete'){
    state.profiles.splice(index,1);
    if(!state.profiles.length)state.profiles.push(makeProfile());
    if(index<state.active)state.active--;
    state.active=Math.min(state.active,state.profiles.length-1);
  }
  return state.profiles[state.active];
}
