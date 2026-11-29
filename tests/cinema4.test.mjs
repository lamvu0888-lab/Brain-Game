import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {cinemaBooks,cinemaCatalog,chapterImage,readingQuestions,supportWords} from '../docs/cinema4-data.js';
import {checkResponse,cinemaGames} from '../docs/cinema4.js';

test('the five original illustrated books have complete chapters, vocabulary and supported comprehension formats',async()=>{
 const ids=Object.keys(cinemaBooks);assert.equal(ids.length,5);
 const kinds=new Set();
 for(const id of ids){
   const book=cinemaBooks[id],words=book.pages.map(p=>p.text).join(' ').split(/\s+/);
   assert.equal(cinemaCatalog[id].subject,'english');assert.equal(typeof cinemaGames[id],'function');
   assert.ok(words.length>=100&&words.length<=200,id+' has '+words.length+' words');
   assert.ok(Object.keys(book.glossary).length>=3&&Object.keys(book.glossary).length<=5);
   assert.equal(book.pages.length,4);assert.ok(book.questions.length>=4&&book.questions.length<=6);
   for(const [i,page] of book.pages.entries()){
     assert.ok(page.alt.length>25);assert.ok(page.hotspot.discovery.length>25);
     assert.ok(page.hotspot.x>0&&page.hotspot.x<100&&page.hotspot.y>0&&page.hotspot.y<100);
     const src=chapterImage(id,i),image=await readFile(new URL('../docs/'+src,import.meta.url));
     assert.ok(image.length>6000);assert.equal(image.toString('ascii',8,12),'WEBP');
   }
   for(let grade=1;grade<=5;grade++)for(let level=1;level<=5;level++){
     const questions=readingQuestions(id,grade,level);
     for(const q of questions){
       kinds.add(q.kind);assert.ok(book.pages[q.page]);assert.ok(q.why.length>15);
       if(['choice','picture'].includes(q.kind)){assert.equal(q.options.length,new Set(q.options).size);assert.ok(q.options.includes(q.right));assert.ok(checkResponse(q,q.right));assert.ok(!checkResponse(q,q.options.find(i=>i!==q.right)))}
       if(q.kind==='short'){for(const word of q.answers)assert.ok(checkResponse(q,word.toUpperCase()+'!'));assert.ok(!checkResponse(q,''));}
       if(q.kind==='number'){assert.ok(checkResponse(q,String(q.right)));assert.ok(!checkResponse(q,String(q.right+1)));assert.ok(!checkResponse(q,String(q.right)+'x'))}
       if(q.kind==='order'){assert.ok(checkResponse(q,[0,1,2]));assert.ok(!checkResponse(q,[2,1,0]));assert.ok(!checkResponse(q,[0,0,0]))}
     }
   }
 }
 assert.deepEqual([...kinds].sort(),['choice','number','order','picture','short']);
});
test('early word support and advanced recall select the actual configured story challenge',()=>{
 for(const id of Object.keys(cinemaBooks)){
   assert.equal(readingQuestions(id,2,2)[0].kind,'picture');
   assert.equal(readingQuestions(id,2,4)[0].kind,'short');
 }
 const q=cinemaBooks.reefbook.questions.find(i=>i.kind==='short');
 assert.ok(supportWords('reefbook',q,2,1).includes('ribbon'));assert.deepEqual(supportWords('reefbook',q,2,3),[]);
 assert.ok(checkResponse(q,'He put a blue ribbon in his pocket.'));
 assert.ok(!checkResponse(q,'no ribbon'));
});
