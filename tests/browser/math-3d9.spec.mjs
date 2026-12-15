import {test,expect} from '@playwright/test';
import {collectErrors,returningExplorer} from './helpers.mjs';
import {mathIds} from '../../docs/mission-registry4.js';
import {orderFor} from '../../docs/math-rules.mjs';
import {progress} from '../../world/gameplay.mjs';

// Resume deterministic old-format rounds in one real WebGL village. Read
// projected coordinates only. All changes come from touch input to the 3D view.
test.use({serviceWorkers:'block',deviceScaleFactor:1});
test('solve all ten math workshops in 3D and keep every award in the same journal',async({page},info)=>{
  test.skip(info.project.name!=='phone-webkit','Run the touch walkthrough once.');
  test.setTimeout(320000);
  page.setDefaultTimeout(45000);
  const errors=collectErrors(page),sunbeam7=progress({});
  sunbeam7.settings={quality:'low',audio:false,intro:true};
  const paused={};
  for(const id of mathIds){
    const slot='solo:'+id;
    paused[slot]={id,uid:'saved-'+id,slot,grade:id==='apple'?3:2,level:2,seed:2,table:0,
      draft:id==='apple'?{tiles:[0,1],gifts:1}:{},errors:0,hints:0,started:Date.now(),completed:false};
  }
  await returningExplorer(page,{paused,sunbeam7,stars:18,reducedMotion:true});
  const profile=()=>page.evaluate(()=>{
    const state=JSON.parse(localStorage.getItem('bq-web-v4'));
    return state.profiles[state.active];
  });
  const f=page.frameLocator('#original-host iframe');
  const stage=()=>f.locator('body').evaluate(()=>window.bqLesson?.());
  const act=name=>f.locator('.stage-actions').getByRole('button',{name,exact:true}).tap();
  const submit=()=>f.locator('.stage-actions .sun').tap();
  async function touch(prefix){
    const before=await stage();
    const target=before.targets.find(t=>t.name.startsWith(prefix));
    expect(target,prefix+' must be in the scene').toBeDefined();
    const surface=await f.locator('body').evaluate((_,{x,y})=>document.elementFromPoint(x,y)?.className,target);
    expect(surface,prefix+' must be reachable').toBe('stage-touch');
    await page.touchscreen.tap(target.x,target.y);
    await expect.poll(async()=>(await stage())?.serial,{message:prefix,timeout:10000}).toBeGreaterThan(before.serial);
  }
  await page.goto('./#qa');
  await page.waitForFunction(()=>window.bqQA&&!document.getElementById('loading'));
  let stars=18;
  for(const id of mathIds)await test.step(id,async()=>{
    await page.locator('#learning').tap();
    await page.locator('[data-original="'+id+'"]').tap();
    await expect.poll(async()=>(await stage())?.frame||0,{timeout:30000}).toBeGreaterThan(1);
    expect(await stage()).toMatchObject({id,shown:true});
    const original=paused['solo:'+id],o=orderFor(id,original);
    expect((await profile()).round).toMatchObject({uid:original.uid,draft:original.draft});
    await expect(f.locator('.stage-prompt')).toHaveText(o.prompt);
    if(id==='cookie'||id==='penguin'){
      const guests=(await stage()).targets.slice(0,o.groups).map(({name})=>name.split(',')[0]+',');
      for(const name of guests)for(let i=0;i<o.each;i++)await touch(name);
    }else if(id==='apple'){
      for(let i=original.draft.tiles.length;i<o.needed;i++)await touch('Pick apple '+(i+1));
      for(let i=original.draft.gifts;i<o.gift;i++)await touch('Give Owl');
    }else if(id==='array'){
      for(let i=1;i<o.groups;i++)await touch('More rows');
      for(let i=1;i<o.each;i++)await touch('More across');
    }else if(id==='boxes'){
      for(let i=0;i<o.groups;i++)await touch('Pack a full crate');
    }else if(id==='pizza'){
      for(let i=0;i<o.slices*o.num/o.den;i++)await touch('Slice '+(i+1));
    }else if(id==='shop'){
      await touch('Scan Loaf');
      for(let i=0;i<o.qty;i++)await touch('Scan Pear');
      await act('Open till');
      let change=o.tender-(o.bread+o.qty*o.pear-o.discount);
      for(const coin of [25,10,5,1])while(change>=coin){await touch('Add '+coin+'¢');change-=coin}
    }else if(id==='clock'){
      await act('Hour');
      await touch('Clock '+(Math.floor(o.time/60)||12));
      await act('Minute');
      await touch('Clock '+((o.time%60)/5||12));
    }else if(id==='bridge'||id==='rocket'){
      const pieces=o.pieces;
      let mask=1;
      while(mask<2**pieces.length&&pieces.reduce((n,v,i)=>n+((mask&1<<i)?v:0),0)!==o.goal)mask++;
      expect(mask).toBeLessThan(2**pieces.length);
      for(const [i,v] of pieces.entries())if(mask&1<<i)await touch('Place '+v+(id==='bridge'?' meter plank ':' power cell ')+(i+1));
    }else throw Error('Missing 3D walkthrough for '+id);
    await submit();
    await expect(f.locator('.award')).toBeVisible({timeout:20000});
    const saved=await profile();
    expect(saved.round).toMatchObject({uid:original.uid,completed:true,why:o.explanation,errors:0});
    expect(saved.stars).toBeGreaterThan(stars);
    stars=saved.stars;
    await f.locator('[data-return-world]').first().tap();
    await page.waitForSelector('#original-host',{state:'detached'});
    await expect(page.locator('#stars')).toHaveText(String(stars),{timeout:10000});
  });
  expect(errors).toEqual([]);
});
