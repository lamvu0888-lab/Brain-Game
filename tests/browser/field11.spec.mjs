import {test,expect} from '@playwright/test';
import {returningExplorer,collectErrors,assertNoOverflow} from './helpers.mjs';

// Exercise the deployed bundle with a single WebGL context. The QA snapshot
// only reports camera projections and state. Every input is a touch event.
test.use({serviceWorkers:'block',deviceScaleFactor:1});
test('phone explorer plays with friends and returns to the same village',async({page},info)=>{
  test.skip(info.project.name!=='phone-chromium','Run this WebGL touch walkthrough once.');
  test.setTimeout(420000);
  page.setDefaultTimeout(45000);
  const errors=collectErrors(page);
  await returningExplorer(page,{stars:17,sunbeam7:{stops:{},lessons:{},history:[],build:{},care:{},
    settings:{quality:'low',audio:false},pet:'Moss'}});
  const status=()=>page.evaluate(()=>window.bqQA());
  const profile=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bq-web-v4')).profiles[0]);
  const phase=name=>page.waitForFunction(name=>window.bqQA().phase===name,name);
  const tap=name=>page.getByRole('button',{name,exact:true}).tap();
  async function touchObject(id){
    const target=(await status()).targets['playfield:'+id];
    expect(target,id+' should be projected').toBeTruthy();
    const {x,y}=target;
    expect(await page.evaluate(([x,y])=>document.elementFromPoint(x,y)?.id,[x,y])).toBe('game');
    await page.touchscreen.tap(x,y);
  }
  async function enter(name,kind){
    await page.locator('#guide').tap();
    await tap('Play together');
    await tap(name);
    await page.waitForFunction(kind=>{
      const s=window.bqQA();
      return s.mode==='play'&&s.kind===kind&&Object.keys(s.targets).some(k=>k.startsWith('playfield:'));
    },kind);
    await expect(page.locator('#playpad')).toBeVisible();
    await assertNoOverflow(page);
  }
  async function leave(){
    await tap('Leave');
    await page.waitForFunction(()=>window.bqQA().mode==='explore');
    await expect(page.locator('#playpad')).toBeHidden();
    await expect(page.locator('#guide')).toBeVisible();
    const s=await status();
    expect(s.player).toEqual(start.player);
    expect(s.location).toEqual(start.location);
    expect(Object.keys(s.targets).some(k=>k.startsWith('playfield:'))).toBe(false);
  }
  await page.goto('./#qa');
  await page.waitForFunction(()=>!!window.bqQA&&!document.getElementById('loading'));
  const start=await status();

  await test.step('pass to Leo, shoot three times, earn stars and leave',async()=>{
    await enter('Soccer with Leo','soccer');
    for(let i=1;i<=3;i++){
      await phase('carry');
      if(i===1)await touchObject('kid:0');else await tap('Pass');
      await phase('assist');
      if(i===1)await touchObject('goal');else await tap('Kick');
      await page.waitForFunction(n=>window.bqQA().score===n,i);
    }
    await phase('complete');
    await expect(page.locator('#playtext')).toContainText('Hat trick');
    const saved=await profile();
    expect(saved.stars).toBe(19);
    expect(saved.sunbeam7.passport.memories.leo.soccer).toBe(1);
    await tap('Again');
    await phase('carry');
    expect((await status()).score).toBe(0);
    await leave();
  });

  await test.step('ask the puppy for help and check a real hiding place',async()=>{
    await enter('Hide and seek with Hana','seek');
    const {dog}=await status();
    await tap('Puppy clue');
    await page.waitForFunction(([x,,z])=>{
      const p=window.bqQA().dog;return Math.hypot(p[0]-x,p[2]-z)>1;
    },dog);
    await touchObject('cover:0');
    await page.waitForFunction(()=>window.bqQA().score>0||document.querySelector('#playtext').textContent.includes('Try another'));
    await leave();
  });

  await test.step('tag Mia and switch roles',async()=>{
    await enter('Tag with Mia','tag');
    await tap('Chase');
    await phase('run');
    await tap('Dash');
    await phase('chase');
    expect((await status()).score).toBe(1);
    await leave();
  });

  await test.step('tap a trampoline and leave the field without earning an unfinished game reward',async()=>{
    await enter('Trampoline trail','bounce');
    await page.evaluate(()=>{
      window.sawJump=false;
      function watch(){
        const s=window.bqQA();
        if(s.player[1]>1)window.sawJump=true;
        else if(s.kind==='bounce')requestAnimationFrame(watch);
      }
      watch();
    });
    await touchObject('pad:0');
    await page.waitForFunction(()=>window.sawJump);
    await page.waitForFunction(()=>window.bqQA().score===1);
    await leave();
    const saved=await profile();
    expect(saved.stars).toBe(19);
    expect(saved.sunbeam7.passport.earned).toEqual({soccer:2});
  });
  expect(errors).toEqual([]);
});
