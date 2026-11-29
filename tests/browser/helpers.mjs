import { expect } from '@playwright/test';

// The original schema simulates an explorer returning after upgrading the same Pages installation.
export async function returningExplorer(page, overrides={}) {
  await page.addInitScript(data=>{
    if(localStorage.getItem('bq-web-v4')||localStorage.getItem('bq-web-v3')||localStorage.getItem('bq-web-v1'))return;
    const profile={uid:'legacy-explorer',name:'River',grades:{math:2,science:2,english:2},
      stars:0,pet:'fox',petName:'Pip',voice:true,outfit:'teal',unlocked:['cottage'],homeLots:{cottage:4},...data};
    localStorage.setItem('bq-web-v3',JSON.stringify({active:0,version:3,profiles:[profile]}));
  },overrides);
}

export async function openSolo(page,id) {
  await page.locator('[data-all]').click();
  await page.locator('.mission-list [data-game="'+id+'"]').click();
}

export function collectErrors(page) {
  const problems = [];
  page.on('pageerror', error => problems.push(error.message));
  page.on('response',response=>{
    if(response.url().startsWith('http://127.0.0.1:') && response.status()>=400) problems.push(response.status()+' '+response.url());
  });
  return problems;
}
export async function assertNoOverflow(page) {
  const sizes=await page.evaluate(()=>({width:document.documentElement.clientWidth,content:document.documentElement.scrollWidth}));
  expect(sizes.content,JSON.stringify(sizes)).toBeLessThanOrEqual(sizes.width+1);
}

// Mount the production scene with a deterministic order and real DOM/pointer controls.
export async function componentPage(page,styles){
  await page.route('**/__scene-test__.html', route=>route.fulfill({
    contentType:'text/html',body:'<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1">'+styles.map(s=>'<link rel="stylesheet" href="./'+s+'">').join('')+'<main id="host"></main></html>'
  }));
  await page.goto('./__scene-test__.html');
}
export async function mountScene(page,module,collection,id,extra={}){
  return page.evaluate(async({module,collection,id,extra})=>{
    window.lastSceneCleanup?.();
    const root=document.querySelector('#host');root.replaceChildren();
    const state=window.sceneResult={draft:{},mistakes:[],completion:[],spoken:[]};
    const ctx={root,grade:2,level:2,seed:17,table:0,draft:{},...extra,
      save:d=>state.draft=structuredClone(d),mistake:v=>state.mistakes.push(v),sound:()=>{},
      say:v=>state.spoken.push(v),complete:v=>state.completion.push(v),hint:fn=>{state.hint=typeof fn==='function'?fn():fn;}
    };
    window.lastSceneCleanup=(await import('./'+module))[collection][id](ctx);
  },{module,collection,id,extra});
}
