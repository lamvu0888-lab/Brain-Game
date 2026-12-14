import * as THREE from 'three';

// Tiled value noise. Build once, with no network requests or assets on disk.
function octave(n, cells, random) {
  const grid = new Float32Array(cells*cells);
  for (let i=0;i<grid.length;i++) grid[i]=random()-.5;
  const plane=new Float32Array(n*n);
  for(let j=0;j<n;j++) {
    const y=j*cells/n, y0=Math.floor(y)*cells,y1=(y0+cells)%grid.length;
    let b=y%1; b=b*b*(3-2*b);
    for(let i=0;i<n;i++) {
      const x=i*cells/n, x0=Math.floor(x),x1=(x0+1)%cells;
      let a=x%1; a=a*a*(3-2*a);
      plane[j*n+i]=(1-b)*(grid[y0+x0]*(1-a)+grid[y0+x1]*a)+b*(grid[y1+x0]*(1-a)+grid[y1+x1]*a);
    }
  }
  return plane;
}

function texture(map,srgb=false,aniso=4) {
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.anisotropy=aniso;
  if(srgb)map.colorSpace=THREE.SRGBColorSpace;
  map.needsUpdate=true;
  return map;
}

function aggregate(random) {
  const n=1024, height=new Float32Array(n*n), bytes=new Uint8ClampedArray(n*n*4);
  const chips=octave(n,416,random), medium=octave(n,177,random), coarse=octave(n,42,random);
  for(let i=0;i<height.length;i++) {
    const pebble=chips[i]*.72+medium[i]*.31+(random()-.5)*.35;
    height[i]=Math.tanh(pebble*4.7)+.34*coarse[i];
    bytes[i*4+2]=116+pebble*182+coarse[i]*36+(random()-.5)*78;
    bytes[i*4+3]=124+chips[i]*119+coarse[i]*95+medium[i]*67;
  }
  for(let i=0;i<height.length;i++) {
    bytes[i*4  ]=127.5+77*(height[(i+n-1)%n+i-i%n]-height[(i+1)%n+i-i%n]);
    bytes[i*4+1]=127.5+77*(height[(i+n*n-n)%(n*n)]-height[(i+n)%(n*n)]);
  }
  return texture(new THREE.DataTexture(new Uint8Array(bytes.buffer),n,n),false,8);
}

function weather(random) {
  const n=512, bytes=new Uint8ClampedArray(n*n*4);
  for(let c=0;c<4;c++) {
    const channel=new Float32Array(n*n);
    for(let [cells,w] of [[6,.50],[13,.26],[29,.16],[64,.094],[139,.062],[320,.048]]) {
      const data=octave(n,cells,random);
      for(let i=0;i<data.length;i++)channel[i]+=w*data[i];
    }
    for(let i=0;i<channel.length;i++)bytes[4*i+c]=127.5+channel[i]*359;
  }
  return texture(new THREE.DataTexture(new Uint8Array(bytes.buffer),n,n));
}

function canvas(w,h=w) {
  const image=document.createElement('canvas');
  image.width=w; image.height=h;
  return image.getContext('2d');
}

// Red carries crack occlusion, green the bitumen patch mask.
// Coordinates are in road metres. One highly asymmetric tile covers 38 metres.
function patches(random) {
  const c=canvas(512,4096);
  c.scale(512/3.8,4096/38);
  c.fillStyle='#ff0000'; c.fillRect(0,0,3.8,38);
  c.lineJoin='round'; c.lineCap='round';
  function stroke(color,width) {c.strokeStyle=color; c.lineWidth=width; c.stroke();}
  function crack(x,y,angle,len,width,branch=true) {
    const line=new Path2D(); line.moveTo(x,y);
    for(let t=0;t<len;) {
      let a=angle+(random()-.5)*1.37; angle+=(random()-.5)*.54;
      let step=.012+random()*.063;
      x+=Math.cos(a)*step; y+=Math.sin(a)*step; t+=step;
      line.lineTo(x,y);
      if(branch && random()<.056)crack(x,y,a+(random()>.5?1:-1),len*.36*random(),width*.7,false);
    }
    c.strokeStyle='rgba(25,0,0,.18)'; c.lineWidth=width*3.9; c.stroke(line);
    c.strokeStyle='rgba(9,0,0,.86)'; c.lineWidth=width; c.stroke(line);
  }
  for(let i=0;i<11;i++) {
    let x=random()*3.6-.5, y=.35+i*3.4+random()*1.1;
    c.beginPath(); c.rect(x,y,.55+random()*1.45,.38+random()*1.8);
    c.fillStyle='rgb(224,211,0)';c.fill();
    stroke('rgb(182,115,0)',.043);
    stroke('rgb(84,78,0)',.009);
  }
  for(let i=0;i<51;i++)crack(random()*3.8,random()*38,random()*6.28,.28+random()*1.7,.003+random()*.01);
  for(let x of [.028,3.77]) {
    for(let i=0;i<38;i++)crack(x,i,1.57,1.2,.014,false);
  }
  let map=texture(new THREE.CanvasTexture(c.canvas));
  map.flipY=false;
  return map;
}

function asphaltMaterial(ctx,random) {
  const mat=new THREE.MeshStandardMaterial({color:0x494746,roughness:.64,metalness:0,envMapIntensity:.19});
  const mirror=ctx.mirror;
  const controls=ctx.asphalt={brightness:{value:1},reflection:{value:1},streaks:{value:1},dampness:{value:.042}};
  const uniforms={
    roadGlass:mirror.map, roadProjection:mirror.matrix, roadTime:mirror.time,
    roadStone:{value:aggregate(random)}, roadPools:{value:weather(random)}, roadDamage:{value:patches(random)},
    roadGain:controls.brightness, roadSpec:controls.reflection,
    roadStreaks:controls.streaks, roadDamp:controls.dampness
  };
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    // Collect only after the houses and utilities exist. No readback or
    // per-frame light allocation. Six fixed lamps plus the car headlights.
    const emitters=[...(ctx.lamps||[]),...(ctx.headlights||[])].slice(0,8);
    shader.uniforms.roadCount={value:emitters.length};
    while(emitters.length<8)emitters.push(new THREE.Vector3());
    shader.uniforms.roadLights={value:emitters};
    shader.vertexShader='varying vec3 roadPos; varying vec2 roadLocal;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`#include <begin_vertex>
        roadPos=(modelMatrix*vec4(position,1.)).xyz;
        roadLocal=uv;
      `
    );
    shader.fragmentShader=`
      varying vec3 roadPos;
      varying vec2 roadLocal;
      uniform float roadTime,roadGain,roadSpec,roadStreaks,roadDamp;
      uniform int roadCount;
      uniform vec3 roadLights[8];
      uniform sampler2D roadGlass,roadStone,roadPools,roadDamage;
      uniform mat4 roadProjection;

      // Sparse subpixel bulbs easily disappear from a half-resolution reflector.
      // Reconstruct their broad, anisotropic specular tails in world space.
      vec3 lampTrails(vec2 p,vec2 bumps) {
        vec3 energy=vec3(0.);
        vec2 offset=p-cameraPosition.xz;
        for(int i=0;i<8;i++) {
          if(i>=roadCount)break;
          vec3 bulb=roadLights[i];
          vec2 axis=bulb.xz-cameraPosition.xz;
          float d=max(length(axis),.01);
          if(d>39. || d<1.)continue;
          axis/=d;
          float along=dot(offset,axis);
          if(along<.2 || along>d)continue;
          float across=dot(offset,vec2(-axis.y,axis.x));
          float hit=d*cameraPosition.y/(cameraPosition.y+bulb.y);
          float spread=.032+.017*along;
          vec2 delta=vec2(across/spread,(along-hit)/(.26+(bulb.y < 1. ? .296 : .45)*hit))+bumps*vec2(1.17,.62);
          float q=dot(delta,delta);
          float irradiance=1./(1.+q*(1.8+.94*q));
          bool headlight=bulb.y<1.;
          vec3 tint=headlight ? vec3(1.08,.69,.39) : vec3(.58,.224,.055);
          float visibility=smoothstep(1.,4.,d)*(1.-smoothstep(18.,39.,d));
          if(headlight)visibility*=smoothstep(.1,.65,axis.y*-1.);
          energy+=tint*visibility*irradiance;
        }
        return energy;
      }

      // Transient drops from eaves land at irregular offsets in pools of standing water.
      vec2 ringWave(vec2 p){
        vec2 id=floor(p);
        vec3 a=fract(vec3(id.xyx)*vec3(.1031,.1030,.0973));
        a+=dot(a,a.yzx+33.33);
        vec2 seed=fract((a.xx+a.yz)*a.zy);
        vec2 v=fract(p)-(.22+.56*seed);
        float r=length(v),age=fract(roadTime*.435+seed.y*7.81);
        float dr=r-age*.41;
        float wave=sin(dr*218.)*(1.-smoothstep(.006,.055,abs(dr)));
        return v/(r+.002)*wave*(1.-smoothstep(.03,.50,age))*smoothstep(.0,.054,age);
      }

      // Use a separate footprint for wet aggregate and standing water. Stratified
      // offsets give raked point lights a longer reflection along the view axis.
      vec3 roadReflect(vec2 uv,vec2 d,float radius,float seed) {
        vec3 col=texture2D(roadGlass,uv+d).rgb*.34;
        for (int i=0;i<6;i++) {
          float fi=float(i)+seed;
          vec2 offset=vec2(.17*sin(fi*13.97),fi/3.-1.);
          col+=.11*texture2D(roadGlass,uv+d+radius*offset).rgb;
        }
        return col;
      }
    `+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        vec2 p=roadPos.xz;
        float x=abs(roadLocal.x);
        float eye=length(vViewPosition);
        float closeMix=1.-smoothstep(5.,16.,eye);
        vec4 stone=texture2D(roadStone,p/3.12);
        vec4 medium=texture2D(roadPools,p/1.33);
        vec4 pools=texture2D(roadPools,p/9.74+.024*medium.rg);
        vec4 detail=texture2D(roadPools,p/.46);
        vec2 patchUV=(roadLocal+vec2(1.9,0.)+.012*(medium.xy-.5))/vec2(3.8,38.);
        vec2 tar=texture2D(roadDamage,patchUV).rg;
        float runoff=smoothstep(1.44,1.89,x);
        float rut=1.-smoothstep(.08,.38,abs(x-.78));
        float depth=pools.r*.77+pools.a*.23+.28*(medium.g-.5)+.10*(detail.b-.5);
        depth+=.075*rut+.085*runoff+.044*tar.g;
        float wet=smoothstep(.315,.636,depth+roadDamp+.114*(stone.a-.5));
        float water=smoothstep(.595,.655,depth+.032*(stone.a-.5));
        float dirt=smoothstep(1.77,1.9,x);
        float ao=mix(.22,1.,tar.r)*(1.-.36*runoff-.43*dirt);
        float gravel=(stone.b*1.24+.43)*(.72+.52*medium.a)*(.90+.24*detail.a);
        float undertone=.80+.32*pools.b+.17*(pools.g-.5);
        diffuseColor.rgb*=mix(gravel,.82,water)*undertone*mix(1.25,.40,wet)*ao;
        diffuseColor.rgb*=mix(vec3(1.),vec3(.65,.66,.71),tar.g);
        roughnessFactor=clamp(.86-.45*wet-.20*water+.14*(stone.a-.5),.19,.91);
      `)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 grain=stone.xy*2.-1.;
        vec2 hill=(medium.rb-.5)*.55+(detail.rg-.5)*.64+(pools.gb-.5)*.36;
        vec2 drip=ringWave(p*1.18+vec2(.37,.68))*water*closeMix;
        vec2 slope=(.26*grain+.115*hill)*(1.-.967*water)+drip*.071;
        normal=normalize(normal + mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
      `)
      .replace('#include <opaque_fragment>',`
        vec4 q=roadProjection*vec4(roadPos,1.);
        vec2 reflected=q.xy/q.w;
        vec3 dir=normalize(cameraPosition-roadPos);
        float fresnel=.081+.86*pow(1.-clamp(dir.y,0.,1.),3.9);
        float smear=mix(.080,.029,wet)*(1.-.923*water);
        vec2 slopeView=(mat3(viewMatrix)*vec3(slope.x,0.,slope.y)).xy;
        vec2 distortion=vec2(.058,.159)*slopeView+vec2(.021,.031)*hill*(1.-.924*water);
        distortion.y+=.008*drip.y+.035*slope.y;
        float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        vec3 refl=roadReflect(reflected,distortion,smear,jitter);
        float reflectionWeight=(.030+.412*wet+.365*water)*fresnel;
        reflectionWeight*=mix(.047,1.,tar.r)*(1.-.72*dirt);
        outgoingLight=roadGain*(totalDiffuse+.67*reflectedLight.directSpecular+.34*reflectedLight.indirectSpecular+totalEmissiveRadiance)+refl*reflectionWeight*roadSpec;
        vec2 bumps=vec2(grain.x,grain.y)*.43+hill+vec2(detail.rb-.5)*.38;
        float sparkle=mix(.16,1.,wet)*(.30+1.53*stone.a+1.53*(detail.b-.5));
        vec3 trails=lampTrails(p,bumps)*roadStreaks*roadSpec;
        outgoingLight+=trails*ao*max(sparkle,.0)*(1.-.40*water);
        #include <opaque_fragment>
      `);
  };
  mat.customProgramCacheKey=()=> 'after-rain-asphalt-v1';
  return mat;
}

function concreteMap(random) {
  const n=512, bytes=new Uint8ClampedArray(n*n*4);
  const macro=octave(n,7,random),sand=octave(n,168,random), moss=octave(n,34,random);
  for(let i=0;i<macro.length;i++) {
    const stain=Math.max(0,macro[i]*.8+moss[i]*.35-.07);
    const value=163+macro[i]*33+moss[i]*48+sand[i]*56+52*(random()-.5);
    bytes[i*4]=value-stain*159;
    bytes[i*4+1]=value-stain*110;
    bytes[i*4+2]=value-5-stain*198;
    bytes[i*4+3]=255;
  }
  return texture(new THREE.DataTexture(new Uint8Array(bytes.buffer),n,n),true);
}

function surfaces(ctx,random) {
  const rubble=concreteMap(random);
  const concrete=new THREE.MeshStandardMaterial({map:rubble,bumpMap:rubble,bumpScale:.008,vertexColors:true,roughness:.83});
  const galvanized=new THREE.MeshStandardMaterial({color:0x777b80,vertexColors:true,metalness:.63,roughness:.31});
  const piles=new Map();
  const at=(x,y,z)=>[ctx.center(z)+x,y,z];
  function quad(mat,a,b,c,d,gain) {
    let arrays=piles.get(mat);
    if(!arrays)piles.set(mat,arrays={xyz:[],color:[],uv:[],index:[]});
    const start=arrays.xyz.length/3;
    for(let v of [a,b,c,d]) {
      arrays.xyz.push(...v);
      arrays.uv.push(v[0]/1.21+v[1],v[2]/1.21+v[1]);
      arrays.color.push(gain,gain,gain);
    }
    arrays.index.push(start,start+1,start+2,start,start+2,start+3);
  }
  function solid(side,from,to,z0,z1,bottom,top,gain,mat=concrete) {
    const x0=side>0?from:-to,x1=side>0?to:-from;
    let a=at(x0,top,z0),b=at(x0,top,z1),c=at(x1,top,z1),d=at(x1,top,z0);
    let e=at(x0,bottom,z0),f=at(x0,bottom,z1),g=at(x1,bottom,z1),h=at(x1,bottom,z0);
    quad(mat,a,b,c,d,gain);
    quad(mat,e,f,b,a,gain*.55); quad(mat,g,h,d,c,gain*.55);
    quad(mat,f,g,c,b,gain*.54); quad(mat,h,e,a,d,gain*.54);
  }

  for(let side of [-1,1])for(let i=0;i<127;i++) {
    const z0=-55+i*.6,z1=z0+.6;
    // U-shaped concrete trough, recessed bed and narrow shoulder against the homes.
    solid(side,1.888,1.939,z0,z1,-.12,.038,.52);
    solid(side,2.19,2.239,z0,z1,-.12,.044,.52);
    solid(side,1.908,2.222,z0,z1,-.14,-.099,.038);
    solid(side,2.231,2.907,z0,z1,-.03,.035,.17);
    solid(side,2.243,2.9,z0+.002,z1-.002,.033,.045,.44+.29*random());

    if((i+(side+1)*2)%9<2 || random()<.045) {
      for(let j=0;j<18;j++) {
        let z=z0+.009+j*.0326;
        solid(side,1.942,2.187,z,z+.011,.017,.043,.94,galvanized);
      }
      for(let x of [1.943,2.058,2.174])solid(side,x,x+.012,z0+.006,z1-.006,.003,.044,.71,galvanized);
    } else {
      // A pair of real inset lifting slots is split between neighbouring covers.
      const v=.49+.31*random();
      const cut1=2.001,cut2=2.12;
      solid(side,1.941,cut1,z0+.004,z1-.004,.003,.043,v);
      solid(side,cut2,2.187,z0+.004,z1-.004,.003,.043,v);
      solid(side,cut1,cut2,z0+.022,z1-.022,.003,.043,v);
    }
  }
  for(let [mat,obj] of piles) {
    const geo=new THREE.BufferGeometry();
    for(let [name,stride,data] of [['position',3,obj.xyz],['uv',2,obj.uv],['color',3,obj.color]])
      geo.setAttribute(name,new THREE.Float32BufferAttribute(data,stride));
    geo.setIndex(obj.index);
    geo.computeVertexNormals();
    let mesh=new THREE.Mesh(geo,mat);
    mesh.receiveShadow=true;
    mesh.name='Side drains and concrete aprons';
    ctx.scene.add(mesh);
  }
}

// Raised concentric cast-iron patterns and a smaller city flower emblem.
function manholes(ctx) {
  const c=canvas(512); c.translate(256,256);
  c.fillStyle='#292a29'; c.fillRect(-256,-256,512,512);
  function ring(r,w,col='#808280') {
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();
    c.arc(0,0,r,0,Math.PI*2);c.stroke();
  }
  ring(248,9);ring(229,11);ring(211,3); ring(76,5); ring(65,3);
  c.fillStyle='#858681';
  for(let r=90;r<209;r+=22) {
    let steps=Math.round(r*.221);
    c.rotate(.05);
    for(let i=0;i<steps;i++) {
      c.rotate(Math.PI*2/steps); c.save();
      c.translate(0,r); c.rotate(.53);
      c.fillRect(-8,-5,17,11); c.restore();
    }
  }
  for(let i=0;i<8;i++) {
    c.rotate(Math.PI/4);
    c.beginPath(); c.ellipse(0,34,9,20,0,0,7); c.fill();
  }
  ring(10,5);
  for(let i=0;i<2;i++) {
    c.rotate(Math.PI);
    c.fillStyle='#151915'; c.fillRect(-28,172,56,24);
    c.fillStyle='#959690'; c.fillRect(-28,182,56,6);
  }
  let map=texture(new THREE.CanvasTexture(c.canvas),true,8);
  const lid=new THREE.MeshStandardMaterial({map,roughness:.33,bumpMap:map,bumpScale:.018,metalness:.71});
  const lip=new THREE.MeshStandardMaterial({color:0x373b3a,roughness:.55});
  const face=new THREE.CircleGeometry(1,56);
  for(let [x,z,r] of [[-.77,1.21,.325],[1.38,-8,.143],[.57,-16.8,.32],[-1.16,-25,.14],[-.64,-32,.32],[1.15,-44,.14],[.36,15,.32]]) {
    for(let mat of [lip,lid]) {
      const mesh=new THREE.Mesh(face,mat);
      mesh.rotation.x=-Math.PI/2;
      mesh.position.set(ctx.center(z)+x,mat===lip ? .003 : .006,z);
      mesh.scale.setScalar(r*(mat===lip?1.06:1));
      mesh.receiveShadow=true;
      ctx.scene.add(mesh);
    }
  }
}

function leaves(ctx,random) {
  const geo=new THREE.BufferGeometry(), pos=[], color=[];
  const palette=[0x73582a,0x94752e,0x7b733b,0x454936,0x9f4628,0x736631,0x746a3a,0xb58144].map(c=>new THREE.Color(c));
  function tri(a,b,c,col,v) {
    pos.push(...a,...b,...c);
    for(let i=0;i<3;i++)color.push(col.r*v,col.g*v,col.b*v);
  }
  for(let j=0;j<200;j++) {
    const z0=-53+73*random(),side=random()>.5?1:-1;
    let count=1+Math.floor(random()**3*17);
    for(let i=0;i<count;i++) {
      const z=z0+random()*.8,x=ctx.center(z)+side*(1.83-random()**3*(count>6 ? .47 : 1.75));
      const c=palette[Math.floor(random()*palette.length)],a=6.28*random();
      const dx=Math.sin(a),dz=Math.cos(a),l=.026+.084*random(),w=l*(.12+.14*random());
      const middle=[x,.003,z];
      const stem=[x-.43*dx*l,.005,z-.43*dz*l], tip=[x+.55*dx*l,.004+random()*.011,z+.55*dz*l];
      const left=[x-dz*w,.001+.01*random(),z+dx*w],right=[x+dz*w,.001+.01*random(),z-dx*w];
      tri(stem,left,middle,c,.76); tri(left,tip,middle,c,.79);
      tri(right,stem,middle,c,.98); tri(tip,right,middle,c,1.1);
    }
    for(let b=0;b<10;b++) {
      let x=ctx.center(z0)+side*2.238,z=z0+random()*.15;
      let c=new THREE.Color(0x425127);
      tri([x-.005,.039,z-.01],[x+.005,.039,z+.01],[x+(random()-.5)*.22,.062+.13*random(),z+(random()-.5)*.15],c,.68+random());
    }
  }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
  geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.46}));
  mesh.name='Leaf litter and weeds';
  mesh.receiveShadow=true;
  ctx.scene.add(mesh);
}

export function road(ctx) {
  const random=ctx.rng(942551);
  const geo=new THREE.PlaneGeometry(3.80,76,18,304).rotateX(-Math.PI/2);
  const {position,uv}=geo.attributes;
  for(let i=0;i<position.count;i++) {
    let x=position.getX(i),z=position.getZ(i)-17;
    position.setXYZ(i,ctx.center(z)+x,0,z);
    uv.setXY(i,x,z);
  }
  let mesh=new THREE.Mesh(geo,asphaltMaterial(ctx,random));
  mesh.name='Asphalt, rainwater and planar reflections';
  mesh.layers.set(1);
  mesh.receiveShadow=true;
  ctx.scene.add(mesh);
  surfaces(ctx,random);
  manholes(ctx);
  leaves(ctx,random);
  return mesh;
}
