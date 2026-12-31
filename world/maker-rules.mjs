// The maker boards run entirely on tile data. No Three.js objects in saves.
export const makers = [
 ['marble','Marble Mountain','Candy Cliffs','Build a downhill marble run with musical gates.','workshop','Rail Turn Chime','Roll'],
 ['coaster','Cloud Coaster','Summit Park','Build a roller coaster with at least one big hill.','village','Rail Turn Hill','Ride'],
 ['domino','Domino Parade','Lantern Square','Send a wave across the board to ring the bell.','castle','Blue Coral Gold','Tip'],
 ['race','Turbo Circuit','Sunset Speedway','Join the roads and race through a boost pad.','station','Road Curve Boost','Race'],
 ['quest','Treasure Trail','Firefly Forest','Build your own key hunt. Pick the rules and prize.','forest','Path Key Bush','Explore'],
 ['boat','Penguin Shipyard','Crystal Lake','Design a raft that can carry three penguins.','harbor','Float Penguin Sail','Launch'],
 ['treehouse','Treetop Fort','Acorn Woods','Build a tree fort with a ladder, lookout and slide.','forest','Ladder Lookout Slide Tree','Climb'],
 ['home','Puppy Playhouse','Hill Cottages','Make a cozy room with a bed, a bowl and a ball.','library','Bed Bowl Ball Lamp','Play'],
 ['aquarium','Coral Cove','Moon Lagoon','Set up a reef with fish, a cave and two sea plants.','beach','Fish Kelp Cave Coral','Dive'],
 ['robot','Rover Code','Ruby Planet','Program your rover to collect two cells and reach base.','mars','Arrow','Start']
].map(([id,title,place,description,theme,tools,test])=>({id,title,place,description,theme,tools:tools.split(' '),test}));

export const cols=5, rows=4, last=cols*rows-1;
export const directions=[[1,0],[0,1],[-1,0],[0,-1]];
export const center=i=>[i%cols-2,Math.floor(i/cols)-1.5];
export const isTrack=id=>['coaster','marble','race'].includes(id);
export const isCourse=id=>isTrack(id)||['domino','quest','robot'].includes(id);
export const locked=(id,i)=>isCourse(id)&&(i===0||i===last);

export function next(i,d){
 const [dx,dz]=directions[d],x=i%cols+dx,z=Math.floor(i/cols)+dz;
 return x<0||x>=cols||z<0||z>=rows?-1:x+z*cols;
}
export function startBoard(id,empty=false){
 const cells=Array(last+1).fill(null);
 const add=(i,k,r=0)=>cells[i]={k,r};
 if(isCourse(id)){add(0,'Start');add(last,'Goal')}
 if(!empty){
  const [,turn,special]=makers.find(m=>m.id===id).tools;
  if(isTrack(id)){
   add(2,turn,1);add(7,special,1);add(12,id==='race'?'Road':'Rail',1);
   add(17,turn,3);add(18,id==='race'?'Road':'Rail');
  }else if(id==='domino'){
   for(const i of [1,2,3,13,18])add(i,['Blue','Coral','Gold'][i%3],i===3||i===13?1:0);
  }else if(id==='robot'){
   for(const i of [1,2,3,8,18])add(i,'Arrow',i===3||i===8?1:0);
  }else if(id==='quest'){
   for(const i of [1,6,11,12,13,14])add(i,[1,13].includes(i)?'Key':'Path');
   for(const i of [3,5,9,15,18])add(i,'Bush');
   cells[12]=null;
  }else if(id==='boat'){
   for(const i of [0,4,15])add(i,'Float');
   for(const i of [11,12,13])add(i,'Penguin');
   add(7,'Sail');
  }else if(id==='treehouse'){
   add(0,'Tree');add(4,'Tree');add(12,'Ladder');add(7,'Lookout');
  }else if(id==='home'){
   add(0,'Lamp');add(1,'Bed');add(9,'Bowl');
  }else if(id==='aquarium'){
   add(1,'Kelp');add(3,'Cave');add(10,'Fish');add(9,'Coral');
  }
 }
 return {cells,need:2,prize:'Stars'};
}

export function loadBoard(id,value){
 const template=startBoard(id,true),tools=makers.find(m=>m.id===id).tools;
 if(!Array.isArray(value?.cells)||value.cells.length!==template.cells.length)return startBoard(id);
 for(const [i,p] of value.cells.entries()){
  if(!p||locked(id,i))continue;
  if(!tools.includes(p.k)||!Number.isInteger(p.r)||p.r<0||p.r>3)return startBoard(id);
  template.cells[i]={k:p.k,r:p.r};
 }
 if([1,2,3].includes(value.need))template.need=value.need;
 if(value.prize==='Bloom')template.prize='Bloom';
 return template;
}

export function change(id,board,i,tool,to){
 const cells=board.cells.slice(),p=cells[i];
 const valid=n=>Number.isInteger(n)&&n>=0&&n<=last&&!locked(id,n);
 if(!valid(i))return board;
 if(to!==undefined){
  if(!p||!valid(to)||i===to)return board;
  [cells[i],cells[to]]=[cells[to],cells[i]];
 }else if(tool==='Erase'){
  if(!p)return board;
  cells[i]=null;
 }else if(p)cells[i]={...p,r:(p.r+1)%4};
 else {
  if(!makers.find(m=>m.id===id).tools.includes(tool))return board;
  cells[i]={k:tool,r:0};
 }
 return {...board,cells};
}

export function outlets(tile){
 const {k,r}=tile;
 return [r,(r+(k==='Turn'||k==='Curve'?1:2))%4];
}
export const count=(board,k)=>board.cells.filter(p=>p?.k===k).length;
export const batteries=[3,13];
export function trace(id,board){
 const {cells}=board,rail=isTrack(id),path=[0],visited=new Set([0]);
 let direction=0,bad=-1,message='';
 while(true){
  const i=next(path.at(-1),direction),p=cells[i];
  if(i===-1){message='Your route leaves the board. Turn the last piece.';break}
  if(visited.has(i)){message='A loop! Turn a piece to escape.';bad=i;break}
  if(!p){message='Fill the gap by the marker.';bad=i;break}
  if(rail){
   const ports=outlets(p),incoming=(direction+2)%4;
   if(!ports.includes(incoming)){message='Turn the marked track to join the ends.';bad=i;break}
   direction=ports.find(d=>d!==incoming);
  }else direction=p.r;
  path.push(i);visited.add(i);
  if(i===last){
   const need={coaster:'Hill',race:'Boost'}[id];
   if(need&&!path.some(j=>cells[j].k===need))message='Put a '+need+' on the route.';
   if(id==='robot'&&!batteries.every(j=>visited.has(j)))message='Visit both yellow energy cells on the way to base.';
   break;
  }
 }
 return {path,bad,message,ok:!message};
}

export function adventure(board,trail,i){
 const at=trail.at(-1),keys=new Set(trail.filter(j=>board.cells[j]?.k==='Key')).size;
 if(at===last||!directions.some((_,d)=>next(at,d)===i))return {trail,message:'Tap a neighboring square.'};
 if(!board.cells[i]||board.cells[i].k==='Bush')return {trail,message:'Follow the trail. Add more paths in Edit.'};
 if(i===last&&keys<board.need)return {trail,message:'Find '+(board.need-keys)+' more key(s) to unlock the treasure.'};
 return {trail:[...trail,i],ok:i===last};
}

// Simplified model. The sealed deck has mass 5, each float provides 3
// units of net lift when submerged. The tipping check uses moment arms.
export function flotation(board){
 let load=5,lift=0,mx=0,mz=0;
 board.cells.forEach((p,i)=>{
  if(!p)return;
  const [x,z]=center(i),m=p.k==='Penguin'?2:p.k==='Sail'?1:-3;
  if(m>0)load+=m;else lift-=m;
  mx+=x*m;mz+=z*m;
 });
 const message=lift<load?'Too heavy. Add another float.':
   Math.max(Math.abs(mx),Math.abs(mz))>4?'The deck tips. Move floats under the heavier side.':
   count(board,'Penguin')<3?'It floats! Give three penguins a ride.':'';
 return {lift,load,mx,mz,message,ok:!message};
}

export function designCheck(id,board){
 const required={
  home:{Bed:1,Bowl:1,Ball:1},aquarium:{Fish:1,Kelp:2,Cave:1},treehouse:{Ladder:1,Lookout:1,Slide:1}
 }[id];
 for(const [k,n] of Object.entries(required)){
  if(count(board,k)<n)return 'Add '+(n===1?'a '+k.toLowerCase():'two sea plants')+' to your design.';
 }
 if(id==='treehouse'){
  const linked=board.cells.some((p,i)=>p?.k==='Lookout'&&['Ladder','Slide'].every(k=>
   directions.some((_,d)=>board.cells[next(i,d)]?.k===k)));
  if(!linked)return 'Put the ladder and slide right beside the same lookout.';
 }
 return '';
}
