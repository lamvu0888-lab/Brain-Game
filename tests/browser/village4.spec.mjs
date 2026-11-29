import {test,expect} from '@playwright/test';
import {componentPage,collectErrors,assertNoOverflow} from './helpers.mjs';
async function town(page,mode='play'){
 await componentPage(page,['style.css','village4.css']);
 await page.evaluate(async mode=>{
  const [v,j]=await Promise.all([import('./village4.js'),import('./journal.js')]);
  const p=window.villageProfile=j.makeProfile('Explorer');p.stars=650;p.reducedMotion=true;p.pet='puppy';p.house='treehouse';
  window.calls=[];window.closeVillage=v.renderVillage4(document.querySelector('#host'),p,{save:()=>localStorage.setItem('test-town',JSON.stringify(p)),play:id=>window.calls.push(id),pet:id=>window.calls.push(id),book:()=>window.calls.push('shelf'),say:()=>{},sound:()=>{}},{mode});
 },mode);
}
test('town guide, path movement, direct entry and a furnished home',async({page})=>{
 const errors=collectErrors(page);await town(page);const hero=page.locator('.vt-explorer');
 const first=await hero.getAttribute('style');await page.locator('.vt-stage').click({position:{x:20,y:60}});await expect.poll(()=>hero.getAttribute('style')).not.toBe(first);
 await page.getByRole('button',{name:'Switch to night'}).click();await expect(page.locator('.vt-map-wrap')).toHaveClass(/vt-night/);
 await page.getByRole('button',{name:'Zoom in'}).click();await page.getByRole('button',{name:'Zoom out'}).click();
 await page.locator('[data-place=bakery]').click();await page.locator('[data-game=cookie]').click();
 expect(await page.evaluate(()=>window.calls)).toContain('cookie');await page.locator('[data-vt=town]').click();
 await page.locator('[data-vt=directory]').click();await page.locator('[data-direct=market]').click();await page.locator('[data-vt=fashion]').click();
 expect(await page.evaluate(()=>window.calls)).toContain('fashion');await page.locator('[data-vt=town]').click();
 await page.locator('[data-vt=grounds]').click();await page.getByRole('button',{name:'Inside my home'}).click();
 await page.getByRole('button',{name:'Arrange furniture'}).click();await page.locator('[data-buy-room=lamp]').click();
 await page.locator('[data-room-slot="2"]').click();await expect(page.locator('[data-room-slot="2"]')).toHaveAccessibleName('Floor lamp, spot 3');
 await assertNoOverflow(page);expect(errors).toEqual([]);
});
test('purchasing, upgrading, construction, districts and day mode operate without changing another profile',async({page})=>{
 const errors=collectErrors(page);await town(page,'world');
 await page.getByRole('button',{name:'Build & decorate'}).click();await page.locator('[data-vt=shop]').click();
 await page.locator('[data-buy=cookie]').click();await page.locator('[data-lot="2"]').click();
 await page.getByRole('button',{name:'Finish building'}).click();await page.locator('[data-lot="2"]').click();
 await page.locator('[data-vt=upgrade]').click();await expect(page.locator('[data-game=boxes]')).toBeVisible();
 await page.locator('[data-vt=grounds]').click();await page.locator('[data-vt=lands]').click();await page.locator('[data-vt=expand][data-id=forest]').click();await expect(page.getByRole('heading',{name:'Fernwood Forest'})).toBeVisible();
 await page.getByRole('button',{name:'Build & decorate'}).click();await page.getByRole('button',{name:'Cottage',exact:true}).or(page.getByRole('button',{name:'Treehouse',exact:true})).click();await page.locator('[data-lot="16"]').click();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('test-town')));
 expect(saved.town4.lots['16']).toBe('cottage');expect(saved.town4.levels.cookie).toBe(2);expect(saved.stars).toBe(225);
 await assertNoOverflow(page);expect(errors).toEqual([]);
});
test('portrait town camera, villager and catch-and-release guide work at phone size',async({page})=>{
 const errors=collectErrors(page);
 await page.setViewportSize({width:390,height:844});
 await town(page);
 const port=page.locator('.vt-viewport');
 const closeHeight=(await port.boundingBox()).height;
 await page.getByRole('button',{name:'Whole map'}).click();
 expect(closeHeight/(await port.boundingBox()).height).toBeGreaterThan(1.28);
 await page.getByRole('button',{name:'Talk to the village gardener'}).click();
 await expect(page.getByRole('status')).toContainText('Fern');
 await page.locator('[data-vt=directory]').click();
 await expect(page.locator('[data-direct]')).toHaveCount(7);
 await page.locator('[data-direct=harbor]').click();
 await page.getByRole('button',{name:'Go fishing'}).click();
 await page.getByRole('button',{name:'Cast beside the pier'}).click();
 for(let i=0;i<3;i++) await page.locator('[data-fish=reel]').click();
 await expect(page.getByRole('heading',{name:'Atlantic mackerel'})).toBeVisible();
 await page.getByRole('button',{name:'Release fish'}).click();
 await expect(page.locator('.vt-fish-guide .discovered')).toHaveCount(1);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('test-town')).stars)).toBe(650);
 await page.getByRole('button',{name:'Penguin pier'}).click();
 await expect(page.getByRole('button',{name:'Go fishing'})).toBeVisible();
 await assertNoOverflow(page);
 expect(errors).toEqual([]);
});
