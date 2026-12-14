import {test,expect} from '@playwright/test';
import {returningExplorer,openSolo,assertNoOverflow} from './helpers.mjs';

test('wide village artwork reaches both edges and its map controls still zoom',async({page},info)=>{
  test.skip(!info.project.name.startsWith('desktop'),'Desktop map framing regression');
  await page.setViewportSize({width:1280,height:820});
  await returningExplorer(page,{stars:81});
  await page.goto('./classic.html');
  const viewport=page.locator('.vt-viewport').first();
  await expect(viewport).toBeVisible();
  const spans=()=>viewport.evaluate(port=>({
    frame:port.parentElement.clientWidth,
    viewport:port.getBoundingClientRect().width,
    stage:port.querySelector('.vt-stage').getBoundingClientRect().width,
    display:port.clientWidth
  }));
  const base=await spans();
  expect(base.frame-base.viewport).toBeLessThanOrEqual(1);
  expect(base.stage).toBeCloseTo(base.display,0);
  await page.getByRole('button',{name:'Zoom in',exact:true}).click();
  expect((await spans()).stage).toBeGreaterThan(base.stage);
  await page.getByRole('button',{name:'Zoom out',exact:true}).click();
  expect((await spans()).stage).toBeCloseTo(base.stage,0);
  await expect(page.locator('.stars b')).toHaveText('81');
});

test('small-screen pizza shows the ingredient beside the board at a usable touch size',async({page},info)=>{
  test.skip(!info.project.name.startsWith('phone'),'Small-screen ingredient framing');
  await page.setViewportSize({width:320,height:568});
  await returningExplorer(page);
  await page.goto('./classic.html');
  await openSolo(page,'pizza');
  const source=page.getByRole('button',{name:'Drag tomatoes to a slice or tap a slice'});
  const photo=source.locator('img');
  await expect(photo).toHaveAttribute('src','./assets/island5/tomato.svg');
  await expect.poll(()=>photo.evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
  const target=page.locator('.mm-pizzaboard');
  const [pickup,pizza,nav]=await Promise.all([
    source.boundingBox(),target.boundingBox(),page.locator('.main-nav').boundingBox()
  ]);
  expect(pickup.height).toBeGreaterThanOrEqual(44);
  expect(pickup.x+pickup.width).toBeLessThanOrEqual(pizza.x+1);
  expect(pickup.y+pickup.height).toBeLessThan(nav.y);
  await assertNoOverflow(page);
});

test('the mission board serves distinct local artwork for the pizza, market and word games',async({page},info)=>{
  test.skip(!info.project.name.startsWith('desktop'),'One browser suffices for local asset routing');
  await returningExplorer(page);
  await page.goto('./classic.html');
  await page.locator('[data-all]').click();
  for(const [id,art] of [['pizza','pizza'],['shop','market'],['word','library']]){
    const img=page.locator('.mission-list [data-game='+id+'] img');
    await expect(img).toHaveAttribute('src','./assets/island5/'+art+'.webp');
    await img.scrollIntoViewIfNeeded();
    await expect.poll(()=>img.evaluate(el=>el.naturalWidth)).toBeGreaterThan(0);
  }
});
