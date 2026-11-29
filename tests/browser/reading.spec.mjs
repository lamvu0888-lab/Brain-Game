import {test,expect} from '@playwright/test';
import {componentPage,mountScene,assertNoOverflow,collectErrors} from './helpers.mjs';
import {shuffled,wordFor,sentenceFor,robotBoard,questions} from '../../docs/reading-data.js';

test('spelling, both story routes, programmed rover and picture puzzles are solvable',async({page})=>{
 test.setTimeout(150000);
 const errors=collectErrors(page), seed=17;
 await componentPage(page,['style.css','reading.css']);
 const press=id=>page.locator('[data-rd="'+id+'"]').click();
 for(const id of ['word','sentence','story','nonfiction','hunt','robot','memory','pattern','shape','difference']){
   await mountScene(page,'reading.js','readingGames',id,{seed});
   if(id==='word'||id==='sentence'){
     const tokens=id==='word'?wordFor(2,seed)[0].toUpperCase().split(''):sentenceFor(2,seed).split(' ');
     for(const token of tokens)await page.locator('[aria-label="Add '+token+'"]:not(:disabled)').first().click();
     await press('check');
   }
   if(id==='story'||id==='nonfiction'){
     const fiction=id==='story', book=fiction?'dragon':'pool', branch=fiction?'ridge':'shell';
     await press('mode2');await press('begin');if(fiction)await press('find');await press('route0');
     for(let n=0;n<10&&!await page.locator('[data-rd="answer0"]').count();n++) {
       const board=page.locator('[data-rd="board"]');if(await board.count())await board.click();else await press('next');
     }
     await press('review');await press('next');await press('backq');
     for(const q of questions(book,branch))await page.getByRole('button',{name:q.answer,exact:true}).click();
   }
   if(id==='robot'){
     for(const dir of robotBoard(2,seed,2).path)await press('add'+dir);
     await press('run');
   }
   if(id==='memory'){
     const deck=shuffled(['shell','star','leaf','moon'].flatMap(v=>[v,v]),seed);
     for(const key of new Set(deck))for(const [i,v] of deck.entries())if(key===v)await press('flip'+i);
   }
   if(id==='hunt'){
     for(const i of shuffled([0,1,2,3,4],seed^337).slice(0,3))await press('pick'+i);
   }
   if(id==='pattern'){await press('pick0');await press('pick1');await press('seal');}
   if(id==='shape'){
     for(let i=0;i<4;i++)for(let n=0;n<3-i%3;n++)await press('turn'+i);
     await press('check');
   }
   if(id==='difference'){for(const i of shuffled([0,1,2,3,4,5],seed^819).slice(0,2))await press('diff'+i);}
   await expect.poll(()=>page.evaluate(()=>window.sceneResult.completion.length),{message:id}).toBe(1);
   expect(await page.evaluate(()=>window.sceneResult.mistakes),id).toEqual([]);
   await assertNoOverflow(page);
 }
 expect(errors).toEqual([]);
});
