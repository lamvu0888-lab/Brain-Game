import { missions } from './catalog.js';
import { wordFor, words } from './reading-data.js';

export const SAVE_KEY = 'bq-web-v4';
const PREVIOUS_KEY = 'bq-web-v3';
const OLD_KEY = 'bq-web-v1';
const DAY = 86400000;
const recentLimit = 12;
const saveFailures=new WeakMap();
export const saveIssue=state=>saveFailures.get(state);
const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
const bound = (v, min, max, fallback) => Number.isSafeInteger(v) && v >= min && v <= max ? v : fallback;
const object = v => v && typeof v === 'object' && !Array.isArray(v);
const truth = (v, initial) => typeof v === 'boolean' ? v : initial;

export const blueprints = [
  ['cottage', 'Explorer cottage', '', 0], ['tree', 'Apple tree', 'apple', 1],
  ['cookie', 'Cookie factory', 'cookie', 2], ['penguin', 'Penguin sanctuary', 'penguin', 2],
  ['pizza', 'Pizza kitchen', 'pizza', 2], ['shop', 'Market stall', 'shop', 2],
  ['plant', 'Botanical garden', 'plant', 2], ['animal', 'Wildlife lodge', 'animal', 2],
  ['word', 'Little library', 'word', 2], ['story', 'Story castle', 'story', 2],
  ['robot', 'Robot workshop', 'robot', 2], ['apple', 'Orchard bakery', 'apple', 3]
].map(([id, name, activity, required]) => ({id,name,activity,required}));
const legacyIds = ['apple','pizza','shop','plant','animal','word','story','robot'];
const legacyBuildings = {apple:'tree',pizza:'pizza',plant:'plant',animal:'animal',story:'story',robot:'robot'};
export const outfits = {teal:'Juniper',coral:'Coral',plum:'Plum'};

import {audioOptions} from "./audio.js";

export function makeProfile(name='Explorer') {
  return {
    uid:uid(), name:String(name).trim().slice(0,32)||'Explorer', stars:0, lifetimeStars:0, masteryClaims:{},
    onboardingComplete:false, arrival:null, explorer:'scout', house:'cottage', grades:{math:2,science:2,english:2},
    audio5:audioOptions(),soundChoice5:null,voice:true, sfx:true, music:false, reducedMotion:false, table:0, difficulty:2, wordDifficulty:0,storyDifficulty:0, adaptive:true,
    preferredSubject:'any', favorite:'any', duration:10, wordWeight:40, arithmeticWeight:40, independent:true,
    outfit:'teal', hat:'trail', pet:'fox', petName:'Pip', petScarf:'teal', homeLots:{cottage:4}, decorations:{}, unlocked:['cottage'],
    records:{}, vocabulary:{}, lastSkills:[], recentIds:[], paused:{}, round:null, route:null, legacyDone:{}
  };
}

function deviceStorage() {
  try { return globalThis.localStorage; } catch { return null; }
}

function migrate(data) {
  const p = makeProfile();
  if (!object(data)) return p;
  p.onboardingComplete=true;
  const grade = bound(data.grade,1,5,2);
  p.grades = {math:grade,science:grade,english:grade};
  p.stars = bound(data.stars,0,Number.MAX_SAFE_INTEGER,0);
  p.lifetimeStars=p.stars;
  p.voice = truth(data.voice,true);
  let plot = 0;
  for (const id of legacyIds) {
    if (!(data.done?.[id] === true || Number.isInteger(data.done?.[id]) && data.done[id] > 0)) continue;
    p.legacyDone[id] = true;
    const building = legacyBuildings[id];
    if (!building) continue;
    p.unlocked.push(building);
    if (plot === 4) plot++;
    p.homeLots[building] = plot++;
  }
  if (p.stars >= 30) { p.pet = 'dino'; p.petName = 'Dino'; }
  return p;
}

export function cleanProfile(raw, previous=false) {
  if (!object(raw)) return null;
  const p = {...makeProfile(raw.name),...raw,audio5:audioOptions(raw.audio5)};
  p.name = String(raw.name || 'Explorer').trim().slice(0,32)||'Explorer';
  p.petName = String(raw.petName || 'Pip').trim().slice(0,24)||'Pip';
  p.uid = typeof raw.uid === 'string' ? raw.uid : uid();
  p.stars = bound(raw.stars,0,Number.MAX_SAFE_INTEGER,0);
  p.lifetimeStars = Math.max(p.stars,bound(raw.lifetimeStars,0,Number.MAX_SAFE_INTEGER,0));
  p.onboardingComplete = previous || raw.onboardingComplete===true;
  p.explorer = ['scout','ranger','cartographer'].includes(raw.explorer)?raw.explorer:'scout';
  p.house = ['cottage','treehouse','lighthouse'].includes(raw.house)?raw.house:'cottage';
  p.masteryClaims = object(raw.masteryClaims) ? Object.fromEntries(Object.entries(raw.masteryClaims).filter(([,v])=>v===true)) : {};
  p.arrival = object(raw.arrival) && !p.onboardingComplete ? raw.arrival : null;
  p.grades = Object.fromEntries(['math','science','english'].map(s=>[s,bound(raw.grades?.[s],1,5,2)]));
  p.difficulty = bound(raw.difficulty,1,5,2);
  p.table = bound(raw.table,0,12,0);
  p.wordDifficulty=bound(raw.wordDifficulty,0,5,0);p.storyDifficulty=bound(raw.storyDifficulty,0,5,0);
  p.wordWeight = bound(raw.wordWeight,0,100,40);
  p.arithmeticWeight = bound(raw.arithmeticWeight,0,100-p.wordWeight,Math.min(40,100-p.wordWeight));
  p.duration = [5,10,15].includes(raw.duration) ? raw.duration : 10;
  for (const [key,fallback] of Object.entries({voice:true,sfx:true,music:false,independent:true,reducedMotion:false,adaptive:true})) p[key]=truth(raw[key],fallback);
  p.outfit = Object.hasOwn(outfits,p.outfit)?p.outfit:'teal';
  p.petScarf = Object.hasOwn(outfits,p.petScarf)?p.petScarf:'teal';
  p.pet = ['puppy','kitten','fox','panda','rabbit','dino','dragon','penguin','owl','tiger','unicorn','robot'].includes(p.pet)?p.pet:'fox';
  p.hat = p.hat === 'gold' && p.lifetimeStars>=90 ? 'gold' : 'trail';
  p.unlocked = [...new Set(['cottage',...(Array.isArray(raw.unlocked)?raw.unlocked:[])])].filter(k=>blueprints.some(b=>b.id===k));
  p.homeLots = {};
  const used = new Set();
  for (const id of p.unlocked) {
    const square=raw.homeLots?.[id];
    if (Number.isInteger(square) && square>=0 && square<16 && !used.has(square)) {p.homeLots[id]=square;used.add(square);}
  }
  if (p.homeLots.cottage == null) p.homeLots.cottage = Array.from({length:16},(_,i)=>i).find(i=>!used.has(i));
  p.decorations = Object.fromEntries(Object.entries(object(raw.decorations)?raw.decorations:{}).filter(([plot,k])=>/^(?:[0-9]|1[0-5])$/.test(plot) && ['pine','path','flowers','bench'].includes(k) && !Object.values(p.homeLots).includes(+plot)));
  p.records = Object.fromEntries(Object.entries(object(raw.records)?raw.records:{}).filter(([,r])=>object(r) && Number.isFinite(r.total) && r.total>0 && Array.isArray(r.recent)));
  p.vocabulary = object(raw.vocabulary)?raw.vocabulary:{};
  p.paused = object(raw.paused)?raw.paused:{};
  p.lastSkills = Array.isArray(raw.lastSkills)?raw.lastSkills.slice(-10):[];
  p.recentIds = Array.isArray(raw.recentIds)?raw.recentIds.slice(-64):[];
  p.legacyDone = object(raw.legacyDone)?raw.legacyDone:{};
  if (!object(p.round) || !missions[p.round.id] || !Number.isSafeInteger(p.round.seed) || !object(p.round.draft)) p.round=null;
  return p;
}

export function load(storage=deviceStorage()) {
  const parse = key => { try { return JSON.parse(storage.getItem(key)); } catch { return null; } };
  const current=parse(SAVE_KEY);
  const previousStamp=typeof current?.writeId==='string'&&current.version===4?current.writeId:null;
  for (const [old,version] of [[current,4],[parse(PREVIOUS_KEY),3]]) {
    if(old?.version!==version || !Array.isArray(old.profiles))continue;
    const profiles=old.profiles.map(p=>cleanProfile(p,version===3)).filter(Boolean);
    if(profiles.length) {
      const state={version:4,profiles,active:bound(old.active,0,profiles.length-1,0)};
      if(version===4){state.revision=bound(old.revision,0,Number.MAX_SAFE_INTEGER,0);state.writeId=typeof old.writeId==='string'?old.writeId:null;}
      if(version===3){state.writeId=previousStamp;persist(state,storage);}
      return state;
    }
  }
  const state={version:4,writeId:previousStamp,active:0,profiles:[migrate(parse(OLD_KEY))]};
  persist(state,storage);
  return state;
}
export function persist(state,storage=deviceStorage()) {
  try {
    const current=storage.getItem(SAVE_KEY);
    let previous;
    if(current){try{previous=JSON.parse(current)}catch{/* Recover unreadable entries during migration. */}}
    const stamp=previous?.version===4 && typeof previous.writeId==='string'?previous.writeId:null;
    if(stamp!==(state.writeId||null)){
      saveFailures.set(state,'stale');return false;
    }
    const revision=bound(state.revision,0,Number.MAX_SAFE_INTEGER-1,0)+1;
    const writeId=uid();
    storage.setItem(SAVE_KEY,JSON.stringify({...state,version:4,revision,writeId}));
    state.revision=revision;state.writeId=writeId;
    saveFailures.delete(state);return true;
  } catch { saveFailures.set(state,'storage');return false; }
}

export function progressFor(p,id,grade) {
  return p.records[id+'@'+grade] || null;
}
function subjectGrade(p,subject) { return p.grades[subject==='logic'?'math':subject] || 2; }
const isBookMission=id=>['story','nonfiction','gardenbook','reefbook','marsbook','bakerybook'].includes(id);
export function levelFor(p,id,grade) {
  const record=progressFor(p,id,grade),spec=missions[id];
  const base=(spec?.subject==='math'&&(spec.type==='story'||id==='check')?p.wordDifficulty:isBookMission(id)?p.storyDifficulty:0)||p.difficulty;
  if (!p.adaptive || !record || record.recent.length<4) return base;
  const recent=record.recent.slice(-8);
  const rate=recent.filter(x=>x.independent).length/recent.length;
  return Math.max(1,Math.min(5,base+(rate>=.8?1:rate<.6?-1:0)));
}

export function newRound(p,id) {
  const spec=missions[id];
  if (!spec) throw new Error('Unknown mission '+id);
  const grade=subjectGrade(p,spec.subject);
  const round={uid:uid(),id,grade,level:levelFor(p,id,grade),seed:1+Math.floor(Math.random()*0x3fffffff),
    errors:0,hints:0,draft:{},started:Date.now(),completed:false};
  if (id==='word' && p.adaptive) {
    const shelf=words[grade-1];
    const due=shelf.map(([word],index)=>({index,entry:p.vocabulary[word]}))
      .filter(item=>item.entry && item.entry.due<=round.started)
      .sort((a,b)=>a.entry.due-b.entry.due);
    if(due.length) {
      round.seed = round.seed - round.seed%shelf.length + due[0].index;
      round.review = true;
    } else {
      const unseen=shelf.map(([word],i)=>p.vocabulary[word]?null:i).filter(i=>i!==null);
      if(unseen.length)round.seed = round.seed - round.seed%shelf.length + unseen[round.seed%unseen.length];
    }
  }
  p.round=round;
  return round;
}

export function learningStage(record) {
  if (!record) return 'New';
  if (record.total<4) return 'Exploring';
  const recent=record.recent.slice(-6);
  const good=recent.filter(v=>v.independent).length;
  const days=new Set(recent.filter(v=>v.independent).map(v=>new Date(v.date).toDateString()));
  if (good>=5 && days.size>=2) return 'Consistent';
  return good>=3 ? 'Developing' : 'Practicing';
}
export function finishRound(p,r,now=Date.now()) {
  if (!r || r.completed || p.round?.uid !== r.uid || p.recentIds.includes(r.uid)) return {awarded:false,stars:0,unlocks:[]};
  const spec=missions[r.id]; if (!spec) return {awarded:false,stars:0,unlocks:[]};
  r.completed=true;
  p.round.completed=true;
  const key=r.id+'@'+r.grade;
  const rec=p.records[key] ||= {id:r.id,skill:spec.skill||r.id,subject:spec.subject,grade:r.grade,total:0,independent:0,
    first:0,hints:0,attempts:0,reading:0,listening:0,recent:[],last:0,due:0};
  const errors=bound(r.errors,0,1000000,0),hints=bound(r.hints,0,1000000,0);
  const independent=errors===0 && hints===0;
  rec.total++; rec.independent+=Number(independent);rec.first+=Number(errors===0);rec.attempts+=1+errors;rec.hints+=hints;
  const mode=r.draft?.mode;
  if (mode==='Read by Myself') rec.reading++;
  if (mode==='Read to Me' || mode==='Read Along') rec.listening++;
  rec.recent.push({date:now,independent,errors,hints,level:r.level});
  rec.recent=rec.recent.slice(-recentLimit);rec.last=now;
  const cleanRun=rec.recent.reduce((n,v)=>v.independent?n+1:0,0);
  rec.due=now+DAY*([1,2,3,7,14,30][Math.min(cleanRun,5)]);
  if(r.id==='word') {
    const [word]=wordFor(r.grade,r.seed), old=p.vocabulary[word]||{total:0,independent:0};
    const n=old.independent+Number(independent);
    p.vocabulary[word]={total:old.total+1,independent:n,due:now+DAY*(independent?Math.min(30,2**Math.min(n,5)):1)};
  }
  p.lastSkills=[...p.lastSkills,r.id].slice(-10);p.recentIds=[...p.recentIds,r.uid].slice(-64);
  const isBook=isBookMission(r.id);
  const masteryKey=spec.subject+':'+spec.skill+'@'+r.grade;
  const mastery=independent && learningStage(rec)==='Consistent' && !Object.hasOwn(p.masteryClaims,masteryKey);
  const stars=(isBook?15:10)+(mastery?25:0);
  if(mastery)p.masteryClaims[masteryKey]=true;
  p.lifetimeStars=Math.max(p.stars,p.lifetimeStars||0)+stars;
  p.stars+=stars;
  const unlocks=[];
  for (const b of blueprints) {
    if (b.activity!==r.id || p.unlocked.includes(b.id)) continue;
    const credits=Object.values(p.records).filter(x=>x.id===r.id).reduce((n,x)=>n+x.independent,0);
    if (credits>=b.required) {p.unlocked.push(b.id);unlocks.push(b.name);}
  }
  if(mastery)unlocks.push(spec.skill+' mastery bonus');
  return {awarded:true,stars,masteryStars:mastery?25:0,unlocks};
}

// Theme lists preserve a story arc. In an open route, practice rotates between
// skills and uses first-attempt evidence to prioritize due review.
export function chooseRoute(p,catalog=missions,theme) {
  const total=p.duration===5?3:p.duration===15?7:5;
  const pool=Object.keys(catalog).filter(id=>id!=='check');
  const listed=Array.isArray(theme)?theme.filter(id=>pool.includes(id)):typeof theme==='string'?pool.filter(id=>catalog[id].place===theme):[];
  const source=listed.length?listed:pool;
  const result=[];
  const count=total-(p.independent && catalog.check?1:0);
  const now=Date.now();
  for(let i=0;i<count;i++) {
    let possible=source.filter(id=>!result.includes(id));
    if(!possible.length) possible=source.filter(id=>id!==result.at(-1));
    if(!possible.length) possible=source;
    if(!possible.length)break;
    const priority=id=>{
      const s=catalog[id],rec=progressFor(p,id,subjectGrade(p,s.subject));
      let weight=rec?(rec.due<=now?4:0.65):2;
      if(p.adaptive && ['Multiplication','Division'].includes(s.skill)) {
        const related=Object.values(p.records).filter(x=>x.skill===s.skill && x.id!==id && x.grade===subjectGrade(p,s.subject)).sort((a,b)=>b.last-a.last)[0];
        if(related?.recent.at(-1)?.independent===false)weight*=2;
      }
      if(id===p.favorite)weight*=2;
      if(s.subject===p.preferredSubject)weight*=2.5;
      if(catalog[result.at(-1)]?.subject===s.subject)weight*=.55;
      if(p.lastSkills.slice(-2).includes(id))weight*=.45;
      if(rec && p.adaptive && rec.recent.at(-1)?.independent===false)weight*=1.4;
      return weight;
    };
    if(Array.isArray(theme)) {result.push(possible[0]);continue;}
    // Choose a subject, then the math category. A category with many activities
    // should not outweigh the family's percentage preference.
    const groups = new Map();
    for(const id of possible){const subject=catalog[id].subject;if(!groups.has(subject)) groups.set(subject,[]); groups.get(subject).push(id);}
    const pick=(values,fn)=>{
      const weights=values.map(fn),totalWeight=weights.reduce((a,b)=>a+b,0);
      let mark=Math.random()*totalWeight;
      for(let j=0;j<values.length;j++){mark-=weights[j];if(mark<0)return values[j];}
      return values[values.length-1];
    };
    const group=pick([...groups.values()],arr=>Math.max(...arr.map(priority)));
    let choices=group;
    if(catalog[group[0]].subject==='math') {
      const cats={story:[],arithmetic:[],logic:[]};
      group.forEach(id=>(cats[catalog[id].type] || cats.arithmetic).push(id));
      const weights={story:p.wordWeight,arithmetic:p.arithmeticWeight,logic:100-p.wordWeight-p.arithmeticWeight};
      const categories=Object.keys(cats).filter(c=>cats[c].length && weights[c]>0);
      if(categories.length)choices=cats[pick(categories,c=>weights[c])];
    }
    result.push(pick(choices,priority));
  }
  if(p.independent && catalog.check)result.push('check');
  return result;
}
