import test from 'node:test';
import assert from 'node:assert/strict';
import {access,readFile} from 'node:fs/promises';
import {missions} from '../docs/catalog.js';
import {gameLoaders} from '../docs/mission-registry4.js';
import {chapterImage,cinemaBooks} from '../docs/cinema4-data.js';
const base=new URL('../docs/',import.meta.url);

test('every directory entry opens an implemented scene',async()=>{
  assert.deepEqual(Object.keys(gameLoaders).sort(),Object.keys(missions).sort());
  for(const [id,load] of Object.entries(gameLoaders))assert.equal(typeof await load(),'function',id);
});

test('the site entry point, styles and chapter illustrations ship with the game',async()=>{
  const html=await readFile(new URL('index.html',base),'utf8');
  const links=[...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map(match=>match[1]);
  for(const [id,book] of Object.entries(cinemaBooks)){
    book.pages.forEach((_,i)=>links.push(chapterImage(id,i)));
  }
  await Promise.all(links.map(path=>access(new URL(path,base))));
});
