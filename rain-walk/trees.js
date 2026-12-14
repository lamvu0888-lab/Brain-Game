// Street gardens. A shared atlas of small branch sprays, with three-dimensional
// trunks, scaffolds, pots and understorey modelled in metres.
import * as THREE from 'three';

const V = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
const C = (hex, value=1) => new THREE.Color(hex).multiplyScalar(value);
const tau = 2*Math.PI;
const offset = (a,t,r,h=0) => V(a.x+r*Math.cos(t),a.y+h,a.z+r*Math.sin(t));
const add = (p,v,s=1) => p.clone().addScaledVector(v,s);

function sprays(r) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  const c=canvas.getContext('2d');
  c.lineCap='round';
  const gray=v => 'rgb('+[v,v,v].join(',')+')';
  function stem(x,y,a,b,w) {
    c.beginPath(); c.moveTo(x,y); c.lineTo(a,b);
    c.lineWidth=w; c.strokeStyle=gray(105); c.stroke();
  }
  function leaf(x,y,a,l,w) {
    c.save(); c.translate(x,y); c.rotate(a);
    const lum=158+Math.floor(r()*97);
    for(const s of [-1,1]) {
      c.beginPath(); c.moveTo(0,0);
      c.bezierCurveTo(l*.24,s*w*1.24,l*.59,s*w*1.18,l,0);
      c.quadraticCurveTo(l*.5,-w*.3,0,0);
      c.fillStyle=gray(lum+(s-1)*13);
      c.fill();
    }
    c.restore();
  }
  for(let n=0;n<4;n++){
    c.save(); c.translate((n%2)*512,n>1?512:0);
    const pine=n>=2;
    const count=pine?14:10;
    for(let i=0;i<count;i++){
      const a=(i/(count-1)-.5)*2.95-.5*Math.PI;
      let x=256,y=pine?387:397;
      const len=(.74+r()*.26)*(191+104*Math.abs(Math.sin(a)));
      const steps=pine?9:7;
      for(let j=0;j<steps;j++){
        const ang=a+(r()-.5)*.43;
        const d=len/steps;
        const kx=x+d*Math.cos(ang), ky=y+d*Math.sin(ang);
        stem(x,y,kx,ky,5-j*.48);
        if(pine) {
          if(j>0)for(let f=0;f<27;f++){
            const t=ang*.5-Math.PI*.25+(r()-.5)*3.87;
            const length=10+r()*53;
            c.strokeStyle=gray(135+Math.floor(r()*120));
            c.lineWidth=1.1+r()*2;
            c.beginPath();
            c.moveTo(kx,ky);
            c.quadraticCurveTo(kx+Math.cos(t)*length*.5,ky+Math.sin(t)*length*.5,kx+Math.cos(t)*length,ky+Math.sin(t)*length+9);
            c.stroke();
          }
        } else if(j>0 || i%2) {
          for(let s of [-1,1]){
            const t=a+s*(.84+r()*.95), l=24+31*r();
            leaf(kx,ky,t,l,l*(.18+r()*.2));
          }
          if(j==steps-1)leaf(kx,ky,ang,43,11);
        }
        x=kx;y=ky;
      }
    }
    c.restore();
  }
  // Preserve fine edge colour through mipmapping.
  const pixels=c.getImageData(0,0,1024,1024).data;
  for(let i=0;i<pixels.length;i+=4){
    if(!pixels[i+3])pixels[i]=pixels[i+1]=pixels[i+2]=191;
  }
  const tex=new THREE.DataTexture(new Uint8Array(pixels.buffer),1024,1024);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.generateMipmaps=true;
  tex.minFilter=THREE.LinearMipmapLinearFilter; tex.magFilter=THREE.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

// Fine longitudinal fissures on old bark. The last strip of the map is a
// smoother slip glaze for the pots, with a little vertical water staining.
function barkTexture(r){
  const c=document.createElement('canvas');
  c.width=c.height=512;
  const a=c.getContext('2d');
  a.fillStyle='#e8e8e8'; a.fillRect(0,0,512,512);
  for(let i=0;i<1900;i++){
    a.beginPath();
    let x=r()*505,y=r()*890-400;
    a.moveTo(x,y);
    for(let j=0;j<14;j++){
      x+=(r()-.5)*12; y+=r()*37;
      a.lineTo(x,y);
    }
    a.lineWidth=.9+r()*r()*7;
    a.strokeStyle=r()<.53?'rgba(35,27,29,.24)':'rgba(255,255,246,.3)';
    a.stroke();
  }
  a.fillStyle='#f1f1ed'; a.fillRect(0,386,512,126);
  for(let i=0;i<700;i++){
    a.fillStyle='rgba(143,132,122,.075)';
    a.fillRect(r()*512,386,1+r()*4,r()*126);
  }
  let d=a.getImageData(0,0,512,512);
  for(let j=0;j<d.data.length;j+=4){
    const t=(r()-.5)*51;
    for(let k=0;k<3;k++)d.data[j+k]+=t;
  }
  a.putImageData(d,0,0);
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;
  return tex;
}

// Build directly in batches to avoid thousands of small Object3Ds.
class Geometry {
  constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.idx=[];}
  v(p,n,c,l=1,u=0,v=0){
    this.p.push(p.x,p.y,p.z);
    this.n.push(n.x,n.y,n.z);
    this.c.push(c.r*l,c.g*l,c.b*l);
    this.u.push(u,v);
  }
  quad(a,b,c,d){this.idx.push(a,b,c,a,c,d);}
  finish(g,mat,name){
    if(!this.idx.length)return;
    let geo=new THREE.BufferGeometry();
    for(const [k,data,d] of [['position',this.p,3],['normal',this.n,3],['color',this.c,3],['uv',this.u,2]]){
      geo.setAttribute(k,new THREE.Float32BufferAttribute(data,d));
    }
    geo.setIndex(this.idx);
    const mesh=new THREE.Mesh(geo,mat); mesh.name=name;
    mesh.castShadow=mesh.receiveShadow=!mat.transparent;
    g.add(mesh);
  }
  // Parallel-transport successive cross sections along a crooked trunk.
  // Each joint shares vertices with its neighbours, including around tight bends.
  branch(pts,radii,col,n){
    let right=V(.88,.23,.39),q=this.p.length/3;
    for(let k=0;k<pts.length;k++){
      const d=pts[Math.min(k+1,pts.length-1)].clone().sub(pts[Math.max(k-1,0)]).normalize();
      const side=right.clone().cross(d).normalize();
      right=d.clone().cross(side).normalize();
      for(let j=0;j<=n;j++){
        const theta=j*tau/n;
        const normal=right.clone().multiplyScalar(Math.cos(theta)).addScaledVector(side,Math.sin(theta));
        const t=1+.07*Math.sin(3*theta+k*.58)+.04*Math.sin(7*theta+k);
        const x=add(pts[k],normal,t*radii[k]);
        this.v(x,normal,col,t*1.31,j/n,.315+.673*k/(pts.length-1));
        if(k>0&&j>0)this.quad(q-n-2,q-1,q,q-n-1);
        q++;
      }
    }
  }
  // Ring pairs for wood. Generate seamless UV-free bark bands by shading ribs.
  twig(a,b,ra,rb,col,n=5){
    const y=b.clone().sub(a).normalize();
    const x=V(0,0,1).cross(y);
    if(x.lengthSq()<.01)x.copy(V(1,0,0).cross(y));
    x.normalize();
    const z=x.clone().cross(y);
    const start=this.p.length/3;
    for(let i=0;i<n;i++){
      const t=tau*i/n;
      const normal=x.clone().multiplyScalar(Math.cos(t)).addScaledVector(z,Math.sin(t));
      const k=.85+.15*Math.cos(13.6*i);
      this.v(add(a,normal,ra),normal,col,k);
      this.v(add(b,normal,rb),normal,col,k*1.14);
      const j=start+i*2,next=start+2*((i+1)%n);
      this.quad(j,j+1,next+1,next);
    }
  }
}

export function trees(ctx) {
  let r=ctx.rng(25882);
  const choose=a=>a[Math.floor(r()*a.length)];
  const vary=ctx.rng(313771);
  const atlas=sprays(ctx.rng(938));
  const tiled=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.74,map:atlas,alphaTest:.32,side:THREE.DoubleSide});
  const solid=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.89,map:barkTexture(ctx.rng(458))});
  const petals=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.66,side:THREE.DoubleSide});
  const up=V(0,1,0);
  const darkPine=[0x4a682b,0x315538,0x416039,0x2a503c];
  const treeGreen=[0x6c933c,0x547d2d,0x648a3e,0x487035,0x416530];
  const loam=C(0x251d17);
  const occ=new Uint8Array(64*64*4);
  for(let i=0;i<64*64;i++){
    const x=(i%64-31.5)/32,y=((i>>6)-31.5)/32;
    occ[i*4+3]=Math.round(Math.min(222,305*Math.exp(-3.72*(x*x+y*y))));
  }
  const ao=new THREE.DataTexture(occ,64,64);
  ao.magFilter=ao.minFilter=THREE.LinearFilter;
  ao.needsUpdate=true;
  const shadow=new THREE.MeshBasicMaterial({map:ao,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  let cards,hard,soft,shadows;
  function spray(p,width,height,yaw,lean,col,pine=false,rand=r) {
    const x=V(Math.cos(yaw),0,-Math.sin(yaw));
    const y=V(Math.sin(yaw)*Math.sin(lean),Math.cos(lean),Math.cos(yaw)*Math.sin(lean));
    const n=x.clone().cross(y);
    const q=cards.p.length/3;
    const u=Math.floor(rand()*2)*.5,v=pine?.5:0;
    // Orient the spray from its woody attachment toward the crown.
    for(let [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
      const pos=add(add(p,x,width*(a-.5)),y,height*(b-.23));
      cards.v(pos,n,col,b?.99:.48,u+.014+.472*a,v+.486-.472*b);
    }
    cards.quad(q,q+1,q+2,q+3);
  }
  function tree(root,h,span,pine=false) {
    const tint=C(choose(pine?darkPine:treeGreen));
    const bark=C(pine?0x50392a:0x504134);
    const count=pine?10:8;
    const trunk=[root],radii=[h*(pine?.019:.023)];
    const xLean=(r()-.46)*.19;
    const zLean=.045+.061*r();
    const phi=r()*tau;
    // Irregular trunk, alternating side shoots and an abbreviated leader.
    for(let j=1;j<=count;j++){
      const t=j/count;
      const b=V(root.x+h*(t*xLean+Math.sin(j*2.18+phi)*(pine?.038:.021)),
                root.y+h*t, root.z+h*(t*zLean+r()*.029));
      const radius=h*(pine?.019:.023);

      const end=radius*Math.pow(1.05-t,.78);
      trunk.push(b);
      radii.push(end);
      if(t<.29)continue;
      const forks=pine?1:2;
      for(let f=0;f<forks;f++){
        const angle=j*2.4+phi+f*2.6;
        const taper=pine?Math.min(1,1.5-t):Math.max(.32,Math.sin(Math.PI*(t-.2)*1.18));
        const reach=span*(.61+.44*r())*taper;
        const lift=pine?.28*r():(.11+.41*r())*span;
        const out=offset(b,angle,reach,lift);
        if(out.z < root.z-.78 && out.y<6.9)out.z=root.z-.74;
        if(out.y<2.8) out.z=Math.min(out.z,.29);
        const knee=offset(b.clone().lerp(out,.46),r()*tau,.23,pine?-.22:.07);
        const e=end*.51+.012;
        const elbow1=offset(b.clone().lerp(knee,.52),angle+1,.06,-.044);
        const elbow2=offset(knee.clone().lerp(out,.59),angle-1,.093,-.027);
        hard.branch([b,elbow1,knee,elbow2,out],[e,e*.84,e*.69,e*.45,e*.23],bark,7);
        const spread=span*(pine?.38:.48)*(.78+.31*r());
        // Smaller, lower secondary sprays break up the pruned crown.
        for(let twig=0;twig<(pine?1:3);twig++){
          const angle2=angle+Math.PI*(twig+.25)+vary()*.95;
          const base=twig===0?knee:elbow2;
          const shoot=offset(base,angle2,.28+vary()*.52,(vary()-.55)*.33);
          hard.twig(base,shoot,.015,.004,bark);
          for(let n=0;n<3;n++){
            const yaw=angle2+n*1.58;
            const length=pine?.54:.61+vary()*.34;
            const tilt=pine?.26+vary()*.75:1.2+vary()*1.15;
            spray(shoot,length,length*(pine?.71:1),yaw,tilt,tint,pine,vary);
          }
        }
        const tips=pine?9:6;
        for(let k=0;k<tips;k++){
          const theta=k*2.4+angle;
          const side=spread*(.3+.66*r());
          const pt=offset(out,theta,side,pine?.17*r():spread*(r()-.33));
          const fork=k%3===1?knee:(k%3===2?elbow2:out);
          hard.twig(fork,pt,e*.32,.009,bark,4);
          const value=(.8+r()*.51)*(.80+t*.60);
          const colour=tint.clone().multiplyScalar(value);
          // Interlock sprays in oblique planes instead of camera-facing billboards.
          const n=pine?5:6;
          for(let m=0;m<n;m++){
            const s=spread*(pine?.84:.89)*(.7+r()*.62);
            const origin=offset(pt,theta+m*2.4,s*.14,(r()-.6)*s*.22);
            spray(origin,s*1.22,s*(pine?.67:1.02),theta+m*2.4,(pine?.29:.49)+r()*1.43,colour,pine);
          }
        }
      }
    }
    const spine=new THREE.CatmullRomCurve3(trunk).getPoints(count*3);
    const widths=spine.map((p,i)=>{
      const k=Math.floor(i/3);
      return THREE.MathUtils.lerp(radii[k],radii[Math.min(count,k+1)],i%3/3);
    });
    hard.branch(spine,widths,bark,11);
  }

  function lathe(center,radius,h,paint,kind) {
    const n=16;
    const profile=kind===1
      ? [[.61,0,.4],[.71,.08,.74],[.87,.19,.95],[.96,.52,1],[.89,.83,.95],[.83,.89,.8],[.9,.9,1],[.9,.99,1],[.80,1,1.12],[.8,.87,.4]]
      : [[.67,0,.43],[.7,.05,.68],[.87,.72,.95],[.89,.75,.57],[1,.76,.85],[1,.97,1],[.98,1,1.12],[.86,1,1],[.85,.87,.47]];
    for(let i=0;i<n;i++) {
      const a=tau*i/n,b=tau*(i+1)/n;
      const l=.91+.09*r();
      for(let j=1;j<profile.length;j++){
        const [ra,ha,la]=profile[j-1],[rb,hb,lb]=profile[j];
        const q=hard.p.length/3;
        for(let [t,rad,z,f] of [[a,ra,ha,la],[a,rb,hb,lb],[b,rb,hb,lb],[b,ra,ha,la]]){
          const normal=V(Math.cos(t)*(hb-ha)*h,(ra-rb)*radius,Math.sin(t)*(hb-ha)*h).normalize();
          hard.v(offset(center,t,rad*radius,z*h),normal,paint,l*f,t/tau,.02+z*.185);
        }
        hard.quad(q,q+1,q+2,q+3);
      }
      const q=hard.p.length/3;
      for(let [t,rad] of [[a,0],[b,.86],[a,.86]])hard.v(offset(center,t,rad*radius,h*.881),up,loam);
      hard.idx.push(q,q+1,q+2);
    }
  }
  // Each strap leaf has a rib and an arch. The tips turn down past the rim.
  function blade(p,t,length,width,reach,droop,c) {
    const base=soft.p.length/3;
    for(let i=0;i<=7;i++){
      const s=i/7;
      const w=width*Math.pow(Math.max(0,Math.sin(Math.PI*s)),.74);
      const v=offset(p,t,reach*s,length*s-droop*s*s);
      const tangent=V(Math.cos(t)*reach,length-2*droop*s,Math.sin(t)*reach).normalize();
      const side=V(-Math.sin(t),0,Math.cos(t));
      for(let j=0;j<3;j++){
        const x=add(v,side,(j-1)*w);
        if(j!=1)x.y+=w*.36;
        const normal=add(side.clone().cross(tangent),side,(1-j)*.33).normalize();
        soft.v(x,normal,c,(j===1?1.1:.87)*(.37+.66*s));
      }
      if(i){
        const q=base+3*i;
        soft.quad(q-3,q-2,q+1,q);
        soft.quad(q-2,q-1,q+2,q+1);
      }
    }
  }
  function flower(p,t,size,colour) {
    const n=V(Math.sin(t),.7,Math.cos(t)).normalize(), u=V(Math.cos(t),0,-Math.sin(t)),v=n.clone().cross(u);
    for(let k=0;k<5;k++) {
      const q=soft.p.length/3;
      for(let [a,r,d] of [[0,0,0],[-.64,.73,.17],[0,1,.4],[.64,.73,.17]]){
        const theta=a+tau*k/5;
        const w=add(add(add(p,n,d*size),u,r*size*Math.cos(theta)),v,r*size*Math.sin(theta));
        soft.v(w,n,r?colour:C(0xeebf48));
      }
      soft.quad(q,q+1,q+2,q+3);
    }
  }
  function planter(x,z,kind,scale=1) {
    const radius=(.088+.088*r())*scale, height=radius*(1.22+.86*r());
    z=Math.max(z,radius+.066);
    const center=V(x,.045,z);
    const paint=C(choose([0x994830,0xaa6747,0xb67354,0xd2c3ac,0x5f695c,0x66524a,0x425366,0xc99167]));
    lathe(center,radius,height,paint,kind%2);
    const start=shadows.p.length/3;
    for(const [u,v] of [[0,0],[0,1],[1,1],[1,0]]){
      shadows.v(V(x+(u-.5)*radius*3.62,.047,z+(v-.5)*radius*2.81),up,loam,1,u,v);
    }
    shadows.quad(start,start+1,start+2,start+3);
    const soil=add(center,up,height*.875);
    const green=C(choose([0x57722f,0x4f782c,0x688e34,0x486637,0x7ea043,0x425e39]));
    if(kind===0 || kind===1) {
      const n=kind?24:14;
      const curl=.86+vary()*.4, width=.65+vary()*.56;
      for(let i=0;i<n;i++) {
        const t=i*2.4;
        const l=radius*(2.8+r()*3.5);
        blade(offset(soil,t,radius*.23),t,l*curl,(kind?.137:.34)*radius*width*(.7+r()*.7),
          radius*(.54+1.67*i/n),l*curl*(.34+.75*i/n),green.clone().multiplyScalar(.68+.66*r()));
      }
    } else {
      const tint=C(choose([0xefe3ce,0xe86770,0xfa9e44,0xc13157,0xebb8da]));
      const length=radius*(kind===3?6+3*vary():2+vary()*.77);
      const bark=C(0x514630);
      for(let i=0;i<8;i++){
        const t=i*2.4;
        const top=offset(soil,t,radius*1.53*r(),length*(.39+r()*.62));
        hard.twig(soil,top,.005,.002,bark,4);
        for(let j=0;j<3;j++) {
          const scale=radius*(1.83+2.14*r());
          spray(top,scale,scale,t+2*j,.38+1.39*r(),green);
        }
        if(kind===3) {
          const m=top.clone().lerp(soil,.35);
          spray(m,radius*3,radius*3,t+1,.81,green,false,vary);
          spray(m,radius*2,radius*2,t+3,1.17,green,false,vary);
        }
        if(kind===2) {
          const tip=add(top,up,radius*1.04);
          hard.twig(top,tip,.004,.0015,green,3);
          for(let j=0;j<5;j++){
            const p=offset(tip,j*2.4,radius*.23,.026*r());
            flower(p,t+j,radius*(.129+.173*r()),tint);
          }
        }
      }
    }
  }
  for(const {g,side,i,width,z} of ctx.lots) {
    shadows=new Geometry(); cards=new Geometry(); hard=new Geometry(); soft=new Geometry();
    const left=side<0;
    const plan=left?['b','s','b','','p','b','','b']:['p','','p','b','','p','b','s'];
    const shape=plan[i%plan.length];
    if(shape){
      const h=shape==='b'?6.6+r()*2.3:shape==='s'?3.7:5.1+r()*2.1;
      tree(V(-width*.406,.06,-.76),h,h*(shape==='p'?.27:.31),shape==='p');
    }
    if(i%3!==(left?0:2)) {
      const dy=1.35+r()*.55;
      for(let j=0;j<27;j++) {
        const x=width*(-.46+.45*r());
        const p=V(x,dy-.46+r()*.5,-.37);
        hard.twig(V(x,.08,-.43),p,.025,.009,C(0x594232),4);
        const tint=C(choose(treeGreen),.65+.6*r());
        for(let m=0;m<5;m++){
          spray(p,.60,.60,m*2.4,.56+1.17*r(),tint);
        }
      }
    }
    const poles=left?[12.5,-5,-21,-41,-53]:[3,-13,-32,-46,18];
    function free(x){
      const worldZ=z+x*side;
      return !poles.some(v=>Math.abs(v-worldZ)<.48) && (left || worldZ<-.83 || worldZ>1.64);
    }
    if(i%5!==(left?4:1)){
      let x=-.45*width+r()*.44;
      const n=4+Math.floor(r()*5);
      const extras=[];
      for(let k=0;k<n && x<.19*width-1.2;k++){
        if(free(x)){
          const depth=.178+r()*.044+vary()**3*.12;
          planter(x,depth,Math.floor(r()*4));
          if(depth<.232 && vary()<.39 && free(x+.19))extras.push(x+.19);
        }
        x+=.365+r()*.235;
      }
      // Smaller offerings tucked among full-sized pots and by the gate.
      // Their own seed keeps the rest of the garden stable when arranging them.
      const old=r;
      r=ctx.rng(9711+183*i+side*3845);
      for(const px of extras)planter(px,.425,choose([0,1,2,2]),.54);
      const gate=.45*width;
      if(free(gate)&&i%3!==(left?0:1))planter(gate,.28,choose([2,3,3]),1.19);
      if(left&&i===1&&free(-.087*width))planter(-.087*width,.238,2,1.12);
      r=old;
    }
    shadows.finish(g,shadow,'Garden • contact');
    hard.finish(g,solid,'Garden • branches & ceramic');
    soft.finish(g,petals,'Garden • lilies & blooms');
    cards.finish(g,tiled,'Garden • leaf sprays');
  }

  // Two broken, wooded skylines behind the neighbourhood. Keep the central
  // trough open for the sunset. At these distances individual branches are
  // below pixel scale and intersecting sprays are enough to soften the ridge.
  const hills=new Geometry();
  cards=new Geometry();
  for(const sign of [-1,1]){
    const end=sign<0?-55:20;
    const x0=ctx.center(end);
    const phi=sign<0?1.1:2.7;
    for(let i=0;i<2;i++){
      const tint=C(i?0x9c8ba5:0x536377);
      const base=hills.p.length/3;
      for(let j=0;j<=280;j++){
        const x=(j-140)*.41;
        const wave=2.3*Math.sin(.091*x+phi+i)+1.18*Math.sin(.218*x+i+2*phi)+.32*Math.sin(.68*x)+.47*r();
        const h=5.4+i*5.5+wave+.12*Math.min(25,Math.abs(x));
        const z=end+sign*(28+i*24+2.6*Math.sin(.11*x));
        hills.v(V(x+x0,-15,z),up,tint,1.15);
        hills.v(V(x+x0,h,z),up,tint,.79);
        const q=base+2*j;
        if(j)hills.quad(q-2,q-1,q+1,q);
      }
    }
    for(const side of [-1,1]){
      for(let i=0;i<10;i++){
        const x=x0+side*(4.7+r()*11);
        const z=end+sign*(9+r()*5);
        const h=5.7+r()*6;
        const tint=C(choose(treeGreen),.53+.38*r());
        for(let j=0;j<34;j++){
          const t=r();
          const p=offset(V(x,0,z),j*2.4,r()*(2.2-1.4*t),h*(.34+.66*t));
          spray(p,2.45,2.37,r()*2.8,.06+r()*.84,tint);
        }
      }
    }
  }
  cards.finish(ctx.scene,tiled,'Distant canopy');
  hills.finish(ctx.scene,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),'Hills beyond the town');
}
