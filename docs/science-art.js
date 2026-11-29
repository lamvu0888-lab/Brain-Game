const ink='#294c50';
const el=(tag,props,inside='')=>'<'+tag+' '+Object.entries(props).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+inside+'</'+tag+'>';
const path=(d,fill,stroke='none',w=2,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const circ=(x,y,r,c,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+extra+'/>';
const oval=(x,y,rx,ry,c)=>el('ellipse',{cx:x,cy:y,rx,ry,fill:c});
const box=(x,y,w,h,r,c,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" '+extra+'/>';
const group=(x,y,k,inside,extra='')=>'<g transform="translate('+x+' '+y+') scale('+k+')" '+extra+'>'+inside+'</g>';
const line=(x,y,u,v,c,w)=>path('M'+x+' '+y+'L'+u+' '+v,'none',c,w);
const text=(x,y,s,sz,c='#18474a')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+sz+'" font-family="system-ui,sans-serif" font-weight="800">'+s+'</text>';
const wave=(x,y,c)=>path('M'+x+' '+y+'q12 5 26 0t27 0','none',c,3);
const solid=(d,c)=>path(d,c,ink,3);
const ring=(x,y,r,c,w)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const eye=(x,y,r=3)=>circ(x,y,r,ink)+circ(x-0.7,y-0.9,r*.27,'white');
function clouds(){
  return '<g class="lab-cloud">'+path('M18 61q1-14 14-14 9-26 32-12 13-12 27 6 18 0 19 19Z','#ffffffa6')+
    path('M459 51q5-13 18-12 11-23 32-12 15-11 28 7 18 1 17 16Z','#ffffff99')+'</g>';
}
function foliage(x,y,k,color='#367e60'){
  let a='';for(let j=0;j<6;j++) a+=group(0,0,1,'<g transform="rotate('+(-56+j*22)+')">'+path('M0 0Q-16-26 0-55Q16-26 0 0Z',color)+'</g>');
  return group(x,y,k,a);
}
function hills(){
 return box(0,0,720,320,0,'url(#labsky)')+clouds()+circ(590,48,23,'#fff4ba')+
 path('M0 130Q80 91 164 125T325 126Q435 88 496 125Q603 83 720 116V287H0Z','#8dbdab')+
 path('M0 156Q78 105 166 160Q239 115 342 160Q469 117 546 152Q626 114 720 142V275H0Z','#689b80')+
 foliage(11,205,1.6)+foliage(709,191,1.40);
}
function labBackdrop(dark=false){
 if(!dark)return '<image href="./assets/greenhouse-lab.webp" x="0" y="0" width="720" height="320" preserveAspectRatio="xMidYMid slice"/>';
 return box(0,0,720,320,0,'#244e60')+Array.from({length:19},(_,i)=>circ((i*79)%710,10+(i*29)%145,1+(i%3),'#cdece4')).join('')+
 path('M0 0H720V15H0Z','#3a7569')+line(25,0,25,201,'#649483',6)+line(699,0,699,201,'#649483',6)+
 line(0,108,720,108,'#d4e4bc',5)+box(0,199,720,121,0,'url(#labwood)')+box(0,198,720,7,2,'#f5d9a2')+
 [220,249,281,306].map((y,i)=>path('M0 '+y+'Q120 '+(y+3)+' 272 '+y+'T720 '+y,'none',i%2?'#af8e64':'#bf9971',2)).join('');
}
function cardTag(x,y,label,w=105){
 return group(x,y,1,box(-w/2,-14,w,27,9,'#274f4e')+text(0,5,label,13,'#fffae2'));
}
function kidPlant(x,y,day,enough,planted=true){
 const h=planted ? 25+(enough?21:5)*day:0;
 let body=oval(0,2,55,7,'#59433326')+solid('M-39 -38L-32-1Q0 9 32-1L39-38Z','#dc835a')+
 box(-43,-44,86,12,5,'#f19b71')+oval(0,-42,37,4,'#64462f')+
 eye(-11,-21,2.7)+eye(11,-21,2.7)+path('M-4-15q4 4 8 0','none','#8b5943',2)+oval(-16,-16,4,2,'#efa082')+oval(16,-16,4,2,'#efa082');
 if(planted) {
   body+=path('M0 -42Q-5 '+(-42-h*.45)+' 0 '+(-42-h),'none','#356a47',5);
   for(let n=0;n<Math.max(2,day+1);n++){
     const yy=-48-n*(h/(day+2)),dir=n%2?1:-1;
     body+=group(0,yy,1,'<g transform="scale('+dir+' 1)">'+path('M0 0Q-27-1-30-20Q-8-22 0 0Z',enough?'#70b366':'#afa768')+path('M-3-2L-22-14','none','#5b8c56',2)+'</g>');
   }
   if(day===3 && enough)body+=group(0,-41-h,1,path('M0 4Q-15-2-12-16Q2-10 0 4Z','#9bc966')+path('M0 5Q1-12 17-15Q17 0 0 5Z','#81bc64'));
 }
 return group(x,y,1,'<g class="lab-grow">'+body+'</g>');
}
function beaker(x,y,count,state){
 let fill=state==='Ice'?'#a5dae1':state==='Liquid'?'#65b9c6':'#cce9df';
 let inside=box(-70,-126,140,121,14,'#ecf6df80');
 if(state==='Ice') {
   for(let i=0;i<4;i++)inside+=group(-56+(i%2)*54,-41-Math.floor(i/2)*42,1,solid('M3-30L36-37L49-20L46 11L12 16L1 3Z','#b4e2e8')+path('M9-24L30-28','none','white',4));
 } else if(state==='Water vapor') {
   for(let i=0;i<15;i++)inside+=circ(-63+(i*31)%126,-118+(i*23)%103,3.4,'#77a9ae','class="lab-particle" style="--i:'+i+'"');
 } else {
   inside+=path('M-69 -65Q-40-74 0-65T69-65V-14Q69-4 58-4H-58Q-69-4-69-14Z',fill);
   if(state.startsWith('Boiling'))inside+=Array.from({length:8},(_,i)=>circ(-56+i*15,-64-(i%3)*12,3,'#f3fbf1','class="lab-particle" style="--i:'+i+'"')).join('');
   if(state.startsWith('Melting'))inside+=group(-16,-65,1,solid('M-19-11L8-17L22-7L16 10L-3 16L-19 5Z','#bce3e9'));
 }
 inside+=path('M-77-130H-70V-14Q-70 0-55 0H55Q70 0 70-14V-121L79-130Z','none',ink,4);
 for(let i=0;i<6;i++)inside+=line(-65,-21-i*18,-52-(i%2)*4,-21-i*18,'#56857d',2);
 return group(x,y,1,inside);
}
export function specimen(name){
 switch(name){
 case 'nail':return '<g transform="rotate(32)">'+solid('M-4-28H4V20L0 31L-4 20Z','#91a6aa')+box(-12,-30,24,6,2,'#526774')+'</g>';
 case 'block':return solid('M-26-16L4-29L28-13V18L-3 30L-26 15Z','#ca995b')+path('M-26-16L-3-2L28-13M-3-2V30','none','#987243',2)+line(4,11,19,5,'#9e794d',2);
 case 'cork':return solid('M-23-18Q0-28 23-18L18 21Q0 30-18 21Z','#ba8b50')+oval(0,-17,22,6,'#dfb77b')+circ(-8,-5,2,'#937143')+circ(9,9,1.5,'#937143');
 case 'marble':return circ(0,0,23,'#4ea4bf')+path('M-14 9Q6-4 16 7Q6-18-12-15Q-19-8-14 9','#aad8de')+circ(-6,-10,4,'white');
 case 'bolt':return solid('M-20-12L-4-24L17-17L21-1L6 10L4 26L-6 24L-6 10L-19 6Z','#79919b')+path('M-3 16l9 2M-4 21l8 2','none','#536d79',2);
 case 'copper':return ring(0,0,24,'#8a533c',10)+ring(-1,-2,23,'#d88d62',6);
 case 'clip':return path('M-6 7L8-14Q15-25 22-17Q28-12 22-3L3 22Q-6 34-16 26Q-25 19-17 6L1-20Q6-27 12-24','none','#839ba2',5);
 }
 return '';
}
function portrait(name,x,y,k=1){
 let p='';
 if(name==='sea turtle'){
  p=oval(-19,9,20,8,'#609d88')+oval(25,13,15,7,'#77aa80')+solid('M-38 5Q-31-31-5-32Q19-36 31-8L31 6Q3 15-38 5Z','#719b57')+
  path('M-21-12l12-13 15 5 6 15-13 9-17-6Z','none','#487857',3)+oval(33,-3,15,11,'#88b574')+eye(40,-5);
 } else if(name==='tree frog') {
  p=oval(-3,7,30,19,'#60a465')+oval(22,-5,22,16,'#8bc267')+circ(13,-16,8,'#9ec976')+circ(31,-16,7,'#9ec976')+eye(15,-16,4)+eye(32,-16,4)+path('M11 2Q22 9 30 2','none',ink,2)+oval(-24,17,17,7,'#407f60')+oval(22,14,13,4,'#afbc61');
 } else {
  p=path('M-23 10Q-53 13-48-22Q-26-17-17 3Z','#e8af67')+oval(-4,4,28,20,'#d59054')+solid('M2-10L-4-43L16-29Q25-32 29-27L48-40L43-9Q39 3 24 8Q9 4 2-10Z','#e4a666')+
  path('M1-37L4-18L11-26ZM34-26L43-34L40-17Z','#bf7361')+eye(16,-12)+eye(33,-13)+circ(26,-3,3,ink)+oval(-18,20,9,4,'#755443');
 }
 return group(x,y,k,p);
}
function biome(type,x,y,k){
 let p='';
 if(type==='Reef')p=box(-54,-26,108,51,15,'#82cbce')+wave(-45,-11,'#d9eee1')+path('M-30 18v-21m0 10l-9-6m9 2l7-8','none','#d58f79',5)+foliage(24,23,.38,'#529c81');
 if(type==='Forest')p=box(-54,-26,108,51,15,'#b3d6ab')+foliage(-15,23,.78,'#588951')+path('M7 24h27L20-17Z','#428363')+line(20,15,20,22,'#795e44',5);
 if(type==='Desert')p=box(-54,-26,108,51,15,'#eed2a3')+circ(27,-10,7,'#edb468')+path('M-51 12Q-28-4-7 8t56 3v10h-100Z','#d9ae71')+path('M-25 12v-25m0 13l-7-3v-5m7 11l7-6v-5','none','#739067',4);
 return group(x,y,k,p);
}
const worldColors=['#a99b96','#dcb573','#63acca','#d68e65','#c59571','#d9c080','#82bfc3','#5a86c3'];
export function planetPic(i){
 return circ(0,0,24,worldColors[i])+path('M-19 6Q-4 16 18 8Q8 19-10 16Z','#ffffff40')+path('M-13-10Q-5-14 1-14','none','#ffffff85',3)+(i===5?'<ellipse cx="0" cy="0" rx="35" ry="8" transform="rotate(-18)" fill="none" stroke="#eddbad" stroke-width="5"/>':'')+(i===2?path('M-14-7l-1-9 12-3 7 10-7 4-2 11-6-5Z','#76af76'):'');
}
function sceneArt(kind,o,s){
 if(kind==='plant'){
   const watered=Boolean(s.twin), lit=Boolean(s.twin),d=s.day||0;
   return labBackdrop()+kidPlant(254,241,d,o.factor==='water'?watered:lit,s.planted)+kidPlant(478,241,d,true,s.planted)+
   cardTag(254,280,'Trial')+cardTag(478,280,'Control')+
   (s.planted&&o.factor==='light'&&!lit ? path('M177 44H329L304 123H204Z','#385b63a0'):'')+
   (s.supplied&&o.factor==='water'&&s.planted?group(435,98,1,[0,1,2].map(i=>path('M'+i*21+' 0q-7 12 0 15q7-4 0-15Z','#4e9cb3','none',1,'class="lab-droplet"')).join('')):'');
 }
 if(kind==='animal'){
   return hills()+path('M0 199Q86 156 208 189T401 184Q546 136 720 168V320H0Z','#b5c985')+
   path('M0 238Q150 216 281 249T598 228Q640 214 720 223V320H0Z','#78b6ae')+
   [45,198,496,642].map((x,i)=>wave(x,267+(i%2)*15,'#b5d7c8')).join('')+
   ['Reef','Forest','Desert'].map((v,i)=>biome(v,150+i*209,146,.9)).join('')+
   '<g data-lab-animal>'+portrait(o.animal,s.home?150+['Reef','Forest','Desert'].indexOf(s.home)*209:360,s.home?129:217,1.42)+'</g>';
 }
 if(kind==='water'){
   return labBackdrop()+box(272,233,177,25,8,'#519392')+box(284,229,154,7,3,'#b8ceab')+
   beaker(360,229,s.temp,s.phase)+group(504,203,1,box(-9,-110,18,111,9,'#f4efda','stroke="#3c6869" stroke-width="3"')+
   box(-4,-15-(s.temp+20)*.48,8,24+(s.temp+20)*.48,4,'#dd806c')+circ(0,0,15,'#db836c')+[-90,-65,-40,-15].map(y=>line(8,y,17,y,'#5c7774',2)).join(''))+
   cardTag(360,285,s.temp+' °C');
 }
 if(kind==='magnet'){
   const distance=s.distance??0, x=181+distance*2.25, passes=o.pull&&distance>=75;
   return labBackdrop()+box(115,221,487,10,5,'#74877b')+box(137,224,442,3,2,'#385954')+
   group(x,185,1.1,solid('M-20-37H25V-18H-18Q-39-1-18 17H25V36H-22Q-68 1-20-37Z','#d96f61')+
   box(11,-37,17,19,2,'#d8e4d8')+box(11,17,17,19,2,'#d8e4d8'))+
   group(passes?x+48:480,197,.82,'<g '+(passes?'class="lab-pull-sample"':'')+'>'+specimen(o.icon)+'</g>')+
   (passes?'':distance>=75?wave(426,159,'#d6e6bb'):'')+cardTag(480,273,o.name,130);
 }
 if(kind==='float'){
   const y=!s.tested?92:o.floats?165:226;
   return labBackdrop()+box(165,83,390,172,19,'#e6f4e16a')+path('M168 164q47-8 94 0t95 0t95 0t99 0v73q0 15-20 15H187q-19 0-19-15Z','#71baca')+
   group(360,y,.84,'<g '+(s.tested?'class="lab-drop-sample" style="--fall:'+((92-y)/.84)+'px"':'')+'>'+specimen(o.icon)+'</g>')+path('M165 84v153q0 18 20 18h350q20 0 20-18V84','none','#4f7e83',5)+[195,424].map(x=>wave(x,181,'#b6e1dc')).join('')+
   cardTag(360,284,o.name,135);
 }
 if(kind==='shadow'){
   const x=111+(s.distance??220),w=68*420/(s.distance??220);
   return labBackdrop(true)+box(530,55,72,156,8,'#e4d6aa')+path('M110 146L532 59V210Z','#ffe7a838')+box(535,130-w/2,62,w,7,'#506168')+
   group(112,147,1,solid('M-42-15H-15L0-23V23L-15 15H-42Z','#efbd64')+box(-47,-12,9,24,3,'#799794'))+
   group(x,145,1,box(-12,-17,24,34,4,'#84bba6','stroke="#324e56" stroke-width="3"')+line(0,18,0,64,'#c2b185',4)+oval(0,66,20,5,'#617e79'))+cardTag(358,277,'Shadow stage',157);
 }
 if(kind==='circuit'){
   let closed=s.joined&&s.switched;
   return labBackdrop(true)+box(142,77,442,157,18,'#73968a')+
   path('M233 157V105H354M427 105H507V116M507 162V207H413M377 207H233V187','none','#f1d184',6)+
   group(232,173,1,solid('M-18-26H18V26H-18Z','#3f6771')+box(-18,-25,36,14,2,'#e7a36d')+box(-7,-30,14,6,2,'#cad8be')+text(0,1,'+',16,'white'))+
   (closed?circ(507,133,41,'#ffdc794c')+circ(507,133,32,'#ffe89b69'):'')+
   circ(507,133,22,closed?'#ffd466':'#aec9bb')+box(494,151,26,12,3,'#57777a')+
   path('M478 206H413M412 206L377 '+(s.switched?206:182),'none','#344f51',5)+
   line(355,105,427,105,s.joined?'#eda56d':s.material?'#b58756':'#748e80',s.material?8:2)+circ(355,105,6,'#d4b269')+circ(427,105,6,'#d4b269')+cardTag(359,274,closed?'Lamp on':'Lamp off');
 }
 let stars=Array.from({length:31},(_,i)=>circ((i*83+18)%719,15+(i*43)%227,1+i%3,'#f0e9ce')).join('');
 return box(0,0,720,320,0,'url(#labspace)')+stars+group(84,159,1,circ(0,0,44,'#e4ac6840')+circ(0,0,33,'#f5c579'))+
 path('M126 158Q270 92 392 161T661 131','none','#92afba',2,'stroke-dasharray="4 9"')+
 o.route.map((nm,i)=>group(165+i*104,138+((i%3)-1)*19,.73,(s.planets||[])[i]===nm?planetPic(['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'].indexOf(nm)):ring(0,0,24,'#9db9b4',2))).join('')+
 cardTag(359,266,'Outbound from the Sun',203);
}
function interactiveProps(action,value,xy,label,art=''){
 const [x,y,w,h]=xy;
 return '<g class="lab-hotspot" data-lab-action="'+action+'"'+(value?' data-value="'+value+'"':'')+'><title>'+label+'</title>'+
 box(x,y,w,h,8,'transparent')+art+'</g>';
}
function landing(kind,s){
 if(s.stage!==1)return '';
 const areas={plant:s.planted?['supply',394,107,165,157]:['plant',183,102,375,160],float:['release',135,155,445,115],circuit:['bridge',310,65,159,82]};
 if(!areas[kind])return '';
 const [id,x,y,w,h]=areas[kind];
 return '<rect data-lab-land="'+id+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="transparent"/>';
}
function overlays(kind,o,s){
 if(s.stage!==1)return '';
 if(kind==='animal'&&!s.home){
  return ['Reef','Forest','Desert'].map((n,i)=>interactiveProps('home',n,[96+209*i,104,110,87],n,cardTag(150+i*209,185,n,77))).join('')+
  '<rect class="lab-grabbable" data-lab-drag="animal" x="284" y="166" width="149" height="100" fill="transparent"/>';
 }
 if(kind==='plant'){
  if(!s.planted) return interactiveProps('plant','',[42,145,133,124],'Plant seedlings',group(106,199,.93,
   solid('M-38-43L29-43L36 39L-32 44Z','#eee1a9')+box(-33,-32,62,15,4,'#528568')+group(1,8,.85,path('M-4 16Q-19-8-8-18Q10-6-4 16Z','#7da256')+path('M-4 13Q2-17 18-15Q19 3-4 13Z','#65955e'))));
  if(!s.supplied)return interactiveProps('supply','',[22,83,160,132],o.factor==='water'?'Water the control':'Open the shade',
   group(100,155,1,o.factor==='water'?solid('M-26-17H20L26 24H-26Z','#4f9e9a')+path('M-24-5Q-53-22-48 4Q-45 17-26 15','none','#397c7c',7)+solid('M19 0L49-21L56-15L23 15Z','#75b9ad')+oval(-3,-17,23,6,'#4f7e78'):
   box(-41,-22,83,45,8,'#619488')+path('M-19 0h39m-12-10L20 0 8 10','none','#fbebbb',4)));
  return interactiveProps('day','',[547,9,91,84],'Advance a model day',circ(590,48,25,'#edb251')+ring(590,48,32,'#fff2bd',3)+path('M583 39l13 9-13 9Z','#fff2c8'));
 }
 if(kind==='float')return interactiveProps('release','',[300,44,120,102],'Drop the sample');
 if(kind==='magnet'||kind==='shadow'||kind==='water')return '<rect class="lab-grabbable" data-lab-drag="'+kind+'" x="'+(kind==='water'?445:70)+'" y="46" width="'+(kind==='water'?109:485)+'" height="195" fill="transparent"/>';
 if(kind==='circuit')return interactiveProps('switch','',[332,164,118,64],'Toggle switch');
 return '';
}
export function labIllustration(kind,order,state,label){
return '<svg class="lab-illustration" role="img" aria-label="'+label+'" viewBox="0 0 720 320" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="labsky" x2="0" y2="1"><stop stop-color="#9ad3d1"/><stop offset="1" stop-color="#f3e3bb"/></linearGradient><linearGradient id="labwood" x2="0" y2="1"><stop stop-color="#dfbd8c"/><stop offset="1" stop-color="#d2ac7c"/></linearGradient><linearGradient id="labspace" x2="1" y2="1"><stop stop-color="#203752"/><stop offset="1" stop-color="#3b6574"/></linearGradient></defs>'+sceneArt(kind,order,state)+landing(kind,state)+overlays(kind,order,state)+'</svg>';
}
