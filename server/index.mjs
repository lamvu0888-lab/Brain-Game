import {createServer} from 'node:http';
import {randomInt} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {WebSocketServer} from 'ws';

// The room protocol never accepts display names, user text, profile IDs, scores or saved games.
const alphabet='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const makeCode=()=>Array.from({length:8},()=>alphabet[randomInt(alphabet.length)]).join('');
const games=['stars','relay','fireflies','dance','tag','pairs'];
const spots=[[-9,1],[-10,-6],[0,-6],[10,-6],[9,1],[-6,14],[2,9],[-4,6],[5,5]];
export function rooms(dev=false){
 const http=createServer((req,res)=>{
   res.writeHead(req.url==='/healthz'?200:404,{'Content-Type':'text/plain','Cache-Control':'no-store'});
   res.end(req.url==='/healthz'?'ready':'');
 });
 const map=new Map();
 const ws=new WebSocketServer({noServer:true,maxPayload:380,perMessageDeflate:false});
 const allowed=new Set(['https://lamvu0888-lab.github.io']);
 http.on('upgrade',(req,socket,head)=>{
   const origin=req.headers.origin||'';
   if(req.url!=='/play'||ws.clients.size>=240||!(allowed.has(origin)||dev&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)))return socket.destroy();
   ws.handleUpgrade(req,socket,head,c=>ws.emit('connection',c));
 });
 const send=(c,o)=>{if(c.readyState===1&&c.bufferedAmount<32768)c.send(JSON.stringify(o))};
 function cast(r,o){for(const c of r.members)send(c,o)}
 function game(r){
   cast(r,{type:'board',game:r.game,left:r.left,order:r.order,round:r.round,it:r.it,previous:r.previous});
 }
 function start(r,g){
   r.game=g;r.left=spots.map((_,i)=>i);r.order=[...r.left];
   for(let i=r.order.length-1;i>0;i--){const j=randomInt(i+1);[r.order[j],r.order[i]]=[r.order[i],r.order[j]]}
   r.it=0;r.previous=-1;r.next=0;r.round++;game(r)
 }
 ws.on('connection',c=>{
   let r,last=Date.now(),rate=0,signal=0;
   c.alive=true;c.on('error',()=>{});c.on('pong',()=>c.alive=true);
   let timeout=setTimeout(()=>c.close(1008),9000);
   c.on('message',(data,binary)=>{
     let m;try{m=JSON.parse(data)}catch{return c.close(1008)}
     const now=Date.now();
     if(now-last>1000){last=now;rate=0}
     if(binary||++rate>25||!m||typeof m!=='object')return c.close(1008);
     if(!r){
       if(m.type==='create'){
         let code;do{code=makeCode()}while(map.has(code));
         r={code,members:new Set(),host:c,round:0,dirty:false};
         map.set(code,r);start(r,'stars');
       }else if(m.type==='join'&&typeof m.code==='string')r=map.get(m.code);
       if(!r||r.members.size>=8||r.locked){
         r=null;send(c,{type:'unavailable'});return c.close(1000)
       }
       clearTimeout(timeout);
       c.slot=0;while([...r.members].some(v=>v.slot===c.slot))c.slot++;
       c.pose=[c.slot,0,7.25,3.14,false];
       r.members.add(c);r.dirty=true;
       send(c,{type:'hello',slot:c.slot,code:r.code,spots});game(r);
       return;
     }
     const players=()=>[...r.members].filter(v=>v.pose[4]&&v!==c);
     const near=other=>Math.hypot(c.pose[1]-other.pose[1],c.pose[2]-other.pose[2])<1.65;
     if(m.type==='pose'){
       const {x,z,a}=m;
       if(![x,z,a].every(Number.isFinite)||Math.abs(x)>17||z< -10||z>15.6)return;
       c.pose=[c.slot,Math.round(x*100)/100,Math.round(z*100)/100,Math.round((a%6.283)*100)/100,m.here===true];
       r.dirty=true;
       if(r.game==='tag'&&r.left.length&&now>=r.next&&c.pose[4]){
         const other=players().find(v=>near(v)&&(v.slot===r.it||c.slot===r.it));
         if(other){r.it=r.it===c.slot?other.slot:c.slot;r.left.pop();r.next=now+3200;game(r)}
       }
     }else if(!['tag','dance'].includes(r.game)&&m.type==='take'&&m.round===r.round&&r.left.includes(m.i)&&c.pose[4]){
       const i=m.i,[x,z]=spots[i];
       if(Math.hypot(c.pose[1]-x,c.pose[2]-z)>1.65)return;
       if(r.game==='pairs'&&!players().some(v=>Math.hypot(v.pose[1]-x,v.pose[2]-z)<1.65))return;
       if(r.game==='relay'&&i!==r.order[spots.length-r.left.length])return;
       r.left.splice(r.left.indexOf(i),1);game(r);
     }else if(m.type==='signal'&&['wave','heart','here','dance','yes'].includes(m.key)&&now-signal>1500){
       signal=now;cast(r,{type:'signal',slot:c.slot,key:m.key});
       if(r.game==='dance'&&r.left.length&&c.slot!==r.previous&&c.pose[4]){
         const cue=['wave','heart','here','dance','yes'][r.order[spots.length-r.left.length]%5];
         if(cue===m.key){r.previous=c.slot;r.left.pop();game(r)}
       }
     }else if(c===r.host&&m.type==='game'&&games.includes(m.game)&&now-(r.changed||0)>1200){
       r.changed=now;start(r,m.game);
     }else if(c===r.host&&m.type==='lock'){
       r.locked=m.lock===true;cast(r,{type:'lock',locked:r.locked})
     }
   });
   c.on('close',()=>{
     clearTimeout(timeout);
     if(!r)return;
     r.members.delete(c);r.dirty=true;
     if(r.it===c.slot){r.it=0;game(r)}
     if(c===r.host){
       map.delete(r.code);
       // Some proxies delay the WebSocket close event until their timeout.
       // Notify the game so guests can return to solo play immediately.
       for(const other of r.members){
         send(other,{type:'unavailable'});
         other.close(1000)
       }
     }
   });
 });
 const sync=setInterval(()=>{for(const r of map.values())if(r.dirty){
   r.dirty=false;cast(r,{type:'poses',players:[...r.members].map(c=>c.pose)})
 }},130);
 const ping=setInterval(()=>{for(const c of ws.clients){if(!c.alive)c.terminate();else{c.alive=false;c.ping()}}},30000);
 http.on('close',()=>{clearInterval(sync);clearInterval(ping);ws.close()});
 return http
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 rooms(process.env.LOCAL==='1').listen(Number(process.env.PORT||8080),'0.0.0.0');
