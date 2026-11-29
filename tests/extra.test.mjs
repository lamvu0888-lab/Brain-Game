import test from 'node:test';
import assert from 'node:assert/strict';
import {puzzleOrder,mosaicCells,fits,oriented} from '../docs/extra.js';
test('every treasure clue resolves to a unique marker across all grades and levels',()=>{
 for(let grade=1;grade<=5;grade++)for(let level=1;level<=5;level++)for(let seed=0;seed<256;seed++){
  const p=puzzleOrder('treasure',{grade,level,seed});
  assert.equal(p.numbers[p.index],p.answer);
  assert.equal(p.numbers.filter(n=>n===p.answer).length,1);
  const ns=p.clue.match(/\d+/g).map(Number);
  const expected=p.clue.startsWith('Start')?ns[0]+10-1:ns.reverse().reduce((n,d,i)=>n+d*(10**i),0);
  assert.equal(expected,p.answer);
 }
});
test('glass windows always partition the template and retain their area through four turns',()=>{
 for(let grade=1;grade<=5;grade++)for(let level=1;level<=5;level++)for(let seed=0;seed<24;seed++){
  const p=puzzleOrder('mosaic',{grade,level,seed}), occupied=new Map();
  p.labels.forEach((label,id)=>{
   const y=p.layout.findIndex(row=>row.includes(label)),x=p.layout[y].indexOf(label);
   assert.ok(fits(p,occupied,id,x,y,0));
   for(const cell of mosaicCells(p,id,x,y,0))occupied.set(cell.join(','),id);
   assert.deepEqual(oriented(p.pieces[id],4),p.pieces[id]);
  });
  assert.equal(occupied.size,p.layout.join('').replaceAll('.','').length);
 }
});
test('tower plans have distinct floors and a valid graded solution',()=>{
 for(let grade=1;grade<=5;grade++)for(let level=1;level<=5;level++)for(let seed=0;seed<256;seed++){
  const p=puzzleOrder('tower',{grade,level,seed});
  assert.equal(p.solution.length,p.count);
  assert.equal(new Set(p.solution).size,p.count);
  assert.equal(p.solution.reduce((n,id)=>n+p.parts[id].height,0),p.target);
  p.solution.slice(1).forEach((id,i)=>assert.ok(p.parts[id].base<p.parts[p.solution[i]].base));
 }
});
