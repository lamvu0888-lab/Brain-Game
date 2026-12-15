import {test,expect} from '@playwright/test';
import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';

// Exercise the original book controllers with the actual 3D presentation and
// lightweight stand-ins for rendering and input. The live WebGL test is in living-catalog11.
test('Each original 3D book completes at three difficulties with every question scored',async({page},info)=>{
 test.skip(info.project.name!=='phone-chromium');
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const out=await build({stdin:{contents:"import * as T from 'three';import {cinemaGames} from './docs/cinema4.js';import {cinemaBooks,readingQuestions} from './docs/cinema4-data.js';window.mods={T,cinemaGames,cinemaBooks,readingQuestions}",resolveDir:fileURLToPath(new URL('../../',import.meta.url))},write:false,format:'iife',bundle:true});
 await page.addScriptTag({content:out.outputFiles[0].text});
 const results=await page.evaluate(()=>{
 let pass=0;const {T,cinemaGames,cinemaBooks,readingQuestions}=window.mods;
 document.body.innerHTML='<div id="screen"><div id="root"></div></div><section id="panel"></section>';
 const root=document.getElementById('root'),panel=document.getElementById('panel');
 const noop=()=>{};
 for(const id of Object.keys(cinemaBooks))for(const level of [1,2,5]){
   const book=cinemaBooks[id],qs=readingQuestions(id,2,level);
   let actions={},targets={},ticks=[],completed=false,draft={};
   const ctx={root,id,grade:2,level,seed:990,profile:{name:'Stu'},draft,save:p=>draft=p,sound:noop,say:(text,boundary)=>{boundary?.(6,3)},hint:noop,mistake:noop,complete:()=>{completed=true}};
   const object=(parent,x,y,z,...args)=>{
     const o=new T.Group();o.position.set(x||0,y||0,z||0);o.material=args.find(v=>v?.isMaterial)||new T.MeshStandardMaterial();
     (parent||ctx.stage.root).add(o);return o;
   };
   ctx.stage={draw(build){this.root=new T.Group();actions={};targets={};ticks=[];panel.replaceChildren();build(this);
      ticks.forEach(fn=>fn(.1));this.root.updateMatrixWorld(true);
      this.root.traverse(o=>o.matrixWorld.elements.forEach(n=>{if(!Number.isFinite(n))throw Error(id+' invalid pose')}))},
    ctx,T,panel,drag:noop,box:object,ball:object,group:object,rod:object,cyl:object,ring:object,person:object,pet:object,
    label:(p,text,x,y,z)=>object(p,x,y,z),read:noop,view:noop,theme:noop,note:noop,tell:noop,listen:noop,blob:noop,burst:noop,
    action:(name,fn)=>{actions[name]=fn;return document.createElement('button')},
    tick:fn=>ticks.push(fn),tap:(o,fn,label)=>{targets[label]=fn;return o}};
   const cleanup=cinemaGames[id](ctx);
   actions['Read Along']();actions['Open the book']();
   for(let i=0;i<book.pages.length;i++){
     if(panel.textContent!==book.pages[i].text || !panel.querySelector('.speaking'))throw Error('Text sync '+id);
     targets['Look closer']();for(let j=0;j<6;j++){actions.Explore();ticks.forEach(fn=>fn(.55));ticks.forEach(fn=>fn(4.75))}
     actions[i===3?'Finish the story':'Next chapter']();
   }
   for(const [j,q] of qs.entries()){
      if(!j){actions['Look back at the story']();actions['Back to question']()}
      if(q.kind==='choice')targets[q.right]();
      if(q.kind==='picture')targets[book.pages[q.right].name]();
      if(q.kind==='order'){targets[q.steps[2]]();actions.Undo();for(const part of q.steps)targets[part]();actions['Check order']()}
      if(q.kind==='number'||q.kind==='short'){
        if(q.kind==='number')for(const d of String(q.right))targets[d]();
        else if(level===1){actions['Show a word bank']();actions[q.answers[0]]()}
        else{const input=panel.querySelector('input');input.value=q.answers[0];input.dispatchEvent(new Event('input'))}
        panel.querySelector('button').click();
      }
      if(!draft.solved)throw Error('Unsolved '+id+' '+JSON.stringify(q));pass++;
      actions[j+1===qs.length?'Close my journal':'Next question']();
   }
   if(!completed||draft.evidence.length!==qs.length)throw Error('Story completion '+id);cleanup();
 }
 return pass;
 });
 expect(results).toBe(81);
 expect(errors).toEqual([]);
});
