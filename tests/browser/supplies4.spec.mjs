import {test,expect} from '@playwright/test';
import {componentPage} from './helpers.mjs';
import {supplyOrder} from '../../docs/supplies4.js';

test('pack and deliver both two-step supply orders after pausing and correcting a count',async({page})=>{
  await componentPage(page,['style.css','supplies4.css']);
  const mount=(ctx,draft={})=>page.evaluate(async({ctx,draft})=>{
    window.stopSupply?.();
    const {suppliesGame}=await import('./supplies4.js');
    window.supplyTest={errors:0,done:0,draft};
    const root=document.querySelector('#host');
    window.stopSupply=suppliesGame({...ctx,root,draft,
      hint(){},say(){},sound(){},save(next){window.supplyTest.draft=next;},
      mistake(){window.supplyTest.errors++;},complete(){window.supplyTest.done++;}});
  },{ctx,draft});
  for(const seed of [2,5]){
    const ctx={seed,grade:2,level:2,table:3};
    const q=supplyOrder(ctx);
    await mount(ctx);
    await page.locator('[data-source]').dragTo(page.locator('[data-load="0"]'));
    expect(await page.evaluate(()=>window.supplyTest.draft.loads[0])).toBe(1);
    await page.locator('[data-check-loads]').click();
    expect(await page.evaluate(()=>window.supplyTest.errors)).toBe(1);
    await page.locator('[data-take="0"]').click();
    await page.locator('[data-row]').focus();await page.keyboard.press('Enter');
    if(q.each>1)await expect(page.locator('[data-row]')).toBeFocused();
    for(let row=1;row<q.each;row++)await page.locator('[data-row]').click();
    await page.locator('[data-check-loads]').click();
    await page.locator('[data-pack-object]').click();
    await page.locator('[data-return-object]').click();
    for(let j=0;j<q.change;j++)await page.locator('[data-move]').click();
    await expect(page.locator('[data-return-object] .su4-goods img')).toHaveCount(q.share?q.each+q.change:q.change);
    const save=await page.evaluate(()=>window.supplyTest.draft);
    await mount(ctx,save);
    await expect(page.locator('[data-moved]')).toHaveText(String(q.change));
    await page.getByLabel('Final quantity').fill(String(q.goal+1));
    await page.locator('.su4-form button').click();
    expect(await page.evaluate(()=>window.supplyTest.errors)).toBe(1);
    await page.getByLabel('Final quantity').fill(String(q.goal));
    await page.locator('.su4-form button').click();
    expect(await page.evaluate(()=>window.supplyTest.done)).toBe(1);
  }
});
