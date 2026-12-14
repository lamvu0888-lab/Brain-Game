import {returningExplorer,openSolo} from './helpers.mjs';
import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { serveAdventure } from '../../tools/serve.mjs';
import { collectErrors, assertNoOverflow } from './helpers.mjs';

test('map, companion pages, parent gate and mobile bounds', async ({page})=>{
  const errors=collectErrors(page);
  await returningExplorer(page);await page.goto('./classic.html');
  await expect(page.locator('#start-adventure').first()).toBeVisible();
  await assertNoOverflow(page);
  for(const view of ['world','pet','parents','play']){
    await page.locator('[data-nav="'+view+'"]').first().click();
    await assertNoOverflow(page);
  }
  await expect(page.locator('[data-place="bakery"]').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('offline relaunch loads every local asset with the old progress intact',async({page})=>{
  const errors=collectErrors(page);
  await page.addInitScript(()=>{if(!localStorage.getItem('bq-web-v1'))localStorage.setItem('bq-web-v1',JSON.stringify({stars:70,grade:3,voice:false,done:{apple:true,plant:true}}));});
  // Disconnect a dedicated origin. WebKit's protocol offline mode can block service-worker navigations.
  // https://github.com/microsoft/playwright/issues/42775
  const origin=createServer(serveAdventure);
  origin.listen(0,'127.0.0.1');
  await once(origin,'listening');
  const url='http://127.0.0.1:'+origin.address().port+'/Brain-Game/classic.html';
  try {
    await page.goto(url);
    await page.evaluate(async()=>{
      await navigator.serviceWorker.ready;
      if(!navigator.serviceWorker.controller) await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
    });
  } finally {
    const closed=once(origin,'close');
    origin.close();
    origin.closeAllConnections();
    await closed;
  }
  const uncachedReached=await page.evaluate(async()=>{
    try { await fetch('./unavailable-network-probe',{cache:'no-store'}); return true; }
    catch { return false; }
  });
  expect(uncachedReached).toBe(false);
  await page.reload();
  await expect(page.locator('#start-adventure').first()).toBeVisible();
  const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')));
  expect(state.profiles[state.active].stars).toBe(70);
  expect(state.profiles[state.active].grades.math).toBe(3);
  expect(state.profiles[state.active].unlocked).toEqual(expect.arrayContaining(['tree','plant']));
  const missing=await page.evaluate(async()=>{
    const names=(await caches.keys()).filter(x=>/^bq[34]:/.test(x));
    if(names.length!==1)return ['unexpected cache count '+names.length];
    const keys=await (await caches.open(names[0])).keys();
    if(keys.length<10)return ['too few cached assets'];
    return (await Promise.all(keys.map(async req=>(await fetch(req)).ok ? null : req.url))).filter(Boolean);
  });
  expect(missing).toEqual([]);
  await openSolo(page,'cookie');
  await page.locator('[data-act="feed"][data-i="0"]').click();
  const savedPlate=await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('bq-web-v4'));return db.profiles[db.active].round.draft.plates[0]});
  expect(savedPlate).toBe(1);
  await assertNoOverflow(page);
  expect(errors).toEqual([]);
});

test('render every catalog mission through its normal location',async({page})=>{
  test.setTimeout(180000);
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=collectErrors(page);
  await returningExplorer(page);await page.goto('./classic.html');
  await page.locator('[data-all]').click();
  const all=await page.locator('.mission-list [data-game]').evaluateAll(buttons=>buttons.map(b=>b.dataset.game));
  expect(all.length).toBeGreaterThan(35);
  for(const id of all){
    await page.locator('.mission-list [data-game="'+id+'"]').click();
    await assertNoOverflow(page);
    expect(errors,id).toEqual([]);
    await page.locator('[data-back]').click();
    await page.locator('[data-all]').click();
  }
});

test('talk and walk on the island, resume a cookie order, then keep exactly one assisted reward',async({page})=>{
  const errors=collectErrors(page);
  await returningExplorer(page);await page.goto('./classic.html');
  await page.locator('[data-legacy-map]').click();
  await page.locator('.bq-finn').click();
  await expect(page.locator('.bq-map-line')).toContainText('bakery');
  await page.locator('.bq-chest').click();
  await expect(page.locator('.bq-chest')).toHaveAttribute('aria-expanded','true');
  const hero=page.locator('.bq-explorer'), initial=await hero.getAttribute('style');
  await page.locator('.bq-seascape').click({position:{x:15,y:15}});
  await expect.poll(()=>hero.getAttribute('style')).not.toBe(initial);
  await page.locator('[data-nav="play"]').click();
  await openSolo(page,'cookie');
  const child=()=>page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('bq-web-v4'));return s.profiles[s.active]});
  await page.locator('[data-act="feed"][data-i="0"]').click();
  await page.locator('#pip-hint').click();
  await page.locator('#listen').click();await page.locator('#stop-speech').click();
  await page.locator('[data-back]').click();
  await page.reload();await page.locator('[data-resume]').click();
  const restored=await child();
  expect(restored.round.draft.plates[0]).toBe(1);
  const order=await page.evaluate(async r=>(await import('./math-rules.mjs')).orderFor('cookie',r),restored.round);
  for(let i=0;i<order.groups;i++)for(let j=i===0?1:0;j<order.each;j++)await page.locator('[data-act="feed"][data-i="'+i+'"]').click();
  await page.locator('[data-act="check"]').click();
  await expect(page.getByRole('heading',{name:'Mission complete!'})).toBeVisible();
  const finished=await child(), rec=finished.records['cookie@2'];
  expect(finished.stars).toBe(10);
  expect([rec.total,rec.independent,rec.hints]).toEqual([1,0,1]);
  await page.locator('#continue-mission').click();await page.reload();
  expect((await child()).stars).toBe(10);
  await expect(page.locator('[data-resume]')).toHaveCount(0);
  await page.locator('#start-adventure').click();
  const route=(await child()).route;
  expect(route.ids.length).toBe(5);
  expect(route.ids.at(-1)).toBe('check');
  await page.locator('[data-back]').click();await page.locator('#start-adventure').click();
  expect((await child()).route.uid).toBe(route.uid);
  expect(errors).toEqual([]);
});
