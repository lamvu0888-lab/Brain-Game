import {test,expect} from '@playwright/test';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {serveAdventure} from '../../tools/serve.mjs';
import {returningExplorer,assertNoOverflow} from './helpers.mjs';

const profile=page=>page.evaluate(()=>{
 const s=JSON.parse(localStorage.getItem('bq-web-v4'));return s.profiles[s.active];
});
const chapter=async page=>{
 await page.getByRole('button',{name:'Story library',exact:true}).click();
 await page.getByRole('button',{name:/The Missing Fossil/}).click();
};
const pick=(page,name)=>page.getByRole('button',{name,exact:true}).click();

test('weekly museum opens a permanent chapter that resumes offline from the Story Loft after rollover',async({page})=>{
 const server=createServer(serveAdventure);
 server.listen(0,'127.0.0.1');await once(server,'listening');
 const url='http://127.0.0.1:'+server.address().port+'/Brain-Game/classic.html';
 try{
   await page.clock.setFixedTime(new Date('2026-12-08T15:00:00Z'));
   await returningExplorer(page,{stars:83,pet:'rabbit',petName:'Juniper',voice:false,reducedMotion:true});
   await page.goto(url);
   await page.evaluate(async()=>{
     await navigator.serviceWorker.ready;
     if(!navigator.serviceWorker.controller)await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
   });
   await page.locator('#start-daily').click();
   await pick(page,'Weekly project');
   await expect(page.getByRole('heading',{name:'Build a Dinosaur Museum'})).toBeVisible();
   await pick(page,'Open The Missing Fossil');
   await page.getByRole('button',{name:/The age of the rocks/}).click();
   await pick(page,'The lower layer');
   await expect(page.getByText('Clue collected: Rock-layer map.',{exact:false}).first()).toBeVisible();
   await pick(page,'Choose another room');
   await page.getByRole('button',{name:/The fossil drawer/}).click();
   await pick(page,'A fresh leaf from the path');
   await expect(page.getByText('Look for the clue from long ago.',{exact:false}).first()).toBeVisible();
   expect((await profile(page)).stars).toBe(83);
 }finally{
   const closed=once(server,'close');server.close();server.closeAllConnections();await closed;
 }
 await page.clock.setFixedTime(new Date('2026-12-15T15:00:00Z'));
 await page.reload();
 // Visit the new weekly board so the previous weekly drafts have actually rolled over.
 await page.locator('#start-daily').click();
 await pick(page,'Weekly project');
 await expect(page.getByRole('button',{name:'Open The Missing Fossil'})).toHaveCount(0);
 await page.locator('[data-back]').click();
 await chapter(page);
 await expect(page.getByRole('heading',{name:'The fossil drawer',exact:true})).toBeVisible();
 await expect(page.getByLabel('Clues collected')).toHaveAttribute('value','1');
 await expect(page.getByText('Juniper',{exact:true})).toBeVisible();
 await pick(page,'Teach me');
 await expect(page.getByText('Fossils can preserve remains of living things, or traces they left behind.',{exact:false})).toBeVisible();
 await pick(page,'Back to the question');
 await pick(page,'A leaf shape preserved in rock');
 await pick(page,'Try a new example');
 await pick(page,'A trail of ancient tracks in rock');
 await expect(page.getByText('Tracks show where the animal walked.',{exact:false}).first()).toBeVisible();
 await pick(page,'Choose another room');
 await page.getByRole('button',{name:/The skeleton workbench/}).click();
 await pick(page,'At the head');
 await expect(page.getByRole('img',{name:/the skull has a round eye opening/})).toBeVisible();
 await expect(page.locator('.fossil-fitted')).toHaveCSS('animation-name','none');
 await pick(page,'Open the finished exhibit');
 await expect(page.getByRole('heading',{name:'The Fossil Exhibit'})).toBeVisible();
 await assertNoOverflow(page);
 const p=await profile(page);
 expect(p.stars).toBe(83);expect(p.pet).toBe('rabbit');
 expect(p.missingFossil.clues.traces.transfer).toBe(true);
 expect(p.learningCalendar.week.stops.every(s=>!s.done)).toBe(true);
});

test('museum speaks bundled narration with device speech disabled, and offers captions and pause/replay',async({page})=>{
 await page.addInitScript(()=>{
   Object.defineProperty(window,'speechSynthesis',{configurable:true,value:undefined});
   window.museumAudio={plays:[],paused:[]};
   const nativePlay=HTMLMediaElement.prototype.play,nativePause=HTMLMediaElement.prototype.pause;
   HTMLMediaElement.prototype.play=function(){
      const name=this.src.split('/').at(-1);
      const result=nativePlay.call(this);
      if(name?.startsWith('fossil-'))result?.then(()=>window.museumAudio.plays.push(name),()=>{});
      return result;
   };
   HTMLMediaElement.prototype.pause=function(){
      if(this.src.includes('/fossil-'))window.museumAudio.paused.push(this.src.split('/').at(-1));
      return nativePause.call(this);
   };
 });
 await returningExplorer(page,{voice:true,sfx:false,music:false,audio5:{auto:false}});
 await page.goto('./classic.html');await chapter(page);
 await pick(page,'Listen');
 await expect.poll(()=>page.evaluate(()=>window.museumAudio.plays)).toContain('fossil-intro.mp3');
 await pick(page,'Pause narration');
 await expect(page.getByRole('button',{name:'Resume narration',exact:true})).toBeVisible();
 await pick(page,'Replay');
 await expect.poll(()=>page.evaluate(()=>window.museumAudio.plays.length)).toBeGreaterThanOrEqual(2);
 await page.getByRole('button',{name:/The fossil drawer/}).click();
 await pick(page,'Teach me');
 await expect(page.getByText('Fossils can preserve remains of living things, or traces they left behind.',{exact:false})).toBeVisible();
 await pick(page,'Listen');
 await expect.poll(()=>page.evaluate(()=>window.museumAudio.plays)).toContain('fossil-traces.mp3');
});
