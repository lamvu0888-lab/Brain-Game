// A pocket maker studio. Layouts are copied on edit, so a test or an undo
// cannot mutate the child's saved pieces or consume any currency.
import {makers,last,center,isTrack,isCourse,locked,change,startBoard,loadBoard,trace,
 adventure,flotation,designCheck,directions,next} from './maker-rules.mjs';
import {field,tile,makePiece,rails,makeRail,traveler,cream,gold,rose,leaf} from './maker-models.js';
export {makers};
const {sin,cos,PI,min,max}=Math;
const firstTool={boat:'Float',home:'Ball',treehouse:'Slide',aquarium:'Kelp'};
const challenges={
 marble:'Join the marble to the flag. Chimes play as it rolls.',
 coaster:'Join the rails through a hill to reach the flag.',
 race:'Join the road through a boost pad to the flag.',
 domino:'Point the arrows from start to bell. Tap to turn.',
 robot:'Point the arrows past both batteries to the flag.',
 quest:'Make a trail with keys to open the chest.',
 boat:'Keep three penguins afloat on a level deck.',
 treehouse:'Put a slide and a ladder beside the lookout.',
 home:'Add a bed, bowl and ball. Then call your puppy.',
 aquarium:'Give your fish a cave and two kelp plants.'
};
const gems=(board,trail)=>new Set(trail.filter(i=>board.cells[i]?.k==='Key')).size;
const waypoint=(i,y=0)=>{const [x,z]=center(i);return [x,y,z]};
const ease=a=>a*a*(3-2*a);

export function playMaker(stage,id,api){
 const model=makers.find(m=>m.id===id);
 if(!model)throw new Error('Unknown studio');
 const {tools,test,theme}=model;
 let board=loadBoard(id,api.state[id]),tool=firstTool[id]||tools[0],playing=false,won=false;
 let history=[],marker=-1,tip='',options=false;
 const save=()=>{api.state[id]=board;api.save()};
 const render=()=>stage.draw(draw);
 function commit(updated,undo=false){
  if(!updated||updated===board)return render();
  if(!undo){history.push(board);if(history.length>48)history.shift()}
  board=updated;marker=-1;tip='';options=false;save();api.sound('build');render();
 }
 function choose(selected){
  tool=selected;options=false;api.sound('tap');render();
 }
 function testDesign(){
  playing=true;won=false;options=false;tip='';marker=-1;api.sound('tap');render();
 }
 function edit(){
  playing=false;api.sound('tap');render();
 }
 function hint(){
  if(tip)return tip;
  if(tool==='Erase')return 'Tap pieces to remove them. Choose a toy to stop.';
  if(id==='boat'){
   const {load,lift}=flotation(board);
   return 'Model • Lift '+lift+' / load '+load+' • Each float lifts 3';
  }
  if(id==='quest')return 'Chest + '+board.need+' keys → '+board.prize+' • Tap Rules to change';
  if(id==='robot'||id==='domino')return 'Tap to add or turn. Drag a piece to move it.';
  return 'Tap to add or turn. Drag to move or swap.';
 }
 function help(s){
  let text=challenges[id]+'\n\nChoose a toy, then tap a free square. Tap again to turn it. Drag to move it or swap toys. Erase removes one at a time. Your designs save as you build.';
  if(id==='boat')text+='\n\nThis is a simple model. The deck weighs 5, each penguin weighs 2 and a sail weighs 1. A float can support 3. Spread floats evenly under the load.';
  if(id==='marble'||id==='coaster')text+='\n\nThe rails rise when you test your design. Start and finish tracks face sideways.';
  if(id==='quest')text+='\n\nChoose Rules to change how many keys open the chest and what happens when it opens.';
  if(id==='domino'||id==='robot')text+='\n\nThe first arrow points right. Turn the others to guide the route.';
  s.read(text);api.say(text);
 }
 function toolsMenu(s){
  const add=(...args)=>s.action(...args);
  if(options){
   if(id==='quest'){
    add('Keys • '+board.need,()=>{commit({...board,need:board.need%3+1})},true);
    add('Prize • '+board.prize,()=>commit({...board,prize:board.prize==='Stars'?'Bloom':'Stars'}));
   }
   add('How to play',()=>help(s));add('Empty',()=>commit(startBoard(id,true)));
   add('Starter',()=>commit(startBoard(id)));add('Done',()=>{options=false;render()},true);
   return;
  }
  if(!playing){
   // Separate part tray and tool bar give the small screen stable tap targets.
   for(const name of [...tools,'Erase']){
    const button=add(name,()=>choose(name));
    button.setAttribute('aria-pressed',String(tool===name));
    if(tool===name)Object.assign(button.style,{background:'#126b62',color:'white',borderColor:'#b5f5da'});
   }
   add(test,testDesign,true);add('Undo',()=>commit(history.pop(),true),false,!history.length);
   add(id==='quest'?'Rules':'Tools',()=>{options=true;render()});
  }else{
   add('Edit',edit,true);add('Again',testDesign);
  }
  add('Makers',api.home);
 }
 function draw(s){
  s.theme(theme);s.view(6.39,playing&&id==='boat'?.57:isTrack(id)&&playing?.71:.899,.62,0);
  s.tell(challenges[id]);s.note(hint());
  const deck=field(s,id);
  const route=isTrack(id)||id==='domino'||id==='robot'?trace(id,board):null;
  const sample=isTrack(id)?rails(id,board,playing?route.path:[]):null;
  const pieces=[],objects=[],extras=[],lookup=new Map();
  const marked=playing&&route?route.bad:marker;
  const finish=(msg,i=last)=>{
   if(won)return;
   won=true;
   const [x,z]=center(i);
   s.burst(x,deck.position.y+.54,z);s.note(msg);api.win(id,msg);
  };
  for(let i=0;i<=last;i++){
   const cell=board.cells[i],p=s.group(deck,...waypoint(i));
   const socket=s.group(p),toy=s.group(p,0,.067,0);
   const charge=tile(s,socket,id,i,marked===i);
   objects.push(p);pieces.push(toy);
   if(cell){
    toy.rotation.y=-cell.r*PI/2;
    extras[i]=makePiece(s,toy,id,cell);
    if(sample)makeRail(s,toy,id,cell,i,sample);
   }
   if(charge)extras[i]=charge;
   if(!playing){
    const tap=()=>{
     if(locked(id,i)){s.feedback(i===0?'The start stays here.':'The finish stays here.');return}
     commit(change(id,board,i,tool));
    };
    const label=cell?cell.k:'Empty';
    lookup.set(p,i);
    s.tap(p,tap,label+' at '+(i+1));
    if(cell&&!locked(id,i)){
     const [x,z]=center(i);
     s.drag(p,target=>{
      const to=lookup.get(target);
      if(to===undefined||locked(id,to)||to===i)render();
      else commit(change(id,board,i,tool,to));
     },point=>toy.position.set(point.x-x,.42,point.z-z));
    }
   }
  }
  if(!playing&&isCourse(id)&&id!=='domino'){
   const v=s.group(deck,...waypoint(0,isTrack(id)?.43:.34));
   if(id==='quest')s.person(v,0,-.22,0,'teal',.52);
   else traveler(s,v,id);
  }
  if(playing){
   const run={s,id,api,board,deck,objects,pieces,extras,finish};
   if(route){
    marker=route.bad;tip=route.message;
    follow(run,route,sample);
   }else if(id==='quest')treasure(run);
   else if(id==='boat')ship(run);
   else decorate(run);
  }
  toolsMenu(s);
 }
 render();
}

function follow({s,id,api,board,deck,pieces,extras,finish},route,sample){
 const {path,ok,message}=route,len=path.length-1;
 const node=s.group(deck),isDomino=id==='domino',isRobot=id==='robot';
 traveler(s,node,id);
 let bonus=0,at=0,prev=-1,done=false,time=0,charge=0;
 s.tell({race:'Tap Boost for an extra burst of speed!',coaster:'Watch your cart climb and coast.',marble:'Follow the marble down your run.',
  domino:'Follow the wave to the bell.',robot:'Watch the arrows move your rover.'}[id]);
 s.note('Start');
 if(id==='race')s.action('Boost!',()=>{if(!done){bonus=.73;api.sound('step')}},true);
 if(id==='coaster')s.action('Zoom',()=>s.view(5.73,.46,.61,0));
 if(id==='marble')s.action('Slow motion',()=>{bonus=-1});
 const pos=a=>{
  const n=min(len,max(0,Math.floor(a+.5))),i=path[n];
  if(sample)return sample(i,a-n+.5,0,true);
  const k=min(len,Math.floor(a)),f=a-k;
  const [x,z]=center(path[k]),[xx,zz]=center(path[min(len,k+1)]);
  return [x+(xx-x)*f,.237,z+(zz-z)*f];
 };
 function move(){
  if(isDomino)return;
  const [x,y,z]=pos(at),[u,,v]=pos(min(len,at+.027));
  node.position.set(x,.067+y+(id==='marble'?.217:isRobot?.031:.168),z);
  if(at<len)node.rotation.y=Math.atan2(z-v,u-x);
  if(id==='marble')node.children.forEach(o=>o.rotation.z=-at*5);
 }
 move();
 s.tick((t,dt)=>{
  if(done)return;
  if(t<.28)return;
  time+=dt;
  const speed=isRobot?1.55:isDomino?3.18:id==='race'?(bonus>0?4.45:2.18):
   id==='marble'?(bonus<0?.79:1.78+at*.124):board.cells[path[Math.round(at)]].k==='Hill'?1.09:2.15;
  at=min(len,at+speed*dt);
  if(bonus>0)bonus-=dt;
  move();
  if(isDomino){
   path.forEach((i,n)=>{
    if(i===0||i===last)return;
    extras[i].forEach((domino,j)=>domino.rotation.z=-1.389*ease(min(1,max(0,(at-n+.42-j*.37)*1.56))));
   });
  }
  const n=Math.floor(at),i=path[n],k=board.cells[i].k;
  if(n!==prev){
   prev=n;
   if(isRobot&&extras[i]){extras[i].visible=false;charge++;api.sound('collect')}
   else if(isDomino)api.sound('tap');
   else if(k==='Boost'||k==='Chime'||k==='Hill'){
    api.sound('collect');
    s.burst(...waypoint(i,node.position.y+.32));
    if(k==='Boost')bonus=.72;
   }
   s.note(isRobot?charge+' of 2 batteries':id==='race'?time.toFixed(1)+' seconds':n+' steps');
  }
  if(at<len)return;
  done=true;
  if(ok){
   const msg={marble:'A smooth roll from top to bottom!',coaster:'You built a hill and rode all the way!',domino:'Ding! Your chain reached the bell.',
    race:'Finish in '+time.toFixed(1)+' seconds!',robot:'Two cells and a safe landing!'}[id];
   if(isDomino)s.tick(t=>pieces[last].rotation.z=.24*sin(t*11));
   finish(msg);
  }else{
   s.tell(message);s.note('Tap Edit to make a change.');api.sound('retry');
  }
 });
}

function treasure({s,api,board,deck,objects,extras,pieces,finish}){
 let trail=[0],done=false,index=0;
 const hero=s.person(deck,...waypoint(0,.17),'teal',.52,'walk');
 const countKeys=()=>s.note(gems(board,trail.slice(0,index+1))+' / '+board.need+' keys • '+board.prize);
 s.tell('Tap the next path square. Gather keys for the chest.');countKeys();
 let walk=null;
 s.tick((t,dt)=>{
  if(!walk){
   if(index+1>=trail.length)return;
   const i=trail[++index];
   const from=hero.position.clone(),to=from.clone().set(...waypoint(i,.153));
   if(i===last)to.z+=.362;
   hero.rotation.y=Math.atan2(to.x-from.x,to.z-from.z);
   walk={from,to,i,t:0};
   api.sound('step');
  }
  const {from,to,i}=walk;
  walk.t=min(1,walk.t+dt*2.73);
  const f=ease(walk.t);
  hero.position.lerpVectors(from,to,f);hero.position.y+=sin(f*PI)*.17;
  if(walk.t<1)return;
  walk=null;
  if(extras[i]?.visible){
   extras[i].visible=false;
   api.sound('collect');s.burst(...waypoint(i,.83));
  }
  countKeys();
  if(i===last){
   done=true;pieces[last].position.y=.34;
   if(board.prize==='Bloom'){
    for(let j=0;j<=last;j++)if(!board.cells[j]||board.cells[j].k==='Bush'){
     const flower=s.group(deck,...waypoint(j,.1));
     s.rod(flower,0,0,0,0,.68,0,.032,leaf);
     for(let d=0;d<6;d++)s.ball(flower,.163*sin(d*PI/3),.706,.163*cos(d*PI/3),.111,.11,.119,j%2?rose:cream);
     s.ball(flower,0,.757,0,.1,.099,.098,gold);
    }
   }else for(let j=0;j<5;j++)s.burst(...waypoint(2+4*j,.56));
   finish('You unlocked the '+(board.prize==='Bloom'?'flower garden!':'star shower!'));
  }
 });
 objects.forEach((obj,i)=>s.tap(obj,()=>{
  if(done||trail.at(-1)===last)return;
  const result=adventure(board,trail,i);
  if(result.message){s.note(result.message);return}
  trail=result.trail;
 },'Walk to '+(i+1)));
}

function ship({s,api,board,deck,pieces,finish}){
 const {ok,message,load,lift,mx,mz}=flotation(board);
 s.tell('Will your raft stay level?');s.note('Model • Lift '+lift+' / load '+load);
 const tilt=n=>min(.236,max(-.236,n*.023));
 let reached=false,wave=0;
 s.action('Make waves',()=>{wave=1;api.sound('water')},true);
 s.tick((t,dt)=>{
  const p=ease(min(1,t/1.72));
  wave=max(0,wave-dt*.7);
  const wobble=(s.reduced?0:.016)+wave*.067;
  deck.rotation.z=-tilt(mx)*p+sin(t*3.6)*wobble;
  deck.rotation.x=tilt(mz)*p+sin(t*4.7)*wobble;
  deck.position.y=.42-max(0,min(1,(load-lift)/max(1,load)*4))*p*.426+wobble*sin(t*3.8);
  deck.position.x=sin(t*1.7)*.34*p;
  if(!reached&&p===1){
   reached=true;
   if(ok)finish('Balanced! Your crew can sail.',7);
   else{s.tell(message);api.sound('water')}
  }
 });
 board.cells.forEach((p,i)=>{
  if(p?.k==='Penguin')s.tap(pieces[i],()=>{
   wave=.5;api.sound('fetch');s.burst(...waypoint(i,1));
  },'Wave to penguin '+(i+1));
 });
}

function decorate({s,id,api,board,deck,objects,pieces,extras,finish}){
 const missing=designCheck(id,board);
 s.note(missing||'Your design is ready to try!');
 const clear=i=>{if(!missing)finish({aquarium:'Your fish explored their new reef!',
  home:'A happy puppy in a cozy house!',treehouse:'Up the ladder and down the slide!'}[id],i)};
 if(id==='aquarium'){
  s.tell('Tap a square to drop food. Watch your fish swim.');
  let food=null;
  const swimmers=board.cells.flatMap((p,i)=>p?.k==='Fish'?[i]:[]);
  const morsel=s.ball(deck,0,0,0,.091,.091,.091,rose);morsel.visible=false;
  objects.forEach((o,i)=>s.tap(o,()=>{
   if(!swimmers.length)return;
   food=i;api.sound('water');
   morsel.visible=true;morsel.position.set(...waypoint(i,1.55));
  },'Drop fish food at '+(i+1)));
  const fish=swimmers.map(i=>{
   const f=extras[i];deck.attach(f);
   f.rotation.set(0,0,0);return f;
  });
  s.tick((t,dt)=>{
   if(food!==null)morsel.position.y=max(.82,morsel.position.y-dt);
   fish.forEach((f,j)=>{
    const chase=food!==null;
    const [x,z]=chase?center(food):[sin(t*.72+j*2.57)*1.89,cos(t*.83+j*1.39)*1.31];
    const dx=x-f.position.x,dz=z-f.position.z,d=Math.hypot(dx,dz);
    const q=min(1,dt*(chase?2.3:1.33)/max(.001,d));
    f.position.x+=q*dx;f.position.z+=q*dz;
    f.position.y=.826+.094*sin(t*3+j);
    if(d>.04)f.rotation.y=Math.atan2(-dz,dx);
    f.rotation.z=.13*sin(t*5+j);
    if(chase&&d<.23&&morsel.position.y<.96){
     api.sound('feed');morsel.visible=false;
     clear(food);food=null;
    }
   });
  });
 }else if(id==='home'){
  s.tell('Tap the bowl, bed or ball to call your puppy.');
  const dog=s.pet(deck,0,.09,1.38,.57);
  const played=new Set(),calls=[];
  let goal=-1,bounce=0;
  objects.forEach((o,i)=>s.tap(o,()=>{
   if(board.cells[i]?.k==='Lamp'){
    api.sound('tap');s.burst(...waypoint(i,1.4));return;
   }
   if(calls.length<8&&calls.at(-1)!==i)calls.push(i);
  },'Call puppy to '+(board.cells[i]?.k||'square')+' '+(i+1)));
  s.tick((t,dt)=>{
   if(calls.length&&(goal<0||bounce>.21)){
    if(board.cells[goal]?.k==='Ball')pieces[goal].position.y=.067;
    dog.rotation.x=0;goal=calls.shift();bounce=0;api.sound('step');
   }
   if(goal<0)return;
   const i=goal,[x,z]=center(i),k=board.cells[i]?.k;
   const dx=x-dog.position.x,dz=z-dog.position.z+(k==='Bowl'||k==='Ball'?.396:0);
   const d=Math.hypot(dx,dz),q=min(1,dt*2.6/max(.001,d));
   dog.position.x+=q*dx;dog.position.z+=q*dz;
   dog.position.y=.098+(k==='Bed'?max(0,1-d)*.394:0)+(d>.02?Math.abs(sin(t*11))*.085:0);
   if(d>.02){dog.rotation.y=Math.atan2(dx,dz);return}
   if(!bounce){
    if(k){
     api.sound(k==='Bowl'?'feed':k==='Ball'?'fetch':'tap');played.add(k);
     if(played.size>=3)clear(i);
     else if(!missing)s.note('Try each toy • '+played.size+' of 3');
    }
   }
   bounce+=dt;
   if(k==='Ball')pieces[i].position.y=.067+Math.abs(sin(bounce*5))*.61;
   if(k==='Bowl')dog.rotation.x=sin(bounce*6)*.16;
   else dog.rotation.x=0;
  });
 }else{
  s.tell('Tap the ladder to climb. Then slide down!');
  const climber=s.person(deck,0,.09,1.56,'coral',.389,'walk');
  let ride=null;
  objects.forEach((o,i)=>s.tap(o,()=>{
   if(ride)return;
   if(board.cells[i]?.k!=='Ladder'){s.note('Start at the ladder.');return}
   let tower,slide;
   for(let d=0;d<4;d++){
    const j=next(i,d);
    if(board.cells[j]?.k!=='Lookout')continue;
    const k=directions.map((_,r)=>next(j,r)).find(n=>board.cells[n]?.k==='Slide');
    if(k!==undefined){tower=j;slide=k;break}
   }
   if(!tower){s.note('Put a lookout beside this ladder and a slide beside that lookout.');return}
   // Turn the selected pair toward their shared landing just for the ride.
   const [xx,zz]=center(tower);
   const ends=(idx)=>{
    const [x,z]=center(idx);
    pieces[idx].rotation.y=Math.atan2(x-xx,z-zz);
    return [[x+.39*(x-xx),.123,z+.39*(z-zz)],[x-.46*(x-xx),.855,z-.46*(z-zz)]];
   };
   const [a,b]=ends(i),[c,d]=ends(slide);
   ride={points:[a,b,[xx,.81,zz],d,c],slide,t:0};api.sound('step');
  },'Try '+(board.cells[i]?.k||'square')+' '+(i+1)));
  s.tick((t,dt)=>{
   if(!ride)return;
   ride.t=min(4,ride.t+dt*(ride.t<1?.998:ride.t<3?1.8:2.23));
   const j=min(3,Math.floor(ride.t)),a=ride.points[j],b=ride.points[j+1],q=ride.t-j;
   climber.position.set(...a.map((v,k)=>v+(b[k]-v)*q));
   climber.rotation.y=Math.atan2(b[0]-a[0],b[2]-a[2]);
   if(ride.t===4){clear(ride.slide);ride=null}
  });
 }
}
