import {test,expect} from '@playwright/test';
import {componentPage,mountScene,assertNoOverflow,collectErrors} from './helpers.mjs';
import {puzzleOrder} from '../../docs/extra.js';

test('walk to a numbered map marker, recover from a miss and open the treasure',async({page})=>{
 const errors=collectErrors(page),params={grade:3,level:3,seed:11};
 const o=puzzleOrder('treasure',params);
 await componentPage(page,['extra.css']);await mountScene(page,'extra.js','extraGames','treasure',params);
 const wrong=(o.index+1)%o.numbers.length;
 await page.locator('[data-xa="mark"][data-n="'+wrong+'"]').click();
 await page.getByRole('button',{name:'Dig at '+o.numbers[wrong],exact:true}).click();
 expect(await page.evaluate(()=>window.sceneResult.mistakes.length)).toBe(1);
 await page.locator('[data-xa="mark"][data-n="'+o.index+'"]').click();
 await page.getByRole('button',{name:'Dig at '+o.answer,exact:true}).click();
 await expect.poll(()=>page.evaluate(()=>window.sceneResult.completion.length)).toBe(1);
 await assertNoOverflow(page);expect(errors).toEqual([]);
});

test('build a stained-glass silhouette, lift a misplaced tile and resume the window',async({page})=>{
 const errors=collectErrors(page),params={grade:3,level:2,seed:7};
 const o=puzzleOrder('mosaic',params);
 await componentPage(page,['extra.css']);await mountScene(page,'extra.js','extraGames','mosaic',params);
 for(let id=0;id<o.pieces.length;id++){
  await page.getByRole('button',{name:'Choose tile '+(id+1),exact:true}).click();
  for(let i=0;i<(4-o.starts[id])%4;i++)await page.getByRole('button',{name:'Rotate tile'}).click();
  const y=o.layout.findIndex(v=>v.includes(o.labels[id])),x=o.layout[y].indexOf(o.labels[id]);
  const slot=page.locator('[data-xa="pane"][data-x="'+x+'"][data-y="'+y+'"]');
  await slot.click();
  if(id===0){
    await slot.click();await expect(slot).toHaveClass(/empty/);
    const tile=page.getByRole('button',{name:'Choose tile 1',exact:true});
    await tile.dragTo(slot);
    await expect(slot).toHaveClass(/fitted/);
    const draft=await page.evaluate(()=>window.sceneResult.draft);
    await mountScene(page,'extra.js','extraGames','mosaic',{...params,draft});
    await expect(slot).toHaveClass(/fitted/);
  }
 }
 await page.getByRole('button',{name:'Hang finished window'}).click();
 await expect.poll(()=>page.evaluate(()=>window.sceneResult.completion.length)).toBe(1);
 await assertNoOverflow(page);expect(errors).toEqual([]);
});

test('build a measured tower with narrower floors above wider ones',async({page})=>{
 const errors=collectErrors(page),params={grade:4,level:2,seed:17};
 const o=puzzleOrder('tower',params);
 await componentPage(page,['extra.css']);await mountScene(page,'extra.js','extraGames','tower',params);
 expect(await page.locator('.xe-game').evaluate(el=>el.offsetHeight)).toBeGreaterThan(300);
 for(const id of o.solution)await page.locator('[data-xa="floor"][data-n="'+id+'"]').click();
 await page.getByRole('button',{name:'Lift top floor'}).click();
 await page.locator('[data-xa="floor"][data-n="'+o.solution.at(-1)+'"]').click();
 await page.getByRole('button',{name:'Open lookout'}).click();
 await expect.poll(()=>page.evaluate(()=>window.sceneResult.completion.length)).toBe(1);
 await assertNoOverflow(page);expect(errors).toEqual([]);
});
