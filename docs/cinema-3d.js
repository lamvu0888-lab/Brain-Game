// Each chapter is a small physical stage. The original reader still owns the text,
// choices, narration, scoring, hints and bookmarks. Discoveries are optional.
const ink=0x203744,wood=0x9b502d,pine=0xc47a3d,sand=0xf6c770,ivory=0xfff0cb,
 blue=0x2384dc,turquoise=0x179ca1,leaf=0x54a442,yellow=0xffb51e,red=0xe74544,pink=0xf5819e,plum=0x794570;
const {PI,sin,cos,min,max}=Math,turn=PI*2;
const clamp=x=>max(0,min(1,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const sets={
 birthdaybook:['workshop','market','garden','village'],
 gardenbook:['forest','garden','garden','garden'],
 reefbook:['beach','beach','harbor','beach'],
 marsbook:['space','space','workshop','space'],
 bakerybook:['bakery','bakery','bakery','beach']
};
const cues={
 birthdaybook:['Open the paint box','Look under the awning','Grow the pink blossom','Light the party candles'],
 gardenbook:['Unlatch the garden gate','Check the dry soil','Tip four buckets for each bed','Help the butterfly find nectar'],
 reefbook:['Look through the ripples','Watch for little claws','Take down the ribbon','Watch the crab change homes'],
 marsbook:['Aim the telescope','Look through the eyepiece','Build a ramp and test it','Find the rusty planet'],
 bakerybook:['Lift the basket cloth','Give each basket a cookie','Share with the new family','Look under the shelter']
};
function legTable(s,x,z,w,h,d){
 const table=s.group(null,x,0,z);
 s.box(table,0,h-.09,0,w,.18,d,pine,.07);
 s.box(table,0,h-.24,0,w-.19,.14,d-.2,wood,.03);
 for(const a of [-1,1])for(const b of [-1,1])
   s.cyl(table,a*(w/2-.25),(h-.18)/2,b*(d/2-.24),.1,.08,h-.18,wood);
 return table;
}
function sparkle(s,p,x,y,z,r,c=yellow){
 const path=new s.T.Shape();
 for(let i=0;i<10;i++){
   const a=i*PI/5,rad=r*(i%2?.51:1);
   path[i?'lineTo':'moveTo'](sin(a)*rad,cos(a)*rad);
 }
 path.closePath();
 const mesh=new s.T.Mesh(new s.T.ExtrudeGeometry(path,{depth:r*.18,bevelSize:.06*r,bevelThickness:.06*r,bevelSegments:1}),new s.T.MeshStandardMaterial({color:c,roughness:.45}));
 mesh.position.set(x,y,z);p.add(mesh);
 return mesh;
}
function blossom(s,p,x,y,z,r,c){
 const g=s.group(p,x,y,z);
 for(let i=0;i<6;i++){
  const a=i*PI/3;
  s.ball(g,r*.69*sin(a),r*.69*cos(a),0,.37*r,.53*r,.32*r,c).rotation.z=-a;
 }
 s.ball(g,0,0,.24*r,.41*r,.41*r,.3*r,yellow);
 return g;
}
function plant(s,p,x,y,z,r,c){
 const plant=s.group(p,x,y,z);
 s.cyl(plant,0,.34*r,0,.54*r,.42*r,.68*r,0xb85639);
 s.cyl(plant,0,.66*r,0,.58*r,.58*r,.15*r,0xe58051);
 s.cyl(plant,0,.74*r,0,.5*r,.5*r,.03*r,0x563021);
 const top=s.group(plant,0,.73*r,0);
 s.rod(top,0,0,0,0,r*.83,0,.038*r,leaf);
 for(const a of [-1,1])s.ball(top,a*.26*r,r*.3,0,.32*r,.115*r,.19*r,leaf).rotation.z=a*.58;
 blossom(s,top,0,.92*r,0,.34*r,c).rotation.x=-.26;
 return top;
}
function ribbon(s,p,x,y,z,size=1){
 const bow=s.group(p,x,y,z);
 for(const a of [-1,1]){
  s.ring(bow,.16*a,.08,0,.16,.065,blue).scale.y=.68;
  s.box(bow,.1*a,-.18,.02,.14,.43,.036,blue,.01).rotation.z=a*.51;
 }
 s.ball(bow,0,0,.05,.12,.12,.1,0x63ccff);
 bow.scale.setScalar(size);
 return bow;
}
function card(s,p,x,y,z){
 const g=s.group(p,x,y,z);
 s.box(g,0,0,0,1.06,.74,.056,ivory,.025);
 for(const a of [-1,1])s.rod(g,a*.49,.33,.047,0,-.03,.047,.013,pine);
 blossom(s,g,0,-.05,.08,.135,pink);
 return g;
}
function cookie(s,p,x,y,z,r=.26){
 const g=s.group(p,x,y,z);
 s.cyl(g,0,0,0,r,r,.082,0xbe641e);
 s.cyl(g,0,.04,0,r*.92,r,.055,0xffb54f);
 sparkle(s,g,0,.077,0,r*.68,ivory).rotation.x=-PI/2;
 return g;
}
function basket(s,p,x,y,z,r=.63){
 const b=s.group(p,x,y,z);
 s.cyl(b,0,.24,0,r,r*.77,.48,pine);
 for(let i=0;i<4;i++)s.cyl(b,0,.08+i*.13,0,r*(.86+.06*i),r*(.84+.06*i),.052,sand);
 s.cyl(b,0,.485,0,r*.94,r*.94,.03,wood);
 const handle=s.ring(b,0,.49,-.12,r*.92,.045,pine);
 handle.scale.y=.91;handle.rotation.x=-.21;
 ribbon(s,b,0,.32,r*.98,.68);
 return b;
}
function shell(s,p,x,y,z,gold){
 const g=s.group(p,x,y,z);
 const c=gold?0xf39221:0xf7d0a6;
 s.ball(g,0,.4,0,.58,.41,.38,c);
 for(let i=0;i<5;i++){
  const t=i/5;
  s.ball(g,.15-.64*t,.44+.36*t,.02,.38*(1-t)+.06,.42*(1-t)+.05,.38*(1-t)+.05,i%2?(gold?0xfcd568:0xa85b56):c);
 }
 s.ball(g,.2,.3,.29,.43,.32,.14,ivory);
 s.ball(g,.2,.3,.34,.375,.264,.13,0x623c34);
 return g;
}
function crab(s,p,x,z){
 const g=s.group(p,x,.145,z);
 s.ball(g,0,.15,0,.33,.2,.26,0xd14827);
 for(const a of [-1,1]){
  for(let j=0;j<3;j++)s.rod(g,a*.2,.16,0,a*(.55-j*.04),0,j*.16-.24,.045,red);
  s.rod(g,a*.19,.18,0,a*.45,.2,.22,.078,red);
  s.ball(g,a*.45,.2,.26,.15,.16,.14,0xff7045);
  s.rod(g,a*.12,.28,0,a*.14,.51,.12,.044,red);
  s.ball(g,a*.14,.51,.13,.1,.12,.094,ivory);
  s.ball(g,a*.14,.51,.196,.053,.062,.05,ink);
 }
 return g;
}
function planet(s,p,x,y,z,r){
 const g=s.group(p,x,y,z);
 s.ball(g,0,0,0,r,r,r,0xe86337);
 for(let i=0;i<9;i++){
  const x=sin(i*2.4)*.6,y=cos(i*4)*.7;
  s.ball(g,x*r,y*r,r*Math.sqrt(1-x*x-y*y),r*.13,r*.071,r*.05,i%2?0xa63f28:0xf79858);
 }
 s.ball(g,0,.91*r,0,.42*r,.1*r,.4*r,ivory);
 return g;
}

// A discovery can always be made from the story object, its travelling star,
// or a labelled button. Animate from the saved step to the next one.
function interaction(s,model){
 const {id,state,click,save,root}=model;
 let time=0;
 const limit=id==='gardenbook'&&state.page===2?6:id==='bakerybook'&&state.page===1?4:id==='bakerybook'&&state.page===2?3:1;
 let count=state.sceneSteps[state.page],before=count,started=-20;
 const act=()=>{
  before=count>=limit?0:count;
  count=before+1;started=time;
  const sceneSteps=[...state.sceneSteps];sceneSteps[state.page]=count;
  save({sceneSteps});
  if(count===1)click('look');
  else s.ctx.sound('collect');
  s.note(message());
 };
 const message=()=>{
   if(!count)return cues[id][state.page];
   if(limit===1)return model.book.pages[state.page].hotspot.discovery;
   if(id==='gardenbook')return count+' of 6 beds watered  ·  '+count*4+' buckets';
   if(state.page===1)return count+' in each basket  ·  '+(12-3*count)+' on the tray';
   return count+(count===1?' cookie':' cookies')+' for the new family  ·  '+(3-count)+' to share';
 };
 s.note(message());
 s.tick(t=>{time=t});
 function tick(fn,duration=1){
  const update=t=>{
    const k=s.reduced?1:clamp((t-started)/duration);
    fn(before+(count-before)*ease(k),s.reduced?0:t,k);
  };
  update(0);s.tick(update);
 }
 function target(obj,x,y,z){
   const name=root.querySelector('[data-film="look"]')?.getAttribute('aria-label')||'Explore';
   const star=s.group(null,x,y,z);
   s.ball(star,0,0,0,.275,.275,.077,0x144751);
   s.ring(star,0,0,0,.284,.025,ivory);
   sparkle(s,star,0,0,.08,.22);
   star.rotation.x=-.36;
   const handle=()=>{act();s.burst(x,y,z)};
   s.tap(obj,handle,name);s.tap(star,handle,'Look closer');
   tick((n,t)=>{star.position.y=y+.08*sin(t*2.5);star.visible=n<limit});
 }
 return {act,target,tick};
}
// A physical alternative to tapping the star. The moving object stays in its
// own coordinate system while pointer hits arrive on the world floor.
function carry(s,object,name,drop,act,retry){
 let hand,home;
 s.tap(object,act,name);
 s.drag(object,(target,point)=>{
   if(home)object.position.copy(home);
   home=hand=null;
   if(drop(target,point))act();else s.note(retry);
 },p=>{
   home??=object.position.clone();
   const q=object.parent.worldToLocal(p.clone());
   hand=new s.T.Vector3(max(-2.75,min(2.75,q.x)),home.y+.31,max(-1.3,min(1.22,q.z+1)));
   object.position.copy(hand);
 });
 s.tick(()=>{if(hand)object.position.copy(hand)});
}
function invitation(s,p,{target,tick,act}){
 if(p===0){
  legTable(s,0,0,4.3,.67,2.2);
  s.person(null,1.3,0,-1.48,'teal',1.19,'wave');
  const paint=s.group(null,-1.5,.68,.24);
  for(let i=0;i<3;i++){
   const x=i*.41,z=cos(i*3)*.38;
   s.cyl(paint,x,.28,z,.27,.19,.56,[blue,yellow,red][i]);
   s.cyl(paint,x,.55,z,.289,.289,.08,ivory);
   s.rod(paint,x,.38,z,x-.16,.98+i*.13,z,.036,pine);
   s.ball(paint,x-.16,.98+i*.13,z,.07,.135,.07,[blue,yellow,red][i]);
  }
  const box=s.group(null,.63,.68,.12);
  s.box(box,0,.14,0,1.9,.28,1.25,wood,.065);
  for(let i=0;i<4;i++)s.cyl(box,-.65+i*.43,.31,.19,.185,.185,.06,[blue,red,leaf,yellow][i]);
  const lid=s.group(box,0,.28,-.6);
  s.box(lid,0,.06,.6,1.9,.13,1.25,turquoise,.04);
  s.box(lid,0,.06,1.25,.28,.14,.06,yellow);
  const letter=card(s,box,0,.31,-.12);
  target(paint,-1.35,2.18,.19);
  s.tap(box,act,'Open the box');
  tick((n,t)=>{
    lid.rotation.x=1.92*ease(n*1.7);
    const k=ease(n*1.6-.6);
    letter.position.y=.32+k*(1.24+.06*sin(t*3));
    letter.rotation.x=-1.57+k*1.25;letter.visible=n>.12;
  });
 }else if(p===1){
  s.person(null,1.81,0,.04,'bakery',1.16,'wave');
  legTable(s,-.64,0,3.43,.87,1.56);
  const shelf=s.group(null,-.64,0,0);
  for(const a of [-1,1])s.cyl(shelf,a*1.62,1.41,-.53,.075,.085,2.82,wood);
  for(let i=0;i<9;i++){
    const x=(i-4)*.4,c=i%2?ivory:red;
    s.box(shelf,x,2.63,-.11,.405,.14,1.96,c,.018).rotation.x=.22;
    s.ball(shelf,x,2.38,.84,.2,.19,.05,c);
  }
  for(let i=0;i<4;i++){
   const g=s.group(shelf,-1.15+i*.76,1.01,.28);
   s.ball(g,0,0,0,.35,.245,.42,0xc87529);
   for(let j=-1;j<=1;j++)s.ball(g,j*.14,.184,0,.054,.05,.28,0xffcc7b).rotation.z=-.32*j;
  }
  const vine=s.group(shelf,0,1.18,0);
  for(let i=0;i<6;i++){
   const x=i*.47-1.19;
   s.rod(vine,x,.22+sin(i)*.1,0,x+.47,.22+sin(i+1)*.1,0,.041,leaf);
   s.ball(vine,x,.37+sin(i)*.1,0,.16,.11,.08,leaf).rotation.z=.45;
  }
  target(shelf,0,1.89,1);
  tick(n=>{vine.position.y=1.08+.54*n;vine.scale.setScalar(n)});
 }else if(p===2){
   s.person(null,-2.17,0,-.15,'greenhouse',1.17,'happy');
   legTable(s,.51,0,3.86,.64,1.5);
   const row=s.group(null,.51,.65,0);
   const tops=[yellow,pink,red].map((c,i)=>plant(s,row,(i-1)*1.2,0,0,.91,c));
   target(row,.52,1.9,.53);
   tick((n,t)=>tops.forEach((obj,i)=>{
     obj.scale.setScalar(i===1?.17+1.19*n:.68);
     obj.rotation.z=.11*sin(i+t*2);
   }));
 }else{
   s.person(null,-2.1,0,-.38,'plum',1.13,'happy');
   s.person(null,2.1,0,-.38,'teal',1.13,'wave');
   legTable(s,0,0,3.16,.79,1.65);
   s.box(null,-.04,.38,1.22,.89,.12,.76,wood,.05);
   for(const a of [-1,1])for(const b of [-1,1])s.cyl(null,a*.34,.18,1.22+b*.28,.055,.055,.36,pine);
   const cake=s.group(null,.13,.8,0);
   for(let i=0;i<2;i++){
    const r=.84-i*.23;
    s.cyl(cake,0,.21+i*.4,0,r,r,.4,i?ivory:pink);
    s.cyl(cake,0,.41+i*.4,0,r+.03,r+.03,.09,i?pink:ivory);
    for(let j=0;j<12;j++)s.ball(cake,r*cos(j*PI/6),.35+i*.4,r*sin(j*PI/6),.085,.12,.085,i?pink:ivory);
   }
   const flames=[];
   for(let i=-1;i<=1;i++){
    s.cyl(cake,i*.36,1.07,0,.048,.048,.45,turquoise);
    flames.push(s.ball(cake,i*.36,1.42,0,.076,.14,.076,yellow));
   }
   const letter=card(s,null,1.16,.93,.31);letter.rotation.x=-1.27;letter.scale.setScalar(.61);
   tick(n=>{letter.position.set(1.16-2.3*n,.93+1.49*sin(n*PI),.3+.65*sin(PI*n));letter.rotation.z=.27*cos(n*PI)});
   carry(s,letter,'Slide the invitation beside the cake',(o,q)=>o===cake||q.x<-.44,act,'Drag the card toward the cake, or tap the star.');
   for(let i=0;i<8;i++)blossom(s,s.root,-2.8+i*.8,2.55+.24*cos(i),-1.78,.36,pink);
   target(cake,1.08,2.17,.22);
   tick((n,t)=>flames.forEach((f,i)=>{f.scale.set(.076,.14,.076).multiplyScalar(n*(1+.13*sin(t*11+i)));f.visible=n>.1}));
 }
}
function garden(s,p,{target,tick,act}){
 if(!p){
   const gate=s.group(null,0,0,0);
   for(let a of [-1,1]){
    s.box(null,a*1.41,1.52,0,.3,3.04,.3,wood,.04);
    s.ball(null,a*1.41,3.07,0,.21,.21,.21,sand);
    for(let i=0;i<3;i++)s.ball(null,a*(1.82+i*.52),.64,-.45,.56,.65+.25*cos(i),.62,i%2?leaf:0x358151);
   }
   const door=s.group(gate,-1.25,0,0);
   for(let i=0;i<9;i++){
    const h=2.38+.36*sin(i*PI/8);
    s.box(door,.14+i*.278,h/2,0,.268,h,.14,i%2?pine:0xb36233,.045);
   }
   for(let h of [.47,1.99])s.box(door,1.26,h,.12,2.47,.16,.12,wood,.03);
   const latch=s.group(door,2.12,1.36,.24);
   s.box(latch,.11,0,0,.61,.134,.115,ink,.035);
   ribbon(s,latch,0,0,.1,1.29);
   s.pet(null,-1.52,0,1.26,1.18);
   s.person(null,1.83,0,1.01,'plum',.95,'wave');
   target(gate,.77,2.06,.57);
   tick((n,t)=>{latch.rotation.z=.54*ease(n*4)+.05*sin(t*2);door.rotation.y=1.37*ease(n*1.25-.25)},1.52);
   for(let i=0;i<4;i++)plant(s,null,(i-1.5)*.58,0,-1.72,.59,yellow);
   return;
 }
 s.person(null,-2.25,0,-.77,'plum',1.04,p===3?'happy':'wave');
 s.pet(null,-2.17,0,.87,1.13);
 const field=s.group(null,.23,0,0);
 for(let i=0;i<6;i++){
  const b=s.group(field,(i%3-1)*1.1,0,i<3?-.69:.69);
  s.box(b,0,.15,0,1,.3,1.2,pine,.08);
  const soil=s.box(b,0,.292,0,.92,.088,1.1,new s.T.MeshStandardMaterial({color:0xb98352}),.024);
  const top=s.group(b,0,.32,0);
  s.rod(top,0,0,0,0,.52,0,.036,leaf);
  for(const a of [-1,1])s.ball(top,.19*a,.29,0,.24,.097,.12,leaf).rotation.z=(p===3?.63:-.62)*a;
  if(p===3){
    blossom(s,top,0,.68,0,.28,i%2?yellow:0xff7b23).rotation.x=-.45;
    tick((n,t)=>{top.rotation.z=.1*sin(t*1.85+i);top.scale.y=1+.38*n});
  }else{
    tick(n=>{soil.material.color.setHex(p===2&&n>i+.5?0x553325:0xb98352);top.scale.y=.69+(p===2?clamp(n-i)*.28:0)});
  }
 }
 if(p===3){
   const fly=s.group(null,0,0,0);s.ball(fly,0,0,0,.049,.21,.06,ink);
   const wings=[];
   for(const a of [-1,1]){
     const wing=s.group(fly,0,0,0);
     s.ball(wing,a*.16,.06,0,.19,.18,.045,pink);
     s.ball(wing,a*.12,-.11,0,.13,.14,.045,plum);
     wings.push(wing);
   }
   target(fly,1.7,2.18,.15);
   tick((n,t)=>{fly.position.set(1.42-.13*n+.23*cos(t*1.3),1.86-.55*n+.11*cos(t*3),.18+.55*n);wings.forEach((w,i)=>{w.rotation.y=(i?1:-1)*.86*sin(t*13)})});
 }else{
   const faucet=s.group(null,2.4,0,-.32);
   s.cyl(faucet,0,.82,0,.096,.096,1.64,turquoise);
   s.rod(faucet,0,1.61,0,0,1.61,.5,.086,turquoise);
   s.cyl(faucet,0,1.55,.49,.094,.094,.22,yellow);
   const drop=s.ball(faucet,0,1.41,.49,.058,.087,.058,blue);
   tick((n,t)=>{drop.position.y=1.38-(t*1.51)%1.3});
   if(p===1){
     target(field,.21,1.12,1.11);
     for(let i=0;i<3;i++){
       const crack=s.rod(field,i*1.1-1.45,.34,.43,i*1.1-1.12,.34,.96,.03,wood);
       tick(n=>{crack.visible=n>.3});
     }
   }else{
     const pail=s.group(null,2.38,.06,.33);
     s.cyl(pail,0,.27,0,.34,.26,.54,blue);
     s.ring(pail,0,.54,0,.34,.032,ivory).rotation.x=PI/2;
     s.cyl(pail,0,.52,0,.32,.32,.045,0x46e1ff);
     s.ring(pail,0,.53,0,.312,.028,ink);
     target(pail,2.35,1.21,.55);
     s.tap(field,act,'Water the next bed');
     const drops=Array.from({length:4},()=>s.ball(null,0,0,0,.07,.115,.07,0x39bcff));
     tick((n,t,k)=>{
       const i=max(0,Math.ceil(n)-1),x=(i%3-1)*1.1+.23,z=i<3?-.69:.69,f=sin(PI*k);
       pail.position.set(2.38+f*(x-1.98),.06+1.45*f,.33+(z-.33)*f);
       pail.rotation.z=1.33*f;
       drops.forEach((d,j)=>{d.visible=k>.36&&k<.86;d.position.set(x+.095*j-.14,.55+((k*3.8+j*.25)%1),z)});
     },1.12);
     carry(s,pail,'Tip the bucket onto a flower bed',(o,q)=>o===field||(q.x<1.83&&q.x> -1.53),act,'Carry the bucket to the flowers, or tap it to water.');
   }
 }
}


function jetty(s,p,{target,tick,act}){
  const wooden=s.group(null,0,0,-1.86);
  for(let i=0;i<16;i++){
    const x=(i-7.5)*.44;
    s.box(wooden,x,.41,0,.42,.14,1.24,i%2?pine:0xc5895e,.024);
    for(const a of [-1,1])s.cyl(wooden,x,.49,a*.43,.032,.032,.018,ink,8);
  }
  for(let i=-1;i<=1;i++){
    s.cyl(wooden,3*i,1.01,-.47,.141,.17,2.02,wood);
    for(let j=0;j<3;j++)s.cyl(wooden,3*i,1.61+j*.094,-.47,.166,.166,.075,sand);
    if(i<1)for(let j=0;j<6;j++)s.rod(wooden,i*3+j*.5,1.69-.32*sin(j*PI/6),-.47,i*3+(j+1)*.5,1.69-.32*sin((j+1)*PI/6),-.47,.039,sand);
  }
  const pool=s.group(null,0,0,.36);
  s.ball(pool,0,.069,0,2.36,.083,1.39,0x28acb8);
  const rock=[0xb37f5b,0x89715d,0x867074,0xc69473];
  for(let i=0;i<21;i++){
    const theta=i*turn/21;
    s.ball(pool,cos(theta)*2.33,.08,sin(theta)*1.42,.43,.2+.091*cos(i),.31,rock[i%4]);
  }
  for(let i=0;i<3;i++){
    const wave=s.group(pool,-.58,.157,.23);
    s.ring(wave,0,0,0,1,.014,0xb6ffff).rotation.x=PI/2;
    tick((n,t)=>{const r=.14+((t*.45+i*.33)%1);wave.scale.set(r,1,r*.62);wave.visible=p===0?n<.96:true});
  }
  for(let i=0;i<4;i++){
    const weed=s.group(pool,(i<2?-1:1)*(1.48+.18*(i%2)),.162,-.16+i*.1);
    for(let j=-1;j<=1;j++)s.ball(weed,j*.088,.19,0,.05,.25,.049,leaf).rotation.z=-j*.34;
    tick((n,t)=>weed.rotation.z=.22*sin(t*2+i));
  }
  let granddad;
  if(p===0||p===2){
    granddad=s.person(null,-1.42,.492,-1.6,'pier',1.08,p===2?'wave':'idle');
    s.person(null,1.55,.492,-1.6,'coral',.92,'wave');
  }else s.person(null,1.84,.492,-1.72,'coral',1.02,p===3?'happy':'idle');
  if(p===0){
    const star=sparkle(s,pool,-.3,.16,.17,.34,red);
    star.rotation.x=-PI/2;
    tick(n=>{star.visible=n>.28;star.position.y=.16+n*.039});
    target(pool,-.6,1.01,.59);
  }else{
    const small=shell(s,pool,-.9,.15,0,false);
    const amber=shell(s,pool,.74,.15,.06,true);
    amber.scale.setScalar(1.19);
    const friend=crab(s,pool,-.75,.47);
    if(p===1){
      target(small,-.87,1.58,.58);
      s.tap(friend,act,'Observe the hermit crab');
      tick((n,t)=>{
        friend.visible=n>.05;
        friend.position.x=-.72+.23*n+.017*sin(t*9);
        friend.position.z=.18+n*.36;
        small.position.x=-.9+.23*n;
        friend.rotation.z=.08*sin(t*6);
      });
    }else if(p===2){
      const rag=ribbon(s,wooden,-.08,1.55,-.2,1.5);
      s.box(rag,-.04,-.47,.081,.11,.81,.044,blue);
      target(rag,.69,1.88,-1.59);
      tick((n,t)=>{
        rag.rotation.z=.13*sin(t*4);
        rag.position.set(-.08-1.16*n,1.55+.54*sin(n*PI)-.56*n,-.2+.44*n);
        rag.scale.setScalar(1.54*(1-n));rag.visible=n<.99;
      });
      s.tap(granddad,act,'Help Granddad tidy the jetty');
      carry(s,rag,'Collect the ribbon',(o,q)=>o===granddad||q.x<-.6,act,'Pass the blue ribbon to Granddad on the left.');
    }else{
      target(amber,1.01,1.57,.47);
      s.tap(friend,act,'Watch the crab move');
      tick((n,t)=>{
        friend.position.x=-.72+1.66*n;
        friend.position.z=.49+.34*sin(n*PI)+.19*n;
        friend.rotation.z=.11*sin(t*7);
        amber.rotation.z=.12*sin(n*PI);
      },1.66);
    }
  }
}
function scope(s,p,x,y,z){
  const tube=s.group(p,x,y,z);
  for(let i=0;i<3;i++)s.rod(tube,0,1.48,0,.8*cos(turn*i/3),0,.8*sin(turn*i/3),.057,pine);
  const pivot=s.group(tube,0,1.47,0);
  s.ball(pivot,0,0,0,.22,.22,.22,yellow);
  s.rod(pivot,-.62,0,0,1,0,0,.185,0x4576ac);
  s.rod(pivot,.86,0,0,1.04,0,0,.232,ivory);
  s.rod(pivot,-.88,0,0,-.55,0,0,.105,ink);
  s.rod(pivot,-.92,0,0,-.84,0,0,.165,yellow);
  s.ball(pivot,1.042,0,0,.038,.198,.198,turquoise);
  pivot.rotation.y=.25;
  return pivot;
}
function rover(s,p,x,y,z){
  const model=s.group(p,x,y,z);
  s.box(model,0,.43,0,.98,.33,.69,ivory,.05);
  s.box(model,0,.59,0,1.26,.08,.78,ink);
  for(let i=0;i<6;i++)s.box(model,i*.21-.525,.64,0,.18,.024,.72,0x3753a3);
  s.cyl(model,.22,.77,0,.042,.042,.35,yellow);
  s.box(model,.25,.99,0,.33,.23,.38,ink,.05);
  for(const a of [-1,1]){
    s.ball(model,.418,.99,.086*a,.041,.071,.068,turquoise);
    for(let i=-1;i<=1;i++){
      s.cyl(model,i*.43,.2,.376*a,.188,.188,.19,ink,12).rotation.x=PI/2;
      s.cyl(model,i*.43,.2,.47*a,.09,.09,.022,yellow,10).rotation.x=PI/2;
    }
  }
  return model;
}
function mars(s,p,{target,tick,act}){
 if(p===2){
   legTable(s,0,0,5.1,.52,1.97);
   s.person(null,-1.26,0,-1.43,'teal',1.08,'wave');
   s.person(null,1.49,0,-1.47,'library',1.16,'idle');
   const tray=s.group(null,0,.51,0);
   s.box(tray,0,.07,0,4.99,.14,1.89,sand,.04);
   for(const a of [-1,1])s.box(tray,0,.157,a*.943,5,.19,.07,wood);
   s.ball(tray,0,.22,0,.42,.29,.4,0x755049);
   const ramp=s.group(tray,0,.16,0);
   for(const a of [-1,1]){
     const slope=s.box(ramp,a*.565,.26,0,1.27,.044,1.08,0xcd883e);
     slope.rotation.z=-a*.43;
     for(let i=-1;i<=1;i++)s.box(slope,i*.31,.027,0,.06,.018,1.08,0xeab36a);
   }
   const model=rover(s,tray,-1.2,.16,0);
   target(ramp,0,1.52,.36);
   s.tap(model,act,'Test the bridge');
   tick(n=>{
     const lift=ease(n*4);
     ramp.scale.setScalar(max(.01,lift));ramp.visible=n>0;
     const dx=-1.23+3.05*ease((n-.22)/.78);
     model.position.set(dx,.16+.52*max(0,1-Math.abs(dx)/1.17),0);
     model.rotation.z=-.36*sin(dx*2.68)*Number(Math.abs(dx)<1.17);
   },2.8);
   const strip=s.group(tray,1.54,.26,.38);
   s.box(strip,0,0,0,1.31,.078,.56,0xb26734,.032);
   for(let i=-2;i<=2;i++)s.box(strip,i*.24,.05,0,.028,.02,.55,sand);
   tick(n=>{strip.visible=n===0});
   carry(s,strip,'Lay the cardboard across the pebble',(o,q)=>o===model||Math.abs(q.x)<1.16,act,'Drag the cardboard to the obstacle.');
   return;
 }
 s.person(null,-1.83,0,.04,'teal',1.09,p===3?'happy':'wave');
 s.person(null,1.88,0,.08,'library',1.16,'idle');
 const planetMars=planet(s,null,1.06,2.35,-1.83,p===3?.33:.18);
 if(p===3){
   const blanket=s.group(null,0,.11,.4);
   s.box(blanket,0,0,0,2.86,.085,1.21,red,.04);
   for(let i=0;i<6;i++)s.box(blanket,i*.5-1.25,.045,0,.133,.01,1.15,ivory);
   rover(s,blanket,0,.05,0);
   target(planetMars,.11,2.25,-1.43);
   tick((n,t)=>{planetMars.scale.setScalar(1+n*.84);planetMars.rotation.y=.33*sin(t);planetMars.position.x=1.06-.89*n});
 }else{
   const tube=scope(s,null,-.41,0,.2);
   target(tube,p?.15:-1.43,2.17,.54);
   tick((n,t)=>{
     tube.rotation.z=.25*(p?1:0)+.4*n;
     planetMars.rotation.y=.28*sin(t);
     if(p===1){
       planetMars.scale.setScalar(1+n*3.5);
       planetMars.position.set(1.06-.36*n,2.35-.15*n,-1.83+1.92*n);
       tube.position.y=1.47-n*.56;
     }
   });
 }
}
function picnic(s,p,{target,tick,act}){
 const roof=s.group(null,0,0,-1.51);
 if(p===3){
   for(const a of [-1,1])s.cyl(roof,a*2.53,1.3,0,.087,.087,2.6,pine);
   for(let i=0;i<13;i++)s.box(roof,(i-6)*.43,2.73,-.33,.44,.17,2.14,i%2?0x378dc2:0x294d9f,.026).rotation.x=.19;
   target(roof,2.15,2.27,-.9);
   s.person(roof,1.68,0,.48,'plum',1.07,'happy');
 }
 s.person(roof,-1.58,0,.29,'coral',1.08,'wave');
 s.person(roof,-.29,0,.24,'bakery',1.17,p===1?'happy':'idle');
 const family=s.group(roof,1.76,0,.3);
 if(p===2){
   for(const a of [-1,1]){
     const coat=s.group(family,.47*a,0,.07);
     s.cyl(coat,0,.77,0,.23,.38,.79,yellow,12);
     s.ball(coat,0,1.47,0,.4,.4,.41,yellow);
     s.ball(coat,0,1.42,.18,.32,.32,.31,sand);
     for(const d of [-1,1]){
       s.ball(coat,.111*d,1.45,.491,.034,.048,.025,ink);
       s.cyl(coat,.145*d,.21,0,.09,.11,.42,turquoise);
       s.ball(coat,.145*d,.077,.06,.115,.082,.167,red);
     }
   }
   target(family,1.73,2.26,-1.12);
   tick(n=>{family.position.x=1.76-.25*clamp(n)});
 }
 legTable(s,0,.29,5.03,.58,2.21);
 const box=s.group(null,0,.589,.44);
 const group=p<2?3:4;
 const bins=[];
 const destination=i=>[(i-(group-1)*.5)*(group===4?1.16:1.42),0,group===4?.31:-.24];
 for(let i=0;i<group;i++){
  const [x,y,z]=destination(i);
  bins.push(basket(s,box,x,y,z,group===3?.6:.53));
 }
 if(p===0){
   const cloth=s.group(box,0,.16,.79);
   s.box(cloth,0,0,0,3.13,.066,.74,red,.03);
   for(let i=-3;i<4;i++)s.box(cloth,i*.43,.035,0,.109,.014,.74,ivory);
   tick(n=>{cloth.position.set(0,.16+sin(n*PI)*.61,.86-.49*n);cloth.scale.setScalar(max(.01,1-n));cloth.visible=n<.99});
   target(box,0,1.78,.65);
 }
 if(p===1)target(box,0,1.67,.69);
 if(p<2)s.box(box,0,.049,.775,3.65,.09,.63,ink,.04);
 if(p===2){
   s.tap(box,act,'Share one cookie');
   s.tap(bins[3],act,'Fill the fourth basket');
 }
 for(let i=0;i<12;i++){
    const original=[(i%6-2.5)*.5,.126,.627+.28*Math.floor(i/6)],slot=i%3,level=Math.floor(i/3);
    const disc=cookie(s,box,...original,.146);
    function seat(j,k){
      const [x,,z]=destination(j);
      return [x+cos(PI*.5*k+.75)*.267,.527+.043*k,z+sin(PI*.5*k+.75)*.247];
    }
    const from=p<2?original:seat(slot,level);
    const to=p<2?seat(slot,level):seat(level===3?3:slot,level===3?slot:level);
    tick(n=>{
      const w=p===3?1:p===2&&level===3?clamp(n-slot):p===1?clamp((n-level)*1.5-slot*.22):0;
      disc.position.set(...from.map((a,i)=>a+(to[i]-a)*w+(i===1?1.03*sin(PI*w):0)));
      disc.scale.setScalar(p===3&&i===10?1+n*.67:1+.48*w);
      if(p===3&&i===10)disc.position.y+=n*.78;
    },1.24);
    if(p===2&&level===3)carry(s,disc,'Share a cookie with the new family',(o,q)=>o===bins[3]||q.x>1.06,act,'Carry it to the basket on the right, or tap to share.');
 }
 for(let j=0;j<22;j++){
   const drop=s.rod(null,0,0,0,-.03,.21,0,.012,0x8fd7fb);
   tick((n,t)=>{drop.position.set(cos(j*1.61)*3.22,3.3-((t*4.43+j*.52)%3.3),-2.9+.49*sin(j))});
 }
}


const chapters={birthdaybook:invitation,gardenbook:garden,reefbook:jetty,marsbook:mars,bakerybook:picnic};
const colors={birthdaybook:red,gardenbook:turquoise,reefbook:blue,marsbook:plum,bakerybook:0xbd5530};
function emblem(s,p,id){
 switch(id){
  case 'birthdaybook': return card(s,p,0,.3,0);
  case 'gardenbook': return blossom(s,p,0,.27,0,.44,yellow);
  case 'reefbook': return shell(s,p,0,-.15,0,true);
  case 'marsbook': return planet(s,p,0,.25,0,.49);
  case 'bakerybook': {
    const c=cookie(s,p,0,.23,0,.48);c.rotation.x=PI*.5;
    return c;
  }
 }
}
function tome(s,p,x,y,z,c){
 const book=s.group(p,x,y,z);
 for(const a of [-1,1])s.box(book,0,0,a*.194,1.98,2.44,.069,c,.032);
 s.box(book,.012,0,0,1.86,2.33,.36,ivory,.04);
 s.cyl(book,-.91,0,0,.228,.228,2.44,c);
 for(const a of [-1,1]){
  for(const b of [-1,1]){
    s.cyl(book,-.91,(.97+.14*b)*a,0,.236,.236,.061,yellow);
    s.ball(book,.826*a,1.069*b,.236,.046,.046,.024,yellow);
  }
  s.box(book,.04,1*a,.23,1.42,.019,.02,yellow);
  s.box(book,.806*a+.06,0,.23,.019,1.94,.02,yellow);
 }
 return book;
}
function cover(s,{id,book,state,click,readingModes}){
 s.theme(sets[id][0]);s.view(6.72,.33,1.34);
 const reader=s.person(null,-2.03,0,0,id==='marsbook'?'teal':'plum',1.25,'wave');
 s.pet(null,1.92,0,.24,1.38);
 s.blob(null,0,0,1.08);s.blob(null,-2.03,0,.56);s.blob(null,1.92,.24,.45);
 const cover=tome(s,null,0,1.62,0,colors[id]);
 const symbol=s.group(cover,.06,-.12,.47);
 emblem(s,symbol,id);
 s.label(cover,'Open',.1,-.68,.41,1.1,.41);
 s.tap(cover,()=>click('begin'),'Open the book');
 s.tap(reader,()=>s.ctx.say(book.invite,undefined,'guide',true),'Hear the invitation');
 if(!s.reduced)s.tick(t=>{cover.position.y=1.63+.105*sin(t*2);cover.rotation.y=.24*sin(t*1.35+.2);cover.rotation.x=-.17});
 s.tell(book.invite);s.note('Choose how to read, then open the book.');
 s.listen(()=>s.ctx.say(book.invite,undefined,'guide',true));
 readingModes.forEach((name,i)=>{
   const active=state.mode===name;
   const button=s.action(name,()=>click('mode-'+i),active);
   button.setAttribute('aria-pressed',String(active));
 });
 s.action('Open the book',()=>click('begin'),true);
}
function reading(s,model,events){
 const {id,state,book,click,root}=model;
 const passage=root.querySelector('.film-prose').cloneNode(true);
 const words=passage.querySelectorAll('[data-offset]');
 passage.style.cssText='margin:0;text-align:left;font:500 clamp(16px,2.1vw,21px)/1.32 Georgia,serif;color:#263e38';
 const win=s.panel.ownerDocument.defaultView;
 const compact=s.portrait?win.innerHeight<685:win.innerWidth<720&&win.innerHeight<=450;
 if(s.portrait){
   s.panel.style.padding='7px 11px';
   s.panel.style.maxHeight=compact?'19dvh':'min(28dvh,179px)';
 }
 const glossary=Object.keys(book.glossary);
 for(const word of passage.querySelectorAll('.target')){
    const index=glossary.indexOf(word.textContent.toLowerCase().replace(/[^a-z]/g,''));
    if(index!==-1){
      word.style.cursor='pointer';
      word.onclick=()=>click('word-'+index);
    }
 }
 s.panel.append(passage);s.panel.scrollTop=0;
 events.highlight=(at,len)=>{
   for(const word of words){
     const start=Number(word.dataset.offset),hit=start<at+(len||1)&&start+word.textContent.length>at;
     word.classList.toggle('speaking',hit);
     if(hit){
       const rect=word.getBoundingClientRect(),dock=s.panel.getBoundingClientRect();
       if(rect.bottom>dock.bottom||rect.top<dock.top)s.panel.scrollTop+=rect.top-dock.top-8;
     }
   }
 };
 const p=state.page,review=state.phase==='review',last=p===book.pages.length-1;
 s.theme(sets[id][p]);
 s.view(6.42,id==='marsbook'?.37:id==='gardenbook'&&p?.62:.48,1.12);
 s.tell((p+1)+' / '+book.pages.length+'   '+book.pages[p].name);
 const handlers=interaction(s,model);
 chapters[id](s,p,handlers);
 function control(name,short,act,primary=false){
   const b=s.action(compact?short:name,act,primary);
   if(compact){
     b.setAttribute('aria-label',name);
     b.style.cssText='font-size:14px;padding-inline:8px';
   }
 }
 if(review)control('Back to question','Return',()=>click('return'),true);
 if(!review||!last)control(last?'Finish the story':'Next chapter',last?'Finish':'Next',()=>click('next'),!review);
 control('Explore','Explore',handlers.act);
 if(p)control('Previous','Back',()=>click('prev'));
 if(!compact||!review)control('Story words','Words',()=>s.read(glossary.map(key=>key+' — '+book.glossary[key]).join('\n\n')));
 if(!compact)s.action('Read aloud',()=>click('listen'));
}
// Render illustrated evidence on actual wooden frames. Selecting a frame, a sign
// or a sequence token activates the seeded option from the original question.
function picture(s,g,img){
 const mat=new s.T.MeshBasicMaterial({color:ivory,toneMapped:false});
 const panel=s.box(g,0,1.11,0,1.83,1.19,.073,mat);
 s.box(g,0,1.11,-.065,1.95,1.32,.12,pine,.035);
 const map=new s.T.Texture(img);
 map.colorSpace=s.T.SRGBColorSpace;mat.map=map;
 const ready=()=>{if(panel.parent&&img.naturalWidth)map.needsUpdate=true};
 if(img.complete)ready();else img.addEventListener('load',ready,{once:true});
}
function quiz(s,{questions,state,root,click}){
 const q=questions[state.q],doc=s.panel.ownerDocument;
 const step=state.q+1,last=step===questions.length;
 s.theme('library');s.view(7.25,.49,1.11);
 s.tell(state.solved?q.why:q.prompt);
 s.note('Story journal  ·  '+step+' of '+questions.length);
 if(state.solved){
   const orb=s.group(null,0,1.38,0);
   const token=sparkle(s,orb,0,0,0,1.13);
   s.person(null,-1.89,0,0,'teal',1.22,'happy');
   s.pet(null,1.79,0,0,1.26);
   s.blob(null,0,0,.82);
   if(!s.reduced){
     s.tick(t=>{orb.position.y=1.38+.12*sin(t*3);token.rotation.y=.68*sin(t*2)});
     s.burst(0,1.21,.18);
   }
   s.tap(orb,()=>click('advance'),'Continue');
   s.action(last?'Close my journal':'Next question',()=>click('advance'),true);
   return;
 }
 const order=q.kind==='order',image=q.kind==='picture';
 if(order||image||q.kind==='choice'){
   const choices=Array.from(root.querySelectorAll(order?'[data-film^="step-"]':'[data-film^="answer-"]'));
   if(image){
     for(const [i,el] of choices.entries()){
       const g=s.group(null,(i-1)*2.11,0,0);
       s.box(g,0,.12,0,1.89,.22,.77,wood,.09);
       s.box(g,0,.64,-.17,.12,1.22,.13,wood);
       picture(s,g,el.querySelector('img'));
       s.label(g,el.textContent,0,2.16,0,1.96,.83);
       s.tap(g,()=>click(el.dataset.film),el.textContent);
     }
   }else{
    // Wide horizontal labels leave enough room for long sentences on a phone.
    s.view(7.12,.72,1.01);
    const used=state.order.map(i=>choices.find(o=>o.dataset.film==='step-'+i));
    const sorted=order?[...used,...choices.filter(el=>!used.includes(el))]:choices;
    for(const [i,el] of sorted.entries()){
      const g=s.group(null,0,1.98-.93*i,-.98+.88*i);
      const c=[blue,plum,turquoise][i],picked=order&&i<used.length;
      s.box(g,0,0,0,5.39,.78,.7,picked?0x316746:c,.093);
      s.box(g,0,0,.34,5.06,.61,.09,ivory,.04);
      s.cyl(g,-2.67,0,0,.36,.36,.78,picked?0x316746:c);
      s.label(g,(picked?(i+1)+'. ':'')+el.textContent,.1,.07,.44,5.01,.78,picked?'#194e42':'#ffedc0',picked?'#fff9e2':'#263447');
      if(picked)sparkle(s,g,-2.58,.17,.49,.214);
      else s.tap(g,()=>click(el.dataset.film),el.textContent);
    }
    if(order){
      s.note(used.length<choices.length?'Choose event '+(used.length+1):'Ready to check the order?');
      s.action('Check order',()=>click('check'),true,used.length!==choices.length);
      s.action('Undo',()=>click('undo'),false,!used.length);
    }
   }
 }else{
   const input=root.querySelector('#film-response'),form=doc.createElement('form');
   const answer=doc.createElement('input'),submit=doc.createElement('button');
   const label=root.querySelector('[for="film-response"]').textContent;
   form.style.cssText='display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap';
   answer.type='text';answer.inputMode=input.inputMode;answer.maxLength=100;answer.autocomplete='off';
   answer.placeholder=label;answer.value=input.value;answer.setAttribute('aria-label',label);
   answer.style.cssText='border:2px solid #deaa50;max-width:52%;background:white;color:#193737;border-radius:16px;font-size:17px;padding:8px;min-height:44px';
   submit.type='submit';submit.textContent='Check answer';submit.className='sun';
   form.append(answer,submit);s.panel.append(form);
   function write(v){
     input.value=answer.value=v.slice(0,100);
     input.dispatchEvent(new doc.defaultView.Event('input',{bubbles:true}));
   }
   answer.oninput=()=>write(answer.value);
   form.onsubmit=e=>{e.preventDefault();input.form.requestSubmit()};
   if(q.kind==='number'){
    s.view(7.2,.78,.82);
    for(let i=0;i<11;i++){
      const g=s.group(null,(i%4-1.5)*1.27,.25,Math.floor(i/4)*1.43-1.29);
      s.cyl(g,0,.13,0,.52,.6,.33,i===10?red:turquoise);
      const text=i===10?'Erase':String(i);
      s.label(g,text,0,.38,0,.96,.64);
      s.tap(g,()=>write(i===10?answer.value.slice(0,-1):answer.value+i),text);
    }
   }else{
     s.person(null,-1.84,0,0,'library',1.19,'wave');
     const letter=card(s,null,.21,1.28,0);
     letter.scale.setScalar(1.66);
     if(!s.reduced)s.tick(t=>{letter.rotation.y=.29*sin(t*2);letter.position.y=1.29+.1*sin(t*1.8)});
     s.pet(null,1.93,0,0,1.17);
     s.tap(letter,()=>answer.focus(),'Write your answer');
     for(const el of root.querySelectorAll('[data-film^="bank"]'))s.action(el.textContent,()=>click(el.dataset.film));
   }
 }
 s.action('Look back at the story',()=>click('review'));
 s.action('Read question',()=>click('listen'));
}
export function stageBook(s,model){
 const {state,root}=model;
 s.panel.style.removeProperty('padding');s.panel.style.removeProperty('max-height');
 model.click=key=>root.querySelector('[data-film="'+key+'"]')?.click();
 const events={note:t=>s.note(t),highlight:()=>{}};
 s.listen(()=>model.click('listen'));
 if(state.phase==='cover')cover(s,model);
 else if(state.phase==='quiz')quiz(s,model);
 else reading(s,model,events);
 if(model.helpCue&&!state.solved)events.note(model.helpCue);
 return events;
}
