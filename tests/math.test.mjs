import {test} from 'node:test';
import assert from 'node:assert/strict';
import {orderFor,clockTime} from '../docs/math-rules.mjs';
import {mathGames} from '../docs/math.js';

test('125,000 seeded orders have reachable goals and accurate educational relationships',()=>{
  for(let grade=1;grade<=5;grade++) for(let level=1;level<=5;level++) for(let seed=0;seed<500;seed++) {
    for(const kind of Object.keys(mathGames)){
      const o=orderFor(kind,{grade,level,seed,table:seed%13});
      assert.equal(o.grade,grade);assert.equal(o.level,level);
      assert.ok(o.prompt.length>20 && o.explanation.length>20 && o.hints.length>=2);
      if(['cookie','penguin','array','boxes'].includes(kind)){
        assert.ok(o.groups>=1&&o.groups<=12&&o.each>=1&&o.each<=12);
        assert.equal(o.groups*o.each,o.total);
        assert.equal(o.goal,kind==='penguin'?o.total/o.groups:kind==='boxes'?Math.floor(o.stock/o.each):o.total);
        if(kind==='boxes'){assert.equal(o.stock%o.each,o.rest);assert.ok(o.rest<o.each);}
      } else if(kind==='apple'){
        assert.equal(o.start+o.goal-o.gift,o.target); assert.ok(o.goal>=o.gift && o.goal<=17);
      } else if(kind==='pizza'){
        assert.equal(o.covered*o.den,o.num*o.slices);assert.equal(o.goal,o.covered);
        assert.ok(o.covered>0 && o.covered<o.slices);
      } else if(kind==='shop'){
        assert.equal(o.cost,o.pear*o.qty+o.bread-o.discount);assert.ok(o.cost>0);
        assert.equal(o.due,grade===1?o.cost:o.tender-o.cost);
        assert.ok(o.due>=0 && o.due < 150);
      } else if(kind==='clock'){
        assert.equal(o.time,(o.start+o.elapsed)%720);assert.equal(o.time%o.step,0);
      } else {
        assert.ok(o.noteGoal>=0);
        const sums=new Set([0]);for(const v of o.pieces)for(const subtotal of [...sums])sums.add(subtotal+v);
        assert.ok(sums.has(o.goal));
      }
    }
  }
});

test('fixed multiplication tables cover all 12 partners and stay stable across reload',()=>{
  for(let table=1;table<=12;table++){
    const factors=new Set();
    for(let seed=0;seed<180;seed++){
      const c={seed,table,grade:2,level:2},o=orderFor('cookie',c);
      factors.add(o.groups);assert.equal(o.each,table);assert.deepEqual(o,orderFor('cookie',c));
    }
    assert.equal(factors.size,12);
  }
  assert.equal(clockTime(0),'12:00'); assert.equal(clockTime(735),'12:15');
});
