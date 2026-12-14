import * as T from 'three';
const half={type:T.HalfFloatType,depthBuffer:false};
function target(opt={}) {return new T.WebGLRenderTarget(1,1,{...half,...opt})}
function pass(fragmentShader,params){
  const uniforms={};for(const [key,value] of Object.entries(params))uniforms[key]={value};
  const screen=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,vertexShader:'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader:'varying vec2 v;\n'+fragmentShader,depthTest:false,depthWrite:false
  }));
  screen.frustumCulled=false;
  const camera=new T.Camera();
  return (renderer,out,values)=>{
    for(const [key,val] of Object.entries(values))uniforms[key].value=val;
    renderer.setRenderTarget(out);
    renderer.render(screen,camera);
  }
}
export function pipeline(ctx) {
  const {scene,camera,renderer}=ctx;
  const mirrorCamera=new T.PerspectiveCamera(),reflection=target({depthBuffer:true});
  const mirror=ctx.mirror={map:{value:reflection.texture},matrix:{value:new T.Matrix4()},time:{value:0}};
  const hdr=target({depthBuffer:true,samples:navigator.maxTouchPoints ? 0 : 4}),glare=target({generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter});
  const meters=[target(),target()];
  let started=false;
  function size(w,h){
    renderer.setSize(w,h,false);
    hdr.setSize(w,h);
    reflection.setSize(Math.ceil(w*.62),Math.ceil(h*.62));
    glare.setSize(Math.max(2,w>>1),Math.max(2,h>>1));
    camera.aspect=w/h;
    camera.fov=T.MathUtils.clamp(62+Math.max(0,1.38-w/h)*24,58,85);
    camera.updateProjectionMatrix();
  }
  // Project a reflected camera through y=0. The road itself resides on layer 1.
  function reflect(){
    const c=mirrorCamera;
    c.position.copy(camera.position);c.position.y*=-1;
    c.rotation.set(-camera.rotation.x,camera.rotation.y,-camera.rotation.z,'YXZ');
    c.projectionMatrix.copy(camera.projectionMatrix);
    c.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    c.updateMatrixWorld();
    mirror.matrix.value.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1)
      .multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    renderer.setRenderTarget(reflection);
    renderer.render(scene,c);
  }
  const light=pass(`
    uniform sampler2D frame;
    void main(){
      vec3 c=texture2D(frame,v).rgb;
      float l=max(dot(c,vec3(.21,.72,.07)),.003);
      gl_FragColor=vec4(c*smoothstep(.24,1.5,l),log(min(l,2.)));
    }`,{frame:hdr.texture});
  const adapt=pass(`
    uniform sampler2D source,previous;
    uniform float dt;
    void main(){
      float logL=textureLod(source,vec2(.5),12.).a;
      float target=clamp(pow(.10/exp(logL),.48),.67,1.56);
      float old=texture2D(previous,vec2(.5)).r;
      float ev=mix(old,target,1.-exp(-dt*(old>target?2.:1.25)));
      gl_FragColor=vec4(ev,0.,0.,1.);
    }`,{source:glare.texture,previous:null,dt:0});
  const print=pass(`
    uniform sampler2D frame,bloom,meter;
    uniform float tick,exposure;
    uniform vec2 px;
    float noise(vec2 p) { vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z); }
    vec3 curve(vec3 x){
      return (x*(2.22*x+.11))/(x*(2.16*x+.79)+.19);
    }
    vec3 halo(vec2 p,float lod){
      vec2 d=px*exp2(lod)*.79;
      return .25*(textureLod(bloom,p+d,lod).rgb+textureLod(bloom,p-d,lod).rgb+
        textureLod(bloom,p+d*vec2(1,-1),lod).rgb+textureLod(bloom,p+d*vec2(-1,1),lod).rgb);
    }
    void main(){
      vec2 delta=v-.5;
      float r2=dot(delta,delta);
      vec2 p=.5+delta*(.985-.049*r2);
      vec3 c=texture2D(frame,p).rgb;
      c.r=mix(c.r,texture2D(frame,p+delta*r2*.0035).r,.68);
      c.b=mix(c.b,texture2D(frame,p-delta*r2*.0035).b,.68);
      c+=.08*halo(p,1.3)+.077*halo(p,3.6)+.072*halo(p,5.2);
      float ev=texture2D(meter,vec2(.5)).r;
      c*=ev*exposure*(1.-r2*.85);
      vec3 l=curve(max(vec3(0.),c*vec3(.97,1.,1.06)));
      l=mix(vec3(dot(l,vec3(.22,.69,.09))),l,1.085);
      l=pow(max(l,vec3(0.)),vec3(.4545));
      l+=vec3(.018,.024,.04)*(1.-l);
      l+=(noise(gl_FragCoord.xy+fract(tick)*368.)-.5)*.028;
      gl_FragColor=vec4(l,1.);
    }`,{frame:hdr.texture,bloom:glare.texture,tick:0,meter:null,exposure:1,px:new T.Vector2()});
  const px=new T.Vector2();
  let last=new T.Matrix4();
  function render(time,dt,force=false) {
    mirror.time.value=time;
    camera.updateMatrixWorld();
    if(force||!started||!last.equals(camera.matrixWorld)){
      reflect();last.copy(camera.matrixWorld);
    }
    renderer.setRenderTarget(hdr);
    renderer.render(scene,camera);
    light(renderer,glare,{});
    adapt(renderer,meters[0],{previous:meters[1].texture,dt:started?dt:10});
    print(renderer,null,{tick:time,exposure:ctx.exposure??1,px:px.set(1/hdr.width,1/hdr.height),meter:meters[0].texture});
    meters.reverse();started=true;
  }
  return {render,size};
}
