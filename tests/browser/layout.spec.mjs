import {returningExplorer} from './helpers.mjs';
import {test,expect} from '@playwright/test';
import {assertNoOverflow,collectErrors} from './helpers.mjs';

test('a narrow phone and a landscape phone can reach each activity and the map',async({page},info)=>{
  test.skip(!info.project.name.startsWith('phone'),'Phone orientation and small-screen coverage');
  test.setTimeout(90000);
  const errors=collectErrors(page);
  await returningExplorer(page);await page.goto('./');await page.emulateMedia({reducedMotion:'reduce'});
  for(const viewport of [{width:320,height:568},{width:844,height:390}]){
    await page.setViewportSize(viewport);
    await assertNoOverflow(page);
    for(const name of ['world','pet','parents','play']){
      await page.locator('[data-nav="'+name+'"]').click();
      await assertNoOverflow(page);
    }
    await page.locator('[data-all]').click();
    const ids=await page.locator('.mission-list [data-game]').evaluateAll(items=>items.map(b=>b.dataset.game));
    for(const id of ids){
      await page.locator('[data-game="'+id+'"]').click();
      await test.step(id+' at '+viewport.width+' px',()=>assertNoOverflow(page));
      await page.locator('[data-back]').click();await page.locator('[data-all]').click();
    }
    await page.locator('[data-back]').click();
  }
  expect(errors).toEqual([]);
});
