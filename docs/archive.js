// The illustrated lessons and the world share one journal and one set of
// generators. A separate document isolates their styles and gesture handlers.
import {missions} from './catalog.js';

export const originalTitles=Object.freeze({
 ...Object.fromEntries(Object.entries(missions).map(([id,m])=>[id,m.title])),
 museum:'The missing fossil',books:'Story loft',daily:'Daily adventure',
 weekly:'Weekly project',adventure:'Quick adventure',gallery:'All missions',
 parents:'Parent settings',pet:'My pet',petshop:'Pet shop',fashion:'Pet fashion',
 playground:'Pet playground',adopt:'Adopt a friend',closet:'Pet closet',
 drawing:'Seaside art studio',golf:'Clover mini golf',fishing:'Fishing cove',
 town:'My town',resume:'Continue learning'
});
let active=false;
export function launchOriginal(id,onReturn){
 if(active||!Object.hasOwn(originalTitles,id))return false;
 const title=originalTitles[id];
 const host=document.createElement('dialog');
 host.id='original-host';host.setAttribute('aria-label',title);
 const frame=document.createElement('iframe');
 frame.title=title;frame.allow='autoplay';
 // A fragment selects the activity without changing the service worker cache key.
 frame.src=new URL('./classic.html#world='+encodeURIComponent(id),import.meta.url).href;
 const waiting=document.createElement('div');
 const status=document.createElement('p');
 status.setAttribute('role','status');status.textContent='Opening '+title+'…';
 const exit=document.createElement('button');
 exit.type='button';exit.textContent='Back to 3D';
 const style=document.createElement('style');
 style.textContent=[
  '#original-host{padding:0;margin:auto;border:0;width:100%;height:100%;max-width:100%;max-height:100%;background:#fbf9ec;color:#203f38;overflow:hidden;box-shadow:0 12px 50px #06152488}',
  '#original-host::backdrop{background:#0d233d75;backdrop-filter:blur(4px)}',
  '#original-host iframe{display:block;width:100%;height:100%;border:0;background:#fbf9ec}',
  '#original-host div{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;background:#fbf9ec;padding:20px;text-align:center}',
  '#original-host button{font-size:16px;min-height:44px}',
  '@media(min-width:800px) and (min-height:560px){#original-host{width:min(1180px,96vw);height:94dvh;border-radius:24px;border:3px solid #fff2d2}}'
 ].join('\n');
 waiting.append(status,exit);
 host.append(style,frame,waiting);
 let closed=false;
 const timeout=setTimeout(()=>{status.textContent='This activity could not open. Reconnect and try again.'},20000);
 function finish(){
  if(closed)return;
  closed=true;active=false;clearTimeout(timeout);
  window.removeEventListener('message',receive);
  if(host.open)host.close();
  host.remove();
  onReturn?.();
 }
 function close(){
  // Remove an unavailable frame directly. For a loaded scene, let it stop
  // its own animation, timers and narration before disposing the document.
  if(waiting.isConnected)return finish();
  frame.contentWindow.postMessage({type:'bq:leave-original'},location.origin);
  setTimeout(finish,500);
 }
 function receive(e){
  if(e.origin!==location.origin||e.source!==frame.contentWindow)return;
  if(e.data?.type==='bq:original-ready'){
   clearTimeout(timeout);waiting.remove();frame.focus();
  }else if(e.data?.type==='bq:original-done')finish();
 }
 window.addEventListener('message',receive);
 host.addEventListener('cancel',e=>{e.preventDefault();close()});
 host.addEventListener('close',finish,{once:true});
 exit.onclick=close;
 active=true;
 document.body.append(host);host.showModal();
 return true;
}
