import {townKart} from './town-kart.js';
import {phone} from './phone.js';
import {shareStage} from './stage.js';
import {friends} from './friends.js';
import {playGame} from './games.js';
import {district} from './districts.js';
import {wilds} from './wilds.js';
import {bicycle,kiosk,mobileWeather} from './outdoors.js';
import {housePlay} from './houseplay.js';
import {piano} from './piano.js';
import {guide} from './guide.js';
import {neighbors,journal,played,regions} from './passport.mjs';
import {launchOriginal,originalTitles} from '../docs/archive.js';
import {welcomes} from '../docs/voices11.js';
import {boating} from './boating.js';
import {fishing,species} from './fishing.js';
import {parkRide} from './park.js';
import {rainlight} from './rain.js';
import * as T from 'three';
import {load,persist,saveIssue,levelFor,SAVE_KEY} from '../docs/journal.js';
import {places,entry,walls,nav,inside} from './nav.mjs';
import {progress,nextStop,award,record} from './gameplay.mjs';
import {batch,dispose,lighting,spot} from './render.js';
import {harbor} from './harbor.js';
import {land} from './land.js';
import {house} from './houses.js';
import {room} from './rooms.js';
import {explorer,villager} from './actors.js';
import {companion} from './companions.js';
import {hall} from './hall.js';
import {pets,petImage,adoptPet} from '../docs/pet-catalog.js';
import {lesson} from './lessons.js';
import {display,construction} from './build.js';
import {soundscape} from './sound.js';
import {controls} from './controls.js';
import {$,sheet,box,modal,button,text,field,link,notify,icon,choices} from './ui.js';
const clamp=T.MathUtils.clamp, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const state=load(),p=state.profiles[state.active],w=progress(p),opt=w.settings;
opt.dusk??=true;
const walkers=['puppy','kitten','fox','panda'];
let species3D=walkers.includes(w.companion)?w.companion:walkers.includes(p.pet)&&p.petCare?.residents?.includes(p.pet)?p.pet:'puppy';
const dogName=()=>p.pet===species3D?p.petName:p.petCare?.names?.[species3D]||(species3D==='puppy'?w.pet:pets.find(a=>a.id===species3D).defaultName);
let warning=false;
function save(){
 if(!persist(state)&&!warning){
  warning=true;
  notify(saveIssue(state)==='stale'?'Progress changed in another tab. Reload to use it.':'Storage unavailable. This session cannot be saved.',12000);
 }
}
const sound=soundscape(),quality=opt.quality||((navigator.hardwareConcurrency||4)<5?'low':navigator.maxTouchPoints?'balanced':'high');
let audio=opt.audio??(p.soundChoice5==='enabled'),unlocked=false,update;
icon('audio',audio?'audio':'mute');
addEventListener('bq:update-ready',e=>{update=e.detail;notify('A new version is ready in Pause.')});
function awaken(){if(!unlocked){unlocked=true;sound.enable(audio)}}
addEventListener('pointerdown',awaken,{once:true});addEventListener('keydown',awaken,{once:true});
const names={market:'Pay for a toy',pier:'Feed the penguins',bakery:'Share the cookies',greenhouse:'Grow a bean',library:'Find the paper sun',build:'Build the garden',home:'Decorate my room'};
const tasks={bakery:'Visit the bakery',greenhouse:'Visit the greenhouse',library:'Visit the library',build:'Build in the garden'};
const ready=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
async function start(){
 const canvas=$('game'),renderer=new T.WebGLRenderer({canvas,antialias:quality!=='low',powerPreference:'high-performance'});
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.045,150);
 const illuminate=await lighting(renderer,scene,quality);
 const studio=shareStage(renderer,scene,quality,()=>{resize();forceCam=true;renderer.shadowMap.needsUpdate=true});
 window.mountLearningScene=ctx=>studio.mount(ctx);
 window.mountLearningScene.aux=true;
 const town=new T.Group();scene.add(town);
 const terrain={root:town,quality,obstacles:walls()};
 const animate=land(terrain),{deck,tick:sail}=harbor(town);
 terrain.deck=deck;
 const doors={},buildings={};
 $('loader').textContent='Opening the village shops…';await ready();
 for(const [id,p] of Object.entries(places)){
   const h=house(id);
   doors[id]=h.userData.door;buildings[id]=h;
   batch(h);h.position.set(p.x,0,p.z);h.rotation.y=p.a;
   h.userData.action='enter:'+id;
   h.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true}});
   town.add(h);
 }
 const rain=rainlight(renderer,scene,terrain,buildings,quality);
 document.body.toggleAttribute('data-evening',opt.dusk);
 const show=button('Show controls',()=>document.body.classList.remove('quiet'),document.body);
 show.id='restore';
 const villageNav=nav(terrain.obstacles),roomNav=nav([{x:0,z:-1.5,w:4,d:2.4},{x:2.9,z:-1.8,w:.63,d:.63}],inside);
 const marker=new T.Mesh(new T.RingGeometry(.25,.34,40),new T.MeshBasicMaterial({color:0xfff19d,side:T.DoubleSide,depthWrite:false}));
 marker.visible=false;marker.rotation.x=-Math.PI/2;scene.add(marker);
 let garden,decor;
 let pup=companion(species3D),dog=pup.position;
 pup.userData.action='pet';pup.add(spot(.67,0x1c0c2c,.68));scene.add(pup);dog.set(1.16,0,7.25);
 let hero=explorer(p.outfit),pos=hero.position;pos.set(0,0,7.25);hero.rotation.y=Math.PI;hero.add(spot(.81,0x1b1532,.66));scene.add(hero);
 const ball=new T.Mesh(new T.SphereGeometry(.15,20,12),new T.MeshStandardMaterial({color:0xf45136,roughness:.45}));
 ball.add(new T.Mesh(new T.TorusGeometry(.149,.014,6,22),new T.MeshBasicMaterial({color:0xffeb94})));
 ball.visible=false;scene.add(ball);
 const bowl=new T.Mesh(new T.CylinderGeometry(.24,.31,.15,24),new T.MeshStandardMaterial({color:0x3b8b97}));
 const food=new T.Mesh(new T.SphereGeometry(.215,20,12),new T.MeshStandardMaterial({color:0xc26837}));food.position.y=.055;food.scale.y=.37;bowl.add(food);scene.add(bowl);bowl.visible=false;
 const badge=new T.Mesh(new T.OctahedronGeometry(.19),new T.MeshStandardMaterial({color:0xffd343,emissive:0xffab1d,emissiveIntensity:.6}));
 scene.add(badge);
 let area='town',mode='explore',interior,npc,activity,yaw=0,tilt=.145,distance=4.15,first=false,forceCam=true;
 let route=[],onArrive,opening,petRoute=[],petDelay=0,petAction='',petUntil=0,t=0,action='',until=0,fetching=null,jumpAt=-5,talking=0,slow=false;
 let context=null,changeId=0;
 // Districts are mounted one at a time. Their position, route and action
 // targets are local to the active group, just like a building interior.
 let trail=null,outing=null,returnTo=null,embedded=false,riding=false,crank=0,guest='',speechUntil=-5;
 const tripState=()=>journal(w);
 const outdoorsHere=()=>area==='town'||!!trail;
 const indoors=()=>!outdoorsHere();
 const kart=townKart();scene.add(kart.root);kart.root.visible=false;
 const lane=nav(terrain.obstacles,undefined,.57);
 let driving=false;
 const walk=()=>trail?trail.nav:indoors()?roomNav:driving?lane:villageNav;
 const weatherFX=mobileWeather(scene,quality);
 const bike=bicycle();scene.add(bike.root);bike.root.visible=false;
 const parked=bicycle();town.add(parked.root);parked.root.position.set(-2.64,0,5.84);
 parked.root.rotation.set(.06,1.11,-.07);parked.root.userData.action='cycle';
 kiosk(town);
 const crew=friends({town,nav:villageNav,quality,reduced:p.reducedMotion,chat(id,line){
   if(mode!=='explore'||area!=='town'||sheet.open||t<speechUntil||sound.busy())return;
   speechUntil=t+1.4;
   if(!$('notice').hidden)return;
   notify(neighbors[id][0]+' · '+line,2250);sound.say(line,'child');
 }});
 const guidebook=guide({w,p,go:original,meet,play:startPlay,travel,visit:directory,
    where:()=>trail&&tripState().bridge&&pos.z<0&&['forest','lake'].includes(area)?'forest':area,
    cycle,weather:weatherMenu,say:sound.say,home:id=>startPlay('picnic',id)});
 $('guide').onclick=guidebook.hub;
 document.getElementById("region").onclick=guidebook.destinations;
 $('learning').onclick=()=>guidebook.learn(area==='town'?'all':'here');
 $('cycle').onclick=cycle;
 function meet(id){
   if(!neighbors[id])return;
   guidebook.greeting(id);apps.invite(neighbors[id][0]);
   const j=tripState();j.visits[id]=(j.visits[id]||0)+1;
   guest=id;save();
 }
 function earned(id,buddy){
   const stars=played(p,id,buddy);save();status();
   if(stars){
    sound.play('success');
    notify((id==='bridge'?'The forest is open! ':'')+'+'+stars+' stars',2400);
   }
 }
 function original(id){
   if(embedded||!Object.hasOwn(originalTitles,id))return;
   if(warning){
     modal('Save your adventure');
     text('We could not save here. Check your browser storage or reload to use your latest save.');
     button('Reload',()=>location.reload());
     link('Open Classic','./classic.html');return;
   }
   sheet.close();if(mode==='atlas')setMode('explore');
   if(mode!=='explore')leaveActivity();
   stop();input.reset();sound.enable(false);
   save();if(warning){sound.enable(audio);return}
   const outfit=p.outfit,uid=p.uid,previousPet=p.pet;
   embedded=true;
   const opened=launchOriginal(id,()=>{
     studio.close();
     const latest=load(),profile=latest.profiles[latest.active];
     if(profile.uid!==uid){location.reload();return}
     // Keep object references held by a loaded region valid while refreshing
     // completed rounds, attempts, stars, grades and parent settings.
     const current=tripState(),newWorld=progress(profile);
     Object.assign(current,journal(newWorld));
     Object.assign(opt,newWorld.settings);
     Object.assign(w,newWorld,{settings:opt,passport:current});
     Object.assign(p,profile,{sunbeam7:w});
     Object.assign(state,latest);state.profiles[latest.active]=p;
     if(outfit!==p.outfit)changeOutfit();
     if(previousPet!==p.pet&&walkers.includes(p.pet))swapPet(p.pet);
     embedded=false;input.reset();enableSound(opt.audio??(p.soundChoice5==='enabled'));
     status();rebuild();contextUI();forceCam=true;apps.returned(id);
     $('game').focus({preventScroll:true});
   });
   if(!opened){embedded=false;sound.enable(audio)}
 }
 function changeOutfit(){
   const old=hero;hero=explorer(p.outfit);
   hero.position.copy(pos);pos=hero.position;hero.rotation.copy(old.rotation);
   hero.add(spot(.81,0x1b1532,.66));hero.visible=!first;scene.add(hero);dispose(old);
 }
 function swapPet(id){
   if(!walkers.includes(id))return;
   w.companion=id;
   if(id===species3D)return;
   resetPets();
   const old=pup;
   species3D=id;
   pup=companion(id);pup.position.copy(dog);dog=pup.position;pup.rotation.copy(old.rotation);
   pup.userData.action='pet';pup.add(spot(.67,0x1c0c2c,.68));scene.add(pup);
   dispose(old);
 }
 function petChoices(){
   modal('Who’s coming along?');
   const list=document.createElement('div');list.className='guide indexlist';box.append(list);
   for(const id of walkers){
    const species=pets.find(a=>a.id===id);
    const name=id===species3D?dogName():id===p.pet?p.petName:p.petCare?.names?.[id]||(id==='puppy'?w.pet:species.defaultName);
    const b=button(name+' · '+species.name,()=>{
     if(!adoptPet(p,id,name))return;
     swapPet(id);save();status();sheet.close();
     sound.play('pet-'+id);notify(dogName()+' is ready to explore!');
    },list,species3D===id?'primary':'');
    const img=document.createElement('img');img.alt='';img.src=petImage(id,'happy');b.prepend(img);
   }
   button('Pet collection',()=>original('pet'));
 }
 function resetTrip(){
   if(!trail)return;
   sound.quiet();$('notice').hidden=true;
   const old=trail;trail=null;old.root.removeFromParent();old.dispose?.();area='town';town.visible=true;
   pos.set(0,0,7.25);dog.set(1.16,0,7.25);yaw=0;tilt=.17;
   setMode('explore');sound.location('town');
 }
 function adventure(id){
   outdoors();
   const j=tripState(),water=id==='lake'||id==='forest';
   const locked=id==='forest'&&!j.bridge;
   area=locked?'lake':id;
   sound.quiet();sound.location(water?'greenhouse':id==='beach'?'pier':id==='city'?'market':id==='dream'||id==='hall'?'library':'greenhouse');
   town.visible=false;
   const api={id:area,hero,state:j,scene,renderer,save,quality,reduced:p.reducedMotion,play:sound.play,
     say:sound.say,notify,win:key=>earned(key,key==='bridge'?'oliver':null),travel,activity:original,learn:guidebook.learn};
   trail=area==='hall'?hall(api):water?wilds(api):district(api);
   scene.add(trail.root);
   const start=id==='forest'&&j.bridge?{x:0,z:-5.5}:trail.spawn;
   pos.set(start.x,0,start.z);dog.copy(pos);if(walk().free(pos.x+1,pos.z))dog.x+=1;
   hero.rotation.y=pup.rotation.y=Math.PI;yaw=0;tilt=.21;action='';until=0;
   setMode('explore');contextUI();
   j.regions[area]=true;save();
   notify(locked?'Build the bridge with Oliver to reach the forest.':trail.hint(),4200);
   if(!water)sound.say(welcomes[area]||trail.hint());else if(!j.bridge)sound.say(trail.hint());
 }
 function chooseTrail(id){
   const tr=trail;
   if(!tr)return;
   const goal=tr.target(id);
   if(!goal)return;
   const interact=()=>{if(trail===tr){unmount();stop();tr.interact(id)}};
   if(tr.near(pos)?.id===id||dist(pos,goal)<1.07)interact();
   else {
    if(!p.reducedMotion&&!first)yaw=Math.atan2(pos.x-goal.x,pos.z-goal.z);
    moveTo(goal,()=>{if(dist(pos,goal)<1.18){if(!p.reducedMotion&&!first)yaw=0;interact()}});
   }
   // Touch events can precede the next frame. Show walking or the next
   // task immediately, including on devices with slow GPU frames.
   if(trail===tr&&!sheet.open&&!embedded)routeButton();
 }
 function routeButton(){
   const j=tripState(),progress=j.projects[area],target=trail.near(pos);
   const lead=(label,id)=>actionButton(label,()=>chooseTrail(id));
   if(route.length&&onArrive)return actionButton('Stop walking',()=>{stop();routeButton()});
   const lake=area==='lake'||area==='forest';
   if(lake&&!j.bridge){
    if(!j.measured)return lead('Measure the gap','measure');
    if(j.piece)return lead('Place '+j.piece+' m','measure');
    return actionButton('Choose a board',()=>{
     const gap=6-j.lengths.reduce((x,y)=>x+y,0);
     modal('Oliver’s bridge');
     text((j.lengths.length?j.lengths.join(' + ')+' = '+(6-gap)+' m built. ':'')+gap+' m left to cross. Pick a board.');
     for(let i=1;i<=3;i++)button(i+' m board',()=>{sheet.close();chooseTrail('plank'+i)});
    });
   }
   if(area==='hall'&&!target)return actionButton('Choose a subject',()=>guidebook.learn());
   if(target&&!(target.id==='finish'&&progress?.pieces!==7)&&!(lake&&['plank1','plank2','plank3','measure','forest'].includes(target.id)))
      return lead(target.label,target.id);
   if(lake&&pos.z>-3.7)return lead('Cross the bridge','forest');
   if(lake&&pos.z<0)return lead('Meet the fawn','animal');
   if(progress&&!progress.done){
     const next=[0,1,2].find(i=>!(progress.pieces&(1<<i)));
     if(next==null)return lead({farm:'Press juice',beach:'Build castle',mountain:'Finish snowman',city:'Launch rocket',dream:'Wake rainbow'}[area],'finish');
     return lead(({farm:'Find an apple',beach:'Scoop sand',city:'Find a part',mountain:'Roll snowball',dream:'Find a crystal'})[area]+' · '+(3-[0,1,2].filter(i=>!(progress.pieces&(1<<i))).length)+'/3','piece'+next);
   }
   return actionButton('Explore nearby',()=>guidebook.learn('here'));
 }
 function seeFriend(id){
   const actor=crew.get(id);
   if(!actor)return;
   const sayHi=()=>{
     unmount();
     hero.rotation.y=Math.atan2(actor.position.x-pos.x,actor.position.z-pos.z);
     meet(id);
   };
   const goal=crew.approach(id);
   if(!goal||dist(pos,actor.position)<2.85)sayHi();
   else moveTo(goal,()=>{if(dist(pos,actor.position)<3.8)sayHi()});
 }
 function unmount(){
   if(!riding)return;
   riding=driving=false;kart.root.visible=bike.root.visible=false;parked.root.visible=true;
   $('cycle').querySelector('span').textContent='Bike';
   $('cycle').classList.remove('mounted');$('cycle').setAttribute('aria-label','Ride a bike');
   pos.y=0;const decal=shadowOf(hero);
   if(decal){decal.position.y=.028;decal.visible=true}
   hero.userData.tick(t,0,0,'idle');sound.play('tap');
 }
 function drive(){
   if(driving){sheet.close();stop();unmount();return}
   if(area!=='town'||!lane.free(pos.x,pos.z))travel('town');
   unmount();stop();cycle();
   driving=true;bike.root.visible=false;kart.root.visible=true;parked.root.visible=true;
   $('cycle').setAttribute('aria-label','Park kart');$('cycle').querySelector('span').textContent='Park';
   notify('Tap a path to drive. Tap Park to get out.',3800)
 }
 function cycle(){
   sheet.close();if(mode==='atlas')setMode('explore');
   if(mode!=='explore')leaveActivity();
   if(indoors())outdoors();
   if(riding){unmount();stop();return}
   riding=true;resetPets();bike.root.visible=true;parked.root.visible=false;
   if(first){first=false;hero.visible=true;tilt=.22;forceCam=true}
   jumpAt=-5;
   $('cycle').classList.add('mounted');$('cycle').setAttribute('aria-label','Get off bike');
   sound.play('bite');notify('Tap a path to ride. Tap the bike again to get off.');
 }
 function sleep(){
   opt.dusk=!opt.dusk;document.body.toggleAttribute('data-evening',opt.dusk);
   interior?.userData.setDusk?.(opt.dusk);save();return opt.dusk;
 }
 function weatherMenu(){
   modal('Sky & weather');
   for(const [id,name] of Object.entries({clear:'Clear skies',rain:'Soft rain',snow:'Falling snow',leaves:'Autumn leaves',glow:'Fireflies'})){
    button(name,()=>{opt.weather=id;if(id==='glow'&&!opt.dusk)sleep();save();sheet.close()},box,(opt.weather||'clear')===id?'primary':'');
   }
   button(opt.dusk?'Sunny morning':'After the rain',()=>{sleep();sheet.close()});
 }
 function startPlay(id,buddy){
   sheet.close();if(mode==='atlas')setMode('explore');leaveActivity();unmount();
   sound.quiet();stop();guest=buddy||'leo';
   const roomPlay=id==='picnic'||id==='piano';
   returnTo={pos:pos.clone(),dog:dog.clone(),body:hero.rotation.clone(),pet:pup.rotation.clone(),site:trail?.root||interior||town};
   returnTo.site.visible=false;
   setMode('play');kind=id;
   hero.visible=pup.visible=true;hero.rotation.set(0,0,0);pup.rotation.set(0,0,0);
   $('playpad').hidden=false;$('notice').hidden=true;
   document.body.toggleAttribute('data-field',!roomPlay);
   sound.location(roomPlay?'home':'town');sound.piano(id==='piano');
   const api={id,friend:guest,hero,pup,species:species3D,say:sound.say,play:sound.play,dusk:opt.dusk,
    win:game=>earned(game,guest),exit:finishPlay,reduced:p.reducedMotion,sleep,
    note(n){if(audio)sound.note(n)},
    display(line,buttons=[]){prompt(line,[...buttons,['Leave',finishPlay]])}};
   outing=(id==='picnic'?housePlay:id==='piano'?piano:playGame)(api);
   scene.add(outing.root);renderer.shadowMap.needsUpdate=true;
 }
 function finishPlay(){
   if(!outing)return;
   outing.root.removeFromParent();outing.dispose?.();outing=null;
   returnTo.site.visible=true;
   pos.copy(returnTo.pos);dog.copy(returnTo.dog);hero.rotation.copy(returnTo.body);pup.rotation.copy(returnTo.pet);
   returnTo=null;
   action='';until=0;kind='';hero.userData.tick(t,0,0,'idle');pup.userData.tick(t,0,0,'idle');
   document.body.removeAttribute('data-field');sound.piano(false);sound.quiet();
   sound.location(indoors()?area:trail?'greenhouse':'town');setMode('explore');contextUI();
 }


 function reward(id,summary){
   const stars=award(p,id);save();status();sound.play('success');action='happy';until=t+2;
   if(id==='build'){if(stars)sound.say('You did it! Let’s try another adventure.');notify(stars?'Garden built!  +5 stars'+(w.ribbon?' · Festival complete!':''):'Design saved');return}
   modal(stars?'You earned '+stars+' stars!':'Well done!');
   text(summary);if(w.ribbon)text('The festival is ready! Your pet earned a golden festival tag.');
   button('Continue exploring',()=>{sheet.close();leaveActivity();outdoors()},box,'primary');
   button('See my mission',quest);
 }
 sheet.addEventListener('close',()=>{
    if(mode==='lesson'&&w.lessons[area]?.done)leaveActivity();
    if(mode==='fish')sound.quiet();
   });
 function status(){
   $('name').textContent=p.name;$('stars').textContent=p.stars;
   $('pet').setAttribute('aria-label','Play with '+species3D);
   $('pet').querySelector('img').src=petImage(species3D,'happy');
   const next=nextStop(w);
   $('tips').textContent=opt.intro?'Tap to walk · Drag to look':'Tap to walk · Meet your '+species3D;
   if(!w.adventure10?.current&&!w.adventure10?.parcel&&!$('phone').classList.contains('online')){
   $('goal').textContent=tasks[next]||'Festival complete!';
   $('progress').textContent='Sunbeam Festival · '+Object.keys(w.stops).length+'/4';
   }
   if(w.ribbon&&!pup.getObjectByName('medal')){
     const tag=new T.Mesh(new T.OctahedronGeometry(.095),new T.MeshStandardMaterial({color:0xffc310,emissive:0xc99600}));
     tag.name='medal';tag.position.set(0,.39,.37);pup.add(tag);
   }
 }
 function rebuild(){
   if(garden)dispose(garden);
   garden=display(w.build);garden.userData.action='build';town.add(garden);
   if(area==='home'){
    if(decor)dispose(decor);decor=display(w.build,true);interior.add(decor);
   }
 }
 function stop(){
   route=[];onArrive=null;marker.visible=false;
 }
 function moveTo(point,callback){
   stop();route=walk().path(pos,point);
   if(!route.length&&dist(point,pos)>.8){notify('Try a clear spot on the path.');return}
   onArrive=callback;
   if(route.length){const last=route.at(-1);marker.position.set(last.x,.049,last.z);marker.visible=true}
   $('tips').hidden=true;
 }
 function moveAlong(o,path,max){
   let moved=0;
   while(path.length&&max>.0001){
     const a=path[0],d=dist(a,o.position);
     if(d<.008){path.shift();continue}
     const dx=(a.x-o.position.x)/d,dz=(a.z-o.position.z)/d,n=Math.min(max,d);
     o.position.x+=n*dx;o.position.z+=n*dz;o.rotation.y=Math.atan2(dx,dz);max-=n;moved+=n;
     if(n>=d)path.shift();
   }
   return moved;
 }
 function resetPets(){
   petRoute=[];petDelay=0;petUntil=0;fetching=null;
   scene.add(ball);ball.visible=bowl.visible=false;
 }
 function setMode(m){
   if(m!=='explore')unmount();
   mode=m;input.reset();pad.hidden=!outside();jumpAt=-5;
   if(!outside()){
     pos.y=0;
     const decal=shadowOf(hero);
     if(decal)decal.position.y=.028;
   }
   document.body.className=m;forceCam=true;
   $('learning').querySelector('span').textContent=area==='town'?'Learn':'More here';
   $('cycle').hidden=indoors();
   $('region').hidden=!trail;
   if(trail)$('region').textContent=regions[area];
   crew.pause(m!=='explore'&&m!=='atlas');
   if(m!=='explore'&&opening){const door=doors[opening.id];if(door)door.rotation.y=0;opening=null}
   $('lesson').hidden=m!=='lesson';$('bar').hidden=m!=='build';
   hero.visible=m==='explore'&&!first;pup.visible=m==='explore';
   if(npc)npc.visible=m==='explore';
   if(interior)interior.userData.rafters.visible=m==='explore';
   badge.visible=false;stop();resetPets();context=null;$('context').hidden=true;
   renderer.shadowMap.needsUpdate=true;
 }
 function leaveActivity(){
   if(mode==='play'){finishPlay();return}
   if(outside()){dismount();return}
   if(!activity)return;
   activity.root.removeFromParent();activity.dispose?.();activity=null;
   sound.quiet();setMode('explore');rebuild();contextUI();
 }
 function discardRoom(){
   if(interior){dispose(interior);interior=null;npc=null;decor=null}
 }
 function outdoors(){
   leaveActivity();unmount();
   if(trail){resetTrip();return}
   if(!indoors())return;
   discardRoom();town.visible=true;
   const prev=places[area],a=entry(prev,2.65);
   area='town';pos.set(a.x,0,a.z);dog.copy(pos);dog.z+=.93;dog.x+=.4;
   yaw=prev.a+(first?Math.PI:0);hero.rotation.y=prev.a;tilt=first?.06:.185;
   sound.location(area);sound.play('door');setMode('explore');contextUI();
 }
 function enter(id){
   leaveActivity();resetTrip();unmount();discardRoom();opening=null;
   area=id;town.visible=false;
   interior=room(id,opt.dusk);scene.add(interior);
   npc=villager(id);npc.position.set(2.9,0,-1.8);npc.rotation.y=-.6;npc.add(spot(.66));npc.userData.action='play:'+id;
   interior.add(npc);
   if(area==='home'){decor=display(w.build,true);interior.add(decor)}
   pos.set(0,0,3.23);dog.set(1.15,0,3.12);hero.rotation.y=pup.rotation.y=Math.PI;
   yaw=0;tilt=.24;
   setMode('explore');sound.location(id);sound.play('door');
   const h=places[id];talking=t+4;notify(h.host+' · '+h.line);sound.say(h.line,'keeper');contextUI();
 }
 function approach(id){
   const site=places[id],to=entry(site);
   const open=()=>{if(dist(pos,to)>1.1)return;
    unmount();hero.rotation.y=site.a+Math.PI;action='open';until=t+.55;opening={id,start:t};
   };
   if(dist(pos,to)<1.1)open();else moveTo(to,open);
 }
 function build(home=false){
   if(sheet.open)sheet.close();
   leaveActivity();if(!home)outdoors();
   setMode('build');garden.visible=false;if(decor)decor.visible=false;
   activity=construction({state:w.build,home,reduced:p.reducedMotion,save,sound:sound.play,notify,
    buttons:items=>choices('bar',items),exit:leaveActivity,
    complete:()=>{if(!home)reward('build');else notify('Room design saved.')}});
   scene.add(activity.root);
   notify(home?'Pick a piece, then tap a tile.':'Try Blocks to build a tower!',3000);
   if(!home)sound.say(buildHint);
 }
 function begin(){
   if(area==='home'){build(true);return}
   const id=area;
   if(!indoors())return;
   if(w.lessons[id]?.done)w.lessons[id]={};
   const l=w.lessons[id]??={};
   const key={market:'shop',pier:'penguin',bakery:'cookie',greenhouse:'plant',library:'story'}[id];
   const subject={market:'math',pier:'math',bakery:'math',greenhouse:'science',library:'english'}[id];
   l.grade??=p.grades[subject];l.level??=levelFor(p,key,l.grade);
   setMode('lesson');$('notice').hidden=true;
   activity=lesson(id,{state:l,grade:l.grade,level:l.level,save,sound:sound.play,say:s=>sound.say(s,id==='library'?'narrator':'guide'),
    attempt:(correct,topic)=>record(p,id,correct,topic),complete:s=>reward(id,s),
    ui(title,instruction,list=[]){
      $('title').textContent=title;$('instruction').textContent=instruction;
      choices('answers',list);save();
    }});
   activity.root.position.set(0,.91,-1.5);scene.add(activity.root);
 }
 // Park equipment and the boat borrow the explorer, camera and HUD. Each
 // dismount puts both characters on a navigable patch before resuming input.
 const dock=boating(town);
 const stations={
   boat:[dock.spot,'Ride boat'],
   slide:[{x:10.36,z:7.5},'Ride slide'],
   swing:[{x:10.01,z:10.08},'Ride swing'],
   'bench:left':[{x:-5.82,z:2.88},'Sit together'],
   'bench:right':[{x:5.82,z:2.88},'Sit together']
 };
 const boardHint='All aboard! Steer with the stick, or tap the water.';
 const parkHint='Tap the slide or swing to ride it.';
 const buildHint='Choose a block, then tap a square. Tap the same spot to build higher.';
 const outside=()=>['boat','fish','ride'].includes(mode);
 let ride=null,kind='',angling=null,orbit=0,playHint='',lastWave=0;
 const pad=$('playpad'),actions=$('playactions');
 function prompt(hint,buttons){
   playHint=hint;$('playtext').textContent=hint;actions.replaceChildren();
   for(const [name,fn,primary] of buttons)if(name)button(name,fn,actions,primary?'primary':'');
 }
 function shadowOf(actor){return actor.children.find(o=>o.isMesh&&o.material.transparent&&o.geometry.type==='PlaneGeometry')}
 function shadows(on){
   for(const actor of [hero,pup]){
    const decal=shadowOf(actor);
    if(decal)decal.visible=on;
   }
 }
 function dismount(){
   if(!outside())return;
   angling?.dispose();angling=null;
   if(ride){
    ride.finish();ride=null;
    yaw=kind==='swing'?Math.PI:kind==='slide'?-1.3:kind.endsWith('left')?-.45:.45;
   }else{dock.finish();yaw=Math.PI}
   if(first)yaw+=Math.PI;
   tilt=first?.04:.22;kind='';shadows(true);sound.quiet();jumpAt=-5;
   setMode('explore');contextUI();
 }
 function sailUI(){
   sound.quiet();angling?.dispose();angling=null;
   setMode('boat');hero.visible=pup.visible=true;
   orbit=0;dock.tick(0,t);
   prompt('Steer or tap the water.',[['Fish',fish,true],['Dock',dismount]]);
 }
 function fieldGuide(){
   modal('My fish journal');
   const counts=w.fish||{};
   for(const s of species){
    const line=s.name+'. '+s.cm+' centimeters. '+s.fact;
    button(s.name+' · '+s.cm+' cm · '+(counts[s.name]||0)+' spotted',()=>{
      if(!audio)enableSound(true);
      sound.say(line);
    });
    text(s.fact);
   }
   text('Tap a fish name to hear its fact.');
   button('Back to fishing',()=>sheet.close(),box,'primary');
 }
 function fish(){
   setMode('fish');hero.visible=pup.visible=true;dock.tick(0,t,0,0,0,true);
   angling=fishing({scene,boat:dock,hero,play:sound.play,say:sound.say,reduced:p.reducedMotion,
     start:species.reduce((n,s)=>n+(w.fish?.[s.name]||0),0),
     record(i){
      const entry=species[i].name;w.fish??={};w.fish[entry]=(w.fish[entry]||0)+1;save();
     },
     display(text,label,fn){prompt(text,[[label,()=>fn(),true],['Journal',fieldGuide],['Sail',sailUI],['Dock',dismount]])}
   });
 }
 function board(what){
   if(indoors()||mode!=='explore'||opening)return;
   unmount();jumpAt=-5;kind=what;
   action='';until=0;$('notice').hidden=true;
   if(what==='boat'){
    dock.board(hero,pup,p.reducedMotion);shadows(false);sailUI();
    sound.play('splash');sound.say(boardHint);
   }else{
    setMode('ride');hero.visible=pup.visible=true;
    ride=parkRide(terrain,what,hero,pup,{reduced:p.reducedMotion,play:sound.play});
    if(ride.push){
     prompt('Tap to swing higher!',[['Push',()=>{ride.push();sound.play('swoosh')},true],['Hop off',dismount]]);
     sound.say(playHint);
    }else if(what==='slide'){
     prompt('Up the ladder and down we go!',[['Hop off',dismount]]);
    }else prompt('A little rest with '+dogName()+'.',[['Stand up',dismount,true]]);
   }
 }
 function visitRide(id){
   const [goal]=stations[id];
   if(dist(pos,goal)<1.32||id==='slide'&&dist(pos,{x:5.04,z:7.5})<1.85)return board(id);
   moveTo(goal,()=>{if(dist(pos,goal)<1.12)board(id);else notify('Try a closer spot.')});
 }
 function playTick(dt){
   if(ride){
    const prev=ride.phase;ride.tick(dt,t);
    if(prev!=='slide'&&ride.phase==='slide'){sound.play('swoosh');sound.say('Whee! Here we go!')}
    if(ride.done)dismount();
   }else{
    const [x,z,r]=input.read();
    dock.tick(dt,t,x,z,r,!!angling);
    if(!angling&&dock.speed>.24&&t-lastWave>1.9){lastWave=t;sound.play('wake')}
    angling?.tick(dt,t);
   }
   sound.update(pos,false);
 }
 function jump(){
   if(riding){unmount();return}
   if(t-jumpAt>.69&&mode==='explore'&&!opening){
     jumpAt=t;sound.play('jump');$('tips').hidden=true;
   }
 }
 function nearby(){
   if(dist(pos,{x:5.04,z:7.5})<1.85)return actionButton('Ride slide',()=>visitRide('slide'));
   for(const [id,[goal,label]] of Object.entries(stations)){
     if(dist(pos,goal)<(id==='boat'?2.85:1.94))return actionButton(label,()=>visitRide(id));
   }
   if(dist(pos,{x:4,z:10.2})<1.7)return actionButton('Play at park',parkMenu);
   return false;
 }
 function parkMenu(){
   modal('Play park');
   button('Games with friends',guidebook.games,box,'primary');
   button('Action park',()=>apps.shelf('sports'));
   for(const id of ['slide','swing','bench:right'])button(stations[id][1],()=>{sheet.close();visitRide(id)});
 }

 function actionButton(label,fn){
   if($('context').textContent!==label)$('context').textContent=label;
   $('context').hidden=false;$('tips').hidden=true;context=fn;return true;
 }
 function contextUI(){
   if(mode!=='explore')return;
   if(indoors()){
     if(pos.z>3.95)return actionButton('Go outside',outdoors);
     return actionButton(names[area],begin);
   }
   if(trail)return routeButton();
   if(nearby())return;
   for(const [id,s] of Object.entries(places)){
    if(dist(pos,entry(s))<2.33)return actionButton('Enter '+s.name,()=>approach(id));
   }
   const neighbor=crew.near(pos);
   if(neighbor)return actionButton('Meet '+neighbors[neighbor][0],()=>seeFriend(neighbor));
   if(dist(pos,{x:3.28,z:5.65})<1.78)return actionButton('World map',guidebook.destinations);
   if(dist(pos,{x:-12,z:9.5})<4.6)return actionButton('Build here',()=>build());
   context=null;$('context').hidden=true;
 }
 $('context').onclick=()=>context?.();
 function playPet(verb,duration=2){
   unmount();
   resetPets();petAction=verb;petUntil=t+duration;
   action=verb==='brush'?'brush':'pet';until=t+1.25;
   hero.rotation.y=Math.atan2(dog.x-pos.x,dog.z-pos.z);
   pup.rotation.y=hero.rotation.y+Math.PI;
   sound.play(verb==='brush'?'brush':'pet-'+species3D);
   w.care[verb]=(w.care[verb]||0)+1;save();
 }
 function feed(water){
   playPet('eat',2.7);
   bowl.visible=true;bowl.position.copy(dog);bowl.position.y=.085;
   bowl.position.x+=.58*Math.sin(pup.rotation.y);bowl.position.z+=.58*Math.cos(pup.rotation.y);
   food.material.color.set(water?0x64cffa:0xad5c2a);
   sound.play(water?'water':'feed');notify(water?'A cool drink!':'Crunch, crunch!');
 }
 function toss(){
   unmount();
   resetPets();stop();const space=walk();
   for(const offset of [0,.6,-.6,1.52,-1.52,Math.PI,2.2,-2.2]){
    const a=yaw+offset;
    for(let d=indoors()?3.2:6;d>=1.6;d-=.8){
      const dst=V(pos.x-d*Math.sin(a),.15,pos.z-d*Math.cos(a));
      if(!space.clear(pos,dst))continue;
      fetching={dst,start:t,from:V(pos.x,1.16,pos.z),phase:0};ball.visible=true;
      ball.position.copy(fetching.from);sound.play('fetch');sound.play(species3D==='puppy'?'bark':'pet-'+species3D);action='carry';until=t+.3;
      petRoute=space.path(dog,dst);notify('Fetch, '+dogName()+'!');return;
    }
   }
   notify('Let’s find a little more space.');
 }
 function dogTick(dt){
   let speed=0;
   if(fetching){
    const f=fetching;
    if(f.phase===0){
      const u=clamp((t-f.start)/.82,0,1);
      ball.position.lerpVectors(f.from,f.dst,u);ball.position.y+=5.3*u*(1-u);
      speed=moveAlong(pup,petRoute,dt*4.3)/dt;
      if(u===1&&!petRoute.length){
        f.phase=1;pup.userData.mouth.add(ball);ball.position.set(0,0,0);petDelay=0;
      }
    }
    if(fetching&&f.phase===1){
      if(dist(dog,pos)<1.03){playPet('happy');notify('Good catch, '+dogName()+'!')}
      else{if(t>petDelay){petRoute=walk().path(dog,pos);petDelay=t+.36}
        speed=moveAlong(pup,petRoute,dt*4.4)/dt}
    }
   }else if(t>=petUntil){
    bowl.visible=false;
    if(t>=petDelay){
     petDelay=t+.42;
     const side=V(pos.x+1.04*Math.cos(yaw),0,pos.z-.99*Math.sin(yaw));
     const dest=walk().free(side.x,side.z)?side:pos;
     petRoute=dist(dog,dest)>.52?walk().path(dog,dest):[];
    }
    if(petRoute.length&&(dist(dog,pos)>.92||dist(petRoute.at(-1),pos)>.94))speed=moveAlong(pup,petRoute,dt*clamp(dist(pos,dog)*1.72,1.7,5.6))/dt;
   }
   pup.userData.tick(t,dt,speed,fetching?.phase===1?'carry':t<petUntil?petAction:speed>3?'run':speed?'walk':'idle');
 }
 function petMenu(){
  modal(dogName()+' the '+species3D);
  button('Choose 3D pet',petChoices,box,'primary');
  button('Puppy games & spa',()=>apps.shelf('pets'));
  button('Pet room & accessories',()=>original('pet'));button('Adopt a pet',()=>original('adopt'));
  for(const [label,fn] of [['Play fetch',toss],['Pet my '+species3D,()=>playPet('happy')],['Brush fur',()=>{playPet('brush');notify('Stroke your pet by dragging across the fur.')}],['Give food',()=>feed(false)],['Give water',()=>feed(true)],['Sit',()=>playPet('sit',4)]])
    button(label,()=>{sheet.close();fn()},box,label==='Play fetch'?'primary':'');
 }
 function travel(id){
   sheet.close();leaveActivity();if(mode==='atlas')setMode('explore');
   if(opening){const door=doors[opening.id];if(door)door.rotation.y=0;opening=null}
   if(id!=='town'&&Object.hasOwn(regions,id))return adventure(id);
   if(places[id])enter(id);
   else if(id==='build')build();
   else if(id==='boat'){outdoors();board('boat')}
   else {outdoors();resetPets();stop();const park=id==='park';
    pos.set(park?4:0,0,park?10.2:7.25);dog.copy(pos);if(park)dog.z+=1.05;else dog.x+=1.05;
    yaw=park?-1.46:0;tilt=park?.28:.161;forceCam=true;hero.rotation.y=pup.rotation.y=Math.PI+yaw}
 }
 const atlas=document.createElement('div'),pins=[];
 atlas.id='atlas';document.body.append(atlas);
 function pin(id,label,x,y,z){
   const b=button(label,()=>travel(id),atlas);
   pins.push([b,x,y,z]);
 }
 for(const [id,p] of Object.entries(places))pin(id,p.name,p.x,2.1,p.z);
 pin('boat','Boats & fishing',4,0,16.5);
 pin('park','Play park',9,1.2,9);
 pin('town','Town square',0,0,1.85);
 pin('build','My land',-12,0,9);
 const foot=document.createElement('footer');atlas.append(foot);
 button('Back',()=>setMode('explore'),foot);
 button('Places',directory,foot);
 button('World map',guidebook.destinations,foot,'primary');
 function directory(){
   modal('Village places');
   button('World map',guidebook.destinations,box,'primary');
   button('Meet friends',guidebook.roster);
   button('Activities & stories',()=>guidebook.learn());
   button('Town square',()=>travel('town'));
   for(const [id,p] of Object.entries(places))button(p.name,()=>travel(id));
   button('Boats & fishing',()=>travel('boat'));
   button('Play park',()=>travel('park'));
   button('My land',()=>travel('build'));
   link('Classic village & all activities','./classic.html');
 }
 function map(){
   if(mode==='atlas'){setMode('explore');return}
   if(trail&&mode==='explore')return guidebook.destinations();
   if(indoors()||mode!=='explore')return directory();
   setMode('atlas');camera(0);
 }
 function quest(){
   modal('Sunbeam Festival');
   text(w.ribbon?'The village is ready! Your pet has a golden tag.':'Bake treats, grow a garden and help Hana find her lost festival sun.');
   for(const id of Object.keys(tasks))button((w.stops[id]?'✓  ':'')+names[id],()=>travel(id),box,nextStop(w)===id?'primary':'');
   button('Daily adventure',()=>original('daily'));
   button('Weekly project',()=>original('weekly'));
   if(area==='town'&&nextStop(w)&&places[nextStop(w)])button('Walk me there',()=>{sheet.close();approach(nextStop(w))});
 }
 function profile(){
   modal(opt.intro?'My explorer':'Meet your explorer');
   const n=field('Nickname',p.name),pet=field('Pet name',dogName()),outfit=field('Outfit',p.outfit,['teal','coral','plum']);
   const voice=field('Sound',audio?'on':'off',['on','off']);
   text('Tap a path to walk with your pet. Drag to look around. Tap the bakery to visit Poppy.');
   text('Tap your pet’s picture to choose a puppy, kitten, fox or panda.');
   button('Save explorer',()=>{
    p.name=n.value.trim()||'Explorer';const nickname=pet.value.trim()||dogName();
    if(species3D==='puppy')w.pet=nickname;
    if(p.pet===species3D)p.petName=nickname;
    if(p.petCare?.names)p.petCare.names[species3D]=nickname;
    if(p.outfit!==outfit.value){
     p.outfit=outfit.value;changeOutfit();
    }
    const intro=!opt.intro;
    opt.intro=true;audio=opt.audio=voice.value==='on';icon('audio',audio?'audio':'mute');sound.enable(audio);
    if(!p.onboardingComplete&&!p.arrival){p.onboardingComplete=true;adoptPet(p,species3D,nickname);p.soundChoice5=audio?'enabled':'saved'}
    save();status();sheet.close();
    if(intro){const help='Tap a path to walk with your '+species3D+'. Tap the map to find the playground and boats.';notify(help,5500);sound.say(help)}
   },box,'primary');
   link('Profiles, pets and parent dashboard','./classic.html');
 }
 function settings(){
  modal('Game settings');
  const qualityEl=field('Graphics',quality,['low','balanced','high']),motion=field('Motion',p.reducedMotion?'reduced':'normal',['normal','reduced']);
  const grades={};
  for(const key of ['math','science','english'])grades[key]=field(key==='english'?'Reading grade':key==='math'?'Math grade':'Science grade',p.grades[key],[1,2,3,4,5]);
  text('New activities use these grades. In-progress activities keep their level.');
  button('Save settings',()=>{
   opt.quality=qualityEl.value;p.reducedMotion=motion.value==='reduced';
   for(const k in grades)p.grades[k]=+grades[k].value;
   save();sheet.close();if(quality!==opt.quality)location.reload();
  },box,'primary');
  const h=w.history;
  text('Festival practice · '+h.length+' recent answers. Correct answers after hints or retries count as assisted. Practice alone does not certify mastery.');
  for(const [id,title] of Object.entries({market:'Counting change',pier:'Sharing fish',bakery:'Sharing cookies',greenhouse:'Growing beans',library:'Story clues'})){
   const rows=h.filter(e=>e.id===id);
   if(!rows.length)continue;
   const guided=rows.filter(e=>e.correct&&e.assisted).length,solo=rows.filter(e=>e.correct&&!e.assisted).length;
   text(title+' · '+solo+' correct without help, '+guided+' with help, '+(rows.length-guided-solo)+' to review.');
  }
  link('Classic parent reports and backups','./classic.html#parents');
 }
 function pause(){
   document.body.classList.remove('quiet');
   modal('Take a break');
   button('Keep playing',()=>sheet.close(),box,'primary');
   if(mode==='atlas')button('Close map',()=>travel('town'));else if(mode!=='explore')button('Leave activity',()=>{sheet.close();leaveActivity()});
   if(mode==='explore'){
    button('Explorer guide',guidebook.hub);
    if(trail)button('Return to village',()=>travel('town'));
   }
   if(indoors())button('Go outside',()=>{sheet.close();outdoors()});
   button(opt.dusk?'Sunny morning':'After the rain',()=>{sleep();sheet.close()});
   if(mode==='explore')button('Hide controls',()=>{sheet.close();document.body.classList.add('quiet')});
   button('Settings & progress',settings);
   button('How to play',()=>{modal('How to play');text('Tap a path to walk. Drag to look around. Pinch to zoom. Tap a shop or use the map. In a lesson, drag things or tap one and then its destination.');text('Use the arrow to jump. Find the slide and swings at Play park. Pick Boats & fishing on the map to sail with your pet. Open Build and choose Blocks to stack a tower.');text('Keyboard · WASD walks, Shift runs, Space jumps, V changes view, E interacts and M opens the map.');text('Explore brings up your friends, games and the world map. Learn opens all subjects and stories. In a shop, tap More here to see related activities.');button('Try the festival',quest)});
   if(update)button('Update Brain Quest',()=>{save();update.apply()});
   link('Classic game & parent area','./classic.html');
 }
 $('tips').onclick=profile;$('profile').onclick=profile;$('pet').onclick=petMenu;$('pause').onclick=pause;$('map').onclick=map;$('quest').onclick=quest;
 $('view').onclick=()=>{if(mode==='explore'){unmount();first=!first;tilt=first?.018:clamp(tilt,.14,.72);hero.visible=!first;notify(first?'Discovery view · Drag to look around':'Adventure view');forceCam=true}};
 $('build').onclick=()=>build(area==='home');
 function enableSound(on){
   audio=opt.audio=on;sound.enable(on);icon('audio',on?'audio':'mute');save();
 }
 $('audio').onclick=()=>{
   enableSound(!audio);
   if(audio){
    if(outing)sound.say(outing.hint?.()||playHint);
    else if(mode==='lesson')activity.repeat?.();
    else if(mode==='build'&&!indoors())sound.say(buildHint);
    else if(outside())sound.say(angling?.hint()||(ride?playHint:boardHint));
    else sound.say(places[area]?.line||'Hello, explorer! I am ready to play.');
   }
   notify(audio?'Sound on':'Sound off');
 };
 $('jump').onclick=jump;
 $('hint').onclick=()=>{
   if(outing||trail){const line=outing?(outing.hint?.()||playHint):trail.hint();notify(line,6000);sound.say(line);return}
   if(outside()){const line=angling?.hint()|| (ride?playHint:boardHint);notify(line);sound.say(line);return}
   if(mode==='atlas'){notify('Tap a name to visit.');return}
   if(mode==='lesson'){
     const current=w.lessons[area];current.hints=(current.hints||0)+1;save();
     const h=activity.hint();if(h)notify(h,5000);
   }else if(mode==='build'){const line=indoors()?'Choose a piece and tap a tile. Tap it again to move or turn it.':buildHint;notify(line);sound.say(line)}
   else{const h=indoors()?'Tap the table to start. Use the map to go outside.':'Tap a building, or tap the map to visit any place.';notify(h);sound.say(h)}
 };
 $('instruction').onclick=()=>{if(!audio)$('audio').click();else activity?.repeat?.()};


 const ray=new T.Raycaster(),plane=new T.Plane(V(0,1,0),0);
 function rays(x,y){ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam)}
 function point(x,y){
   rays(x,y);
   if(mode==='build'){const square=activity?.pick?.(ray);if(square)return square}
   plane.constant=mode==='boat'||mode==='fish'?.69:!outing&&mode!=='explore'&&indoors()?-.91:0;
   const v=ray.ray.intersectPlane(plane,V());
   if(v&&mode==='lesson')v.sub(activity.root.position);
   return v;
 }
 function hit(x,y,ignore){
   if(outside()||mode==='build'||mode==='atlas')return null;
   rays(x,y);
   const all=outing?[outing.root]:trail?[pup,trail.root]:mode==='lesson'?[activity.root]:indoors()?[pup,interior]:[pup,town];
   for(const info of ray.intersectObjects(all)){
    let a,visible=true;
    for(let o=info.object;o;o=o.parent){
     if(!o.visible){visible=false;break}
     if(!a)a=o.userData.action;
    }
    if(!visible||ignore&&a===ignore)continue;
    if(a)return a;
    if(mode==='explore'&&info.object.material?.depthWrite!==false)return null;
   }
   return null;
 }
 const input=controls({hit,cancel:()=>activity?.cancel?.(),
   zoom(s){if(mode==='explore')distance=clamp(distance+s,2.1,8)},
   jump,
   tap(a,x,y){
    if(mode==='atlas')return;
    if(mode==='lesson'){if(a)activity.tap(a);return}
    const v=point(x,y);
    if(mode==='build'){if(v)activity.tap(v);return}
    if(outing){outing.tap(v,a);return}
    if(a==='phone:go')return apps.follow();
    if(a?.startsWith('arcade:'))return apps.visit(a.slice(7));
    if(a?.startsWith('team:'))return apps.team.guide(a.slice(5));
    if(a==='cycle')return cycle();
    if(a==='sign:lake')return travel('lake');
    if(a==='sign:games')return guidebook.games();
    if(a==='sign:learn')return travel('hall');
    if(a?.startsWith('friend:'))return seeFriend(a.slice(7));
    if(a?.startsWith('trail:'))return chooseTrail(a.slice(6));
    if(mode==='boat'){if(v)dock.target(v);return}
    if(mode==='fish'){if(v)angling.act(v);return}
    if(mode==='ride'){ride?.push?.();return}
    if(stations[a])return visitRide(a);
    if(a?.startsWith('enter:'))return approach(a.slice(6));
    if(a?.startsWith('play:'))return begin();
    if(a==='pet'){playPet('happy');notify(dogName()+' loves that!');return}
    if(a==='build')return build();
    if(a){terrain.play(a);sound.play(a==='fountain'?'water':'tap');return}
    if(v&&v.distanceTo(pos)<44)moveTo(v);
   },
   drag(a,x,y,dx,dy){
    if(outing)return;
    if(outside()){if(mode==='boat')orbit+=dx*.005;return}
    if(mode==='atlas')return;
    if(mode==='explore'){
     if(a==='pet'){if(petUntil<t+.8)playPet('brush');return}
     yaw-=dx*.005;tilt=clamp(tilt+dy*.004,first?-.99:-.08,first?1.13:.96);$('tips').hidden=true;
    }else{
     const v=point(x,y);
     if(v){if(mode==='lesson'){if(a)activity.drag(a,v)}else activity.drag(v)}
    }
   },
   drop(a,x,y){
    const v=point(x,y);
    if(!v){activity?.cancel?.();return}
    if(mode==='lesson'&&a)activity.drop(a,hit(x,y,a),v);
    if(mode==='build')activity.drop(v);
   }
 });
 const gaze=V(),at=V(),eye=V(),sight=V();
 function camera(dt){
   const aspect=innerWidth/innerHeight;
   let fov=clamp(51+Math.max(0,1.35-aspect)*20,50,72);
   if(!indoors()&&mode==='explore')fov=clamp(64+Math.max(0,1.15-aspect)*22,62,83);
   if(outing){
     fov=outing.camera(eye,at,aspect)||56;
   }else if(outside()){
     fov=angling||kind==='slide'?clamp(56+(.8-aspect)*36,56,78):56;
     if(ride)ride.camera(eye,at,aspect);
     else if(angling)angling.camera(eye,at,aspect);
     else dock.camera(eye,at,aspect,orbit);
   }else if(mode==='atlas'){
     const d=Math.max(53,40/aspect);
     at.set(0,0,3.3);eye.set(0,d*.79,3.3+d*.613);fov=47;cam.far=Math.max(150,d+65);
   }else if(mode!=='explore'){
     const home=indoors();
     const span=home?4.65:10.3;
     const ang=home?(mode==='build'?.99:.73):1.02;
     const z=home?-1.5:9.5;
     const x=home?0:-12;
     at.set(x,home?1.04:1.35,z);
     const radius=Math.max(home?5.15:13.2,span/(2*Math.tan(fov*Math.PI/360)*aspect)+.66);
     eye.copy(at).add(V(0,radius*Math.sin(ang),radius*Math.cos(ang)));
     if(home&&radius>6){
       // Keep the camera below the rafters on tall screens by increasing field of view.
       eye.copy(at).add(V(0,3.16,3.8));fov=2*Math.atan(span/(2*4.18*aspect))*180/Math.PI;
     }
     at.z+=home?.36:.66;
   }else if(first){
     hero.visible=false;fov+=indoors()?9:3;eye.copy(pos);eye.y=1.44+(p.reducedMotion?0:pos.y*.62);
     at.copy(eye).sub(V(Math.sin(yaw)*Math.cos(tilt),Math.sin(tilt),Math.cos(yaw)*Math.cos(tilt)));
   }else{
     const s=Math.sin(yaw),c=Math.cos(yaw);
     let d=Math.min(distance*(aspect<.62&&!indoors()?1.2:1),indoors()?3.8:8);
     const wallsList=indoors()?[{x:-5,z:0,w:2.3,d:10},{x:5,z:0,w:2.3,d:10},{x:0,z:-5,w:10,d:2.8}]:trail?.obstacles||terrain.obstacles;
     for(let n=.4;n<d;n+=.14){
       const x=pos.x+s*n,z=pos.z+c*n;
       if(wallsList.some(b=>Math.abs(x-b.x)<b.w*.5+.15&&Math.abs(z-b.z)<b.d*.5+.15)){d=n;break}
     }
     // When the camera is pinned against a wall, the player's head must not block the view.
     if(d<1.65&&(driving||w.adventure10?.parcel)){
       // Lift over a short hedge instead of backing through a carried parcel.
       const lift=Math.max(0,1.65-d);d+=lift*.5;
       eye.set(pos.x+d*s,3.3+lift,pos.z+d*c);
       at.copy(pos);at.y=.92;hero.visible=true;
     }else{
     hero.visible=d>1.65;
     const vertical=Math.max(0,tilt);
     eye.set(pos.x+d*s*Math.cos(vertical),1.55+d*Math.sin(vertical),pos.z+d*c*Math.cos(vertical));
     at.set(pos.x-1.7*s,(indoors()?1.3:1.99)-tilt*1.25,pos.z-1.7*c);
     }
   }
   const k=forceCam||p.reducedMotion||first&&!outside()?1:1-Math.exp(-16*dt);
   gaze.lerp(at,k);cam.position.lerp(eye,k);cam.lookAt(gaze);
   cam.aspect=aspect;cam.fov=fov;cam.updateProjectionMatrix();
   cam.updateMatrixWorld();forceCam=false;
   if(mode==='atlas')for(const [b,x,y,z] of pins){
     const point=V(x,y,z).project(cam);
     b.style.left=clamp((1+point.x)*innerWidth/2,b.offsetWidth/2+3,innerWidth-b.offsetWidth/2-3)+'px';
     b.style.top=clamp((1-point.y)*innerHeight/2,24,innerHeight-24)+'px';
   }
 }
 function tick(dt){
   t+=dt;
   if(mode==='explore'){
    const [x,z,r,run]=input.read();yaw+=dt*r*2;
    const speed=driving?7.35:riding?6.6:run?5.6:3.35;
    let moved=0;
    if(opening){
      const {id,start}=opening,d=doors[id];const f=(t-start)/.56;
      if(d)d.rotation.y=-1.4*clamp(f,0,1);
      if(f>=1){if(d)d.rotation.y=0;enter(id)}
    }else if(x||z){
      stop();$('tips').hidden=true;
      const n=clamp(Math.hypot(x,z),1,2);
      const dx=(x*Math.cos(yaw)-z*Math.sin(yaw))*speed/n, dz=(-x*Math.sin(yaw)-z*Math.cos(yaw))*speed/n;
      const steps=Math.max(1,Math.ceil(dt*speed/.15));
      const from=pos.clone();
      for(let i=0;i<steps;i++){
       if(walk().free(pos.x+dx*dt/steps,pos.z))pos.x+=dx*dt/steps;
       if(walk().free(pos.x,pos.z+dz*dt/steps))pos.z+=dz*dt/steps;
      }
      moved=dist(from,pos);hero.rotation.y=Math.atan2(dx,dz);
    }else{
      moved=moveAlong(hero,route,speed*dt);
      if((riding||w.adventure10?.parcel&&onArrive)&&moved>.005&&!first&&!p.reducedMotion){
        const delta=hero.rotation.y-Math.PI-yaw;yaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*Math.min(1,dt*4);
      }
      if(!route.length){
       const done=onArrive;stop();done?.();
      }
    }
    if(mode!=='explore'||embedded||sheet.open){camera(dt);return}
    const jumped=(t-jumpAt)/.69;
    if(!riding&&jumped>=1&&pos.y>0)sound.play('land');
    pos.y=jumped<=1?(p.reducedMotion?.34:.72)*4*jumped*(1-jumped):0;
    const decal=shadowOf(hero);
    if(decal)decal.position.y=.028-pos.y;
    if(riding){
     crank+=moved*1.95;const vehicle=driving?kart:bike;
     vehicle.root.position.copy(pos);vehicle.root.position.y=0;vehicle.root.rotation.y=hero.rotation.y;
     vehicle.update(crank);pos.y=driving?.42:.62;if(decal)decal.visible=false;
     hero.userData.tick(t,dt,moved/dt,driving?'sit':'cycle',crank);
    }else hero.userData.tick(t,dt,moved/dt,jumped<1?'jump':t<until?action:area==='town'&&w.adventure10?.parcel?.loaded?'carry':moved?run?'run':'walk':'idle');
    dogTick(dt);
    npc?.userData.tick(t,dt,0,t<talking?'talk':'idle');
    if(trail){
     trail.tick(dt,t,pos);
     if((area==='forest'||area==='lake')&&tripState().bridge){
      area=pos.z<0?'forest':'lake';
      if($('region').textContent!==regions[area])$('region').textContent=regions[area];
     }
    }
    else if(!indoors())crew.tick(dt,t,pos);
    apps.tick(t,dt);contextUI();sound.update(pos,!riding&&moved>.01);
    const id=nextStop(w);
    badge.visible=area==='town'&&!!id&&!apps.hasTask()&&!apps.team.ready();
    if(badge.visible){const v=id==='build'?{x:-12,z:9.5}:entry(places[id],1.05);badge.position.set(v.x,2.35+.13*Math.sin(3*t),v.z);badge.rotation.y=t*2}
   }else if(outing){
    const [x,z,turn,run]=input.read();outing.tick(dt,t,x,z,run);
   }else if(outside())playTick(dt);
   else{activity?.tick?.(t,dt);activity?.update?.(dt);sound.update(pos,false)}
   camera(dt);
   if(town.visible&&!p.reducedMotion){animate(t,dt);sail(t);if(!outside())dock.tick(dt,t)}
   const inside=outing?kind==='piano'||kind==='picnic':indoors();
   const effect=opt.weather||((area==='mountain'&&'snow')||(area==='dream'&&'glow'));
   weatherFX(t,pos,mode==='explore'&&!inside&&!p.reducedMotion?effect:null);
   illuminate(cam,p.reducedMotion?0:t,inside,outing?false:trail?effect==='glow'||area==='dream':opt.dusk,mode==='atlas'||mode==='build');
 }
 let scale=1,frames=0,total=0,rendered=0,serial=0,last=performance.now(),lock=null;
 const gl=renderer.getContext();
 function resize(){
   const resolution=quality==='high'?1940000:quality==='balanced'?1150000:600000;
   const k=scale*Math.min(devicePixelRatio,Math.sqrt(resolution/(innerWidth*innerHeight)));
   renderer.setSize(Math.round(innerWidth*k),Math.round(innerHeight*k),false);forceCam=true;
 }
 function loop(){
   requestAnimationFrame(loop);
   const now=performance.now(),dt=clamp((now-last)*.001,.001,.21);last=now;
   if(embedded||document.hidden||sheet.open||gl.isContextLost()){rendered=now;return}
   tick(dt);
   if(lock){
     if(gl.clientWaitSync(lock,0,0)===gl.TIMEOUT_EXPIRED)return;
     gl.deleteSync(lock);lock=null;
     if(now-rendered<8000){frames++;total+=now-rendered}
     if(frames>22||frames>=4&&total/frames>120){
       const avg=total/frames;
       const s=avg>120?Math.max(.55,scale*.72):avg>48?Math.max(.55,scale*.85):avg<24?Math.min(1,scale*1.10):scale;
       if(s!==scale){scale=s;resize()}
       total=frames=0;
     }
   }
   if(town.visible)rain(cam,opt.dusk,mode,false,now,p.reducedMotion?0:t);
   renderer.render(scene,cam);serial++;rendered=now;lock=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
 }
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 const apps=phone({studio,town,scene,renderer,cam,p,w,save,sound,status,guidebook,travel,original,move:moveTo,stop,
   drive,read:()=>({pos,hero,area,mode,first,embedded,driving,following:!!onArrive}),pose:a=>{action=a;until=t+2},
   freeze(){stop();input.reset();embedded=true;sound.quiet()},
   resume(){embedded=false;input.reset();forceCam=true;contextUI();canvas.focus({preventScroll:true});apps.refresh()}
 });
 document.addEventListener('bq-team',apps.refresh);
 addEventListener('resize',resize);resize();status();rebuild();setMode('explore');apps.refresh();save();
 if(location.hash==='#qa'){
   const access=Object.fromEntries(Object.entries(places).map(([id,p])=>{
     const goal=entry(p),end=villageNav.path(pos,goal).at(-1);
     return [id,!!end&&dist(end,goal)<.01];
   }));
   window.bqQA=()=>{
    const targets={};
    scene.updateMatrixWorld(true);
    const screen=v=>{const p=v.clone().project(cam);return {x:(1+p.x)*innerWidth/2,y:(1-p.y)*innerHeight/2}};
    (activity?.root||scene).traverseVisible(o=>{
     const id=o.userData.action;if(!id||targets[id])return;
     const v=new T.Box3().setFromObject(o).getCenter(V());targets[id]=screen(v);
    });
    const friends=Object.fromEntries(Object.keys(neighbors).map(id=>{
      const actor=crew.get(id);return [id,{at:actor.position.toArray(),pose:actor.userData.pose}];
    }));
    return {access,mode,embedded,riding,driving,species3D,friends,phase:outing?.phase||angling?.phase||ride?.phase,score:outing?.score,kind,boat:dock.position.toArray(),heading:dock.heading,location:area,targets,player:pos.toArray(),dog:dog.toArray(),first,fetching:fetching?.phase,quality,serial,scale,frames,average:total/(frames||1),calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,memory:renderer.info.memory,center:screen(V(-12,0,9.5)),door:screen(V(-11.9,1.3,1))};
 };
 }
 addEventListener('pagehide',e=>{if(!e.persisted){sound.dispose();renderer.dispose()}});
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 addEventListener('storage',e=>{if(e.key===SAVE_KEY&&!embedded){try{if(e.newValue&&(JSON.parse(e.newValue)?.writeId===state.writeId||load().writeId===state.writeId))return}catch{}warning=true;modal('Progress changed');text('Another tab saved your game. Reload to continue with the newest progress.');button('Reload',()=>location.reload())}});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();modal('Graphics paused');button('Restart world',()=>location.reload());link('Play classic','./classic.html')});
 loop();await ready();$('loading').remove();
}
start().catch(e=>{console.error(e);$('loader').textContent='3D is unavailable in this browser. Try the classic village.'});
