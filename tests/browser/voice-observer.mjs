import {expect} from '@playwright/test';
import {performances} from '../../docs/voices10.js';

// Observe actual playback of a named interval. Multiple lines share an MP3.
// Keep the browser decoder and the AudioBufferSourceNode implementation intact.
export async function listenForTakes(page){
 await page.addInitScript(()=>{
    window.voiceIntervals=[];
    const nativeStart=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
      const result=nativeStart.apply(this,args);
      if(args.length===3&&this.buffer)window.voiceIntervals.push(args.slice(1));
      return result;
    };
 });
}
export async function expectTake(page,line,count=1){
 const [,start,end]=performances[line];
 await expect.poll(()=>page.evaluate(([a,b])=>window.voiceIntervals.filter(([s,d])=>
    Math.abs(s-a)<.003&&Math.abs(s+d-b)<.003).length,[start,end]),{message:line,timeout:14000}).toBeGreaterThanOrEqual(count);
}
