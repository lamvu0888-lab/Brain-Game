import {test,expect} from '@playwright/test';
import {returningExplorer,collectErrors,assertNoOverflow} from './helpers.mjs';

// Keep one WebGL context for the whole outing. Play using ordinary controls.
// The #qa view supplies positions and ride phases, never a way to trigger them.
test('jump, ride with the puppy, go fishing and build a tower',async({page},info)=>{
  test.skip(info.project.name!=='desktop-chromium','This walkthrough uses desktop keyboard steering.');
  test.setTimeout(240000);
  page.setDefaultTimeout(45000);
  await page.setViewportSize({width:744,height:508});
  const errors=collectErrors(page);
  await returningExplorer(page,{stars:17,sunbeam7:{stops:{},lessons:{},history:[],build:{},
    settings:{quality:'low',audio:false},pet:'Moss',care:{}}});
  const status=()=>page.evaluate(()=>window.bqQA());
  const click=name=>page.getByRole('button',{name,exact:true}).first().click();
  const waitForMode=mode=>page.waitForFunction(m=>window.bqQA().mode===m,mode);
  const waitForPhase=phase=>page.waitForFunction(p=>window.bqQA().phase===p,phase);
  const save=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')).profiles[0]);
  const travel=async name=>{
    await click('Village map');
    await waitForMode('atlas');
    await click(name);
  };
  const parkRide=async name=>{
    await travel('Play park');
    await click('Play at park');
    await click(name);
    await waitForMode('ride');
  };
  await page.goto('./#qa');
  await page.waitForFunction(()=>!!window.bqQA&&!document.getElementById('loading'));

  await test.step('The jump lifts the explorer off the path, then lands',async()=>{
    await Promise.all([
      page.waitForFunction(()=>window.bqQA().player[1]>.2),
      page.locator('#jump').click()
    ]);
    await page.waitForFunction(()=>window.bqQA().player[1]===0);
  });

  await test.step('Both swing seats move and the explorer can hop off',async()=>{
    await parkRide('Ride swing');
    await waitForPhase('swing');
    const {player,dog}=await status();
    await click('Push');
    await page.waitForFunction(([p,d])=>{
      const s=window.bqQA();
      return Math.abs(s.player[2]-p)>.14&&Math.abs(s.dog[2]-d)>.14;
    },[player[2],dog[2]]);
    await click('Hop off');
    await waitForMode('explore');
  });

  await test.step('The explorer climbs the slide and lands at the other end',async()=>{
    await parkRide('Ride slide');
    await waitForPhase('climb');
    await waitForPhase('ready');
    const top=await status();
    expect(top.player[1]).toBeGreaterThan(1);
    await waitForPhase('slide');
    await waitForMode('explore');
    const ground=await status();
    expect(ground.player[1]).toBe(0);
    expect(ground.player[0]).toBeLessThan(top.player[0]-2);
  });

  await test.step('Sail away, catch and release a fish, check the journal and dock',async()=>{
    await travel('Boats & fishing');
    await waitForMode('boat');
    const {boat}=await status();
    await page.keyboard.down('w');
    await page.waitForFunction(z=>window.bqQA().boat[2]>z+.8,boat[2]);
    await page.keyboard.up('w');
    await click('Fish');
    await waitForPhase('aim');
    await click('Cast line');
    await waitForPhase('bite');
    await click('Reel in');
    await waitForPhase('catch');
    await expect(page.locator('#playtext')).toContainText('Goldfish');
    await click('Release fish');
    await waitForPhase('aim');
    await click('Journal');
    const goldfish='Goldfish · 15 cm · 1 spotted';
    await expect(page.getByRole('button',{name:goldfish})).toBeVisible();
    await page.evaluate(()=>{
      const original=AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start=function(...args){
        const result=original.apply(this,args);
        if(args.length===3)window.lastFactDuration=args[2];
        return result;
      };
    });
    await click(goldfish);
    await page.waitForFunction(()=>window.lastFactDuration>1);
    await click('Back to fishing');
    await click('Dock');
    await waitForMode('explore');
    expect((await status()).player[1]).toBe(0);
    expect((await save()).sunbeam7.fish.Goldfish).toBe(1);
  });

  await test.step('Stack real blocks on the same tile and undo a roof removal',async()=>{
    await page.locator('#build').click();
    await waitForMode('build');
    await click('Blocks');
    await assertNoOverflow(page);
    await click('Door');
    // The projected garden centre is on the seam between the two middle
    // columns. Step inside the right-hand column to avoid rounding ambiguity.
    const {center}=await status();
    const place=()=>page.mouse.click(center.x+24,center.y);
    await place();
    await place();
    await click('Blocks');
    await click('Turret');
    await place();
    await click('Remove');
    const tower=async()=>(await save()).sunbeam7.build.villagePieces[0];
    expect((await tower()).above.map(p=>p.kind)).toEqual(['Window']);
    await click('Undo');
    await click('Done');
    await waitForMode('explore');
    expect(await tower()).toMatchObject({kind:'Door',above:[{kind:'Window'},{kind:'Turret'}]});
    expect((await save()).stars).toBe(22);
  });
  expect(errors).toEqual([]);
});
