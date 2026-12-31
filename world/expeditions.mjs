import {jobs} from '../docs/atlas9.js';
import {missions} from '../docs/catalog.js';

// Shop errands, jobs and multi-scene adventures share the same quest log.
// A job must see a newly completed journal round after accepting its step.
export const sagas=[
 ['ducks','The missing ducklings','Kai','pier','A wave swept our toy ducks away. Can you bring them home?','sailboat',['duckboat','penguin','boat']],
 ['rescue','Paws in the clouds','Mia','market','Two puppies need a lift. Find them and build a cozy rescue room.','treehouse',['helicopter','animal','home']],
 ['night','Light up the festival','Bella','library','The lanterns went out. Bring a battery, then start the parade.','lamp',['robot','circuit','domino']],
 ['harvest','The picnic express','Poppy','bakery','Our picnic train needs a farmer, a baker and a driver.','pizza',['tractor','apple','cookie','train']],
 ['reef','The secret reef','Kai','pier','A tiny shell holds a clue. Make a safe cove for your new friends.','flounder',['reefbook','dive','aquarium']],
 ['raceway','Race for the stars','Leo','home','Build your own track, fix a bridge and pilot a little racer.','cottage',['race','bridge','kart']],
 ['flight','A letter to Mars','Hana','library','A letter has no address. Trace a path from home to the stars.','space',['birthdaybook','plane','rocket','marsbook']],
 ['winter','The mountain beacon','Oliver','greenhouse','Snow is on the way. Check the forecast and guide the rescue glider.','mountain',['weather','snow','glide']],
 ['fair','Carnival of colors','Bella','market','A fair is coming! Make a mosaic and open the carnival rides.','fountain',['mosaic','coaster','balloons']],
 ['forest','The hidden treetop','Sage','greenhouse','Read a garden secret and build a lookout above the leaves.','forest',['gardenbook','hurdle','treehouse']],
 ['sport','The town cup','Leo','home','I need a teammate for four games. Pick up our trophy after the last one.','sign',['bowl','putt','hoops','skate']],
 ['vault','The lost map','Hana','library','Find the map, solve its clues and cross the lava to rescue a friend.','story',['treasure','quest','lava']]
].map(([id,title,who,site,line,image,steps])=>({id,title,who,site,line,image,steps}));
const offices={teal:'greenhouse',coral:'library',oliver:'home',leo:'home',plum:'library'};
export const careers=Object.entries(jobs).map(([id,[title,npc,...steps]])=>({
 id:'job-'+id,title,who:'Village jobs',line:'Finish each task and bring your badge back to town.',
 site:offices[npc]||npc,steps:steps.map(k=>'learn/'+k)
}));
export const lessonId=id=>id?.startsWith('learn/')?id.slice(6):id;
export const catalog=Object.values(missions);
export function daily(date=new Date()){
 const n=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000),keys=Object.keys(missions);
 return {id:'day-'+n,title:'Today’s field trip',site:'library',who:'Bea',line:'One discovery, one ride and one surprise. Come back when you like.',
 steps:['learn/'+keys[n%keys.length],['bus','taxi','delivery','excavator','plane','train','helicopter'][n%7],['marble','race','coaster','boat','domino'][n%5]]}
}
export function log(w){
 const d=w.adventure10??={};
 for(const key of ['won','games','trails','errands'])d[key]??={};
 return d;
}
export function prize(p,key,n=2){
 const d=log(p.sunbeam7);
 if(d.won[key])return 0;
 d.won[key]=n;p.stars+=n;p.lifetimeStars+=n;return n;
}
export function total(p,id){
 return Object.values(p.records||{}).reduce((sum,r)=>sum+(r.id===id?r.total:0),0)
}
export function select(p,quest){
 const d=log(p.sunbeam7);
 const q=d.trails[quest.id]??={...quest,index:0};
 d.current=quest.id;
 if(q.baseline==null)q.baseline=total(p,lessonId(q.steps[q.index]));
 return q
}
export function active(p){
 const d=log(p.sunbeam7);return d.trails[d.current]
}
export function advance(p,id,lesson=false){
 const q=active(p),step=q?.steps[q.index];
 if(!step||lessonId(step)!==id)return false;
 // Maker robot is a separate scene from the original Robot logic lesson.
 if(lesson!== (step.startsWith('learn/')||step!=='robot'&&!!missions[step]))return false;
 if(lesson&&total(p,id)<=q.baseline)return false;
 q.index++;q.baseline=total(p,lessonId(q.steps[q.index]));
 return true
}
