// Hand-built teaching objects shared between Mallow, the nature trail, the
// stories and the puzzles. Every model fits roughly in a one-metre cube.
import {bookTitles} from './reading-data.js';
const ink=0x28334b, cream=0xffefbf, gold=0xffb52c, red=0xf54646, mint=0x27ac90, wood=0x96503a, sky=0x5bc4dc, sea=0x206c84;
const {PI,sin,cos,min,max}=Math;
function gem(s,p,points,color,depth=.08){
  const outline=new s.T.Shape(points.map(([x,y])=>new s.T.Vector2(x,y)));
  const o=new s.T.Mesh(new s.T.ExtrudeGeometry(outline,{depth,bevelThickness:.012,bevelSize:.012,bevelSegments:2}),new s.T.MeshStandardMaterial({color,roughness:.34}));
  o.castShadow=true;p.add(o);return o;
}
function eye(s,p,x,y,z,r){
  s.ball(p,x,y,z,r,r*1.23,r*.67,0x261e39);
  s.ball(p,x-r*.3,y+r*.44,z+r*.56,r*.32,r*.35,r*.2,0xffffff);
}
function dragon(s,p,x,y,z,scale=1,adult=false){
  const g=s.group(p,x,y,z),body=adult?0xe74336:0x48b696;
  g.scale.setScalar(scale);
  s.ball(g,0,.42,0,.4,.45,.4,body);
  s.ball(g,0,.4,.17,.33,.38,.3,cream);
  for(let j=0;j<7;j++)s.ball(g,.26+.095*j,.18+.008*j*j,-.08,.2-j*.021,.18-j*.019,.16-j*.019,j===6?gold:body);
  const head=s.group(g,0,.94,.12);
  s.ball(head,0,0,0,.55,.44,.46,body);
  s.ball(head,0,-.14,.32,.37,.21,.24,cream);
  for(const d of [-1,1]){
    s.ball(g,.265*d,.105,.27,.18,.14,.2,body);
    s.cyl(head,.3*d,.375,-.06,.018,.13,.265,gold).rotation.z=-d*.42;
    eye(s,head,d*.25,.069,.416,.073);
    s.ball(head,.103*d,-.09,.544,.03,.021,.017,wood);
    s.ball(head,.386*d,-.085,.328,.08,.044,.021,0xf98c7e);
    const wing=s.group(g,d*.25,.56,-.19);
    wing.scale.x=d;
    gem(s,wing,[[0,.04],[.41,.57],[.76,.68],[.59,.32],[.72,.31],[.46,.04],[.53,.01],[.17,-.22]],adult?red:0x287f78);
    s.rod(wing,.05,.05,.06,.43,.55,.06,.033,gold);
    if(!s.reduced)s.tick(t=>wing.rotation.x=.6*sin(t*(adult?7:3)));
  }
  if(!s.reduced)s.tick(t=>{head.position.y=.94+.035*cos(t*2.5);head.rotation.z=.09*sin(t*1.5)});
  return g;
}
function model(s,p,name,x,y,z,scale=1) {
  const g=s.group(p,x,y,z);
  g.scale.setScalar(scale);
  const ball=(...a)=>s.ball(g,...a),box=(...a)=>s.box(g,...a),rod=(...a)=>s.rod(g,...a);
  switch(name){
    case 'sun':
    case 'star':{
      const sun=name==='sun',n=sun?24:10;
      gem(s,g,Array.from({length:n},(_,i)=>{const r=i%2?(sun?.33:.25):.49;return [r*sin(i*2*PI/n),r*cos(i*2*PI/n)]}),gold,.13);
      if(sun)ball(0,0,.09,.33,.33,.18,0xffdf54);
      break;
    }
    case 'moon':{
      const pts=[];
      for(let j=0;j<=24;j++){const a=.94+4.4*j/24;pts.push([cos(a)*.46,sin(a)*.46])}
      for(let j=1;j<20;j++){const a=4.715-j*PI/20;pts.push([.27+.405*cos(a),.373*sin(a)])}
      gem(s,g,pts,0xf8d979,.13);break;
    }
    case 'apple':
      for(const k of [-1,1])ball(.147*k,-.067,0,.29,.365,.332,red);
      rod(0,.21,0,.09,.455,0,.043,wood);ball(.18,.37,0,.185,.07,.082,0x88c837).rotation.z=.5;break;
    case 'shell':
      for(let i=-3;i<=3;i++)ball(i*.117,.023-.021*i*i,.13-.02*i*i,.123,.415-.037*Math.abs(i),.13,i%2?0xf68b60:0xffcab0).rotation.z=-i*.235;
      ball(0,-.355,.14,.23,.095,.065,0xffdbad);break;
    case 'feather':
      for(let i=0;i<9;i++){
        const r=.053+.113*sin(i*PI/9);
        for(const d of [-1,1])ball(.47*r*d,.075*i-.292,0,r,.065,.05,d<0?red:0xfa7049).rotation.z=d*.87;
      }
      rod(0,-.56,.05,0,.37,.05,.024,cream);g.rotation.z=-.62;break;
    case 'sprout':
    case 'leaf':
      if(name==='leaf'){
        ball(0,0,0,.27,.475,.108,0x74b733).rotation.z=-.72;
        rod(-.37,-.42,.126,.23,.26,.126,.023,0xd4e77d);
        for(let j=-1;j<2;j++)for(const d of [-1,1])rod(.12*j,.14*j,.112,.12*j+.079+.133*d,.14*j+.093-.133*d,.097,.012,cream);
      }else{
        s.cyl(g,0,-.315,0,.31,.23,.31,0xe67849);rod(0,-.17,0,0,.39,0,.037,0x459655);
        for(const d of [-1,1])ball(.208*d,.13+.109*d,0,.27,.13,.14,0x85c63f).rotation.z=d*.49;
      }break;
    case 'cup':
      s.cyl(g,-.056,-.025,0,.34,.265,.651,0x2db5bb);s.cyl(g,-.056,.301,0,.295,.295,.01,sea);
      s.ring(g,-.056,.309,0,.33,.028,cream).rotation.x=PI/2;s.ring(g,.303,0,0,.175,.062,0x2db5bb);break;
    case 'lantern':
      s.ring(g,0,.345,0,.128,.029,ink);
      s.cyl(g,0,.234,0,.132,.357,.19,sea,8);
      s.cyl(g,0,-.095,0,.236,.209,.48,0xffd558,8);
      s.cyl(g,0,-.347,0,.29,.29,.109,ink,8);
      for(const d of [-1,1])rod(.208*d,-.35,.127,.244*d,.167,.127,.036,sea);break;
    case 'compass':{
      s.ring(g,0,.415,0,.085,.034,wood);s.ring(g,0,0,0,.408,.063,gold);
      s.cyl(g,0,0,0,.392,.392,.09,cream).rotation.x=PI/2;
      for(let i=0;i<12;i++){const a=i*PI/6;rod(.33*sin(a),.33*cos(a),.061,.365*sin(a),.365*cos(a),.061,.018,wood)}
      for(const d of [-1,1])gem(s,g,[[-.095,0],[.095,0],[0,.307*d]],d>0?red:sea,.083).rotation.z=-.46;
      ball(0,0,.108,.063,.063,.052,ink);break;
    }
    case 'anchor':
      s.ring(g,0,.369,0,.101,.039,sea);rod(0,.295,0,0,-.379,0,.069,sea);rod(-.252,.168,0,.252,.168,0,.054,sea);
      for(const d of [-1,1]){rod(0,-.387,0,.334*d,-.216,0,.076,sea);gem(s,g,[[.181*d,-.175],[.437*d,-.038],[.387*d,-.311]],sea)}
      break;
    case 'brush':
      s.cyl(g,0,-.235,0,.072,.049,.689,0xeb7d3b);
      s.cyl(g,0,.119,0,.16,.088,.211,sea);
      for(let i=-2;i<3;i++)ball(.061*i,.33,0,.049,.214,.089,0x843825);
      ball(0,.48,0,.171,.095,.097,mint);g.rotation.z=-.68;break;
    case 'planet':
      ball(0,0,0,.32,.32,.32,0xf88250);
      s.ring(g,0,0,0,.45,.045,gold).rotation.x=1.23;g.rotation.z=.42;break;
    case 'satellite':
      box(0,0,0,.34,.425,.31,cream,.036);
      for(const d of [-1,1]){
        box(.39*d,0,0,.393,.325,.05,0x2c6fcf);
        for(let j=-1;j<=1;j++)box(.39*d+.139*j,0,.034,.014,.309,.01,cream);
      }
      s.cyl(g,0,.255,0,.25,.095,.135,gold);rod(0,.248,0,0,.405,0,.026,ink);ball(0,.412,0,.041,.045,.041,red);g.rotation.z=.47;break;
    case 'telescope':
      for(const d of [-1,1])rod(.314*d,-.477,0,0,.09,0,.034,wood);
      rod(-.449,-.048,.01,.34,.28,.01,.097,ink);rod(-.203,.059,0,.351,.29,0,.167,gold);rod(.32,.28,0,.41,.307,0,.189,sea);break;
    case 'bridge':
      for(const d of [-1,1])box(.371*d,-.152,0,.183,.312,.42,wood,.04);
      for(let j=-3;j<=3;j++)box(.151*j,.129-.012*j*j,0,.161,.133,.473,0xdf8c4e,.014).rotation.z=-j*.14;
      for(let j=-2;j<=2;j++)box(.194*j,.28-.02*j*j,.17,.036,.232,.04,ink);
      rod(-.42,.377,.17,.42,.377,.17,.029,wood);box(0,-.313,0,1,.099,.544,sky,.045);break;
    case 'fish':
      ball(-.089,0,0,.364,.284,.195,sky);
      gem(s,g,[[.164,0],[.451,.258],[.451,-.258]],sea);eye(s,g,-.24,.054,.166,.041);
      ball(-.013,-.052,.161,.128,.072,.035,gold);break;
    case 'crab':
      ball(0,-.028,0,.342,.25,.23,red);
      for(const d of [-1,1]){
        eye(s,g,.142*d,.092,.187,.052);
        rod(.29*d,-.069,0,.46*d,.176,0,.034,red);
        ball(.456*d,.174,0,.115,.12,.1,0xff7249);
        for(let j=0;j<3;j++)rod(.157*d,-.105,0,(.24+j*.095)*d,-.334+j*.055,0,.035,red);
      }break;
    case 'rock':
      s.cyl(g,0,-.03,0,.257,.491,.651,0x786b77,7).rotation.z=.12;ball(.27,-.225,.14,.207,.164,.2,0xa2908a);break;
    case 'dragon':dragon(s,g,0,-.51,0,.692);break;
    case 'rover':
      box(0,0,0,.734,.392,.562,cream,.073);box(0,.093,.28,.5,.188,.099,sea,.049);
      rod(-.247,.178,0,-.309,.406,0,.019,ink);ball(-.309,.4,0,.06,.06,.06,red);
      for(const d of [-1,1]){
        eye(s,g,d*.125,.1,.336,.049);
        for(const a of [-1,1]){
          s.cyl(g,.363*d,-.184,.184*a,.159,.159,.145,ink,12).rotation.z=PI/2;
          s.cyl(g,.443*d,-.184,.184*a,.08,.08,.028,gold).rotation.z=PI/2;
        }
      }break;
  }
  return g;
}


// A command is an existing data-rd key. The original controls stay available
// for the illustrated view, and their disabled state applies to both views.
export function readingStage(s,data){
  const {id,root,choose}=data;
  const button=k=>root.querySelector('[data-rd="'+k+'"]');
  const name=k=>button(k)?.getAttribute('aria-label')||button(k)?.textContent.trim();
  const act=(k,primary=false,text)=>{
    const b=button(k);
    if(b)s.action(text||b.textContent.trim(),()=>choose(k),primary,b.disabled);
  };
  const use=(o,k,text,drag=false)=>{
    if(!button(k)||button(k).disabled)return;
    s.tap(o,()=>choose(k),text||name(k));
    if(!drag)return;
    const pos=o.position.clone();
    s.drag(o,(target,point)=>{
      o.position.copy(pos);
      if(typeof drag==='function')drag(target,point);
      else choose(k);
    },p=>o.position.set(p.x,.47,p.z));
  };
  const x={...data,button,act,use,name};
  let extra;
  const task=root.querySelector('.rd-task');
  if(task)s.tell(task.textContent);
  if(id==='word'||id==='sentence')workshop(s,x);
  else if(id==='story'||id==='nonfiction')extra=book(s,x);
  else if(id==='robot')extra=rover(s,x);
  else if(id==='memory')memory(s,x);
  else if(id==='hunt')trail(s,x);
  else if(id==='pattern')lanterns(s,x);
  else if(id==='difference')spot(s,x);
  else if(id==='shape')windowPlan(s,x);
  else if(id==='vocab')desk(s,x);
  return {announce:text=>s.note(text),...extra};
}

function mallow(s,x,y,z){
  const m=s.group(null,x,y,z);
  const fur=0x86c749;
  s.blob(null,x,z,.98);
  const b=s.group(m,0,.88,0);
  s.ball(b,0,0,0,1,.882,.72,fur);
  s.ball(b,0,-.182,.59,.473,.26,.14,0x461a36);
  s.ball(b,0,-.274,.701,.287,.099,.048,0xf26670);
  for(const d of [-1,1]){
    s.ball(m,.441*d,.13,.21,.383,.176,.345,0x449f6c);
    s.ball(b,.382*d,.25,.573,.204,.242,.121,0xffffff);
    eye(s,b,.353*d,.228,.689,.096);
    s.ball(b,.623*d,-.008,.549,.122,.066,.03,0xffa87b);
    s.cyl(b,.644*d,.687,0,.029,.187,.541,cream).rotation.z=-d*.37;
    s.cyl(b,.249*d,-.039,.699,.078,.017,.142,cream);
    const arm=s.group(b,.787*d,-.194,0);
    s.ball(arm,.222*d,.054,.08,.212,.325,.257,0x58af5c).rotation.z=-d*.62;
    if(!s.reduced)s.tick(t=>arm.rotation.z=d*(.27+.64*sin(t*2.9)));
  }
  if(!s.reduced)s.tick(t=>b.scale.y=1+.045*sin(t*2.9));
  return m;
}

function wheels(s,g,w){
  for(const side of [-1,1])for(const dir of [-1,1]){
    const x=w*.283*side;
    s.cyl(g,x,.158,.24*dir,.155,.155,.137,ink,16).rotation.x=PI/2;
    s.cyl(g,x,.158,.322*dir,.088,.088,.049,red,12).rotation.x=PI/2;
    s.ball(g,x,.158,.361*dir,.03,.03,.011,cream);
  }
}
function engine(s,x,z){
  const g=s.group(null,x,0,z);
  wheels(s,g,1.53);
  s.box(g,0,.365,0,1.72,.179,.697,red,.059);
  s.cyl(g,-.296,.689,0,.276,.276,.966,sea).rotation.z=PI/2;
  s.cyl(g,-.808,.689,0,.278,.278,.112,gold).rotation.z=PI/2;
  s.box(g,.431,.712,0,.591,.57,.688,mint,.045);
  s.box(g,.431,.981,0,.404,.432,.619,0x90dbed,.038);
  s.box(g,.431,1.223,0,.773,.125,.76,0x812e44,.045);
  s.cyl(g,-.521,1.052,0,.129,.109,.3,ink);
  s.cyl(g,-.521,1.232,0,.195,.142,.123,red);
  s.cyl(g,-.082,.949,0,.09,.089,.266,gold);
  if(!s.reduced)for(let j=0;j<3;j++){
    const puff=s.ball(g,-.52,1.4,0,.22,.17,.21,0xf7efd9);
    s.tick(t=>{
      const k=(t*.51+j/3)%1;puff.position.set(-.52+.91*k,1.27+.94*k,0);
      puff.scale.setScalar(.175*sin(PI*k));
    });
  }
  return g;
}
function workshop(s,{state,bank,word,isSentence:train,act,use,choose,last}){
  s.theme(train?'station':'library');s.view(8,.65,.66);
  const n=bank.length,filled=state.used;
  const cols=train?min(3,n):min(5,n),many=train&&n>6;
  const slot=(i)=>{
    const row=Math.floor(i/cols),across=min(cols,n-row*cols),step=min(6.4/cols,train?2.12:1.3);
    return [(i%cols-(across-1)/2)*step,(many?1.165:train?1.463:1.229)*(row-Math.floor((n-1)/cols)/2)+(many?1.049:1.325)];
  };
  const drop=train?engine(s,-2.306,-1.66):mallow(s,-1.55,0,-1.87);
  if(train){
    for(const z of [-1.42,-1.9])s.box(null,0,.082,z,7.1,.073,.073,ink);
    for(let j=-9;j<=9;j++)s.box(null,j*.376,.041,-1.66,.207,.074,1.032,wood,.025);
    s.person(null,2.84,0,-2.44,'pier',.89,'wave');
  }else{
    s.cyl(null,1.45,.194,-1.8,.796,.842,.343,sea);
    s.cyl(null,1.45,.408,-1.8,.85,.85,.097,gold);
    const item=model(s,null,word,1.45,1.325,-1.8,1.408);
    if(!s.reduced)s.tick(t=>{item.rotation.y=.33*sin(t);item.position.y=1.299+.069*sin(t*2)});
    use(item,'listen');
  }
  use(drop,filled.length===n?'check':'listen');
  const pitch=train?min(4.591/n,1.402):min(6.643/n,1.034);
  for(let i=0;i<n;i++){
    const x=train?-1.362+pitch*(i+.5):pitch*(i-(n-1)/2),z=train?-1.66:-.239;
    const g=s.group(null,x,0,z),text=bank[filled[i]]?.s;
    s.box(g,0,train?.34:.168,0,pitch*.928,.3,.536,text?mint:0x866355,.075);
    if(train)wheels(s,g,pitch);
    if(i===filled.length-1)use(g,'undo');
    if(text){
      if(!train)s.label(g,text,0,.398,.12,pitch*.851,.477,'#fff9dd','#123442');
      if(last==='t'+filled[i]&&!s.reduced){
        const [sx,sz]=slot(filled[i]);
        s.tick(t=>{const p=min(1,t*3.62);g.position.set(x+(sx-x)*(1-p),.71*sin(PI*p),z+(sz-z)*(1-p))});
      }
    }else if(i===filled.length)s.cyl(g,0,train?.498:.323,0,.133,.133,.038,gold);
  }
  if(train){
    // Keep long connected sentences readable at phone size.
    s.note(filled.map(i=>bank[i].s).join(' ')||'Tap a word car to couple it to the engine.');
    for(let i=0;i<filled.length;i++){
      const x=-1.362+pitch*(i+.5);
      s.box(null,x,.605,-1.66,pitch*.787,.276,.46,i%2?gold:0xf78055,.059);
      s.label(null,String(i+1),x,.71,-1.448,.399,.339,'#fff4cf','#263544');
    }
  }else s.note('Tap or drag letters to Mallow.');
  bank.forEach(({s:text},i)=>{
    const [x,z]=slot(i);
    if(filled.includes(i))return;
    const g=s.group(null,x,0,z);
    const w=train?1.982:1.068;
    s.blob(null,x,z,w*.413);
    if(train)wheels(s,g,w*.71);
    s.box(g,0,train?.39:.273,0,w,.428,train?.583:.815,i%2?0xd68445:0xb65459,.087);
    s.label(g,text,0,train?.616:.569,.12,w*.951,train?.501:.707,'#fff2cb','#21324a');
    use(g,'t'+i,null,true);
  });
  s.listen(()=>choose('listen'));act('listen');act('undo');act('check',true);
}

function rover(s,{board:b,state,at,head,running,act,use}){
  s.theme('mars');s.view(8.28,1.012,.333);
  const n=b.size,size=4.87/n;
  const x=i=>(i%n-(n-1)*.5)*size-1.114;
  const z=i=>(Math.floor(i/n)-(n-1)*.5)*size;
  s.box(null,-1.114,.092,0,5.014,.178,5.014,ink,.074);
  for(let i=0;i<n*n;i++){
    s.box(null,x(i),.188,z(i),size*.952,.143,size*.952,i===b.goal?mint:(i+Math.floor(i/n))%2?0xe99864:0xffc796,.05);
    if(b.rocks.includes(i))model(s,null,'rock',x(i),.584,z(i),size*.889);
  }
  const star=model(s,null,'star',x(b.goal),.59,z(b.goal),.8);
  star.rotation.x=-.81;
  if(!s.reduced)s.tick(t=>star.rotation.z=.31*sin(2*t));
  const token=model(s,null,'rover',x(at),.264+size*.287,z(at),size*.828);
  let target=at;
  if(!s.reduced)s.tick((t,dt)=>{
    const d=min(1,dt*17);
    token.position.x+=(x(target)-token.position.x)*d;token.position.z+=(z(target)-token.position.z)*d;
  });
  const moves={N:'↑',E:'→',S:'↓',W:'←'};
  for(const [direction,dx,dz] of [['N',0,-1],['E',1,0],['W',-1,0],['S',0,1]]){
    const g=s.group(null,2.701+dx*.824,0,dz*1.038);
    s.box(g,0,.241,0,.894,.409,.894,running?ink:sea,.126);
    s.label(g,moves[direction],0,.537,.103,.787,.701,'#f6fcde','#1b4045');
    use(g,'add'+direction);
  }
  function display(index){
    const line=state.commands.map((v,i)=>{const a=(v.length>1?'2×':'')+moves[v[0]];return i===index?'['+a+']':a});
    s.note(line.join(' ')||'Tap arrows to add steps.');
  }
  display(head);
  act('double');act('undo');act('clear');act('run',true);
  return {animate(i,index){
    target=i;
    if(s.reduced)token.position.set(x(i),token.position.y,z(i));
    display(index);
  }};
}

function memory(s,{state,cards,act,use,last}){
  s.theme('library');s.view(7.95,.974,.348);
  const n=cards.length,cols=n<=6?3:4;
  const spacing=6.49/cols;
  s.box(null,0,.046,0,6.984,.082,5.391,0x7f4137,.091);
  s.box(null,0,.099,0,6.783,.054,5.177,0x176463,.112);
  cards.forEach((name,i)=>{
    const x=(i%cols-(cols-1)/2)*spacing,z=(Math.floor(i/cols)-(Math.ceil(n/cols)-1)/2)*1.656;
    const g=s.group(null,x,.28,z);
    const matched=state.matched.includes(i),up=matched||state.seen.includes(i);
    s.box(g,0,0,0,1.427,.193,1.419,up?matched?0x8de3b6:cream:0x284776,.09);
    if(up){
      const a=model(s,g,name,0,.28,0,1);
      a.rotation.x=-1.033;
      if(last==='flip'+i&&!s.reduced){
        s.tick(t=>{g.rotation.z=PI*.49*max(0,1-5*t);g.position.y=.28+.384*sin(min(t*5,1)*PI)});
        if(matched)s.burst(x,.68,z);
      }
    }else{
      s.ring(g,0,.103,0,.479,.038,gold).rotation.x=-PI/2;
      s.box(g,0,.105,0,.429,.063,.429,0x46a39e,.019).rotation.y=PI/4;
      use(g,'flip'+i);
    }
  });
  s.note(state.matched.length/2+' of '+n/2+' pairs');
  act('cover',true);
}

function trail(s,{items,state,count,button,use,choose,act}){
  s.theme('forest');s.view(8.252,.598,.801);
  s.person(null,-3.59,0,-3.216,'greenhouse',.963,'wave');
  s.pet(null,3.354,0,-2.923,.964);
  const stops=[[-2.489,1.127],[0,-1.503],[2.542,1.331],[-2.31,-1.681],[.018,1.439],[2.321,-1.4]];
  items.forEach(([name],i)=>{
    const [x,z]=stops[i],h=i%2?.621:.392;
    s.blob(null,x,z,.886);
    s.cyl(null,x,h*.5,z,.71,.852,h,wood,10);
    s.cyl(null,x,h,z,.729,.729,.069,0xeebe82,10);
    s.ring(null,x,h+.033,z,.53,.021,wood).rotation.x=PI/2;
    if(button('pick'+i).disabled)return;
    const g=s.group(null,x,h,z);
    s.ball(g,0,.107,0,.474,.108,.414,0x5c9342);
    const prop=model(s,g,name,0,.838,0,1.287);
    prop.rotation.x=-.35;
    if(!s.reduced)s.tick(t=>{prop.rotation.y=.331*sin(1.45*t+i);prop.position.y=.826+.057*sin(2*t+i)});
    use(g,'pick'+i);
  });
  s.note(state.found+' of '+count+' clues');act('hear');s.listen(()=>choose('hear'));
}

function lanterns(s,{state,colors,tiles,use,act}){
  s.theme('castle');s.view(8.155,.49,.93);
  for(const side of [-1,1]){
    s.cyl(null,side*3.432,1.132,-1.421,.099,.13,2.264,wood);
    s.ball(null,side*3.432,2.341,-1.421,.175,.201,.175,gold);
  }
  s.rod(null,-3.424,2.181,-1.421,3.424,2.181,-1.421,.077,wood);
  const pitch=min(1.367,6.431/tiles.length);
  tiles.forEach((v,i)=>{
    const x=(i-(tiles.length-1)*.5)*pitch;
    const j=i-tiles.length+2,name=colors[j<0?v:state.slots[j]];
    s.rod(null,x,2.167,-1.421,x,1.598,-1.421,.019,gold);
    s.box(null,x,1.345,-1.421,.915*pitch,1.007,.268,name?0xb96944:sea,.074);
    s.box(null,x,1.345,-1.27,.855*pitch,.911,.051,cream,.047);
    if(name)model(s,null,name,x,1.372,-1.178,min(.775,pitch*.742));
    else s.label(null,'?',x,1.383,-1.112,pitch*.755,.529,'#fff7cf','#236069');
    s.ball(null,x,.761,-1.422,.062,.114,.062,gold);
  });
  colors.forEach((name,i)=>{
    const x=(i-1.5)*1.68,g=s.group(null,x,0,1.097);
    s.cyl(g,0,.138,0,.634,.719,.23,sea);
    s.cyl(g,0,.267,0,.633,.633,.059,gold);
    model(s,g,name,0,.881,0,1.082).rotation.x=-.142;
    s.label(g,name,0,.263,.746,1.243,.426);
    use(g,'pick'+i,name,true);
  });
  act('undo');act('seal',true);
}

function spot(s,{state,keys,other,wrong,use}){
  s.theme('library');s.view(8.202,.411,1.026);
  for(const row of [0,1]){
    const y=row?.125:1.639,z=row?.779:-.81;
    s.box(null,0,y+.719,z-.621,7.25,1.672,.134,row?sea:ink,.073);
    for(const x of [-3.561,3.561])s.box(null,x,y+.648,z,.129,1.581,1.179,wood,.042);
    s.box(null,0,y,z,7.338,.184,1.312,wood,.066);
    s.box(null,0,y,z+.671,7.267,.06,.045,gold);
    (row?other:keys).forEach((name,i)=>{
      const g=s.group(null,(i-2.5)*1.159,y+.11,z),found=row&&state.found.includes(i);
      s.cyl(g,0,.056,0,.472,.52,.112,found?0x71ee96:cream);
      model(s,g,name,0,.669,0,1.053);
      if(found)s.ring(g,0,.663,-.258,.563,.047,0x8eff93);
      if(row)use(g,'diff'+i);
    });
  }
  s.note(state.found.length+' of '+wrong.length+' changes');
}

function windowPlan(s,{state,target,act,use,last}){
  s.theme('workshop');s.view(8.092,.654,.669);
  const cols=target.length/2;
  for(const index of [0,1]){
    const x=index?1.813:-1.813;
    const cell=3.1/cols;
    const rack=s.group(null,x,cell*.85+.109,0);
    rack.rotation.x=-.565;
    for(const side of [-1,1]){
      s.rod(null,x+side*1.26,.053,-.97,x+side*1.26,cell*.82,-.191,.078,wood);
      s.box(null,x+side*1.26,.067,-.053,.201,.129,2.16,wood,.041);
    }
    s.box(rack,0,0,-.12,3.348,cell*2+.219,.226,wood,.081);
    s.box(rack,0,0,0,3.207,cell*2+.089,.101,ink,.038);
    s.label(null,index?'Your window':'Plan',x,cell*1.71+.613,-.919,2.899,.492);
    (index?state.turns:target).forEach((turn,i)=>{
      const g=s.group(rack,(i%cols-(cols-1)/2)*cell,(.5-Math.floor(i/cols))*cell,.062);
      const r=cell*.46;
      s.box(g,0,0,.059,2*r,2*r,.102,i%2?0xee9057:0xe17854,.039);
      for(const [a,col] of [[2,sea],[1.23,mint],[.568,cream]]){
        const o=gem(s,g,[[-r,r],[-r+a*r,r],[-r,r-a*r]],col,.023);
        o.position.z=.118+(2-a)*.04;
      }
      s.ball(g,.571*r,-.571*r,.139,.079,.079,.039,cream);
      g.rotation.z=-turn*PI/2;
      if(index){
        use(g,'turn'+i);
        if(last==='turn'+i&&!s.reduced)s.tick(t=>g.rotation.z=(max(0,1-4.78*t)**2-turn)*PI*.5);
      }
    });
  }
  act('check',true);
}

function desk(s,{state,card,choose,act,use}){
  s.theme('library');s.view(8.179,.799,.722);
  s.tell('“'+card.scene+'”');
  s.note('File words with the same or opposite meaning as “'+card.word+'”.');
  const folders=['same','opposite'];
  const folderMap=new Map();
  for(const [i,type] of folders.entries()){
    const g=s.group(null,i?1.791:-1.791,0,-.828);
    s.box(g,0,.153,0,3.194,.265,2.642,i?0x9c4d4b:0x227f74,.128);
    s.box(g,0,.298,0,3.039,.063,2.504,cream,.042);
    s.box(g,-.658,.298,-1.404,1.514,.124,.427,i?0xee7a58:gold,.063);
    s.label(g,i?'Opposite':'Same meaning',0,.652,-1.288,2.83,.514,i?'#a94433':'#145455','#fff3da');
    use(g,'file'+type);
    folderMap.set(g,type);
  }
  model(s,null,card.icon,0,1.24,-1.867,.77);
  const slots={same:0,opposite:0,free:0};
  card.tiles.forEach(({text},i)=>{
    const type=state.files[i],j=slots[type||'free']++,selected=state.pick===i;
    const x=type?(type==='same'?-1.791:1.791):(j%2-.5)*3.513;
    const z=type?-1.654+.619*j:1.096+Math.floor(j/2)*.917;
    const g=s.group(null,x,(type?.38:.181)+(selected?.12:0),z),w=type?2.608:2.966;
    s.box(g,0,0,0,w,.127,type?.542:.81,selected?gold:0xab7456,.065);
    s.label(g,text,0,.087,.07,w*.949,type?.434:.582,selected?'#ffde6e':'#fff4d8','#1e334b');
    if(type)folderMap.set(g,type);
    // When carrying a word every visible part of a folder, including a word
    // already inside it, accepts the new slip.
    if(type&&state.pick!==null&&state.pick!==i){
      s.tap(g,()=>choose('file'+type),'Place alongside '+text);
      return;
    }
    use(g,'tile'+i,null,(target,point)=>{
      const hit=folderMap.get(target)||(point?.z<.57?folders[Number(point.x>0)]:null);
      choose('tile'+i,hit);
    });
  });
  act('hear');s.listen(()=>choose('hear'));act('seal',true);
}


// Story sets. Reading data and branch state stay in the shared book engine.
function oak(s,x,z){
  const p=s.group(null,x,0,z);
  s.blob(p,0,0,1.451);
  s.cyl(p,0,1.178,0,.194,.411,2.392,wood,10);
  for(let i=0;i<5;i++){
    const a=i*2.4;
    s.rod(p,0,.171,0,.762*cos(a),.047,.762*sin(a),.139,wood);
    s.rod(p,0,1.512,0,.853*cos(a),2.461,.853*sin(a),.111,wood);
    s.ball(p,.731*cos(a),2.753+.27*cos(i),.743*sin(a),.859,.61,.894,i%2?0x469653:0x75b443);
  }
  s.rod(p,.103,1.108,0,1.087,1.859,.207,.093,wood);
  s.rod(p,1.087,1.859,.207,1.539,1.89,.202,.062,wood);
  for(const d of [-1,1])s.ball(p,1.382,1.968,.12+.083*d,.242,.093,.102,0x5fbe5d).rotation.z=d*.48;
  return p;
}
function signpost(s,p,x,z,label){
  const g=s.group(p,x,0,z);
  s.cyl(g,0,.425,0,.063,.093,.843,wood);
  s.box(g,0,.886,0,2.73,.626,.169,wood,.067);
  s.label(g,label,0,.91,.138,2.581,.476);
  return g;
}
function stream(s,x,z,w,d){
  const mat=new s.T.MeshStandardMaterial({color:sky,roughness:.24,metalness:.18});
  const r=s.group(null,x,0,z);
  s.box(r,0,.027,0,w,.095,d,mat);
  // Keep the stream flowing out of frame even when the camera is pulled back.
  s.box(r,0,.027,-d/2-5.997,w,.094,12,mat);
  for(const side of [-1,1])for(let i=0;i<18;i++){
    const v=i*.754-8.282;
    if(v>-.89&&v<2.415)continue;
    const a=side*(w*.5-.069+.079*sin(i)),b=.192+.106*sin(i*1.884)*side;
    s.ball(r,a,.045,v,.275,b,.469,i%2?0x837470:0x887966);
    if(i%4===1)s.ball(r,a,.189,v,.295,.181,.444,0x7dac48);
  }
  for(let i=0;i<15;i++){
    const k=(i*.68%1-.5)*w*.762;
    const m=s.box(r,k,.081,(i/15-.5)*d,.078*(2+i%4),.012,.053,0xc5fffa);
    if(!s.reduced)s.tick(t=>m.position.x=k+.122*sin(2*t+i));
  }
  return r;
}
function bellTower(s,x,z){
  const g=s.group(null,x,0,z);
  for(const d of [-1,1]){
    s.cyl(g,.722*d,1.234,0,.088,.121,2.467,wood);
    s.cyl(g,.722*d,.114,0,.162,.203,.25,ink);
  }
  s.box(g,0,2.315,0,2.065,.18,1.179,wood,.047);
  s.cyl(g,0,2.682,0,.084,1.389,.587,sea,4).rotation.y=PI*.25;
  s.ball(g,0,3,0,.095,.123,.095,gold);
  const bell=s.group(g,0,2.251,0);
  const metal=new s.T.MeshStandardMaterial({color:0xd5e7ff,metalness:.48,roughness:.261});
  s.cyl(bell,0,-.158,0,.046,.046,.339,gold);
  s.ball(bell,0,-.467,0,.337,.289,.338,metal);
  s.cyl(bell,0,-.606,0,.337,.489,.448,metal);
  s.cyl(bell,0,-.837,0,.524,.533,.104,metal);
  s.ball(bell,0,-.94,0,.123,.176,.121,gold);
  model(s,g,'lantern',-.731,1.118,.237,.741);
  return bell;
}
function dragonScene(s,{state:r,use,button,choose}){
  const n=r.page;
  s.theme('forest');s.view(8.26,.446,1.015);
  if(n===0){
    oak(s,-2.431,-1.167);
    dragon(s,null,-1.319,0,.19,1.106);
    const visitor=s.person(null,1.159,0,-.569,'teal',1.093,'wave');
    visitor.rotation.y=-.551;
    if(button('find')){
      const clue=model(s,null,'feather',-1.133,1.756,-.765,1.072);
      if(!s.reduced)s.tick(t=>clue.rotation.z=-.59+.192*sin(3*t));
      use(clue,'find');
      s.note('Tap the red feather on the oak.');
    }else if(button('route0')){
      use(signpost(s,null,-1.82,1.935,button('route0').textContent),'route0');
      use(signpost(s,null,1.82,1.935,button('route1').textContent),'route1');
    }
    return;
  }
  if(n===1){
    const ridge=r.route==='ridge';
    stream(s,1.617,0,2.461,8.107);
    oak(s,-2.538,-1.858);
    if(ridge){
      s.ball(null,-1.768,.059,-.468,2.094,.712,1.812,0x6caa52);
      s.person(null,-1.897,.76,-.615,'teal',.926);
      dragon(s,null,-.831,.675,-.765,.747);
    }else{
      s.person(null,-2,0,0,'teal',1.02,'wave');
      dragon(s,null,-.765,0,-.453,.914);
    }
    const planks=s.group(null,-.557,0,1.651);
    for(let j=0;j<3;j++){
      s.box(planks,.051*j,.101+.167*j,0,2.007,.161,.701,j===1?wood:0xca824b,.038);
    }
    planks.rotation.y=.172;
    if(button('next')){
      use(planks,'next','Carry the boards to the gap',true);
      s.note('Tap the boards to carry them to the bridge.');
    }
    return;
  }
  if(n===2){
    stream(s,0,0,3.625,8.813);
    s.person(null,-2.915,0,-.448,'teal',1.054);
    const child=dragon(s,null,-2.497,0,1.015,.879);
    if(r.boards===3){
      model(s,child,'feather',.541,.782,.456,.581);
      if(s.reduced)child.position.set(2.657,0,.298);
      else s.tick(t=>{
        const k=min(1,max(0,(t-.319)/2.846));
        const x=-2.497+5.154*(3-2*k)*k*k;
        const bridge=min(1,max(0,(2.443-Math.abs(x))*2.104));
        child.position.set(x,.429*bridge+.073*Math.abs(sin(k*PI*9)),(1-bridge)*(1-.702*k));
        child.rotation.y=1.268*sin(k*PI);
      });
    }
    bellTower(s,2.681,-1.229);
    for(const z of [-.637,.638]){
      s.box(null,0,.197,z,4.246,.158,.154,wood,.024);
      for(const d of [-1,1])s.cyl(null,d*2.039,.424,z,.082,.097,.878,wood,9);
    }
    if(r.boards<3){
      s.box(null,.157,.095,1.979,5.517,.114,1.18,sea,.056);
      for(const d of [-1,1])s.box(null,.157,.146,1.979+.561*d,5.517,.103,.061,cream,.024);
    }
    for(let i=0;i<3;i++){
      const x=[-1.456,-.508,.957][i],w=[.937,.937,1.925][i],placed=i<r.boards;
      const board=s.group(null,placed?x:(i-1)*1.811,placed?.36:.205,placed?0:1.979);
      s.box(board,0,0,0,w,.135,placed?1.349:1.021,placed?0xc98751:i===r.boards?gold:0xf4bb71,.043);
      for(const d of [-1,1])s.cyl(board,0,.073,d*.415,.042,.042,.028,ink);
      if(i===r.boards&&button('board')){
        s.label(board,'Lay',0,.146,0,.756,.391);
        use(board,'board','Lay bridge board '+(i+1),true);
      }else if(i===r.boards-1&&!s.reduced){
        s.tick(t=>board.position.y=.36+max(0,1-t*4)**2*.82);
      }
    }
    return;
  }
  const bell=bellTower(s,-1.839,-.916);
  const herd=dragon(s,null,2.323,0,.263,1.276,true);
  herd.rotation.y=-.43;
  dragon(s,null,.693,0,.57,.904).rotation.y=.536;
  s.person(null,-1.667,0,.854,'teal',.867,'happy');
  const feather=model(s,null,'feather',-.97,1.593,.84,.695);
  let t0=-9,t=0;
  const chime=()=>{
    s.ctx.sound('collect');s.burst(-1.8,1.622,-.92);t0=t;
    s.note('The dragon has found her family!');
  };
  s.tap(bell,chime,'Ring the bell');s.tap(feather,chime,'Raise the feather');
  s.note('Ring the silver bell to call the flock.');
  if(!s.reduced)s.tick(time=>{
    t=time;const k=min(1,(t-t0)/3.025);
    bell.rotation.z=.991*sin(12*t)*(1-k);
    feather.position.y=1.593+.552*sin(PI*k);
    herd.position.set(2.323-2.657*sin(PI*k)**2,1.825*sin(PI*k),.263-1.89*sin(2*PI*k)**2);
    herd.rotation.y=-.43-2*PI*k;
  });
}
function miaScene(s,{state:r}){
  const n=r.page;
  s.theme(n===1?'library':'forest');s.view(7.637,.45,.876);
  if(n!==1)oak(s,-2.581,-1.798);
  const mia=s.person(null,1.304,0,.015,'mia',1.214,n===2?'happy':'wave');
  mia.rotation.y=-.644;
  const pet=dragon(s,null,-1.155,n===1?.346:0,.248,1.052);
  if(n===1){
    s.box(null,-1.236,.169,.249,2.213,.363,1.612,0xf6d580,.141);
    s.box(null,-1.716,.47,.941,.752,.294,.104,0xee8744,.057);
    const water=model(s,null,'cup',.696,.34,1.283,.796);
    let given=false;
    const give=()=>{
      water.position.set(-.345,.638,.938);
      if(given)return;
      given=true;s.burst(-1.155,1.146,.248);s.ctx.sound('collect');
      s.note('The little dragon takes a drink.');
    };
    s.tap(water,give,'Give the dragon a drink');s.drag(water,give);
    s.note('Tap the blue cup to bring water.');
  }else if(n===0){
    let comfort=false;
    s.tap(pet,()=>{comfort=true;s.ctx.sound('collect');s.note('Mia stays nearby and asks a grown-up for help.')},'Comfort the dragon');
    if(!s.reduced)s.tick(t=>pet.rotation.y=comfort?.381:.087*sin(9*t));
    s.note('Tap the little dragon to comfort it.');
  }else{
    let t=0,start=0;
    s.tap(pet,()=>{start=t;s.ctx.sound('collect')},'Watch the dragon fly');
    if(!s.reduced)s.tick(now=>{
      t=now;
      const k=min(1,(now-start)/4.876);
      pet.position.set(-1.155+1.019*sin(2*PI*k),1.572*sin(PI*k),.248-1.227*sin(PI*k));
    });
    s.note('Tap the dragon to see it fly again.');
  }
}
function shore(s,{state:r,use,button}){
  s.theme('beach');s.view(8.306,.664,.63);
  const n=r.page;
  const june=s.person(null,-2.527,0,-.446,'greenhouse',1.083,'wave');
  june.rotation.y=.724;
  const pool=s.group(null,.577,0,.082);
  s.cyl(pool,0,.166,0,2.235,2.104,.322,0x30b9cb);
  for(let i=0;i<18;i++){
    const a=i*2*PI/18,h=i===9?.712:i%3===0?.51:.421;
    const x=sin(a)*2.268,z=cos(a)*2.268;
    s.ball(pool,x,.12,z,.503,h,.52,[0xa06f62,0x896555,0x6c6671][i%3]);
    if(i===9)s.ball(pool,x,.646,z,.361,.033,.351,cream);
  }
  for(let j=0;j<4;j++){
    const algae=s.group(pool,-1.33+j*.181,.337,.253+j*.225);
    s.ball(algae,0,.236,0,.097,.253,.075,0x409E6E).rotation.z=-.223+j*.138;
  }
  const shell=n===0||r.route==='shell';
  if(shell){
    const snail=s.group(pool,-.896,.425,-.367);
    s.ball(snail,.072,.045,0,.751,.146,.286,0xfdc177);
    for(const d of [-1,1]){
      s.rod(snail,.541,.064,d*.089,.706,.421,d*.17,.026,wood);
      eye(s,snail,.708,.44,d*.17,.051);
    }
    s.ball(snail,-.103,.423,0,.512,.485,.411,0xed8038);
    for(let j=0;j<3;j++)s.ring(snail,-.103,.44,.389-j*.066,.109*(j+1),.043,cream);
    if(n===0&&button('route0')){
      s.label(snail,'Follow the shell',-.422,.022,1.622,2.315,.525);use(snail,'route0');
    }
    if(n===1){
      let crawl=false;
      s.tap(snail,()=>{crawl=!crawl;s.note(crawl?'One broad foot glides over the rock.':'Tap the snail to watch it glide.')},'Observe the snail');
      if(!s.reduced)s.tick((t,dt)=>snail.position.x=min(1.057,max(-.896,snail.position.x+(crawl?1:-1)*dt*.549)));
      s.note('Tap the snail to watch it glide.');
    }
  }
  if(!shell||n===0){
    const crab=model(s,pool,'crab',.964,.799,-.23,1.432);
    if(n===0&&button('route1')){
      s.label(crab,'Follow the claw',.225,-.245,1.044,1.481,.367);
      use(crab,'route1');
    }
    if(n===1){
      s.ball(pool,.796,.244,-1.316,.236,.785,.603,wood);
      s.ball(pool,1.003,.947,-1.178,1.082,.225,.644,0x746a62);
      const gull=s.group(null,0,2.527,0);
      s.ball(gull,0,0,0,.313,.129,.138,0xfffcea);
      for(const d of [-1,1])s.ball(gull,0,.149,.391*d,.093,.057,.458,cream).rotation.x=-d*.412;
      s.cyl(gull,-.311,.017,0,.01,.057,.205,gold).rotation.z=PI*.5;
      let hiding=false;
      s.tap(crab,()=>{hiding=!hiding;s.note(hiding?'A dark ledge hides the crab from the gull.':'Tap the crab to watch it hide.')},'Observe the crab');
      if(!s.reduced)s.tick((t,dt)=>{
        gull.position.x=1.678*sin(t);
        crab.position.z=min(.763,max(-1.067,crab.position.z+(hiding?-1:1)*dt*1.476));
      });
      s.note('Tap the crab to watch it hide.');
    }
  }
  if(n===2){
    const diary=s.group(null,-2.257,.416,1.593);
    diary.rotation.x=-.81;
    s.box(diary,0,0,0,1.625,1.138,.151,ink,.057);s.box(diary,0,0,.088,1.52,1.024,.103,cream,.05);
    for(let i=-2;i<=2;i++)s.ring(diary,-.797,i*.19,.038,.115,.029,gold).rotation.x=PI/2;
    const pencil=s.group(diary,.588,.032,.196);
    pencil.rotation.z=-.32;
    s.cyl(pencil,0,.028,0,.055,.055,.728,gold,6);
    s.cyl(pencil,0,-.396,0,.054,.005,.125,wood);
    s.cyl(pencil,0,.418,0,.058,.058,.097,red);
    const sketch=s.ring(diary,0,0,.167,.398,.033,sea);
    sketch.visible=false;
    s.tap(diary,()=>{sketch.visible=true;s.ctx.sound('collect');s.note('Your drawing captures the shape of the rock pool.')},'Sketch the pool');
    s.note('Tap the notebook to sketch the pool.');
  }
  if(n===3){
    const wave=s.group(null,0,.034,-3.613);
    s.ball(wave,0,0,-1.24,5.97,.195,2.687,0x44afce);
    for(let i=-8;i<=8;i++){
      const front=1.081-.013*i*i+.081*sin(i*2.76);
      s.ball(wave,.475*i,0,front,.485,.122,.483,sky);
      s.ball(wave,.475*i,.025,front+.416,.288,.043,.071,0xfff7e9);
    }
    let t=0,start=0;
    function pour(){start=t;s.ctx.sound('collect');s.note('The tide rises over the rim.');if(s.reduced)pool.children[0].position.y=.54}
    s.tap(pool,pour,'Watch the tide come in');s.tap(wave,pour,'Watch the wave');
    if(!s.reduced)s.tick(now=>{
      t=now;const a=min(1,(now-start)/3.115);
      wave.position.y=.034+.641*sin(a*PI);wave.position.z=-3.613+1.376*sin(a*PI);
      pool.children[0].position.y=.166+.374*a;
    });
    s.note('Tap the pool to watch the tide rise.');
  }
}
function book(s,{state:r,root,act,use,button,choose,busyReview}){
  if(r.phase==='shelf'){
    s.theme('library');s.view(8.358,.414,1.051);
    const titles=[...root.querySelectorAll('[data-rd^="book-"]')];
    titles.forEach((b,i)=>{
      const id=b.dataset.rd,kind=id.slice(5),selected=kind===r.book;
      const x=(i-(titles.length-1)/2)*2.353;
      const g=s.group(null,x,selected?.294:.058,0);
      const color=kind==='dragon'?0x226b5e:kind==='pool'?0x255899:0xb53c62;
      s.blob(null,x,0,1.138);
      s.box(g,0,1.313,0,1.993,2.614,.428,cream,.059);
      for(const side of [-1,1])s.box(g,0,1.313,.212*side,2.075,2.693,.085,color,.048);
      s.box(g,-.979,1.313,0,.177,2.675,.537,color,.049);
      for(const y of [.295,2.364])s.box(g,0,y,.275,1.792,.032,.027,selected?gold:cream);
      s.label(g,bookTitles[kind],0,.791,.319,1.81,.92,selected?'#ffe3a7':'#fff5da','#203941');
      if(kind==='pool')model(s,g,'shell',0,1.84,.33,1.079);
      else if(kind==='dragon')dragon(s,g,0,1.319,.364,.617);
      else s.person(g,0,1.249,.382,'mia',.648,'wave');
      use(g,id,bookTitles[kind]);
    });
    if(titles.length===1){
      s.person(null,-2.08,0,.142,'greenhouse',1.249,'wave');
      model(s,null,'crab',2.144,.532,.592,1.423);
    }
    s.note(bookTitles[r.book]+'  ·  '+r.mode);
    for(let i=0;i<3;i++)act('mode'+i,false);
    act('begin',true);
    return;
  }
  if(r.phase==='quiz'&&!busyReview){
    const pool=r.book==='pool';
    s.theme(pool?'beach':'forest');s.view(8.031,.529,.872);
    s.tell(root.querySelector('h3').textContent);s.note('Field journal · '+(r.q+1)+' of 5');
    if(pool)model(s,null,'crab',-2.893,.636,0,1.401);
    else dragon(s,null,-2.963,0,0,.839);
    s.person(null,2.892,0,0,pool?'greenhouse':'mia',1.023,'wave');
    for(let i=0;i<3;i++){
      const k='answer'+i,b=button(k),g=s.group(null,0,1.632-i*.537,-1.438+i*1.527);
      s.box(g,0,0,0,5.161,.888,.271,[sea,wood,0x874557][i],.122).rotation.x=-.513;
      const height=g.position.y;
      for(const side of [-1,1])s.cyl(null,side*1.966,height/2,g.position.z-.073,.074,.098,height,wood);
      const label=s.label(g,b.textContent,0,.074,.169,4.933,.782);
      if(!b.disabled)s.tap(g,()=>{
        choose(k);
        if(b.disabled)g.visible=false;
      },b.textContent);
      else label.visible=false;
    }
    act('review');s.listen(()=>s.ctx.say(root.querySelector('h3').textContent,undefined,'guide',true));
    return;
  }
  s.tell(bookTitles[r.book]+'  ·  '+root.querySelector('.rd-label').textContent.split('·').at(-1).trim());
  if(r.book==='dragon')dragonScene(s,{state:r,use,button,choose});
  else if(r.book==='mia')miaScene(s,{state:r});
  else shore(s,{state:r,use,button});
  const text=root.querySelector('.rd-prose').cloneNode(true);
  text.style.cssText='font-size:inherit;line-height:1.44;max-width:68ch;text-align:left;margin:0 auto';
  s.panel.append(text);s.panel.scrollTop=0;
  act('prev');act('next',true);act('board',true);act('route0');act('route1');act('backq',true);act('replay',false,'Replay');
  s.listen(()=>choose('replay'));
  const words=[...text.querySelectorAll('[data-offset]')];
  return {highlight(index,length){
    for(const w of words){
      const start=+w.dataset.offset;
      const active=start<index+(length||1)&&start+w.textContent.length>index;
      w.classList.toggle('spoken',active);
      if(active){
        const b=w.getBoundingClientRect(),frame=s.panel.getBoundingClientRect();
        if(b.bottom>frame.bottom||b.top<frame.top)s.panel.scrollTop+=b.top-frame.top-frame.height*.4;
      }
    }
  }};
}
