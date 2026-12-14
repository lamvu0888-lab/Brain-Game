import {listenForTakes,expectTake} from './voice-observer.mjs';
import {test,expect} from '@playwright/test';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {serveAdventure} from '../../tools/serve.mjs';
import {returningExplorer,openSolo} from './helpers.mjs';

test('Pizza Restaurant plays bundled audio and resumes a saved order offline',async({page})=>{
  await listenForTakes(page);
  await page.addInitScript(()=>{
    window.pizzaAudio=[];
    document.addEventListener('bq:audio-status',event=>{
      if(event.detail?.asset==='pizza-reward'&&event.detail.effects==='playing')window.pizzaAudio.push({asset:'pizza-reward.mp3',state:'playing'});
    });
    const realPlay=HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play=function(){
      const source=this.src;
      if(/\/(pizza-|music-)/.test(source))window.pizzaAudio.push({asset:source.split('/').pop(),state:'requested'});
      return realPlay.call(this).then(()=>{
        if(/\/(pizza-|music-)/.test(source))window.pizzaAudio.push({asset:source.split('/').pop(),state:'playing'});
      },error=>{
        if(/\/(pizza-|music-)/.test(source))window.pizzaAudio.push({asset:source.split('/').pop(),state:error?.name,message:error?.message});
        throw error;
      });
    };
  });
  await returningExplorer(page,{stars:81,voice:true,sfx:true});
  const origin=createServer(serveAdventure);
  origin.listen(0,'127.0.0.1');await once(origin,'listening');
  const url='http://127.0.0.1:'+origin.address().port+'/Brain-Game/classic.html';
  async function disconnect(){
    if(!origin.listening)return;
    const closed=once(origin,'close');origin.close();origin.closeAllConnections();await closed;
  }
  try{
    await page.goto(url);
    const webAudio=await page.evaluate(()=>!!(window.AudioContext||window.webkitAudioContext));
    await page.locator('[data-enable-sound]').click();
    await page.evaluate(async()=>{
      await navigator.serviceWorker.ready;
      if(!navigator.serviceWorker.controller)await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
    });
    await openSolo(page,'pizza');
    await expect.poll(()=>page.evaluate(()=>window.pizzaAudio.some(x=>x.asset.startsWith('music-')&&x.state==='playing'))).toBe(true);
    const notes=()=>page.evaluate(()=>window.pizzaAudio);
    const hasClip=async(id,state)=> (await notes()).some(x=>x.asset==='pizza-'+id+'.mp3'&&x.state===state);
    await page.locator('#listen').click();
    // Each order is a distinct interval in quests.mp3. Verify the actual
    // recording for this fraction, keeping the media-element fallback covered.
    if(webAudio)await expectTake(page,await page.locator('.mm-prompt').innerText());
    else await expect.poll(async()=>(await notes()).some(x=>x.asset.startsWith('pizza-order-')&&x.state==='playing')).toBe(true);
    const slices=page.locator('.mm-wedge');
    await page.locator('[data-chef]').dragTo(slices.first());
    await expect.poll(()=>hasClip('pickup','requested')).toBe(true);
    await expect.poll(()=>hasClip('place','playing')).toBe(true);
    await expect(page.locator('.mm-counter')).toContainText('1 /');
    // Disconnect the dedicated origin; WebKit protocol offline mode can block service-worker navigation.
    await disconnect();
    expect(await page.evaluate(async()=>{
      try{await fetch('./uncached-probe',{cache:'no-store'});return true}catch{return false;}
    })).toBe(false);
    await page.reload();
    const resume=page.locator('[data-resume]');
    if(await resume.count())await resume.click();
    await expect(slices.first()).toBeVisible();
    await expect(page.locator('.mm-counter')).toContainText('1 /');
    await expect(page.locator('.stars b')).toHaveText('81');
    const order=await page.locator('.mm-tools strong').innerText();
    const [num,den]=order.split('/').map(Number),required=(await slices.count())*num/den;
    expect(Number.isInteger(required)).toBeTruthy();
    for(let i=1;i<required;i++)await slices.nth(i).press('Enter');
    await page.getByRole('button',{name:/Bake and serve/}).click();
    await expect(page.getByRole('heading',{name:'Mission complete!'})).toBeVisible();
    // Windows WebKit may lack Web Audio and cannot decode a native media request
    // on a disconnected origin. Verify its playback request and cached bytes here;
    // the test below also exercises actual reward playback with the origin online.
    await expect.poll(async()=>(await notes()).filter(x=>x.asset==='pizza-reward.mp3').map(x=>x.state)).toContain(webAudio?'playing':'requested');
    expect(Number(await page.locator('.stars b').innerText())).toBeGreaterThan(81);
    const media=await page.evaluate(async()=>Promise.all(['pickup','place','reward'].map(async id=>{
      const r=await fetch('./assets/sound5/pizza-'+id+'.mp3',{headers:{Range:'bytes=0-63'}});
      return [r.status,(await r.arrayBuffer()).byteLength];
    })));
    expect(media).toEqual([[206,64],[206,64],[206,64]]);
  }finally{await disconnect()}
});

test('Pizza reward starts during the Bake and serve action',async({page})=>{
  await page.addInitScript(()=>{
    window.rewardPlayed=false;
    document.addEventListener('bq:audio-status',event=>{
      if(event.detail?.asset==='pizza-reward'&&event.detail.effects==='playing')window.rewardPlayed=true;
    });
  });
  await returningExplorer(page,{stars:81,voice:true,sfx:true});
  await page.goto('./classic.html');
  await page.locator('[data-enable-sound]').click();
  await openSolo(page,'pizza');
  const slices=page.locator('.mm-wedge');
  const [num,den]=(await page.locator('.mm-tools strong').innerText()).split('/').map(Number);
  const required=(await slices.count())*num/den;
  for(let i=0;i<required;i++)await slices.nth(i).press('Enter');
  await page.getByRole('button',{name:/Bake and serve/}).click();
  await expect(page.getByRole('heading',{name:'Mission complete!'})).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>window.rewardPlayed)).toBe(true);
});
