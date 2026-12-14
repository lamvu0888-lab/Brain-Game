import {test,expect} from '@playwright/test';
import {returningExplorer,collectErrors} from './helpers.mjs';

test('the walk opens an existing science mission and retains the explorer', async ({page})=>{
  const errors=collectErrors(page);
  await returningExplorer(page,{stars:28});
  await page.goto('./');
  await expect(page.locator('.rain-walk')).toHaveAttribute('href','./after-rain.html');
  const profile=()=>page.evaluate(()=>{
    const s=JSON.parse(localStorage.getItem('bq-web-v4'));
    return s.profiles[s.active];
  });
  const before=await profile();
  for (const id of ['weather','plant','shadow']){
    await page.goto('./index.html?walk='+id);
    await expect(page.locator('#gameplay > *').first()).toBeVisible();
    const after=await profile();
    expect(after.round.id).toBe(id);
    expect(after.uid).toBe(before.uid);
    expect(after.stars).toBe(before.stars);
    expect(new URL(page.url()).search).toBe('');
  }
  await page.goto('./index.html?walk=unknown');
  await expect(page.locator('#town')).toBeVisible();
  expect(errors).toEqual([]);
});

test('standalone street controls, field notes and science links',async({page},info)=>{
  test.skip(info.project.name!=='desktop-chromium','Run once with a WebGL 2 browser.');
  test.setTimeout(150000);
  const errors=collectErrors(page);
  await returningExplorer(page);
  await page.setViewportSize({width:810,height:515});
  await page.goto('./after-rain.html');
  await expect(page.locator('#loading')).toHaveCount(0,{timeout:90000});
  await page.keyboard.press('m');
  await expect(page.locator('#sound')).toHaveAttribute('aria-pressed','true');
  await page.keyboard.down('w');
  await expect(page.locator('body')).toHaveClass(/walking/,{timeout:20000});
  await page.keyboard.up('w');
  await page.keyboard.press('n');
  await page.locator('[data-q="1"]').click({timeout:20000});
  await page.locator('[data-answer="0"]').click();
  await expect(page.locator('#feedback')).not.toBeEmpty();
  await page.locator('[data-answer="2"]').click();
  await expect(page.locator('#count')).toHaveText('1 / 3');
  await expect(page.locator('#mission')).toHaveAttribute('href','./index.html?walk=plant');
  expect(errors).toEqual([]);
});
