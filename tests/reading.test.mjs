import test from 'node:test';
import assert from 'node:assert/strict';
import {wordFor,sentenceFor,chapters,questions,shuffled,robotBoard,move,bookTitles} from '../docs/reading-data.js';
for(let grade=1;grade<=5;grade++)test('All seeded rover routes and letter trays stay solvable in Grade '+grade,()=>{
  for(let seed=0;seed<600;seed++){
    const b=robotBoard(grade,seed,(seed%5)+1);let p=b.start;
    for(const dir of b.path){p=move(b,p,dir);assert.notEqual(p,null)}
    assert.equal(p,b.goal);
    const [word,definition,example]=wordFor(grade,seed);
    assert.ok(example.toLowerCase().includes(word));assert.ok(definition.length>8);
    assert.deepEqual(shuffled([...word],seed).sort(),[...word].sort());
    assert.ok(sentenceFor(grade,seed).split(' ').length>=3);
  }
});
test('Original story and both branches have five answerable story checks',()=>{
  for(const book of Object.keys(bookTitles))for(const route of book==='pool'?['claw','shell']:['ridge','brook']){
    const pages=chapters(book,route),qs=questions(book,route);
    assert.equal(qs.length,5);assert.ok(pages.length>=3);
    if(book!=='mia')assert.ok(pages.join(' ').split(/\s+/).length>=100);
    for(const q of qs){assert.ok(q.choices.includes(q.answer));assert.equal(new Set(q.choices).size,3);assert.ok(q.why)}
  }
});

test('detective case folders have a pictured scene and distinct matches in every grade',async()=>{
  const {caseFor}=await import('../docs/reading-data.js');
  const {drawings}=await import('../docs/reading-art.js');
  for(let g=1;g<=5;g++)for(let seed=0;seed<60;seed++){
    const c=caseFor(g,seed);
    assert.ok(drawings[c.icon]);assert.ok(c.scene.includes(c.word));
    assert.equal(new Set(c.tiles.map(t=>t.text)).size,4);
    assert.equal(c.tiles.filter(t=>t.type==='same').length,2);
    assert.equal(c.tiles.filter(t=>t.type==='opposite').length,2);
  }
});
