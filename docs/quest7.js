/* Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var Iu=0,th=1,Pu=2;var nh=1,rl=2,Ai=3,Gi=0,Mn=1,rn=2,qi=0,Ps=1,Os=2,ih=3,sh=4,Du=5,ls=100,Lu=101,Uu=102,Nu=103,Fu=104,Bu=200,Ou=201,ku=202,zu=203,Da=204,La=205,Hu=206,Vu=207,Gu=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,Ju=214,ol=0,al=1,ll=2,Ds=3,cl=4,hl=5,ul=6,fl=7,rh=0,$u=1,Ku=2,Yi=0,ju=1,Qu=2,ef=3,dl=4,tf=5,nf=6,sf=7;var oh=300,ks=301,zs=302,Lr=303,pl=304,Ho=306,kn=1e3,as=1001,Ua=1002,zn=1003,rf=1004;var Vo=1005;var vn=1006,ml=1007;var Ri=1008;var ei=1009,ah=1010,lh=1011,Ur=1012,gl=1013,ms=1014,Mi=1015,Ci=1016,xl=1017,_l=1018,Nr=1020,ch=35902,hh=35899,uh=1021,fh=1022,Vn=1023,mr=1026,Fr=1027,yl=1028,vl=1029,dh=1030,Ml=1031;var bl=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Sl=35840,wl=35841,Tl=35842,El=35843,Al=36196,Rl=37492,Cl=37496,Il=37808,Pl=37809,Dl=37810,Ll=37811,Ul=37812,Nl=37813,Fl=37814,Bl=37815,Ol=37816,kl=37817,zl=37818,Hl=37819,Vl=37820,Gl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Jl=36285,$l=36286;var ho=2300,Na=2301,Ia=2302,Gc=2400,Wc=2401,Xc=2402;var of=3200,af=3201;var ph=0,lf=1,Zi="",sn="srgb",Ls="srgb-linear",uo="linear",Ut="srgb";var Is=7680;var qc=519,cf=512,hf=513,uf=514,mh=515,ff=516,df=517,pf=518,mf=519,Yc=35044;var gh="300 es",yi=2e3,fo=2001;var Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,oo=Math.PI/180,gr=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function xh(i,e){return(i%e+e)%e}function Gd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wd(i,e,t){return i!==e?(t-i)/(e-i):0}function ao(i,e,t){return(1-t)*i+t*e}function Xd(i,e,t,n){return ao(i,e,1-Math.exp(-t*n))}function qd(i,e=1){return e-Math.abs(xh(i,e*2)-e)}function Yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $d(i,e){return i+Math.random()*(e-i)}function Kd(i){return i*(.5-Math.random())}function jd(i){i!==void 0&&(tu=i);let e=tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qd(i){return i*oo}function ep(i){return i*gr}function tp(i){return(i&i-1)===0&&i!==0}function np(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Br={DEG2RAD:oo,RAD2DEG:gr,generateUUID:Hs,clamp:St,euclideanModulo:xh,mapLinear:Gd,inverseLerp:Wd,lerp:ao,damp:Xd,pingpong:qd,smoothstep:Yd,smootherstep:Zd,randInt:Jd,randFloat:$d,randFloatSpread:Kd,seededRandom:jd,degToRad:Qd,radToDeg:ep,isPowerOfTwo:tp,ceilPowerOfTwo:np,floorPowerOfTwo:ip,setQuaternionFromProperEuler:sp,normalize:Ln,denormalize:dr},Xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==x){let g=1-a,p=l*f+c*d+h*x+u*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let w=Math.sqrt(_),M=Math.atan2(w,p*y);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w}let m=a*y;if(l=l*g+f*m,c=c*g+d*m,h=h*g+x*m,u=u*g+v*m,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*d-c*f,e[t+1]=l*x+h*f+c*u-a*d,e[t+2]=c*x+h*d+a*f-l*u,e[t+3]=h*x-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new W,nu=new Un,vt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],v=s[0],g=s[3],p=s[6],y=s[1],_=s[4],m=s[7],w=s[2],M=s[5],R=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*g+a*_+l*M,r[6]=o*p+a*m+l*R,r[1]=c*v+h*y+u*w,r[4]=c*g+h*_+u*M,r[7]=c*p+h*m+u*R,r[2]=f*v+d*y+x*w,r[5]=f*g+d*_+x*M,r[8]=f*p+d*m+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,x=t*u+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_c.makeScale(e,t)),this}rotate(e){return this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new vt;function _h(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){let i=xr("canvas");return i.style.display="block",i}var iu={};function _r(i){i in iu||(iu[i]=!0,console.warn(i))}function xf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var su=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:e,whitePoint:n,transfer:uo,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Rt=rp();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=xr("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},op=0,yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ap=0,vc=new W,En=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=as,s=as,r=vn,o=Ri,a=Vn,l=ei,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Hs(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=oh;En.DEFAULT_ANISOTROPY=1;var Dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,m=(d+1)/2,w=(p+1)/2,M=(h+f)/4,R=(u+v)/4,C=(x+g)/4;return _>m&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=R/n):m>w?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=M/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=C/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new En(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),ca.subVectors(this.max,jr),er.subVectors(e.a,jr),tr.subVectors(e.b,jr),nr.subVectors(e.c,jr),es.subVectors(tr,er),ts.subVectors(nr,tr),Es.subVectors(er,nr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Es.z,Es.y,es.z,0,-es.x,ts.z,0,-ts.x,Es.z,0,-Es.x,-es.y,es.x,0,-ts.y,ts.x,0,-Es.y,Es.x,0];return!Mc(t,er,tr,nr,ca)||(t=[1,0,0,0,1,0,0,0,1],!Mc(t,er,tr,nr,ca))?!1:(ha.crossVectors(es,ts),t=[ha.x,ha.y,ha.z],Mc(t,er,tr,nr,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new W,new W,new W,new W,new W,new W,new W,new W],gi=new W,la=new ci,er=new W,tr=new W,nr=new W,es=new W,ts=new W,Es=new W,jr=new W,ca=new W,ha=new W,As=new W;function Mc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var lp=new ci,Qr=new W,bc=new W,cs=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(bc)),this.expandByPoint(Qr.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bi=new W,Sc=new W,ua=new W,ns=new W,wc=new W,fa=new W,Tc=new W,mo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sc.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ua),a=ns.dot(this.direction),l=-ns.dot(ua),c=ns.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sc).addScaledVector(ua,f),d}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){wc.subVectors(t,e),fa.subVectors(n,e),Tc.crossVectors(wc,fa);let o=this.direction.dot(Tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let l=a*this.direction.dot(fa.crossVectors(ns,fa));if(l<0)return null;let c=a*this.direction.dot(wc.cross(ns));if(c<0||l+c>o)return null;let h=-a*ns.dot(Tc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,x,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,x,v,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,x,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),o=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+x*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,x=c*h,v=c*u;t[0]=f+v*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,x=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=x*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=x*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cp,e,hp)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),is.crossVectors(n,Yn),is.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),is.crossVectors(n,Yn)),is.normalize(),da.crossVectors(Yn,is),s[0]=is.x,s[4]=da.x,s[8]=Yn.x,s[1]=is.y,s[5]=da.y,s[9]=Yn.y,s[2]=is.z,s[6]=da.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],v=n[6],g=n[10],p=n[14],y=n[3],_=n[7],m=n[11],w=n[15],M=s[0],R=s[4],C=s[8],b=s[12],S=s[1],N=s[5],F=s[9],Z=s[13],Q=s[2],j=s[6],le=s[10],Me=s[14],G=s[3],xe=s[7],Le=s[11],_e=s[15];return r[0]=o*M+a*S+l*Q+c*G,r[4]=o*R+a*N+l*j+c*xe,r[8]=o*C+a*F+l*le+c*Le,r[12]=o*b+a*Z+l*Me+c*_e,r[1]=h*M+u*S+f*Q+d*G,r[5]=h*R+u*N+f*j+d*xe,r[9]=h*C+u*F+f*le+d*Le,r[13]=h*b+u*Z+f*Me+d*_e,r[2]=x*M+v*S+g*Q+p*G,r[6]=x*R+v*N+g*j+p*xe,r[10]=x*C+v*F+g*le+p*Le,r[14]=x*b+v*Z+g*Me+p*_e,r[3]=y*M+_*S+m*Q+w*G,r[7]=y*R+_*N+m*j+w*xe,r[11]=y*C+_*F+m*le+w*Le,r[15]=y*b+_*Z+m*Me+w*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],x=e[3],v=e[7],g=e[11],p=e[15];return x*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],x=e[12],v=e[13],g=e[14],p=e[15],y=u*g*c-v*f*c+v*l*d-a*g*d-u*l*p+a*f*p,_=x*f*c-h*g*c-x*l*d+o*g*d+h*l*p-o*f*p,m=h*v*c-x*u*c+x*a*d-o*v*d-h*a*p+o*u*p,w=x*u*l-h*v*l-x*a*f+o*v*f+h*a*g-o*u*g,M=t*y+n*_+s*m+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=y*R,e[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*p-n*f*p)*R,e[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*R,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*R,e[4]=_*R,e[5]=(h*g*r-x*f*r+x*s*d-t*g*d-h*s*p+t*f*p)*R,e[6]=(x*l*r-o*g*r-x*s*c+t*g*c+o*s*p-t*l*p)*R,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*R,e[8]=m*R,e[9]=(x*u*r-h*v*r-x*n*d+t*v*d+h*n*p-t*u*p)*R,e[10]=(o*v*r-x*a*r+x*n*c-t*v*c-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*R,e[12]=w*R,e[13]=(h*v*s-x*u*s+x*n*f-t*v*f-h*n*g+t*u*g)*R,e[14]=(x*a*s-o*v*s-x*n*l+t*v*l+o*n*g-t*a*g)*R,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,x=r*u,v=o*h,g=o*u,p=a*u,y=l*c,_=l*h,m=l*u,w=n.x,M=n.y,R=n.z;return s[0]=(1-(v+p))*w,s[1]=(d+m)*w,s[2]=(x-_)*w,s[3]=0,s[4]=(d-m)*M,s[5]=(1-(f+p))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(x+_)*R,s[9]=(g-y)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);let c=1/r,h=1/o,u=1/a;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===yi)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===fo)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===yi)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===fo)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new W,xi=new wt,cp=new W(0,0,0),hp=new W(1,1,1),is=new W,da=new W,Yn=new W,ou=new wt,au=new Un,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},up=0,lu=new W,sr=new Un,Oi=new wt,pa=new W,eo=new W,fp=new W,dp=new Un,cu=new W(1,0,0),hu=new W(0,1,0),uu=new W(0,0,1),fu={type:"added"},pp={type:"removed"},rr={type:"childadded",child:null},Ec={type:"childremoved",child:null},dn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Jn,n=new Un,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new vt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(eo,pa,this.up):Oi.lookAt(pa,eo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Oi),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pp),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new W(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new W,ki=new W,Ac=new W,zi=new W,or=new W,ar=new W,du=new W,Rc=new W,Cc=new W,Ic=new W,Pc=new Dt,Dc=new Dt,Lc=new Dt,os=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),ki.subVectors(n,t),Ac.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(ki),l=_i.dot(Ac),c=ki.dot(ki),h=ki.dot(Ac),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pc.setScalar(0),Dc.setScalar(0),Lc.setScalar(0),Pc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pc,r.x),o.addScaledVector(Dc,r.y),o.addScaledVector(Lc,r.z),o}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),ki.subVectors(e,t),_i.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),_i.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,n),ar.subVectors(r,n),Rc.subVectors(e,n);let l=or.dot(Rc),c=ar.dot(Rc);if(l<=0&&c<=0)return t.copy(n);Cc.subVectors(e,s);let h=or.dot(Cc),u=ar.dot(Cc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(or,o);Ic.subVectors(e,r);let d=or.dot(Ic),x=ar.dot(Ic);if(x>=0&&d<=x)return t.copy(r);let v=d*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(ar,a);let g=h*x-d*u;if(g<=0&&u-h>=0&&d-x>=0)return du.subVectors(r,s),a=(u-h)/(u-h+(d-x)),t.copy(s).addScaledVector(du,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(or,o).addScaledVector(ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=xh(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uc(o,r,e+1/3),this.g=Uc(o,r,e),this.b=Uc(o,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=_f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Rt.workingToColorSpace(Tn.copy(this),e),Math.round(St(Tn.r*255,0,255))*65536+Math.round(St(Tn.g*255,0,255))*256+Math.round(St(Tn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=sn){Rt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(ma);let n=ao(ss.h,ma.h,t),s=ao(ss.s,ma.s,t),r=ao(ss.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new mt;mt.NAMES=_f;var mp=0,hs=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Ps,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ln=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hi=gp();function gp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function xp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=St(i,-65504,65504),Hi.floatView[0]=i;let e=Hi.uint32View[0],t=e>>23&511;return Hi.baseTable[t]+((e&8388607)>>Hi.shiftTable[t])}function _p(i){let e=i>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[e]+(i&1023)]+Hi.exponentTable[e],Hi.floatView[0]}var go=class{static toHalfFloat(e){return xp(e)}static fromHalfFloat(e){return _p(e)}},an=new W,ga=new Xe,yp=0,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array),s=Ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array),s=Ln(s,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yc&&(e.usage=this.usage),e}};var xo=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _o=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vp=0,oi=new wt,Nc=new dn,lr=new W,Zn=new ci,to=new ci,gn=new W,It=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_h(e)?_o:xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(Zn.min,to.min),Zn.expandByPoint(gn),gn.addVectors(Zn.max,to.max),Zn.expandByPoint(gn)):(Zn.expandByPoint(to.min),Zn.expandByPoint(to.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gn.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(e,c),gn.add(lr)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new W,l[C]=new W;let c=new W,h=new W,u=new W,f=new Xe,d=new Xe,x=new Xe,v=new W,g=new W;function p(C,b,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),x.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),x.sub(f);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(N),a[C].add(v),a[b].add(v),a[S].add(v),l[C].add(g),l[b].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){let S=y[C],N=S.start,F=S.count;for(let Z=N,Q=N+F;Z<Q;Z+=3)p(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let _=new W,m=new W,w=new W,M=new W;function R(C){w.fromBufferAttribute(s,C),M.copy(w);let b=a[C];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),m.crossVectors(M,b);let N=m.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,N)}for(let C=0,b=y.length;C<b;++C){let S=y[C],N=S.start,F=S.count;for(let Z=N,Q=N+F;Z<Q;Z+=3)R(e.getX(Z+0)),R(e.getX(Z+1)),R(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[x++]=c[d++]}return new kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new wt,Rs=new mo,xa=new cs,mu=new W,_a=new W,ya=new W,va=new W,Fc=new W,Ma=new W,gu=new W,ba=new W,_t=class extends dn{constructor(e=new It,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fc.fromBufferAttribute(u,e),o?Ma.addScaledVector(Fc,h):Ma.addScaledVector(Fc.sub(t),h))}t.add(Ma)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(xa.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(xa,mu)===null||Rs.origin.distanceToSquared(mu)>(e.far-e.near)**2))&&(pu.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(pu),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let g=f[x],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let m=y,w=_;m<w;m+=3){let M=a.getX(m),R=a.getX(m+1),C=a.getX(m+2);s=Sa(this,p,e,n,c,h,u,M,R,C),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=x,p=v;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),m=a.getX(g+2);s=Sa(this,o,e,n,c,h,u,y,_,m),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let g=f[x],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let m=y,w=_;m<w;m+=3){let M=m,R=m+1,C=m+2;s=Sa(this,p,e,n,c,h,u,M,R,C),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=x,p=v;g<p;g+=3){let y=g,_=g+1,m=g+2;s=Sa(this,o,e,n,c,h,u,y,_,m),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Mp(i,e,t,n,s,r,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Gi,a),l===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ba);return c<t.near||c>t.far?null:{distance:c,point:ba.clone(),object:i}}function Sa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,_a),i.getVertexPosition(l,ya),i.getVertexPosition(c,va);let h=Mp(i,e,t,n,_a,ya,va,gu);if(h){let u=new W;os.getBarycoord(gu,_a,ya,va,u),s&&(h.uv=os.getInterpolatedAttribute(s,a,l,c,u,new Xe)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,l,c,u,new Xe)),o&&(h.normal=os.getInterpolatedAttribute(o,a,l,c,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};os.getNormal(_a,ya,va,f.normal),h.face=f,h.barycoord=u}return h}var en=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function x(v,g,p,y,_,m,w,M,R,C,b){let S=m/R,N=w/C,F=m/2,Z=w/2,Q=M/2,j=R+1,le=C+1,Me=0,G=0,xe=new W;for(let Le=0;Le<le;Le++){let _e=Le*N-Z;for(let Pe=0;Pe<j;Pe++){let Oe=Pe*S-F;xe[v]=Oe*y,xe[g]=_e*_,xe[p]=Q,c.push(xe.x,xe.y,xe.z),xe[v]=0,xe[g]=0,xe[p]=M>0?1:-1,h.push(xe.x,xe.y,xe.z),u.push(Pe/R),u.push(1-Le/C),Me+=1}}for(let Le=0;Le<C;Le++)for(let _e=0;_e<R;_e++){let Pe=f+_e+j*Le,Oe=f+_e+j*(Le+1),be=f+(_e+1)+j*(Le+1),Ie=f+(_e+1)+j*Le;l.push(Pe,Oe,Ie),l.push(Oe,be,Ie),G+=6}a.addGroup(d,G,b),d+=G,f+=Me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function bp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var yf={clone:Vs,merge:Rn},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yo=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new W,xu=new Xe,_u=new Xe,fn=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,xu,_u),t.subVectors(_u,xu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cr=-90,hr=1,ka=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(cr,hr,e,t);s.layers=this.layers,this.add(s);let r=new fn(cr,hr,e,t);r.layers=this.layers,this.add(r);let o=new fn(cr,hr,e,t);o.layers=this.layers,this.add(o);let a=new fn(cr,hr,e,t);a.layers=this.layers,this.add(a);let l=new fn(cr,hr,e,t);l.layers=this.layers,this.add(l);let c=new fn(cr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},vo=class extends En{constructor(e=[],t=ks,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new en(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:qi});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===Ri&&(t.minFilter=vn),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bo=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var vi=class extends En{constructor(e=null,t=1,n=1,s,r,o,a,l,c=zn,h=zn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new wt,yu=new wt,wa=[],vu=new ci,Ep=new wt,no=new _t,io=new cs,us=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),vu.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),io.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),yu.multiplyMatrices(n,ur),no.matrixWorld=yu,no.raycast(e,wa);for(let o=0,a=wa.length;o<a;o++){let l=wa[o];l.instanceId=r,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,yl,Mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bc=new W,Ap=new W,Rp=new vt,ai=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bc.subVectors(n,t).cross(Ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(Bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new cs,Cp=new Xe(.5,.5),Ta=new W,Sr=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],v=r[9],g=r[10],p=r[11],y=r[12],_=r[13],m=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-x,w-y).normalize(),s[1].setComponents(c+o,d+h,p+x,w+y).normalize(),s[2].setComponents(c+a,d+u,p+v,w+_).normalize(),s[3].setComponents(c-a,d-u,p-v,w-_).normalize(),n)s[4].setComponents(l,f,g,m).normalize(),s[5].setComponents(c-l,d-f,p-g,w-m).normalize();else if(s[4].setComponents(c-l,d-f,p-g,w-m).normalize(),t===yi)s[5].setComponents(c+l,d+f,p+g,w+m).normalize();else if(t===fo)s[5].setComponents(l,f,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Cp.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $n=class extends En{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},So=class extends En{constructor(e,t,n=ms,s,r,o,a=zn,l=zn,c,h=mr,u=1){if(h!==mr&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wo=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Kn=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new W,h=new Xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vt=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,v=[],g=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(d,2));function y(){let m=new W,w=new W,M=0,R=(t-e)/n;for(let C=0;C<=r;C++){let b=[],S=C/r,N=S*(t-e)+e;for(let F=0;F<=s;F++){let Z=F/s,Q=Z*l+a,j=Math.sin(Q),le=Math.cos(Q);w.x=N*j,w.y=-S*n+g,w.z=N*le,u.push(w.x,w.y,w.z),m.set(j,R,le).normalize(),f.push(m.x,m.y,m.z),d.push(Z,1-S),b.push(x++)}v.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let S=v[b][C],N=v[b+1][C],F=v[b+1][C+1],Z=v[b][C+1];(e>0||b!==0)&&(h.push(S,N,Z),M+=3),(t>0||b!==r-1)&&(h.push(N,F,Z),M+=3)}c.addGroup(p,M,0),p+=M}function _(m){let w=x,M=new Xe,R=new W,C=0,b=m===!0?e:t,S=m===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),x++;let N=x;for(let F=0;F<=s;F++){let Q=F/s*l+a,j=Math.cos(Q),le=Math.sin(Q);R.x=b*le,R.y=g*S,R.z=b*j,u.push(R.x,R.y,R.z),f.push(0,S,0),M.x=j*.5+.5,M.y=le*.5*S+.5,d.push(M.x,M.y),x++}for(let F=0;F<s;F++){let Z=w+F,Q=N+F;m===!0?h.push(Q,Q+1,Z):h.push(Q+1,Q,Z),C+=3}c.addGroup(p,C,m===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xi=class i extends Vt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new W,m=new W,w=new W;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],m),d(t[M+2],w),l(_,m,w,y)}function l(y,_,m,w){let M=w+1,R=[];for(let C=0;C<=M;C++){R[C]=[];let b=y.clone().lerp(m,C/M),S=_.clone().lerp(m,C/M),N=M-C;for(let F=0;F<=N;F++)F===0&&C===M?R[C][F]=b:R[C][F]=b.clone().lerp(S,F/N)}for(let C=0;C<M;C++)for(let b=0;b<2*(M-C)-1;b++){let S=Math.floor(b/2);b%2===0?(f(R[C][S+1]),f(R[C+1][S]),f(R[C][S])):(f(R[C][S+1]),f(R[C+1][S+1]),f(R[C+1][S]))}}function c(y){let _=new W;for(let m=0;m<r.length;m+=3)_.x=r[m+0],_.y=r[m+1],_.z=r[m+2],_.normalize().multiplyScalar(y),r[m+0]=_.x,r[m+1]=_.y,r[m+2]=_.z}function h(){let y=new W;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let m=g(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(m,1-w)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],m=o[y+2],w=o[y+4],M=Math.max(_,m,w),R=Math.min(_,m,w);M>.9&&R<.1&&(_<.2&&(o[y+0]+=1),m<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let m=y*3;_.x=e[m+0],_.y=e[m+1],_.z=e[m+2]}function x(){let y=new W,_=new W,m=new W,w=new W,M=new Xe,R=new Xe,C=new Xe;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),m.set(r[b+6],r[b+7],r[b+8]),M.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),w.copy(y).add(_).add(m).divideScalar(3);let N=g(w);v(M,S+0,y,N),v(R,S+2,_,N),v(C,S+4,m,N)}}function v(y,_,m,w){w<0&&y.x===1&&(o[_]=y.x-1),m.x===0&&m.z===0&&(o[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},To=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Xe:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new wt;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(St(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(St(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Tr=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ha=class extends Tr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ea=new W,Oc=new vh,kc=new vh,zc=new vh,Er=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ea.subVectors(s[0],s[1]).add(s[0]),c=Ea);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ea),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Oc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,v,g),kc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,v,g),zc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,v,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),kc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),zc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Oc.calc(l),kc.calc(l),zc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Ip(i,e){let t=1-i;return t*t*e}function Pp(i,e){return 2*(1-i)*i*e}function Dp(i,e){return i*i*e}function lo(i,e,t,n){return Ip(i,e)+Pp(i,t)+Dp(i,n)}function Lp(i,e){let t=1-i;return t*t*t*e}function Up(i,e){let t=1-i;return 3*t*t*i*e}function Np(i,e){return 3*(1-i)*i*i*e}function Fp(i,e){return i*i*i*e}function co(i,e,t,n,s){return Lp(i,e)+Up(i,t)+Np(i,n)+Fp(i,s)}var Eo=class extends jn{constructor(e=new Xe,t=new Xe,n=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends jn{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y),co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ao=class extends jn{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends jn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends jn{constructor(e=new Xe,t=new Xe,n=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,s.x,r.x,o.x),lo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends jn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,s.x,r.x,o.x),lo(e,s.y,r.y,o.y),lo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Mu(a,l.x,c.x,h.x,u.x),Mu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:Ha,CatmullRomCurve3:Er,CubicBezierCurve:Eo,CubicBezierCurve3:Va,EllipseCurve:Tr,LineCurve:Ao,LineCurve3:Ga,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:Co,SplineCurve:Io}),Xa=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wa[s.type]().fromJSON(s))}return this}},Po=class extends Xa{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ao(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ro(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Eo(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s),new Xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Io(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Tr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},An=class extends Po{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Po().fromJSON(s))}return this}};function Bp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Vp(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],x=i[f+1];d<a&&(a=d),x<l&&(l=x),d>h&&(h=d),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Do(r,o,t,a,l,c,0),o}function vf(i,e,t,n,s){let r;if(s===Qp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=bu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=bu(o/n|0,i[o],i[o+1],r);return r&&Ar(r,r.next)&&(Uo(r),r=r.next),r}function Us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Do(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Yp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kp(i,n,s,r):Op(i)){e.push(l.i,i.i,c.i),Uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zp(Us(i),e),Do(i,e,t,n,s,r,2)):o===2&&Hp(i,e,t,n,s,r):Do(Us(i),e,t,n,s,r,1);break}}}function Op(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&ro(s,a,r,l,o,c,x.x,x.y)&&Kt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function kp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),x=Math.min(h,u,f),v=Math.max(a,l,c),g=Math.max(h,u,f),p=Zc(d,x,e,t,n),y=Zc(v,g,e,t,n),_=i.prevZ,m=i.nextZ;for(;_&&_.z>=p&&m&&m.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=x&&_.y<=g&&_!==s&&_!==o&&ro(a,h,l,u,c,f,_.x,_.y)&&Kt(_.prev,_,_.next)>=0||(_=_.prevZ,m.x>=d&&m.x<=v&&m.y>=x&&m.y<=g&&m!==s&&m!==o&&ro(a,h,l,u,c,f,m.x,m.y)&&Kt(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=x&&_.y<=g&&_!==s&&_!==o&&ro(a,h,l,u,c,f,_.x,_.y)&&Kt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;m&&m.z<=y;){if(m.x>=d&&m.x<=v&&m.y>=x&&m.y<=g&&m!==s&&m!==o&&ro(a,h,l,u,c,f,m.x,m.y)&&Kt(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function zp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ar(n,s)&&bf(n,t,t.next,s)&&Lo(n,s)&&Lo(s,n)&&(e.push(n.i,t.i,s.i),Uo(t),Uo(t.next),t=i=s),t=t.next}while(t!==i);return Us(t)}function Hp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$p(o,a)){let l=Sf(o,a);o=Us(o,o.next),l=Us(l,l.next),Do(o,e,t,n,s,r,0),Do(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=vf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jp(c))}s.sort(Gp);for(let r=0;r<s.length;r++)t=Wp(s[r],t);return t}function Gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Wp(i,e){let t=Xp(i,e);if(!t)return e;let n=Sf(t,i);return Us(n,n.next),Us(t,t.next)}function Xp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Mf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Lo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&qp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function qp(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function Yp(i,e,t,n){let s=i;do s.z===0&&(s.z=Zc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zp(s)}function Zp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Zc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ro(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Mf(i,e,t,n,s,r,o,a)}function $p(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kp(i,e)&&(Lo(i,e)&&Lo(e,i)&&jp(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||Ar(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function bf(i,e,t,n){let s=Ra(Kt(i,e,t)),r=Ra(Kt(i,e,n)),o=Ra(Kt(t,n,i)),a=Ra(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&Aa(i,t,e)||r===0&&Aa(i,n,e)||o===0&&Aa(t,i,n)||a===0&&Aa(t,e,n))}function Aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ra(i){return i>0?1:i<0?-1:0}function Kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lo(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function jp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Sf(i,e){let t=Jc(i.i,i.x,i.y),n=Jc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bu(i,e,t,n){let s=Jc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $c=class{static triangulate(e,t,n=2){return Bp(e,t,n)}},Ti=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Su(e),wu(n,e);let o=e.length;t.forEach(Su);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,wu(n,t[l]);let a=$c.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Su(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ns=class i extends It{constructor(e=new An([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:e0,_,m=!1,w,M,R,C;p&&(_=p.getSpacedPoints(h),m=!0,f=!1,w=p.computeFrenetFrames(h,!1),M=new W,R=new W,C=new W),f||(g=0,d=0,x=0,v=0);let b=a.extractPoints(c),S=b.shape,N=b.holes;if(!Ti.isClockWise(S)){S=S.reverse();for(let Y=0,te=N.length;Y<te;Y++){let K=N[Y];Ti.isClockWise(K)&&(N[Y]=K.reverse())}}function Z(Y){let K=10000000000000001e-36,z=Y[0];for(let ae=1;ae<=Y.length;ae++){let $=ae%Y.length,ue=Y[$],Ee=ue.x-z.x,fe=ue.y-z.y,E=Ee*Ee+fe*fe,T=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(z.x),Math.abs(z.y)),q=K*T*T;if(E<=q){Y.splice($,1),ae--;continue}z=ue}}Z(S),N.forEach(Z);let Q=N.length,j=S;for(let Y=0;Y<Q;Y++){let te=N[Y];S=S.concat(te)}function le(Y,te,K){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(te,K)}let Me=S.length;function G(Y,te,K){let z,ae,$,ue=Y.x-te.x,Ee=Y.y-te.y,fe=K.x-Y.x,E=K.y-Y.y,T=ue*ue+Ee*Ee,q=ue*E-Ee*fe;if(Math.abs(q)>Number.EPSILON){let de=Math.sqrt(T),Te=Math.sqrt(fe*fe+E*E),me=te.x-Ee/de,Ge=te.y+ue/de,ze=K.x-E/Te,Ke=K.y+fe/Te,Ze=((ze-me)*E-(Ke-Ge)*fe)/(ue*E-Ee*fe);z=me+ue*Ze-Y.x,ae=Ge+Ee*Ze-Y.y;let Ne=z*z+ae*ae;if(Ne<=2)return new Xe(z,ae);$=Math.sqrt(Ne/2)}else{let de=!1;ue>Number.EPSILON?fe>Number.EPSILON&&(de=!0):ue<-Number.EPSILON?fe<-Number.EPSILON&&(de=!0):Math.sign(Ee)===Math.sign(E)&&(de=!0),de?(z=-Ee,ae=ue,$=Math.sqrt(T)):(z=ue,ae=Ee,$=Math.sqrt(T/2))}return new Xe(z/$,ae/$)}let xe=[];for(let Y=0,te=j.length,K=te-1,z=Y+1;Y<te;Y++,K++,z++)K===te&&(K=0),z===te&&(z=0),xe[Y]=G(j[Y],j[K],j[z]);let Le=[],_e,Pe=xe.concat();for(let Y=0,te=Q;Y<te;Y++){let K=N[Y];_e=[];for(let z=0,ae=K.length,$=ae-1,ue=z+1;z<ae;z++,$++,ue++)$===ae&&($=0),ue===ae&&(ue=0),_e[z]=G(K[z],K[$],K[ue]);Le.push(_e),Pe=Pe.concat(_e)}let Oe;if(g===0)Oe=Ti.triangulateShape(j,N);else{let Y=[],te=[];for(let K=0;K<g;K++){let z=K/g,ae=d*Math.cos(z*Math.PI/2),$=x*Math.sin(z*Math.PI/2)+v;for(let ue=0,Ee=j.length;ue<Ee;ue++){let fe=le(j[ue],xe[ue],$);Ve(fe.x,fe.y,-ae),z===0&&Y.push(fe)}for(let ue=0,Ee=Q;ue<Ee;ue++){let fe=N[ue];_e=Le[ue];let E=[];for(let T=0,q=fe.length;T<q;T++){let de=le(fe[T],_e[T],$);Ve(de.x,de.y,-ae),z===0&&E.push(de)}z===0&&te.push(E)}}Oe=Ti.triangulateShape(Y,te)}let be=Oe.length,Ie=x+v;for(let Y=0;Y<Me;Y++){let te=f?le(S[Y],Pe[Y],Ie):S[Y];m?(R.copy(w.normals[0]).multiplyScalar(te.x),M.copy(w.binormals[0]).multiplyScalar(te.y),C.copy(_[0]).add(R).add(M),Ve(C.x,C.y,C.z)):Ve(te.x,te.y,0)}for(let Y=1;Y<=h;Y++)for(let te=0;te<Me;te++){let K=f?le(S[te],Pe[te],Ie):S[te];m?(R.copy(w.normals[Y]).multiplyScalar(K.x),M.copy(w.binormals[Y]).multiplyScalar(K.y),C.copy(_[Y]).add(R).add(M),Ve(C.x,C.y,C.z)):Ve(K.x,K.y,u/h*Y)}for(let Y=g-1;Y>=0;Y--){let te=Y/g,K=d*Math.cos(te*Math.PI/2),z=x*Math.sin(te*Math.PI/2)+v;for(let ae=0,$=j.length;ae<$;ae++){let ue=le(j[ae],xe[ae],z);Ve(ue.x,ue.y,u+K)}for(let ae=0,$=N.length;ae<$;ae++){let ue=N[ae];_e=Le[ae];for(let Ee=0,fe=ue.length;Ee<fe;Ee++){let E=le(ue[Ee],_e[Ee],z);m?Ve(E.x,E.y+_[h-1].y,_[h-1].x+K):Ve(E.x,E.y,u+K)}}}oe(),se();function oe(){let Y=s.length/3;if(f){let te=0,K=Me*te;for(let z=0;z<be;z++){let ae=Oe[z];Ue(ae[2]+K,ae[1]+K,ae[0]+K)}te=h+g*2,K=Me*te;for(let z=0;z<be;z++){let ae=Oe[z];Ue(ae[0]+K,ae[1]+K,ae[2]+K)}}else{for(let te=0;te<be;te++){let K=Oe[te];Ue(K[2],K[1],K[0])}for(let te=0;te<be;te++){let K=Oe[te];Ue(K[0]+Me*h,K[1]+Me*h,K[2]+Me*h)}}n.addGroup(Y,s.length/3-Y,0)}function se(){let Y=s.length/3,te=0;ve(j,te),te+=j.length;for(let K=0,z=N.length;K<z;K++){let ae=N[K];ve(ae,te),te+=ae.length}n.addGroup(Y,s.length/3-Y,1)}function ve(Y,te){let K=Y.length;for(;--K>=0;){let z=K,ae=K-1;ae<0&&(ae=Y.length-1);for(let $=0,ue=h+g*2;$<ue;$++){let Ee=Me*$,fe=Me*($+1),E=te+z+Ee,T=te+ae+Ee,q=te+ae+fe,de=te+z+fe;je(E,T,q,de)}}}function Ve(Y,te,K){l.push(Y),l.push(te),l.push(K)}function Ue(Y,te,K){tt(Y),tt(te),tt(K);let z=s.length/3,ae=y.generateTopUV(n,s,z-3,z-2,z-1);I(ae[0]),I(ae[1]),I(ae[2])}function je(Y,te,K,z){tt(Y),tt(te),tt(z),tt(te),tt(K),tt(z);let ae=s.length/3,$=y.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);I($[0]),I($[1]),I($[3]),I($[1]),I($[2]),I($[3])}function tt(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function I(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return t0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wa[s.type]().fromJSON(s)),new i(n,e.options)}},e0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Xe(r,o),new Xe(a,l),new Xe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],x=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Xe(o,1-l),new Xe(c,1-u),new Xe(f,1-x),new Xe(v,1-p)]:[new Xe(a,1-l),new Xe(h,1-u),new Xe(d,1-x),new Xe(g,1-p)]}};function t0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fs=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rr=class i extends wr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Hn=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],x=[],v=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let m=_*u-r;x.push(m,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,m=y+c*(p+1),w=y+1+c*(p+1),M=y+1+c*p;d.push(_,m,M),d.push(m,w,M)}this.setIndex(d),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fs=class i extends It{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new W,x=new Xe;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}u+=f}for(let v=0;v<s;v++){let g=v*(n+1);for(let p=0;p<n;p++){let y=p+g,_=y,m=y+n+1,w=y+n+2,M=y+1;a.push(_,m,M),a.push(m,w,M)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ei=class i extends It{constructor(e=new An([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,x=f.holes;Ti.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=x.length;g<p;g++){let y=x[g];Ti.isClockWise(y)===!0&&(x[g]=y.reverse())}let v=Ti.triangulateShape(d,x);for(let g=0,p=x.length;g<p;g++){let y=x[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){let y=v[g],_=y[0]+u,m=y[1]+u,w=y[2]+u;n.push(_,m,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return n0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function n0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var cn=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new W,f=new W,d=[],x=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,m=0;p===0&&o===0?m=.5/t:p===n&&l===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let M=w/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+_*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(M+m,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],m=h[p][y],w=h[p+1][y],M=h[p+1][y+1];(p!==0||o>0)&&d.push(_,m,M),(p!==n-1||l<Math.PI)&&d.push(m,w,M)}this.setIndex(d),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xn=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new W,u=new W,f=new W;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let v=x/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let v=(s+1)*d+x-1,g=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,y=(s+1)*d+x;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var No=class i extends It{constructor(e=new Co(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new Xe,h=new W,u=[],f=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(d,2));function v(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),y(),p()}function g(_){h=e.getPointAt(_/t,h);let m=o.normals[_],w=o.binormals[_];for(let M=0;M<=s;M++){let R=M/s*Math.PI*2,C=Math.sin(R),b=-Math.cos(R);l.x=b*m.x+C*w.x,l.y=b*m.y+C*w.y,l.z=b*m.z+C*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let m=1;m<=s;m++){let w=(s+1)*(_-1)+(m-1),M=(s+1)*_+(m-1),R=(s+1)*_+m,C=(s+1)*(_-1)+m;x.push(w,M,C),x.push(M,R,C)}}function y(){for(let _=0;_<=t;_++)for(let m=0;m<=s;m++)c.x=_/t,c.y=m/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Pt=class extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qa=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ya=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function i0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Za=class extends Bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:r=e,a=2*t-n;break;case Xc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,l=2*n-t;break;case Xc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),v=x*x,g=v*x,p=-f*g+2*f*v-f*x,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*x+1,_=(-1-d)*g+(1.5+d)*v+.5*x,m=d*g-d*v;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[c+w]+_*o[l+w]+m*o[u+w];return r}},Ja=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},$a=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Za(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&i0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Na;var ds=class extends Qn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ho;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="color";var ja=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fo=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Qn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ho;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wf=new tl,Cr=class{constructor(e){this.manager=e!==void 0?e:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=new WeakMap,nl=class extends Cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=fr.get(o);u===void 0&&(u=[],fr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=xr("img");function l(){h(),t&&t(this);let u=fr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}fr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Pa.remove(`image:${e}`);let f=fr.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(u)}fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pa.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Bo=class extends Cr{constructor(e){super(e)}load(e,t,n,s){let r=new En,o=new nl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ir=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Oo=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hc=new wt,Tu=new W,Eu=new W,il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),Eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eu),t.updateMatrixWorld(),Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Au=new wt,so=new W,Vc=new W,Kc=class extends il{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),so.setFromMatrixPosition(e.matrixWorld),n.position.copy(so),Vc.copy(n.position),Vc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vc),n.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Au.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au,n.coordinateSystem,n.reversedDepth)}},Pr=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ko=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends il{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sl=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Mh="\\[\\]\\.:\\/",s0=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",r0="[^"+Mh.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",bh),a0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),h0=new RegExp("^"+o0+a0+l0+c0+"$"),u0=["material","materials","bones","map"],Qc=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(e){let t=h0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Qc;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var Ru=new wt,zo=class{constructor(e,t,n=0,s=1/0){this.ray=new mo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(e,t=!0,n=[]){return eh(e,this,n,t),n.sort(Cu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)eh(e[s],this,n,t);return n.sort(Cu),n}};function Cu(i,e){return i.distance-e.distance}function eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)eh(r[o],e,t,!0)}}function Sh(i,e,t,n){let s=f0(n);switch(t){case uh:return i*e;case yl:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case dh:return i*e*2/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case fh:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:case El:return Math.max(i,16)*Math.max(e,8)/4;case Sl:case Tl:return Math.max(i,8)*Math.max(e,8)/2;case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f0(i){switch(i){case ei:case ah:return{byteLength:1,components:1};case Ur:case lh:case Ci:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case ms:case gl:case Mi:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function y0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],v=u[d];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,L0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,U0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,G0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,X0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_m=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ym=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Eg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ag=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Og=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:v0,alphahash_pars_fragment:M0,alphamap_fragment:b0,alphamap_pars_fragment:S0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:E0,aomap_pars_fragment:A0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:D0,iridescence_fragment:L0,bumpmap_pars_fragment:U0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:O0,color_fragment:k0,color_pars_fragment:z0,color_pars_vertex:H0,color_vertex:V0,common:G0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:$0,colorspace_pars_fragment:K0,envmap_fragment:j0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:fm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:om,gradientmap_pars_fragment:am,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:dm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:_m,lights_fragment_begin:ym,lights_fragment_maps:vm,lights_fragment_end:Mm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Tm,map_fragment:Em,map_pars_fragment:Am,map_particle_fragment:Rm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Dm,morphcolor_vertex:Lm,morphnormal_vertex:Um,morphtarget_pars_vertex:Nm,morphtarget_vertex:Fm,normal_fragment_begin:Bm,normal_fragment_maps:Om,normal_pars_fragment:km,normal_pars_vertex:zm,normal_vertex:Hm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:$m,dithering_fragment:Km,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:og,skinning_vertex:ag,skinnormal_vertex:lg,specularmap_fragment:cg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:fg,transmission_fragment:dg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:xg,worldpos_vertex:_g,background_vert:yg,background_frag:vg,backgroundCube_vert:Mg,backgroundCube_frag:bg,cube_vert:Sg,cube_frag:wg,depth_vert:Tg,depth_frag:Eg,distanceRGBA_vert:Ag,distanceRGBA_frag:Rg,equirect_vert:Cg,equirect_frag:Ig,linedashed_vert:Pg,linedashed_frag:Dg,meshbasic_vert:Lg,meshbasic_frag:Ug,meshlambert_vert:Ng,meshlambert_frag:Fg,meshmatcap_vert:Bg,meshmatcap_frag:Og,meshnormal_vert:kg,meshnormal_frag:zg,meshphong_vert:Hg,meshphong_frag:Vg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:qg,points_vert:Yg,points_frag:Zg,shadow_vert:Jg,shadow_frag:$g,sprite_vert:Kg,sprite_frag:jg},$e={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ii={basic:{uniforms:Rn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Rn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new mt(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Rn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Rn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Rn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new mt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Rn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Rn([$e.points,$e.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Rn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Rn([$e.common,$e.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Rn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Rn([$e.sprite,$e.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Rn([$e.common,$e.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Rn([$e.lights,$e.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ii.physical={uniforms:Rn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Kl={r:0,b:0,g:0},Gs=new Jn,Qg=new wt;function e1(i,e,t,n,s,r,o){let a=new mt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function x(_){let m=_.isScene===!0?_.background:null;return m&&m.isTexture&&(m=(_.backgroundBlurriness>0?t:e).get(m)),m}function v(_){let m=!1,w=x(_);w===null?p(a,l):w&&w.isColor&&(p(w,1),m=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,m){let w=x(m);w&&(w.isCubeTexture||w.mapping===Ho)?(h===void 0&&(h=new _t(new en(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Vs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gs.copy(m.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Gs)),h.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Ut,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new _t(new Hn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Vs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,m){_.getRGB(Kl,yh(i)),n.buffers.color.setClear(Kl.r,Kl.g,Kl.b,m,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,m=1){a.set(_),l=m,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:g,dispose:y}}function t1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,N,F,Z,Q){let j=!1,le=u(Z,F,N);r!==le&&(r=le,c(r.object)),j=d(S,Z,F,Q),j&&x(S,Z,F,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,m(S,N,F,Z),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,N,F){let Z=F.wireframe===!0,Q=n[S.id];Q===void 0&&(Q={},n[S.id]=Q);let j=Q[N.id];j===void 0&&(j={},Q[N.id]=j);let le=j[Z];return le===void 0&&(le=f(l()),j[Z]=le),le}function f(S){let N=[],F=[],Z=[];for(let Q=0;Q<t;Q++)N[Q]=0,F[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:Z,object:S,attributes:{},index:null}}function d(S,N,F,Z){let Q=r.attributes,j=N.attributes,le=0,Me=F.getAttributes();for(let G in Me)if(Me[G].location>=0){let Le=Q[G],_e=j[G];if(_e===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(_e=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(_e=S.instanceColor)),Le===void 0||Le.attribute!==_e||_e&&Le.data!==_e.data)return!0;le++}return r.attributesNum!==le||r.index!==Z}function x(S,N,F,Z){let Q={},j=N.attributes,le=0,Me=F.getAttributes();for(let G in Me)if(Me[G].location>=0){let Le=j[G];Le===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Le=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Le=S.instanceColor));let _e={};_e.attribute=Le,Le&&Le.data&&(_e.data=Le.data),Q[G]=_e,le++}r.attributes=Q,r.attributesNum=le,r.index=Z}function v(){let S=r.newAttributes;for(let N=0,F=S.length;N<F;N++)S[N]=0}function g(S){p(S,0)}function p(S,N){let F=r.newAttributes,Z=r.enabledAttributes,Q=r.attributeDivisors;F[S]=1,Z[S]===0&&(i.enableVertexAttribArray(S),Z[S]=1),Q[S]!==N&&(i.vertexAttribDivisor(S,N),Q[S]=N)}function y(){let S=r.newAttributes,N=r.enabledAttributes;for(let F=0,Z=N.length;F<Z;F++)N[F]!==S[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function _(S,N,F,Z,Q,j,le){le===!0?i.vertexAttribIPointer(S,N,F,Q,j):i.vertexAttribPointer(S,N,F,Z,Q,j)}function m(S,N,F,Z){v();let Q=Z.attributes,j=F.getAttributes(),le=N.defaultAttributeValues;for(let Me in j){let G=j[Me];if(G.location>=0){let xe=Q[Me];if(xe===void 0&&(Me==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),Me==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor)),xe!==void 0){let Le=xe.normalized,_e=xe.itemSize,Pe=e.get(xe);if(Pe===void 0)continue;let Oe=Pe.buffer,be=Pe.type,Ie=Pe.bytesPerElement,oe=be===i.INT||be===i.UNSIGNED_INT||xe.gpuType===gl;if(xe.isInterleavedBufferAttribute){let se=xe.data,ve=se.stride,Ve=xe.offset;if(se.isInstancedInterleavedBuffer){for(let Ue=0;Ue<G.locationSize;Ue++)p(G.location+Ue,se.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)g(G.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let Ue=0;Ue<G.locationSize;Ue++)_(G.location+Ue,_e/G.locationSize,be,Le,ve*Ie,(Ve+_e/G.locationSize*Ue)*Ie,oe)}else{if(xe.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)p(G.location+se,xe.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let se=0;se<G.locationSize;se++)g(G.location+se);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let se=0;se<G.locationSize;se++)_(G.location+se,_e/G.locationSize,be,Le,_e*Ie,_e/G.locationSize*se*Ie,oe)}}else if(le!==void 0){let Le=le[Me];if(Le!==void 0)switch(Le.length){case 2:i.vertexAttrib2fv(G.location,Le);break;case 3:i.vertexAttrib3fv(G.location,Le);break;case 4:i.vertexAttrib4fv(G.location,Le);break;default:i.vertexAttrib1fv(G.location,Le)}}}}y()}function w(){C();for(let S in n){let N=n[S];for(let F in N){let Z=N[F];for(let Q in Z)h(Z[Q].object),delete Z[Q];delete N[F]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let F in N){let Z=N[F];for(let Q in Z)h(Z[Q].object),delete Z[Q];delete N[F]}delete n[S.id]}function R(S){for(let N in n){let F=n[N];if(F[S.id]===void 0)continue;let Z=F[S.id];for(let Q in Z)h(Z[Q].object),delete Z[Q];delete F[S.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function n1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*f[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function i1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ei&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Mi&&!C)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:m,vertexTextures:w,maxSamples:M}}function s1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ai,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,_=y*4,m=p.clippingState||null;l.value=m,m=h(x,f,_,d);for(let w=0;w!==_;++w)m[w]=t[w];p.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,m=d;_!==v;++_,m+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,m),g[m+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function r1(i){let e=new WeakMap;function t(o,a){return a===Lr?o.mapping=ks:a===pl&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lr||a===pl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new za(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var kr=4,Tf=[.125,.215,.35,.446,.526,.582],qs=20,wh=new ko,Ef=new mt,Th=null,Eh=0,Ah=0,Rh=!1,Xs=(1+Math.sqrt(5))/2,Or=1/Xs,Af=[new W(-Xs,Or,0),new W(Xs,Or,0),new W(-Or,0,Xs),new W(Or,0,Xs),new W(0,Xs,-Or),new W(0,Xs,Or),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],o1=new W,Hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=o1}=r;Th=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Th,Eh,Ah),this._renderer.xr.enabled=Rh,e.scissorTest=!1,jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Th=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Ci,format:Vn,colorSpace:Ls,depthBuffer:!1},s=Rf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a1(r)),this._blurMaterial=l1(r,e,t)}return s}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,wh)}_sceneToCubeUV(e,t,n,s,r){let l=new fn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ef),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new ln({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new _t(new en,v),p=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(Ef),p=!0);for(let _=0;_<6;_++){let m=_%3;m===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):m===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let w=this._cubeSize;jl(s,m*w,_>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ks||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;jl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,wh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Af[(s-r-1)%Af.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _t(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qs-1),v=r/x,g=isFinite(r)?1+Math.floor(h*v):qs;g>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qs}`);let p=[],y=0;for(let R=0;R<qs;++R){let C=R/v,b=Math.exp(-C*C/2);p.push(b),R===0?y+=b:R<g&&(y+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-n;let m=this._sizeLods[s],w=3*m*(s>_-kr?s-_+kr:0),M=4*(this._cubeSize-m);jl(t,w,M,3*m,2*m),l.setRenderTarget(t),l.render(u,wh)}};function a1(i){let e=[],t=[],n=[],s=i,r=i-kr+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-kr?l=Tf[o-i+kr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,v=3,g=2,p=1,y=new Float32Array(v*x*d),_=new Float32Array(g*x*d),m=new Float32Array(p*x*d);for(let M=0;M<d;M++){let R=M%3*2/3-1,C=M>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(b,v*x*M),_.set(f,g*x*M);let S=[M,M,M,M,M,M];m.set(S,p*x*M)}let w=new It;w.setAttribute("position",new kt(y,v)),w.setAttribute("uv",new kt(_,g)),w.setAttribute("faceIndex",new kt(m,p)),e.push(w),s>kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rf(i,e,t){let n=new li(i,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function l1(i,e,t){let n=new Float32Array(qs),s=new W(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Cf(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function If(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Oh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function c1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Lr||l===pl,h=l===ks||l===zs;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Hr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Hr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function h1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function u1(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,x=u.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let _=0,m=y.length;_<m;_+=3){let w=y[_+0],M=y[_+1],R=y[_+2];f.push(w,M,M,R,R,w)}}else if(x!==void 0){let y=x.array;v=x.version;for(let _=0,m=y.length/3-1;_<m;_+=3){let w=_+0,M=_+1,R=_+2;f.push(w,M,M,R,R,w)}}else return;let g=new(_h(f)?_o:xo)(f,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function f1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*o,x),t.update(d,n,x))}function h(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let g=0;for(let p=0;p<x;p++)g+=d[p];t.update(g,n,1)}function u(f,d,x,v){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,x);let p=0;for(let y=0;y<x;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function d1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function p1(i,e,t){let n=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let m=a.attributes.position.count*_,w=1;m>e.maxTextureSize&&(w=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let M=new Float32Array(m*w*4*u),R=new po(M,m,w,u);R.type=Mi,R.needsUpdate=!0;let C=_*4;for(let S=0;S<u;S++){let N=g[S],F=p[S],Z=y[S],Q=m*w*4*S;for(let j=0;j<N.count;j++){let le=j*C;d===!0&&(s.fromBufferAttribute(N,j),M[Q+le+0]=s.x,M[Q+le+1]=s.y,M[Q+le+2]=s.z,M[Q+le+3]=0),x===!0&&(s.fromBufferAttribute(F,j),M[Q+le+4]=s.x,M[Q+le+5]=s.y,M[Q+le+6]=s.z,M[Q+le+7]=0),v===!0&&(s.fromBufferAttribute(Z,j),M[Q+le+8]=s.x,M[Q+le+9]=s.y,M[Q+le+10]=s.z,M[Q+le+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Xe(m,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function m1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Jf=new En,Pf=new So(1,1),$f=new po,Kf=new Oa,jf=new vo,Df=[],Lf=[],Uf=new Float32Array(16),Nf=new Float32Array(9),Ff=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=Lf[e];t===void 0&&(t=new Int32Array(e),Lf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function g1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function v1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),mn(t,n)}}function M1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Nf.set(n),i.uniformMatrix3fv(this.addr,!1,Nf),mn(t,n)}}function b1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),mn(t,n)}}function S1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function A1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pf.compareFunction=mh,r=Pf):r=Jf,t.setTexture2D(e||r,s)}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function L1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jf,s)}function U1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$f,s)}function N1(i){switch(i){case 5126:return g1;case 35664:return x1;case 35665:return _1;case 35666:return y1;case 35674:return v1;case 35675:return M1;case 35676:return b1;case 5124:case 35670:return S1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return E1;case 5125:return A1;case 36294:return R1;case 36295:return C1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return U1}}function F1(i,e){i.uniform1fv(this.addr,e)}function B1(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function O1(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function k1(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function z1(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function H1(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V1(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G1(i,e){i.uniform1iv(this.addr,e)}function W1(i,e){i.uniform2iv(this.addr,e)}function X1(i,e){i.uniform3iv(this.addr,e)}function q1(i,e){i.uniform4iv(this.addr,e)}function Y1(i,e){i.uniform1uiv(this.addr,e)}function Z1(i,e){i.uniform2uiv(this.addr,e)}function J1(i,e){i.uniform3uiv(this.addr,e)}function $1(i,e){i.uniform4uiv(this.addr,e)}function K1(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Jf,r[o])}function j1(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kf,r[o])}function Q1(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jf,r[o])}function ex(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$f,r[o])}function tx(i){switch(i){case 5126:return F1;case 35664:return B1;case 35665:return O1;case 35666:return k1;case 35674:return z1;case 35675:return H1;case 35676:return V1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return J1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return ex}}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=N1(t.type)}},Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tx(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Bf(i,e){i.seq.push(e),i.map[e.id]=e}function nx(i,e,t){let n=i.name,s=n.length;for(Ch.lastIndex=0;;){let r=Ch.exec(n),o=Ch.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bf(t,c===void 0?new Ih(a,i,e):new Ph(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Dh(a),Bf(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);nx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Of(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ix=37297,sx=0;function rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kf=new vt;function ox(i){Rt._getMatrix(kf,Rt.workingColorSpace,i);let e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case uo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+rx(i.getShaderSource(e),a)}else return r}function ax(i,e){let t=ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lx(i,e){let t;switch(e){case ju:t="Linear";break;case Qu:t="Reinhard";break;case ef:t="Cineon";break;case dl:t="ACESFilmic";break;case nf:t="AgX";break;case sf:t="Neutral";break;case tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ql=new W;function cx(){Rt.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yo(i){return i!==""}function Hf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(dx,mx)}var px=new Map;function mx(i,e){let t=bt[e];if(t===void 0){let n=px.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(gx,xx)}function xx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _x(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function yx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case zs:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zs&&(e="ENVMAP_MODE_REFRACTION"),e}function Mx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:e="ENVMAP_BLENDING_MULTIPLY";break;case $u:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function bx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=_x(t),c=yx(t),h=vx(t),u=Mx(t),f=bx(t),d=hx(t),x=ux(r),v=s.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(g=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,ax("linearToOutputTexel",t.outputColorSpace),cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Lh(o),o=Hf(o,t),o=Vf(o,t),a=Lh(a),a=Hf(a,t),a=Vf(a,t),o=Gf(o),a=Gf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,m=y+p+a,w=Of(s,s.VERTEX_SHADER,_),M=Of(s,s.FRAGMENT_SHADER,m);s.attachShader(v,w),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(N){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(v)||"",Z=s.getShaderInfoLog(w)||"",Q=s.getShaderInfoLog(M)||"",j=F.trim(),le=Z.trim(),Me=Q.trim(),G=!0,xe=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,M);else{let Le=zf(s,w,"vertex"),_e=zf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+j+`
`+Le+`
`+_e)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(le===""||Me==="")&&(xe=!1);xe&&(N.diagnostics={runnable:G,programLog:j,vertexShader:{log:le,prefix:g},fragmentShader:{log:Me,prefix:p}})}s.deleteShader(w),s.deleteShader(M),C=new zr(s,v),b=fx(s,v)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,ix)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=M,this}var wx=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=wx++,this.code=e,this.usedTimes=0}};function Tx(i,e,t,n,s,r,o){let a=new vr,l=new Uh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,N,F,Z){let Q=F.fog,j=Z.geometry,le=b.isMeshStandardMaterial?F.environment:null,Me=(b.isMeshStandardMaterial?t:e).get(b.envMap||le),G=Me&&Me.mapping===Ho?Me.image.height:null,xe=x[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_e=Le!==void 0?Le.length:0,Pe=0;j.morphAttributes.position!==void 0&&(Pe=1),j.morphAttributes.normal!==void 0&&(Pe=2),j.morphAttributes.color!==void 0&&(Pe=3);let Oe,be,Ie,oe;if(xe){let ye=Ii[xe];Oe=ye.vertexShader,be=ye.fragmentShader}else Oe=b.vertexShader,be=b.fragmentShader,l.update(b),Ie=l.getVertexShaderID(b),oe=l.getFragmentShaderID(b);let se=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ve=Z.isInstancedMesh===!0,Ue=Z.isBatchedMesh===!0,je=!!b.map,tt=!!b.matcap,I=!!Me,Y=!!b.aoMap,te=!!b.lightMap,K=!!b.bumpMap,z=!!b.normalMap,ae=!!b.displacementMap,$=!!b.emissiveMap,ue=!!b.metalnessMap,Ee=!!b.roughnessMap,fe=b.anisotropy>0,E=b.clearcoat>0,T=b.dispersion>0,q=b.iridescence>0,de=b.sheen>0,Te=b.transmission>0,me=fe&&!!b.anisotropyMap,Ge=E&&!!b.clearcoatMap,ze=E&&!!b.clearcoatNormalMap,Ke=E&&!!b.clearcoatRoughnessMap,Ze=q&&!!b.iridescenceMap,Ne=q&&!!b.iridescenceThicknessMap,We=de&&!!b.sheenColorMap,it=de&&!!b.sheenRoughnessMap,Qe=!!b.specularMap,qe=!!b.specularColorMap,at=!!b.specularIntensityMap,J=Te&&!!b.transmissionMap,Fe=Te&&!!b.thicknessMap,A=!!b.gradientMap,k=!!b.alphaMap,L=b.alphaTest>0,D=!!b.alphaHash,B=!!b.extensions,X=Yi;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(X=i.toneMapping);let re={shaderID:xe,shaderType:b.type,shaderName:b.name,vertexShader:Oe,fragmentShader:be,defines:b.defines,customVertexShaderID:Ie,customFragmentShaderID:oe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ue,batchingColor:Ue&&Z._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&Z.instanceColor!==null,instancingMorph:Ve&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ls,alphaToCoverage:!!b.alphaToCoverage,map:je,matcap:tt,envMap:I,envMapMode:I&&Me.mapping,envMapCubeUVHeight:G,aoMap:Y,lightMap:te,bumpMap:K,normalMap:z,displacementMap:f&&ae,emissiveMap:$,normalMapObjectSpace:z&&b.normalMapType===lf,normalMapTangentSpace:z&&b.normalMapType===ph,metalnessMap:ue,roughnessMap:Ee,anisotropy:fe,anisotropyMap:me,clearcoat:E,clearcoatMap:Ge,clearcoatNormalMap:ze,clearcoatRoughnessMap:Ke,dispersion:T,iridescence:q,iridescenceMap:Ze,iridescenceThicknessMap:Ne,sheen:de,sheenColorMap:We,sheenRoughnessMap:it,specularMap:Qe,specularColorMap:qe,specularIntensityMap:at,transmission:Te,transmissionMap:J,thicknessMap:Fe,gradientMap:A,opaque:b.transparent===!1&&b.blending===Ps&&b.alphaToCoverage===!1,alphaMap:k,alphaTest:L,alphaHash:D,combine:b.combine,mapUv:je&&v(b.map.channel),aoMapUv:Y&&v(b.aoMap.channel),lightMapUv:te&&v(b.lightMap.channel),bumpMapUv:K&&v(b.bumpMap.channel),normalMapUv:z&&v(b.normalMap.channel),displacementMapUv:ae&&v(b.displacementMap.channel),emissiveMapUv:$&&v(b.emissiveMap.channel),metalnessMapUv:ue&&v(b.metalnessMap.channel),roughnessMapUv:Ee&&v(b.roughnessMap.channel),anisotropyMapUv:me&&v(b.anisotropyMap.channel),clearcoatMapUv:Ge&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ze&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ke&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:it&&v(b.sheenRoughnessMap.channel),specularMapUv:Qe&&v(b.specularMap.channel),specularColorMapUv:qe&&v(b.specularColorMap.channel),specularIntensityMapUv:at&&v(b.specularIntensityMap.channel),transmissionMapUv:J&&v(b.transmissionMap.channel),thicknessMapUv:Fe&&v(b.thicknessMap.channel),alphaMapUv:k&&v(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(z||fe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!j.attributes.uv&&(je||k),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:Z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:X,decodeVideoTexture:je&&b.map.isVideoTexture===!0&&Rt.getTransfer(b.map.colorSpace)===Ut,decodeVideoTextureEmissive:$&&b.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(b.emissiveMap.colorSpace)===Ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rn,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:B&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B&&b.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)S.push(N),S.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(y(S,b),_(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function m(b){let S=x[b.type],N;if(S){let F=Ii[S];N=yf.clone(F.uniforms)}else N=b.uniforms;return N}function w(b,S){let N;for(let F=0,Z=h.length;F<Z;F++){let Q=h[F];if(Q.cacheKey===S){N=Q,++N.usedTimes;break}}return N===void 0&&(N=new Sx(i,S,b,r),h.push(N)),N}function M(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:m,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:C}}function Ex(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ax(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,x,v,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:v,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,x,v,g){let p=o(u,f,d,x,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,x,v,g){let p=o(u,f,d,x,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Ax),n.length>1&&n.sort(f||Xf),s.length>1&&s.sort(f||Xf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Rx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qf,i.set(n,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new mt};break;case"SpotLight":t={position:new W,direction:new W,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Ix(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Px=0;function Dx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lx(i){let e=new Cx,t=Ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new wt,o=new wt;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,x=0,v=0,g=0,p=0,y=0,_=0,m=0,w=0,M=0,R=0;c.sort(Dx);for(let b=0,S=c.length;b<S;b++){let N=c[b],F=N.color,Z=N.intensity,Q=N.distance,j=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=F.r*Z,u+=F.g*Z,f+=F.b*Z;else if(N.isLightProbe){for(let le=0;le<9;le++)n.probe[le].addScaledVector(N.sh.coefficients[le],Z);R++}else if(N.isDirectionalLight){let le=e.get(N);if(le.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Me=N.shadow,G=t.get(N);G.shadowIntensity=Me.intensity,G.shadowBias=Me.bias,G.shadowNormalBias=Me.normalBias,G.shadowRadius=Me.radius,G.shadowMapSize=Me.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=N.shadow.matrix,y++}n.directional[d]=le,d++}else if(N.isSpotLight){let le=e.get(N);le.position.setFromMatrixPosition(N.matrixWorld),le.color.copy(F).multiplyScalar(Z),le.distance=Q,le.coneCos=Math.cos(N.angle),le.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),le.decay=N.decay,n.spot[v]=le;let Me=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,Me.updateMatrices(N),N.castShadow&&M++),n.spotLightMatrix[v]=Me.matrix,N.castShadow){let G=t.get(N);G.shadowIntensity=Me.intensity,G.shadowBias=Me.bias,G.shadowNormalBias=Me.normalBias,G.shadowRadius=Me.radius,G.shadowMapSize=Me.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=j,m++}v++}else if(N.isRectAreaLight){let le=e.get(N);le.color.copy(F).multiplyScalar(Z),le.halfWidth.set(N.width*.5,0,0),le.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=le,g++}else if(N.isPointLight){let le=e.get(N);if(le.color.copy(N.color).multiplyScalar(N.intensity),le.distance=N.distance,le.decay=N.decay,N.castShadow){let Me=N.shadow,G=t.get(N);G.shadowIntensity=Me.intensity,G.shadowBias=Me.bias,G.shadowNormalBias=Me.normalBias,G.shadowRadius=Me.radius,G.shadowMapSize=Me.mapSize,G.shadowCameraNear=Me.camera.near,G.shadowCameraFar=Me.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=j,n.pointShadowMatrix[x]=N.shadow.matrix,_++}n.point[x]=le,x++}else if(N.isHemisphereLight){let le=e.get(N);le.skyColor.copy(N.color).multiplyScalar(Z),le.groundColor.copy(N.groundColor).multiplyScalar(Z),n.hemi[p]=le,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==m||C.numSpotMaps!==w||C.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=m+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=R,C.directionalLength=d,C.pointLength=x,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=m,C.numSpotMaps=w,C.numLightProbes=R,n.version=Px++)}function l(c,h){let u=0,f=0,d=0,x=0,v=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let m=n.directional[u];m.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(g),u++}else if(_.isSpotLight){let m=n.spot[d];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let m=n.rectArea[x];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),m.halfWidth.set(_.width*.5,0,0),m.halfHeight.set(0,_.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let m=n.point[f];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let m=n.hemi[v];m.direction.setFromMatrixPosition(_.matrixWorld),m.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Yf(i){let e=new Lx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ux(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yf(i),e.set(s,[a])):r>=o.length?(a=new Yf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bx(i,e,t){let n=new Sr,s=new Xe,r=new Xe,o=new Dt,a=new qa({depthPacking:af}),l=new Ya,c={},h=t.maxTextureSize,u={[Gi]:Mn,[Mn]:Gi,[rn]:rn},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Nx,fragmentShader:Fx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new It;x.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _t(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nh;let p=this.type;this.render=function(M,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Z=p!==Ai&&this.type===Ai,Q=p===Ai&&this.type!==Ai;for(let j=0,le=M.length;j<le;j++){let Me=M[j],G=Me.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let xe=G.getFrameExtents();if(s.multiply(xe),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xe.x),s.x=r.x*xe.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xe.y),s.y=r.y*xe.y,G.mapSize.y=r.y)),G.map===null||Z===!0||Q===!0){let _e=this.type!==Ai?{minFilter:zn,magFilter:zn}:{};G.map!==null&&G.map.dispose(),G.map=new li(s.x,s.y,_e),G.map.texture.name=Me.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let Le=G.getViewportCount();for(let _e=0;_e<Le;_e++){let Pe=G.getViewport(_e);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),F.viewport(o),G.updateMatrices(Me,_e),n=G.getFrustum(),m(R,C,G.camera,Me,this.type)}G.isPointLightShadow!==!0&&this.type===Ai&&y(G,C),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,S,N)};function y(M,R){let C=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new li(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(R,null,C,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(R,null,C,d,v,null)}function _(M,R,C,b){let S=null,N=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)S=N;else if(S=C.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=S.uuid,Z=R.uuid,Q=c[F];Q===void 0&&(Q={},c[F]=Q);let j=Q[Z];j===void 0&&(j=S.clone(),Q[Z]=j,R.addEventListener("dispose",w)),S=j}if(S.visible=R.visible,S.wireframe=R.wireframe,b===Ai?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=C}return S}function m(M,R,C,b,S){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===Ai)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let Z=e.update(M),Q=M.material;if(Array.isArray(Q)){let j=Z.groups;for(let le=0,Me=j.length;le<Me;le++){let G=j[le],xe=Q[G.materialIndex];if(xe&&xe.visible){let Le=_(M,xe,b,S);M.onBeforeShadow(i,M,R,C,Z,Le,G),i.renderBufferDirect(C,null,Z,Le,M,G),M.onAfterShadow(i,M,R,C,Z,Le,G)}}}else if(Q.visible){let j=_(M,Q,b,S);M.onBeforeShadow(i,M,R,C,Z,j,null),i.renderBufferDirect(C,null,Z,j,M,null),M.onAfterShadow(i,M,R,C,Z,j,null)}}let F=M.children;for(let Z=0,Q=F.length;Z<Q;Z++)m(F[Z],R,C,b,S)}function w(M){M.target.removeEventListener("dispose",w);for(let C in c){let b=c[C],S=M.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var Ox={[ol]:al,[ll]:ul,[cl]:fl,[Ds]:hl,[al]:ol,[ul]:ll,[fl]:cl,[hl]:Ds};function kx(i,e){function t(){let J=!1,Fe=new Dt,A=null,k=new Dt(0,0,0,0);return{setMask:function(L){A!==L&&!J&&(i.colorMask(L,L,L,L),A=L)},setLocked:function(L){J=L},setClear:function(L,D,B,X,re){re===!0&&(L*=X,D*=X,B*=X),Fe.set(L,D,B,X),k.equals(Fe)===!1&&(i.clearColor(L,D,B,X),k.copy(Fe))},reset:function(){J=!1,A=null,k.set(-1,0,0,0)}}}function n(){let J=!1,Fe=!1,A=null,k=null,L=null;return{setReversed:function(D){if(Fe!==D){let B=e.get("EXT_clip_control");D?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),Fe=D;let X=L;L=null,this.setClear(X)}},getReversed:function(){return Fe},setTest:function(D){D?se(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(D){A!==D&&!J&&(i.depthMask(D),A=D)},setFunc:function(D){if(Fe&&(D=Ox[D]),k!==D){switch(D){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}k=D}},setLocked:function(D){J=D},setClear:function(D){L!==D&&(Fe&&(D=1-D),i.clearDepth(D),L=D)},reset:function(){J=!1,A=null,k=null,L=null,Fe=!1}}}function s(){let J=!1,Fe=null,A=null,k=null,L=null,D=null,B=null,X=null,re=null;return{setTest:function(ye){J||(ye?se(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(ye){Fe!==ye&&!J&&(i.stencilMask(ye),Fe=ye)},setFunc:function(ye,He,U){(A!==ye||k!==He||L!==U)&&(i.stencilFunc(ye,He,U),A=ye,k=He,L=U)},setOp:function(ye,He,U){(D!==ye||B!==He||X!==U)&&(i.stencilOp(ye,He,U),D=ye,B=He,X=U)},setLocked:function(ye){J=ye},setClear:function(ye){re!==ye&&(i.clearStencil(ye),re=ye)},reset:function(){J=!1,Fe=null,A=null,k=null,L=null,D=null,B=null,X=null,re=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],x=null,v=!1,g=null,p=null,y=null,_=null,m=null,w=null,M=null,R=new mt(0,0,0),C=0,b=!1,S=null,N=null,F=null,Z=null,Q=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,Me=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(G)[1]),le=Me>=1):G.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),le=Me>=2);let xe=null,Le={},_e=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Oe=new Dt().fromArray(_e),be=new Dt().fromArray(Pe);function Ie(J,Fe,A,k){let L=new Uint8Array(4),D=i.createTexture();i.bindTexture(J,D),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let B=0;B<A;B++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Fe,0,i.RGBA,1,1,k,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(Fe+B,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return D}let oe={};oe[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Ds),K(!1),z(th),se(i.CULL_FACE),Y(qi);function se(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function ve(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function Ve(J,Fe){return u[J]!==Fe?(i.bindFramebuffer(J,Fe),u[J]=Fe,J===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Fe),J===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Fe),!0):!1}function Ue(J,Fe){let A=d,k=!1;if(J){A=f.get(Fe),A===void 0&&(A=[],f.set(Fe,A));let L=J.textures;if(A.length!==L.length||A[0]!==i.COLOR_ATTACHMENT0){for(let D=0,B=L.length;D<B;D++)A[D]=i.COLOR_ATTACHMENT0+D;A.length=L.length,k=!0}}else A[0]!==i.BACK&&(A[0]=i.BACK,k=!0);k&&i.drawBuffers(A)}function je(J){return x!==J?(i.useProgram(J),x=J,!0):!1}let tt={[ls]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};tt[Nu]=i.MIN,tt[Fu]=i.MAX;let I={[Bu]:i.ZERO,[Ou]:i.ONE,[ku]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[zu]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Vu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(J,Fe,A,k,L,D,B,X,re,ye){if(J===qi){v===!0&&(ve(i.BLEND),v=!1);return}if(v===!1&&(se(i.BLEND),v=!0),J!==Du){if(J!==g||ye!==b){if((p!==ls||m!==ls)&&(i.blendEquation(i.FUNC_ADD),p=ls,m=ls),ye)switch(J){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}y=null,_=null,w=null,M=null,R.set(0,0,0),C=0,g=J,b=ye}return}L=L||Fe,D=D||A,B=B||k,(Fe!==p||L!==m)&&(i.blendEquationSeparate(tt[Fe],tt[L]),p=Fe,m=L),(A!==y||k!==_||D!==w||B!==M)&&(i.blendFuncSeparate(I[A],I[k],I[D],I[B]),y=A,_=k,w=D,M=B),(X.equals(R)===!1||re!==C)&&(i.blendColor(X.r,X.g,X.b,re),R.copy(X),C=re),g=J,b=!1}function te(J,Fe){J.side===rn?ve(i.CULL_FACE):se(i.CULL_FACE);let A=J.side===Mn;Fe&&(A=!A),K(A),J.blending===Ps&&J.transparent===!1?Y(qi):Y(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let k=J.stencilWrite;a.setTest(k),k&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),$(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(J){S!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),S=J)}function z(J){J!==Iu?(se(i.CULL_FACE),J!==N&&(J===th?i.cullFace(i.BACK):J===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),N=J}function ae(J){J!==F&&(le&&i.lineWidth(J),F=J)}function $(J,Fe,A){J?(se(i.POLYGON_OFFSET_FILL),(Z!==Fe||Q!==A)&&(i.polygonOffset(Fe,A),Z=Fe,Q=A)):ve(i.POLYGON_OFFSET_FILL)}function ue(J){J?se(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Ee(J){J===void 0&&(J=i.TEXTURE0+j-1),xe!==J&&(i.activeTexture(J),xe=J)}function fe(J,Fe,A){A===void 0&&(xe===null?A=i.TEXTURE0+j-1:A=xe);let k=Le[A];k===void 0&&(k={type:void 0,texture:void 0},Le[A]=k),(k.type!==J||k.texture!==Fe)&&(xe!==A&&(i.activeTexture(A),xe=A),i.bindTexture(J,Fe||oe[J]),k.type=J,k.texture=Fe)}function E(){let J=Le[xe];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function de(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Te(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ze(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ke(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ze(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ne(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function We(J){Oe.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),Oe.copy(J))}function it(J){be.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),be.copy(J))}function Qe(J,Fe){let A=c.get(Fe);A===void 0&&(A=new WeakMap,c.set(Fe,A));let k=A.get(J);k===void 0&&(k=i.getUniformBlockIndex(Fe,J.name),A.set(J,k))}function qe(J,Fe){let k=c.get(Fe).get(J);l.get(Fe)!==k&&(i.uniformBlockBinding(Fe,k,J.__bindingPointIndex),l.set(Fe,k))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xe=null,Le={},u={},f=new WeakMap,d=[],x=null,v=!1,g=null,p=null,y=null,_=null,m=null,w=null,M=null,R=new mt(0,0,0),C=0,b=!1,S=null,N=null,F=null,Z=null,Q=null,Oe.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:ve,bindFramebuffer:Ve,drawBuffers:Ue,useProgram:je,setBlending:Y,setMaterial:te,setFlipSided:K,setCullFace:z,setLineWidth:ae,setPolygonOffset:$,setScissorTest:ue,activeTexture:Ee,bindTexture:fe,unbindTexture:E,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:Ze,texImage3D:Ne,updateUBOMapping:Qe,uniformBlockBinding:qe,texStorage2D:ze,texStorage3D:Ke,texSubImage2D:de,texSubImage3D:Te,compressedTexSubImage2D:me,compressedTexSubImage3D:Ge,scissor:We,viewport:it,reset:at}}function zx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,T){return d?new OffscreenCanvas(E,T):xr("canvas")}function v(E,T,q){let de=1,Te=fe(E);if((Te.width>q||Te.height>q)&&(de=q/Math.max(Te.width,Te.height)),de<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let me=Math.floor(de*Te.width),Ge=Math.floor(de*Te.height);u===void 0&&(u=x(me,Ge));let ze=T?x(me,Ge):u;return ze.width=me,ze.height=Ge,ze.getContext("2d").drawImage(E,0,0,me,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+me+"x"+Ge+")."),ze}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,T,q,de,Te=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let me=T;if(T===i.RED&&(q===i.FLOAT&&(me=i.R32F),q===i.HALF_FLOAT&&(me=i.R16F),q===i.UNSIGNED_BYTE&&(me=i.R8)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(me=i.R8UI),q===i.UNSIGNED_SHORT&&(me=i.R16UI),q===i.UNSIGNED_INT&&(me=i.R32UI),q===i.BYTE&&(me=i.R8I),q===i.SHORT&&(me=i.R16I),q===i.INT&&(me=i.R32I)),T===i.RG&&(q===i.FLOAT&&(me=i.RG32F),q===i.HALF_FLOAT&&(me=i.RG16F),q===i.UNSIGNED_BYTE&&(me=i.RG8)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(me=i.RG8UI),q===i.UNSIGNED_SHORT&&(me=i.RG16UI),q===i.UNSIGNED_INT&&(me=i.RG32UI),q===i.BYTE&&(me=i.RG8I),q===i.SHORT&&(me=i.RG16I),q===i.INT&&(me=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(me=i.RGB8UI),q===i.UNSIGNED_SHORT&&(me=i.RGB16UI),q===i.UNSIGNED_INT&&(me=i.RGB32UI),q===i.BYTE&&(me=i.RGB8I),q===i.SHORT&&(me=i.RGB16I),q===i.INT&&(me=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),q===i.UNSIGNED_INT&&(me=i.RGBA32UI),q===i.BYTE&&(me=i.RGBA8I),q===i.SHORT&&(me=i.RGBA16I),q===i.INT&&(me=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),T===i.RGBA){let Ge=Te?uo:Rt.getTransfer(de);q===i.FLOAT&&(me=i.RGBA32F),q===i.HALF_FLOAT&&(me=i.RGBA16F),q===i.UNSIGNED_BYTE&&(me=Ge===Ut?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function m(E,T){let q;return E?T===null||T===ms||T===Nr?q=i.DEPTH24_STENCIL8:T===Mi?q=i.DEPTH32F_STENCIL8:T===Ur&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ms||T===Nr?q=i.DEPTH_COMPONENT24:T===Mi?q=i.DEPTH_COMPONENT32F:T===Ur&&(q=i.DEPTH_COMPONENT16),q}function w(E,T){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==zn&&E.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function M(E){let T=E.target;T.removeEventListener("dispose",M),C(T),T.isVideoTexture&&h.delete(T)}function R(E){let T=E.target;T.removeEventListener("dispose",R),S(T)}function C(E){let T=n.get(E);if(T.__webglInit===void 0)return;let q=E.source,de=f.get(q);if(de){let Te=de[T.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&b(E),Object.keys(de).length===0&&f.delete(q)}n.remove(E)}function b(E){let T=n.get(E);i.deleteTexture(T.__webglTexture);let q=E.source,de=f.get(q);delete de[T.__cacheKey],o.memory.textures--}function S(E){let T=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let Te=0;Te<T.__webglFramebuffer[de].length;Te++)i.deleteFramebuffer(T.__webglFramebuffer[de][Te]);else i.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)i.deleteFramebuffer(T.__webglFramebuffer[de]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=E.textures;for(let de=0,Te=q.length;de<Te;de++){let me=n.get(q[de]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(q[de])}n.remove(E)}let N=0;function F(){N=0}function Z(){let E=N;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),N+=1,E}function Q(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function j(E,T){let q=n.get(E);if(E.isVideoTexture&&ue(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&q.__version!==E.version){let de=E.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(q,E,T);return}}else E.isExternalTexture&&(q.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function le(E,T){let q=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){oe(q,E,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function Me(E,T){let q=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){oe(q,E,T);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function G(E,T){let q=n.get(E);if(E.version>0&&q.__version!==E.version){se(q,E,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let xe={[kn]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},Le={[zn]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},_e={[cf]:i.NEVER,[mf]:i.ALWAYS,[hf]:i.LESS,[mh]:i.LEQUAL,[uf]:i.EQUAL,[pf]:i.GEQUAL,[ff]:i.GREATER,[df]:i.NOTEQUAL};function Pe(E,T){if(T.type===Mi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===ml||T.magFilter===Vo||T.magFilter===Ri||T.minFilter===vn||T.minFilter===ml||T.minFilter===Vo||T.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,xe[T.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,xe[T.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,xe[T.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Le[T.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Le[T.minFilter]),T.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,_e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zn||T.minFilter!==Vo&&T.minFilter!==Ri||T.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(E,T){let q=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",M));let de=T.source,Te=f.get(de);Te===void 0&&(Te={},f.set(de,Te));let me=Q(T);if(me!==E.__cacheKey){Te[me]===void 0&&(Te[me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),Te[me].usedTimes++;let Ge=Te[E.__cacheKey];Ge!==void 0&&(Te[E.__cacheKey].usedTimes--,Ge.usedTimes===0&&b(T)),E.__cacheKey=me,E.__webglTexture=Te[me].texture}return q}function be(E,T,q){return Math.floor(Math.floor(E/q)/T)}function Ie(E,T,q,de){let me=E.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,de,T.data);else{me.sort((Ne,We)=>Ne.start-We.start);let Ge=0;for(let Ne=1;Ne<me.length;Ne++){let We=me[Ge],it=me[Ne],Qe=We.start+We.count,qe=be(it.start,T.width,4),at=be(We.start,T.width,4);it.start<=Qe+1&&qe===at&&be(it.start+it.count-1,T.width,4)===qe?We.count=Math.max(We.count,it.start+it.count-We.start):(++Ge,me[Ge]=it)}me.length=Ge+1;let ze=i.getParameter(i.UNPACK_ROW_LENGTH),Ke=i.getParameter(i.UNPACK_SKIP_PIXELS),Ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ne=0,We=me.length;Ne<We;Ne++){let it=me[Ne],Qe=Math.floor(it.start/4),qe=Math.ceil(it.count/4),at=Qe%T.width,J=Math.floor(Qe/T.width),Fe=qe,A=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,at,J,Fe,A,q,de,T.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ze),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ze)}}function oe(E,T,q){let de=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=i.TEXTURE_3D);let Te=Oe(E,T),me=T.source;t.bindTexture(de,E.__webglTexture,i.TEXTURE0+q);let Ge=n.get(me);if(me.version!==Ge.__version||Te===!0){t.activeTexture(i.TEXTURE0+q);let ze=Rt.getPrimaries(Rt.workingColorSpace),Ke=T.colorSpace===Zi?null:Rt.getPrimaries(T.colorSpace),Ze=T.colorSpace===Zi||ze===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Ne=v(T.image,!1,s.maxTextureSize);Ne=Ee(T,Ne);let We=r.convert(T.format,T.colorSpace),it=r.convert(T.type),Qe=_(T.internalFormat,We,it,T.colorSpace,T.isVideoTexture);Pe(de,T);let qe,at=T.mipmaps,J=T.isVideoTexture!==!0,Fe=Ge.__version===void 0||Te===!0,A=me.dataReady,k=w(T,Ne);if(T.isDepthTexture)Qe=m(T.format===Fr,T.type),Fe&&(J?t.texStorage2D(i.TEXTURE_2D,1,Qe,Ne.width,Ne.height):t.texImage2D(i.TEXTURE_2D,0,Qe,Ne.width,Ne.height,0,We,it,null));else if(T.isDataTexture)if(at.length>0){J&&Fe&&t.texStorage2D(i.TEXTURE_2D,k,Qe,at[0].width,at[0].height);for(let L=0,D=at.length;L<D;L++)qe=at[L],J?A&&t.texSubImage2D(i.TEXTURE_2D,L,0,0,qe.width,qe.height,We,it,qe.data):t.texImage2D(i.TEXTURE_2D,L,Qe,qe.width,qe.height,0,We,it,qe.data);T.generateMipmaps=!1}else J?(Fe&&t.texStorage2D(i.TEXTURE_2D,k,Qe,Ne.width,Ne.height),A&&Ie(T,Ne,We,it)):t.texImage2D(i.TEXTURE_2D,0,Qe,Ne.width,Ne.height,0,We,it,Ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){J&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,Qe,at[0].width,at[0].height,Ne.depth);for(let L=0,D=at.length;L<D;L++)if(qe=at[L],T.format!==Vn)if(We!==null)if(J){if(A)if(T.layerUpdates.size>0){let B=Sh(qe.width,qe.height,T.format,T.type);for(let X of T.layerUpdates){let re=qe.data.subarray(X*B/qe.data.BYTES_PER_ELEMENT,(X+1)*B/qe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,X,qe.width,qe.height,1,We,re)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,0,qe.width,qe.height,Ne.depth,We,qe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,L,Qe,qe.width,qe.height,Ne.depth,0,qe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?A&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,0,qe.width,qe.height,Ne.depth,We,it,qe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,L,Qe,qe.width,qe.height,Ne.depth,0,We,it,qe.data)}else{J&&Fe&&t.texStorage2D(i.TEXTURE_2D,k,Qe,at[0].width,at[0].height);for(let L=0,D=at.length;L<D;L++)qe=at[L],T.format!==Vn?We!==null?J?A&&t.compressedTexSubImage2D(i.TEXTURE_2D,L,0,0,qe.width,qe.height,We,qe.data):t.compressedTexImage2D(i.TEXTURE_2D,L,Qe,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?A&&t.texSubImage2D(i.TEXTURE_2D,L,0,0,qe.width,qe.height,We,it,qe.data):t.texImage2D(i.TEXTURE_2D,L,Qe,qe.width,qe.height,0,We,it,qe.data)}else if(T.isDataArrayTexture)if(J){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,Qe,Ne.width,Ne.height,Ne.depth),A)if(T.layerUpdates.size>0){let L=Sh(Ne.width,Ne.height,T.format,T.type);for(let D of T.layerUpdates){let B=Ne.data.subarray(D*L/Ne.data.BYTES_PER_ELEMENT,(D+1)*L/Ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,D,Ne.width,Ne.height,1,We,it,B)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,We,it,Ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Qe,Ne.width,Ne.height,Ne.depth,0,We,it,Ne.data);else if(T.isData3DTexture)J?(Fe&&t.texStorage3D(i.TEXTURE_3D,k,Qe,Ne.width,Ne.height,Ne.depth),A&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,We,it,Ne.data)):t.texImage3D(i.TEXTURE_3D,0,Qe,Ne.width,Ne.height,Ne.depth,0,We,it,Ne.data);else if(T.isFramebufferTexture){if(Fe)if(J)t.texStorage2D(i.TEXTURE_2D,k,Qe,Ne.width,Ne.height);else{let L=Ne.width,D=Ne.height;for(let B=0;B<k;B++)t.texImage2D(i.TEXTURE_2D,B,Qe,L,D,0,We,it,null),L>>=1,D>>=1}}else if(at.length>0){if(J&&Fe){let L=fe(at[0]);t.texStorage2D(i.TEXTURE_2D,k,Qe,L.width,L.height)}for(let L=0,D=at.length;L<D;L++)qe=at[L],J?A&&t.texSubImage2D(i.TEXTURE_2D,L,0,0,We,it,qe):t.texImage2D(i.TEXTURE_2D,L,Qe,We,it,qe);T.generateMipmaps=!1}else if(J){if(Fe){let L=fe(Ne);t.texStorage2D(i.TEXTURE_2D,k,Qe,L.width,L.height)}A&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,We,it,Ne)}else t.texImage2D(i.TEXTURE_2D,0,Qe,We,it,Ne);g(T)&&p(de),Ge.__version=me.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function se(E,T,q){if(T.image.length!==6)return;let de=Oe(E,T),Te=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+q);let me=n.get(Te);if(Te.version!==me.__version||de===!0){t.activeTexture(i.TEXTURE0+q);let Ge=Rt.getPrimaries(Rt.workingColorSpace),ze=T.colorSpace===Zi?null:Rt.getPrimaries(T.colorSpace),Ke=T.colorSpace===Zi||Ge===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let Ze=T.isCompressedTexture||T.image[0].isCompressedTexture,Ne=T.image[0]&&T.image[0].isDataTexture,We=[];for(let D=0;D<6;D++)!Ze&&!Ne?We[D]=v(T.image[D],!0,s.maxCubemapSize):We[D]=Ne?T.image[D].image:T.image[D],We[D]=Ee(T,We[D]);let it=We[0],Qe=r.convert(T.format,T.colorSpace),qe=r.convert(T.type),at=_(T.internalFormat,Qe,qe,T.colorSpace),J=T.isVideoTexture!==!0,Fe=me.__version===void 0||de===!0,A=Te.dataReady,k=w(T,it);Pe(i.TEXTURE_CUBE_MAP,T);let L;if(Ze){J&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,k,at,it.width,it.height);for(let D=0;D<6;D++){L=We[D].mipmaps;for(let B=0;B<L.length;B++){let X=L[B];T.format!==Vn?Qe!==null?J?A&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,B,0,0,X.width,X.height,Qe,X.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,B,at,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,B,0,0,X.width,X.height,Qe,qe,X.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,B,at,X.width,X.height,0,Qe,qe,X.data)}}}else{if(L=T.mipmaps,J&&Fe){L.length>0&&k++;let D=fe(We[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,k,at,D.width,D.height)}for(let D=0;D<6;D++)if(Ne){J?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,We[D].width,We[D].height,Qe,qe,We[D].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,at,We[D].width,We[D].height,0,Qe,qe,We[D].data);for(let B=0;B<L.length;B++){let re=L[B].image[D].image;J?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,B+1,0,0,re.width,re.height,Qe,qe,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,B+1,at,re.width,re.height,0,Qe,qe,re.data)}}else{J?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,Qe,qe,We[D]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,at,Qe,qe,We[D]);for(let B=0;B<L.length;B++){let X=L[B];J?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,B+1,0,0,Qe,qe,X.image[D]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,B+1,at,Qe,qe,X.image[D])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),me.__version=Te.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function ve(E,T,q,de,Te,me){let Ge=r.convert(q.format,q.colorSpace),ze=r.convert(q.type),Ke=_(q.internalFormat,Ge,ze,q.colorSpace),Ze=n.get(T),Ne=n.get(q);if(Ne.__renderTarget=T,!Ze.__hasExternalTextures){let We=Math.max(1,T.width>>me),it=Math.max(1,T.height>>me);Te===i.TEXTURE_3D||Te===i.TEXTURE_2D_ARRAY?t.texImage3D(Te,me,Ke,We,it,T.depth,0,Ge,ze,null):t.texImage2D(Te,me,Ke,We,it,0,Ge,ze,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),$(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Te,Ne.__webglTexture,0,ae(T)):(Te===i.TEXTURE_2D||Te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,Te,Ne.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(E,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,E),T.depthBuffer){let de=T.depthTexture,Te=de&&de.isDepthTexture?de.type:null,me=m(T.stencilBuffer,Te),Ge=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=ae(T);$(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,me,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,E)}else{let de=T.textures;for(let Te=0;Te<de.length;Te++){let me=de[Te],Ge=r.convert(me.format,me.colorSpace),ze=r.convert(me.type),Ke=_(me.internalFormat,Ge,ze,me.colorSpace),Ze=ae(T);q&&$(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ke,T.width,T.height):$(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Ke,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ke,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(E,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let de=n.get(T.depthTexture);de.__renderTarget=T,(!de.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);let Te=de.__webglTexture,me=ae(T);if(T.depthTexture.format===mr)$(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Te,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Te,0);else if(T.depthTexture.format===Fr)$(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Te,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Te,0);else throw new Error("Unknown depthTexture format")}function je(E){let T=n.get(E),q=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let de=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let Te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",Te)};de.addEventListener("dispose",Te),T.__depthDisposeCallback=Te}T.__boundDepthTexture=de}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let de=E.texture.mipmaps;de&&de.length>0?Ue(T.__webglFramebuffer[0],E):Ue(T.__webglFramebuffer,E)}else if(q){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=i.createRenderbuffer(),Ve(T.__webglDepthbuffer[de],E,!1);else{let Te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,me)}}else{let de=E.texture.mipmaps;if(de&&de.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ve(T.__webglDepthbuffer,E,!1);else{let Te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,me)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(E,T,q){let de=n.get(E);T!==void 0&&ve(de.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&je(E)}function I(E){let T=E.texture,q=n.get(E),de=n.get(T);E.addEventListener("dispose",R);let Te=E.textures,me=E.isWebGLCubeRenderTarget===!0,Ge=Te.length>1;if(Ge||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=T.version,o.memory.textures++),me){q.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[ze]=[];for(let Ke=0;Ke<T.mipmaps.length;Ke++)q.__webglFramebuffer[ze][Ke]=i.createFramebuffer()}else q.__webglFramebuffer[ze]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ze=0;ze<T.mipmaps.length;ze++)q.__webglFramebuffer[ze]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let ze=0,Ke=Te.length;ze<Ke;ze++){let Ze=n.get(Te[ze]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&$(E)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ze=0;ze<Te.length;ze++){let Ke=Te[ze];q.__webglColorRenderbuffer[ze]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ze]);let Ze=r.convert(Ke.format,Ke.colorSpace),Ne=r.convert(Ke.type),We=_(Ke.internalFormat,Ze,Ne,Ke.colorSpace,E.isXRRenderTarget===!0),it=ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,We,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,q.__webglColorRenderbuffer[ze])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(q.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,T);for(let ze=0;ze<6;ze++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ke=0;Ke<T.mipmaps.length;Ke++)ve(q.__webglFramebuffer[ze][Ke],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ke);else ve(q.__webglFramebuffer[ze],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let ze=0,Ke=Te.length;ze<Ke;ze++){let Ze=Te[ze],Ne=n.get(Ze),We=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(We=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(We,Ne.__webglTexture),Pe(We,Ze),ve(q.__webglFramebuffer,E,Ze,i.COLOR_ATTACHMENT0+ze,We,0),g(Ze)&&p(We)}t.unbindTexture()}else{let ze=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ze=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ze,de.__webglTexture),Pe(ze,T),T.mipmaps&&T.mipmaps.length>0)for(let Ke=0;Ke<T.mipmaps.length;Ke++)ve(q.__webglFramebuffer[Ke],E,T,i.COLOR_ATTACHMENT0,ze,Ke);else ve(q.__webglFramebuffer,E,T,i.COLOR_ATTACHMENT0,ze,0);g(T)&&p(ze),t.unbindTexture()}E.depthBuffer&&je(E)}function Y(E){let T=E.textures;for(let q=0,de=T.length;q<de;q++){let Te=T[q];if(g(Te)){let me=y(E),Ge=n.get(Te).__webglTexture;t.bindTexture(me,Ge),p(me),t.unbindTexture()}}}let te=[],K=[];function z(E){if(E.samples>0){if($(E)===!1){let T=E.textures,q=E.width,de=E.height,Te=i.COLOR_BUFFER_BIT,me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(E),ze=T.length>1;if(ze)for(let Ze=0;Ze<T.length;Ze++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let Ke=E.texture.mipmaps;Ke&&Ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ze=0;Ze<T.length;Ze++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Te|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Te|=i.STENCIL_BUFFER_BIT)),ze){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ze]);let Ne=n.get(T[Ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,q,de,0,0,q,de,Te,i.NEAREST),l===!0&&(te.length=0,K.length=0,te.push(i.COLOR_ATTACHMENT0+Ze),E.depthBuffer&&E.resolveDepthBuffer===!1&&(te.push(me),K.push(me),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ze)for(let Ze=0;Ze<T.length;Ze++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ze]);let Ne=n.get(T[Ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ae(E){return Math.min(s.maxSamples,E.samples)}function $(E){let T=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ue(E){let T=o.render.frame;h.get(E)!==T&&(h.set(E,T),E.update())}function Ee(E,T){let q=E.colorSpace,de=E.format,Te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||q!==Ls&&q!==Zi&&(Rt.getTransfer(q)===Ut?(de!==Vn||Te!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function fe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=le,this.setTexture3D=Me,this.setTextureCube=G,this.rebindTextures=tt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=$}function Hx(i,e){function t(n,s=Zi){let r,o=Rt.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===fh)return i.RGB;if(n===Vn)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Go||n===Wo||n===Xo||n===qo)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===wl||n===Tl||n===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Rl)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Pl||n===Dl||n===Ll||n===Ul||n===Nl||n===Fl||n===Bl||n===Ol||n===kl||n===zl||n===Hl||n===Vl||n===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Jl||n===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:Vx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,v=typeof XRWebGLBinding<"u",g=new Fh,p={},y=t.getContextAttributes(),_=null,m=null,w=[],M=[],R=new Xe,C=null,b=new fn;b.viewport=new Dt;let S=new fn;S.viewport=new Dt;let N=[b,S],F=new sl,Z=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let se=w[oe];return se===void 0&&(se=new Mr,w[oe]=se),se.getTargetRaySpace()},this.getControllerGrip=function(oe){let se=w[oe];return se===void 0&&(se=new Mr,w[oe]=se),se.getGripSpace()},this.getHand=function(oe){let se=w[oe];return se===void 0&&(se=new Mr,w[oe]=se),se.getHandSpace()};function j(oe){let se=M.indexOf(oe.inputSource);if(se===-1)return;let ve=w[se];ve!==void 0&&(ve.update(oe.inputSource,oe.frame,c||o),ve.dispatchEvent({type:oe.type,data:oe.inputSource}))}function le(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",le),s.removeEventListener("inputsourceschange",Me);for(let oe=0;oe<w.length;oe++){let se=M[oe];se!==null&&(M[oe]=null,w[oe].disconnect(se))}Z=null,Q=null,g.reset();for(let oe in p)delete p[oe];e.setRenderTarget(_),d=null,f=null,u=null,s=null,m=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",le),s.addEventListener("inputsourceschange",Me),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ve=null,Ue=null;y.depth&&(Ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?Fr:mr,Ve=y.stencil?Nr:ms);let je={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new li(f.textureWidth,f.textureHeight,{format:Vn,type:ei,depthTexture:new So(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new li(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Me(oe){for(let se=0;se<oe.removed.length;se++){let ve=oe.removed[se],Ve=M.indexOf(ve);Ve>=0&&(M[Ve]=null,w[Ve].disconnect(ve))}for(let se=0;se<oe.added.length;se++){let ve=oe.added[se],Ve=M.indexOf(ve);if(Ve===-1){for(let je=0;je<w.length;je++)if(je>=M.length){M.push(ve),Ve=je;break}else if(M[je]===null){M[je]=ve,Ve=je;break}if(Ve===-1)break}let Ue=w[Ve];Ue&&Ue.connect(ve)}}let G=new W,xe=new W;function Le(oe,se,ve){G.setFromMatrixPosition(se.matrixWorld),xe.setFromMatrixPosition(ve.matrixWorld);let Ve=G.distanceTo(xe),Ue=se.projectionMatrix.elements,je=ve.projectionMatrix.elements,tt=Ue[14]/(Ue[10]-1),I=Ue[14]/(Ue[10]+1),Y=(Ue[9]+1)/Ue[5],te=(Ue[9]-1)/Ue[5],K=(Ue[8]-1)/Ue[0],z=(je[8]+1)/je[0],ae=tt*K,$=tt*z,ue=Ve/(-K+z),Ee=ue*-K;if(se.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(Ee),oe.translateZ(ue),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Ue[10]===-1)oe.projectionMatrix.copy(se.projectionMatrix),oe.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let fe=tt+ue,E=I+ue,T=ae-Ee,q=$+(Ve-Ee),de=Y*I/E*fe,Te=te*I/E*fe;oe.projectionMatrix.makePerspective(T,q,de,Te,fe,E),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function _e(oe,se){se===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(se.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let se=oe.near,ve=oe.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),F.near=S.near=b.near=se,F.far=S.far=b.far=ve,(Z!==F.near||Q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),Z=F.near,Q=F.far),F.layers.mask=oe.layers.mask|6,b.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let Ve=oe.parent,Ue=F.cameras;_e(F,Ve);for(let je=0;je<Ue.length;je++)_e(Ue[je],Ve);Ue.length===2?Le(F,b,S):F.projectionMatrix.copy(b.projectionMatrix),Pe(oe,F,Ve)};function Pe(oe,se,ve){ve===null?oe.matrix.copy(se.matrixWorld):(oe.matrix.copy(ve.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(se.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(se.projectionMatrix),oe.projectionMatrixInverse.copy(se.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=gr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(oe){l=oe,f!==null&&(f.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(oe){return p[oe]};let Oe=null;function be(oe,se){if(h=se.getViewerPose(c||o),x=se,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Ve=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,Ve=!0);for(let I=0;I<ve.length;I++){let Y=ve[I],te=null;if(d!==null)te=d.getViewport(Y);else{let z=u.getViewSubImage(f,Y);te=z.viewport,I===0&&(e.setRenderTargetTextures(m,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(m))}let K=N[I];K===void 0&&(K=new fn,K.layers.enable(I),K.viewport=new Dt,N[I]=K),K.matrix.fromArray(Y.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Y.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(te.x,te.y,te.width,te.height),I===0&&(F.matrix.copy(K.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ve===!0&&F.cameras.push(K)}let Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let I=u.getDepthInformation(ve[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ve.length;I++){let Y=ve[I].camera;if(Y){let te=p[Y];te||(te=new wo,p[Y]=te);let K=u.getCameraImage(Y);te.sourceTexture=K}}}}for(let ve=0;ve<w.length;ve++){let Ve=M[ve],Ue=w[ve];Ve!==null&&Ue!==void 0&&Ue.update(Ve,se,c||o)}Oe&&Oe(oe,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),x=null}let Ie=new Zf;Ie.setAnimationLoop(be),this.setAnimationLoop=function(oe){Oe=oe},this.dispose=function(){}}},Ws=new Jn,Wx=new wt;function Xx(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,m)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,m=y.envMapRotation;_&&(g.envMap.value=_,Ws.copy(m),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),g.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(Ws)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let m=_.program;n.uniformBlockBinding(y,m)}function c(y,_){let m=s[y.id];m===void 0&&(x(y),m=h(y),s[y.id]=m,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let _=u();y.__bindingPointIndex=_;let m=i.createBuffer(),w=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,m),m}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],m=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,R=m.length;M<R;M++){let C=Array.isArray(m[M])?m[M]:[m[M]];for(let b=0,S=C.length;b<S;b++){let N=C[b];if(d(N,M,b,w)===!0){let F=N.__offset,Z=Array.isArray(N.value)?N.value:[N.value],Q=0;for(let j=0;j<Z.length;j++){let le=Z[j],Me=v(le);typeof le=="number"||typeof le=="boolean"?(N.__data[0]=le,i.bufferSubData(i.UNIFORM_BUFFER,F+Q,N.__data)):le.isMatrix3?(N.__data[0]=le.elements[0],N.__data[1]=le.elements[1],N.__data[2]=le.elements[2],N.__data[3]=0,N.__data[4]=le.elements[3],N.__data[5]=le.elements[4],N.__data[6]=le.elements[5],N.__data[7]=0,N.__data[8]=le.elements[6],N.__data[9]=le.elements[7],N.__data[10]=le.elements[8],N.__data[11]=0):(le.toArray(N.__data,Q),Q+=Me.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,m,w){let M=y.value,R=_+"_"+m;if(w[R]===void 0)return typeof M=="number"||typeof M=="boolean"?w[R]=M:w[R]=M.clone(),!0;{let C=w[R];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[R]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function x(y){let _=y.uniforms,m=0,w=16;for(let R=0,C=_.length;R<C;R++){let b=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,N=b.length;S<N;S++){let F=b[S],Z=Array.isArray(F.value)?F.value:[F.value];for(let Q=0,j=Z.length;Q<j;Q++){let le=Z[Q],Me=v(le),G=m%w,xe=G%Me.boundary,Le=G+xe;m+=xe,Le!==0&&w-Le<Me.storage&&(m+=w-Le),F.__data=new Float32Array(Me.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=m,m+=Me.storage}}}let M=m%w;return M>0&&(m+=w-M),y.__size=m,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let m=o.indexOf(_.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ec=class{constructor(e={}){let{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,w=!1;this._outputColorSpace=sn;let M=0,R=0,C=null,b=-1,S=null,N=new Dt,F=new Dt,Z=null,Q=new mt(0),j=0,le=t.width,Me=t.height,G=1,xe=null,Le=null,_e=new Dt(0,0,le,Me),Pe=new Dt(0,0,le,Me),Oe=!1,be=new Sr,Ie=!1,oe=!1,se=new wt,ve=new W,Ve=new Dt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function tt(){return C===null?G:1}let I=n;function Y(P,ne){return t.getContext(P,ne)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",A,!1),t.addEventListener("webglcontextrestored",k,!1),t.addEventListener("webglcontextcreationerror",L,!1),I===null){let ne="webgl2";if(I=Y(ne,P),I===null)throw Y(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let te,K,z,ae,$,ue,Ee,fe,E,T,q,de,Te,me,Ge,ze,Ke,Ze,Ne,We,it,Qe,qe,at;function J(){te=new h1(I),te.init(),Qe=new Hx(I,te),K=new i1(I,te,e,Qe),z=new kx(I,te),K.reversedDepthBuffer&&f&&z.buffers.depth.setReversed(!0),ae=new d1(I),$=new Ex,ue=new zx(I,te,z,$,K,Qe,ae),Ee=new r1(m),fe=new c1(m),E=new y0(I),qe=new t1(I,E),T=new u1(I,E,ae,qe),q=new m1(I,T,E,ae),Ne=new p1(I,K,ue),ze=new s1($),de=new Tx(m,Ee,fe,te,K,qe,ze),Te=new Xx(m,$),me=new Rx,Ge=new Ux(te),Ze=new e1(m,Ee,fe,z,q,d,l),Ke=new Bx(m,q,K),at=new qx(I,ae,K,z),We=new n1(I,te,ae),it=new f1(I,te,ae),ae.programs=de.programs,m.capabilities=K,m.extensions=te,m.properties=$,m.renderLists=me,m.shadowMap=Ke,m.state=z,m.info=ae}J();let Fe=new Bh(m,I);this.xr=Fe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(P){P!==void 0&&(G=P,this.setSize(le,Me,!1))},this.getSize=function(P){return P.set(le,Me)},this.setSize=function(P,ne,pe=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=P,Me=ne,t.width=Math.floor(P*G),t.height=Math.floor(ne*G),pe===!0&&(t.style.width=P+"px",t.style.height=ne+"px"),this.setViewport(0,0,P,ne)},this.getDrawingBufferSize=function(P){return P.set(le*G,Me*G).floor()},this.setDrawingBufferSize=function(P,ne,pe){le=P,Me=ne,G=pe,t.width=Math.floor(P*pe),t.height=Math.floor(ne*pe),this.setViewport(0,0,P,ne)},this.getCurrentViewport=function(P){return P.copy(N)},this.getViewport=function(P){return P.copy(_e)},this.setViewport=function(P,ne,pe,ge){P.isVector4?_e.set(P.x,P.y,P.z,P.w):_e.set(P,ne,pe,ge),z.viewport(N.copy(_e).multiplyScalar(G).round())},this.getScissor=function(P){return P.copy(Pe)},this.setScissor=function(P,ne,pe,ge){P.isVector4?Pe.set(P.x,P.y,P.z,P.w):Pe.set(P,ne,pe,ge),z.scissor(F.copy(Pe).multiplyScalar(G).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(P){z.setScissorTest(Oe=P)},this.setOpaqueSort=function(P){xe=P},this.setTransparentSort=function(P){Le=P},this.getClearColor=function(P){return P.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(P=!0,ne=!0,pe=!0){let ge=0;if(P){let ie=!1;if(C!==null){let Be=C.texture.format;ie=Be===bl||Be===Ml||Be===vl}if(ie){let Be=C.texture.type,Je=Be===ei||Be===ms||Be===Ur||Be===Nr||Be===xl||Be===_l,H=Ze.getClearColor(),ee=Ze.getClearAlpha(),Se=H.r,Ce=H.g,Ae=H.b;Je?(x[0]=Se,x[1]=Ce,x[2]=Ae,x[3]=ee,I.clearBufferuiv(I.COLOR,0,x)):(v[0]=Se,v[1]=Ce,v[2]=Ae,v[3]=ee,I.clearBufferiv(I.COLOR,0,v))}else ge|=I.COLOR_BUFFER_BIT}ne&&(ge|=I.DEPTH_BUFFER_BIT),pe&&(ge|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",A,!1),t.removeEventListener("webglcontextrestored",k,!1),t.removeEventListener("webglcontextcreationerror",L,!1),Ze.dispose(),me.dispose(),Ge.dispose(),$.dispose(),Ee.dispose(),fe.dispose(),q.dispose(),qe.dispose(),at.dispose(),de.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",U),Fe.removeEventListener("sessionend",O),V.stop()};function A(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let P=ae.autoReset,ne=Ke.enabled,pe=Ke.autoUpdate,ge=Ke.needsUpdate,ie=Ke.type;J(),ae.autoReset=P,Ke.enabled=ne,Ke.autoUpdate=pe,Ke.needsUpdate=ge,Ke.type=ie}function L(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function D(P){let ne=P.target;ne.removeEventListener("dispose",D),B(ne)}function B(P){X(P),$.remove(P)}function X(P){let ne=$.get(P).programs;ne!==void 0&&(ne.forEach(function(pe){de.releaseProgram(pe)}),P.isShaderMaterial&&de.releaseShaderCache(P))}this.renderBufferDirect=function(P,ne,pe,ge,ie,Be){ne===null&&(ne=Ue);let Je=ie.isMesh&&ie.matrixWorld.determinant()<0,H=Ct(P,ne,pe,ge,ie);z.setMaterial(ge,Je);let ee=pe.index,Se=1;if(ge.wireframe===!0){if(ee=T.getWireframeAttribute(pe),ee===void 0)return;Se=2}let Ce=pe.drawRange,Ae=pe.attributes.position,Ye=Ce.start*Se,st=(Ce.start+Ce.count)*Se;Be!==null&&(Ye=Math.max(Ye,Be.start*Se),st=Math.min(st,(Be.start+Be.count)*Se)),ee!==null?(Ye=Math.max(Ye,0),st=Math.min(st,ee.count)):Ae!=null&&(Ye=Math.max(Ye,0),st=Math.min(st,Ae.count));let yt=st-Ye;if(yt<0||yt===1/0)return;qe.setup(ie,ge,H,pe,ee);let gt,ot=We;if(ee!==null&&(gt=E.get(ee),ot=it,ot.setIndex(gt)),ie.isMesh)ge.wireframe===!0?(z.setLineWidth(ge.wireframeLinewidth*tt()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(ie.isLine){let rt=ge.linewidth;rt===void 0&&(rt=1),z.setLineWidth(rt*tt()),ie.isLineSegments?ot.setMode(I.LINES):ie.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else ie.isPoints?ot.setMode(I.POINTS):ie.isSprite&&ot.setMode(I.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ot.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let rt=ie._multiDrawStarts,At=ie._multiDrawCounts,xt=ie._multiDrawCount,Pn=ee?E.get(ee).bytesPerElement:1,Ni=$.get(ge).currentProgram.getUniforms();for(let qn=0;qn<xt;qn++)Ni.setValue(I,"_gl_DrawID",qn),ot.render(rt[qn]/Pn,At[qn])}else if(ie.isInstancedMesh)ot.renderInstances(Ye,yt,ie.count);else if(pe.isInstancedBufferGeometry){let rt=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,At=Math.min(pe.instanceCount,rt);ot.renderInstances(Ye,yt,At)}else ot.render(Ye,yt)};function re(P,ne,pe){P.transparent===!0&&P.side===rn&&P.forceSinglePass===!1?(P.side=Mn,P.needsUpdate=!0,ut(P,ne,pe),P.side=Gi,P.needsUpdate=!0,ut(P,ne,pe),P.side=rn):ut(P,ne,pe)}this.compile=function(P,ne,pe=null){pe===null&&(pe=P),p=Ge.get(pe),p.init(ne),_.push(p),pe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ne.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),P!==pe&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ne.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),p.setupLights();let ge=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Be=ie.material;if(Be)if(Array.isArray(Be))for(let Je=0;Je<Be.length;Je++){let H=Be[Je];re(H,pe,ie),ge.add(H)}else re(Be,pe,ie),ge.add(Be)}),p=_.pop(),ge},this.compileAsync=function(P,ne,pe=null){let ge=this.compile(P,ne,pe);return new Promise(ie=>{function Be(){if(ge.forEach(function(Je){$.get(Je).currentProgram.isReady()&&ge.delete(Je)}),ge.size===0){ie(P);return}setTimeout(Be,10)}te.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let ye=null;function He(P){ye&&ye(P)}function U(){V.stop()}function O(){V.start()}let V=new Zf;V.setAnimationLoop(He),typeof self<"u"&&V.setContext(self),this.setAnimationLoop=function(P){ye=P,Fe.setAnimationLoop(P),P===null?V.stop():V.start()},Fe.addEventListener("sessionstart",U),Fe.addEventListener("sessionend",O),this.render=function(P,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(ne),ne=Fe.getCamera()),P.isScene===!0&&P.onBeforeRender(m,P,ne,C),p=Ge.get(P,_.length),p.init(ne),_.push(p),se.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),be.setFromProjectionMatrix(se,yi,ne.reversedDepth),oe=this.localClippingEnabled,Ie=ze.init(this.clippingPlanes,oe),g=me.get(P,y.length),g.init(),y.push(g),Fe.enabled===!0&&Fe.isPresenting===!0){let Be=m.xr.getDepthSensingMesh();Be!==null&&ce(Be,ne,-1/0,m.sortObjects)}ce(P,ne,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(xe,Le),je=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,je&&Ze.addToRenderList(g,P),this.info.render.frame++,Ie===!0&&ze.beginShadows();let pe=p.state.shadowsArray;Ke.render(pe,P,ne),Ie===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=g.opaque,ie=g.transmissive;if(p.setupLights(),ne.isArrayCamera){let Be=ne.cameras;if(ie.length>0)for(let Je=0,H=Be.length;Je<H;Je++){let ee=Be[Je];we(ge,ie,P,ee)}je&&Ze.render(P);for(let Je=0,H=Be.length;Je<H;Je++){let ee=Be[Je];he(g,P,ee,ee.viewport)}}else ie.length>0&&we(ge,ie,P,ne),je&&Ze.render(P),he(g,P,ne);C!==null&&R===0&&(ue.updateMultisampleRenderTarget(C),ue.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(m,P,ne),qe.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],Ie===!0&&ze.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ce(P,ne,pe,ge){if(P.visible===!1)return;if(P.layers.test(ne.layers)){if(P.isGroup)pe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ne);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||be.intersectsSprite(P)){ge&&Ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(se);let Je=q.update(P),H=P.material;H.visible&&g.push(P,Je,H,pe,Ve.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||be.intersectsObject(P))){let Je=q.update(P),H=P.material;if(ge&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ve.copy(P.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),Ve.copy(Je.boundingSphere.center)),Ve.applyMatrix4(P.matrixWorld).applyMatrix4(se)),Array.isArray(H)){let ee=Je.groups;for(let Se=0,Ce=ee.length;Se<Ce;Se++){let Ae=ee[Se],Ye=H[Ae.materialIndex];Ye&&Ye.visible&&g.push(P,Je,Ye,pe,Ve.z,Ae)}}else H.visible&&g.push(P,Je,H,pe,Ve.z,null)}}let Be=P.children;for(let Je=0,H=Be.length;Je<H;Je++)ce(Be[Je],ne,pe,ge)}function he(P,ne,pe,ge){let ie=P.opaque,Be=P.transmissive,Je=P.transparent;p.setupLightsView(pe),Ie===!0&&ze.setGlobalState(m.clippingPlanes,pe),ge&&z.viewport(N.copy(ge)),ie.length>0&&ke(ie,ne,pe),Be.length>0&&ke(Be,ne,pe),Je.length>0&&ke(Je,ne,pe),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function we(P,ne,pe,ge){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ge.id]===void 0&&(p.state.transmissionRenderTarget[ge.id]=new li(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ci:ei,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));let Be=p.state.transmissionRenderTarget[ge.id],Je=ge.viewport||N;Be.setSize(Je.z*m.transmissionResolutionScale,Je.w*m.transmissionResolutionScale);let H=m.getRenderTarget(),ee=m.getActiveCubeFace(),Se=m.getActiveMipmapLevel();m.setRenderTarget(Be),m.getClearColor(Q),j=m.getClearAlpha(),j<1&&m.setClearColor(16777215,.5),m.clear(),je&&Ze.render(pe);let Ce=m.toneMapping;m.toneMapping=Yi;let Ae=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),p.setupLightsView(ge),Ie===!0&&ze.setGlobalState(m.clippingPlanes,ge),ke(P,pe,ge),ue.updateMultisampleRenderTarget(Be),ue.updateRenderTargetMipmap(Be),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let st=0,yt=ne.length;st<yt;st++){let gt=ne[st],ot=gt.object,rt=gt.geometry,At=gt.material,xt=gt.group;if(At.side===rn&&ot.layers.test(ge.layers)){let Pn=At.side;At.side=Mn,At.needsUpdate=!0,lt(ot,pe,ge,rt,At,xt),At.side=Pn,At.needsUpdate=!0,Ye=!0}}Ye===!0&&(ue.updateMultisampleRenderTarget(Be),ue.updateRenderTargetMipmap(Be))}m.setRenderTarget(H,ee,Se),m.setClearColor(Q,j),Ae!==void 0&&(ge.viewport=Ae),m.toneMapping=Ce}function ke(P,ne,pe){let ge=ne.isScene===!0?ne.overrideMaterial:null;for(let ie=0,Be=P.length;ie<Be;ie++){let Je=P[ie],H=Je.object,ee=Je.geometry,Se=Je.group,Ce=Je.material;Ce.allowOverride===!0&&ge!==null&&(Ce=ge),H.layers.test(pe.layers)&&lt(H,ne,pe,ee,Ce,Se)}}function lt(P,ne,pe,ge,ie,Be){P.onBeforeRender(m,ne,pe,ge,ie,Be),P.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(m,ne,pe,ge,P,Be),ie.transparent===!0&&ie.side===rn&&ie.forceSinglePass===!1?(ie.side=Mn,ie.needsUpdate=!0,m.renderBufferDirect(pe,ne,ge,ie,P,Be),ie.side=Gi,ie.needsUpdate=!0,m.renderBufferDirect(pe,ne,ge,ie,P,Be),ie.side=rn):m.renderBufferDirect(pe,ne,ge,ie,P,Be),P.onAfterRender(m,ne,pe,ge,ie,Be)}function ut(P,ne,pe){ne.isScene!==!0&&(ne=Ue);let ge=$.get(P),ie=p.state.lights,Be=p.state.shadowsArray,Je=ie.state.version,H=de.getParameters(P,ie.state,Be,ne,pe),ee=de.getProgramCacheKey(H),Se=ge.programs;ge.environment=P.isMeshStandardMaterial?ne.environment:null,ge.fog=ne.fog,ge.envMap=(P.isMeshStandardMaterial?fe:Ee).get(P.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&P.envMap===null?ne.environmentRotation:P.envMapRotation,Se===void 0&&(P.addEventListener("dispose",D),Se=new Map,ge.programs=Se);let Ce=Se.get(ee);if(Ce!==void 0){if(ge.currentProgram===Ce&&ge.lightsStateVersion===Je)return ht(P,H),Ce}else H.uniforms=de.getUniforms(P),P.onBeforeCompile(H,m),Ce=de.acquireProgram(H,ee),Se.set(ee,Ce),ge.uniforms=H.uniforms;let Ae=ge.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ae.clippingPlanes=ze.uniform),ht(P,H),ge.needsLights=un(P),ge.lightsStateVersion=Je,ge.needsLights&&(Ae.ambientLightColor.value=ie.state.ambient,Ae.lightProbe.value=ie.state.probe,Ae.directionalLights.value=ie.state.directional,Ae.directionalLightShadows.value=ie.state.directionalShadow,Ae.spotLights.value=ie.state.spot,Ae.spotLightShadows.value=ie.state.spotShadow,Ae.rectAreaLights.value=ie.state.rectArea,Ae.ltc_1.value=ie.state.rectAreaLTC1,Ae.ltc_2.value=ie.state.rectAreaLTC2,Ae.pointLights.value=ie.state.point,Ae.pointLightShadows.value=ie.state.pointShadow,Ae.hemisphereLights.value=ie.state.hemi,Ae.directionalShadowMap.value=ie.state.directionalShadowMap,Ae.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ae.spotShadowMap.value=ie.state.spotShadowMap,Ae.spotLightMatrix.value=ie.state.spotLightMatrix,Ae.spotLightMap.value=ie.state.spotLightMap,Ae.pointShadowMap.value=ie.state.pointShadowMap,Ae.pointShadowMatrix.value=ie.state.pointShadowMatrix),ge.currentProgram=Ce,ge.uniformsList=null,Ce}function et(P){if(P.uniformsList===null){let ne=P.currentProgram.getUniforms();P.uniformsList=zr.seqWithValue(ne.seq,P.uniforms)}return P.uniformsList}function ht(P,ne){let pe=$.get(P);pe.outputColorSpace=ne.outputColorSpace,pe.batching=ne.batching,pe.batchingColor=ne.batchingColor,pe.instancing=ne.instancing,pe.instancingColor=ne.instancingColor,pe.instancingMorph=ne.instancingMorph,pe.skinning=ne.skinning,pe.morphTargets=ne.morphTargets,pe.morphNormals=ne.morphNormals,pe.morphColors=ne.morphColors,pe.morphTargetsCount=ne.morphTargetsCount,pe.numClippingPlanes=ne.numClippingPlanes,pe.numIntersection=ne.numClipIntersection,pe.vertexAlphas=ne.vertexAlphas,pe.vertexTangents=ne.vertexTangents,pe.toneMapping=ne.toneMapping}function Ct(P,ne,pe,ge,ie){ne.isScene!==!0&&(ne=Ue),ue.resetTextureUnits();let Be=ne.fog,Je=ge.isMeshStandardMaterial?ne.environment:null,H=C===null?m.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ls,ee=(ge.isMeshStandardMaterial?fe:Ee).get(ge.envMap||Je),Se=ge.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,Ce=!!pe.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),Ae=!!pe.morphAttributes.position,Ye=!!pe.morphAttributes.normal,st=!!pe.morphAttributes.color,yt=Yi;ge.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(yt=m.toneMapping);let gt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,ot=gt!==void 0?gt.length:0,rt=$.get(ge),At=p.state.lights;if(Ie===!0&&(oe===!0||P!==S)){let Dn=P===S&&ge.id===b;ze.setState(ge,P,Dn)}let xt=!1;ge.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==At.state.version||rt.outputColorSpace!==H||ie.isBatchedMesh&&rt.batching===!1||!ie.isBatchedMesh&&rt.batching===!0||ie.isBatchedMesh&&rt.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&rt.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&rt.instancing===!1||!ie.isInstancedMesh&&rt.instancing===!0||ie.isSkinnedMesh&&rt.skinning===!1||!ie.isSkinnedMesh&&rt.skinning===!0||ie.isInstancedMesh&&rt.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&rt.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&rt.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&rt.instancingMorph===!1&&ie.morphTexture!==null||rt.envMap!==ee||ge.fog===!0&&rt.fog!==Be||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==ze.numPlanes||rt.numIntersection!==ze.numIntersection)||rt.vertexAlphas!==Se||rt.vertexTangents!==Ce||rt.morphTargets!==Ae||rt.morphNormals!==Ye||rt.morphColors!==st||rt.toneMapping!==yt||rt.morphTargetsCount!==ot)&&(xt=!0):(xt=!0,rt.__version=ge.version);let Pn=rt.currentProgram;xt===!0&&(Pn=ut(ge,ne,ie));let Ni=!1,qn=!1,Kr=!1,$t=Pn.getUniforms(),si=rt.uniforms;if(z.useProgram(Pn.program)&&(Ni=!0,qn=!0,Kr=!0),ge.id!==b&&(b=ge.id,qn=!0),Ni||S!==P){z.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),$t.setValue(I,"projectionMatrix",P.projectionMatrix),$t.setValue(I,"viewMatrix",P.matrixWorldInverse);let On=$t.map.cameraPosition;On!==void 0&&On.setValue(I,ve.setFromMatrixPosition(P.matrixWorld)),K.logarithmicDepthBuffer&&$t.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&$t.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,qn=!0,Kr=!0)}if(ie.isSkinnedMesh){$t.setOptional(I,ie,"bindMatrix"),$t.setOptional(I,ie,"bindMatrixInverse");let Dn=ie.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),$t.setValue(I,"boneTexture",Dn.boneTexture,ue))}ie.isBatchedMesh&&($t.setOptional(I,ie,"batchingTexture"),$t.setValue(I,"batchingTexture",ie._matricesTexture,ue),$t.setOptional(I,ie,"batchingIdTexture"),$t.setValue(I,"batchingIdTexture",ie._indirectTexture,ue),$t.setOptional(I,ie,"batchingColorTexture"),ie._colorsTexture!==null&&$t.setValue(I,"batchingColorTexture",ie._colorsTexture,ue));let ri=pe.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&Ne.update(ie,pe,Pn),(qn||rt.receiveShadow!==ie.receiveShadow)&&(rt.receiveShadow=ie.receiveShadow,$t.setValue(I,"receiveShadow",ie.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(si.envMap.value=ee,si.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&ne.environment!==null&&(si.envMapIntensity.value=ne.environmentIntensity),qn&&($t.setValue(I,"toneMappingExposure",m.toneMappingExposure),rt.needsLights&&Zt(si,Kr),Be&&ge.fog===!0&&Te.refreshFogUniforms(si,Be),Te.refreshMaterialUniforms(si,ge,G,Me,p.state.transmissionRenderTarget[P.id]),zr.upload(I,et(rt),si,ue)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(zr.upload(I,et(rt),si,ue),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&$t.setValue(I,"center",ie.center),$t.setValue(I,"modelViewMatrix",ie.modelViewMatrix),$t.setValue(I,"normalMatrix",ie.normalMatrix),$t.setValue(I,"modelMatrix",ie.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let Dn=ge.uniformsGroups;for(let On=0,gc=Dn.length;On<gc;On++){let Ts=Dn[On];at.update(Ts,Pn),at.bind(Ts,Pn)}}return Pn}function Zt(P,ne){P.ambientLightColor.needsUpdate=ne,P.lightProbe.needsUpdate=ne,P.directionalLights.needsUpdate=ne,P.directionalLightShadows.needsUpdate=ne,P.pointLights.needsUpdate=ne,P.pointLightShadows.needsUpdate=ne,P.spotLights.needsUpdate=ne,P.spotLightShadows.needsUpdate=ne,P.rectAreaLights.needsUpdate=ne,P.hemisphereLights.needsUpdate=ne}function un(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,ne,pe){let ge=$.get(P);ge.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ge.__autoAllocateDepthBuffer===!1&&(ge.__useRenderToTexture=!1),$.get(P.texture).__webglTexture=ne,$.get(P.depthTexture).__webglTexture=ge.__autoAllocateDepthBuffer?void 0:pe,ge.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,ne){let pe=$.get(P);pe.__webglFramebuffer=ne,pe.__useDefaultFramebuffer=ne===void 0};let Jt=I.createFramebuffer();this.setRenderTarget=function(P,ne=0,pe=0){C=P,M=ne,R=pe;let ge=!0,ie=null,Be=!1,Je=!1;if(P){let ee=$.get(P);if(ee.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(I.FRAMEBUFFER,null),ge=!1;else if(ee.__webglFramebuffer===void 0)ue.setupRenderTarget(P);else if(ee.__hasExternalTextures)ue.rebindTextures(P,$.get(P.texture).__webglTexture,$.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ae=P.depthTexture;if(ee.__boundDepthTexture!==Ae){if(Ae!==null&&$.has(Ae)&&(P.width!==Ae.image.width||P.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(P)}}let Se=P.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(Je=!0);let Ce=$.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ce[ne])?ie=Ce[ne][pe]:ie=Ce[ne],Be=!0):P.samples>0&&ue.useMultisampledRTT(P)===!1?ie=$.get(P).__webglMultisampledFramebuffer:Array.isArray(Ce)?ie=Ce[pe]:ie=Ce,N.copy(P.viewport),F.copy(P.scissor),Z=P.scissorTest}else N.copy(_e).multiplyScalar(G).floor(),F.copy(Pe).multiplyScalar(G).floor(),Z=Oe;if(pe!==0&&(ie=Jt),z.bindFramebuffer(I.FRAMEBUFFER,ie)&&ge&&z.drawBuffers(P,ie),z.viewport(N),z.scissor(F),z.setScissorTest(Z),Be){let ee=$.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ee.__webglTexture,pe)}else if(Je){let ee=ne;for(let Se=0;Se<P.textures.length;Se++){let Ce=$.get(P.textures[Se]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,pe,ee)}}else if(P!==null&&pe!==0){let ee=$.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ee.__webglTexture,pe)}b=-1},this.readRenderTargetPixels=function(P,ne,pe,ge,ie,Be,Je,H=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=$.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Je!==void 0&&(ee=ee[Je]),ee){z.bindFramebuffer(I.FRAMEBUFFER,ee);try{let Se=P.textures[H],Ce=Se.format,Ae=Se.type;if(!K.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=P.width-ge&&pe>=0&&pe<=P.height-ie&&(P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+H),I.readPixels(ne,pe,ge,ie,Qe.convert(Ce),Qe.convert(Ae),Be))}finally{let Se=C!==null?$.get(C).__webglFramebuffer:null;z.bindFramebuffer(I.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(P,ne,pe,ge,ie,Be,Je,H=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=$.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Je!==void 0&&(ee=ee[Je]),ee)if(ne>=0&&ne<=P.width-ge&&pe>=0&&pe<=P.height-ie){z.bindFramebuffer(I.FRAMEBUFFER,ee);let Se=P.textures[H],Ce=Se.format,Ae=Se.type;if(!K.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.bufferData(I.PIXEL_PACK_BUFFER,Be.byteLength,I.STREAM_READ),P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+H),I.readPixels(ne,pe,ge,ie,Qe.convert(Ce),Qe.convert(Ae),0);let st=C!==null?$.get(C).__webglFramebuffer:null;z.bindFramebuffer(I.FRAMEBUFFER,st);let yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await xf(I,yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Be),I.deleteBuffer(Ye),I.deleteSync(yt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,ne=null,pe=0){let ge=Math.pow(2,-pe),ie=Math.floor(P.image.width*ge),Be=Math.floor(P.image.height*ge),Je=ne!==null?ne.x:0,H=ne!==null?ne.y:0;ue.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,pe,0,0,Je,H,ie,Be),z.unbindTexture()};let on=I.createFramebuffer(),yn=I.createFramebuffer();this.copyTextureToTexture=function(P,ne,pe=null,ge=null,ie=0,Be=null){Be===null&&(ie!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=ie,ie=0):Be=0);let Je,H,ee,Se,Ce,Ae,Ye,st,yt,gt=P.isCompressedTexture?P.mipmaps[Be]:P.image;if(pe!==null)Je=pe.max.x-pe.min.x,H=pe.max.y-pe.min.y,ee=pe.isBox3?pe.max.z-pe.min.z:1,Se=pe.min.x,Ce=pe.min.y,Ae=pe.isBox3?pe.min.z:0;else{let ri=Math.pow(2,-ie);Je=Math.floor(gt.width*ri),H=Math.floor(gt.height*ri),P.isDataArrayTexture?ee=gt.depth:P.isData3DTexture?ee=Math.floor(gt.depth*ri):ee=1,Se=0,Ce=0,Ae=0}ge!==null?(Ye=ge.x,st=ge.y,yt=ge.z):(Ye=0,st=0,yt=0);let ot=Qe.convert(ne.format),rt=Qe.convert(ne.type),At;ne.isData3DTexture?(ue.setTexture3D(ne,0),At=I.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(ue.setTexture2DArray(ne,0),At=I.TEXTURE_2D_ARRAY):(ue.setTexture2D(ne,0),At=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,ne.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,ne.unpackAlignment);let xt=I.getParameter(I.UNPACK_ROW_LENGTH),Pn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ni=I.getParameter(I.UNPACK_SKIP_PIXELS),qn=I.getParameter(I.UNPACK_SKIP_ROWS),Kr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,gt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Se),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ce),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ae);let $t=P.isDataArrayTexture||P.isData3DTexture,si=ne.isDataArrayTexture||ne.isData3DTexture;if(P.isDepthTexture){let ri=$.get(P),Dn=$.get(ne),On=$.get(ri.__renderTarget),gc=$.get(Dn.__renderTarget);z.bindFramebuffer(I.READ_FRAMEBUFFER,On.__webglFramebuffer),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,gc.__webglFramebuffer);for(let Ts=0;Ts<ee;Ts++)$t&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$.get(P).__webglTexture,ie,Ae+Ts),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$.get(ne).__webglTexture,Be,yt+Ts)),I.blitFramebuffer(Se,Ce,Je,H,Ye,st,Je,H,I.DEPTH_BUFFER_BIT,I.NEAREST);z.bindFramebuffer(I.READ_FRAMEBUFFER,null),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||$.has(P)){let ri=$.get(P),Dn=$.get(ne);z.bindFramebuffer(I.READ_FRAMEBUFFER,on),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,yn);for(let On=0;On<ee;On++)$t?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ri.__webglTexture,ie,Ae+On):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ri.__webglTexture,ie),si?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dn.__webglTexture,Be,yt+On):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dn.__webglTexture,Be),ie!==0?I.blitFramebuffer(Se,Ce,Je,H,Ye,st,Je,H,I.COLOR_BUFFER_BIT,I.NEAREST):si?I.copyTexSubImage3D(At,Be,Ye,st,yt+On,Se,Ce,Je,H):I.copyTexSubImage2D(At,Be,Ye,st,Se,Ce,Je,H);z.bindFramebuffer(I.READ_FRAMEBUFFER,null),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else si?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(At,Be,Ye,st,yt,Je,H,ee,ot,rt,gt.data):ne.isCompressedArrayTexture?I.compressedTexSubImage3D(At,Be,Ye,st,yt,Je,H,ee,ot,gt.data):I.texSubImage3D(At,Be,Ye,st,yt,Je,H,ee,ot,rt,gt):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Be,Ye,st,Je,H,ot,rt,gt.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Be,Ye,st,gt.width,gt.height,ot,gt.data):I.texSubImage2D(I.TEXTURE_2D,Be,Ye,st,Je,H,ot,rt,gt);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ni),I.pixelStorei(I.UNPACK_SKIP_ROWS,qn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Kr),Be===0&&ne.generateMipmaps&&I.generateMipmap(At),z.unbindTexture()},this.initRenderTarget=function(P){$.get(P).__webglFramebuffer===void 0&&ue.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ue.setTextureCube(P,0):P.isData3DTexture?ue.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ue.setTexture2DArray(P,0):ue.setTexture2D(P,0),z.unbindTexture()},this.resetState=function(){M=0,R=0,C=null,z.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var{sin:ft,cos:Mt,PI:jt,hypot:Yx,max:Ji,min:kh,abs:_n}=Math,Gn=2*jt,De=(...i)=>new W(...i),hi=i=>new mt(i);function nc(i){let e=document.createElement("canvas");return e.height=e.width=i,e.getContext("2d",{willReadFrequently:!0})}function ic(i){let e=new $n(i.canvas);return e.colorSpace=sn,e.anisotropy=4,e}function sc(i,e){let t=Yx(i,e)-4.12,n=_n(i-.42*ft(e*.38))-1.92,s=Ji(_n(e-1.8+Mt(i*.24)*.78)-1.35,_n(i)-12.3),r=Ji(_n(e+5.7-.7*Mt(i*.56))-1.24,_n(i)-11.7),o=Ji(_n(_n(i)-10.92)-1.08,e+5.55,-e-9.6),a=Ji(_n(i+kh(6,2.2+(e-8)*.71))-1.14,7-e);return kh(t,n,s,r,o,a,Ji(_n(e-9.6-.35*Mt(i*.61))-1.14,_n(i)-12))}function Zx(i,e){let t=i.canvas.width/40;i.scale(t,t),i.translate(20,20),i.fillStyle="#59833e",i.fillRect(-20,-20,40,40);for(let o=0;o<1700;o++){let a=e()*40-20,l=e()*40-20,c=e()*1.95+.28,h=i.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,e()>.5?"#d6cf6494":"#19573a9e"),h.addColorStop(1,"#93cc5d00"),i.fillStyle=h,i.fillRect(a-c,l-c,c*2,c*2)}for(let o=0;o<62e3;o++){let a=e()*40-20,l=e()*40-20;i.fillStyle=e()>.44?"#d4df7680":"#153e2482",i.fillRect(a,l,.018+e()*.038,.034+e()*.042)}let n=["#b09383","#b8aaa3","#ac9385","#bba896","#99877a","#c3b1a5","#ab9d97","#b5a292","#988f91","#b8a293"],s=["#886051","#a26c58","#af856c","#8e6b5d"];for(let o=0;o<121;o++){let a=o*.24-10.8;for(let l=-13-e()*.43;l<13;){let c=.28+.19*e(),h=sc(l+c*.5,a+.12);if(h<.33+e()*.1){let u=h>-.13;i.fillStyle=u?"#4b5440":"#645453",i.fillRect(l-.018,a-.018,c+.036,.276),i.fillStyle=u?s[Math.floor(e()*s.length)]:n[Math.floor(e()*n.length)];let f=.018+e()*.045;i.beginPath(),i.roundRect(l+.008,a+.009,c-.017,.218,[f,.064-f*.75,f,.033]),i.fill(),i.strokeStyle="#ffe5c486",i.lineWidth=.018,i.beginPath(),i.moveTo(l+.021,a+.155),i.lineTo(l+.032,a+.047),i.quadraticCurveTo(l+.05,a+.019,l+.123,a+.019),i.lineTo(l+c-.043,a+.019),i.stroke(),i.strokeStyle="#49273348",i.lineWidth=.021,i.beginPath(),i.moveTo(l+c-.028,a+.091),i.lineTo(l+c-.032,a+.169),i.quadraticCurveTo(l+c-.043,a+.217,l+c-.119,a+.217),i.lineTo(l+.062,a+.217),i.stroke(),f<.024&&(i.strokeStyle="#4a383366",i.lineWidth=.012,i.beginPath(),i.moveTo(l+.114,a+.015),i.lineTo(l+.162,a+.068),i.lineTo(l+.148,a+.1),i.lineTo(l+.237,a+.177),i.stroke());for(let d=0;d<7;d++)i.fillStyle=e()>.58?"#fff6da35":"#49374530",i.fillRect(l+.032+e()*(c-.099),a+.041+.153*e(),.031+.021*e(),.018+.015*e())}l+=c}}for(let o=0;o<3;o++){let a=1.59+o*.29,l=30+o*5;for(let c=0;c<l;c++)i.save(),i.rotate(Gn*(c/l+o*.31)),i.beginPath(),i.arc(0,0,a,-jt/l,jt/l),i.arc(0,0,a+.294,jt/l,-jt/l,!0),i.closePath(),i.strokeStyle="#694f47",i.lineWidth=.023,i.fillStyle=o===1?c%5?"#d5bba2":"#c28a44":s[Math.floor(e()*s.length)],i.fill(),i.stroke(),i.restore()}let r=i.getImageData(0,0,i.canvas.width,i.canvas.height);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*27;r.data[o]+=a,r.data[o+1]+=a,r.data[o+2]+=a}i.putImageData(r,0,0)}function Jx(i){let e=nc(256);e.translate(128,128);for(let t=0;t<148;t++){let n=i()*Gn,s=(1-i()**2)*96,r=s*Mt(n),o=s*ft(n);e.save(),e.translate(r,o),e.rotate(n+i()*1.74-.87);let a=8+i()*20,l=.19*a+i()*.29*a,c=144+Math.floor(111*i());e.fillStyle="rgb("+c+","+c+","+c+")",e.beginPath(),e.moveTo(-a,0),e.bezierCurveTo(-a/2,-l*1.6,a*.6,-l,a,0),e.bezierCurveTo(a*.4,l,-a*.5,l*1.6,-a,0),e.fill(),e.fillStyle="#ffffff44",e.beginPath(),e.moveTo(-a,0),e.bezierCurveTo(-a/2,-l*1.6,a*.6,-l,a,0),e.fill(),e.restore()}return ic(e)}var Fn=class{constructor(){this.p=[],this.n=[],this.col=[],this.uv=[],this.idx=[]}vert(e,t,n,s=1,r=0,o=0){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.col.push(n.r*s,n.g*s,n.b*s),this.uv.push(r,o)}add(e,t,n,s,r){let o=this.p.length/3,a=De(),l=De(),c=hi(s),h=e.attributes.position;for(let u=0;u<h.count;u++)a.fromBufferAttribute(h,u).multiply(n),l.fromBufferAttribute(e.attributes.normal,u).divide(n).normalize(),r&&(a.applyQuaternion(r),l.applyQuaternion(r)),this.vert(a.add(t),l,c,.82+.18*(h.getY(u)+.5));if(e.index)for(let u of e.index.array)this.idx.push(u+o);else for(let u=0;u<h.count;u++)this.idx.push(u+o)}mesh(e){let t=new It;for(let[s,r,o]of[["position",this.p,3],["normal",this.n,3],["color",this.col,3],["uv",this.uv,2]])t.setAttribute(s,new dt(r,o));t.setIndex(this.idx);let n=new _t(t,new Pt({vertexColors:!0,roughness:.85,...e}));return n.castShadow=n.receiveShadow=!0,n}};function Qf(i){let{root:e,obstacles:t}=i,n=i.quality==="low",s=i.quality==="high",r=30265,o=()=>((r=Math.imul(48271,r)+173)>>>0)/4294967296,a=nc(n?1024:2048);Zx(a,o);let l=new Fn,c=new Fn,h=new Fn,u=new Fn,f=new Fn,d=new fs(1,1),x=new To(1,0),v=new en(1,1,1),g=new Vt(1,1,1,7),p=new Vt(.14,1,1,8),y=De(0,1,0),_=(U,O)=>hi(U).multiplyScalar(O),m=(U=0,O=0,V=0)=>new Un().setFromEuler(new Jn(U,O,V)),w=(U,O,V,ce,he,we,ke,lt)=>l.add(v,De(U,O,V),De(ce,he,we),ke,lt),M=(U,O,V,ce,he,we,ke,lt=d,ut=l,et)=>ut.add(lt,De(U,O,V),De(ce,he,we),ke,et),R=(U,O,V,ce,he=g)=>l.add(he,U.clone().lerp(O,.5),De(V,U.distanceTo(O),V),ce,new Un().setFromUnitVectors(y,O.clone().sub(U).normalize())),C=(U,O,V,ce=V)=>t.push({x:U,z:O,w:V,d:ce});function b(U,O,V,ce=V,he=.45){let we=a;we.save(),we.translate(U,O),we.scale(V,ce);let ke=we.createRadialGradient(0,0,0,0,0,1);ke.addColorStop(0,"rgba(53,30,23,"+he+")"),ke.addColorStop(.55,"rgba(56,34,30,"+he*.67+")"),ke.addColorStop(1,"rgba(53,48,32,0)"),we.fillStyle=ke,we.fillRect(-1,-1,2,2),we.restore()}b(0,-9.3,6.4,3.3,.74);for(let U of[-1,1]){for(let O of[-1,1])for(let V of[.55,.78,1.02])C(U*Mt(V)*4.55,O*ft(V)*4.55,.89,.89);b(11*U,-9.5,6,3.35,.62),b(13.5*U,2,3.4,5.5,.58)}function S(U,O,V,ce){let he=h.p.length/3,we=De().crossVectors(_n(O.y)<.93?y:De(1,0,0),O).normalize(),ke=De().crossVectors(O,we);for(let[lt,ut]of[[0,0],[1,0],[1,1],[0,1]])h.vert(U.clone().addScaledVector(we,(lt-.5)*V).addScaledVector(ke,(ut-.5)*V),O,ce,.78+ut*.33,lt,ut);h.idx.push(he,he+1,he+2,he,he+2,he+3)}function N(U,O,V,ce,he=1){let we=o()*Gn;M(U.x,U.y,U.z,O*.73,O*.64*he,O*.74,_(V,.74),x,l,m(.1,we,.1));for(let ke=0;ke<ce;ke++){let lt=ke*2.39996,ut=2*(ke+.5)/ce-1,et=Math.sqrt(1-ut*ut),ht=De(Mt(lt)*et,ut,ft(lt)*et),Ct=.12*ft(lt*4+we)*et+.08*ft(5*ut+we),Zt=U.clone().addScaledVector(ht.clone().multiply(De(1,.79*he,1)),O*(.74+o()*.35+Ct));S(Zt,ht,O*(ce>23?.87:1.11)*(.85+.46*o()),_(V,(1.25+.72*ht.y)*(.85+.52*o())))}}let F=[3765317,6394692,10464322,3765840,5606466];function Z(U,O,V,ce=!1){let we=De(U+.15,V*.4,O-.06);C(U,O,.64),b(U,O,1.22,1.3,.68),b(U,O,V*.6,V*.55,.27);let ke=De(U,-.074,O),lt=De(U+.023,V*.18,O+.062);if(R(ke,lt,V*.046,6766638,new Vt(.779,1,1,9)),R(lt,we,V*.036,6766638,new Vt(.72,1,1,9)),!n)for(let et=0;et<8;et++){let ht=et*jt*.25,Ct=_(6766638,1.09+.34*Mt(17*ht+V));R(De(U+.239*Mt(ht),0,O+.239*ft(ht)),lt.clone().add(De(.17*Mt(ht),V*.041*Mt(ht+V),.17*ft(ht))),.048,Ct,p)}for(let et=0;et<5;et++){let ht=et*1.256;R(De(U,.53,O),De(U+.54*Mt(ht),-.02,O+.54*ft(ht)),.12,6766638,p);let Ct=ht+.41,Zt=V*(.176+o()*.129),un=De(U+Zt*Mt(Ct),V*(.56+.21*o()),O+Zt*ft(Ct)),Jt=we.clone().lerp(un,.51);Jt.y-=.233+.33*ft(ht+V),Jt.x+=ft(ht*15+V)*.168;let on=Jt.clone().lerp(un,.5);on.x+=.14*Mt(V+ht),on.z+=.11*ft(V+ht);let yn=on.clone().add(De(.71*ft(ht+V),.52,.64*Mt(ht+V)));R(on,yn,.047,6766638,p),R(De(U+.12,V*(.26+.11*o()),O),Jt,V*.021,6766638),R(Jt,on,V*.015,6766638),R(on,un,V*.012,6766638,p),N(yn,V*.108,ce?16757422:F[(et+1)%5],n?7:15),N(un,V*(.117+o()*.118),ce?[16752044,16217750,16759223][et%3]:F[et],n?12:29,1+.23*ft(et*13+V))}let ut=De(U-.35,V*.855,O+.04);R(we,ut,V*.024,6766638,p),N(ut,V*.217,ce?16756667:7709253,n?18:41)}for(let U of[[-7.9,4.84,5.82],[7.99,5.35,5.3,1],[-5.5,-8.2,6.6,1],[5.55,-8.15,6.5],[-15.7,-5.2,6.1],[15.6,-5,6],[-16.4,11.9,5.9],[4.97,12.7,5.77],[15.91,12.2,6.5]])Z(...U);function Q(U,O,V,ce){b(U,O,V*1.29,V,.57),N(De(U,V*.53,O),V,ce||F[Math.floor(o()*5)],n?9:17)}function j(U,O,V,ce,he=0){let we=.064*V,ke=De(U,he+(.195+.22*o())*V,O),lt=De(U,he,O),ut=De(1,0,0),et=u.p.length/3;u.vert(lt,y,hi(2188081)),u.vert(lt.clone().addScaledVector(ut,.014),y,hi(2646821)),u.vert(ke,y,hi(6986278)),u.idx.push(et,et+2,et+1);let ht=.37+o()*.58,Ct=o()*Gn,Zt=Math.sqrt(1-ht*ht),un=De(Mt(Ct)*Zt,ht,ft(Ct)*Zt),Jt=De().crossVectors(un,y).normalize(),on=De().crossVectors(un,Jt);for(let P=0;P<5;P++){let ne=P*Gn/5,pe=f.p.length/3;for(let[ge,ie]of[[0,0],[-.54,.74],[.04,1.12],[.54,.81]]){let Be=ke.clone().addScaledVector(Jt,Mt(ne+ge)*ie*we).addScaledVector(on,ft(ne+ge)*ie*we).addScaledVector(un,we*.37*ie*ie);f.vert(Be,un,hi(ce),ie?1.34:.52)}f.idx.push(pe,pe+1,pe+2,pe,pe+2,pe+3)}let yn=f.p.length/3;for(let P=0;P<4;P++){let ne=jt*P/2;f.vert(ke.clone().addScaledVector(un,.011).addScaledVector(Jt,Mt(ne)*we*.35).addScaledVector(on,ft(ne)*we*.35),un,hi(16761123),1.5)}f.idx.push(yn,yn+1,yn+2,yn,yn+2,yn+3)}let le=[16734066,16760586,16774100,11494123,16737079];for(let U of[-1,1])for(let O of[-1,1])for(let V=0;V<7;V++){let ce=.52+.091*V,he=U*4.91*Mt(ce),we=O*4.91*ft(ce);b(he,we,.71,.71,.47),N(De(he,.334,we),.346+o()*.075,F[V%5],n?9:19,.79);for(let ke=0;ke<(n?6:11);ke++){let lt=ke*2.4,ut=.28*o();j(he+ut*Mt(lt),we+ut*ft(lt),.86+.26*o(),le[(V+Math.floor(ke/4))%5],.433)}}for(let[U,O,V,ce]of[[-4.01,5.45,1.37,.54],[3.37,8.46,.63,.54],[-3.69,11.43,.82,.44],[-10.68,4.89,.47,.52],[10.76,4.73,.53,.48],[4.67,5.07,1.28,.48],[-7.64,-5.23,1.03,.54],[7.67,-5.26,1.46,.48],[-10.44,-.96,.62,1.02],[10.49,-.95,.64,1.04],[-2.5,-5.78,.45,.45],[2.44,-5.78,.57,.45],[-9.7,12.4,1.7,.47],[4.87,12.6,1.29,.65]]){C(U,O,V*1.43,ce*1.58);for(let he=0;he<4;he++)Q(U+(o()-.5)*V*1.46,O+(o()-.5)*ce,.36+o()*.39);for(let he=0;he<(n?15:32);he++){let we=o()*Gn;j(U+(V+.55*o())*Mt(we),O+(ce+.47*o())*ft(we),1.2+o()*.62,le[he%5])}}for(let U=0;U<(n?1600:s?6100:4e3);U++){let O=o()*34-17,V=o()*25-10,ce=sc(O,V);if(ce<.22||V>12.92||O<-7&&V>6||O>5&&V>6||_n(O)>12&&V<6||V<-7&&_n(O)<10)continue;o()<.062&&j(O,V,.47+o()*.37,le[U%5]);let he=hi(U%4===1?11844680:6461239);for(let we=0;we<5;we++){let ke=o()*Gn,lt=Mt(ke),ut=ft(ke),et=(.064+o()*.154)*(ce<.63?.68:1),ht=u.p.length/3,Ct=De(O+.054*lt,0,V+.054*ut);u.vert(Ct,y,he,.42),u.vert(De(Ct.x+ut*.029,.004,Ct.z-lt*.029),y,he,.7),u.vert(De(Ct.x+lt*et*.62,et,Ct.z+ut*et*.62),y,he,1.53),u.idx.push(ht,ht+1,ht+2)}}function Me(U,O,V,ce=0){let he=V*.31;for(let we=0;we<=V;we++){let ke=we*.31-he*.5,lt=U+(ce?0:ke),ut=O+(ce?ke:0),et=we%6?.69+.052*Mt(we*jt/3):.89;w(lt,et*.5,ut,ce?.072:.177,et,ce?.177:.072,16770227),M(lt,et,ut,ce?.042:.088,.11,ce?.088:.042,16771519,x)}for(let we of[.25,.54])w(U,we,O,ce?.07:he,we===.25?.115:.093,ce?he:.07,13078620);b(U,O,ce?.34:he*.6,ce?he*.6:.34),O<=15&&_n(U)<=17&&C(U,O,ce?.12:he,ce?he:.12)}for(let U of[-1,1])Me(5.4*U,-9.6,7),Me(16.8*U,10.45,24,1),Me(U*12.95,13,23),Me(13.89*U,-4.48,8,1);let G=2569028,xe=14459988,Le=8669496,_e=12811848,Pe=new Fn;i.lamps=[];function Oe(U,O,V=2.7){C(U,O,.28),i.lamps.push(De(U,V+.224,O)),b(U,O,.42);for(let[ce,he,we,ke]of[[.075,.15,.205,G],[.34,.5,.114,G],[.58,.077,.128,xe],[V*.5,V,.063,G],[V-.27,.094,.112,xe],[V-.13,.119,.088,G],[V,.08,.237,G],[V+.48,.048,.308,G],[V+.42,.032,.264,xe],[V+.64,.269,.34,G]])l.add(ce>V+.6?p:g,De(U,ce,O),De(we,he,we),ke);for(let ce=0;ce<6;ce++){let he=Mt(ce*jt/3),we=ft(ce*jt/3);R(De(U+.191*he,V+.015,O+.191*we),De(U+.271*he,V+.434,O+.271*we),.016,G),R(De(U+.325*he,V+.509,O+.325*we),De(U+.045*he,V+.762,O+.045*we),.012,xe)}for(let[ce,he]of[[.168,.182],[.234,.132],[.491,.141],[V-.333,.083],[V+.53,.29]])l.add(g,De(U,ce,O),De(he,.025,he),xe);Pe.add(new Vt(.258,.18,.415,6,1,!1,jt/6),De(U,V+.224,O),De(1,1,1),16766083),M(U,V+.806,O,.084,.111,.084,xe);for(let ce of[-1,1])w(U+.22*ce,V-.16,O,.42,.045,.05,G),R(De(U+.05*ce,V-.47,O),De(U+.39*ce,V-.16,O),.023,G),M(U+ce*.427,V-.162,O,.058,.072,.064,xe,x)}for(let U of[-1,1])Oe(U*6.47,-1.12),Oe(U*3.29,7.17),Oe(U*2.32,-5.75,2.25),Oe(U*2.63,12.65);let be=[16343625,16763961,4243898,16774597,15826331];function Ie(U,O,V,ce){let he=we=>U.clone().lerp(O,we).addScaledVector(y,-V*4*we*(1-we));for(let we=0;we<ce;we++){let ke=he(we/ce),lt=he((we+1)/ce);if(R(ke,lt,.011,8867893),Pe.add(x,ke,De(.041,.052,.041),16759632),we===0||we===ce-1)continue;let ut=f.p.length/3,et=hi(be[we%be.length]),ht=De(0,.15,1).normalize();f.vert(ke.clone().lerp(lt,.144),ht,et,1.03),f.vert(ke.clone().lerp(lt,.5).add(De(-.058,-.344-o()*.065,.114)),ht,et,.87),f.vert(ke.clone().lerp(lt,.856),ht,et),f.idx.push(ut,ut+1,ut+2)}}Ie(De(-6.47,2.47,-1.12),De(-2.32,2.16,-5.75),.23,13),Ie(De(6.47,2.47,-1.12),De(2.32,2.16,-5.75),.23,13);function oe(U,O){return U.userData.dynamic=!0,O&&(U.userData.action=O),e.add(U),U}let se=(U,O,V={})=>oe(U.mesh(V),O),ve=se(Pe,null,{emissive:16754498,emissiveIntensity:2.6,roughness:.36});ve.castShadow=ve.receiveShadow=!1;for(let U of[-1,1]){let we=function(ke,lt,ut,et,ht,Ct,Zt){ce.add(v,De(O+ke*Mt(he)+ut*ft(he),lt,V-ke*ft(he)+ut*Mt(he)),De(et,ht,Ct),Zt,m(0,he))},O=U*5.82,V=3.78,ce=new Fn,he=U*.45;for(let ke=0;ke<4;ke++)we(0,.477,ke*.144-.21,1.85,.072,.133,ke%2?_e:Le);for(let ke of[.69,.877])we(0,ke,.229,1.85,.154,.062,_e);for(let ke of[-1,1])we(.721*ke,.474,.245,.072,.948,.072,G),we(.721*ke,.222,-.218,.072,.444,.072,G),we(.72*ke,.425,0,.09,.092,.582,G);C(O,V,1.7,.72),b(O,V,1.23,.68),se(ce,"bench")}let Ve=2004402,Ue=15818037,je=new Fn;function tt(U,O,V,ce,he,we=g){U.add(we,O.clone().lerp(V,.5),De(ce,O.distanceTo(V),ce),he,new Un().setFromUnitVectors(y,V.clone().sub(O).normalize()))}for(let U of[-1,1]){for(let O of[-1,1])R(De(10.6+U*1.42,.04,11.6+.93*O),De(10.6+U*1.31,2.68,11.6),.078,Ve);w(10.6+U*1.365,.93,11.6,.157,.11,1.28,Ue),M(10.6+U*1.66,2.63,11.6,.135,.135,.135,Ue);for(let O of[-1,1]){let V=.59*U+O*.286;tt(je,De(V,0,0),De(V,-2.05,0),.024,9394481)}je.add(v,De(.59*U,-2.05,0),De(.73,.115,.422),U===1?xe:Ue)}R(De(8.95,2.63,11.6),De(12.25,2.63,11.6),.093,xe),C(10.6,11.6,3.17,1.64),b(10.6,11.6,2.45,1.47,.32);let I=se(je,"swing");I.position.set(10.6,2.63,11.6);let Y=new Fn,te=(U,O,V,ce,he,we,ke)=>Y.add(v,De(U,O,V),De(ce,he,we),ke);for(let U of[9.48,8.5])for(let O of[7,8])te(U,1.11,O,.121,2.22,.121,Ve),Y.add(d,De(U,2.24,O),De(.112,.143,.112),xe);te(9,1.34,7.5,1.19,.134,1.18,Le);for(let U=0;U<5;U++)te(9.52,.19+U*.234,7.5,.153,.083,.93,U%2?xe:_e);for(let U of[7,8])te(8.99,2.01,U,1.13,.125,.147,Ue);Y.add(new Xi(1.26,.833,4),De(9,2.689,7.5),De(1,1,1),14367522,m(0,jt*.25));function K(U){return De(8.48-2.65*U,1.42-1.13*U*U*(3-2*U),7.5)}for(let U=0;U<13;U++){let O=K(U/13),V=K((U+1)/13);Y.add(v,O.clone().lerp(V,.5),De(O.distanceTo(V)+.026,.077,.963),xe,m(0,0,Math.atan2(V.y-O.y,V.x-O.x)));for(let ce of[-1,1]){let he=De(0,.093,.46*ce);tt(Y,O.clone().add(he),V.clone().add(he),.109,Ue)}}se(Y,"slide"),C(7.74,7.5,3.89,1.16),b(7.74,7.5,2.92,.96);let z=oe(new _t(d,new Pt({color:1678024,roughness:.22})),"slide");z.scale.setScalar(.225),z.visible=!1;let ae=14070918,$=6719115,ue=new Fn;function Ee(U,O,V,ce,he){ue.add(new Vt(O,V,ce,32),De(0,U,0),De(1,1,1),he)}C(0,0,2.94),b(0,0,2.21,2.21,.72),Ee(.085,1.55,1.596,.17,$),Ee(.21,1.412,1.43,.17,12363909),Ee(.176,1.474,1.536,.065,ae),Ee(.256,1.495,1.475,.044,$);for(let U=0;U<22;U++){let O=U*Gn/22;ue.add(v,De(1.358*Mt(O),.378,1.358*ft(O)),De(.303,.207,.372),_(ae,.88+.26*o()),m(0,-O));let V=new Vt(1.55,1.586,.075,3,1,!0,O+jt/2,.28),ce=new Fs(1.185,1.55,3,1,O,.28).rotateX(-jt/2),he=_(ae,1.12+.19*o());if(ue.add(V,De(0,.487,0),De(1,1,1),he),ue.add(ce,De(0,.524,0),De(1,1,1),he),U%2===0){let we=De(1.521*Mt(O),.36,1.521*ft(O));ue.add(v,we,De(.028,.11,.11),xe,m(0,-O).multiply(m(jt/4))),ue.add(x,De(1.54*Mt(O),.36,1.54*ft(O)),De(.035,.048,.048),2131863)}}Ee(.485,1.209,1.21,.078,$),Ee(.522,.25,.405,.371,$),Ee(.767,.175,.24,.48,ae),Ee(.945,.34,.214,.13,$),Ee(1.085,.678,.305,.174,ae),Ee(1.198,.696,.704,.076,$),Ee(1.293,.084,.217,.204,xe);for(let[U,O,V,ce]of[[.676,.293,.308,.05],[.889,.269,.228,.041],[1.17,.713,.69,.039],[1.232,.702,.716,.027]])Ee(U,O,V,ce,xe);let fe=new An;for(let U=0;U<10;U++){let O=U*.2*jt+jt/2,V=U%2?.132:.244;fe[U?"lineTo":"moveTo"](Mt(O)*V,ft(O)*V)}fe.closePath();let E=new Ns(fe,{depth:.107,bevelEnabled:!0,bevelSegments:2,bevelSize:.039,bevelThickness:.028});ue.add(E,De(0,1.622,-.045),De(1,1,1),xe),se(ue,"fountain");let T=new Fn;for(let[U,O]of[[.365,1.245],[1.239,.678]])T.add(new Vt(O,O,.032,44),De(0,U,0),De(1,1,1),2395812);let q=(U,O)=>{let V=U*Gn/10,ce=.454+O*.657;return De(Mt(V)*ce,1.24+.58*O-1.46*O*O,ft(V)*ce)};for(let U=0;U<10;U++)for(let O=0;O<10;O++)tt(T,q(U,O/10),q(U,(O+1)/10),.028-.0013*O,9829119);se(T,"fountain",{roughness:.12,metalness:.28,emissive:1070185});let de=new us(new fs(.029,0),new ln({color:13171967}),n?20:60);de.frustumCulled=!1,oe(de,"fountain");let Te=[];for(let U=0;U<3;U++){let O=oe(new _t(new xn(1,.014,4,38),new ln({color:14942207,transparent:!0,opacity:.45,depthWrite:!1})),"fountain");O.position.y=.389,O.rotation.x=jt/2,Te.push(O)}let me=new Fn,Ge=nc(256);Ge.lineCap="round",Ge.lineJoin="round",Ge.strokeStyle="#97897e",Ge.lineWidth=4,Ge.beginPath(),Ge.moveTo(128,5),Ge.lineTo(128,256),Ge.stroke();for(let U=0;U<102;U++){let O=(U+3)/112,V=U%2?1:-1,ce=(.38+o()*.62)*110*O**.74,he=5+O*213,we=155+Math.floor(95*o());Ge.strokeStyle="rgb("+we+","+we+","+we+")",Ge.lineWidth=1.6+3.8*O,Ge.beginPath(),Ge.moveTo(128,he),Ge.quadraticCurveTo(128+V*ce*.44,he+ce*.32,128+V*ce,he+ce*.07),Ge.stroke();for(let ke=0;ke<11;ke++){let lt=ke/12,ut=128+V*ce*lt,et=he+ce*(.61*lt-.54*lt*lt);Ge.lineWidth=1+3*o(),Ge.beginPath(),Ge.moveTo(ut,et),Ge.lineTo(ut+V*(1-lt*.85)*ce*(.09+o()*.18),et+ce*(o()-.57)*.28),Ge.stroke()}}function ze(U,O,V,ce,he){let we=o()*jt,ke=ce*(.215+o()*.143);for(let lt=0;lt<2;lt++){let ut=we+lt*jt/2,et=Mt(ut),ht=ft(ut),Ct=me.p.length/3;for(let[Zt,un]of[[0,0],[1,0],[1,1],[0,1]]){let Jt=(Zt*2-1)*ke;me.vert(De(U+et*Jt,O+un*ce,V+ht*Jt),De(.31*Zt-.155,.866,.42).normalize(),he,.55+.63*un,Zt,un)}me.idx.push(Ct,Ct+1,Ct+2,Ct,Ct+2,Ct+3)}}let Ke=U=>1-.57*Math.exp(-((Mt(U)+.32)**2+(ft(U)+.947)**2)*11),Ze=(U,O)=>{let V=ft(6*U+.57*O)+.47*Mt(13*U+.31*O)+.27*ft(32*U+O)+.17*Mt(61*U+O*.821)+.11*ft(113*U-O);return Ke(U)*([0,1.15,3.5,5.7,4.7,8.1,15.7,8.1][O]+V*[0,.41,1.1,1.82,1.76,3,4.1,1.54][O])},Ne=U=>25.3+1.82*ft(7*U)+1.4*Mt(13*U)+6.2*Ji(0,ft(U))**8,We=n?124:224,it=c.p.length/3,Qe=[5461841,7107899,6719050,4354651,2509122,4217701,6256257,7831461];for(let U=0;U<=We;U++){let O=U*Gn/We,V=Mt(O),ce=ft(O);for(let he=0;he<8;he++){let we=Ne(O)+[0,1.34,4.7,8,13,20,31,40][he],ke=he?Ze(O,he):-2.25,lt=hi(Qe[he]).multiplyScalar(.85+.22*o());he===6&&ke>17&&lt.lerp(hi(14407878),kh(.96,(ke-17)*.19));let ut=De(-V,1.27+.56*ft(12*O),-ce).normalize(),et=it+U*8+he;if(c.vert(De(V*we,ke,ce*we),ut,lt),U&&he&&c.idx.push(et-9,et-1,et,et-9,et,et-8),(he===3||he===2||he===5||he===1)&&o()<(n?.52:.78)){let ht=(he===1?3.2:4.6)+o()*5;ze(V*we,ke-.74,ce*we,ht*Ke(O),hi(he===5?4285043:he===1?3960907:3301457).multiplyScalar(.83+.52*o()))}}}let qe=me.mesh({map:ic(Ge),emissive:1125678,emissiveIntensity:.48,alphaTest:.31,side:rn});qe.castShadow=qe.receiveShadow=!1,e.add(qe);for(let U=0;U<60;U++){let O=U*Gn/60,V=(18.7+1.2*o())/Ji(_n(Mt(O)),_n(ft(O))),ce=Mt(O)*V,he=ft(O)*V;if(he>12)continue;let we=1.1+1.8*o();if(n?M(ce,.08,he,2,we,2,F[U%5],d,c):N(De(ce,.3,he),2.28,F[U%5],22,we*.59),U%3===0){let ke=ce*1.07,lt=he*1.07,ut=(4.4+2.7*o())*Ke(O);c.add(g,De(ke,ut*.5,lt),De(.29,ut,.3),7358513);for(let et=0;et<4;et++){let ht=U*1.11+et*Gn/4,Ct=U%12===0?[15242389,16756663,16751791,15304094][et]:F[(U+et)%5],Zt=De(ke+Mt(ht)*1.37,ut+.79*ft(U+et*.88),lt+ft(ht)*1.32);n?M(Zt.x,Zt.y,Zt.z,2.1,2.24,2.1,Ct,d,c):N(Zt,2.44,Ct,32,1.28)}}}let at=nc(512);at.fillStyle="#73cae1",at.fillRect(0,0,512,512);for(let U=0;U<340;U++){let O=o()*512,V=o()*512,ce=at.createRadialGradient(O,V,0,O,V,56);ce.addColorStop(0,U%2?"#1176a52f":"#d4ffff3a"),ce.addColorStop(1,"#6acfe000"),at.fillStyle=ce,at.fillRect(O-56,V-56,112,112)}for(let U=0;U<800;U++)at.fillStyle=U%3?"#f4fffd65":"#1ba6c733",at.fillRect(o()*512,o()*512,5+23*o(),.62+1.3*o());let J=ic(at);J.wrapS=J.wrapT=kn,J.repeat.set(7,12);let Fe=oe(new _t(new Hn(95,95),new Pt({map:J,bumpMap:J,bumpScale:.32,color:4505047,roughness:.145,metalness:.36,envMapIntensity:1.1})));i.lake=Fe,Fe.rotation.x=-jt/2,Fe.position.set(0,-.69,0);for(let U of[-1,1])for(let O=0;O<32;O++){let V=O*1.32-20,ce=U*(19.79+.67*o());for(let[he,we]of[[V,ce],[ce,V]])we<13&&M(he,-.57,we,1.36,.61+o()*.59,1.36,O%4?8631369:10198411,x,c)}let A=new Hn(40,40,72,72);A.rotateX(-jt/2);let k=A.attributes.position;for(let U=0;U<k.count;U++){let O=k.getX(U),V=k.getZ(U),ce=Ji(_n(O),_n(V));V>13.34?k.setY(U,-2.5):ce>17.4&&k.setY(U,(ce-17.4)*(.06+.14*ft(O*.73+V*.7))-(ce>19?.51:0))}A.computeVertexNormals(),C(7.99,15,22.02,3.28),C(-14.5,15,11.1,3.28);for(let U=-20;U<20;U++)if(U<-9||U>-4){let O=13.31+.32*o();M(U,-.45,O,.76+.31*o(),.45+.23*o(),.69+.23*o(),U%3?8550770:9537669,x,c,m(.23*o(),o()*Gn,.26*o())),M(U+.46,-.58,O+.51,.27+o()*.43,.34,.35+o()*.36,6839892,x,c,m(.08,o()*Gn,.1))}let L=ic(a),D=new _t(A,new Pt({map:L,roughness:.87,bumpMap:n?null:L,bumpScale:.046}));i.ground=D,D.receiveShadow=!0,D.userData.terrain=!0,D.userData.dynamic=!0,e.add(D);let B=c.mesh({});B.castShadow=!1,B.receiveShadow=!1,e.add(l.mesh({}),B,h.mesh({map:Jx(o),alphaTest:.41,side:rn}),u.mesh({side:rn}),f.mesh({side:rn}));let X=[];for(let U=0;U<(n?3:8);U++){let O=new Fn;for(let ce of[-1,1]){let he=[16744480,6978298,16762422,16409994][U%4];O.add(x,De(ce*.075,.01,.023),De(.093,.017,.067),he),O.add(x,De(ce*.051,0,-.056),De(.047,.015,.051),he),O.add(x,De(ce*.112,.024,.023),De(.025,.01,.02),2365732)}let V=se(O,null,{emissive:4792834});V.castShadow=!1,X.push(V)}let re=0,ye={swing:-10,slide:-10,fountain:-10};i.play=U=>{Object.hasOwn(ye,U)&&(ye[U]=re)};let He=new wt;return U=>{re=U,J.offset.x=.017*U,J.offset.y=.004*U;let O=Math.max(0,1-(U-ye.swing)/6);I.rotation.x=ft(2.73*U)*.033+ft((U-ye.swing)*3.12)*O*.53;let V=(U-ye.slide)*.52;if(z.visible=V<1.23,z.visible){let he=Math.min(1,V*V*1.65);if(z.position.copy(K(he)),z.position.y+=.242,he===1){let we=V-.779;z.position.x-=3.9*we,z.position.y=.225+Math.abs(Mt(we*14))*.297*(1-we/.45)}}let ce=Ji(0,1-(U-ye.fountain)/2.75);for(let he=0;he<de.count;he++){let we=(he*.61803+U*(.84+he%3*.12))%1,ke=q(he%10,we);ke.y+=.12+ft(jt*we)*(.38+.16*ft(he*17)+ce*1.55),de.setMatrixAt(he,He.makeTranslation(ke.x,ke.y,ke.z))}de.instanceMatrix.needsUpdate=!0;for(let he=0;he<Te.length;he++){let we=(he/3+U*.578)%1;Te[he].scale.setScalar(.48+.742*we),Te[he].material.opacity=.58*(1-we)}for(let he=0;he<X.length;he++){let we=X[he],ke=U*(.52+he*.038)+he*5.18;we.position.set((he%2?1:-1)*(4.4+1.75*Mt(ke)),.97+.31*ft(ke*3.5),5.44-he%3*4+1.28*ft(ke)),we.scale.x=.62+.36*ft(ke*29),we.rotation.set(.18*Mt(U*2),-ke,.69*ft(U*6+he))}}}var Zo=(...i)=>new W(...i),ed=i=>Math.min(1,Math.max(0,i));function $x(i,e){let t=e?384:768,n=new Uint8Array(4*t*t),s=11920,r=()=>(s=Math.imul(s,16807)>>>0)/4294967296,o=new Float32Array(256*256).map(r);function a(c,h){let u=Math.floor(c),f=Math.floor(h),d=c-u,x=h-f,v=d*d*(3-2*d),g=x*x*(3-2*x),p=u&255,y=u+1&255,_=(f&255)*256,m=(f+1&255)*256;return(1-g)*((1-v)*o[p+_]+v*o[y+_])+g*((1-v)*o[p+m]+v*o[y+m])}for(let c=0,h=0;c<t;c++)for(let u=0;u<t;u++){let f=(u+.5)/t*40-20,d=(c+.5)/t*40-20,x=ed((.23-sc(f,d))*8),v=a(f*.83,d*.98)*.52+a(f*1.63,d*1.71)*.22+a(f*4.8,d*4.8)*.15+a(f*11,d*11)*.08+r()*.03;n[h++]=255*x,n[h++]=255*v,n[h++]=255*(.42*a(f*5,d*5)+.48*a(f*9,d*11)+.1*r()),n[h++]=0}for(let c of i){let h=(c.x+20)*t/40,u=(c.z+20)*t/40,f=(c.y>2.2?4.4:3.3)*t/40;for(let d=Math.max(0,Math.floor(u-f));d<=Math.min(t-1,u+f);d++)for(let x=Math.max(0,Math.floor(h-f));x<=Math.min(t-1,h+f);x++){let v=((x-h)**2+(d-u)**2)/(f*f),g=(x+d*t)*4+3;n[g]=Math.min(255,n[g]+Math.round(221*ed(1-v)**3/(1+6*v)))}}let l=new vi(n,t,t);return l.minFilter=l.magFilter=vn,l.needsUpdate=!0,l}function Kx(i){let e=[],t=[],n=[];for(let[o,a]of i){let l=e.length/3;for(let[c,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(o.x,o.y,o.z),t.push(c,h,a);n.push(l,l+1,l+2,l,l+2,l+3)}let s=new It;s.setIndex(n),s.setAttribute("position",new dt(e,3)),s.setAttribute("corner",new dt(t,3));let r=new _t(s,new Nn({transparent:!0,depthWrite:!1,blending:Os,vertexShader:`attribute vec3 corner; varying vec2 v; varying float power;
   void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     float d=length(p.xyz);v=corner.xy;
     power=smoothstep(.37,1.65,d)*min(1.,corner.z*1.35);
     p.xyz-=normalize(p.xyz)*min(.42,corner.z*.24);
     p.xy+=v*corner.z*(.96+.012*d);
     gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec2 v; varying float power;
   void main(){
     float d=length(v);
     float glow=pow(max(0.,1.-d),3.)*.39+exp(-d*d*52.)*.29;
     gl_FragColor=vec4(1.,.52,.144,glow*power);
   }`}));return r.frustumCulled=!1,r.renderOrder=5,r.raycast=()=>{},r}function jx(i,e,t,n,s,r,o){let a=r==="high";if(r==="low")return()=>{};let c=i.extensions.has("EXT_color_buffer_float"),h=new li(a?512:320,a?320:208,{type:c?Ci:ei}),u=new fn,f=Zo(),d=Zo(0,-900,0),x=new Un,v=-500,g=0,p=0;return o.reflection.value=h.texture,(y,_,m)=>{if(o.live.value=_?1:0,!_){v=-999;return}let w=y.position.distanceToSquared(d)>.001||x.angleTo(y.quaternion)>.004;if(g===y.aspect&&p===y.fov&&m-v<(w?a?30:49:310))return;v=m,g=y.aspect,p=y.fov,d.copy(y.position),x.copy(y.quaternion),u.position.copy(d),u.position.y*=-1,y.getWorldDirection(f).add(d),f.y*=-1,u.up.set(0,-1,0),u.lookAt(f),u.projectionMatrix.copy(y.projectionMatrix),u.projectionMatrixInverse.copy(y.projectionMatrixInverse),u.updateMatrixWorld(),o.toMirror.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse);let M=i.getRenderTarget(),R=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,t.visible=n.visible=s.visible=!1;try{i.setRenderTarget(h),i.render(e,u)}finally{i.setRenderTarget(M),i.shadowMap.needsUpdate=R,t.visible=n.visible=s.visible=!0}}}var Qx=`
uniform sampler2D weatherMap;
uniform float night;
varying vec3 street;
`,e_=`
uniform mat4 toMirror;
uniform sampler2D reflection;
uniform float live;
uniform vec3 lanterns[8];
uniform float phase;
vec3 laneReflection(vec3 p,vec2 distort,float pool){
  vec3 toEye=normalize(cameraPosition-p);
  vec4 q=toMirror*vec4(p.x,0.,p.z,1.);
  vec2 uv=.5+.5*q.xy/max(.001,q.w);
  vec3 reflected=vec3(.31,.184,.282);
  if(live>.5){
    vec2 b=uv+distort;
    vec2 d=vec2(0.,mix(.015,.003,pool));
    reflected=texture2D(reflection,b).rgb*.52;
    reflected+=(texture2D(reflection,b+d).rgb+texture2D(reflection,b-d).rgb)*.24;
  }
  // Stretch the small lamp cores through capillary ripples.
  vec3 streak=vec3(0.);
  for (int i=0;i<8;i++){
    vec3 delta=lanterns[i]-p;
    float f=dot(normalize(delta),vec3(-toEye.x,toEye.y,-toEye.z));
    float s=max(0.,1.-f+distort.x*.16);
    streak+=vec3(1.82,.72,.13)*max(0.,1.-length(delta)*.066)/(1.+s*412.);
  }
  return reflected+streak;
}
`,t_=`
 vec2 plane=street.xz;
 vec4 rain=texture2D(weatherMap,plane*.025+.5);
 float wet=smoothstep(.275,.68,rain.g);
 float pool=smoothstep(.553,.608,rain.g);
 vec2 ripple=(vec2(rain.b,texture2D(weatherMap,plane*.025+.56).b)-.5);
 float grazing=1.-clamp(dot(normalize(cameraPosition-street),vec3(0.,1.,0.)),0.,1.);
 vec2 spread=ripple*mix(vec2(.072,.14),vec2(.016,.031),pool);
 // Occasional drops from the trees disturb the brightest puddles.
 vec2 cell=floor(plane*.83);
 vec2 key=fract(sin(vec2(dot(cell,vec2(25.1,71.2)),dot(cell,vec2(52.1,11.4))))*1357.158);
 vec2 offset=fract(plane*.83)-.2-.6*key;
 float stamp=fract(phase*.26+key.y*4.);
 float peak=length(offset)-stamp*.68;
 float wave=(1.-smoothstep(.003,.016,abs(peak)))*(1.-smoothstep(.08,.41,stamp))*pool;
 spread+=wave*offset*.075;
 vec3 mirrorColor=laneReflection(street,spread,pool)+wave*vec3(.18,.14,.1);
 float amount=(.13+.31*wet+.42*pool)*(.48+.68*grazing);
 vec3 soaked=outgoingLight*mix(.53,.29,wet)+mirrorColor*amount;
 outgoingLight=mix(outgoingLight,soaked,rain.r*night);
`,n_=`
 vec2 grain=vec2(texture2D(weatherMap,fract(street.xz*.075)).b,texture2D(weatherMap,fract(street.zx*.063)).g)-.5;
 vec3 timber=laneReflection(street,grain*vec2(.064,.153),.2);
 outgoingLight=mix(outgoingLight,.69*outgoingLight+timber*.23,night);
`,i_=`
 vec2 flow=street.xz*.045;
 vec2 ripple=vec2(texture2D(weatherMap,fract(flow+phase*.004)).b,texture2D(weatherMap,fract(flow-phase*.009)).b)-.5;
 vec3 shimmer=laneReflection(street,ripple*vec2(.072,.24),.37);
 outgoingLight=mix(outgoingLight,outgoingLight*vec3(.28,.62,.83)+shimmer*mix(.19,.45,live),night);
`;function td(i,e,t,n,s){let r=t.root,o=t.lamps,a=o.map(p=>[p,1.77]),l=o.slice(),{ground:c,lake:h}=t;for(let[p,y]of Object.entries(n)){let _=p==="greenhouse";for(let m of[-1,1]){let w=y.localToWorld(Zo(m*(_?1.59:1.064),1.96,.56));a.push([w,.95]),l.push(w),p==="library"&&a.push([y.localToWorld(Zo(m*2.195,4.54,.24)),1.04]),p!=="home"&&!_&&a.push([y.localToWorld(Zo(m*2.355,1.47,.58)),.59])}}let u=Kx(a);r.add(u);let f=$x(l,s==="low"),d={weatherMap:{value:f},night:{value:1},reflection:{value:f},live:{value:0},toMirror:{value:new wt},lanterns:{value:o},phase:{value:0}},x=new Set;function v(p){let y=p.material;if(!y?.isMeshStandardMaterial||x.has(y))return;x.add(y);let _=p===c?"stone":p===h?"water":y.name==="quay"?"plank":"bounce";y.customProgramCacheKey=()=>_,y.onBeforeCompile=m=>{Object.assign(m.uniforms,d),m.vertexShader=`varying vec3 street;
`+m.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      street=(modelMatrix*vec4(transformed,1.)).xyz;`),m.fragmentShader=Qx+(_==="bounce"?"":e_)+m.fragmentShader.replace("#include <opaque_fragment>",`
      float lightField=texture2D(weatherMap,street.xz*.025+.5).a;
      float power=lightField*night*clamp(1.4-abs(street.y-1.57)*.36,0.,1.);
      outgoingLight+=power*diffuseColor.rgb*vec3(1.08,.423,.121);
      if(night>.0){
        ${_==="stone"?t_:_==="water"?i_:_==="plank"?n_:""}
      }
      #include <opaque_fragment>`)}}r.traverse(v);let g=jx(i,e,c,h,t.deck,s,d);return(p,y,_,m,w,M)=>{u.visible=y,d.night.value=y?_==="atlas"?.64:1:0,d.phase.value=M,g(p,y&&_==="explore"&&!m,w)}}import{load as L_,persist as U_,saveIssue as N_,levelFor as F_,SAVE_KEY as B_}from"./journal.js";var s_=[-17,17,-10,15.6],nd=[-3.55,3.55,-3.45,4.34],ti={bakery:{x:-12,z:1,a:Math.PI/2,name:"Sunrise bakery",host:"Poppy",line:"Help me share the cookies fairly."},greenhouse:{x:11,z:-9,a:0,name:"Glasshouse lab",host:"Sage",line:"Let\u2019s grow festival plants together!"},library:{x:0,z:-9,a:0,name:"Harbor library",host:"Bea",line:"Can you find our missing paper sun?"},home:{x:-11,z:-9,a:0,name:"Hill cottages",host:"Finn",line:"Decorate your tiny dream room."},market:{x:12,z:1,a:-Math.PI/2,name:"Pawprint market",host:"Nell",line:"Can you pay the exact price for a puppy toy?"},pier:{x:-6,z:17,a:Math.PI,name:"Penguin pier",host:"Kai",line:"Let\u2019s share lunch fairly with the penguins!"}};function Ys(i,e=1.7){return{x:i.x+Math.sin(i.a)*e,z:i.z+Math.cos(i.a)*e}}function id(){return Object.values(ti).map(i=>({...Ys(i,-2.65),w:Math.abs(Math.sin(i.a))>.5?7.1:8.4,d:Math.abs(Math.sin(i.a))>.5?8.4:7.1}))}function zh(i,e=s_,t=.31){let[n,s,r,o]=e;function a(u,f){return u>=n&&u<=s&&f>=r&&f<=o&&!i.some(d=>Math.abs(d.x-u)<d.w/2+t&&Math.abs(d.z-f)<d.d/2+t)}function l(u){return u&&Number.isFinite(u.x)&&Number.isFinite(u.z)}function c(u,f){if(!l(u)||!l(f)||!a(f.x,f.z))return!1;let d=Math.ceil(Math.hypot(u.x-f.x,u.z-f.z)/.14);for(let x=1;x<=d;x++)if(!a(u.x+(f.x-u.x)*x/d,u.z+(f.z-u.z)*x/d))return!1;return!0}function h(u,f){if(!l(u)||!l(f))return[];if(c(u,f))return[f];let d={x:Math.max(n,Math.min(s,f.x)),z:Math.max(r,Math.min(o,f.z))},x=.45,v={x:u.x,z:u.z,g:0,f:0,i:0,j:0},g=[v],p=new Map([[0,0]]),y=new Set,_=C=>Math.hypot(d.x-C.x,d.z-C.z),m=v;for(let C=0;g.length&&C<5500;C++){let b=0;for(let F=1;F<g.length;F++)g[F].f<g[b].f&&(b=F);let S=g[b];g[b]=g[g.length-1],g.pop();let N=S.i*256+S.j;if(!y.has(N)){if(y.add(N),_(S)<_(m)&&(m=S),_(S)<.5&&c(S,d)){m={...d,parent:S};break}if(_(S)<.45)break;for(let F=-1;F<=1;F++)for(let Z=-1;Z<=1;Z++){let Q=S.i+F,j=S.j+Z,le=Q*256+j,Me=S.g+x*Math.hypot(F,Z);if(y.has(le)||p.get(le)<=Me)continue;let G={x:u.x+Q*x,z:u.z+j*x,i:Q,j,g:Me,parent:S};!a(G.x,G.z)||!c(S,G)||(G.f=Me+_(G),g.push(G),p.set(le,Me))}}}let w=[];for(;m.parent;)w.unshift({x:m.x,z:m.z}),m=m.parent;let M=[],R=u;for(;w.length;){let C=w.length-1;for(;C>0&&!c(R,w[C]);)C--;R=w[C],M.push(R),w.splice(0,C+1)}return M}return{free:a,clear:c,path:h}}var rc={bakery:"math",greenhouse:"science",library:"english",build:"math"};function oc(i){return i.sunbeam7??={stops:{},lessons:{},history:[],settings:{},build:{},pet:"Moss",care:{}}}function sd(i,e,t,n){let s=oc(i),r=s.lessons[e],o=rc[e]??"math",a=r?.grade??i.grades[o],l=s.history;l.push({id:e,subject:o,grade:a,level:r?.level??i.difficulty,hints:r?.hints||0,assisted:!!(r?.hints||r?.errors),topic:String(n).slice(0,90),correct:t,date:Date.now()}),l.length>120&&l.shift(),r&&(r.tries=(r.tries||0)+1,t||(r.errors=(r.errors||0)+1))}function rd(i,e){let t=oc(i);if(e==="market"||e==="pier")return t.excursions??={},t.excursions[e]?0:(t.excursions[e]=Date.now(),i.stars+=5,i.lifetimeStars+=5,5);if(!Object.hasOwn(rc,e)||t.stops[e])return 0;let n=t.lessons[e]||{},s=e==="build"?5:10;return t.stops[e]={stars:s,grade:n.grade??i.grades[rc[e]],date:Date.now(),errors:n.errors||0,hints:n.hints||0},i.stars+=s,i.lifetimeStars+=s,Object.keys(t.stops).length===4&&(t.ribbon=!0),s}var Zs=i=>Object.keys(rc).find(e=>!i.stops[e]);function gs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new It,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=od(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let x=od(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function od(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new kt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<t;x++){let v=h.getComponent(f,x);a.setComponent(f+u,x,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function $i(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;function n(s){if(!(s.userData.dynamic||s.userData.action||!s.visible)){if(s.isMesh&&!s.children.length&&!s.isInstancedMesh&&!Array.isArray(s.material)){let r=[s.material.id,!!s.geometry.index,Object.keys(s.geometry.attributes).sort()].join("/");t.has(r)||t.set(r,[]),t.get(r).push(s)}s.children.forEach(n)}}n(i);for(let s of t.values()){if(s.length<2)continue;let r=gs(s.map(o=>o.geometry.clone().applyMatrix4(new wt().multiplyMatrices(e,o.matrixWorld))));if(r){for(let o of s)o.removeFromParent();i.add(new _t(r,s[0].material))}}}function Jo(i){let e=new Set;i.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let n of[t.material].flat()){e.add(n);for(let s of Object.values(n))s?.isTexture&&e.add(s)}});for(let t of e)t.dispose();i.removeFromParent()}async function ad(i,e,t){let n=t==="low",s=t==="high";i.toneMapping=dl,i.shadowMap.enabled=!n,i.shadowMap.type=rl;let r=new Dr(16760434,1),o=new Oo(14081023,14264197,1),a=new Dr(16772028,1);r.castShadow=!0,r.shadow.mapSize.setScalar(s?2048:1024),Object.assign(r.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:.3,far:80}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-29e-5,r.shadow.normalBias=.024,e.add(r,o,a);let l;try{if(l=await new Bo().loadAsync(new URL("assets/horizon.webp",document.baseURI).href),n){let v=document.createElement("canvas");v.width=1792,v.height=448,v.getContext("2d").drawImage(l.image,0,0,v.width,v.height),l.image=v,l.needsUpdate=!0}}catch{l=new vi(new Uint8Array([211,165,142,255,97,81,135,255]),1,2),l.magFilter=l.minFilter=vn,l.needsUpdate=!0}l.wrapS=kn;let c=new _t(new cn(105,36,22),new Nn({side:Mn,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},dusk:{value:1},skyMap:{value:l}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}",fragmentShader:`varying vec3 ray;uniform float uTime,dusk; uniform sampler2D skyMap;
  void main(){
   vec3 d=normalize(ray);
   float alt=asin(clamp(d.y,-1.,1.)),a=atan(d.x,-d.z);
   float v=max(.0,alt-.228);
   vec2 uv=vec2(.5+(a+.219)/6.2831853,.63661977*v);
   uv.x+=.022*sin(uTime*.017)*smoothstep(.052,.52,v);
   vec3 sampleSky=texture2D(skyMap,uv).rgb;
   vec3 sunset=sampleSky*sampleSky;
   sunset= sunset/max(vec3(.035),1.-sunset);
   float sunDistance=length(d-normalize(vec3(-.304,.296,-1.)));
   sunset= mix(vec3(.29,.21,.36),sunset,smoothstep(.012,.249,alt));
   sunset+=vec3(1.,.34,.086)*exp(-12.*sunDistance)*1.62;
   sunset*=vec3(1.01,.87,1.25);
   vec3 morning=mix(vec3(1.45,1.85,2.),vec3(.04,.31,.95),smoothstep(-.05,.91,alt));
   float clouds=smoothstep(.21,.46,sampleSky.r)*smoothstep(.23,.41,alt);
   morning=mix(morning,vec3(1.9,2.34,2.5),clouds);
   gl_FragColor=vec4(mix(morning,sunset,dusk),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));c.renderOrder=2,e.add(c),e.fog=new Mo(12031409,.023);let h=new Hr(i);function u(v){let y=new Uint16Array(32768);for(let w=0;w<64;w++)for(let M=0;M<128;M++){let R=w/64,C=M/128,b=R>.5,S=10*Math.exp(-420*((C-.202)**2+(R-.584)**2));(v?b?[.83-.72*R+S,.62-.46*R+S*.5,.83-.25*R+S*.2,1]:[.22,.137,.15,1]:b?[.85-.46*R+S,1.12-.42*R+S*.86,1.3+S*.5,1]:[.36,.32,.23,1]).forEach((F,Z)=>y[(M+w*128)*4+Z]=go.toHalfFloat(F))}let _=new vi(y,128,64,Vn,Ci);_.mapping=Lr,_.needsUpdate=!0;let m=h.fromEquirectangular(_);return _.dispose(),m.texture}let f=u(!1),d=u(!0);h.dispose();let x="";return(v,g,p,y,_)=>{let m=[p,y,_].join("|");c.position.copy(v.position),c.material.uniforms.uTime.value=g,m!==x&&(x=m,i.shadowMap.needsUpdate=!0,c.material.uniforms.dusk.value=y?1:0,e.environment=p||!y?f:d,e.environmentIntensity=p?.29:y?.36:.37,i.toneMappingExposure=p?1.01:y?_?1.25:.927:1.03,e.fog.density=p?.004:_?.0045:y?.027:.019,e.fog.color.set(y?9601450:12772332),p?(r.position.set(-8,14,7),r.color.set(16768443),r.intensity=1.35,o.color.set(16772825),o.groundColor.set(16763574),o.intensity=1.73,a.position.set(3,4,-6),a.color.set(16761731),a.intensity=1.13):y?(r.position.set(-10,12,-29),r.color.set(16756069),r.intensity=2.19,o.color.set(11650815),o.groundColor.set(13014453),o.intensity=_?1.31:.6,a.position.set(5,6,9),a.color.set(16769496),a.intensity=.29):(r.position.set(-13,17,5),r.color.set(16770749),r.intensity=2.13,o.color.set(14085631),o.groundColor.set(16763041),o.intensity=1.04,a.position.set(6,6,-9),a.color.set(16768152),a.intensity=.84))}}function $o(i,e=3547204,t=.43){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"white"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new _t(new Hn(2*i,2*i),new ln({map:new $n(n),color:e,transparent:!0,opacity:t,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.028,o}function r_(){let i=document.createElement("canvas");i.width=512,i.height=96;let e=i.getContext("2d"),t=731,n=()=>(t=Math.imul(t,48271)>>>0)/4294967296;e.fillStyle="#e6d7c5",e.fillRect(0,0,512,96);for(let r=0;r<690;r++){let o=n()*600-120,a=n()*96,l=n()*180;e.strokeStyle=r%3?"#53283926":"#fff7d28a",e.lineWidth=.12+n()*1.53,e.beginPath(),e.moveTo(o,a),e.bezierCurveTo(o+l*.32,a+n()*5-2.5,o+l*.76,a+n()*5-2.5,o+l,a+1),e.stroke()}for(let[r,o]of[[74,24],[365,66]])for(let a=1;a<7;a++)e.beginPath(),e.ellipse(r,o,a*4,a*1.34,0,0,Math.PI*2),e.lineWidth=a===1?3:1,e.strokeStyle="#673b3461",e.stroke();e.fillStyle="#52213455",e.fillRect(0,0,512,3),e.fillRect(0,94,512,2);let s=new $n(i);return s.colorSpace=sn,s.anisotropy=4,s}function ld(i){let e=new Lt,t=r_(),n=new Lt,s=[],r=[],o=new Map,a=_=>(o.has(_)||o.set(_,new Pt({color:_,roughness:.68})),o.get(_)),l=10969142,c=16765842,h=16770215,u=2638678,f=new en,d=new Vt(1,1,1,10),x=new cn(1,12,8);function v(_,m,w,M,R,C,b,S,N){let F=new _t(m,a(w));return F.position.set(M,R,C),F.scale.set(b,S,N),F.castShadow=F.receiveShadow=!0,_.add(F),F}let g=(_,m,...w)=>v(_,f,m,...w),p=(_,m,w,M,R,C,b)=>v(_,d,m,w,M,R,C,b,C),y=(_,m,...w)=>v(_,x,m,...w);for(let _=0;_<42;_++){let m=13.29+_*.254;for(let w=0;w<3;w++){let M=-9.1+w*3.1,R=g(e,[12025937,13404757,12685925,12154444][(_*3+w)%4],M,-.104,m,3.087,.22,.245);R.rotation.y=_%2?Math.PI:0,Object.assign(R.material,{name:"quay",map:t,bumpMap:t,bumpScale:.044,roughness:.37});for(let C of[-1,1])p(n,u,M+C*1.43,.009,m,.022,.009)}}for(let _ of[-1,1]){let m=-6+_*4.54;for(let b=0;b<8;b++){let S=13.56+b*1.41;p(n,l,m,-.21,S,.153,2.13);for(let N of[.53,.61,.69,.85])p(n,N===.85?c:h,m,N,S,.167,.069);if(b<7)for(let N=0;N<6;N++){let F=Z=>.6-.234*Math.sin(Z*Math.PI/6);g(n,h,m,(F(N)+F(N+1))*.5,S+(N+.5)*.235,.056,.058,.274).rotation.x=-Math.atan2(F(N+1)-F(N),.235)}}let w=v(n,new xn(.309,.082,8,32),15421506,m,.524,14.965,1,1,1);w.rotation.y=Math.PI/2;for(let b=0;b<4;b++){let S=b*Math.PI/2;v(n,new xn(.309,.086,6,5,.46),16773067,m,.524,14.965,1,1,1).rotation.set(S-.23,Math.PI/2,0)}let M=new Lt,R=1517891,C=16775650;M.position.set(-6+_*2.44,.741,16.37);for(let b of[-1,1])y(M,16750872,b*.14,.055,.1,.132,.062,.214),y(M,R,b*.332,.445,0,.087,.298,.118).rotation.z=.5*b,y(M,C,b*.13,.88,.195,.183,.22,.134),y(M,R,b*.133,.93,.315,.051,.058,.035),y(M,16777215,b*.132,.951,.349,.015,.015,.009);y(M,R,0,.45,0,.331,.43,.303),y(M,C,0,.435,.171,.269,.362,.162),y(M,R,0,.89,0,.356,.33,.317),y(M,16756502,0,.812,.322,.108,.057,.119),p(M,_===1?15090489:3652261,0,.632,0,.325,.102),$i(M),M.userData.action="enter:pier",i.add(M),r.push(M);for(let b=0;b<3;b++){let S=-6+_*(2.44+b*.66),N=16.37;p(n,l,S,.359,N,.397,.73);for(let F of[.11,.55,.708])p(n,u,S,F,N,.405,.053);p(n,c,S,.73,N,.343,.023)}}for(let _=0;_<3;_++){let m=new Lt;m.position.set([3,-14,12][_],-.58,[19,17,24][_]),m.rotation.y=[.53,-.75,-.65][_],i.add(m),m.scale.setScalar(_===2?1.3:.94),y(m,7813410,0,0,0,2,.54,.823),y(m,[12075307,2322081,2593911][_],0,.16,0,1.98,.405,.826),y(m,c,0,.33,0,2.03,.245,.851),y(m,l,0,.39,0,1.89,.23,.728),p(m,l,0,2.33,0,.052,3.7),g(m,l,0,1,0,3.31,.082,.069);for(let w of[-1,1]){let M=[],R=[];for(let b=0;b<=9;b++)for(let S=0;S<=9;S++){let N=b/9,F=S/9,Z=b*10+S;M.push(w*(.08+F*1.55*(1-N)),1.1+N*(w===1?2.89:2.32),.38*Math.sin(F*Math.PI)*(1-N)),S&&b&&R.push(Z-11,Z-10,Z,Z-11,Z,Z-1)}let C=new It;C.setAttribute("position",new dt(M,3)),C.setIndex(R),C.computeVertexNormals(),v(m,C,w===1?16774606:16764548,0,0,0,1,1,1).material.side=rn}g(m,15419700,.29,4.06,0,.58,.257,.043),$i(m),s.push(m)}for(let _ of[-1,1])for(let m of[-1,1])for(let w=0;w<6;w++){let M=.52+w*.107,R=Math.cos(M)*4.46*_,C=Math.sin(M)*4.46*m;for(let b=0;b<3;b++){let S=g(n,b===2?16047028:[11571326,12230284,12954771][(w+b)%3],R,.072+b*.149,C,b===2?.44:.36,.141,.464);S.rotation.y=-_*m*M}}return $i(n),$i(e),i.add(n,e),{deck:e,tick:_=>{r.forEach((m,w)=>{m.rotation.y=Math.PI+(w?1:-1)*.56+.23*Math.sin(_+w),m.rotation.z=.061*Math.cos(_*2+w)}),s.forEach((m,w)=>{m.position.y=-.58+.065*Math.sin(_*1.45+w),m.rotation.z=.044*Math.sin(_+w),m.rotation.x=.048*Math.cos(_*1.25+w)})}}}var Hh=W,zt=Math.PI,xs=zt*2,o_=new en,a_=new Hn,l_=new cn(1,8,5),c_=new fs(1,0),Vh=new Map,Wr=new Map;function hd(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Di(i,e,t=null,n={}){if(!Vh.has(i)){let s=new Pt({color:e,roughness:.82,...n});if(s.name=String(i),t){let r=document.createElement("canvas");r.width=512,r.height=512,t(r.getContext("2d"),hd(3501+i.length));let o=new $n(r);o.colorSpace=sn,o.anisotropy=4,o.wrapS=o.wrapT=kn,s.map=o,n.emissive&&(s.emissiveMap=o),s.name.startsWith("shingle")&&(s.bumpMap=o,s.bumpScale=.123),s.name.startsWith("render")&&(s.bumpMap=o,s.bumpScale=.054)}Vh.set(i,s)}return Vh.get(i)}var h_=new Pt({vertexColors:!0,roughness:.82}),Gh=new Map,cd=new WeakMap;function Tt(i){return Gh.has(i)||Gh.set(i,new mt(i)),Gh.get(i)}function u_(i,e){let t=cd.get(i);if(t||(t=new Map,cd.set(i,t)),!t.has(e)){let n=i.clone(),s=new Float32Array(n.attributes.position.count*3);for(let r=0;r<s.length;r+=3)e.toArray(s,r);n.setAttribute("color",new kt(s,3)),t.set(e,n)}return t.get(e)}function Xt(i,e=0,t=0,n=0,s=0){let r=new Lt;return r.position.set(e,t,n),r.rotation.y=s,i.add(r),r}function Wn(i,e,t,n=0,s=0,r=0){t.isColor&&(e=u_(e,t),t=h_);let o=new _t(e,t);return o.castShadow=o.receiveShadow=!0,o.position.set(n,s,r),i.add(o),o}function Re(i,e,t,n,s,r,o,a){let l=Wn(i,o_,e,t,n,s);return l.scale.set(r,o,a),l}function Js(i,e,t,n,s,r,o){let a=Wn(i,a_,e,t,n,s);return a.scale.set(r,o,1),a}function Bt(i,e,t,n,s,r,o=r,a=r,l=!1){let c=Wn(i,l?c_:l_,e,t,n,s);return c.scale.set(r,o,a),c}function qt(i,e,t,n,s,r,o,a=1,l=12){let c=a+"_"+l;Wr.has(c)||Wr.set(c,new Vt(a,1,1,l));let h=Wn(i,Wr.get(c),e,t,n,s);return h.scale.set(r,o,r),h}function qr(i,e,t,n,s,r=s){let o=new Hh(...t),a=new Hh(...n).sub(o),l=Re(i,e,0,0,0,s,a.length(),r);return l.position.copy(o).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new Hh(0,1,0),a.normalize()),l}function Li(i,e,t,n,s,r,o,a=xs){let l=[r,o,a].join();return Wr.has(l)||Wr.set(l,new xn(r,o,5,a===xs?22:12,a)),Wn(i,Wr.get(l),e,t,n,s)}function Xr(i,e){let t=i.createLinearGradient(0,0,0,512);e.forEach((n,s)=>t.addColorStop(s/(e.length-1),n)),i.fillStyle=t,i.fillRect(0,0,512,512)}function ni(i,e,t,...n){i.strokeStyle=e,i.lineWidth=t,i.beginPath(),i.moveTo(n[0],n[1]);for(let s=2;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.stroke()}function jo(i,e,t=2400){for(let n=0;n<t;n++)i.fillStyle=e()<.45?"#67351420":"#fffff728",i.fillRect(e()*512,e()*512,1+e()*3,1+e()*4)}function f_(i){return Di("timber"+i,i,(e,t)=>{Xr(e,["#dbbca4","#ffe5d0","#f0cdb4"]);for(let n=0;n<120;n++){let s=t()*512,r=t()*514;e.lineWidth=1+t()*6,e.strokeStyle=t()<.43?"#ffefe034":"#692b151d",e.beginPath(),e.moveTo(s,r-168),e.bezierCurveTo(s+t()*20,r-65,s-5,r,s+t()*20,r+220),e.stroke()}jo(e,t,800)})}function d_(i){return Di("render"+i,i,(e,t)=>{Xr(e,["#775857","#f0d4be","#fff3e8","#fff","#efcfac","#8d6953"]);for(let n=0;n<124;n++){let s=t()*512,r=13+t()*86,o=e.createLinearGradient(0,0,0,r);o.addColorStop(0,"#39202937"),o.addColorStop(1,"#39152400"),e.fillStyle=o,e.fillRect(s,0,1+t()*6,r)}for(let n=0;n<1900;n++)e.fillStyle=t()<.5?"#ffeedd23":"#a75a2810",e.beginPath(),e.arc(t()*512,t()*512,t()*9,0,xs),e.fill();jo(e,t,4400)})}function Ko(){return Di("ashlar",16777215,(i,e)=>{i.fillStyle="#9b7763",i.fillRect(0,0,512,512);for(let t=0;t<5;t++)for(let n=-1;n<=9;n++){let s=(n+t%2*.5)*512/9,r=t*512/5;i.beginPath(),i.roundRect(s+1,r+3,55,97,7),i.fillStyle=["#dbac86","#c7906d","#eac4a0","#d5ac8d"][e()*4|0],i.fill(),ni(i,"#faeccaab",5,s+5,r+8,s+51,r+8),ni(i,"#9a604470",6,s+7,r+94,s+51,r+94)}jo(i,e)})}function p_(i){return Di("shingle"+i,i,(e,t)=>{e.fillStyle="#6a514e",e.fillRect(0,0,512,512);for(let n=-1;n<12;n++)for(let s=-1;s<16;s++){let r=(s+.5*(n%2))*32,o=512*n/12,a=512/12+7,l=e.createLinearGradient(0,o,0,o+a),c=t()*15;l.addColorStop(0,"hsl(28 12% "+(34+c)+"%)"),l.addColorStop(.37,"hsl(26 8% "+(69+c)+"%)"),l.addColorStop(.77,"hsl(30 15% "+(84+c)+"%)"),l.addColorStop(.93,"hsl(30 12% "+(71+c)+"%)"),l.addColorStop(1,"#fffafa"),e.fillStyle=l,e.beginPath(),e.roundRect(r+.7,o,30.7,a,[0,0,8,8]),e.fill(),ni(e,"#fffcdda2",1.6,r+4,o+8,r+4,o+a-7),ni(e,"#361c2740",2.2,r+29,o+6,r+29,o+a-7,r+26,o+a-3,r+5,o+a-3);for(let h=0;h<5;h++)e.fillStyle=t()<.45?"#ffe6d32f":"#39344824",e.fillRect(r+5+t()*22,o+3+t()*26,1,t()*12+4)}jo(e,t,2e3)},{roughness:.39,metalness:.055})}function Ki(i){let e=i==="warm"||i==="display";return Di(i,16777215,(t,n)=>{if(i==="leaf"){Xr(t,["#2a415c","#83cbd3","#ffdc89","#f8b354","#366562"]);for(let r=0;r<32;r++){let o=n()*512,a=234+n()*270;ni(t,"#456344",6,o,a,o+25,512),t.fillStyle=["#1b5557","#4d874b","#8aab56","#30554f"][n()*4|0],t.beginPath(),t.ellipse(o,a,25,52,n()*2-1,0,xs),t.fill()}}else if(e){Xr(t,["#6b3738","#ffa549","#ffe797","#ffbb54","#854034"]);let r=i==="warm"?169:276,o=i==="warm"?141:219,a=t.createRadialGradient(r,o,12,r,o,235);a.addColorStop(0,"#fffde3"),a.addColorStop(.39,"#fff2a89e"),a.addColorStop(1,"#ff993000"),t.fillStyle=a,t.fillRect(0,0,512,512),ni(t,"#673a30",5,r,0,r,o),t.fillStyle="#fffbe2",t.beginPath(),t.arc(r,o,22,0,xs),t.fill(),t.fillStyle="#73383c",t.beginPath(),t.moveTo(r-62,o-4),t.lineTo(r-20,o-42),t.lineTo(r+20,o-42),t.lineTo(r+62,o-4),t.fill(),t.fillStyle="#853f32b5",t.fillRect(0,395,512,17);for(let l=0;l<16;l++){let c=33+n()*62;t.fillStyle=["#723c40b3","#a754388c","#52303e92"][l%3],t.fillRect(130+l*18,393-c,16,c)}if(i==="warm")for(let l of[-1,1]){t.save(),t.translate(l===1?0:512,0),t.scale(l,1),t.beginPath(),t.moveTo(0,0),t.lineTo(144,0),t.bezierCurveTo(138,97,95,275,55,321),t.lineTo(88,512),t.lineTo(0,512),t.closePath(),t.clip(),t.fillStyle="#b4442fca",t.fillRect(0,0,192,512);for(let c=0;c<10;c++)ni(t,c%2?"#81272e9c":"#ffa44988",9,c*16,0,c*6,314,c*10,512);ni(t,"#ffcc61",15,0,329,96,310),t.restore()}}else{Xr(t,["#223553","#728cb1","#fec592","#ac695b","#404453"]),t.fillStyle="#17294782";for(let r=0;r<22;r++){let o=r*25,a=350+Math.sin(r*.3)*60+n()*60;t.fillRect(o,a,25,512-a),t.beginPath(),t.arc(o,a,42,0,xs),t.fill()}}for(let r=0;r<4;r++)ni(t,"#b1daff21",r%2?12:47,r*154-100,0,r*154-441,512);let s=t.createLinearGradient(0,0,512,0);s.addColorStop(0,"#351830a6"),s.addColorStop(.15,"#532f3f00"),s.addColorStop(.87,"#532f3f00"),s.addColorStop(1,"#311832aa"),t.fillStyle=s,t.fillRect(0,0,512,512);for(let r=0;r<252;r++){let o=n()*512,a=n()*512;ni(t,"#132d4545",2,o,a,o,a+2.4),ni(t,"#ffeebd8c",2,o,a+3,o,a+4)}},{roughness:.192,metalness:.12,emissive:e?16765843:16772326,emissiveIntensity:e?1.6:i==="leaf"?.76:.32})}function m_(i,e,t,n,s,r){let o=new It;o.setAttribute("position",new dt([-n/2,0,0,n/2,0,0,0,s,0],3)),o.setAttribute("uv",new dt([0,0,1,0,.5,1],2)),o.computeVertexNormals(),Wn(i,o,e,0,t,r)}function ac(i,e,t,n,s,r,o,a,l,c=null){let h=Math.atan2(r,n*.5),u=Math.hypot(r,n*.5);for(let d of[1,-1]){let x=Xt(i,0,0,d>0?0:-s,d>0?0:zt);m_(x,o,t,n,r,.009),Re(x,a,0,t,.032,n,.15,.14);for(let R of[-1,1]){let C=n*.25*R,b=Re(x,a,C,t+r*.5,.285,u/.99+.58,.225,.24);b.rotation.z=-R*h,Re(x,l,C,t+r*.5+.082,.414,u+.57,.057,.055).rotation.z=-R*h,Re(x,a,R*n*.416,t-.108,.076,.146,.31,.36)}let v=d*n*.25;Re(i,a,v,t+r*.5,-s*.5,u+.64,.14,s+.64).rotation.z=-d*h;let g=Xt(i,0,t+r,-s*.5,-d*zt/2),p=Xt(g,0,0,0,zt),y=Js(p,e,0,-(u+.32)*Math.sin(h)*.5+.11,(u+.32)*Math.cos(h)*.5,s+.74,u+.42);y.rotation.x=h-zt*.5;let _=d*(n*.5+.29*Math.cos(h)),m=t-.29*Math.sin(h),w=s*.5+.355,M=d<0&&c?[[-w,c.x-c.r],[c.x+c.r,w]]:[[-w,w]];for(let[R,C]of M)C>R&&Re(i,l,_,m,(R+C-s)*.5,.135,.16,C-R);if(s>4){let R=Di("zinc",4809571,null,{metalness:.55,roughness:.33}),C=Xt(i,_+d*.071,m-.067,-s*.5);for(let[b,S]of M)S>b&&(qt(C,R,0,0,(b+S)*.5,.084,S-b,1,9).rotation.x=zt/2);for(let b of[-1,1]){let S=b*(s*.5-.13),N=-d*.251;qr(C,R,[0,0,S],[N,-.297,S],.079),qt(C,R,N,-m*.5-.074,S,.043,m-.402,1,7);for(let F of[-.29,-m*.52,-m+.22])qt(C,l,N,F,S,.056,.047,1,7);qr(C,R,[N,-m+.128,S],[N+d*.21,-m+.027,S],.088)}for(let b=0;b<8;b++){let S=(b-3.5)*s/8;M.some(([N,F])=>S>=N&&S<=F)&&(Re(C,a,-d*.132,-.087,S,.33,.116,.104),Re(C,l,.071*d,.003,S,.048,.159,.046))}}}qt(i,e,0,t+r+.106,-s*.5,.133,s+.87,1,9).rotation.x=zt/2;let f=Math.ceil((s+.87)/.52);for(let d=0;d<f;d++)qt(i,e,0,t+r+.109,.424-d*(s+.87)/f,.145,.057,1,7).rotation.x=zt/2}function lc(i,e,t,n,s,r){let o=Tt(11491638),a=Tt(13005636);Re(i,a,e,t,n,s,.21,.28),Re(i,o,e,t+.078,n,s+.042,.083,.337);for(let l=0,c=Math.max(4,Math.round(s*4));l<c;l++){let h=e+s*(l+.52)/c-s*.5,u=t+.175+r()*.093;Bt(i,Tt(l%2?5407285:7905845),h,u,n,.28,.19,.23,!0);let f=Tt([15942247,16753307,16764233,16775110][Math.floor(4*r())]);for(let d=0;d<3;d++)Bt(i,f,h+r()*.21-.095,u+r()*.148,n+.16+r()*.043,.057,.059,.055,!0);if(l%3===2)for(let d=0;d<4;d++)Bt(i,Tt(5412178),h+.053*Math.sin(d*3),u-d*.101,n+.186,.091,.105,.064,!0)}}function Gr(i,e,t,n,s,r,o,a,l){let c=Xt(i,e,t,.045);Re(c,r,0,0,0,n+.15,s+.17,.143),Js(c,Ki(l),0,0,.075,n,s);for(let h of[-1,1])Re(c,o,h*(n/2-.013),0,.096,.064,s,.066),Re(c,o,0,h*(s/2-.014),.092,n,.055,.059);Re(c,o,0,.092,.1,n,.05,.048),Re(c,o,0,0,.102,.054,s,.05),Re(c,r,0,-s/2-.09,.051,n+.36,.13,.32),Re(c,r,0,s/2+.078,.083,n+.324,.127,.249),Re(c,o,0,s/2+.13,.095,n+.394,.042,.296);for(let h of[-1,1])Re(c,r,h*(n*.5-.042),-s/2-.232,.073,.093,.174,.185);l!=="leaf"&&a()>.4&&lc(c,0,-s/2,.244,n+.04,a)}function cc(i,e,t,n,s,r,o){let a=Xt(i,e,t,n);Wn(a,new Kn(s,24),o),Li(a,r,0,0,.025,s,.099),Li(a,Tt(16766106),0,0,.063,s*.88,.027);for(let l=0;l<4;l++)Re(a,r,0,0,.036,.045,s*1.86,.042).rotation.z=l*zt/4;Bt(a,Tt(16759608),0,0,.061,s*.173,s*.173,.09)}function ud(i,e,t,n,s,r){let o=Tt(4468025);Re(i,o,0,.891,.116,1.35,1.782,.027),Wn(i,new Kn(.666,24,0,zt),o,0,1.765,.105);let a=Xt(i,-.665,0,.163);i.userData.door=a;let l=Xt(a,.665,0,0);Re(l,e,0,.886,0,1.33,1.77,.123),Wn(l,new Kn(.665,24,0,zt),e,0,1.765,.061);for(let c of[-1,1])Re(i,t,c*.72,.904,.077,.139,1.82,.27),Re(i,n,c*.796,.875,.081,.06,1.75,.234),Re(i,n,c*.746,.17,.082,.26,.34,.325),Re(i,n,c*.75,1.746,.085,.275,.115,.32),Re(l,t,c*.268,.469,.063,.48,.686,.039),Re(l,e,c*.268,.472,.087,.413,.607,.039);Li(i,t,0,1.768,.113,.714,.093,zt),Li(i,n,0,1.768,.124,.826,.055,zt),Re(i,n,0,2.556,.143,.21,.248,.21),cc(l,0,1.53,.069,.402,s,Ki("warm")),Re(l,t,0,.916,.096,.464,.124,.054),Re(l,s,0,.939,.128,.489,.065,.038),Re(l,s,.492,.923,.105,.107,.277,.041),Bt(l,s,.492,.972,.165,.088),Bt(l,o,.492,.852,.127,.021,.032,.014),Re(i,Ko(),0,.045,.232,1.814,.09,.655),Re(i,t,0,.093,.381,1.261,.019,.267);for(let c=-4;c<=4;c++)Re(i,n,c*.135,.104,.381,.017,.011,.233);$i(a),a.userData.action="enter:"+r;for(let c of[-1,1])for(let h of[.496,1.576])Re(i,s,c*.708,h,.219,.094,.082,.026)}function g_(i,e,t,n){let s=Tt(11359542),r=Ko();Re(i,r,e,t-1.07,n,.654,2.24,.645),Re(i,s,e,t,n,.76,.23,.74);for(let o of[-1,1])qt(i,s,e+o*.176,t+.267,n,.126,.393),qt(i,r,e+o*.176,t+.433,n,.146,.092)}function fd(i,e,t,n,s,r,o){let a={pier:"#215982",market:"#944028",home:"#227977",bakery:"#903d42",greenhouse:"#146453",library:"#273765"}[e],l=Di("sign"+e,16777215,(c,h)=>{c.fillStyle=a,c.fillRect(0,0,512,512),jo(c,h,720),c.strokeStyle="#ffc674",c.lineWidth=4,c.beginPath(),c.roundRect(6,19,500,474,[43]),c.stroke(),c.save(),c.translate(256,252),c.scale(1,4.36),c.font='bold 84px Georgia,"Noto Serif","DejaVu Serif",serif',c.textAlign="center",c.textBaseline="middle",c.fillStyle="#421c22",c.fillText(t,1,6,409),c.fillStyle="#fff4ca",c.fillText(t,0,0,409);for(let u of[-1,1])c.fillStyle="#ffd18d",c.beginPath(),c.moveTo(u*222,-10),c.lineTo(u*215,0),c.lineTo(u*222,10),c.lineTo(u*229,0),c.fill();c.restore()},{emissive:16769204,emissiveIntensity:.77});Re(i,r,0,n,.186,s+.098,.754,.25),Js(i,l,0,n,.314,s,.68);for(let c of[-1,1])Re(i,o,0,n+c*.363,.205,s+.134,.044,.283)}function dd(i,e,t,n){let s=Tt(5849399),r=Tt(11236681);Re(i,s,e,t+.13,.21,.077,.076,.43),qt(i,n,e,t-.053,.37,.137,.32,1,6),qt(i,r,e,t+.157,.37,.217,.148,.3,6);for(let o of[-1,1])qt(i,s,e,t-.049+o*.159,.37,.155,.045,1,6),Re(i,s,e+o*.109,t-.049,.43,.021,.34,.021);Bt(i,r,e,t-.274,.37,.058,.088,.058,!0)}function x_(i,e,t,n,s){let r=Tt(16770742),o=Xt(i,e,2.45,.132);for(let a=0;a<11;a++){let l=t/11,c=(a-5)*l,h=a%2?r:n;Re(o,h,c,-.159,.368,l+.001,.05,.86).rotation.x=.397,Re(o,h,c,-.355,.753,l,.134,.047),Wn(o,new Kn(l*.5,9,zt,zt),h,c,-.418,.777),a%2&&Bt(o,s,c,-.532,.735,.046,.063,.046,!0),(a===0||a===10)&&(qr(o,n,[c,-.66,.035],[c,-.322,.699],.044),Re(o,r,c,-.46,.054,.067,.565,.089))}}function __(i,e,t,n,s,r){let o=Xt(i,e,1.391,.054);Re(o,n,0,0,.034,2.17,1.887,.115),Js(o,Ki("display"),0,0,.103,2,1.716);for(let a of[-1,1])Re(o,n,a*1.026,0,.219,.101,1.736,.353),Re(o,s,a*.968,-.224,.428,.027,1.361,.039),Re(o,s,a*.408,.69,.313,.058,.417,.09);Re(o,s,0,.478,.318,2.08,.055,.093),Re(o,s,0,-.989,.199,2.38,.169,.519),Re(o,n,0,-.934,.207,2.26,.096,.56);for(let a=0;a<2;a++){let l=a*.62-.868;if(Re(o,n,0,l,.197,2.063,.084,.41),Re(o,s,0,l-.022,.413,2.127,.031,.031),t==="library")for(let c=0;c<13;c++){let h=.306+.203*Math.sin(c*7.97)**2,u=(c-6)*.142;Re(o,Tt([5338753,11093809,12683316,5133955,10375494][(c+a)%5]),u,l+h/2+.046,.226,.14,h,.245),Re(o,s,u,l+h*.84,.354,.122,.032,.012)}else for(let c=0;c<4;c++){let h=(c-1.5)*.455;if(qt(o,s,h,l+.066,.24,.225,.056,1,10),t==="pier")if(a===0){let u=Tt(c%2?2651780:5413808);qt(o,u,h,l+.219,.246,.113,.25,.96,9),qt(o,u,h,l+.379,.246,.109,.071,.41,9),qt(o,s,h,l+.445,.246,.048,.083,1,8),qt(o,s,h,l+.21,.246,.115,.117,1,9)}else{let u=Tt(c%2?13977652:2319770);Li(o,u,h,l+.289,.27,.146,.055);for(let f=0;f<4;f++){let d=f*zt*.5;Re(o,s,h+.146*Math.cos(d),l+.289+.146*Math.sin(d),.27,.103,.077,.11).rotation.z=d}}else if(t==="market"){let u=Tt([16670800,5029273,16759878,13465769][c]);if(a===0)Bt(o,u,h,l+.234,.256,.171,.171,.171),Li(o,s,h,l+.234,.256,.169,.017).rotation.x=.91;else{let f=Xt(o,h,l+.28,.291);Bt(f,u,0,0,0,.166,.144,.125);for(let d of[-1,1])Bt(f,u,d*.116,.119,0,.072,.084,.057,!0),Bt(f,n,d*.059,.011,.121,.019,.022,.013,!0);Bt(f,s,0,-.046,.122,.065,.046,.025),Bt(f,n,0,-.03,.146,.024,.016,.009,!0)}}else if(a===0){Bt(o,Tt(12541729),h,l+.225,.25,.223,.154,.136);for(let u=-1;u<=1;u++)Bt(o,Tt(16759367),h+u*.093,l+.312,.314,.032,.055,.059,!0).rotation.z=-.42}else qt(o,Tt(c%2?16294246:16093602),h,l+.165,.238,.142,.168,1.17,9),Bt(o,s,h,l+.278,.238,.165,.116,.16),Bt(o,Tt(15218482),h,l+.388,.238,.054,.068,.049,!0)}}x_(i,e,2.339,Tt(t==="market"?2198659:t==="pier"?3434136:t==="library"?5010319:15967539),r)}function y_(i,e,t,n,s){let r=Di("hours",16777215,(o,a)=>{Xr(o,["#f2d8a7","#fff8d7","#f3c994"]),o.translate(256,256);for(let l=0;l<12;l++)ni(o,"#60403c",16,0,-202,0,-170),o.rotate(zt/6);ni(o,"#5e453c",26,-81,-117,0,0,128,-61),o.fillStyle="#a15a3d",o.beginPath(),o.arc(0,0,25,0,xs),o.fill()},{emissive:16758631,emissiveIntensity:.82});Wn(i,new Kn(.563,24),r,0,e,t),Li(i,n,0,e,t,.614,.085),Li(i,s,0,e,t+.033,.548,.036)}function v_(i,e,t,n,s,r,o,a,l){qt(i,s,e,6.78*.5,t,n,6.78,1,16);for(let u of[.34,3.025,5.1,6.78-.228,6.78])qt(i,o,e,u,t,n*1.063,.152,1,16);for(let u=0;u<8;u++){let f=u*zt/4,d=Xt(i,e+Math.sin(f)*n,5.907,t+Math.cos(f)*n,f);Re(d,o,0,0,-.019,.55,1.1,.083),Js(d,Ki("warm"),0,0,.03,.395,.964),Re(d,o,0,0,.046,.05,.982,.042),Re(d,o,0,.095,.046,.442,.047,.056)}qt(i,a,e,6.78+.105,t,n*1.288,.067,1,16);for(let u=0;u<7;u++){let f=n*1.326*(7-u)/7;qt(i,r,e,6.78+.32+u*.34,t,f,.395,(6-u)/(7-u),16)}qt(i,a,e,6.78+2.77,t,.045,.869),Bt(i,a,e,6.78+2.573,t,.145);let h=Xt(i,e+.382,6.78+3.02,t);Re(h,Tt(15294273),0,0,0,.702,.383,.034),Bt(h,l,-.099,0,.033,.081,.081,.02);for(let u=0;u<2;u++)Re(h,Tt(15294273),.385,u?.103:-.103,0,.242,.187,.034).rotation.z=u?.11:-.11}function pd(i,e,t,n,s){let r=Tt(13264194),o=Tt(9652273);qt(i,r,e,t+.247,n,.216,.47,1.41),qt(i,o,e,t+.461,n,.327,.09);let a=.46+s()*.354;for(let l=0;l<6;l++){let c=l*xs/6;Bt(i,Tt(l%2?7251270:4950864),e+.142*Math.sin(c),t+.517+a*.31,n+.134*Math.cos(c),.183,a*.628,.192,!0).rotation.set(Math.cos(c)*.561,0,-Math.sin(c)*.561),Bt(i,Tt(l%2?16764241:16741493),e+.206*Math.sin(c),t+.439+a*.944,n+.206*Math.cos(c),.091,.083,.093,!0)}}function M_(i,e){let{trim:t,gold:n,cream:s,r,light:o,tile:a}=e,l=Ki("leaf"),c=Tt(8766908),h=Tt(2582383),u=4.886;Re(i,Ko(),0,.418,-3,7.42,.836,5.7),Re(i,l,0,1.929,-3,7.29,3.189,5.57);for(let d of[-1,1]){let x=Xt(i,0,0,d>0?-.106:-5.894,d>0?0:zt);for(let m=-4;m<=4;m++)Re(x,t,m*.91,1.84,0,.118,3.68,.163),Re(x,s,m*.91,3.34,.018,.181,.16,.194),m!==4&&(Js(x,l,(m+.5)*.91,2.14,-.018,.915,2.594),Re(x,c,(m+.5)*.91,2.168,0,.046,2.596,.067));for(let m of[.842,2.469,3.477])Re(x,t,0,m,.017,7.452,.11,.136),Re(x,s,0,m+.051,.043,7.52,.057,.17);let v=Xt(i,d*3.687,0,-3,d*zt/2);for(let m=-3;m<=3;m++)Re(v,t,m*.95,1.76,0,.11,3.573,.16),m<3&&Js(v,l,(m+.5)*.95,2.14,-.017,.967,2.6);for(let m of[.823,2.458,3.469])Re(v,t,0,m,0,5.764,.122,.193);let g=Xt(i,d*2.59,4.087,-3,d*zt/2),p=Xt(g);p.rotation.x=-.994,Re(p,l,0,0,0,6.042,2.835,.146);for(let m=-4;m<=4;m++)Re(p,t,m*.75,0,.048,.075,2.944,.157);for(let m of[-1.391,-.21,1.391])Re(p,t,0,m,.069,6.157,.104,.165);let y=Xt(x,d*2.579,3.52,.012),_=new An;_.moveTo(-d*1.149,0),_.lineTo(d*1.059,0),_.lineTo(-d*1.149,1.366),_.closePath(),Wn(y,new Ei(_),c),qr(y,h,[-d*1.149,1.366,.023],[d*1.125,0,.023],.143)}Re(i,l,0,2.515,-2.874,3.23,5.03,5.728),ac(i,a,u,3.253,5.79,1.648,c,t,n);for(let d of[-1,1])Re(i,t,d*1.582,2.467,.09,.192,4.982,.245),Re(i,s,d*1.582,.391,.103,.315,.782,.391),Re(i,s,d*1.582,4.77,.125,.31,.221,.32),pd(i,2.57*d,.02,.332,r),lc(i,2.708*d,.69,.032,1.77,r),dd(i,1.59*d,2.013,o);Re(i,t,0,1.61,.024,2.907,3.221,.076),ud(i,Tt(4499589),t,s,n,"greenhouse"),cc(i,0,4.094,.141,.62,s,Ki("warm")),fd(i,"greenhouse","Glasshouse lab",3.088,3.963,t,n);let f=Xt(i,0,u+.138,.123);Wn(f,new Kn(.604,20,0,zt),Ki("warm")),Li(f,n,0,0,.028,.622,.046,zt);for(let d=1;d<6;d++){let x=d*zt/6;qr(f,t,[0,0,.034],[.606*Math.cos(x),.606*Math.sin(x),.034],.035)}for(let d of[-1,1])Re(i,t,d*2.291,3.7,-.054,.047,.859,.084),Re(i,t,d*1.937,3.962,-.054,.042,.994,.089);for(let d=-3;d<=3;d++)qt(i,n,0,u+1.99,d*.91-2.865,.041,.58),Bt(i,n,0,u+2.287,d*.91-2.865,.082,.082,.082,!0)}function md(i){let e=new Lt;e.name=i+" facade";let[t,n,s,r,o]={bakery:[14573622,16763780,8929581,2392188,"Sunrise bakery"],library:[4217743,16769709,4146271,9982255,"Harbor library"],home:[12732203,16772552,7815466,4488619,"Hill cottages"],pier:[3430266,14065257,6700333,1665409,"Penguin pier"],market:[12076602,16757393,9324601,3839890,"Pawprint market"],greenhouse:[3780002,10410419,2645339,3377268,"Greenhouse"]}[i],a=hd(343+r),l=d_(n),c=f_(s),h=p_(t),u=Tt(16768938),f=Di("brass",15969590,null,{metalness:.23,roughness:.44}),d=Di("lamp",16773033,null,{emissive:16757833,emissiveIntensity:3.5});if(i==="greenhouse")return M_(e,{r:a,wall:l,trim:c,cream:u,gold:f,light:d,tile:h}),e;let x=i==="library",v=i==="bakery",g=i==="home",p=i==="pier"?3.61:i==="market"?4.11:g?3.57:x?5.94:4.91,y=7.286,_=5.748;Re(e,l,0,p*.5,-_*.5,y,p,_);for(let m of[1,-1]){let w=Xt(e,0,0,m>0?0:-_,m>0?0:zt);Re(w,Ko(),0,.22,.029,y+.125,.46,.139),Re(w,c,0,.485,.048,y+.16,.104,.147);for(let R of[-1,1])Re(w,c,R*(y*.5-.049),p*.5,.018,.17,p,.176),Re(w,c,R*1.067,1.459,.041,.132,2.918,.127),m<0&&Gr(w,R*2.238,1.59,1.36,1.495,c,u,a,"sky");let M=Xt(e,m*y*.5,0,-_*.5,m*zt*.5);Re(M,Ko(),0,.22,.02,_,.461,.108),Re(M,c,0,.482,.04,_,.117,.117),Re(M,c,0,p-.108,.026,_,.18,.135),Re(M,c,0,1.453,.043,.135,2.903,.124);for(let R of[-1,1])Gr(M,R*1.376,1.621,1.364,1.48,c,u,a,R>0?"warm":"sky"),p>4&&Gr(M,R*1.376,p-1.155,.942,1.213,c,u,a,R<0?"warm":"sky");p>4&&Re(M,c,0,2.813,.029,_,.163,.156)}if(x){ac(e,h,p,y,_,3.271,l,c,f),v_(e,3.061,-1.518,.889,l,h,c,f,d),cc(e,0,p+.963,.108,.81,c,Ki("warm"));for(let m=-1;m<=1;m++)Gr(e,m*2.195,4.535,1.45,1.808,c,u,a,"warm");for(let m of[-1,1]){Re(e,c,m*1.074,4.383,.079,.154,2.93,.212);for(let w=0;w<3;w++){let M=m*(.824+w*.763);Re(e,c,M,p+.176,.034,.124,.923,.103)}Re(e,c,m*2.5,p+.468,.019,.121,.966,.17).rotation.z=m*.79}Re(e,c,0,p+2.463,.041,.167,1.477,.111),Re(e,f,0,3.186,.053,y+.18,.076,.091),Re(e,c,0,3.562,.359,6.609,.141,.817),Re(e,f,0,3.559,.77,6.673,.053,.035),Re(e,c,0,4.049,.706,6.56,.074,.087);for(let m=-14;m<=14;m++){let w=m*.23;Re(e,c,w,3.818,.703,.038,.451,.038),m%7===0&&(Re(e,c,w,3.871,.703,.091,.562,.095),Bt(e,f,w,4.169,.703,.071,.097,.071,!0))}for(let m of[-1,1])Re(e,c,m*3.22,4.049,.356,.079,.074,.703),qr(e,c,[m*2.901,3.009,.083],[m*2.901,3.496,.683],.097)}else{let m=Xt(e,y*.5,0,-_*.5,zt/2),w=g?-1.64:0,M=g?2.34:2.045,R=g?3.746:3.038;ac(m,h,p,_,y,g?2.838:2.243,l,c,u,{x:w,r:R*.5});let C=Xt(e,w,0,.112);if(Re(C,l,0,p-.199,-M*.5,R,.412,M),ac(C,h,p,R,M,g?2.237:1.855,l,c,u),Re(C,c,0,p-.168,.033,R,.361,.125),v){y_(C,p+.684,.12,c,f);for(let b of[-1,1]){Gr(e,b*2.39,3.819,1.168,1.205,c,u,a,b<0?"warm":"sky");for(let S of[-1,1]){Re(e,Tt(3709843),b*2.39+S*.797,3.8,.112,.312,1.305,.095);for(let N of[3.425,4.16])Re(e,c,b*2.39+S*.797,N,.17,.303,.071,.054)}}Re(e,c,0,4.064,.065,2.538,.163,.118);for(let b of[-1,1])Re(e,c,b*.91,4.044,.095,.146,1.725,.145)}else{if(i==="market"){Wn(e,new Kn(.806,32),u,0,4.546,.501),Li(e,f,0,4.546,.49,.787,.057),Bt(e,c,0,4.357,.523,.404,.287,.059);for(let b of[-1,1])for(let S of[0,1])Bt(e,c,b*(.184+S*.297),4.918-.198*S,.53,.126,.181,.047).rotation.z=-b*.32}else cc(C,0,p+.77,.095,.601,c,Ki("warm"));i!=="market"&&lc(C,0,p+.051,.228,1.289,a);for(let b of[-1,1])Re(C,c,b*.931,p+.371,.034,.131,.899,.162)}g_(e,g?2.31:-2.495,p+3.117,-3.337)}Re(e,c,0,2.823,.074,y+.247,.191,.176);for(let m of[-1,1]){if(dd(e,1.064*m,1.99,d),g){Gr(e,m*2.342,1.671,1.371,1.521,c,u,a,m<0?"warm":"sky");for(let w of[-1,1]){Re(e,Tt(4815252),m*2.342+w*1.013,1.664,.112,.39,1.631,.11);for(let M=0;M<8;M++)Re(e,Tt(7909829),m*2.342+w*1.013,1.01+.183*M,.169,.317,.08,.039)}lc(e,m*2.345,.654,.226,1.781,a)}else __(e,m*2.355,i,c,u,d);for(let w=0;w<3;w++){let M=m*(3.414-.232*w);Re(e,c,M,2.861,.088,.088,.317,.321)}pd(e,m*3.481,0,.343,a)}if(ud(e,Tt(r),c,u,f,i),fd(e,i,o,g?2.977:3.023,g?3.17:3.85,c,f),v)for(let m of[-1,1]){let w=Xt(e,m*.344,4.021,.218);Bt(w,Tt(15304483),0,0,0,.152,.513,.142).rotation.z=-m*.53;for(let M=-1;M<=1;M++)Bt(w,u,m*M*.091,M*.172,.116,.12,.033,.039).rotation.z=-m*.38}return e}var Qo=new W;function ui(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qo.copy(e),Qo[n]=0,Qo.normalize();let c=.5*o/(o+a),h=1-Qo.angleTo(i)/l;return Math.sign(Qo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var _s=class i extends en{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,h=new W(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,v=new W,g=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/x)){case 0:v.set(1,0,0),d[y+0]=ui(v,c,"z","y",r,n),d[y+1]=1-ui(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[y+0]=1-ui(v,c,"z","y",r,n),d[y+1]=1-ui(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[y+0]=1-ui(v,c,"x","z",r,e),d[y+1]=ui(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-ui(v,c,"x","z",r,e),d[y+1]=1-ui(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-ui(v,c,"x","y",r,e),d[y+1]=1-ui(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[y+0]=ui(v,c,"x","y",r,e),d[y+1]=1-ui(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function gd(i,e=!0){let t=new Lt,n=Math.PI,s=2*n,r=i==="bakery",o=i==="greenhouse",a=i==="library",l=i==="home",c={pier:2260116,market:11355458,bakery:12012355,library:2185080,greenhouse:2720360,home:3178384}[i],h={pier:10344671,market:15983275,bakery:16766629,library:15973494,greenhouse:14478794,home:16372649}[i],u=7289130,f=12679490,d=4400954,x=9588783,v=16770740,g=16774361,p=15970373,y=12550968,_=13387839,m=4094099,w=2460028,M=3747129,R=374;function C(){return R=Math.imul(R,1664525)+1013904223>>>0,R/4294967296}function b(A){return A[Math.floor(C()*A.length)]}function S(A,k=0,L=0,D=0,B=0){let X=new Lt;return A.add(X),X.position.set(k,L,D),X.rotation.y=B,X}function N(A,k,L){let D=document.createElement("canvas");D.width=A,D.height=k,L(D.getContext("2d"),A,k);let B=new $n(D);return B.colorSpace=sn,B.anisotropy=4,B}function F(A={}){return new Pt({vertexColors:!0,roughness:.79,...A})}let Z=F(),Q=F({metalness:.32,roughness:.29}),j=F({roughness:.22}),le=new ln({vertexColors:!0}),Me=F({emissive:16755771,emissiveIntensity:.55}),G=F({roughness:.48,map:N(256,128,(A,k,L)=>{A.fillStyle="#fff8ec",A.fillRect(0,0,k,L);for(let D=0;D<312;D++){let B=C()*L;A.strokeStyle="rgba(88,43,13,"+(.045+C()*.075)+")",A.lineWidth=.2+C()*1.45,A.beginPath(),A.moveTo(0,B),A.bezierCurveTo(90,B+C()*6,165,B-C()*7,k,B),A.stroke()}for(let D=1;D<5;D++)A.strokeStyle="rgba(38,11,3,.065)",A.strokeRect(D,D,k-2*D,L-2*D)})}),xe=F({map:N(512,256,(A,k,L)=>{let D=A.createLinearGradient(0,0,0,L);for(let[B,X]of[[0,"#96717a"],[.22,"#bf8f78"],[.35,"#edcda9"],[.6,"#fff6e6"],[.88,"#bb9487"],[1,"#674958"]])D.addColorStop(B,X);A.fillStyle=D,A.fillRect(0,0,k,L);for(let B=0;B<L;B+=16)for(let X=B%32?8:0;X<k;X+=16)A.fillStyle="#7536331a",A.beginPath(),A.moveTo(X-4,B),A.lineTo(X,B-6),A.lineTo(X+4,B),A.lineTo(X,B+6),A.fill(),A.fillStyle="#fffbea47",A.beginPath(),A.arc(X,B,1.9,0,s),A.fill();for(let B=0;B<4700;B++)A.fillStyle=C()>.42?"#fcffff2d":"#43203212",A.fillRect(C()*k,C()*L,C()*3,C()*1.32);for(let B of[0,170,342,512]){let X=A.createLinearGradient(B-42,0,B+42,0);for(let[re,ye]of[[0,0],[.5,.49],[1,0]])X.addColorStop(re,"rgba(38,16,37,"+ye+")");A.fillStyle=X,A.fillRect(B-42,0,84,L)}})}),Le=new ln({vertexColors:!0,transparent:!0,blending:Os,depthWrite:!1,side:rn,map:N(128,128,A=>{let k=A.createRadialGradient(64,64,0,64,64,64);for(let[L,D]of[[0,1],[.14,.72],[.29,.31],[.58,.087],[1,0]])k.addColorStop(L,"rgba(255,235,201,"+D+")");A.fillStyle=k,A.fillRect(0,0,128,128)})}),_e=new ln({vertexColors:!0,transparent:!0,depthWrite:!1,map:N(64,64,A=>{let k=A.createRadialGradient(32,32,4,32,32,32);k.addColorStop(0,"rgba(42,15,17,.46)"),k.addColorStop(1,"rgba(73,28,16,0)"),A.fillStyle=k,A.fillRect(0,0,64,64)})});function Pe(A,k,L,D,B,X,re,ye=16777215){return Oe(A,new Hn(B,X),k,L,D,ye,re)}function Oe(A,k,L,D,B,X,re=Z){let ye=new _t(k,re);return ye.userData.tint=X,ye.position.set(L,D,B),A.add(ye),ye}function be(A,k,L,D,B,X,re,ye,He){return Oe(A,new en(B,X,re),k,L,D,ye,He)}function Ie(A,k,L,D,B,X,re,ye,He=G){let U=new _s(B,X,re,2,.043);return U.setIndex(Array.from({length:U.attributes.position.count},(O,V)=>V)),Oe(A,U,k,L,D,ye,He)}function oe(A,k,L,D,B,X,re,ye,He,U=10){let O=Oe(A,new cn(1,U,Math.max(5,U>>1)),k,L,D,ye,He);return O.scale.set(B,X,re),O}function se(A,k,L,D,B,X,re,ye,He,U=12){return Oe(A,new Vt(B,X,re,U),k,L,D,ye,He)}function ve(A,k,L,D,B,X,re,ye=Q,He=s){return Oe(A,new xn(B,X,5,28,He),k,L,D,re,ye)}function Ve(A,k,L,D,B,X=Z){let re=new W(...L).sub(new W(...k)),ye=new W(...k).addScaledVector(re,.5),He=se(A,ye.x,ye.y,ye.z,D,D,re.length(),B,X,7);return He.quaternion.setFromUnitVectors(new W(0,1,0),re.normalize()),He}function Ue(A,k,L,D,B,X){Pe(A,k,L,D,B,X,_e).rotation.x=-n/2}function je(A,k,L,D,B,X){Pe(A,k,L,D,B,X,_e)}function tt(A,k,L,D,B,X,re,ye){let He=B/2,U=X-He,O=new An;O.moveTo(-He,0),O.lineTo(He,0),O.lineTo(He,U),O.absarc(0,U,He,0,n,!1),O.lineTo(-He,0);let V=new Ei(O,16),ce=V.attributes.uv;for(let he=0;he<ce.count;he++)ce.setXY(he,.5+ce.getX(he)/B,ce.getY(he)/X);return Oe(A,V,k,L,D,ye,re)}function I(A){let k=new Map;A.updateWorldMatrix(!0,!0);let L=A.matrixWorld.clone().invert();A.traverse(D=>{if(!D.isMesh)return;let B=D.geometry;B.applyMatrix4(new wt().multiplyMatrices(L,D.matrixWorld));let{position:X,normal:re}=B.attributes,ye=new Float32Array(X.count*3),He=new mt(D.userData.tint);for(let U=0;U<X.count;U++){let O=X.getY(U),V=re.getY(U),ce=D.material.isMeshBasicMaterial?1:(1-.37*Math.max(0,-V))*(1-.27*Math.max(0,1-O/.65))*(1-.25*Math.max(0,(O-3.7)/2));ye[U*3]=He.r*ce,ye[U*3+1]=He.g*ce,ye[U*3+2]=He.b*(ce*.89+.11)}B.setAttribute("color",new kt(ye,3)),k.has(D.material)||k.set(D.material,[]),k.get(D.material).push(B)}),A.clear();for(let[D,B]of k){let X=new _t(gs(B),D);X.castShadow=!D.isMeshBasicMaterial,X.receiveShadow=!D.isMeshBasicMaterial,A.add(X);for(let re of B)re.dispose()}}let Y=S(t),te=new ln({vertexColors:!0,toneMapped:!1,map:N(1536,512,()=>{})});function K(A){let k=2105,L=()=>((k=Math.imul(k,1664525)+1013904223)>>>0)/4294967296,D=te.map.image,B=D.width,X=D.height,re=D.getContext("2d");function ye(O,V,ce,he){re.beginPath(),re.arc(O,V,ce,0,s),re.fillStyle=he,re.fill()}function He(O,V,ce,he){let we=re.createRadialGradient(O,V,0,O,V,ce);we.addColorStop(0,he),we.addColorStop(1,"#ff9c6100"),ye(O,V,ce,we)}function U(O){let V=re.createLinearGradient(0,0,0,X);for(let[ce,he]of O)V.addColorStop(ce,he);re.fillStyle=V,re.fillRect(0,0,B,X)}U(A?[[0,"#273460"],[.22,"#6964ac"],[.39,"#e697a6"],[.56,"#ffc47d"],[.75,"#736890"],[1,"#283961"]]:[[0,"#56b9e6"],[.36,"#aff2ff"],[.55,"#fff5cc"],[.76,"#55bfda"],[1,"#298ea5"]]);for(let O=0;O<125;O++)ye(L()*B,L()*164,L()*1.35,"#fffdec8a");for(let O=0;O<17;O++){let V=L()*B,ce=60+L()*157;for(let he=0;he<19;he++)ye(V+L()*123-60,ce+Math.sin(he)*7,L()*25+3,A?"#e598ae33":"#fff9e94c");for(let he=0;he<20;he++)ye(V+L()*164-82,ce+Math.sin(he)*11-9,L()*27+6,A?"#62599643":"#fff9e946")}He(716,223,179,"#ffe794e5"),He(716,223,62,"#ffffd8"),ye(716,223,18,"#fffeed");for(let O=0;O<3;O++){re.beginPath(),re.moveTo(0,355);for(let V=0;V<=B;V+=3)re.lineTo(V,241+37*O+16*Math.sin(V*.014+O*2)+12*Math.cos(V*.028+O)+L()*4);re.lineTo(B,355),re.fillStyle=(A?["#b3758e","#83618a","#554e76"]:["#a1cddb","#80bdaa","#5b9e7f"])[O],re.fill()}for(let O=0;O<960;O++){let V=L()*153+356,ce=L()*B;re.fillStyle=Math.abs(ce-716)<(V-300)*L()*.4?"#ffe7a28c":"#fffaff36",re.fillRect(ce,V,L()*37+2,L()*2+.35)}for(let O=0;O<B;O+=31+L()*62){if(Math.abs(O-730)<72)continue;let V=323+L()*15,ce=22+L()*34;re.fillStyle=A?"#504469":"#e2b680",re.fillRect(O,V,ce,355-V),re.fillStyle=A?"#303362":"#ba6a44",re.beginPath(),re.moveTo(O-5,V),re.lineTo(O+ce*.5,V-ce*.51),re.lineTo(O+ce+5,V),re.fill(),re.fillRect(O+3,V-ce*.49,5,ce*.46);for(let he=0;he<3;he++){let we=O+(he+.5)*ce/3;if(re.fillStyle=A?"#ffe9aa":"#407797",re.fillRect(we-2,V+5,4,7),A){He(we,V+9,14,"#ffad55a6"),re.fillStyle="#ffc98e5a";for(let ke=0;ke<10;ke++)re.fillRect(we-5+L()*8,364+L()*59,L()*12,1.36)}}}for(let O=0;O<16;O++){let V=O*116+L()*54,ce=89+L()*155;if(Math.abs(V-762)<169)continue;let he=420+L()*42;re.fillStyle=A?"#332f4b":"#54413f",re.fillRect(V-4,he-ce,7,ce);for(let we=0;we<135;we++){let ke=L();ye(V+(L()-.5)*124*(.51+ke*.96),he-ce+ke*ce*.37,L()*25+7,(A?["#22304e","#383857","#384366","#2f3353"]:["#67a56a","#80ad58","#628951","#90b959"])[Math.floor(L()*4)])}}for(let O=0;O<450;O++){let V=L()*B,ce=450+24*Math.sin(V*.014)+L()*98;ye(V,ce,L()*15+4,A?"#2b3753":"#69a650"),O%5===0&&ye(V,ce,L()*3+1,O%2?"#ffc580":"#fd9aa3")}re.fillStyle="#ffeedc16";for(let O=0;O<19;O++){let V=L()*B,ce=L()*34;re.beginPath(),re.moveTo(V,0),re.lineTo(V+ce,0),re.lineTo(V+ce-210,X),re.lineTo(V-210,X),re.fill()}if(A)for(let O=0;O<420;O++){let V=L()*B,ce=L()*X;ye(V,ce,L()*2+.6,"#13214b3f"),ye(V,ce+1,1,"#fff9e276")}te.map.needsUpdate=!0}function z(A,k,L,D,B,X){let re=tt(A,k,L,D,B,X,te,16777215).geometry.attributes.uv,ye=(A===fe?.5:A===E?.192:A===T?.808:.032)+k*.09;for(let He=0;He<re.count;He++){let U=ye+(re.getX(He)-.5)*.312;re.setX(He,U-Math.floor(ye-.156))}}te.map.wrapS=kn;function ae(A,k,L,D,B){let X=D*.5,re=L+B-X;je(A,k,L-.185,.025,D*1.69,.84),tt(A,k,L-.09,.026,D+.24,B+.22,Z,u),z(A,k,L,.049,D,B),ve(A,k,re,.09,X,.095,o?w:x,G,n),ve(A,k,re,.151,X-.054,.018,p,Q,n);for(let ye of[-1,1])be(A,k+ye*X,(re+L)/2,.09,.141,re-L,.151,x,G),Ve(A,[k,re,.115],[k+ye*X*.7,re+X*.7,.115],.024,f);be(A,k,L+B*.5,.106,.06,B,.069,f,G);for(let ye of[1,.52])be(A,k,L+(re-L)*ye,.105,D,.068,.065,f,G);be(A,k,L-.042,.12,D+.48,.13,.412,f,G),be(A,k,L-.125,.12,D+.33,.06,.31,u,G)}function $(A,k,L,D,B,X,re=c){je(A,k,L-.125,D-.1,B*1.5,1.43),be(A,k,L,D,B,.546,.16,f,G);let ye=N(768,124,(He,U,O)=>{He.fillStyle="#"+re.toString(16).padStart(6,"0"),He.fillRect(0,0,U,O),He.strokeStyle="#ffd892",He.lineWidth=4,He.strokeRect(6,6,U-12,O-12),He.fillStyle="#fff4c8",He.font='bold 78px Georgia, "Noto Serif", serif',He.textBaseline="middle",He.textAlign="center",He.fillText(X,U/2,O*.49,U-65)});Pe(A,k,L,D+.082,B-.08,.478,F({map:ye}));for(let He of[-1,1])oe(A,k+He*(B*.5-.122),L,D+.101,.04,.04,.023,p,Q)}function ue(A,k,L,D,B,X=!0){Ue(A,k,L+.008,D,3.2*B,2.8*B),se(A,k,L+B*.57,D,B*.9,B*.66,B*1.13,b([14053959,5347222,14783573]),Z),se(A,k,L+B*1.07,D,B,B,B*.28,13992785),se(A,k,L+B*1.23,D,B*.85,B*.85,.03,u);for(let re=0;re<8;re++){let ye=S(A,k,L+B*1.22,D,re*2.4),He=B*(.42+C()*.42),U=B*(.6+C()*.65);oe(ye,0,U*.61,He,B*.368,U,B*.172,b([4816701,6661701,10403137,3243092]),Z,7).rotation.x=.32+C()*.68}if(X)for(let re=0;re<3;re++){let ye=k+(C()-.5)*B*1.32,He=L+B*(2.48+C()*.8);Ve(A,[k,L+B,D],[ye,He,D],B*.049,6593359);let U=b([16741719,16770975,16749484,16759621]);for(let O=0;O<5;O++)oe(A,ye+B*.22*Math.cos(O*s/5),He+B*.22*Math.sin(O*s/5),D,B*.16,B*.16,B*.115,U,Z,6);oe(A,ye,He,D+.03,B*.15,B*.15,B*.15,p)}}let Ee=F({map:N(1024,1024,(A,k,L)=>{A.fillStyle="#573125",A.fillRect(0,0,k,L);for(let D=0;D<28;D++){let B=-C()*247;for(;B<k;){let X=167+C()*146,re=D*L/28,ye=L/28;A.fillStyle=b(o?["#c1bc9a","#d3c798","#d6ccae","#efdbaf"]:["#b7764a","#c18052","#bc8052","#d19563","#cc8252"]),A.fillRect(B,re,X-1,ye-1.2),A.fillStyle="#ffeaca63",A.fillRect(B,re,X-1,1.2);for(let He=0;He<26;He++)A.fillStyle=b(["#ffeca617","#7d351812"]),A.fillRect(B+C()*X*.7,re+C()*ye,X*.3*C(),C()*2);B+=X}}A.save(),A.transform(1,.21,-.39,1,0,0),A.fillStyle="#fff1a32e",A.shadowColor="#ffde85",A.shadowBlur=23;for(let D=0;D<3;D++)for(let B=0;B<3;B++)A.fillRect(108+D*145,40+B*85,133,78);A.restore();for(let D of[311,713]){let B=A.createRadialGradient(D,329,1,D,329,281);B.addColorStop(0,"#ffe5a7b3"),B.addColorStop(.41,"#ffcc7745"),B.addColorStop(1,"#ee994300"),A.fillStyle=B,A.fillRect(0,0,k,L)}for(let D=0;D<4;D++){let B=A.createLinearGradient(0,0,0,102);B.addColorStop(0,"rgba(46,17,20,.52)"),B.addColorStop(1,"rgba(65,22,22,0)"),A.fillStyle=B,A.fillRect(0,0,k,102),A.translate(k,0),A.rotate(n/2)}})});Ee.roughness=.417,Ee.bumpMap=Ee.map,Ee.bumpScale=.026,Pe(Y,0,0,0,10.06,10.06,Ee).rotation.x=-n/2;let fe=S(Y,0,0,-5),E=S(Y,-5,0,0,n/2),T=S(Y,5,0,0,-n/2);for(let A of[fe,E,T]){Ue(A,0,.004,.456,18.3,1.968),be(A,0,2.96,-.11,10.12,6,.22,h,xe);for(let k=0;k<30;k++)be(A,(k-14.5)/3,.46,.045,.327,.92,.093,o?w:x,G);for(let k of[.08,.9,4.31,5.71])be(A,0,k,.092,10,.15,.16,u,G);for(let k of[-4.87,-1.7,1.7,4.87]){be(A,k,2.97,.051,.202,5.94,.251,o?w:u,G);for(let L of[1.046,4.111])be(A,k,L,.085,.292,.164,.263,x,G),be(A,k,L+.025,.098,.307,.027,.278,y,Q)}if((A!==fe||!r)&&ae(A,0,1.11,2.61,2.97),o)for(let k of[-1,1])ae(A,k*3.29,1.11,2.49,2.97)}let q=S(t);t.userData.rafters=q;for(let A=-2;A<=2;A++){be(q,0,4.45,2*A,10,.207,.182,o?w:u,G);for(let k of[-1,1])Ve(Y,[4.82*k,3.49,A*2],[3.88*k,4.44,2*A],.087,x,G)}for(let A=0;A<20;A++)be(Y,(A-9.5)/2,5.38,0,.497,.09,10,o?12578814:f,o?le:G);function de(A,k,L){se(Y,A,(5.39+L)/2,k,.018,.018,5.39-L,M),se(Y,A,L+.08,k,.12,.383,.286,c,Q,16),ve(Y,A,L-.052,k,.372,.031,p).rotation.x=n/2,oe(Y,A,L-.137,k,.181,.182,.181,16775118,le,18),se(Y,A,L-.065,k,.353,.338,.032,16767091,le,20);for(let D=0;D<20;D++){let B=D*s/20;oe(Y,A+.302*Math.cos(B),L+.049,k+.302*Math.sin(B),.018,.029,.018,16772238,le,6)}Pe(Y,A,L-.161,k+.192,1.88,1.79,Le,16756300),se(Y,A,L+.255,k,.057,.091,.123,p,Q)}de(-1.96,-1.81,3.43),de(1.96,-1.81,3.43);let Te=S(Y,0,0,5,n);Pe(Te,0,2.79,0,10,5.59,xe,h),Pe(Te,0,.43,.01,10,.86,G,x),tt(Te,0,0,.02,2.14,3.03,G,u),z(Te,0,0,.034,1.89,2.86),Pe(Te,0,3.19,.02,10,.16,G,u);for(let A of[-3.4,-1.24,1.24,3.4])Pe(Te,A,2.68,.021,.2,5.36,G,u);for(let A of[-2.36,2.36])z(Te,A,1.22,.034,1.54,1.82);let me=S(t,0,0,-1.5);me.userData.action="play:"+i;let Ge=F({roughness:.54,map:N(768,448,(A,k,L)=>{for(let D=0;D<8;D++){let B=D*56;A.fillStyle=b(["#cd8654","#c5804c","#ce905d","#ca8d5a"]),A.fillRect(0,B,k,56);for(let X=0;X<73;X++){A.strokeStyle=b(["#682a1513","#692a130e","#ffeec929"]);let re=B+1+C()*54;A.beginPath(),A.moveTo(0,re),A.bezierCurveTo(C()*460,re+C()*10,590,re-C()*10,k,re),A.stroke()}A.fillStyle="#712c1e95",A.fillRect(0,B,k,2.6),A.fillStyle="#ffe7a675",A.fillRect(0,B+2.6,k,1.2)}for(let D of[12,19])A.strokeStyle=D===12?"#76412f":"#f3c775",A.lineWidth=D===12?4:2,A.strokeRect(D,D,k-2*D,L-2*D);for(let D of[29,k-29])for(let B of[29,L-29])A.save(),A.translate(D,B),A.rotate(n/4),A.fillStyle="#82472f",A.fillRect(-9,-9,18,18),A.fillStyle="#ffda89",A.fillRect(-6,-6,12,12),A.restore()})});Ie(me,0,.83,0,4,.14,2.4,13942189,Ge),Ie(me,0,.741,0,3.91,.044,2.32,y,Q),be(me,0,.599,0,3.72,.263,2.15,c,G);for(let A of[-1.7,1.7])for(let k of[-.941,.941]){se(me,A,.347,k,.12,.088,.695,u,G,8);for(let L of[.092,.448])se(me,A,L,k,.128,.122,.062,y,Q);Ue(me,A,.009,k,.72,.67)}for(let A=-1;A<=1;A++)be(me,1.168*A,.61,1.087,1.11,.232,.067,x,G),oe(me,1.168*A,.61,1.136,.06,.05,.037,p,Q);Ue(Y,0,.005,-1.5,6.42,4.5),Ue(Y,0,.0054,-1.5,5.76,3.314);let ze=new Pr(16768954,10,8,2);ze.position.set(-1.83,3.04,-1.65),t.add(ze);let Ke=new Pr(16764051,6,7,2);Ke.position.set(1.83,3.04,-1.65),t.add(Ke);let Ze;t.userData.setDusk=A=>{Ze!==!!A&&(Ze=!!A,K(Ze),ze.intensity=Ze?13:9,Ke.intensity=Ze?11:7,ze.color.set(Ze?16764817:16772557),Ke.color.set(Ze?16767658:16769469),Le.opacity=Ze?.74:.47)},t.userData.setDusk(e);function Ne(A,k){let L=S(A,k,0,.19);be(L,0,1.78,.04,2.55,3.46,.1,u,G);for(let D of[-1,1])be(L,1.24*D,1.815,.31,.11,3.6,.55,f,G),be(L,1.24*D,1.815,.599,.073,3.54,.042,p,Q),oe(L,1.24*D,3.65,.32,.121,.166,.121,p,Q);for(let D=0;D<=5;D++){let B=.23+D*.65;D<5&&(je(L,0,B+.447,.119,4.56,.516),Pe(L,0,B+.5,.121,3.97,.77,Le,15829833),be(L,0,B+.551,.557,2.29,.018,.053,16760176,le)),be(L,0,B,.35,D===5?2.8:2.55,.096,.667,f,G),be(L,0,B-.053,.61,2.51,.05,.086,x,G)}return Ue(L,0,.006,.39,4.08,1.88),L}function We(A,k,L,D,B,X=.145){se(A,k,L+X,D,X,X,X*2,B,j),se(A,k,L+2.07*X,D,X*1.07,X*1.07,X*.28,p,Q),Ue(A,k,L+.009,D,3*X,2.76*X),be(A,k,L+X,D+X*.971,X*1.03,X*.85,.023,v),be(A,k,L+X,D+X*1.07,X*.63,.02,.013,_)}function it(A,k,L,D,B=0){if(Ue(A,k,L+.008,D,.689,.528),B===1){se(A,k,L+.048,D,.14,.113,.125,10377269);for(let X=0;X<3;X++)oe(A,k+.018*X,L+.129+.046*X,D,.144-X*.03,.078,.144-X*.03,g);oe(A,k+.041,L+.287,D,.041,.041,.041,_,j)}else if(B===2)ve(A,k,L+.065,D,.115,.062,13069358,Z).rotation.x=n/2,ve(A,k,L+.101,D,.114,.058,b([16221602,16764520,6896434]),j).rotation.x=n/2;else{oe(A,k,L+.126,D,.249,.158,.166,14978618);for(let X=-1;X<=1;X++)oe(A,k+X*.112,L+.279-.024*Math.abs(X),D,.022,.014,.087,16767651).rotation.y=-.38}}function Qe(A,k){let L=Ne(A,k);for(let D=0;D<5;D++){let B=-1.155;for(;B<1.025;){let X=.09+C()*.141,re=.297+C()*.241,ye=B+X/2,He=.28+.65*D,U=b([_,m,w,c,8995683,12019505,6526055,4863841,13797171]);be(L,ye,He+re/2,.36,X,re,.41,U);for(let O of[.16,.79])be(L,ye,He+re*O,.569,X*.91,.018,.018,p);B+=X+.016}}}function qe(A,k,L){for(let D=0;D<17;D++){let B=D*.542-4.32,X=He=>k+.048*He*He;D<16&&Ve(A,[B,X(B),L],[B+.542,X(B+.542),L],.014,u);let re=S(A,B,X(B),L);re.rotation.z=B*.096;let ye=new An;ye.moveTo(-.202,0),ye.lineTo(0,-.42),ye.lineTo(.202,0),ye.closePath(),Oe(re,new Ei(ye),0,0,0,b([_,p,w,m,v]))}}function at(A,k,L,D,B){let X=S(A,k,L,.092);X.scale.setScalar(D),be(X,0,1.47,.42,3.04,2.84,.781,11096375,G);for(let re=0;re<11;re++){let ye=re%2===0?5:6;for(let He=0;He<ye;He++){let U=2.99/ye;be(X,-1.495+U*(He+.5),.19+re*.243,.811,U-.012,.225,.071,b([12476475,14188881,13199946,12210997]))}}be(X,0,2.884,.571,3.24,.16,1.051,f,G),be(X,0,2.748,.565,3.135,.081,.94,u,G),tt(X,0,.559,.86,2.206,1.81,Z,M),tt(X,0,.616,.872,2.073,1.688,Z,4006704),ve(X,0,1.269,.905,1.114,.083,v,Z,n);for(let re=0;re<13;re++){let ye=(re+.5)*n/13;be(X,1.211*Math.cos(ye),1.261+1.211*Math.sin(ye),.926,.227,.271,.161,re%2?v:16764556).rotation.z=ye}for(let re of[-1,1])be(X,re*1.17,.88,.932,.249,.774,.2,v);if(be(X,0,.552,.857,2.794,.133,.552,M),B){Pe(X,0,.973,1.168,3.98,2.91,Le,16743703),Pe(X,0,.012,1.21,4.27,3.18,Le,16744743).rotation.x=-n/2;for(let re=0;re<18;re++){let ye=(C()-.5)*1.69,He=.151+C()*.58;oe(X,ye,.654+He*.47,.933,.12,He*.61,.104,re%2?16682039:16759870,Me).rotation.z=ye*.29}for(let re=0;re<2;re++)Ve(X,[-.69,.639+.137*re,1.03],[.69,.639+.137*(1-re),1.036],.076,u)}else for(let re=0;re<3;re++){Pe(X,0,.91+re*.434,.89,3.57,.79,Le,16749366),be(X,0,.654+re*.434,.97,1.85,.055,.325,y,Q);for(let ye=-1;ye<=1;ye++)it(X,ye*.565,.691+re*.434,.993,re%2)}}if(i==="market"||i==="pier"){let A=i==="pier";$(fe,0,4.16,.55,3.98,A?"Penguin Pier":"Pawprint Market");for(let k of[E,fe,T])for(let L of[-1,1]){let D=Ne(k,L*3.24);if(A)for(let B of[-1,0,1]){let X=S(D,.771*B,1.59,.367,.182*L),re=[w,_,m][B+1];be(X,0,.034,0,.41,.066,.18,u,G),oe(X,0,.112,0,.33,.079,.109,re),be(X,0,.147,0,.584,.023,.143,v),se(X,0,.328,0,.009,.014,.445,y);for(let ye of[-1,1]){let He=new An;He.moveTo(ye*.02,.179),He.lineTo(ye*.259,.179),He.lineTo(ye*.02,ye<0?.514:.434),Oe(X,new Ei(He),0,0,.018,ye===1?v:16766599,Z)}be(X,.064,.531,0,.127,.052,.017,_)}for(let B=0;B<5;B++)for(let X=-2;X<=2;X++){let re=X*.48,ye=.29+B*.65,He=[w,_,p,m,7907897][(X+2+B)%5];if(!(A&&B===2))if(B===4)ue(D,re,ye,.33,.116,!1);else if(A&&B===3){let U=S(D,re,ye-.048,.31,.18*X);se(U,0,.211,0,.132,.186,.341,X%2===0?_:m,j),se(U,0,.213,0,.155,.17,.082,v),ve(U,0,.444,0,.065,.016,y)}else if(A||B===0){be(D,re,ye+.2,.32,.46,.4,.45,x,G);for(let U of[-1,1])be(D,re+.19*U,ye+.2,.56,.054,.39,.034,f,G);be(D,re,ye+.2,.571,.28,.13,.04,v)}else B===2?We(D,re,ye,.32,He):(oe(D,re,ye+.2,.34,.198,.198,.198,He,j),ve(D,re,ye+.2,.34,.19,.024,v).rotation.x=n/2)}}for(let k of[-1,1]){let L=k*1.27;if(be(fe,L,.58,.58,1.33,1.16,.9,c,G),be(fe,L,1.18,.58,1.47,.106,1.04,f,G),A){ve(fe,L,1.79,.66,.43,.113,_);for(let D=0;D<4;D++)oe(fe,L+.43*Math.cos(D*n/2),1.79+.43*Math.sin(D*n/2),.68,.13,.13,.127,g)}else ue(fe,L,1.24,.58,.34,!1)}}if(r){at(fe,0,0,1,!1),$(fe,0,3.345,1.206,3.34,"Sunrise Bakery");for(let A of[-1,1]){let k=Ne(fe,A*3.213);ue(k,.046,3.547,.307,.147,!1);for(let L=0;L<5;L++){be(k,0,.294+.65*L,.378,2.266,.041,.448,y,Q);for(let D=-1.5;D<2;D++)it(k,D*.564,.318+.65*L,.368,(L+(A>0?1:0))%3)}for(let L of[E,T]){be(L,A*3.22,.485,.65,2.62,.97,1.023,c,G),be(L,A*3.22,1,.636,2.74,.122,1.193,v);for(let D=-1;D<=1;D++){let B=A*3.22+D*.85;be(L,B,.499,1.178,.765,.797,.049,f,G),oe(L,B,.77,1.24,.064,.064,.07,p,Q),We(L,B+.106,1.073,.452,b([v,g,_,w]),.192),it(L,B,1.083,.897,Math.floor(C()*3))}for(let D=0;D<2;D++){let B=2.116+D*.72;be(L,A*3.22,B,.333,2.59,.085,.528,f,G);for(let X=-2;X<=2;X++)We(L,A*3.22+X*.482,B+.044,.374,b([w,v,_,14516280]))}}ue(fe,A*1.177,2.98,.614,.151)}qe(fe,3.912,1.29)}if(a){for(let k of[E,T,fe])for(let L of[-1,1])Qe(k,L*3.21);$(fe,0,4.054,.486,3.06,"Harbor Library");let A=S(fe,-2.737,0,1.073);A.rotation.x=-.146;for(let k of[-1,1])be(A,k*.325,1.59,.097,.097,3.23,.08,x,G);for(let k=0;k<9;k++)be(A,0,.21+.337*k,.11,.64,.052,.122,f,G);be(fe,0,.445,.496,3.221,.877,.836,c,G),be(fe,0,.918,.525,3.259,.124,.96,f,G);for(let k of[-1.08,.04])for(let L=0;L<4;L++){let D=S(fe,k,1.047+L*.101,.654,C()*.442);be(D,0,0,0,.47,.09,.388,b([w,_,c])),be(D,0,0,.197,.442,.054,.03,v)}se(fe,.969,1.116,.686,.123,.25,.29,y,Q),oe(fe,.969,1.575,.686,.345,.345,.345,m,j,18),ve(fe,.969,1.575,.686,.4,.027,p).rotation.y=1.06;for(let k=0;k<9;k++){let L=C()*s,D=(C()-.5)*1.938;oe(fe,.969+.3*Math.cos(D)*Math.cos(L),1.575+.3*Math.sin(D),.686+.3*Math.cos(D)*Math.sin(L),.121,.096,.091,9880672)}for(let k=0;k<12;k++){let L=(k%2?-1:1)*(1.88+C()*2.18),D=3.22+C()*.942,B=C()*4+.53;Ve(fe,[L,D,B],[L,5.36,B],.009,p);let X=new An;for(let re=0;re<10;re++){let ye=n*.5+re*s/10,He=re%2?.061:.155;X[re?"lineTo":"moveTo"](He*Math.cos(ye),He*Math.sin(ye))}X.closePath(),Oe(fe,new Ei(X),L,D,B,16769928,Me)}}if(o){$(fe,0,3.904,.68,3.271,"Glasshouse Lab");for(let A of[E,T,fe]){be(A,0,.946,.599,9.268,.13,1.052,f,G),be(A,0,.844,.995,9.184,.111,.091,x,G);for(let k of[-4.3,-2.9,-1.5,0,1.5,2.9,4.3])be(A,k,.449,.912,.123,.898,.137,w,G),be(A,k,.449,.243,.123,.898,.137,w,G);for(let k=-5;k<=5;k++){let L=k*.783;if(ue(A,L,1.012,.713,.177+C()*.188,k%3!==0),k%2){be(A,L,.272,.615,.653,.53,.746,f,G);for(let D=1;D<=3;D++)be(A,L,.138*D,.997,.679,.02,.023,x,G)}}for(let k of[-3.74,-1.55,1.55,3.74]){let L=2.67+C()*.42;for(let D of[-1,1])Ve(A,[k,L+1.04,.603],[k+D*.239,L+.18,.603],.018,f);Ve(A,[k,L+1.04,.603],[k,5.28,.603],.017,u),ue(A,k,L,.603,.233,!1);for(let D=0;D<3;D++)for(let B=0;B<5+D;B++)oe(A,k+(D-1)*.144+.038*Math.cos(B),L+.16-B*.112,.88,.091,.118,.047,b([5345346,10139464,5017930]),Z,6).rotation.z=B%2?.41:-.45}}}if(l){at(fe,-3.176,0,.878,!0),be(fe,-3.176,3.74,.534,1.512,2.444,.652,h),ue(fe,-4.144,2.62,.69,.236),be(fe,3.15,.466,.634,2.73,.938,1.06,c,G),be(fe,3.15,.989,.634,2.806,.121,1.12,f,G);for(let L of[2.24,3.15,4.06])be(fe,L,.491,1.179,.81,.751,.09,m,G),oe(fe,L,.738,1.242,.051,.051,.049,p,Q),We(fe,L,1.066,.661,b([_,v,w]),.178);for(let L of[-1,1])ue(fe,L,1.139,.245,.159);Qe(T,-3.071);let A=S(E,2.46,0,.654);Ue(A,0,.01,0,4.34,2.12),be(A,0,.29,0,2.482,.418,1.18,x,G),be(A,0,.613,0,2.413,.275,1.15,v),be(A,.29,.734,0,1.797,.117,1.205,m);for(let L=0;L<6;L++)for(let D=0;D<4;D++)be(A,-.459+.297*L,.803,(D-1.5)*.298,.288,.022,.289,b([w,m,15718822,15308645]));for(let L of[-1,1]){be(A,1.207*L,.567,0,.093,.976,1.227,u,G);for(let D of[-1,1])oe(A,1.207*L,1.09,.537*D,.077,.077,.077,p,Q)}oe(A,-.895,.813,0,.244,.114,.478,g,Z,16);let k=S(T,1.85,0,.674);se(k,0,.163,0,.58,.5,.314,c,Z,22),ve(k,0,.319,0,.51,.072,f).rotation.x=n/2,oe(k,0,.32,0,.46,.103,.46,v);for(let L of[-1,1])ue(E,L*1.072,1.136,.222,.153);for(let L=0;L<3;L++){let D=L*.84-3.86;be(E,D,.53,.533,.791,1.06,.838,w,G),ue(E,D,1.066,.51,.276)}qe(fe,3.5,1.076)}let J=S(Y,0,.007,2.109),Fe=F({roughness:1,map:N(512,512,(A,k,L)=>{let D="#"+c.toString(16).padStart(6,"0");A.fillStyle=D,A.fillRect(0,0,k,L),A.translate(256,256);for(let[B,X,re]of[[244,"#4a243654",19],[240,"#ffe9b5",4],[231,"#f6ba72",2],[195,"#efaa67",2],[189,"#ffe1a9",6],[178,"#fbdc9d82",2],[83,"#efb16e",2]])A.beginPath(),A.arc(0,0,B,0,s),A.strokeStyle=X,A.lineWidth=re,A.stroke();for(let B=0;B<36;B++)A.rotate(s/36),A.fillStyle=B%2?"#fed392":"#ffe6bd",A.beginPath(),A.moveTo(-13,213),A.lineTo(0,226),A.lineTo(13,213),A.lineTo(0,200),A.fill(),A.fillStyle=D,A.beginPath(),A.arc(0,213,4,0,s),A.fill();for(let B=0;B<16;B++)A.rotate(s/16),A.fillStyle=B%2?"#ffc78059":"#ffe0a258",A.beginPath(),A.moveTo(-13,33),A.quadraticCurveTo(-27,72,0,B%2?118:162),A.quadraticCurveTo(27,72,13,33),A.fill();A.fillStyle="#ffdc8d",A.beginPath(),A.arc(0,0,27,0,s),A.fill(),A.fillStyle="#43192c36";for(let B=-256;B<256;B+=3)A.fillRect(B,-256,.7,L),A.fillRect(-256,B,k,.7)})});return se(J,0,0,0,1.44,1.44,.009,u,Z,62).scale.x=1.58,se(J,0,.005,0,1.42,1.42,.012,16777215,Fe,64).scale.x=1.58,I(Y),I(me),I(q),t}var{sin:pt,cos:Cn,PI:Si,abs:bi,max:qh,min:hc,sqrt:b_}=Math,na=Si*2,ta=(i,e,t)=>new W(i,e,t),ys=16773588,Xh=2496292,ea=10829111,Ui=16760381,Yr=9388332;var xd={market:[13982534,9123136,6800817],pier:[3433881,2242644,16431175],teal:[1416593,676198,16756515],coral:[15688539,9845068,16759604],plum:[9589945,4335967,5563339],bakery:[16772043,12011562,14631987],greenhouse:[10206027,2847075,16751160],library:[10507944,5257064,16756577],home:[6791095,2901615,15308347]},_d=new mt(3.4,3.3,3.1);function Ot(i,e=0,t=0,n=0,s=""){let r=new Lt;return r.position.set(e,t,n),r.name=s,i&&i.add(r),r}function S_(i){let t=new Uint8Array(16384),n=(r,o)=>{let a=pt((r+64)%64*263.51+(o+8)%8*71.16)*39817.131;return 2*(a-Math.floor(a))-1};for(let r=0;r<64;r++)for(let o=0;o<64;o++){let a=na*o/64,l=na*r/64,c=Math.floor(r/8),h=r%8/8,u=o+pt(l*1.5+2*a)*pt(l*.5),f=Math.floor(u),d=u-f,x=y=>(1-d)*n(f,y)+d*n(f+1,y),v=i?.77*((1-h)*x(c)+h*x(c+1))+.17*pt(a*11+l*13):pt(12*a)*Cn(12*l)*.61+pt(24*l)*.23+Cn(14*a+14*l)*.16,g=Math.round(218+v*37),p=4*(r*64+o);t[p]=t[p+1]=t[p+2]=g,t[p+3]=255}let s=new vi(t,64,64);return s.wrapS=s.wrapT=kn,s.generateMipmaps=!0,s.magFilter=vn,s.minFilter=Ri,s.needsUpdate=!0,s}function ji(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){e.index||e.setIndex(Array.from({length:e.attributes.position.count},(f,d)=>d)),e.attributes.uv&&e.deleteAttribute("uv"),a&&e.rotateX(a),l&&e.rotateY(l),o&&e.rotateZ(o),e.translate(n,s,r);let c=e.attributes.normal,h=new Float32Array(c.count*3),u=new mt(t);for(let f=0;f<c.count;f++){let d=.97+.21*c.getY(f);h[3*f]=u.r*d,h[3*f+1]=u.g*d,h[3*f+2]=u.b*(d+.035)}return e.setAttribute("color",new kt(h,3)),(i.shapes??=[]).push(e),e}function yd(i,e){let t=i.name==="puppy",n=S_(t),s=new Pt({vertexColors:!0,roughness:t?.82:.7,map:n,bumpMap:n,bumpScale:t?.21:.094}),r=new Pt({vertexColors:!0,roughness:.24});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
      float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=diffuseColor.rgb*(.052+.13*facing)*vec3(1.,.86,.78);
      outgoingLight+=pow(1.-facing,3.)*vec3(.085,.037,.023)*max(.0,normal.y+.2);
      #include <opaque_fragment>`)},i.traverse(o=>{if(!o.shapes)return;let a=gs(o.shapes),l=a.attributes.position,c=new kt(new Float32Array(2*l.count),2),h=t?4.8:8;for(let f=0;f<l.count;f++)c.setXY(f,h*(l.getX(f)+.65*l.getZ(f)),h*(l.getY(f)+.43*l.getZ(f)));a.setAttribute("uv",c);let u=new _t(a,o.name==="eye"||o.name==="tongue"?r:s);u.receiveShadow=!0,o.add(u),delete o.shapes}),i.userData.tick=e,i.userData.dynamic=!0,e(0,0,0,"idle"),i}function nt(i,e,t,n,s,r,o=r,a=r,l=0,c=0,h=12){return ji(i,new cn(1,h,Math.ceil(h*.66)).scale(r,o,a),e,t,n,s,l,c)}function Gt(i,e,t,n,s,r,o,a,l,c=0,h=0,u=0){return ji(i,new _s(r,o,a,1,l),e,t,n,s,c,h,u)}function bn(i,e,t,n=16){let s=[],r=[];for(let l=0;l<t.length;l++){let[c,h,u,f=0,d=0]=t[l];for(let x=0;x<n;x++){let v=x*na/n;if(s.push(f+h*pt(v),c,d+u*Cn(v)),l){let g=(l-1)*n+x,p=(l-1)*n+(x+1)%n;r.push(g,p,p+n,g,p+n,g+n)}}}let o=(t.length-1)*n;for(let l=2;l<n;l++)r.push(0,l,l-1,o,o+l-1,o+l);let a=new It;return a.setAttribute("position",new dt(s,3)),a.setIndex(r),a.computeVertexNormals(),ji(i,a,e)}function Ht(i,e,t,n,s=1,r=6,o=0){let a=new Er(n.map(u=>ta(...u))),l=o||Math.max(3,n.length*2-1),c=new No(a,l,t,r,!1),h=c.attributes.position;if(s!==1){for(let u=0;u<=l;u++){let f=u/l,d=a.getPointAt(f),x=1+(s-1)*f*f;for(let v=0;v<=r;v++){let g=u*(r+1)+v,p=ta().fromBufferAttribute(h,g).sub(d).multiplyScalar(x).add(d);h.setXYZ(g,p.x,p.y,p.z)}}c.computeVertexNormals()}return ji(i,c,e)}function tn(i,e,t,n,s,r,o,a=1,l=0,c=0){return ji(i,new xn(r,o,5,r<.1?16:24).rotateX(Si*.5).scale(1,1,a),e,t,n,s,c,l)}function ia(i,e,t,n,s,r=0){let o=new An;for(let a=0;a<10;a++){let l=Si/2+na*a/10+r,c=a%2?s*.52:s;a?o.lineTo(Cn(l)*c,pt(l)*c):o.moveTo(Cn(l)*c,pt(l)*c)}o.closePath(),ji(i,new Ns(o,{depth:s*.09,bevelSize:s*.05,bevelThickness:s*.06,bevelSegments:1}),Ui,e,t,n)}var Xn=[-1,1];function vd(i,e,t,n,s,r,o=!1){let a=[];for(let l of Xn){let c=Ot(i,l*e,t,n-.006,"eye");c.scale.setScalar(s),c.rotation.y=l*.31,a.push(c),nt(c,Xh,0,.003,0,.053,.064,.021,0,0,16),nt(c,o?9065270:16775395,0,-.003,.003,.05,.058,.023,0,0,16),nt(c,r,-l*.002,-.002,.013,.045,.056,.022),nt(c,1709858,-l*.003,.009,.021,.04,.044,.021),nt(c,1184284,-l*.004,.001,.024,.031,.039,.019),nt(c,_d,-.015,.024,.043,.015,.015,.006,0,0,10),nt(c,_d,.015,-.017,.041,.006,.006,.003,0,0,8),o||Ht(c,Xh,.006,[[l*.027,.048,0],[l*.05,.04,0],[l*.064,.05,0]],.04)}return l=>{let c=l%3.81,h=l%6.53,u=qh(0,1-bi(c-2.8)*12,1-bi(h-1.73)*14);for(let f of a)f.scale.y=s*(1-.94*u),f.rotation.y=Math.sign(f.position.x)*.31+.058*pt(.92*l)*pt(2.3*l)}}function w_(i,e){let t=e==="greenhouse",n=e==="library",s=t?11822402:e==="bakery"?15177828:16759687,r=t?3481904:n?10436907:e==="home"?6836299:e==="pier"?3745590:e==="market"?10310693:6762790,o=t?5386307:n?13326384:e==="home"?9204592:e==="pier"?6439764:e==="market"?16096822:11754290;bn(i,s,[[-.261,.04,.044,0,.058],[-.253,.106,.096,0,.04],[-.218,.181,.166,0,.019],[-.17,.237,.214],[-.109,.27,.247],[-.03,.278,.254],[.06,.277,.246],[.16,.25,.211],[.22,.186,.168],[.267,.045,.041]],32),nt(i,r,0,.019,-.067,.302,.301,.259,0,0,24);for(let h=0;h<9;h++){let u=(h-4)*.346,f=new mt(r).lerp(new mt(o),h%2?.34:.09),d=[.155,.108,.044,-.012,-.059,-.099,-.166].map((v,g)=>{let p=u+.08*pt(g*.8+h*.22)+.035,y=b_(1-((v-.019)/.301)**2)*(g===0?.76:g===1?.93:1);return[y*.286*pt(p),v,-.067-y*.243*Cn(p)]});Ht(i,f,.029+.0035*pt(h*4),d,.14,8);let x=d.slice(2,6).map(([v,g,p])=>[v+.021*pt(u),g,-.067+(p+.067)*1.113]);Ht(i,o,.005,x,.08,4,4)}let a=vd(i,.11,-.045,.231,.91,t?11428647:3696763);for(let h of Xn){nt(i,s,.265*h,-.075,-.004,.063,.077,.054),nt(i,t?9914935:14844520,.29*h,-.072,.039,.027,.043,.014);let u=Ot(i,.178*h,-.108,.179);u.rotation.y=h*.694,nt(u,t?11819335:16092022,0,0,0,.044,.016,.008,.08*h);for(let f=-1;f<=1;f++)nt(u,t?8468781:12016709,f*.018,.018+.005*Cn(f*3),.006,.0048,.0048,.002,0,0,6);Ht(i,r,.014,[[h*.066,.05,.241],[h*.106,.069,.231],[h*.135,.07,.214],[h*.165,.059,.19]],.18),nt(i,r,h*.251,.052,.069,.053,.127,.066,h*.25),nt(i,o,h*.254,.053,.101,.023,.092,.037,h*.25);for(let f=0;f<3;f++)nt(i,r,h*(.213-f*.064),-.093,-.154-f*.028,.074,.116,.085,.26*h,0,10);n&&(tn(i,4203566,h*.112,-.041,.264,.087,.009,.86,Si/2),Ht(i,4203566,.008,[[h*.193,-.045,.258],[h*.243,-.038,.16],[h*.28,-.027,.042]]))}n&&Ht(i,4203566,.007,[[-.035,-.035,.264],[0,-.028,.275],[.035,-.035,.264]]),nt(i,t?12084034:16295288,0,-.096,.247,.027,.022,.018);let l=Ot(i,0,-.155,.217,"smile");Ht(l,8859443,.008,[[-.059,.025,.014],[-.026,.003,.005],[0,0,.003],[.026,.004,.005],[.059,.024,.014]],.5);let c=Ot(l,0,.014,.006,"talk");nt(c,7219497,0,0,0,.039,.028,.011),nt(c,15364205,0,-.014,.008,.023,.009,.005);for(let h=0;h<4;h++){let u=h*.063;Ht(i,h%2?r:o,.056,[[.135-u,.233,.128],[.046-u,.167,.208],[-.031-u,.114,.233-u*.32],[-.116-u*.87,.101-u*.36,.206-u*.58]],.07,9)}if(Ht(i,r,.063,[[.106,.221,.151],[.142,.149,.193],[.204,.108,.177],[.254,.054,.134]],.12,10),Ht(i,o,.019,[[.143,.218,.182],[.18,.146,.217],[.229,.102,.202]],.06),e==="library"){nt(i,r,.065,.25,-.209,.153,.148,.133),tn(i,Ui,.065,.207,-.209,.137,.019);for(let h of Xn)nt(i,ea,h*.084,.237,.156,.102,.064,.055,h*.34);nt(i,Ui,0,.24,.203,.046)}else if(e==="bakery"){bn(i,ys,[[.119,.319,.309],[.14,.329,.321],[.274,.309,.295],[.325,.281,.271]],24);for(let h=0;h<8;h++)nt(i,16775661,.185*Cn(h*Si/4),.349,.176*pt(h*Si/4),.154,.145,.154);nt(i,16774111,0,.392,0,.238,.158,.238),tn(i,ea,0,.173,0,.323,.014,.982),nt(i,r,-.036,-.129,.235,.056,.022,.017,-.18),nt(i,r,.036,-.129,.235,.056,.022,.017,.18)}else if(e==="pier"){bn(i,1586265,[[.115,.32,.31],[.227,.303,.3],[.315,.236,.24],[.372,.105,.13],[.382,.03,.04]],24),bn(i,3828126,[[.108,.314,.31],[.123,.34,.333],[.206,.334,.325],[.226,.315,.306]],24);for(let h of[.139,.17])tn(i,ys,0,h,0,.336,.007,.981);nt(i,ea,0,.4,0,.082),ia(i,0,.168,.338,.06)}else if(e==="market"){for(let h of Xn)nt(i,r,h*.257,.18,-.079,.132,.145,.139),tn(i,6738110,h*.232,.129,-.072,.105,.017,1,0,-h*.62),nt(i,ea,h*.07,.253,.177,.092,.061,.044,.37*h);nt(i,16355154,0,.25,.21,.04)}else{let h=Ot(i,0,.154,-.025,"cap");h.rotation.z=-.084,h.rotation.x=-.095;let u=e==="greenhouse",f=u?15049282:e==="home"?5730695:15971145;bn(h,f,[[-.016,.303,.292],[.033,.317,.307],[.1,.291,.27],[.158,.243,.224],[.195,.159,.161],[.209,.024,.026]],24),nt(h,f,0,0,u?0:.138,u?.407:.304,.029,u?.388:.267,0,-.09,24),tn(h,u?ea:9786162,0,.051,0,.3,.027,.958),tn(h,u?ys:16767627,0,.057,0,.326,.006,.96),tn(h,u?13334832:10900005,0,.005,0,.309,.012,.96),e==="explorer"&&(Gt(h,7945002,0,.052,-.311,.114,.069,.018,.017),Gt(h,Ui,0,.052,-.321,.063,.044,.011,.009),Gt(h,9061675,0,.052,-.33,.038,.022,.009,.004)),nt(h,13665065,0,.212,0,.041,.023,.038);for(let x=0;x<na-.01;x+=Si/3){let v=[[.306,.062],[.28,.118],[.224,.168],[.117,.199],[.014,.21]].map(([g,p])=>[Cn(x)*g,p,pt(x)*g*.94]);Ht(h,u?15644760:14192952,.005,v,.75,4,5)}let d=Ot(h,.163,.086,.235);d.rotation.y=.62,nt(d,1604727,0,0,0,.058,.057,.016),ia(d,0,0,.018,.039);for(let x of Xn)nt(d,x===1?1480052:10798664,.045,.059,-.019,.016,.056,.012,-x*.53)}return(h,u)=>{a(h),c.scale.y=u?.58+.41*pt(h*20):.008,c.visible=u}}function T_(i){let e=Ot(i,0,.258,-.16,"satchel");e.rotation.y=Si,Gt(e,Yr,0,0,0,.379,.376,.204,.071),Gt(e,13264943,0,.022,.011,.366,.342,.211,.065),Gt(e,15174208,0,.093,.103,.362,.172,.059,.052),Gt(e,10437932,0,-.083,.114,.292,.155,.073,.044),Gt(e,15173693,0,-.082,.133,.279,.134,.065,.042),Gt(e,Yr,0,-.044,.157,.067,.128,.027,.012),Gt(e,Ui,0,-.066,.178,.065,.054,.02,.01),Gt(e,10898727,0,-.067,.19,.04,.028,.01,.005),nt(e,2325880,0,.101,.137,.063,.062,.016),ia(e,0,.102,.153,.043,.06);for(let n=-5;n<=5;n++){let s=n*.02;ji(e,new en(.012,.004,.003),16765848,s,.034,.131),ji(e,new en(.012,.004,.003),16765848,s,-.123,.164)}for(let n of Xn)Gt(e,8993827,n*.125,.094,.128,.047,.21,.024,.011),nt(e,Ui,n*.125,.039,.145,.013,.013,.008,0,0,8),tn(e,Ui,n*.125,.128,.147,.025,.006,.7,Si*.5),Ht(e,Yr,.025,[[.11*n,.137,.01],[.13*n,.174,-.11],[.133*n,.123,-.247],[.119*n,.036,-.273],[.113*n,-.083,-.284],[.133*n,-.146,-.112]]);let t=Ot(e,0,.207,.034);t.rotation.z=Si/2,bn(t,4749706,[[-.226,.056,.056],[-.21,.069,.069],[.21,.069,.069],[.226,.056,.056]]);for(let n of Xn)tn(t,Yr,0,n*.129,0,.068,.014),tn(t,6666414,0,n*.186,0,.067,.006),tn(t,10077618,0,n*.223,0,.043,.011);Gt(e,2656391,-.204,-.052,.019,.083,.174,.097,.033),Gt(e,16365383,-.204,.047,.019,.069,.039,.064,.01),Gt(e,Yr,-.204,-.071,.019,.091,.05,.107,.012),Gt(e,ys,.193,.002,.027,.083,.181,.048,.015,-.104),Gt(e,12145960,.189,-.061,.03,.09,.104,.077,.018)}function Md(i,e){let[t,n,s]=xd[e]||xd.teal,r=i==="greenhouse"?12150085:i==="bakery"?15243623:16760715,o=Ot(null,0,0,0,i),a=Ot(o,0,.465,0,"hips"),l=Ot(a,0,.003,0,"spine"),c=Ot(l,0,.772,.015,"head"),h=w_(c,i);nt(a,3424349,0,.027,0,.187,.108,.135),bn(l,t,[[-.002,.187,.14],[.012,.216,.165],[.086,.207,.166],[.159,.193,.155],[.32,.183,.142],[.39,.208,.126],[.449,.17,.12],[.486,.103,.1]],20),bn(l,n,[[-.007,.194,.143],[.005,.22,.167],[.034,.218,.17],[.044,.211,.165]]),Ht(l,n,.011,[[0,.02,.165],[0,.184,.154],[0,.374,.132]]);for(let m=0;m<3;m++)nt(l,Ui,0,.102+.095*m,.167-.01*m,.014,.014,.009,0,0,8);tn(l,s,0,.457,0,.16,.056,.86,-.11,.09),tn(l,s,0,.491,0,.144,.047,.91,.08,-.174),nt(l,s,.149,.434,.098,.059,.052,.05),Gt(l,s,.185,.364,.115,.083,.145,.045,.019,.32);let u;if(i==="explorer"){T_(l),u=Ot(l,-.14,.47,-.1,"scarf fringe"),bn(u,s,[[-.316,.051,.009,-.133,-.206],[-.21,.052,.017,-.115,-.164],[-.089,.045,.022,-.068,-.08],[0,.049,.025]],8),bn(u,ys,[[-.28,.052,.015,-.127,-.194],[-.257,.052,.016,-.123,-.185]],8);for(let m=-2;m<=2;m++)Ht(u,s,.007,[[m*.018-.133,-.307,-.204],[m*.018-.14,-.348,-.227]],.41,4,2)}if((i==="market"||i==="pier")&&(Gt(l,i==="market"?3176300:2242393,-.107,.267,.114,.103,.108,.025,.016,.08,0,-.48),ia(l,-.109,.276,.139,.036)),i==="bakery"||i==="greenhouse"){bn(l,i==="bakery"?16777215:n,[[-.049,.213,.094,0,.089],[.004,.212,.079,0,.109],[.204,.17,.051,0,.125],[.345,.125,.034,0,.111]]),Gt(l,i==="bakery"?15779992:1796448,0,.12,.19,.192,.106,.017,.015);for(let m of Xn)nt(l,Ui,m*.088,.307,.142,.018,.018,.008)}let f=[],d=[];for(let m of Xn){(i==="explorer"||i==="home")&&Gt(l,n,m*.117,.113,.131,.107,.054,.024,.014,-m*.359);let w=Ot(l,m*.198,.369,0,"shoulder");bn(w,t,[[-.19,.068,.071],[-.14,.079,.082],[-.051,.078,.084],[.021,.073,.071],[.053,.045,.045],[.064,.018,.018]],12);let M=Ot(w,0,-.164,0,"elbow");nt(M,t,0,-.041,0,.071,.107,.075),tn(M,ys,0,-.096,0,.055,.021),nt(M,r,0,-.16,0,.061,.077,.065),nt(M,r,-m*.032,-.143,.047,.033,.045,.035),d.push({a:w,elbow:M,s:m});let R=Ot(a,m*.103,0,0,"thigh");bn(R,3688798,[[-.177,.079,.085],[-.105,.092,.093],[-.012,.089,.089],[.04,.062,.068]],12),tn(R,5270147,0,-.149,0,.082,.017);let C=Ot(R,0,-.172,0,"knee");nt(C,ys,0,-.057,0,.069,.106,.067),tn(C,n,0,-.064,0,.064,.01);let b=Ot(C,0,-.168,0,"boot");Gt(b,5386030,0,-.097,.041,.179,.055,.269,.026),Gt(b,11358507,0,-.038,.039,.173,.121,.256,.052),nt(b,14121268,0,-.051,.116,.089,.051,.072),tn(b,10108199,0,-.005,0,.077,.024),tn(b,Yr,0,.006,0,.073,.021),Gt(b,14452029,0,-.026,-.088,.051,.118,.023,.01),Gt(b,15840865,0,-.079,-.092,.117,.011,.01,.003);for(let S=0;S<2;S++)Ht(b,ys,.008,[[-.05,.006+S*.017,.112-S*.036],[0,.018+S*.018,.109-S*.036],[.05,.006+S*.017,.112-S*.036]],1,5,3);f.push({leg:R,knee:C,boot:b,s:m})}let x=0,v=0,g=0,p=0,y=0,_=i.length*.39;return yd(o,(m,w,M=0,R="idle")=>{let C=m+_,b=1-Math.exp(-14*w),S=R==="happy",N=R==="jump",F=R==="sit",Z=R==="pet"||R==="brush",Q=R==="build",j=R==="run"||M>2.45,le=M>.08?hc(1,M/1.5):R==="walk"||j?1:0;x+=w*(5.4+hc(4,M)*1.7),v+=b*(le-v),g+=b*((Z?.59:Q?.22:j?.15:0)-g),p+=b*((S?2.43:N?1.12:0)-p),y+=b*((Z?.62:R==="carry"?.91:R==="open"?1.31:Q?.96+.46*pt(m*8):0)-y);let Me=pt(x)*v,G=S?.093*bi(pt(C*6)):N?.27*bi(pt(m*4)):0;a.position.y=.465+G+.009*v-(F?.25:Z?.04:0),a.rotation.y=.095*Me,l.rotation.set(g+.02*pt(C*3.1),-.195*Me,-.061*Me+.015*pt(C*2.8)),u&&u.rotation.set(.12+.058*pt(C*3.5)+v*(.383+.08*Cn(x)),.08*pt(C*4),-.061-.052*Cn(C*2)),c.rotation.set(-g*.55-.05+.043*pt(C*2.12)+.014*v*pt(x*2),.187*pt(C*1.42)*(1-v)+.077*Me,.045*pt(C*1.89)+Me*.057),h(C,R==="talk"||S);for(let{leg:xe,knee:Le,boot:_e,s:Pe}of f){let Oe=qh(0,Cn(x)*Pe)*v,be=Oe*(j?1.02:.71)+.08*v;xe.rotation.x=F?-1.45:N?-.62:-Pe*Me*(j?.68:.49)-be*.51,Le.rotation.x=F?1.46:N?.97:be;let Ie=.172*(1-Cn(xe.rotation.x))+.168*(1-Cn(xe.rotation.x+Le.rotation.x));xe.position.y=!F&&!N?-v*(.009+Ie)*(1-Oe):0,_e.rotation.x=-(Le.rotation.x+xe.rotation.x)*.71}for(let{a:xe,elbow:Le,s:_e}of d)xe.rotation.set(_e*Me*(j?.82:.57)-y*(R==="open"&&_e<0?.15:1),0,_e*(.154+.037*pt(C*3)+p+(S?.09*pt(m*11):0))),Le.rotation.x=-(.12+(j?.67:.12)*v+(R==="carry"?.9:0)+(Z?.36+.34*pt(C*9):0)),Le.rotation.z=_e*(R==="carry"?-.48:-.07)})}var Yh=(i="teal")=>Md("explorer",i),bd=i=>Md(i,i);function Wh(i,e,t,n,s){let r=e.attributes.position,o=e.attributes.normal,a=[],l=[],c=[];for(let u=0;u<r.count;u+=s){let f=ta().fromBufferAttribute(r,u),d=ta().fromBufferAttribute(o,u);if(bi(d.y)>.88||d.z>.7)continue;let x=ta(d.z,0,-d.x).normalize(),v=n*(.72+.23*Cn(1.34*u)),g=pt(4*u)*.26,p=a.length/3;for(let[y,_,m]of[[-.4,0,-.11],[.4,0,-.11],[g*.5,.42,.23],[g,1,.19]]){let w=f.clone().addScaledVector(x,v*y).addScaledVector(d,v*m);a.push(w.x,w.y-_*v,w.z);let M=d.clone().addScaledVector(x,y*.45).normalize();l.push(M.x,M.y,M.z)}c.push(p,p+2,p+1,p+1,p+2,p+3,p,p+3,p+2)}let h=new It;h.setAttribute("position",new dt(a,3)),h.setAttribute("normal",new dt(l,3)),h.setIndex(c),ji(i,h,t)}function Sd(){let r=Ot(null,0,0,0,"puppy"),o=Ot(r,0,.306,0,"haunches"),a=Ot(o,0,0,.075,"heart"),l=Ot(a,0,.272,.208,"puppy head");Wh(a,nt(a,15571776,0,.01,-.076,.168,.162,.309,0,-.06,20),15571776,.026,3),nt(a,16760157,0,.059,.081,.187,.214,.176,0,.33,18),nt(a,16769960,0,.027,.129,.153,.185,.151,0,.11,16);for(let _ of Xn)Ht(a,16760157,.06,[[_*.138,.101,.135],[_*.16,.049,.158],[_*.178,-.012,.156]],.03,7),Ht(a,16769960,.052,[[_*.079,.085,.239],[_*.076,.018,.261],[_*.051,-.092,.265]],.12,7),nt(a,15175477,_*.111,.01,-.263,.084,.143,.122,.113*_,.26);tn(a,1280915,0,.15,.123,.18,.041,.93,.225),tn(a,545378,0,.123,.13,.177,.017,.98,.199),tn(a,Ui,0,.079,.328,.025,.006,1,Si/2),nt(a,1733241,0,.036,.335,.048,.048,.015),ia(a,0,.035,.353,.039);let c=Ot(o,0,.058,-.251,"tail");Ht(c,15571776,.061,[[0,0,0],[0,.019,-.104],[0,.115,-.203],[0,.254,-.219]],.55,11),Ht(c,16769960,.047,[[0,.148,-.19],[0,.24,-.218],[0,.327,-.194],[0,.363,-.157]],.06,10);for(let _ of Xn)Ht(c,16760157,.038,[[0,.061,-.162],[_*.038,.128,-.23],[_*.039,.213,-.249]],.03,7);let h=bn(l,16760157,[[-.196,.05,.054,0,.031],[-.181,.121,.131,0,.012],[-.135,.202,.173],[-.078,.231,.211],[-.013,.24,.214],[.079,.234,.205],[.162,.197,.18],[.212,.133,.14],[.234,.074,.077],[.24,.023,.025]],28);Wh(l,h,16760157,.035,3);for(let _ of Xn){let m=_*.198;nt(l,15571776,_*.163,.006,.094,.084,.121,.109,.133*_),Ht(l,16760157,.054,[[m,.013,.063],[_*.221,-.048,.053],[_*.267,-.08,.008]],.06,8),Ht(l,16769960,.049,[[_*.184,-.066,.051],[_*.205,-.104,.05],[_*.24,-.13,.043]],.02),nt(l,16769960,_*.113,.088,.181,.051,.022,.019,-_*.28)}nt(l,16764800,0,.003,.204,.048,.149,.018);let u=vd(l,.103,.002,.194,.99,9194528,!0);nt(l,16769960,0,-.141,.184,.109,.066,.076),nt(l,6631209,0,-.132,.218,.082,.059,.064);let f=Ot(l,0,-.147,.256,"tongue");Gt(f,15625591,0,-.031,0,.084,.093,.042,.021),nt(f,16746886,0,-.065,.001,.042,.031,.021),Ht(f,14112105,.003,[[0,.002,.023],[0,-.037,.022],[0,-.067,.021]],.2);let d=[],x=[];Object.defineProperty(r.userData,"mouth",{value:Ot(l,0,-.145,.308,"fetch grip")});for(let _ of Xn){nt(l,16769960,_*.054,-.084,.222,.085,.066,.089,.2*_,.04,18);for(let[M,R,C]of[[.079,-.093,.307],[.104,-.104,.294],[.091,-.108,.297]])nt(l,12416054,_*M,R,C,.005,.005,.004,0,0,7);let m=Ot(l,_*.181,.121,-.013,"floppy ear"),w=bn(m,12541989,[[-.28,.011,.016,.094*_,.012],[-.264,.043,.062,.101*_,.003],[-.214,.071,.096,.097*_,-.004],[-.129,.069,.139,.084*_,-.014],[-.044,.074,.12,.073*_,-.009],[.042,.077,.088,.043*_,0],[.075,.046,.044,.016*_,.013],[.083,.015,.02]],16);Wh(m,w,13198633,.037,2),Ht(m,15043131,.016,[[_*.046,.04,.072],[_*.085,.009,.092],[_*.1,-.103,.115],[_*.109,-.192,.103]],.07,7),Ht(m,14121261,.014,[[_*.085,-.01,-.097],[_*.108,-.133,-.141],[_*.113,-.22,-.091]],.05,7),d.push({e:m,s:_});for(let M of[!0,!1]){let R=Ot(o,_*.105,.012,M?.17:-.182,"pup leg");nt(R,M?16760157:15571776,0,-.049,0,.079,.113,.083,0,M?-.04:-.19);let C=Ot(R,0,-.12,0,"pup paw");bn(C,M?16760157:15571776,[[-.131,.057,.057],[-.062,.06,.061],[.024,.07,.067]],12),nt(C,16769960,0,-.14,.026,.077,.06,.094,0,0,12);for(let b=-1;b<=1;b++)nt(C,16771508,b*.037,-.157,.084-bi(b)*.014,.034,.04,.043,0,0,9);x.push({leg:R,paw:C,sign:_*(M?1:-1),fore:M})}}bn(l,Xh,[[-.096,.012,.018,0,.302],[-.076,.044,.033,0,.311],[-.047,.057,.038,0,.306],[-.031,.043,.029,0,.307],[-.025,.019,.018,0,.309]],16),nt(l,8545117,-.012,-.041,.339,.02,.007,.007,0,0,8);for(let _ of Xn)nt(l,1511962,_*.031,-.063,.338,.011,.008,.004,0,0,8);Ht(l,15571776,.049,[[-.083,.193,.029],[.014,.229,.018],[.102,.241,-.006]],.06,9),Ht(l,16760157,.042,[[-.077,.203,.093],[-.017,.239,.079],[.023,.266,.026]],.03,9);let v=0,g=0,p=0,y=0;return yd(r,(_,m,w=0,M="idle")=>{let R=M==="happy"||M==="pet"||M==="brush",C=M==="run"||w>2.5,b=M==="sit",S=M==="eat",N=1-Math.exp(-12*m);g+=N*((w>.05?hc(1,w/1.2):M==="walk"||C?1:0)-g),p+=N*((b?1:0)-p),y+=N*((S?1:0)-y),v+=m*(8+hc(3.6,w)*2.25);let F=pt(v)*g;o.position.y=.306+.022*bi(F)+.005*pt(_*3.31)-p*.084+(M==="jump"?.24*bi(pt(_*5)):R?.028*bi(pt(_*6)):0),o.rotation.x=-.4*p,a.rotation.x=.025*pt(_*3.93)+y*.39,a.rotation.z=.056*F,l.rotation.set(-.125+.044*pt(_*3.14)+y*(.96+.113*pt(14*_))+.33*p-R*.16,(1-g)*.244*pt(_*1.672),R?.134*pt(_*8):.096*pt(_*1.99)+F*.026),l.position.y=.275-y*.102+.006*pt(_*4.2),l.position.z=.208+.089*y,f.visible=M!=="carry"&&!S,f.scale.y=.652+(R?.41:.108)+.117*pt(_*8.7),f.rotation.x=-.414-.067*pt(_*8.4),c.rotation.z=pt(_*(R?13:6.8))*(R?1.21:.699),c.rotation.x=.187+.17*pt(_*5.07),c.rotation.y=.556*pt(_*(R?13:6.8)),u(_+1.73);for(let{e:Z,s:Q}of d)Z.rotation.z=Q*(.095+.167*bi(F)+(R?.129+.097*pt(_*12):0)),Z.rotation.x=g*.462+.15*F-y;for(let{leg:Z,paw:Q,sign:j,fore:le}of x){let Me=g*qh(0,Cn(v)*j);Z.rotation.x=-j*F*(C?.774:.495)-Me*.386+p*(le?.35:-1.14),Q.rotation.x=Me*.654+(le?0:1.62*p),Z.position.y=.012+(le?0:.055*p)+Me*.057-(1-Me)*.037*bi(F)}})}import{orderFor as E_}from"./math-rules.mjs";function wd(i=2,e=1,t=2){let{groups:n,each:s}=E_("cookie",{grade:i,seed:e,level:t}),r=Math.min(i<2?2:4,n),o=Math.min(4,s);return{plates:r,size:o,total:r*o}}function Td(i,e){return Array.isArray(i)&&i.length===e.plates&&i.every(t=>Number.isInteger(t)&&t>0&&t===e.size)&&i.reduce((t,n)=>t+n,0)===e.total}function Zh(i,e,t,n=-1){if(!Number.isInteger(t)||t<0||t>=i.plates||n===t||n>=i.plates||!Number.isInteger(n)||n<-1||e.length!==i.plates||e.some(r=>!Number.isInteger(r)||r<0||r>i.size)||e[t]===i.size||e.reduce((r,o)=>r+o,0)>i.total||n>=0&&e[n]===0)return e;let s=e.slice();return n>=0&&s[n]--,s[t]++,s}function Ed(i,e){let t=Math.min(7,Math.max(0,i));return{root:e&&t>=2,stem:e?Math.max(0,(t-3)/4):0,leaves:e&&t>=5?t>=7?4:2:0}}var sa=["On festival day, Hana hung a golden pinwheel above the bridge. \u201COur paper sun will welcome everyone!\u201D she said.","A gust of wind tugged it free. The sun tumbled away. Hana searched the bridge, but she saw only one shiny scrap.","Her puppy Moss sniffed the scrap. It smelled of honey from the bakery. Hana had made the pinwheel there that morning.","Moss dashed toward the trees. Hana spotted a glimmer, a tiny flash of gold, between the green branches.","The pinwheel was caught in a low branch. Hana gently lifted it out. This time she tied its stick to the rail with a sturdy red bow.","The pinwheel spun in the breeze. As the first guests crossed the bridge, Hana gave Moss a special dog biscuit. They had saved the festival sun together."],$s=[{topic:"main idea",ask:"What was the story mostly about?",choices:["Building a bridge","Finding a lost decoration","Making honey"],answer:1,hint:"Think about what Hana wanted to bring back."},{topic:"cause and effect",ask:"Why did the pinwheel tumble away?",choices:["A gust blew it free","Moss grabbed it","Hana dropped it"],answer:0,hint:"Remember what happened just after Hana hung it up."},{topic:"vocabulary",ask:"What did Hana see when she noticed a glimmer?",choices:["A big shadow","A noisy branch","A tiny flash of light"],answer:2,hint:"What could sunlight do to golden paper?"},{topic:"sequence",ask:"What happened just after Moss sniffed the scrap?",choices:["Guests arrived","He ran to the trees","Hana made a sun"],answer:1,hint:"Where did Hana look next?"},{topic:"inference",ask:"Why did Hana use a sturdy bow?",choices:["To keep the sun in place","To feed Moss","To hide the bridge"],answer:0,hint:"What could happen if the wind came back?"}];function Ad(i,e){let t=new Lt,n=e.state,s=new Map,r=new Map,o=new Map,a=()=>{},l=()=>{},c=()=>{},h=null,u=null,f="",d="",x=null,v=!1,g=!1,p=0,y=null,_=(I,Y)=>{let te=p;return{label:I,run:()=>{!v&&p===te&&Y()}}},m=(I,Y,te,K,z)=>{let ae=new Lt;return ae.position.set(Y,te,K),I.add(ae),z&&(ae.name=z,ae.userData.action=z,o.set(z,ae)),ae};function w(I,Y,te,K,z,ae,$,ue,Ee){if(s.has(te)||s.set(te,new Pt({color:te,roughness:.65})),!r.has(Y)){let E=Y==="ball"?new cn(1,14,10):Y==="box"?new _s(1,1,1,1,.085):Y==="ring"?new xn(1,.051,6,36):new Vt(1,+Y,1,28);r.set(Y,E)}let fe=new _t(r.get(Y),s.get(te));return fe.position.set(K,z,ae),fe.scale.set($,ue,Ee),fe.receiveShadow=!0,I.add(fe),fe}let M=(I,Y,te,K,z,ae,$,ue)=>w(I,"box",Y,te,K,z,ae,$,ue),R=(I,Y,te,K,z,ae,$=ae,ue=ae)=>w(I,"ball",Y,te,K,z,ae,$,ue),C=(I,Y,te,K,z,ae,$,ue=1)=>w(I,ue,Y,te,K,z,ae,$,ae),b=(I,Y,te,K,z,ae)=>{let $=w(I,"ring",Y,te,K,z,ae,ae,ae);return $.rotation.x=Math.PI/2,$};function S(I,Y,te,K,z,ae,$,ue,Ee){let fe=new W(ae-te,$-K,ue-z),E=C(I,Y,(te+ae)/2,(K+$)/2,(z+ue)/2,Ee,fe.length());return E.quaternion.setFromUnitVectors(new W(0,1,0),fe.normalize()),E}let N=3642533,F=16773322,Z=14241081,Q=16759092,j=6960421,le=7322178,Me=()=>e.save();function G(I,Y,te=[],K="",z=Y){f=z,d=K||z,e.ui(I,Y,te),z&&e.say(z)}function xe(){p++,u=h=x=null,a=l=()=>{},o.clear(),t.clear(),g=!1,c(),Me()}function Le(I){v||(v=!0,n.done=!0,e.complete(I),e.say(I))}function _e(I,Y,te,K,z,ae,$){g=!0;let ue=te.map((Ee,fe)=>_(String(Ee),()=>{let E=fe===K;e.attempt(E,ae),E?(e.sound("collect"),$()):(e.sound("retry"),G(I,Y+" "+z,ue,z,z),f=Y)}));G(I,Y,ue,z)}function Pe(I,Y,te=.028){let K=o.get(I);K&&(h=b(K,16768624,0,te,0,Y),h.material.emissive.setHex(11830044))}function Oe(I,Y,te,K,z=.125){let ae="cookie"+z;if(r.has(ae))return w(I,ae,"chipFinish",Y,te,K,1,1,1);let $=new Lt;C($,12151341,0,.024,0,z,.044),C($,16235360,0,.052,0,z*.93,.037,1.07);for(let Ee=0;Ee<6;Ee++){let fe=Ee*2.4,E=z*(Ee===5?.12:.61);R($,Ee%3?5779236:8141348,Math.cos(fe)*E,.071,Math.sin(fe)*E,z*.14,.011,z*.15)}let ue=$.children.map(Ee=>{Ee.updateMatrix();let fe=Ee.geometry.clone().applyMatrix4(Ee.matrix),E=fe.attributes.position.count,T=new kt(new Float32Array(E*3),3),q=Ee.material.color;for(let de=0;de<E;de++)T.setXYZ(de,q.r,q.g,q.b);return fe.setAttribute("color",T),fe});r.set(ae,gs(ue));for(let Ee of ue)Ee.dispose();return s.has("chipFinish")||s.set("chipFinish",new Pt({vertexColors:!0,roughness:.82})),w(I,ae,"chipFinish",Y,te,K,1,1,1)}function be(){n.order??=wd(e.grade||2,Math.floor(Math.random()*1e4),e.level);let{plates:I,size:Y,total:te}=n.order;n.counts??=Array(I).fill(0),n.stage??=0;let K=n.counts.reduce(($,ue)=>$+ue,0),z=$=>($-(I-1)/2)*.92;if(n.stage===0){let $=m(t,.67,0,.05,"bowl");C($,N,0,.245,0,.62,.49,.5),b($,F,0,.468,0,.624),C($,16771248,0,.475,0,.58,.037),b($,2125959,0,.17,0,.421);let ue=m($,0,.44,0);S(ue,j,.12,0,0,.64,.57,-.2,.043),R(ue,12613950,.12,.017,0,.096,.055,.147);let Ee=m(t,-.83,0,.08,"chips");C(Ee,Z,0,.156,0,.395,.31,.73),b(Ee,F,0,.31,0,.395);for(let fe=0;fe<26;fe++){let E=fe*2.4,T=.061*Math.sqrt(fe);C(Ee,fe%2?5582883:7486759,T*Math.cos(E),.421-.22*T,T*Math.sin(E),.015,.115,4.4)}Pe("chips",.421),G("Chocolate chip day","Drag the chips into the big mixing bowl.",[],"Tap the red cup, then the blue bowl."),l=fe=>{fe==="chips"?(u="chips",Ee.position.y=.14,G("Ready to bake","Tap the big blue bowl to add your chips.")):fe==="bowl"&&u==="chips"&&(e.sound("cook"),n.stage=1,xe())};return}let ae=m(t,0,0,-.61,"cookie");M(ae,5465980,0,.052,0,2.96,.104,.92),M(ae,16772552,0,.109,0,2.78,.028,.806);for(let $ of[-1,1])M(ae,3753809,$*1.512,.101,0,.18,.063,.52);for(let $=0;$<te-K;$++){let ue=Math.ceil(te/2);Oe(ae,($%ue-(ue-1)/2)*Math.min(.48,2.57/ue),.121,Math.floor($/ue)*.344-.173,.147)}for(let $=0;$<I;$++){let ue=m(t,z($),0,.555,"plate:"+$);C(ue,F,0,.05,0,.427,.091,.82),b(ue,N,0,.094,0,.409),b(ue,16104524,0,.096,0,.365);for(let Ee=0;Ee<n.counts[$];Ee++){let fe=Oe(ue,(Ee%2-.5)*.3,.1,(Math.floor(Ee/2)-.5)*.302,.136);if($===y&&Ee===n.counts[$]-1){let E=0;a=(T,q)=>{E=Math.min(1,E+q*3.8),fe.position.y=.1+Math.sin(E*Math.PI)*.19,fe.rotation.y=.4*(1-E)}}}}if(n.stage===1){let $="Share "+te+" cookies equally on "+I+" plates. "+(te-K)+" left.",ue="Drag from the tray to a plate, or tap the tray and then the plate. Give each plate one at a time.",Ee=K?[_("Start over",()=>{n.counts.fill(0),xe()})]:[];G("Festival bakery",$+(K?"":" Drag one to a plate."),Ee,ue,K?"":$+" "+ue),f=$,l=fe=>{if(fe==="cookie"){u=fe,ae.position.y=.105,e.sound("collect"),e.ui("Cookie picked up","Tap a plate to share one cookie.",Ee);return}if(!fe?.startsWith("plate:"))return;let E=Number(fe.split(":")[1]);if(!u){if(n.counts[E]===0){G("Pick up a cookie","Tap the tray first, then tap a plate.",Ee,ue);return}u=fe,o.get(fe).position.y=.086,e.ui("Move a cookie","Choose a different plate.",Ee);return}let T=Zh(n.order,n.counts,E,u==="cookie"?-1:Number(u.split(":")[1]));if(T===n.counts){e.sound("retry"),u=null,ae.position.y=0,e.ui("Check your groups","Try a plate with fewer cookies.",Ee);for(let q=0;q<I;q++)o.get("plate:"+q).position.y=0;return}n.counts=T,y=E,e.sound("pizza-place"),Td(T,n.order)&&(n.stage=2),xe(),y=null}}else{let $=n.stage===3,ue=$?Y:te,Ee=(te+Y+($?1:0))%3,fe=[ue-1,ue+1];fe.splice(Ee,0,ue),_e($?"Equal sharing":"Equal groups",$?te+" cookies shared equally among "+I+" friends. How many each?":I+" plates with "+Y+" cookies on each. How many cookies altogether?",fe,Ee,$?"Count just one plate.":"Count all the cookies on the plates.",$?"division":"multiplication",()=>{$?Le(I+" \xD7 "+Y+" = "+te+" cookies. "+te+" \xF7 "+I+" = "+Y+" each!"):(n.stage=3,xe())})}}function Ie(){n.stage??=0,n.beans??=[!1,!1],n.day??=0;let I=n.day,Y=null;for(let K=0;K<2;K++){let z=m(t,K===0?-.795:.795,0,-.35,"pot:"+K),ae=I&&K===0?5256486:10973253;C(z,K===0?N:Z,0,.25,0,.44,.494,.71),C(z,K===0?1533302:11878957,0,.453,0,.475,.119),b(z,F,0,.509,0,.457),C(z,ae,0,.518,0,.421,.056);for(let fe=0;fe<18;fe++){let E=fe*2.4,T=.384*Math.sqrt((fe+1)/18);R(z,fe%3?ae:9593666,T*Math.cos(E),.545,T*Math.sin(E),.035,.018,.029)}n.beans[K]&&(R(z,15778432,0,.559,0,.143,.072,.093),R(z,10247210,0,.62,.023,.064,.014,.025));let{stem:$,root:ue,leaves:Ee}=Ed(I,K===0);if(ue&&S(z,F,.039,.6,.021,.147,.552,.096,.022),$>0){Y=m(z,0,.55,0);let fe=.86*$;C(Y,4298306,0,fe/2,0,.027,fe,1.5);for(let E=0;E<Ee;E++){let T=m(Y,0,fe*(E<2?.54:.89),0);T.rotation.y=E*Math.PI+(E<2?.14:1.01);let q=R(T,E%2?le:6136123,.198,.096,0,.244,.055,.122);q.rotation.z=.43,S(T,11065436,.02,.06,0,.385,.211,0,.012)}R(Y,10406728,0,fe,.005,.057,.113,.052),Y.scale.setScalar(.55)}}if(n.stage===0){let K=m(t,0,0,.706,"seed");M(K,15251295,0,.056,0,.96,.104,.551),M(K,F,0,.116,0,.842,.018,.457),n.beans.forEach((z,ae)=>{z||(R(K,12083757,(ae-.5)*.416,.226,0,.169,.091,.118),R(K,15845002,(ae-.5)*.416,.304,.01,.069,.024,.04))}),G("Bean lab \xB7 Simulation","Plant a bean in each pot. Both get the same soil, warmth, air and light.",[],"Tap the seed packet, then a pot. Repeat for the other pot."),l=z=>{if(z==="seed"&&(u=z,K.position.y=.104,e.sound("collect"),e.ui("Plant a seed","Tap an empty pot.",[])),z?.startsWith("pot:")&&u==="seed"){let ae=+z.slice(-1);if(n.beans[ae]){e.ui("One in each","Try the empty pot.",[]);return}n.beans[ae]=!0,e.sound("build"),n.beans.every(Boolean)&&(n.stage=1),xe()}}}else if(n.stage===1)G("Predict","We will water only the blue pot. Which bean do you think will sprout first?",["Blue","Red","Same time"].map((K,z)=>_(K,()=>{n.prediction=z,n.stage=2,xe()})),"A prediction is a careful guess. We will test it.");else if(n.stage===2){let K=m(t,0,0,.615,"water");C(K,5552326,0,.212,0,.274,.421),b(K,2653840,0,.413,0,.274),C(K,2325403,0,.424,0,.21,.015),S(K,4562864,-.219,.16,0,-.57,.499,0,.056),R(K,16037693,-.585,.51,0,.106,.083,.097);let z=b(K,4234156,.283,.243,0,.171);z.scale.z*=3,z.rotation.x=0,Pe("water",.31),G("Test your prediction","Drag the can to the blue pot. Leave the red pot dry.",[],"Tap the watering can, then the pot on the left."),l=ae=>{ae==="water"&&(u=ae,K.position.y=.125,e.ui("Watering can","Choose the blue pot.",[])),ae==="pot:0"&&u==="water"?(e.sound("water"),n.stage=3,n.day=1,xe()):ae==="pot:1"&&G("Keep one pot dry","Leave red dry so we can compare the two seeds.")}}else if(n.stage===3){let K={1:"The bean in moist soil starts taking in water.",2:"A tiny root breaks through the seed coat in the blue pot.",4:"Now a green shoot rises above the soil.",5:"The new leaves open toward the light.",7:"One seedling has leaves. The other bean is still dry."},z=[1,2,4,5,7],ae=z[z.indexOf(I)+1];G("Simulated day "+I,K[I],[_(ae?"Day "+ae:"Compare",()=>{e.sound("experiment"),ae?n.day=ae:n.stage=4,xe()})],"Only the blue pot gets water. Watch both pots as days pass.")}else n.stage===4?_e("Observe","Which bean sprouted in our model?",["Blue","Red","Both"],0,"Look for the pot with a green stem.","observation",()=>{n.stage=5,xe()}):_e("Explain","What did we change that helped the blue seed sprout?",["More light","More heat","Added water"],2,"We gave both pots the same warmth, air and light.","germination",()=>Le((n.prediction===0?"Your prediction matched! ":"We learned from the test! ")+"Beans need moisture, air and suitable warmth to sprout."));let te=0;a=(K,z)=>{te+=z,Y&&Y.scale.setScalar(.55+.45*Math.min(1,te*1.7))}}function oe(){n.page??=0,n.check??=0,n.clue??=!1;let I=n.page,Y=m(t,0,.056,.031);for(let E of[-1,1]){let T=m(Y,E*.845,0,0);T.rotation.z=E*.045,M(T,8664641,0,0,0,1.704,.123,2.024);for(let q=0;q<3;q++)M(T,q===1?16109454:F,0,.081+.039*q,0,1.612,.048,1.929);M(T,8961115,0,.184,0,1.504,.033,1.8);for(let q of[-.923,.923])M(T,Q,0,.175,q,1.543,.025,.019)}M(Y,3514296,0,.193,0,.79,.04,1.831);for(let E=0;E<8;E++)M(Y,9888739,Math.sin(E*5)*.17,.222,E*.217-.744,.174,.012,.023);let te=m(Y,0,.29,-.078);for(let E=-5;E<=5;E++)M(te,E%2?12347449:14520135,E*.132,.053-E*E*.002,0,.122,.072,.57);for(let E of[-1,1]){for(let T of[-1,0,1])C(te,j,T*.62,.097,E*.257,.034,.31);M(te,9848615,0,.211,E*.257,1.38,.05,.053)}let K=m(Y,1.07,.211,-.47,"tree");C(K,j,0,.284,0,.084,.535,1.3);for(let E=0;E<4;E++)R(K,[4358735,5806143,6993733,10275906][E],E===3?0:Math.sin(E*2.1)*.216,E===3?.95:.634,Math.cos(E*2.1)*.118,.315,.367,.281);let z=m(Y,-1.123,.224,-.57);M(z,16770988,0,.216,0,.581,.492,.483),r.has("roof")||r.set("roof",new Xi(1,1,4));let ae=w(z,"roof",Z,0,.626,0,.481,.35,.48);ae.rotation.y=Math.PI/4,M(z,j,-.11,.162,.249,.16,.32,.051),M(z,N,.14,.274,.248,.144,.145,.054);for(let E=0;E<5;E++)M(z,E%2?F:Z,(E-2)*.125,.419,.312,.13,.051,.21).rotation.x=.3;for(let E=0;E<8;E++){let T=(E%2?1:-1)*(1.315+.041*(E%4)),q=.038+.207*Math.floor(E/2),de=m(Y,T,.24,q);for(let Te=0;Te<4;Te++){let me=Te*Math.PI/2+E*1.84;R(de,E%3?16742274:F,.048*Math.cos(me),.044,.046*Math.sin(me),.037,.028,.039)}R(de,Q,0,.075,0,.034)}let $=m(Y,I<3?-.89:.93,.25,.47,"moss");R($,12747837,0,.15,-.081,.158,.154,.256),R($,15773268,0,.362,.065,.183,.169,.156);for(let E of[-1,1])R($,j,E*.165,.323,.067,.065,.129,.077),R($,2235168,E*.074,.392,.207,.027,.034,.027),R($,F,E*.092,.055,.039,.061,.062,.083);R($,F,0,.319,.182,.084,.07,.091),R($,2694681,0,.346,.261,.041,.032,.03);let ue=m(Y,I<1||I>3?-.19:.88,I<1||I>3?.474:.593,I<1||I>3?-.337:-.116,"sun");S(ue,j,0,0,0,0,.717,0,.024);let Ee=m(ue,0,.626,.06);for(let E=0;E<8;E++){let T=m(Ee,0,0,0);T.rotation.z=E*Math.PI/4;let q=R(T,E%2?16761632:16768860,.017,.159,0,.067,.157,.042);q.rotation.z=.204}if(R(Ee,Z,0,0,.061,.077,.077,.041),I>3)for(let E of[-1,1])R(ue,Z,.057*E,.046,.044,.084,.051,.044).rotation.z=E*.341;if(ue.visible=I!==1&&I!==2,I===1){let E=m(Y,-.496,.255,.573,"scrap");M(E,Q,0,.05,0,.216,.051,.16).rotation.y=-.38,Pe("scrap",.212)}a=E=>{Ee.rotation.z=I===3?.12*Math.sin(E):E*1.65,$.rotation.z=Math.sin(E*2.2)*.068};let fe=()=>{e.sound("tap"),n.page++,xe()};if(I<sa.length){let E=I===1?"scrap":I===3?"sun":"",T=I===1?"Pick up the scrap":I===3?"Free the sun":"";E&&(l=q=>{q===E||I===3&&q==="tree"?(n.clue=!0,fe()):e.say(I===1?"Look beside the river, near Moss.":"Look for gold among the green leaves.")}),G("The Lost Sun \xB7 "+(I+1)+" / 6",sa[I],[...I?[_("Back",()=>{n.page--,xe()})]:[],_(E?T:I===5?"Story time quiz":"Next",E?()=>l(E):fe)],E?I===1?"Tap the little golden scrap below the bridge.":"Tap the sun in the tree on the right.":"Turn the page to see what happens next.")}else{let E=$s[n.check]||$s[0];_e("Story clues \xB7 "+(n.check+1)+" / "+$s.length,E.ask,E.choices,E.answer,E.hint,E.topic,()=>{n.check===$s.length-1?Le("You helped Hana and Moss find the festival sun!"):(n.check++,xe())})}}function se(){n.size??=e.grade===1?2:e.grade>=3?4:3;let I=3*n.size;n.counts??=[0,0,0];let Y=I-n.counts.reduce(($,ue)=>$+ue,0),te=[];for(let $=0;$<3;$++){let ue=m(t,($-1)*1.13,0,-.41,"bird:"+$);C(ue,9886970,0,.068,0,.51,.134),C(ue,16187388,0,.139,0,.475,.052);let Ee=m(ue,0,.16,0);te.push(Ee);let fe=2109522;R(Ee,fe,0,.46,0,.323,.45,.302),R(Ee,F,0,.432,.16,.267,.362,.173),R(Ee,fe,0,.886,0,.36,.336,.329);for(let E of[-1,1])R(Ee,F,E*.117,.888,.195,.192,.221,.137),R(Ee,fe,E*.127,.94,.323,.047,.06,.025),R(Ee,16777215,E*.122,.966,.349,.015),R(Ee,16750358,E*.15,.065,.111,.134,.071,.22),R(Ee,fe,E*.329,.474,0,.093,.28,.111,E*.4);R(Ee,16753193,0,.806,.332,.104,.053,.102);for(let E=0;E<n.counts[$];E++)R(ue,Q,(E-(n.counts[$]-1)*.5)*.124,.201,.379,.058)}if(a=$=>te.forEach((ue,Ee)=>{ue.rotation.z=Math.sin($*2.9+Ee*1.25)*.074}),!Y){_e("Penguin lunch",I+" fish shared equally among 3 penguins. How many did each eat?",[n.size+1,n.size,n.size-1],1,"Count the gold markers on one ice floe.","division",()=>Le(I+" \xF7 3 = "+n.size+" fish each!"));return}let K=m(t,0,0,.665,"fish");R(K,4693691,0,.203,0,.39,.17,.19),R(K,12121338,0,.154,.071,.322,.114,.14),R(K,N,.357,.213,0,.16,.199,.062),R(K,1190727,-.209,.316,.113,.042),Pe("fish",.454);let z="Penguin pier",ae=[_("Start over",()=>{n.counts=[0,0,0],xe()})];G(z,"Share "+I+" fish equally. "+Y+" left. Drag a fish to a penguin.",ae,"Tap the fish, then a penguin. Feed each one in turn."),l=$=>{if($==="fish"){u=$,K.position.y=.25,e.ui(z,"Tap a hungry penguin.",ae);return}if(!$?.startsWith("bird:")||u!=="fish")return;let ue=Zh({plates:3,size:n.size,total:I},n.counts,+$.slice(5));if(ue===n.counts){e.ui(z,"This one is full. Try a different penguin.",ae);return}n.counts=ue,e.sound("collect"),xe()}}function ve(){n.price??=e.grade===1?7:e.grade>=3?26:16,n.paid??=[];let I=n.paid.reduce((z,ae)=>z+ae,0),Y=m(t,0,0,-.47,"till");M(Y,N,0,.119,0,1.66,.238,.91),M(Y,2311267,0,.25,0,1.54,.048,.77);for(let z=0;z<n.paid.length;z++)C(Y,Q,(z%5-2)*.275,.294+.037*Math.floor(z/5),0,.129,.045);let te=m(t,-1.37,0,-.43);R(te,Z,0,.379,0,.371),b(te,F,0,.379,0,.372).rotation.z=.5;let K=[_("Undo",()=>{n.paid.pop(),xe()})];if(I===n.price){let z=(n.price===7?10:n.price>25?30:20)-I;_e("Count the change","The ball costs "+I+"\xA2. If you give "+(I+z)+"\xA2, what change do you get?",[z,z+2,z+1],0,"Count up from the price to the amount you gave.","change",()=>Le(I+z+"\xA2 minus "+I+"\xA2 leaves "+z+"\xA2. Good shopping!"));return}for(let[z,ae]of[1,5,10].entries()){let $=m(t,(z-1)*1.04,0,.6,"coin:"+ae),ue=[13266490,11188932,14738674][z];for(let fe=0;fe<3;fe++)C($,ue,0,.055+.072*fe,0,.34,.07);b($,F,0,.24,0,.31);let Ee=String(ae);for(let fe=0;fe<Ee.length;fe++){let E=ae===1?-.063:ae===10?fe===0?-.204:.087:0;for(let T of{1:[2,5],5:[0,1,3,5,6],0:[0,1,2,4,5,6]}[Ee[fe]]){let q=T%3===0;M($,3158855,E+(q?0:T===2||T===5?.063:-.063),.25,q?(T/3-1)*.131:T<3?-.065:.065,q?.15:.03,.019,q?.03:.15)}}}G("Pawprint market","Ball price "+n.price+"\xA2. Paid "+I+"\xA2. Drag coins to the blue tray.",K,"Use 1\xA2, 5\xA2 and 10\xA2 coins. Tap a coin and then the tray."),l=z=>{if(z?.startsWith("coin:")){for(let[ae,$]of o)ae.startsWith("coin:")&&($.position.y=ae===z?.159:0);u=z,e.ui("Coin picked up","Tap the tray to pay "+z.slice(5)+"\xA2.",K)}else if(z==="till"&&u){let ae=+u.slice(5);if(I+ae>n.price){e.ui("Try a smaller coin","You need "+(n.price-I)+"\xA2 more.",K);return}n.paid.push(ae),e.sound("collect"),xe()}}}if(c={bakery:be,greenhouse:Ie,library:oe,market:ve,pier:se}[i],!c)throw new Error("Unknown tabletop activity");xe();function Ve(I){return!g&&(i==="market"&&I?.startsWith("coin:")||i==="pier"&&I==="fish"||i==="bakery"&&(I==="chips"||I==="cookie"||I?.startsWith("plate:")&&n.counts[+I.slice(-1)]>0)||i==="greenhouse"&&(I==="seed"||I==="water"))}function Ue(){x&&(x.single?t.remove(x.o):x.o.position.copy(x.home),x=null)}function je(I,Y){if(!(v||!Y||!Ve(I)||!o.has(I))){if(!x){let te=i==="bakery"&&n.stage===1,K=te?Oe(t,0,0,0,.152):o.get(I);K.userData.action=I,x={o:K,key:I,single:te,home:K.position.clone()}}x.o.position.set(Br.clamp(Y.x,-1.75,1.75),.27,Br.clamp(Y.z,-.94,.94))}}function tt(I,Y,te){if(Ue(),v||!Ve(I))return;let K=Array.from(o.keys()).filter(z=>z!==I&&(z==="till"||z.startsWith("bird:")||z==="bowl"||z.startsWith("plate:")||z.startsWith("pot:")));if(!K.includes(Y)&&te){let z=.69;Y=null;for(let ae of K){let $=o.get(ae).position,ue=Math.hypot($.x-te.x,$.z-te.z);ue<z&&(Y=ae,z=ue)}}K.includes(Y)&&(u=I,l(Y))}return{root:t,tap:I=>{Ue(),!v&&!g&&l(I)},drag:je,drop:tt,cancel:Ue,tick(I,Y){a(I,Y),h&&(h.material.emissiveIntensity=1+.31*Math.sin(4*I))},hint(){return e.say(d),d},repeat(){f&&e.say(f)},dispose(){for(let I of r.values())I.dispose();for(let I of s.values())I.dispose();t.clear()}}}var A_=["Cottage","Flower bed","Apple tree","Bakery","Path","Pine","Fence","Birdbath"],R_=["Sofa","Bed","Plant","Bookcase","Desk","Chair","Puppy bed","Lamp"];function Cd(i){return i?{key:"roomPieces",kinds:R_,rows:2,x:0,z:-1.5,y:.91,width:.77}:{key:"villagePieces",kinds:A_,rows:3,x:-12,z:9.5,y:.02,width:2.1}}function uc(i,e){if(!i||!Number.isFinite(i.x)||!Number.isFinite(i.z))return-1;let t=Math.floor(2+(i.x-e.x)/e.width),n=Math.floor(e.rows*.5+(i.z-e.z)/e.width);return t<0||n<0||t>=4||n>=e.rows?-1:t+n*4}function Id(i,e){return new W(i.x+(e%4-1.5)*i.width,i.y,i.z+(Math.floor(e/4)-(i.rows-1)*.5)*i.width)}function Pd(i,e){let t=new Set;return(Array.isArray(i[e.key])?i[e.key]:[]).filter(n=>!n||!Number.isInteger(n.slot)||n.slot<0||n.slot>=4*e.rows||!e.kinds.includes(n.kind)||t.has(n.slot)?!1:(t.add(n.slot),!0)).map(n=>({kind:n.kind,slot:n.slot,turn:(n.turn|0)&3}))}var vs=11298629,Ks=6831146,Ms=16235074,Sn=16772549,ra=4353176,Zr=8764485,fc=5614983,Jh=2390867,bs=14699840,Rd=16751731,js=14981708,$h=16745112,Ss=2653576,oa=Math.PI;function Kh(i,e,t=0,n=!1){let s=new Lt,r=new Map,o=new dn,a=new dn,l;function c(g,p,y,_,m,w,M,R,C=0){o.position.set(y,_,m),o.scale.set(w,M,R),o.rotation.set(0,0,C),o.updateMatrix(),r.has(g)||r.set(g,[]),r.get(g).push([new wt().multiplyMatrices(a.matrix,o.matrix),p,l])}let h=(...g)=>c("box",...g),u=(g,p,y,_,m,w=m,M=m)=>c("egg",g,p,y,_,m,w,M),f=(g,p,y,_,m,w)=>c("can",g,p,y,_,m,w,m),d=(g,p,y,_,m,w)=>c("cone",g,p,y,_,m,w,m);function x(g,p=.304,y=.212){for(let _ of[-p,p])for(let m of[-y,y])h(Ks,_,g*.5,m,.057,g,.057)}for(let g of e){l=g.slot,a.position.copy(Id(i,g.slot)),a.position.y+=i.width*(t?.105:.029),a.rotation.y=(g.turn&3)*oa/2,a.scale.setScalar(i.width),a.updateMatrix();let p=g.kind==="Bakery";switch(!t&&g.kind!=="Path"&&c("shade",16777215,0,.002,0,.49,1,.47),g.kind){case"Bakery":case"Cottage":h(p?16762477:Sn,0,.243,0,.578,.486,.572),h(14724470,0,.043,0,.614,.085,.598);for(let y of[-1,1]){h(Ks,y*.275,.249,.289,.031,.498,.027),h(Ss,y*.178,.242,.296,.122,.155,.018),h(Ms,y*.178,.24,.309,.089,.122,.015),h(Sn,y*.178,.24,.32,.012,.129,.018),h(Zr,y*.178,.15,.322,.132,.057,.064),y===1&&c("roof",p?bs:ra,0,.484,0,.584,.273,.57),h(p?bs:ra,y*.17,.607,0,.472,.062,.716,-y*.747),h(p?Rd:Ss,y*.17,.607,.358,.469,.059,.032,-y*.747);for(let _=1;_<5;_++){let m=_*.074;h(p?13385273:3629199,y*m,.807-m*.925,0,.015,.014,.717,-y*.747)}}if(h(Ks,0,.162,.297,.145,.305,.021),u(Ms,.04,.15,.317,.017),h(13072712,-.193,.66,-.125,.096,.27,.107),h(Sn,-.193,.791,-.125,.13,.046,.15),h(Sn,0,.784,0,.045,.043,.729),p)for(let y=-4;y<=4;y++)h(y%2?Sn:bs,y*.062,.387,.365,.062,.028,.151);break;case"Flower bed":h(vs,0,.047,0,.761,.095,.624),h(Ks,0,.102,0,.695,.022,.554);for(let y=0;y<4;y++)for(let _=0;_<3;_++){let m=(y-1.5)*.166,w=(_-1)*.172,M=.257+.031*((y+_)%3);f(Jh,m,.181,w,.013,.167),u(Zr,m+.032,.189,w,.056,.034,.034),u([$h,Ms,bs,Sn][(y+2*_)%4],m,M,w,.072),u(Sn,m,M+.059,w,.029)}break;case"Apple tree":f(Ks,0,.239,0,.059,.478),u(Zr,0,.635,0,.283,.306,.275);for(let y=0;y<7;y++){let _=2*y*oa/7;u(y%2?7776827:Zr,.178*Math.sin(_),.496,.179*Math.cos(_),.167,.195,.162),u(bs,.329*Math.sin(_),.496+y%3*.045,.329*Math.cos(_),.048)}break;case"Pine":for(let y of[-1,1]){f(Ks,y*.18,.136,y*.13,.054,.271);for(let _=0;_<3;_++)d(_===2?8371820:_===1?fc:Jh,y*.18,.361+_*.182+y*.056,y*.13,.261-_*.043,.406)}break;case"Path":for(let y=0;y<3;y++)for(let _=0;_<4;_++)h([13674630,14993061,13473654][(y+_)%3],(y-1)*.204,.02,(_-1.5)*.245,.196,.04,.237);break;case"Fence":for(let y of[-1,1])h(vs,0,.245+y*.113,0,.974,.082,.072),h(Sn,y*.412,.211,0,.118,.422,.12),d(js,y*.412,.464,0,.098,.093);for(let y=-2;y<=2;y++)h(Sn,y*.131,.201,.039,.088,.389,.055);break;case"Birdbath":f(12231306,0,.05,0,.213,.1),f(Sn,0,.22,0,.069,.277),f(13014900,0,.381,0,.311,.082),f(5689316,0,.425,0,.271,.014),u(ra,.155,.515,.196,.104,.105,.111),u(Ss,.13,.611,.236,.087),u(Ms,.095,.598,.322,.043,.027,.029),u(Ks,.161,.628,.301,.012);break;case"Sofa":x(.142),h(Ss,0,.172,0,.711,.121,.418),h(fc,0,.335,-.176,.746,.391,.118);for(let y of[-1,1])h(fc,y*.359,.267,0,.102,.245,.445),h(7458234,y*.152,.243,.018,.294,.091,.333),h(y>0?Ms:Sn,y*.161,.352,-.06,.145,.141,.086,y*.141);break;case"Bed":x(.156,.218,.358),h(vs,0,.133,0,.527,.113,.745),h(Sn,0,.229,0,.515,.129,.729),h(15697538,0,.279,.114,.53,.085,.521);for(let y of[-1,1])h(vs,0,.248,y*.389,.562,y>0?.215:.402,.061),h(Ms,0,.263,y*.414,.491,.04,.029);u(Sn,0,.321,-.224,.199,.079,.091);break;case"Plant":f(14051912,0,.117,0,.158,.234),f(js,0,.233,0,.184,.066);for(let y=-1;y<2;y++)f(Jh,y*.074,.385,y*.041,.017,.299),u(y?Zr:fc,y*.133,.529,y*.078,.12,y?.132:.257,.131),u($h,y*.133,y?.669:.781,y*.078,.059);break;case"Bookcase":h(vs,0,.372,-.083,.648,.73,.041);for(let y=0;y<4;y++)if(h(js,0,.055+y*.231,0,.686,.045,.271),y!==3)for(let _=-3;_<=3;_++){let m=.152+.039*Math.cos(_+y);h([bs,ra,Zr,Sn,Ss][(_+3+y)%5],_*.081,.077+y*.231+m*.5,.036,.075,m,.151)}for(let y of[-1,1])h(vs,.318*y,.384,0,.046,.751,.252);break;case"Desk":x(.378),h(js,0,.394,0,.761,.076,.54),h(Ss,-.153,.458,.049,.236,.052,.221),h(Sn,-.153,.483,.049,.203,.017,.188),f(bs,.245,.491,-.094,.059,.139);for(let y=-1;y<=1;y++)f([Ss,Ms,$h][y+1],.245+y*.024,.586,-.094,.011,.165);break;case"Chair":x(.279,.158,.131),h(js,0,.291,0,.421,.055,.365),h(Ss,0,.337,0,.324,.062,.297);for(let y of[-1,1])h(vs,y*.158,.491,-.15,.048,.394,.044);h(js,0,.641,-.147,.422,.153,.047);break;case"Puppy bed":u(ra,0,.101,0,.381,.127,.316),u(Sn,0,.159,0,.31,.089,.241);for(let y of[-1,1])u(bs,y*.151,.23,0,.082,.079,.081);h(Rd,0,.238,0,.284,.044,.069);break;case"Lamp":f(vs,0,.039,0,.183,.078),f(Ms,0,.357,0,.029,.661),u(Sn,0,.651,0,.204,.175,.209),d(js,0,.808,0,.242,.198);break}}if(!r.size)return s;let v=new Pt({roughness:.71,transparent:!!t,opacity:t?.63:1});for(let[g,p]of r){let y=g==="shade",_=y?new Kn(1,18).rotateX(-oa/2):g==="box"?new en:g==="can"?new Vt(1,1,1,10):g==="cone"?new Xi(1,1,9):g==="roof"?new Vt(1,1,1,3):new cn(1,8,6),m=v;if(y){let M=new Float32Array(_.attributes.position.count*4);M[3]=.44,_.setAttribute("color",new kt(M,4)),m=new ln({vertexColors:!0,transparent:!0,depthWrite:!1})}g==="roof"&&(_.rotateX(-oa/2),_.scale(1/Math.sqrt(3),2/3,1),_.translate(0,1/3,0));let w=new us(_,m,p.length);w.castShadow=!n&&!t&&!y,w.receiveShadow=!y,w.userData.shade=y,p.forEach(([M,R],C)=>{w.setMatrixAt(C,M),w.setColorAt(C,new mt(t||R))}),w.userData.owners=p.map(M=>M[2]),w.userData.height=p.map(M=>M[0].elements[13]),s.add(w)}return s}function dc(i){if(!i)return;let e=new Set,t=new Set;i.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&t.add(n.geometry),n.material&&e.add(n.material)}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.removeFromParent(),i.clear()}function pc(i,e=!1){let t=Cd(e),n=Kh(t,Pd(i,t));return n.position.y=-t.width*.029,n.userData.action=e?"play:home":"build",n}function Dd(i){let e=Cd(i.home),t=new Lt,n=i.state,s=[],r=Pd(n,e),o=-1,a=0,l=0,c=!1,h=-1,u,f,d=-1,x=-1,v=0,g=e.width,p=new Pt({roughness:.82}),y=new us(new en(g*.968,.041*g,g*.968),p,e.rows*4);y.receiveShadow=!0,t.add(y),Array.from({length:y.count},(_e,Pe)=>Id(e,Pe)).forEach((_e,Pe)=>y.setMatrixAt(Pe,new wt().makeTranslation(_e.x,_e.y+.007*g,_e.z)));function m(_e){return r.find(Pe=>Pe.slot===_e)}function w(){for(let _e=0;_e<y.count;_e++){let Pe=(_e+Math.floor(_e/4))%2,Oe=i.home?Pe?16768690:15711891:Pe?12245639:11259512,be=_e===h?m(_e)&&d!==_e?16152939:7536614:_e===o?16761155:Oe;y.setColorAt(_e,new mt(be))}y.instanceColor.needsUpdate=!0}function M(){dc(u),u=Kh(e,r,0,!0),t.add(u),w()}function R(){dc(f),f=null,d=h=-1,c=!1,w()}function C(){i.notify("Choose a piece, then tap or drag it onto a free square.")}function b(_e,Pe,Oe=!0){s.push(r),s.length>32&&s.shift(),r=_e,o=Pe,Oe&&o>=0?(x=Pe,v=0):x=-1,n[e.key]=r,i.save(),M(),j(),i.sound("build")}function S(){R(),o>=0?o=-1:a=(a+1)%e.kinds.length,l=0,w(),j(),i.notify("Tap a free square to place your "+e.kinds[a].toLowerCase()+".")}function N(){R();let _e=m(o);_e?b(r.map(Pe=>Pe===_e?{..._e,turn:(_e.turn+1)%4}:Pe),o,!1):(l=(l+1)%4,i.sound("tap"),i.notify("Facing "+["front","right","back","left"][l]+". Tap a free square."))}function F(){if(R(),!s.length){i.notify("No changes to undo yet.");return}o=-1,x=-1,r=s.pop(),n[e.key]=r,i.save(),M(),j(),i.sound("tap")}function Z(){R(),!(o<0)&&b(r.filter(_e=>_e.slot!==o),-1)}let Q=(_e,Pe)=>({label:_e,run:Pe});function j(){let _e=[Q(o>=0?"New piece":e.kinds[a]+" \u203A",S),Q("Rotate",N),Q("Undo",F)];o>=0&&_e.push(Q("Remove",Z)),_e.push(Q("Done",()=>{R(),i.exit()})),i.buttons(_e)}function le(_e,Pe){let Oe=m(Pe),be=m(_e);if(_e<0||be){if(be&&be===Oe){o=_e,w(),j();return}i.notify(be?"That square is full. Try an empty square.":"Choose a square on the grid."),i.sound("retry");return}let Ie=Oe?{...Oe,slot:_e}:{slot:_e,kind:e.kinds[a],turn:l};b([...r.filter(oe=>oe!==Oe),Ie],_e),i.notify(Ie.kind+" "+(Oe?"moved":"placed")+"! Rotate it, move it or add another piece."),!Oe&&r.length===1&&i.complete()}function Me(_e){R();let Pe=uc(_e,e);if(Pe<0){o=-1,w(),j(),C();return}let Oe=m(Pe);if(Oe){o=o===Pe?-1:Pe,o!==-1&&(a=e.kinds.indexOf(Oe.kind),i.notify(Oe.kind+" selected. Tap a free square to move it.")),i.sound("tap"),w(),j();return}le(Pe,o)}function G(_e,Pe){if(!c){let Ie=uc(Pe||_e,e);d=m(Ie)?Ie:o,c=!0}let Oe=uc(_e,e);if(Oe===h||(h=Oe,dc(f),f=null,w(),Oe<0))return;let be=m(d)||{kind:e.kinds[a],turn:l};f=Kh(e,[{...be,slot:Oe}],m(Oe)&&Oe!==d?16740717:4058055),t.add(f)}function xe(_e){let Pe=c?d:o;R(),le(uc(_e,e),Pe)}function Le(_e){if(x<0||!(_e>0))return;v+=_e;let Pe=Math.min(1,v/.32),Oe=Math.sin(Pe*oa)*.062*g;for(let be of u.children){if(be.userData.shade)continue;let{owners:Ie,height:oe}=be.userData;for(let se=0;se<be.count;se++)Ie[se]===x&&(be.instanceMatrix.array[se*16+13]=oe[se]+Oe);be.instanceMatrix.needsUpdate=!0}Pe===1&&(x=-1)}return M(),j(),{root:t,tap:Me,drag:G,drop:xe,cancel:R,update:Le,hint:C,dispose:()=>dc(t)}}var Ld={market:"music-bakery-bounce",pier:"music-sunny-harbor",town:"music-sunny-harbor",home:"island-waltz",greenhouse:"music-meadow-parade",library:"music-lantern-library",bakery:"music-bakery-bounce"},C_=new Set("tap success collect retry build feed water brush bath fetch step door purchase cook pizza-pickup pizza-place pizza-reward experiment bird wind pet-puppy".split(" ")),I_=new Map([["Hello, explorer! I am ready to play.","sound5/greeting"],...sa.map((i,e)=>[i,"sound7/sun-"+(e+1)]),...$s.map((i,e)=>[i.ask,"sound7/ask-"+(e+1)])]),P_=i=>"./assets/"+i+".mp3",D_=i=>Math.max(-1,Math.min(1,i));function Ud(){let i,e,t,n,s,r,o,a,l,c=!1,h=!1,u="town",f=0,d=0,x=0,v=0,g=0,p=0,y=-1,_,m=window.speechSynthesis,w=new Map,M=new Set,R=new Map;function C(Ie,oe,se=.08){Ie&&Ie.gain.setTargetAtTime(oe,i.currentTime,se)}function b(Ie,oe){let se=i.createGain();return se.gain.value=oe,se.connect(Ie),se}function S(Ie,oe=0){if(!i.createStereoPanner)return Ie;let se=i.createStereoPanner();return se.pan.value=oe,se.connect(Ie),se}function N(Ie){C(t,Ie?.055:.27,Ie?.045:.23)}function F(Ie){if(Ie)try{Ie.stop()}catch{}}function Z(Ie,oe=!0){if(w.has(Ie))return w.get(Ie);let se=fetch(P_(Ie)).then(ve=>{if(!ve.ok)throw Error("Audio unavailable");return ve.arrayBuffer()}).then(ve=>i.decodeAudioData(ve)).catch(ve=>{throw w.delete(Ie),ve});return oe&&w.set(Ie,se),se}function Q(Ie,oe,se,ve=1,Ve=!1,Ue=()=>{}){let je=i.createBufferSource(),tt=b(oe,se);return je.buffer=Ie,je.loop=Ve,je.playbackRate.value=ve,je.connect(tt),je.onended=()=>{je.disconnect(),tt.disconnect(),Ue(je)},je.start(),je}function j(){let Ie=i.createBuffer(1,i.sampleRate*3,i.sampleRate),oe=Ie.getChannelData(0);for(let ve=0;ve<oe.length;ve++)oe[ve]=2*Math.random()-1;let se=(ve,Ve)=>{let Ue=i.createBiquadFilter();Ue.type="bandpass",Ue.frequency.value=Ve,Ue.Q.value=.82,Ue.connect(ve),Q(Ie,Ue,1,1,!0)};s=S(e),n=b(s,0),r=b(e,0),se(n,1180),se(r,225)}async function le(){let Ie=++d;if(F(o),o=null,!(!c||!i))try{let oe=await Z("sound5/"+Ld[u],!1);Ie===d&&c&&(o=Q(oe,t,1,1,!0))}catch{}}function Me(Ie){!Object.hasOwn(Ld,Ie)||u===Ie||(u=Ie,y=-1,G(),C(n,0),C(r,0),le())}function G(){++f,clearTimeout(_),l&&(l=null,m?.cancel()),F(a),a=null,N(!1)}function xe(Ie,oe=0){if(!c||!i||document.hidden||!C_.has(Ie))return;let se=i.currentTime;if(se-(R.get(Ie)??-5)<(Ie==="step"?.21:.075))return;R.set(Ie,se);let ve=x;Z("sound5/"+Ie).then(Ve=>{if(ve!==x||document.hidden||i.currentTime-se>1.3)return;if(M.size>=6){let I=M.values().next().value;M.delete(I),F(I)}let Ue={step:.21,brush:.39,bird:.16,water:.32,"pet-puppy":.5}[Ie]??.68,je=(Ie==="step"?u==="town"?1.06:.8:1)*(.96+Math.random()*.08),tt=oe?S(e,oe):e;M.add(Q(Ve,tt,Ue,je,!1,I=>{M.delete(I),tt!==e&&tt.disconnect()}))}).catch(()=>{})}function Le(Ie,oe="guide"){if(!c||document.hidden||!Ie)return;G();let se=f,ve=()=>{se===f&&(clearTimeout(_),a=l=null,N(!1))},Ve=I_.get(Ie),Ue=()=>{if(se===f){if(!Ve||!i){ve();return}Z(Ve,!1).then(tt=>{se===f&&(a=Q(tt,e,.98,1,!1,ve))}).catch(ve)}};N(!0),_=setTimeout(()=>{se===f&&G()},Math.max(12e3,Ie.length*160));let je=Array.from(m?.getVoices?.()||[]).filter(tt=>tt.localService&&/^en([-_]|$)/i.test(tt.lang));if(!je.length||!window.SpeechSynthesisUtterance){Ue();return}try{let tt=new SpeechSynthesisUtterance(String(Ie).replaceAll("\xD7"," times ").replaceAll("\xF7"," divided by ").replaceAll("="," equals ")),I=Ve||u==="library"?0:u==="bakery"?1:u==="greenhouse"?2:0;tt.voice=je[I%je.length],tt.lang=tt.voice.lang,tt.pitch=oe==="pet"?1.2:u==="bakery"?.94:u==="greenhouse"?1.08:1,tt.rate=.91,tt.volume=.88,tt.onend=ve,tt.onerror=Ue,l=tt,m.speak(tt)}catch{Ue()}}function _e(Ie){if(h)return;if(!Ie){c=!1,G(),++x,M.forEach(F),M.clear(),C(e,0),i?.suspend().catch(()=>{});return}let oe=c;c=!0;try{if(!i){let se=window.AudioContext||window.webkitAudioContext;if(!se)return;i=new se,e=b(i.destination,.76),t=b(e,.27),j()}i.resume().catch(()=>{}),C(e,.76),!oe&&!o&&le()}catch{}}function Pe(Ie,oe){if(!c||!i||document.hidden)return;let se=i.currentTime;if(oe&&se>=v&&(v=se+.39,xe("step")),u!=="town")return;let ve=Math.hypot(Ie.x,Ie.z),Ve=1/(1+ve*ve*.086);Math.abs(Ve-y)>.005&&(C(n,Ve*.135),C(r,.044),y=Ve),s.pan&&se>=p&&(p=se+.1,s.pan.setTargetAtTime(D_(-Ie.x/5)*.67,se,.1)),se>=g&&(g=se+6+Math.random()*9,xe("bird",Math.random()*1.5-.75))}function Oe(){document.hidden?(G(),i?.suspend().catch(()=>{})):c&&i?.resume().catch(()=>{})}document.addEventListener("visibilitychange",Oe);function be(){h||(document.removeEventListener("visibilitychange",Oe),_e(!1),h=!0,++d,F(o),w.clear(),i?.close().catch(()=>{}))}return{enable:_e,say:Le,play:xe,location:Me,update:Pe,dispose:be,quiet:G}}var ct=i=>document.getElementById(i),Fd={close:"M6 6l12 12M18 6 6 18",pause:"M8 5v14M16 5v14",build:"M3 20 13 10m-3-5 4-3 7 7-3 4zM2 19l3 3M8 12l4 4",view:"M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0",map:"M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17",hint:"M9 17h6v-1c0-3 4-3 4-8a7 7 0 0 0-14 0c0 4 4 5 4 8zM10 21h4",audio:"M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5"};function aa(i,e=i){ct(i).innerHTML='<svg viewBox="0 0 24 24"><path d="'+Fd[e]+'"/></svg>'}for(let i in Fd)ct(i)&&aa(i);var Yt=ct("sheet"),fi=ct("contents");ct("close").onclick=()=>Yt.close();function Nt(i,e,t=fi,n=""){let s=document.createElement("button");return s.textContent=i,s.className=n,s.onclick=e,t.append(s),s}function Jr(i,e){let t=document.createElement("a");t.textContent=i,t.href=e,fi.append(t)}function di(i){let e=document.createElement("p");e.textContent=i,fi.append(e)}function ws(i,e,t){let n=document.createElement("label");n.textContent=i;let s=document.createElement(t?"select":"input");if(t)for(let r of t)s.add(new Option(r,r));else s.maxLength=20;return s.value=e,n.append(s),fi.append(n),s}function wi(i){fi.replaceChildren(),Yt.querySelector("h2").textContent=i,Yt.open||Yt.showModal(),Yt.scrollTop=0}var Nd;function nn(i,e=3e3){clearTimeout(Nd),ct("notice").hidden=!1,ct("notice").textContent=i,Nd=setTimeout(()=>ct("notice").hidden=!0,e)}function jh(i,e){let t=ct(i);t.replaceChildren();for(let n of e)Nt(n.label,n.run,t,n.active?"active":"")}function Bd(i){let e=ct("game"),t=ct("stick"),n=new Map,s=new Set,r=null,o=0,a=0,l=!1,c=0;function h(){s.clear(),r=null,o=a=0,t.querySelector("i").style.transform="",n.clear(),i.cancel(),l=!1,c=0}addEventListener("blur",h),new MutationObserver(h).observe(Yt,{attributes:!0,attributeFilter:["open"]}),addEventListener("keydown",x=>{Yt.open||x.ctrlKey||x.metaKey||x.altKey||x.repeat||(s.add(x.code),x.code==="Escape"&&ct("pause").click(),x.code==="KeyE"&&!ct("context").hidden&&ct("context").click(),x.code==="KeyV"&&ct("view").click(),x.code==="KeyM"&&ct("map").click(),x.code==="Space"&&(x.target===e||x.target===document.body)&&(x.preventDefault(),i.jump()))}),addEventListener("keyup",x=>s.delete(x.code));let u=(x,v)=>Number(s.has(x)||s.has(v));function f(x){if(r!==x.pointerId)return;let v=t.getBoundingClientRect(),g=x.clientX-v.x-v.width/2,p=x.clientY-v.y-v.height/2,y=Math.max(v.width*.34,Math.hypot(g,p));o=g/y,a=-p/y,t.querySelector("i").style.transform="translate("+o*27+"px,"+-a*27+"px)"}t.onpointerdown=x=>{r===null&&(r=x.pointerId,t.setPointerCapture(r),f(x))},t.onpointermove=f,t.onlostpointercapture=x=>{x.pointerId===r&&(r=null,o=a=0,t.querySelector("i").style.transform="")},e.addEventListener("wheel",x=>{x.preventDefault(),i.zoom(x.deltaY*.005)},{passive:!1});let d=()=>{let[x,v]=n.values();return Math.hypot(x.x-v.x,x.y-v.y)};return e.onpointerdown=x=>{if(x.button!==0)return;e.setPointerCapture(x.pointerId);let v=x.clientX,g=x.clientY;if(n.set(x.pointerId,{x:v,y:g,x0:v,y0:g,hit:i.hit(v,g)}),n.size>1){c=d(),l=!1,i.cancel();for(let p of n.values())p.skip=!0}},e.onpointermove=x=>{let v=n.get(x.pointerId);if(!v)return;let g=x.clientX,p=x.clientY,y=g-v.x,_=p-v.y;if(v.x=g,v.y=p,n.size>1){let m=d();i.zoom((c-m)*.016),c=m;return}v.skip||!l&&Math.hypot(g-v.x0,p-v.y0)<7||(l||i.drag(v.hit,v.x0,v.y0,0,0),l=!0,i.drag(v.hit,g,p,y,_))},e.onpointerup=x=>{let v=n.get(x.pointerId);n.delete(x.pointerId),!(!v||v.skip)&&(l?i.drop(v.hit,x.clientX,x.clientY):i.tap(v.hit,v.x0,v.y0),l=!1)},e.onpointercancel=h,e.onlostpointercapture=x=>{n.has(x.pointerId)&&h()},{reset:h,read(){return[o+u("KeyD","ArrowRight")-u("KeyA","ArrowLeft"),a+u("KeyW","ArrowUp")-u("KeyS","ArrowDown"),u("Equal","KeyQ")-u("KeyR"),s.has("ShiftLeft")]}}}var pi=Br.clamp,In=(i=0,e=0,t=0)=>new W(i,e,t),ii=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),mc=L_(),Et=mc.profiles[mc.active],Ft=oc(Et),hn=Ft.settings;hn.dusk??=!0;var $r=()=>Et.pet==="puppy"?Et.petName:Ft.pet,Qh=!1;function mi(){!U_(mc)&&!Qh&&(Qh=!0,nn(N_(mc)==="stale"?"Progress changed in another tab. Reload to use it.":"Storage unavailable. This session cannot be saved.",12e3))}var Qt=Ud(),Qi=hn.quality||((navigator.hardwareConcurrency||4)<5?"low":navigator.maxTouchPoints?"balanced":"high"),Bn=hn.audio??Et.soundChoice5==="enabled",Od=!1,eu;aa("audio",Bn?"audio":"mute");addEventListener("bq:update-ready",i=>{eu=i.detail,nn("A new version is ready in Pause.")});function Vd(){Od||(Od=!0,Qt.enable(Bn))}addEventListener("pointerdown",Vd,{once:!0});addEventListener("keydown",Vd,{once:!0});var kd={market:"Pay for a toy",pier:"Feed the penguins",bakery:"Share the cookies",greenhouse:"Grow a bean",library:"Find the paper sun",build:"Build the garden",home:"Decorate my room"},zd={bakery:"Visit the bakery",greenhouse:"Visit the greenhouse",library:"Visit the library",build:"Build in the garden"},Hd=()=>new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));async function O_(){let i=ct("game"),e=new ec({canvas:i,antialias:Qi!=="low",powerPreference:"high-performance"}),t=new bo,n=new fn(50,1,.045,150),s=await ad(e,t,Qi),r=new Lt;t.add(r);let o={root:r,quality:Qi,obstacles:id()},a=Qf(o),{deck:l,tick:c}=ld(r);o.deck=l;let h={},u={};ct("loader").textContent="Opening the village shops\u2026",await Hd();for(let[H,ee]of Object.entries(ti)){let Se=md(H);h[H]=Se.userData.door,u[H]=Se,$i(Se),Se.position.set(ee.x,0,ee.z),Se.rotation.y=ee.a,Se.userData.action="enter:"+H,Se.traverse(Ce=>{Ce.isMesh&&(Ce.castShadow=!Ce.material.transparent,Ce.receiveShadow=!0)}),r.add(Se)}let f=td(e,t,o,u,Qi);document.body.toggleAttribute("data-evening",hn.dusk);let d=Nt("Show controls",()=>document.body.classList.remove("quiet"),document.body);d.id="restore";let x=zh(o.obstacles),v=zh([{x:0,z:-1.5,w:4,d:2.4},{x:2.9,z:-1.8,w:.63,d:.63}],nd),g=new _t(new Fs(.25,.34,40),new ln({color:16773533,side:rn,depthWrite:!1}));g.visible=!1,g.rotation.x=-Math.PI/2,t.add(g);let p,y,_=Sd(),m=_.position;_.userData.action="pet",_.add($o(.67,1838124,.68)),t.add(_),m.set(1.16,0,7.25);let w=Yh(Et.outfit),M=w.position;M.set(0,0,7.25),w.rotation.y=Math.PI,w.add($o(.81,1774898,.66)),t.add(w);let R=new _t(new cn(.15,20,12),new Pt({color:16011574,roughness:.45}));R.add(new _t(new xn(.149,.014,6,22),new ln({color:16771988}))),R.visible=!1,t.add(R);let C=new _t(new Vt(.24,.31,.15,24),new Pt({color:3902359})),b=new _t(new cn(.215,20,12),new Pt({color:12740663}));b.position.y=.055,b.scale.y=.37,C.add(b),t.add(C),C.visible=!1;let S=new _t(new Rr(.19),new Pt({color:16765763,emissive:16755485,emissiveIntensity:.6}));t.add(S);let N="town",F="explore",Z,Q,j,le=0,Me=.145,G=4.15,xe=!1,Le=!0,_e=[],Pe,Oe,be=[],Ie=0,oe="",se=0,ve=0,Ve="",Ue=0,je=null,tt=-5,I=0,Y=!1,te=null,K=0,z=()=>N!=="town",ae=()=>z()?v:x;function $(H,ee){let Se=rd(Et,H);if(mi(),ue(),Qt.play("success"),Ve="happy",Ue=ve+2,H==="build"){nn(Se?"Garden built!  +5 stars"+(Ft.ribbon?" \xB7 Festival complete!":""):"Design saved");return}wi(Se?"You earned "+Se+" stars!":"Well done!"),di(ee),Ft.ribbon&&di("The festival is ready! Your puppy earned a golden festival tag."),Nt("Continue exploring",()=>{Yt.close(),Te(),Ge()},fi,"primary"),Nt("See my mission",ye)}Yt.addEventListener("close",()=>{F==="lesson"&&Ft.lessons[N]?.done&&Te()});function ue(){ct("name").textContent=Et.name,ct("stars").textContent=Et.stars;let H=Zs(Ft);if(ct("tips").textContent=hn.intro?"Tap to walk \xB7 Drag to look":"Tap to walk \xB7 Meet your puppy",ct("goal").textContent=zd[H]||"Festival complete!",ct("progress").textContent="Sunbeam Festival \xB7 "+Object.keys(Ft.stops).length+"/4",Ft.ribbon&&!_.getObjectByName("medal")){let ee=new _t(new Rr(.095),new Pt({color:16761616,emissive:13211136}));ee.name="medal",ee.position.set(0,.39,.37),_.add(ee)}}function Ee(){p&&Jo(p),p=pc(Ft.build),p.userData.action="build",r.add(p),N==="home"&&(y&&Jo(y),y=pc(Ft.build,!0),Z.add(y))}function fe(){_e=[],Pe=null,g.visible=!1}function E(H,ee){if(fe(),_e=ae().path(M,H),!_e.length&&ii(H,M)>.8){nn("Try a clear spot on the path.");return}if(Pe=ee,_e.length){let Se=_e.at(-1);g.position.set(Se.x,.049,Se.z),g.visible=!0}ct("tips").hidden=!0}function T(H,ee,Se){let Ce=0;for(;ee.length&&Se>1e-4;){let Ae=ee[0],Ye=ii(Ae,H.position);if(Ye<.008){ee.shift();continue}let st=(Ae.x-H.position.x)/Ye,yt=(Ae.z-H.position.z)/Ye,gt=Math.min(Se,Ye);H.position.x+=gt*st,H.position.z+=gt*yt,H.rotation.y=Math.atan2(st,yt),Se-=gt,Ce+=gt,gt>=Ye&&ee.shift()}return Ce}function q(){be=[],Ie=0,se=0,je=null,t.add(R),R.visible=C.visible=!1}function de(H){if(F=H,document.body.className=H,Le=!0,H!=="explore"&&Oe){let ee=h[Oe.id];ee&&(ee.rotation.y=0),Oe=null}ct("lesson").hidden=H!=="lesson",ct("bar").hidden=H!=="build",w.visible=H==="explore"&&!xe,_.visible=H==="explore",Q&&(Q.visible=H==="explore"),Z&&(Z.userData.rafters.visible=H==="explore"),S.visible=!1,fe(),q(),te=null,ct("context").hidden=!0,e.shadowMap.needsUpdate=!0}function Te(){j&&(j.root.removeFromParent(),j.dispose?.(),j=null,Qt.quiet(),de("explore"),Ee(),it())}function me(){Z&&(Jo(Z),Z=null,Q=null,y=null)}function Ge(){if(Te(),!z())return;me(),r.visible=!0;let H=ti[N],ee=Ys(H,2.65);N="town",M.set(ee.x,0,ee.z),m.copy(M),m.z+=.93,m.x+=.4,le=H.a+(xe?Math.PI:0),w.rotation.y=H.a,Me=xe?.06:.185,Qt.location(N),Qt.play("door"),de("explore"),it()}function ze(H){Te(),me(),Oe=null,N=H,r.visible=!1,Z=gd(H,hn.dusk),t.add(Z),Q=bd(H),Q.position.set(2.9,0,-1.8),Q.rotation.y=-.6,Q.add($o(.66)),Q.userData.action="play:"+H,Z.add(Q),N==="home"&&(y=pc(Ft.build,!0),Z.add(y)),M.set(0,0,3.23),m.set(1.15,0,3.12),w.rotation.y=_.rotation.y=Math.PI,le=0,Me=.24,de("explore"),Qt.location(H),Qt.play("door");let ee=ti[H];I=ve+4,nn(ee.host+" \xB7 "+ee.line),Qt.say(ee.line,"keeper"),it()}function Ke(H){let ee=ti[H],Se=Ys(ee),Ce=()=>{ii(M,Se)>1.1||(w.rotation.y=ee.a+Math.PI,Ve="open",Ue=ve+.55,Oe={id:H,start:ve})};ii(M,Se)<1.1?Ce():E(Se,Ce)}function Ze(H=!1){Yt.open&&Yt.close(),Te(),H||Ge(),de("build"),p.visible=!1,y&&(y.visible=!1),j=Dd({state:Ft.build,home:H,save:mi,sound:Qt.play,notify:nn,buttons:ee=>jh("bar",ee),exit:Te,complete:()=>{H?nn("Room design saved."):$("build")}}),t.add(j.root),nn("Pick a piece, then tap a tile. Drag a piece to move it.",3200)}function Ne(){if(N==="home"){Ze(!0);return}let H=N;if(!z())return;Ft.lessons[H]?.done&&(Ft.lessons[H]={});let ee=Ft.lessons[H]??={},Se={market:"shop",pier:"penguin",bakery:"cookie",greenhouse:"plant",library:"story"}[H],Ce={market:"math",pier:"math",bakery:"math",greenhouse:"science",library:"english"}[H];ee.grade??=Et.grades[Ce],ee.level??=F_(Et,Se,ee.grade),de("lesson"),ct("notice").hidden=!0,j=Ad(H,{state:ee,grade:ee.grade,level:ee.level,save:mi,sound:Qt.play,say:Ae=>Qt.say(Ae,H==="library"?"narrator":"guide"),attempt:(Ae,Ye)=>sd(Et,H,Ae,Ye),complete:Ae=>$(H,Ae),ui(Ae,Ye,st=[]){ct("title").textContent=Ae,ct("instruction").textContent=Ye,jh("answers",st),mi()}}),j.root.position.set(0,.91,-1.5),t.add(j.root)}function We(H,ee){ct("context").textContent!==H&&(ct("context").textContent=H),ct("context").hidden=!1,ct("tips").hidden=!0,te=ee}function it(){if(F==="explore"){if(z())return M.z>3.95?We("Go outside",Ge):We(kd[N],Ne);for(let[H,ee]of Object.entries(ti))if(ii(M,Ys(ee))<2.33)return We("Enter "+ee.name,()=>Ke(H));if(ii(M,{x:-12,z:9.5})<4.6)return We("Build here",()=>Ze());te=null,ct("context").hidden=!0}}ct("context").onclick=()=>te?.();function Qe(H,ee=2){q(),oe=H,se=ve+ee,Ve=H==="brush"?"brush":"pet",Ue=ve+1.25,w.rotation.y=Math.atan2(m.x-M.x,m.z-M.z),_.rotation.y=w.rotation.y+Math.PI,Qt.play(H==="brush"?"brush":"pet-puppy"),Ft.care[H]=(Ft.care[H]||0)+1,mi()}function qe(H){Qe("eat",2.7),C.visible=!0,C.position.copy(m),C.position.y=.085,C.position.x+=.58*Math.sin(_.rotation.y),C.position.z+=.58*Math.cos(_.rotation.y),b.material.color.set(H?6606842:11361322),Qt.play(H?"water":"feed"),nn(H?"A cool drink!":"Crunch, crunch!")}function at(){q(),fe();let H=ae();for(let ee of[0,.6,-.6,1.52,-1.52,Math.PI,2.2,-2.2]){let Se=le+ee;for(let Ce=z()?3.2:6;Ce>=1.6;Ce-=.8){let Ae=In(M.x-Ce*Math.sin(Se),.15,M.z-Ce*Math.cos(Se));if(H.clear(M,Ae)){je={dst:Ae,start:ve,from:In(M.x,1.16,M.z),phase:0},R.visible=!0,R.position.copy(je.from),Qt.play("fetch"),Ve="carry",Ue=ve+.3,be=H.path(m,Ae),nn("Fetch, "+$r()+"!");return}}}nn("Let\u2019s find a little more space.")}function J(H){let ee=0;if(je){let Se=je;if(Se.phase===0){let Ce=pi((ve-Se.start)/.82,0,1);R.position.lerpVectors(Se.from,Se.dst,Ce),R.position.y+=5.3*Ce*(1-Ce),ee=T(_,be,H*4.3)/H,Ce===1&&!be.length&&(Se.phase=1,_.userData.mouth.add(R),R.position.set(0,0,0),Ie=0)}je&&Se.phase===1&&(ii(m,M)<1.03?(Qe("happy"),nn("Good catch, "+$r()+"!")):(ve>Ie&&(be=ae().path(m,M),Ie=ve+.36),ee=T(_,be,H*4.4)/H))}else if(ve>=se){if(C.visible=!1,ve>=Ie){Ie=ve+.42;let Se=In(M.x+1.04*Math.cos(le),0,M.z-.99*Math.sin(le)),Ce=ae().free(Se.x,Se.z)?Se:M;be=ii(m,Ce)>.52?ae().path(m,Ce):[]}be.length&&(ii(m,M)>.92||ii(be.at(-1),M)>.94)&&(ee=T(_,be,H*pi(ii(M,m)*1.72,1.7,5.6))/H)}_.userData.tick(ve,H,ee,je?.phase===1?"carry":ve<se?oe:ee>3?"run":ee?"walk":"idle")}function Fe(){wi($r()+" the puppy");for(let[H,ee]of[["Play fetch",at],["Pet my puppy",()=>Qe("happy")],["Brush fur",()=>{Qe("brush"),nn("Stroke your puppy by dragging across the fur.")}],["Give food",()=>qe(!1)],["Give water",()=>qe(!0)],["Sit",()=>Qe("sit",4)]])Nt(H,()=>{Yt.close(),ee()},fi,H==="Play fetch"?"primary":"")}function A(H){if(Yt.close(),Te(),F==="atlas"&&de("explore"),Oe){let ee=h[Oe.id];ee&&(ee.rotation.y=0),Oe=null}if(ti[H])ze(H);else if(H==="build")Ze();else{Ge(),q(),fe();let ee=H==="park";M.set(ee?4:0,0,ee?10.2:7.25),m.copy(M),ee?m.z+=1.05:m.x+=1.05,le=ee?-1.46:0,Me=ee?.28:.161,Le=!0,w.rotation.y=_.rotation.y=Math.PI+le}}let k=document.createElement("div"),L=[];k.id="atlas",document.body.append(k);function D(H,ee,Se,Ce,Ae){let Ye=Nt(ee,()=>A(H),k);L.push([Ye,Se,Ce,Ae])}for(let[H,ee]of Object.entries(ti))D(H,ee.name,ee.x,2.1,ee.z);D("park","Play park",9,1.2,9),D("town","Town square",0,0,1.85),D("build","My land",-12,0,9);let B=document.createElement("footer");k.append(B),Nt("Back",()=>de("explore"),B),Nt("Places",X,B);function X(){wi("Village places"),Nt("Town square",()=>A("town"));for(let[H,ee]of Object.entries(ti))Nt(ee.name,()=>A(H));Nt("Play park",()=>A("park")),Nt("My land",()=>A("build")),Jr("Classic village & all activities","./classic.html")}function re(){if(F==="atlas"){de("explore");return}if(z()||F!=="explore")return X();de("atlas"),Zt(0)}function ye(){wi("Sunbeam Festival"),di(Ft.ribbon?"The village is ready! Your puppy has a golden tag.":"Bake treats, grow a garden and help Hana find her lost festival sun.");for(let H of Object.keys(zd))Nt((Ft.stops[H]?"\u2713  ":"")+kd[H],()=>A(H),fi,Zs(Ft)===H?"primary":"");!z()&&Zs(Ft)&&ti[Zs(Ft)]&&Nt("Walk me there",()=>{Yt.close(),Ke(Zs(Ft))})}function He(){wi(hn.intro?"My explorer":"Meet your explorer");let H=ws("Nickname",Et.name),ee=ws("Puppy",$r()),Se=ws("Outfit",Et.outfit,["teal","coral","plum"]),Ce=ws("Sound",Bn?"on":"off",["on","off"]);di("Tap a path to walk with your puppy. Drag to look around. Tap the bakery to visit Poppy."),Et.onboardingComplete&&Et.pet!=="puppy"&&di("Your other pets are waiting in the classic village."),Nt("Save explorer",()=>{if(Et.name=H.value.trim()||"Explorer",Ft.pet=ee.value.trim()||"Moss",Et.pet==="puppy"&&(Et.petName=Ft.pet),Et.outfit!==Se.value){Et.outfit=Se.value;let Ye=w;w=Yh(Et.outfit),w.position.copy(M),M=w.position,w.rotation.copy(Ye.rotation),w.add($o(.81,1774898,.66)),w.visible=!xe,t.add(w),Jo(Ye)}let Ae=!hn.intro;if(hn.intro=!0,Bn=hn.audio=Ce.value==="on",aa("audio",Bn?"audio":"mute"),Qt.enable(Bn),!Et.onboardingComplete&&!Et.arrival&&(Et.onboardingComplete=!0,Et.pet="puppy",Et.petName=Ft.pet,Et.soundChoice5=Bn?"enabled":"saved"),mi(),ue(),Yt.close(),Ae){let Ye="Walk with "+$r()+". Tap the bakery to start!";nn(Ye,5500),Qt.say(Ye)}},fi,"primary"),Jr("Profiles, pets and parent dashboard","./classic.html")}function U(){wi("Game settings");let H=ws("Graphics",Qi,["low","balanced","high"]),ee=ws("Motion",Et.reducedMotion?"reduced":"normal",["normal","reduced"]),Se={};for(let Ae of["math","science","english"])Se[Ae]=ws(Ae==="english"?"Reading grade":Ae==="math"?"Math grade":"Science grade",Et.grades[Ae],[1,2,3,4,5]);di("New activities use these grades. In-progress activities keep their level."),Nt("Save settings",()=>{hn.quality=H.value,Et.reducedMotion=ee.value==="reduced";for(let Ae in Se)Et.grades[Ae]=+Se[Ae].value;mi(),Yt.close(),Qi!==hn.quality&&location.reload()},fi,"primary");let Ce=Ft.history;di("Festival practice \xB7 "+Ce.length+" recent answers. Correct answers after hints or retries count as assisted. Practice alone does not certify mastery.");for(let[Ae,Ye]of Object.entries({market:"Counting change",pier:"Sharing fish",bakery:"Sharing cookies",greenhouse:"Growing beans",library:"Story clues"})){let st=Ce.filter(ot=>ot.id===Ae);if(!st.length)continue;let yt=st.filter(ot=>ot.correct&&ot.assisted).length,gt=st.filter(ot=>ot.correct&&!ot.assisted).length;di(Ye+" \xB7 "+gt+" correct without help, "+yt+" with help, "+(st.length-yt-gt)+" to review.")}Jr("Classic parent reports and backups","./classic.html#parents")}function O(){document.body.classList.remove("quiet"),wi("Take a break"),Nt("Keep playing",()=>Yt.close(),fi,"primary"),F==="atlas"?Nt("Close map",()=>A("town")):F!=="explore"&&Nt("Leave activity",()=>{Yt.close(),Te()}),z()&&Nt("Go outside",()=>{Yt.close(),Ge()}),Nt(hn.dusk?"Sunny morning":"After the rain",()=>{hn.dusk=!hn.dusk,document.body.toggleAttribute("data-evening",hn.dusk),Z?.userData.setDusk?.(hn.dusk),mi(),Yt.close()}),F==="explore"&&Nt("Hide controls",()=>{Yt.close(),document.body.classList.add("quiet")}),Nt("Settings & progress",U),Nt("How to play",()=>{wi("How to play"),di("Tap a path to walk. Drag to look around. Pinch to zoom. Tap a shop or use the map. In a lesson, drag things or tap one and then its destination."),di("Keyboard \xB7 WASD walks, Shift runs, Space jumps, V changes view, E interacts and M opens the map."),Nt("Try the festival",ye)}),eu&&Nt("Update Brain Quest",()=>{mi(),eu.apply()}),Jr("Classic game & parent area","./classic.html")}ct("tips").onclick=He,ct("profile").onclick=He,ct("pet").onclick=Fe,ct("pause").onclick=O,ct("map").onclick=re,ct("quest").onclick=ye,ct("view").onclick=()=>{F==="explore"&&(xe=!xe,Me=xe?.018:pi(Me,.14,.72),w.visible=!xe,nn(xe?"Discovery view \xB7 Drag to look around":"Adventure view"),Le=!0)},ct("build").onclick=()=>Ze(N==="home"),ct("audio").onclick=()=>{Bn=!Bn,Qt.enable(Bn),aa("audio",Bn?"audio":"mute"),hn.audio=Bn,mi(),Bn&&(F==="lesson"?j.repeat?.():Qt.say("Hello, explorer! I am ready to play.")),nn(Bn?"Sound on":"Sound off")},ct("hint").onclick=()=>{if(F==="atlas"){nn("Tap a name to visit.");return}if(F==="lesson"){let H=Ft.lessons[N];H.hints=(H.hints||0)+1,mi();let ee=j.hint();ee&&nn(ee,5e3)}else if(F==="build")nn("Choose a piece and tap a tile. Tap it again to move or turn it.");else{let H=z()?"Tap the table to start. Use the map to go outside.":"Tap a building, or tap the map to visit any place.";nn(H),Qt.say(H)}},ct("instruction").onclick=()=>{Bn?j?.repeat?.():ct("audio").click()};let V=new zo,ce=new ai(In(0,1,0),0);function he(H,ee){V.setFromCamera({x:H/innerWidth*2-1,y:1-ee/innerHeight*2},n)}function we(H,ee){he(H,ee),ce.constant=F!=="explore"&&z()?-.91:0;let Se=V.ray.intersectPlane(ce,In());return Se&&F==="lesson"&&Se.sub(j.root.position),Se}function ke(H,ee,Se){if(F==="build"||F==="atlas")return null;he(H,ee);let Ce=F==="lesson"?[j.root]:z()?[_,Z]:[_,r];for(let Ae of V.intersectObjects(Ce)){let Ye,st=!0;for(let yt=Ae.object;yt;yt=yt.parent){if(!yt.visible){st=!1;break}Ye||(Ye=yt.userData.action)}if(!(!st||Se&&Ye===Se)){if(Ye)return Ye;if(F==="explore"&&Ae.object.material?.depthWrite!==!1)return null}}return null}let lt=Bd({hit:ke,cancel:()=>j?.cancel?.(),zoom(H){F==="explore"&&(G=pi(G+H,2.1,8))},jump(){ve-tt>.7&&F==="explore"&&(tt=ve)},tap(H,ee,Se){if(F==="atlas")return;if(F==="lesson"){H&&j.tap(H);return}let Ce=we(ee,Se);if(F==="build"){Ce&&j.tap(Ce);return}if(H?.startsWith("enter:"))return Ke(H.slice(6));if(H?.startsWith("play:"))return Ne();if(H==="pet"){Qe("happy"),nn($r()+" loves that!");return}if(H==="build")return Ze();if(H){o.play(H),Qt.play(H==="fountain"?"water":"tap"),H==="bench"&&Qe("sit");return}Ce&&Ce.distanceTo(M)<44&&E(Ce)},drag(H,ee,Se,Ce,Ae){if(F!=="atlas")if(F==="explore"){if(H==="pet"){se<ve+.8&&Qe("brush");return}le-=Ce*.005,Me=pi(Me+Ae*.004,xe?-.99:-.08,xe?1.13:.96),ct("tips").hidden=!0}else{let Ye=we(ee,Se);Ye&&(F==="lesson"?H&&j.drag(H,Ye):j.drag(Ye))}},drop(H,ee,Se){let Ce=we(ee,Se);if(!Ce){j?.cancel?.();return}F==="lesson"&&H&&j.drop(H,ke(ee,Se,H),Ce),F==="build"&&j.drop(Ce)}}),ut=In(),et=In(),ht=In(),Ct=In();function Zt(H){let ee=innerWidth/innerHeight,Se=pi(51+Math.max(0,1.35-ee)*20,50,72);if(!z()&&F==="explore"&&(Se=pi(64+Math.max(0,1.15-ee)*22,62,83)),F==="atlas"){let Ae=Math.max(53,40/ee);et.set(0,0,3.3),ht.set(0,Ae*.79,3.3+Ae*.613),Se=47,n.far=Math.max(150,Ae+65)}else if(F!=="explore"){let Ae=z(),Ye=Ae?4.65:10.3,st=Ae?F==="build"?.99:.73:1.13,yt=Ae?-1.5:9.5,gt=Ae?0:-12;et.set(gt,Ae?1.04:.32,yt);let ot=Math.max(Ae?5.15:11.8,Ye/(2*Math.tan(Se*Math.PI/360)*ee)+.66);ht.copy(et).add(In(0,ot*Math.sin(st),ot*Math.cos(st))),Ae&&ot>6&&(ht.copy(et).add(In(0,3.16,3.8)),Se=2*Math.atan(Ye/(2*4.18*ee))*180/Math.PI),et.z+=Ae?.36:.66}else if(xe)w.visible=!1,Se+=z()?9:3,ht.copy(M),ht.y=1.44,et.copy(ht).sub(In(Math.sin(le)*Math.cos(Me),Math.sin(Me),Math.cos(le)*Math.cos(Me)));else{let Ae=Math.sin(le),Ye=Math.cos(le),st=Math.min(G*(ee<.62&&!z()?1.2:1),z()?3.8:8),yt=z()?[{x:-5,z:0,w:2.3,d:10},{x:5,z:0,w:2.3,d:10},{x:0,z:-5,w:10,d:2.8}]:o.obstacles;for(let ot=.4;ot<st;ot+=.14){let rt=M.x+Ae*ot,At=M.z+Ye*ot;if(yt.some(xt=>Math.abs(rt-xt.x)<xt.w*.5+.15&&Math.abs(At-xt.z)<xt.d*.5+.15)){st=ot;break}}w.visible=st>1.65;let gt=Math.max(0,Me);ht.set(M.x+st*Ae*Math.cos(gt),1.55+st*Math.sin(gt),M.z+st*Ye*Math.cos(gt)),et.set(M.x-1.7*Ae,(z()?1.3:1.99)-Me*1.25,M.z-1.7*Ye)}let Ce=Le||Et.reducedMotion||xe?1:1-Math.exp(-16*H);if(ut.lerp(et,Ce),n.position.lerp(ht,Ce),n.lookAt(ut),n.aspect=ee,n.fov=Se,n.updateProjectionMatrix(),n.updateMatrixWorld(),Le=!1,F==="atlas")for(let[Ae,Ye,st,yt]of L){let gt=In(Ye,st,yt).project(n);Ae.style.left=pi((1+gt.x)*innerWidth/2,Ae.offsetWidth/2+3,innerWidth-Ae.offsetWidth/2-3)+"px",Ae.style.top=pi((1-gt.y)*innerHeight/2,24,innerHeight-24)+"px"}}function un(H){if(ve+=H,F==="explore"){let[ee,Se,Ce,Ae]=lt.read();le+=H*Ce*2;let Ye=Ae?5.6:3.35,st=0;if(Oe){let{id:ot,start:rt}=Oe,At=h[ot],xt=(ve-rt)/.56;At&&(At.rotation.y=-1.4*pi(xt,0,1)),xt>=1&&(At&&(At.rotation.y=0),ze(ot))}else if(ee||Se){fe(),ct("tips").hidden=!0;let ot=pi(Math.hypot(ee,Se),1,2),rt=(ee*Math.cos(le)-Se*Math.sin(le))*Ye/ot,At=(-ee*Math.sin(le)-Se*Math.cos(le))*Ye/ot,xt=Math.max(1,Math.ceil(H*Ye/.15)),Pn=M.clone();for(let Ni=0;Ni<xt;Ni++)ae().free(M.x+rt*H/xt,M.z)&&(M.x+=rt*H/xt),ae().free(M.x,M.z+At*H/xt)&&(M.z+=At*H/xt);st=ii(Pn,M),w.rotation.y=Math.atan2(rt,At)}else if(st=T(w,_e,Ye*H),!_e.length){let ot=Pe;fe(),ot?.()}let yt=(ve-tt)/.6;M.y=yt<=1&&!Et.reducedMotion?.51*Math.sin(yt*Math.PI):0,w.userData.tick(ve,H,st/H,yt<1?"jump":ve<Ue?Ve:st?Ae?"run":"walk":"idle"),J(H),Q?.userData.tick(ve,H,0,ve<I?"talk":"idle"),it(),Qt.update(M,st>.01);let gt=Zs(Ft);if(S.visible=!z()&&!!gt,S.visible){let ot=gt==="build"?{x:-12,z:9.5}:Ys(ti[gt],1.05);S.position.set(ot.x,2.35+.13*Math.sin(3*ve),ot.z),S.rotation.y=ve*2}}else j?.tick?.(ve,H),j?.update?.(H),Qt.update(M,!1);Zt(H),!z()&&!Et.reducedMotion&&(a(ve,H),c(ve)),s(n,Et.reducedMotion?0:ve,z(),hn.dusk,F==="atlas"||F==="build")}let Jt=1,on=0,yn=0,P=0,ne=0,pe=performance.now(),ge=null,ie=e.getContext();function Be(){let ee=Jt*Math.min(devicePixelRatio,Math.sqrt((Qi==="high"?194e4:Qi==="balanced"?115e4:6e5)/(innerWidth*innerHeight)));e.setSize(Math.round(innerWidth*ee),Math.round(innerHeight*ee),!1),Le=!0}function Je(){requestAnimationFrame(Je);let H=performance.now(),ee=pi((H-pe)*.001,.001,.21);if(pe=H,document.hidden||Yt.open||ie.isContextLost()){P=H;return}if(un(ee),ge){if(ie.clientWaitSync(ge,0,0)===ie.TIMEOUT_EXPIRED)return;if(ie.deleteSync(ge),ge=null,H-P<8e3&&(on++,yn+=H-P),on>22||on>=4&&yn/on>120){let Se=yn/on,Ce=Se>120?Math.max(.55,Jt*.72):Se>48?Math.max(.55,Jt*.85):Se<24?Math.min(1,Jt*1.1):Jt;Ce!==Jt&&(Jt=Ce,Be()),yn=on=0}}f(n,hn.dusk,F,z(),H,Et.reducedMotion?0:ve),e.render(t,n),ne++,P=H,ge=ie.fenceSync(ie.SYNC_GPU_COMMANDS_COMPLETE,0)}if(e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,addEventListener("resize",Be),Be(),ue(),Ee(),de("explore"),mi(),location.hash==="#qa"){let H=Object.fromEntries(Object.entries(ti).map(([ee,Se])=>{let Ce=Ys(Se),Ae=x.path(M,Ce).at(-1);return[ee,!!Ae&&ii(Ae,Ce)<.01]}));window.bqQA=()=>{let ee={};t.updateMatrixWorld(!0);let Se=Ce=>{let Ae=Ce.clone().project(n);return{x:(1+Ae.x)*innerWidth/2,y:(1-Ae.y)*innerHeight/2}};return(j?.root||t).traverseVisible(Ce=>{let Ae=Ce.userData.action;if(!Ae||ee[Ae])return;let Ye=new ci().setFromObject(Ce).getCenter(In());ee[Ae]=Se(Ye)}),{access:H,mode:F,location:N,targets:ee,player:M.toArray(),dog:m.toArray(),first:xe,fetching:je?.phase,quality:Qi,serial:ne,scale:Jt,frames:on,average:yn/(on||1),calls:e.info.render.calls,triangles:e.info.render.triangles,memory:e.info.memory,center:Se(In(-12,0,9.5)),door:Se(In(-11.9,1.3,1))}}}addEventListener("pagehide",H=>{H.persisted||(Qt.dispose(),e.dispose())}),addEventListener("pageshow",H=>{H.persisted&&location.reload()}),addEventListener("storage",H=>{H.key===B_&&(Qh=!0,wi("Progress changed"),di("Another tab saved your game. Reload to continue with the newest progress."),Nt("Reload",()=>location.reload()))}),i.addEventListener("webglcontextlost",H=>{H.preventDefault(),wi("Graphics paused"),Nt("Restart world",()=>location.reload()),Jr("Play classic","./classic.html")}),Je(),await Hd(),ct("loading").remove()}O_().catch(i=>{console.error(i),ct("loader").textContent="3D is unavailable in this browser. Try the classic village."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
