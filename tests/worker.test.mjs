import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile(new URL('../docs/sw.js',import.meta.url),'utf8');
const scope='https://family.example/Brain-Game/';

function worker(failInstall=false) {
  const listeners={}, storage=new Map();let claimed=false,skipped=false;
  function cacheFor(name) {
    if(!storage.has(name))storage.set(name,new Map());
    const data=storage.get(name);
    return {
      async addAll(requests) {
        for(const req of requests) {
          if(failInstall)throw new Error('interrupted download');
          data.set(req.url, {url:req.url,cache:name});
        }
      },
      async keys(){return Array.from(data.keys(),url=>({url}));},
      async match(key){return data.get(key.url??key);},
      async delete(key){return data.delete(key.url??key);}
    };
  }
  const self={registration:{scope},clients:{async claim(){claimed=true;}},async skipWaiting(){skipped=true;},addEventListener:(type,cb)=>listeners[type]=cb};
  const caches={async open(n){return cacheFor(n);},async keys(){return [...storage.keys()];},async has(n){return storage.has(n);},async delete(n){return storage.delete(n);}};
  vm.runInNewContext(source,{self,caches,URL,Request,fetch:()=>{throw new Error('unexpected network');}});
  return {storage,get claimed(){return claimed;},get skipped(){return skipped;},
    async send(type,body={}) {let promise;listeners[type]({...body,waitUntil:p=>promise=p,respondWith:p=>promise=p});return await promise;}
  };
}
test('atomic release precaches complete package under its Pages prefix', async()=>{
  const w=worker();await w.send('install');
  assert.equal(w.storage.size,1);
  const [cache]=w.storage.values();assert(cache.size>10);
  for(const name of cache.keys())assert(name.startsWith(scope));
  assert(cache.has(scope+'index.html'));
  assert(cache.has(scope+'assets/icon-192.png'));
  assert.equal(w.skipped,false);
  await w.send('message',{data:{type:'ACTIVATE_UPDATE'}});assert.equal(w.skipped,true);
});
test('failed install preserves a previously usable release',async()=>{
  const w=worker(true),existing=new Map();w.storage.set('bq3:/Brain-Game/:older',existing);
  await assert.rejects(w.send('install'),/interrupted/);
  assert.equal(w.storage.size,1);assert.equal(w.storage.get('bq3:/Brain-Game/:older'),existing);
});
test('release activation cleans only owned cache entries and supports tracking URLs offline',async()=>{
  const w=worker();await w.send('install');
  w.storage.set('bq3:/Brain-Game/:older',new Map());
  w.storage.set('bq3:/other/:active',new Map());
  w.storage.set('brain-quest-web-v1',new Map([[scope+'index.html','our page'],['https://family.example/other/index.html','other page']]));
  await w.send('activate');assert.equal(w.claimed,true);
  assert.equal(w.storage.has('bq3:/Brain-Game/:older'),false);
  assert(w.storage.has('bq3:/other/:active'));
  assert(w.storage.get('brain-quest-web-v1').has('https://family.example/other/index.html'));
  const page=await w.send('fetch',{request:{method:'GET',mode:'navigate',url:scope+'?utm_source=family'}});
  assert.equal(page.url,scope+'index.html');
});
