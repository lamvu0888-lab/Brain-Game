import {test,expect} from '@playwright/test';
import {cinemaBooks} from '../../docs/cinema4-data.js';
import {componentPage,mountScene,collectErrors,assertNoOverflow} from './helpers.mjs';

test('cinematic stories finish before assessment, preserve a revisit, and accept five kinds of response',async({page})=>{
 test.setTimeout(130000);
 const errors=collectErrors(page);await componentPage(page,['style.css','cinema4.css']);
 const act=a=>page.locator('[data-film="'+a+'"]').click();
 for(const id of Object.keys(cinemaBooks)){
   const book=cinemaBooks[id];
   await mountScene(page,'cinema4.js','cinemaGames',id);
   await act('mode-2');await act('begin');
   for(const p of book.pages){
     await expect(page.getByRole('heading',{name:p.name,exact:true})).toBeVisible();
     await expect(page.locator('.film-assessment')).toHaveCount(0);
     await act('look');await expect(page.locator('.film-note')).toHaveText(p.hotspot.discovery);
     await expect(page.locator('.film-camera > img')).toHaveJSProperty('complete',true);
     expect(await page.locator('.film-camera > img').evaluate(img=>img.naturalWidth)).toBeGreaterThan(400);
     await act('next');
   }
   for(const [index,q] of book.questions.entries()){
     await expect(page.getByRole('heading',{name:q.prompt,exact:true})).toBeVisible();
     if(index===0){
       await act('review');await expect(page.locator('.film-panel h2')).toHaveText(book.pages[q.page].name);
       const draft=await page.evaluate(()=>window.sceneResult.draft);
       await mountScene(page,'cinema4.js','cinemaGames',id,{draft});await act('return');
     }
     if(q.kind==='choice')await page.getByRole('button',{name:q.right,exact:true}).click();
     if(q.kind==='picture')await page.getByRole('button',{name:book.pages[q.right].name,exact:true}).click();
     if(q.kind==='order'){await act('step-2');await act('undo');for(let i=0;i<q.steps.length;i++)await act('step-'+i);await act('check');}
     if(['short','number'].includes(q.kind)){await page.locator('#film-response').fill(q.kind==='number'?String(q.right):q.answers[0]);await page.getByRole('button',{name:'Check answer'}).click();}
     await expect(page.locator('.film-insight')).toContainText(q.why);await act('advance');
   }
   expect(await page.evaluate(()=>window.sceneResult.completion)).toHaveLength(1);
   const evidence=await page.evaluate(()=>window.sceneResult.draft.evidence);expect(evidence).toHaveLength(book.questions.length);expect(evidence[0].lookedBack).toBe(true);
   await assertNoOverflow(page);
 }
 expect(errors).toEqual([]);
});
test('read-along requests each chapter, and a developing reader can choose to reveal a word bank',async({page})=>{
 await componentPage(page,['style.css','cinema4.css']);const id='gardenbook',book=cinemaBooks[id];
 await mountScene(page,'cinema4.js','cinemaGames',id);
 await page.locator('[data-film="mode-1"]').click();await page.locator('[data-film="begin"]').click();
 expect(await page.evaluate(()=>window.sceneResult.spoken)).toContain(book.pages[0].text);
 await page.locator('[data-film="next"]').click();
 expect(await page.evaluate(()=>window.sceneResult.spoken)).toContain(book.pages[1].text);
 await mountScene(page,'cinema4.js','cinemaGames',id,{level:1,draft:{phase:'quiz',mode:'Read by Myself',q:book.questions.length-1}});
 await page.getByRole('button',{name:'Show a word bank'}).click();await page.getByRole('button',{name:'patient',exact:true}).click();
 await expect(page.locator('#film-response')).toHaveValue('patient');
 await page.getByRole('button',{name:'Check answer'}).click();
 expect(await page.evaluate(()=>window.sceneResult.draft.evidence.at(-1).lookedBack)).toBe(true);
});
