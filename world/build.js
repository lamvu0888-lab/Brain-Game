import * as T from 'three';

// The same tool works on a garden plot and a dollhouse table. Every piece fits
// one square, so the child can rotate in place without touching its neighbours.
// Older single-piece cells stay unchanged. A tower stores the base just like
// those cells, with successive floors in "above" from bottom to top.
const village=['Cottage','Flower bed','Apple tree','Bakery','Path','Pine','Fence','Birdbath'];
const room=['Sofa','Bed','Plant','Bookcase','Desk','Chair','Puppy bed','Lamp'];
const blocks=['Door','Wall','Window','Arch','Roof','Turret','Battlements'];
const crowns=['Roof','Turret','Battlements'];
function noun(kind){
  if(kind==='Battlements')return 'battlements';
  return (kind==='Arch'?'an ':'a ')+kind.toLowerCase();
}
const storyHeight=.345, maxFloors=3;
const depth=cell=>cell?1+(cell.above?.length||0):0;
const top=cell=>cell?.above?.at(-1)||cell;
function unsupported(kind,base){
  if(!base)return crowns.includes(kind)?'Build a floor below it first.':'';
  if(!blocks.includes(kind)||!blocks.includes(base.kind))return 'That square is full. Try an empty square.';
  if(crowns.includes(top(base).kind))return 'Take off the top before adding another floor.';
  if(kind==='Door')return 'Doors need a clear ground square.';
  if(depth(base)>=maxFloors&&!crowns.includes(kind))return 'Three floors! Try a roof, turret or battlements.';
  return '';
}
function extend(cell,piece){
  return {...cell,above:[...(cell.above||[]),{kind:piece.kind,turn:piece.turn}]};
}
function peel(cell){
  if(!cell.above?.length)return null;
  const {above,...base}=cell;
  return above.length===1?base:{...base,above:above.slice(0,-1)};
}
function plan(home){
  return home
    ?{key:'roomPieces',kinds:room,rows:2,x:0,z:-1.5,y:.91,width:.77}
    :{key:'villagePieces',kinds:village,rows:3,x:-12,z:9.5,y:.02,width:2.1};
}
function slotAt(p,board){
  if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))return -1;
  const i=Math.floor(2+(p.x-board.x)/board.width);
  const j=Math.floor(board.rows*.5+(p.z-board.z)/board.width);
  return i<0||j<0||i>=4||j>=board.rows?-1:i+j*4;
}
function center(board,slot){
  return new T.Vector3(board.x+(slot%4-1.5)*board.width,board.y,board.z+(Math.floor(slot/4)-(board.rows-1)*.5)*board.width);
}
function clean(state,board){
  const used=new Set();
  const cells=[];
  for(const p of Array.isArray(state[board.key])?state[board.key]:[]){
    if(!p||!Number.isInteger(p.slot)||p.slot<0||p.slot>=4*board.rows||used.has(p.slot))continue;
    const stackable=board.kinds===village&&blocks.includes(p.kind);
    if((!board.kinds.includes(p.kind)&&!stackable)||unsupported(p.kind,null))continue;
    let cell={kind:p.kind,slot:p.slot,turn:(p.turn|0)&3};
    if(stackable&&Array.isArray(p.above)){
      for(const level of p.above.slice(0,maxFloors)){
        if(!blocks.includes(level?.kind)||unsupported(level.kind,cell))break;
        cell=extend(cell,{kind:level.kind,turn:(level.turn|0)&3});
      }
    }
    cells.push(cell);used.add(p.slot);
  }
  return cells;
}

const oak=0xac6745,bark=0x683c2a,gold=0xf7ba42,cream=0xffedc5,indigo=0x426c98,
  green=0x85bc45,mint=0x55ad87,pine=0x247b53,red=0xe04d40,peach=0xff9c73,
  honey=0xe49a4c,pink=0xff8298,blue=0x287d88;
const PI=Math.PI;

// Batch a whole miniature layout by geometry, even when paint colours differ.
function models(board,cells,ghost=0,editing=false){
  const result=new T.Group(),parts=new Map(),tmp=new T.Object3D(),base=new T.Object3D();
  let owner,level;
  function add(shape,c,x,y,z,w,h,d,angle=0){
    tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(0,0,angle);
    tmp.updateMatrix();
    if(!parts.has(shape))parts.set(shape,[]);
    parts.get(shape).push([new T.Matrix4().multiplyMatrices(base.matrix,tmp.matrix),c,owner,level]);
  }
  const box=(...a)=>add('box',...a);
  const egg=(c,x,y,z,w,h=w,d=w)=>add('egg',c,x,y,z,w,h,d);
  const cyl=(c,x,y,z,r,h)=>add('can',c,x,y,z,r,h,r);
  const cone=(c,x,y,z,r,h)=>add('cone',c,x,y,z,r,h,r);
  function legs(y,x=.304,z=.212){
    for(let i of [-x,x])for(let j of [-z,z])box(bark,i,y*.5,j,.057,y,.057);
  }
  const layers=cells.flatMap(p=>[p,...(p.above||[]).map((q,k)=>({...q,slot:p.slot,level:k+1}))]);
  for(const cell of layers){
    owner=cell.slot;
    level=cell.level||0;
    base.position.copy(center(board,cell.slot));base.position.y+=board.width*(level*storyHeight+(ghost ? .105 : .029));
    base.rotation.y=(cell.turn&3)*PI/2;base.scale.setScalar(board.width);base.updateMatrix();
    const shop=cell.kind==='Bakery';
    // One instanced, feathered contact shadow per miniature. It stays on the
    // ground during placement and follows edits even with static sun shadows.
    if(!ghost&&!level&&cell.kind!=='Path')add('shade',0xffffff,0,.002,0,.49,1,.47);
    switch(cell.kind){
    case 'Door':case 'Window':case 'Wall':case 'Arch':{
      const arch=cell.kind==='Arch',wall=cell.kind==='Wall';
      const plaster=wall?0xe4c398:cell.kind==='Window'?0xffdbac:cream;
      const timber=arch||wall?0xa98870:0x90442e;
      if(!arch)box(plaster,0,.163,0,.81,.326,.81);
      for(const s of [-1,1]){
        if(arch){
          box(plaster,.306*s,.161,0,.215,.322,.813);
          box(plaster,.179*s,.26,0,.106,.104,.813,s*.785);
          box(timber,.304*s,.036,0,.257,.072,.844);
        }
        for(const j of [-1,1])box(timber,s*.381,.168,j*.381,.067,.336,.067);
        if(wall){
          for(let row=0;row<3;row++)for(let col=-1;col<2;col++){
            const c=[0xc7a78c,0xc8ac9c,0xdab998][(col+row+level+1)%3];
            box(c,col*.229,.061+.102*row,s*.407,.221,.092,.014);
            box(c,s*.407,.061+.102*row,col*.229,.014,.092,.221);
          }
        }else if(!arch){
          box(timber,0,.036,s*.404,.82,.072,.028);
          box(timber,s*.404,.036,0,.028,.072,.82);
          box(blue,s*.405,.181,0,.022,.177,.232);
          box(cream,s*.421,.181,0,.019,.184,.021);
          box(honey,s*.415,.094,0,.041,.032,.267);
          const x=s*.231;
          box(timber,x,.18,.409,.166,.203,.029);
          box(gold,x,.18,.429,.133,.173,.022);
          box(cream,x,.19,.442,.136,.016,.016);
          box(cream,x,.18,.442,.016,.177,.016);
          box(mint,x,.084,.448,.204,.046,.06);
        }
      }
      if(cell.kind==='Door'){
        box(bark,0,.127,.418,.206,.254,.036);
        box(blue,0,.116,.438,.159,.232,.019);
        box(indigo,0,.027,.446,.175,.029,.035);
        egg(gold,.05,.123,.458,.017);
      }else if(cell.kind==='Window'){
        box(red,0,.149,.415,.139,.218,.042);
        egg(gold,0,.186,.44,.043,.043,.019);
      }
      box(timber,0,.31,0,.85,.037,.85);
      box(arch||wall?0xe3c7a9:honey,0,.334,0,.887,.022,.887);
      break;
    }
    case 'Roof':{
      add('roof',cream,0,0,0,.824,.319,.804);
      for(const s of [-1,1]){
        box(red,.231*s,.158,0,.582,.046,.943,-s*.615);
        for(let i=1;i<6;i++)box(0xc04237,s*i*.079,.356-i*.056,0,.025,.02,.946,-s*.615);
        box(honey,s*.232,.16,.466,.575,.043,.027,-s*.615);
      }
      box(0xcc4137,0,.327,0,.076,.057,.948);
      box(bark,.26,.256,-.16,.108,.274,.128);
      box(cream,.26,.407,-.16,.13,.051,.147);
      egg(blue,0,.123,.412,.071,.071,.021);
      egg(gold,0,.123,.43,.052,.052,.012);
      break;
    }
    case 'Turret':case 'Battlements':
      if(cell.kind==='Turret'){
        cyl(indigo,0,.047,0,.466,.094);
        cone(0x3a79ac,0,.296,0,.465,.433);
        cone(indigo,0,.395,0,.252,.298);
        egg(gold,0,.543,0,.039);
      }else{
        box(0xe4c599,0,.038,0,.926,.076,.926);
        box(0x927968,0,.079,0,.715,.015,.715);
        for(const s of [-1,1])for(let n=-2;n<=2;n++){
          box(cream,.194*n,.14,s*.394,.117,.14,.134);
          if(Math.abs(n)<2)box(cream,s*.394,.14,.194*n,.134,.14,.117);
        }
      }
      {
        const h=cell.kind==='Turret' ? .748 : .498;
        cyl(oak,0,h*.5,0,.016,h);
        egg(gold,0,h,0,.024);
        for(let i=0;i<5;i++)
          box(i%2?red:0xfa6646,.04+.054*i,h-.093+.019*Math.sin(i),.032*Math.sin(i),.06,.148-i*.023,.04);
      }
      break;
    case 'Bakery':case 'Cottage':
      box(shop?0xffc66d:cream,0,.243,0,.578,.486,.572);
      box(0xe0ad76,0,.043,0,.614,.085,.598);
      for(const s of [-1,1]){
        box(bark,s*.275,.249,.289,.031,.498,.027);
        box(blue,s*.178,.242,.296,.122,.155,.018);
        box(gold,s*.178,.24,.309,.089,.122,.015);
        box(cream,s*.178,.24,.32,.012,.129,.018);
        box(green,s*.178,.15,.322,.132,.057,.064);
        if(s===1)add('roof',shop?red:indigo,0,.484,0,.584,.273,.57);
        box(shop?red:indigo,s*.17,.607,0,.472,.062,.716,-s*.747);
        box(shop?peach:blue,s*.17,.607,.358,.469,.059,.032,-s*.747);
        for(let i=1;i<5;i++){
          const q=i*.074;
          box(shop?0xcc3e39:0x37608f,s*q,.807-q*.925,0,.015,.014,.717,-s*.747);
        }
      }
      box(bark,0,.162,.297,.145,.305,.021);
      egg(gold,.04,.15,.317,.017);
      box(0xc77948,-.193,.66,-.125,.096,.27,.107);
      box(cream,-.193,.791,-.125,.13,.046,.15);
      box(cream,0,.784,0,.045,.043,.729);
      if(shop)for(let n=-4;n<=4;n++){
        box(n%2?cream:red,n*.062,.387,.365,.062,.028,.151);
      }
      break;
    case 'Flower bed':
      box(oak,0,.047,0,.761,.095,.624);
      box(bark,0,.102,0,.695,.022,.554);
      for(let a=0;a<4;a++)for(let b=0;b<3;b++){
        const x=(a-1.5)*.166,z=(b-1)*.172,y=.257+.031*((a+b)%3);
        cyl(pine,x,.181,z,.013,.167);
        egg(green,x+.032,.189,z,.056,.034,.034);
        egg([pink,gold,red,cream][(a+2*b)%4],x,y,z,.072);
        egg(cream,x,y+.059,z,.029);
      }
      break;
    case 'Apple tree':
      cyl(bark,0,.239,0,.059,.478);
      egg(green,0,.635,0,.283,.306,.275);
      for(let i=0;i<7;i++){
        const a=2*i*PI/7;
        egg(i%2?0x76aa3b:green,.178*Math.sin(a),.496,.179*Math.cos(a),.167,.195,.162);
        egg(red,.329*Math.sin(a),.496+(i%3)*.045,.329*Math.cos(a),.048);
      }
      break;
    case 'Pine':
      for(const s of [-1,1]){
        cyl(bark,s*.18,.136,s*.13,.054,.271);
        for(let k=0;k<3;k++)
          cone(k===2?0x7fbe6c:k===1?mint:pine,s*.18,.361+k*.182+s*.056,s*.13,.261-k*.043,.406);
      }
      break;
    case 'Path':
      for(let i=0;i<3;i++)for(let j=0;j<4;j++)
        box([0xd0a886,0xe4c6a5,0xcd9776][(i+j)%3],(i-1)*.204,.02,(j-1.5)*.245,.196,.04,.237);
      break;
    case 'Fence':
      for(let j of [-1,1]){
        box(oak,0,.245+j*.113,0,.974,.082,.072);
        box(cream,j*.412,.211,0,.118,.422,.12);
        cone(honey,j*.412,.464,0,.098,.093);
      }
      for(let i=-2;i<=2;i++)box(cream,i*.131,.201,.039,.088,.389,.055);
      break;
    case 'Birdbath':
      cyl(0xbaa28a,0,.05,0,.213,.1);
      cyl(cream,0,.22,0,.069,.277);
      cyl(0xc69774,0,.381,0,.311,.082);
      cyl(0x56cfe4,0,.425,0,.271,.014);
      egg(indigo,.155,.515,.196,.104,.105,.111);
      egg(blue,.13,.611,.236,.087);
      egg(gold,.095,.598,.322,.043,.027,.029);
      egg(bark,.161,.628,.301,.012);
      break;
    case 'Sofa':
      legs(.142);box(blue,0,.172,0,.711,.121,.418);
      box(mint,0,.335,-.176,.746,.391,.118);
      for(const s of [-1,1]){
        box(mint,s*.359,.267,0,.102,.245,.445);
        box(0x71cdba,s*.152,.243,.018,.294,.091,.333);
        box(s>0?gold:cream,s*.161,.352,-.06,.145,.141,.086,s*.141);
      }
      break;
    case 'Bed':
      legs(.156,.218,.358);
      box(oak,0,.133,0,.527,.113,.745);
      box(cream,0,.229,0,.515,.129,.729);
      box(0xef8682,0,.279,.114,.53,.085,.521);
      for(const s of [-1,1]){
        box(oak,0,.248,s*.389,.562,s>0 ? .215 : .402,.061);
        box(gold,0,.263,s*.414,.491,.04,.029);
      }
      egg(cream,0,.321,-.224,.199,.079,.091);
      break;
    case 'Plant':
      cyl(0xd66a48,0,.117,0,.158,.234);cyl(honey,0,.233,0,.184,.066);
      for(let n=-1;n<2;n++){
        cyl(pine,n*.074,.385,n*.041,.017,.299);
        egg(n?green:mint,n*.133,.529,n*.078,.12,n ? .132 : .257,.131);
        egg(pink,n*.133,n ? .669 : .781,n*.078,.059);
      }
      break;
    case 'Bookcase':
      box(oak,0,.372,-.083,.648,.73,.041);
      for(let i=0;i<4;i++){
        box(honey,0,.055+i*.231,0,.686,.045,.271);
        if(i===3)continue;
        for(let n=-3;n<=3;n++){
          const h=.152+.039*Math.cos(n+i);
          box([red,indigo,green,cream,blue][(n+3+i)%5],n*.081,.077+i*.231+h*.5,.036,.075,h,.151);
        }
      }
      for(let s of [-1,1])box(oak,.318*s,.384,0,.046,.751,.252);
      break;
    case 'Desk':
      legs(.378);box(honey,0,.394,0,.761,.076,.54);
      box(blue,-.153,.458,.049,.236,.052,.221);
      box(cream,-.153,.483,.049,.203,.017,.188);
      cyl(red,.245,.491,-.094,.059,.139);
      for(let i=-1;i<=1;i++)
        cyl([blue,gold,pink][i+1],.245+i*.024,.586,-.094,.011,.165);
      break;
    case 'Chair':
      legs(.279,.158,.131);box(honey,0,.291,0,.421,.055,.365);
      box(blue,0,.337,0,.324,.062,.297);
      for(let s of [-1,1])box(oak,s*.158,.491,-.15,.048,.394,.044);
      box(honey,0,.641,-.147,.422,.153,.047);
      break;
    case 'Puppy bed':
      egg(indigo,0,.101,0,.381,.127,.316);
      egg(cream,0,.159,0,.31,.089,.241);
      for(let s of [-1,1])egg(red,s*.151,.23,0,.082,.079,.081);
      box(peach,0,.238,0,.284,.044,.069);break;
    case 'Lamp':
      cyl(oak,0,.039,0,.183,.078);cyl(gold,0,.357,0,.029,.661);
      egg(cream,0,.651,0,.204,.175,.209);
      cone(honey,0,.808,0,.242,.198);
      break;
    }
  }
  if(!parts.size)return result;
  const material=new T.MeshStandardMaterial({roughness:.71,transparent:!!ghost,opacity:ghost ? .63 : 1});
  for(const [shape,items] of parts){
    const shade=shape==='shade';
    const geo=shade?new T.CircleGeometry(1,18).rotateX(-PI/2):
      shape==='box'?new T.BoxGeometry():shape==='can'?new T.CylinderGeometry(1,1,1,10):
      shape==='cone'?new T.ConeGeometry(1,1,9):shape==='roof'?new T.CylinderGeometry(1,1,1,3):new T.SphereGeometry(1,8,6);
    let paint=material;
    if(shade){
      const colors=new Float32Array(geo.attributes.position.count*4);
      colors[3]=.44;
      geo.setAttribute('color',new T.BufferAttribute(colors,4));
      paint=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false});
    }
    if(shape==='roof'){
      geo.rotateX(-PI/2);geo.scale(1/Math.sqrt(3),2/3,1);geo.translate(0,1/3,0);
    }
    const inst=new T.InstancedMesh(geo,paint,items.length);
    inst.castShadow=!editing&&!ghost&&!shade;inst.receiveShadow=!shade;
    inst.userData.shade=shade;
    items.forEach(([transform,c],i)=>{
      inst.setMatrixAt(i,transform);inst.setColorAt(i,new T.Color(ghost||c));
    });
    inst.userData.owners=items.map(item=>item[2]);
    inst.userData.levels=items.map(item=>item[3]);
    inst.userData.height=items.map(item=>item[0].elements[13]);
    result.add(inst);
  }
  return result;
}


function free(group){
  if(!group)return;
  const mats=new Set(),geos=new Set();
  group.traverse(o=>{
    if(o.isInstancedMesh)o.dispose();
    if(o.geometry)geos.add(o.geometry);
    if(o.material)mats.add(o.material);
  });
  mats.forEach(m=>m.dispose());geos.forEach(g=>g.dispose());
  group.removeFromParent();group.clear();
}

export function display(state,home=false){
  const b=plan(home);
  const pieces=models(b,clean(state,b));
  pieces.position.y=-b.width*.029;
  pieces.userData.action=home?'play:home':'build';
  return pieces;
}

export function construction(api){
  const board=plan(api.home),root=new T.Group(),state=api.state,history=[];
  let cells=clean(state,board),selected=-1,index=0,turn=0,dragging=false,previewSlot=-1;
  let pieces,ghost,from=-1,animatedSlot=-1,elapsed=0,brush=null;
  const size=board.width;
  const mat=new T.MeshStandardMaterial({roughness:.82});
  const floor=new T.InstancedMesh(new T.BoxGeometry(size*.968,.041*size,size*.968),mat,board.rows*4);
  floor.receiveShadow=true;root.add(floor);
  const grid=Array.from({length:floor.count},(_,slot)=>center(board,slot));
  grid.forEach((p,i)=>floor.setMatrixAt(i,new T.Matrix4().makeTranslation(p.x,p.y+.007*size,p.z)));
  function occupied(slot){return cells.find(o=>o.slot===slot)}
  function paint(){
    for(let i=0;i<floor.count;i++){
      const light=(i+Math.floor(i/4))%2;
      const tone=api.home?light?0xffdeb2:0xefbe93:light?0xbada87:0xabce78;
      const next=top(occupied(from))?.kind||brush||board.kinds[index];
      const invalid=from!==i&&unsupported(next,occupied(i));
      const color=i===previewSlot?invalid?0xf6796b:0x72ffe6:i===selected?0xffc143:tone;
      floor.setColorAt(i,new T.Color(color));
    }
    floor.instanceColor.needsUpdate=true;
  }
  function draw(){
    free(pieces);pieces=models(board,cells,0,true);root.add(pieces);
    paint();
  }
  function cancel(){
    free(ghost);ghost=null;from=previewSlot=-1;dragging=false;
    paint();
  }
  function hint(){
    api.notify(api.home?'Tap Pieces to choose furniture. Tap a free square to place it.':
      'Try Blocks. Put a Door on the ground, a Window on top, then add a Roof.');
  }
  function keep(next,choice,animate=true){
    history.push(cells);if(history.length>32)history.shift();
    cells=next;selected=choice;
    if(animate&&selected>=0&&!api.reduced){
      animatedSlot=choice;elapsed=0;
    }else animatedSlot=-1;
    state[board.key]=cells;
    api.save();draw();controls();
    api.sound('build');
  }
  function choose(kind){
    cancel();selected=-1;turn=0;
    brush=blocks.includes(kind)?kind:null;
    if(!brush)index=board.kinds.indexOf(kind);
    paint();controls();api.sound('tap');
    api.notify(crowns.includes(kind)?'Tap a tower to add '+noun(kind)+'.':
      brush&&kind!=='Door'?'Tap an empty tile or stack '+noun(kind)+' on a floor.':
      'Tap a free square to place your '+kind.toLowerCase()+'.');
  }
  function cycle(){
    if(selected<0){choose(board.kinds[(index+1)%board.kinds.length]);return}
    choose(board.kinds[index]);
  }
  function rotate(){
    cancel();const sel=occupied(selected);
    if(sel){
      const rotated={...top(sel),turn:(top(sel).turn+1)%4};
      keep(cells.map(p=>p===sel?(sel.above?extend(peel(sel),rotated):rotated):p),selected,false);
    }else{
      turn=(turn+1)%4;
      api.sound('tap');api.notify('Facing '+['front','right','back','left'][turn]+'.');
    }
  }
  function undo(){
    cancel();if(!history.length){api.notify('No changes to undo yet.');return}
    selected=-1;animatedSlot=-1;cells=history.pop();
    state[board.key]=cells;api.save();draw();controls();api.sound('tap');
  }
  function remove(){
    cancel();const sel=occupied(selected);
    if(!sel)return;
    const rest=peel(sel);
    keep(cells.map(p=>p===sel?rest:p).filter(Boolean),rest?selected:-1,false);
    if(rest)api.notify(top(rest).kind+' is now on top.');
  }
  const b=(label,run,active=false)=>({label,run,active});
  function palette(list){
    cancel();
    api.buttons([...list.map(kind=>b(kind,()=>choose(kind),kind===(brush||board.kinds[index]))),b('Back',controls)]);
  }
  function edit(){
    cancel();brush=null;turn=0;controls();
    api.notify(selected<0?'Tap a piece to select it.':'Tap a tile to move the top piece or choose Remove.');
  }
  function controls(){
    const choices=[];
    if(!api.home)choices.push(b('Blocks',()=>palette(blocks),!!brush));
    if(brush){
      choices.push(b(brush+' ›',()=>choose(blocks[(blocks.indexOf(brush)+1)%blocks.length])),b('Edit',edit));
    }else{
      if(selected<0)choices.push(b('Pieces',()=>palette(board.kinds)));
      choices.push(b(selected>=0?'New piece':board.kinds[index]+' ›',cycle));
    }
    choices.push(b('Rotate',rotate),b('Undo',undo));
    if(selected>=0&&!brush)choices.push(b('Remove',remove));
    choices.push(b('Done',()=>{cancel();api.exit()}));
    api.buttons(choices);
  }
  function place(slot,source){
    const old=occupied(source),spot=occupied(slot);
    if(spot&&spot===old){selected=slot;paint();controls();return}
    const part=top(old)||{kind:brush||board.kinds[index],turn};
    const reason=slot<0?'Choose a square on the grid.':unsupported(part.kind,spot);
    if(reason){
      api.notify(reason);api.sound('retry');return;
    }
    const stack=spot?extend(spot,part):{kind:part.kind,turn:part.turn,slot};
    const next=cells.map(p=>p===old?peel(p):p===spot?stack:p).filter(Boolean);
    if(!spot)next.push(stack);
    if(old||crowns.includes(part.kind))brush=null;
    else if(part.kind==='Door')brush='Window';
    keep(next,slot);
    if(brush){
      const n=depth(stack);
      api.notify(n===maxFloors?'Three floors! Choose Blocks to add a roof.':
        n+' '+(n===1?'floor':'floors')+'! Tap again for another '+brush.toLowerCase()+' or choose Blocks.');
    }else if(crowns.includes(part.kind)){
      const floors=depth(stack)-1;
      api.notify('Tower complete! '+floors+' '+(floors===1?'floor':'floors')+' and '+noun(part.kind)+'.');
    }else api.notify(part.kind+' '+(old?'moved':'placed')+'! Rotate it, move it or add another piece.');
    if(!old&&cells.length===1&&!spot)api.complete();
  }
  function tap(p){
    cancel();const slot=slotAt(p,board);
    if(slot<0){selected=-1;paint();controls();hint();return}
    if(brush){place(slot,-1);return}
    const target=occupied(slot),sel=occupied(selected);
    if(target){
      if(sel&&sel!==target&&blocks.includes(top(sel).kind)&&!unsupported(top(sel).kind,target)){
        place(slot,selected);return;
      }
      selected=selected===slot?-1:slot;
      if(selected!==-1){
        if(board.kinds.includes(target.kind))index=board.kinds.indexOf(target.kind);
        api.notify(top(target).kind+' selected. Tap a tile to move it.');
      }
      api.sound('tap');paint();controls();return;
    }
    place(slot,selected);
  }
  function drag(p,origin){
    if(!dragging){
      const start=slotAt(origin||p,board);
      from=occupied(start)?start:brush?-1:selected;dragging=true;
    }
    const slot=slotAt(p,board);
    if(slot===previewSlot)return;
    previewSlot=slot;free(ghost);ghost=null;paint();
    if(slot<0)return;
    const part=top(occupied(from))||{kind:brush||board.kinds[index],turn};
    const target=occupied(slot),blocked=from!==slot&&unsupported(part.kind,target);
    const level=Math.max(0,depth(target)-(slot===from?1:0));
    ghost=models(board,[{...part,level,slot}],blocked?0xff716d:0x3debc7);
    root.add(ghost);
  }
  function drop(p){
    const source=dragging?from:brush?-1:selected;
    cancel();place(slotAt(p,board),source);
  }
  // The top of a three-storey tower can project over a neighbouring tile.
  // Pick its actual mesh, ignoring previews and the soft ground shadow.
  function pick(ray){
    root.updateMatrixWorld(true);
    for(const h of ray.intersectObjects(pieces.children,false)){
      if(!h.object.userData.shade)return grid[h.object.userData.owners[h.instanceId]].clone();
    }
    return null;
  }
  // An optional short bounce, limited to the piece just changed.
  function update(dt){
    if(animatedSlot<0||!(dt>0))return;
    elapsed+=dt;const t=Math.min(1,elapsed/.32);
    const dy=Math.sin(t*PI)*.062*size;
    const level=depth(occupied(animatedSlot))-1;
    for(const inst of pieces.children){
      if(inst.userData.shade)continue;
      const {owners,height}=inst.userData;
      for(let i=0;i<inst.count;i++){
        if(owners[i]===animatedSlot&&inst.userData.levels[i]===level)inst.instanceMatrix.array[i*16+13]=height[i]+dy;
      }
      inst.instanceMatrix.needsUpdate=true;
    }
    if(t===1)animatedSlot=-1;
  }
  draw();controls();
  return {root,pick,tap,drag,drop,cancel,update,hint,dispose:()=>free(root)};
}
