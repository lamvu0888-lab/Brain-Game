// Rain-cleared dusk. Raymarch once into a radiance cube, independently of
// camera motion. The reflection camera and IBL prefilter use this same sky.
import * as THREE from 'three';

function cloudNoise() {
  // A small, tileable 3D Worley field for billowing edges, with a second
  // channel of finer value noise for the high wisps and turbulent erosion.
  const n = 64, cells = 8, data = new Uint8Array(n ** 3 * 2);
  let s = 887;
  const rand = () => (s = s * 16807 % 2147483647) / 2147483647;
  const points = new Float32Array(cells**3 * 3).map(() => .08 + .84 * rand());
  for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const a = x / 8, b = y / 8, c = z / 8;
    let d = 2;
    for (let k = (c|0)-1; k <= (c|0)+1; k++) for (let j = (b|0)-1; j <= (b|0)+1; j++) for(let l = (a|0)-1; l <= (a|0)+1; l++) {
      const t = ((k&7)*64 + (j&7)*8 + (l&7))*3;
      const dx = l + points[t] - a, dy = j + points[t+1] - b, dz = k + points[t+2] - c;
      d = Math.min(d, dx*dx + dy*dy + dz*dz);
    }
    data[i++] = Math.max(0, 255 - Math.sqrt(d)*255);
    data[i++] = rand()*255;
  }
  const tex = new THREE.Data3DTexture(data,n,n,n);
  tex.format = THREE.RGFormat;
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = tex.wrapR = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

const fragmentShader = /* glsl */`
varying vec3 worldRay;
uniform highp sampler3D weather;
const vec3 sunDir = normalize(vec3(-.075,.047,-1.));
const vec3 lightDir = normalize(vec3(-1.24,.167,-.828));

float grain(vec3 p) {return textureLod(weather,p,0.).g;}
float billow(vec3 p) {return textureLod(weather,p,0.).r;}
float smoothMax(float x,float y) {
  float h = max(.053-abs(x-y),0.);
  return max(x,y)+4.72*h*h;
}
float bubble(vec3 p, vec4 b) {return b.w - length(p-b.xyz);}

float field(vec3 p) {
  float v = -1.;
  // Only the banks facing this ray need their fine silhouette evaluated.
  if(p.z < -.52) {
    v = bubble(p,vec4(.27,.265,-1.12,.221));
    v = smoothMax(v,bubble(p,vec4(.206,.396,-1.15,.155)));
    v = smoothMax(v,bubble(p,vec4(.39,.184,-1.01,.152)));
    v = smoothMax(v,bubble(p,vec4(.108,.221,-1.03,.118)));
    v = smoothMax(v,bubble(p,vec4(.08,.105,-1.16,.107)));
    v = smoothMax(v,bubble(p,vec4(-.48,.137,-1.22,.174)));
    v = smoothMax(v,bubble(p,vec4(-.33,.052,-1.11,.128)));
    v = smoothMax(v,bubble(p,vec4(-.68,.184,-.94,.158)));
    v = smoothMax(v,bubble((p-vec3(.136,.415,-1.15))*vec3(.72,1.14,1.),vec4(0.,0.,0.,.114)));
    v = smoothMax(v,bubble(p,vec4(-.237,.101,-1.22,.082)));
    v = smoothMax(v,bubble(p,vec4(.497,.367,-1.11,.1)));
  } else if(p.z > .52) {
    v = smoothMax(v,bubble(p,vec4(-.25,.128,1.06,.22)));
    v = smoothMax(v,bubble(p,vec4(.15,.056,.98,.16)));
    v = smoothMax(v,bubble(p,vec4(.12,.256,1.28,.085)));
  }
  // Lower cloud bank continues around the whole circumference.
  vec3 q = p * vec3(1.,1.8,1.);
  float bank = .12-length(vec2(length(q.xz)-1.13,q.y-.16));
  if(bank > -.25) bank += .24 * (billow(p*.38+5.66)-.57);
  return min(p.y-.065,smoothMax(v,bank));
}

float coarse(vec3 p) {
  return (1.-.23*smoothstep(.42,.55,p.y)) * (.138*(billow(p*1.05+.918)-.46)+.064*(billow(p*2.62)-.49));
}
float density(vec3 p) {
  float b = field(p);
  if(b < -.12) return b;
  return b + coarse(p) + .036*(billow(p*6.21)-.52)+.018*(billow(p*15.73)-.52)
      +.008*(billow(p*37.9)-.57)+.004*(grain(p*14.8)-.5);
}
float shadow(vec3 p,float t) {
  vec3 l = p+lightDir*t;
  return smoothstep(-.014,.024,field(l)+coarse(l)+.026*(billow(l*5.8)-.5));
}

vec3 air(vec3 d) {
  float y = max(.0,d.y);
  float west = smoothstep(-.42,1.,-d.z);
  float theta = length(d - sunDir);
  float r = min(1.,y);
  vec3 zen = vec3(.008,.025,.103);
  vec3 blue = mix(vec3(.098,.173,.387),vec3(.129,.261,.517),west);
  vec3 sky = mix(blue,zen, smoothstep(.03,1.,pow(r,.51)));
  sky += vec3(.24,.083,.038) * exp(-7.*r);
  sky += vec3(.45,.129,.033)*exp(-49.*pow(abs(r-.139),2.))*west;
  // Forward scattering through the orange horizon haze
  sky += vec3(2.43,.759,.046)*exp(-3.86*theta - 3.1*r);
  sky += vec3(3.15,1.22,.17)*exp(-14.*theta);
  sky += vec3(18.,10.,3.)*(1.-smoothstep(.009,.012,theta));
  if(d.y<0.) return mix(vec3(.018,.017,.017),sky,exp(40.*d.y));
  // Stretched, ice-crystal veil above the cumulonimbus.
  vec3 p = d/(.12+r)*vec3(.056,.29,.22);
  p.z += .017*grain(p*.74);
  float cirrus = grain(p)*.48+grain(p*2.21)*.27+grain(p*4.35)*.14+grain(p*8.86)*.08+grain(p*19.1)*.035;
  sky += smoothstep(.39,.76,cirrus)*smoothstep(.42,.75,grain(p*.48))*
    mix(vec3(.13,.14,.22),vec3(.58,.175,.095),west)*.63;
  return sky;
}

vec3 clouds(vec3 d,vec3 skyColor) {
  if(d.y<.008 || d.y>.62 || (d.z>-.52 && d.y>.43)) return skyColor;
  float dt = max(.735,.018/d.y);
  float end = min(1.62,.65/d.y);
  float jitter = fract(sin(dot(gl_FragCoord.xy,vec2(9.48, 78.23))) * 4756.82);
  float t = dt + jitter*.008;
  vec3 light = vec3(0.);
  float trans = 1.;
  float theta = length(d-sunDir);
  float west = smoothstep(-.09,1.,-d.z);
  float forward = exp(-theta*4.);
  vec3 ambient = mix(vec3(.027,.052,.144),vec3(.058,.047,.132),west);
  for (int j = 0; j < 76; j++) {
    if(t>end || trans<.012) break;
    vec3 p = d*t;
    float f = density(p);
    float stepSize = clamp(-f*.43,.0058,.055);
    if(f>-.007) {
      float rho = smoothstep(-.007,.013,f);
      float alpha = 1.-exp(-stepSize*92.*rho);
      float depth = shadow(p,.009)*.94 + shadow(p,.03)*1.02 + shadow(p,.071)*1.3 + shadow(p,.143)*1.51 + shadow(p,.276)*1.66;
      float transmit = exp(-.99*depth);
      float scatter = exp(-.483*depth);
      float top = smoothstep(.11,.441,p.y);
      vec3 sun = mix(vec3(1.48,.165,.043),vec3(2.27,.564,.042),top);
      vec3 illumination = ambient*(.74+.82*top+.57*scatter)*(1.-.65*transmit);
      illumination += (.25+.75*smoothstep(.039,.19,p.y))*(transmit * sun + scatter * vec3(.45,.089,.025)) * (1.+forward*1.6);
      light += trans*alpha*illumination;
      trans *= 1.-alpha;
    }
    t += stepSize;
  }
  vec3 c = skyColor*trans+light;
  float haze = .025+.64*exp(-15.*max(0.,d.y-.024))+.09*forward;
  return mix(c,skyColor,min(haze,1.));
}
void main() {
  vec3 dir=normalize(worldRay);
  gl_FragColor=vec4(clouds(dir,air(dir)),1.);
}
`;

export function sky(ctx) {
  const { renderer,scene } = ctx;
  const noise = cloudNoise();
  const resolution = ctx.skySize || (navigator.maxTouchPoints > 0 ? 512 : 768);
  const cube = new THREE.WebGLCubeRenderTarget(resolution, {
    type: THREE.HalfFloatType, minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter, depthBuffer: false,
  });
  const bake = new THREE.Scene();
  const camera = new THREE.CubeCamera(.05, 20, cube);
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthTest:false, depthWrite:false,
    uniforms: { weather: { value: noise } },
    vertexShader: `
      varying vec3 worldRay;
      void main() { worldRay = position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader,
  });
  const box = new THREE.Mesh(new THREE.BoxGeometry(2,2,2), material);
  bake.add(box);
  camera.update(renderer,bake);
  bake.remove(box);
  material.dispose(); box.geometry.dispose(); noise.dispose();
  scene.background = cube.texture;
  bake.background = cube.texture;
  const generator = new THREE.PMREMGenerator(renderer);
  const env = generator.fromScene(bake,0,.1,40,{size:128});
  scene.environment = env.texture;
  generator.dispose();
  return {cube, env};
}
