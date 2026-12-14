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
var Xf=0,eu=1,qf=2;var tu=1,jl=2,Ji=3,xs=0,Bn=1,on=2,Ss=0,lr=1,mr=2,nu=3,iu=4,Yf=5,Gs=100,Zf=101,Jf=102,$f=103,Kf=104,jf=200,Qf=201,ed=202,td=203,Sl=204,wl=205,nd=206,id=207,sd=208,rd=209,od=210,ad=211,ld=212,cd=213,hd=214,Ql=0,ec=1,tc=2,cr=3,nc=4,ic=5,sc=6,rc=7,su=0,ud=1,fd=2,ws=0,dd=1,pd=2,md=3,oc=4,gd=5,xd=6,yd=7;var ru=300,gr=301,xr=302,mo=303,ac=304,Ta=306,Qn=1e3,Vs=1001,Tl=1002,ei=1003,_d=1004;var Ea=1005;var Fn=1006,lc=1007;var $i=1008;var xi=1009,ou=1010,au=1011,go=1012,cc=1013,Zs=1014,ki=1015,Ki=1016,hc=1017,uc=1018,xo=1020,lu=35902,cu=35899,hu=1021,uu=1022,ni=1023,Jr=1026,yo=1027,fc=1028,dc=1029,fu=1030,pc=1031;var mc=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,gc=35840,xc=35841,yc=35842,_c=35843,vc=36196,bc=37492,Mc=37496,Sc=37808,wc=37809,Tc=37810,Ec=37811,Ac=37812,Rc=37813,Cc=37814,Ic=37815,Pc=37816,Dc=37817,Lc=37818,Uc=37819,Nc=37820,Fc=37821,Bc=36492,Oc=36494,kc=36495,zc=36283,Hc=36284,Vc=36285,Gc=36286;var $o=2300,El=2301,bl=2302,Vh=2400,Gh=2401,Wh=2402;var vd=3200,bd=3201;var du=0,Md=1,Ts="",bn="srgb",hr="srgb-linear",Ko="linear",Gt="srgb";var ar=7680;var Xh=519,Sd=512,wd=513,Td=514,pu=515,Ed=516,Ad=517,Rd=518,Cd=519,qh=35044;var mu="300 es",Bi=2e3,jo=2001;var ys=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,qo=Math.PI/180,$r=180/Math.PI;function yr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function gu(i,e){return(i%e+e)%e}function m0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function g0(i,e,t){return i!==e?(t-i)/(e-i):0}function Yo(i,e,t){return(1-t)*i+t*e}function x0(i,e,t,n){return Yo(i,e,1-Math.exp(-t*n))}function y0(i,e=1){return e-Math.abs(gu(i,e*2)-e)}function _0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function v0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function b0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function M0(i,e){return i+Math.random()*(e-i)}function S0(i){return i*(.5-Math.random())}function w0(i){i!==void 0&&(pf=i);let e=pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(i){return i*qo}function E0(i){return i*$r}function A0(i){return(i&i-1)===0&&i!==0}function R0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function C0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ji={DEG2RAD:qo,RAD2DEG:$r,generateUUID:yr,clamp:Rt,euclideanModulo:gu,mapLinear:m0,inverseLerp:g0,lerp:Yo,damp:x0,pingpong:y0,smoothstep:_0,smootherstep:v0,randInt:b0,randFloat:M0,randFloatSpread:S0,seededRandom:w0,degToRad:T0,radToDeg:E0,isPowerOfTwo:A0,ceilPowerOfTwo:R0,floorPowerOfTwo:C0,setQuaternionFromProperEuler:I0,normalize:Zn,denormalize:Yr},Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==f||l!==d||u!==g){let x=1-a,m=c*f+l*d+u*g+h*_,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let M=Math.sqrt(y),v=Math.atan2(M,m*b);x=Math.sin(x*v)/M,a=Math.sin(a*v)/M}let p=a*b;if(c=c*x+f*p,l=l*x+d*p,u=u*x+g*p,h=h*x+_*p,x===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new q,mf=new Jn,Mt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=s[0],x=s[3],m=s[6],b=s[1],y=s[4],p=s[7],M=s[2],v=s[5],T=s[8];return r[0]=o*_+a*b+c*M,r[3]=o*x+a*y+c*v,r[6]=o*m+a*p+c*T,r[1]=l*_+u*b+h*M,r[4]=l*x+u*y+h*v,r[7]=l*m+u*p+h*T,r[2]=f*_+d*b+g*M,r[5]=f*x+d*y+g*v,r[8]=f*m+d*p+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new Mt;function xu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=Kr("canvas");return i.style.display="block",i}var gf={};function jr(i){i in gf||(gf[i]=!0,console.warn(i))}function Pd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xf=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:Ko,toXYZ:xf,fromXYZ:yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:xf,fromXYZ:yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Ot=P0();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=Kr("canvas")),Lr.width=e.width,Lr.height=e.height;let s=Lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D0=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var L0=0,yh=new q,Gn=class i extends ys{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vs,s=Vs,r=Fn,o=$i,a=ni,c=xi,l=i.DEFAULT_ANISOTROPY,u=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=yr(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case Vs:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case Vs:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=ru;Gn.DEFAULT_ANISOTROPY=1;var Vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],x=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,p=(d+1)/2,M=(m+1)/2,v=(u+f)/4,T=(h+_)/4,E=(g+x)/4;return y>p&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=T/n):p>M?p<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),n=v/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=T/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((x-g)*(x-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(x-g)/b,this.y=(h-_)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends ys{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Gn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qo=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),ja.subVectors(this.max,Bo),Ur.subVectors(e.a,Bo),Nr.subVectors(e.b,Bo),Fr.subVectors(e.c,Bo),Ns.subVectors(Nr,Ur),Fs.subVectors(Fr,Nr),ir.subVectors(Ur,Fr);let t=[0,-Ns.z,Ns.y,0,-Fs.z,Fs.y,0,-ir.z,ir.y,Ns.z,0,-Ns.x,Fs.z,0,-Fs.x,ir.z,0,-ir.x,-Ns.y,Ns.x,0,-Fs.y,Fs.x,0,-ir.y,ir.x,0];return!_h(t,Ur,Nr,Fr,ja)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,Ur,Nr,Fr,ja))?!1:(Qa.crossVectors(Ns,Fs),t=[Qa.x,Qa.y,Qa.z],_h(t,Ur,Nr,Fr,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new q,new q,new q,new q,new q,new q,new q,new q],Ui=new q,Ka=new Ri,Ur=new q,Nr=new q,Fr=new q,Ns=new q,Fs=new q,ir=new q,Bo=new q,ja=new q,Qa=new q,sr=new q;function _h(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=e.dot(sr),l=t.dot(sr),u=n.dot(sr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var U0=new Ri,Oo=new q,vh=new q,_s=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):U0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(vh)),this.expandByPoint(Oo.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},us=new q,bh=new q,el=new q,Bs=new q,Mh=new q,tl=new q,Sh=new q,eo=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bh.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),Bs.copy(this.origin).sub(bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(el),a=Bs.dot(this.direction),c=-Bs.dot(el),l=Bs.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bh).addScaledVector(el,f),d}intersectSphere(e,t){us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,r){Mh.subVectors(t,e),tl.subVectors(n,e),Sh.crossVectors(Mh,tl);let o=this.direction.dot(Sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bs.subVectors(this.origin,e);let c=a*this.direction.dot(tl.crossVectors(Bs,tl));if(c<0)return null;let l=a*this.direction.dot(Mh.cross(Bs));if(l<0||c+l>o)return null;let u=-a*Bs.dot(Sh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,x)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N0,e,F0)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Os.crossVectors(n,hi),Os.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Os.crossVectors(n,hi)),Os.normalize(),nl.crossVectors(hi,Os),s[0]=Os.x,s[4]=nl.x,s[8]=hi.x,s[1]=Os.y,s[5]=nl.y,s[9]=hi.y,s[2]=Os.z,s[6]=nl.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],x=n[10],m=n[14],b=n[3],y=n[7],p=n[11],M=n[15],v=s[0],T=s[4],E=s[8],S=s[12],w=s[1],N=s[5],B=s[9],X=s[13],J=s[2],Q=s[6],W=s[10],fe=s[14],G=s[3],le=s[7],Te=s[11],Le=s[15];return r[0]=o*v+a*w+c*J+l*G,r[4]=o*T+a*N+c*Q+l*le,r[8]=o*E+a*B+c*W+l*Te,r[12]=o*S+a*X+c*fe+l*Le,r[1]=u*v+h*w+f*J+d*G,r[5]=u*T+h*N+f*Q+d*le,r[9]=u*E+h*B+f*W+d*Te,r[13]=u*S+h*X+f*fe+d*Le,r[2]=g*v+_*w+x*J+m*G,r[6]=g*T+_*N+x*Q+m*le,r[10]=g*E+_*B+x*W+m*Te,r[14]=g*S+_*X+x*fe+m*Le,r[3]=b*v+y*w+p*J+M*G,r[7]=b*T+y*N+p*Q+M*le,r[11]=b*E+y*B+p*W+M*Te,r[15]=b*S+y*X+p*fe+M*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],x=e[11],m=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+x*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],x=e[14],m=e[15],b=h*x*l-_*f*l+_*c*d-a*x*d-h*c*m+a*f*m,y=g*f*l-u*x*l-g*c*d+o*x*d+u*c*m-o*f*m,p=u*_*l-g*h*l+g*a*d-o*_*d-u*a*m+o*h*m,M=g*h*c-u*_*c-g*a*f+o*_*f+u*a*x-o*h*x,v=t*b+n*y+s*p+r*M;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=b*T,e[1]=(_*f*r-h*x*r-_*s*d+n*x*d+h*s*m-n*f*m)*T,e[2]=(a*x*r-_*c*r+_*s*l-n*x*l-a*s*m+n*c*m)*T,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*T,e[4]=y*T,e[5]=(u*x*r-g*f*r+g*s*d-t*x*d-u*s*m+t*f*m)*T,e[6]=(g*c*r-o*x*r-g*s*l+t*x*l+o*s*m-t*c*m)*T,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=p*T,e[9]=(g*h*r-u*_*r-g*n*d+t*_*d+u*n*m-t*h*m)*T,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*m+t*a*m)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=M*T,e[13]=(u*_*s-g*h*s+g*n*f-t*_*f-u*n*x+t*h*x)*T,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*x-t*a*x)*T,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,_=o*u,x=o*h,m=a*h,b=c*l,y=c*u,p=c*h,M=n.x,v=n.y,T=n.z;return s[0]=(1-(_+m))*M,s[1]=(d+p)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(d-p)*v,s[5]=(1-(f+m))*v,s[6]=(x+b)*v,s[7]=0,s[8]=(g+y)*T,s[9]=(x-b)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),a=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ni.copy(this);let l=1/r,u=1/o,h=1/a;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,t.setFromRotationMatrix(Ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Bi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===jo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Bi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===jo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Br=new q,Ni=new wt,N0=new q(0,0,0),F0=new q(1,1,1),Os=new q,nl=new q,hi=new q,_f=new wt,vf=new Jn,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _f.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B0=0,bf=new q,Or=new Jn,fs=new wt,il=new q,ko=new q,O0=new q,k0=new Jn,Mf=new q(1,0,0),Sf=new q(0,1,0),wf=new q(0,0,1),Tf={type:"added"},z0={type:"removed"},kr={type:"childadded",child:null},wh={type:"childremoved",child:null},En=class i extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new fi,n=new Jn,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Mt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(Sf,e)}rotateZ(e){return this.rotateOnAxis(wf,e)}translateOnAxis(e,t){return bf.copy(e).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(Sf,e)}translateZ(e){return this.translateOnAxis(wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?il.copy(e):il.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ko,il,this.up):fs.lookAt(il,ko,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(fs),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tf),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z0),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tf),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,O0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};En.DEFAULT_UP=new q(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new q,ds=new q,Th=new q,ps=new q,zr=new q,Hr=new q,Ef=new q,Eh=new q,Ah=new q,Rh=new q,Ch=new Vt,Ih=new Vt,Ph=new Vt,Hs=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fi.subVectors(s,t),ds.subVectors(n,t),Th.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(ds),c=Fi.dot(Th),l=ds.dot(ds),u=ds.dot(Th),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ps.x),c.addScaledVector(o,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ch.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ch,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(e,t,n,s){return Fi.subVectors(n,t),ds.subVectors(e,t),Fi.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Fi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),Hr.subVectors(r,n),Eh.subVectors(e,n);let c=zr.dot(Eh),l=Hr.dot(Eh);if(c<=0&&l<=0)return t.copy(n);Ah.subVectors(e,s);let u=zr.dot(Ah),h=Hr.dot(Ah);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(zr,o);Rh.subVectors(e,r);let d=zr.dot(Rh),g=Hr.dot(Rh);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Hr,a);let x=u*g-d*h;if(x<=0&&h-u>=0&&d-g>=0)return Ef.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Ef,a);let m=1/(x+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(zr,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Dh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=gu(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dh(o,r,e+1/3),this.g=Dh(o,r,e),this.b=Dh(o,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Ot.workingToColorSpace(Vn.copy(this),e),Math.round(Rt(Vn.r*255,0,255))*65536+Math.round(Rt(Vn.g*255,0,255))*256+Math.round(Rt(Vn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=bn){Ot.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ks),this.setHSL(ks.h+e,ks.s+t,ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ks),e.getHSL(sl);let n=Yo(ks.h,sl.h,t),s=Yo(ks.s,sl.s,t),r=Yo(ks.l,sl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new ft;ft.NAMES=Dd;var H0=0,vs=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=lr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==xs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==Gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ln=class extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ms=V0();function V0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function G0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Rt(i,-65504,65504),ms.floatView[0]=i;let e=ms.uint32View[0],t=e>>23&511;return ms.baseTable[t]+((e&8388607)>>ms.shiftTable[t])}function W0(i){let e=i>>10;return ms.uint32View[0]=ms.mantissaTable[ms.offsetTable[e]+(i&1023)]+ms.exponentTable[e],ms.floatView[0]}var ea=class{static toHalfFloat(e){return G0(e)}static fromHalfFloat(e){return W0(e)}},Tn=new q,rl=new Ge,X0=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),n=Zn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),n=Zn(n,this.array),s=Zn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),n=Zn(n,this.array),s=Zn(s,this.array),r=Zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qh&&(e.usage=this.usage),e}};var ta=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var na=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},q0=0,Ti=new wt,Lh=new En,Vr=new q,ui=new Ri,zo=new Ri,Un=new q,It=class i extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?na:ta)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(ui.min,zo.min),ui.expandByPoint(Un),Un.addVectors(ui.max,zo.max),ui.expandByPoint(Un)):(ui.expandByPoint(zo.min),ui.expandByPoint(zo.max))}ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Un.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(e,l),Un.add(Vr)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new q,c[E]=new q;let l=new q,u=new q,h=new q,f=new Ge,d=new Ge,g=new Ge,_=new q,x=new q;function m(E,S,w){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(N),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(N),a[E].add(_),a[S].add(_),a[w].add(_),c[E].add(x),c[S].add(x),c[w].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,S=b.length;E<S;++E){let w=b[E],N=w.start,B=w.count;for(let X=N,J=N+B;X<J;X+=3)m(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let y=new q,p=new q,M=new q,v=new q;function T(E){M.fromBufferAttribute(s,E),v.copy(M);let S=a[E];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),p.crossVectors(v,S);let N=p.dot(c[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,N)}for(let E=0,S=b.length;E<S;++E){let w=b[E],N=w.start,B=w.count;for(let X=N,J=N+B;X<J;X+=3)T(e.getX(X+0)),T(e.getX(X+1)),T(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,u=new q,h=new q;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let m=0;m<u;m++)f[g++]=l[d++]}return new Wt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Af=new wt,rr=new eo,ol=new _s,Rf=new q,al=new q,ll=new q,cl=new q,Uh=new q,hl=new q,Cf=new q,ul=new q,mt=class extends En{constructor(e=new It,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){hl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Uh.fromBufferAttribute(h,e),o?hl.addScaledVector(Uh,u):hl.addScaledVector(Uh.sub(t),u))}t.add(hl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(ol.containsPoint(rr.origin)===!1&&(rr.intersectSphere(ol,Rf)===null||rr.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Af.copy(r).invert(),rr.copy(e.ray).applyMatrix4(Af),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let x=f[g],m=o[x.materialIndex],b=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let p=b,M=y;p<M;p+=3){let v=a.getX(p),T=a.getX(p+1),E=a.getX(p+2);s=fl(this,m,e,n,l,u,h,v,T,E),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=g,m=_;x<m;x+=3){let b=a.getX(x),y=a.getX(x+1),p=a.getX(x+2);s=fl(this,o,e,n,l,u,h,b,y,p),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let x=f[g],m=o[x.materialIndex],b=Math.max(x.start,d.start),y=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let p=b,M=y;p<M;p+=3){let v=p,T=p+1,E=p+2;s=fl(this,m,e,n,l,u,h,v,T,E),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let x=g,m=_;x<m;x+=3){let b=x,y=x+1,p=x+2;s=fl(this,o,e,n,l,u,h,b,y,p),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Y0(i,e,t,n,s,r,o,a){let c;if(e.side===Bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===xs,a),c===null)return null;ul.copy(a),ul.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ul);return l<t.near||l>t.far?null:{distance:l,point:ul.clone(),object:i}}function fl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,al),i.getVertexPosition(c,ll),i.getVertexPosition(l,cl);let u=Y0(i,e,t,n,al,ll,cl,Cf);if(u){let h=new q;Hs.getBarycoord(Cf,al,ll,cl,h),s&&(u.uv=Hs.getInterpolatedAttribute(s,a,c,l,h,new Ge)),r&&(u.uv1=Hs.getInterpolatedAttribute(r,a,c,l,h,new Ge)),o&&(u.normal=Hs.getInterpolatedAttribute(o,a,c,l,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};Hs.getNormal(al,ll,cl,f.normal),u.face=f,u.barycoord=h}return u}var cn=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function g(_,x,m,b,y,p,M,v,T,E,S){let w=p/T,N=M/E,B=p/2,X=M/2,J=v/2,Q=T+1,W=E+1,fe=0,G=0,le=new q;for(let Te=0;Te<W;Te++){let Le=Te*N-X;for(let ze=0;ze<Q;ze++){let He=ze*w-B;le[_]=He*b,le[x]=Le*y,le[m]=J,l.push(le.x,le.y,le.z),le[_]=0,le[x]=0,le[m]=v>0?1:-1,u.push(le.x,le.y,le.z),h.push(ze/T),h.push(1-Te/E),fe+=1}}for(let Te=0;Te<E;Te++)for(let Le=0;Le<T;Le++){let ze=f+Le+Q*Te,He=f+Le+Q*(Te+1),Se=f+(Le+1)+Q*(Te+1),Qe=f+(Le+1)+Q*Te;c.push(ze,He,Qe),c.push(He,Se,Qe),G+=6}a.addGroup(d,G,S),d+=G,f+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=_r(i[t]);for(let s in n)e[s]=n[s]}return e}function Z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var Ld={clone:_r,merge:Xn},J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=$0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=Z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ia=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zs=new q,If=new Ge,Pf=new Ge,Cn=class extends ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,If,Pf),t.subVectors(Pf,If)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gr=-90,Wr=1,Il=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Gr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new Cn(Gr,Wr,e,t);r.layers=this.layers,this.add(r);let o=new Cn(Gr,Wr,e,t);o.layers=this.layers,this.add(o);let a=new Cn(Gr,Wr,e,t);a.layers=this.layers,this.add(a);let c=new Cn(Gr,Wr,e,t);c.layers=this.layers,this.add(c);let l=new Cn(Gr,Wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sa=class extends Gn{constructor(e=[],t=gr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pl=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Ss});r.uniforms.tEquirect.value=t;let o=new mt(s,r),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=Fn),new Il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ct=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),m=this._getHandJoint(l,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ra=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oa=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Oi=class extends Gn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=ei,u=ei,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new wt,Df=new wt,dl=[],Lf=new Ri,j0=new wt,Ho=new mt,Vo=new _s,Yi=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Lf.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Vo.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),e.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),Df.multiplyMatrices(n,Xr),Ho.matrixWorld=Df,Ho.raycast(e,dl);for(let o=0,a=dl.length;o<a;o++){let c=dl[o];c.instanceId=r,c.object=this,t.push(c)}dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(s*this.count),s,this.count,fc,ki));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nh=new q,Q0=new q,em=new Mt,Ei=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nh.subVectors(n,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||em.getNormalMatrix(e),s=this.coplanarPoint(Nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new _s,tm=new Ge(.5,.5),pl=new q,so=class{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],x=r[10],m=r[11],b=r[12],y=r[13],p=r[14],M=r[15];if(s[0].setComponents(l-o,d-u,m-g,M-b).normalize(),s[1].setComponents(l+o,d+u,m+g,M+b).normalize(),s[2].setComponents(l+a,d+h,m+_,M+y).normalize(),s[3].setComponents(l-a,d-h,m-_,M-y).normalize(),n)s[4].setComponents(c,f,x,p).normalize(),s[5].setComponents(l-c,d-f,m-x,M-p).normalize();else if(s[4].setComponents(l-c,d-f,m-x,M-p).normalize(),t===Bi)s[5].setComponents(l+c,d+f,m+x,M+p).normalize();else if(t===jo)s[5].setComponents(c,f,x,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=tm.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pl.x=s.normal.x>0?e.max.x:e.min.x,pl.y=s.normal.y>0?e.max.y:e.min.y,pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ro=class extends vs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dl=new q,Ll=new q,Uf=new wt,Go=new eo,ml=new _s,Fh=new q,Nf=new q,aa=class extends En{constructor(e=new It,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Dl.fromBufferAttribute(t,s-1),Ll.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Dl.distanceTo(Ll);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,e.ray.intersectsSphere(ml)===!1)return;Uf.copy(s).invert(),Go.copy(e.ray).applyMatrix4(Uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,x=g-1;_<x;_+=l){let m=u.getX(_),b=u.getX(_+1),y=gl(this,e,Go,c,m,b,_);y&&t.push(y)}if(this.isLineLoop){let _=u.getX(g-1),x=u.getX(d),m=gl(this,e,Go,c,_,x,g-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,x=g-1;_<x;_+=l){let m=gl(this,e,Go,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=gl(this,e,Go,c,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Ll.fromBufferAttribute(a,r),t.distanceSqToSegment(Dl,Ll,Fh,Nf)>n)return;Fh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fh);if(!(l<e.near||l>e.far))return{distance:l,point:Nf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var di=class extends Gn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends Gn{constructor(e,t,n=Zs,s,r,o,a=ei,c=ei,l,u=Jr,h=1){if(u!==Jr&&u!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ca=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pi=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new q,u=new Ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zt=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],x=n/2,m=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function b(){let p=new q,M=new q,v=0,T=(t-e)/n;for(let E=0;E<=r;E++){let S=[],w=E/r,N=w*(t-e)+e;for(let B=0;B<=s;B++){let X=B/s,J=X*c+a,Q=Math.sin(J),W=Math.cos(J);M.x=N*Q,M.y=-w*n+x,M.z=N*W,h.push(M.x,M.y,M.z),p.set(Q,T,W).normalize(),f.push(p.x,p.y,p.z),d.push(X,1-w),S.push(g++)}_.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){let w=_[S][E],N=_[S+1][E],B=_[S+1][E+1],X=_[S][E+1];(e>0||S!==0)&&(u.push(w,N,X),v+=3),(t>0||S!==r-1)&&(u.push(N,B,X),v+=3)}l.addGroup(m,v,0),m+=v}function y(p){let M=g,v=new Ge,T=new q,E=0,S=p===!0?e:t,w=p===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,x*w,0),f.push(0,w,0),d.push(.5,.5),g++;let N=g;for(let B=0;B<=s;B++){let J=B/s*c+a,Q=Math.cos(J),W=Math.sin(J);T.x=S*W,T.y=x*w,T.z=S*Q,h.push(T.x,T.y,T.z),f.push(0,w,0),v.x=Q*.5+.5,v.y=W*.5*w+.5,d.push(v.x,v.y),g++}for(let B=0;B<s;B++){let X=M+B,J=N+B;p===!0?u.push(J,J+1,X):u.push(J+1,J,X),E+=3}l.addGroup(m,E,p===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bs=class i extends zt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oo=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new q,p=new q,M=new q;for(let v=0;v<t.length;v+=3)d(t[v+0],y),d(t[v+1],p),d(t[v+2],M),c(y,p,M,b)}function c(b,y,p,M){let v=M+1,T=[];for(let E=0;E<=v;E++){T[E]=[];let S=b.clone().lerp(p,E/v),w=y.clone().lerp(p,E/v),N=v-E;for(let B=0;B<=N;B++)B===0&&E===v?T[E][B]=S:T[E][B]=S.clone().lerp(w,B/N)}for(let E=0;E<v;E++)for(let S=0;S<2*(v-E)-1;S++){let w=Math.floor(S/2);S%2===0?(f(T[E][w+1]),f(T[E+1][w]),f(T[E][w])):(f(T[E][w+1]),f(T[E+1][w+1]),f(T[E+1][w]))}}function l(b){let y=new q;for(let p=0;p<r.length;p+=3)y.x=r[p+0],y.y=r[p+1],y.z=r[p+2],y.normalize().multiplyScalar(b),r[p+0]=y.x,r[p+1]=y.y,r[p+2]=y.z}function u(){let b=new q;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let p=x(b)/2/Math.PI+.5,M=m(b)/Math.PI+.5;o.push(p,1-M)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let y=o[b+0],p=o[b+2],M=o[b+4],v=Math.max(y,p,M),T=Math.min(y,p,M);v>.9&&T<.1&&(y<.2&&(o[b+0]+=1),p<.2&&(o[b+2]+=1),M<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,y){let p=b*3;y.x=e[p+0],y.y=e[p+1],y.z=e[p+2]}function g(){let b=new q,y=new q,p=new q,M=new q,v=new Ge,T=new Ge,E=new Ge;for(let S=0,w=0;S<r.length;S+=9,w+=6){b.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),p.set(r[S+6],r[S+7],r[S+8]),v.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),M.copy(b).add(y).add(p).divideScalar(3);let N=x(M);_(v,w+0,b,N),_(T,w+2,y,N),_(E,w+4,p,N)}}function _(b,y,p,M){M<0&&b.x===1&&(o[y]=b.x-1),p.x===0&&p.z===0&&(o[y]=M/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ha=class i extends oo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ge:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],o=[],a=new q,c=new wt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ao=class extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ul=class extends ao{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var xl=new q,Bh=new _u,Oh=new _u,kh=new _u,Ws=class extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(xl.subVectors(s[0],s[1]).add(s[0]),l=xl);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),Bh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,x),Oh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,x),kh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,x)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Oh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),kh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Bh.calc(c),Oh.calc(c),kh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ff(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function nm(i,e){let t=1-i;return t*t*e}function im(i,e){return 2*(1-i)*i*e}function sm(i,e){return i*i*e}function Zo(i,e,t,n){return nm(i,e)+im(i,t)+sm(i,n)}function rm(i,e){let t=1-i;return t*t*t*e}function om(i,e){let t=1-i;return 3*t*t*i*e}function am(i,e){return 3*(1-i)*i*i*e}function lm(i,e){return i*i*i*e}function Jo(i,e,t,n,s){return rm(i,e)+om(i,t)+am(i,n)+lm(i,s)}var ua=class extends mi{constructor(e=new Ge,t=new Ge,n=new Ge,s=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,s.x,r.x,o.x,a.x),Jo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends mi{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,s.x,r.x,o.x,a.x),Jo(e,s.y,r.y,o.y,a.y),Jo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends mi{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends mi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends mi{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(e,s.x,r.x,o.x),Zo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends mi{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(e,s.x,r.x,o.x),Zo(e,s.y,r.y,o.y),Zo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ff(a,c.x,l.x,u.x,h.x),Ff(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ge().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Ws,CubicBezierCurve:ua,CubicBezierCurve3:Nl,EllipseCurve:ao,LineCurve:fa,LineCurve3:Fl,QuadraticBezierCurve:da,QuadraticBezierCurve3:pa,SplineCurve:ma}),Ol=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},ga=class extends Ol{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fa(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new da(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ua(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s),new Ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new ao(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wn=class extends ga{constructor(e){super(e),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ga().fromJSON(s))}return this}};function cm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ud(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=pm(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return xa(r,o,t,a,c,l,0),o}function Ud(i,e,t,n,s){let r;if(s===Tm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Bf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Bf(o/n|0,i[o],i[o+1],r);return r&&lo(r,r.next)&&(_a(r),r=r.next),r}function ur(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lo(t,t.next)||pn(t.prev,t,t.next)===0)){if(_a(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&_m(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?um(i,n,s,r):hm(i)){e.push(c.i,i.i,l.i),_a(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=fm(ur(i),e),xa(i,e,t,n,s,r,2)):o===2&&dm(i,e,t,n,s,r):xa(ur(i),e,t,n,s,r,1);break}}}function hm(i){let e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Xo(s,a,r,c,o,l,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function um(i,e,t,n){let s=i.prev,r=i,o=i.next;if(pn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),_=Math.max(a,c,l),x=Math.max(u,h,f),m=Yh(d,g,e,t,n),b=Yh(_,x,e,t,n),y=i.prevZ,p=i.nextZ;for(;y&&y.z>=m&&p&&p.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==o&&Xo(a,u,c,h,l,f,y.x,y.y)&&pn(y.prev,y,y.next)>=0||(y=y.prevZ,p.x>=d&&p.x<=_&&p.y>=g&&p.y<=x&&p!==s&&p!==o&&Xo(a,u,c,h,l,f,p.x,p.y)&&pn(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==o&&Xo(a,u,c,h,l,f,y.x,y.y)&&pn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;p&&p.z<=b;){if(p.x>=d&&p.x<=_&&p.y>=g&&p.y<=x&&p!==s&&p!==o&&Xo(a,u,c,h,l,f,p.x,p.y)&&pn(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function fm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!lo(n,s)&&Fd(n,t,t.next,s)&&ya(n,s)&&ya(s,n)&&(e.push(n.i,t.i,s.i),_a(t),_a(t.next),t=i=s),t=t.next}while(t!==i);return ur(t)}function dm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mm(o,a)){let c=Bd(o,a);o=ur(o,o.next),c=ur(c,c.next),xa(o,e,t,n,s,r,0),xa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Ud(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(bm(l))}s.sort(mm);for(let r=0;r<s.length;r++)t=gm(s[r],t);return t}function mm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gm(i,e){let t=xm(i,e);if(!t)return e;let n=Bd(t,i);return ur(n,n.next),ur(t,t.next)}function xm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(lo(i,t))return t;do{if(lo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Nd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ya(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&ym(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function ym(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function _m(i,e,t,n){let s=i;do s.z===0&&(s.z=Yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vm(s)}function vm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Xo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Nd(i,e,t,n,s,r,o,a)}function Mm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sm(i,e)&&(ya(i,e)&&ya(e,i)&&wm(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||lo(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lo(i,e){return i.x===e.x&&i.y===e.y}function Fd(i,e,t,n){let s=_l(pn(i,e,t)),r=_l(pn(i,e,n)),o=_l(pn(t,n,i)),a=_l(pn(t,n,e));return!!(s!==r&&o!==a||s===0&&yl(i,t,e)||r===0&&yl(i,n,e)||o===0&&yl(t,i,n)||a===0&&yl(t,e,n))}function yl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _l(i){return i>0?1:i<0?-1:0}function Sm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ya(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function wm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bd(i,e){let t=Zh(i.i,i.x,i.y),n=Zh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bf(i,e,t,n){let s=Zh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jh=class{static triangulate(e,t,n=2){return cm(e,t,n)}},qi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Of(e),kf(n,e);let o=e.length;t.forEach(Of);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,kf(n,t[c]);let a=Jh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Of(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fr=class i extends It{constructor(e=new Wn([new Ge(.5,.5),new Ge(-.5,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Em,y,p=!1,M,v,T,E;m&&(y=m.getSpacedPoints(u),p=!0,f=!1,M=m.computeFrenetFrames(u,!1),v=new q,T=new q,E=new q),f||(x=0,d=0,g=0,_=0);let S=a.extractPoints(l),w=S.shape,N=S.holes;if(!qi.isClockWise(w)){w=w.reverse();for(let Z=0,te=N.length;Z<te;Z++){let j=N[Z];qi.isClockWise(j)&&(N[Z]=j.reverse())}}function X(Z){let j=10000000000000001e-36,H=Z[0];for(let oe=1;oe<=Z.length;oe++){let se=oe%Z.length,me=Z[se],Ae=me.x-H.x,he=me.y-H.y,R=Ae*Ae+he*he,A=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(H.x),Math.abs(H.y)),ie=j*A*A;if(R<=ie){Z.splice(se,1),oe--;continue}H=me}}X(w),N.forEach(X);let J=N.length,Q=w;for(let Z=0;Z<J;Z++){let te=N[Z];w=w.concat(te)}function W(Z,te,j){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(te,j)}let fe=w.length;function G(Z,te,j){let H,oe,se,me=Z.x-te.x,Ae=Z.y-te.y,he=j.x-Z.x,R=j.y-Z.y,A=me*me+Ae*Ae,ie=me*R-Ae*he;if(Math.abs(ie)>Number.EPSILON){let pe=Math.sqrt(A),we=Math.sqrt(he*he+R*R),ve=te.x-Ae/pe,Je=te.y+me/pe,De=j.x-R/we,$e=j.y+he/we,We=((De-ve)*R-($e-Je)*he)/(me*R-Ae*he);H=ve+me*We-Z.x,oe=Je+Ae*We-Z.y;let Ue=H*H+oe*oe;if(Ue<=2)return new Ge(H,oe);se=Math.sqrt(Ue/2)}else{let pe=!1;me>Number.EPSILON?he>Number.EPSILON&&(pe=!0):me<-Number.EPSILON?he<-Number.EPSILON&&(pe=!0):Math.sign(Ae)===Math.sign(R)&&(pe=!0),pe?(H=-Ae,oe=me,se=Math.sqrt(A)):(H=me,oe=Ae,se=Math.sqrt(A/2))}return new Ge(H/se,oe/se)}let le=[];for(let Z=0,te=Q.length,j=te-1,H=Z+1;Z<te;Z++,j++,H++)j===te&&(j=0),H===te&&(H=0),le[Z]=G(Q[Z],Q[j],Q[H]);let Te=[],Le,ze=le.concat();for(let Z=0,te=J;Z<te;Z++){let j=N[Z];Le=[];for(let H=0,oe=j.length,se=oe-1,me=H+1;H<oe;H++,se++,me++)se===oe&&(se=0),me===oe&&(me=0),Le[H]=G(j[H],j[se],j[me]);Te.push(Le),ze=ze.concat(Le)}let He;if(x===0)He=qi.triangulateShape(Q,N);else{let Z=[],te=[];for(let j=0;j<x;j++){let H=j/x,oe=d*Math.cos(H*Math.PI/2),se=g*Math.sin(H*Math.PI/2)+_;for(let me=0,Ae=Q.length;me<Ae;me++){let he=W(Q[me],le[me],se);de(he.x,he.y,-oe),H===0&&Z.push(he)}for(let me=0,Ae=J;me<Ae;me++){let he=N[me];Le=Te[me];let R=[];for(let A=0,ie=he.length;A<ie;A++){let pe=W(he[A],Le[A],se);de(pe.x,pe.y,-oe),H===0&&R.push(pe)}H===0&&te.push(R)}}He=qi.triangulateShape(Z,te)}let Se=He.length,Qe=g+_;for(let Z=0;Z<fe;Z++){let te=f?W(w[Z],ze[Z],Qe):w[Z];p?(T.copy(M.normals[0]).multiplyScalar(te.x),v.copy(M.binormals[0]).multiplyScalar(te.y),E.copy(y[0]).add(T).add(v),de(E.x,E.y,E.z)):de(te.x,te.y,0)}for(let Z=1;Z<=u;Z++)for(let te=0;te<fe;te++){let j=f?W(w[te],ze[te],Qe):w[te];p?(T.copy(M.normals[Z]).multiplyScalar(j.x),v.copy(M.binormals[Z]).multiplyScalar(j.y),E.copy(y[Z]).add(T).add(v),de(E.x,E.y,E.z)):de(j.x,j.y,h/u*Z)}for(let Z=x-1;Z>=0;Z--){let te=Z/x,j=d*Math.cos(te*Math.PI/2),H=g*Math.sin(te*Math.PI/2)+_;for(let oe=0,se=Q.length;oe<se;oe++){let me=W(Q[oe],le[oe],H);de(me.x,me.y,h+j)}for(let oe=0,se=N.length;oe<se;oe++){let me=N[oe];Le=Te[oe];for(let Ae=0,he=me.length;Ae<he;Ae++){let R=W(me[Ae],Le[Ae],H);p?de(R.x,R.y+y[u-1].y,y[u-1].x+j):de(R.x,R.y,h+j)}}}F(),V();function F(){let Z=s.length/3;if(f){let te=0,j=fe*te;for(let H=0;H<Se;H++){let oe=He[H];ue(oe[2]+j,oe[1]+j,oe[0]+j)}te=u+x*2,j=fe*te;for(let H=0;H<Se;H++){let oe=He[H];ue(oe[0]+j,oe[1]+j,oe[2]+j)}}else{for(let te=0;te<Se;te++){let j=He[te];ue(j[2],j[1],j[0])}for(let te=0;te<Se;te++){let j=He[te];ue(j[0]+fe*u,j[1]+fe*u,j[2]+fe*u)}}n.addGroup(Z,s.length/3-Z,0)}function V(){let Z=s.length/3,te=0;Y(Q,te),te+=Q.length;for(let j=0,H=N.length;j<H;j++){let oe=N[j];Y(oe,te),te+=oe.length}n.addGroup(Z,s.length/3-Z,1)}function Y(Z,te){let j=Z.length;for(;--j>=0;){let H=j,oe=j-1;oe<0&&(oe=Z.length-1);for(let se=0,me=u+x*2;se<me;se++){let Ae=fe*se,he=fe*(se+1),R=te+H+Ae,A=te+oe+Ae,ie=te+oe+he,pe=te+H+he;Ce(R,A,ie,pe)}}}function de(Z,te,j){c.push(Z),c.push(te),c.push(j)}function ue(Z,te,j){Oe(Z),Oe(te),Oe(j);let H=s.length/3,oe=b.generateTopUV(n,s,H-3,H-2,H-1);C(oe[0]),C(oe[1]),C(oe[2])}function Ce(Z,te,j,H){Oe(Z),Oe(te),Oe(H),Oe(te),Oe(j),Oe(H);let oe=s.length/3,se=b.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);C(se[0]),C(se[1]),C(se[3]),C(se[1]),C(se[2]),C(se[3])}function Oe(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function C(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Am(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bl[s.type]().fromJSON(s)),new i(n,e.options)}},Em={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ge(r,o),new Ge(a,c),new Ge(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ge(o,1-c),new Ge(l,1-h),new Ge(f,1-g),new Ge(_,1-m)]:[new Ge(a,1-c),new Ge(u,1-h),new Ge(d,1-g),new Ge(x,1-m)]}};function Am(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xs=class i extends oo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var co=class i extends oo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ti=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],_=[],x=[];for(let m=0;m<u;m++){let b=m*f-o;for(let y=0;y<l;y++){let p=y*h-r;g.push(p,-b,0),_.push(0,0,1),x.push(y/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){let y=b+l*m,p=b+l*(m+1),M=b+1+l*(m+1),v=b+1+l*m;d.push(y,p,v),d.push(p,M,v)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ms=class i extends It{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new q,g=new Ge;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let m=r+x/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let _=0;_<s;_++){let x=_*(n+1);for(let m=0;m<n;m++){let b=m+x,y=b,p=b+n+1,M=b+n+2,v=b+1;a.push(y,p,v),a.push(p,M,v)}}this.setIndex(a),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zi=class i extends It{constructor(e=new Wn([new Ge(0,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(o,2));function l(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;qi.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,m=g.length;x<m;x++){let b=g[x];qi.isClockWise(b)===!0&&(g[x]=b.reverse())}let _=qi.triangulateShape(d,g);for(let x=0,m=g.length;x<m;x++){let b=g[x];d=d.concat(b)}for(let x=0,m=d.length;x<m;x++){let b=d[x];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let x=0,m=_.length;x<m;x++){let b=_[x],y=b[0]+h,p=b[1]+h,M=b[2]+h;n.push(y,p,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Rm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Rm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var rn=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new q,f=new q,d=[],g=[],_=[],x=[];for(let m=0;m<=n;m++){let b=[],y=m/n,p=0;m===0&&o===0?p=.5/t:m===n&&c===Math.PI&&(p=-.5/t);for(let M=0;M<=t;M++){let v=M/t;h.x=-e*Math.cos(s+v*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+v*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),x.push(v+p,1-y),b.push(l++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let y=u[m][b+1],p=u[m][b],M=u[m+1][b],v=u[m+1][b+1];(m!==0||o>0)&&d.push(y,p,v),(m!==n-1||c<Math.PI)&&d.push(p,M,v)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mn=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new q,h=new q,f=new q;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,x=d/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(_),h.y=(e+t*Math.cos(x))*Math.sin(_),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,x=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,x,b),o.push(x,m,b)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var dr=class i extends It{constructor(e=new pa(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,c=new q,l=new Ge,u=new q,h=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function _(){for(let y=0;y<t;y++)x(y);x(r===!1?t:0),b(),m()}function x(y){u=e.getPointAt(y/t,u);let p=o.normals[y],M=o.binormals[y];for(let v=0;v<=s;v++){let T=v/s*Math.PI*2,E=Math.sin(T),S=-Math.cos(T);c.x=S*p.x+E*M.x,c.y=S*p.y+E*M.y,c.z=S*p.z+E*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let p=1;p<=s;p++){let M=(s+1)*(y-1)+(p-1),v=(s+1)*y+(p-1),T=(s+1)*y+p,E=(s+1)*(y-1)+p;g.push(M,v,E),g.push(v,T,E)}}function b(){for(let y=0;y<=t;y++)for(let p=0;p<=s;p++)l.x=y/t,l.y=p/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Bl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ut=class extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var kl=class extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var pr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends pr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:r=e,a=2*t-n;break;case Wh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gh:o=e,c=2*n-t;break;case Wh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,x=_*g,m=-f*x+2*f*_-f*g,b=(1+f)*x+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-d)*x+(1.5+d)*_+.5*g,p=d*x-d*_;for(let M=0;M!==a;++M)r[M]=m*o[u+M]+b*o[l+M]+y*o[c+M]+p*o[h+M];return r}},Vl=class extends pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Gl=class extends pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $o:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Cm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=El;var qs=class extends gi{constructor(e,t,n){super(e,t,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=$o;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},va=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends gi{constructor(e,t,n){super(e,t,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=$o;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};Yl.prototype.ValueTypeName="vector";var Ml={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Zl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Od=new Zl,ho=class{constructor(e){this.manager=e!==void 0?e:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=new WeakMap,Jl=class extends ho{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ml.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=qr.get(o);h===void 0&&(h=[],qr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Kr("img");function c(){u(),t&&t(this);let h=qr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}qr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ml.remove(`image:${e}`);let f=qr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ml.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ba=class extends ho{constructor(e){super(e)}load(e,t,n,s){let r=new Gn,o=new Jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},uo=class extends En{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ma=class extends uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zh=new wt,zf=new q,Hf=new q,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vf=new wt,Wo=new q,Hh=new q,$h=class extends $l{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wo),Hh.copy(n.position),Hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hh),n.updateMatrixWorld(),s.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf,n.coordinateSystem,n.reversedDepth)}},fo=class extends uo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Sa=class extends ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kh=class extends $l{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Kh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Kl=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vu="\\[\\]\\.:\\/",Im=new RegExp("["+vu+"]","g"),bu="[^"+vu+"]",Pm="[^"+vu.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",bu),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),Fm=new RegExp("^"+Dm+Lm+Um+Nm+"$"),Bm=["material","materials","bones","map"],jh=class{constructor(e,t,n){let s=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(e){let t=Fm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=jh;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v2=new Float32Array(1);var Gf=new wt,wa=class{constructor(e,t,n=0,s=1/0){this.ray=new eo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(e,t=!0,n=[]){return Qh(e,this,n,t),n.sort(Wf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Qh(e[s],this,n,t);return n.sort(Wf),n}};function Wf(i,e){return i.distance-e.distance}function Qh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Qh(r[o],e,t,!0)}}function Mu(i,e,t,n){let s=Om(n);switch(t){case hu:return i*e;case fc:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case fu:return i*e*2/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case uu:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case mc:return i*e*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case _c:return Math.max(i,16)*Math.max(e,8)/4;case gc:case yc:return Math.max(i,8)*Math.max(e,8)/2;case vc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bc:case Oc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Om(i){switch(i){case xi:case ou:return{byteLength:1,components:1};case go:case au:case Ki:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Zs:case cc:case ki:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xm(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L1=`#ifdef USE_GRADIENTMAP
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
}`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,W1=`struct PhysicalMaterial {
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
}`,X1=`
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,yx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:Zm,alphamap_pars_fragment:Jm,alphatest_fragment:$m,alphatest_pars_fragment:Km,aomap_fragment:jm,aomap_pars_fragment:Qm,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:o1,clipping_planes_fragment:a1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:h1,color_fragment:u1,color_pars_fragment:f1,color_pars_vertex:d1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:x1,displacementmap_pars_vertex:y1,displacementmap_vertex:_1,emissivemap_fragment:v1,emissivemap_pars_fragment:b1,colorspace_fragment:M1,colorspace_pars_fragment:S1,envmap_fragment:w1,envmap_common_pars_fragment:T1,envmap_pars_fragment:E1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:O1,envmap_vertex:R1,fog_vertex:C1,fog_pars_vertex:I1,fog_fragment:P1,fog_pars_fragment:D1,gradientmap_pars_fragment:L1,lightmap_pars_fragment:U1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:F1,lights_pars_begin:B1,lights_toon_fragment:k1,lights_toon_pars_fragment:z1,lights_phong_fragment:H1,lights_phong_pars_fragment:V1,lights_physical_fragment:G1,lights_physical_pars_fragment:W1,lights_fragment_begin:X1,lights_fragment_maps:q1,lights_fragment_end:Y1,logdepthbuf_fragment:Z1,logdepthbuf_pars_fragment:J1,logdepthbuf_pars_vertex:$1,logdepthbuf_vertex:K1,map_fragment:j1,map_pars_fragment:Q1,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:fg,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:yg,opaque_fragment:_g,packing:vg,premultiplied_alpha_fragment:bg,project_vertex:Mg,dithering_fragment:Sg,dithering_pars_fragment:wg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Dg,skinning_vertex:Lg,skinnormal_vertex:Ug,specularmap_fragment:Ng,specularmap_pars_fragment:Fg,tonemapping_fragment:Bg,tonemapping_pars_fragment:Og,transmission_fragment:kg,transmission_pars_fragment:zg,uv_pars_fragment:Hg,uv_pars_vertex:Vg,uv_vertex:Gg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:Zg,cube_vert:Jg,cube_frag:$g,depth_vert:Kg,depth_frag:jg,distanceRGBA_vert:Qg,distanceRGBA_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:yx,points_vert:_x,points_frag:vx,shadow_vert:bx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:wx},Ye={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Qi={basic:{uniforms:Xn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Xn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new ft(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Xn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Xn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Xn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new ft(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Xn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Xn([Ye.points,Ye.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Xn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Xn([Ye.common,Ye.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Xn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Xn([Ye.sprite,Ye.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Xn([Ye.common,Ye.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Xn([Ye.lights,Ye.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Qi.physical={uniforms:Xn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Wc={r:0,b:0,g:0},vr=new fi,Tx=new wt;function Ex(i,e,t,n,s,r,o){let a=new ft(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(y){let p=y.isScene===!0?y.background:null;return p&&p.isTexture&&(p=(y.backgroundBlurriness>0?t:e).get(p)),p}function _(y){let p=!1,M=g(y);M===null?m(a,c):M&&M.isColor&&(m(M,1),p=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||p)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,p){let M=g(p);M&&(M.isCubeTexture||M.mapping===Ta)?(u===void 0&&(u=new mt(new cn(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:_r(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),vr.copy(p.backgroundRotation),vr.x*=-1,vr.y*=-1,vr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(vr)),u.material.toneMapped=Ot.getTransfer(M.colorSpace)!==Gt,(h!==M||f!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new mt(new ti(2,2),new $n({name:"BackgroundMaterial",uniforms:_r(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(M.colorSpace)!==Gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,p){y.getRGB(Wc,yu(i)),n.buffers.color.setClear(Wc.r,Wc.g,Wc.b,p,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,p=1){a.set(y),c=p,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:_,addToRenderList:x,dispose:b}}function Ax(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,N,B,X,J){let Q=!1,W=h(X,B,N);r!==W&&(r=W,l(r.object)),Q=d(w,X,B,J),Q&&g(w,X,B,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,p(w,N,B,X),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,N,B){let X=B.wireframe===!0,J=n[w.id];J===void 0&&(J={},n[w.id]=J);let Q=J[N.id];Q===void 0&&(Q={},J[N.id]=Q);let W=Q[X];return W===void 0&&(W=f(c()),Q[X]=W),W}function f(w){let N=[],B=[],X=[];for(let J=0;J<t;J++)N[J]=0,B[J]=0,X[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:X,object:w,attributes:{},index:null}}function d(w,N,B,X){let J=r.attributes,Q=N.attributes,W=0,fe=B.getAttributes();for(let G in fe)if(fe[G].location>=0){let Te=J[G],Le=Q[G];if(Le===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Le=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Le=w.instanceColor)),Te===void 0||Te.attribute!==Le||Le&&Te.data!==Le.data)return!0;W++}return r.attributesNum!==W||r.index!==X}function g(w,N,B,X){let J={},Q=N.attributes,W=0,fe=B.getAttributes();for(let G in fe)if(fe[G].location>=0){let Te=Q[G];Te===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Te=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Te=w.instanceColor));let Le={};Le.attribute=Te,Te&&Te.data&&(Le.data=Te.data),J[G]=Le,W++}r.attributes=J,r.attributesNum=W,r.index=X}function _(){let w=r.newAttributes;for(let N=0,B=w.length;N<B;N++)w[N]=0}function x(w){m(w,0)}function m(w,N){let B=r.newAttributes,X=r.enabledAttributes,J=r.attributeDivisors;B[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),J[w]!==N&&(i.vertexAttribDivisor(w,N),J[w]=N)}function b(){let w=r.newAttributes,N=r.enabledAttributes;for(let B=0,X=N.length;B<X;B++)N[B]!==w[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function y(w,N,B,X,J,Q,W){W===!0?i.vertexAttribIPointer(w,N,B,J,Q):i.vertexAttribPointer(w,N,B,X,J,Q)}function p(w,N,B,X){_();let J=X.attributes,Q=B.getAttributes(),W=N.defaultAttributeValues;for(let fe in Q){let G=Q[fe];if(G.location>=0){let le=J[fe];if(le===void 0&&(fe==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),fe==="instanceColor"&&w.instanceColor&&(le=w.instanceColor)),le!==void 0){let Te=le.normalized,Le=le.itemSize,ze=e.get(le);if(ze===void 0)continue;let He=ze.buffer,Se=ze.type,Qe=ze.bytesPerElement,F=Se===i.INT||Se===i.UNSIGNED_INT||le.gpuType===cc;if(le.isInterleavedBufferAttribute){let V=le.data,Y=V.stride,de=le.offset;if(V.isInstancedInterleavedBuffer){for(let ue=0;ue<G.locationSize;ue++)m(G.location+ue,V.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ue=0;ue<G.locationSize;ue++)x(G.location+ue);i.bindBuffer(i.ARRAY_BUFFER,He);for(let ue=0;ue<G.locationSize;ue++)y(G.location+ue,Le/G.locationSize,Se,Te,Y*Qe,(de+Le/G.locationSize*ue)*Qe,F)}else{if(le.isInstancedBufferAttribute){for(let V=0;V<G.locationSize;V++)m(G.location+V,le.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let V=0;V<G.locationSize;V++)x(G.location+V);i.bindBuffer(i.ARRAY_BUFFER,He);for(let V=0;V<G.locationSize;V++)y(G.location+V,Le/G.locationSize,Se,Te,Le*Qe,Le/G.locationSize*V*Qe,F)}}else if(W!==void 0){let Te=W[fe];if(Te!==void 0)switch(Te.length){case 2:i.vertexAttrib2fv(G.location,Te);break;case 3:i.vertexAttrib3fv(G.location,Te);break;case 4:i.vertexAttrib4fv(G.location,Te);break;default:i.vertexAttrib1fv(G.location,Te)}}}}b()}function M(){E();for(let w in n){let N=n[w];for(let B in N){let X=N[B];for(let J in X)u(X[J].object),delete X[J];delete N[B]}delete n[w]}}function v(w){if(n[w.id]===void 0)return;let N=n[w.id];for(let B in N){let X=N[B];for(let J in X)u(X[J].object),delete X[J];delete N[B]}delete n[w.id]}function T(w){for(let N in n){let B=n[N];if(B[w.id]===void 0)continue;let X=B[w.id];for(let J in X)u(X[J].object),delete X[J];delete B[w.id]}}function E(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:x,disableUnusedAttributes:b}}function Rx(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ni&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==xi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ki&&!E)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),p=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:p,vertexTextures:M,maxSamples:v}}function Ix(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ei,a=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,x=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!x)r?u(null):l();else{let b=r?0:n,y=b*4,p=m.clippingState||null;c.value=p,p=u(g,f,y,d);for(let M=0;M!==y;++M)p[M]=t[M];m.clippingState=p,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,x=null;if(_!==0){if(x=c.value,g!==!0||x===null){let m=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,p=d;y!==_;++y,p+=4)o.copy(h[y]).applyMatrix4(b,a),o.normal.toArray(x,p),x[p+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function Px(i){let e=new WeakMap;function t(o,a){return a===mo?o.mapping=gr:a===ac&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mo||a===ac)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Pl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vo=4,kd=[.125,.215,.35,.446,.526,.582],Sr=20,Su=new Sa,zd=new ft,wu=null,Tu=0,Eu=0,Au=!1,Mr=(1+Math.sqrt(5))/2,_o=1/Mr,Hd=[new q(-Mr,_o,0),new q(Mr,_o,0),new q(-_o,0,Mr),new q(_o,0,Mr),new q(0,Mr,-_o),new q(0,Mr,_o),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Dx=new q,Mo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dx}=r;wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wu,Tu,Eu),this._renderer.xr.enabled=Au,e.scissorTest=!1,Xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gr||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ki,format:ni,colorSpace:hr,depthBuffer:!1},s=Vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lx(r)),this._blurMaterial=Ux(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Su)}_sceneToCubeUV(e,t,n,s,r){let c=new Cn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(zd),h.toneMapping=ws,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new ln({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),x=new mt(new cn,_),m=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,m=!0):(_.color.copy(zd),m=!0);for(let y=0;y<6;y++){let p=y%3;p===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):p===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;Xc(s,p*M,y>2?M:0,M,M),h.setRenderTarget(s),m&&h.render(x,c),h.render(e,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===gr||e.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Xc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Su)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hd[(s-r-1)%Hd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new mt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Sr-1),_=r/g,x=isFinite(r)?1+Math.floor(u*_):Sr;x>Sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Sr}`);let m=[],b=0;for(let T=0;T<Sr;++T){let E=T/_,S=Math.exp(-E*E/2);m.push(S),T===0?b+=S:T<x&&(b+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/b;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let p=this._sizeLods[s],M=3*p*(s>y-vo?s-y+vo:0),v=4*(this._cubeSize-p);Xc(t,M,v,3*p,2*p),c.setRenderTarget(t),c.render(h,Su)}};function Lx(i){let e=[],t=[],n=[],s=i,r=i-vo+1+kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-vo?c=kd[o-i+vo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,x=2,m=1,b=new Float32Array(_*g*d),y=new Float32Array(x*g*d),p=new Float32Array(m*g*d);for(let v=0;v<d;v++){let T=v%3*2/3-1,E=v>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];b.set(S,_*g*v),y.set(f,x*g*v);let w=[v,v,v,v,v,v];p.set(w,m*g*v)}let M=new It;M.setAttribute("position",new Wt(b,_)),M.setAttribute("uv",new Wt(y,x)),M.setAttribute("faceIndex",new Wt(p,m)),e.push(M),s>vo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vd(i,e,t){let n=new Ai(i,e,t);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ux(i,e,t){let n=new Float32Array(Sr),s=new q(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Gd(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Wd(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function Nx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===mo||c===ac,u=c===gr||c===xr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Mo(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Mo(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bx(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let y=0,p=b.length;y<p;y+=3){let M=b[y+0],v=b[y+1],T=b[y+2];f.push(M,v,v,T,T,M)}}else if(g!==void 0){let b=g.array;_=g.version;for(let y=0,p=b.length/3-1;y<p;y+=3){let M=y+0,v=y+1,T=y+2;f.push(M,v,v,T,T,M)}}else return;let x=new(xu(f)?na:ta)(f,1);x.version=_;let m=r.get(h);m&&e.remove(m),r.set(h,x)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ox(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let x=0;for(let m=0;m<g;m++)x+=d[m];t.update(x,n,1)}function h(f,d,g,_){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let m=0;for(let b=0;b<g;b++)m+=d[b]*_[b];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function kx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zx(i,e,t){let n=new WeakMap,s=new Vt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let p=a.attributes.position.count*y,M=1;p>e.maxTextureSize&&(M=Math.ceil(p/e.maxTextureSize),p=e.maxTextureSize);let v=new Float32Array(p*M*4*h),T=new Qo(v,p,M,h);T.type=ki,T.needsUpdate=!0;let E=y*4;for(let w=0;w<h;w++){let N=x[w],B=m[w],X=b[w],J=p*M*4*w;for(let Q=0;Q<N.count;Q++){let W=Q*E;d===!0&&(s.fromBufferAttribute(N,Q),v[J+W+0]=s.x,v[J+W+1]=s.y,v[J+W+2]=s.z,v[J+W+3]=0),g===!0&&(s.fromBufferAttribute(B,Q),v[J+W+4]=s.x,v[J+W+5]=s.y,v[J+W+6]=s.z,v[J+W+7]=0),_===!0&&(s.fromBufferAttribute(X,Q),v[J+W+8]=s.x,v[J+W+9]=s.y,v[J+W+10]=s.z,v[J+W+11]=X.itemSize===4?s.w:1)}}f={count:h,texture:T,size:new Ge(p,M)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Hx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var cp=new Gn,Xd=new la(1,1),hp=new Qo,up=new Cl,fp=new sa,qd=[],Yd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),$d=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function In(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zc(i,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;$d.set(n),i.uniformMatrix2fv(this.addr,!1,$d),Pn(t,n)}}function Yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),Pn(t,n)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),Pn(t,n)}}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xd.compareFunction=pu,r=Xd):r=cp,t.setTexture2D(e||r,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||up,s)}function ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fp,s)}function oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hp,s)}function ay(i){switch(i){case 5126:return Vx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return Jx;case 35667:case 35671:return $x;case 35668:case 35672:return Kx;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}function ly(i,e){i.uniform1fv(this.addr,e)}function cy(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function hy(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function uy(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function fy(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dy(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function py(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function my(i,e){i.uniform1iv(this.addr,e)}function gy(i,e){i.uniform2iv(this.addr,e)}function xy(i,e){i.uniform3iv(this.addr,e)}function yy(i,e){i.uniform4iv(this.addr,e)}function _y(i,e){i.uniform1uiv(this.addr,e)}function vy(i,e){i.uniform2uiv(this.addr,e)}function by(i,e){i.uniform3uiv(this.addr,e)}function My(i,e){i.uniform4uiv(this.addr,e)}function Sy(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cp,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||up,r[o])}function Ty(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fp,r[o])}function Ey(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hp,r[o])}function Ay(i){switch(i){case 5126:return ly;case 35664:return cy;case 35665:return hy;case 35666:return uy;case 35674:return fy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return yy;case 5125:return _y;case 36294:return vy;case 36295:return by;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ey}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ay(t.type)}},Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function Kd(i,e){i.seq.push(e),i.map[e.id]=e}function Ry(i,e,t){let n=i.name,s=n.length;for(Ru.lastIndex=0;;){let r=Ru.exec(n),o=Ru.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Kd(t,l===void 0?new Cu(a,i,e):new Iu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Pu(a),Kd(t,h)),t=h}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ry(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cy=37297,Iy=0;function Py(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qd=new Mt;function Dy(i){Ot._getMatrix(Qd,Ot.workingColorSpace,i);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case Ko:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ep(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Py(i.getShaderSource(e),a)}else return r}function Ly(i,e){let t=Dy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Uy(i,e){let t;switch(e){case dd:t="Linear";break;case pd:t="Reinhard";break;case md:t="Cineon";break;case oc:t="ACESFilmic";break;case xd:t="AgX";break;case yd:t="Neutral";break;case gd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new q;function Ny(){Ot.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function By(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pa(i){return i!==""}function tp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(ky,Hy)}var zy=new Map;function Hy(i,e){let t=Et[e];if(t===void 0){let n=zy.get(e);if(n!==void 0)t=Et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}var Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(Vy,Gy)}function Gy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Wy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===jl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function Xy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gr:case xr:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xr&&(e="ENVMAP_MODE_REFRACTION"),e}function Yy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function Zy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Wy(t),l=Xy(t),u=qy(t),h=Yy(t),f=Zy(t),d=Fy(t),g=By(r),_=s.createProgram(),x,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(x=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?Et.tonemapping_pars_fragment:"",t.toneMapping!==ws?Uy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),o=Du(o),o=tp(o,t),o=np(o,t),a=Du(a),a=tp(a,t),a=np(a,t),o=ip(o),a=ip(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=b+x+o,p=b+m+a,M=jd(s,s.VERTEX_SHADER,y),v=jd(s,s.FRAGMENT_SHADER,p);s.attachShader(_,M),s.attachShader(_,v),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(N){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(M)||"",J=s.getShaderInfoLog(v)||"",Q=B.trim(),W=X.trim(),fe=J.trim(),G=!0,le=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,v);else{let Te=ep(s,M,"vertex"),Le=ep(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+Q+`
`+Te+`
`+Le)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(W===""||fe==="")&&(le=!1);le&&(N.diagnostics={runnable:G,programLog:Q,vertexShader:{log:W,prefix:x},fragmentShader:{log:fe,prefix:m}})}s.deleteShader(M),s.deleteShader(v),E=new bo(s,_),S=Oy(s,_)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Cy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=v,this}var $y=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uu(e),t.set(e,n)),n}},Uu=class{constructor(e){this.id=$y++,this.code=e,this.usedTimes=0}};function Ky(i,e,t,n,s,r,o){let a=new to,c=new Lu,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,w,N,B,X){let J=B.fog,Q=X.geometry,W=S.isMeshStandardMaterial?B.environment:null,fe=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),G=fe&&fe.mapping===Ta?fe.image.height:null,le=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Te=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Le=Te!==void 0?Te.length:0,ze=0;Q.morphAttributes.position!==void 0&&(ze=1),Q.morphAttributes.normal!==void 0&&(ze=2),Q.morphAttributes.color!==void 0&&(ze=3);let He,Se,Qe,F;if(le){let Me=Qi[le];He=Me.vertexShader,Se=Me.fragmentShader}else He=S.vertexShader,Se=S.fragmentShader,c.update(S),Qe=c.getVertexShaderID(S),F=c.getFragmentShaderID(S);let V=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),de=X.isInstancedMesh===!0,ue=X.isBatchedMesh===!0,Ce=!!S.map,Oe=!!S.matcap,C=!!fe,Z=!!S.aoMap,te=!!S.lightMap,j=!!S.bumpMap,H=!!S.normalMap,oe=!!S.displacementMap,se=!!S.emissiveMap,me=!!S.metalnessMap,Ae=!!S.roughnessMap,he=S.anisotropy>0,R=S.clearcoat>0,A=S.dispersion>0,ie=S.iridescence>0,pe=S.sheen>0,we=S.transmission>0,ve=he&&!!S.anisotropyMap,Je=R&&!!S.clearcoatMap,De=R&&!!S.clearcoatNormalMap,$e=R&&!!S.clearcoatRoughnessMap,We=ie&&!!S.iridescenceMap,Ue=ie&&!!S.iridescenceThicknessMap,ke=pe&&!!S.sheenColorMap,st=pe&&!!S.sheenRoughnessMap,et=!!S.specularMap,Xe=!!S.specularColorMap,dt=!!S.specularIntensityMap,ee=we&&!!S.transmissionMap,Ie=we&&!!S.thicknessMap,I=!!S.gradientMap,k=!!S.alphaMap,D=S.alphaTest>0,U=!!S.alphaHash,O=!!S.extensions,ne=ws;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ne=i.toneMapping);let ae={shaderID:le,shaderType:S.type,shaderName:S.name,vertexShader:He,fragmentShader:Se,defines:S.defines,customVertexShaderID:Qe,customFragmentShaderID:F,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ue,batchingColor:ue&&X._colorsTexture!==null,instancing:de,instancingColor:de&&X.instanceColor!==null,instancingMorph:de&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:hr,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:Oe,envMap:C,envMapMode:C&&fe.mapping,envMapCubeUVHeight:G,aoMap:Z,lightMap:te,bumpMap:j,normalMap:H,displacementMap:f&&oe,emissiveMap:se,normalMapObjectSpace:H&&S.normalMapType===Md,normalMapTangentSpace:H&&S.normalMapType===du,metalnessMap:me,roughnessMap:Ae,anisotropy:he,anisotropyMap:ve,clearcoat:R,clearcoatMap:Je,clearcoatNormalMap:De,clearcoatRoughnessMap:$e,dispersion:A,iridescence:ie,iridescenceMap:We,iridescenceThicknessMap:Ue,sheen:pe,sheenColorMap:ke,sheenRoughnessMap:st,specularMap:et,specularColorMap:Xe,specularIntensityMap:dt,transmission:we,transmissionMap:ee,thicknessMap:Ie,gradientMap:I,opaque:S.transparent===!1&&S.blending===lr&&S.alphaToCoverage===!1,alphaMap:k,alphaTest:D,alphaHash:U,combine:S.combine,mapUv:Ce&&_(S.map.channel),aoMapUv:Z&&_(S.aoMap.channel),lightMapUv:te&&_(S.lightMap.channel),bumpMapUv:j&&_(S.bumpMap.channel),normalMapUv:H&&_(S.normalMap.channel),displacementMapUv:oe&&_(S.displacementMap.channel),emissiveMapUv:se&&_(S.emissiveMap.channel),metalnessMapUv:me&&_(S.metalnessMap.channel),roughnessMapUv:Ae&&_(S.roughnessMap.channel),anisotropyMapUv:ve&&_(S.anisotropyMap.channel),clearcoatMapUv:Je&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:De&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:st&&_(S.sheenRoughnessMap.channel),specularMapUv:et&&_(S.specularMap.channel),specularColorMapUv:Xe&&_(S.specularColorMap.channel),specularIntensityMapUv:dt&&_(S.specularIntensityMap.channel),transmissionMapUv:ee&&_(S.transmissionMap.channel),thicknessMapUv:Ie&&_(S.thicknessMap.channel),alphaMapUv:k&&_(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(H||he),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Q.attributes.uv&&(Ce||k),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:X.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:ze,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&Ot.getTransfer(S.map.colorSpace)===Gt,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(S.emissiveMap.colorSpace)===Gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===Bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:O&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O&&S.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function m(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)w.push(N),w.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(b(w,S),y(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function b(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function p(S){let w=g[S.type],N;if(w){let B=Qi[w];N=Ld.clone(B.uniforms)}else N=S.uniforms;return N}function M(S,w){let N;for(let B=0,X=u.length;B<X;B++){let J=u[B];if(J.cacheKey===w){N=J,++N.usedTimes;break}}return N===void 0&&(N=new Jy(i,w,S,r),u.push(N)),N}function v(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:p,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:u,dispose:E}}function jy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,_,x){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:x},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=x),e++,m}function a(h,f,d,g,_,x){let m=o(h,f,d,g,_,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(h,f,d,g,_,x){let m=o(h,f,d,g,_,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||Qy),n.length>1&&n.sort(f||rp),s.length>1&&s.sort(f||rp)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function e_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new op,i.set(n,[o])):s>=r.length?(o=new op,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new ft};break;case"SpotLight":t={position:new q,direction:new q,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){let e=new t_,t=n_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new wt,o=new wt;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,x=0,m=0,b=0,y=0,p=0,M=0,v=0,T=0;l.sort(s_);for(let S=0,w=l.length;S<w;S++){let N=l[S],B=N.color,X=N.intensity,J=N.distance,Q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=B.r*X,h+=B.g*X,f+=B.b*X;else if(N.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(N.sh.coefficients[W],X);T++}else if(N.isDirectionalLight){let W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let fe=N.shadow,G=t.get(N);G.shadowIntensity=fe.intensity,G.shadowBias=fe.bias,G.shadowNormalBias=fe.normalBias,G.shadowRadius=fe.radius,G.shadowMapSize=fe.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=N.shadow.matrix,b++}n.directional[d]=W,d++}else if(N.isSpotLight){let W=e.get(N);W.position.setFromMatrixPosition(N.matrixWorld),W.color.copy(B).multiplyScalar(X),W.distance=J,W.coneCos=Math.cos(N.angle),W.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),W.decay=N.decay,n.spot[_]=W;let fe=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,fe.updateMatrices(N),N.castShadow&&v++),n.spotLightMatrix[_]=fe.matrix,N.castShadow){let G=t.get(N);G.shadowIntensity=fe.intensity,G.shadowBias=fe.bias,G.shadowNormalBias=fe.normalBias,G.shadowRadius=fe.radius,G.shadowMapSize=fe.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Q,p++}_++}else if(N.isRectAreaLight){let W=e.get(N);W.color.copy(B).multiplyScalar(X),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),n.rectArea[x]=W,x++}else if(N.isPointLight){let W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),W.distance=N.distance,W.decay=N.decay,N.castShadow){let fe=N.shadow,G=t.get(N);G.shadowIntensity=fe.intensity,G.shadowBias=fe.bias,G.shadowNormalBias=fe.normalBias,G.shadowRadius=fe.radius,G.shadowMapSize=fe.mapSize,G.shadowCameraNear=fe.camera.near,G.shadowCameraFar=fe.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=W,g++}else if(N.isHemisphereLight){let W=e.get(N);W.skyColor.copy(N.color).multiplyScalar(X),W.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[m]=W,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==x||E.hemiLength!==m||E.numDirectionalShadows!==b||E.numPointShadows!==y||E.numSpotShadows!==p||E.numSpotMaps!==M||E.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=x,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=p+M-v,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=_,E.rectAreaLength=x,E.hemiLength=m,E.numDirectionalShadows=b,E.numPointShadows=y,E.numSpotShadows=p,E.numSpotMaps=M,E.numLightProbes=T,n.version=i_++)}function c(l,u){let h=0,f=0,d=0,g=0,_=0,x=u.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let y=l[m];if(y.isDirectionalLight){let p=n.directional[h];p.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(x),h++}else if(y.isSpotLight){let p=n.spot[d];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(x),p.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(x),d++}else if(y.isRectAreaLight){let p=n.rectArea[g];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),p.halfWidth.set(y.width*.5,0,0),p.halfHeight.set(0,y.height*.5,0),p.halfWidth.applyMatrix4(o),p.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let p=n.point[f];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let p=n.hemi[_];p.direction.setFromMatrixPosition(y.matrixWorld),p.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:n}}function ap(i){let e=new r_(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ap(i),e.set(s,[a])):r>=o.length?(a=new ap(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`;function c_(i,e,t){let n=new so,s=new Ge,r=new Ge,o=new Vt,a=new kl({depthPacking:bd}),c=new zl,l={},u=t.maxTextureSize,h={[xs]:Bn,[Bn]:xs,[on]:on},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:a_,fragmentShader:l_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let m=this.type;this.render=function(v,T,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ss),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=m!==Ji&&this.type===Ji,J=m===Ji&&this.type!==Ji;for(let Q=0,W=v.length;Q<W;Q++){let fe=v[Q],G=fe.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let le=G.getFrameExtents();if(s.multiply(le),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,G.mapSize.y=r.y)),G.map===null||X===!0||J===!0){let Le=this.type!==Ji?{minFilter:ei,magFilter:ei}:{};G.map!==null&&G.map.dispose(),G.map=new Ai(s.x,s.y,Le),G.map.texture.name=fe.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let Te=G.getViewportCount();for(let Le=0;Le<Te;Le++){let ze=G.getViewport(Le);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),B.viewport(o),G.updateMatrices(fe,Le),n=G.getFrustum(),p(T,E,G.camera,fe,this.type)}G.isPointLightShadow!==!0&&this.type===Ji&&b(G,E),G.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(S,w,N)};function b(v,T){let E=e.update(_);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Ai(s.x,s.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(T,null,E,f,_,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(T,null,E,d,_,null)}function y(v,T,E,S){let w=null,N=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)w=N;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=w.uuid,X=T.uuid,J=l[B];J===void 0&&(J={},l[B]=J);let Q=J[X];Q===void 0&&(Q=w.clone(),J[X]=Q,T.addEventListener("dispose",M)),w=Q}if(w.visible=T.visible,w.wireframe=T.wireframe,S===Ji?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:h[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let B=i.properties.get(w);B.light=E}return w}function p(v,T,E,S,w){if(v.visible===!1)return;if(v.layers.test(T.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===Ji)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);let X=e.update(v),J=v.material;if(Array.isArray(J)){let Q=X.groups;for(let W=0,fe=Q.length;W<fe;W++){let G=Q[W],le=J[G.materialIndex];if(le&&le.visible){let Te=y(v,le,S,w);v.onBeforeShadow(i,v,T,E,X,Te,G),i.renderBufferDirect(E,null,X,Te,v,G),v.onAfterShadow(i,v,T,E,X,Te,G)}}}else if(J.visible){let Q=y(v,J,S,w);v.onBeforeShadow(i,v,T,E,X,Q,null),i.renderBufferDirect(E,null,X,Q,v,null),v.onAfterShadow(i,v,T,E,X,Q,null)}}let B=v.children;for(let X=0,J=B.length;X<J;X++)p(B[X],T,E,S,w)}function M(v){v.target.removeEventListener("dispose",M);for(let E in l){let S=l[E],w=v.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var h_={[Ql]:ec,[tc]:sc,[nc]:rc,[cr]:ic,[ec]:Ql,[sc]:tc,[rc]:nc,[ic]:cr};function u_(i,e){function t(){let ee=!1,Ie=new Vt,I=null,k=new Vt(0,0,0,0);return{setMask:function(D){I!==D&&!ee&&(i.colorMask(D,D,D,D),I=D)},setLocked:function(D){ee=D},setClear:function(D,U,O,ne,ae){ae===!0&&(D*=ne,U*=ne,O*=ne),Ie.set(D,U,O,ne),k.equals(Ie)===!1&&(i.clearColor(D,U,O,ne),k.copy(Ie))},reset:function(){ee=!1,I=null,k.set(-1,0,0,0)}}}function n(){let ee=!1,Ie=!1,I=null,k=null,D=null;return{setReversed:function(U){if(Ie!==U){let O=e.get("EXT_clip_control");U?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT),Ie=U;let ne=D;D=null,this.setClear(ne)}},getReversed:function(){return Ie},setTest:function(U){U?V(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(U){I!==U&&!ee&&(i.depthMask(U),I=U)},setFunc:function(U){if(Ie&&(U=h_[U]),k!==U){switch(U){case Ql:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case tc:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}k=U}},setLocked:function(U){ee=U},setClear:function(U){D!==U&&(Ie&&(U=1-U),i.clearDepth(U),D=U)},reset:function(){ee=!1,I=null,k=null,D=null,Ie=!1}}}function s(){let ee=!1,Ie=null,I=null,k=null,D=null,U=null,O=null,ne=null,ae=null;return{setTest:function(Me){ee||(Me?V(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Me){Ie!==Me&&!ee&&(i.stencilMask(Me),Ie=Me)},setFunc:function(Me,Be,it){(I!==Me||k!==Be||D!==it)&&(i.stencilFunc(Me,Be,it),I=Me,k=Be,D=it)},setOp:function(Me,Be,it){(U!==Me||O!==Be||ne!==it)&&(i.stencilOp(Me,Be,it),U=Me,O=Be,ne=it)},setLocked:function(Me){ee=Me},setClear:function(Me){ae!==Me&&(i.clearStencil(Me),ae=Me)},reset:function(){ee=!1,Ie=null,I=null,k=null,D=null,U=null,O=null,ne=null,ae=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,x=null,m=null,b=null,y=null,p=null,M=null,v=null,T=new ft(0,0,0),E=0,S=!1,w=null,N=null,B=null,X=null,J=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,fe=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=fe>=1):G.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=fe>=2);let le=null,Te={},Le=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),He=new Vt().fromArray(Le),Se=new Vt().fromArray(ze);function Qe(ee,Ie,I,k){let D=new Uint8Array(4),U=i.createTexture();i.bindTexture(ee,U),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let O=0;O<I;O++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,k,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(Ie+O,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return U}let F={};F[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(cr),j(!1),H(eu),V(i.CULL_FACE),Z(Ss);function V(ee){u[ee]!==!0&&(i.enable(ee),u[ee]=!0)}function Y(ee){u[ee]!==!1&&(i.disable(ee),u[ee]=!1)}function de(ee,Ie){return h[ee]!==Ie?(i.bindFramebuffer(ee,Ie),h[ee]=Ie,ee===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ie),ee===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function ue(ee,Ie){let I=d,k=!1;if(ee){I=f.get(Ie),I===void 0&&(I=[],f.set(Ie,I));let D=ee.textures;if(I.length!==D.length||I[0]!==i.COLOR_ATTACHMENT0){for(let U=0,O=D.length;U<O;U++)I[U]=i.COLOR_ATTACHMENT0+U;I.length=D.length,k=!0}}else I[0]!==i.BACK&&(I[0]=i.BACK,k=!0);k&&i.drawBuffers(I)}function Ce(ee){return g!==ee?(i.useProgram(ee),g=ee,!0):!1}let Oe={[Gs]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};Oe[$f]=i.MIN,Oe[Kf]=i.MAX;let C={[jf]:i.ZERO,[Qf]:i.ONE,[ed]:i.SRC_COLOR,[Sl]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[ad]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(ee,Ie,I,k,D,U,O,ne,ae,Me){if(ee===Ss){_===!0&&(Y(i.BLEND),_=!1);return}if(_===!1&&(V(i.BLEND),_=!0),ee!==Yf){if(ee!==x||Me!==S){if((m!==Gs||p!==Gs)&&(i.blendEquation(i.FUNC_ADD),m=Gs,p=Gs),Me)switch(ee){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}b=null,y=null,M=null,v=null,T.set(0,0,0),E=0,x=ee,S=Me}return}D=D||Ie,U=U||I,O=O||k,(Ie!==m||D!==p)&&(i.blendEquationSeparate(Oe[Ie],Oe[D]),m=Ie,p=D),(I!==b||k!==y||U!==M||O!==v)&&(i.blendFuncSeparate(C[I],C[k],C[U],C[O]),b=I,y=k,M=U,v=O),(ne.equals(T)===!1||ae!==E)&&(i.blendColor(ne.r,ne.g,ne.b,ae),T.copy(ne),E=ae),x=ee,S=!1}function te(ee,Ie){ee.side===on?Y(i.CULL_FACE):V(i.CULL_FACE);let I=ee.side===Bn;Ie&&(I=!I),j(I),ee.blending===lr&&ee.transparent===!1?Z(Ss):Z(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),o.setFunc(ee.depthFunc),o.setTest(ee.depthTest),o.setMask(ee.depthWrite),r.setMask(ee.colorWrite);let k=ee.stencilWrite;a.setTest(k),k&&(a.setMask(ee.stencilWriteMask),a.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),a.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),se(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(ee){w!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),w=ee)}function H(ee){ee!==Xf?(V(i.CULL_FACE),ee!==N&&(ee===eu?i.cullFace(i.BACK):ee===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),N=ee}function oe(ee){ee!==B&&(W&&i.lineWidth(ee),B=ee)}function se(ee,Ie,I){ee?(V(i.POLYGON_OFFSET_FILL),(X!==Ie||J!==I)&&(i.polygonOffset(Ie,I),X=Ie,J=I)):Y(i.POLYGON_OFFSET_FILL)}function me(ee){ee?V(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function Ae(ee){ee===void 0&&(ee=i.TEXTURE0+Q-1),le!==ee&&(i.activeTexture(ee),le=ee)}function he(ee,Ie,I){I===void 0&&(le===null?I=i.TEXTURE0+Q-1:I=le);let k=Te[I];k===void 0&&(k={type:void 0,texture:void 0},Te[I]=k),(k.type!==ee||k.texture!==Ie)&&(le!==I&&(i.activeTexture(I),le=I),i.bindTexture(ee,Ie||F[ee]),k.type=ee,k.texture=Ie)}function R(){let ee=Te[le];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function pe(){try{i.texSubImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function we(){try{i.texSubImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function De(){try{i.texStorage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function $e(){try{i.texStorage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function We(){try{i.texImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ue(){try{i.texImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ke(ee){He.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),He.copy(ee))}function st(ee){Se.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),Se.copy(ee))}function et(ee,Ie){let I=l.get(Ie);I===void 0&&(I=new WeakMap,l.set(Ie,I));let k=I.get(ee);k===void 0&&(k=i.getUniformBlockIndex(Ie,ee.name),I.set(ee,k))}function Xe(ee,Ie){let k=l.get(Ie).get(ee);c.get(Ie)!==k&&(i.uniformBlockBinding(Ie,k,ee.__bindingPointIndex),c.set(Ie,k))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},le=null,Te={},h={},f=new WeakMap,d=[],g=null,_=!1,x=null,m=null,b=null,y=null,p=null,M=null,v=null,T=new ft(0,0,0),E=0,S=!1,w=null,N=null,B=null,X=null,J=null,He.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:Y,bindFramebuffer:de,drawBuffers:ue,useProgram:Ce,setBlending:Z,setMaterial:te,setFlipSided:j,setCullFace:H,setLineWidth:oe,setPolygonOffset:se,setScissorTest:me,activeTexture:Ae,bindTexture:he,unbindTexture:R,compressedTexImage2D:A,compressedTexImage3D:ie,texImage2D:We,texImage3D:Ue,updateUBOMapping:et,uniformBlockBinding:Xe,texStorage2D:De,texStorage3D:$e,texSubImage2D:pe,texSubImage3D:we,compressedTexSubImage2D:ve,compressedTexSubImage3D:Je,scissor:ke,viewport:st,reset:dt}}function f_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,A){return d?new OffscreenCanvas(R,A):Kr("canvas")}function _(R,A,ie){let pe=1,we=he(R);if((we.width>ie||we.height>ie)&&(pe=ie/Math.max(we.width,we.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ve=Math.floor(pe*we.width),Je=Math.floor(pe*we.height);h===void 0&&(h=g(ve,Je));let De=A?g(ve,Je):h;return De.width=ve,De.height=Je,De.getContext("2d").drawImage(R,0,0,ve,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+ve+"x"+Je+")."),De}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),R;return R}function x(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,A,ie,pe,we=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve=A;if(A===i.RED&&(ie===i.FLOAT&&(ve=i.R32F),ie===i.HALF_FLOAT&&(ve=i.R16F),ie===i.UNSIGNED_BYTE&&(ve=i.R8)),A===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.R8UI),ie===i.UNSIGNED_SHORT&&(ve=i.R16UI),ie===i.UNSIGNED_INT&&(ve=i.R32UI),ie===i.BYTE&&(ve=i.R8I),ie===i.SHORT&&(ve=i.R16I),ie===i.INT&&(ve=i.R32I)),A===i.RG&&(ie===i.FLOAT&&(ve=i.RG32F),ie===i.HALF_FLOAT&&(ve=i.RG16F),ie===i.UNSIGNED_BYTE&&(ve=i.RG8)),A===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RG8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RG16UI),ie===i.UNSIGNED_INT&&(ve=i.RG32UI),ie===i.BYTE&&(ve=i.RG8I),ie===i.SHORT&&(ve=i.RG16I),ie===i.INT&&(ve=i.RG32I)),A===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),ie===i.UNSIGNED_INT&&(ve=i.RGB32UI),ie===i.BYTE&&(ve=i.RGB8I),ie===i.SHORT&&(ve=i.RGB16I),ie===i.INT&&(ve=i.RGB32I)),A===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),ie===i.UNSIGNED_INT&&(ve=i.RGBA32UI),ie===i.BYTE&&(ve=i.RGBA8I),ie===i.SHORT&&(ve=i.RGBA16I),ie===i.INT&&(ve=i.RGBA32I)),A===i.RGB&&(ie===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),A===i.RGBA){let Je=we?Ko:Ot.getTransfer(pe);ie===i.FLOAT&&(ve=i.RGBA32F),ie===i.HALF_FLOAT&&(ve=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(ve=Je===Gt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function p(R,A){let ie;return R?A===null||A===Zs||A===xo?ie=i.DEPTH24_STENCIL8:A===ki?ie=i.DEPTH32F_STENCIL8:A===go&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zs||A===xo?ie=i.DEPTH_COMPONENT24:A===ki?ie=i.DEPTH_COMPONENT32F:A===go&&(ie=i.DEPTH_COMPONENT16),ie}function M(R,A){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==ei&&R.minFilter!==Fn?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function v(R){let A=R.target;A.removeEventListener("dispose",v),E(A),A.isVideoTexture&&u.delete(A)}function T(R){let A=R.target;A.removeEventListener("dispose",T),w(A)}function E(R){let A=n.get(R);if(A.__webglInit===void 0)return;let ie=R.source,pe=f.get(ie);if(pe){let we=pe[A.__cacheKey];we.usedTimes--,we.usedTimes===0&&S(R),Object.keys(pe).length===0&&f.delete(ie)}n.remove(R)}function S(R){let A=n.get(R);i.deleteTexture(A.__webglTexture);let ie=R.source,pe=f.get(ie);delete pe[A.__cacheKey],o.memory.textures--}function w(R){let A=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let we=0;we<A.__webglFramebuffer[pe].length;we++)i.deleteFramebuffer(A.__webglFramebuffer[pe][we]);else i.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)i.deleteFramebuffer(A.__webglFramebuffer[pe]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ie=R.textures;for(let pe=0,we=ie.length;pe<we;pe++){let ve=n.get(ie[pe]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(ie[pe])}n.remove(R)}let N=0;function B(){N=0}function X(){let R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function J(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function Q(R,A){let ie=n.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ie.__version!==R.version){let pe=R.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(ie,R,A);return}}else R.isExternalTexture&&(ie.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+A)}function W(R,A){let ie=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ie.__version!==R.version){F(ie,R,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+A)}function fe(R,A){let ie=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ie.__version!==R.version){F(ie,R,A);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+A)}function G(R,A){let ie=n.get(R);if(R.version>0&&ie.__version!==R.version){V(ie,R,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+A)}let le={[Qn]:i.REPEAT,[Vs]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},Te={[ei]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[lc]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Le={[Sd]:i.NEVER,[Cd]:i.ALWAYS,[wd]:i.LESS,[pu]:i.LEQUAL,[Td]:i.EQUAL,[Rd]:i.GEQUAL,[Ed]:i.GREATER,[Ad]:i.NOTEQUAL};function ze(R,A){if(A.type===ki&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Fn||A.magFilter===lc||A.magFilter===Ea||A.magFilter===$i||A.minFilter===Fn||A.minFilter===lc||A.minFilter===Ea||A.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,le[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,le[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,le[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Te[A.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Te[A.minFilter]),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Le[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ei||A.minFilter!==Ea&&A.minFilter!==$i||A.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function He(R,A){let ie=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",v));let pe=A.source,we=f.get(pe);we===void 0&&(we={},f.set(pe,we));let ve=J(A);if(ve!==R.__cacheKey){we[ve]===void 0&&(we[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),we[ve].usedTimes++;let Je=we[R.__cacheKey];Je!==void 0&&(we[R.__cacheKey].usedTimes--,Je.usedTimes===0&&S(A)),R.__cacheKey=ve,R.__webglTexture=we[ve].texture}return ie}function Se(R,A,ie){return Math.floor(Math.floor(R/ie)/A)}function Qe(R,A,ie,pe){let ve=R.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ie,pe,A.data);else{ve.sort((Ue,ke)=>Ue.start-ke.start);let Je=0;for(let Ue=1;Ue<ve.length;Ue++){let ke=ve[Je],st=ve[Ue],et=ke.start+ke.count,Xe=Se(st.start,A.width,4),dt=Se(ke.start,A.width,4);st.start<=et+1&&Xe===dt&&Se(st.start+st.count-1,A.width,4)===Xe?ke.count=Math.max(ke.count,st.start+st.count-ke.start):(++Je,ve[Je]=st)}ve.length=Je+1;let De=i.getParameter(i.UNPACK_ROW_LENGTH),$e=i.getParameter(i.UNPACK_SKIP_PIXELS),We=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ue=0,ke=ve.length;Ue<ke;Ue++){let st=ve[Ue],et=Math.floor(st.start/4),Xe=Math.ceil(st.count/4),dt=et%A.width,ee=Math.floor(et/A.width),Ie=Xe,I=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(i.TEXTURE_2D,0,dt,ee,Ie,I,ie,pe,A.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,De),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,We)}}function F(R,A,ie){let pe=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pe=i.TEXTURE_3D);let we=He(R,A),ve=A.source;t.bindTexture(pe,R.__webglTexture,i.TEXTURE0+ie);let Je=n.get(ve);if(ve.version!==Je.__version||we===!0){t.activeTexture(i.TEXTURE0+ie);let De=Ot.getPrimaries(Ot.workingColorSpace),$e=A.colorSpace===Ts?null:Ot.getPrimaries(A.colorSpace),We=A.colorSpace===Ts||De===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Ue=_(A.image,!1,s.maxTextureSize);Ue=Ae(A,Ue);let ke=r.convert(A.format,A.colorSpace),st=r.convert(A.type),et=y(A.internalFormat,ke,st,A.colorSpace,A.isVideoTexture);ze(pe,A);let Xe,dt=A.mipmaps,ee=A.isVideoTexture!==!0,Ie=Je.__version===void 0||we===!0,I=ve.dataReady,k=M(A,Ue);if(A.isDepthTexture)et=p(A.format===yo,A.type),Ie&&(ee?t.texStorage2D(i.TEXTURE_2D,1,et,Ue.width,Ue.height):t.texImage2D(i.TEXTURE_2D,0,et,Ue.width,Ue.height,0,ke,st,null));else if(A.isDataTexture)if(dt.length>0){ee&&Ie&&t.texStorage2D(i.TEXTURE_2D,k,et,dt[0].width,dt[0].height);for(let D=0,U=dt.length;D<U;D++)Xe=dt[D],ee?I&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,Xe.width,Xe.height,ke,st,Xe.data):t.texImage2D(i.TEXTURE_2D,D,et,Xe.width,Xe.height,0,ke,st,Xe.data);A.generateMipmaps=!1}else ee?(Ie&&t.texStorage2D(i.TEXTURE_2D,k,et,Ue.width,Ue.height),I&&Qe(A,Ue,ke,st)):t.texImage2D(i.TEXTURE_2D,0,et,Ue.width,Ue.height,0,ke,st,Ue.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ee&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,et,dt[0].width,dt[0].height,Ue.depth);for(let D=0,U=dt.length;D<U;D++)if(Xe=dt[D],A.format!==ni)if(ke!==null)if(ee){if(I)if(A.layerUpdates.size>0){let O=Mu(Xe.width,Xe.height,A.format,A.type);for(let ne of A.layerUpdates){let ae=Xe.data.subarray(ne*O/Xe.data.BYTES_PER_ELEMENT,(ne+1)*O/Xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,ne,Xe.width,Xe.height,1,ke,ae)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,Xe.width,Xe.height,Ue.depth,ke,Xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,D,et,Xe.width,Xe.height,Ue.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,Xe.width,Xe.height,Ue.depth,ke,st,Xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,D,et,Xe.width,Xe.height,Ue.depth,0,ke,st,Xe.data)}else{ee&&Ie&&t.texStorage2D(i.TEXTURE_2D,k,et,dt[0].width,dt[0].height);for(let D=0,U=dt.length;D<U;D++)Xe=dt[D],A.format!==ni?ke!==null?ee?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,D,0,0,Xe.width,Xe.height,ke,Xe.data):t.compressedTexImage2D(i.TEXTURE_2D,D,et,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?I&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,Xe.width,Xe.height,ke,st,Xe.data):t.texImage2D(i.TEXTURE_2D,D,et,Xe.width,Xe.height,0,ke,st,Xe.data)}else if(A.isDataArrayTexture)if(ee){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,et,Ue.width,Ue.height,Ue.depth),I)if(A.layerUpdates.size>0){let D=Mu(Ue.width,Ue.height,A.format,A.type);for(let U of A.layerUpdates){let O=Ue.data.subarray(U*D/Ue.data.BYTES_PER_ELEMENT,(U+1)*D/Ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,U,Ue.width,Ue.height,1,ke,st,O)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ue.width,Ue.height,Ue.depth,ke,st,Ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Ue.width,Ue.height,Ue.depth,0,ke,st,Ue.data);else if(A.isData3DTexture)ee?(Ie&&t.texStorage3D(i.TEXTURE_3D,k,et,Ue.width,Ue.height,Ue.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ue.width,Ue.height,Ue.depth,ke,st,Ue.data)):t.texImage3D(i.TEXTURE_3D,0,et,Ue.width,Ue.height,Ue.depth,0,ke,st,Ue.data);else if(A.isFramebufferTexture){if(Ie)if(ee)t.texStorage2D(i.TEXTURE_2D,k,et,Ue.width,Ue.height);else{let D=Ue.width,U=Ue.height;for(let O=0;O<k;O++)t.texImage2D(i.TEXTURE_2D,O,et,D,U,0,ke,st,null),D>>=1,U>>=1}}else if(dt.length>0){if(ee&&Ie){let D=he(dt[0]);t.texStorage2D(i.TEXTURE_2D,k,et,D.width,D.height)}for(let D=0,U=dt.length;D<U;D++)Xe=dt[D],ee?I&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,ke,st,Xe):t.texImage2D(i.TEXTURE_2D,D,et,ke,st,Xe);A.generateMipmaps=!1}else if(ee){if(Ie){let D=he(Ue);t.texStorage2D(i.TEXTURE_2D,k,et,D.width,D.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,st,Ue)}else t.texImage2D(i.TEXTURE_2D,0,et,ke,st,Ue);x(A)&&m(pe),Je.__version=ve.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function V(R,A,ie){if(A.image.length!==6)return;let pe=He(R,A),we=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ie);let ve=n.get(we);if(we.version!==ve.__version||pe===!0){t.activeTexture(i.TEXTURE0+ie);let Je=Ot.getPrimaries(Ot.workingColorSpace),De=A.colorSpace===Ts?null:Ot.getPrimaries(A.colorSpace),$e=A.colorSpace===Ts||Je===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let We=A.isCompressedTexture||A.image[0].isCompressedTexture,Ue=A.image[0]&&A.image[0].isDataTexture,ke=[];for(let U=0;U<6;U++)!We&&!Ue?ke[U]=_(A.image[U],!0,s.maxCubemapSize):ke[U]=Ue?A.image[U].image:A.image[U],ke[U]=Ae(A,ke[U]);let st=ke[0],et=r.convert(A.format,A.colorSpace),Xe=r.convert(A.type),dt=y(A.internalFormat,et,Xe,A.colorSpace),ee=A.isVideoTexture!==!0,Ie=ve.__version===void 0||pe===!0,I=we.dataReady,k=M(A,st);ze(i.TEXTURE_CUBE_MAP,A);let D;if(We){ee&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,k,dt,st.width,st.height);for(let U=0;U<6;U++){D=ke[U].mipmaps;for(let O=0;O<D.length;O++){let ne=D[O];A.format!==ni?et!==null?ee?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,O,0,0,ne.width,ne.height,et,ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,O,dt,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,O,0,0,ne.width,ne.height,et,Xe,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,O,dt,ne.width,ne.height,0,et,Xe,ne.data)}}}else{if(D=A.mipmaps,ee&&Ie){D.length>0&&k++;let U=he(ke[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,k,dt,U.width,U.height)}for(let U=0;U<6;U++)if(Ue){ee?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,ke[U].width,ke[U].height,et,Xe,ke[U].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,dt,ke[U].width,ke[U].height,0,et,Xe,ke[U].data);for(let O=0;O<D.length;O++){let ae=D[O].image[U].image;ee?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,O+1,0,0,ae.width,ae.height,et,Xe,ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,O+1,dt,ae.width,ae.height,0,et,Xe,ae.data)}}else{ee?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,et,Xe,ke[U]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,dt,et,Xe,ke[U]);for(let O=0;O<D.length;O++){let ne=D[O];ee?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,O+1,0,0,et,Xe,ne.image[U]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,O+1,dt,et,Xe,ne.image[U])}}}x(A)&&m(i.TEXTURE_CUBE_MAP),ve.__version=we.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Y(R,A,ie,pe,we,ve){let Je=r.convert(ie.format,ie.colorSpace),De=r.convert(ie.type),$e=y(ie.internalFormat,Je,De,ie.colorSpace),We=n.get(A),Ue=n.get(ie);if(Ue.__renderTarget=A,!We.__hasExternalTextures){let ke=Math.max(1,A.width>>ve),st=Math.max(1,A.height>>ve);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,ve,$e,ke,st,A.depth,0,Je,De,null):t.texImage2D(we,ve,$e,ke,st,0,Je,De,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,we,Ue.__webglTexture,0,oe(A)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,we,Ue.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(R,A,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer){let pe=A.depthTexture,we=pe&&pe.isDepthTexture?pe.type:null,ve=p(A.stencilBuffer,we),Je=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=oe(A);se(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,ve,A.width,A.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ve,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ve,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Je,i.RENDERBUFFER,R)}else{let pe=A.textures;for(let we=0;we<pe.length;we++){let ve=pe[we],Je=r.convert(ve.format,ve.colorSpace),De=r.convert(ve.type),$e=y(ve.internalFormat,Je,De,ve.colorSpace),We=oe(A);ie&&se(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,$e,A.width,A.height):se(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,$e,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,$e,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(A.depthTexture);pe.__renderTarget=A,(!pe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q(A.depthTexture,0);let we=pe.__webglTexture,ve=oe(A);if(A.depthTexture.format===Jr)se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(A.depthTexture.format===yo)se(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function Ce(R){let A=n.get(R),ie=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let pe=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pe){let we=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",we)};pe.addEventListener("dispose",we),A.__depthDisposeCallback=we}A.__boundDepthTexture=pe}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");let pe=R.texture.mipmaps;pe&&pe.length>0?ue(A.__webglFramebuffer[0],R):ue(A.__webglFramebuffer,R)}else if(ie){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=i.createRenderbuffer(),de(A.__webglDepthbuffer[pe],R,!1);else{let we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,ve)}}else{let pe=R.texture.mipmaps;if(pe&&pe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),de(A.__webglDepthbuffer,R,!1);else{let we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,ve)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(R,A,ie){let pe=n.get(R);A!==void 0&&Y(pe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Ce(R)}function C(R){let A=R.texture,ie=n.get(R),pe=n.get(A);R.addEventListener("dispose",T);let we=R.textures,ve=R.isWebGLCubeRenderTarget===!0,Je=we.length>1;if(Je||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=A.version,o.memory.textures++),ve){ie.__webglFramebuffer=[];for(let De=0;De<6;De++)if(A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer[De]=[];for(let $e=0;$e<A.mipmaps.length;$e++)ie.__webglFramebuffer[De][$e]=i.createFramebuffer()}else ie.__webglFramebuffer[De]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let De=0;De<A.mipmaps.length;De++)ie.__webglFramebuffer[De]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Je)for(let De=0,$e=we.length;De<$e;De++){let We=n.get(we[De]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&se(R)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let De=0;De<we.length;De++){let $e=we[De];ie.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[De]);let We=r.convert($e.format,$e.colorSpace),Ue=r.convert($e.type),ke=y($e.internalFormat,We,Ue,$e.colorSpace,R.isXRRenderTarget===!0),st=oe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ke,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ie.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),de(ie.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),ze(i.TEXTURE_CUBE_MAP,A);for(let De=0;De<6;De++)if(A.mipmaps&&A.mipmaps.length>0)for(let $e=0;$e<A.mipmaps.length;$e++)Y(ie.__webglFramebuffer[De][$e],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$e);else Y(ie.__webglFramebuffer[De],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);x(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let De=0,$e=we.length;De<$e;De++){let We=we[De],Ue=n.get(We),ke=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ke=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ke,Ue.__webglTexture),ze(ke,We),Y(ie.__webglFramebuffer,R,We,i.COLOR_ATTACHMENT0+De,ke,0),x(We)&&m(ke)}t.unbindTexture()}else{let De=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(De=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,pe.__webglTexture),ze(De,A),A.mipmaps&&A.mipmaps.length>0)for(let $e=0;$e<A.mipmaps.length;$e++)Y(ie.__webglFramebuffer[$e],R,A,i.COLOR_ATTACHMENT0,De,$e);else Y(ie.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,De,0);x(A)&&m(De),t.unbindTexture()}R.depthBuffer&&Ce(R)}function Z(R){let A=R.textures;for(let ie=0,pe=A.length;ie<pe;ie++){let we=A[ie];if(x(we)){let ve=b(R),Je=n.get(we).__webglTexture;t.bindTexture(ve,Je),m(ve),t.unbindTexture()}}}let te=[],j=[];function H(R){if(R.samples>0){if(se(R)===!1){let A=R.textures,ie=R.width,pe=R.height,we=i.COLOR_BUFFER_BIT,ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=n.get(R),De=A.length>1;if(De)for(let We=0;We<A.length;We++)t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer);let $e=R.texture.mipmaps;$e&&$e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let We=0;We<A.length;We++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),De){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Je.__webglColorRenderbuffer[We]);let Ue=n.get(A[We]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,ie,pe,0,0,ie,pe,we,i.NEAREST),c===!0&&(te.length=0,j.length=0,te.push(i.COLOR_ATTACHMENT0+We),R.depthBuffer&&R.resolveDepthBuffer===!1&&(te.push(ve),j.push(ve),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let We=0;We<A.length;We++){t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,Je.__webglColorRenderbuffer[We]);let Ue=n.get(A[We]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let A=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function oe(R){return Math.min(s.maxSamples,R.samples)}function se(R){let A=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function me(R){let A=o.render.frame;u.get(R)!==A&&(u.set(R,A),R.update())}function Ae(R,A){let ie=R.colorSpace,pe=R.format,we=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ie!==hr&&ie!==Ts&&(Ot.getTransfer(ie)===Gt?(pe!==ni||we!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),A}function he(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=B,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=fe,this.setTextureCube=G,this.rebindTextures=Oe,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=se}function d_(i,e){function t(n,s=Ts){let r,o=Ot.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===Zs)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===ni)return i.RGBA;if(n===Jr)return i.DEPTH_COMPONENT;if(n===yo)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===fu)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===yc||n===_c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===bc||n===Mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===bc)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===Oc||n===kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Hc||n===Vc||n===Gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends ys{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",x=new Nu,m={},b=t.getContextAttributes(),y=null,p=null,M=[],v=[],T=new Ge,E=null,S=new Cn;S.viewport=new Vt;let w=new Cn;w.viewport=new Vt;let N=[S,w],B=new Kl,X=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let V=M[F];return V===void 0&&(V=new no,M[F]=V),V.getTargetRaySpace()},this.getControllerGrip=function(F){let V=M[F];return V===void 0&&(V=new no,M[F]=V),V.getGripSpace()},this.getHand=function(F){let V=M[F];return V===void 0&&(V=new no,M[F]=V),V.getHandSpace()};function Q(F){let V=v.indexOf(F.inputSource);if(V===-1)return;let Y=M[V];Y!==void 0&&(Y.update(F.inputSource,F.frame,l||o),Y.dispatchEvent({type:F.type,data:F.inputSource}))}function W(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",fe);for(let F=0;F<M.length;F++){let V=v[F];V!==null&&(v[F]=null,M[F].disconnect(V))}X=null,J=null,x.reset();for(let F in m)delete m[F];e.setRenderTarget(y),d=null,f=null,h=null,s=null,p=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",fe),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,de=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=b.stencil?yo:Jr,de=b.stencil?xo:Zs);let Ce={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Ai(f.textureWidth,f.textureHeight,{format:ni,type:xi,depthTexture:new la(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Ai(d.framebufferWidth,d.framebufferHeight,{format:ni,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function fe(F){for(let V=0;V<F.removed.length;V++){let Y=F.removed[V],de=v.indexOf(Y);de>=0&&(v[de]=null,M[de].disconnect(Y))}for(let V=0;V<F.added.length;V++){let Y=F.added[V],de=v.indexOf(Y);if(de===-1){for(let Ce=0;Ce<M.length;Ce++)if(Ce>=v.length){v.push(Y),de=Ce;break}else if(v[Ce]===null){v[Ce]=Y,de=Ce;break}if(de===-1)break}let ue=M[de];ue&&ue.connect(Y)}}let G=new q,le=new q;function Te(F,V,Y){G.setFromMatrixPosition(V.matrixWorld),le.setFromMatrixPosition(Y.matrixWorld);let de=G.distanceTo(le),ue=V.projectionMatrix.elements,Ce=Y.projectionMatrix.elements,Oe=ue[14]/(ue[10]-1),C=ue[14]/(ue[10]+1),Z=(ue[9]+1)/ue[5],te=(ue[9]-1)/ue[5],j=(ue[8]-1)/ue[0],H=(Ce[8]+1)/Ce[0],oe=Oe*j,se=Oe*H,me=de/(-j+H),Ae=me*-j;if(V.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Ae),F.translateZ(me),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ue[10]===-1)F.projectionMatrix.copy(V.projectionMatrix),F.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let he=Oe+me,R=C+me,A=oe-Ae,ie=se+(de-Ae),pe=Z*C/R*he,we=te*C/R*he;F.projectionMatrix.makePerspective(A,ie,pe,we,he,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function Le(F,V){V===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(V.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let V=F.near,Y=F.far;x.texture!==null&&(x.depthNear>0&&(V=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),B.near=w.near=S.near=V,B.far=w.far=S.far=Y,(X!==B.near||J!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),X=B.near,J=B.far),B.layers.mask=F.layers.mask|6,S.layers.mask=B.layers.mask&3,w.layers.mask=B.layers.mask&5;let de=F.parent,ue=B.cameras;Le(B,de);for(let Ce=0;Ce<ue.length;Ce++)Le(ue[Ce],de);ue.length===2?Te(B,S,w):B.projectionMatrix.copy(S.projectionMatrix),ze(F,B,de)};function ze(F,V,Y){Y===null?F.matrix.copy(V.matrixWorld):(F.matrix.copy(Y.matrixWorld),F.matrix.invert(),F.matrix.multiply(V.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(V.projectionMatrix),F.projectionMatrixInverse.copy(V.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=$r*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(F){return m[F]};let He=null;function Se(F,V){if(u=V.getViewerPose(l||o),g=V,u!==null){let Y=u.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let de=!1;Y.length!==B.cameras.length&&(B.cameras.length=0,de=!0);for(let C=0;C<Y.length;C++){let Z=Y[C],te=null;if(d!==null)te=d.getViewport(Z);else{let H=h.getViewSubImage(f,Z);te=H.viewport,C===0&&(e.setRenderTargetTextures(p,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(p))}let j=N[C];j===void 0&&(j=new Cn,j.layers.enable(C),j.viewport=new Vt,N[C]=j),j.matrix.fromArray(Z.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Z.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(te.x,te.y,te.width,te.height),C===0&&(B.matrix.copy(j.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),de===!0&&B.cameras.push(j)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let C=h.getDepthInformation(Y[0]);C&&C.isValid&&C.texture&&x.init(C,s.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<Y.length;C++){let Z=Y[C].camera;if(Z){let te=m[Z];te||(te=new ca,m[Z]=te);let j=h.getCameraImage(Z);te.sourceTexture=j}}}}for(let Y=0;Y<M.length;Y++){let de=v[Y],ue=M[Y];de!==null&&ue!==void 0&&ue.update(de,V,l||o)}He&&He(F,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let Qe=new lp;Qe.setAnimationLoop(Se),this.setAnimationLoop=function(F){He=F},this.dispose=function(){}}},br=new fi,g_=new wt;function x_(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,yu(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,y,p){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),h(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,p)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,b,y):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Bn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Bn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=e.get(m),y=b.envMap,p=b.envMapRotation;y&&(x.envMap.value=y,br.copy(p),br.x*=-1,br.y*=-1,br.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),x.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(br)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,b,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=y*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function h(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,b){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let b=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let p=y.program;n.uniformBlockBinding(b,p)}function l(b,y){let p=s[b.id];p===void 0&&(g(b),p=u(b),s[b.id]=p,b.addEventListener("dispose",x));let M=y.program;n.updateUBOMapping(b,M);let v=e.render.frame;r[b.id]!==v&&(f(b),r[b.id]=v)}function u(b){let y=h();b.__bindingPointIndex=y;let p=i.createBuffer(),M=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,p),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,p),p}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],p=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,T=p.length;v<T;v++){let E=Array.isArray(p[v])?p[v]:[p[v]];for(let S=0,w=E.length;S<w;S++){let N=E[S];if(d(N,v,S,M)===!0){let B=N.__offset,X=Array.isArray(N.value)?N.value:[N.value],J=0;for(let Q=0;Q<X.length;Q++){let W=X[Q],fe=_(W);typeof W=="number"||typeof W=="boolean"?(N.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,B+J,N.__data)):W.isMatrix3?(N.__data[0]=W.elements[0],N.__data[1]=W.elements[1],N.__data[2]=W.elements[2],N.__data[3]=0,N.__data[4]=W.elements[3],N.__data[5]=W.elements[4],N.__data[6]=W.elements[5],N.__data[7]=0,N.__data[8]=W.elements[6],N.__data[9]=W.elements[7],N.__data[10]=W.elements[8],N.__data[11]=0):(W.toArray(N.__data,J),J+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,y,p,M){let v=b.value,T=y+"_"+p;if(M[T]===void 0)return typeof v=="number"||typeof v=="boolean"?M[T]=v:M[T]=v.clone(),!0;{let E=M[T];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[T]=v,!0}else if(E.equals(v)===!1)return E.copy(v),!0}return!1}function g(b){let y=b.uniforms,p=0,M=16;for(let T=0,E=y.length;T<E;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,N=S.length;w<N;w++){let B=S[w],X=Array.isArray(B.value)?B.value:[B.value];for(let J=0,Q=X.length;J<Q;J++){let W=X[J],fe=_(W),G=p%M,le=G%fe.boundary,Te=G+le;p+=le,Te!==0&&M-Te<fe.storage&&(p+=M-Te),B.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=p,p+=fe.storage}}}let v=p%M;return v>0&&(p+=M-v),b.__size=p,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function x(b){let y=b.target;y.removeEventListener("dispose",x);let p=o.indexOf(y.__bindingPointIndex);o.splice(p,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Yc=class{constructor(e={}){let{canvas:t=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),x=null,m=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,M=!1;this._outputColorSpace=bn;let v=0,T=0,E=null,S=-1,w=null,N=new Vt,B=new Vt,X=null,J=new ft(0),Q=0,W=t.width,fe=t.height,G=1,le=null,Te=null,Le=new Vt(0,0,W,fe),ze=new Vt(0,0,W,fe),He=!1,Se=new so,Qe=!1,F=!1,V=new wt,Y=new q,de=new Vt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Oe(){return E===null?G:1}let C=n;function Z(L,re){return t.getContext(L,re)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",I,!1),t.addEventListener("webglcontextrestored",k,!1),t.addEventListener("webglcontextcreationerror",D,!1),C===null){let re="webgl2";if(C=Z(re,L),C===null)throw Z(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let te,j,H,oe,se,me,Ae,he,R,A,ie,pe,we,ve,Je,De,$e,We,Ue,ke,st,et,Xe,dt;function ee(){te=new Fx(C),te.init(),et=new d_(C,te),j=new Cx(C,te,e,et),H=new u_(C,te),j.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),oe=new kx(C),se=new jy,me=new f_(C,te,H,se,j,et,oe),Ae=new Px(p),he=new Nx(p),R=new Xm(C),Xe=new Ax(C,R),A=new Bx(C,R,oe,Xe),ie=new Hx(C,A,R,oe),Ue=new zx(C,j,me),De=new Ix(se),pe=new Ky(p,Ae,he,te,j,Xe,De),we=new x_(p,se),ve=new e_,Je=new o_(te),We=new Ex(p,Ae,he,H,ie,d,c),$e=new c_(p,ie,j),dt=new y_(C,oe,j,H),ke=new Rx(C,te,oe),st=new Ox(C,te,oe),oe.programs=pe.programs,p.capabilities=j,p.extensions=te,p.properties=se,p.renderLists=ve,p.shadowMap=$e,p.state=H,p.info=oe}ee();let Ie=new Fu(p,C);this.xr=Ie,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let L=te.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=te.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(W,fe,!1))},this.getSize=function(L){return L.set(W,fe)},this.setSize=function(L,re,_e=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=L,fe=re,t.width=Math.floor(L*G),t.height=Math.floor(re*G),_e===!0&&(t.style.width=L+"px",t.style.height=re+"px"),this.setViewport(0,0,L,re)},this.getDrawingBufferSize=function(L){return L.set(W*G,fe*G).floor()},this.setDrawingBufferSize=function(L,re,_e){W=L,fe=re,G=_e,t.width=Math.floor(L*_e),t.height=Math.floor(re*_e),this.setViewport(0,0,L,re)},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(Le)},this.setViewport=function(L,re,_e,be){L.isVector4?Le.set(L.x,L.y,L.z,L.w):Le.set(L,re,_e,be),H.viewport(N.copy(Le).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(ze)},this.setScissor=function(L,re,_e,be){L.isVector4?ze.set(L.x,L.y,L.z,L.w):ze.set(L,re,_e,be),H.scissor(B.copy(ze).multiplyScalar(G).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(L){H.setScissorTest(He=L)},this.setOpaqueSort=function(L){le=L},this.setTransparentSort=function(L){Te=L},this.getClearColor=function(L){return L.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(L=!0,re=!0,_e=!0){let be=0;if(L){let ce=!1;if(E!==null){let Ne=E.texture.format;ce=Ne===mc||Ne===pc||Ne===dc}if(ce){let Ne=E.texture.type,qe=Ne===xi||Ne===Zs||Ne===go||Ne===xo||Ne===hc||Ne===uc,tt=We.getClearColor(),je=We.getClearAlpha(),pt=tt.r,_t=tt.g,ct=tt.b;qe?(g[0]=pt,g[1]=_t,g[2]=ct,g[3]=je,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=pt,_[1]=_t,_[2]=ct,_[3]=je,C.clearBufferiv(C.COLOR,0,_))}else be|=C.COLOR_BUFFER_BIT}re&&(be|=C.DEPTH_BUFFER_BIT),_e&&(be|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",I,!1),t.removeEventListener("webglcontextrestored",k,!1),t.removeEventListener("webglcontextcreationerror",D,!1),We.dispose(),ve.dispose(),Je.dispose(),se.dispose(),Ae.dispose(),he.dispose(),ie.dispose(),Xe.dispose(),dt.dispose(),pe.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",it),Ie.removeEventListener("sessionend",P),z.stop()};function I(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=oe.autoReset,re=$e.enabled,_e=$e.autoUpdate,be=$e.needsUpdate,ce=$e.type;ee(),oe.autoReset=L,$e.enabled=re,$e.autoUpdate=_e,$e.needsUpdate=be,$e.type=ce}function D(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function U(L){let re=L.target;re.removeEventListener("dispose",U),O(re)}function O(L){ne(L),se.remove(L)}function ne(L){let re=se.get(L).programs;re!==void 0&&(re.forEach(function(_e){pe.releaseProgram(_e)}),L.isShaderMaterial&&pe.releaseShaderCache(L))}this.renderBufferDirect=function(L,re,_e,be,ce,Ne){re===null&&(re=ue);let qe=ce.isMesh&&ce.matrixWorld.determinant()<0,tt=xt(L,re,_e,be,ce);H.setMaterial(be,qe);let je=_e.index,pt=1;if(be.wireframe===!0){if(je=A.getWireframeAttribute(_e),je===void 0)return;pt=2}let _t=_e.drawRange,ct=_e.attributes.position,At=_t.start*pt,Bt=(_t.start+_t.count)*pt;Ne!==null&&(At=Math.max(At,Ne.start*pt),Bt=Math.min(Bt,(Ne.start+Ne.count)*pt)),je!==null?(At=Math.max(At,0),Bt=Math.min(Bt,je.count)):ct!=null&&(At=Math.max(At,0),Bt=Math.min(Bt,ct.count));let en=Bt-At;if(en<0||en===1/0)return;Xe.setup(ce,be,tt,_e,je);let Yt,kt=ke;if(je!==null&&(Yt=R.get(je),kt=st,kt.setIndex(Yt)),ce.isMesh)be.wireframe===!0?(H.setLineWidth(be.wireframeLinewidth*Oe()),kt.setMode(C.LINES)):kt.setMode(C.TRIANGLES);else if(ce.isLine){let ut=be.linewidth;ut===void 0&&(ut=1),H.setLineWidth(ut*Oe()),ce.isLineSegments?kt.setMode(C.LINES):ce.isLineLoop?kt.setMode(C.LINE_LOOP):kt.setMode(C.LINE_STRIP)}else ce.isPoints?kt.setMode(C.POINTS):ce.isSprite&&kt.setMode(C.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))kt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let ut=ce._multiDrawStarts,Jt=ce._multiDrawCounts,Lt=ce._multiDrawCount,tn=je?R.get(je).bytesPerElement:1,Ln=se.get(be).currentProgram.getUniforms();for(let jn=0;jn<Lt;jn++)Ln.setValue(C,"_gl_DrawID",jn),kt.render(ut[jn]/tn,Jt[jn])}else if(ce.isInstancedMesh)kt.renderInstances(At,en,ce.count);else if(_e.isInstancedBufferGeometry){let ut=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Jt=Math.min(_e.instanceCount,ut);kt.renderInstances(At,en,Jt)}else kt.render(At,en)};function ae(L,re,_e){L.transparent===!0&&L.side===on&&L.forceSinglePass===!1?(L.side=Bn,L.needsUpdate=!0,at(L,re,_e),L.side=xs,L.needsUpdate=!0,at(L,re,_e),L.side=on):at(L,re,_e)}this.compile=function(L,re,_e=null){_e===null&&(_e=L),m=Je.get(_e),m.init(re),y.push(m),_e.traverseVisible(function(ce){ce.isLight&&ce.layers.test(re.layers)&&(m.pushLight(ce),ce.castShadow&&m.pushShadow(ce))}),L!==_e&&L.traverseVisible(function(ce){ce.isLight&&ce.layers.test(re.layers)&&(m.pushLight(ce),ce.castShadow&&m.pushShadow(ce))}),m.setupLights();let be=new Set;return L.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Ne=ce.material;if(Ne)if(Array.isArray(Ne))for(let qe=0;qe<Ne.length;qe++){let tt=Ne[qe];ae(tt,_e,ce),be.add(tt)}else ae(Ne,_e,ce),be.add(Ne)}),m=y.pop(),be},this.compileAsync=function(L,re,_e=null){let be=this.compile(L,re,_e);return new Promise(ce=>{function Ne(){if(be.forEach(function(qe){se.get(qe).currentProgram.isReady()&&be.delete(qe)}),be.size===0){ce(L);return}setTimeout(Ne,10)}te.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Me=null;function Be(L){Me&&Me(L)}function it(){z.stop()}function P(){z.start()}let z=new lp;z.setAnimationLoop(Be),typeof self<"u"&&z.setContext(self),this.setAnimationLoop=function(L){Me=L,Ie.setAnimationLoop(L),L===null?z.stop():z.start()},Ie.addEventListener("sessionstart",it),Ie.addEventListener("sessionend",P),this.render=function(L,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(re),re=Ie.getCamera()),L.isScene===!0&&L.onBeforeRender(p,L,re,E),m=Je.get(L,y.length),m.init(re),y.push(m),V.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Se.setFromProjectionMatrix(V,Bi,re.reversedDepth),F=this.localClippingEnabled,Qe=De.init(this.clippingPlanes,F),x=ve.get(L,b.length),x.init(),b.push(x),Ie.enabled===!0&&Ie.isPresenting===!0){let Ne=p.xr.getDepthSensingMesh();Ne!==null&&$(Ne,re,-1/0,p.sortObjects)}$(L,re,0,p.sortObjects),x.finish(),p.sortObjects===!0&&x.sort(le,Te),Ce=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Ce&&We.addToRenderList(x,L),this.info.render.frame++,Qe===!0&&De.beginShadows();let _e=m.state.shadowsArray;$e.render(_e,L,re),Qe===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=x.opaque,ce=x.transmissive;if(m.setupLights(),re.isArrayCamera){let Ne=re.cameras;if(ce.length>0)for(let qe=0,tt=Ne.length;qe<tt;qe++){let je=Ne[qe];ye(be,ce,L,je)}Ce&&We.render(L);for(let qe=0,tt=Ne.length;qe<tt;qe++){let je=Ne[qe];ge(x,L,je,je.viewport)}}else ce.length>0&&ye(be,ce,L,re),Ce&&We.render(L),ge(x,L,re);E!==null&&T===0&&(me.updateMultisampleRenderTarget(E),me.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(p,L,re),Xe.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],Qe===!0&&De.setGlobalState(p.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function $(L,re,_e,be){if(L.visible===!1)return;if(L.layers.test(re.layers)){if(L.isGroup)_e=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(re);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Se.intersectsSprite(L)){be&&de.setFromMatrixPosition(L.matrixWorld).applyMatrix4(V);let qe=ie.update(L),tt=L.material;tt.visible&&x.push(L,qe,tt,_e,de.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Se.intersectsObject(L))){let qe=ie.update(L),tt=L.material;if(be&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),de.copy(L.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),de.copy(qe.boundingSphere.center)),de.applyMatrix4(L.matrixWorld).applyMatrix4(V)),Array.isArray(tt)){let je=qe.groups;for(let pt=0,_t=je.length;pt<_t;pt++){let ct=je[pt],At=tt[ct.materialIndex];At&&At.visible&&x.push(L,qe,At,_e,de.z,ct)}}else tt.visible&&x.push(L,qe,tt,_e,de.z,null)}}let Ne=L.children;for(let qe=0,tt=Ne.length;qe<tt;qe++)$(Ne[qe],re,_e,be)}function ge(L,re,_e,be){let ce=L.opaque,Ne=L.transmissive,qe=L.transparent;m.setupLightsView(_e),Qe===!0&&De.setGlobalState(p.clippingPlanes,_e),be&&H.viewport(N.copy(be)),ce.length>0&&Ee(ce,re,_e),Ne.length>0&&Ee(Ne,re,_e),qe.length>0&&Ee(qe,re,_e),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function ye(L,re,_e,be){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[be.id]===void 0&&(m.state.transmissionRenderTarget[be.id]=new Ai(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ki:xi,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let Ne=m.state.transmissionRenderTarget[be.id],qe=be.viewport||N;Ne.setSize(qe.z*p.transmissionResolutionScale,qe.w*p.transmissionResolutionScale);let tt=p.getRenderTarget(),je=p.getActiveCubeFace(),pt=p.getActiveMipmapLevel();p.setRenderTarget(Ne),p.getClearColor(J),Q=p.getClearAlpha(),Q<1&&p.setClearColor(16777215,.5),p.clear(),Ce&&We.render(_e);let _t=p.toneMapping;p.toneMapping=ws;let ct=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),m.setupLightsView(be),Qe===!0&&De.setGlobalState(p.clippingPlanes,be),Ee(L,_e,be),me.updateMultisampleRenderTarget(Ne),me.updateRenderTargetMipmap(Ne),te.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Bt=0,en=re.length;Bt<en;Bt++){let Yt=re[Bt],kt=Yt.object,ut=Yt.geometry,Jt=Yt.material,Lt=Yt.group;if(Jt.side===on&&kt.layers.test(be.layers)){let tn=Jt.side;Jt.side=Bn,Jt.needsUpdate=!0,Ve(kt,_e,be,ut,Jt,Lt),Jt.side=tn,Jt.needsUpdate=!0,At=!0}}At===!0&&(me.updateMultisampleRenderTarget(Ne),me.updateRenderTargetMipmap(Ne))}p.setRenderTarget(tt,je,pt),p.setClearColor(J,Q),ct!==void 0&&(be.viewport=ct),p.toneMapping=_t}function Ee(L,re,_e){let be=re.isScene===!0?re.overrideMaterial:null;for(let ce=0,Ne=L.length;ce<Ne;ce++){let qe=L[ce],tt=qe.object,je=qe.geometry,pt=qe.group,_t=qe.material;_t.allowOverride===!0&&be!==null&&(_t=be),tt.layers.test(_e.layers)&&Ve(tt,re,_e,je,_t,pt)}}function Ve(L,re,_e,be,ce,Ne){L.onBeforeRender(p,re,_e,be,ce,Ne),L.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ce.onBeforeRender(p,re,_e,be,L,Ne),ce.transparent===!0&&ce.side===on&&ce.forceSinglePass===!1?(ce.side=Bn,ce.needsUpdate=!0,p.renderBufferDirect(_e,re,be,ce,L,Ne),ce.side=xs,ce.needsUpdate=!0,p.renderBufferDirect(_e,re,be,ce,L,Ne),ce.side=on):p.renderBufferDirect(_e,re,be,ce,L,Ne),L.onAfterRender(p,re,_e,be,ce,Ne)}function at(L,re,_e){re.isScene!==!0&&(re=ue);let be=se.get(L),ce=m.state.lights,Ne=m.state.shadowsArray,qe=ce.state.version,tt=pe.getParameters(L,ce.state,Ne,re,_e),je=pe.getProgramCacheKey(tt),pt=be.programs;be.environment=L.isMeshStandardMaterial?re.environment:null,be.fog=re.fog,be.envMap=(L.isMeshStandardMaterial?he:Ae).get(L.envMap||be.environment),be.envMapRotation=be.environment!==null&&L.envMap===null?re.environmentRotation:L.envMapRotation,pt===void 0&&(L.addEventListener("dispose",U),pt=new Map,be.programs=pt);let _t=pt.get(je);if(_t!==void 0){if(be.currentProgram===_t&&be.lightsStateVersion===qe)return ot(L,tt),_t}else tt.uniforms=pe.getUniforms(L),L.onBeforeCompile(tt,p),_t=pe.acquireProgram(tt,je),pt.set(je,_t),be.uniforms=tt.uniforms;let ct=be.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ct.clippingPlanes=De.uniform),ot(L,tt),be.needsLights=qt(L),be.lightsStateVersion=qe,be.needsLights&&(ct.ambientLightColor.value=ce.state.ambient,ct.lightProbe.value=ce.state.probe,ct.directionalLights.value=ce.state.directional,ct.directionalLightShadows.value=ce.state.directionalShadow,ct.spotLights.value=ce.state.spot,ct.spotLightShadows.value=ce.state.spotShadow,ct.rectAreaLights.value=ce.state.rectArea,ct.ltc_1.value=ce.state.rectAreaLTC1,ct.ltc_2.value=ce.state.rectAreaLTC2,ct.pointLights.value=ce.state.point,ct.pointLightShadows.value=ce.state.pointShadow,ct.hemisphereLights.value=ce.state.hemi,ct.directionalShadowMap.value=ce.state.directionalShadowMap,ct.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,ct.spotShadowMap.value=ce.state.spotShadowMap,ct.spotLightMatrix.value=ce.state.spotLightMatrix,ct.spotLightMap.value=ce.state.spotLightMap,ct.pointShadowMap.value=ce.state.pointShadowMap,ct.pointShadowMatrix.value=ce.state.pointShadowMatrix),be.currentProgram=_t,be.uniformsList=null,_t}function yt(L){if(L.uniformsList===null){let re=L.currentProgram.getUniforms();L.uniformsList=bo.seqWithValue(re.seq,L.uniforms)}return L.uniformsList}function ot(L,re){let _e=se.get(L);_e.outputColorSpace=re.outputColorSpace,_e.batching=re.batching,_e.batchingColor=re.batchingColor,_e.instancing=re.instancing,_e.instancingColor=re.instancingColor,_e.instancingMorph=re.instancingMorph,_e.skinning=re.skinning,_e.morphTargets=re.morphTargets,_e.morphNormals=re.morphNormals,_e.morphColors=re.morphColors,_e.morphTargetsCount=re.morphTargetsCount,_e.numClippingPlanes=re.numClippingPlanes,_e.numIntersection=re.numClipIntersection,_e.vertexAlphas=re.vertexAlphas,_e.vertexTangents=re.vertexTangents,_e.toneMapping=re.toneMapping}function xt(L,re,_e,be,ce){re.isScene!==!0&&(re=ue),me.resetTextureUnits();let Ne=re.fog,qe=be.isMeshStandardMaterial?re.environment:null,tt=E===null?p.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:hr,je=(be.isMeshStandardMaterial?he:Ae).get(be.envMap||qe),pt=be.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,_t=!!_e.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),ct=!!_e.morphAttributes.position,At=!!_e.morphAttributes.normal,Bt=!!_e.morphAttributes.color,en=ws;be.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(en=p.toneMapping);let Yt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,kt=Yt!==void 0?Yt.length:0,ut=se.get(be),Jt=m.state.lights;if(Qe===!0&&(F===!0||L!==w)){let _n=L===w&&be.id===S;De.setState(be,L,_n)}let Lt=!1;be.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Jt.state.version||ut.outputColorSpace!==tt||ce.isBatchedMesh&&ut.batching===!1||!ce.isBatchedMesh&&ut.batching===!0||ce.isBatchedMesh&&ut.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&ut.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&ut.instancing===!1||!ce.isInstancedMesh&&ut.instancing===!0||ce.isSkinnedMesh&&ut.skinning===!1||!ce.isSkinnedMesh&&ut.skinning===!0||ce.isInstancedMesh&&ut.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&ut.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&ut.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&ut.instancingMorph===!1&&ce.morphTexture!==null||ut.envMap!==je||be.fog===!0&&ut.fog!==Ne||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==De.numPlanes||ut.numIntersection!==De.numIntersection)||ut.vertexAlphas!==pt||ut.vertexTangents!==_t||ut.morphTargets!==ct||ut.morphNormals!==At||ut.morphColors!==Bt||ut.toneMapping!==en||ut.morphTargetsCount!==kt)&&(Lt=!0):(Lt=!0,ut.__version=be.version);let tn=ut.currentProgram;Lt===!0&&(tn=at(be,re,ce));let Ln=!1,jn=!1,cs=!1,nn=tn.getUniforms(),xn=ut.uniforms;if(H.useProgram(tn.program)&&(Ln=!0,jn=!0,cs=!0),be.id!==S&&(S=be.id,jn=!0),Ln||w!==L){H.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),nn.setValue(C,"projectionMatrix",L.projectionMatrix),nn.setValue(C,"viewMatrix",L.matrixWorldInverse);let Rn=nn.map.cameraPosition;Rn!==void 0&&Rn.setValue(C,Y.setFromMatrixPosition(L.matrixWorld)),j.logarithmicDepthBuffer&&nn.setValue(C,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&nn.setValue(C,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,jn=!0,cs=!0)}if(ce.isSkinnedMesh){nn.setOptional(C,ce,"bindMatrix"),nn.setOptional(C,ce,"bindMatrixInverse");let _n=ce.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),nn.setValue(C,"boneTexture",_n.boneTexture,me))}ce.isBatchedMesh&&(nn.setOptional(C,ce,"batchingTexture"),nn.setValue(C,"batchingTexture",ce._matricesTexture,me),nn.setOptional(C,ce,"batchingIdTexture"),nn.setValue(C,"batchingIdTexture",ce._indirectTexture,me),nn.setOptional(C,ce,"batchingColorTexture"),ce._colorsTexture!==null&&nn.setValue(C,"batchingColorTexture",ce._colorsTexture,me));let yn=_e.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Ue.update(ce,_e,tn),(jn||ut.receiveShadow!==ce.receiveShadow)&&(ut.receiveShadow=ce.receiveShadow,nn.setValue(C,"receiveShadow",ce.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(xn.envMap.value=je,xn.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&re.environment!==null&&(xn.envMapIntensity.value=re.environmentIntensity),jn&&(nn.setValue(C,"toneMappingExposure",p.toneMappingExposure),ut.needsLights&&Dt(xn,cs),Ne&&be.fog===!0&&we.refreshFogUniforms(xn,Ne),we.refreshMaterialUniforms(xn,be,G,fe,m.state.transmissionRenderTarget[L.id]),bo.upload(C,yt(ut),xn,me)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(bo.upload(C,yt(ut),xn,me),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&nn.setValue(C,"center",ce.center),nn.setValue(C,"modelViewMatrix",ce.modelViewMatrix),nn.setValue(C,"normalMatrix",ce.normalMatrix),nn.setValue(C,"modelMatrix",ce.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let _n=be.uniformsGroups;for(let Rn=0,Pr=_n.length;Rn<Pr;Rn++){let Xi=_n[Rn];dt.update(Xi,tn),dt.bind(Xi,tn)}}return tn}function Dt(L,re){L.ambientLightColor.needsUpdate=re,L.lightProbe.needsUpdate=re,L.directionalLights.needsUpdate=re,L.directionalLightShadows.needsUpdate=re,L.pointLights.needsUpdate=re,L.pointLightShadows.needsUpdate=re,L.spotLights.needsUpdate=re,L.spotLightShadows.needsUpdate=re,L.rectAreaLights.needsUpdate=re,L.hemisphereLights.needsUpdate=re}function qt(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,re,_e){let be=se.get(L);be.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,be.__autoAllocateDepthBuffer===!1&&(be.__useRenderToTexture=!1),se.get(L.texture).__webglTexture=re,se.get(L.depthTexture).__webglTexture=be.__autoAllocateDepthBuffer?void 0:_e,be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,re){let _e=se.get(L);_e.__webglFramebuffer=re,_e.__useDefaultFramebuffer=re===void 0};let Sn=C.createFramebuffer();this.setRenderTarget=function(L,re=0,_e=0){E=L,v=re,T=_e;let be=!0,ce=null,Ne=!1,qe=!1;if(L){let je=se.get(L);if(je.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(C.FRAMEBUFFER,null),be=!1;else if(je.__webglFramebuffer===void 0)me.setupRenderTarget(L);else if(je.__hasExternalTextures)me.rebindTextures(L,se.get(L.texture).__webglTexture,se.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ct=L.depthTexture;if(je.__boundDepthTexture!==ct){if(ct!==null&&se.has(ct)&&(L.width!==ct.image.width||L.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(L)}}let pt=L.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(qe=!0);let _t=se.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(_t[re])?ce=_t[re][_e]:ce=_t[re],Ne=!0):L.samples>0&&me.useMultisampledRTT(L)===!1?ce=se.get(L).__webglMultisampledFramebuffer:Array.isArray(_t)?ce=_t[_e]:ce=_t,N.copy(L.viewport),B.copy(L.scissor),X=L.scissorTest}else N.copy(Le).multiplyScalar(G).floor(),B.copy(ze).multiplyScalar(G).floor(),X=He;if(_e!==0&&(ce=Sn),H.bindFramebuffer(C.FRAMEBUFFER,ce)&&be&&H.drawBuffers(L,ce),H.viewport(N),H.scissor(B),H.setScissorTest(X),Ne){let je=se.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+re,je.__webglTexture,_e)}else if(qe){let je=re;for(let pt=0;pt<L.textures.length;pt++){let _t=se.get(L.textures[pt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+pt,_t.__webglTexture,_e,je)}}else if(L!==null&&_e!==0){let je=se.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,je.__webglTexture,_e)}S=-1},this.readRenderTargetPixels=function(L,re,_e,be,ce,Ne,qe,tt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=se.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qe!==void 0&&(je=je[qe]),je){H.bindFramebuffer(C.FRAMEBUFFER,je);try{let pt=L.textures[tt],_t=pt.format,ct=pt.type;if(!j.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=L.width-be&&_e>=0&&_e<=L.height-ce&&(L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+tt),C.readPixels(re,_e,be,ce,et.convert(_t),et.convert(ct),Ne))}finally{let pt=E!==null?se.get(E).__webglFramebuffer:null;H.bindFramebuffer(C.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(L,re,_e,be,ce,Ne,qe,tt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=se.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qe!==void 0&&(je=je[qe]),je)if(re>=0&&re<=L.width-be&&_e>=0&&_e<=L.height-ce){H.bindFramebuffer(C.FRAMEBUFFER,je);let pt=L.textures[tt],_t=pt.format,ct=pt.type;if(!j.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,At),C.bufferData(C.PIXEL_PACK_BUFFER,Ne.byteLength,C.STREAM_READ),L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+tt),C.readPixels(re,_e,be,ce,et.convert(_t),et.convert(ct),0);let Bt=E!==null?se.get(E).__webglFramebuffer:null;H.bindFramebuffer(C.FRAMEBUFFER,Bt);let en=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Pd(C,en,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,At),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ne),C.deleteBuffer(At),C.deleteSync(en),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,re=null,_e=0){let be=Math.pow(2,-_e),ce=Math.floor(L.image.width*be),Ne=Math.floor(L.image.height*be),qe=re!==null?re.x:0,tt=re!==null?re.y:0;me.setTexture2D(L,0),C.copyTexSubImage2D(C.TEXTURE_2D,_e,0,0,qe,tt,ce,Ne),H.unbindTexture()};let zn=C.createFramebuffer(),li=C.createFramebuffer();this.copyTextureToTexture=function(L,re,_e=null,be=null,ce=0,Ne=null){Ne===null&&(ce!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=ce,ce=0):Ne=0);let qe,tt,je,pt,_t,ct,At,Bt,en,Yt=L.isCompressedTexture?L.mipmaps[Ne]:L.image;if(_e!==null)qe=_e.max.x-_e.min.x,tt=_e.max.y-_e.min.y,je=_e.isBox3?_e.max.z-_e.min.z:1,pt=_e.min.x,_t=_e.min.y,ct=_e.isBox3?_e.min.z:0;else{let yn=Math.pow(2,-ce);qe=Math.floor(Yt.width*yn),tt=Math.floor(Yt.height*yn),L.isDataArrayTexture?je=Yt.depth:L.isData3DTexture?je=Math.floor(Yt.depth*yn):je=1,pt=0,_t=0,ct=0}be!==null?(At=be.x,Bt=be.y,en=be.z):(At=0,Bt=0,en=0);let kt=et.convert(re.format),ut=et.convert(re.type),Jt;re.isData3DTexture?(me.setTexture3D(re,0),Jt=C.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(me.setTexture2DArray(re,0),Jt=C.TEXTURE_2D_ARRAY):(me.setTexture2D(re,0),Jt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,re.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,re.unpackAlignment);let Lt=C.getParameter(C.UNPACK_ROW_LENGTH),tn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ln=C.getParameter(C.UNPACK_SKIP_PIXELS),jn=C.getParameter(C.UNPACK_SKIP_ROWS),cs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Yt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Yt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,pt),C.pixelStorei(C.UNPACK_SKIP_ROWS,_t),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ct);let nn=L.isDataArrayTexture||L.isData3DTexture,xn=re.isDataArrayTexture||re.isData3DTexture;if(L.isDepthTexture){let yn=se.get(L),_n=se.get(re),Rn=se.get(yn.__renderTarget),Pr=se.get(_n.__renderTarget);H.bindFramebuffer(C.READ_FRAMEBUFFER,Rn.__webglFramebuffer),H.bindFramebuffer(C.DRAW_FRAMEBUFFER,Pr.__webglFramebuffer);for(let Xi=0;Xi<je;Xi++)nn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,se.get(L).__webglTexture,ce,ct+Xi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,se.get(re).__webglTexture,Ne,en+Xi)),C.blitFramebuffer(pt,_t,qe,tt,At,Bt,qe,tt,C.DEPTH_BUFFER_BIT,C.NEAREST);H.bindFramebuffer(C.READ_FRAMEBUFFER,null),H.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(ce!==0||L.isRenderTargetTexture||se.has(L)){let yn=se.get(L),_n=se.get(re);H.bindFramebuffer(C.READ_FRAMEBUFFER,zn),H.bindFramebuffer(C.DRAW_FRAMEBUFFER,li);for(let Rn=0;Rn<je;Rn++)nn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yn.__webglTexture,ce,ct+Rn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yn.__webglTexture,ce),xn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_n.__webglTexture,Ne,en+Rn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_n.__webglTexture,Ne),ce!==0?C.blitFramebuffer(pt,_t,qe,tt,At,Bt,qe,tt,C.COLOR_BUFFER_BIT,C.NEAREST):xn?C.copyTexSubImage3D(Jt,Ne,At,Bt,en+Rn,pt,_t,qe,tt):C.copyTexSubImage2D(Jt,Ne,At,Bt,pt,_t,qe,tt);H.bindFramebuffer(C.READ_FRAMEBUFFER,null),H.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else xn?L.isDataTexture||L.isData3DTexture?C.texSubImage3D(Jt,Ne,At,Bt,en,qe,tt,je,kt,ut,Yt.data):re.isCompressedArrayTexture?C.compressedTexSubImage3D(Jt,Ne,At,Bt,en,qe,tt,je,kt,Yt.data):C.texSubImage3D(Jt,Ne,At,Bt,en,qe,tt,je,kt,ut,Yt):L.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ne,At,Bt,qe,tt,kt,ut,Yt.data):L.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ne,At,Bt,Yt.width,Yt.height,kt,Yt.data):C.texSubImage2D(C.TEXTURE_2D,Ne,At,Bt,qe,tt,kt,ut,Yt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ln),C.pixelStorei(C.UNPACK_SKIP_ROWS,jn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,cs),Ne===0&&re.generateMipmaps&&C.generateMipmap(Jt),H.unbindTexture()},this.initRenderTarget=function(L){se.get(L).__webglFramebuffer===void 0&&me.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?me.setTextureCube(L,0):L.isData3DTexture?me.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?me.setTexture2DArray(L,0):me.setTexture2D(L,0),H.unbindTexture()},this.resetState=function(){v=0,T=0,E=null,H.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};function es(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new It,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=dp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let g=dp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function dp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var{sin:Hi,cos:wo,PI:$s,abs:zu,hypot:Jc}=Math,wr=(...i)=>new q(...i),$c=ji.clamp,La=-.69,Hu=.343,Ou=wr(1,La,17.18),To=Object.freeze({x:.65,z:12.35}),Js=16760145,Da=15049305,ts=8931368,zi=16774093,Ua=1456215,ku=15488572,mp=622209;function pp(i,e){return i=$c(i,.9,13.7),{x:i,z:$c(e,17.1,27.8-.61*i)}}function Vu(i,e){let t=[];function n(l,u,h=0,f=0,d=0,g=0,_=0,x=0){l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv"),l.rotateX(g),l.rotateY(_),l.rotateZ(x),l.translate(h,f,d);let m=l.attributes.normal,b=new ft(u),y=new Float32Array(m.count*3);for(let p=0;p<m.count;p++){let M=.88+.14*m.getY(p);y[p*3]=b.r*M,y[p*3+1]=b.g*M,y[p*3+2]=b.b*M}l.setAttribute("color",new Wt(y,3)),t.push(l)}let s=(l,u,h,f,d,g,_,...x)=>n(new cn(d,g,_),l,u,h,f,...x),r=(l,u,h,f,d,g,..._)=>n(new zt(d,d,g,12),l,u,h,f,..._),o=(l,u,h,f,d,g,..._)=>n(new Mn(d,g,6,24),l,u,h,f,..._);function a(l,u,h){n(new dr(new Ws(u),Math.max(8,u.length*2),h,6,!1),l)}function c(){let l=new mt(es(t),e);return l.receiveShadow=!0,i.add(l),l}return{box:s,pin:r,ring:o,rope:a,add:n,end:c}}function __(i,e){let t=new Ct;t.position.set(To.x,0,13);let{box:n,pin:s,ring:r,rope:o,end:a}=Vu(t,i);for(let l=0;l<10;l++){let u=l*.215-.32;n([11695690,13272923,12879700,11430723][l%4],0,-.069,u,2.12,.158,.205);for(let h of[-1,1])s(Ua,.846*h,.015,u,.021,.011),n(ts,.57*h,.011,u+.038,.24+.13*Hi(l*3+h),.003,.006)}for(let l of[-.94,.94]){for(let u of[-.29,.65,1.61]){s(ts,l,-.28,u,.12,1.64);for(let h of[.29,.36,.43,.54])s(h===.54?Js:zi,l,h,u,.13,.058)}for(let u=0;u<2;u++)o(zi,[wr(l,.42,-.29+u*.95),wr(l,.26,.19+u*.95),wr(l,.42,.66+u*.95)],.029)}s(ts,.94,1.19,-.29,.048,1.44),s(mp,.94,1.31,-.29,.35,.1,$s/2),r(Js,.94,1.31,-.352,.31,.025),n(zi,.94,1.23,-.357,.387,.072,.023),n(zi,.94,1.39,-.357,.035,.252,.023);for(let l=0;l<6;l++)n(zi,.857,1.3+.036*l,-.357,.128-l*.018,.036,.02);for(let l of[1.8,2.07])s(Ua,.94,l,-.29,.168,.075);let c=new mt(new zt(.125,.125,.255,10),e);return c.position.set(.94,1.935,-.29),t.add(c),s(Js,.94,2.143,-.29,.052,.103),a().castShadow=!0,t.userData.action="boat",t}function v_(i,e){let t=new Ct,n=new Ct,{box:s,pin:r,ring:o,rope:a,add:c,end:l}=Vu(t,i),u=(g,_,x,m)=>{let b=.925-.241*(1-g)**3-.894*g**5;return wr(_*b*x,m+.12*g**5+.056*(1-g)**4,(g*3.62-1.71)*x)},h=[[-.36,.68,Ua],[.04,.875,mp],[.114,.912,zi],[.18,.934,1077113],[.45,1,943504],[.494,1.005,zi],[.59,1.03,ts],[.623,1.036,Da]];for(let g=1;g<h.length;g++){let M=function(T,E,S,w){for(let N of[T,E,S,T,S,w])p.push(N.x,N.y,N.z)},[_,x,m]=h[g],[b,y]=h[g-1],p=[];for(let T of[-1,1]){for(let S=0;S<20;S++){let w=S/20,N=(S+1)/20;M(u(w,T,y,b),u(w,T,x,_),u(N,T,x,_),u(N,T,y,b))}let E=T===1?1:0;M(u(E,-1,y,b),u(E,-1,x,_),u(E,1,x,_),u(E,1,y,b))}let v=new It;v.setAttribute("position",new ht(p,3)),v.computeVertexNormals(),c(v,m)}function f(g,_,x){let m=[];for(let[y,p]of[[g,-1],[_,-1],[_,1],[g,-1],[_,1],[g,1]]){let M=Hu-.12*y**5-.056*(1-y)**4,v=u(y,p,.934+.066*(M-.18)/.27,M);m.push(v.x,v.y,v.z)}let b=new It;b.setAttribute("position",new ht(m,3)),b.computeVertexNormals(),c(b,x)}for(let g=0;g<25;g++)f(g/25,(g+.96)/25,[Da,15248744,13403466,14259543][g%4]),f((g+.96)/25,(g+1)/25,ts);for(let g of[-1,1]){let _=Array.from({length:21},(x,m)=>u(m/20,g,1.035,.612));a(zi,_,.045);for(let x of[-.84,.1,.88]){let m=u((x+1.71)/3.62,g,1.014,0).x;r(Js,m,.698,x,.033,.17),r(ts,m,.785,x,.048,.038),r(Js,m,.394,x,.068,.052,0,0,$s/2)}s(Da,g*.627,.461,-1.21,.11,.312,.22)}s(ts,0,.574,-1.205,1.414,.104,.416),s(zi,0,.642,-1.205,1.336,.057,.367),s(ku,0,.69,-1.2,1.218,.07,.327),s(ts,.23,.699,.19,.239,.74,.258),s(Ua,.23,1.08,.17,.403,.18,.311),s(Da,.23,1.2,.17,.439,.078,.313),r(Js,.23,1.282,.17,.078,.11),n.position.set(.23,1.177,-.025);let d=Vu(n,i);d.ring(ts,0,0,0,.194,.025),d.pin(Js,0,0,0,.06,.108,$s/2);for(let g=0;g<4;g++)d.pin(Da,0,0,0,.014,.501,0,0,g*$s/4);d.end(),t.add(n),o(ku,0,.408,-1.759,.183,.057);for(let g=0;g<4;g++)c(new Mn(.183,.059,6,5,.41),zi,0,.408,-1.759,0,0,g*$s/2-.205);for(let g of[-1,1]){r(Ua,.591*g,.688,-1.62,.073,.137);let _=new mt(new rn(.069,8,6),e);_.position.set(.591*g,.783,-1.62),t.add(_)}r(ts,-.694,1.012,-1.43,.019,.847),r(Js,-.694,1.448,-1.43,.044,.064);for(let g=0;g<8;g++)s(g===2?zi:ku,-.694-g*.043,1.26+.018*Hi(g),-1.433+.035*Hi(g*.7),.048,.245-g*.029,.027);return l(),t.userData.action="boat",{craft:t,helm:n}}function b_(){let i=new Yi(new rn(1,6,4),new ln({color:11595770,transparent:!0,opacity:.69,depthWrite:!1}),72);i.frustumCulled=!1,i.raycast=()=>{},i.visible=!1;let e=new wt;return{foam:i,update(t,n){if(i.visible=zu(n)>.14,!!i.visible){for(let s=0;s<i.count;s++){let r=(s*.61803+t*1.08)%1,o=(1-r)*Math.min(.084,zu(n)*.033),a=(s%2?1:-1)*(.87+.44*r+.085*Hi(s*43));e.makeScale(o,.036*(1-r),o*1.84),e.setPosition(a,.012+Hi(r*$s)*.058,Math.sign(n)*(.66-r*3.66+.231*Hi(s*12))),i.setMatrixAt(s,e)}i.instanceMatrix.needsUpdate=!0}}}}function gp(i){let e=new Ut({vertexColors:!0,roughness:.52,side:on}),t=new Ut({color:16767376,emissive:16756295,emissiveIntensity:2.48}),n=__(e,t),{craft:s,helm:r}=v_(e,t),{foam:o,update:a}=b_();i.add(n,s,o);let c=null,l=null,u=.46,h=0,f=null,d=!1,g=s.position.copy(Ou);s.rotation.order="YXZ",s.rotation.y=u;let _=wr(.23,Hu,-.329),x=wr(-.432,Hu,.213);function m(p){let M=d?0:Hi(1.88*p)*.035+wo(p*2.42)*.012;g.y=La+M,s.rotation.set(d?0:.015*Hi(1.61*p)-.009*h,u,d?0:.028*wo(1.91*p),"YXZ")}function b(p,M,v,T,E,S){p.position.copy(M).applyQuaternion(s.quaternion).add(g),p.rotation.set(0,v,0),p.userData.tick(E,T,0,S)}function y(p,M,v=0,T=0,E=0,S=!1){if(!c){m(M);return}(v||T||E||S)&&(f=null),S&&(h=0);let w=S?0:$c(E-v,-1,1),N=S?0:T*(T<0?1.69:3.15);if(f){let W=f.x-g.x,fe=f.z-g.z,G=Jc(W,fe);if(G<.16)f=null,h=0;else{let le=Math.atan2(W,fe)-u,Te=Math.atan2(Hi(le),wo(le));w=$c(Te/(1.62*Math.max(.18,p)),-1,1),N=Math.min(3.13,2.9*G)*Math.max(0,wo(Te))**3}}u+=w*1.62*p,r.rotation.z=ji.damp(r.rotation.z,w*.78,9,p),h=ji.damp(h,N,5.3,p);let B=g.x,X=g.z,J=pp(B+Hi(u)*h*p,X+wo(u)*h*p);g.x=J.x,g.z=J.z;let Q=Jc(J.x-B,J.z-X);Q<1e-4&&p>.001&&(h=0),m(M),o.position.set(J.x,La,J.z),o.rotation.y=u,a(M,d?0:Math.sign(h)*Math.min(zu(h),Q/Math.max(.001,p))),b(c,_,u,p,M,S?"fish":"sail"),b(l,x,u+2.79,p,M,"sit")}return{board(p,M,v=!1){c=p,l=M,d=v,f=null,h=0,u=.46,g.copy(Ou),c.visible=l.visible=!0,y(0,0)},tick:y,target(p){c&&Number.isFinite(p?.x)&&Number.isFinite(p?.z)&&(f=pp(p.x,p.z))},camera(p,M,v,T=0){let E=u+T,S=Hi(E),w=wo(E),N=v<.75?5:4.55,B=N;for(let J=1.44;J<N;J+=.18){let Q=g.x-S*J,W=g.z-w*J;if(Q<-.48&&W<24.53||Jc(Q-13.5,W-24.85)<1.72||Jc(Q-4.8,W-29.65)<1.62||W<12.26||Q>15.46||W>30-.48*Q){B=J;break}}let X=Math.sqrt(N**2+2.85**2-B**2);p.set(g.x-S*B,La+X+.44,g.z-w*B),M.set(g.x+S*.56,La+1.02,g.z+w*.56)},finish(){c&&(c.position.set(To.x,0,To.z),l.position.set(To.x+1,0,To.z),c.rotation.set(0,$s,0),l.rotation.set(0,$s,0),c.userData.tick(0,0,0,"idle"),l.userData.tick(0,0,0,"idle"),c=l=f=null,h=0,u=.46,g.copy(Ou),s.rotation.set(0,u,0),r.rotation.z=0,o.visible=!1)},get spot(){return To},get position(){return g},get heading(){return u},get speed(){return h}}}function Es(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;function n(s){if(!(s.userData.dynamic||s.userData.action||!s.visible)){if(s.isMesh&&!s.children.length&&!s.isInstancedMesh&&!Array.isArray(s.material)){let r=[s.material.id,!!s.geometry.index,Object.keys(s.geometry.attributes).sort()].join("/");t.has(r)||t.set(r,[]),t.get(r).push(s)}s.children.forEach(n)}}n(i);for(let s of t.values()){if(s.length<2)continue;let r=es(s.map(o=>o.geometry.clone().applyMatrix4(new wt().multiplyMatrices(e,o.matrixWorld))));if(r){for(let o of s)o.removeFromParent();i.add(new mt(r,s[0].material))}}}function Tr(i){let e=new Set;i.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let n of[t.material].flat()){e.add(n);for(let s of Object.values(n))s?.isTexture&&e.add(s)}});for(let t of e)t.dispose();i.removeFromParent()}async function xp(i,e,t){let n=t==="low",s=t==="high";i.toneMapping=oc,i.shadowMap.enabled=!n,i.shadowMap.type=jl;let r=new po(16760434,1),o=new Ma(14081023,14264197,1),a=new po(16772028,1);r.castShadow=!0,r.shadow.mapSize.setScalar(s?2048:1024),Object.assign(r.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:.3,far:80}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-29e-5,r.shadow.normalBias=.024,e.add(r,o,a);let c;try{if(c=await new ba().loadAsync(new URL("assets/horizon.webp",document.baseURI).href),n){let _=document.createElement("canvas");_.width=1792,_.height=448,_.getContext("2d").drawImage(c.image,0,0,_.width,_.height),c.image=_,c.needsUpdate=!0}}catch{c=new Oi(new Uint8Array([211,165,142,255,97,81,135,255]),1,2),c.magFilter=c.minFilter=Fn,c.needsUpdate=!0}c.wrapS=Qn;let l=new mt(new rn(105,36,22),new $n({side:Bn,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},dusk:{value:1},skyMap:{value:c}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}",fragmentShader:`varying vec3 ray;uniform float uTime,dusk; uniform sampler2D skyMap;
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
  }`}));l.renderOrder=2,e.add(l),e.fog=new ra(12031409,.023);let u=new Mo(i);function h(_){let b=new Uint16Array(32768);for(let M=0;M<64;M++)for(let v=0;v<128;v++){let T=M/64,E=v/128,S=T>.5,w=10*Math.exp(-420*((E-.202)**2+(T-.584)**2));(_?S?[.83-.72*T+w,.62-.46*T+w*.5,.83-.25*T+w*.2,1]:[.22,.137,.15,1]:S?[.85-.46*T+w,1.12-.42*T+w*.86,1.3+w*.5,1]:[.36,.32,.23,1]).forEach((B,X)=>b[(v+M*128)*4+X]=ea.toHalfFloat(B))}let y=new Oi(b,128,64,ni,Ki);y.mapping=mo,y.needsUpdate=!0;let p=u.fromEquirectangular(y);return y.dispose(),p.texture}let f=h(!1),d=h(!0);u.dispose();let g="";return(_,x,m,b,y)=>{let p=[m,b,y].join("|");l.position.copy(_.position),l.material.uniforms.uTime.value=x,p!==g&&(g=p,i.shadowMap.needsUpdate=!0,l.material.uniforms.dusk.value=b?1:0,e.environment=m||!b?f:d,e.environmentIntensity=m?.29:b?.36:.37,i.toneMappingExposure=m?1.01:b?y?1.25:.927:1.03,e.fog.density=m?.004:y?.0045:b?.027:.019,e.fog.color.set(b?9601450:12772332),m?(r.position.set(-8,14,7),r.color.set(16768443),r.intensity=1.35,o.color.set(16772825),o.groundColor.set(16763574),o.intensity=1.73,a.position.set(3,4,-6),a.color.set(16761731),a.intensity=1.13):b?(r.position.set(-10,12,-29),r.color.set(16756069),r.intensity=2.19,o.color.set(11650815),o.groundColor.set(13014453),o.intensity=y?1.31:.6,a.position.set(5,6,9),a.color.set(16769496),a.intensity=.29):(r.position.set(-13,17,5),r.color.set(16770749),r.intensity=2.13,o.color.set(14085631),o.groundColor.set(16763041),o.intensity=1.04,a.position.set(6,6,-9),a.color.set(16768152),a.intensity=.84))}}function Na(i,e=3547204,t=.43){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"white"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new mt(new ti(2*i,2*i),new ln({map:new di(n),color:e,transparent:!0,opacity:t,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.028,o}var As=[{name:"Goldfish",color:16745250,fin:16761155,mark:16772010,cm:15,fact:"Gills help fish take oxygen from the water."},{name:"Bluegill",color:3850698,fin:4743604,mark:2116208,cm:21,fact:"A bluegill guards its nest in shallow water."},{name:"Rainbow trout",color:7911065,fin:16748923,mark:16751790,cm:32,fact:"Trout thrive in cool water rich in oxygen."}],Ii=(...i)=>new q(...i),Gu=-.69,M_=Ii(0,1,0),S_=Math.PI*2,yp="Look for the ripples. Tap the water to cast your line.";function _p({scene:i,boat:e,hero:t,play:n,say:s,display:r,record:o,reduced:a,start:c=0}){let l=new Ct;i.add(l);let u=e.position.clone();u.y=Gu;let h=u.distanceTo(Ii(6,Gu,21))>3?Math.atan2(6-u.x,21-u.z):0,f=Ii(Math.sin(h),0,Math.cos(h)),d=Ii(f.z,0,-f.x),g=(F,V,Y)=>u.clone().addScaledVector(f,F).addScaledVector(d,V).setY(Y),_=new rn(1,14,10),x=2106433;function m(F,V,Y,de,ue,Ce){let Oe=new mt(V,new Ut({color:Y,roughness:.47}));return F.add(Oe),Oe.position.set(de,ue,Ce),Oe}function b(F,V,Y,de,ue,Ce,Oe=Ce,C=Ce){let Z=m(F,_,V,Y,de,ue);return Z.scale.set(Ce,Oe,C),Z}function y(F,V,Y){let de=new mt(new Ms(V-.026,V,40),new ln({color:Y,transparent:!0,opacity:.85,side:on,depthWrite:!1}));return de.rotation.x=-Math.PI/2,de.position.copy(F),l.add(de),de}function p(F){let V=new Ct,Y=As[F];l.add(V),b(V,Y.color,0,0,0,.41,.224,.156),b(V,16772552,.045,-.11,0,.315,.119,.132);let de=new Ct;V.add(de),de.position.x=-.318;for(let ue of[-1,1]){b(de,Y.fin,-.119,ue*.082,0,.15,.071,.036).rotation.z=-ue*.62,b(V,16776695,.225,.065,ue*.124,.083,.093,.045),b(V,x,.246,.065,ue*.151,.05,.058,.032),b(V,16777215,.261,.089,ue*.177,.015),b(V,Y.fin,-.04,-.06,ue*.153,.134,.052,.034).rotation.z=.4;for(let Ce=0;Ce<3;Ce++)b(V,Y.mark,-.23+.095*Ce,.046,ue*(.112+Ce*.016),.03,F===1?.102:.033,.017);F===2&&b(V,Y.mark,-.01,.01,ue*.152,.209,.032,.015)}return b(V,Y.fin,-.08,.197,0,.155,.083,.025).rotation.z=-.14,b(V,15097432,.389,-.035,0,.037,.022,.053),V.visible=!1,{group:V,tail:de}}let M=As.map((F,V)=>{let Y=g(3.85+(V===1?.8:0),(1-V)*1.52,Gu+.034),de=p(V),ue=y(Y,.56,16773281),Ce=y(Y,.69,12058623);return ue.userData.action="pool:"+V,{...de,p:Y,ring:ue,wake:Ce}}),v=new Ct;l.add(v),b(v,16732479,0,.04,0,.122,.16,.122),b(v,16776409,0,-.001,0,.129,.054,.129),b(v,16769872,0,.214,0,.044,.106,.044);let T=m(l,new zt(.012,.035,1,8),12018993,0,0,0),E=b(l,16762964,0,0,0,.09),S=new aa(new It().setFromPoints([Ii(),Ii()]),new ro({color:16775906}));S.frustumCulled=!1,l.add(S);let w=Array.from({length:14},()=>b(l,12515323,0,0,0,.028,.048,.028)),N=Ii(),B=Ii(),X=Ii(),J=Ii(),Q=Ii(),W="aim",fe=0,G=-1,le=c%3,Te=0,Le=()=>{let[F,V]={aim:["Choose a ripple or cast straight ahead.","Cast line"],cast:["Watch the float\u2026",""],wait:["A fish is swimming closer\u2026",""],bite:["A bite! Pull the fish in.","Reel in"],reel:["Here it comes!",""],catch:[As[le].name+" \xB7 "+As[le].cm+" cm. "+As[le].fact,"Release fish"],release:["Back into the water!",""]}[W];r(F,V,He)};function ze(F){W=F,fe=0,Le(),(F==="wait"||F==="release")&&(G=0,J.copy(X),n("splash")),F==="bite"&&(n("bite"),s("A bite! Reel it in!")),F==="catch"&&(o(le),n("collect"),s("What a beautiful fish! Let\u2019s set it free."))}function He(F){if(W==="aim"){if(F?.isVector3){let V=1/0;M.forEach(({p:Y},de)=>{let ue=Y.distanceTo(F);ue<V&&(V=ue,le=de)})}X.copy(M[le].p),n("cast"),ze("cast")}else W==="bite"?(n("reel"),ze("reel")):W==="catch"&&ze("release")}function Se(F,V){fe+=F,W==="cast"&&fe>.62&&ze("wait"),W==="wait"&&fe>1.45&&ze("bite"),W==="reel"&&fe>.89&&ze("catch"),W==="release"&&fe>.85&&(le=(le+1)%3,ze("aim"));let Y=W==="reel"?fe/.89:W==="catch"?1:W==="cast"?1-fe/.62:0;if(Te=h+(W==="aim"?0:(1-le)*.29),t.rotation.y=Te,t.updateMatrixWorld(!0),t.userData.hand.getWorldPosition(N),B.copy(N).addScaledVector(Q.set(Math.sin(Te),.39+Y*.91,Math.cos(Te)).normalize(),1.79),E.position.copy(N).lerp(B,.12),T.position.copy(N).lerp(B,.5),T.scale.y=1.79,T.quaternion.setFromUnitVectors(M_,Q),v.position.copy(B),v.position.y-=.55,W==="cast"){let Ce=fe/.62;v.position.lerp(X,Ce),v.position.y+=Math.sin(Ce*Math.PI)*1.15}else W!=="aim"&&(v.position.copy(X),v.position.y+=W==="bite"?.14*Math.sin(V*12):.027*Math.cos(V*4));v.visible=S.visible=!["catch","release"].includes(W);let de=S.geometry.attributes.position,ue=g(1.86,-.44,1.11);for(let[Ce,{group:Oe,tail:C,p:Z,ring:te,wake:j}]of M.entries()){let H=Ce===le,oe=W==="aim";if(Oe.visible=oe||H,te.visible=j.visible=oe||H&&["wait","bite"].includes(W),te.scale.setScalar(H&&W==="bite"?1+.21*Math.sin(V*10):1),j.scale.setScalar(1+.13*Math.sin(V*3+Ce)),Oe.position.copy(Z),Oe.position.y-=.054,Oe.position.x+=.168*Math.cos(V*1.5+Ce),Oe.rotation.set(0,-.42+Math.sin(V*.93+Ce)*.39+h,0),Oe.scale.setScalar(.76),C.rotation.y=Math.sin(V*8+Ce)*.54,H&&["reel","catch","release"].includes(W)){let se=W==="catch"?1:W==="reel"?fe/.89:1-fe/.85;Oe.position.copy(X).lerp(ue,se),Oe.position.y+=Math.sin(se*Math.PI)*.97,Oe.scale.setScalar(.84+se*.71),Oe.rotation.set(0,h+.33+Math.sin(V*2)*.18,.11*Math.sin(V*3)),v.position.copy(Oe.position).y+=.28}}de.setXYZ(0,B.x,B.y,B.z),de.setXYZ(1,v.position.x,v.position.y,v.position.z),de.needsUpdate=!0,G>=0&&(G+=F);for(let[Ce,Oe]of w.entries())if(Oe.visible=!a&&G>0&&G<.51,Oe.visible){let C=G/.51,Z=Ce*S_/w.length;Oe.position.copy(J).add(Ii(C*.56*Math.sin(Z),Math.sin(C*Math.PI)*(.24+.15*(Ce%3)),C*.56*Math.cos(Z)))}}function Qe(F,V,Y){let de=W==="catch"&&!a,ue=Math.max(0,.95-Y);if(de)V.copy(g(1.86,-.44,1.08)),F.copy(g(-1.49,-.77,2.58));else{let Ce=Y<.9?-.22:-1.77;F.copy(g(-2.51,Ce,4.32+ue*4.35)),F.x<0&&F.z<23.9&&(F.y=Math.max(F.y,6.68)),V.copy(g(1.94,0,.05))}}return Le(),s(yp),{tick:Se,camera:Qe,act:He,hint:()=>W==="aim"?yp:W==="bite"?"A bite! Reel it in!":"Watch the float and follow the buttons.",get phase(){return W},dispose:()=>Tr(l)}}var{sin:Fa,cos:Wu,PI:Er,max:Kc,min:jc}=Math,Ba=i=>jc(1,Kc(0,i)),Pi=i=>(i=Ba(i),i*i*(3-2*i)),vp=5.04,bp=4.82,w_=6.15;function Mp(i,e,t,n,{reduced:s=!1,play:r=()=>{}}={}){let{park:o}=i,a=e==="slide",c=e==="swing",l=e==="bench:left"?-1:e==="bench:right"?1:Math.sign(t.position.x)||1,u=t.position,h=n.position,f=[t,n].map(X=>X.children.find(J=>J.isMesh&&J.material.transparent&&J.geometry.type==="PlaneGeometry")),d=o.swings.position,g=f.map(X=>X?.visible),_=0,x=0,m="",b=!1,y=0,p=s?.16:.39,M=()=>{t.rotation.set(0,0,0,"XYZ"),n.rotation.set(0,0,0,"XYZ");for(let[X,J]of f.entries())J&&(J.visible=g[X])};function v(X){let J=_,Q=J>=bp,W=Pi(J/2.14)*6,fe=Ba((J-2.14)/.66),G=Ba((J-3.1)/1.4),le=G*G*(1.68-.68*G),Te=Ba((J-4.5)/.32),Le=Pi((J-2.67)/2.47),ze=Math.atan(1.13*6*le*(1-le)/2.65),He=J<2.14?"climb":J<3.1?"ready":Q?"land":"slide";if(He!==m&&(He==="land"&&r("collect"),m=He),m==="climb"){let Qe=Math.floor(W)+Pi(W%1);u.set(9.86-.1*Pi(W)-.33*Pi(W-5),Qe*.2345,7.5)}else m==="ready"?u.set(9.43-.95*Pi(fe),1.407+.054*Pi(fe),7.5):Q?u.set(vp,0,7.5):(u.copy(o.chute(le)),u.x-=.79*Te,u.y+=.04-.33*Te+.102*Fa(Er*Te));f[0]&&(f[0].visible=Q);let Se=Q?"happy":m==="climb"?"climb":fe<.9?"walk":"slide";t.rotation.set(Se==="slide"?ze*.61:0,-Er*.5+.69*Pi((J-bp)/.51),0,"YXZ"),t.userData.tick(x,X,Se==="walk"?1.6:0,Se),h.set(8.69-4.21*Le,0,8.7-.23*Le),n.rotation.y=2.45+(2*Er-3.97)*Pi((J-2.54)/.48)-(2*Er-4.11)*Pi((J-4.89)/.46),n.userData.tick(x,X,Le>0&&Le<1?2.75:0,Le===1?"happy":"idle"),b=J>=w_}function T(X){p=Kc(s?.085:.155,p*Math.exp(-X*.12)),y+=X*2.21;let J=-Fa(y)*p;o.swings.rotation.x=J;for(let[Q,W]of[[t,-.59],[n,.59]]){let fe=1.9924999999999997;Q.position.set(d.x+W,d.y-fe*Wu(J),d.z-fe*Fa(J)),Q.rotation.set(J,0,0),Q.userData.tick(x,X,0,Q===t?"swing":"sit")}m="swing"}function E(X){let J=l*.45;for(let[Q,W]of[[t,.32],[n,-.37]])Q.position.set(l*5.82+W*Wu(J)-.118*Fa(J),.513,3.78-W*Fa(J)-.118*Wu(J)),Q.rotation.y=J+Er,Q.userData.tick(x,X,0,"sit");m="sit"}function S(X,J,Q){if(a){let W=Ba((.97-Q)*1.8),fe=Pi((_-2.36)/2.71),G=s?7.68:9.28-3.91*fe,le=s?1.54:1.79-.89*fe;if(s)J.set(G,le,7.5),X.set(2.15-W*.92,2.44,10.8-W*2.01);else{let Te=1-Pi((_-1.22)/1.88);J.set(G+.39*Te,le-.29*Te,7.5),X.set(G-1.55-W*.84+Te*(3.11+W*1.41),2.22+W*.17+.42*(1-fe),10.35-Te*.34)}}else if(c){let W=Kc(4.27,jc(7.12,3.12/Q));J.set(d.x,1.29,d.z),X.set(d.x-.265*W,2.04,d.z+W)}else{let W=Kc(2.8,jc(4.62,1.63/Q));J.set(5.82*l,1.07,3.78),X.set(l*(5.82-.55*W),1.72,3.78-W*.834)}}function w(X,J){b||(x=J,_+=X,a?v(X):c?T(X):E(X))}function N(){b=!0,M(),a?(u.set(vp,0,7.5),h.set(4.48,0,8.47),t.rotation.y=-.88):c?(o.riding=!1,o.swings.rotation.x=0,u.set(10.01,0,10.08),h.set(11.19,0,10.08),t.rotation.y=Er):(u.set(5.82*l,0,2.88),h.set(5.82*l-.82,0,2.88),t.rotation.y=l*.45+Er),t.userData.tick(x,.21,0,"idle"),n.userData.tick(x,.21,0,"idle")}function B(){b||(p=jc(s?.24:.61,p+(s?.05:.16)),r("tap"))}c&&(o.riding=!0);for(let X of f)X&&(X.visible=!1);return w(0,0),{tick:w,camera:S,finish:N,push:c?B:void 0,get phase(){return m},get done(){return b}}}var{sin:gt,cos:St,PI:mn,hypot:T_,max:Rs,min:Xu,abs:Nn}=Math,ii=2*mn,Re=(...i)=>new q(...i),Di=i=>new ft(i);function Qc(i){let e=document.createElement("canvas");return e.height=e.width=i,e.getContext("2d",{willReadFrequently:!0})}function eh(i){let e=new di(i.canvas);return e.colorSpace=bn,e.anisotropy=4,e}function th(i,e){let t=T_(i,e)-4.12,n=Nn(i-.42*gt(e*.38))-1.92,s=Rs(Nn(e-1.8+St(i*.24)*.78)-1.35,Nn(i)-12.3),r=Rs(Nn(e+5.7-.7*St(i*.56))-1.24,Nn(i)-11.7),o=Rs(Nn(Nn(i)-10.92)-1.08,e+5.55,-e-9.6),a=Rs(Nn(i+Xu(6,2.2+(e-8)*.71))-1.14,7-e);return Xu(t,n,s,r,o,a,Rs(Nn(e-9.6-.35*St(i*.61))-1.14,Nn(i)-12))}function E_(i,e){let t=i.canvas.width/40;i.scale(t,t),i.translate(20,20),i.fillStyle="#59833e",i.fillRect(-20,-20,40,40);for(let o=0;o<1700;o++){let a=e()*40-20,c=e()*40-20,l=e()*1.95+.28,u=i.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,e()>.5?"#d6cf6494":"#19573a9e"),u.addColorStop(1,"#93cc5d00"),i.fillStyle=u,i.fillRect(a-l,c-l,l*2,l*2)}for(let o=0;o<62e3;o++){let a=e()*40-20,c=e()*40-20;i.fillStyle=e()>.44?"#d4df7680":"#153e2482",i.fillRect(a,c,.018+e()*.038,.034+e()*.042)}let n=["#b09383","#b8aaa3","#ac9385","#bba896","#99877a","#c3b1a5","#ab9d97","#b5a292","#988f91","#b8a293"],s=["#886051","#a26c58","#af856c","#8e6b5d"];for(let o=0;o<121;o++){let a=o*.24-10.8;for(let c=-13-e()*.43;c<13;){let l=.28+.19*e(),u=th(c+l*.5,a+.12);if(u<.33+e()*.1){let h=u>-.13;i.fillStyle=h?"#4b5440":"#645453",i.fillRect(c-.018,a-.018,l+.036,.276),i.fillStyle=h?s[Math.floor(e()*s.length)]:n[Math.floor(e()*n.length)];let f=.018+e()*.045;i.beginPath(),i.roundRect(c+.008,a+.009,l-.017,.218,[f,.064-f*.75,f,.033]),i.fill(),i.strokeStyle="#ffe5c486",i.lineWidth=.018,i.beginPath(),i.moveTo(c+.021,a+.155),i.lineTo(c+.032,a+.047),i.quadraticCurveTo(c+.05,a+.019,c+.123,a+.019),i.lineTo(c+l-.043,a+.019),i.stroke(),i.strokeStyle="#49273348",i.lineWidth=.021,i.beginPath(),i.moveTo(c+l-.028,a+.091),i.lineTo(c+l-.032,a+.169),i.quadraticCurveTo(c+l-.043,a+.217,c+l-.119,a+.217),i.lineTo(c+.062,a+.217),i.stroke(),f<.024&&(i.strokeStyle="#4a383366",i.lineWidth=.012,i.beginPath(),i.moveTo(c+.114,a+.015),i.lineTo(c+.162,a+.068),i.lineTo(c+.148,a+.1),i.lineTo(c+.237,a+.177),i.stroke());for(let d=0;d<7;d++)i.fillStyle=e()>.58?"#fff6da35":"#49374530",i.fillRect(c+.032+e()*(l-.099),a+.041+.153*e(),.031+.021*e(),.018+.015*e())}c+=l}}for(let o=0;o<3;o++){let a=1.59+o*.29,c=30+o*5;for(let l=0;l<c;l++)i.save(),i.rotate(ii*(l/c+o*.31)),i.beginPath(),i.arc(0,0,a,-mn/c,mn/c),i.arc(0,0,a+.294,mn/c,-mn/c,!0),i.closePath(),i.strokeStyle="#694f47",i.lineWidth=.023,i.fillStyle=o===1?l%5?"#d5bba2":"#c28a44":s[Math.floor(e()*s.length)],i.fill(),i.stroke(),i.restore()}let r=i.getImageData(0,0,i.canvas.width,i.canvas.height);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*27;r.data[o]+=a,r.data[o+1]+=a,r.data[o+2]+=a}i.putImageData(r,0,0)}function A_(i){let e=Qc(256);e.translate(128,128);for(let t=0;t<148;t++){let n=i()*ii,s=(1-i()**2)*96,r=s*St(n),o=s*gt(n);e.save(),e.translate(r,o),e.rotate(n+i()*1.74-.87);let a=8+i()*20,c=.19*a+i()*.29*a,l=144+Math.floor(111*i());e.fillStyle="rgb("+l+","+l+","+l+")",e.beginPath(),e.moveTo(-a,0),e.bezierCurveTo(-a/2,-c*1.6,a*.6,-c,a,0),e.bezierCurveTo(a*.4,c,-a*.5,c*1.6,-a,0),e.fill(),e.fillStyle="#ffffff44",e.beginPath(),e.moveTo(-a,0),e.bezierCurveTo(-a/2,-c*1.6,a*.6,-c,a,0),e.fill(),e.restore()}return eh(e)}var qn=class{constructor(){this.p=[],this.n=[],this.col=[],this.uv=[],this.idx=[]}vert(e,t,n,s=1,r=0,o=0){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.col.push(n.r*s,n.g*s,n.b*s),this.uv.push(r,o)}add(e,t,n,s,r){let o=this.p.length/3,a=Re(),c=Re(),l=Di(s),u=e.attributes.position;for(let h=0;h<u.count;h++)a.fromBufferAttribute(u,h).multiply(n),c.fromBufferAttribute(e.attributes.normal,h).divide(n).normalize(),r&&(a.applyQuaternion(r),c.applyQuaternion(r)),this.vert(a.add(t),c,l,.82+.18*(u.getY(h)+.5));if(e.index)for(let h of e.index.array)this.idx.push(h+o);else for(let h=0;h<u.count;h++)this.idx.push(h+o)}mesh(e){let t=new It;for(let[s,r,o]of[["position",this.p,3],["normal",this.n,3],["color",this.col,3],["uv",this.uv,2]])t.setAttribute(s,new ht(r,o));t.setIndex(this.idx);let n=new mt(t,new Ut({vertexColors:!0,roughness:.85,...e}));return n.castShadow=n.receiveShadow=!0,n}};function Sp(i){let{root:e,obstacles:t}=i,n=i.quality==="low",s=i.quality==="high",r=30265,o=()=>((r=Math.imul(48271,r)+173)>>>0)/4294967296,a=Qc(n?1024:2048);E_(a,o);let c=new qn,l=new qn,u=new qn,h=new qn,f=new qn,d=new Xs(1,1),g=new ha(1,0),_=new cn(1,1,1),x=new zt(1,1,1,7),m=new zt(.14,1,1,8),b=Re(0,1,0),y=(P,z)=>Di(P).multiplyScalar(z),p=(P=0,z=0,$=0)=>new Jn().setFromEuler(new fi(P,z,$)),M=(P,z,$,ge,ye,Ee,Ve,at)=>c.add(_,Re(P,z,$),Re(ge,ye,Ee),Ve,at),v=(P,z,$,ge,ye,Ee,Ve,at=d,yt=c,ot)=>yt.add(at,Re(P,z,$),Re(ge,ye,Ee),Ve,ot),T=(P,z,$,ge,ye=x)=>c.add(ye,P.clone().lerp(z,.5),Re($,P.distanceTo(z),$),ge,new Jn().setFromUnitVectors(b,z.clone().sub(P).normalize())),E=(P,z,$,ge=$)=>t.push({x:P,z,w:$,d:ge});function S(P,z,$,ge=$,ye=.45){let Ee=a;Ee.save(),Ee.translate(P,z),Ee.scale($,ge);let Ve=Ee.createRadialGradient(0,0,0,0,0,1);Ve.addColorStop(0,"rgba(53,30,23,"+ye+")"),Ve.addColorStop(.55,"rgba(56,34,30,"+ye*.67+")"),Ve.addColorStop(1,"rgba(53,48,32,0)"),Ee.fillStyle=Ve,Ee.fillRect(-1,-1,2,2),Ee.restore()}S(0,-9.3,6.4,3.3,.74);for(let P of[-1,1]){for(let z of[-1,1])for(let $ of[.55,.78,1.02])E(P*St($)*4.55,z*gt($)*4.55,.89,.89);S(11*P,-9.5,6,3.35,.62),S(13.5*P,2,3.4,5.5,.58)}function w(P,z,$,ge){let ye=u.p.length/3,Ee=Re().crossVectors(Nn(z.y)<.93?b:Re(1,0,0),z).normalize(),Ve=Re().crossVectors(z,Ee);for(let[at,yt]of[[0,0],[1,0],[1,1],[0,1]])u.vert(P.clone().addScaledVector(Ee,(at-.5)*$).addScaledVector(Ve,(yt-.5)*$),z,ge,.78+yt*.33,at,yt);u.idx.push(ye,ye+1,ye+2,ye,ye+2,ye+3)}function N(P,z,$,ge,ye=1){let Ee=o()*ii;v(P.x,P.y,P.z,z*.73,z*.64*ye,z*.74,y($,.74),g,c,p(.1,Ee,.1));for(let Ve=0;Ve<ge;Ve++){let at=Ve*2.39996,yt=2*(Ve+.5)/ge-1,ot=Math.sqrt(1-yt*yt),xt=Re(St(at)*ot,yt,gt(at)*ot),Dt=.12*gt(at*4+Ee)*ot+.08*gt(5*yt+Ee),qt=P.clone().addScaledVector(xt.clone().multiply(Re(1,.79*ye,1)),z*(.74+o()*.35+Dt));w(qt,xt,z*(ge>23?.87:1.11)*(.85+.46*o()),y($,(1.25+.72*xt.y)*(.85+.52*o())))}}let B=[3765317,6394692,10464322,3765840,5606466];function X(P,z,$,ge=!1){let Ee=Re(P+.15,$*.4,z-.06);E(P,z,.64),S(P,z,1.22,1.3,.68),S(P,z,$*.6,$*.55,.27);let Ve=Re(P,-.074,z),at=Re(P+.023,$*.18,z+.062);if(T(Ve,at,$*.046,6766638,new zt(.779,1,1,9)),T(at,Ee,$*.036,6766638,new zt(.72,1,1,9)),!n)for(let ot=0;ot<8;ot++){let xt=ot*mn*.25,Dt=y(6766638,1.09+.34*St(17*xt+$));T(Re(P+.239*St(xt),0,z+.239*gt(xt)),at.clone().add(Re(.17*St(xt),$*.041*St(xt+$),.17*gt(xt))),.048,Dt,m)}for(let ot=0;ot<5;ot++){let xt=ot*1.256;T(Re(P,.53,z),Re(P+.54*St(xt),-.02,z+.54*gt(xt)),.12,6766638,m);let Dt=xt+.41,qt=$*(.176+o()*.129),Sn=Re(P+qt*St(Dt),$*(.56+.21*o()),z+qt*gt(Dt)),zn=Ee.clone().lerp(Sn,.51);zn.y-=.233+.33*gt(xt+$),zn.x+=gt(xt*15+$)*.168;let li=zn.clone().lerp(Sn,.5);li.x+=.14*St($+xt),li.z+=.11*gt($+xt);let L=li.clone().add(Re(.71*gt(xt+$),.52,.64*St(xt+$)));T(li,L,.047,6766638,m),T(Re(P+.12,$*(.26+.11*o()),z),zn,$*.021,6766638),T(zn,li,$*.015,6766638),T(li,Sn,$*.012,6766638,m),N(L,$*.108,ge?16757422:B[(ot+1)%5],n?7:15),N(Sn,$*(.117+o()*.118),ge?[16752044,16217750,16759223][ot%3]:B[ot],n?12:29,1+.23*gt(ot*13+$))}let yt=Re(P-.35,$*.855,z+.04);T(Ee,yt,$*.024,6766638,m),N(yt,$*.217,ge?16756667:7709253,n?18:41)}for(let P of[[-7.9,4.84,5.82],[7.99,5.35,5.3,1],[-5.5,-8.2,6.6,1],[5.55,-8.15,6.5],[-15.7,-5.2,6.1],[15.6,-5,6],[-18.2,9.4,4.63],[4.97,12.7,5.77],[15.91,12.2,6.5]])X(...P);function J(P,z,$,ge){S(P,z,$*1.29,$,.57),N(Re(P,$*.53,z),$,ge||B[Math.floor(o()*5)],n?9:17)}function Q(P,z,$,ge,ye=0){let Ee=.064*$,Ve=Re(P,ye+(.195+.22*o())*$,z),at=Re(P,ye,z),yt=Re(1,0,0),ot=h.p.length/3;h.vert(at,b,Di(2188081)),h.vert(at.clone().addScaledVector(yt,.014),b,Di(2646821)),h.vert(Ve,b,Di(6986278)),h.idx.push(ot,ot+2,ot+1);let xt=.37+o()*.58,Dt=o()*ii,qt=Math.sqrt(1-xt*xt),Sn=Re(St(Dt)*qt,xt,gt(Dt)*qt),zn=Re().crossVectors(Sn,b).normalize(),li=Re().crossVectors(Sn,zn);for(let re=0;re<5;re++){let _e=re*ii/5,be=f.p.length/3;for(let[ce,Ne]of[[0,0],[-.54,.74],[.04,1.12],[.54,.81]]){let qe=Ve.clone().addScaledVector(zn,St(_e+ce)*Ne*Ee).addScaledVector(li,gt(_e+ce)*Ne*Ee).addScaledVector(Sn,Ee*.37*Ne*Ne);f.vert(qe,Sn,Di(ge),Ne?1.34:.52)}f.idx.push(be,be+1,be+2,be,be+2,be+3)}let L=f.p.length/3;for(let re=0;re<4;re++){let _e=mn*re/2;f.vert(Ve.clone().addScaledVector(Sn,.011).addScaledVector(zn,St(_e)*Ee*.35).addScaledVector(li,gt(_e)*Ee*.35),Sn,Di(16761123),1.5)}f.idx.push(L,L+1,L+2,L,L+2,L+3)}let W=[16734066,16760586,16774100,11494123,16737079];for(let P of[-1,1])for(let z of[-1,1])for(let $=0;$<7;$++){let ge=.52+.091*$,ye=P*4.91*St(ge),Ee=z*4.91*gt(ge);S(ye,Ee,.71,.71,.47),N(Re(ye,.334,Ee),.346+o()*.075,B[$%5],n?9:19,.79);for(let Ve=0;Ve<(n?6:11);Ve++){let at=Ve*2.4,yt=.28*o();Q(ye+yt*St(at),Ee+yt*gt(at),.86+.26*o(),W[($+Math.floor(Ve/4))%5],.433)}}for(let[P,z,$,ge]of[[-4.01,5.45,1.37,.54],[3.37,8.46,.63,.54],[-3.69,11.43,.82,.44],[-10.68,4.89,.47,.52],[10.76,4.73,.53,.48],[4.67,5.07,1.28,.48],[-7.64,-5.23,1.03,.54],[7.67,-5.26,1.46,.48],[-10.44,-.96,.62,1.02],[10.49,-.95,.64,1.04],[-2.5,-5.78,.45,.45],[2.44,-5.78,.57,.45],[-9.2,12.91,1.02,.21],[4.87,12.6,1.29,.65]]){E(P,z,$*1.43,ge*1.58);for(let ye=0;ye<4;ye++)J(P+(o()-.5)*$*1.46,z+(o()-.5)*ge,(.36+o()*.39)*(P===-9.2?.55:1));for(let ye=0;ye<(n?15:32);ye++){let Ee=o()*ii;Q(P+($+.55*o())*St(Ee),z+(ge+.47*o())*gt(Ee),1.2+o()*.62,W[ye%5])}}for(let P=0;P<(n?1600:s?6100:4e3);P++){let z=o()*34-17,$=o()*25-10,ge=th(z,$);if(ge<.22||$>12.92||z<-7&&$>6||z>5&&$>6||Nn(z)>12&&$<6||$<-7&&Nn(z)<10)continue;o()<.062&&Q(z,$,.47+o()*.37,W[P%5]);let ye=Di(P%4===1?11844680:6461239);for(let Ee=0;Ee<5;Ee++){let Ve=o()*ii,at=St(Ve),yt=gt(Ve),ot=(.064+o()*.154)*(ge<.63?.68:1),xt=h.p.length/3,Dt=Re(z+.054*at,0,$+.054*yt);h.vert(Dt,b,ye,.42),h.vert(Re(Dt.x+yt*.029,.004,Dt.z-at*.029),b,ye,.7),h.vert(Re(Dt.x+at*ot*.62,ot,Dt.z+yt*ot*.62),b,ye,1.53),h.idx.push(xt,xt+1,xt+2)}}function fe(P,z,$,ge=0){let ye=$*.31;for(let Ee=0;Ee<=$;Ee++){let Ve=Ee*.31-ye*.5,at=P+(ge?0:Ve),yt=z+(ge?Ve:0),ot=Ee%6?.69+.052*St(Ee*mn/3):.89;M(at,ot*.5,yt,ge?.072:.177,ot,ge?.177:.072,16770227),v(at,ot,yt,ge?.042:.088,.11,ge?.088:.042,16771519,g)}for(let Ee of[.25,.54])M(P,Ee,z,ge?.07:ye,Ee===.25?.115:.093,ge?ye:.07,13078620);S(P,z,ge?.34:ye*.6,ge?ye*.6:.34),z<=15&&Nn(P)<=17&&E(P,z,ge?.12:ye,ge?ye:.12)}for(let P of[-1,1])fe(5.4*P,-9.6,7),fe(16.8*P,10.45,24,1),fe(P*12.95,13,23),fe(13.89*P,-4.48,8,1);let G=2569028,le=14459988,Te=8669496,Le=12811848,ze=new qn;i.lamps=[];function He(P,z,$=2.7){E(P,z,.28),i.lamps.push(Re(P,$+.224,z)),S(P,z,.42);for(let[ge,ye,Ee,Ve]of[[.075,.15,.205,G],[.34,.5,.114,G],[.58,.077,.128,le],[$*.5,$,.063,G],[$-.27,.094,.112,le],[$-.13,.119,.088,G],[$,.08,.237,G],[$+.48,.048,.308,G],[$+.42,.032,.264,le],[$+.64,.269,.34,G]])c.add(ge>$+.6?m:x,Re(P,ge,z),Re(Ee,ye,Ee),Ve);for(let ge=0;ge<6;ge++){let ye=St(ge*mn/3),Ee=gt(ge*mn/3);T(Re(P+.191*ye,$+.015,z+.191*Ee),Re(P+.271*ye,$+.434,z+.271*Ee),.016,G),T(Re(P+.325*ye,$+.509,z+.325*Ee),Re(P+.045*ye,$+.762,z+.045*Ee),.012,le)}for(let[ge,ye]of[[.168,.182],[.234,.132],[.491,.141],[$-.333,.083],[$+.53,.29]])c.add(x,Re(P,ge,z),Re(ye,.025,ye),le);ze.add(new zt(.258,.18,.415,6,1,!1,mn/6),Re(P,$+.224,z),Re(1,1,1),16766083),v(P,$+.806,z,.084,.111,.084,le);for(let ge of[-1,1])M(P+.22*ge,$-.16,z,.42,.045,.05,G),T(Re(P+.05*ge,$-.47,z),Re(P+.39*ge,$-.16,z),.023,G),v(P+ge*.427,$-.162,z,.058,.072,.064,le,g)}for(let P of[-1,1])He(P*6.47,-1.12),He(P*3.29,7.17),He(P*2.32,-5.75,2.25),He(P*2.63,12.65);let Se=[16343625,16763961,4243898,16774597,15826331];function Qe(P,z,$,ge){let ye=Ee=>P.clone().lerp(z,Ee).addScaledVector(b,-$*4*Ee*(1-Ee));for(let Ee=0;Ee<ge;Ee++){let Ve=ye(Ee/ge),at=ye((Ee+1)/ge);if(T(Ve,at,.011,8867893),ze.add(g,Ve,Re(.041,.052,.041),16759632),Ee===0||Ee===ge-1)continue;let yt=f.p.length/3,ot=Di(Se[Ee%Se.length]),xt=Re(0,.15,1).normalize();f.vert(Ve.clone().lerp(at,.144),xt,ot,1.03),f.vert(Ve.clone().lerp(at,.5).add(Re(-.058,-.344-o()*.065,.114)),xt,ot,.87),f.vert(Ve.clone().lerp(at,.856),xt,ot),f.idx.push(yt,yt+1,yt+2)}}Qe(Re(-6.47,2.47,-1.12),Re(-2.32,2.16,-5.75),.23,13),Qe(Re(6.47,2.47,-1.12),Re(2.32,2.16,-5.75),.23,13);function F(P,z){return P.userData.dynamic=!0,z&&(P.userData.action=z),e.add(P),P}let V=(P,z,$={})=>F(P.mesh($),z),Y=V(ze,null,{emissive:16754498,emissiveIntensity:2.6,roughness:.36});Y.castShadow=Y.receiveShadow=!1;for(let P of[-1,1]){let Ee=function(Ve,at,yt,ot,xt,Dt,qt){ge.add(_,Re(z+Ve*St(ye)+yt*gt(ye),at,$-Ve*gt(ye)+yt*St(ye)),Re(ot,xt,Dt),qt,p(0,ye))},z=P*5.82,$=3.78,ge=new qn,ye=P*.45;for(let Ve=0;Ve<4;Ve++)Ee(0,.477,Ve*.144-.21,1.85,.072,.133,Ve%2?Le:Te);for(let Ve of[.69,.877])Ee(0,Ve,.229,1.85,.154,.062,Le);for(let Ve of[-1,1])Ee(.721*Ve,.474,.245,.072,.948,.072,G),Ee(.721*Ve,.222,-.218,.072,.444,.072,G),Ee(.72*Ve,.425,0,.09,.092,.582,G);E(z,$,1.7,.72),S(z,$,1.23,.68),V(ge,P<0?"bench:left":"bench:right")}let de=2004402,ue=15818037,Ce=new qn,Oe=new qn;function C(P,z,$,ge,ye,Ee=x){P.add(Ee,z.clone().lerp($,.5),Re(ge,z.distanceTo($),ge),ye,new Jn().setFromUnitVectors(b,$.clone().sub(z).normalize()))}for(let P of[-1,1]){let z=10.6+P*1.42;for(let $ of[-1,1])C(Oe,Re(z,.04,11.6+.93*$),Re(10.6+P*1.31,2.68,11.6),.078,de),Oe.add(x,Re(z,.111,11.6+.93*$),Re(.145,.222,.145),ue);Oe.add(_,Re(10.6+P*1.365,.93,11.6),Re(.157,.11,1.28),ue),Oe.add(d,Re(10.6+P*1.66,2.63,11.6),Re(.135,.135,.135),ue);for(let $ of[-1,1]){let ge=.59*P+$*.31;C(Ce,Re(ge+$*.09,0,0),Re(ge,-1.56,0),.023,15119221),C(Ce,Re(ge,-1.56,0),Re(ge,-2.05,0),.025,15119221),Ce.add(d,Re(ge,-1.95,0),Re(.046,.062,.046),de),Oe.add(d,Re(10.6+ge+$*.09,2.63,11.6),Re(.078,.126,.125),G)}Ce.add(_,Re(.59*P,-2.05,0),Re(.76,.115,P===1?.65:.279),P===1?le:ue)}C(Oe,Re(8.95,2.63,11.6),Re(12.25,2.63,11.6),.093,le),V(Oe,"swing"),E(10.6,11.6,3.17,1.64),S(10.6,11.6,2.45,1.47,.32);let Z=V(Ce,"swing");Z.position.set(10.6,2.63,11.6);let te=new qn,j=(P,z,$,ge,ye,Ee,Ve)=>te.add(_,Re(P,z,$),Re(ge,ye,Ee),Ve);for(let P of[9.48,8.5])for(let z of[7,8])j(P,1.665,z,.121,3.33,.121,de),te.add(d,Re(P,2.24,z),Re(.112,.143,.112),le);j(9,1.34,7.5,1.19,.134,1.18,Te);for(let P=0;P<5;P++)j(9.57,.19+P*.234,7.5,.224,.083,.93,P%2?le:Le);for(let P of[7,8]){j(8.99,3.28,P,1.31,.145,.14,Te);for(let z=0;z<4;z++)j(8.68+.206*z,1.71,P,.065,.59,.065,le);for(let z of[8.5,9.48])j(z,.13,P,.19,.26,.19,ue)}for(let P of[8.5,9.48])j(P,3.28,7.5,.14,.145,1.31,Te);j(9,4.26,7.5,.039,.57,.039,G),j(9.18,4.42,7.5,.355,.212,.034,ue),te.add(d,Re(9,4.566,7.5),Re(.049,.049,.049),le);for(let P of[7,8])j(8.99,2.01,P,1.13,.125,.147,ue);te.add(new bs(1.26,.833,4),Re(9,3.752,7.5),Re(1,1,1),14367522,p(0,mn*.25));function H(P){return Re(8.48-2.65*P,1.42-1.13*P*P*(3-2*P),7.5)}for(let P=0;P<13;P++){let z=H(P/13),$=H((P+1)/13);te.add(_,z.clone().lerp($,.5),Re(z.distanceTo($)+.026,.077,.963),le,p(0,0,Math.atan2($.y-z.y,$.x-z.x)));for(let ge of[-1,1]){let ye=Re(0,.093,.46*ge);C(te,z.clone().add(ye),$.clone().add(ye),.109,ue)}}for(let P of[6.11,7.57]){let z=H((8.48-P)/2.65).y;for(let $ of[7.168,7.832])j(P,z*.5,$,.087,z,.087,de)}i.park={swings:Z,chute:H,riding:!1},V(te,"slide"),E(7.74,7.5,3.89,1.16),S(7.74,7.5,2.92,.96);let oe=F(new mt(d,new Ut({color:1678024,roughness:.22})),"slide");oe.scale.setScalar(.225),oe.visible=!1;let se=14070918,me=6719115,Ae=new qn;function he(P,z,$,ge,ye){Ae.add(new zt(z,$,ge,32),Re(0,P,0),Re(1,1,1),ye)}E(0,0,2.94),S(0,0,2.21,2.21,.72),he(.085,1.55,1.596,.17,me),he(.21,1.412,1.43,.17,12363909),he(.176,1.474,1.536,.065,se),he(.256,1.495,1.475,.044,me);for(let P=0;P<22;P++){let z=P*ii/22;Ae.add(_,Re(1.358*St(z),.378,1.358*gt(z)),Re(.303,.207,.372),y(se,.88+.26*o()),p(0,-z));let $=new zt(1.55,1.586,.075,3,1,!0,z+mn/2,.28),ge=new Ms(1.185,1.55,3,1,z,.28).rotateX(-mn/2),ye=y(se,1.12+.19*o());if(Ae.add($,Re(0,.487,0),Re(1,1,1),ye),Ae.add(ge,Re(0,.524,0),Re(1,1,1),ye),P%2===0){let Ee=Re(1.521*St(z),.36,1.521*gt(z));Ae.add(_,Ee,Re(.028,.11,.11),le,p(0,-z).multiply(p(mn/4))),Ae.add(g,Re(1.54*St(z),.36,1.54*gt(z)),Re(.035,.048,.048),2131863)}}he(.485,1.209,1.21,.078,me),he(.522,.25,.405,.371,me),he(.767,.175,.24,.48,se),he(.945,.34,.214,.13,me),he(1.085,.678,.305,.174,se),he(1.198,.696,.704,.076,me),he(1.293,.084,.217,.204,le);for(let[P,z,$,ge]of[[.676,.293,.308,.05],[.889,.269,.228,.041],[1.17,.713,.69,.039],[1.232,.702,.716,.027]])he(P,z,$,ge,le);let R=new Wn;for(let P=0;P<10;P++){let z=P*.2*mn+mn/2,$=P%2?.132:.244;R[P?"lineTo":"moveTo"](St(z)*$,gt(z)*$)}R.closePath();let A=new fr(R,{depth:.107,bevelEnabled:!0,bevelSegments:2,bevelSize:.039,bevelThickness:.028});Ae.add(A,Re(0,1.622,-.045),Re(1,1,1),le),V(Ae,"fountain");let ie=new qn;for(let[P,z]of[[.365,1.245],[1.239,.678]])ie.add(new zt(z,z,.032,44),Re(0,P,0),Re(1,1,1),2395812);let pe=(P,z)=>{let $=P*ii/10,ge=.454+z*.657;return Re(St($)*ge,1.24+.58*z-1.46*z*z,gt($)*ge)};for(let P=0;P<10;P++)for(let z=0;z<10;z++)C(ie,pe(P,z/10),pe(P,(z+1)/10),.028-.0013*z,9829119);V(ie,"fountain",{roughness:.12,metalness:.28,emissive:1070185});let we=new Yi(new Xs(.029,0),new ln({color:13171967}),n?20:60);we.frustumCulled=!1,F(we,"fountain");let ve=[];for(let P=0;P<3;P++){let z=F(new mt(new Mn(1,.014,4,38),new ln({color:14942207,transparent:!0,opacity:.45,depthWrite:!1})),"fountain");z.position.y=.389,z.rotation.x=mn/2,ve.push(z)}let Je=new qn,De=Qc(256);De.lineCap="round",De.lineJoin="round",De.strokeStyle="#97897e",De.lineWidth=4,De.beginPath(),De.moveTo(128,5),De.lineTo(128,256),De.stroke();for(let P=0;P<102;P++){let z=(P+3)/112,$=P%2?1:-1,ge=(.38+o()*.62)*110*z**.74,ye=5+z*213,Ee=155+Math.floor(95*o());De.strokeStyle="rgb("+Ee+","+Ee+","+Ee+")",De.lineWidth=1.6+3.8*z,De.beginPath(),De.moveTo(128,ye),De.quadraticCurveTo(128+$*ge*.44,ye+ge*.32,128+$*ge,ye+ge*.07),De.stroke();for(let Ve=0;Ve<11;Ve++){let at=Ve/12,yt=128+$*ge*at,ot=ye+ge*(.61*at-.54*at*at);De.lineWidth=1+3*o(),De.beginPath(),De.moveTo(yt,ot),De.lineTo(yt+$*(1-at*.85)*ge*(.09+o()*.18),ot+ge*(o()-.57)*.28),De.stroke()}}function $e(P,z,$,ge,ye){let Ee=o()*mn,Ve=ge*(.215+o()*.143);for(let at=0;at<2;at++){let yt=Ee+at*mn/2,ot=St(yt),xt=gt(yt),Dt=Je.p.length/3;for(let[qt,Sn]of[[0,0],[1,0],[1,1],[0,1]]){let zn=(qt*2-1)*Ve;Je.vert(Re(P+ot*zn,z+Sn*ge,$+xt*zn),Re(.31*qt-.155,.866,.42).normalize(),ye,.55+.63*Sn,qt,Sn)}Je.idx.push(Dt,Dt+1,Dt+2,Dt,Dt+2,Dt+3)}}let We=P=>1-.57*Math.exp(-((St(P)+.32)**2+(gt(P)+.947)**2)*11),Ue=(P,z)=>{let $=gt(6*P+.57*z)+.47*St(13*P+.31*z)+.27*gt(32*P+z)+.17*St(61*P+z*.821)+.11*gt(113*P-z);return We(P)*([0,1.15,3.5,5.7,4.7,8.1,15.7,8.1][z]+$*[0,.41,1.1,1.82,1.76,3,4.1,1.54][z])},ke=P=>25.3+1.82*gt(7*P)+1.4*St(13*P)+6.2*Rs(0,gt(P))**8,st=n?124:224,et=l.p.length/3,Xe=[5461841,7107899,6719050,4354651,2509122,4217701,6256257,7831461];for(let P=0;P<=st;P++){let z=P*ii/st,$=St(z),ge=gt(z);for(let ye=0;ye<8;ye++){let Ee=ke(z)+[0,1.34,4.7,8,13,20,31,40][ye],Ve=ye?Ue(z,ye):-2.25,at=Di(Xe[ye]).multiplyScalar(.85+.22*o());ye===6&&Ve>17&&at.lerp(Di(14407878),Xu(.96,(Ve-17)*.19));let yt=Re(-$,1.27+.56*gt(12*z),-ge).normalize(),ot=et+P*8+ye;if(l.vert(Re($*Ee,Ve,ge*Ee),yt,at),P&&ye&&l.idx.push(ot-9,ot-1,ot,ot-9,ot,ot-8),(ye===3||ye===2||ye===5||ye===1)&&o()<(n?.52:.78)){let xt=(ye===1?3.2:4.6)+o()*5;$e($*Ee,Ve-.74,ge*Ee,xt*We(z),Di(ye===5?4285043:ye===1?3960907:3301457).multiplyScalar(.83+.52*o()))}}}let dt=Je.mesh({map:eh(De),emissive:1125678,emissiveIntensity:.48,alphaTest:.31,side:on});dt.castShadow=dt.receiveShadow=!1,e.add(dt);for(let P=0;P<60;P++){let z=P*ii/60,$=(18.7+1.2*o())/Rs(Nn(St(z)),Nn(gt(z))),ge=St(z)*$,ye=gt(z)*$;if(ye>12)continue;let Ee=1.1+1.8*o();if(n?v(ge,.08,ye,2,Ee,2,B[P%5],d,l):N(Re(ge,.3,ye),2.28,B[P%5],22,Ee*.59),P%3===0){let Ve=ge*1.07,at=ye*1.07,yt=(4.4+2.7*o())*We(z);l.add(x,Re(Ve,yt*.5,at),Re(.29,yt,.3),7358513);for(let ot=0;ot<4;ot++){let xt=P*1.11+ot*ii/4,Dt=P%12===0?[15242389,16756663,16751791,15304094][ot]:B[(P+ot)%5],qt=Re(Ve+St(xt)*1.37,yt+.79*gt(P+ot*.88),at+gt(xt)*1.32);n?v(qt.x,qt.y,qt.z,2.1,2.24,2.1,Dt,d,l):N(qt,2.44,Dt,32,1.28)}}}let ee=Qc(512);ee.fillStyle="#73cae1",ee.fillRect(0,0,512,512);for(let P=0;P<340;P++){let z=o()*512,$=o()*512,ge=ee.createRadialGradient(z,$,0,z,$,56);ge.addColorStop(0,P%2?"#1176a52f":"#d4ffff3a"),ge.addColorStop(1,"#6acfe000"),ee.fillStyle=ge,ee.fillRect(z-56,$-56,112,112)}for(let P=0;P<800;P++)ee.fillStyle=P%3?"#f4fffd65":"#1ba6c733",ee.fillRect(o()*512,o()*512,5+23*o(),.62+1.3*o());let Ie=eh(ee);Ie.wrapS=Ie.wrapT=Qn,Ie.repeat.set(7,12);let I=F(new mt(new ti(95,95),new Ut({map:Ie,bumpMap:Ie,bumpScale:.32,color:4505047,roughness:.145,metalness:.36,envMapIntensity:1.1})));i.lake=I,I.rotation.x=-mn/2,I.position.set(0,-.69,0);for(let P of[-1,1])for(let z=0;z<32;z++){let $=z*1.32-20,ge=P*(19.79+.67*o());for(let[ye,Ee]of[[$,ge],[ge,$]])Ee<13&&v(ye,-.57,Ee,1.36,.61+o()*.59,1.36,z%4?8631369:10198411,g,l)}let k=new ti(40,40,72,72);k.rotateX(-mn/2);let D=k.attributes.position;for(let P=0;P<D.count;P++){let z=D.getX(P),$=D.getZ(P),ge=Rs(Nn(z),Nn($));$>13.34?D.setY(P,-2.5):ge>17.4&&D.setY(P,(ge-17.4)*(.06+.14*gt(z*.73+$*.7))-(ge>19?.51:0))}k.computeVertexNormals(),E(7.99,15,22.02,3.28),E(-14.5,15,11.1,3.28);for(let P=-20;P<20;P++)if(P<-9||P>-4){let z=13.31+.32*o();v(P,-.45,z,.76+.31*o(),.45+.23*o(),.69+.23*o(),P%3?8550770:9537669,g,l,p(.23*o(),o()*ii,.26*o())),v(P+.46,-.58,z+.51,.27+o()*.43,.34,.35+o()*.36,6839892,g,l,p(.08,o()*ii,.1))}let U=eh(a),O=new mt(k,new Ut({map:U,roughness:.87,bumpMap:n?null:U,bumpScale:.046}));i.ground=O,O.receiveShadow=!0,O.userData.terrain=!0,O.userData.dynamic=!0,e.add(O);let ne=l.mesh({});ne.castShadow=!1,ne.receiveShadow=!1,e.add(c.mesh({}),ne,u.mesh({map:A_(o),alphaTest:.41,side:on}),h.mesh({side:on}),f.mesh({side:on}));let ae=[];for(let P=0;P<(n?3:8);P++){let z=new qn;for(let ge of[-1,1]){let ye=[16744480,6978298,16762422,16409994][P%4];z.add(g,Re(ge*.075,.01,.023),Re(.093,.017,.067),ye),z.add(g,Re(ge*.051,0,-.056),Re(.047,.015,.051),ye),z.add(g,Re(ge*.112,.024,.023),Re(.025,.01,.02),2365732)}let $=V(z,null,{emissive:4792834});$.castShadow=!1,ae.push($)}let Me=0,Be={swing:-10,slide:-10,fountain:-10};i.play=P=>{Object.hasOwn(Be,P)&&(Be[P]=Me)};let it=new wt;return P=>{Me=P,Ie.offset.x=.017*P,Ie.offset.y=.004*P;let z=Math.max(0,1-(P-Be.swing)/6);i.park.riding||(Z.rotation.x=gt(2.73*P)*.033+gt((P-Be.swing)*3.12)*z*.53);let $=(P-Be.slide)*.52;if(oe.visible=$<1.23,oe.visible){let ye=Math.min(1,$*$*1.65);if(oe.position.copy(H(ye)),oe.position.y+=.242,ye===1){let Ee=$-.779;oe.position.x-=3.9*Ee,oe.position.y=.225+Math.abs(St(Ee*14))*.297*(1-Ee/.45)}}let ge=Rs(0,1-(P-Be.fountain)/2.75);for(let ye=0;ye<we.count;ye++){let Ee=(ye*.61803+P*(.84+ye%3*.12))%1,Ve=pe(ye%10,Ee);Ve.y+=.12+gt(mn*Ee)*(.38+.16*gt(ye*17)+ge*1.55),we.setMatrixAt(ye,it.makeTranslation(Ve.x,Ve.y,Ve.z))}we.instanceMatrix.needsUpdate=!0;for(let ye=0;ye<ve.length;ye++){let Ee=(ye/3+P*.578)%1;ve[ye].scale.setScalar(.48+.742*Ee),ve[ye].material.opacity=.58*(1-Ee)}for(let ye=0;ye<ae.length;ye++){let Ee=ae[ye],Ve=P*(.52+ye*.038)+ye*5.18;Ee.position.set((ye%2?1:-1)*(4.4+1.75*St(Ve)),.97+.31*gt(Ve*3.5),5.44-ye%3*4+1.28*gt(Ve)),Ee.scale.x=.62+.36*gt(Ve*29),Ee.rotation.set(.18*St(P*2),-Ve,.69*gt(P*6+ye))}}}var Oa=(...i)=>new q(...i),wp=i=>Math.min(1,Math.max(0,i));function R_(i,e){let t=e?384:768,n=new Uint8Array(4*t*t),s=11920,r=()=>(s=Math.imul(s,16807)>>>0)/4294967296,o=new Float32Array(256*256).map(r);function a(l,u){let h=Math.floor(l),f=Math.floor(u),d=l-h,g=u-f,_=d*d*(3-2*d),x=g*g*(3-2*g),m=h&255,b=h+1&255,y=(f&255)*256,p=(f+1&255)*256;return(1-x)*((1-_)*o[m+y]+_*o[b+y])+x*((1-_)*o[m+p]+_*o[b+p])}for(let l=0,u=0;l<t;l++)for(let h=0;h<t;h++){let f=(h+.5)/t*40-20,d=(l+.5)/t*40-20,g=wp((.23-th(f,d))*8),_=a(f*.83,d*.98)*.52+a(f*1.63,d*1.71)*.22+a(f*4.8,d*4.8)*.15+a(f*11,d*11)*.08+r()*.03;n[u++]=255*g,n[u++]=255*_,n[u++]=255*(.42*a(f*5,d*5)+.48*a(f*9,d*11)+.1*r()),n[u++]=0}for(let l of i){let u=(l.x+20)*t/40,h=(l.z+20)*t/40,f=(l.y>2.2?4.4:3.3)*t/40;for(let d=Math.max(0,Math.floor(h-f));d<=Math.min(t-1,h+f);d++)for(let g=Math.max(0,Math.floor(u-f));g<=Math.min(t-1,u+f);g++){let _=((g-u)**2+(d-h)**2)/(f*f),x=(g+d*t)*4+3;n[x]=Math.min(255,n[x]+Math.round(221*wp(1-_)**3/(1+6*_)))}}let c=new Oi(n,t,t);return c.minFilter=c.magFilter=Fn,c.needsUpdate=!0,c}function C_(i){let e=[],t=[],n=[];for(let[o,a]of i){let c=e.length/3;for(let[l,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(o.x,o.y,o.z),t.push(l,u,a);n.push(c,c+1,c+2,c,c+2,c+3)}let s=new It;s.setIndex(n),s.setAttribute("position",new ht(e,3)),s.setAttribute("corner",new ht(t,3));let r=new mt(s,new $n({transparent:!0,depthWrite:!1,blending:mr,vertexShader:`attribute vec3 corner; varying vec2 v; varying float power;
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
   }`}));return r.frustumCulled=!1,r.renderOrder=5,r.raycast=()=>{},r}function I_(i,e,t,n,s,r,o){let a=r==="high";if(r==="low")return()=>{};let l=i.extensions.has("EXT_color_buffer_float"),u=new Ai(a?512:320,a?320:208,{type:l?Ki:xi}),h=new Cn,f=Oa(),d=Oa(0,-900,0),g=new Jn,_=-500,x=0,m=0;return o.reflection.value=u.texture,(b,y,p)=>{if(o.live.value=y?1:0,!y){_=-999;return}let M=b.position.distanceToSquared(d)>.001||g.angleTo(b.quaternion)>.004;if(x===b.aspect&&m===b.fov&&p-_<(M?a?30:49:310))return;_=p,x=b.aspect,m=b.fov,d.copy(b.position),g.copy(b.quaternion),h.position.copy(d),h.position.y*=-1,b.getWorldDirection(f).add(d),f.y*=-1,h.up.set(0,-1,0),h.lookAt(f),h.projectionMatrix.copy(b.projectionMatrix),h.projectionMatrixInverse.copy(b.projectionMatrixInverse),h.updateMatrixWorld(),o.toMirror.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse);let v=i.getRenderTarget(),T=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,t.visible=n.visible=s.visible=!1;try{i.setRenderTarget(u),i.render(e,h)}finally{i.setRenderTarget(v),i.shadowMap.needsUpdate=T,t.visible=n.visible=s.visible=!0}}}var P_=`
uniform sampler2D weatherMap;
uniform float night;
varying vec3 street;
`,D_=`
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
`,L_=`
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
`,U_=`
 vec2 grain=vec2(texture2D(weatherMap,fract(street.xz*.075)).b,texture2D(weatherMap,fract(street.zx*.063)).g)-.5;
 vec3 timber=laneReflection(street,grain*vec2(.064,.153),.2);
 outgoingLight=mix(outgoingLight,.69*outgoingLight+timber*.23,night);
`,N_=`
 vec2 flow=street.xz*.045;
 vec2 ripple=vec2(texture2D(weatherMap,fract(flow+phase*.004)).b,texture2D(weatherMap,fract(flow-phase*.009)).b)-.5;
 vec3 shimmer=laneReflection(street,ripple*vec2(.072,.24),.37);
 outgoingLight=mix(outgoingLight,outgoingLight*vec3(.28,.62,.83)+shimmer*mix(.19,.45,live),night);
`;function Tp(i,e,t,n,s){let r=t.root,o=t.lamps,a=o.map(m=>[m,1.77]),c=o.slice(),{ground:l,lake:u}=t;for(let[m,b]of Object.entries(n)){let y=m==="greenhouse";for(let p of[-1,1]){let M=b.localToWorld(Oa(p*(y?1.59:1.064),1.96,.56));a.push([M,.95]),c.push(M),m==="library"&&a.push([b.localToWorld(Oa(p*2.195,4.54,.24)),1.04]),m!=="home"&&!y&&a.push([b.localToWorld(Oa(p*2.355,1.47,.58)),.59])}}let h=C_(a);r.add(h);let f=R_(c,s==="low"),d={weatherMap:{value:f},night:{value:1},reflection:{value:f},live:{value:0},toMirror:{value:new wt},lanterns:{value:o},phase:{value:0}},g=new Set;function _(m){let b=m.material;if(!b?.isMeshStandardMaterial||g.has(b))return;g.add(b);let y=m===l?"stone":m===u?"water":b.name==="quay"?"plank":"bounce";b.customProgramCacheKey=()=>y,b.onBeforeCompile=p=>{Object.assign(p.uniforms,d),p.vertexShader=`varying vec3 street;
`+p.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      street=(modelMatrix*vec4(transformed,1.)).xyz;`),p.fragmentShader=P_+(y==="bounce"?"":D_)+p.fragmentShader.replace("#include <opaque_fragment>",`
      float lightField=texture2D(weatherMap,street.xz*.025+.5).a;
      float power=lightField*night*clamp(1.4-abs(street.y-1.57)*.36,0.,1.);
      outgoingLight+=power*diffuseColor.rgb*vec3(1.08,.423,.121);
      if(night>.0){
        ${y==="stone"?L_:y==="water"?N_:y==="plank"?U_:""}
      }
      #include <opaque_fragment>`)}}r.traverse(_);let x=I_(i,e,l,u,t.deck,s,d);return(m,b,y,p,M,v)=>{h.visible=b,d.night.value=b?y==="atlas"?.64:1:0,d.phase.value=v,x(m,b&&["explore","boat","fish","ride"].includes(y)&&!p,M)}}import{load as p2,persist as m2,saveIssue as g2,levelFor as x2,SAVE_KEY as y2}from"./journal.js";var F_=[-17,17,-10,15.6],Ep=[-3.55,3.55,-3.45,4.34],si={bakery:{x:-12,z:1,a:Math.PI/2,name:"Sunrise bakery",host:"Poppy",line:"Help me share the cookies fairly."},greenhouse:{x:11,z:-9,a:0,name:"Glasshouse lab",host:"Sage",line:"Let\u2019s grow festival plants together!"},library:{x:0,z:-9,a:0,name:"Harbor library",host:"Bea",line:"Can you find our missing paper sun?"},home:{x:-11,z:-9,a:0,name:"Hill cottages",host:"Finn",line:"Decorate your tiny dream room."},market:{x:12,z:1,a:-Math.PI/2,name:"Pawprint market",host:"Nell",line:"Can you pay the exact price for a puppy toy?"},pier:{x:-6,z:17,a:Math.PI,name:"Penguin pier",host:"Kai",line:"Let\u2019s share lunch fairly with the penguins!"}};function Ar(i,e=1.7){return{x:i.x+Math.sin(i.a)*e,z:i.z+Math.cos(i.a)*e}}function Ap(){return Object.values(si).map(i=>({...Ar(i,-2.65),w:Math.abs(Math.sin(i.a))>.5?7.1:8.4,d:Math.abs(Math.sin(i.a))>.5?8.4:7.1}))}function qu(i,e=F_,t=.31){let[n,s,r,o]=e;function a(h,f){return h>=n&&h<=s&&f>=r&&f<=o&&!i.some(d=>Math.abs(d.x-h)<d.w/2+t&&Math.abs(d.z-f)<d.d/2+t)}function c(h){return h&&Number.isFinite(h.x)&&Number.isFinite(h.z)}function l(h,f){if(!c(h)||!c(f)||!a(f.x,f.z))return!1;let d=Math.ceil(Math.hypot(h.x-f.x,h.z-f.z)/.14);for(let g=1;g<=d;g++)if(!a(h.x+(f.x-h.x)*g/d,h.z+(f.z-h.z)*g/d))return!1;return!0}function u(h,f){if(!c(h)||!c(f))return[];if(l(h,f))return[f];let d={x:Math.max(n,Math.min(s,f.x)),z:Math.max(r,Math.min(o,f.z))},g=.45,_={x:h.x,z:h.z,g:0,f:0,i:0,j:0},x=[_],m=new Map([[0,0]]),b=new Set,y=E=>Math.hypot(d.x-E.x,d.z-E.z),p=_;for(let E=0;x.length&&E<5500;E++){let S=0;for(let B=1;B<x.length;B++)x[B].f<x[S].f&&(S=B);let w=x[S];x[S]=x[x.length-1],x.pop();let N=w.i*256+w.j;if(!b.has(N)){if(b.add(N),y(w)<y(p)&&(p=w),y(w)<.5&&l(w,d)){p={...d,parent:w};break}if(y(w)<.45)break;for(let B=-1;B<=1;B++)for(let X=-1;X<=1;X++){let J=w.i+B,Q=w.j+X,W=J*256+Q,fe=w.g+g*Math.hypot(B,X);if(b.has(W)||m.get(W)<=fe)continue;let G={x:h.x+J*g,z:h.z+Q*g,i:J,j:Q,g:fe,parent:w};!a(G.x,G.z)||!l(w,G)||(G.f=fe+y(G),x.push(G),m.set(W,fe))}}}let M=[];for(;p.parent;)M.unshift({x:p.x,z:p.z}),p=p.parent;let v=[],T=h;for(;M.length;){let E=M.length-1;for(;E>0&&!l(T,M[E]);)E--;T=M[E],v.push(T),M.splice(0,E+1)}return v}return{free:a,clear:l,path:u}}var nh={bakery:"math",greenhouse:"science",library:"english",build:"math"};function ih(i){return i.sunbeam7??={stops:{},lessons:{},history:[],settings:{},build:{},pet:"Moss",care:{}}}function Rp(i,e,t,n){let s=ih(i),r=s.lessons[e],o=nh[e]??"math",a=r?.grade??i.grades[o],c=s.history;c.push({id:e,subject:o,grade:a,level:r?.level??i.difficulty,hints:r?.hints||0,assisted:!!(r?.hints||r?.errors),topic:String(n).slice(0,90),correct:t,date:Date.now()}),c.length>120&&c.shift(),r&&(r.tries=(r.tries||0)+1,t||(r.errors=(r.errors||0)+1))}function Cp(i,e){let t=ih(i);if(e==="market"||e==="pier")return t.excursions??={},t.excursions[e]?0:(t.excursions[e]=Date.now(),i.stars+=5,i.lifetimeStars+=5,5);if(!Object.hasOwn(nh,e)||t.stops[e])return 0;let n=t.lessons[e]||{},s=e==="build"?5:10;return t.stops[e]={stars:s,grade:n.grade??i.grades[nh[e]],date:Date.now(),errors:n.errors||0,hints:n.hints||0},i.stars+=s,i.lifetimeStars+=s,Object.keys(t.stops).length===4&&(t.ribbon=!0),s}var Rr=i=>Object.keys(nh).find(e=>!i.stops[e]);function B_(){let i=document.createElement("canvas");i.width=512,i.height=96;let e=i.getContext("2d"),t=731,n=()=>(t=Math.imul(t,48271)>>>0)/4294967296;e.fillStyle="#e6d7c5",e.fillRect(0,0,512,96);for(let r=0;r<690;r++){let o=n()*600-120,a=n()*96,c=n()*180;e.strokeStyle=r%3?"#53283926":"#fff7d28a",e.lineWidth=.12+n()*1.53,e.beginPath(),e.moveTo(o,a),e.bezierCurveTo(o+c*.32,a+n()*5-2.5,o+c*.76,a+n()*5-2.5,o+c,a+1),e.stroke()}for(let[r,o]of[[74,24],[365,66]])for(let a=1;a<7;a++)e.beginPath(),e.ellipse(r,o,a*4,a*1.34,0,0,Math.PI*2),e.lineWidth=a===1?3:1,e.strokeStyle="#673b3461",e.stroke();e.fillStyle="#52213455",e.fillRect(0,0,512,3),e.fillRect(0,94,512,2);let s=new di(i);return s.colorSpace=bn,s.anisotropy=4,s}function Ip(i){let e=new Ct,t=B_(),n=new Ct,s=[],r=[],o=new Map,a=y=>(o.has(y)||o.set(y,new Ut({color:y,roughness:.68})),o.get(y)),c=10969142,l=16765842,u=16770215,h=2638678,f=new cn,d=new zt(1,1,1,10),g=new rn(1,12,8);function _(y,p,M,v,T,E,S,w,N){let B=new mt(p,a(M));return B.position.set(v,T,E),B.scale.set(S,w,N),B.castShadow=B.receiveShadow=!0,y.add(B),B}let x=(y,p,...M)=>_(y,f,p,...M),m=(y,p,M,v,T,E,S)=>_(y,d,p,M,v,T,E,S,E),b=(y,p,...M)=>_(y,g,p,...M);for(let y=0;y<42;y++){let p=13.29+y*.254;for(let M=0;M<3;M++){let v=-9.1+M*3.1,T=x(e,[12025937,13404757,12685925,12154444][(y*3+M)%4],v,-.104,p,3.087,.22,.245);T.rotation.y=y%2?Math.PI:0,Object.assign(T.material,{name:"quay",map:t,bumpMap:t,bumpScale:.044,roughness:.37});for(let E of[-1,1])m(n,h,v+E*1.43,.009,p,.022,.009)}}for(let y of[-1,1]){let p=-6+y*4.54;for(let S=0;S<8;S++){let w=13.56+S*1.41;m(n,c,p,-.21,w,.153,2.13);for(let N of[.53,.61,.69,.85])m(n,N===.85?l:u,p,N,w,.167,.069);if(S<7)for(let N=0;N<6;N++){let B=X=>.6-.234*Math.sin(X*Math.PI/6);x(n,u,p,(B(N)+B(N+1))*.5,w+(N+.5)*.235,.056,.058,.274).rotation.x=-Math.atan2(B(N+1)-B(N),.235)}}let M=_(n,new Mn(.309,.082,8,32),15421506,p,.524,14.965,1,1,1);M.rotation.y=Math.PI/2;for(let S=0;S<4;S++){let w=S*Math.PI/2;_(n,new Mn(.309,.086,6,5,.46),16773067,p,.524,14.965,1,1,1).rotation.set(w-.23,Math.PI/2,0)}let v=new Ct,T=1517891,E=16775650;v.position.set(-6+y*2.44,.741,16.37);for(let S of[-1,1])b(v,16750872,S*.14,.055,.1,.132,.062,.214),b(v,T,S*.332,.445,0,.087,.298,.118).rotation.z=.5*S,b(v,E,S*.13,.88,.195,.183,.22,.134),b(v,T,S*.133,.93,.315,.051,.058,.035),b(v,16777215,S*.132,.951,.349,.015,.015,.009);b(v,T,0,.45,0,.331,.43,.303),b(v,E,0,.435,.171,.269,.362,.162),b(v,T,0,.89,0,.356,.33,.317),b(v,16756502,0,.812,.322,.108,.057,.119),m(v,y===1?15090489:3652261,0,.632,0,.325,.102),Es(v),v.userData.action="enter:pier",i.add(v),r.push(v);for(let S=0;S<3;S++){let w=-6+y*(2.44+S*.66),N=16.37;m(n,c,w,.359,N,.397,.73);for(let B of[.11,.55,.708])m(n,h,w,B,N,.405,.053);m(n,l,w,.73,N,.343,.023)}}for(let y=0;y<3;y++){let p=new Ct;p.position.set([4.8,-14,13.5][y],-.58,[29.65,17,24.85][y]),p.rotation.y=[.08,-.75,-.65][y],i.add(p),p.scale.setScalar(y===2?1.08:.94),b(p,7813410,0,0,0,2,.54,.823),b(p,[12075307,2322081,2593911][y],0,.16,0,1.98,.405,.826),b(p,l,0,.33,0,2.03,.245,.851),b(p,c,0,.39,0,1.89,.23,.728),m(p,c,0,2.33,0,.052,3.7),x(p,c,0,1,0,3.31,.082,.069);for(let M of[-1,1]){let v=[],T=[];for(let S=0;S<=9;S++)for(let w=0;w<=9;w++){let N=S/9,B=w/9,X=S*10+w;v.push(M*(.08+B*1.55*(1-N)),1.1+N*(M===1?2.89:2.32),.38*Math.sin(B*Math.PI)*(1-N)),w&&S&&T.push(X-11,X-10,X,X-11,X,X-1)}let E=new It;E.setAttribute("position",new ht(v,3)),E.setIndex(T),E.computeVertexNormals(),_(p,E,M===1?16774606:16764548,0,0,0,1,1,1).material.side=on}x(p,15419700,.29,4.06,0,.58,.257,.043),Es(p),s.push(p)}for(let y of[-1,1])for(let p of[-1,1])for(let M=0;M<6;M++){let v=.52+M*.107,T=Math.cos(v)*4.46*y,E=Math.sin(v)*4.46*p;for(let S=0;S<3;S++){let w=x(n,S===2?16047028:[11571326,12230284,12954771][(M+S)%3],T,.072+S*.149,E,S===2?.44:.36,.141,.464);w.rotation.y=-y*p*v}}return Es(n),Es(e),i.add(n,e),{deck:e,tick:y=>{r.forEach((p,M)=>{p.rotation.y=Math.PI+(M?1:-1)*.56+.23*Math.sin(y+M),p.rotation.z=.061*Math.cos(y*2+M)}),s.forEach((p,M)=>{p.position.y=-.58+.065*Math.sin(y*1.45+M),p.rotation.z=.044*Math.sin(y+M),p.rotation.x=.048*Math.cos(y*1.25+M)})}}}var Yu=q,$t=Math.PI,Ks=$t*2,O_=new cn,k_=new ti,z_=new rn(1,8,5),H_=new Xs(1,0),Zu=new Map,Ao=new Map;function Dp(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function ns(i,e,t=null,n={}){if(!Zu.has(i)){let s=new Ut({color:e,roughness:.82,...n});if(s.name=String(i),t){let r=document.createElement("canvas");r.width=512,r.height=512,t(r.getContext("2d"),Dp(3501+i.length));let o=new di(r);o.colorSpace=bn,o.anisotropy=4,o.wrapS=o.wrapT=Qn,s.map=o,n.emissive&&(s.emissiveMap=o),s.name.startsWith("shingle")&&(s.bumpMap=o,s.bumpScale=.123),s.name.startsWith("render")&&(s.bumpMap=o,s.bumpScale=.054)}Zu.set(i,s)}return Zu.get(i)}var V_=new Ut({vertexColors:!0,roughness:.82}),Ju=new Map,Pp=new WeakMap;function Pt(i){return Ju.has(i)||Ju.set(i,new ft(i)),Ju.get(i)}function G_(i,e){let t=Pp.get(i);if(t||(t=new Map,Pp.set(i,t)),!t.has(e)){let n=i.clone(),s=new Float32Array(n.attributes.position.count*3);for(let r=0;r<s.length;r+=3)e.toArray(s,r);n.setAttribute("color",new Wt(s,3)),t.set(e,n)}return t.get(e)}function hn(i,e=0,t=0,n=0,s=0){let r=new Ct;return r.position.set(e,t,n),r.rotation.y=s,i.add(r),r}function ri(i,e,t,n=0,s=0,r=0){t.isColor&&(e=G_(e,t),t=V_);let o=new mt(e,t);return o.castShadow=o.receiveShadow=!0,o.position.set(n,s,r),i.add(o),o}function Pe(i,e,t,n,s,r,o,a){let c=ri(i,O_,e,t,n,s);return c.scale.set(r,o,a),c}function Cr(i,e,t,n,s,r,o){let a=ri(i,k_,e,t,n,s);return a.scale.set(r,o,1),a}function Zt(i,e,t,n,s,r,o=r,a=r,c=!1){let l=ri(i,c?H_:z_,e,t,n,s);return l.scale.set(r,o,a),l}function un(i,e,t,n,s,r,o,a=1,c=12){let l=a+"_"+c;Ao.has(l)||Ao.set(l,new zt(a,1,1,c));let u=ri(i,Ao.get(l),e,t,n,s);return u.scale.set(r,o,r),u}function Co(i,e,t,n,s,r=s){let o=new Yu(...t),a=new Yu(...n).sub(o),c=Pe(i,e,0,0,0,s,a.length(),r);return c.position.copy(o).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new Yu(0,1,0),a.normalize()),c}function is(i,e,t,n,s,r,o,a=Ks){let c=[r,o,a].join();return Ao.has(c)||Ao.set(c,new Mn(r,o,5,a===Ks?22:12,a)),ri(i,Ao.get(c),e,t,n,s)}function Ro(i,e){let t=i.createLinearGradient(0,0,0,512);e.forEach((n,s)=>t.addColorStop(s/(e.length-1),n)),i.fillStyle=t,i.fillRect(0,0,512,512)}function yi(i,e,t,...n){i.strokeStyle=e,i.lineWidth=t,i.beginPath(),i.moveTo(n[0],n[1]);for(let s=2;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.stroke()}function za(i,e,t=2400){for(let n=0;n<t;n++)i.fillStyle=e()<.45?"#67351420":"#fffff728",i.fillRect(e()*512,e()*512,1+e()*3,1+e()*4)}function W_(i){return ns("timber"+i,i,(e,t)=>{Ro(e,["#dbbca4","#ffe5d0","#f0cdb4"]);for(let n=0;n<120;n++){let s=t()*512,r=t()*514;e.lineWidth=1+t()*6,e.strokeStyle=t()<.43?"#ffefe034":"#692b151d",e.beginPath(),e.moveTo(s,r-168),e.bezierCurveTo(s+t()*20,r-65,s-5,r,s+t()*20,r+220),e.stroke()}za(e,t,800)})}function X_(i){return ns("render"+i,i,(e,t)=>{Ro(e,["#775857","#f0d4be","#fff3e8","#fff","#efcfac","#8d6953"]);for(let n=0;n<124;n++){let s=t()*512,r=13+t()*86,o=e.createLinearGradient(0,0,0,r);o.addColorStop(0,"#39202937"),o.addColorStop(1,"#39152400"),e.fillStyle=o,e.fillRect(s,0,1+t()*6,r)}for(let n=0;n<1900;n++)e.fillStyle=t()<.5?"#ffeedd23":"#a75a2810",e.beginPath(),e.arc(t()*512,t()*512,t()*9,0,Ks),e.fill();za(e,t,4400)})}function ka(){return ns("ashlar",16777215,(i,e)=>{i.fillStyle="#9b7763",i.fillRect(0,0,512,512);for(let t=0;t<5;t++)for(let n=-1;n<=9;n++){let s=(n+t%2*.5)*512/9,r=t*512/5;i.beginPath(),i.roundRect(s+1,r+3,55,97,7),i.fillStyle=["#dbac86","#c7906d","#eac4a0","#d5ac8d"][e()*4|0],i.fill(),yi(i,"#faeccaab",5,s+5,r+8,s+51,r+8),yi(i,"#9a604470",6,s+7,r+94,s+51,r+94)}za(i,e)})}function q_(i){return ns("shingle"+i,i,(e,t)=>{e.fillStyle="#6a514e",e.fillRect(0,0,512,512);for(let n=-1;n<12;n++)for(let s=-1;s<16;s++){let r=(s+.5*(n%2))*32,o=512*n/12,a=512/12+7,c=e.createLinearGradient(0,o,0,o+a),l=t()*15;c.addColorStop(0,"hsl(28 12% "+(34+l)+"%)"),c.addColorStop(.37,"hsl(26 8% "+(69+l)+"%)"),c.addColorStop(.77,"hsl(30 15% "+(84+l)+"%)"),c.addColorStop(.93,"hsl(30 12% "+(71+l)+"%)"),c.addColorStop(1,"#fffafa"),e.fillStyle=c,e.beginPath(),e.roundRect(r+.7,o,30.7,a,[0,0,8,8]),e.fill(),yi(e,"#fffcdda2",1.6,r+4,o+8,r+4,o+a-7),yi(e,"#361c2740",2.2,r+29,o+6,r+29,o+a-7,r+26,o+a-3,r+5,o+a-3);for(let u=0;u<5;u++)e.fillStyle=t()<.45?"#ffe6d32f":"#39344824",e.fillRect(r+5+t()*22,o+3+t()*26,1,t()*12+4)}za(e,t,2e3)},{roughness:.39,metalness:.055})}function Cs(i){let e=i==="warm"||i==="display";return ns(i,16777215,(t,n)=>{if(i==="leaf"){Ro(t,["#2a415c","#83cbd3","#ffdc89","#f8b354","#366562"]);for(let r=0;r<32;r++){let o=n()*512,a=234+n()*270;yi(t,"#456344",6,o,a,o+25,512),t.fillStyle=["#1b5557","#4d874b","#8aab56","#30554f"][n()*4|0],t.beginPath(),t.ellipse(o,a,25,52,n()*2-1,0,Ks),t.fill()}}else if(e){Ro(t,["#6b3738","#ffa549","#ffe797","#ffbb54","#854034"]);let r=i==="warm"?169:276,o=i==="warm"?141:219,a=t.createRadialGradient(r,o,12,r,o,235);a.addColorStop(0,"#fffde3"),a.addColorStop(.39,"#fff2a89e"),a.addColorStop(1,"#ff993000"),t.fillStyle=a,t.fillRect(0,0,512,512),yi(t,"#673a30",5,r,0,r,o),t.fillStyle="#fffbe2",t.beginPath(),t.arc(r,o,22,0,Ks),t.fill(),t.fillStyle="#73383c",t.beginPath(),t.moveTo(r-62,o-4),t.lineTo(r-20,o-42),t.lineTo(r+20,o-42),t.lineTo(r+62,o-4),t.fill(),t.fillStyle="#853f32b5",t.fillRect(0,395,512,17);for(let c=0;c<16;c++){let l=33+n()*62;t.fillStyle=["#723c40b3","#a754388c","#52303e92"][c%3],t.fillRect(130+c*18,393-l,16,l)}if(i==="warm")for(let c of[-1,1]){t.save(),t.translate(c===1?0:512,0),t.scale(c,1),t.beginPath(),t.moveTo(0,0),t.lineTo(144,0),t.bezierCurveTo(138,97,95,275,55,321),t.lineTo(88,512),t.lineTo(0,512),t.closePath(),t.clip(),t.fillStyle="#b4442fca",t.fillRect(0,0,192,512);for(let l=0;l<10;l++)yi(t,l%2?"#81272e9c":"#ffa44988",9,l*16,0,l*6,314,l*10,512);yi(t,"#ffcc61",15,0,329,96,310),t.restore()}}else{Ro(t,["#223553","#728cb1","#fec592","#ac695b","#404453"]),t.fillStyle="#17294782";for(let r=0;r<22;r++){let o=r*25,a=350+Math.sin(r*.3)*60+n()*60;t.fillRect(o,a,25,512-a),t.beginPath(),t.arc(o,a,42,0,Ks),t.fill()}}for(let r=0;r<4;r++)yi(t,"#b1daff21",r%2?12:47,r*154-100,0,r*154-441,512);let s=t.createLinearGradient(0,0,512,0);s.addColorStop(0,"#351830a6"),s.addColorStop(.15,"#532f3f00"),s.addColorStop(.87,"#532f3f00"),s.addColorStop(1,"#311832aa"),t.fillStyle=s,t.fillRect(0,0,512,512);for(let r=0;r<252;r++){let o=n()*512,a=n()*512;yi(t,"#132d4545",2,o,a,o,a+2.4),yi(t,"#ffeebd8c",2,o,a+3,o,a+4)}},{roughness:.192,metalness:.12,emissive:e?16765843:16772326,emissiveIntensity:e?1.6:i==="leaf"?.76:.32})}function Y_(i,e,t,n,s,r){let o=new It;o.setAttribute("position",new ht([-n/2,0,0,n/2,0,0,0,s,0],3)),o.setAttribute("uv",new ht([0,0,1,0,.5,1],2)),o.computeVertexNormals(),ri(i,o,e,0,t,r)}function sh(i,e,t,n,s,r,o,a,c,l=null){let u=Math.atan2(r,n*.5),h=Math.hypot(r,n*.5);for(let d of[1,-1]){let g=hn(i,0,0,d>0?0:-s,d>0?0:$t);Y_(g,o,t,n,r,.009),Pe(g,a,0,t,.032,n,.15,.14);for(let T of[-1,1]){let E=n*.25*T,S=Pe(g,a,E,t+r*.5,.285,h/.99+.58,.225,.24);S.rotation.z=-T*u,Pe(g,c,E,t+r*.5+.082,.414,h+.57,.057,.055).rotation.z=-T*u,Pe(g,a,T*n*.416,t-.108,.076,.146,.31,.36)}let _=d*n*.25;Pe(i,a,_,t+r*.5,-s*.5,h+.64,.14,s+.64).rotation.z=-d*u;let x=hn(i,0,t+r,-s*.5,-d*$t/2),m=hn(x,0,0,0,$t),b=Cr(m,e,0,-(h+.32)*Math.sin(u)*.5+.11,(h+.32)*Math.cos(u)*.5,s+.74,h+.42);b.rotation.x=u-$t*.5;let y=d*(n*.5+.29*Math.cos(u)),p=t-.29*Math.sin(u),M=s*.5+.355,v=d<0&&l?[[-M,l.x-l.r],[l.x+l.r,M]]:[[-M,M]];for(let[T,E]of v)E>T&&Pe(i,c,y,p,(T+E-s)*.5,.135,.16,E-T);if(s>4){let T=ns("zinc",4809571,null,{metalness:.55,roughness:.33}),E=hn(i,y+d*.071,p-.067,-s*.5);for(let[S,w]of v)w>S&&(un(E,T,0,0,(S+w)*.5,.084,w-S,1,9).rotation.x=$t/2);for(let S of[-1,1]){let w=S*(s*.5-.13),N=-d*.251;Co(E,T,[0,0,w],[N,-.297,w],.079),un(E,T,N,-p*.5-.074,w,.043,p-.402,1,7);for(let B of[-.29,-p*.52,-p+.22])un(E,c,N,B,w,.056,.047,1,7);Co(E,T,[N,-p+.128,w],[N+d*.21,-p+.027,w],.088)}for(let S=0;S<8;S++){let w=(S-3.5)*s/8;v.some(([N,B])=>w>=N&&w<=B)&&(Pe(E,a,-d*.132,-.087,w,.33,.116,.104),Pe(E,c,.071*d,.003,w,.048,.159,.046))}}}un(i,e,0,t+r+.106,-s*.5,.133,s+.87,1,9).rotation.x=$t/2;let f=Math.ceil((s+.87)/.52);for(let d=0;d<f;d++)un(i,e,0,t+r+.109,.424-d*(s+.87)/f,.145,.057,1,7).rotation.x=$t/2}function rh(i,e,t,n,s,r){let o=Pt(11491638),a=Pt(13005636);Pe(i,a,e,t,n,s,.21,.28),Pe(i,o,e,t+.078,n,s+.042,.083,.337);for(let c=0,l=Math.max(4,Math.round(s*4));c<l;c++){let u=e+s*(c+.52)/l-s*.5,h=t+.175+r()*.093;Zt(i,Pt(c%2?5407285:7905845),u,h,n,.28,.19,.23,!0);let f=Pt([15942247,16753307,16764233,16775110][Math.floor(4*r())]);for(let d=0;d<3;d++)Zt(i,f,u+r()*.21-.095,h+r()*.148,n+.16+r()*.043,.057,.059,.055,!0);if(c%3===2)for(let d=0;d<4;d++)Zt(i,Pt(5412178),u+.053*Math.sin(d*3),h-d*.101,n+.186,.091,.105,.064,!0)}}function Eo(i,e,t,n,s,r,o,a,c){let l=hn(i,e,t,.045);Pe(l,r,0,0,0,n+.15,s+.17,.143),Cr(l,Cs(c),0,0,.075,n,s);for(let u of[-1,1])Pe(l,o,u*(n/2-.013),0,.096,.064,s,.066),Pe(l,o,0,u*(s/2-.014),.092,n,.055,.059);Pe(l,o,0,.092,.1,n,.05,.048),Pe(l,o,0,0,.102,.054,s,.05),Pe(l,r,0,-s/2-.09,.051,n+.36,.13,.32),Pe(l,r,0,s/2+.078,.083,n+.324,.127,.249),Pe(l,o,0,s/2+.13,.095,n+.394,.042,.296);for(let u of[-1,1])Pe(l,r,u*(n*.5-.042),-s/2-.232,.073,.093,.174,.185);c!=="leaf"&&a()>.4&&rh(l,0,-s/2,.244,n+.04,a)}function oh(i,e,t,n,s,r,o){let a=hn(i,e,t,n);ri(a,new pi(s,24),o),is(a,r,0,0,.025,s,.099),is(a,Pt(16766106),0,0,.063,s*.88,.027);for(let c=0;c<4;c++)Pe(a,r,0,0,.036,.045,s*1.86,.042).rotation.z=c*$t/4;Zt(a,Pt(16759608),0,0,.061,s*.173,s*.173,.09)}function Lp(i,e,t,n,s,r){let o=Pt(4468025);Pe(i,o,0,.891,.116,1.35,1.782,.027),ri(i,new pi(.666,24,0,$t),o,0,1.765,.105);let a=hn(i,-.665,0,.163);i.userData.door=a;let c=hn(a,.665,0,0);Pe(c,e,0,.886,0,1.33,1.77,.123),ri(c,new pi(.665,24,0,$t),e,0,1.765,.061);for(let l of[-1,1])Pe(i,t,l*.72,.904,.077,.139,1.82,.27),Pe(i,n,l*.796,.875,.081,.06,1.75,.234),Pe(i,n,l*.746,.17,.082,.26,.34,.325),Pe(i,n,l*.75,1.746,.085,.275,.115,.32),Pe(c,t,l*.268,.469,.063,.48,.686,.039),Pe(c,e,l*.268,.472,.087,.413,.607,.039);is(i,t,0,1.768,.113,.714,.093,$t),is(i,n,0,1.768,.124,.826,.055,$t),Pe(i,n,0,2.556,.143,.21,.248,.21),oh(c,0,1.53,.069,.402,s,Cs("warm")),Pe(c,t,0,.916,.096,.464,.124,.054),Pe(c,s,0,.939,.128,.489,.065,.038),Pe(c,s,.492,.923,.105,.107,.277,.041),Zt(c,s,.492,.972,.165,.088),Zt(c,o,.492,.852,.127,.021,.032,.014),Pe(i,ka(),0,.045,.232,1.814,.09,.655),Pe(i,t,0,.093,.381,1.261,.019,.267);for(let l=-4;l<=4;l++)Pe(i,n,l*.135,.104,.381,.017,.011,.233);Es(a),a.userData.action="enter:"+r;for(let l of[-1,1])for(let u of[.496,1.576])Pe(i,s,l*.708,u,.219,.094,.082,.026)}function Z_(i,e,t,n){let s=Pt(11359542),r=ka();Pe(i,r,e,t-1.07,n,.654,2.24,.645),Pe(i,s,e,t,n,.76,.23,.74);for(let o of[-1,1])un(i,s,e+o*.176,t+.267,n,.126,.393),un(i,r,e+o*.176,t+.433,n,.146,.092)}function Up(i,e,t,n,s,r,o){let a={pier:"#215982",market:"#944028",home:"#227977",bakery:"#903d42",greenhouse:"#146453",library:"#273765"}[e],c=ns("sign"+e,16777215,(l,u)=>{l.fillStyle=a,l.fillRect(0,0,512,512),za(l,u,720),l.strokeStyle="#ffc674",l.lineWidth=4,l.beginPath(),l.roundRect(6,19,500,474,[43]),l.stroke(),l.save(),l.translate(256,252),l.scale(1,4.36),l.font='bold 84px Georgia,"Noto Serif","DejaVu Serif",serif',l.textAlign="center",l.textBaseline="middle",l.fillStyle="#421c22",l.fillText(t,1,6,409),l.fillStyle="#fff4ca",l.fillText(t,0,0,409);for(let h of[-1,1])l.fillStyle="#ffd18d",l.beginPath(),l.moveTo(h*222,-10),l.lineTo(h*215,0),l.lineTo(h*222,10),l.lineTo(h*229,0),l.fill();l.restore()},{emissive:16769204,emissiveIntensity:.77});Pe(i,r,0,n,.186,s+.098,.754,.25),Cr(i,c,0,n,.314,s,.68);for(let l of[-1,1])Pe(i,o,0,n+l*.363,.205,s+.134,.044,.283)}function Np(i,e,t,n){let s=Pt(5849399),r=Pt(11236681);Pe(i,s,e,t+.13,.21,.077,.076,.43),un(i,n,e,t-.053,.37,.137,.32,1,6),un(i,r,e,t+.157,.37,.217,.148,.3,6);for(let o of[-1,1])un(i,s,e,t-.049+o*.159,.37,.155,.045,1,6),Pe(i,s,e+o*.109,t-.049,.43,.021,.34,.021);Zt(i,r,e,t-.274,.37,.058,.088,.058,!0)}function J_(i,e,t,n,s){let r=Pt(16770742),o=hn(i,e,2.45,.132);for(let a=0;a<11;a++){let c=t/11,l=(a-5)*c,u=a%2?r:n;Pe(o,u,l,-.159,.368,c+.001,.05,.86).rotation.x=.397,Pe(o,u,l,-.355,.753,c,.134,.047),ri(o,new pi(c*.5,9,$t,$t),u,l,-.418,.777),a%2&&Zt(o,s,l,-.532,.735,.046,.063,.046,!0),(a===0||a===10)&&(Co(o,n,[l,-.66,.035],[l,-.322,.699],.044),Pe(o,r,l,-.46,.054,.067,.565,.089))}}function $_(i,e,t,n,s,r){let o=hn(i,e,1.391,.054);Pe(o,n,0,0,.034,2.17,1.887,.115),Cr(o,Cs("display"),0,0,.103,2,1.716);for(let a of[-1,1])Pe(o,n,a*1.026,0,.219,.101,1.736,.353),Pe(o,s,a*.968,-.224,.428,.027,1.361,.039),Pe(o,s,a*.408,.69,.313,.058,.417,.09);Pe(o,s,0,.478,.318,2.08,.055,.093),Pe(o,s,0,-.989,.199,2.38,.169,.519),Pe(o,n,0,-.934,.207,2.26,.096,.56);for(let a=0;a<2;a++){let c=a*.62-.868;if(Pe(o,n,0,c,.197,2.063,.084,.41),Pe(o,s,0,c-.022,.413,2.127,.031,.031),t==="library")for(let l=0;l<13;l++){let u=.306+.203*Math.sin(l*7.97)**2,h=(l-6)*.142;Pe(o,Pt([5338753,11093809,12683316,5133955,10375494][(l+a)%5]),h,c+u/2+.046,.226,.14,u,.245),Pe(o,s,h,c+u*.84,.354,.122,.032,.012)}else for(let l=0;l<4;l++){let u=(l-1.5)*.455;if(un(o,s,u,c+.066,.24,.225,.056,1,10),t==="pier")if(a===0){let h=Pt(l%2?2651780:5413808);un(o,h,u,c+.219,.246,.113,.25,.96,9),un(o,h,u,c+.379,.246,.109,.071,.41,9),un(o,s,u,c+.445,.246,.048,.083,1,8),un(o,s,u,c+.21,.246,.115,.117,1,9)}else{let h=Pt(l%2?13977652:2319770);is(o,h,u,c+.289,.27,.146,.055);for(let f=0;f<4;f++){let d=f*$t*.5;Pe(o,s,u+.146*Math.cos(d),c+.289+.146*Math.sin(d),.27,.103,.077,.11).rotation.z=d}}else if(t==="market"){let h=Pt([16670800,5029273,16759878,13465769][l]);if(a===0)Zt(o,h,u,c+.234,.256,.171,.171,.171),is(o,s,u,c+.234,.256,.169,.017).rotation.x=.91;else{let f=hn(o,u,c+.28,.291);Zt(f,h,0,0,0,.166,.144,.125);for(let d of[-1,1])Zt(f,h,d*.116,.119,0,.072,.084,.057,!0),Zt(f,n,d*.059,.011,.121,.019,.022,.013,!0);Zt(f,s,0,-.046,.122,.065,.046,.025),Zt(f,n,0,-.03,.146,.024,.016,.009,!0)}}else if(a===0){Zt(o,Pt(12541729),u,c+.225,.25,.223,.154,.136);for(let h=-1;h<=1;h++)Zt(o,Pt(16759367),u+h*.093,c+.312,.314,.032,.055,.059,!0).rotation.z=-.42}else un(o,Pt(l%2?16294246:16093602),u,c+.165,.238,.142,.168,1.17,9),Zt(o,s,u,c+.278,.238,.165,.116,.16),Zt(o,Pt(15218482),u,c+.388,.238,.054,.068,.049,!0)}}J_(i,e,2.339,Pt(t==="market"?2198659:t==="pier"?3434136:t==="library"?5010319:15967539),r)}function K_(i,e,t,n,s){let r=ns("hours",16777215,(o,a)=>{Ro(o,["#f2d8a7","#fff8d7","#f3c994"]),o.translate(256,256);for(let c=0;c<12;c++)yi(o,"#60403c",16,0,-202,0,-170),o.rotate($t/6);yi(o,"#5e453c",26,-81,-117,0,0,128,-61),o.fillStyle="#a15a3d",o.beginPath(),o.arc(0,0,25,0,Ks),o.fill()},{emissive:16758631,emissiveIntensity:.82});ri(i,new pi(.563,24),r,0,e,t),is(i,n,0,e,t,.614,.085),is(i,s,0,e,t+.033,.548,.036)}function j_(i,e,t,n,s,r,o,a,c){un(i,s,e,6.78*.5,t,n,6.78,1,16);for(let h of[.34,3.025,5.1,6.78-.228,6.78])un(i,o,e,h,t,n*1.063,.152,1,16);for(let h=0;h<8;h++){let f=h*$t/4,d=hn(i,e+Math.sin(f)*n,5.907,t+Math.cos(f)*n,f);Pe(d,o,0,0,-.019,.55,1.1,.083),Cr(d,Cs("warm"),0,0,.03,.395,.964),Pe(d,o,0,0,.046,.05,.982,.042),Pe(d,o,0,.095,.046,.442,.047,.056)}un(i,a,e,6.78+.105,t,n*1.288,.067,1,16);for(let h=0;h<7;h++){let f=n*1.326*(7-h)/7;un(i,r,e,6.78+.32+h*.34,t,f,.395,(6-h)/(7-h),16)}un(i,a,e,6.78+2.77,t,.045,.869),Zt(i,a,e,6.78+2.573,t,.145);let u=hn(i,e+.382,6.78+3.02,t);Pe(u,Pt(15294273),0,0,0,.702,.383,.034),Zt(u,c,-.099,0,.033,.081,.081,.02);for(let h=0;h<2;h++)Pe(u,Pt(15294273),.385,h?.103:-.103,0,.242,.187,.034).rotation.z=h?.11:-.11}function Fp(i,e,t,n,s){let r=Pt(13264194),o=Pt(9652273);un(i,r,e,t+.247,n,.216,.47,1.41),un(i,o,e,t+.461,n,.327,.09);let a=.46+s()*.354;for(let c=0;c<6;c++){let l=c*Ks/6;Zt(i,Pt(c%2?7251270:4950864),e+.142*Math.sin(l),t+.517+a*.31,n+.134*Math.cos(l),.183,a*.628,.192,!0).rotation.set(Math.cos(l)*.561,0,-Math.sin(l)*.561),Zt(i,Pt(c%2?16764241:16741493),e+.206*Math.sin(l),t+.439+a*.944,n+.206*Math.cos(l),.091,.083,.093,!0)}}function Q_(i,e){let{trim:t,gold:n,cream:s,r,light:o,tile:a}=e,c=Cs("leaf"),l=Pt(8766908),u=Pt(2582383),h=4.886;Pe(i,ka(),0,.418,-3,7.42,.836,5.7),Pe(i,c,0,1.929,-3,7.29,3.189,5.57);for(let d of[-1,1]){let g=hn(i,0,0,d>0?-.106:-5.894,d>0?0:$t);for(let p=-4;p<=4;p++)Pe(g,t,p*.91,1.84,0,.118,3.68,.163),Pe(g,s,p*.91,3.34,.018,.181,.16,.194),p!==4&&(Cr(g,c,(p+.5)*.91,2.14,-.018,.915,2.594),Pe(g,l,(p+.5)*.91,2.168,0,.046,2.596,.067));for(let p of[.842,2.469,3.477])Pe(g,t,0,p,.017,7.452,.11,.136),Pe(g,s,0,p+.051,.043,7.52,.057,.17);let _=hn(i,d*3.687,0,-3,d*$t/2);for(let p=-3;p<=3;p++)Pe(_,t,p*.95,1.76,0,.11,3.573,.16),p<3&&Cr(_,c,(p+.5)*.95,2.14,-.017,.967,2.6);for(let p of[.823,2.458,3.469])Pe(_,t,0,p,0,5.764,.122,.193);let x=hn(i,d*2.59,4.087,-3,d*$t/2),m=hn(x);m.rotation.x=-.994,Pe(m,c,0,0,0,6.042,2.835,.146);for(let p=-4;p<=4;p++)Pe(m,t,p*.75,0,.048,.075,2.944,.157);for(let p of[-1.391,-.21,1.391])Pe(m,t,0,p,.069,6.157,.104,.165);let b=hn(g,d*2.579,3.52,.012),y=new Wn;y.moveTo(-d*1.149,0),y.lineTo(d*1.059,0),y.lineTo(-d*1.149,1.366),y.closePath(),ri(b,new Zi(y),l),Co(b,u,[-d*1.149,1.366,.023],[d*1.125,0,.023],.143)}Pe(i,c,0,2.515,-2.874,3.23,5.03,5.728),sh(i,a,h,3.253,5.79,1.648,l,t,n);for(let d of[-1,1])Pe(i,t,d*1.582,2.467,.09,.192,4.982,.245),Pe(i,s,d*1.582,.391,.103,.315,.782,.391),Pe(i,s,d*1.582,4.77,.125,.31,.221,.32),Fp(i,2.57*d,.02,.332,r),rh(i,2.708*d,.69,.032,1.77,r),Np(i,1.59*d,2.013,o);Pe(i,t,0,1.61,.024,2.907,3.221,.076),Lp(i,Pt(4499589),t,s,n,"greenhouse"),oh(i,0,4.094,.141,.62,s,Cs("warm")),Up(i,"greenhouse","Glasshouse lab",3.088,3.963,t,n);let f=hn(i,0,h+.138,.123);ri(f,new pi(.604,20,0,$t),Cs("warm")),is(f,n,0,0,.028,.622,.046,$t);for(let d=1;d<6;d++){let g=d*$t/6;Co(f,t,[0,0,.034],[.606*Math.cos(g),.606*Math.sin(g),.034],.035)}for(let d of[-1,1])Pe(i,t,d*2.291,3.7,-.054,.047,.859,.084),Pe(i,t,d*1.937,3.962,-.054,.042,.994,.089);for(let d=-3;d<=3;d++)un(i,n,0,h+1.99,d*.91-2.865,.041,.58),Zt(i,n,0,h+2.287,d*.91-2.865,.082,.082,.082,!0)}function Bp(i){let e=new Ct;e.name=i+" facade";let[t,n,s,r,o]={bakery:[14573622,16763780,8929581,2392188,"Sunrise bakery"],library:[4217743,16769709,4146271,9982255,"Harbor library"],home:[12732203,16772552,7815466,4488619,"Hill cottages"],pier:[3430266,14065257,6700333,1665409,"Penguin pier"],market:[12076602,16757393,9324601,3839890,"Pawprint market"],greenhouse:[3780002,10410419,2645339,3377268,"Greenhouse"]}[i],a=Dp(343+r),c=X_(n),l=W_(s),u=q_(t),h=Pt(16768938),f=ns("brass",15969590,null,{metalness:.23,roughness:.44}),d=ns("lamp",16773033,null,{emissive:16757833,emissiveIntensity:3.5});if(i==="greenhouse")return Q_(e,{r:a,wall:c,trim:l,cream:h,gold:f,light:d,tile:u}),e;let g=i==="library",_=i==="bakery",x=i==="home",m=i==="pier"?3.61:i==="market"?4.11:x?3.57:g?5.94:4.91,b=7.286,y=5.748;Pe(e,c,0,m*.5,-y*.5,b,m,y);for(let p of[1,-1]){let M=hn(e,0,0,p>0?0:-y,p>0?0:$t);Pe(M,ka(),0,.22,.029,b+.125,.46,.139),Pe(M,l,0,.485,.048,b+.16,.104,.147);for(let T of[-1,1])Pe(M,l,T*(b*.5-.049),m*.5,.018,.17,m,.176),Pe(M,l,T*1.067,1.459,.041,.132,2.918,.127),p<0&&Eo(M,T*2.238,1.59,1.36,1.495,l,h,a,"sky");let v=hn(e,p*b*.5,0,-y*.5,p*$t*.5);Pe(v,ka(),0,.22,.02,y,.461,.108),Pe(v,l,0,.482,.04,y,.117,.117),Pe(v,l,0,m-.108,.026,y,.18,.135),Pe(v,l,0,1.453,.043,.135,2.903,.124);for(let T of[-1,1])Eo(v,T*1.376,1.621,1.364,1.48,l,h,a,T>0?"warm":"sky"),m>4&&Eo(v,T*1.376,m-1.155,.942,1.213,l,h,a,T<0?"warm":"sky");m>4&&Pe(v,l,0,2.813,.029,y,.163,.156)}if(g){sh(e,u,m,b,y,3.271,c,l,f),j_(e,3.061,-1.518,.889,c,u,l,f,d),oh(e,0,m+.963,.108,.81,l,Cs("warm"));for(let p=-1;p<=1;p++)Eo(e,p*2.195,4.535,1.45,1.808,l,h,a,"warm");for(let p of[-1,1]){Pe(e,l,p*1.074,4.383,.079,.154,2.93,.212);for(let M=0;M<3;M++){let v=p*(.824+M*.763);Pe(e,l,v,m+.176,.034,.124,.923,.103)}Pe(e,l,p*2.5,m+.468,.019,.121,.966,.17).rotation.z=p*.79}Pe(e,l,0,m+2.463,.041,.167,1.477,.111),Pe(e,f,0,3.186,.053,b+.18,.076,.091),Pe(e,l,0,3.562,.359,6.609,.141,.817),Pe(e,f,0,3.559,.77,6.673,.053,.035),Pe(e,l,0,4.049,.706,6.56,.074,.087);for(let p=-14;p<=14;p++){let M=p*.23;Pe(e,l,M,3.818,.703,.038,.451,.038),p%7===0&&(Pe(e,l,M,3.871,.703,.091,.562,.095),Zt(e,f,M,4.169,.703,.071,.097,.071,!0))}for(let p of[-1,1])Pe(e,l,p*3.22,4.049,.356,.079,.074,.703),Co(e,l,[p*2.901,3.009,.083],[p*2.901,3.496,.683],.097)}else{let p=hn(e,b*.5,0,-y*.5,$t/2),M=x?-1.64:0,v=x?2.34:2.045,T=x?3.746:3.038;sh(p,u,m,y,b,x?2.838:2.243,c,l,h,{x:M,r:T*.5});let E=hn(e,M,0,.112);if(Pe(E,c,0,m-.199,-v*.5,T,.412,v),sh(E,u,m,T,v,x?2.237:1.855,c,l,h),Pe(E,l,0,m-.168,.033,T,.361,.125),_){K_(E,m+.684,.12,l,f);for(let S of[-1,1]){Eo(e,S*2.39,3.819,1.168,1.205,l,h,a,S<0?"warm":"sky");for(let w of[-1,1]){Pe(e,Pt(3709843),S*2.39+w*.797,3.8,.112,.312,1.305,.095);for(let N of[3.425,4.16])Pe(e,l,S*2.39+w*.797,N,.17,.303,.071,.054)}}Pe(e,l,0,4.064,.065,2.538,.163,.118);for(let S of[-1,1])Pe(e,l,S*.91,4.044,.095,.146,1.725,.145)}else{if(i==="market"){ri(e,new pi(.806,32),h,0,4.546,.501),is(e,f,0,4.546,.49,.787,.057),Zt(e,l,0,4.357,.523,.404,.287,.059);for(let S of[-1,1])for(let w of[0,1])Zt(e,l,S*(.184+w*.297),4.918-.198*w,.53,.126,.181,.047).rotation.z=-S*.32}else oh(E,0,m+.77,.095,.601,l,Cs("warm"));i!=="market"&&rh(E,0,m+.051,.228,1.289,a);for(let S of[-1,1])Pe(E,l,S*.931,m+.371,.034,.131,.899,.162)}Z_(e,x?2.31:-2.495,m+3.117,-3.337)}Pe(e,l,0,2.823,.074,b+.247,.191,.176);for(let p of[-1,1]){if(Np(e,1.064*p,1.99,d),x){Eo(e,p*2.342,1.671,1.371,1.521,l,h,a,p<0?"warm":"sky");for(let M of[-1,1]){Pe(e,Pt(4815252),p*2.342+M*1.013,1.664,.112,.39,1.631,.11);for(let v=0;v<8;v++)Pe(e,Pt(7909829),p*2.342+M*1.013,1.01+.183*v,.169,.317,.08,.039)}rh(e,p*2.345,.654,.226,1.781,a)}else $_(e,p*2.355,i,l,h,d);for(let M=0;M<3;M++){let v=p*(3.414-.232*M);Pe(e,l,v,2.861,.088,.088,.317,.321)}Fp(e,p*3.481,0,.343,a)}if(Lp(e,Pt(r),l,h,f,i),Up(e,i,o,x?2.977:3.023,x?3.17:3.85,l,f),_)for(let p of[-1,1]){let M=hn(e,p*.344,4.021,.218);Zt(M,Pt(15304483),0,0,0,.152,.513,.142).rotation.z=-p*.53;for(let v=-1;v<=1;v++)Zt(M,h,p*v*.091,v*.172,.116,.12,.033,.039).rotation.z=-p*.38}return e}var Ha=new q;function Li(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ha.copy(e),Ha[n]=0,Ha.normalize();let l=.5*o/(o+a),u=1-Ha.angleTo(i)/c;return Math.sign(Ha[t])===1?u*l:a/(o+a)+l+l*(1-u)}var js=class i extends cn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new q,l=new q,u=new q(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new q,x=.5/o;for(let m=0,b=0;m<h.length;m+=3,b+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),d[b+0]=Li(_,l,"z","y",r,n),d[b+1]=1-Li(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[b+0]=1-Li(_,l,"z","y",r,n),d[b+1]=1-Li(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[b+0]=1-Li(_,l,"x","z",r,e),d[b+1]=Li(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[b+0]=1-Li(_,l,"x","z",r,e),d[b+1]=1-Li(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[b+0]=1-Li(_,l,"x","y",r,e),d[b+1]=1-Li(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[b+0]=Li(_,l,"x","y",r,e),d[b+1]=1-Li(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Op(i,e=!0){let t=new Ct,n=Math.PI,s=2*n,r=i==="bakery",o=i==="greenhouse",a=i==="library",c=i==="home",l={pier:2260116,market:11355458,bakery:12012355,library:2185080,greenhouse:2720360,home:3178384}[i],u={pier:10344671,market:15983275,bakery:16766629,library:15973494,greenhouse:14478794,home:16372649}[i],h=7289130,f=12679490,d=4400954,g=9588783,_=16770740,x=16774361,m=15970373,b=12550968,y=13387839,p=4094099,M=2460028,v=3747129,T=374;function E(){return T=Math.imul(T,1664525)+1013904223>>>0,T/4294967296}function S(I){return I[Math.floor(E()*I.length)]}function w(I,k=0,D=0,U=0,O=0){let ne=new Ct;return I.add(ne),ne.position.set(k,D,U),ne.rotation.y=O,ne}function N(I,k,D){let U=document.createElement("canvas");U.width=I,U.height=k,D(U.getContext("2d"),I,k);let O=new di(U);return O.colorSpace=bn,O.anisotropy=4,O}function B(I={}){return new Ut({vertexColors:!0,roughness:.79,...I})}let X=B(),J=B({metalness:.32,roughness:.29}),Q=B({roughness:.22}),W=new ln({vertexColors:!0}),fe=B({emissive:16755771,emissiveIntensity:.55}),G=B({roughness:.48,map:N(256,128,(I,k,D)=>{I.fillStyle="#fff8ec",I.fillRect(0,0,k,D);for(let U=0;U<312;U++){let O=E()*D;I.strokeStyle="rgba(88,43,13,"+(.045+E()*.075)+")",I.lineWidth=.2+E()*1.45,I.beginPath(),I.moveTo(0,O),I.bezierCurveTo(90,O+E()*6,165,O-E()*7,k,O),I.stroke()}for(let U=1;U<5;U++)I.strokeStyle="rgba(38,11,3,.065)",I.strokeRect(U,U,k-2*U,D-2*U)})}),le=B({map:N(512,256,(I,k,D)=>{let U=I.createLinearGradient(0,0,0,D);for(let[O,ne]of[[0,"#96717a"],[.22,"#bf8f78"],[.35,"#edcda9"],[.6,"#fff6e6"],[.88,"#bb9487"],[1,"#674958"]])U.addColorStop(O,ne);I.fillStyle=U,I.fillRect(0,0,k,D);for(let O=0;O<D;O+=16)for(let ne=O%32?8:0;ne<k;ne+=16)I.fillStyle="#7536331a",I.beginPath(),I.moveTo(ne-4,O),I.lineTo(ne,O-6),I.lineTo(ne+4,O),I.lineTo(ne,O+6),I.fill(),I.fillStyle="#fffbea47",I.beginPath(),I.arc(ne,O,1.9,0,s),I.fill();for(let O=0;O<4700;O++)I.fillStyle=E()>.42?"#fcffff2d":"#43203212",I.fillRect(E()*k,E()*D,E()*3,E()*1.32);for(let O of[0,170,342,512]){let ne=I.createLinearGradient(O-42,0,O+42,0);for(let[ae,Me]of[[0,0],[.5,.49],[1,0]])ne.addColorStop(ae,"rgba(38,16,37,"+Me+")");I.fillStyle=ne,I.fillRect(O-42,0,84,D)}})}),Te=new ln({vertexColors:!0,transparent:!0,blending:mr,depthWrite:!1,side:on,map:N(128,128,I=>{let k=I.createRadialGradient(64,64,0,64,64,64);for(let[D,U]of[[0,1],[.14,.72],[.29,.31],[.58,.087],[1,0]])k.addColorStop(D,"rgba(255,235,201,"+U+")");I.fillStyle=k,I.fillRect(0,0,128,128)})}),Le=new ln({vertexColors:!0,transparent:!0,depthWrite:!1,map:N(64,64,I=>{let k=I.createRadialGradient(32,32,4,32,32,32);k.addColorStop(0,"rgba(42,15,17,.46)"),k.addColorStop(1,"rgba(73,28,16,0)"),I.fillStyle=k,I.fillRect(0,0,64,64)})});function ze(I,k,D,U,O,ne,ae,Me=16777215){return He(I,new ti(O,ne),k,D,U,Me,ae)}function He(I,k,D,U,O,ne,ae=X){let Me=new mt(k,ae);return Me.userData.tint=ne,Me.position.set(D,U,O),I.add(Me),Me}function Se(I,k,D,U,O,ne,ae,Me,Be){return He(I,new cn(O,ne,ae),k,D,U,Me,Be)}function Qe(I,k,D,U,O,ne,ae,Me,Be=G){let it=new js(O,ne,ae,2,.043);return it.setIndex(Array.from({length:it.attributes.position.count},(P,z)=>z)),He(I,it,k,D,U,Me,Be)}function F(I,k,D,U,O,ne,ae,Me,Be,it=10){let P=He(I,new rn(1,it,Math.max(5,it>>1)),k,D,U,Me,Be);return P.scale.set(O,ne,ae),P}function V(I,k,D,U,O,ne,ae,Me,Be,it=12){return He(I,new zt(O,ne,ae,it),k,D,U,Me,Be)}function Y(I,k,D,U,O,ne,ae,Me=J,Be=s){return He(I,new Mn(O,ne,5,28,Be),k,D,U,ae,Me)}function de(I,k,D,U,O,ne=X){let ae=new q(...D).sub(new q(...k)),Me=new q(...k).addScaledVector(ae,.5),Be=V(I,Me.x,Me.y,Me.z,U,U,ae.length(),O,ne,7);return Be.quaternion.setFromUnitVectors(new q(0,1,0),ae.normalize()),Be}function ue(I,k,D,U,O,ne){ze(I,k,D,U,O,ne,Le).rotation.x=-n/2}function Ce(I,k,D,U,O,ne){ze(I,k,D,U,O,ne,Le)}function Oe(I,k,D,U,O,ne,ae,Me){let Be=O/2,it=ne-Be,P=new Wn;P.moveTo(-Be,0),P.lineTo(Be,0),P.lineTo(Be,it),P.absarc(0,it,Be,0,n,!1),P.lineTo(-Be,0);let z=new Zi(P,16),$=z.attributes.uv;for(let ge=0;ge<$.count;ge++)$.setXY(ge,.5+$.getX(ge)/O,$.getY(ge)/ne);return He(I,z,k,D,U,Me,ae)}function C(I){let k=new Map;I.updateWorldMatrix(!0,!0);let D=I.matrixWorld.clone().invert();I.traverse(U=>{if(!U.isMesh)return;let O=U.geometry;O.applyMatrix4(new wt().multiplyMatrices(D,U.matrixWorld));let{position:ne,normal:ae}=O.attributes,Me=new Float32Array(ne.count*3),Be=new ft(U.userData.tint);for(let it=0;it<ne.count;it++){let P=ne.getY(it),z=ae.getY(it),$=U.material.isMeshBasicMaterial?1:(1-.37*Math.max(0,-z))*(1-.27*Math.max(0,1-P/.65))*(1-.25*Math.max(0,(P-3.7)/2));Me[it*3]=Be.r*$,Me[it*3+1]=Be.g*$,Me[it*3+2]=Be.b*($*.89+.11)}O.setAttribute("color",new Wt(Me,3)),k.has(U.material)||k.set(U.material,[]),k.get(U.material).push(O)}),I.clear();for(let[U,O]of k){let ne=new mt(es(O),U);ne.castShadow=!U.isMeshBasicMaterial,ne.receiveShadow=!U.isMeshBasicMaterial,I.add(ne);for(let ae of O)ae.dispose()}}let Z=w(t),te=new ln({vertexColors:!0,toneMapped:!1,map:N(1536,512,()=>{})});function j(I){let k=2105,D=()=>((k=Math.imul(k,1664525)+1013904223)>>>0)/4294967296,U=te.map.image,O=U.width,ne=U.height,ae=U.getContext("2d");function Me(P,z,$,ge){ae.beginPath(),ae.arc(P,z,$,0,s),ae.fillStyle=ge,ae.fill()}function Be(P,z,$,ge){let ye=ae.createRadialGradient(P,z,0,P,z,$);ye.addColorStop(0,ge),ye.addColorStop(1,"#ff9c6100"),Me(P,z,$,ye)}function it(P){let z=ae.createLinearGradient(0,0,0,ne);for(let[$,ge]of P)z.addColorStop($,ge);ae.fillStyle=z,ae.fillRect(0,0,O,ne)}it(I?[[0,"#273460"],[.22,"#6964ac"],[.39,"#e697a6"],[.56,"#ffc47d"],[.75,"#736890"],[1,"#283961"]]:[[0,"#56b9e6"],[.36,"#aff2ff"],[.55,"#fff5cc"],[.76,"#55bfda"],[1,"#298ea5"]]);for(let P=0;P<125;P++)Me(D()*O,D()*164,D()*1.35,"#fffdec8a");for(let P=0;P<17;P++){let z=D()*O,$=60+D()*157;for(let ge=0;ge<19;ge++)Me(z+D()*123-60,$+Math.sin(ge)*7,D()*25+3,I?"#e598ae33":"#fff9e94c");for(let ge=0;ge<20;ge++)Me(z+D()*164-82,$+Math.sin(ge)*11-9,D()*27+6,I?"#62599643":"#fff9e946")}Be(716,223,179,"#ffe794e5"),Be(716,223,62,"#ffffd8"),Me(716,223,18,"#fffeed");for(let P=0;P<3;P++){ae.beginPath(),ae.moveTo(0,355);for(let z=0;z<=O;z+=3)ae.lineTo(z,241+37*P+16*Math.sin(z*.014+P*2)+12*Math.cos(z*.028+P)+D()*4);ae.lineTo(O,355),ae.fillStyle=(I?["#b3758e","#83618a","#554e76"]:["#a1cddb","#80bdaa","#5b9e7f"])[P],ae.fill()}for(let P=0;P<960;P++){let z=D()*153+356,$=D()*O;ae.fillStyle=Math.abs($-716)<(z-300)*D()*.4?"#ffe7a28c":"#fffaff36",ae.fillRect($,z,D()*37+2,D()*2+.35)}for(let P=0;P<O;P+=31+D()*62){if(Math.abs(P-730)<72)continue;let z=323+D()*15,$=22+D()*34;ae.fillStyle=I?"#504469":"#e2b680",ae.fillRect(P,z,$,355-z),ae.fillStyle=I?"#303362":"#ba6a44",ae.beginPath(),ae.moveTo(P-5,z),ae.lineTo(P+$*.5,z-$*.51),ae.lineTo(P+$+5,z),ae.fill(),ae.fillRect(P+3,z-$*.49,5,$*.46);for(let ge=0;ge<3;ge++){let ye=P+(ge+.5)*$/3;if(ae.fillStyle=I?"#ffe9aa":"#407797",ae.fillRect(ye-2,z+5,4,7),I){Be(ye,z+9,14,"#ffad55a6"),ae.fillStyle="#ffc98e5a";for(let Ee=0;Ee<10;Ee++)ae.fillRect(ye-5+D()*8,364+D()*59,D()*12,1.36)}}}for(let P=0;P<16;P++){let z=P*116+D()*54,$=89+D()*155;if(Math.abs(z-762)<169)continue;let ge=420+D()*42;ae.fillStyle=I?"#332f4b":"#54413f",ae.fillRect(z-4,ge-$,7,$);for(let ye=0;ye<135;ye++){let Ee=D();Me(z+(D()-.5)*124*(.51+Ee*.96),ge-$+Ee*$*.37,D()*25+7,(I?["#22304e","#383857","#384366","#2f3353"]:["#67a56a","#80ad58","#628951","#90b959"])[Math.floor(D()*4)])}}for(let P=0;P<450;P++){let z=D()*O,$=450+24*Math.sin(z*.014)+D()*98;Me(z,$,D()*15+4,I?"#2b3753":"#69a650"),P%5===0&&Me(z,$,D()*3+1,P%2?"#ffc580":"#fd9aa3")}ae.fillStyle="#ffeedc16";for(let P=0;P<19;P++){let z=D()*O,$=D()*34;ae.beginPath(),ae.moveTo(z,0),ae.lineTo(z+$,0),ae.lineTo(z+$-210,ne),ae.lineTo(z-210,ne),ae.fill()}if(I)for(let P=0;P<420;P++){let z=D()*O,$=D()*ne;Me(z,$,D()*2+.6,"#13214b3f"),Me(z,$+1,1,"#fff9e276")}te.map.needsUpdate=!0}function H(I,k,D,U,O,ne){let ae=Oe(I,k,D,U,O,ne,te,16777215).geometry.attributes.uv,Me=(I===he?.5:I===R?.192:I===A?.808:.032)+k*.09;for(let Be=0;Be<ae.count;Be++){let it=Me+(ae.getX(Be)-.5)*.312;ae.setX(Be,it-Math.floor(Me-.156))}}te.map.wrapS=Qn;function oe(I,k,D,U,O){let ne=U*.5,ae=D+O-ne;Ce(I,k,D-.185,.025,U*1.69,.84),Oe(I,k,D-.09,.026,U+.24,O+.22,X,h),H(I,k,D,.049,U,O),Y(I,k,ae,.09,ne,.095,o?M:g,G,n),Y(I,k,ae,.151,ne-.054,.018,m,J,n);for(let Me of[-1,1])Se(I,k+Me*ne,(ae+D)/2,.09,.141,ae-D,.151,g,G),de(I,[k,ae,.115],[k+Me*ne*.7,ae+ne*.7,.115],.024,f);Se(I,k,D+O*.5,.106,.06,O,.069,f,G);for(let Me of[1,.52])Se(I,k,D+(ae-D)*Me,.105,U,.068,.065,f,G);Se(I,k,D-.042,.12,U+.48,.13,.412,f,G),Se(I,k,D-.125,.12,U+.33,.06,.31,h,G)}function se(I,k,D,U,O,ne,ae=l){Ce(I,k,D-.125,U-.1,O*1.5,1.43),Se(I,k,D,U,O,.546,.16,f,G);let Me=N(768,124,(Be,it,P)=>{Be.fillStyle="#"+ae.toString(16).padStart(6,"0"),Be.fillRect(0,0,it,P),Be.strokeStyle="#ffd892",Be.lineWidth=4,Be.strokeRect(6,6,it-12,P-12),Be.fillStyle="#fff4c8",Be.font='bold 78px Georgia, "Noto Serif", serif',Be.textBaseline="middle",Be.textAlign="center",Be.fillText(ne,it/2,P*.49,it-65)});ze(I,k,D,U+.082,O-.08,.478,B({map:Me}));for(let Be of[-1,1])F(I,k+Be*(O*.5-.122),D,U+.101,.04,.04,.023,m,J)}function me(I,k,D,U,O,ne=!0){ue(I,k,D+.008,U,3.2*O,2.8*O),V(I,k,D+O*.57,U,O*.9,O*.66,O*1.13,S([14053959,5347222,14783573]),X),V(I,k,D+O*1.07,U,O,O,O*.28,13992785),V(I,k,D+O*1.23,U,O*.85,O*.85,.03,h);for(let ae=0;ae<8;ae++){let Me=w(I,k,D+O*1.22,U,ae*2.4),Be=O*(.42+E()*.42),it=O*(.6+E()*.65);F(Me,0,it*.61,Be,O*.368,it,O*.172,S([4816701,6661701,10403137,3243092]),X,7).rotation.x=.32+E()*.68}if(ne)for(let ae=0;ae<3;ae++){let Me=k+(E()-.5)*O*1.32,Be=D+O*(2.48+E()*.8);de(I,[k,D+O,U],[Me,Be,U],O*.049,6593359);let it=S([16741719,16770975,16749484,16759621]);for(let P=0;P<5;P++)F(I,Me+O*.22*Math.cos(P*s/5),Be+O*.22*Math.sin(P*s/5),U,O*.16,O*.16,O*.115,it,X,6);F(I,Me,Be,U+.03,O*.15,O*.15,O*.15,m)}}let Ae=B({map:N(1024,1024,(I,k,D)=>{I.fillStyle="#573125",I.fillRect(0,0,k,D);for(let U=0;U<28;U++){let O=-E()*247;for(;O<k;){let ne=167+E()*146,ae=U*D/28,Me=D/28;I.fillStyle=S(o?["#c1bc9a","#d3c798","#d6ccae","#efdbaf"]:["#b7764a","#c18052","#bc8052","#d19563","#cc8252"]),I.fillRect(O,ae,ne-1,Me-1.2),I.fillStyle="#ffeaca63",I.fillRect(O,ae,ne-1,1.2);for(let Be=0;Be<26;Be++)I.fillStyle=S(["#ffeca617","#7d351812"]),I.fillRect(O+E()*ne*.7,ae+E()*Me,ne*.3*E(),E()*2);O+=ne}}I.save(),I.transform(1,.21,-.39,1,0,0),I.fillStyle="#fff1a32e",I.shadowColor="#ffde85",I.shadowBlur=23;for(let U=0;U<3;U++)for(let O=0;O<3;O++)I.fillRect(108+U*145,40+O*85,133,78);I.restore();for(let U of[311,713]){let O=I.createRadialGradient(U,329,1,U,329,281);O.addColorStop(0,"#ffe5a7b3"),O.addColorStop(.41,"#ffcc7745"),O.addColorStop(1,"#ee994300"),I.fillStyle=O,I.fillRect(0,0,k,D)}for(let U=0;U<4;U++){let O=I.createLinearGradient(0,0,0,102);O.addColorStop(0,"rgba(46,17,20,.52)"),O.addColorStop(1,"rgba(65,22,22,0)"),I.fillStyle=O,I.fillRect(0,0,k,102),I.translate(k,0),I.rotate(n/2)}})});Ae.roughness=.417,Ae.bumpMap=Ae.map,Ae.bumpScale=.026,ze(Z,0,0,0,10.06,10.06,Ae).rotation.x=-n/2;let he=w(Z,0,0,-5),R=w(Z,-5,0,0,n/2),A=w(Z,5,0,0,-n/2);for(let I of[he,R,A]){ue(I,0,.004,.456,18.3,1.968),Se(I,0,2.96,-.11,10.12,6,.22,u,le);for(let k=0;k<30;k++)Se(I,(k-14.5)/3,.46,.045,.327,.92,.093,o?M:g,G);for(let k of[.08,.9,4.31,5.71])Se(I,0,k,.092,10,.15,.16,h,G);for(let k of[-4.87,-1.7,1.7,4.87]){Se(I,k,2.97,.051,.202,5.94,.251,o?M:h,G);for(let D of[1.046,4.111])Se(I,k,D,.085,.292,.164,.263,g,G),Se(I,k,D+.025,.098,.307,.027,.278,b,J)}if((I!==he||!r)&&oe(I,0,1.11,2.61,2.97),o)for(let k of[-1,1])oe(I,k*3.29,1.11,2.49,2.97)}let ie=w(t);t.userData.rafters=ie;for(let I=-2;I<=2;I++){Se(ie,0,4.45,2*I,10,.207,.182,o?M:h,G);for(let k of[-1,1])de(Z,[4.82*k,3.49,I*2],[3.88*k,4.44,2*I],.087,g,G)}for(let I=0;I<20;I++)Se(Z,(I-9.5)/2,5.38,0,.497,.09,10,o?12578814:f,o?W:G);function pe(I,k,D){V(Z,I,(5.39+D)/2,k,.018,.018,5.39-D,v),V(Z,I,D+.08,k,.12,.383,.286,l,J,16),Y(Z,I,D-.052,k,.372,.031,m).rotation.x=n/2,F(Z,I,D-.137,k,.181,.182,.181,16775118,W,18),V(Z,I,D-.065,k,.353,.338,.032,16767091,W,20);for(let U=0;U<20;U++){let O=U*s/20;F(Z,I+.302*Math.cos(O),D+.049,k+.302*Math.sin(O),.018,.029,.018,16772238,W,6)}ze(Z,I,D-.161,k+.192,1.88,1.79,Te,16756300),V(Z,I,D+.255,k,.057,.091,.123,m,J)}pe(-1.96,-1.81,3.43),pe(1.96,-1.81,3.43);let we=w(Z,0,0,5,n);ze(we,0,2.79,0,10,5.59,le,u),ze(we,0,.43,.01,10,.86,G,g),Oe(we,0,0,.02,2.14,3.03,G,h),H(we,0,0,.034,1.89,2.86),ze(we,0,3.19,.02,10,.16,G,h);for(let I of[-3.4,-1.24,1.24,3.4])ze(we,I,2.68,.021,.2,5.36,G,h);for(let I of[-2.36,2.36])H(we,I,1.22,.034,1.54,1.82);let ve=w(t,0,0,-1.5);ve.userData.action="play:"+i;let Je=B({roughness:.54,map:N(768,448,(I,k,D)=>{for(let U=0;U<8;U++){let O=U*56;I.fillStyle=S(["#cd8654","#c5804c","#ce905d","#ca8d5a"]),I.fillRect(0,O,k,56);for(let ne=0;ne<73;ne++){I.strokeStyle=S(["#682a1513","#692a130e","#ffeec929"]);let ae=O+1+E()*54;I.beginPath(),I.moveTo(0,ae),I.bezierCurveTo(E()*460,ae+E()*10,590,ae-E()*10,k,ae),I.stroke()}I.fillStyle="#712c1e95",I.fillRect(0,O,k,2.6),I.fillStyle="#ffe7a675",I.fillRect(0,O+2.6,k,1.2)}for(let U of[12,19])I.strokeStyle=U===12?"#76412f":"#f3c775",I.lineWidth=U===12?4:2,I.strokeRect(U,U,k-2*U,D-2*U);for(let U of[29,k-29])for(let O of[29,D-29])I.save(),I.translate(U,O),I.rotate(n/4),I.fillStyle="#82472f",I.fillRect(-9,-9,18,18),I.fillStyle="#ffda89",I.fillRect(-6,-6,12,12),I.restore()})});Qe(ve,0,.83,0,4,.14,2.4,13942189,Je),Qe(ve,0,.741,0,3.91,.044,2.32,b,J),Se(ve,0,.599,0,3.72,.263,2.15,l,G);for(let I of[-1.7,1.7])for(let k of[-.941,.941]){V(ve,I,.347,k,.12,.088,.695,h,G,8);for(let D of[.092,.448])V(ve,I,D,k,.128,.122,.062,b,J);ue(ve,I,.009,k,.72,.67)}for(let I=-1;I<=1;I++)Se(ve,1.168*I,.61,1.087,1.11,.232,.067,g,G),F(ve,1.168*I,.61,1.136,.06,.05,.037,m,J);ue(Z,0,.005,-1.5,6.42,4.5),ue(Z,0,.0054,-1.5,5.76,3.314);let De=new fo(16768954,10,8,2);De.position.set(-1.83,3.04,-1.65),t.add(De);let $e=new fo(16764051,6,7,2);$e.position.set(1.83,3.04,-1.65),t.add($e);let We;t.userData.setDusk=I=>{We!==!!I&&(We=!!I,j(We),De.intensity=We?13:9,$e.intensity=We?11:7,De.color.set(We?16764817:16772557),$e.color.set(We?16767658:16769469),Te.opacity=We?.74:.47)},t.userData.setDusk(e);function Ue(I,k){let D=w(I,k,0,.19);Se(D,0,1.78,.04,2.55,3.46,.1,h,G);for(let U of[-1,1])Se(D,1.24*U,1.815,.31,.11,3.6,.55,f,G),Se(D,1.24*U,1.815,.599,.073,3.54,.042,m,J),F(D,1.24*U,3.65,.32,.121,.166,.121,m,J);for(let U=0;U<=5;U++){let O=.23+U*.65;U<5&&(Ce(D,0,O+.447,.119,4.56,.516),ze(D,0,O+.5,.121,3.97,.77,Te,15829833),Se(D,0,O+.551,.557,2.29,.018,.053,16760176,W)),Se(D,0,O,.35,U===5?2.8:2.55,.096,.667,f,G),Se(D,0,O-.053,.61,2.51,.05,.086,g,G)}return ue(D,0,.006,.39,4.08,1.88),D}function ke(I,k,D,U,O,ne=.145){V(I,k,D+ne,U,ne,ne,ne*2,O,Q),V(I,k,D+2.07*ne,U,ne*1.07,ne*1.07,ne*.28,m,J),ue(I,k,D+.009,U,3*ne,2.76*ne),Se(I,k,D+ne,U+ne*.971,ne*1.03,ne*.85,.023,_),Se(I,k,D+ne,U+ne*1.07,ne*.63,.02,.013,y)}function st(I,k,D,U,O=0){if(ue(I,k,D+.008,U,.689,.528),O===1){V(I,k,D+.048,U,.14,.113,.125,10377269);for(let ne=0;ne<3;ne++)F(I,k+.018*ne,D+.129+.046*ne,U,.144-ne*.03,.078,.144-ne*.03,x);F(I,k+.041,D+.287,U,.041,.041,.041,y,Q)}else if(O===2)Y(I,k,D+.065,U,.115,.062,13069358,X).rotation.x=n/2,Y(I,k,D+.101,U,.114,.058,S([16221602,16764520,6896434]),Q).rotation.x=n/2;else{F(I,k,D+.126,U,.249,.158,.166,14978618);for(let ne=-1;ne<=1;ne++)F(I,k+ne*.112,D+.279-.024*Math.abs(ne),U,.022,.014,.087,16767651).rotation.y=-.38}}function et(I,k){let D=Ue(I,k);for(let U=0;U<5;U++){let O=-1.155;for(;O<1.025;){let ne=.09+E()*.141,ae=.297+E()*.241,Me=O+ne/2,Be=.28+.65*U,it=S([y,p,M,l,8995683,12019505,6526055,4863841,13797171]);Se(D,Me,Be+ae/2,.36,ne,ae,.41,it);for(let P of[.16,.79])Se(D,Me,Be+ae*P,.569,ne*.91,.018,.018,m);O+=ne+.016}}}function Xe(I,k,D){for(let U=0;U<17;U++){let O=U*.542-4.32,ne=Be=>k+.048*Be*Be;U<16&&de(I,[O,ne(O),D],[O+.542,ne(O+.542),D],.014,h);let ae=w(I,O,ne(O),D);ae.rotation.z=O*.096;let Me=new Wn;Me.moveTo(-.202,0),Me.lineTo(0,-.42),Me.lineTo(.202,0),Me.closePath(),He(ae,new Zi(Me),0,0,0,S([y,m,M,p,_]))}}function dt(I,k,D,U,O){let ne=w(I,k,D,.092);ne.scale.setScalar(U),Se(ne,0,1.47,.42,3.04,2.84,.781,11096375,G);for(let ae=0;ae<11;ae++){let Me=ae%2===0?5:6;for(let Be=0;Be<Me;Be++){let it=2.99/Me;Se(ne,-1.495+it*(Be+.5),.19+ae*.243,.811,it-.012,.225,.071,S([12476475,14188881,13199946,12210997]))}}Se(ne,0,2.884,.571,3.24,.16,1.051,f,G),Se(ne,0,2.748,.565,3.135,.081,.94,h,G),Oe(ne,0,.559,.86,2.206,1.81,X,v),Oe(ne,0,.616,.872,2.073,1.688,X,4006704),Y(ne,0,1.269,.905,1.114,.083,_,X,n);for(let ae=0;ae<13;ae++){let Me=(ae+.5)*n/13;Se(ne,1.211*Math.cos(Me),1.261+1.211*Math.sin(Me),.926,.227,.271,.161,ae%2?_:16764556).rotation.z=Me}for(let ae of[-1,1])Se(ne,ae*1.17,.88,.932,.249,.774,.2,_);if(Se(ne,0,.552,.857,2.794,.133,.552,v),O){ze(ne,0,.973,1.168,3.98,2.91,Te,16743703),ze(ne,0,.012,1.21,4.27,3.18,Te,16744743).rotation.x=-n/2;for(let ae=0;ae<18;ae++){let Me=(E()-.5)*1.69,Be=.151+E()*.58;F(ne,Me,.654+Be*.47,.933,.12,Be*.61,.104,ae%2?16682039:16759870,fe).rotation.z=Me*.29}for(let ae=0;ae<2;ae++)de(ne,[-.69,.639+.137*ae,1.03],[.69,.639+.137*(1-ae),1.036],.076,h)}else for(let ae=0;ae<3;ae++){ze(ne,0,.91+ae*.434,.89,3.57,.79,Te,16749366),Se(ne,0,.654+ae*.434,.97,1.85,.055,.325,b,J);for(let Me=-1;Me<=1;Me++)st(ne,Me*.565,.691+ae*.434,.993,ae%2)}}if(i==="market"||i==="pier"){let I=i==="pier";se(he,0,4.16,.55,3.98,I?"Penguin Pier":"Pawprint Market");for(let k of[R,he,A])for(let D of[-1,1]){let U=Ue(k,D*3.24);if(I)for(let O of[-1,0,1]){let ne=w(U,.771*O,1.59,.367,.182*D),ae=[M,y,p][O+1];Se(ne,0,.034,0,.41,.066,.18,h,G),F(ne,0,.112,0,.33,.079,.109,ae),Se(ne,0,.147,0,.584,.023,.143,_),V(ne,0,.328,0,.009,.014,.445,b);for(let Me of[-1,1]){let Be=new Wn;Be.moveTo(Me*.02,.179),Be.lineTo(Me*.259,.179),Be.lineTo(Me*.02,Me<0?.514:.434),He(ne,new Zi(Be),0,0,.018,Me===1?_:16766599,X)}Se(ne,.064,.531,0,.127,.052,.017,y)}for(let O=0;O<5;O++)for(let ne=-2;ne<=2;ne++){let ae=ne*.48,Me=.29+O*.65,Be=[M,y,m,p,7907897][(ne+2+O)%5];if(!(I&&O===2))if(O===4)me(U,ae,Me,.33,.116,!1);else if(I&&O===3){let it=w(U,ae,Me-.048,.31,.18*ne);V(it,0,.211,0,.132,.186,.341,ne%2===0?y:p,Q),V(it,0,.213,0,.155,.17,.082,_),Y(it,0,.444,0,.065,.016,b)}else if(I||O===0){Se(U,ae,Me+.2,.32,.46,.4,.45,g,G);for(let it of[-1,1])Se(U,ae+.19*it,Me+.2,.56,.054,.39,.034,f,G);Se(U,ae,Me+.2,.571,.28,.13,.04,_)}else O===2?ke(U,ae,Me,.32,Be):(F(U,ae,Me+.2,.34,.198,.198,.198,Be,Q),Y(U,ae,Me+.2,.34,.19,.024,_).rotation.x=n/2)}}for(let k of[-1,1]){let D=k*1.27;if(Se(he,D,.58,.58,1.33,1.16,.9,l,G),Se(he,D,1.18,.58,1.47,.106,1.04,f,G),I){Y(he,D,1.79,.66,.43,.113,y);for(let U=0;U<4;U++)F(he,D+.43*Math.cos(U*n/2),1.79+.43*Math.sin(U*n/2),.68,.13,.13,.127,x)}else me(he,D,1.24,.58,.34,!1)}}if(r){dt(he,0,0,1,!1),se(he,0,3.345,1.206,3.34,"Sunrise Bakery");for(let I of[-1,1]){let k=Ue(he,I*3.213);me(k,.046,3.547,.307,.147,!1);for(let D=0;D<5;D++){Se(k,0,.294+.65*D,.378,2.266,.041,.448,b,J);for(let U=-1.5;U<2;U++)st(k,U*.564,.318+.65*D,.368,(D+(I>0?1:0))%3)}for(let D of[R,A]){Se(D,I*3.22,.485,.65,2.62,.97,1.023,l,G),Se(D,I*3.22,1,.636,2.74,.122,1.193,_);for(let U=-1;U<=1;U++){let O=I*3.22+U*.85;Se(D,O,.499,1.178,.765,.797,.049,f,G),F(D,O,.77,1.24,.064,.064,.07,m,J),ke(D,O+.106,1.073,.452,S([_,x,y,M]),.192),st(D,O,1.083,.897,Math.floor(E()*3))}for(let U=0;U<2;U++){let O=2.116+U*.72;Se(D,I*3.22,O,.333,2.59,.085,.528,f,G);for(let ne=-2;ne<=2;ne++)ke(D,I*3.22+ne*.482,O+.044,.374,S([M,_,y,14516280]))}}me(he,I*1.177,2.98,.614,.151)}Xe(he,3.912,1.29)}if(a){for(let k of[R,A,he])for(let D of[-1,1])et(k,D*3.21);se(he,0,4.054,.486,3.06,"Harbor Library");let I=w(he,-2.737,0,1.073);I.rotation.x=-.146;for(let k of[-1,1])Se(I,k*.325,1.59,.097,.097,3.23,.08,g,G);for(let k=0;k<9;k++)Se(I,0,.21+.337*k,.11,.64,.052,.122,f,G);Se(he,0,.445,.496,3.221,.877,.836,l,G),Se(he,0,.918,.525,3.259,.124,.96,f,G);for(let k of[-1.08,.04])for(let D=0;D<4;D++){let U=w(he,k,1.047+D*.101,.654,E()*.442);Se(U,0,0,0,.47,.09,.388,S([M,y,l])),Se(U,0,0,.197,.442,.054,.03,_)}V(he,.969,1.116,.686,.123,.25,.29,b,J),F(he,.969,1.575,.686,.345,.345,.345,p,Q,18),Y(he,.969,1.575,.686,.4,.027,m).rotation.y=1.06;for(let k=0;k<9;k++){let D=E()*s,U=(E()-.5)*1.938;F(he,.969+.3*Math.cos(U)*Math.cos(D),1.575+.3*Math.sin(U),.686+.3*Math.cos(U)*Math.sin(D),.121,.096,.091,9880672)}for(let k=0;k<12;k++){let D=(k%2?-1:1)*(1.88+E()*2.18),U=3.22+E()*.942,O=E()*4+.53;de(he,[D,U,O],[D,5.36,O],.009,m);let ne=new Wn;for(let ae=0;ae<10;ae++){let Me=n*.5+ae*s/10,Be=ae%2?.061:.155;ne[ae?"lineTo":"moveTo"](Be*Math.cos(Me),Be*Math.sin(Me))}ne.closePath(),He(he,new Zi(ne),D,U,O,16769928,fe)}}if(o){se(he,0,3.904,.68,3.271,"Glasshouse Lab");for(let I of[R,A,he]){Se(I,0,.946,.599,9.268,.13,1.052,f,G),Se(I,0,.844,.995,9.184,.111,.091,g,G);for(let k of[-4.3,-2.9,-1.5,0,1.5,2.9,4.3])Se(I,k,.449,.912,.123,.898,.137,M,G),Se(I,k,.449,.243,.123,.898,.137,M,G);for(let k=-5;k<=5;k++){let D=k*.783;if(me(I,D,1.012,.713,.177+E()*.188,k%3!==0),k%2){Se(I,D,.272,.615,.653,.53,.746,f,G);for(let U=1;U<=3;U++)Se(I,D,.138*U,.997,.679,.02,.023,g,G)}}for(let k of[-3.74,-1.55,1.55,3.74]){let D=2.67+E()*.42;for(let U of[-1,1])de(I,[k,D+1.04,.603],[k+U*.239,D+.18,.603],.018,f);de(I,[k,D+1.04,.603],[k,5.28,.603],.017,h),me(I,k,D,.603,.233,!1);for(let U=0;U<3;U++)for(let O=0;O<5+U;O++)F(I,k+(U-1)*.144+.038*Math.cos(O),D+.16-O*.112,.88,.091,.118,.047,S([5345346,10139464,5017930]),X,6).rotation.z=O%2?.41:-.45}}}if(c){dt(he,-3.176,0,.878,!0),Se(he,-3.176,3.74,.534,1.512,2.444,.652,u),me(he,-4.144,2.62,.69,.236),Se(he,3.15,.466,.634,2.73,.938,1.06,l,G),Se(he,3.15,.989,.634,2.806,.121,1.12,f,G);for(let D of[2.24,3.15,4.06])Se(he,D,.491,1.179,.81,.751,.09,p,G),F(he,D,.738,1.242,.051,.051,.049,m,J),ke(he,D,1.066,.661,S([y,_,M]),.178);for(let D of[-1,1])me(he,D,1.139,.245,.159);et(A,-3.071);let I=w(R,2.46,0,.654);ue(I,0,.01,0,4.34,2.12),Se(I,0,.29,0,2.482,.418,1.18,g,G),Se(I,0,.613,0,2.413,.275,1.15,_),Se(I,.29,.734,0,1.797,.117,1.205,p);for(let D=0;D<6;D++)for(let U=0;U<4;U++)Se(I,-.459+.297*D,.803,(U-1.5)*.298,.288,.022,.289,S([M,p,15718822,15308645]));for(let D of[-1,1]){Se(I,1.207*D,.567,0,.093,.976,1.227,h,G);for(let U of[-1,1])F(I,1.207*D,1.09,.537*U,.077,.077,.077,m,J)}F(I,-.895,.813,0,.244,.114,.478,x,X,16);let k=w(A,1.85,0,.674);V(k,0,.163,0,.58,.5,.314,l,X,22),Y(k,0,.319,0,.51,.072,f).rotation.x=n/2,F(k,0,.32,0,.46,.103,.46,_);for(let D of[-1,1])me(R,D*1.072,1.136,.222,.153);for(let D=0;D<3;D++){let U=D*.84-3.86;Se(R,U,.53,.533,.791,1.06,.838,M,G),me(R,U,1.066,.51,.276)}Xe(he,3.5,1.076)}let ee=w(Z,0,.007,2.109),Ie=B({roughness:1,map:N(512,512,(I,k,D)=>{let U="#"+l.toString(16).padStart(6,"0");I.fillStyle=U,I.fillRect(0,0,k,D),I.translate(256,256);for(let[O,ne,ae]of[[244,"#4a243654",19],[240,"#ffe9b5",4],[231,"#f6ba72",2],[195,"#efaa67",2],[189,"#ffe1a9",6],[178,"#fbdc9d82",2],[83,"#efb16e",2]])I.beginPath(),I.arc(0,0,O,0,s),I.strokeStyle=ne,I.lineWidth=ae,I.stroke();for(let O=0;O<36;O++)I.rotate(s/36),I.fillStyle=O%2?"#fed392":"#ffe6bd",I.beginPath(),I.moveTo(-13,213),I.lineTo(0,226),I.lineTo(13,213),I.lineTo(0,200),I.fill(),I.fillStyle=U,I.beginPath(),I.arc(0,213,4,0,s),I.fill();for(let O=0;O<16;O++)I.rotate(s/16),I.fillStyle=O%2?"#ffc78059":"#ffe0a258",I.beginPath(),I.moveTo(-13,33),I.quadraticCurveTo(-27,72,0,O%2?118:162),I.quadraticCurveTo(27,72,13,33),I.fill();I.fillStyle="#ffdc8d",I.beginPath(),I.arc(0,0,27,0,s),I.fill(),I.fillStyle="#43192c36";for(let O=-256;O<256;O+=3)I.fillRect(O,-256,.7,D),I.fillRect(-256,O,k,.7)})});return V(ee,0,0,0,1.44,1.44,.009,h,X,62).scale.x=1.58,V(ee,0,.005,0,1.42,1.42,.012,16777215,Ie,64).scale.x=1.58,C(Z),C(ve),C(ie),t}var{sin:lt,cos:kn,PI:Vi,abs:ss,max:ah,min:lh,sqrt:e2}=Math,Wa=Vi*2,Ga=(i,e,t)=>new q(i,e,t),Qs=16773588,Ku=2496292,Va=10829111,rs=16760381,Io=9388332;var kp={market:[13982534,9123136,6800817],pier:[3433881,2242644,16431175],teal:[1416593,676198,16756515],coral:[15688539,9845068,16759604],plum:[9589945,4335967,5563339],bakery:[16772043,12011562,14631987],greenhouse:[10206027,2847075,16751160],library:[10507944,5257064,16756577],home:[6791095,2901615,15308347]},zp=new ft(3.4,3.3,3.1);function Xt(i,e=0,t=0,n=0,s=""){let r=new Ct;return r.position.set(e,t,n),r.name=s,i&&i.add(r),r}function t2(i){let t=new Uint8Array(16384),n=(r,o)=>{let a=lt((r+64)%64*263.51+(o+8)%8*71.16)*39817.131;return 2*(a-Math.floor(a))-1};for(let r=0;r<64;r++)for(let o=0;o<64;o++){let a=Wa*o/64,c=Wa*r/64,l=Math.floor(r/8),u=r%8/8,h=o+lt(c*1.5+2*a)*lt(c*.5),f=Math.floor(h),d=h-f,g=b=>(1-d)*n(f,b)+d*n(f+1,b),_=i?.77*((1-u)*g(l)+u*g(l+1))+.17*lt(a*11+c*13):lt(12*a)*kn(12*c)*.61+lt(24*c)*.23+kn(14*a+14*c)*.16,x=Math.round(218+_*37),m=4*(r*64+o);t[m]=t[m+1]=t[m+2]=x,t[m+3]=255}let s=new Oi(t,64,64);return s.wrapS=s.wrapT=Qn,s.generateMipmaps=!0,s.magFilter=Fn,s.minFilter=$i,s.needsUpdate=!0,s}function Is(i,e,t,n=0,s=0,r=0,o=0,a=0,c=0){e.index||e.setIndex(Array.from({length:e.attributes.position.count},(f,d)=>d)),e.attributes.uv&&e.deleteAttribute("uv"),a&&e.rotateX(a),c&&e.rotateY(c),o&&e.rotateZ(o),e.translate(n,s,r);let l=e.attributes.normal,u=new Float32Array(l.count*3),h=new ft(t);for(let f=0;f<l.count;f++){let d=.97+.21*l.getY(f);u[3*f]=h.r*d,u[3*f+1]=h.g*d,u[3*f+2]=h.b*(d+.035)}return e.setAttribute("color",new Wt(u,3)),(i.shapes??=[]).push(e),e}function Hp(i,e){let t=i.name==="puppy",n=t2(t),s=new Ut({vertexColors:!0,roughness:t?.82:.7,map:n,bumpMap:n,bumpScale:t?.21:.094}),r=new Ut({vertexColors:!0,roughness:.24});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
      float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=diffuseColor.rgb*(.052+.13*facing)*vec3(1.,.86,.78);
      outgoingLight+=pow(1.-facing,3.)*vec3(.085,.037,.023)*max(.0,normal.y+.2);
      #include <opaque_fragment>`)},i.traverse(o=>{if(!o.shapes)return;let a=es(o.shapes),c=a.attributes.position,l=new Wt(new Float32Array(2*c.count),2),u=t?4.8:8;for(let f=0;f<c.count;f++)l.setXY(f,u*(c.getX(f)+.65*c.getZ(f)),u*(c.getY(f)+.43*c.getZ(f)));a.setAttribute("uv",l);let h=new mt(a,o.name==="eye"||o.name==="tongue"?r:s);h.receiveShadow=!0,o.add(h),delete o.shapes}),i.userData.tick=e,i.userData.dynamic=!0,e(0,0,0,"idle"),i}function nt(i,e,t,n,s,r,o=r,a=r,c=0,l=0,u=12){return Is(i,new rn(1,u,Math.ceil(u*.66)).scale(r,o,a),e,t,n,s,c,l)}function jt(i,e,t,n,s,r,o,a,c,l=0,u=0,h=0){return Is(i,new js(r,o,a,1,c),e,t,n,s,l,u,h)}function On(i,e,t,n=16){let s=[],r=[];for(let c=0;c<t.length;c++){let[l,u,h,f=0,d=0]=t[c];for(let g=0;g<n;g++){let _=g*Wa/n;if(s.push(f+u*lt(_),l,d+h*kn(_)),c){let x=(c-1)*n+g,m=(c-1)*n+(g+1)%n;r.push(x,m,m+n,x,m+n,x+n)}}}let o=(t.length-1)*n;for(let c=2;c<n;c++)r.push(0,c,c-1,o,o+c-1,o+c);let a=new It;return a.setAttribute("position",new ht(s,3)),a.setIndex(r),a.computeVertexNormals(),Is(i,a,e)}function Kt(i,e,t,n,s=1,r=6,o=0){let a=new Ws(n.map(h=>Ga(...h))),c=o||Math.max(3,n.length*2-1),l=new dr(a,c,t,r,!1),u=l.attributes.position;if(s!==1){for(let h=0;h<=c;h++){let f=h/c,d=a.getPointAt(f),g=1+(s-1)*f*f;for(let _=0;_<=r;_++){let x=h*(r+1)+_,m=Ga().fromBufferAttribute(u,x).sub(d).multiplyScalar(g).add(d);u.setXYZ(x,m.x,m.y,m.z)}}l.computeVertexNormals()}return Is(i,l,e)}function gn(i,e,t,n,s,r,o,a=1,c=0,l=0){return Is(i,new Mn(r,o,5,r<.1?16:24).rotateX(Vi*.5).scale(1,1,a),e,t,n,s,l,c)}function Xa(i,e,t,n,s,r=0){let o=new Wn;for(let a=0;a<10;a++){let c=Vi/2+Wa*a/10+r,l=a%2?s*.52:s;a?o.lineTo(kn(c)*l,lt(c)*l):o.moveTo(kn(c)*l,lt(c)*l)}o.closePath(),Is(i,new fr(o,{depth:s*.09,bevelSize:s*.05,bevelThickness:s*.06,bevelSegments:1}),rs,e,t,n)}var oi=[-1,1];function Vp(i,e,t,n,s,r,o=!1){let a=[];for(let c of oi){let l=Xt(i,c*e,t,n-.006,"eye");l.scale.setScalar(s),l.rotation.y=c*.31,a.push(l),nt(l,Ku,0,.003,0,.053,.064,.021,0,0,16),nt(l,o?9065270:16775395,0,-.003,.003,.05,.058,.023,0,0,16),nt(l,r,-c*.002,-.002,.013,.045,.056,.022),nt(l,1709858,-c*.003,.009,.021,.04,.044,.021),nt(l,1184284,-c*.004,.001,.024,.031,.039,.019),nt(l,zp,-.015,.024,.043,.015,.015,.006,0,0,10),nt(l,zp,.015,-.017,.041,.006,.006,.003,0,0,8),o||Kt(l,Ku,.006,[[c*.027,.048,0],[c*.05,.04,0],[c*.064,.05,0]],.04)}return c=>{let l=c%3.81,u=c%6.53,h=ah(0,1-ss(l-2.8)*12,1-ss(u-1.73)*14);for(let f of a)f.scale.y=s*(1-.94*h),f.rotation.y=Math.sign(f.position.x)*.31+.058*lt(.92*c)*lt(2.3*c)}}function n2(i,e){let t=e==="greenhouse",n=e==="library",s=t?11822402:e==="bakery"?15177828:16759687,r=t?3481904:n?10436907:e==="home"?6836299:e==="pier"?3745590:e==="market"?10310693:6762790,o=t?5386307:n?13326384:e==="home"?9204592:e==="pier"?6439764:e==="market"?16096822:11754290;On(i,s,[[-.261,.04,.044,0,.058],[-.253,.106,.096,0,.04],[-.218,.181,.166,0,.019],[-.17,.237,.214],[-.109,.27,.247],[-.03,.278,.254],[.06,.277,.246],[.16,.25,.211],[.22,.186,.168],[.267,.045,.041]],32),nt(i,r,0,.019,-.067,.302,.301,.259,0,0,24);for(let u=0;u<9;u++){let h=(u-4)*.346,f=new ft(r).lerp(new ft(o),u%2?.34:.09),d=[.155,.108,.044,-.012,-.059,-.099,-.166].map((_,x)=>{let m=h+.08*lt(x*.8+u*.22)+.035,b=e2(1-((_-.019)/.301)**2)*(x===0?.76:x===1?.93:1);return[b*.286*lt(m),_,-.067-b*.243*kn(m)]});Kt(i,f,.029+.0035*lt(u*4),d,.14,8);let g=d.slice(2,6).map(([_,x,m])=>[_+.021*lt(h),x,-.067+(m+.067)*1.113]);Kt(i,o,.005,g,.08,4,4)}let a=Vp(i,.11,-.045,.231,.91,t?11428647:3696763);for(let u of oi){nt(i,s,.265*u,-.075,-.004,.063,.077,.054),nt(i,t?9914935:14844520,.29*u,-.072,.039,.027,.043,.014);let h=Xt(i,.178*u,-.108,.179);h.rotation.y=u*.694,nt(h,t?11819335:16092022,0,0,0,.044,.016,.008,.08*u);for(let f=-1;f<=1;f++)nt(h,t?8468781:12016709,f*.018,.018+.005*kn(f*3),.006,.0048,.0048,.002,0,0,6);Kt(i,r,.014,[[u*.066,.05,.241],[u*.106,.069,.231],[u*.135,.07,.214],[u*.165,.059,.19]],.18),nt(i,r,u*.251,.052,.069,.053,.127,.066,u*.25),nt(i,o,u*.254,.053,.101,.023,.092,.037,u*.25);for(let f=0;f<3;f++)nt(i,r,u*(.213-f*.064),-.093,-.154-f*.028,.074,.116,.085,.26*u,0,10);n&&(gn(i,4203566,u*.112,-.041,.264,.087,.009,.86,Vi/2),Kt(i,4203566,.008,[[u*.193,-.045,.258],[u*.243,-.038,.16],[u*.28,-.027,.042]]))}n&&Kt(i,4203566,.007,[[-.035,-.035,.264],[0,-.028,.275],[.035,-.035,.264]]),nt(i,t?12084034:16295288,0,-.096,.247,.027,.022,.018);let c=Xt(i,0,-.155,.217,"smile");Kt(c,8859443,.008,[[-.059,.025,.014],[-.026,.003,.005],[0,0,.003],[.026,.004,.005],[.059,.024,.014]],.5);let l=Xt(c,0,.014,.006,"talk");nt(l,7219497,0,0,0,.039,.028,.011),nt(l,15364205,0,-.014,.008,.023,.009,.005);for(let u=0;u<4;u++){let h=u*.063;Kt(i,u%2?r:o,.056,[[.135-h,.233,.128],[.046-h,.167,.208],[-.031-h,.114,.233-h*.32],[-.116-h*.87,.101-h*.36,.206-h*.58]],.07,9)}if(Kt(i,r,.063,[[.106,.221,.151],[.142,.149,.193],[.204,.108,.177],[.254,.054,.134]],.12,10),Kt(i,o,.019,[[.143,.218,.182],[.18,.146,.217],[.229,.102,.202]],.06),e==="library"){nt(i,r,.065,.25,-.209,.153,.148,.133),gn(i,rs,.065,.207,-.209,.137,.019);for(let u of oi)nt(i,Va,u*.084,.237,.156,.102,.064,.055,u*.34);nt(i,rs,0,.24,.203,.046)}else if(e==="bakery"){On(i,Qs,[[.119,.319,.309],[.14,.329,.321],[.274,.309,.295],[.325,.281,.271]],24);for(let u=0;u<8;u++)nt(i,16775661,.185*kn(u*Vi/4),.349,.176*lt(u*Vi/4),.154,.145,.154);nt(i,16774111,0,.392,0,.238,.158,.238),gn(i,Va,0,.173,0,.323,.014,.982),nt(i,r,-.036,-.129,.235,.056,.022,.017,-.18),nt(i,r,.036,-.129,.235,.056,.022,.017,.18)}else if(e==="pier"){On(i,1586265,[[.115,.32,.31],[.227,.303,.3],[.315,.236,.24],[.372,.105,.13],[.382,.03,.04]],24),On(i,3828126,[[.108,.314,.31],[.123,.34,.333],[.206,.334,.325],[.226,.315,.306]],24);for(let u of[.139,.17])gn(i,Qs,0,u,0,.336,.007,.981);nt(i,Va,0,.4,0,.082),Xa(i,0,.168,.338,.06)}else if(e==="market"){for(let u of oi)nt(i,r,u*.257,.18,-.079,.132,.145,.139),gn(i,6738110,u*.232,.129,-.072,.105,.017,1,0,-u*.62),nt(i,Va,u*.07,.253,.177,.092,.061,.044,.37*u);nt(i,16355154,0,.25,.21,.04)}else{let u=Xt(i,0,.154,-.025,"cap");u.rotation.z=-.084,u.rotation.x=-.095;let h=e==="greenhouse",f=h?15049282:e==="home"?5730695:15971145;On(u,f,[[-.016,.303,.292],[.033,.317,.307],[.1,.291,.27],[.158,.243,.224],[.195,.159,.161],[.209,.024,.026]],24),nt(u,f,0,0,h?0:.138,h?.407:.304,.029,h?.388:.267,0,-.09,24),gn(u,h?Va:9786162,0,.051,0,.3,.027,.958),gn(u,h?Qs:16767627,0,.057,0,.326,.006,.96),gn(u,h?13334832:10900005,0,.005,0,.309,.012,.96),e==="explorer"&&(jt(u,7945002,0,.052,-.311,.114,.069,.018,.017),jt(u,rs,0,.052,-.321,.063,.044,.011,.009),jt(u,9061675,0,.052,-.33,.038,.022,.009,.004)),nt(u,13665065,0,.212,0,.041,.023,.038);for(let g=0;g<Wa-.01;g+=Vi/3){let _=[[.306,.062],[.28,.118],[.224,.168],[.117,.199],[.014,.21]].map(([x,m])=>[kn(g)*x,m,lt(g)*x*.94]);Kt(u,h?15644760:14192952,.005,_,.75,4,5)}let d=Xt(u,.163,.086,.235);d.rotation.y=.62,nt(d,1604727,0,0,0,.058,.057,.016),Xa(d,0,0,.018,.039);for(let g of oi)nt(d,g===1?1480052:10798664,.045,.059,-.019,.016,.056,.012,-g*.53)}return(u,h)=>{a(u),l.scale.y=h?.58+.41*lt(u*20):.008,l.visible=h}}function i2(i){let e=Xt(i,0,.258,-.16,"satchel");e.rotation.y=Vi,jt(e,Io,0,0,0,.379,.376,.204,.071),jt(e,13264943,0,.022,.011,.366,.342,.211,.065),jt(e,15174208,0,.093,.103,.362,.172,.059,.052),jt(e,10437932,0,-.083,.114,.292,.155,.073,.044),jt(e,15173693,0,-.082,.133,.279,.134,.065,.042),jt(e,Io,0,-.044,.157,.067,.128,.027,.012),jt(e,rs,0,-.066,.178,.065,.054,.02,.01),jt(e,10898727,0,-.067,.19,.04,.028,.01,.005),nt(e,2325880,0,.101,.137,.063,.062,.016),Xa(e,0,.102,.153,.043,.06);for(let n=-5;n<=5;n++){let s=n*.02;Is(e,new cn(.012,.004,.003),16765848,s,.034,.131),Is(e,new cn(.012,.004,.003),16765848,s,-.123,.164)}for(let n of oi)jt(e,8993827,n*.125,.094,.128,.047,.21,.024,.011),nt(e,rs,n*.125,.039,.145,.013,.013,.008,0,0,8),gn(e,rs,n*.125,.128,.147,.025,.006,.7,Vi*.5),Kt(e,Io,.025,[[.11*n,.137,.01],[.13*n,.174,-.11],[.133*n,.123,-.247],[.119*n,.036,-.273],[.113*n,-.083,-.284],[.133*n,-.146,-.112]]);let t=Xt(e,0,.207,.034);t.rotation.z=Vi/2,On(t,4749706,[[-.226,.056,.056],[-.21,.069,.069],[.21,.069,.069],[.226,.056,.056]]);for(let n of oi)gn(t,Io,0,n*.129,0,.068,.014),gn(t,6666414,0,n*.186,0,.067,.006),gn(t,10077618,0,n*.223,0,.043,.011);jt(e,2656391,-.204,-.052,.019,.083,.174,.097,.033),jt(e,16365383,-.204,.047,.019,.069,.039,.064,.01),jt(e,Io,-.204,-.071,.019,.091,.05,.107,.012),jt(e,Qs,.193,.002,.027,.083,.181,.048,.015,-.104),jt(e,12145960,.189,-.061,.03,.09,.104,.077,.018)}function Gp(i,e){let[t,n,s]=kp[e]||kp.teal,r=i==="greenhouse"?12150085:i==="bakery"?15243623:16760715,o=Xt(null,0,0,0,i),a=Xt(o,0,.465,0,"hips"),c=Xt(a,0,.003,0,"spine"),l=Xt(c,0,.772,.015,"head"),u=n2(l,i);nt(a,3424349,0,.027,0,.187,.108,.135),On(c,t,[[-.002,.187,.14],[.012,.216,.165],[.086,.207,.166],[.159,.193,.155],[.32,.183,.142],[.39,.208,.126],[.449,.17,.12],[.486,.103,.1]],20),On(c,n,[[-.007,.194,.143],[.005,.22,.167],[.034,.218,.17],[.044,.211,.165]]),Kt(c,n,.011,[[0,.02,.165],[0,.184,.154],[0,.374,.132]]);for(let p=0;p<3;p++)nt(c,rs,0,.102+.095*p,.167-.01*p,.014,.014,.009,0,0,8);gn(c,s,0,.457,0,.16,.056,.86,-.11,.09),gn(c,s,0,.491,0,.144,.047,.91,.08,-.174),nt(c,s,.149,.434,.098,.059,.052,.05),jt(c,s,.185,.364,.115,.083,.145,.045,.019,.32);let h;if(i==="explorer"){i2(c),h=Xt(c,-.14,.47,-.1,"scarf fringe"),On(h,s,[[-.316,.051,.009,-.133,-.206],[-.21,.052,.017,-.115,-.164],[-.089,.045,.022,-.068,-.08],[0,.049,.025]],8),On(h,Qs,[[-.28,.052,.015,-.127,-.194],[-.257,.052,.016,-.123,-.185]],8);for(let p=-2;p<=2;p++)Kt(h,s,.007,[[p*.018-.133,-.307,-.204],[p*.018-.14,-.348,-.227]],.41,4,2)}if((i==="market"||i==="pier")&&(jt(c,i==="market"?3176300:2242393,-.107,.267,.114,.103,.108,.025,.016,.08,0,-.48),Xa(c,-.109,.276,.139,.036)),i==="bakery"||i==="greenhouse"){On(c,i==="bakery"?16777215:n,[[-.049,.213,.094,0,.089],[.004,.212,.079,0,.109],[.204,.17,.051,0,.125],[.345,.125,.034,0,.111]]),jt(c,i==="bakery"?15779992:1796448,0,.12,.19,.192,.106,.017,.015);for(let p of oi)nt(c,rs,p*.088,.307,.142,.018,.018,.008)}let f=[],d=[];for(let p of oi){(i==="explorer"||i==="home")&&jt(c,n,p*.117,.113,.131,.107,.054,.024,.014,-p*.359);let M=Xt(c,p*.198,.369,0,"shoulder");On(M,t,[[-.19,.068,.071],[-.14,.079,.082],[-.051,.078,.084],[.021,.073,.071],[.053,.045,.045],[.064,.018,.018]],12);let v=Xt(M,0,-.164,0,"elbow");nt(v,t,0,-.041,0,.071,.107,.075),gn(v,Qs,0,-.096,0,.055,.021),nt(v,r,0,-.16,0,.061,.077,.065),nt(v,r,-p*.032,-.143,.047,.033,.045,.035),i==="explorer"&&p===1&&Object.defineProperty(o.userData,"hand",{value:Xt(v,0,-.16,0,"grip")}),d.push({a:M,elbow:v,s:p});let T=Xt(a,p*.103,0,0,"thigh");On(T,3688798,[[-.177,.079,.085],[-.105,.092,.093],[-.012,.089,.089],[.04,.062,.068]],12),gn(T,5270147,0,-.149,0,.082,.017);let E=Xt(T,0,-.172,0,"knee");nt(E,Qs,0,-.057,0,.069,.106,.067),gn(E,n,0,-.064,0,.064,.01);let S=Xt(E,0,-.168,0,"boot");jt(S,5386030,0,-.097,.041,.179,.055,.269,.026),jt(S,11358507,0,-.038,.039,.173,.121,.256,.052),nt(S,14121268,0,-.051,.116,.089,.051,.072),gn(S,10108199,0,-.005,0,.077,.024),gn(S,Io,0,.006,0,.073,.021),jt(S,14452029,0,-.026,-.088,.051,.118,.023,.01),jt(S,15840865,0,-.079,-.092,.117,.011,.01,.003);for(let w=0;w<2;w++)Kt(S,Qs,.008,[[-.05,.006+w*.017,.112-w*.036],[0,.018+w*.018,.109-w*.036],[.05,.006+w*.017,.112-w*.036]],1,5,3);f.push({leg:T,knee:E,boot:S,s:p})}let g=0,_=0,x=0,m=0,b=0,y=i.length*.39;return Hp(o,(p,M,v=0,T="idle")=>{let E=p+y,S=M===0?1:1-Math.exp(-14*M),w=T==="happy",N=T==="jump",B=T==="pet"||T==="brush",X=T==="build",J=T==="run"||v>2.45,Q=T==="ride"||T==="swing",W=T==="slide",fe=Q||W||T==="sit",G=T==="climb",le=T==="fish",Te=T==="sail",Le=fe||G||le||Te,ze=v>.08?lh(1,v/1.5):T==="walk"||J?1:0;g+=M*(5.4+lh(4,v)*1.7),_+=S*(ze-_),x+=S*((B?.59:X?.22:J?.15:0)-x),m+=S*((w?2.43:N?1.12:0)-m),b+=S*((B?.62:T==="carry"?.91:T==="open"?1.31:X?.96+.46*lt(p*8):0)-b),Le&&(_=x=m=b=0);let He=lt(g)*_,Se=w?.093*ss(lt(E*6)):0,Qe=lt(p*7.7),F=lt(p*3.2),V=lt(p*2.2);a.position.y=fe?.09:.465+Se+.009*_-(B?.04:0),a.rotation.y=.095*He,c.rotation.set(x+.02*lt(E*3.1),-.195*He,-.061*He+.015*lt(E*2.8)),h&&h.rotation.set(.12+.058*lt(E*3.5)+_*(.383+.08*kn(g)),.08*lt(E*4),-.061-.052*kn(E*2)),l.rotation.set(-x*.55-.05+.043*lt(E*2.12)+.014*_*lt(g*2),.187*lt(E*1.42)*(1-_)+.077*He,.045*lt(E*1.89)+He*.057),Q?(c.rotation.set(-.024*F,0,0),l.rotation.x=-.13+.063*F):W?(c.rotation.set(-.13+.048*V,.048*Qe,.025*F),l.rotation.x=.092):G?(c.rotation.set(.031,.092*Qe,.024*Qe),l.rotation.set(-.18,.035*Qe,.012*Qe)):(le||Te)&&(c.rotation.set(.016*V,0,0),le&&l.rotation.set(.217+.025*V,.107+.075*V,.036*F)),u(E,T==="talk"||w||W);for(let{leg:Y,knee:de,boot:ue,s:Ce}of f){let Oe=ah(0,kn(g)*Ce)*_,C=Oe*(J?1.02:.71)+.08*_,Z=(Ce*Qe+1)*.5;G?(Y.rotation.x=-.26-1.22*Z,de.rotation.x=.22+1.36*Z):W?(Y.rotation.x=-1.76+Ce*.038*F,de.rotation.x=.21+.024*Qe):fe?(Y.rotation.x=-1.58,de.rotation.x=Q?1.01+.462*F:1.48):(Y.rotation.x=N?-.62:-Ce*He*(J?.68:.49)-C*.51,de.rotation.x=N?.97:C);let te=.172*(1-kn(Y.rotation.x))+.168*(1-kn(Y.rotation.x+de.rotation.x));Y.position.y=!fe&&!N?-_*(.009+te)*(1-Oe):0,ue.rotation.x=W?-.072:-(de.rotation.x+Y.rotation.x)*.71}for(let{a:Y,elbow:de,s:ue}of d)if(Y.rotation.set(ue*He*(J?.82:.57)-b*(T==="open"&&ue<0?.15:1),0,ue*(.154+.037*lt(E*3)+m+(w?.09*lt(p*11):0))),de.rotation.x=-(.12+(J?.67:.12)*_+(T==="carry"?.9:0)+(B?.36+.34*lt(E*9):0)),de.rotation.z=ue*(T==="carry"?-.48:-.07),Q)Y.rotation.set(.265,0,2.43*ue),de.rotation.set(.54,0,.64*ue);else if(W)Y.rotation.set(-.21,0,ue*(2.14+.11*Qe)),de.rotation.set(-.17,0,ue*(.51+.16*F));else if(G)Y.rotation.set(-1.47+.57*ue*Qe,0,ue*.032),de.rotation.set(-.39,0,0);else if(fe)Y.rotation.set(-.56,0,-ue*.12),de.rotation.set(-.58,0,-ue*.17);else if(le||Te){let Ce=Te&&ue<0?ah(0,lt(p*1.27))**2:0,Oe=le&&ue<0,C=Oe?.18*lt(p*6):0;Y.rotation.set((-1.21+.026*V+C)*(1-Ce),-ue*(Oe?.68+.08*kn(p*6):.04),ue*2.17*Ce),de.rotation.set(-.827*(1-Ce),0,ue*Ce*(.59+.54*lt(13*p)))}})}var ju=(i="teal")=>Gp("explorer",i),Wp=i=>Gp(i,i);function $u(i,e,t,n,s){let r=e.attributes.position,o=e.attributes.normal,a=[],c=[],l=[];for(let h=0;h<r.count;h+=s){let f=Ga().fromBufferAttribute(r,h),d=Ga().fromBufferAttribute(o,h);if(ss(d.y)>.88||d.z>.7)continue;let g=Ga(d.z,0,-d.x).normalize(),_=n*(.72+.23*kn(1.34*h)),x=lt(4*h)*.26,m=a.length/3;for(let[b,y,p]of[[-.4,0,-.11],[.4,0,-.11],[x*.5,.42,.23],[x,1,.19]]){let M=f.clone().addScaledVector(g,_*b).addScaledVector(d,_*p);a.push(M.x,M.y-y*_,M.z);let v=d.clone().addScaledVector(g,b*.45).normalize();c.push(v.x,v.y,v.z)}l.push(m,m+2,m+1,m+1,m+2,m+3,m,m+3,m+2)}let u=new It;u.setAttribute("position",new ht(a,3)),u.setAttribute("normal",new ht(c,3)),u.setIndex(l),Is(i,u,t)}function Xp(){let r=Xt(null,0,0,0,"puppy"),o=Xt(r,0,.306,0,"haunches"),a=Xt(o,0,0,.075,"heart"),c=Xt(a,0,.272,.208,"puppy head");$u(a,nt(a,15571776,0,.01,-.076,.168,.162,.309,0,-.06,20),15571776,.026,3),nt(a,16760157,0,.059,.081,.187,.214,.176,0,.33,18),nt(a,16769960,0,.027,.129,.153,.185,.151,0,.11,16);for(let y of oi)Kt(a,16760157,.06,[[y*.138,.101,.135],[y*.16,.049,.158],[y*.178,-.012,.156]],.03,7),Kt(a,16769960,.052,[[y*.079,.085,.239],[y*.076,.018,.261],[y*.051,-.092,.265]],.12,7),nt(a,15175477,y*.111,.01,-.263,.084,.143,.122,.113*y,.26);gn(a,1280915,0,.15,.123,.18,.041,.93,.225),gn(a,545378,0,.123,.13,.177,.017,.98,.199),gn(a,rs,0,.079,.328,.025,.006,1,Vi/2),nt(a,1733241,0,.036,.335,.048,.048,.015),Xa(a,0,.035,.353,.039);let l=Xt(o,0,.058,-.251,"tail");Kt(l,15571776,.061,[[0,0,0],[0,.019,-.104],[0,.115,-.203],[0,.254,-.219]],.55,11),Kt(l,16769960,.047,[[0,.148,-.19],[0,.24,-.218],[0,.327,-.194],[0,.363,-.157]],.06,10);for(let y of oi)Kt(l,16760157,.038,[[0,.061,-.162],[y*.038,.128,-.23],[y*.039,.213,-.249]],.03,7);let u=On(c,16760157,[[-.196,.05,.054,0,.031],[-.181,.121,.131,0,.012],[-.135,.202,.173],[-.078,.231,.211],[-.013,.24,.214],[.079,.234,.205],[.162,.197,.18],[.212,.133,.14],[.234,.074,.077],[.24,.023,.025]],28);$u(c,u,16760157,.035,3);for(let y of oi){let p=y*.198;nt(c,15571776,y*.163,.006,.094,.084,.121,.109,.133*y),Kt(c,16760157,.054,[[p,.013,.063],[y*.221,-.048,.053],[y*.267,-.08,.008]],.06,8),Kt(c,16769960,.049,[[y*.184,-.066,.051],[y*.205,-.104,.05],[y*.24,-.13,.043]],.02),nt(c,16769960,y*.113,.088,.181,.051,.022,.019,-y*.28)}nt(c,16764800,0,.003,.204,.048,.149,.018);let h=Vp(c,.103,.002,.194,.99,9194528,!0);nt(c,16769960,0,-.141,.184,.109,.066,.076),nt(c,6631209,0,-.132,.218,.082,.059,.064);let f=Xt(c,0,-.147,.256,"tongue");jt(f,15625591,0,-.031,0,.084,.093,.042,.021),nt(f,16746886,0,-.065,.001,.042,.031,.021),Kt(f,14112105,.003,[[0,.002,.023],[0,-.037,.022],[0,-.067,.021]],.2);let d=[],g=[];Object.defineProperty(r.userData,"mouth",{value:Xt(c,0,-.145,.308,"fetch grip")});for(let y of oi){nt(c,16769960,y*.054,-.084,.222,.085,.066,.089,.2*y,.04,18);for(let[v,T,E]of[[.079,-.093,.307],[.104,-.104,.294],[.091,-.108,.297]])nt(c,12416054,y*v,T,E,.005,.005,.004,0,0,7);let p=Xt(c,y*.181,.121,-.013,"floppy ear"),M=On(p,12541989,[[-.28,.011,.016,.094*y,.012],[-.264,.043,.062,.101*y,.003],[-.214,.071,.096,.097*y,-.004],[-.129,.069,.139,.084*y,-.014],[-.044,.074,.12,.073*y,-.009],[.042,.077,.088,.043*y,0],[.075,.046,.044,.016*y,.013],[.083,.015,.02]],16);$u(p,M,13198633,.037,2),Kt(p,15043131,.016,[[y*.046,.04,.072],[y*.085,.009,.092],[y*.1,-.103,.115],[y*.109,-.192,.103]],.07,7),Kt(p,14121261,.014,[[y*.085,-.01,-.097],[y*.108,-.133,-.141],[y*.113,-.22,-.091]],.05,7),d.push({e:p,s:y});for(let v of[!0,!1]){let T=Xt(o,y*.105,.012,v?.17:-.182,"pup leg");nt(T,v?16760157:15571776,0,-.049,0,.079,.113,.083,0,v?-.04:-.19);let E=Xt(T,0,-.12,0,"pup paw");On(E,v?16760157:15571776,[[-.131,.057,.057],[-.062,.06,.061],[.024,.07,.067]],12),nt(E,16769960,0,-.14,.026,.077,.06,.094,0,0,12);for(let S=-1;S<=1;S++)nt(E,16771508,S*.037,-.157,.084-ss(S)*.014,.034,.04,.043,0,0,9);g.push({leg:T,paw:E,sign:y*(v?1:-1),fore:v})}}On(c,Ku,[[-.096,.012,.018,0,.302],[-.076,.044,.033,0,.311],[-.047,.057,.038,0,.306],[-.031,.043,.029,0,.307],[-.025,.019,.018,0,.309]],16),nt(c,8545117,-.012,-.041,.339,.02,.007,.007,0,0,8);for(let y of oi)nt(c,1511962,y*.031,-.063,.338,.011,.008,.004,0,0,8);Kt(c,15571776,.049,[[-.083,.193,.029],[.014,.229,.018],[.102,.241,-.006]],.06,9),Kt(c,16760157,.042,[[-.077,.203,.093],[-.017,.239,.079],[.023,.266,.026]],.03,9);let _=0,x=0,m=0,b=0;return Hp(r,(y,p,M=0,v="idle")=>{let T=v==="happy"||v==="pet"||v==="brush",E=v==="run"||M>2.5,S=v==="sit",w=v==="eat",N=p===0?1:1-Math.exp(-12*p);x+=N*((M>.05?lh(1,M/1.2):v==="walk"||E?1:0)-x),m+=N*((S?1:0)-m),b+=N*((w?1:0)-b),_+=p*(8+lh(3.6,M)*2.25);let B=lt(_)*x;o.position.y=.306+.022*ss(B)+.005*lt(y*3.31)-m*.084+(v==="jump"?.24*ss(lt(y*5)):T?.028*ss(lt(y*6)):0),o.rotation.x=-.4*m,a.rotation.x=.025*lt(y*3.93)+b*.39,a.rotation.z=.056*B,c.rotation.set(-.125+.044*lt(y*3.14)+b*(.96+.113*lt(14*y))+.33*m-T*.16,(1-x)*.244*lt(y*1.672),T?.134*lt(y*8):.096*lt(y*1.99)+B*.026),c.position.y=.275-b*.102+.006*lt(y*4.2),c.position.z=.208+.089*b,f.visible=v!=="carry"&&!w,f.scale.y=.652+(T?.41:.108)+.117*lt(y*8.7),f.rotation.x=-.414-.067*lt(y*8.4),l.rotation.z=lt(y*(T?13:6.8))*(T?1.21:.699),l.rotation.x=.187+.17*lt(y*5.07),l.rotation.y=.556*lt(y*(T?13:6.8)),h(y+1.73);for(let{e:X,s:J}of d)X.rotation.z=J*(.095+.167*ss(B)+(T?.129+.097*lt(y*12):0)),X.rotation.x=x*.462+.15*B-b;for(let{leg:X,paw:J,sign:Q,fore:W}of g){let fe=x*ah(0,kn(_)*Q);X.rotation.x=-Q*B*(E?.774:.495)-fe*.386+m*(W?.35:-1.14),J.rotation.x=fe*.654+(W?0:1.62*m),X.position.y=.012+m*(W?.021:.049)+fe*.057-(1-fe)*.037*ss(B)}})}import{orderFor as s2}from"./math-rules.mjs";function qp(i=2,e=1,t=2){let{groups:n,each:s}=s2("cookie",{grade:i,seed:e,level:t}),r=Math.min(i<2?2:4,n),o=Math.min(4,s);return{plates:r,size:o,total:r*o}}function Yp(i,e){return Array.isArray(i)&&i.length===e.plates&&i.every(t=>Number.isInteger(t)&&t>0&&t===e.size)&&i.reduce((t,n)=>t+n,0)===e.total}function Qu(i,e,t,n=-1){if(!Number.isInteger(t)||t<0||t>=i.plates||n===t||n>=i.plates||!Number.isInteger(n)||n<-1||e.length!==i.plates||e.some(r=>!Number.isInteger(r)||r<0||r>i.size)||e[t]===i.size||e.reduce((r,o)=>r+o,0)>i.total||n>=0&&e[n]===0)return e;let s=e.slice();return n>=0&&s[n]--,s[t]++,s}function Zp(i,e){let t=Math.min(7,Math.max(0,i));return{root:e&&t>=2,stem:e?Math.max(0,(t-3)/4):0,leaves:e&&t>=5?t>=7?4:2:0}}var qa=["On festival day, Hana hung a golden pinwheel above the bridge. \u201COur paper sun will welcome everyone!\u201D she said.","A gust of wind tugged it free. The sun tumbled away. Hana searched the bridge, but she saw only one shiny scrap.","Her puppy Moss sniffed the scrap. It smelled of honey from the bakery. Hana had made the pinwheel there that morning.","Moss dashed toward the trees. Hana spotted a glimmer, a tiny flash of gold, between the green branches.","The pinwheel was caught in a low branch. Hana gently lifted it out. This time she tied its stick to the rail with a sturdy red bow.","The pinwheel spun in the breeze. As the first guests crossed the bridge, Hana gave Moss a special dog biscuit. They had saved the festival sun together."],Ir=[{topic:"main idea",ask:"What was the story mostly about?",choices:["Building a bridge","Finding a lost decoration","Making honey"],answer:1,hint:"Think about what Hana wanted to bring back."},{topic:"cause and effect",ask:"Why did the pinwheel tumble away?",choices:["A gust blew it free","Moss grabbed it","Hana dropped it"],answer:0,hint:"Remember what happened just after Hana hung it up."},{topic:"vocabulary",ask:"What did Hana see when she noticed a glimmer?",choices:["A big shadow","A noisy branch","A tiny flash of light"],answer:2,hint:"What could sunlight do to golden paper?"},{topic:"sequence",ask:"What happened just after Moss sniffed the scrap?",choices:["Guests arrived","He ran to the trees","Hana made a sun"],answer:1,hint:"Where did Hana look next?"},{topic:"inference",ask:"Why did Hana use a sturdy bow?",choices:["To keep the sun in place","To feed Moss","To hide the bridge"],answer:0,hint:"What could happen if the wind came back?"}];function Jp(i,e){let t=new Ct,n=e.state,s=new Map,r=new Map,o=new Map,a=()=>{},c=()=>{},l=()=>{},u=null,h=null,f="",d="",g=null,_=!1,x=!1,m=0,b=null,y=(C,Z)=>{let te=m;return{label:C,run:()=>{!_&&m===te&&Z()}}},p=(C,Z,te,j,H)=>{let oe=new Ct;return oe.position.set(Z,te,j),C.add(oe),H&&(oe.name=H,oe.userData.action=H,o.set(H,oe)),oe};function M(C,Z,te,j,H,oe,se,me,Ae){if(s.has(te)||s.set(te,new Ut({color:te,roughness:.65})),!r.has(Z)){let R=Z==="ball"?new rn(1,14,10):Z==="box"?new js(1,1,1,1,.085):Z==="ring"?new Mn(1,.051,6,36):new zt(1,+Z,1,28);r.set(Z,R)}let he=new mt(r.get(Z),s.get(te));return he.position.set(j,H,oe),he.scale.set(se,me,Ae),he.receiveShadow=!0,C.add(he),he}let v=(C,Z,te,j,H,oe,se,me)=>M(C,"box",Z,te,j,H,oe,se,me),T=(C,Z,te,j,H,oe,se=oe,me=oe)=>M(C,"ball",Z,te,j,H,oe,se,me),E=(C,Z,te,j,H,oe,se,me=1)=>M(C,me,Z,te,j,H,oe,se,oe),S=(C,Z,te,j,H,oe)=>{let se=M(C,"ring",Z,te,j,H,oe,oe,oe);return se.rotation.x=Math.PI/2,se};function w(C,Z,te,j,H,oe,se,me,Ae){let he=new q(oe-te,se-j,me-H),R=E(C,Z,(te+oe)/2,(j+se)/2,(H+me)/2,Ae,he.length());return R.quaternion.setFromUnitVectors(new q(0,1,0),he.normalize()),R}let N=3642533,B=16773322,X=14241081,J=16759092,Q=6960421,W=7322178,fe=()=>e.save();function G(C,Z,te=[],j="",H=Z){f=H,d=j||H,e.ui(C,Z,te),H&&e.say(H)}function le(){m++,h=u=g=null,a=c=()=>{},o.clear(),t.clear(),x=!1,l(),fe()}function Te(C){_||(_=!0,n.done=!0,e.complete(C),e.say(C))}function Le(C,Z,te,j,H,oe,se){x=!0;let me=te.map((Ae,he)=>y(String(Ae),()=>{let R=he===j;e.attempt(R,oe),R?(e.sound("collect"),se()):(e.sound("retry"),G(C,Z+" "+H,me,H,H),f=Z)}));G(C,Z,me,H)}function ze(C,Z,te=.028){let j=o.get(C);j&&(u=S(j,16768624,0,te,0,Z),u.material.emissive.setHex(11830044))}function He(C,Z,te,j,H=.125){let oe="cookie"+H;if(r.has(oe))return M(C,oe,"chipFinish",Z,te,j,1,1,1);let se=new Ct;E(se,12151341,0,.024,0,H,.044),E(se,16235360,0,.052,0,H*.93,.037,1.07);for(let Ae=0;Ae<6;Ae++){let he=Ae*2.4,R=H*(Ae===5?.12:.61);T(se,Ae%3?5779236:8141348,Math.cos(he)*R,.071,Math.sin(he)*R,H*.14,.011,H*.15)}let me=se.children.map(Ae=>{Ae.updateMatrix();let he=Ae.geometry.clone().applyMatrix4(Ae.matrix),R=he.attributes.position.count,A=new Wt(new Float32Array(R*3),3),ie=Ae.material.color;for(let pe=0;pe<R;pe++)A.setXYZ(pe,ie.r,ie.g,ie.b);return he.setAttribute("color",A),he});r.set(oe,es(me));for(let Ae of me)Ae.dispose();return s.has("chipFinish")||s.set("chipFinish",new Ut({vertexColors:!0,roughness:.82})),M(C,oe,"chipFinish",Z,te,j,1,1,1)}function Se(){n.order??=qp(e.grade||2,Math.floor(Math.random()*1e4),e.level);let{plates:C,size:Z,total:te}=n.order;n.counts??=Array(C).fill(0),n.stage??=0;let j=n.counts.reduce((se,me)=>se+me,0),H=se=>(se-(C-1)/2)*.92;if(n.stage===0){let se=p(t,.67,0,.05,"bowl");E(se,N,0,.245,0,.62,.49,.5),S(se,B,0,.468,0,.624),E(se,16771248,0,.475,0,.58,.037),S(se,2125959,0,.17,0,.421);let me=p(se,0,.44,0);w(me,Q,.12,0,0,.64,.57,-.2,.043),T(me,12613950,.12,.017,0,.096,.055,.147);let Ae=p(t,-.83,0,.08,"chips");E(Ae,X,0,.156,0,.395,.31,.73),S(Ae,B,0,.31,0,.395);for(let he=0;he<26;he++){let R=he*2.4,A=.061*Math.sqrt(he);E(Ae,he%2?5582883:7486759,A*Math.cos(R),.421-.22*A,A*Math.sin(R),.015,.115,4.4)}ze("chips",.421),G("Chocolate chip day","Drag the chips into the big mixing bowl.",[],"Tap the red cup, then the blue bowl."),c=he=>{he==="chips"?(h="chips",Ae.position.y=.14,G("Ready to bake","Tap the big blue bowl to add your chips.")):he==="bowl"&&h==="chips"&&(e.sound("cook"),n.stage=1,le())};return}let oe=p(t,0,0,-.61,"cookie");v(oe,5465980,0,.052,0,2.96,.104,.92),v(oe,16772552,0,.109,0,2.78,.028,.806);for(let se of[-1,1])v(oe,3753809,se*1.512,.101,0,.18,.063,.52);for(let se=0;se<te-j;se++){let me=Math.ceil(te/2);He(oe,(se%me-(me-1)/2)*Math.min(.48,2.57/me),.121,Math.floor(se/me)*.344-.173,.147)}for(let se=0;se<C;se++){let me=p(t,H(se),0,.555,"plate:"+se);E(me,B,0,.05,0,.427,.091,.82),S(me,N,0,.094,0,.409),S(me,16104524,0,.096,0,.365);for(let Ae=0;Ae<n.counts[se];Ae++){let he=He(me,(Ae%2-.5)*.3,.1,(Math.floor(Ae/2)-.5)*.302,.136);if(se===b&&Ae===n.counts[se]-1){let R=0;a=(A,ie)=>{R=Math.min(1,R+ie*3.8),he.position.y=.1+Math.sin(R*Math.PI)*.19,he.rotation.y=.4*(1-R)}}}}if(n.stage===1){let se="Share "+te+" cookies equally on "+C+" plates.",me=se+" "+(te-j)+" left.",Ae="Drag from the tray to a plate, or tap the tray and then the plate. Give each plate one at a time.",he=j?[y("Start over",()=>{n.counts.fill(0),le()})]:[];G("Festival bakery",me+(j?"":" Drag one to a plate."),he,Ae,j?"":se),f=j?Ae:se,c=R=>{if(R==="cookie"){h=R,oe.position.y=.105,e.sound("collect"),e.ui("Cookie picked up","Tap a plate to share one cookie.",he);return}if(!R?.startsWith("plate:"))return;let A=Number(R.split(":")[1]);if(!h){if(n.counts[A]===0){G("Pick up a cookie","Tap the tray first, then tap a plate.",he,Ae);return}h=R,o.get(R).position.y=.086,e.ui("Move a cookie","Choose a different plate.",he);return}let ie=Qu(n.order,n.counts,A,h==="cookie"?-1:Number(h.split(":")[1]));if(ie===n.counts){e.sound("retry"),h=null,oe.position.y=0,e.ui("Check your groups","Try a plate with fewer cookies.",he);for(let pe=0;pe<C;pe++)o.get("plate:"+pe).position.y=0;return}n.counts=ie,b=A,e.sound("pizza-place"),Yp(ie,n.order)&&(n.stage=2),le(),b=null}}else{let se=n.stage===3,me=se?Z:te,Ae=(te+Z+(se?1:0))%3,he=[me-1,me+1];he.splice(Ae,0,me),Le(se?"Equal sharing":"Equal groups",se?te+" cookies shared equally among "+C+" friends. How many each?":C+" plates with "+Z+" cookies on each. How many cookies altogether?",he,Ae,se?"Count just one plate.":"Count all the cookies on the plates.",se?"division":"multiplication",()=>{se?Te(C+" \xD7 "+Z+" = "+te+" cookies. "+te+" \xF7 "+C+" = "+Z+" each!"):(n.stage=3,le())})}}function Qe(){n.stage??=0,n.beans??=[!1,!1],n.day??=0;let C=n.day,Z=null;for(let j=0;j<2;j++){let H=p(t,j===0?-.795:.795,0,-.35,"pot:"+j),oe=C&&j===0?5256486:10973253;E(H,j===0?N:X,0,.25,0,.44,.494,.71),E(H,j===0?1533302:11878957,0,.453,0,.475,.119),S(H,B,0,.509,0,.457),E(H,oe,0,.518,0,.421,.056);for(let he=0;he<18;he++){let R=he*2.4,A=.384*Math.sqrt((he+1)/18);T(H,he%3?oe:9593666,A*Math.cos(R),.545,A*Math.sin(R),.035,.018,.029)}n.beans[j]&&(T(H,15778432,0,.559,0,.143,.072,.093),T(H,10247210,0,.62,.023,.064,.014,.025));let{stem:se,root:me,leaves:Ae}=Zp(C,j===0);if(me&&w(H,B,.039,.6,.021,.147,.552,.096,.022),se>0){Z=p(H,0,.55,0);let he=.86*se;E(Z,4298306,0,he/2,0,.027,he,1.5);for(let R=0;R<Ae;R++){let A=p(Z,0,he*(R<2?.54:.89),0);A.rotation.y=R*Math.PI+(R<2?.14:1.01);let ie=T(A,R%2?W:6136123,.198,.096,0,.244,.055,.122);ie.rotation.z=.43,w(A,11065436,.02,.06,0,.385,.211,0,.012)}T(Z,10406728,0,he,.005,.057,.113,.052),Z.scale.setScalar(.55)}}if(n.stage===0){let j=p(t,0,0,.706,"seed");v(j,15251295,0,.056,0,.96,.104,.551),v(j,B,0,.116,0,.842,.018,.457),n.beans.forEach((H,oe)=>{H||(T(j,12083757,(oe-.5)*.416,.226,0,.169,.091,.118),T(j,15845002,(oe-.5)*.416,.304,.01,.069,.024,.04))}),G("Bean lab \xB7 Simulation","Plant a bean in each pot. Both get the same soil, warmth, air and light.",[],"Tap the seed packet, then a pot. Repeat for the other pot."),c=H=>{if(H==="seed"&&(h=H,j.position.y=.104,e.sound("collect"),e.ui("Plant a seed","Tap an empty pot.",[])),H?.startsWith("pot:")&&h==="seed"){let oe=+H.slice(-1);if(n.beans[oe]){e.ui("One in each","Try the empty pot.",[]);return}n.beans[oe]=!0,e.sound("build"),n.beans.every(Boolean)&&(n.stage=1),le()}}}else if(n.stage===1)G("Predict","We will water only the blue pot. Which bean do you think will sprout first?",["Blue","Red","Same time"].map((j,H)=>y(j,()=>{n.prediction=H,n.stage=2,le()})),"A prediction is a careful guess. We will test it.");else if(n.stage===2){let j=p(t,0,0,.615,"water");E(j,5552326,0,.212,0,.274,.421),S(j,2653840,0,.413,0,.274),E(j,2325403,0,.424,0,.21,.015),w(j,4562864,-.219,.16,0,-.57,.499,0,.056),T(j,16037693,-.585,.51,0,.106,.083,.097);let H=S(j,4234156,.283,.243,0,.171);H.scale.z*=3,H.rotation.x=0,ze("water",.31),G("Test your prediction","Drag the can to the blue pot. Leave the red pot dry.",[],"Tap the watering can, then the pot on the left."),c=oe=>{oe==="water"&&(h=oe,j.position.y=.125,e.ui("Watering can","Choose the blue pot.",[])),oe==="pot:0"&&h==="water"?(e.sound("water"),n.stage=3,n.day=1,le()):oe==="pot:1"&&G("Keep one pot dry","Leave red dry so we can compare the two seeds.")}}else if(n.stage===3){let j={1:"The bean in moist soil starts taking in water.",2:"A tiny root breaks through the seed coat in the blue pot.",4:"Now a green shoot rises above the soil.",5:"The new leaves open toward the light.",7:"One seedling has leaves. The other bean is still dry."},H=[1,2,4,5,7],oe=H[H.indexOf(C)+1];G("Simulated day "+C,j[C],[y(oe?"Day "+oe:"Compare",()=>{e.sound("experiment"),oe?n.day=oe:n.stage=4,le()})],"Only the blue pot gets water. Watch both pots as days pass.")}else n.stage===4?Le("Observe","Which bean sprouted in our model?",["Blue","Red","Both"],0,"Look for the pot with a green stem.","observation",()=>{n.stage=5,le()}):Le("Explain","What did we change that helped the blue seed sprout?",["More light","More heat","Added water"],2,"We gave both pots the same warmth, air and light.","germination",()=>Te((n.prediction===0?"Your prediction matched! ":"We learned from the test! ")+"Beans need moisture, air and suitable warmth to sprout."));let te=0;a=(j,H)=>{te+=H,Z&&Z.scale.setScalar(.55+.45*Math.min(1,te*1.7))}}function F(){n.page??=0,n.check??=0,n.clue??=!1;let C=n.page,Z=p(t,0,.056,.031);for(let R of[-1,1]){let A=p(Z,R*.845,0,0);A.rotation.z=R*.045,v(A,8664641,0,0,0,1.704,.123,2.024);for(let ie=0;ie<3;ie++)v(A,ie===1?16109454:B,0,.081+.039*ie,0,1.612,.048,1.929);v(A,8961115,0,.184,0,1.504,.033,1.8);for(let ie of[-.923,.923])v(A,J,0,.175,ie,1.543,.025,.019)}v(Z,3514296,0,.193,0,.79,.04,1.831);for(let R=0;R<8;R++)v(Z,9888739,Math.sin(R*5)*.17,.222,R*.217-.744,.174,.012,.023);let te=p(Z,0,.29,-.078);for(let R=-5;R<=5;R++)v(te,R%2?12347449:14520135,R*.132,.053-R*R*.002,0,.122,.072,.57);for(let R of[-1,1]){for(let A of[-1,0,1])E(te,Q,A*.62,.097,R*.257,.034,.31);v(te,9848615,0,.211,R*.257,1.38,.05,.053)}let j=p(Z,1.07,.211,-.47,"tree");E(j,Q,0,.284,0,.084,.535,1.3);for(let R=0;R<4;R++)T(j,[4358735,5806143,6993733,10275906][R],R===3?0:Math.sin(R*2.1)*.216,R===3?.95:.634,Math.cos(R*2.1)*.118,.315,.367,.281);let H=p(Z,-1.123,.224,-.57);v(H,16770988,0,.216,0,.581,.492,.483),r.has("roof")||r.set("roof",new bs(1,1,4));let oe=M(H,"roof",X,0,.626,0,.481,.35,.48);oe.rotation.y=Math.PI/4,v(H,Q,-.11,.162,.249,.16,.32,.051),v(H,N,.14,.274,.248,.144,.145,.054);for(let R=0;R<5;R++)v(H,R%2?B:X,(R-2)*.125,.419,.312,.13,.051,.21).rotation.x=.3;for(let R=0;R<8;R++){let A=(R%2?1:-1)*(1.315+.041*(R%4)),ie=.038+.207*Math.floor(R/2),pe=p(Z,A,.24,ie);for(let we=0;we<4;we++){let ve=we*Math.PI/2+R*1.84;T(pe,R%3?16742274:B,.048*Math.cos(ve),.044,.046*Math.sin(ve),.037,.028,.039)}T(pe,J,0,.075,0,.034)}let se=p(Z,C<3?-.89:.93,.25,.47,"moss");T(se,12747837,0,.15,-.081,.158,.154,.256),T(se,15773268,0,.362,.065,.183,.169,.156);for(let R of[-1,1])T(se,Q,R*.165,.323,.067,.065,.129,.077),T(se,2235168,R*.074,.392,.207,.027,.034,.027),T(se,B,R*.092,.055,.039,.061,.062,.083);T(se,B,0,.319,.182,.084,.07,.091),T(se,2694681,0,.346,.261,.041,.032,.03);let me=p(Z,C<1||C>3?-.19:.88,C<1||C>3?.474:.593,C<1||C>3?-.337:-.116,"sun");w(me,Q,0,0,0,0,.717,0,.024);let Ae=p(me,0,.626,.06);for(let R=0;R<8;R++){let A=p(Ae,0,0,0);A.rotation.z=R*Math.PI/4;let ie=T(A,R%2?16761632:16768860,.017,.159,0,.067,.157,.042);ie.rotation.z=.204}if(T(Ae,X,0,0,.061,.077,.077,.041),C>3)for(let R of[-1,1])T(me,X,.057*R,.046,.044,.084,.051,.044).rotation.z=R*.341;if(me.visible=C!==1&&C!==2,C===1){let R=p(Z,-.496,.255,.573,"scrap");v(R,J,0,.05,0,.216,.051,.16).rotation.y=-.38,ze("scrap",.212)}a=R=>{Ae.rotation.z=C===3?.12*Math.sin(R):R*1.65,se.rotation.z=Math.sin(R*2.2)*.068};let he=()=>{e.sound("tap"),n.page++,le()};if(C<qa.length){let R=C===1?"scrap":C===3?"sun":"",A=C===1?"Pick up the scrap":C===3?"Free the sun":"";R&&(c=ie=>{ie===R||C===3&&ie==="tree"?(n.clue=!0,he()):e.say(C===1?"Look beside the river, near Moss.":"Look for gold among the green leaves.")}),G("The Lost Sun \xB7 "+(C+1)+" / 6",qa[C],[...C?[y("Back",()=>{n.page--,le()})]:[],y(R?A:C===5?"Story time quiz":"Next",R?()=>c(R):he)],R?C===1?"Tap the little golden scrap below the bridge.":"Tap the sun in the tree on the right.":"Turn the page to see what happens next.")}else{let R=Ir[n.check]||Ir[0];Le("Story clues \xB7 "+(n.check+1)+" / "+Ir.length,R.ask,R.choices,R.answer,R.hint,R.topic,()=>{n.check===Ir.length-1?Te("You helped Hana and Moss find the festival sun!"):(n.check++,le())})}}function V(){n.size??=e.grade===1?2:e.grade>=3?4:3;let C=3*n.size;n.counts??=[0,0,0];let Z=C-n.counts.reduce((se,me)=>se+me,0),te=[];for(let se=0;se<3;se++){let me=p(t,(se-1)*1.13,0,-.41,"bird:"+se);E(me,9886970,0,.068,0,.51,.134),E(me,16187388,0,.139,0,.475,.052);let Ae=p(me,0,.16,0);te.push(Ae);let he=2109522;T(Ae,he,0,.46,0,.323,.45,.302),T(Ae,B,0,.432,.16,.267,.362,.173),T(Ae,he,0,.886,0,.36,.336,.329);for(let R of[-1,1])T(Ae,B,R*.117,.888,.195,.192,.221,.137),T(Ae,he,R*.127,.94,.323,.047,.06,.025),T(Ae,16777215,R*.122,.966,.349,.015),T(Ae,16750358,R*.15,.065,.111,.134,.071,.22),T(Ae,he,R*.329,.474,0,.093,.28,.111,R*.4);T(Ae,16753193,0,.806,.332,.104,.053,.102);for(let R=0;R<n.counts[se];R++)T(me,J,(R-(n.counts[se]-1)*.5)*.124,.201,.379,.058)}if(a=se=>te.forEach((me,Ae)=>{me.rotation.z=Math.sin(se*2.9+Ae*1.25)*.074}),!Z){Le("Penguin lunch",C+" fish shared equally among 3 penguins. How many did each eat?",[n.size+1,n.size,n.size-1],1,"Count the gold markers on one ice floe.","division",()=>Te(C+" \xF7 3 = "+n.size+" fish each!"));return}let j=p(t,0,0,.665,"fish");T(j,4693691,0,.203,0,.39,.17,.19),T(j,12121338,0,.154,.071,.322,.114,.14),T(j,N,.357,.213,0,.16,.199,.062),T(j,1190727,-.209,.316,.113,.042),ze("fish",.454);let H="Penguin pier",oe=[y("Start over",()=>{n.counts=[0,0,0],le()})];G(H,"Share "+C+" fish equally. "+Z+" left. Drag a fish to a penguin.",oe,"Tap the fish, then a penguin. Feed each one in turn.",Z===C?void 0:""),Z!==C&&(f=d),c=se=>{if(se==="fish"){h=se,j.position.y=.25,e.ui(H,"Tap a hungry penguin.",oe);return}if(!se?.startsWith("bird:")||h!=="fish")return;let me=Qu({plates:3,size:n.size,total:C},n.counts,+se.slice(5));if(me===n.counts){e.ui(H,"This one is full. Try a different penguin.",oe);return}n.counts=me,e.sound("collect"),le()}}function Y(){n.price??=e.grade===1?7:e.grade>=3?26:16,n.paid??=[];let C=n.paid.reduce((H,oe)=>H+oe,0),Z=p(t,0,0,-.47,"till");v(Z,N,0,.119,0,1.66,.238,.91),v(Z,2311267,0,.25,0,1.54,.048,.77);for(let H=0;H<n.paid.length;H++)E(Z,J,(H%5-2)*.275,.294+.037*Math.floor(H/5),0,.129,.045);let te=p(t,-1.37,0,-.43);T(te,X,0,.379,0,.371),S(te,B,0,.379,0,.372).rotation.z=.5;let j=[y("Undo",()=>{n.paid.pop(),le()})];if(C===n.price){let H=(n.price===7?10:n.price>25?30:20)-C;Le("Count the change","The ball costs "+C+"\xA2. If you give "+(C+H)+"\xA2, what change do you get?",[H,H+2,H+1],0,"Count up from the price to the amount you gave.","change",()=>Te(C+H+"\xA2 minus "+C+"\xA2 leaves "+H+"\xA2. Good shopping!"));return}for(let[H,oe]of[1,5,10].entries()){let se=p(t,(H-1)*1.04,0,.6,"coin:"+oe),me=[13266490,11188932,14738674][H];for(let he=0;he<3;he++)E(se,me,0,.055+.072*he,0,.34,.07);S(se,B,0,.24,0,.31);let Ae=String(oe);for(let he=0;he<Ae.length;he++){let R=oe===1?-.063:oe===10?he===0?-.204:.087:0;for(let A of{1:[2,5],5:[0,1,3,5,6],0:[0,1,2,4,5,6]}[Ae[he]]){let ie=A%3===0;v(se,3158855,R+(ie?0:A===2||A===5?.063:-.063),.25,ie?(A/3-1)*.131:A<3?-.065:.065,ie?.15:.03,.019,ie?.03:.15)}}}G("Pawprint market","Ball price "+n.price+"\xA2. Paid "+C+"\xA2. Drag coins to the blue tray.",j,"Use 1\xA2, 5\xA2 and 10\xA2 coins. Tap a coin and then the tray.",C===0?void 0:""),C&&(f=d),c=H=>{if(H?.startsWith("coin:")){for(let[oe,se]of o)oe.startsWith("coin:")&&(se.position.y=oe===H?.159:0);h=H,e.ui("Coin picked up","Tap the tray to pay "+H.slice(5)+"\xA2.",j)}else if(H==="till"&&h){let oe=+h.slice(5);if(C+oe>n.price){e.ui("Try a smaller coin","You need "+(n.price-C)+"\xA2 more.",j);return}n.paid.push(oe),e.sound("collect"),le()}}}if(l={bakery:Se,greenhouse:Qe,library:F,market:Y,pier:V}[i],!l)throw new Error("Unknown tabletop activity");le();function de(C){return!x&&(i==="market"&&C?.startsWith("coin:")||i==="pier"&&C==="fish"||i==="bakery"&&(C==="chips"||C==="cookie"||C?.startsWith("plate:")&&n.counts[+C.slice(-1)]>0)||i==="greenhouse"&&(C==="seed"||C==="water"))}function ue(){g&&(g.single?t.remove(g.o):g.o.position.copy(g.home),g=null)}function Ce(C,Z){if(!(_||!Z||!de(C)||!o.has(C))){if(!g){let te=i==="bakery"&&n.stage===1,j=te?He(t,0,0,0,.152):o.get(C);j.userData.action=C,g={o:j,key:C,single:te,home:j.position.clone()}}g.o.position.set(ji.clamp(Z.x,-1.75,1.75),.27,ji.clamp(Z.z,-.94,.94))}}function Oe(C,Z,te){if(ue(),_||!de(C))return;let j=Array.from(o.keys()).filter(H=>H!==C&&(H==="till"||H.startsWith("bird:")||H==="bowl"||H.startsWith("plate:")||H.startsWith("pot:")));if(!j.includes(Z)&&te){let H=.69;Z=null;for(let oe of j){let se=o.get(oe).position,me=Math.hypot(se.x-te.x,se.z-te.z);me<H&&(Z=oe,H=me)}}j.includes(Z)&&(h=C,c(Z))}return{root:t,tap:C=>{ue(),!_&&!x&&c(C)},drag:Ce,drop:Oe,cancel:ue,tick(C,Z){a(C,Z),u&&(u.material.emissiveIntensity=1+.31*Math.sin(4*C))},hint(){return e.say(d),d},repeat(){f&&e.say(f)},dispose(){for(let C of r.values())C.dispose();for(let C of s.values())C.dispose();t.clear()}}}var Kp=["Cottage","Flower bed","Apple tree","Bakery","Path","Pine","Fence","Birdbath"],r2=["Sofa","Bed","Plant","Bookcase","Desk","Chair","Puppy bed","Lamp"],ls=["Door","Wall","Window","Arch","Roof","Turret","Battlements"],Lo=["Roof","Turret","Battlements"];function ef(i){return i==="Battlements"?"battlements":(i==="Arch"?"an ":"a ")+i.toLowerCase()}var o2=.345,af=3,Za=i=>i?1+(i.above?.length||0):0,as=i=>i?.above?.at(-1)||i;function Do(i,e){return e?!ls.includes(i)||!ls.includes(e.kind)?"That square is full. Try an empty square.":Lo.includes(as(e).kind)?"Take off the top before adding another floor.":i==="Door"?"Doors need a clear ground square.":Za(e)>=af&&!Lo.includes(i)?"Three floors! Try a roof, turret or battlements.":"":Lo.includes(i)?"Build a floor below it first.":""}function rf(i,e){return{...i,above:[...i.above||[],{kind:e.kind,turn:e.turn}]}}function tf(i){if(!i.above?.length)return null;let{above:e,...t}=i;return e.length===1?t:{...t,above:e.slice(0,-1)}}function jp(i){return i?{key:"roomPieces",kinds:r2,rows:2,x:0,z:-1.5,y:.91,width:.77}:{key:"villagePieces",kinds:Kp,rows:3,x:-12,z:9.5,y:.02,width:2.1}}function ch(i,e){if(!i||!Number.isFinite(i.x)||!Number.isFinite(i.z))return-1;let t=Math.floor(2+(i.x-e.x)/e.width),n=Math.floor(e.rows*.5+(i.z-e.z)/e.width);return t<0||n<0||t>=4||n>=e.rows?-1:t+n*4}function Qp(i,e){return new q(i.x+(e%4-1.5)*i.width,i.y,i.z+(Math.floor(e/4)-(i.rows-1)*.5)*i.width)}function e0(i,e){let t=new Set,n=[];for(let s of Array.isArray(i[e.key])?i[e.key]:[]){if(!s||!Number.isInteger(s.slot)||s.slot<0||s.slot>=4*e.rows||t.has(s.slot))continue;let r=e.kinds===Kp&&ls.includes(s.kind);if(!e.kinds.includes(s.kind)&&!r||Do(s.kind,null))continue;let o={kind:s.kind,slot:s.slot,turn:(s.turn|0)&3};if(r&&Array.isArray(s.above))for(let a of s.above.slice(0,af)){if(!ls.includes(a?.kind)||Do(a.kind,o))break;o=rf(o,{kind:a.kind,turn:(a.turn|0)&3})}n.push(o),t.add(s.slot)}return n}var Ps=11298629,Ds=6831146,ai=16235074,an=16772549,er=4353176,Po=8764485,Ya=5614983,nf=2390867,Gi=14699840,$p=16751731,os=14981708,sf=16745112,Wi=2653576,Ja=Math.PI;function of(i,e,t=0,n=!1){let s=new Ct,r=new Map,o=new En,a=new En,c,l;function u(b,y,p,M,v,T,E,S,w=0){o.position.set(p,M,v),o.scale.set(T,E,S),o.rotation.set(0,0,w),o.updateMatrix(),r.has(b)||r.set(b,[]),r.get(b).push([new wt().multiplyMatrices(a.matrix,o.matrix),y,c,l])}let h=(...b)=>u("box",...b),f=(b,y,p,M,v,T=v,E=v)=>u("egg",b,y,p,M,v,T,E),d=(b,y,p,M,v,T)=>u("can",b,y,p,M,v,T,v),g=(b,y,p,M,v,T)=>u("cone",b,y,p,M,v,T,v);function _(b,y=.304,p=.212){for(let M of[-y,y])for(let v of[-p,p])h(Ds,M,b*.5,v,.057,b,.057)}let x=e.flatMap(b=>[b,...(b.above||[]).map((y,p)=>({...y,slot:b.slot,level:p+1}))]);for(let b of x){c=b.slot,l=b.level||0,a.position.copy(Qp(i,b.slot)),a.position.y+=i.width*(l*o2+(t?.105:.029)),a.rotation.y=(b.turn&3)*Ja/2,a.scale.setScalar(i.width),a.updateMatrix();let y=b.kind==="Bakery";switch(!t&&!l&&b.kind!=="Path"&&u("shade",16777215,0,.002,0,.49,1,.47),b.kind){case"Door":case"Window":case"Wall":case"Arch":{let p=b.kind==="Arch",M=b.kind==="Wall",v=M?14992280:b.kind==="Window"?16767916:an,T=p||M?11110512:9454638;p||h(v,0,.163,0,.81,.326,.81);for(let E of[-1,1]){p&&(h(v,.306*E,.161,0,.215,.322,.813),h(v,.179*E,.26,0,.106,.104,.813,E*.785),h(T,.304*E,.036,0,.257,.072,.844));for(let S of[-1,1])h(T,E*.381,.168,S*.381,.067,.336,.067);if(M)for(let S=0;S<3;S++)for(let w=-1;w<2;w++){let N=[13084556,13151388,14334360][(w+S+l+1)%3];h(N,w*.229,.061+.102*S,E*.407,.221,.092,.014),h(N,E*.407,.061+.102*S,w*.229,.014,.092,.221)}else if(!p){h(T,0,.036,E*.404,.82,.072,.028),h(T,E*.404,.036,0,.028,.072,.82),h(Wi,E*.405,.181,0,.022,.177,.232),h(an,E*.421,.181,0,.019,.184,.021),h(os,E*.415,.094,0,.041,.032,.267);let S=E*.231;h(T,S,.18,.409,.166,.203,.029),h(ai,S,.18,.429,.133,.173,.022),h(an,S,.19,.442,.136,.016,.016),h(an,S,.18,.442,.016,.177,.016),h(Ya,S,.084,.448,.204,.046,.06)}}b.kind==="Door"?(h(Ds,0,.127,.418,.206,.254,.036),h(Wi,0,.116,.438,.159,.232,.019),h(er,0,.027,.446,.175,.029,.035),f(ai,.05,.123,.458,.017)):b.kind==="Window"&&(h(Gi,0,.149,.415,.139,.218,.042),f(ai,0,.186,.44,.043,.043,.019)),h(T,0,.31,0,.85,.037,.85),h(p||M?14927785:os,0,.334,0,.887,.022,.887);break}case"Roof":{u("roof",an,0,0,0,.824,.319,.804);for(let p of[-1,1]){h(Gi,.231*p,.158,0,.582,.046,.943,-p*.615);for(let M=1;M<6;M++)h(12599863,p*M*.079,.356-M*.056,0,.025,.02,.946,-p*.615);h(os,p*.232,.16,.466,.575,.043,.027,-p*.615)}h(13386039,0,.327,0,.076,.057,.948),h(Ds,.26,.256,-.16,.108,.274,.128),h(an,.26,.407,-.16,.13,.051,.147),f(Wi,0,.123,.412,.071,.071,.021),f(ai,0,.123,.43,.052,.052,.012);break}case"Turret":case"Battlements":if(b.kind==="Turret")d(er,0,.047,0,.466,.094),g(3832236,0,.296,0,.465,.433),g(er,0,.395,0,.252,.298),f(ai,0,.543,0,.039);else{h(14992793,0,.038,0,.926,.076,.926),h(9599336,0,.079,0,.715,.015,.715);for(let p of[-1,1])for(let M=-2;M<=2;M++)h(an,.194*M,.14,p*.394,.117,.14,.134),Math.abs(M)<2&&h(an,p*.394,.14,.194*M,.134,.14,.117)}{let p=b.kind==="Turret"?.748:.498;d(Ps,0,p*.5,0,.016,p),f(ai,0,p,0,.024);for(let M=0;M<5;M++)h(M%2?Gi:16410182,.04+.054*M,p-.093+.019*Math.sin(M),.032*Math.sin(M),.06,.148-M*.023,.04)}break;case"Bakery":case"Cottage":h(y?16762477:an,0,.243,0,.578,.486,.572),h(14724470,0,.043,0,.614,.085,.598);for(let p of[-1,1]){h(Ds,p*.275,.249,.289,.031,.498,.027),h(Wi,p*.178,.242,.296,.122,.155,.018),h(ai,p*.178,.24,.309,.089,.122,.015),h(an,p*.178,.24,.32,.012,.129,.018),h(Po,p*.178,.15,.322,.132,.057,.064),p===1&&u("roof",y?Gi:er,0,.484,0,.584,.273,.57),h(y?Gi:er,p*.17,.607,0,.472,.062,.716,-p*.747),h(y?$p:Wi,p*.17,.607,.358,.469,.059,.032,-p*.747);for(let M=1;M<5;M++){let v=M*.074;h(y?13385273:3629199,p*v,.807-v*.925,0,.015,.014,.717,-p*.747)}}if(h(Ds,0,.162,.297,.145,.305,.021),f(ai,.04,.15,.317,.017),h(13072712,-.193,.66,-.125,.096,.27,.107),h(an,-.193,.791,-.125,.13,.046,.15),h(an,0,.784,0,.045,.043,.729),y)for(let p=-4;p<=4;p++)h(p%2?an:Gi,p*.062,.387,.365,.062,.028,.151);break;case"Flower bed":h(Ps,0,.047,0,.761,.095,.624),h(Ds,0,.102,0,.695,.022,.554);for(let p=0;p<4;p++)for(let M=0;M<3;M++){let v=(p-1.5)*.166,T=(M-1)*.172,E=.257+.031*((p+M)%3);d(nf,v,.181,T,.013,.167),f(Po,v+.032,.189,T,.056,.034,.034),f([sf,ai,Gi,an][(p+2*M)%4],v,E,T,.072),f(an,v,E+.059,T,.029)}break;case"Apple tree":d(Ds,0,.239,0,.059,.478),f(Po,0,.635,0,.283,.306,.275);for(let p=0;p<7;p++){let M=2*p*Ja/7;f(p%2?7776827:Po,.178*Math.sin(M),.496,.179*Math.cos(M),.167,.195,.162),f(Gi,.329*Math.sin(M),.496+p%3*.045,.329*Math.cos(M),.048)}break;case"Pine":for(let p of[-1,1]){d(Ds,p*.18,.136,p*.13,.054,.271);for(let M=0;M<3;M++)g(M===2?8371820:M===1?Ya:nf,p*.18,.361+M*.182+p*.056,p*.13,.261-M*.043,.406)}break;case"Path":for(let p=0;p<3;p++)for(let M=0;M<4;M++)h([13674630,14993061,13473654][(p+M)%3],(p-1)*.204,.02,(M-1.5)*.245,.196,.04,.237);break;case"Fence":for(let p of[-1,1])h(Ps,0,.245+p*.113,0,.974,.082,.072),h(an,p*.412,.211,0,.118,.422,.12),g(os,p*.412,.464,0,.098,.093);for(let p=-2;p<=2;p++)h(an,p*.131,.201,.039,.088,.389,.055);break;case"Birdbath":d(12231306,0,.05,0,.213,.1),d(an,0,.22,0,.069,.277),d(13014900,0,.381,0,.311,.082),d(5689316,0,.425,0,.271,.014),f(er,.155,.515,.196,.104,.105,.111),f(Wi,.13,.611,.236,.087),f(ai,.095,.598,.322,.043,.027,.029),f(Ds,.161,.628,.301,.012);break;case"Sofa":_(.142),h(Wi,0,.172,0,.711,.121,.418),h(Ya,0,.335,-.176,.746,.391,.118);for(let p of[-1,1])h(Ya,p*.359,.267,0,.102,.245,.445),h(7458234,p*.152,.243,.018,.294,.091,.333),h(p>0?ai:an,p*.161,.352,-.06,.145,.141,.086,p*.141);break;case"Bed":_(.156,.218,.358),h(Ps,0,.133,0,.527,.113,.745),h(an,0,.229,0,.515,.129,.729),h(15697538,0,.279,.114,.53,.085,.521);for(let p of[-1,1])h(Ps,0,.248,p*.389,.562,p>0?.215:.402,.061),h(ai,0,.263,p*.414,.491,.04,.029);f(an,0,.321,-.224,.199,.079,.091);break;case"Plant":d(14051912,0,.117,0,.158,.234),d(os,0,.233,0,.184,.066);for(let p=-1;p<2;p++)d(nf,p*.074,.385,p*.041,.017,.299),f(p?Po:Ya,p*.133,.529,p*.078,.12,p?.132:.257,.131),f(sf,p*.133,p?.669:.781,p*.078,.059);break;case"Bookcase":h(Ps,0,.372,-.083,.648,.73,.041);for(let p=0;p<4;p++)if(h(os,0,.055+p*.231,0,.686,.045,.271),p!==3)for(let M=-3;M<=3;M++){let v=.152+.039*Math.cos(M+p);h([Gi,er,Po,an,Wi][(M+3+p)%5],M*.081,.077+p*.231+v*.5,.036,.075,v,.151)}for(let p of[-1,1])h(Ps,.318*p,.384,0,.046,.751,.252);break;case"Desk":_(.378),h(os,0,.394,0,.761,.076,.54),h(Wi,-.153,.458,.049,.236,.052,.221),h(an,-.153,.483,.049,.203,.017,.188),d(Gi,.245,.491,-.094,.059,.139);for(let p=-1;p<=1;p++)d([Wi,ai,sf][p+1],.245+p*.024,.586,-.094,.011,.165);break;case"Chair":_(.279,.158,.131),h(os,0,.291,0,.421,.055,.365),h(Wi,0,.337,0,.324,.062,.297);for(let p of[-1,1])h(Ps,p*.158,.491,-.15,.048,.394,.044);h(os,0,.641,-.147,.422,.153,.047);break;case"Puppy bed":f(er,0,.101,0,.381,.127,.316),f(an,0,.159,0,.31,.089,.241);for(let p of[-1,1])f(Gi,p*.151,.23,0,.082,.079,.081);h($p,0,.238,0,.284,.044,.069);break;case"Lamp":d(Ps,0,.039,0,.183,.078),d(ai,0,.357,0,.029,.661),f(an,0,.651,0,.204,.175,.209),g(os,0,.808,0,.242,.198);break}}if(!r.size)return s;let m=new Ut({roughness:.71,transparent:!!t,opacity:t?.63:1});for(let[b,y]of r){let p=b==="shade",M=p?new pi(1,18).rotateX(-Ja/2):b==="box"?new cn:b==="can"?new zt(1,1,1,10):b==="cone"?new bs(1,1,9):b==="roof"?new zt(1,1,1,3):new rn(1,8,6),v=m;if(p){let E=new Float32Array(M.attributes.position.count*4);E[3]=.44,M.setAttribute("color",new Wt(E,4)),v=new ln({vertexColors:!0,transparent:!0,depthWrite:!1})}b==="roof"&&(M.rotateX(-Ja/2),M.scale(1/Math.sqrt(3),2/3,1),M.translate(0,1/3,0));let T=new Yi(M,v,y.length);T.castShadow=!n&&!t&&!p,T.receiveShadow=!p,T.userData.shade=p,y.forEach(([E,S],w)=>{T.setMatrixAt(w,E),T.setColorAt(w,new ft(t||S))}),T.userData.owners=y.map(E=>E[2]),T.userData.levels=y.map(E=>E[3]),T.userData.height=y.map(E=>E[0].elements[13]),s.add(T)}return s}function hh(i){if(!i)return;let e=new Set,t=new Set;i.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&t.add(n.geometry),n.material&&e.add(n.material)}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.removeFromParent(),i.clear()}function uh(i,e=!1){let t=jp(e),n=of(t,e0(i,t));return n.position.y=-t.width*.029,n.userData.action=e?"play:home":"build",n}function t0(i){let e=jp(i.home),t=new Ct,n=i.state,s=[],r=e0(n,e),o=-1,a=0,c=0,l=!1,u=-1,h,f,d=-1,g=-1,_=0,x=null,m=e.width,b=new Ut({roughness:.82}),y=new Yi(new cn(m*.968,.041*m,m*.968),b,e.rows*4);y.receiveShadow=!0,t.add(y);let p=Array.from({length:y.count},(F,V)=>Qp(e,V));p.forEach((F,V)=>y.setMatrixAt(V,new wt().makeTranslation(F.x,F.y+.007*m,F.z)));function M(F){return r.find(V=>V.slot===F)}function v(){for(let F=0;F<y.count;F++){let V=(F+Math.floor(F/4))%2,Y=i.home?V?16768690:15711891:V?12245639:11259512,de=as(M(d))?.kind||x||e.kinds[a],ue=d!==F&&Do(de,M(F)),Ce=F===u?ue?16152939:7536614:F===o?16761155:Y;y.setColorAt(F,new ft(Ce))}y.instanceColor.needsUpdate=!0}function T(){hh(h),h=of(e,r,0,!0),t.add(h),v()}function E(){hh(f),f=null,d=u=-1,l=!1,v()}function S(){i.notify(i.home?"Tap Pieces to choose furniture. Tap a free square to place it.":"Try Blocks. Put a Door on the ground, a Window on top, then add a Roof.")}function w(F,V,Y=!0){s.push(r),s.length>32&&s.shift(),r=F,o=V,Y&&o>=0&&!i.reduced?(g=V,_=0):g=-1,n[e.key]=r,i.save(),T(),le(),i.sound("build")}function N(F){E(),o=-1,c=0,x=ls.includes(F)?F:null,x||(a=e.kinds.indexOf(F)),v(),le(),i.sound("tap"),i.notify(Lo.includes(F)?"Tap a tower to add "+ef(F)+".":x&&F!=="Door"?"Tap an empty tile or stack "+ef(F)+" on a floor.":"Tap a free square to place your "+F.toLowerCase()+".")}function B(){if(o<0){N(e.kinds[(a+1)%e.kinds.length]);return}N(e.kinds[a])}function X(){E();let F=M(o);if(F){let V={...as(F),turn:(as(F).turn+1)%4};w(r.map(Y=>Y===F?F.above?rf(tf(F),V):V:Y),o,!1)}else c=(c+1)%4,i.sound("tap"),i.notify("Facing "+["front","right","back","left"][c]+".")}function J(){if(E(),!s.length){i.notify("No changes to undo yet.");return}o=-1,g=-1,r=s.pop(),n[e.key]=r,i.save(),T(),le(),i.sound("tap")}function Q(){E();let F=M(o);if(!F)return;let V=tf(F);w(r.map(Y=>Y===F?V:Y).filter(Boolean),V?o:-1,!1),V&&i.notify(as(V).kind+" is now on top.")}let W=(F,V,Y=!1)=>({label:F,run:V,active:Y});function fe(F){E(),i.buttons([...F.map(V=>W(V,()=>N(V),V===(x||e.kinds[a]))),W("Back",le)])}function G(){E(),x=null,c=0,le(),i.notify(o<0?"Tap a piece to select it.":"Tap a tile to move the top piece or choose Remove.")}function le(){let F=[];i.home||F.push(W("Blocks",()=>fe(ls),!!x)),x?F.push(W(x+" \u203A",()=>N(ls[(ls.indexOf(x)+1)%ls.length])),W("Edit",G)):(o<0&&F.push(W("Pieces",()=>fe(e.kinds))),F.push(W(o>=0?"New piece":e.kinds[a]+" \u203A",B))),F.push(W("Rotate",X),W("Undo",J)),o>=0&&!x&&F.push(W("Remove",Q)),F.push(W("Done",()=>{E(),i.exit()})),i.buttons(F)}function Te(F,V){let Y=M(V),de=M(F);if(de&&de===Y){o=F,v(),le();return}let ue=as(Y)||{kind:x||e.kinds[a],turn:c},Ce=F<0?"Choose a square on the grid.":Do(ue.kind,de);if(Ce){i.notify(Ce),i.sound("retry");return}let Oe=de?rf(de,ue):{kind:ue.kind,turn:ue.turn,slot:F},C=r.map(Z=>Z===Y?tf(Z):Z===de?Oe:Z).filter(Boolean);if(de||C.push(Oe),Y||Lo.includes(ue.kind)?x=null:ue.kind==="Door"&&(x="Window"),w(C,F),x){let Z=Za(Oe);i.notify(Z===af?"Three floors! Choose Blocks to add a roof.":Z+" "+(Z===1?"floor":"floors")+"! Tap again for another "+x.toLowerCase()+" or choose Blocks.")}else if(Lo.includes(ue.kind)){let Z=Za(Oe)-1;i.notify("Tower complete! "+Z+" "+(Z===1?"floor":"floors")+" and "+ef(ue.kind)+".")}else i.notify(ue.kind+" "+(Y?"moved":"placed")+"! Rotate it, move it or add another piece.");!Y&&r.length===1&&!de&&i.complete()}function Le(F){E();let V=ch(F,e);if(V<0){o=-1,v(),le(),S();return}if(x){Te(V,-1);return}let Y=M(V),de=M(o);if(Y){if(de&&de!==Y&&ls.includes(as(de).kind)&&!Do(as(de).kind,Y)){Te(V,o);return}o=o===V?-1:V,o!==-1&&(e.kinds.includes(Y.kind)&&(a=e.kinds.indexOf(Y.kind)),i.notify(as(Y).kind+" selected. Tap a tile to move it.")),i.sound("tap"),v(),le();return}Te(V,o)}function ze(F,V){if(!l){let C=ch(V||F,e);d=M(C)?C:x?-1:o,l=!0}let Y=ch(F,e);if(Y===u||(u=Y,hh(f),f=null,v(),Y<0))return;let de=as(M(d))||{kind:x||e.kinds[a],turn:c},ue=M(Y),Ce=d!==Y&&Do(de.kind,ue),Oe=Math.max(0,Za(ue)-(Y===d?1:0));f=of(e,[{...de,level:Oe,slot:Y}],Ce?16740717:4058055),t.add(f)}function He(F){let V=l?d:x?-1:o;E(),Te(ch(F,e),V)}function Se(F){t.updateMatrixWorld(!0);for(let V of F.intersectObjects(h.children,!1))if(!V.object.userData.shade)return p[V.object.userData.owners[V.instanceId]].clone();return null}function Qe(F){if(g<0||!(F>0))return;_+=F;let V=Math.min(1,_/.32),Y=Math.sin(V*Ja)*.062*m,de=Za(M(g))-1;for(let ue of h.children){if(ue.userData.shade)continue;let{owners:Ce,height:Oe}=ue.userData;for(let C=0;C<ue.count;C++)Ce[C]===g&&ue.userData.levels[C]===de&&(ue.instanceMatrix.array[C*16+13]=Oe[C]+Y);ue.instanceMatrix.needsUpdate=!0}V===1&&(g=-1)}return T(),le(),{root:t,pick:Se,tap:Le,drag:ze,drop:He,cancel:E,update:Qe,hint:S,dispose:()=>hh(t)}}import{takeFor as l2,decodeTake as c2}from"./expressive.js";var lf=new WeakMap,n0={jump:.32,land:.24,swoosh:.83,wake:1.12,splash:.61,bite:.57,cast:.58,reel:.84,bark:.31},fh=Math.PI*2;function a2(i,e){let n=i.createBuffer(1,Math.ceil(24e3*n0[e]),24e3),s=n.getChannelData(0);function r(l,u,h,f,d){let g=Math.round(24e3*l),_=Math.min(s.length-g,Math.round(u*24e3)),x=Math.max(1,Math.round(24e3*h));for(let m=0;m<_;m++){let b=m<x?m/x:((_-1-m)/(_-1-x))**2;s[g+m]+=f*b*d(m/_)}}function o(l,u,h,f,d,g=.006){let _=0;r(l,u,g,d,x=>(_+=fh/24e3*(h+(f-h)*x),Math.sin(_)))}function a(l,u,h,f,d,g){let _=0,x=0,m=1-Math.exp(-fh*f/24e3),b=1-Math.exp(-fh*d/24e3);r(l,u,h,g,()=>{let y=2*Math.random()-1;return _+=m*(y-_),x+=b*(y-x),x-_})}function c(l,u,h,f){for(let d=0;d<h;d++){let g=420+Math.random()*930,_=l+u*(d+.5*Math.random())/h;o(_,.046+Math.random()*.055,g,g*1.83,f*(1-.66*d/h),.003)}}switch(e){case"jump":a(0,.15,.017,250,2650,.22),o(0,.115,151,87,.095),o(.022,.29,304,815,.145,.038),o(.041,.18,650,1280,.027,.026);break;case"land":o(0,.205,172,64,.157),o(.046,.158,213,103,.085),a(0,.15,.008,110,1240,.31),a(.038,.19,.034,950,4600,.105);break;case"swoosh":a(0,.81,.285,115,980,.33),a(.103,.61,.265,770,3550,.15),o(.15,.55,514,232,.04,.155);break;case"wake":a(0,1.12,.28,160,970,.155),a(.19,.91,.32,625,3300,.096),c(.17,.74,16,.016);break;case"splash":o(0,.158,238,518,.162),a(0,.41,.024,175,1490,.41),a(.036,.49,.072,880,5070,.172),c(.029,.48,15,.077);break;case"bite":o(0,.132,301,653,.109);for(let[l,u]of[[.032,784],[.158,1046.5]])o(l,.399,u,u,.139),o(l,.185,u*2.01,u*2,.033);break;case"cast":a(0,.413,.078,341,2640,.275),a(.057,.48,.146,1080,4260,.118),o(.021,.308,1220,489,.048,.049),o(0,.061,549,152,.099,.002);break;case"reel":a(0,.84,.28,413,1920,.14);for(let l=0;l<19;l++){let u=l/19,h=.79*u*(1.34-.34*u);o(h,.062,1190+l*23,705+l*8,l%3===0?.13:.076,.002),a(h,.044,.002,720,3540,.27)}break;case"bark":{let l=0;a(0,.136,.017,385,2480,.226),r(.007,.286,.047,.151,u=>{let h=322+198*Math.sin(u*Math.PI*1.49)+9*Math.sin(u*38);return l+=fh/24e3*h,Math.sin(l)+.37*Math.sin(l*2)+.21*Math.sin(l*3)})}}return n}function i0(i,e,t){if(!Object.hasOwn(n0,t))return!1;lf.has(i)||lf.set(i,new Map);let n=lf.get(i);n.has(t)||n.set(t,a2(i,t));let s=i.createBufferSource();return s.buffer=n.get(t),s.playbackRate.value=t==="bite"?1:.959+Math.random()*.082,s.connect(e),s.onended=()=>s.disconnect(),s.start(),!0}var s0={market:"music-bakery-bounce",pier:"music-sunny-harbor",town:"music-sunny-harbor",home:"island-waltz",greenhouse:"music-meadow-parade",library:"music-lantern-library",bakery:"music-bakery-bounce"},h2=new Set("tap success collect retry build feed water brush bath fetch step door purchase cook pizza-pickup pizza-place pizza-reward experiment bird wind pet-puppy".split(" ")),u2=new Map([["Hello, explorer! I am ready to play.","sound5/greeting"],...qa.map((i,e)=>[i,"sound7/sun-"+(e+1)]),...Ir.map((i,e)=>[i.ask,"sound7/ask-"+(e+1)])]),f2=i=>"./assets/"+i+".mp3",d2=i=>Math.max(-1,Math.min(1,i));function r0(){let i,e,t,n,s,r,o,a,c,l,u=!1,h=!1,f="town",d=0,g=0,_=0,x=0,m=0,b=0,y=-1,p,M=window.speechSynthesis,v=new Map,T=new Set,E=new Map;function S(F,V,Y=.08){F&&F.gain.setTargetAtTime(V,i.currentTime,Y)}function w(F,V){let Y=i.createGain();return Y.gain.value=V,Y.connect(F),Y}function N(F,V=0){if(!i.createStereoPanner)return F;let Y=i.createStereoPanner();return Y.pan.value=V,Y.connect(F),Y}function B(F){S(n,F?.047:.25,F?.035:.25),S(t,F?.36:1,F?.04:.21)}function X(F){if(F)try{F.stop()}catch{}}function J(F,V=!0){if(v.has(F))return v.get(F);let Y=fetch(f2(F)).then(de=>{if(!de.ok)throw Error("Audio unavailable");return de.arrayBuffer()}).then(de=>i.decodeAudioData(de)).catch(de=>{throw v.delete(F),de});return V&&v.set(F,Y),Y}function Q(F,V,Y,de=1,ue=!1,Ce=()=>{},Oe){let C=i.createBufferSource(),Z=w(V,Y);return C.buffer=F,C.loop=ue,C.playbackRate.value=de,C.connect(Z),C.onended=()=>{C.disconnect(),Z.disconnect(),Ce(C)},Oe?C.start(0,Oe[1],Oe[2]-Oe[1]):C.start(),C}function W(){let F=i.createBuffer(1,i.sampleRate*3,i.sampleRate),V=F.getChannelData(0);for(let de=0;de<V.length;de++)V[de]=2*Math.random()-1;let Y=(de,ue)=>{let Ce=i.createBiquadFilter();Ce.type="bandpass",Ce.frequency.value=ue,Ce.Q.value=.82,Ce.connect(de),Q(F,Ce,1,1,!0)};r=N(t),s=w(r,0),o=w(t,0),Y(s,1180),Y(o,225)}async function fe(){let F=++g;if(X(a),a=null,!(!u||!i))try{let V=await J("sound5/"+s0[f],!1);F===g&&u&&(a=Q(V,n,1,1,!0))}catch{}}function G(F){!Object.hasOwn(s0,F)||f===F||(f=F,y=-1,le(),S(s,0),S(o,0),fe())}function le(){++d,clearTimeout(p),l&&(l=null,M?.cancel()),X(c),c=null,B(!1)}function Te(F,V=0){if(!u||!i||document.hidden)return;let Y=i.currentTime;if(Y-(E.get(F)??-5)<(F==="step"?.21:.075)||(E.set(F,Y),i0(i,t,F)||!h2.has(F)))return;let de=_;J("sound5/"+F).then(ue=>{if(de!==_||document.hidden||i.currentTime-Y>1.3)return;if(T.size>=6){let Z=T.values().next().value;T.delete(Z),X(Z)}let Ce={step:.21,brush:.39,bird:.16,water:.32,"pet-puppy":.5}[F]??.68,Oe=(F==="step"?f==="town"?1.06:.8:1)*(.96+Math.random()*.08),C=V?N(t,V):t;T.add(Q(ue,C,Ce,Oe,!1,Z=>{T.delete(Z),C!==t&&C.disconnect()}))}).catch(()=>{})}async function Le(F,V="guide"){if(!u||document.hidden||!F)return;le();let Y=d,de=()=>{Y===d&&(clearTimeout(p),c=l=null,B(!1))},ue=u2.get(F),Ce=()=>{if(Y===d){if(!ue||!i){de();return}J(ue,!1).then(te=>{Y===d&&(c=Q(te,e,.98,1,!1,de))}).catch(de)}};B(!0),p=setTimeout(()=>{Y===d&&le()},Math.max(12e3,F.length*160));let Oe=l2(F);if(Oe&&i)try{let te=await c2(i,Oe);if(Y!==d)return;if(c=Q(te,e,1,1,!1,de,Oe),F.startsWith("Whee!")||F.startsWith("A bite!")){let j=i.currentTime,H=c.playbackRate;H.setValueAtTime(1.01,j),H.linearRampToValueAtTime(F.startsWith("Whee!")?1.15:1.083,j+.22),H.linearRampToValueAtTime(1.015,j+.57)}return}catch{}let C=te=>/enhanced|premium|natural|siri/i.test(te.name)?3:/compact|espeak/i.test(te.name)?0:1,Z=Array.from(M?.getVoices?.()||[]).filter(te=>te.localService&&/^en([-_]|$)/i.test(te.lang)).sort((te,j)=>C(j)-C(te));if(!Z.length||!window.SpeechSynthesisUtterance){Ce();return}try{let te=new SpeechSynthesisUtterance(String(F).replaceAll("\xD7"," times ").replaceAll("\xF7"," divided by ").replaceAll("="," equals ").replace(/(\d+)¢/g,(H,oe)=>oe+(oe==="1"?" cent":" cents"))),j=ue||f==="library"?0:f==="bakery"?1:f==="greenhouse"?2:0;te.voice=Z[j%Z.length],te.lang=te.voice.lang,te.pitch=V==="pet"?1.2:f==="bakery"?.94:f==="greenhouse"?1.08:1,te.rate=V==="narrator"?.91:/[?]$/.test(F)?.89:/!$/.test(F)?.98:.94,te.volume=.88,te.onend=de,te.onerror=Ce,l=te,M.speak(te)}catch{Ce()}}function ze(F){if(h)return;if(!F){u=!1,le(),++_,T.forEach(X),T.clear(),S(e,0),i?.suspend().catch(()=>{});return}let V=u;u=!0;try{if(!i){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let Y=window.AudioContext||window.webkitAudioContext;if(!Y)return;i=new Y,e=w(i.destination,.76),n=w(e,.25),t=w(e,1),W()}i.resume().catch(()=>{}),S(e,.76),!V&&!a&&fe()}catch{}}function He(F,V){if(!u||!i||document.hidden)return;let Y=i.currentTime;if(V&&Y>=x&&(x=Y+.39,Te("step")),f!=="town")return;let de=Math.hypot(F.x,F.z),ue=1/(1+de*de*.086)+.8*Math.max(0,Math.min(1,(F.z-10)/6));Math.abs(ue-y)>.005&&(S(s,ue*.135),S(o,.044),y=ue),r.pan&&Y>=b&&(b=Y+.1,r.pan.setTargetAtTime(d2(-F.x/5)*.67,Y,.1)),Y>=m&&(m=Y+6+Math.random()*9,Te("bird",Math.random()*1.5-.75))}function Se(){document.hidden?(le(),i?.suspend().catch(()=>{})):u&&i?.resume().catch(()=>{})}document.addEventListener("visibilitychange",Se);function Qe(){h||(document.removeEventListener("visibilitychange",Se),ze(!1),h=!0,++g,X(a),v.clear(),i?.close().catch(()=>{}))}return{enable:ze,say:Le,play:Te,location:G,update:He,dispose:Qe,quiet:le}}var rt=i=>document.getElementById(i),a0={close:"M6 6l12 12M18 6 6 18",pause:"M8 5v14M16 5v14",build:"M3 20 13 10m-3-5 4-3 7 7-3 4zM2 19l3 3M8 12l4 4",view:"M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0",map:"M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17",hint:"M9 17h6v-1c0-3 4-3 4-8a7 7 0 0 0-14 0c0 4 4 5 4 8zM10 21h4",audio:"M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5"};function $a(i,e=i){rt(i).innerHTML='<svg viewBox="0 0 24 24"><path d="'+a0[e]+'"/></svg>'}for(let i in a0)rt(i)&&$a(i);var Qt=rt("sheet"),_i=rt("contents");rt("close").onclick=()=>Qt.close();function Nt(i,e,t=_i,n=""){let s=document.createElement("button");return s.textContent=i,s.className=n,s.onclick=e,t.append(s),s}function Uo(i,e){let t=document.createElement("a");t.textContent=i,t.href=e,_i.append(t)}function Kn(i){let e=document.createElement("p");e.textContent=i,_i.append(e)}function tr(i,e,t){let n=document.createElement("label");n.textContent=i;let s=document.createElement(t?"select":"input");if(t)for(let r of t)s.add(new Option(r,r));else s.maxLength=20;return s.value=e,n.append(s),_i.append(n),s}function vi(i){_i.replaceChildren(),Qt.querySelector("h2").textContent=i,Qt.open||Qt.showModal(),Qt.scrollTop=0}var o0;function fn(i,e=3e3){clearTimeout(o0),rt("notice").hidden=!1,rt("notice").textContent=i,o0=setTimeout(()=>rt("notice").hidden=!0,e)}function cf(i,e){let t=rt(i);t.replaceChildren();for(let n of e)Nt(n.label,n.run,t,n.active?"active":"")}function l0(i){let e=rt("game"),t=rt("stick"),n=new Map,s=new Set,r=null,o=0,a=0,c=!1,l=0;function u(){s.clear(),r=null,o=a=0,t.querySelector("i").style.transform="",n.clear(),i.cancel(),c=!1,l=0}addEventListener("blur",u),new MutationObserver(u).observe(Qt,{attributes:!0,attributeFilter:["open"]}),addEventListener("keydown",g=>{Qt.open||g.ctrlKey||g.metaKey||g.altKey||g.repeat||(s.add(g.code),g.code==="Escape"&&rt("pause").click(),g.code==="KeyE"&&!rt("context").hidden&&rt("context").click(),g.code==="KeyV"&&rt("view").click(),g.code==="KeyM"&&rt("map").click(),(g.code==="KeyJ"||g.code==="Space"&&(g.target===e||g.target===document.body))&&(g.preventDefault(),i.jump()))}),addEventListener("keyup",g=>s.delete(g.code));let h=(g,_)=>Number(s.has(g)||s.has(_));function f(g){if(r!==g.pointerId)return;let _=t.getBoundingClientRect(),x=g.clientX-_.x-_.width/2,m=g.clientY-_.y-_.height/2,b=Math.max(_.width*.34,Math.hypot(x,m));o=x/b,a=-m/b,t.querySelector("i").style.transform="translate("+o*27+"px,"+-a*27+"px)"}t.onpointerdown=g=>{r===null&&(r=g.pointerId,t.setPointerCapture(r),f(g))},t.onpointermove=f,t.onlostpointercapture=g=>{g.pointerId===r&&(r=null,o=a=0,t.querySelector("i").style.transform="")},e.addEventListener("wheel",g=>{g.preventDefault(),i.zoom(g.deltaY*.005)},{passive:!1});let d=()=>{let[g,_]=n.values();return Math.hypot(g.x-_.x,g.y-_.y)};return e.onpointerdown=g=>{if(g.button!==0)return;e.setPointerCapture(g.pointerId);let _=g.clientX,x=g.clientY;if(n.set(g.pointerId,{x:_,y:x,x0:_,y0:x,hit:i.hit(_,x)}),n.size>1){l=d(),c=!1,i.cancel();for(let m of n.values())m.skip=!0}},e.onpointermove=g=>{let _=n.get(g.pointerId);if(!_)return;let x=g.clientX,m=g.clientY,b=x-_.x,y=m-_.y;if(_.x=x,_.y=m,n.size>1){let p=d();i.zoom((l-p)*.016),l=p;return}_.skip||!c&&Math.hypot(x-_.x0,m-_.y0)<7||(c||i.drag(_.hit,_.x0,_.y0,0,0),c=!0,i.drag(_.hit,x,m,b,y))},e.onpointerup=g=>{let _=n.get(g.pointerId);n.delete(g.pointerId),!(!_||_.skip)&&(c?i.drop(_.hit,g.clientX,g.clientY):i.tap(_.hit,_.x0,_.y0),c=!1)},e.onpointercancel=u,e.onlostpointercapture=g=>{n.has(g.pointerId)&&u()},{reset:u,read(){return[o+h("KeyD","ArrowRight")-h("KeyA","ArrowLeft"),a+h("KeyW","ArrowUp")-h("KeyS","ArrowDown"),h("Equal","KeyQ")-h("KeyR"),s.has("ShiftLeft")]}}}var bi=ji.clamp,Yn=(i=0,e=0,t=0)=>new q(i,e,t),Dn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),dh=p2(),Tt=dh.profiles[dh.active],Ft=ih(Tt),An=Ft.settings;An.dusk??=!0;var No=()=>Tt.pet==="puppy"?Tt.petName:Ft.pet,hf=!1;function Mi(){!m2(dh)&&!hf&&(hf=!0,fn(g2(dh)==="stale"?"Progress changed in another tab. Reload to use it.":"Storage unavailable. This session cannot be saved.",12e3))}var vt=r0(),Ls=An.quality||((navigator.hardwareConcurrency||4)<5?"low":navigator.maxTouchPoints?"balanced":"high"),Si=An.audio??Tt.soundChoice5==="enabled",c0=!1,uf;$a("audio",Si?"audio":"mute");addEventListener("bq:update-ready",i=>{uf=i.detail,fn("A new version is ready in Pause.")});function d0(){c0||(c0=!0,vt.enable(Si))}addEventListener("pointerdown",d0,{once:!0});addEventListener("keydown",d0,{once:!0});var h0={market:"Pay for a toy",pier:"Feed the penguins",bakery:"Share the cookies",greenhouse:"Grow a bean",library:"Find the paper sun",build:"Build the garden",home:"Decorate my room"},u0={bakery:"Visit the bakery",greenhouse:"Visit the greenhouse",library:"Visit the library",build:"Build in the garden"},f0=()=>new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));async function _2(){let i=rt("game"),e=new Yc({canvas:i,antialias:Ls!=="low",powerPreference:"high-performance"}),t=new oa,n=new Cn(50,1,.045,150),s=await xp(e,t,Ls),r=new Ct;t.add(r);let o={root:r,quality:Ls,obstacles:Ap()},a=Sp(o),{deck:c,tick:l}=Ip(r);o.deck=c;let u={},h={};rt("loader").textContent="Opening the village shops\u2026",await f0();for(let[K,xe]of Object.entries(si)){let Fe=Bp(K);u[K]=Fe.userData.door,h[K]=Fe,Es(Fe),Fe.position.set(xe.x,0,xe.z),Fe.rotation.y=xe.a,Fe.userData.action="enter:"+K,Fe.traverse(Ze=>{Ze.isMesh&&(Ze.castShadow=!Ze.material.transparent,Ze.receiveShadow=!0)}),r.add(Fe)}let f=Tp(e,t,o,h,Ls);document.body.toggleAttribute("data-evening",An.dusk);let d=Nt("Show controls",()=>document.body.classList.remove("quiet"),document.body);d.id="restore";let g=qu(o.obstacles),_=qu([{x:0,z:-1.5,w:4,d:2.4},{x:2.9,z:-1.8,w:.63,d:.63}],Ep),x=new mt(new Ms(.25,.34,40),new ln({color:16773533,side:on,depthWrite:!1}));x.visible=!1,x.rotation.x=-Math.PI/2,t.add(x);let m,b,y=Xp(),p=y.position;y.userData.action="pet",y.add(Na(.67,1838124,.68)),t.add(y),p.set(1.16,0,7.25);let M=ju(Tt.outfit),v=M.position;v.set(0,0,7.25),M.rotation.y=Math.PI,M.add(Na(.81,1774898,.66)),t.add(M);let T=new mt(new rn(.15,20,12),new Ut({color:16011574,roughness:.45}));T.add(new mt(new Mn(.149,.014,6,22),new ln({color:16771988}))),T.visible=!1,t.add(T);let E=new mt(new zt(.24,.31,.15,24),new Ut({color:3902359})),S=new mt(new rn(.215,20,12),new Ut({color:12740663}));S.position.y=.055,S.scale.y=.37,E.add(S),t.add(E),E.visible=!1;let w=new mt(new co(.19),new Ut({color:16765763,emissive:16755485,emissiveIntensity:.6}));t.add(w);let N="town",B="explore",X,J,Q,W=0,fe=.145,G=4.15,le=!1,Te=!0,Le=[],ze,He,Se=[],Qe=0,F="",V=0,Y=0,de="",ue=0,Ce=null,Oe=-5,C=0,Z=!1,te=null,j=0,H=()=>N!=="town",oe=()=>H()?_:g;function se(K,xe){let Fe=Cp(Tt,K);if(Mi(),me(),vt.play("success"),de="happy",ue=Y+2,K==="build"){Fe&&vt.say("You did it! Let\u2019s try another adventure."),fn(Fe?"Garden built!  +5 stars"+(Ft.ribbon?" \xB7 Festival complete!":""):"Design saved");return}vi(Fe?"You earned "+Fe+" stars!":"Well done!"),Kn(xe),Ft.ribbon&&Kn("The festival is ready! Your puppy earned a golden festival tag."),Nt("Continue exploring",()=>{Qt.close(),we(),Je()},_i,"primary"),Nt("See my mission",je)}Qt.addEventListener("close",()=>{B==="lesson"&&Ft.lessons[N]?.done&&we(),B==="fish"&&vt.quiet()});function me(){rt("name").textContent=Tt.name,rt("stars").textContent=Tt.stars;let K=Rr(Ft);if(rt("tips").textContent=An.intro?"Tap to walk \xB7 Drag to look":"Tap to walk \xB7 Meet your puppy",rt("goal").textContent=u0[K]||"Festival complete!",rt("progress").textContent="Sunbeam Festival \xB7 "+Object.keys(Ft.stops).length+"/4",Ft.ribbon&&!y.getObjectByName("medal")){let xe=new mt(new co(.095),new Ut({color:16761616,emissive:13211136}));xe.name="medal",xe.position.set(0,.39,.37),y.add(xe)}}function Ae(){m&&Tr(m),m=uh(Ft.build),m.userData.action="build",r.add(m),N==="home"&&(b&&Tr(b),b=uh(Ft.build,!0),X.add(b))}function he(){Le=[],ze=null,x.visible=!1}function R(K,xe){if(he(),Le=oe().path(v,K),!Le.length&&Dn(K,v)>.8){fn("Try a clear spot on the path.");return}if(ze=xe,Le.length){let Fe=Le.at(-1);x.position.set(Fe.x,.049,Fe.z),x.visible=!0}rt("tips").hidden=!0}function A(K,xe,Fe){let Ze=0;for(;xe.length&&Fe>1e-4;){let Ke=xe[0],bt=Dn(Ke,K.position);if(bt<.008){xe.shift();continue}let Ht=(Ke.x-K.position.x)/bt,dn=(Ke.z-K.position.z)/bt,wn=Math.min(Fe,bt);K.position.x+=wn*Ht,K.position.z+=wn*dn,K.rotation.y=Math.atan2(Ht,dn),Fe-=wn,Ze+=wn,wn>=bt&&xe.shift()}return Ze}function ie(){Se=[],Qe=0,V=0,Ce=null,t.add(T),T.visible=E.visible=!1}function pe(K){if(B=K,Jt.reset(),ne.hidden=!ee(),Oe=-5,!ee()){v.y=0;let xe=Be(M);xe&&(xe.position.y=.028)}if(document.body.className=K,Te=!0,K!=="explore"&&He){let xe=u[He.id];xe&&(xe.rotation.y=0),He=null}rt("lesson").hidden=K!=="lesson",rt("bar").hidden=K!=="build",M.visible=K==="explore"&&!le,y.visible=K==="explore",J&&(J.visible=K==="explore"),X&&(X.userData.rafters.visible=K==="explore"),w.visible=!1,he(),ie(),te=null,rt("context").hidden=!0,e.shadowMap.needsUpdate=!0}function we(){if(ee()){P();return}Q&&(Q.root.removeFromParent(),Q.dispose?.(),Q=null,vt.quiet(),pe("explore"),Ae(),Dt())}function ve(){X&&(Tr(X),X=null,J=null,b=null)}function Je(){if(we(),!H())return;ve(),r.visible=!0;let K=si[N],xe=Ar(K,2.65);N="town",v.set(xe.x,0,xe.z),p.copy(v),p.z+=.93,p.x+=.4,W=K.a+(le?Math.PI:0),M.rotation.y=K.a,fe=le?.06:.185,vt.location(N),vt.play("door"),pe("explore"),Dt()}function De(K){we(),ve(),He=null,N=K,r.visible=!1,X=Op(K,An.dusk),t.add(X),J=Wp(K),J.position.set(2.9,0,-1.8),J.rotation.y=-.6,J.add(Na(.66)),J.userData.action="play:"+K,X.add(J),N==="home"&&(b=uh(Ft.build,!0),X.add(b)),v.set(0,0,3.23),p.set(1.15,0,3.12),M.rotation.y=y.rotation.y=Math.PI,W=0,fe=.24,pe("explore"),vt.location(K),vt.play("door");let xe=si[K];C=Y+4,fn(xe.host+" \xB7 "+xe.line),vt.say(xe.line,"keeper"),Dt()}function $e(K){let xe=si[K],Fe=Ar(xe),Ze=()=>{Dn(v,Fe)>1.1||(M.rotation.y=xe.a+Math.PI,de="open",ue=Y+.55,He={id:K,start:Y})};Dn(v,Fe)<1.1?Ze():R(Fe,Ze)}function We(K=!1){Qt.open&&Qt.close(),we(),K||Je(),pe("build"),m.visible=!1,b&&(b.visible=!1),Q=t0({state:Ft.build,home:K,reduced:Tt.reducedMotion,save:Mi,sound:vt.play,notify:fn,buttons:xe=>cf("bar",xe),exit:we,complete:()=>{K?fn("Room design saved."):se("build")}}),t.add(Q.root),fn(K?"Pick a piece, then tap a tile.":"Try Blocks to build a tower!",3e3),K||vt.say(dt)}function Ue(){if(N==="home"){We(!0);return}let K=N;if(!H())return;Ft.lessons[K]?.done&&(Ft.lessons[K]={});let xe=Ft.lessons[K]??={},Fe={market:"shop",pier:"penguin",bakery:"cookie",greenhouse:"plant",library:"story"}[K],Ze={market:"math",pier:"math",bakery:"math",greenhouse:"science",library:"english"}[K];xe.grade??=Tt.grades[Ze],xe.level??=x2(Tt,Fe,xe.grade),pe("lesson"),rt("notice").hidden=!0,Q=Jp(K,{state:xe,grade:xe.grade,level:xe.level,save:Mi,sound:vt.play,say:Ke=>vt.say(Ke,K==="library"?"narrator":"guide"),attempt:(Ke,bt)=>Rp(Tt,K,Ke,bt),complete:Ke=>se(K,Ke),ui(Ke,bt,Ht=[]){rt("title").textContent=Ke,rt("instruction").textContent=bt,cf("answers",Ht),Mi()}}),Q.root.position.set(0,.91,-1.5),t.add(Q.root)}let ke=gp(r),st={boat:[ke.spot,"Ride boat"],slide:[{x:10.36,z:7.5},"Ride slide"],swing:[{x:10.01,z:10.08},"Ride swing"],"bench:left":[{x:-5.82,z:2.88},"Sit together"],"bench:right":[{x:5.82,z:2.88},"Sit together"]},et="All aboard! Steer with the stick, or tap the water.",Xe="Tap the slide or swing to ride it.",dt="Choose a block, then tap a square. Tap the same spot to build higher.",ee=()=>["boat","fish","ride"].includes(B),Ie=null,I="",k=null,D=0,U="",O=0,ne=rt("playpad"),ae=rt("playactions");function Me(K,xe){U=K,rt("playtext").textContent=K,ae.replaceChildren();for(let[Fe,Ze,Ke]of xe)Fe&&Nt(Fe,Ze,ae,Ke?"primary":"")}function Be(K){return K.children.find(xe=>xe.isMesh&&xe.material.transparent&&xe.geometry.type==="PlaneGeometry")}function it(K){for(let xe of[M,y]){let Fe=Be(xe);Fe&&(Fe.visible=K)}}function P(){ee()&&(k?.dispose(),k=null,Ie?(Ie.finish(),Ie=null,W=I==="swing"?Math.PI:I==="slide"?-1.3:I.endsWith("left")?-.45:.45):(ke.finish(),W=Math.PI),le&&(W+=Math.PI),fe=le?.04:.22,I="",it(!0),vt.quiet(),Oe=-5,pe("explore"),Dt())}function z(){vt.quiet(),k?.dispose(),k=null,pe("boat"),M.visible=y.visible=!0,D=0,ke.tick(0,Y),Me("Steer or tap the water.",[["Fish",ge,!0],["Dock",P]])}function $(){vi("My fish journal");let K=Ft.fish||{};for(let xe of As){let Fe=xe.name+". "+xe.cm+" centimeters. "+xe.fact;Nt(xe.name+" \xB7 "+xe.cm+" cm \xB7 "+(K[xe.name]||0)+" spotted",()=>{Si||At(!0),vt.say(Fe)}),Kn(xe.fact)}Kn("Tap a fish name to hear its fact."),Nt("Back to fishing",()=>Qt.close(),_i,"primary")}function ge(){pe("fish"),M.visible=y.visible=!0,ke.tick(0,Y,0,0,0,!0),k=_p({scene:t,boat:ke,hero:M,play:vt.play,say:vt.say,reduced:Tt.reducedMotion,start:As.reduce((K,xe)=>K+(Ft.fish?.[xe.name]||0),0),record(K){let xe=As[K].name;Ft.fish??={},Ft.fish[xe]=(Ft.fish[xe]||0)+1,Mi()},display(K,xe,Fe){Me(K,[[xe,()=>Fe(),!0],["Journal",$],["Sail",z],["Dock",P]])}})}function ye(K){H()||B!=="explore"||He||(Oe=-5,I=K,de="",ue=0,rt("notice").hidden=!0,K==="boat"?(ke.board(M,y,Tt.reducedMotion),it(!1),z(),vt.play("splash"),vt.say(et)):(pe("ride"),M.visible=y.visible=!0,Ie=Mp(o,K,M,y,{reduced:Tt.reducedMotion,play:vt.play}),Ie.push?(Me("Tap to swing higher!",[["Push",()=>{Ie.push(),vt.play("swoosh")},!0],["Hop off",P]]),vt.say(U)):K==="slide"?Me("Up the ladder and down we go!",[["Hop off",P]]):Me("A little rest with "+No()+".",[["Stand up",P,!0]])))}function Ee(K){let[xe]=st[K];if(Dn(v,xe)<1.32||K==="slide"&&Dn(v,{x:5.04,z:7.5})<1.85)return ye(K);R(xe,()=>{Dn(v,xe)<1.12?ye(K):fn("Try a closer spot.")})}function Ve(K){if(Ie){let xe=Ie.phase;Ie.tick(K,Y),xe!=="slide"&&Ie.phase==="slide"&&(vt.play("swoosh"),vt.say("Whee! Here we go!")),Ie.done&&P()}else{let[xe,Fe,Ze]=Jt.read();ke.tick(K,Y,xe,Fe,Ze,!!k),!k&&ke.speed>.24&&Y-O>1.9&&(O=Y,vt.play("wake")),k?.tick(K,Y)}vt.update(v,!1)}function at(){Y-Oe>.69&&B==="explore"&&!He&&(Oe=Y,vt.play("jump"),rt("tips").hidden=!0)}function yt(){if(Dn(v,{x:5.04,z:7.5})<1.85)return xt("Ride slide",()=>Ee("slide"));for(let[K,[xe,Fe]]of Object.entries(st))if(Dn(v,xe)<(K==="boat"?2.85:1.94))return xt(Fe,()=>Ee(K));return Dn(v,{x:4,z:10.2})<1.7?xt("Play at park",ot):!1}function ot(){vi("Play park");for(let K of["slide","swing","bench:right"])Nt(st[K][1],()=>{Qt.close(),Ee(K)})}function xt(K,xe){return rt("context").textContent!==K&&(rt("context").textContent=K),rt("context").hidden=!1,rt("tips").hidden=!0,te=xe,!0}function Dt(){if(B==="explore"){if(H())return v.z>3.95?xt("Go outside",Je):xt(h0[N],Ue);if(!yt()){for(let[K,xe]of Object.entries(si))if(Dn(v,Ar(xe))<2.33)return xt("Enter "+xe.name,()=>$e(K));if(Dn(v,{x:-12,z:9.5})<4.6)return xt("Build here",()=>We());te=null,rt("context").hidden=!0}}}rt("context").onclick=()=>te?.();function qt(K,xe=2){ie(),F=K,V=Y+xe,de=K==="brush"?"brush":"pet",ue=Y+1.25,M.rotation.y=Math.atan2(p.x-v.x,p.z-v.z),y.rotation.y=M.rotation.y+Math.PI,vt.play(K==="brush"?"brush":"pet-puppy"),Ft.care[K]=(Ft.care[K]||0)+1,Mi()}function Sn(K){qt("eat",2.7),E.visible=!0,E.position.copy(p),E.position.y=.085,E.position.x+=.58*Math.sin(y.rotation.y),E.position.z+=.58*Math.cos(y.rotation.y),S.material.color.set(K?6606842:11361322),vt.play(K?"water":"feed"),fn(K?"A cool drink!":"Crunch, crunch!")}function zn(){ie(),he();let K=oe();for(let xe of[0,.6,-.6,1.52,-1.52,Math.PI,2.2,-2.2]){let Fe=W+xe;for(let Ze=H()?3.2:6;Ze>=1.6;Ze-=.8){let Ke=Yn(v.x-Ze*Math.sin(Fe),.15,v.z-Ze*Math.cos(Fe));if(K.clear(v,Ke)){Ce={dst:Ke,start:Y,from:Yn(v.x,1.16,v.z),phase:0},T.visible=!0,T.position.copy(Ce.from),vt.play("fetch"),vt.play("bark"),de="carry",ue=Y+.3,Se=K.path(p,Ke),fn("Fetch, "+No()+"!");return}}}fn("Let\u2019s find a little more space.")}function li(K){let xe=0;if(Ce){let Fe=Ce;if(Fe.phase===0){let Ze=bi((Y-Fe.start)/.82,0,1);T.position.lerpVectors(Fe.from,Fe.dst,Ze),T.position.y+=5.3*Ze*(1-Ze),xe=A(y,Se,K*4.3)/K,Ze===1&&!Se.length&&(Fe.phase=1,y.userData.mouth.add(T),T.position.set(0,0,0),Qe=0)}Ce&&Fe.phase===1&&(Dn(p,v)<1.03?(qt("happy"),fn("Good catch, "+No()+"!")):(Y>Qe&&(Se=oe().path(p,v),Qe=Y+.36),xe=A(y,Se,K*4.4)/K))}else if(Y>=V){if(E.visible=!1,Y>=Qe){Qe=Y+.42;let Fe=Yn(v.x+1.04*Math.cos(W),0,v.z-.99*Math.sin(W)),Ze=oe().free(Fe.x,Fe.z)?Fe:v;Se=Dn(p,Ze)>.52?oe().path(p,Ze):[]}Se.length&&(Dn(p,v)>.92||Dn(Se.at(-1),v)>.94)&&(xe=A(y,Se,K*bi(Dn(v,p)*1.72,1.7,5.6))/K)}y.userData.tick(Y,K,xe,Ce?.phase===1?"carry":Y<V?F:xe>3?"run":xe?"walk":"idle")}function L(){vi(No()+" the puppy");for(let[K,xe]of[["Play fetch",zn],["Pet my puppy",()=>qt("happy")],["Brush fur",()=>{qt("brush"),fn("Stroke your puppy by dragging across the fur.")}],["Give food",()=>Sn(!1)],["Give water",()=>Sn(!0)],["Sit",()=>qt("sit",4)]])Nt(K,()=>{Qt.close(),xe()},_i,K==="Play fetch"?"primary":"")}function re(K){if(Qt.close(),we(),B==="atlas"&&pe("explore"),He){let xe=u[He.id];xe&&(xe.rotation.y=0),He=null}if(si[K])De(K);else if(K==="build")We();else if(K==="boat")Je(),ye("boat");else{Je(),ie(),he();let xe=K==="park";v.set(xe?4:0,0,xe?10.2:7.25),p.copy(v),xe?p.z+=1.05:p.x+=1.05,W=xe?-1.46:0,fe=xe?.28:.161,Te=!0,M.rotation.y=y.rotation.y=Math.PI+W}}let _e=document.createElement("div"),be=[];_e.id="atlas",document.body.append(_e);function ce(K,xe,Fe,Ze,Ke){let bt=Nt(xe,()=>re(K),_e);be.push([bt,Fe,Ze,Ke])}for(let[K,xe]of Object.entries(si))ce(K,xe.name,xe.x,2.1,xe.z);ce("boat","Boats & fishing",4,0,16.5),ce("park","Play park",9,1.2,9),ce("town","Town square",0,0,1.85),ce("build","My land",-12,0,9);let Ne=document.createElement("footer");_e.append(Ne),Nt("Back",()=>pe("explore"),Ne),Nt("Places",qe,Ne);function qe(){vi("Village places"),Nt("Town square",()=>re("town"));for(let[K,xe]of Object.entries(si))Nt(xe.name,()=>re(K));Nt("Boats & fishing",()=>re("boat")),Nt("Play park",()=>re("park")),Nt("My land",()=>re("build")),Uo("Classic village & all activities","./classic.html")}function tt(){if(B==="atlas"){pe("explore");return}if(H()||B!=="explore")return qe();pe("atlas"),cs(0)}function je(){vi("Sunbeam Festival"),Kn(Ft.ribbon?"The village is ready! Your puppy has a golden tag.":"Bake treats, grow a garden and help Hana find her lost festival sun.");for(let K of Object.keys(u0))Nt((Ft.stops[K]?"\u2713  ":"")+h0[K],()=>re(K),_i,Rr(Ft)===K?"primary":"");!H()&&Rr(Ft)&&si[Rr(Ft)]&&Nt("Walk me there",()=>{Qt.close(),$e(Rr(Ft))})}function pt(){vi(An.intro?"My explorer":"Meet your explorer");let K=tr("Nickname",Tt.name),xe=tr("Puppy",No()),Fe=tr("Outfit",Tt.outfit,["teal","coral","plum"]),Ze=tr("Sound",Si?"on":"off",["on","off"]);Kn("Tap a path to walk with your puppy. Drag to look around. Tap the bakery to visit Poppy."),Tt.onboardingComplete&&Tt.pet!=="puppy"&&Kn("Your other pets are waiting in the classic village."),Nt("Save explorer",()=>{if(Tt.name=K.value.trim()||"Explorer",Ft.pet=xe.value.trim()||"Moss",Tt.pet==="puppy"&&(Tt.petName=Ft.pet),Tt.outfit!==Fe.value){Tt.outfit=Fe.value;let bt=M;M=ju(Tt.outfit),M.position.copy(v),v=M.position,M.rotation.copy(bt.rotation),M.add(Na(.81,1774898,.66)),M.visible=!le,t.add(M),Tr(bt)}let Ke=!An.intro;if(An.intro=!0,Si=An.audio=Ze.value==="on",$a("audio",Si?"audio":"mute"),vt.enable(Si),!Tt.onboardingComplete&&!Tt.arrival&&(Tt.onboardingComplete=!0,Tt.pet="puppy",Tt.petName=Ft.pet,Tt.soundChoice5=Si?"enabled":"saved"),Mi(),me(),Qt.close(),Ke){let bt="Tap a path to walk with your puppy. Tap the map to find the playground and boats.";fn(bt,5500),vt.say(bt)}},_i,"primary"),Uo("Profiles, pets and parent dashboard","./classic.html")}function _t(){vi("Game settings");let K=tr("Graphics",Ls,["low","balanced","high"]),xe=tr("Motion",Tt.reducedMotion?"reduced":"normal",["normal","reduced"]),Fe={};for(let Ke of["math","science","english"])Fe[Ke]=tr(Ke==="english"?"Reading grade":Ke==="math"?"Math grade":"Science grade",Tt.grades[Ke],[1,2,3,4,5]);Kn("New activities use these grades. In-progress activities keep their level."),Nt("Save settings",()=>{An.quality=K.value,Tt.reducedMotion=xe.value==="reduced";for(let Ke in Fe)Tt.grades[Ke]=+Fe[Ke].value;Mi(),Qt.close(),Ls!==An.quality&&location.reload()},_i,"primary");let Ze=Ft.history;Kn("Festival practice \xB7 "+Ze.length+" recent answers. Correct answers after hints or retries count as assisted. Practice alone does not certify mastery.");for(let[Ke,bt]of Object.entries({market:"Counting change",pier:"Sharing fish",bakery:"Sharing cookies",greenhouse:"Growing beans",library:"Story clues"})){let Ht=Ze.filter(vn=>vn.id===Ke);if(!Ht.length)continue;let dn=Ht.filter(vn=>vn.correct&&vn.assisted).length,wn=Ht.filter(vn=>vn.correct&&!vn.assisted).length;Kn(bt+" \xB7 "+wn+" correct without help, "+dn+" with help, "+(Ht.length-dn-wn)+" to review.")}Uo("Classic parent reports and backups","./classic.html#parents")}function ct(){document.body.classList.remove("quiet"),vi("Take a break"),Nt("Keep playing",()=>Qt.close(),_i,"primary"),B==="atlas"?Nt("Close map",()=>re("town")):B!=="explore"&&Nt("Leave activity",()=>{Qt.close(),we()}),H()&&Nt("Go outside",()=>{Qt.close(),Je()}),Nt(An.dusk?"Sunny morning":"After the rain",()=>{An.dusk=!An.dusk,document.body.toggleAttribute("data-evening",An.dusk),X?.userData.setDusk?.(An.dusk),Mi(),Qt.close()}),B==="explore"&&Nt("Hide controls",()=>{Qt.close(),document.body.classList.add("quiet")}),Nt("Settings & progress",_t),Nt("How to play",()=>{vi("How to play"),Kn("Tap a path to walk. Drag to look around. Pinch to zoom. Tap a shop or use the map. In a lesson, drag things or tap one and then its destination."),Kn("Use the arrow to jump. Find the slide and swings at Play park. Pick Boats & fishing on the map to sail with your puppy. Open Build and choose Blocks to stack a tower."),Kn("Keyboard \xB7 WASD walks, Shift runs, Space jumps, V changes view, E interacts and M opens the map."),Nt("Try the festival",je)}),uf&&Nt("Update Brain Quest",()=>{Mi(),uf.apply()}),Uo("Classic game & parent area","./classic.html")}rt("tips").onclick=pt,rt("profile").onclick=pt,rt("pet").onclick=L,rt("pause").onclick=ct,rt("map").onclick=tt,rt("quest").onclick=je,rt("view").onclick=()=>{B==="explore"&&(le=!le,fe=le?.018:bi(fe,.14,.72),M.visible=!le,fn(le?"Discovery view \xB7 Drag to look around":"Adventure view"),Te=!0)},rt("build").onclick=()=>We(N==="home");function At(K){Si=An.audio=K,vt.enable(K),$a("audio",K?"audio":"mute"),Mi()}rt("audio").onclick=()=>{At(!Si),Si&&(B==="lesson"?Q.repeat?.():B==="build"&&!H()?vt.say(dt):ee()?vt.say(k?.hint()||(Ie?U:et)):vt.say(si[N]?.line||"Hello, explorer! I am ready to play.")),fn(Si?"Sound on":"Sound off")},rt("jump").onclick=at,rt("hint").onclick=()=>{if(ee()){let K=k?.hint()||(Ie?U:et);fn(K),vt.say(K);return}if(B==="atlas"){fn("Tap a name to visit.");return}if(B==="lesson"){let K=Ft.lessons[N];K.hints=(K.hints||0)+1,Mi();let xe=Q.hint();xe&&fn(xe,5e3)}else if(B==="build"){let K=H()?"Choose a piece and tap a tile. Tap it again to move or turn it.":dt;fn(K),vt.say(K)}else{let K=H()?"Tap the table to start. Use the map to go outside.":"Tap a building, or tap the map to visit any place.";fn(K),vt.say(K)}},rt("instruction").onclick=()=>{Si?Q?.repeat?.():rt("audio").click()};let Bt=new wa,en=new Ei(Yn(0,1,0),0);function Yt(K,xe){Bt.setFromCamera({x:K/innerWidth*2-1,y:1-xe/innerHeight*2},n)}function kt(K,xe){if(Yt(K,xe),B==="build"){let Ze=Q?.pick?.(Bt);if(Ze)return Ze}en.constant=B==="boat"||B==="fish"?.69:B!=="explore"&&H()?-.91:0;let Fe=Bt.ray.intersectPlane(en,Yn());return Fe&&B==="lesson"&&Fe.sub(Q.root.position),Fe}function ut(K,xe,Fe){if(ee()||B==="build"||B==="atlas")return null;Yt(K,xe);let Ze=B==="lesson"?[Q.root]:H()?[y,X]:[y,r];for(let Ke of Bt.intersectObjects(Ze)){let bt,Ht=!0;for(let dn=Ke.object;dn;dn=dn.parent){if(!dn.visible){Ht=!1;break}bt||(bt=dn.userData.action)}if(!(!Ht||Fe&&bt===Fe)){if(bt)return bt;if(B==="explore"&&Ke.object.material?.depthWrite!==!1)return null}}return null}let Jt=l0({hit:ut,cancel:()=>Q?.cancel?.(),zoom(K){B==="explore"&&(G=bi(G+K,2.1,8))},jump:at,tap(K,xe,Fe){if(B==="atlas")return;if(B==="lesson"){K&&Q.tap(K);return}let Ze=kt(xe,Fe);if(B==="build"){Ze&&Q.tap(Ze);return}if(B==="boat"){Ze&&ke.target(Ze);return}if(B==="fish"){Ze&&k.act(Ze);return}if(B==="ride"){Ie?.push?.();return}if(st[K])return Ee(K);if(K?.startsWith("enter:"))return $e(K.slice(6));if(K?.startsWith("play:"))return Ue();if(K==="pet"){qt("happy"),fn(No()+" loves that!");return}if(K==="build")return We();if(K){o.play(K),vt.play(K==="fountain"?"water":"tap");return}Ze&&Ze.distanceTo(v)<44&&R(Ze)},drag(K,xe,Fe,Ze,Ke){if(ee()){B==="boat"&&(D+=Ze*.005);return}if(B!=="atlas")if(B==="explore"){if(K==="pet"){V<Y+.8&&qt("brush");return}W-=Ze*.005,fe=bi(fe+Ke*.004,le?-.99:-.08,le?1.13:.96),rt("tips").hidden=!0}else{let bt=kt(xe,Fe);bt&&(B==="lesson"?K&&Q.drag(K,bt):Q.drag(bt))}},drop(K,xe,Fe){let Ze=kt(xe,Fe);if(!Ze){Q?.cancel?.();return}B==="lesson"&&K&&Q.drop(K,ut(xe,Fe,K),Ze),B==="build"&&Q.drop(Ze)}}),Lt=Yn(),tn=Yn(),Ln=Yn(),jn=Yn();function cs(K){let xe=innerWidth/innerHeight,Fe=bi(51+Math.max(0,1.35-xe)*20,50,72);if(!H()&&B==="explore"&&(Fe=bi(64+Math.max(0,1.15-xe)*22,62,83)),ee())Fe=k||I==="slide"?bi(56+(.8-xe)*36,56,78):56,Ie?Ie.camera(Ln,tn,xe):k?k.camera(Ln,tn,xe):ke.camera(Ln,tn,xe,D);else if(B==="atlas"){let Ke=Math.max(53,40/xe);tn.set(0,0,3.3),Ln.set(0,Ke*.79,3.3+Ke*.613),Fe=47,n.far=Math.max(150,Ke+65)}else if(B!=="explore"){let Ke=H(),bt=Ke?4.65:10.3,Ht=Ke?B==="build"?.99:.73:1.02,dn=Ke?-1.5:9.5,wn=Ke?0:-12;tn.set(wn,Ke?1.04:1.35,dn);let vn=Math.max(Ke?5.15:13.2,bt/(2*Math.tan(Fe*Math.PI/360)*xe)+.66);Ln.copy(tn).add(Yn(0,vn*Math.sin(Ht),vn*Math.cos(Ht))),Ke&&vn>6&&(Ln.copy(tn).add(Yn(0,3.16,3.8)),Fe=2*Math.atan(bt/(2*4.18*xe))*180/Math.PI),tn.z+=Ke?.36:.66}else if(le)M.visible=!1,Fe+=H()?9:3,Ln.copy(v),Ln.y=1.44+(Tt.reducedMotion?0:v.y*.62),tn.copy(Ln).sub(Yn(Math.sin(W)*Math.cos(fe),Math.sin(fe),Math.cos(W)*Math.cos(fe)));else{let Ke=Math.sin(W),bt=Math.cos(W),Ht=Math.min(G*(xe<.62&&!H()?1.2:1),H()?3.8:8),dn=H()?[{x:-5,z:0,w:2.3,d:10},{x:5,z:0,w:2.3,d:10},{x:0,z:-5,w:10,d:2.8}]:o.obstacles;for(let vn=.4;vn<Ht;vn+=.14){let wi=v.x+Ke*vn,nr=v.z+bt*vn;if(dn.some(ci=>Math.abs(wi-ci.x)<ci.w*.5+.15&&Math.abs(nr-ci.z)<ci.d*.5+.15)){Ht=vn;break}}M.visible=Ht>1.65;let wn=Math.max(0,fe);Ln.set(v.x+Ht*Ke*Math.cos(wn),1.55+Ht*Math.sin(wn),v.z+Ht*bt*Math.cos(wn)),tn.set(v.x-1.7*Ke,(H()?1.3:1.99)-fe*1.25,v.z-1.7*bt)}let Ze=Te||Tt.reducedMotion||le&&!ee()?1:1-Math.exp(-16*K);if(Lt.lerp(tn,Ze),n.position.lerp(Ln,Ze),n.lookAt(Lt),n.aspect=xe,n.fov=Fe,n.updateProjectionMatrix(),n.updateMatrixWorld(),Te=!1,B==="atlas")for(let[Ke,bt,Ht,dn]of be){let wn=Yn(bt,Ht,dn).project(n);Ke.style.left=bi((1+wn.x)*innerWidth/2,Ke.offsetWidth/2+3,innerWidth-Ke.offsetWidth/2-3)+"px",Ke.style.top=bi((1-wn.y)*innerHeight/2,24,innerHeight-24)+"px"}}function nn(K){if(Y+=K,B==="explore"){let[xe,Fe,Ze,Ke]=Jt.read();W+=K*Ze*2;let bt=Ke?5.6:3.35,Ht=0;if(He){let{id:wi,start:nr}=He,ci=u[wi],Us=(Y-nr)/.56;ci&&(ci.rotation.y=-1.4*bi(Us,0,1)),Us>=1&&(ci&&(ci.rotation.y=0),De(wi))}else if(xe||Fe){he(),rt("tips").hidden=!0;let wi=bi(Math.hypot(xe,Fe),1,2),nr=(xe*Math.cos(W)-Fe*Math.sin(W))*bt/wi,ci=(-xe*Math.sin(W)-Fe*Math.cos(W))*bt/wi,Us=Math.max(1,Math.ceil(K*bt/.15)),p0=v.clone();for(let df=0;df<Us;df++)oe().free(v.x+nr*K/Us,v.z)&&(v.x+=nr*K/Us),oe().free(v.x,v.z+ci*K/Us)&&(v.z+=ci*K/Us);Ht=Dn(p0,v),M.rotation.y=Math.atan2(nr,ci)}else if(Ht=A(M,Le,bt*K),!Le.length){let wi=ze;he(),wi?.()}if(B!=="explore"){cs(K);return}let dn=(Y-Oe)/.69;dn>=1&&v.y>0&&vt.play("land"),v.y=dn<=1?(Tt.reducedMotion?.34:.72)*4*dn*(1-dn):0;let wn=Be(M);wn&&(wn.position.y=.028-v.y),M.userData.tick(Y,K,Ht/K,dn<1?"jump":Y<ue?de:Ht?Ke?"run":"walk":"idle"),li(K),J?.userData.tick(Y,K,0,Y<C?"talk":"idle"),Dt(),vt.update(v,Ht>.01);let vn=Rr(Ft);if(w.visible=!H()&&!!vn,w.visible){let wi=vn==="build"?{x:-12,z:9.5}:Ar(si[vn],1.05);w.position.set(wi.x,2.35+.13*Math.sin(3*Y),wi.z),w.rotation.y=Y*2}}else ee()?Ve(K):(Q?.tick?.(Y,K),Q?.update?.(K),vt.update(v,!1));cs(K),!H()&&!Tt.reducedMotion&&(a(Y,K),l(Y),ee()||ke.tick(K,Y)),s(n,Tt.reducedMotion?0:Y,H(),An.dusk,B==="atlas"||B==="build")}let xn=1,yn=0,_n=0,Rn=0,Pr=0,Xi=performance.now(),Fo=null,Dr=e.getContext();function ph(){let xe=xn*Math.min(devicePixelRatio,Math.sqrt((Ls==="high"?194e4:Ls==="balanced"?115e4:6e5)/(innerWidth*innerHeight)));e.setSize(Math.round(innerWidth*xe),Math.round(innerHeight*xe),!1),Te=!0}function ff(){requestAnimationFrame(ff);let K=performance.now(),xe=bi((K-Xi)*.001,.001,.21);if(Xi=K,document.hidden||Qt.open||Dr.isContextLost()){Rn=K;return}if(nn(xe),Fo){if(Dr.clientWaitSync(Fo,0,0)===Dr.TIMEOUT_EXPIRED)return;if(Dr.deleteSync(Fo),Fo=null,K-Rn<8e3&&(yn++,_n+=K-Rn),yn>22||yn>=4&&_n/yn>120){let Fe=_n/yn,Ze=Fe>120?Math.max(.55,xn*.72):Fe>48?Math.max(.55,xn*.85):Fe<24?Math.min(1,xn*1.1):xn;Ze!==xn&&(xn=Ze,ph()),_n=yn=0}}f(n,An.dusk,B,H(),K,Tt.reducedMotion?0:Y),e.render(t,n),Pr++,Rn=K,Fo=Dr.fenceSync(Dr.SYNC_GPU_COMMANDS_COMPLETE,0)}if(e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,addEventListener("resize",ph),ph(),me(),Ae(),pe("explore"),Mi(),location.hash==="#qa"){let K=Object.fromEntries(Object.entries(si).map(([xe,Fe])=>{let Ze=Ar(Fe),Ke=g.path(v,Ze).at(-1);return[xe,!!Ke&&Dn(Ke,Ze)<.01]}));window.bqQA=()=>{let xe={};t.updateMatrixWorld(!0);let Fe=Ze=>{let Ke=Ze.clone().project(n);return{x:(1+Ke.x)*innerWidth/2,y:(1-Ke.y)*innerHeight/2}};return(Q?.root||t).traverseVisible(Ze=>{let Ke=Ze.userData.action;if(!Ke||xe[Ke])return;let bt=new Ri().setFromObject(Ze).getCenter(Yn());xe[Ke]=Fe(bt)}),{access:K,mode:B,phase:k?.phase||Ie?.phase,kind:I,boat:ke.position.toArray(),heading:ke.heading,location:N,targets:xe,player:v.toArray(),dog:p.toArray(),first:le,fetching:Ce?.phase,quality:Ls,serial:Pr,scale:xn,frames:yn,average:_n/(yn||1),calls:e.info.render.calls,triangles:e.info.render.triangles,memory:e.info.memory,center:Fe(Yn(-12,0,9.5)),door:Fe(Yn(-11.9,1.3,1))}}}addEventListener("pagehide",K=>{K.persisted||(vt.dispose(),e.dispose())}),addEventListener("pageshow",K=>{K.persisted&&location.reload()}),addEventListener("storage",K=>{K.key===y2&&(hf=!0,vi("Progress changed"),Kn("Another tab saved your game. Reload to continue with the newest progress."),Nt("Reload",()=>location.reload()))}),i.addEventListener("webglcontextlost",K=>{K.preventDefault(),vi("Graphics paused"),Nt("Restart world",()=>location.reload()),Uo("Play classic","./classic.html")}),ff(),await f0(),rt("loading").remove()}_2().catch(i=>{console.error(i),rt("loader").textContent="3D is unavailable in this browser. Try the classic village."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
