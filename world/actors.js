// The village cast. Each joint owns one colour-batched mesh.
// Parents move the roots in metres. +Z is the face, Y=0 is the floor.
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const {sin,cos,PI,abs,max,min,sqrt}=Math, tau=PI*2;
const vec=(x,y,z)=>new THREE.Vector3(x,y,z);
const cream=0xfff1d4, ink=0x261724, cherry=0xa53d37, brass=0xffbe3d, leather=0x8f412c, tan=0xc4692f;
const uniforms={
  market:[0xd55b46,0x8b3540,0x67c5b1],pier:[0x346599,0x223854,0xfab847],
  teal:[0x159d91,0x0a5166,0xffaf23],
  coral:[0xef635b,0x96394c,0xffbb34],
  plum:[0x9254b9,0x42295f,0x54e3cb],
  bakery:[0xffebcb,0xb7482a,0xdf4433],
  greenhouse:[0x9bbb4b,0x2b7163,0xff9a38],
  library:[0xa056a8,0x503768,0xffaf61],
  home:[0x679fb7,0x2c466f,0xe9963b]
};
const shine=new THREE.Color(3.4,3.3,3.1);
function joint(parent,x=0,y=0,z=0,name=''){
  const j=new THREE.Group(); j.position.set(x,y,z); j.name=name;
  if(parent)parent.add(j);
  return j;
}
// Tileable microstructure in joint space. Mipmaps soften the fibres when the
// camera pulls back. The same tile doubles as a very shallow relief map.
function fibre(fur){
  const n=64,data=new Uint8Array(n*n*4);
  // Seeded tapered strokes, smoothly blended at the ends of the tile.
  const knot=(x,y)=>{
    const seed=sin(((x+n)%n)*263.51+((y+8)%8)*71.16)*39817.131;
    return 2*(seed-Math.floor(seed))-1;
  };
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=tau*x/n,v=tau*y/n;
    const row=Math.floor(y/8),t=(y%8)/8;
    const thread=x+sin(v*1.5+2*u)*sin(v*.5);
    const a=Math.floor(thread),b=thread-a;
    const stroke=k=>(1-b)*knot(a,k)+b*knot(a+1,k);
    const value=fur
      ?(.77*((1-t)*stroke(row)+t*stroke(row+1))+.17*sin(u*11+v*13))
      :sin(12*u)*cos(12*v)*.61+sin(24*v)*.23+cos(14*u+14*v)*.16;
    const c=Math.round(218+value*37),offset=4*(y*n+x);
    data[offset]=data[offset+1]=data[offset+2]=c;data[offset+3]=255;
  }
  const map=new THREE.DataTexture(data,n,n);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.generateMipmaps=true;map.magFilter=THREE.LinearFilter;
  map.minFilter=THREE.LinearMipmapLinearFilter;map.needsUpdate=true;
  return map;
}
// Ambient shading accentuates rounded undersides and folds.
function piece(j,g,c,x=0,y=0,z=0,rz=0,rx=0,ry=0){
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
  if(g.attributes.uv)g.deleteAttribute('uv');
  if(rx)g.rotateX(rx); if(ry)g.rotateY(ry); if(rz)g.rotateZ(rz);
  g.translate(x,y,z);
  const n=g.attributes.normal, rgb=new Float32Array(n.count*3), color=new THREE.Color(c);
  for(let i=0;i<n.count;i++){
    const light=.97+.21*n.getY(i);
    rgb[3*i]=color.r*light;
    rgb[3*i+1]=color.g*light;
    rgb[3*i+2]=color.b*(light+.035);
  }
  g.setAttribute('color',new THREE.BufferAttribute(rgb,3));
  (j.shapes??=[]).push(g);
  return g;
}
function finish(root,tick,fur=root.name==='puppy'){
  const map=fibre(fur);
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:fur?.82:.7,
    map,bumpMap:map,bumpScale:fur?.21:.094});
  const wet=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.24});
  // Soft reflected light wraps toward the camera so eyes and expressions
  // remain legible even in the shadow of a shop or a wide hat.
  m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=diffuseColor.rgb*(.052+.13*facing)*vec3(1.,.86,.78);
      outgoingLight+=pow(1.-facing,3.)*vec3(.085,.037,.023)*max(.0,normal.y+.2);
      #include <opaque_fragment>`);
  };
  root.traverse(j=>{
    if(!j.shapes)return;
    const g=mergeGeometries(j.shapes);
    const p=g.attributes.position,uv=new THREE.BufferAttribute(new Float32Array(2*p.count),2);
    const scale=fur?4.8:8;
    for(let i=0;i<p.count;i++){
      uv.setXY(i,scale*(p.getX(i)+.65*p.getZ(i)),scale*(p.getY(i)+.43*p.getZ(i)));
    }
    g.setAttribute('uv',uv);
    const mesh=new THREE.Mesh(g,j.name==='eye'||j.name==='tongue'?wet:m);
    mesh.receiveShadow=true;
    j.add(mesh);delete j.shapes;
  });
  root.userData.tick=tick;
  root.userData.dynamic=true;
  tick(0,0,0,'idle');
  return root;
}
function ball(j,c,x,y,z,w,h=w,d=w,rz=0,rx=0,n=12){
  return piece(j,new THREE.SphereGeometry(1,n,Math.ceil(n*.66)).scale(w,h,d),c,x,y,z,rz,rx);
}
function bun(j,c,x,y,z,w,h,d,corner,rz=0,rx=0,ry=0){
  return piece(j,new RoundedBoxGeometry(w,h,d,1,corner),c,x,y,z,rz,rx,ry);
}
// A stack of elliptic rings with independently offset centres gives faces,
// sleeves, ears and shoes their silhouettes. Rings ordered bottom to top.
function form(j,c,rows,n=16){
  const p=[],ix=[];
  for(let r=0;r<rows.length;r++){
    const [y,w,d,x=0,z=0]=rows[r];
    for(let k=0;k<n;k++){
      const a=k*tau/n; p.push(x+w*sin(a),y,z+d*cos(a));
      if(r){
        const u=(r-1)*n+k,v=(r-1)*n+(k+1)%n;
        ix.push(u,v,v+n,u,v+n,u+n);
      }
    }
  }
  const last=(rows.length-1)*n;
  for(let i=2;i<n;i++)ix.push(0,i,i-1,last,last+i-1,last+i);
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setIndex(ix);g.computeVertexNormals();
  return piece(j,g,c);
}
// Tapered curved ribbons, whiskers, laces and sculpted locks of hair.
function cord(j,c,r,points,end=1,n=6,segments=0){
  const path=new THREE.CatmullRomCurve3(points.map(a=>vec(...a)));
  const s=segments||Math.max(3,points.length*2-1);
  const g=new THREE.TubeGeometry(path,s,r,n,false),p=g.attributes.position;
  if(end!==1){
    for(let i=0;i<=s;i++){
      const a=i/s,centre=path.getPointAt(a),weight=1+(end-1)*a*a;
      for(let k=0;k<=n;k++){
        const index=i*(n+1)+k;
        const v=vec().fromBufferAttribute(p,index).sub(centre).multiplyScalar(weight).add(centre);
        p.setXYZ(index,v.x,v.y,v.z);
      }
    }
    g.computeVertexNormals();
  }
  return piece(j,g,c);
}
function ring(j,c,x,y,z,r,h,depth=1,rx=0,rz=0){
  return piece(j,new THREE.TorusGeometry(r,h,5,r<.1?16:24).rotateX(PI*.5).scale(1,1,depth),c,x,y,z,rz,rx);
}
function badge(j,x,y,z,r,angle=0){
  const s=new THREE.Shape();
  for(let k=0;k<10;k++){
    const a=PI/2+tau*k/10+angle,rad=k%2?r*.52:r;
    if(k)s.lineTo(cos(a)*rad,sin(a)*rad);else s.moveTo(cos(a)*rad,sin(a)*rad);
  }
  s.closePath();
  piece(j,new THREE.ExtrudeGeometry(s,{depth:r*.09,bevelSize:r*.05,bevelThickness:r*.06,bevelSegments:1}),brass,x,y,z);
}
const sides=[-1,1];
function peepers(head,x,y,z,scale,iris,dog=false){
  const eyes=[];
  for(const s of sides){
    const e=joint(head,s*x,y,z-.006,'eye');e.scale.setScalar(scale);e.rotation.y=s*.31;
    eyes.push(e);
    ball(e,ink,0,.003,0,.053,.064,.021,0,0,16);
    ball(e,dog?0x8a5336:0xfff8e3,0,-.003,.003,.050,.058,.023,0,0,16);
    ball(e,iris,-s*.002,-.002,.013,.045,.056,.022);
    ball(e,0x1a1722,-s*.003,.009,.021,.040,.044,.021);
    ball(e,0x12121c,-s*.004,.001,.024,.031,.039,.019);
    ball(e,shine,-.015,.024,.043,.015,.015,.006,0,0,10);
    ball(e,shine,.015,-.017,.041,.006,.006,.003,0,0,8);
    if(!dog)cord(e,ink,.006,[[s*.027,.048,0],[s*.05,.04,0],[s*.064,.05,0]],.04);
  }
  return t=>{
    const f=t%3.81,h=t%6.53,b=max(0,1-abs(f-2.8)*12,1-abs(h-1.73)*14);
    for(const e of eyes){
      e.scale.y=scale*(1-.94*b);
      e.rotation.y=Math.sign(e.position.x)*.31+.058*sin(.92*t)*sin(2.3*t);
    }
  };
}
function face(head,role){
  const dark=role==='greenhouse',librarian=role==='library';
  const skin=dark?0xb46542:role==='bakery'?0xe79864:0xffbb87;
  const hair=dark?0x352130:librarian?0x9f412b:role==='home'?0x68504b:role==='pier'?0x392736:role==='market'?0x9d5425:0x673126;
  const glint=dark?0x523043:librarian?0xcb5830:role==='home'?0x8c7370:role==='pier'?0x624354:role==='market'?0xf59e36:0xb35b32;
  form(head,skin,[[-.261,.04,.044,0,.058],[-.253,.106,.096,0,.04],[-.218,.181,.166,0,.019],
    [-.17,.237,.214],[-.109,.27,.247],[-.03,.278,.254],[.06,.277,.246],[.16,.25,.211],[.22,.186,.168],[.267,.045,.041]],32);
  ball(head,hair,0,.019,-.067,.302,.301,.259,0,0,24);
  for(let i=0;i<9;i++){
    const a=(i-4)*.346;
    const strand=new THREE.Color(hair).lerp(new THREE.Color(glint),i%2?.34:.09);
    const rows=[.155,.108,.044,-.012,-.059,-.099,-.166].map((y,k)=>{
      const b=a+.08*sin(k*.8+i*.22)+.035;
      const v=sqrt(1-((y-.019)/.301)**2)*(k===0?.76:k===1?.93:1);
      return [v*.286*sin(b),y,-.067-v*.243*cos(b)];
    });
    cord(head,strand,.029+.0035*sin(i*4),rows,.14,8);
    const strandLight=rows.slice(2,6).map(([x,y,z])=>[x+.021*sin(a),y,-.067+(z+.067)*1.113]);
    cord(head,glint,.005,strandLight,.08,4,4);
  }
  const blink=peepers(head,.11,-.045,.231,.91,dark?0xae6327:0x38687b);
  for(const s of sides){
    ball(head,skin,.265*s,-.075,-.004,.063,.077,.054);
    ball(head,dark?0x974a37:0xe28268,.29*s,-.072,.039,.027,.043,.014);
    const cheek=joint(head,.178*s,-.108,.179);
    cheek.rotation.y=s*.694;
    ball(cheek,dark?0xb45947:0xf58b76,0,0,0,.044,.016,.008,.08*s);
    for(let k=-1;k<=1;k++)ball(cheek,dark?0x81392d:0xb75c45,k*.018,.018+.005*cos(k*3),.006,.0048,.0048,.002,0,0,6);
    cord(head,hair,.014,[[s*.066,.05,.241],[s*.106,.069,.231],[s*.135,.07,.214],[s*.165,.059,.190]],.18);
    ball(head,hair,s*.251,.052,.069,.053,.127,.066,s*.25);
    ball(head,glint,s*.254,.053,.101,.023,.092,.037,s*.25);
    for(let i=0;i<3;i++)ball(head,hair,s*(.213-i*.064),-.093,-.154-i*.028,.074,.116,.085,.26*s,0,10);
    if(librarian){
      ring(head,0x40242e,s*.112,-.041,.264,.087,.009,.86,PI/2);
      cord(head,0x40242e,.008,[[s*.193,-.045,.258],[s*.243,-.038,.16],[s*.28,-.027,.042]]);
    }
  }
  if(librarian)cord(head,0x40242e,.007,[[-.035,-.035,.264],[0,-.028,.275],[.035,-.035,.264]]);
  ball(head,dark?0xb86342:0xf8a578,0,-.096,.247,.027,.022,.018);
  const smile=joint(head,0,-.155,.217,'smile');
  cord(smile,0x872f33,.008,[[-.059,.025,.014],[-.026,.003,.005],[0,0,.003],[.026,.004,.005],[.059,.024,.014]],.5);
  const mouth=joint(smile,0,.014,.006,'talk');
  ball(mouth,0x6e2929,0,0,0,.039,.028,.011);
  ball(mouth,0xea706d,0,-.014,.008,.023,.009,.005);
  // Overlapping curved locks under the hat.
  for(let i=0;i<4;i++){
    const a=i*.063;
    cord(head,i%2?hair:glint,.056,[[.135-a,.233,.128],[.046-a,.167,.208],[-.031-a,.114,.233-a*.32],[-.116-a*.87,.101-a*.36,.206-a*.58]],.07,9);
  }
  cord(head,hair,.063,[[.106,.221,.151],[.142,.149,.193],[.204,.108,.177],[.254,.054,.134]],.12,10);
  cord(head,glint,.019,[[.143,.218,.182],[.18,.146,.217],[.229,.102,.202]],.06);
  if(role==='library'){
    ball(head,hair,.065,.25,-.209,.153,.148,.133);
    ring(head,brass,.065,.207,-.209,.137,.019);
    for(let s of sides)ball(head,cherry,s*.084,.237,.156,.102,.064,.055,s*.34);
    ball(head,brass,0,.24,.203,.046);
  }else if(role==='bakery'){
    form(head,cream,[[.119,.319,.309],[.14,.329,.321],[.274,.309,.295],[.325,.281,.271]],24);
    for(let i=0;i<8;i++)ball(head,0xfff9ed,.185*cos(i*PI/4),.349,.176*sin(i*PI/4),.154,.145,.154);
    ball(head,0xfff3df,0,.392,0,.238,.158,.238);
    ring(head,cherry,0,.173,0,.323,.014,.982);
    ball(head,hair,-.036,-.129,.235,.056,.022,.017,-.18);
    ball(head,hair,.036,-.129,.235,.056,.022,.017,.18);
  }else if(role==='pier'){
    // A sailor's wool cap with a turned cuff and a striped pompom.
    form(head,0x183459,[[.115,.32,.31],[.227,.303,.3],[.315,.236,.24],[.372,.105,.13],[.382,.03,.04]],24);
    form(head,0x3a699e,[[.108,.314,.31],[.123,.34,.333],[.206,.334,.325],[.226,.315,.306]],24);
    for(const y of [.139,.17])ring(head,cream,0,y,0,.336,.007,.981);
    ball(head,cherry,0,.4,0,.082);
    badge(head,0,.168,.338,.06);
  }else if(role==='market'){
    // Two gathered puffs and a little shop-colour ribbon.
    for(const s of sides){
      ball(head,hair,s*.257,.18,-.079,.132,.145,.139);
      ring(head,0x66d0be,s*.232,.129,-.072,.105,.017,1,0,-s*.62);
      ball(head,cherry,s*.07,.253,.177,.092,.061,.044,.37*s);
    }
    ball(head,0xf98f52,0,.25,.21,.04);
  }else{
    const hat=joint(head,0,.154,-.025,'cap');
    hat.rotation.z=-.084;hat.rotation.x=-.095;
    const straw=role==='greenhouse',c=straw?0xe5a242:role==='home'?0x577187:0xf3b349;
    form(hat,c,[[-.016,.303,.292],[.033,.317,.307],[.1,.291,.27],[.158,.243,.224],[.195,.159,.161],[.209,.024,.026]],24);
    ball(hat,c,0,0,straw?0:.138,straw?.407:.304,.029,straw?.388:.267,0,-.09,24);
    ring(hat,straw?cherry:0x955332,0,.051,0,.3,.027,.958);
    ring(hat,straw?cream:0xffda8b,0,.057,0,.326,.006,.96);
    ring(hat,straw?0xcb7930:0xa65225,0,.005,0,.309,.012,.96);
    if(role==='explorer'){
      bun(hat,0x793b2a,0,.052,-.311,.114,.069,.018,.017);
      bun(hat,brass,0,.052,-.321,.063,.044,.011,.009);
      bun(hat,0x8a452b,0,.052,-.33,.038,.022,.009,.004);
    }
    ball(hat,0xd08329,0,.212,0,.041,.023,.038);
    for(let a=0;a<tau-.01;a+=PI/3){
      const points=[[.306,.062],[.28,.118],[.224,.168],[.117,.199],[.014,.21]].map(([r,y])=>[cos(a)*r,y,sin(a)*r*.94]);
      cord(hat,straw?0xeeb858:0xd89138,.005,points,.75,4,5);
    }
    const pin=joint(hat,.163,.086,.235);pin.rotation.y=.62;
    ball(pin,0x187c77,0,0,0,.058,.057,.016);
    badge(pin,0,0,.018,.039);
    for(let s of sides)ball(pin,s===1?0x169574:0xa4c648,.045,.059,-.019,.016,.056,.012,-s*.53);
  }
  return (t,talk)=>{
    blink(t);
    mouth.scale.y=talk?.58+.41*sin(t*20):.008;
    mouth.visible=talk;
  };
}
function pack(torso){
  const back=joint(torso,0,.258,-.16,'satchel');
  back.rotation.y=PI;
  bun(back,leather,0,0,0,.379,.376,.204,.071);
  bun(back,0xca682f,0,.022,.011,.366,.342,.211,.065);
  bun(back,0xe78a40,0,.093,.103,.362,.172,.059,.052);
  bun(back,0x9f452c,0,-.083,.114,.292,.155,.073,.044);
  bun(back,0xe7883d,0,-.082,.133,.279,.134,.065,.042);
  bun(back,leather,0,-.044,.157,.067,.128,.027,.012);
  bun(back,brass,0,-.066,.178,.065,.054,.02,.01);
  bun(back,0xa64d27,0,-.067,.19,.04,.028,.01,.005);
  ball(back,0x237d78,0,.101,.137,.063,.062,.016);
  badge(back,0,.102,.153,.043,.06);
  for(let i=-5;i<=5;i++){
    // Lightweight saddle stitching along the leather flap.
    const x=i*.02;
    piece(back,new THREE.BoxGeometry(.012,.004,.003),0xffd398,x,.034,.131);
    piece(back,new THREE.BoxGeometry(.012,.004,.003),0xffd398,x,-.123,.164);
  }
  for(let s of sides){
    bun(back,0x893c23,s*.125,.094,.128,.047,.21,.024,.011);
    ball(back,brass,s*.125,.039,.145,.013,.013,.008,0,0,8);
    ring(back,brass,s*.125,.128,.147,.025,.006,.7,PI*.5);
    cord(back,leather,.025,[[.11*s,.137,.01],[.13*s,.174,-.11],[.133*s,.123,-.247],[.119*s,.036,-.273],[.113*s,-.083,-.284],[.133*s,-.146,-.112]]);
  }
  // A rolled blanket, folded trail map and water flask.
  const roll=joint(back,0,.207,.034);roll.rotation.z=PI/2;
  form(roll,0x48798a,[[-.226,.056,.056],[-.21,.069,.069],[.21,.069,.069],[.226,.056,.056]]);
  for(let s of sides){
    ring(roll,leather,0,s*.129,0,.068,.014);
    ring(roll,0x65b8ae,0,s*.186,0,.067,.006);
    ring(roll,0x99c5b2,0,s*.223,0,.043,.011);
  }
  bun(back,0x288887,-.204,-.052,.019,.083,.174,.097,.033);
  bun(back,0xf9b747,-.204,.047,.019,.069,.039,.064,.01);
  bun(back,leather,-.204,-.071,.019,.091,.05,.107,.012);
  bun(back,cream,.193,.002,.027,.083,.181,.048,.015,-.104);
  bun(back,0xb95528,.189,-.061,.03,.09,.104,.077,.018);
}
// A short windup, a forward strike, then the planted stance.
function kickSwing(seconds){
  const t=THREE.MathUtils.clamp(seconds,0,.56);
  if(t<.125)return -.49*sin(t*4*PI);
  if(t<.302)return -.49+.79*(1-cos((t-.125)/.177*PI));
  return 1.09*.5*(1+cos((t-.302)/.258*PI));
}
function person(role,outfit){
  const [coat,trim,scarf]=uniforms[outfit]||uniforms.teal;
  const skin=role==='greenhouse'?0xb96545:role==='bakery'?0xe89967:0xffbf8b;
  const root=joint(null,0,0,0,role),hip=joint(root,0,.465,0,'hips');
  const torso=joint(hip,0,.003,0,'spine'),head=joint(torso,0,.772,.015,'head');
  const look=face(head,role);
  ball(hip,0x34405d,0,.027,0,.187,.108,.135);
  form(torso,skin,[[.46,.088,.083],[.59,.088,.085]],12);
  form(torso,coat,[[-.002,.187,.14],[.012,.216,.165],[.086,.207,.166],[.159,.193,.155],[.32,.183,.142],[.39,.208,.126],[.449,.17,.12],[.486,.103,.1]],20);
  form(torso,trim,[[-.007,.194,.143],[.005,.22,.167],[.034,.218,.17],[.044,.211,.165]]);
  cord(torso,trim,.011,[[0,.02,.165],[0,.184,.154],[0,.374,.132]]);
  for(let i=0;i<3;i++)ball(torso,brass,0,.102+.095*i,.167-.01*i,.014,.014,.009,0,0,8);
  ring(torso,scarf,0,.457,0,.16,.056,.86,-.11,.09);
  ring(torso,scarf,0,.491,0,.144,.047,.91,.08,-.174);
  ball(torso,scarf,.149,.434,.098,.059,.052,.05);
  bun(torso,scarf,.185,.364,.115,.083,.145,.045,.019,.32);
  let pennant;
  if(role==='explorer'){
    pack(torso);
    pennant=joint(torso,-.14,.47,-.1,'scarf fringe');
    form(pennant,scarf,[[-.316,.051,.009,-.133,-.206],[-.21,.052,.017,-.115,-.164],[-.089,.045,.022,-.068,-.08],[0,.049,.025]],8);
    form(pennant,cream,[[-.28,.052,.015,-.127,-.194],[-.257,.052,.016,-.123,-.185]],8);
    for(let i=-2;i<=2;i++)cord(pennant,scarf,.007,[[i*.018-.133,-.307,-.204],[i*.018-.14,-.348,-.227]],.41,4,2);
  }
  if(role==='market'||role==='pier'){
    bun(torso,role==='market'?0x30776c:0x223759,-.107,.267,.114,.103,.108,.025,.016,.08,0,-.48);
    badge(torso,-.109,.276,.139,.036);
  }
  if(role==='bakery'||role==='greenhouse'){
    form(torso,role==='bakery'?0xffffff:trim,[[-.049,.213,.094,0,.089],[.004,.212,.079,0,.109],[.204,.17,.051,0,.125],[.345,.125,.034,0,.111]]);
    bun(torso,role==='bakery'?0xf0c898:0x1b6960,0,.12,.19,.192,.106,.017,.015);
    for(let s of sides)ball(torso,brass,s*.088,.307,.142,.018,.018,.008);
  }
  let legs=[],arms=[];
  for(const s of sides){
    if(role==='explorer'||role==='home')bun(torso,trim,s*.117,.113,.131,.107,.054,.024,.014,-s*.359);
    const a=joint(torso,s*.198,.369,0,'shoulder');
    form(a,coat,[[-.19,.068,.071],[-.14,.079,.082],[-.051,.078,.084],[.021,.073,.071],[.053,.045,.045],[.064,.018,.018]],12);
    const elbow=joint(a,0,-.164,0,'elbow');
    ball(elbow,coat,0,-.041,0,.071,.107,.075);
    ring(elbow,cream,0,-.096,0,.055,.021);
    ball(elbow,skin,0,-.16,0,.061,.077,.065);
    ball(elbow,skin,-s*.032,-.143,.047,.033,.045,.035);
    // World-space socket for the fishing rod. Keep the parent reference
    // non-enumerable so serializing userData never follows a circular graph.
    if(role==='explorer'&&s===1){
      Object.defineProperty(root.userData,'hand',{value:joint(elbow,0,-.16,0,'grip')});
    }
    arms.push({a,elbow,s});
    const leg=joint(hip,s*.103,0,0,'thigh');
    form(leg,0x38495e,[[-.177,.079,.085],[-.105,.092,.093],[-.012,.089,.089],[.04,.062,.068]],12);
    ring(leg,0x506a83,0,-.149,0,.082,.017);
    const knee=joint(leg,0,-.172,0,'knee');
    ball(knee,cream,0,-.057,0,.069,.106,.067);
    ring(knee,trim,0,-.064,0,.064,.01);
    const boot=joint(knee,0,-.168,0,'boot');
    bun(boot,0x522f2e,0,-.097,.041,.179,.055,.269,.026);
    bun(boot,0xad512b,0,-.038,.039,.173,.121,.256,.052);
    ball(boot,0xd77934,0,-.051,.116,.089,.051,.072);
    ring(boot,0x9a3d27,0,-.005,0,.077,.024);
    ring(boot,leather,0,.006,0,.073,.021);
    bun(boot,0xdc853d,0,-.026,-.088,.051,.118,.023,.01);
    bun(boot,0xf1b661,0,-.079,-.092,.117,.011,.01,.003);
    for(let i=0;i<2;i++)cord(boot,cream,.008,[[-.05,.006+i*.017,.112-i*.036],[0,.018+i*.018,.109-i*.036],[.05,.006+i*.017,.112-i*.036]],1,5,3);
    legs.push({leg,knee,boot,s});
  }
  let phase=0,stride=0,lean=0,armsUp=0,reach=0;
  const offset=role.length*.39;
  return finish(root,(t,dt,speed=0,action='idle',cue)=>{
    // Initial placement and dismount call tick with dt=0 to settle the pose.
    const now=t+offset,k=dt===0?1:1-Math.exp(-14*dt),happy=action==='happy',up=action==='jump',pet=action==='pet'||action==='brush',build=action==='build',run=action==='run'||speed>2.45;
    const cycle=action==='cycle',piano=action==='piano',pedal=cue??t*6;
    const kick=action==='kick'?kickSwing(cue??(t%.56)):0;
    const ride=action==='ride'||action==='swing',slide=action==='slide',sit=ride||slide||cycle||piano||action==='sit';
    const climb=action==='climb',fish=action==='fish',sail=action==='sail';
    const activity=sit||climb||fish||sail;
    const full=speed>.08?min(1,speed/1.5):action==='walk'||run?1:0;
    phase+=dt*(5.4+min(4,speed)*1.7);
    stride+=k*(full-stride);
    lean+=k*((pet?.59:build?.22:run?.15:0)-lean);
    armsUp+=k*((happy?2.43:up?1.12:0)-armsUp);
    reach+=k*((pet?.62:action==='carry'?.91:action==='open'?1.31:build?.96+.46*sin(t*8):0)-reach);
    // Do not blend a running stride through the seat or an active handhold.
    if(activity)stride=lean=armsUp=reach=0;
    // Jump height belongs to the navigation arc. Tuck the knees here
    // without adding a second time-dependent lift to the hips.
    const swing=sin(phase)*stride,air=happy?.093*abs(sin(now*6)):0;
    const step=sin(t*7.7),pump=sin(t*3.2),breath=sin(t*2.2);
    // Seat surface is at root Y=0. The caller moves the entire rider with
    // the seat or chute, so joint animation never writes root transforms.
    hip.position.y=sit?.09:.465+air+.009*stride-(pet?.04:0);
    hip.rotation.y=.095*swing;
    torso.rotation.set(lean+.02*sin(now*3.1),-.195*swing,-.061*swing+.015*sin(now*2.8));
    if(pennant)pennant.rotation.set(.12+.058*sin(now*3.5)+stride*(.383+.08*cos(phase)),.08*sin(now*4),-.061-.052*cos(now*2));
    head.rotation.set(-lean*.55-.05+.043*sin(now*2.12)+.014*stride*sin(phase*2),.187*sin(now*1.42)*(1-stride)+.077*swing,.045*sin(now*1.89)+swing*.057);
    if(cycle||piano){
      torso.rotation.set(0,0,0);
      head.rotation.set(piano?.28+.042*step:.038,.063*breath,piano?.066*pump:0);
    }else if(ride){
      torso.rotation.set(-.024*pump,0,0);
      head.rotation.x=-.13+.063*pump;
    }else if(slide){
      torso.rotation.set(-.13+.048*breath,.048*step,.025*pump);
      head.rotation.x=.092;
    }else if(climb){
      torso.rotation.set(.031,.092*step,.024*step);
      head.rotation.set(-.18,.035*step,.012*step);
    }else if(fish||sail){
      torso.rotation.set(.016*breath,0,0);
      if(fish)head.rotation.set(.217+.025*breath,.107+.075*breath,.036*pump);
    }
    look(now,action==='talk'||happy||slide);
    for(let {leg,knee,boot,s} of legs){
      const lift=max(0,cos(phase)*s)*stride;
      const flex=lift*(run?1.02:.71)+.08*stride;
      const kneeLift=(s*step+1)*.5;
      if(cycle){
        // Two-link inverse kinematics. Keep each shoe planted on its pedal.
        const dz=.039+s*.116*sin(pedal),drop=.151-s*.116*cos(pedal);
        const flex=Math.acos(THREE.MathUtils.clamp((dz*dz+drop*drop-.172**2-.168**2)/(2*.172*.168),-1,1));
        leg.rotation.x=-Math.atan2(dz,drop)-Math.atan2(.168*sin(flex),.172+.168*cos(flex));
        knee.rotation.x=flex;
      }else if(kick&&s===1){
        leg.rotation.x=-kick;knee.rotation.x=.14*abs(kick);
      }else if(climb){
        leg.rotation.x=-.26-1.22*kneeLift;
        knee.rotation.x=.22+1.36*kneeLift;
      }else if(slide){
        leg.rotation.x=-1.76+s*.038*pump;
        knee.rotation.x=.21+.024*step;
      }else if(sit){
        leg.rotation.x=-1.58;
        knee.rotation.x=ride?1.01+.462*pump:1.48;
      }else{
        leg.rotation.x=up?-.62:-s*swing*(run?.68:.49)-flex*.51;
        knee.rotation.x=up?.97:flex;
      }
      // While the foot is planted compensate for the shortened vertical reach
      // of the swung leg. During the recovery phase release the ankle.
      const shortening=.172*(1-cos(leg.rotation.x))+.168*(1-cos(leg.rotation.x+knee.rotation.x));
      leg.position.y=(!sit&&!up?-stride*(.009+shortening)*(1-lift):0);
      boot.rotation.x=slide?-.072:-(knee.rotation.x+leg.rotation.x)*(cycle?1:.71);
    }
    for(let {a,elbow,s} of arms){
      a.rotation.set(s*swing*(run?.82:.57)-reach*(action==='open'&&s<0?.15:1),0,s*(.154+.037*sin(now*3)+armsUp+(happy?.09*sin(t*11):0)));
      elbow.rotation.x=-(.12+(run?.67:.12)*stride+(action==='carry'?.9:0)+(pet?.36+.34*sin(now*9):0));
      elbow.rotation.z=s*(action==='carry'?-.48:-.07);
      if(cycle){
        a.rotation.set(-1.21,0,0);
        elbow.rotation.set(-.83,0,0);
      }else if(piano){
        const finger=.55+.45*sin(10*t+s);
        a.rotation.set(-.86,-s*(.24+.32*sin(2.7*t+s)),0);
        elbow.rotation.set(-.48-.265*finger,0,0);
      }else if(action==='wave'&&s>0){
        a.rotation.set(-.1,0,1.93);
        elbow.rotation.set(-.32,0,.71+.39*sin(t*11));
      }else if(kick){
        a.rotation.set(kick*s*.47,0,s*(.2+abs(kick)*.47));
      }else if(ride){
        a.rotation.set(.265,0,2.43*s);
        elbow.rotation.set(.54,0,.64*s);
      }else if(slide){
        a.rotation.set(-.21,0,s*(2.14+.11*step));
        elbow.rotation.set(-.17,0,s*(.51+.16*pump));
      }else if(climb){
        a.rotation.set(-1.47+.57*s*step,0,s*.032);
        elbow.rotation.set(-.39,0,0);
      }else if(sit){
        a.rotation.set(-.56,0,-s*.12);
        elbow.rotation.set(-.58,0,-s*.17);
      }else if(fish||sail){
        // Lead hand holds steady while the free hand reels or waves.
        const wave=sail&&s<0?max(0,sin(t*1.27))**2:0;
        const reel=fish&&s<0,turn=reel?.18*sin(t*6):0;
        a.rotation.set((-1.21+.026*breath+turn)*(1-wave),-s*(reel?.68+.08*cos(t*6):.04),s*2.17*wave);
        elbow.rotation.set(-.827*(1-wave),0,s*wave*(.59+.54*sin(13*t)));
      }
    }
  });
}
export const explorer=(outfit='teal')=>person('explorer',outfit);
export const villager=id=>person(id,id);

// Narrow, folded locks grow from the same vertices as the animated ear or
// coat. Shared base normals blend the roots into the coat at glancing angles.
function tufts(j,g,color,length,skip){
  const p=g.attributes.position,n=g.attributes.normal;
  const points=[],normals=[],indices=[];
  for(let i=0;i<p.count;i+=skip){
    const root=vec().fromBufferAttribute(p,i),out=vec().fromBufferAttribute(n,i);
    if(abs(out.y)>.88||out.z>.7)continue;
    const across=vec(out.z,0,-out.x).normalize();
    const l=length*(.72+.23*cos(1.34*i)),bend=sin(4*i)*.26;
    const a=points.length/3;
    for(const [width,t,h] of [[-.4,0,-.11],[.4,0,-.11],[bend*.5,.42,.23],[bend,1,.19]]){
      const v=root.clone().addScaledVector(across,l*width).addScaledVector(out,l*h);
      points.push(v.x,v.y-t*l,v.z);
      const axis=out.clone().addScaledVector(across,width*.45).normalize();
      normals.push(axis.x,axis.y,axis.z);
    }
    indices.push(a,a+2,a+1,a+1,a+2,a+3,a,a+3,a+2);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  geo.setIndex(indices);
  piece(j,geo,color);
}
// Reuse the same batched shapes, eyes and coat shader across pet species.
export const petTools={joint,ball,form,cord,ring,peepers,tufts,finish};
export function puppy(){
  const honey=0xed9b40,milk=0xffe3a8,sun=0xffbd5d,ear=0xbf6025,deep=0x863a24;
  const root=joint(null,0,0,0,'puppy');
  const rump=joint(root,0,.306,0,'haunches');
  const chest=joint(rump,0,0,.075,'heart');
  const head=joint(chest,0,.272,.208,'puppy head');
  tufts(chest,ball(chest,honey,0,.01,-.076,.168,.162,.309,0,-.06,20),honey,.026,3);
  ball(chest,sun,0,.059,.081,.187,.214,.176,0,.33,18);
  ball(chest,milk,0,.027,.129,.153,.185,.151,0,.11,16);
  for(const s of sides){
    cord(chest,sun,.06,[[s*.138,.101,.135],[s*.160,.049,.158],[s*.178,-.012,.156]],.03,7);
    cord(chest,milk,.052,[[s*.079,.085,.239],[s*.076,.018,.261],[s*.051,-.092,.265]],.12,7);
    ball(chest,0xe78f35,s*.111,.01,-.263,.084,.143,.122,.113*s,.26);
  }
  ring(chest,0x138b93,0,.15,.123,.18,.041,.93,.225);
  ring(chest,0x085262,0,.123,.13,.177,.017,.98,.199);
  ring(chest,brass,0,.079,.328,.025,.006,1,PI/2);
  ball(chest,0x1a7279,0,.036,.335,.048,.048,.015);
  badge(chest,0,.035,.353,.039);
  // A curled, feathery tail. Each strand follows its parent spring.
  const tail=joint(rump,0,.058,-.251,'tail');
  cord(tail,honey,.061,[[0,0,0],[0,.019,-.104],[0,.115,-.203],[0,.254,-.219]],.55,11);
  cord(tail,milk,.047,[[0,.148,-.19],[0,.24,-.218],[0,.327,-.194],[0,.363,-.157]],.06,10);
  for(const s of sides)cord(tail,sun,.038,[[0,.061,-.162],[s*.038,.128,-.23],[s*.039,.213,-.249]],.03,7);
  const coat=form(head,sun,[[-.196,.05,.054,0,.031],[-.181,.121,.131,0,.012],[-.135,.202,.173],[-.078,.231,.211],[-.013,.24,.214],[.079,.234,.205],[.162,.197,.18],[.212,.133,.14],[.234,.074,.077],[.24,.023,.025]],28);
  tufts(head,coat,sun,.035,3);
  for(const s of sides){
    const x=s*.198;
    ball(head,honey,s*.163,.006,.094,.084,.121,.109,.133*s);
    cord(head,sun,.054,[[x,.013,.063],[s*.221,-.048,.053],[s*.267,-.08,.008]],.06,8);
    cord(head,milk,.049,[[s*.184,-.066,.051],[s*.205,-.104,.05],[s*.24,-.13,.043]],.02);
    ball(head,milk,s*.113,.088,.181,.051,.022,.019,-s*.28);
  }
  // Cream blaze, muzzle and round eyes with two sky reflections.
  ball(head,0xffcf80,0,.003,.204,.048,.149,.018);
  const blink=peepers(head,.103,.002,.194,.99,0x8c4c20,true);
  ball(head,milk,0,-.141,.184,.109,.066,.076);
  ball(head,0x652f29,0,-.132,.218,.082,.059,.064);
  const tongue=joint(head,0,-.147,.256,'tongue');
  bun(tongue,0xee6d77,0,-.031,0,.084,.093,.042,.021);
  ball(tongue,0xff8986,0,-.065,.001,.042,.031,.021);
  cord(tongue,0xd75569,.003,[[0,.002,.023],[0,-.037,.022],[0,-.067,.021]],.2);
  const ears=[],legs=[];
  Object.defineProperty(root.userData,'mouth',{value:joint(head,0,-.145,.308,'fetch grip')});
  for(const s of sides){
    ball(head,milk,s*.054,-.084,.222,.085,.066,.089,.2*s,.04,18);
    for(const [x,y,z] of [[.079,-.093,.307],[.104,-.104,.294],[.091,-.108,.297]]){
      ball(head,0xbd7436,s*x,y,z,.005,.005,.004,0,0,7);
    }
    const e=joint(head,s*.181,.121,-.013,'floppy ear');
    const flap=form(e,ear,[[-.28,.011,.016,.094*s,.012],[-.264,.043,.062,.101*s,.003],[-.214,.071,.096,.097*s,-.004],[-.129,.069,.139,.084*s,-.014],[-.044,.074,.12,.073*s,-.009],[.042,.077,.088,.043*s,0],[.075,.046,.044,.016*s,.013],[.083,.015,.02]],16);
    tufts(e,flap,0xc96529,.037,2);
    cord(e,0xe58a3b,.016,[[s*.046,.04,.072],[s*.085,.009,.092],[s*.1,-.103,.115],[s*.109,-.192,.103]],.07,7);
    cord(e,0xd7792d,.014,[[s*.085,-.01,-.097],[s*.108,-.133,-.141],[s*.113,-.22,-.091]],.05,7);
    ears.push({e,s});
    for(const fore of [true,false]){
      const leg=joint(rump,s*.105,.012,fore?.170:-.182,'pup leg');
      ball(leg,fore?sun:honey,0,-.049,0,.079,.113,.083,0,fore?-.04:-.19);
      const paw=joint(leg,0,-.12,0,'pup paw');
      form(paw,fore?sun:honey,[[-.131,.057,.057],[-.062,.06,.061],[.024,.07,.067]],12);
      ball(paw,milk,0,-.14,.026,.077,.06,.094,0,0,12);
      for(let i=-1;i<=1;i++)ball(paw,0xffe9b4,i*.037,-.157,.084-abs(i)*.014,.034,.04,.043,0,0,9);
      legs.push({leg,paw,sign:s*(fore?1:-1),fore});
    }
  }
  form(head,ink,[[-.096,.012,.018,0,.302],[-.076,.044,.033,0,.311],[-.047,.057,.038,0,.306],[-.031,.043,.029,0,.307],[-.025,.019,.018,0,.309]],16);
  ball(head,0x82635d,-.012,-.041,.339,.02,.007,.007,0,0,8);
  for(let s of sides)ball(head,0x17121a,s*.031,-.063,.338,.011,.008,.004,0,0,8);
  cord(head,honey,.049,[[-.083,.193,.029],[.014,.229,.018],[.102,.241,-.006]],.06,9);
  cord(head,sun,.042,[[-.077,.203,.093],[-.017,.239,.079],[.023,.266,.026]],.03,9);
  let phase=0,pacing=0,seated=0,lower=0;
  return finish(root,(t,dt,speed=0,action='idle')=>{
    const happy=action==='happy'||action==='pet'||action==='brush';
    const run=action==='run'||speed>2.5,sit=action==='sit',eat=action==='eat';
    const k=dt===0?1:1-Math.exp(-12*dt);
    pacing+=k*((speed>.05?min(1,speed/1.2):action==='walk'||run?1:0)-pacing);
    seated+=k*((sit?1:0)-seated);
    lower+=k*((eat?1:0)-lower);
    phase+=dt*(8+min(3.6,speed)*2.25);
    const wave=sin(phase)*pacing;
    rump.position.y=.306+.022*abs(wave)+.005*sin(t*3.31)-seated*.084+(action==='jump'?.24*abs(sin(t*5)):happy?.028*abs(sin(t*6)):0);
    rump.rotation.x=-.4*seated;
    chest.rotation.x=.025*sin(t*3.93)+lower*.39;
    chest.rotation.z=.056*wave;
    head.rotation.set(-.125+.044*sin(t*3.14)+lower*(.96+.113*sin(14*t))+.33*seated-happy*.16,
      (1-pacing)*.244*sin(t*1.672),happy?.134*sin(t*8):.096*sin(t*1.99)+wave*.026);
    head.position.y=.275-lower*.102+.006*sin(t*4.2);
    head.position.z=.208+.089*lower;
    tongue.visible=action!=='carry'&&!eat;
    tongue.scale.y=.652+(happy?.41:.108)+.117*sin(t*8.7);
    tongue.rotation.x=-.414-.067*sin(t*8.4);
    tail.rotation.z=sin(t*(happy?13:6.8))*(happy?1.21:.699);
    tail.rotation.x=.187+.17*sin(t*5.07);
    tail.rotation.y=.556*sin(t*(happy?13:6.8));
    blink(t+1.73);
    for(const {e,s} of ears){
      e.rotation.z=s*(.095+.167*abs(wave)+(happy?.129+.097*sin(t*12):0));
      e.rotation.x=pacing*.462+.15*wave-lower;
    }
    for(const {leg,paw,sign,fore} of legs){
      const lift=pacing*max(0,cos(phase)*sign);
      leg.rotation.x=-sign*wave*(run?.774:.495)-lift*.386+seated*(fore?.35:-1.14);
      paw.rotation.x=lift*.654+(fore?0:1.62*seated);
      // Counter the pitch of the haunches. Both front and back paws stay
      // on the deck instead of dipping through it when the puppy sits.
      leg.position.y=.012+seated*(fore?.021:.049)+lift*.057-(1-lift)*.037*abs(wave);
    }
  });
}

// The five playmates have a compact rig. One batch per moving part keeps the
// crowd cheap to draw while allowing independent eye, mouth and body motion.
const children={
 hana:  [0xe9465e,0x933054,0xffbf34,0xffbd8e,0x321f31,0x5b3342,0x833d23,.98],
 leo:   [0x3083d8,0x20498f,0xffbe32,0x995032,0x271929,0x432338,0xb76a28,1.025],
 mia:   [0x32ae8f,0x1e6962,0xffc345,0xda8c5a,0x50283a,0x713145,0x418564,.93],
 oliver:[0xf38327,0x9e462a,0x1a858a,0xffc29b,0x943d24,0xd8682f,0x4588b6,1.04],
 bella: [0x9a56d3,0x594499,0xf56e9c,0xc17451,0x252743,0x454274,0x545099,.96]
};
export function friendModel(id){
  const [shirt,edge,accent,skin,hair,light,iris,size]=children[id];
  const root=joint(null,0,0,0,id),body=joint(root,0,.46,0,'spine');
  const head=joint(body,0,.777,.01,'head');
  const eyes=joint(head,0,-.033,.235,'eye'),mouth=joint(head,0,-.143,.219,'talk');
  const leo=id==='leo',bella=id==='bella',mia=id==='mia',hana=id==='hana',oliver=id==='oliver';
  const orb=(j,c,x,y,z,r,h=r,d=r,a=0,n=8)=>ball(j,c,x,y,z,r,h,d,a,0,n);
  const legs=[],arms=[];
  root.scale.setScalar(size);
  form(head,skin,[[-.252,.071,.058,0,.046],[-.215,.183,.169,0,.019],[-.166,.24,.215],[-.102,.276,.247],[-.005,.285,.26],[.11,.267,.237],[.211,.184,.17],[.252,.07,.06]],22);
  orb(head,hair,0,.037,-.059,.308,.299,.275,0,16);
  for(const s of sides){
    orb(head,skin,s*.274,-.058,-.01,.056,.069,.06);
    orb(head,light,s*.265,.068,.07,.039,.123,.057,s*.215);
    orb(head,leo?0xc96043:0xef8469,s*.172,-.104,.186,.047,.014,.016);
    cord(head,hair,.013,[[s*.062,.06,.242],[s*.123,.079,.226],[s*.17,.065,.195]],.35,5,4);
    orb(eyes,ink,s*.11,0,0,.051,.063,.021,0,12);
    orb(eyes,iris,s*.109,-.008,.008,.045,.052,.024);
    orb(eyes,0x1d1626,s*.109,.006,.019,.037,.043,.02);
    orb(eyes,shine,s*.109-.013,.024,.039,.014,.014,.006);
    orb(eyes,shine,s*.109+.014,-.018,.036,.006,.006,.003);
    if(mia||bella)cord(eyes,ink,.006,[[s*.136,.038,.005],[s*.155,.041,.002],[s*.173,.054,0]],.2,4,3);
    if(hana||oliver)for(let i=0;i<3;i++)orb(head,0xb35837,s*(.147+i*.016),-.087+(i%2)*.007,.21-.012*i,.005);
  }
  orb(head,new THREE.Color(skin).multiplyScalar(.88),0,-.091,.248,.025,.018,.018);
  cord(head,0x8d3335,.008,[[-.06,-.134,.227],[-.023,-.156,.221],[.023,-.156,.221],[.06,-.134,.227]],.56,5,6);
  orb(mouth,0x762035,0,0,.007,.043,.029,.013);
  orb(mouth,0xf27679,0,-.012,.015,.028,.011,.007);
  for(let i=0;i<6;i++){
    const x=(i-2.5)*.079,z=.203-1.31*x*x;
    const h=leo?.24:mia?.159+.012*sin(1.7*i):.19+.035*sin(1.7*i);
    orb(head,i%2?hair:light,x,h,z,.084,leo?.101:mia?.071:.09,.08,leo?0:-.76,10);
  }
  if(hana){
    for(const s of sides){
      orb(head,hair,s*.246,.206,-.089,.15,.156,.149,.34*s,12);
      ring(head,cherry,s*.207,.159,-.08,.134,.02,1,0,-s*.64);
      for(let k=0;k<5;k++)orb(head,cream,s*.241+.046*cos(k*tau/5),.193+.046*sin(k*tau/5),.088,.032);
      orb(head,accent,s*.241,.193,.108,.028);
    }
  }else if(leo){
    for(let i=0;i<15;i++){
      const a=i*tau/15;
      orb(head,i%3?hair:light,.241*cos(a),.204+.031*sin(i*7),.203*sin(a)-.024,.106,.123,.1);
    }
    orb(head,hair,.02,.296,-.02,.221,.108,.204);
    form(head,accent,[[.102,.312,.277],[.171,.315,.288]],20);
    form(head,shirt,[[.12,.315,.282],[.148,.317,.29]],20);
  }else if(mia){
    for(const s of sides){
      for(let i=0;i<5;i++)orb(head,i%2?hair:light,s*(.283+.02*sin(i*2)),-.059-.066*i,-.087+.01*i,.067,.091,.081,s*.37);
      orb(head,accent,s*.292,-.318,-.026,.062,.029,.066);
      orb(head,hair,s*.296,-.383,-.025,.062,.072,.058);
    }
    // A wide-brim sun hat with a daisy.
    form(head,0xffc361,[[.163,.33,.322],[.247,.317,.309],[.367,.23,.23],[.397,.152,.158]],20);
    orb(head,0xffd67a,0,.149,0,.411,.037,.382,0,20);
    form(head,shirt,[[.184,.335,.328],[.23,.329,.32]],20);
    for(let n=0;n<6;n++)orb(head,cream,.148+.056*sin(n*tau/6),.235+.056*cos(n*tau/6),.288,.037);
    orb(head,cherry,.148,.235,.315,.042);
  }else if(oliver){
    // Tiny brass-rimmed goggles resting on a pilot's cap.
    form(head,edge,[[.1,.314,.286],[.243,.306,.29],[.342,.205,.214],[.377,.061,.062]],20);
    ring(head,leather,0,.217,0,.305,.029,.98);
    for(const s of sides){
      orb(head,0x382932,s*.114,.218,.274,.119,.109,.056);
      orb(head,accent,s*.114,.218,.299,.086,.08,.043);
      ring(head,brass,s*.114,.218,.313,.09,.014,1,PI/2);
      orb(head,0xcafdf2,s*.114-.017,.248,.336,.044,.011,.009,.73);
      ring(head,0x44263a,s*.111,-.029,.258,.084,.008,.95,PI/2);
    }
    orb(head,0x44263a,0,-.023,.269,.036,.007,.007);
  }else{
    orb(head,hair,0,-.054,-.161,.33,.278,.204,0,14);
    for(const s of sides){
      orb(head,hair,s*.265,-.062,-.019,.082,.193,.159,s*.14);
      orb(head,accent,s*.323,-.032,.005,.054,.138,.121);
      orb(head,edge,s*.36,-.032,.005,.043,.111,.092);
    }
    for(let i=0;i<7;i++)orb(head,light,.225-.074*i,.142,.209-1.42*(.225-.074*i)**2,.067,.076,.074,-.17);
    cord(head,accent,.024,[[-.333,.033,.007],[-.288,.211,.014],[0,.35,.02],[.288,.211,.014],[.333,.033,.007]],1,6,15);
    badge(head,.197,.16,.218,.063,-.22);
  }
  const skirt=mia||bella;
  form(body,skin,[[.46,.085,.083],[.59,.09,.084]],12);
  form(body,shirt,[[-.005,.189,.122],[.038,.218,.156],[.135,.19,.158],[.292,.185,.133],[.394,.207,.127],[.451,.164,.105],[.489,.112,.091]],14);
  if(skirt){
    form(body,edge,[[-.084,.255,.182],[.034,.219,.173],[.15,.196,.163]],14);
    form(body,accent,[[-.069,.254,.185],[-.044,.249,.182]],14);
  }else form(body,edge,[[.003,.203,.158],[.025,.223,.163],[.051,.218,.16]],14);
  if(leo){
    form(body,cream,[[.251,.192,.147],[.33,.194,.14]],14);
    for(let i=0;i<2;i++)bun(body,edge,.013-.02*i,.291-.078*i,.146,.132,.035,.023,.008,i?1.07:0);
    for(let i=0;i<2;i++)bun(body,cream,.013-.02*i,.302-.098*i,-.151,.16,.041,.023,.009,i?-1.07:0);
  }else if(oliver){
    cord(body,edge,.013,[[0,.04,.161],[0,.168,.153],[0,.413,.123]]);
    for(const s of sides)bun(body,cream,s*.091,.153,.151,.116,.092,.02,.009,-s*.12);
    bun(body,edge,0,.226,-.179,.344,.366,.147,.042);
    bun(body,shirt,0,.278,-.25,.317,.167,.047,.016);
    badge(body,0,.213,-.278,.047);
  }else{
    for(const s of sides)orb(body,accent,.055*s,.403,.121,.075,.045,.029,s*.35);
    orb(body,brass,0,.403,.143,.034);
    if(hana){
      cord(body,leather,.023,[[-.139,.42,.092],[0,.249,.149],[.157,.077,.121]]);
      bun(body,accent,.113,.084,.134,.188,.134,.078,.027,.23);
      badge(body,.119,.092,.177,.034);
    }else if(bella){
      // Pair of eighth notes.
      for(const s of sides){
        orb(body,cream,.057*s-.022,.193+.026*s,.161,.039,.026,.015,.37);
        bun(body,cream,.057*s,.24+.026*s,.149,.015,.102,.016,.004);
      }
      bun(body,cream,0,.282,.149,.14,.027,.02,.004,.41);
    }else for(let i=0;i<3;i++)orb(body,brass,0,.204+i*.059,.155-i*.006,.014);
  }
  ring(body,accent,0,.457,0,.146,.037,.77);
  for(const s of sides){
    const a=joint(body,s*.206,.381,0,'arm');
    form(a,shirt,[[-.231,.066,.061],[-.112,.085,.083],[.022,.073,.072],[.057,.025,.025]],9);
    form(a,accent,[[-.228,.072,.073],[-.187,.076,.076]],9);
    orb(a,skin,0,-.27,.026,.068,.089,.076);
    orb(a,skin,-s*.041,-.244,.074,.031,.045,.043);
    arms.push(a);
    const leg=joint(body,s*.101,0,0,'leg');
    form(leg,skirt?cream:0x364763,[[-.211,.068,.067],[-.14,.088,.088],[.03,.092,.094],[.097,.068,.064]],10);
    form(leg,cream,[[-.323,.062,.064],[-.188,.069,.068]],9);
    form(leg,accent,[[-.245,.069,.07],[-.221,.071,.068]],9);
    form(leg,edge,[[-.444,.084,.123,0,.036],[-.387,.094,.145,0,.048],[-.312,.072,.069]],12);
    form(leg,cream,[[-.46,.084,.132,0,.049],[-.432,.094,.143,0,.049]],12);
    orb(leg,shirt,0,-.387,.113,.086,.043,.075);
    legs.push(leg);
  }
  let phase=0,stride=0,gesture=0;
  const offset=Object.keys(children).indexOf(id)*1.385;
  return finish(root,(time,dt,speed=0,pose='idle',cue)=>{
    const t=time+offset,k=dt?1-Math.exp(-15*dt):1;
    const run=pose==='run'||speed>2.45,wave=pose==='wave',talk=pose==='talk'||root.userData.speaking,cheer=pose==='happy',jump=pose==='jump',sit=pose==='sit';
    phase+=dt*(4.2+min(4,speed)*2.41);
    stride+=k*((run||pose==='walk'?1:min(1,speed/1.5))-stride);
    gesture+=k*((wave?1:0)-gesture);
    const swing=sin(phase)*stride,kick=pose==='kick'?kickSwing(cue??(time%.56)):0;
    body.position.y=sit?.088:.46+(cheer?.086*abs(sin(5*t)):0);
    body.rotation.y=-swing*.078;
    head.rotation.set(-.016+(talk?.096*sin(t*9):.045*sin(t*2)),(1-stride)*.162*sin(t*1.3),.048*sin(t*3.1)+.104*gesture);
    eyes.scale.y=1-.95*max(0,1-abs(t%3.7-2.6)*12,1-abs(t%5.1-3.11)*14);
    mouth.visible=talk||cheer||wave;
    mouth.scale.y=talk?.65+.33*sin(20*t):.63;
    for(let i=0;i<2;i++){
      const s=sides[i],leg=legs[i],a=arms[i];
      const flex=i?kick:0;
      a.rotation.x=s*swing*(run?.71:.57)+(talk?-.66+.27*sin(t*6+s):.36*s*kick);
      a.rotation.z=s*(.178+.029*sin(t*2)+(cheer?2.36+.1*sin(t*12):jump?1.21:talk?.25:i?gesture*(2.13+.38*sin(t*12)):abs(kick)*.39));
      const lift=max(0,s*cos(phase))*stride;
      leg.rotation.x=sit?-1.16:jump?-.66*s:-flex-s*swing*(run?.78:.53);
      // Plant the heel first, then roll the toe off the ground.
      const pitch=leg.rotation.x;
      const floor=.46*(cos(pitch)-1)+.049*sin(pitch)+.132*abs(sin(pitch));
      leg.position.y=sit||jump?0:(flex?max(0,floor):floor+lift*(run?.115:.079));
    }
  });
}
