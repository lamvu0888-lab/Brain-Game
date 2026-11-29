import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {audioOptions} from '../docs/audio.js';
import {recordings,fragments} from '../docs/audio-bank5.js';
import {orderFor} from '../docs/math-rules.mjs';
import {mathIds} from '../docs/mission-registry4.js';
import {chapters} from '../docs/reading-data.js';
import {cinemaBooks} from '../docs/cinema4-data.js';

test('all fixed book pages have bundled files and generated math orders have complete speech fragments',async()=>{
 const texts=[...Object.values(cinemaBooks).flatMap(b=>b.pages.map(p=>p.text)),...['mia','pool','dragon'].flatMap(b=>['ridge','brook','shell','crab'].flatMap(r=>chapters(b,r)))];
 for(const text of new Set(texts)){
   assert.ok(recordings[text]);const asset=await readFile(new URL('../docs/assets/sound5/'+recordings[text]+'.mp3',import.meta.url));
   assert.ok(asset.byteLength>1024)
 }
 for(const kind of mathIds)for(let grade=1;grade<=5;grade++)for(let table=0;table<=12;table++)for(let seed=1;seed<10;seed++){
   const {prompt}=orderFor(kind,{grade,table,seed,level:5});
   for(const item of prompt.split(/(\d+)/)){
     const token=/^\d+$/.test(item)?String(Number(item)):item.trim();
     if(/[\w¢]/.test(token))assert.ok(fragments[token],kind+' missing '+token)
   }
 }
});
test('new audio defaults preserve explicit silence, sanitize imported settings and stay profile-local',()=>{
 assert.equal(audioOptions({master:0}).master,0);assert.equal(audioOptions({effects:130}).effects,100);
 assert.equal(audioOptions({rate:-4}).rate,.65);assert.equal(audioOptions({auto:false}).auto,false);
 const a=audioOptions();a.master=1;assert.notEqual(audioOptions().master,a.master)
});
