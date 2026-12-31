// Every cab points along local +X. Wheels, tools and props are separate joints.
const red=0xec3e41, gold=0xffb321, milk=0xfff5d2, tyre=0x222a42, glass=0x317698,
 blue=0x2783d1, mint=0x24ad8a, steel=0x98afc5, bark=0x874326;
export const liveries={kart:red,bus:gold,taxi:gold,delivery:mint,train:0xcf3337,plane:red,
 helicopter:0xff8732,duckboat:0x179ebb,tractor:0x6aaa2e,excavator:gold};

export function parcel(s,p,x,y,z,c=0xcd7d3c){
 const g=s.group(p,x,y,z);
 s.box(g,0,0,0,.27,.23,.25,c,.018);
 s.box(g,0,0,0,.06,.235,.255,milk);
 s.box(g,0,0,0,.275,.235,.05,milk);
 return g;
}
export function duck(s,p,x,y,z){
 const g=s.group(p,x,y,z);
 s.ball(g,0,.1,0,.16,.115,.12,gold);
 s.ball(g,.095,.22,0,.102,.106,.099,0xffdb35);
 s.ball(g,.2,.202,0,.074,.029,.063,0xf5641e);
 for(const k of [-1,1]){
  s.ball(g,.135,.245,.083*k,.017,.022,.012,tyre);
  s.ball(g,-.033,.12,.097*k,.093,.056,.035,0xffe954);
 }
 s.ball(g,-.14,.15,0,.073,.033,.036,gold).rotation.z=-.55;
 return g;
}
export function tree(s,p,x,z,size=1){
 const g=s.group(p,x,0,z);g.scale.setScalar(size);
 s.cyl(g,0,.28,0,.055,.1,.56,bark,8);
 s.ball(g,0,.57,0,.325,.418,.32,0x62a030);
 s.ball(g,-.12,.79,-.05,.223,.279,.22,0x92c237);
 s.ball(g,.15,.58,.15,.23,.24,.23,0x408751);
}
export function house(s,p,x,z,c,w=1){
 const g=s.group(p,x,0,z);g.scale.setScalar(w);
 s.box(g,0,.32,0,.92,.64,.8,milk,.04);
 s.cyl(g,0,.78,0,.1,.83,.46,c,4).rotation.y=Math.PI/4;
 s.box(g,-.24,.25,.413,.22,.47,.04,bark,.015);
 s.box(g,.19,.34,.413,.37,.29,.04,glass,.01);
 s.box(g,.19,.34,.44,.036,.3,.032,milk);
 s.box(g,.19,.34,.44,.374,.038,.032,milk);
 s.box(g,.29,.89,-.21,.13,.43,.15,red);
}
export function vehicle(s,id,p){
 const g=s.group(p),c=liveries[id],wheels=[],rotors=[],parts={};
 const box=(x,y,z,w,h,d,col,r=.022)=>s.box(g,x,y,z,w,h,d,col,r);
 const ball=(x,y,z,w,h,d,col)=>s.ball(g,x,y,z,w,h,d,col);
 const cyl=(x,y,z,r,b,h,col)=>s.cyl(g,x,y,z,r,b,h,col);
 const pair=f=>[-1,1].forEach(f);
 function axle(x,r=.134,z=.26){
  pair(k=>{
   const a=s.group(g,x,r,k*z);wheels.push(a);
   s.cyl(a,0,0,0,r,r,.106,tyre,16).rotation.x=Math.PI/2;
   s.cyl(a,0,0,.057*k,r*.56,r*.56,.019,milk,12).rotation.x=Math.PI/2;
   s.box(a,0,0,.069*k,r*.83,r*.21,.01,c);
  });
 }
 function pilot(x,y){
  ball(x,y,0,.13,.16,.14,0xfbb770);
  ball(x-.026,y+.059,0,.15,.141,.161,blue);
  box(x+.081,y+.03,0,.105,.083,.248,tyre,.036);
  box(x+.09,y+.061,0,.12,.025,.25,glass);
 }
 function rotor(x,y,z,r,axis='y'){
  const a=s.group(g,x,y,z);rotors.push([a,axis]);
  s.box(a,0,0,0,.082,.037,r*2,tyre,.016);
  pair(k=>s.box(a,0,0,r*.94*k,.086,.041,.11,milk));
  s.ball(a,0,0,0,.074,.067,.074,red);
 }
 if(id==='plane'){
  ball(0,.26,0,.61,.206,.185,red);
  box(.03,.269,0,.37,.077,1.68,milk,.036);
  box(-.48,.32,0,.22,.064,.73,red);
  box(-.48,.435,0,.178,.31,.055,red).rotation.z=.36;
  ball(-.04,.432,0,.24,.136,.142,glass);
  pair(k=>box(.03,.27,k*.68,.378,.079,.14,red));
  rotor(.612,.26,0,.38,'x');
 }else if(id==='helicopter'){
  ball(.11,.366,0,.449,.284,.265,c);
  ball(.28,.422,0,.304,.221,.241,glass);
  box(-.473,.398,0,.55,.094,.098,c);
  box(-.716,.484,0,.115,.29,.074,red).rotation.z=.36;
  pair(k=>{
   box(.074,.04,.218*k,.78,.057,.052,tyre);
   s.rod(g,.08,.039,.218*k,.08,.25,.125*k,.029,steel);
  });
  cyl(.033,.693,0,.035,.041,.145,tyre);
  rotor(.033,.78,0,.815);rotor(-.718,.511,.07,.19,'z');
  rotors[1][0].children.forEach(m=>{m.position.y=m.position.z;m.position.z=0;m.rotation.x=Math.PI/2});
  parts.rope=s.cyl(g,0,0,0,.016,.016,1,tyre,8);
  parts.rescue=s.group(g);
  s.box(parts.rescue,0,.01,0,.34,.05,.37,milk,.024);
  s.pet(parts.rescue,0,.034,0,.34);
 }else if(id==='duckboat'){
  ball(0,.098,0,.636,.206,.344,c);
  ball(0,.166,0,.627,.151,.345,milk);
  ball(0,.235,0,.506,.092,.243,bark);
  pilot(-.1,.38);
  box(.164,.392,0,.061,.167,.421,glass).rotation.z=.26;
  pair(k=>s.ring(g,-.22,.21,.326*k,.119,.034,red));
  s.rod(g,-.43,.171,0,-.43,.741,0,.019,tyre);
  box(-.54,.674,0,.218,.132,.027,red);
  parts.ducks=[];
  for(let i=0;i<3;i++)parts.ducks.push(duck(s,p,0,0,0));
 }else if(id==='excavator'){
  pair(k=>{
   box(0,.146,.242*k,.94,.249,.172,tyre,.087);
   for(const x of [-.312,0,.312])cyl(x,.146,.334*k,.082,.082,.018,steel).rotation.x=Math.PI/2;
  });
  box(0,.313,0,.791,.134,.547,c);
  box(-.204,.53,0,.351,.347,.488,glass);
  box(-.204,.719,0,.408,.061,.529,c);
  parts.arm=s.group(g,.163,.38,0);
  s.rod(parts.arm,0,0,0,.34,.508,0,.078,c);
  s.rod(parts.arm,.34,.508,0,.805,.103,0,.058,c);
  s.rod(parts.arm,.166,.232,0,.644,.216,0,.025,steel);
  s.box(parts.arm,.799,.062,0,.266,.214,.379,tyre,.038);
  parts.sand=s.ball(parts.arm,.81,.177,0,.145,.115,.189,0xf8bd54);
 }else if(id==='tractor'){
  axle(-.25,.228,.285);axle(.32,.139,.226);
  box(.042,.328,0,.82,.235,.399,c);
  box(.457,.326,0,.02,.162,.289,tyre);
  box(-.211,.558,0,.422,.301,.434,glass);
  box(-.211,.737,0,.497,.066,.53,c);
  cyl(.286,.548,-.116,.035,.037,.304,tyre);
  box(-.53,.161,0,.13,.11,.83,red);
  for(let i=-3;i<=3;i++)box(-.57,.093,i*.115,.07,.108,.041,steel);
 }else if(id==='train'){
  axle(-.35);axle(0);axle(.35);
  box(0,.245,0,1.12,.115,.49,tyre);
  cyl(.154,.464,0,.195,.195,.659,red).rotation.z=Math.PI/2;
  cyl(.402,.681,0,.112,.081,.32,tyre);
  cyl(.402,.854,0,.127,.127,.06,gold);
  cyl(.079,.635,0,.081,.081,.116,gold);
  box(-.314,.476,0,.421,.488,.496,red);
  box(-.314,.583,0,.354,.193,.519,glass);
  box(-.314,.754,0,.52,.083,.611,tyre);
  ball(.476,.461,0,.069,.147,.147,gold);
  parts.car=s.group(p);
  s.box(parts.car,0,.281,0,.897,.291,.484,blue,.05);
  for(let i=-1;i<=1;i++)s.ball(parts.car,i*.244,.452,0,.13,.142,.197,i===0?red:gold);
  for(const x of [-.27,.27])pair(k=>s.cyl(parts.car,x,.125,.231*k,.113,.113,.095,tyre).rotation.x=Math.PI/2);
 }else{
  const kart=id==='kart',bus=id==='bus',van=id==='delivery';
  axle(bus?-.452:-.323);axle(bus?.452:.323);
  const length=bus?1.288:1.036;
  box(0,.234,0,length,kart?.14:.21,.516,c,.061);
  box(length/2,.196,0,.068,.066,.458,steel);
  pair(k=>ball(length/2,.274,k*.159,.039,.044,.054,milk));
  if(kart){
   pilot(-.135,.411);
   box(.217,.328,0,.263,.098,.331,red);
   box(.217,.383,0,.274,.02,.102,milk);
   box(-.453,.371,0,.063,.18,.076,tyre);
   box(-.445,.469,0,.174,.05,.687,red);
  }else if(van){
   box(.28,.429,0,.338,.265,.476,glass);
   box(.28,.575,0,.355,.056,.509,c);
   box(-.196,.414,0,.645,.136,.49,bark);
   parts.boxes=[-.353,-.055].map(x=>parcel(s,g,x,.594,0));
  }else{
   const cabin=bus?1.215:.634,h=bus?.311:.221;
   box(-.041,.321+h/2,0,cabin,h,.475,glass,.047);
   box(-.041,.349+h,0,cabin,.076,.496,c);
   if(bus){
    for(const x of [-.378,-.09,.201])box(x,.482,0,.039,.309,.488,c);
    pair(k=>box(0,.31,.252*k,1.23,.038,.023,tyre));
   }else{
    box(-.05,.665,0,.19,.136,.326,tyre,.029);
    pair(k=>box(-.05,.665,.165*k,.139,.072,.018,milk));
   }
   parts.riders=[];
   for(let i=0;i<(bus?3:1);i++){
    const stripe=box(bus?-.4+i*.359:-.203,.396+h,0,.177,.023,.257,milk);
    parts.riders.push(stripe);
   }
  }
 }
 return {g,parts,animate(d,t,moving){
  wheels.forEach(a=>a.rotation.z-=d/.122);
  rotors.forEach(([a,axis])=>a.rotation[axis]=t*(moving?22:10));
 }};
}
