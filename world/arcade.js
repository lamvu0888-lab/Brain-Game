import {creativeGames,playCreative} from './creative-realms.js';
import {wildGames,playWild} from './wild-realms.js';
import {petGames,playPetGame} from './pet-realms.js';
import {sheet,notify} from './ui.js';
import {log,prize,advance} from './expeditions.mjs';
import {actions,playAction} from './action-realms.js';
import {makers,playMaker} from './maker-realms.js';
import {rides,playRide} from './transport-realms.js';

export const packs={
 sports:['Action park',actions,playAction,'mountain'],
 garage:['Garage',rides,playRide,'sailboat'],
 wild:['Outdoor club',wildGames,playWild,'forest'],
 pets:['Pet club',petGames,playPetGame,'keeper'],
 creative:['Inventors',creativeGames,playCreative,'bridge'],
 makers:['Maker studio',makers,playMaker,'robot']
};
export const games=Object.values(packs).flatMap(([,games])=>games);
export const findPack=id=>Object.keys(packs).find(k=>packs[k][1].some(g=>g.id===id));
const shell=`<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="./studio.css"><style>
@font-face{font-family:BQ;src:url(./assets/bricolage.woff) format('woff');font-weight:200 900}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;font-family:BQ,sans-serif}
body{font-size:16px;font-weight:750}
button{color:inherit;font:inherit;padding:7px 14px;cursor:pointer;touch-action:manipulation}
#mast{z-index:12}
#mast .mast-inner{display:flex;justify-content:space-between;padding: max(9px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) 0 max(10px,env(safe-area-inset-left))}
#studio [hidden]{display:none!important}
#studio .stage-dock{bottom:max(11px,env(safe-area-inset-bottom));right:max(10px,env(safe-area-inset-right));left:max(10px,env(safe-area-inset-left))}
#studio .stage-actions{max-width:850px}
@media(max-height:500px){#studio .stage-dock{bottom:4px}}
@media(max-width:520px) and (max-height:500px){#studio header{width:calc(100% - 178px)}}
</style></head><body data-world><div id="mast"><div class="mast-inner"><button id="playback">‹ Play</button><button id="townback">Town</button></div></div><main id="screen"></main></body></html>`;

export function arcade({studio,p,w,sound,save,status,freeze,resume},id,back){
 const pack=findPack(id);
 if(!pack)return;
 const [,items,play]=packs[pack],item=items.find(g=>g.id===id);
 const host=document.createElement('dialog'),frame=document.createElement('iframe');
 let closed=false,bonus=0,continued=false;
 sheet.close();freeze();
 host.id='original-host';host.className='play-zone';host.setAttribute('aria-label',item.title);
 frame.title=item.title;frame.allow='autoplay';host.append(frame);
 function exit(menu=false){
  if(closed)return;
  closed=true;studio.close();host.remove();sound.quiet();save();status();resume();
  if(menu)back(pack,continued);
  else if(continued||bonus)notify((continued?'Mission updated!  ':'')+(bonus?'+'+bonus+' stars':''),3500)
 }
 host.oncancel=e=>{e.preventDefault();exit()};
 host.onclose=()=>exit();
 frame.onload=()=>{
   if(closed)return;
   const doc=frame.contentDocument;
   if(!doc.getElementById('screen'))return;
   doc.getElementById('playback').onclick=()=>exit(true);
   doc.getElementById('townback').onclick=()=>exit();
   doc.addEventListener('keydown',e=>{if(e.key==='Escape')exit()});
   try{
    const stage=studio.mount({id,aux:true,profile:p,title:item.title,root:doc.getElementById('screen'),say:sound.say,sound:sound.play});
    const state=log(w).games[pack]??={};
    play(stage,id,{state,save,sound:sound.play,say:sound.say,exit:()=>exit(),home:()=>exit(true),
     win(key,message){
       if(closed||key!==id)return;
       const n=prize(p,'play/'+id,3);bonus+=n;
       continued=advance(p,id)||continued;
       status();save();sound.play('success');
       const messageText=(message||'Great work!')+(n?'  +3 stars':'')+(continued?'  Mission updated!':'');
       stage.feedback(messageText);sound.say(messageText);
     }});
   }catch(e){console.error(e);exit();notify('Let’s try a different game.',3000)}
 };
 frame.srcdoc=shell;document.body.append(host);host.showModal();
}
