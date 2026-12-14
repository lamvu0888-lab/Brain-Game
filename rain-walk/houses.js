// Houses in lot coordinates. +Z points out of the entrance. Dimensions in metres.
import * as T from 'three';

function makeMaps(rand) {
  function canvas(w,h,draw,repeat=false) {
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    draw(c.getContext('2d',{willReadFrequently:true}),w,h);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=4;
    if(repeat) map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function gradient(c,h,stops) {
    const g=c.createLinearGradient(0,0,0,h);
    stops.forEach(([p,color])=>g.addColorStop(p,color));return g;
  }
  // Build multi-scale dirt, runoff and aggregate straight into the diffuse maps.
  const grit=document.createElement('canvas');grit.width=grit.height=1024;
  const gc=grit.getContext('2d'),noise=gc.createImageData(1024,1024);
  for(let i=0;i<noise.data.length;i+=4){
    noise.data[i]=noise.data[i+1]=noise.data[i+2]=rand()*255;
    noise.data[i+3]=255;
  }
  gc.putImageData(noise,0,0);
  function grain(c,w,h,fine,cloud,streak) {
    c.save(); c.globalCompositeOperation='overlay';
    for(const [dx,dy,amp] of [[1,1,fine],[5,5,cloud],[21,23,cloud],[71,69,cloud],[3,79,streak],[11,265,streak]]) {
      if(!amp)continue;
      c.globalAlpha=amp/210;
      const sw=Math.ceil(w/dx),sh=Math.ceil(h/dy);
      c.drawImage(grit,Math.floor(rand()*(1024-sw)),Math.floor(rand()*(1024-sh)),sw,sh,0,0,w,h);
    }
    c.restore();
  }
  function runs(c,w,h,n) {
    for(let i=0;i<n;i++) {
      let x=rand()*w,l=h*(.02+rand()**3*.75),s=.3+rand()**4*11;
      c.fillStyle=gradient(c,l,[[0,'rgba(32,25,14,.24)'],[1,'rgba(46,34,15,0)']]);
      c.fillRect(x,0,s,l);
    }
  }
  const plaster=canvas(1024,512,(c,w,h)=>{
    c.fillStyle=gradient(c,h,[[0,'#655c56'],[.08,'#bcb3a6'],[.26,'#eee8df'],[.83,'#e4dfd3'],[1,'#938b7e']]);
    c.fillRect(0,0,w,h);runs(c,w,h,530);
    grain(c,w,h,52,13,16);
  });
  const boards=canvas(768,512,(c,w,h)=>{
    c.fillStyle='#513a31';c.fillRect(0,0,w,h);
    for(let i=0;i<16;i++) {
      const y=i*32;
      c.fillStyle=['#af7f60','#916448','#a07150','#a07858','#936543'][i%5];
      c.fillRect(0,y+2,w,29);
      c.fillStyle='#e0b592'; c.fillRect(0,y+29,w,.8);
      c.fillStyle='#302421'; c.fillRect(0,y,w,2);
      for(let k=0;k<130;k++){
        c.fillStyle=rand()<.5?'#4f2c1d33':'#efdac01c';
        c.fillRect(rand()*w-55,y+rand()*30,rand()*220,rand()*2);
      }
    }
    c.fillStyle=gradient(c,h,[[.0,'#080806a0'],[.18,'#17100b00'],[.8,'#17100b00'],[1,'#23190b54']]);
    c.fillRect(0,0,w,h);runs(c,w,h,200);
    grain(c,w,h,29,17,14);
  });
  const fence=canvas(768,384,(c,w,h)=>{
    for(let i=0;i<w;i+=32){
      c.fillStyle=['#a27b60','#9e785a','#a6896e','#92684e','#916d54'][Math.floor(rand()*5)];
      c.fillRect(i,0,32,h);
      for(let n=0;n<145;n++) {
        let x=i+rand()*32, y=rand()*h;
        c.fillStyle=rand()<.65?'#3624203d':'#ebd4b72c';
        c.fillRect(x,y-30,rand()*1.3,rand()*174);
      }
      c.fillStyle='#d4a985'; c.fillRect(i+1,0,1,h);
      c.fillStyle='#332521'; c.fillRect(i,0,1,h);
      for(let y of [39,h-64]){c.fillStyle='#3e3026';c.fillRect(i+13,y,3,3)}
    }
    c.fillStyle=gradient(c,h,[[0,'#110d0ba0'],[.10,'#12120a00'],[.68,'#12120a00'],[1,'#101707bd']]);
    c.fillRect(0,0,w,h);runs(c,w,h,130);
    for(let i=0;i<1480;i++) {
      let x=rand()*w,y=h-rand()**1.7*96*(.72+.21*Math.sin(x*.113));
      c.fillStyle=rand()<.45?'#44492397':'#676a3449';
      c.fillRect(x,y,1+rand()*2,rand()*19);
    }
    grain(c,w,h,42,18,25);
  });
  function masonry(blocks) {
    return canvas(1024,384,(c,w,h)=>{
      c.fillStyle='#736f68';c.fillRect(0,0,w,h);
      if(blocks){
        for(let j=0;j<6;j++) for(let i=-1;i<8;i++) {
          const x=i*128+j%2*64,y=j*64;
          c.fillStyle='#d6cec0';c.fillRect(x+2,y+2,126,61);
          c.fillStyle=['#b0aea4','#a59e96','#a39c94','#b1a89d','#a19c93'][Math.floor(rand()*5)];
          c.fillRect(x+2,y+4,124,59);
        }
      } else {c.fillStyle='#a9a49b';c.fillRect(0,0,w,h);}
      c.fillStyle=gradient(c,h,[[0,'#15161699'],[.10,'#16171710'],[.52,'#0b151012'],[.91,'#34381f84'],[1,'#171908cf']]);
      c.fillRect(0,0,w,h);runs(c,w,h,720);
      for(let i=0;i<7300;i++) {
        let x=rand()*w,y=h-rand()**2.25*124*(.58+.35*Math.sin(x*.048)+.23*Math.sin(x*.024));
        c.fillStyle=rand()<.4?'#2e401e9e':'#75804a5c';c.fillRect(x,y,rand()*6,rand()*4);
      }
      for(let i=0;i<17;i++) {
        c.beginPath();let x=rand()*w,y=h*rand()*.84;
        c.moveTo(x,y);
        for(let j=0;j<18;j++){x+=rand()*9-3;y+=rand()*7;c.lineTo(x,y)}
        c.strokeStyle='#14170d89';c.lineWidth=1.21;c.stroke();
      }
      for(let i=0;i<1180;i++){
        let x=rand()*w,y=rand()*h;
        c.fillStyle='#413f3799';c.fillRect(x,y,1+rand()*3,1+rand()*2);
      }
      grain(c,w,h,67,30,19);
    });
  }
  const pavers=canvas(384,384,(c,w,h)=>{
    c.fillStyle='#57554d';c.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=48)for(let x=0;x<w;x+=48){
      c.fillStyle=['#afa696','#a9a399','#b8b0a2','#a19a92'][Math.floor(rand()*4)];
      c.fillRect(x+1,y+1,47,47);
      c.fillStyle='#e6ddc4';c.fillRect(x+1,y+1,47,.7);
    }
    grain(c,w,h,41,18,0);
  });
  const pillar=canvas(144,640,(c,w,h)=>{
    c.fillStyle=gradient(c,h,[[0,'#66635e'],[.08,'#b6ada0'],[.6,'#b1a99e'],[.94,'#868374'],[1,'#464839']]);
    c.fillRect(0,0,w,h);runs(c,w,h,73);grain(c,w,h,65,19,17);
  });
  const tiles=canvas(128,128,(c,w,h)=>{
    c.fillStyle=gradient(c,h,[[0,'#363946'],[.12,'#777878'],[.72,'#9a9a97'],[.94,'#b6b6b1'],[.96,'#c7c5bc'],[.98,'#45464c'],[1,'#383941']]);
    c.fillRect(0,0,w,h);
    grain(c,w,h,23,13,5);
  },true);
  function glass(lit,plant=false) {
    return canvas(512,320,(c,w,h)=>{
      c.fillStyle=gradient(c,h,lit?[[0,'#d48a4b'],[.23,'#ffe3ad'],[.75,'#e1a366'],[1,'#733d22']]:
        [[0,'#222830'],[.53,'#4e6279'],[1,'#172529']]);
      c.fillRect(0,0,w,h);
      for(let i=0;i<84;i++) {
        let x=i*6;c.fillStyle=rand()<.74?'#3319221e':'#fff7e412';
        c.fillRect(x,0,rand()*6+1,h);
      }
      const grad=c.createLinearGradient(0,0,w,0);
      for(let [p,color] of [[0,'#1a0b09c2'],[.12,'#2a1d1770'],[.33,'#27130f05'],[.5,'#27130f10'],[.67,'#27130f05'],[.9,'#2a1d1744'],[1,'#1a0b09c2']])grad.addColorStop(p,color);
      c.fillStyle=grad;c.fillRect(0,0,w,h);
      // Blurred silhouette of a potted plant inside a curtained window.
      if(plant) {c.filter='blur(6px)';c.fillStyle='#1a12109f'; c.fillRect(322,251,57,67);
      for(let i=0;i<18;i++){
        let a=rand()*Math.PI;
        c.beginPath();c.ellipse(348+Math.cos(a)*36,246-Math.sin(a)*27,12+rand()*38,rand()*8+4,-a,0,Math.PI*2);c.fill();
      }
      c.filter='none';} grain(c,w,h,17,3,5);
    });
  }
  const ac=canvas(512,384,(c,w,h)=>{
    c.fillStyle='#c9c6b9';c.fillRect(0,0,w,h);
    c.fillStyle='#25231f';c.beginPath();c.arc(187,189,157,0,Math.PI*2);c.fill();
    for (let i=0;i<4;i++){
      c.beginPath();let a=i*Math.PI/2;
      c.fillStyle='#504e4b'; c.ellipse(187+Math.cos(a)*87,189+Math.sin(a)*87,65,35,a+.42,0,Math.PI*2);c.fill();
    }
    for(let r=14;r<160;r+=9){
      c.beginPath();c.arc(187,189,r,0,Math.PI*2);c.strokeStyle='#aaa79e';c.lineWidth=2.3;c.stroke();
    }
    for (let i=0;i<20;i++){
      let a=i*Math.PI/10;
      c.beginPath();c.moveTo(187,189);c.lineTo(187+Math.cos(a)*158,189+Math.sin(a)*158);c.stroke();
    }
    c.fillStyle='#284355';c.fillRect(395,53,85,30);c.fillStyle='white';c.font='bold 16px Arial';c.fillText('ミナト',413,74);
    c.fillStyle='#77736a';c.fillRect(373,2,3,h);
    for(let j=0;j<13;j++) c.fillRect(405,180+j*9,56,4);
    runs(c,w,h,130);grain(c,w,h,18,5,8);
  });
  const plate=canvas(256,512,(c,w,h)=>{
    c.fillStyle='#213f46';c.fillRect(0,0,w,h);
    c.strokeStyle='#dde6d8';c.lineWidth=7;c.strokeRect(10,10,236,492);
    c.lineWidth=9;c.lineCap='square';
    c.stroke(new Path2D('M39 73 H110 M73 36 V126 M41 111 L73 76 L108 110 M46 55 L39 43 M67 55 L60 39 M95 56 L106 39 M53 81 L49 94 L99 125 M94 78 Q91 110 46 125 M136 43 H174 V103 H136 Z M155 43 V103 M136 73 H174 M177 48 H220 M203 48 V125 H189'));
    c.stroke(new Path2D('M36 169 H80 M32 208 H84 M97 163 H147 M124 164 V216 H113 M168 161 H213 V215 H168 Z M168 178 H213 M168 196 H213 M32 251 H224'));
    c.lineWidth=16;c.stroke(new Path2D('M52 339 L83 310 V443 M49 443 H112 M202 322 Q154 285 151 357 L151 413 Q151 442 178 442 Q207 442 207 413 V393 Q207 352 152 378'));
    grain(c,w,h,27,6,7);
  });
  const name=canvas(512,192,(c,w,h)=>{
    c.fillStyle='#d5cbb7';c.fillRect(0,0,w,h);
    c.strokeStyle='#231a15';c.lineWidth=12;c.lineCap='square';
    c.stroke(new Path2D('M112 67 V140 H212 V67 M162 42 V140 M301 43 H403 V143 H301 Z M352 43 V143 M301 93 H403'));
    grain(c,w,h,39,10,9);
  });
  return {pavers,pillar,plaster,boards,fence,blocks:masonry(true),concrete:masonry(false),tiles,warm:glass(true),warmPlant:glass(true,true),cool:glass(false),ac,plate,name};
}

export function houses(ctx) {
  const tex=makeMaps(ctx.rng(8713));
  const mat=(color,map=null,roughness=.83,metalness=0)=>new T.MeshStandardMaterial({color,map,roughness,metalness});
  const lamp=(color,map,value)=>new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(value),map});
  const paint=[0xe4ddcf,0xb8ada0,0xc7c2ad,0xe3c8b4,0xd0d3ca].map(s=>mat(s,tex.plaster));
  const timber=[mat(0x9a8275,tex.boards),mat(0xc6af9d,tex.boards),mat(0x826f62,tex.boards)];
  const pickets=[mat(0xd9c3ac,tex.fence),mat(0xaa9586,tex.fence)];
  const walk=mat(0xc4bfb4,tex.pavers,.47),mail=mat(0xa32f20,null,.53,.21),aluminium=mat(0x817970,null,.57,.44);
  const column=mat(0xe7e2d9,tex.pillar),stone=mat(0xf2ebdf,tex.concrete),block=mat(0xdad6cd,tex.blocks),cap=mat(0xc4beb3,tex.concrete);
  const roof=mat(0x767e91,tex.tiles,.48,.14),ridge=mat(0x464a54,null,.48,.2);
  const iron=mat(0x423d38,null,.58,.45),metal=mat(0x7a7e7a,null,.47,.55),dark=mat(0x211f22),cedar=mat(0x674638),soffit=mat(0x493730);
  const pipe=mat(0x827769,null,.61,.21),cream=mat(0xb1aca1),white=mat(0xd2c8b6);
  const lit=[lamp(0xffdfbb,tex.warm,1.54),lamp(0xffc6a7,tex.warm,.69),lamp(0xfff9eb,tex.warmPlant,2.04),lamp(0xd6ecff,tex.warm,1.23)];
  const dim=mat(0xb1b0bb,tex.cool,.26,.24);
  const porchLamp=lamp(0xffc487,null,5.5);
  const fan=mat(0xffffff,tex.ac),plate=mat(0xffffff,tex.plate),name=mat(0xffffff,tex.name);
  const boxG=new T.BoxGeometry(),quadG=new T.PlaneGeometry(),pipeG=new T.CylinderGeometry(.5,.5,1,8);
  const V=T.Vector3, axis=new V(0,1,0);
  const group=(parent,x,y,z,a=0)=>{let o=new T.Group();o.position.set(x,y,z);o.rotation.y=a;parent.add(o);return o;};
  function part(g,geo,m,x,y,z,w=1,h=1,d=1) {
    const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o;
  }
  const box=(g,m,x,y,z,w,h,d)=>part(g,boxG,m,x,y,z,w,h,d);
  const face=(g,m,x,y,z,w,h)=>part(g,quadG,m,x,y,z,w,h);
  function rod(g,m,a,b,d) {
    const p=new V(...a),q=new V(...b),mid=p.clone().lerp(q,.5);
    let o=part(g,pipeG,m,mid.x,mid.y,mid.z,d,p.distanceTo(q),d);
    o.quaternion.setFromUnitVectors(axis,q.sub(p).normalize());return o;
  }
  // A continuous wave profile with lapped ceramic courses and round tile ends.
  function slope(g,w,d,rise,endCaps=true) {
    let n=Math.round(w/.283),steps=n*6,verts=[],uv=[],idx=[];
    for(let i=0;i<=steps;i++){
      const u=i/6, x=w*(i/steps-.5), y=.067*Math.pow(.5+.5*Math.cos(u*2*Math.PI),2);
      verts.push(x,y,0,x,rise+y,-d);
      uv.push(u,0,u,Math.round(Math.hypot(d,rise)/.248));
      let j=i*2;
      if(i<steps)idx.push(j,j+2,j+1,j+1,j+2,j+3);
      if(endCaps&&i%6===0)rod(g,ridge,[x,.003,-.08],[x,.003,.027],.117);
    }
    let geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);geo.computeVertexNormals();part(g,geo,roof,0,0,0);
    let ang=Math.atan2(rise,d), l=Math.hypot(d,rise);
    box(g,soffit,0,rise*.5-.08,-d*.5,w,.12,l).rotation.x=ang;
    box(g,iron,0,-.058,0,w+.035,.123,.095);
    for(let x of [-w*.5,w*.5]) box(g,ridge,x,rise*.5-.014,-d*.5,.105,.168,l+.08).rotation.x=ang;
  }
  function rooftop(g,w,d,rise) {
    for(let s of [-1,1]) {
      slope(group(g,0,0,s*d/2,s>0?0:Math.PI),w,d/2,rise);
      rod(g,pipe,[-w/2,-.118,s*(d*.5+.071)],[w/2,-.118,s*(d*.5+.071)],.095);
      for(let x=-w*.5+.16;x<w*.5-.085;x+=.42) box(g,cedar,x,-.163,s*(d*.5-.28),.063,.085,.62).rotation.x=s*Math.atan2(rise,d/2);
    }
    box(g,ridge,0,rise+.09,0,w+.18,.2,.226);
    rod(g,ridge,[-w*.5-.13,rise+.23,0],[w*.5+.13,rise+.23,0],.178);
    for(let s of [-1,1])box(g,ridge,s*(w*.5+.095),rise+.15,0,.125,.413,.34);
  }
  function gable(g,w,h,finish) {
    let tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-w*.5,0,0,w*.5,0,0,0,h,0],3));
    tri.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));tri.computeVertexNormals();part(g,tri,finish,0,0,0);
    box(g,soffit,0,.05,.032,w,.13,.092);
    box(g,soffit,0,h*.5,.025,.103,h,.075);
    for(let s of [-1,1]) {
      box(g,cedar,s*w*.25,h*.5,.055,.10,.952*Math.hypot(h,w*.5),.085).rotation.z=s*Math.atan2(w*.5,h);
      box(g,soffit,s*w*.244,h*.25,.018,.093,h*.50,.092);
    }
  }
  function windowBay(g,x,y,z,w,h,glass,covered,frame,grid) {
    box(g,dark,x,y,z+.025,w+.127,h+.123,.096);
    face(g,glass,x,y,z+.079,w,h);
    for(let s of [-1,1]) {
      box(g,frame,x+s*(w*.5+.016),y,z+.092,.054,h+.12,.092);
      box(g,frame,x,y+s*h*.5,z+.1,w,.044,.095);
    }
    box(g,frame,x,y,z+.095,.043,h,.073);
    box(g,frame,x,y-h*.218,z+.095,w,.027,.042);
    box(g,metal,x,y-h*.5-.058,z+.135,w+.19,.045,.24);
    if(grid) for(let i=1;i<8;i++) if(i!==4)box(g,frame,x+w*(i/8-.5),y,z+.091,.018,h,.034);
    if(covered) {
      box(g,iron,x,y+h*.5+.19,z+.24,w+.41,.064,.54).rotation.x=.145;
      box(g,metal,x,y+h*.5+.144,z+.507,w+.43,.055,.03);
      for(let s of [-1,1])rod(g,iron,[x+s*w*.47,y+h/2-.095,z+.097],[x+s*w*.47,y+h/2+.123,z+.45],.029);
    }
  }
  function airCon(g,x,y,z) {
    box(g,cream,x,y,z+.199,.84,.586,.357);
    face(g,fan,x,y,z+.381,.826,.58);
    for(let s of [-1,1]){
      box(g,iron,x+s*.295,y-.334,z+.218,.069,.084,.444);
      box(g,metal,x+s*.295,y-.17,z-.014,.083,.406,.098);
      if(y>1) {
        // Galvanized mounting brackets clasp the condenser and tie into the wall.
        box(g,iron,x+s*.295,y-.134,z+.017,.079,.59,.089);
        rod(g,metal,[x+s*.295,y-.38,z+.003],[x+s*.295,y-.317,z+.388],.047);
      } else {
        box(g,cap,x+s*.295,(y-.376+.077)*.5,z+.218,.129,y-.376-.077+.01,.489);
      }
    }
    for(let j=0;j<2;j++){
      let u=x+.497+j*.054;
      rod(g,white,[x+.39,y-.167+j*.064,z+.16],[u,y-.167+j*.064,z+.136],.038);
      rod(g,white,[u,y-.167+j*.064,z+.136],[u,y+.243,z+.059],.042);
      rod(g,white,[u,y+.243,z+.059],[u,y+.276,z-.023],.042);
    }
  }
  function frontage(g,w,gate,k,r) {
    const wood=k%3!==0, height=1.05+r()*.35;
    const postH=height+.295;
    let plank=k%4===0?timber[0]:k%6===5?paint[2]:pickets[k%2];
    for(let s of [-1,1]) {
      const px=gate+s*.91, end=s*(w*.5-.015), len=Math.abs(end-px), x=(end+px)*.5;
      const base=wood?(k%2?.45:.63):height;
      const n=Math.max(1,Math.round(len/2.92));
      for(let j=0;j<n;j++)box(g,block,x+len*((j+.5)/n-.5),.052+base/2,-.113,len/n,.064+base,.205);
      box(g,cap,x,base+.105,-.112,len,.076,.261);
      if(wood) {
        const h=height-base+.065;
        for(let j=0;j<n;j++)box(g,plank,x+len*((j+.5)/n-.5),base+.131+h*.5,-.119,len/n,h,.092);
        box(g,soffit,x,height+.228,-.113,len,.064,.163);
        for(let j=0;j<len-.18;j+=1.36)box(g,cedar,end-s*(j+.065),base+.14+h*.5,-.065,.082,h+.044,.066);
        if(k%4===1) box(g,cedar,x,base+.14+h*.25,-.058,len,.053,.054);
        if(k%6===5) {
          slope(group(g,x,height+.29,.138),len,.481,.168,false);
        }
        if(k%4===0) for(let q=1;q<4;q++)box(g,soffit,x,base+.14+h*q/4,-.057,len,.018,.044);
      } else {
        // Decorative breeze blocks set in a row below the coping.
        for(let u=px+s*.39;Math.abs(u-px)<len-.16;u+=s*.43){
          box(g,dark,u,height-.083,-.004,.308,.127,.016);
          box(g,cap,u,height-.083,.007,.213,.025,.043).rotation.z=.52;
          box(g,cap,u,height-.083,.007,.213,.025,.043).rotation.z=-.52;
        }
      }
      box(g,column,px,.044+postH*.5,-.11,.325,postH,.36);
      for(let j=1;j<=5;j++)box(g,cap,px,.044+j*postH/6,-.11,.332,.008,.367);
      box(g,cap,px,postH+.074,-.104,.395,.087,.434);
      if(s===-1) {
        box(g,iron,px,postH-.284,.105,.242,.107,.072);
        if(k%5===0) face(g,name,px,postH-.284,.143,.226,.09);
        else {
          box(g,metal,px,postH-.28,.147,.195,.053,.017);
          box(g,dark,px,postH-.28,.16,.128,.013,.012);
        }
        box(g,iron,px,postH-.494,.094,.105,.178,.052);
        box(g,metal,px,postH-.541,.124,.066,.046,.012);
        if(k%5===0||k%6===4)face(g,plate,px,.643,.075,.154,.302);
        if(k%3!==1) {
          if(k%2===0) {
            for(const [y,d,h,m] of [[.14,.242,.044,iron],[.248,.174,.196,porchLamp],[.367,.212,.045,iron],[.407,.092,.037,iron]])
             rod(g,m,[px,postH+y-h/2,-.104],[px,postH+y+h/2,-.104],d);
            for(let j=0;j<3;j++)rod(g,iron,[px,postH+.196+j*.047,-.104],[px,postH+.202+j*.047,-.104],.181);
          } else {
          box(g,iron,px,postH+.14,-.104,.247,.055,.245);
          box(g,porchLamp,px,postH+.231,-.104,.191,.154,.191);
          box(g,iron,px,postH+.332,-.104,.251,.05,.251);
          for(let a of [-1,1])for(let b of [-1,1])box(g,iron,px+a*.094,postH+.232,-.104+b*.094,.015,.155,.015);
          }
          ctx.glow(g,px,postH+.239,.023,0xffac64,1.08,.29);
          ctx.bounce(g,px,postH+.23,.189,0xffb376,1.22,2.54);
        }
      }
      if(s===1&&(k%5===2||k%6===3||k%6===5)) {
        const col=k%6===5?iron:mail;
        const y=postH-.395;
        box(g,col,px,y,.122,.282,.331,.119);
        box(g,col,px,y+.152,.155,.304,.056,.173).rotation.x=.148;
        box(g,dark,px,y+.087,.185,.218,.035,.008);
        box(g,white,px,y+.02,.187,.063,.012,.008);
        box(g,white,px,y-.008,.187,.063,.012,.008);
        box(g,white,px,y-.038,.187,.012,.056,.008);
        box(g,metal,px+.098,y-.109,.188,.034,.034,.009);
      }
      if(k%5!==2) {
        for(let y of [.183,.933])box(g,iron,gate+s*.729,y,-.105,.076,.094,.078);
        const leaf=group(g,gate+s*.732,0,-.107,-s*(k%4===3&&s===1?.78:.028));
        for(let y of [.183,.352,.962])box(leaf,iron,-s*.359,y,0,.714,.048,.05);
        if(k%4===0){
          for(let j=0;j<2;j++)box(leaf,iron,-s*(j*.665+.024),.58,0,.046,.831,.048);
          for(let j=0;j<7;j++)box(leaf,aluminium,-s*.359,.247+j*.108,0,.662,.069,.052).rotation.x=.223;
        } else for(let j=0;j<9;j++)box(leaf,j===0||j===8?iron:k%2?cedar:metal,-s*(j*.083+.024),.58,0,j===0||j===8?.045:k%2?.062:.023,.831,.038);
        box(leaf,metal,-s*.642,.869,.04,.098,.029,.069);
      }
    }
    if(k%5===2) {
      // Yakui-style secondary canopy, with the passing path left clear.
      for(const s of [-1,1]) {
        box(g,cedar,gate+s*.91,1.124,-.394,.173,2.137,.177);
        box(g,soffit,gate+s*.91,2.12,-.375,.137,.153,.919);
      }
      box(g,cedar,gate,2.079,-.4,2.53,.226,.213);
      slope(group(g,gate,2.253,.168),2.57,.57,.242);
      slope(group(g,gate,2.253,-.972,Math.PI),2.57,.57,.242,false);
      rod(g,ridge,[gate-1.342,2.578,-.402],[gate+1.342,2.578,-.402],.164);
    }
    box(g,walk,gate,.077,-.922,1.489,.094,1.906);
  }
  function build({g,side,i,width}) {
    const k=i*2+(side===1?1:0),r=ctx.rng(45667+k*713);
    const rear=6.54+r()*.92,w=width-.975-r()*.515,front=-1.72-r()*1.13;
    const gate=width*.19,door=gate+(r()-.5)*.51,h=2.83+r()*.37;
    const l1=k%3?timber[k%3]:paint[k%5], l2=k%6===2?timber[0]:paint[(k+1)%5];
    const frame=k%4<2?cedar:iron;
    const recess=k%4===1?.65:k%4===2?.32:.07;
    const upper=front-recess,H=h+2.67+r()*.16, wz=rear-recess;
    box(g,cap,0,-.068,-5,width+.021,.292,10.05);
    box(g,stone,0,.22,front-rear*.5,w+.115,.345,rear+.121);
    box(g,l1,0,(h+.337)*.5,front-rear*.5,w,h-.337,rear);
    box(g,l2,0,(H+h)*.5,upper-wz*.5,w,H-h,wz);
    for(let s of [-1,1]){
      for(let [y,t,z] of [[(h+.337)*.5,h-.337,front],[(H+h)*.5,H-h,upper]]){
        box(g,frame,s*(w*.5-.031),y,z,.127,t,.134);
        box(g,frame,s*(w*.5-.031),y,front-rear,.127,t,.134);
      }
      const sidewall=group(g,s*w*.5,0,front-rear*.5,s*Math.PI/2);
      windowBay(sidewall,-s*1.29,1.74,0,1.45,.965,dim,true,iron,true);
      windowBay(sidewall,s*1.04,h+1.37,0,1.716,1.21,k%4===0?lit[1]:dim,true,frame,false);
      box(sidewall,soffit,0,h,0,rear,.146,.166);
      if(s===1)airCon(sidewall,-1,.506,.002);
    }
    // A projecting tiled lower awning and a recessed floor above it.
    const eaveD=.54+recess;
    slope(group(g,0,h-.276,front+.555),w+.57,eaveD,.357,false);
    rod(g,pipe,[-w*.5-.28,h-.375,front+.626],[w*.5+.28,h-.375,front+.626],.091);
    const yGable=k%3===1;
    const span=(yGable?w:wz)+1.062,rise=span*(.153+.049*r());
    rooftop(group(g,0,H,upper-wz*.5,yGable?Math.PI*.5:0),(yGable?wz:w)+.903,span,rise);
    if(yGable) {
      gable(group(g,0,H-.033,upper),w,rise,l2);
      gable(group(g,0,H-.033,front-rear,Math.PI),w,rise,l2);
    } else for(let s of [-1,1])gable(group(g,s*w*.5,H-.033,upper-wz*.5,s*Math.PI*.5),wz,rise,l2);
    // Rainwater leaders pass around, not through, the projecting fascia.
    for(let s of [-1,1]) {
      const x=s*(w*.5+.116),z=front+.129;
      const path=[[x,.076,z],[x,h-.55,z],[x,h-.362,front+.629],[s*(w*.5+.328),h-.31,front+.627],[s*(w*.5+.328),h+.19,upper+.048],[x,h+.252,upper+.047],[x,H-.398,upper+.047],[yGable?s*(w*.5+.606):x,H-.115,upper+(yGable?.203:.605)]];
      for(let j=1;j<path.length;j++)rod(g,pipe,path[j-1],path[j],.079);
      for(let y of [.56,1.82,h+.435,h+1.95])box(g,iron,x-s*.07,y,(y>h?upper+.047:z)-.047,.254,.048,.223);
    }
    // Individual service meters and external conduit.
    if(k%4!==1) {
      const mx=w*.5-.257;
      box(g,metal,mx,1.657,front+.115,.223,.338,.244);
      box(g,cream,mx,1.659,front+.234,.215,.295,.044);
      box(g,dark,mx,1.693,front+.258,.159,.093,.013);
      box(g,pipe,mx,1.455,front+.137,.187,.101,.173);
      rod(g,pipe,[mx,1.852,front+.091],[mx,h-.165,front+.043],.038);
      for(let j of [-1,1]) {
        const ux=mx+j*.045;
        const path=[[ux,1.456,front+.115],[ux,1.266,front+.115],[ux+.04,1.189,front+.115],[ux+.118,1.166,front+.068],[ux+.142,1.166,front]];
        for(let m=1;m<path.length;m++) rod(g,iron,path[m-1],path[m],.027);
      }
    }
    // Porch, sliding wood door, lit transom and lamp.
    const dwidth=1.52;
    box(g,walk,door,.184,front+.495,2.16,.265,1.075);
    box(g,walk,door,.133,front+1.138,1.993,.131,.28);
    box(g,soffit,door,1.404,front+.055,1.813,2.215,.163);
    face(g,k%5?lit[1]:dim,door,1.419,front+.144,dwidth,1.905);
    const bars=k%3===1?6:18;
    for(let j=0;j<=bars;j++)box(g,frame,door+dwidth*(j/bars-.5),1.419,front+.157,j%(bars/2)===0?.056:.027,1.996,.056);
    if(k%3===1) {
      for(let j=0;j<4;j++)box(g,frame,door,1.436+j*.168,front+.18,dwidth,.021,.041);
      box(g,timber[2],door,.876,front+.193,dwidth,.65,.032);
    }
    for(let y of [.512,1.228,2.113])box(g,frame,door,y,front+.177,dwidth,.055,.053);
    box(g,metal,door+.09,1.188,front+.218,.025,.291,.047);
    box(g,iron,door-.974,1.952,front+.125,.194,.383,.235);
    box(g,porchLamp,door-.974,1.952,front+.243,.125,.287,.178);
    ctx.glow(g,door-.974,1.952,front+.378,0xffb877,1.354,.34);
    ctx.bounce(g,door-.974,1.8,front+.573,0xffb069,2.6,3.76);
    windowBay(g,-w*.222,1.572,front,Math.min(2.38,w*.371),1.308,k%4?lit[k%3]:dim,false,frame,k%2===0);
    if(k%2===1)airCon(g,-w*.231,.486,front+.016);
    if(k%4===1||k%6===2) {
      const wx=-w*.222,ww=Math.min(2.38,w*.371);
      const nw=wx-ww*.343;
      // Partly drawn rain shutter, housed on an aluminium track.
      box(g,aluminium,nw,1.572,front+.157,ww*.321,1.33,.073);
      for(let i=0;i<14;i++)box(g,iron,nw,.949+i*.096,front+.194,ww*.311,.021,.02);
      box(g,metal,wx,2.26,front+.13,ww+.17,.047,.178);
    }
    for(let s of [-1,1]) {
      const x=s*w*.237,hasBalcony=(k%4===0||k%4===3)&&s===1;
      const acHere=s<0&&k%3===0;
      const glass=r()<.49?lit[Math.floor(r()*4)]:dim;
      windowBay(g,x,h+(hasBalcony?1.24:acHere?1.542:1.354),upper,Math.min(w*.377,2.52),hasBalcony?1.844:acHere?1.18:1.41,glass,k%3!==1,frame,k%5===1);
      if((k+s)%5===0) {
        const ww=Math.min(w*.377,2.52),wy=h+(hasBalcony?1.24:acHere?1.542:1.354),wh=hasBalcony?1.844:acHere?1.18:1.41;
        for(let j=1;j<=5;j++)box(g,frame,x,wy+wh*(j/6-.5),upper+.098,ww,.018,.031);
        for(let j of [-1,1])box(g,frame,x+j*ww*.25,wy,upper+.099,.021,wh,.044);
      }
      if(glass!==dim)ctx.bounce(g,x,h+1.4,upper+.31,0xffbf8c,.86,2.5);
      if(hasBalcony) {
        const bw=w*.484;
        box(g,iron,x,h+.196,upper+.531,bw,.138,1.109);
        box(g,metal,x,h+1.26,upper+1.073,bw,.061,.066);
        box(g,iron,x,h+.426,upper+1.073,bw,.073,.044);
        for(let j=0;j<=16;j++)box(g,iron,x+bw*(j/16-.5),h+.739,upper+1.073,j%4===0?.049:.022,1.034,.039);
        for(let a of [-1,1])box(g,metal,x+a*bw*.5,h+1.26,upper+.535,.061,.055,1.084);
      } else if(acHere)airCon(g,x-.351,h+.517,upper+.008);
    }
    if(k%4===2){
      const x=-w*.138,z=upper-wz*.5;
      rod(g,metal,[x,H+rise,z],[x,H+rise+1.76,z],.043);
      rod(g,metal,[x-.627,H+rise+1.72,z],[x+.626,H+rise+1.72,z],.025);
      for(let j=0;j<8;j++)rod(g,metal,[x-.595+.165*j,H+rise+1.72,z-.315+j*.019],[x-.595+.165*j,H+rise+1.72,z+.315-j*.019],.017);
    }
    frontage(g,width,gate,k,r);
  }
  ctx.buildLot=build;
  for(let lot of ctx.lots)build(lot);
}
