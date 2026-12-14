// Local utility network, road furniture and parked vehicles. Dimensions in metres.
import * as THREE from 'three';

export function props(ctx) {
  const {scene, center, lamps} = ctx, random = ctx.rng(21975);
  const V = THREE.Vector3, PI = Math.PI, TAU = 2*PI, Y = new V(0,1,0);
  const boxUnit = new THREE.BoxGeometry(), orb = new THREE.SphereGeometry(1,12,8);
  const mat = (color,metalness=.04,roughness=.66,options={}) =>
    new THREE.MeshStandardMaterial({color, metalness, roughness, ...options});
  const lampGlass = (color, intensity) => new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(intensity)});
  const steel=mat(0x747673,.55,.42), aluminum=mat(0xadb5b1,.66,.32), iron=mat(0x323733,.4,.48),
    cable=mat(0x191b21,0,.65), rubber=mat(0x16171a), insulator=mat(0xadb8ad,.05,.26),
    gray=mat(0x656967,.32,.55), amber=mat(0xd89132,.03,.4), dark=mat(0x262625),
    reflector=mat(0xc33b20,.22,.32), cream=mat(0xe1ded3,.13,.37), bridge=mat(0x615342,.38,.52);
  function group(parent,x,y,z,ry=0){
    const g=new THREE.Group(); parent.add(g); g.position.set(x,y,z); g.rotation.y=ry; return g;
  }
  function add(parent,geo,m,x=0,y=0,z=0){
    const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); parent.add(o); return o;
  }
  function box(p,m,x,y,z,w,h,d){
    const ob=add(p,boxUnit,m,x,y,z); ob.scale.set(w,h,d); return ob;
  }
  function oval(p,m,x,y,z,a,b,c){
    const ob=add(p,orb,m,x,y,z); ob.scale.set(a,b,c); return ob;
  }
  const cylGeos = new Map();
  function cyl(p,m,x,y,z,r,h,N=10,ratio=1,open=false){
    const key=N+'_'+ratio+'_'+open;
    if(!cylGeos.has(key)) cylGeos.set(key,new THREE.CylinderGeometry(ratio,1,1,N,1,open));
    const ob=add(p,cylGeos.get(key),m,x,y,z); ob.scale.set(r,h,r); return ob;
  }
  function rod(p,m,start,end,r,n=6){
    const a=new V(...start), b=new V(...end), d=b.clone().sub(a), c=a.add(b).multiplyScalar(.5);
    const ob=cyl(p,m,c.x,c.y,c.z,r,d.length(),n,1,true);
    ob.quaternion.setFromUnitVectors(Y,d.normalize()); return ob;
  }
  function tube(p,m,points,r,n=12,segments=5){
    const curve = new THREE.CatmullRomCurve3(points.map(a=>new V(...a)));
    return add(p,new THREE.TubeGeometry(curve,n,r,segments,false),m);
  }
  function paint(w,h,draw){
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    draw(c.getContext('2d'),w,h);
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4;
    return t;
  }
  function sign(g,x,y,z,w,h,map){
    const card=mat(0xffffff,.02,.48,{map});
    return add(g,new THREE.PlaneGeometry(w,h),card,x,y,z);
  }
  function lettering(c,txt,size,x,y,color='#f6f4df',weight=700){
    c.fillStyle=color; c.textAlign='center'; c.textBaseline='middle';
    c.font=weight+' '+size+'px "Noto Sans CJK JP", "Hiragino Kaku Gothic Pro", sans-serif';
    c.fillText(txt,x,y);
  }
  // Aggregates and water marks on spun-concrete shafts.
  const stoneTexture=paint(256,2048,(c,w,h)=>{
    c.fillStyle='#96968e'; c.fillRect(0,0,w,h);
    for(let i=0;i<500;i++){
      c.fillStyle=random()<.5?'rgba(225,224,220,.052)':'rgba(69,65,49,.044)';
      c.fillRect(random()*w,random()*h,random()*10,random()*420);
    }
    for(let i=0;i<42000;i++){
      c.fillStyle=random()<.35?'rgba(225,224,215,.17)':'rgba(39,41,38,.18)';
      c.fillRect(random()*w,random()*h,random()*2.2,random()*2.0);
    }
    const l=c.createLinearGradient(0,h-300,0,h);
    l.addColorStop(0,'rgba(40,39,33,0)'); l.addColorStop(1,'rgba(40,39,33,.58)');
    c.fillStyle=l; c.fillRect(0,0,w,h);
  });
  const concrete=mat(0xe0dcd5,0,.9,{map:stoneTexture});
  const stripes=mat(0xffffff,.12,.47,{map:paint(512,512,(c,w,h)=>{
    c.fillStyle='#222324'; c.fillRect(0,0,w,h);
    c.fillStyle='#db9c2e'; c.rotate(.54);
    for(let i=-3;i<6;i++)c.fillRect(-400,i*135,1400,62);
    for(let i=0;i<11000;i++){
      c.fillStyle=random()<.38?'rgba(245,221,182,.23)':'rgba(49,47,37,.26)';
      c.fillRect(random()*760,random()*800-240,random()*4,random()*3);
    }
  })});
  const sodium=lampGlass(0xffd091,5.25), warm=lampGlass(0xffad4d,2.85);
  function streetlamp(g){
    // Curved arm, cast enamel shade, heat fins and prismatic diffuser.
    cyl(g,steel,0,4.61,0,.157,.105); cyl(g,steel,0,4.25,0,.155,.065);
    rod(g,iron,[.11,4.25,0],[.63,4.685,0],.015);
    tube(g,steel,[[.07,4.6,0],[.4,4.65,0],[.87,4.704,0],[1.02,4.66,0],[1.045,4.55,0]],.032);
    tube(g,cable,[[0,5.61,.105],[.19,4.55,.073],[.64,4.64,.015],[1.04,4.545,.02]],.012);
    cyl(g,iron,1.045,4.53,0,.093,.13,10,.78);
    cyl(g,gray,1.045,4.445,0,.285,.136,20,.34);
    cyl(g,steel,1.045,4.383,0,.294,.03,20);
    cyl(g,cream,1.045,4.365,0,.273,.009,20);
    oval(g,sodium,1.045,4.359,0,.212,.092,.212);
    cyl(g,warm,1.045,4.354,0,.25,.009,20);
    // A halo sits below the light to keep the depth-tested sprite outside its housing.
    ctx.glow(g,1.045,4.244,0,0xffac5f,2.05,.62);
    ctx.glow(g,1.045,4.266,0,0xffd185,.83,.95);
    ctx.bounce(g,1.045,4.18,0,0xffb165,3.4,6.2);
    lamps.push(g.localToWorld(new V(1.045,4.20,0)));
  }
  function transformer(g,x,y,z){
    cyl(g,gray,x,y,z,.234,.774,14);
    for(const yy of [-.365,.34,.395]) cyl(g,iron,x,y+yy,z,.252,.047,14);
    cyl(g,steel,x,y+.426,z,.251,.022,14);
    for(const sx of [-1,1]){
      const a=x+sx*.108;
      cyl(g,insulator,a,y+.499,z,.035,.14,7);
      cyl(g,insulator,a,y+.526,z,.052,.025,7);
      tube(g,cable,[[a,y+.54,z],[a+.09*sx,y+.78,z],[.18,y+1,z*.65],[.03,y+1.18,.1]],.013,8,4);
    }
    box(g,iron,x,y,z+.234,.142,.127,.013);
    box(g,cream,x,y,z+.242,.107,.068,.005);
    for(let i=-2;i<=2;i++) box(g,steel,x+.234,y,z+i*.05,.086,.563,.022);
    for(const dy of [-.25,.25]) box(g,steel,x*.5,y+dy,z*.5,Math.abs(x)+.08,.072,.12);
  }
  function tag(g,side,number){
    const yellow=number%2===0;
    const y=yellow?1.91:2.11;
    const mount=group(g,0,y,0,side>0?.83-PI:.83);
    box(mount,aluminum,0,0,.151,.185,.60,.027);
    const t=paint(192,640,(c,w,h)=>{
      c.fillStyle=yellow?'#e7b933':'#17675c'; c.fillRect(0,0,w,h);
      c.strokeStyle=yellow?'#823929':'#f6f4df'; c.lineWidth=5; c.strokeRect(9,9,w-18,h-18);
      if(yellow){
        c.fillStyle='#af3523'; c.fillRect(8,8,w-16,120);
        lettering(c,'注意',67,96,60);
        [...'とびだし'].forEach((v,i)=>lettering(c,v,95,96,181+i*114,'#201f22'));
      } else {
        [...'青葉町'].forEach((v,i)=>lettering(c,v,104,96,77+i*123));
        lettering(c,'二丁目',49,96,430);
        c.fillStyle='#f6f4df';c.fillRect(18,488,156,129);
        lettering(c,String(8+number),98,96,541,'#165449');
      }
    });
    sign(mount,0,0,.166,.18,.592,t);
    for(const y of [-.23,.22]) cyl(mount,steel,0,y,0,.155,.018,12);
  }
  function speedSign(pole){
    const mount=group(pole,.335,2.77,0,.10);
    box(mount,steel,-.215,0,-.06,.46,.068,.052);
    cyl(mount,steel,0,0,-.025,.328,.044,36).rotation.x=PI/2;
    const disk=paint(256,256,(c,w,h)=>{
      c.fillStyle='#bd3029';c.fillRect(0,0,w,h);
      c.fillStyle='#f7f3e6';c.beginPath();c.arc(128,128,101,0,TAU);c.fill();
      lettering(c,'20',131,128,121,'#1e3a58',800);
    });
    add(mount,new THREE.CircleGeometry(.315,36),mat(0xffffff,.01,.42,{map:disk}),0,0,.0001);
  }
  // Double belts, conduits, service boxes, transformer cans and climbing bolts.
  function pole(side,z,i,lit){
    const x=center(z)+side*2.012, high=side===-1;
    const g=group(scene,x,.041,z,high?0:PI), h=high?9.90:7.52;
    cyl(g,concrete,0,h*.5,0,.161,h,14,.594);
    cyl(g,gray,0,.064,0,.187,.121,16,.915);
    cyl(g,iron,0,.635,0,.164,.96,16,1,true);
    cyl(g,stripes,0,.73,0,.165,.706,16,1,true);
    for(const y of [.23,1.125])cyl(g,steel,0,y,0,.166,.038,16);
    for(let n=0;n<12;n++){
      const yy=2.88+n*.526;
      if(yy>h-.327)break;
      const s=n%2?1:-1;
      rod(g,iron,[0,yy,s*.086],[0,yy,s*.272],.014);
      rod(g,steel,[0,yy-.015,s*.27],[0,yy+.025,s*.27],.022);
    }
    rod(g,gray,[0,.03,-.191],[0,5.99,-.16],.027,8);
    for(const y of [1.23,2.59,3.652,5.37,5.88,6.13,6.78,7.21,...(high?[8.792,9.28,9.734]:[])])
      cyl(g,iron,0,y,0,.172-y*.006,.046,10);
    if(high){
      // Transverse galvanized upper crossarm and down braces.
      box(g,steel,.24,9.284,0,2.16,.085,.103);
      for(const s of [-1,1]) rod(g,steel,[0,8.761,0],[s*.7,9.283,0],.023);
      for(const a of [-.727,.325,1.203]){
        cyl(g,iron,a,9.437,0,.022,.255,6);
        for(const y of [9.415,9.502,9.589])cyl(g,insulator,a,y,0,.061,.066,8,.59);
      }
      if(i%2===1||i===2)transformer(g,.435,7.81,.035);
      if(i===1||i===3)transformer(g,-.415,7.78,-.057);
      tube(g,cable,[[1.203,9.592,0],[1.22,9.068,0],[.477,8.982,-.12],[.07,8.396,-.10]],.015,10,4);
    }
    for(const y of [5.524,6.78]){
      box(g,steel,.167,y,0,.629,.057,.094);
      for (const a of [.208,.426])cyl(g,iron,a,y+.07,0,.049,.14,8);
    }
    box(g,gray,.197,5.914,.043,.226,.39,.34);
    box(g,iron,.316,5.914,.043,.027,.37,.321);
    for(const a of [.18,.235])tube(g,cable,[[a,5.88,.14],[a+.106,5.392,.218],[a+.167,5.148,.011],[a+.073,5.54,-.151]],.017,9,4);
    if(lit) streetlamp(g);
    if(i!==0) tag(g,side,i);
    if(i===2&&high) speedSign(g);
    return {x,z,side,at:(off,y,dx=0)=>[x-side*off,y+.041,z+dx]};
  }
  const L=[12.5,-5,-21,-41,-53].map((z,i)=>pole(-1,z,i,i<4));
  const R=[18,3,-13,-32,-46].map((z,i)=>pole(1,z,i,i===2||i===3));

  // Tension varies with conductor type. Twin telecom lines run together with
  // intermittent clamps; lower wires peel off toward each house's service head.
  function span(a,b,sag,r,sway=0,n=13){
    const point=t=>[
      a[0]+(b[0]-a[0])*t+4*t*(1-t)*sway,
      a[1]+(b[1]-a[1])*t-4*t*(1-t)*sag,
      a[2]+(b[2]-a[2])*t
    ];
    tube(scene,cable,[a,point(.25),point(.5),point(.75),b],r,n,4);
    return point;
  }
  // Connect every drop to a service bracket on the upper facade, avoiding the
  // narrow gaps between lots even where the street bends or the facade recedes.
  function terminal(side,z,channel=0){
    let lot=null;
    for(const item of ctx.lots||[]){
      if(item.side===side&&(!lot||Math.abs(item.z-z)<Math.abs(lot.z-z)))lot=item;
    }
    const wall=lot?.g.children.find(o=>o.isMesh&&o.position.y>3.9&&o.scale.y>2&&o.scale.x>4);
    if(!wall)return [center(z)+side*6.1,5.12+channel*.112,z];
    const s=(z-lot.z)*side>0?1:-1, p=lot.g;
    const x=s*(wall.scale.x*.5-.28), y=wall.position.y+wall.scale.y*.5-.613+channel*.118;
    const depth=wall.position.z+wall.scale.z*.5;
    box(p,iron,x,y,depth+.067,.092,.061,.201);
    cyl(p,insulator,x,y+.042,depth+.139,.034,.058,8);
    return p.localToWorld(new V(x,y+.068,depth+.139)).toArray();
  }
  for(const line of [L,R]){
    for(let i=1;i<line.length;i++){
      const p=line[i-1], q=line[i], dz=p.z-q.z;
      if(line===L){
        for(const a of [-.727,.325,1.203])span(p.at(a,9.608),q.at(a,9.608),.025*dz+random()*.116,.0145,-.076);
      }
      span(p.at(.208,6.878),q.at(.208,6.878),.033*dz,.015,.05);
      span(p.at(.426,6.876),q.at(.426,6.876),.025*dz,.012,.043);
      span(p.at(.229,5.617),q.at(.229,5.617),.034*dz,.022,.081);
      span(p.at(.432,5.596),q.at(.432,5.596),.023*dz,.015,.081);
      const main=span(p.at(.426,5.69),q.at(.426,5.69),.023*dz,.032,.081);
      for(let k=1;k<7;k++){
        const [x,y,z]=main(k/7);
        box(scene,iron,x,y-.049,z,.089,.176,.054);
        if(k===2||k===5){
          const signZ=z-.7+random()*2;
          span([x,y,z],terminal(p.side,signZ,-1),.373,.011,0,7);
        }
      }
    }
  }
  for(let i=0;i<5;i++){
    const p=L[i], q=R[i];
    span(p.at(.207,6.868),q.at(.207,6.868),.377,.015,-.08);
    span(p.at(.426,6.868),q.at(.426,6.868),.475,.013,.114);
    if(i===1||i===3)span(p.at(.431,5.61),R[i+1].at(.431,5.61),.427,.018,.032);
    for(const a of [p,q]){
      const zz=a.z-1.765-random()*2;
      span(a.at(.15,5.6),terminal(a.side,zz),.32,.016,.047,8);
      span(a.at(.19,5.71),terminal(a.side,zz,1),.42,.012,.047,8);
    }
  }

  let shadowMat;
  function shadow(g,x,y,z,w,d,opacity){
    if(!shadowMat){
    const texture = paint(64,64,c=>{
      const ramp=c.createRadialGradient(32,32,1,32,32,31);
      ramp.addColorStop(0,'#ffffff'); ramp.addColorStop(.52,'rgba(255,255,255,.88)'); ramp.addColorStop(1,'rgba(255,255,255,0)');
      c.fillStyle=ramp; c.fillRect(0,0,64,64);
    });
    shadowMat=new THREE.MeshBasicMaterial({map:texture,color:0x020307,transparent:true,depthWrite:false,opacity});
    }
    add(g,new THREE.PlaneGeometry(w,d),shadowMat,x,y,z).rotation.x=-PI/2;
  }
  // Sweep rounded cross-sections upward through each panel. Ring points run
  // clockwise from the right front corner when viewed from above.
  function panel(g,m,rings){
    const positions=[], uv=[], indices=[], count=20;
    for(let row=0;row<rings.length;row++){
      const [y,w,front,back,radius]=rings[row];
      for(let k=0;k<count;k++){
        const corner=Math.floor(k/5), a=corner*PI*.5+(k%5)*PI*.125;
        positions.push((corner===0||corner===3?w-radius:-w+radius)+radius*Math.cos(a),y,
          (corner<2?front-radius:back+radius)+radius*Math.sin(a));
        uv.push(k/count,row/(rings.length-1));
        const i=row*count+k, j=row*count+(k+1)%count;
        if(row>0) indices.push(i-count,i,j-count,j-count,i,j);
        if(row===rings.length-1&&k>0&&k<count-1)indices.push(row*count,j,i);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geo.setIndex(indices);
    geo.computeVertexNormals(); return add(g,geo,m);
  }
  function car(){
    const g=group(scene,center(-34)+.79,0,-34,Math.atan((center(-32)-center(-36))/4)-.10);
    g.name='Kei car';
    const paintwork=mat(0x608282,.33,.28), glass=mat(0x203148,.26,.13),
      chrome=mat(0xdfdfdc,.76,.16), lamp=lampGlass(0xfff3df,7.2), red=lampGlass(0xc4311e,1.23);
    shadow(g,0,.009,0,2.06,4.6,.78);
    box(g,rubber,0,.24,0,1.24,.17,2.98);
    panel(g,paintwork,[
      [.19,.611,1.57,-1.58,.18],[.22,.685,1.626,-1.62,.18],[.35,.697,1.649,-1.65,.184],
      [.51,.709,1.631,-1.627,.174],[.675,.697,1.612,-1.604,.177],[.783,.666,1.552,-1.587,.21],
      [.813,.646,1.414,-1.551,.233],[.881,.634,.873,-1.552,.144]
    ]);
    panel(g,glass,[[.875,.640,.916,-1.556,.127],[.922,.638,.87,-1.549,.139],
      [1.425,.565,.447,-1.412,.161],[1.509,.545,.321,-1.345,.166]]);
    panel(g,cream,[[1.455,.562,.407,-1.431,.176],[1.502,.584,.381,-1.419,.179],
      [1.554,.531,.312,-1.365,.174],[1.575,.442,.192,-1.286,.156]]);
    box(g,rubber,0,.359,1.646,.878,.168,.029);
    box(g,dark,0,.601,1.611,.668,.156,.043);
    for(const y of [.546,.586,.626,.666])box(g,chrome,0,y,1.638,.654,.012,.013);
    for(const y of [.289,.333,.378,.422])box(g,iron,0,y,1.663,.844,.009,.01);
    oval(g,chrome,0,.615,1.65,.049,.039,.011);
    box(g,chrome,0,.435,-1.65,1.137,.034,.019);
    box(g,dark,0,.664,-1.624,.217,.024,.022);
    box(g,red,0,1.451,-1.429,.262,.027,.029);
    box(g,rubber,0,.659,-1.624,.214,.017,.026);
    rod(g,iron,[.33,.923,-1.552],[-.27,.94,-1.544],.009);
    const license=paint(384,192,(c,w,h)=>{
      c.fillStyle='#f8c843'; c.fillRect(0,0,w,h);
      lettering(c,'多摩  580',51,192,42,'#212624');
      lettering(c,'ね 12-07',79,192,121,'#212624');
    });
    for(const s of [-1,1]){
      box(g,iron,0,.365,s*1.661,.353,.183,.032);
      const plate=sign(g,0,.365,s*1.68,.332,.168,license);
      if(s<0)plate.rotation.y=PI;
    }
    ctx.headlights=[];
    for(const s of [-1,1]){
      const headX=s*.476;
      for(const [m,r,z,len] of [[iron,.155,1.572,.126],[chrome,.143,1.633,.023],[lamp,.114,1.651,.02]]){
        cyl(g,m,headX,.608,z,r,len,24).rotation.x=PI/2;
      }
      oval(g,lamp,headX,.608,1.657,.109,.107,.033);
      oval(g,amber,s*.567,.38,1.639,.063,.033,.013);
      box(g,red,s*.593,.618,-1.562,.12,.288,.112);
      box(g,amber,s*.593,.659,-1.623,.111,.058,.009);
      ctx.glow(g,headX,.608,1.711,0xffdeb2,2.17,.56);
      ctx.glow(g,headX,.608,1.707,0xfff1df,.78,.91);
      ctx.bounce(g,headX,.55,1.94,0xffe6c1,1.62,4.5);
      ctx.headlights.push(g.localToWorld(new V(headX,.60,1.79)));
      // Windshield posts, chrome strips, seals, door cuts and mirrors.
      tube(g,paintwork,[[s*.604,.835,.891],[s*.586,1.169,.612],[s*.52,1.471,.361]],.037,8,8);
      tube(g,paintwork,[[s*.592,.853,-1.524],[s*.569,1.15,-1.47],[s*.5,1.493,-1.39]],.056,8,8);
      for(const z of [-1.126,-.222]) rod(g,iron,[s*.631,.881,z],[s*.551,1.482,z-.071],.025);
      box(g,chrome,s*.649,.882,-.329,.027,.022,2.149);
      for(const z of [-.811,.15]){
        box(g,iron,s*.687,.762,z,.03,.037,.157);
        box(g,chrome,s*.705,.765,z,.025,.024,.13);
      }
      for(const z of [-1.147,-.231,.759])tube(g,iron,[[s*.632,.884,z],[s*.704,.681,z],[s*.712,.438,z],[s*.692,.26,z]],.005,7,4);
      rod(g,iron,[s*.619,.903,.588],[s*.761,.97,.651],.021);
      oval(g,cream,s*.773,1.03,.649,.107,.064,.066);
      oval(g,chrome,s*.773,1.03,.611,.094,.052,.033);
      rod(g,rubber,[s*.044,.915,.901],[s*.453,.929,.89],.008);
      for(const z of [-1.051,1.02]){
        const y=.268;
        shadow(g,s*.632,.011,z,.44,.53,.78);
        const tire=group(g,s*.632,y,z);
        for(const [m,r,x,len] of [[rubber,.267,.018,.162],[iron,.174,.101,.013],[aluminum,.132,.115,.018],[chrome,.054,.132,.015]]){
          cyl(tire,m,s*x,0,0,r,len,28).rotation.z=PI/2;
        }
        const lip=add(tire,new THREE.TorusGeometry(.287,.021,6,21,PI),paintwork,s*.077,0,0);
        lip.rotation.y=PI/2;
        for(let k=0;k<9;k++){
          const a=k*TAU/9;
          rod(tire,chrome,[s*.127,.047*Math.cos(a),.047*Math.sin(a)],[s*.115,.165*Math.cos(a),.165*Math.sin(a)],.014);
        }
      }
    }
  }
  car();

  // Step-through city bike with a wire basket, mudguards, chaincase and rack.
  function cityBike(){
    const yaw=Math.atan((center(1.4)-center(-.6))*.5)+.012;
    const g=group(scene,center(.4)+2.084,.043,.4,yaw);
    g.name='Shopping bicycle';
    const enamel=mat(0x427675,.4,.26), saddle=mat(0x513223,.06,.44);
    for(const s of [-1,1]){
      const z=s*.533;
      const wheel=group(g,0,.326,z);
      for(const [m,r,t,n] of [[rubber,.305,.021,7],[cream,.291,.008,5],[aluminum,.281,.009,5]]){
        add(wheel,new THREE.TorusGeometry(r,t,n,40),m).rotation.y=PI/2;
      }
      cyl(wheel,steel,0,0,0,.031,.104,12).rotation.z=PI/2;
      for(let k=0;k<26;k++){
        const a=k*TAU/26;
        rod(wheel,aluminum,[k%2?.032:-.032,0,0],[0,.28*Math.sin(a),.28*Math.cos(a)],.0016,3);
      }
      const arc=[];
      for(let k=0;k<12;k++){
        const a=-.35+k*.28;
        arc.push([0,Math.sin(a)*.344,.344*Math.cos(a)*s]);
      }
      const guard=tube(wheel,aluminum,arc,.028,25,6);
      guard.scale.x=1.22;
      rod(wheel,steel,[-.045,0,0],[-.027,.015,.34*s],.005);
      rod(g,enamel,[s*.055,.324,.533],[s*.027,.714,.411],.014);
      rod(g,enamel,[s*.054,.324,-.533],[s*.013,.694,-.194],.009);
      rod(g,enamel,[s*.054,.324,-.533],[s*.018,.312,-.019],.011);
      rod(g,steel,[s*.061,.324,-.533],[s*.061,.728,-.677],.007);
      rod(g,aluminum,[s*.061,.728,-.797],[s*.061,.728,-.203],.009);
      // pedals, kickstand tube and grab rail
      rod(g,steel,[s*.062,.305,-.08],[s*.09,.305+s*.134,-.08],.012);
      box(g,dark,s*.129,.305+s*.134,-.08,.086,.018,.063);
      box(g,amber,s*.129,.305+s*.134,-.046,.06,.009,.003);
      rod(g,steel,[s*.045,.32,-.53],[s*.126,.004,-.434],.008);
    }
    rod(g,enamel,[0,.305,-.08],[0,.744,-.201],.017);
    rod(g,aluminum,[0,.72,-.195],[0,.843,-.225],.012);
    oval(g,saddle,0,.842,-.226,.102,.045,.139);
    oval(g,saddle,0,.836,-.096,.046,.028,.065);
    tube(g,enamel,[[0,.312,-.078],[0,.357,.119],[0,.463,.27],[0,.688,.419]],.023);
    tube(g,enamel,[[0,.504,-.134],[0,.483,.078],[0,.566,.245],[0,.747,.401]],.012);
    rod(g,enamel,[0,.675,.432],[0,.835,.379],.022);
    rod(g,aluminum,[0,.829,.38],[0,1.074,.332],.014);
    for(let i=0;i<5;i++)rod(g,steel,[-.066,.728,-.793+i*.117],[.066,.728,-.793+i*.117],.006);
    cyl(g,aluminum,.052,.305,-.08,.097,.022,20).rotation.z=PI/2;
    box(g,enamel,.067,.345,-.315,.026,.092,.465);
    oval(g,reflector,0,.484,-.846,.031,.037,.018);
    tube(g,aluminum,[[-.254,1.13,.205],[-.18,1.12,.345],[0,1.064,.349],[.18,1.12,.345],[.254,1.13,.205]],.014,12,8);
    for(const s of [-1,1]){
      rod(g,saddle,[s*.201,1.12,.313],[s*.257,1.131,.192],.02,8);
      tube(g,cable,[[s*.197,1.11,.308],[s*.153,.907,.304],[0,.806,.347],[s*.062,.668,.445]],.003,8,4);
      rod(g,iron,[s*.066,.326,.529],[s*.121,.793,.685],.006);
      rod(g,steel,[s*.132,.794,.44],[s*.132,.794,.706],.005);
      for(let j=0;j<8;j++) rod(g,iron,[s*.132,.794,.44+.038*j],[s*.174,1.006,.418+.044*j],.003);
      for(let j=0;j<8;j++) rod(g,iron,[-.133+.038*j,.794,.573+s*.133],[-.174+.05*j,1.006,.572+s*.154],.003);
    }
    for(let i=0;i<5;i++){
      const x=.133+i*.01,y=.794+i*.053,z=.133+i*.005;
      for(const s of [-1,1]){
        rod(g,iron,[s*x,y,.573-z],[s*x,y,.573+z],.005);
        rod(g,iron,[-x,y,.573+s*z],[x,y,.573+s*z],.005);
      }
    }
    box(g,bridge,0,.792,.573,.257,.009,.255);
    cyl(g,iron,0,.745,.671,.04,.081,12).rotation.x=PI/2;
    cyl(g,cream,0,.745,.713,.032,.006,12).rotation.x=PI/2;
  }
  cityBike();
}
