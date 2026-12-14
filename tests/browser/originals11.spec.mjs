import {test,expect} from '@playwright/test';
import {missions} from '../../docs/catalog.js';
import {gameLoaders} from '../../docs/mission-registry4.js';
import {originalTitles} from '../../docs/archive.js';
import {fieldProblem} from '../../docs/field-note.js';
import {cinemaBooks} from '../../docs/cinema4-data.js';
import {recordings} from '../../docs/audio-bank5.js';
import {componentPage,collectErrors,returningExplorer} from './helpers.mjs';
import {listenForTakes,expectTake} from './voice-observer.mjs';

// An isolated portal host lets the browser exercise every original lesson
// without requiring a second 3D GPU context for each route.
test.use({serviceWorkers:'block'});
async function openHost(page){
 const errors=collectErrors(page);
 await returningExplorer(page,{stars:18,sunbeam7:{settings:{audio:false},stops:{market:{stars:5}}}});
 await componentPage(page,['quest7.css']);
 await page.evaluate(async()=>{
   const {launchOriginal}=await import('./archive.js');
   window.returned=0;
   window.openActivity=id=>launchOriginal(id,()=>window.returned++);
 });
 const frame=page.frameLocator('#original-host iframe');
 const launch=async id=>{
   expect(await page.evaluate(id=>window.openActivity(id),id)).toBe(true);
   await expect(frame.locator('body')).toHaveAttribute('data-world',id);
   await expect(frame.locator('[data-return-world]')).toBeVisible();
   await expect(frame.locator('#phone-navigation')).toBeEmpty();
   await expect(frame.locator('#screen')).not.toBeEmpty();
 };
 const close=async()=>{
   await frame.locator('[data-return-world]').click();
   await expect(page.locator('#original-host')).toHaveCount(0);
 };
 const profile=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')).profiles[0]);
 return {errors,frame,launch,close,profile};
}

test('original scenes and extras can all open from 3D without leaving the game',async({page},info)=>{
 test.skip(info.project.name!=='phone-chromium','The full route inventory runs once.');
 test.setTimeout(210000);
 const {errors,frame,launch,close,profile}=await openHost(page);
 expect(Object.keys(missions).sort()).toEqual(Object.keys(gameLoaders).sort());
 for(const [id,title] of Object.entries(originalTitles))await test.step(title,async()=>{
   await launch(id);
   if(Object.hasOwn(missions,id)){
     await expect(frame.locator('.mission-head h1')).toHaveText(title);
     await expect(frame.locator('#gameplay')).not.toBeEmpty();
     await expect(frame.locator('[data-retry-scene]')).toHaveCount(0);
     expect((await profile()).round.id).toBe(id);
   }
   const width=await frame.locator('body').evaluate(b=>b.scrollWidth-b.clientWidth);
   expect(width,id).toBeLessThanOrEqual(1);
   await close();
 });
 expect(await page.evaluate(()=>window.returned)).toBe(Object.keys(originalTitles).length);
 expect((await profile()).sunbeam7.stops.market.stars).toBe(5);
 expect(errors).toEqual([]);
});

test('activity portal keeps story position, assessment hints and drawing edits together with world progress',async({page})=>{
 const {errors,frame,launch,close,profile}=await openHost(page);
 expect(await page.evaluate(()=>window.openActivity('__proto__'))).toBe(false);
 await launch('drawing');
 await frame.locator('[data-stamp]').click();
 await close();
 await launch('cookie');
 await frame.locator('#pip-hint').click();
 const round=(await profile()).round;
 expect(round.hints).toBe(1);
 await close();
 await launch('books');
 await frame.locator('[data-title=birthdaybook]').click();
 await frame.locator('[data-film=begin]').click();
 const draft=(await profile()).round;
 await close();
 await launch('birthdaybook');
 await expect(frame.locator('#gameplay')).not.toBeEmpty();
 expect((await profile()).round.uid).toBe(draft.uid);
 expect((await profile()).round.draft).toEqual(draft.draft);
 await close();
 await launch('cookie');
 const resumed=await profile();
 expect(resumed.round.uid).toBe(round.uid);
 expect(resumed.round.hints).toBe(1);
 expect(resumed.stars).toBe(18);
 expect(resumed.sunbeam7.stops.market.stars).toBe(5);
 await close();
 await launch('drawing');
 await expect(frame.locator('.park-table polyline')).toHaveCount(1);
 await close();
 expect(errors).toEqual([]);
});

test('answers resume and award the active explorer once, preserving the other profile',async({page})=>{
 const {errors,frame,launch,close,profile}=await openHost(page);
 await page.evaluate(async()=>{
   const {load,makeProfile,persist}=await import('./journal.js');
   const state=load();
   state.profiles.push(makeProfile('Lake'));
   state.profiles[1].stars=72;
   state.profiles[0].grades.math=3;
   if(!persist(state))throw Error('Profile setup failed');
 });
 await launch('check');
 const {round}=await profile(),q=fieldProblem(round);
 expect(round.grade).toBe(3);
 await expect(frame.locator('.fieldcheck p')).toHaveText(q.note);
 const box=frame.locator('#note-answer');
 await box.fill(String(q.answer));
 await close();
 await launch('resume');
 await expect(box).toHaveValue(String(q.answer));
 await frame.locator('.fieldcheck button').click();
 await expect(frame.locator('.award')).toContainText('+10 stars');
 await frame.locator('#continue-mission').click();
 await expect(page.locator('#original-host')).toHaveCount(0);
 await launch('check');
 await close();
 const after=await profile();
 expect(after.records['check@3']).toMatchObject({total:1,independent:1});
 expect(after.stars).toBe(28);
 expect(after.round.uid).not.toBe(round.uid);
 const sibling=await page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')).profiles[1]);
 expect(sibling).toMatchObject({stars:72,records:{},round:null});
 expect(errors).toEqual([]);
});

test('the bookshelf opens every chapter and the companion room can reach every pet activity',async({page},info)=>{
 test.skip(!info.project.name.startsWith('phone-'),'Use the smallest layout for nested navigation.');
 test.setTimeout(90000);
 const {errors,frame,launch,close}=await openHost(page);
 await launch('books');
 for(const id of [...Object.keys(cinemaBooks),'missing-fossil','story','nonfiction']){
   await frame.locator('[data-title="'+id+'"]').click();
   if(id==='missing-fossil'){
     await expect(frame.locator('[data-fossil-heading]')).toHaveText('The Missing Fossil');
     await expect(frame.locator('[data-fossil-action=go]')).toHaveCount(3);
   }else if(id==='story'||id==='nonfiction'){
     for(const book of id==='story'?['dragon','mia']:['pool']){
       await frame.locator('[data-rd=book-'+book+']').click();
       await expect(frame.locator('[data-rd=book-'+book+']')).toHaveClass(/selected/);
     }
     await frame.locator('[data-rd=begin]').click();
     await expect(frame.locator('.rd-prose')).not.toBeEmpty();
   }else{
     await expect(frame.locator('.film-cover h2')).toHaveText(cinemaBooks[id].title);
     await frame.locator('[data-film=begin]').click();
     await expect(frame.locator('.film-scene')).toBeVisible();
   }
   await frame.locator('[data-back]').click();
   await expect(frame.locator('.film-shelf')).toBeVisible();
 }
 await close();
 await launch('pet');
 for(const room of ['adopt','closet','playground','shop','fashion','pet']){
   const nav=room==='fashion'?'.p4-categories':'.p4-nav';
   await frame.locator(nav+' [data-room='+room+']').click();
   await expect(frame.locator('.p4-view-'+room)).toBeVisible();
 }
 await close();
 expect(errors).toEqual([]);
});

test('the world mute switch also controls generated math narration and story recordings',async({page},info)=>{
 test.skip(!info.project.name.startsWith('phone-'),'Exercise touch audio in both browser engines.');
 await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},getVoices:()=>[]}}));
 await listenForTakes(page);
 const {errors,frame,launch,close,profile}=await openHost(page);
 const child=()=>page.frames().find(f=>f.url().includes('classic.html#world='));
 await launch('cookie');
 await frame.locator('#listen').click();
 await expect(frame.locator('#response')).toContainText('muted');
 expect(await child().evaluate(()=>window.voiceIntervals.length)).toBe(0);
 await frame.locator('[data-voice]').click();
 await expectTake(child(),'math:Bake for');
 await close();
 expect((await profile()).sunbeam7.settings.audio).toBe(true);
 await launch('birthdaybook');
 await frame.locator('[data-film=begin]').click();
 await expectTake(child(),Object.keys(recordings).find(k=>recordings[k]==='birthdaybook-1'));
 await frame.locator('[data-voice]').click();
 await close();
 expect((await profile()).sunbeam7.settings.audio).toBe(false);
 expect(errors).toEqual([]);
});

test('a weekly project still returns to its own journal after a tab switch',async({page},info)=>{
 test.skip(!info.project.name.startsWith('phone-'),'Check both mobile browser engines.');
 const {errors,frame,launch,close,profile}=await openHost(page);
 await launch('daily');
 await frame.locator('[data-dqtab=week]').click();
 await frame.locator('[data-go]').click();
 const task=(await profile()).round;
 expect(task.schedule.weekly).toBe(true);
 await expect(frame.locator('[data-back]')).toContainText('Weekly project');
 await frame.locator('[data-back]').click();
 await expect(frame.locator('[data-dqtab=week]')).toHaveAttribute('aria-pressed','true');
 await close();
 await launch('weekly');
 await frame.locator('[data-go]').click();
 expect((await profile()).round.uid).toBe(task.uid);
 await close();
 expect(errors).toEqual([]);
});
