// A cooperative kitchen at Hill cottages. Everything on the table is also
// operable with a single large action button or a tap on the actual object.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {friendModel} from './friends.js';
import {spot,dispose} from './render.js';
const {PI,sin,cos}=Math, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const smooth=x=>x*x*(3-2*x);
const oak=0xa75433, wood=0xda8c46, dark=0x673335, butter=0xffce72, cream=0xfff1ce,
 green=0x69ad59, teal=0x148878, blue=0x388eb1, ice=0xb7eddc, pink=0xf78872,
 red=0xd43244, gold=0xfda723, white=0xfffbeb, plum=0x763557;

function group(parent,x=0,y=0,z=0,id=''){
 const g=new T.Group();
 g.position.set(x,y,z);
 if(id)g.userData.action='kitchen:'+id;
 parent.add(g);
 return g;
}

// Bake each moving assembly separately. A door and all its hardware occupy
// one draw call, as do all fixed parts of the room.
function kit(){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.65}),chunks=new Map();
 const ball=new T.SphereGeometry(1,12,9),cuboid=new T.BoxGeometry(),disc=new T.CylinderGeometry(1,1,1,20);
 const q=new T.Quaternion(),matrix=new T.Matrix4();
 function add(parent,geo,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  matrix.compose(V(x,y,z),q.setFromEuler(new T.Euler(rx,ry,rz)),V(w,h,d));
  const g=(geo.index?geo.toNonIndexed():geo.clone()).applyMatrix4(matrix);
  g.deleteAttribute('uv');
  const c=new T.Color(color),n=g.attributes.normal,p=g.attributes.position,colors=new Float32Array(n.count*3);
  for(let i=0;i<n.count;i++){
   const shade=(.92+.12*n.getY(i))*(.98+.05*Math.min(1,p.getY(i)));
   colors.set([c.r*shade,c.g*shade,c.b*shade],i*3);
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3));
  if(!chunks.has(parent))chunks.set(parent,[]);
  chunks.get(parent).push(g);
 }
 const box=(g,c,x,y,z,w,h,d,r=0,rz=0)=>{
  if(r){const rounded=new RoundedBoxGeometry(w,h,d,1,r);add(g,rounded,c,x,y,z,1,1,1,0,0,rz);rounded.dispose()}
  else add(g,cuboid,c,x,y,z,w,h,d,0,0,rz);
 };
 const egg=(g,c,x,y,z,w,h=w,d=w,rz=0)=>add(g,ball,c,x,y,z,w,h,d,0,0,rz);
 const cyl=(g,c,x,y,z,r,h,rz=0)=>add(g,disc,c,x,y,z,r,h,r,0,0,rz);
 const pot=(g,c,x,y,z,top,bottom,h)=>{
  const geo=new T.CylinderGeometry(top,bottom,h,24);
  add(g,geo,c,x,y,z,1,1,1);geo.dispose();
 };
 const ring=(g,c,x,y,z,r,s)=>{
  const geo=new T.TorusGeometry(r,s,6,24);
  add(g,geo,c,x,y,z,1,1,1,PI*.5);geo.dispose();
 };
 function finish(){
  for(const [g,parts] of chunks){
   const mesh=new T.Mesh(mergeGeometries(parts),mat);
   mesh.receiveShadow=true;g.add(mesh);
   for(const part of parts)part.dispose();
  }
  chunks.clear();ball.dispose();cuboid.dispose();disc.dispose();
 }
 return {box,egg,cyl,pot,ring,finish};
}

export function housePlay({hero,pup,friend='mia',display,play,say,win,reduced=false,sleep,dusk=true}){
 const root=new T.Group(),room=group(root),guest=friendModel(friend);
 const {box,egg,cyl,pot,ring,finish}=kit();
 const guestName=friend[0].toUpperCase()+friend.slice(1);
 const tapId=(o,id)=>o.userData.action='kitchen:'+id;
 const cozy=new T.PointLight(0xffbd72,4.8,8,1.65);
 cozy.position.set(.3,2.88,1.1);root.add(cozy);
 const fill=new T.PointLight(0xffd697,3.1,6,1.4);
 fill.position.set(-1.2,2.3,.54);root.add(fill);
 const shade=(x,z,r,stretch=1,y=.007)=>{
  const m=spot(r);m.position.set(x,y,z);m.scale.y=stretch;root.add(m);
 };
 const wall=-2.12;
 for(let i=-8;i<=22;i++){
  box(room,[0xce8c51,0xdb9a5a,0xc77b49,0xda9154][(i+8)%4],0,-.06,i*.36,17,.118,.357);
  for(let j=-2;j<=2;j++)box(room,oak,j*2.7+(i%2)*1.35,0,i*.36,.009,.003,.34);
 }
 box(room,0xf5d7a6,0,3.73,wall,18,8,.13);
 for(let i=-13;i<=13;i++){
  const x=.51*i;
  box(room,0xf6b479,x,3.3,wall+.069,.033,6.7,.006);
  for(let j=0;j<6;j++)box(room,0xf1bd8a,x+.25,1.36+j*.53,wall+.07,.105,.105,.01,0,.786);
  box(room,i%2?0x45a999:0x4cb4a1,x,.48,wall+.11,.5,.96,.06);
 }
 for(const y of [.095,.98,3.54,3.72]){
  box(room,oak,0,y,wall+.14,17,.115,.16);
  box(room,wood,0,y+.038,wall+.159,17,.054,.15);
 }
 for(const x of [-3.23,3.23]){
  box(room,oak,x,2,wall+.13,.135,4,.31);
  box(room,wood,x+.021,2,wall+.158,.038,4,.28);
 }
 // A quilted picnic rug, paired canisters, warm wall sconces and a potted daisy.
 for(const [c,w,d] of [[teal,4.84,2.59],[cream,4.66,2.44],[0x63babb,4.55,2.32],[0x4da0a1,4.31,2.1]]){
  box(room,c,0,.012+(5-w)*.024,.9,w,.023,d,.011);
 }
 for(let i=0;i<26;i++)box(room,cream,-2.27+i*.18,.025,2.23,.057,.036,.14,.015);
 for(const x of [-2.34,2.61]){
  box(room,oak,x,2.88,-1.99,.18,.4,.19,.05);
  cyl(room,dark,x,3.01,-1.79,.046,.52);
  egg(room,butter,x,3.09,-1.79,.136,.14,.136);
  pot(room,red,x,3.22,-1.79,.118,.27,.213);
  ring(room,butter,x,3.12,-1.79,.265,.017);
 }
 function bouquet(g,x,y,z){
  pot(g,0xc85945,x,y+.136,z,.155,.114,.276);
  ring(g,cream,x,y+.231,z,.146,.022);
  for(let i=-1;i<=1;i++){
   const dy=i===0?.22:.102;
   cyl(g,green,x+i*.102,y+.27+dy*.5,z,.015,dy);
   egg(g,green,x+i*.12,y+.331,z,.127,.041,.032,.68*i);
   for(let k=0;k<6;k++){
    const a=k*PI/3;
    egg(g,white,x+i*.13+.055*cos(a),y+.33+dy+.055*sin(a),z,.041,.041,.024);
   }
   egg(g,gold,x+i*.13,y+.33+dy,z+.03,.041);
  }
 }
 // Layered view of the hills outside the cottage.
 const pane=group(root,1.41,2.14,-1.965);
 const sky=new T.Mesh(new T.PlaneGeometry(1.8,1.76),new T.MeshBasicMaterial({toneMapped:false}));pane.add(sky);
 const moon=group(pane),sun=group(pane);
 egg(moon,white,.42,.436,.066,.21,.21,.06);
 egg(moon,0x625584,.51,.509,.113,.172,.171,.045);
 egg(sun,0xffdf7e,.378,.429,.051,.232,.232,.052);
 for(let i=-3;i<=3;i++){
  egg(moon,butter,.195*i,.56+.166*sin(i*7),.082,.023);
  egg(sun,white,.07*i-.363,.319+.062*cos(i),.043,.136,.103,.03);
 }
 for(const i of [-1,0,1]){
  egg(pane,i===0?0x4c8273:0x65a993,.51*i,-.664,.073,.51,.526-.091*i,.055);
  const x=i*.56;
  box(pane,cream,x,-.46,.143,.245,.234,.049);
  box(pane,red,x,-.361,.153,.205,.205,.053,0,PI/4);
  box(pane,butter,x,-.445,.191,.072,.11,.022);
 }
 for(const i of [-1,1]){
  box(pane,oak,i*.9,0,.17,.096,1.99,.12,.027);
  box(pane,wood,0,i*.873,.172,1.927,.118,.125,.037);
  for(let j=0;j<4;j++)egg(pane,j%2?pink:red,i*(.96-.056*j),.292,.249,.084,.685,.084,i*.088);
  box(pane,butter,i*.869,-.133,.317,.277,.074,.083,.015);
  egg(pane,pink,i*.927,-.488,.237,.182,.427,.103,i*.213);
 }
 box(pane,cream,0,0,.185,.044,1.772,.061);
 box(pane,cream,0,.042,.185,1.785,.045,.061);
 box(pane,oak,0,-.869,.192,1.988,.106,.398,.04);
 bouquet(pane,.49,-.814,.297);
 function light(){
  sky.material.color.set(dusk?0x594d80:0x92d9f4);
  sun.visible=!dusk;moon.visible=dusk;
  cozy.color.set(dusk?0xffaa55:0xffebbc);cozy.intensity=dusk?5:2.9;
  fill.color.set(dusk?0xffdaaa:0xfff1d6);
 }
 light();
 // A short bed with paneled ends, a scalloped quilt and pillow.
 const bed=group(root,2.1,0,-.624,'bed');
 shade(2.1,-.598,1.16,1.24);
 box(bed,oak,0,.296,0,1.28,.272,2.04,.051);
 for(const z of [-.956,.974]){
  const head=z<0;
  box(bed,wood,0,head?.572:.36,z,1.36,head?.863:.49,.102,.05);
  for(const x of [-.63,.63]){
   cyl(bed,oak,x,head?.576:.355,z,.088,head?1.069:.703);
   egg(bed,butter,x,head?1.118:.763,z,.11);
  }
 }
 box(bed,cream,0,.467,0,1.23,.219,1.855,.09);
 box(bed,white,0,.602,-.584,.925,.188,.501,.093);
 const duvet=group(bed,0,.6,.278);
 box(duvet,0x398bb1,0,0,0,1.207,.186,1.274,.084);
 for(let i=-2;i<=2;i++)box(duvet,i%2?ice:teal,.216*i,.094,-.035,.204,.017,1.01);
 box(duvet,white,0,.072,-.493,1.258,.13,.222,.05);
 box(duvet,gold,0,.083,.467,1.194,.045,.12,.016);
 // The refrigerator and cupboard contain real objects behind hinged doors.
 const fridge=group(root,-2.28,0,-1.231,'fridge'),fridgeDoor=group(fridge,-.572,0,.484);
 shade(-2.28,-1.198,1.13,.71);
 box(fridge,teal,0,1.228,0,1.288,2.43,1.023,.092);
 box(fridge,0x507e80,0,1.567,.506,1.11,1.457,.025);
 for(const y of [.905,1.382,1.843,2.206])box(fridge,ice,0,y,.606,1.116,.061,.211,.02);
 box(fridge,ice,0,.456,.614,1.214,.692,.211,.055);
 for(let i=-1;i<=1;i++){
  cyl(fridge,[white,pink,cream][i+1],.284*i,1.095,.602,.088,.315);
  cyl(fridge,red,.284*i,1.248,.602,.095,.041);
  egg(fridge,gold,.313*i,1.973,.579,.119);
 }
 box(fridgeDoor,0x65d2bc,.577,1.571,.317,1.259,1.532,.187,.088);
 box(fridgeDoor,ice,.577,1.575,.394,1.035,1.287,.066,.031);
 for(const y of [.635,1.047])box(y>.8?fridgeDoor:fridge,dark,y>.8?.93:.348,y,y>.8?.478:.74,.347,.081,.076,.034);
 for(let i=0;i<3;i++)egg(fridgeDoor,[red,gold,blue][i],.267+.154*i,1.978+.073*sin(i*3),.443,.058,.058,.036);
 box(fridgeDoor,cream,.509,1.828,.432,.415,.288,.016,0,-.134);
 egg(fridgeDoor,red,.504,1.807,.447,.076,.074,.015);
 egg(fridgeDoor,green,.557,1.876,.458,.044,.018,.012,.63);
 bouquet(fridge,-.211,2.438,.074);
 const pantry=group(root,-.694,0,-1.67,'cupboard'),cupboardDoor=group(pantry,.737,0,.37);
 box(pantry,oak,0,.436,0,1.61,.874,.672,.041);
 box(pantry,cream,0,.872,0,1.728,.089,.774,.04);
 for(let i=-1;i<=1;i++){
  box(pantry,wood,.507*i,.442,.339,.482,.642,.052,.018);
  egg(pantry,0xf4b747,.515*i,.633,.379,.041);
  const x=.29*i-.353;
  cyl(pantry,[blue,red,butter][i+1],x,1.098,0,.103,.333);
  ring(pantry,cream,x,1.049,0,.098,.018);
  cyl(pantry,wood,x,1.282,0,.124,.056);
 }
 box(pantry,oak,0,2.23,0,1.534,1.086,.668,.045);
 box(pantry,dark,0,2.227,.34,1.373,.887,.031);
 box(pantry,cream,0,2.112,.444,1.326,.068,.171,.02);
 for(let i=-1;i<=1;i++)egg(pantry,[red,green,gold][i+1],.295*i,1.886,.412,.122);
 box(cupboardDoor,wood,-.748,2.234,.214,1.565,1.113,.162,.038);
 box(cupboardDoor,0x85462a,-.752,2.234,.296,1.37,.939,.03,.013);
 box(cupboardDoor,0xcb7536,-.752,2.234,.314,1.285,.842,.037,.018);
 egg(cupboardDoor,butter,-1.225,2.161,.375,.071);
 for(const dx of [-.53,-.37,-.21])egg(cupboardDoor,cream,dx-.327,2.27+(dx===-.37?.091:0),.343,.056,.115,.018,(dx+.37)*4);
 // Picnic table, cutting board, fruit and utensils.
 const table=group(root,0,0,.616);
 shade(0,.616,1.957,.56,.049);
 for(const x of [-1.251,1.251])for(const z of [-.374,.374]){
  cyl(table,oak,x,.409,z,.085,.816);
  cyl(table,wood,x,.462,z,.094,.116);
 }
 box(table,wood,0,.769,0,2.941,.199,1.26,.048);
 box(table,oak,0,.635,0,2.76,.119,1.12,.028);
 for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++)box(table,((i+j)%2)?0xffdcc7:0xf37f6c,i*.388,.876,j*.387,.387,.018,.386);
 const board=group(root,-.135,.903,.714,'slice');
 box(board,oak,0,0,0,1.506,.071,.783,.031);
 box(board,0xf0bf71,0,.037,0,1.452,.045,.738,.021);
 for(let i=-2;i<=2;i++)box(board,0xeab064,i*.253,.061,0,.116,.006,.731);
 const bowl=group(root,.99,.885,.61,'mix');
 pot(bowl,blue,0,.131,0,.327,.217,.262);
 ring(bowl,ice,0,.238,0,.324,.036);ring(bowl,cream,0,.137,0,.278,.015);
 cyl(bowl,cream,0,.268,0,.302,.013);
 const spoon=group(bowl,.113,.233,0);
 box(spoon,wood,0,.266,0,.042,.411,.057,.018);
 egg(spoon,oak,0,.038,0,.079,.115,.046);
 const berries=group(root,-2.29,1.499,-.497,'berries'),banana=group(root,-.69,2.245,-1.172,'banana');
 function strawberry(g,x,y,z){
  egg(g,red,x,y,z,.107,.115,.088);
  for(let j=0;j<3;j++)egg(g,cream,x+(j-1)*.047,y+(j%2)*.061-.049,z+.083,.011,.015,.011);
  for(let j=-1;j<=1;j++)egg(g,green,x+j*.046,y+.111,z,.062,.028,.034,-j*.413);
 }
 for(let i=-1;i<=1;i++)strawberry(berries,.18*i,.055*(i===0),.031*Math.abs(i));
 for(let i=-4;i<=4;i++)egg(banana,butter,.066*i,.008*i*i,0,.089,.08,.081,.18*i);
 egg(banana,oak,.285,.162,0,.032,.066,.032,-.61);
 egg(banana,oak,-.294,.161,0,.036);
 const press=group(board,0,.536,0,'slice');
 for(const x of [-.43,-.143,.143,.43])box(press,cream,x,-.108,0,.02,.198,.361,.009);
 box(press,teal,0,0,0,1.276,.073,.482,.035);
 box(press,gold,0,.094,0,.442,.134,.184,.053);
 const cups=[-1,1].map((s,i)=>{
  const cup=group(root,s*.777,.886,.634,'cup'+i);
  const hue=i?teal:plum;
  pot(cup,hue,0,.145,0,.253,.193,.29);
  ring(cup,cream,0,.29,0,.246,.023);
  cyl(cup,white,0,.283,0,.237,.016);
  egg(cup,hue,.234*s,.168,0,.107,.09,.049);
  egg(cup,cream,0,.153,.215,.073,.063,.027);
  egg(cup,gold,0,.158,.241,.04,.032,.016);
  return cup;
 });
 const bites=Array.from({length:6},(_,i)=>{
  const g=group(root,0,0,0,'mix');
  if(i%2)strawberry(g,0,0,0);
  else{cyl(g,0xf1ce67,0,0,0,.121,.073);cyl(g,0xffedb1,0,.041,0,.11,.024);egg(g,wood,0,.055,0,.028,.005,.028)}
  return g;
 });
 const sign=group(root);
 const glow=new T.Mesh(new T.OctahedronGeometry(.112),new T.MeshBasicMaterial({color:0xffdc43,toneMapped:false}));
 sign.add(glow);
 for(let j=-1;j<=1;j+=2)box(sign,0xfffcda,j*.06,-.141,0,.05,.194,.042,.014,-j*.85);
 const sparks=Array.from({length:17},(_,i)=>{
  const g=group(root);
  box(g,[gold,teal,pink,cream][i%4],0,0,0,.055,.127,.038,.018);
  return g;
 });
 finish();
 tapId(guest,'serve');
 guest.position.set(.864,0,-.426);guest.rotation.y=-.37;
 root.add(guest);shade(.864,-.426,.544);
 const heroHome=V(-.655,0,-.452),eyes=[];
 hero.traverse(node=>{if(node.name==='eye')eyes.push(node)});
 hero.position.copy(heroHome);hero.rotation.set(0,.26,0);hero.visible=true;
 pup.position.set(1.73,.04,1.165);pup.rotation.set(0,-.507,0);pup.visible=true;

 const berryShelf=berries.position.clone(),bananaShelf=banana.position.clone();
 const berryHome=V(-.46,1.072,.751),bananaHome=V(.174,1.059,.725);
 const bowlHome=bowl.position.clone(),cupHomes=cups.map(c=>c.position.clone());
 const pickHint='Give three fruit pieces to each of us.';
 const instructions=[
   ['fridge','Open fridge','Let’s make a fruit picnic! Open the green fridge.'],
   ['berries','Take berries','Pick the strawberries from the shelf.'],
   ['cupboard','Open cupboard','Open the wooden cupboard.'],
   ['banana','Take banana','Take the banana down to the board.'],
   ['slice','Slice','Press the fruit slicer.'],
   ['mix','Mix','Stir the fruit into the yogurt.'],
   ['share','',pickHint],
   ['serve','Serve','Both cups have three pieces. Serve our picnic!'],
   ['again','Cook again','Six pieces shared by two friends. Three each!']
 ];
 let stage=0,busy=null,clock=0,cheer=0,switched=false,message='';
 const shared=[[],[]],bitesInMix=()=>6-shared[0].length-shared[1].length;
 const nextStage=()=>{stage++;ui()};
 const ui=(note='',speak=true)=>{
  const [id,label,hint]=instructions[stage],buttons=[];
  message=note||hint;
  if(stage===6){
   for(const i of [0,1])buttons.push([i?'Friend’s cup':'My cup',()=>act('cup'+i),shared[i].length<3]);
   if(!note)message=shared[0].length+ ' for you · '+shared[1].length+' for '+guestName+' · '+bitesInMix()+' left';
  }else buttons.push([label,()=>act(id),true]);
  buttons.push(['Rest',()=>act('bed')]);
  display(message,buttons);
  if(speak)say(note||hint);
 };
 function animate(id,duration,done,extra={}){
  busy={id,elapsed:0,duration:reduced?.17:duration,done,...extra};
 }
 function act(id){
  if(busy||!id)return;
  if(id==='bed'){
   switched=false;
   display('A little rest at home…',[]);play('door');
   animate('bed',2.95,()=>{
    if(!switched){dusk=sleep()??!dusk;light()}
    ui(dusk?'Good evening! The stars are out.':'Good morning! The sun is up.');
   });
   return;
  }
  if(stage===1&&id==='fridge')id='berries';
  if(stage===3&&id==='cupboard')id='banana';
  if(stage===4&&['berries','banana'].includes(id))id='slice';
  if(stage===5&&id==='slice')id='mix';
  if(stage===7&&id.startsWith('cup'))id='serve';
  if(stage===6&&['cup0','cup1'].includes(id)){
   const index=Number(id.slice(-1)),dest=shared[index];
   if(dest.length===3){play('retry');ui('This cup has three. Try the other cup.');return}
   const chosen=6-bitesInMix();play('pizza-place');
   animate('portion',.415,()=>{
    dest.push(chosen);
    if(bitesInMix())ui('',false);else nextStage();
   },{index,chosen});
   return;
  }
  if(instructions[stage][0]!==id){
   play('tap');ui(instructions[stage][2],false);return;
  }
  switch(id){
   case 'fridge':
   case 'cupboard':play('door');animate(id,.67,nextStage);break;
   case 'berries':
   case 'banana':play('collect');animate(id,.884,nextStage);break;
   case 'slice':play('cook');animate(id,.908,nextStage);break;
   case 'mix':play('water');animate(id,1.413,nextStage);break;
   case 'serve':
    play('feed');animate(id,1.95,()=>{
     cheer=2.3;stage=8;play('success');win('picnic');ui();
    });break;
   case 'again':stage=cheer=0;shared.forEach(a=>a.length=0);ui();break;
  }
 }
 function arc(p,a,b,f,height){
  p.lerpVectors(a,b,f);p.y+=height*4*f*(1-f);
 }
 function cupSlot(i,j){
  const a=j*PI*2/3;
  return V(cups[i].position.x+.128*cos(a),cups[i].position.y+.369,cups[i].position.z+.123*sin(a));
 }
 function tick(dt,t){
  clock+=dt;cheer=Math.max(0,cheer-dt);
  if(busy){
   busy.elapsed+=dt;
   if(busy.elapsed>=busy.duration){const {done}=busy;busy=null;done()}
  }
  const id=busy?.id,u=busy?busy.elapsed/busy.duration:0,f=smooth(u),wave=sin(PI*u);
  const resting=id==='bed',serving=id==='serve',rest=resting&&u>.22&&u<.81;
  const mixing=id==='mix',cut=id==='slice';
  const visiting=(id==='fridge'||id==='berries'||id==='cupboard'||id==='banana');
  const close=id==='berries'||id==='banana';
  const progress=id==='berries'||id==='banana'?1-smooth(Math.max(0,u*2-1)):f;
  fridgeDoor.rotation.y=-1.642*(id==='fridge'||id==='berries'?progress:stage===1?1:0);
  cupboardDoor.rotation.y=1.661*(id==='cupboard'||id==='banana'?progress:stage===3?1:0);
  berries.visible=banana.visible=stage<5&&(!cut||u<.53);
  if(id==='berries')arc(berries.position,berryShelf,berryHome,f,.471);
  else berries.position.copy(stage>1?berryHome:berryShelf);
  if(id==='banana')arc(banana.position,bananaShelf,bananaHome,f,.271);
  else banana.position.copy(stage>3?bananaHome:bananaShelf);
  board.visible=stage<6;
  press.visible=stage===4;
  press.position.y=.536-(cut?.241*wave:0);
  bowl.visible=stage<8;
  const centered=stage>5?1:mixing?f:0;
  bowl.position.copy(bowlHome);bowl.position.x-=.99*centered;
  bowl.position.z+=.133*centered;bowl.position.y+=.192*(mixing?wave:0);
  const angle=mixing?f*PI*4:0;
  spoon.position.set(.133*cos(angle),.257,.13*sin(angle));
  spoon.rotation.z=-.4*cos(angle);spoon.rotation.x=.4*sin(angle);
  for(let i=0;i<2;i++){
   const cup=cups[i];
   cup.visible=stage>=6;
   const amount=serving?smooth(Math.min(1,Math.min(u,1-u)*3.57)):0;
   cup.position.copy(cupHomes[i]);
   const host=i?guest:hero,hold=V(host.position.x,1.003,host.position.z+.337);
   cup.position.lerp(hold,amount);
   cup.rotation.x=serving?-.54*wave:0;
  }
  for(let i=0;i<6;i++){
   const fruit=bites[i];
   fruit.visible=stage>=5&&stage<8||cut&&u>=.53;
   if(!fruit.visible)continue;
   const who=shared.findIndex(a=>a.includes(i));
   tapId(fruit,who>=0?'cup'+who:'mix');
   const a=i*PI/3+angle;
   fruit.position.set(-.64+(i%3)*.527,1.04,.578+.297*(i%2));
   fruit.scale.setScalar(.762);
   if(who>=0){
    fruit.position.copy(cupSlot(who,shared[who].indexOf(i)));
    if(serving&&u>.269){
     arc(fruit.position,fruit.position,V(who?.865:-.649,1.232,-.094),smooth(Math.min(1,Math.max(0,(u-.27-i*.034)*3.22))),.207);
     if(u>.571+i*.034)fruit.visible=false;
    }
   }else if(mixing||stage>5){
    const target=V(bowl.position.x+.181*cos(a),bowl.position.y+.308,bowl.position.z+.181*sin(a));
    if(mixing)arc(fruit.position,fruit.position,target,smooth(Math.min(1,Math.max(0,(u-i*.05)*2.19))),.29);
    else fruit.position.copy(target);
    if(id==='portion'&&busy.chosen===i)arc(fruit.position,fruit.position,cupSlot(busy.index,shared[busy.index].length),f,.347);
   }
  }
  // Match the outdoor lighting toggle to the middle of the nap.
  const scale=resting&&!reduced?Math.min(1,Math.abs(u-.22)*12,Math.abs(u-.81)*12):1;
  if(resting&&!switched&&u>=.5){
   switched=true;dusk=sleep()??!dusk;light();play('bird');
  }
  hero.scale.setScalar(scale);
  hero.position.copy(heroHome);hero.rotation.set(0,.21,0);
  duvet.position.y=rest?.91:.6;
  duvet.scale.set(1,rest?1.45:1,rest?.84:1);
  duvet.position.z=rest?.395:.278;
  if(rest){
   hero.position.set(2.1,.857,.159);hero.rotation.set(-PI/2,0,0);
  }else if(visiting){
   const near=(id==='fridge'||id==='berries')?1.067:.125;
   const k=close?1-f:f;
   hero.position.x-=near*k;hero.position.z+=.096*k;
   hero.rotation.y=0.21-(near>1?2.396:3.27)*k;
  }else if(stage===1||stage===3){
   hero.position.x-=stage===1?1.067:.125;hero.position.z+=.096;
   hero.rotation.y=stage===1?-2.186:-3.06;
  }
  const excited=cheer>0;
  hero.userData.tick(t,dt,0,rest?'idle':serving||close?'carry':visiting?'open':cut||mixing?'build':excited?'happy':'idle');
  if(rest)for(const eye of eyes)eye.scale.y=.068;
  guest.userData.tick(t,dt,0,excited?'happy':serving?'talk':stage===0&&clock<2?'wave':'idle');
  pup.userData.tick(t,dt,0,excited?'happy':serving?'eat':'sit');
  for(const [i,m] of sparks.entries()){
   m.visible=cheer>0&&!reduced;
   if(m.visible){
    const pct=1-cheer/2.3;
    m.rotation.z=i+t*4;
    m.position.set(2.058*sin(i*2.16),1.598+1.322*sin(PI*pct)+.482*sin(i)-pct,cos(i)*.519);
   }
  }
  sign.visible=!busy&&stage<8;
  if(sign.visible){
   const slot=shared[0].length<=shared[1].length?-1:1;
   const [x,y,z]=[[-2.2,2.43,-.024],[-2.29,1.936,-.272],[-.732,3.091,-.964],[-.699,2.738,-.949],
    [-.104,1.942,.842],[.999,1.874,.771],[slot*.777,1.82,.703],[.865,1.94,-.271]][stage];
   tapId(sign,stage===6?(slot===-1?'cup0':'cup1'):instructions[stage][0]);
   sign.position.set(x,y+(reduced?0:.046*sin(t*4)),z);
   glow.rotation.y=reduced?0:t*2.3;
  }
 }
 function camera(eye,at,aspect){
  const close=stage>=4&&stage<8&&busy?.id!=='bed';
  const focus=close&&!reduced;
  const nap=busy?.id==='bed'&&!reduced;
  const fov=48;
  const width=nap?4.23:focus?4.39:6.81;
  const radius=Math.max(focus||nap?3.62:4.95,width/(2*Math.tan(fov*PI/360)*aspect));
  const angle=nap?.824:focus?.649:.391;
  if(nap)at.set(1.28,1.025,-.793);
  else at.set(focus?0:-.082,focus?.911:1.129,focus?.433:-.029);
  eye.copy(at).add(V(0,radius*sin(angle),radius*cos(angle)));
  return fov;
 }
 function tap(point,action){
  if(typeof action==='string'&&action.startsWith('kitchen:'))act(action.slice(8));
 }
 function cleanup(){
  hero.scale.setScalar(1);hero.rotation.set(0,0,0);dispose(root);
 }
 tick(0,0);ui();
 return {root,tick,camera,tap,dispose:cleanup,hint:()=>instructions[stage][2],
  get phase(){return busy?.id||instructions[stage][0]},
  get score(){return 6-bitesInMix()}
 };
}
