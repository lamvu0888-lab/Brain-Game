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
var gu=0,zc=1,xu=2;var Vc=1,Ya=2,ui=3,wi=0,nn=1,an=2,Ri=0,vs=1,Hc=2,Gc=3,Wc=4,_u=5,Gi=100,yu=101,vu=102,Mu=103,bu=104,Su=200,wu=201,Tu=202,Eu=203,va=204,Ma=205,Au=206,Ru=207,Cu=208,Iu=209,Pu=210,Du=211,Lu=212,Uu=213,Nu=214,Za=0,Ja=1,$a=2,Ms=3,Ka=4,ja=5,Qa=6,el=7,Xc=0,Fu=1,Bu=2,Ci=0,Ou=1,ku=2,zu=3,tl=4,Vu=5,Hu=6,Gu=7;var qc=300,Es=301,As=302,_r=303,nl=304,Lo=306,Wi=1e3,Hi=1001,ba=1002,bn=1003,Wu=1004;var Uo=1005;var ii=1006,il=1007;var Ki=1008;var oi=1009,Yc=1010,Zc=1011,yr=1012,sl=1013,ji=1014,ai=1015,Qi=1016,rl=1017,ol=1018,vr=1020,Jc=35902,$c=35899,Kc=1021,jc=1022,wn=1023,tr=1026,Mr=1027,al=1028,ll=1029,Qc=1030,cl=1031;var hl=1033,No=33776,Fo=33777,Bo=33778,Oo=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,xl=37496,_l=37808,yl=37809,vl=37810,Ml=37811,bl=37812,Sl=37813,wl=37814,Tl=37815,El=37816,Al=37817,Rl=37818,Cl=37819,Il=37820,Pl=37821,Dl=36492,Ll=36494,Ul=36495,Nl=36283,Fl=36284,Bl=36285,Ol=36286;var to=2300,Sa=2301,ya=2302,Rc=2400,Cc=2401,Ic=2402;var Xu=3200,qu=3201;var eh=0,Yu=1,Ii="",Xt="srgb",bs="srgb-linear",no="linear",xt="srgb";var ys=7680;var Pc=519,Zu=512,Ju=513,$u=514,th=515,Ku=516,ju=517,Qu=518,ef=519,Dc=35044;var nh="300 es",ni=2e3,io=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Kr=Math.PI/180,nr=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function ih(i,e){return(i%e+e)%e}function Id(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function jr(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return jr(i,e,1-Math.exp(-t*n))}function Ld(i,e=1){return e-Math.abs(ih(i,e*2)-e)}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bd(i,e){return i+Math.random()*(e-i)}function Od(i){return i*(.5-Math.random())}function kd(i){i!==void 0&&(Vh=i);let e=Vh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zd(i){return i*Kr}function Vd(i){return i*nr}function Hd(i){return(i&i-1)===0&&i!==0}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var br={DEG2RAD:Kr,RAD2DEG:nr,generateUUID:Rs,clamp:rt,euclideanModulo:ih,mapLinear:Id,inverseLerp:Pd,lerp:jr,damp:Dd,pingpong:Ld,smoothstep:Ud,smootherstep:Nd,randInt:Fd,randFloat:Bd,randFloatSpread:Od,seededRandom:kd,degToRad:zd,radToDeg:Vd,isPowerOfTwo:Hd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Wd,setQuaternionFromProperEuler:Xd,normalize:dn,denormalize:Qs},Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==x){let m=1-a,d=l*f+c*p+h*x+u*v,g=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let R=Math.sqrt(y),T=Math.atan2(R,d*g);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let _=a*g;if(l=l*m+f*_,c=c*m+p*_,h=h*m+x*_,u=u*m+v*_,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*p-c*f,e[t+1]=l*x+h*f+c*u-a*p,e[t+2]=c*x+h*p+a*f-l*u,e[t+3]=h*x-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new z,Hh=new In,tt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],v=s[0],m=s[3],d=s[6],g=s[1],y=s[4],_=s[7],R=s[2],T=s[5],A=s[8];return r[0]=o*v+a*g+l*R,r[3]=o*m+a*y+l*T,r[6]=o*d+a*_+l*A,r[1]=c*v+h*g+u*R,r[4]=c*m+h*y+u*T,r[7]=c*d+h*_+u*A,r[2]=f*v+p*g+x*R,r[5]=f*m+p*y+x*T,r[8]=f*d+p*_+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,x=t*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ic.makeScale(e,t)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ic=new tt;function sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=so("canvas");return i.style.display="block",i}var Gh={};function ir(i){i in Gh||(Gh[i]=!0,console.warn(i))}function nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:e,whitePoint:n,transfer:no,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var ft=qd();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=so("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,rc=new z,pn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=ii,o=Ki,a=wn,l=oi,c=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Rs(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=qc;pn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,R=(d+1)/2,T=(h+f)/4,A=(u+v)/4,I=(x+m)/4;return y>_&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=I/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(u-v)/g,this.z=(f-h)/g,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new pn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ro=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),jo.subVectors(this.max,Gr),Vs.subVectors(e.a,Gr),Hs.subVectors(e.b,Gr),Gs.subVectors(e.c,Gr),Ni.subVectors(Hs,Vs),Fi.subVectors(Gs,Hs),ms.subVectors(Vs,Gs);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-ms.z,ms.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,ms.z,0,-ms.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-ms.y,ms.x,0];return!oc(t,Vs,Hs,Gs,jo)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Vs,Hs,Gs,jo))?!1:(Qo.crossVectors(Ni,Fi),t=[Qo.x,Qo.y,Qo.z],oc(t,Vs,Hs,Gs,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new z,new z,new z,new z,new z,new z,new z,new z],Qn=new z,Ko=new Yn,Vs=new z,Hs=new z,Gs=new z,Ni=new z,Fi=new z,ms=new z,Gr=new z,jo=new z,Qo=new z,gs=new z;function oc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Jd=new Yn,Wr=new z,ac=new z,Xi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(ac)),this.expandByPoint(Wr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_i=new z,lc=new z,ea=new z,Bi=new z,cc=new z,ta=new z,hc=new z,oo=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lc.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(lc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=Bi.dot(this.direction),l=-Bi.dot(ea),c=Bi.lengthSq(),h=Math.abs(1-o*o),u,f,p,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lc).addScaledVector(ea,f),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){cc.subVectors(t,e),ta.subVectors(n,e),hc.crossVectors(cc,ta);let o=this.direction.dot(hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(ta.crossVectors(Bi,ta));if(l<0)return null;let c=a*this.direction.dot(cc.cross(Bi));if(c<0||l+c>o)return null;let h=-a*Bi.dot(hc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,x,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,x,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,x=c*h,v=c*u;t[0]=f+v*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,x=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=x*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Kd)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Oi.crossVectors(n,Rn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Oi.crossVectors(n,Rn)),Oi.normalize(),na.crossVectors(Rn,Oi),s[0]=Oi.x,s[4]=na.x,s[8]=Rn.x,s[1]=Oi.y,s[5]=na.y,s[9]=Rn.y,s[2]=Oi.z,s[6]=na.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],v=n[6],m=n[10],d=n[14],g=n[3],y=n[7],_=n[11],R=n[15],T=s[0],A=s[4],I=s[8],S=s[12],E=s[1],N=s[5],O=s[9],Q=s[13],le=s[2],oe=s[6],he=s[10],ae=s[14],te=s[3],_e=s[7],Ae=s[11],J=s[15];return r[0]=o*T+a*E+l*le+c*te,r[4]=o*A+a*N+l*oe+c*_e,r[8]=o*I+a*O+l*he+c*Ae,r[12]=o*S+a*Q+l*ae+c*J,r[1]=h*T+u*E+f*le+p*te,r[5]=h*A+u*N+f*oe+p*_e,r[9]=h*I+u*O+f*he+p*Ae,r[13]=h*S+u*Q+f*ae+p*J,r[2]=x*T+v*E+m*le+d*te,r[6]=x*A+v*N+m*oe+d*_e,r[10]=x*I+v*O+m*he+d*Ae,r[14]=x*S+v*Q+m*ae+d*J,r[3]=g*T+y*E+_*le+R*te,r[7]=g*A+y*N+_*oe+R*_e,r[11]=g*I+y*O+_*he+R*Ae,r[15]=g*S+y*Q+_*ae+R*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],x=e[3],v=e[7],m=e[11],d=e[15];return x*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+v*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],x=e[12],v=e[13],m=e[14],d=e[15],g=u*m*c-v*f*c+v*l*p-a*m*p-u*l*d+a*f*d,y=x*f*c-h*m*c-x*l*p+o*m*p+h*l*d-o*f*d,_=h*v*c-x*u*c+x*a*p-o*v*p-h*a*d+o*u*d,R=x*u*l-h*v*l-x*a*f+o*v*f+h*a*m-o*u*m,T=t*g+n*y+s*_+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=g*A,e[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*A,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*d+n*l*d)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*A,e[4]=y*A,e[5]=(h*m*r-x*f*r+x*s*p-t*m*p-h*s*d+t*f*d)*A,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*d-t*l*d)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*A,e[8]=_*A,e[9]=(x*u*r-h*v*r-x*n*p+t*v*p+h*n*d-t*u*d)*A,e[10]=(o*v*r-x*a*r+x*n*c-t*v*c-o*n*d+t*a*d)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*A,e[12]=R*A,e[13]=(h*v*s-x*u*s+x*n*f-t*v*f-h*n*m+t*u*m)*A,e[14]=(x*a*s-o*v*s-x*n*l+t*v*l+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,x=r*u,v=o*h,m=o*u,d=a*u,g=l*c,y=l*h,_=l*u,R=n.x,T=n.y,A=n.z;return s[0]=(1-(v+d))*R,s[1]=(p+_)*R,s[2]=(x-y)*R,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(f+d))*T,s[6]=(m+g)*T,s[7]=0,s[8]=(x+y)*A,s[9]=(m-g)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let c=1/r,h=1/o,u=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ni,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===ni)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===io)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===ni)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===io)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new z,ei=new lt,$d=new z(0,0,0),Kd=new z(1,1,1),Oi=new z,na=new z,Rn=new z,qh=new lt,Yh=new In,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jd=0,Zh=new z,Xs=new In,yi=new lt,ia=new z,Xr=new z,Qd=new z,ep=new In,Jh=new z(1,0,0),$h=new z(0,1,0),Kh=new z(0,0,1),jh={type:"added"},tp={type:"removed"},qs={type:"childadded",child:null},uc={type:"childremoved",child:null},qt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Pn,n=new In,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new tt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Jh,e)}rotateY(e){return this.rotateOnAxis($h,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Zh.copy(e).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jh,e)}translateY(e){return this.translateOnAxis($h,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Xr,ia,this.up):yi.lookAt(ia,Xr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(yi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new z(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new z,vi=new z,fc=new z,Mi=new z,Ys=new z,Zs=new z,Qh=new z,dc=new z,pc=new z,mc=new z,gc=new gt,xc=new gt,_c=new gt,Vi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),vi.subVectors(n,t),fc.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(vi),l=ti.dot(fc),c=vi.dot(vi),h=vi.dot(fc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return gc.setScalar(0),xc.setScalar(0),_c.setScalar(0),gc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(xc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),vi.subVectors(e,t),ti.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),ti.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ys.subVectors(s,n),Zs.subVectors(r,n),dc.subVectors(e,n);let l=Ys.dot(dc),c=Zs.dot(dc);if(l<=0&&c<=0)return t.copy(n);pc.subVectors(e,s);let h=Ys.dot(pc),u=Zs.dot(pc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ys,o);mc.subVectors(e,r);let p=Ys.dot(mc),x=Zs.dot(mc);if(x>=0&&p<=x)return t.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Zs,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Qh.subVectors(r,s),a=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(Qh,a);let d=1/(m+v+f);return o=v*d,a=f*d,t.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},sa={h:0,s:0,l:0};function yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=ih(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yc(o,r,e+1/3),this.g=yc(o,r,e),this.b=yc(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return ft.workingToColorSpace(on.copy(this),e),Math.round(rt(on.r*255,0,255))*65536+Math.round(rt(on.g*255,0,255))*256+Math.round(rt(on.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Xt){ft.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(sa);let n=jr(ki.h,sa.h,t),s=jr(ki.s,sa.s,t),r=jr(ki.l,sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Qe;Qe.NAMES=sf;var np=0,qi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=vs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=va,this.blendDst=Ma,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bi=ip();function ip(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function sp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=rt(i,-65504,65504),bi.floatView[0]=i;let e=bi.uint32View[0],t=e>>23&511;return bi.baseTable[t]+((e&8388607)>>bi.shiftTable[t])}function rp(i){let e=i>>10;return bi.uint32View[0]=bi.mantissaTable[bi.offsetTable[e]+(i&1023)]+bi.exponentTable[e],bi.floatView[0]}var ao=class{static toHalfFloat(e){return sp(e)}static fromHalfFloat(e){return rp(e)}},Ht=new z,ra=new Oe,op=0,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dc&&(e.usage=this.usage),e}};var lo=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var co=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ap=0,Xn=new lt,vc=new qt,Js=new z,Cn=new Yn,qr=new Yn,$t=new z,Tt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sh(e)?co:lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Cn.min,qr.min),Cn.expandByPoint($t),$t.addVectors(Cn.max,qr.max),Cn.expandByPoint($t)):(Cn.expandByPoint(qr.min),Cn.expandByPoint(qr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),$t.add(Js)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new z,l[I]=new z;let c=new z,h=new z,u=new z,f=new Oe,p=new Oe,x=new Oe,v=new z,m=new z;function d(I,S,E){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,E),h.sub(c),u.sub(c),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(N),a[I].add(v),a[S].add(v),a[E].add(v),l[I].add(m),l[S].add(m),l[E].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,S=g.length;I<S;++I){let E=g[I],N=E.start,O=E.count;for(let Q=N,le=N+O;Q<le;Q+=3)d(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let y=new z,_=new z,R=new z,T=new z;function A(I){R.fromBufferAttribute(s,I),T.copy(R);let S=a[I];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(T,S);let N=_.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,N)}for(let I=0,S=g.length;I<S;++I){let E=g[I],N=E.start,O=E.count;for(let Q=N,le=N+O;Q<le;Q+=3)A(e.getX(Q+0)),A(e.getX(Q+1)),A(e.getX(Q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new lt,xs=new oo,oa=new Xi,tu=new z,aa=new z,la=new z,ca=new z,Mc=new z,ha=new z,nu=new z,ua=new z,nt=class extends qt{constructor(e=new Tt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Mc.fromBufferAttribute(u,e),o?ha.addScaledVector(Mc,h):ha.addScaledVector(Mc.sub(t),h))}t.add(ha)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(oa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(oa,tu)===null||xs.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(r).invert(),xs.copy(e.ray).applyMatrix4(eu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=o[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=g,R=y;_<R;_+=3){let T=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);s=fa(this,d,e,n,c,h,u,T,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let g=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=fa(this,o,e,n,c,h,u,g,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=o[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=g,R=y;_<R;_+=3){let T=_,A=_+1,I=_+2;s=fa(this,d,e,n,c,h,u,T,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let g=m,y=m+1,_=m+2;s=fa(this,o,e,n,c,h,u,g,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function lp(i,e,t,n,s,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===wi,a),l===null)return null;ua.copy(a),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function fa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,aa),i.getVertexPosition(l,la),i.getVertexPosition(c,ca);let h=lp(i,e,t,n,aa,la,ca,nu);if(h){let u=new z;Vi.getBarycoord(nu,aa,la,ca,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,l,c,u,new Oe)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,l,c,u,new Oe)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Vi.getNormal(aa,la,ca,f.normal),h.face=f,h.barycoord=u}return h}var tn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function x(v,m,d,g,y,_,R,T,A,I,S){let E=_/A,N=R/I,O=_/2,Q=R/2,le=T/2,oe=A+1,he=I+1,ae=0,te=0,_e=new z;for(let Ae=0;Ae<he;Ae++){let J=Ae*N-Q;for(let Se=0;Se<oe;Se++){let Le=Se*E-O;_e[v]=Le*g,_e[m]=J*y,_e[d]=le,c.push(_e.x,_e.y,_e.z),_e[v]=0,_e[m]=0,_e[d]=T>0?1:-1,h.push(_e.x,_e.y,_e.z),u.push(Se/A),u.push(1-Ae/I),ae+=1}}for(let Ae=0;Ae<I;Ae++)for(let J=0;J<A;J++){let Se=f+J+oe*Ae,Le=f+J+oe*(Ae+1),De=f+(J+1)+oe*(Ae+1),be=f+(J+1)+oe*Ae;l.push(Se,Le,be),l.push(Le,De,be),te+=6}a.addGroup(p,te,S),p+=te,f+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function cp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var rf={clone:Cs,merge:ln},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ho=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new z,iu=new Oe,su=new Oe,en=class extends ho{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,iu,su),t.subVectors(su,iu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Ks=1,Aa=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en($s,Ks,e,t);s.layers=this.layers,this.add(s);let r=new en($s,Ks,e,t);r.layers=this.layers,this.add(r);let o=new en($s,Ks,e,t);o.layers=this.layers,this.add(o);let a=new en($s,Ks,e,t);a.layers=this.layers,this.add(a);let l=new en($s,Ks,e,t);l.layers=this.layers,this.add(l);let c=new en($s,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},uo=class extends pn{constructor(e=[],t=Es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ra=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ri});r.uniforms.tEquirect.value=t;let o=new nt(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=ii),new Aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},At=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var po=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ar=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=bn,h=bn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new lt,ru=new lt,da=[],ou=new Yn,dp=new lt,Yr=new nt,Zr=new Xi,Yi=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),ou.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(ou)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Zr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),ru.multiplyMatrices(n,js),Yr.matrixWorld=ru,Yr.raycast(e,da);for(let o=0,a=da.length;o<a;o++){let l=da[o];l.instanceId=r,l.object=this,t.push(l)}da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,al,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bc=new z,pp=new z,mp=new tt,qn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bc.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mp.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Xi,gp=new Oe(.5,.5),pa=new z,cr=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],x=r[8],v=r[9],m=r[10],d=r[11],g=r[12],y=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-o,p-h,d-x,R-g).normalize(),s[1].setComponents(c+o,p+h,d+x,R+g).normalize(),s[2].setComponents(c+a,p+u,d+v,R+y).normalize(),s[3].setComponents(c-a,p-u,d-v,R-y).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,p-f,d-m,R-_).normalize();else if(s[4].setComponents(c-l,p-f,d-m,R-_).normalize(),t===ni)s[5].setComponents(c+l,p+f,d+m,R+_).normalize();else if(t===io)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=gp.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var si=class extends pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mo=class extends pn{constructor(e,t,n=ji,s,r,o,a=bn,l=bn,c,h=tr,u=1){if(h!==tr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},go=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ri=class i extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new Oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,v=[],m=n/2,d=0;g(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(p,2));function g(){let _=new z,R=new z,T=0,A=(t-e)/n;for(let I=0;I<=r;I++){let S=[],E=I/r,N=E*(t-e)+e;for(let O=0;O<=s;O++){let Q=O/s,le=Q*l+a,oe=Math.sin(le),he=Math.cos(le);R.x=N*oe,R.y=-E*n+m,R.z=N*he,u.push(R.x,R.y,R.z),_.set(oe,A,he).normalize(),f.push(_.x,_.y,_.z),p.push(Q,1-E),S.push(x++)}v.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let E=v[S][I],N=v[S+1][I],O=v[S+1][I+1],Q=v[S][I+1];(e>0||S!==0)&&(h.push(E,N,Q),T+=3),(t>0||S!==r-1)&&(h.push(N,O,Q),T+=3)}c.addGroup(d,T,0),d+=T}function y(_){let R=x,T=new Oe,A=new z,I=0,S=_===!0?e:t,E=_===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*E,0),f.push(0,E,0),p.push(.5,.5),x++;let N=x;for(let O=0;O<=s;O++){let le=O/s*l+a,oe=Math.cos(le),he=Math.sin(le);A.x=S*he,A.y=m*E,A.z=S*oe,u.push(A.x,A.y,A.z),f.push(0,E,0),T.x=oe*.5+.5,T.y=he*.5*E+.5,p.push(T.x,T.y),x++}for(let O=0;O<s;O++){let Q=R+O,le=N+O;_===!0?h.push(le,le+1,Q):h.push(le+1,le,Q),I+=3}c.addGroup(d,I,_===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ei=class i extends Ft{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hr=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let y=new z,_=new z,R=new z;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],_),p(t[T+2],R),l(y,_,R,g)}function l(g,y,_,R){let T=R+1,A=[];for(let I=0;I<=T;I++){A[I]=[];let S=g.clone().lerp(_,I/T),E=y.clone().lerp(_,I/T),N=T-I;for(let O=0;O<=N;O++)O===0&&I===T?A[I][O]=S:A[I][O]=S.clone().lerp(E,O/N)}for(let I=0;I<T;I++)for(let S=0;S<2*(T-I)-1;S++){let E=Math.floor(S/2);S%2===0?(f(A[I][E+1]),f(A[I+1][E]),f(A[I][E])):(f(A[I][E+1]),f(A[I+1][E+1]),f(A[I+1][E]))}}function c(g){let y=new z;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(g),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let g=new z;for(let y=0;y<r.length;y+=3){g.x=r[y+0],g.y=r[y+1],g.z=r[y+2];let _=m(g)/2/Math.PI+.5,R=d(g)/Math.PI+.5;o.push(_,1-R)}x(),u()}function u(){for(let g=0;g<o.length;g+=6){let y=o[g+0],_=o[g+2],R=o[g+4],T=Math.max(y,_,R),A=Math.min(y,_,R);T>.9&&A<.1&&(y<.2&&(o[g+0]+=1),_<.2&&(o[g+2]+=1),R<.2&&(o[g+4]+=1))}}function f(g){r.push(g.x,g.y,g.z)}function p(g,y){let _=g*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function x(){let g=new z,y=new z,_=new z,R=new z,T=new Oe,A=new Oe,I=new Oe;for(let S=0,E=0;S<r.length;S+=9,E+=6){g.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),I.set(o[E+4],o[E+5]),R.copy(g).add(y).add(_).divideScalar(3);let N=m(R);v(T,E+0,g,N),v(A,E+2,y,N),v(I,E+4,_,N)}}function v(g,y,_,R){R<0&&g.x===1&&(o[y]=g.x-1),_.x===0&&_.z===0&&(o[y]=R/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},xo=class i extends hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Oe:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new lt;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ca=class extends ur{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ma=new z,Sc=new oh,wc=new oh,Tc=new oh,fr=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ma.subVectors(s[0],s[1]).add(s[0]),c=ma);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Sc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,v,m),wc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,v,m),Tc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),wc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Tc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Sc.calc(l),wc.calc(l),Tc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function au(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function xp(i,e){let t=1-i;return t*t*e}function _p(i,e){return 2*(1-i)*i*e}function yp(i,e){return i*i*e}function Qr(i,e,t,n){return xp(i,e)+_p(i,t)+yp(i,n)}function vp(i,e){let t=1-i;return t*t*t*e}function Mp(i,e){let t=1-i;return 3*t*t*i*e}function bp(i,e){return 3*(1-i)*i*i*e}function Sp(i,e){return i*i*i*e}function eo(i,e,t,n,s){return vp(i,e)+Mp(i,t)+bp(i,n)+Sp(i,s)}var _o=class extends Ln{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends Ln{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y),eo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yo=class extends Ln{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Ln{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Ln{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Ln{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(au(a,l.x,c.x,h.x,u.x),au(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:fr,CubicBezierCurve:_o,CubicBezierCurve3:Ia,EllipseCurve:ur,LineCurve:yo,LineCurve3:Pa,QuadraticBezierCurve:vo,QuadraticBezierCurve3:Mo,SplineCurve:bo}),La=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Da[s.type]().fromJSON(s))}return this}},So=class extends La{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yo(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vo(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new _o(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s),new Oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ur(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mn=class extends So{constructor(e){super(e),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new So().fromJSON(s))}return this}};function wp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=of(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Cp(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let p=i[f],x=i[f+1];p<a&&(a=p),x<l&&(l=x),p>h&&(h=p),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return wo(r,o,t,a,l,c,0),o}function of(i,e,t,n,s){let r;if(s===zp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=lu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=lu(o/n|0,i[o],i[o+1],r);return r&&dr(r,r.next)&&(Eo(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(dr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Up(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ep(i,n,s,r):Tp(i)){e.push(l.i,i.i,c.i),Eo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ap(Ss(i),e),wo(i,e,t,n,s,r,2)):o===2&&Rp(i,e,t,n,s,r):wo(Ss(i),e,t,n,s,r,1);break}}}function Tp(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=p&&$r(s,a,r,l,o,c,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ep(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),x=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),d=Lc(p,x,e,t,n),g=Lc(v,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=g;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&$r(a,h,l,u,c,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&$r(a,h,l,u,c,f,_.x,_.y)&&Pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&$r(a,h,l,u,c,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=g;){if(_.x>=p&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&$r(a,h,l,u,c,f,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ap(i,e){let t=i;do{let n=t.prev,s=t.next.next;!dr(n,s)&&lf(n,t,t.next,s)&&To(n,s)&&To(s,n)&&(e.push(n.i,t.i,s.i),Eo(t),Eo(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function Rp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bp(o,a)){let l=cf(o,a);o=Ss(o,o.next),l=Ss(l,l.next),wo(o,e,t,n,s,r,0),wo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=of(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Fp(c))}s.sort(Ip);for(let r=0;r<s.length;r++)t=Pp(s[r],t);return t}function Ip(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pp(i,e){let t=Dp(i,e);if(!t)return e;let n=cf(t,i);return Ss(n,n.next),Ss(t,t.next)}function Dp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(dr(i,t))return t;do{if(dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&af(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);To(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Lp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Lp(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Up(i,e,t,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function af(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function $r(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&af(i,e,t,n,s,r,o,a)}function Bp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Op(i,e)&&(To(i,e)&&To(e,i)&&kp(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||dr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function dr(i,e){return i.x===e.x&&i.y===e.y}function lf(i,e,t,n){let s=xa(Pt(i,e,t)),r=xa(Pt(i,e,n)),o=xa(Pt(t,n,i)),a=xa(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&ga(i,t,e)||r===0&&ga(i,n,e)||o===0&&ga(t,i,n)||a===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xa(i){return i>0?1:i<0?-1:0}function Op(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function To(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function kp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cf(i,e){let t=Uc(i.i,i.x,i.y),n=Uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lu(i,e,t,n){let s=Uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nc=class{static triangulate(e,t,n=2){return wp(e,t,n)}},ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];cu(e),hu(n,e);let o=e.length;t.forEach(cu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,hu(n,t[l]);let a=Nc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ws=class i extends Tt{constructor(e=new mn([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Vp,y,_=!1,R,T,A,I;d&&(y=d.getSpacedPoints(h),_=!0,f=!1,R=d.computeFrenetFrames(h,!1),T=new z,A=new z,I=new z),f||(m=0,p=0,x=0,v=0);let S=a.extractPoints(c),E=S.shape,N=S.holes;if(!ci.isClockWise(E)){E=E.reverse();for(let K=0,Y=N.length;K<Y;K++){let H=N[K];ci.isClockWise(H)&&(N[K]=H.reverse())}}function Q(K){let H=10000000000000001e-36,q=K[0];for(let me=1;me<=K.length;me++){let pe=me%K.length,xe=K[pe],ue=xe.x-q.x,Ce=xe.y-q.y,P=ue*ue+Ce*Ce,w=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(q.x),Math.abs(q.y)),ie=H*w*w;if(P<=ie){K.splice(pe,1),me--;continue}q=xe}}Q(E),N.forEach(Q);let le=N.length,oe=E;for(let K=0;K<le;K++){let Y=N[K];E=E.concat(Y)}function he(K,Y,H){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(Y,H)}let ae=E.length;function te(K,Y,H){let q,me,pe,xe=K.x-Y.x,ue=K.y-Y.y,Ce=H.x-K.x,P=H.y-K.y,w=xe*xe+ue*ue,ie=xe*P-ue*Ce;if(Math.abs(ie)>Number.EPSILON){let ge=Math.sqrt(w),Me=Math.sqrt(Ce*Ce+P*P),ye=Y.x-ue/ge,We=Y.y+xe/ge,Pe=H.x-P/Me,Ge=H.y+Ce/Me,L=((Pe-ye)*P-(Ge-We)*Ce)/(xe*P-ue*Ce);q=ye+xe*L-K.x,me=We+ue*L-K.y;let F=q*q+me*me;if(F<=2)return new Oe(q,me);pe=Math.sqrt(F/2)}else{let ge=!1;xe>Number.EPSILON?Ce>Number.EPSILON&&(ge=!0):xe<-Number.EPSILON?Ce<-Number.EPSILON&&(ge=!0):Math.sign(ue)===Math.sign(P)&&(ge=!0),ge?(q=-ue,me=xe,pe=Math.sqrt(w)):(q=xe,me=ue,pe=Math.sqrt(w/2))}return new Oe(q/pe,me/pe)}let _e=[];for(let K=0,Y=oe.length,H=Y-1,q=K+1;K<Y;K++,H++,q++)H===Y&&(H=0),q===Y&&(q=0),_e[K]=te(oe[K],oe[H],oe[q]);let Ae=[],J,Se=_e.concat();for(let K=0,Y=le;K<Y;K++){let H=N[K];J=[];for(let q=0,me=H.length,pe=me-1,xe=q+1;q<me;q++,pe++,xe++)pe===me&&(pe=0),xe===me&&(xe=0),J[q]=te(H[q],H[pe],H[xe]);Ae.push(J),Se=Se.concat(J)}let Le;if(m===0)Le=ci.triangulateShape(oe,N);else{let K=[],Y=[];for(let H=0;H<m;H++){let q=H/m,me=p*Math.cos(q*Math.PI/2),pe=x*Math.sin(q*Math.PI/2)+v;for(let xe=0,ue=oe.length;xe<ue;xe++){let Ce=he(oe[xe],_e[xe],pe);ke(Ce.x,Ce.y,-me),q===0&&K.push(Ce)}for(let xe=0,ue=le;xe<ue;xe++){let Ce=N[xe];J=Ae[xe];let P=[];for(let w=0,ie=Ce.length;w<ie;w++){let ge=he(Ce[w],J[w],pe);ke(ge.x,ge.y,-me),q===0&&P.push(ge)}q===0&&Y.push(P)}}Le=ci.triangulateShape(K,Y)}let De=Le.length,be=x+v;for(let K=0;K<ae;K++){let Y=f?he(E[K],Se[K],be):E[K];_?(A.copy(R.normals[0]).multiplyScalar(Y.x),T.copy(R.binormals[0]).multiplyScalar(Y.y),I.copy(y[0]).add(A).add(T),ke(I.x,I.y,I.z)):ke(Y.x,Y.y,0)}for(let K=1;K<=h;K++)for(let Y=0;Y<ae;Y++){let H=f?he(E[Y],Se[Y],be):E[Y];_?(A.copy(R.normals[K]).multiplyScalar(H.x),T.copy(R.binormals[K]).multiplyScalar(H.y),I.copy(y[K]).add(A).add(T),ke(I.x,I.y,I.z)):ke(H.x,H.y,u/h*K)}for(let K=m-1;K>=0;K--){let Y=K/m,H=p*Math.cos(Y*Math.PI/2),q=x*Math.sin(Y*Math.PI/2)+v;for(let me=0,pe=oe.length;me<pe;me++){let xe=he(oe[me],_e[me],q);ke(xe.x,xe.y,u+H)}for(let me=0,pe=N.length;me<pe;me++){let xe=N[me];J=Ae[me];for(let ue=0,Ce=xe.length;ue<Ce;ue++){let P=he(xe[ue],J[ue],q);_?ke(P.x,P.y+y[h-1].y,y[h-1].x+H):ke(P.x,P.y,u+H)}}}ce(),fe();function ce(){let K=s.length/3;if(f){let Y=0,H=ae*Y;for(let q=0;q<De;q++){let me=Le[q];Ie(me[2]+H,me[1]+H,me[0]+H)}Y=h+m*2,H=ae*Y;for(let q=0;q<De;q++){let me=Le[q];Ie(me[0]+H,me[1]+H,me[2]+H)}}else{for(let Y=0;Y<De;Y++){let H=Le[Y];Ie(H[2],H[1],H[0])}for(let Y=0;Y<De;Y++){let H=Le[Y];Ie(H[0]+ae*h,H[1]+ae*h,H[2]+ae*h)}}n.addGroup(K,s.length/3-K,0)}function fe(){let K=s.length/3,Y=0;we(oe,Y),Y+=oe.length;for(let H=0,q=N.length;H<q;H++){let me=N[H];we(me,Y),Y+=me.length}n.addGroup(K,s.length/3-K,1)}function we(K,Y){let H=K.length;for(;--H>=0;){let q=H,me=H-1;me<0&&(me=K.length-1);for(let pe=0,xe=h+m*2;pe<xe;pe++){let ue=ae*pe,Ce=ae*(pe+1),P=Y+q+ue,w=Y+me+ue,ie=Y+me+Ce,ge=Y+q+Ce;de(P,w,ie,ge)}}}function ke(K,Y,H){l.push(K),l.push(Y),l.push(H)}function Ie(K,Y,H){ve(K),ve(Y),ve(H);let q=s.length/3,me=g.generateTopUV(n,s,q-3,q-2,q-1);D(me[0]),D(me[1]),D(me[2])}function de(K,Y,H,q){ve(K),ve(Y),ve(q),ve(Y),ve(H),ve(q);let me=s.length/3,pe=g.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);D(pe[0]),D(pe[1]),D(pe[3]),D(pe[1]),D(pe[2]),D(pe[3])}function ve(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function D(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Hp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Da[s.type]().fromJSON(s)),new i(n,e.options)}},Vp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Oe(r,o),new Oe(a,l),new Oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],x=e[s*3+2],v=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Oe(o,1-l),new Oe(c,1-u),new Oe(f,1-x),new Oe(v,1-d)]:[new Oe(a,1-l),new Oe(h,1-u),new Oe(p,1-x),new Oe(m,1-d)]}};function Hp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zi=class i extends hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pr=class i extends hr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sn=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],x=[],v=[],m=[];for(let d=0;d<h;d++){let g=d*f-o;for(let y=0;y<c;y++){let _=y*u-r;x.push(_,-g,0),v.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){let y=g+c*d,_=g+c*(d+1),R=g+1+c*(d+1),T=g+1+c*d;p.push(y,_,T),p.push(_,R,T)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ao=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new z,x=new Oe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let d=0;d<n;d++){let g=d+m,y=g,_=g+n+1,R=g+n+2,T=g+1;a.push(y,_,T),a.push(_,R,T)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ai=class i extends Tt{constructor(e=new mn([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),p=f.shape,x=f.holes;ci.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=x.length;m<d;m++){let g=x[m];ci.isClockWise(g)===!0&&(x[m]=g.reverse())}let v=ci.triangulateShape(p,x);for(let m=0,d=x.length;m<d;m++){let g=x[m];p=p.concat(g)}for(let m=0,d=p.length;m<d;m++){let g=p[m];s.push(g.x,g.y,0),r.push(0,0,1),o.push(g.x,g.y)}for(let m=0,d=v.length;m<d;m++){let g=v[m],y=g[0]+u,_=g[1]+u,R=g[2]+u;n.push(y,_,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Gp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Gp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Kt=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,p=[],x=[],v=[],m=[];for(let d=0;d<=n;d++){let g=[],y=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+_,1-y),g.push(c++)}h.push(g)}for(let d=0;d<n;d++)for(let g=0;g<t;g++){let y=h[d][g+1],_=h[d][g],R=h[d+1][g],T=h[d+1][g+1];(d!==0||o>0)&&p.push(y,_,T),(d!==n-1||l<Math.PI)&&p.push(_,R,T)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gn=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,u=new z,f=new z;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let v=x/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,g=(s+1)*p+x;o.push(v,m,g),o.push(m,d,g)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ro=class i extends Tt{constructor(e=new Mo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new Oe,h=new z,u=[],f=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(p,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),g(),d()}function m(y){h=e.getPointAt(y/t,h);let _=o.normals[y],R=o.binormals[y];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,I=Math.sin(A),S=-Math.cos(A);l.x=S*_.x+I*R.x,l.y=S*_.y+I*R.y,l.z=S*_.z+I*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let R=(s+1)*(y-1)+(_-1),T=(s+1)*y+(_-1),A=(s+1)*y+_,I=(s+1)*(y-1)+_;x.push(R,T,I),x.push(T,A,I)}}function g(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Da[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bt=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ua=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _a(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fa=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cc:r=e,a=2*t-n;break;case Ic:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:o=e,l=2*n-t;break;case Ic:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,d=-f*m+2*f*v-f*x,g=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,y=(-1-p)*m+(1.5+p)*v+.5*x,_=p*m-p*v;for(let R=0;R!==a;++R)r[R]=d*o[h+R]+g*o[c+R]+y*o[l+R]+_*o[u+R];return r}},Ba=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Oa=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_a(t,this.TimeBufferType),this.values=_a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_a(e.times,Array),values:_a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Wp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ya,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Sa;var Ji=class extends Un{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=to;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="color";var za=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="number";var Va=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)In.slerpFlat(r,0,o,c-a,o,c,l);return r}},Co=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Un{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=to;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hf=new Ga,Wa=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Io=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ec=new lt,uu=new z,fu=new z,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fu),t.updateMatrixWorld(),Ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var du=new lt,Jr=new z,Ac=new z,Fc=class extends Xa{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jr),Ac.copy(n.position),Ac.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ac),n.updateMatrixWorld(),s.makeTranslation(-Jr.x,-Jr.y,-Jr.z),du.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(du,n.coordinateSystem,n.reversedDepth)}},gr=class extends mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Po=class extends ho{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bc=class extends Xa{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Bc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qa=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ah="\\[\\]\\.:\\/",Xp=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",qp="[^"+ah.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",lh),Zp=/(WCOD+)?/.source.replace("WCOD",qp),Jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Kp=new RegExp("^"+Yp+Zp+Jp+$p+"$"),jp=["material","materials","bones","map"],Oc=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=Kp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Oc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);var pu=new lt,Do=class{constructor(e,t,n=0,s=1/0){this.ray=new oo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pu),this}intersectObject(e,t=!0,n=[]){return kc(e,this,n,t),n.sort(mu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)kc(e[s],this,n,t);return n.sort(mu),n}};function mu(i,e){return i.distance-e.distance}function kc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)kc(r[o],e,t,!0)}}function ch(i,e,t,n){let s=Qp(n);switch(t){case Kc:return i*e;case al:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(e,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(e,8)/2;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Ll:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case oi:case Yc:return{byteLength:1,components:1};case yr:case Zc:case Qi:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case ji:case sl:case ai:return{byteLength:4,components:1};case Jc:case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Uf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function om(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Im=`#define PI 3.141592653589793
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
} // validated`,Pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,r0=`struct PhysicalMaterial {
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
}`,o0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:am,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:fm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:_m,bsdfs:ym,iridescence_fragment:vm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Tm,color_fragment:Em,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Im,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Fm,colorspace_fragment:Bm,colorspace_pars_fragment:Om,envmap_fragment:km,envmap_common_pars_fragment:zm,envmap_pars_fragment:Vm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:Jm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:e0,lights_toon_pars_fragment:t0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:o0,lights_fragment_maps:a0,lights_fragment_end:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:f0,map_fragment:d0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:_0,morphinstance_vertex:y0,morphcolor_vertex:v0,morphnormal_vertex:M0,morphtarget_pars_vertex:b0,morphtarget_vertex:S0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:E0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:L0,opaque_fragment:U0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:B0,dithering_fragment:O0,dithering_pars_fragment:k0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:G0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:Z0,skinnormal_vertex:J0,specularmap_fragment:$0,specularmap_pars_fragment:K0,tonemapping_fragment:j0,tonemapping_pars_fragment:Q0,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:fg,depth_frag:dg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:_g,linedashed_frag:yg,meshbasic_vert:vg,meshbasic_frag:Mg,meshlambert_vert:bg,meshlambert_frag:Sg,meshmatcap_vert:wg,meshmatcap_frag:Tg,meshnormal_vert:Eg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Ig,meshphysical_frag:Pg,meshtoon_vert:Dg,meshtoon_frag:Lg,points_vert:Ug,points_frag:Ng,shadow_vert:Fg,shadow_frag:Bg,sprite_vert:Og,sprite_frag:kg},Ve={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},fi={basic:{uniforms:ln([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:ln([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:ln([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:ln([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:ln([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:ln([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:ln([Ve.points,Ve.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:ln([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:ln([Ve.common,Ve.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:ln([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:ln([Ve.sprite,Ve.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:ln([Ve.common,Ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:ln([Ve.lights,Ve.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};fi.physical={uniforms:ln([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var kl={r:0,b:0,g:0},Is=new Pn,zg=new lt;function Vg(i,e,t,n,s,r,o){let a=new Qe(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function x(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1,R=x(y);R===null?d(a,l):R&&R.isColor&&(d(R,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let R=x(_);R&&(R.isCubeTexture||R.mapping===Lo)?(h===void 0&&(h=new nt(new tn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Cs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(_.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(Is)),h.material.toneMapped=ft.getTransfer(R.colorSpace)!==xt,(u!==R||f!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new nt(new Sn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Cs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ft.getTransfer(R.colorSpace)!==xt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,_){y.getRGB(kl,rh(i)),n.buffers.color.setClear(kl.r,kl.g,kl.b,_,o)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:v,addToRenderList:m,dispose:g}}function Hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,N,O,Q,le){let oe=!1,he=u(Q,O,N);r!==he&&(r=he,c(r.object)),oe=p(E,Q,O,le),oe&&x(E,Q,O,le),le!==null&&e.update(le,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,_(E,N,O,Q),le!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,N,O){let Q=O.wireframe===!0,le=n[E.id];le===void 0&&(le={},n[E.id]=le);let oe=le[N.id];oe===void 0&&(oe={},le[N.id]=oe);let he=oe[Q];return he===void 0&&(he=f(l()),oe[Q]=he),he}function f(E){let N=[],O=[],Q=[];for(let le=0;le<t;le++)N[le]=0,O[le]=0,Q[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:Q,object:E,attributes:{},index:null}}function p(E,N,O,Q){let le=r.attributes,oe=N.attributes,he=0,ae=O.getAttributes();for(let te in ae)if(ae[te].location>=0){let Ae=le[te],J=oe[te];if(J===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),Ae===void 0||Ae.attribute!==J||J&&Ae.data!==J.data)return!0;he++}return r.attributesNum!==he||r.index!==Q}function x(E,N,O,Q){let le={},oe=N.attributes,he=0,ae=O.getAttributes();for(let te in ae)if(ae[te].location>=0){let Ae=oe[te];Ae===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(Ae=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(Ae=E.instanceColor));let J={};J.attribute=Ae,Ae&&Ae.data&&(J.data=Ae.data),le[te]=J,he++}r.attributes=le,r.attributesNum=he,r.index=Q}function v(){let E=r.newAttributes;for(let N=0,O=E.length;N<O;N++)E[N]=0}function m(E){d(E,0)}function d(E,N){let O=r.newAttributes,Q=r.enabledAttributes,le=r.attributeDivisors;O[E]=1,Q[E]===0&&(i.enableVertexAttribArray(E),Q[E]=1),le[E]!==N&&(i.vertexAttribDivisor(E,N),le[E]=N)}function g(){let E=r.newAttributes,N=r.enabledAttributes;for(let O=0,Q=N.length;O<Q;O++)N[O]!==E[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function y(E,N,O,Q,le,oe,he){he===!0?i.vertexAttribIPointer(E,N,O,le,oe):i.vertexAttribPointer(E,N,O,Q,le,oe)}function _(E,N,O,Q){v();let le=Q.attributes,oe=O.getAttributes(),he=N.defaultAttributeValues;for(let ae in oe){let te=oe[ae];if(te.location>=0){let _e=le[ae];if(_e===void 0&&(ae==="instanceMatrix"&&E.instanceMatrix&&(_e=E.instanceMatrix),ae==="instanceColor"&&E.instanceColor&&(_e=E.instanceColor)),_e!==void 0){let Ae=_e.normalized,J=_e.itemSize,Se=e.get(_e);if(Se===void 0)continue;let Le=Se.buffer,De=Se.type,be=Se.bytesPerElement,ce=De===i.INT||De===i.UNSIGNED_INT||_e.gpuType===sl;if(_e.isInterleavedBufferAttribute){let fe=_e.data,we=fe.stride,ke=_e.offset;if(fe.isInstancedInterleavedBuffer){for(let Ie=0;Ie<te.locationSize;Ie++)d(te.location+Ie,fe.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ie=0;Ie<te.locationSize;Ie++)m(te.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let Ie=0;Ie<te.locationSize;Ie++)y(te.location+Ie,J/te.locationSize,De,Ae,we*be,(ke+J/te.locationSize*Ie)*be,ce)}else{if(_e.isInstancedBufferAttribute){for(let fe=0;fe<te.locationSize;fe++)d(te.location+fe,_e.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let fe=0;fe<te.locationSize;fe++)m(te.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let fe=0;fe<te.locationSize;fe++)y(te.location+fe,J/te.locationSize,De,Ae,J*be,J/te.locationSize*fe*be,ce)}}else if(he!==void 0){let Ae=he[ae];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(te.location,Ae);break;case 3:i.vertexAttrib3fv(te.location,Ae);break;case 4:i.vertexAttrib4fv(te.location,Ae);break;default:i.vertexAttrib1fv(te.location,Ae)}}}}g()}function R(){I();for(let E in n){let N=n[E];for(let O in N){let Q=N[O];for(let le in Q)h(Q[le].object),delete Q[le];delete N[O]}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let N=n[E.id];for(let O in N){let Q=N[O];for(let le in Q)h(Q[le].object),delete Q[le];delete N[O]}delete n[E.id]}function A(E){for(let N in n){let O=n[N];if(O[E.id]===void 0)continue;let Q=O[E.id];for(let le in Q)h(Q[le].object),delete Q[le];delete O[E.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function Gg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*f[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==oi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ai&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function Xg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let g=r?0:n,y=g*4,_=d.clippingState||null;l.value=_,_=h(x,f,y,p);for(let R=0;R!==y;++R)_[R]=t[R];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let d=p+v*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=p;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(g,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function qg(i){let e=new WeakMap;function t(o,a){return a===_r?o.mapping=Es:a===nl&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_r||a===nl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ra(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wr=4,uf=[.125,.215,.35,.446,.526,.582],Ls=20,hh=new Po,ff=new Qe,uh=null,fh=0,dh=0,ph=!1,Ds=(1+Math.sqrt(5))/2,Sr=1/Ds,df=[new z(-Ds,Sr,0),new z(Ds,Sr,0),new z(-Sr,0,Ds),new z(Sr,0,Ds),new z(0,Ds,-Sr),new z(0,Ds,Sr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Yg=new z,Er=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yg}=r;uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,fh,dh),this._renderer.xr.enabled=ph,e.scissorTest=!1,zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Qi,format:wn,colorSpace:bs,depthBuffer:!1},s=pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=Jg(r,e,t)}return s}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,hh)}_sceneToCubeUV(e,t,n,s,r){let l=new en(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(ff),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Yt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new nt(new tn,v),d=!1,g=e.background;g?g.isColor&&(v.color.copy(g),e.background=null,d=!0):(v.color.copy(ff),d=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;zl(s,_*R,y>2?R:0,R,R),u.setRenderTarget(s),d&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Es||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;zl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=df[(s-r-1)%df.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ls-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);let d=[],g=0;for(let A=0;A<Ls;++A){let I=A/v,S=Math.exp(-I*I/2);d.push(S),A===0?g+=S:A<m&&(g+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/g;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-n;let _=this._sizeLods[s],R=3*_*(s>y-wr?s-y+wr:0),T=4*(this._cubeSize-_);zl(t,R,T,3*_,2*_),l.setRenderTarget(t),l.render(u,hh)}};function Zg(i){let e=[],t=[],n=[],s=i,r=i-wr+1+uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-wr?l=uf[o-i+wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,d=1,g=new Float32Array(v*x*p),y=new Float32Array(m*x*p),_=new Float32Array(d*x*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,I=T>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];g.set(S,v*x*T),y.set(f,m*x*T);let E=[T,T,T,T,T,T];_.set(E,d*x*T)}let R=new Tt;R.setAttribute("position",new Rt(g,v)),R.setAttribute("uv",new Rt(y,m)),R.setAttribute("faceIndex",new Rt(_,d)),e.push(R),s>wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pf(i,e,t){let n=new hi(i,e,t);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jg(i,e,t){let n=new Float32Array(Ls),s=new z(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function mf(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function gf(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function wh(){return`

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
	`}function $g(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_r||l===nl,h=l===Es||l===As;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Er(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Er(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Kg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let g=p.array;v=p.version;for(let y=0,_=g.length;y<_;y+=3){let R=g[y+0],T=g[y+1],A=g[y+2];f.push(R,T,T,A,A,R)}}else if(x!==void 0){let g=x.array;v=x.version;for(let y=0,_=g.length/3-1;y<_;y+=3){let R=y+0,T=y+1,A=y+2;f.push(R,T,T,A,A,R)}}else return;let m=new(sh(f)?co:lo)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Qg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*o,x),t.update(p,n,x))}function h(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function u(f,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,x);let d=0;for(let g=0;g<x;g++)d+=p[g]*v[g];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function e1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function t1(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],y=0;p===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*R*4*u),A=new ro(T,_,R,u);A.type=ai,A.needsUpdate=!0;let I=y*4;for(let E=0;E<u;E++){let N=m[E],O=d[E],Q=g[E],le=_*R*4*E;for(let oe=0;oe<N.count;oe++){let he=oe*I;p===!0&&(s.fromBufferAttribute(N,oe),T[le+he+0]=s.x,T[le+he+1]=s.y,T[le+he+2]=s.z,T[le+he+3]=0),x===!0&&(s.fromBufferAttribute(O,oe),T[le+he+4]=s.x,T[le+he+5]=s.y,T[le+he+6]=s.z,T[le+he+7]=0),v===!0&&(s.fromBufferAttribute(Q,oe),T[le+he+8]=s.x,T[le+he+9]=s.y,T[le+he+10]=s.z,T[le+he+11]=Q.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Oe(_,R)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function n1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Nf=new pn,xf=new mo(1,1),Ff=new ro,Bf=new Ea,Of=new uo,_f=[],yf=[],vf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function Ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gl(i,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function i1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function a1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),Jt(t,n)}}function l1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),Jt(t,n)}}function c1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),Jt(t,n)}}function h1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function p1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function _1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xf.compareFunction=th,r=xf):r=Nf,t.setTexture2D(e||r,s)}function y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function v1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Of,s)}function M1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ff,s)}function b1(i){switch(i){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return o1;case 35674:return a1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return M1}}function S1(i,e){i.uniform1fv(this.addr,e)}function w1(i,e){let t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function T1(i,e){let t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function E1(i,e){let t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function A1(i,e){let t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function R1(i,e){let t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function C1(i,e){let t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function I1(i,e){i.uniform1iv(this.addr,e)}function P1(i,e){i.uniform2iv(this.addr,e)}function D1(i,e){i.uniform3iv(this.addr,e)}function L1(i,e){i.uniform4iv(this.addr,e)}function U1(i,e){i.uniform1uiv(this.addr,e)}function N1(i,e){i.uniform2uiv(this.addr,e)}function F1(i,e){i.uniform3uiv(this.addr,e)}function B1(i,e){i.uniform4uiv(this.addr,e)}function O1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Nf,r[o])}function k1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bf,r[o])}function z1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Of,r[o])}function V1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ff,r[o])}function H1(i){switch(i){case 5126:return S1;case 35664:return w1;case 35665:return T1;case 35666:return E1;case 35674:return A1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return I1;case 35667:case 35671:return P1;case 35668:case 35672:return D1;case 35669:case 35673:return L1;case 5125:return U1;case 36294:return N1;case 36295:return F1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return V1}}var gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b1(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H1(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Sf(i,e){i.seq.push(e),i.map[e.id]=e}function G1(i,e,t){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),o=mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sf(t,c===void 0?new gh(a,i,e):new xh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new _h(a),Sf(t,u)),t=u}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);G1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var W1=37297,X1=0;function q1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Tf=new tt;function Y1(i){ft._getMatrix(Tf,ft.workingColorSpace,i);let e=`mat3( ${Tf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case no:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q1(i.getShaderSource(e),a)}else return r}function Z1(i,e){let t=Y1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function J1(i,e){let t;switch(e){case Ou:t="Linear";break;case ku:t="Reinhard";break;case zu:t="Cineon";break;case tl:t="ACESFilmic";break;case Hu:t="AgX";break;case Gu:t="Neutral";break;case Vu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new z;function $1(){ft.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function j1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ko(i){return i!==""}function Af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(ex,nx)}var tx=new Map;function nx(i,e){let t=it[e];if(t===void 0){let n=tx.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yh(t)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(i){return i.replace(ix,sx)}function sx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function rx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ya?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function ox(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case As:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ax(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function lx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xc:e="ENVMAP_BLENDING_MULTIPLY";break;case Fu:e="ENVMAP_BLENDING_MIX";break;case Bu:e="ENVMAP_BLENDING_ADD";break}return e}function cx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=rx(t),c=ox(t),h=ax(t),u=lx(t),f=cx(t),p=K1(t),x=j1(r),v=s.createProgram(),m,d,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ko).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ko).join(`
`),d.length>0&&(d+=`
`)):(m=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),d=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?it.tonemapping_pars_fragment:"",t.toneMapping!==Ci?J1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Z1("linearToOutputTexel",t.outputColorSpace),$1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=yh(o),o=Af(o,t),o=Rf(o,t),a=yh(a),a=Af(a,t),a=Rf(a,t),o=Cf(o),a=Cf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=g+m+o,_=g+d+a,R=wf(s,s.VERTEX_SHADER,y),T=wf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,R),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(N){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",Q=s.getShaderInfoLog(R)||"",le=s.getShaderInfoLog(T)||"",oe=O.trim(),he=Q.trim(),ae=le.trim(),te=!0,_e=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,T);else{let Ae=Ef(s,R,"vertex"),J=Ef(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+oe+`
`+Ae+`
`+J)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(he===""||ae==="")&&(_e=!1);_e&&(N.diagnostics={runnable:te,programLog:oe,vertexShader:{log:he,prefix:m},fragmentShader:{log:ae,prefix:d}})}s.deleteShader(R),s.deleteShader(T),I=new Tr(s,v),S=Q1(s,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,W1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}var ux=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mh(e),t.set(e,n)),n}},Mh=class{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}};function fx(i,e,t,n,s,r,o){let a=new rr,l=new vh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,E,N,O,Q){let le=O.fog,oe=Q.geometry,he=S.isMeshStandardMaterial?O.environment:null,ae=(S.isMeshStandardMaterial?t:e).get(S.envMap||he),te=ae&&ae.mapping===Lo?ae.image.height:null,_e=x[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Ae=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,J=Ae!==void 0?Ae.length:0,Se=0;oe.morphAttributes.position!==void 0&&(Se=1),oe.morphAttributes.normal!==void 0&&(Se=2),oe.morphAttributes.color!==void 0&&(Se=3);let Le,De,be,ce;if(_e){let Ze=fi[_e];Le=Ze.vertexShader,De=Ze.fragmentShader}else Le=S.vertexShader,De=S.fragmentShader,l.update(S),be=l.getVertexShaderID(S),ce=l.getFragmentShaderID(S);let fe=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ke=Q.isInstancedMesh===!0,Ie=Q.isBatchedMesh===!0,de=!!S.map,ve=!!S.matcap,D=!!ae,K=!!S.aoMap,Y=!!S.lightMap,H=!!S.bumpMap,q=!!S.normalMap,me=!!S.displacementMap,pe=!!S.emissiveMap,xe=!!S.metalnessMap,ue=!!S.roughnessMap,Ce=S.anisotropy>0,P=S.clearcoat>0,w=S.dispersion>0,ie=S.iridescence>0,ge=S.sheen>0,Me=S.transmission>0,ye=Ce&&!!S.anisotropyMap,We=P&&!!S.clearcoatMap,Pe=P&&!!S.clearcoatNormalMap,Ge=P&&!!S.clearcoatRoughnessMap,L=ie&&!!S.iridescenceMap,F=ie&&!!S.iridescenceThicknessMap,B=ge&&!!S.sheenColorMap,V=ge&&!!S.sheenRoughnessMap,W=!!S.specularMap,G=!!S.specularColorMap,C=!!S.specularIntensityMap,M=Me&&!!S.transmissionMap,U=Me&&!!S.thicknessMap,X=!!S.gradientMap,$=!!S.alphaMap,j=S.alphaTest>0,ne=!!S.alphaHash,Te=!!S.extensions,Ue=Ci;S.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let Xe={shaderID:_e,shaderType:S.type,shaderName:S.name,vertexShader:Le,fragmentShader:De,defines:S.defines,customVertexShaderID:be,customFragmentShaderID:ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&Q._colorsTexture!==null,instancing:ke,instancingColor:ke&&Q.instanceColor!==null,instancingMorph:ke&&Q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:bs,alphaToCoverage:!!S.alphaToCoverage,map:de,matcap:ve,envMap:D,envMapMode:D&&ae.mapping,envMapCubeUVHeight:te,aoMap:K,lightMap:Y,bumpMap:H,normalMap:q,displacementMap:f&&me,emissiveMap:pe,normalMapObjectSpace:q&&S.normalMapType===Yu,normalMapTangentSpace:q&&S.normalMapType===eh,metalnessMap:xe,roughnessMap:ue,anisotropy:Ce,anisotropyMap:ye,clearcoat:P,clearcoatMap:We,clearcoatNormalMap:Pe,clearcoatRoughnessMap:Ge,dispersion:w,iridescence:ie,iridescenceMap:L,iridescenceThicknessMap:F,sheen:ge,sheenColorMap:B,sheenRoughnessMap:V,specularMap:W,specularColorMap:G,specularIntensityMap:C,transmission:Me,transmissionMap:M,thicknessMap:U,gradientMap:X,opaque:S.transparent===!1&&S.blending===vs&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:j,alphaHash:ne,combine:S.combine,mapUv:de&&v(S.map.channel),aoMapUv:K&&v(S.aoMap.channel),lightMapUv:Y&&v(S.lightMap.channel),bumpMapUv:H&&v(S.bumpMap.channel),normalMapUv:q&&v(S.normalMap.channel),displacementMapUv:me&&v(S.displacementMap.channel),emissiveMapUv:pe&&v(S.emissiveMap.channel),metalnessMapUv:xe&&v(S.metalnessMap.channel),roughnessMapUv:ue&&v(S.roughnessMap.channel),anisotropyMapUv:ye&&v(S.anisotropyMap.channel),clearcoatMapUv:We&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:L&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:F&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:B&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:V&&v(S.sheenRoughnessMap.channel),specularMapUv:W&&v(S.specularMap.channel),specularColorMapUv:G&&v(S.specularColorMap.channel),specularIntensityMapUv:C&&v(S.specularIntensityMap.channel),transmissionMapUv:M&&v(S.transmissionMap.channel),thicknessMapUv:U&&v(S.thicknessMap.channel),alphaMapUv:$&&v(S.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(q||Ce),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!oe.attributes.uv&&(de||$),fog:!!le,useFog:S.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:Q.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Se,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:de&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&ft.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===an,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function d(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)E.push(N),E.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(g(E,S),y(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function g(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function y(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let E=x[S.type],N;if(E){let O=fi[E];N=rf.clone(O.uniforms)}else N=S.uniforms;return N}function R(S,E){let N;for(let O=0,Q=h.length;O<Q;O++){let le=h[O];if(le.cacheKey===E){N=le,++N.usedTimes;break}}return N===void 0&&(N=new hx(i,E,S,r),h.push(N)),N}function T(S){if(--S.usedTimes===0){let E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function dx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function px(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,x,v,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function a(u,f,p,x,v,m){let d=o(u,f,p,x,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,x,v,m){let d=o(u,f,p,x,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||px),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function mx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Df,i.set(n,[o])):s>=r.length?(o=new Df,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Qe};break;case"SpotLight":t={position:new z,direction:new z,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _x=0;function yx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vx(i){let e=new gx,t=xx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new lt,o=new lt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,v=0,m=0,d=0,g=0,y=0,_=0,R=0,T=0,A=0;c.sort(yx);for(let S=0,E=c.length;S<E;S++){let N=c[S],O=N.color,Q=N.intensity,le=N.distance,oe=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=O.r*Q,u+=O.g*Q,f+=O.b*Q;else if(N.isLightProbe){for(let he=0;he<9;he++)n.probe[he].addScaledVector(N.sh.coefficients[he],Q);A++}else if(N.isDirectionalLight){let he=e.get(N);if(he.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ae=N.shadow,te=t.get(N);te.shadowIntensity=ae.intensity,te.shadowBias=ae.bias,te.shadowNormalBias=ae.normalBias,te.shadowRadius=ae.radius,te.shadowMapSize=ae.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=oe,n.directionalShadowMatrix[p]=N.shadow.matrix,g++}n.directional[p]=he,p++}else if(N.isSpotLight){let he=e.get(N);he.position.setFromMatrixPosition(N.matrixWorld),he.color.copy(O).multiplyScalar(Q),he.distance=le,he.coneCos=Math.cos(N.angle),he.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),he.decay=N.decay,n.spot[v]=he;let ae=N.shadow;if(N.map&&(n.spotLightMap[R]=N.map,R++,ae.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[v]=ae.matrix,N.castShadow){let te=t.get(N);te.shadowIntensity=ae.intensity,te.shadowBias=ae.bias,te.shadowNormalBias=ae.normalBias,te.shadowRadius=ae.radius,te.shadowMapSize=ae.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=oe,_++}v++}else if(N.isRectAreaLight){let he=e.get(N);he.color.copy(O).multiplyScalar(Q),he.halfWidth.set(N.width*.5,0,0),he.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=he,m++}else if(N.isPointLight){let he=e.get(N);if(he.color.copy(N.color).multiplyScalar(N.intensity),he.distance=N.distance,he.decay=N.decay,N.castShadow){let ae=N.shadow,te=t.get(N);te.shadowIntensity=ae.intensity,te.shadowBias=ae.bias,te.shadowNormalBias=ae.normalBias,te.shadowRadius=ae.radius,te.shadowMapSize=ae.mapSize,te.shadowCameraNear=ae.camera.near,te.shadowCameraFar=ae.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=oe,n.pointShadowMatrix[x]=N.shadow.matrix,y++}n.point[x]=he,x++}else if(N.isHemisphereLight){let he=e.get(N);he.skyColor.copy(N.color).multiplyScalar(Q),he.groundColor.copy(N.groundColor).multiplyScalar(Q),n.hemi[d]=he,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==g||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==R||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=p,I.pointLength=x,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=g,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=R,I.numLightProbes=A,n.version=_x++)}function l(c,h){let u=0,f=0,p=0,x=0,v=0,m=h.matrixWorldInverse;for(let d=0,g=c.length;d<g;d++){let y=c[d];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Lf(i){let e=new vx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Mx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lf(i),e.set(s,[a])):r>=o.length?(a=new Lf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function wx(i,e,t){let n=new cr,s=new Oe,r=new Oe,o=new gt,a=new Ua({depthPacking:qu}),l=new Na,c={},h=t.maxTextureSize,u={[wi]:nn,[nn]:wi,[an]:an},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:bx,fragmentShader:Sx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Tt;x.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let d=this.type;this.render=function(T,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ri),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Q=d!==ui&&this.type===ui,le=d===ui&&this.type!==ui;for(let oe=0,he=T.length;oe<he;oe++){let ae=T[oe],te=ae.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let _e=te.getFrameExtents();if(s.multiply(_e),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_e.x),s.x=r.x*_e.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_e.y),s.y=r.y*_e.y,te.mapSize.y=r.y)),te.map===null||Q===!0||le===!0){let J=this.type!==ui?{minFilter:bn,magFilter:bn}:{};te.map!==null&&te.map.dispose(),te.map=new hi(s.x,s.y,J),te.map.texture.name=ae.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let Ae=te.getViewportCount();for(let J=0;J<Ae;J++){let Se=te.getViewport(J);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),O.viewport(o),te.updateMatrices(ae,J),n=te.getFrustum(),_(A,I,te.camera,ae,this.type)}te.isPointLightShadow!==!0&&this.type===ui&&g(te,I),te.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,E,N)};function g(T,A){let I=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,I,p,v,null)}function y(T,A,I,S){let E=null,N=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)E=N;else if(E=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=E.uuid,Q=A.uuid,le=c[O];le===void 0&&(le={},c[O]=le);let oe=le[Q];oe===void 0&&(oe=E.clone(),le[Q]=oe,A.addEventListener("dispose",R)),E=oe}if(E.visible=A.visible,E.wireframe=A.wireframe,S===ui?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=I}return E}function _(T,A,I,S,E){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let Q=e.update(T),le=T.material;if(Array.isArray(le)){let oe=Q.groups;for(let he=0,ae=oe.length;he<ae;he++){let te=oe[he],_e=le[te.materialIndex];if(_e&&_e.visible){let Ae=y(T,_e,S,E);T.onBeforeShadow(i,T,A,I,Q,Ae,te),i.renderBufferDirect(I,null,Q,Ae,T,te),T.onAfterShadow(i,T,A,I,Q,Ae,te)}}}else if(le.visible){let oe=y(T,le,S,E);T.onBeforeShadow(i,T,A,I,Q,oe,null),i.renderBufferDirect(I,null,Q,oe,T,null),T.onAfterShadow(i,T,A,I,Q,oe,null)}}let O=T.children;for(let Q=0,le=O.length;Q<le;Q++)_(O[Q],A,I,S,E)}function R(T){T.target.removeEventListener("dispose",R);for(let I in c){let S=c[I],E=T.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var Tx={[Za]:Ja,[$a]:Qa,[Ka]:el,[Ms]:ja,[Ja]:Za,[Qa]:$a,[el]:Ka,[ja]:Ms};function Ex(i,e){function t(){let M=!1,U=new gt,X=null,$=new gt(0,0,0,0);return{setMask:function(j){X!==j&&!M&&(i.colorMask(j,j,j,j),X=j)},setLocked:function(j){M=j},setClear:function(j,ne,Te,Ue,Xe){Xe===!0&&(j*=Ue,ne*=Ue,Te*=Ue),U.set(j,ne,Te,Ue),$.equals(U)===!1&&(i.clearColor(j,ne,Te,Ue),$.copy(U))},reset:function(){M=!1,X=null,$.set(-1,0,0,0)}}}function n(){let M=!1,U=!1,X=null,$=null,j=null;return{setReversed:function(ne){if(U!==ne){let Te=e.get("EXT_clip_control");ne?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),U=ne;let Ue=j;j=null,this.setClear(Ue)}},getReversed:function(){return U},setTest:function(ne){ne?fe(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ne){X!==ne&&!M&&(i.depthMask(ne),X=ne)},setFunc:function(ne){if(U&&(ne=Tx[ne]),$!==ne){switch(ne){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ne}},setLocked:function(ne){M=ne},setClear:function(ne){j!==ne&&(U&&(ne=1-ne),i.clearDepth(ne),j=ne)},reset:function(){M=!1,X=null,$=null,j=null,U=!1}}}function s(){let M=!1,U=null,X=null,$=null,j=null,ne=null,Te=null,Ue=null,Xe=null;return{setTest:function(Ze){M||(Ze?fe(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ze){U!==Ze&&!M&&(i.stencilMask(Ze),U=Ze)},setFunc:function(Ze,ct,ut){(X!==Ze||$!==ct||j!==ut)&&(i.stencilFunc(Ze,ct,ut),X=Ze,$=ct,j=ut)},setOp:function(Ze,ct,ut){(ne!==Ze||Te!==ct||Ue!==ut)&&(i.stencilOp(Ze,ct,ut),ne=Ze,Te=ct,Ue=ut)},setLocked:function(Ze){M=Ze},setClear:function(Ze){Xe!==Ze&&(i.clearStencil(Ze),Xe=Ze)},reset:function(){M=!1,U=null,X=null,$=null,j=null,ne=null,Te=null,Ue=null,Xe=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,g=null,y=null,_=null,R=null,T=null,A=new Qe(0,0,0),I=0,S=!1,E=null,N=null,O=null,Q=null,le=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),he=!1,ae=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(te)[1]),he=ae>=1):te.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),he=ae>=2);let _e=null,Ae={},J=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Le=new gt().fromArray(J),De=new gt().fromArray(Se);function be(M,U,X,$){let j=new Uint8Array(4),ne=i.createTexture();i.bindTexture(M,ne),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<X;Te++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(U+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return ne}let ce={};ce[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Ms),H(!1),q(zc),fe(i.CULL_FACE),K(Ri);function fe(M){h[M]!==!0&&(i.enable(M),h[M]=!0)}function we(M){h[M]!==!1&&(i.disable(M),h[M]=!1)}function ke(M,U){return u[M]!==U?(i.bindFramebuffer(M,U),u[M]=U,M===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=U),M===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=U),!0):!1}function Ie(M,U){let X=p,$=!1;if(M){X=f.get(U),X===void 0&&(X=[],f.set(U,X));let j=M.textures;if(X.length!==j.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Te=j.length;ne<Te;ne++)X[ne]=i.COLOR_ATTACHMENT0+ne;X.length=j.length,$=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,$=!0);$&&i.drawBuffers(X)}function de(M){return x!==M?(i.useProgram(M),x=M,!0):!1}let ve={[Gi]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[vu]:i.FUNC_REVERSE_SUBTRACT};ve[Mu]=i.MIN,ve[bu]=i.MAX;let D={[Su]:i.ZERO,[wu]:i.ONE,[Tu]:i.SRC_COLOR,[va]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function K(M,U,X,$,j,ne,Te,Ue,Xe,Ze){if(M===Ri){v===!0&&(we(i.BLEND),v=!1);return}if(v===!1&&(fe(i.BLEND),v=!0),M!==_u){if(M!==m||Ze!==S){if((d!==Gi||_!==Gi)&&(i.blendEquation(i.FUNC_ADD),d=Gi,_=Gi),Ze)switch(M){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hc:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}else switch(M){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}g=null,y=null,R=null,T=null,A.set(0,0,0),I=0,m=M,S=Ze}return}j=j||U,ne=ne||X,Te=Te||$,(U!==d||j!==_)&&(i.blendEquationSeparate(ve[U],ve[j]),d=U,_=j),(X!==g||$!==y||ne!==R||Te!==T)&&(i.blendFuncSeparate(D[X],D[$],D[ne],D[Te]),g=X,y=$,R=ne,T=Te),(Ue.equals(A)===!1||Xe!==I)&&(i.blendColor(Ue.r,Ue.g,Ue.b,Xe),A.copy(Ue),I=Xe),m=M,S=!1}function Y(M,U){M.side===an?we(i.CULL_FACE):fe(i.CULL_FACE);let X=M.side===nn;U&&(X=!X),H(X),M.blending===vs&&M.transparent===!1?K(Ri):K(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),o.setFunc(M.depthFunc),o.setTest(M.depthTest),o.setMask(M.depthWrite),r.setMask(M.colorWrite);let $=M.stencilWrite;a.setTest($),$&&(a.setMask(M.stencilWriteMask),a.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),a.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),pe(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(M){E!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),E=M)}function q(M){M!==gu?(fe(i.CULL_FACE),M!==N&&(M===zc?i.cullFace(i.BACK):M===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),N=M}function me(M){M!==O&&(he&&i.lineWidth(M),O=M)}function pe(M,U,X){M?(fe(i.POLYGON_OFFSET_FILL),(Q!==U||le!==X)&&(i.polygonOffset(U,X),Q=U,le=X)):we(i.POLYGON_OFFSET_FILL)}function xe(M){M?fe(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function ue(M){M===void 0&&(M=i.TEXTURE0+oe-1),_e!==M&&(i.activeTexture(M),_e=M)}function Ce(M,U,X){X===void 0&&(_e===null?X=i.TEXTURE0+oe-1:X=_e);let $=Ae[X];$===void 0&&($={type:void 0,texture:void 0},Ae[X]=$),($.type!==M||$.texture!==U)&&(_e!==X&&(i.activeTexture(X),_e=X),i.bindTexture(M,U||ce[M]),$.type=M,$.texture=U)}function P(){let M=Ae[_e];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ge(){try{i.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Me(){try{i.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Pe(){try{i.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Ge(){try{i.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function L(){try{i.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function F(){try{i.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function B(M){Le.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),Le.copy(M))}function V(M){De.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),De.copy(M))}function W(M,U){let X=c.get(U);X===void 0&&(X=new WeakMap,c.set(U,X));let $=X.get(M);$===void 0&&($=i.getUniformBlockIndex(U,M.name),X.set(M,$))}function G(M,U){let $=c.get(U).get(M);l.get(U)!==$&&(i.uniformBlockBinding(U,$,M.__bindingPointIndex),l.set(U,$))}function C(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},_e=null,Ae={},u={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,g=null,y=null,_=null,R=null,T=null,A=new Qe(0,0,0),I=0,S=!1,E=null,N=null,O=null,Q=null,le=null,Le.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:we,bindFramebuffer:ke,drawBuffers:Ie,useProgram:de,setBlending:K,setMaterial:Y,setFlipSided:H,setCullFace:q,setLineWidth:me,setPolygonOffset:pe,setScissorTest:xe,activeTexture:ue,bindTexture:Ce,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:ie,texImage2D:L,texImage3D:F,updateUBOMapping:W,uniformBlockBinding:G,texStorage2D:Pe,texStorage3D:Ge,texSubImage2D:ge,texSubImage3D:Me,compressedTexSubImage2D:ye,compressedTexSubImage3D:We,scissor:B,viewport:V,reset:C}}function Ax(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return p?new OffscreenCanvas(P,w):so("canvas")}function v(P,w,ie){let ge=1,Me=Ce(P);if((Me.width>ie||Me.height>ie)&&(ge=ie/Math.max(Me.width,Me.height)),ge<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ye=Math.floor(ge*Me.width),We=Math.floor(ge*Me.height);u===void 0&&(u=x(ye,We));let Pe=w?x(ye,We):u;return Pe.width=ye,Pe.height=We,Pe.getContext("2d").drawImage(P,0,0,ye,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+ye+"x"+We+")."),Pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function g(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,w,ie,ge,Me=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye=w;if(w===i.RED&&(ie===i.FLOAT&&(ye=i.R32F),ie===i.HALF_FLOAT&&(ye=i.R16F),ie===i.UNSIGNED_BYTE&&(ye=i.R8)),w===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ye=i.R8UI),ie===i.UNSIGNED_SHORT&&(ye=i.R16UI),ie===i.UNSIGNED_INT&&(ye=i.R32UI),ie===i.BYTE&&(ye=i.R8I),ie===i.SHORT&&(ye=i.R16I),ie===i.INT&&(ye=i.R32I)),w===i.RG&&(ie===i.FLOAT&&(ye=i.RG32F),ie===i.HALF_FLOAT&&(ye=i.RG16F),ie===i.UNSIGNED_BYTE&&(ye=i.RG8)),w===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ye=i.RG8UI),ie===i.UNSIGNED_SHORT&&(ye=i.RG16UI),ie===i.UNSIGNED_INT&&(ye=i.RG32UI),ie===i.BYTE&&(ye=i.RG8I),ie===i.SHORT&&(ye=i.RG16I),ie===i.INT&&(ye=i.RG32I)),w===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ye=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(ye=i.RGB16UI),ie===i.UNSIGNED_INT&&(ye=i.RGB32UI),ie===i.BYTE&&(ye=i.RGB8I),ie===i.SHORT&&(ye=i.RGB16I),ie===i.INT&&(ye=i.RGB32I)),w===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ye=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(ye=i.RGBA16UI),ie===i.UNSIGNED_INT&&(ye=i.RGBA32UI),ie===i.BYTE&&(ye=i.RGBA8I),ie===i.SHORT&&(ye=i.RGBA16I),ie===i.INT&&(ye=i.RGBA32I)),w===i.RGB&&(ie===i.UNSIGNED_INT_5_9_9_9_REV&&(ye=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(ye=i.R11F_G11F_B10F)),w===i.RGBA){let We=Me?no:ft.getTransfer(ge);ie===i.FLOAT&&(ye=i.RGBA32F),ie===i.HALF_FLOAT&&(ye=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(ye=We===xt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(ye=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(ye=i.RGB5_A1)}return(ye===i.R16F||ye===i.R32F||ye===i.RG16F||ye===i.RG32F||ye===i.RGBA16F||ye===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function _(P,w){let ie;return P?w===null||w===ji||w===vr?ie=i.DEPTH24_STENCIL8:w===ai?ie=i.DEPTH32F_STENCIL8:w===yr&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===vr?ie=i.DEPTH_COMPONENT24:w===ai?ie=i.DEPTH_COMPONENT32F:w===yr&&(ie=i.DEPTH_COMPONENT16),ie}function R(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==ii?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),I(w),w.isVideoTexture&&h.delete(w)}function A(P){let w=P.target;w.removeEventListener("dispose",A),E(w)}function I(P){let w=n.get(P);if(w.__webglInit===void 0)return;let ie=P.source,ge=f.get(ie);if(ge){let Me=ge[w.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&S(P),Object.keys(ge).length===0&&f.delete(ie)}n.remove(P)}function S(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let ie=P.source,ge=f.get(ie);delete ge[w.__cacheKey],o.memory.textures--}function E(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(w.__webglFramebuffer[ge]))for(let Me=0;Me<w.__webglFramebuffer[ge].length;Me++)i.deleteFramebuffer(w.__webglFramebuffer[ge][Me]);else i.deleteFramebuffer(w.__webglFramebuffer[ge]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ge])}else{if(Array.isArray(w.__webglFramebuffer))for(let ge=0;ge<w.__webglFramebuffer.length;ge++)i.deleteFramebuffer(w.__webglFramebuffer[ge]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ge=0;ge<w.__webglColorRenderbuffer.length;ge++)w.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ge]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=P.textures;for(let ge=0,Me=ie.length;ge<Me;ge++){let ye=n.get(ie[ge]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(ie[ge])}n.remove(P)}let N=0;function O(){N=0}function Q(){let P=N;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function le(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function oe(P,w){let ie=n.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ie.__version!==P.version){let ge=P.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(ie,P,w);return}}else P.isExternalTexture&&(ie.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+w)}function he(P,w){let ie=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){ce(ie,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+w)}function ae(P,w){let ie=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){ce(ie,P,w);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+w)}function te(P,w){let ie=n.get(P);if(P.version>0&&ie.__version!==P.version){fe(ie,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+w)}let _e={[Wi]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},Ae={[bn]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},J={[Zu]:i.NEVER,[ef]:i.ALWAYS,[Ju]:i.LESS,[th]:i.LEQUAL,[$u]:i.EQUAL,[Qu]:i.GEQUAL,[Ku]:i.GREATER,[ju]:i.NOTEQUAL};function Se(P,w){if(w.type===ai&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ii||w.magFilter===il||w.magFilter===Uo||w.magFilter===Ki||w.minFilter===ii||w.minFilter===il||w.minFilter===Uo||w.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,_e[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,_e[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,_e[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ae[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ae[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==Uo&&w.minFilter!==Ki||w.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Le(P,w){let ie=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let ge=w.source,Me=f.get(ge);Me===void 0&&(Me={},f.set(ge,Me));let ye=le(w);if(ye!==P.__cacheKey){Me[ye]===void 0&&(Me[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),Me[ye].usedTimes++;let We=Me[P.__cacheKey];We!==void 0&&(Me[P.__cacheKey].usedTimes--,We.usedTimes===0&&S(w)),P.__cacheKey=ye,P.__webglTexture=Me[ye].texture}return ie}function De(P,w,ie){return Math.floor(Math.floor(P/ie)/w)}function be(P,w,ie,ge){let ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ie,ge,w.data);else{ye.sort((F,B)=>F.start-B.start);let We=0;for(let F=1;F<ye.length;F++){let B=ye[We],V=ye[F],W=B.start+B.count,G=De(V.start,w.width,4),C=De(B.start,w.width,4);V.start<=W+1&&G===C&&De(V.start+V.count-1,w.width,4)===G?B.count=Math.max(B.count,V.start+V.count-B.start):(++We,ye[We]=V)}ye.length=We+1;let Pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ge=i.getParameter(i.UNPACK_SKIP_PIXELS),L=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let F=0,B=ye.length;F<B;F++){let V=ye[F],W=Math.floor(V.start/4),G=Math.ceil(V.count/4),C=W%w.width,M=Math.floor(W/w.width),U=G,X=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,C),i.pixelStorei(i.UNPACK_SKIP_ROWS,M),t.texSubImage2D(i.TEXTURE_2D,0,C,M,U,X,ie,ge,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,L)}}function ce(P,w,ie){let ge=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ge=i.TEXTURE_3D);let Me=Le(P,w),ye=w.source;t.bindTexture(ge,P.__webglTexture,i.TEXTURE0+ie);let We=n.get(ye);if(ye.version!==We.__version||Me===!0){t.activeTexture(i.TEXTURE0+ie);let Pe=ft.getPrimaries(ft.workingColorSpace),Ge=w.colorSpace===Ii?null:ft.getPrimaries(w.colorSpace),L=w.colorSpace===Ii||Pe===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let F=v(w.image,!1,s.maxTextureSize);F=ue(w,F);let B=r.convert(w.format,w.colorSpace),V=r.convert(w.type),W=y(w.internalFormat,B,V,w.colorSpace,w.isVideoTexture);Se(ge,w);let G,C=w.mipmaps,M=w.isVideoTexture!==!0,U=We.__version===void 0||Me===!0,X=ye.dataReady,$=R(w,F);if(w.isDepthTexture)W=_(w.format===Mr,w.type),U&&(M?t.texStorage2D(i.TEXTURE_2D,1,W,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,W,F.width,F.height,0,B,V,null));else if(w.isDataTexture)if(C.length>0){M&&U&&t.texStorage2D(i.TEXTURE_2D,$,W,C[0].width,C[0].height);for(let j=0,ne=C.length;j<ne;j++)G=C[j],M?X&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,G.width,G.height,B,V,G.data):t.texImage2D(i.TEXTURE_2D,j,W,G.width,G.height,0,B,V,G.data);w.generateMipmaps=!1}else M?(U&&t.texStorage2D(i.TEXTURE_2D,$,W,F.width,F.height),X&&be(w,F,B,V)):t.texImage2D(i.TEXTURE_2D,0,W,F.width,F.height,0,B,V,F.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){M&&U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$,W,C[0].width,C[0].height,F.depth);for(let j=0,ne=C.length;j<ne;j++)if(G=C[j],w.format!==wn)if(B!==null)if(M){if(X)if(w.layerUpdates.size>0){let Te=ch(G.width,G.height,w.format,w.type);for(let Ue of w.layerUpdates){let Xe=G.data.subarray(Ue*Te/G.data.BYTES_PER_ELEMENT,(Ue+1)*Te/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Ue,G.width,G.height,1,B,Xe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,G.width,G.height,F.depth,B,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,W,G.width,G.height,F.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,G.width,G.height,F.depth,B,V,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,W,G.width,G.height,F.depth,0,B,V,G.data)}else{M&&U&&t.texStorage2D(i.TEXTURE_2D,$,W,C[0].width,C[0].height);for(let j=0,ne=C.length;j<ne;j++)G=C[j],w.format!==wn?B!==null?M?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,G.width,G.height,B,G.data):t.compressedTexImage2D(i.TEXTURE_2D,j,W,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?X&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,G.width,G.height,B,V,G.data):t.texImage2D(i.TEXTURE_2D,j,W,G.width,G.height,0,B,V,G.data)}else if(w.isDataArrayTexture)if(M){if(U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$,W,F.width,F.height,F.depth),X)if(w.layerUpdates.size>0){let j=ch(F.width,F.height,w.format,w.type);for(let ne of w.layerUpdates){let Te=F.data.subarray(ne*j/F.data.BYTES_PER_ELEMENT,(ne+1)*j/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,F.width,F.height,1,B,V,Te)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,B,V,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,F.width,F.height,F.depth,0,B,V,F.data);else if(w.isData3DTexture)M?(U&&t.texStorage3D(i.TEXTURE_3D,$,W,F.width,F.height,F.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,B,V,F.data)):t.texImage3D(i.TEXTURE_3D,0,W,F.width,F.height,F.depth,0,B,V,F.data);else if(w.isFramebufferTexture){if(U)if(M)t.texStorage2D(i.TEXTURE_2D,$,W,F.width,F.height);else{let j=F.width,ne=F.height;for(let Te=0;Te<$;Te++)t.texImage2D(i.TEXTURE_2D,Te,W,j,ne,0,B,V,null),j>>=1,ne>>=1}}else if(C.length>0){if(M&&U){let j=Ce(C[0]);t.texStorage2D(i.TEXTURE_2D,$,W,j.width,j.height)}for(let j=0,ne=C.length;j<ne;j++)G=C[j],M?X&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,B,V,G):t.texImage2D(i.TEXTURE_2D,j,W,B,V,G);w.generateMipmaps=!1}else if(M){if(U){let j=Ce(F);t.texStorage2D(i.TEXTURE_2D,$,W,j.width,j.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B,V,F)}else t.texImage2D(i.TEXTURE_2D,0,W,B,V,F);m(w)&&d(ge),We.__version=ye.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function fe(P,w,ie){if(w.image.length!==6)return;let ge=Le(P,w),Me=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+ie);let ye=n.get(Me);if(Me.version!==ye.__version||ge===!0){t.activeTexture(i.TEXTURE0+ie);let We=ft.getPrimaries(ft.workingColorSpace),Pe=w.colorSpace===Ii?null:ft.getPrimaries(w.colorSpace),Ge=w.colorSpace===Ii||We===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let L=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,B=[];for(let ne=0;ne<6;ne++)!L&&!F?B[ne]=v(w.image[ne],!0,s.maxCubemapSize):B[ne]=F?w.image[ne].image:w.image[ne],B[ne]=ue(w,B[ne]);let V=B[0],W=r.convert(w.format,w.colorSpace),G=r.convert(w.type),C=y(w.internalFormat,W,G,w.colorSpace),M=w.isVideoTexture!==!0,U=ye.__version===void 0||ge===!0,X=Me.dataReady,$=R(w,V);Se(i.TEXTURE_CUBE_MAP,w);let j;if(L){M&&U&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$,C,V.width,V.height);for(let ne=0;ne<6;ne++){j=B[ne].mipmaps;for(let Te=0;Te<j.length;Te++){let Ue=j[Te];w.format!==wn?W!==null?M?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,Ue.width,Ue.height,W,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,C,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,Ue.width,Ue.height,W,G,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,C,Ue.width,Ue.height,0,W,G,Ue.data)}}}else{if(j=w.mipmaps,M&&U){j.length>0&&$++;let ne=Ce(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$,C,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(F){M?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,B[ne].width,B[ne].height,W,G,B[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,C,B[ne].width,B[ne].height,0,W,G,B[ne].data);for(let Te=0;Te<j.length;Te++){let Xe=j[Te].image[ne].image;M?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,Xe.width,Xe.height,W,G,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,C,Xe.width,Xe.height,0,W,G,Xe.data)}}else{M?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,W,G,B[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,C,W,G,B[ne]);for(let Te=0;Te<j.length;Te++){let Ue=j[Te];M?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,W,G,Ue.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,C,W,G,Ue.image[ne])}}}m(w)&&d(i.TEXTURE_CUBE_MAP),ye.__version=Me.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function we(P,w,ie,ge,Me,ye){let We=r.convert(ie.format,ie.colorSpace),Pe=r.convert(ie.type),Ge=y(ie.internalFormat,We,Pe,ie.colorSpace),L=n.get(w),F=n.get(ie);if(F.__renderTarget=w,!L.__hasExternalTextures){let B=Math.max(1,w.width>>ye),V=Math.max(1,w.height>>ye);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,ye,Ge,B,V,w.depth,0,We,Pe,null):t.texImage2D(Me,ye,Ge,B,V,0,We,Pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),pe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Me,F.__webglTexture,0,me(w)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,Me,F.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(P,w,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let ge=w.depthTexture,Me=ge&&ge.isDepthTexture?ge.type:null,ye=_(w.stencilBuffer,Me),We=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=me(w);pe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,ye,w.width,w.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ye,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ye,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,P)}else{let ge=w.textures;for(let Me=0;Me<ge.length;Me++){let ye=ge[Me],We=r.convert(ye.format,ye.colorSpace),Pe=r.convert(ye.type),Ge=y(ye.internalFormat,We,Pe,ye.colorSpace),L=me(w);ie&&pe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,L,Ge,w.width,w.height):pe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L,Ge,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ge=n.get(w.depthTexture);ge.__renderTarget=w,(!ge.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),oe(w.depthTexture,0);let Me=ge.__webglTexture,ye=me(w);if(w.depthTexture.format===tr)pe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(w.depthTexture.format===Mr)pe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function de(P){let w=n.get(P),ie=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ge=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ge){let Me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ge.removeEventListener("dispose",Me)};ge.addEventListener("dispose",Me),w.__depthDisposeCallback=Me}w.__boundDepthTexture=ge}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");let ge=P.texture.mipmaps;ge&&ge.length>0?Ie(w.__webglFramebuffer[0],P):Ie(w.__webglFramebuffer,P)}else if(ie){w.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ge]),w.__webglDepthbuffer[ge]===void 0)w.__webglDepthbuffer[ge]=i.createRenderbuffer(),ke(w.__webglDepthbuffer[ge],P,!1);else{let Me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,ye)}}else{let ge=P.texture.mipmaps;if(ge&&ge.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ke(w.__webglDepthbuffer,P,!1);else{let Me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,ye)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(P,w,ie){let ge=n.get(P);w!==void 0&&we(ge.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&de(P)}function D(P){let w=P.texture,ie=n.get(P),ge=n.get(w);P.addEventListener("dispose",A);let Me=P.textures,ye=P.isWebGLCubeRenderTarget===!0,We=Me.length>1;if(We||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=w.version,o.memory.textures++),ye){ie.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(w.mipmaps&&w.mipmaps.length>0){ie.__webglFramebuffer[Pe]=[];for(let Ge=0;Ge<w.mipmaps.length;Ge++)ie.__webglFramebuffer[Pe][Ge]=i.createFramebuffer()}else ie.__webglFramebuffer[Pe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Pe=0;Pe<w.mipmaps.length;Pe++)ie.__webglFramebuffer[Pe]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(We)for(let Pe=0,Ge=Me.length;Pe<Ge;Pe++){let L=n.get(Me[Pe]);L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pe(P)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Pe=0;Pe<Me.length;Pe++){let Ge=Me[Pe];ie.__webglColorRenderbuffer[Pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[Pe]);let L=r.convert(Ge.format,Ge.colorSpace),F=r.convert(Ge.type),B=y(Ge.internalFormat,L,F,Ge.colorSpace,P.isXRRenderTarget===!0),V=me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,B,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(ie.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Se(i.TEXTURE_CUBE_MAP,w);for(let Pe=0;Pe<6;Pe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ge=0;Ge<w.mipmaps.length;Ge++)we(ie.__webglFramebuffer[Pe][Ge],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge);else we(ie.__webglFramebuffer[Pe],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);m(w)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Pe=0,Ge=Me.length;Pe<Ge;Pe++){let L=Me[Pe],F=n.get(L),B=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,F.__webglTexture),Se(B,L),we(ie.__webglFramebuffer,P,L,i.COLOR_ATTACHMENT0+Pe,B,0),m(L)&&d(B)}t.unbindTexture()}else{let Pe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Pe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ge.__webglTexture),Se(Pe,w),w.mipmaps&&w.mipmaps.length>0)for(let Ge=0;Ge<w.mipmaps.length;Ge++)we(ie.__webglFramebuffer[Ge],P,w,i.COLOR_ATTACHMENT0,Pe,Ge);else we(ie.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Pe,0);m(w)&&d(Pe),t.unbindTexture()}P.depthBuffer&&de(P)}function K(P){let w=P.textures;for(let ie=0,ge=w.length;ie<ge;ie++){let Me=w[ie];if(m(Me)){let ye=g(P),We=n.get(Me).__webglTexture;t.bindTexture(ye,We),d(ye),t.unbindTexture()}}}let Y=[],H=[];function q(P){if(P.samples>0){if(pe(P)===!1){let w=P.textures,ie=P.width,ge=P.height,Me=i.COLOR_BUFFER_BIT,ye=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(P),Pe=w.length>1;if(Pe)for(let L=0;L<w.length;L++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer);let Ge=P.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let L=0;L<w.length;L++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),Pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[L]);let F=n.get(w[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,ie,ge,0,0,ie,ge,Me,i.NEAREST),l===!0&&(Y.length=0,H.length=0,Y.push(i.COLOR_ATTACHMENT0+L),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Y.push(ye),H.push(ye),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pe)for(let L=0;L<w.length;L++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,We.__webglColorRenderbuffer[L]);let F=n.get(w[L]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function me(P){return Math.min(s.maxSamples,P.samples)}function pe(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xe(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function ue(P,w){let ie=P.colorSpace,ge=P.format,Me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ie!==bs&&ie!==Ii&&(ft.getTransfer(ie)===xt?(ge!==wn||Me!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),w}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=O,this.setTexture2D=oe,this.setTexture2DArray=he,this.setTexture3D=ae,this.setTextureCube=te,this.rebindTextures=ve,this.setupRenderTarget=D,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=we,this.useMultisampledRTT=pe}function Rx(i,e){function t(n,s=Ii){let r,o=ft.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===jc)return i.RGB;if(n===wn)return i.RGBA;if(n===tr)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===No||n===Fo||n===Bo||n===Oo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Ll||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Fl||n===Bl||n===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:Cx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new bh,d={},g=t.getContextAttributes(),y=null,_=null,R=[],T=[],A=new Oe,I=null,S=new en;S.viewport=new gt;let E=new en;E.viewport=new gt;let N=[S,E],O=new qa,Q=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let fe=R[ce];return fe===void 0&&(fe=new or,R[ce]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ce){let fe=R[ce];return fe===void 0&&(fe=new or,R[ce]=fe),fe.getGripSpace()},this.getHand=function(ce){let fe=R[ce];return fe===void 0&&(fe=new or,R[ce]=fe),fe.getHandSpace()};function oe(ce){let fe=T.indexOf(ce.inputSource);if(fe===-1)return;let we=R[fe];we!==void 0&&(we.update(ce.inputSource,ce.frame,c||o),we.dispatchEvent({type:ce.type,data:ce.inputSource}))}function he(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",he),s.removeEventListener("inputsourceschange",ae);for(let ce=0;ce<R.length;ce++){let fe=T[ce];fe!==null&&(T[ce]=null,R[ce].disconnect(fe))}Q=null,le=null,m.reset();for(let ce in d)delete d[ce];e.setRenderTarget(y),p=null,f=null,u=null,s=null,_=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",he),s.addEventListener("inputsourceschange",ae),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ke=null,Ie=null;g.depth&&(Ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=g.stencil?Mr:tr,ke=g.stencil?vr:ji);let de={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(de),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new hi(f.textureWidth,f.textureHeight,{format:wn,type:oi,depthTexture:new mo(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new hi(p.framebufferWidth,p.framebufferHeight,{format:wn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(ce){for(let fe=0;fe<ce.removed.length;fe++){let we=ce.removed[fe],ke=T.indexOf(we);ke>=0&&(T[ke]=null,R[ke].disconnect(we))}for(let fe=0;fe<ce.added.length;fe++){let we=ce.added[fe],ke=T.indexOf(we);if(ke===-1){for(let de=0;de<R.length;de++)if(de>=T.length){T.push(we),ke=de;break}else if(T[de]===null){T[de]=we,ke=de;break}if(ke===-1)break}let Ie=R[ke];Ie&&Ie.connect(we)}}let te=new z,_e=new z;function Ae(ce,fe,we){te.setFromMatrixPosition(fe.matrixWorld),_e.setFromMatrixPosition(we.matrixWorld);let ke=te.distanceTo(_e),Ie=fe.projectionMatrix.elements,de=we.projectionMatrix.elements,ve=Ie[14]/(Ie[10]-1),D=Ie[14]/(Ie[10]+1),K=(Ie[9]+1)/Ie[5],Y=(Ie[9]-1)/Ie[5],H=(Ie[8]-1)/Ie[0],q=(de[8]+1)/de[0],me=ve*H,pe=ve*q,xe=ke/(-H+q),ue=xe*-H;if(fe.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(ue),ce.translateZ(xe),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),Ie[10]===-1)ce.projectionMatrix.copy(fe.projectionMatrix),ce.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Ce=ve+xe,P=D+xe,w=me-ue,ie=pe+(ke-ue),ge=K*D/P*Ce,Me=Y*D/P*Ce;ce.projectionMatrix.makePerspective(w,ie,ge,Me,Ce,P),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function J(ce,fe){fe===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(fe.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let fe=ce.near,we=ce.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(we=m.depthFar)),O.near=E.near=S.near=fe,O.far=E.far=S.far=we,(Q!==O.near||le!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Q=O.near,le=O.far),O.layers.mask=ce.layers.mask|6,S.layers.mask=O.layers.mask&3,E.layers.mask=O.layers.mask&5;let ke=ce.parent,Ie=O.cameras;J(O,ke);for(let de=0;de<Ie.length;de++)J(Ie[de],ke);Ie.length===2?Ae(O,S,E):O.projectionMatrix.copy(S.projectionMatrix),Se(ce,O,ke)};function Se(ce,fe,we){we===null?ce.matrix.copy(fe.matrixWorld):(ce.matrix.copy(we.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(fe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(fe.projectionMatrix),ce.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=nr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ce){l=ce,f!==null&&(f.fixedFoveation=ce),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ce)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(ce){return d[ce]};let Le=null;function De(ce,fe){if(h=fe.getViewerPose(c||o),x=fe,h!==null){let we=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ke=!1;we.length!==O.cameras.length&&(O.cameras.length=0,ke=!0);for(let D=0;D<we.length;D++){let K=we[D],Y=null;if(p!==null)Y=p.getViewport(K);else{let q=u.getViewSubImage(f,K);Y=q.viewport,D===0&&(e.setRenderTargetTextures(_,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(_))}let H=N[D];H===void 0&&(H=new en,H.layers.enable(D),H.viewport=new gt,N[D]=H),H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(K.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Y.x,Y.y,Y.width,Y.height),D===0&&(O.matrix.copy(H.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ke===!0&&O.cameras.push(H)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let D=u.getDepthInformation(we[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<we.length;D++){let K=we[D].camera;if(K){let Y=d[K];Y||(Y=new go,d[K]=Y);let H=u.getCameraImage(K);Y.sourceTexture=H}}}}for(let we=0;we<R.length;we++){let ke=T[we],Ie=R[we];ke!==null&&Ie!==void 0&&Ie.update(ke,fe,c||o)}Le&&Le(ce,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),x=null}let be=new Uf;be.setAnimationLoop(De),this.setAnimationLoop=function(ce){Le=ce},this.dispose=function(){}}},Ps=new Pn,Px=new lt;function Dx(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,rh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,g,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,g,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let g=e.get(d),y=g.envMap,_=g.envMapRotation;y&&(m.envMap.value=y,Ps.copy(_),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),m.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(Ps)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,g,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*g,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,g){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let g=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,y){let _=y.program;n.uniformBlockBinding(g,_)}function c(g,y){let _=s[g.id];_===void 0&&(x(g),_=h(g),s[g.id]=_,g.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(g,R);let T=e.render.frame;r[g.id]!==T&&(f(g),r[g.id]=T)}function h(g){let y=u();g.__bindingPointIndex=y;let _=i.createBuffer(),R=g.__size,T=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let y=s[g.id],_=g.uniforms,R=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=_.length;T<A;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,E=I.length;S<E;S++){let N=I[S];if(p(N,T,S,R)===!0){let O=N.__offset,Q=Array.isArray(N.value)?N.value:[N.value],le=0;for(let oe=0;oe<Q.length;oe++){let he=Q[oe],ae=v(he);typeof he=="number"||typeof he=="boolean"?(N.__data[0]=he,i.bufferSubData(i.UNIFORM_BUFFER,O+le,N.__data)):he.isMatrix3?(N.__data[0]=he.elements[0],N.__data[1]=he.elements[1],N.__data[2]=he.elements[2],N.__data[3]=0,N.__data[4]=he.elements[3],N.__data[5]=he.elements[4],N.__data[6]=he.elements[5],N.__data[7]=0,N.__data[8]=he.elements[6],N.__data[9]=he.elements[7],N.__data[10]=he.elements[8],N.__data[11]=0):(he.toArray(N.__data,le),le+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(g,y,_,R){let T=g.value,A=y+"_"+_;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let I=R[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function x(g){let y=g.uniforms,_=0,R=16;for(let A=0,I=y.length;A<I;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let E=0,N=S.length;E<N;E++){let O=S[E],Q=Array.isArray(O.value)?O.value:[O.value];for(let le=0,oe=Q.length;le<oe;le++){let he=Q[le],ae=v(he),te=_%R,_e=te%ae.boundary,Ae=te+_e;_+=_e,Ae!==0&&R-Ae<ae.storage&&(_+=R-Ae),O.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=ae.storage}}}let T=_%R;return T>0&&(_+=R-T),g.__size=_,g.__cache={},this}function v(g){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),y}function m(g){let y=g.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let g in s)i.deleteBuffer(s[g]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Hl=class{constructor(e={}){let{canvas:t=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=Xt;let T=0,A=0,I=null,S=-1,E=null,N=new gt,O=new gt,Q=null,le=new Qe(0),oe=0,he=t.width,ae=t.height,te=1,_e=null,Ae=null,J=new gt(0,0,he,ae),Se=new gt(0,0,he,ae),Le=!1,De=new cr,be=!1,ce=!1,fe=new lt,we=new z,ke=new gt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ve(){return I===null?te:1}let D=n;function K(b,k){return t.getContext(b,k)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",j,!1),D===null){let k="webgl2";if(D=K(k,b),D===null)throw K(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Y,H,q,me,pe,xe,ue,Ce,P,w,ie,ge,Me,ye,We,Pe,Ge,L,F,B,V,W,G,C;function M(){Y=new Kg(D),Y.init(),W=new Rx(D,Y),H=new Wg(D,Y,e,W),q=new Ex(D,Y),H.reversedDepthBuffer&&f&&q.buffers.depth.setReversed(!0),me=new e1(D),pe=new dx,xe=new Ax(D,Y,q,pe,H,W,me),ue=new qg(_),Ce=new $g(_),P=new om(D),G=new Hg(D,P),w=new jg(D,P,me,G),ie=new n1(D,w,P,me),F=new t1(D,H,xe),Pe=new Xg(pe),ge=new fx(_,ue,Ce,Y,H,G,Pe),Me=new Dx(_,pe),ye=new mx,We=new Mx(Y),L=new Vg(_,ue,Ce,q,ie,p,l),Ge=new wx(_,ie,H),C=new Lx(D,me,H,q),B=new Gg(D,Y,me),V=new Qg(D,Y,me),me.programs=ge.programs,_.capabilities=H,_.extensions=Y,_.properties=pe,_.renderLists=ye,_.shadowMap=Ge,_.state=q,_.info=me}M();let U=new Sh(_,D);this.xr=U,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Y.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Y.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(b){b!==void 0&&(te=b,this.setSize(he,ae,!1))},this.getSize=function(b){return b.set(he,ae)},this.setSize=function(b,k,ee=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}he=b,ae=k,t.width=Math.floor(b*te),t.height=Math.floor(k*te),ee===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(he*te,ae*te).floor()},this.setDrawingBufferSize=function(b,k,ee){he=b,ae=k,te=ee,t.width=Math.floor(b*ee),t.height=Math.floor(k*ee),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(N)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,k,ee,re){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,k,ee,re),q.viewport(N.copy(J).multiplyScalar(te).round())},this.getScissor=function(b){return b.copy(Se)},this.setScissor=function(b,k,ee,re){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,k,ee,re),q.scissor(O.copy(Se).multiplyScalar(te).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(b){q.setScissorTest(Le=b)},this.setOpaqueSort=function(b){_e=b},this.setTransparentSort=function(b){Ae=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,ee=!0){let re=0;if(b){let Z=!1;if(I!==null){let Ee=I.texture.format;Z=Ee===hl||Ee===cl||Ee===ll}if(Z){let Ee=I.texture.type,Ne=Ee===oi||Ee===ji||Ee===yr||Ee===vr||Ee===rl||Ee===ol,Be=L.getClearColor(),He=L.getClearAlpha(),Ye=Be.r,qe=Be.g,$e=Be.b;Ne?(x[0]=Ye,x[1]=qe,x[2]=$e,x[3]=He,D.clearBufferuiv(D.COLOR,0,x)):(v[0]=Ye,v[1]=qe,v[2]=$e,v[3]=He,D.clearBufferiv(D.COLOR,0,v))}else re|=D.COLOR_BUFFER_BIT}k&&(re|=D.DEPTH_BUFFER_BIT),ee&&(re|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",j,!1),L.dispose(),ye.dispose(),We.dispose(),pe.dispose(),ue.dispose(),Ce.dispose(),ie.dispose(),G.dispose(),C.dispose(),ge.dispose(),U.dispose(),U.removeEventListener("sessionstart",ut),U.removeEventListener("sessionend",Nt),yn.stop()};function X(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function $(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=me.autoReset,k=Ge.enabled,ee=Ge.autoUpdate,re=Ge.needsUpdate,Z=Ge.type;M(),me.autoReset=b,Ge.enabled=k,Ge.autoUpdate=ee,Ge.needsUpdate=re,Ge.type=Z}function j(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ne(b){let k=b.target;k.removeEventListener("dispose",ne),Te(k)}function Te(b){Ue(b),pe.remove(b)}function Ue(b){let k=pe.get(b).programs;k!==void 0&&(k.forEach(function(ee){ge.releaseProgram(ee)}),b.isShaderMaterial&&ge.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,ee,re,Z,Ee){k===null&&(k=Ie);let Ne=Z.isMesh&&Z.matrixWorld.determinant()<0,Be=ds(b,k,ee,re,Z);q.setMaterial(re,Ne);let He=ee.index,Ye=1;if(re.wireframe===!0){if(He=w.getWireframeAttribute(ee),He===void 0)return;Ye=2}let qe=ee.drawRange,$e=ee.attributes.position,st=qe.start*Ye,_t=(qe.start+qe.count)*Ye;Ee!==null&&(st=Math.max(st,Ee.start*Ye),_t=Math.min(_t,(Ee.start+Ee.count)*Ye)),He!==null?(st=Math.max(st,0),_t=Math.min(_t,He.count)):$e!=null&&(st=Math.max(st,0),_t=Math.min(_t,$e.count));let Ut=_t-st;if(Ut<0||Ut===1/0)return;G.setup(Z,re,Be,ee,He);let St,vt=B;if(He!==null&&(St=P.get(He),vt=V,vt.setIndex(St)),Z.isMesh)re.wireframe===!0?(q.setLineWidth(re.wireframeLinewidth*ve()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(Z.isLine){let je=re.linewidth;je===void 0&&(je=1),q.setLineWidth(je*ve()),Z.isLineSegments?vt.setMode(D.LINES):Z.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else Z.isPoints?vt.setMode(D.POINTS):Z.isSprite&&vt.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))vt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let je=Z._multiDrawStarts,Ct=Z._multiDrawCounts,pt=Z._multiDrawCount,En=He?P.get(He).bytesPerElement:1,ks=pe.get(re).currentProgram.getUniforms();for(let An=0;An<pt;An++)ks.setValue(D,"_gl_DrawID",An),vt.render(je[An]/En,Ct[An])}else if(Z.isInstancedMesh)vt.renderInstances(st,Ut,Z.count);else if(ee.isInstancedBufferGeometry){let je=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ct=Math.min(ee.instanceCount,je);vt.renderInstances(st,Ut,Ct)}else vt.render(st,Ut)};function Xe(b,k,ee){b.transparent===!0&&b.side===an&&b.forceSinglePass===!1?(b.side=nn,b.needsUpdate=!0,vn(b,k,ee),b.side=wi,b.needsUpdate=!0,vn(b,k,ee),b.side=an):vn(b,k,ee)}this.compile=function(b,k,ee=null){ee===null&&(ee=b),d=We.get(ee),d.init(k),y.push(d),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),b!==ee&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let re=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){let Be=Ee[Ne];Xe(Be,ee,Z),re.add(Be)}else Xe(Ee,ee,Z),re.add(Ee)}),d=y.pop(),re},this.compileAsync=function(b,k,ee=null){let re=this.compile(b,k,ee);return new Promise(Z=>{function Ee(){if(re.forEach(function(Ne){pe.get(Ne).currentProgram.isReady()&&re.delete(Ne)}),re.size===0){Z(b);return}setTimeout(Ee,10)}Y.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ze=null;function ct(b){Ze&&Ze(b)}function ut(){yn.stop()}function Nt(){yn.start()}let yn=new Uf;yn.setAnimationLoop(ct),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(b){Ze=b,U.setAnimationLoop(b),b===null?yn.stop():yn.start()},U.addEventListener("sessionstart",ut),U.addEventListener("sessionend",Nt),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(k),k=U.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,k,I),d=We.get(b,y.length),d.init(k),y.push(d),fe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),De.setFromProjectionMatrix(fe,ni,k.reversedDepth),ce=this.localClippingEnabled,be=Pe.init(this.clippingPlanes,ce),m=ye.get(b,g.length),m.init(),g.push(m),U.enabled===!0&&U.isPresenting===!0){let Ee=_.xr.getDepthSensingMesh();Ee!==null&&Vn(Ee,k,-1/0,_.sortObjects)}Vn(b,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(_e,Ae),de=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,de&&L.addToRenderList(m,b),this.info.render.frame++,be===!0&&Pe.beginShadows();let ee=d.state.shadowsArray;Ge.render(ee,b,k),be===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,Z=m.transmissive;if(d.setupLights(),k.isArrayCamera){let Ee=k.cameras;if(Z.length>0)for(let Ne=0,Be=Ee.length;Ne<Be;Ne++){let He=Ee[Ne];Qt(re,Z,b,He)}de&&L.render(b);for(let Ne=0,Be=Ee.length;Ne<Be;Ne++){let He=Ee[Ne];Hn(m,b,He,He.viewport)}}else Z.length>0&&Qt(re,Z,b,k),de&&L.render(b),Hn(m,b,k);I!==null&&A===0&&(xe.updateMultisampleRenderTarget(I),xe.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(_,b,k),G.resetDefaultState(),S=-1,E=null,y.pop(),y.length>0?(d=y[y.length-1],be===!0&&Pe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Vn(b,k,ee,re){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||De.intersectsSprite(b)){re&&ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(fe);let Ne=ie.update(b),Be=b.material;Be.visible&&m.push(b,Ne,Be,ee,ke.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||De.intersectsObject(b))){let Ne=ie.update(b),Be=b.material;if(re&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ke.copy(b.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ke.copy(Ne.boundingSphere.center)),ke.applyMatrix4(b.matrixWorld).applyMatrix4(fe)),Array.isArray(Be)){let He=Ne.groups;for(let Ye=0,qe=He.length;Ye<qe;Ye++){let $e=He[Ye],st=Be[$e.materialIndex];st&&st.visible&&m.push(b,Ne,st,ee,ke.z,$e)}}else Be.visible&&m.push(b,Ne,Be,ee,ke.z,null)}}let Ee=b.children;for(let Ne=0,Be=Ee.length;Ne<Be;Ne++)Vn(Ee[Ne],k,ee,re)}function Hn(b,k,ee,re){let Z=b.opaque,Ee=b.transmissive,Ne=b.transparent;d.setupLightsView(ee),be===!0&&Pe.setGlobalState(_.clippingPlanes,ee),re&&q.viewport(N.copy(re)),Z.length>0&&Vt(Z,k,ee),Ee.length>0&&Vt(Ee,k,ee),Ne.length>0&&Vt(Ne,k,ee),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Qt(b,k,ee,re){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[re.id]===void 0&&(d.state.transmissionRenderTarget[re.id]=new hi(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Qi:oi,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Ee=d.state.transmissionRenderTarget[re.id],Ne=re.viewport||N;Ee.setSize(Ne.z*_.transmissionResolutionScale,Ne.w*_.transmissionResolutionScale);let Be=_.getRenderTarget(),He=_.getActiveCubeFace(),Ye=_.getActiveMipmapLevel();_.setRenderTarget(Ee),_.getClearColor(le),oe=_.getClearAlpha(),oe<1&&_.setClearColor(16777215,.5),_.clear(),de&&L.render(ee);let qe=_.toneMapping;_.toneMapping=Ci;let $e=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),d.setupLightsView(re),be===!0&&Pe.setGlobalState(_.clippingPlanes,re),Vt(b,ee,re),xe.updateMultisampleRenderTarget(Ee),xe.updateRenderTargetMipmap(Ee),Y.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,Ut=k.length;_t<Ut;_t++){let St=k[_t],vt=St.object,je=St.geometry,Ct=St.material,pt=St.group;if(Ct.side===an&&vt.layers.test(re.layers)){let En=Ct.side;Ct.side=nn,Ct.needsUpdate=!0,jn(vt,ee,re,je,Ct,pt),Ct.side=En,Ct.needsUpdate=!0,st=!0}}st===!0&&(xe.updateMultisampleRenderTarget(Ee),xe.updateRenderTargetMipmap(Ee))}_.setRenderTarget(Be,He,Ye),_.setClearColor(le,oe),$e!==void 0&&(re.viewport=$e),_.toneMapping=qe}function Vt(b,k,ee){let re=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Ee=b.length;Z<Ee;Z++){let Ne=b[Z],Be=Ne.object,He=Ne.geometry,Ye=Ne.group,qe=Ne.material;qe.allowOverride===!0&&re!==null&&(qe=re),Be.layers.test(ee.layers)&&jn(Be,k,ee,He,qe,Ye)}}function jn(b,k,ee,re,Z,Ee){b.onBeforeRender(_,k,ee,re,Z,Ee),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(_,k,ee,re,b,Ee),Z.transparent===!0&&Z.side===an&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,_.renderBufferDirect(ee,k,re,Z,b,Ee),Z.side=wi,Z.needsUpdate=!0,_.renderBufferDirect(ee,k,re,Z,b,Ee),Z.side=an):_.renderBufferDirect(ee,k,re,Z,b,Ee),b.onAfterRender(_,k,ee,re,Z,Ee)}function vn(b,k,ee){k.isScene!==!0&&(k=Ie);let re=pe.get(b),Z=d.state.lights,Ee=d.state.shadowsArray,Ne=Z.state.version,Be=ge.getParameters(b,Z.state,Ee,k,ee),He=ge.getProgramCacheKey(Be),Ye=re.programs;re.environment=b.isMeshStandardMaterial?k.environment:null,re.fog=k.fog,re.envMap=(b.isMeshStandardMaterial?Ce:ue).get(b.envMap||re.environment),re.envMapRotation=re.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Ye===void 0&&(b.addEventListener("dispose",ne),Ye=new Map,re.programs=Ye);let qe=Ye.get(He);if(qe!==void 0){if(re.currentProgram===qe&&re.lightsStateVersion===Ne)return zr(b,Be),qe}else Be.uniforms=ge.getUniforms(b),b.onBeforeCompile(Be,_),qe=ge.acquireProgram(Be,He),Ye.set(He,qe),re.uniforms=Be.uniforms;let $e=re.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($e.clippingPlanes=Pe.uniform),zr(b,Be),re.needsLights=Vr(b),re.lightsStateVersion=Ne,re.needsLights&&($e.ambientLightColor.value=Z.state.ambient,$e.lightProbe.value=Z.state.probe,$e.directionalLights.value=Z.state.directional,$e.directionalLightShadows.value=Z.state.directionalShadow,$e.spotLights.value=Z.state.spot,$e.spotLightShadows.value=Z.state.spotShadow,$e.rectAreaLights.value=Z.state.rectArea,$e.ltc_1.value=Z.state.rectAreaLTC1,$e.ltc_2.value=Z.state.rectAreaLTC2,$e.pointLights.value=Z.state.point,$e.pointLightShadows.value=Z.state.pointShadow,$e.hemisphereLights.value=Z.state.hemi,$e.directionalShadowMap.value=Z.state.directionalShadowMap,$e.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,$e.spotShadowMap.value=Z.state.spotShadowMap,$e.spotLightMatrix.value=Z.state.spotLightMatrix,$e.spotLightMap.value=Z.state.spotLightMap,$e.pointShadowMap.value=Z.state.pointShadowMap,$e.pointShadowMatrix.value=Z.state.pointShadowMatrix),re.currentProgram=qe,re.uniformsList=null,qe}function fs(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Tr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function zr(b,k){let ee=pe.get(b);ee.outputColorSpace=k.outputColorSpace,ee.batching=k.batching,ee.batchingColor=k.batchingColor,ee.instancing=k.instancing,ee.instancingColor=k.instancingColor,ee.instancingMorph=k.instancingMorph,ee.skinning=k.skinning,ee.morphTargets=k.morphTargets,ee.morphNormals=k.morphNormals,ee.morphColors=k.morphColors,ee.morphTargetsCount=k.morphTargetsCount,ee.numClippingPlanes=k.numClippingPlanes,ee.numIntersection=k.numClipIntersection,ee.vertexAlphas=k.vertexAlphas,ee.vertexTangents=k.vertexTangents,ee.toneMapping=k.toneMapping}function ds(b,k,ee,re,Z){k.isScene!==!0&&(k=Ie),xe.resetTextureUnits();let Ee=k.fog,Ne=re.isMeshStandardMaterial?k.environment:null,Be=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:bs,He=(re.isMeshStandardMaterial?Ce:ue).get(re.envMap||Ne),Ye=re.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,qe=!!ee.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),$e=!!ee.morphAttributes.position,st=!!ee.morphAttributes.normal,_t=!!ee.morphAttributes.color,Ut=Ci;re.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ut=_.toneMapping);let St=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,vt=St!==void 0?St.length:0,je=pe.get(re),Ct=d.state.lights;if(be===!0&&(ce===!0||b!==E)){let fn=b===E&&re.id===S;Pe.setState(re,b,fn)}let pt=!1;re.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ct.state.version||je.outputColorSpace!==Be||Z.isBatchedMesh&&je.batching===!1||!Z.isBatchedMesh&&je.batching===!0||Z.isBatchedMesh&&je.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&je.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&je.instancing===!1||!Z.isInstancedMesh&&je.instancing===!0||Z.isSkinnedMesh&&je.skinning===!1||!Z.isSkinnedMesh&&je.skinning===!0||Z.isInstancedMesh&&je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&je.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&je.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&je.instancingMorph===!1&&Z.morphTexture!==null||je.envMap!==He||re.fog===!0&&je.fog!==Ee||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Pe.numPlanes||je.numIntersection!==Pe.numIntersection)||je.vertexAlphas!==Ye||je.vertexTangents!==qe||je.morphTargets!==$e||je.morphNormals!==st||je.morphColors!==_t||je.toneMapping!==Ut||je.morphTargetsCount!==vt)&&(pt=!0):(pt=!0,je.__version=re.version);let En=je.currentProgram;pt===!0&&(En=vn(re,k,Z));let ks=!1,An=!1,Hr=!1,It=En.getUniforms(),Gn=je.uniforms;if(q.useProgram(En.program)&&(ks=!0,An=!0,Hr=!0),re.id!==S&&(S=re.id,An=!0),ks||E!==b){q.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(D,"projectionMatrix",b.projectionMatrix),It.setValue(D,"viewMatrix",b.matrixWorldInverse);let Mn=It.map.cameraPosition;Mn!==void 0&&Mn.setValue(D,we.setFromMatrixPosition(b.matrixWorld)),H.logarithmicDepthBuffer&&It.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&It.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,An=!0,Hr=!0)}if(Z.isSkinnedMesh){It.setOptional(D,Z,"bindMatrix"),It.setOptional(D,Z,"bindMatrixInverse");let fn=Z.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),It.setValue(D,"boneTexture",fn.boneTexture,xe))}Z.isBatchedMesh&&(It.setOptional(D,Z,"batchingTexture"),It.setValue(D,"batchingTexture",Z._matricesTexture,xe),It.setOptional(D,Z,"batchingIdTexture"),It.setValue(D,"batchingIdTexture",Z._indirectTexture,xe),It.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&It.setValue(D,"batchingColorTexture",Z._colorsTexture,xe));let Wn=ee.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&F.update(Z,ee,En),(An||je.receiveShadow!==Z.receiveShadow)&&(je.receiveShadow=Z.receiveShadow,It.setValue(D,"receiveShadow",Z.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Gn.envMap.value=He,Gn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&k.environment!==null&&(Gn.envMapIntensity.value=k.environmentIntensity),An&&(It.setValue(D,"toneMappingExposure",_.toneMappingExposure),je.needsLights&&Ui(Gn,Hr),Ee&&re.fog===!0&&Me.refreshFogUniforms(Gn,Ee),Me.refreshMaterialUniforms(Gn,re,te,ae,d.state.transmissionRenderTarget[b.id]),Tr.upload(D,fs(je),Gn,xe)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Tr.upload(D,fs(je),Gn,xe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&It.setValue(D,"center",Z.center),It.setValue(D,"modelViewMatrix",Z.modelViewMatrix),It.setValue(D,"normalMatrix",Z.normalMatrix),It.setValue(D,"modelMatrix",Z.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let fn=re.uniformsGroups;for(let Mn=0,tc=fn.length;Mn<tc;Mn++){let ps=fn[Mn];C.update(ps,En),C.bind(ps,En)}}return En}function Ui(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Vr(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,k,ee){let re=pe.get(b);re.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),pe.get(b.texture).__webglTexture=k,pe.get(b.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ee,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let ee=pe.get(b);ee.__webglFramebuffer=k,ee.__useDefaultFramebuffer=k===void 0};let $o=D.createFramebuffer();this.setRenderTarget=function(b,k=0,ee=0){I=b,T=k,A=ee;let re=!0,Z=null,Ee=!1,Ne=!1;if(b){let He=pe.get(b);if(He.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(D.FRAMEBUFFER,null),re=!1;else if(He.__webglFramebuffer===void 0)xe.setupRenderTarget(b);else if(He.__hasExternalTextures)xe.rebindTextures(b,pe.get(b.texture).__webglTexture,pe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let $e=b.depthTexture;if(He.__boundDepthTexture!==$e){if($e!==null&&pe.has($e)&&(b.width!==$e.image.width||b.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(b)}}let Ye=b.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ne=!0);let qe=pe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?Z=qe[k][ee]:Z=qe[k],Ee=!0):b.samples>0&&xe.useMultisampledRTT(b)===!1?Z=pe.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?Z=qe[ee]:Z=qe,N.copy(b.viewport),O.copy(b.scissor),Q=b.scissorTest}else N.copy(J).multiplyScalar(te).floor(),O.copy(Se).multiplyScalar(te).floor(),Q=Le;if(ee!==0&&(Z=$o),q.bindFramebuffer(D.FRAMEBUFFER,Z)&&re&&q.drawBuffers(b,Z),q.viewport(N),q.scissor(O),q.setScissorTest(Q),Ee){let He=pe.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,He.__webglTexture,ee)}else if(Ne){let He=k;for(let Ye=0;Ye<b.textures.length;Ye++){let qe=pe.get(b.textures[Ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ye,qe.__webglTexture,ee,He)}}else if(b!==null&&ee!==0){let He=pe.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,ee)}S=-1},this.readRenderTargetPixels=function(b,k,ee,re,Z,Ee,Ne,Be=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He){q.bindFramebuffer(D.FRAMEBUFFER,He);try{let Ye=b.textures[Be],qe=Ye.format,$e=Ye.type;if(!H.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-re&&ee>=0&&ee<=b.height-Z&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Be),D.readPixels(k,ee,re,Z,W.convert(qe),W.convert($e),Ee))}finally{let Ye=I!==null?pe.get(I).__webglFramebuffer:null;q.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(b,k,ee,re,Z,Ee,Ne,Be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He)if(k>=0&&k<=b.width-re&&ee>=0&&ee<=b.height-Z){q.bindFramebuffer(D.FRAMEBUFFER,He);let Ye=b.textures[Be],qe=Ye.format,$e=Ye.type;if(!H.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,st),D.bufferData(D.PIXEL_PACK_BUFFER,Ee.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Be),D.readPixels(k,ee,re,Z,W.convert(qe),W.convert($e),0);let _t=I!==null?pe.get(I).__webglFramebuffer:null;q.bindFramebuffer(D.FRAMEBUFFER,_t);let Ut=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nf(D,Ut,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,st),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ee),D.deleteBuffer(st),D.deleteSync(Ut),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,ee=0){let re=Math.pow(2,-ee),Z=Math.floor(b.image.width*re),Ee=Math.floor(b.image.height*re),Ne=k!==null?k.x:0,Be=k!==null?k.y:0;xe.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,ee,0,0,Ne,Be,Z,Ee),q.unbindTexture()};let se=D.createFramebuffer(),Re=D.createFramebuffer();this.copyTextureToTexture=function(b,k,ee=null,re=null,Z=0,Ee=null){Ee===null&&(Z!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=Z,Z=0):Ee=0);let Ne,Be,He,Ye,qe,$e,st,_t,Ut,St=b.isCompressedTexture?b.mipmaps[Ee]:b.image;if(ee!==null)Ne=ee.max.x-ee.min.x,Be=ee.max.y-ee.min.y,He=ee.isBox3?ee.max.z-ee.min.z:1,Ye=ee.min.x,qe=ee.min.y,$e=ee.isBox3?ee.min.z:0;else{let Wn=Math.pow(2,-Z);Ne=Math.floor(St.width*Wn),Be=Math.floor(St.height*Wn),b.isDataArrayTexture?He=St.depth:b.isData3DTexture?He=Math.floor(St.depth*Wn):He=1,Ye=0,qe=0,$e=0}re!==null?(st=re.x,_t=re.y,Ut=re.z):(st=0,_t=0,Ut=0);let vt=W.convert(k.format),je=W.convert(k.type),Ct;k.isData3DTexture?(xe.setTexture3D(k,0),Ct=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(xe.setTexture2DArray(k,0),Ct=D.TEXTURE_2D_ARRAY):(xe.setTexture2D(k,0),Ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let pt=D.getParameter(D.UNPACK_ROW_LENGTH),En=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ks=D.getParameter(D.UNPACK_SKIP_PIXELS),An=D.getParameter(D.UNPACK_SKIP_ROWS),Hr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$e);let It=b.isDataArrayTexture||b.isData3DTexture,Gn=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let Wn=pe.get(b),fn=pe.get(k),Mn=pe.get(Wn.__renderTarget),tc=pe.get(fn.__renderTarget);q.bindFramebuffer(D.READ_FRAMEBUFFER,Mn.__webglFramebuffer),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,tc.__webglFramebuffer);for(let ps=0;ps<He;ps++)It&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.get(b).__webglTexture,Z,$e+ps),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.get(k).__webglTexture,Ee,Ut+ps)),D.blitFramebuffer(Ye,qe,Ne,Be,st,_t,Ne,Be,D.DEPTH_BUFFER_BIT,D.NEAREST);q.bindFramebuffer(D.READ_FRAMEBUFFER,null),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||pe.has(b)){let Wn=pe.get(b),fn=pe.get(k);q.bindFramebuffer(D.READ_FRAMEBUFFER,se),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,Re);for(let Mn=0;Mn<He;Mn++)It?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wn.__webglTexture,Z,$e+Mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wn.__webglTexture,Z),Gn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,Ee,Ut+Mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,Ee),Z!==0?D.blitFramebuffer(Ye,qe,Ne,Be,st,_t,Ne,Be,D.COLOR_BUFFER_BIT,D.NEAREST):Gn?D.copyTexSubImage3D(Ct,Ee,st,_t,Ut+Mn,Ye,qe,Ne,Be):D.copyTexSubImage2D(Ct,Ee,st,_t,Ye,qe,Ne,Be);q.bindFramebuffer(D.READ_FRAMEBUFFER,null),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Gn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ct,Ee,st,_t,Ut,Ne,Be,He,vt,je,St.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,Ee,st,_t,Ut,Ne,Be,He,vt,St.data):D.texSubImage3D(Ct,Ee,st,_t,Ut,Ne,Be,He,vt,je,St):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ee,st,_t,Ne,Be,vt,je,St.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ee,st,_t,St.width,St.height,vt,St.data):D.texSubImage2D(D.TEXTURE_2D,Ee,st,_t,Ne,Be,vt,je,St);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,En),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ks),D.pixelStorei(D.UNPACK_SKIP_ROWS,An),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Hr),Ee===0&&k.generateMipmaps&&D.generateMipmap(Ct),q.unbindTexture()},this.initRenderTarget=function(b){pe.get(b).__webglFramebuffer===void 0&&xe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?xe.setTextureCube(b,0):b.isData3DTexture?xe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?xe.setTexture2DArray(b,0):xe.setTexture2D(b,0),q.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,q.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};import{load as h_,persist as u_,saveIssue as f_,levelFor as d_,SAVE_KEY as p_}from"./journal.js";var Ux=[-17,17,-10,15],kf=[-3.55,3.55,-3.45,4.34],di={bakery:{x:-5,z:-7,a:0,name:"Bakery",host:"Poppy",line:"Help me share the cookies fairly."},greenhouse:{x:12,z:2,a:-Math.PI/2,name:"Greenhouse",host:"Sage",line:"Let\u2019s grow festival plants together!"},library:{x:5,z:-7,a:0,name:"Library",host:"Bea",line:"Can you find our missing paper sun?"},home:{x:-12,z:2,a:Math.PI/2,name:"Home",host:"Finn",line:"Decorate your tiny dream room."}};function Rr(i,e=1.7){return{x:i.x+Math.sin(i.a)*e,z:i.z+Math.cos(i.a)*e}}function zf(){return Object.values(di).map(i=>({...Rr(i,-2.65),w:i.a?7.1:8.4,d:i.a?8.4:7.1}))}function Th(i,e=Ux,t=.31){let[n,s,r,o]=e;function a(u,f){return u>=n&&u<=s&&f>=r&&f<=o&&!i.some(p=>Math.abs(p.x-u)<p.w/2+t&&Math.abs(p.z-f)<p.d/2+t)}function l(u){return u&&Number.isFinite(u.x)&&Number.isFinite(u.z)}function c(u,f){if(!l(u)||!l(f)||!a(f.x,f.z))return!1;let p=Math.ceil(Math.hypot(u.x-f.x,u.z-f.z)/.14);for(let x=1;x<=p;x++)if(!a(u.x+(f.x-u.x)*x/p,u.z+(f.z-u.z)*x/p))return!1;return!0}function h(u,f){if(!l(u)||!l(f))return[];if(c(u,f))return[f];let p={x:Math.max(n,Math.min(s,f.x)),z:Math.max(r,Math.min(o,f.z))},x=.45,v={x:u.x,z:u.z,g:0,f:0,i:0,j:0},m=[v],d=new Map([[0,0]]),g=new Set,y=I=>Math.hypot(p.x-I.x,p.z-I.z),_=v;for(let I=0;m.length&&I<5500;I++){let S=0;for(let O=1;O<m.length;O++)m[O].f<m[S].f&&(S=O);let E=m[S];m[S]=m[m.length-1],m.pop();let N=E.i*256+E.j;if(!g.has(N)){if(g.add(N),y(E)<y(_)&&(_=E),y(E)<.5&&c(E,p)){_={...p,parent:E};break}if(y(E)<.45)break;for(let O=-1;O<=1;O++)for(let Q=-1;Q<=1;Q++){let le=E.i+O,oe=E.j+Q,he=le*256+oe,ae=E.g+x*Math.hypot(O,Q);if(g.has(he)||d.get(he)<=ae)continue;let te={x:u.x+le*x,z:u.z+oe*x,i:le,j:oe,g:ae,parent:E};!a(te.x,te.z)||!c(E,te)||(te.f=ae+y(te),m.push(te),d.set(he,ae))}}}let R=[];for(;_.parent;)R.unshift({x:_.x,z:_.z}),_=_.parent;let T=[],A=u;for(;R.length;){let I=R.length-1;for(;I>0&&!c(A,R[I]);)I--;A=R[I],T.push(A),R.splice(0,I+1)}return T}return{free:a,clear:c,path:h}}var Wl={bakery:"math",greenhouse:"science",library:"english",build:"math"};function Xl(i){return i.sunbeam7??={stops:{},lessons:{},history:[],settings:{},build:{},pet:"Moss",care:{}}}function Vf(i,e,t,n){let s=Xl(i),r=s.lessons[e],o=Wl[e],a=r?.grade??i.grades[o],l=s.history;l.push({id:e,subject:o,grade:a,level:r?.level??i.difficulty,hints:r?.hints||0,assisted:!!(r?.hints||r?.errors),topic:String(n).slice(0,90),correct:t,date:Date.now()}),l.length>120&&l.shift(),r&&(r.tries=(r.tries||0)+1,t||(r.errors=(r.errors||0)+1))}function Hf(i,e){let t=Xl(i);if(!Object.hasOwn(Wl,e)||t.stops[e])return 0;let n=t.lessons[e]||{},s=e==="build"?5:10;return t.stops[e]={stars:s,grade:n.grade??i.grades[Wl[e]],date:Date.now(),errors:n.errors||0,hints:n.hints||0},i.stars+=s,i.lifetimeStars+=s,Object.keys(t.stops).length===4&&(t.ribbon=!0),s}var ts=i=>Object.keys(Wl).find(e=>!i.stops[e]);function ns(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Tt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);let x=Gf(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Gf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Rt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,p=h.count;f<p;f++)for(let x=0;x<t;x++){let v=h.getComponent(f,x);a.setComponent(f+u,x,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Wf(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;function n(s){if(!(s.userData.dynamic||s.userData.action||!s.visible)){if(s.isMesh&&!s.children.length&&!s.isInstancedMesh&&!Array.isArray(s.material)){let r=[s.material.id,!!s.geometry.index,Object.keys(s.geometry.attributes).sort()].join("/");t.has(r)||t.set(r,[]),t.get(r).push(s)}s.children.forEach(n)}}n(i);for(let s of t.values()){if(s.length<2)continue;let r=ns(s.map(o=>o.geometry.clone().applyMatrix4(new lt().multiplyMatrices(e,o.matrixWorld))));if(r){for(let o of s)o.removeFromParent();i.add(new nt(r,s[0].material))}}}function zo(i){let e=new Set;i.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let n of[t.material].flat()){e.add(n);for(let s of Object.values(n))s?.isTexture&&e.add(s)}});for(let t of e)t.dispose();i.removeFromParent()}function Xf(i,e,t){let n=t==="low",s=t==="high";i.toneMapping=tl,i.toneMappingExposure=1.06,i.shadowMap.enabled=!n,i.shadowMap.type=Ya;let r=new xr(16770749,2.32);r.position.set(-13,14,5);let o=new Io(14939391,16765093,1.4),a=new xr(16768420,1.03);a.position.set(6,6,-9),r.castShadow=!0,r.shadow.mapSize.setScalar(s?2048:1024),Object.assign(r.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:60}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-24e-5,r.shadow.normalBias=.024,e.add(r,o,a);let l=128,c=64,h=new Uint16Array(l*c*4);for(let x=0;x<c;x++)for(let v=0;v<l;v++){let m=x/c,d=v/l,g=m>.5,y=6*Math.exp(-210*((d-.32)**2+(m-.75)**2));(g?[.85-.46*m+y,1.12-.42*m+y*.86,1.3+y*.5,1]:[.36,.32,.23,1]).forEach((R,T)=>h[(v+x*l)*4+T]=ao.toHalfFloat(R))}let u=new ar(h,l,c,wn,Qi);u.mapping=_r,u.needsUpdate=!0;let f=new Er(i);e.environment=f.fromEquirectangular(u).texture,f.dispose(),u.dispose(),e.environmentIntensity=.42;let p=new nt(new Kt(105,32,24),new Dn({side:nn,depthWrite:!1,uniforms:{uTime:{value:0},dusk:{value:0}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform float uTime,dusk;
  float hash(vec2 p){return fract(sin(dot(p,vec2(83.1,71.32)))*43523.23);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
  void main(){
   vec3 d=normalize(ray);float y=max(.0,d.y);
   vec3 c=mix(vec3(1.52,1.82,1.85),vec3(.033,.35,1.05),smoothstep(-.04,.55,y));
   vec2 uv=d.xz/(y+.09)*2.1+uTime*.008;
   float n=noise(uv)*.56+noise(uv*2.2)*.28+noise(uv*5.)*.11+noise(uv*11.)*.05;
   c=mix(c,vec3(2.3,2.42,2.55),smoothstep(.51,.66,n)*smoothstep(.025,.22,y));
   c=mix(c,mix(vec3(2.,.64,.27),vec3(.19,.15,.54),smoothstep(.01,.4,y))+n*.21,dusk);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));return e.add(p),e.fog=new fo(12772332,.02),(x,v,m,d)=>{p.position.copy(x.position),p.material.uniforms.uTime.value=v,p.material.uniforms.dusk.value=d?1:0,e.fog.density=m?.004:.019,e.fog.color.set(d?16233372:12772332),r.intensity=m?1.2:d?1.42:2.32,r.color.set(d?16752731:16773072),o.intensity=m?1.93:d?.91:1.07,o.color.set(d?13024763:14939391),a.intensity=d?.65:.87}}function Vo(i,e=3547204,t=.43){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"white"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new nt(new Sn(2*i,2*i),new Yt({map:new si(n),color:e,transparent:!0,opacity:t,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.028,o}var{sin:at,cos:yt,PI:cn,hypot:Nx,max:is,min:Fx,abs:Bt}=Math,Nn=2*cn,ze=(...i)=>new z(...i),Pi=i=>new Qe(i);function Eh(i){let e=document.createElement("canvas");return e.height=e.width=i,e.getContext("2d",{willReadFrequently:!0})}function Ah(i){let e=new si(i.canvas);return e.colorSpace=Xt,e.anisotropy=4,e}function qf(i,e){let t=Nx(i,e)-4.12,n=Bt(i-.42*at(e*.38))-1.92,s=is(Bt(e-1.8+yt(i*.24)*.78)-1.35,Bt(i)-12.3),r=is(Bt(Bt(i)-4.94+.28*at(e*1.2))-1.5,e+2.8,-e-7.4),o=is(Bt(i)-5.2,Bt(e+3.21)-1.38),a=is(Bt(e-9.4-.53*yt(i*.63))-.99,Bt(i+4)-5),l=is(Bt(e-10.6-.48*at(i*.8))-.99,Bt(i-3)-3);return Fx(t,n,s,r,o,a,l)}function Bx(i,e){let t=i.canvas.width/40;i.scale(t,t),i.translate(20,20),i.fillStyle="#83b94a",i.fillRect(-20,-20,40,40);for(let o=0;o<1700;o++){let a=e()*40-20,l=e()*40-20,c=e()*1.95+.28,h=i.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,e()>.5?"#efdf6694":"#2a95627c"),h.addColorStop(1,"#93cc5d00"),i.fillStyle=h,i.fillRect(a-c,l-c,c*2,c*2)}for(let o=0;o<62e3;o++){let a=e()*40-20,l=e()*40-20;i.fillStyle=e()>.44?"#f2f28960":"#21532645",i.fillRect(a,l,.023+e()*.045,.018+e()*.022)}let n=["#e9bf8d","#dec19e","#e2b28a","#efcfac","#c69b7e","#f3d6a9","#ddb792","#e0b994"],s=["#ba825b","#d8885b","#d69871","#c08359"];for(let o=0;o<121;o++){let a=o*.24-10.8;for(let l=-13-e()*.43;l<13;){let c=.28+.19*e(),h=qf(l+c*.5,a+.12);if(h<.33+e()*.1){let u=h>-.13;i.fillStyle="#967359",i.fillRect(l-.018,a-.018,c+.036,.276),i.fillStyle=u?s[Math.floor(e()*s.length)]:n[Math.floor(e()*n.length)],i.beginPath(),i.roundRect(l+.008,a+.009,c-.017,.218,.03+.03*e()),i.fill(),i.strokeStyle="#ffe4b790",i.lineWidth=.019,i.beginPath(),i.moveTo(l+.021,a+.155),i.lineTo(l+.032,a+.047),i.quadraticCurveTo(l+.05,a+.019,l+.123,a+.019),i.lineTo(l+c-.043,a+.019),i.stroke();for(let f=0;f<7;f++)i.fillStyle=e()>.58?"#fff6da38":"#96695135",i.fillRect(l+.032+e()*(c-.099),a+.041+.153*e(),.031+.021*e(),.018+.015*e())}l+=c}}for(let o=0;o<3;o++){let a=1.59+o*.29,l=26+o*5;for(let c=0;c<l;c++)i.save(),i.rotate(Nn*(c/l+o*.31)),i.beginPath(),i.arc(0,0,a,-cn/l,cn/l),i.arc(0,0,a+.294,cn/l,-cn/l,!0),i.closePath(),i.strokeStyle="#8f6854",i.lineWidth=.028,i.fillStyle=o===1?"#e7c4a0":s[Math.floor(e()*s.length)],i.fill(),i.stroke(),i.restore()}let r=i.getImageData(0,0,i.canvas.width,i.canvas.height);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*21;r.data[o]+=a,r.data[o+1]+=a,r.data[o+2]+=a}i.putImageData(r,0,0)}function Ox(i){let e=Eh(256);e.translate(128,128);for(let t=0;t<132;t++){let n=i()*Nn,s=(1-i()**2)*92,r=s*yt(n),o=s*at(n);e.save(),e.translate(r,o),e.rotate(n+i()*.95-.475);let a=11+i()*20,l=.15*a+i()*.28*a,c=190+Math.floor(65*i());e.fillStyle="rgb("+c+","+c+","+c+")",e.beginPath(),e.moveTo(-a,0),e.bezierCurveTo(-a/2,-l*1.6,a*.6,-l,a,0),e.bezierCurveTo(a*.4,l,-a*.5,l*1.6,-a,0),e.fill(),e.restore()}return Ah(e)}var Fn=class{constructor(){this.p=[],this.n=[],this.col=[],this.uv=[],this.idx=[]}vert(e,t,n,s=1,r=0,o=0){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.col.push(n.r*s,n.g*s,n.b*s),this.uv.push(r,o)}add(e,t,n,s,r){let o=this.p.length/3,a=ze(),l=ze(),c=Pi(s),h=e.attributes.position;for(let u=0;u<h.count;u++)a.fromBufferAttribute(h,u).multiply(n),l.fromBufferAttribute(e.attributes.normal,u).divide(n).normalize(),r&&(a.applyQuaternion(r),l.applyQuaternion(r)),this.vert(a.add(t),l,c,.82+.18*(h.getY(u)+.5));if(e.index)for(let u of e.index.array)this.idx.push(u+o);else for(let u=0;u<h.count;u++)this.idx.push(u+o)}mesh(e){let t=new Tt;for(let[s,r,o]of[["position",this.p,3],["normal",this.n,3],["color",this.col,3],["uv",this.uv,2]])t.setAttribute(s,new et(r,o));t.setIndex(this.idx);let n=new nt(t,new bt({vertexColors:!0,roughness:.85,...e}));return n.castShadow=n.receiveShadow=!0,n}};function Yf(i){let{root:e,obstacles:t}=i,n=i.quality==="low",s=i.quality==="high",r=30265,o=()=>((r=Math.imul(48271,r)+173)>>>0)/4294967296,a=Eh(n?1024:2048);Bx(a,o);let l=new Fn,c=new Fn,h=new Fn,u=new Fn,f=new Fn,p=new Zi(1,1),x=new xo(1,0),v=new tn(1,1,1),m=new Ft(1,1,1,7),d=new Ft(.14,1,1,8),g=ze(0,1,0),y=(C,M)=>Pi(C).multiplyScalar(M),_=(C=0,M=0,U=0)=>new In().setFromEuler(new Pn(C,M,U)),R=(C,M,U,X,$,j,ne,Te)=>l.add(v,ze(C,M,U),ze(X,$,j),ne,Te),T=(C,M,U,X,$,j,ne,Te=p,Ue=l,Xe)=>Ue.add(Te,ze(C,M,U),ze(X,$,j),ne,Xe),A=(C,M,U,X,$=m)=>l.add($,C.clone().lerp(M,.5),ze(U,C.distanceTo(M),U),X,new In().setFromUnitVectors(g,M.clone().sub(C).normalize())),I=(C,M,U,X=U)=>t.push({x:C,z:M,w:U,d:X});function S(C,M,U,X=U,$=.45){let j=a;j.save(),j.translate(C,M),j.scale(U,X);let ne=j.createRadialGradient(0,0,0,0,0,1);ne.addColorStop(0,"rgba(53,30,23,"+$+")"),ne.addColorStop(.55,"rgba(56,34,30,"+$*.67+")"),ne.addColorStop(1,"rgba(53,48,32,0)"),j.fillStyle=ne,j.fillRect(-1,-1,2,2),j.restore()}for(let C of[-1,1])S(5*C,-8.5,6,3.35,.62),S(13.5*C,2,3.4,5.5,.58);function E(C,M,U,X){let $=h.p.length/3,j=ze().crossVectors(Bt(M.y)<.93?g:ze(1,0,0),M).normalize(),ne=ze().crossVectors(M,j);for(let[Te,Ue]of[[0,0],[1,0],[1,1],[0,1]])h.vert(C.clone().addScaledVector(j,(Te-.5)*U).addScaledVector(ne,(Ue-.5)*U),M,X,.78+Ue*.33,Te,Ue);h.idx.push($,$+1,$+2,$,$+2,$+3)}function N(C,M,U,X,$=1){T(C.x,C.y,C.z,M*.8,M*.68*$,M*.8,U,x,l,_(.1,o()*Nn,.1));for(let j=0;j<X;j++){let ne=j*2.39996,Te=2*(j+.5)/X-1,Ue=Math.sqrt(1-Te*Te),Xe=ze(yt(ne)*Ue,Te,at(ne)*Ue),Ze=C.clone().addScaledVector(Xe.clone().multiply(ze(1,.79*$,1)),M*(.74+o()*.28));E(Ze,Xe,M*(X>23?.81:1.11)*(.89+.31*o()),y(U,(1.25+.7*Xe.y)*(.85+.52*o())))}}let O=[5475899,5540917,8956212,5148480,6855985];function Q(C,M,U,X=!1){let j=ze(C+.15,U*.4,M-.06);I(C,M,.64),S(C,M,1.22,1.3),A(ze(C,-.07,M),j,U*.046,8409138,new Ft(.63,1,1,9));for(let Te=0;Te<5;Te++){let Ue=Te*1.256;A(ze(C,.53,M),ze(C+.54*yt(Ue),-.02,M+.54*at(Ue)),.12,8409138,d);let Xe=Ue+.41,Ze=U*(.19+o()*.074),ct=ze(C+Ze*yt(Xe),U*(.6+.2*o()),M+Ze*at(Xe)),ut=j.clone().lerp(ct,.51);ut.y-=.233+.33*at(Ue+U),ut.x+=at(Ue*15+U)*.168;let Nt=ut.clone().lerp(ct,.5);Nt.x+=.14*yt(U+Ue),Nt.z+=.11*at(U+Ue);let yn=Nt.clone().add(ze(.45*at(Ue+U),.52,.45*yt(Ue+U)));A(Nt,yn,.047,8409138,d),A(ze(C+.12,U*(.26+.11*o()),M),ut,U*.023,8409138),A(ut,Nt,U*.017,8409138),A(Nt,ct,U*.014,8409138,d),N(yn,U*.108,X?16757422:O[(Te+1)%5],n?7:15),N(ct,U*(.14+o()*.09),X?[16752044,16745126,16762808][Te%3]:O[Te],n?12:29)}let ne=ze(C-.11,U*.864,M+.04);A(j,ne,U*.024,8409138,d),N(ne,U*.232,X?16756667:8433724,n?18:41)}for(let C of[[-7.9,4.84,5.82],[7.99,5.35,5.3,1],[-10.01,-5.65,6.57,1],[10.07,-4.46,6.38],[.1,-9.57,6.25],[-14.78,9.34,6.7],[-4.8,13.4,6.23,1],[4.97,14.7,5.77],[15.91,12.2,6.5]])Q(...C);function le(C,M,U,X){S(C,M,U*1.29,U,.57),N(ze(C,U*.53,M),U,X||O[Math.floor(o()*5)],n?9:17)}function oe(C,M,U,X){let $=.064*U,j=ze(C,(.195+.22*o())*U,M),ne=ze(C,0,M),Te=ze(1,0,0),Ue=u.p.length/3;u.vert(ne,g,Pi(2188081)),u.vert(ne.clone().addScaledVector(Te,.017),g,Pi(2646821)),u.vert(j,g,Pi(6986278)),u.idx.push(Ue,Ue+2,Ue+1);let Xe=.37+o()*.58,Ze=o()*Nn,ct=Math.sqrt(1-Xe*Xe),ut=ze(yt(Ze)*ct,Xe,at(Ze)*ct),Nt=ze().crossVectors(ut,g).normalize(),yn=ze().crossVectors(ut,Nt);for(let Hn=0;Hn<5;Hn++){let Qt=Hn*Nn/5,Vt=f.p.length/3;for(let[jn,vn]of[[0,0],[-.57,.7],[0,1.12],[.57,.7]]){let fs=j.clone().addScaledVector(Nt,yt(Qt+jn)*vn*$).addScaledVector(yn,at(Qt+jn)*vn*$).addScaledVector(ut,$*.28*vn);f.vert(fs,ut,Pi(X),vn?1.34:.52)}f.idx.push(Vt,Vt+1,Vt+2,Vt,Vt+2,Vt+3)}let Vn=f.p.length/3;for(let Hn=0;Hn<4;Hn++){let Qt=cn*Hn/2;f.vert(j.clone().addScaledVector(ut,.011).addScaledVector(Nt,yt(Qt)*$*.35).addScaledVector(yn,at(Qt)*$*.35),ut,Pi(16761123),1.5)}f.idx.push(Vn,Vn+1,Vn+2,Vn,Vn+2,Vn+3)}let he=[16734066,16760586,16774100,11494123,16737079];for(let[C,M,U,X]of[[-4.01,5.45,1.37,.54],[3.37,8.46,.63,.54],[-3.69,11.43,.82,.44],[-10.68,4.89,.47,.52],[10.76,4.73,.53,.48],[4.67,5.07,1.28,.48],[-7.64,-5.23,1.03,.54],[7.67,-5.26,1.46,.48],[-10.44,-.96,.62,1.02],[10.49,-.95,.64,1.04],[-2.5,-5.78,.45,.45],[2.44,-5.78,.57,.45],[-4.92,13.3,1.7,.67],[4.87,14.6,1.29,.85]]){I(C,M,U*1.43,X*1.58);for(let $=0;$<4;$++)le(C+(o()-.5)*U*1.46,M+(o()-.5)*X,.36+o()*.39);for(let $=0;$<(n?15:32);$++){let j=o()*Nn;oe(C+(U+.55*o())*yt(j),M+(X+.47*o())*at(j),1.2+o()*.62,he[$%5])}}for(let C=0;C<(n?1600:s?6100:4e3);C++){let M=o()*34-17,U=o()*25-10,X=qf(M,U);if(X<.22||M>6&&M<15&&U>7&&U<14||Bt(M)>12&&U<6||U<-7&&Bt(M)<10)continue;o()<.062&&oe(M,U,.47+o()*.37,he[C%5]);let $=Pi(C%4===1?11323687:8170799);for(let j=0;j<5;j++){let ne=o()*Nn,Te=yt(ne),Ue=at(ne),Xe=(.064+o()*.154)*(X<.63?.68:1),Ze=u.p.length/3,ct=ze(M+.054*Te,0,U+.054*Ue);u.vert(ct,g,$,.42),u.vert(ze(ct.x+Ue*.036,.004,ct.z-Te*.036),g,$,.7),u.vert(ze(ct.x+Te*Xe*.62,Xe,ct.z+Ue*Xe*.62),g,$,1.53),u.idx.push(Ze,Ze+1,Ze+2)}}function ae(C,M,U,X=0){let $=U*.31;for(let j=0;j<=U;j++){let ne=j*.31-$*.5,Te=C+(X?0:ne),Ue=M+(X?ne:0),Xe=j%6?.69+.052*yt(j*cn/3):.89;R(Te,Xe*.5,Ue,X?.072:.177,Xe,X?.177:.072,16770227),T(Te,Xe,Ue,X?.042:.088,.11,X?.088:.042,16771519,x)}for(let j of[.25,.54])R(C,j,M,X?.07:$,j===.25?.115:.093,X?$:.07,13078620);S(C,M,X?.34:$*.6,X?$*.6:.34),M<=15&&Bt(C)<=17&&I(C,M,X?.12:$,X?$:.12)}for(let C of[-1,1])ae(12*C,-8.5,13),ae(16.8*C,10.45,24,1),ae(C*10.95,15.35,39),ae(10.89*C,-3.48,9,1);let te=2835024,_e=16101186,Ae=11691058,J=15241543;function Se(C,M,U=2.7){I(C,M,.28),S(C,M,.42);for(let[X,$,j,ne]of[[.075,.15,.205,te],[.34,.5,.114,te],[.58,.077,.128,_e],[U*.5,U,.063,te],[U-.27,.094,.112,_e],[U-.13,.119,.088,te],[U,.08,.237,te],[U+.48,.048,.308,te],[U+.42,.032,.264,_e],[U+.64,.269,.34,te]])l.add(X>U+.6?d:m,ze(C,X,M),ze(j,$,j),ne);for(let X=0;X<4;X++)R(C+yt(X*cn/2)*.221,U+.214,M+at(X*cn/2)*.221,.021,.45,.021,te);T(C,U+.224,M,.22,.26,.22,16772269),T(C,U+.806,M,.084,.111,.084,_e);for(let X of[-1,1])R(C+.22*X,U-.16,M,.42,.045,.05,te),A(ze(C+.05*X,U-.47,M),ze(C+.39*X,U-.16,M),.023,te),T(C+X*.427,U-.162,M,.058,.072,.064,_e,x)}for(let C of[-1,1])Se(C*6.47,-1.12),Se(C*3.29,7.17),Se(C*2.32,-5.75,2.25),Se(C*2.63,14.55);let Le=[16343625,16763961,4243898,16774597,15826331];function De(C,M,U,X){let $=j=>C.clone().lerp(M,j).addScaledVector(g,-U*4*j*(1-j));for(let j=0;j<X;j++){let ne=$(j/X),Te=$((j+1)/X);if(A(ne,Te,.011,8867893),j===0||j===X-1)continue;let Ue=f.p.length/3,Xe=Pi(Le[j%Le.length]),Ze=ze(0,.15,1).normalize();f.vert(ne.clone().lerp(Te,.144),Ze,Xe,1.03),f.vert(ne.clone().lerp(Te,.5).add(ze(-.058,-.344-o()*.065,.114)),Ze,Xe,.87),f.vert(ne.clone().lerp(Te,.856),Ze,Xe),f.idx.push(Ue,Ue+1,Ue+2)}}De(ze(-6.47,2.47,-1.12),ze(-2.32,2.16,-5.75),.23,13),De(ze(6.47,2.47,-1.12),ze(2.32,2.16,-5.75),.23,13);function be(C,M){return C.userData.dynamic=!0,M&&(C.userData.action=M),e.add(C),C}let ce=(C,M,U={})=>be(C.mesh(U),M);for(let C of[-1,1]){let j=function(ne,Te,Ue,Xe,Ze,ct,ut){X.add(v,ze(M+ne*yt($)+Ue*at($),Te,U-ne*at($)+Ue*yt($)),ze(Xe,Ze,ct),ut,_(0,$))},M=C*5.82,U=3.78,X=new Fn,$=C*.45;for(let ne=0;ne<4;ne++)j(0,.477,ne*.144-.21,1.85,.072,.133,ne%2?J:Ae);for(let ne of[.69,.877])j(0,ne,.229,1.85,.154,.062,J);for(let ne of[-1,1])j(.721*ne,.474,.245,.072,.948,.072,te),j(.721*ne,.222,-.218,.072,.444,.072,te),j(.72*ne,.425,0,.09,.092,.582,te);I(M,U,1.7,.72),S(M,U,1.23,.68),ce(X,"bench")}let fe=2004402,we=15818037,ke=new Fn;function Ie(C,M,U,X,$,j=m){C.add(j,M.clone().lerp(U,.5),ze(X,M.distanceTo(U),X),$,new In().setFromUnitVectors(g,U.clone().sub(M).normalize()))}for(let C of[-1,1]){for(let M of[-1,1])A(ze(-10.6+C*1.42,.04,11.6+.93*M),ze(-10.6+C*1.31,2.68,11.6),.078,fe);R(-10.6+C*1.365,.93,11.6,.157,.11,1.28,we),T(-10.6+C*1.66,2.63,11.6,.135,.135,.135,we);for(let M of[-1,1]){let U=.59*C+M*.286;Ie(ke,ze(U,0,0),ze(U,-2.05,0),.024,9394481)}ke.add(v,ze(.59*C,-2.05,0),ze(.73,.115,.422),C===1?_e:we)}A(ze(-12.25,2.63,11.6),ze(-8.95,2.63,11.6),.093,_e),I(-10.6,11.6,3.17,1.64),S(-10.6,11.6,2.45,1.47,.32);let de=ce(ke,"swing");de.position.set(-10.6,2.63,11.6);let ve=new Fn,D=(C,M,U,X,$,j,ne)=>ve.add(v,ze(C,M,U),ze(X,$,j),ne);for(let C of[-9.48,-8.5])for(let M of[7,8])D(C,1.11,M,.121,2.22,.121,fe),ve.add(p,ze(C,2.24,M),ze(.112,.143,.112),_e);D(-9,1.34,7.5,1.19,.134,1.18,Ae);for(let C=0;C<5;C++)D(-9.52,.19+C*.234,7.5,.153,.083,.93,C%2?_e:J);for(let C of[7,8])D(-8.99,2.01,C,1.13,.125,.147,we);ve.add(new Ei(1.26,.833,4),ze(-9,2.689,7.5),ze(1,1,1),14367522,_(0,cn*.25));function K(C){return ze(-8.48+2.65*C,1.42-1.13*C*C*(3-2*C),7.5)}for(let C=0;C<13;C++){let M=K(C/13),U=K((C+1)/13);ve.add(v,M.clone().lerp(U,.5),ze(M.distanceTo(U)+.026,.077,.963),_e,_(0,0,Math.atan2(U.y-M.y,U.x-M.x)));for(let X of[-1,1]){let $=ze(0,.093,.46*X);Ie(ve,M.clone().add($),U.clone().add($),.109,we)}}ce(ve,"slide"),I(-7.74,7.5,3.89,1.16),S(-7.74,7.5,2.92,.96);let Y=be(new nt(p,new bt({color:1678024,roughness:.22})),"slide");Y.scale.setScalar(.225),Y.visible=!1;let H=15845272,q=9019808,me=new Fn;function pe(C,M,U,X,$){me.add(new Ft(M,U,X,32),ze(0,C,0),ze(1,1,1),$)}I(0,0,2.94),S(0,0,2.21,2.21,.72),pe(.085,1.55,1.596,.17,q),pe(.21,1.412,1.43,.17,12363909);for(let C=0;C<22;C++){let M=C*Nn/22;me.add(v,ze(1.358*yt(M),.38,1.358*at(M)),ze(.347,.23,.372),y(H,.92+.22*o()),_(0,-M))}pe(.522,.25,.405,.371,q),pe(.767,.175,.24,.48,H),pe(.945,.34,.214,.13,q),pe(1.085,.678,.305,.174,H),pe(1.198,.696,.704,.076,q),pe(1.293,.084,.217,.204,_e);let xe=new mn;for(let C=0;C<10;C++){let M=C*.2*cn+cn/2,U=C%2?.132:.244;xe[C?"lineTo":"moveTo"](yt(M)*U,at(M)*U)}xe.closePath();let ue=new ws(xe,{depth:.107,bevelEnabled:!0,bevelSegments:2,bevelSize:.039,bevelThickness:.028});me.add(ue,ze(0,1.622,-.045),ze(1,1,1),_e),ce(me,"fountain");let Ce=new Fn;for(let[C,M]of[[.365,1.245],[1.239,.678]])Ce.add(new Ft(M,M,.032,44),ze(0,C,0),ze(1,1,1),4378577);let P=(C,M)=>{let U=C*Nn/10,X=.454+M*.657;return ze(yt(U)*X,1.24+.58*M-1.46*M*M,at(U)*X)};for(let C=0;C<10;C++)for(let M=0;M<10;M++)Ie(Ce,P(C,M/10),P(C,(M+1)/10),.023,9829119);ce(Ce,"fountain",{roughness:.14,metalness:.34,emissive:1066069});let w=new Yi(new Zi(.029,0),new Yt({color:13171967}),n?20:60);w.frustumCulled=!1,be(w,"fountain");let ie=[];for(let C=0;C<3;C++){let M=be(new nt(new gn(1,.014,4,38),new Yt({color:14942207,transparent:!0,opacity:.45,depthWrite:!1})),"fountain");M.position.y=.389,M.rotation.x=cn/2,ie.push(M)}for(let C=0;C<39;C++){let M=C*Nn/39,U=56+14*o(),X=10+o()*14,$=yt(M)*U,j=at(M)*U;T($,-4.74,j,13+12*o(),X,16+10*o(),C%2?8761224:7379336,p,c,_(.13,M,.05)),X>19&&(T($,-1,j,9,X*.91,11,10201006,x,c),T($,X*.682,j,4.96,X*.182,5.77,16775400,x,c))}for(let C=0;C<2;C++)for(let M=0;M<38;M++){let U=M*Nn/38+.074*C,X=33+o()*4+C*6,$=X*yt(U),j=X*at(U);if(j>18&&C===0&&Bt($)<16)continue;let ne=3.3+o()*6.3;T($,-1,j,6+o()*5,ne*.72,6+o()*3,C?8759108:9618761,p,c);for(let Te=0;Te<3;Te++){let Ue=$+o()*4-2,Xe=j+o()*4-2,Ze=ne*.5+2+o()*4;if(o()<.46)for(let ct=0;ct<3;ct++)c.add(d,ze(Ue,Ze*(.52+ct*.197),Xe),ze(2.2-ct*.44,Ze*.46,2.2-ct*.44),y(3240530,.86+ct*.164));else T(Ue,Ze*.53,Xe,2.8,Ze*.57,2.8,O[Te+1],p,c)}}for(let C=0;C<60;C++){let M=C*Nn/60,U=(18.7+1.2*o())/is(Bt(yt(M)),Bt(at(M))),X=yt(M)*U,$=at(M)*U;if($>14&&Bt(X)<9)continue;let j=1.1+1.8*o();if(T(X,.08,$,2,j,2,O[C%5],p,c),C%3===0){let ne=X*1.12,Te=$*1.125,Ue=5+3*o();c.add(m,ze(ne,Ue*.5,Te),ze(.29,Ue,.3),7358513);for(let Xe=0;Xe<4;Xe++){let Ze=C*1.11+Xe*Nn/4;T(ne+yt(Ze)*1.37,Ue+.79*at(C+Xe*.88),Te+at(Ze)*1.32,2.1,2.24,2.1,O[(C+Xe)%5],p,c)}}}let ge=Eh(256);ge.fillStyle="#9adfe3",ge.fillRect(0,0,256,256);for(let C=0;C<800;C++)ge.fillStyle=C%3?"#f4fffd65":"#1ba6c733",ge.fillRect(o()*255,o()*255,5+23*o(),.62+1.3*o());let Me=Ah(ge);Me.wrapS=Me.wrapT=Wi,Me.repeat.set(7,12);let ye=be(new nt(new Sn(95,95),new bt({map:Me,color:4642022,roughness:.145,metalness:.36,envMapIntensity:1.1})));ye.rotation.x=-cn/2,ye.position.set(0,-.69,0);for(let C of[-1,1])for(let M=0;M<32;M++){let U=M*1.32-20,X=C*(19.79+.67*o());for(let[$,j]of[[U,X],[X,U]])T($,-.57,j,1.36,.61+o()*.59,1.36,M%4?8631369:10198411,x,c)}let We=new Sn(40,40,72,72);We.rotateX(-cn/2);let Pe=We.attributes.position;for(let C=0;C<Pe.count;C++){let M=Pe.getX(C),U=Pe.getZ(C),X=is(Bt(M),Bt(U));X>17.4&&Pe.setY(C,(X-17.4)*(.06+.14*at(M*.73+U*.7))-(X>19?.51:0))}We.computeVertexNormals();let Ge=Ah(a),L=new nt(We,new bt({map:Ge,roughness:.87,bumpMap:n?null:Ge,bumpScale:.046}));L.receiveShadow=!0,L.userData.terrain=!0,L.userData.dynamic=!0,e.add(L);let F=c.mesh({});F.castShadow=!1,F.receiveShadow=!1,e.add(l.mesh({}),F,h.mesh({map:Ox(o),alphaTest:.41,side:an}),u.mesh({side:an}),f.mesh({side:an}));let B=[];for(let C=0;C<(n?3:8);C++){let M=new Fn;for(let X of[-1,1]){let $=[16744480,6978298,16762422,16409994][C%4];M.add(x,ze(X*.075,.01,.023),ze(.093,.017,.067),$),M.add(x,ze(X*.051,0,-.056),ze(.047,.015,.051),$),M.add(x,ze(X*.112,.024,.023),ze(.025,.01,.02),2365732)}let U=ce(M,null,{emissive:4792834});U.castShadow=!1,B.push(U)}let V=0,W={swing:-10,slide:-10,fountain:-10};i.play=C=>{Object.hasOwn(W,C)&&(W[C]=V)};let G=new lt;return C=>{V=C,Me.offset.x=.017*C,Me.offset.y=.004*C;let M=Math.max(0,1-(C-W.swing)/6);de.rotation.x=at(2.73*C)*.033+at((C-W.swing)*3.12)*M*.53;let U=(C-W.slide)*.52;if(Y.visible=U<1.23,Y.visible){let $=Math.min(1,U*U*1.65);if(Y.position.copy(K($)),Y.position.y+=.242,$===1){let j=U-.779;Y.position.x+=3.9*j,Y.position.y=.225+Math.abs(yt(j*14))*.297*(1-j/.45)}}let X=is(0,1-(C-W.fountain)/2.75);for(let $=0;$<w.count;$++){let j=($*.61803+C*(.84+$%3*.12))%1,ne=P($%10,j);ne.y+=.12+at(cn*j)*(.38+.16*at($*17)+X*1.55),w.setMatrixAt($,G.makeTranslation(ne.x,ne.y,ne.z))}w.instanceMatrix.needsUpdate=!0;for(let $=0;$<ie.length;$++){let j=($/3+C*.578)%1;ie[$].scale.setScalar(.48+.742*j),ie[$].material.opacity=.58*(1-j)}for(let $=0;$<B.length;$++){let j=B[$],ne=C*(.52+$*.038)+$*5.18;j.position.set(($%2?1:-1)*(4.4+1.75*yt(ne)),.97+.31*at(ne*3.5),5.44-$%3*4+1.28*at(ne)),j.scale.x=.62+.36*at(ne*29),j.rotation.set(.18*yt(C*2),-ne,.69*at(C*6+$))}}}var Rh=z,Ot=Math.PI,Dr=Ot*2,kx=new tn,zx=new Sn,Vx=new Kt(1,8,5),Hx=new Zi(1,0),Ch=new Map,Ir=new Map;function Zf(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function pi(i,e,t=null,n={}){if(!Ch.has(i)){let s=new bt({color:e,roughness:.82,...n});if(t){let r=document.createElement("canvas");r.width=512,r.height=512,t(r.getContext("2d"),Zf(3501+i.length));let o=new si(r);o.colorSpace=Xt,o.anisotropy=4,o.wrapS=o.wrapT=Wi,s.map=o}Ch.set(i,s)}return Ch.get(i)}function dt(i){return pi(i,i)}function kt(i,e=0,t=0,n=0,s=0){let r=new At;return r.position.set(e,t,n),r.rotation.y=s,i.add(r),r}function Zn(i,e,t,n=0,s=0,r=0){let o=new nt(e,t);return o.castShadow=o.receiveShadow=!0,o.position.set(n,s,r),i.add(o),o}function Fe(i,e,t,n,s,r,o,a){let l=Zn(i,kx,e,t,n,s);return l.scale.set(r,o,a),l}function Us(i,e,t,n,s,r,o){let a=Zn(i,zx,e,t,n,s);return a.scale.set(r,o,1),a}function jt(i,e,t,n,s,r,o=r,a=r,l=!1){let c=Zn(i,l?Hx:Vx,e,t,n,s);return c.scale.set(r,o,a),c}function hn(i,e,t,n,s,r,o,a=1,l=12){let c=a+"_"+l;Ir.has(c)||Ir.set(c,new Ft(a,1,1,l));let h=Zn(i,Ir.get(c),e,t,n,s);return h.scale.set(r,o,r),h}function Gx(i,e,t,n,s,r=s){let o=new Rh(...t),a=new Rh(...n).sub(o),l=Fe(i,e,0,0,0,s,a.length(),r);return l.position.copy(o).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new Rh(0,1,0),a.normalize()),l}function Lr(i,e,t,n,s,r,o,a=Dr){let l=[r,o,a].join();return Ir.has(l)||Ir.set(l,new gn(r,o,5,a===Dr?22:12,a)),Zn(i,Ir.get(l),e,t,n,s)}function Pr(i,e){let t=i.createLinearGradient(0,0,0,512);e.forEach((n,s)=>t.addColorStop(s/(e.length-1),n)),i.fillStyle=t,i.fillRect(0,0,512,512)}function Ns(i,e,t,...n){i.strokeStyle=e,i.lineWidth=t,i.beginPath(),i.moveTo(n[0],n[1]);for(let s=2;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.stroke()}function Go(i,e,t=2400){for(let n=0;n<t;n++)i.fillStyle=e()<.45?"#67351420":"#fffff728",i.fillRect(e()*512,e()*512,1+e()*3,1+e()*4)}function Wx(i){return pi("timber"+i,i,(e,t)=>{Pr(e,["#dbbca4","#ffe5d0","#f0cdb4"]);for(let n=0;n<120;n++){let s=t()*512,r=t()*514;e.lineWidth=1+t()*6,e.strokeStyle=t()<.43?"#ffefe034":"#692b151d",e.beginPath(),e.moveTo(s,r-168),e.bezierCurveTo(s+t()*20,r-65,s-5,r,s+t()*20,r+220),e.stroke()}Go(e,t,800)})}function Xx(i){return pi("render"+i,i,(e,t)=>{Pr(e,["#c39882","#ffeddb","#fff","#fffbef","#dfb89b"]);for(let n=0;n<1900;n++)e.fillStyle=t()<.5?"#ffeedd23":"#a75a2810",e.beginPath(),e.arc(t()*512,t()*512,t()*9,0,Dr),e.fill();Go(e,t,4400)})}function Ho(){return pi("ashlar",16777215,(i,e)=>{i.fillStyle="#9b7763",i.fillRect(0,0,512,512);for(let t=0;t<5;t++)for(let n=-1;n<=9;n++){let s=(n+t%2*.5)*512/9,r=t*512/5;i.beginPath(),i.roundRect(s+1,r+3,55,97,7),i.fillStyle=["#dbac86","#c7906d","#eac4a0","#d5ac8d"][e()*4|0],i.fill(),Ns(i,"#faeccaab",5,s+5,r+8,s+51,r+8),Ns(i,"#9a604470",6,s+7,r+94,s+51,r+94)}Go(i,e)})}function qx(i){return pi("shingle"+i,i,(e,t)=>{e.fillStyle="#6a514e",e.fillRect(0,0,512,512);for(let n=-1;n<12;n++)for(let s=-1;s<16;s++){let r=(s+.5*(n%2))*32,o=512*n/12,a=512/12+7,l=e.createLinearGradient(0,o,0,o+a),c=t()*13;l.addColorStop(0,"hsl(28 12% "+(62+c)+"%)"),l.addColorStop(.58,"hsl(29 20% "+(83+c)+"%)"),l.addColorStop(.93,"hsl(30 12% "+(71+c)+"%)"),l.addColorStop(1,"#fffafa"),e.fillStyle=l,e.beginPath(),e.roundRect(r+.7,o,30.7,a,[0,0,8,8]),e.fill(),Ns(e,"#fffcdda2",1.6,r+4,o+8,r+4,o+a-7)}Go(e,t,2e3)},{roughness:.65})}function ss(i){return pi(i,16777215,(e,t)=>{if(i==="leaf"){Pr(e,["#ace3db","#7fc5c0","#589691","#296358"]);for(let s=0;s<34;s++){let r=t()*512,o=245+t()*270;Ns(e,"#347460",5,r,o,r+25,512),e.fillStyle=["#31846c","#6ba854","#99c771","#46734d"][t()*4|0],e.beginPath(),e.ellipse(r,o,29,60,t()*2-1,0,Dr),e.fill()}}else if(i==="warm"){Pr(e,["#9d554c","#ffd994","#ffeab2","#f59954"]);for(let s=0;s<=512;s+=15)e.fillStyle="#f08d4822",e.fillRect(s,0,5,512)}else Pr(e,["#424c69","#789fbd","#c4e5ea","#8baead"]);for(let s=0;s<4;s++)Ns(e,"#ffffff36",s%2?15:62,s*154-100,0,s*154-441,512);let n=e.createLinearGradient(0,0,512,0);n.addColorStop(0,"#532f3f66"),n.addColorStop(.15,"#532f3f00"),n.addColorStop(.87,"#532f3f00"),n.addColorStop(1,"#532f3f77"),e.fillStyle=n,e.fillRect(0,0,512,512)},{roughness:.26,metalness:.08,emissive:i==="warm"?16747310:4220577,emissiveIntensity:i==="warm"?.38:.07})}function Yx(i,e,t,n,s,r){let o=new Tt;o.setAttribute("position",new et([-n/2,0,0,n/2,0,0,0,s,0],3)),o.setAttribute("uv",new et([0,0,1,0,.5,1],2)),o.computeVertexNormals(),Zn(i,o,e,0,t,r)}function ql(i,e,t,n,s,r,o,a,l){let c=Math.atan2(r,n*.5),h=Math.hypot(r,n*.5);for(let u of[1,-1]){let f=kt(i,0,0,u>0?0:-s,u>0?0:Ot);Yx(f,o,t,n,r,.009),Fe(f,a,0,t,.032,n,.15,.14);for(let d of[-1,1]){let g=n*.25*d,y=Fe(f,a,g,t+r*.5,.285,h/.99+.58,.225,.24);y.rotation.z=-d*c,Fe(f,l,g,t+r*.5+.082,.414,h+.57,.057,.055).rotation.z=-d*c,Fe(f,a,d*n*.416,t-.108,.076,.146,.31,.36)}let p=u*n*.25;Fe(i,a,p,t+r*.5,-s*.5,h+.64,.14,s+.64).rotation.z=-u*c;let x=kt(i,0,t+r,-s*.5,-u*Ot/2),v=kt(x,0,0,0,Ot),m=Us(v,e,0,-(h+.32)*Math.sin(c)*.5+.11,(h+.32)*Math.cos(c)*.5,s+.74,h+.42);m.rotation.x=c-Ot*.5,Fe(i,l,u*(n*.5+.29*Math.cos(c)),t-.29*Math.sin(c),-s*.5,.135,.16,s+.71)}hn(i,e,0,t+r+.106,-s*.5,.133,s+.87,1,9).rotation.x=Ot/2}function Yl(i,e,t,n,s,r){let o=dt(11491638),a=dt(13005636);Fe(i,a,e,t,n,s,.21,.28),Fe(i,o,e,t+.078,n,s+.042,.083,.337);for(let l=0,c=Math.max(4,Math.round(s*4));l<c;l++){let h=e+s*(l+.52)/c-s*.5,u=t+.175+r()*.093;jt(i,dt(l%2?5407285:7905845),h,u,n,.28,.19,.23,!0);let f=dt([15942247,16753307,16764233,16775110][Math.floor(4*r())]);for(let p=0;p<3;p++)jt(i,f,h+r()*.21-.095,u+r()*.148,n+.16+r()*.043,.057,.059,.055,!0);if(l%3===2)for(let p=0;p<4;p++)jt(i,dt(5412178),h+.053*Math.sin(p*3),u-p*.101,n+.186,.091,.105,.064,!0)}}function Cr(i,e,t,n,s,r,o,a,l){let c=kt(i,e,t,.045);Fe(c,r,0,0,0,n+.15,s+.17,.143),Us(c,ss(l),0,0,.075,n,s);for(let h of[-1,1])Fe(c,o,h*(n/2-.013),0,.096,.064,s,.066),Fe(c,o,0,h*(s/2-.014),.092,n,.055,.059);Fe(c,o,0,.092,.1,n,.05,.048),Fe(c,o,0,0,.102,.054,s,.05),Fe(c,r,0,-s/2-.09,.051,n+.36,.13,.32),l!=="leaf"&&a()>.4&&Yl(c,0,-s/2,.244,n+.04,a)}function Zl(i,e,t,n,s,r,o){let a=kt(i,e,t,n);Zn(a,new ri(s,24),o),Lr(a,r,0,0,.025,s,.099),Lr(a,dt(16766106),0,0,.063,s*.88,.027);for(let l=0;l<4;l++)Fe(a,r,0,0,.036,.045,s*1.86,.042).rotation.z=l*Ot/4;jt(a,dt(16759608),0,0,.061,s*.173,s*.173,.09)}function Jf(i,e,t,n,s,r){let o=dt(4468025);Fe(i,o,0,.891,.116,1.35,1.782,.027),Zn(i,new ri(.666,24,0,Ot),o,0,1.765,.105);let a=kt(i,-.665,0,.163);i.userData.door=a,a.userData.action="enter:"+r;let l=kt(a,.665,0,0);Fe(l,e,0,.886,0,1.33,1.77,.123),Zn(l,new ri(.665,24,0,Ot),e,0,1.765,.061);for(let c of[-1,1])Fe(i,t,c*.72,.904,.077,.139,1.82,.27),Fe(i,n,c*.796,.875,.081,.06,1.75,.234),Fe(i,n,c*.746,.17,.082,.26,.34,.325),Fe(i,n,c*.75,1.746,.085,.275,.115,.32),Fe(l,t,c*.268,.469,.063,.48,.686,.039),Fe(l,e,c*.268,.472,.087,.413,.607,.039);Lr(i,t,0,1.768,.113,.714,.093,Ot),Lr(i,n,0,1.768,.124,.826,.055,Ot),Fe(i,n,0,2.556,.143,.21,.248,.21),Zl(l,0,1.53,.069,.402,s,ss("warm")),jt(l,s,.492,.972,.165,.088),Fe(i,Ho(),0,.045,.17,1.814,.09,.56)}function Zx(i,e,t,n){let s=dt(11359542),r=Ho();Fe(i,r,e,t-1.07,n,.654,2.24,.645),Fe(i,s,e,t,n,.76,.23,.74);for(let o of[-1,1])hn(i,s,e+o*.176,t+.267,n,.126,.393),hn(i,r,e+o*.176,t+.433,n,.146,.092)}function $f(i,e,t,n,s,r,o){let a={home:"#227977",bakery:"#903d42",greenhouse:"#146453",library:"#273765"}[e],l=pi("sign"+e,16777215,(c,h)=>{c.fillStyle=a,c.fillRect(0,0,512,512),Go(c,h,720),c.strokeStyle="#ffc674",c.lineWidth=4,c.beginPath(),c.roundRect(6,19,500,474,[43]),c.stroke(),c.save(),c.translate(256,252),c.scale(1,4.36),c.font='bold 84px Georgia,"Noto Serif","DejaVu Serif",serif',c.textAlign="center",c.textBaseline="middle",c.fillStyle="#421c22",c.fillText(t,1,6,409),c.fillStyle="#fff4ca",c.fillText(t,0,0,409);for(let u of[-1,1])c.fillStyle="#ffd18d",c.beginPath(),c.moveTo(u*222,-10),c.lineTo(u*215,0),c.lineTo(u*222,10),c.lineTo(u*229,0),c.fill();c.restore()},{emissive:16760441,emissiveIntensity:.055});Fe(i,r,0,n,.186,s+.098,.754,.25),Us(i,l,0,n,.314,s,.68);for(let c of[-1,1])Fe(i,o,0,n+c*.363,.205,s+.134,.044,.283)}function Kf(i,e,t,n){let s=dt(5849399),r=dt(11236681);Fe(i,s,e,t+.13,.21,.077,.076,.43),hn(i,n,e,t-.053,.37,.137,.32,1,6),hn(i,r,e,t+.157,.37,.217,.148,.3,6);for(let o of[-1,1])hn(i,s,e,t-.049+o*.159,.37,.155,.045,1,6),Fe(i,s,e+o*.109,t-.049,.43,.021,.34,.021);jt(i,r,e,t-.274,.37,.058,.088,.058,!0)}function Jx(i,e,t,n,s){let r=dt(16770742),o=kt(i,e,2.45,.132);for(let a=0;a<11;a++){let l=t/11,c=(a-5)*l,h=a%2?r:n;Fe(o,h,c,-.159,.368,l+.001,.05,.86).rotation.x=.397,Fe(o,h,c,-.355,.753,l,.134,.047),Zn(o,new ri(l*.5,9,Ot,Ot),h,c,-.418,.777),a%2&&jt(o,s,c,-.528,.695,.045,.052,.045,!0)}}function $x(i,e,t,n,s,r){let o=kt(i,e,1.391,.054);Fe(o,n,0,0,.034,2.17,1.887,.115),Us(o,ss("warm"),0,0,.103,2,1.716);for(let a of[-1,1])Fe(o,n,a*1.026,0,.219,.101,1.736,.353),Fe(o,s,a*.408,.69,.313,.058,.417,.09);Fe(o,s,0,.478,.318,2.08,.055,.093),Fe(o,s,0,-.989,.199,2.38,.169,.519),Fe(o,n,0,-.934,.207,2.26,.096,.56);for(let a=0;a<2;a++){let l=a*.62-.868;if(Fe(o,n,0,l,.197,2.063,.084,.41),t==="library")for(let c=0;c<13;c++){let h=.306+.203*Math.sin(c*7.97)**2,u=(c-6)*.142;Fe(o,dt([5338753,11093809,12683316,5133955,10375494][(c+a)%5]),u,l+h/2+.046,.226,.14,h,.245),Fe(o,s,u,l+h*.84,.354,.122,.032,.012)}else for(let c=0;c<4;c++){let h=(c-1.5)*.455;if(hn(o,s,h,l+.066,.24,.225,.056,1,10),a===0){jt(o,dt(12541729),h,l+.225,.25,.223,.154,.136);for(let u=-1;u<=1;u++)jt(o,dt(16759367),h+u*.093,l+.312,.314,.032,.055,.059,!0).rotation.z=-.42}else hn(o,dt(c%2?16294246:16093602),h,l+.165,.238,.142,.168,1.17,9),jt(o,s,h,l+.278,.238,.165,.116,.16),jt(o,dt(15218482),h,l+.388,.238,.054,.068,.049,!0)}}Jx(i,e,2.339,dt(t==="library"?5010319:15031108),r)}function Kx(i,e,t,n,s){let r=pi("hours",16777215,(o,a)=>{Pr(o,["#f2d8a7","#fff8d7","#f3c994"]),o.translate(256,256);for(let l=0;l<12;l++)Ns(o,"#60403c",16,0,-202,0,-170),o.rotate(Ot/6);Ns(o,"#5e453c",26,-81,-117,0,0,128,-61),o.fillStyle="#a15a3d",o.beginPath(),o.arc(0,0,25,0,Dr),o.fill()});Zn(i,new ri(.563,24),r,0,e,t),Lr(i,n,0,e,t,.614,.085),Lr(i,s,0,e,t+.033,.548,.036)}function jx(i,e,t,n,s,r,o,a,l){hn(i,s,e,6.78*.5,t,n,6.78,1,16);for(let u of[.34,3.025,5.1,6.78-.228,6.78])hn(i,o,e,u,t,n*1.063,.152,1,16);for(let u=0;u<8;u++){let f=u*Ot/4,p=kt(i,e+Math.sin(f)*n,5.907,t+Math.cos(f)*n,f);Fe(p,o,0,0,-.019,.55,1.1,.083),Us(p,ss("warm"),0,0,.03,.395,.964),Fe(p,o,0,0,.046,.05,.982,.042),Fe(p,o,0,.095,.046,.442,.047,.056)}hn(i,a,e,6.78+.105,t,n*1.288,.067,1,16);for(let u=0;u<7;u++){let f=n*1.326*(7-u)/7;hn(i,r,e,6.78+.32+u*.34,t,f,.395,(6-u)/(7-u),16)}hn(i,a,e,6.78+2.77,t,.045,.869),jt(i,a,e,6.78+2.573,t,.145);let h=kt(i,e+.382,6.78+3.02,t);Fe(h,dt(15294273),0,0,0,.702,.383,.034),jt(h,l,-.099,0,.033,.081,.081,.02);for(let u=0;u<2;u++)Fe(h,dt(15294273),.385,u?.103:-.103,0,.242,.187,.034).rotation.z=u?.11:-.11}function jf(i,e,t,n,s){let r=dt(13264194),o=dt(9652273);hn(i,r,e,t+.247,n,.216,.47,1.41),hn(i,o,e,t+.461,n,.327,.09);let a=.46+s()*.354;for(let l=0;l<6;l++){let c=l*Dr/6;jt(i,dt(l%2?7251270:4950864),e+.142*Math.sin(c),t+.517+a*.31,n+.134*Math.cos(c),.183,a*.628,.192,!0).rotation.set(Math.cos(c)*.561,0,-Math.sin(c)*.561),jt(i,dt(l%2?16764241:16741493),e+.206*Math.sin(c),t+.439+a*.944,n+.206*Math.cos(c),.091,.083,.093,!0)}}function Qx(i,e){let{trim:t,gold:n,cream:s,r,light:o,tile:a}=e,l=ss("leaf"),c=dt(8766908),h=dt(2582383),u=4.886;Fe(i,Ho(),0,.418,-3,7.42,.836,5.7),Fe(i,l,0,1.929,-3,7.29,3.189,5.57);for(let f of[-1,1]){let p=kt(i,0,0,f>0?-.106:-5.894,f>0?0:Ot);for(let y=-4;y<=4;y++)Fe(p,t,y*.91,1.84,0,.118,3.68,.163),Fe(p,s,y*.91,3.34,.018,.181,.16,.194),y!==4&&(Us(p,l,(y+.5)*.91,2.14,-.018,.915,2.594),Fe(p,c,(y+.5)*.91,2.168,0,.046,2.596,.067));for(let y of[.842,2.469,3.477])Fe(p,t,0,y,.017,7.452,.11,.136),Fe(p,s,0,y+.051,.043,7.52,.057,.17);let x=kt(i,f*3.687,0,-3,f*Ot/2);for(let y=-3;y<=3;y++)Fe(x,t,y*.95,1.76,0,.11,3.573,.16),y<3&&Us(x,l,(y+.5)*.95,2.14,-.017,.967,2.6);for(let y of[.823,2.458,3.469])Fe(x,t,0,y,0,5.764,.122,.193);let v=kt(i,f*2.59,4.087,-3,f*Ot/2),m=kt(v);m.rotation.x=-.994,Fe(m,l,0,0,0,6.042,2.835,.146);for(let y=-4;y<=4;y++)Fe(m,t,y*.75,0,.048,.075,2.944,.157);for(let y of[-1.391,-.21,1.391])Fe(m,t,0,y,.069,6.157,.104,.165);let d=kt(p,f*2.579,3.52,.012),g=new mn;g.moveTo(-f*1.149,0),g.lineTo(f*1.059,0),g.lineTo(-f*1.149,1.366),g.closePath(),Zn(d,new Ai(g),c),Gx(d,h,[-f*1.149,1.366,.023],[f*1.125,0,.023],.143)}Fe(i,l,0,2.515,-2.874,3.23,5.03,5.728),ql(i,a,u,3.253,5.79,1.648,c,t,n);for(let f of[-1,1])Fe(i,t,f*1.582,2.467,.09,.192,4.982,.245),Fe(i,s,f*1.582,.391,.103,.315,.782,.391),Fe(i,s,f*1.582,4.77,.125,.31,.221,.32),jf(i,2.57*f,.02,.332,r),Yl(i,2.708*f,.69,.032,1.77,r),Kf(i,1.59*f,2.013,o);Fe(i,t,0,1.61,.024,2.907,3.221,.076),Jf(i,dt(4499589),t,s,n,"greenhouse"),Zl(i,0,4.094,.141,.62,s,ss("warm")),$f(i,"greenhouse","Greenhouse",3.088,3.963,t,n);for(let f=-3;f<=3;f++)hn(i,n,0,u+1.99,f*.91-2.865,.041,.58),jt(i,n,0,u+2.287,f*.91-2.865,.082,.082,.082,!0)}function Qf(i){let e=new At;e.name=i+" facade";let[t,n,s,r,o]={bakery:[14573622,16763780,8929581,2392188,"Bakery"],library:[4217743,16769709,4146271,9982255,"Library"],home:[12732203,16772552,7815466,4488619,"Home"],greenhouse:[3780002,10410419,2645339,3377268,"Greenhouse"]}[i],a=Zf(343+r),l=Xx(n),c=Wx(s),h=qx(t),u=dt(16768938),f=pi("brass",15969590,null,{metalness:.23,roughness:.44}),p=pi("lamp",16773033,null,{emissive:16759890,emissiveIntensity:1.4});if(i==="greenhouse")return Qx(e,{r:a,wall:l,trim:c,cream:u,gold:f,light:p,tile:h}),e;let x=i==="library",v=i==="bakery",m=i==="home",d=m?3.57:x?5.94:4.91,g=7.286,y=5.748;Fe(e,l,0,d*.5,-y*.5,g,d,y);for(let _ of[1,-1]){let R=kt(e,0,0,_>0?0:-y,_>0?0:Ot);Fe(R,Ho(),0,.22,.029,g+.125,.46,.139),Fe(R,c,0,.485,.048,g+.16,.104,.147);for(let A of[-1,1])Fe(R,c,A*(g*.5-.049),d*.5,.018,.17,d,.176),Fe(R,c,A*1.067,1.459,.041,.132,2.918,.127),_<0&&Cr(R,A*2.238,1.59,1.36,1.495,c,u,a,"sky");let T=kt(e,_*g*.5,0,-y*.5,_*Ot*.5);Fe(T,Ho(),0,.22,.02,y,.461,.108),Fe(T,c,0,.482,.04,y,.117,.117),Fe(T,c,0,d-.108,.026,y,.18,.135),Fe(T,c,0,1.453,.043,.135,2.903,.124);for(let A of[-1,1])Cr(T,A*1.376,1.621,1.364,1.48,c,u,a,A>0?"warm":"sky"),d>4&&Cr(T,A*1.376,d-1.155,.942,1.213,c,u,a,"sky");d>4&&Fe(T,c,0,2.813,.029,y,.163,.156)}if(x){ql(e,h,d,g,y,3.271,l,c,f),jx(e,3.061,-1.518,.889,l,h,c,f,p),Zl(e,0,d+.963,.108,.81,c,ss("warm"));for(let _=-1;_<=1;_++)Cr(e,_*2.195,4.535,1.45,1.808,c,u,a,"warm");for(let _ of[-1,1]){Fe(e,c,_*1.074,4.383,.079,.154,2.93,.212);for(let R=0;R<3;R++){let T=_*(.824+R*.763);Fe(e,c,T,d+.176,.034,.124,.923,.103)}Fe(e,c,_*2.5,d+.468,.019,.121,.966,.17).rotation.z=_*.79}Fe(e,c,0,d+2.463,.041,.167,1.477,.111),Fe(e,f,0,3.186,.053,g+.18,.076,.091)}else{let _=kt(e,g*.5,0,-y*.5,Ot/2);ql(_,h,d,y,g,m?2.838:2.243,l,c,u);let R=m?-1.64:0,T=m?2.34:2.045,A=m?3.746:3.038,I=kt(e,R,0,.112);if(Fe(I,l,0,d-.199,-T*.5,A,.412,T),ql(I,h,d,A,T,m?2.237:1.855,l,c,u),Fe(I,c,0,d-.168,.033,A,.361,.125),v){Kx(I,d+.684,.12,c,f);for(let S of[-1,1]){Cr(e,S*2.39,3.819,1.168,1.205,c,u,a,"sky");for(let E of[-1,1]){Fe(e,dt(3709843),S*2.39+E*.797,3.8,.112,.312,1.305,.095);for(let N of[3.425,4.16])Fe(e,c,S*2.39+E*.797,N,.17,.303,.071,.054)}}Fe(e,c,0,4.064,.065,2.538,.163,.118);for(let S of[-1,1])Fe(e,c,S*.91,4.044,.095,.146,1.725,.145)}else{Zl(I,0,d+.77,.095,.601,c,ss("warm")),Yl(I,0,d+.051,.228,1.289,a);for(let S of[-1,1])Fe(I,c,S*.931,d+.371,.034,.131,.899,.162)}Zx(e,m?2.31:-2.495,d+3.117,-3.337)}Fe(e,c,0,2.823,.074,g+.247,.191,.176);for(let _ of[-1,1]){if(Kf(e,1.064*_,1.99,p),m){Cr(e,_*2.342,1.671,1.371,1.521,c,u,a,_<0?"warm":"sky");for(let R of[-1,1]){Fe(e,dt(4815252),_*2.342+R*1.013,1.664,.112,.39,1.631,.11);for(let T=0;T<8;T++)Fe(e,dt(7909829),_*2.342+R*1.013,1.01+.183*T,.169,.317,.08,.039)}Yl(e,_*2.345,.654,.226,1.781,a)}else $x(e,_*2.355,i,c,u,p);for(let R=0;R<3;R++){let T=_*(3.414-.232*R);Fe(e,c,T,2.861,.088,.088,.317,.321)}jf(e,_*3.481,0,.343,a)}if(Jf(e,dt(r),c,u,f,i),$f(e,i,o,m?2.977:3.023,m?1.722:x?3.056:2.718,c,f),v)for(let _ of[-1,1]){let R=kt(e,_*.344,4.021,.218);jt(R,dt(15304483),0,0,0,.152,.513,.142).rotation.z=-_*.53;for(let T=-1;T<=1;T++)jt(R,u,_*T*.091,T*.172,.116,.12,.033,.039).rotation.z=-_*.38}return e}function ed(i){let e=new At,t=Math.PI,n=2*t,s=i==="bakery",r=i==="greenhouse",o=i==="library",a=i==="home",l={bakery:12012355,library:2185080,greenhouse:2720360,home:3178384}[i],c={bakery:16766629,library:15973494,greenhouse:14478794,home:16372649}[i],h=7289130,u=12679490,f=4400954,p=9588783,x=16770740,v=16774361,m=15970373,d=12550968,g=13387839,y=4094099,_=2460028,R=3747129,T=374;function A(){return T=Math.imul(T,1664525)+1013904223>>>0,T/4294967296}function I(L){return L[Math.floor(A()*L.length)]}function S(L,F=0,B=0,V=0,W=0){let G=new At;return L.add(G),G.position.set(F,B,V),G.rotation.y=W,G}function E(L,F,B){let V=document.createElement("canvas");V.width=L,V.height=F,B(V.getContext("2d"),L,F);let W=new si(V);return W.colorSpace=Xt,W.anisotropy=4,W}function N(L={}){return new bt({vertexColors:!0,roughness:.79,...L})}let O=N(),Q=N({metalness:.32,roughness:.29}),le=N({roughness:.22}),oe=new Yt({vertexColors:!0}),he=N({emissive:16755771,emissiveIntensity:.55}),ae=N({map:E(256,128,(L,F,B)=>{L.fillStyle="#fff8ec",L.fillRect(0,0,F,B);for(let V=0;V<312;V++){let W=A()*B;L.strokeStyle="rgba(88,43,13,"+(.045+A()*.075)+")",L.lineWidth=.2+A()*1.45,L.beginPath(),L.moveTo(0,W),L.bezierCurveTo(90,W+A()*6,165,W-A()*7,F,W),L.stroke()}for(let V=1;V<5;V++)L.strokeStyle="rgba(38,11,3,.065)",L.strokeRect(V,V,F-2*V,B-2*V)})}),te=new Yt({vertexColors:!0,transparent:!0,depthWrite:!1,map:E(64,64,L=>{let F=L.createRadialGradient(32,32,4,32,32,32);F.addColorStop(0,"rgba(42,15,17,.46)"),F.addColorStop(1,"rgba(73,28,16,0)"),L.fillStyle=F,L.fillRect(0,0,64,64)})});function _e(L,F,B,V,W,G,C,M=16777215){return Ae(L,new Sn(W,G),F,B,V,M,C)}function Ae(L,F,B,V,W,G,C=O){let M=new nt(F,C);return M.userData.tint=G,M.position.set(B,V,W),L.add(M),M}function J(L,F,B,V,W,G,C,M,U){return Ae(L,new tn(W,G,C),F,B,V,M,U)}function Se(L,F,B,V,W,G,C,M,U,X=10){let $=Ae(L,new Kt(1,X,Math.max(5,X>>1)),F,B,V,M,U);return $.scale.set(W,G,C),$}function Le(L,F,B,V,W,G,C,M,U,X=12){return Ae(L,new Ft(W,G,C,X),F,B,V,M,U)}function De(L,F,B,V,W,G,C,M=Q,U=n){return Ae(L,new gn(W,G,5,28,U),F,B,V,C,M)}function be(L,F,B,V,W,G=O){let C=new z(...B).sub(new z(...F)),M=new z(...F).addScaledVector(C,.5),U=Le(L,M.x,M.y,M.z,V,V,C.length(),W,G,7);return U.quaternion.setFromUnitVectors(new z(0,1,0),C.normalize()),U}function ce(L,F,B,V,W,G){_e(L,F,B,V,W,G,te).rotation.x=-t/2}function fe(L,F,B,V,W,G){_e(L,F,B,V,W,G,te)}function we(L,F,B,V,W,G,C,M){let U=W/2,X=G-U,$=new mn;$.moveTo(-U,0),$.lineTo(U,0),$.lineTo(U,X),$.absarc(0,X,U,0,t,!1),$.lineTo(-U,0);let j=new Ai($,16),ne=j.attributes.uv;for(let Te=0;Te<ne.count;Te++)ne.setXY(Te,.5+ne.getX(Te)/W,ne.getY(Te)/G);return Ae(L,j,F,B,V,M,C)}function ke(L){let F=new Map;L.updateWorldMatrix(!0,!0);let B=L.matrixWorld.clone().invert();L.traverse(V=>{if(!V.isMesh)return;let W=V.geometry;W.applyMatrix4(new lt().multiplyMatrices(B,V.matrixWorld));let G=new Float32Array(W.attributes.position.count*3),C=new Qe(V.userData.tint);for(let M=0;M<G.length;M+=3)C.toArray(G,M);W.setAttribute("color",new Rt(G,3)),F.has(V.material)||F.set(V.material,[]),F.get(V.material).push(W)}),L.clear();for(let[V,W]of F){let G=new nt(ns(W),V);G.castShadow=!V.isMeshBasicMaterial,G.receiveShadow=!V.isMeshBasicMaterial,L.add(G);for(let C of W)C.dispose()}}let Ie=S(e),de=new Yt({vertexColors:!0,map:E(512,512,(L,F,B)=>{let V=L.createLinearGradient(0,0,0,B);for(let[G,C]of[[0,"#72c9f3"],[.48,"#fff5cf"],[1,"#f7d997"]])V.addColorStop(G,C);L.fillStyle=V,L.fillRect(0,0,F,B);function W(G,C,M,U){L.beginPath(),L.arc(G,C,M,0,n),L.fillStyle=U,L.fill()}for(let[G,C]of[[69,129],[350,74],[432,173]])for(let M=0;M<21;M++)W(G+A()*133-65,C+A()*16,14+A()*27,"#fff9e994");for(let G=0;G<3;G++){L.beginPath(),L.moveTo(0,B);for(let C=0;C<=F;C+=4)L.lineTo(C,285+52*G+31*Math.sin(C*.014+G*2)+16*Math.cos(C*.028+G));L.lineTo(F,B),L.fillStyle=["#8fc9ca","#8bc9ac","#c9e889"][G],L.fill()}for(let[G,C,M]of[[80,247,75],[417,294,48],[0,384,36],[499,362,49]]){L.fillStyle="#987860",L.fillRect(G-6,C,12,436-C);for(let U=0;U<67;U++)W(G+M*(A()*2-1),C+(A()*1.6-1)*M,M*(.25+A()*.26),I(["#6db66d","#91c862","#b7dd66","#ccdf6e"]))}for(let G=0;G<110;G++)W(A()*F,433+A()*80,1+A()*5,I(["#fffec7","#ffc882","#efb4b1"]))})});function ve(L,F,B,V,W){let G=V*.5,C=B+W-G;fe(L,F,B-.185,.025,V*1.69,.84),we(L,F,B-.09,.026,V+.24,W+.22,O,h),we(L,F,B,.049,V,W,de,16777215),De(L,F,C,.09,G,.095,r?_:p,ae,t),De(L,F,C,.151,G-.054,.018,m,Q,t);for(let M of[-1,1])J(L,F+M*G,(C+B)/2,.09,.141,C-B,.151,p,ae),be(L,[F,C,.115],[F+M*G*.7,C+G*.7,.115],.024,u);J(L,F,B+W*.5,.106,.06,W,.069,u,ae);for(let M of[1,.52])J(L,F,B+(C-B)*M,.105,V,.068,.065,u,ae);J(L,F,B-.042,.12,V+.48,.13,.412,u,ae),J(L,F,B-.125,.12,V+.33,.06,.31,h,ae)}function D(L,F,B,V,W,G,C=l){fe(L,F,B-.125,V-.1,W*1.5,1.43),J(L,F,B,V,W,.546,.16,u,ae);let M=E(768,124,(U,X,$)=>{U.fillStyle="#"+C.toString(16).padStart(6,"0"),U.fillRect(0,0,X,$),U.strokeStyle="#ffd892",U.lineWidth=4,U.strokeRect(6,6,X-12,$-12),U.fillStyle="#fff4c8",U.font='bold 78px Georgia, "Noto Serif", serif',U.textBaseline="middle",U.textAlign="center",U.fillText(G,X/2,$*.49,X-65)});_e(L,F,B,V+.082,W-.08,.478,N({map:M}));for(let U of[-1,1])Se(L,F+U*(W*.5-.122),B,V+.101,.04,.04,.023,m,Q)}function K(L,F,B,V,W,G=!0){ce(L,F,B+.008,V,3.2*W,2.8*W),Le(L,F,B+W*.57,V,W*.9,W*.66,W*1.13,I([14053959,5347222,14783573]),O),Le(L,F,B+W*1.07,V,W,W,W*.28,13992785),Le(L,F,B+W*1.23,V,W*.85,W*.85,.03,h);for(let C=0;C<8;C++){let M=S(L,F,B+W*1.22,V,C*2.4),U=W*(.42+A()*.42),X=W*(.6+A()*.65);Se(M,0,X*.61,U,W*.368,X,W*.172,I([4816701,6661701,10403137,3243092]),O,7).rotation.x=.32+A()*.68}if(G)for(let C=0;C<3;C++){let M=F+(A()-.5)*W*1.32,U=B+W*(2.48+A()*.8);be(L,[F,B+W,V],[M,U,V],W*.049,6593359);let X=I([16741719,16770975,16749484,16759621]);for(let $=0;$<5;$++)Se(L,M+W*.22*Math.cos($*n/5),U+W*.22*Math.sin($*n/5),V,W*.16,W*.16,W*.115,X,O,6);Se(L,M,U,V+.03,W*.15,W*.15,W*.15,m)}}let Y=N({map:E(1024,1024,(L,F,B)=>{L.fillStyle="#573125",L.fillRect(0,0,F,B);for(let V=0;V<28;V++){let W=-A()*247;for(;W<F;){let G=167+A()*146,C=V*B/28,M=B/28;L.fillStyle=I(r?["#c1bc9a","#d3c798","#d6ccae","#efdbaf"]:["#b7764a","#c18052","#bc8052","#d19563","#cc8252"]),L.fillRect(W,C,G-1,M-1.2),L.fillStyle="#ffeaca63",L.fillRect(W,C,G-1,1.2);for(let U=0;U<26;U++)L.fillStyle=I(["#ffeca617","#7d351812"]),L.fillRect(W+A()*G*.7,C+A()*M,G*.3*A(),A()*2);W+=G}}L.save(),L.transform(1,.21,-.39,1,0,0),L.fillStyle="#fff1a349",L.shadowColor="#ffde85",L.shadowBlur=23;for(let V=0;V<3;V++)for(let W=0;W<3;W++)L.fillRect(48+V*145,40+W*85,133,78);L.restore();for(let V=0;V<4;V++){let W=L.createLinearGradient(0,0,0,102);W.addColorStop(0,"rgba(46,17,20,.52)"),W.addColorStop(1,"rgba(65,22,22,0)"),L.fillStyle=W,L.fillRect(0,0,F,102),L.translate(F,0),L.rotate(t/2)}})});_e(Ie,0,0,0,10.06,10.06,Y).rotation.x=-t/2;let H=S(Ie,0,0,-5),q=S(Ie,-5,0,0,t/2),me=S(Ie,5,0,0,-t/2);for(let L of[H,q,me]){ce(L,0,.004,.456,18.3,1.968),J(L,0,2.96,-.11,10.12,6,.22,c);for(let F=0;F<30;F++)J(L,(F-14.5)/3,.46,.045,.327,.92,.093,r?_:p,ae);for(let F of[.08,.9,4.31,5.71])J(L,0,F,.092,10,.15,.16,h,ae);for(let F of[-4.87,-1.7,1.7,4.87])J(L,F,2.97,.051,.202,5.94,.251,r?_:h,ae);if((L!==H||!s)&&ve(L,0,1.11,2.61,2.97),r)for(let F of[-1,1])ve(L,F*3.29,1.11,2.49,2.97)}let pe=S(e);e.userData.rafters=pe;for(let L=-2;L<=2;L++){J(pe,0,4.45,2*L,10,.207,.182,r?_:h,ae);for(let F of[-1,1])be(Ie,[4.82*F,3.49,L*2],[3.88*F,4.44,2*L],.087,p,ae)}for(let L=0;L<20;L++)J(Ie,(L-9.5)/2,5.38,0,.497,.09,10,r?12578814:u,r?oe:ae);function xe(L,F,B){Le(Ie,L,(5.39+B)/2,F,.018,.018,5.39-B,R),Le(Ie,L,B+.08,F,.12,.383,.286,l,Q,16),De(Ie,L,B-.052,F,.372,.031,m).rotation.x=t/2,Se(Ie,L,B-.137,F,.181,.182,.181,16769173,oe),Le(Ie,L,B+.255,F,.057,.091,.123,m,Q)}xe(-1.96,-1.81,3.43),xe(1.96,-1.81,3.43);let ue=S(Ie,0,0,5,t);_e(ue,0,2.79,0,10,5.59,O,c),_e(ue,0,.43,.01,10,.86,ae,p),we(ue,0,0,.02,2.14,3.03,ae,h),we(ue,0,0,.034,1.89,2.86,de,16777215),_e(ue,0,3.19,.02,10,.16,ae,h);for(let L of[-3.4,-1.24,1.24,3.4])_e(ue,L,2.68,.021,.2,5.36,ae,h);for(let L of[-2.36,2.36])we(ue,L,1.22,.034,1.54,1.82,de,16777215);let Ce=S(e,0,0,-1.5);Ce.userData.action="play:"+i,J(Ce,0,.83,0,4,.14,2.4,u,ae),J(Ce,0,.741,0,3.91,.044,2.32,d,Q),J(Ce,0,.599,0,3.72,.263,2.15,l,ae);for(let L of[-1.7,1.7])for(let F of[-.941,.941]){Le(Ce,L,.347,F,.12,.088,.695,h,ae,8);for(let B of[.092,.448])Le(Ce,L,B,F,.128,.122,.062,d,Q);ce(Ce,L,.009,F,.72,.67)}for(let L=-1;L<=1;L++)J(Ce,1.168*L,.61,1.087,1.11,.232,.067,p,ae),Se(Ce,1.168*L,.61,1.136,.06,.05,.037,m,Q);ce(Ie,0,.005,-1.5,6.42,4.5),ce(Ie,0,.0054,-1.5,5.76,3.314);let P=new gr(16768954,10,8,2);P.position.set(0,3.51,-1.35),e.add(P);let w=new gr(r?14745563:16764051,6,7,2);w.position.set(-1,3.22,2),e.add(w);function ie(L,F){let B=S(L,F,0,.19);J(B,0,1.78,.04,2.55,3.46,.1,h,ae);for(let V of[-1,1])J(B,1.24*V,1.815,.31,.11,3.6,.55,u,ae),J(B,1.24*V,1.815,.599,.073,3.54,.042,m,Q),Se(B,1.24*V,3.65,.32,.121,.166,.121,m,Q);for(let V=0;V<=5;V++){let W=.23+V*.65;V<5&&fe(B,0,W+.447,.119,4.56,.516),J(B,0,W,.35,V===5?2.8:2.55,.096,.667,u,ae),J(B,0,W-.053,.61,2.51,.05,.086,p,ae)}return ce(B,0,.006,.39,4.08,1.88),B}function ge(L,F,B,V,W,G=.145){Le(L,F,B+G,V,G,G,G*2,W,le),Le(L,F,B+2.07*G,V,G*1.07,G*1.07,G*.28,m,Q),ce(L,F,B+.009,V,3*G,2.76*G),J(L,F,B+G,V+G*.971,G*1.03,G*.85,.023,x),J(L,F,B+G,V+G*1.07,G*.63,.02,.013,g)}function Me(L,F,B,V,W=0){if(ce(L,F,B+.008,V,.689,.528),W===1){Le(L,F,B+.048,V,.14,.113,.125,10377269);for(let G=0;G<3;G++)Se(L,F+.018*G,B+.129+.046*G,V,.144-G*.03,.078,.144-G*.03,v);Se(L,F+.041,B+.287,V,.041,.041,.041,g,le)}else if(W===2)De(L,F,B+.065,V,.115,.062,13069358,O).rotation.x=t/2,De(L,F,B+.101,V,.114,.058,I([16221602,16764520,6896434]),le).rotation.x=t/2;else{Se(L,F,B+.126,V,.249,.158,.166,14978618);for(let G=-1;G<=1;G++)Se(L,F+G*.112,B+.279-.024*Math.abs(G),V,.022,.014,.087,16767651).rotation.y=-.38}}function ye(L,F){let B=ie(L,F);for(let V=0;V<5;V++){let W=-1.155;for(;W<1.025;){let G=.09+A()*.141,C=.297+A()*.241,M=W+G/2,U=.28+.65*V,X=I([g,y,_,l,8995683,12019505,6526055,4863841,13797171]);J(B,M,U+C/2,.36,G,C,.41,X);for(let $ of[.16,.79])J(B,M,U+C*$,.569,G*.91,.018,.018,m);W+=G+.016}}}function We(L,F,B){for(let V=0;V<17;V++){let W=V*.542-4.32,G=U=>F+.048*U*U;V<16&&be(L,[W,G(W),B],[W+.542,G(W+.542),B],.014,h);let C=S(L,W,G(W),B);C.rotation.z=W*.096;let M=new mn;M.moveTo(-.202,0),M.lineTo(0,-.42),M.lineTo(.202,0),M.closePath(),Ae(C,new Ai(M),0,0,0,I([g,m,_,y,x]))}}function Pe(L,F,B,V,W){let G=S(L,F,B,.092);G.scale.setScalar(V),J(G,0,1.47,.42,3.04,2.84,.781,11096375,ae);for(let C=0;C<11;C++){let M=C%2===0?5:6;for(let U=0;U<M;U++){let X=2.99/M;J(G,-1.495+X*(U+.5),.19+C*.243,.811,X-.012,.225,.071,I([12476475,14188881,13199946,12210997]))}}J(G,0,2.884,.571,3.24,.16,1.051,u,ae),J(G,0,2.748,.565,3.135,.081,.94,h,ae),we(G,0,.559,.86,2.206,1.81,O,R),we(G,0,.616,.872,2.073,1.688,O,4006704),De(G,0,1.269,.905,1.114,.083,x,O,t);for(let C=0;C<13;C++){let M=(C+.5)*t/13;J(G,1.211*Math.cos(M),1.261+1.211*Math.sin(M),.926,.227,.271,.161,C%2?x:16764556).rotation.z=M}for(let C of[-1,1])J(G,C*1.17,.88,.932,.249,.774,.2,x);if(J(G,0,.552,.857,2.794,.133,.552,R),W){for(let C=0;C<18;C++){let M=(A()-.5)*1.69,U=.151+A()*.58;Se(G,M,.654+U*.47,.933,.12,U*.61,.104,C%2?16682039:16759870,he).rotation.z=M*.29}for(let C=0;C<2;C++)be(G,[-.69,.639+.137*C,1.03],[.69,.639+.137*(1-C),1.036],.076,h)}else for(let C=0;C<3;C++){J(G,0,.654+C*.434,.97,1.85,.055,.325,d,Q);for(let M=-1;M<=1;M++)Me(G,M*.565,.691+C*.434,.993,C%2)}}if(s){Pe(H,0,0,1,!1),D(H,0,3.345,1.206,3.34,"Buttercup Bakery");for(let L of[-1,1]){let F=ie(H,L*3.213);K(F,.046,3.547,.307,.147,!1);for(let B=0;B<5;B++){J(F,0,.294+.65*B,.378,2.266,.041,.448,d,Q);for(let V=-1.5;V<2;V++)Me(F,V*.564,.318+.65*B,.368,(B+(L>0?1:0))%3)}for(let B of[q,me]){J(B,L*3.22,.485,.65,2.62,.97,1.023,l,ae),J(B,L*3.22,1,.636,2.74,.122,1.193,x);for(let V=-1;V<=1;V++){let W=L*3.22+V*.85;J(B,W,.499,1.178,.765,.797,.049,u,ae),Se(B,W,.77,1.24,.064,.064,.07,m,Q),ge(B,W+.106,1.073,.452,I([x,v,g,_]),.192),Me(B,W,1.083,.897,Math.floor(A()*3))}for(let V=0;V<2;V++){let W=2.116+V*.72;J(B,L*3.22,W,.333,2.59,.085,.528,u,ae);for(let G=-2;G<=2;G++)ge(B,L*3.22+G*.482,W+.044,.374,I([_,x,g,14516280]))}}K(H,L*1.177,2.98,.614,.151)}We(H,3.912,1.29)}if(o){for(let F of[q,me,H])for(let B of[-1,1])ye(F,B*3.21);D(H,0,4.054,.486,3.06,"Starfall Library");let L=S(H,-2.737,0,1.073);L.rotation.x=-.146;for(let F of[-1,1])J(L,F*.325,1.59,.097,.097,3.23,.08,p,ae);for(let F=0;F<9;F++)J(L,0,.21+.337*F,.11,.64,.052,.122,u,ae);J(H,0,.445,.496,3.221,.877,.836,l,ae),J(H,0,.918,.525,3.259,.124,.96,u,ae);for(let F of[-1.08,.04])for(let B=0;B<4;B++){let V=S(H,F,1.047+B*.101,.654,A()*.442);J(V,0,0,0,.47,.09,.388,I([_,g,l])),J(V,0,0,.197,.442,.054,.03,x)}Le(H,.969,1.116,.686,.123,.25,.29,d,Q),Se(H,.969,1.575,.686,.345,.345,.345,y,le,18),De(H,.969,1.575,.686,.4,.027,m).rotation.y=1.06;for(let F=0;F<9;F++){let B=A()*n,V=(A()-.5)*1.938;Se(H,.969+.3*Math.cos(V)*Math.cos(B),1.575+.3*Math.sin(V),.686+.3*Math.cos(V)*Math.sin(B),.121,.096,.091,9880672)}for(let F=0;F<12;F++){let B=(F%2?-1:1)*(1.88+A()*2.18),V=3.22+A()*.942,W=A()*4+.53;be(H,[B,V,W],[B,5.36,W],.009,m);let G=new mn;for(let C=0;C<10;C++){let M=t*.5+C*n/10,U=C%2?.061:.155;G[C?"lineTo":"moveTo"](U*Math.cos(M),U*Math.sin(M))}G.closePath(),Ae(H,new Ai(G),B,V,W,16769928,he)}}if(r){D(H,0,3.904,.68,3.271,"Sunleaf Garden");for(let L of[q,me,H]){J(L,0,.946,.599,9.268,.13,1.052,u,ae),J(L,0,.844,.995,9.184,.111,.091,p,ae);for(let F of[-4.3,-2.9,-1.5,0,1.5,2.9,4.3])J(L,F,.449,.912,.123,.898,.137,_,ae),J(L,F,.449,.243,.123,.898,.137,_,ae);for(let F=-5;F<=5;F++){let B=F*.783;if(K(L,B,1.012,.713,.177+A()*.188,F%3!==0),F%2){J(L,B,.272,.615,.653,.53,.746,u,ae);for(let V=1;V<=3;V++)J(L,B,.138*V,.997,.679,.02,.023,p,ae)}}for(let F of[-3.74,-1.55,1.55,3.74]){let B=2.67+A()*.42;for(let V of[-1,1])be(L,[F,B+1.04,.603],[F+V*.239,B+.18,.603],.018,u);be(L,[F,B+1.04,.603],[F,5.28,.603],.017,h),K(L,F,B,.603,.233,!1);for(let V=0;V<3;V++)for(let W=0;W<5+V;W++)Se(L,F+(V-1)*.144+.038*Math.cos(W),B+.16-W*.112,.88,.091,.118,.047,I([5345346,10139464,5017930]),O,6).rotation.z=W%2?.41:-.45}}}if(a){Pe(H,-3.176,0,.878,!0),J(H,-3.176,3.74,.534,1.512,2.444,.652,c),K(H,-4.144,2.62,.69,.236),J(H,3.15,.466,.634,2.73,.938,1.06,l,ae),J(H,3.15,.989,.634,2.806,.121,1.12,u,ae);for(let B of[2.24,3.15,4.06])J(H,B,.491,1.179,.81,.751,.09,y,ae),Se(H,B,.738,1.242,.051,.051,.049,m,Q),ge(H,B,1.066,.661,I([g,x,_]),.178);for(let B of[-1,1])K(H,B,1.139,.245,.159);ye(me,-3.071);let L=S(q,2.46,0,.654);ce(L,0,.01,0,4.34,2.12),J(L,0,.29,0,2.482,.418,1.18,p,ae),J(L,0,.613,0,2.413,.275,1.15,x),J(L,.29,.734,0,1.797,.117,1.205,y);for(let B=0;B<6;B++)for(let V=0;V<4;V++)J(L,-.459+.297*B,.803,(V-1.5)*.298,.288,.022,.289,I([_,y,15718822,15308645]));for(let B of[-1,1]){J(L,1.207*B,.567,0,.093,.976,1.227,h,ae);for(let V of[-1,1])Se(L,1.207*B,1.09,.537*V,.077,.077,.077,m,Q)}Se(L,-.895,.813,0,.244,.114,.478,v,O,16);let F=S(me,1.85,0,.674);Le(F,0,.163,0,.58,.5,.314,l,O,22),De(F,0,.319,0,.51,.072,u).rotation.x=t/2,Se(F,0,.32,0,.46,.103,.46,x);for(let B of[-1,1])K(q,B*1.072,1.136,.222,.153);for(let B=0;B<3;B++){let V=B*.84-3.86;J(q,V,.53,.533,.791,1.06,.838,_,ae),K(q,V,1.066,.51,.276)}We(H,3.5,1.076)}let Ge=S(Ie,0,.007,2.109);for(let L=0;L<4;L++){let F=[1.44,1.38,1.32,1.28][L];Le(Ge,0,.0013*L,0,F,F,.009,[h,l,x,l][L],O,44).scale.x=1.58}for(let L=0;L<20;L++){let F=L*n/20;J(Ge,Math.cos(F)*1.74,.008,Math.sin(F)*1.092,.11,.008,.109,x).rotation.y=.79}return ke(Ie),ke(Ce),ke(pe),e}var Wo=new z;function Jn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Wo.copy(e),Wo[n]=0,Wo.normalize();let c=.5*o/(o+a),h=1-Wo.angleTo(i)/l;return Math.sign(Wo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ur=class i extends tn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,x=u.length/6,v=new z,m=.5/o;for(let d=0,g=0;d<u.length;d+=3,g+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*r,u[d+1]=h.y*Math.sign(l.y)+c.y*r,u[d+2]=h.z*Math.sign(l.z)+c.z*r,f[d+0]=c.x,f[d+1]=c.y,f[d+2]=c.z,Math.floor(d/x)){case 0:v.set(1,0,0),p[g+0]=Jn(v,c,"z","y",r,n),p[g+1]=1-Jn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[g+0]=1-Jn(v,c,"z","y",r,n),p[g+1]=1-Jn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[g+0]=1-Jn(v,c,"x","z",r,e),p[g+1]=Jn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[g+0]=1-Jn(v,c,"x","z",r,e),p[g+1]=1-Jn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[g+0]=1-Jn(v,c,"x","y",r,e),p[g+1]=1-Jn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[g+0]=Jn(v,c,"x","y",r,e),p[g+1]=1-Jn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:ot,cos:gi,PI:Di,abs:mi,max:Dh,min:Jl,sqrt:e_}=Math,sd=Di*2,td=(i,e,t)=>new z(i,e,t),Xo=16773588,Ph=2496292,Ih=10829111,rs=16760381,Nr=9388332;var nd={teal:[1416593,676198,16756515],coral:[15688539,9845068,16759604],plum:[9589945,4335967,5563339],bakery:[16772043,12011562,14631987],greenhouse:[10206027,2847075,16751160],library:[10507944,5257064,16756577],home:[6791095,2901615,15308347]},id=new Qe(2.6,2.7,2.6);function Mt(i,e=0,t=0,n=0,s=""){let r=new At;return r.position.set(e,t,n),r.name=s,i&&i.add(r),r}function Fr(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){e.index||e.setIndex(Array.from({length:e.attributes.position.count},(f,p)=>p)),e.attributes.uv&&e.deleteAttribute("uv"),a&&e.rotateX(a),l&&e.rotateY(l),o&&e.rotateZ(o),e.translate(n,s,r);let c=e.attributes.normal,h=new Float32Array(c.count*3),u=new Qe(t);for(let f=0;f<c.count;f++){let p=.92+.09*c.getY(f);h[3*f]=u.r*p,h[3*f+1]=u.g*p,h[3*f+2]=u.b*(p+.035)}return e.setAttribute("color",new Rt(h,3)),(i.shapes??=[]).push(e),e}function rd(i,e){let t=new bt({vertexColors:!0,roughness:.73});return i.traverse(n=>{if(!n.shapes)return;let s=ns(n.shapes),r=new nt(s,t);r.receiveShadow=!0,n.add(r),delete n.shapes}),i.userData.tick=e,i.userData.dynamic=!0,e(0,0,0,"idle"),i}function Je(i,e,t,n,s,r,o=r,a=r,l=0,c=0,h=12){return Fr(i,new Kt(1,h,Math.ceil(h*.66)).scale(r,o,a),e,t,n,s,l,c)}function Gt(i,e,t,n,s,r,o,a,l,c=0,h=0,u=0){return Fr(i,new Ur(r,o,a,1,l),e,t,n,s,c,h,u)}function Bn(i,e,t,n=16){let s=[],r=[];for(let l=0;l<t.length;l++){let[c,h,u,f=0,p=0]=t[l];for(let x=0;x<n;x++){let v=x*sd/n;if(s.push(f+h*ot(v),c,p+u*gi(v)),l){let m=(l-1)*n+x,d=(l-1)*n+(x+1)%n;r.push(m,d,d+n,m,d+n,m+n)}}}let o=(t.length-1)*n;for(let l=2;l<n;l++)r.push(0,l,l-1,o,o+l-1,o+l);let a=new Tt;return a.setAttribute("position",new et(s,3)),a.setIndex(r),a.computeVertexNormals(),Fr(i,a,e)}function Et(i,e,t,n,s=1,r=6,o=0){let a=new fr(n.map(u=>td(...u))),l=o||Math.max(3,n.length*2-1),c=new Ro(a,l,t,r,!1),h=c.attributes.position;if(s!==1){for(let u=0;u<=l;u++){let f=u/l,p=a.getPointAt(f),x=1+(s-1)*f*f;for(let v=0;v<=r;v++){let m=u*(r+1)+v,d=td().fromBufferAttribute(h,m).sub(p).multiplyScalar(x).add(p);h.setXYZ(m,d.x,d.y,d.z)}}c.computeVertexNormals()}return Fr(i,c,e)}function un(i,e,t,n,s,r,o,a=1,l=0,c=0){return Fr(i,new gn(r,o,6,24).rotateX(Di*.5).scale(1,1,a),e,t,n,s,c,l)}function Lh(i,e,t,n,s,r=0){let o=new mn;for(let a=0;a<10;a++){let l=Di/2+sd*a/10+r,c=a%2?s*.52:s;a?o.lineTo(gi(l)*c,ot(l)*c):o.moveTo(gi(l)*c,ot(l)*c)}o.closePath(),Fr(i,new ws(o,{depth:s*.09,bevelSize:s*.05,bevelThickness:s*.06,bevelSegments:1}),rs,e,t,n)}var On=[-1,1];function od(i,e,t,n,s,r,o=!1){let a=[];for(let l of On){let c=Mt(i,l*e,t,n-.006,"eye");c.scale.setScalar(s),c.rotation.y=l*.31,a.push(c),Je(c,Ph,0,.003,0,.053,.064,.021,0,0,16),Je(c,o?9065270:16775395,0,-.003,.003,.05,.058,.023,0,0,16),Je(c,r,-l*.002,-.002,.013,.045,.056,.022,0,0,16),Je(c,1709858,-l*.003,.009,.021,.04,.047,.021,0,0,16),Je(c,1184284,-l*.004,.001,.024,.031,.039,.019),Je(c,id,-.015,.024,.043,.013,.013,.006,0,0,10),Je(c,id,.015,-.017,.041,.006,.006,.003,0,0,8),o||Et(c,Ph,.006,[[l*.027,.048,0],[l*.05,.04,0],[l*.064,.05,0]],.04)}return l=>{let c=l%3.81,h=l%6.53,u=Dh(0,1-mi(c-2.8)*12,1-mi(h-1.73)*14);for(let f of a)f.scale.y=s*(1-.94*u)}}function t_(i,e){let t=e==="greenhouse",n=e==="library",s=t?11822402:e==="bakery"?15177828:16759687,r=t?3481904:n?10436907:e==="home"?6836299:6762790,o=t?5386307:n?13326384:e==="home"?9204592:10242856;Bn(i,s,[[-.261,.04,.044,0,.058],[-.253,.106,.096,0,.04],[-.218,.181,.166,0,.019],[-.17,.237,.214],[-.109,.27,.247],[-.03,.278,.254],[.06,.277,.246],[.16,.25,.211],[.22,.186,.168],[.267,.045,.041]],32),Je(i,r,0,.019,-.067,.302,.301,.259,0,0,24);for(let h=0;h<9;h++){let u=(h-4)*.346,f=new Qe(r).lerp(new Qe(o),h%2?.34:.09),p=[.155,.108,.044,-.012,-.059,-.099,-.166].map((x,v)=>{let m=u+.08*ot(v*.8+h*.22)+.035,d=e_(1-((x-.019)/.301)**2)*(v===0?.76:v===1?.93:1);return[d*.286*ot(m),x,-.067-d*.243*gi(m)]});Et(i,f,.029+.0035*ot(h*4),p,.14,8)}let a=od(i,.11,-.045,.231,.91,t?11428647:3696763);for(let h of On){Je(i,s,.265*h,-.075,-.004,.063,.077,.054),Je(i,t?9914935:14844520,.29*h,-.072,.039,.027,.043,.014);let u=Mt(i,.178*h,-.108,.179);u.rotation.y=h*.694,Je(u,t?11819335:16092022,0,0,0,.044,.016,.008,.08*h),Et(i,r,.014,[[h*.066,.05,.241],[h*.106,.069,.231],[h*.135,.07,.214],[h*.165,.059,.19]],.18),Je(i,r,h*.251,.052,.069,.053,.127,.066,h*.25),Je(i,o,h*.254,.053,.101,.023,.092,.037,h*.25);for(let f=0;f<3;f++)Je(i,r,h*(.213-f*.064),-.093,-.154-f*.028,.074,.116,.085,.26*h,0,10);n&&(un(i,4203566,h*.112,-.041,.264,.087,.009,.86,Di/2),Et(i,4203566,.008,[[h*.193,-.045,.258],[h*.243,-.038,.16],[h*.28,-.027,.042]]))}n&&Et(i,4203566,.007,[[-.035,-.035,.264],[0,-.028,.275],[.035,-.035,.264]]),Je(i,t?12084034:16295288,0,-.096,.247,.027,.022,.018);let l=Mt(i,0,-.155,.217,"smile");Et(l,8859443,.008,[[-.059,.025,.014],[-.026,.003,.005],[0,0,.003],[.026,.004,.005],[.059,.024,.014]],.5);let c=Mt(l,0,.014,.006,"talk");Je(c,7219497,0,0,0,.039,.028,.011),Je(c,15364205,0,-.014,.008,.023,.009,.005);for(let h=0;h<4;h++){let u=h*.063;Et(i,h%2?r:o,.056,[[.135-u,.233,.128],[.046-u,.167,.208],[-.031-u,.114,.233-u*.32],[-.116-u*.87,.101-u*.36,.206-u*.58]],.07,9)}if(Et(i,r,.063,[[.106,.221,.151],[.142,.149,.193],[.204,.108,.177],[.254,.054,.134]],.12,10),Et(i,o,.019,[[.143,.218,.182],[.18,.146,.217],[.229,.102,.202]],.06),e==="library"){Je(i,r,.065,.25,-.209,.153,.148,.133),un(i,rs,.065,.207,-.209,.137,.019);for(let h of On)Je(i,Ih,h*.084,.237,.156,.102,.064,.055,h*.34);Je(i,rs,0,.24,.203,.046)}else if(e==="bakery"){Bn(i,Xo,[[.119,.319,.309],[.14,.329,.321],[.274,.309,.295],[.325,.281,.271]],24);for(let h=0;h<8;h++)Je(i,16775661,.185*gi(h*Di/4),.349,.176*ot(h*Di/4),.154,.145,.154);Je(i,16774111,0,.392,0,.238,.158,.238),un(i,Ih,0,.173,0,.323,.014,.982),Je(i,r,-.036,-.129,.235,.056,.022,.017,-.18),Je(i,r,.036,-.129,.235,.056,.022,.017,.18)}else{let h=Mt(i,0,.154,-.025,"cap");h.rotation.z=-.084,h.rotation.x=-.095;let u=e==="greenhouse",f=u?15049282:e==="home"?5730695:15971145;Bn(h,f,[[-.016,.303,.292],[.033,.317,.307],[.1,.291,.27],[.158,.243,.224],[.195,.159,.161],[.209,.024,.026]],24),Je(h,f,0,0,u?0:.138,u?.407:.304,.029,u?.388:.267,0,-.09,24),un(h,u?Ih:9786162,0,.051,0,.3,.027,.958),Je(h,13665065,0,.212,0,.041,.023,.038);for(let x of[0,1.57,3.14,4.71]){let v=[[.299,.062],[.28,.118],[.224,.174],[.117,.204],[.014,.21]].map(([m,d])=>[gi(x)*m,d,ot(x)*m*.94]);Et(h,u?15644760:14192952,.004,v,.75)}let p=Mt(h,.163,.086,.235);p.rotation.y=.62,Je(p,1604727,0,0,0,.058,.057,.016),Lh(p,0,0,.018,.039);for(let x of On)Je(p,x===1?1480052:10798664,.045,.059,-.019,.016,.056,.012,-x*.53)}return(h,u)=>{a(h),c.scale.y=u?.58+.41*ot(h*20):.008,c.visible=u}}function n_(i){let e=Mt(i,0,.258,-.16,"satchel");e.rotation.y=Di,Gt(e,Nr,0,0,0,.379,.376,.204,.071),Gt(e,13264943,0,.022,.011,.366,.342,.211,.065),Gt(e,15174208,0,.093,.103,.362,.172,.059,.052),Gt(e,10437932,0,-.083,.114,.292,.155,.073,.044),Gt(e,15173693,0,-.082,.133,.279,.134,.065,.042),Gt(e,Nr,0,-.044,.157,.067,.128,.027,.012),Gt(e,rs,0,-.066,.178,.065,.054,.02,.01),Gt(e,10898727,0,-.067,.19,.04,.028,.01,.005),Je(e,2325880,0,.101,.137,.063,.062,.016),Lh(e,0,.102,.153,.043,.06);for(let n of On)Gt(e,8993827,n*.125,.094,.128,.047,.21,.024,.011),Je(e,rs,n*.125,.039,.145,.013,.013,.008,0,0,8),Et(e,Nr,.025,[[.11*n,.137,.01],[.13*n,.174,-.11],[.133*n,.123,-.247],[.119*n,.036,-.273],[.113*n,-.083,-.284],[.133*n,-.146,-.112]]);let t=Mt(e,0,.207,.034);t.rotation.z=Di/2,Bn(t,4749706,[[-.226,.056,.056],[-.21,.069,.069],[.21,.069,.069],[.226,.056,.056]]);for(let n of On)un(t,Nr,0,n*.129,0,.068,.014),un(t,10077618,0,n*.223,0,.043,.011);Gt(e,2656391,-.204,-.052,.019,.083,.174,.097,.033),Gt(e,16365383,-.204,.047,.019,.069,.039,.064,.01),Gt(e,Nr,-.204,-.071,.019,.091,.05,.107,.012),Gt(e,Xo,.193,.002,.027,.083,.181,.048,.015,-.104),Gt(e,12145960,.189,-.061,.03,.09,.104,.077,.018)}function ad(i,e){let[t,n,s]=nd[e]||nd.teal,r=i==="greenhouse"?12150085:i==="bakery"?15243623:16760715,o=Mt(null,0,0,0,i),a=Mt(o,0,.465,0,"hips"),l=Mt(a,0,.003,0,"spine"),c=Mt(l,0,.772,.015,"head"),h=t_(c,i);Je(a,3424349,0,.027,0,.187,.108,.135),Bn(l,t,[[-.002,.187,.14],[.012,.216,.165],[.086,.207,.166],[.159,.193,.155],[.32,.183,.142],[.39,.208,.126],[.449,.17,.12],[.486,.103,.1]],20),Bn(l,n,[[-.007,.194,.143],[.005,.22,.167],[.034,.218,.17],[.044,.211,.165]]),Et(l,n,.011,[[0,.02,.165],[0,.184,.154],[0,.374,.132]]);for(let y=0;y<3;y++)Je(l,rs,0,.102+.095*y,.167-.01*y,.014,.014,.009,0,0,8);if(un(l,s,0,.457,0,.16,.056,.86,-.11,.09),un(l,s,0,.491,0,.144,.047,.91,.08,-.174),Je(l,s,.149,.434,.098,.059,.052,.05),Gt(l,s,.185,.364,.115,.083,.145,.045,.019,.32),i==="explorer"&&n_(l),i==="bakery"||i==="greenhouse"){Bn(l,i==="bakery"?16777215:n,[[-.049,.213,.094,0,.089],[.004,.212,.079,0,.109],[.204,.17,.051,0,.125],[.345,.125,.034,0,.111]]),Gt(l,i==="bakery"?15779992:1796448,0,.12,.19,.192,.106,.017,.015);for(let y of On)Je(l,rs,y*.088,.307,.142,.018,.018,.008)}let u=[],f=[];for(let y of On){(i==="explorer"||i==="home")&&Gt(l,n,y*.117,.113,.131,.107,.054,.024,.014,-y*.359);let _=Mt(l,y*.198,.369,0,"shoulder");Bn(_,t,[[-.19,.068,.071],[-.14,.079,.082],[-.051,.078,.084],[.021,.073,.071],[.053,.045,.045],[.064,.018,.018]],12);let R=Mt(_,0,-.164,0,"elbow");Je(R,t,0,-.041,0,.071,.107,.075),un(R,Xo,0,-.096,0,.055,.021),Je(R,r,0,-.16,0,.061,.077,.065),Je(R,r,-y*.032,-.143,.047,.033,.045,.035),f.push({a:_,elbow:R,s:y});let T=Mt(a,y*.103,0,0,"thigh");Bn(T,3688798,[[-.177,.079,.085],[-.105,.092,.093],[-.012,.089,.089],[.04,.062,.068]],12),un(T,5270147,0,-.149,0,.082,.017);let A=Mt(T,0,-.172,0,"knee");Je(A,Xo,0,-.057,0,.069,.106,.067),un(A,n,0,-.064,0,.064,.01);let I=Mt(A,0,-.168,0,"boot");Gt(I,5386030,0,-.097,.041,.179,.055,.269,.026),Gt(I,11358507,0,-.038,.039,.173,.121,.256,.052),Je(I,14121268,0,-.051,.116,.089,.051,.072),un(I,10108199,0,-.005,0,.077,.024),un(I,Nr,0,.006,0,.073,.021);for(let S=0;S<2;S++)Et(I,Xo,.008,[[-.05,.006+S*.017,.112-S*.036],[0,.018+S*.018,.109-S*.036],[.05,.006+S*.017,.112-S*.036]],1,5,3);u.push({leg:T,knee:A,boot:I,s:y})}let p=0,x=0,v=0,m=0,d=0,g=i.length*.39;return rd(o,(y,_,R=0,T="idle")=>{let A=y+g,I=1-Math.exp(-14*_),S=T==="happy",E=T==="jump",N=T==="sit",O=T==="pet"||T==="brush",Q=T==="build",le=T==="run"||R>2.45,oe=R>.08?Jl(1,R/1.5):T==="walk"||le?1:0;p+=_*(5.4+Jl(4,R)*1.7),x+=I*(oe-x),v+=I*((O?.59:Q?.22:le?.15:0)-v),m+=I*((S?2.43:E?1.12:0)-m),d+=I*((O?.62:T==="carry"?.91:T==="open"?1.31:Q?.96+.46*ot(y*8):0)-d);let he=ot(p)*x,ae=S?.093*mi(ot(A*6)):E?.27*mi(ot(y*4)):0;a.position.y=.465+ae+.009*x-(N?.25:O?.04:0),a.rotation.y=.095*he,l.rotation.set(v+.02*ot(A*3.1),-.195*he,-.061*he+.015*ot(A*2.8)),c.rotation.set(-v*.55-.05+.043*ot(A*2.12)+.014*x*ot(p*2),.187*ot(A*1.42)*(1-x)+.077*he,.045*ot(A*1.89)+he*.057),h(A,T==="talk"||S);for(let{leg:te,knee:_e,boot:Ae,s:J}of u){let Se=Dh(0,gi(p)*J)*x,Le=Se*(le?1.02:.71)+.08*x;te.rotation.x=N?-1.45:E?-.62:-J*he*(le?.68:.49)-Le*.51,_e.rotation.x=N?1.46:E?.97:Le;let De=.172*(1-gi(te.rotation.x))+.168*(1-gi(te.rotation.x+_e.rotation.x));te.position.y=!N&&!E?-x*(.009+De)*(1-Se):0,Ae.rotation.x=-(_e.rotation.x+te.rotation.x)*.71}for(let{a:te,elbow:_e,s:Ae}of f)te.rotation.set(Ae*he*(le?.82:.57)-d*(T==="open"&&Ae<0?.15:1),0,Ae*(.154+.037*ot(A*3)+m+(S?.09*ot(y*11):0))),_e.rotation.x=-(.12+(le?.67:.12)*x+(T==="carry"?.9:0)+(O?.36+.34*ot(A*9):0)),_e.rotation.z=Ae*(T==="carry"?-.48:-.07)})}var Uh=(i="teal")=>ad("explorer",i),ld=i=>ad(i,i);function cd(){let r=Mt(null,0,0,0,"puppy"),o=Mt(r,0,.306,0,"haunches"),a=Mt(o,0,0,.075,"heart"),l=Mt(a,0,.272,.208,"puppy head");Je(a,15571776,0,.01,-.076,.168,.162,.309,0,-.06,20),Je(a,16760157,0,.059,.081,.187,.214,.176,0,.33,18),Je(a,16769960,0,.027,.129,.153,.185,.151,0,.11,16);for(let g of On)Et(a,16760157,.06,[[g*.138,.101,.135],[g*.16,.049,.158],[g*.178,-.012,.156]],.03,7),Et(a,16769960,.052,[[g*.079,.085,.239],[g*.076,.018,.261],[g*.051,-.092,.265]],.12,7),Je(a,15175477,g*.111,.01,-.263,.084,.143,.122,.113*g,.26);un(a,1280915,0,.15,.123,.18,.041,.93,.225),un(a,545378,0,.123,.13,.177,.017,.98,.199),un(a,rs,0,.079,.328,.025,.006,1,Di/2),Je(a,1733241,0,.036,.335,.048,.048,.015),Lh(a,0,.035,.353,.039);let c=Mt(o,0,.058,-.251,"tail");Et(c,15571776,.061,[[0,0,0],[0,.019,-.104],[0,.115,-.203],[0,.254,-.219]],.55,11),Et(c,16769960,.047,[[0,.148,-.19],[0,.24,-.218],[0,.327,-.194],[0,.363,-.157]],.06,10);for(let g of On)Et(c,16760157,.038,[[0,.061,-.162],[g*.038,.128,-.23],[g*.039,.213,-.249]],.03,7);Bn(l,16760157,[[-.196,.05,.054,0,.031],[-.181,.121,.131,0,.012],[-.135,.202,.173],[-.078,.231,.211],[-.013,.24,.214],[.079,.234,.205],[.162,.197,.18],[.212,.133,.14],[.234,.074,.077],[.24,.023,.025]],28);for(let g of On){let y=g*.198;Je(l,15571776,g*.163,.006,.094,.084,.121,.109,.133*g),Et(l,16760157,.054,[[y,.013,.063],[g*.221,-.048,.053],[g*.267,-.08,.008]],.06,8),Et(l,16769960,.049,[[g*.184,-.066,.051],[g*.205,-.104,.05],[g*.24,-.13,.043]],.02),Je(l,16769960,g*.113,.088,.181,.051,.022,.019,-g*.28)}Je(l,16764800,0,.003,.204,.048,.149,.018);let h=od(l,.103,.002,.194,.99,9194528,!0);Je(l,16769960,0,-.141,.184,.109,.066,.076),Je(l,6631209,0,-.132,.218,.082,.059,.064);let u=Mt(l,0,-.147,.256,"tongue");Gt(u,15625591,0,-.031,0,.084,.093,.042,.021),Je(u,16746886,0,-.065,.001,.042,.031,.021),Et(u,14112105,.003,[[0,.002,.023],[0,-.037,.022],[0,-.067,.021]],.2);let f=[],p=[];Object.defineProperty(r.userData,"mouth",{value:Mt(l,0,-.145,.308,"fetch grip")});for(let g of On){Je(l,16769960,g*.054,-.084,.222,.085,.066,.089,.2*g,.04,18);for(let[_,R,T]of[[.079,-.093,.307],[.104,-.104,.294],[.091,-.108,.297]])Je(l,12416054,g*_,R,T,.005,.005,.004,0,0,7);let y=Mt(l,g*.181,.121,-.013,"floppy ear");Bn(y,12541989,[[-.28,.011,.016,.094*g,.012],[-.264,.043,.062,.101*g,.003],[-.214,.071,.096,.097*g,-.004],[-.129,.069,.139,.084*g,-.014],[-.044,.074,.12,.073*g,-.009],[.042,.077,.088,.043*g,0],[.075,.046,.044,.016*g,.013],[.083,.015,.02]],16),Et(y,15043131,.016,[[g*.046,.04,.072],[g*.085,.009,.092],[g*.1,-.103,.115],[g*.109,-.192,.103]],.07,7),Et(y,14121261,.014,[[g*.085,-.01,-.097],[g*.108,-.133,-.141],[g*.113,-.22,-.091]],.05,7),f.push({e:y,s:g});for(let _ of[!0,!1]){let R=Mt(o,g*.105,.012,_?.17:-.182,"pup leg");Je(R,_?16760157:15571776,0,-.049,0,.079,.113,.083,0,_?-.04:-.19);let T=Mt(R,0,-.12,0,"pup paw");Bn(T,_?16760157:15571776,[[-.131,.057,.057],[-.062,.06,.061],[.024,.07,.067]],12),Je(T,16769960,0,-.14,.026,.077,.06,.094,0,0,14);for(let A=-1;A<=1;A++)Je(T,16771508,A*.037,-.157,.084-mi(A)*.014,.034,.04,.043,0,0,9);p.push({leg:R,paw:T,sign:g*(_?1:-1),fore:_})}}Bn(l,Ph,[[-.096,.012,.018,0,.302],[-.076,.044,.033,0,.311],[-.047,.057,.038,0,.306],[-.031,.043,.029,0,.307],[-.025,.019,.018,0,.309]],16),Je(l,8545117,-.012,-.041,.339,.02,.007,.007,0,0,8);for(let g of On)Je(l,1511962,g*.031,-.063,.338,.011,.008,.004,0,0,8);Et(l,15571776,.049,[[-.083,.193,.029],[.014,.229,.018],[.102,.241,-.006]],.06,9),Et(l,16760157,.042,[[-.077,.203,.093],[-.017,.239,.079],[.023,.266,.026]],.03,9);let x=0,v=0,m=0,d=0;return rd(r,(g,y,_=0,R="idle")=>{let T=R==="happy"||R==="pet"||R==="brush",A=R==="run"||_>2.5,I=R==="sit",S=R==="eat",E=1-Math.exp(-12*y);v+=E*((_>.05?Jl(1,_/1.2):R==="walk"||A?1:0)-v),m+=E*((I?1:0)-m),d+=E*((S?1:0)-d),x+=y*(8+Jl(3.6,_)*2.25);let N=ot(x)*v;o.position.y=.306+.022*mi(N)+.005*ot(g*3.31)-m*.084+(R==="jump"?.24*mi(ot(g*5)):T?.028*mi(ot(g*6)):0),o.rotation.x=-.4*m,a.rotation.x=.025*ot(g*3.93)+d*.39,a.rotation.z=.056*N,l.rotation.set(-.125+.044*ot(g*3.14)+d*(.96+.113*ot(14*g))+.33*m-T*.16,(1-v)*.244*ot(g*1.672),T?.134*ot(g*8):.096*ot(g*1.99)+N*.026),l.position.y=.275-d*.102+.006*ot(g*4.2),l.position.z=.208+.089*d,u.visible=R!=="carry"&&!S,u.scale.y=.652+(T?.41:.108)+.117*ot(g*8.7),u.rotation.x=-.414-.067*ot(g*8.4),c.rotation.z=ot(g*(T?13:6.8))*(T?1.21:.699),c.rotation.x=.187+.17*ot(g*5.07),c.rotation.y=.556*ot(g*(T?13:6.8)),h(g+1.73);for(let{e:O,s:Q}of f)O.rotation.z=Q*(.095+.167*mi(N)+(T?.129+.097*ot(g*12):0)),O.rotation.x=v*.462+.15*N-d;for(let{leg:O,paw:Q,sign:le,fore:oe}of p){let he=v*Dh(0,gi(x)*le);O.rotation.x=-le*N*(A?.774:.495)-he*.386+m*(oe?.35:-1.14),Q.rotation.x=he*.654+(oe?0:1.62*m),O.position.y=.012+(oe?0:.055*m)+he*.057-(1-he)*.037*mi(N)}})}import{orderFor as i_}from"./math-rules.mjs";function hd(i=2,e=1,t=2){let{groups:n,each:s}=i_("cookie",{grade:i,seed:e,level:t}),r=Math.min(i<2?2:4,n),o=Math.min(4,s);return{plates:r,size:o,total:r*o}}function ud(i,e){return Array.isArray(i)&&i.length===e.plates&&i.every(t=>Number.isInteger(t)&&t>0&&t===e.size)&&i.reduce((t,n)=>t+n,0)===e.total}function fd(i,e,t,n=-1){if(!Number.isInteger(t)||t<0||t>=i.plates||n===t||n>=i.plates||!Number.isInteger(n)||n<-1||e.length!==i.plates||e.some(r=>!Number.isInteger(r)||r<0||r>i.size)||e[t]===i.size||e.reduce((r,o)=>r+o,0)>i.total||n>=0&&e[n]===0)return e;let s=e.slice();return n>=0&&s[n]--,s[t]++,s}function dd(i,e){let t=Math.min(7,Math.max(0,i));return{root:e&&t>=2,stem:e?Math.max(0,(t-3)/4):0,leaves:e&&t>=5?t>=7?4:2:0}}var qo=["On festival day, Hana hung a golden pinwheel above the bridge. \u201COur paper sun will welcome everyone!\u201D she said.","A gust of wind tugged it free. The sun tumbled away. Hana searched the bridge, but she saw only one shiny scrap.","Her puppy Moss sniffed the scrap. It smelled of honey from the bakery. Hana had made the pinwheel there that morning.","Moss dashed toward the trees. Hana spotted a glimmer, a tiny flash of gold, between the green branches.","The pinwheel was caught in a low branch. Hana gently lifted it out. This time she tied its stick to the rail with a sturdy red bow.","The pinwheel spun in the breeze. As the first guests crossed the bridge, Hana gave Moss a special dog biscuit. They had saved the festival sun together."],Fs=[{topic:"main idea",ask:"What was the story mostly about?",choices:["Building a bridge","Finding a lost decoration","Making honey"],answer:1,hint:"Think about what Hana wanted to bring back."},{topic:"cause and effect",ask:"Why did the pinwheel tumble away?",choices:["A gust blew it free","Moss grabbed it","Hana dropped it"],answer:0,hint:"Remember what happened just after Hana hung it up."},{topic:"vocabulary",ask:"What did Hana see when she noticed a glimmer?",choices:["A big shadow","A noisy branch","A tiny flash of light"],answer:2,hint:"What could sunlight do to golden paper?"},{topic:"sequence",ask:"What happened just after Moss sniffed the scrap?",choices:["Guests arrived","He ran to the trees","Hana made a sun"],answer:1,hint:"Where did Hana look next?"},{topic:"inference",ask:"Why did Hana use a sturdy bow?",choices:["To keep the sun in place","To feed Moss","To hide the bridge"],answer:0,hint:"What could happen if the wind came back?"}];function pd(i,e){let t=new At,n=e.state,s=new Map,r=new Map,o=new Map,a=()=>{},l=()=>{},c=()=>{},h=null,u=null,f="",p="",x=null,v=!1,m=!1,d=0,g=null,y=(de,ve)=>{let D=d;return{label:de,run:()=>{!v&&d===D&&ve()}}},_=(de,ve,D,K,Y)=>{let H=new At;return H.position.set(ve,D,K),de.add(H),Y&&(H.name=Y,H.userData.action=Y,o.set(Y,H)),H};function R(de,ve,D,K,Y,H,q,me,pe){if(s.has(D)||s.set(D,new bt({color:D,roughness:.65})),!r.has(ve)){let ue=ve==="ball"?new Kt(1,14,10):ve==="box"?new Ur(1,1,1,1,.085):ve==="ring"?new gn(1,.051,6,36):new Ft(1,+ve,1,28);r.set(ve,ue)}let xe=new nt(r.get(ve),s.get(D));return xe.position.set(K,Y,H),xe.scale.set(q,me,pe),xe.receiveShadow=!0,de.add(xe),xe}let T=(de,ve,D,K,Y,H,q,me)=>R(de,"box",ve,D,K,Y,H,q,me),A=(de,ve,D,K,Y,H,q=H,me=H)=>R(de,"ball",ve,D,K,Y,H,q,me),I=(de,ve,D,K,Y,H,q,me=1)=>R(de,me,ve,D,K,Y,H,q,H),S=(de,ve,D,K,Y,H)=>{let q=R(de,"ring",ve,D,K,Y,H,H,H);return q.rotation.x=Math.PI/2,q};function E(de,ve,D,K,Y,H,q,me,pe){let xe=new z(H-D,q-K,me-Y),ue=I(de,ve,(D+H)/2,(K+q)/2,(Y+me)/2,pe,xe.length());return ue.quaternion.setFromUnitVectors(new z(0,1,0),xe.normalize()),ue}let N=3642533,O=16773322,Q=14241081,le=16759092,oe=6960421,he=7322178,ae=()=>e.save();function te(de,ve,D=[],K="",Y=ve){f=Y,p=K||Y,e.ui(de,ve,D),Y&&e.say(Y)}function _e(){d++,u=h=x=null,a=l=()=>{},o.clear(),t.clear(),m=!1,c(),ae()}function Ae(de){v||(v=!0,n.done=!0,e.complete(de),e.say(de))}function J(de,ve,D,K,Y,H,q){m=!0;let me=D.map((pe,xe)=>y(String(pe),()=>{let ue=xe===K;e.attempt(ue,H),ue?(e.sound("collect"),q()):(e.sound("retry"),te(de,ve+" "+Y,me,Y,Y),f=ve)}));te(de,ve,me,Y)}function Se(de,ve,D=.028){let K=o.get(de);K&&(h=S(K,16768624,0,D,0,ve),h.material.emissive.setHex(11830044))}function Le(de,ve,D,K,Y=.125){let H="cookie"+Y;if(r.has(H))return R(de,H,"chipFinish",ve,D,K,1,1,1);let q=new At;I(q,12151341,0,.024,0,Y,.044),I(q,16235360,0,.052,0,Y*.93,.037,1.07);for(let pe=0;pe<6;pe++){let xe=pe*2.4,ue=Y*(pe===5?.12:.61);A(q,pe%3?5779236:8141348,Math.cos(xe)*ue,.071,Math.sin(xe)*ue,Y*.14,.011,Y*.15)}let me=q.children.map(pe=>{pe.updateMatrix();let xe=pe.geometry.clone().applyMatrix4(pe.matrix),ue=xe.attributes.position.count,Ce=new Rt(new Float32Array(ue*3),3),P=pe.material.color;for(let w=0;w<ue;w++)Ce.setXYZ(w,P.r,P.g,P.b);return xe.setAttribute("color",Ce),xe});r.set(H,ns(me));for(let pe of me)pe.dispose();return s.has("chipFinish")||s.set("chipFinish",new bt({vertexColors:!0,roughness:.82})),R(de,H,"chipFinish",ve,D,K,1,1,1)}function De(){n.order??=hd(e.grade||2,Math.floor(Math.random()*1e4),e.level);let{plates:de,size:ve,total:D}=n.order;n.counts??=Array(de).fill(0),n.stage??=0;let K=n.counts.reduce((q,me)=>q+me,0),Y=q=>(q-(de-1)/2)*.92;if(n.stage===0){let q=_(t,.67,0,.05,"bowl");I(q,N,0,.245,0,.62,.49,.5),S(q,O,0,.468,0,.624),I(q,16771248,0,.475,0,.58,.037),S(q,2125959,0,.17,0,.421);let me=_(q,0,.44,0);E(me,oe,.12,0,0,.64,.57,-.2,.043),A(me,12613950,.12,.017,0,.096,.055,.147);let pe=_(t,-.83,0,.08,"chips");I(pe,Q,0,.156,0,.395,.31,.73),S(pe,O,0,.31,0,.395);for(let xe=0;xe<26;xe++){let ue=xe*2.4,Ce=.061*Math.sqrt(xe);I(pe,xe%2?5582883:7486759,Ce*Math.cos(ue),.421-.22*Ce,Ce*Math.sin(ue),.015,.115,4.4)}Se("chips",.421),te("Chocolate chip day","Drag the chips into the big mixing bowl.",[],"Tap the red cup, then the blue bowl."),l=xe=>{xe==="chips"?(u="chips",pe.position.y=.14,te("Ready to bake","Tap the big blue bowl to add your chips.")):xe==="bowl"&&u==="chips"&&(e.sound("cook"),n.stage=1,_e())};return}let H=_(t,0,0,-.61,"cookie");T(H,5465980,0,.052,0,2.96,.104,.92),T(H,16772552,0,.109,0,2.78,.028,.806);for(let q of[-1,1])T(H,3753809,q*1.512,.101,0,.18,.063,.52);for(let q=0;q<D-K;q++){let me=Math.ceil(D/2);Le(H,(q%me-(me-1)/2)*Math.min(.48,2.57/me),.121,Math.floor(q/me)*.344-.173,.147)}for(let q=0;q<de;q++){let me=_(t,Y(q),0,.555,"plate:"+q);I(me,O,0,.05,0,.427,.091,.82),S(me,N,0,.094,0,.409),S(me,16104524,0,.096,0,.365);for(let pe=0;pe<n.counts[q];pe++){let xe=Le(me,(pe%2-.5)*.3,.1,(Math.floor(pe/2)-.5)*.302,.136);if(q===g&&pe===n.counts[q]-1){let ue=0;a=(Ce,P)=>{ue=Math.min(1,ue+P*3.8),xe.position.y=.1+Math.sin(ue*Math.PI)*.19,xe.rotation.y=.4*(1-ue)}}}}if(n.stage===1){let q="Share "+D+" cookies equally on "+de+" plates. "+(D-K)+" left.",me="Drag from the tray to a plate, or tap the tray and then the plate. Give each plate one at a time.",pe=K?[y("Start over",()=>{n.counts.fill(0),_e()})]:[];te("Festival bakery",q+(K?"":" Drag one to a plate."),pe,me,K?"":q+" "+me),f=q,l=xe=>{if(xe==="cookie"){u=xe,H.position.y=.105,e.sound("collect"),e.ui("Cookie picked up","Tap a plate to share one cookie.",pe);return}if(!xe?.startsWith("plate:"))return;let ue=Number(xe.split(":")[1]);if(!u){if(n.counts[ue]===0){te("Pick up a cookie","Tap the tray first, then tap a plate.",pe,me);return}u=xe,o.get(xe).position.y=.086,e.ui("Move a cookie","Choose a different plate.",pe);return}let Ce=fd(n.order,n.counts,ue,u==="cookie"?-1:Number(u.split(":")[1]));if(Ce===n.counts){e.sound("retry"),u=null,H.position.y=0,e.ui("Check your groups","Try a plate with fewer cookies.",pe);for(let P=0;P<de;P++)o.get("plate:"+P).position.y=0;return}n.counts=Ce,g=ue,e.sound("pizza-place"),ud(Ce,n.order)&&(n.stage=2),_e(),g=null}}else{let q=n.stage===3,me=q?ve:D,pe=(D+ve+(q?1:0))%3,xe=[me-1,me+1];xe.splice(pe,0,me),J(q?"Equal sharing":"Equal groups",q?D+" cookies shared equally among "+de+" friends. How many each?":de+" plates with "+ve+" cookies on each. How many cookies altogether?",xe,pe,q?"Count just one plate.":"Count all the cookies on the plates.",q?"division":"multiplication",()=>{q?Ae(de+" \xD7 "+ve+" = "+D+" cookies. "+D+" \xF7 "+de+" = "+ve+" each!"):(n.stage=3,_e())})}}function be(){n.stage??=0,n.beans??=[!1,!1],n.day??=0;let de=n.day,ve=null;for(let K=0;K<2;K++){let Y=_(t,K===0?-.795:.795,0,-.35,"pot:"+K),H=de&&K===0?5256486:10973253;I(Y,K===0?N:Q,0,.25,0,.44,.494,.71),I(Y,K===0?1533302:11878957,0,.453,0,.475,.119),S(Y,O,0,.509,0,.457),I(Y,H,0,.518,0,.421,.056);for(let xe=0;xe<18;xe++){let ue=xe*2.4,Ce=.384*Math.sqrt((xe+1)/18);A(Y,xe%3?H:9593666,Ce*Math.cos(ue),.545,Ce*Math.sin(ue),.035,.018,.029)}n.beans[K]&&(A(Y,15778432,0,.559,0,.143,.072,.093),A(Y,10247210,0,.62,.023,.064,.014,.025));let{stem:q,root:me,leaves:pe}=dd(de,K===0);if(me&&E(Y,O,.039,.6,.021,.147,.552,.096,.022),q>0){ve=_(Y,0,.55,0);let xe=.86*q;I(ve,4298306,0,xe/2,0,.027,xe,1.5);for(let ue=0;ue<pe;ue++){let Ce=_(ve,0,xe*(ue<2?.54:.89),0);Ce.rotation.y=ue*Math.PI+(ue<2?.14:1.01);let P=A(Ce,ue%2?he:6136123,.198,.096,0,.244,.055,.122);P.rotation.z=.43,E(Ce,11065436,.02,.06,0,.385,.211,0,.012)}A(ve,10406728,0,xe,.005,.057,.113,.052),ve.scale.setScalar(.55)}}if(n.stage===0){let K=_(t,0,0,.706,"seed");T(K,15251295,0,.056,0,.96,.104,.551),T(K,O,0,.116,0,.842,.018,.457),n.beans.forEach((Y,H)=>{Y||(A(K,12083757,(H-.5)*.416,.226,0,.169,.091,.118),A(K,15845002,(H-.5)*.416,.304,.01,.069,.024,.04))}),te("Bean lab \xB7 Simulation","Plant a bean in each pot. Both get the same soil, warmth, air and light.",[],"Tap the seed packet, then a pot. Repeat for the other pot."),l=Y=>{if(Y==="seed"&&(u=Y,K.position.y=.104,e.sound("collect"),e.ui("Plant a seed","Tap an empty pot.",[])),Y?.startsWith("pot:")&&u==="seed"){let H=+Y.slice(-1);if(n.beans[H]){e.ui("One in each","Try the empty pot.",[]);return}n.beans[H]=!0,e.sound("build"),n.beans.every(Boolean)&&(n.stage=1),_e()}}}else if(n.stage===1)te("Predict","We will water only the blue pot. Which bean do you think will sprout first?",["Blue","Red","Same time"].map((K,Y)=>y(K,()=>{n.prediction=Y,n.stage=2,_e()})),"A prediction is a careful guess. We will test it.");else if(n.stage===2){let K=_(t,0,0,.615,"water");I(K,5552326,0,.212,0,.274,.421),S(K,2653840,0,.413,0,.274),I(K,2325403,0,.424,0,.21,.015),E(K,4562864,-.219,.16,0,-.57,.499,0,.056),A(K,16037693,-.585,.51,0,.106,.083,.097);let Y=S(K,4234156,.283,.243,0,.171);Y.scale.z*=3,Y.rotation.x=0,Se("water",.31),te("Test your prediction","Drag the can to the blue pot. Leave the red pot dry.",[],"Tap the watering can, then the pot on the left."),l=H=>{H==="water"&&(u=H,K.position.y=.125,e.ui("Watering can","Choose the blue pot.",[])),H==="pot:0"&&u==="water"?(e.sound("water"),n.stage=3,n.day=1,_e()):H==="pot:1"&&te("Keep one pot dry","Leave red dry so we can compare the two seeds.")}}else if(n.stage===3){let K={1:"The bean in moist soil starts taking in water.",2:"A tiny root breaks through the seed coat in the blue pot.",4:"Now a green shoot rises above the soil.",5:"The new leaves open toward the light.",7:"One seedling has leaves. The other bean is still dry."},Y=[1,2,4,5,7],H=Y[Y.indexOf(de)+1];te("Simulated day "+de,K[de],[y(H?"Day "+H:"Compare",()=>{e.sound("experiment"),H?n.day=H:n.stage=4,_e()})],"Only the blue pot gets water. Watch both pots as days pass.")}else n.stage===4?J("Observe","Which bean sprouted in our model?",["Blue","Red","Both"],0,"Look for the pot with a green stem.","observation",()=>{n.stage=5,_e()}):J("Explain","What did we change that helped the blue seed sprout?",["More light","More heat","Added water"],2,"We gave both pots the same warmth, air and light.","germination",()=>Ae((n.prediction===0?"Your prediction matched! ":"We learned from the test! ")+"Beans need moisture, air and suitable warmth to sprout."));let D=0;a=(K,Y)=>{D+=Y,ve&&ve.scale.setScalar(.55+.45*Math.min(1,D*1.7))}}function ce(){n.page??=0,n.check??=0,n.clue??=!1;let de=n.page,ve=_(t,0,.056,.031);for(let ue of[-1,1]){let Ce=_(ve,ue*.845,0,0);Ce.rotation.z=ue*.045,T(Ce,8664641,0,0,0,1.704,.123,2.024);for(let P=0;P<3;P++)T(Ce,P===1?16109454:O,0,.081+.039*P,0,1.612,.048,1.929);T(Ce,8961115,0,.184,0,1.504,.033,1.8);for(let P of[-.923,.923])T(Ce,le,0,.175,P,1.543,.025,.019)}T(ve,3514296,0,.193,0,.79,.04,1.831);for(let ue=0;ue<8;ue++)T(ve,9888739,Math.sin(ue*5)*.17,.222,ue*.217-.744,.174,.012,.023);let D=_(ve,0,.29,-.078);for(let ue=-5;ue<=5;ue++)T(D,ue%2?12347449:14520135,ue*.132,.053-ue*ue*.002,0,.122,.072,.57);for(let ue of[-1,1]){for(let Ce of[-1,0,1])I(D,oe,Ce*.62,.097,ue*.257,.034,.31);T(D,9848615,0,.211,ue*.257,1.38,.05,.053)}let K=_(ve,1.07,.211,-.47,"tree");I(K,oe,0,.284,0,.084,.535,1.3);for(let ue=0;ue<4;ue++)A(K,[4358735,5806143,6993733,10275906][ue],ue===3?0:Math.sin(ue*2.1)*.216,ue===3?.95:.634,Math.cos(ue*2.1)*.118,.315,.367,.281);let Y=_(ve,-1.123,.224,-.57);T(Y,16770988,0,.216,0,.581,.492,.483),r.has("roof")||r.set("roof",new Ei(1,1,4));let H=R(Y,"roof",Q,0,.626,0,.481,.35,.48);H.rotation.y=Math.PI/4,T(Y,oe,-.11,.162,.249,.16,.32,.051),T(Y,N,.14,.274,.248,.144,.145,.054);for(let ue=0;ue<5;ue++)T(Y,ue%2?O:Q,(ue-2)*.125,.419,.312,.13,.051,.21).rotation.x=.3;for(let ue=0;ue<8;ue++){let Ce=(ue%2?1:-1)*(1.315+.041*(ue%4)),P=.038+.207*Math.floor(ue/2),w=_(ve,Ce,.24,P);for(let ie=0;ie<4;ie++){let ge=ie*Math.PI/2+ue*1.84;A(w,ue%3?16742274:O,.048*Math.cos(ge),.044,.046*Math.sin(ge),.037,.028,.039)}A(w,le,0,.075,0,.034)}let q=_(ve,de<3?-.89:.93,.25,.47,"moss");A(q,12747837,0,.15,-.081,.158,.154,.256),A(q,15773268,0,.362,.065,.183,.169,.156);for(let ue of[-1,1])A(q,oe,ue*.165,.323,.067,.065,.129,.077),A(q,2235168,ue*.074,.392,.207,.027,.034,.027),A(q,O,ue*.092,.055,.039,.061,.062,.083);A(q,O,0,.319,.182,.084,.07,.091),A(q,2694681,0,.346,.261,.041,.032,.03);let me=_(ve,de<1||de>3?-.19:.88,de<1||de>3?.474:.593,de<1||de>3?-.337:-.116,"sun");E(me,oe,0,0,0,0,.717,0,.024);let pe=_(me,0,.626,.06);for(let ue=0;ue<8;ue++){let Ce=_(pe,0,0,0);Ce.rotation.z=ue*Math.PI/4;let P=A(Ce,ue%2?16761632:16768860,.017,.159,0,.067,.157,.042);P.rotation.z=.204}if(A(pe,Q,0,0,.061,.077,.077,.041),de>3)for(let ue of[-1,1])A(me,Q,.057*ue,.046,.044,.084,.051,.044).rotation.z=ue*.341;if(me.visible=de!==1&&de!==2,de===1){let ue=_(ve,-.496,.255,.573,"scrap");T(ue,le,0,.05,0,.216,.051,.16).rotation.y=-.38,Se("scrap",.212)}a=ue=>{pe.rotation.z=de===3?.12*Math.sin(ue):ue*1.65,q.rotation.z=Math.sin(ue*2.2)*.068};let xe=()=>{e.sound("tap"),n.page++,_e()};if(de<qo.length){let ue=de===1?"scrap":de===3?"sun":"",Ce=de===1?"Pick up the scrap":de===3?"Free the sun":"";ue&&(l=P=>{P===ue||de===3&&P==="tree"?(n.clue=!0,xe()):e.say(de===1?"Look beside the river, near Moss.":"Look for gold among the green leaves.")}),te("The Lost Sun \xB7 "+(de+1)+" / 6",qo[de],[...de?[y("Back",()=>{n.page--,_e()})]:[],y(ue?Ce:de===5?"Story time quiz":"Next",ue?()=>l(ue):xe)],ue?de===1?"Tap the little golden scrap below the bridge.":"Tap the sun in the tree on the right.":"Turn the page to see what happens next.")}else{let ue=Fs[n.check]||Fs[0];J("Story clues \xB7 "+(n.check+1)+" / "+Fs.length,ue.ask,ue.choices,ue.answer,ue.hint,ue.topic,()=>{n.check===Fs.length-1?Ae("You helped Hana and Moss find the festival sun!"):(n.check++,_e())})}}if(c={bakery:De,greenhouse:be,library:ce}[i],!c)throw new Error("Unknown tabletop activity");_e();function fe(de){return!m&&(i==="bakery"&&(de==="chips"||de==="cookie"||de?.startsWith("plate:")&&n.counts[+de.slice(-1)]>0)||i==="greenhouse"&&(de==="seed"||de==="water"))}function we(){x&&(x.single?t.remove(x.o):x.o.position.copy(x.home),x=null)}function ke(de,ve){if(!(v||!ve||!fe(de)||!o.has(de))){if(!x){let D=i==="bakery"&&n.stage===1,K=D?Le(t,0,0,0,.152):o.get(de);K.userData.action=de,x={o:K,key:de,single:D,home:K.position.clone()}}x.o.position.set(br.clamp(ve.x,-1.75,1.75),.27,br.clamp(ve.z,-.94,.94))}}function Ie(de,ve,D){if(we(),v||!fe(de))return;let K=Array.from(o.keys()).filter(Y=>Y!==de&&(Y==="bowl"||Y.startsWith("plate:")||Y.startsWith("pot:")));if(!K.includes(ve)&&D){let Y=.69;ve=null;for(let H of K){let q=o.get(H).position,me=Math.hypot(q.x-D.x,q.z-D.z);me<Y&&(ve=H,Y=me)}}K.includes(ve)&&(u=de,l(ve))}return{root:t,tap:de=>{we(),!v&&!m&&l(de)},drag:ke,drop:Ie,cancel:we,tick(de,ve){a(de,ve),h&&(h.material.emissiveIntensity=1+.31*Math.sin(4*de))},hint(){return e.say(p),p},repeat(){f&&e.say(f)},dispose(){for(let de of r.values())de.dispose();for(let de of s.values())de.dispose();t.clear()}}}var s_=["Cottage","Flower bed","Apple tree","Bakery","Path","Pine","Fence","Birdbath"],r_=["Sofa","Bed","Plant","Bookcase","Desk","Chair","Puppy bed","Lamp"];function gd(i){return i?{key:"roomPieces",kinds:r_,rows:2,x:0,z:-1.5,y:.91,width:.77}:{key:"villagePieces",kinds:s_,rows:3,x:10.5,z:10.5,y:.02,width:2.1}}function $l(i,e){if(!i||!Number.isFinite(i.x)||!Number.isFinite(i.z))return-1;let t=Math.floor(2+(i.x-e.x)/e.width),n=Math.floor(e.rows*.5+(i.z-e.z)/e.width);return t<0||n<0||t>=4||n>=e.rows?-1:t+n*4}function xd(i,e){return new z(i.x+(e%4-1.5)*i.width,i.y,i.z+(Math.floor(e/4)-(i.rows-1)*.5)*i.width)}function _d(i,e){let t=new Set;return(Array.isArray(i[e.key])?i[e.key]:[]).filter(n=>!n||!Number.isInteger(n.slot)||n.slot<0||n.slot>=4*e.rows||!e.kinds.includes(n.kind)||t.has(n.slot)?!1:(t.add(n.slot),!0)).map(n=>({kind:n.kind,slot:n.slot,turn:(n.turn|0)&3}))}var os=11298629,Bs=6831146,as=16235074,sn=16772549,Yo=4353176,Br=8764485,Kl=5614983,Nh=2390867,ls=14699840,md=16751731,Os=14981708,Fh=16745112,cs=2653576,Zo=Math.PI;function Bh(i,e,t=0,n=!1){let s=new At,r=new Map,o=new qt,a=new qt,l;function c(m,d,g,y,_,R,T,A,I=0){o.position.set(g,y,_),o.scale.set(R,T,A),o.rotation.set(0,0,I),o.updateMatrix(),r.has(m)||r.set(m,[]),r.get(m).push([new lt().multiplyMatrices(a.matrix,o.matrix),d,l])}let h=(...m)=>c("box",...m),u=(m,d,g,y,_,R=_,T=_)=>c("egg",m,d,g,y,_,R,T),f=(m,d,g,y,_,R)=>c("can",m,d,g,y,_,R,_),p=(m,d,g,y,_,R)=>c("cone",m,d,g,y,_,R,_);function x(m,d=.304,g=.212){for(let y of[-d,d])for(let _ of[-g,g])h(Bs,y,m*.5,_,.057,m,.057)}for(let m of e){l=m.slot,a.position.copy(xd(i,m.slot)),a.position.y+=i.width*(t?.105:.029),a.rotation.y=(m.turn&3)*Zo/2,a.scale.setScalar(i.width),a.updateMatrix();let d=m.kind==="Bakery";switch(!t&&m.kind!=="Path"&&c("shade",16777215,0,.002,0,.49,1,.47),m.kind){case"Bakery":case"Cottage":h(d?16762477:sn,0,.243,0,.578,.486,.572),h(14724470,0,.043,0,.614,.085,.598);for(let g of[-1,1]){h(Bs,g*.275,.249,.289,.031,.498,.027),h(cs,g*.178,.242,.296,.122,.155,.018),h(as,g*.178,.24,.309,.089,.122,.015),h(sn,g*.178,.24,.32,.012,.129,.018),h(Br,g*.178,.15,.322,.132,.057,.064),g===1&&c("roof",d?ls:Yo,0,.484,0,.584,.273,.57),h(d?ls:Yo,g*.17,.607,0,.472,.062,.716,-g*.747),h(d?md:cs,g*.17,.607,.358,.469,.059,.032,-g*.747);for(let y=1;y<5;y++){let _=y*.074;h(d?13385273:3629199,g*_,.807-_*.925,0,.015,.014,.717,-g*.747)}}if(h(Bs,0,.162,.297,.145,.305,.021),u(as,.04,.15,.317,.017),h(13072712,-.193,.66,-.125,.096,.27,.107),h(sn,-.193,.791,-.125,.13,.046,.15),h(sn,0,.784,0,.045,.043,.729),d)for(let g=-4;g<=4;g++)h(g%2?sn:ls,g*.062,.387,.365,.062,.028,.151);break;case"Flower bed":h(os,0,.047,0,.761,.095,.624),h(Bs,0,.102,0,.695,.022,.554);for(let g=0;g<4;g++)for(let y=0;y<3;y++){let _=(g-1.5)*.166,R=(y-1)*.172,T=.257+.031*((g+y)%3);f(Nh,_,.181,R,.013,.167),u(Br,_+.032,.189,R,.056,.034,.034),u([Fh,as,ls,sn][(g+2*y)%4],_,T,R,.072),u(sn,_,T+.059,R,.029)}break;case"Apple tree":f(Bs,0,.239,0,.059,.478),u(Br,0,.635,0,.283,.306,.275);for(let g=0;g<7;g++){let y=2*g*Zo/7;u(g%2?7776827:Br,.178*Math.sin(y),.496,.179*Math.cos(y),.167,.195,.162),u(ls,.329*Math.sin(y),.496+g%3*.045,.329*Math.cos(y),.048)}break;case"Pine":for(let g of[-1,1]){f(Bs,g*.18,.136,g*.13,.054,.271);for(let y=0;y<3;y++)p(y===2?8371820:y===1?Kl:Nh,g*.18,.361+y*.182+g*.056,g*.13,.261-y*.043,.406)}break;case"Path":for(let g=0;g<3;g++)for(let y=0;y<4;y++)h([13674630,14993061,13473654][(g+y)%3],(g-1)*.204,.02,(y-1.5)*.245,.196,.04,.237);break;case"Fence":for(let g of[-1,1])h(os,0,.245+g*.113,0,.974,.082,.072),h(sn,g*.412,.211,0,.118,.422,.12),p(Os,g*.412,.464,0,.098,.093);for(let g=-2;g<=2;g++)h(sn,g*.131,.201,.039,.088,.389,.055);break;case"Birdbath":f(12231306,0,.05,0,.213,.1),f(sn,0,.22,0,.069,.277),f(13014900,0,.381,0,.311,.082),f(5689316,0,.425,0,.271,.014),u(Yo,.155,.515,.196,.104,.105,.111),u(cs,.13,.611,.236,.087),u(as,.095,.598,.322,.043,.027,.029),u(Bs,.161,.628,.301,.012);break;case"Sofa":x(.142),h(cs,0,.172,0,.711,.121,.418),h(Kl,0,.335,-.176,.746,.391,.118);for(let g of[-1,1])h(Kl,g*.359,.267,0,.102,.245,.445),h(7458234,g*.152,.243,.018,.294,.091,.333),h(g>0?as:sn,g*.161,.352,-.06,.145,.141,.086,g*.141);break;case"Bed":x(.156,.218,.358),h(os,0,.133,0,.527,.113,.745),h(sn,0,.229,0,.515,.129,.729),h(15697538,0,.279,.114,.53,.085,.521);for(let g of[-1,1])h(os,0,.248,g*.389,.562,g>0?.215:.402,.061),h(as,0,.263,g*.414,.491,.04,.029);u(sn,0,.321,-.224,.199,.079,.091);break;case"Plant":f(14051912,0,.117,0,.158,.234),f(Os,0,.233,0,.184,.066);for(let g=-1;g<2;g++)f(Nh,g*.074,.385,g*.041,.017,.299),u(g?Br:Kl,g*.133,.529,g*.078,.12,g?.132:.257,.131),u(Fh,g*.133,g?.669:.781,g*.078,.059);break;case"Bookcase":h(os,0,.372,-.083,.648,.73,.041);for(let g=0;g<4;g++)if(h(Os,0,.055+g*.231,0,.686,.045,.271),g!==3)for(let y=-3;y<=3;y++){let _=.152+.039*Math.cos(y+g);h([ls,Yo,Br,sn,cs][(y+3+g)%5],y*.081,.077+g*.231+_*.5,.036,.075,_,.151)}for(let g of[-1,1])h(os,.318*g,.384,0,.046,.751,.252);break;case"Desk":x(.378),h(Os,0,.394,0,.761,.076,.54),h(cs,-.153,.458,.049,.236,.052,.221),h(sn,-.153,.483,.049,.203,.017,.188),f(ls,.245,.491,-.094,.059,.139);for(let g=-1;g<=1;g++)f([cs,as,Fh][g+1],.245+g*.024,.586,-.094,.011,.165);break;case"Chair":x(.279,.158,.131),h(Os,0,.291,0,.421,.055,.365),h(cs,0,.337,0,.324,.062,.297);for(let g of[-1,1])h(os,g*.158,.491,-.15,.048,.394,.044);h(Os,0,.641,-.147,.422,.153,.047);break;case"Puppy bed":u(Yo,0,.101,0,.381,.127,.316),u(sn,0,.159,0,.31,.089,.241);for(let g of[-1,1])u(ls,g*.151,.23,0,.082,.079,.081);h(md,0,.238,0,.284,.044,.069);break;case"Lamp":f(os,0,.039,0,.183,.078),f(as,0,.357,0,.029,.661),u(sn,0,.651,0,.204,.175,.209),p(Os,0,.808,0,.242,.198);break}}if(!r.size)return s;let v=new bt({roughness:.71,transparent:!!t,opacity:t?.63:1});for(let[m,d]of r){let g=m==="shade",y=g?new ri(1,18).rotateX(-Zo/2):m==="box"?new tn:m==="can"?new Ft(1,1,1,10):m==="cone"?new Ei(1,1,9):m==="roof"?new Ft(1,1,1,3):new Kt(1,8,6),_=v;if(g){let T=new Float32Array(y.attributes.position.count*4);T[3]=.44,y.setAttribute("color",new Rt(T,4)),_=new Yt({vertexColors:!0,transparent:!0,depthWrite:!1})}m==="roof"&&(y.rotateX(-Zo/2),y.scale(1/Math.sqrt(3),2/3,1),y.translate(0,1/3,0));let R=new Yi(y,_,d.length);R.castShadow=!n&&!t&&!g,R.receiveShadow=!g,R.userData.shade=g,d.forEach(([T,A],I)=>{R.setMatrixAt(I,T),R.setColorAt(I,new Qe(t||A))}),R.userData.owners=d.map(T=>T[2]),R.userData.height=d.map(T=>T[0].elements[13]),s.add(R)}return s}function jl(i){if(!i)return;let e=new Set,t=new Set;i.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&t.add(n.geometry),n.material&&e.add(n.material)}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.removeFromParent(),i.clear()}function Ql(i,e=!1){let t=gd(e),n=Bh(t,_d(i,t));return n.position.y=-t.width*.029,n.userData.action=e?"play:home":"build",n}function yd(i){let e=gd(i.home),t=new At,n=i.state,s=[],r=_d(n,e),o=-1,a=0,l=0,c=!1,h=-1,u,f,p=-1,x=-1,v=0,m=e.width,d=new bt({roughness:.82}),g=new Yi(new tn(m*.968,.041*m,m*.968),d,e.rows*4);g.receiveShadow=!0,t.add(g),Array.from({length:g.count},(J,Se)=>xd(e,Se)).forEach((J,Se)=>g.setMatrixAt(Se,new lt().makeTranslation(J.x,J.y+.007*m,J.z)));function _(J){return r.find(Se=>Se.slot===J)}function R(){for(let J=0;J<g.count;J++){let Se=(J+Math.floor(J/4))%2,Le=i.home?Se?16768690:15711891:Se?12245639:11259512,De=J===h?_(J)&&p!==J?16152939:7536614:J===o?16761155:Le;g.setColorAt(J,new Qe(De))}g.instanceColor.needsUpdate=!0}function T(){jl(u),u=Bh(e,r,0,!0),t.add(u),R()}function A(){jl(f),f=null,p=h=-1,c=!1,R()}function I(){i.notify("Choose a piece, then tap or drag it onto a free square.")}function S(J,Se,Le=!0){s.push(r),s.length>32&&s.shift(),r=J,o=Se,Le&&o>=0?(x=Se,v=0):x=-1,n[e.key]=r,i.save(),T(),oe(),i.sound("build")}function E(){A(),o>=0?o=-1:a=(a+1)%e.kinds.length,l=0,R(),oe(),i.notify("Tap a free square to place your "+e.kinds[a].toLowerCase()+".")}function N(){A();let J=_(o);J?S(r.map(Se=>Se===J?{...J,turn:(J.turn+1)%4}:Se),o,!1):(l=(l+1)%4,i.sound("tap"),i.notify("Facing "+["front","right","back","left"][l]+". Tap a free square."))}function O(){if(A(),!s.length){i.notify("No changes to undo yet.");return}o=-1,x=-1,r=s.pop(),n[e.key]=r,i.save(),T(),oe(),i.sound("tap")}function Q(){A(),!(o<0)&&S(r.filter(J=>J.slot!==o),-1)}let le=(J,Se)=>({label:J,run:Se});function oe(){let J=[le(o>=0?"New piece":e.kinds[a]+" \u203A",E),le("Rotate",N),le("Undo",O)];o>=0&&J.push(le("Remove",Q)),J.push(le("Done",()=>{A(),i.exit()})),i.buttons(J)}function he(J,Se){let Le=_(Se),De=_(J);if(J<0||De){if(De&&De===Le){o=J,R(),oe();return}i.notify(De?"That square is full. Try an empty square.":"Choose a square on the grid."),i.sound("retry");return}let be=Le?{...Le,slot:J}:{slot:J,kind:e.kinds[a],turn:l};S([...r.filter(ce=>ce!==Le),be],J),i.notify(be.kind+" "+(Le?"moved":"placed")+"! Rotate it, move it or add another piece."),!Le&&r.length===1&&i.complete()}function ae(J){A();let Se=$l(J,e);if(Se<0){o=-1,R(),oe(),I();return}let Le=_(Se);if(Le){o=o===Se?-1:Se,o!==-1&&(a=e.kinds.indexOf(Le.kind),i.notify(Le.kind+" selected. Tap a free square to move it.")),i.sound("tap"),R(),oe();return}he(Se,o)}function te(J,Se){if(!c){let be=$l(Se||J,e);p=_(be)?be:o,c=!0}let Le=$l(J,e);if(Le===h||(h=Le,jl(f),f=null,R(),Le<0))return;let De=_(p)||{kind:e.kinds[a],turn:l};f=Bh(e,[{...De,slot:Le}],_(Le)&&Le!==p?16740717:4058055),t.add(f)}function _e(J){let Se=c?p:o;A(),he($l(J,e),Se)}function Ae(J){if(x<0||!(J>0))return;v+=J;let Se=Math.min(1,v/.32),Le=Math.sin(Se*Zo)*.062*m;for(let De of u.children){if(De.userData.shade)continue;let{owners:be,height:ce}=De.userData;for(let fe=0;fe<De.count;fe++)be[fe]===x&&(De.instanceMatrix.array[fe*16+13]=ce[fe]+Le);De.instanceMatrix.needsUpdate=!0}Se===1&&(x=-1)}return T(),oe(),{root:t,tap:ae,drag:te,drop:_e,cancel:A,update:Ae,hint:I,dispose:()=>jl(t)}}var vd={town:"music-sunny-harbor",home:"island-waltz",greenhouse:"music-meadow-parade",library:"music-lantern-library",bakery:"music-bakery-bounce"},o_=new Set("tap success collect retry build feed water brush bath fetch step door purchase cook pizza-pickup pizza-place pizza-reward experiment bird wind pet-puppy".split(" ")),a_=new Map([["Hello, explorer! I am ready to play.","sound5/greeting"],...qo.map((i,e)=>[i,"sound7/sun-"+(e+1)]),...Fs.map((i,e)=>[i.ask,"sound7/ask-"+(e+1)])]),l_=i=>"./assets/"+i+".mp3",c_=i=>Math.max(-1,Math.min(1,i));function Md(){let i,e,t,n,s,r,o,a,l,c=!1,h=!1,u="town",f=0,p=0,x=0,v=0,m=0,d=0,g=-1,y,_=window.speechSynthesis,R=new Map,T=new Set,A=new Map;function I(be,ce,fe=.08){be&&be.gain.setTargetAtTime(ce,i.currentTime,fe)}function S(be,ce){let fe=i.createGain();return fe.gain.value=ce,fe.connect(be),fe}function E(be,ce=0){if(!i.createStereoPanner)return be;let fe=i.createStereoPanner();return fe.pan.value=ce,fe.connect(be),fe}function N(be){I(t,be?.055:.27,be?.045:.23)}function O(be){if(be)try{be.stop()}catch{}}function Q(be,ce=!0){if(R.has(be))return R.get(be);let fe=fetch(l_(be)).then(we=>{if(!we.ok)throw Error("Audio unavailable");return we.arrayBuffer()}).then(we=>i.decodeAudioData(we)).catch(we=>{throw R.delete(be),we});return ce&&R.set(be,fe),fe}function le(be,ce,fe,we=1,ke=!1,Ie=()=>{}){let de=i.createBufferSource(),ve=S(ce,fe);return de.buffer=be,de.loop=ke,de.playbackRate.value=we,de.connect(ve),de.onended=()=>{de.disconnect(),ve.disconnect(),Ie(de)},de.start(),de}function oe(){let be=i.createBuffer(1,i.sampleRate*3,i.sampleRate),ce=be.getChannelData(0);for(let we=0;we<ce.length;we++)ce[we]=2*Math.random()-1;let fe=(we,ke)=>{let Ie=i.createBiquadFilter();Ie.type="bandpass",Ie.frequency.value=ke,Ie.Q.value=.82,Ie.connect(we),le(be,Ie,1,1,!0)};s=E(e),n=S(s,0),r=S(e,0),fe(n,1180),fe(r,225)}async function he(){let be=++p;if(O(o),o=null,!(!c||!i))try{let ce=await Q("sound5/"+vd[u],!1);be===p&&c&&(o=le(ce,t,1,1,!0))}catch{}}function ae(be){!Object.hasOwn(vd,be)||u===be||(u=be,g=-1,te(),I(n,0),I(r,0),he())}function te(){++f,clearTimeout(y),l&&(l=null,_?.cancel()),O(a),a=null,N(!1)}function _e(be,ce=0){if(!c||!i||document.hidden||!o_.has(be))return;let fe=i.currentTime;if(fe-(A.get(be)??-5)<(be==="step"?.21:.075))return;A.set(be,fe);let we=x;Q("sound5/"+be).then(ke=>{if(we!==x||document.hidden||i.currentTime-fe>1.3)return;if(T.size>=6){let D=T.values().next().value;T.delete(D),O(D)}let Ie={step:.21,brush:.39,bird:.16,water:.32,"pet-puppy":.5}[be]??.68,de=(be==="step"?u==="town"?1.06:.8:1)*(.96+Math.random()*.08),ve=ce?E(e,ce):e;T.add(le(ke,ve,Ie,de,!1,D=>{T.delete(D),ve!==e&&ve.disconnect()}))}).catch(()=>{})}function Ae(be,ce="guide"){if(!c||document.hidden||!be)return;te();let fe=f,we=()=>{fe===f&&(clearTimeout(y),a=l=null,N(!1))},ke=a_.get(be),Ie=()=>{if(fe===f){if(!ke||!i){we();return}Q(ke,!1).then(ve=>{fe===f&&(a=le(ve,e,.98,1,!1,we))}).catch(we)}};N(!0),y=setTimeout(()=>{fe===f&&te()},Math.max(12e3,be.length*160));let de=Array.from(_?.getVoices?.()||[]).filter(ve=>ve.localService&&/^en([-_]|$)/i.test(ve.lang));if(!de.length||!window.SpeechSynthesisUtterance){Ie();return}try{let ve=new SpeechSynthesisUtterance(String(be).replaceAll("\xD7"," times ").replaceAll("\xF7"," divided by ").replaceAll("="," equals ")),D=ke||u==="library"?0:u==="bakery"?1:u==="greenhouse"?2:0;ve.voice=de[D%de.length],ve.lang=ve.voice.lang,ve.pitch=ce==="pet"?1.2:u==="bakery"?.94:u==="greenhouse"?1.08:1,ve.rate=.91,ve.volume=.88,ve.onend=we,ve.onerror=Ie,l=ve,_.speak(ve)}catch{Ie()}}function J(be){if(h)return;if(!be){c=!1,te(),++x,T.forEach(O),T.clear(),I(e,0),i?.suspend().catch(()=>{});return}let ce=c;c=!0;try{if(!i){let fe=window.AudioContext||window.webkitAudioContext;if(!fe)return;i=new fe,e=S(i.destination,.76),t=S(e,.27),oe()}i.resume().catch(()=>{}),I(e,.76),!ce&&!o&&he()}catch{}}function Se(be,ce){if(!c||!i||document.hidden)return;let fe=i.currentTime;if(ce&&fe>=v&&(v=fe+.39,_e("step")),u!=="town")return;let we=Math.hypot(be.x,be.z),ke=1/(1+we*we*.086);Math.abs(ke-g)>.005&&(I(n,ke*.135),I(r,.044),g=ke),s.pan&&fe>=d&&(d=fe+.1,s.pan.setTargetAtTime(c_(-be.x/5)*.67,fe,.1)),fe>=m&&(m=fe+6+Math.random()*9,_e("bird",Math.random()*1.5-.75))}function Le(){document.hidden?(te(),i?.suspend().catch(()=>{})):c&&i?.resume().catch(()=>{})}document.addEventListener("visibilitychange",Le);function De(){h||(document.removeEventListener("visibilitychange",Le),J(!1),h=!0,++p,O(o),R.clear(),i?.close().catch(()=>{}))}return{enable:J,say:Ae,play:_e,location:ae,update:Se,dispose:De,quiet:te}}var Ke=i=>document.getElementById(i),Sd={close:"M6 6l12 12M18 6 6 18",pause:"M8 5v14M16 5v14",build:"M3 20 13 10m-3-5 4-3 7 7-3 4zM2 19l3 3M8 12l4 4",view:"M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0",map:"M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17",hint:"M9 17h6v-1c0-3 4-3 4-8a7 7 0 0 0-14 0c0 4 4 5 4 8zM10 21h4",audio:"M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5"};function Jo(i,e=i){Ke(i).innerHTML='<svg viewBox="0 0 24 24"><path d="'+Sd[e]+'"/></svg>'}for(let i in Sd)Ke(i)&&Jo(i);var Dt=Ke("sheet"),kn=Ke("contents");Ke("close").onclick=()=>Dt.close();function Wt(i,e,t=kn,n=""){let s=document.createElement("button");return s.textContent=i,s.className=n,s.onclick=e,t.append(s),s}function Or(i,e){let t=document.createElement("a");t.textContent=i,t.href=e,kn.append(t)}function zn(i){let e=document.createElement("p");e.textContent=i,kn.append(e)}function hs(i,e,t){let n=document.createElement("label");n.textContent=i;let s=document.createElement(t?"select":"input");if(t)for(let r of t)s.add(new Option(r,r));else s.maxLength=20;return s.value=e,n.append(s),kn.append(n),s}function li(i){kn.replaceChildren(),Dt.querySelector("h2").textContent=i,Dt.open||Dt.showModal(),Dt.scrollTop=0}var bd;function zt(i,e=3e3){clearTimeout(bd),Ke("notice").hidden=!1,Ke("notice").textContent=i,bd=setTimeout(()=>Ke("notice").hidden=!0,e)}function Oh(i,e){let t=Ke(i);t.replaceChildren();for(let n of e)Wt(n.label,n.run,t,n.active?"active":"")}function wd(i){let e=Ke("game"),t=Ke("stick"),n=new Map,s=new Set,r=null,o=0,a=0,l=!1,c=0;function h(){s.clear(),r=null,o=a=0,t.querySelector("i").style.transform="",n.clear(),i.cancel(),l=!1,c=0}addEventListener("blur",h),new MutationObserver(h).observe(Dt,{attributes:!0,attributeFilter:["open"]}),addEventListener("keydown",x=>{Dt.open||x.ctrlKey||x.metaKey||x.altKey||x.repeat||(s.add(x.code),x.code==="Escape"&&Ke("pause").click(),x.code==="KeyE"&&!Ke("context").hidden&&Ke("context").click(),x.code==="KeyV"&&Ke("view").click(),x.code==="KeyM"&&Ke("map").click(),x.code==="Space"&&(x.target===e||x.target===document.body)&&(x.preventDefault(),i.jump()))}),addEventListener("keyup",x=>s.delete(x.code));let u=(x,v)=>Number(s.has(x)||s.has(v));function f(x){if(r!==x.pointerId)return;let v=t.getBoundingClientRect(),m=x.clientX-v.x-v.width/2,d=x.clientY-v.y-v.height/2,g=Math.max(v.width*.34,Math.hypot(m,d));o=m/g,a=-d/g,t.querySelector("i").style.transform="translate("+o*27+"px,"+-a*27+"px)"}t.onpointerdown=x=>{r===null&&(r=x.pointerId,t.setPointerCapture(r),f(x))},t.onpointermove=f,t.onlostpointercapture=x=>{x.pointerId===r&&(r=null,o=a=0,t.querySelector("i").style.transform="")},e.addEventListener("wheel",x=>{x.preventDefault(),i.zoom(x.deltaY*.005)},{passive:!1});let p=()=>{let[x,v]=n.values();return Math.hypot(x.x-v.x,x.y-v.y)};return e.onpointerdown=x=>{if(x.button!==0)return;e.setPointerCapture(x.pointerId);let v=x.clientX,m=x.clientY;if(n.set(x.pointerId,{x:v,y:m,x0:v,y0:m,hit:i.hit(v,m)}),n.size>1){c=p(),l=!1,i.cancel();for(let d of n.values())d.skip=!0}},e.onpointermove=x=>{let v=n.get(x.pointerId);if(!v)return;let m=x.clientX,d=x.clientY,g=m-v.x,y=d-v.y;if(v.x=m,v.y=d,n.size>1){let _=p();i.zoom((c-_)*.016),c=_;return}v.skip||!l&&Math.hypot(m-v.x0,d-v.y0)<7||(l||i.drag(v.hit,v.x0,v.y0,0,0),l=!0,i.drag(v.hit,m,d,g,y))},e.onpointerup=x=>{let v=n.get(x.pointerId);n.delete(x.pointerId),!(!v||v.skip)&&(l?i.drop(v.hit,x.clientX,x.clientY):i.tap(v.hit,v.x0,v.y0),l=!1)},e.onpointercancel=h,e.onlostpointercapture=x=>{n.has(x.pointerId)&&h()},{reset:h,read(){return[o+u("KeyD","ArrowRight")-u("KeyA","ArrowLeft"),a+u("KeyW","ArrowUp")-u("KeyS","ArrowDown"),u("Equal","KeyQ")-u("KeyR"),s.has("ShiftLeft")]}}}var Li=br.clamp,xn=(i=0,e=0,t=0)=>new z(i,e,t),$n=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),ec=h_(),ht=ec.profiles[ec.active],mt=Xl(ht),Tn=mt.settings,kr=()=>ht.pet==="puppy"?ht.petName:mt.pet,kh=!1;function Kn(){!u_(ec)&&!kh&&(kh=!0,zt(f_(ec)==="stale"?"Progress changed in another tab. Reload to use it.":"Storage unavailable. This session cannot be saved.",12e3))}var Lt=Md(),us=Tn.quality||((navigator.hardwareConcurrency||4)<5?"low":navigator.maxTouchPoints?"balanced":"high"),_n=Tn.audio??ht.soundChoice5==="enabled",Td=!1,zh;Jo("audio",_n?"audio":"mute");addEventListener("bq:update-ready",i=>{zh=i.detail,zt("A new version is ready in Pause.")});function Cd(){Td||(Td=!0,Lt.enable(_n))}addEventListener("pointerdown",Cd,{once:!0});addEventListener("keydown",Cd,{once:!0});var Ed={bakery:"Share the cookies",greenhouse:"Grow a bean",library:"Find the paper sun",build:"Build the garden",home:"Decorate my room"},Ad={bakery:"Visit the bakery",greenhouse:"Visit the greenhouse",library:"Visit the library",build:"Build in the garden"},Rd=()=>new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));async function m_(){let i=Ke("game"),e=new Hl({canvas:i,antialias:us!=="low",powerPreference:"high-performance"}),t=new po,n=new en(50,1,.045,150),s=Xf(e,t,us),r=new At;t.add(r);let o={root:r,quality:us,obstacles:zf()},a=Yf(o),l={},c={};Ke("loader").textContent="Opening the village shops\u2026",await Rd();for(let[se,Re]of Object.entries(di)){let b=Qf(se);l[se]=b.userData.door,c[se]=b,Wf(b),b.position.set(Re.x,0,Re.z),b.rotation.y=Re.a,b.userData.action="enter:"+se,b.traverse(k=>{k.isMesh&&(k.castShadow=!k.material.transparent,k.receiveShadow=!0)}),r.add(b)}let h=Th(o.obstacles),u=Th([{x:0,z:-1.5,w:4,d:2.4},{x:2.9,z:-1.8,w:.63,d:.63}],kf),f=new nt(new Ao(.25,.34,40),new Yt({color:16773533,side:an,depthWrite:!1}));f.visible=!1,f.rotation.x=-Math.PI/2,t.add(f);let p,x,v=cd(),m=v.position;v.userData.action="pet",v.add(Vo(.63)),t.add(v),m.set(1.16,0,7.25);let d=Uh(ht.outfit),g=d.position;g.set(0,0,7.25),d.rotation.y=Math.PI,d.add(Vo(.78)),t.add(d);let y=new nt(new Kt(.15,20,12),new bt({color:16011574,roughness:.45}));y.add(new nt(new gn(.149,.014,6,22),new Yt({color:16771988}))),y.visible=!1,t.add(y);let _=new nt(new Ft(.24,.31,.15,24),new bt({color:3902359})),R=new nt(new Kt(.215,20,12),new bt({color:12740663}));R.position.y=.055,R.scale.y=.37,_.add(R),t.add(_),_.visible=!1;let T=new nt(new pr(.19),new bt({color:16765763,emissive:16755485,emissiveIntensity:.6}));t.add(T);let A="town",I="explore",S,E,N,O=0,Q=.161,le=5.1,oe=!1,he=!0,ae=[],te,_e,Ae=[],J=0,Se="",Le=0,De=0,be="",ce=0,fe=null,we=-5,ke=0,Ie=!1,de=null,ve=0,D=()=>A!=="town",K=()=>D()?u:h;function Y(se,Re){let b=Hf(ht,se);if(Kn(),H(),Lt.play("success"),be="happy",ce=De+2,se==="build"){zt(b?"Garden built!  +5 stars"+(mt.ribbon?" \xB7 Festival complete!":""):"Design saved");return}li(b?"You earned "+b+" stars!":"Well done!"),zn(Re),mt.ribbon&&zn("The festival is ready! Your puppy earned a golden festival tag."),Wt("Continue exploring",()=>{Dt.close(),P(),ie()},kn,"primary"),Wt("See my mission",M)}Dt.addEventListener("close",()=>{I==="lesson"&&mt.lessons[A]?.done&&P()});function H(){Ke("name").textContent=ht.name,Ke("stars").textContent=ht.stars;let se=ts(mt);if(Ke("tips").textContent=Tn.intro?"Tap to walk \xB7 Drag to look":"Tap to walk \xB7 Meet your puppy",Ke("goal").textContent=Ad[se]||"Festival complete!",Ke("progress").textContent="Sunbeam Festival \xB7 "+Object.keys(mt.stops).length+"/4",mt.ribbon&&!v.getObjectByName("medal")){let Re=new nt(new pr(.095),new bt({color:16761616,emissive:13211136}));Re.name="medal",Re.position.set(0,.39,.37),v.add(Re)}}function q(){p&&zo(p),p=Ql(mt.build),p.userData.action="build",r.add(p),A==="home"&&(x&&zo(x),x=Ql(mt.build,!0),S.add(x))}function me(){ae=[],te=null,f.visible=!1}function pe(se,Re){if(me(),ae=K().path(g,se),!ae.length&&$n(se,g)>.8){zt("Try a clear spot on the path.");return}if(te=Re,ae.length){let b=ae.at(-1);f.position.set(b.x,.049,b.z),f.visible=!0}Ke("tips").hidden=!0}function xe(se,Re,b){let k=0;for(;Re.length&&b>1e-4;){let ee=Re[0],re=$n(ee,se.position);if(re<.008){Re.shift();continue}let Z=(ee.x-se.position.x)/re,Ee=(ee.z-se.position.z)/re,Ne=Math.min(b,re);se.position.x+=Ne*Z,se.position.z+=Ne*Ee,se.rotation.y=Math.atan2(Z,Ee),b-=Ne,k+=Ne,Ne>=re&&Re.shift()}return k}function ue(){Ae=[],J=0,Le=0,fe=null,t.add(y),y.visible=_.visible=!1}function Ce(se){if(I=se,document.body.className=se,he=!0,se!=="explore"&&_e){let Re=l[_e.id];Re&&(Re.rotation.y=0),_e=null}Ke("lesson").hidden=se!=="lesson",Ke("bar").hidden=se!=="build",d.visible=se==="explore"&&!oe,v.visible=se==="explore",E&&(E.visible=se==="explore"),S&&(S.userData.rafters.visible=se==="explore"),T.visible=!1,me(),ue(),de=null,Ke("context").hidden=!0,e.shadowMap.needsUpdate=!0}function P(){N&&(N.root.removeFromParent(),N.dispose?.(),N=null,Lt.quiet(),Ce("explore"),q(),Ge())}function w(){S&&(zo(S),S=null,E=null,x=null)}function ie(){if(P(),!D())return;w(),r.visible=!0;let se=di[A],Re=Rr(se,2.65);A="town",g.set(Re.x,0,Re.z),m.copy(g),m.z+=.93,m.x+=.4,O=se.a+(oe?Math.PI:0),d.rotation.y=se.a,Q=oe?.06:.185,Lt.location(A),Lt.play("door"),Ce("explore"),Ge()}function ge(se){P(),w(),_e=null,A=se,r.visible=!1,S=ed(se),t.add(S),E=ld(se),E.position.set(2.9,0,-1.8),E.rotation.y=-.6,E.add(Vo(.66)),E.userData.action="play:"+se,S.add(E),A==="home"&&(x=Ql(mt.build,!0),S.add(x)),g.set(0,0,3.23),m.set(1.15,0,3.12),d.rotation.y=v.rotation.y=Math.PI,O=0,Q=.24,Ce("explore"),Lt.location(se),Lt.play("door");let Re=di[se];ke=De+4,zt(Re.host+" \xB7 "+Re.line),Lt.say(Re.line,"keeper"),Ge()}function Me(se){let Re=di[se],b=Rr(Re),k=()=>{$n(g,b)>1.1||(d.rotation.y=Re.a+Math.PI,be="open",ce=De+.55,_e={id:se,start:De})};$n(g,b)<1.1?k():pe(b,k)}function ye(se=!1){Dt.open&&Dt.close(),P(),se||ie(),Ce("build"),p.visible=!1,x&&(x.visible=!1),N=yd({state:mt.build,home:se,save:Kn,sound:Lt.play,notify:zt,buttons:Re=>Oh("bar",Re),exit:P,complete:()=>{se?zt("Room design saved."):Y("build")}}),t.add(N.root),zt("Pick a piece, then tap a tile. Drag a piece to move it.",3200)}function We(){if(A==="home"){ye(!0);return}let se=A;if(!D())return;mt.lessons[se]?.done&&(mt.lessons[se]={});let Re=mt.lessons[se]??={},b={bakery:"cookie",greenhouse:"plant",library:"story"}[se],k={bakery:"math",greenhouse:"science",library:"english"}[se];Re.grade??=ht.grades[k],Re.level??=d_(ht,b,Re.grade),Ce("lesson"),Ke("notice").hidden=!0,N=pd(se,{state:Re,grade:Re.grade,level:Re.level,save:Kn,sound:Lt.play,say:ee=>Lt.say(ee,se==="library"?"narrator":"guide"),attempt:(ee,re)=>Vf(ht,se,ee,re),complete:ee=>Y(se,ee),ui(ee,re,Z=[]){Ke("title").textContent=ee,Ke("instruction").textContent=re,Oh("answers",Z),Kn()}}),N.root.position.set(0,.91,-1.5),t.add(N.root)}function Pe(se,Re){Ke("context").textContent!==se&&(Ke("context").textContent=se),Ke("context").hidden=!1,Ke("tips").hidden=!0,de=Re}function Ge(){if(I==="explore"){if(D())return g.z>3.95?Pe("Go outside",ie):Pe(Ed[A],We);for(let[se,Re]of Object.entries(di))if($n(g,Rr(Re))<2.33)return Pe("Enter "+Re.name,()=>Me(se));if($n(g,{x:10.5,z:10.5})<4.6)return Pe("Build here",()=>ye());de=null,Ke("context").hidden=!0}}Ke("context").onclick=()=>de?.();function L(se,Re=2){ue(),Se=se,Le=De+Re,be=se==="brush"?"brush":"pet",ce=De+1.25,d.rotation.y=Math.atan2(m.x-g.x,m.z-g.z),v.rotation.y=d.rotation.y+Math.PI,Lt.play(se==="brush"?"brush":"pet-puppy"),mt.care[se]=(mt.care[se]||0)+1,Kn()}function F(se){L("eat",2.7),_.visible=!0,_.position.copy(m),_.position.y=.085,_.position.x+=.58*Math.sin(v.rotation.y),_.position.z+=.58*Math.cos(v.rotation.y),R.material.color.set(se?6606842:11361322),Lt.play(se?"water":"feed"),zt(se?"A cool drink!":"Crunch, crunch!")}function B(){ue(),me();let se=K();for(let Re of[0,.6,-.6,1.52,-1.52,Math.PI,2.2,-2.2]){let b=O+Re;for(let k=D()?3.2:6;k>=1.6;k-=.8){let ee=xn(g.x-k*Math.sin(b),.15,g.z-k*Math.cos(b));if(se.clear(g,ee)){fe={dst:ee,start:De,from:xn(g.x,1.16,g.z),phase:0},y.visible=!0,y.position.copy(fe.from),Lt.play("fetch"),be="carry",ce=De+.3,Ae=se.path(m,ee),zt("Fetch, "+kr()+"!");return}}}zt("Let\u2019s find a little more space.")}function V(se){let Re=0;if(fe){let b=fe;if(b.phase===0){let k=Li((De-b.start)/.82,0,1);y.position.lerpVectors(b.from,b.dst,k),y.position.y+=5.3*k*(1-k),Re=xe(v,Ae,se*4.3)/se,k===1&&!Ae.length&&(b.phase=1,v.userData.mouth.add(y),y.position.set(0,0,0),J=0)}fe&&b.phase===1&&($n(m,g)<1.03?(L("happy"),zt("Good catch, "+kr()+"!")):(De>J&&(Ae=K().path(m,g),J=De+.36),Re=xe(v,Ae,se*4.4)/se))}else if(De>=Le){if(_.visible=!1,De>=J){J=De+.42;let b=xn(g.x+1.04*Math.cos(O),0,g.z-.99*Math.sin(O)),k=K().free(b.x,b.z)?b:g;Ae=$n(m,k)>.52?K().path(m,k):[]}Ae.length&&($n(m,g)>.92||$n(Ae.at(-1),g)>.94)&&(Re=xe(v,Ae,se*Li($n(g,m)*1.72,1.7,5.6))/se)}v.userData.tick(De,se,Re,fe?.phase===1?"carry":De<Le?Se:Re>3?"run":Re?"walk":"idle")}function W(){li(kr()+" the puppy");for(let[se,Re]of[["Play fetch",B],["Pet my puppy",()=>L("happy")],["Brush fur",()=>{L("brush"),zt("Stroke your puppy by dragging across the fur.")}],["Give food",()=>F(!1)],["Give water",()=>F(!0)],["Sit",()=>L("sit",4)]])Wt(se,()=>{Dt.close(),Re()},kn,se==="Play fetch"?"primary":"")}function G(se){if(Dt.close(),P(),_e){let Re=l[_e.id];Re&&(Re.rotation.y=0),_e=null}if(di[se])ge(se);else if(se==="build")ye();else{ie(),ue(),me();let Re=se==="park";g.set(Re?-4:0,0,Re?10.2:7.25),m.copy(g),Re?m.z-=1.05:m.x+=1.05,O=Re?1.46:0,Q=Re?.28:.161,he=!0,d.rotation.y=v.rotation.y=Math.PI+O}}function C(){li("Sunbeam Village"),zn("Choose a place to visit.");for(let[se,Re]of Object.entries({town:"Town square",home:"My home",bakery:"Bakery",greenhouse:"Greenhouse",library:"Library",park:"Playground",build:"Building garden"}))Wt(Re,()=>G(se),kn,ts(mt)===se?"primary":"");Or("Classic village & all activities","./classic.html")}function M(){li("Sunbeam Festival"),zn(mt.ribbon?"The village is ready! Your puppy has a golden tag.":"Bake treats, grow a garden and help Hana find her lost festival sun.");for(let se of Object.keys(Ad))Wt((mt.stops[se]?"\u2713  ":"")+Ed[se],()=>G(se),kn,ts(mt)===se?"primary":"");!D()&&ts(mt)&&di[ts(mt)]&&Wt("Walk me there",()=>{Dt.close(),Me(ts(mt))})}function U(){li(Tn.intro?"My explorer":"Meet your explorer");let se=hs("Nickname",ht.name),Re=hs("Puppy",kr()),b=hs("Outfit",ht.outfit,["teal","coral","plum"]),k=hs("Sound",_n?"on":"off",["on","off"]);zn("Tap a path to walk with your puppy. Drag to look around. Tap the bakery to visit Poppy."),ht.onboardingComplete&&ht.pet!=="puppy"&&zn("Your other pets are waiting in the classic village."),Wt("Save explorer",()=>{if(ht.name=se.value.trim()||"Explorer",mt.pet=Re.value.trim()||"Moss",ht.pet==="puppy"&&(ht.petName=mt.pet),ht.outfit!==b.value){ht.outfit=b.value;let re=d;d=Uh(ht.outfit),d.position.copy(g),g=d.position,d.rotation.copy(re.rotation),d.add(Vo(.78)),d.visible=!oe,t.add(d),zo(re)}let ee=!Tn.intro;if(Tn.intro=!0,_n=Tn.audio=k.value==="on",Jo("audio",_n?"audio":"mute"),Lt.enable(_n),!ht.onboardingComplete&&!ht.arrival&&(ht.onboardingComplete=!0,ht.pet="puppy",ht.petName=mt.pet,ht.soundChoice5=_n?"enabled":"saved"),Kn(),H(),Dt.close(),ee){let re="Walk with "+kr()+". Tap the bakery to start!";zt(re,5500),Lt.say(re)}},kn,"primary"),Or("Profiles, pets and parent dashboard","./classic.html")}function X(){li("Game settings");let se=hs("Graphics",us,["low","balanced","high"]),Re=hs("Motion",ht.reducedMotion?"reduced":"normal",["normal","reduced"]),b={};for(let ee of["math","science","english"])b[ee]=hs(ee==="english"?"Reading grade":ee==="math"?"Math grade":"Science grade",ht.grades[ee],[1,2,3,4,5]);zn("New activities use these grades. In-progress activities keep their level."),Wt("Save settings",()=>{Tn.quality=se.value,ht.reducedMotion=Re.value==="reduced";for(let ee in b)ht.grades[ee]=+b[ee].value;Kn(),Dt.close(),us!==Tn.quality&&location.reload()},kn,"primary");let k=mt.history;zn("Festival practice \xB7 "+k.length+" recent answers. Correct answers after hints or retries count as assisted. Practice alone does not certify mastery.");for(let[ee,re]of Object.entries({bakery:"Sharing cookies",greenhouse:"Growing beans",library:"Story clues"})){let Z=k.filter(Be=>Be.id===ee);if(!Z.length)continue;let Ee=Z.filter(Be=>Be.correct&&Be.assisted).length,Ne=Z.filter(Be=>Be.correct&&!Be.assisted).length;zn(re+" \xB7 "+Ne+" correct without help, "+Ee+" with help, "+(Z.length-Ee-Ne)+" to review.")}Or("Classic parent reports and backups","./classic.html#parents")}function $(){li("Take a break"),Wt("Keep playing",()=>Dt.close(),kn,"primary"),I!=="explore"&&Wt("Leave activity",()=>{Dt.close(),P()}),D()&&Wt("Go outside",()=>{Dt.close(),ie()}),Wt(Tn.dusk?"Sunny morning":"Golden sunset",()=>{Tn.dusk=!Tn.dusk,Kn(),Dt.close()}),Wt("Settings & progress",X),Wt("How to play",()=>{li("How to play"),zn("Tap a path to walk. Drag to look around. Pinch to zoom. Tap a shop or use the map. In a lesson, drag things or tap one and then its destination."),zn("Keyboard \xB7 WASD walks, Shift runs, Space jumps, V changes view, E interacts and M opens the map."),Wt("Try the festival",M)}),zh&&Wt("Update Brain Quest",()=>{Kn(),zh.apply()}),Or("Classic game & parent area","./classic.html")}Ke("tips").onclick=U,Ke("profile").onclick=U,Ke("pet").onclick=W,Ke("pause").onclick=$,Ke("map").onclick=C,Ke("quest").onclick=M,Ke("view").onclick=()=>{I==="explore"&&(oe=!oe,Q=oe?.083:Li(Q,.17,.72),d.visible=!oe,zt(oe?"Discovery view \xB7 Drag to look around":"Adventure view"),he=!0)},Ke("build").onclick=()=>ye(A==="home"),Ke("audio").onclick=()=>{_n=!_n,Lt.enable(_n),Jo("audio",_n?"audio":"mute"),Tn.audio=_n,Kn(),_n&&(I==="lesson"?N.repeat?.():Lt.say("Hello, explorer! I am ready to play.")),zt(_n?"Sound on":"Sound off")},Ke("hint").onclick=()=>{if(I==="lesson"){let se=mt.lessons[A];se.hints=(se.hints||0)+1,Kn();let Re=N.hint();Re&&zt(Re,5e3)}else if(I==="build")zt("Choose a piece and tap a tile. Tap it again to move or turn it.");else{let se=D()?"Tap the table to start. Use the map to go outside.":"Tap a building, or tap the map to visit any place.";zt(se),Lt.say(se)}},Ke("instruction").onclick=()=>{_n?N?.repeat?.():Ke("audio").click()};let j=new Do,ne=new qn(xn(0,1,0),0);function Te(se,Re){j.setFromCamera({x:se/innerWidth*2-1,y:1-Re/innerHeight*2},n)}function Ue(se,Re){Te(se,Re),ne.constant=I!=="explore"&&D()?-.91:0;let b=j.ray.intersectPlane(ne,xn());return b&&I==="lesson"&&b.sub(N.root.position),b}function Xe(se,Re,b){if(I==="build")return null;Te(se,Re);let k=I==="lesson"?[N.root]:D()?[v,S]:[v,r];for(let ee of j.intersectObjects(k)){let re,Z=!0;for(let Ee=ee.object;Ee;Ee=Ee.parent){if(!Ee.visible){Z=!1;break}re||(re=Ee.userData.action)}if(!(!Z||b&&re===b)){if(re)return re;if(I==="explore"&&ee.object.material?.depthWrite!==!1)return null}}return null}let Ze=wd({hit:Xe,cancel:()=>N?.cancel?.(),zoom(se){I==="explore"&&(le=Li(le+se,2.1,8))},jump(){De-we>.7&&I==="explore"&&(we=De)},tap(se,Re,b){if(I==="lesson"){se&&N.tap(se);return}let k=Ue(Re,b);if(I==="build"){k&&N.tap(k);return}if(se?.startsWith("enter:"))return Me(se.slice(6));if(se?.startsWith("play:"))return We();if(se==="pet"){L("happy"),zt(kr()+" loves that!");return}if(se==="build")return ye();if(se){o.play(se),Lt.play(se==="fountain"?"water":"tap"),se==="bench"&&L("sit");return}k&&k.distanceTo(g)<44&&pe(k)},drag(se,Re,b,k,ee){if(I==="explore"){if(se==="pet"){Le<De+.8&&L("brush");return}O-=k*.005,Q=Li(Q+ee*.004,oe?-.99:-.08,oe?1.13:.96),Ke("tips").hidden=!0}else{let re=Ue(Re,b);re&&(I==="lesson"?se&&N.drag(se,re):N.drag(re))}},drop(se,Re,b){let k=Ue(Re,b);if(!k){N?.cancel?.();return}I==="lesson"&&se&&N.drop(se,Xe(Re,b,se),k),I==="build"&&N.drop(k)}}),ct=xn(),ut=xn(),Nt=xn(),yn=xn();function Vn(se){let Re=innerWidth/innerHeight,b=Li(51+Math.max(0,1.35-Re)*20,50,72);if(I!=="explore"){let ee=D(),re=ee?4.65:10.3,Z=ee?I==="build"?.99:.73:1.13,Ee=ee?-1.5:10.5,Ne=ee?0:10.5;ut.set(Ne,ee?1.04:.32,Ee);let Be=Math.max(ee?5.15:11.8,re/(2*Math.tan(b*Math.PI/360)*Re)+.66);Nt.copy(ut).add(xn(0,Be*Math.sin(Z),Be*Math.cos(Z))),ee&&Be>6&&(Nt.copy(ut).add(xn(0,3.16,3.8)),b=2*Math.atan(re/(2*4.18*Re))*180/Math.PI),ut.z+=ee?.36:.66}else if(oe)d.visible=!1,b+=9,Nt.copy(g),Nt.y=1.44,ut.copy(Nt).sub(xn(Math.sin(O)*Math.cos(Q),Math.sin(Q),Math.cos(O)*Math.cos(Q)));else{let ee=Math.sin(O),re=Math.cos(O),Z=Math.min(le,D()?3.8:8),Ee=D()?[{x:-5,z:0,w:2.3,d:10},{x:5,z:0,w:2.3,d:10},{x:0,z:-5,w:10,d:2.8}]:o.obstacles;for(let Be=.4;Be<Z;Be+=.14){let He=g.x+ee*Be,Ye=g.z+re*Be;if(Ee.some(qe=>Math.abs(He-qe.x)<qe.w*.5+.15&&Math.abs(Ye-qe.z)<qe.d*.5+.15)){Z=Be;break}}d.visible=Z>1.65;let Ne=Math.max(0,Q);Nt.set(g.x+Z*ee*Math.cos(Ne),1.55+Z*Math.sin(Ne),g.z+Z*re*Math.cos(Ne)),ut.set(g.x-1.7*ee,1.3-Q*1.25,g.z-1.7*re)}let k=he||ht.reducedMotion||oe?1:1-Math.exp(-16*se);ct.lerp(ut,k),n.position.lerp(Nt,k),n.lookAt(ct),n.aspect=Re,n.fov=b,n.updateProjectionMatrix(),n.updateMatrixWorld(),he=!1}function Hn(se){if(De+=se,I==="explore"){let[Re,b,k,ee]=Ze.read();O+=se*k*2;let re=ee?5.6:3.35,Z=0;if(_e){let{id:Be,start:He}=_e,Ye=l[Be],qe=(De-He)/.56;Ye&&(Ye.rotation.y=-1.4*Li(qe,0,1)),qe>=1&&(Ye&&(Ye.rotation.y=0),ge(Be))}else if(Re||b){me(),Ke("tips").hidden=!0;let Be=Li(Math.hypot(Re,b),1,2),He=(Re*Math.cos(O)-b*Math.sin(O))*re/Be,Ye=(-Re*Math.sin(O)-b*Math.cos(O))*re/Be,qe=Math.max(1,Math.ceil(se*re/.15)),$e=g.clone();for(let st=0;st<qe;st++)K().free(g.x+He*se/qe,g.z)&&(g.x+=He*se/qe),K().free(g.x,g.z+Ye*se/qe)&&(g.z+=Ye*se/qe);Z=$n($e,g),d.rotation.y=Math.atan2(He,Ye)}else if(Z=xe(d,ae,re*se),!ae.length){let Be=te;me(),Be?.()}let Ee=(De-we)/.6;g.y=Ee<=1&&!ht.reducedMotion?.51*Math.sin(Ee*Math.PI):0,d.userData.tick(De,se,Z/se,Ee<1?"jump":De<ce?be:Z?ee?"run":"walk":"idle"),V(se),E?.userData.tick(De,se,0,De<ke?"talk":"idle"),Ge(),Lt.update(g,Z>.01);let Ne=ts(mt);if(T.visible=!D()&&!!Ne,T.visible){let Be=Ne==="build"?{x:10.5,z:10.5}:Rr(di[Ne],1.05);T.position.set(Be.x,2.35+.13*Math.sin(3*De),Be.z),T.rotation.y=De*2}}else N?.tick?.(De,se),N?.update?.(se),Lt.update(g,!1);Vn(se),!D()&&!ht.reducedMotion&&a(De,se),s(n,De,D(),Tn.dusk)}let Qt=1,Vt=0,jn=0,vn=0,fs=0,zr=performance.now(),ds=null,Ui=e.getContext();function Vr(){let Re=Qt*Math.min(devicePixelRatio,Math.sqrt((us==="high"?194e4:us==="balanced"?115e4:6e5)/(innerWidth*innerHeight)));e.setSize(Math.round(innerWidth*Re),Math.round(innerHeight*Re),!1),he=!0}function $o(){requestAnimationFrame($o);let se=performance.now(),Re=Li((se-zr)*.001,.001,.21);if(zr=se,document.hidden||Dt.open||Ui.isContextLost()){vn=se;return}if(Hn(Re),ds){if(Ui.clientWaitSync(ds,0,0)===Ui.TIMEOUT_EXPIRED)return;if(Ui.deleteSync(ds),ds=null,se-vn<8e3&&(Vt++,jn+=se-vn),Vt>22||Vt>=4&&jn/Vt>120){let b=jn/Vt,k=b>120?Math.max(.55,Qt*.72):b>48?Math.max(.55,Qt*.85):b<24?Math.min(1,Qt*1.1):Qt;k!==Qt&&(Qt=k,Vr()),jn=Vt=0}}e.render(t,n),fs++,vn=se,ds=Ui.fenceSync(Ui.SYNC_GPU_COMMANDS_COMPLETE,0)}e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,addEventListener("resize",Vr),Vr(),H(),q(),Ce("explore"),Kn(),location.hash==="#qa"&&(window.bqQA=()=>{let se={};t.updateMatrixWorld(!0);let Re=b=>{let k=b.clone().project(n);return{x:(1+k.x)*innerWidth/2,y:(1-k.y)*innerHeight/2}};return(N?.root||t).traverseVisible(b=>{let k=b.userData.action;if(!k||se[k])return;let ee=new Yn().setFromObject(b).getCenter(xn());se[k]=Re(ee)}),{mode:I,location:A,targets:se,player:g.toArray(),dog:m.toArray(),first:oe,fetching:fe?.phase,quality:us,serial:fs,scale:Qt,frames:Vt,average:jn/(Vt||1),calls:e.info.render.calls,triangles:e.info.render.triangles,memory:e.info.memory,center:Re(xn(10.5,0,10.5)),door:Re(xn(-5,1.3,-6.9))}}),addEventListener("pagehide",se=>{se.persisted||(Lt.dispose(),e.dispose())}),addEventListener("pageshow",se=>{se.persisted&&location.reload()}),addEventListener("storage",se=>{se.key===p_&&(kh=!0,li("Progress changed"),zn("Another tab saved your game. Reload to continue with the newest progress."),Wt("Reload",()=>location.reload()))}),i.addEventListener("webglcontextlost",se=>{se.preventDefault(),li("Graphics paused"),Wt("Restart world",()=>location.reload()),Or("Play classic","./classic.html")}),$o(),await Rd(),Ke("loading").remove()}m_().catch(i=>{console.error(i),Ke("loader").textContent="3D is unavailable in this browser. Try the classic village."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
