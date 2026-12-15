// Interactive props for the original seeded workshops. Inputs are routed to the
// original action handlers so either presentation can resume the same round.
const gold=0xf8b63a,brass=0xb66c26,wood=0x99522c,spruce=0x2b6266,teal=0x17857c,ivory=0xffedbf;
const colours=[0xe2684c,0x41b6b2,0xffbf38,0x9c7fe0,0x438aca,0x84b642];
const tau=Math.PI*2;
const numericKeys=new WeakMap();

export function keyboard(ctx){
 if(!ctx.stage)return;
 const onKey=e=>{
  if(!document.documentElement.classList.contains('immersive')||e.ctrlKey||e.metaKey||e.altKey||
     document.querySelector('dialog[open]')||e.target?.matches?.('input,textarea'))return;
  const input=ctx.root.querySelector('input'),keys=numericKeys.get(input);
  if(!keys)return;
  if(/^[0-9]$/.test(e.key))keys.key(e.key);
  else if(e.key==='Backspace')keys.del();
  else if(e.key==='Enter'&&!e.target?.matches?.('button'))keys.submit();
  else return;
  e.preventDefault();
 };
 document.addEventListener('keydown',onKey);
 return ()=>document.removeEventListener('keydown',onKey);
}

function dragTo(s,obj,drop){
 const home=obj.position.clone();
 s.drag(obj,(target,p)=>{
  obj.position.copy(home);
  drop(target,p);
 },p=>{if(p)obj.position.set(p.x,.68,p.z)});
}

function settle(s,obj,amount){
 if(s.reduced)return;
 const base=obj.position.y;
 s.tick(t=>{obj.position.y=base+amount*Math.pow(Math.max(0,1-4*t),2)});
}

function coin(s,p,x,y,z,r){
 s.cyl(p,x,y,z,r,r,r*.4,gold,12);
 s.cyl(p,x,y+r*.25,z,.67*r,.67*r,r*.14,0xffe386,8);
}
function shadow(s,p,x,z,width,depth,opacity=.43){
 const cast=s.blob(p,x,z,width,opacity);
 cast.scale.y=depth/width;
}

// The physical calculator writes the standard input. This is also used for
// independent checks, so the screen shows only the child's own entry.
function machine(s,input,y,z,submitText){
 const p=s.group(null,0,y,z),ctx=s.ctx;
 const locked=()=>!input.value.trim();
 const write=value=>{
  input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));
  ctx.sound('tap');
  s.refresh();
 };
 const key=digit=>{
  const v=input.selectionStart===0&&input.selectionEnd===input.value.length?'':input.value;
  if(v.length<input.maxLength)write(v+digit);
 };
 const del=()=>{if(input.value)write(input.value.slice(0,-1))};
 const submit=()=>{if(!locked())input.form.requestSubmit()};
 numericKeys.set(input,{key,del,submit});
 shadow(s,p,0,0,3.75,1.86,.66);
 s.box(p,0,.1,0,5.7,.31,2.35,0x274452,.14);
 s.box(p,0,.27,0,5.55,.15,2.23,0x46a598,.08);
 s.box(p,0,.36,-1.03,5.64,.08,.17,gold,.036);
 for(const x of [-2.68,2.68])for(const v of [-.9,.9])coin(s,p,x,.35,v,.065);
 // Paper tape display, with twin brass rollers and side handle.
 s.box(p,0,.64,-1.15,3.35,.95,.29,wood,.11);
 for(const x of [-1.72,1.72]){
  s.cyl(p,x,.62,-1.14,.15,.15,.9,gold);
  s.ball(p,x,1.08,-1.14,.16,.13,.16,brass);
 }
 s.label(p,input.value||'?',0,.95,-.87,2.67,.57,'#163c43','#fff6c8');
 for(let i=0;i<10;i++){
  const digit=String((i+1)%10),x=(i%5-2)*1.03,dz=Math.floor(i/5)*.92-.34;
  const k=s.group(p,x,.42,dz);
  s.cyl(k,0,0,0,.42,.45,.16,brass);
  s.cyl(k,0,.12,0,.4,.41,.13,ivory);
  s.label(k,digit,0,.215,.01,.61,.49,'#ffefc9','#123f4a');
  s.tap(k,()=>key(digit),'Enter '+digit);
 }
 const handle=s.group(p,2.59,.35,-.25);
 s.rod(handle,0,0,0,.41,.69,-.11,.064,0xd9a76b);
 s.ball(handle,.41,.69,-.11,.25,.25,.25,0xf05438);
 s.tap(handle,()=>{if(!locked())submit()},submitText);
 s.action('Erase',del,false,locked());
 s.action(submitText,submit,true,locked());
}

export function notebook3D(s,q,input){
 s.theme('library');s.view(8,.69,.78,0);
 s.tell(q.note);s.note('Tap the number keys to write your answer.');
 s.person(null,0,0,-1.94,'library',1.34,'wave');
 shadow(s,null,0,-1.94,.711,.352);
 shadow(s,null,-2.24,-1.81,1.267,.852);
 shadow(s,null,2.05,-1.89,.893,.677);
 // Pile of field journals and an open sketchbook.
 for(let i=0;i<4;i++){
  const b=s.group(null,-2.24,i*.235,-1.81);
  b.rotation.y=Math.sin(i*4)*.18;
  s.box(b,0,.115,0,1.69,.16,1.01,ivory,.03);
  for(const y of [.025,.205])s.box(b,0,y,0,1.74,.046,1.08,colours[4-i],.02);
  s.box(b,-.845,.115,0,.11,.23,1.08,colours[4-i],.04);
  for(const z of [-.33,.33])s.box(b,-.845,.115,z,.13,.235,.065,gold,.02);
 }
 s.cyl(null,-2.16,1.01,-1.72,.37,.36,.13,brass);
 s.cyl(null,-2.16,1.09,-1.72,.325,.325,.06,ivory);
 for(let i=0;i<2;i++){
  const g=s.group(null,-2.16,1.13,-1.72);
  g.rotation.y=i*Math.PI+.45;
  s.cyl(g,0,0,.12,.094,.094,.042,i?teal:0xe2352f,3);
 }
 // A small, spinning model of Earth on a wooden pedestal.
 s.cyl(null,2.05,.12,-1.89,.41,.57,.22,wood);
 s.cyl(null,2.05,.36,-1.89,.11,.13,.36,gold);
 const earth=s.group(null,2.05,1.22,-1.89);
 s.ring(null,2.05,1.22,-1.89,.8,.045,brass);
 s.ball(earth,0,0,0,.685,.685,.685,0x388ed4);
 for(let i=0;i<15;i++){
  const land=s.group(earth);
  land.rotation.order='YXZ';land.rotation.y=i*2.421;land.rotation.x=Math.sin(i*2.8)*.89;
  s.ball(land,0,0,.642,.18+.065*(i%3),.185,.075,i%3?0x86bd49:0xafd463);
 }
 if(!s.reduced)s.tick(t=>earth.rotation.y=t*.32);
 machine(s,input,0,.97,'Save answer');
}

function goods(s,parent,ribbon,i){
 if(ribbon){
  s.cyl(parent,0,.13,0,.125,.125,.205,colours[i%6],12);
  for(const y of [.025,.24])s.cyl(parent,0,y,0,.145,.145,.045,ivory,12);
  s.cyl(parent,0,.268,0,.04,.04,.018,brass,8);
 }else{
  s.ball(parent,0,.104,0,.16,.122,.155,0xe99136);
  for(const x of [-.065,.022,.095])s.ball(parent,x,.216-2*x*x,0,.019,.013,.073,0xffd481).rotation.y=-.27;
 }
}
function crate(s,p,ribbon,count,arrive){
 shadow(s,p,0,.063,1.258,.773,.57);
 s.box(p,0,.095,0,1.69,.17,1.04,wood,.07);
 for(const z of [-.478,.478])for(let j=0;j<2;j++)
  s.box(p,0,.18+j*.14,z,1.67,.123,.09,j?0xe0a056:0xbf7837,.02);
 for(const x of [-.799,.799]){
  s.box(p,x,.254,0,.106,.358,1.012,0xce8946,.03);
  for(const z of [-.48,.48])s.box(p,x,.23,z,.115,.46,.12,wood,.025);
 }
 if(!ribbon){
  const hoop=s.ring(p,0,.25,0,.5,.041,wood);
  hoop.scale.set(1.55,.95,1);
 }
 const pile=s.group(p,0,.203,0);
 const depth=count>36?4:3,cols=count>36?6:4,cap=depth*cols;
 pile.scale.setScalar(count>36?.687:.976);
 for(let i=0;i<count;i++){
  const item=s.group(pile,(i%cols-(cols-1)/2)*(count>36?.37:.34),Math.floor(i/cap)*.26,
    (Math.floor(i/cols)%depth-(depth-1)/2)*.303);
  goods(s,item,ribbon,i);
  if(i===count-1&&arrive)settle(s,item,1.1);
 }
}

export function supplies3D(s,{q,stage,loads,moved,flash,left,available,returning,toggle}){
 const root=s.ctx.root,click=selector=>root.querySelector(selector).click();
 const unit=q.share?'spool':'bun';
 s.theme('market');s.tell(q.prompt);
 s.view(8,stage ? .79 : .81,.65,0);
 if(!stage){
  const rows=loads.length>3?2:1;
  s.note(returning?'Tap a load to return one '+unit+'.':('Tap a '+q.bin+' or drag a '+unit+' from the shelf.'));
  s.person(null,-2.6,0,-2.14,q.share?'pier':'bakery',1.215,'wave');
  shadow(s,null,-2.6,-2.14,.673,.38);
  const source=s.group(null,0,0,-1.99);
  shadow(s,source,0,.05,1.914,.882,.58);
  s.box(source,0,.19,0,2.67,.36,.91,wood,.075);
  s.box(source,0,.38,0,2.79,.105,.99,0xe6b164,.04);
  for(let i=0;i<Math.min(left,12);i++){
   const g=s.group(source,(i%6-2.5)*.366,.435,Math.floor(i/6)*.33-.16);
   goods(s,g,q.share,i);
  }
  s.label(source,left+' on shelf',0,1.295,-.27,2.14,.48);
  s.tap(source,()=>click('[data-source]'),'Pick up a '+unit);
  if(left>0){
   const carry=s.group(null);goods(s,carry,q.share,0);carry.visible=false;
   s.drag(source,target=>{
    carry.visible=false;
    if(target?.userData.load!==undefined)click('[data-load="'+target.userData.load+'"]');
   },p=>{if(p){carry.visible=true;carry.position.set(p.x,.58,p.z)}});
  }
  loads.forEach((value,i)=>{
   const row=Math.floor(i/3),inRow=Math.min(3,loads.length-row*3),x=(i%3-(inRow-1)/2)*2.18;
   const z=rows===1?.71:row?1.68:-.114;
   const g=s.group(null,x,0,z),title=q.share?(i===0?'Lighthouse':'Crew '+(i+1)):'Basket '+(i+1);
   crate(s,g,q.share,value,i===flash);
   s.label(g,title+' · '+value,0,.246,.708,1.89,.44,
    returning&&value?'#ffb39c':'#fff0be');
   g.userData.load=i;
   s.tap(g,()=>click((returning?'[data-take="':'[data-load="')+i+'"]'),
    (returning?'Return one from ':'Pack ')+title);
  });
  s.action(returning?'Pack again':'Take back',toggle,false,!returning&&!loads.some(Boolean));
  s.action('One each',()=>click('[data-row]'),false,left<q.groups);
  s.action('Check loads',()=>click('[data-check-loads]'),true);
 }else{
  s.note((q.share?'Extra spools packed':'Buns sent')+' · '+moved+'  /  '+(q.share?'Enter the lighthouse total.':'Enter buns left for market.'));
  s.person(null,0,0,-2.12,'market',1.234,'idle');
  shadow(s,null,0,-2.12,.746,.353);
  const a=s.group(null,-2.41,0,-1.49),b=s.group(null,2.41,0,-1.49);
  crate(s,a,q.share,available,flash===-3);crate(s,b,q.share,q.share?q.each+moved:moved,flash===-2);
  s.label(a,q.share?'Extra spools':'Market',0,1.29,-.19,2.2,.46);
  s.label(b,q.share?'Lighthouse':'Bridge crew',0,1.29,-.19,2.2,.46);
  s.label(a,'Send →',-.04,.37,.57,1.34,.43,'#164c46','#fffaef');
  s.label(b,'← Undo',.04,.37,.57,1.34,.43);
  const ship=()=>click('[data-move]'),undo=()=>click('[data-undo-move]');
  s.tap(a,ship,'Send one '+unit);
  s.tap(b,undo,'Undo one '+unit);
  const carry=s.group(null);goods(s,carry,q.share,0);carry.visible=false;
  for(const [from,to,fn] of [[a,b,ship],[b,a,undo]]){
   s.drag(from,target=>{carry.visible=false;if(target===to)fn()},p=>{
    if(!p)return;
    carry.position.set(p.x,.6,p.z);carry.visible=true;
   });
  }
  s.action(q.share?'Add spool':'Send bun',ship,false,!available);
  machine(s,root.querySelector('input'),0,1.24,'Finish delivery');
 }
}

function openChest(s,x,z){
 const c=s.group(null,x,.25,z);
 s.box(c,0,.205,0,.98,.42,.68,wood,.07);
 const lid=s.group(c,0,.414,-.317);
 s.box(lid,0,.12,.317,.98,.261,.68,0xc97636,.061);
 for(const u of [-.348,.348]){
  s.box(c,u,.21,0,.09,.434,.703,brass,.02);
  s.box(lid,u,.12,.317,.09,.274,.711,gold,.017);
 }
 for(let i=0;i<13;i++)coin(s,c,.27*Math.sin(i*2.6),.436+(i%3)*.041,.177*Math.cos(i),.126);
 const gem=s.group(c,0,.76,0);
 s.cyl(gem,0,0,0,.231,.019,.266,0x0af4e6,6);
 s.cyl(gem,0,.191,0,.125,.231,.116,0x7ffef1,6);
 s.tick(t=>{
  const k=s.reduced?1:Math.min(t*3.2,1);
  lid.rotation.x=1.82*k;
  gem.position.y=k*.76;
  if(!s.reduced)gem.rotation.y=t*2;
 });
 if(!s.reduced)s.burst(x,.75,z);
}

function treasure(s,o,state,done,act){
 s.theme('beach');s.view(8,1,.4,0);
 const pitch=o.side===3?1.52:1.265;
 const step=i=>(i-(o.side-1)/2)*pitch;
 for(let i=0;i<o.numbers.length;i++){
  const x=step(i%o.side),z=step(Math.floor(i/o.side)),here=i===state.marker,dug=state.dug.includes(i);
  const m=s.group(null,x,0,z);
  s.box(m,0,.059,0,pitch-.054,.164,pitch-.054,here?0x47d7c0:dug?0xb28055:0xe8b87c,.088);
  if(here&&done){openChest(s,x,z);continue}
  s.cyl(m,0,.152,.026,.415,.46,.047,dug?0x85624f:0xce9041,12);
  if(dug){
   for(let j=0;j<5;j++){
    const shell=s.ball(m,-.476+.052*j,.189,.402,.068,.06,.106,j%2?0xffd7ae:0xfc9173);
    shell.rotation.y=(j-2)*.28;
   }
  }
  s.label(m,String(o.numbers[i]),0,.242,.06,1.008,.604,here?'#0c504e':dug?'#88543c':'#fff2d3',here||dug?'#fffbea':'#432817');
  if(here){
   s.cyl(m,-.468,.486,-.26,.03,.037,.707,wood);
   s.ball(m,-.468,.875,-.26,.067,.067,.067,gold);
   const cloth=s.group(m,-.47,.71,-.26);
   for(let j=0;j<5;j++){
    const part=s.box(cloth,.056+.091*j,0,0,.097,.268-.015*j,.062,0xe64d37,.01);
    if(!s.reduced)s.tick(t=>{part.position.z=.054*Math.sin(t*4-j*.72)});
   }
  }
  s.tap(m,()=>act('mark',i),'Mark '+o.numbers[i]);
 }
 // The compass model, spade and pet sit outside the clickable survey grid.
 const compass=s.group(null,-3,.11,-1.32);
 s.cyl(compass,0,0,0,.464,.531,.22,brass);
 s.cyl(compass,0,.124,0,.397,.398,.041,ivory);
 for(const d of [-1,1]){
  s.cyl(compass,0,.16,d*.173,.148,.15,.029,d===1?spruce:0xd23b2b,3).rotation.y=d===1?0:Math.PI;
 }
 s.label(compass,'N',0,.252,-.517,.49,.37);
 const spade=s.group(null,2.96,0,.95);
 s.box(spade,0,.22,0,.49,.59,.092,0x8eb9ce,.043);
 s.cyl(spade,0,.931,0,.064,.081,1.08,wood);
 s.ring(spade,0,1.57,0,.179,.06,0xc13f25);
 s.tap(spade,()=>act('dig'),'Use spade');
 s.pet(null,2.99,0,-1.53,1.23);
 shadow(s,null,2.99,-1.53,.577,.753);
 shadow(s,null,2.96,.948,.538,.29);
 shadow(s,null,-3,-1.32,.76,.762,.66);
 if(!done)s.action('Dig at '+o.numbers[state.marker],()=>act('dig'),true);
}

function glassCell(s,p,x,z,id,size){
 const color=colours[id];
 s.box(p,x,.088,z,size*.959,.147,size*.959,color,.041);
 // Sloped facets and solder seams carry through to the full-size window.
 const facet=s.cyl(p,x,.168,z,size*.31,size*.632,.055,color,4);
 facet.rotation.y=Math.PI*.25;
 const joint=s.cyl(p,x-size*.312,.17,z-size*.31,.023,.025,.029,0xffefc7,6);
 joint.rotation.z=.16;
}

function glassWindow(s,o,state,done,act,oriented,occupied,placeTile){
 s.theme('castle');s.view(8.03,1.11,.25,0);
 const rows=o.layout.length,cols=o.layout[0].length,pitch=Math.min(1.12,4.05/Math.max(rows,cols));
 const frame=s.group(null,-1.418,0,0);
 s.box(frame,0,.095,0,cols*pitch+.37,.19,rows*pitch+.37,wood,.088);
 s.box(frame,0,.184,0,cols*pitch+.21,.06,rows*pitch+.21,gold,.024);
 s.box(frame,0,.221,0,cols*pitch+.07,.066,rows*pitch+.07,0x315060,.024);
 for(const x of [-1,1])for(const z of [-1,1])coin(s,frame,x*(cols*pitch+.175)/2,.225,z*(rows*pitch+.175)/2,.089);
 o.layout.forEach((row,y)=>[...row].forEach((ch,x)=>{
  if(ch==='.')return;
  const pane=s.group(frame,(x-(cols-1)/2)*pitch,.248,(y-(rows-1)/2)*pitch);
  pane.userData.pane=[x,y];
  const id=occupied.get(x+','+y);
  if(id==null){
   s.box(pane,0,.019,0,pitch-.06,.067,pitch-.06,0x8ab8bc,.036);
   s.cyl(pane,0,.063,0,.041,.049,.016,0xd6ede2,8);
  }else glassCell(s,pane,0,0,id,pitch);
  s.tap(pane,()=>act('pane',x,y),(id==null?'Place on ':'Lift from ')+('row '+(y+1)+' column '+(x+1)));
 }));
 if(done){
  if(!s.reduced){
   s.tick(t=>{const k=Math.min(t*2.6,1);frame.position.y=k*1.05;frame.rotation.x=k*.65;frame.position.x=-1.418*(1-k)});
   s.burst(0,.86,0);
  }
  return;
 }
 // Cast each loose pane assembly on its own tray to the right.
 const remaining=o.pieces.map((_,id)=>id).filter(i=>!state.placed[i]);
 const nRows=Math.ceil(o.pieces.length/2);
 for(let i=0;i<o.pieces.length;i++){
  const x=1.61+i%2*1.483,z=(Math.floor(i/2)-(nRows-1)/2)*1.566;
  const active=i===state.active;
  s.box(null,x,.084,z,1.414,.195,1.46,active?gold:wood,.062);
  const tray=s.box(null,x,.195,z,1.287,.057,1.342,active?0xffecb2:0x543940,.024);
  if(state.placed[i])continue;
  const tile=s.group(null,x,.215,z);
  // Keep L-shaped and rotated pieces easy to grab in their empty corners.
  tile.attach(tray);
  const points=oriented(o.pieces[i],state.rot[i]),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y1=Math.max(...ys),u=1.22/Math.max(x1-x0+1,y1+1);
  const shiftX=-(x0+x1)*.5*u,shiftZ=-y1*.5*u;
  for(const [a,b] of points)glassCell(s,tile,a*u+shiftX,b*u+shiftZ,i,u);
  s.cyl(tile,shiftX,.24,shiftZ,.115,.117,.058,0x69411e);
  coin(s,tile,shiftX,.294,shiftZ,.088);
  s.tap(tile,()=>act('tile',i),'Choose tile '+(i+1));
  dragTo(s,tile,target=>{const p=target?.userData.pane;if(p)placeTile(...p,i)});
 }
 if(remaining.length)s.action('Rotate tile',()=>act('turn'),true,!!state.placed[state.active]);
 else s.action('Hang window',()=>act('hang'),true);
 s.action('Start over',()=>act('clear'));
}

function floorBlock(s,g,p,scale,unit){
 const r=(p.base*.072+.257)*scale,h=p.height*unit;
 s.cyl(g,0,h*.5,0,r*.974,r,h,colours[p.id],12);
 for(const y of [.025,h-.022])s.cyl(g,0,y,0,r+.035,r+.043,.05,ivory,12);
 for(let i=-2;i<=2;i++){
  const w=s.group(g,0,h*.5,0);w.rotation.y=(i+.5)*tau/12;
  s.box(w,0,0,r*.972,r*.255,h*.578,.038,spruce,.017);
  s.box(w,0,0,r*.994,r*.156,h*.413,.03,gold,.01);
 }
 return h;
}

function tower(s,o,state,done,act){
 s.theme('harbor');s.view(8.56,.378,1.42,0);
 const height=state.stack.reduce((h,i)=>h+o.parts[i].height,0);
 const unit=Math.min(.48,3.16/o.parts.map(p=>p.height).sort((a,b)=>b-a).slice(0,o.count).reduce((a,b)=>a+b));
 const base=s.group(null,-1.886,0,.018);
 shadow(s,base,0,.067,2.114,1.923,.73);
 shadow(s,null,1.824,-.248,2.793,1.126,.71);
 s.cyl(base,0,.135,0,1.39,1.55,.27,0x756453,12);
 s.cyl(base,0,.319,0,1.305,1.39,.13,0xe9c599,12);
 s.cyl(base,0,.413,0,1.255,1.294,.08,brass,12);
 let py=.461;
 for(const id of state.stack){
  const layer=s.group(base,0,py,0);
  py+=floorBlock(s,layer,o.parts[id],1.54,unit);
  if(id===state.stack.at(-1))settle(s,layer,.67);
 }
 s.label(base,height+' / '+o.target+' m',0,.315,1.441,2.135,.514,'#164a51','#fff9d7');
 s.tap(base,()=>{if(state.stack.length)act('undo')},'Lighthouse base');
 if(done){
  const g=s.group(base,0,py,0);
  s.cyl(g,0,.27,0,.388,.39,.536,0xffdf77);
  s.cyl(g,0,.726,0,.04,.625,.431,0xc44032,12);
  for(let i=0;i<6;i++)s.cyl(g,.395*Math.cos(i*tau/6),.248,.395*Math.sin(i*tau/6),.032,.032,.51,spruce,8);
  if(!s.reduced){
   settle(s,g,.4);s.burst(-1.886,py+.6,0);
  }
  return;
 }
 // A hand-built timber scaffold displays the next liftable storeys.
 const rows=Math.ceil(o.parts.length/2);
 const displayUnit=Math.min(.432,1.113/Math.max(...o.parts.map(p=>p.height)));
 for(const x of [.054,3.582])s.box(null,x,1.934,-.668,.157,3.92,.17,wood,.031);
 for(let i=0;i<rows;i++){
  const y=(rows-1-i)*1.469+.219;
  s.box(null,1.827,y,-.274,3.71,.18,1.56,wood,.041);
  s.box(null,1.827,y,.491,3.728,.089,.04,brass,.019);
 }
 for(const p of o.parts){
  if(state.stack.includes(p.id))continue;
  const x=.898+(p.id%2)*1.81,y=(rows-1-Math.floor(p.id/2))*1.469+.309;
  const g=s.group(null,x,y,-.233);
  floorBlock(s,g,p,1,displayUnit);
  s.label(g,p.base+' wide · '+p.height+' m',0,-.045,.87,1.72,.416);
  const add=()=>act('floor',p.id);
  s.tap(g,add,'Floor '+p.base+' wide '+p.height+' m');
  dragTo(s,g,(target,point)=>{if(target===base||point&&point.x<-.429)add()});
 }
 s.action('Lift top floor',()=>act('undo'),false,!state.stack.length);
 s.action('Open lookout',()=>act('inspect'),true);
}

export function workshop3D(s,{o,state,done,note,oriented,occupied,placeTile}){
 const act=(key,n,y)=>{
  if(done)return;
  const suffix=key==='pane'?'[data-x="'+n+'"][data-y="'+y+'"]':n==null?'':'[data-n="'+n+'"]';
  s.ctx.root.querySelector('[data-xa="'+key+'"]'+suffix)?.click();
 };
 s.tell(o.clue);
 if(o.kind==='tower')tower(s,o,state,done,act);
 else if(o.kind==='mosaic')glassWindow(s,o,state,done,act,oriented,occupied,placeTile);
 else treasure(s,o,state,done,act);
 s.note(note||(o.kind==='tower'?state.stack.length+' / '+o.count+' floors · Tap a floor to stack it.':
   o.kind==='mosaic'?'Tap a tile to choose it. Tap a fitted tile to lift it.':
   'Tap a marker, then dig.'));
}
