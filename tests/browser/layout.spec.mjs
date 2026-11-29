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
    await page.goto('./');
    await assertNoOverflow(page);
    for(const name of ['world','pet','parents','play']){
      await page.locator('[data-nav="'+name+'"]').click();
      await assertNoOverflow(page);
    }
    await page.locator('[data-all]').click();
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
