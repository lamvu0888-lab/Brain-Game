import {test,expect} from '@playwright/test';
import {returningExplorer,assertNoOverflow,collectErrors} from './helpers.mjs';

for(const viewport of [{width:320,height:568},{width:844,height:390}]){
  test('every mission is reachable at '+viewport.width+' × '+viewport.height,async({page},info)=>{
    test.skip(!info.project.name.startsWith('phone'),'Phone orientation and small-screen coverage');
    // Each catalog walk includes over 140 live interactions. Preserve the short per-action timeout.
    test.setTimeout(210000);
    const errors=collectErrors(page);
    await returningExplorer(page);
    await page.setViewportSize(viewport);
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('./classic.html');
    await assertNoOverflow(page);
    for(const name of ['world','pet','parents','play']){
      await page.locator('[data-nav="'+name+'"]').click();
      await assertNoOverflow(page);
    }
    if(viewport.width===844){
      await page.evaluate(()=>window.dispatchEvent(new CustomEvent('bq:update-ready',{detail:{}})));
      await expect(page.locator('#apply-update')).toBeVisible();
      expect(await page.locator('#notice').evaluate(n=>n.getBoundingClientRect().bottom<=document.querySelector('#screen').getBoundingClientRect().top)).toBe(true);
    }
    await page.locator('[data-all]').click();
    await expect(page.locator('#apply-update')).toHaveCount(0);
    const ids=await page.locator('.mission-list [data-game]').evaluateAll(items=>items.map(b=>b.dataset.game));
    expect(ids.length).toBeGreaterThan(35);
    for(const id of ids){
      await test.step(id,async()=>{
        await page.locator('[data-game="'+id+'"]').click();
        await assertNoOverflow(page);
        await page.locator('[data-back]').click();
        await page.locator('[data-all]').click();
      });
    }
    await page.locator('[data-back]').click();
    expect(errors).toEqual([]);
  });
}

test('phone navigation leaves the last village actions tappable at the scroll edge',async({page},info)=>{
  test.skip(!info.project.name.startsWith('phone'),'Small phone touch targets');
  await page.setViewportSize({width:320,height:568});
  await returningExplorer(page);await page.goto('./classic.html');
  const all=page.locator('[data-all]');
  const hit=await all.evaluate(button=>{
    button.scrollIntoView({block:'end'});
    const rect=button.getBoundingClientRect(),nav=document.querySelector('.main-nav').getBoundingClientRect();
    return {sceneBottom:document.querySelector('#screen').getBoundingClientRect().bottom,navTop:nav.top,
      receivesTap:button.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2))};
  });
  expect(hit.sceneBottom).toBeLessThanOrEqual(hit.navTop+1);
  expect(hit.receivesTap).toBe(true);
  await all.tap();
  await expect(page.getByRole('heading',{name:'Mission board'})).toBeVisible();
  await page.locator('.mission-list [data-game]').last().tap();
  await page.locator('[data-back]').tap();
  await expect(page.locator('#start-daily')).toBeVisible();
  expect(await page.locator('#screen').evaluate(main=>main.scrollTop)).toBe(0);
  await page.setViewportSize({width:844,height:390});
  await expect(page.locator('#mast [data-nav="pet"]')).toBeVisible();
  await page.setViewportSize({width:320,height:568});
  await page.locator('#phone-navigation [data-nav="pet"]').tap();
  await expect(page.locator('#pet-care')).toBeVisible();
});
