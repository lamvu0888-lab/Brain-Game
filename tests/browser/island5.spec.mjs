import {listenForTakes,expectTake} from './voice-observer.mjs';
import {recordings} from '../../docs/audio-bank5.js';
import {test,expect} from '@playwright/test';
import {returningExplorer,openSolo} from './helpers.mjs';

test('offline voice bank starts a real chapter and the correct generated math recording with no device voices',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},getVoices:()=>[]}}));
 await listenForTakes(page);
 await returningExplorer(page,{stars:81});
 await page.goto('./classic.html');
 await page.locator('[data-enable-sound]').click();
 await openSolo(page,'cookie');
 await expectTake(page,'math:Bake for');
 await page.locator('[data-back]').click();
 await page.locator('[data-books]').click();await page.locator('[data-title="birthdaybook"]').click();await page.locator('[data-film=begin]').click();
 await expectTake(page,Object.keys(recordings).find(k=>recordings[k]==='birthdaybook-1'));
 await page.locator('[data-nav=parents]').click();await page.locator('#cq-answer').fill('54');await page.locator('[data-gate] button').click();
 await page.getByText('Sound and motion',{exact:true}).click();
 await page.locator('[data-audio-test="voice"]').click();
 await expectTake(page,'Welcome to Adventure Island. Can you hear me?');
 await expect(page.locator('.sound-diagnostics')).toContainText('village.mp3');
 await page.locator('[data-audio-test="music"]').click();await expect(page.locator('.sound-diagnostics')).toContainText(/music-(sunny-harbor|bakery-bounce|lantern-library|meadow-parade)/);
 await page.locator('[data-audio-test="effects"]').click();await expect(page.locator('.sound-diagnostics')).toContainText('success');
 await expect(page.locator('.stars b')).toHaveText('81');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}))});
 const range=await page.evaluate(async()=>{const r=await fetch('./assets/sound5/success.mp3',{headers:{Range:'bytes=0-63'}});return [r.status,(await r.arrayBuffer()).byteLength]});
 expect(range).toEqual([206,64]);
});

test('shop has its own tab and the free art studio saves editable strokes per explorer',async({page})=>{
 await returningExplorer(page);await page.goto('./classic.html');await page.locator('[data-nav=shop]').click();
 await expect(page.locator('[data-product]').first()).toBeVisible();
 async function studio(){await page.locator('[data-nav=play]').click();await page.locator('[data-vt=directory]').click();await page.locator('[data-direct=workshop]').click();await page.locator('[data-vt=studio]').click()}
 await studio();await page.locator('[data-stamp]').click();await expect(page.locator('.park-table polyline')).toHaveCount(1);
 await page.reload();await studio();await expect(page.locator('.park-table polyline')).toHaveCount(1);
 await page.locator('[data-undo]').click();await expect(page.locator('.park-table polyline')).toHaveCount(0);
 await page.locator('[data-out]').click();await page.locator('[data-vt=golf]').click();
 const cup=await page.locator('.park-table ellipse').boundingBox();await page.mouse.click(cup.x+cup.width/2,cup.y+cup.height/2);
 await expect(page.getByRole('status').filter({hasText:'In the cup'})).toBeVisible()
});

test('market drag follows the finger and a cancelled or outside drop never scans a product',async({page})=>{
 await returningExplorer(page);await page.goto('./classic.html');await openSolo(page,'shop');
 const q=page.locator('[data-grocery]').first(),scanner=page.locator('[data-scanner]');
 await q.scrollIntoViewIfNeeded();const b=await q.boundingBox();await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2+12,b.y+b.height/2);
 await expect(page.locator('.island-drag')).toBeVisible();await q.dispatchEvent('pointercancel',{pointerId:1});await page.mouse.up();await expect(q).toBeEnabled();
 await q.dragTo(scanner);await expect(q).toBeDisabled();
});

test('a rejected sound reports the asset and the next gesture can recover an interrupted context',async({page})=>{
 await page.addInitScript(()=>{
   let contexts=[];
   class TestContext{
     state='interrupted';calls=0;
     constructor(){contexts.push(this)}
     async resume(){this.calls++;if(this.calls===1)throw Error('Interrupted by test');this.state='running';this.onstatechange?.()}
     createGain(){return {gain:{value:1},connect(){}}}
     createMediaElementSource(){return {connect(){}}}
   }
   Object.defineProperty(window,'AudioContext',{configurable:true,value:TestContext});
   const original=HTMLMediaElement.prototype.play;
   HTMLMediaElement.prototype.play=function(){
     if(this.src.endsWith('/success.mp3'))return Promise.reject(new DOMException('Missing reward sample','NotSupportedError'));
     return original.call(this);
   };
   window.testContexts=contexts;
 });
 await returningExplorer(page);await page.goto('./classic.html');await page.locator('[data-nav=parents]').click();
 await page.locator('#cq-answer').fill('54');await page.locator('[data-gate] button').click();await page.getByText('Sound and motion',{exact:true}).click();
 await page.locator('[data-audio-test=effects]').click();
 await expect(page.locator('.sound-diagnostics')).toContainText('Missing reward sample');
 expect(await page.evaluate(()=>window.testContexts.some(c=>c.state==='running'&&c.calls>=2))).toBe(true);
 await page.locator('[data-audio-test=voice]').click();
 await expect(page.locator('.sound-diagnostics')).toContainText('voice-test');
});

test('move a cottage, turn it immediately and undo without changing the balance',async({page})=>{
 await returningExplorer(page,{stars:28});await page.goto('./classic.html');
 await page.locator('[data-vt=grounds]').click();await page.locator('[data-vt=edit]').click();
 const empty=page.locator('.vt-empty').first(),lot=await empty.getAttribute('data-lot'),target=page.locator('[data-lot="'+lot+'"]');
 await page.locator('[data-piece=cottage]').dragTo(target);await expect(target).toHaveClass(/vt-built/);
 await page.locator('[data-vt=rotate]').click();await target.click();await expect(target).toHaveCSS('--facing','-1');
 await page.locator('[data-vt=undo-layout]').click();await expect(target).toHaveCSS('--facing','1');
 await expect(page.locator('.stars b')).toHaveText('28')
});
