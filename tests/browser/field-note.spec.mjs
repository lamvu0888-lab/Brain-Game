import {test,expect} from '@playwright/test';
import {componentPage,assertNoOverflow} from './helpers.mjs';
test('independent transfer note accepts a typed solution after a retry and restores the child’s draft',async({page})=>{
  await componentPage(page,['style.css']);
  const solution=await page.evaluate(async()=>{
    const {fieldProblem,fieldCheck}=await import('./field-note.js');
    const ctx={grade:2,level:2,seed:61,table:3,source:'cookie',draft:{entry:'1'},root:document.querySelector('#host'),
      save:d=>window.fieldDraft=d,say(){},hint(){},mistake:()=>window.fieldErrors++,complete:why=>window.fieldSuccess=why};
    window.fieldErrors=0;
    window.restartField=()=>fieldCheck({...ctx,draft:window.fieldDraft});
    fieldCheck(ctx);
    return fieldProblem(ctx);
  });
  const box=page.getByLabel('Your answer');await expect(box).toHaveValue('1');
  await box.fill(String(solution.answer+1));await page.getByRole('button',{name:'Save answer'}).click();
  expect(await page.evaluate(()=>window.fieldErrors)).toBe(1);
  await page.evaluate(()=>window.restartField());
  await expect(box).toHaveValue(String(solution.answer+1));await box.fill(String(solution.answer));await box.press('Enter');
  await expect.poll(()=>page.evaluate(()=>window.fieldSuccess)).toBe(solution.why);
  await assertNoOverflow(page);
});
