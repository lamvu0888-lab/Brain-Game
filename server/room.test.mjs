import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {WebSocket} from 'ws';
import {rooms} from './index.mjs';
test('isolated, temporary, bounded and host-controlled group play', {timeout:7000},async t=>{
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
 const lock=read(host,'lock');host.write({type:'lock',lock:true});await lock;await connect(code,'unavailable');
 const unlock=read(host,'lock');host.write({type:'lock',lock:false});await unlock;
 for(let i=2;i<8;i++)assert.equal((await connect(code))[1].slot,i);
 await connect(code,'unavailable');const closed=once(friend,'close');host.close();await closed;
 await connect(code,'unavailable');
});
