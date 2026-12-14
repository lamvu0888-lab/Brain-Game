import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Build each room only on entry. Static pieces are tinted and combined per
// surface, keeping the table as its own raycast target.
export function room(id){
  const root=new THREE.Group(), PI=Math.PI, tau=2*PI;
  const bakery=id==='bakery',green=id==='greenhouse',books=id==='library',home=id==='home';
  const accent=({pier:0x227c94,market:0xad4542,bakery:0xb74b43,library:0x215778,greenhouse:0x298268,home:0x307f90})[id];
  const plaster=({pier:0x9dd8df,market:0xf3e2ab,bakery:0xffd6a5,library:0xf3bc76,greenhouse:0xdcedca,home:0xf9d3a9})[id];
  const walnut=0x6f392a,honey=0xc17942,umber=0x43273a,oak=0x92502f,cream=0xffe6b4,white=0xfff4d9,
    gold=0xf3b045,brass=0xbf8338,red=0xcc483f,blue=0x3e7893,teal=0x25897c,iron=0x392d39;
  let seed=374;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function pick(colors){return colors[Math.floor(rand()*colors.length)]}
  function group(parent,x=0,y=0,z=0,ry=0){
    const o=new THREE.Group();parent.add(o);o.position.set(x,y,z);o.rotation.y=ry;return o;
  }
  function texture(w,h,paint){
    const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
  }
  function mat(extra={}){return new THREE.MeshStandardMaterial({vertexColors:true,roughness:.79,...extra})}
  const plain=mat(),metal=mat({metalness:.32,roughness:.29}),gloss=mat({roughness:.22}),
    glow=new THREE.MeshBasicMaterial({vertexColors:true}),warm=mat({emissive:0xffac3b,emissiveIntensity:.55});
  const wood=mat({map:texture(256,128,(c,w,h)=>{
    c.fillStyle='#fff8ec';c.fillRect(0,0,w,h);
    for(let j=0;j<312;j++){
      const y=rand()*h;
      c.strokeStyle='rgba(88,43,13,'+(.045+rand()*.075)+')';c.lineWidth=.2+rand()*1.45;
      c.beginPath();c.moveTo(0,y);c.bezierCurveTo(90,y+rand()*6,165,y-rand()*7,w,y);c.stroke();
    }
    for(let i=1;i<5;i++){c.strokeStyle='rgba(38,11,3,.065)';c.strokeRect(i,i,w-2*i,h-2*i)}
  })});
  const shadow=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,
    map:texture(64,64,c=>{
      const g=c.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,'rgba(42,15,17,.46)');
      g.addColorStop(1,'rgba(73,28,16,0)');c.fillStyle=g;c.fillRect(0,0,64,64);
    })});
  function face(p,x,y,z,w,h,m,col=0xffffff){
    return piece(p,new THREE.PlaneGeometry(w,h),x,y,z,col,m);
  }
  function piece(p,geo,x,y,z,col,m=plain){
    const o=new THREE.Mesh(geo,m);o.userData.tint=col;o.position.set(x,y,z);p.add(o);return o;
  }
  function box(p,x,y,z,w,h,d,col,m){
    return piece(p,new THREE.BoxGeometry(w,h,d),x,y,z,col,m);
  }
  function egg(p,x,y,z,w,h,d,col,m,n=10){
    const o=piece(p,new THREE.SphereGeometry(1,n,Math.max(5,n>>1)),x,y,z,col,m);o.scale.set(w,h,d);return o;
  }
  function cyl(p,x,y,z,rt,rb,h,col,m,n=12){
    return piece(p,new THREE.CylinderGeometry(rt,rb,h,n),x,y,z,col,m);
  }
  function ring(p,x,y,z,r,t,col,m=metal,a=tau){
    return piece(p,new THREE.TorusGeometry(r,t,5,28,a),x,y,z,col,m);
  }
  function line(p,a,b,r,col,m=plain){
    const d=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
    const v=new THREE.Vector3(...a).addScaledVector(d,.5);
    const o=cyl(p,v.x,v.y,v.z,r,r,d.length(),col,m,7);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return o;
  }
  function shade(p,x,y,z,w,d){face(p,x,y,z,w,d,shadow).rotation.x=-PI/2}
  function aureole(p,x,y,z,w,d){face(p,x,y,z,w,d,shadow)}
  function arch(p,x,y,z,w,h,m,col){
    const r=w/2,H=h-r,s=new THREE.Shape();
    s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,H);s.absarc(0,H,r,0,PI,false);s.lineTo(-r,0);
    const geo=new THREE.ShapeGeometry(s,16),uv=geo.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)/w,uv.getY(i)/h);
    return piece(p,geo,x,y,z,col,m);
  }
  function batch(g){
    const sets=new Map();g.updateWorldMatrix(true,true);
    const inv=g.matrixWorld.clone().invert();
    g.traverse(o=>{
      if(!o.isMesh)return;
      const mesh=o.geometry;
      mesh.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
      const colors=new Float32Array(mesh.attributes.position.count*3),c=new THREE.Color(o.userData.tint);
      for(let i=0;i<colors.length;i+=3)c.toArray(colors,i);
      mesh.setAttribute('color',new THREE.BufferAttribute(colors,3));
      if(!sets.has(o.material))sets.set(o.material,[]);
      sets.get(o.material).push(mesh);
    });
    g.clear();
    for(const [m,geos] of sets){
      const o=new THREE.Mesh(mergeGeometries(geos),m);
      o.castShadow=!m.isMeshBasicMaterial;o.receiveShadow=!m.isMeshBasicMaterial;g.add(o);
      for(const geo of geos)geo.dispose();
    }
  }
  const shell=group(root);
  // A painted view through each arched window, with mist over layered hills.
  const view=new THREE.MeshBasicMaterial({vertexColors:true,map:texture(512,512,(c,w,h)=>{
    let grad=c.createLinearGradient(0,0,0,h);
    for(let [t,color] of [[0,'#72c9f3'],[.48,'#fff5cf'],[1,'#f7d997']])grad.addColorStop(t,color);
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    function dot(x,y,r,color){
      c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
    }
    for(let [x,y] of [[69,129],[350,74],[432,173]])for(let j=0;j<21;j++)dot(x+rand()*133-65,y+rand()*16,14+rand()*27,'#fff9e994');
    for(let i=0;i<3;i++){
      c.beginPath();c.moveTo(0,h);
      for(let x=0;x<=w;x+=4)c.lineTo(x,285+52*i+31*Math.sin(x*.014+i*2)+16*Math.cos(x*.028+i));
      c.lineTo(w,h);c.fillStyle=['#8fc9ca','#8bc9ac','#c9e889'][i];c.fill();
    }
    for(const [x,y,r] of [[80,247,75],[417,294,48],[0,384,36],[499,362,49]]){
      c.fillStyle='#987860';c.fillRect(x-6,y,12,436-y);
      for(let i=0;i<67;i++)dot(x+r*(rand()*2-1),y+(rand()*1.6-1)*r,r*(.25+rand()*.26),pick(['#6db66d','#91c862','#b7dd66','#ccdf6e']));
    }
    for(let i=0;i<110;i++)dot(rand()*w,433+rand()*80,1+rand()*5,pick(['#fffec7','#ffc882','#efb4b1']));
  })});
  function windowBay(p,x,y,w,h){
    const r=w*.5,a=y+h-r;
    aureole(p,x,y-.185,.025,w*1.69,.84);
    arch(p,x,y-.09,.026,w+.24,h+.22,plain,walnut);
    arch(p,x,y,.049,w,h,view,0xffffff);
    ring(p,x,a,.09,r,.095,green?teal:oak,wood,PI);
    ring(p,x,a,.151,r-.054,.018,gold,metal,PI);
    for(const s of [-1,1]){
      box(p,x+s*r,(a+y)/2,.09,.141,a-y,.151,oak,wood);
      line(p,[x,a,.115],[x+s*r*.7,a+r*.7,.115],.024,honey);
    }
    box(p,x,y+h*.5,.106,.06,h,.069,honey,wood);
    for(const k of [1,.52])box(p,x,y+(a-y)*k,.105,w,.068,.065,honey,wood);
    box(p,x,y-.042,.12,w+.48,.13,.412,honey,wood);
    box(p,x,y-.125,.12,w+.33,.06,.31,walnut,wood);
  }
  function sign(p,x,y,z,w,txt,col=accent){
    aureole(p,x,y-.125,z-.1,w*1.5,1.43);
    box(p,x,y,z,w,.546,.16,honey,wood);
    const canvas=texture(768,124,(c,W,H)=>{
      c.fillStyle='#'+col.toString(16).padStart(6,'0');c.fillRect(0,0,W,H);
      c.strokeStyle='#ffd892';c.lineWidth=4;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle='#fff4c8';c.font='bold 78px Georgia, "Noto Serif", serif';c.textBaseline='middle';c.textAlign='center';
      c.fillText(txt,W/2,H*.49,W-65);
    });
    face(p,x,y,z+.082,w-.08,.478,mat({map:canvas}));
    for(let a of [-1,1])egg(p,x+a*(w*.5-.122),y,z+.101,.04,.04,.023,gold,metal);
  }
  function planter(p,x,y,z,r,flower=true){
    shade(p,x,y+.008,z,3.2*r,2.8*r);
    cyl(p,x,y+r*.57,z,r*.9,r*.66,r*1.13,pick([0xd67247,0x519796,0xe19455]),plain);
    cyl(p,x,y+r*1.07,z,r,r,r*.28,0xd58351);
    cyl(p,x,y+r*1.23,z,r*.85,r*.85,.03,walnut);
    for(let i=0;i<8;i++){
      const b=group(p,x,y+r*1.22,z,i*2.4);
      const d=r*(.42+rand()*.42),h=r*(.6+rand()*.65);
      egg(b,0,h*.61,d,r*.368,h,r*.172,pick([0x497f3d,0x65a645,0x9ebd41,0x317c54]),plain,7).rotation.x=.32+rand()*.68;
    }
    if(flower)for(let i=0;i<3;i++){
      const dx=x+(rand()-.5)*r*1.32,dy=y+r*(2.48+rand()*.8);
      line(p,[x,y+r,z],[dx,dy,z],r*.049,0x649b4f);
      const col=pick([0xff7557,0xffe79f,0xff93ac,0xffbb45]);
      for(let j=0;j<5;j++)egg(p,dx+r*.22*Math.cos(j*tau/5),dy+r*.22*Math.sin(j*tau/5),z,r*.16,r*.16,r*.115,col,plain,6);
      egg(p,dx,dy,z+.03,r*.15,r*.15,r*.15,gold);
    }
  }
  // Warm floorboards, with contact shade and angled pools of sunlight.
  const floor=mat({map:texture(1024,1024,(c,w,h)=>{
    c.fillStyle='#573125';c.fillRect(0,0,w,h);
    for(let j=0;j<28;j++){
      let x=-rand()*247;
      while(x<w){
        const W=167+rand()*146,Y=j*h/28,H=h/28;
        c.fillStyle=pick(green?['#c1bc9a','#d3c798','#d6ccae','#efdbaf']:['#b7764a','#c18052','#bc8052','#d19563','#cc8252']);
        c.fillRect(x,Y,W-1,H-1.2);c.fillStyle='#ffeaca63';c.fillRect(x,Y,W-1,1.2);
        for(let k=0;k<26;k++){c.fillStyle=pick(['#ffeca617','#7d351812']);c.fillRect(x+rand()*W*.7,Y+rand()*H,W*.3*rand(),rand()*2)}
        x+=W;
      }
    }
    c.save();c.transform(1,.21,-.39,1,0,0);c.fillStyle='#fff1a349';c.shadowColor='#ffde85';c.shadowBlur=23;
    for(let a=0;a<3;a++)for(let b=0;b<3;b++)c.fillRect(48+a*145,40+b*85,133,78);
    c.restore();
    for(let i=0;i<4;i++){
      const g=c.createLinearGradient(0,0,0,102);g.addColorStop(0,'rgba(46,17,20,.52)');g.addColorStop(1,'rgba(65,22,22,0)');
      c.fillStyle=g;c.fillRect(0,0,w,102);c.translate(w,0);c.rotate(PI/2);
    }
  })});
  face(shell,0,0,0,10.06,10.06,floor).rotation.x=-PI/2;
  const back=group(shell,0,0,-5),left=group(shell,-5,0,0,PI/2),right=group(shell,5,0,0,-PI/2);
  for(const p of [back,left,right]){
    shade(p,0,.004,.456,18.3,1.968);
    box(p,0,2.96,-.11,10.12,6,.22,plaster);
    for(let i=0;i<30;i++)box(p,(i-14.5)/3,.46,.045,.327,.92,.093,green?teal:oak,wood);
    for(const y of [.08,.9,4.31,5.71])box(p,0,y,.092,10,.15,.16,walnut,wood);
    for(const x of [-4.87,-1.7,1.7,4.87])box(p,x,2.97,.051,.202,5.94,.251,green?teal:walnut,wood);
    if(p!==back||!bakery)windowBay(p,0,1.11,2.61,2.97);
    if(green)for(const s of [-1,1])windowBay(p,s*3.29,1.11,2.49,2.97);
  }
  const rafters=group(root);root.userData.rafters=rafters;
  for(let i=-2;i<=2;i++){
    box(rafters,0,4.45,2*i,10,.207,.182,green?teal:walnut,wood);
    for(const s of [-1,1])line(shell,[4.82*s,3.49,i*2],[3.88*s,4.44,2*i],.087,oak,wood);
  }
  for(let i=0;i<20;i++)box(shell,(i-9.5)/2,5.38,0,.497,.09,10,green?0xbfeffe:honey,green?glow:wood);
  function pendant(x,z,h){
    cyl(shell,x,(5.39+h)/2,z,.018,.018,5.39-h,iron);
    cyl(shell,x,h+.08,z,.12,.383,.286,accent,metal,16);
    ring(shell,x,h-.052,z,.372,.031,gold).rotation.x=PI/2;
    egg(shell,x,h-.137,z,.181,.182,.181,0xffe095,glow);
    cyl(shell,x,h+.255,z,.057,.091,.123,gold,metal);
  }
  pendant(-1.96,-1.81,3.43);pendant(1.96,-1.81,3.43);
  // Single-sided entrance: the chase camera can see through the back of the wall.
  const near=group(shell,0,0,5,PI);
  face(near,0,2.79,0,10,5.59,plain,plaster);
  face(near,0,.43,.01,10,.86,wood,oak);
  arch(near,0,0,.02,2.14,3.03,wood,walnut);
  arch(near,0,0,.034,1.89,2.86,view,0xffffff);
  face(near,0,3.19,.02,10,.16,wood,walnut);
  for(const x of [-3.4,-1.24,1.24,3.4])face(near,x,2.68,.021,.2,5.36,wood,walnut);
  for(const x of [-2.36,2.36])arch(near,x,1.22,.034,1.54,1.82,view,0xffffff);
  const table=group(root,0,0,-1.5);table.userData.action='play:'+id;
  box(table,0,.83,0,4,.14,2.4,honey,wood);
  box(table,0,.741,0,3.91,.044,2.32,brass,metal);
  box(table,0,.599,0,3.72,.263,2.15,accent,wood);
  for(const x of [-1.7,1.7])for(const z of [-.941,.941]){
    cyl(table,x,.347,z,.12,.088,.695,walnut,wood,8);
    for(let y of [.092,.448])cyl(table,x,y,z,.128,.122,.062,brass,metal);
    shade(table,x,.009,z,.72,.67);
  }
  for(let i=-1;i<=1;i++){
    box(table,1.168*i,.61,1.087,1.11,.232,.067,oak,wood);
    egg(table,1.168*i,.61,1.136,.06,.05,.037,gold,metal);
  }
  shade(shell,0,.005,-1.5,6.42,4.5);
  shade(shell,0,.0054,-1.5,5.76,3.314);
  const lamp=new THREE.PointLight(0xffdfba,10,8,2);lamp.position.set(0,3.51,-1.35);root.add(lamp);
  const fill=new THREE.PointLight(green?0xe0ffdb:0xffcc93,6,7,2);fill.position.set(-1,3.22,2);root.add(fill);


  function rack(p,x){
    const o=group(p,x,0,.19);
    box(o,0,1.78,.04,2.55,3.46,.1,walnut,wood);
    for(let s of [-1,1]){
      box(o,1.24*s,1.815,.31,.11,3.6,.55,honey,wood);
      box(o,1.24*s,1.815,.599,.073,3.54,.042,gold,metal);
      egg(o,1.24*s,3.65,.32,.121,.166,.121,gold,metal);
    }
    for(let i=0;i<=5;i++){
      const y=.23+i*.65;
      if(i<5)aureole(o,0,y+.447,.119,4.56,.516);
      box(o,0,y,.35,i===5?2.8:2.55,.096,.667,honey,wood);
      box(o,0,y-.053,.61,2.51,.05,.086,oak,wood);
    }
    shade(o,0,.006,.39,4.08,1.88);
    return o;
  }
  function jar(p,x,y,z,color,r=.145){
    cyl(p,x,y+r,z,r,r,r*2,color,gloss);
    cyl(p,x,y+2.07*r,z,r*1.07,r*1.07,r*.28,gold,metal);
    shade(p,x,y+.009,z,3*r,2.76*r);
    box(p,x,y+r,z+r*.971,r*1.03,r*.85,.023,cream);
    box(p,x,y+r,z+r*1.07,r*.63,.02,.013,red);
  }
  function bun(p,x,y,z,type=0){
    shade(p,x,y+.008,z,.689,.528);
    if(type===1){
      cyl(p,x,y+.048,z,.14,.113,.125,0x9e5835);
      for(let k=0;k<3;k++)egg(p,x+.018*k,y+.129+.046*k,z,.144-k*.03,.078,.144-k*.03,white);
      egg(p,x+.041,y+.287,z,.041,.041,.041,red,gloss);
    }else if(type===2){
      ring(p,x,y+.065,z,.115,.062,0xc76c2e,plain).rotation.x=PI/2;
      ring(p,x,y+.101,z,.114,.058,pick([0xf785a2,0xffce68,0x693b32]),gloss).rotation.x=PI/2;
    }else{
      egg(p,x,y+.126,z,.249,.158,.166,0xe48e3a);
      for(let i=-1;i<=1;i++)egg(p,x+i*.112,y+.279-.024*Math.abs(i),z,.022,.014,.087,0xffdaa3).rotation.y=-.38;
    }
  }
  function bookcase(p,x){
    const q=rack(p,x);
    for(let row=0;row<5;row++){
      let xx=-1.155;
      while(xx<1.025){
        const w=.09+rand()*.141,h=.297+rand()*.241,u=xx+w/2,y=.28+.65*row;
        const col=pick([red,blue,teal,accent,0x894363,0xb76731,0x639467,0x4a3761,0xd28733]);
        box(q,u,y+h/2,.36,w,h,.41,col);
        for(const k of [.16,.79])box(q,u,y+h*k,.569,w*.91,.018,.018,gold);
        xx+=w+.016;
      }
    }
  }
  function pennants(p,y,z){
    for(let i=0;i<17;i++){
      const x=i*.542-4.32;
      const dy=k=>y+.048*k*k;
      if(i<16)line(p,[x,dy(x),z],[x+.542,dy(x+.542),z],.014,walnut);
      const s=group(p,x,dy(x),z);
      s.rotation.z=x*.096;
      const geo=new THREE.Shape();
      geo.moveTo(-.202,0);geo.lineTo(0,-.42);geo.lineTo(.202,0);geo.closePath();
      piece(s,new THREE.ShapeGeometry(geo),0,0,0,pick([red,gold,teal,blue,cream]));
    }
  }
  function oven(p,x,y,scale,fire){
    const k=group(p,x,y,.092);k.scale.setScalar(scale);
    box(k,0,1.47,.42,3.04,2.84,.781,0xa95137,wood);
    for(let i=0;i<11;i++){
      const count=i%2===0?5:6;
      for(let j=0;j<count;j++){
        const w=2.99/count;
        box(k,-1.495+w*(j+.5),.19+i*.243,.811,w-.012,.225,.071,pick([0xbe603b,0xd88151,0xc96a4a,0xba5335]));
      }
    }
    box(k,0,2.884,.571,3.24,.16,1.051,honey,wood);
    box(k,0,2.748,.565,3.135,.081,.94,walnut,wood);
    arch(k,0,.559,.86,2.206,1.81,plain,iron);
    arch(k,0,.616,.872,2.073,1.688,plain,0x3d2330);
    ring(k,0,1.269,.905,1.114,.083,cream,plain,PI);
    for(let i=0;i<13;i++){
      const a=(i+.5)*PI/13;
      box(k,1.211*Math.cos(a),1.261+1.211*Math.sin(a),.926,.227,.271,.161,i%2?cream:0xffce8c).rotation.z=a;
    }
    for(const s of [-1,1])box(k,s*1.17,.88,.932,.249,.774,.2,cream);
    box(k,0,.552,.857,2.794,.133,.552,iron);
    if(fire){
      for(let i=0;i<18;i++){
        const x=(rand()-.5)*1.69,h=.151+rand()*.58;
        egg(k,x,.654+h*.47,.933,.12,h*.61,.104,i%2?0xfe8c37:0xffbc3e,warm).rotation.z=x*.29;
      }
      for(let i=0;i<2;i++)line(k,[-.69,.639+.137*i,1.03],[.69,.639+.137*(1-i),1.036],.076,walnut);
    }else {
      for(let j=0;j<3;j++){
        box(k,0,.654+j*.434,.97,1.85,.055,.325,brass,metal);
        for(let i=-1;i<=1;i++)bun(k,i*.565,.691+j*.434,.993,j%2);
      }
    }
  }
  if(id==='market'||id==='pier'){
    const dock=id==='pier';
    sign(back,0,4.16,.55,3.98,dock?'Penguin Pier':'Pawprint Market');
    for(const wall of [left,back,right])for(const side of [-1,1]){
      const q=rack(wall,side*3.24);
      for(let j=0;j<5;j++)for(let k=-2;k<=2;k++){
        const x=k*.48,y=.29+j*.65;
        const col=[teal,red,gold,blue,green?oak:0x78aa39][(k+2+j)%5];
        if(j===4)planter(q,x,y,.33,.116,false);
        else if(dock||j===0){
          box(q,x,y+.2,.32,.46,.4,.45,oak,wood);
          for(let a of [-1,1])box(q,x+.19*a,y+.2,.56,.054,.39,.034,honey,wood);
          box(q,x,y+.2,.571,.28,.13,.04,cream);
        }else if(j===2)jar(q,x,y,.32,col);
        else{
          egg(q,x,y+.2,.34,.198,.198,.198,col,gloss);
          ring(q,x,y+.2,.34,.19,.024,cream).rotation.x=PI/2;
        }
      }
    }
    for(const side of [-1,1]){
      const x=side*1.27;
      box(back,x,.58,.58,1.33,1.16,.9,accent,wood);
      box(back,x,1.18,.58,1.47,.106,1.04,honey,wood);
      if(dock){
        ring(back,x,1.79,.66,.43,.113,red);
        for(let a=0;a<4;a++)egg(back,x+.43*Math.cos(a*PI/2),1.79+.43*Math.sin(a*PI/2),.68,.13,.13,.127,white);
      }else planter(back,x,1.24,.58,.34,false);
    }
  }
  if(bakery){
    oven(back,0,0,1,false);
    sign(back,0,3.345,1.206,3.34,'Sunrise Bakery');
    for(const s of [-1,1]){
      const q=rack(back,s*3.213);
      planter(q,.046,3.547,.307,.147,false);
      for(let row=0;row<5;row++){
        box(q,0,.294+.65*row,.378,2.266,.041,.448,brass,metal);
        for(let col=-1.5;col<2;col++)bun(q,col*.564,.318+.65*row,.368,(row+(s>0?1:0))%3);
      }
      for(const p of [left,right]){
        box(p,s*3.22,.485,.65,2.62,.97,1.023,accent,wood);
        box(p,s*3.22,1,.636,2.74,.122,1.193,cream);
        for(let i=-1;i<=1;i++){
          const x=s*3.22+i*.85;
          box(p,x,.499,1.178,.765,.797,.049,honey,wood);
          egg(p,x,.77,1.24,.064,.064,.07,gold,metal);
          jar(p,x+.106,1.073,.452,pick([cream,white,red,teal]),.192);
          bun(p,x,1.083,.897,Math.floor(rand()*3));
        }
        for(let j=0;j<2;j++){
          const y=2.116+j*.72;
          box(p,s*3.22,y,.333,2.59,.085,.528,honey,wood);
          for(let a=-2;a<=2;a++)jar(p,s*3.22+a*.482,y+.044,.374,pick([teal,cream,red,0xdd8038]));
        }
      }
      planter(back,s*1.177,2.98,.614,.151);
    }
    pennants(back,3.912,1.29);
  }
  if(books){
    for(const p of [left,right,back])for(const s of [-1,1])bookcase(p,s*3.21);
    sign(back,0,4.054,.486,3.06,'Harbor Library');
    const ladder=group(back,-2.737,0,1.073);
    ladder.rotation.x=-.146;
    for(const s of [-1,1])box(ladder,s*.325,1.59,.097,.097,3.23,.08,oak,wood);
    for(let i=0;i<9;i++)box(ladder,0,.21+.337*i,.11,.64,.052,.122,honey,wood);
    box(back,0,.445,.496,3.221,.877,.836,accent,wood);
    box(back,0,.918,.525,3.259,.124,.96,honey,wood);
    for(let x of [-1.08,.04])for(let i=0;i<4;i++){
      const q=group(back,x,1.047+i*.101,.654,rand()*.442);
      box(q,0,0,0,.47,.09,.388,pick([teal,red,accent]));
      box(q,0,0,.197,.442,.054,.03,cream);
    }
    cyl(back,.969,1.116,.686,.123,.25,.29,brass,metal);
    egg(back,.969,1.575,.686,.345,.345,.345,blue,gloss,18);
    ring(back,.969,1.575,.686,.4,.027,gold).rotation.y=1.06;
    for(let i=0;i<9;i++){
      const a=rand()*tau,b=(rand()-.5)*1.938;
      egg(back,.969+.3*Math.cos(b)*Math.cos(a),1.575+.3*Math.sin(b),.686+.3*Math.cos(b)*Math.sin(a),.121,.096,.091,0x96c460);
    }
    for(let i=0;i<12;i++){
      const x=(i%2?-1:1)*(1.88+rand()*2.18),y=3.22+rand()*.942,z=rand()*4+.53;
      line(back,[x,y,z],[x,5.36,z],.009,gold);
      const shape=new THREE.Shape();
      for(let k=0;k<10;k++){
        const a=PI*.5+k*tau/10,r=k%2?.061:.155;
        shape[k?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a));
      }
      shape.closePath();piece(back,new THREE.ShapeGeometry(shape),x,y,z,0xffe388,warm);
    }
  }
  if(green){
    sign(back,0,3.904,.68,3.271,'Glasshouse Lab');
    for(const p of [left,right,back]){
      box(p,0,.946,.599,9.268,.13,1.052,honey,wood);
      box(p,0,.844,.995,9.184,.111,.091,oak,wood);
      for(const x of [-4.3,-2.9,-1.5,0,1.5,2.9,4.3]){
        box(p,x,.449,.912,.123,.898,.137,teal,wood);
        box(p,x,.449,.243,.123,.898,.137,teal,wood);
      }
      for(let i=-5;i<=5;i++){
        const x=i*.783;
        planter(p,x,1.012,.713,.177+rand()*.188,i%3!==0);
        if(i%2){
          box(p,x,.272,.615,.653,.53,.746,honey,wood);
          for(let a=1;a<=3;a++)box(p,x,.138*a,.997,.679,.02,.023,oak,wood);
        }
      }
      for(const x of [-3.74,-1.55,1.55,3.74]){
        const y=2.67+rand()*.42;
        for(let s of [-1,1])line(p,[x,y+1.04,.603],[x+s*.239,y+.18,.603],.018,honey);
        line(p,[x,y+1.04,.603],[x,5.28,.603],.017,walnut);
        planter(p,x,y,.603,.233,false);
        for(let j=0;j<3;j++)for(let i=0;i<5+j;i++){
          egg(p,x+(j-1)*.144+.038*Math.cos(i),y+.16-i*.112,.88,.091,.118,.047,pick([0x519042,0x9ab748,0x4c914a]),plain,6).rotation.z=i%2?.41:-.45;
        }
      }
    }
  }
  if(home){
    oven(back,-3.176,0,.878,true);
    box(back,-3.176,3.74,.534,1.512,2.444,.652,plaster);
    planter(back,-4.144,2.62,.69,.236);
    box(back,3.15,.466,.634,2.73,.938,1.06,accent,wood);
    box(back,3.15,.989,.634,2.806,.121,1.12,honey,wood);
    for(let x of [2.24,3.15,4.06]){
      box(back,x,.491,1.179,.81,.751,.09,blue,wood);
      egg(back,x,.738,1.242,.051,.051,.049,gold,metal);
      jar(back,x,1.066,.661,pick([red,cream,teal]),.178);
    }
    for(const x of [-1,1])planter(back,x,1.139,.245,.159);
    bookcase(right,-3.071);
    const bed=group(left,2.46,0,.654);
    shade(bed,0,.01,0,4.34,2.12);
    box(bed,0,.29,0,2.482,.418,1.18,oak,wood);
    box(bed,0,.613,0,2.413,.275,1.15,cream);
    box(bed,.29,.734,0,1.797,.117,1.205,blue);
    for(let i=0;i<6;i++)for(let j=0;j<4;j++)
      box(bed,-.459+.297*i,.803,(j-1.5)*.298,.288,.022,.289,pick([teal,blue,0xefd9a6,0xe99765]));
    for(let s of [-1,1]){
      box(bed,1.207*s,.567,0,.093,.976,1.227,walnut,wood);
      for(let k of [-1,1])egg(bed,1.207*s,1.09,.537*k,.077,.077,.077,gold,metal);
    }
    egg(bed,-.895,.813,0,.244,.114,.478,white,plain,16);
    const dogBed=group(right,1.85,0,.674);
    cyl(dogBed,0,.163,0,.58,.5,.314,accent,plain,22);
    ring(dogBed,0,.319,0,.51,.072,honey).rotation.x=PI/2;
    egg(dogBed,0,.32,0,.46,.103,.46,cream);
    for(let s of [-1,1])planter(left,s*1.072,1.136,.222,.153);
    for(let i=0;i<3;i++){
      const x=i*.84-3.86;
      box(left,x,.53,.533,.791,1.06,.838,teal,wood);
      planter(left,x,1.066,.51,.276);
    }
    pennants(back,3.5,1.076);
  }
  // A woven, scalloped runner guides the child toward the work station.
  const rug=group(shell,0,.007,2.109);
  for(let i=0;i<4;i++){
    const r=[1.44,1.38,1.32,1.28][i];
    cyl(rug,0,.0013*i,0,r,r,.009,[walnut,accent,cream,accent][i],plain,44).scale.x=1.58;
  }
  for(let i=0;i<20;i++){
    const a=i*tau/20;
    box(rug,Math.cos(a)*1.74,.008,Math.sin(a)*1.092,.11,.008,.109,cream).rotation.y=.79;
  }
  batch(shell);batch(table);batch(rafters);
  return root;
}
