import {returningExplorer} from './helpers.mjs';
import {test,expect} from '@playwright/test';
import {orderFor} from '../../docs/math-rules.mjs';
import {fieldProblem} from '../../docs/field-note.js';

test('complete a short island picnic with a fresh independent notebook problem',async({page})=>{
  await returningExplorer(page);await page.goto('./classic.html');
  await page.locator('[data-nav="parents"]').click();await page.locator('#cq-answer').fill('54');
  await page.getByRole('button',{name:'Open settings'}).click();
  await page.getByRole('combobox',{name:'Adventure length',exact:true}).selectOption('5');
  await page.locator('[data-back]').click();await page.locator('#start-adventure').click();
  const current=()=>page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('bq-web-v4'));return db.profiles[db.active]});
  for(const kind of ['cookie','penguin']){
    const {round}=await current(), order=orderFor(kind,round);
    expect(round.id).toBe(kind);
    for(let i=0;i<order.groups;i++)for(let n=0;n<order.each;n++)await page.locator('[data-act="feed"][data-i="'+i+'"]').click();
    await page.locator('[data-act="check"]').click();
    await page.locator('#continue-mission').click();
  }
  const {round}=await current();expect(round.id).toBe('check');expect(round.source).toBe('penguin');
  const check=fieldProblem(round);
  await page.locator('#note-answer').fill(String(check.answer+1));await page.getByRole('button',{name:'Save answer'}).click();
  await expect(page.locator('#response')).toBeVisible();
  await page.locator('#note-answer').fill(String(check.answer));
  await page.locator('[data-back]').click();await page.reload();await page.locator('#start-adventure').click();
  await expect(page.locator('#note-answer')).toHaveValue(String(check.answer));
  await page.getByRole('button',{name:'Save answer'}).click();
  await expect(page.getByRole('heading',{name:'Adventure complete!'})).toBeVisible();
  const finished=await current();
  expect([finished.stars,finished.finishedTrips,finished.route]).toEqual([30,1,null]);
  expect(finished.records['check@2'].independent).toBe(0);
  expect(finished.records['penguin@2'].independent).toBe(1);
  await page.locator('#continue-mission').click();await page.reload();
  await expect(page.locator('#start-adventure')).toContainText('Quick Adventure');
  expect((await current()).stars).toBe(30);
});
