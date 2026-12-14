import {test,expect} from '@playwright/test';
import {orderFor} from '../../docs/math-rules.mjs';
import {returningExplorer,collectErrors,assertNoOverflow} from './helpers.mjs';

test('finish a four-stop math day, buy a toy with the earned bonus and play fetch',async({page})=>{
  test.setTimeout(120000);
  await page.clock.setFixedTime(new Date('2026-11-16T12:00:00Z'));
  await returningExplorer(page,{uid:'d5',dailySettings:{duration:10,weights:{math:100,science:0,english:0,logic:0},factors:true,wordProblems:false,stories:false}});
  await page.emulateMedia({reducedMotion:'reduce'});
  const problems=collectErrors(page);
  const child=()=>page.evaluate(()=>{const x=JSON.parse(localStorage.getItem('bq-web-v4'));return x.profiles[x.active];});
  const act=(a,i)=>page.locator('[data-act="'+a+'"]'+(i===undefined?'':'[data-i="'+i+'"]')).first().click();
  await page.goto('./classic.html');await page.locator('#start-daily').click();
  await expect(page.locator('.dq-stops li')).toHaveCount(4);
  for(let index=0;index<4;index++){
    await page.locator('[data-stop="'+index+'"]').click();
    const {round}=await child(),id=round.id;
    const q=orderFor(id,round);
    if(id==='rocket'||id==='bridge'){
      let mask=1;
      while(mask<2**q.pieces.length&&q.pieces.reduce((n,v,i)=>n+((mask&(1<<i))?v:0),0)!==q.goal)mask++;
      expect(mask).toBeLessThan(2**q.pieces.length);
      for(let i=0;i<q.pieces.length;i++)if(mask&(1<<i))await act('part',i);
    }else if(id==='cookie'||id==='penguin'){
      for(let i=0;i<q.groups;i++)for(let j=0;j<q.each;j++)await act('feed',i);
    }else if(id==='array'){
      for(const [field,count] of [['rows',q.groups],['columns',q.each]])
        for(let j=1;j<count;j++)await page.locator('[data-act="up"][data-field="'+field+'"]').click();
    }else{throw new Error('Unexpected mission for saved daily settings and fixed date: '+id);}
    if(index===0){
      const saved=(await child()).round;
      await page.locator('[data-back]').click();await page.reload();
      await page.locator('#start-daily').click();await page.locator('[data-stop="0"]').click();
      expect((await child()).round.uid).toBe(saved.uid);
      expect((await child()).round.draft).toEqual(saved.draft);
    }
    await act('check');await page.locator('#continue-mission').click();
  }
  await expect(page.locator('[data-go]')).toHaveCount(0);
  const complete=await child();
  expect(complete.stars).toBe(140);
  expect(complete.projectItems.length).toBeGreaterThan(0);
  await page.reload();await page.locator('#start-daily').click();
  expect((await child()).stars).toBe(140);
  await page.locator('[data-nav="pet"]').click();
  await page.locator('.p4-nav [data-room="shop"]').click();
  await page.locator('[data-product="ball"]').click();await page.locator('[data-buy="ball"]').click();
  await expect(page.locator('[data-buy="ball"]')).toHaveCount(0);
  expect((await child()).stars).toBe(120);
  await page.reload();await page.locator('[data-nav="pet"]').click();
  await page.locator('.p4-nav [data-room="closet"]').click();
  const ball=page.locator('[data-equip="ball"]');
  if(await ball.getAttribute('aria-pressed')==='false')await ball.click();
  await expect(ball).toHaveAttribute('aria-pressed','true');
  await page.locator('.p4-nav [data-room="playground"]').click();
  await page.locator('[data-care="fetch"]').click();await page.locator('[data-toss]').click();
  await expect(page.locator('[data-pet-note]')).toContainText('brought the ball back');
  expect((await child()).stars).toBe(120);
  await assertNoOverflow(page);
  expect(problems).toEqual([]);
});
