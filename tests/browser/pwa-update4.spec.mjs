import {test,expect} from '@playwright/test';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {serveAdventure} from '../../tools/serve.mjs';
import {returningExplorer,openSolo} from './helpers.mjs';

test('an installed update waits for the unfinished math round and preserves it on activation',async({page})=>{
  // Serve two revisions from the same installation, using the real release and worker lifecycle.
  const release=await readFile(new URL('../../docs/sw.js',import.meta.url),'utf8');
  const previous=release.replace(/const REVISION = "[^"]+";/,'const REVISION = "prior-test-revision";');
  expect(previous).not.toBe(release);
  let updateAvailable=false;
  const server=createServer((req,res)=>{
    if(req.url==='/Brain-Game/sw.js'){
      res.writeHead(200,{'Content-Type':'application/javascript','Cache-Control':'no-store'});
      res.end(updateAvailable?release:previous);return;
    }
    return serveAdventure(req,res);
  });
  server.listen(0,'127.0.0.1');await once(server,'listening');
  try{
    await returningExplorer(page);
    await page.goto('http://127.0.0.1:'+server.address().port+'/Brain-Game/classic.html');
    await page.evaluate(async()=>{
      await navigator.serviceWorker.ready;
      if(!navigator.serviceWorker.controller)await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
    });
    await openSolo(page,'cookie');
    await page.locator('[data-act="feed"][data-i="0"]').click();
    updateAvailable=true;
    await page.evaluate(async()=>{
      const registration=await navigator.serviceWorker.ready;
      await registration.update();
    });
    await expect.poll(()=>page.evaluate(async()=>!!(await navigator.serviceWorker.ready).waiting)).toBe(true);
    await expect(page.locator('#apply-update')).toHaveCount(0);
    await page.locator('[data-back]').click();
    await expect(page.locator('#apply-update')).toBeVisible();
    await Promise.all([page.waitForNavigation(),page.locator('#apply-update').click()]);
    await expect(page.locator('#start-daily')).toBeVisible();
    const current=await page.evaluate(async()=>{
      const save=JSON.parse(localStorage.getItem('bq-web-v4'));
      return {keys:await caches.keys(),round:save.profiles[save.active].round};
    });
    expect(current.keys.some(k=>k.includes('prior-test-revision'))).toBe(false);
    expect(current.round.id).toBe('cookie');expect(current.round.draft.plates[0]).toBe(1);
    await page.locator('[data-resume]').click();
    await expect(page.locator('[data-act="feed"][data-i="0"]')).toHaveAccessibleName(/1 cookies/);
  }finally{
    const closed=once(server,'close');server.close();server.closeAllConnections();await closed;
  }
});
