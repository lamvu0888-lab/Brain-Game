// Sunbeam's field sets. One instance stream per silhouette, deterministic surface
// paintings and a few moving groups. All resources belong to the enclosing stage.
const {cos,sin,PI,sqrt}=Math, tau=PI*2;
export function landscape(s,name){
 const {T,root,low,reduced}=s;
 let seed=39123;
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const pick=a=>a[Math.trunc(rnd()*a.length)];
 const sea=['ice','harbor','beach'].includes(name),ice=name==='ice',seaZ=-3.65;
 const room=['bakery','market','library','workshop','laboratory'].includes(name);
 const stone=['station','castle','village'].includes(name), cave=name==='cave',space=name==='space',mars=name==='mars';
 const sand=name==='beach'||mars||cave, grass=!sea&&!room&&!stone&&!space&&!sand;
 const honey=0xb86539,chestnut=0x7b4230,ink=0x302539,butter=0xffce73,cream=0xffeac6,
  copper=0xba6140,sky=0xa7edf8,metal=0x344d62,red=0xc13c46,blue=0x277ea0,green=0x329275;
 const garden=[0x739e37,0x39784c,0x82ac35,0xb3c744,0x5a942e],bleu=[0x224f48,0x417553,0x5c9540,0x3e874c];
 const bloom=[0xffdb4b,0xffe0ec,0xc277ed,0xf46178,0xfff7cb];
 function texture(n,paint){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=n;
  paint(canvas.getContext('2d',{willReadFrequently:true}),n);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=low?1:4;return tex;
 }
 const shape=new Map(),matte=new T.MeshStandardMaterial({vertexColors:false,roughness:.84});
 const sunlit=new T.MeshBasicMaterial({toneMapped:false});
 const up=new T.Vector3(0,1,0),rot=new T.Quaternion(),pos=new T.Vector3(),scale=new T.Vector3(),angles=new T.Euler(),color=new T.Color();
 const animate=fn=>{if(!reduced)s.tick(fn)};
 function geometry(k){
  if(!shape.has(k))shape.set(k,({
   b:()=>new T.BoxGeometry(),s:()=>new T.SphereGeometry(1,low?7:9,low?5:6),
   e:()=>new T.SphereGeometry(1,6,4),p:()=>new T.CylinderGeometry(1,1,1,low?9:14),
   c:()=>new T.CylinderGeometry(.04,1,1,10),r:()=>new T.TorusGeometry(1,.098,5,20),
   f:()=>new T.CylinderGeometry(.7,1,1,8),o:()=>new T.DodecahedronGeometry(1),
   t:()=>new T.ConeGeometry(1,1,4,1,false,PI/4)
  })[k]());
  return shape.get(k);
 }
 function batch(base){
  const streams=new Map();
  function piece(k,x,y,z,w,h,d,tint,ax=0,ay=0,az=0,light=false){
   const key=k+(light?'*':'');
   if(!streams.has(key))streams.set(key,{k,light,all:[]});
   if(ax?.isQuaternion)rot.copy(ax);else rot.setFromEuler(angles.set(ax,ay,az,'YXZ'));
   streams.get(key).all.push([new T.Matrix4().compose(pos.set(x,y,z),rot,scale.set(w,h,d)),tint]);
  }
  function rod(x,y,z,X,Y,Z,r,tint){
   pos.set(X-x,Y-y,Z-z);
   const h=pos.length();if(h<.001)return;
   piece('p',(x+X)/2,(y+Y)/2,(z+Z)/2,r,h,r,tint,rot.setFromUnitVectors(up,pos.normalize()));
  }
  function finish(){
   for(const {k,light,all} of streams.values()){
    const mesh=new T.InstancedMesh(geometry(k),light?sunlit:matte,all.length);
    for(let i=0;i<all.length;i++){
     const [m,c]=all[i];mesh.setMatrixAt(i,m);mesh.setColorAt(i,color.set(c));
    }
    mesh.castShadow=mesh.receiveShadow=!light;base.add(mesh);
   }
  }
  return {piece,rod,finish};
 }
 const {piece,rod,finish}=batch(root),box=(...a)=>piece('b',...a),orb=(...a)=>piece('s',...a),bud=(...a)=>piece('e',...a);
 const glow=(k,x,y,z,w,h,d,tint)=>piece(k,x,y,z,w,h,d,tint,0,0,0,true);
 const disk=(x,y,z,r,h,col)=>piece('p',x,y,z,r,h,r,col);
 const shade=[];
 function contact(x,z,a,b,p=.45){shade.push([x,z,a,b,p])}
 function wash(g,x,y,w,h,tint,alpha=1){
  g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha=alpha;
  const v=g.createRadialGradient(0,0,0,0,0,1);v.addColorStop(0,tint);v.addColorStop(1,tint+'00');
  g.fillStyle=v;g.fillRect(-1,-1,2,2);g.restore();
 }
 // Paint a 16 metre foreground. The near surface stays quiet for the question.
 function floorMap(g,n){
  const wood=room&&name!=='laboratory'||name==='harbor';
  const base=grass?(name==='forest'?'#598642':'#8aaf46'):ice?'#b5d9ec':space?'#172f54':
    sand?(mars?'#c56e4c':cave?'#816072':'#e5bd7d'):stone?'#85777b':wood?'#774537':'#68999b';
  g.scale(n/16,n/16);g.translate(8,8);
  g.fillStyle=base;g.fillRect(-8,-8,16,16);
  const slab=(x,y,w,h,r,c)=>{
   g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
  };
  if(wood||stone||name==='laboratory'){
   const woodTones={
    bakery:['#ca874a','#c98049','#da9657','#ce8853'],
    market:['#c48048','#c48053','#cb8d51'],
    workshop:['#a66545','#a96844','#a46743'],
    library:['#864333','#934d39','#a6533a'],
    harbor:['#c38755','#b6774b','#b97643']
   };
   const tones=wood?woodTones[name]:stone?(name==='castle'?['#af93a0','#bd9e9e','#ba99a2','#aa90a1']:['#c2a78c','#c8ac92','#c4a78f','#c8ad99']):['#8ac0bf','#8fbcb9','#84bbb6'];
   const w=wood?5.64:stone?1.05:1.52,h=wood?.66:stone?.56:1.52;
   for(let row=0;row*h<16;row++){
    const y=row*h-8;
    for(let x=-8-(wood?rnd()*w:stone?(row%2)*w*.5:0);x<8;x+=w){
     slab(x+.009,y+.009,w-.018,h-.018,wood?.014:.05,pick(tones));
     slab(x+.05,y+.013,w-.1,.021,.01,'#fff5c43b');
     slab(x+.045,y+h-.042,w-.09,.035,.015,'#61262a35');
     if(wood){
      for(let i=0;i<20;i++){
       const Y=y+.03+rnd()*(h-.06);
       g.strokeStyle=rnd()<.5?'#6a311f1c':'#fff0b612';g.lineWidth=.004+rnd()*.022;
       g.beginPath();g.moveTo(x+.04,Y);g.bezierCurveTo(x+2,Y+.06*rnd(),x+3,Y-.05*rnd(),x+w-.04,Y);g.stroke();
      }
      for(const a of [.16,w-.16])for(const b of [.12,h-.12]){
       slab(x+a,y+b,.042,.046,.02,'#562c2872');slab(x+a,y+b+.03,.04,.018,.01,'#ffe4aa91');
      }
     }
    }
   }
   if(name==='workshop'||name==='library'){
    const rug=name==='library';
    slab(-5,-3.28,10,6.56,.26,rug?'#853047':'#205665');
    for(let j=0;j<3;j++){
     const pad=j*.061;
     g.strokeStyle='#f5c58b';g.lineWidth=j===1?.041:.013;
     g.beginPath();g.roundRect(-4.87+pad,-3.15+pad,9.74-pad*2,6.3-pad*2,.21);g.stroke();
    }
    if(!rug)for(let j=0;j<2;j++){
     g.save();g.rotate(j*PI/2);g.fillStyle='#c6ebe916';
     const L=j?4.65:2.85,W=j?2.83:4.62;
     for(let p=-L;p<L;p+=.29)g.fillRect(-W,p,W*2,.015);
     g.restore();
    }
   }
  }else{
   if(space||ice){
    g.strokeStyle=ice?'#f4ffff5f':'#70bcff2b';g.lineWidth=.026;
    for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
     g.beginPath();for(let k=0;k<=6;k++)g.lineTo(i*1.5+cos(k*PI/3),sqrt(3)*(j+(i%2)/2)+sin(k*PI/3));g.stroke();
    }
   }
   if(space)for(const r of [3.39,3.49,3.64]){
    g.strokeStyle=r===3.49?'#71ddff':'#519ae0';g.lineWidth=.032;
    g.beginPath();g.ellipse(0,0,r*1.5,r,0,0,tau);g.stroke();
   }
   if(grass){
    for(let i=0;i<(low?86:149);i++){
     const p=rnd();
     wash(g,rnd()*16-8,rnd()*16-8,1+p,1.2*p+.2,rnd()>.47?'#e2d747':'#265543',.39);
    }
    if(name==='village'||name==='orchard'||name==='garden')wash(g,0,.6,4.5,4.9,'#ebc570',.38);
    for(let i=0;i<(low?1350:5100);i++){
     const x=rnd()*16-8,y=rnd()*16-8;
     g.fillStyle=pick(['#e6db6849','#c1d85439','#23462239','#08392f28']);
     g.beginPath();g.moveTo(x,y);g.lineTo(x-.05,y-.069);g.lineTo(x+.025,y-.01);g.lineTo(x+.057,y-.082);g.lineTo(x+.046,y+.008);g.fill();
    }
   }
   if(sand){
    for(let i=0;i<87;i++)wash(g,rnd()*16-8,rnd()*16-8,1+rnd()*2,.12+rnd()*.6,rnd()>.54?'#ffea9e':'#4a2342',.14);
   }
  }
  // Ambient shadow gradients, dappled sunlight and surface grain.
  wash(g,0,-.4,4.3,3.2,room?'#fff0ae':'#ffe991',space?.02:.115);
  for(const x of [-6,6])wash(g,x,-3,3.25,9,'#311d41',.42);
  if(grass||room||stone)wash(g,0,-4.6,11,2.7,'#341c44',.58);
  if(grass)for(let i=0;i<(low?53:103);i++){
   const x=(rnd()>.5?1:-1)*(1.5+rnd()*4);
   wash(g,x,-4+6*rnd(),.12+.56*rnd(),.06+.31*rnd(),'#fff48e',.16);
  }
  for(const [x,z,a,b,p] of shade)wash(g,x,z,a,b,'#231334',p);
  const im=g.getImageData(0,0,n,n);
  for(let i=0;i<im.data.length;i+=4){
   const f=(rnd()-.5)*(room?10:space?4:16);
   im.data[i]+=f;im.data[i+1]+=f;im.data[i+2]+=f;
  }
  g.putImageData(im,0,0);
 }
 function floor(){
  // Extend beyond the initial framing for phone landscape and camera orbits.
  const map=texture(low?512:896,floorMap);
  map.wrapS=map.wrapT=T.MirroredRepeatWrapping;
  const ext=space?8:32;
  const geo=new T.PlaneGeometry(2*ext,2*ext,3,3),P=geo.attributes.position,U=geo.attributes.uv;
  for(let i=0;i<P.count;i++){
   const a=i%4,b=Math.floor(i/4),X=[-ext,-8,8,ext][a],Y=[sea?-seaZ:ext,sea?3:8,-8,-ext][b];
   P.setXY(i,X,Y);
   U.setXY(i,room?[-.138,0,1,1.138][a]:.5+X/16,room?[1.198,1,0,-.198][b]:.5+Y/16);
  }
  const plane=new T.Mesh(geo,new T.MeshStandardMaterial({map,roughness:ice?.26:room?.55:.91}));
  plane.rotation.x=-PI/2;plane.position.y=-.008;plane.receiveShadow=true;root.add(plane);
  if(sea)box(0,-.355,seaZ+.11,63.98,.68,.22,name==='harbor'?chestnut:ice?0x82bada:0xdeb077);
  if(space){
   for(const side of [-1,1]){
    box(side*7.9,-.077,0,.178,.216,16,metal);
    glow('b',side*7.9,.035,0,.068,.026,16,sky);
   }
   box(0,-.077,-7.91,16,.216,.178,metal);glow('b',0,.035,-7.91,16,.026,.086,sky);
  }
 }
 function flowers(x,z,k=1){
  contact(x,z,.59*k,.22*k);
  const y=.28*k;
  for(let i=-1;i<=1;i++){
   const col=pick(bloom),X=x+i*.2*k,Y=y*(1.04+.31*rnd());
   bud(X,.095*k,z,.058*k,.22*k,.06*k,pick(garden),0,0,-i*.6);
   for(let j=0;j<4;j++)bud(X+k*.061*cos(j*PI/2),Y+.05*k*sin(j*PI/2),z+.02*sin(j*PI/2),.05*k,.044*k,.04*k,col);
   bud(X,Y,z+.033*k,.04*k,.04*k,.03*k,butter);
  }
 }
 function tree(x,z,k,pine=false){
  contact(x,z,2*k,1.2*k);
  const wood=0x75412b;
  piece('f',x,k*.91,z,.23*k,k*1.92,.23*k,wood,0,0,-.078);
  for(const i of [-1,1])rod(x+.06*k,1.04*k,z,x+i*.79*k,1.96*k,z,.104*k,wood);
  if(pine){
   for(let i=0;i<4;i++){
    const r=k*(1.26-i*.215);
    piece('c',x,(1.53+i*.62)*k,z,r,1.91*k,r,[0x224e44,0x266958,0x398259,0x71a535][i]);
   }
  }else{
   const leaves=name==='forest'?bleu:garden;
   for(let j=0;j<10;j++){
    const h=j>=6,b=j*.4*PI,r=(h?.6:1.22)*k;
    const X=x+cos(b)*r,Y=k*(h?3.22:2.4)+.37*rnd(),Z=z+sin(b)*r*.74;
    orb(X,Y,Z,.97*k,.86*k,.85*k,h?leaves[2+j%2]:pick(leaves));
    for(let m=0;m<(low?1:3);m++){
     const a=rnd()*tau,d=.17+.61*rnd();
     bud(X+k*d*cos(a),Y+.9*k*d*sin(a),Z+k*.78*sqrt(1-d*d),.19*k,.115*k,.16*k,pick(leaves),0,0,rnd()*2-1);
    }
   }
  }
 }
 function hillLayer(land,coast=false){
  for(let i=-4;i<=4;i++){
   const h=4+rnd()*6,z=-27-rnd()*7;
   piece('c',i*7,-1,z,8,h*2+3,10,pick(land));
   if(ice||name==='station')piece('c',i*7,.65+h*.78,z,2.22,h*.48,2.61,0xe3f5ff);
   if(!mars){
    const y=6.6+rnd()*3.58;
    for(let n=-2;n<=2;n++)glow('e',i*8+n*1.35,y,-28,2.16,.58+(2-Math.abs(n))*.531,1.61,0xfffdfa);
   }
   orb(i*6,-.74,-18-rnd()*4,6+rnd()*6,1.6+rnd()*(coast?1.8:3.75),4,pick(land));
  }
 }
 function house(x,z,k,roof,body){
  const part=(X,Y,Z,w,h,d,col,a=0)=>box(x+X*k,Y*k,z+Z*k,w*k,h*k,d*k,col,0,0,a);
  part(0,1,0,2.82,2,2.2,body);
  for(const i of [-1,1]){
   part(i*.8,2.41,0,1.99,.23,2.63,roof,-i*.52);
   for(let j=0;j<4;j++)part(i*(.25+.39*j),2.87-j*.22,0,.12,.105,2.68,roof,-i*.52);
   part(i*1.29,1,1.15,.14,2.04,.13,chestnut);
   part(i*.91,1.06,1.13,.58,.82,.12,chestnut);
   part(i*.91,1.06,1.2,.44,.67,.05,butter);
   part(i*.91,1.06,1.25,.035,.7,.035,chestnut);
   part(i*.91,1.09,1.25,.44,.035,.035,chestnut);
  }
  piece('t',x,2.5*k,z,1.95*k,k,1.55*k,body);
  part(0,1.96,1.15,2.8,.15,.17,chestnut);
  part(0,.73,1.14,.74,1.45,.14,chestnut);
  part(0,.65,1.25,.55,1.28,.12,blue);
  part(-.98,2.55,-.17,.37,1.41,.44,copper);
  part(-.98,3.28,-.17,.53,.16,.58,chestnut);
  contact(x,z,2.87*k,1.44*k);
 }
 function glasshouse(){
  // The nursery has a sunlit gable roof and a pair of open green doors.
  const x=.52,z=-8.06,w=2.66,eave=2.49;
  box(x,1.13,z,2*w,2.29,2.42,0x61abc3);
  box(x,.32,z+1.29,2*w+.13,.65,.23,cream);
  for(let i=0;i<7;i++){
   const X=x-w+i*w/3;
   box(X,1.25,z+1.26,.074,eave,.17,cream);
   if(i<6){
    const c=i%2?0x9bdddd:0x83c9d0;
    box(X+w/6,1.517,z+1.222,w/3-.067,1.681,.07,c);
    for(let j=0;j<3;j++)bud(X+w/6+j*.139-.14,.73,z+1.27,.092,.283,.073,pick(garden),0,0,.38-j*.33);
   }
  }
  for(const side of [-1,1]){
   const X=x+side*w*.5;
   box(X,eave+.452,z,2.88,.106,2.71,0x4cb3bd,0,0,-side*.38);
   box(X,eave+.452,z+1.335,2.97,.132,.146,cream,0,0,-side*.38);
   for(let j=0;j<3;j++)box(x+side*w*j/3,eave+.926-j*.33,z,.099,.151,2.71,cream);
   box(x+side*.709,1.159,z+1.536,.674,2.31,.12,0x188467,0,-side*.461);
   box(x+side*.669,1.66,z+1.612,.511,.868,.085,0xc8eff1,0,-side*.461);
  }
  box(x,eave-.06,z+1.31,2*w+.17,.123,.16,cream);
  box(x,1.177,z+1.396,1.01,2.36,.12,0x314f42);
  contact(x,z+1.21,3.94,1.24);
 }
 function windmill(){
  const x=-1.96,z=-10.59;
  piece('f',x,1.87,z,1.092,3.82,1.092,0xf2d198);
  piece('c',x,4.568,z,1.128,1.607,1.128,0xb64230);
  disk(x,3.841,z,1.088,.214,chestnut);
  box(x,.697,z+.957,.597,1.416,.24,0x3d7358);
  const rotor=new T.Group();root.add(rotor);
  rotor.position.set(x,3.437,z+1.31);
  const b=batch(rotor);
  for(let j=0;j<4;j++){
   const a=j*PI/2;
   b.piece('b',cos(a)*.927,sin(a)*.927,0,1.934,.092,.089,chestnut,0,0,a);
   b.piece('b',cos(a)*1.29,sin(a)*1.29,-.069,1.219,.382,.055,cream,0,0,a);
   for(let k=0;k<4;k++){
    const d=.724+k*.375;
    b.piece('b',cos(a)*d,sin(a)*d,0,.05,.398,.061,honey,0,0,a);
   }
  }
  b.piece('s',0,0,0,.208,.208,.181,copper);b.finish();
  rotor.rotation.z=.536;animate(t=>{rotor.rotation.z=.536-t*.213});
 }
 function country(){
  hillLayer([0x73a48a,0x688bc0,0x508496]);
  const woods=name==='forest';
  for(let j=-5;j<=5;j++)tree(j*2.6,-12-rnd()*4,.71+rnd()*.73,true);
  if(name==='garden')glasshouse();
  else if(!woods){
   windmill();
   house(1.43,-8.36,1.22,0xb23b35,0xffc674);
  }
  for(const n of [-1,1]){
   tree(n*5.13,-5.92,1.47,woods);
   tree(n*3.76,-5.76,1.04);
   if(woods){
    tree(n*2.15,-9.83,1.75,true);
    tree(n*6.56,-1.35,1.16,true);
    for(let j=0;j<4;j++){
     const x=n*(5.16+.285*j),z=-1.61+.47*j,k=.181+.14*rnd();
     disk(x,k*.54,z,k*.26,k,cream);
     orb(x,k,z,k*.74,k*.391,k*.74,0xcb5b33);
     contact(x,z,k,k*.89);
    }
   }else{
    const x=n*3.98;
    for(const y of [.37,.7])box(x,y,-4.03,5.75,.14,.16,cream);
    for(let i=-3;i<=3;i++){
     const X=x+i*.91;
     box(X,.49,-3.94,.216,1,.24,0xe0b676);
     piece('t',X,1.065,-3.94,.167,.15,.175,cream);contact(X,-3.94,.45,.37);
    }
    if(name==='garden'){
     if(n===1)for(let t=0;t<8;t++){
      const a=PI*t/8;
      rod(1.08*cos(a),1.8+1.08*sin(a),-4.02,1.08*cos(a+PI/8),1.8+1.08*sin(a+PI/8),-4.02,.071,cream);
     }
     rod(n*1.08,.5,-4.02,n*1.08,1.8,-4.02,.078,cream);
     for(let i=0;i<10;i++)bud(n*1.08,1+.116*i,-3.93,.115,.137,.115,i%2?pick(garden):pick(bloom));
    }
   }
   for(let j=0;j<6;j++){
    const x=n*(6.36+j*1.53),z=-4.8+rnd()*.52;
    const height=1.31+rnd()*.32;
    if(j%2)tree(x,z-4.7,height,true);
    orb(x,.01,z,1.32,height*.68,1.6,pick(bleu));
    contact(x,z,1.99,1.91);
   }
   for(let j=0;j<8;j++){
    const x=n*(6.74+.38*sin(j*2.4)),z=-3.52+j*1.16;
    orb(x,.03,z,.92,.47+rnd()*.36,.83,pick(woods?bleu:garden));
    contact(x,z,1.3,1.17);
   }
   for(let j=0;j<12;j++){
    const x=n*(1.54+j*.47),z=-3.56-rnd()*.31;
    const r=.29+rnd()*.31;
    orb(x,.09,z,r,.76*r,.8*r,pick(woods?bleu:garden));
    contact(x,z,.85,.41);
    if(j%(low?4:2)===0)flowers(x,-3.25,1.16);
   }
   for(let j=0;j<10;j++){
    const x=n*(5.31+rnd()*.53),z=-2+j*.66;
    if(j%3===0)flowers(x,z,.74);
    else {
     contact(x,z,.3,.16);
     for(let a=-1;a<2;a++)bud(x+a*.094,.081,z,.059,.154,.084,pick(garden),0,0,-a*.6);
    }
   }
  }
  for(let j=0;j<7;j++){
   const x=.13+.35*sin(j*.72),z=-3.38-j*.46;
   piece('p',x,.01,z,.55,.05,.22,pick([0xd4b38e,0xdccca9,0xc9956f]),0,.25*sin(j));
   contact(x,z,.83,.33);
  }
  if(!low&&!reduced){
   const f=new T.Group();root.add(f);
   const wings=[];
   for(const n of [-1,1]){
    const a=new T.Group();f.add(a);wings.push(a);
    const b=batch(a);
    b.piece('e',n*.118,0,-.04,.123,.028,.08,0xffcc44,0,n*.55);
    b.piece('e',n*.078,0,.074,.08,.021,.064,0xe86125);
    b.finish();
   }
   animate(t=>{
    f.position.set(2.8*cos(.48*t),.97+.27*sin(1.6*t),-3.93-.58*sin(.84*t));
    f.rotation.y=1.4*sin(.48*t);f.rotation.x=.3;
    wings[0].rotation.z=-(wings[1].rotation.z=.68+.61*sin(t*17));
   });
  }
 }
 function pier(){
  hillLayer(ice?[0xbbe1e6,0x84b4d3,0x6383ab]:[0x549ea2,0x58a497,0x72b499],true);
  const levels=ice?[0x7ac2da,0x4a9abe,0xcaf4ff]:[0x45bdc6,0x248da4,0xb7f8ee];
  box(0,-.32,-13,66,.14,55,levels[1]);
  const ripple=new T.Group();root.add(ripple);
  const waves=batch(ripple);
  for(let i=0;i<140;i++)waves.piece('e',rnd()*26-13,-.25,-3.92-rnd()*13,.23+rnd()*.89,.013,.038+rnd()*.045,pick(levels));
  waves.finish();animate(t=>{ripple.position.x=sin(t*.79)*.42});
  for(const side of [-1,1]){
   for(let i=0;i<6;i++){
    const x=side*(2.67+i*.64),z=-4.1-.9*rnd(),r=.54+rnd()*.58;
    piece('o',x,-.27,z,r,r*.71,r,pick(ice?[0xf3faff,0xafd7ed]:[0x9c8780,0xb2a086,0x8d7e83]),0,i);
   }
   if(name==='harbor'){
    for(const x of [2.7,4.36,6]){
     disk(x*side,.19,-3.55,.17,1.4,chestnut);
     disk(x*side,.91,-3.55,.176,.05,0xd69b68);
     for(const y of [.69,.78])disk(x*side,y,-3.55,.186,.068,cream);
    }
    rod(side*2.69,.72,-3.55,side*3.6,.44,-3.55,.044,honey);
    rod(side*3.6,.44,-3.55,side*4.36,.72,-3.55,.044,honey);
    piece('r',side*2.92,.44,-3.33,.4,.4,.84,0xe8532d);
    for(let j=0;j<4;j++)box(side*2.92+cos(j*PI/2)*.398,.44+sin(j*PI/2)*.398,-3.33,.112,.12,.174,cream);
   }
   if(name==='beach'){
    const x=side*4.95;
    rod(x,.03,-3.22,x*.84,3.15,-3.61,.112,chestnut);
    for(let i=0;i<10;i++){
     const a=tau*i/10;
     orb(x*.84+.84*cos(a),3.15+rnd()*.33,-3.61-.84*sin(a),1.05,.11,.29,pick(garden),0,a,.29*sin(a*3));
    }
    for(let i=0;i<8;i++)bud(x+rnd()*.84-.42,.21,-2.78-rnd()*.44,.11,.4,.08,pick(garden),0,-.5,i*.32-1.12);
    for(let i=0;i<13;i++){
     const X=side*(6.14+rnd()*3.25),Z=rnd()*5-3;
     const r=.095+rnd()*.29;
     piece('o',X,.012,Z,r,r*.64,r,pick([0xb47c66,0xba8e75,0xe8b78a]),0,i);
     contact(X,Z,r*1.74,r*1.17);
    }
   }
  }
  if(!ice){
   const boat=new T.Group();root.add(boat);const b=batch(boat);
   b.piece('s',0,0,0,1.19,.32,.56,0x823c28);
   b.piece('s',0,.14,0,1.14,.23,.52,cream);
   b.piece('p',0,1.25,0,.048,2.31,.048,chestnut);
   b.piece('t',.42,1.4,0,.57,1.77,.09,0xfffae1,0,0,.34);
   b.piece('t',-.53,1.18,0,.53,1.33,.1,0xee7141,0,0,-.47);
   b.piece('b',.27,2.27,0,.54,.25,.041,red);
   b.finish();
   const cruise=t=>{boat.position.set(1.45*sin(t*.22),-.24+.037*sin(t*1.75),-7.72);boat.rotation.z=.044*cos(t*1.86)};
   cruise(0);animate(cruise);
  }else{
   for(let j=0;j<8;j++){
    const x=2.36*j-8.2;
    piece('f',x,.046,-8-rnd()*2,1.456,.61+rnd()*.75,1.089+rnd()*.31,0xcbe7ff,0,j);
   }
   orb(9.06,-1.2,-11.01,6.21,1.892,2.89,0xcae9f3);
   for(let i=0;i<5;i++)tree(4.85+i*1.81,-10.93,1.14+.43*rnd(),true);
  }
 }


 function lamp(x,z,height=2.38){
  contact(x,z,.63,.37);
  const t=height;
  disk(x,.14,z,.17,.27,metal);disk(x,t/2,z,.059,t,metal);
  piece('f',x,t-.17,z,.169,.13,.169,metal);
  glow('p',x,t+.09,z,.171,.41,.171,0xffec9f);
  piece('c',x,t+.43,z,.303,.297,.303,metal);
  bud(x,t+.57,z,.066,.08,.066,butter);
 }
 function street(){
  const rail=name==='station',royal=name==='castle';
  hillLayer([0x628585,0x6084ad,0x69947f]);
  for(let i=-3;i<=3;i++){
   house(i*4.41+.76,-11.1-rnd(),1.28,pick([0x22527a,0xa64b37,0x81558a]),pick([0xf2bc76,0xffe3aa,0xffada0]));
   if(i!==0)tree(i*5.6,-8.5,1.16,true);
  }
  if(royal){
   for(const i of [-1,1]){
    const x=i*3.51;
    box(i*5.55,1.4,-5.3,5.1,2.8,.98,0xb9a1a0);
    disk(x,2.05,-5.06,1.29,4.11,0xb7a1a8);
    for(const j of [.22,1.14,3.93])disk(x,j,-5.06,1.35,.19,0xf7d6ab);
    piece('c',x,5.53,-5.06,1.6,3.12,1.6,0x4c558e);
    disk(x,7.39,-5.06,.04,1,honey);
    box(x+.43,7.56,-5.06,.86,.34,.05,red);
    box(x,2.53,-3.8,.57,1.07,.1,ink);glow('b',x,2.52,-3.71,.43,.9,.1,0xffcb62);
    box(x,2.53,-3.64,.06,.91,.04,chestnut);
    box(i*1.9,1.5,-5.24,.56,3,.81,0xc6a5a2);
    box(i*1.9,2.86,-5.24,.74,.33,.95,cream);
    for(let j=0;j<7;j++)box(i*(5+j*.83),3.1,-5.31,.48,.66,1,0xb9a1a0);
   }
   for(let j=0;j<15;j++){
    const a=(j+.5)*PI/15;
    box(cos(a)*1.97,3.04+sin(a)*1.97,-5.24,.414,.68,1.05,j%2?0xd1b1aa:0xf8d6a4,0,0,a-PI/2);
   }
  }else if(rail){
   for(let j=0;j<19;j++)box(-11+j*1.25,.02,-6.1,.38,.117,2.2,chestnut);
   for(const j of [-1,1])box(0,.174,-6.1+j*.54,26,.12,.09,metal);
   // A locomotive on the parallel line, visible behind the station.
   const train=new T.Group(),b=batch(train);root.add(train);
   for(let j=0;j<4;j++){
    const x=-3.15*j;
    b.piece('b',x,.92,0,3,.7,1.49,j%2?blue:green);
    b.piece('b',x,1.86,0,2.96,1.19,1.46,cream);
    b.piece('b',x,2.47,0,3.1,.18,1.68,chestnut);
    for(let h=-1;h<=1;h++)b.piece('b',x+h*.92,1.88,.743,.73,.77,.06,metal);
    for(const i of [-1,1]){
     b.piece('p',x+i*.97,.566,.641,.33,.29,.33,ink,PI/2);
     b.piece('p',x+i*.97,.566,.81,.214,.071,.214,copper,PI/2);
    }
   }
   b.piece('p',2.36,1.17,0,.68,1.97,.68,red,0,0,PI/2);
   b.piece('p',2.93,2.06,0,.23,.79,.23,metal);
   b.piece('p',2.93,2.41,0,.33,.2,.33,ink);
   b.piece('s',2.53,.71,.58,.47,.47,.26,ink);
   b.piece('s',2.53,.71,.76,.3,.3,.21,butter);
   b.finish();train.position.set(-2.4,0,-6.1);
   animate(t=>{train.position.x=-2.4+((t*.77)%36<22?(t*.77)%36:(t*.77)%36-36)});
   box(0,.057,-3.99,14,.13,.33,butter);
   for(const j of [-1,1]){
    box(j*4.6,1.75,-4,.23,3.51,.28,metal);
    rod(j*4.6,2.76,-4,j*3.93,3.58,-4,.088,metal);
   }
   box(0,3.61,-4.2,13,.23,1.08,green);
  }else{
   for(const n of [-1,1])house(n*4.41,-6.98,1.64,n<0?0xbc443d:0x36477f,n<0?0xffddae:0xffca8f);
   for(let j=0;j<18;j++){
    const x=-5.1+j*.6,y=3.16+x*x*.033;
    rod(x,y,-4.53,x+.6,3.16+(x+.6)**2*.033,-4.53,.017,chestnut);
    piece('t',x,y-.16,-4.53,.29,.47,.04,pick([red,butter,blue,green]),0,0,PI);
   }
  }
  for(const i of [-1,1]){
   lamp(i*2.64,-3.4);
   for(let j=0;j<3;j++){
    const x=i*(3.5+.96*j);
    box(x,.26,-3.53,.96,.51,.59,honey);box(x,.49,-3.53,1,.11,.65,chestnut);
    contact(x,-3.46,1,.58);orb(x,.61,-3.54,.542,.33,.39,pick(garden));
    for(let k=0;k<6;k++)bud(x+rnd()*.78-.39,.67+rnd()*.207,-3.26,.1,.096,.066,pick(bloom));
   }
  }
 }
 function cosmos(){
  const skyG=new T.SphereGeometry(59,24,14),map=texture(low?512:1024,(g,n)=>{
   g.scale(n/512,n/512);
   const h=g.createLinearGradient(0,0,0,512);
   for(const [v,c] of (mars?[[0,'#3f2959'],[.32,'#a6658a'],[.5,'#ffc591'],[1,'#7f2949']]:[[0,'#070c26'],[.43,'#182a5c'],[.63,'#311e55'],[1,'#100f2a']]))h.addColorStop(v,c);
   g.fillStyle=h;g.fillRect(0,0,512,512);
   if(!mars)for(let j=0;j<26;j++)wash(g,16+j*20,242+54*sin(j*PI/13),29,31,pick(['#2dbaa7','#c859de','#3455fa']),.19);
   for(let i=0;i<(low?980:2290);i++){
    const x=rnd()*512,y=rnd()*(mars?193:512),r=.12+.61*(rnd()**5);
    g.fillStyle='#fffce4';g.beginPath();g.arc(x,y,r,0,tau);g.fill();
   }
  });
  const shell=new T.Mesh(skyG,new T.MeshBasicMaterial({map,side:T.BackSide,toneMapped:false,fog:false}));
  root.add(shell);
  if(mars){
   hillLayer([0xb55340,0xc77247,0xc77278]);
   for(let i=0;i<33;i++){
    const x=rnd()*21-10,z=-4.12-rnd()*7,h=.4+rnd()*.8;
    piece('o',x,-.03,z,h,h*.76,h,pick([0x934334,0xe68863,0x903542]),0,i);
    contact(x,z,h*1.57,h*1.12);
   }
   for(const n of [-1,1]){
    const x=4.65*n;
    orb(x,-.285,-8,2.56,2.47,2.4,0xf5e4d8);
    disk(x,.56,-8,2.65,.35,0x656392);
    piece('r',x,1.02,-5.81,.56,.56,.86,metal);
    orb(x,1.02,-5.78,.54,.54,.135,blue);
    rod(x,.3,-8,x,3.62,-8,.049,metal);
    glow('s',x,3.63,-8,.13,.13,.13,0xff5926);
   }
  }
  if(space){
   for(const i of [-1,1]){
    const x=i*5.74;
    box(x,.1,-3.12,.21,.19,11.2,metal);
    glow('b',x,.222,-3.13,.079,.035,11,0x41bede);
    box(x,1.67,-4.24,.68,3.5,.75,0x7880a9);
    box(x*.87,3.71,-4.24,.64,2.22,.71,0x9da8cf,0,0,.79*i);
    glow('b',i*5.53,1.75,-3.82,.094,3.1,.071,0xbafaff);
    for(let j=0;j<3;j++)box(i*(2.77+j*1.1),.234,-4.16,1.06,.65,.72,metal);
    for(let j=0;j<6;j++)glow('b',i*(2.6+j*.47),.433,-3.78,.24,.093,.04,pick([0x60edf7,0xffb947]));
   }
   box(0,.134,-4.61,13,.25,.23,0x5463a6);
   glow('b',0,.273,-4.61,13,.055,.109,sky);
  }
 }
 function cavern(){
  box(0,3,-8,50,18,.5,0x282342);
  for(let i=0;i<76;i++){
   const x=rnd()*27-13.5,z=-5-rnd()*2,r=.58+rnd();
   piece('o',x,.52+rnd()*2.8,z,r,r*2,r,pick([0x543a50,0x795359,0x403455]),0,i);
   contact(x,z,r*1.58,r*2.3);
  }
  for(let i=0;i<7;i++){
   const x=-5.41+i*1.82,z=-3.77-rnd()*.34;
   const c=pick([0x45d3d7,0xa06ddc,0xfa9763,0x4ebcdf]);
   for(let n=-1;n<2;n++){
    const h=.4+rnd()*.81;
    piece('f',x+n*.26,h*.42,z,.17,h,.18,c,0,0,-n*.31);
    piece('c',x+n*(.26+.188*h),h-.01,z,.12,.24,.12,c,0,0,-n*.31);
   }
   contact(x,z,1,.41);
  }
 }


 function indoor(){
  const bake=name==='bakery',fresh=name==='market',lab=name==='laboratory',books=name==='library',shop=name==='workshop';
  const accent=bake?0xa13f31:fresh?0x278e7a:lab?0x3784b9:books?0x884273:0x39537a;
  const plaster=bake?0xf4ad69:fresh?0xffdc92:lab?0x95d5d8:books?0xd48549:0x63a8a2;
  const trim=lab?0xbcd4c8:books?0x673831:chestnut,oak=lab?0x44838e:books?0x66342d:0x99552d;
  box(0,5.5,-4.71,48,11.3,.34,plaster);box(0,.39,-4.48,25,.86,.18,accent);
  box(0,.89,-4.42,23,.091,.19,cream);
  box(0,.073,-4.22,21,.17,.16,trim);
  box(0,4.38,-4.28,20,.26,.39,trim);
  for(const side of [-1,1]){
   for(const j of [1.51,5.68,8.31])box(j*side,2.2,-4.33,.24,4.48,.35,oak);
   const X=side*6.97;
   box(X,2.36,-4.38,1.69,2.13,.28,trim);
   box(X,2.36,-4.21,1.53,1.97,.077,butter);
   box(X,2.36,-4.152,1.41,1.81,.055,accent);
   for(let i=0;i<8;i++)bud(X+.361*cos(i*PI/4),2.36+.361*sin(i*PI/4),-4.1,.248,.108,.031,cream,0,0,i*PI/4);
   bud(X,2.36,-4.06,.146,.146,.062,butter);
   box(X,.128,-3.73,2.21,.272,1.36,trim);
   disk(X,.648,-3.69,.32,.8,honey);disk(X,.99,-3.69,.39,.119,copper);
   for(let j=-3;j<=3;j++)bud(X+.107*j,1.359,-3.73,.14,.628,.137,pick(garden),0,0,-.273*j);
   contact(X,-3.426,1.63,.941,.55);
  }
  for(let j=0;j<5;j++)box(0,j*.163+.149,-4.375,16,.04,.03,oak);
  box(0,5.45,-4.427,27,1.79,.209,trim);
  for(let i=-8;i<=8;i++)box(1.14*i,5.41,-4.23,.19,1.81,.203,oak);
  if(bake){
   box(0,1.56,-4.12,2.94,3.13,.71,0xb94d2c);box(0,3.41,-4.12,1.19,1.8,.71,0xaa452f);
   for(let i=0;i<8;i++)for(let j=0;j<4;j++){
    box(-1.02+j*.647+.15*(i%2),.234+i*.38,-3.74,.618,.35,.11,pick([0xa94b34,0x973b2c,0xc15e42]));
   }
   box(0,1.14,-3.62,1.84,1.003,.26,ink);
   orb(0,1.51,-3.66,1.01,.98,.15,ink);
   for(let j=0;j<13;j++){
    const a=(j+.5)*PI/13;
    box(cos(a)*1.033,1.51+sin(a)*1.033,-3.51,.245,.27,.3,j%2?0xffcb8d:0xf6b366,0,0,a-PI/2);
   }
   for(const x of [-1.04,1.04])box(x,1.15,-3.51,.26,.77,.28,cream);
   box(0,.686,-3.49,2.63,.19,.77,chestnut);box(0,3.04,-3.7,3.03,.25,.77,chestnut);
   for(let j=-4;j<=4;j++){
    const h=.19+rnd()*.58;
    glow('e',j*.16,.91,-3.42,.154,h*.68,.11,j%2?0xff8d22:0xffc137);
    glow('e',j*.16,.846,-3.34,.125,h*.38,.09,0xffeb5f);
   }
  }else{
   box(0,2.27,-4.36,2.87,2.72,.21,trim);
   glow('b',0,2.27,-4.234,2.56,2.49,.048,books?0x414676:0x96dbf0);
   for(let j=0;j<14;j++){
    const x=rnd()*2.18-1.09,y=books?rnd()*2+1.27:rnd()*.37+2.65,r=books?.027:.137;
    glow('e',x,y,-4.186,r*1.48,r,.021,cream);
   }
   for(let j=0;j<12;j++){
    const x=rnd()*2.14-1.07,h=.42+rnd()*.51;
    piece('c',x,h*.5+1.02,-4.123,.21,h,.04,pick(bleu));
   }
   for(const x of [-.469,.469])box(x,2.27,-4.061,.089,2.49,.09,trim);
   box(0,2.28,-4.061,2.61,.092,.09,trim);
   box(0,.942,-4.073,2.98,.146,.692,trim);
   if(fresh){
    for(let j=-11;j<=11;j++){
     const x=j*.56,c=j%2?cream:0xcf4744;
     box(x,3.28,-4,.555,.092,1.41,c,.34);
     orb(x,3.01,-3.34,.285,.27,.106,c);
    }
   }
   for(const x of [-.98,.92]){
    disk(x,1.193,-3.94,.161,.364,copper);
    disk(x,1.353,-3.94,.187,.079,honey);
    for(let j=-1;j<2;j++)bud(x+j*.113,1.55,-3.94,.095,.293,.081,pick(garden),0,0,-.65*j);
   }
  }
  const palette=[0x3b847d,0xdf673c,0xefad40,0x7379a4,0xe55a74,0x26799a,0x804557];
  for(const side of [-1,1]){
   const X=3.61*side;
   box(X,1.76,-4.321,3.86,3.53,.32,books?0x3b2124:trim);
   box(X,.33,-3.91,3.86,.61,.8,accent);
   for(let i=-1;i<=1;i++){
    box(X+i*1.24,.32,-3.479,1.15,.48,.04,oak);
    bud(X+i*1.24,.429,-3.41,.08,.052,.067,butter);
   }
   for(let j=0;j<=3;j++){
    const y=.695+j*.91;
    box(X,y,-3.884,3.87,.133,.81,oak);
    box(X,y+.028,-3.462,3.83,.027,.035,lab?cream:0xd59851);
    if(j===3)break;
    if(books){
     let x=-1.81;
     while(x<1.65){
      const h=.41+rnd()*.34,w=.089+rnd()*.117;
      box(X+x+w/2,y+h*.5+.069,-3.8,w,h,.441,pick(palette));
      for(const q of [.098,h-.062])box(X+x+w/2,y+.073+q,-3.565,w*.83,.023,.037,cream);
      x+=w+.029;
     }
    }else for(let i=0;i<6;i++){
     const x=X+i*.618-1.54,z=-3.778,c=pick(palette),a=y+.079;
     if(lab){
      const h=.21+rnd()*.14;
      orb(x,a+h*.74,z,h*.69,h*.81,h*.69,c);
      disk(x,a+h*1.6,z,.084,h*.97,0xa7f4f7);disk(x,a+h*2.079,z,.109,.055,cream);
     }else if(fresh||bake&&j===0){
      if(i%2===0){
       box(x+.32,a+.166,z,1.14,.338,.564,0xcb803d);
       for(const h of [.07,.23])box(x+.32,a+h,z+.287,1.14,.022,.047,chestnut);
       const tone=pick([0xd93d2e,0xeeb43d,0x7ca935,0xd25f27]);
       for(let n=0;n<8;n++)orb(x-.039+.236*(n%4),a+.337+(n<4?.01:.14),z+(n<4?.12:-.056),.126,.142,.134,tone);
      }
     }else if(bake&&j===1){
      orb(x,a+.267,z,.222,.34,.169,0xf9b04a);
      for(let n=0;n<3;n++)bud(x,a+.142+n*.122,z+.141,.161,.029,.031,cream,0,0,.21);
     }else if(shop&&j===1){
      piece('r',x,a+.355,z,.218,.218,.8,c);
      disk(x,a+.182,z,.057,.357,metal);
      rod(x-.197,a+.351,z,x+.197,a+.351,z,.039,cream);
     }else{
      const h=.314+rnd()*.218;
      disk(x,a+h*.5,z,.207,h,c);disk(x,a+h,z,.219,.079,butter);
      box(x,a+h*.52,z+.197,.209,.163,.057,cream);
     }
    }
   }
   contact(X,-3.69,3.04,.853,.71);
   const x=side*1.636;
   disk(x,3.896,-3.38,.021,1.95,metal);
   piece('f',x,2.98,-3.38,.3,.26,.3,accent);
   glow('s',x,2.862,-3.38,.219,.17,.219,0xffedaa);
  }
 }
 if(grass||sea||stone){
  // Warm horizon and cooler zenith, with clouds modelled in hillLayer.
  const map=texture(96,(g,n)=>{
   const hue=g.createLinearGradient(0,0,0,n);
   hue.addColorStop(0,'#1460a3');hue.addColorStop(.33,'#369ee9');
   hue.addColorStop(.47,'#cbeeff');hue.addColorStop(.53,'#fff6d3');
   g.fillStyle=hue;g.fillRect(0,0,n,n);
  });
  const dome=new T.Mesh(new T.SphereGeometry(70,16,16),new T.MeshBasicMaterial({map,side:T.BackSide,toneMapped:false,fog:false}));
  root.add(dome);
 }
 if(sea)pier();
 else if(grass)country();
 else if(mars||space)cosmos();
 else if(room)indoor();
 else if(stone)street();
 else if(cave)cavern();
 if(!low&&(name==='forest'||name==='castle'||cave||name==='library'||name==='garden'||space)){
  const motes=new T.Group();root.add(motes);
  const mot=batch(motes);
  for(let j=0;j<32;j++)mot.piece('e',rnd()*9-4.5,.42+rnd()*3.31,-3.59-rnd()*1.3,.022,.022,.022,space?sky:0xffe79a,0,0,0,true);
  mot.finish();animate(t=>{motes.position.set(.16*sin(.7*t),.19*sin(t*.93),0)});
 }
 floor();finish();
}
