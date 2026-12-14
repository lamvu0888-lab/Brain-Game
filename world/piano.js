import * as T from 'three';
import {batch,dispose,spot} from './render.js';
import {friendModel} from './friends.js';
import {notePattern} from './passport.mjs';

const notes=['C','C sharp','D','D sharp','E','F','F sharp','G','G sharp','A','A sharp','B','High C'];
const white=[0,2,4,5,7,9,11,12];
const colors=[0xf26a64,0xf79b26,0xffcc40,0x8fbe49,0x2bb59c,0x4296ec,0x906cdb,0xe76b9f];
export function piano({hero,pup,display,play,say,note,win,reduced}){
 const root=new T.Group(),band=new T.Group(),keys=[],mats=new Map();
 root.add(band);
 const cube=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,12,9);
 function obj(g,c,x,y,z,w,h,d,parent=band){
   if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}));
   const o=new T.Mesh(g,mats.get(c));o.position.set(x,y,z);o.scale.set(w,h,d);o.receiveShadow=o.castShadow=true;parent.add(o);return o;
 }
 const box=(...args)=>obj(cube,...args);
 const gold=0xf5b84c,wood=0x72302c,red=0xbc5741,cream=0xffefbc,blue=0x193955;
 box(wood,0,-.1,0,20,.2,20);
 for(let x=-17;x<=17;x++)box((x%2)?0xba7751:0xc98253,x*.49,.016,0,.485,.032,16);
 for(const [z,c] of [[-2.95,0x5f91a4],[-2.89,0x33617a]])box(c,0,2.6,z,20,5.2,.1);
 for(let i=-16;i<=16;i++)box(0x315976,i*.42,.65,-2.82,.393,1.27,.092);
 box(gold,0,1.35,-2.77,20,.045,.12);
 for(let i=-3;i<=3;i++){
  const x=i*2.26;
  box(wood,x,2.61,-2.8,1.91,2.29,.18);box(0xffcf85,x,2.61,-2.68,1.7,2.1,.065);
  box(cream,x,2.61,-2.62,1.75,.08,.03);box(cream,x,2.61,-2.62,.068,2.1,.03);
  obj(sphere,gold,x,1.3,-2.54,.27,.31,.22);
  for(let j=0;j<6;j++)obj(sphere,j%2?0x4c8540:0x659d56,x+Math.sin(j)*.16,1.65+j*.04,-2.55,.17,.37,.14).rotation.z=Math.sin(j);
 }
 for(const s of [-1,1]){
  box(blue,s*2.6,1.97,-2.19,.58,4.14,.44);box(gold,s*2.6,.9,-2.17,.66,.13,.57);
  obj(sphere,0xb93752,s*3.1,1.82,-2,.65,2.25,.35);
 }
 // A wooden upright with individually moving key levers.
 box(0x24828a,0,.047,0,6.1,.043,4.1);box(gold,0,.074,0,5.88,.013,3.93);box(0x1b6477,0,.087,0,5.76,.02,3.83);
 box(wood,0,.44,.14,3.65,.72,1.12);box(red,0,.92,-.32,3.68,.89,.38);
 box(gold,0,1.38,-.327,3.69,.055,.41);box(wood,0,1.46,-.32,3.73,.116,.47);
 box(blue,0,1.149,-.118,3.45,.334,.042);
 box(gold,0,.769,.44,3.71,.073,1.16);
 for(let k=-8;k<=8;k++)obj(sphere,gold,k*.17,1.15+.033*Math.cos(k),-.078,.033,.033,.022);
 for(const s of [-1,1])box(wood,s*1.73,.872,.44,.191,.18,1.19);
 let idx=-1;
 for(let i=0;i<13;i++){
   const sharp=!white.includes(i);if(!sharp)idx++;
   const x=(idx-3.5+(sharp?.5:0))*.404;
   const key=new T.Group();key.position.set(x,sharp?.959:.846,sharp?.208:.445);
   key.userData.action='key:'+i;root.add(key);
   const tone=new T.Mesh(cube,new T.MeshStandardMaterial({color:sharp?0x201d32:0xfff7e2,roughness:.26}));
   tone.scale.set(sharp?.227:.388,.124,sharp?.62:1.09);key.add(tone);
   if(!sharp){
    const color=colors[idx];box(color,0,.066,.239,.364,.02,.31,key);
    const c=document.createElement('canvas');c.width=96;c.height=96;
    const ctx=c.getContext('2d');ctx.font='bold 74px BQ,sans-serif';ctx.textAlign='center';ctx.fillStyle='#162732';ctx.fillText(notes[i].slice(-1),48,74);
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
    const l=new T.Mesh(new T.PlaneGeometry(.251,.251),new T.MeshBasicMaterial({map:tex,transparent:true}));
    l.rotation.x=-Math.PI/2;l.position.set(0,.082,.218);key.add(l);
   }
   keys.push({key,tone,y:key.position.y,ttl:0});
 }
 batch(band);
 const bella=friendModel('bella');bella.position.set(0,.099,-1.82);bella.scale.setScalar(1.08);bella.add(spot(.8));root.add(bella);
 hero.position.set(-2.38,.1,-.1);hero.rotation.y=1.05;
 pup.position.set(2.42,.1,.47);pup.rotation.y=-.68;
 let phase='solo',pattern=[],cursor=0,wait=0,level=0,delight=0;
 const help='Listen closely. Can you play those notes back to me?';
 function update(message){
   const buttons=phase==='solo'?[['Play with Bella',begin,true]]:[['Hear again',()=>listen(),true],['Free play',solo]];
   display(message,buttons);
 }
 function solo(){phase='solo';update('Tap the keys to make music.')}
 function begin(){say(help);listen(true)}
 function listen(intro=false){
   phase='listen';cursor=0;wait=intro?3.61:.28;pattern=notePattern(level,5+level);
   update('Watch Bella’s keys…');
 }
 function press(n){
   note(n);keys[n].ttl=.48;
 }
 function strike(i){
   if(phase==='listen'||!keys[i])return;
   press(i);
   if(phase==='solo'){update(notes[i]);return}
   if(phase!=='repeat')return;
   if(pattern[cursor]!==i){update('Try '+notes[pattern[cursor]]+' next.');return}
   cursor++;
   if(cursor===pattern.length){
    delight=1.65;phase='done';level++;
    say('That was beautiful! Let’s play another song.');win('piano');
    display('A perfect duet!',[['Next tune',()=>listen(),true],['Free play',solo]]);
   }else update('Your turn · '+(cursor+1)+' of '+pattern.length);
 }
 const keyboard=e=>{if(document.querySelector('dialog[open]')||e.repeat)return;
   const n='awsedftgyhujk'.indexOf(e.key.toLowerCase());if(n>=0)strike(n)};
 window.addEventListener('keydown',keyboard);solo();
 return {root,get phase(){return phase},get score(){return level},hint:()=>phase==='repeat'?'Play '+notes[pattern[cursor]]+'.':help,
   tap(v,action){if(action?.startsWith('key:'))strike(+action.slice(4))},
   tick(dt,t){
    if(phase==='listen'&&(wait-=dt)<0){
      if(cursor===pattern.length){phase='repeat';cursor=0;update('Your turn · Start on '+notes[pattern[0]]+'.')}
      else{const n=pattern[cursor++];press(n);wait=.77;update('Bella plays '+notes[n]);}
    }
    for(const k of keys){
     k.ttl=Math.max(0,k.ttl-dt);
     k.key.position.y=k.y-(k.ttl>0?.047:0);
     k.tone.material.emissive.set(k.ttl>0?0xeda332:0x000000);
    }
    delight-=dt;
    hero.userData.tick(t,dt,0,delight>0?'happy':'idle');pup.userData.tick(t,dt,0,'sit');
    bella.userData.tick(t,dt,0,phase==='listen'?'piano':delight>0?'happy':'idle');
   },
   camera(eye,at,aspect){const d=Math.max(4.7,5.42/aspect);eye.set(0,1+d*.714,.16+d*.699);at.set(0,1,.16);return 54},
   dispose(){window.removeEventListener('keydown',keyboard);dispose(root)}
 };
}
