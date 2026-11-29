import {test,expect} from '@playwright/test';
import {componentPage,mountScene,assertNoOverflow,collectErrors} from './helpers.mjs';
import {labOrder} from '../../docs/science-model.mjs';

test('eight science investigations progress from prediction to tested observation',async({page})=>{
 const errors=collectErrors(page);
 await componentPage(page,['science.css']);
 for(const kind of ['plant','animal','water','float','magnet','shadow','circuit','space']){
   await mountScene(page,'science.js','scienceGames',kind);
   const order=labOrder(kind,2,2,17);
   const press=(action,value)=>page.locator('[data-lab-action="'+action+'"]'+(value?'[data-value="'+value+'"]':'')).first().click();
   const predict={plant:'The supplied tray', animal:order.home,water:order.result,float:order.floats?'Float':'Sink',magnet:order.pull?'It will move':'It will stay',shadow:order.target,circuit:order.wire,space:order.route?.[0]};
   await press('predict',predict[kind]);
   if(kind==='plant'){await press('plant');await press('supply');for(let i=0;i<3;i++)await press('day');}
   if(kind==='animal'){await press('home',order.home);await press('meal',order.food);}
   if(kind==='space')for(const planet of order.route)await press('planet',planet);
   if(kind==='circuit'){await press('bridge',order.wire);await press('switch');await press('test');}
   if(kind==='float')await press('release');
   if(['water','magnet','shadow'].includes(kind)){
     const v=kind==='water'?order.target:kind==='magnet'?90:order.target==='Larger'?160:300;
     await page.locator('[type="range"]').evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));},String(v));
     await press('test');
   }
   await press('log');
   expect(await page.evaluate(()=>window.sceneResult.completion.length),kind).toBe(1);
   await assertNoOverflow(page);
 }
 expect(errors).toEqual([]);
});
