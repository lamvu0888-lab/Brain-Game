import {test,expect} from '@playwright/test';
import {returningExplorer,collectErrors,assertNoOverflow} from './helpers.mjs';
test.use({deviceScaleFactor:1,serviceWorkers:'block'});
test('choose a panda, cycle, play a duet, make a picnic, and visit the reading garden',async({page},info)=>{
 test.skip(!['phone-webkit','phone-chromium'].includes(info.project.name));
 test.setTimeout(360000);page.setDefaultTimeout(50000);
 const errors=collectErrors(page);
 await returningExplorer(page,{stars:8,sunbeam7:{stops:{},lessons:{},history:[],build:{},care:{},settings:{quality:'low',audio:false},pet:'Moss'}});
 const tap=name=>page.getByRole('button',{name,exact:true}).first().tap();
 const snapshot=()=>page.evaluate(()=>window.bqQA());
 const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')).profiles[0]);
 const shot=async name=>{
  if(!process.env.BQ_CAPTURE)return;
  await page.waitForTimeout(600);
  await page.screenshot({path:process.env.BQ_CAPTURE+'-'+name+'.png'});
 };
 const ready=()=>page.waitForFunction(()=>!!window.bqQA&&!document.getElementById('loading'));
 const phase=id=>page.waitForFunction(id=>window.bqQA().phase===id,id);
 await page.setViewportSize({width:824,height:476});
 await page.goto('./#qa');await ready();await shot('town');
 await page.locator('#pet').tap();await tap('Choose 3D pet');await tap('Bamboo · Panda cub');
 expect((await snapshot()).species3D).toBe('panda');
 await page.locator('#cycle').tap();
 expect((await snapshot()).riding).toBe(true);
 const pad=await page.locator('#stick').boundingBox();
 await page.touchscreen.tap(pad.x+pad.width*.5,pad.y+12);
 await shot('bike');await page.locator('#cycle').tap();
 await page.locator('#guide').tap();await shot('guide');await tap('Meet friends');
 await tap('Bella · Piano duet');await tap('Piano duet');
 await shot('piano');await tap('Sound');await tap('Play with Bella');await phase('repeat');
 for(const key of [0,2,4]){
   const {x,y}=(await snapshot()).targets['key:'+key];
   await page.touchscreen.tap(x,y+10);
 }
 await phase('done');await tap('Leave');
 expect((await saved()).sunbeam7.passport.earned.piano).toBe(2);
 await page.locator('#guide').tap();await tap('Play together');await tap('Make a picnic');
 await shot('kitchen');
 for(const label of ['Open fridge','Take berries','Open cupboard','Take banana','Slice','Mix'])await tap(label);
 await phase('share');
 for(let i=0;i<6;i++){
  await tap(i%2?'Friend’s cup':'My cup');
  await page.waitForFunction(n=>window.bqQA().score===n,i+1);
 }
 await tap('Serve');await phase('again');await tap('Leave');
 expect((await saved()).sunbeam7.passport.earned.picnic).toBe(2);
 await expect(page.locator('#stars')).toHaveText('12');
 await page.reload();await ready();
 expect((await snapshot()).species3D).toBe('panda');
 await page.locator('#guide').tap();await tap('World map');await shot('map');await tap('Learning Hall');
 await page.waitForFunction(()=>window.bqQA().location==='hall');
 await shot('hall');await assertNoOverflow(page);
 const {x,y}=(await snapshot()).targets['trail:books'];
 await page.touchscreen.tap(x,y);
 await page.locator('#sheet [data-original=gardenbook]').tap();
 const frame=page.frameLocator('#original-host iframe');
 await frame.locator('.stage-actions').getByRole('button',{name:'Open the book',exact:true}).waitFor();
 await expect(frame.locator('.stage-touch')).toBeVisible();
 await expect(frame.locator('.stage-prompt')).toContainText('garden gate');
 await shot('book');await frame.locator('[data-return-world]').first().tap();
 await page.locator('#original-host').waitFor({state:'detached'});
 expect((await snapshot()).location).toBe('hall');
 expect(errors).toEqual([]);
});
