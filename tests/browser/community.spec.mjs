import {test,expect} from '@playwright/test';
import {assertNoOverflow,collectErrors} from './helpers.mjs';

test('building placement and decoration survive a map visit and reload',async({page})=>{
  const errors=collectErrors(page);
  await page.goto('./');
  await page.locator('[data-nav="world"]').click();
  await page.getByRole('button',{name:'Build & decorate',exact:true}).click();
  await page.getByRole('button',{name:'Pine',exact:true}).click();
  await page.locator('[data-lot="2"]').click();
  await expect(page.locator('[data-lot="2"]')).toHaveAccessibleName('Plot 3, Pine');
  await page.getByRole('button',{name:'Cottage',exact:true}).click();
  await page.locator('[data-lot="7"]').click();
  await page.reload();
  await page.locator('[data-nav="world"]').click();
  await expect(page.locator('[data-lot="7"]')).toHaveAccessibleName('Plot 8, Cottage');
  await expect(page.locator('[data-lot="4"]')).toHaveAccessibleName('Plot 5, Empty meadow');
  await expect(page.locator('[data-lot="2"]')).toHaveAccessibleName('Plot 3, Pine');
  await assertNoOverflow(page);expect(errors).toEqual([]);
});

test('parent preferences, profile isolation and pet outfit persist',async({page})=>{
  await page.goto('./'); await page.locator('[data-nav="parents"]').click();
  await page.getByLabel('What is 9 × 6?').fill('54');
  await page.getByRole('button',{name:'Open settings'}).click();
  await page.getByRole('combobox',{name:'Math grade',exact:true}).selectOption('3');
  await page.getByText('Math settings',{exact:true}).click();
  await page.getByRole('combobox',{name:'Multiplication and division table',exact:true}).selectOption('7');
  await page.getByText('Explorers',{exact:true}).click();
  await page.getByLabel('New explorer').fill('River'); await page.getByRole('button',{name:'Add',exact:true}).click();
  await expect(page.getByRole('combobox',{name:'Math grade',exact:true})).toHaveValue('2');
  await page.locator('[data-nav="pet"]').click();
  await page.locator('[data-jacket="plum"]').click();await assertNoOverflow(page);
  const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v3')));
  expect(state.active).toBe(1);expect(state.profiles[0].grades.math).toBe(3);
  expect(state.profiles[0].table).toBe(7);expect(state.profiles[1].grades.math).toBe(2);
  expect(state.profiles[1].outfit).toBe('plum');expect(state.profiles[0].outfit).toBe('teal');
});
