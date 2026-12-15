import {test,expect} from '@playwright/test';
import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';

// Exercise all permutations of grade and story path via the real DOM controllers
// and Three object graph. Draw calls, gestures and raycasting are separate checks.
test('3D reading and puzzle controllers complete 165 seeded rounds',async({page:p},info)=>{
 test.skip(info.project.name!=='phone-chromium','Exercise the shared model once.');
 test.setTimeout(100000);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const js=await build({stdin:{contents:"import * as T from 'three';import {readingGames} from './docs/reading.js';import * as reading from './docs/reading-data.js';window.mods={T,readingGames,reading}",resolveDir:fileURLToPath(new URL('../../',import.meta.url))},write:false,format:'iife',bundle:true});
 await p.addScriptTag({content:js.outputFiles[0].text});
 const stats=await p.evaluate(async()=>{
 const {T,readingGames,reading}=window.mods;
 const {wordFor,sentenceFor,caseFor,shuffled,questions,robotBoard,chapters,bookTitles}=reading;
 const stats={};
 document.body.innerHTML='<div id="root"></div><section id="panel"></section>';
 const root=document.getElementById('root'),panel=document.getElementById('panel');
 const noop=()=>{};
 for(const id of Object.keys(readingGames))for(const g of [1,2,3,4,5])for(const seed of [0,1,2]){
   let actions={},hits={},ticks=[],done=0,draft={};const e=seed+g*3;
   const ctx={root,id,grade:g,level:g,seed:e,profile:{name:'Scout'},draft,save:p=>draft=p,sound:noop,say:(text,boundary)=>boundary?.(0,3),hint:noop,mistake:t=>{throw Error(id+' '+g+' '+t)},complete:()=>done++};
   const object=(parent,x,y,z,...args)=>{
     const o=new T.Group();o.position.set(x||0,y||0,z||0);
     (parent||ctx.stage.root).add(o);return o;
   };
   ctx.stage={draw(build){this.root=new T.Group();actions={};hits={};ticks=[];panel.replaceChildren();build(this);
      ticks.forEach(fn=>{fn(.1,.03);fn(2,.04)});this.root.updateMatrixWorld(true);
      this.root.traverse(o=>o.matrixWorld.elements.forEach(n=>{if(!Number.isFinite(n))throw Error(id+' invalid pose')}))},
    ctx,T,panel,box:object,ball:object,group:object,rod:object,cyl:object,ring:object,person:object,pet:object,
    label:(p,text,x,y,z)=>object(p,x,y,z),read:noop,view:noop,theme:noop,note:noop,tell:noop,listen:noop,blob:noop,burst:noop,drag:noop,
    action:(name,fn,primary,disabled)=>{if(!disabled)actions[name]=fn;return document.createElement('button')},
    tick:fn=>ticks.push(fn),tap:(o,fn,label)=>{hits[label]=fn;return o}};
   const cleanup=readingGames[id](ctx);
   const touch=name=>{if(!hits[name])throw Error(id+' '+name+' missing from '+Object.keys(hits));hits[name]()};
   const press=name=>{if(!actions[name])throw Error(id+' '+name+' missing from '+Object.keys(actions));actions[name]()};
   const target=name=>touch(Object.keys(hits).find(t=>t.includes(name)));
   if(id==='word'||id==='sentence'){
    const tokens=id==='word'?wordFor(g,e)[0].toUpperCase().split(''):sentenceFor(g,e).split(' ');
    for(const x of tokens)touch('Add '+x);
    press(id==='word'?'Feed Mallow':'Depart');
   }
   if(id==='story'||id==='nonfiction'){
    const book=id==='story'?seed===2?'mia':'dragon':'pool',route=book==='pool'?seed%2?'claw':'shell':seed%2?'ridge':'brook';
    touch(bookTitles[book]);press('Read Along');press('Open my book');
    for(let i=0;i<chapters(book,route).length;i++){
     if(panel.textContent!==chapters(book,route)[i]||!panel.querySelector('.spoken'))throw Error('Text sync '+book+' '+i+' '+panel.textContent);
     if(!i&&book!=='mia'){if(book==='dragon')touch('Collect the red feather');touch('Follow the '+route)}
     else {
       if(i===2&&book==='dragon')for(let k=0;k<3;k++)touch('Lay bridge board '+(k+1));
       if(i===3&&book==='dragon')touch('Ring the bell');
       press(i===chapters(book,route).length-1?'Open my field journal':'Turn the page');
     }
    }
    press('Look back in the story');press('Next page');press('Return to journal');
    for(const q of questions(book,route))touch(q.answer);
   }
   if(id==='hunt')for(const i of shuffled(Array.from({length:Math.min(g+3,6)},(_,i)=>i),e^337).slice(0,g+1)){
    const obj=shuffled(['compass','lantern','feather','shell','leaf','anchor'],e)[i];touch(obj);
   }
   if(id==='memory'){
    const n=Math.min(6,2+g+(g>=4?1:0));
    const cards=shuffled(['shell','star','leaf','moon','fish','compass'].slice(0,n).flatMap(v=>[v,v]),e);
    for(const v of new Set(cards))for(const [i,a] of cards.entries())if(a===v)touch('Turn card '+(i+1));
   }
   if(id==='vocab'){
    const card=caseFor(g,e);
    for(const {text,type} of card.tiles){touch('Select word '+text);touch('File selected word under '+type+' meaning')}
    press('Seal the case');
   }
   if(id==='pattern'){
    const colors=shuffled(['leaf','moon','star','shell'],e);
    for(const i of g<3?[0,1]:g===5?[2,2]:[1,2])touch(colors[i]);
    press('Set the border');
   }
   if(id==='difference')for(const i of shuffled([0,1,2,3,4,5],e^819).slice(0,g>2?3:2))target('position '+(i+1));
   if(id==='shape'){
    for(let i=0;i<(g>2?6:4);i++)for(let j=0;j<3-i%3;j++)target('Rotate tile '+(i+1));
    press('Light the window');
   }
   if(id==='robot'){
    for(const step of robotBoard(g,e,g).path)touch('Add step '+({E:'east',N:'north'})[step]);
    // Drain the rover's movement timer deterministically for this run.
    const timer=window.setTimeout,queue=[];
    window.setTimeout=fn=>queue.push(fn);
    try{
      press('Run program');
      for(let k=0;k<32&&queue.length;k++)queue.shift()();
    }finally{window.setTimeout=timer}
   }
   if(done!==1)throw Error(id+' incomplete '+g+' '+JSON.stringify(draft));
   stats[id]=(stats[id]||0)+1;
   cleanup();
 }
 return stats;
 });
 expect(Object.keys(stats)).toHaveLength(11);
 expect(Object.values(stats)).toEqual(Array(11).fill(15));
 expect(errors).toEqual([]);
});
