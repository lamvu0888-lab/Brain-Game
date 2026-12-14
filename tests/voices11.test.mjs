import test from 'node:test';
import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {greetings,welcomes,friendTakes} from '../docs/voices11.js';
import {performances} from '../docs/voices10.js';
import {takeFor} from '../docs/expressive.js';

test('Each friend has distinct first and returning readings and every new destination has a welcome',()=>{
 const script = JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('../tools/voice11-list.mjs',import.meta.url))]));
 assert.deepEqual(script.greetings,greetings);
 assert.deepEqual(script.welcomes,welcomes);
 assert.deepEqual(Object.keys(greetings).sort(),['bella','hana','leo','mia','oliver']);
 assert.deepEqual(Object.keys(welcomes).sort(),['beach','city','dream','farm','mountain']);
 assert.equal(new Set(Object.values(greetings).flat()).size,10);
 const phrases=[...Object.values(greetings).flat(),...Object.values(welcomes)];
 assert.equal(new Set(phrases.map(text=>script.lines.find(line=>line.text===text)?.voice)).size,6);
 assert.deepEqual(script.lines.map(({text})=>text).sort(),Object.keys(friendTakes).sort());
 for(const text of phrases){
  assert.ok(friendTakes[text]);
  assert.deepEqual(takeFor(text),friendTakes[text]);
 }
});

test('New cues are ordered, locally bundled, and do not replace any original recording',()=>{
 const ends = new Map();
 for(const [line,take] of Object.entries(friendTakes)){
  const [path,start,end]=take;
  assert.match(path,/^\.\/assets\/voices11\/[a-z0-9]+\.mp3$/);
  if(!ends.has(path)){
    const size=statSync(new URL('../docs/'+path,import.meta.url)).size;
    assert.ok(size>1024&&size<630000);
  }
  assert.ok(Number.isFinite(end)&&end>start&&start>=(ends.get(path)??0),line);
  ends.set(path,end);
  assert.deepEqual(takeFor(line),take);
 }
 for(const [line,take] of Object.entries(performances))assert.deepEqual(takeFor(line),take);
});
