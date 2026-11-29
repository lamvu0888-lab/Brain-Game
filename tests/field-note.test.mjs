import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldProblem,fieldCheck} from '../docs/field-note.js';

// Derive answers independently from each final piece of text, rather than reusing
// the order model. A typo in a price, divisor or remainder prompt should fail.
function fromText(s) {
  const n=s.match(/\d+/g).map(Number);
  if(s.startsWith('The map code'))return 100*n[0]+10*n[1]+n[2];
  if(s.startsWith('Owl found'))return n[0]-n[1];
  if(s.startsWith('Pip has')&&s.includes('stamps'))return n[0]/n[1];
  if(s.includes('trays of seedlings')||s.includes('tray of seedlings')||s.startsWith('How many cookies')||s.startsWith('How many flowers'))return n[0]*n[1];
  if(s.startsWith('Split ')||s.startsWith('Divide '))return n[0]/n[1];
  if(s.startsWith('Pack '))return n[0]%n[1];
  if(s.startsWith('How many full crates'))return Math.floor(n[1]/n[0]);
  if(s.startsWith('Dino starts'))return n.at(-1)-n[0]+(n.length>2?n[1]:0);
  if(s.startsWith('A pizza has'))return n[0]*n[1]/n[2];
  if(s.startsWith('Bread costs')) {
    const total=n[0]+n[1]*n[2]-(s.includes('coupon')?n[3]:0);
    return s.includes('change')?n.at(-1)-total:total;
  }
  if(s.startsWith('The goal is'))return n[0]-n[1];
  if(s.startsWith('The ferry leaves'))return ((n[2]%12)*60+n[3] - (n[0]%12)*60-n[1]+720)%720;
  throw new Error('Unrecognized written problem: '+s);
}

test('38,500 independent field notes agree with their final wording, grades and selected tables',()=>{
  const kinds=[undefined,'cookie','penguin','apple','pizza','boxes','shop','array','bridge','clock','rocket'];
  const variants=new Set();
  for(const source of kinds)for(let grade=1;grade<=5;grade++)for(let level=1;level<=5;level++)for(let seed=0;seed<140;seed++) {
    const args={grade,level,seed,source,table:seed%13};
    const q=fieldProblem(args);
    assert.equal(q.answer,fromText(q.note),q.note);
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0 && q.hints.length===2 && q.why);
    variants.add(q.note.split(' ').slice(0,2).join(' '));
  }
  for(const prefix of ['The map','Owl found','Pip has','Pack ','The ferry'])assert.ok([...variants].some(v=>v.startsWith(prefix)),prefix);
});
test('field note restores the draft; wrong submissions offer a retry and a valid numeric answer completes it',()=>{
  const input={value:'',select(){}},form={},events={saved:[],mistakes:[],done:[]};let hint;
  const root={querySelector:s=>s==='form'?form:input,innerHTML:''};
  const ctx={root,grade:2,level:2,seed:'retry',source:'cookie',table:2,draft:{entry:'1'},
    say(){},hint(fn){hint=fn;},save(v){events.saved.push(v)},mistake(v){events.mistakes.push(v)},complete(v){events.done.push(v)}};
  fieldCheck(ctx);const q=fieldProblem(ctx);
  assert.equal(input.value,'1');assert.equal(hint(99),q.hints.at(-1));
  for(const invalid of ['', '2e1','-3','12.5']){input.value=invalid;form.onsubmit({preventDefault(){}});}
  assert.equal(events.mistakes.length,0);
  input.value=String(q.answer+1);input.oninput();form.onsubmit({preventDefault(){}});
  assert.deepEqual(events.saved.at(-1),{entry:input.value});assert.equal(events.mistakes.length,1);assert.equal(events.done.length,0);
  input.value=String(q.answer);form.onsubmit({preventDefault(){}});assert.deepEqual(events.done,[q.why]);
});
