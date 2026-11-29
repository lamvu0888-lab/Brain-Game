import {test,expect} from '@playwright/test';
import {componentPage,mountScene,assertNoOverflow} from './helpers.mjs';
import {caseFor} from '../../docs/reading-data.js';
test('choose, file and seal the contextual vocabulary case',async({page})=>{
  const seed=5, grade=2,c=caseFor(grade,seed);
  await componentPage(page,['style.css','reading.css']);
  await mountScene(page,'reading.js','readingGames','vocab',{seed,grade});
  for(const [i,tile] of c.tiles.entries()){
    await page.locator('[data-rd="tile'+i+'"]').click();
    await page.locator('[data-rd="file'+tile.type+'"]').click();
  }
  await page.locator('[data-rd="seal"]').click();
  expect(await page.evaluate(()=>window.sceneResult.completion)).toHaveLength(1);
  await assertNoOverflow(page);
});
