import assert from 'node:assert/strict';
import test from 'node:test';
import {supplyOrder} from '../docs/supplies4.js';

test('48,750 village delivery slips agree with their two physical steps and written answer',()=>{
  const seen=new Set();
  for(let grade=1;grade<=5;grade++)for(let level=1;level<=5;level++)for(let table=0;table<=12;table++)for(let seed=0;seed<150;seed++){
    const ctx={grade,level,table,seed}, q=supplyOrder(ctx);
    const [a,b,c]=q.prompt.match(/\d+/g).map(Number);
    if(q.share){
      seen.add('division');
      assert.equal(a%b,0);assert.equal(a/b+c,q.goal);assert.equal(q.total,a);assert.equal(q.groups,b);
    }else{
      seen.add('multiplication');
      assert.equal(a*b-c,q.goal);assert.equal(q.total,a*b);assert.equal(q.groups,a);
    }
    assert.equal(q.total,q.groups*q.each);
    if(table)assert.equal(q.each,table);
    assert(q.goal>0);assert(q.change>0);assert.equal(q.change,c);
    assert.deepEqual(q,supplyOrder(ctx));
  }
  assert.equal(seen.size,2);
});
