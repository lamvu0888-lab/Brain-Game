import {test,expect} from '@playwright/test';
import {returningExplorer,collectErrors,assertNoOverflow} from './helpers.mjs';

// Only one project needs this full WebGL walkthrough. Use real taps throughout,
// consulting the stage's read-only QA projection to locate the three baskets.
test.use({serviceWorkers:'block',deviceScaleFactor:1});

test('town phone opens Action park and saves a Rainbow Hoops win',async({page},info)=>{
  test.skip(info.project.name!=="tablet-chromium","Tablet touch walkthrough.");
  test.setTimeout(145_000);
  page.setDefaultTimeout(24_000);
  const errors=collectErrors(page);
  await returningExplorer(page,{stars:17,sunbeam7:{stops:{},lessons:{},history:[],build:{},care:{},
    settings:{intro:true,quality:'low',audio:false},pet:'Pip'}});
  const ready=()=>page.waitForFunction(()=>window.bqQA&&!document.getElementById('loading'),null,{timeout:40_000});
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')).profiles[0]);
  async function verifyWin(){
    await expect(page.locator('#stars')).toContainText('20');
    const profile=await saved();
    expect(profile.uid).toBe('legacy-explorer');
    expect(profile.stars).toBe(20);
    expect(profile.sunbeam7.adventure10.won['play/hoops']).toBe(3);
    expect(profile.sunbeam7.adventure10.games.sports.hoops).toBe(1);
  }

  await page.goto('./#qa',{waitUntil:'domcontentloaded'});
  await ready();
  await expect(page.locator('#stars')).toContainText('17');
  await page.locator('#phone').tap();
  await page.locator('.apps button').filter({hasText:'Action park'}).tap();
  await page.locator('[data-game="hoops"]').tap();
  const stage=page.frameLocator('#original-host iframe');
  await expect(stage.locator('#studio')).toBeVisible({timeout:20_000});
  const scene=()=>stage.locator('body').evaluate(()=>window.bqLesson?.());
  await expect.poll(async()=>(await scene())?.frame,{timeout:20_000}).toBeGreaterThanOrEqual(2);
  const bounds=await page.locator('#original-host iframe').boundingBox();
  const hoops=['Left hoop','Middle hoop','Right hoop'];
  for(const [index,name] of hoops.entries()){
    const {id,targets}=await scene();
    expect(id).toBe('hoops');
    const point=targets.find(t=>t.name===name);
    expect(point,name+' should be projected').toBeTruthy();
    await page.touchscreen.tap(bounds.x+point.x,bounds.y+point.y);
    if(index<2)await expect(stage.locator('.stage-note')).toContainText((index+1)+' of 3',{timeout:20_000});
  }
  await expect(stage.locator('.stage-prompt')).toContainText('Three baskets',{timeout:20_000});
  await stage.locator('#townback').tap();
  await expect(page.locator('#original-host')).toHaveCount(0);
  await expect(page.locator('#phone')).toBeVisible();
  await verifyWin();
  await page.reload({waitUntil:'domcontentloaded'});
  await ready();
  await verifyWin();
  await assertNoOverflow(page);
  expect(errors).toEqual([]);
});
