// Decode each performance on both browser engines without opening a live site.
// Set BQ_CHROMIUM_PATH to a system Chromium if it is not installed by Playwright.
import {chromium,webkit} from 'playwright';
import {fileURLToPath} from 'node:url';
import {performances} from '../docs/voices10.js';
import {friendTakes} from '../docs/voices11.js';

const paths=new Set(['/voices10.js','/voices11.js','/expressive.js',...Object.values({...performances,...friendTakes}).map(([path])=>path.slice(1))]);
for(const engine of [chromium,webkit]){
 const executablePath=engine===chromium?process.env.BQ_CHROMIUM_PATH:process.env.BQ_WEBKIT_PATH;
 const browser=await engine.launch({executablePath});
 try{
  const page=await browser.newPage({serviceWorkers:'block'});
  await page.route('**/*',route=>{
   const {pathname,origin}=new URL(route.request().url());
   if(origin!=='http://localhost')return route.abort();
   if(pathname==='/')return route.fulfill({body:'<!doctype html>',contentType:'text/html'});
   if(!paths.has(pathname))return route.abort();
   return route.fulfill({path:fileURLToPath(new URL('../docs'+pathname,import.meta.url))});
  });
  await page.goto('http://localhost/');
  const result=await page.evaluate(async()=>{
   const {performances}=await import('./voices10.js');
   const {friendTakes}=await import('./voices11.js');
   const {takeFor,decodeTake}=await import('./expressive.js');
   const ctx=new OfflineAudioContext(1,48000,48000);
   let count=0,quietest=1;
   for(const line of Object.keys({...performances,...friendTakes})){
    const take=takeFor(line);
    const buffer=await decodeTake(ctx,take);
    const [,start,end]=take,rate=buffer.sampleRate;
    const samples=buffer.getChannelData(0).subarray(Math.round(start*rate),Math.round(end*rate));
    let power=0;
    for(let i=0;i<samples.length;i+=8)power+=samples[i]**2;
    const rms=Math.sqrt(power*8/samples.length);
    if(!(rms>.02&&rms<.2))throw Error('Unexpected level for '+line);
    quietest=Math.min(quietest,rms);
    count++;
   }
   return {count,quietest};
  });
  console.log(engine.name(),result.count,'performance windows decoded. Lowest RMS',result.quietest.toFixed(4));
 }finally{
  await browser.close();
 }
}
