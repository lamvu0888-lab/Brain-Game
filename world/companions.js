// Three friends from the classic pet album, modeled in metres. They share
// the puppy's origin, carry socket, action names and seating convention.
import {puppy,petTools} from './actors.js';
const {joint,ball,form,cord,ring,peepers,tufts,finish}=petTools;
const {PI,sin,cos,abs,min,max}=Math;
const dark=0x302633,ivory=0xfff0d6,cream=0xffdfb0,rose=0xef817b;
const sides=[-1,1];

export function companion(id='puppy'){
 const panda=id==='panda',cat=id==='kitten',fox=id==='fox';
 if(!panda&&!cat&&!fox)return puppy();
 const root=joint(null,0,0,0,id);
 const rump=joint(root,0,.306,0,'haunches'),body=joint(rump,0,0,.075,'heart');
 const head=joint(body,0,.275,.208,id+' head');
 const tail=joint(rump,0,.024,-.24,'tail');
 const coat=panda?ivory:fox?0xe87229:0xf6ab55;
 const patch=panda?dark:fox?0xab411c:0xc06429;
 const bib=panda?ivory:fox?0xffebcd:0xffe2b5;
 const limb=panda?dark:fox?0x60362e:coat;
 const ears=[],feet=[];
 // Chest and haunches. Rounded shoulders give the cub a broad black band.
 const back=ball(body,coat,0,.015,-.097,panda?.218:.168,panda?.205:.16,.307,0,0,20);
 tufts(body,back,coat,.034,4);
 ball(body,panda?dark:coat,0,.049,.067,panda?.224:.174,.195,.183,0,.22,16);
 ball(body,bib,0,.032,.146,.14,.181,.137,0,.21,16);
 for(const s of sides){
   ball(body,panda?dark:coat,s*(panda?.116:.09),.005,-.255,panda?.115:.095,.134,.125,.08*s,.11);
   if(!panda)cord(body,bib,.045,[[s*.077,.09,.214],[s*.088,.01,.246],[s*.05,-.095,.248]],.07);
   if(cat)for(let i=0;i<3;i++){
     const z=-.06-.077*i;
     const k=Math.sqrt(1-((z+.097)/.307)**2);
     cord(body,patch,.015,[[0,.01+.16*k,z],[s*.094*k,.014+.128*k,z],[s*.148*k,.013+.069*k,z-.009]],.12);
   }
 }
 const band=fox?0x0a978c:panda?0xed4c4e:0x5180ce;
 ring(body,band,0,.122,.114,panda?.217:.176,.034,.95,.229);
 ring(body,0xffbf4a,0,.061,.306,.018,.006,1,PI/2);
 ball(body,0xffbc34,0,.024,.31,.036,.037,.021);
 ball(body,0xfff1a5,-.012,.035,.329,.009);
 if(panda){
   tufts(tail,ball(tail,ivory,0,.025,-.085,.085,.088,.086),ivory,.025,3);
 }else if(cat){
   // Tall striped hook with a pale tip.
   const curve=[[0,0,0],[.015,.066,-.13],[.043,.19,-.193],[.067,.35,-.18],[.086,.447,-.154],[.141,.474,-.125],[.19,.423,-.118]];
   cord(tail,coat,.051,curve.slice(0,-1),.64,12,24);
   for(const [x,y,z] of [[.026,.115,-.168],[.048,.226,-.195],[.066,.331,-.184]]){
     ball(tail,patch,x,y,z,.053,.034,.054);
   }
   cord(tail,bib,.046,curve.slice(4),.87,10);
   ball(tail,bib,.19,.423,-.118,.041);
 }else{
   const bush=form(tail,coat,[[-.04,.038,.036],[.048,.102,.122,0,-.094],[.152,.144,.174,0,-.177],[.249,.135,.152,0,-.227],[.306,.095,.091,0,-.254]],18);
   tufts(tail,bush,coat,.049,3);
   const tip=form(tail,ivory,[[.226,.098,.106,0,-.234],[.258,.135,.156,0,-.23],[.345,.117,.122,0,-.254],[.427,.067,.078,0,-.249],[.498,.009,.008,0,-.193]],18);
   tufts(tail,tip,ivory,.043,4);
   for(const s of sides)cord(tail,ivory,.043,[[s*.052,.288,-.34],[s*.074,.239,-.36],[s*.062,.198,-.356]],.025);
 }
 const cheek=panda?.286:fox?.262:.241;
 const skull=form(head,coat,[[-.196,.057,.063,0,.026],[-.164,.155,.128],[-.111,cheek*.9,.183],[-.043,cheek,.214],[.036,cheek*.96,.218],[.132,cheek*.855,.192],[.205,cheek*.602,.134],[.245,.074,.071],[.251,.02,.021]],26);
 tufts(head,skull,coat,.032,3);
 for(const s of sides){
   if(panda){
     ball(head,dark,s*.119,.008,.183,.072,.116,.034,s*.624,0,18);
     ball(head,0xeb9b91,s*.167,-.082,.159,.033,.014,.013,-s*.22);
   }else{
     ball(head,bib,s*.108,-.1,.123,.126,.06,.074,s*.273,0,16);
     cord(head,bib,.058,[[s*.119,-.103,.123],[s*.183,-.092,.098],[s*(fox?.287:.254),-.044,.026]],.042,8);
     cord(head,coat,.041,[[s*.178,-.025,.121],[s*.219,-.03,.092],[s*(fox?.276:.253),-.004,.038]],.08);
     cord(head,fox?cream:patch,.012,[[s*.073,.093,.19],[s*.103,.097,.18],[s*.137,.083,.163]],.13);
   }
   const ear=joint(head,s*(panda?.206:.153),.143,-.012,'ear');
   if(panda){
     tufts(ear,ball(ear,dark,s*.015,.033,-.018,.096,.096,.069,0,0,16),dark,.023,4);
     ball(ear,0x654350,s*.013,.035,.033,.059,.06,.03);
   }else{
     const h=cat?.209:.244;
     const upright=form(ear,fox?dark:coat,[[-.07,.104,.083],[.019,.11,.079],[.106,.074,.055,s*.028],[h-.023,.031,.029,s*.049],[h,.009,.011,s*.052]],16);
     tufts(ear,upright,fox?dark:coat,.026,4);
     form(ear,fox?0xb24c29:patch,[[.008,.091,.017,0,.069],[.103,.063,.018,s*.027,.051],[h-.023,.009,.009,s*.05,.028]],12);
     form(ear,fox?cream:rose,[[.024,.071,.012,0,.079],[.098,.046,.019,s*.028,.063],[h-.052,.007,.006,s*.047,.046]],12);
     for(let i=0;i<3;i++)cord(ear,ivory,.012,[[s*(.029+i*.013),.031,.085],[s*(.035+i*.014),.071+.016*i,.081]],.06,5,3);
   }
   ears.push({ear,s});
 }
 if(cat){
   for(let i=-2;i<=2;i++){
     const r=abs(i);
     cord(head,patch,.017,[[i*.051,.208,.129-r*r*.012],[i*.061,.159,.171-r*r*.011],[i*.051,.098+r*.019,.203-r*r*.012]],.12);
   }
   for(const s of sides)for(const i of [-1,1]){
     cord(head,patch,.013,[[s*.207,.008+i*.021,.112],[s*.183,-.011+i*.014,.145],[s*.171,-.018+i*.012,.159]],.1);
     cord(head,cream,.004,[[s*.095,-.097+i*.016,.239],[s*.191,-.098+i*.026,.248],[s*.273,-.095+i*.04,.22]],.09,5);
   }
 }
 const blink=peepers(head,panda?.109:.104,panda?.008:.003,panda?.214:.198,cat?1.09:1,cat?0x64893e:panda?0x7f553d:0x9d461a,true);
 const snout=fox?.303:cat?.245:.25;
 ball(head,bib,0,-.114,.177,.114,.074,.068);
 for(const s of sides){
   ball(head,bib,s*.049,-.084,snout-.062,.077,.052,.073,.15*s,0,16);
   cord(head,0x602833,.005,[[0,-.101,snout+.003],[s*.037,-.118,snout+.002],[s*.069,-.112,snout-.002],[s*.088,-.099,snout-.011]],.27);
 }
 const nose=cat?0xbd4d55:dark;
 form(head,nose,[[-.094,.009,.011,0,snout],[-.069,.034,.025,0,snout+.011],[-.051,cat?.034:.046,.029,0,snout+.008],[-.039,.022,.012,0,snout]],14);
 ball(head,cat?0xffaf9e:0x85656a,-.012,-.051,snout+.036,.013,.005,.005);
 const tongue=joint(head,0,-.105,snout-.001,'tongue');
 ball(tongue,0xec657b,0,-.017,0,.035,.033,.013);
 Object.defineProperty(root.userData,'mouth',{value:joint(head,0,-.118,snout+.019,'fetch grip')});
 for(const s of sides)for(const front of [true,false]){
   const leg=joint(rump,s*(panda?.126:.102),.012,front?.17:-.182,'pup leg');
   const paw=joint(leg,0,-.12,0,'pup paw');
   const w=panda?.095:.072;
   ball(leg,panda?dark:coat,0,-.047,0,w,.124,w+.003);
   form(paw,limb,[[-.139,w*.79,w*.84],[-.032,w*.86,w*.89],[.031,w*.9,w*.92]],12);
   if(cat)ring(paw,patch,0,-.026,0,.062,.011);
   ball(paw,cat?bib:limb,0,-.14,.022,w*1.09,.06,.091);
   for(let j=-1;j<=1;j++)ball(paw,cat?ivory:panda?0x443340:0x724036,j*w*.5,-.158,.078-.012*abs(j),w*.46,.04,.046,0,0,9);
   feet.push({leg,paw,front,sign:s*(front?1:-1)});
 }
 let step=0,gait=0,seat=0,dip=0;
 return finish(root,(t,dt,speed=0,action='idle')=>{
   const happy=['happy','pet','brush'].includes(action);
   const running=action==='run'||speed>2.5,carry=action==='carry';
   const damp=dt?1-Math.exp(-12*dt):1;
   gait+=damp*((speed>.05?min(1,speed/1.2):action==='walk'||running?1:0)-gait);
   seat+=damp*((action==='sit'?1:0)-seat);
   dip+=damp*((action==='eat'?1:0)-dip);
   step+=dt*((panda?6:fox?9:8)+min(3.6,speed)*2.25);
   const wave=gait*sin(step),rock=sin(t*(happy?7:2.1)),bounce=abs(wave);
   rump.position.y=.306+.022*bounce+.004*sin(3*t)-.084*seat+(action==='jump'?.24*abs(sin(t*5)):happy?.024*abs(rock):0);
   rump.rotation.x=-.4*seat;
   body.position.y=panda?.026*seat:0;
   body.rotation.x=.021*sin(t*3.9)+dip*.39;
   body.rotation.z=panda?.114*wave+.068*rock:.044*wave;
   head.rotation.set(-.109+.041*sin(3*t)+dip*(.91+.085*sin(14*t))+.33*seat-(happy?.112:0),
      (1-gait)*.214*sin(t*1.62),rock*(cat||happy?.161:.087)+wave*.026);
   head.position.y=.274-dip*.096+.004*sin(t*4.2);
   head.position.z=.208+dip*(fox?.066:.11);
   tongue.visible=happy&&!carry;
   tongue.scale.y=.83+.16*sin(t*8);
   tail.rotation.set((fox?.17:0)+seat*.31+.098*wave,.26*rock,(fox?.58:cat?.41:.14)*rock);
   for(const {ear,s} of ears){
     const twitch=max(0,sin(2.7*t+s))**20;
     ear.rotation.set(.117*gait+.158*twitch,.18*s*twitch,-s*(.121+.062*wave+.192*twitch+(happy?.13:0)));
   }
   for(const {leg,paw,sign,front} of feet){
     const lift=gait*max(0,cos(step)*sign);
     leg.rotation.x=-sign*wave*(running?.774:.495)-lift*.386+seat*(front?.35:-1.14);
     paw.rotation.x=lift*.654+(front?0:1.62*seat);
     leg.position.y=.012+seat*(front?.021:.049)+lift*.057-(1-lift)*.037*bounce;
   }
   blink(t+1.12);
 },true);
}
