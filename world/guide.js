import {$,sheet,box,modal,button,text} from './ui.js';
import {missions} from '../docs/catalog.js';
import {greetings} from '../docs/voices11.js';
import {regions,neighbors,shelves,journal} from './passport.mjs';

const sections={math:'Math',science:'Science',english:'Reading',logic:'Logic',books:'Stories',all:'All'};
const images={math:'cookie-workshop',english:'dragon-glade',logic:'lantern-bridge',science:'greenhouse-lab'};
const tripArt={town:'island',hall:'cinema4/bakery-1',lake:'lantern-bridge',forest:'dragon-glade',farm:'picnic-orchard',beach:'tide-pool',city:'greenhouse-lab',mountain:'penguin-cove',dream:'cinema4/mars-2'};
const stories=['birthdaybook','gardenbook','bakerybook','reefbook','marsbook','story','nonfiction'];
const extra={adopt:'Adopt a pet',closet:'Pet closet',museum:'Fossil museum',daily:'Daily adventure',weekly:'Weekly project',gallery:'All original activities',pet:'Pet collection',petshop:'Pet shop',fashion:'Dress up',drawing:'Art studio',golf:'Mini golf',fishing:'Fishing pond',playground:'Playground',town:'Town designer',adventure:'Learning adventure',books:'Full bookshelf',parents:'Parent dashboard',resume:'Continue my activity'};
export function guide({w,p,go,meet,play,travel,visit,where,cycle,say,weather,home}){
 function cover(btn,image){
  const img=document.createElement('img');img.alt='';img.decoding='async';img.src='./assets/'+image+(image==='neighbors'?'.png':'.webp');btn.prepend(img);return btn;
 }
 function panel(title){modal(title);const root=document.createElement('div');root.className='guide';box.append(root);return root}
 function row(root,css='indexlist'){const a=document.createElement('div');a.className=css;root.append(a);return a}
 const item=(el,name,fn,hot=false)=>button(name,fn,el,hot?'primary':'');
 function back(f=hub,label='Explorer guide'){button(label,f,box,'guideBack')}
 const extraLink=(el,id)=>item(el,extra[id],()=>go(id));
 function portrait(el,id,color){
  el.style.setProperty('--friend',color);
  el.style.setProperty('--face',({hana:0,leo:25,mia:50,oliver:75,bella:100})[id]+'%');
 }
 function games(){
  const root=panel('Games with friends');
  const list=row(root);
  for(const id of ['leo','hana','mia','bella']){
   const [name,label,game]=neighbors[id];
   item(list,label+' with '+name,()=>play(game,id));
  }
  item(list,'Make a picnic',()=>play('picnic','mia'));
  item(list,'Trampoline trail',()=>play('bounce','leo'));
  item(list,'Ride a bike',cycle);
  for(const id of ['golf','playground','drawing','fishing'])extraLink(list,id);
  back();
 }
 function destinations(){
  const root=panel('World map');
  const list=row(root,'islands');
  const j=journal(w);
  for(const [id,title] of Object.entries(regions)){
   const b=cover(item(list,title,()=>travel(id)),tripArt[id]);
   if(id==='forest'&&!j.bridge){const tip=document.createElement('small');tip.textContent='Build the bridge';b.append(tip)}
   if(j.earned[id]||id==='lake'&&j.bridge)b.classList.add('collected');
  }
  item(root,'Village buildings',visit);back();
 }
 function greeting(id){
  const [name,label,game,color]=neighbors[id],j=journal(w);
  const again=!!j.visits[id];
  const line=greetings[id][again?1:0];
  const root=panel(name);
  const speech=row(root,'dialogue');speech.style.borderColor=color;portrait(speech,id,color);
  const message=document.createElement('p');message.textContent=line;speech.append(message);
  say(line);
  item(root,label,()=>game==='lake'?travel('lake'):play(game,id),true);
  item(root,'Invite home',()=>home(id));
  item(root,'Hear again',()=>say(line));
  if(again&&j.memories[id]){const count=Object.values(j.memories[id]).reduce((a,b)=>a+b,0);text(count+' shared '+(count===1?'adventure':'adventures'))}
  back(roster,'All friends');
 }
 function roster(){
  const root=panel('Meet the neighbors');
  const j=journal(w);
  for(const [id,[name,label,game,color]] of Object.entries(neighbors)){
    const b=item(root,name+' · '+label,()=>meet(id));
    b.classList.add('friendentry');portrait(b,id,color);
    if(j.visits[id])b.classList.add('collected');
  }
  item(root,'Play together',games,true);back();
 }
 function learn(section){
  if(section==='here'&&where()==='hall')section='all';
  const local=section==='here'?where():null;
  const root=panel(local?'Activities here':'Activities & stories');
  if(!section)section='all';
  if(!local){
   const map=item(root,'3D learning map',()=>go('gallery'),true);
   map.classList.add('atlas-nine');
  }
  const group=row(root,'tabs');
  for(const [k,name] of Object.entries(sections))item(group,name,()=>learn(k),k===section);
  const list=row(root,'indexlist');
  const matches=local?shelves[local]||[]:section==='books'?stories:Object.keys(missions).filter(id=>section==='all'||missions[id].subject===section);
  for(const id of matches){
    const m=missions[id],image=id==='birthdaybook'?'daily4/festival':id.endsWith('book')?'cinema4/'+id.slice(0,-4)+'-1':images[m.subject];
    const b=cover(item(list,m.title,()=>go(id)),image);b.dataset.original=id;b.title=m.invite;
    if((p.round?.id===id&&!p.round.completed)||p.paused?.['solo:'+id])b.classList.add('bookmarked');
    else if(Object.values(p.records||{}).some(r=>r.id===id&&r.total))b.classList.add('collected');
  }
  if(['science','books','all'].includes(section)||local==='city')extraLink(list,'museum');
  if(['english','books','all'].includes(section)||local==='library')extraLink(list,'books');
  if(local==='library')item(list,'Visit Learning Hall',()=>travel('hall'));
  if(local==='home'){
   item(list,'Play piano',()=>play('piano','bella')); item(list,'Make a picnic',()=>play('picnic','mia'));
   item(list,'Invite a friend',roster);
  }
  if(local==='home')for(const id of ['drawing','town','pet'])extraLink(list,id);
  if(section==='books'||local==='library')item(list,'The Lost Sun',()=>travel('library'));
  if(!local){const head=row(root,'tabs');for(const id of ['daily','weekly','adventure'])extraLink(head,id)}
  back();
 }
 function hub(){
  const root=panel('Explorer guide');
  const list=row(root,'islands');
  for(const [name,fn,image] of [
    ['Meet friends',roster,'neighbors'],['World map',destinations,'island'],
    ['Activities & stories',()=>learn(),'cinema4/garden-1'],['Play together',games,'picnic-orchard']
  ])cover(item(list,name,fn),image);
  const toolbar=row(root,'indexlist');
  if(p.round&&!p.round.completed)extraLink(toolbar,'resume');
  item(toolbar,'Learning Hall',()=>travel('hall'));
  item(toolbar,'Ride a bike',cycle);
  item(toolbar,'Sky & weather',weather);
  for(const id of ['daily','weekly','pet','petshop','adopt','fashion','closet','drawing','town','gallery','parents'])extraLink(toolbar,id);
 }
 return {hub,learn,roster,games,greeting,destinations};
}
