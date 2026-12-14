import {returningExplorer,openSolo} from './helpers.mjs';
import {test,expect} from '@playwright/test';

// Use a deterministic voice driver so CI can inspect cancellation and pause on systems without a voice.
test('voice controls replay, pause, mute and cancel when leaving a mission',async({page})=>{
  await page.addInitScript(()=>{
    const driver={speaking:false,paused:false,spoken:[],getVoices:()=>[{lang:'en-US',name:'Local story voice',localService:true}],
      speak(utterance){this.spoken.push(utterance.text);this.speaking=true;this.paused=false;},
      cancel(){this.speaking=false;this.paused=false;},
      pause(){this.paused=true;},resume(){this.paused=false;}
    };
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:driver});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class {constructor(text){this.text=text;}}});
  });
  await returningExplorer(page,{audio5:{voiceName:'Local story voice'}});await page.goto('./classic.html');
  await openSolo(page,'penguin');
  const speech=()=>page.evaluate(()=>({speaking:speechSynthesis.speaking,paused:speechSynthesis.paused,spoken:speechSynthesis.spoken}));
  await expect.poll(async()=>(await speech()).speaking).toBe(true);
  await page.locator('#pause').click();expect((await speech()).paused).toBe(true);
  await page.locator('#pause').click();expect((await speech()).paused).toBe(false);
  await page.locator('#stop-speech').click();expect((await speech()).speaking).toBe(false);
  const first=await speech();
  await page.locator('#listen').click();
  expect((await speech()).spoken).toEqual([...first.spoken, first.spoken.at(-1)]);
  await page.locator('[data-voice]').click();expect((await speech()).speaking).toBe(false);
  await page.locator('#listen').click();expect((await speech()).speaking).toBe(false);
  await page.locator('[data-voice]').click();
  await page.locator('#listen').click();await expect.poll(async()=>(await speech()).speaking).toBe(true);
  await page.locator('[data-back]').click();expect((await speech()).speaking).toBe(false);
});

test('network-only speech voices never receive the explorer’s nickname', async({page})=>{
  await returningExplorer(page,{name:'Quill'});
  await page.addInitScript(()=>{
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
      spoken:[],cancel(){},getVoices:()=>[{lang:'en-US',name:'Online voice',localService:false}],
      speak(u){this.spoken.push(u.text);}
    }});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class {constructor(text){this.text=text;}}});
  });
  await page.goto('./classic.html');await page.locator('[data-nav="pet"]').click();
  const spoken=await page.evaluate(async()=>{
    const {makeAudio}=await import('./audio.js');
    const audio=makeAudio(()=>({voice:true,music:false,sfx:false,name:'Quill'}));
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'a'}));
    audio.say('Hello Quill, meet your companion.');return window.speechSynthesis.spoken;
  });
  expect(spoken.some(line=>line.includes('Quill'))).toBe(false);
});
