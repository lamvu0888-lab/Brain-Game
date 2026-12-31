import * as T from 'three';
import {explorer} from './actors.js';
import {dispose,spot} from './render.js';
import {sheet,button,box,notify,text,field,modal} from './ui.js';
const names=['Robin','Otter','Bunny','Owl','Puffin','Fox','Tiger','Koala'];
const games={stars:'Star hunt',relay:'Flag relay',fireflies:'Firefly search',dance:'Copy my dance',tag:'Team tag',pairs:'Buddy hunt'};
const gestures={wave:'Hello!',here:'Over here!',heart:'Thank you!',yes:'Great job!',dance:'Dance!'};
const poses={wave:'wave',here:'wave',heart:'happy',yes:'happy',dance:'happy'};
const palette=['teal','plum','coral'];
function nameplate(name){
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=78;
 const c=canvas.getContext('2d');
 c.fillStyle='#1b5059';c.beginPath();c.roundRect(1,1,254,76,38);c.fill();
 c.font='800 46px BQ,sans-serif';c.textAlign='center';c.fillStyle='#fff6ce';c.fillText(name,128,54);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const label=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,toneMapped:false}));
 label.scale.set(1.03,.316,1);label.position.y=2.16;
 return label
}
function token(i){
 const g=new T.Group(),path=new T.Shape();
 for(let n=0;n<=10;n++){
   const a=n*Math.PI/5,r=n%2?.18:.36;path[n?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a))
 }
 const star=new T.Mesh(new T.ExtrudeGeometry(path,{depth:.09,bevelSegments:2,bevelThickness:.035,bevelSize:.036}),new T.MeshStandardMaterial({color:0xffdc45,emissive:0xffb320,emissiveIntensity:.63}));
 const ring=new T.Mesh(new T.TorusGeometry(.54,.031,6,22),new T.MeshBasicMaterial({color:0xfff3ad}));
 ring.rotation.x=Math.PI/2;ring.position.y=.05;g.add(star,ring);
 g.userData.action='team:'+i;
 const flag=new T.Mesh(new T.BoxGeometry(.53,.32,.055),new T.MeshStandardMaterial({color:0xee4330}));
 const pole=new T.Mesh(new T.CylinderGeometry(.032,.032,1.49,8),new T.MeshStandardMaterial({color:0xffebce}));
 flag.position.set(.28,1.31,0);pole.position.y=.79;g.add(flag,pole);
 return {g,star,ring,flag,pole}
}
export function together({town,read,move,pose,travel,sound},back){
 const crew=new Map(),root=new T.Group();town.add(root);
 let socket,hello,board,tokens=[],locked=false,wait,readyFor=0,lastSent=0,people=0,timeout,menuOpen=false;
 const local=['127.0.0.1','localhost'].includes(location.hostname);
 const server=local?'ws://127.0.0.1:8855/play':'wss://brain-quest-together.onrender.com/play';
 const ready=()=>!!hello;
 const send=o=>{if(socket?.readyState===1)socket.send(JSON.stringify(o))};
 const visible=()=>menuOpen&&sheet.open&&box.querySelector('#team-marker');
 function cue(){return Object.keys(gestures)[board.order[9-board.left.length]%5]}
 function instruction(){
   if(!board)return '';
   if(!board.left.length)return 'Team complete!';
   switch(board.game){
    case 'dance':return hello.slot===board.previous?'Friend’s turn':gestures[cue()];
    case 'pairs':return 'Meet at a star';
    case 'relay':return 'Follow the flag';
    case 'stars':return 'Gather gold stars';
    case 'tag':return board.it===hello.slot?'You’re it!':names[board.it]+' is it!';
    default:return 'Search nearby';
   }
 }
 function refresh(){document.dispatchEvent(new Event('bq-team'))}
 function close(){
   clearTimeout(timeout);clearInterval(wait);socket?.close();socket=hello=board=null;locked=false;lastSent=0;
   for(const x of crew.values())dispose(x.o);
   crew.clear();for(const x of tokens)dispose(x.g);tokens=[];people=0;
   refresh()
 }
 function panel(title){
   modal(title);menuOpen=true;
   const el=document.createElement('span');el.id='team-marker';el.hidden=true;box.append(el);
 }
 function menu(){
   if(socket&&!hello)return connecting();
   if(!hello){
     panel('Private play');
     text('Play together in Sunbeam Village with up to eight explorers. A grown-up can make or join a private room.');
     text('Only share your code with people you know. Anyone who has the code can enter until the host locks it.');
     button('Grown-ups · Set up play',consent,box,'primary');button('‹  Quest phone',back);return;
   }
   panel('Friends · '+names[hello.slot]);
   const host=hello.slot===0;
   if(host){
     const code=document.createElement('strong');code.className='roomCode';code.textContent=hello.code;box.append(code);
     text('Share only with friends you know. Leaving ends this room for everyone.');
     button(locked?'Unlock room':'Lock room',()=>send({type:'lock',lock:!locked}))
   }
   const roster=document.createElement('b');roster.id='roster';box.append(roster);rosterLabel();
   button('Play '+(games[board?.game]||'together'),()=>{
    sheet.close();if(read().area!=='town')travel('town');refresh()
   },box,'primary');
   if(board?.left.length){
    if(board.game==='dance')text('Take turns. Match the cue with a signal below. Now · '+instruction());
    else if(board.game==='tag')text('Run up to a friend to pass the tag. There is a three-second head start. '+instruction());
    else {
     if(board.game==='pairs')text('Stand at the same star as a friend to collect it.');
     button('Guide me to a find',()=>guide())
    }
   }
   const row=document.createElement('div');row.className='teamButtons';box.append(row);
   for(const [key,name] of Object.entries(gestures))button(name,()=>{sheet.close();send({type:'signal',key});pose(poses[key])},row);
   if(host){
    text('Start a fresh round for everyone');
    for(const [game,title] of Object.entries(games))button(title,()=>{send({type:'game',game});sheet.close()},box)
   }
   button(host?'End room':'Leave room',()=>{close();back()});
 }
 function rosterLabel(){
   const r=box.querySelector('#roster');
   if(r&&hello)r.textContent=people+' / 8 · '+[hello.slot,...crew.keys()].map(i=>names[i]).join(', ')
 }
 function consent(){
   panel('Grown-up permission');
   text('Online play sends a temporary alias, location in the game and fixed signals to our room service. The host can lock or end the room. No typing to others, trading or profile sharing.');
   text('The service receives network connection information. Scores and schoolwork stay on this device. Rooms end when the host leaves.');
   const code=field('Room code','');code.maxLength=8;code.autocomplete='off';code.autocapitalize='characters';code.placeholder='8 letters or digits';
   const x=6+Math.floor(Math.random()*6),y=4+Math.floor(Math.random()*6);
   const gate=field('Grown-up · '+x+' × '+y+' =','');gate.inputMode='numeric';gate.maxLength=3;
   const err=document.createElement('span');err.role='alert';box.append(err);
   const go=join=>{
     if(Number(gate.value)!==x*y){err.textContent='Ask a grown-up to help you.';return}
     const room=code.value.trim().toUpperCase();
     if(join&&!/^[A-Z2-9]{8}$/.test(room)){err.textContent='Check the eight characters.';return}
     connect(join?room:'')
   };
   button('Allow & join with code',()=>go(true),box,'primary');
   button('Allow & create room',()=>go(false));
   button('Cancel',menu)
 }
 function connecting(){
   panel('Opening your room');
   text('The free server may take a minute to wake up. You can keep exploring.');
   button('Keep exploring',()=>sheet.close());button('Cancel connection',()=>{close();back()})
 }
 function failed(line){
   const show=visible();close();
   if(show){panel('Room closed');text(line);button('Try again',consent);button('Solo play',back)}
   else notify(line,5000)
 }
 function connect(code){
   close();connecting();let ws;
   try{ws=socket=new WebSocket(server)}catch{return failed('Online play is unavailable. Try again later.')}
   const active=()=>ws===socket;
   timeout=setTimeout(()=>{if(active())failed('Connection took too long. Please try again.')},80000);
   ws.onopen=()=>{if(active())send(code?{type:'join',code}:{type:'create'})};
   ws.onclose=()=>{if(active())failed(hello?'Your room ended. You can keep playing solo.':'Could not connect. Check your internet and try again.')};
   ws.onmessage=e=>{
    if(!active())return;
    const m=JSON.parse(e.data);
    if(m.type==='unavailable')return failed('Check the code. This room may be full, locked or closed.');
    if(m.type==='hello'){
     clearTimeout(timeout);hello=m;people=1;
     tokens=m.spots.map(([x,z],i)=>{const a=token(i);a.g.position.set(x,0,z);a.g.visible=false;root.add(a.g);return a});
     wait=setInterval(update,165);update();
     if(visible())menu();else notify('Connected! Open Friends to play.');
     refresh()
    }
    if(!hello)return;
    if(m.type==='board'){
     const old=board;board=m;
     if(old&&old.left.length>m.left.length){
       sound.play(m.left.length?'collect':'success');
       if(!m.left.length){pose('happy');notify('You finished all nine together!',4000)}
       else if(m.game==='tag'||m.game==='dance')notify(instruction())
     }
     if(visible())menu();
     refresh()
    }
    if(m.type==='lock'){locked=m.locked;if(visible())menu()}
    if(m.type==='poses'){
     people=m.players.length;
     const ids=new Set(m.players.map(a=>a[0]));
     for(const [i,x] of crew)if(!ids.has(i)){dispose(x.o);crew.delete(i)}
     for(const [i,x,z,a,here] of m.players){
       if(i===hello.slot)continue;
       if(!crew.has(i)){
         const o=explorer(palette[i%3]);o.add(spot(.75),nameplate(names[i]));o.position.set(x,0,z);root.add(o);
         o.userData.action='team:friend';crew.set(i,{o,until:0})
       }
       const peer=crew.get(i);Object.assign(peer,{x,z,a});peer.o.visible=here;
     }
     rosterLabel()
    }
    if(m.type==='signal'){
     notify(names[m.slot]+' · '+gestures[m.key]);
     const member=crew.get(m.slot);
     if(member){member.anim=poses[m.key];member.until=performance.now()+2050}
    }
   }
 }
 function update(){
   if(!hello)return;
   const {area,hero,pos,mode,embedded}=read(),here=!document.hidden&&area==='town'&&!embedded&&mode==='explore';
   const event={type:'pose',x:here?pos.x:0,z:here?pos.z:0,a:hero.rotation.y,here};
   const key=JSON.stringify(event);
   if(lastSent!==key){send(event);lastSent=key}
   if(!here||!board||!board.left.length||board.game==="dance"||board.game==="tag"||performance.now()<readyFor)return;
   const i=live().find(i=>distance(i)<1.17);
   if(i!=null){send({type:'take',i,round:board.round});readyFor=performance.now()+400}
 }
 function distance(i){const {pos}=read();return Math.hypot(pos.x-hello.spots[i][0],pos.z-hello.spots[i][1])}
 function live(){if(['tag','dance'].includes(board.game))return [];return board.game==='relay'&&board.left.length?[board.order[9-board.left.length]]:board.left}
 function guide(i){
   if(i==='friend'||!board)return menu();
   if(!board.left.length)return menu();
   sheet.close();if(read().area!=='town')travel('town');
   const id=i==null?live().slice().sort((a,b)=>distance(a)-distance(b))[0]:Number(i);
   if(!live().includes(id))return;
   const [x,z]=hello.spots[id];move({x,z},update)
 }
 function hud(){
   if(!board)return;
   document.getElementById('progress').textContent=games[board.game]+' · '+(9-board.left.length)+'/9';
   document.getElementById('goal').textContent=instruction();
 }
 function tick(t,dt){
   if(!hello||!board)return;
   const group=live(),fire=board.game==='fireflies';
   tokens.forEach(({g,star,ring,flag,pole},i)=>{
     g.visible=group.includes(i)&&(!fire||distance(i)<4.8);
     if(!g.visible)return;
     flag.visible=pole.visible=board.game==='relay';star.visible=!flag.visible;
     star.position.y=1+.18*Math.sin(2*t+i);
     star.rotation.y=t*1.5;star.material.color.setHex(fire?0x5aff9c:board.game==='relay'?0xff6035:0xffda42);
     star.scale.setScalar(fire?.67:1);ring.visible=!fire
   });
   for(const {o,x,z,a,anim,until} of crew.values()){
     if(!o.visible)continue;
     const {pos}=read(),overlap=Math.hypot(x-pos.x,z-pos.z)<.79;
     const dx=x-o.position.x+(overlap?.88:0),dz=z-o.position.z,step=Math.min(1,dt*9);
     o.position.x+=dx*step;o.position.z+=dz*step;
     o.rotation.y+=Math.atan2(Math.sin(a-o.rotation.y),Math.cos(a-o.rotation.y))*step;
     const v=Math.min(5,Math.hypot(dx,dz)*8);
     o.userData.tick(t,dt,v,performance.now()<until?anim:v>.2?'walk':'idle')
   }
 }
 addEventListener('pagehide',close);
 return {ready,menu,guide,tick,hud,close}
}
