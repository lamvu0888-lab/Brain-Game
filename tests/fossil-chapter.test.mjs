import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {cleanFossilDraft,fossilClues,museumRecordings} from '../docs/fossil-chapter-data.mjs';

test('museum clues resolve stable IDs, correct choices, distinct transfer examples and valid recordings',async()=>{
 assert.deepEqual(fossilClues.map(c=>c.id),['traces','layers','assembly']);
 for(const c of fossilClues){
   assert.equal(c.options.filter(([id])=>id===c.correct).length,1);
   assert.equal(c.transfer.options.filter(([id])=>id===c.transfer.correct).length,1);
   assert.notEqual(c.transfer.question,c.question);
   assert.equal(c.hints.length,2);
 }
 assert.equal(Object.keys(museumRecordings).length,5);
 for(const id of Object.values(museumRecordings)){
   const b=await readFile(new URL('../docs/assets/sound5/'+id+'.mp3',import.meta.url));
   assert.ok(b.byteLength>1024 && (b[0]===0xff||b.subarray(0,3).toString()==='ID3'));
 }
});

test('a saved partial museum visit survives normalization without adding reward or solving unknown clues',()=>{
 const partial=cleanFossilDraft({view:'exhibit',clues:{layers:{solved:true,transfer:true},traces:{transfer:true},unknown:{solved:true}}});
 assert.equal(partial.view,'lobby');
 assert.deepEqual(partial.clues,{traces:{solved:false,transfer:false},layers:{solved:true,transfer:true},assembly:{solved:false,transfer:false}});
 assert.deepEqual(cleanFossilDraft(partial),partial);
 assert.equal(cleanFossilDraft({view:'assembly',clues:partial.clues}).view,'assembly');
});
