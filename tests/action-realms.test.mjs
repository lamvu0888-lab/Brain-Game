import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Group, Vector3} from 'three';
import {actions,playAction} from '../world/action-realms.js';
import {petGames,playPetGame} from '../world/pet-realms.js';

// Drive the same tap, drop and animation callbacks used by the WebGL stage.
// The browser test covers projection. These checks run without GPU or timing jitter.
function harness(id,{reduced=false,state={}}={}){
 const buttons=new Map(),tap=new Map(),drop=new Map(),wins=[],sounds=[];
 let redraw,clock,ticks,saves=0;
 function group(p,x=0,y=0,z=0){
  const o=new Group();o.position.set(x,y,z);if(p)p.add(o);return o;
 }
 const s={group,label(){},ball:group,box:group,rod:group,ring:group,cyl:group,person:group,pet:group,blob:group,
  reduced,burst(){},theme(){},view(){},feedback(){},tell(line){s.prompt=line},note(line){s.score=line},
  action(label,fn,_,disabled){const b={disabled,fn};buttons.set(label,b);return b},
  draw(fn){redraw=fn;clock=0;ticks=[];buttons.clear();tap.clear();drop.clear();fn(s)},
  refresh(){s.draw(redraw)},tick(fn){ticks.push(fn)},
  tap(o,fn,label){tap.set(label,{o,fn});return o},drag(o,fn,move){drop.set(o,{fn,move})}
 };
 const api={state,save(){saves++},win(key){wins.push(key)},sound(k){sounds.push(k)},home(){},exit(){}};
 if(petGames.some(g=>g.id===id))playPetGame(s,id,api);
 else playAction(s,id,api);
 function step(duration=1.4){
  for(let i=0;i<Math.round(duration*50);i++){
   clock+=.02;
   for(const tick of ticks)tick(clock,.02);
  }
 }
 function click(label,x=0,z=0){
  const b=buttons.get(label);
  if(b){if(!b.disabled)b.fn();return}
  const t=tap.get(label);
  assert.ok(t,'Target '+label+' not present in '+id);
  t.fn(new Vector3(x,0,z),t.o);
 }
 function drag(label,x=0,z=0){
  const d=Array.from(drop.values())[0];
  assert.ok(d,'Expected a drag source for '+id);
  const q=new Vector3(x,0,z);d.move?.(q);d.fn(tap.get(label)?.o||null,q);
 }
 return {s,step,click,drag,tap,wins,buttons,sounds,
  complete(n=1){
   step(5);
   assert.deepEqual(wins,Array(n).fill(id));assert.equal(saves,n);
   assert.ok(buttons.has('Play again'));assert.ok(buttons.has('More games'));
  }};
}

test('Action list has unique playable IDs and rejects unknown games',()=>{
 assert.equal(actions.length,10);
 assert.equal(new Set(actions.map(a=>a.id)).size,actions.length);
 for(const {id,title,description,place} of actions){
  assert.ok(title&&description&&place);const h=harness(id);
  assert.ok(h.s.prompt&&h.s.score&&h.buttons.has('More games'));
 }
 assert.throws(()=>harness('constructor'),/Unknown sport/);
});

test('Bowling clears pin chains, ignores duplicate taps and survives redraw',()=>{
 const h=harness('bowl');
 h.click('Pin 1');h.click('Pin 1');h.step(.3);
 h.s.refresh();assert.match(h.s.score,/10 left/);
 h.drag('Pin 1');h.step(2);assert.match(h.s.score,/Rack 2 of 3/);
 h.click('Pin 10');h.step();assert.match(h.s.score,/9 left/);
 h.click('Pin 1');h.step(2);h.click('Pin 1');h.step(2);
 h.complete();
});

test('Hoops needs three different baskets. Each replay saves once',()=>{
 const state={hoops:9};
 const h=harness('hoops',{state});
 for(let n=1;n<=2;n++){
  h.drag('');h.step();h.drag('Left hoop');h.step();h.click('Left hoop');h.step();
  assert.match(h.s.score,/1 of 3/);
  h.s.refresh();h.click('Right hoop');h.step();h.click('Middle hoop');
  h.complete(n);
  assert.equal(state.hoops,9+n);
  h.click('Play again');
 }
});

test('Golf cannot tunnel through the pond. A bank route reaches the flag',()=>{
 const h=harness('putt');
 h.click('Putt to the flag');h.step();assert.match(h.s.score,/pond/);
 h.click('Start over');h.drag('',-2,-1.95);h.step();
 h.click('Putt to the flag');h.complete();
});

test('Skateboard tricks require the gold edges and three different tricks',()=>{
 const h=harness('skate');
 h.click('Spin');assert.match(h.s.score,/gold/);
 h.step(1);h.click('Spin');h.step(1.12);assert.equal(h.buttons.get('Spin').disabled,true);
 h.s.refresh();h.step(1);h.click('Flip');h.step(1.12);
 h.s.refresh();h.step(1);h.click('Kickflip');h.complete();
});

for(const [id,moves] of [
 ['hurdle',['Jump','Slide','Jump','Slide','Jump','Jump','Jump','Slide']],
 ['snow',['Left','Right','Middle','Right','Left','Middle','Left','Right']],
 ['glide',['Middle','High','Middle','Low','Middle','High','High','Low','Middle']]
]){
 test(id+' supports both free scrolling and one move per obstacle',()=>{
  for(const reduced of [false,true]){
   const h=harness(id,{reduced});
   h.step(3);assert.match(h.s.score,/start/);
   for(const move of moves){h.click(move);h.step(reduced?1.2:1.98)}
   h.complete();assert.equal(h.sounds.filter(k=>k==='collect').length,moves.length);
  }
 });
}

test('A jump to a distant stone fails. Neighbors lead to the puppy',()=>{
 const h=harness('lava');
 h.click('Rock 12');h.step();assert.match(h.s.score,/Too far/);
 for(const n of [2,3,4,8,10,11,12]){h.click('Rock '+n);h.step()}
 h.complete();
});

test('A splash counts once per balloon even across reorientation',()=>{
 const h=harness('balloons');
 for(let i=1;i<=8;i++){
  h.click('Balloon '+i);h.step();if(i<8){h.s.refresh();h.click('Balloon '+i)}
 }
 h.complete();
});

test('Reef nets open by tap or dragging and stay open after refresh',()=>{
 const h=harness('dive');
 h.drag('Fish 2');h.step();h.s.refresh();h.click('Fish 2');h.step();
 assert.match(h.s.score,/1 of 5/);
 for(const n of [1,3,4,5]){h.click('Fish '+n);h.step()}
 h.complete();
});


test('The agility course rejects skipped obstacles and supports tapping an assisted route',()=>{
 const h=harness('agility');
 h.click('Hurdle');assert.match(h.s.score,/gold arrow/);
 for(const label of ['Hoop','Go, pup!','Weave poles','Hurdle']){h.click(label);h.step(3)}
 h.complete();
});

test('Spa tools only work in sequence. Drag and tap both groom the puppy',()=>{
 const h=harness('puppyspa');
 h.click('Brush');assert.match(h.s.score,/sponge/);
 h.drag('Puppy');h.step(2);h.s.refresh();
 for(const label of ['Shower','Brush','Purple bow']){h.click(label);h.step(2)}
 h.complete();
});

test('Sniff and seek shows the correct pot, including after multiple swaps',()=>{
 const h=harness('scent');
 for(let i=0;i<3;i++){
  h.click('Hide bone');h.step(4);
  h.click('Sniff');h.step(2);assert.match(h.s.score,/sniffing/);
  for(let j=1;j<=3;j++){
   h.click('Flowerpot '+j);h.step(2.1);
   if(h.wins.length||h.s.score.includes('Hide the bone'))break;
  }
 }
 h.complete();
});

test('Dance teacher demonstrates sequences and helps correct a mistake',()=>{
 const h=harness('petschool');
 h.step(4);h.click('Spin');h.step();assert.match(h.s.score,/hop/);
 for(const moves of [['Hop','Spin'],['Bow','Hop','Bow'],['Spin','Bow','Hop','Spin']]){
  h.step(6);
  for(const word of moves){h.click(word);h.step()}
 }
 h.complete();
});

test('Rescue bridges need to connect both ends before puppy can cross',()=>{
 const h=harness('rescuepaws');
 h.click('Cross');h.step();assert.match(h.s.score,/bouncing/);
 for(const taps of [[1,0,1],[2,0,0,1,0],[1,1,0,3,1]]){
  for(let i=0;i<taps.length;i++)for(let j=0;j<taps[i];j++){h.click('Bridge '+(i+1));h.step(.4)}
  h.s.refresh();h.click('Send puppy');h.step(3);
 }
 h.complete();
});
