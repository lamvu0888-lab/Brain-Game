import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {WebSocket} from 'ws';
import {rooms} from './index.mjs';
test('isolated, temporary, bounded and host-controlled group play', {timeout:15000},async t=>{
 const srv=rooms();srv.listen(0,'127.0.0.1');await once(srv,'listening');
 const clients=[],url='ws://127.0.0.1:'+srv.address().port+'/play';
 t.after(()=>{clients.forEach(c=>c.terminate());srv.close()});
 const bad=new WebSocket(url,{origin:'https://other.example'});await once(bad,'error');
 function read(c,type,ok=()=>true){
  return new Promise(resolve=>{function msg(data){const m=JSON.parse(data);if(m.type===type&&ok(m)){c.off('message',msg);resolve(m)}} c.on('message',msg)})
 }
 async function connect(code,type='hello'){
   const c=new WebSocket(url,{origin:'https://lamvu0888-lab.github.io'});
   clients.push(c);await once(c,'open');
   c.write=m=>c.send(JSON.stringify(m));const ack=read(c,type);
   c.write(code?{type:'join',code}:{type:'create'});
   return [c,await ack]
 }
 const [host,{code,spots}]=await connect(), [friend,f]=await connect(code);assert.equal(f.slot,1);
 await connect('INVALID','unavailable');
 const a=read(host,'poses',p=>p.players[1]?.[4]);
 friend.write({type:'pose',x:0,z:0,a:0,here:true,name:'PRIVATE'});
 assert.ok(!JSON.stringify(await a).includes('PRIVATE'));
 const signal=read(friend,'signal');host.write({type:'signal',key:'wave'});assert.equal((await signal).key,'wave');
 const reset=read(friend,'board');host.write({type:'game',game:'relay'});
 const b=await reset;assert.equal(b.game,'relay');friend.write({type:'game',game:'stars'});
 friend.write({type:'take',i:b.order[0],round:2});
 for(const [n,i] of b.order.entries()){
   const next=read(host,'board');
   const [x,z]=spots[i];friend.write({type:'pose',x,z,a:1,here:true});
   friend.write({type:'take',i,round:2});
   const board=await next;assert.equal(board.game,'relay');assert.equal(board.left.length,spots.length-n-1);
 }
 async function begin(game){
   await new Promise(r=>setTimeout(r,1650));
   const next=read(host,'board',m=>m.game===game);host.write({type:'game',game});return next
 }
 const duet=await begin('dance');
 host.write({type:'pose',x:1,z:5,a:0,here:true});
 const cues=['wave','heart','here','dance','yes'];
 const first=read(host,'board',m=>m.left.length===8);
 host.write({type:'signal',key:cues[duet.order[0]%5]});
 assert.equal((await first).previous,0);
 const second=read(host,'board',m=>m.left.length===7);
 friend.write({type:'signal',key:cues[duet.order[1]%5]});
 assert.equal((await second).previous,1);
 await begin('tag');
 const tagged=read(host,'board',m=>m.it===1);
 friend.write({type:'pose',x:1,z:5,a:0,here:true});
 assert.equal((await tagged).left.length,8);
 const pairs=await begin('pairs');
 const found=read(host,'board',m=>m.left.length===8);
 for(const c of [host,friend])c.write({type:'pose',x:spots[0][0],z:spots[0][1],a:0,here:true});
 await new Promise(r=>setTimeout(r,120));
 host.write({type:'take',i:0,round:pairs.round});
 assert.ok(!(await found).left.includes(0));
 const lock=read(host,'lock');host.write({type:'lock',lock:true});await lock;await connect(code,'unavailable');
 const unlock=read(host,'lock');host.write({type:'lock',lock:false});await unlock;
 for(let i=2;i<8;i++)assert.equal((await connect(code))[1].slot,i);
 await connect(code,'unavailable');const closed=once(friend,'close'),ended=read(friend,'unavailable');
 host.close();await ended;await closed;
 await connect(code,'unavailable');
});
