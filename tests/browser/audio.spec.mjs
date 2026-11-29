import {test,expect} from '@playwright/test';

// Use a deterministic voice driver so CI can inspect cancellation and pause on systems without a voice.
test('voice controls replay, pause, mute and cancel when leaving a mission',async({page})=>{
  await page.addInitScript(()=>{
    const driver={speaking:false,paused:false,spoken:[],getVoices:()=>[],
      speak(utterance){this.spoken.push(utterance.text);this.speaking=true;this.paused=false;},
      cancel(){this.speaking=false;this.paused=false;},
      pause(){this.paused=true;},resume(){this.paused=false;}
    };
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:driver});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class {constructor(text){this.text=text;}}});
  });
  await page.goto('./');
  await page.locator('[data-game="penguin"]').click();
  const speech=()=>page.evaluate(()=>({speaking:speechSynthesis.speaking,paused:speechSynthesis.paused,spoken:speechSynthesis.spoken}));
  expect((await speech()).speaking).toBe(true);
  await page.locator('#pause').click();expect((await speech()).paused).toBe(true);
  await page.locator('#pause').click();expect((await speech()).paused).toBe(false);
  await page.locator('#stop-speech').click();expect((await speech()).speaking).toBe(false);
  const first=await speech();
  await page.locator('#listen').click();
  expect((await speech()).spoken).toEqual([...first.spoken, first.spoken.at(-1)]);
  await page.locator('[data-voice]').click();expect((await speech()).speaking).toBe(false);
  await page.locator('#listen').click();expect((await speech()).speaking).toBe(false);
  await page.locator('[data-voice]').click();
  await page.locator('#listen').click();expect((await speech()).speaking).toBe(true);
  await page.locator('[data-back]').click();expect((await speech()).speaking).toBe(false);
});
