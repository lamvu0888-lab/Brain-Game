import {test,expect} from '@playwright/test';
import {returningExplorer,collectErrors,assertNoOverflow} from './helpers.mjs';
test.use({deviceScaleFactor:1,serviceWorkers:'block'});
test('measure, choose, save a bridge and complete all five destination projects by touch',async({page},info)=>{
 test.skip(info.project.name!=='phone-webkit'&&info.project.name!=='phone-chromium');
 test.setTimeout(420000);page.setDefaultTimeout(45000);
 const errors=collectErrors(page);
 await returningExplorer(page,{stars:7,sunbeam7:{stops:{},lessons:{},history:[],build:{},care:{},settings:{quality:'low',audio:false},pet:'Moss'}});
 const ready=()=>page.waitForFunction(()=>!!window.bqQA&&!document.getElementById('loading'));
 const tap=name=>page.getByRole('button',{name,exact:true}).first().tap();
 const save=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')).profiles[0].sunbeam7.passport);
 const context=page.locator('#context');
 const arrived=async()=>{
   await page.waitForFunction(()=>{const c=document.getElementById('context');return !c.hidden&&c.textContent!=='Stop walking'});
 };
 const act=async()=>{
   await arrived();await context.tap();await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>done(true))));await arrived();
 };
 const go=async name=>{await page.locator('#guide').tap();await tap('World map');await tap(name);await arrived()};
 await page.goto('./#qa');await ready();
 await go('Crystal Lake');await act();
 await expect(context).toHaveText('Choose a board');
 const board=async n=>{await act();await tap(n+' m board');await arrived();await expect(context).toHaveText('Place '+n+' m');await act()};
 await board(3);
 expect((await save()).lengths).toEqual([3]);
 await page.reload();await ready();await go('Crystal Lake');await board(3);
 expect((await save()).bridge).toBe(true);
 await expect(context).toHaveText('Cross the bridge');
 await act();
 await expect(page.locator('#region')).toHaveText('Whispering Forest');
 expect((await save()).earned.bridge).toBe(5);
 for(const [id,name] of Object.entries({farm:'Happy Farm',beach:'Sunny Beach',mountain:'Adventure Mountain',city:'Discovery City',dream:'Dream Island'})){
  await page.locator('#region').tap();await tap(name);
  await arrived();
  await assertNoOverflow(page);
  for(const bits of [1,3,7]){await act();expect((await save()).projects[id].pieces,name).toBe(bits)}
  await act();expect((await save()).projects[id].done,name).toBe(true);
  expect((await save()).earned[id]).toBe(5);
 }
 await page.locator('#region').tap();await tap('Sunbeam Village');
 await expect(page.locator('#stars')).toHaveText('37');
 expect(errors).toEqual([]);
});
