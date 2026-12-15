// The island workshops in miniature. All decisions go back through wireMath.
// The scene never owns an answer, a balance, a score or a saved draft.
import {clockTime} from './math-rules.mjs';

const {PI,sin,cos,min,max,ceil,floor}=Math, turn=2*PI;
const ink=0x24334a, ivory=0xfff3d5, orange=0xff9e2d, brass=0xf9b44d,
  red=0xd53835, green=0x518c31, leaf=0x93c740, pink=0xff8d89, aqua=0x217d95,
  wood=0x884833, honey=0xe4a15c, teal='#126455', cream='#fff3d5', dark='#193b47';
const palette=[0xde5245,0x198f95,0xef9738,0x7352ae,0x589233,0xdc5083];
const sum=values=>values.reduce((a,b)=>a+b,0);
const themes={apple:'orchard',pizza:'bakery',cookie:'bakery',penguin:'ice',array:'garden',boxes:'harbor',bridge:'forest',shop:'market',clock:'station',rocket:'space'};
function rim(s,p,x,y,z,r,size,color){
  s.ring(p,x,y,z,r,size,color).rotation.x=PI/2;
}
// A single draw per shared shape for fixed details (e.g. cookie chips,
// branches, train wheels). Moving joints and individual targets stay separate.
function pack(s,g,descend=false,except=null){
  g.updateWorldMatrix(true,true);
  const local=g.matrixWorld.clone().invert(),buckets=new Map();
  function visit(p){
    for(const o of p.children){
      if(o===except)continue;
      if(descend&&o.isGroup)visit(o);
      if(!o.isMesh||o.isInstancedMesh||!o.material?.isMeshStandardMaterial||o.children.length)continue;
      if(!buckets.has(o.geometry))buckets.set(o.geometry,[]);
      buckets.get(o.geometry).push(o);
    }
  }
  visit(g);
  let white;
  for(const [geometry,list] of buckets){
    if(list.length<4)continue;
    if(!white){white=list[0].material.clone();white.color.setHex(0xffffff)}
    const mesh=new s.T.InstancedMesh(geometry,white,list.length);
    mesh.receiveShadow=mesh.castShadow=true;
    list.forEach((o,k)=>{
      mesh.setMatrixAt(k,o.matrixWorld.premultiply(local));
      mesh.setColorAt(k,o.material.color);
      o.removeFromParent();
    });
    g.add(mesh);
  }
}
function animate(s,fn){
  if(!s.reduced)s.tick(fn);
}
// One-shot world-space parabolic transfer, also used for dropped items.
function arc(s,p,from,to,seconds=.33,height=.65){
  if(s.reduced)return;
  p.position.set(...from);
  s.tick(t=>{
    if(t>seconds+.25)return p.position.set(...to);
    const u=min(1,t/seconds);
    p.position.lerpVectors({x:from[0],y:from[1],z:from[2]},{x:to[0],y:to[1],z:to[2]},u);
    p.position.y+=height*4*u*(1-u);
  });
}
function bounce(s,p,h=.32){
  const y=p.position.y;
  animate(s,t=>{p.position.y=y+h*sin(min(1,t*2.6)*PI)});
}
function drag(s,g,drop){
  const old=g.position.clone();
  s.drag(g,(target,p)=>{g.position.copy(old);drop(target,p)},p=>{
    if(!p)return;
    const at=g.parent.worldToLocal(new s.T.Vector3(p.x,.26,p.z));
    g.position.copy(at);
  });
}
function fruit(s,p,x,y,z,r,pear=false){
  const g=s.group(p,x,y,z),c=pear?0xb4ce3f:0xe11d32;
  g.scale.setScalar(r);
  s.ball(g,0,0,0,.98,.96,.95,c);
  s.ball(g,0,pear?.72:.5,0,pear?.66:.86,pear?.78:.54,pear?.64:.85,c);
  s.rod(g,0,.82,0,.17,pear?1.85:1.43,0,.073,wood);
  s.ball(g,.5,pear?1.65:1.25,0,.53,.16,.29,green).rotation.z=.38;
  s.ball(g,-.43,.53,.79,.15,.25,.07,0xfff3c6).rotation.z=-.42;
  return g;
}
function cookie(s,p,x,y,z,r,simple=false){
  const g=s.group(p,x,y,z);
  g.scale.setScalar(r);
  s.cyl(g,0,.16,0,.95,1,.32,0xcf7333,16);
  s.cyl(g,0,.35,0,.85,.96,.09,0xffc063,16);
  if(!simple)for(let i=0;i<6;i++){
    const a=i*2.4,d=.2+.09*i;
    s.ball(g,d*cos(a),.4,d*sin(a),.123,.072,.14,0x602d21);
  }
  return g;
}
function fish(s,p,x,y,z,r){
  const g=s.group(p,x,y,z);
  g.scale.setScalar(r);
  s.ball(g,0,0,0,1,.32,.45,0x32a7b6);
  s.cyl(g,1.04,0,0,.49,.08,.57,0xf98442,3).rotation.z=-PI/2;
  s.ball(g,-.56,.26,.08,.11,.11,.11,ink);
  return g;
}
function eyes(s,g,y,z,x=.18){
  for(const d of [-1,1]){
    s.ball(g,d*x,y,z,.071,.092,.052,ink);
    s.ball(g,d*x-.018,y+.035,z+.042,.021,.024,.019,ivory);
    s.ball(g,d*(x+.113),y-.119,z-.028,.075,.043,.029,pink);
  }
}
// Distinct little customers. The high-contrast tummy and webbed feet make
// penguins easy to count against pale ice in top-down views.
function buddy(s,g,id,polar,happy=false){
  const type=polar?'penguin':['pup','bun','fox','cat','panda','dino'][id%6];
  const peng=type==='penguin',dino=type==='dino',panda=type==='panda',bun=type==='bun',pup=type==='pup';
  const c=peng?0x263653:dino?0x61b67a:panda||bun?ivory:pup?0xe5994e:type==='cat'?0x9e8391:0xe66a2c;
  for(const d of [-1,1]){
    s.ball(g,d*.19,.09,.15,.17,.09,.23,peng?orange:panda?ink:c);
    s.ball(g,d*.375,.47,0,.119,.29,.135,panda?ink:c).rotation.z=d*(happy?-1.12:.42);
  }
  s.ball(g,0,.44,0,.41,.44,.34,c);
  s.ball(g,0,.44,.219,.31,.33,.15,ivory);
  rim(s,g,0,.68,0,.324,.075,palette[id%6]);
  const head=s.group(g,0,.97,.018);
  head.rotation.x=-.32;
  s.ball(head,0,0,0,.49,.445,.43,c);
  if(peng){
    for(const d of [-1,1])s.ball(head,d*.14,-.03,.25,.252,.3,.175,ivory);
    s.ball(head,0,-.12,.444,.139,.079,.122,orange);
  }else{
    for(const d of [-1,1]){
      if(dino)s.cyl(head,d*.15,.416,-.05,.01,.105,.2,brass,7);
      else if(panda||pup||bun){
        s.ball(head,d*(bun?.18:.4),pup?.02:bun?.425:.32,pup?.13:0,.149,panda?.16:.28,.152,panda?ink:pup?wood:c).rotation.z=-d*.23;
        if(bun)s.ball(head,d*.2,.47,.09,.07,.185,.066,pink).rotation.z=-d*.23;
        if(panda)s.ball(head,d*.197,.04,.355,.127,.164,.057,0x47333a);
      }else s.cyl(head,d*.29,.31,0,.012,.188,.412,c,4).rotation.z=-d*.32;
    }
    s.ball(head,0,-.127,.363,dino?.29:.19,.14,.145,ivory);
    if(dino)for(const d of [-1,1])s.ball(head,d*.11,-.072,.505,.026,.025,.024,green);
    else s.ball(head,0,-.09,.501,.063,.05,.04,ink);
  }
  eyes(s,head,.045,panda?.417:.397);
  pack(s,g);pack(s,head);
  animate(s,t=>{
    head.rotation.z=.075*sin(2.3*t+id*3.1);
    head.position.y=.97+.021*sin(3*t+id);
    if(happy)head.rotation.x=-.29+.11*sin(t*5);
  });
}
function snackBar(s,o,m,act,change){
  const peng=o.kind==='penguin',slots=o.groups,used=sum(m.plates),left=o.total-used;
  const cols=min(slots,slots===4?2:slots<=6?3:4),rows=ceil(slots/cols);
  const scale=rows===3?.78:cols===4?.9:1.06,guests=[];
  const meal=peng?'fish':'cookies';
  s.view(rows===3?8.55:8.25,rows===3?1.025:.86,.51,.1);
  s.note((peng?left+' fish left':used+' on plates')+' · '+(m.removing?'Return ':'Give ')+m.batch+' per tap');
  const names=peng?['Pipkin','Waddle','Pebble','Frost','Splash','Skipper','Icecap','Puddle','Flip','Snow','Moss','Pico']:['Finn','Clover','Bruno','Miso','Panda','Otto','Rae','Junie','Ash','Maple','Sunny','Tess'];
  m.plates.forEach((n,i)=>{
    const row=floor(i/cols),across=min(cols,slots-row*cols),x=(i%cols-(across-1)/2)*min(2.28,6.95/cols);
    const z=rows===1?-.28:rows===3?-1.97+row*1.646:-1.7+row*2.74;
    const g=s.group(null,x,0,z),pal=s.group(g,0,.022,-.3);
    guests.push(g);
    pal.scale.setScalar(scale);
    buddy(s,pal,i,peng,n===o.each);
    s.blob(g,0,-.29,.6*scale);
    const tray=s.group(g,0,.035,.38*scale);
    tray.scale.setScalar(scale);
    s.cyl(tray,0,.059,0,.634,.523,.118,ivory);
    rim(s,tray,0,.12,0,.59,.05,n===o.each?green:palette[i%6]);
    const moving=change?.act==='feed'&&change.i===i&&!m.removing&&n;
    if(moving)bounce(s,pal,.12);
    // The label remains exact when an unequal share piles above the rim.
    let flying;
    for(let k=0;k<min(n,16);k++){
      const j=k%4,px=(j%2-.5)*.48,pz=(floor(j/2)-.5)*.416,py=(peng?.21:.132)+floor(k/4)*(peng?.135:.086);
      const item=peng?fish(s,tray,px,py,pz,.205):cookie(s,tray,px,py,pz,.216,k<n-4);
      if(moving&&k===min(n,16)-1){flying=item;arc(s,item,[-x/scale,1,(2.52-z)/scale],[px,py,pz])}
    }
    pack(s,tray,true,flying);
    s.label(g,names[i]+' · '+n,0,.25,.99*scale,cols>=4?1.48:1.77,.405,n===o.each?teal:dark,cream);
    s.tap(g,()=>act('feed',i),names[i]+', '+n+' '+(!peng&&n===1?'cookie':meal));
  });
  const origin=s.group(null,0,0,2.775);
  s.box(origin,0,.15,0,2,.26,.82,peng?aqua:wood,.09);
  s.box(origin,0,.28,0,1.9,.045,.73,ivory,.02);
  for(let j=0;j<(peng?min(left,4):4);j++){
    const g=peng?fish(s,origin,(j-1.5)*.445,.46,0,.225):cookie(s,origin,(j-1.5)*.445,.36,0,.212);
    g.rotation.y=.7;
  }
  s.tap(origin,()=>act('give'),'Give '+meal);
  drag(s,origin,target=>{const i=guests.indexOf(target);if(i<0)return;if(m.removing)act('give');act('feed',i)});
  if(!peng){
    const bell=s.group(null,2.17,0,2.742);
    s.cyl(bell,0,.083,0,.386,.431,.166,wood);
    s.ball(bell,0,.16,0,.322,.345,.322,brass);
    s.cyl(bell,0,.511,0,.077,.059,.151,ink);
    s.cyl(bell,0,.611,0,.131,.121,.051,red);
    s.tap(bell,()=>act('check'),'Ring to serve');
  }
  s.action(m.removing?'Give '+meal:'Return '+meal,()=>act(m.removing?'give':'return'));
  if(o.each>=6)s.action('Move '+(m.batch===1?3:1),()=>act('batch'));
  return t=>{for(const g of guests)g.position.y=.35*sin(t*PI)};
}


function orchard(s,o,m,act,change){
  s.view(8.8,.32,1.57,-.08);
  const count=o.start+m.tiles.length-m.gifts;
  s.note(count+' in basket · '+m.tiles.length+' picked'+(o.gift?' · '+m.gifts+' / '+o.gift+' shared':''));
  const tree=s.group(null,-.87,0,-.55);
  s.blob(tree,0,0,1.8);
  s.rod(tree,0,0,0,-.25,2.2,.1,.27,wood);
  for(const d of [-1,1]){
    s.rod(tree,-.14,.9,0,d*1.83,2.3,-.05,.148,wood);
    s.rod(tree,-.11,1.7,0,d*.85,2.91,-.1,.111,wood);
    s.rod(tree,-.05,.35,0,d*.61,.042,.28,.115,wood);
  }
  for(let i=0;i<14;i++){
    const a=i*2.4;
    s.ball(tree,sin(a)*2.01,2.65+.79*cos(a),-.18,.93,.94,.81,[0x468739,0x789d28,0x498e36,0x9ec143][i%4]);
  }
  s.ball(tree,0,2.41,0,2.43,1.39,.8,0x609531);
  for(let i=0;i<42;i++){
    const a=i*2.4;
    s.ball(tree,2.68*sin(a),2.65+cos(a)*1.39,.38,.153,.31,.104,i%2?0x7eb335:0x488942).rotation.z=a;
  }
  for(let i=0;i<28;i++){
    const a=i*2.4;
    s.ball(tree,(1.486+.58*cos(i*3))*sin(a),2.52+cos(a)*(.78+.379*sin(i*1.18)),.658,.369,.273,.129,[0x6aa037,0x549336,0x508930][i%3]);
  }
  const meadow=s.group(null);
  for(let i=0;i<19;i++){
    const x=3.03*sin(3.6*i),z=i<10?2.37+.476*sin(i*7):-.27+.54*sin(i*6.53);
    s.ball(meadow,x,.087,z,.071,.171,.053,green).rotation.z=.44;
    s.ball(meadow,x+.141,.075,z,.059,.136,.042,leaf).rotation.z=-.37;
    s.ball(meadow,x,.258,z,.082,.078,.078,[ivory,0xffaba0,0xffce39][i%3]);
  }
  pack(s,meadow);
  pack(s,tree);
  const cart=s.group(null,2.25,0,1.39);
  s.blob(cart,0,0,1.1);
  for(let d of [-1,1]){
    s.cyl(cart,d*.61,.308,.64,.305,.305,.15,wood).rotation.x=PI/2;
    s.ring(cart,d*.61,.308,.726,.21,.051,honey);
    s.ball(cart,d*.61,.308,.737,.067,.067,.058,brass);
  }
  s.rod(cart,.65,.45,0,1.42,1,0,.055,wood);
  s.box(cart,0,.424,0,1.97,.18,1.26,wood,.06);
  for(let l=0;l<3;l++)for(let d of [-1,1]){
    s.box(cart,0,.56+l*.15,d*.58,1.86,.13,.08,honey,.028);
    s.box(cart,d*.91,.56+l*.15,0,.08,.13,1.23,honey,.024);
  }
  const spot=k=>[(k%5-2)*.34,.66+floor(k/15)*.3,(floor(k/5)%3-1)*.332];
  const n=o.needed+3,cols=min(5,n),rows=ceil(n/cols);
  const at=i=>[-.87+(i%cols-(min(cols,n-floor(i/cols)*cols)-1)/2)*.99,
    2.57+((rows-1)/2-floor(i/cols))*.72+.055*sin(i*3),.39+.083*cos(i*2)];
  const packed=s.group(cart);
  for(let k=0;k<count;k++){
    const pos=spot(k),rolling=change?.act==='pick'&&k===count-1;
    if(k<15&&!rolling)s.ball(packed,...pos,.169,.172,.16,0xd8432b);
    else{
      const f=fruit(s,rolling?cart:packed,...pos,.161);
      if(rolling)arc(s,f,at(change.i).map((v,j)=>v-cart.position.getComponent(j)),pos,.4,.53);
    }
  }
  pack(s,packed,true);
  s.label(cart,count+' in basket',0,.68,.77,1.83,.414,teal,cream);
  s.tap(cart,()=>{if(m.tiles.length)act('undo');else s.note('Pick an apple from the tree.')},'Put one apple back');
  const dino=s.group(null,2.56,0,-.83);
  dino.scale.setScalar(1.46);
  buddy(s,dino,5,false,false);
  s.blob(dino,0,0,.55);
  s.tap(dino,()=>act('check'),'Deliver to Dino');
  for(let i=0;i<n;i++){
    if(m.tiles.includes(i))continue;
    const [x,y,z]=at(i),f=fruit(s,null,x,y,z,.307);
    f.rotation.z=sin(i)*.13;
    s.tap(f,()=>act('pick',i),'Pick apple '+(i+1));
    drag(s,f,target=>{if(target===cart)act('pick',i)});
    animate(s,t=>{f.rotation.z=.065*sin(i+t*2)});
  }
  if(o.gift){
    const owl=s.group(null,-2.85,0,1.56);
    s.blob(owl,0,0,.58);
    s.cyl(owl,0,.179,0,.353,.415,.358,wood);
    s.ball(owl,0,.87,0,.455,.549,.409,0xa85131);
    for(const d of [-1,1]){
      s.cyl(owl,.27*d,1.26,0,.01,.16,.354,wood,4);
      s.ball(owl,.178*d,1.03,.265,.211,.222,.166,ivory);
      s.ball(owl,.186*d,1.028,.406,.091,.1,.052,ink);
      s.ball(owl,.374*d,.813,.15,.146,.249,.101,honey);
    }
    s.cyl(owl,0,.882,.434,.07,.015,.156,brass,4);
    s.label(owl,'Owl · '+m.gifts,0,.263,.58,1.56,.402,teal,cream);
    s.tap(owl,()=>act('gift'),'Give Owl an apple');
    s.action('Share with Owl',()=>act('gift'),false,m.gifts>=o.gift||m.tiles.length<=m.gifts);
    if(change?.act==='gift')bounce(s,owl);
  }else s.pet(null,-2.86,0,1.36,1.28);
  s.action('Put one back',()=>act('undo'),false,!m.tiles.length);
  return t=>{cart.position.x=2.25+t*t*2.3;dino.position.y=.325*sin(PI*t)};
}
function pizza(s,o,m,act,change){
  s.view(7.62,1.075,.42,0);
  s.note('Order '+o.num+'/'+o.den+' tomato · '+m.tiles.length+' of '+o.slices+' slices topped');
  const board=s.group(null,.59,.035,0),slices=[],radius=2.07,theta=turn/o.slices;
  s.cyl(board,0,.089,0,2.398,2.345,.178,wood,52);
  s.cyl(board,0,.194,0,2.345,2.345,.035,honey,52);
  rim(s,board,0,.227,0,2.231,.03,wood);
  const tomato=(g,x,y,z,r)=>{
    s.cyl(g,x,y,z,r,r,.083,0xe5391f,18);
    rim(s,g,x,y+.046,z,r*.8,.012,0xff8d52);
    for(let k=0;k<4;k++)s.ball(g,x+.4*r*sin(k*PI/2),y+.044,z+.4*r*cos(k*PI/2),.021,.015,.03,ivory);
  };
  for(let i=0;i<o.slices;i++){
    const a=theta*i,top=m.tiles.includes(i),g=s.group(board,.067*sin(a),.283,.067*cos(a));
    g.rotation.y=a;
    for(const [r,y,h,c] of [[radius,.04,.16,0xc2581d],[radius-.075,.13,.04,red],[radius-.132,.155,.056,0xffcc54]]){
      const geo=new s.T.CylinderGeometry(r,r,h,16,1,false,-theta/2+.009,theta-.018);
      const wedge=new s.T.Mesh(geo,new s.T.MeshStandardMaterial({color:c}));
      wedge.position.y=y;wedge.castShadow=wedge.receiveShadow=true;g.add(wedge);
    }
    for(const d of [-1,1]){
      const edge=theta*.5*d;
      s.box(g,sin(edge),.05,cos(edge),.02,.212,2,0xd78135).rotation.y=edge;
    }
    for(let k=0;k<7;k++){
      const b=(k-.5*6)*theta/7;
      s.ball(g,2.003*sin(b),.13,2.003*cos(b),.233*theta,.12,.123,0xec9033).rotation.y=b;
    }
    for(let k=0;k<5;k++){
      const b=.35*theta*sin(k*2+i),d=.63+.3*k;
      s.ball(g,d*sin(b),.174,d*cos(b),.074,.026,.101,k%2?0xf4a242:0xffed9b);
    }
    if(top){
      const toppings=s.group(g);
      tomato(toppings,0,.22,1.56,.254);
      tomato(toppings,0,.22,.938,.192);
      s.ball(toppings,.156,.251,1.23,.085,.035,.141,green).rotation.y=.617;
      if(change?.act==='slice'&&change.i===i)bounce(s,toppings,.57);
    }
    s.tap(g,()=>act('slice',i),'Slice '+(i+1)+(top?' with tomatoes':''));
    slices.push(g);
  }
  const pot=s.group(null,-2.673,0,.14);
  s.cyl(pot,0,.305,0,.684,.467,.585,aqua);
  rim(s,pot,0,.586,0,.658,.055,ivory);
  for(let i=0;i<6;i++)tomato(pot,.344*cos(i*1.19),.591+i*.027,.344*sin(i*1.19),.245);
  s.label(pot,'Tomatoes',0,.38,.926,1.63,.409,dark,cream);
  s.tap(pot,()=>s.note('Drag tomatoes from the bowl or tap a slice.'),'Tomatoes');
  drag(s,pot,target=>{const i=slices.indexOf(target);if(i>=0&&!m.tiles.includes(i))act('slice',i)});
  const pin=s.group(null,-2.33,.185,-1.684);
  pin.rotation.y=.49;
  s.cyl(pin,0,0,0,.199,.199,1.281,honey).rotation.z=PI/2;
  for(const d of [-1,1])s.cyl(pin,d*.782,0,0,.091,.091,.296,wood).rotation.z=PI/2;
  s.blob(pin,0,0,.54,.14);
  return t=>{board.rotation.y=t*.65;board.position.z=-t*t*2.3};
}


function garden(s,o,m,act,change){
  s.view(8.2,1.083,.3,0);
  s.note(m.rows+(m.rows===1?' row':' rows')+' · '+m.columns+' across · '+m.rows*m.columns+(m.rows*m.columns===1?' flower':' flowers'));
  const bed=s.group(null,-.5,0,-.48),spacing=min(1.1,5.48/m.columns,4.08/m.rows);
  const step=(field,amount)=>act(amount>0?'up':'down',null,field);
  s.box(bed,0,.091,0,5.85,.184,4.42,wood,.067);
  for(const d of [-1,1]){
    s.box(bed,2.86*d,.17,0,.15,.25,4.54,honey,.035);
    s.box(bed,0,.17,2.2*d,5.94,.25,.15,honey,.035);
  }
  // Instance the petals, hearts and stems separately so a 12 × 12 garden
  // costs four draw calls just like a single flower.
  const instance=(mesh,n)=>{
    const base=n>36&&mesh.geometry.type==='SphereGeometry'
      ?new s.T.SphereGeometry(1,s.low?7:9,s.low?5:7):mesh.geometry.clone();
    const geometry=base.scale(mesh.scale.x,mesh.scale.y,mesh.scale.z);
    const group=new s.T.InstancedMesh(geometry,mesh.material,n);
    group.castShadow=group.receiveShadow=true;
    mesh.removeFromParent();bed.add(group);return group;
  };
  const count=m.rows*m.columns,matrix=new s.T.Matrix4(),color=new s.T.Color();
  const petals=instance(s.ball(null,0,0,0,spacing*.137,.055,spacing*.158,ivory),count*5);
  const hearts=instance(s.ball(null,0,0,0,spacing*.14,.082,spacing*.14,orange),count);
  const stems=instance(s.cyl(null,0,0,0,.036,.034,.323,green,8),count);
  const leaves=instance(s.ball(null,0,0,0,.387*spacing,.066,.122*spacing,green),count);
  for(let j=0;j<m.rows;j++){
    const z=(j-(m.rows-1)/2)*spacing;
    s.box(bed,0,.203,z,spacing*m.columns,.088,.99*spacing,j%2?0x724132:0x653829,.031);
    for(let i=0;i<m.columns;i++){
      const x=(i-(m.columns-1)/2)*spacing,k=j*m.columns+i;
      stems.setMatrixAt(k,matrix.makeTranslation(x,.391,z));
      hearts.setMatrixAt(k,matrix.makeTranslation(x,.585,z));
      leaves.setMatrixAt(k,matrix.makeTranslation(x,.369,z));
      for(let q=0;q<5;q++){
        const a=turn*q/5;
        petals.setMatrixAt(k*5+q,matrix.makeTranslation(x+spacing*.186*cos(a),.537,z+spacing*.186*sin(a)));
        petals.setColorAt(k*5+q,color.setHex([0xff4887,0xfff7bc,0xba7bfb,0xff6750][j%4]));
      }
    }
  }
  if(change?.act==='up')animate(s,t=>{for(const mesh of [petals,hearts])mesh.position.y=-max(0,.27-t)});
  for(const [key,x,z,name] of [['rows',2.95,-.48,'Rows'],['columns',-.5,2.29,'Across']]){
    const rows=key==='rows',g=s.group(null,x,.16,z);
    s.box(g,0,0,0,rows?.84:4.45,.226,rows?4.42:.79,honey,.09);
    for(const d of [-1,1]){
      const h=s.group(g,rows?0:1.68*d,.246,rows?1.68*d:0),back=d===1?teal:dark;
      s.cyl(h,0,0,0,.412,.41,.24,back);
      s.label(h,d===1?'+':'−',0,.144,0,.613,.515,back,cream);
      s.tap(h,()=>step(key,d),(d===1?'More ':'Fewer ')+name.toLowerCase());
    }
    const marker=s.group(g,0,.32,0);
    s.label(marker,rows?'Rows':name+' · '+m[key],0,0,rows?-.36:0,rows?.94:2.066,.429,dark,cream);
    if(rows)s.label(marker,''+m[key],0,0,.26,.74,.5,teal,cream);
    s.tap(marker,()=>step(key,1),'Grow '+name.toLowerCase());
    drag(s,marker,(_,p)=>{if(p)step(key,rows?p.z-z:p.x-x)});
  }
  return t=>{for(const mesh of [petals,hearts])mesh.position.y=.26*sin(t*PI)};
}
function parcel(s,g,x,y,z,w,bare=false){
  const pack=s.group(g,x,y,z);
  s.box(pack,0,0,0,w*.953,w*.853,w*.92,honey);
  s.box(pack,0,0,0,w*.245,w*.859,w*.928,0xc07439);
  if(!bare)s.box(pack,w*.257,w*.16,w*.464,w*.234,w*.18,.014,ivory);
  return pack;
}
function dock(s,o,m,act,change){
  s.view(8.5,.719,.93,0);
  const loose=o.stock-m.tray*o.each;
  s.note(m.tray+(m.tray===1?' full crate':' full crates')+' · '+loose+(loose===1?' loose parcel':' loose parcels'));
  const pier=s.group(null,-2.136,0,.312);
  s.box(null,3,.065,-.422,7.218,.112,6.29,0x50b6bf,.04);
  s.box(null,3,.114,2.79,7.218,.223,.165,honey,.038);
  const drift=s.group();
  for(let i=0;i<26;i++)s.ball(drift,2.526+2.981*sin(i*1.476),.123,(i%8)*.732-3.008,.211,.013,.034,0x96dedd);
  pack(s,drift);
  animate(s,t=>{drift.position.z=.155*sin(t*.71)});
  for(let i=0;i<11;i++)s.box(pier,0,.153,(i-5)*.449,2.87,.247,.433,i%2?honey:0xca814a,.029);
  for(let d of [-1,1])for(let e of [-1,1])s.cyl(pier,d*1.222,.284,e*2.24,.11,.129,.55,wood);
  const a=s.group(pier,0,.3,.29),n=loose,cols=min(6,ceil(Math.sqrt(max(1,n)))),w=min(.721,2.633/cols);
  const rows=ceil(min(36,n)/cols);
  for(let k=0;k<loose;k++){
    const j=k%36;
    parcel(s,a,(j%cols-(cols-1)/2)*w,(floor(k/36)+.5)*w*.773,(floor(j/cols)-(rows-1)/2)*w,w*.896,n>30);
  }
  pack(s,a,true);
  s.label(pier,'Pack '+o.each,0,.695,2.242,1.76,.485,teal,cream);
  s.tap(pier,()=>act('pack'),'Pack a full crate');
  const crane=s.group(null,-2.94,0,-1.62);
  s.cyl(crane,0,1.45,0,.118,.157,2.9,orange);
  s.box(crane,0,2.551,0,.817,.641,.763,brass,.046);
  s.box(crane,0,2.56,.383,.672,.373,.044,ink,.012);
  s.box(crane,1.717,2.648,0,3.71,.166,.166,brass,.017);
  s.rod(crane,0,1.194,0,1.77,2.593,0,.067,orange);
  s.rod(crane,3.404,2.582,0,3.404,1.964,0,.022,ink);
  s.ring(crane,3.404,1.861,0,.111,.031,ink);
  s.tap(crane,()=>act('pack'),'Use the dock crane');
  const ship=s.group(null,1.537,.149,.06);
  s.box(ship,0,.27,0,3.66,.519,3.961,aqua,.18);
  s.box(ship,0,.467,0,3.677,.16,3.977,ivory,.068);
  s.box(ship,0,.589,0,3.6,.11,3.906,red,.036);
  s.box(ship,.87,.983,-1.62,1.22,.94,.77,ivory,.048);
  for(let i=0;i<3;i++)s.box(ship,.446+.432*i,1.214,-1.224,.31,.269,.062,ink,.039);
  s.cyl(ship,1.096,1.81,-1.722,.192,.211,.778,red);
  s.cyl(ship,1.096,2.19,-1.722,.203,.202,.159,ink);
  for(let i=0;i<m.tray;i++){
    const x=(i%4-1.5)*.832,z=-.759+floor(i/4)*.946,crate=s.group(ship,x,1.017,z);
    s.box(crate,0,0,0,.758,.708,.748,wood,.036);
    for(let d of [-1,1]){
      s.box(crate,d*.27,0,0,.096,.719,.757,honey);
      s.box(crate,0,0,d*.277,.768,.727,.082,honey);
    }
    s.label(crate,''+o.each,0,.413,.067,.433,.369,cream,dark);
    if(change?.act==='pack'&&i===m.tray-1)arc(s,crate,[-3.59,1.18,-.1],[x,1.017,z],.49,1.49);
  }
  animate(s,t=>{ship.rotation.z=.018*sin(t*2)});
  s.tap(ship,()=>{if(m.tray)act('unpack');else s.note('Tap the parcels on the pier to pack a crate.')},'Unpack last crate');
  s.action('Pack '+o.each,()=>act('pack'));
  s.action('Unpack',()=>act('unpack'),false,!m.tray);
  return t=>{ship.position.z=.06-t*t*3.38};
}


function building(s,o,m,act,change){
  const bridge=o.kind==='bridge',total=sum(m.tiles.map(i=>o.pieces[i])),unit=bridge?'m':' power';
  s.view(8.77,.747,.63,-.04);
  s.note(total+' / '+o.goal+unit+' · Tap a piece to '+(m.tiles.length?'fit or remove it.':'fit it.'));
  const zone=s.group(),from=-2.29,to=2.29,span=to-from,scale=span/o.goal;
  let trip;
  if(bridge){
    const ripples=s.group(zone);
    s.box(zone,0,.17,-2.27,span,.33,9.76,0x2999af,.061);
    s.box(zone,0,.184,2.598,span+.28,.38,.356,0x87624b,.063);
    for(const d of [-1,1]){
      s.box(zone,4.37*d,.337,-2.18,4.16,.666,9.75,0x72aa45,.124);
      for(let i=0;i<21;i++){
        const z=i*.45-6.72;
        s.ball(zone,2.415*d,.42,z,.195,.242+.08*sin(i),.221,i%2?0x907e7b:0xbca08a);
        s.ball(ripples,(d*1.24)+.53*cos(i),.35,z,.134,.021,.046,0x8de0d3);
        if(i%2===1&&Math.abs(z+.86)>1){
          s.ball(zone,2.79*d,.764,z,.061,.229,.062,leaf).rotation.z=.218;
          s.ball(zone,2.759*d,.98,z,.093,.086,.084,i%3?ivory:pink);
        }
      }
      for(const e of [-1,1]){
        s.cyl(zone,2.477*d,.955,-.85+.632*e,.089,.12,.732,wood);
        s.ball(zone,2.477*d,1.34,-.85+.632*e,.116,.132,.116,brass);
      }
    }
    trip=s.pet(null,-3.021,.665,-.849,1.14);
    trip.rotation.y=PI/2;
    const flag=s.group(zone,2.96,.677,-1.531);
    s.cyl(flag,0,.757,0,.049,.056,1.526,honey);
    s.box(flag,.334,1.211,0,.64,.454,.061,red,.029);
    s.ball(flag,0,1.541,0,.092,.092,.092,brass);
    pack(s,ripples);pack(s,zone);
    animate(s,t=>{ripples.position.z=.3*sin(t*1.655)});
  }else{
    trip=s.group(null,2.814,.045,-1.71);
    s.cyl(trip,0,1.43,0,.494,.555,1.572,ivory);
    s.cyl(trip,0,2.418,0,.283,.492,.48,red);
    s.cyl(trip,0,2.846,0,.026,.284,.408,red);
    s.ring(trip,0,1.578,.479,.248,.063,aqua);
    s.ball(trip,0,1.578,.497,.206,.209,.066,ink);
    s.ball(trip,-.067,1.656,.569,.05,.05,.02,ivory);
    for(const d of [-1,1])s.cyl(trip,d*.541,.657,0,.051,.302,.889,red).rotation.z=d*.32;
    s.cyl(trip,0,.421,0,.23,.394,.458,ink);
    s.cyl(trip,0,.192,0,.339,.043,.32,orange);
    s.cyl(trip,0,.184,0,.173,.035,.368,0xfff9b9);
    const engineer=s.person(null,-2.938,0,-1.463,'teal',1.147,'wave');
    engineer.rotation.y=.45;
    s.box(zone,0,.48,-.859,span+.14,.515,1.32,ink,.172);
  }
  if(bridge){
    // Water under the gap, with rope guides marking the span.
    for(const d of [-1,1])s.rod(zone,from,.76,-.85+.478*d,to,.76,-.85+.478*d,.025,ivory);
  }else s.box(zone,0,.719,-.85,span,.046,1.114,0x4e7588,.022);
  s.tap(zone,()=>s.note('Tap a piece below or drag it into the gap.'),bridge?'Bridge gap':'Charging dock');
  function piece(g,v,w,i,placed,over){
    const col=over?red:bridge?(i%2?honey:0xc97747):palette[i];
    s.box(g,0,0,0,w,.197,1.067,col,min(.048,w*.16));
    if(bridge){
      for(const d of [-1,1]){
        s.box(g,0,.101,.29*d,w*.852,.009,.019,wood);
        if(w>.339)for(const e of [-1,1])s.cyl(g,d*(w*.5-.09),.103,e*.39,.033,.034,.023,ink,8);
      }
    }else{
      for(const d of [-1,1])s.box(g,d*w*.397,.019,0,.084*w,.215,1.062,ivory,.012);
    }
    if(!placed||w>.54)s.label(g,v+(bridge?'m':''),0,.169,0,min(w*.958,.96),.438,over?'#8a291b':dark,cream);
  }
  let start=from;
  for(const i of m.tiles){
    const n=o.pieces[i],length=n*scale;
    const over=start+length>to+.001;
    if(start<to){
      const w=min(length,to-start),x=start+w/2;
      const g=s.group(null,x,.854,-.85);
      piece(g,n,max(.03,w-.019),i,true,over);
      if(over)s.label(g,'Too long',0,.98,0,1.64,.423,'#913027',cream);
      s.tap(g,()=>act('part',i),'Remove '+n+unit+' piece '+(i+1));
      if(change?.act==='part'&&change.i===i)arc(s,g,[(i-2)*1.421,.433,1.539],[x,.854,-.85],.285,.515);
    }
    start+=length;
  }
  const shelf=bridge?.836:.31;
  s.box(null,0,shelf,1.612,7.416,.308,1.457,bridge?wood:ink,.092);
  o.pieces.forEach((n,i)=>{
    const added=m.tiles.includes(i);
    const g=s.group(null,(i-2)*1.421,shelf+.268,1.557);
    if(added){
      s.box(g,0,-.069,0,1.28,.09,1.063,bridge?0x814b33:0x374c73,.027);
      s.label(g,'↶ '+n,0,.012,0,.924,.46,teal,cream);
    }else piece(g,n,1.286,i,false,false);
    s.tap(g,()=>act('part',i),[added?'Take back':'Place',n,bridge?'meter plank':'power cell',i+1].join(' '));
    if(!added)drag(s,g,(target,p)=>{if(target||p?.z<.44)act('part',i)});
  });
  return t=>{
    if(bridge){trip.position.x=-3.021+6.032*t;trip.position.y=.665+.306*sin(PI*t)+.119*Math.abs(sin(3*PI*t))}
    else trip.position.y=.045+t*t*6;
  };
}
function market(s,o,m,act,change){
  const cashier=s.person(null,.311,0,-2.052,'market',1.45,'wave');
  cashier.rotation.y=-.446;
  s.view(8.45,.62,.808,-.064);
  const counter=s.group(null,0,0,.237);
  s.box(counter,0,.434,0,6.945,.826,3.51,wood,.084);
  s.box(counter,0,.879,0,7.129,.162,3.602,honey,.084);
  for(let j=0;j<9;j++)s.box(counter,(j-4)*.734,.455,1.757,.66,.673,.042,j%2?0x2c9396:0xfff5cc,.025);
  const till=s.group(counter,1.919,.957,-.695);
  s.box(till,0,.131,0,1.79,.267,1.411,aqua,.05);
  s.box(till,0,.368,-.327,1.552,.786,.641,aqua,.161);
  s.box(till,0,.489,.015,1.302,.399,.035,ink,.016);
  s.label(till,m.paying?o.cost+'¢':m.tiles.length+' / '+(o.qty+1),0,.492,.112,1.219,.43,dark,'#b8ffb4');
  const scanner=s.group(counter,1.968,1.018,.809);
  s.box(scanner,0,.044,0,1.755,.158,1.015,ink,.034);
  s.box(scanner,0,.131,0,1.533,.039,.829,0x5d9db9,.016);
  const line=s.box(scanner,0,.168,0,1.45,.022,.044,0xff3124);
  if(!m.paying){
    animate(s,t=>{line.position.z=.355*sin(2*t)});
    s.label(scanner,'Scan',0,.212,.44,1.319,.482,teal,cream);
    s.tap(scanner,()=>s.note('Drag a grocery to the light or tap it to scan.'),'Scanner');
    s.box(counter,-1.191,.987,.029,4.116,.093,2.866,0x244452,.082);
    for(let j=0;j<8;j++)s.box(counter,-2.973+.511*j,1.045,.045,.476,.066,2.69,0x48717a,.026);
    s.note(m.tiles.length+' / '+(o.qty+1)+' scanned'+(o.discount?' · '+o.discount+'¢ coupon':''));
    for(let i=0;i<=o.qty;i++){
      const x=-1.14+(i-o.qty/2)*1.366,product=s.group(counter,x,1.119,.032);
      const scanned=m.tiles.includes(i),tag=i?'Pear '+o.pear+'¢':'Loaf '+o.bread+'¢';
      if(i)fruit(s,product,0,.382,0,.392,true);
      else{
        s.ball(product,0,.334,0,.438,.332,.861,0xdd842e);
        for(let j=-1;j<=1;j++)s.ball(product,0,.619-.044*Math.abs(j),.359*j,.318,.053,.064,0xffd991).rotation.y=.26;
      }
      s.label(product,scanned?'Scanned':tag,0,.17,1.039,1.315,.416,scanned?teal:dark,cream);
      if(scanned){
        if(change?.act==='scan'&&change.i===i)arc(s,product,[1.97,1.305,.824],[x,1.119,.032]);
        continue;
      }
      s.tap(product,()=>act('scan',i),'Scan '+tag);
      drag(s,product,target=>{if(target===scanner)act('scan',i)});
    }
    s.tap(till,()=>act('check'),'Open till');
  }else{
    const total=sum(m.coins),label=o.grade===1?'Pay':'Change';
    s.note('Bill '+o.cost+'¢'+(o.grade===1?'':' · Paid '+o.tender+'¢')+' · '+label+' '+total+'¢');
    s.box(counter,-1.218,.997,.463,4.414,.105,2.073,ink,.104);
    const denominations=[1,5,10,25],colors=[0xe58247,0xbecfd2,0xd6dbd6,brass];
    const payment=s.group(counter,-1.069,1.016,-1.012);
    s.box(payment,0,.025,0,3.956,.099,.84,teal,.028);
    const visible=min(24,m.coins.length);
    for(let i=0;i<visible;i++){
      const n=m.coins[m.coins.length-visible+i],ix=denominations.indexOf(n);
      const place=[(i%8-3.5)*.446,.133+.08*floor(i/8),0];
      const c=s.cyl(payment,...place,.209,.211,.075,colors[ix]);
      if(i===visible-1&&change?.act==='coin')arc(s,c,[(ix-1.5)*1.14,.431,1.6],place);
    }
    s.tap(payment,()=>act('takeCoin'),'Take back a coin');
    for(const [i,n] of denominations.entries()){
      const stack=s.group(counter,-1.214+(i-1.5)*1.075,1.077,.587),r=.389+[.023,.05,0,.098][i];
      for(let j=0;j<4;j++)s.cyl(stack,0,.043+j*.09,0,r,r,.079,colors[i]);
      rim(s,stack,0,.371,0,r-.054,.021,ivory);
      s.label(stack,n+'¢',0,.441,.112,.85,.452,cream,dark);
      s.tap(stack,()=>act('coin',n),'Add '+n+'¢');
      drag(s,stack,target=>{if(target===payment||target===till)act('coin',n)});
    }
    s.label(scanner,label+' '+total+'¢',0,.226,.378,1.884,.487,teal,cream);
    s.tap(till,()=>act('check'),o.grade===1?'Pay the bill':'Return change');
    s.action('Undo coin',()=>act('takeCoin'),false,!m.coins.length);
  }
  return t=>{cashier.rotation.y=-.446+.413*sin(PI*t)};
}


function station(s,o,m,act,change,setAngle){
  s.view(8,.993,.492,0);
  s.note(clockTime(m.minutes)+' · Tap a number to set the '+m.hand+' hand');
  const train=s.group(null,2.778,.117,.23);
  s.box(null,train.position.x,.036,-.04,1.841,.074,5.64,wood,.021);
  for(let j=0;j<10;j++)s.box(null,train.position.x,.123,-2.523+j*.55,1.745,.063,.183,honey);
  for(let d of [-1,1])s.box(null,train.position.x+d*.541,.193,-.04,.084,.141,5.56,ink);
  for(let j=0;j<2;j++){
    const z=-2.17*j;
    for(let d of [-1,1])for(let e of [-1,1]){
      const xpos=d*.53,axle=z+e*.561;
      s.cyl(train,xpos,.39,axle,.258,.254,.141,ink).rotation.z=PI/2;
      s.cyl(train,xpos+d*.079,.391,axle,.142,.141,.034,red).rotation.z=PI/2;
    }
    s.box(train,0,.639,z,1.135,.244,1.978,red,.063);
    if(j){
      s.box(train,0,1.087,z,1.153,.795,1.906,aqua,.043);
      s.box(train,0,1.525,z,1.303,.216,1.995,ivory,.064);
      for(let i=-1;i<=1;i++)s.box(train,0,1.186,z+i*.583,1.171,.386,.409,0x92becc,.018);
    }else{
      s.cyl(train,0,1.028,.272,.477,.455,1.279,0x266368).rotation.x=PI/2;
      s.ring(train,0,1.029,.932,.328,.068,brass);
      s.ball(train,0,1.029,.964,.197,.197,.078,ivory);
      s.box(train,0,1.365,-.645,1.131,1.337,.867,red,.04);
      s.box(train,0,1.693,-.608,1.149,.381,.5,ink);
      s.box(train,0,2.073,-.658,1.218,.145,1.015,ink,.049);
      s.cyl(train,0,1.657,.556,.187,.141,.531,ink);
      s.cyl(train,0,1.927,.556,.23,.23,.109,brass);
    }
  }
  pack(s,train);
  for(let j=0;j<3;j++){
    const puff=s.ball(train,0,1.96,.55,.15,.15,.15,ivory);
    animate(s,t=>{const k=(j/3+t*.55)%1;puff.position.set(-.28*k,1.968+.736*k,.55-k*.493);puff.scale.setScalar(.198*sin(k*PI))});
  }
  s.tap(train,()=>act('check'),'Call the train');
  const dial=s.group(null,-.896,0,0);
  s.cyl(dial,0,.154,0,2.426,2.46,.315,aqua,64);
  rim(s,dial,0,.289,0,2.315,.116,brass);
  s.cyl(dial,0,.302,0,2.246,2.225,.071,ivory,64);
  rim(s,dial,0,.344,0,1.428,.021,honey);
  const atPoint=p=>(Math.atan2(p.x-dial.position.x,-p.z)*180/PI+360)%360;
  function hand(rotation,len,width,c,height){
    const g=s.group(dial,0,height,0);
    g.rotation.y=-rotation;
    s.box(g,0,0,-len*.435,width,.066,len*.989,c,.028);
    s.cyl(g,0,0,-len*.942,.013,width*1.084,.291,c,4).rotation.x=-PI/2;
    return g;
  }
  const hour=hand(m.minutes*turn/720,1.222,.16,aqua,.421);
  const minute=hand(m.minutes*turn/60,1.538,.11,red,.504);
  s.cyl(dial,0,.572,0,.172,.174,.122,brass);
  function choose(g,fn,title){
    s.tap(g,fn,title);
    s.drag(g,(_,p)=>{if(p)setAngle(atPoint(p))},p=>{
      if(p)(m.hand==='hour'?hour:minute).rotation.y=-atPoint(p)*PI/180;
    });
  }
  choose(dial,p=>setAngle(atPoint(p)),'Move the selected hand');
  for(let i=0;i<60;i++){
    const a=i*turn/60;
    s.box(dial,2.096*sin(a),.361,-2.096*cos(a),i%5?.025:.056,.044,i%5?.092:.192,ink).rotation.y=-a;
    if(i%5)continue;
    const n=i/5||12,g=s.group(dial,1.743*sin(a),.475,-1.743*cos(a));
    s.cyl(g,0,-.092,0,.343,.347,.054,ivory,16);
    s.label(g,String(n),0,.037,0,.56,.499,dark,cream);
    choose(g,()=>setAngle(i*6),'Clock '+n);
  }
  for(const key of ['hour','minute']){
    const label=key==='hour'?'Hour':'Minute';
    s.action((m.hand===key?'✓ ':'')+label,()=>act(key));
  }
  s.action('−'+(m.hand==='hour'?'1 h':o.step+' min'),()=>act('backtick'));
  s.action('+'+(m.hand==='hour'?'1 h':o.step+' min'),()=>act('tick'));
  return t=>{train.position.z=.23+1.55*t*t};
}

const scenes={cookie:snackBar,penguin:snackBar,apple:orchard,pizza,array:garden,boxes:dock,shop:market,bridge:building,rocket:building,clock:station};
export function mathStage(s,o,m,act,setAngle,submit,change,message){
  s.theme(themes[o.kind]);
  s.tell(o.prompt);
  const celebrate=scenes[o.kind](s,o,m,act,change,setAngle);
  s.action(submit,()=>act('check'),true);
  s.action('Reset',()=>act('reset'));
  if(message)s.feedback(message);
  return ()=>{
    s.burst(0,1,0);
    s.note(o.explanation);
    let time=0;
    animate(s,(_,dt)=>{time=min(1,time+dt/.45);celebrate(time)});
  };
}
