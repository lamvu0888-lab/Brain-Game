import {test,expect} from '@playwright/test';
import {componentPage,assertNoOverflow,collectErrors} from './helpers.mjs';
async function openRoom(page,where='pet'){
  await componentPage(page,['style.css','pet4.css']);
  await page.evaluate(async(view)=>{
    window.petProfile=JSON.parse(localStorage.getItem('test-pet'))||{pet:'puppy',petName:'Sprig',stars:100,sfx:false,records:{},outfit:'teal'};
    const {renderPet4}=await import('./pets4.js');
    renderPet4(document.querySelector('#host'),window.petProfile,{save:()=>localStorage.setItem('test-pet',JSON.stringify(window.petProfile)),walk:()=>window.walked=true},view);
  },where);
}
test('pet responds to care, has visible posed art and fetches the thrown toy',async({page})=>{
  const errors=collectErrors(page);await openRoom(page);
  const stage=page.locator('[data-pet-scene]'),body=stage.locator('.p4-body');
  await expect(body).toHaveJSProperty('complete',true);expect(await body.evaluate(i=>i.naturalWidth)).toBeGreaterThan(200);
  const size=await body.boundingBox();expect(size.width).toBeGreaterThan(110);expect(size.height).toBeGreaterThan(100);
  await page.locator('[data-care=bath]').click();await expect(stage).toHaveAttribute('data-pose','splash');await expect(stage.locator('.p4-bubble')).toHaveCount(14);
  await page.locator('[data-care=sleep]').click();await expect(body).toHaveAttribute('src',/puppy-sleep.webp/);
  await page.locator('[data-touch-pet]').click();await expect(stage).toHaveAttribute('data-pose','stretch');
  await page.locator('[data-room=playground]').click();await page.locator('[data-care=fetch]').click();await page.locator('[data-toss]').click();
  await expect(page.locator('[data-pet-note]')).toContainText('brought the ball');await page.locator('[data-care=seek]').click();
  await page.locator('button[data-find]:has(.p4-peek)').click();await expect(page.locator('[data-pet-note]')).toContainText('Found you');
  await page.locator('[data-care=jump]').click();for(let i=0;i<3;i++)await page.locator('[data-hop="'+i+'"]').click();
  await expect(page.locator('[data-pet-note]')).toContainText('cleared all three');await assertNoOverflow(page);expect(errors).toEqual([]);
});
test('shop preview, spending, equip, savings and companion names persist',async({page})=>{
  const errors=collectErrors(page);await openRoom(page,'fashion');
  await page.locator('[data-product=scarf]').click();await expect(page.locator('.p4-fitting .p4-neck')).toHaveAttribute('src',/item-scarf.webp/);
  await page.locator('[data-buy=scarf]').click();await expect(page.locator('.p4-coins')).toContainText('70');
  await page.locator('[data-equip=scarf]').click();await page.locator('[data-product=hat]').click();await expect(page.locator('[data-buy=hat]')).toBeDisabled();
  await page.locator('[data-goal=hat]').click();await expect(page.locator('[for=p4saving]')).toContainText('70 / 80');
  await page.locator('[data-room=adopt]').click();await page.locator('[data-preview-pet=rabbit]').click();
  await page.locator('[data-newpet-name]').fill('Fern');await page.locator('[data-adopt=rabbit]').click();await expect(page.locator('.p4-caption')).toContainText('Fern');
  await openRoom(page);await expect(page.locator('.p4-body')).toHaveAttribute('src',/rabbit.webp/);await expect(page.locator('.p4-neck')).toHaveAttribute('src',/item-scarf.webp/);
  expect(await page.evaluate(()=>window.petProfile.stars)).toBe(70);await assertNoOverflow(page);expect(errors).toEqual([]);
});
test('drag a bowl onto the companion and stroke its head',async({page})=>{
  await openRoom(page);const tool=await page.locator('[data-care=feed]').boundingBox(),pet=await page.locator('[data-touch-pet]').boundingBox();
  const x=pet.x+pet.width*.5,y=pet.y+pet.height*.35;
  await page.mouse.move(tool.x+tool.width*.5,tool.y+tool.height*.5);await page.mouse.down();await page.mouse.move(x,y,{steps:7});await page.mouse.up();
  await expect(page.locator('[data-pet-scene]')).toHaveAttribute('data-pose','nibble');
  await page.mouse.move(x-15,y);await page.mouse.down();await page.mouse.move(x+22,y+6,{steps:5});await page.mouse.up();
  await expect(page.locator('[data-pet-scene]')).toHaveAttribute('data-pose','nuzzle');
});
