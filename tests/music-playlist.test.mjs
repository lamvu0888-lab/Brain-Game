import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {islandPlaylist,makeMusicQueue} from '../docs/audio.js';

test('each rotation plays the original tracks once and still avoids a repeat at the boundary',()=>{
  const choices=[.1,.5,.9,.9,.9,.9,.1,.5,.9];let i=0;
  const next=makeMusicQueue(()=>choices[i++%choices.length]);
  const tracks=Array.from({length:islandPlaylist.length*6},()=>next());
  for(let n=0;n<tracks.length;n+=islandPlaylist.length)
    assert.deepEqual(new Set(tracks.slice(n,n+islandPlaylist.length)),new Set(islandPlaylist));
  assert.ok(tracks.slice(1).every((track,n)=>track!==tracks[n]));
  // This shuffle would start the second cycle with the last track from the first.
  const samples=[.5,.5,.5,.9,.01,.8];let j=0;
  const guarded=makeMusicQueue(()=>samples[j++]);
  const first=Array.from({length:4},()=>guarded()), second=guarded();
  assert.notEqual(first.at(-1),second);
  assert.equal(second,islandPlaylist[1]);
});

test('each track is a distinct local MP3 with an offline manifest path',async()=>{
  const manifest=await readFile(new URL('../docs/sw.js',import.meta.url),'utf8');
  const assets=new Set();
  for(const track of islandPlaylist){
    const path='assets/sound5/'+track+'.mp3';
    const bytes=await readFile(new URL('../docs/'+path,import.meta.url));
    assert.ok(bytes.length>100_000&&bytes.length<400_000);
    assert.match(bytes.subarray(0,3).toString(),/^ID3$/);
    assert.ok(manifest.includes(path),path+' is missing from the offline cache');
    assets.add(bytes.toString('base64'));
  }
  assert.equal(assets.size,islandPlaylist.length);
});
