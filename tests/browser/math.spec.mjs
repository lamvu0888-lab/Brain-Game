import {test,expect} from '@playwright/test';
import {componentPage,mountScene,assertNoOverflow,collectErrors} from './helpers.mjs';
import {orderFor} from '../../docs/math-rules.mjs';

test('solve ten illustrated math missions with their actual controls',async({page})=>{
  test.setTimeout(150000);
  const errors=collectErrors(page);
  await componentPage(page,['style.css','math.css']);
  for(const kind of ['cookie','penguin','array','boxes','apple','pizza','shop','bridge','clock','rocket']){
    const ctx={grade:2,level:2,seed:17},o=orderFor(kind,ctx);
    await mountScene(page,'math.js','mathGames',kind,ctx);
    const act=(k,i)=>page.locator('[data-act="'+k+'"]'+(typeof i==='number'?'[data-i="'+i+'"]':'')).first().click();
    const times=async(n,fn)=>{for(let i=0;i<n;i++)await fn(i);};
    if(kind==='cookie'||kind==='penguin'){
      await act('check');
      expect(await page.evaluate(()=>window.sceneResult.mistakes.length)).toBe(1);
      for(let i=0;i<o.groups;i++)await times(o.each,()=>act('feed',i));
    }
    if(kind==='array')for(const [field,n] of [['rows',o.groups],['columns',o.each]])await times(n-1,()=>page.locator('[data-act="up"][data-field="'+field+'"]').click());
    if(kind==='boxes')await times(o.groups,()=>act('pack'));
    if(kind==='apple'){await times(o.needed,i=>act('pick',i));await times(o.gift,()=>act('gift'));}
    if(kind==='pizza')await times(o.covered,i=>page.locator('[data-act="slice"][data-i="'+i+'"]').first().press('Enter'));
    if(kind==='shop'){
      await times(o.qty+1,i=>act('scan',i));await act('check');
      let due=o.due;
      for(const coin of [25,10,5,1]){
        if(await page.locator('[data-act="coin"][data-i="'+coin+'"]').count()){
          await times(Math.floor(due/coin),()=>act('coin',coin));due%=coin;
        }
      }
    }
    if(kind==='bridge'||kind==='rocket'){
      let mask=1;
      while(mask<2**o.pieces.length && o.pieces.reduce((n,v,i)=>n+((mask & (1<<i))?v:0),0)!==o.goal)mask++;
      for(let i=0;i<o.pieces.length;i++)if(mask & 1<<i)await act('part',i);
    }
    if(kind==='clock'){
      await act('hour');await times(Math.floor(o.time/60),()=>act('tick'));
      await act('minute');await times((o.time%60)/o.step,()=>act('tick'));
    }
    await assertNoOverflow(page); await act('check');
    await expect.poll(()=>page.evaluate(()=>window.sceneResult.completion.length),{message:kind}).toBe(1);
  }
  expect(errors).toEqual([]);
});
test('drag a cookie to a customer and restore that unfinished plate',async({page})=>{
  await componentPage(page,['style.css','math.css']);
  await mountScene(page,'math.js','mathGames','cookie');
  const source=page.locator('[data-source="food"]').first(),plate=page.locator('[data-act="feed"]').first();
  await source.dragTo(plate);
  await expect.poll(()=>page.evaluate(()=>window.sceneResult.draft.plates?.[0])).toBe(1);
  const draft=await page.evaluate(()=>window.sceneResult.draft);
  await mountScene(page,'math.js','mathGames','cookie',{draft});
  await expect(plate).toHaveAccessibleName(/1 cookies/);
  await page.locator('[data-act="return"]').click();await plate.click();
  expect(await page.evaluate(()=>window.sceneResult.draft.plates[0])).toBe(0);
});
