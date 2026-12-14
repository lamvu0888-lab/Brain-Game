import {test,expect} from '@playwright/test';
import {assertNoOverflow} from './helpers.mjs';

const active=page=>page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('bq-web-v4'));return s.profiles[s.active]});
const manage=async page=>{
  await page.locator('[data-nav="parents"]').click();
  await page.locator('#cq-answer').fill('54');await page.getByRole('button',{name:'Open settings'}).click();
  await page.getByText('Manage profile and backups',{exact:true}).click();
};
test('new explorer chooses a character, adopts a companion and walks home after a reload',async({page})=>{
  await page.goto('./classic.html');await expect(page.locator('#arrival-name')).toBeVisible();
  await page.locator('#arrival-name').fill('Juniper');await page.locator('[data-arrival-next]').click();
  await page.locator('[data-choose-explorer="cartographer"]').click();await page.locator('[data-arrival-next]').click();
  await expect(page.locator('[data-choose-pet]')).toHaveCount(6);
  await page.locator('[data-choose-pet="rabbit"]').click();await page.locator('#arrival-pet-name').fill('Pebble');
  await page.reload();await expect(page.locator('#arrival-pet-name')).toHaveValue('Pebble');
  await expect(page.locator('[data-choose-pet="rabbit"]')).toHaveAttribute('aria-pressed','true');
  await page.locator('[data-arrival-next]').click();await page.locator('[data-choose-house="treehouse"]').click();
  await page.locator('[data-arrival-next]').click();await expect(page.locator('[data-arrival-finish]')).toBeDisabled();
  await page.locator('[data-arrival-walk]').click();await page.locator('[data-arrival-finish]').click();
  await expect(page.locator('#start-daily')).toBeVisible();
  const p=await active(page);expect([p.name,p.pet,p.petName,p.house,p.explorer,p.grades.math,p.onboardingComplete]).toEqual(['Juniper','rabbit','Pebble','treehouse','cartographer',2,true]);
  await page.reload();await expect(page.locator('#start-daily')).toBeVisible();await assertNoOverflow(page);
});
test('parent backs up, renames, restores beside the original, and confirms a full reset on the copy',async({page})=>{
  await page.addInitScript(()=>{if(!localStorage.getItem('bq-web-v1'))localStorage.setItem('bq-web-v1',JSON.stringify({stars:80,grade:3,done:{plant:1}}))});
  await page.goto('./classic.html');await manage(page);
  await page.locator('[data-rename] input').fill('Fern');await page.getByRole('button',{name:'Save name'}).click();
  const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Export explorer backup'}).click();
  const path=await (await dl).path();
  await page.locator('[data-import]').setInputFiles(path);
  await page.locator('[data-restore]').click();
  const list=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')));
  const two=await list();expect(two.profiles.length).toBe(2);expect(two.active).toBe(1);expect(two.profiles[1].uid).not.toBe(two.profiles[0].uid);
  await page.getByText('Manage profile and backups',{exact:true}).click();
  await page.locator('[data-reset="entire"]').click();
  await page.locator('[data-confirm-name]').fill('Different');await page.locator('[data-confirm-reset]').click();
  await expect(page.locator('[data-confirm-message]')).toContainText('as shown');
  await page.locator('[data-confirm-name]').fill('Fern');await page.locator('[data-confirm-reset]').click();
  await expect(page.locator('#arrival-name')).toBeVisible();const after=await list();
  expect(after.profiles[1].stars).toBe(0);expect(after.profiles[1].onboardingComplete).toBe(false);expect(after.profiles[0]).toEqual(two.profiles[0]);
});
