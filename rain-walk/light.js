import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Flatten static batches only. Geometry stays in world coordinates for light baking.
export function batch(scene) {
  scene.updateMatrixWorld(true);
  const sets=new Map();
  scene.traverse(o=>{
    if(!o.isMesh || o.isInstancedMesh || o.children.length || o.layers.mask!==1 ||
       Array.isArray(o.material) || o.material.isShaderMaterial || !o.visible || o.userData.dynamic) return;
    const geo=o.geometry, key=[o.material.id,o.renderOrder,!!geo.index,Object.keys(geo.attributes).sort().join('/')].join('/');
    if(!sets.has(key))sets.set(key,[]);
    sets.get(key).push(o);
  });
  for(const objects of sets.values()){
    if(objects.length<2)continue;
    const geos=objects.map(o=>{
      const g=o.geometry.clone().applyMatrix4(o.matrixWorld);
      if(o.matrixWorld.determinant()<0 && g.index){
        const a=g.index.array;
        for(let i=0;i<a.length;i+=3){const tmp=a[i]; a[i]=a[i+2]; a[i+2]=tmp}
      }
      return g;
    });
    const geo=mergeGeometries(geos);
    if(!geo)continue;
    const m=new T.Mesh(geo,objects[0].material);
    m.renderOrder=objects[0].renderOrder;
    scene.add(m);
    for(const o of objects)o.removeFromParent();
  }
  scene.updateMatrixWorld(true);
}

// Irradiance volume. Rasterize the fixed scene on a 33 cm grid. Five sky rays
// per cell approximate visibility. A diffuse radiosity pass distributes energy
// reflected by the occupied cells into the surrounding air and shaded surfaces.
function bake(ctx) {
  const X=78,Y=42,Z=240,D=X*Y,N=D*Z;
  const occ=new Uint8Array(N), tint=new Uint8Array(N*3);
  const data=new Float32Array(N*4);
  function deposit(x,y,z,mat){
    x=Math.floor(3*x+39); y=Math.floor(3*y); z=Math.floor(3*z+171);
    if(x<0||x>=X||y<0||y>=Y||z<0||z>=Z)return;
    const p=x+X*y+D*z;
    occ[p]=mat.alphaTest>0?93:255;
    const c=mat.color;
    tint[3*p]=c.r*170+30; tint[3*p+1]=c.g*170+30; tint[3*p+2]=c.b*170+30;
  }
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),xf=new T.Matrix4();
  function raster(o,matrix,mat){
    const g=o.geometry, pos=g.attributes.position, idx=g.index?.array;
    const n=idx?idx.length:pos.count;
    for(let i=0;i<n;i+=3){
      a.fromBufferAttribute(pos,idx?idx[i]:i).applyMatrix4(matrix);
      b.fromBufferAttribute(pos,idx?idx[i+1]:i+1).applyMatrix4(matrix);
      c.fromBufferAttribute(pos,idx?idx[i+2]:i+2).applyMatrix4(matrix);
      if(Math.max(a.y,b.y,c.y)<.12)continue;
      b.sub(a);c.sub(a);
      const area2=Math.hypot(b.y*c.z-b.z*c.y,b.z*c.x-b.x*c.z,b.x*c.y-b.y*c.x);
      if(area2<.019)continue;
      const steps=Math.min(80,Math.ceil(Math.max(b.length(),c.length())*4));
      for(let u=0;u<=steps;u++)for(let v=0;v<=steps-u;v++)
        deposit(a.x+(b.x*u+c.x*v)/steps,a.y+(b.y*u+c.y*v)/steps,a.z+(b.z*u+c.z*v)/steps,mat);
    }
  }
  ctx.scene.traverse(o=>{
    if(!o.isMesh||!o.visible||o.material.transparent||!o.material.isMeshStandardMaterial||o.layers.mask===2)return;
    if(o.isInstancedMesh){
      for(let n=0;n<o.count;n++){o.getMatrixAt(n,xf);raster(o,xf.premultiply(o.matrixWorld),o.material)}
    } else raster(o,o.matrixWorld,o.material);
  });
  // Visibility from above, including the sides of the canyon.
  const ray=new Float32Array(N);
  for(const [dx,dz,weight] of [[0,0,.26],[1,0,.2],[-1,0,.2],[0,1,.17],[0,-1,.17]]){
    for(let y=Y-1;y>=0;y--)for(let z=0;z<Z;z++)for(let x=0;x<X;x++){
      const p=x+X*y+D*z, q=p+X+dx+dz*D;
      const vis=(y===Y-1||x===0||x===X-1||z===0||z===Z-1)?1:
        .045+.955*(ray[q]*.78+ray[p+X]*.22);
      ray[p]=vis*(1-occ[p]/270);
      data[p*4+3]+=weight*vis;
    }
  }
  // Seed emissive radiance with a smooth, finite falloff at each entrance.
  for(const lamp of ctx.sources){
    const {pos,color,power,radius}=lamp;
    const a=pos.x*3+38.5,b=pos.y*3-.5,c=pos.z*3+170.5, r=radius*3;
    for(let z=Math.max(0,Math.floor(c-r));z<=Math.min(Z-1,c+r);z++)
      for(let y=Math.max(0,Math.floor(b-r));y<=Math.min(Y-1,b+r);y++)
        for(let x=Math.max(0,Math.floor(a-r));x<=Math.min(X-1,a+r);x++){
          const d2=(x-a)**2+(y-b)**2+(z-c)**2;
          if(d2>=r*r)continue;
          const amp=power*.37*(1-d2/(r*r))**2/(.8+d2/9),i=4*(x+y*X+z*D);
          data[i]+=color.r*amp;data[i+1]+=color.g*amp;data[i+2]+=color.b*amp;
        }
  }
  // Use the material colour to tint the secondary light. Diffuse it into
  // nearby cells, retaining high frequency shadowing in the visibility field.
  const adjacent=[1,-1,X,-X,D,-D], indirect=new Float32Array(N), temp=new Float32Array(N);
  for(let ch=0;ch<3;ch++){
    const sky=[.30,.42,.74][ch];
    for(let p=0;p<N;p++)indirect[p]=occ[p]?
      (tint[3*p+ch]/255)*(.45*sky*data[p*4+3]+data[4*p+ch])*.75:0;
    for(let pass=0;pass<6;pass++){
      const from=pass%2?temp:indirect,to=pass%2?indirect:temp;
      for(let p=D;p<N-D;p++){
        const sum=from[p-1]+from[p+1]+from[p-X]+from[p+X]+from[p-D]+from[p+D];
        to[p]=occ[p]?from[p]:sum*.146;
      }
    }
    for(let p=0;p<N;p++)data[4*p+ch]+=indirect[p];
  }
  const packed=new Uint8Array(4*N);
  for(let p=0;p<N;p++){
    const i=4*p;
    let vis=data[i+3]*.47;
    for(const off of adjacent)vis+=(data[i+3+4*off]||0)*.088;
    packed[i+3]=Math.min(255,255*vis);
    for(let j=0;j<3;j++)packed[i+j]=Math.min(255,Math.sqrt(data[i+j])*127.5);
  }
  const atlas=new T.Data3DTexture(packed,X,Y,Z);
  atlas.format=T.RGBAFormat;atlas.magFilter=atlas.minFilter=T.LinearFilter;
  atlas.needsUpdate=true;
  return atlas;
}

export function illuminate(ctx){
  const {scene,lamps}=ctx;
  const sun=new T.DirectionalLight(0xff9d66,1.24);
  sun.position.set(-12,13,-51);sun.target.position.set(0,1,-14);
  sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:.5,far:90});
  sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.033;sun.shadow.bias=-.00025;
  scene.add(sun,sun.target,new T.HemisphereLight(0x9bbdff,0x676788,1.08));
  scene.environmentIntensity=.45;
  scene.fog=new T.FogExp2(0x908ba8,.015);
  const gi=bake(ctx),patched=new Set();
  scene.traverse(o=>{
    if(!o.isMesh)return;
    const m=o.material;
    if(Array.isArray(m)||!m.isMeshStandardMaterial)return;
    o.castShadow=!m.transparent&&o.layers.mask===1;
    o.receiveShadow=true;
    if(patched.has(m))return;
    patched.add(m);
    const hook=m.onBeforeCompile, key=m.customProgramCacheKey();
    m.customProgramCacheKey=()=>key+'-voxel-bounce';
    m.onBeforeCompile=function(shader,renderer){
      hook.call(this,shader,renderer);
      shader.uniforms.giGrid={value:gi};
      shader.fragmentShader='uniform highp sampler3D giGrid;\n'+shader.fragmentShader.replace(
      '#include <aomap_fragment>',`
      #include <aomap_fragment>
      vec3 wn= inverseTransformDirection(normal,viewMatrix);
      vec3 wp=cameraPosition - (vec4(vViewPosition,0.) * viewMatrix).xyz;
      vec3 cell=(wp+wn*.32+vec3(13.,0.,57.))/vec3(26.,14.,80.);
      vec4 bounce=texture(giGrid,cell);
      float skyAccess=.21+.79*bounce.a;
      reflectedLight.indirectDiffuse*=skyAccess;
      reflectedLight.indirectSpecular*=skyAccess;
      reflectedLight.indirectDiffuse+=4.*bounce.rgb*bounce.rgb*material.diffuseColor;
      `);
    };
  });
  const dynamic=Array.from({length:3},()=>{
    const l=new T.PointLight(0xffa551,12,8,2); scene.add(l);return l;
  });
  return cam=>{
    const look=cam.getWorldDirection(new T.Vector3()).multiplyScalar(4).add(cam.position);
    const near=lamps.slice().sort((a,b)=>a.distanceToSquared(look)-b.distanceToSquared(look));
    dynamic.forEach((l,i)=>{
      if(!near[i]){l.intensity=0;return}
      l.position.copy(near[i]);l.position.y-=.18;
      l.intensity=19*(1-T.MathUtils.smoothstep(l.position.distanceTo(look),10,18));
    });
  };
}
