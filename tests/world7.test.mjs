import test from 'node:test';
import assert from 'node:assert/strict';
import {festivalOrder,equalShare,transfer,growth,tale,checks} from '../world/rules.mjs';

test('7.0 bakery uses countable, exactly divisible orders at grades 1–5',()=>{
 for(let grade=1;grade<=5;grade++)for(let seed=0;seed<250;seed++){
  const o=festivalOrder(grade,seed);
  assert.deepEqual(o,festivalOrder(grade,seed));
  assert.ok(o.plates>=2&&o.plates<=4&&o.size>=2&&o.size<=4);
  let n=Array(o.plates).fill(0);
  for(let i=0;i<o.total;i++){
    assert.equal(equalShare(n,o),false);
    n=transfer(o,n,i%o.plates);
    assert.equal(n.reduce((a,b)=>a+b),i+1);
  }
  assert.equal(equalShare(n,o),true);
  assert.equal(o.total/o.plates,o.size);
  assert.deepEqual(transfer(o,n,0),n);
 }
});
test('moving a cookie conserves the total and invalid drops are ignored',()=>{
 const o={plates:3,size:2,total:6},n=[1,1,0];
 assert.deepEqual(transfer(o,n,2,0),[0,1,1]);
 assert.deepEqual(transfer(o,n,2,2),n);
 assert.deepEqual(transfer(o,n,0,2),n);
 assert.deepEqual(transfer(o,n,3),n);
 assert.deepEqual(transfer(o,n,-1),n);
 assert.deepEqual(n,[1,1,0]);
 assert.equal(equalShare([2,1,3],o),false);
});
test('greenhouse holds dry control constant and shows roots before shoots',()=>{
 for(let d=0;d<=7;d++)assert.deepEqual(growth(d,false),{root:false,stem:0,leaves:0});
 assert.deepEqual(growth(2,true),{root:true,stem:0,leaves:0});
 assert.ok(growth(4,true).stem>0);
 assert.equal(growth(7,true).leaves,4);
});
test('story assesses five distinct comprehension skills after the last page',()=>{
 assert.equal(tale.length,6);
 assert.equal(new Set(checks.map(c=>c.topic)).size,5);
 for(const c of checks){assert.equal(new Set(c.choices).size,3);assert.ok(c.choices[c.answer]);assert.ok(c.hint);}
});

import {lesson} from '../world/lessons.js';
function play(id,state={}){
 const app={state,grade:2,title:'',buttons:[],speech:[],results:[],attempts:[],
   say(str){app.speech.push(str)},sound(){},save(){},
   ui(title,instruction,buttons){app.title=title;app.buttons=buttons;app.instruction=instruction},
   complete(summary){app.results.push(summary)},
   attempt(good,skill){app.attempts.push([good,skill])}};
 const controls=lesson(id,app);
 return {app,...controls,button(text){
   const b=app.buttons.find(t=>t.label===String(text));
   assert.ok(b,'Missing button '+text+' at '+app.title);b.run();
 }};
}

test('7.0 bakery drag, then resume, tap and independently check the order',()=>{
 const order={plates:3,size:2,total:6};
 let l=play('bakery',{order});
 l.tap('chips');l.tap('bowl');
 const p={x:-.9,z:.55};
 l.drag('cookie',p);l.cancel();assert.deepEqual(l.app.state.counts,[0,0,0]);
 l.drag('cookie',p);l.drop('cookie',null,p);assert.deepEqual(l.app.state.counts,[1,0,0]);
 l.dispose();
 l=play('bakery',structuredClone(l.app.state));
 for(const i of [0,1,1,2,2]){l.tap('cookie');l.tap('plate:'+i)}
 assert.equal(l.app.attempts.length,0);
 l.button(5);l.button(6);l.button(2);
 assert.deepEqual(l.app.attempts,[[false,'multiplication'],[true,'multiplication'],[true,'division']]);
 assert.equal(l.app.results.length,1);
 l.dispose();
});
test('7.0 lab accepts any prediction, enforces the control and assesses explanation',()=>{
 const l=play('greenhouse');
 l.drop('seed','pot:0');l.tap('seed');l.tap('pot:1');
 l.button('Red');assert.equal(l.app.attempts.length,0);
 l.drop('water','pot:1');assert.equal(l.app.state.day,0);
 l.drop('water','pot:0');
 for(const day of [2,4,5,7]){l.button('Day '+day);l.tick(day,.5)}
 l.button('Compare');l.button('Blue');l.button('Added water');
 assert.equal(l.app.results.length,1);assert.equal(l.app.attempts.length,2);
 l.dispose();
});
test('7.0 library waits for story discoveries, narrates all pages and assesses understanding',()=>{
 const l=play('library');
 l.button('Next');l.tap('tree');assert.equal(l.app.state.page,1);
 l.tap('scrap');l.button('Next');l.tap('sun');l.button('Next');
 assert.ok(tale.every(line=>l.app.speech.includes(line)));
 assert.equal(l.app.attempts.length,0);
 l.button('Story time quiz');
 for(const q of checks)l.button(q.choices[q.answer]);
 assert.equal(l.app.results.length,1);assert.equal(l.app.attempts.length,5);
 l.dispose();
});

test('Pawprint market prevents overpayment, supports undo and checks change',()=>{
 const m=play('market');
 m.drop('coin:10','till');m.drop('coin:10','till');
 assert.deepEqual(m.app.state.paid,[10]);
 m.button('Undo');
 assert.deepEqual(m.app.state.paid,[]);
 for(const n of [10,5,1]){m.tap('coin:'+n);m.tap('till')}
 m.button(6);assert.equal(m.app.results.length,0);
 m.button(4);assert.equal(m.app.results.length,1);
 assert.deepEqual(m.app.attempts,[[false,'change'],[true,'change']]);
});
test('Penguin pier supports resuming a fair share and checks division',()=>{
 const m=play('pier');
 for(let i=0;i<4;i++)m.drop('fish','bird:0');
 assert.deepEqual(m.app.state.counts,[3,0,0]);
 const l=play('pier',structuredClone(m.app.state));
 for(let i=0;i<6;i++){l.tap('fish');l.tap('bird:'+(i%2+1))}
 assert.deepEqual(l.app.state.counts,[3,3,3]);
 l.button(3);assert.equal(l.app.results.length,1);
});
