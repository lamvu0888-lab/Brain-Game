import {test,expect} from '@playwright/test';
import {assertNoOverflow,collectErrors,returningExplorer} from './helpers.mjs';
import {missions} from '../../docs/catalog.js';
import {cinemaBooks} from '../../docs/cinema4-data.js';
import {fieldProblem} from '../../docs/field-note.js';
import {progress} from '../../world/gameplay.mjs';

// Exercise the actual WebGL host and child document together. No game methods
// are invoked by the test. The read-only QA view checks that the same explorer
// stays in place and the renderer resumes once the lesson closes.
test.use({serviceWorkers:'block'});
test('Learn keeps an illustrated chapter, awards an original assessment and returns to the same 3D session',async({page},info)=>{
 test.skip(!['desktop-chromium','phone-chromium','phone-webkit'].includes(info.project.name),'Desktop and both mobile engines cover this flow.');
 test.setTimeout(195000);
 page.setDefaultTimeout(30000);
 if(info.project.name==='desktop-chromium')await page.setViewportSize({width:900,height:610});
 const errors=collectErrors(page);
 const world=progress({});
 world.settings={audio:false,quality:'low',intro:true};
 world.stops.bakery={stars:10,grade:2,date:1,errors:0,hints:0};
 await returningExplorer(page,{stars:46,sunbeam7:world});
 const profile=()=>page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('bq-web-v4'));return s.profiles[s.active]});
 const qa=()=>page.evaluate(()=>window.bqQA());
 const ready=async()=>{
   await page.waitForFunction(()=>!!window.bqQA&&!document.getElementById('loading'),null,{timeout:60000});
   await expect(page.locator('#learning')).toBeVisible();
   await assertNoOverflow(page);
 };
 const host=page.locator('#original-host');
 const lesson=page.frameLocator('#original-host iframe');
 const tab=text=>page.locator('#sheet').getByRole('button',{name:text,exact:true}).click();
 const launch=async id=>{
   await page.locator('[data-original="'+id+'"]').click();
   await expect(lesson.locator('.mission-head h1')).toHaveText(missions[id].title,{timeout:15000});
   expect((await qa()).embedded).toBe(true);
 };
 await page.goto('./#qa');
 await ready();
 const before=await qa(),originalDocument=await page.evaluateHandle(()=>document);
 const back=async(button='[data-return-world]')=>{
   const paused=(await qa()).serial;
   await lesson.locator(button).click();
   await expect(host).toHaveCount(0,{timeout:15000});
   await page.waitForFunction(n=>!window.bqQA().embedded&&window.bqQA().serial>n,paused);
   await expect(page.locator('#sheet')).not.toBeVisible();
   await expect(page.locator('#notice')).not.toContainText('Progress changed');
   expect(await page.evaluate(doc=>document===doc,originalDocument)).toBe(true);
   const after=await qa();
   expect(after.location).toBe(before.location);
   expect(after.player).toEqual(before.player);
   expect(after.mode).toBe('explore');
 };

 await expect(page.locator('#stars')).toHaveText('46');
 await page.locator('#learning').click();
 const ids=await page.locator('[data-original]').evaluateAll(nodes=>nodes.map(n=>n.dataset.original));
 expect(ids.sort()).toEqual(Object.keys(missions).sort());
 await tab('Stories');
 await launch('gardenbook');
 await lesson.locator('[data-film=mode-1]').click();
 await lesson.locator('[data-film=begin]').click();
 await lesson.locator('[data-film=next]').click();
 const chapter=(await profile()).round;
 expect(chapter.draft).toMatchObject({page:1,mode:'Read Along'});
 await back();

 await page.locator('#learning').click();
 await tab('Math');
 await launch('check');
 const round=(await profile()).round,task=fieldProblem(round);
 await expect(lesson.locator('.fieldcheck p')).toHaveText(task.note);
 await lesson.locator('#note-answer').fill(String(task.answer));
 await lesson.locator('.fieldcheck button').click();
 await expect(lesson.locator('.award')).toContainText('+10 stars');
 await back('#continue-mission');
 await expect(page.locator('#stars')).toHaveText('56');
 const earned=await profile();
 expect(earned.stars).toBe(56);
 expect(earned.records['check@2']).toMatchObject({total:1,independent:1});
 expect(earned.paused['solo:gardenbook'].uid).toBe(chapter.uid);
 expect(earned.sunbeam7.stops.bakery).toEqual(world.stops.bakery);

 await page.locator('#learning').click();
 await tab('Stories');
 await expect(page.locator('[data-original=gardenbook]')).toHaveClass(/bookmarked/);
 await launch('gardenbook');
 const heading=lesson.locator('[data-film-heading]');
 await expect(heading).toHaveText(cinemaBooks.gardenbook.pages[1].name);
 expect((await profile()).round.uid).toBe(chapter.uid);
 await back();
 await originalDocument.dispose();

 await page.reload();await ready();
 await expect(page.locator('#stars')).toHaveText('56');
 await page.locator('#guide').click();
 await tab('Continue my activity');
 await expect(heading).toHaveText(cinemaBooks.gardenbook.pages[1].name,{timeout:15000});
 await lesson.locator('[data-return-world]').click();
 await expect(host).toHaveCount(0);
 expect((await profile()).round.uid).toBe(chapter.uid);
 await expect(page.locator('#sheet')).not.toBeVisible();
 expect(errors).toEqual([]);
});
