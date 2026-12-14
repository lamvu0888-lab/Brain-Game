// Bake our 3D cloud volume into a compact panoramic radiance map for mobile GPUs.
// npm ci && npx playwright install chromium && node tools/bake-horizon.mjs
import {chromium} from '@playwright/test';
import {readFile,writeFile} from 'node:fs/promises';
const shader=await readFile(new URL('horizon.frag',import.meta.url),'utf8');
const browser=await chromium.launch({executablePath:process.env.BQ_CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage();
 const url=await page.evaluate(source=>{
  const c=document.createElement('canvas');c.width=3584;c.height=896;
  const gl=c.getContext('webgl2',{antialias:false,alpha:false});
  const p=gl.createProgram();
  function stage(kind,body){
   const sh=gl.createShader(kind);
   gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+body);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(p,sh);
  }
  stage(gl.VERTEX_SHADER,'out vec2 uv; void main(){uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.); gl_Position=vec4(uv*2.-1.,0.,1.); }');
  stage(gl.FRAGMENT_SHADER,source);gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);
  // Tiled Worley billows and white noise in the two channels.
  let seed=887;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const points=new Float32Array(512*3).map(()=>.08+.84*rand());
  const pixels=new Uint8Array(64**3*2);
  for(let i=0;i<64**3;i++){
   const x=(i%64)/8,y=((i>>6)%64)/8,z=(i>>12)/8;
   let d=1;
   for(let a=(z|0)-1;a<=(z|0)+1;a++)for(let b=(y|0)-1;b<=(y|0)+1;b++)for(let k=(x|0)-1;k<=(x|0)+1;k++){
    const j=3*((a&7)*64+(b&7)*8+(k&7));
    d=Math.min(d,(k+points[j]-x)**2+(b+points[j+1]-y)**2+(a+points[j+2]-z)**2);
   }
   pixels[2*i]=255*(1-Math.sqrt(d));pixels[2*i+1]=255*rand();
  }
  gl.bindTexture(gl.TEXTURE_3D,gl.createTexture());
  gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,64,64,64,0,gl.RG,gl.UNSIGNED_BYTE,pixels);
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.drawArrays(gl.TRIANGLES,0,3);
  const result=c.toDataURL('image/webp',.98);
  if(gl.getError()||gl.isContextLost())throw Error('sky rendering failed');
  return result;
 },shader);
 if(!url.startsWith('data:image/webp'))throw Error('WebP unavailable');
 await writeFile(new URL('../docs/assets/horizon.webp',import.meta.url),Buffer.from(url.split(',')[1],'base64'));
}finally{await browser.close()}
