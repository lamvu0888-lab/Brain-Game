import * as T from 'three';
import {button,text,sheet,modal,box,$,notify} from './ui.js';
import {arcade,packs,games} from './arcade.js';
import {missions} from '../docs/catalog.js';
import {places,entry} from './nav.mjs';
import {sagas,careers,daily,log,select,active,advance,lessonId,prize} from './expeditions.mjs';
import {together} from './together.js';

function layout(css='phoneTiles'){
 const row=document.createElement('div');row.className=css;box.append(row);return row
}
function tile(parent,title,fn,art,desc='',css=''){
 const b=button('',fn,parent,css);
 if(art){
   const img=document.createElement('img');img.alt='';img.src='./assets/'+(art.includes('/')?art:'village4/'+art)+'.webp';b.append(img)
 }
 const name=document.createElement('span');name.textContent=title;b.append(name);
 if(desc){const s=document.createElement('small');s.textContent=desc;name.append(s)}
 return b
}
function stepInfo(key){
 const game=games.find(g=>g.id===key);
 if(game)return game;
 const m=missions[lessonId(key)];
 return {id:lessonId(key),title:m?.title,lesson:true}
}
const sites=['bakery','home','library','greenhouse','market','pier'];
const treasures=['Cinnamon buns','A picnic blanket','A mystery book','Seedlings','Puppy biscuits','A model sailboat'];
export function phone(api){
 const {town,w,p,sound,save,status,original,travel,read,move,stop,pose,guidebook}=api;
 const store=()=>log(w);
 const team=together(api,hub);
 const d=()=>active(p);
 const star=key=>store().won[key]?'✓  ':'';
 const hunt=new T.Group(),pack=new T.Group();
 town.add(hunt,pack);
 function piece(parent,geo,color,x,y,z){
   const a=new T.Mesh(geo,new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.24}));
   parent.add(a);a.position.set(x,y,z);return a
 }
 const beacon=piece(hunt,new T.OctahedronGeometry(.29),0x39eacc,0,1.9,0);
 piece(hunt,new T.TorusGeometry(.69,.055,8,32),0xffda59,0,.08,0).rotation.x=Math.PI/2;
 hunt.userData.action='phone:go';hunt.visible=pack.visible=false;
 for(const [x,y,z,c] of [[.55,.43,.4,0xe35b4d],[.57,.08,.42,0xffda65],[.07,.46,.43,0xffda65]])
   piece(pack,new T.BoxGeometry(x,y,z),c,0,0,0);
 let lastTarget='',walking=false;
 const activeTask=()=>store().parcel||d();
 function site(){
   const parcel=store().parcel;
   return parcel?sites[parcel.loaded?parcel.end:parcel.start]:d()?.site
 }
 const complete=()=>d()&&d().index>=d().steps.length;
 function title(){
   const a=store().parcel,q=d();
   if(a)return (a.loaded?'Deliver · ':'Collect · ')+places[site()].name;
   return q?(complete()?'Collect your badge':stepInfo(q.steps[q.index]).title):'';
 }
 const oldQuest=$('quest').onclick;
 function refresh(){
   $('phone').classList.toggle('online',team.ready());
   status();
   if(team.ready())team.hud();
   else if(activeTask()){
    $('goal').textContent=title();$('progress').textContent=store().parcel?'Village courier':d().title+' · '+d().index+'/'+d().steps.length;
   }
   $('quest').onclick=()=>team.ready()?team.menu():activeTask()?taskMenu():oldQuest();
   $('quest').setAttribute('aria-label',team.ready()?'Team hunt':activeTask()?title():'Festival mission');
 }
 function open(title){
   modal(title);layout('phoneHeader');
 }
 function back(fn=hub,label='‹  Quest phone'){button(label,fn,box,'guideBack')}
 function hub(){
   open('Quest phone');
   const a=activeTask(),today=daily(),count=games.filter(g=>star('play/'+g.id)).length;
   if(a)tile(box,title(),taskMenu,'sign','Continue your mission','phoneWide');
   else tile(box,star('mission/'+today.id)+'Today’s field trip',()=>brief(today),'arrival4/harbor','Three stops · Start or resume','phoneWide');
   const apps=layout('phoneTiles apps');
   tile(apps,'Missions',journeys,'lighthouse','Story adventures');
   tile(apps,'Friends',team.menu,'fountain',team.ready()?'Room open':'Private room');
   for(const [key,[label,items,,art]] of Object.entries(packs))tile(apps,label,()=>shelf(key),art,items.filter(i=>star('play/'+i.id)).length+' / '+items.length);
   tile(apps,'Jobs',jobs,'shop','Village careers');
   tile(apps,'Courier',courier,'cottage','Pick up & deliver');
   tile(apps,'My kart',api.drive,'path',read().driving?'Park kart':'Drive in town');
   tile(apps,'Map',guidebook.destinations,'harbortown','Travel anywhere');
   tile(apps,'Camera',photo,'gull','Save a photo');
   tile(apps,'Badges',badges,'story',count+' games won');
   tile(apps,'Learn',()=>guidebook.learn(),'library',Object.keys(missions).length+' originals');
   button('Sunbeam Festival',oldQuest);
 }
 function badges(){
   open('My badges');
   const wins=Object.keys(store().won),completed=Object.values(store().trails).filter(q=>q.finished);
   text('You’ve finished '+completed.length+' missions and delivered '+Object.keys(store().errands).length+' different parcels. Each game earns three stars on your first win.');
   const list=layout('phoneTiles');
   for(const q of completed)tile(list,q.title,()=>brief(q),q.image||'lamp','Completed');
   for(const g of games)if(wins.includes('play/'+g.id))tile(list,g.title,()=>play(g.id),null,'Play again');
   if(!wins.length)button('Start an adventure',journeys,box,'primary');back()
 }
 function journeys(){
   open('Story missions');
   const day=daily();
   tile(box,star('mission/'+day.id)+day.title,()=>brief(day),'arrival4/harbor','Today’s adventure','phoneWide');
   const list=layout();
   for(const q of [...Object.values(store().trails).filter(a=>a.id.startsWith('day-')&&a.id!==day.id&&!a.finished),...sagas]){
     const at=store().trails[q.id]?.index||0;
     tile(list,star('mission/'+q.id)+q.title,()=>brief(q),q.image||'sign',q.who+' · '+at+' / '+q.steps.length)
   }
   back();
 }
 function jobs(){
   open('Village careers');
   text('Choose a job. Finish each task, then collect your badge in the village.');
   const list=layout();
   for(const q of careers)tile(list,star('mission/'+q.id)+q.title,()=>brief(q),null,places[q.site].name);
   back()
 }
 function brief(quest){
   const q=store().trails[quest.id]||quest;
   open(q.title);text(q.who+' · '+q.line);
   const list=layout('phoneSteps');
   q.steps.forEach((key,i)=>{const li=document.createElement('span');li.textContent=(q.index>i?'✓  ':i+1+'   ')+stepInfo(key).title;list.append(li)});
   if(q.finished)button('Play again',()=>{delete store().trails[q.id];begin(quest)},box,'primary');
   else button(q.index?'Resume mission':'Accept mission',()=>begin(q),box,'primary');
   button('Hear the message',()=>sound.say(q.line,'child'));
   back(q.id.startsWith('job-')?jobs:journeys,'‹  Back')
 }
 function begin(q){
   if(store().parcel){store().held=store().parcel;delete store().parcel}
   select(p,{...q,index:0,finished:false,baseline:null});
   save();refresh();taskMenu()
 }
 function taskMenu(){
   if(store().parcel)return courier();
   const q=d();if(!q)return hub();
   open(q.title);text(q.who+' · '+q.line);
   if(complete()){
    text('You did it! Your badge is waiting at '+places[q.site].name+'.');
    button('Walk to my badge',follow,box,'primary')
   }else{
    const next=stepInfo(q.steps[q.index]);
    text('Stop '+(q.index+1)+' of '+q.steps.length+' · '+next.title);
    if(next.description)text(next.description);
    button('Play '+next.title,()=>next.lesson?original(next.id):play(next.id),box,'primary');
    button('Walk to '+places[q.site].name,follow)
   }
   button('Pause mission',()=>{delete store().current;save();stop();refresh();hub()});back()
 }
 function courier(){
   const a=store().parcel;
   open('Village courier');
   if(a){
     const line=(a.loaded?'Bring ':'Pick up ')+treasures[a.start].toLowerCase()+(a.loaded?' at ':' from ')+places[site()].name+'.';
     text(line);sound.say(line);
     button(a.loaded?'Walk to delivery':'Walk to pickup',follow,box,'primary');
     button('Pause delivery',()=>{store().held=a;delete store().parcel;stop();save();refresh();hub()})
   }else{
     text('Carry a parcel across town. Walk on your own, ride a bike or follow the route.');
     if(store().held)button('Resume my parcel',()=>{store().parcel=store().held;delete store().held;save();refresh();courier()},box,'primary');
     const list=layout();
     treasures.forEach((title,i)=>tile(list,(store().errands[i]?'✓  ':'')+title,()=>{
       store().parcel={start:i,end:(i+3)%6,loaded:false};delete store().held;save();refresh();courier()
     },['cookie','bed','story','plant','shop','sailboat'][i],places[sites[i]].name))
   }
   back()
 }
 function follow(){
   sheet.close();if(read().area!=='town')travel('town');
   const goal=entry(places[site()],2.45);
   if(near(goal))return arrive();
   walking=true;move(goal,()=>{walking=false;if(near(goal)&&activeTask()){lastTarget=site()+(store().parcel?'parcel':'quest');arrive()}else notify('Park and walk the last few steps.')})
 }
 function near(goal){const {pos}=read();return Math.hypot(pos.x-goal.x,pos.z-goal.z)<1.15}
 function arrive(){
   stop();walking=false;
   const a=store().parcel,q=d();
   if(a){
     pose('carry');
     if(!a.loaded){a.loaded=true;sound.play('collect');save();refresh();return courier()}
     store().errands[a.start]=true;delete store().parcel;
     return finish('courier/'+a.start,'Delivered '+treasures[a.start].toLowerCase()+'!',2)
   }
   if(!q)return;
   if(complete()){
     q.finished=true;delete store().current;
     return finish('mission/'+q.id,q.title+' badge earned!',5)
   }
   taskMenu()
 }
 function finish(key,line,n){
   const stars=prize(p,key,n);save();refresh();sound.play('success');pose('happy');
   open('Wonderful work!');text(line+(stars?'  +'+stars+' stars':''));sound.say(line);
   button('Back to town',()=>sheet.close(),box,'primary');button('See badges',badges);back()
 }
 function shelf(key){
   const [label,items,,art]=packs[key];open(label);
   if(key==='garage')tile(box,read().driving?'Park kart':'Drive around town',api.drive,'harbortown','Free ride','phoneWide');
   const list=layout('phoneList');
   for(const [i,g] of items.entries()){
     const b=tile(list,star('play/'+g.id)+g.title,()=>play(g.id),null,g.description);
     b.dataset.game=g.id;
     const rank=document.createElement('b');rank.textContent=String(i+1).padStart(2,'0');b.prepend(rank)
   }
   back()
 }
 function play(id){
   arcade(api,id,(key,updated)=>updated?taskMenu():shelf(key))
 }
 function photo(){
   sheet.close();
   const {renderer,scene,cam}=api;
   renderer.render(scene,cam);
   renderer.domElement.toBlob(blob=>{
     if(!blob)return notify('Camera unavailable.');
     const url=URL.createObjectURL(blob);
     open('Village postcard');
     const a=document.createElement('a');a.href=url;a.download='Sunbeam-Village.png';a.textContent='Save this photo';
     const img=document.createElement('img');img.className='postcard';img.alt='My village photo';img.src=url;
     box.append(img,a);back();
     sheet.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
   })
 }
 function tick(t,dt){
   const {pos,hero,area,first}=read();
   team.tick(t,dt);
   for(let i=0;i<floats.length;i++){
    const o=floats[i];o.rotation.y=Math.atan2(api.cam.position.x-o.parent.position.x,api.cam.position.z-o.parent.position.z);
    if(!p.reducedMotion)o.position.y=1.04+.055*Math.sin(2*t+i)
   }
   const key=site();
   const visible=area==='town'&&!!key;
   hunt.visible=visible;pack.visible=visible&&!!store().parcel?.loaded&&!first;
   if(!visible){lastTarget='';return}
   const goal=entry(places[key],2.45);
   hunt.position.set(goal.x,0,goal.z);
   beacon.position.y=1.9+.16*Math.sin(3*t);beacon.rotation.y=t;
   if(pack.visible){
     const a=hero.rotation.y;pack.rotation.y=a;
     pack.position.set(pos.x+Math.sin(a)*.46,pos.y+.8,pos.z+Math.cos(a)*.46);
   }
   const dest=key+(store().parcel?'parcel':'quest');
   if(walking&&!read().following)walking=false;
   if(!near(goal))lastTarget='';
   else if(dest!==lastTarget&&!sheet.open){
     lastTarget=dest;if(!walking)arrive()
   }
 }
 // In-town invitations are physical tokens. Each has a distinct symbol
 // which doubles as the sign on one of the six destination routes.
 const locations={sports:[4.32,9.25],wild:[8.1,-5.45],makers:[-8,-5.45],pets:[9.75,3.75],garage:[-7.7,12.3],creative:[-2.6,-5.55]};
 const floats=[];
 for(const [k,[x,z]] of Object.entries(locations)){
   const g=new T.Group(),orb=new T.Group();town.add(g);g.add(orb);g.position.set(x,0,z);orb.position.y=1.03;
   g.userData.action='arcade:'+k;
   piece(g,new T.CylinderGeometry(.26,.35,.18,12),0x34595b,0,.1,0);
   piece(g,new T.CylinderGeometry(.06,.06,.78,10),0x9a542d,0,.48,0);
   const rim=piece(orb,new T.TorusGeometry(.37,.047,8,24),0xffcd58,0,0,0);
   const c=document.createElement('canvas');c.width=c.height=128;
   const ctx=c.getContext('2d');ctx.fillStyle='#164d57';ctx.fillRect(0,0,128,128);
   const img=new Image(),texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
   img.onload=()=>{ctx.drawImage(img,10,10,108,108);texture.needsUpdate=true};
   img.src='./assets/village4/'+packs[k][3]+'.webp';
   const badge=new T.Mesh(new T.CircleGeometry(.36,24),new T.MeshBasicMaterial({map:texture,side:T.DoubleSide,toneMapped:false}));
   orb.add(badge);floats.push(orb)
 }
 function visit(k){
   const [x,z]=locations[k],goal={x,z};
   if(near(goal))shelf(k);
   else move(goal,()=>{if(near(goal))shelf(k);else notify('Move closer to the golden sign.')})
 }
 function invite(name){
   const q=sagas.find(a=>a.who===name&&!store().trails[a.id]?.finished)||sagas.find(a=>a.who===name);
   if(q)button('Mission · '+q.title,()=>brief(q));
 }
 $('phone').onclick=hub;
 return {hub,refresh,tick,follow,team,visit,invite,hasTask:()=>!!activeTask(),shelf,
   returned(id){
    const done=advance(p,id,true);
    if(done){save();notify('Mission updated! Tap the goal to continue.',4200)}
    refresh()
   }}
}
