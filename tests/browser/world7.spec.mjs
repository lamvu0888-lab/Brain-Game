import {test,expect} from '@playwright/test';
import {returningExplorer,collectErrors,assertNoOverflow} from './helpers.mjs';

// All mutations happen through the UI. The read-only #qa view exposes projected
// targets and positions so the assertions do not depend on a device pixel ratio.
test('walk with puppy, follow the festival, drag ingredients, resume offline and return to classic',async({page,context},info)=>{
  test.skip(info.project.name!=='desktop-chromium','See tools/verify-lessons7.py for the portrait touch run.');
  test.setTimeout(195000);
  page.setDefaultTimeout(45000);
  await page.setViewportSize({width:780,height:540});
  const errors=collectErrors(page);
  await returningExplorer(page,{stars:46});
  await page.goto('./#qa');
  const ready=async()=>page.waitForFunction(()=>!!window.bqQA&&!document.getElementById('loading'));
  const status=()=>page.evaluate(()=>window.bqQA());
  const click=text=>page.getByRole('button',{name:text,exact:true}).first().click();
  await ready();
  await assertNoOverflow(page);
  await expect(page.locator('#stars')).toHaveText('46');
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:55000});
  await expect(page.locator('body')).toHaveAttribute('data-evening','');
  await click('Pause');await click('Hide controls');
  await expect(page.locator('#quest')).toBeHidden();
  await click('Show controls');await expect(page.locator('#quest')).toBeVisible();
  await click('Pause');await click('Sunny morning');
  await expect(page.locator('body')).not.toHaveAttribute('data-evening','');
  await click('Pause');await click('After the rain');
  await expect(page.locator('body')).toHaveAttribute('data-evening','');
  expect(await page.evaluate(async()=>!!await caches.match(new URL('assets/horizon.webp',location.href)))).toBeTruthy();
  await page.keyboard.down('w');
  await page.waitForFunction(()=>window.bqQA().player[2]<6);
  await page.keyboard.up('w');
  await page.waitForFunction(()=>window.bqQA().dog[2]<6.8);
  await click('Change camera');expect((await status()).first).toBe(true);
  await click('Change camera');await click('Village map');await click('Town square');
  await click('Play with puppy');await click('Play fetch');
  await page.waitForFunction(()=>window.bqQA().fetching===1);
  await page.waitForFunction(()=>window.bqQA().fetching==null);
  await click('Festival mission');await click('Walk me there');
  await page.waitForFunction(()=>window.bqQA().location==='bakery');
  await click('Share the cookies');
  await page.waitForFunction(()=>!!window.bqQA().targets.chips);
  // Wait for the camera to settle on the workspace before using its projection.
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))));
  const {chips,bowl}=(await status()).targets;
  await page.mouse.move(chips.x,chips.y);await page.mouse.down();
  await page.mouse.move(bowl.x,bowl.y,{steps:3});await page.mouse.up();
  await expect(page.locator('#title')).toHaveText('Festival bakery',{timeout:18000});
  await context.setOffline(true);
  await page.reload();await ready();
  // Observe real sound playback while offline, including the actual offsets
  // sent to Web Audio. A cached MP3 alone doesn't prove the game plays it.
  await page.evaluate(()=>{
    const original=AudioBufferSourceNode.prototype.start;
    window.played=[];
    AudioBufferSourceNode.prototype.start=function(...args){
      const result=original.apply(this,args);
      if(args.length===3)window.played.push(args.slice(1));
      return result;
    };
  });
  await click('Sound');
  await page.waitForFunction(()=>window.played.length>0);
  const [offset,length]=await page.evaluate(()=>window.played[0]);
  expect(offset).toBeGreaterThan(0);expect(length).toBeGreaterThan(1);
  await click('Village map');await click('Sunrise bakery');await click('Share the cookies');
  await expect(page.locator('#title')).toHaveText('Festival bakery');
  await page.waitForFunction(()=>window.played.length>=2);
  await click('Sound');
  await click('Pause');await page.getByRole('link',{name:/Classic game/}).click();
  await expect(page.locator('#enter-world')).toBeVisible({timeout:18000});
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')).profiles[0]);
  expect(saved.name).toBe('River');expect(saved.stars).toBe(46);
  expect(saved.pet).toBe('fox');expect(saved.sunbeam7.lessons.bakery).toBeTruthy();
  expect(errors).toEqual([]);
});
