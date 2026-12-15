import {supplies3D,keyboard} from './extra-3d.js';

const A='./assets/supplies4/';
const sprite=(name,alt='')=>`<img src="${A}${name}.webp" alt="${alt}" draggable="false">`;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,Math.floor(Number(n)||0)));

export function supplyOrder({seed=1,grade=2,level=2,table=0}) {
  let state=Number(seed)>>>0;
  const draw=(min,max)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return min+Math.floor((state/4294967296)*(max-min+1));};
  const g=clamp(grade,1,5), difficulty=clamp(level,1,5);
  const share=(state%2===1);
  const groups=draw(2,Math.min(6,g+2));
  const each=Number(table)>0?clamp(table,1,12):draw(2,Math.min(12,g+2+(difficulty>=4?2:0)));
  const total=groups*each,change=share?draw(1,Math.min(5,g+2)):draw(1,Math.min(total-1,g+3));
  const goal=share?each+change:total-change;
  const prompt=share
    ?`Share ${total} ribbon spools equally among ${groups} parade crews. Then add ${change} extra ${change===1?'spool':'spools'} to the lighthouse crew’s crate. How many spools will that crew take?`
    :`The baker sends ${groups} baskets with ${each} ${each===1?'bun':'buns'} in each. The bridge crew picks up ${change} ${change===1?'bun':'buns'}. How many buns will be left for the market?`;
  return {share,groups,each,total,change,goal,prompt,unit:share?'ribbon':'bun',bin:share?'crate':'basket',difficulty,
    explanation:share?`${total} ÷ ${groups} = ${each}. The lighthouse crew takes ${each} + ${change} = ${goal} spools.`:
      `${groups} × ${each} = ${total}. After the pickup, ${total} − ${change} = ${goal} buns remain.`};
}

export function suppliesGame(ctx) {
  const q=supplyOrder(ctx),d=ctx.draft||{};
  const loads=Array.from({length:q.groups},(_,i)=>clamp(d.loads?.[i],0,q.total));
  let stage=(d.stage===1&&loads.every(n=>n===q.each))?1:0, moved=clamp(d.moved,0,q.share?q.change:q.total), entry=String(d.entry||'').replace(/\D/g,'').slice(0,4);
  let drag=null, ghost=null, landing=-1, returning=false;
  const root=ctx.root, sum=()=>loads.reduce((a,b)=>a+b,0);
  const save=()=>ctx.save({loads:loads.slice(),stage,moved,entry});
  const cleanupDrag=()=>{ghost?.remove();ghost=null;drag=null;landing=-1;};
  const stateHint=()=>stage===1
    ?q.share?`Start with one crew’s equal share. Add ${q.change} more for the lighthouse crew.`:`Find the total in all ${q.groups} baskets. Take away the bridge crew’s ${q.change}.`
    :q.share?'Deal one spool to each crew at a time. Empty the supply shelf and keep the crates equal.':`Give each basket ${q.each} ${q.each===1?'bun':'buns'}. Multiplication counts equal groups.`;
  ctx.hint(stateHint);
  function add(index,amount=1) {
    if(index<0||index>=q.groups||stage!==0)return;
    if(sum()+amount>q.total){return;}
    loads[index]+=amount;ctx.sound('collect');save();draw(index);
  }
  function draw(flash=-1) {
    const active=document.activeElement;
    const focusKey=root.contains(active)&&active.matches('button')?Object.entries(active.dataset)[0]:null;
    const left=q.total-sum();
    const noun=q.share?'spool':'bun';
    const action=q.share?'Add to the lighthouse order':'Send to the bridge crew';
    const available=q.share?q.change-moved:q.total-moved;
    function cargo(label,count,control){
      const items=Array.from({length:count},()=>sprite(q.unit)).join('');
      return `<button class="su4-cargo" type="button" ${control} aria-label="${label}, ${count} ${noun}${count===1?'':'s'}">
        ${sprite(q.bin)}<span class="su4-goods" aria-hidden="true">${items}</span><strong>${label}</strong></button>`;
    }
    const bins=loads.map((n,i)=>`<div class="su4-bin-wrap"><button class="su4-bin ${i===flash?'su4-landed':''}" type="button" data-load="${i}" aria-label="Add one ${noun} to ${q.bin} ${i+1}, now ${n}">${sprite(q.bin)}<span class="su4-inside">${Array.from({length:Math.min(n,6)},()=>sprite(q.unit)).join('')}</span><span>${q.share&&i===0?'Lighthouse':q.share?'Crew '+(i+1):'Basket '+(i+1)} · ${n}</span></button><button type="button" class="su4-undo" data-take="${i}" aria-label="Return one ${noun} from ${q.bin} ${i+1}" ${n?'':'disabled'}>Return one</button></div>`).join('');
    root.innerHTML=`<section class="su4"><div class="su4-order"><p class="su4-step">${stage?'Final delivery':'At the supply counter'} · ${stage+1} of 2</p><h2>${q.share?'Ribbon for the parade':'Breakfast for the bridge crew'}</h2><p>${q.prompt}</p></div>
    <div class="su4-stage">${stage===0?`<div class="su4-rack"><button type="button" class="su4-source" data-source aria-label="Pick up a ${noun}"><img src="${A}${q.unit}.webp" alt="" draggable="false"><b>${left} on shelf</b></button><p>${q.share?'Fill the crew crates equally.':'Fill every picnic basket.'}<br><small>Tap a ${q.bin} or drag one ${noun} to it.</small></p></div><div class="su4-bins" style="--su4-cols:${Math.min(3,q.groups)}">${bins}</div>`:
    `<div class="su4-shipment"><p>${q.share?'Move the spare ribbon into the lighthouse crate.':'Move the crew’s buns into their pickup basket.'}</p><div class="su4-delivery">
      ${cargo(q.share?'Extra supplies':'Market order',available,'data-pack-object')}${cargo(q.share?'Lighthouse crew':'Bridge crew',q.share?q.each+moved:moved,'data-return-object')}
      </div><span>${q.share?'Extra spools packed':'Buns sent'} <b data-moved>${moved}</b></span></div>`}</div>
    ${stage===0?`<div class="su4-actions"><button data-row ${left>=q.groups?'':'disabled'}>Deal one to every ${q.bin}</button><button class="su4-go" data-check-loads>Check the ${q.bin}s</button></div>`:
    `<div class="su4-actions"><button data-move>${action}</button><button data-undo-move ${moved?'':'disabled'}>Undo one</button></div><form class="su4-form"><label>${q.share?'Spools in the lighthouse crate':'Buns left for the market'}<input required aria-label="Final quantity" inputmode="numeric" pattern="[0-9]*" maxlength="4" value="${entry}"></label><button type="submit" class="su4-go">Finish delivery</button></form>`}</section>`;
    if(stage===0){
      root.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>add(+b.dataset.load));
      root.querySelectorAll('[data-take]').forEach(b=>b.onclick=()=>{const i=+b.dataset.take;if(loads[i]){loads[i]--;save();draw(i);}});
      const source=root.querySelector('[data-source]');source.onclick=()=>ctx.say('Tap a basket or crate to put an item inside. You can also drag one there.');
      root.querySelector('[data-row]').onclick=()=>{if(left<q.groups)return;loads.forEach((n,i)=>loads[i]=n+1);ctx.sound('collect');save();draw();};
      root.querySelector('[data-check-loads]').onclick=()=>{
        if(loads.some(n=>n!==q.each)){ctx.mistake(left?'There are still supplies on the shelf. Try filling all the orders.':'Compare the loads. Return one from a larger group and give it to a smaller group.');return;}
        stage=1;save();ctx.sound('build');draw();ctx.say(q.share?'Now add the extra spools.':'Now hand over the bridge crew’s order.');
      };
    }else {
      const ship=()=>{if(!available)return;moved++;save();ctx.sound('collect');draw(-2);};
      const returnItem=()=>{if(moved){moved--;save();draw(-3);}};
      root.querySelector('[data-move]').onclick=ship;
      root.querySelector('[data-pack-object]').onclick=ship;
      root.querySelector('[data-undo-move]').onclick=returnItem;
      root.querySelector('[data-return-object]').onclick=returnItem;
      if(flash===-2||flash===-3){
        const target=root.querySelector(flash===-2?'[data-return-object]':'[data-pack-object]');
        target.querySelector('.su4-goods img:last-child')?.classList.add('su4-arrival');
      }
      const input=root.querySelector('input');input.oninput=()=>{entry=input.value;save();};
      root.querySelector('form').onsubmit=e=>{e.preventDefault();if(!/^\d{1,4}$/.test(input.value))return;
        if(moved!==q.change){ctx.mistake(`Check the order slip. This delivery calls for ${q.change} ${noun}${q.change===1?'':'s'} to move.`);return;}
        if(+input.value!==q.goal){ctx.mistake(stateHint());return;}
        ctx.complete(q.explanation);
      };
    }
    if(focusKey){
      const [key,value]=focusKey;
      const replacement=[...root.querySelectorAll('button:not(:disabled)')].find(button=>button.dataset[key]===value);
      (replacement||root.querySelector(stage?'[data-pack-object]':'[data-source]'))?.focus({preventScroll:true});
    }
    if(!loads.some(Boolean))returning=false;
    ctx.stage?.draw(s=>supplies3D(s,{q,stage,loads,moved,flash,left,available,returning,
      toggle(){returning=!returning;draw()}
    }));
  }
  function down(e){
    if(stage||!e.target.closest('[data-source]')||sum()>=q.total)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};root.setPointerCapture?.(e.pointerId);
  }
  function move(e){
    if(!drag||e.pointerId!==drag.id)return;
    if(!ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
    if(!ghost){ghost=document.createElement('img');ghost.className='su4-ghost';ghost.src=A+q.unit+'.webp';ghost.alt='';document.body.append(ghost);}
    e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
    const bin=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-load]');landing=bin&&root.contains(bin)?Number(bin.dataset.load):-1;
  }
  function end(e){if(!drag||drag.id!==e.pointerId)return;const i=landing;cleanupDrag();if(i>=0)add(i);}
  root.addEventListener('pointerdown',down);root.addEventListener('pointermove',move);root.addEventListener('pointerup',end);root.addEventListener('pointercancel',cleanupDrag);
  draw();ctx.say(q.prompt);
  const unbind=keyboard(ctx);
  return ()=>{unbind?.();cleanupDrag();root.removeEventListener('pointerdown',down);root.removeEventListener('pointermove',move);root.removeEventListener('pointerup',end);root.removeEventListener('pointercancel',cleanupDrag);};
}
