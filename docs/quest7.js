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
var _u=0,Hc=1,yu=2;var Vc=1,Za=2,di=3,Ti=0,en=1,Kt=2,Ci=0,_s=1,Gc=2,Wc=3,Xc=4,vu=5,Gi=100,Mu=101,bu=102,Su=103,wu=104,Tu=200,Eu=201,Au=202,Ru=203,Ma=204,ba=205,Cu=206,Iu=207,Pu=208,Du=209,Lu=210,Uu=211,Nu=212,Fu=213,Ou=214,Ja=0,$a=1,Ka=2,ys=3,ja=4,Qa=5,el=6,tl=7,qc=0,Bu=1,ku=2,Ii=0,zu=1,Hu=2,Vu=3,nl=4,Gu=5,Wu=6,Xu=7;var Yc=300,ws=301,Ts=302,vr=303,il=304,Do=306,Wi=1e3,Vi=1001,Sa=1002,yn=1003,qu=1004;var Lo=1005;var ti=1006,sl=1007;var Ki=1008;var si=1009,Zc=1010,Jc=1011,Mr=1012,rl=1013,ji=1014,ri=1015,Qi=1016,ol=1017,al=1018,br=1020,$c=35902,Kc=35899,jc=1021,Qc=1022,Mn=1023,ir=1026,Sr=1027,ll=1028,cl=1029,eh=1030,hl=1031;var ul=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,_l=37496,yl=37808,vl=37809,Ml=37810,bl=37811,Sl=37812,wl=37813,Tl=37814,El=37815,Al=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Dl=37821,Ll=36492,Ul=36494,Nl=36495,Fl=36283,Ol=36284,Bl=36285,kl=36286;var eo=2300,wa=2301,va=2302,Cc=2400,Ic=2401,Pc=2402;var Yu=3200,Zu=3201;var th=0,Ju=1,Pi="",Gt="srgb",vs="srgb-linear",to="linear",yt="srgb";var xs=7680;var Dc=519,$u=512,Ku=513,ju=514,nh=515,Qu=516,ef=517,tf=518,nf=519,Lc=35044;var ih="300 es",ei=2e3,no=2001;var Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,$r=Math.PI/180,sr=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function sh(i,e){return(i%e+e)%e}function Dd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ld(i,e,t){return i!==e?(t-i)/(e-i):0}function Kr(i,e,t){return(1-t)*i+t*e}function Ud(i,e,t,n){return Kr(i,e,1-Math.exp(-t*n))}function Nd(i,e=1){return e-Math.abs(sh(i,e*2)-e)}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Od(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kd(i,e){return i+Math.random()*(e-i)}function zd(i){return i*(.5-Math.random())}function Hd(i){i!==void 0&&(Gh=i);let e=Gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vd(i){return i*$r}function Gd(i){return i*sr}function Wd(i){return(i&i-1)===0&&i!==0}function Xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wr={DEG2RAD:$r,RAD2DEG:sr,generateUUID:Es,clamp:ot,euclideanModulo:sh,mapLinear:Dd,inverseLerp:Ld,lerp:Kr,damp:Ud,pingpong:Nd,smoothstep:Fd,smootherstep:Od,randInt:Bd,randFloat:kd,randFloatSpread:zd,seededRandom:Hd,degToRad:Vd,radToDeg:Gd,isPowerOfTwo:Wd,ceilPowerOfTwo:Xd,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Yd,normalize:fn,denormalize:tr},Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==x){let m=1-a,f=l*d+c*p+h*x+u*v,g=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let C=Math.sqrt(_),w=Math.atan2(C,f*g);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}let y=a*g;if(l=l*m+d*y,c=c*m+p*y,h=h*m+x*y,u=u*m+v*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*p-c*d,e[t+1]=l*x+h*d+c*u-a*p,e[t+2]=c*x+h*p+a*d-l*u,e[t+3]=h*x-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new G,Wh=new Rn,nt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],v=s[0],m=s[3],f=s[6],g=s[1],_=s[4],y=s[7],C=s[2],w=s[5],E=s[8];return r[0]=o*v+a*g+l*C,r[3]=o*m+a*_+l*w,r[6]=o*f+a*y+l*E,r[1]=c*v+h*g+u*C,r[4]=c*m+h*_+u*w,r[7]=c*f+h*y+u*E,r[2]=d*v+p*g+x*C,r[5]=d*m+p*_+x*w,r[8]=d*f+p*y+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,x=t*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new nt;function rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){let i=io("canvas");return i.style.display="block",i}var Xh={};function rr(i){i in Xh||(Xh[i]=!0,console.warn(i))}function rf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:e,whitePoint:n,transfer:to,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var pt=Zd();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=io("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,oc=new G,dn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=ti,o=Ki,a=Mn,l=si,c=i.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Es(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Yc;dn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,C=(f+1)/2,w=(h+d)/4,E=(u+v)/4,P=(x+m)/4;return _>y&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=E/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=P/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(u-v)/g,this.z=(d-h)/g,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},so=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Qo.subVectors(this.max,Vr),Gs.subVectors(e.a,Vr),Ws.subVectors(e.b,Vr),Xs.subVectors(e.c,Vr),Ni.subVectors(Ws,Gs),Fi.subVectors(Xs,Ws),ds.subVectors(Gs,Xs);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-ds.z,ds.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,ds.z,0,-ds.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-ds.y,ds.x,0];return!ac(t,Gs,Ws,Xs,Qo)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,Gs,Ws,Xs,Qo))?!1:(ea.crossVectors(Ni,Fi),t=[ea.x,ea.y,ea.z],ac(t,Gs,Ws,Xs,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,jo=new Wn,Gs=new G,Ws=new G,Xs=new G,Ni=new G,Fi=new G,ds=new G,Vr=new G,Qo=new G,ea=new G,ps=new G;function ac(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Kd=new Wn,Gr=new G,lc=new G,Xi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(lc)),this.expandByPoint(Gr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yi=new G,cc=new G,ta=new G,Oi=new G,hc=new G,na=new G,uc=new G,ro=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cc.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ta),a=Oi.dot(this.direction),l=-Oi.dot(ta),c=Oi.lengthSq(),h=Math.abs(1-o*o),u,d,p,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cc).addScaledVector(ta,d),p}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){hc.subVectors(t,e),na.subVectors(n,e),uc.crossVectors(hc,na);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let l=a*this.direction.dot(na.crossVectors(Oi,na));if(l<0)return null;let c=a*this.direction.dot(hc.cross(Oi));if(c<0||l+c>o)return null;let h=-a*Oi.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,x,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,x,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),o=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,x=c*h,v=c*u;t[0]=d+v*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,x=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=x*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+x,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jd,e,Qd)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Bi.crossVectors(n,En),Bi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Bi.crossVectors(n,En)),Bi.normalize(),ia.crossVectors(En,Bi),s[0]=Bi.x,s[4]=ia.x,s[8]=En.x,s[1]=Bi.y,s[5]=ia.y,s[9]=En.y,s[2]=Bi.z,s[6]=ia.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],v=n[6],m=n[10],f=n[14],g=n[3],_=n[7],y=n[11],C=n[15],w=s[0],E=s[4],P=s[8],M=s[12],A=s[1],O=s[5],B=s[9],ee=s[13],re=s[2],he=s[6],ae=s[10],le=s[14],te=s[3],ye=s[7],Re=s[11],Z=s[15];return r[0]=o*w+a*A+l*re+c*te,r[4]=o*E+a*O+l*he+c*ye,r[8]=o*P+a*B+l*ae+c*Re,r[12]=o*M+a*ee+l*le+c*Z,r[1]=h*w+u*A+d*re+p*te,r[5]=h*E+u*O+d*he+p*ye,r[9]=h*P+u*B+d*ae+p*Re,r[13]=h*M+u*ee+d*le+p*Z,r[2]=x*w+v*A+m*re+f*te,r[6]=x*E+v*O+m*he+f*ye,r[10]=x*P+v*B+m*ae+f*Re,r[14]=x*M+v*ee+m*le+f*Z,r[3]=g*w+_*A+y*re+C*te,r[7]=g*E+_*O+y*he+C*ye,r[11]=g*P+_*B+y*ae+C*Re,r[15]=g*M+_*ee+y*le+C*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],x=e[3],v=e[7],m=e[11],f=e[15];return x*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+v*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],x=e[12],v=e[13],m=e[14],f=e[15],g=u*m*c-v*d*c+v*l*p-a*m*p-u*l*f+a*d*f,_=x*d*c-h*m*c-x*l*p+o*m*p+h*l*f-o*d*f,y=h*v*c-x*u*c+x*a*p-o*v*p-h*a*f+o*u*f,C=x*u*l-h*v*l-x*a*d+o*v*d+h*a*m-o*u*m,w=t*g+n*_+s*y+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=g*E,e[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*E,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*f+n*l*f)*E,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*E,e[4]=_*E,e[5]=(h*m*r-x*d*r+x*s*p-t*m*p-h*s*f+t*d*f)*E,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*f-t*l*f)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*E,e[8]=y*E,e[9]=(x*u*r-h*v*r-x*n*p+t*v*p+h*n*f-t*u*f)*E,e[10]=(o*v*r-x*a*r+x*n*c-t*v*c-o*n*f+t*a*f)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*E,e[12]=C*E,e[13]=(h*v*s-x*u*s+x*n*d-t*v*d-h*n*m+t*u*m)*E,e[14]=(x*a*s-o*v*s-x*n*l+t*v*l+o*n*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,x=r*u,v=o*h,m=o*u,f=a*u,g=l*c,_=l*h,y=l*u,C=n.x,w=n.y,E=n.z;return s[0]=(1-(v+f))*C,s[1]=(p+y)*C,s[2]=(x-_)*C,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(d+f))*w,s[6]=(m+g)*w,s[7]=0,s[8]=(x+_)*E,s[9]=(m-g)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let c=1/r,h=1/o,u=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===ei)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===no)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===ei)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===no)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new G,jn=new ht,jd=new G(0,0,0),Qd=new G(1,1,1),Bi=new G,ia=new G,En=new G,Zh=new ht,Jh=new Rn,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ep=0,$h=new G,Ys=new Rn,vi=new ht,sa=new G,Wr=new G,tp=new G,np=new Rn,Kh=new G(1,0,0),jh=new G(0,1,0),Qh=new G(0,0,1),eu={type:"added"},ip={type:"removed"},Zs={type:"childadded",child:null},fc={type:"childremoved",child:null},Wt=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Cn,n=new Rn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new nt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Qh,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Wr,sa,this.up):vi.lookAt(sa,Wr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(vi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ip),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new G(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new G,Mi=new G,dc=new G,bi=new G,Js=new G,$s=new G,tu=new G,pc=new G,mc=new G,gc=new G,xc=new _t,_c=new _t,yc=new _t,Hi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Mi.subVectors(n,t),dc.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Mi),l=Qn.dot(dc),c=Mi.dot(Mi),h=Mi.dot(dc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return xc.setScalar(0),_c.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Mi.subVectors(e,t),Qn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Qn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),$s.subVectors(r,n),pc.subVectors(e,n);let l=Js.dot(pc),c=$s.dot(pc);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,s);let h=Js.dot(mc),u=$s.dot(mc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Js,o);gc.subVectors(e,r);let p=Js.dot(gc),x=$s.dot(gc);if(x>=0&&p<=x)return t.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector($s,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return tu.subVectors(r,s),a=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(tu,a);let f=1/(m+v+d);return o=v*f,a=d*f,t.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},ra={h:0,s:0,l:0};function vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=sh(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vc(o,r,e+1/3),this.g=vc(o,r,e),this.b=vc(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return pt.workingToColorSpace(rn.copy(this),e),Math.round(ot(rn.r*255,0,255))*65536+Math.round(ot(rn.g*255,0,255))*256+Math.round(ot(rn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Gt){pt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(ra);let n=Kr(ki.h,ra.h,t),s=Kr(ki.s,ra.s,t),r=Kr(ki.l,ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Qe;Qe.NAMES=of;var sp=0,qi=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=_s,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=ba,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Si=rp();function rp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function op(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),Si.floatView[0]=i;let e=Si.uint32View[0],t=e>>23&511;return Si.baseTable[t]+((e&8388607)>>Si.shiftTable[t])}function ap(i){let e=i>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[e]+(i&1023)]+Si.exponentTable[e],Si.floatView[0]}var oo=class{static toHalfFloat(e){return op(e)}static fromHalfFloat(e){return ap(e)}},zt=new G,oa=new Fe,lp=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=fn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),e}};var ao=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},cp=0,Vn=new ht,Mc=new Wt,Ks=new G,An=new Wn,Xr=new Wn,$t=new G,St=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?lo:ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(An.min,Xr.min),An.expandByPoint($t),$t.addVectors(An.max,Xr.max),An.expandByPoint($t)):(An.expandByPoint(Xr.min),An.expandByPoint(Xr.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(e,c),$t.add(Ks)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new G,l[P]=new G;let c=new G,h=new G,u=new G,d=new Fe,p=new Fe,x=new Fe,v=new G,m=new G;function f(P,M,A){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,A),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,A),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(O),a[P].add(v),a[M].add(v),a[A].add(v),l[P].add(m),l[M].add(m),l[A].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let P=0,M=g.length;P<M;++P){let A=g[P],O=A.start,B=A.count;for(let ee=O,re=O+B;ee<re;ee+=3)f(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}let _=new G,y=new G,C=new G,w=new G;function E(P){C.fromBufferAttribute(s,P),w.copy(C);let M=a[P];_.copy(M),_.sub(C.multiplyScalar(C.dot(M))).normalize(),y.crossVectors(w,M);let O=y.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,O)}for(let P=0,M=g.length;P<M;++P){let A=g[P],O=A.start,B=A.count;for(let ee=O,re=O+B;ee<re;ee+=3)E(e.getX(ee+0)),E(e.getX(ee+1)),E(e.getX(ee+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)d[x++]=c[p++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new ht,ms=new ro,aa=new Xi,iu=new G,la=new G,ca=new G,ha=new G,bc=new G,ua=new G,su=new G,fa=new G,tt=class extends Wt{constructor(e=new St,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bc.fromBufferAttribute(u,e),o?ua.addScaledVector(bc,h):ua.addScaledVector(bc.sub(t),h))}t.add(ua)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(aa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(aa,iu)===null||ms.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(nu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=o[m.materialIndex],g=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,C=_;y<C;y+=3){let w=a.getX(y),E=a.getX(y+1),P=a.getX(y+2);s=da(this,f,e,n,c,h,u,w,E,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let g=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=da(this,o,e,n,c,h,u,g,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=o[m.materialIndex],g=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,C=_;y<C;y+=3){let w=y,E=y+1,P=y+2;s=da(this,f,e,n,c,h,u,w,E,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let g=m,_=m+1,y=m+2;s=da(this,o,e,n,c,h,u,g,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function hp(i,e,t,n,s,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ti,a),l===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:i}}function da(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let h=hp(i,e,t,n,la,ca,ha,su);if(h){let u=new G;Hi.getBarycoord(su,la,ca,ha,u),s&&(h.uv=Hi.getInterpolatedAttribute(s,a,l,c,u,new Fe)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,a,l,c,u,new Fe)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Hi.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=u}return h}var qt=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function x(v,m,f,g,_,y,C,w,E,P,M){let A=y/E,O=C/P,B=y/2,ee=C/2,re=w/2,he=E+1,ae=P+1,le=0,te=0,ye=new G;for(let Re=0;Re<ae;Re++){let Z=Re*O-ee;for(let we=0;we<he;we++){let Le=we*A-B;ye[v]=Le*g,ye[m]=Z*_,ye[f]=re,c.push(ye.x,ye.y,ye.z),ye[v]=0,ye[m]=0,ye[f]=w>0?1:-1,h.push(ye.x,ye.y,ye.z),u.push(we/E),u.push(1-Re/P),le+=1}}for(let Re=0;Re<P;Re++)for(let Z=0;Z<E;Z++){let we=d+Z+he*Re,Le=d+Z+he*(Re+1),Ge=d+(Z+1)+he*(Re+1),ge=d+(Z+1)+he*Re;l.push(we,Le,ge),l.push(Le,Ge,ge),te+=6}a.addGroup(p,te,M),p+=te,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let s in n)e[s]=n[s]}return e}function up(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var af={clone:As,merge:on},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},co=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new G,ru=new Fe,ou=new Fe,Qt=class extends co{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,ru,ou),t.subVectors(ou,ru)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Qs=1,Ra=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(js,Qs,e,t);s.layers=this.layers,this.add(s);let r=new Qt(js,Qs,e,t);r.layers=this.layers,this.add(r);let o=new Qt(js,Qs,e,t);o.layers=this.layers,this.add(o);let a=new Qt(js,Qs,e,t);a.layers=this.layers,this.add(a);let l=new Qt(js,Qs,e,t);l.layers=this.layers,this.add(l);let c=new Qt(js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ho=class extends dn{constructor(e=[],t=ws,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ci});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=ti),new Ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Mt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fo=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cr=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=yn,h=yn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new ht,au=new ht,pa=[],lu=new Wn,mp=new ht,qr=new tt,Yr=new Xi,Yi=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),lu.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Yr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),au.multiplyMatrices(n,er),qr.matrixWorld=au,qr.raycast(e,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(s*this.count),s,this.count,ll,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sc=new G,gp=new G,xp=new nt,Gn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sc.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),s=this.coplanarPoint(Sc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Xi,_p=new Fe(.5,.5),ma=new G,ur=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],x=r[8],v=r[9],m=r[10],f=r[11],g=r[12],_=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-o,p-h,f-x,C-g).normalize(),s[1].setComponents(c+o,p+h,f+x,C+g).normalize(),s[2].setComponents(c+a,p+u,f+v,C+_).normalize(),s[3].setComponents(c-a,p-u,f-v,C-_).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,p-d,f-m,C-y).normalize();else if(s[4].setComponents(c-l,p-d,f-m,C-y).normalize(),t===ei)s[5].setComponents(c+l,p+d,f+m,C+y).normalize();else if(t===no)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=_p.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ni=class extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends dn{constructor(e,t,n=ji,s,r,o,a=yn,l=yn,c,h=ir,u=1){if(h!==ir&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ii=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new G,h=new Fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,v=[],m=n/2,f=0;g(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(p,2));function g(){let y=new G,C=new G,w=0,E=(t-e)/n;for(let P=0;P<=r;P++){let M=[],A=P/r,O=A*(t-e)+e;for(let B=0;B<=s;B++){let ee=B/s,re=ee*l+a,he=Math.sin(re),ae=Math.cos(re);C.x=O*he,C.y=-A*n+m,C.z=O*ae,u.push(C.x,C.y,C.z),y.set(he,E,ae).normalize(),d.push(y.x,y.y,y.z),p.push(ee,1-A),M.push(x++)}v.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let A=v[M][P],O=v[M+1][P],B=v[M+1][P+1],ee=v[M][P+1];(e>0||M!==0)&&(h.push(A,O,ee),w+=3),(t>0||M!==r-1)&&(h.push(O,B,ee),w+=3)}c.addGroup(f,w,0),f+=w}function _(y){let C=x,w=new Fe,E=new G,P=0,M=y===!0?e:t,A=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*A,0),d.push(0,A,0),p.push(.5,.5),x++;let O=x;for(let B=0;B<=s;B++){let re=B/s*l+a,he=Math.cos(re),ae=Math.sin(re);E.x=M*ae,E.y=m*A,E.z=M*he,u.push(E.x,E.y,E.z),d.push(0,A,0),w.x=he*.5+.5,w.y=ae*.5*A+.5,p.push(w.x,w.y),x++}for(let B=0;B<s;B++){let ee=C+B,re=O+B;y===!0?h.push(re,re+1,ee):h.push(re+1,re,ee),P+=3}c.addGroup(f,P,y===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class i extends Dt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fr=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let _=new G,y=new G,C=new G;for(let w=0;w<t.length;w+=3)p(t[w+0],_),p(t[w+1],y),p(t[w+2],C),l(_,y,C,g)}function l(g,_,y,C){let w=C+1,E=[];for(let P=0;P<=w;P++){E[P]=[];let M=g.clone().lerp(y,P/w),A=_.clone().lerp(y,P/w),O=w-P;for(let B=0;B<=O;B++)B===0&&P===w?E[P][B]=M:E[P][B]=M.clone().lerp(A,B/O)}for(let P=0;P<w;P++)for(let M=0;M<2*(w-P)-1;M++){let A=Math.floor(M/2);M%2===0?(d(E[P][A+1]),d(E[P+1][A]),d(E[P][A])):(d(E[P][A+1]),d(E[P+1][A+1]),d(E[P+1][A]))}}function c(g){let _=new G;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(g),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let g=new G;for(let _=0;_<r.length;_+=3){g.x=r[_+0],g.y=r[_+1],g.z=r[_+2];let y=m(g)/2/Math.PI+.5,C=f(g)/Math.PI+.5;o.push(y,1-C)}x(),u()}function u(){for(let g=0;g<o.length;g+=6){let _=o[g+0],y=o[g+2],C=o[g+4],w=Math.max(_,y,C),E=Math.min(_,y,C);w>.9&&E<.1&&(_<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),C<.2&&(o[g+4]+=1))}}function d(g){r.push(g.x,g.y,g.z)}function p(g,_){let y=g*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function x(){let g=new G,_=new G,y=new G,C=new G,w=new Fe,E=new Fe,P=new Fe;for(let M=0,A=0;M<r.length;M+=9,A+=6){g.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),w.set(o[A+0],o[A+1]),E.set(o[A+2],o[A+3]),P.set(o[A+4],o[A+5]),C.copy(g).add(_).add(y).divideScalar(3);let O=m(C);v(w,A+0,g,O),v(E,A+2,_,O),v(P,A+4,y,O)}}function v(g,_,y,C){C<0&&g.x===1&&(o[_]=g.x-1),y.x===0&&y.z===0&&(o[_]=C/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},go=class i extends fr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new ht;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},dr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ia=class extends dr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ga=new G,wc=new ah,Tc=new ah,Ec=new ah,pr=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),c=ga);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),wc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,v,m),Tc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,v,m),Ec.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Tc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ec.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(wc.calc(l),Tc.calc(l),Ec.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function yp(i,e){let t=1-i;return t*t*e}function vp(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function jr(i,e,t,n){return yp(i,e)+vp(i,t)+Mp(i,n)}function bp(i,e){let t=1-i;return t*t*t*e}function Sp(i,e){let t=1-i;return 3*t*t*i*e}function wp(i,e){return 3*(1-i)*i*i*e}function Tp(i,e){return i*i*i*e}function Qr(i,e,t,n,s){return bp(i,e)+Sp(i,t)+wp(i,n)+Tp(i,s)}var xo=class extends Pn{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,s.x,r.x,o.x,a.x),Qr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends Pn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,s.x,r.x,o.x,a.x),Qr(e,s.y,r.y,o.y,a.y),Qr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Pn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Pn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Pn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(e,s.x,r.x,o.x),jr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Pn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(e,s.x,r.x,o.x),jr(e,s.y,r.y,o.y),jr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(cu(a,l.x,c.x,h.x,u.x),cu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},La=Object.freeze({__proto__:null,ArcCurve:Ia,CatmullRomCurve3:pr,CubicBezierCurve:xo,CubicBezierCurve3:Pa,EllipseCurve:dr,LineCurve:_o,LineCurve3:Da,QuadraticBezierCurve:yo,QuadraticBezierCurve3:vo,SplineCurve:Mo}),Ua=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new La[s.type]().fromJSON(s))}return this}},bo=class extends Ua{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new yo(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new xo(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new dr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pn=class extends bo{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new bo().fromJSON(s))}return this}};function Ep(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Pp(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=i[d],x=i[d+1];p<a&&(a=p),x<l&&(l=x),p>h&&(h=p),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return So(r,o,t,a,l,c,0),o}function lf(i,e,t,n,s){let r;if(s===Vp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=hu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=hu(o/n|0,i[o],i[o+1],r);return r&&mr(r,r.next)&&(To(r),r=r.next),r}function Ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(mr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rp(i,n,s,r):Ap(i)){e.push(l.i,i.i,c.i),To(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Cp(Ms(i),e),So(i,e,t,n,s,r,2)):o===2&&Ip(i,e,t,n,s,r):So(Ms(i),e,t,n,s,r,1);break}}}function Ap(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&Jr(s,a,r,l,o,c,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Rp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),x=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),f=Uc(p,x,e,t,n),g=Uc(v,m,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=f&&y&&y.z<=g;){if(_.x>=p&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Jr(a,h,l,u,c,d,_.x,_.y)&&Pt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Jr(a,h,l,u,c,d,y.x,y.y)&&Pt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Jr(a,h,l,u,c,d,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Jr(a,h,l,u,c,d,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!mr(n,s)&&hf(n,t,t.next,s)&&wo(n,s)&&wo(s,n)&&(e.push(n.i,t.i,s.i),To(t),To(t.next),t=i=s),t=t.next}while(t!==i);return Ms(t)}function Ip(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kp(o,a)){let l=uf(o,a);o=Ms(o,o.next),l=Ms(l,l.next),So(o,e,t,n,s,r,0),So(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=lf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bp(c))}s.sort(Dp);for(let r=0;r<s.length;r++)t=Lp(s[r],t);return t}function Dp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Lp(i,e){let t=Up(i,e);if(!t)return e;let n=uf(t,i);return Ms(n,n.next),Ms(t,t.next)}function Up(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(mr(i,t))return t;do{if(mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);wo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Np(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Np(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Fp(i,e,t,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Jr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&cf(i,e,t,n,s,r,o,a)}function kp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zp(i,e)&&(wo(i,e)&&wo(e,i)&&Hp(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||mr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function mr(i,e){return i.x===e.x&&i.y===e.y}function hf(i,e,t,n){let s=_a(Pt(i,e,t)),r=_a(Pt(i,e,n)),o=_a(Pt(t,n,i)),a=_a(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&xa(i,t,e)||r===0&&xa(i,n,e)||o===0&&xa(t,i,n)||a===0&&xa(t,e,n))}function xa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function zp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wo(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function Hp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uf(i,e){let t=Nc(i.i,i.x,i.y),n=Nc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hu(i,e,t,n){let s=Nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fc=class{static triangulate(e,t,n=2){return Ep(e,t,n)}},ui=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];uu(e),fu(n,e);let o=e.length;t.forEach(uu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,fu(n,t[l]);let a=Fc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bs=class i extends St{constructor(e=new pn([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Gp,_,y=!1,C,w,E,P;f&&(_=f.getSpacedPoints(h),y=!0,d=!1,C=f.computeFrenetFrames(h,!1),w=new G,E=new G,P=new G),d||(m=0,p=0,x=0,v=0);let M=a.extractPoints(c),A=M.shape,O=M.holes;if(!ui.isClockWise(A)){A=A.reverse();for(let Y=0,ne=O.length;Y<ne;Y++){let z=O[Y];ui.isClockWise(z)&&(O[Y]=z.reverse())}}function ee(Y){let z=10000000000000001e-36,H=Y[0];for(let oe=1;oe<=Y.length;oe++){let J=oe%Y.length,pe=Y[J],Te=pe.x-H.x,Me=pe.y-H.y,T=Te*Te+Me*Me,S=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(H.x),Math.abs(H.y)),$=z*S*S;if(T<=$){Y.splice(J,1),oe--;continue}H=pe}}ee(A),O.forEach(ee);let re=O.length,he=A;for(let Y=0;Y<re;Y++){let ne=O[Y];A=A.concat(ne)}function ae(Y,ne,z){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ne,z)}let le=A.length;function te(Y,ne,z){let H,oe,J,pe=Y.x-ne.x,Te=Y.y-ne.y,Me=z.x-Y.x,T=z.y-Y.y,S=pe*pe+Te*Te,$=pe*T-Te*Me;if(Math.abs($)>Number.EPSILON){let ue=Math.sqrt(S),Se=Math.sqrt(Me*Me+T*T),_e=ne.x-Te/ue,He=ne.y+pe/ue,Ie=z.x-T/Se,Ve=z.y+Me/Se,N=((Ie-_e)*T-(Ve-He)*Me)/(pe*T-Te*Me);H=_e+pe*N-Y.x,oe=He+Te*N-Y.y;let F=H*H+oe*oe;if(F<=2)return new Fe(H,oe);J=Math.sqrt(F/2)}else{let ue=!1;pe>Number.EPSILON?Me>Number.EPSILON&&(ue=!0):pe<-Number.EPSILON?Me<-Number.EPSILON&&(ue=!0):Math.sign(Te)===Math.sign(T)&&(ue=!0),ue?(H=-Te,oe=pe,J=Math.sqrt(S)):(H=pe,oe=Te,J=Math.sqrt(S/2))}return new Fe(H/J,oe/J)}let ye=[];for(let Y=0,ne=he.length,z=ne-1,H=Y+1;Y<ne;Y++,z++,H++)z===ne&&(z=0),H===ne&&(H=0),ye[Y]=te(he[Y],he[z],he[H]);let Re=[],Z,we=ye.concat();for(let Y=0,ne=re;Y<ne;Y++){let z=O[Y];Z=[];for(let H=0,oe=z.length,J=oe-1,pe=H+1;H<oe;H++,J++,pe++)J===oe&&(J=0),pe===oe&&(pe=0),Z[H]=te(z[H],z[J],z[pe]);Re.push(Z),we=we.concat(Z)}let Le;if(m===0)Le=ui.triangulateShape(he,O);else{let Y=[],ne=[];for(let z=0;z<m;z++){let H=z/m,oe=p*Math.cos(H*Math.PI/2),J=x*Math.sin(H*Math.PI/2)+v;for(let pe=0,Te=he.length;pe<Te;pe++){let Me=ae(he[pe],ye[pe],J);Ne(Me.x,Me.y,-oe),H===0&&Y.push(Me)}for(let pe=0,Te=re;pe<Te;pe++){let Me=O[pe];Z=Re[pe];let T=[];for(let S=0,$=Me.length;S<$;S++){let ue=ae(Me[S],Z[S],J);Ne(ue.x,ue.y,-oe),H===0&&T.push(ue)}H===0&&ne.push(T)}}Le=ui.triangulateShape(Y,ne)}let Ge=Le.length,ge=x+v;for(let Y=0;Y<le;Y++){let ne=d?ae(A[Y],we[Y],ge):A[Y];y?(E.copy(C.normals[0]).multiplyScalar(ne.x),w.copy(C.binormals[0]).multiplyScalar(ne.y),P.copy(_[0]).add(E).add(w),Ne(P.x,P.y,P.z)):Ne(ne.x,ne.y,0)}for(let Y=1;Y<=h;Y++)for(let ne=0;ne<le;ne++){let z=d?ae(A[ne],we[ne],ge):A[ne];y?(E.copy(C.normals[Y]).multiplyScalar(z.x),w.copy(C.binormals[Y]).multiplyScalar(z.y),P.copy(_[Y]).add(E).add(w),Ne(P.x,P.y,P.z)):Ne(z.x,z.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let ne=Y/m,z=p*Math.cos(ne*Math.PI/2),H=x*Math.sin(ne*Math.PI/2)+v;for(let oe=0,J=he.length;oe<J;oe++){let pe=ae(he[oe],ye[oe],H);Ne(pe.x,pe.y,u+z)}for(let oe=0,J=O.length;oe<J;oe++){let pe=O[oe];Z=Re[oe];for(let Te=0,Me=pe.length;Te<Me;Te++){let T=ae(pe[Te],Z[Te],H);y?Ne(T.x,T.y+_[h-1].y,_[h-1].x+z):Ne(T.x,T.y,u+z)}}}ce(),fe();function ce(){let Y=s.length/3;if(d){let ne=0,z=le*ne;for(let H=0;H<Ge;H++){let oe=Le[H];Ce(oe[2]+z,oe[1]+z,oe[0]+z)}ne=h+m*2,z=le*ne;for(let H=0;H<Ge;H++){let oe=Le[H];Ce(oe[0]+z,oe[1]+z,oe[2]+z)}}else{for(let ne=0;ne<Ge;ne++){let z=Le[ne];Ce(z[2],z[1],z[0])}for(let ne=0;ne<Ge;ne++){let z=Le[ne];Ce(z[0]+le*h,z[1]+le*h,z[2]+le*h)}}n.addGroup(Y,s.length/3-Y,0)}function fe(){let Y=s.length/3,ne=0;Ee(he,ne),ne+=he.length;for(let z=0,H=O.length;z<H;z++){let oe=O[z];Ee(oe,ne),ne+=oe.length}n.addGroup(Y,s.length/3-Y,1)}function Ee(Y,ne){let z=Y.length;for(;--z>=0;){let H=z,oe=z-1;oe<0&&(oe=Y.length-1);for(let J=0,pe=h+m*2;J<pe;J++){let Te=le*J,Me=le*(J+1),T=ne+H+Te,S=ne+oe+Te,$=ne+oe+Me,ue=ne+H+Me;qe(T,S,$,ue)}}}function Ne(Y,ne,z){l.push(Y),l.push(ne),l.push(z)}function Ce(Y,ne,z){We(Y),We(ne),We(z);let H=s.length/3,oe=g.generateTopUV(n,s,H-3,H-2,H-1);I(oe[0]),I(oe[1]),I(oe[2])}function qe(Y,ne,z,H){We(Y),We(ne),We(H),We(ne),We(z),We(H);let oe=s.length/3,J=g.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);I(J[0]),I(J[1]),I(J[3]),I(J[1]),I(J[2]),I(J[3])}function We(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function I(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new La[s.type]().fromJSON(s)),new i(n,e.options)}},Gp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Fe(r,o),new Fe(a,l),new Fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],x=e[s*3+2],v=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Fe(o,1-l),new Fe(c,1-u),new Fe(d,1-x),new Fe(v,1-f)]:[new Fe(a,1-l),new Fe(h,1-u),new Fe(p,1-x),new Fe(m,1-f)]}};function Wp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zi=class i extends fr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var gr=class i extends fr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vn=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],x=[],v=[],m=[];for(let f=0;f<h;f++){let g=f*d-o;for(let _=0;_<c;_++){let y=_*u-r;x.push(y,-g,0),v.push(0,0,1),m.push(_/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<a;g++){let _=g+c*f,y=g+c*(f+1),C=g+1+c*(f+1),w=g+1+c*f;p.push(_,y,w),p.push(y,C,w)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Eo=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new G,x=new Fe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let g=f+m,_=g,y=g+n+1,C=g+n+2,w=g+1;a.push(_,y,w),a.push(y,C,w)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ri=class i extends St{constructor(e=new pn([new Fe(0,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,x=d.holes;ui.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=x.length;m<f;m++){let g=x[m];ui.isClockWise(g)===!0&&(x[m]=g.reverse())}let v=ui.triangulateShape(p,x);for(let m=0,f=x.length;m<f;m++){let g=x[m];p=p.concat(g)}for(let m=0,f=p.length;m<f;m++){let g=p[m];s.push(g.x,g.y,0),r.push(0,0,1),o.push(g.x,g.y)}for(let m=0,f=v.length;m<f;m++){let g=v[m],_=g[0]+u,y=g[1]+u,C=g[2]+u;n.push(_,y,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Xp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Xp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ht=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,d=new G,p=[],x=[],v=[],m=[];for(let f=0;f<=n;f++){let g=[],_=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let w=C/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+_*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+y,1-_),g.push(c++)}h.push(g)}for(let f=0;f<n;f++)for(let g=0;g<t;g++){let _=h[f][g+1],y=h[f][g],C=h[f+1][g],w=h[f+1][g+1];(f!==0||o>0)&&p.push(_,y,w),(f!==n-1||l<Math.PI)&&p.push(y,C,w)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mn=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new G,u=new G,d=new G;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let v=x/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,g=(s+1)*p+x;o.push(v,m,g),o.push(m,f,g)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ao=class i extends St{constructor(e=new vo(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Fe,h=new G,u=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(p,2));function v(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),g(),f()}function m(_){h=e.getPointAt(_/t,h);let y=o.normals[_],C=o.binormals[_];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,P=Math.sin(E),M=-Math.cos(E);l.x=M*y.x+P*C.x,l.y=M*y.y+P*C.y,l.z=M*y.z+P*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let C=(s+1)*(_-1)+(y-1),w=(s+1)*_+(y-1),E=(s+1)*_+y,P=(s+1)*(_-1)+y;x.push(C,w,P),x.push(w,E,P)}}function g(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new La[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bt=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Na=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ya(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oa=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ic:r=e,a=2*t-n;break;case Pc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ic:o=e,l=2*n-t;break;case Pc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,f=-d*m+2*d*v-d*x,g=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,_=(-1-p)*m+(1.5+p)*v+.5*x,y=p*m-p*v;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+g*o[c+C]+_*o[l+C]+y*o[u+C];return r}},Ba=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ka=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case wa:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[d+x]||v!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=wa;var Ji=class extends Dn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=eo;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="color";var Ha=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="number";var Va=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Dn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=eo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="vector";var Wa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ff=new Wa,Xa=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Co=class extends xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ac=new ht,du=new G,pu=new G,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mu=new ht,Zr=new G,Rc=new G,Oc=class extends qa{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zr),Rc.copy(n.position),Rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Rc),n.updateMatrixWorld(),s.makeTranslation(-Zr.x,-Zr.y,-Zr.z),mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu,n.coordinateSystem,n.reversedDepth)}},_r=class extends xr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Io=class extends co{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bc=class extends qa{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Bc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ya=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lh="\\[\\]\\.:\\/",Yp=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",Zp="[^"+lh.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",ch),$p=/(WCOD+)?/.source.replace("WCOD",Zp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),Qp=new RegExp("^"+Jp+$p+Kp+jp+"$"),em=["material","materials","bones","map"],kc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(e){let t=Qp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);em.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=kc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var gu=new ht,Po=class{constructor(e,t,n=0,s=1/0){this.ray=new ro(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gu),this}intersectObject(e,t=!0,n=[]){return zc(e,this,n,t),n.sort(xu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zc(e[s],this,n,t);return n.sort(xu),n}};function xu(i,e){return i.distance-e.distance}function zc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zc(r[o],e,t,!0)}}function hh(i,e,t,n){let s=tm(n);switch(t){case jc:return i*e;case ll:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case eh:return i*e*2/s.components*s.byteLength;case hl:return i*e*2/s.components*s.byteLength;case Qc:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(i){switch(i){case si:case Zc:return{byteLength:1,components:1};case Mr:case Jc:case Qi:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case ji:case rl:case ri:return{byteLength:4,components:1};case $c:case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ff(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,a0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:cm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:dm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:ym,beginnormal_vertex:vm,bsdfs:Mm,iridescence_fragment:bm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Im,color_vertex:Pm,common:Dm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Nm,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:km,colorspace_pars_fragment:zm,envmap_fragment:Hm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Gm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:t0,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Km,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:o0,lights_physical_pars_fragment:a0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:x0,map_particle_pars_fragment:_0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:v0,morphinstance_vertex:M0,morphcolor_vertex:b0,morphnormal_vertex:S0,morphtarget_pars_vertex:w0,morphtarget_vertex:T0,normal_fragment_begin:E0,normal_fragment_maps:A0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:I0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:N0,opaque_fragment:F0,packing:O0,premultiplied_alpha_fragment:B0,project_vertex:k0,dithering_fragment:z0,dithering_pars_fragment:H0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:X0,shadowmap_vertex:q0,shadowmask_pars_fragment:Y0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:$0,skinnormal_vertex:K0,specularmap_fragment:j0,specularmap_pars_fragment:Q0,tonemapping_fragment:eg,tonemapping_pars_fragment:tg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:lg,background_frag:cg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:fg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distanceRGBA_vert:gg,distanceRGBA_frag:xg,equirect_vert:_g,equirect_frag:yg,linedashed_vert:vg,linedashed_frag:Mg,meshbasic_vert:bg,meshbasic_frag:Sg,meshlambert_vert:wg,meshlambert_frag:Tg,meshmatcap_vert:Eg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Ig,meshphong_frag:Pg,meshphysical_vert:Dg,meshphysical_frag:Lg,meshtoon_vert:Ug,meshtoon_frag:Ng,points_vert:Fg,points_frag:Og,shadow_vert:Bg,shadow_frag:kg,sprite_vert:zg,sprite_frag:Hg},ze={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},pi={basic:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:on([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:on([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:on([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:on([ze.points,ze.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:on([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:on([ze.common,ze.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:on([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:on([ze.sprite,ze.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:on([ze.common,ze.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:on([ze.lights,ze.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};pi.physical={uniforms:on([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var zl={r:0,b:0,g:0},Rs=new Cn,Vg=new ht;function Gg(i,e,t,n,s,r,o){let a=new Qe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,C=x(_);C===null?f(a,l):C&&C.isColor&&(f(C,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let C=x(y);C&&(C.isCubeTexture||C.mapping===Do)?(h===void 0&&(h=new tt(new qt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:As(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(y.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Rs)),h.material.toneMapped=pt.getTransfer(C.colorSpace)!==yt,(u!==C||d!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new tt(new vn(2,2),new In({name:"BackgroundMaterial",uniforms:As(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pt.getTransfer(C.colorSpace)!==yt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,y){_.getRGB(zl,oh(i)),n.buffers.color.setClear(zl.r,zl.g,zl.b,y,o)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(a,l)},render:v,addToRenderList:m,dispose:g}}function Wg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,O,B,ee,re){let he=!1,ae=u(ee,B,O);r!==ae&&(r=ae,c(r.object)),he=p(A,ee,B,re),he&&x(A,ee,B,re),re!==null&&e.update(re,i.ELEMENT_ARRAY_BUFFER),(he||o)&&(o=!1,y(A,O,B,ee),re!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,O,B){let ee=B.wireframe===!0,re=n[A.id];re===void 0&&(re={},n[A.id]=re);let he=re[O.id];he===void 0&&(he={},re[O.id]=he);let ae=he[ee];return ae===void 0&&(ae=d(l()),he[ee]=ae),ae}function d(A){let O=[],B=[],ee=[];for(let re=0;re<t;re++)O[re]=0,B[re]=0,ee[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:ee,object:A,attributes:{},index:null}}function p(A,O,B,ee){let re=r.attributes,he=O.attributes,ae=0,le=B.getAttributes();for(let te in le)if(le[te].location>=0){let Re=re[te],Z=he[te];if(Z===void 0&&(te==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),te==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),Re===void 0||Re.attribute!==Z||Z&&Re.data!==Z.data)return!0;ae++}return r.attributesNum!==ae||r.index!==ee}function x(A,O,B,ee){let re={},he=O.attributes,ae=0,le=B.getAttributes();for(let te in le)if(le[te].location>=0){let Re=he[te];Re===void 0&&(te==="instanceMatrix"&&A.instanceMatrix&&(Re=A.instanceMatrix),te==="instanceColor"&&A.instanceColor&&(Re=A.instanceColor));let Z={};Z.attribute=Re,Re&&Re.data&&(Z.data=Re.data),re[te]=Z,ae++}r.attributes=re,r.attributesNum=ae,r.index=ee}function v(){let A=r.newAttributes;for(let O=0,B=A.length;O<B;O++)A[O]=0}function m(A){f(A,0)}function f(A,O){let B=r.newAttributes,ee=r.enabledAttributes,re=r.attributeDivisors;B[A]=1,ee[A]===0&&(i.enableVertexAttribArray(A),ee[A]=1),re[A]!==O&&(i.vertexAttribDivisor(A,O),re[A]=O)}function g(){let A=r.newAttributes,O=r.enabledAttributes;for(let B=0,ee=O.length;B<ee;B++)O[B]!==A[B]&&(i.disableVertexAttribArray(B),O[B]=0)}function _(A,O,B,ee,re,he,ae){ae===!0?i.vertexAttribIPointer(A,O,B,re,he):i.vertexAttribPointer(A,O,B,ee,re,he)}function y(A,O,B,ee){v();let re=ee.attributes,he=B.getAttributes(),ae=O.defaultAttributeValues;for(let le in he){let te=he[le];if(te.location>=0){let ye=re[le];if(ye===void 0&&(le==="instanceMatrix"&&A.instanceMatrix&&(ye=A.instanceMatrix),le==="instanceColor"&&A.instanceColor&&(ye=A.instanceColor)),ye!==void 0){let Re=ye.normalized,Z=ye.itemSize,we=e.get(ye);if(we===void 0)continue;let Le=we.buffer,Ge=we.type,ge=we.bytesPerElement,ce=Ge===i.INT||Ge===i.UNSIGNED_INT||ye.gpuType===rl;if(ye.isInterleavedBufferAttribute){let fe=ye.data,Ee=fe.stride,Ne=ye.offset;if(fe.isInstancedInterleavedBuffer){for(let Ce=0;Ce<te.locationSize;Ce++)f(te.location+Ce,fe.meshPerAttribute);A.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<te.locationSize;Ce++)m(te.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let Ce=0;Ce<te.locationSize;Ce++)_(te.location+Ce,Z/te.locationSize,Ge,Re,Ee*ge,(Ne+Z/te.locationSize*Ce)*ge,ce)}else{if(ye.isInstancedBufferAttribute){for(let fe=0;fe<te.locationSize;fe++)f(te.location+fe,ye.meshPerAttribute);A.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let fe=0;fe<te.locationSize;fe++)m(te.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let fe=0;fe<te.locationSize;fe++)_(te.location+fe,Z/te.locationSize,Ge,Re,Z*ge,Z/te.locationSize*fe*ge,ce)}}else if(ae!==void 0){let Re=ae[le];if(Re!==void 0)switch(Re.length){case 2:i.vertexAttrib2fv(te.location,Re);break;case 3:i.vertexAttrib3fv(te.location,Re);break;case 4:i.vertexAttrib4fv(te.location,Re);break;default:i.vertexAttrib1fv(te.location,Re)}}}}g()}function C(){P();for(let A in n){let O=n[A];for(let B in O){let ee=O[B];for(let re in ee)h(ee[re].object),delete ee[re];delete O[B]}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let O=n[A.id];for(let B in O){let ee=O[B];for(let re in ee)h(ee[re].object),delete ee[re];delete O[B]}delete n[A.id]}function E(A){for(let O in n){let B=n[O];if(B[A.id]===void 0)continue;let ee=B[A.id];for(let re in ee)h(ee[re].object),delete ee[re];delete B[A.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function Xg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*d[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==si&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ri&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:C,maxSamples:w}}function Yg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Gn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let g=r?0:n,_=g*4,y=f.clippingState||null;l.value=y,y=h(x,d,_,p);for(let C=0;C!==_;++C)y[C]=t[C];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let f=p+v*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,y=p;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(g,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Zg(i){let e=new WeakMap;function t(o,a){return a===vr?o.mapping=ws:a===il&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vr||a===il)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ca(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Er=4,df=[.125,.215,.35,.446,.526,.582],Ps=20,uh=new Io,pf=new Qe,fh=null,dh=0,ph=0,mh=!1,Is=(1+Math.sqrt(5))/2,Tr=1/Is,mf=[new G(-Is,Tr,0),new G(Is,Tr,0),new G(-Tr,0,Is),new G(Tr,0,Is),new G(0,Is,-Tr),new G(0,Is,Tr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Jg=new G,Rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Jg}=r;fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fh,dh,ph),this._renderer.xr.enabled=mh,e.scissorTest=!1,Hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Qi,format:Mn,colorSpace:vs,depthBuffer:!1},s=gf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$g(r)),this._blurMaterial=Kg(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,uh)}_sceneToCubeUV(e,t,n,s,r){let l=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(pf),u.toneMapping=Ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Xt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new tt(new qt,v),f=!1,g=e.background;g?g.isColor&&(v.color.copy(g),e.background=null,f=!0):(v.color.copy(pf),f=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let C=this._cubeSize;Hl(s,y*C,_>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ws||e.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Hl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,uh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mf[(s-r-1)%mf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ps-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);let f=[],g=0;for(let E=0;E<Ps;++E){let P=E/v,M=Math.exp(-P*P/2);f.push(M),E===0?g+=M:E<m&&(g+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/g;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;let y=this._sizeLods[s],C=3*y*(s>_-Er?s-_+Er:0),w=4*(this._cubeSize-y);Hl(t,C,w,3*y,2*y),l.setRenderTarget(t),l.render(u,uh)}};function $g(i){let e=[],t=[],n=[],s=i,r=i-Er+1+df.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Er?l=df[o-i+Er-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,f=1,g=new Float32Array(v*x*p),_=new Float32Array(m*x*p),y=new Float32Array(f*x*p);for(let w=0;w<p;w++){let E=w%3*2/3-1,P=w>2?0:-1,M=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];g.set(M,v*x*w),_.set(d,m*x*w);let A=[w,w,w,w,w,w];y.set(A,f*x*w)}let C=new St;C.setAttribute("position",new Ct(g,v)),C.setAttribute("uv",new Ct(_,m)),C.setAttribute("faceIndex",new Ct(y,f)),e.push(C),s>Er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gf(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kg(i,e,t){let n=new Float32Array(Ps),s=new G(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function xf(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function _f(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function jg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===vr||l===il,h=l===ws||l===Ts;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Rr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Rr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function e1(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let g=p.array;v=p.version;for(let _=0,y=g.length;_<y;_+=3){let C=g[_+0],w=g[_+1],E=g[_+2];d.push(C,w,w,E,E,C)}}else if(x!==void 0){let g=x.array;v=x.version;for(let _=0,y=g.length/3-1;_<y;_+=3){let C=_+0,w=_+1,E=_+2;d.push(C,w,w,E,E,C)}}else return;let m=new(rh(d)?lo:ao)(d,1);m.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function t1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,d*o,x),t.update(p,n,x))}function h(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];t.update(m,n,1)}function u(d,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,x);let f=0;for(let g=0;g<x;g++)f+=p[g]*v[g];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function i1(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;p===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*C*4*u),E=new so(w,y,C,u);E.type=ri,E.needsUpdate=!0;let P=_*4;for(let A=0;A<u;A++){let O=m[A],B=f[A],ee=g[A],re=y*C*4*A;for(let he=0;he<O.count;he++){let ae=he*P;p===!0&&(s.fromBufferAttribute(O,he),w[re+ae+0]=s.x,w[re+ae+1]=s.y,w[re+ae+2]=s.z,w[re+ae+3]=0),x===!0&&(s.fromBufferAttribute(B,he),w[re+ae+4]=s.x,w[re+ae+5]=s.y,w[re+ae+6]=s.z,w[re+ae+7]=0),v===!0&&(s.fromBufferAttribute(ee,he),w[re+ae+8]=s.x,w[re+ae+9]=s.y,w[re+ae+10]=s.z,w[re+ae+11]=ee.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Fe(y,C)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function s1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Of=new dn,yf=new po(1,1),Bf=new so,kf=new Aa,zf=new ho,vf=[],Mf=[],bf=new Float32Array(16),Sf=new Float32Array(9),wf=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=Mf[e];t===void 0&&(t=new Int32Array(e),Mf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function r1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function c1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),Zt(t,n)}}function h1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),Zt(t,n)}}function u1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;bf.set(n),i.uniformMatrix4fv(this.addr,!1,bf),Zt(t,n)}}function f1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function g1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function v1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yf.compareFunction=nh,r=yf):r=Of,t.setTexture2D(e||r,s)}function M1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kf,s)}function b1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zf,s)}function S1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bf,s)}function w1(i){switch(i){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}function T1(i,e){i.uniform1fv(this.addr,e)}function E1(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function A1(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function R1(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function C1(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I1(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function P1(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function D1(i,e){i.uniform1iv(this.addr,e)}function L1(i,e){i.uniform2iv(this.addr,e)}function U1(i,e){i.uniform3iv(this.addr,e)}function N1(i,e){i.uniform4iv(this.addr,e)}function F1(i,e){i.uniform1uiv(this.addr,e)}function O1(i,e){i.uniform2uiv(this.addr,e)}function B1(i,e){i.uniform3uiv(this.addr,e)}function k1(i,e){i.uniform4uiv(this.addr,e)}function z1(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Of,r[o])}function H1(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||kf,r[o])}function V1(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zf,r[o])}function G1(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bf,r[o])}function W1(i){switch(i){case 5126:return T1;case 35664:return E1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return D1;case 35667:case 35671:return L1;case 35668:case 35672:return U1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return G1}}var xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w1(t.type)}},_h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W1(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Tf(i,e){i.seq.push(e),i.map[e.id]=e}function X1(i,e,t){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tf(t,c===void 0?new xh(a,i,e):new _h(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new yh(a),Tf(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);X1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ef(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q1=37297,Y1=0;function Z1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Af=new nt;function J1(i){pt._getMatrix(Af,pt.workingColorSpace,i);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case to:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Z1(i.getShaderSource(e),a)}else return r}function $1(i,e){let t=J1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K1(i,e){let t;switch(e){case zu:t="Linear";break;case Hu:t="Reinhard";break;case Vu:t="Cineon";break;case nl:t="ACESFilmic";break;case Wu:t="AgX";break;case Xu:t="Neutral";break;case Gu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new G;function j1(){pt.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Bo(i){return i!==""}function Cf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function If(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(nx,sx)}var ix=new Map;function sx(i,e){let t=st[e];if(t===void 0){let n=ix.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vh(t)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(rx,ox)}function ox(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ax(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Za?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function lx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Ts:e="ENVMAP_TYPE_CUBE";break;case Do:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ts&&(e="ENVMAP_MODE_REFRACTION"),e}function hx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qc:e="ENVMAP_BLENDING_MULTIPLY";break;case Bu:e="ENVMAP_BLENDING_MIX";break;case ku:e="ENVMAP_BLENDING_ADD";break}return e}function ux(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ax(t),c=lx(t),h=cx(t),u=hx(t),d=ux(t),p=Q1(t),x=ex(r),v=s.createProgram(),m,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bo).join(`
`),f.length>0&&(f+=`
`)):(m=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),f=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?st.tonemapping_pars_fragment:"",t.toneMapping!==Ii?K1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,$1("linearToOutputTexel",t.outputColorSpace),j1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),o=vh(o),o=Cf(o,t),o=If(o,t),a=vh(a),a=Cf(a,t),a=If(a,t),o=Pf(o),a=Pf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=g+m+o,y=g+f+a,C=Ef(s,s.VERTEX_SHADER,_),w=Ef(s,s.FRAGMENT_SHADER,y);s.attachShader(v,C),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(O){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",ee=s.getShaderInfoLog(C)||"",re=s.getShaderInfoLog(w)||"",he=B.trim(),ae=ee.trim(),le=re.trim(),te=!0,ye=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,w);else{let Re=Rf(s,C,"vertex"),Z=Rf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+he+`
`+Re+`
`+Z)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(ae===""||le==="")&&(ye=!1);ye&&(O.diagnostics={runnable:te,programLog:he,vertexShader:{log:ae,prefix:m},fragmentShader:{log:le,prefix:f}})}s.deleteShader(C),s.deleteShader(w),P=new Ar(s,v),M=tx(s,v)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,q1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=w,this}var dx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bh(e),t.set(e,n)),n}},bh=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function px(i,e,t,n,s,r,o){let a=new ar,l=new Mh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,A,O,B,ee){let re=B.fog,he=ee.geometry,ae=M.isMeshStandardMaterial?B.environment:null,le=(M.isMeshStandardMaterial?t:e).get(M.envMap||ae),te=le&&le.mapping===Do?le.image.height:null,ye=x[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let Re=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Z=Re!==void 0?Re.length:0,we=0;he.morphAttributes.position!==void 0&&(we=1),he.morphAttributes.normal!==void 0&&(we=2),he.morphAttributes.color!==void 0&&(we=3);let Le,Ge,ge,ce;if(ye){let Ye=pi[ye];Le=Ye.vertexShader,Ge=Ye.fragmentShader}else Le=M.vertexShader,Ge=M.fragmentShader,l.update(M),ge=l.getVertexShaderID(M),ce=l.getFragmentShaderID(M);let fe=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ne=ee.isInstancedMesh===!0,Ce=ee.isBatchedMesh===!0,qe=!!M.map,We=!!M.matcap,I=!!le,Y=!!M.aoMap,ne=!!M.lightMap,z=!!M.bumpMap,H=!!M.normalMap,oe=!!M.displacementMap,J=!!M.emissiveMap,pe=!!M.metalnessMap,Te=!!M.roughnessMap,Me=M.anisotropy>0,T=M.clearcoat>0,S=M.dispersion>0,$=M.iridescence>0,ue=M.sheen>0,Se=M.transmission>0,_e=Me&&!!M.anisotropyMap,He=T&&!!M.clearcoatMap,Ie=T&&!!M.clearcoatNormalMap,Ve=T&&!!M.clearcoatRoughnessMap,N=$&&!!M.iridescenceMap,F=$&&!!M.iridescenceThicknessMap,k=ue&&!!M.sheenColorMap,V=ue&&!!M.sheenRoughnessMap,X=!!M.specularMap,q=!!M.specularColorMap,R=!!M.specularIntensityMap,b=Se&&!!M.transmissionMap,U=Se&&!!M.thicknessMap,W=!!M.gradientMap,j=!!M.alphaMap,Q=M.alphaTest>0,ie=!!M.alphaHash,Ae=!!M.extensions,Ue=Ii;M.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let Xe={shaderID:ye,shaderType:M.type,shaderName:M.name,vertexShader:Le,fragmentShader:Ge,defines:M.defines,customVertexShaderID:ge,customFragmentShaderID:ce,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&ee._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&ee.instanceColor!==null,instancingMorph:Ne&&ee.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:vs,alphaToCoverage:!!M.alphaToCoverage,map:qe,matcap:We,envMap:I,envMapMode:I&&le.mapping,envMapCubeUVHeight:te,aoMap:Y,lightMap:ne,bumpMap:z,normalMap:H,displacementMap:d&&oe,emissiveMap:J,normalMapObjectSpace:H&&M.normalMapType===Ju,normalMapTangentSpace:H&&M.normalMapType===th,metalnessMap:pe,roughnessMap:Te,anisotropy:Me,anisotropyMap:_e,clearcoat:T,clearcoatMap:He,clearcoatNormalMap:Ie,clearcoatRoughnessMap:Ve,dispersion:S,iridescence:$,iridescenceMap:N,iridescenceThicknessMap:F,sheen:ue,sheenColorMap:k,sheenRoughnessMap:V,specularMap:X,specularColorMap:q,specularIntensityMap:R,transmission:Se,transmissionMap:b,thicknessMap:U,gradientMap:W,opaque:M.transparent===!1&&M.blending===_s&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:Q,alphaHash:ie,combine:M.combine,mapUv:qe&&v(M.map.channel),aoMapUv:Y&&v(M.aoMap.channel),lightMapUv:ne&&v(M.lightMap.channel),bumpMapUv:z&&v(M.bumpMap.channel),normalMapUv:H&&v(M.normalMap.channel),displacementMapUv:oe&&v(M.displacementMap.channel),emissiveMapUv:J&&v(M.emissiveMap.channel),metalnessMapUv:pe&&v(M.metalnessMap.channel),roughnessMapUv:Te&&v(M.roughnessMap.channel),anisotropyMapUv:_e&&v(M.anisotropyMap.channel),clearcoatMapUv:He&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:F&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:k&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:V&&v(M.sheenRoughnessMap.channel),specularMapUv:X&&v(M.specularMap.channel),specularColorMapUv:q&&v(M.specularColorMap.channel),specularIntensityMapUv:R&&v(M.specularIntensityMap.channel),transmissionMapUv:b&&v(M.transmissionMap.channel),thicknessMapUv:U&&v(M.thicknessMap.channel),alphaMapUv:j&&v(M.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(H||Me),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!he.attributes.uv&&(qe||j),fog:!!re,useFog:M.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:ee.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:we,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:qe&&M.map.isVideoTexture===!0&&pt.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:J&&M.emissiveMap.isVideoTexture===!0&&pt.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function f(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)A.push(O),A.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(g(A,M),_(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function g(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function _(M,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let A=x[M.type],O;if(A){let B=pi[A];O=af.clone(B.uniforms)}else O=M.uniforms;return O}function C(M,A){let O;for(let B=0,ee=h.length;B<ee;B++){let re=h[B];if(re.cacheKey===A){O=re,++O.usedTimes;break}}return O===void 0&&(O=new fx(i,A,M,r),h.push(O)),O}function w(M){if(--M.usedTimes===0){let A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:P}}function mx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,x,v,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function a(u,d,p,x,v,m){let f=o(u,d,p,x,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,x,v,m){let f=o(u,d,p,x,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||gx),n.length>1&&n.sort(d||Lf),s.length>1&&s.sort(d||Lf)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function xx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Uf,i.set(n,[o])):s>=r.length?(o=new Uf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Qe};break;case"SpotLight":t={position:new G,direction:new G,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vx=0;function Mx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bx(i){let e=new _x,t=yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new ht,o=new ht;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,x=0,v=0,m=0,f=0,g=0,_=0,y=0,C=0,w=0,E=0;c.sort(Mx);for(let M=0,A=c.length;M<A;M++){let O=c[M],B=O.color,ee=O.intensity,re=O.distance,he=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=B.r*ee,u+=B.g*ee,d+=B.b*ee;else if(O.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(O.sh.coefficients[ae],ee);E++}else if(O.isDirectionalLight){let ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let le=O.shadow,te=t.get(O);te.shadowIntensity=le.intensity,te.shadowBias=le.bias,te.shadowNormalBias=le.normalBias,te.shadowRadius=le.radius,te.shadowMapSize=le.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=he,n.directionalShadowMatrix[p]=O.shadow.matrix,g++}n.directional[p]=ae,p++}else if(O.isSpotLight){let ae=e.get(O);ae.position.setFromMatrixPosition(O.matrixWorld),ae.color.copy(B).multiplyScalar(ee),ae.distance=re,ae.coneCos=Math.cos(O.angle),ae.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ae.decay=O.decay,n.spot[v]=ae;let le=O.shadow;if(O.map&&(n.spotLightMap[C]=O.map,C++,le.updateMatrices(O),O.castShadow&&w++),n.spotLightMatrix[v]=le.matrix,O.castShadow){let te=t.get(O);te.shadowIntensity=le.intensity,te.shadowBias=le.bias,te.shadowNormalBias=le.normalBias,te.shadowRadius=le.radius,te.shadowMapSize=le.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=he,y++}v++}else if(O.isRectAreaLight){let ae=e.get(O);ae.color.copy(B).multiplyScalar(ee),ae.halfWidth.set(O.width*.5,0,0),ae.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=ae,m++}else if(O.isPointLight){let ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),ae.distance=O.distance,ae.decay=O.decay,O.castShadow){let le=O.shadow,te=t.get(O);te.shadowIntensity=le.intensity,te.shadowBias=le.bias,te.shadowNormalBias=le.normalBias,te.shadowRadius=le.radius,te.shadowMapSize=le.mapSize,te.shadowCameraNear=le.camera.near,te.shadowCameraFar=le.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=he,n.pointShadowMatrix[x]=O.shadow.matrix,_++}n.point[x]=ae,x++}else if(O.isHemisphereLight){let ae=e.get(O);ae.skyColor.copy(O.color).multiplyScalar(ee),ae.groundColor.copy(O.groundColor).multiplyScalar(ee),n.hemi[f]=ae,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==x||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==g||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,P.directionalLength=p,P.pointLength=x,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=g,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=E,n.version=vx++)}function l(c,h){let u=0,d=0,p=0,x=0,v=0,m=h.matrixWorldInverse;for(let f=0,g=c.length;f<g;f++){let _=c[f];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Nf(i){let e=new bx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nf(i),e.set(s,[a])):r>=o.length?(a=new Nf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ex(i,e,t){let n=new ur,s=new Fe,r=new Fe,o=new _t,a=new Na({depthPacking:Zu}),l=new Fa,c={},h=t.maxTextureSize,u={[Ti]:en,[en]:Ti,[Kt]:Kt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:wx,fragmentShader:Tx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new St;x.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let f=this.type;this.render=function(w,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ci),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let ee=f!==di&&this.type===di,re=f===di&&this.type!==di;for(let he=0,ae=w.length;he<ae;he++){let le=w[he],te=le.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let ye=te.getFrameExtents();if(s.multiply(ye),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ye.x),s.x=r.x*ye.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ye.y),s.y=r.y*ye.y,te.mapSize.y=r.y)),te.map===null||ee===!0||re===!0){let Z=this.type!==di?{minFilter:yn,magFilter:yn}:{};te.map!==null&&te.map.dispose(),te.map=new fi(s.x,s.y,Z),te.map.texture.name=le.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let Re=te.getViewportCount();for(let Z=0;Z<Re;Z++){let we=te.getViewport(Z);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),B.viewport(o),te.updateMatrices(le,Z),n=te.getFrustum(),y(E,P,te.camera,le,this.type)}te.isPointLightShadow!==!0&&this.type===di&&g(te,P),te.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,A,O)};function g(w,E){let P=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,P,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,P,p,v,null)}function _(w,E,P,M){let A=null,O=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)A=O;else if(A=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let B=A.uuid,ee=E.uuid,re=c[B];re===void 0&&(re={},c[B]=re);let he=re[ee];he===void 0&&(he=A.clone(),re[ee]=he,E.addEventListener("dispose",C)),A=he}if(A.visible=E.visible,A.wireframe=E.wireframe,M===di?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:u[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,P.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=P}return A}function y(w,E,P,M,A){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let ee=e.update(w),re=w.material;if(Array.isArray(re)){let he=ee.groups;for(let ae=0,le=he.length;ae<le;ae++){let te=he[ae],ye=re[te.materialIndex];if(ye&&ye.visible){let Re=_(w,ye,M,A);w.onBeforeShadow(i,w,E,P,ee,Re,te),i.renderBufferDirect(P,null,ee,Re,w,te),w.onAfterShadow(i,w,E,P,ee,Re,te)}}}else if(re.visible){let he=_(w,re,M,A);w.onBeforeShadow(i,w,E,P,ee,he,null),i.renderBufferDirect(P,null,ee,he,w,null),w.onAfterShadow(i,w,E,P,ee,he,null)}}let B=w.children;for(let ee=0,re=B.length;ee<re;ee++)y(B[ee],E,P,M,A)}function C(w){w.target.removeEventListener("dispose",C);for(let P in c){let M=c[P],A=w.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}var Ax={[Ja]:$a,[Ka]:el,[ja]:tl,[ys]:Qa,[$a]:Ja,[el]:Ka,[tl]:ja,[Qa]:ys};function Rx(i,e){function t(){let b=!1,U=new _t,W=null,j=new _t(0,0,0,0);return{setMask:function(Q){W!==Q&&!b&&(i.colorMask(Q,Q,Q,Q),W=Q)},setLocked:function(Q){b=Q},setClear:function(Q,ie,Ae,Ue,Xe){Xe===!0&&(Q*=Ue,ie*=Ue,Ae*=Ue),U.set(Q,ie,Ae,Ue),j.equals(U)===!1&&(i.clearColor(Q,ie,Ae,Ue),j.copy(U))},reset:function(){b=!1,W=null,j.set(-1,0,0,0)}}}function n(){let b=!1,U=!1,W=null,j=null,Q=null;return{setReversed:function(ie){if(U!==ie){let Ae=e.get("EXT_clip_control");ie?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),U=ie;let Ue=Q;Q=null,this.setClear(Ue)}},getReversed:function(){return U},setTest:function(ie){ie?fe(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ie){W!==ie&&!b&&(i.depthMask(ie),W=ie)},setFunc:function(ie){if(U&&(ie=Ax[ie]),j!==ie){switch(ie){case Ja:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ie}},setLocked:function(ie){b=ie},setClear:function(ie){Q!==ie&&(U&&(ie=1-ie),i.clearDepth(ie),Q=ie)},reset:function(){b=!1,W=null,j=null,Q=null,U=!1}}}function s(){let b=!1,U=null,W=null,j=null,Q=null,ie=null,Ae=null,Ue=null,Xe=null;return{setTest:function(Ye){b||(Ye?fe(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Ye){U!==Ye&&!b&&(i.stencilMask(Ye),U=Ye)},setFunc:function(Ye,rt,dt){(W!==Ye||j!==rt||Q!==dt)&&(i.stencilFunc(Ye,rt,dt),W=Ye,j=rt,Q=dt)},setOp:function(Ye,rt,dt){(ie!==Ye||Ae!==rt||Ue!==dt)&&(i.stencilOp(Ye,rt,dt),ie=Ye,Ae=rt,Ue=dt)},setLocked:function(Ye){b=Ye},setClear:function(Ye){Xe!==Ye&&(i.clearStencil(Ye),Xe=Ye)},reset:function(){b=!1,U=null,W=null,j=null,Q=null,ie=null,Ae=null,Ue=null,Xe=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,v=!1,m=null,f=null,g=null,_=null,y=null,C=null,w=null,E=new Qe(0,0,0),P=0,M=!1,A=null,O=null,B=null,ee=null,re=null,he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,le=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(te)[1]),ae=le>=1):te.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ae=le>=2);let ye=null,Re={},Z=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Le=new _t().fromArray(Z),Ge=new _t().fromArray(we);function ge(b,U,W,j){let Q=new Uint8Array(4),ie=i.createTexture();i.bindTexture(b,ie),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<W;Ae++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(U+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return ie}let ce={};ce[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(ys),z(!1),H(Hc),fe(i.CULL_FACE),Y(Ci);function fe(b){h[b]!==!0&&(i.enable(b),h[b]=!0)}function Ee(b){h[b]!==!1&&(i.disable(b),h[b]=!1)}function Ne(b,U){return u[b]!==U?(i.bindFramebuffer(b,U),u[b]=U,b===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=U),b===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=U),!0):!1}function Ce(b,U){let W=p,j=!1;if(b){W=d.get(U),W===void 0&&(W=[],d.set(U,W));let Q=b.textures;if(W.length!==Q.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Ae=Q.length;ie<Ae;ie++)W[ie]=i.COLOR_ATTACHMENT0+ie;W.length=Q.length,j=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,j=!0);j&&i.drawBuffers(W)}function qe(b){return x!==b?(i.useProgram(b),x=b,!0):!1}let We={[Gi]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};We[Su]=i.MIN,We[wu]=i.MAX;let I={[Tu]:i.ZERO,[Eu]:i.ONE,[Au]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(b,U,W,j,Q,ie,Ae,Ue,Xe,Ye){if(b===Ci){v===!0&&(Ee(i.BLEND),v=!1);return}if(v===!1&&(fe(i.BLEND),v=!0),b!==vu){if(b!==m||Ye!==M){if((f!==Gi||y!==Gi)&&(i.blendEquation(i.FUNC_ADD),f=Gi,y=Gi),Ye)switch(b){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}g=null,_=null,C=null,w=null,E.set(0,0,0),P=0,m=b,M=Ye}return}Q=Q||U,ie=ie||W,Ae=Ae||j,(U!==f||Q!==y)&&(i.blendEquationSeparate(We[U],We[Q]),f=U,y=Q),(W!==g||j!==_||ie!==C||Ae!==w)&&(i.blendFuncSeparate(I[W],I[j],I[ie],I[Ae]),g=W,_=j,C=ie,w=Ae),(Ue.equals(E)===!1||Xe!==P)&&(i.blendColor(Ue.r,Ue.g,Ue.b,Xe),E.copy(Ue),P=Xe),m=b,M=!1}function ne(b,U){b.side===Kt?Ee(i.CULL_FACE):fe(i.CULL_FACE);let W=b.side===en;U&&(W=!W),z(W),b.blending===_s&&b.transparent===!1?Y(Ci):Y(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),r.setMask(b.colorWrite);let j=b.stencilWrite;a.setTest(j),j&&(a.setMask(b.stencilWriteMask),a.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),a.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),J(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(b){A!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),A=b)}function H(b){b!==_u?(fe(i.CULL_FACE),b!==O&&(b===Hc?i.cullFace(i.BACK):b===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),O=b}function oe(b){b!==B&&(ae&&i.lineWidth(b),B=b)}function J(b,U,W){b?(fe(i.POLYGON_OFFSET_FILL),(ee!==U||re!==W)&&(i.polygonOffset(U,W),ee=U,re=W)):Ee(i.POLYGON_OFFSET_FILL)}function pe(b){b?fe(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Te(b){b===void 0&&(b=i.TEXTURE0+he-1),ye!==b&&(i.activeTexture(b),ye=b)}function Me(b,U,W){W===void 0&&(ye===null?W=i.TEXTURE0+he-1:W=ye);let j=Re[W];j===void 0&&(j={type:void 0,texture:void 0},Re[W]=j),(j.type!==b||j.texture!==U)&&(ye!==W&&(i.activeTexture(W),ye=W),i.bindTexture(b,U||ce[b]),j.type=b,j.texture=U)}function T(){let b=Re[ye];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ue(){try{i.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Se(){try{i.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function _e(){try{i.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ie(){try{i.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ve(){try{i.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function N(){try{i.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function F(){try{i.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function k(b){Le.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),Le.copy(b))}function V(b){Ge.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),Ge.copy(b))}function X(b,U){let W=c.get(U);W===void 0&&(W=new WeakMap,c.set(U,W));let j=W.get(b);j===void 0&&(j=i.getUniformBlockIndex(U,b.name),W.set(b,j))}function q(b,U){let j=c.get(U).get(b);l.get(U)!==j&&(i.uniformBlockBinding(U,j,b.__bindingPointIndex),l.set(U,j))}function R(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ye=null,Re={},u={},d=new WeakMap,p=[],x=null,v=!1,m=null,f=null,g=null,_=null,y=null,C=null,w=null,E=new Qe(0,0,0),P=0,M=!1,A=null,O=null,B=null,ee=null,re=null,Le.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Ee,bindFramebuffer:Ne,drawBuffers:Ce,useProgram:qe,setBlending:Y,setMaterial:ne,setFlipSided:z,setCullFace:H,setLineWidth:oe,setPolygonOffset:J,setScissorTest:pe,activeTexture:Te,bindTexture:Me,unbindTexture:T,compressedTexImage2D:S,compressedTexImage3D:$,texImage2D:N,texImage3D:F,updateUBOMapping:X,uniformBlockBinding:q,texStorage2D:Ie,texStorage3D:Ve,texSubImage2D:ue,texSubImage3D:Se,compressedTexSubImage2D:_e,compressedTexSubImage3D:He,scissor:k,viewport:V,reset:R}}function Cx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,S){return p?new OffscreenCanvas(T,S):io("canvas")}function v(T,S,$){let ue=1,Se=Me(T);if((Se.width>$||Se.height>$)&&(ue=$/Math.max(Se.width,Se.height)),ue<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let _e=Math.floor(ue*Se.width),He=Math.floor(ue*Se.height);u===void 0&&(u=x(_e,He));let Ie=S?x(_e,He):u;return Ie.width=_e,Ie.height=He,Ie.getContext("2d").drawImage(T,0,0,_e,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+_e+"x"+He+")."),Ie}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function g(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,S,$,ue,Se=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _e=S;if(S===i.RED&&($===i.FLOAT&&(_e=i.R32F),$===i.HALF_FLOAT&&(_e=i.R16F),$===i.UNSIGNED_BYTE&&(_e=i.R8)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(_e=i.R8UI),$===i.UNSIGNED_SHORT&&(_e=i.R16UI),$===i.UNSIGNED_INT&&(_e=i.R32UI),$===i.BYTE&&(_e=i.R8I),$===i.SHORT&&(_e=i.R16I),$===i.INT&&(_e=i.R32I)),S===i.RG&&($===i.FLOAT&&(_e=i.RG32F),$===i.HALF_FLOAT&&(_e=i.RG16F),$===i.UNSIGNED_BYTE&&(_e=i.RG8)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(_e=i.RG8UI),$===i.UNSIGNED_SHORT&&(_e=i.RG16UI),$===i.UNSIGNED_INT&&(_e=i.RG32UI),$===i.BYTE&&(_e=i.RG8I),$===i.SHORT&&(_e=i.RG16I),$===i.INT&&(_e=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(_e=i.RGB8UI),$===i.UNSIGNED_SHORT&&(_e=i.RGB16UI),$===i.UNSIGNED_INT&&(_e=i.RGB32UI),$===i.BYTE&&(_e=i.RGB8I),$===i.SHORT&&(_e=i.RGB16I),$===i.INT&&(_e=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(_e=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(_e=i.RGBA16UI),$===i.UNSIGNED_INT&&(_e=i.RGBA32UI),$===i.BYTE&&(_e=i.RGBA8I),$===i.SHORT&&(_e=i.RGBA16I),$===i.INT&&(_e=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(_e=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(_e=i.R11F_G11F_B10F)),S===i.RGBA){let He=Se?to:pt.getTransfer(ue);$===i.FLOAT&&(_e=i.RGBA32F),$===i.HALF_FLOAT&&(_e=i.RGBA16F),$===i.UNSIGNED_BYTE&&(_e=He===yt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(_e=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(_e=i.RGB5_A1)}return(_e===i.R16F||_e===i.R32F||_e===i.RG16F||_e===i.RG32F||_e===i.RGBA16F||_e===i.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function y(T,S){let $;return T?S===null||S===ji||S===br?$=i.DEPTH24_STENCIL8:S===ri?$=i.DEPTH32F_STENCIL8:S===Mr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ji||S===br?$=i.DEPTH_COMPONENT24:S===ri?$=i.DEPTH_COMPONENT32F:S===Mr&&($=i.DEPTH_COMPONENT16),$}function C(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==yn&&T.minFilter!==ti?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){let S=T.target;S.removeEventListener("dispose",w),P(S),S.isVideoTexture&&h.delete(S)}function E(T){let S=T.target;S.removeEventListener("dispose",E),A(S)}function P(T){let S=n.get(T);if(S.__webglInit===void 0)return;let $=T.source,ue=d.get($);if(ue){let Se=ue[S.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&M(T),Object.keys(ue).length===0&&d.delete($)}n.remove(T)}function M(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let $=T.source,ue=d.get($);delete ue[S.__cacheKey],o.memory.textures--}function A(T){let S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(S.__webglFramebuffer[ue]))for(let Se=0;Se<S.__webglFramebuffer[ue].length;Se++)i.deleteFramebuffer(S.__webglFramebuffer[ue][Se]);else i.deleteFramebuffer(S.__webglFramebuffer[ue]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ue])}else{if(Array.isArray(S.__webglFramebuffer))for(let ue=0;ue<S.__webglFramebuffer.length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[ue]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ue=0;ue<S.__webglColorRenderbuffer.length;ue++)S.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ue]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=T.textures;for(let ue=0,Se=$.length;ue<Se;ue++){let _e=n.get($[ue]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove($[ue])}n.remove(T)}let O=0;function B(){O=0}function ee(){let T=O;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),O+=1,T}function re(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function he(T,S){let $=n.get(T);if(T.isVideoTexture&&pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&$.__version!==T.version){let ue=T.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce($,T,S);return}}else T.isExternalTexture&&($.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function ae(T,S){let $=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){ce($,T,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function le(T,S){let $=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){ce($,T,S);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function te(T,S){let $=n.get(T);if(T.version>0&&$.__version!==T.version){fe($,T,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let ye={[Wi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Re={[yn]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[sl]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},Z={[$u]:i.NEVER,[nf]:i.ALWAYS,[Ku]:i.LESS,[nh]:i.LEQUAL,[ju]:i.EQUAL,[tf]:i.GEQUAL,[Qu]:i.GREATER,[ef]:i.NOTEQUAL};function we(T,S){if(S.type===ri&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ti||S.magFilter===sl||S.magFilter===Lo||S.magFilter===Ki||S.minFilter===ti||S.minFilter===sl||S.minFilter===Lo||S.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ye[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ye[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ye[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Re[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Re[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==Lo&&S.minFilter!==Ki||S.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Le(T,S){let $=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",w));let ue=S.source,Se=d.get(ue);Se===void 0&&(Se={},d.set(ue,Se));let _e=re(S);if(_e!==T.__cacheKey){Se[_e]===void 0&&(Se[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Se[_e].usedTimes++;let He=Se[T.__cacheKey];He!==void 0&&(Se[T.__cacheKey].usedTimes--,He.usedTimes===0&&M(S)),T.__cacheKey=_e,T.__webglTexture=Se[_e].texture}return $}function Ge(T,S,$){return Math.floor(Math.floor(T/$)/S)}function ge(T,S,$,ue){let _e=T.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,ue,S.data);else{_e.sort((F,k)=>F.start-k.start);let He=0;for(let F=1;F<_e.length;F++){let k=_e[He],V=_e[F],X=k.start+k.count,q=Ge(V.start,S.width,4),R=Ge(k.start,S.width,4);V.start<=X+1&&q===R&&Ge(V.start+V.count-1,S.width,4)===q?k.count=Math.max(k.count,V.start+V.count-k.start):(++He,_e[He]=V)}_e.length=He+1;let Ie=i.getParameter(i.UNPACK_ROW_LENGTH),Ve=i.getParameter(i.UNPACK_SKIP_PIXELS),N=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let F=0,k=_e.length;F<k;F++){let V=_e[F],X=Math.floor(V.start/4),q=Math.ceil(V.count/4),R=X%S.width,b=Math.floor(X/S.width),U=q,W=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,R),i.pixelStorei(i.UNPACK_SKIP_ROWS,b),t.texSubImage2D(i.TEXTURE_2D,0,R,b,U,W,$,ue,S.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,N)}}function ce(T,S,$){let ue=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=i.TEXTURE_3D);let Se=Le(T,S),_e=S.source;t.bindTexture(ue,T.__webglTexture,i.TEXTURE0+$);let He=n.get(_e);if(_e.version!==He.__version||Se===!0){t.activeTexture(i.TEXTURE0+$);let Ie=pt.getPrimaries(pt.workingColorSpace),Ve=S.colorSpace===Pi?null:pt.getPrimaries(S.colorSpace),N=S.colorSpace===Pi||Ie===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let F=v(S.image,!1,s.maxTextureSize);F=Te(S,F);let k=r.convert(S.format,S.colorSpace),V=r.convert(S.type),X=_(S.internalFormat,k,V,S.colorSpace,S.isVideoTexture);we(ue,S);let q,R=S.mipmaps,b=S.isVideoTexture!==!0,U=He.__version===void 0||Se===!0,W=_e.dataReady,j=C(S,F);if(S.isDepthTexture)X=y(S.format===Sr,S.type),U&&(b?t.texStorage2D(i.TEXTURE_2D,1,X,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,X,F.width,F.height,0,k,V,null));else if(S.isDataTexture)if(R.length>0){b&&U&&t.texStorage2D(i.TEXTURE_2D,j,X,R[0].width,R[0].height);for(let Q=0,ie=R.length;Q<ie;Q++)q=R[Q],b?W&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,q.width,q.height,k,V,q.data):t.texImage2D(i.TEXTURE_2D,Q,X,q.width,q.height,0,k,V,q.data);S.generateMipmaps=!1}else b?(U&&t.texStorage2D(i.TEXTURE_2D,j,X,F.width,F.height),W&&ge(S,F,k,V)):t.texImage2D(i.TEXTURE_2D,0,X,F.width,F.height,0,k,V,F.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){b&&U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,X,R[0].width,R[0].height,F.depth);for(let Q=0,ie=R.length;Q<ie;Q++)if(q=R[Q],S.format!==Mn)if(k!==null)if(b){if(W)if(S.layerUpdates.size>0){let Ae=hh(q.width,q.height,S.format,S.type);for(let Ue of S.layerUpdates){let Xe=q.data.subarray(Ue*Ae/q.data.BYTES_PER_ELEMENT,(Ue+1)*Ae/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Ue,q.width,q.height,1,k,Xe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,q.width,q.height,F.depth,k,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,X,q.width,q.height,F.depth,0,q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,q.width,q.height,F.depth,k,V,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,X,q.width,q.height,F.depth,0,k,V,q.data)}else{b&&U&&t.texStorage2D(i.TEXTURE_2D,j,X,R[0].width,R[0].height);for(let Q=0,ie=R.length;Q<ie;Q++)q=R[Q],S.format!==Mn?k!==null?b?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,q.width,q.height,k,q.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,X,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?W&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,q.width,q.height,k,V,q.data):t.texImage2D(i.TEXTURE_2D,Q,X,q.width,q.height,0,k,V,q.data)}else if(S.isDataArrayTexture)if(b){if(U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,X,F.width,F.height,F.depth),W)if(S.layerUpdates.size>0){let Q=hh(F.width,F.height,S.format,S.type);for(let ie of S.layerUpdates){let Ae=F.data.subarray(ie*Q/F.data.BYTES_PER_ELEMENT,(ie+1)*Q/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,F.width,F.height,1,k,V,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,k,V,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,F.width,F.height,F.depth,0,k,V,F.data);else if(S.isData3DTexture)b?(U&&t.texStorage3D(i.TEXTURE_3D,j,X,F.width,F.height,F.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,k,V,F.data)):t.texImage3D(i.TEXTURE_3D,0,X,F.width,F.height,F.depth,0,k,V,F.data);else if(S.isFramebufferTexture){if(U)if(b)t.texStorage2D(i.TEXTURE_2D,j,X,F.width,F.height);else{let Q=F.width,ie=F.height;for(let Ae=0;Ae<j;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,X,Q,ie,0,k,V,null),Q>>=1,ie>>=1}}else if(R.length>0){if(b&&U){let Q=Me(R[0]);t.texStorage2D(i.TEXTURE_2D,j,X,Q.width,Q.height)}for(let Q=0,ie=R.length;Q<ie;Q++)q=R[Q],b?W&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,k,V,q):t.texImage2D(i.TEXTURE_2D,Q,X,k,V,q);S.generateMipmaps=!1}else if(b){if(U){let Q=Me(F);t.texStorage2D(i.TEXTURE_2D,j,X,Q.width,Q.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,k,V,F)}else t.texImage2D(i.TEXTURE_2D,0,X,k,V,F);m(S)&&f(ue),He.__version=_e.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function fe(T,S,$){if(S.image.length!==6)return;let ue=Le(T,S),Se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+$);let _e=n.get(Se);if(Se.version!==_e.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);let He=pt.getPrimaries(pt.workingColorSpace),Ie=S.colorSpace===Pi?null:pt.getPrimaries(S.colorSpace),Ve=S.colorSpace===Pi||He===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let N=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,k=[];for(let ie=0;ie<6;ie++)!N&&!F?k[ie]=v(S.image[ie],!0,s.maxCubemapSize):k[ie]=F?S.image[ie].image:S.image[ie],k[ie]=Te(S,k[ie]);let V=k[0],X=r.convert(S.format,S.colorSpace),q=r.convert(S.type),R=_(S.internalFormat,X,q,S.colorSpace),b=S.isVideoTexture!==!0,U=_e.__version===void 0||ue===!0,W=Se.dataReady,j=C(S,V);we(i.TEXTURE_CUBE_MAP,S);let Q;if(N){b&&U&&t.texStorage2D(i.TEXTURE_CUBE_MAP,j,R,V.width,V.height);for(let ie=0;ie<6;ie++){Q=k[ie].mipmaps;for(let Ae=0;Ae<Q.length;Ae++){let Ue=Q[Ae];S.format!==Mn?X!==null?b?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,0,0,Ue.width,Ue.height,X,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,R,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,0,0,Ue.width,Ue.height,X,q,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,R,Ue.width,Ue.height,0,X,q,Ue.data)}}}else{if(Q=S.mipmaps,b&&U){Q.length>0&&j++;let ie=Me(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,j,R,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(F){b?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,k[ie].width,k[ie].height,X,q,k[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,R,k[ie].width,k[ie].height,0,X,q,k[ie].data);for(let Ae=0;Ae<Q.length;Ae++){let Xe=Q[Ae].image[ie].image;b?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,0,0,Xe.width,Xe.height,X,q,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,R,Xe.width,Xe.height,0,X,q,Xe.data)}}else{b?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,X,q,k[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,R,X,q,k[ie]);for(let Ae=0;Ae<Q.length;Ae++){let Ue=Q[Ae];b?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,0,0,X,q,Ue.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,R,X,q,Ue.image[ie])}}}m(S)&&f(i.TEXTURE_CUBE_MAP),_e.__version=Se.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Ee(T,S,$,ue,Se,_e){let He=r.convert($.format,$.colorSpace),Ie=r.convert($.type),Ve=_($.internalFormat,He,Ie,$.colorSpace),N=n.get(S),F=n.get($);if(F.__renderTarget=S,!N.__hasExternalTextures){let k=Math.max(1,S.width>>_e),V=Math.max(1,S.height>>_e);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,_e,Ve,k,V,S.depth,0,He,Ie,null):t.texImage2D(Se,_e,Ve,k,V,0,He,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),J(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,Se,F.__webglTexture,0,oe(S)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,Se,F.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(T,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let ue=S.depthTexture,Se=ue&&ue.isDepthTexture?ue.type:null,_e=y(S.stencilBuffer,Se),He=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=oe(S);J(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,_e,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,T)}else{let ue=S.textures;for(let Se=0;Se<ue.length;Se++){let _e=ue[Se],He=r.convert(_e.format,_e.colorSpace),Ie=r.convert(_e.type),Ve=_(_e.internalFormat,He,Ie,_e.colorSpace),N=oe(S);$&&J(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,N,Ve,S.width,S.height):J(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,Ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ue=n.get(S.depthTexture);ue.__renderTarget=S,(!ue.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),he(S.depthTexture,0);let Se=ue.__webglTexture,_e=oe(S);if(S.depthTexture.format===ir)J(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0);else if(S.depthTexture.format===Sr)J(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function qe(T){let S=n.get(T),$=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let ue=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let Se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",Se)};ue.addEventListener("dispose",Se),S.__depthDisposeCallback=Se}S.__boundDepthTexture=ue}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ue=T.texture.mipmaps;ue&&ue.length>0?Ce(S.__webglFramebuffer[0],T):Ce(S.__webglFramebuffer,T)}else if($){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=i.createRenderbuffer(),Ne(S.__webglDepthbuffer[ue],T,!1);else{let Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,_e)}}else{let ue=T.texture.mipmaps;if(ue&&ue.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ne(S.__webglDepthbuffer,T,!1);else{let Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,_e)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(T,S,$){let ue=n.get(T);S!==void 0&&Ee(ue.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&qe(T)}function I(T){let S=T.texture,$=n.get(T),ue=n.get(S);T.addEventListener("dispose",E);let Se=T.textures,_e=T.isWebGLCubeRenderTarget===!0,He=Se.length>1;if(He||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=S.version,o.memory.textures++),_e){$.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[Ie]=[];for(let Ve=0;Ve<S.mipmaps.length;Ve++)$.__webglFramebuffer[Ie][Ve]=i.createFramebuffer()}else $.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ie=0;Ie<S.mipmaps.length;Ie++)$.__webglFramebuffer[Ie]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(He)for(let Ie=0,Ve=Se.length;Ie<Ve;Ie++){let N=n.get(Se[Ie]);N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&J(T)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ie=0;Ie<Se.length;Ie++){let Ve=Se[Ie];$.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Ie]);let N=r.convert(Ve.format,Ve.colorSpace),F=r.convert(Ve.type),k=_(Ve.internalFormat,N,F,Ve.colorSpace,T.isXRRenderTarget===!0),V=oe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,k,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,$.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne($.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),we(i.TEXTURE_CUBE_MAP,S);for(let Ie=0;Ie<6;Ie++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ve=0;Ve<S.mipmaps.length;Ve++)Ee($.__webglFramebuffer[Ie][Ve],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ve);else Ee($.__webglFramebuffer[Ie],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);m(S)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ie=0,Ve=Se.length;Ie<Ve;Ie++){let N=Se[Ie],F=n.get(N),k=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(k=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,F.__webglTexture),we(k,N),Ee($.__webglFramebuffer,T,N,i.COLOR_ATTACHMENT0+Ie,k,0),m(N)&&f(k)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ie=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,ue.__webglTexture),we(Ie,S),S.mipmaps&&S.mipmaps.length>0)for(let Ve=0;Ve<S.mipmaps.length;Ve++)Ee($.__webglFramebuffer[Ve],T,S,i.COLOR_ATTACHMENT0,Ie,Ve);else Ee($.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,Ie,0);m(S)&&f(Ie),t.unbindTexture()}T.depthBuffer&&qe(T)}function Y(T){let S=T.textures;for(let $=0,ue=S.length;$<ue;$++){let Se=S[$];if(m(Se)){let _e=g(T),He=n.get(Se).__webglTexture;t.bindTexture(_e,He),f(_e),t.unbindTexture()}}}let ne=[],z=[];function H(T){if(T.samples>0){if(J(T)===!1){let S=T.textures,$=T.width,ue=T.height,Se=i.COLOR_BUFFER_BIT,_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(T),Ie=S.length>1;if(Ie)for(let N=0;N<S.length;N++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);let Ve=T.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let N=0;N<S.length;N++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[N]);let F=n.get(S[N]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,$,ue,0,0,$,ue,Se,i.NEAREST),l===!0&&(ne.length=0,z.length=0,ne.push(i.COLOR_ATTACHMENT0+N),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ne.push(_e),z.push(_e),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let N=0;N<S.length;N++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,He.__webglColorRenderbuffer[N]);let F=n.get(S[N]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function oe(T){return Math.min(s.maxSamples,T.samples)}function J(T){let S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pe(T){let S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function Te(T,S){let $=T.colorSpace,ue=T.format,Se=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||$!==vs&&$!==Pi&&(pt.getTransfer($)===yt?(ue!==Mn||Se!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function Me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=B,this.setTexture2D=he,this.setTexture2DArray=ae,this.setTexture3D=le,this.setTextureCube=te,this.rebindTextures=We,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=J}function Ix(i,e){function t(n,s=Pi){let r,o=pt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===Mn)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===eh)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Uo||n===No||n===Fo||n===Oo)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===_l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Ul||n===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:Px,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new Sh,f={},g=t.getContextAttributes(),_=null,y=null,C=[],w=[],E=new Fe,P=null,M=new Qt;M.viewport=new _t;let A=new Qt;A.viewport=new _t;let O=[M,A],B=new Ya,ee=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let fe=C[ce];return fe===void 0&&(fe=new lr,C[ce]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ce){let fe=C[ce];return fe===void 0&&(fe=new lr,C[ce]=fe),fe.getGripSpace()},this.getHand=function(ce){let fe=C[ce];return fe===void 0&&(fe=new lr,C[ce]=fe),fe.getHandSpace()};function he(ce){let fe=w.indexOf(ce.inputSource);if(fe===-1)return;let Ee=C[fe];Ee!==void 0&&(Ee.update(ce.inputSource,ce.frame,c||o),Ee.dispatchEvent({type:ce.type,data:ce.inputSource}))}function ae(){s.removeEventListener("select",he),s.removeEventListener("selectstart",he),s.removeEventListener("selectend",he),s.removeEventListener("squeeze",he),s.removeEventListener("squeezestart",he),s.removeEventListener("squeezeend",he),s.removeEventListener("end",ae),s.removeEventListener("inputsourceschange",le);for(let ce=0;ce<C.length;ce++){let fe=w[ce];fe!==null&&(w[ce]=null,C[ce].disconnect(fe))}ee=null,re=null,m.reset();for(let ce in f)delete f[ce];e.setRenderTarget(_),p=null,d=null,u=null,s=null,y=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",he),s.addEventListener("selectstart",he),s.addEventListener("selectend",he),s.addEventListener("squeeze",he),s.addEventListener("squeezestart",he),s.addEventListener("squeezeend",he),s.addEventListener("end",ae),s.addEventListener("inputsourceschange",le),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ne=null,Ce=null;g.depth&&(Ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=g.stencil?Sr:ir,Ne=g.stencil?br:ji);let qe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fi(d.textureWidth,d.textureHeight,{format:Mn,type:si,depthTexture:new po(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new fi(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(ce){for(let fe=0;fe<ce.removed.length;fe++){let Ee=ce.removed[fe],Ne=w.indexOf(Ee);Ne>=0&&(w[Ne]=null,C[Ne].disconnect(Ee))}for(let fe=0;fe<ce.added.length;fe++){let Ee=ce.added[fe],Ne=w.indexOf(Ee);if(Ne===-1){for(let qe=0;qe<C.length;qe++)if(qe>=w.length){w.push(Ee),Ne=qe;break}else if(w[qe]===null){w[qe]=Ee,Ne=qe;break}if(Ne===-1)break}let Ce=C[Ne];Ce&&Ce.connect(Ee)}}let te=new G,ye=new G;function Re(ce,fe,Ee){te.setFromMatrixPosition(fe.matrixWorld),ye.setFromMatrixPosition(Ee.matrixWorld);let Ne=te.distanceTo(ye),Ce=fe.projectionMatrix.elements,qe=Ee.projectionMatrix.elements,We=Ce[14]/(Ce[10]-1),I=Ce[14]/(Ce[10]+1),Y=(Ce[9]+1)/Ce[5],ne=(Ce[9]-1)/Ce[5],z=(Ce[8]-1)/Ce[0],H=(qe[8]+1)/qe[0],oe=We*z,J=We*H,pe=Ne/(-z+H),Te=pe*-z;if(fe.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(Te),ce.translateZ(pe),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),Ce[10]===-1)ce.projectionMatrix.copy(fe.projectionMatrix),ce.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Me=We+pe,T=I+pe,S=oe-Te,$=J+(Ne-Te),ue=Y*I/T*Me,Se=ne*I/T*Me;ce.projectionMatrix.makePerspective(S,$,ue,Se,Me,T),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Z(ce,fe){fe===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(fe.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let fe=ce.near,Ee=ce.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),B.near=A.near=M.near=fe,B.far=A.far=M.far=Ee,(ee!==B.near||re!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),ee=B.near,re=B.far),B.layers.mask=ce.layers.mask|6,M.layers.mask=B.layers.mask&3,A.layers.mask=B.layers.mask&5;let Ne=ce.parent,Ce=B.cameras;Z(B,Ne);for(let qe=0;qe<Ce.length;qe++)Z(Ce[qe],Ne);Ce.length===2?Re(B,M,A):B.projectionMatrix.copy(M.projectionMatrix),we(ce,B,Ne)};function we(ce,fe,Ee){Ee===null?ce.matrix.copy(fe.matrixWorld):(ce.matrix.copy(Ee.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(fe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(fe.projectionMatrix),ce.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=sr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ce){l=ce,d!==null&&(d.fixedFoveation=ce),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ce)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(ce){return f[ce]};let Le=null;function Ge(ce,fe){if(h=fe.getViewerPose(c||o),x=fe,h!==null){let Ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ne=!1;Ee.length!==B.cameras.length&&(B.cameras.length=0,Ne=!0);for(let I=0;I<Ee.length;I++){let Y=Ee[I],ne=null;if(p!==null)ne=p.getViewport(Y);else{let H=u.getViewSubImage(d,Y);ne=H.viewport,I===0&&(e.setRenderTargetTextures(y,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(y))}let z=O[I];z===void 0&&(z=new Qt,z.layers.enable(I),z.viewport=new _t,O[I]=z),z.matrix.fromArray(Y.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(Y.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(ne.x,ne.y,ne.width,ne.height),I===0&&(B.matrix.copy(z.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ne===!0&&B.cameras.push(z)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let I=u.getDepthInformation(Ee[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<Ee.length;I++){let Y=Ee[I].camera;if(Y){let ne=f[Y];ne||(ne=new mo,f[Y]=ne);let z=u.getCameraImage(Y);ne.sourceTexture=z}}}}for(let Ee=0;Ee<C.length;Ee++){let Ne=w[Ee],Ce=C[Ee];Ne!==null&&Ce!==void 0&&Ce.update(Ne,fe,c||o)}Le&&Le(ce,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),x=null}let ge=new Ff;ge.setAnimationLoop(Ge),this.setAnimationLoop=function(ce){Le=ce},this.dispose=function(){}}},Cs=new Cn,Lx=new ht;function Ux(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,oh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,g,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,g,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===en&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===en&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let g=e.get(f),_=g.envMap,y=g.envMapRotation;_&&(m.envMap.value=_,Cs.copy(y),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(Cs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,g,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*g,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,g){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let g=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){let y=_.program;n.uniformBlockBinding(g,y)}function c(g,_){let y=s[g.id];y===void 0&&(x(g),y=h(g),s[g.id]=y,g.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(g,C);let w=e.render.frame;r[g.id]!==w&&(d(g),r[g.id]=w)}function h(g){let _=u();g.__bindingPointIndex=_;let y=i.createBuffer(),C=g.__size,w=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let _=s[g.id],y=g.uniforms,C=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,E=y.length;w<E;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,A=P.length;M<A;M++){let O=P[M];if(p(O,w,M,C)===!0){let B=O.__offset,ee=Array.isArray(O.value)?O.value:[O.value],re=0;for(let he=0;he<ee.length;he++){let ae=ee[he],le=v(ae);typeof ae=="number"||typeof ae=="boolean"?(O.__data[0]=ae,i.bufferSubData(i.UNIFORM_BUFFER,B+re,O.__data)):ae.isMatrix3?(O.__data[0]=ae.elements[0],O.__data[1]=ae.elements[1],O.__data[2]=ae.elements[2],O.__data[3]=0,O.__data[4]=ae.elements[3],O.__data[5]=ae.elements[4],O.__data[6]=ae.elements[5],O.__data[7]=0,O.__data[8]=ae.elements[6],O.__data[9]=ae.elements[7],O.__data[10]=ae.elements[8],O.__data[11]=0):(ae.toArray(O.__data,re),re+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(g,_,y,C){let w=g.value,E=_+"_"+y;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{let P=C[E];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[E]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function x(g){let _=g.uniforms,y=0,C=16;for(let E=0,P=_.length;E<P;E++){let M=Array.isArray(_[E])?_[E]:[_[E]];for(let A=0,O=M.length;A<O;A++){let B=M[A],ee=Array.isArray(B.value)?B.value:[B.value];for(let re=0,he=ee.length;re<he;re++){let ae=ee[re],le=v(ae),te=y%C,ye=te%le.boundary,Re=te+ye;y+=ye,Re!==0&&C-Re<le.storage&&(y+=C-Re),B.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=le.storage}}}let w=y%C;return w>0&&(y+=C-w),g.__size=y,g.__cache={},this}function v(g){let _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),_}function m(g){let _=g.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let g in s)i.deleteBuffer(s[g]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Gl=class{constructor(e={}){let{canvas:t=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Gt;let w=0,E=0,P=null,M=-1,A=null,O=new _t,B=new _t,ee=null,re=new Qe(0),he=0,ae=t.width,le=t.height,te=1,ye=null,Re=null,Z=new _t(0,0,ae,le),we=new _t(0,0,ae,le),Le=!1,Ge=new ur,ge=!1,ce=!1,fe=new ht,Ee=new G,Ne=new _t,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function We(){return P===null?te:1}let I=n;function Y(L,se){return t.getContext(L,se)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",j,!1),t.addEventListener("webglcontextcreationerror",Q,!1),I===null){let se="webgl2";if(I=Y(se,L),I===null)throw Y(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ne,z,H,oe,J,pe,Te,Me,T,S,$,ue,Se,_e,He,Ie,Ve,N,F,k,V,X,q,R;function b(){ne=new Qg(I),ne.init(),X=new Ix(I,ne),z=new qg(I,ne,e,X),H=new Rx(I,ne),z.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),oe=new n1(I),J=new mx,pe=new Cx(I,ne,H,J,z,X,oe),Te=new Zg(y),Me=new jg(y),T=new lm(I),q=new Wg(I,T),S=new e1(I,T,oe,q),$=new s1(I,S,T,oe),F=new i1(I,z,pe),Ie=new Yg(J),ue=new px(y,Te,Me,ne,z,q,Ie),Se=new Ux(y,J),_e=new xx,He=new Sx(ne),N=new Gg(y,Te,Me,H,$,p,l),Ve=new Ex(y,$,z),R=new Nx(I,oe,z,H),k=new Xg(I,ne,oe),V=new t1(I,ne,oe),oe.programs=ue.programs,y.capabilities=z,y.extensions=ne,y.properties=J,y.renderLists=_e,y.shadowMap=Ve,y.state=H,y.info=oe}b();let U=new wh(y,I);this.xr=U,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let L=ne.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ne.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(L){L!==void 0&&(te=L,this.setSize(ae,le,!1))},this.getSize=function(L){return L.set(ae,le)},this.setSize=function(L,se,me=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=L,le=se,t.width=Math.floor(L*te),t.height=Math.floor(se*te),me===!0&&(t.style.width=L+"px",t.style.height=se+"px"),this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(ae*te,le*te).floor()},this.setDrawingBufferSize=function(L,se,me){ae=L,le=se,te=me,t.width=Math.floor(L*me),t.height=Math.floor(se*me),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(Z)},this.setViewport=function(L,se,me,xe){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,se,me,xe),H.viewport(O.copy(Z).multiplyScalar(te).round())},this.getScissor=function(L){return L.copy(we)},this.setScissor=function(L,se,me,xe){L.isVector4?we.set(L.x,L.y,L.z,L.w):we.set(L,se,me,xe),H.scissor(B.copy(we).multiplyScalar(te).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(L){H.setScissorTest(Le=L)},this.setOpaqueSort=function(L){ye=L},this.setTransparentSort=function(L){Re=L},this.getClearColor=function(L){return L.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(L=!0,se=!0,me=!0){let xe=0;if(L){let D=!1;if(P!==null){let K=P.texture.format;D=K===ul||K===hl||K===cl}if(D){let K=P.texture.type,de=K===si||K===ji||K===Mr||K===br||K===ol||K===al,be=N.getClearColor(),ve=N.getClearAlpha(),Pe=be.r,Be=be.g,ke=be.b;de?(x[0]=Pe,x[1]=Be,x[2]=ke,x[3]=ve,I.clearBufferuiv(I.COLOR,0,x)):(v[0]=Pe,v[1]=Be,v[2]=ke,v[3]=ve,I.clearBufferiv(I.COLOR,0,v))}else xe|=I.COLOR_BUFFER_BIT}se&&(xe|=I.DEPTH_BUFFER_BIT),me&&(xe|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",j,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),N.dispose(),_e.dispose(),He.dispose(),J.dispose(),Te.dispose(),Me.dispose(),$.dispose(),q.dispose(),R.dispose(),ue.dispose(),U.dispose(),U.removeEventListener("sessionstart",dt),U.removeEventListener("sessionend",nn),jt.stop()};function W(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let L=oe.autoReset,se=Ve.enabled,me=Ve.autoUpdate,xe=Ve.needsUpdate,D=Ve.type;b(),oe.autoReset=L,Ve.enabled=se,Ve.autoUpdate=me,Ve.needsUpdate=xe,Ve.type=D}function Q(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ie(L){let se=L.target;se.removeEventListener("dispose",ie),Ae(se)}function Ae(L){Ue(L),J.remove(L)}function Ue(L){let se=J.get(L).programs;se!==void 0&&(se.forEach(function(me){ue.releaseProgram(me)}),L.isShaderMaterial&&ue.releaseShaderCache(L))}this.renderBufferDirect=function(L,se,me,xe,D,K){se===null&&(se=Ce);let de=D.isMesh&&D.matrixWorld.determinant()<0,be=ci(L,se,me,xe,D);H.setMaterial(xe,de);let ve=me.index,Pe=1;if(xe.wireframe===!0){if(ve=S.getWireframeAttribute(me),ve===void 0)return;Pe=2}let Be=me.drawRange,ke=me.attributes.position,Ze=Be.start*Pe,Je=(Be.start+Be.count)*Pe;K!==null&&(Ze=Math.max(Ze,K.start*Pe),Je=Math.min(Je,(K.start+K.count)*Pe)),ve!==null?(Ze=Math.max(Ze,0),Je=Math.min(Je,ve.count)):ke!=null&&(Ze=Math.max(Ze,0),Je=Math.min(Je,ke.count));let xt=Je-Ze;if(xt<0||xt===1/0)return;q.setup(D,xe,be,me,ve);let ct,it=k;if(ve!==null&&(ct=T.get(ve),it=V,it.setIndex(ct)),D.isMesh)xe.wireframe===!0?(H.setLineWidth(xe.wireframeLinewidth*We()),it.setMode(I.LINES)):it.setMode(I.TRIANGLES);else if(D.isLine){let je=xe.linewidth;je===void 0&&(je=1),H.setLineWidth(je*We()),D.isLineSegments?it.setMode(I.LINES):D.isLineLoop?it.setMode(I.LINE_LOOP):it.setMode(I.LINE_STRIP)}else D.isPoints?it.setMode(I.POINTS):D.isSprite&&it.setMode(I.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))it.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let je=D._multiDrawStarts,Et=D._multiDrawCounts,mt=D._multiDrawCount,wn=ve?T.get(ve).bytesPerElement:1,Hs=J.get(xe).currentProgram.getUniforms();for(let Tn=0;Tn<mt;Tn++)Hs.setValue(I,"_gl_DrawID",Tn),it.render(je[Tn]/wn,Et[Tn])}else if(D.isInstancedMesh)it.renderInstances(Ze,xt,D.count);else if(me.isInstancedBufferGeometry){let je=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Et=Math.min(me.instanceCount,je);it.renderInstances(Ze,xt,Et)}else it.render(Ze,xt)};function Xe(L,se,me){L.transparent===!0&&L.side===Kt&&L.forceSinglePass===!1?(L.side=en,L.needsUpdate=!0,li(L,se,me),L.side=Ti,L.needsUpdate=!0,li(L,se,me),L.side=Kt):li(L,se,me)}this.compile=function(L,se,me=null){me===null&&(me=L),f=He.get(me),f.init(se),_.push(f),me.traverseVisible(function(D){D.isLight&&D.layers.test(se.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),L!==me&&L.traverseVisible(function(D){D.isLight&&D.layers.test(se.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let xe=new Set;return L.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let K=D.material;if(K)if(Array.isArray(K))for(let de=0;de<K.length;de++){let be=K[de];Xe(be,me,D),xe.add(be)}else Xe(K,me,D),xe.add(K)}),f=_.pop(),xe},this.compileAsync=function(L,se,me=null){let xe=this.compile(L,se,me);return new Promise(D=>{function K(){if(xe.forEach(function(de){J.get(de).currentProgram.isReady()&&xe.delete(de)}),xe.size===0){D(L);return}setTimeout(K,10)}ne.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let Ye=null;function rt(L){Ye&&Ye(L)}function dt(){jt.stop()}function nn(){jt.start()}let jt=new Ff;jt.setAnimationLoop(rt),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(L){Ye=L,U.setAnimationLoop(L),L===null?jt.stop():jt.start()},U.addEventListener("sessionstart",dt),U.addEventListener("sessionend",nn),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(se),se=U.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,se,P),f=He.get(L,_.length),f.init(se),_.push(f),fe.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Ge.setFromProjectionMatrix(fe,ei,se.reversedDepth),ce=this.localClippingEnabled,ge=Ie.init(this.clippingPlanes,ce),m=_e.get(L,g.length),m.init(),g.push(m),U.enabled===!0&&U.isPresenting===!0){let K=y.xr.getDepthSensingMesh();K!==null&&Sn(K,se,-1/0,y.sortObjects)}Sn(L,se,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ye,Re),qe=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,qe&&N.addToRenderList(m,L),this.info.render.frame++,ge===!0&&Ie.beginShadows();let me=f.state.shadowsArray;Ve.render(me,L,se),ge===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=m.opaque,D=m.transmissive;if(f.setupLights(),se.isArrayCamera){let K=se.cameras;if(D.length>0)for(let de=0,be=K.length;de<be;de++){let ve=K[de];$n(xe,D,L,ve)}qe&&N.render(L);for(let de=0,be=K.length;de<be;de++){let ve=K[de];kn(m,L,ve,ve.viewport)}}else D.length>0&&$n(xe,D,L,se),qe&&N.render(L),kn(m,L,se);P!==null&&E===0&&(pe.updateMultisampleRenderTarget(P),pe.updateRenderTargetMipmap(P)),L.isScene===!0&&L.onAfterRender(y,L,se),q.resetDefaultState(),M=-1,A=null,_.pop(),_.length>0?(f=_[_.length-1],ge===!0&&Ie.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Sn(L,se,me,xe){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)me=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(se);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Ge.intersectsSprite(L)){xe&&Ne.setFromMatrixPosition(L.matrixWorld).applyMatrix4(fe);let de=$.update(L),be=L.material;be.visible&&m.push(L,de,be,me,Ne.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Ge.intersectsObject(L))){let de=$.update(L),be=L.material;if(xe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ne.copy(L.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ne.copy(de.boundingSphere.center)),Ne.applyMatrix4(L.matrixWorld).applyMatrix4(fe)),Array.isArray(be)){let ve=de.groups;for(let Pe=0,Be=ve.length;Pe<Be;Pe++){let ke=ve[Pe],Ze=be[ke.materialIndex];Ze&&Ze.visible&&m.push(L,de,Ze,me,Ne.z,ke)}}else be.visible&&m.push(L,de,be,me,Ne.z,null)}}let K=L.children;for(let de=0,be=K.length;de<be;de++)Sn(K[de],se,me,xe)}function kn(L,se,me,xe){let D=L.opaque,K=L.transmissive,de=L.transparent;f.setupLightsView(me),ge===!0&&Ie.setGlobalState(y.clippingPlanes,me),xe&&H.viewport(O.copy(xe)),D.length>0&&kt(D,se,me),K.length>0&&kt(K,se,me),de.length>0&&kt(de,se,me),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function $n(L,se,me,xe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[xe.id]===void 0&&(f.state.transmissionRenderTarget[xe.id]=new fi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Qi:si,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let K=f.state.transmissionRenderTarget[xe.id],de=xe.viewport||O;K.setSize(de.z*y.transmissionResolutionScale,de.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),ve=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(K),y.getClearColor(re),he=y.getClearAlpha(),he<1&&y.setClearColor(16777215,.5),y.clear(),qe&&N.render(me);let Be=y.toneMapping;y.toneMapping=Ii;let ke=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),f.setupLightsView(xe),ge===!0&&Ie.setGlobalState(y.clippingPlanes,xe),kt(L,me,xe),pe.updateMultisampleRenderTarget(K),pe.updateRenderTargetMipmap(K),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Je=0,xt=se.length;Je<xt;Je++){let ct=se[Je],it=ct.object,je=ct.geometry,Et=ct.material,mt=ct.group;if(Et.side===Kt&&it.layers.test(xe.layers)){let wn=Et.side;Et.side=en,Et.needsUpdate=!0,xn(it,me,xe,je,Et,mt),Et.side=wn,Et.needsUpdate=!0,Ze=!0}}Ze===!0&&(pe.updateMultisampleRenderTarget(K),pe.updateRenderTargetMipmap(K))}y.setRenderTarget(be,ve,Pe),y.setClearColor(re,he),ke!==void 0&&(xe.viewport=ke),y.toneMapping=Be}function kt(L,se,me){let xe=se.isScene===!0?se.overrideMaterial:null;for(let D=0,K=L.length;D<K;D++){let de=L[D],be=de.object,ve=de.geometry,Pe=de.group,Be=de.material;Be.allowOverride===!0&&xe!==null&&(Be=xe),be.layers.test(me.layers)&&xn(be,se,me,ve,Be,Pe)}}function xn(L,se,me,xe,D,K){L.onBeforeRender(y,se,me,xe,D,K),L.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),D.onBeforeRender(y,se,me,xe,L,K),D.transparent===!0&&D.side===Kt&&D.forceSinglePass===!1?(D.side=en,D.needsUpdate=!0,y.renderBufferDirect(me,se,xe,D,L,K),D.side=Ti,D.needsUpdate=!0,y.renderBufferDirect(me,se,xe,D,L,K),D.side=Kt):y.renderBufferDirect(me,se,xe,D,L,K),L.onAfterRender(y,se,me,xe,D,K)}function li(L,se,me){se.isScene!==!0&&(se=Ce);let xe=J.get(L),D=f.state.lights,K=f.state.shadowsArray,de=D.state.version,be=ue.getParameters(L,D.state,K,se,me),ve=ue.getProgramCacheKey(be),Pe=xe.programs;xe.environment=L.isMeshStandardMaterial?se.environment:null,xe.fog=se.fog,xe.envMap=(L.isMeshStandardMaterial?Me:Te).get(L.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,Pe===void 0&&(L.addEventListener("dispose",ie),Pe=new Map,xe.programs=Pe);let Be=Pe.get(ve);if(Be!==void 0){if(xe.currentProgram===Be&&xe.lightsStateVersion===de)return Jo(L,be),Be}else be.uniforms=ue.getUniforms(L),L.onBeforeCompile(be,y),Be=ue.acquireProgram(be,ve),Pe.set(ve,Be),xe.uniforms=be.uniforms;let ke=xe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ke.clippingPlanes=Ie.uniform),Jo(L,be),xe.needsLights=us(L),xe.lightsStateVersion=de,xe.needsLights&&(ke.ambientLightColor.value=D.state.ambient,ke.lightProbe.value=D.state.probe,ke.directionalLights.value=D.state.directional,ke.directionalLightShadows.value=D.state.directionalShadow,ke.spotLights.value=D.state.spot,ke.spotLightShadows.value=D.state.spotShadow,ke.rectAreaLights.value=D.state.rectArea,ke.ltc_1.value=D.state.rectAreaLTC1,ke.ltc_2.value=D.state.rectAreaLTC2,ke.pointLights.value=D.state.point,ke.pointLightShadows.value=D.state.pointShadow,ke.hemisphereLights.value=D.state.hemi,ke.directionalShadowMap.value=D.state.directionalShadowMap,ke.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ke.spotShadowMap.value=D.state.spotShadowMap,ke.spotLightMatrix.value=D.state.spotLightMatrix,ke.spotLightMap.value=D.state.spotLightMap,ke.pointShadowMap.value=D.state.pointShadowMap,ke.pointShadowMatrix.value=D.state.pointShadowMatrix),xe.currentProgram=Be,xe.uniformsList=null,Be}function hs(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=Ar.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function Jo(L,se){let me=J.get(L);me.outputColorSpace=se.outputColorSpace,me.batching=se.batching,me.batchingColor=se.batchingColor,me.instancing=se.instancing,me.instancingColor=se.instancingColor,me.instancingMorph=se.instancingMorph,me.skinning=se.skinning,me.morphTargets=se.morphTargets,me.morphNormals=se.morphNormals,me.morphColors=se.morphColors,me.morphTargetsCount=se.morphTargetsCount,me.numClippingPlanes=se.numClippingPlanes,me.numIntersection=se.numClipIntersection,me.vertexAlphas=se.vertexAlphas,me.vertexTangents=se.vertexTangents,me.toneMapping=se.toneMapping}function ci(L,se,me,xe,D){se.isScene!==!0&&(se=Ce),pe.resetTextureUnits();let K=se.fog,de=xe.isMeshStandardMaterial?se.environment:null,be=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vs,ve=(xe.isMeshStandardMaterial?Me:Te).get(xe.envMap||de),Pe=xe.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Be=!!me.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),ke=!!me.morphAttributes.position,Ze=!!me.morphAttributes.normal,Je=!!me.morphAttributes.color,xt=Ii;xe.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xt=y.toneMapping);let ct=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,it=ct!==void 0?ct.length:0,je=J.get(xe),Et=f.state.lights;if(ge===!0&&(ce===!0||L!==A)){let un=L===A&&xe.id===M;Ie.setState(xe,L,un)}let mt=!1;xe.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Et.state.version||je.outputColorSpace!==be||D.isBatchedMesh&&je.batching===!1||!D.isBatchedMesh&&je.batching===!0||D.isBatchedMesh&&je.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&je.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&je.instancing===!1||!D.isInstancedMesh&&je.instancing===!0||D.isSkinnedMesh&&je.skinning===!1||!D.isSkinnedMesh&&je.skinning===!0||D.isInstancedMesh&&je.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&je.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&je.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&je.instancingMorph===!1&&D.morphTexture!==null||je.envMap!==ve||xe.fog===!0&&je.fog!==K||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Ie.numPlanes||je.numIntersection!==Ie.numIntersection)||je.vertexAlphas!==Pe||je.vertexTangents!==Be||je.morphTargets!==ke||je.morphNormals!==Ze||je.morphColors!==Je||je.toneMapping!==xt||je.morphTargetsCount!==it)&&(mt=!0):(mt=!0,je.__version=xe.version);let wn=je.currentProgram;mt===!0&&(wn=li(xe,se,D));let Hs=!1,Tn=!1,Hr=!1,It=wn.getUniforms(),zn=je.uniforms;if(H.useProgram(wn.program)&&(Hs=!0,Tn=!0,Hr=!0),xe.id!==M&&(M=xe.id,Tn=!0),Hs||A!==L){H.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),It.setValue(I,"projectionMatrix",L.projectionMatrix),It.setValue(I,"viewMatrix",L.matrixWorldInverse);let _n=It.map.cameraPosition;_n!==void 0&&_n.setValue(I,Ee.setFromMatrixPosition(L.matrixWorld)),z.logarithmicDepthBuffer&&It.setValue(I,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&It.setValue(I,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,Tn=!0,Hr=!0)}if(D.isSkinnedMesh){It.setOptional(I,D,"bindMatrix"),It.setOptional(I,D,"bindMatrixInverse");let un=D.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),It.setValue(I,"boneTexture",un.boneTexture,pe))}D.isBatchedMesh&&(It.setOptional(I,D,"batchingTexture"),It.setValue(I,"batchingTexture",D._matricesTexture,pe),It.setOptional(I,D,"batchingIdTexture"),It.setValue(I,"batchingIdTexture",D._indirectTexture,pe),It.setOptional(I,D,"batchingColorTexture"),D._colorsTexture!==null&&It.setValue(I,"batchingColorTexture",D._colorsTexture,pe));let Hn=me.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&F.update(D,me,wn),(Tn||je.receiveShadow!==D.receiveShadow)&&(je.receiveShadow=D.receiveShadow,It.setValue(I,"receiveShadow",D.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(zn.envMap.value=ve,zn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&se.environment!==null&&(zn.envMapIntensity.value=se.environmentIntensity),Tn&&(It.setValue(I,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&hi(zn,Hr),K&&xe.fog===!0&&Se.refreshFogUniforms(zn,K),Se.refreshMaterialUniforms(zn,xe,te,le,f.state.transmissionRenderTarget[L.id]),Ar.upload(I,hs(je),zn,pe)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(Ar.upload(I,hs(je),zn,pe),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&It.setValue(I,"center",D.center),It.setValue(I,"modelViewMatrix",D.modelViewMatrix),It.setValue(I,"normalMatrix",D.normalMatrix),It.setValue(I,"modelMatrix",D.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){let un=xe.uniformsGroups;for(let _n=0,nc=un.length;_n<nc;_n++){let fs=un[_n];R.update(fs,wn),R.bind(fs,wn)}}return wn}function hi(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function us(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,se,me){let xe=J.get(L);xe.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),J.get(L.texture).__webglTexture=se,J.get(L.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:me,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,se){let me=J.get(L);me.__webglFramebuffer=se,me.__useDefaultFramebuffer=se===void 0};let zs=I.createFramebuffer();this.setRenderTarget=function(L,se=0,me=0){P=L,w=se,E=me;let xe=!0,D=null,K=!1,de=!1;if(L){let ve=J.get(L);if(ve.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(I.FRAMEBUFFER,null),xe=!1;else if(ve.__webglFramebuffer===void 0)pe.setupRenderTarget(L);else if(ve.__hasExternalTextures)pe.rebindTextures(L,J.get(L.texture).__webglTexture,J.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ke=L.depthTexture;if(ve.__boundDepthTexture!==ke){if(ke!==null&&J.has(ke)&&(L.width!==ke.image.width||L.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(L)}}let Pe=L.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(de=!0);let Be=J.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Be[se])?D=Be[se][me]:D=Be[se],K=!0):L.samples>0&&pe.useMultisampledRTT(L)===!1?D=J.get(L).__webglMultisampledFramebuffer:Array.isArray(Be)?D=Be[me]:D=Be,O.copy(L.viewport),B.copy(L.scissor),ee=L.scissorTest}else O.copy(Z).multiplyScalar(te).floor(),B.copy(we).multiplyScalar(te).floor(),ee=Le;if(me!==0&&(D=zs),H.bindFramebuffer(I.FRAMEBUFFER,D)&&xe&&H.drawBuffers(L,D),H.viewport(O),H.scissor(B),H.setScissorTest(ee),K){let ve=J.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve.__webglTexture,me)}else if(de){let ve=se;for(let Pe=0;Pe<L.textures.length;Pe++){let Be=J.get(L.textures[Pe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Pe,Be.__webglTexture,me,ve)}}else if(L!==null&&me!==0){let ve=J.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,me)}M=-1},this.readRenderTargetPixels=function(L,se,me,xe,D,K,de,be=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){H.bindFramebuffer(I.FRAMEBUFFER,ve);try{let Pe=L.textures[be],Be=Pe.format,ke=Pe.type;if(!z.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=L.width-xe&&me>=0&&me<=L.height-D&&(L.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+be),I.readPixels(se,me,xe,D,X.convert(Be),X.convert(ke),K))}finally{let Pe=P!==null?J.get(P).__webglFramebuffer:null;H.bindFramebuffer(I.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(L,se,me,xe,D,K,de,be=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve)if(se>=0&&se<=L.width-xe&&me>=0&&me<=L.height-D){H.bindFramebuffer(I.FRAMEBUFFER,ve);let Pe=L.textures[be],Be=Pe.format,ke=Pe.type;if(!z.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.bufferData(I.PIXEL_PACK_BUFFER,K.byteLength,I.STREAM_READ),L.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+be),I.readPixels(se,me,xe,D,X.convert(Be),X.convert(ke),0);let Je=P!==null?J.get(P).__webglFramebuffer:null;H.bindFramebuffer(I.FRAMEBUFFER,Je);let xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await rf(I,xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,K),I.deleteBuffer(Ze),I.deleteSync(xt),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,se=null,me=0){let xe=Math.pow(2,-me),D=Math.floor(L.image.width*xe),K=Math.floor(L.image.height*xe),de=se!==null?se.x:0,be=se!==null?se.y:0;pe.setTexture2D(L,0),I.copyTexSubImage2D(I.TEXTURE_2D,me,0,0,de,be,D,K),H.unbindTexture()};let $o=I.createFramebuffer(),Ko=I.createFramebuffer();this.copyTextureToTexture=function(L,se,me=null,xe=null,D=0,K=null){K===null&&(D!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=D,D=0):K=0);let de,be,ve,Pe,Be,ke,Ze,Je,xt,ct=L.isCompressedTexture?L.mipmaps[K]:L.image;if(me!==null)de=me.max.x-me.min.x,be=me.max.y-me.min.y,ve=me.isBox3?me.max.z-me.min.z:1,Pe=me.min.x,Be=me.min.y,ke=me.isBox3?me.min.z:0;else{let Hn=Math.pow(2,-D);de=Math.floor(ct.width*Hn),be=Math.floor(ct.height*Hn),L.isDataArrayTexture?ve=ct.depth:L.isData3DTexture?ve=Math.floor(ct.depth*Hn):ve=1,Pe=0,Be=0,ke=0}xe!==null?(Ze=xe.x,Je=xe.y,xt=xe.z):(Ze=0,Je=0,xt=0);let it=X.convert(se.format),je=X.convert(se.type),Et;se.isData3DTexture?(pe.setTexture3D(se,0),Et=I.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(pe.setTexture2DArray(se,0),Et=I.TEXTURE_2D_ARRAY):(pe.setTexture2D(se,0),Et=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,se.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,se.unpackAlignment);let mt=I.getParameter(I.UNPACK_ROW_LENGTH),wn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Hs=I.getParameter(I.UNPACK_SKIP_PIXELS),Tn=I.getParameter(I.UNPACK_SKIP_ROWS),Hr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ke);let It=L.isDataArrayTexture||L.isData3DTexture,zn=se.isDataArrayTexture||se.isData3DTexture;if(L.isDepthTexture){let Hn=J.get(L),un=J.get(se),_n=J.get(Hn.__renderTarget),nc=J.get(un.__renderTarget);H.bindFramebuffer(I.READ_FRAMEBUFFER,_n.__webglFramebuffer),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let fs=0;fs<ve;fs++)It&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,J.get(L).__webglTexture,D,ke+fs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,J.get(se).__webglTexture,K,xt+fs)),I.blitFramebuffer(Pe,Be,de,be,Ze,Je,de,be,I.DEPTH_BUFFER_BIT,I.NEAREST);H.bindFramebuffer(I.READ_FRAMEBUFFER,null),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(D!==0||L.isRenderTargetTexture||J.has(L)){let Hn=J.get(L),un=J.get(se);H.bindFramebuffer(I.READ_FRAMEBUFFER,$o),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ko);for(let _n=0;_n<ve;_n++)It?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Hn.__webglTexture,D,ke+_n):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Hn.__webglTexture,D),zn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,un.__webglTexture,K,xt+_n):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,un.__webglTexture,K),D!==0?I.blitFramebuffer(Pe,Be,de,be,Ze,Je,de,be,I.COLOR_BUFFER_BIT,I.NEAREST):zn?I.copyTexSubImage3D(Et,K,Ze,Je,xt+_n,Pe,Be,de,be):I.copyTexSubImage2D(Et,K,Ze,Je,Pe,Be,de,be);H.bindFramebuffer(I.READ_FRAMEBUFFER,null),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else zn?L.isDataTexture||L.isData3DTexture?I.texSubImage3D(Et,K,Ze,Je,xt,de,be,ve,it,je,ct.data):se.isCompressedArrayTexture?I.compressedTexSubImage3D(Et,K,Ze,Je,xt,de,be,ve,it,ct.data):I.texSubImage3D(Et,K,Ze,Je,xt,de,be,ve,it,je,ct):L.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,K,Ze,Je,de,be,it,je,ct.data):L.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,K,Ze,Je,ct.width,ct.height,it,ct.data):I.texSubImage2D(I.TEXTURE_2D,K,Ze,Je,de,be,it,je,ct);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,wn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Hs),I.pixelStorei(I.UNPACK_SKIP_ROWS,Tn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Hr),K===0&&se.generateMipmaps&&I.generateMipmap(Et),H.unbindTexture()},this.initRenderTarget=function(L){J.get(L).__webglFramebuffer===void 0&&pe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?pe.setTextureCube(L,0):L.isData3DTexture?pe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?pe.setTexture2DArray(L,0):pe.setTexture2D(L,0),H.unbindTexture()},this.resetState=function(){w=0,E=0,P=null,H.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};import{load as u_,persist as f_,saveIssue as d_,levelFor as p_,SAVE_KEY as m_}from"./journal.js";var Fx=[-17,17,-10,15.6],Hf=[-3.55,3.55,-3.45,4.34],Ln={bakery:{x:-12,z:1,a:Math.PI/2,name:"Sunrise bakery",host:"Poppy",line:"Help me share the cookies fairly."},greenhouse:{x:11,z:-9,a:0,name:"Glasshouse lab",host:"Sage",line:"Let\u2019s grow festival plants together!"},library:{x:0,z:-9,a:0,name:"Harbor library",host:"Bea",line:"Can you find our missing paper sun?"},home:{x:-11,z:-9,a:0,name:"Hill cottages",host:"Finn",line:"Decorate your tiny dream room."},market:{x:12,z:1,a:-Math.PI/2,name:"Pawprint market",host:"Nell",line:"Can you pay the exact price for a puppy toy?"},pier:{x:-6,z:17,a:Math.PI,name:"Penguin pier",host:"Kai",line:"Let\u2019s share lunch fairly with the penguins!"}};function Ds(i,e=1.7){return{x:i.x+Math.sin(i.a)*e,z:i.z+Math.cos(i.a)*e}}function Vf(){return Object.values(Ln).map(i=>({...Ds(i,-2.65),w:Math.abs(Math.sin(i.a))>.5?7.1:8.4,d:Math.abs(Math.sin(i.a))>.5?8.4:7.1}))}function Eh(i,e=Fx,t=.31){let[n,s,r,o]=e;function a(u,d){return u>=n&&u<=s&&d>=r&&d<=o&&!i.some(p=>Math.abs(p.x-u)<p.w/2+t&&Math.abs(p.z-d)<p.d/2+t)}function l(u){return u&&Number.isFinite(u.x)&&Number.isFinite(u.z)}function c(u,d){if(!l(u)||!l(d)||!a(d.x,d.z))return!1;let p=Math.ceil(Math.hypot(u.x-d.x,u.z-d.z)/.14);for(let x=1;x<=p;x++)if(!a(u.x+(d.x-u.x)*x/p,u.z+(d.z-u.z)*x/p))return!1;return!0}function h(u,d){if(!l(u)||!l(d))return[];if(c(u,d))return[d];let p={x:Math.max(n,Math.min(s,d.x)),z:Math.max(r,Math.min(o,d.z))},x=.45,v={x:u.x,z:u.z,g:0,f:0,i:0,j:0},m=[v],f=new Map([[0,0]]),g=new Set,_=P=>Math.hypot(p.x-P.x,p.z-P.z),y=v;for(let P=0;m.length&&P<5500;P++){let M=0;for(let B=1;B<m.length;B++)m[B].f<m[M].f&&(M=B);let A=m[M];m[M]=m[m.length-1],m.pop();let O=A.i*256+A.j;if(!g.has(O)){if(g.add(O),_(A)<_(y)&&(y=A),_(A)<.5&&c(A,p)){y={...p,parent:A};break}if(_(A)<.45)break;for(let B=-1;B<=1;B++)for(let ee=-1;ee<=1;ee++){let re=A.i+B,he=A.j+ee,ae=re*256+he,le=A.g+x*Math.hypot(B,ee);if(g.has(ae)||f.get(ae)<=le)continue;let te={x:u.x+re*x,z:u.z+he*x,i:re,j:he,g:le,parent:A};!a(te.x,te.z)||!c(A,te)||(te.f=le+_(te),m.push(te),f.set(ae,le))}}}let C=[];for(;y.parent;)C.unshift({x:y.x,z:y.z}),y=y.parent;let w=[],E=u;for(;C.length;){let P=C.length-1;for(;P>0&&!c(E,C[P]);)P--;E=C[P],w.push(E),C.splice(0,P+1)}return w}return{free:a,clear:c,path:h}}var Xl={bakery:"math",greenhouse:"science",library:"english",build:"math"};function ql(i){return i.sunbeam7??={stops:{},lessons:{},history:[],settings:{},build:{},pet:"Moss",care:{}}}function Gf(i,e,t,n){let s=ql(i),r=s.lessons[e],o=Xl[e]??"math",a=r?.grade??i.grades[o],l=s.history;l.push({id:e,subject:o,grade:a,level:r?.level??i.difficulty,hints:r?.hints||0,assisted:!!(r?.hints||r?.errors),topic:String(n).slice(0,90),correct:t,date:Date.now()}),l.length>120&&l.shift(),r&&(r.tries=(r.tries||0)+1,t||(r.errors=(r.errors||0)+1))}function Wf(i,e){let t=ql(i);if(e==="market"||e==="pier")return t.excursions??={},t.excursions[e]?0:(t.excursions[e]=Date.now(),i.stars+=5,i.lifetimeStars+=5,5);if(!Object.hasOwn(Xl,e)||t.stops[e])return 0;let n=t.lessons[e]||{},s=e==="build"?5:10;return t.stops[e]={stars:s,grade:n.grade??i.grades[Xl[e]],date:Date.now(),errors:n.errors||0,hints:n.hints||0},i.stars+=s,i.lifetimeStars+=s,Object.keys(t.stops).length===4&&(t.ribbon=!0),s}var Ls=i=>Object.keys(Xl).find(e=>!i.stops[e]);function es(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new St,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Xf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][d]);let x=Xf(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Xf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ct(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let x=0;x<t;x++){let v=h.getComponent(d,x);a.setComponent(d+u,x,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Ir(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;function n(s){if(!(s.userData.dynamic||s.userData.action||!s.visible)){if(s.isMesh&&!s.children.length&&!s.isInstancedMesh&&!Array.isArray(s.material)){let r=[s.material.id,!!s.geometry.index,Object.keys(s.geometry.attributes).sort()].join("/");t.has(r)||t.set(r,[]),t.get(r).push(s)}s.children.forEach(n)}}n(i);for(let s of t.values()){if(s.length<2)continue;let r=es(s.map(o=>o.geometry.clone().applyMatrix4(new ht().multiplyMatrices(e,o.matrixWorld))));if(r){for(let o of s)o.removeFromParent();i.add(new tt(r,s[0].material))}}}function ko(i){let e=new Set;i.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let n of[t.material].flat()){e.add(n);for(let s of Object.values(n))s?.isTexture&&e.add(s)}});for(let t of e)t.dispose();i.removeFromParent()}function qf(i,e,t){let n=t==="low",s=t==="high";i.toneMapping=nl,i.toneMappingExposure=1.06,i.shadowMap.enabled=!n,i.shadowMap.type=Za;let r=new yr(16770749,2.32);r.position.set(-13,14,5);let o=new Co(14939391,16765093,1.4),a=new yr(16768420,1.03);a.position.set(6,6,-9),r.castShadow=!0,r.shadow.mapSize.setScalar(s?2048:1024),Object.assign(r.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:60}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-24e-5,r.shadow.normalBias=.024,e.add(r,o,a);let l=128,c=64,h=new Uint16Array(l*c*4);for(let x=0;x<c;x++)for(let v=0;v<l;v++){let m=x/c,f=v/l,g=m>.5,_=6*Math.exp(-210*((f-.32)**2+(m-.75)**2));(g?[.85-.46*m+_,1.12-.42*m+_*.86,1.3+_*.5,1]:[.36,.32,.23,1]).forEach((C,w)=>h[(v+x*l)*4+w]=oo.toHalfFloat(C))}let u=new cr(h,l,c,Mn,Qi);u.mapping=vr,u.needsUpdate=!0;let d=new Rr(i);e.environment=d.fromEquirectangular(u).texture,d.dispose(),u.dispose(),e.environmentIntensity=.42;let p=new tt(new Ht(105,32,24),new In({side:en,depthWrite:!1,uniforms:{uTime:{value:0},dusk:{value:0}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform float uTime,dusk;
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
  }`}));return e.add(p),e.fog=new uo(12772332,.02),(x,v,m,f)=>{p.position.copy(x.position),p.material.uniforms.uTime.value=v,p.material.uniforms.dusk.value=f?1:0,e.fog.density=m?.004:.019,e.fog.color.set(f?16233372:12772332),r.intensity=m?1.2:f?1.42:2.32,r.color.set(f?16752731:16773072),o.intensity=m?1.93:f?.91:1.07,o.color.set(f?13024763:14939391),a.intensity=f?.65:.87}}function zo(i,e=3547204,t=.43){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"white"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new tt(new vn(2*i,2*i),new Xt({map:new ni(n),color:e,transparent:!0,opacity:t,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.028,o}function Yf(i){let e=new Mt,t=[],n=[],s=new Map,r=f=>(s.has(f)||s.set(f,new bt({color:f,roughness:.68})),s.get(f)),o=10969142,a=16765842,l=16770215,c=2638678,h=new qt,u=new Dt(1,1,1,10),d=new Ht(1,12,8);function p(f,g,_,y,C,w,E,P,M){let A=new tt(g,r(_));return A.position.set(y,C,w),A.scale.set(E,P,M),A.castShadow=A.receiveShadow=!0,f.add(A),A}let x=(f,g,..._)=>p(f,h,g,..._),v=(f,g,_,y,C,w,E)=>p(f,u,g,_,y,C,w,E,w),m=(f,g,..._)=>p(f,d,g,..._);for(let f=0;f<42;f++){let g=13.29+f*.254;for(let _=0;_<3;_++){let y=-9.1+_*3.1;x(e,[12025937,13404757,12685925,12154444][(f*3+_)%4],y,-.104,g,3.087,.22,.245);for(let C of[-1,1])v(e,c,y+C*1.43,.009,g,.022,.009)}}for(let f of[-1,1]){let g=-6+f*4.54;for(let w=0;w<8;w++){let E=13.56+w*1.41;v(e,o,g,-.21,E,.153,2.13);for(let P of[.53,.61,.69,.85])v(e,P===.85?a:l,g,P,E,.167,.069);if(w<7)for(let P=0;P<6;P++){let M=A=>.6-.234*Math.sin(A*Math.PI/6);x(e,l,g,(M(P)+M(P+1))*.5,E+(P+.5)*.235,.056,.058,.274).rotation.x=-Math.atan2(M(P+1)-M(P),.235)}}let _=new Mt,y=1517891,C=16775650;_.position.set(-6+f*2.44,.741,16.37);for(let w of[-1,1])m(_,16750872,w*.14,.055,.1,.132,.062,.214),m(_,y,w*.332,.445,0,.087,.298,.118).rotation.z=.5*w,m(_,C,w*.13,.88,.195,.183,.22,.134),m(_,y,w*.133,.93,.315,.051,.058,.035),m(_,16777215,w*.132,.951,.349,.015,.015,.009);m(_,y,0,.45,0,.331,.43,.303),m(_,C,0,.435,.171,.269,.362,.162),m(_,y,0,.89,0,.356,.33,.317),m(_,16756502,0,.812,.322,.108,.057,.119),v(_,f===1?15090489:3652261,0,.632,0,.325,.102),Ir(_),_.userData.action="enter:pier",i.add(_),n.push(_);for(let w=0;w<3;w++){let E=-6+f*(2.44+w*.66),P=16.37;v(e,o,E,.359,P,.397,.73);for(let M of[.11,.55,.708])v(e,c,E,M,P,.405,.053);v(e,a,E,.73,P,.343,.023)}}for(let f=0;f<3;f++){let g=new Mt;g.position.set([3,-14,12][f],-.58,[19,17,24][f]),g.rotation.y=[.53,-.75,-.65][f],i.add(g),g.scale.setScalar(f===2?1.3:.94),m(g,7813410,0,0,0,2,.54,.823),m(g,[12075307,2322081,2593911][f],0,.16,0,1.98,.405,.826),m(g,a,0,.33,0,2.03,.245,.851),m(g,o,0,.39,0,1.89,.23,.728),v(g,o,0,2.33,0,.052,3.7),x(g,o,0,1,0,3.31,.082,.069);for(let _ of[-1,1]){let y=[],C=[];for(let E=0;E<=9;E++)for(let P=0;P<=9;P++){let M=E/9,A=P/9,O=E*10+P;y.push(_*(.08+A*1.55*(1-M)),1.1+M*(_===1?2.89:2.32),.38*Math.sin(A*Math.PI)*(1-M)),P&&E&&C.push(O-11,O-10,O,O-11,O,O-1)}let w=new St;w.setAttribute("position",new et(y,3)),w.setIndex(C),w.computeVertexNormals(),p(g,w,_===1?16774606:16764548,0,0,0,1,1,1).material.side=Kt}x(g,15419700,.29,4.06,0,.58,.257,.043),Ir(g),t.push(g)}for(let f of[-1,1])for(let g of[-1,1])for(let _=0;_<6;_++){let y=.52+_*.107,C=Math.cos(y)*4.46*f,w=Math.sin(y)*4.46*g;for(let E=0;E<3;E++){let P=x(e,E===2?16047028:[11571326,12230284,12954771][(_+E)%3],C,.072+E*.149,w,E===2?.44:.36,.141,.464);P.rotation.y=-f*g*y}for(let E=0;E<5;E++){let P=C*1.1+.19*Math.cos(_*17+E),M=w*1.1+.15*Math.sin(E*12+_);m(e,5276985,P,.343,M,.283,.27,.256),m(e,[16733777,16760384,16357549,16774106][(E+_)%4],P,.636+.05*Math.sin(_+E),M,.094,.087,.102)}}return Ir(e),i.add(e),f=>{n.forEach((g,_)=>{g.rotation.y=Math.PI+(_?1:-1)*.56+.23*Math.sin(f+_),g.rotation.z=.061*Math.cos(f*2+_)}),t.forEach((g,_)=>{g.position.y=-.58+.065*Math.sin(f*1.45+_),g.rotation.z=.044*Math.sin(f+_),g.rotation.x=.048*Math.cos(f*1.25+_)})}}var{sin:lt,cos:gt,PI:an,hypot:Ox,max:ts,min:Zf,abs:Jt}=Math,Un=2*an,Oe=(...i)=>new G(...i),Li=i=>new Qe(i);function Ah(i){let e=document.createElement("canvas");return e.height=e.width=i,e.getContext("2d",{willReadFrequently:!0})}function Rh(i){let e=new ni(i.canvas);return e.colorSpace=Gt,e.anisotropy=4,e}function Jf(i,e){let t=Ox(i,e)-4.12,n=Jt(i-.42*lt(e*.38))-1.92,s=ts(Jt(e-1.8+gt(i*.24)*.78)-1.35,Jt(i)-12.3),r=ts(Jt(e+5.7-.7*gt(i*.56))-1.24,Jt(i)-11.7),o=ts(Jt(Jt(i)-10.92)-1.08,e+5.55,-e-9.6),a=ts(Jt(i+Zf(6,2.2+(e-8)*.71))-1.14,7-e);return Zf(t,n,s,r,o,a,ts(Jt(e-9.6-.35*gt(i*.61))-1.14,Jt(i)-12))}function Bx(i,e){let t=i.canvas.width/40;i.scale(t,t),i.translate(20,20),i.fillStyle="#83b94a",i.fillRect(-20,-20,40,40);for(let o=0;o<1700;o++){let a=e()*40-20,l=e()*40-20,c=e()*1.95+.28,h=i.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,e()>.5?"#efdf6694":"#2a95627c"),h.addColorStop(1,"#93cc5d00"),i.fillStyle=h,i.fillRect(a-c,l-c,c*2,c*2)}for(let o=0;o<62e3;o++){let a=e()*40-20,l=e()*40-20;i.fillStyle=e()>.44?"#f2f28960":"#21532645",i.fillRect(a,l,.023+e()*.045,.018+e()*.022)}let n=["#e9bf8d","#dec19e","#e2b28a","#efcfac","#c69b7e","#f3d6a9","#ddb792","#e0b994"],s=["#ba825b","#d8885b","#d69871","#c08359"];for(let o=0;o<121;o++){let a=o*.24-10.8;for(let l=-13-e()*.43;l<13;){let c=.28+.19*e(),h=Jf(l+c*.5,a+.12);if(h<.33+e()*.1){let u=h>-.13;i.fillStyle="#967359",i.fillRect(l-.018,a-.018,c+.036,.276),i.fillStyle=u?s[Math.floor(e()*s.length)]:n[Math.floor(e()*n.length)],i.beginPath(),i.roundRect(l+.008,a+.009,c-.017,.218,.03+.03*e()),i.fill(),i.strokeStyle="#ffe4b790",i.lineWidth=.019,i.beginPath(),i.moveTo(l+.021,a+.155),i.lineTo(l+.032,a+.047),i.quadraticCurveTo(l+.05,a+.019,l+.123,a+.019),i.lineTo(l+c-.043,a+.019),i.stroke();for(let d=0;d<7;d++)i.fillStyle=e()>.58?"#fff6da38":"#96695135",i.fillRect(l+.032+e()*(c-.099),a+.041+.153*e(),.031+.021*e(),.018+.015*e())}l+=c}}for(let o=0;o<3;o++){let a=1.59+o*.29,l=26+o*5;for(let c=0;c<l;c++)i.save(),i.rotate(Un*(c/l+o*.31)),i.beginPath(),i.arc(0,0,a,-an/l,an/l),i.arc(0,0,a+.294,an/l,-an/l,!0),i.closePath(),i.strokeStyle="#8f6854",i.lineWidth=.028,i.fillStyle=o===1?"#e7c4a0":s[Math.floor(e()*s.length)],i.fill(),i.stroke(),i.restore()}let r=i.getImageData(0,0,i.canvas.width,i.canvas.height);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*21;r.data[o]+=a,r.data[o+1]+=a,r.data[o+2]+=a}i.putImageData(r,0,0)}function kx(i){let e=Ah(256);e.translate(128,128);for(let t=0;t<132;t++){let n=i()*Un,s=(1-i()**2)*92,r=s*gt(n),o=s*lt(n);e.save(),e.translate(r,o),e.rotate(n+i()*.95-.475);let a=11+i()*20,l=.15*a+i()*.28*a,c=190+Math.floor(65*i());e.fillStyle="rgb("+c+","+c+","+c+")",e.beginPath(),e.moveTo(-a,0),e.bezierCurveTo(-a/2,-l*1.6,a*.6,-l,a,0),e.bezierCurveTo(a*.4,l,-a*.5,l*1.6,-a,0),e.fill(),e.restore()}return Rh(e)}var Nn=class{constructor(){this.p=[],this.n=[],this.col=[],this.uv=[],this.idx=[]}vert(e,t,n,s=1,r=0,o=0){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.col.push(n.r*s,n.g*s,n.b*s),this.uv.push(r,o)}add(e,t,n,s,r){let o=this.p.length/3,a=Oe(),l=Oe(),c=Li(s),h=e.attributes.position;for(let u=0;u<h.count;u++)a.fromBufferAttribute(h,u).multiply(n),l.fromBufferAttribute(e.attributes.normal,u).divide(n).normalize(),r&&(a.applyQuaternion(r),l.applyQuaternion(r)),this.vert(a.add(t),l,c,.82+.18*(h.getY(u)+.5));if(e.index)for(let u of e.index.array)this.idx.push(u+o);else for(let u=0;u<h.count;u++)this.idx.push(u+o)}mesh(e){let t=new St;for(let[s,r,o]of[["position",this.p,3],["normal",this.n,3],["color",this.col,3],["uv",this.uv,2]])t.setAttribute(s,new et(r,o));t.setIndex(this.idx);let n=new tt(t,new bt({vertexColors:!0,roughness:.85,...e}));return n.castShadow=n.receiveShadow=!0,n}};function $f(i){let{root:e,obstacles:t}=i,n=i.quality==="low",s=i.quality==="high",r=30265,o=()=>((r=Math.imul(48271,r)+173)>>>0)/4294967296,a=Ah(n?1024:2048);Bx(a,o);let l=new Nn,c=new Nn,h=new Nn,u=new Nn,d=new Nn,p=new Zi(1,1),x=new go(1,0),v=new qt(1,1,1),m=new Dt(1,1,1,7),f=new Dt(.14,1,1,8),g=Oe(0,1,0),_=(R,b)=>Li(R).multiplyScalar(b),y=(R=0,b=0,U=0)=>new Rn().setFromEuler(new Cn(R,b,U)),C=(R,b,U,W,j,Q,ie,Ae)=>l.add(v,Oe(R,b,U),Oe(W,j,Q),ie,Ae),w=(R,b,U,W,j,Q,ie,Ae=p,Ue=l,Xe)=>Ue.add(Ae,Oe(R,b,U),Oe(W,j,Q),ie,Xe),E=(R,b,U,W,j=m)=>l.add(j,R.clone().lerp(b,.5),Oe(U,R.distanceTo(b),U),W,new Rn().setFromUnitVectors(g,b.clone().sub(R).normalize())),P=(R,b,U,W=U)=>t.push({x:R,z:b,w:U,d:W});function M(R,b,U,W=U,j=.45){let Q=a;Q.save(),Q.translate(R,b),Q.scale(U,W);let ie=Q.createRadialGradient(0,0,0,0,0,1);ie.addColorStop(0,"rgba(53,30,23,"+j+")"),ie.addColorStop(.55,"rgba(56,34,30,"+j*.67+")"),ie.addColorStop(1,"rgba(53,48,32,0)"),Q.fillStyle=ie,Q.fillRect(-1,-1,2,2),Q.restore()}M(0,-9.3,6.4,3.3,.74);for(let R of[-1,1]){for(let b of[-1,1])for(let U of[.55,.78,1.02])P(R*gt(U)*4.55,b*lt(U)*4.55,.89,.89);M(11*R,-9.5,6,3.35,.62),M(13.5*R,2,3.4,5.5,.58)}function A(R,b,U,W){let j=h.p.length/3,Q=Oe().crossVectors(Jt(b.y)<.93?g:Oe(1,0,0),b).normalize(),ie=Oe().crossVectors(b,Q);for(let[Ae,Ue]of[[0,0],[1,0],[1,1],[0,1]])h.vert(R.clone().addScaledVector(Q,(Ae-.5)*U).addScaledVector(ie,(Ue-.5)*U),b,W,.78+Ue*.33,Ae,Ue);h.idx.push(j,j+1,j+2,j,j+2,j+3)}function O(R,b,U,W,j=1){w(R.x,R.y,R.z,b*.8,b*.68*j,b*.8,U,x,l,y(.1,o()*Un,.1));for(let Q=0;Q<W;Q++){let ie=Q*2.39996,Ae=2*(Q+.5)/W-1,Ue=Math.sqrt(1-Ae*Ae),Xe=Oe(gt(ie)*Ue,Ae,lt(ie)*Ue),Ye=R.clone().addScaledVector(Xe.clone().multiply(Oe(1,.79*j,1)),b*(.74+o()*.28));A(Ye,Xe,b*(W>23?.81:1.11)*(.89+.31*o()),_(U,(1.25+.7*Xe.y)*(.85+.52*o())))}}let B=[5475899,5540917,8956212,5148480,6855985];function ee(R,b,U,W=!1){let Q=Oe(R+.15,U*.4,b-.06);P(R,b,.64),M(R,b,1.22,1.3),E(Oe(R,-.07,b),Q,U*.046,8409138,new Dt(.63,1,1,9));for(let Ae=0;Ae<5;Ae++){let Ue=Ae*1.256;E(Oe(R,.53,b),Oe(R+.54*gt(Ue),-.02,b+.54*lt(Ue)),.12,8409138,f);let Xe=Ue+.41,Ye=U*(.19+o()*.074),rt=Oe(R+Ye*gt(Xe),U*(.6+.2*o()),b+Ye*lt(Xe)),dt=Q.clone().lerp(rt,.51);dt.y-=.233+.33*lt(Ue+U),dt.x+=lt(Ue*15+U)*.168;let nn=dt.clone().lerp(rt,.5);nn.x+=.14*gt(U+Ue),nn.z+=.11*lt(U+Ue);let jt=nn.clone().add(Oe(.45*lt(Ue+U),.52,.45*gt(Ue+U)));E(nn,jt,.047,8409138,f),E(Oe(R+.12,U*(.26+.11*o()),b),dt,U*.023,8409138),E(dt,nn,U*.017,8409138),E(nn,rt,U*.014,8409138,f),O(jt,U*.108,W?16757422:B[(Ae+1)%5],n?7:15),O(rt,U*(.14+o()*.09),W?[16752044,16745126,16762808][Ae%3]:B[Ae],n?12:29)}let ie=Oe(R-.11,U*.864,b+.04);E(Q,ie,U*.024,8409138,f),O(ie,U*.232,W?16756667:8433724,n?18:41)}for(let R of[[-7.9,4.84,5.82],[7.99,5.35,5.3,1],[-5.5,-8.2,6.6,1],[5.55,-8.15,6.5],[-15.7,-5.2,6.1],[15.6,-5,6],[-16.4,11.9,5.9],[4.97,12.7,5.77],[15.91,12.2,6.5]])ee(...R);function re(R,b,U,W){M(R,b,U*1.29,U,.57),O(Oe(R,U*.53,b),U,W||B[Math.floor(o()*5)],n?9:17)}function he(R,b,U,W){let j=.064*U,Q=Oe(R,(.195+.22*o())*U,b),ie=Oe(R,0,b),Ae=Oe(1,0,0),Ue=u.p.length/3;u.vert(ie,g,Li(2188081)),u.vert(ie.clone().addScaledVector(Ae,.017),g,Li(2646821)),u.vert(Q,g,Li(6986278)),u.idx.push(Ue,Ue+2,Ue+1);let Xe=.37+o()*.58,Ye=o()*Un,rt=Math.sqrt(1-Xe*Xe),dt=Oe(gt(Ye)*rt,Xe,lt(Ye)*rt),nn=Oe().crossVectors(dt,g).normalize(),jt=Oe().crossVectors(dt,nn);for(let kn=0;kn<5;kn++){let $n=kn*Un/5,kt=d.p.length/3;for(let[xn,li]of[[0,0],[-.57,.7],[0,1.12],[.57,.7]]){let hs=Q.clone().addScaledVector(nn,gt($n+xn)*li*j).addScaledVector(jt,lt($n+xn)*li*j).addScaledVector(dt,j*.28*li);d.vert(hs,dt,Li(W),li?1.34:.52)}d.idx.push(kt,kt+1,kt+2,kt,kt+2,kt+3)}let Sn=d.p.length/3;for(let kn=0;kn<4;kn++){let $n=an*kn/2;d.vert(Q.clone().addScaledVector(dt,.011).addScaledVector(nn,gt($n)*j*.35).addScaledVector(jt,lt($n)*j*.35),dt,Li(16761123),1.5)}d.idx.push(Sn,Sn+1,Sn+2,Sn,Sn+2,Sn+3)}let ae=[16734066,16760586,16774100,11494123,16737079];for(let[R,b,U,W]of[[-4.01,5.45,1.37,.54],[3.37,8.46,.63,.54],[-3.69,11.43,.82,.44],[-10.68,4.89,.47,.52],[10.76,4.73,.53,.48],[4.67,5.07,1.28,.48],[-7.64,-5.23,1.03,.54],[7.67,-5.26,1.46,.48],[-10.44,-.96,.62,1.02],[10.49,-.95,.64,1.04],[-2.5,-5.78,.45,.45],[2.44,-5.78,.57,.45],[-9.7,12.4,1.7,.47],[4.87,12.6,1.29,.65]]){P(R,b,U*1.43,W*1.58);for(let j=0;j<4;j++)re(R+(o()-.5)*U*1.46,b+(o()-.5)*W,.36+o()*.39);for(let j=0;j<(n?15:32);j++){let Q=o()*Un;he(R+(U+.55*o())*gt(Q),b+(W+.47*o())*lt(Q),1.2+o()*.62,ae[j%5])}}for(let R=0;R<(n?1600:s?6100:4e3);R++){let b=o()*34-17,U=o()*25-10,W=Jf(b,U);if(W<.22||U>12.92||b<-7&&U>6||b>5&&U>6||Jt(b)>12&&U<6||U<-7&&Jt(b)<10)continue;o()<.062&&he(b,U,.47+o()*.37,ae[R%5]);let j=Li(R%4===1?11323687:8170799);for(let Q=0;Q<5;Q++){let ie=o()*Un,Ae=gt(ie),Ue=lt(ie),Xe=(.064+o()*.154)*(W<.63?.68:1),Ye=u.p.length/3,rt=Oe(b+.054*Ae,0,U+.054*Ue);u.vert(rt,g,j,.42),u.vert(Oe(rt.x+Ue*.036,.004,rt.z-Ae*.036),g,j,.7),u.vert(Oe(rt.x+Ae*Xe*.62,Xe,rt.z+Ue*Xe*.62),g,j,1.53),u.idx.push(Ye,Ye+1,Ye+2)}}function le(R,b,U,W=0){let j=U*.31;for(let Q=0;Q<=U;Q++){let ie=Q*.31-j*.5,Ae=R+(W?0:ie),Ue=b+(W?ie:0),Xe=Q%6?.69+.052*gt(Q*an/3):.89;C(Ae,Xe*.5,Ue,W?.072:.177,Xe,W?.177:.072,16770227),w(Ae,Xe,Ue,W?.042:.088,.11,W?.088:.042,16771519,x)}for(let Q of[.25,.54])C(R,Q,b,W?.07:j,Q===.25?.115:.093,W?j:.07,13078620);M(R,b,W?.34:j*.6,W?j*.6:.34),b<=15&&Jt(R)<=17&&P(R,b,W?.12:j,W?j:.12)}for(let R of[-1,1])le(5.4*R,-9.6,7),le(16.8*R,10.45,24,1),le(R*12.95,13,23),le(13.89*R,-4.48,8,1);let te=2835024,ye=16101186,Re=11691058,Z=15241543;function we(R,b,U=2.7){P(R,b,.28),M(R,b,.42);for(let[W,j,Q,ie]of[[.075,.15,.205,te],[.34,.5,.114,te],[.58,.077,.128,ye],[U*.5,U,.063,te],[U-.27,.094,.112,ye],[U-.13,.119,.088,te],[U,.08,.237,te],[U+.48,.048,.308,te],[U+.42,.032,.264,ye],[U+.64,.269,.34,te]])l.add(W>U+.6?f:m,Oe(R,W,b),Oe(Q,j,Q),ie);for(let W=0;W<4;W++)C(R+gt(W*an/2)*.221,U+.214,b+lt(W*an/2)*.221,.021,.45,.021,te);w(R,U+.224,b,.22,.26,.22,16772269),w(R,U+.806,b,.084,.111,.084,ye);for(let W of[-1,1])C(R+.22*W,U-.16,b,.42,.045,.05,te),E(Oe(R+.05*W,U-.47,b),Oe(R+.39*W,U-.16,b),.023,te),w(R+W*.427,U-.162,b,.058,.072,.064,ye,x)}for(let R of[-1,1])we(R*6.47,-1.12),we(R*3.29,7.17),we(R*2.32,-5.75,2.25),we(R*2.63,12.65);let Le=[16343625,16763961,4243898,16774597,15826331];function Ge(R,b,U,W){let j=Q=>R.clone().lerp(b,Q).addScaledVector(g,-U*4*Q*(1-Q));for(let Q=0;Q<W;Q++){let ie=j(Q/W),Ae=j((Q+1)/W);if(E(ie,Ae,.011,8867893),Q===0||Q===W-1)continue;let Ue=d.p.length/3,Xe=Li(Le[Q%Le.length]),Ye=Oe(0,.15,1).normalize();d.vert(ie.clone().lerp(Ae,.144),Ye,Xe,1.03),d.vert(ie.clone().lerp(Ae,.5).add(Oe(-.058,-.344-o()*.065,.114)),Ye,Xe,.87),d.vert(ie.clone().lerp(Ae,.856),Ye,Xe),d.idx.push(Ue,Ue+1,Ue+2)}}Ge(Oe(-6.47,2.47,-1.12),Oe(-2.32,2.16,-5.75),.23,13),Ge(Oe(6.47,2.47,-1.12),Oe(2.32,2.16,-5.75),.23,13);function ge(R,b){return R.userData.dynamic=!0,b&&(R.userData.action=b),e.add(R),R}let ce=(R,b,U={})=>ge(R.mesh(U),b);for(let R of[-1,1]){let Q=function(ie,Ae,Ue,Xe,Ye,rt,dt){W.add(v,Oe(b+ie*gt(j)+Ue*lt(j),Ae,U-ie*lt(j)+Ue*gt(j)),Oe(Xe,Ye,rt),dt,y(0,j))},b=R*5.82,U=3.78,W=new Nn,j=R*.45;for(let ie=0;ie<4;ie++)Q(0,.477,ie*.144-.21,1.85,.072,.133,ie%2?Z:Re);for(let ie of[.69,.877])Q(0,ie,.229,1.85,.154,.062,Z);for(let ie of[-1,1])Q(.721*ie,.474,.245,.072,.948,.072,te),Q(.721*ie,.222,-.218,.072,.444,.072,te),Q(.72*ie,.425,0,.09,.092,.582,te);P(b,U,1.7,.72),M(b,U,1.23,.68),ce(W,"bench")}let fe=2004402,Ee=15818037,Ne=new Nn;function Ce(R,b,U,W,j,Q=m){R.add(Q,b.clone().lerp(U,.5),Oe(W,b.distanceTo(U),W),j,new Rn().setFromUnitVectors(g,U.clone().sub(b).normalize()))}for(let R of[-1,1]){for(let b of[-1,1])E(Oe(10.6+R*1.42,.04,11.6+.93*b),Oe(10.6+R*1.31,2.68,11.6),.078,fe);C(10.6+R*1.365,.93,11.6,.157,.11,1.28,Ee),w(10.6+R*1.66,2.63,11.6,.135,.135,.135,Ee);for(let b of[-1,1]){let U=.59*R+b*.286;Ce(Ne,Oe(U,0,0),Oe(U,-2.05,0),.024,9394481)}Ne.add(v,Oe(.59*R,-2.05,0),Oe(.73,.115,.422),R===1?ye:Ee)}E(Oe(8.95,2.63,11.6),Oe(12.25,2.63,11.6),.093,ye),P(10.6,11.6,3.17,1.64),M(10.6,11.6,2.45,1.47,.32);let qe=ce(Ne,"swing");qe.position.set(10.6,2.63,11.6);let We=new Nn,I=(R,b,U,W,j,Q,ie)=>We.add(v,Oe(R,b,U),Oe(W,j,Q),ie);for(let R of[9.48,8.5])for(let b of[7,8])I(R,1.11,b,.121,2.22,.121,fe),We.add(p,Oe(R,2.24,b),Oe(.112,.143,.112),ye);I(9,1.34,7.5,1.19,.134,1.18,Re);for(let R=0;R<5;R++)I(9.52,.19+R*.234,7.5,.153,.083,.93,R%2?ye:Z);for(let R of[7,8])I(8.99,2.01,R,1.13,.125,.147,Ee);We.add(new Ai(1.26,.833,4),Oe(9,2.689,7.5),Oe(1,1,1),14367522,y(0,an*.25));function Y(R){return Oe(8.48-2.65*R,1.42-1.13*R*R*(3-2*R),7.5)}for(let R=0;R<13;R++){let b=Y(R/13),U=Y((R+1)/13);We.add(v,b.clone().lerp(U,.5),Oe(b.distanceTo(U)+.026,.077,.963),ye,y(0,0,Math.atan2(U.y-b.y,U.x-b.x)));for(let W of[-1,1]){let j=Oe(0,.093,.46*W);Ce(We,b.clone().add(j),U.clone().add(j),.109,Ee)}}ce(We,"slide"),P(7.74,7.5,3.89,1.16),M(7.74,7.5,2.92,.96);let ne=ge(new tt(p,new bt({color:1678024,roughness:.22})),"slide");ne.scale.setScalar(.225),ne.visible=!1;let z=15845272,H=9019808,oe=new Nn;function J(R,b,U,W,j){oe.add(new Dt(b,U,W,32),Oe(0,R,0),Oe(1,1,1),j)}P(0,0,2.94),M(0,0,2.21,2.21,.72),J(.085,1.55,1.596,.17,H),J(.21,1.412,1.43,.17,12363909);for(let R=0;R<22;R++){let b=R*Un/22;oe.add(v,Oe(1.358*gt(b),.38,1.358*lt(b)),Oe(.347,.23,.372),_(z,.92+.22*o()),y(0,-b))}J(.522,.25,.405,.371,H),J(.767,.175,.24,.48,z),J(.945,.34,.214,.13,H),J(1.085,.678,.305,.174,z),J(1.198,.696,.704,.076,H),J(1.293,.084,.217,.204,ye);let pe=new pn;for(let R=0;R<10;R++){let b=R*.2*an+an/2,U=R%2?.132:.244;pe[R?"lineTo":"moveTo"](gt(b)*U,lt(b)*U)}pe.closePath();let Te=new bs(pe,{depth:.107,bevelEnabled:!0,bevelSegments:2,bevelSize:.039,bevelThickness:.028});oe.add(Te,Oe(0,1.622,-.045),Oe(1,1,1),ye),ce(oe,"fountain");let Me=new Nn;for(let[R,b]of[[.365,1.245],[1.239,.678]])Me.add(new Dt(b,b,.032,44),Oe(0,R,0),Oe(1,1,1),4378577);let T=(R,b)=>{let U=R*Un/10,W=.454+b*.657;return Oe(gt(U)*W,1.24+.58*b-1.46*b*b,lt(U)*W)};for(let R=0;R<10;R++)for(let b=0;b<10;b++)Ce(Me,T(R,b/10),T(R,(b+1)/10),.023,9829119);ce(Me,"fountain",{roughness:.14,metalness:.34,emissive:1066069});let S=new Yi(new Zi(.029,0),new Xt({color:13171967}),n?20:60);S.frustumCulled=!1,ge(S,"fountain");let $=[];for(let R=0;R<3;R++){let b=ge(new tt(new mn(1,.014,4,38),new Xt({color:14942207,transparent:!0,opacity:.45,depthWrite:!1})),"fountain");b.position.y=.389,b.rotation.x=an/2,$.push(b)}for(let R=0;R<39;R++){let b=R*Un/39,U=56+14*o(),W=10+o()*14,j=gt(b)*U,Q=lt(b)*U;w(j,-4.74,Q,13+12*o(),W,16+10*o(),R%2?8761224:7379336,p,c,y(.13,b,.05)),W>19&&(w(j,-1,Q,9,W*.91,11,10201006,x,c),w(j,W*.682,Q,4.96,W*.182,5.77,16775400,x,c))}for(let R=0;R<2;R++)for(let b=0;b<38;b++){let U=b*Un/38+.074*R,W=33+o()*4+R*6,j=W*gt(U),Q=W*lt(U);if(Q>18&&R===0&&Jt(j)<16)continue;let ie=3.3+o()*6.3;w(j,-1,Q,6+o()*5,ie*.72,6+o()*3,R?8759108:9618761,p,c);for(let Ae=0;Ae<3;Ae++){let Ue=j+o()*4-2,Xe=Q+o()*4-2,Ye=ie*.5+2+o()*4;if(o()<.46)for(let rt=0;rt<3;rt++)c.add(f,Oe(Ue,Ye*(.52+rt*.197),Xe),Oe(2.2-rt*.44,Ye*.46,2.2-rt*.44),_(3240530,.86+rt*.164));else w(Ue,Ye*.53,Xe,2.8,Ye*.57,2.8,B[Ae+1],p,c)}}for(let R=0;R<60;R++){let b=R*Un/60,U=(18.7+1.2*o())/ts(Jt(gt(b)),Jt(lt(b))),W=gt(b)*U,j=lt(b)*U;if(j>12)continue;let Q=1.1+1.8*o();if(n?w(W,.08,j,2,Q,2,B[R%5],p,c):O(Oe(W,.3,j),2.28,B[R%5],22,Q*.59),R%3===0){let ie=W*1.12,Ae=j*1.125,Ue=5+3*o();c.add(m,Oe(ie,Ue*.5,Ae),Oe(.29,Ue,.3),7358513);for(let Xe=0;Xe<4;Xe++){let Ye=R*1.11+Xe*Un/4,rt=R%12===0?[15242389,16756663,16751791,15304094][Xe]:B[(R+Xe)%5],dt=Oe(ie+gt(Ye)*1.37,Ue+.79*lt(R+Xe*.88),Ae+lt(Ye)*1.32);n?w(dt.x,dt.y,dt.z,2.1,2.24,2.1,rt,p,c):O(dt,2.44,rt,32,1.28)}}}if(!n)for(let R=0;R<54;R++){let b=3.74*R/53-.3,U=24*gt(b),W=-24*lt(b),j=4+o()*8;if(!(Math.abs(U)<18&&W>-18))for(let Q=0;Q<5;Q++){let ie=2.14-Q*.346;c.add(f,Oe(U,j*(.288+.155*Q),W),Oe(ie,j*.36,ie),_(R%3?2122576:3761971,.76+.155*Q))}}let ue=Ah(512);ue.fillStyle="#73cae1",ue.fillRect(0,0,512,512);for(let R=0;R<340;R++){let b=o()*512,U=o()*512,W=ue.createRadialGradient(b,U,0,b,U,56);W.addColorStop(0,R%2?"#1176a52f":"#d4ffff3a"),W.addColorStop(1,"#6acfe000"),ue.fillStyle=W,ue.fillRect(b-56,U-56,112,112)}for(let R=0;R<800;R++)ue.fillStyle=R%3?"#f4fffd65":"#1ba6c733",ue.fillRect(o()*512,o()*512,5+23*o(),.62+1.3*o());let Se=Rh(ue);Se.wrapS=Se.wrapT=Wi,Se.repeat.set(7,12);let _e=ge(new tt(new vn(95,95),new bt({map:Se,bumpMap:Se,bumpScale:.32,color:4505047,roughness:.145,metalness:.36,envMapIntensity:1.1})));_e.rotation.x=-an/2,_e.position.set(0,-.69,0);for(let R of[-1,1])for(let b=0;b<32;b++){let U=b*1.32-20,W=R*(19.79+.67*o());for(let[j,Q]of[[U,W],[W,U]])Q<13&&w(j,-.57,Q,1.36,.61+o()*.59,1.36,b%4?8631369:10198411,x,c)}let He=new vn(40,40,72,72);He.rotateX(-an/2);let Ie=He.attributes.position;for(let R=0;R<Ie.count;R++){let b=Ie.getX(R),U=Ie.getZ(R),W=ts(Jt(b),Jt(U));U>13.34?Ie.setY(R,-2.5):W>17.4&&Ie.setY(R,(W-17.4)*(.06+.14*lt(b*.73+U*.7))-(W>19?.51:0))}He.computeVertexNormals(),P(7.99,15,22.02,3.28),P(-14.5,15,11.1,3.28);for(let R=-20;R<20;R++)(R<-9||R>-4)&&w(R,-.42,13.36+.22*o(),.85,.53,.75,R%3?10195592:11312783,x,c);let Ve=Rh(a),N=new tt(He,new bt({map:Ve,roughness:.87,bumpMap:n?null:Ve,bumpScale:.046}));N.receiveShadow=!0,N.userData.terrain=!0,N.userData.dynamic=!0,e.add(N);let F=c.mesh({});F.castShadow=!1,F.receiveShadow=!1,e.add(l.mesh({}),F,h.mesh({map:kx(o),alphaTest:.41,side:Kt}),u.mesh({side:Kt}),d.mesh({side:Kt}));let k=[];for(let R=0;R<(n?3:8);R++){let b=new Nn;for(let W of[-1,1]){let j=[16744480,6978298,16762422,16409994][R%4];b.add(x,Oe(W*.075,.01,.023),Oe(.093,.017,.067),j),b.add(x,Oe(W*.051,0,-.056),Oe(.047,.015,.051),j),b.add(x,Oe(W*.112,.024,.023),Oe(.025,.01,.02),2365732)}let U=ce(b,null,{emissive:4792834});U.castShadow=!1,k.push(U)}let V=0,X={swing:-10,slide:-10,fountain:-10};i.play=R=>{Object.hasOwn(X,R)&&(X[R]=V)};let q=new ht;return R=>{V=R,Se.offset.x=.017*R,Se.offset.y=.004*R;let b=Math.max(0,1-(R-X.swing)/6);qe.rotation.x=lt(2.73*R)*.033+lt((R-X.swing)*3.12)*b*.53;let U=(R-X.slide)*.52;if(ne.visible=U<1.23,ne.visible){let j=Math.min(1,U*U*1.65);if(ne.position.copy(Y(j)),ne.position.y+=.242,j===1){let Q=U-.779;ne.position.x-=3.9*Q,ne.position.y=.225+Math.abs(gt(Q*14))*.297*(1-Q/.45)}}let W=ts(0,1-(R-X.fountain)/2.75);for(let j=0;j<S.count;j++){let Q=(j*.61803+R*(.84+j%3*.12))%1,ie=T(j%10,Q);ie.y+=.12+lt(an*Q)*(.38+.16*lt(j*17)+W*1.55),S.setMatrixAt(j,q.makeTranslation(ie.x,ie.y,ie.z))}S.instanceMatrix.needsUpdate=!0;for(let j=0;j<$.length;j++){let Q=(j/3+R*.578)%1;$[j].scale.setScalar(.48+.742*Q),$[j].material.opacity=.58*(1-Q)}for(let j=0;j<k.length;j++){let Q=k[j],ie=R*(.52+j*.038)+j*5.18;Q.position.set((j%2?1:-1)*(4.4+1.75*gt(ie)),.97+.31*lt(ie*3.5),5.44-j%3*4+1.28*lt(ie)),Q.scale.x=.62+.36*lt(ie*29),Q.rotation.set(.18*gt(R*2),-ie,.69*lt(R*6+j))}}}var Ch=G,Ot=Math.PI,Ur=Ot*2,zx=new qt,Hx=new vn,Vx=new Ht(1,8,5),Gx=new Zi(1,0),Ih=new Map,Dr=new Map;function Kf(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function mi(i,e,t=null,n={}){if(!Ih.has(i)){let s=new bt({color:e,roughness:.82,...n});if(t){let r=document.createElement("canvas");r.width=512,r.height=512,t(r.getContext("2d"),Kf(3501+i.length));let o=new ni(r);o.colorSpace=Gt,o.anisotropy=4,o.wrapS=o.wrapT=Wi,s.map=o}Ih.set(i,s)}return Ih.get(i)}function ut(i){return mi(i,i)}function Bt(i,e=0,t=0,n=0,s=0){let r=new Mt;return r.position.set(e,t,n),r.rotation.y=s,i.add(r),r}function Xn(i,e,t,n=0,s=0,r=0){let o=new tt(e,t);return o.castShadow=o.receiveShadow=!0,o.position.set(n,s,r),i.add(o),o}function De(i,e,t,n,s,r,o,a){let l=Xn(i,zx,e,t,n,s);return l.scale.set(r,o,a),l}function Us(i,e,t,n,s,r,o){let a=Xn(i,Hx,e,t,n,s);return a.scale.set(r,o,1),a}function Nt(i,e,t,n,s,r,o=r,a=r,l=!1){let c=Xn(i,l?Gx:Vx,e,t,n,s);return c.scale.set(r,o,a),c}function ln(i,e,t,n,s,r,o,a=1,l=12){let c=a+"_"+l;Dr.has(c)||Dr.set(c,new Dt(a,1,1,l));let h=Xn(i,Dr.get(c),e,t,n,s);return h.scale.set(r,o,r),h}function Wx(i,e,t,n,s,r=s){let o=new Ch(...t),a=new Ch(...n).sub(o),l=De(i,e,0,0,0,s,a.length(),r);return l.position.copy(o).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new Ch(0,1,0),a.normalize()),l}function Ns(i,e,t,n,s,r,o,a=Ur){let l=[r,o,a].join();return Dr.has(l)||Dr.set(l,new mn(r,o,5,a===Ur?22:12,a)),Xn(i,Dr.get(l),e,t,n,s)}function Lr(i,e){let t=i.createLinearGradient(0,0,0,512);e.forEach((n,s)=>t.addColorStop(s/(e.length-1),n)),i.fillStyle=t,i.fillRect(0,0,512,512)}function Fs(i,e,t,...n){i.strokeStyle=e,i.lineWidth=t,i.beginPath(),i.moveTo(n[0],n[1]);for(let s=2;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.stroke()}function Vo(i,e,t=2400){for(let n=0;n<t;n++)i.fillStyle=e()<.45?"#67351420":"#fffff728",i.fillRect(e()*512,e()*512,1+e()*3,1+e()*4)}function Xx(i){return mi("timber"+i,i,(e,t)=>{Lr(e,["#dbbca4","#ffe5d0","#f0cdb4"]);for(let n=0;n<120;n++){let s=t()*512,r=t()*514;e.lineWidth=1+t()*6,e.strokeStyle=t()<.43?"#ffefe034":"#692b151d",e.beginPath(),e.moveTo(s,r-168),e.bezierCurveTo(s+t()*20,r-65,s-5,r,s+t()*20,r+220),e.stroke()}Vo(e,t,800)})}function qx(i){return mi("render"+i,i,(e,t)=>{Lr(e,["#c39882","#ffeddb","#fff","#fffbef","#dfb89b"]);for(let n=0;n<1900;n++)e.fillStyle=t()<.5?"#ffeedd23":"#a75a2810",e.beginPath(),e.arc(t()*512,t()*512,t()*9,0,Ur),e.fill();Vo(e,t,4400)})}function Ho(){return mi("ashlar",16777215,(i,e)=>{i.fillStyle="#9b7763",i.fillRect(0,0,512,512);for(let t=0;t<5;t++)for(let n=-1;n<=9;n++){let s=(n+t%2*.5)*512/9,r=t*512/5;i.beginPath(),i.roundRect(s+1,r+3,55,97,7),i.fillStyle=["#dbac86","#c7906d","#eac4a0","#d5ac8d"][e()*4|0],i.fill(),Fs(i,"#faeccaab",5,s+5,r+8,s+51,r+8),Fs(i,"#9a604470",6,s+7,r+94,s+51,r+94)}Vo(i,e)})}function Yx(i){return mi("shingle"+i,i,(e,t)=>{e.fillStyle="#6a514e",e.fillRect(0,0,512,512);for(let n=-1;n<12;n++)for(let s=-1;s<16;s++){let r=(s+.5*(n%2))*32,o=512*n/12,a=512/12+7,l=e.createLinearGradient(0,o,0,o+a),c=t()*13;l.addColorStop(0,"hsl(28 12% "+(62+c)+"%)"),l.addColorStop(.58,"hsl(29 20% "+(83+c)+"%)"),l.addColorStop(.93,"hsl(30 12% "+(71+c)+"%)"),l.addColorStop(1,"#fffafa"),e.fillStyle=l,e.beginPath(),e.roundRect(r+.7,o,30.7,a,[0,0,8,8]),e.fill(),Fs(e,"#fffcdda2",1.6,r+4,o+8,r+4,o+a-7)}Vo(e,t,2e3)},{roughness:.65})}function ns(i){return mi(i,16777215,(e,t)=>{if(i==="leaf"){Lr(e,["#ace3db","#7fc5c0","#589691","#296358"]);for(let s=0;s<34;s++){let r=t()*512,o=245+t()*270;Fs(e,"#347460",5,r,o,r+25,512),e.fillStyle=["#31846c","#6ba854","#99c771","#46734d"][t()*4|0],e.beginPath(),e.ellipse(r,o,29,60,t()*2-1,0,Ur),e.fill()}}else if(i==="warm"){Lr(e,["#9d554c","#ffd994","#ffeab2","#f59954"]);for(let s=0;s<=512;s+=15)e.fillStyle="#f08d4822",e.fillRect(s,0,5,512)}else Lr(e,["#424c69","#789fbd","#c4e5ea","#8baead"]);for(let s=0;s<4;s++)Fs(e,"#ffffff36",s%2?15:62,s*154-100,0,s*154-441,512);let n=e.createLinearGradient(0,0,512,0);n.addColorStop(0,"#532f3f66"),n.addColorStop(.15,"#532f3f00"),n.addColorStop(.87,"#532f3f00"),n.addColorStop(1,"#532f3f77"),e.fillStyle=n,e.fillRect(0,0,512,512)},{roughness:.26,metalness:.08,emissive:i==="warm"?16747310:4220577,emissiveIntensity:i==="warm"?.38:.07})}function Zx(i,e,t,n,s,r){let o=new St;o.setAttribute("position",new et([-n/2,0,0,n/2,0,0,0,s,0],3)),o.setAttribute("uv",new et([0,0,1,0,.5,1],2)),o.computeVertexNormals(),Xn(i,o,e,0,t,r)}function Yl(i,e,t,n,s,r,o,a,l){let c=Math.atan2(r,n*.5),h=Math.hypot(r,n*.5);for(let u of[1,-1]){let d=Bt(i,0,0,u>0?0:-s,u>0?0:Ot);Zx(d,o,t,n,r,.009),De(d,a,0,t,.032,n,.15,.14);for(let f of[-1,1]){let g=n*.25*f,_=De(d,a,g,t+r*.5,.285,h/.99+.58,.225,.24);_.rotation.z=-f*c,De(d,l,g,t+r*.5+.082,.414,h+.57,.057,.055).rotation.z=-f*c,De(d,a,f*n*.416,t-.108,.076,.146,.31,.36)}let p=u*n*.25;De(i,a,p,t+r*.5,-s*.5,h+.64,.14,s+.64).rotation.z=-u*c;let x=Bt(i,0,t+r,-s*.5,-u*Ot/2),v=Bt(x,0,0,0,Ot),m=Us(v,e,0,-(h+.32)*Math.sin(c)*.5+.11,(h+.32)*Math.cos(c)*.5,s+.74,h+.42);m.rotation.x=c-Ot*.5,De(i,l,u*(n*.5+.29*Math.cos(c)),t-.29*Math.sin(c),-s*.5,.135,.16,s+.71)}ln(i,e,0,t+r+.106,-s*.5,.133,s+.87,1,9).rotation.x=Ot/2}function Zl(i,e,t,n,s,r){let o=ut(11491638),a=ut(13005636);De(i,a,e,t,n,s,.21,.28),De(i,o,e,t+.078,n,s+.042,.083,.337);for(let l=0,c=Math.max(4,Math.round(s*4));l<c;l++){let h=e+s*(l+.52)/c-s*.5,u=t+.175+r()*.093;Nt(i,ut(l%2?5407285:7905845),h,u,n,.28,.19,.23,!0);let d=ut([15942247,16753307,16764233,16775110][Math.floor(4*r())]);for(let p=0;p<3;p++)Nt(i,d,h+r()*.21-.095,u+r()*.148,n+.16+r()*.043,.057,.059,.055,!0);if(l%3===2)for(let p=0;p<4;p++)Nt(i,ut(5412178),h+.053*Math.sin(p*3),u-p*.101,n+.186,.091,.105,.064,!0)}}function Pr(i,e,t,n,s,r,o,a,l){let c=Bt(i,e,t,.045);De(c,r,0,0,0,n+.15,s+.17,.143),Us(c,ns(l),0,0,.075,n,s);for(let h of[-1,1])De(c,o,h*(n/2-.013),0,.096,.064,s,.066),De(c,o,0,h*(s/2-.014),.092,n,.055,.059);De(c,o,0,.092,.1,n,.05,.048),De(c,o,0,0,.102,.054,s,.05),De(c,r,0,-s/2-.09,.051,n+.36,.13,.32),l!=="leaf"&&a()>.4&&Zl(c,0,-s/2,.244,n+.04,a)}function Jl(i,e,t,n,s,r,o){let a=Bt(i,e,t,n);Xn(a,new ii(s,24),o),Ns(a,r,0,0,.025,s,.099),Ns(a,ut(16766106),0,0,.063,s*.88,.027);for(let l=0;l<4;l++)De(a,r,0,0,.036,.045,s*1.86,.042).rotation.z=l*Ot/4;Nt(a,ut(16759608),0,0,.061,s*.173,s*.173,.09)}function jf(i,e,t,n,s,r){let o=ut(4468025);De(i,o,0,.891,.116,1.35,1.782,.027),Xn(i,new ii(.666,24,0,Ot),o,0,1.765,.105);let a=Bt(i,-.665,0,.163);i.userData.door=a,a.userData.action="enter:"+r;let l=Bt(a,.665,0,0);De(l,e,0,.886,0,1.33,1.77,.123),Xn(l,new ii(.665,24,0,Ot),e,0,1.765,.061);for(let c of[-1,1])De(i,t,c*.72,.904,.077,.139,1.82,.27),De(i,n,c*.796,.875,.081,.06,1.75,.234),De(i,n,c*.746,.17,.082,.26,.34,.325),De(i,n,c*.75,1.746,.085,.275,.115,.32),De(l,t,c*.268,.469,.063,.48,.686,.039),De(l,e,c*.268,.472,.087,.413,.607,.039);Ns(i,t,0,1.768,.113,.714,.093,Ot),Ns(i,n,0,1.768,.124,.826,.055,Ot),De(i,n,0,2.556,.143,.21,.248,.21),Jl(l,0,1.53,.069,.402,s,ns("warm")),Nt(l,s,.492,.972,.165,.088),De(i,Ho(),0,.045,.17,1.814,.09,.56)}function Jx(i,e,t,n){let s=ut(11359542),r=Ho();De(i,r,e,t-1.07,n,.654,2.24,.645),De(i,s,e,t,n,.76,.23,.74);for(let o of[-1,1])ln(i,s,e+o*.176,t+.267,n,.126,.393),ln(i,r,e+o*.176,t+.433,n,.146,.092)}function Qf(i,e,t,n,s,r,o){let a={pier:"#215982",market:"#944028",home:"#227977",bakery:"#903d42",greenhouse:"#146453",library:"#273765"}[e],l=mi("sign"+e,16777215,(c,h)=>{c.fillStyle=a,c.fillRect(0,0,512,512),Vo(c,h,720),c.strokeStyle="#ffc674",c.lineWidth=4,c.beginPath(),c.roundRect(6,19,500,474,[43]),c.stroke(),c.save(),c.translate(256,252),c.scale(1,4.36),c.font='bold 84px Georgia,"Noto Serif","DejaVu Serif",serif',c.textAlign="center",c.textBaseline="middle",c.fillStyle="#421c22",c.fillText(t,1,6,409),c.fillStyle="#fff4ca",c.fillText(t,0,0,409);for(let u of[-1,1])c.fillStyle="#ffd18d",c.beginPath(),c.moveTo(u*222,-10),c.lineTo(u*215,0),c.lineTo(u*222,10),c.lineTo(u*229,0),c.fill();c.restore()},{emissive:16760441,emissiveIntensity:.055});De(i,r,0,n,.186,s+.098,.754,.25),Us(i,l,0,n,.314,s,.68);for(let c of[-1,1])De(i,o,0,n+c*.363,.205,s+.134,.044,.283)}function ed(i,e,t,n){let s=ut(5849399),r=ut(11236681);De(i,s,e,t+.13,.21,.077,.076,.43),ln(i,n,e,t-.053,.37,.137,.32,1,6),ln(i,r,e,t+.157,.37,.217,.148,.3,6);for(let o of[-1,1])ln(i,s,e,t-.049+o*.159,.37,.155,.045,1,6),De(i,s,e+o*.109,t-.049,.43,.021,.34,.021);Nt(i,r,e,t-.274,.37,.058,.088,.058,!0)}function $x(i,e,t,n,s){let r=ut(16770742),o=Bt(i,e,2.45,.132);for(let a=0;a<11;a++){let l=t/11,c=(a-5)*l,h=a%2?r:n;De(o,h,c,-.159,.368,l+.001,.05,.86).rotation.x=.397,De(o,h,c,-.355,.753,l,.134,.047),Xn(o,new ii(l*.5,9,Ot,Ot),h,c,-.418,.777),a%2&&Nt(o,s,c,-.528,.695,.045,.052,.045,!0)}}function Kx(i,e,t,n,s,r){let o=Bt(i,e,1.391,.054);De(o,n,0,0,.034,2.17,1.887,.115),Us(o,ns("warm"),0,0,.103,2,1.716);for(let a of[-1,1])De(o,n,a*1.026,0,.219,.101,1.736,.353),De(o,s,a*.408,.69,.313,.058,.417,.09);De(o,s,0,.478,.318,2.08,.055,.093),De(o,s,0,-.989,.199,2.38,.169,.519),De(o,n,0,-.934,.207,2.26,.096,.56);for(let a=0;a<2;a++){let l=a*.62-.868;if(De(o,n,0,l,.197,2.063,.084,.41),t==="library")for(let c=0;c<13;c++){let h=.306+.203*Math.sin(c*7.97)**2,u=(c-6)*.142;De(o,ut([5338753,11093809,12683316,5133955,10375494][(c+a)%5]),u,l+h/2+.046,.226,.14,h,.245),De(o,s,u,l+h*.84,.354,.122,.032,.012)}else for(let c=0;c<4;c++){let h=(c-1.5)*.455;if(ln(o,s,h,l+.066,.24,.225,.056,1,10),t==="market"||t==="pier"){let u=ut(t==="pier"?5289665:[16670800,5029273,16759878,13465769][c]);Nt(o,u,h,l+.214,.256,.181,.162,.15),Ns(o,s,h,l+.214,.38,.089,.019)}else if(a===0){Nt(o,ut(12541729),h,l+.225,.25,.223,.154,.136);for(let u=-1;u<=1;u++)Nt(o,ut(16759367),h+u*.093,l+.312,.314,.032,.055,.059,!0).rotation.z=-.42}else ln(o,ut(c%2?16294246:16093602),h,l+.165,.238,.142,.168,1.17,9),Nt(o,s,h,l+.278,.238,.165,.116,.16),Nt(o,ut(15218482),h,l+.388,.238,.054,.068,.049,!0)}}$x(i,e,2.339,ut(t==="market"?2198659:t==="pier"?3434136:t==="library"?5010319:15967539),r)}function jx(i,e,t,n,s){let r=mi("hours",16777215,(o,a)=>{Lr(o,["#f2d8a7","#fff8d7","#f3c994"]),o.translate(256,256);for(let l=0;l<12;l++)Fs(o,"#60403c",16,0,-202,0,-170),o.rotate(Ot/6);Fs(o,"#5e453c",26,-81,-117,0,0,128,-61),o.fillStyle="#a15a3d",o.beginPath(),o.arc(0,0,25,0,Ur),o.fill()});Xn(i,new ii(.563,24),r,0,e,t),Ns(i,n,0,e,t,.614,.085),Ns(i,s,0,e,t+.033,.548,.036)}function Qx(i,e,t,n,s,r,o,a,l){ln(i,s,e,6.78*.5,t,n,6.78,1,16);for(let u of[.34,3.025,5.1,6.78-.228,6.78])ln(i,o,e,u,t,n*1.063,.152,1,16);for(let u=0;u<8;u++){let d=u*Ot/4,p=Bt(i,e+Math.sin(d)*n,5.907,t+Math.cos(d)*n,d);De(p,o,0,0,-.019,.55,1.1,.083),Us(p,ns("warm"),0,0,.03,.395,.964),De(p,o,0,0,.046,.05,.982,.042),De(p,o,0,.095,.046,.442,.047,.056)}ln(i,a,e,6.78+.105,t,n*1.288,.067,1,16);for(let u=0;u<7;u++){let d=n*1.326*(7-u)/7;ln(i,r,e,6.78+.32+u*.34,t,d,.395,(6-u)/(7-u),16)}ln(i,a,e,6.78+2.77,t,.045,.869),Nt(i,a,e,6.78+2.573,t,.145);let h=Bt(i,e+.382,6.78+3.02,t);De(h,ut(15294273),0,0,0,.702,.383,.034),Nt(h,l,-.099,0,.033,.081,.081,.02);for(let u=0;u<2;u++)De(h,ut(15294273),.385,u?.103:-.103,0,.242,.187,.034).rotation.z=u?.11:-.11}function td(i,e,t,n,s){let r=ut(13264194),o=ut(9652273);ln(i,r,e,t+.247,n,.216,.47,1.41),ln(i,o,e,t+.461,n,.327,.09);let a=.46+s()*.354;for(let l=0;l<6;l++){let c=l*Ur/6;Nt(i,ut(l%2?7251270:4950864),e+.142*Math.sin(c),t+.517+a*.31,n+.134*Math.cos(c),.183,a*.628,.192,!0).rotation.set(Math.cos(c)*.561,0,-Math.sin(c)*.561),Nt(i,ut(l%2?16764241:16741493),e+.206*Math.sin(c),t+.439+a*.944,n+.206*Math.cos(c),.091,.083,.093,!0)}}function e_(i,e){let{trim:t,gold:n,cream:s,r,light:o,tile:a}=e,l=ns("leaf"),c=ut(8766908),h=ut(2582383),u=4.886;De(i,Ho(),0,.418,-3,7.42,.836,5.7),De(i,l,0,1.929,-3,7.29,3.189,5.57);for(let d of[-1,1]){let p=Bt(i,0,0,d>0?-.106:-5.894,d>0?0:Ot);for(let _=-4;_<=4;_++)De(p,t,_*.91,1.84,0,.118,3.68,.163),De(p,s,_*.91,3.34,.018,.181,.16,.194),_!==4&&(Us(p,l,(_+.5)*.91,2.14,-.018,.915,2.594),De(p,c,(_+.5)*.91,2.168,0,.046,2.596,.067));for(let _ of[.842,2.469,3.477])De(p,t,0,_,.017,7.452,.11,.136),De(p,s,0,_+.051,.043,7.52,.057,.17);let x=Bt(i,d*3.687,0,-3,d*Ot/2);for(let _=-3;_<=3;_++)De(x,t,_*.95,1.76,0,.11,3.573,.16),_<3&&Us(x,l,(_+.5)*.95,2.14,-.017,.967,2.6);for(let _ of[.823,2.458,3.469])De(x,t,0,_,0,5.764,.122,.193);let v=Bt(i,d*2.59,4.087,-3,d*Ot/2),m=Bt(v);m.rotation.x=-.994,De(m,l,0,0,0,6.042,2.835,.146);for(let _=-4;_<=4;_++)De(m,t,_*.75,0,.048,.075,2.944,.157);for(let _ of[-1.391,-.21,1.391])De(m,t,0,_,.069,6.157,.104,.165);let f=Bt(p,d*2.579,3.52,.012),g=new pn;g.moveTo(-d*1.149,0),g.lineTo(d*1.059,0),g.lineTo(-d*1.149,1.366),g.closePath(),Xn(f,new Ri(g),c),Wx(f,h,[-d*1.149,1.366,.023],[d*1.125,0,.023],.143)}De(i,l,0,2.515,-2.874,3.23,5.03,5.728),Yl(i,a,u,3.253,5.79,1.648,c,t,n);for(let d of[-1,1])De(i,t,d*1.582,2.467,.09,.192,4.982,.245),De(i,s,d*1.582,.391,.103,.315,.782,.391),De(i,s,d*1.582,4.77,.125,.31,.221,.32),td(i,2.57*d,.02,.332,r),Zl(i,2.708*d,.69,.032,1.77,r),ed(i,1.59*d,2.013,o);De(i,t,0,1.61,.024,2.907,3.221,.076),jf(i,ut(4499589),t,s,n,"greenhouse"),Jl(i,0,4.094,.141,.62,s,ns("warm")),Qf(i,"greenhouse","Glasshouse lab",3.088,3.963,t,n);for(let d=-3;d<=3;d++)ln(i,n,0,u+1.99,d*.91-2.865,.041,.58),Nt(i,n,0,u+2.287,d*.91-2.865,.082,.082,.082,!0)}function nd(i){let e=new Mt;e.name=i+" facade";let[t,n,s,r,o]={bakery:[14573622,16763780,8929581,2392188,"Sunrise bakery"],library:[4217743,16769709,4146271,9982255,"Harbor library"],home:[12732203,16772552,7815466,4488619,"Hill cottages"],pier:[3430266,14065257,6700333,1665409,"Penguin pier"],market:[12076602,16757393,9324601,3839890,"Pawprint market"],greenhouse:[3780002,10410419,2645339,3377268,"Greenhouse"]}[i],a=Kf(343+r),l=qx(n),c=Xx(s),h=Yx(t),u=ut(16768938),d=mi("brass",15969590,null,{metalness:.23,roughness:.44}),p=mi("lamp",16773033,null,{emissive:16759890,emissiveIntensity:1.4});if(i==="greenhouse")return e_(e,{r:a,wall:l,trim:c,cream:u,gold:d,light:p,tile:h}),e;let x=i==="library",v=i==="bakery",m=i==="home",f=i==="pier"?3.61:i==="market"?4.11:m?3.57:x?5.94:4.91,g=7.286,_=5.748;De(e,l,0,f*.5,-_*.5,g,f,_);for(let y of[1,-1]){let C=Bt(e,0,0,y>0?0:-_,y>0?0:Ot);De(C,Ho(),0,.22,.029,g+.125,.46,.139),De(C,c,0,.485,.048,g+.16,.104,.147);for(let E of[-1,1])De(C,c,E*(g*.5-.049),f*.5,.018,.17,f,.176),De(C,c,E*1.067,1.459,.041,.132,2.918,.127),y<0&&Pr(C,E*2.238,1.59,1.36,1.495,c,u,a,"sky");let w=Bt(e,y*g*.5,0,-_*.5,y*Ot*.5);De(w,Ho(),0,.22,.02,_,.461,.108),De(w,c,0,.482,.04,_,.117,.117),De(w,c,0,f-.108,.026,_,.18,.135),De(w,c,0,1.453,.043,.135,2.903,.124);for(let E of[-1,1])Pr(w,E*1.376,1.621,1.364,1.48,c,u,a,E>0?"warm":"sky"),f>4&&Pr(w,E*1.376,f-1.155,.942,1.213,c,u,a,"sky");f>4&&De(w,c,0,2.813,.029,_,.163,.156)}if(x){Yl(e,h,f,g,_,3.271,l,c,d),Qx(e,3.061,-1.518,.889,l,h,c,d,p),Jl(e,0,f+.963,.108,.81,c,ns("warm"));for(let y=-1;y<=1;y++)Pr(e,y*2.195,4.535,1.45,1.808,c,u,a,"warm");for(let y of[-1,1]){De(e,c,y*1.074,4.383,.079,.154,2.93,.212);for(let C=0;C<3;C++){let w=y*(.824+C*.763);De(e,c,w,f+.176,.034,.124,.923,.103)}De(e,c,y*2.5,f+.468,.019,.121,.966,.17).rotation.z=y*.79}De(e,c,0,f+2.463,.041,.167,1.477,.111),De(e,d,0,3.186,.053,g+.18,.076,.091)}else{let y=Bt(e,g*.5,0,-_*.5,Ot/2);Yl(y,h,f,_,g,m?2.838:2.243,l,c,u);let C=m?-1.64:0,w=m?2.34:2.045,E=m?3.746:3.038,P=Bt(e,C,0,.112);if(De(P,l,0,f-.199,-w*.5,E,.412,w),Yl(P,h,f,E,w,m?2.237:1.855,l,c,u),De(P,c,0,f-.168,.033,E,.361,.125),v){jx(P,f+.684,.12,c,d);for(let M of[-1,1]){Pr(e,M*2.39,3.819,1.168,1.205,c,u,a,"sky");for(let A of[-1,1]){De(e,ut(3709843),M*2.39+A*.797,3.8,.112,.312,1.305,.095);for(let O of[3.425,4.16])De(e,c,M*2.39+A*.797,O,.17,.303,.071,.054)}}De(e,c,0,4.064,.065,2.538,.163,.118);for(let M of[-1,1])De(e,c,M*.91,4.044,.095,.146,1.725,.145)}else{if(i==="market"){Nt(e,u,0,4.46,.28,.94,.94,.14),Nt(e,c,0,4.27,.43,.44,.32,.052);for(let M of[-1,1])for(let A of[0,1])Nt(e,c,M*(.21+A*.32),4.87-.21*A,.43,.137,.19,.048).rotation.z=-M*.32}else Jl(P,0,f+.77,.095,.601,c,ns("warm"));Zl(P,0,f+.051,.228,1.289,a);for(let M of[-1,1])De(P,c,M*.931,f+.371,.034,.131,.899,.162)}Jx(e,m?2.31:-2.495,f+3.117,-3.337)}De(e,c,0,2.823,.074,g+.247,.191,.176);for(let y of[-1,1]){if(ed(e,1.064*y,1.99,p),m){Pr(e,y*2.342,1.671,1.371,1.521,c,u,a,y<0?"warm":"sky");for(let C of[-1,1]){De(e,ut(4815252),y*2.342+C*1.013,1.664,.112,.39,1.631,.11);for(let w=0;w<8;w++)De(e,ut(7909829),y*2.342+C*1.013,1.01+.183*w,.169,.317,.08,.039)}Zl(e,y*2.345,.654,.226,1.781,a)}else Kx(e,y*2.355,i,c,u,p);for(let C=0;C<3;C++){let w=y*(3.414-.232*C);De(e,c,w,2.861,.088,.088,.317,.321)}td(e,y*3.481,0,.343,a)}if(jf(e,ut(r),c,u,d,i),Qf(e,i,o,m?2.977:3.023,m?3.17:3.85,c,d),v)for(let y of[-1,1]){let C=Bt(e,y*.344,4.021,.218);Nt(C,ut(15304483),0,0,0,.152,.513,.142).rotation.z=-y*.53;for(let w=-1;w<=1;w++)Nt(C,u,y*w*.091,w*.172,.116,.12,.033,.039).rotation.z=-y*.38}return e}function id(i){let e=new Mt,t=Math.PI,n=2*t,s=i==="bakery",r=i==="greenhouse",o=i==="library",a=i==="home",l={pier:2260116,market:11355458,bakery:12012355,library:2185080,greenhouse:2720360,home:3178384}[i],c={pier:10344671,market:15983275,bakery:16766629,library:15973494,greenhouse:14478794,home:16372649}[i],h=7289130,u=12679490,d=4400954,p=9588783,x=16770740,v=16774361,m=15970373,f=12550968,g=13387839,_=4094099,y=2460028,C=3747129,w=374;function E(){return w=Math.imul(w,1664525)+1013904223>>>0,w/4294967296}function P(N){return N[Math.floor(E()*N.length)]}function M(N,F=0,k=0,V=0,X=0){let q=new Mt;return N.add(q),q.position.set(F,k,V),q.rotation.y=X,q}function A(N,F,k){let V=document.createElement("canvas");V.width=N,V.height=F,k(V.getContext("2d"),N,F);let X=new ni(V);return X.colorSpace=Gt,X.anisotropy=4,X}function O(N={}){return new bt({vertexColors:!0,roughness:.79,...N})}let B=O(),ee=O({metalness:.32,roughness:.29}),re=O({roughness:.22}),he=new Xt({vertexColors:!0}),ae=O({emissive:16755771,emissiveIntensity:.55}),le=O({map:A(256,128,(N,F,k)=>{N.fillStyle="#fff8ec",N.fillRect(0,0,F,k);for(let V=0;V<312;V++){let X=E()*k;N.strokeStyle="rgba(88,43,13,"+(.045+E()*.075)+")",N.lineWidth=.2+E()*1.45,N.beginPath(),N.moveTo(0,X),N.bezierCurveTo(90,X+E()*6,165,X-E()*7,F,X),N.stroke()}for(let V=1;V<5;V++)N.strokeStyle="rgba(38,11,3,.065)",N.strokeRect(V,V,F-2*V,k-2*V)})}),te=new Xt({vertexColors:!0,transparent:!0,depthWrite:!1,map:A(64,64,N=>{let F=N.createRadialGradient(32,32,4,32,32,32);F.addColorStop(0,"rgba(42,15,17,.46)"),F.addColorStop(1,"rgba(73,28,16,0)"),N.fillStyle=F,N.fillRect(0,0,64,64)})});function ye(N,F,k,V,X,q,R,b=16777215){return Re(N,new vn(X,q),F,k,V,b,R)}function Re(N,F,k,V,X,q,R=B){let b=new tt(F,R);return b.userData.tint=q,b.position.set(k,V,X),N.add(b),b}function Z(N,F,k,V,X,q,R,b,U){return Re(N,new qt(X,q,R),F,k,V,b,U)}function we(N,F,k,V,X,q,R,b,U,W=10){let j=Re(N,new Ht(1,W,Math.max(5,W>>1)),F,k,V,b,U);return j.scale.set(X,q,R),j}function Le(N,F,k,V,X,q,R,b,U,W=12){return Re(N,new Dt(X,q,R,W),F,k,V,b,U)}function Ge(N,F,k,V,X,q,R,b=ee,U=n){return Re(N,new mn(X,q,5,28,U),F,k,V,R,b)}function ge(N,F,k,V,X,q=B){let R=new G(...k).sub(new G(...F)),b=new G(...F).addScaledVector(R,.5),U=Le(N,b.x,b.y,b.z,V,V,R.length(),X,q,7);return U.quaternion.setFromUnitVectors(new G(0,1,0),R.normalize()),U}function ce(N,F,k,V,X,q){ye(N,F,k,V,X,q,te).rotation.x=-t/2}function fe(N,F,k,V,X,q){ye(N,F,k,V,X,q,te)}function Ee(N,F,k,V,X,q,R,b){let U=X/2,W=q-U,j=new pn;j.moveTo(-U,0),j.lineTo(U,0),j.lineTo(U,W),j.absarc(0,W,U,0,t,!1),j.lineTo(-U,0);let Q=new Ri(j,16),ie=Q.attributes.uv;for(let Ae=0;Ae<ie.count;Ae++)ie.setXY(Ae,.5+ie.getX(Ae)/X,ie.getY(Ae)/q);return Re(N,Q,F,k,V,b,R)}function Ne(N){let F=new Map;N.updateWorldMatrix(!0,!0);let k=N.matrixWorld.clone().invert();N.traverse(V=>{if(!V.isMesh)return;let X=V.geometry;X.applyMatrix4(new ht().multiplyMatrices(k,V.matrixWorld));let q=new Float32Array(X.attributes.position.count*3),R=new Qe(V.userData.tint);for(let b=0;b<q.length;b+=3)R.toArray(q,b);X.setAttribute("color",new Ct(q,3)),F.has(V.material)||F.set(V.material,[]),F.get(V.material).push(X)}),N.clear();for(let[V,X]of F){let q=new tt(es(X),V);q.castShadow=!V.isMeshBasicMaterial,q.receiveShadow=!V.isMeshBasicMaterial,N.add(q);for(let R of X)R.dispose()}}let Ce=M(e),qe=new Xt({vertexColors:!0,map:A(512,512,(N,F,k)=>{let V=N.createLinearGradient(0,0,0,k);for(let[q,R]of[[0,"#72c9f3"],[.48,"#fff5cf"],[1,"#f7d997"]])V.addColorStop(q,R);N.fillStyle=V,N.fillRect(0,0,F,k);function X(q,R,b,U){N.beginPath(),N.arc(q,R,b,0,n),N.fillStyle=U,N.fill()}for(let[q,R]of[[69,129],[350,74],[432,173]])for(let b=0;b<21;b++)X(q+E()*133-65,R+E()*16,14+E()*27,"#fff9e994");for(let q=0;q<3;q++){N.beginPath(),N.moveTo(0,k);for(let R=0;R<=F;R+=4)N.lineTo(R,285+52*q+31*Math.sin(R*.014+q*2)+16*Math.cos(R*.028+q));N.lineTo(F,k),N.fillStyle=["#8fc9ca","#8bc9ac","#c9e889"][q],N.fill()}for(let[q,R,b]of[[80,247,75],[417,294,48],[0,384,36],[499,362,49]]){N.fillStyle="#987860",N.fillRect(q-6,R,12,436-R);for(let U=0;U<67;U++)X(q+b*(E()*2-1),R+(E()*1.6-1)*b,b*(.25+E()*.26),P(["#6db66d","#91c862","#b7dd66","#ccdf6e"]))}for(let q=0;q<110;q++)X(E()*F,433+E()*80,1+E()*5,P(["#fffec7","#ffc882","#efb4b1"]))})});function We(N,F,k,V,X){let q=V*.5,R=k+X-q;fe(N,F,k-.185,.025,V*1.69,.84),Ee(N,F,k-.09,.026,V+.24,X+.22,B,h),Ee(N,F,k,.049,V,X,qe,16777215),Ge(N,F,R,.09,q,.095,r?y:p,le,t),Ge(N,F,R,.151,q-.054,.018,m,ee,t);for(let b of[-1,1])Z(N,F+b*q,(R+k)/2,.09,.141,R-k,.151,p,le),ge(N,[F,R,.115],[F+b*q*.7,R+q*.7,.115],.024,u);Z(N,F,k+X*.5,.106,.06,X,.069,u,le);for(let b of[1,.52])Z(N,F,k+(R-k)*b,.105,V,.068,.065,u,le);Z(N,F,k-.042,.12,V+.48,.13,.412,u,le),Z(N,F,k-.125,.12,V+.33,.06,.31,h,le)}function I(N,F,k,V,X,q,R=l){fe(N,F,k-.125,V-.1,X*1.5,1.43),Z(N,F,k,V,X,.546,.16,u,le);let b=A(768,124,(U,W,j)=>{U.fillStyle="#"+R.toString(16).padStart(6,"0"),U.fillRect(0,0,W,j),U.strokeStyle="#ffd892",U.lineWidth=4,U.strokeRect(6,6,W-12,j-12),U.fillStyle="#fff4c8",U.font='bold 78px Georgia, "Noto Serif", serif',U.textBaseline="middle",U.textAlign="center",U.fillText(q,W/2,j*.49,W-65)});ye(N,F,k,V+.082,X-.08,.478,O({map:b}));for(let U of[-1,1])we(N,F+U*(X*.5-.122),k,V+.101,.04,.04,.023,m,ee)}function Y(N,F,k,V,X,q=!0){ce(N,F,k+.008,V,3.2*X,2.8*X),Le(N,F,k+X*.57,V,X*.9,X*.66,X*1.13,P([14053959,5347222,14783573]),B),Le(N,F,k+X*1.07,V,X,X,X*.28,13992785),Le(N,F,k+X*1.23,V,X*.85,X*.85,.03,h);for(let R=0;R<8;R++){let b=M(N,F,k+X*1.22,V,R*2.4),U=X*(.42+E()*.42),W=X*(.6+E()*.65);we(b,0,W*.61,U,X*.368,W,X*.172,P([4816701,6661701,10403137,3243092]),B,7).rotation.x=.32+E()*.68}if(q)for(let R=0;R<3;R++){let b=F+(E()-.5)*X*1.32,U=k+X*(2.48+E()*.8);ge(N,[F,k+X,V],[b,U,V],X*.049,6593359);let W=P([16741719,16770975,16749484,16759621]);for(let j=0;j<5;j++)we(N,b+X*.22*Math.cos(j*n/5),U+X*.22*Math.sin(j*n/5),V,X*.16,X*.16,X*.115,W,B,6);we(N,b,U,V+.03,X*.15,X*.15,X*.15,m)}}let ne=O({map:A(1024,1024,(N,F,k)=>{N.fillStyle="#573125",N.fillRect(0,0,F,k);for(let V=0;V<28;V++){let X=-E()*247;for(;X<F;){let q=167+E()*146,R=V*k/28,b=k/28;N.fillStyle=P(r?["#c1bc9a","#d3c798","#d6ccae","#efdbaf"]:["#b7764a","#c18052","#bc8052","#d19563","#cc8252"]),N.fillRect(X,R,q-1,b-1.2),N.fillStyle="#ffeaca63",N.fillRect(X,R,q-1,1.2);for(let U=0;U<26;U++)N.fillStyle=P(["#ffeca617","#7d351812"]),N.fillRect(X+E()*q*.7,R+E()*b,q*.3*E(),E()*2);X+=q}}N.save(),N.transform(1,.21,-.39,1,0,0),N.fillStyle="#fff1a349",N.shadowColor="#ffde85",N.shadowBlur=23;for(let V=0;V<3;V++)for(let X=0;X<3;X++)N.fillRect(48+V*145,40+X*85,133,78);N.restore();for(let V=0;V<4;V++){let X=N.createLinearGradient(0,0,0,102);X.addColorStop(0,"rgba(46,17,20,.52)"),X.addColorStop(1,"rgba(65,22,22,0)"),N.fillStyle=X,N.fillRect(0,0,F,102),N.translate(F,0),N.rotate(t/2)}})});ye(Ce,0,0,0,10.06,10.06,ne).rotation.x=-t/2;let z=M(Ce,0,0,-5),H=M(Ce,-5,0,0,t/2),oe=M(Ce,5,0,0,-t/2);for(let N of[z,H,oe]){ce(N,0,.004,.456,18.3,1.968),Z(N,0,2.96,-.11,10.12,6,.22,c);for(let F=0;F<30;F++)Z(N,(F-14.5)/3,.46,.045,.327,.92,.093,r?y:p,le);for(let F of[.08,.9,4.31,5.71])Z(N,0,F,.092,10,.15,.16,h,le);for(let F of[-4.87,-1.7,1.7,4.87])Z(N,F,2.97,.051,.202,5.94,.251,r?y:h,le);if((N!==z||!s)&&We(N,0,1.11,2.61,2.97),r)for(let F of[-1,1])We(N,F*3.29,1.11,2.49,2.97)}let J=M(e);e.userData.rafters=J;for(let N=-2;N<=2;N++){Z(J,0,4.45,2*N,10,.207,.182,r?y:h,le);for(let F of[-1,1])ge(Ce,[4.82*F,3.49,N*2],[3.88*F,4.44,2*N],.087,p,le)}for(let N=0;N<20;N++)Z(Ce,(N-9.5)/2,5.38,0,.497,.09,10,r?12578814:u,r?he:le);function pe(N,F,k){Le(Ce,N,(5.39+k)/2,F,.018,.018,5.39-k,C),Le(Ce,N,k+.08,F,.12,.383,.286,l,ee,16),Ge(Ce,N,k-.052,F,.372,.031,m).rotation.x=t/2,we(Ce,N,k-.137,F,.181,.182,.181,16769173,he),Le(Ce,N,k+.255,F,.057,.091,.123,m,ee)}pe(-1.96,-1.81,3.43),pe(1.96,-1.81,3.43);let Te=M(Ce,0,0,5,t);ye(Te,0,2.79,0,10,5.59,B,c),ye(Te,0,.43,.01,10,.86,le,p),Ee(Te,0,0,.02,2.14,3.03,le,h),Ee(Te,0,0,.034,1.89,2.86,qe,16777215),ye(Te,0,3.19,.02,10,.16,le,h);for(let N of[-3.4,-1.24,1.24,3.4])ye(Te,N,2.68,.021,.2,5.36,le,h);for(let N of[-2.36,2.36])Ee(Te,N,1.22,.034,1.54,1.82,qe,16777215);let Me=M(e,0,0,-1.5);Me.userData.action="play:"+i,Z(Me,0,.83,0,4,.14,2.4,u,le),Z(Me,0,.741,0,3.91,.044,2.32,f,ee),Z(Me,0,.599,0,3.72,.263,2.15,l,le);for(let N of[-1.7,1.7])for(let F of[-.941,.941]){Le(Me,N,.347,F,.12,.088,.695,h,le,8);for(let k of[.092,.448])Le(Me,N,k,F,.128,.122,.062,f,ee);ce(Me,N,.009,F,.72,.67)}for(let N=-1;N<=1;N++)Z(Me,1.168*N,.61,1.087,1.11,.232,.067,p,le),we(Me,1.168*N,.61,1.136,.06,.05,.037,m,ee);ce(Ce,0,.005,-1.5,6.42,4.5),ce(Ce,0,.0054,-1.5,5.76,3.314);let T=new _r(16768954,10,8,2);T.position.set(0,3.51,-1.35),e.add(T);let S=new _r(r?14745563:16764051,6,7,2);S.position.set(-1,3.22,2),e.add(S);function $(N,F){let k=M(N,F,0,.19);Z(k,0,1.78,.04,2.55,3.46,.1,h,le);for(let V of[-1,1])Z(k,1.24*V,1.815,.31,.11,3.6,.55,u,le),Z(k,1.24*V,1.815,.599,.073,3.54,.042,m,ee),we(k,1.24*V,3.65,.32,.121,.166,.121,m,ee);for(let V=0;V<=5;V++){let X=.23+V*.65;V<5&&fe(k,0,X+.447,.119,4.56,.516),Z(k,0,X,.35,V===5?2.8:2.55,.096,.667,u,le),Z(k,0,X-.053,.61,2.51,.05,.086,p,le)}return ce(k,0,.006,.39,4.08,1.88),k}function ue(N,F,k,V,X,q=.145){Le(N,F,k+q,V,q,q,q*2,X,re),Le(N,F,k+2.07*q,V,q*1.07,q*1.07,q*.28,m,ee),ce(N,F,k+.009,V,3*q,2.76*q),Z(N,F,k+q,V+q*.971,q*1.03,q*.85,.023,x),Z(N,F,k+q,V+q*1.07,q*.63,.02,.013,g)}function Se(N,F,k,V,X=0){if(ce(N,F,k+.008,V,.689,.528),X===1){Le(N,F,k+.048,V,.14,.113,.125,10377269);for(let q=0;q<3;q++)we(N,F+.018*q,k+.129+.046*q,V,.144-q*.03,.078,.144-q*.03,v);we(N,F+.041,k+.287,V,.041,.041,.041,g,re)}else if(X===2)Ge(N,F,k+.065,V,.115,.062,13069358,B).rotation.x=t/2,Ge(N,F,k+.101,V,.114,.058,P([16221602,16764520,6896434]),re).rotation.x=t/2;else{we(N,F,k+.126,V,.249,.158,.166,14978618);for(let q=-1;q<=1;q++)we(N,F+q*.112,k+.279-.024*Math.abs(q),V,.022,.014,.087,16767651).rotation.y=-.38}}function _e(N,F){let k=$(N,F);for(let V=0;V<5;V++){let X=-1.155;for(;X<1.025;){let q=.09+E()*.141,R=.297+E()*.241,b=X+q/2,U=.28+.65*V,W=P([g,_,y,l,8995683,12019505,6526055,4863841,13797171]);Z(k,b,U+R/2,.36,q,R,.41,W);for(let j of[.16,.79])Z(k,b,U+R*j,.569,q*.91,.018,.018,m);X+=q+.016}}}function He(N,F,k){for(let V=0;V<17;V++){let X=V*.542-4.32,q=U=>F+.048*U*U;V<16&&ge(N,[X,q(X),k],[X+.542,q(X+.542),k],.014,h);let R=M(N,X,q(X),k);R.rotation.z=X*.096;let b=new pn;b.moveTo(-.202,0),b.lineTo(0,-.42),b.lineTo(.202,0),b.closePath(),Re(R,new Ri(b),0,0,0,P([g,m,y,_,x]))}}function Ie(N,F,k,V,X){let q=M(N,F,k,.092);q.scale.setScalar(V),Z(q,0,1.47,.42,3.04,2.84,.781,11096375,le);for(let R=0;R<11;R++){let b=R%2===0?5:6;for(let U=0;U<b;U++){let W=2.99/b;Z(q,-1.495+W*(U+.5),.19+R*.243,.811,W-.012,.225,.071,P([12476475,14188881,13199946,12210997]))}}Z(q,0,2.884,.571,3.24,.16,1.051,u,le),Z(q,0,2.748,.565,3.135,.081,.94,h,le),Ee(q,0,.559,.86,2.206,1.81,B,C),Ee(q,0,.616,.872,2.073,1.688,B,4006704),Ge(q,0,1.269,.905,1.114,.083,x,B,t);for(let R=0;R<13;R++){let b=(R+.5)*t/13;Z(q,1.211*Math.cos(b),1.261+1.211*Math.sin(b),.926,.227,.271,.161,R%2?x:16764556).rotation.z=b}for(let R of[-1,1])Z(q,R*1.17,.88,.932,.249,.774,.2,x);if(Z(q,0,.552,.857,2.794,.133,.552,C),X){for(let R=0;R<18;R++){let b=(E()-.5)*1.69,U=.151+E()*.58;we(q,b,.654+U*.47,.933,.12,U*.61,.104,R%2?16682039:16759870,ae).rotation.z=b*.29}for(let R=0;R<2;R++)ge(q,[-.69,.639+.137*R,1.03],[.69,.639+.137*(1-R),1.036],.076,h)}else for(let R=0;R<3;R++){Z(q,0,.654+R*.434,.97,1.85,.055,.325,f,ee);for(let b=-1;b<=1;b++)Se(q,b*.565,.691+R*.434,.993,R%2)}}if(i==="market"||i==="pier"){let N=i==="pier";I(z,0,4.16,.55,3.98,N?"Penguin Pier":"Pawprint Market");for(let F of[H,z,oe])for(let k of[-1,1]){let V=$(F,k*3.24);for(let X=0;X<5;X++)for(let q=-2;q<=2;q++){let R=q*.48,b=.29+X*.65,U=[y,g,m,_,r?p:7907897][(q+2+X)%5];if(X===4)Y(V,R,b,.33,.116,!1);else if(N||X===0){Z(V,R,b+.2,.32,.46,.4,.45,p,le);for(let W of[-1,1])Z(V,R+.19*W,b+.2,.56,.054,.39,.034,u,le);Z(V,R,b+.2,.571,.28,.13,.04,x)}else X===2?ue(V,R,b,.32,U):(we(V,R,b+.2,.34,.198,.198,.198,U,re),Ge(V,R,b+.2,.34,.19,.024,x).rotation.x=t/2)}}for(let F of[-1,1]){let k=F*1.27;if(Z(z,k,.58,.58,1.33,1.16,.9,l,le),Z(z,k,1.18,.58,1.47,.106,1.04,u,le),N){Ge(z,k,1.79,.66,.43,.113,g);for(let V=0;V<4;V++)we(z,k+.43*Math.cos(V*t/2),1.79+.43*Math.sin(V*t/2),.68,.13,.13,.127,v)}else Y(z,k,1.24,.58,.34,!1)}}if(s){Ie(z,0,0,1,!1),I(z,0,3.345,1.206,3.34,"Sunrise Bakery");for(let N of[-1,1]){let F=$(z,N*3.213);Y(F,.046,3.547,.307,.147,!1);for(let k=0;k<5;k++){Z(F,0,.294+.65*k,.378,2.266,.041,.448,f,ee);for(let V=-1.5;V<2;V++)Se(F,V*.564,.318+.65*k,.368,(k+(N>0?1:0))%3)}for(let k of[H,oe]){Z(k,N*3.22,.485,.65,2.62,.97,1.023,l,le),Z(k,N*3.22,1,.636,2.74,.122,1.193,x);for(let V=-1;V<=1;V++){let X=N*3.22+V*.85;Z(k,X,.499,1.178,.765,.797,.049,u,le),we(k,X,.77,1.24,.064,.064,.07,m,ee),ue(k,X+.106,1.073,.452,P([x,v,g,y]),.192),Se(k,X,1.083,.897,Math.floor(E()*3))}for(let V=0;V<2;V++){let X=2.116+V*.72;Z(k,N*3.22,X,.333,2.59,.085,.528,u,le);for(let q=-2;q<=2;q++)ue(k,N*3.22+q*.482,X+.044,.374,P([y,x,g,14516280]))}}Y(z,N*1.177,2.98,.614,.151)}He(z,3.912,1.29)}if(o){for(let F of[H,oe,z])for(let k of[-1,1])_e(F,k*3.21);I(z,0,4.054,.486,3.06,"Harbor Library");let N=M(z,-2.737,0,1.073);N.rotation.x=-.146;for(let F of[-1,1])Z(N,F*.325,1.59,.097,.097,3.23,.08,p,le);for(let F=0;F<9;F++)Z(N,0,.21+.337*F,.11,.64,.052,.122,u,le);Z(z,0,.445,.496,3.221,.877,.836,l,le),Z(z,0,.918,.525,3.259,.124,.96,u,le);for(let F of[-1.08,.04])for(let k=0;k<4;k++){let V=M(z,F,1.047+k*.101,.654,E()*.442);Z(V,0,0,0,.47,.09,.388,P([y,g,l])),Z(V,0,0,.197,.442,.054,.03,x)}Le(z,.969,1.116,.686,.123,.25,.29,f,ee),we(z,.969,1.575,.686,.345,.345,.345,_,re,18),Ge(z,.969,1.575,.686,.4,.027,m).rotation.y=1.06;for(let F=0;F<9;F++){let k=E()*n,V=(E()-.5)*1.938;we(z,.969+.3*Math.cos(V)*Math.cos(k),1.575+.3*Math.sin(V),.686+.3*Math.cos(V)*Math.sin(k),.121,.096,.091,9880672)}for(let F=0;F<12;F++){let k=(F%2?-1:1)*(1.88+E()*2.18),V=3.22+E()*.942,X=E()*4+.53;ge(z,[k,V,X],[k,5.36,X],.009,m);let q=new pn;for(let R=0;R<10;R++){let b=t*.5+R*n/10,U=R%2?.061:.155;q[R?"lineTo":"moveTo"](U*Math.cos(b),U*Math.sin(b))}q.closePath(),Re(z,new Ri(q),k,V,X,16769928,ae)}}if(r){I(z,0,3.904,.68,3.271,"Glasshouse Lab");for(let N of[H,oe,z]){Z(N,0,.946,.599,9.268,.13,1.052,u,le),Z(N,0,.844,.995,9.184,.111,.091,p,le);for(let F of[-4.3,-2.9,-1.5,0,1.5,2.9,4.3])Z(N,F,.449,.912,.123,.898,.137,y,le),Z(N,F,.449,.243,.123,.898,.137,y,le);for(let F=-5;F<=5;F++){let k=F*.783;if(Y(N,k,1.012,.713,.177+E()*.188,F%3!==0),F%2){Z(N,k,.272,.615,.653,.53,.746,u,le);for(let V=1;V<=3;V++)Z(N,k,.138*V,.997,.679,.02,.023,p,le)}}for(let F of[-3.74,-1.55,1.55,3.74]){let k=2.67+E()*.42;for(let V of[-1,1])ge(N,[F,k+1.04,.603],[F+V*.239,k+.18,.603],.018,u);ge(N,[F,k+1.04,.603],[F,5.28,.603],.017,h),Y(N,F,k,.603,.233,!1);for(let V=0;V<3;V++)for(let X=0;X<5+V;X++)we(N,F+(V-1)*.144+.038*Math.cos(X),k+.16-X*.112,.88,.091,.118,.047,P([5345346,10139464,5017930]),B,6).rotation.z=X%2?.41:-.45}}}if(a){Ie(z,-3.176,0,.878,!0),Z(z,-3.176,3.74,.534,1.512,2.444,.652,c),Y(z,-4.144,2.62,.69,.236),Z(z,3.15,.466,.634,2.73,.938,1.06,l,le),Z(z,3.15,.989,.634,2.806,.121,1.12,u,le);for(let k of[2.24,3.15,4.06])Z(z,k,.491,1.179,.81,.751,.09,_,le),we(z,k,.738,1.242,.051,.051,.049,m,ee),ue(z,k,1.066,.661,P([g,x,y]),.178);for(let k of[-1,1])Y(z,k,1.139,.245,.159);_e(oe,-3.071);let N=M(H,2.46,0,.654);ce(N,0,.01,0,4.34,2.12),Z(N,0,.29,0,2.482,.418,1.18,p,le),Z(N,0,.613,0,2.413,.275,1.15,x),Z(N,.29,.734,0,1.797,.117,1.205,_);for(let k=0;k<6;k++)for(let V=0;V<4;V++)Z(N,-.459+.297*k,.803,(V-1.5)*.298,.288,.022,.289,P([y,_,15718822,15308645]));for(let k of[-1,1]){Z(N,1.207*k,.567,0,.093,.976,1.227,h,le);for(let V of[-1,1])we(N,1.207*k,1.09,.537*V,.077,.077,.077,m,ee)}we(N,-.895,.813,0,.244,.114,.478,v,B,16);let F=M(oe,1.85,0,.674);Le(F,0,.163,0,.58,.5,.314,l,B,22),Ge(F,0,.319,0,.51,.072,u).rotation.x=t/2,we(F,0,.32,0,.46,.103,.46,x);for(let k of[-1,1])Y(H,k*1.072,1.136,.222,.153);for(let k=0;k<3;k++){let V=k*.84-3.86;Z(H,V,.53,.533,.791,1.06,.838,y,le),Y(H,V,1.066,.51,.276)}He(z,3.5,1.076)}let Ve=M(Ce,0,.007,2.109);for(let N=0;N<4;N++){let F=[1.44,1.38,1.32,1.28][N];Le(Ve,0,.0013*N,0,F,F,.009,[h,l,x,l][N],B,44).scale.x=1.58}for(let N=0;N<20;N++){let F=N*n/20;Z(Ve,Math.cos(F)*1.74,.008,Math.sin(F)*1.092,.11,.008,.109,x).rotation.y=.79}return Ne(Ce),Ne(Me),Ne(J),e}var Go=new G;function qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Go.copy(e),Go[n]=0,Go.normalize();let c=.5*o/(o+a),h=1-Go.angleTo(i)/l;return Math.sign(Go[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Nr=class i extends qt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=u.length/6,v=new G,m=.5/o;for(let f=0,g=0;f<u.length;f+=3,g+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/x)){case 0:v.set(1,0,0),p[g+0]=qn(v,c,"z","y",r,n),p[g+1]=1-qn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[g+0]=1-qn(v,c,"z","y",r,n),p[g+1]=1-qn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[g+0]=1-qn(v,c,"x","z",r,e),p[g+1]=qn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[g+0]=1-qn(v,c,"x","z",r,e),p[g+1]=1-qn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[g+0]=1-qn(v,c,"x","y",r,e),p[g+1]=1-qn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[g+0]=qn(v,c,"x","y",r,e),p[g+1]=1-qn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:at,cos:xi,PI:Ui,abs:gi,max:Lh,min:$l,sqrt:t_}=Math,ad=Ui*2,sd=(i,e,t)=>new G(i,e,t),Wo=16773588,Dh=2496292,Ph=10829111,is=16760381,Fr=9388332;var rd={market:[13982534,9123136,6800817],pier:[3433881,2242644,16431175],teal:[1416593,676198,16756515],coral:[15688539,9845068,16759604],plum:[9589945,4335967,5563339],bakery:[16772043,12011562,14631987],greenhouse:[10206027,2847075,16751160],library:[10507944,5257064,16756577],home:[6791095,2901615,15308347]},od=new Qe(2.6,2.7,2.6);function wt(i,e=0,t=0,n=0,s=""){let r=new Mt;return r.position.set(e,t,n),r.name=s,i&&i.add(r),r}function Or(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){e.index||e.setIndex(Array.from({length:e.attributes.position.count},(d,p)=>p)),e.attributes.uv&&e.deleteAttribute("uv"),a&&e.rotateX(a),l&&e.rotateY(l),o&&e.rotateZ(o),e.translate(n,s,r);let c=e.attributes.normal,h=new Float32Array(c.count*3),u=new Qe(t);for(let d=0;d<c.count;d++){let p=.92+.09*c.getY(d);h[3*d]=u.r*p,h[3*d+1]=u.g*p,h[3*d+2]=u.b*(p+.035)}return e.setAttribute("color",new Ct(h,3)),(i.shapes??=[]).push(e),e}function ld(i,e){let t=new bt({vertexColors:!0,roughness:.73});return i.traverse(n=>{if(!n.shapes)return;let s=es(n.shapes),r=new tt(s,t);r.receiveShadow=!0,n.add(r),delete n.shapes}),i.userData.tick=e,i.userData.dynamic=!0,e(0,0,0,"idle"),i}function $e(i,e,t,n,s,r,o=r,a=r,l=0,c=0,h=12){return Or(i,new Ht(1,h,Math.ceil(h*.66)).scale(r,o,a),e,t,n,s,l,c)}function Vt(i,e,t,n,s,r,o,a,l,c=0,h=0,u=0){return Or(i,new Nr(r,o,a,1,l),e,t,n,s,c,h,u)}function Fn(i,e,t,n=16){let s=[],r=[];for(let l=0;l<t.length;l++){let[c,h,u,d=0,p=0]=t[l];for(let x=0;x<n;x++){let v=x*ad/n;if(s.push(d+h*at(v),c,p+u*xi(v)),l){let m=(l-1)*n+x,f=(l-1)*n+(x+1)%n;r.push(m,f,f+n,m,f+n,m+n)}}}let o=(t.length-1)*n;for(let l=2;l<n;l++)r.push(0,l,l-1,o,o+l-1,o+l);let a=new St;return a.setAttribute("position",new et(s,3)),a.setIndex(r),a.computeVertexNormals(),Or(i,a,e)}function Rt(i,e,t,n,s=1,r=6,o=0){let a=new pr(n.map(u=>sd(...u))),l=o||Math.max(3,n.length*2-1),c=new Ao(a,l,t,r,!1),h=c.attributes.position;if(s!==1){for(let u=0;u<=l;u++){let d=u/l,p=a.getPointAt(d),x=1+(s-1)*d*d;for(let v=0;v<=r;v++){let m=u*(r+1)+v,f=sd().fromBufferAttribute(h,m).sub(p).multiplyScalar(x).add(p);h.setXYZ(m,f.x,f.y,f.z)}}c.computeVertexNormals()}return Or(i,c,e)}function cn(i,e,t,n,s,r,o,a=1,l=0,c=0){return Or(i,new mn(r,o,6,24).rotateX(Ui*.5).scale(1,1,a),e,t,n,s,c,l)}function Uh(i,e,t,n,s,r=0){let o=new pn;for(let a=0;a<10;a++){let l=Ui/2+ad*a/10+r,c=a%2?s*.52:s;a?o.lineTo(xi(l)*c,at(l)*c):o.moveTo(xi(l)*c,at(l)*c)}o.closePath(),Or(i,new bs(o,{depth:s*.09,bevelSize:s*.05,bevelThickness:s*.06,bevelSegments:1}),is,e,t,n)}var On=[-1,1];function cd(i,e,t,n,s,r,o=!1){let a=[];for(let l of On){let c=wt(i,l*e,t,n-.006,"eye");c.scale.setScalar(s),c.rotation.y=l*.31,a.push(c),$e(c,Dh,0,.003,0,.053,.064,.021,0,0,16),$e(c,o?9065270:16775395,0,-.003,.003,.05,.058,.023,0,0,16),$e(c,r,-l*.002,-.002,.013,.045,.056,.022,0,0,16),$e(c,1709858,-l*.003,.009,.021,.04,.047,.021,0,0,16),$e(c,1184284,-l*.004,.001,.024,.031,.039,.019),$e(c,od,-.015,.024,.043,.013,.013,.006,0,0,10),$e(c,od,.015,-.017,.041,.006,.006,.003,0,0,8),o||Rt(c,Dh,.006,[[l*.027,.048,0],[l*.05,.04,0],[l*.064,.05,0]],.04)}return l=>{let c=l%3.81,h=l%6.53,u=Lh(0,1-gi(c-2.8)*12,1-gi(h-1.73)*14);for(let d of a)d.scale.y=s*(1-.94*u)}}function n_(i,e){let t=e==="greenhouse",n=e==="library",s=t?11822402:e==="bakery"?15177828:16759687,r=t?3481904:n?10436907:e==="home"?6836299:6762790,o=t?5386307:n?13326384:e==="home"?9204592:10242856;Fn(i,s,[[-.261,.04,.044,0,.058],[-.253,.106,.096,0,.04],[-.218,.181,.166,0,.019],[-.17,.237,.214],[-.109,.27,.247],[-.03,.278,.254],[.06,.277,.246],[.16,.25,.211],[.22,.186,.168],[.267,.045,.041]],32),$e(i,r,0,.019,-.067,.302,.301,.259,0,0,24);for(let h=0;h<9;h++){let u=(h-4)*.346,d=new Qe(r).lerp(new Qe(o),h%2?.34:.09),p=[.155,.108,.044,-.012,-.059,-.099,-.166].map((x,v)=>{let m=u+.08*at(v*.8+h*.22)+.035,f=t_(1-((x-.019)/.301)**2)*(v===0?.76:v===1?.93:1);return[f*.286*at(m),x,-.067-f*.243*xi(m)]});Rt(i,d,.029+.0035*at(h*4),p,.14,8)}let a=cd(i,.11,-.045,.231,.91,t?11428647:3696763);for(let h of On){$e(i,s,.265*h,-.075,-.004,.063,.077,.054),$e(i,t?9914935:14844520,.29*h,-.072,.039,.027,.043,.014);let u=wt(i,.178*h,-.108,.179);u.rotation.y=h*.694,$e(u,t?11819335:16092022,0,0,0,.044,.016,.008,.08*h),Rt(i,r,.014,[[h*.066,.05,.241],[h*.106,.069,.231],[h*.135,.07,.214],[h*.165,.059,.19]],.18),$e(i,r,h*.251,.052,.069,.053,.127,.066,h*.25),$e(i,o,h*.254,.053,.101,.023,.092,.037,h*.25);for(let d=0;d<3;d++)$e(i,r,h*(.213-d*.064),-.093,-.154-d*.028,.074,.116,.085,.26*h,0,10);n&&(cn(i,4203566,h*.112,-.041,.264,.087,.009,.86,Ui/2),Rt(i,4203566,.008,[[h*.193,-.045,.258],[h*.243,-.038,.16],[h*.28,-.027,.042]]))}n&&Rt(i,4203566,.007,[[-.035,-.035,.264],[0,-.028,.275],[.035,-.035,.264]]),$e(i,t?12084034:16295288,0,-.096,.247,.027,.022,.018);let l=wt(i,0,-.155,.217,"smile");Rt(l,8859443,.008,[[-.059,.025,.014],[-.026,.003,.005],[0,0,.003],[.026,.004,.005],[.059,.024,.014]],.5);let c=wt(l,0,.014,.006,"talk");$e(c,7219497,0,0,0,.039,.028,.011),$e(c,15364205,0,-.014,.008,.023,.009,.005);for(let h=0;h<4;h++){let u=h*.063;Rt(i,h%2?r:o,.056,[[.135-u,.233,.128],[.046-u,.167,.208],[-.031-u,.114,.233-u*.32],[-.116-u*.87,.101-u*.36,.206-u*.58]],.07,9)}if(Rt(i,r,.063,[[.106,.221,.151],[.142,.149,.193],[.204,.108,.177],[.254,.054,.134]],.12,10),Rt(i,o,.019,[[.143,.218,.182],[.18,.146,.217],[.229,.102,.202]],.06),e==="library"){$e(i,r,.065,.25,-.209,.153,.148,.133),cn(i,is,.065,.207,-.209,.137,.019);for(let h of On)$e(i,Ph,h*.084,.237,.156,.102,.064,.055,h*.34);$e(i,is,0,.24,.203,.046)}else if(e==="bakery"){Fn(i,Wo,[[.119,.319,.309],[.14,.329,.321],[.274,.309,.295],[.325,.281,.271]],24);for(let h=0;h<8;h++)$e(i,16775661,.185*xi(h*Ui/4),.349,.176*at(h*Ui/4),.154,.145,.154);$e(i,16774111,0,.392,0,.238,.158,.238),cn(i,Ph,0,.173,0,.323,.014,.982),$e(i,r,-.036,-.129,.235,.056,.022,.017,-.18),$e(i,r,.036,-.129,.235,.056,.022,.017,.18)}else{let h=wt(i,0,.154,-.025,"cap");h.rotation.z=-.084,h.rotation.x=-.095;let u=e==="greenhouse",d=u?15049282:e==="home"?5730695:15971145;Fn(h,d,[[-.016,.303,.292],[.033,.317,.307],[.1,.291,.27],[.158,.243,.224],[.195,.159,.161],[.209,.024,.026]],24),$e(h,d,0,0,u?0:.138,u?.407:.304,.029,u?.388:.267,0,-.09,24),cn(h,u?Ph:9786162,0,.051,0,.3,.027,.958),$e(h,13665065,0,.212,0,.041,.023,.038);for(let x of[0,1.57,3.14,4.71]){let v=[[.299,.062],[.28,.118],[.224,.174],[.117,.204],[.014,.21]].map(([m,f])=>[xi(x)*m,f,at(x)*m*.94]);Rt(h,u?15644760:14192952,.004,v,.75)}let p=wt(h,.163,.086,.235);p.rotation.y=.62,$e(p,1604727,0,0,0,.058,.057,.016),Uh(p,0,0,.018,.039);for(let x of On)$e(p,x===1?1480052:10798664,.045,.059,-.019,.016,.056,.012,-x*.53)}return(h,u)=>{a(h),c.scale.y=u?.58+.41*at(h*20):.008,c.visible=u}}function i_(i){let e=wt(i,0,.258,-.16,"satchel");e.rotation.y=Ui,Vt(e,Fr,0,0,0,.379,.376,.204,.071),Vt(e,13264943,0,.022,.011,.366,.342,.211,.065),Vt(e,15174208,0,.093,.103,.362,.172,.059,.052),Vt(e,10437932,0,-.083,.114,.292,.155,.073,.044),Vt(e,15173693,0,-.082,.133,.279,.134,.065,.042),Vt(e,Fr,0,-.044,.157,.067,.128,.027,.012),Vt(e,is,0,-.066,.178,.065,.054,.02,.01),Vt(e,10898727,0,-.067,.19,.04,.028,.01,.005),$e(e,2325880,0,.101,.137,.063,.062,.016),Uh(e,0,.102,.153,.043,.06);for(let n of On)Vt(e,8993827,n*.125,.094,.128,.047,.21,.024,.011),$e(e,is,n*.125,.039,.145,.013,.013,.008,0,0,8),Rt(e,Fr,.025,[[.11*n,.137,.01],[.13*n,.174,-.11],[.133*n,.123,-.247],[.119*n,.036,-.273],[.113*n,-.083,-.284],[.133*n,-.146,-.112]]);let t=wt(e,0,.207,.034);t.rotation.z=Ui/2,Fn(t,4749706,[[-.226,.056,.056],[-.21,.069,.069],[.21,.069,.069],[.226,.056,.056]]);for(let n of On)cn(t,Fr,0,n*.129,0,.068,.014),cn(t,10077618,0,n*.223,0,.043,.011);Vt(e,2656391,-.204,-.052,.019,.083,.174,.097,.033),Vt(e,16365383,-.204,.047,.019,.069,.039,.064,.01),Vt(e,Fr,-.204,-.071,.019,.091,.05,.107,.012),Vt(e,Wo,.193,.002,.027,.083,.181,.048,.015,-.104),Vt(e,12145960,.189,-.061,.03,.09,.104,.077,.018)}function hd(i,e){let[t,n,s]=rd[e]||rd.teal,r=i==="greenhouse"?12150085:i==="bakery"?15243623:16760715,o=wt(null,0,0,0,i),a=wt(o,0,.465,0,"hips"),l=wt(a,0,.003,0,"spine"),c=wt(l,0,.772,.015,"head"),h=n_(c,i);$e(a,3424349,0,.027,0,.187,.108,.135),Fn(l,t,[[-.002,.187,.14],[.012,.216,.165],[.086,.207,.166],[.159,.193,.155],[.32,.183,.142],[.39,.208,.126],[.449,.17,.12],[.486,.103,.1]],20),Fn(l,n,[[-.007,.194,.143],[.005,.22,.167],[.034,.218,.17],[.044,.211,.165]]),Rt(l,n,.011,[[0,.02,.165],[0,.184,.154],[0,.374,.132]]);for(let _=0;_<3;_++)$e(l,is,0,.102+.095*_,.167-.01*_,.014,.014,.009,0,0,8);if(cn(l,s,0,.457,0,.16,.056,.86,-.11,.09),cn(l,s,0,.491,0,.144,.047,.91,.08,-.174),$e(l,s,.149,.434,.098,.059,.052,.05),Vt(l,s,.185,.364,.115,.083,.145,.045,.019,.32),i==="explorer"&&i_(l),i==="bakery"||i==="greenhouse"){Fn(l,i==="bakery"?16777215:n,[[-.049,.213,.094,0,.089],[.004,.212,.079,0,.109],[.204,.17,.051,0,.125],[.345,.125,.034,0,.111]]),Vt(l,i==="bakery"?15779992:1796448,0,.12,.19,.192,.106,.017,.015);for(let _ of On)$e(l,is,_*.088,.307,.142,.018,.018,.008)}let u=[],d=[];for(let _ of On){(i==="explorer"||i==="home")&&Vt(l,n,_*.117,.113,.131,.107,.054,.024,.014,-_*.359);let y=wt(l,_*.198,.369,0,"shoulder");Fn(y,t,[[-.19,.068,.071],[-.14,.079,.082],[-.051,.078,.084],[.021,.073,.071],[.053,.045,.045],[.064,.018,.018]],12);let C=wt(y,0,-.164,0,"elbow");$e(C,t,0,-.041,0,.071,.107,.075),cn(C,Wo,0,-.096,0,.055,.021),$e(C,r,0,-.16,0,.061,.077,.065),$e(C,r,-_*.032,-.143,.047,.033,.045,.035),d.push({a:y,elbow:C,s:_});let w=wt(a,_*.103,0,0,"thigh");Fn(w,3688798,[[-.177,.079,.085],[-.105,.092,.093],[-.012,.089,.089],[.04,.062,.068]],12),cn(w,5270147,0,-.149,0,.082,.017);let E=wt(w,0,-.172,0,"knee");$e(E,Wo,0,-.057,0,.069,.106,.067),cn(E,n,0,-.064,0,.064,.01);let P=wt(E,0,-.168,0,"boot");Vt(P,5386030,0,-.097,.041,.179,.055,.269,.026),Vt(P,11358507,0,-.038,.039,.173,.121,.256,.052),$e(P,14121268,0,-.051,.116,.089,.051,.072),cn(P,10108199,0,-.005,0,.077,.024),cn(P,Fr,0,.006,0,.073,.021);for(let M=0;M<2;M++)Rt(P,Wo,.008,[[-.05,.006+M*.017,.112-M*.036],[0,.018+M*.018,.109-M*.036],[.05,.006+M*.017,.112-M*.036]],1,5,3);u.push({leg:w,knee:E,boot:P,s:_})}let p=0,x=0,v=0,m=0,f=0,g=i.length*.39;return ld(o,(_,y,C=0,w="idle")=>{let E=_+g,P=1-Math.exp(-14*y),M=w==="happy",A=w==="jump",O=w==="sit",B=w==="pet"||w==="brush",ee=w==="build",re=w==="run"||C>2.45,he=C>.08?$l(1,C/1.5):w==="walk"||re?1:0;p+=y*(5.4+$l(4,C)*1.7),x+=P*(he-x),v+=P*((B?.59:ee?.22:re?.15:0)-v),m+=P*((M?2.43:A?1.12:0)-m),f+=P*((B?.62:w==="carry"?.91:w==="open"?1.31:ee?.96+.46*at(_*8):0)-f);let ae=at(p)*x,le=M?.093*gi(at(E*6)):A?.27*gi(at(_*4)):0;a.position.y=.465+le+.009*x-(O?.25:B?.04:0),a.rotation.y=.095*ae,l.rotation.set(v+.02*at(E*3.1),-.195*ae,-.061*ae+.015*at(E*2.8)),c.rotation.set(-v*.55-.05+.043*at(E*2.12)+.014*x*at(p*2),.187*at(E*1.42)*(1-x)+.077*ae,.045*at(E*1.89)+ae*.057),h(E,w==="talk"||M);for(let{leg:te,knee:ye,boot:Re,s:Z}of u){let we=Lh(0,xi(p)*Z)*x,Le=we*(re?1.02:.71)+.08*x;te.rotation.x=O?-1.45:A?-.62:-Z*ae*(re?.68:.49)-Le*.51,ye.rotation.x=O?1.46:A?.97:Le;let Ge=.172*(1-xi(te.rotation.x))+.168*(1-xi(te.rotation.x+ye.rotation.x));te.position.y=!O&&!A?-x*(.009+Ge)*(1-we):0,Re.rotation.x=-(ye.rotation.x+te.rotation.x)*.71}for(let{a:te,elbow:ye,s:Re}of d)te.rotation.set(Re*ae*(re?.82:.57)-f*(w==="open"&&Re<0?.15:1),0,Re*(.154+.037*at(E*3)+m+(M?.09*at(_*11):0))),ye.rotation.x=-(.12+(re?.67:.12)*x+(w==="carry"?.9:0)+(B?.36+.34*at(E*9):0)),ye.rotation.z=Re*(w==="carry"?-.48:-.07)})}var Nh=(i="teal")=>hd("explorer",i),ud=i=>hd(i,i);function fd(){let r=wt(null,0,0,0,"puppy"),o=wt(r,0,.306,0,"haunches"),a=wt(o,0,0,.075,"heart"),l=wt(a,0,.272,.208,"puppy head");$e(a,15571776,0,.01,-.076,.168,.162,.309,0,-.06,20),$e(a,16760157,0,.059,.081,.187,.214,.176,0,.33,18),$e(a,16769960,0,.027,.129,.153,.185,.151,0,.11,16);for(let g of On)Rt(a,16760157,.06,[[g*.138,.101,.135],[g*.16,.049,.158],[g*.178,-.012,.156]],.03,7),Rt(a,16769960,.052,[[g*.079,.085,.239],[g*.076,.018,.261],[g*.051,-.092,.265]],.12,7),$e(a,15175477,g*.111,.01,-.263,.084,.143,.122,.113*g,.26);cn(a,1280915,0,.15,.123,.18,.041,.93,.225),cn(a,545378,0,.123,.13,.177,.017,.98,.199),cn(a,is,0,.079,.328,.025,.006,1,Ui/2),$e(a,1733241,0,.036,.335,.048,.048,.015),Uh(a,0,.035,.353,.039);let c=wt(o,0,.058,-.251,"tail");Rt(c,15571776,.061,[[0,0,0],[0,.019,-.104],[0,.115,-.203],[0,.254,-.219]],.55,11),Rt(c,16769960,.047,[[0,.148,-.19],[0,.24,-.218],[0,.327,-.194],[0,.363,-.157]],.06,10);for(let g of On)Rt(c,16760157,.038,[[0,.061,-.162],[g*.038,.128,-.23],[g*.039,.213,-.249]],.03,7);Fn(l,16760157,[[-.196,.05,.054,0,.031],[-.181,.121,.131,0,.012],[-.135,.202,.173],[-.078,.231,.211],[-.013,.24,.214],[.079,.234,.205],[.162,.197,.18],[.212,.133,.14],[.234,.074,.077],[.24,.023,.025]],28);for(let g of On){let _=g*.198;$e(l,15571776,g*.163,.006,.094,.084,.121,.109,.133*g),Rt(l,16760157,.054,[[_,.013,.063],[g*.221,-.048,.053],[g*.267,-.08,.008]],.06,8),Rt(l,16769960,.049,[[g*.184,-.066,.051],[g*.205,-.104,.05],[g*.24,-.13,.043]],.02),$e(l,16769960,g*.113,.088,.181,.051,.022,.019,-g*.28)}$e(l,16764800,0,.003,.204,.048,.149,.018);let h=cd(l,.103,.002,.194,.99,9194528,!0);$e(l,16769960,0,-.141,.184,.109,.066,.076),$e(l,6631209,0,-.132,.218,.082,.059,.064);let u=wt(l,0,-.147,.256,"tongue");Vt(u,15625591,0,-.031,0,.084,.093,.042,.021),$e(u,16746886,0,-.065,.001,.042,.031,.021),Rt(u,14112105,.003,[[0,.002,.023],[0,-.037,.022],[0,-.067,.021]],.2);let d=[],p=[];Object.defineProperty(r.userData,"mouth",{value:wt(l,0,-.145,.308,"fetch grip")});for(let g of On){$e(l,16769960,g*.054,-.084,.222,.085,.066,.089,.2*g,.04,18);for(let[y,C,w]of[[.079,-.093,.307],[.104,-.104,.294],[.091,-.108,.297]])$e(l,12416054,g*y,C,w,.005,.005,.004,0,0,7);let _=wt(l,g*.181,.121,-.013,"floppy ear");Fn(_,12541989,[[-.28,.011,.016,.094*g,.012],[-.264,.043,.062,.101*g,.003],[-.214,.071,.096,.097*g,-.004],[-.129,.069,.139,.084*g,-.014],[-.044,.074,.12,.073*g,-.009],[.042,.077,.088,.043*g,0],[.075,.046,.044,.016*g,.013],[.083,.015,.02]],16),Rt(_,15043131,.016,[[g*.046,.04,.072],[g*.085,.009,.092],[g*.1,-.103,.115],[g*.109,-.192,.103]],.07,7),Rt(_,14121261,.014,[[g*.085,-.01,-.097],[g*.108,-.133,-.141],[g*.113,-.22,-.091]],.05,7),d.push({e:_,s:g});for(let y of[!0,!1]){let C=wt(o,g*.105,.012,y?.17:-.182,"pup leg");$e(C,y?16760157:15571776,0,-.049,0,.079,.113,.083,0,y?-.04:-.19);let w=wt(C,0,-.12,0,"pup paw");Fn(w,y?16760157:15571776,[[-.131,.057,.057],[-.062,.06,.061],[.024,.07,.067]],12),$e(w,16769960,0,-.14,.026,.077,.06,.094,0,0,14);for(let E=-1;E<=1;E++)$e(w,16771508,E*.037,-.157,.084-gi(E)*.014,.034,.04,.043,0,0,9);p.push({leg:C,paw:w,sign:g*(y?1:-1),fore:y})}}Fn(l,Dh,[[-.096,.012,.018,0,.302],[-.076,.044,.033,0,.311],[-.047,.057,.038,0,.306],[-.031,.043,.029,0,.307],[-.025,.019,.018,0,.309]],16),$e(l,8545117,-.012,-.041,.339,.02,.007,.007,0,0,8);for(let g of On)$e(l,1511962,g*.031,-.063,.338,.011,.008,.004,0,0,8);Rt(l,15571776,.049,[[-.083,.193,.029],[.014,.229,.018],[.102,.241,-.006]],.06,9),Rt(l,16760157,.042,[[-.077,.203,.093],[-.017,.239,.079],[.023,.266,.026]],.03,9);let x=0,v=0,m=0,f=0;return ld(r,(g,_,y=0,C="idle")=>{let w=C==="happy"||C==="pet"||C==="brush",E=C==="run"||y>2.5,P=C==="sit",M=C==="eat",A=1-Math.exp(-12*_);v+=A*((y>.05?$l(1,y/1.2):C==="walk"||E?1:0)-v),m+=A*((P?1:0)-m),f+=A*((M?1:0)-f),x+=_*(8+$l(3.6,y)*2.25);let O=at(x)*v;o.position.y=.306+.022*gi(O)+.005*at(g*3.31)-m*.084+(C==="jump"?.24*gi(at(g*5)):w?.028*gi(at(g*6)):0),o.rotation.x=-.4*m,a.rotation.x=.025*at(g*3.93)+f*.39,a.rotation.z=.056*O,l.rotation.set(-.125+.044*at(g*3.14)+f*(.96+.113*at(14*g))+.33*m-w*.16,(1-v)*.244*at(g*1.672),w?.134*at(g*8):.096*at(g*1.99)+O*.026),l.position.y=.275-f*.102+.006*at(g*4.2),l.position.z=.208+.089*f,u.visible=C!=="carry"&&!M,u.scale.y=.652+(w?.41:.108)+.117*at(g*8.7),u.rotation.x=-.414-.067*at(g*8.4),c.rotation.z=at(g*(w?13:6.8))*(w?1.21:.699),c.rotation.x=.187+.17*at(g*5.07),c.rotation.y=.556*at(g*(w?13:6.8)),h(g+1.73);for(let{e:B,s:ee}of d)B.rotation.z=ee*(.095+.167*gi(O)+(w?.129+.097*at(g*12):0)),B.rotation.x=v*.462+.15*O-f;for(let{leg:B,paw:ee,sign:re,fore:he}of p){let ae=v*Lh(0,xi(x)*re);B.rotation.x=-re*O*(E?.774:.495)-ae*.386+m*(he?.35:-1.14),ee.rotation.x=ae*.654+(he?0:1.62*m),B.position.y=.012+(he?0:.055*m)+ae*.057-(1-ae)*.037*gi(O)}})}import{orderFor as s_}from"./math-rules.mjs";function dd(i=2,e=1,t=2){let{groups:n,each:s}=s_("cookie",{grade:i,seed:e,level:t}),r=Math.min(i<2?2:4,n),o=Math.min(4,s);return{plates:r,size:o,total:r*o}}function pd(i,e){return Array.isArray(i)&&i.length===e.plates&&i.every(t=>Number.isInteger(t)&&t>0&&t===e.size)&&i.reduce((t,n)=>t+n,0)===e.total}function Fh(i,e,t,n=-1){if(!Number.isInteger(t)||t<0||t>=i.plates||n===t||n>=i.plates||!Number.isInteger(n)||n<-1||e.length!==i.plates||e.some(r=>!Number.isInteger(r)||r<0||r>i.size)||e[t]===i.size||e.reduce((r,o)=>r+o,0)>i.total||n>=0&&e[n]===0)return e;let s=e.slice();return n>=0&&s[n]--,s[t]++,s}function md(i,e){let t=Math.min(7,Math.max(0,i));return{root:e&&t>=2,stem:e?Math.max(0,(t-3)/4):0,leaves:e&&t>=5?t>=7?4:2:0}}var Xo=["On festival day, Hana hung a golden pinwheel above the bridge. \u201COur paper sun will welcome everyone!\u201D she said.","A gust of wind tugged it free. The sun tumbled away. Hana searched the bridge, but she saw only one shiny scrap.","Her puppy Moss sniffed the scrap. It smelled of honey from the bakery. Hana had made the pinwheel there that morning.","Moss dashed toward the trees. Hana spotted a glimmer, a tiny flash of gold, between the green branches.","The pinwheel was caught in a low branch. Hana gently lifted it out. This time she tied its stick to the rail with a sturdy red bow.","The pinwheel spun in the breeze. As the first guests crossed the bridge, Hana gave Moss a special dog biscuit. They had saved the festival sun together."],Os=[{topic:"main idea",ask:"What was the story mostly about?",choices:["Building a bridge","Finding a lost decoration","Making honey"],answer:1,hint:"Think about what Hana wanted to bring back."},{topic:"cause and effect",ask:"Why did the pinwheel tumble away?",choices:["A gust blew it free","Moss grabbed it","Hana dropped it"],answer:0,hint:"Remember what happened just after Hana hung it up."},{topic:"vocabulary",ask:"What did Hana see when she noticed a glimmer?",choices:["A big shadow","A noisy branch","A tiny flash of light"],answer:2,hint:"What could sunlight do to golden paper?"},{topic:"sequence",ask:"What happened just after Moss sniffed the scrap?",choices:["Guests arrived","He ran to the trees","Hana made a sun"],answer:1,hint:"Where did Hana look next?"},{topic:"inference",ask:"Why did Hana use a sturdy bow?",choices:["To keep the sun in place","To feed Moss","To hide the bridge"],answer:0,hint:"What could happen if the wind came back?"}];function gd(i,e){let t=new Mt,n=e.state,s=new Map,r=new Map,o=new Map,a=()=>{},l=()=>{},c=()=>{},h=null,u=null,d="",p="",x=null,v=!1,m=!1,f=0,g=null,_=(I,Y)=>{let ne=f;return{label:I,run:()=>{!v&&f===ne&&Y()}}},y=(I,Y,ne,z,H)=>{let oe=new Mt;return oe.position.set(Y,ne,z),I.add(oe),H&&(oe.name=H,oe.userData.action=H,o.set(H,oe)),oe};function C(I,Y,ne,z,H,oe,J,pe,Te){if(s.has(ne)||s.set(ne,new bt({color:ne,roughness:.65})),!r.has(Y)){let T=Y==="ball"?new Ht(1,14,10):Y==="box"?new Nr(1,1,1,1,.085):Y==="ring"?new mn(1,.051,6,36):new Dt(1,+Y,1,28);r.set(Y,T)}let Me=new tt(r.get(Y),s.get(ne));return Me.position.set(z,H,oe),Me.scale.set(J,pe,Te),Me.receiveShadow=!0,I.add(Me),Me}let w=(I,Y,ne,z,H,oe,J,pe)=>C(I,"box",Y,ne,z,H,oe,J,pe),E=(I,Y,ne,z,H,oe,J=oe,pe=oe)=>C(I,"ball",Y,ne,z,H,oe,J,pe),P=(I,Y,ne,z,H,oe,J,pe=1)=>C(I,pe,Y,ne,z,H,oe,J,oe),M=(I,Y,ne,z,H,oe)=>{let J=C(I,"ring",Y,ne,z,H,oe,oe,oe);return J.rotation.x=Math.PI/2,J};function A(I,Y,ne,z,H,oe,J,pe,Te){let Me=new G(oe-ne,J-z,pe-H),T=P(I,Y,(ne+oe)/2,(z+J)/2,(H+pe)/2,Te,Me.length());return T.quaternion.setFromUnitVectors(new G(0,1,0),Me.normalize()),T}let O=3642533,B=16773322,ee=14241081,re=16759092,he=6960421,ae=7322178,le=()=>e.save();function te(I,Y,ne=[],z="",H=Y){d=H,p=z||H,e.ui(I,Y,ne),H&&e.say(H)}function ye(){f++,u=h=x=null,a=l=()=>{},o.clear(),t.clear(),m=!1,c(),le()}function Re(I){v||(v=!0,n.done=!0,e.complete(I),e.say(I))}function Z(I,Y,ne,z,H,oe,J){m=!0;let pe=ne.map((Te,Me)=>_(String(Te),()=>{let T=Me===z;e.attempt(T,oe),T?(e.sound("collect"),J()):(e.sound("retry"),te(I,Y+" "+H,pe,H,H),d=Y)}));te(I,Y,pe,H)}function we(I,Y,ne=.028){let z=o.get(I);z&&(h=M(z,16768624,0,ne,0,Y),h.material.emissive.setHex(11830044))}function Le(I,Y,ne,z,H=.125){let oe="cookie"+H;if(r.has(oe))return C(I,oe,"chipFinish",Y,ne,z,1,1,1);let J=new Mt;P(J,12151341,0,.024,0,H,.044),P(J,16235360,0,.052,0,H*.93,.037,1.07);for(let Te=0;Te<6;Te++){let Me=Te*2.4,T=H*(Te===5?.12:.61);E(J,Te%3?5779236:8141348,Math.cos(Me)*T,.071,Math.sin(Me)*T,H*.14,.011,H*.15)}let pe=J.children.map(Te=>{Te.updateMatrix();let Me=Te.geometry.clone().applyMatrix4(Te.matrix),T=Me.attributes.position.count,S=new Ct(new Float32Array(T*3),3),$=Te.material.color;for(let ue=0;ue<T;ue++)S.setXYZ(ue,$.r,$.g,$.b);return Me.setAttribute("color",S),Me});r.set(oe,es(pe));for(let Te of pe)Te.dispose();return s.has("chipFinish")||s.set("chipFinish",new bt({vertexColors:!0,roughness:.82})),C(I,oe,"chipFinish",Y,ne,z,1,1,1)}function Ge(){n.order??=dd(e.grade||2,Math.floor(Math.random()*1e4),e.level);let{plates:I,size:Y,total:ne}=n.order;n.counts??=Array(I).fill(0),n.stage??=0;let z=n.counts.reduce((J,pe)=>J+pe,0),H=J=>(J-(I-1)/2)*.92;if(n.stage===0){let J=y(t,.67,0,.05,"bowl");P(J,O,0,.245,0,.62,.49,.5),M(J,B,0,.468,0,.624),P(J,16771248,0,.475,0,.58,.037),M(J,2125959,0,.17,0,.421);let pe=y(J,0,.44,0);A(pe,he,.12,0,0,.64,.57,-.2,.043),E(pe,12613950,.12,.017,0,.096,.055,.147);let Te=y(t,-.83,0,.08,"chips");P(Te,ee,0,.156,0,.395,.31,.73),M(Te,B,0,.31,0,.395);for(let Me=0;Me<26;Me++){let T=Me*2.4,S=.061*Math.sqrt(Me);P(Te,Me%2?5582883:7486759,S*Math.cos(T),.421-.22*S,S*Math.sin(T),.015,.115,4.4)}we("chips",.421),te("Chocolate chip day","Drag the chips into the big mixing bowl.",[],"Tap the red cup, then the blue bowl."),l=Me=>{Me==="chips"?(u="chips",Te.position.y=.14,te("Ready to bake","Tap the big blue bowl to add your chips.")):Me==="bowl"&&u==="chips"&&(e.sound("cook"),n.stage=1,ye())};return}let oe=y(t,0,0,-.61,"cookie");w(oe,5465980,0,.052,0,2.96,.104,.92),w(oe,16772552,0,.109,0,2.78,.028,.806);for(let J of[-1,1])w(oe,3753809,J*1.512,.101,0,.18,.063,.52);for(let J=0;J<ne-z;J++){let pe=Math.ceil(ne/2);Le(oe,(J%pe-(pe-1)/2)*Math.min(.48,2.57/pe),.121,Math.floor(J/pe)*.344-.173,.147)}for(let J=0;J<I;J++){let pe=y(t,H(J),0,.555,"plate:"+J);P(pe,B,0,.05,0,.427,.091,.82),M(pe,O,0,.094,0,.409),M(pe,16104524,0,.096,0,.365);for(let Te=0;Te<n.counts[J];Te++){let Me=Le(pe,(Te%2-.5)*.3,.1,(Math.floor(Te/2)-.5)*.302,.136);if(J===g&&Te===n.counts[J]-1){let T=0;a=(S,$)=>{T=Math.min(1,T+$*3.8),Me.position.y=.1+Math.sin(T*Math.PI)*.19,Me.rotation.y=.4*(1-T)}}}}if(n.stage===1){let J="Share "+ne+" cookies equally on "+I+" plates. "+(ne-z)+" left.",pe="Drag from the tray to a plate, or tap the tray and then the plate. Give each plate one at a time.",Te=z?[_("Start over",()=>{n.counts.fill(0),ye()})]:[];te("Festival bakery",J+(z?"":" Drag one to a plate."),Te,pe,z?"":J+" "+pe),d=J,l=Me=>{if(Me==="cookie"){u=Me,oe.position.y=.105,e.sound("collect"),e.ui("Cookie picked up","Tap a plate to share one cookie.",Te);return}if(!Me?.startsWith("plate:"))return;let T=Number(Me.split(":")[1]);if(!u){if(n.counts[T]===0){te("Pick up a cookie","Tap the tray first, then tap a plate.",Te,pe);return}u=Me,o.get(Me).position.y=.086,e.ui("Move a cookie","Choose a different plate.",Te);return}let S=Fh(n.order,n.counts,T,u==="cookie"?-1:Number(u.split(":")[1]));if(S===n.counts){e.sound("retry"),u=null,oe.position.y=0,e.ui("Check your groups","Try a plate with fewer cookies.",Te);for(let $=0;$<I;$++)o.get("plate:"+$).position.y=0;return}n.counts=S,g=T,e.sound("pizza-place"),pd(S,n.order)&&(n.stage=2),ye(),g=null}}else{let J=n.stage===3,pe=J?Y:ne,Te=(ne+Y+(J?1:0))%3,Me=[pe-1,pe+1];Me.splice(Te,0,pe),Z(J?"Equal sharing":"Equal groups",J?ne+" cookies shared equally among "+I+" friends. How many each?":I+" plates with "+Y+" cookies on each. How many cookies altogether?",Me,Te,J?"Count just one plate.":"Count all the cookies on the plates.",J?"division":"multiplication",()=>{J?Re(I+" \xD7 "+Y+" = "+ne+" cookies. "+ne+" \xF7 "+I+" = "+Y+" each!"):(n.stage=3,ye())})}}function ge(){n.stage??=0,n.beans??=[!1,!1],n.day??=0;let I=n.day,Y=null;for(let z=0;z<2;z++){let H=y(t,z===0?-.795:.795,0,-.35,"pot:"+z),oe=I&&z===0?5256486:10973253;P(H,z===0?O:ee,0,.25,0,.44,.494,.71),P(H,z===0?1533302:11878957,0,.453,0,.475,.119),M(H,B,0,.509,0,.457),P(H,oe,0,.518,0,.421,.056);for(let Me=0;Me<18;Me++){let T=Me*2.4,S=.384*Math.sqrt((Me+1)/18);E(H,Me%3?oe:9593666,S*Math.cos(T),.545,S*Math.sin(T),.035,.018,.029)}n.beans[z]&&(E(H,15778432,0,.559,0,.143,.072,.093),E(H,10247210,0,.62,.023,.064,.014,.025));let{stem:J,root:pe,leaves:Te}=md(I,z===0);if(pe&&A(H,B,.039,.6,.021,.147,.552,.096,.022),J>0){Y=y(H,0,.55,0);let Me=.86*J;P(Y,4298306,0,Me/2,0,.027,Me,1.5);for(let T=0;T<Te;T++){let S=y(Y,0,Me*(T<2?.54:.89),0);S.rotation.y=T*Math.PI+(T<2?.14:1.01);let $=E(S,T%2?ae:6136123,.198,.096,0,.244,.055,.122);$.rotation.z=.43,A(S,11065436,.02,.06,0,.385,.211,0,.012)}E(Y,10406728,0,Me,.005,.057,.113,.052),Y.scale.setScalar(.55)}}if(n.stage===0){let z=y(t,0,0,.706,"seed");w(z,15251295,0,.056,0,.96,.104,.551),w(z,B,0,.116,0,.842,.018,.457),n.beans.forEach((H,oe)=>{H||(E(z,12083757,(oe-.5)*.416,.226,0,.169,.091,.118),E(z,15845002,(oe-.5)*.416,.304,.01,.069,.024,.04))}),te("Bean lab \xB7 Simulation","Plant a bean in each pot. Both get the same soil, warmth, air and light.",[],"Tap the seed packet, then a pot. Repeat for the other pot."),l=H=>{if(H==="seed"&&(u=H,z.position.y=.104,e.sound("collect"),e.ui("Plant a seed","Tap an empty pot.",[])),H?.startsWith("pot:")&&u==="seed"){let oe=+H.slice(-1);if(n.beans[oe]){e.ui("One in each","Try the empty pot.",[]);return}n.beans[oe]=!0,e.sound("build"),n.beans.every(Boolean)&&(n.stage=1),ye()}}}else if(n.stage===1)te("Predict","We will water only the blue pot. Which bean do you think will sprout first?",["Blue","Red","Same time"].map((z,H)=>_(z,()=>{n.prediction=H,n.stage=2,ye()})),"A prediction is a careful guess. We will test it.");else if(n.stage===2){let z=y(t,0,0,.615,"water");P(z,5552326,0,.212,0,.274,.421),M(z,2653840,0,.413,0,.274),P(z,2325403,0,.424,0,.21,.015),A(z,4562864,-.219,.16,0,-.57,.499,0,.056),E(z,16037693,-.585,.51,0,.106,.083,.097);let H=M(z,4234156,.283,.243,0,.171);H.scale.z*=3,H.rotation.x=0,we("water",.31),te("Test your prediction","Drag the can to the blue pot. Leave the red pot dry.",[],"Tap the watering can, then the pot on the left."),l=oe=>{oe==="water"&&(u=oe,z.position.y=.125,e.ui("Watering can","Choose the blue pot.",[])),oe==="pot:0"&&u==="water"?(e.sound("water"),n.stage=3,n.day=1,ye()):oe==="pot:1"&&te("Keep one pot dry","Leave red dry so we can compare the two seeds.")}}else if(n.stage===3){let z={1:"The bean in moist soil starts taking in water.",2:"A tiny root breaks through the seed coat in the blue pot.",4:"Now a green shoot rises above the soil.",5:"The new leaves open toward the light.",7:"One seedling has leaves. The other bean is still dry."},H=[1,2,4,5,7],oe=H[H.indexOf(I)+1];te("Simulated day "+I,z[I],[_(oe?"Day "+oe:"Compare",()=>{e.sound("experiment"),oe?n.day=oe:n.stage=4,ye()})],"Only the blue pot gets water. Watch both pots as days pass.")}else n.stage===4?Z("Observe","Which bean sprouted in our model?",["Blue","Red","Both"],0,"Look for the pot with a green stem.","observation",()=>{n.stage=5,ye()}):Z("Explain","What did we change that helped the blue seed sprout?",["More light","More heat","Added water"],2,"We gave both pots the same warmth, air and light.","germination",()=>Re((n.prediction===0?"Your prediction matched! ":"We learned from the test! ")+"Beans need moisture, air and suitable warmth to sprout."));let ne=0;a=(z,H)=>{ne+=H,Y&&Y.scale.setScalar(.55+.45*Math.min(1,ne*1.7))}}function ce(){n.page??=0,n.check??=0,n.clue??=!1;let I=n.page,Y=y(t,0,.056,.031);for(let T of[-1,1]){let S=y(Y,T*.845,0,0);S.rotation.z=T*.045,w(S,8664641,0,0,0,1.704,.123,2.024);for(let $=0;$<3;$++)w(S,$===1?16109454:B,0,.081+.039*$,0,1.612,.048,1.929);w(S,8961115,0,.184,0,1.504,.033,1.8);for(let $ of[-.923,.923])w(S,re,0,.175,$,1.543,.025,.019)}w(Y,3514296,0,.193,0,.79,.04,1.831);for(let T=0;T<8;T++)w(Y,9888739,Math.sin(T*5)*.17,.222,T*.217-.744,.174,.012,.023);let ne=y(Y,0,.29,-.078);for(let T=-5;T<=5;T++)w(ne,T%2?12347449:14520135,T*.132,.053-T*T*.002,0,.122,.072,.57);for(let T of[-1,1]){for(let S of[-1,0,1])P(ne,he,S*.62,.097,T*.257,.034,.31);w(ne,9848615,0,.211,T*.257,1.38,.05,.053)}let z=y(Y,1.07,.211,-.47,"tree");P(z,he,0,.284,0,.084,.535,1.3);for(let T=0;T<4;T++)E(z,[4358735,5806143,6993733,10275906][T],T===3?0:Math.sin(T*2.1)*.216,T===3?.95:.634,Math.cos(T*2.1)*.118,.315,.367,.281);let H=y(Y,-1.123,.224,-.57);w(H,16770988,0,.216,0,.581,.492,.483),r.has("roof")||r.set("roof",new Ai(1,1,4));let oe=C(H,"roof",ee,0,.626,0,.481,.35,.48);oe.rotation.y=Math.PI/4,w(H,he,-.11,.162,.249,.16,.32,.051),w(H,O,.14,.274,.248,.144,.145,.054);for(let T=0;T<5;T++)w(H,T%2?B:ee,(T-2)*.125,.419,.312,.13,.051,.21).rotation.x=.3;for(let T=0;T<8;T++){let S=(T%2?1:-1)*(1.315+.041*(T%4)),$=.038+.207*Math.floor(T/2),ue=y(Y,S,.24,$);for(let Se=0;Se<4;Se++){let _e=Se*Math.PI/2+T*1.84;E(ue,T%3?16742274:B,.048*Math.cos(_e),.044,.046*Math.sin(_e),.037,.028,.039)}E(ue,re,0,.075,0,.034)}let J=y(Y,I<3?-.89:.93,.25,.47,"moss");E(J,12747837,0,.15,-.081,.158,.154,.256),E(J,15773268,0,.362,.065,.183,.169,.156);for(let T of[-1,1])E(J,he,T*.165,.323,.067,.065,.129,.077),E(J,2235168,T*.074,.392,.207,.027,.034,.027),E(J,B,T*.092,.055,.039,.061,.062,.083);E(J,B,0,.319,.182,.084,.07,.091),E(J,2694681,0,.346,.261,.041,.032,.03);let pe=y(Y,I<1||I>3?-.19:.88,I<1||I>3?.474:.593,I<1||I>3?-.337:-.116,"sun");A(pe,he,0,0,0,0,.717,0,.024);let Te=y(pe,0,.626,.06);for(let T=0;T<8;T++){let S=y(Te,0,0,0);S.rotation.z=T*Math.PI/4;let $=E(S,T%2?16761632:16768860,.017,.159,0,.067,.157,.042);$.rotation.z=.204}if(E(Te,ee,0,0,.061,.077,.077,.041),I>3)for(let T of[-1,1])E(pe,ee,.057*T,.046,.044,.084,.051,.044).rotation.z=T*.341;if(pe.visible=I!==1&&I!==2,I===1){let T=y(Y,-.496,.255,.573,"scrap");w(T,re,0,.05,0,.216,.051,.16).rotation.y=-.38,we("scrap",.212)}a=T=>{Te.rotation.z=I===3?.12*Math.sin(T):T*1.65,J.rotation.z=Math.sin(T*2.2)*.068};let Me=()=>{e.sound("tap"),n.page++,ye()};if(I<Xo.length){let T=I===1?"scrap":I===3?"sun":"",S=I===1?"Pick up the scrap":I===3?"Free the sun":"";T&&(l=$=>{$===T||I===3&&$==="tree"?(n.clue=!0,Me()):e.say(I===1?"Look beside the river, near Moss.":"Look for gold among the green leaves.")}),te("The Lost Sun \xB7 "+(I+1)+" / 6",Xo[I],[...I?[_("Back",()=>{n.page--,ye()})]:[],_(T?S:I===5?"Story time quiz":"Next",T?()=>l(T):Me)],T?I===1?"Tap the little golden scrap below the bridge.":"Tap the sun in the tree on the right.":"Turn the page to see what happens next.")}else{let T=Os[n.check]||Os[0];Z("Story clues \xB7 "+(n.check+1)+" / "+Os.length,T.ask,T.choices,T.answer,T.hint,T.topic,()=>{n.check===Os.length-1?Re("You helped Hana and Moss find the festival sun!"):(n.check++,ye())})}}function fe(){n.size??=e.grade===1?2:e.grade>=3?4:3;let I=3*n.size;n.counts??=[0,0,0];let Y=I-n.counts.reduce((J,pe)=>J+pe,0),ne=[];for(let J=0;J<3;J++){let pe=y(t,(J-1)*1.13,0,-.41,"bird:"+J);P(pe,9886970,0,.068,0,.51,.134),P(pe,16187388,0,.139,0,.475,.052);let Te=y(pe,0,.16,0);ne.push(Te);let Me=2109522;E(Te,Me,0,.46,0,.323,.45,.302),E(Te,B,0,.432,.16,.267,.362,.173),E(Te,Me,0,.886,0,.36,.336,.329);for(let T of[-1,1])E(Te,B,T*.117,.888,.195,.192,.221,.137),E(Te,Me,T*.127,.94,.323,.047,.06,.025),E(Te,16777215,T*.122,.966,.349,.015),E(Te,16750358,T*.15,.065,.111,.134,.071,.22),E(Te,Me,T*.329,.474,0,.093,.28,.111,T*.4);E(Te,16753193,0,.806,.332,.104,.053,.102);for(let T=0;T<n.counts[J];T++)E(pe,re,(T-(n.counts[J]-1)*.5)*.124,.201,.379,.058)}if(a=J=>ne.forEach((pe,Te)=>{pe.rotation.z=Math.sin(J*2.9+Te*1.25)*.074}),!Y){Z("Penguin lunch",I+" fish shared equally among 3 penguins. How many did each eat?",[n.size+1,n.size,n.size-1],1,"Count the gold markers on one ice floe.","division",()=>Re(I+" \xF7 3 = "+n.size+" fish each!"));return}let z=y(t,0,0,.665,"fish");E(z,4693691,0,.203,0,.39,.17,.19),E(z,12121338,0,.154,.071,.322,.114,.14),E(z,O,.357,.213,0,.16,.199,.062),E(z,1190727,-.209,.316,.113,.042),we("fish",.454);let H="Penguin pier",oe=[_("Start over",()=>{n.counts=[0,0,0],ye()})];te(H,"Share "+I+" fish equally. "+Y+" left. Drag a fish to a penguin.",oe,"Tap the fish, then a penguin. Feed each one in turn."),l=J=>{if(J==="fish"){u=J,z.position.y=.25,e.ui(H,"Tap a hungry penguin.",oe);return}if(!J?.startsWith("bird:")||u!=="fish")return;let pe=Fh({plates:3,size:n.size,total:I},n.counts,+J.slice(5));if(pe===n.counts){e.ui(H,"This one is full. Try a different penguin.",oe);return}n.counts=pe,e.sound("collect"),ye()}}function Ee(){n.price??=e.grade===1?7:e.grade>=3?26:16,n.paid??=[];let I=n.paid.reduce((H,oe)=>H+oe,0),Y=y(t,0,0,-.47,"till");w(Y,O,0,.119,0,1.66,.238,.91),w(Y,2311267,0,.25,0,1.54,.048,.77);for(let H=0;H<n.paid.length;H++)P(Y,re,(H%5-2)*.275,.294+.037*Math.floor(H/5),0,.129,.045);let ne=y(t,-1.37,0,-.43);E(ne,ee,0,.379,0,.371),M(ne,B,0,.379,0,.372).rotation.z=.5;let z=[_("Undo",()=>{n.paid.pop(),ye()})];if(I===n.price){let H=(n.price===7?10:n.price>25?30:20)-I;Z("Count the change","The ball costs "+I+"\xA2. If you give "+(I+H)+"\xA2, what change do you get?",[H,H+2,H+1],0,"Count up from the price to the amount you gave.","change",()=>Re(I+H+"\xA2 minus "+I+"\xA2 leaves "+H+"\xA2. Good shopping!"));return}for(let[H,oe]of[1,5,10].entries()){let J=y(t,(H-1)*1.04,0,.6,"coin:"+oe),pe=[13266490,11188932,14738674][H];for(let Me=0;Me<3;Me++)P(J,pe,0,.055+.072*Me,0,.34,.07);M(J,B,0,.24,0,.31);let Te=String(oe);for(let Me=0;Me<Te.length;Me++){let T=oe===1?-.063:oe===10?Me===0?-.204:.087:0;for(let S of{1:[2,5],5:[0,1,3,5,6],0:[0,1,2,4,5,6]}[Te[Me]]){let $=S%3===0;w(J,3158855,T+($?0:S===2||S===5?.063:-.063),.25,$?(S/3-1)*.131:S<3?-.065:.065,$?.15:.03,.019,$?.03:.15)}}}te("Pawprint market","Ball price "+n.price+"\xA2. Paid "+I+"\xA2. Drag coins to the blue tray.",z,"Use 1\xA2, 5\xA2 and 10\xA2 coins. Tap a coin and then the tray."),l=H=>{if(H?.startsWith("coin:")){for(let[oe,J]of o)oe.startsWith("coin:")&&(J.position.y=oe===H?.159:0);u=H,e.ui("Coin picked up","Tap the tray to pay "+H.slice(5)+"\xA2.",z)}else if(H==="till"&&u){let oe=+u.slice(5);if(I+oe>n.price){e.ui("Try a smaller coin","You need "+(n.price-I)+"\xA2 more.",z);return}n.paid.push(oe),e.sound("collect"),ye()}}}if(c={bakery:Ge,greenhouse:ge,library:ce,market:Ee,pier:fe}[i],!c)throw new Error("Unknown tabletop activity");ye();function Ne(I){return!m&&(i==="market"&&I?.startsWith("coin:")||i==="pier"&&I==="fish"||i==="bakery"&&(I==="chips"||I==="cookie"||I?.startsWith("plate:")&&n.counts[+I.slice(-1)]>0)||i==="greenhouse"&&(I==="seed"||I==="water"))}function Ce(){x&&(x.single?t.remove(x.o):x.o.position.copy(x.home),x=null)}function qe(I,Y){if(!(v||!Y||!Ne(I)||!o.has(I))){if(!x){let ne=i==="bakery"&&n.stage===1,z=ne?Le(t,0,0,0,.152):o.get(I);z.userData.action=I,x={o:z,key:I,single:ne,home:z.position.clone()}}x.o.position.set(wr.clamp(Y.x,-1.75,1.75),.27,wr.clamp(Y.z,-.94,.94))}}function We(I,Y,ne){if(Ce(),v||!Ne(I))return;let z=Array.from(o.keys()).filter(H=>H!==I&&(H==="till"||H.startsWith("bird:")||H==="bowl"||H.startsWith("plate:")||H.startsWith("pot:")));if(!z.includes(Y)&&ne){let H=.69;Y=null;for(let oe of z){let J=o.get(oe).position,pe=Math.hypot(J.x-ne.x,J.z-ne.z);pe<H&&(Y=oe,H=pe)}}z.includes(Y)&&(u=I,l(Y))}return{root:t,tap:I=>{Ce(),!v&&!m&&l(I)},drag:qe,drop:We,cancel:Ce,tick(I,Y){a(I,Y),h&&(h.material.emissiveIntensity=1+.31*Math.sin(4*I))},hint(){return e.say(p),p},repeat(){d&&e.say(d)},dispose(){for(let I of r.values())I.dispose();for(let I of s.values())I.dispose();t.clear()}}}var r_=["Cottage","Flower bed","Apple tree","Bakery","Path","Pine","Fence","Birdbath"],o_=["Sofa","Bed","Plant","Bookcase","Desk","Chair","Puppy bed","Lamp"];function _d(i){return i?{key:"roomPieces",kinds:o_,rows:2,x:0,z:-1.5,y:.91,width:.77}:{key:"villagePieces",kinds:r_,rows:3,x:-12,z:9.5,y:.02,width:2.1}}function Kl(i,e){if(!i||!Number.isFinite(i.x)||!Number.isFinite(i.z))return-1;let t=Math.floor(2+(i.x-e.x)/e.width),n=Math.floor(e.rows*.5+(i.z-e.z)/e.width);return t<0||n<0||t>=4||n>=e.rows?-1:t+n*4}function yd(i,e){return new G(i.x+(e%4-1.5)*i.width,i.y,i.z+(Math.floor(e/4)-(i.rows-1)*.5)*i.width)}function vd(i,e){let t=new Set;return(Array.isArray(i[e.key])?i[e.key]:[]).filter(n=>!n||!Number.isInteger(n.slot)||n.slot<0||n.slot>=4*e.rows||!e.kinds.includes(n.kind)||t.has(n.slot)?!1:(t.add(n.slot),!0)).map(n=>({kind:n.kind,slot:n.slot,turn:(n.turn|0)&3}))}var ss=11298629,Bs=6831146,rs=16235074,tn=16772549,qo=4353176,Br=8764485,jl=5614983,Oh=2390867,os=14699840,xd=16751731,ks=14981708,Bh=16745112,as=2653576,Yo=Math.PI;function kh(i,e,t=0,n=!1){let s=new Mt,r=new Map,o=new Wt,a=new Wt,l;function c(m,f,g,_,y,C,w,E,P=0){o.position.set(g,_,y),o.scale.set(C,w,E),o.rotation.set(0,0,P),o.updateMatrix(),r.has(m)||r.set(m,[]),r.get(m).push([new ht().multiplyMatrices(a.matrix,o.matrix),f,l])}let h=(...m)=>c("box",...m),u=(m,f,g,_,y,C=y,w=y)=>c("egg",m,f,g,_,y,C,w),d=(m,f,g,_,y,C)=>c("can",m,f,g,_,y,C,y),p=(m,f,g,_,y,C)=>c("cone",m,f,g,_,y,C,y);function x(m,f=.304,g=.212){for(let _ of[-f,f])for(let y of[-g,g])h(Bs,_,m*.5,y,.057,m,.057)}for(let m of e){l=m.slot,a.position.copy(yd(i,m.slot)),a.position.y+=i.width*(t?.105:.029),a.rotation.y=(m.turn&3)*Yo/2,a.scale.setScalar(i.width),a.updateMatrix();let f=m.kind==="Bakery";switch(!t&&m.kind!=="Path"&&c("shade",16777215,0,.002,0,.49,1,.47),m.kind){case"Bakery":case"Cottage":h(f?16762477:tn,0,.243,0,.578,.486,.572),h(14724470,0,.043,0,.614,.085,.598);for(let g of[-1,1]){h(Bs,g*.275,.249,.289,.031,.498,.027),h(as,g*.178,.242,.296,.122,.155,.018),h(rs,g*.178,.24,.309,.089,.122,.015),h(tn,g*.178,.24,.32,.012,.129,.018),h(Br,g*.178,.15,.322,.132,.057,.064),g===1&&c("roof",f?os:qo,0,.484,0,.584,.273,.57),h(f?os:qo,g*.17,.607,0,.472,.062,.716,-g*.747),h(f?xd:as,g*.17,.607,.358,.469,.059,.032,-g*.747);for(let _=1;_<5;_++){let y=_*.074;h(f?13385273:3629199,g*y,.807-y*.925,0,.015,.014,.717,-g*.747)}}if(h(Bs,0,.162,.297,.145,.305,.021),u(rs,.04,.15,.317,.017),h(13072712,-.193,.66,-.125,.096,.27,.107),h(tn,-.193,.791,-.125,.13,.046,.15),h(tn,0,.784,0,.045,.043,.729),f)for(let g=-4;g<=4;g++)h(g%2?tn:os,g*.062,.387,.365,.062,.028,.151);break;case"Flower bed":h(ss,0,.047,0,.761,.095,.624),h(Bs,0,.102,0,.695,.022,.554);for(let g=0;g<4;g++)for(let _=0;_<3;_++){let y=(g-1.5)*.166,C=(_-1)*.172,w=.257+.031*((g+_)%3);d(Oh,y,.181,C,.013,.167),u(Br,y+.032,.189,C,.056,.034,.034),u([Bh,rs,os,tn][(g+2*_)%4],y,w,C,.072),u(tn,y,w+.059,C,.029)}break;case"Apple tree":d(Bs,0,.239,0,.059,.478),u(Br,0,.635,0,.283,.306,.275);for(let g=0;g<7;g++){let _=2*g*Yo/7;u(g%2?7776827:Br,.178*Math.sin(_),.496,.179*Math.cos(_),.167,.195,.162),u(os,.329*Math.sin(_),.496+g%3*.045,.329*Math.cos(_),.048)}break;case"Pine":for(let g of[-1,1]){d(Bs,g*.18,.136,g*.13,.054,.271);for(let _=0;_<3;_++)p(_===2?8371820:_===1?jl:Oh,g*.18,.361+_*.182+g*.056,g*.13,.261-_*.043,.406)}break;case"Path":for(let g=0;g<3;g++)for(let _=0;_<4;_++)h([13674630,14993061,13473654][(g+_)%3],(g-1)*.204,.02,(_-1.5)*.245,.196,.04,.237);break;case"Fence":for(let g of[-1,1])h(ss,0,.245+g*.113,0,.974,.082,.072),h(tn,g*.412,.211,0,.118,.422,.12),p(ks,g*.412,.464,0,.098,.093);for(let g=-2;g<=2;g++)h(tn,g*.131,.201,.039,.088,.389,.055);break;case"Birdbath":d(12231306,0,.05,0,.213,.1),d(tn,0,.22,0,.069,.277),d(13014900,0,.381,0,.311,.082),d(5689316,0,.425,0,.271,.014),u(qo,.155,.515,.196,.104,.105,.111),u(as,.13,.611,.236,.087),u(rs,.095,.598,.322,.043,.027,.029),u(Bs,.161,.628,.301,.012);break;case"Sofa":x(.142),h(as,0,.172,0,.711,.121,.418),h(jl,0,.335,-.176,.746,.391,.118);for(let g of[-1,1])h(jl,g*.359,.267,0,.102,.245,.445),h(7458234,g*.152,.243,.018,.294,.091,.333),h(g>0?rs:tn,g*.161,.352,-.06,.145,.141,.086,g*.141);break;case"Bed":x(.156,.218,.358),h(ss,0,.133,0,.527,.113,.745),h(tn,0,.229,0,.515,.129,.729),h(15697538,0,.279,.114,.53,.085,.521);for(let g of[-1,1])h(ss,0,.248,g*.389,.562,g>0?.215:.402,.061),h(rs,0,.263,g*.414,.491,.04,.029);u(tn,0,.321,-.224,.199,.079,.091);break;case"Plant":d(14051912,0,.117,0,.158,.234),d(ks,0,.233,0,.184,.066);for(let g=-1;g<2;g++)d(Oh,g*.074,.385,g*.041,.017,.299),u(g?Br:jl,g*.133,.529,g*.078,.12,g?.132:.257,.131),u(Bh,g*.133,g?.669:.781,g*.078,.059);break;case"Bookcase":h(ss,0,.372,-.083,.648,.73,.041);for(let g=0;g<4;g++)if(h(ks,0,.055+g*.231,0,.686,.045,.271),g!==3)for(let _=-3;_<=3;_++){let y=.152+.039*Math.cos(_+g);h([os,qo,Br,tn,as][(_+3+g)%5],_*.081,.077+g*.231+y*.5,.036,.075,y,.151)}for(let g of[-1,1])h(ss,.318*g,.384,0,.046,.751,.252);break;case"Desk":x(.378),h(ks,0,.394,0,.761,.076,.54),h(as,-.153,.458,.049,.236,.052,.221),h(tn,-.153,.483,.049,.203,.017,.188),d(os,.245,.491,-.094,.059,.139);for(let g=-1;g<=1;g++)d([as,rs,Bh][g+1],.245+g*.024,.586,-.094,.011,.165);break;case"Chair":x(.279,.158,.131),h(ks,0,.291,0,.421,.055,.365),h(as,0,.337,0,.324,.062,.297);for(let g of[-1,1])h(ss,g*.158,.491,-.15,.048,.394,.044);h(ks,0,.641,-.147,.422,.153,.047);break;case"Puppy bed":u(qo,0,.101,0,.381,.127,.316),u(tn,0,.159,0,.31,.089,.241);for(let g of[-1,1])u(os,g*.151,.23,0,.082,.079,.081);h(xd,0,.238,0,.284,.044,.069);break;case"Lamp":d(ss,0,.039,0,.183,.078),d(rs,0,.357,0,.029,.661),u(tn,0,.651,0,.204,.175,.209),p(ks,0,.808,0,.242,.198);break}}if(!r.size)return s;let v=new bt({roughness:.71,transparent:!!t,opacity:t?.63:1});for(let[m,f]of r){let g=m==="shade",_=g?new ii(1,18).rotateX(-Yo/2):m==="box"?new qt:m==="can"?new Dt(1,1,1,10):m==="cone"?new Ai(1,1,9):m==="roof"?new Dt(1,1,1,3):new Ht(1,8,6),y=v;if(g){let w=new Float32Array(_.attributes.position.count*4);w[3]=.44,_.setAttribute("color",new Ct(w,4)),y=new Xt({vertexColors:!0,transparent:!0,depthWrite:!1})}m==="roof"&&(_.rotateX(-Yo/2),_.scale(1/Math.sqrt(3),2/3,1),_.translate(0,1/3,0));let C=new Yi(_,y,f.length);C.castShadow=!n&&!t&&!g,C.receiveShadow=!g,C.userData.shade=g,f.forEach(([w,E],P)=>{C.setMatrixAt(P,w),C.setColorAt(P,new Qe(t||E))}),C.userData.owners=f.map(w=>w[2]),C.userData.height=f.map(w=>w[0].elements[13]),s.add(C)}return s}function Ql(i){if(!i)return;let e=new Set,t=new Set;i.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&t.add(n.geometry),n.material&&e.add(n.material)}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.removeFromParent(),i.clear()}function ec(i,e=!1){let t=_d(e),n=kh(t,vd(i,t));return n.position.y=-t.width*.029,n.userData.action=e?"play:home":"build",n}function Md(i){let e=_d(i.home),t=new Mt,n=i.state,s=[],r=vd(n,e),o=-1,a=0,l=0,c=!1,h=-1,u,d,p=-1,x=-1,v=0,m=e.width,f=new bt({roughness:.82}),g=new Yi(new qt(m*.968,.041*m,m*.968),f,e.rows*4);g.receiveShadow=!0,t.add(g),Array.from({length:g.count},(Z,we)=>yd(e,we)).forEach((Z,we)=>g.setMatrixAt(we,new ht().makeTranslation(Z.x,Z.y+.007*m,Z.z)));function y(Z){return r.find(we=>we.slot===Z)}function C(){for(let Z=0;Z<g.count;Z++){let we=(Z+Math.floor(Z/4))%2,Le=i.home?we?16768690:15711891:we?12245639:11259512,Ge=Z===h?y(Z)&&p!==Z?16152939:7536614:Z===o?16761155:Le;g.setColorAt(Z,new Qe(Ge))}g.instanceColor.needsUpdate=!0}function w(){Ql(u),u=kh(e,r,0,!0),t.add(u),C()}function E(){Ql(d),d=null,p=h=-1,c=!1,C()}function P(){i.notify("Choose a piece, then tap or drag it onto a free square.")}function M(Z,we,Le=!0){s.push(r),s.length>32&&s.shift(),r=Z,o=we,Le&&o>=0?(x=we,v=0):x=-1,n[e.key]=r,i.save(),w(),he(),i.sound("build")}function A(){E(),o>=0?o=-1:a=(a+1)%e.kinds.length,l=0,C(),he(),i.notify("Tap a free square to place your "+e.kinds[a].toLowerCase()+".")}function O(){E();let Z=y(o);Z?M(r.map(we=>we===Z?{...Z,turn:(Z.turn+1)%4}:we),o,!1):(l=(l+1)%4,i.sound("tap"),i.notify("Facing "+["front","right","back","left"][l]+". Tap a free square."))}function B(){if(E(),!s.length){i.notify("No changes to undo yet.");return}o=-1,x=-1,r=s.pop(),n[e.key]=r,i.save(),w(),he(),i.sound("tap")}function ee(){E(),!(o<0)&&M(r.filter(Z=>Z.slot!==o),-1)}let re=(Z,we)=>({label:Z,run:we});function he(){let Z=[re(o>=0?"New piece":e.kinds[a]+" \u203A",A),re("Rotate",O),re("Undo",B)];o>=0&&Z.push(re("Remove",ee)),Z.push(re("Done",()=>{E(),i.exit()})),i.buttons(Z)}function ae(Z,we){let Le=y(we),Ge=y(Z);if(Z<0||Ge){if(Ge&&Ge===Le){o=Z,C(),he();return}i.notify(Ge?"That square is full. Try an empty square.":"Choose a square on the grid."),i.sound("retry");return}let ge=Le?{...Le,slot:Z}:{slot:Z,kind:e.kinds[a],turn:l};M([...r.filter(ce=>ce!==Le),ge],Z),i.notify(ge.kind+" "+(Le?"moved":"placed")+"! Rotate it, move it or add another piece."),!Le&&r.length===1&&i.complete()}function le(Z){E();let we=Kl(Z,e);if(we<0){o=-1,C(),he(),P();return}let Le=y(we);if(Le){o=o===we?-1:we,o!==-1&&(a=e.kinds.indexOf(Le.kind),i.notify(Le.kind+" selected. Tap a free square to move it.")),i.sound("tap"),C(),he();return}ae(we,o)}function te(Z,we){if(!c){let ge=Kl(we||Z,e);p=y(ge)?ge:o,c=!0}let Le=Kl(Z,e);if(Le===h||(h=Le,Ql(d),d=null,C(),Le<0))return;let Ge=y(p)||{kind:e.kinds[a],turn:l};d=kh(e,[{...Ge,slot:Le}],y(Le)&&Le!==p?16740717:4058055),t.add(d)}function ye(Z){let we=c?p:o;E(),ae(Kl(Z,e),we)}function Re(Z){if(x<0||!(Z>0))return;v+=Z;let we=Math.min(1,v/.32),Le=Math.sin(we*Yo)*.062*m;for(let Ge of u.children){if(Ge.userData.shade)continue;let{owners:ge,height:ce}=Ge.userData;for(let fe=0;fe<Ge.count;fe++)ge[fe]===x&&(Ge.instanceMatrix.array[fe*16+13]=ce[fe]+Le);Ge.instanceMatrix.needsUpdate=!0}we===1&&(x=-1)}return w(),he(),{root:t,tap:le,drag:te,drop:ye,cancel:E,update:Re,hint:P,dispose:()=>Ql(t)}}var bd={market:"music-bakery-bounce",pier:"music-sunny-harbor",town:"music-sunny-harbor",home:"island-waltz",greenhouse:"music-meadow-parade",library:"music-lantern-library",bakery:"music-bakery-bounce"},a_=new Set("tap success collect retry build feed water brush bath fetch step door purchase cook pizza-pickup pizza-place pizza-reward experiment bird wind pet-puppy".split(" ")),l_=new Map([["Hello, explorer! I am ready to play.","sound5/greeting"],...Xo.map((i,e)=>[i,"sound7/sun-"+(e+1)]),...Os.map((i,e)=>[i.ask,"sound7/ask-"+(e+1)])]),c_=i=>"./assets/"+i+".mp3",h_=i=>Math.max(-1,Math.min(1,i));function Sd(){let i,e,t,n,s,r,o,a,l,c=!1,h=!1,u="town",d=0,p=0,x=0,v=0,m=0,f=0,g=-1,_,y=window.speechSynthesis,C=new Map,w=new Set,E=new Map;function P(ge,ce,fe=.08){ge&&ge.gain.setTargetAtTime(ce,i.currentTime,fe)}function M(ge,ce){let fe=i.createGain();return fe.gain.value=ce,fe.connect(ge),fe}function A(ge,ce=0){if(!i.createStereoPanner)return ge;let fe=i.createStereoPanner();return fe.pan.value=ce,fe.connect(ge),fe}function O(ge){P(t,ge?.055:.27,ge?.045:.23)}function B(ge){if(ge)try{ge.stop()}catch{}}function ee(ge,ce=!0){if(C.has(ge))return C.get(ge);let fe=fetch(c_(ge)).then(Ee=>{if(!Ee.ok)throw Error("Audio unavailable");return Ee.arrayBuffer()}).then(Ee=>i.decodeAudioData(Ee)).catch(Ee=>{throw C.delete(ge),Ee});return ce&&C.set(ge,fe),fe}function re(ge,ce,fe,Ee=1,Ne=!1,Ce=()=>{}){let qe=i.createBufferSource(),We=M(ce,fe);return qe.buffer=ge,qe.loop=Ne,qe.playbackRate.value=Ee,qe.connect(We),qe.onended=()=>{qe.disconnect(),We.disconnect(),Ce(qe)},qe.start(),qe}function he(){let ge=i.createBuffer(1,i.sampleRate*3,i.sampleRate),ce=ge.getChannelData(0);for(let Ee=0;Ee<ce.length;Ee++)ce[Ee]=2*Math.random()-1;let fe=(Ee,Ne)=>{let Ce=i.createBiquadFilter();Ce.type="bandpass",Ce.frequency.value=Ne,Ce.Q.value=.82,Ce.connect(Ee),re(ge,Ce,1,1,!0)};s=A(e),n=M(s,0),r=M(e,0),fe(n,1180),fe(r,225)}async function ae(){let ge=++p;if(B(o),o=null,!(!c||!i))try{let ce=await ee("sound5/"+bd[u],!1);ge===p&&c&&(o=re(ce,t,1,1,!0))}catch{}}function le(ge){!Object.hasOwn(bd,ge)||u===ge||(u=ge,g=-1,te(),P(n,0),P(r,0),ae())}function te(){++d,clearTimeout(_),l&&(l=null,y?.cancel()),B(a),a=null,O(!1)}function ye(ge,ce=0){if(!c||!i||document.hidden||!a_.has(ge))return;let fe=i.currentTime;if(fe-(E.get(ge)??-5)<(ge==="step"?.21:.075))return;E.set(ge,fe);let Ee=x;ee("sound5/"+ge).then(Ne=>{if(Ee!==x||document.hidden||i.currentTime-fe>1.3)return;if(w.size>=6){let I=w.values().next().value;w.delete(I),B(I)}let Ce={step:.21,brush:.39,bird:.16,water:.32,"pet-puppy":.5}[ge]??.68,qe=(ge==="step"?u==="town"?1.06:.8:1)*(.96+Math.random()*.08),We=ce?A(e,ce):e;w.add(re(Ne,We,Ce,qe,!1,I=>{w.delete(I),We!==e&&We.disconnect()}))}).catch(()=>{})}function Re(ge,ce="guide"){if(!c||document.hidden||!ge)return;te();let fe=d,Ee=()=>{fe===d&&(clearTimeout(_),a=l=null,O(!1))},Ne=l_.get(ge),Ce=()=>{if(fe===d){if(!Ne||!i){Ee();return}ee(Ne,!1).then(We=>{fe===d&&(a=re(We,e,.98,1,!1,Ee))}).catch(Ee)}};O(!0),_=setTimeout(()=>{fe===d&&te()},Math.max(12e3,ge.length*160));let qe=Array.from(y?.getVoices?.()||[]).filter(We=>We.localService&&/^en([-_]|$)/i.test(We.lang));if(!qe.length||!window.SpeechSynthesisUtterance){Ce();return}try{let We=new SpeechSynthesisUtterance(String(ge).replaceAll("\xD7"," times ").replaceAll("\xF7"," divided by ").replaceAll("="," equals ")),I=Ne||u==="library"?0:u==="bakery"?1:u==="greenhouse"?2:0;We.voice=qe[I%qe.length],We.lang=We.voice.lang,We.pitch=ce==="pet"?1.2:u==="bakery"?.94:u==="greenhouse"?1.08:1,We.rate=.91,We.volume=.88,We.onend=Ee,We.onerror=Ce,l=We,y.speak(We)}catch{Ce()}}function Z(ge){if(h)return;if(!ge){c=!1,te(),++x,w.forEach(B),w.clear(),P(e,0),i?.suspend().catch(()=>{});return}let ce=c;c=!0;try{if(!i){let fe=window.AudioContext||window.webkitAudioContext;if(!fe)return;i=new fe,e=M(i.destination,.76),t=M(e,.27),he()}i.resume().catch(()=>{}),P(e,.76),!ce&&!o&&ae()}catch{}}function we(ge,ce){if(!c||!i||document.hidden)return;let fe=i.currentTime;if(ce&&fe>=v&&(v=fe+.39,ye("step")),u!=="town")return;let Ee=Math.hypot(ge.x,ge.z),Ne=1/(1+Ee*Ee*.086);Math.abs(Ne-g)>.005&&(P(n,Ne*.135),P(r,.044),g=Ne),s.pan&&fe>=f&&(f=fe+.1,s.pan.setTargetAtTime(h_(-ge.x/5)*.67,fe,.1)),fe>=m&&(m=fe+6+Math.random()*9,ye("bird",Math.random()*1.5-.75))}function Le(){document.hidden?(te(),i?.suspend().catch(()=>{})):c&&i?.resume().catch(()=>{})}document.addEventListener("visibilitychange",Le);function Ge(){h||(document.removeEventListener("visibilitychange",Le),Z(!1),h=!0,++p,B(o),C.clear(),i?.close().catch(()=>{}))}return{enable:Z,say:Re,play:ye,location:le,update:we,dispose:Ge,quiet:te}}var Ke=i=>document.getElementById(i),Td={close:"M6 6l12 12M18 6 6 18",pause:"M8 5v14M16 5v14",build:"M3 20 13 10m-3-5 4-3 7 7-3 4zM2 19l3 3M8 12l4 4",view:"M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0",map:"M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17",hint:"M9 17h6v-1c0-3 4-3 4-8a7 7 0 0 0-14 0c0 4 4 5 4 8zM10 21h4",audio:"M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5"};function Zo(i,e=i){Ke(i).innerHTML='<svg viewBox="0 0 24 24"><path d="'+Td[e]+'"/></svg>'}for(let i in Td)Ke(i)&&Zo(i);var Lt=Ke("sheet"),Yn=Ke("contents");Ke("close").onclick=()=>Lt.close();function Tt(i,e,t=Yn,n=""){let s=document.createElement("button");return s.textContent=i,s.className=n,s.onclick=e,t.append(s),s}function kr(i,e){let t=document.createElement("a");t.textContent=i,t.href=e,Yn.append(t)}function Zn(i){let e=document.createElement("p");e.textContent=i,Yn.append(e)}function ls(i,e,t){let n=document.createElement("label");n.textContent=i;let s=document.createElement(t?"select":"input");if(t)for(let r of t)s.add(new Option(r,r));else s.maxLength=20;return s.value=e,n.append(s),Yn.append(n),s}function oi(i){Yn.replaceChildren(),Lt.querySelector("h2").textContent=i,Lt.open||Lt.showModal(),Lt.scrollTop=0}var wd;function Ft(i,e=3e3){clearTimeout(wd),Ke("notice").hidden=!1,Ke("notice").textContent=i,wd=setTimeout(()=>Ke("notice").hidden=!0,e)}function zh(i,e){let t=Ke(i);t.replaceChildren();for(let n of e)Tt(n.label,n.run,t,n.active?"active":"")}function Ed(i){let e=Ke("game"),t=Ke("stick"),n=new Map,s=new Set,r=null,o=0,a=0,l=!1,c=0;function h(){s.clear(),r=null,o=a=0,t.querySelector("i").style.transform="",n.clear(),i.cancel(),l=!1,c=0}addEventListener("blur",h),new MutationObserver(h).observe(Lt,{attributes:!0,attributeFilter:["open"]}),addEventListener("keydown",x=>{Lt.open||x.ctrlKey||x.metaKey||x.altKey||x.repeat||(s.add(x.code),x.code==="Escape"&&Ke("pause").click(),x.code==="KeyE"&&!Ke("context").hidden&&Ke("context").click(),x.code==="KeyV"&&Ke("view").click(),x.code==="KeyM"&&Ke("map").click(),x.code==="Space"&&(x.target===e||x.target===document.body)&&(x.preventDefault(),i.jump()))}),addEventListener("keyup",x=>s.delete(x.code));let u=(x,v)=>Number(s.has(x)||s.has(v));function d(x){if(r!==x.pointerId)return;let v=t.getBoundingClientRect(),m=x.clientX-v.x-v.width/2,f=x.clientY-v.y-v.height/2,g=Math.max(v.width*.34,Math.hypot(m,f));o=m/g,a=-f/g,t.querySelector("i").style.transform="translate("+o*27+"px,"+-a*27+"px)"}t.onpointerdown=x=>{r===null&&(r=x.pointerId,t.setPointerCapture(r),d(x))},t.onpointermove=d,t.onlostpointercapture=x=>{x.pointerId===r&&(r=null,o=a=0,t.querySelector("i").style.transform="")},e.addEventListener("wheel",x=>{x.preventDefault(),i.zoom(x.deltaY*.005)},{passive:!1});let p=()=>{let[x,v]=n.values();return Math.hypot(x.x-v.x,x.y-v.y)};return e.onpointerdown=x=>{if(x.button!==0)return;e.setPointerCapture(x.pointerId);let v=x.clientX,m=x.clientY;if(n.set(x.pointerId,{x:v,y:m,x0:v,y0:m,hit:i.hit(v,m)}),n.size>1){c=p(),l=!1,i.cancel();for(let f of n.values())f.skip=!0}},e.onpointermove=x=>{let v=n.get(x.pointerId);if(!v)return;let m=x.clientX,f=x.clientY,g=m-v.x,_=f-v.y;if(v.x=m,v.y=f,n.size>1){let y=p();i.zoom((c-y)*.016),c=y;return}v.skip||!l&&Math.hypot(m-v.x0,f-v.y0)<7||(l||i.drag(v.hit,v.x0,v.y0,0,0),l=!0,i.drag(v.hit,m,f,g,_))},e.onpointerup=x=>{let v=n.get(x.pointerId);n.delete(x.pointerId),!(!v||v.skip)&&(l?i.drop(v.hit,x.clientX,x.clientY):i.tap(v.hit,v.x0,v.y0),l=!1)},e.onpointercancel=h,e.onlostpointercapture=x=>{n.has(x.pointerId)&&h()},{reset:h,read(){return[o+u("KeyD","ArrowRight")-u("KeyA","ArrowLeft"),a+u("KeyW","ArrowUp")-u("KeyS","ArrowDown"),u("Equal","KeyQ")-u("KeyR"),s.has("ShiftLeft")]}}}var ai=wr.clamp,hn=(i=0,e=0,t=0)=>new G(i,e,t),Bn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),tc=u_(),ft=tc.profiles[tc.active],vt=ql(ft),bn=vt.settings,zr=()=>ft.pet==="puppy"?ft.petName:vt.pet,Hh=!1;function Jn(){!f_(tc)&&!Hh&&(Hh=!0,Ft(d_(tc)==="stale"?"Progress changed in another tab. Reload to use it.":"Storage unavailable. This session cannot be saved.",12e3))}var Ut=Sd(),cs=bn.quality||((navigator.hardwareConcurrency||4)<5?"low":navigator.maxTouchPoints?"balanced":"high"),gn=bn.audio??ft.soundChoice5==="enabled",Ad=!1,Vh;Zo("audio",gn?"audio":"mute");addEventListener("bq:update-ready",i=>{Vh=i.detail,Ft("A new version is ready in Pause.")});function Pd(){Ad||(Ad=!0,Ut.enable(gn))}addEventListener("pointerdown",Pd,{once:!0});addEventListener("keydown",Pd,{once:!0});var Rd={market:"Pay for a toy",pier:"Feed the penguins",bakery:"Share the cookies",greenhouse:"Grow a bean",library:"Find the paper sun",build:"Build the garden",home:"Decorate my room"},Cd={bakery:"Visit the bakery",greenhouse:"Visit the greenhouse",library:"Visit the library",build:"Build in the garden"},Id=()=>new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));async function g_(){let i=Ke("game"),e=new Gl({canvas:i,antialias:cs!=="low",powerPreference:"high-performance"}),t=new fo,n=new Qt(50,1,.045,150),s=qf(e,t,cs),r=new Mt;t.add(r);let o={root:r,quality:cs,obstacles:Vf()},a=$f(o),l=Yf(r),c={},h={};Ke("loader").textContent="Opening the village shops\u2026",await Id();for(let[D,K]of Object.entries(Ln)){let de=nd(D);c[D]=de.userData.door,h[D]=de,Ir(de),de.position.set(K.x,0,K.z),de.rotation.y=K.a,de.userData.action="enter:"+D,de.traverse(be=>{be.isMesh&&(be.castShadow=!be.material.transparent,be.receiveShadow=!0)}),r.add(de)}let u=Eh(o.obstacles),d=Eh([{x:0,z:-1.5,w:4,d:2.4},{x:2.9,z:-1.8,w:.63,d:.63}],Hf),p=new tt(new Eo(.25,.34,40),new Xt({color:16773533,side:Kt,depthWrite:!1}));p.visible=!1,p.rotation.x=-Math.PI/2,t.add(p);let x,v,m=fd(),f=m.position;m.userData.action="pet",m.add(zo(.63)),t.add(m),f.set(1.16,0,7.25);let g=Nh(ft.outfit),_=g.position;_.set(0,0,7.25),g.rotation.y=Math.PI,g.add(zo(.78)),t.add(g);let y=new tt(new Ht(.15,20,12),new bt({color:16011574,roughness:.45}));y.add(new tt(new mn(.149,.014,6,22),new Xt({color:16771988}))),y.visible=!1,t.add(y);let C=new tt(new Dt(.24,.31,.15,24),new bt({color:3902359})),w=new tt(new Ht(.215,20,12),new bt({color:12740663}));w.position.y=.055,w.scale.y=.37,C.add(w),t.add(C),C.visible=!1;let E=new tt(new gr(.19),new bt({color:16765763,emissive:16755485,emissiveIntensity:.6}));t.add(E);let P="town",M="explore",A,O,B,ee=0,re=.161,he=5.1,ae=!1,le=!0,te=[],ye,Re,Z=[],we=0,Le="",Ge=0,ge=0,ce="",fe=0,Ee=null,Ne=-5,Ce=0,qe=!1,We=null,I=0,Y=()=>P!=="town",ne=()=>Y()?d:u;function z(D,K){let de=Wf(ft,D);if(Jn(),H(),Ut.play("success"),ce="happy",fe=ge+2,D==="build"){Ft(de?"Garden built!  +5 stars"+(vt.ribbon?" \xB7 Festival complete!":""):"Design saved");return}oi(de?"You earned "+de+" stars!":"Well done!"),Zn(K),vt.ribbon&&Zn("The festival is ready! Your puppy earned a golden festival tag."),Tt("Continue exploring",()=>{Lt.close(),S(),ue()},Yn,"primary"),Tt("See my mission",Ae)}Lt.addEventListener("close",()=>{M==="lesson"&&vt.lessons[P]?.done&&S()});function H(){Ke("name").textContent=ft.name,Ke("stars").textContent=ft.stars;let D=Ls(vt);if(Ke("tips").textContent=bn.intro?"Tap to walk \xB7 Drag to look":"Tap to walk \xB7 Meet your puppy",Ke("goal").textContent=Cd[D]||"Festival complete!",Ke("progress").textContent="Sunbeam Festival \xB7 "+Object.keys(vt.stops).length+"/4",vt.ribbon&&!m.getObjectByName("medal")){let K=new tt(new gr(.095),new bt({color:16761616,emissive:13211136}));K.name="medal",K.position.set(0,.39,.37),m.add(K)}}function oe(){x&&ko(x),x=ec(vt.build),x.userData.action="build",r.add(x),P==="home"&&(v&&ko(v),v=ec(vt.build,!0),A.add(v))}function J(){te=[],ye=null,p.visible=!1}function pe(D,K){if(J(),te=ne().path(_,D),!te.length&&Bn(D,_)>.8){Ft("Try a clear spot on the path.");return}if(ye=K,te.length){let de=te.at(-1);p.position.set(de.x,.049,de.z),p.visible=!0}Ke("tips").hidden=!0}function Te(D,K,de){let be=0;for(;K.length&&de>1e-4;){let ve=K[0],Pe=Bn(ve,D.position);if(Pe<.008){K.shift();continue}let Be=(ve.x-D.position.x)/Pe,ke=(ve.z-D.position.z)/Pe,Ze=Math.min(de,Pe);D.position.x+=Ze*Be,D.position.z+=Ze*ke,D.rotation.y=Math.atan2(Be,ke),de-=Ze,be+=Ze,Ze>=Pe&&K.shift()}return be}function Me(){Z=[],we=0,Ge=0,Ee=null,t.add(y),y.visible=C.visible=!1}function T(D){if(M=D,document.body.className=D,le=!0,D!=="explore"&&Re){let K=c[Re.id];K&&(K.rotation.y=0),Re=null}Ke("lesson").hidden=D!=="lesson",Ke("bar").hidden=D!=="build",g.visible=D==="explore"&&!ae,m.visible=D==="explore",O&&(O.visible=D==="explore"),A&&(A.userData.rafters.visible=D==="explore"),E.visible=!1,J(),Me(),We=null,Ke("context").hidden=!0,e.shadowMap.needsUpdate=!0}function S(){B&&(B.root.removeFromParent(),B.dispose?.(),B=null,Ut.quiet(),T("explore"),oe(),N())}function $(){A&&(ko(A),A=null,O=null,v=null)}function ue(){if(S(),!Y())return;$(),r.visible=!0;let D=Ln[P],K=Ds(D,2.65);P="town",_.set(K.x,0,K.z),f.copy(_),f.z+=.93,f.x+=.4,ee=D.a+(ae?Math.PI:0),g.rotation.y=D.a,re=ae?.06:.185,Ut.location(P),Ut.play("door"),T("explore"),N()}function Se(D){S(),$(),Re=null,P=D,r.visible=!1,A=id(D),t.add(A),O=ud(D),O.position.set(2.9,0,-1.8),O.rotation.y=-.6,O.add(zo(.66)),O.userData.action="play:"+D,A.add(O),P==="home"&&(v=ec(vt.build,!0),A.add(v)),_.set(0,0,3.23),f.set(1.15,0,3.12),g.rotation.y=m.rotation.y=Math.PI,ee=0,re=.24,T("explore"),Ut.location(D),Ut.play("door");let K=Ln[D];Ce=ge+4,Ft(K.host+" \xB7 "+K.line),Ut.say(K.line,"keeper"),N()}function _e(D){let K=Ln[D],de=Ds(K),be=()=>{Bn(_,de)>1.1||(g.rotation.y=K.a+Math.PI,ce="open",fe=ge+.55,Re={id:D,start:ge})};Bn(_,de)<1.1?be():pe(de,be)}function He(D=!1){Lt.open&&Lt.close(),S(),D||ue(),T("build"),x.visible=!1,v&&(v.visible=!1),B=Md({state:vt.build,home:D,save:Jn,sound:Ut.play,notify:Ft,buttons:K=>zh("bar",K),exit:S,complete:()=>{D?Ft("Room design saved."):z("build")}}),t.add(B.root),Ft("Pick a piece, then tap a tile. Drag a piece to move it.",3200)}function Ie(){if(P==="home"){He(!0);return}let D=P;if(!Y())return;vt.lessons[D]?.done&&(vt.lessons[D]={});let K=vt.lessons[D]??={},de={market:"shop",pier:"penguin",bakery:"cookie",greenhouse:"plant",library:"story"}[D],be={market:"math",pier:"math",bakery:"math",greenhouse:"science",library:"english"}[D];K.grade??=ft.grades[be],K.level??=p_(ft,de,K.grade),T("lesson"),Ke("notice").hidden=!0,B=gd(D,{state:K,grade:K.grade,level:K.level,save:Jn,sound:Ut.play,say:ve=>Ut.say(ve,D==="library"?"narrator":"guide"),attempt:(ve,Pe)=>Gf(ft,D,ve,Pe),complete:ve=>z(D,ve),ui(ve,Pe,Be=[]){Ke("title").textContent=ve,Ke("instruction").textContent=Pe,zh("answers",Be),Jn()}}),B.root.position.set(0,.91,-1.5),t.add(B.root)}function Ve(D,K){Ke("context").textContent!==D&&(Ke("context").textContent=D),Ke("context").hidden=!1,Ke("tips").hidden=!0,We=K}function N(){if(M==="explore"){if(Y())return _.z>3.95?Ve("Go outside",ue):Ve(Rd[P],Ie);for(let[D,K]of Object.entries(Ln))if(Bn(_,Ds(K))<2.33)return Ve("Enter "+K.name,()=>_e(D));if(Bn(_,{x:-12,z:9.5})<4.6)return Ve("Build here",()=>He());We=null,Ke("context").hidden=!0}}Ke("context").onclick=()=>We?.();function F(D,K=2){Me(),Le=D,Ge=ge+K,ce=D==="brush"?"brush":"pet",fe=ge+1.25,g.rotation.y=Math.atan2(f.x-_.x,f.z-_.z),m.rotation.y=g.rotation.y+Math.PI,Ut.play(D==="brush"?"brush":"pet-puppy"),vt.care[D]=(vt.care[D]||0)+1,Jn()}function k(D){F("eat",2.7),C.visible=!0,C.position.copy(f),C.position.y=.085,C.position.x+=.58*Math.sin(m.rotation.y),C.position.z+=.58*Math.cos(m.rotation.y),w.material.color.set(D?6606842:11361322),Ut.play(D?"water":"feed"),Ft(D?"A cool drink!":"Crunch, crunch!")}function V(){Me(),J();let D=ne();for(let K of[0,.6,-.6,1.52,-1.52,Math.PI,2.2,-2.2]){let de=ee+K;for(let be=Y()?3.2:6;be>=1.6;be-=.8){let ve=hn(_.x-be*Math.sin(de),.15,_.z-be*Math.cos(de));if(D.clear(_,ve)){Ee={dst:ve,start:ge,from:hn(_.x,1.16,_.z),phase:0},y.visible=!0,y.position.copy(Ee.from),Ut.play("fetch"),ce="carry",fe=ge+.3,Z=D.path(f,ve),Ft("Fetch, "+zr()+"!");return}}}Ft("Let\u2019s find a little more space.")}function X(D){let K=0;if(Ee){let de=Ee;if(de.phase===0){let be=ai((ge-de.start)/.82,0,1);y.position.lerpVectors(de.from,de.dst,be),y.position.y+=5.3*be*(1-be),K=Te(m,Z,D*4.3)/D,be===1&&!Z.length&&(de.phase=1,m.userData.mouth.add(y),y.position.set(0,0,0),we=0)}Ee&&de.phase===1&&(Bn(f,_)<1.03?(F("happy"),Ft("Good catch, "+zr()+"!")):(ge>we&&(Z=ne().path(f,_),we=ge+.36),K=Te(m,Z,D*4.4)/D))}else if(ge>=Ge){if(C.visible=!1,ge>=we){we=ge+.42;let de=hn(_.x+1.04*Math.cos(ee),0,_.z-.99*Math.sin(ee)),be=ne().free(de.x,de.z)?de:_;Z=Bn(f,be)>.52?ne().path(f,be):[]}Z.length&&(Bn(f,_)>.92||Bn(Z.at(-1),_)>.94)&&(K=Te(m,Z,D*ai(Bn(_,f)*1.72,1.7,5.6))/D)}m.userData.tick(ge,D,K,Ee?.phase===1?"carry":ge<Ge?Le:K>3?"run":K?"walk":"idle")}function q(){oi(zr()+" the puppy");for(let[D,K]of[["Play fetch",V],["Pet my puppy",()=>F("happy")],["Brush fur",()=>{F("brush"),Ft("Stroke your puppy by dragging across the fur.")}],["Give food",()=>k(!1)],["Give water",()=>k(!0)],["Sit",()=>F("sit",4)]])Tt(D,()=>{Lt.close(),K()},Yn,D==="Play fetch"?"primary":"")}function R(D){if(Lt.close(),S(),M==="atlas"&&T("explore"),Re){let K=c[Re.id];K&&(K.rotation.y=0),Re=null}if(Ln[D])Se(D);else if(D==="build")He();else{ue(),Me(),J();let K=D==="park";_.set(K?4:0,0,K?10.2:7.25),f.copy(_),K?f.z+=1.05:f.x+=1.05,ee=K?-1.46:0,re=K?.28:.161,le=!0,g.rotation.y=m.rotation.y=Math.PI+ee}}let b=document.createElement("div"),U=[];b.id="atlas",document.body.append(b);function W(D,K,de,be,ve){let Pe=Tt(K,()=>R(D),b);U.push([Pe,de,be,ve])}for(let[D,K]of Object.entries(Ln))W(D,K.name,K.x,2.1,K.z);W("park","Play park",9,1.2,9),W("town","Town square",0,0,1.85),W("build","My land",-12,0,9);let j=document.createElement("footer");b.append(j),Tt("Back",()=>T("explore"),j),Tt("Places",Q,j);function Q(){oi("Village places"),Tt("Town square",()=>R("town"));for(let[D,K]of Object.entries(Ln))Tt(K.name,()=>R(D));Tt("Play park",()=>R("park")),Tt("My land",()=>R("build")),kr("Classic village & all activities","./classic.html")}function ie(){if(M==="atlas"){T("explore");return}if(Y()||M!=="explore")return Q();T("atlas"),hs(0)}function Ae(){oi("Sunbeam Festival"),Zn(vt.ribbon?"The village is ready! Your puppy has a golden tag.":"Bake treats, grow a garden and help Hana find her lost festival sun.");for(let D of Object.keys(Cd))Tt((vt.stops[D]?"\u2713  ":"")+Rd[D],()=>R(D),Yn,Ls(vt)===D?"primary":"");!Y()&&Ls(vt)&&Ln[Ls(vt)]&&Tt("Walk me there",()=>{Lt.close(),_e(Ls(vt))})}function Ue(){oi(bn.intro?"My explorer":"Meet your explorer");let D=ls("Nickname",ft.name),K=ls("Puppy",zr()),de=ls("Outfit",ft.outfit,["teal","coral","plum"]),be=ls("Sound",gn?"on":"off",["on","off"]);Zn("Tap a path to walk with your puppy. Drag to look around. Tap the bakery to visit Poppy."),ft.onboardingComplete&&ft.pet!=="puppy"&&Zn("Your other pets are waiting in the classic village."),Tt("Save explorer",()=>{if(ft.name=D.value.trim()||"Explorer",vt.pet=K.value.trim()||"Moss",ft.pet==="puppy"&&(ft.petName=vt.pet),ft.outfit!==de.value){ft.outfit=de.value;let Pe=g;g=Nh(ft.outfit),g.position.copy(_),_=g.position,g.rotation.copy(Pe.rotation),g.add(zo(.78)),g.visible=!ae,t.add(g),ko(Pe)}let ve=!bn.intro;if(bn.intro=!0,gn=bn.audio=be.value==="on",Zo("audio",gn?"audio":"mute"),Ut.enable(gn),!ft.onboardingComplete&&!ft.arrival&&(ft.onboardingComplete=!0,ft.pet="puppy",ft.petName=vt.pet,ft.soundChoice5=gn?"enabled":"saved"),Jn(),H(),Lt.close(),ve){let Pe="Walk with "+zr()+". Tap the bakery to start!";Ft(Pe,5500),Ut.say(Pe)}},Yn,"primary"),kr("Profiles, pets and parent dashboard","./classic.html")}function Xe(){oi("Game settings");let D=ls("Graphics",cs,["low","balanced","high"]),K=ls("Motion",ft.reducedMotion?"reduced":"normal",["normal","reduced"]),de={};for(let ve of["math","science","english"])de[ve]=ls(ve==="english"?"Reading grade":ve==="math"?"Math grade":"Science grade",ft.grades[ve],[1,2,3,4,5]);Zn("New activities use these grades. In-progress activities keep their level."),Tt("Save settings",()=>{bn.quality=D.value,ft.reducedMotion=K.value==="reduced";for(let ve in de)ft.grades[ve]=+de[ve].value;Jn(),Lt.close(),cs!==bn.quality&&location.reload()},Yn,"primary");let be=vt.history;Zn("Festival practice \xB7 "+be.length+" recent answers. Correct answers after hints or retries count as assisted. Practice alone does not certify mastery.");for(let[ve,Pe]of Object.entries({market:"Counting change",pier:"Sharing fish",bakery:"Sharing cookies",greenhouse:"Growing beans",library:"Story clues"})){let Be=be.filter(Je=>Je.id===ve);if(!Be.length)continue;let ke=Be.filter(Je=>Je.correct&&Je.assisted).length,Ze=Be.filter(Je=>Je.correct&&!Je.assisted).length;Zn(Pe+" \xB7 "+Ze+" correct without help, "+ke+" with help, "+(Be.length-ke-Ze)+" to review.")}kr("Classic parent reports and backups","./classic.html#parents")}function Ye(){oi("Take a break"),Tt("Keep playing",()=>Lt.close(),Yn,"primary"),M==="atlas"?Tt("Close map",()=>R("town")):M!=="explore"&&Tt("Leave activity",()=>{Lt.close(),S()}),Y()&&Tt("Go outside",()=>{Lt.close(),ue()}),Tt(bn.dusk?"Sunny morning":"Golden sunset",()=>{bn.dusk=!bn.dusk,Jn(),Lt.close()}),Tt("Settings & progress",Xe),Tt("How to play",()=>{oi("How to play"),Zn("Tap a path to walk. Drag to look around. Pinch to zoom. Tap a shop or use the map. In a lesson, drag things or tap one and then its destination."),Zn("Keyboard \xB7 WASD walks, Shift runs, Space jumps, V changes view, E interacts and M opens the map."),Tt("Try the festival",Ae)}),Vh&&Tt("Update Brain Quest",()=>{Jn(),Vh.apply()}),kr("Classic game & parent area","./classic.html")}Ke("tips").onclick=Ue,Ke("profile").onclick=Ue,Ke("pet").onclick=q,Ke("pause").onclick=Ye,Ke("map").onclick=ie,Ke("quest").onclick=Ae,Ke("view").onclick=()=>{M==="explore"&&(ae=!ae,re=ae?.083:ai(re,.17,.72),g.visible=!ae,Ft(ae?"Discovery view \xB7 Drag to look around":"Adventure view"),le=!0)},Ke("build").onclick=()=>He(P==="home"),Ke("audio").onclick=()=>{gn=!gn,Ut.enable(gn),Zo("audio",gn?"audio":"mute"),bn.audio=gn,Jn(),gn&&(M==="lesson"?B.repeat?.():Ut.say("Hello, explorer! I am ready to play.")),Ft(gn?"Sound on":"Sound off")},Ke("hint").onclick=()=>{if(M==="atlas"){Ft("Tap a name to visit.");return}if(M==="lesson"){let D=vt.lessons[P];D.hints=(D.hints||0)+1,Jn();let K=B.hint();K&&Ft(K,5e3)}else if(M==="build")Ft("Choose a piece and tap a tile. Tap it again to move or turn it.");else{let D=Y()?"Tap the table to start. Use the map to go outside.":"Tap a building, or tap the map to visit any place.";Ft(D),Ut.say(D)}},Ke("instruction").onclick=()=>{gn?B?.repeat?.():Ke("audio").click()};let rt=new Po,dt=new Gn(hn(0,1,0),0);function nn(D,K){rt.setFromCamera({x:D/innerWidth*2-1,y:1-K/innerHeight*2},n)}function jt(D,K){nn(D,K),dt.constant=M!=="explore"&&Y()?-.91:0;let de=rt.ray.intersectPlane(dt,hn());return de&&M==="lesson"&&de.sub(B.root.position),de}function Sn(D,K,de){if(M==="build"||M==="atlas")return null;nn(D,K);let be=M==="lesson"?[B.root]:Y()?[m,A]:[m,r];for(let ve of rt.intersectObjects(be)){let Pe,Be=!0;for(let ke=ve.object;ke;ke=ke.parent){if(!ke.visible){Be=!1;break}Pe||(Pe=ke.userData.action)}if(!(!Be||de&&Pe===de)){if(Pe)return Pe;if(M==="explore"&&ve.object.material?.depthWrite!==!1)return null}}return null}let kn=Ed({hit:Sn,cancel:()=>B?.cancel?.(),zoom(D){M==="explore"&&(he=ai(he+D,2.1,8))},jump(){ge-Ne>.7&&M==="explore"&&(Ne=ge)},tap(D,K,de){if(M==="atlas")return;if(M==="lesson"){D&&B.tap(D);return}let be=jt(K,de);if(M==="build"){be&&B.tap(be);return}if(D?.startsWith("enter:"))return _e(D.slice(6));if(D?.startsWith("play:"))return Ie();if(D==="pet"){F("happy"),Ft(zr()+" loves that!");return}if(D==="build")return He();if(D){o.play(D),Ut.play(D==="fountain"?"water":"tap"),D==="bench"&&F("sit");return}be&&be.distanceTo(_)<44&&pe(be)},drag(D,K,de,be,ve){if(M!=="atlas")if(M==="explore"){if(D==="pet"){Ge<ge+.8&&F("brush");return}ee-=be*.005,re=ai(re+ve*.004,ae?-.99:-.08,ae?1.13:.96),Ke("tips").hidden=!0}else{let Pe=jt(K,de);Pe&&(M==="lesson"?D&&B.drag(D,Pe):B.drag(Pe))}},drop(D,K,de){let be=jt(K,de);if(!be){B?.cancel?.();return}M==="lesson"&&D&&B.drop(D,Sn(K,de,D),be),M==="build"&&B.drop(be)}}),$n=hn(),kt=hn(),xn=hn(),li=hn();function hs(D){let K=innerWidth/innerHeight,de=ai(51+Math.max(0,1.35-K)*20,50,72);if(M==="atlas"){let ve=Math.max(53,40/K);kt.set(0,0,3.3),xn.set(0,ve*.79,3.3+ve*.613),de=47,n.far=Math.max(150,ve+65)}else if(M!=="explore"){let ve=Y(),Pe=ve?4.65:10.3,Be=ve?M==="build"?.99:.73:1.13,ke=ve?-1.5:9.5,Ze=ve?0:-12;kt.set(Ze,ve?1.04:.32,ke);let Je=Math.max(ve?5.15:11.8,Pe/(2*Math.tan(de*Math.PI/360)*K)+.66);xn.copy(kt).add(hn(0,Je*Math.sin(Be),Je*Math.cos(Be))),ve&&Je>6&&(xn.copy(kt).add(hn(0,3.16,3.8)),de=2*Math.atan(Pe/(2*4.18*K))*180/Math.PI),kt.z+=ve?.36:.66}else if(ae)g.visible=!1,de+=9,xn.copy(_),xn.y=1.44,kt.copy(xn).sub(hn(Math.sin(ee)*Math.cos(re),Math.sin(re),Math.cos(ee)*Math.cos(re)));else{let ve=Math.sin(ee),Pe=Math.cos(ee),Be=Math.min(he,Y()?3.8:8),ke=Y()?[{x:-5,z:0,w:2.3,d:10},{x:5,z:0,w:2.3,d:10},{x:0,z:-5,w:10,d:2.8}]:o.obstacles;for(let Je=.4;Je<Be;Je+=.14){let xt=_.x+ve*Je,ct=_.z+Pe*Je;if(ke.some(it=>Math.abs(xt-it.x)<it.w*.5+.15&&Math.abs(ct-it.z)<it.d*.5+.15)){Be=Je;break}}g.visible=Be>1.65;let Ze=Math.max(0,re);xn.set(_.x+Be*ve*Math.cos(Ze),1.55+Be*Math.sin(Ze),_.z+Be*Pe*Math.cos(Ze)),kt.set(_.x-1.7*ve,1.3-re*1.25,_.z-1.7*Pe)}let be=le||ft.reducedMotion||ae?1:1-Math.exp(-16*D);if($n.lerp(kt,be),n.position.lerp(xn,be),n.lookAt($n),n.aspect=K,n.fov=de,n.updateProjectionMatrix(),n.updateMatrixWorld(),le=!1,M==="atlas")for(let[ve,Pe,Be,ke]of U){let Ze=hn(Pe,Be,ke).project(n);ve.style.left=ai((1+Ze.x)*innerWidth/2,ve.offsetWidth/2+3,innerWidth-ve.offsetWidth/2-3)+"px",ve.style.top=ai((1-Ze.y)*innerHeight/2,24,innerHeight-24)+"px"}}function Jo(D){if(ge+=D,M==="explore"){let[K,de,be,ve]=kn.read();ee+=D*be*2;let Pe=ve?5.6:3.35,Be=0;if(Re){let{id:Je,start:xt}=Re,ct=c[Je],it=(ge-xt)/.56;ct&&(ct.rotation.y=-1.4*ai(it,0,1)),it>=1&&(ct&&(ct.rotation.y=0),Se(Je))}else if(K||de){J(),Ke("tips").hidden=!0;let Je=ai(Math.hypot(K,de),1,2),xt=(K*Math.cos(ee)-de*Math.sin(ee))*Pe/Je,ct=(-K*Math.sin(ee)-de*Math.cos(ee))*Pe/Je,it=Math.max(1,Math.ceil(D*Pe/.15)),je=_.clone();for(let Et=0;Et<it;Et++)ne().free(_.x+xt*D/it,_.z)&&(_.x+=xt*D/it),ne().free(_.x,_.z+ct*D/it)&&(_.z+=ct*D/it);Be=Bn(je,_),g.rotation.y=Math.atan2(xt,ct)}else if(Be=Te(g,te,Pe*D),!te.length){let Je=ye;J(),Je?.()}let ke=(ge-Ne)/.6;_.y=ke<=1&&!ft.reducedMotion?.51*Math.sin(ke*Math.PI):0,g.userData.tick(ge,D,Be/D,ke<1?"jump":ge<fe?ce:Be?ve?"run":"walk":"idle"),X(D),O?.userData.tick(ge,D,0,ge<Ce?"talk":"idle"),N(),Ut.update(_,Be>.01);let Ze=Ls(vt);if(E.visible=!Y()&&!!Ze,E.visible){let Je=Ze==="build"?{x:-12,z:9.5}:Ds(Ln[Ze],1.05);E.position.set(Je.x,2.35+.13*Math.sin(3*ge),Je.z),E.rotation.y=ge*2}}else B?.tick?.(ge,D),B?.update?.(D),Ut.update(_,!1);hs(D),!Y()&&!ft.reducedMotion&&(a(ge,D),l(ge)),s(n,ge,Y(),bn.dusk),M==="atlas"&&(t.fog.density=.003)}let ci=1,hi=0,us=0,zs=0,$o=0,Ko=performance.now(),L=null,se=e.getContext();function me(){let K=ci*Math.min(devicePixelRatio,Math.sqrt((cs==="high"?194e4:cs==="balanced"?115e4:6e5)/(innerWidth*innerHeight)));e.setSize(Math.round(innerWidth*K),Math.round(innerHeight*K),!1),le=!0}function xe(){requestAnimationFrame(xe);let D=performance.now(),K=ai((D-Ko)*.001,.001,.21);if(Ko=D,document.hidden||Lt.open||se.isContextLost()){zs=D;return}if(Jo(K),L){if(se.clientWaitSync(L,0,0)===se.TIMEOUT_EXPIRED)return;if(se.deleteSync(L),L=null,D-zs<8e3&&(hi++,us+=D-zs),hi>22||hi>=4&&us/hi>120){let de=us/hi,be=de>120?Math.max(.55,ci*.72):de>48?Math.max(.55,ci*.85):de<24?Math.min(1,ci*1.1):ci;be!==ci&&(ci=be,me()),us=hi=0}}e.render(t,n),$o++,zs=D,L=se.fenceSync(se.SYNC_GPU_COMMANDS_COMPLETE,0)}if(e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,addEventListener("resize",me),me(),H(),oe(),T("explore"),Jn(),location.hash==="#qa"){let D=Object.fromEntries(Object.entries(Ln).map(([K,de])=>{let be=Ds(de),ve=u.path(_,be).at(-1);return[K,!!ve&&Bn(ve,be)<.01]}));window.bqQA=()=>{let K={};t.updateMatrixWorld(!0);let de=be=>{let ve=be.clone().project(n);return{x:(1+ve.x)*innerWidth/2,y:(1-ve.y)*innerHeight/2}};return(B?.root||t).traverseVisible(be=>{let ve=be.userData.action;if(!ve||K[ve])return;let Pe=new Wn().setFromObject(be).getCenter(hn());K[ve]=de(Pe)}),{access:D,mode:M,location:P,targets:K,player:_.toArray(),dog:f.toArray(),first:ae,fetching:Ee?.phase,quality:cs,serial:$o,scale:ci,frames:hi,average:us/(hi||1),calls:e.info.render.calls,triangles:e.info.render.triangles,memory:e.info.memory,center:de(hn(-12,0,9.5)),door:de(hn(-11.9,1.3,1))}}}addEventListener("pagehide",D=>{D.persisted||(Ut.dispose(),e.dispose())}),addEventListener("pageshow",D=>{D.persisted&&location.reload()}),addEventListener("storage",D=>{D.key===m_&&(Hh=!0,oi("Progress changed"),Zn("Another tab saved your game. Reload to continue with the newest progress."),Tt("Reload",()=>location.reload()))}),i.addEventListener("webglcontextlost",D=>{D.preventDefault(),oi("Graphics paused"),Tt("Restart world",()=>location.reload()),kr("Play classic","./classic.html")}),xe(),await Id(),Ke("loading").remove()}g_().catch(i=>{console.error(i),Ke("loader").textContent="3D is unavailable in this browser. Try the classic village."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
