import {workshop3D} from './extra-3d.js';
// Three visual workshops. All generators use the saved mission seed; every puzzle has a witness solution.
function random(seed) {
  let state = Number(seed) >>> 0;
  return size => {state=(Math.imul(1664525,state)+1013904223)>>>0;return Math.floor(state*size/4294967296);};
}
const bound=(n,low,high)=>Math.min(high,Math.max(low,Number.isFinite(Number(n))?Math.floor(Number(n)):low));
const palette=['#e78d69','#73b9b0','#e8bb62','#a492c7','#7ba3c3','#a6be73'];
const shapes=[
 ['AAB','CCB'],
 ['AABB','CCDB','CCDD'],
 ['.AAB','AACB','DDCB','DCC.'],
 ['.AAB.','AAABB','CCDBB','CEDDF','.EEFF'],
];
function canonical(points) {
  const top=Math.min(...points.map(p=>p[1])),firstX=Math.min(...points.filter(p=>p[1]===top).map(p=>p[0]));
  return points.map(([x,y])=>[x-firstX,y-top]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
}
export function oriented(piece,quarterTurns) {
  let points=piece;
  for(let i=0;i<(quarterTurns%4+4)%4;i++)points=points.map(([x,y])=>[-y,x]);
  return canonical(points);
}
export function puzzleOrder(kind,ctx) {
  const grade=bound(ctx.grade,1,5),level=bound(ctx.level,1,5),rng=random(ctx.seed);
  if(kind==='treasure') {
    const side=grade<=1?3:4;
    const tens=grade===1?1:1+rng(6),units=rng(10-side+1);
    const hundreds=grade>=3?1+rng(8):0;
    const base=100*hundreds+10*tens+units,index=rng(side*side);
    const numbers=Array.from({length:side*side},(_,i)=>base+10*Math.floor(i/side)+i%side);
    const answer=numbers[index],t=Math.floor(answer/10)%10,u=answer%10,h=Math.floor(answer/100);
    const advanced=grade>=4||grade===3&&level>=4;
    const clue=advanced?'Start at '+(answer-10+1)+'. Travel ten more, then one less. Dig at the number you reach.':
      'The clue shows '+(h?h+' hundred'+(h===1?'':'s')+', ':'')+t+' ten'+(t===1?'':'s')+' and '+u+' one'+(u===1?'':'s')+'. Find that marker, then dig.';
    return {kind,side,numbers,index,answer,clue,explanation:advanced?(answer-9)+' + 10 − 1 = '+answer+'.':'The marker '+answer+' is '+(h?h+' hundreds, ':'')+t+' tens and '+u+' ones.'};
  }
  if(kind==='mosaic') {
    const layout=shapes[bound(Math.floor((grade+level-3)/2),0,3)];
    const labels=[...new Set(layout.join('').replaceAll('.',''))];
    const pieces=labels.map(ch=>canonical(layout.flatMap((row,y)=>[...row].flatMap((v,x)=>v===ch?[[x,y]]:[]))));
    const starts=labels.map(()=>grade>=2?rng(4):0);
    return {kind,layout,pieces,starts,labels,clue:'Restore the harbor’s stained-glass window. Choose a tile, then tap an empty pane to place its gold dot there. Fill the whole outline.'};
  }
  const count=grade<3?3:4,extra=grade>=2?2:1;
  const parts=Array.from({length:count+extra},(_,i)=>({base:i+2,height:1+rng(grade<3?3:5),id:i}));
  const shuffled=parts.map(p=>p.id);
  for(let i=shuffled.length-1;i>0;i--){const j=rng(i+1);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
  const solution=shuffled.slice(0,count).sort((a,b)=>b-a);
  const target=solution.reduce((n,id)=>n+parts[id].height,0);
  return {kind,parts,solution,target,count,clue:'Build a '+target+'-meter lookout with exactly '+count+' floors. Start with a wide floor. Each floor above must be narrower.'};
}
export function mosaicCells(puzzle,id,x,y,rot) {
  return oriented(puzzle.pieces[id],rot).map(([dx,dy])=>[x+dx,y+dy]);
}
export function fits(puzzle,occupied,id,x,y,rot) {
  return mosaicCells(puzzle,id,x,y,rot).every(([a,b])=>b>=0&&b<puzzle.layout.length&&a>=0&&a<puzzle.layout[b].length&&puzzle.layout[b][a]!=='.'&&!occupied.has(a+','+b));
}
const art={
 flag:'<path d="M14 30V5" stroke="#725747" stroke-width="2.6"/><path d="m15 5 16 2-5 5 5 4-16-2z" fill="#ef8962" stroke="#9c5d46" stroke-width="1.3"/>',
 gem:'<path d="m3 13 7-8h14l7 8-14 16Z" fill="#58c5bb" stroke="#237b72" stroke-width="2"/><path d="m3 13 28 0M10 5l7 24 7-24" fill="none" stroke="#d2fbdb" stroke-width="1.5"/>',
 tower:'<path d="M5 30h23V10l-5-3-5 3-7-4-6 4Z" fill="#efc886" stroke="#866541" stroke-width="2"/><path d="M12 30V19q5-8 9 0v11" fill="#6b745f"/>',
};
const glyph=k=>'<svg viewBox="0 0 34 34" aria-hidden="true">'+art[k]+'</svg>';
const action=(name,label,attrs='')=>'<button type="button" class="xe-btn" data-xa="'+name+'" '+attrs+'>'+label+'</button>';
function glass(points,color) {
  const a=Math.min(...points.map(p=>p[0])),b=Math.max(...points.map(p=>p[0]));
  const h=Math.max(...points.map(p=>p[1]))+1;
  const cells=points.map(([x,y])=>`<g transform="translate(${(x-a)*18+2} ${y*18+2})"><rect width="17.5" height="17.5" rx="2" fill="${color}" stroke="#536163" stroke-width="1.3"/><path d="M2 3h12L3 13Z" fill="#fff" opacity=".27"/></g>`).join('');
  return `<svg viewBox="0 0 ${(b-a+1)*18+4} ${h*18+4}" aria-hidden="true">${cells}<circle cx="${(0-a)*18+10.5}" cy="10.5" r="3" fill="#ffd362" stroke="#74593d" stroke-width="1"/></svg>`;
}
function makeExtra(kind,ctx) {
  const o=puzzleOrder(kind,ctx),root=ctx.root,old=ctx.draft||{},abort=new AbortController();
  const state={marker:kind==='treasure'?bound(old.marker||0,0,o.side**2-1):0,dug:[],stack:[],placed:{},active:0,rot:[]};
  if(kind==='treasure')state.dug=Array.isArray(old.dug)?[...new Set(old.dug.filter(i=>Number.isInteger(i)&&i>=0&&i<o.side**2&&i!==o.index))]:[];
  if(kind==='tower'&&Array.isArray(old.stack)) for(const id of old.stack){
    if(!o.parts[id]||state.stack.includes(id)||state.stack.length>=o.count||state.stack.length&&state.stack.at(-1)<=id)break;
    state.stack.push(id);
  }
  if(kind==='mosaic'){
    state.active=bound(old.active||0,0,o.pieces.length-1);
    state.rot=o.starts.map((x,i)=>Number.isInteger(old.rot?.[i])?bound(old.rot[i],0,3):x);
    for(let id=0;id<o.pieces.length;id++){
      const pos=old.placed?.[id];if(!Array.isArray(pos)||pos.length!==2||!pos.every(Number.isInteger))continue;
      if(fits(o,occupied(),id,...pos,state.rot[id]))state.placed[id]=pos;
    }
  }
  let note='',done=false,wonTimer=0,drag=null,ghost=null,skipClick=0;
  function occupied() {
    const occ=new Map();
    for(const [id,pos] of Object.entries(state.placed)) for(const [x,y] of mosaicCells(o,+id,...pos,state.rot[id])) occ.set(x+','+y,+id);
    return occ;
  }
  function save(){ctx.save(structuredClone(state));}
  function update(msg=''){note=msg;ctx.sound('tap');save();draw();}
  function retry(msg){note=msg;draw();ctx.mistake(msg);}
  function finish(why){if(done)return;done=true;note=why;draw();ctx.sound('win');wonTimer=setTimeout(()=>ctx.complete(why),ctx.stage?1050:380);}
  function treasure() {
    return `<div class="xe-parchment"><div class="xe-compass" aria-hidden="true">N<span>✦</span></div><div class="xe-chart" style="--side:${o.side}">${o.numbers.map((n,i)=>`<button type="button" data-xa="mark" data-n="${i}" aria-label="Walk to ${n}" aria-pressed="${i===state.marker}" class="xe-coordinate ${i===state.marker?'here':''} ${state.dug.includes(i)?'dug':''}">${i===state.marker?glyph(done?'gem':'flag'):''}<b>${n}</b></button>`).join('')}</div><div class="xe-waves" aria-hidden="true"></div></div><div class="xe-tools">${action('dig','Dig at '+o.numbers[state.marker])}</div>`;
  }
  function mosaic() {
    const occ=occupied(),w=o.layout[0].length;
    return `<div class="xe-glassframe"><div class="xe-outline" style="--side:${w}">${o.layout.flatMap((row,y)=>[...row].map((ch,x)=>{
      if(ch==='.')return '<span class="xe-void"></span>';
      const id=occ.get(x+','+y);
      return `<button type="button" class="xe-pane ${id==null?'empty':'fitted'}" data-xa="pane" data-x="${x}" data-y="${y}" aria-label="${id==null?'Place tile at':'Lift tile at'} row ${y+1}, column ${x+1}" style="${id==null?'':'--glass:'+palette[id]}"></button>`;
    })).join('')}</div></div><div class="xe-rack">${o.pieces.map((ps,id)=>`<button type="button" class="xe-tile" data-xa="tile" data-n="${id}" ${state.placed[id]?'disabled':''} aria-pressed="${id===state.active}" aria-label="Choose tile ${id+1}">${glass(oriented(ps,state.rot[id]),palette[id])}</button>`).join('')}</div><div class="xe-tools">${action('turn','Rotate tile',state.placed[state.active]?'disabled':'')}${action('clear','Start window again')}${Object.keys(state.placed).length===o.pieces.length?action('hang','Hang finished window'):''}</div>`;
  }
  function tower(){
    const height=state.stack.reduce((a,id)=>a+o.parts[id].height,0);
    const block=(p,i,placed=false)=>`<span class="xe-storey" style="--brick:${palette[p.id%palette.length]};width:${placed?35+p.base*7:43+p.base*7}%;height:${placed?12+6*p.height:16+3*p.height}px"><i></i><b>${p.height} m</b></span>`;
    return `<div class="xe-yard"><div class="xe-measure">${height} / ${o.target} m</div><div class="xe-tower">${state.stack.map(id=>block(o.parts[id],id,true)).reverse().join('')}<span class="xe-foundation"></span></div></div><div class="xe-rack">${o.parts.map(p=>`<button type="button" data-xa="floor" data-n="${p.id}" class="xe-part" ${state.stack.includes(p.id)?'disabled':''} aria-label="Place floor ${p.base} wide and ${p.height} meters tall">${block(p,p.id)}<b>${p.base} wide</b></button>`).join('')}</div><div class="xe-tools">${action('undo','Lift top floor',state.stack.length?'':'disabled')}${action('inspect','Open lookout')}</div>`;
  }
  function draw() {
    ctx.stage?.draw(s=>workshop3D(s,{o,state,done,note,oriented,occupied:occupied(),placeTile}));
    root.innerHTML=`<section class="xe-game xe-${kind}"><p class="xe-prompt">${o.clue}</p>${kind==='treasure'?treasure():kind==='mosaic'?mosaic():tower()}<p role="status" class="xe-note">${note}</p></section>`;
  }
  function placeTile(x,y,id) {
    if(!Number.isInteger(id)||state.placed[id])return;
    if(!fits(o,occupied(),id,x,y,state.rot[id])){retry('That tile crosses a border or another tile. Try a new anchor or turn it.');return;}
    state.placed[id]=[x,y];
    const next=o.pieces.findIndex((_,i)=>!state.placed[i]);
    if(next===-1){update('Every pane is filled. Hang your finished window!');return;}
    state.active=next;update();
  }
  function play(el){
    if(done||el.disabled)return;
    const a=el.dataset.xa,n=Number(el.dataset.n);
    if(a==='mark'){state.marker=n;update();return;}
    if(a==='dig'){
      if(state.marker===o.index){finish('Treasure found! '+o.explanation);return;}
      if(!state.dug.includes(state.marker))state.dug.push(state.marker);save();retry('Sand and seashells! Read the number clue again.');return;
    }
    if(a==='floor'){
      if(state.stack.length>=o.count){retry('The lookout already has all its floors. Lift one to change the design.');return;}
      if(state.stack.length&&state.stack.at(-1)<=n){retry('This floor needs a wider support underneath. Choose a narrower floor or lift the top one.');return;}
      state.stack.push(n);update();return;
    }
    if(a==='undo'){state.stack.pop();update();return;}
    if(a==='inspect'){
      const h=state.stack.reduce((v,id)=>v+o.parts[id].height,0);
      if(h===o.target&&state.stack.length===o.count){finish('Your '+o.count+' floors are '+state.stack.map(id=>o.parts[id].height).join(' + ')+' = '+o.target+' meters tall!');return;}
      retry('Compare your floor count and height with the plan. You can lift the top floor.');return;
    }
    if(a==='tile'){state.active=n;update();return;}
    if(a==='hang'){if(Object.keys(state.placed).length===o.pieces.length)finish('You joined '+o.pieces.length+' pieces into a single window, with no gaps or overlaps.');return;}
    if(a==='turn'){state.rot[state.active]=(state.rot[state.active]+1)%4;update();return;}
    if(a==='clear'){state.placed={};state.rot=[...o.starts];state.active=0;update();return;}
    if(a==='pane'){
      const x=+el.dataset.x,y=+el.dataset.y,id=occupied().get(x+','+y);
      if(id!=null){delete state.placed[id];state.active=id;update('Tile back on the tray.');}
      else placeTile(x,y,state.active);
    }
  }
  root.addEventListener('click',e=>{if(performance.now()<skipClick)return;const el=e.target.closest('[data-xa]');if(el)play(el)},{signal:abort.signal});
  if(kind==='mosaic'){
    root.addEventListener('pointerdown',e=>{const tile=e.target.closest('[data-xa="tile"]');if(tile&&!tile.disabled&&!done)drag={id:+tile.dataset.n,x:e.clientX,y:e.clientY,pointer:e.pointerId};},{signal:abort.signal});
    window.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.pointer)return;
      if(!ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
      if(!ghost){ghost=document.createElement('div');ghost.className='xe-ghost';ghost.innerHTML=glass(oriented(o.pieces[drag.id],state.rot[drag.id]),palette[drag.id]);document.body.append(ghost);}
      ghost.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
    },{signal:abort.signal});
    window.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.pointer)return;const move=drag;drag=null;if(!ghost)return;ghost.remove();ghost=null;skipClick=performance.now()+350;
      const pane=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-xa="pane"]');
      if(pane&&root.contains(pane))placeTile(+pane.dataset.x,+pane.dataset.y,move.id);
    },{signal:abort.signal});
    window.addEventListener('pointercancel',()=>{drag=null;ghost?.remove();ghost=null;},{signal:abort.signal});
  }
  ctx.hint(()=>kind==='treasure'?'The labels go up by one to the right and ten down a row.':kind==='mosaic'?'Match a corner first. The gold dot in the tile goes on the pane you tap.':'Try the wide floors first. Count the meters on the faces of the floors.');
  draw();
  return ()=>{abort.abort();clearTimeout(wonTimer);ghost?.remove();};
}
export const extraGames=Object.fromEntries(['treasure','mosaic','tower'].map(k=>[k,ctx=>makeExtra(k,ctx)]));
