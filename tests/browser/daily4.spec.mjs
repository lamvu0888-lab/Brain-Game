import {test,expect} from '@playwright/test';
import {componentPage,assertNoOverflow} from './helpers.mjs';

test('daily board, any-order weekly tasks, settings and rest day work with touch controls',async({page})=>{
  await componentPage(page,['style.css','daily4.css']);
  await page.evaluate(async()=>{
    const mod=await import('./daily4.js');
    window.player={name:'Explorer',uid:'board-test',stars:10,records:{},recentIds:[],grades:{math:2,science:2,english:2}};
    const root=document.querySelector('#host');
    window.draw=()=>window.clean=mod.renderDaily4(root,window.player,{save(){},sound(){},say(){},startDaily:i=>window.chosen=['daily',i],startWeekly:i=>window.chosen=['weekly',i]});
    window.pref=()=>{window.clean();mod.renderDailyPreferences(root,window.player,()=>window.saved=true)};
    window.draw();
  });
  await page.getByRole('button',{name:'Begin adventure'}).click();
  expect(await page.evaluate(()=>window.chosen)).toEqual(['daily',0]);
  await page.getByRole('button',{name:'Weekly project',exact:true}).click();
  await page.locator('button[data-stop="3"]').click();
  expect(await page.evaluate(()=>window.chosen)).toEqual(['weekly',3]);
  await assertNoOverflow(page);
  await page.evaluate(()=>window.pref());
  await page.getByLabel('Daily adventure length').selectOption('20');
  await page.getByLabel('Pause daily adventures for vacation').check();
  await page.getByRole('button',{name:'Save daily plan'}).click();
  expect(await page.evaluate(()=>[window.saved,window.player.dailySettings.duration])).toEqual([true,20]);
  await page.evaluate(()=>window.draw());
  await expect(page.getByRole('heading',{name:'A day to wander'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Visit my village'})).toBeVisible();
  await assertNoOverflow(page);
});

import {returningExplorer} from './helpers.mjs';
import {orderFor} from '../../docs/math-rules.mjs';
test('a returning explorer finishes a real daily route, resumes an order and keeps a single bonus',async({page})=>{
  test.setTimeout(100000);
  await page.clock.setFixedTime(new Date('2026-11-20T12:00:00Z'));
  await returningExplorer(page,{favorite:'cookie',arithmeticWeight:100,wordWeight:0,
    dailySettings:{duration:10,weights:{math:100,science:0,english:0,logic:0},wordProblems:false,goal:7}});
  await page.goto('./classic.html');await page.locator('#start-daily').click();await page.locator('[data-go]').click();
  const player=()=>page.evaluate(()=>{const state=JSON.parse(localStorage.getItem('bq-web-v4'));return state.profiles[state.active];});
  let first=true;
  for(let i=0;i<4;i++){
    const {round}=await player(),o=orderFor(round.id,round);
    if(round.id==='cookie'||round.id==='penguin'){
      for(let group=0;group<o.groups;group++)for(let n=0;n<o.each;n++){
        await page.locator('[data-act="feed"][data-i="'+group+'"]').click();
        if(first){
          first=false;await page.locator('[data-back]').click();await page.reload();
          await page.locator('#start-daily').click();await page.locator('[data-go]').click();
          expect((await player()).round.draft.plates[0]).toBe(1);
        }
      }
    } else if(round.id==='array'){
      for(const [field,n] of [['rows',o.groups],['columns',o.each]])for(let step=1;step<n;step++)await page.locator('[data-act="up"][data-field="'+field+'"]').click();
    } else {
      expect(round.id).toBe('rocket');
      let mask=1;while(mask<2**o.pieces.length&&o.pieces.reduce((sum,v,k)=>sum+((mask&(1<<k))?v:0),0)!==o.goal)mask++;
      for(let j=0;j<o.pieces.length;j++)if(mask&(1<<j))await page.locator('[data-act="part"][data-i="'+j+'"]').click();
    }
    await page.locator('[data-act="check"]').click();await page.locator('#continue-mission').click();
    if(i<3)await page.locator('[data-go]').click();
  }
  const earned=await player();
  expect(earned.stars).toBe(140);expect(earned.learningCalendar.dayClaims['2026-11-20']).toBe(100);
  expect(earned.projectItems).toContain('forest-lantern');
  await expect(page.getByText('Earned 100 stars')).toBeVisible();
  await page.reload();await page.locator('#start-daily').click();
  await expect(page.locator('[data-go]')).toHaveCount(0);expect((await player()).stars).toBe(140);
});
