// Original toys in board-local units, one unit per socket.
import {center,directions,isTrack,batteries} from './maker-rules.mjs';

const {PI,cos,sin}=Math;
export const ink=0x173c53,cream=0xffefd0,gold=0xffb319,rose=0xe4444b,teal=0x009d91,
 sky=0x4cc5e8,wood=0xab5135,purple=0x8e5cca,leaf=0x62aa3a;
const trim=0xe4944d,navy=0x2b3162;
export const paints={marble:teal,coaster:rose,robot:0x457ecf,domino:purple,race:gold,quest:leaf,boat:sky,treehouse:leaf,aquarium:sky,home:rose};
export function field(s,id){
 const g=s.group(),c=paints[id],sea=id==='aquarium'||id==='boat';
 if(sea){
  s.box(null,0,.06,0,7.75,.14,5.95,0x2099ba,.07);
  for(let i=0;i<36;i++){
   const x=sin(i*17)*3.6,z=cos(i*29)*2.77;
   const ripple=s.ball(null,x,.13,z,.08+(i%5)*.04,.014,.034,i%2?0x89f8ed:0x3ccadc);
   if(!s.reduced)s.tick(t=>ripple.position.x=x+.15*sin(i+t));
  }
 }
 const top=id==='treehouse'?.62:sea?.42:.29;
 g.position.y=top;
 s.box(g,0,-.18,0,5.42,.34,4.42,id==='boat'?wood:ink,.16);
 s.box(g,0,-.093,0,5.32,.2,4.32,c,.09);
 s.box(g,0,-.07,0,5.03,.16,4.03,id==='quest'?0x508934:id==='boat'?wood:ink,.08);
 for(const x of [-2.56,2.56])for(const z of [-2.06,2.06]){
  s.cyl(g,x,.005,z,.069,.069,.04,gold);
  if(id==='treehouse')s.cyl(g,x,-.42,z,.11,.16,.47,wood,10);
 }
 if(id==='home'||id==='treehouse'){
  for(const x of [-2.5,-1.5,-.5,.5,1.5,2.5])s.box(g,x,.35,-2.07,.105,.78,.115,wood,.02);
  for(let i=0;i<3;i++)s.box(g,0,.13+i*.25,-2.07,5.12,.14,.09,trim,.03);
  if(id==='home'){
   s.box(g,0,.79,-2.14,5.24,1.66,.19,0x4bacab,.09);
   s.box(g,0,1.62,-2.14,5.35,.15,.25,wood,.05);
   for(const x of [-1.61,1.61]){
    s.box(g,x,1.04,-2,.94,.98,.12,cream,.06);
    for(const d of [-.19,.19])for(const y of [.84,1.24])s.box(g,x+d,y,-1.935,.32,.34,.04,sky,.025);
    s.box(g,x,.54,-1.92,1.08,.1,.22,trim,.03);
   }
   s.box(g,0,1.1,-1.985,.85,.8,.11,wood,.04);
   s.box(g,0,1.1,-1.92,.71,.66,.04,cream);
   paw(s,g,0,1.05,-1.87);
  }
 }
 if(id==='aquarium'){
  s.box(g,0,.67,-2.075,5.28,1.4,.13,0x1889b6,.06);
  for(let i=0;i<7;i++)s.ball(g,i*.75-2.27,.26,-1.98,.38,.33+.23*sin(i*5),.19,i%2?0x4677a0:0x1ebcc6);
  for(let i=0;i<14;i++){
   const bubble=s.ring(g,sin(i*8.3)*2.36,.55,-1.71,.038+i%4*.012,.012,0xb2fbfd);
   if(!s.reduced)s.tick(t=>bubble.position.y=.13+(t*.42+i*.236)%1.18);
  }
 }
 return g;
}
function paw(s,g,x,y,z){
 s.ball(g,x,y,z,.155,.105,.04,wood);
 for(const i of [-1,0,1])s.ball(g,x+.153*i,y+.19-Math.abs(i)*.05,z,.061,.072,.04,wood);
}
export function tile(s,g,id,i,marked){
 const palette={
  boat:[0xf6be77,0xe49551],home:[0xffdb96,0xefaf69],treehouse:[0xffc380,0xe79e50],quest:[0x96c645,0x7db438],
  aquarium:[0xfece7d,0xffe7a7],robot:[0x6c7aaf,0x575981],race:[0x84c852,0x72b557]
 }[id]||[0xffe5a8,0xfff0ce];
 const c=marked?0xff826e:palette[i%2];
 s.box(g,0,.018,0,.974,.091,.974,c,.043);
 if(marked)s.ring(g,0,.077,0,.32,.045,cream).rotation.x=-PI/2;
 else s.cyl(g,0,.065,0,.064,.07,.016,id==='robot'?sky:0xbe8c53,12);
 if(id==='robot'&&batteries.includes(i)){
  const charge=s.group(g,.29,.34,-.3);
  s.cyl(charge,0,0,0,.113,.113,.33,gold,12);
  for(const y of [-.148,.148])s.cyl(charge,0,y,0,.12,.12,.052,cream,12);
  s.box(charge,0,0,.114,.14,.035,.02,ink);
  s.box(charge,0,0,.115,.035,.14,.02,ink);
  if(!s.reduced)s.tick(t=>charge.position.y=.36+.055*sin(t*4));
  return charge;
 }
}
function arrow(s,g,x,y,z,c,size=1){
 const a=s.group(g,x,y,z);a.scale.setScalar(size);
 s.box(a,-.067,0,0,.53,.05,.11,c,.02);
 for(const d of [-1,1])s.box(a,.165,0,d*.104,.38,.052,.11,c,.021).rotation.y=d*.67;
}
function flag(s,g,id){
 if(id==='quest'){
  s.box(g,0,.24,0,.72,.45,.53,wood,.07);
  s.box(g,0,.47,0,.72,.18,.53,trim,.065);
  for(const x of [-.21,.21])s.box(g,x,.32,0,.095,.515,.56,gold,.04);
  s.box(g,0,.38,.282,.16,.16,.08,gold,.03);
  s.ball(g,0,.39,.33,.039,.046,.02,ink);return;
 }
 if(id==='domino'){
  s.cyl(g,0,.31,0,.13,.278,.41,gold);
  s.ball(g,0,.093,0,.109,.089,.109,wood);
  s.cyl(g,0,.126,0,.295,.31,.064,gold);
  s.ring(g,0,.57,0,.082,.036,gold);return;
 }
 s.rod(g,.035,0,-.33,.035,.94,-.33,.036,ink);
 s.ball(g,.035,.94,-.33,.066,.066,.066,gold);
 for(let x=0;x<4;x++)for(let y=0;y<3;y++)
  s.box(g,.127+x*.117,.83-y*.117,-.33,.118,.118,.042,(x+y)%2?cream:ink);
}
export function makePiece(s,g,id,p){
 const k=p.k;
 if(k==='Goal')flag(s,g,id);
 if(isTrack(id))return;
 if(k==='Start'||k==='Goal'){
  s.cyl(g,0,.022,0,.409,.442,.07,k==='Start'?teal:gold);
  if(k==='Start')arrow(s,g,0,.1,0,cream);return;
 }
 if(id==='domino'){
  const color={Blue:0x296dcc,Coral:rose,Gold:gold}[k];
  const chain=[];
  for(let j=0;j<2;j++){
   const a=s.group(g,-.23+j*.45,0,0);
   s.box(a,0,.331,0,.125,.64,.36,color,.041);
   for(let m=0;m<3;m++)s.ball(a,.067,.18+m*.15,0,.016,.042,.042,cream);
   chain.push(a);
  }
  arrow(s,g,.03,.07,.33,ink,.58);return chain;
 }
 if(id==='quest'){
  if(k==='Bush'){
   for(let i=0;i<4;i++)s.ball(g,sin(i*5)*.17,.24,cos(i*5)*.17,.235,.18+i*.047,.227,i%2?0x209467:leaf);
   s.ball(g,.033,.55,.166,.073,.073,.073,rose);
  }else{
   s.box(g,0,.035,0,.82,.07,.82,0xe6b568,.035);
   for(const x of [-.25,.25])s.box(g,x,.075,.12,.21,.024,.18,cream,.01);
   if(k==='Key'){
    const key=s.group(g,0,.48,0);key.rotation.z=.34;
    s.ring(key,-.202,0,0,.145,.054,gold);
    s.box(key,.147,0,0,.48,.092,.1,gold,.026);
    for(const x of [.32,.19])s.box(key,x,-.064,0,.081,.19,.1,gold,.024);
    if(!s.reduced)s.tick(t=>key.position.y=.48+.061*sin(t*3));
    return key;
   }
  }
 }else if(id==='robot'){
  s.box(g,0,.046,0,.78,.1,.78,sky,.043);
  arrow(s,g,0,.11,0,ink);
 }else if(k==='Float'){
  s.cyl(g,0,.15,0,.375,.36,.287,teal,16);
  s.ring(g,0,.288,0,.301,.085,0xf97431).rotation.x=-PI/2;
  for(const x of [-.3,.3])s.box(g,x,.293,0,.18,.17,.09,cream,.037);
  s.box(g,0,.293,0,.09,.17,.77,cream,.037);
  s.cyl(g,0,.32,0,.19,.19,.13,ink);
 }else if(k==='Penguin'){
  s.ball(g,0,.32,0,.274,.305,.25,ink);
  s.ball(g,0,.59,0,.266,.245,.25,ink);
  s.ball(g,0,.33,.139,.221,.267,.144,cream);
  for(const d of [-1,1]){
   s.ball(g,d*.089,.573,.187,.114,.128,.07,cream);
   s.ball(g,d*.092,.606,.253,.033,.044,.027,ink);
   s.ball(g,d*.129,.065,.102,.13,.069,.171,gold);
   s.ball(g,d*.265,.368,0,.087,.207,.111,ink).rotation.z=d*.47;
  }
  s.ball(g,0,.511,.262,.084,.055,.068,0xff841b);
 }else if(k==='Sail'){
  s.cyl(g,-.21,.669,0,.04,.057,1.34,wood);
  for(let j=0;j<9;j++)s.box(g,.119-j*.037,.39+j*.101,0,.762-j*.073,.108,.119,j%4<2?rose:cream,.03);
  s.ball(g,-.21,1.34,0,.078,.078,.078,gold);
 }else if(k==='Lookout'){
  for(const x of [-.308,.308])for(const z of [-.308,.308])s.cyl(g,x,.607,z,.046,.051,1.194,wood,8);
  s.box(g,0,.67,0,.851,.091,.851,trim,.035);
  s.cyl(g,0,1.322,0,.027,.706,.403,rose,4).rotation.y=PI/4;
  s.ball(g,0,1.537,0,.072,.072,.072,gold);
 }else if(k==='Ladder'){
  for(const d of [-1,1])s.rod(g,d*.267,0,.329,d*.267,.819,-.36,.054,wood);
  for(let j=0;j<5;j++)s.box(g,0,.1+j*.154,.252-j*.127,.552,.061,.089,gold,.019);
 }else if(k==='Slide'){
  s.box(g,0,.356,0,.594,.108,1.14,sky,.051).rotation.x=.572;
  for(const d of [-1,1])s.rod(g,d*.285,.742,-.458,d*.285,.156,.436,.061,teal);
 }else if(k==='Tree'){
  s.cyl(g,0,.38,0,.088,.137,.79,wood);
  for(let j=0;j<3;j++)s.cyl(g,0,.626+j*.239,0,.063,.481-j*.092,.652,j%2?leaf:teal,9);
 }else if(k==='Bed'){
  s.box(g,0,.142,0,.855,.259,.862,wood,.092);
  s.box(g,0,.292,0,.818,.192,.815,cream,.089);
  s.box(g,0,.371,.151,.83,.134,.505,rose,.065);
  s.box(g,0,.449,-.236,.612,.156,.248,sky,.074);
 }else if(k==='Bowl'){
  s.cyl(g,0,.117,0,.318,.4,.228,teal);
  s.cyl(g,0,.24,0,.271,.277,.027,sky);
  for(let j=0;j<10;j++)s.ball(g,sin(j*8)*.147,.278+.045*cos(j*3),cos(j*8)*.147,.086,.083,.086,wood);
 }else if(k==='Ball'){
  s.ball(g,0,.31,0,.302,.302,.302,rose);
  s.ring(g,0,.31,0,.263,.048,cream).rotation.x=.89;
  s.ring(g,0,.31,0,.262,.047,gold).rotation.y=1.66;
 }else if(k==='Lamp'){
  s.cyl(g,0,.088,0,.245,.283,.16,wood);
  s.cyl(g,0,.517,0,.042,.051,.78,gold);
  s.cyl(g,0,.927,0,.212,.374,.346,gold);
  s.ball(g,0,.749,0,.149,.107,.149,cream);
 }else if(k==='Fish'){
  const f=s.group(g,0,.51,0);
  s.ball(f,0,0,0,.324,.225,.126,0xff7027);
  s.ball(f,-.338,0,0,.155,.203,.054,gold);
  s.ball(f,-.038,.171,0,.148,.124,.044,gold);
  s.ball(f,0,0,0,.1,.231,.135,cream);
  for(const d of [-1,1]){
   s.ball(f,.17,.043,d*.097,.058,.063,.04,cream);
   s.ball(f,.183,.05,d*.121,.03,.032,.03,ink);
  }
  return f;
 }else if(k==='Cave'){
  for(let i=0;i<8;i++)s.ball(g,.34*cos(i*PI/7),.1+.437*sin(i*PI/7),0,.148,.165,.231,i%2?0x587aa2:0x776a99);
 }else if(k==='Kelp'||k==='Coral'){
  const coral=k==='Coral';
  for(let i=0;i<5;i++){
   const h=.426+sin(i*.73)*.372,x=(i-2)*.149;
   const a=s.ball(g,x,h*.52,sin(i)*.126,.087,h*.546,.099,coral?(i%2?rose:0xff712e):(i%2?teal:leaf));
   a.rotation.z=-x;
   if(coral)s.ball(g,x*1.37,h,sin(i)*.126,.113,.115,.113,0xff977d);
   else if(!s.reduced)s.tick(t=>a.rotation.z=-x+.107*sin(t*2+i));
  }
 }
}

// One curve definition drives both the rails and the vehicle. Adjacent
// pieces share endpoint heights, even over a series of coaster hills.
export function rails(id,board,path){
 const order=new Map(path.map((cell,n)=>[cell,n]));
 const height=n=>id==='marble'?.14+1.06*(1-n/Math.max(1,path.length-1)):
  id==='coaster'&&board.cells[path[n]]?.k==='Hill'?1.03:.151;
 const sign=(i,n)=>{
  if(!n||n<0)return 1;
  const [x,z]=center(i),[px,pz]=center(path[n-1]);
  const [dx,dz]=directions[board.cells[i].r];
  return x+dx===px&&z+dz===pz?-1:1;
 };
 function sample(i,t,offset=0,global=false){
  const n=order.get(i),p=board.cells[i],curved=p.k==='Turn'||p.k==='Curve';
  const [x,z]=center(i),[dx,dz]=directions[p.r];
  let u=global&&sign(i,n)<0?1-t:t;
  const a=PI*.5*u;
  const lx=curved?.5-(.5-offset)*cos(a):u-.5,lz=curved?.5-(.5-offset)*sin(a):offset;
  let y=id==='coaster'&&p.k==='Hill'?.63:.15;
  if(n!==undefined){
   const h=height(n),q=(u-.5)*sign(i,n),other=n+Math.sign(q);
   y=other<0||other>=path.length?h:h+(height(other)-h)*Math.abs(q);
  }
  return global?[x+dx*lx-dz*lz,y,z+dx*lz+dz*lx]:[lx,y,lz];
 }
 return sample;
}

export function makeRail(s,g,id,p,i,sample){
 const race=id==='race',curved=['Curve','Turn'].includes(p.k),steps=curved?7:2;
 const color=p.k==='Boost'?0xe25236:race?ink:id==='marble'?teal:rose;
 for(let n=0;n<steps;n++){
  const a=sample(i,n/steps),b=sample(i,(n+1)/steps);
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];
  const grp=s.group(g,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);
  grp.rotation.y=Math.atan2(-dz,dx);
  const platform=s.group(grp);
  platform.rotation.z=Math.atan2(dy,Math.hypot(dx,dz));
  const len=Math.hypot(dx,dy,dz);
  s.box(platform,0,-.057,0,len*(curved?1.37:1)+.02,.105,race?.656:.499,color);
  if(race){
   if(n%2===0)s.box(platform,0,.008,0,len*.52,.022,.048,cream);
   if(p.k==='Boost')arrow(s,platform,0,.034,0,gold,.42);
  }else s.box(platform,0,.017,0,.073,.051,.551,wood,.015);
  for(const d of [-1,1]){
   const offset=d*(race?.309:.222);
   s.rod(g,...sample(i,n/steps,offset).map((v,j)=>j===1?v+.039:v),
    ...sample(i,(n+1)/steps,offset).map((v,j)=>j===1?v+.039:v),race?.024:.046,race?cream:gold);
  }
 }
 const [,h]=sample(i,.5);
 if(h>.18){
  s.cyl(g,0,(h-.03)/2,0,.068,.101,h-.06,wood,8);
  s.cyl(g,0,.041,0,.163,.189,.083,trim,8);
 }
 if(p.k==='Chime'){
  for(const d of [-1,1])s.rod(g,0,h,d*.311,0,h+.693,d*.311,.035,purple);
  s.rod(g,0,h+.693,-.311,0,h+.693,.311,.034,purple);
  s.cyl(g,0,h+.561,0,.081,.132,.172,gold);
  s.ball(g,0,h+.45,0,.051,.051,.051,wood);
 }
 if(p.k==='Hill')s.ring(g,0,h+.32,0,.41,.052,gold).rotation.y=PI/2;
}
export function traveler(s,g,id){
 if(id==='marble'){
  s.ball(g,0,0,0,.174,.174,.174,rose);
  s.ring(g,0,0,0,.155,.029,cream).rotation.y=PI/3;
  s.ball(g,.086,.117,.075,.039,.037,.045,cream);
 }else if(id==='robot'){
  s.box(g,0,.018,0,.48,.31,.394,cream,.088);
  s.box(g,.029,.286,0,.376,.281,.374,sky,.078);
  s.box(g,.21,.292,0,.051,.177,.329,ink,.024);
  for(const d of [-1,1]){
   s.ball(g,.232,.323,d*.072,.036,.044,.034,gold);
   s.box(g,0,-.088,d*.203,.591,.211,.127,ink,.06);
  }
  s.rod(g,0,.41,0,0,.6,0,.024,ink);s.ball(g,0,.61,0,.064,.064,.064,rose);
 }else if(id==='race'||id==='coaster'){
  s.box(g,0,.019,0,.637,.171,.405,id==='race'?rose:teal,.071);
  s.box(g,0,.13,0,.303,.166,.308,id==='race'?sky:cream,.073);
  if(id==='coaster'){
   s.ball(g,0,.254,0,.123,.128,.118,0xffc38b);
   s.ball(g,-.018,.329,0,.137,.093,.123,wood);
  }else s.box(g,-.227,.155,0,.098,.058,.48,gold,.026);
  for(const z of [-.199,.199]){
   s.ball(g,.294,.041,z*.636,.046,.045,.049,cream);
   for(const x of [-.194,.194]){
    s.cyl(g,x,-.036,z,.091,.091,.079,ink,14).rotation.x=PI/2;
    s.cyl(g,x,-.036,z,.043,.043,.091,gold,12).rotation.x=PI/2;
   }
  }
 }
}
