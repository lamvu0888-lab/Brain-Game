import * as THREE from 'three';
import {batch} from './render.js';

// Original storybook exteriors. Local coordinates face the viewer (+Z).
// Textures are painted at startup, with a seeded palette and no remote assets.
const V=THREE.Vector3, PI=Math.PI, TAU=PI*2;
const unit=new THREE.BoxGeometry(), planeGeo=new THREE.PlaneGeometry();
const bulbGeo=new THREE.SphereGeometry(1,8,5), budGeo=new THREE.IcosahedronGeometry(1,0);
const materialCache=new Map(), geoCache=new Map();
function seeded(s){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
function surface(key,color,draw=null,opts={}){
  if(!materialCache.has(key)){
    const m=new THREE.MeshStandardMaterial({color,roughness:.82,...opts});
    m.name=String(key);
    if(draw){
      const a=document.createElement('canvas');a.width=512;a.height=512;
      draw(a.getContext('2d'),seeded(3501+key.length));
      const t=new THREE.CanvasTexture(a);t.colorSpace=THREE.SRGBColorSpace;
      t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;m.map=t;
      // The same painted map masks the light behind curtains and lettering.
      if(opts.emissive)m.emissiveMap=t;
      if(m.name.startsWith('shingle')){m.bumpMap=t;m.bumpScale=.123}
      if(m.name.startsWith('render')){m.bumpMap=t;m.bumpScale=.054}
    }
    materialCache.set(key,m);
  }
  return materialCache.get(key);
}
// Encode small painted objects in vertex color, so books, flowers, trim
// and toys can share one draw call despite the palette of each storefront.
const enamel=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});
const paints=new Map(), paintedGeometry=new WeakMap();
function solid(color){
  if(!paints.has(color))paints.set(color,new THREE.Color(color));
  return paints.get(color);
}
function painted(geo,color){
  let variants=paintedGeometry.get(geo);
  if(!variants){variants=new Map();paintedGeometry.set(geo,variants)}
  if(!variants.has(color)){
    const g=geo.clone(),rgb=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<rgb.length;i+=3)color.toArray(rgb,i);
    g.setAttribute('color',new THREE.BufferAttribute(rgb,3));
    variants.set(color,g);
  }
  return variants.get(color);
}
function group(parent,x=0,y=0,z=0,yaw=0){
  const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=yaw;parent.add(g);return g;
}
function mesh(p,geo,m,x=0,y=0,z=0){
  if(m.isColor){geo=painted(geo,m);m=enamel}
  const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=true;
  o.position.set(x,y,z);p.add(o);return o;
}
function box(p,m,x,y,z,w,h,d){const t=mesh(p,unit,m,x,y,z);t.scale.set(w,h,d);return t}
function face(p,m,x,y,z,w,h){const t=mesh(p,planeGeo,m,x,y,z);t.scale.set(w,h,1);return t}
function oval(p,m,x,y,z,w,h=w,d=w,low=false){const t=mesh(p,low?budGeo:bulbGeo,m,x,y,z);t.scale.set(w,h,d);return t}
function post(p,m,x,y,z,r,h,ratio=1,n=12){
  const k=ratio+'_'+n;
  if(!geoCache.has(k))geoCache.set(k,new THREE.CylinderGeometry(ratio,1,1,n));
  const t=mesh(p,geoCache.get(k),m,x,y,z);t.scale.set(r,h,r);return t;
}
function bar(p,m,a,b,w,d=w){
  const q=new V(...a),v=new V(...b).sub(q);
  const o=box(p,m,0,0,0,w,v.length(),d);
  o.position.copy(q).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return o;
}
function ring(p,m,x,y,z,r,t,arc=TAU){
  const key=[r,t,arc].join();
  if(!geoCache.has(key))geoCache.set(key,new THREE.TorusGeometry(r,t,5,arc===TAU?22:12,arc));
  return mesh(p,geoCache.get(key),m,x,y,z);
}
function grad(c,colors){
  const g=c.createLinearGradient(0,0,0,512);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));c.fillStyle=g;c.fillRect(0,0,512,512);
}
function stroke(c,color,w,...a){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.stroke();
}
function grain(c,r,n=2400){
  for(let i=0;i<n;i++){c.fillStyle=r()<.45?'#67351420':'#fffff728';c.fillRect(r()*512,r()*512,1+r()*3,1+r()*4)}
}
function timber(col){
  return surface('timber'+col,col,(c,r)=>{
    grad(c,['#dbbca4','#ffe5d0','#f0cdb4']);
    for(let i=0;i<120;i++){
      let x=r()*512,y=r()*514;
      c.lineWidth=1+r()*6;c.strokeStyle=r()<.43?'#ffefe034':'#692b151d';
      c.beginPath();c.moveTo(x,y-168);c.bezierCurveTo(x+r()*20,y-65,x-5,y,x+r()*20,y+220);c.stroke();
    }
    grain(c,r,800);
  });
}
function stucco(col){
  return surface('render'+col,col,(c,r)=>{
    grad(c,['#775857','#f0d4be','#fff3e8','#fff','#efcfac','#8d6953']);
    for(let i=0;i<124;i++){
      const x=r()*512,y=13+r()*86;
      const streak=c.createLinearGradient(0,0,0,y);
      streak.addColorStop(0,'#39202937');streak.addColorStop(1,'#39152400');
      c.fillStyle=streak;c.fillRect(x,0,1+r()*6,y);
    }
    for(let i=0;i<1900;i++){
      c.fillStyle=r()<.5?'#ffeedd23':'#a75a2810';
      c.beginPath();c.arc(r()*512,r()*512,r()*9,0,TAU);c.fill();
    }
    grain(c,r,4400);
  });
}
function stone(){
  return surface('ashlar',0xffffff,(c,r)=>{
    c.fillStyle='#9b7763';c.fillRect(0,0,512,512);
    for(let row=0;row<5;row++)for(let i=-1;i<=9;i++){
      const x=(i+(row%2)*.5)*512/9,y=row*512/5;
      c.beginPath();c.roundRect(x+1,y+3,55,97,7);c.fillStyle=['#dbac86','#c7906d','#eac4a0','#d5ac8d'][r()*4|0];c.fill();
      stroke(c,'#faeccaab',5,x+5,y+8,x+51,y+8);
      stroke(c,'#9a604470',6,x+7,y+94,x+51,y+94);
    }
    grain(c,r);
  });
}
function roof(col){
  return surface('shingle'+col,col,(c,r)=>{
    c.fillStyle='#6a514e';c.fillRect(0,0,512,512);
    for(let j=-1;j<12;j++)for(let k=-1;k<16;k++){
      const x=(k+.5*(j%2))*32,y=512*j/12,h=512/12+7;
      const g=c.createLinearGradient(0,y,0,y+h);
      const l=r()*15;
      g.addColorStop(0,'hsl(28 12% '+(34+l)+'%)');g.addColorStop(.37,'hsl(26 8% '+(69+l)+'%)');
      g.addColorStop(.77,'hsl(30 15% '+(84+l)+'%)');
      g.addColorStop(.93,'hsl(30 12% '+(71+l)+'%)');g.addColorStop(1,'#fffafa');
      c.fillStyle=g;c.beginPath();c.roundRect(x+.7,y,30.7,h,[0,0,8,8]);c.fill();
      stroke(c,'#fffcdda2',1.6,x+4,y+8,x+4,y+h-7);
      stroke(c,'#361c2740',2.2,x+29,y+6,x+29,y+h-7,x+26,y+h-3,x+5,y+h-3);
      for(let n=0;n<5;n++){
        c.fillStyle=r()<.45?'#ffe6d32f':'#39344824';
        c.fillRect(x+5+r()*22,y+3+r()*26,1,r()*12+4);
      }
    }
    grain(c,r,2000);
  },{roughness:.39,metalness:.055});
}
// Painted interiors keep the silhouettes behind the panes cheap, even on
// mobile. Window bars, sills, merchandise and awnings sit in front in 3D.
function glazing(type){
  const lit=type==='warm'||type==='display';
  return surface(type,0xffffff,(c,r)=>{
    if(type==='leaf'){
      grad(c,['#2a415c','#83cbd3','#ffdc89','#f8b354','#366562']);
      for(let j=0;j<32;j++){
        const x=r()*512,y=234+r()*270;
        stroke(c,'#456344',6,x,y,x+25,512);
        c.fillStyle=['#1b5557','#4d874b','#8aab56','#30554f'][r()*4|0];
        c.beginPath();c.ellipse(x,y,25,52,r()*2-1,0,TAU);c.fill();
      }
    }else if(lit){
      grad(c,['#6b3738','#ffa549','#ffe797','#ffbb54','#854034']);
      // The hanging shade, lit wall and small plants behind the curtain.
      const x=type==='warm'?169:276,y=type==='warm'?141:219;
      const light=c.createRadialGradient(x,y,12,x,y,235);
      light.addColorStop(0,'#fffde3');light.addColorStop(.39,'#fff2a89e');light.addColorStop(1,'#ff993000');
      c.fillStyle=light;c.fillRect(0,0,512,512);
      stroke(c,'#673a30',5,x,0,x,y);
      c.fillStyle='#fffbe2';c.beginPath();c.arc(x,y,22,0,TAU);c.fill();
      c.fillStyle='#73383c';c.beginPath();c.moveTo(x-62,y-4);c.lineTo(x-20,y-42);c.lineTo(x+20,y-42);c.lineTo(x+62,y-4);c.fill();
      c.fillStyle='#853f32b5';c.fillRect(0,395,512,17);
      for(let n=0;n<16;n++){
        const h=33+r()*62;
        c.fillStyle=['#723c40b3','#a754388c','#52303e92'][n%3];
        c.fillRect(130+n*18,393-h,16,h);
      }
      if(type==='warm')for(const s of [-1,1]){
        c.save();c.translate(s===1?0:512,0);c.scale(s,1);
        c.beginPath();c.moveTo(0,0);c.lineTo(144,0);
        c.bezierCurveTo(138,97,95,275,55,321);
        c.lineTo(88,512);c.lineTo(0,512);c.closePath();c.clip();
        c.fillStyle='#b4442fca';c.fillRect(0,0,192,512);
        for(let j=0;j<10;j++)stroke(c,j%2?'#81272e9c':'#ffa44988',9,j*16,0,j*6,314,j*10,512);
        stroke(c,'#ffcc61',15,0,329,96,310);c.restore();
      }
    }else{
      grad(c,['#223553','#728cb1','#fec592','#ac695b','#404453']);
      c.fillStyle='#17294782';
      for(let i=0;i<22;i++){
        const x=i*25,y=350+Math.sin(i*.3)*60+r()*60;
        c.fillRect(x,y,25,512-y);
        c.beginPath();c.arc(x,y,42,0,TAU);c.fill();
      }
    }
    for(let i=0;i<4;i++)stroke(c,'#b1daff21',i%2?12:47,i*154-100,0,i*154-441,512);
    const f=c.createLinearGradient(0,0,512,0);
    f.addColorStop(0,'#351830a6');f.addColorStop(.15,'#532f3f00');f.addColorStop(.87,'#532f3f00');f.addColorStop(1,'#311832aa');c.fillStyle=f;c.fillRect(0,0,512,512);
    // Tiny rain beads catch the light at the base of each pane.
    for(let i=0;i<252;i++){
      const x=r()*512,y=r()*512;
      stroke(c,'#132d4545',2,x,y,x,y+2.4);
      stroke(c,'#ffeebd8c',2,x,y+3,x,y+4);
    }
  },{roughness:.192,metalness:.12,emissive:lit?0xffd393:0xffece6,emissiveIntensity:lit?1.6:type==='leaf'?.76:.32});
}
function triangle(p,m,y,w,h,z){
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute([-w/2,0,0,w/2,0,0,0,h,0],3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1],2));
  geo.computeVertexNormals();mesh(p,geo,m,0,y,z);
}
function pitched(p,tiles,eave,w,d,h,wall,trim,fascia,notch=null){
  const a=Math.atan2(h,w*.5),len=Math.hypot(h,w*.5);
  for(const s of [1,-1]){
    const end=group(p,0,0,s>0?0:-d,s>0?0:PI);
    triangle(end,wall,eave,w,h,.009);
    box(end,trim,0,eave,.032,w,.15,.14);
    for(const k of [-1,1]){
      const x=w*.25*k;
      const edge=box(end,trim,x,eave+h*.5,.285,len/.99+.58,.225,.24);
      edge.rotation.z=-k*a;
      box(end,fascia,x,eave+h*.5+.082,.414,len+.57,.057,.055).rotation.z=-k*a;
      box(end,trim,k*w*.416,eave-.108,.076,.146,.31,.36);
    }
    const x=s*w*.25;
    box(p,trim,x,eave+h*.5,-d*.5,len+.64,.14,d+.64).rotation.z=-s*a;
    const slope=group(p,0,eave+h,-d*.5,-s*PI/2);
    // Align local plane +Y to ridge, +Z to outward normal.
    const g=group(slope,0,0,0,PI);
    const plane=face(g,tiles,0,-(len+.32)*Math.sin(a)*.5+.11,(len+.32)*Math.cos(a)*.5,d+.74,len+.42);
    plane.rotation.x=a-PI*.5;
    const edgeX=s*(w*.5+.29*Math.cos(a)),edgeY=eave-.29*Math.sin(a);
    // Leave a gap where a projecting attic gable joins the eave.
    const half=d*.5+.355;
    const ranges=(s<0&&notch)?[[-half,notch.x-notch.r],[notch.x+notch.r,half]]:[[-half,half]];
    for(const [start,end] of ranges){
      if(end>start)box(p,fascia,edgeX,edgeY,(start+end-d)*.5,.135,.16,end-start);
    }
    // A lipped rain gutter sits on the exposed edge of a full roof.
    if(d>4){
      const gutter=surface('zinc',0x496363,null,{metalness:.55,roughness:.33});
      const drop=group(p,edgeX+s*.071,edgeY-.067,-d*.5);
      for(const [start,end] of ranges){
        if(end>start)post(drop,gutter,0,0,(start+end)*.5,.084,end-start,1,9).rotation.x=PI/2;
      }
      for(const j of [-1,1]){
        const z=j*(d*.5-.13);
        const dx=-s*.251;
        bar(drop,gutter,[0,0,z],[dx,-.297,z],.079);
        post(drop,gutter,dx,-edgeY*.5-.074,z,.043,edgeY-.402,1,7);
        for(const y of [-.29,-edgeY*.52,-edgeY+.22])post(drop,fascia,dx,y,z,.056,.047,1,7);
        bar(drop,gutter,[dx,-edgeY+.128,z],[dx+s*.21,-edgeY+.027,z],.088);
      }
      for(let j=0;j<8;j++){
        const z=(j-3.5)*d/8;
        if(!ranges.some(([start,end])=>z>=start&&z<=end))continue;
        box(drop,trim,-s*.132,-.087,z,.33,.116,.104);
        box(drop,fascia,.071*s,.003,z,.048,.159,.046);
      }
    }
  }
  post(p,tiles,0,eave+h+.106,-d*.5,.133,d+.87,1,9).rotation.x=PI/2;
  const caps=Math.ceil((d+.87)/.52);
  for(let i=0;i<caps;i++){
    post(p,tiles,0,eave+h+.109,.424-i*(d+.87)/caps,.145,.057,1,7).rotation.x=PI/2;
  }
}
function flowerbox(p,x,y,z,w,r){
  const rim=solid(0xaf5936),base=solid(0xc67344);
  box(p,base,x,y,z,w,.21,.28);box(p,rim,x,y+.078,z,w+.042,.083,.337);
  for(let i=0,n=Math.max(4,Math.round(w*4));i<n;i++){
    const px=x+w*(i+.52)/n-w*.5,py=y+.175+r()*.093;
    oval(p,solid(i%2?0x528235:0x78a235),px,py,z,.28,.19,.23,true);
    const col=solid([0xf34267,0xffa29b,0xffcd49,0xfff7c6][Math.floor(4*r())]);
    for(let j=0;j<3;j++)
      oval(p,col,px+r()*.21-.095,py+r()*.148,z+.16+r()*.043,.057,.059,.055,true);
    if(i%3===2)for(let k=0;k<4;k++)
      oval(p,solid(0x529552),px+.053*Math.sin(k*3),py-k*.101,z+.186,.091,.105,.064,true);
  }
}
function windowPane(p,x,y,w,h,trim,cream,r,mode){
  const g=group(p,x,y,.045);
  box(g,trim,0,0,0,w+.15,h+.17,.143);
  face(g,glazing(mode),0,0,.075,w,h);
  for(const a of [-1,1]){
    box(g,cream,a*(w/2-.013),0,.096,.064,h,.066);
    box(g,cream,0,a*(h/2-.014),.092,w,.055,.059);
  }
  box(g,cream,0,.092,.1,w,.05,.048);
  box(g,cream,0,0,.102,.054,h,.05);
  box(g,trim,0,-h/2-.09,.051,w+.36,.13,.32);
  box(g,trim,0,h/2+.078,.083,w+.324,.127,.249);
  box(g,cream,0,h/2+.13,.095,w+.394,.042,.296);
  for(const s of [-1,1]){
    box(g,trim,s*(w*.5-.042),-h/2-.232,.073,.093,.174,.185);
  }
  if(mode==='leaf')return;
  if(r()>.4)flowerbox(g,0,-h/2,.244,w+.04,r);
}
function roundWindow(p,x,y,z,r,frame,glass){
  const g=group(p,x,y,z);
  mesh(g,new THREE.CircleGeometry(r,24),glass);
  ring(g,frame,0,0,.025,r,.099);
  ring(g,solid(0xffd49a),0,0,.063,r*.88,.027);
  for(let i=0;i<4;i++)box(g,frame,0,0,.036,.045,r*1.86,.042).rotation.z=i*PI/4;
  oval(g,solid(0xffbb38),0,0,.061,r*.173,r*.173,.09);
}
function door(p,color,frame,cream,gold,id){
  // Recess visible during the door swing.
  const recess=solid(0x442d39);
  box(p,recess,0,.891,.116,1.35,1.782,.027);
  mesh(p,new THREE.CircleGeometry(.666,24,0,PI),recess,0,1.765,.105);
  const d=group(p,-.665,0,.163);
  p.userData.door=d;
  const panel=group(d,.665,0,0);
  box(panel,color,0,.886,0,1.33,1.77,.123);
  mesh(panel,new THREE.CircleGeometry(.665,24,0,PI),color,0,1.765,.061);
  for(const s of [-1,1]){
    box(p,frame,s*.72,.904,.077,.139,1.82,.27);
    box(p,cream,s*.796,.875,.081,.06,1.75,.234);
    box(p,cream,s*.746,.17,.082,.26,.34,.325);
    box(p,cream,s*.75,1.746,.085,.275,.115,.32);
    box(panel,frame,s*.268,.469,.063,.48,.686,.039);
    box(panel,color,s*.268,.472,.087,.413,.607,.039);
  }
  ring(p,frame,0,1.768,.113,.714,.093,PI);ring(p,cream,0,1.768,.124,.826,.055,PI);
  box(p,cream,0,2.556,.143,.21,.248,.21);
  roundWindow(panel,0,1.53,.069,.402,gold,glazing('warm'));
  // Embossed postal slot, a key plate and an inset step.
  box(panel,frame,0,.916,.096,.464,.124,.054);
  box(panel,gold,0,.939,.128,.489,.065,.038);
  box(panel,gold,.492,.923,.105,.107,.277,.041);
  oval(panel,gold,.492,.972,.165,.088);
  oval(panel,recess,.492,.852,.127,.021,.032,.014);
  box(p,stone(),0,.045,.232,1.814,.09,.655);
  box(p,frame,0,.093,.381,1.261,.019,.267);
  for(let j=-4;j<=4;j++)box(p,cream,j*.135,.104,.381,.017,.011,.233);
  // The door swings as a single unit. Merge its parts before marking it as
  // interactive, so the exterior's static batch leaves the hinge intact.
  batch(d);
  d.userData.action='enter:'+id;
  // Doorposts carry tiny brass corner plates.
  for(let s of [-1,1])for(let y of [.496,1.576])box(p,gold,s*.708,y,.219,.094,.082,.026);
}
function chimney(p,x,y,z){
  const pot=solid(0xad5536),ash=stone();
  box(p,ash,x,y-1.07,z,.654,2.24,.645);
  box(p,pot,x,y,z,.76,.23,.74);
  for(let s of [-1,1]){
    post(p,pot,x+s*.176,y+.267,z,.126,.393);
    post(p,ash,x+s*.176,y+.433,z,.146,.092);
  }
}


function sign(p,id,label,y,width,frame,gold){
  const hue={pier:'#215982',market:'#944028',home:'#227977',bakery:'#903d42',greenhouse:'#146453',library:'#273765'}[id];
  const m=surface('sign'+id,0xffffff,(c,r)=>{
    c.fillStyle=hue;c.fillRect(0,0,512,512);
    grain(c,r,720);
    c.strokeStyle='#ffc674';c.lineWidth=4;
    c.beginPath();c.roundRect(6,19,500,474,[43]);c.stroke();
    c.save();c.translate(256,252);c.scale(1,4.36);
    c.font='bold 84px Georgia,"Noto Serif","DejaVu Serif",serif';
    c.textAlign='center';c.textBaseline='middle';
    c.fillStyle='#421c22';c.fillText(label,1,6,409);
    c.fillStyle='#fff4ca';c.fillText(label,0,0,409);
    for(const s of [-1,1]){
      c.fillStyle='#ffd18d';c.beginPath();c.moveTo(s*222,-10);c.lineTo(s*215,0);c.lineTo(s*222,10);c.lineTo(s*229,0);c.fill();
    }
    c.restore();
  },{emissive:0xffe0b4,emissiveIntensity:.77});
  box(p,frame,0,y,.186,width+.098,.754,.25);
  face(p,m,0,y,.314,width,.68);
  for(const s of [-1,1])box(p,gold,0,y+s*.363,.205,width+.134,.044,.283);
}
function lamp(p,x,y,light){
  const iron=solid(0x594137),copper=solid(0xab7549);
  box(p,iron,x,y+.13,.21,.077,.076,.43);
  post(p,light,x,y-.053,.37,.137,.32,1,6);
  post(p,copper,x,y+.157,.37,.217,.148,.3,6);
  for(const s of [-1,1]){
    post(p,iron,x,y-.049+s*.159,.37,.155,.045,1,6);
    box(p,iron,x+s*.109,y-.049,.43,.021,.34,.021);
  }
  oval(p,copper,x,y-.274,.37,.058,.088,.058,true);
}
function awning(p,x,w,fabric,light){
  const cream=solid(0xffe6b6),g=group(p,x,2.45,.132);
  for(let i=0;i<11;i++){
    const d=w/11,x=(i-5)*d,m=i%2?cream:fabric;
    box(g,m,x,-.159,.368,d+.001,.05,.86).rotation.x=.397;
    box(g,m,x,-.355,.753,d,.134,.047);
    mesh(g,new THREE.CircleGeometry(d*.5,9,PI,PI),m,x,-.418,.777);
    if(i%2)oval(g,light,x,-.532,.735,.046,.063,.046,true);
    if(i===0||i===10){
      bar(g,fabric,[x,-.66,.035],[x,-.322,.699],.044);
      box(g,cream,x,-.46,.054,.067,.565,.089);
    }
  }
}
function shopfront(p,x,id,frame,cream,light){
  const g=group(p,x,1.391,.054);
  box(g,frame,0,0,.034,2.17,1.887,.115);
  face(g,glazing('display'),0,0,.103,2,1.716);
  for(let s of [-1,1]){
    box(g,frame,s*1.026,0,.219,.101,1.736,.353);
    box(g,cream,s*.968,-.224,.428,.027,1.361,.039);
    box(g,cream,s*.408,.69,.313,.058,.417,.09);
  }
  box(g,cream,0,.478,.318,2.08,.055,.093);
  box(g,cream,0,-.989,.199,2.38,.169,.519);
  box(g,frame,0,-.934,.207,2.26,.096,.56);
  for(let j=0;j<2;j++){
    const y=j*.62-.868;
    box(g,frame,0,y,.197,2.063,.084,.41);
    box(g,cream,0,y-.022,.413,2.127,.031,.031);
    if(id==='library'){
      for(let i=0;i<13;i++){
        const h=.306+.203*Math.sin(i*7.97)**2;
        const x=(i-6)*.142;
        box(g,solid([0x517681,0xa94731,0xc18834,0x4e5683,0x9e5146][(i+j)%5]),x,y+h/2+.046,.226,.14,h,.245);
        box(g,cream,x,y+h*.84,.354,.122,.032,.012);
      }
    } else {
      for(let i=0;i<4;i++){
        const x=(i-1.5)*.455;
        post(g,cream,x,y+.066,.24,.225,.056,1,10);
        if(id==='pier'){
          if(j===0){
            // Tapered bottles of sea glass and brass lids.
            const col=solid(i%2?0x287684:0x529bb0);
            post(g,col,x,y+.219,.246,.113,.25,.96,9);
            post(g,col,x,y+.379,.246,.109,.071,.41,9);
            post(g,cream,x,y+.445,.246,.048,.083,1,8);
            post(g,cream,x,y+.21,.246,.115,.117,1,9);
          }else{
            const col=solid(i%2?0xd54834:0x23659a);
            ring(g,col,x,y+.289,.27,.146,.055);
            for(let k=0;k<4;k++){
              const a=k*PI*.5;
              box(g,cream,x+.146*Math.cos(a),y+.289+.146*Math.sin(a),.27,.103,.077,.11).rotation.z=a;
            }
          }
        }else if(id==='market'){
          const m=solid([0xfe6050,0x4cbd99,0xffbc46,0xcd78a9][i]);
          if(j===0){
            oval(g,m,x,y+.234,.256,.171,.171,.171);
            ring(g,cream,x,y+.234,.256,.169,.017).rotation.x=.91;
          }else{
            const plush=group(g,x,y+.28,.291);
            oval(plush,m,0,0,0,.166,.144,.125);
            for(let s of [-1,1]){
              oval(plush,m,s*.116,.119,0,.072,.084,.057,true);
              oval(plush,frame,s*.059,.011,.121,.019,.022,.013,true);
            }
            oval(plush,cream,0,-.046,.122,.065,.046,.025);
            oval(plush,frame,0,-.03,.146,.024,.016,.009,true);
          }
        }else if(j===0){
          oval(g,solid(0xbf5f21),x,y+.225,.25,.223,.154,.136);
          for(let n=-1;n<=1;n++)
            oval(g,solid(0xffba47),x+n*.093,y+.312,.314,.032,.055,.059,true).rotation.z=-.42;
        }else{
          post(g,solid(i%2?0xf8a166:0xf591a2),x,y+.165,.238,.142,.168,1.17,9);
          oval(g,cream,x,y+.278,.238,.165,.116,.16);
          oval(g,solid(0xe83732),x,y+.388,.238,.054,.068,.049,true);
        }
      }
    }
  }
  awning(p,x,2.339,solid(id==='market'?0x218c83:id==='pier'?0x346698:id==='library'?0x4c738f:0xf3a533),light);
}
function clock(p,y,z,trim,gold){
  const design=surface('hours',0xffffff,(c,r)=>{
    grad(c,['#f2d8a7','#fff8d7','#f3c994']);
    c.translate(256,256);
    for(let i=0;i<12;i++){
      stroke(c,'#60403c',16,0,-202,0,-170);c.rotate(PI/6);
    }
    stroke(c,'#5e453c',26,-81,-117,0,0,128,-61);
    c.fillStyle='#a15a3d';c.beginPath();c.arc(0,0,25,0,TAU);c.fill();
  },{emissive:0xffb767,emissiveIntensity:.82});
  mesh(p,new THREE.CircleGeometry(.563,24),design,0,y,z);
  ring(p,trim,0,y,z,.614,.085);ring(p,gold,0,y,z+.033,.548,.036);
}
function tower(p,x,z,r,wall,roofMat,trim,gold,light){
  const h=6.78;
  post(p,wall,x,h*.5,z,r,h,1,16);
  for(const y of [.34,3.025,5.1,h-.228,h])post(p,trim,x,y,z,r*1.063,.152,1,16);
  for(let i=0;i<8;i++){
    const a=i*PI/4;
    const g=group(p,x+Math.sin(a)*r,5.907,z+Math.cos(a)*r,a);
    box(g,trim,0,0,-.019,.55,1.1,.083);
    face(g,glazing('warm'),0,0,.03,.395,.964);
    box(g,trim,0,0,.046,.05,.982,.042);
    box(g,trim,0,.095,.046,.442,.047,.056);
  }
  post(p,gold,x,h+.105,z,r*1.288,.067,1,16);
  for(let i=0;i<7;i++){
    const bottom=r*1.326*(7-i)/7;
    post(p,roofMat,x,h+.32+i*.34,z,bottom,.395,(6-i)/(7-i),16);
  }
  post(p,gold,x,h+2.77,z,.045,.869);
  oval(p,gold,x,h+2.573,z,.145);
  const flag=group(p,x+.382,h+3.02,z);
  box(flag,solid(0xe95f41),0,0,0,.702,.383,.034);
  oval(flag,light,-.099,0,.033,.081,.081,.02);
  for(let j=0;j<2;j++)box(flag,solid(0xe95f41),.385,j?.103:-.103,0,.242,.187,.034).rotation.z=j?.11:-.11;
}
function plant(p,x,y,z,rng){
  const pot=solid(0xca6542),rim=solid(0x934831);
  post(p,pot,x,y+.247,z,.216,.47,1.41);
  post(p,rim,x,y+.461,z,.327,.09);
  const h=.46+rng()*.354;
  for(let j=0;j<6;j++){
    const a=j*TAU/6,bud=oval(p,solid(j%2?0x6ea546:0x4b8b50),x+.142*Math.sin(a),y+.517+h*.31,z+.134*Math.cos(a),.183,h*.628,.192,true);
    bud.rotation.set(Math.cos(a)*.561,0,-Math.sin(a)*.561);
    oval(p,solid(j%2?0xffcd51:0xff7475),x+.206*Math.sin(a),y+.439+h*.944,z+.206*Math.cos(a),.091,.083,.093,true);
  }
}
function greenhouse(p,m){
  const {trim,gold,cream,r,light,tile}=m;
  const glass=glazing('leaf'),mint=solid(0x85c5bc),dark=solid(0x27676f);
  const tall=4.886;
  box(p,stone(),0,.418,-3,7.42,.836,5.7);
  box(p,glass,0,1.929,-3,7.29,3.189,5.57);
  for(const s of [-1,1]){
    const g=group(p,0,0,s>0?-.106:-5.894,s>0?0:PI);
    for(let k=-4;k<=4;k++){
      box(g,trim,k*.91,1.84,0,.118,3.68,.163);
      box(g,cream,k*.91,3.34,.018,.181,.16,.194);
      if(k===4)continue;
      face(g,glass,(k+.5)*.91,2.14,-.018,.915,2.594);
      box(g,mint,(k+.5)*.91,2.168,0,.046,2.596,.067);
    }
    for(const y of [.842,2.469,3.477]){
      box(g,trim,0,y,.017,7.452,.11,.136);
      box(g,cream,0,y+.051,.043,7.52,.057,.17);
    }
    const side=group(p,s*3.687,0,-3,s*PI/2);
    for(let j=-3;j<=3;j++){
      box(side,trim,j*.95,1.76,0,.11,3.573,.16);
      if(j<3)face(side,glass,(j+.5)*.95,2.14,-.017,.967,2.6);
    }
    for(const y of [.823,2.458,3.469])box(side,trim,0,y,0,5.764,.122,.193);
    const lean=group(p,s*2.59,4.087,-3,s*PI/2);
    const slope=group(lean);slope.rotation.x=-.994;
    box(slope,glass,0,0,0,6.042,2.835,.146);
    for(let j=-4;j<=4;j++)box(slope,trim,j*.75,0,.048,.075,2.944,.157);
    for(const y of [-1.391,-.21,1.391])box(slope,trim,0,y,.069,6.157,.104,.165);
    const wing=group(g,s*2.579,3.52,.012);
    const shape=new THREE.Shape();
    shape.moveTo(-s*1.149,0);shape.lineTo(s*1.059,0);shape.lineTo(-s*1.149,1.366);shape.closePath();
    mesh(wing,new THREE.ShapeGeometry(shape),mint);
    bar(wing,dark,[-s*1.149,1.366,.023],[s*1.125,0,.023],.143);
  }
  box(p,glass,0,2.515,-2.874,3.23,5.03,5.728);
  pitched(p,tile,tall,3.253,5.79,1.648,mint,trim,gold);
  for(const s of [-1,1]){
    box(p,trim,s*1.582,2.467,.09,.192,4.982,.245);
    box(p,cream,s*1.582,.391,.103,.315,.782,.391);
    box(p,cream,s*1.582,4.77,.125,.31,.221,.32);
    plant(p,2.57*s,.02,.332,r);
    flowerbox(p,2.708*s,.69,.032,1.77,r);
    lamp(p,1.59*s,2.013,light);
  }
  box(p,trim,0,1.61,.024,2.907,3.221,.076);
  door(p,solid(0x44a885),trim,cream,gold,'greenhouse');
  roundWindow(p,0,4.094,.141,.62,cream,glazing('warm'));
  sign(p,'greenhouse','Glasshouse lab',3.088,3.963,trim,gold);
  const transom=group(p,0,tall+.138,.123);
  mesh(transom,new THREE.CircleGeometry(.604,20,0,PI),glazing('warm'));
  ring(transom,gold,0,0,.028,.622,.046,PI);
  for(let i=1;i<6;i++){
    const a=i*PI/6;
    bar(transom,trim,[0,0,.034],[.606*Math.cos(a),.606*Math.sin(a),.034],.035);
  }
  for(let s of [-1,1]){
    box(p,trim,s*2.291,3.7,-.054,.047,.859,.084);
    box(p,trim,s*1.937,3.962,-.054,.042,.994,.089);
  }
  for(let k=-3;k<=3;k++){
    post(p,gold,0,tall+1.99,k*.91-2.865,.041,.58);
    oval(p,gold,0,tall+2.287,k*.91-2.865,.082,.082,.082,true);
  }
}

export function house(id){
  const p=new THREE.Group();
  p.name=id+' facade';
  const [roofTint,render,wood,doorTint,label] = ({
    bakery:[0xde6036,0xffcb84,0x88412d,0x24807c,'Sunrise bakery'],
    library:[0x405b8f,0xffe2ad,0x3f445f,0x98512f,'Harbor library'],
    home:[0xc2472b,0xffedc8,0x77412a,0x447dab,'Hill cottages'],
    pier:[0x34577a,0xd69e69,0x663d2d,0x196981,'Penguin pier'],
    market:[0xb8463a,0xffb291,0x8e4839,0x3a9792,'Pawprint market'],
    greenhouse:[0x39ada2,0x9ed9b3,0x285d5b,0x338874,'Greenhouse']
  })[id];
  const r=seeded(343+doorTint),wall=stucco(render),trim=timber(wood),tile=roof(roofTint);
  const cream=solid(0xffdfaa),gold=surface('brass',0xf3ad36,null,{metalness:.23,roughness:.44});
  const light=surface('lamp',0xffefa9,null,{emissive:0xffb449,emissiveIntensity:3.5});
  if(id==='greenhouse'){
    greenhouse(p,{r,wall,trim,cream,gold,light,tile});
    return p;
  }
  const library=id==='library',bakery=id==='bakery',home=id==='home';
  const h=id==='pier'?3.61:id==='market'?4.11:home?3.57:library?5.94:4.91,w=7.286,d=5.748;
  box(p,wall,0,h*.5,-d*.5,w,h,d);
  for(const s of [1,-1]){
    const front=group(p,0,0,s>0?0:-d,s>0?0:PI);
    box(front,stone(),0,.22,.029,w+.125,.46,.139);
    box(front,trim,0,.485,.048,w+.16,.104,.147);
    for(const u of [-1,1]){
      box(front,trim,u*(w*.5-.049),h*.5,.018,.17,h,.176);
      box(front,trim,u*1.067,1.459,.041,.132,2.918,.127);
      if(s<0)windowPane(front,u*2.238,1.59,1.36,1.495,trim,cream,r,'sky');
    }
    const side=group(p,s*w*.5,0,-d*.5,s*PI*.5);
    box(side,stone(),0,.22,.02,d,.461,.108);
    box(side,trim,0,.482,.04,d,.117,.117);
    box(side,trim,0,h-.108,.026,d,.18,.135);
    box(side,trim,0,1.453,.043,.135,2.903,.124);
    for(const u of [-1,1]){
      windowPane(side,u*1.376,1.621,1.364,1.48,trim,cream,r,u>0?'warm':'sky');
      if(h>4)windowPane(side,u*1.376,h-1.155,.942,1.213,trim,cream,r,u<0?'warm':'sky');
    }
    if(h>4)box(side,trim,0,2.813,.029,d,.163,.156);
  }
  if(library){
    pitched(p,tile,h,w,d,3.271,wall,trim,gold);
    tower(p,3.061,-1.518,.889,wall,tile,trim,gold,light);
    roundWindow(p,0,h+.963,.108,.81,trim,glazing('warm'));
    for(let j=-1;j<=1;j++)windowPane(p,j*2.195,4.535,1.45,1.808,trim,cream,r,'warm');
    for(let s of [-1,1]){
      box(p,trim,s*1.074,4.383,.079,.154,2.93,.212);
      for(let k=0;k<3;k++){
        const x=s*(.824+k*.763);
        box(p,trim,x,h+.176,.034,.124,.923,.103);
      }
      box(p,trim,s*2.5,h+.468,.019,.121,.966,.17).rotation.z=s*.79;
    }
    box(p,trim,0,h+2.463,.041,.167,1.477,.111);
    box(p,gold,0,3.186,.053,w+.18,.076,.091);
    // The reading gallery projects over the bookstore, with individual
    // balusters leaving the windows and the library lettering easy to see.
    box(p,trim,0,3.562,.359,6.609,.141,.817);
    box(p,gold,0,3.559,.77,6.673,.053,.035);
    box(p,trim,0,4.049,.706,6.56,.074,.087);
    for(let i=-14;i<=14;i++){
      const x=i*.23;
      box(p,trim,x,3.818,.703,.038,.451,.038);
      if(i%7===0){
        box(p,trim,x,3.871,.703,.091,.562,.095);
        oval(p,gold,x,4.169,.703,.071,.097,.071,true);
      }
    }
    for(let s of [-1,1]){
      box(p,trim,s*3.22,4.049,.356,.079,.074,.703);
      bar(p,trim,[s*2.901,3.009,.083],[s*2.901,3.496,.683],.097);
    }
  }else{
    const axis=group(p,w*.5,0,-d*.5,PI/2);
    const dx=home?-1.64:0,dd=home?2.34:2.045,dw=home?3.746:3.038;
    pitched(axis,tile,h,d,w,home?2.838:2.243,wall,trim,cream,{x:dx,r:dw*.5});
    const dormer=group(p,dx,0,.112);
    box(dormer,wall,0,h-.199,-dd*.5,dw,.412,dd);
    pitched(dormer,tile,h,dw,dd,home?2.237:1.855,wall,trim,cream);
    box(dormer,trim,0,h-.168,.033,dw,.361,.125);
    if(bakery){
      clock(dormer,h+.684,.12,trim,gold);
      for(let s of [-1,1]){
        windowPane(p,s*2.39,3.819,1.168,1.205,trim,cream,r,s<0?'warm':'sky');
        for(let b of [-1,1]){
          box(p,solid(0x389b93),s*2.39+b*.797,3.8,.112,.312,1.305,.095);
          for(let y of [3.425,4.16])box(p,trim,s*2.39+b*.797,y,.17,.303,.071,.054);
        }
      }
      box(p,trim,0,4.064,.065,2.538,.163,.118);
      for(let m of [-1,1])box(p,trim,m*.91,4.044,.095,.146,1.725,.145);
    } else {
      if(id==='market'){
        // A proper round enamel medallion stands proud of the roof tiles.
        mesh(p,new THREE.CircleGeometry(.806,32),cream,0,4.546,.501);
        ring(p,gold,0,4.546,.49,.787,.057);
        oval(p,trim,0,4.357,.523,.404,.287,.059);
        for(let i of [-1,1])for(let j of [0,1])oval(p,trim,i*(.184+j*.297),4.918-.198*j,.53,.126,.181,.047).rotation.z=-i*.32;
      }else roundWindow(dormer,0,h+.77,.095,.601,trim,glazing('warm'));
      if(id!=='market')flowerbox(dormer,0,h+.051,.228,1.289,r);
      for(let m of [-1,1])box(dormer,trim,m*.931,h+.371,.034,.131,.899,.162);
    }
    chimney(p,home?2.31:-2.495,h+3.117,-3.337);
  }
  box(p,trim,0,2.823,.074,w+.247,.191,.176);
  for(const s of [-1,1]){
    lamp(p,1.064*s,1.99,light);
    if(home){
      windowPane(p,s*2.342,1.671,1.371,1.521,trim,cream,r,s<0?'warm':'sky');
      for(const a of [-1,1]){
        box(p,solid(0x497994),s*2.342+a*1.013,1.664,.112,.39,1.631,.11);
        for(let j=0;j<8;j++)box(p,solid(0x78b1c5),s*2.342+a*1.013,1.01+.183*j,.169,.317,.08,.039);
      }
      flowerbox(p,s*2.345,.654,.226,1.781,r);
    } else {
      shopfront(p,s*2.355,id,trim,cream,light);
    }
    for(let i=0;i<3;i++){
      const x=s*(3.414-.232*i);
      box(p,trim,x,2.861,.088,.088,.317,.321);
    }
    plant(p,s*3.481,0,.343,r);
  }
  door(p,solid(doorTint),trim,cream,gold,id);
  sign(p,id,label,home?2.977:3.023,home?3.17:3.85,trim,gold);
  if(bakery){
    for(const s of [-1,1]){
      const bun=group(p,s*.344,4.021,.218);
      oval(bun,solid(0xe98723),0,0,0,.152,.513,.142).rotation.z=-s*.53;
      for(let n=-1;n<=1;n++)
        oval(bun,cream,s*n*.091,n*.172,.116,.12,.033,.039).rotation.z=-s*.38;
    }
  }
  return p;
}
