import {tree,house,parcel} from './transport-art.js';

const milk=0xfff5d2, red=0xeb5541, sun=0xffbe29, blue=0x1d6993;
export function circuit(T){
 const curve=new T.CatmullRomCurve3([
  [-2.25,1.86],[-3.08,1.18],[-3.08,-1.03],[-2.21,-1.84],[0,-1.71],
  [2.22,-1.84],[3.08,-1.06],[3.08,1.18],[2.23,1.86],[0,1.69]
 ].map(([x,z])=>new T.Vector3(x,0,z)),true);
 // Arc length coordinates keep train cars coupled and motion steady at bends.
 const length=curve.getLength();
 function at(d){
  const u=((d%length)+length)%length/length;
  const {x,z}=curve.getPointAt(u),t=curve.getTangentAt(u);
  return {x,z,a:-Math.atan2(t.z,t.x)};
 }
 const samples=Array.from({length:128},(_,i)=>({...at(i*length/128),d:i*length/128}));
 function nearest(x,z){
  let dist=Infinity,nearest;
  for(const pt of samples){
   const delta=(x-pt.x)**2+(z-pt.z)**2;
   if(delta<dist){dist=delta;nearest=pt}
  }
  return nearest.d;
 }
 return {length,at,nearest};
}

function ribbon(s,g,course,y,center,width,c){
 const T=s.T, coordinates=[],triangles=[];
 for(let i=0;i<=96;i++){
  const {x,z,a}=course.at(course.length*i/96);
  for(const k of [-1,1]){
   const offset=center+k*width/2;
   coordinates.push(x+offset*Math.sin(a),y,z+offset*Math.cos(a));
  }
  const n=i*2;
  if(i>0)triangles.push(n-2,n-1,n,n,n-1,n+1);
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(coordinates,3));
 geom.setIndex(triangles);geom.computeVertexNormals();
 const m=new T.Mesh(geom,new T.MeshStandardMaterial({color:c,roughness:.88}));
 m.receiveShadow=true;g.add(m);
}
function streets(s,g,id,course){
 const rails=id==='train',race=id==='kart';
 ribbon(s,g,course,.013,0,1.11,rails?0xa48b72:0x525c70);
 for(const k of [-1,1])ribbon(s,g,course,rails?.047:.023,(rails?.163:.487)*k,rails?.048:.039,rails?0xe2e8ee:milk);
 const n=rails?56:race?48:26;
 for(let i=0;i<n;i++){
  const {x,z,a}=course.at(course.length*i/n);
  const part=s.group(g,x,0,z);part.rotation.y=a;
  if(rails)s.box(part,0,.025,0,.113,.03,.626,0x74452f);
  else if(race){
   s.box(part,0,.032,.47,.387,.055,.145,i%2?red:milk);
   if(i%3===0)s.box(part,0,.022,0,.29,.008,.042,milk);
  }else s.box(part,0,.022,0,.39,.01,.044,milk);
 }
 if(race){
  for(let i=0;i<2;i++)for(let j=0;j<6;j++)s.box(g,-.076+i*.15,.029,1.31+j*.15,.15,.014,.15,(i+j)%2?milk:0x222433);
  for(let i=0;i<5;i++){
   const p=s.group(g,(i-2)*.75,0,-.22);
   s.cyl(p,0,.445,0,.034,.047,.89,0xf3d893);
   s.box(p,.16,.772,0,.346,.237,.042,[red,sun,blue,sun,red][i]);
   s.cyl(p,0,.044,0,.145,.171,.088,0x242535);
  }
 }else{
  const roofs=[red,blue,0xdf8525];
  for(let i=0;i<3;i++)house(s,g,(i-1)*1.43,-.279,roofs[i],i===1?1.15:.9);
  tree(s,g,-2.19,.342,.92);tree(s,g,2.21,.21,1.03);tree(s,g,.84,.191,.87);
  for(const x of [-1.45,0,1.45])s.box(g,x,.011,.702,.328,.019,.825,0xf8d49b);
  if(id==='delivery')for(let i=0;i<3;i++)parcel(s,g,-.94+i*.27,.13,.315);
 }
}
function water(s,g,isSea){
 const color=isSea?0x2699bb:0x49b9d9;
 s.box(g,0,-.045,0,7.79,.128,5.32,color,.058);
 for(let i=0;i<(s.low?23:45);i++){
  const m=s.box(g,Math.sin(i*53+.45)*3.56,.023,Math.sin(i*17)*2.32,.076+i%6*.062,.008,.034,
   i%3?0x9dd9df:0x198ba9);
  const x=m.position.x;
  if(!s.reduced)s.tick(t=>m.position.x=x+.12*Math.sin(t+i));
 }
}
function dock(s,g,x,z){
 for(let i=-3;i<=3;i++)s.box(g,x+.157*i,.102,z,.149,.162,.8,0xb5673a,.013);
 for(let k=0;k<4;k++)s.cyl(g,x+(k%2?1:-1)*.476,.148,z+(k<2?1:-1)*.32,.068,.076,.34,0x75452f);
 s.ring(g,x,.205,z,.212,.051,red).rotation.x=Math.PI/2;
}

export function landscape(s,id,ground,course){
 const flight=id==='plane',farm=id==='tractor',work=id==='excavator',boat=id==='duckboat';
 s.theme(flight?'garden':farm?'orchard':work?'beach':boat||id==='helicopter'?'harbor':id==='train'?'station':'village');
 const g=ground,model={};
 s.box(g,0,-.084,0,7.87,.181,5.39,work?0xeabb73:0x82ba3e,.074);
 if(course)streets(s,g,id,course);
 else if(boat||flight||id==='helicopter'){
  water(s,g,!flight);
  if(boat){
   dock(s,g,-3.018,1.51);
   for(const [x,z] of [[-.62,-.17],[2.53,-2.27],[-3.12,-2.05],[1.19,2.15]]){
    s.ball(g,x,.018,z,.528,.116,.411,0xeabd69);
    tree(s,g,x,z,.81);
   }
  }else if(flight){
   s.box(g,-1.29,.063,1.74,4.18,.078,.879,0x4b5969,.031);
   for(let i=0;i<7;i++)s.box(g,-3.023+i*.542,.112,1.74,.317,.012,.055,milk);
   for(let i=0;i<7;i++){
    const p=s.group(g,Math.cos(i*4)*2.81,.161,Math.sin(i*4)*1.318-.434);
    for(let j=0;j<3;j++)s.ball(p,.271*(j-1),.06*(j%2),0,.298,.12+.052*(j%2),.23,milk);
   }
  }else{
   for(const [x,z] of [[-2.48,-1.52],[2.57,-1.07],[2.39,1.71]]){
    s.cyl(g,x,.066,z,.566,.72,.206,0xeed491,14);
    s.cyl(g,x,.163,z,.445,.476,.077,0x96be46,14);
   }
   s.cyl(g,-2.48,.095,1.521,.78,.88,.172,0x434964);
   s.ring(g,-2.48,.192,1.521,.581,.041,milk).rotation.x=Math.PI/2;
   for(const x of [-2.64,-2.32])s.box(g,x,.19,1.52,.083,.024,.61,milk);
   s.box(g,-2.48,.19,1.52,.317,.024,.081,milk);
  }
 }else if(farm){
  model.crops=[];
  for(let i=0;i<3;i++){
   const z=(i-1)*1.43;
   s.box(g,0,.016,z,4.49,.038,.849,0x965433,.018);
   for(let j=0;j<9;j++){
    const x=(j-4)*.469;
    const wheat=s.group(g,x,.029,z);
    s.cyl(wheat,0,.184,.108,.119,.071,.37,sun,7);
    s.cyl(wheat,.108,.126,-.122,.125,.069,.26,0xffdb4a,7);
    s.ball(wheat,-.092,.109,-.094,.093,.186,.092,0x5a9722).rotation.z=.53;
    model.crops.push({x,z,wheat});
   }
  }
  for(const x of [-3.11,3.13])tree(s,g,x,-2.05,.855);
 }else if(work){
  model.piles=[];model.castle=[];
  for(const [x,z] of [[-2.49,-1.35],[-2.55,1.36],[-.377,-1.87]]){
   const pile=s.group(g,x,0,z);
   s.cyl(pile,0,.22,0,.196,.639,.434,0xcb813c,10);
   for(let i=0;i<3;i++)s.ball(pile,-.27+i*.2,.137,.31,.143,.174,.166,0xde9b49);
   model.piles.push(pile);
  }
  for(let i=0;i<3;i++){
   const p=s.group(g,2,0,0);model.castle.push(p);
   if(i===0)s.box(p,0,.228,0,1.48,.45,1.36,0xdb9047,.074);
   if(i===1)for(const x of [-.541,.541])for(const z of [-.441,.441]){
    s.cyl(p,x,.541,z,.226,.296,.831,0xd48435);
    s.cyl(p,x,1.01,z,.269,.233,.153,0xf4c063);
   }
   if(i===2){
    s.cyl(p,0,.85,0,.404,.451,.936,0xe4a14a);
    s.box(p,0,.325,.69,.376,.644,.095,0x7f3c1a,.039);
    s.cyl(p,0,1.59,0,.022,.028,.59,0x72361f);
    s.box(p,.169,1.781,0,.338,.212,.021,red);
   }
  }
 }
 return model;
}
