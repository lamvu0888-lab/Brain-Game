// Run with node tools/voice10-check.mjs after voice10-pack.py.
// Exercise actual lesson speech across every 3D grade variant.
import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {species} from '../world/fishing.js';
import {lesson} from '../world/lessons.js';
import {checks} from '../world/rules.mjs';
import {takeFor} from '../docs/expressive.js';
import {performances} from '../docs/voices10.js';
import {recordings,fragments} from '../docs/audio-bank5.js';
import {pizzaRecordings} from '../docs/pizza-audio.mjs';
import {museumRecordings} from '../docs/fossil-chapter-data.mjs';

const script=JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('voice10-list.mjs',import.meta.url))]));
const all=new Set(script.map(line=>line.text));
const required=new Set(Object.keys({...recordings,...pizzaRecordings,...museumRecordings}));
for(const fish of species)required.add(`${fish.name}. ${fish.cm} centimeters. ${fish.fact}`);
for(let n=0;n<100;n++)required.add('math:'+n);
for(const n of ['00','05','100','200','300','400'])required.add('math:'+n);
for(const line of Object.keys(fragments)){
 if(!/^\d+$/.test(line)&&!Object.hasOwn(pizzaRecordings,line))required.add('math:'+line);
}
const say=text=>{if(text)required.add(text)};
function play(id,grade=2,state={}){
 let buttons;
 const scene=lesson(id,{state,grade,say,ui:(_title,_text,b)=>{buttons=b},save(){},sound(){},complete:say,attempt(){}});
 const click=label=>{
  scene.hint();
  const b=buttons.find(x=>x.label===String(label));
  assert.ok(b,id+' button '+label);
  b.run();
 };
 scene.hint();
 return {...scene,click};
}
for(const plates of [2,3,4])for(const size of [2,3,4]){
 const total=plates*size;
 const l=play('bakery',2,{order:{plates,size,total}});
 l.tap('chips');l.tap('bowl');l.hint();
 for(let i=0;i<total;i++)l.drop('cookie','plate:'+(i%plates));
 l.click(total);l.click(size);l.dispose();
}
for(const grade of [1,2,3]){
 const m=play('market',grade);
 for(const coin of [[],[5,1,1],[10,5,1],[10,10,5,1]][grade])m.drop('coin:'+coin,'till');
 m.click(grade===1?3:4);m.dispose();
 const p=play('pier',grade);
 for(let i=0;i<3*(grade+1);i++)p.drop('fish','bird:'+(i%3));
 p.click(grade+1);p.dispose();
}
for(const prediction of ['Blue','Red','Same time']){
 const l=play('greenhouse');
 l.drop('seed','pot:0');l.drop('seed','pot:1');l.click(prediction);l.hint();
 l.drop('water','pot:1');l.drop('water','pot:0');
 for(const day of [2,4,5,7])l.click('Day '+day);
 l.click('Compare');l.click('Blue');l.click('Added water');l.dispose();
}
const book=play('library');
book.click('Next');book.hint();book.tap('tree');book.tap('scrap');
book.click('Next');book.hint();book.tap('scrap');book.tap('sun');
book.click('Next');book.click('Story time quiz');
for(const q of checks)book.click(q.choices[q.answer]);
book.dispose();
assert.deepEqual([...required].filter(line=>!all.has(line)),[],'Lesson script changed. Update the actor cues.');
assert.deepEqual([...all].filter(line=>!takeFor(line)),[],'Rebuild the voice bank.');
assert.equal(Object.keys(performances).length,all.size);
const ends=new Map();
for(const [path,start,end] of Object.values(performances)){
 assert.ok(/^\.\/assets\/voices10\/[a-z0-9]+\.mp3$/.test(path),path);
 if(!ends.has(path))assert.ok(statSync(new URL('../docs/'+path,import.meta.url)).size<660000,path);
 assert.ok(start>=(ends.get(path)??0)&&end>start,path);
 ends.set(path,end);
}
console.log('Verified '+required.size+' lesson and reader cues, '+all.size+' total performances in '+ends.size+' files.');
