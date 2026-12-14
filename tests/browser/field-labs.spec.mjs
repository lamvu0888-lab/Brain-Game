import {test,expect} from '@playwright/test';
import {returningExplorer,openSolo,assertNoOverflow} from './helpers.mjs';

// Exercise the actual scene DOM without depending on the island's mission recommendation.
async function mount(page,kind){
 await page.route('**/Brain-Game/field-lab-fixture',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="./science.css"></head><body><main></main></body></html>'}));
 await page.goto('field-lab-fixture');
 await page.evaluate(async kind=>{
   const {scienceGames}=await import('./science.js');
   const root=document.querySelector('main');let saved={},cleanup;
   window.mistakes=0;window.discoveries=[];
   window.reopen=()=>{
     cleanup?.();
     cleanup=scienceGames[kind]({root,grade:2,level:2,seed:7,draft:structuredClone(saved),save:v=>saved=structuredClone(v),say(){},sound(){},hint(){},mistake(){window.mistakes++},complete:t=>window.discoveries.push(t)});
   };window.reopen();
 },kind);
}
test('reassemble an excavated fish, leave and reopen the specimen drawer',async({page})=>{
 await mount(page,'fossil');
 await page.getByRole('button',{name:'Soft sediment'}).click();
 for(let i=1;i<=3;i++)await page.getByRole('button',{name:'Brush site '+i}).click();
 await page.getByRole('button',{name:'Spine',exact:false}).click();
 await page.getByRole('button',{name:'Frame 1'}).click();
 expect(await page.evaluate(()=>window.mistakes)).toBe(1);
 await page.getByRole('button',{name:'Frame 2'}).click();
 await page.evaluate(()=>window.reopen());
 await expect(page.getByRole('button',{name:'Frame 2'})).toHaveCount(0);
 await page.getByRole('button',{name:/Skull/}).click();
 await page.getByRole('button',{name:'Frame 1'}).click();
 await page.getByRole('button',{name:/Tail/}).click();
 await page.getByRole('button',{name:'Frame 3'}).click();
 await page.getByRole('button',{name:'Save discovery'}).click();
 expect(await page.evaluate(()=>window.discoveries.length)).toBe(1);
});
test('cool rising moist air, form droplets and bring rain back to the lake',async({page})=>{
 await mount(page,'weather');
 await page.getByRole('button',{name:'Evaporate'}).click();
 await page.getByRole('button',{name:'Warm the lake'}).click();
 const air=page.getByRole('slider',{name:'Moist air temperature'});
 await air.evaluate(el=>{el.value=5;el.dispatchEvent(new Event('input',{bubbles:true}));});
 await page.getByRole('button',{name:'Observe the air'}).click();
 await page.getByRole('button',{name:'Let the droplets grow'}).click();
 await page.getByRole('button',{name:'Save discovery'}).click();
 expect(await page.evaluate(()=>window.discoveries.length)).toBe(1);
});

test('drag a ferry passenger to its matching habitat and test the magnetic slider on the art', async({page})=>{
  await mount(page,'animal');
  // Seed 7 selects the tree frog for this fixture.
  await page.locator('button[data-lab-action="predict"][data-value="Forest"]').click();
  const art = page.locator('.lab-illustration');
  const bounds = await art.boundingBox();
  const x = v=>bounds.x+bounds.width*v/720, y = v=>bounds.y+bounds.height*v/320;
  await page.mouse.move(x(360),y(217));await page.mouse.down();
  await page.mouse.move(x(359),y(145),{steps:8});await page.mouse.up();
  await expect(page.getByRole('button',{name:'Insects',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Insects',exact:true}).click();
  await page.getByRole('button',{name:'Save discovery'}).click();
  expect(await page.evaluate(()=>window.discoveries.length)).toBe(1);
  await mount(page,'magnet');
  await page.getByRole('button',{name:'It will move'}).click();
  const b=await page.locator('.lab-illustration').boundingBox();
  await page.mouse.move(b.x+b.width*181/720,b.y+b.height*185/320);await page.mouse.down();
  await page.mouse.move(b.x+b.width*400/720,b.y+b.height*185/320,{steps:10});await page.mouse.up();
  expect(Number(await page.getByRole('slider').inputValue())).toBeGreaterThan(75);
});

test('solve a weather evidence mystery by retrying a clue, and reopen the saved answer',async({page})=>{
 await mount(page,'weather');
 await page.getByRole('button',{name:'Evaporate'}).click();
 await page.getByRole('button',{name:'Warm the lake'}).click();
 await page.getByRole('slider',{name:'Moist air temperature'}).evaluate(el=>{
  el.value=5;el.dispatchEvent(new Event('input',{bubbles:true}));
 });
 await page.getByRole('button',{name:'Observe the air'}).click();
 await page.getByRole('button',{name:'Let the droplets grow'}).click();
 await page.getByRole('button',{name:'Try an evidence mystery'}).click();
 const mystery=page.getByRole('region',{name:'Evidence mystery'});
 const wrong=mystery.getByRole('button',{name:'Ice melted through the cup'});
 const right=mystery.getByRole('button',{name:'Water vapor in the air cooled near the cup'});
 await wrong.click();
 await expect(mystery.getByRole('status')).toContainText('Clue:');
 await expect(wrong).toBeDisabled();
 await page.evaluate(()=>window.reopen());
 await expect(wrong).toBeDisabled();
 await right.click();
 await expect(mystery.getByRole('status')).toContainText('condensed into liquid drops');
 await page.evaluate(()=>window.reopen());
 await expect(mystery.getByRole('status')).toContainText('Case solved!');
 expect(await page.evaluate(()=>window.mistakes)).toBe(0);
 await page.getByRole('button',{name:'Save discovery'}).click();
 expect(await page.evaluate(()=>window.discoveries.length)).toBe(1);
});

test('complete Cloud Observatory from the mission board without losing existing stars',async({page})=>{
 await returningExplorer(page,{stars:70,voice:false});
 await page.goto('./classic.html');
 await openSolo(page,'weather');
 await page.getByRole('button',{name:'Evaporate'}).click();
 await page.getByRole('button',{name:'Warm the lake'}).click();
 await page.getByRole('slider',{name:'Moist air temperature'}).evaluate(el=>{
  el.value=5;el.dispatchEvent(new Event('input',{bubbles:true}));
 });
 await page.getByRole('button',{name:'Observe the air'}).click();
 await page.getByRole('button',{name:'Let the droplets grow'}).click();
 await page.getByRole('button',{name:'Try an evidence mystery'}).click();
 const getProfile=()=>page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('bq-web-v4'));return db.profiles[db.active]});
 const solution=await page.evaluate(async()=>{
  const {fieldMystery}=await import('./field-mysteries.mjs');
  const db=JSON.parse(localStorage.getItem('bq-web-v4')), round=db.profiles[db.active].round;
  const mystery=fieldMystery('weather',round.grade,round.level,round.seed);
  return mystery.choices[mystery.answer];
 });
 await assertNoOverflow(page);
 await page.getByRole('button',{name:solution,exact:true}).click();
 const before=await getProfile();
 expect(before.stars).toBe(70);
 expect(before.round.draft.mystery.solved).toBe(true);
 await page.getByRole('button',{name:'Save discovery'}).click();
 await expect(page.getByRole('heading',{name:'Mission complete!'})).toBeVisible();
 expect((await getProfile()).stars).toBe(80);
});
