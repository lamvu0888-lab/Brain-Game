import {test,expect} from '@playwright/test';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {serveAdventure} from '../../tools/serve.mjs';
import {returningExplorer,openSolo} from './helpers.mjs';

test('offline island music keeps playing across navigation and rotates after a track ends',async({page})=>{
  await returningExplorer(page,{music:true,sfx:false,voice:false,soundChoice5:'saved'});
  await page.addInitScript(()=>{
    const play=HTMLMediaElement.prototype.play;
    window.playlistEvents=[];
    HTMLMediaElement.prototype.play=function(){
      if(/\/music-.*\.mp3$/.test(this.src)) {
        window.playlistPlayer=this;
        window.playlistEvents.push(this.src);
      }
      return play.apply(this,arguments);
    };
  });
  const origin=createServer(serveAdventure);
  origin.listen(0,'127.0.0.1');
  await once(origin,'listening');
  const url='http://127.0.0.1:'+origin.address().port+'/Brain-Game/classic.html';
  async function disconnect(){
    if(!origin.listening)return;
    const closed=once(origin,'close');
    origin.close();origin.closeAllConnections();
    await closed;
  }
  try{
    await page.goto(url);
    await page.evaluate(async()=>{
      await navigator.serviceWorker.ready;
      if(!navigator.serviceWorker.controller)
        await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
    });
    await page.locator('[data-all]').click();
    await expect.poll(()=>page.evaluate(()=>window.playlistPlayer?.paused)).toBe(false);
    await expect.poll(()=>page.evaluate(()=>window.playlistPlayer?.duration)).toBeGreaterThan(20);
    const original=await page.evaluate(async()=>{
      const player=window.playlistPlayer;
      const seek=new Promise(resolve=>player.addEventListener('seeked',resolve,{once:true}));
      player.currentTime=7;
      await seek;
      return {track:player.src,attempts:window.playlistEvents.length};
    });
    await page.locator('[data-game=pizza]').click();
    await expect(page.locator('.kitchen-pizza')).toBeVisible();
    const after=await page.evaluate(()=>({
      track:window.playlistPlayer.src,position:window.playlistPlayer.currentTime,
      attempts:window.playlistEvents.length,loop:window.playlistPlayer.loop
    }));
    expect(after.track).toBe(original.track);
    expect(after.attempts).toBe(original.attempts);
    expect(after.position).toBeGreaterThanOrEqual(7);
    expect(after.loop).toBe(false);
    await disconnect();
    await page.evaluate(()=>{
      const player=window.playlistPlayer;
      player.currentTime=player.duration-.15;
    });
    await expect.poll(()=>page.evaluate(()=>window.playlistPlayer.src)).not.toBe(original.track);
    await expect.poll(()=>page.evaluate(()=>window.playlistPlayer.paused)).toBe(false);
    await page.locator('[data-back]').click();
    await openSolo(page,'cookie');
    await expect(page.locator('[data-math=cookie]')).toBeVisible();
  }finally{await disconnect()}
});
