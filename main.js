"use strict";var xl=Object.defineProperty;var fp=Object.getOwnPropertyDescriptor;var pp=Object.getOwnPropertyNames;var mp=Object.prototype.hasOwnProperty;var gp=(i,t)=>{for(var e in t)xl(i,e,{get:t[e],enumerable:!0})},xp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of pp(t))!mp.call(i,s)&&s!==e&&xl(i,s,{get:()=>t[s],enumerable:!(n=fp(t,s))||n.enumerable});return i};var _p=i=>xp(xl({},"__esModule",{value:!0}),i);var mv={};gp(mv,{default:()=>pl});module.exports=_p(mv);var Rn=require("obsidian");var Id=0,eh=1,Pd=2;var Ss=1,Ld=2,fr=3,ns=0,cn=1,Se=2,Es=0,pr=1,nh=2,ih=3,sh=4,Dd=5;var Ts=100,Nd=101,Ud=102,Fd=103,Od=104,Bd=200,Hd=201,zd=202,kd=203,rh=204,oh=205,Gd=206,Vd=207,Wd=208,Xd=209,qd=210,Yd=211,Zd=212,$d=213,Jd=214,Sa=0,Ea=1,Ta=2,js=3,wa=4,Aa=5,Ra=6,Ca=7,ah=0,Kd=1,jd=2,di=0,ch=1,lh=2,hh=3,_o=4,uh=5,dh=6,fh=7;var ph=300,Ni=301,is=302,yo=303,vo=304,Ia=1e3,oi=1001,Pa=1002,Oe=1003,ic=1004;var mh=1005;var Mn=1006,Qd=1007;var ws=1008;var wn=1009,gh=1010,xh=1011,mr=1012,sc=1013,Kn=1014,Sn=1015,jn=1016,rc=1017,oc=1018,As=1020,_h=35902,yh=35899,vh=1021,Mh=1022,Qn=1023,ci=1026,fi=1027,ac=1028,cc=1029,ss=1030,lc=1031;var hc=1033,Mo=33776,bo=33777,So=33778,Eo=33779,uc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,xc=37496,_c=37488,yc=37489,To=37490,vc=37491,Mc=37808,bc=37809,Sc=37810,Ec=37811,Tc=37812,wc=37813,Ac=37814,Rc=37815,Cc=37816,Ic=37817,Pc=37818,Lc=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,Hc=36284,wo=36285,zc=36286;var Vr=2300,La=2301,Ma=2302,Vl=2303,Wl=2400,Xl=2401,ql=2402;var tf=3200;var kc=0,ef=1,Ui="",rn="srgb",Wr="srgb-linear",Xr="linear",Ae="srgb";var ba=7680;var nf=519,sf=512,rf=513,of=514,bh=515,af=516,cf=517,Sh=518,Eh=519,lf=35044;var Th="300 es",On=2e3,Qs=2001;function yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var vp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vp.Float16Array=Float16Array);function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=qr("canvas");return i.style.display="block",i}var Yu={},tr=null;function wh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=uf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=uf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ai(...i){let t=i.join(" ");t in Yu||(Yu[t]=!0,ne(...i))}function df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ff={[Sa]:Sa,[Ta]:Ra,[wa]:wa,[js]:Aa,[Ea]:Ea,[Ra]:Ta,[Ca]:Ca,[Aa]:js},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Hr=Math.PI/180,er=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Ah(i,t){return(i%t+t)%t}function bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sp(i,t,e){return i!==t?(e-i)/(t-i):0}function zr(i,t,e){return(1-e)*i+e*t}function Ep(i,t,e,n){return zr(i,t,1-Math.exp(-e*n))}function Tp(i,t=1){return t-Math.abs(Ah(i,t*2)-t)}function wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cp(i,t){return i+Math.random()*(t-i)}function Ip(i){return i*(.5-Math.random())}function Pp(i){i!==void 0&&(Zu=i);let t=Zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lp(i){return i*Hr}function Dp(i){return i*er}function Np(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Up(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ti={DEG2RAD:Hr,RAD2DEG:er,generateUUID:Rs,clamp:de,euclideanModulo:Ah,mapLinear:bp,inverseLerp:Sp,lerp:zr,damp:Ep,pingpong:Tp,smoothstep:wp,smootherstep:Ap,randInt:Rp,randFloat:Cp,randFloatSpread:Ip,seededRandom:Pp,degToRad:Lp,radToDeg:Dp,isPowerOfTwo:Np,ceilPowerOfTwo:Up,floorPowerOfTwo:Ao,setQuaternionFromProperEuler:Fp,normalize:mf,denormalize:pf},Nh=class Nh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var Rt=Nh,gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],b=r[o+3];if(u!==b||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);x=Math.sin(x*M)/E,a=Math.sin(a*M)/E,c=c*x+d*a,l=l*x+f*a,h=h*x+p*a,u=u*x+b*a}else{c=c*x+d*a,l=l*x+f*a,h=h*x+p*a,u=u*x+b*a;let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var U=Uh,_l=new U,$u=new gn,Fh=class Fh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=s[0],m=s[3],x=s[6],M=s[1],E=s[4],S=s[7],I=s[2],v=s[5],_=s[8];return r[0]=o*b+a*M+c*I,r[3]=o*m+a*E+c*v,r[6]=o*x+a*S+c*_,r[1]=l*b+h*M+u*I,r[4]=l*m+h*E+u*v,r[7]=l*x+h*S+u*_,r[2]=d*b+f*M+p*I,r[5]=d*m+f*E+p*v,r[8]=d*x+f*S+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=u*b,t[1]=(s*l-h*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(h*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=f*b,t[7]=(n*c-l*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var re=Fh,yl=new re,Ju=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var xe=Op();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=qr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Hp=0,Ml=new U,bn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=Mn,o=ws,a=Qn,c=wn,l=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Rs(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ia:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ia:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ph;bn.DEFAULT_ANISOTROPY=1;var Oh=class Oh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],b=c[2],m=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,S=(f+1)/2,I=(x+1)/2,v=(h+d)/4,_=(u+b)/4,T=(p+m)/4;return E>S&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=v/n,r=_/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=v/s,r=T/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=_/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-b)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oh.prototype.isVector4=!0;var Pe=Oh,Na=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nc=class nc{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,p,b,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,p,b,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,b=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-b*l,e[9]=-a*c,e[2]=b-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,b=l*u;e[0]=d+b*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=b+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,b=l*u;e[0]=d-b*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=b-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,b=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+b,e[1]=c*u,e[5]=b*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,b=a*l;e[0]=c*h,e[4]=b-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-b*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,b=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+b,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=b*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,kp)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ki.crossVectors(n,Cn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ki.crossVectors(n,Cn)),ki.normalize(),Xo.crossVectors(Cn,ki),s[0]=ki.x,s[4]=Xo.x,s[8]=Cn.x,s[1]=ki.y,s[5]=Xo.y,s[9]=Cn.y,s[2]=ki.z,s[6]=Xo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],m=n[10],x=n[14],M=n[3],E=n[7],S=n[11],I=n[15],v=s[0],_=s[4],T=s[8],F=s[12],R=s[1],B=s[5],D=s[9],H=s[13],z=s[2],K=s[6],ot=s[10],W=s[14],pt=s[3],nt=s[7],st=s[11],gt=s[15];return r[0]=o*v+a*R+c*z+l*pt,r[4]=o*_+a*B+c*K+l*nt,r[8]=o*T+a*D+c*ot+l*st,r[12]=o*F+a*H+c*W+l*gt,r[1]=h*v+u*R+d*z+f*pt,r[5]=h*_+u*B+d*K+f*nt,r[9]=h*T+u*D+d*ot+f*st,r[13]=h*F+u*H+d*W+f*gt,r[2]=p*v+b*R+m*z+x*pt,r[6]=p*_+b*B+m*K+x*nt,r[10]=p*T+b*D+m*ot+x*st,r[14]=p*F+b*H+m*W+x*gt,r[3]=M*v+E*R+S*z+I*pt,r[7]=M*_+E*B+S*K+I*nt,r[11]=M*T+E*D+S*ot+I*st,r[15]=M*F+E*H+S*W+I*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],b=t[7],m=t[11],x=t[15],M=c*f-l*d,E=a*f-l*u,S=a*d-c*u,I=o*f-l*h,v=o*d-c*h,_=o*u-a*h;return e*(b*M-m*E+x*S)-n*(p*M-m*I+x*v)+s*(p*E-b*I+x*_)-r*(p*S-b*v+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],b=t[13],m=t[14],x=t[15],M=e*a-n*o,E=e*c-s*o,S=e*l-r*o,I=n*c-s*a,v=n*l-r*a,_=s*l-r*c,T=h*b-u*p,F=h*m-d*p,R=h*x-f*p,B=u*m-d*b,D=u*x-f*b,H=d*x-f*m,z=M*H-E*D+S*B+I*R-v*F+_*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/z;return t[0]=(a*H-c*D+l*B)*K,t[1]=(s*D-n*H-r*B)*K,t[2]=(b*_-m*v+x*I)*K,t[3]=(d*v-u*_-f*I)*K,t[4]=(c*R-o*H-l*F)*K,t[5]=(e*H-s*R+r*F)*K,t[6]=(m*S-p*_-x*E)*K,t[7]=(h*_-d*S+f*E)*K,t[8]=(o*D-a*R+l*T)*K,t[9]=(n*R-e*D-r*T)*K,t[10]=(p*v-b*S+x*M)*K,t[11]=(u*S-h*v-f*M)*K,t[12]=(a*F-o*B-c*T)*K,t[13]=(e*B-n*F+s*T)*K,t[14]=(b*E-p*I-m*M)*K,t[15]=(h*I-u*E+d*M)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,b=o*h,m=o*u,x=a*u,M=c*l,E=c*h,S=c*u,I=n.x,v=n.y,_=n.z;return s[0]=(1-(b+x))*I,s[1]=(f+S)*I,s[2]=(p-E)*I,s[3]=0,s[4]=(f-S)*v,s[5]=(1-(d+x))*v,s[6]=(m+M)*v,s[7]=0,s[8]=(p+E)*_,s[9]=(m-M)*_,s[10]=(1-(d+b))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),c=Bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let l=1/o,h=1/a,u=1/c;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=On,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,b;if(c)p=r/(o-r),b=o*r/(o-r);else if(a===On)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Qs)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,b;if(c)p=1/(o-r),b=o/(o-r);else if(a===On)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===Qs)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};nc.prototype.isMatrix4=!0;var pe=nc,Bs=new U,Xn=new pe,zp=new U(0,0,0),kp=new U(1,1,1),ki=new U,Xo=new U,Cn=new U,ju=new pe,Qu=new gn,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,td=new U,Hs=new gn,Si=new pe,qo=new U,Lr=new U,Vp=new U,Wp=new gn,ed=new U(1,0,0),nd=new U(0,1,0),id=new U(0,0,1),sd={type:"added"},Xp={type:"removed"},zs={type:"childadded",child:null},bl={type:"childremoved",child:null},Sl=!0,El=!0,Ye=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new xn,n=new gn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new re}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=El,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Lr,qo,this.up):Si.lookAt(qo,Lr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Si),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),zs.child=t,this.dispatchEvent(zs),zs.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),El=t}};Ye.DEFAULT_UP=new U(0,1,0);var le=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),x=this._getHandJoint(l,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Ah(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tl(o,r,t+1/3),this.g=Tl(o,r,t),this.b=Tl(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return xe.workingToColorSpace(pn.copy(this),t),Math.round(de(pn.r*255,0,255))*65536+Math.round(de(pn.g*255,0,255))*256+Math.round(de(pn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=rn){xe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(ps),qn.s===0&&(qn.h=ps.h),ps.s===0&&(ps.h=qn.h);let n=zr(qn.h,ps.h,e),s=zr(qn.s,ps.s,e),r=zr(qn.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Bt;Bt.NAMES=gf;var sr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$r=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new U,Ei=new U,wl=new U,Ti=new U,ks=new U,Gs=new U,rd=new U,Al=new U,Rl=new U,Cl=new U,Il=new Pe,Pl=new Pe,Ll=new Pe,Jr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),Ei.subVectors(n,e),wl.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(Ei),c=Yn.dot(wl),l=Ei.dot(Ei),h=Ei.dot(wl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Pl,r.y),o.addScaledVector(Ll,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),Ei.subVectors(t,e),Yn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Yn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),Gs.subVectors(r,n),Al.subVectors(t,n);let c=ks.dot(Al),l=Gs.dot(Al);if(c<=0&&l<=0)return e.copy(n);Rl.subVectors(t,s);let h=ks.dot(Rl),u=Gs.dot(Rl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(ks,o);Cl.subVectors(t,r);let f=ks.dot(Cl),p=Gs.dot(Cl);if(p>=0&&f<=p)return e.copy(r);let b=f*l-c*p;if(b<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Gs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return rd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(rd,a);let x=1/(m+b+d);return o=b*x,a=d*x,e.copy(n).addScaledVector(ks,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Dr),Zo.subVectors(this.max,Dr),Vs.subVectors(t.a,Dr),Ws.subVectors(t.b,Dr),Xs.subVectors(t.c,Dr),!Dl(Yp,Vs,Ws,Xs,Zo)))return!1;Gi.subVectors(Ws,Vs),Vi.subVectors(Xs,Ws),ms.subVectors(Vs,Xs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ms.z,ms.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ms.z,0,-ms.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ms.y,ms.x,0];return Dl(e,Vs,Ws,Xs,Zo)?($o.crossVectors(Gi,Vi),e=[$o.x,$o.y,$o.z],Dl(e,Vs,Ws,Xs,Zo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new U,new U,new U,new U,new U,new U,new U,new U],Zn=new U,Yo=new Bn,Vs=new U,Ws=new U,Xs=new U,Gi=new U,Vi=new U,ms=new U,Dr=new U,Zo=new U,$o=new U,gs=new U,Yp=[1,0,0,0,1,0,0,0,1];function Dl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),c=t.dot(gs),l=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var qe=new U,Jo=new Rt,Zp=0,Ge=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lf,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jo.fromBufferAttribute(this,e),Jo.applyMatrix3(t),this.setXY(e,Jo.x,Jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.array)}};var rr=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var or=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},$p=new Bn,Nr=new U,Nl=new U,Jn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Nl)),this.expandByPoint(Nr.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jp=0,Fn=new pe,Ul=new Ye,qs=new U,In=new Bn,Ur=new Bn,si=new U,Ko=new U,jo=new U,ye=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?or:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Ul.lookAt(t),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Ko.addVectors(this.boundingBox.min,In.min),jo.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Ko.addVectors(In.min,Ur.min),jo.addVectors(In.max,Ur.max),In.expandByPoint(Ko),In.expandByPoint(jo)):(In.expandByPoint(Ur.min),In.expandByPoint(Ur.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(si));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)si.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(t,l),si.add(qs)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new U,c[F]=new U;let h=new U,u=new U,d=new U,f=new Rt,p=new Rt,b=new Rt,m=new U,x=new U;function M(F,R,B){l[F]=l[R]=l[B]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,B),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,R),b.fromBufferAttribute(r,B),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let D=1/(p.x*b.y-b.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(D),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(D),a[F].add(m),a[R].add(m),a[B].add(m),c[F].add(x),c[R].add(x),c[B].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,R=E.length;F<R;++F){let B=E[F],D=B.start,H=B.count;for(let z=D,K=Math.min(t.count,D+H);z<K;z+=3)M(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new U,I=new U,v=new U,_=new U;function T(F){v.fromBufferAttribute(s,F),_.copy(v);let R=a[F];S.copy(R),S.sub(v.multiplyScalar(v.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),I.crossVectors(_,R);let D=I.dot(c[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,D)}for(let F=0,R=n.count;F<R;++F)l[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),b=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?f=c[b]*a.data.stride+a.offset:f=c[b]*h;for(let x=0;x<h;x++)d[p++]=l[f++]}return new Ge(d,h,u)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fl=new U,Kp=new U,jp=new re,$n=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fl.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jp.getNormalMatrix(t),s=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qp=0,Ci=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=pr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=oh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new U,Ol=new U,Qo=new U,ta=new U,Kr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ol.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=ta.dot(this.direction),c=-ta.dot(Qo),l=ta.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(Qo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,b=e.y-o.y,m=e.z-o.z,x=n.x-o.x,M=n.y-o.y,E=n.z-o.z,S=Math.abs(c),I=Math.abs(l),v=Math.abs(h),_,T,F,R,B,D,H,z,K,ot,W,pt;if(S>=I&&S>=v?(F=c,D=u,K=p,pt=x,c>=0?(_=l,T=h,R=d,B=f,H=b,z=m,ot=M,W=E):(_=h,T=l,R=f,B=d,H=m,z=b,ot=E,W=M)):I>=v?(F=l,D=d,K=b,pt=M,l>=0?(_=h,T=c,R=f,B=u,H=m,z=p,ot=E,W=x):(_=c,T=h,R=u,B=f,H=p,z=m,ot=x,W=E)):(F=h,D=f,K=m,pt=E,h>=0?(_=c,T=l,R=u,B=d,H=p,z=b,ot=x,W=M):(_=l,T=c,R=d,B=u,H=b,z=p,ot=M,W=x)),F===0)return null;let nt=_/F,st=T/F,gt=1/F,Pt=R-nt*D,It=B-st*D,j=H-nt*K,_t=z-st*K,St=ot-nt*pt,zt=W-st*pt,xt=St*_t-zt*j,Tt=Pt*zt-It*St,Kt=j*It-_t*Pt;if(s){if(xt<0||Tt<0||Kt<0)return null}else if((xt<0||Tt<0||Kt<0)&&(xt>0||Tt>0||Kt>0))return null;let Ot=xt+Tt+Kt;if(Ot===0)return null;let Gt=gt*(xt*D+Tt*K+Kt*pt);return(Ot>0?Gt<0:Gt>0)?null:this.at(Gt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new pe,xs=new Kr,ea=new Jn,ad=new U,na=new U,ia=new U,sa=new U,cd=new U,ld=new U,hd=new U,ra=new Rt,oa=new Rt,aa=new Rt,Bl=new Pe,ca=new Pe,ud=new U,la=new U,Ce=class extends Ye{constructor(t=new ye,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){ca.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Bl.fromBufferAttribute(o[l],e),a?ca.addScaledVector(Bl,u):ca.addScaledVector(Bl.sub(n),u))}n.add(ca)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(ea.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ea,ad)===null||xs.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),xs.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=d.length;p<b;p++){let m=d[p],x=o[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,I=E;S<I;S+=3){let v=a.getX(S),_=a.getX(S+1),T=a.getX(S+2);s=ha(this,x,t,n,l,h,u,v,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let m=p,x=b;m<x;m+=3){let M=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);s=ha(this,o,t,n,l,h,u,M,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,b=d.length;p<b;p++){let m=d[p],x=o[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,I=E;S<I;S+=3){let v=S,_=S+1,T=S+2;s=ha(this,x,t,n,l,h,u,v,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=p,x=b;m<x;m+=3){let M=m,E=m+1,S=m+2;s=ha(this,o,t,n,l,h,u,M,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function tm(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ns,a),c===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(la);return l<e.near||l>e.far?null:{distance:l,point:la.clone(),object:i}}function ha(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,na),i.getVertexAttribute("position",c,ia),i.getVertexAttribute("position",l,sa);let h=tm(i,t,e,n,na,ia,sa,ud);if(h){let u=new U;Jr.getBarycoord(ud,na,ia,sa,u),s&&(i.getVertexAttribute("uv",a,ra),i.getVertexAttribute("uv",c,oa),i.getVertexAttribute("uv",l,aa),h.uv=new Rt().addScaledVector(ra,u.x).addScaledVector(oa,u.y).addScaledVector(aa,u.z)),r&&(i.getVertexAttribute("uv1",a,ra),i.getVertexAttribute("uv1",c,oa),i.getVertexAttribute("uv1",l,aa),h.uv1=new Rt().addScaledVector(ra,u.x).addScaledVector(oa,u.y).addScaledVector(aa,u.z)),o&&(i.getVertexAttribute("normal",a,cd),i.getVertexAttribute("normal",c,ld),i.getVertexAttribute("normal",l,hd),h.normal=new U().addScaledVector(cd,u.x).addScaledVector(ld,u.y).addScaledVector(hd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};Jr.getNormal(na,ia,sa,d.normal),h.face=d,h.barycoord=u}return h}var jr=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Oe,h=Oe,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new pe,dd=new pe,ua=[],fd=new Bn,em=new pe,Fr=new Ce,Or=new Jn,Ii=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),fd.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Or.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),dd.multiplyMatrices(n,Ys),Fr.matrixWorld=dd,Fr.raycast(t,ua);for(let o=0,a=ua.length;o<a;o++){let c=ua[o];c.instanceId=r,c.object=this,e.push(c)}ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,ac,Sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Jn,nm=new Rt(.5,.5),da=new U,Xi=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],x=r[11],M=r[12],E=r[13],S=r[14],I=r[15];if(s[0].setComponents(l-o,f-h,x-p,I-M).normalize(),s[1].setComponents(l+o,f+h,x+p,I+M).normalize(),s[2].setComponents(l+a,f+u,x+b,I+E).normalize(),s[3].setComponents(l-a,f-u,x-b,I-E).normalize(),n)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,f-d,x-m,I-S).normalize();else if(s[4].setComponents(l-c,f-d,x-m,I-S).normalize(),e===On)s[5].setComponents(l+c,f+d,x+m,I+S).normalize();else if(e===Qs)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=nm.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new pe,Fa=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qi=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},md=new pe,Yl=new Kr,fa=new Jn,pa=new U,Yi=class extends Ye{constructor(t=new ye,e=new qi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;md.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(md);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,b=f;p<b;p++){let m=l.getX(p);pa.fromBufferAttribute(u,m),gd(pa,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,b=f;p<b;p++)pa.fromBufferAttribute(u,p),gd(pa,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gd(i,t,e,n,s,r,o){let a=Yl.distanceSqToPoint(i);if(a<e){let c=new U;Yl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Qr=class extends bn{constructor(t=[],e=Ni,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zi=class extends bn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends bn{constructor(t,e,n=Kn,s,r,o,a=Oe,c=Oe,l,h=ci,u=1){if(h!==ci&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends Pi{constructor(t,e=Kn,n=Ni,s,r,o=Oe,a=Oe,c,l=ci){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},be=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(b,m,x,M,E,S,I,v,_,T,F){let R=S/_,B=I/T,D=S/2,H=I/2,z=v/2,K=_+1,ot=T+1,W=0,pt=0,nt=new U;for(let st=0;st<ot;st++){let gt=st*B-H;for(let Pt=0;Pt<K;Pt++){let It=Pt*R-D;nt[b]=It*M,nt[m]=gt*E,nt[x]=z,l.push(nt.x,nt.y,nt.z),nt[b]=0,nt[m]=0,nt[x]=v>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Pt/_),u.push(1-st/T),W+=1}}for(let st=0;st<T;st++)for(let gt=0;gt<_;gt++){let Pt=d+gt+K*st,It=d+gt+K*(st+1),j=d+(gt+1)+K*(st+1),_t=d+(gt+1)+K*st;c.push(Pt,It,_t),c.push(It,j,_t),pt+=6}a.addGroup(f,pt,F),f+=pt,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hn=class i extends ye{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,b=s+1,m=new U,x=new U;for(let M=0;M<=p;M++){let E=0,S=0,I=0,v=0;if(M<=n){let F=M/n,R=F*Math.PI/2;S=-h-t*Math.cos(R),I=t*Math.sin(R),v=-t*Math.cos(R),E=F*u}else if(M<=n+r){let F=(M-n)/r;S=-h+F*e,I=t,v=0,E=u+F*d}else{let F=(M-n-r)/n,R=F*Math.PI/2;S=h+t*Math.sin(R),I=t*Math.cos(R),v=t*Math.sin(R),E=u+d+F*u}let _=Math.max(0,Math.min(1,E/f)),T=0;M===0?T=-.5/s:M===p&&(T=.5/s);for(let F=0;F<=s;F++){let R=F/s,B=R*Math.PI*2,D=Math.sin(B),H=Math.cos(B);x.x=-I*H,x.y=S,x.z=I*D,a.push(x.x,x.y,x.z),m.set(-I*H,v,I*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(R+T,_)}if(M>0){let F=(M-1)*b;for(let R=0;R<s;R++){let B=F+R,D=F+R+1,H=M*b+R,z=M*b+R+1;o.push(B,D,H),o.push(D,z,H)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},no=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,h=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oe=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],m=n/2,x=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function M(){let S=new U,I=new U,v=0,_=(e-t)/n;for(let T=0;T<=r;T++){let F=[],R=T/r,B=R*(e-t)+t;for(let D=0;D<=s;D++){let H=D/s,z=H*c+a,K=Math.sin(z),ot=Math.cos(z);I.x=B*K,I.y=-R*n+m,I.z=B*ot,u.push(I.x,I.y,I.z),S.set(K,_,ot).normalize(),d.push(S.x,S.y,S.z),f.push(H,1-R),F.push(p++)}b.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let R=b[F][T],B=b[F+1][T],D=b[F+1][T+1],H=b[F][T+1];(t>0||F!==0)&&(h.push(R,B,H),v+=3),(e>0||F!==r-1)&&(h.push(B,D,H),v+=3)}l.addGroup(x,v,0),x+=v}function E(S){let I=p,v=new Rt,_=new U,T=0,F=S===!0?t:e,R=S===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let B=p;for(let D=0;D<=s;D++){let z=D/s*c+a,K=Math.cos(z),ot=Math.sin(z);_.x=F*ot,_.y=m*R,_.z=F*K,u.push(_.x,_.y,_.z),d.push(0,R,0),v.x=K*.5+.5,v.y=ot*.5*R+.5,f.push(v.x,v.y),p++}for(let D=0;D<s;D++){let H=I+D,z=B+D;S===!0?h.push(z,z+1,H):h.push(z+1,z,H),T+=3}l.addGroup(x,T,S===!0?1:2),x+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ze=class i extends oe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cr=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new U,S=new U,I=new U;for(let v=0;v<e.length;v+=3)f(e[v+0],E),f(e[v+1],S),f(e[v+2],I),c(E,S,I,M)}function c(M,E,S,I){let v=I+1,_=[];for(let T=0;T<=v;T++){_[T]=[];let F=M.clone().lerp(S,T/v),R=E.clone().lerp(S,T/v),B=v-T;for(let D=0;D<=B;D++)D===0&&T===v?_[T][D]=F:_[T][D]=F.clone().lerp(R,D/B)}for(let T=0;T<v;T++)for(let F=0;F<2*(v-T)-1;F++){let R=Math.floor(F/2);F%2===0?(d(_[T][R+1]),d(_[T+1][R]),d(_[T][R])):(d(_[T][R+1]),d(_[T+1][R+1]),d(_[T+1][R]))}}function l(M){let E=new U;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(M),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let M=new U;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let S=m(M)/2/Math.PI+.5,I=x(M)/Math.PI+.5;o.push(S,1-I)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let E=o[M+0],S=o[M+2],I=o[M+4],v=Math.max(E,S,I),_=Math.min(E,S,I);v>.9&&_<.1&&(E<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,E){let S=M*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function p(){let M=new U,E=new U,S=new U,I=new U,v=new Rt,_=new Rt,T=new Rt;for(let F=0,R=0;F<r.length;F+=9,R+=6){M.set(r[F+0],r[F+1],r[F+2]),E.set(r[F+3],r[F+4],r[F+5]),S.set(r[F+6],r[F+7],r[F+8]),v.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),T.set(o[R+4],o[R+5]),I.copy(M).add(E).add(S).divideScalar(3);let B=m(I);b(v,R+0,M,B),b(_,R+2,E,B),b(T,R+4,S,B)}}function b(M,E,S,I){I<0&&M.x===1&&(o[E]=M.x-1),S.x===0&&S.z===0&&(o[E]=I/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},lr=class i extends cr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,c=new pe;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oa=class extends hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xd=new U,_d=new U,Hl=new Ch,zl=new Ch,kl=new Ch,Dn=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),l=_d);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Hl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,b,m),zl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,b,m),kl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),zl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),kl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Hl.calc(c),zl.calc(c),kl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function im(i,t){let e=1-i;return e*e*t}function sm(i,t){return 2*(1-i)*i*t}function rm(i,t){return i*i*t}function kr(i,t,e,n){return im(i,t)+sm(i,e)+rm(i,n)}function om(i,t){let e=1-i;return e*e*e*t}function am(i,t){let e=1-i;return 3*e*e*i*t}function cm(i,t){return 3*(1-i)*i*i*t}function lm(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return om(i,t)+am(i,e)+cm(i,n)+lm(i,s)}var io=class extends Ln{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends Ln{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y),Gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends Ln{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Ln{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Ln{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Ln{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y),kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Li=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(yd(a,c.x,l.x,h.x,u.x),yd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},za=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:Dn,CubicBezierCurve:io,CubicBezierCurve3:Ba,EllipseCurve:hr,LineCurve:so,LineCurve3:Ha,QuadraticBezierCurve:ro,QuadraticBezierCurve3:oo,SplineCurve:Li}),ka=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new za[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ao=class extends ka{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new so(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ro(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new io(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Li(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new hr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$i=class extends ao{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ao().fromJSON(s))}return this}};function hm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=mm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return co(r,o,e,a,c,l,0),o}function xf(i,t,e,n,s){let r;if(s===wm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=vd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=vd(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(ho(r),r=r.next),r}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Fe(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&vm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?dm(i,n,s,r):um(i)){t.push(c.i,i.i,l.i),ho(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=fm(vs(i),t),co(i,t,e,n,s,r,2)):o===2&&pm(i,t,e,n,s,r):co(vs(i),t,e,n,s,r,1);break}}}function um(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Br(s,a,r,c,o,l,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),b=Math.max(a,c,l),m=Math.max(h,u,d),x=Zl(f,p,t,e,n),M=Zl(b,m,t,e,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=x&&S&&S.z<=M;){if(E.x>=f&&E.x<=b&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Br(a,h,c,u,l,d,E.x,E.y)&&Fe(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=b&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Br(a,h,c,u,l,d,S.x,S.y)&&Fe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=x;){if(E.x>=f&&E.x<=b&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Br(a,h,c,u,l,d,E.x,E.y)&&Fe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=b&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Br(a,h,c,u,l,d,S.x,S.y)&&Fe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function fm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ur(n,s)&&yf(n,e,e.next,s)&&lo(n,s)&&lo(s,n)&&(t.push(n.i,e.i,s.i),ho(e),ho(e.next),e=i=s),e=e.next}while(e!==i);return vs(e)}function pm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sm(o,a)){let c=vf(o,a);o=vs(o,o.next),c=vs(c,c.next),co(o,t,e,n,s,r,0),co(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=xf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(bm(l))}s.sort(gm);for(let r=0;r<s.length;r++)e=xm(s[r],e);return e}function gm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function xm(i,t){let e=_m(i,t);if(!e)return t;let n=vf(e,i);return vs(n,n.next),vs(e,e.next)}function _m(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&_f(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);lo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ym(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ym(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function vm(i,t,e,n){let s=i;do s.z===0&&(s.z=Zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function bm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _f(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Br(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&_f(i,t,e,n,s,r,o,a)}function Sm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Em(i,t)&&(lo(i,t)&&lo(t,i)&&Tm(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||ur(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function yf(i,t,e,n){let s=ga(Fe(i,t,e)),r=ga(Fe(i,t,n)),o=ga(Fe(e,n,i)),a=ga(Fe(e,n,t));return!!(s!==r&&o!==a||s===0&&ma(i,e,t)||r===0&&ma(i,n,t)||o===0&&ma(e,i,n)||a===0&&ma(e,t,n))}function ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ga(i){return i>0?1:i<0?-1:0}function Em(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Tm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vf(i,t){let e=$l(i.i,i.x,i.y),n=$l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vd(i,t,e,n){let s=$l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jl=class{static triangulate(t,e,n=2){return hm(t,e,n)}},ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Md(t),bd(n,t);let o=t.length;e.forEach(Md);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,bd(n,e[c]);let a=Jl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ms=class i extends ye{constructor(t=new $i([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Am,E,S=!1,I,v,_,T;if(x){E=x.getSpacedPoints(h),S=!0,d=!1;let dt=x.isCatmullRomCurve3?x.closed:!1;I=x.computeFrenetFrames(h,dt),v=new U,_=new U,T=new U}d||(m=0,f=0,p=0,b=0);let F=a.extractPoints(l),R=F.shape,B=F.holes;!ys.isClockWise(R)&&(R=R.reverse());for(let dt=0,bt=B.length;dt<bt;dt++){let X=B[dt];ys.isClockWise(X)&&(B[dt]=X.reverse())}function H(dt){let X=10000000000000001e-36,Z=dt[0];for(let $=1;$<=dt.length;$++){let at=$%dt.length,ct=dt[at],yt=ct.x-Z.x,At=ct.y-Z.y,Et=yt*yt+At*At,O=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(Z.x),Math.abs(Z.y)),q=X*O*O;if(Et<=q){dt.splice(at,1),$--;continue}Z=ct}}H(R),B.forEach(H);let z=B.length,K=R;for(let dt=0;dt<z;dt++){let bt=B[dt];R=R.concat(bt)}function ot(dt,bt,X){return bt||ee("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(bt,X)}let W=R.length;function pt(dt,bt,X){let Z,$,at,ct=dt.x-bt.x,yt=dt.y-bt.y,At=X.x-dt.x,Et=X.y-dt.y,O=ct*ct+yt*yt,q=ct*Et-yt*At;if(Math.abs(q)>Number.EPSILON){let Y=Math.sqrt(O),ft=Math.sqrt(At*At+Et*Et),tt=bt.x-yt/Y,C=bt.y+ct/Y,w=X.x-Et/ft,L=X.y+At/ft,y=((w-tt)*Et-(L-C)*At)/(ct*Et-yt*At);Z=tt+ct*y-dt.x,$=C+yt*y-dt.y;let g=Z*Z+$*$;if(g<=2)return new Rt(Z,$);at=Math.sqrt(g/2)}else{let Y=!1;ct>Number.EPSILON?At>Number.EPSILON&&(Y=!0):ct<-Number.EPSILON?At<-Number.EPSILON&&(Y=!0):Math.sign(yt)===Math.sign(Et)&&(Y=!0),Y?(Z=-yt,$=ct,at=Math.sqrt(O)):(Z=ct,$=yt,at=Math.sqrt(O/2))}return new Rt(Z/at,$/at)}let nt=[];for(let dt=0,bt=K.length,X=bt-1,Z=dt+1;dt<bt;dt++,X++,Z++)X===bt&&(X=0),Z===bt&&(Z=0),nt[dt]=pt(K[dt],K[X],K[Z]);let st=[],gt,Pt=nt.concat();for(let dt=0,bt=z;dt<bt;dt++){let X=B[dt];gt=[];for(let Z=0,$=X.length,at=$-1,ct=Z+1;Z<$;Z++,at++,ct++)at===$&&(at=0),ct===$&&(ct=0),gt[Z]=pt(X[Z],X[at],X[ct]);st.push(gt),Pt=Pt.concat(gt)}let It;if(m===0)It=ys.triangulateShape(K,B);else{let dt=[],bt=[];for(let X=0;X<m;X++){let Z=X/m,$=f*Math.cos(Z*Math.PI/2),at=p*Math.sin(Z*Math.PI/2)+b;for(let ct=0,yt=K.length;ct<yt;ct++){let At=ot(K[ct],nt[ct],at);Tt(At.x,At.y,-$),Z===0&&dt.push(At)}for(let ct=0,yt=z;ct<yt;ct++){let At=B[ct];gt=st[ct];let Et=[];for(let O=0,q=At.length;O<q;O++){let Y=ot(At[O],gt[O],at);Tt(Y.x,Y.y,-$),Z===0&&Et.push(Y)}Z===0&&bt.push(Et)}}It=ys.triangulateShape(dt,bt)}let j=It.length,_t=p+b;for(let dt=0;dt<W;dt++){let bt=d?ot(R[dt],Pt[dt],_t):R[dt];S?(_.copy(I.normals[0]).multiplyScalar(bt.x),v.copy(I.binormals[0]).multiplyScalar(bt.y),T.copy(E[0]).add(_).add(v),Tt(T.x,T.y,T.z)):Tt(bt.x,bt.y,0)}for(let dt=1;dt<=h;dt++)for(let bt=0;bt<W;bt++){let X=d?ot(R[bt],Pt[bt],_t):R[bt];S?(_.copy(I.normals[dt]).multiplyScalar(X.x),v.copy(I.binormals[dt]).multiplyScalar(X.y),T.copy(E[dt]).add(_).add(v),Tt(T.x,T.y,T.z)):Tt(X.x,X.y,u/h*dt)}for(let dt=m-1;dt>=0;dt--){let bt=dt/m,X=f*Math.cos(bt*Math.PI/2),Z=p*Math.sin(bt*Math.PI/2)+b;for(let $=0,at=K.length;$<at;$++){let ct=ot(K[$],nt[$],Z);Tt(ct.x,ct.y,u+X)}for(let $=0,at=B.length;$<at;$++){let ct=B[$];gt=st[$];for(let yt=0,At=ct.length;yt<At;yt++){let Et=ot(ct[yt],gt[yt],Z);S?Tt(Et.x,Et.y+E[h-1].y,E[h-1].x+X):Tt(Et.x,Et.y,u+X)}}}St(),zt();function St(){let dt=s.length/3;if(d){let bt=0,X=W*bt;for(let Z=0;Z<j;Z++){let $=It[Z];Kt($[2]+X,$[1]+X,$[0]+X)}bt=h+m*2,X=W*bt;for(let Z=0;Z<j;Z++){let $=It[Z];Kt($[0]+X,$[1]+X,$[2]+X)}}else{for(let bt=0;bt<j;bt++){let X=It[bt];Kt(X[2],X[1],X[0])}for(let bt=0;bt<j;bt++){let X=It[bt];Kt(X[0]+W*h,X[1]+W*h,X[2]+W*h)}}n.addGroup(dt,s.length/3-dt,0)}function zt(){let dt=s.length/3,bt=0;xt(K,bt),bt+=K.length;for(let X=0,Z=B.length;X<Z;X++){let $=B[X];xt($,bt),bt+=$.length}n.addGroup(dt,s.length/3-dt,1)}function xt(dt,bt){let X=dt.length;for(;--X>=0;){let Z=X,$=X-1;$<0&&($=dt.length-1);for(let at=0,ct=h+m*2;at<ct;at++){let yt=W*at,At=W*(at+1),Et=bt+Z+yt,O=bt+$+yt,q=bt+$+At,Y=bt+Z+At;Ot(Et,O,q,Y)}}}function Tt(dt,bt,X){c.push(dt),c.push(bt),c.push(X)}function Kt(dt,bt,X){Gt(dt),Gt(bt),Gt(X);let Z=s.length/3,$=M.generateTopUV(n,s,Z-3,Z-2,Z-1);te($[0]),te($[1]),te($[2])}function Ot(dt,bt,X,Z){Gt(dt),Gt(bt),Gt(Z),Gt(bt),Gt(X),Gt(Z);let $=s.length/3,at=M.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);te(at[0]),te(at[1]),te(at[3]),te(at[1]),te(at[2]),te(at[3])}function Gt(dt){s.push(c[dt*3+0]),s.push(c[dt*3+1]),s.push(c[dt*3+2])}function te(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new za[s.type]().fromJSON(s)),new i(n,t.options)}},Am={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Rt(r,o),new Rt(a,c),new Rt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],b=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Rt(o,1-c),new Rt(l,1-u),new Rt(d,1-p),new Rt(b,1-x)]:[new Rt(a,1-c),new Rt(h,1-u),new Rt(f,1-p),new Rt(m,1-x)]}};function Rm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Di=class i extends cr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var hi=class i extends cr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},an=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],b=[],m=[];for(let x=0;x<h;x++){let M=x*d-o;for(let E=0;E<l;E++){let S=E*u-r;p.push(S,-M,0),b.push(0,0,1),m.push(E/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let M=0;M<a;M++){let E=M+l*x,S=M+l*(x+1),I=M+1+l*(x+1),v=M+1+l*x;f.push(E,S,v),f.push(S,I,v)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(b,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ji=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new U,p=new Rt;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let x=r+m/n*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let x=0;x<n;x++){let M=x+m,E=M,S=M+n+1,I=M+n+2,v=M+1;a.push(E,S,v),a.push(S,I,v)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ie=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,d=new U,f=[],p=[],b=[],m=[];for(let x=0;x<=n;x++){let M=[],E=x/n,S=o+E*a,I=t*Math.cos(S),v=Math.sqrt(t*t-I*I),_=0;x===0&&o===0?_=.5/e:x===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let F=T/e,R=s+F*r;u.x=-v*Math.cos(R),u.y=I,u.z=v*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(F+_,1-E),M.push(l++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<e;M++){let E=h[x][M+1],S=h[x][M],I=h[x+1][M],v=h[x+1][M+1];(x!==0||o>0)&&f.push(E,S,v),(x!==n-1||c<Math.PI)&&f.push(S,I,v)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(b,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Re=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new U,f=new U,p=new U;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let x=0;x<=s;x++){let M=x/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let x=(s+1)*b+m-1,M=(s+1)*(b-1)+m-1,E=(s+1)*(b-1)+m,S=(s+1)*b+m;c.push(x,M,S),c.push(M,E,S)}this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ki=class i extends ye{constructor(t=new oo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new Rt,h=new U,u=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function b(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),M(),x()}function m(E){h=t.getPointAt(E/e,h);let S=o.normals[E],I=o.binormals[E];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,T=Math.sin(_),F=-Math.cos(_);c.x=F*S.x+T*I.x,c.y=F*S.y+T*I.y,c.z=F*S.z+T*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function x(){for(let E=1;E<=e;E++)for(let S=1;S<=s;S++){let I=(s+1)*(E-1)+(S-1),v=(s+1)*E+(S-1),_=(s+1)*E+S,T=(s+1)*(E-1)+S;p.push(I,v,T),p.push(v,_,T)}}function M(){for(let E=0;E<=e;E++)for(let S=0;S<=s;S++)l.x=E/e,l.y=S/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sd(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Mf={clone:Cs,merge:yn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ga=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Va=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xl:r=t,a=2*e-n;break;case ql:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:o=t,c=2*n-e;break;case ql:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),b=p*p,m=b*p,x=-d*m+2*d*b-d*p,M=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*b+.5*p,S=f*m-f*b;for(let I=0;I!==a;++I)r[I]=x*o[h+I]+M*o[l+I]+E*o[c+I]+S*o[u+I];return r}},qa=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ya=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),b=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*b+o[c+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let b=o[l+p],m=o[c+p],x=f*d+p*2,M=u[x],E=u[x+1],S=t*d+p*2,I=h[S],v=h[S+1],_=Dm(n,e,M,I,s);r[p]=bf(_,b,E,v,m)}return r}};function bf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=bf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Lm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xa(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break;case Vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xa(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xa(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ee("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Mp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ee("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let b=e[u+p];if(b!==e[d+p]||b!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=La;var Qi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Vr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="color";var Ja=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="number";var Ka=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)gn.slerpFlat(r,0,o,l-a,o,l,c);return r}},uo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Nn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Vr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var Qa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new Qa,tc=class{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var es=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fo=class extends es{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gl=new pe,wd=new U,Ad=new U,po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(wd),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_a=new U,ya=new gn,ri=new U,mo=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_a,ya,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ya,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_a,ya,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ya,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new U,Rd=new Rt,Cd=new Rt,mn=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kl=class extends po{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends es{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xo=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jl=class extends po{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends es{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new jl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $s=-90,Js=1,dr=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn($s,Js,t,e);s.layers=this.layers,this.add(s);let r=new mn($s,Js,t,e);r.layers=this.layers,this.add(r);let o=new mn($s,Js,t,e);o.layers=this.layers,this.add(o);let a=new mn($s,Js,t,e);a.layers=this.layers,this.add(a);let c=new mn($s,Js,t,e);c.layers=this.layers,this.add(c);let l=new mn($s,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ec=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",Nm=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",Um="[^"+Ph.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Lh),Om=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),zm=new RegExp("^"+Fm+Om+Bm+Hm+"$"),km=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],Ql=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(t){let e=zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(n)||va.includes(e.objectIndex)||va.includes(s)||va.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Ql;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);var Bh=class Bh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bh.prototype.isMatrix2=!0;var th=Bh;function Dh(i,t,e,n){let s=Gm(n);switch(e){case vh:return i*t;case ac:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case ss:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case fc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:case _c:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case To:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(i){switch(i){case wn:case gh:return{byteLength:1,components:1};case mr:case xh:case jn:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case Kn:case sc:case Sn:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $m(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let b=d[f],m=d[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Yg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Zg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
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
}`,n_=`#if DEPTH_PACKING == 3200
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
}`,i_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#define LAMBERT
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
}`,d_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,f_=`#define MATCAP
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
}`,p_=`#define MATCAP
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
}`,m_=`#define NORMAL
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
}`,g_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x_=`#define PHONG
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
}`,__=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,y_=`#define STANDARD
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
}`,v_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,M_=`#define TOON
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
}`,b_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,S_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,w_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,A_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Jm,alphahash_pars_fragment:Km,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:tg,alphatest_pars_fragment:eg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:cg,iridescence_fragment:lg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:fg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:_g,common:yg,defaultnormal_vertex:vg,displacementmap_pars_vertex:Mg,displacementmap_vertex:bg,emissivemap_fragment:Sg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:wg,envmap_fragment:Ag,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:kg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ng,fog_pars_fragment:Ug,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Og,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:Hg,lights_pars_begin:zg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:qg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Zg,lights_fragment_maps:$g,lights_fragment_end:Jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:ex,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:fx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:bx,opaque_fragment:Sx,packing:Ex,premultiplied_alpha_fragment:Tx,project_vertex:wx,dithering_fragment:Ax,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ux,skinning_pars_vertex:Fx,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:Hx,specularmap_pars_fragment:zx,tonemapping_fragment:kx,tonemapping_pars_fragment:Gx,transmission_fragment:Vx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:$x,background_frag:Jx,backgroundCube_vert:Kx,backgroundCube_frag:jx,cube_vert:Qx,cube_frag:t_,depth_vert:e_,depth_frag:n_,distance_vert:i_,distance_frag:s_,equirect_vert:r_,equirect_frag:o_,linedashed_vert:a_,linedashed_frag:c_,meshbasic_vert:l_,meshbasic_frag:h_,meshlambert_vert:u_,meshlambert_frag:d_,meshmatcap_vert:f_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:x_,meshphong_frag:__,meshphysical_vert:y_,meshphysical_frag:v_,meshtoon_vert:M_,meshtoon_frag:b_,points_vert:S_,points_frag:E_,shadow_vert:T_,shadow_frag:w_,sprite_vert:A_,sprite_frag:R_},Io=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new be(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Es});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=Mn),new dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Ce(new be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ni||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xc(i,t,e){return new Io(i,{minFilter:ws,generateMipmaps:t,type:jn,colorSpace:Wr,depthBuffer:e})}function xr(i,t,e){return new ui({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:cn,blending:Es,depthTest:!1,depthWrite:!1})}function Ef(i){return xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tf(i){return xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C_=256,wf=256,I_=512,kh=class{constructor(t){this._cubeMapGenerator=new Wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ao(6/r),16),C_),a=Math.min(2*o,wf),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xc(o,!1,!1),n.texture.minFilter=Mn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ni||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ao(s),wf),I_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P_(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ht={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},mi={basic:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:yn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:yn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:yn([Ht.points,Ht.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:yn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:yn([Ht.common,Ht.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:yn([Ht.sprite,Ht.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:yn([Ht.common,Ht.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:yn([Ht.lights,Ht.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};mi.physical={uniforms:yn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Gc={r:0,b:0,g:0},L_=new pe,qf=new re;qf.set(-1,0,0,0,1,0,0,0,1);function D_(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function b(I){let v=I.isScene===!0?I.background:null;if(v&&v.isTexture){let _=v.mapping;(_===Ni||_===is||_===yo||_===vo)&&I.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(I):v=t.get(v)}return v}function m(I){let v=I.background,_=f.get(I);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(I,_));let T=I.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==T){let F=v.image;if(!(F&&(v.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new kh(i)),_.renderTarget=p.fromTexture(v,T,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function x(I){let v=!1,_=b(I);_===null?E(o,a):_&&_.isColor&&(E(_,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(I,v){let _=b(v);_&&_.isCubeTexture?(l===void 0&&(l=new Ce(new be(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Cs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,F,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qf),l.material.toneMapped=xe.getTransfer(_.colorSpace)!==Ae,(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ce(new an(2,2),new ui({name:"BackgroundMaterial",uniforms:Cs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=xe.getTransfer(_.colorSpace)!==Ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function E(I,v){I.getRGB(Gc,Ih(i)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,v,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(I,v=1){o.set(I),a=v,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,E(o,a)},render:x,addToRenderList:M,dispose:S}}function N_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(B,D,H,z,K){let ot=!1,W=u(B,z,H,D);r!==W&&(r=W,l(r.object)),ot=f(B,z,H,K),ot&&p(B,z,H,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,S(B,D,H,z),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function u(B,D,H,z){let K=z.wireframe===!0,ot=n[D.id];ot===void 0&&(ot={},n[D.id]=ot);let W=B.isInstancedMesh===!0?B.id:0,pt=ot[W];pt===void 0&&(pt={},ot[W]=pt);let nt=pt[H.id];nt===void 0&&(nt={},pt[H.id]=nt);let st=nt[K];return st===void 0&&(st=d(c()),nt[K]=st),st}function d(B){let D=[],H=[],z=[];for(let K=0;K<e;K++)D[K]=0,H[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:z,object:B,attributes:{},index:null}}function f(B,D,H,z){let K=r.attributes,ot=D.attributes,W=0,pt=H.getAttributes();for(let nt in pt)if(pt[nt].location>=0){let gt=K[nt],Pt=ot[nt];if(Pt===void 0&&(nt==="instanceMatrix"&&B.instanceMatrix&&(Pt=B.instanceMatrix),nt==="instanceColor"&&B.instanceColor&&(Pt=B.instanceColor)),gt===void 0||gt.attribute!==Pt||Pt&&gt.data!==Pt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function p(B,D,H,z){let K={},ot=D.attributes,W=0,pt=H.getAttributes();for(let nt in pt)if(pt[nt].location>=0){let gt=ot[nt];gt===void 0&&(nt==="instanceMatrix"&&B.instanceMatrix&&(gt=B.instanceMatrix),nt==="instanceColor"&&B.instanceColor&&(gt=B.instanceColor));let Pt={};Pt.attribute=gt,gt&&gt.data&&(Pt.data=gt.data),K[nt]=Pt,W++}r.attributes=K,r.attributesNum=W,r.index=z}function b(){let B=r.newAttributes;for(let D=0,H=B.length;D<H;D++)B[D]=0}function m(B){x(B,0)}function x(B,D){let H=r.newAttributes,z=r.enabledAttributes,K=r.attributeDivisors;H[B]=1,z[B]===0&&(i.enableVertexAttribArray(B),z[B]=1),K[B]!==D&&(i.vertexAttribDivisor(B,D),K[B]=D)}function M(){let B=r.newAttributes,D=r.enabledAttributes;for(let H=0,z=D.length;H<z;H++)D[H]!==B[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function E(B,D,H,z,K,ot,W){W===!0?i.vertexAttribIPointer(B,D,H,K,ot):i.vertexAttribPointer(B,D,H,z,K,ot)}function S(B,D,H,z){b();let K=z.attributes,ot=H.getAttributes(),W=D.defaultAttributeValues;for(let pt in ot){let nt=ot[pt];if(nt.location>=0){let st=K[pt];if(st===void 0&&(pt==="instanceMatrix"&&B.instanceMatrix&&(st=B.instanceMatrix),pt==="instanceColor"&&B.instanceColor&&(st=B.instanceColor)),st!==void 0){let gt=st.normalized,Pt=st.itemSize,It=t.get(st);if(It===void 0)continue;let j=It.buffer,_t=It.type,St=It.bytesPerElement,zt=_t===i.INT||_t===i.UNSIGNED_INT||st.gpuType===sc;if(st.isInterleavedBufferAttribute){let xt=st.data,Tt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Kt=st.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<nt.locationSize;Ot++)x(nt.location+Ot,xt.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<nt.locationSize;Ot++)m(nt.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ot=0;Ot<nt.locationSize;Ot++)E(nt.location+Ot,Pt/nt.locationSize,_t,gt,Tt*St,(Kt+Pt/nt.locationSize*Ot)*St,zt)}else{if(st.isInstancedBufferAttribute){for(let xt=0;xt<nt.locationSize;xt++)x(nt.location+xt,st.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let xt=0;xt<nt.locationSize;xt++)m(nt.location+xt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let xt=0;xt<nt.locationSize;xt++)E(nt.location+xt,Pt/nt.locationSize,_t,gt,Pt*St,Pt/nt.locationSize*xt*St,zt)}}else if(W!==void 0){let gt=W[pt];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(nt.location,gt);break;case 3:i.vertexAttrib3fv(nt.location,gt);break;case 4:i.vertexAttrib4fv(nt.location,gt);break;default:i.vertexAttrib1fv(nt.location,gt)}}}}M()}function I(){F();for(let B in n){let D=n[B];for(let H in D){let z=D[H];for(let K in z){let ot=z[K];for(let W in ot)h(ot[W].object),delete ot[W];delete z[K]}}delete n[B]}}function v(B){if(n[B.id]===void 0)return;let D=n[B.id];for(let H in D){let z=D[H];for(let K in z){let ot=z[K];for(let W in ot)h(ot[W].object),delete ot[W];delete z[K]}}delete n[B.id]}function _(B){for(let D in n){let H=n[D];for(let z in H){let K=H[z];if(K[B.id]===void 0)continue;let ot=K[B.id];for(let W in ot)h(ot[W].object),delete ot[W];delete K[B.id]}}}function T(B){for(let D in n){let H=n[D],z=B.isInstancedMesh===!0?B.id:0,K=H[z];if(K!==void 0){for(let ot in K){let W=K[ot];for(let pt in W)h(W[pt].object),delete W[pt];delete K[ot]}delete H[z],Object.keys(H).length===0&&delete n[D]}}}function F(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:R,dispose:I,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function U_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function F_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Qn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==wn&&_!==Sn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:S,maxSamples:I,samples:v}}function O_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,E=M*4,S=x.clippingState||null;c.value=S,S=h(p,d,E,f);for(let I=0;I!==E;++I)S[I]=e[I];x.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let x=f+b*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,S=f;E!==b;++E,S+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Af=256,B_=3,H_=20,Yf=256,Zf=16,z_=3,k_=new U,G_=new Bt,qc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=k_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,b=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(t.background=c.getClearColor(G_));let m=new dr(n,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Af,Ao(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===is?this._setSize(t.image.length===0?Af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xc(t,!1,!1),n=Math.log2(t)-B_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=W_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-z_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Yf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function V_(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function W_(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function X_(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function q_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===yo||f===vo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new Io(p.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",l),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===yo||f===vo,b=f===Ni||f===is;if(p||b){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new qc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||b&&M&&c(M)?(n===null&&(n=new qc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===yo?d.mapping=Ni:f===vo&&(d.mapping=is),d}function c(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function Z_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let b=r.get(p);b&&(t.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function u(p){let b=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let M=b!==null?b.count:m.count-1,E=m.count>=65535?or:rr,S=new E(Math.ceil(M/3)*6,1),I=S.array;if(b!==null){let _=b.array;x=b.version;for(let T=0,F=0;T<M;T+=3){let R=_[T+0],B=_[T+1],D=_[T+2];I[F++]=R,I[F++]=B,I[F++]=B,I[F++]=D,I[F++]=D,I[F++]=R}}else{x=m.version;for(let _=0,T=0;_<M;_+=3){let F=_+0,R=_+1,B=_+2;I[T++]=F,I[T++]=R,I[T++]=R,I[T++]=B,I[T++]=B,I[T++]=F}}S.version=x;let v=r.get(p);v&&t.remove(v),r.set(p,S)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function $_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function J_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K_(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let F=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),b===!0&&(E=3);let S=a.attributes.position.count*E,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let v=new Float32Array(S*I*4*u),_=new Yr(v,S,I,u);_.type=Sn,_.needsUpdate=!0;let T=E*4;for(let R=0;R<u;R++){let B=m[R],D=x[R],H=M[R],z=S*I*4*R;for(let K=0;K<B.count;K++){let ot=K*T;f===!0&&(s.fromBufferAttribute(B,K),v[z+ot+0]=s.x,v[z+ot+1]=s.y,v[z+ot+2]=s.z,v[z+ot+3]=0),p===!0&&(s.fromBufferAttribute(D,K),v[z+ot+4]=s.x,v[z+ot+5]=s.y,v[z+ot+6]=s.z,v[z+ot+7]=0),b===!0&&(s.fromBufferAttribute(H,K),v[z+ot+8]=s.x,v[z+ot+9]=s.y,v[z+ot+10]=s.z,v[z+ot+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Rt(S,I)},n.set(a,d),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function j_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Q_={[ch]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[_o]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function ty(i,t,e,n,s,r){let o=new Pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ye;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ce(h,u),f=new xo(-1,1,1,-1,0,1),p=null,b=null,m=!1,x,M=null,E=[],S=!1,I=performance.now();this.setSize=function(v,_){o.setSize(v,_),a!==null&&a.setSize(v,_),c!==null&&c.setSize(v,_);for(let T=0;T<E.length;T++){let F=E[T];F.setSize&&F.setSize(v,_)}},this.setEffects=function(v){E=v,S=E.length>0&&E[0].isRenderPass===!0;let _=o.width,T=o.height;E.length>0&&a===null&&(a=new Pn(_,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new Pn(_,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&E.some(R=>R.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&l===null&&(l=new Pi(_,T),r===!0&&(l.format=fi,l.type=As)),o.dispose(),o.depthTexture=F?l:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let R=0;R<E.length;R++){let B=E[R];B.setSize&&B.setSize(_,T),F&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(v,_){if(m||v.toneMapping===di&&E.length===0)return!1;if(M=_,_!==null){let T=_.width,F=_.height;(o.width!==T||o.height!==F)&&this.setSize(T,F)}return S===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=di,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=x,m=!0;let _=performance.now(),T=(_-I)/1e3;I=_;let F=o,R=a;for(let B=0;B<E.length;B++){let D=E[B];D.enabled!==!1&&(D.render(v,R,F,T),D.needsSwap!==!1&&(F=R,R=R===a?c:a))}if(p!==v.outputColorSpace||b!==v.toneMapping){p=v.outputColorSpace,b=v.toneMapping,u.defines={},xe.getTransfer(p)===Ae&&(u.defines.SRGB_TRANSFER="");let B=Q_[b];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,v.setRenderTarget(M),v.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var $f=new bn,Jf=new Pi(1,1),Kf=new to(1),jf=new Yr,Qf=new Ua,t0=new Qr,Rf=[],Cf=[],If=new Float32Array(16),Pf=new Float32Array(9),Lf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rf[s];if(r===void 0&&(r=new Float32Array(s),Rf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=Cf[t];e===void 0&&(e=new Int32Array(t),Cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),tn(e,n)}}function oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),tn(e,n)}}function ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;If.set(n),i.uniformMatrix4fv(this.addr,!1,If),tn(e,n)}}function cy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function dy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function $c(i){return i.version===0&&(i.compareFunction=Eh,i.needsUpdate=!0),i}function gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$c(Jf):r=$f,e.setTexture2D(t||r,s)}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qf,s)}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$c(Kf):r=t0,e.setTextureCube(t||r,s)}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function vy(i){switch(i){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return oy;case 35676:return ay;case 5124:case 35670:return cy;case 35667:case 35671:return ly;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return yy}}function My(i,t){i.uniform1fv(this.addr,t)}function by(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function Sy(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function Ey(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function Ty(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wy(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ay(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ry(i,t){i.uniform1iv(this.addr,t)}function Cy(i,t){i.uniform2iv(this.addr,t)}function Iy(i,t){i.uniform3iv(this.addr,t)}function Py(i,t){i.uniform4iv(this.addr,t)}function Ly(i,t){i.uniform1uiv(this.addr,t)}function Dy(i,t){i.uniform2uiv(this.addr,t)}function Ny(i,t){i.uniform3uiv(this.addr,t)}function Uy(i,t){i.uniform4uiv(this.addr,t)}function Fy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$c(Jf):o=$f;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Oy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qf,r[o])}function By(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$c(Kf):o=t0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jf,r[o])}function zy(i){switch(i){case 5126:return My;case 35664:return by;case 35665:return Sy;case 35666:return Ey;case 35674:return Ty;case 35675:return wy;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Iy;case 35669:case 35673:return Py;case 5125:return Ly;case 36294:return Dy;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Hy}}var Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vy(e.type)}},Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zy(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Df(i,t){i.seq.push(t),i.map[t.id]=t}function ky(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),o=Hh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Df(e,l===void 0?new Gh(a,i,t):new Vh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Wh(a),Df(e,u)),e=u}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);ky(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gy=37297,Vy=0;function Wy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Uf=new re;function Xy(i){xe._getMatrix(Uf,xe.workingColorSpace,i);let t=`mat3( ${Uf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wy(i.getShaderSource(t),a)}else return r}function qy(i,t){let e=Xy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yy={[ch]:"Linear",[lh]:"Reinhard",[hh]:"Cineon",[_o]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function Zy(i,t){let e=Yy[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new U;function $y(){xe.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function Ky(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Co(i){return i!==""}function Of(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(Qy,t1)}function t1(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xh(e)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(e1,n1)}function n1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var i1={[Ss]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function s1(i){return i1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r1={[is]:"ENVMAP_MODE_REFRACTION"};function o1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a1={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function c1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a1[i.combine]||"ENVMAP_BLENDING_NONE"}function l1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=s1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o1(e),u=c1(e),d=Jy(e),f=Ky(r),p=s.createProgram(),b,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(b=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?ue.tonemapping_pars_fragment:"",e.toneMapping!==di?Zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),o=Xh(o),o=Of(o,e),o=Bf(o,e),a=Xh(a),a=Of(a,e),a=Bf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+b+o,E=x+m+a,S=Nf(s,s.VERTEX_SHADER,M),I=Nf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,S),s.attachShader(p,I),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(I)||"",z=B.trim(),K=D.trim(),ot=H.trim(),W=!0,pt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,I);else{let nt=Ff(s,S,"vertex"),st=Ff(s,I,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+nt+`
`+st)}else z!==""?ne("WebGLProgram: Program Info Log:",z):(K===""||ot==="")&&(pt=!1);pt&&(R.diagnostics={runnable:W,programLog:z,vertexShader:{log:K,prefix:b},fragmentShader:{log:ot,prefix:m}})}s.deleteShader(S),s.deleteShader(I),_=new gr(s,p),T=jy(s,p)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,Gy)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=I,this}var h1=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yh(t),e.set(t,n)),n}},Yh=class{constructor(t){this.id=h1++,this.code=t,this.usedTimes=0}};function u1(i){return i===ss||i===To||i===wo}function d1(i,t,e,n,s,r){let o=new Zr,a=new qh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,T,F,R,B,D){let H=R.fog,z=B.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||K,ot),pt=d[_.type],nt=n.precision;_.precision!==null&&(nt=n.getMaxPrecision(_.precision),nt!==_.precision&&ne("WebGLProgram.getParameters:",_.precision,"not supported, using",nt,"instead."));let st=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=st!==void 0?st.length:0,Pt=0;z.morphAttributes.position!==void 0&&(Pt=1),z.morphAttributes.normal!==void 0&&(Pt=2),z.morphAttributes.color!==void 0&&(Pt=3);let It,j,_t,St;if(pt){let Ft=mi[pt];It=Ft.vertexShader,j=Ft.fragmentShader}else{It=_.vertexShader,j=_.fragmentShader;let Ft=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,Ft,he),_t=Ft.id,St=he.id}let zt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Tt=B.isInstancedMesh===!0,Kt=B.isBatchedMesh===!0,Ot=!!_.map,Gt=!!_.matcap,te=!!W,dt=te&&W.isPMREMTexture===!0,bt=!!_.aoMap,X=!!_.lightMap,Z=!!_.bumpMap&&_.wireframe===!1,$=!!_.normalMap,at=!!_.displacementMap,ct=!!_.emissiveMap,yt=!!_.metalnessMap,At=!!_.roughnessMap,Et=_.anisotropy>0,O=_.clearcoat>0,q=_.diffuseRoughness>0,Y=_.dispersion>0,ft=_.retroreflectivity>0,tt=_.iridescence>0,C=_.sheen>0,w=_.transmission>0,L=Et&&!!_.anisotropyMap,y=O&&!!_.clearcoatMap,g=O&&!!_.clearcoatNormalMap,P=O&&!!_.clearcoatRoughnessMap,k=q&&!!_.diffuseRoughnessMap,V=tt&&!!_.iridescenceMap,et=tt&&!!_.iridescenceThicknessMap,lt=C&&!!_.sheenColorMap,J=C&&!!_.sheenRoughnessMap,Q=!!_.specularMap,mt=!!_.specularColorMap,Ct=!!_.specularIntensityMap,N=w&&!!_.transmissionMap,ut=w&&!!_.thicknessMap,vt=!!_.gradientMap,wt=!!_.alphaMap,Lt=_.alphaTest>0,Ut=!!_.alphaHash,jt=!!_.extensions,Mt=di;_.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let ae=dt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Vt={shaderID:pt,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:j,defines:_.defines,customVertexShaderID:_t,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:nt,batching:Kt,batchingColor:Kt&&B._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,instancingMorph:Tt&&B.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:Gt,envMap:te,envMapMode:te&&W.mapping,envMapPMREM:dt,envMapMaxLod:dt?ae.length-1:null,envMapSize:dt?ae[0].width:null,aoMap:bt,lightMap:X,bumpMap:Z,normalMap:$,displacementMap:at,emissiveMap:ct,normalMapObjectSpace:$&&_.normalMapType===ef,normalMapTangentSpace:$&&_.normalMapType===kc,packedNormalMap:$&&_.normalMapType===kc&&u1(_.normalMap.format),metalnessMap:yt,roughnessMap:At,anisotropy:Et,anisotropyMap:L,clearcoat:O,clearcoatMap:y,clearcoatNormalMap:g,clearcoatRoughnessMap:P,diffuseRoughness:q,diffuseRoughnessMap:k,dispersion:Y,retroreflection:ft,iridescence:tt,iridescenceMap:V,iridescenceThicknessMap:et,sheen:C,sheenColorMap:lt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:mt,specularIntensityMap:Ct,transmission:w,transmissionMap:N,thicknessMap:ut,gradientMap:vt,opaque:_.transparent===!1&&_.blending===pr&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Ut,combine:_.combine,mapUv:Ot&&f(_.map.channel),aoMapUv:bt&&f(_.aoMap.channel),lightMapUv:X&&f(_.lightMap.channel),bumpMapUv:Z&&f(_.bumpMap.channel),normalMapUv:$&&f(_.normalMap.channel),displacementMapUv:at&&f(_.displacementMap.channel),emissiveMapUv:ct&&f(_.emissiveMap.channel),metalnessMapUv:yt&&f(_.metalnessMap.channel),roughnessMapUv:At&&f(_.roughnessMap.channel),anisotropyMapUv:L&&f(_.anisotropyMap.channel),clearcoatMapUv:y&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:g&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:k&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:V&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:et&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:mt&&f(_.specularColorMap.channel),specularIntensityMapUv:Ct&&f(_.specularIntensityMap.channel),transmissionMapUv:N&&f(_.transmissionMap.channel),thicknessMapUv:ut&&f(_.thicknessMap.channel),alphaMapUv:wt&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($||Et),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(Ot||wt),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&$===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===Ae,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===Ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Se,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function b(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)T.push(F),T.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(T,_),x(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function x(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let T=d[_.type],F;if(T){let R=mi[T];F=Mf.clone(R.uniforms)}else F=_.uniforms;return F}function E(_,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new l1(i,T,_,s),l.push(F),h.set(T,F)),F}function S(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function I(_){a.remove(_)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:I,programs:l,dispose:v}}function f1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,b,m,x){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:x},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=b,M.renderOrder=d.renderOrder,M.z=m,M.group=x),t++,M}function c(d,f,p,b,m,x,M){M.reversedDepth===!0&&(m=-m);let E=a(d,f,p,b,m,x);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function l(d,f,p,b,m,x){let M=a(d,f,p,b,m,x);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||p1),n.length>1&&n.sort(f||kf),s.length>1&&s.sort(f||kf)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function m1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gf,i.set(n,[o])):s>=r.length?(o=new Gf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function g1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _1=0;function y1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v1(i){let t=new g1,e=x1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new pe,o=new pe;function a(l){let h=0,u=0,d=0,f=0,p=0,b=0,m=0,x=0,M=0,E=0,S=0,I=0,v=0,_=0,T=0,F=0;l.sort(y1);for(let B=0,D=l.length;B<D;B++){let H=l[B],z=H.color,K=H.intensity,ot=H.distance,W=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===ss?W=H.shadow.map.texture:W=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=z.r*K,u+=z.g*K,d+=z.b*K;else if(H.isSunLight){let pt=t.get(H);if(pt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let nt=H.shadow,st=e.get(H);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=W;let gt=nt.getViewportCount();for(let Pt=0;Pt<gt;Pt++)n.sunShadowMatrix[b+Pt]=nt.getMatrix(Pt),n.sunShadowCascade[b+Pt]=nt._cascadeData[Pt];b+=gt,p++}n.sun[f]=pt,f++}else if(H.isDirectionalLight){let pt=t.get(H);if(pt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let nt=H.shadow,st=e.get(H);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=H.shadow.matrix,I++}n.directional[m]=pt,m++}else if(H.isSpotLight){let pt=t.get(H);pt.position.setFromMatrixPosition(H.matrixWorld),pt.color.copy(z).multiplyScalar(K),pt.distance=ot,pt.coneCos=Math.cos(H.angle),pt.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),pt.decay=H.decay,n.spot[M]=pt;let nt=H.shadow;if(H.map&&(n.spotLightMap[T]=H.map,T++,nt.updateMatrices(H),H.castShadow&&F++),n.spotLightMatrix[M]=nt.matrix,H.castShadow){let st=e.get(H);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[M]=st,n.spotShadowMap[M]=W,_++}M++}else if(H.isRectAreaLight){let pt=t.get(H);pt.color.copy(z).multiplyScalar(K),pt.halfWidth.set(H.width*.5,0,0),pt.halfHeight.set(0,H.height*.5,0),n.rectArea[E]=pt,E++}else if(H.isPointLight){let pt=t.get(H);if(pt.color.copy(H.color).multiplyScalar(H.intensity),pt.distance=H.distance,pt.decay=H.decay,H.castShadow){let nt=H.shadow,st=e.get(H);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[x]=st,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=H.shadow.matrix,v++}n.point[x]=pt,x++}else if(H.isHemisphereLight){let pt=t.get(H);pt.skyColor.copy(H.color).multiplyScalar(K),pt.groundColor.copy(H.groundColor).multiplyScalar(K),n.hemi[S]=pt,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==I||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,R.sunLength=f,R.directionalLength=m,R.pointLength=x,R.spotLength=M,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=I,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=T,n.version=_1++)}function c(l,h){let u=0,d=0,f=0,p=0,b=0,m=0,x=h.matrixWorldInverse;for(let M=0,E=l.length;M<E;M++){let S=l[M];if(S.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(x),u++}else if(S.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(x),d++}else if(S.isSpotLight){let I=n.spot[p];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let I=n.rectArea[b];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(x),m++}}}return{setup:a,setupView:c,state:n}}function Vf(i){let t=new v1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function M1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vf(i),t.set(s,[a])):r>=o.length?(a=new Vf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,E1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],T1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Wf=new pe,Ro=new U,zh=new U;function w1(i,t,e){let n=new Xi,s=new Rt,r=new Rt,o=new Pe,a=new Va,c=new Wa,l={},h=e.maxTextureSize,u={[ns]:cn,[cn]:ns,[Se]:Se},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:b1,fragmentShader:S1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ce(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let x=this.type;this.render=function(v,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Ld&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let F=i.getRenderTarget(),R=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Es),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let H=x!==this.type;H&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(K=>K.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,K=v.length;z<K;z++){let ot=v[z],W=ot.shadow;if(W===void 0){ne("WebGLShadowMap:",ot,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let pt=W.getFrameExtents();s.multiply(pt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,W.mapSize.y=r.y));let nt=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=nt,W.map===null||H===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===fr){if(ot.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Pn(s.x,s.y,{format:ss,type:jn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),W.map.texture.name=ot.name+".shadowMap",W.map.depthTexture=new Pi(s.x,s.y,Sn),W.map.depthTexture.name=ot.name+".shadowMapDepth",W.map.depthTexture.format=ci,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Oe,W.map.depthTexture.magFilter=Oe}else ot.isPointLight?(W.map=new Io(s.x),W.map.depthTexture=new to(s.x,Kn)):(W.map=new Pn(s.x,s.y),W.map.depthTexture=new Pi(s.x,s.y,Kn)),W.map.depthTexture.name=ot.name+".shadowMap",W.map.depthTexture.format=ci,this.type===Ss?(W.map.depthTexture.compareFunction=nt?Sh:bh,W.map.depthTexture.minFilter=Mn,W.map.depthTexture.magFilter=Mn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Oe,W.map.depthTexture.magFilter=Oe);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let st=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ot.isPointLight!==!0&&W.updateMatrices(ot,T);let gt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let Pt=0;Pt<st;Pt++){let It=W.getCamera(Pt);if(ot.isPointLight){let j=W.camera,_t=W.matrix,St=ot.distance||j.far;St!==j.far&&(j.far=St,j.updateProjectionMatrix()),Ro.setFromMatrixPosition(ot.matrixWorld),j.position.copy(Ro),zh.copy(j.position),zh.add(E1[Pt]),j.up.copy(T1[Pt]),j.lookAt(zh),j.updateMatrixWorld(),_t.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Wf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Wf,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(W.map),i.clear());let j=W.getViewport(Pt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),D.viewport(o)}n=W.getFrustum(Pt),S(_,T,It,ot,gt,this.type)}W.isPointLightShadow!==!0&&this.type===fr&&M(W,T),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(F,R,B)};function M(v,_){let T=t.update(b);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Pn(s.x,s.y,{format:ss,type:jn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,b,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(_,null,T,f,b,null)}function E(v,_,T,F){let R=null,B=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(B!==void 0)R=B;else if(R=T.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=R.uuid,H=_.uuid,z=l[D];z===void 0&&(z={},l[D]=z);let K=z[H];K===void 0&&(K=R.clone(),z[H]=K,_.addEventListener("dispose",I)),R=K}if(R.visible=_.visible,R.wireframe=_.wireframe,F===fr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=T}return R}function S(v,_,T,F,R,B){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&B===fr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let z=t.update(v),K=v.material;if(Array.isArray(K)){let ot=z.groups;for(let W=0,pt=ot.length;W<pt;W++){let nt=ot[W],st=K[nt.materialIndex];if(st&&st.visible){let gt=E(v,st,F,B);v.onBeforeShadow(i,v,_,T,z,gt,nt),i.renderBufferDirect(T,null,z,gt,v,nt),v.onAfterShadow(i,v,_,T,z,gt,nt)}}}else if(K.visible){let ot=E(v,K,F,B);v.onBeforeShadow(i,v,_,T,z,ot,null),i.renderBufferDirect(T,null,z,ot,v,null),v.onAfterShadow(i,v,_,T,z,ot,null)}}let H=v.children;for(let z=0,K=H.length;z<K;z++)S(H[z],_,T,F,R,B)}function I(v){v.target.removeEventListener("dispose",I);for(let T in l){let F=l[T],R=v.target.uuid;R in F&&(F[R].dispose(),delete F[R])}}}function A1(i,t){function e(){let N=!1,ut=new Pe,vt=null,wt=new Pe(0,0,0,0);return{setMask:function(Lt){vt!==Lt&&!N&&(i.colorMask(Lt,Lt,Lt,Lt),vt=Lt)},setLocked:function(Lt){N=Lt},setClear:function(Lt,Ut,jt,Mt,ae){ae===!0&&(Lt*=Mt,Ut*=Mt,jt*=Mt),ut.set(Lt,Ut,jt,Mt),wt.equals(ut)===!1&&(i.clearColor(Lt,Ut,jt,Mt),wt.copy(ut))},reset:function(){N=!1,vt=null,wt.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,vt=null,wt=null,Lt=null;return{setReversed:function(Ut){if(ut!==Ut){let jt=t.get("EXT_clip_control");Ut?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),ut=Ut;let Mt=Lt;Lt=null,this.setClear(Mt)}},getReversed:function(){return ut},setTest:function(Ut){Ut?xt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Ut){vt!==Ut&&!N&&(i.depthMask(Ut),vt=Ut)},setFunc:function(Ut){if(ut&&(Ut=ff[Ut]),wt!==Ut){switch(Ut){case Sa:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Ut}},setLocked:function(Ut){N=Ut},setClear:function(Ut){Lt!==Ut&&(Lt=Ut,ut&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){N=!1,vt=null,wt=null,Lt=null,ut=!1}}}function s(){let N=!1,ut=null,vt=null,wt=null,Lt=null,Ut=null,jt=null,Mt=null,ae=null;return{setTest:function(Vt){N||(Vt?xt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Vt){ut!==Vt&&!N&&(i.stencilMask(Vt),ut=Vt)},setFunc:function(Vt,Ft,he){(vt!==Vt||wt!==Ft||Lt!==he)&&(i.stencilFunc(Vt,Ft,he),vt=Vt,wt=Ft,Lt=he)},setOp:function(Vt,Ft,he){(Ut!==Vt||jt!==Ft||Mt!==he)&&(i.stencilOp(Vt,Ft,he),Ut=Vt,jt=Ft,Mt=he)},setLocked:function(Vt){N=Vt},setClear:function(Vt){ae!==Vt&&(i.clearStencil(Vt),ae=Vt)},reset:function(){N=!1,ut=null,vt=null,wt=null,Lt=null,Ut=null,jt=null,Mt=null,ae=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,m=!1,x=null,M=null,E=null,S=null,I=null,v=null,_=null,T=new Bt(0,0,0),F=0,R=!1,B=null,D=null,H=null,z=null,K=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,pt=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),W=pt>=1):nt.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),W=pt>=2);let st=null,gt={},Pt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),j=new Pe().fromArray(Pt),_t=new Pe().fromArray(It);function St(N,ut,vt,wt){let Lt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(N,Ut),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<vt;jt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(ut+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Ut}let zt={};zt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(js),$(!1),at(eh),xt(i.CULL_FACE),X(Es);function xt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Tt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Kt(N,ut){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ut&&d[i.READ_FRAMEBUFFER]===ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ut),d[i.DRAW_FRAMEBUFFER]=ut,d[i.READ_FRAMEBUFFER]=ut,!0):d[N]===ut?!1:(i.bindFramebuffer(N,ut),d[N]=ut,!0)}function Ot(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Gt(N,ut){let vt=p,wt=!1;if(N){vt=f.get(ut),vt===void 0&&(vt=[],f.set(ut,vt));let Lt=N.textures;if(vt.length!==Lt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,jt=Lt.length;Ut<jt;Ut++)vt[Ut]=i.COLOR_ATTACHMENT0+Ut;vt.length=Lt.length,wt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(vt)}function te(N){return b!==N?(i.useProgram(N),b=N,!0):!1}let dt={[Ts]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};dt[Fd]=i.MIN,dt[Od]=i.MAX;let bt={[Bd]:i.ZERO,[Hd]:i.ONE,[zd]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[oh]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[Yd]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function X(N,ut,vt,wt,Lt,Ut,jt,Mt,ae,Vt){if(N===Es){m===!0&&(Tt(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),N!==Dd){if(N!==x||Vt!==R){if((M!==Ts||I!==Ts)&&(i.blendEquation(i.FUNC_ADD),M=Ts,I=Ts),Vt)switch(N){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",N);break}else switch(N){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",N);break}E=null,S=null,v=null,_=null,T.set(0,0,0),F=0,x=N,R=Vt}return}Lt=Lt||ut,Ut=Ut||vt,jt=jt||wt,(ut!==M||Lt!==I)&&(i.blendEquationSeparate(dt[ut],dt[Lt]),M=ut,I=Lt),(vt!==E||wt!==S||Ut!==v||jt!==_)&&(i.blendFuncSeparate(bt[vt],bt[wt],bt[Ut],bt[jt]),E=vt,S=wt,v=Ut,_=jt),(Mt.equals(T)===!1||ae!==F)&&(i.blendColor(Mt.r,Mt.g,Mt.b,ae),T.copy(Mt),F=ae),x=N,R=!1}function Z(N,ut){N.side===Se?Tt(i.CULL_FACE):xt(i.CULL_FACE);let vt=N.side===cn;ut&&(vt=!vt),$(vt),N.blending===pr&&N.transparent===!1?X(Es):X(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let wt=N.stencilWrite;a.setTest(wt),wt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),yt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function at(N){N!==Id?(xt(i.CULL_FACE),N!==D&&(N===eh?i.cullFace(i.BACK):N===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),D=N}function ct(N){N!==H&&(W&&i.lineWidth(N),H=N)}function yt(N,ut,vt){N?(xt(i.POLYGON_OFFSET_FILL),(z!==ut||K!==vt)&&(z=ut,K=vt,o.getReversed()&&(ut=-ut,vt=-vt),i.polygonOffset(ut,vt))):Tt(i.POLYGON_OFFSET_FILL)}function At(N){N?xt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function Et(N){N===void 0&&(N=i.TEXTURE0+ot-1),st!==N&&(i.activeTexture(N),st=N)}function O(N,ut,vt){vt===void 0&&(st===null?vt=i.TEXTURE0+ot-1:vt=st);let wt=gt[vt];wt===void 0&&(wt={type:void 0,texture:void 0},gt[vt]=wt),(wt.type!==N||wt.texture!==ut)&&(st!==vt&&(i.activeTexture(vt),st=vt),i.bindTexture(N,ut||zt[N]),wt.type=N,wt.texture=ut)}function q(){let N=gt[st];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Y(){try{i.compressedTexImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function tt(){try{i.texSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function C(){try{i.texSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function w(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function L(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function y(){try{i.texStorage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function g(){try{i.texStorage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function P(){try{i.texImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function k(){try{i.texImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function V(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function et(N,ut){u[N]!==ut&&(i.pixelStorei(N,ut),u[N]=ut)}function lt(N){j.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function J(N){_t.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),_t.copy(N))}function Q(N,ut){let vt=l.get(ut);vt===void 0&&(vt=new WeakMap,l.set(ut,vt));let wt=vt.get(N);wt===void 0&&(wt=i.getUniformBlockIndex(ut,N.name),i.uniformBlockBinding(ut,wt,wt),vt.set(N,wt))}function mt(N,ut,vt){let Lt=l.get(ut).get(N);c[Lt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,vt),c[Lt]=vt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},st=null,gt={},d={},c={},f=new WeakMap,p=[],b=null,m=!1,x=null,M=null,E=null,S=null,I=null,v=null,_=null,T=new Bt(0,0,0),F=0,R=!1,B=null,D=null,H=null,z=null,K=null,j.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Tt,bindFramebuffer:Kt,getBoundFramebuffer:Ot,drawBuffers:Gt,useProgram:te,setBlending:X,setMaterial:Z,setFlipSided:$,setCullFace:at,setLineWidth:ct,setPolygonOffset:yt,setScissorTest:At,activeTexture:Et,bindTexture:O,unbindTexture:q,compressedTexImage2D:Y,compressedTexImage3D:ft,texImage2D:P,texImage3D:k,pixelStorei:et,getParameter:V,updateUBOMapping:Q,uniformBlockBinding:mt,texStorage2D:y,texStorage3D:g,texSubImage2D:tt,texSubImage3D:C,compressedTexSubImage2D:w,compressedTexSubImage3D:L,scissor:lt,viewport:J,reset:Ct}}function R1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(y=>p.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(y,g){return m?new OffscreenCanvas(y,g):qr("canvas")}function M(y,g,P){let k=1,V=L(y);if((V.width>P||V.height>P)&&(k=P/Math.max(V.width,V.height)),k<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let et=Math.floor(k*V.width),lt=Math.floor(k*V.height);d===void 0&&(d=x(et,lt));let J=g?x(et,lt):d;return J.width=et,J.height=lt,J.getContext("2d").drawImage(y,0,0,et,lt),ne("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+et+"x"+lt+")."),J}else return"data"in y&&ne("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),y;return y}function E(y){return y.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function S(y){i.generateMipmap(y)}function I(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(y,g,P,k,V,et=!1){if(y!==null){if(i[y]!==void 0)return i[y];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let lt;k&&(lt=t.get("EXT_texture_norm16"),lt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=g;if(g===i.RED&&(P===i.FLOAT&&(J=i.R32F),P===i.HALF_FLOAT&&(J=i.R16F),P===i.UNSIGNED_BYTE&&(J=i.R8),P===i.UNSIGNED_SHORT&&lt&&(J=lt.R16_EXT),P===i.SHORT&&lt&&(J=lt.R16_SNORM_EXT)),g===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(J=i.R8UI),P===i.UNSIGNED_SHORT&&(J=i.R16UI),P===i.UNSIGNED_INT&&(J=i.R32UI),P===i.BYTE&&(J=i.R8I),P===i.SHORT&&(J=i.R16I),P===i.INT&&(J=i.R32I)),g===i.RG&&(P===i.FLOAT&&(J=i.RG32F),P===i.HALF_FLOAT&&(J=i.RG16F),P===i.UNSIGNED_BYTE&&(J=i.RG8),P===i.UNSIGNED_SHORT&&lt&&(J=lt.RG16_EXT),P===i.SHORT&&lt&&(J=lt.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(J=i.RG8UI),P===i.UNSIGNED_SHORT&&(J=i.RG16UI),P===i.UNSIGNED_INT&&(J=i.RG32UI),P===i.BYTE&&(J=i.RG8I),P===i.SHORT&&(J=i.RG16I),P===i.INT&&(J=i.RG32I)),g===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(J=i.RGB8UI),P===i.UNSIGNED_SHORT&&(J=i.RGB16UI),P===i.UNSIGNED_INT&&(J=i.RGB32UI),P===i.BYTE&&(J=i.RGB8I),P===i.SHORT&&(J=i.RGB16I),P===i.INT&&(J=i.RGB32I)),g===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),P===i.UNSIGNED_INT&&(J=i.RGBA32UI),P===i.BYTE&&(J=i.RGBA8I),P===i.SHORT&&(J=i.RGBA16I),P===i.INT&&(J=i.RGBA32I)),g===i.RGB&&(P===i.UNSIGNED_SHORT&&lt&&(J=lt.RGB16_EXT),P===i.SHORT&&lt&&(J=lt.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),g===i.RGBA){let Q=et?Xr:xe.getTransfer(V);P===i.FLOAT&&(J=i.RGBA32F),P===i.HALF_FLOAT&&(J=i.RGBA16F),P===i.UNSIGNED_BYTE&&(J=Q===Ae?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&lt&&(J=lt.RGBA16_EXT),P===i.SHORT&&lt&&(J=lt.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(y,g){let P;return y?g===null||g===Kn||g===As?P=i.DEPTH24_STENCIL8:g===Sn?P=i.DEPTH32F_STENCIL8:g===mr&&(P=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Kn||g===As?P=i.DEPTH_COMPONENT24:g===Sn?P=i.DEPTH_COMPONENT32F:g===mr&&(P=i.DEPTH_COMPONENT16),P}function T(y,g){return E(y)===!0||y.isFramebufferTexture&&y.minFilter!==Oe&&y.minFilter!==Mn?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function F(y){let g=new WeakRef(y);n.get(y).__ref=g,p.add(g),b.register(y,g,g)}function R(y){let g=n.get(y).__ref;g!==void 0&&(p.delete(g),b.unregister(g))}function B(y){H(y.target)}function D(y){z(y.target)}function H(y){y.removeEventListener("dispose",B),R(y),ot(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&u.delete(y)}function z(y){y.removeEventListener("dispose",D),R(y),pt(y)}function K(){for(let y of p){let g=y.deref();g!==void 0&&(g.isRenderTarget===!0?z(g):H(g))}p.clear(),u.clear()}function ot(y){let g=n.get(y);if(g.__webglInit===void 0)return;let P=y.source,k=f.get(P);if(k){let V=k[g.__cacheKey];V.usedTimes--,V.usedTimes===0&&W(y),Object.keys(k).length===0&&f.delete(P)}n.remove(y)}function W(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let P=y.source,k=f.get(P);delete k[g.__cacheKey],o.memory.textures--}function pt(y){let g=n.get(y);g.__depthDisposeCallback&&g.__depthDisposeCallback();let P=y.depthTexture;if(P&&P.renderTarget===y&&H(P),y.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(g.__webglFramebuffer[V]))for(let et=0;et<g.__webglFramebuffer[V].length;et++)i.deleteFramebuffer(g.__webglFramebuffer[V][et]);else i.deleteFramebuffer(g.__webglFramebuffer[V]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[V])}else{if(Array.isArray(g.__webglFramebuffer))for(let V=0;V<g.__webglFramebuffer.length;V++)i.deleteFramebuffer(g.__webglFramebuffer[V]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let V=0;V<g.__webglColorRenderbuffer.length;V++)g.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[V]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let k=y.textures;for(let V=0,et=k.length;V<et;V++){let lt=n.get(k[V]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(k[V])}n.remove(y)}let nt=0;function st(){nt=0}function gt(){return nt}function Pt(y){nt=y}function It(){let y=nt;return y>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,y}function j(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.mipmapsAutoUpdate),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function _t(y,g){let P=n.get(y);if(y.isVideoTexture&&C(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&P.__version!==y.version){let k=y.image;if(k===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{X(P,y,g);return}}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+g)}function St(y,g){let P=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){X(P,y,g);return}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+g)}function zt(y,g){let P=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){X(P,y,g);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+g)}function xt(y,g){let P=n.get(y);if(y.version>0&&P.__version!==y.version){Z(P,y,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+g)}let Tt={[Ia]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Kt={[Oe]:i.NEAREST,[ic]:i.NEAREST_MIPMAP_NEAREST,[mh]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Qd]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Ot={[sf]:i.NEVER,[Eh]:i.ALWAYS,[rf]:i.LESS,[bh]:i.LEQUAL,[of]:i.EQUAL,[Sh]:i.GEQUAL,[af]:i.GREATER,[cf]:i.NOTEQUAL};function Gt(y,g){let P=g.magFilter,k=g.minFilter;if(g.type===Sn&&g.format!==ci&&g.format!==fi&&t.has("OES_texture_float_linear")===!1&&((P!==Oe||k!==Oe&&k!==ic)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Oe,k=k!==Oe&&k!==Mn&&g.mipmaps.length>0?ic:Oe),i.texParameteri(y,i.TEXTURE_WRAP_S,Tt[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Tt[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Tt[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Kt[P]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Kt[k]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Ot[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Oe||g.minFilter!==mh&&g.minFilter!==ws||g.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function te(y,g){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",B),F(g));let k=g.source,V=f.get(k);V===void 0&&(V={},f.set(k,V));let et=j(g);if(et!==y.__cacheKey){V[et]===void 0&&(V[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),V[et].usedTimes++;let lt=V[y.__cacheKey];lt!==void 0&&(V[y.__cacheKey].usedTimes--,lt.usedTimes===0&&W(g)),y.__cacheKey=et,y.__webglTexture=V[et].texture}return P}function dt(y,g,P){return Math.floor(Math.floor(y/P)/g)}function bt(y,g,P,k){let et=y.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,P,k,g.data);else{et.sort((Ct,N)=>Ct.start-N.start);let lt=0;for(let Ct=1;Ct<et.length;Ct++){let N=et[lt],ut=et[Ct],vt=N.start+N.count,wt=dt(ut.start,g.width,4),Lt=dt(N.start,g.width,4);ut.start<=vt+1&&wt===Lt&&dt(ut.start+ut.count-1,g.width,4)===wt?N.count=Math.max(N.count,ut.start+ut.count-N.start):(++lt,et[lt]=ut)}et.length=lt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Ct=0,N=et.length;Ct<N;Ct++){let ut=et[Ct],vt=Math.floor(ut.start/4),wt=Math.ceil(ut.count/4),Lt=vt%g.width,Ut=Math.floor(vt/g.width),jt=wt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Ut,jt,Mt,P,k,g.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function X(y,g,P){let k=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(k=i.TEXTURE_3D);let V=te(y,g),et=g.source;e.bindTexture(k,y.__webglTexture,i.TEXTURE0+P);let lt=n.get(et);if(et.version!==lt.__version||V===!0){if(e.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let Mt=xe.getPrimaries(xe.workingColorSpace),ae=g.colorSpace===Ui?null:xe.getPrimaries(g.colorSpace),Vt=g.colorSpace===Ui||Mt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let Q=M(g.image,!1,s.maxTextureSize);Q=w(g,Q);let mt=r.convert(g.format,g.colorSpace),Ct=r.convert(g.type),N=v(g.internalFormat,mt,Ct,g.normalized,g.colorSpace,g.isVideoTexture);Gt(k,g);let ut,vt=g.mipmaps,wt=g.isVideoTexture!==!0,Lt=lt.__version===void 0||V===!0,Ut=et.dataReady,jt=T(g,Q);if(g.isDepthTexture)N=_(g.format===fi,g.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,mt,Ct,null));else if(g.isDataTexture)if(vt.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,jt,N,vt[0].width,vt[0].height);for(let Mt=0,ae=vt.length;Mt<ae;Mt++)ut=vt[Mt],wt?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,mt,Ct,ut.data):e.texImage2D(i.TEXTURE_2D,Mt,N,ut.width,ut.height,0,mt,Ct,ut.data);g.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,jt,N,Q.width,Q.height),Ut&&bt(g,Q,mt,Ct)):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,mt,Ct,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,vt[0].width,vt[0].height,Q.depth);for(let Mt=0,ae=vt.length;Mt<ae;Mt++)if(ut=vt[Mt],g.format!==Qn)if(mt!==null)if(wt){if(Ut)if(g.layerUpdates.size>0){let Vt=Dh(ut.width,ut.height,g.format,g.type);for(let Ft of g.layerUpdates){let he=ut.data.subarray(Ft*Vt/ut.data.BYTES_PER_ELEMENT,(Ft+1)*Vt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ft,ut.width,ut.height,1,mt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ut.width,ut.height,Q.depth,mt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,N,ut.width,ut.height,Q.depth,0,ut.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ut.width,ut.height,Q.depth,mt,Ct,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,N,ut.width,ut.height,Q.depth,0,mt,Ct,ut.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,jt,N,vt[0].width,vt[0].height);for(let Mt=0,ae=vt.length;Mt<ae;Mt++)ut=vt[Mt],g.format!==Qn?mt!==null?wt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,mt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,N,ut.width,ut.height,0,ut.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,mt,Ct,ut.data):e.texImage2D(i.TEXTURE_2D,Mt,N,ut.width,ut.height,0,mt,Ct,ut.data)}else if(g.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,Q.width,Q.height,Q.depth),Ut)if(g.layerUpdates.size>0){let Mt=Dh(Q.width,Q.height,g.format,g.type);for(let ae of g.layerUpdates){let Vt=Q.data.subarray(ae*Mt/Q.data.BYTES_PER_ELEMENT,(ae+1)*Mt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,Q.width,Q.height,1,mt,Ct,Vt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,mt,Ct,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,mt,Ct,Q.data);else if(g.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,jt,N,Q.width,Q.height,Q.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,mt,Ct,Q.data)):e.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,mt,Ct,Q.data);else if(g.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,jt,N,Q.width,Q.height);else{let Mt=Q.width,ae=Q.height;for(let Vt=0;Vt<jt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,N,Mt,ae,0,mt,Ct,null),Mt>>=1,ae>>=1}}else if(g.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==Mt){Mt.appendChild(Q),u.add(g),Mt.onpaint=he=>{let Xe=he.changedElements;for(let Vn of u)Xe.includes(Vn.image)&&(Vn.needsUpdate=!0)},Mt.requestPaint();return}let ae;try{ae=Mt.getElementImageDefaultSize(Q)}catch(he){if(he.name!=="InvalidStateError")throw he;Mt.requestPaint();return}let Vt=Math.ceil(ae.width),Ft=Math.ceil(ae.height);if(Vt===0||Ft===0)return;(Lt||y.__width!==Vt||y.__height!==Ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Ft,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Vt,y.__height=Ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Vt,height:Ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(wt&&Lt){let Mt=L(vt[0]);e.texStorage2D(i.TEXTURE_2D,jt,N,Mt.width,Mt.height)}for(let Mt=0,ae=vt.length;Mt<ae;Mt++)ut=vt[Mt],wt?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,mt,Ct,ut):e.texImage2D(i.TEXTURE_2D,Mt,N,mt,Ct,ut);g.generateMipmaps=!1}else if(wt){if(Lt){let Mt=L(Q);e.texStorage2D(i.TEXTURE_2D,jt,N,Mt.width,Mt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ct,Q)}else e.texImage2D(i.TEXTURE_2D,0,N,mt,Ct,Q);E(g)&&g.mipmapsAutoUpdate===!0&&S(k),lt.__version=et.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Z(y,g,P){if(g.image.length!==6)return;let k=te(y,g),V=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+P);let et=n.get(V);if(V.version!==et.__version||k===!0){e.activeTexture(i.TEXTURE0+P);let lt=xe.getPrimaries(xe.workingColorSpace),J=g.colorSpace===Ui?null:xe.getPrimaries(g.colorSpace),Q=g.colorSpace===Ui||lt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let mt=g.isCompressedTexture||g.image[0].isCompressedTexture,Ct=g.image[0]&&g.image[0].isDataTexture,N=[];for(let Ft=0;Ft<6;Ft++)!mt&&!Ct?N[Ft]=M(g.image[Ft],!0,s.maxCubemapSize):N[Ft]=Ct?g.image[Ft].image:g.image[Ft],N[Ft]=w(g,N[Ft]);let ut=N[0],vt=r.convert(g.format,g.colorSpace),wt=r.convert(g.type),Lt=v(g.internalFormat,vt,wt,g.normalized,g.colorSpace),Ut=g.isVideoTexture!==!0,jt=et.__version===void 0||k===!0,Mt=V.dataReady,ae=T(g,ut);Gt(i.TEXTURE_CUBE_MAP,g);let Vt;if(g.isDepthTexture){if(Lt=_(g.format===fi,g.type),jt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,ut.width,ut.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Lt,ut.width,ut.height,0,vt,wt,null)}else if(mt){Ut&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Lt,ut.width,ut.height);for(let Ft=0;Ft<6;Ft++){Vt=N[Ft].mipmaps;for(let he=0;he<Vt.length;he++){let Xe=Vt[he];g.format!==Qn?vt!==null?Ut?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,0,0,Xe.width,Xe.height,vt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,Lt,Xe.width,Xe.height,0,Xe.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,0,0,Xe.width,Xe.height,vt,wt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,Lt,Xe.width,Xe.height,0,vt,wt,Xe.data)}}}else{if(Vt=g.mipmaps,Ut&&jt){Vt.length>0&&ae++;let Ft=L(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Lt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Ct){Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,N[Ft].width,N[Ft].height,vt,wt,N[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Lt,N[Ft].width,N[Ft].height,0,vt,wt,N[Ft].data);for(let he=0;he<Vt.length;he++){let Vn=Vt[he].image[Ft].image;Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,0,0,Vn.width,Vn.height,vt,wt,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,Lt,Vn.width,Vn.height,0,vt,wt,Vn.data)}}else{Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,vt,wt,N[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Lt,vt,wt,N[Ft]);for(let he=0;he<Vt.length;he++){let Xe=Vt[he];Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,0,0,vt,wt,Xe.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,Lt,vt,wt,Xe.image[Ft])}}}E(g)&&g.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),et.__version=V.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function $(y,g,P,k,V,et){let lt=r.convert(P.format,P.colorSpace),J=r.convert(P.type),Q=v(P.internalFormat,lt,J,P.normalized,P.colorSpace),mt=n.get(g),Ct=n.get(P);if(Ct.__renderTarget=g,!mt.__hasExternalTextures){let N=Math.max(1,g.width>>et),ut=Math.max(1,g.height>>et);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,et,Q,N,ut,g.depth,0,lt,J,null):e.texImage2D(V,et,Q,N,ut,0,lt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),tt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,V,Ct.__webglTexture,0,ft(g)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,V,Ct.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(y,g,P){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let k=g.depthTexture,V=k&&k.isDepthTexture?k.type:null,et=_(g.stencilBuffer,V),lt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;tt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(g),et,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(g),et,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,et,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,y)}else{let k=g.textures;for(let V=0;V<k.length;V++){let et=k[V],lt=r.convert(et.format,et.colorSpace),J=r.convert(et.type),Q=v(et.internalFormat,lt,J,et.normalized,et.colorSpace);tt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(g),Q,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(g),Q,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Q,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(y,g,P){let k=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=n.get(g.depthTexture);V.__renderTarget=g;let et=k?g.depthTexture.image[0]:g.depthTexture.image;(!V.__webglTexture||et.width!==g.width||et.height!==g.height)&&(et.width=g.width,et.height=g.height,g.depthTexture.needsUpdate=!0),k?xt(g.depthTexture,0):_t(g.depthTexture,0);let lt=V.__webglTexture,J=ft(g),Q=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,mt=g.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===ci)tt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Q,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,Q,lt,0);else if(g.depthTexture.format===fi)tt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Q,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,Q,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(y){let g=n.get(y),P=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let k=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),k){let V=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,k.removeEventListener("dispose",V)};k.addEventListener("dispose",V),g.__depthDisposeCallback=V}g.__boundDepthTexture=k}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(P)for(let k=0;k<6;k++)ct(g.__webglFramebuffer[k],y,k);else y.texture.mipmaps.length>0?ct(g.__webglFramebuffer[0],y,0):ct(g.__webglFramebuffer,y,0);else if(P){g.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[k]),g.__webglDepthbuffer[k]===void 0)g.__webglDepthbuffer[k]=i.createRenderbuffer(),at(g.__webglDepthbuffer[k],y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=g.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,et)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),at(g.__webglDepthbuffer,y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(y,g,P){let k=n.get(y);g!==void 0&&$(k.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&yt(y)}function Et(y){let g=y.texture,P=n.get(y),k=n.get(g);y.addEventListener("dispose",D),F(y);let V=y.textures,et=y.isWebGLCubeRenderTarget===!0,lt=V.length>1;if(lt||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=g.version,o.memory.textures++),et){P.__webglFramebuffer=[];for(let J=0;J<6;J++)if(g.mipmaps.length>0){P.__webglFramebuffer[J]=[];for(let Q=0;Q<g.mipmaps.length;Q++)P.__webglFramebuffer[J][Q]=i.createFramebuffer()}else P.__webglFramebuffer[J]=i.createFramebuffer()}else{if(g.mipmaps.length>0){P.__webglFramebuffer=[];for(let J=0;J<g.mipmaps.length;J++)P.__webglFramebuffer[J]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(lt)for(let J=0,Q=V.length;J<Q;J++){let mt=n.get(V[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&tt(y)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let J=0;J<V.length;J++){let Q=V[J];P.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[J]);let mt=r.convert(Q.format,Q.colorSpace),Ct=r.convert(Q.type),N=v(Q.internalFormat,mt,Ct,Q.normalized,Q.colorSpace,y.isXRRenderTarget===!0),ut=ft(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,N,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,P.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),at(P.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,g);for(let J=0;J<6;J++)if(g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)$(P.__webglFramebuffer[J][Q],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else $(P.__webglFramebuffer[J],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(g)?S(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let J=0,Q=V.length;J<Q;J++){let mt=V[J],Ct=n.get(mt),N=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(N=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ct.__webglTexture),Gt(N,mt),$(P.__webglFramebuffer,y,mt,i.COLOR_ATTACHMENT0+J,N,0),E(mt)&&S(N)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(J=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,k.__webglTexture),Gt(J,g),g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)$(P.__webglFramebuffer[Q],y,g,i.COLOR_ATTACHMENT0,J,Q);else $(P.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,J,0);E(g)?S(J):g.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&yt(y)}function O(y){let g=y.textures;for(let P=0,k=g.length;P<k;P++){let V=g[P];if(E(V)&&V.mipmapsAutoUpdate===!0){let et=I(y),lt=n.get(V).__webglTexture;e.bindTexture(et,lt),S(et),e.unbindTexture()}}}let q=[];function Y(y){if(y.samples>0){if(tt(y)===!1){let g=y.textures,P=y.width,k=y.height,V=i.COLOR_BUFFER_BIT,et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(y),J=g.length>1;if(J)for(let mt=0;mt<g.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let mt=0;mt<g.length;mt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[mt]);let Ct=n.get(g[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,P,k,0,0,P,k,V,i.NEAREST),c===!0&&(q.length=0,q.push(i.COLOR_ATTACHMENT0+mt),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&q.push(et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<g.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[mt]);let Ct=n.get(g[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&c){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ft(y){return Math.min(s.maxSamples,y.samples)}function tt(y){let g=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function C(y){let g=o.render.frame;h.get(y)!==g&&(h.set(y,g),y.update())}function w(y,g){let P=y.colorSpace,k=y.format,V=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==Wr&&P!==Ui&&(xe.getTransfer(P)===Ae?(k!==Qn||V!==wn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",P)),g}function L(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=It,this.resetTextureUnits=st,this.getTextureUnits=gt,this.setTextureUnits=Pt,this.setTexture2D=_t,this.setTexture2DArray=St,this.setTexture3D=zt,this.setTextureCube=xt,this.rebindTextures=At,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=tt,this.dispose=K}function C1(i,t){function e(n,s=Ui){let r,o=xe.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Qn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===Mo||n===bo||n===So||n===Eo)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc||n===_c||n===yc||n===To||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===Ec||n===Tc||n===wc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Fc||n===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Hc||n===wo||n===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:I1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new Zh,x={},M=e.getContextAttributes(),E=null,S=null,I=[],v=[],_=new Rt,T=null,F=null,R=new mn;R.viewport=new Pe;let B=new mn;B.viewport=new Pe;let D=[R,B],H=new ec,z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let _t=I[j];return _t===void 0&&(_t=new ir,I[j]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(j){let _t=I[j];return _t===void 0&&(_t=new ir,I[j]=_t),_t.getGripSpace()},this.getHand=function(j){let _t=I[j];return _t===void 0&&(_t=new ir,I[j]=_t),_t.getHandSpace()};function ot(j){let _t=v.indexOf(j.inputSource);if(_t===-1)return;let St=I[_t];St!==void 0&&(St.update(j.inputSource,j.frame,l||o),St.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",pt);for(let j=0;j<I.length;j++){let _t=v[j];_t!==null&&(v[j]=null,I[j].disconnect(_t))}z=null,K=null,m.reset();for(let j in x)delete x[j];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,S=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),F!==null){let j=F.camera;j.fov=F.fov,j.zoom=F.zoom,j.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",W),s.addEventListener("inputsourceschange",pt),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,zt=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?fi:ci,zt=M.stencil?As:Kn);let Tt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Pn(d.textureWidth,d.textureHeight,{format:Qn,type:wn,depthTexture:new Pi(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pt(j){for(let _t=0;_t<j.removed.length;_t++){let St=j.removed[_t],zt=v.indexOf(St);zt>=0&&(v[zt]=null,I[zt].disconnect(St))}for(let _t=0;_t<j.added.length;_t++){let St=j.added[_t],zt=v.indexOf(St);if(zt===-1){for(let Tt=0;Tt<I.length;Tt++)if(Tt>=v.length){v.push(St),zt=Tt;break}else if(v[Tt]===null){v[Tt]=St,zt=Tt;break}if(zt===-1)break}let xt=I[zt];xt&&xt.connect(St)}}function nt(j,_t){_t===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(_t.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let _t=j.near,St=j.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(St=m.depthFar)),H.near=B.near=R.near=_t,H.far=B.far=R.far=St,(z!==H.near||K!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),z=H.near,K=H.far),H.layers.mask=j.layers.mask|6,R.layers.mask=H.layers.mask&-5,B.layers.mask=H.layers.mask&-3;let zt=j.parent,xt=H.cameras;nt(H,zt);for(let Tt=0;Tt<xt.length;Tt++)nt(xt[Tt],zt);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&j.isPerspectiveCamera&&(F={camera:j,fov:j.fov,zoom:j.zoom}),st(j,H,zt)};function st(j,_t,St){St===null?j.matrix.copy(_t.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(_t.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(_t.projectionMatrix),j.projectionMatrixInverse.copy(_t.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=er*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(j){return x[j]};let gt=null;function Pt(j,_t){if(h=_t.getViewerPose(l||o),p=_t,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let zt=!1;St.length!==H.cameras.length&&(H.cameras.length=0,zt=!0);for(let Ot=0;Ot<St.length;Ot++){let Gt=St[Ot],te=null;if(f!==null)te=f.getViewport(Gt);else{let bt=u.getViewSubImage(d,Gt);te=bt.viewport,Ot===0&&(t.setRenderTargetTextures(S,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(S))}let dt=D[Ot];dt===void 0&&(dt=new mn,dt.layers.enable(Ot),dt.viewport=new Pe,D[Ot]=dt),dt.matrix.fromArray(Gt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Gt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(te.x,te.y,te.width,te.height),Ot===0&&(H.matrix.copy(dt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),zt===!0&&H.cameras.push(dt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Ot=u.getDepthInformation(St[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(xt&&xt.includes("camera-access")&&b){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<St.length;Ot++){let Gt=St[Ot].camera;if(Gt){let te=x[Gt];te||(te=new eo,x[Gt]=te);let dt=u.getCameraImage(Gt);te.sourceTexture=dt}}}}for(let St=0;St<I.length;St++){let zt=v[St],xt=I[St];zt!==null&&xt!==void 0&&xt.update(zt,_t,l||o)}gt&&gt(j,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let It=new Xf;It.setAnimationLoop(Pt),this.setAnimationLoop=function(j){gt=j},this.dispose=function(){}}},L1=new pe,e0=new re;e0.set(-1,0,0,0,1,0,0,0,1);function D1(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Ih(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,E,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),b(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,M,E):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===cn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===cn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),E=M.envMap,S=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(e0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,M,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=E*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===cn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N1(i,t,e,n){let s={},r={};function o(M,E){let S=E.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,E){let S=s[M.id];S===void 0&&(p(M),S=c(M),s[M.id]=S,M.addEventListener("dispose",m));let I=E.program;n.updateUBOMapping(M,I);let v=t.render.frame;r[M.id]!==v&&(l(M),r[M.id]=v)}function c(M){let E=i.createBuffer(),S=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,I),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(M){let E=s[M.id],S=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,_=S.length;v<_;v++){let T=S[v];if(Array.isArray(T))for(let F=0,R=T.length;F<R;F++)h(T[F],v,F,I);else h(T,v,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,S,I){if(d(M,E,S,I)===!0){let v=M.__offset,_=M.value;if(Array.isArray(_)){let T=0;for(let F=0;F<_.length;F++){let R=_[F],B=b(R,!0);u(R,M.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function u(M,E,S){typeof M=="number"||typeof M=="boolean"?E[S]=M:M.isMatrix3?(E[S]=M.elements[0],E[S+1]=M.elements[1],E[S+2]=M.elements[2],E[S+3]=0,E[S+4]=M.elements[3],E[S+5]=M.elements[4],E[S+6]=M.elements[5],E[S+7]=0,E[S+8]=M.elements[6],E[S+9]=M.elements[7],E[S+10]=M.elements[8],E[S+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-S),S):M.toArray(E,S)}function d(M,E,S,I){let v=M.value,_=E+"_"+S;if(Array.isArray(v)){I[_]===void 0&&(I[_]=[]);let T=I[_],F=!1;for(let R=0;R<v.length;R++)f(v[R],T,R)===!0&&(F=!0);return F}return f(v,I,_)}function f(M,E,S){if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:ArrayBuffer.isView(M)?E[S]=M.slice():E[S]=M.clone(),!0;{let I=E[S];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return E[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function p(M){let E=M.uniforms,S=0,I=16;for(let _=0,T=E.length;_<T;_++){let F=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,B=F.length;R<B;R++){let D=F[R],H=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(E[_])||Array.isArray(D.value),K=S;for(let W=0,pt=H.length;W<pt;W++){let nt=H[W],st=b(nt,z),gt=S%I,Pt=gt%st.boundary,It=gt+Pt;S+=Pt,It!==0&&I-It<st.storage&&(S+=I-It),W===0&&(K=S),S+=st.storage}let ot=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new ot((S-K)/Float32Array.BYTES_PER_ELEMENT),D.__offset=K}}let v=S%I;return v>0&&(S+=I-v),M.__size=S,M.__cache={},this}function b(M,E){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var U1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function F1(){return pi===null&&(pi=new jr(U1,16,16,ss,jn),pi.name="DFG_LUT",pi.minFilter=Mn,pi.magFilter=Mn,pi.wrapS=oi,pi.wrapT=oi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Yc=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let b=f,m=new Set([hc,lc,cc]),x=new Set([wn,Kn,mr,As,rc,oc]),M=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,v=null,_=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,D=null,H=null,z=null,K=null;this._outputColorSpace=rn;let ot=0,W=0,pt=null,nt=-1,st=null,gt=new Pe,Pt=new Pe,It=null,j=new Bt(0),_t=0,St=e.width,zt=e.height,xt=1,Tt=null,Kt=null,Ot=new Pe(0,0,St,zt),Gt=new Pe(0,0,St,zt),te=!1,dt=new Xi,bt=new Fa,X=!1,Z=!1,$=new pe,at=new U,ct=new Pe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Et(){return pt===null?xt:1}let O=n;function q(A,G){return e.getContext(A,G)}let Y,ft,tt,C,w,L,y,g,P,k,V,et,lt,J,Q,mt,Ct,N,ut,vt,wt,Lt,Ut;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),O===null){let G="webgl2";if(O=q(G,A),O===null)throw q(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(A){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ee("WebGLRenderer: "+A.message),A}function jt(){Y=new Y_(O),Y.init(),wt=new C1(O,Y),ft=new F_(O,Y,t,wt),tt=new A1(O,Y),ft.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),H=O.createFramebuffer(),z=O.createFramebuffer(),K=O.createFramebuffer(),C=new J_(O),w=new f1,L=new R1(O,Y,tt,w,ft,wt,C),y=new q_(R),g=new $m(O),Lt=new N_(O,g),P=new Z_(O,g,C,Lt),k=new j_(O,P,g,Lt,C),N=new K_(O,ft,L),Q=new O_(w),V=new d1(R,y,Y,ft,Lt,Q),et=new D1(R,w),lt=new m1,J=new M1(Y),Ct=new D_(R,y,tt,k,p,c),mt=new w1(R,k,ft),Ut=new N1(O,C,ft,tt),ut=new U_(O,Y,C),vt=new $_(O,Y,C),C.programs=V.programs,R.capabilities=ft,R.extensions=Y,R.properties=w,R.renderLists=lt,R.shadowMap=mt,R.state=tt,R.info=C}b!==wn&&(F=new ty(b,e.width,e.height,a,s,r));let Mt=new $h(R,O);this.xr=Mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Y.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Y.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(A){A===void 0||A===xt||(xt=A,this.setSize(St,zt,!1))},this.getSize=function(A){return A.set(St,zt)},this.setSize=function(A,G,ht=!0){if(Mt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}St=A,zt=G,e.width=Math.floor(A*xt),e.height=Math.floor(G*xt),ht===!0&&(e.style.width=A+"px",e.style.height=G+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(St*xt,zt*xt).floor()},this.setDrawingBufferSize=function(A,G,ht){St=A,zt=G,xt=ht,e.width=Math.floor(A*ht),e.height=Math.floor(G*ht),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(b===wn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(gt)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,G,ht,it){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,G,ht,it),tt.viewport(gt.copy(Ot).multiplyScalar(Et()).round())},this.getScissor=function(A){return A.copy(Gt)},this.setScissor=function(A,G,ht,it){A.isVector4?Gt.set(A.x,A.y,A.z,A.w):Gt.set(A,G,ht,it),tt.scissor(Pt.copy(Gt).multiplyScalar(Et()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){tt.setScissorTest(te=A)},this.setOpaqueSort=function(A){Tt=A},this.setTransparentSort=function(A){Kt=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ht=!0){let it=0;if(A){let rt=!1;if(pt!==null){let Dt=pt.texture.format;rt=m.has(Dt)}if(rt){let Dt=pt.texture.type,Wt=x.has(Dt),Nt=Ct.getClearColor(),kt=Ct.getClearAlpha(),Jt=Nt.r,se=Nt.g,ge=Nt.b;Wt?(M[0]=Jt,M[1]=se,M[2]=ge,M[3]=kt,O.clearBufferuiv(O.COLOR,0,M)):(E[0]=Jt,E[1]=se,E[2]=ge,E[3]=kt,O.clearBufferiv(O.COLOR,0,E))}else it|=O.COLOR_BUFFER_BIT}G&&(it|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(it|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&O.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),F!==null&&F.dispose(),Ct.dispose(),lt.dispose(),J.dispose(),L.dispose(),w.dispose(),y.dispose(),k.dispose(),P.dispose(),Lt.dispose(),Ut.dispose(),V.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Ou),Mt.removeEventListener("sessionend",Bu),us.stop()};function ae(A){A.preventDefault(),wh("WebGLRenderer: Context Lost."),B=!0}function Vt(){wh("WebGLRenderer: Context Restored."),B=!1;let A=C.autoReset,G=mt.enabled,ht=mt.autoUpdate,it=mt.needsUpdate,rt=mt.type;jt(),C.autoReset=A,mt.enabled=G,mt.autoUpdate=ht,mt.needsUpdate=it,mt.type=rt}function Ft(A){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function he(A){let G=A.target;G.removeEventListener("dispose",he),Xe(G)}function Xe(A){Vn(A),w.remove(A)}function Vn(A){let G=w.get(A).programs;G!==void 0&&(G.forEach(function(ht){V.releaseProgram(ht)}),(A.isShaderMaterial||A.isNodeMaterial)&&V.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ht,it,rt,Dt){G===null&&(G=yt);let Wt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Nt=hp(A,G,ht,it,rt);tt.setMaterial(it,Wt);let kt=ht.index,Jt=1;if(it.wireframe===!0){if(kt=P.getWireframeAttribute(ht),kt===void 0)return;Jt=2}let se=ht.drawRange,ge=ht.attributes.position,qt=se.start*Jt,fe=(se.start+se.count)*Jt;Dt!==null&&(qt=Math.max(qt,Dt.start*Jt),fe=Math.min(fe,(Dt.start+Dt.count)*Jt)),kt!==null?(qt=Math.max(qt,0),fe=Math.min(fe,kt.count)):ge!=null&&(qt=Math.max(qt,0),fe=Math.min(fe,ge.count));let He=fe-qt;if(He<0||He===1/0)return;Lt.setup(rt,it,Nt,ht,kt);let De,Ie=ut;if(kt!==null&&(De=g.get(kt),Ie=vt,Ie.setIndex(De)),rt.isMesh)it.wireframe===!0?(tt.setLineWidth(it.wireframeLinewidth*Et()),Ie.setMode(O.LINES)):Ie.setMode(O.TRIANGLES);else if(rt.isLine){let un=it.linewidth;un===void 0&&(un=1),tt.setLineWidth(un*Et()),rt.isLineSegments?Ie.setMode(O.LINES):rt.isLineLoop?Ie.setMode(O.LINE_LOOP):Ie.setMode(O.LINE_STRIP)}else rt.isPoints?Ie.setMode(O.POINTS):rt.isSprite&&Ie.setMode(O.TRIANGLES);if(rt.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))Ie.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let un=rt._multiDrawStarts,Xt=rt._multiDrawCounts,vn=rt._multiDrawCount,we=kt?g.get(kt).bytesPerElement:1,ds=w.get(it).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)ds.setValue(O,"_gl_DrawID",dn),Ie.render(un[dn]/we,Xt[dn])}else if(rt.isInstancedMesh)Ie.renderInstances(qt,He,rt.count);else if(ht.isInstancedBufferGeometry){let un=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Xt=Math.min(ht.instanceCount,un);Ie.renderInstances(qt,He,Xt)}else Ie.render(qt,He)};function Fu(A,G,ht,it){D!==null&&A.isNodeMaterial&&D.setObject(it,A),X===!0&&Q.setState(A,ht,!1),A.transparent===!0&&A.side===Se&&A.forceSinglePass===!1?(A.side=cn,A.needsUpdate=!0,Pr(A,G,it),A.side=ns,A.needsUpdate=!0,Pr(A,G,it),A.side=Se):Pr(A,G,it)}this.compile=function(A,G,ht=null){ht===null&&(ht=A),D!==null&&D.renderStart(A,G,ht),v=J.get(ht),v.init(G),T.push(v),ht.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(v.pushLight(rt),rt.castShadow&&v.pushShadow(rt))}),A!==ht&&A.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(v.pushLight(rt),rt.castShadow&&v.pushShadow(rt))}),v.setupLights(),D!==null&&D.updateLights(v.state.lightsArray),Z=this.localClippingEnabled,X=Q.init(this.clippingPlanes,Z),X===!0&&Q.setGlobalState(this.clippingPlanes,G),D!==null&&mt.render(v.state.shadowsArray,ht,G);let it=new Set;return A.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Dt=rt.material;if(Dt)if(Array.isArray(Dt))for(let Wt=0;Wt<Dt.length;Wt++){let Nt=Dt[Wt];Fu(Nt,ht,G,rt),it.add(Nt)}else Fu(Dt,ht,G,rt),it.add(Dt)}),v=T.pop(),D!==null&&D.renderEnd(),it},this.compileAsync=function(A,G,ht=null){let it=this.compile(A,G,ht);return new Promise(rt=>{function Dt(){if(it.forEach(function(Wt){let kt=w.get(Wt).currentProgram;(kt===void 0||kt.isReady())&&it.delete(Wt)}),it.size===0){rt(A);return}setTimeout(Dt,10)}Y.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ml=null;function cp(A){ml&&ml(A)}function Ou(){us.stop()}function Bu(){us.start()}let us=new Xf;us.setAnimationLoop(cp),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(A){ml=A,Mt.setAnimationLoop(A),A===null?us.stop():us.start()},Mt.addEventListener("sessionstart",Ou),Mt.addEventListener("sessionend",Bu),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;D!==null&&D.renderStart(A,G);let ht=Mt.enabled===!0&&Mt.isPresenting===!0,it=F!==null&&(pt===null||ht)&&F.begin(R,pt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(G),G=Mt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,pt),v=J.get(A,T.length),v.init(G),v.state.textureUnits=L.getTextureUnits(),T.push(v),$.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?bt.setFromArrayCamera(G):dt.setFromProjectionMatrix($,On,G.reversedDepth),Z=this.localClippingEnabled,X=Q.init(this.clippingPlanes,Z),I=lt.get(A,_.length),I.init(),_.push(I),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Wt=R.xr.getDepthSensingMesh();Wt!==null&&gl(Wt,G,-1/0,R.sortObjects)}gl(A,G,0,R.sortObjects),I.finish(),D!==null&&D.updateLights(v.state.lightsArray),R.sortObjects===!0&&I.sort(Tt,Kt),At=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,At&&Ct.addToRenderList(I,A),this.info.autoReset===!0&&this.info.reset(),X===!0&&Q.beginShadows();let rt=v.state.shadowsArray;if(mt.render(rt,A,G),X===!0&&Q.endShadows(),(it&&F.hasRenderPass())===!1){let Wt=I.opaque,Nt=I.transmissive;if(v.setupLights(),G.isArrayCamera){let kt=G.cameras;if(Nt.length>0)for(let Jt=0,se=kt.length;Jt<se;Jt++){let ge=kt[Jt];zu(Wt,Nt,A,ge)}At&&Ct.render(A);for(let Jt=0,se=kt.length;Jt<se;Jt++){let ge=kt[Jt];Hu(I,A,ge,ge.viewport)}}else Nt.length>0&&zu(Wt,Nt,A,G),At&&Ct.render(A),Hu(I,A,G)}pt!==null&&W===0&&(L.updateMultisampleRenderTarget(pt),L.updateRenderTargetMipmap(pt)),it&&F.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),Lt.resetDefaultState(),nt=-1,st=null,T.pop(),T.length>0?(v=T[T.length-1],L.setTextureUnits(v.state.textureUnits),X===!0&&Q.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,D!==null&&D.renderEnd()};function gl(A,G,ht,it){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ht=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Wt=G.isArrayCamera?bt:dt;if(!A.frustumCulled||A.intersectsFrustum(Wt)){it&&ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);let Nt=k.update(A),kt=A.material;kt.visible&&I.push(A,Nt,kt,ht,ct.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Wt=G.isArrayCamera?bt:dt;if(!A.frustumCulled||A.intersectsFrustum(Wt)){let Nt=k.update(A),kt=A.material;if(it&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ct.copy(A.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),ct.copy(Nt.boundingSphere.center)),ct.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(kt)){let Jt=Nt.groups;for(let se=0,ge=Jt.length;se<ge;se++){let qt=Jt[se],fe=kt[qt.materialIndex];fe&&fe.visible&&I.push(A,Nt,fe,ht,ct.z,qt,G)}}else kt.visible&&I.push(A,Nt,kt,ht,ct.z,null,G)}}}let Dt=A.children;for(let Wt=0,Nt=Dt.length;Wt<Nt;Wt++)gl(Dt[Wt],G,ht,it)}function Hu(A,G,ht,it){let{opaque:rt,transmissive:Dt,transparent:Wt}=A;v.setupLightsView(ht),X===!0&&Q.setGlobalState(R.clippingPlanes,ht),it&&tt.viewport(gt.copy(it)),rt.length>0&&Vo(rt,G,ht),Dt.length>0&&Vo(Dt,G,ht),Wt.length>0&&Vo(Wt,G,ht),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function zu(A,G,ht,it){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[it.id]===void 0){let qt=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[it.id]=new Pn(1,1,{generateMipmaps:!0,type:qt?jn:wn,minFilter:ws,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Dt=v.state.transmissionRenderTarget[it.id],Wt=it.viewport||gt;Dt.setSize(Wt.z*R.transmissionResolutionScale,Wt.w*R.transmissionResolutionScale);let Nt=R.getRenderTarget(),kt=R.getActiveCubeFace(),Jt=R.getActiveMipmapLevel();R.setRenderTarget(Dt),R.getClearColor(j),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),At&&Ct.render(ht);let se=R.toneMapping;R.toneMapping=di;let ge=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),v.setupLightsView(it),X===!0&&Q.setGlobalState(R.clippingPlanes,it),Vo(A,ht,it),L.updateMultisampleRenderTarget(Dt),L.updateRenderTargetMipmap(Dt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let fe=0,He=G.length;fe<He;fe++){let De=G[fe],{object:Ie,geometry:un,material:Xt,group:vn}=De;if(Xt.side===Se&&Ie.layers.test(it.layers)){let we=Xt.side;Xt.side=cn,Xt.needsUpdate=!0,ku(Ie,ht,it,un,Xt,vn),Xt.side=we,Xt.needsUpdate=!0,qt=!0}}qt===!0&&(L.updateMultisampleRenderTarget(Dt),L.updateRenderTargetMipmap(Dt))}R.setRenderTarget(Nt,kt,Jt),R.setClearColor(j,_t),ge!==void 0&&(it.viewport=ge),R.toneMapping=se}function Vo(A,G,ht){let it=G.isScene===!0?G.overrideMaterial:null;for(let rt=0,Dt=A.length;rt<Dt;rt++){let Wt=A[rt],{object:Nt,geometry:kt,group:Jt}=Wt,se=Wt.material;se.allowOverride===!0&&it!==null&&(se=it),Nt.layers.test(ht.layers)&&ku(Nt,G,ht,kt,se,Jt)}}function ku(A,G,ht,it,rt,Dt){D!==null&&rt.isNodeMaterial&&D.setObject(A,rt),A.onBeforeRender(R,G,ht,it,rt,Dt),A.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),rt.onBeforeRender(R,G,ht,it,A,Dt),rt.transparent===!0&&rt.side===Se&&rt.forceSinglePass===!1?(rt.side=cn,rt.needsUpdate=!0,R.renderBufferDirect(ht,G,it,rt,A,Dt),rt.side=ns,rt.needsUpdate=!0,R.renderBufferDirect(ht,G,it,rt,A,Dt),rt.side=Se):R.renderBufferDirect(ht,G,it,rt,A,Dt),A.onAfterRender(R,G,ht,it,rt,Dt)}function Gu(A){let G=0;for(let ht of A)ht.texture!==null&&G++;return G}function Pr(A,G,ht){G.isScene!==!0&&(G=yt);let it=w.get(A),rt=v.state.lights,Dt=v.state.shadowsArray,Wt=rt.state.version,Nt=V.getParameters(A,rt.state,Dt,G,ht,v.state.lightProbeGridArray),kt=V.getProgramCacheKey(Nt),Jt=it.programs;it.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,it.fog=G.fog;let se=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;it.envMap=y.get(A.envMap||it.environment,se),it.envMapRotation=it.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",he),Jt=new Map,it.programs=Jt,it.programVariants=new Map);let ge=Jt.get(kt);if(ge!==void 0){if(it.currentProgram===ge&&it.lightsStateVersion===Wt)return Wu(A,Nt),ge}else Nt.uniforms=V.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,ht,Nt),A.onBeforeCompile(Nt,R),ge=V.acquireProgram(Nt,kt),Jt.set(kt,ge),it.uniforms=Nt.uniforms;let qt=it.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qt.clippingPlanes=Q.uniform),Wu(A,Nt),it.needsLights=dp(A),it.lightsStateVersion=Wt,it.needsLights&&(qt.ambientLightColor.value=rt.state.ambient,qt.sunLights.value=rt.state.sun,qt.sunLightShadows.value=rt.state.sunShadow,qt.directionalLights.value=rt.state.directional,qt.directionalLightShadows.value=rt.state.directionalShadow,qt.spotLights.value=rt.state.spot,qt.spotLightShadows.value=rt.state.spotShadow,qt.rectAreaLights.value=rt.state.rectArea,qt.ltc_1.value=rt.state.rectAreaLTC1,qt.ltc_2.value=rt.state.rectAreaLTC2,qt.pointLights.value=rt.state.point,qt.pointLightShadows.value=rt.state.pointShadow,qt.hemisphereLights.value=rt.state.hemi,qt.sunShadowMatrix.value=rt.state.sunShadowMatrix,qt.sunShadowCascade.value=rt.state.sunShadowCascade,qt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,qt.spotLightMatrix.value=rt.state.spotLightMatrix,qt.spotLightMap.value=rt.state.spotLightMap,qt.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.numLightProbeGrids=Gu(v.state.lightProbeGridArray),it.currentProgram=ge,it.uniformsList=null,ge}function lp(A,G,ht,it,rt){let Dt=w.get(A),Wt=Dt.currentProgram.id+","+it+","+rt,Nt=Dt.programVariants.get(Wt);return Nt===void 0?(Nt=Pr(A,G,ht),Dt.programVariants.set(Wt,Nt)):(Dt.currentProgram=Nt,Dt.uniformsList=null,Dt.outputColorSpace=it,Dt.toneMapping=rt),Nt}function Vu(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=gr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Wu(A,G){let ht=w.get(A);ht.outputColorSpace=G.outputColorSpace,ht.batching=G.batching,ht.batchingColor=G.batchingColor,ht.instancing=G.instancing,ht.instancingColor=G.instancingColor,ht.instancingMorph=G.instancingMorph,ht.skinning=G.skinning,ht.morphTargets=G.morphTargets,ht.morphNormals=G.morphNormals,ht.morphColors=G.morphColors,ht.morphTargetsCount=G.morphTargetsCount,ht.numClippingPlanes=G.numClippingPlanes,ht.numIntersection=G.numClipIntersection,ht.vertexAlphas=G.vertexAlphas,ht.vertexTangents=G.vertexTangents,ht.toneMapping=G.toneMapping}function hp(A,G,ht,it,rt){G.isScene!==!0&&(G=yt),L.resetTextureUnits();let Dt=G.fog,Wt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?G.environment:null,Nt=pt===null?R.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:xe.workingColorSpace,kt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Jt=y.get(it.envMap||Wt,kt),se=it.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,ge=!!ht.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),qt=!!ht.morphAttributes.position,fe=!!ht.morphAttributes.normal,He=!!ht.morphAttributes.color,De=di;it.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(De=R.toneMapping);let Ie=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,un=Ie!==void 0?Ie.length:0,Xt=w.get(it),vn=v.state.lights;if(X===!0&&(Z===!0||A!==st)){let Ne=A===st&&it.id===nt;Q.setState(it,A,Ne)}let we=!1,ds=!1;it.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==vn.state.version||rt.isBatchedMesh&&Xt.batching===!1||!rt.isBatchedMesh&&Xt.batching===!0||rt.isBatchedMesh&&Xt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Xt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Xt.instancing===!1||!rt.isInstancedMesh&&Xt.instancing===!0||rt.isSkinnedMesh&&Xt.skinning===!1||!rt.isSkinnedMesh&&Xt.skinning===!0||rt.isInstancedMesh&&Xt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Xt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Xt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Xt.instancingMorph===!1&&rt.morphTexture!==null||Xt.envMap!==Jt||it.fog===!0&&Xt.fog!==Dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Q.numPlanes||Xt.numIntersection!==Q.numIntersection)||Xt.vertexAlphas!==se||Xt.vertexTangents!==ge||Xt.morphTargets!==qt||Xt.morphNormals!==fe||Xt.morphColors!==He||Xt.morphTargetsCount!==un||Xt.numLightProbeGrids!==Gu(v.state.lightProbeGridArray)?we=!0:(Xt.outputColorSpace!==Nt||Xt.toneMapping!==De)&&(ds=!0):(we=!0,Xt.__version=it.version);let dn=Xt.currentProgram;(we===!0||ds===!0)&&(dn=ds===!0?lp(it,G,rt,Nt,De):Pr(it,G,rt),D&&it.isNodeMaterial&&D.onUpdateProgram(it,dn,Xt));let Wo=!1,zi=!1,fs=!1,Me=dn.getUniforms(),sn=Xt.uniforms;if(tt.useProgram(dn.program)&&(Wo=!0,zi=!0,fs=!0),it.id!==nt&&(nt=it.id,zi=!0),Wo||st!==A){tt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(O,"projectionMatrix",A.projectionMatrix),Me.setValue(O,"viewMatrix",A.matrixWorldInverse);let je=Me.map.cameraPosition;je!==void 0&&je.setValue(O,at.setFromMatrixPosition(A.matrixWorld)),ft.logarithmicDepthBuffer&&Me.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Me.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),st!==A&&(st=A,zi=!0,fs=!0)}if(Xt.needsLights&&(vn.state.sunShadowMap.length>0&&Me.setValue(O,"sunShadowMap",vn.state.sunShadowMap,L),vn.state.directionalShadowMap.length>0&&Me.setValue(O,"directionalShadowMap",vn.state.directionalShadowMap,L),vn.state.spotShadowMap.length>0&&Me.setValue(O,"spotShadowMap",vn.state.spotShadowMap,L),vn.state.pointShadowMap.length>0&&Me.setValue(O,"pointShadowMap",vn.state.pointShadowMap,L)),rt.isSkinnedMesh){Me.setOptional(O,rt,"bindMatrix"),Me.setOptional(O,rt,"bindMatrixInverse");let Ne=rt.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Me.setValue(O,"boneTexture",Ne.boneTexture,L))}rt.isBatchedMesh&&(Me.setOptional(O,rt,"batchingTexture"),Me.setValue(O,"batchingTexture",rt._matricesTexture,L),Me.setOptional(O,rt,"batchingIdTexture"),Me.setValue(O,"batchingIdTexture",rt._indirectTexture,L),Me.setOptional(O,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Me.setValue(O,"batchingColorTexture",rt._colorsTexture,L));let Wn=ht.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&N.update(rt,ht,dn),(zi||Xt.receiveShadow!==rt.receiveShadow)&&(Xt.receiveShadow=rt.receiveShadow,Me.setValue(O,"receiveShadow",rt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&G.environment!==null&&(sn.envMapIntensity.value=G.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=F1()),zi){if(Me.setValue(O,"toneMappingExposure",R.toneMappingExposure),Xt.needsLights&&up(sn,fs),Dt&&it.fog===!0&&et.refreshFogUniforms(sn,Dt),et.refreshMaterialUniforms(sn,it,xt,zt,v.state.transmissionRenderTarget[A.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Ne=S,je=0;for(let ii of v.state.lightProbeGridArray)ii.texture!==null&&(Ne.textures[je]=ii.texture,Ne.min[je]=ii.boundingBox.min,Ne.max[je]=ii.boundingBox.max,Ne.resolution[je]=ii.resolution,Ne.intensity[je]=ii.intensity,je++);for(let ii in Ne)Ne[ii].length=je;sn.probesSH.value=Ne.textures,sn.probesMin.value=Ne.min,sn.probesMax.value=Ne.max,sn.probesResolution.value=Ne.resolution,sn.probesIntensity.value=Ne.intensity}gr.upload(O,Vu(Xt),sn,L)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(gr.upload(O,Vu(Xt),sn,L),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Me.setValue(O,"center",rt.center),Me.setValue(O,"modelViewMatrix",rt.modelViewMatrix),Me.setValue(O,"normalMatrix",rt.normalMatrix),Me.setValue(O,"modelMatrix",rt.matrixWorld),it.uniformsGroups!==void 0){let Ne=it.uniformsGroups;for(let je=0,ii=Ne.length;je<ii;je++){let qu=Ne[je];Ut.update(qu,dn),Ut.bind(qu,dn)}}return dn}function up(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function dp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(A,G,ht){let it=w.get(A);it.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),w.get(A.texture).__webglTexture=G,w.get(A.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ht,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let ht=w.get(A);ht.__webglFramebuffer=G,ht.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ht=0){pt=A,ot=G,W=ht;let it=null,rt=!1,Dt=!1;if(A){let Nt=w.get(A);if(Nt.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(O.FRAMEBUFFER,Nt.__webglFramebuffer),gt.copy(A.viewport),Pt.copy(A.scissor),It=A.scissorTest,tt.viewport(gt),tt.scissor(Pt),tt.setScissorTest(It),nt=-1;return}else if(Nt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Nt.__hasExternalTextures)L.rebindTextures(A,w.get(A.texture).__webglTexture,w.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let se=A.depthTexture;if(Nt.__boundDepthTexture!==se){if(se!==null&&w.has(se)&&(A.width!==se.image.width||A.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}let kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Dt=!0);let Jt=w.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[G])?it=Jt[G][ht]:it=Jt[G],rt=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?it=w.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?it=Jt[ht]:it=Jt,gt.copy(A.viewport),Pt.copy(A.scissor),It=A.scissorTest}else gt.copy(Ot).multiplyScalar(xt).round(),Pt.copy(Gt).multiplyScalar(xt).round(),It=te;if(ht!==0&&(it=H),tt.bindFramebuffer(O.FRAMEBUFFER,it)&&tt.drawBuffers(A,it),tt.viewport(gt),tt.scissor(Pt),tt.setScissorTest(It),rt){let Nt=w.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Nt.__webglTexture,ht)}else if(Dt){let Nt=G;for(let kt=0;kt<A.textures.length;kt++){let Jt=w.get(A.textures[kt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+kt,Jt.__webglTexture,ht,Nt)}}else if(A!==null&&ht!==0){let Nt=w.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nt.__webglTexture,ht)}nt=-1};function Xu(A){let G=w.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=ft.textureFormatReadable(A.format),G.__typeReadable=ft.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ht,it,rt,Dt,Wt,Nt=0){if(!(A&&A.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=w.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(kt=kt[Wt]),Array.isArray(kt)&&(kt=kt[0]),kt){let Jt=tt.getBoundFramebuffer(O.READ_FRAMEBUFFER);tt.bindFramebuffer(O.READ_FRAMEBUFFER,kt);try{let se=A.textures[Nt],ge=se.format,qt=se.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Nt);let fe=Xu(se);if(fe.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-it&&ht>=0&&ht<=A.height-rt&&O.readPixels(G,ht,it,rt,wt.convert(ge),wt.convert(qt),Dt)}finally{tt.bindFramebuffer(O.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(A,G,ht,it,rt,Dt,Wt,Nt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=w.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(kt=kt[Wt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(G>=0&&G<=A.width-it&&ht>=0&&ht<=A.height-rt){let Jt=tt.getBoundFramebuffer(O.READ_FRAMEBUFFER);tt.bindFramebuffer(O.READ_FRAMEBUFFER,kt);let se=A.textures[Nt],ge=se.format,qt=se.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Nt);let fe=Xu(se);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.bufferData(O.PIXEL_PACK_BUFFER,Dt.byteLength,O.STREAM_READ),O.readPixels(G,ht,it,rt,wt.convert(ge),wt.convert(qt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),tt.bindFramebuffer(O.READ_FRAMEBUFFER,Jt);let De=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await df(O,De,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(He),O.deleteSync(De),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ht=0){let it=Math.pow(2,-ht),rt=Math.floor(A.image.width*it),Dt=Math.floor(A.image.height*it),Wt=G!==null?G.x:0,Nt=G!==null?G.y:0;L.setTexture2D(A,0),tt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,ht,0,0,Wt,Nt,rt,Dt),tt.unbindTexture()},this.copyTextureToTexture=function(A,G,ht=null,it=null,rt=0,Dt=0){let Wt,Nt,kt,Jt,se,ge,qt,fe,He,De=A.isCompressedTexture?A.mipmaps[Dt]:A.image;if(ht!==null)Wt=ht.max.x-ht.min.x,Nt=ht.max.y-ht.min.y,kt=ht.isBox3?ht.max.z-ht.min.z:1,Jt=ht.min.x,se=ht.min.y,ge=ht.isBox3?ht.min.z:0;else{let Me=Math.pow(2,-rt);Wt=Math.floor(A.width*Me),Nt=Math.floor(A.height*Me),A.isDataArrayTexture?kt=De.depth:A.isData3DTexture?kt=Math.floor(De.depth*Me):kt=1,Jt=0,se=0,ge=0}it!==null?(qt=it.x,fe=it.y,He=it.z):(qt=0,fe=0,He=0);let Ie=wt.convert(G.format),un=wt.convert(G.type),Xt;G.isData3DTexture?(L.setTexture3D(G,0),Xt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),Xt=O.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),Xt=O.TEXTURE_2D),tt.activeTexture(O.TEXTURE0),tt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),tt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),tt.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let vn=tt.getParameter(O.UNPACK_ROW_LENGTH),we=tt.getParameter(O.UNPACK_IMAGE_HEIGHT),ds=tt.getParameter(O.UNPACK_SKIP_PIXELS),dn=tt.getParameter(O.UNPACK_SKIP_ROWS),Wo=tt.getParameter(O.UNPACK_SKIP_IMAGES);tt.pixelStorei(O.UNPACK_ROW_LENGTH,De.width),tt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,De.height),tt.pixelStorei(O.UNPACK_SKIP_PIXELS,Jt),tt.pixelStorei(O.UNPACK_SKIP_ROWS,se),tt.pixelStorei(O.UNPACK_SKIP_IMAGES,ge);let zi=A.isDataArrayTexture||A.isData3DTexture,fs=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let Me=w.get(A),sn=w.get(G),Wn=w.get(Me.__renderTarget),Ne=w.get(sn.__renderTarget);tt.bindFramebuffer(O.READ_FRAMEBUFFER,Wn.__webglFramebuffer),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let je=0;je<kt;je++)zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,w.get(A).__webglTexture,rt,ge+je),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,w.get(G).__webglTexture,Dt,He+je)),O.blitFramebuffer(Jt,se,Jt+Wt,se+Nt,qt,fe,qt+Wt,fe+Nt,O.DEPTH_BUFFER_BIT,O.NEAREST);tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(rt!==0||A.isRenderTargetTexture||w.has(A)){let Me=w.get(A),sn=w.get(G);tt.bindFramebuffer(O.READ_FRAMEBUFFER,z),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,K);for(let Wn=0;Wn<kt;Wn++)zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Me.__webglTexture,rt,ge+Wn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,rt),fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,Dt,He+Wn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,Dt),rt!==0?O.blitFramebuffer(Jt,se,Jt+Wt,se+Nt,qt,fe,qt+Wt,fe+Nt,O.COLOR_BUFFER_BIT,O.NEAREST):fs?O.copyTexSubImage3D(Xt,Dt,qt,fe,He+Wn,Jt,se,Wt,Nt):O.copyTexSubImage2D(Xt,Dt,qt,fe,Jt,se,Wt,Nt);tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else fs?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Xt,Dt,qt,fe,He,Wt,Nt,kt,Ie,un,De.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Xt,Dt,qt,fe,He,De.width,De.height,kt,Ie,De.data):O.texSubImage3D(Xt,Dt,qt,fe,He,Wt,Nt,kt,Ie,un,De):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Dt,qt,fe,Wt,Nt,Ie,un,De.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Dt,qt,fe,De.width,De.height,Ie,De.data):O.texSubImage2D(O.TEXTURE_2D,Dt,qt,fe,Wt,Nt,Ie,un,De);tt.pixelStorei(O.UNPACK_ROW_LENGTH,vn),tt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),tt.pixelStorei(O.UNPACK_SKIP_PIXELS,ds),tt.pixelStorei(O.UNPACK_SKIP_ROWS,dn),tt.pixelStorei(O.UNPACK_SKIP_IMAGES,Wo),Dt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&O.generateMipmap(Xt),tt.unbindTexture()},this.initRenderTarget=function(A){w.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),tt.unbindTexture()},this.resetState=function(){ot=0,W=0,pt=null,tt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var xi=i=>typeof i=="string"?i:typeof i=="number"||typeof i=="boolean"?String(i):"";function Is(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Jc(){return crypto.getRandomValues(new Uint32Array(1))[0]}var Jh=(i,t)=>1+Math.floor(i()*t),n0=(i,t)=>t[Math.floor(i()*t.length)];function Po(i,t){let e=[...t];for(let n=e.length-1;n>0;n--){let s=Math.floor(i()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}var O1=/(\d*)\s*[dt]\s*(\d+)(?:\s*[+-]\s*\d+(?:\s*[dt]\s*\d+)?)*/i;function Ps(i){let t=xi(i).replace(/[−–]/g,"-"),e=t.match(O1)?.[0];if(!e){let s=t.match(/-?\d+/);return s?{terms:[],flat:Number(s[0])}:null}let n={terms:[],flat:0};for(let[,s,r,o,a]of e.matchAll(/([+-]?)\s*(?:(\d*)\s*[dt]\s*(\d+)|(\d+))/gi)){let c=s==="-"?-1:1;o?n.terms.push({sign:c,count:Math.min(100,Number(r||1)),sides:Math.max(1,Number(o))}):n.flat+=c*Number(a)}return n}function i0(i,t,e=!1){let n=t.flat;for(let s of t.terms){let r=s.count*(e?2:1);for(let o=0;o<r;o++)n+=s.sign*Jh(i,s.sides)}return e&&t.terms.length===0&&(n*=2),Math.max(1,n)}function s0(i){return i.terms.reduce((t,e)=>t+e.sign*e.count*(e.sides+1)/2,i.flat)}var Kc={colosseum:"Colosseum",woods:"Woods",desert:"Desert",sky:"Night sky",underground:"Underground"},Lo={...Kc,random:"Random"},jc={all:"Melee and ranged",melee:"Melee only",ranged:"Ranged only"},o0=["bow","crossbow","wand"],Ls=i=>o0.includes(i),Ds={mixed:"All classes",fighter:"Only fighters",wizard:"Only wizards",cleric:"Only clerics",rogue:"Only rogues",paper:"Paper notes"},r0=["fighter","wizard","cleric","rogue"],B1={fighter:{all:["sword","axe"],melee:["sword","axe"],ranged:["crossbow"]},wizard:{all:["wand","pencil"],melee:["pencil"],ranged:["wand"]},cleric:{all:["hammer"],melee:["hammer"],ranged:["wand"]},rogue:{all:["bow","dagger","crossbow"],melee:["dagger"],ranged:["bow","crossbow"]}},H1={all:["sword","bow","axe","wand","hammer","crossbow","pencil"],melee:["sword","axe","hammer","pencil"],ranged:o0},z1={sword:"fighter",axe:"fighter",hammer:"cleric",wand:"wizard",pencil:"wizard",dagger:"rogue",bow:"rogue",crossbow:"rogue"};function a0(i,t,e,n){let s=(a,c)=>a[c%a.length];if(e==="paper")return{hero:"paper",weapon:i.weapon??s(H1[n],t)};let r=e==="mixed",o=i.hero??(r?i.weapon?z1[i.weapon]:s(r0,t):e);return{hero:o,weapon:i.weapon??s(B1[o][n],r?Math.floor(t/r0.length):t)}}function c0(i){return[[/rogue|thief|assassin|ranger|scout|bard|tyv|snigmorder/,"rogue"],[/wizard|mage|sorcer|warlock|witch|druid|troldmand|magiker|heks/,"wizard"],[/cleric|priest|monk|healer|præst|munk/,"cleric"],[/fighter|warrior|barbarian|paladin|knight|soldier|kriger|ridder/,"fighter"]].find(([e])=>e.test(i.toLowerCase()))?.[1]}function l0(i){let t=i.trim().toLowerCase();return/^(night ?sky|sky|night|stars)$/.test(t)?"sky":/^(woods?|forest)$/.test(t)?"woods":/^(underground|caves?|dungeon)$/.test(t)?"underground":Object.hasOwn(Lo,t)?t:void 0}function h0(i){if(i!=="random")return i;let t=Object.keys(Kc);return t[Math.floor(Math.random()*t.length)]}function u0(i){return[[/crossbow|armbrøst/,"crossbow"],[/bow|\bbue|bue\b/,"bow"],[/wand|staff|magic|spell|stav/,"wand"],[/dagger|knife|dolk|kniv/,"dagger"],[/sword|blade|sværd/,"sword"],[/axe|økse/,"axe"],[/hammer|mace|club|kølle/,"hammer"],[/pencil|\bpen\b|blyant/,"pencil"]].find(([e])=>e.test(i.toLowerCase()))?.[1]}var Kh=1.15,d0=1.5,f0="#2b2433",jh=i=>new Bt().setHSL((.02+i*.618034)%1,.72,.55);function p0(i,t,e,n){let s=[],r="";for(let o of t.split(/\s+/)){let a=o;for(;a;){let c=r?`${r} ${a}`:a;if(i.measureText(c).width<=e)r=c,a="";else if(r)s.push(r),r="";else{let l=a.length-1;for(;l>1&&i.measureText(a.slice(0,l)).width>e;)l--;s.push(a.slice(0,l)),a=a.slice(l)}}}return r&&s.push(r),s.length>n&&(s.length=n,s[n-1]=`${s[n-1].slice(0,-1)}\u2026`),s}function k1(i,t){let e=createEl("canvas");e.width=384,e.height=500;let n=e.getContext("2d");n.fillStyle="#f6ecd2",n.fillRect(0,0,384,500),n.fillStyle=`#${t.getHexString()}`,n.fillRect(0,0,384,34),n.strokeStyle=f0,n.lineCap="round",n.lineWidth=13,n.beginPath(),n.moveTo(92,84),n.lineTo(160,108),n.moveTo(292,84),n.lineTo(224,108),n.stroke(),n.lineWidth=9,n.beginPath(),n.arc(192,254,32,Math.PI*1.2,Math.PI*1.8),n.stroke(),n.fillStyle=f0,n.textAlign="center";let s=i.length>45,r=s?29:i.length>22?36:46;n.font=`700 ${r}px Georgia, serif`;let o=p0(n,i,336,s?5:3);o.forEach((c,l)=>n.fillText(c,192,304+l*r*1.08)),n.strokeStyle="rgba(43,36,51,.28)",n.lineWidth=6;for(let c=304+o.length*r*1.08;c<480;c+=24)n.beginPath(),n.moveTo(44,c),n.lineTo(c+24<480?340:210,c),n.stroke();let a=new Zi(e);return a.colorSpace=rn,a.anisotropy=4,a}function Qh(i,t){let e=createEl("canvas");e.width=384,e.height=500;let n=e.getContext("2d");n.fillStyle=`#${t.getHexString()}`,n.fillRect(0,0,384,500),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=8,n.strokeRect(24,24,336,452),n.fillStyle="#fff",n.textAlign="center";let s=i.length>45?36:i.length>22?44:56;n.font=`700 ${s}px Georgia, serif`;let r=p0(n,i,300,i.length>45?8:4);n.strokeStyle="rgba(30,22,40,.75)",n.lineWidth=9,n.lineJoin="round",r.forEach((a,c)=>{let l=262+(c-(r.length-1)/2)*s*1.1;n.strokeText(a,192,l),n.fillText(a,192,l)});let o=new Zi(e);return o.colorSpace=rn,o.anisotropy=4,o}function _e(i,t,e=0,n=0,s=0){let r=new Ce(i,t);return r.position.set(e,n,s),r.castShadow=!0,r}function tu(i){let t=new le,e=new Ee({color:12174028,metalness:.7,roughness:.35}),n=new Ee({color:i,roughness:.8}),s=_e(new oe(.34,.34,.06,24),e,0,0,.1),r=_e(new oe(.28,.28,.08,24),n,0,0,.11);return s.rotation.x=r.rotation.x=Math.PI/2,t.add(s,r,_e(new ie(.08,12,8),e,0,0,.16)),t}function eu(i,t){let e=new le;if(i==="wand"){let a=new _n({color:t.clone().lerp(new Bt(16777215),.45)});e.add(new Ce(new Di(.15,1),a));let c=new _n({color:t,transparent:!0,opacity:.4,depthWrite:!1});return e.add(new Ce(new ie(.25,14,10),c)),e}let n=i==="bow"?.95:.6,s=new Ee({color:13081179,roughness:.7}),r=new Ee({color:15133938,metalness:.6,roughness:.3}),o=new Ee({color:t,roughness:.7});e.add(_e(new oe(.025,.025,n,6).rotateX(Math.PI/2),s)),e.add(_e(new Ze(.065,.17,6).rotateX(Math.PI/2),r,0,0,n/2+.06));for(let a of[0,Math.PI/2])e.add(_e(new be(.17,.012,.18).rotateZ(a),o,0,0,-n/2+.08));return e}function nu(i,t){let e=new le,n=new Ee({color:9066032,roughness:.7}),s=new Ee({color:t,roughness:.5}),r=new Ee({color:16117728,roughness:.6}),o=eu(i,t),a=new le;if(a.add(o),e.add(a),i==="wand")e.add(_e(new oe(.035,.055,1.05,8),n,0,.32,0)),e.add(_e(new Re(.11,.03,8,18),s,0,.86,0)),a.position.y=1.02,a.scale.setScalar(.75);else if(i==="bow"){let c=Math.PI*.86,l=_e(new Re(.62,.04,8,24,c).rotateZ(-c/2).rotateY(-Math.PI/2),n,0,0,-.5),h=.62*Math.sin(c/2);e.add(l,_e(new oe(.01,.01,h*2,4),r,0,0,-.5+.62*Math.cos(c/2))),e.add(_e(new oe(.055,.055,.22,8),s,0,0,.12)),a.position.set(0,.04,.05)}else{e.add(_e(new be(.11,.12,.95),n,0,.05,.12));let c=Math.PI*.6;e.add(_e(new Re(.5,.04,8,20,c).rotateX(Math.PI/2).rotateY(c/2-Math.PI/2),s,0,.1,.02)),e.add(_e(new oe(.01,.01,.8,4).rotateZ(Math.PI/2),r,0,.1,.3)),a.position.set(0,.16,.3)}return{weapon:e,ammo:o}}function iu(i,t){let e=new le,n=new Ee({color:14673646,metalness:.75,roughness:.28}),s=new Ee({color:7620906,roughness:.8}),r=new Ee({color:t,roughness:.5});if(i==="sword"){e.add(_e(new oe(.035,.035,.28,8),s,0,0,0)),e.add(_e(new be(.34,.06,.08),r,0,.16,0)),e.add(_e(new be(.11,.86,.03),n,0,.6,0));let o=_e(new Ze(.078,.18,4),n,0,1.12,0);o.scale.z=.3,o.rotation.y=Math.PI/4,e.add(o)}else if(i==="axe"){e.add(_e(new oe(.035,.045,1.05,8),s,0,.35,0));let o=_e(new oe(.32,.32,.05,20,1,!1,0,Math.PI),n,.02,.72,0);o.rotation.x=Math.PI/2,e.add(o)}else if(i==="hammer")e.add(_e(new oe(.035,.045,.95,8),s,0,.3,0)),e.add(_e(new be(.46,.27,.27),n,0,.82,0)),e.add(_e(new be(.1,.3,.3),r,0,.82,0));else if(i==="dagger")e.add(_e(new oe(.035,.03,.22,8),s,0,0,0)),e.add(_e(new be(.22,.045,.07),r,0,.12,0)),e.add(_e(new Ze(.075,.55,4).scale(1,1,.35),n,0,.41,0));else{let o=new Ee({color:15906354,roughness:.55}),a=new Ee({color:15255450,roughness:.8}),c=new Ee({color:2499116}),l=new Ee({color:15040397});e.add(_e(new oe(.075,.075,1,6),o,0,.35,0)),e.add(_e(new oe(.03,.075,.18,6),a,0,.94,0)),e.add(_e(new Ze(.03,.08,6),c,0,1.07,0)),e.add(_e(new oe(.078,.078,.12,8),l,0,-.2,0))}return e}function m0(i,t,e,n){let s=jh(t),r=new le,o=new le;r.add(o),r.scale.setScalar(e);let a=new Ee({color:15326395,roughness:.9}),c=new Ee({map:k1(i.name,s),roughness:.85}),l=new Ee({color:s,roughness:.8}),h=new Ee({map:Qh(i.name,s),roughness:.8}),u=new be(Kh,d0,.07,10,8,1),d=u.attributes.position;for(let v=0;v<d.count;v++){let _=d.getX(v),T=d.getY(v);d.setZ(v,d.getZ(v)-_*_*.32-Math.max(0,T)**2*.12)}u.computeVertexNormals();let f=new Ce(u,[a,a,a,a,c,h]);f.position.y=.42+d0/2,f.castShadow=!0,o.add(f);let p=new Ee({color:16777215,roughness:.3}),b=new Ee({color:1906726,roughness:.3});for(let v of[-1,1]){let _=_e(new ie(.125,16,12),p,v*.2,1.46,.02);_.scale.z=.6,o.add(_,_e(new ie(.058,10,8),b,v*.18,1.45,.085))}let m=new Ee({color:3813701,roughness:.8}),x=[-1,1].map(v=>{let _=new le;return _.position.set(v*.25,.46,0),_.add(_e(new oe(.055,.055,.4,8),m,0,-.2,0)),_.add(_e(new be(.17,.11,.3),l,0,-.4,.06)),o.add(_),_}),M=new le;M.position.set(-Kh/2-.08,1.02,.1),M.add(_e(new ie(.1,12,10),m));let E=Ls(n)?nu(n,s):null,S=E?.weapon??iu(n,s);S.scale.setScalar(1.05),M.add(S),o.add(M);let I=new le;return I.position.set(Kh/2+.08,.98,.14),I.add(_e(new ie(.1,12,10),m)),i.ac>=14&&I.add(tu(s)),o.add(I),{root:r,body:o,sword:M,weapon:n,ammo:E?.ammo??null,shield:I,legs:x,flash:[a,c,h],color:s,height:2.05*e}}function yr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ye;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=g0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<o[h].length;++b)f.push(o[h][b][d]);let p=g0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function g0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Sn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ge(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let b=h.getComponent(d,p);a.setComponent(d+u,p,b)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var G1=new Float64Array(1),vS=new Int32Array(G1.buffer);var rs=[16176056,15316111,13208158,10117695,7029289],os=[2759960,5911840,10115626,14263361,12170414,10697250];function x0(i,t,e){let n=[],s={color:i,rand:t,pick:r=>r[Math.floor(t()*r.length)],mat(r,o={}){let a=new Ee({color:r,roughness:.8,...o});return n.push(a),a},glow:r=>new _n({color:r}),add(r,o,a,c=0,l=0,h=0){let u=new Ce(o,a);return u.position.set(c,l,h),u.castShadow=!0,r.add(u),u},page(r,o){let a=new Ce(new an(r,o,6,8),s.mat(16777215,{map:e(),side:Se}));return a.castShadow=!0,a}};return{kit:s,flash:n}}var Qt={hip:.8,waist:.86,shoulderY:.5,shoulderX:.33,neckY:.6,upperArm:.3,foreArm:.27,legX:.15,thigh:.37,shin:.35,headY:.27,headR:.27};function vr(i,t,e,n=0){let s=new le;return s.position.set(t,e,n),i.add(s),s}function Qc(i,t,e,n,s){let r=vr(i,t,e),o=vr(r,0,-n);return{top:r,mid:o,end:vr(o,0,-s)}}function y0(i){let t=vr(i,0,Qt.hip),e=vr(i,0,Qt.waist);return{body:i,hips:t,chest:e,head:vr(e,0,Qt.neckY),rightArm:Qc(e,-Qt.shoulderX,Qt.shoulderY,Qt.upperArm,Qt.foreArm),leftArm:Qc(e,Qt.shoulderX,Qt.shoulderY,Qt.upperArm,Qt.foreArm),rightLeg:Qc(t,-Qt.legX,0,Qt.thigh,Qt.shin),leftLeg:Qc(t,Qt.legX,0,Qt.thigh,Qt.shin)}}var _0=i=>Math.min(1,Math.max(0,i));function v0(i,t){let{rightArm:e,leftArm:n,rightLeg:s,leftLeg:r,chest:o,head:a}=i,{stride:c,step:l,swing:h,ranged:u,hurt:d}=t,f=Math.sin(t.time*3),p=_0(-h/1.1),b=_0(h/1.8),m=u?-1.25-p*.4:-.45-p*1.9-b*.6,x=u?-.25:-1.1-p*.2+b*.7,M=.14+p*.4;e.top.rotation.set(m,0,-M),e.mid.rotation.x=x,e.end.rotation.set((u?.08:.35)+h-m-x,0,M+(u?0:.2*(1-b)));let E=-.5+Math.sin(c)*l*.35-d*.5;n.top.rotation.set(E,0,.16),n.mid.rotation.x=-.95,n.end.rotation.set(.95-E,0,-.16);for(let[S,I]of[[s,0],[r,Math.PI]])S.top.rotation.x=-Math.sin(c+I)*l,S.mid.rotation.x=Math.max(0,Math.cos(c+I))*l*1.3+.04,S.end.rotation.x=-(S.top.rotation.x+S.mid.rotation.x)*.6;o.rotation.set(.04+b*.22-p*.12,p*-.3+b*.3,0),o.scale.setScalar(1+f*.01),a.rotation.set(-d*.3-o.rotation.x*.6,-o.rotation.y*.7,f*.03)}var as=[-Math.PI,Math.PI],_i=Qt.headR,Fi=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));function Mr(i,t,e,n){let s=[],r=[],o=new U;for(let c=0;c<=t;c++)for(let l=0;l<=i;l++){if(n(l/i,c/t,o),s.push(o.x,o.y,o.z),c===t||l===i)continue;let h=c*(i+1)+l,u=h+i+1;r.push(h,u,u+1,h,u+1,h+1)}let a=new ye;return a.setAttribute("position",new Yt(s,3)),a.setIndex(r),M0(a,i,e),a}function M0(i,t,e){if(i.computeVertexNormals(),!e)return;let n=i.attributes.normal,[s,r]=[new U,new U];for(let o=0;o<n.count;o+=t+1)s.fromBufferAttribute(n,o).add(r.fromBufferAttribute(n,o+t)).normalize(),n.setXYZ(o,s.x,s.y,s.z),n.setXYZ(o+t,s.x,s.y,s.z)}function Te(i,t={}){let{cols:e=16,steps:n=2,span:s=as,slice:r=[0,1],off:o=0,folds:a=0}=t,c=p=>{let b=i.map(p);return m=>{let x=Fi(m)*(b.length-1),M=Math.min(b.length-2,Math.floor(x)),E=x-M,[S,I]=[b[M],b[M+1]],v=b[M-1]??S,_=b[M+2]??I;return S+.5*E*(I-v+E*(2*v-5*S+4*I-_+E*(3*(S-I)+_-v)))}},[l,h,u,d]=[c(p=>p[0]),c(p=>p[1]),c(p=>p[2]),c(p=>p[3]??0)],f=Math.max(1,Math.round((i.length-1)*n*(r[1]-r[0])));return Mr(e,f,s===as,(p,b,m)=>{let x=r[0]+(r[1]-r[0])*b,M=s[0]+(s[1]-s[0])*p,E=1+a*x*x*Math.cos(M*11);m.set(Math.sin(M)*(Math.max(0,h(x))*E+o),l(x),Math.cos(M)*(Math.max(0,u(x))*E+o)+d(x))})}function ei(i,t,e=6,n=5){let s=new Dn(i.map(a=>new U(...a))),r=s.computeFrenetFrames(e),o=new U;return Mr(n,e,!0,(a,c,l)=>{let h=Math.round(c*e),u=-a*Math.PI*2;s.getPoint(c,o),l.copy(o).addScaledVector(r.normals[h],Math.cos(u)*t(c)).addScaledVector(r.binormals[h],Math.sin(u)*t(c))})}var tl=(i,t=.5)=>e=>i*Math.pow(Math.sin(Math.PI*Fi(e,.004,.996)),t);function en(i,t=0,e=0,n=0,s=1,r=1,o=1,a=10){return new ie(i,a,Math.ceil(a*.7)).scale(s,r,o).translate(t,e,n)}function Do(i,t,e=!0){let n=i.attributes.position,s=i.attributes.normal,r=[];for(let a=0;a+t+2<n.count;a++){let[c,l]=[Math.floor(a/(t+1)),a%(t+1)];if(l===t)continue;let h=a+t+1;(c+l)%2?r.push(a,h,h+1,a,h+1,a+1):r.push(a,h,a+1,h,h+1,a+1)}i.setIndex(r);let o=new Float32Array(n.count*3);for(let a=0;a<n.count;a++){let c=(Math.floor(a/(t+1))+a%(t+1))%2,l=c*.011;n.setXYZ(a,n.getX(a)+s.getX(a)*l,n.getY(a)+s.getY(a)*l,n.getZ(a)+s.getZ(a)*l),o.fill(c?1:.4,a*3,a*3+3)}return i.setAttribute("color",new Ge(o,3)),M0(i,t,e),i}function No(i,t,e){let n=new $i;for(let s=0;s<t*2;s++){let r=s/(t*2)*Math.PI*2+Math.PI/2,o=s%2?i*.55:i*(s%4?.8:1);s?n.lineTo(Math.cos(r)*o,Math.sin(r)*o):n.moveTo(Math.cos(r)*o,Math.sin(r)*o)}return new Ms(n,{depth:e,bevelEnabled:!1})}var b0=(i,t)=>{let e=t.rand()<.5,n=t.pick(e?["wimple","braids","braids","coif","mitre"]:["tonsure","tonsure","mitre","coif"]),s=e?"none":t.pick(["none","short","full","full"]),r=new Bt(t.pick(rs)),o=t.pick(os),a=t.mat(r),c=t.mat(r.clone().multiply(new Bt(15246742))),l=t.mat(o),h=t.mat(t.color.clone().multiplyScalar(.8),{side:Se}),u=t.mat(t.color.clone().multiplyScalar(.45)),d=t.mat(16050380,{side:Se}),f=t.mat(15314482,{metalness:.35,roughness:.38,side:Se}),p=t.mat(t.pick([7160614,5519402,8213811])),b=t.mat(2892061),m=t.mat(12831702,{vertexColors:!0,metalness:.3,roughness:.45,side:Se}),x=t.mat(16777215,{roughness:.35}),M=t.mat(1972e3,{roughness:.4}),E=t.mat(t.pick([5078960,6130250,8014373,6969996]),{roughness:.4}),S=t.glow(16764757),I=new Map,v=(q,Y,...ft)=>{let tt=I.get(q)??new Map;I.set(q,tt);let C=tt.get(Y)??[];tt.set(Y,C);for(let w of ft)w.deleteAttribute("uv"),w.index||w.setIndex(Array.from({length:w.attributes.position.count},(L,y)=>y)),C.push(w)},_=(q,Y,ft,tt)=>{let C=new le;return C.position.set(Y,ft,tt),q.add(C),C},{chest:T,hips:F,head:R}=i,B=e?.18:.225,D=e?.232:.27,H=[[.6,.09,.08],[.55,.2,.13],[.47,D+.02,.18],[.33,D,e?.205:.2,.012],[.18,(B+D)/2,.178,.01],[.05,B,.16],[-.06,B+.02,.165],[-.13,.12,.1]];v(T,h,Te(H,{cols:18}));for(let q of[-1,1]){let Y=q<0?[-.95,-.52]:[.52,.95];v(T,d,Te(H,{cols:4,span:Y,slice:[.25,.86],off:.014}));for(let ft of[.52,.93])v(T,f,Te(H,{cols:1,span:q<0?[-ft-.05,-ft]:[ft,ft+.05],slice:[.25,.86],off:.018}))}let z=t.pick([8,10,12]);v(T,f,No(.115,z,.02).rotateX(-.06).translate(0,.235,.2)),v(T,d,en(.045,0,.235,.222,1,1,.4));let K=[[.625,.115,.108],[.59,.19,.145],[.535,.31,.19],[.46,.385,.232],[.4,.4,.25]],ot=q=>{let Y=q.attributes.position;for(let ft=0;ft<Y.count;ft++){let tt=Math.abs(Y.getX(ft))/.4;Y.setY(ft,Y.getY(ft)-Fi((.6-Y.getY(ft))*4)*.035*(1-tt))}return q},W=t.rand()<.5?d:u;v(T,W,ot(Te(K,{cols:18}))),v(T,f,ot(Te(K,{cols:18,slice:[.86,1],off:.006}))),v(T,a,Te([[.72,.088,.088],[.55,.095,.092]],{steps:1})),v(T,m,Do(Te([[.675,.108,.106],[.64,.118,.115],[.6,.15,.135]],{cols:20,steps:2}),20)),v(T,p,ei([[-.13,.6,.1],[-.1,.5,.215],[0,.43,.262],[.1,.5,.215],[.13,.6,.1]],()=>.009,8,4)),v(T,f,new oe(.042,.042,.02,14).rotateX(Math.PI/2).translate(0,.405,.268)),v(T,d,en(.022,0,.405,.28,1,1,.6,8)),v(F,u,Te([[.08,B,.16],[-.02,.235,.175],[-.1,.22,.165],[-.16,.09,.08]],{cols:18}));let pt=[[.105,B+.02,.178],[.07,B+.032,.19],[.025,B+.038,.194]];v(F,p,Te(pt,{cols:20,steps:1})),v(F,f,new Re(.042,.012,4,12).translate(0,.065,.2));let nt=[[.05,B+.02,.18],[-.08,.262,.212],[-.28,.3,.238],[-.5,.345,.268]],st=[i.leftLeg,i.rightLeg].flatMap((q,Y)=>[1,-1].map(ft=>{let tt=Y?-1:1,C=_(F,0,0,ft*.06),w=(et,lt)=>{let[J,Q]=ft>0?[et,lt]:[Math.PI-lt,Math.PI-et];return tt>0?[J,Q]:[-Q,-J]},L=et=>et.translate(0,0,-ft*.06),y=ft>0?.03:0;v(C,h,L(Te(nt,{cols:9,span:w(y,1.5),folds:.035}))),v(C,f,L(Te(nt,{cols:9,span:w(y,1.5),slice:[.92,1],off:.005,folds:.035})),L(Te(nt,{cols:1,span:w(1.43,1.5),off:.005,folds:.035})));let g=ft>0?_(C,0,.03,.12):C,P=et=>ft>0?L(et).translate(0,-.03,-.12):L(et),k=ft>0?w(.2,.68):w(0,.42),V=ft>0?.9:.84;return v(g,d,P(Te(nt,{cols:3,span:k,slice:[0,V],off:.02,folds:.02}))),v(g,f,P(Te(nt,{cols:3,span:k,slice:[V-.13,V-.06],off:.025,folds:.02}))),v(g,f,P(Te(nt,{cols:3,span:k,slice:[V-.025,V],off:.026,folds:.02}))),{pivot:C,strip:g,leg:q,front:ft}})),gt=_(F,B+.05,.03,.03);v(gt,f,ei([[0,.01,0],[.035,-.04,.01],[.055,-.1,0]],()=>.008,6,5)),v(gt,p,new be(.018,.19,.15).translate(.033,-.195,0),new be(.018,.19,.15).translate(.093,-.195,0),new be(.07,.19,.016).translate(.063,-.195,-.07)),v(gt,d,new be(.046,.17,.13).translate(.063,-.195,0)),v(gt,f,No(.05,8,.008).rotateY(Math.PI/2).translate(.1,-.195,0),new be(.085,.03,.012).translate(.063,-.195,.074));let Pt=_(F,-B-.03,.03,.07);for(let q=0;q<=14;q++){let Y=q/14*2-1,ft=q%7===0;v(Pt,ft?f:p,new Di(ft?.03:.023,0).translate(-.045-(1-Y*Y)*.035,-.23*(1-Y*Y),Y*.075))}v(Pt,f,No(.045,8,.012).rotateY(-Math.PI/2).translate(-.075,-.3,0));let It=e?.9:1.04;for(let[q,Y]of[[i.rightArm,-1],[i.leftArm,1]]){let ft=[[.118,0,0],[.1,.075,.075],[.03,.118*It,.118*It],[-.07,.116*It,.116*It],[-.15,.124*It,.124*It]];v(q.top,h,Te(ft,{cols:12})),v(q.top,f,Te(ft,{cols:12,steps:2,slice:[.89,1],off:.005})),v(q.top,m,Do(Te([[-.1,.09*It,.09*It],[-.31,.082*It,.082*It]],{cols:12,steps:5}),12)),v(q.mid,m,Do(Te([[.085,.01,.01],[.06,.06*It,.06*It],[0,.088*It,.088*It],[-.05,.085*It,.085*It],[-.1,.08*It,.08*It]],{cols:12,steps:2}),12));let tt=[[-.085,.1*It,.1*It],[-.17,.08*It,.08*It],[-.255,.062,.062]];v(q.mid,p,Te(tt,{cols:12})),v(q.mid,f,Te(tt,{cols:12,steps:2,slice:[0,.14],off:.005}),Te(tt,{cols:12,steps:2,slice:[.87,1],off:.005})),v(q.end,a,en(.08,Y*.045,0,-.012,.6,1.05,.95),en(.057,Y*.012,0,-.012,1,1,1,8));for(let C=0;C<4;C++){let w=C===3?.022:.026;v(q.end,a,ei([[Y*.06,.06-C*.041,.012],[Y*.042,.06-C*.041,.056],[-Y*.018,.058-C*.041,.062],[-Y*.056,.056-C*.041,.022],[-Y*.046,.055-C*.041,-.012]],tl(w,.3),5,5))}v(q.end,a,ei([[Y*.04,.04,-.05],[Y*.005,.085,-.045],[-Y*.045,.092,-.005],[-Y*.052,.088,.035]],tl(.027,.3),5,5))}for(let q of[i.rightLeg,i.leftLeg]){v(q.top,u,Te([[.1,0,0],[.07,.085,.085],[0,.118,.12],[-.18,.108,.112],[-.37,.088,.09]],{cols:12,steps:1})),v(q.mid,u,en(.092,0,0,0,1,1,1.02,8),Te([[0,.09,.092],[-.12,.084,.088]],{cols:12,steps:1}));let Y=[[-.075,.106,.11],[-.17,.1,.106,-.008],[-.28,.08,.086],[-.36,.084,.09]];v(q.mid,p,Te(Y,{cols:10})),v(q.mid,b,Te([[-.055,.1,.104],[-.07,.118,.123],[-.12,.12,.125],[-.135,.1,.105]],{cols:12,steps:1})),v(q.mid,b,Te([[-.215,.098,.103],[-.255,.09,.096]],{cols:12,steps:1}));let ft=en(1,0,0,0,1,1,1,12),tt=ft.attributes.position;for(let C=0;C<tt.count;C++){let[w,L,y]=[tt.getX(C),tt.getY(C),tt.getZ(C)],g=L>0?.1-Fi(y)*.03:.058;tt.setXYZ(C,w*(.088+y*.012),Math.max(L*g,-.055),y*.158+.055)}ft.computeVertexNormals(),v(q.end,p,ft,en(.086,0,0,0,1,1,1,8)),v(q.end,b,new oe(1,1,.028,16).scale(.1,1,.168).translate(0,-.065,.056))}let j=e?.02:.17,_t=q=>.95*(q<0?1+j*Math.sin(Math.PI*Fi(-q))+q*.08:1),St=(q,Y)=>Y*_i*.96+Math.max(0,Y)*_i*.16*Fi(-q)**2,zt=(q,Y,ft,tt,C)=>C.set(q*_t(Y)*_i*tt,Qt.headY+Y*_i*tt,St(Y,ft)*tt),xt=(q,Y)=>St(Y/_i,Math.sqrt(Math.max(0,1-(Y/_i)**2-(q/_i/_t(Y/_i))**2))),Tt=(q,Y,ft=0)=>[q,Qt.headY+Y,xt(q,Y)+ft],Kt=(q,Y,ft,tt,C,w)=>Mr(Y,ft,!0,(L,y,g)=>{let P=(L*2-1)*Math.PI,k=tt(P)+(C(P)-tt(P))*y,V=1+w(P,y);q==="crown"?zt(Math.sin(k)*Math.sin(P),Math.cos(k),Math.sin(k)*Math.cos(P),V,g):zt(-Math.sin(k)*Math.sin(P),Math.sin(k)*Math.cos(P),Math.cos(k),V,g)});v(R,a,Mr(20,13,!0,(q,Y,ft)=>{let tt=(q*2-1)*Math.PI;zt(Math.sin(Y*Math.PI)*Math.sin(tt),Math.cos(Y*Math.PI),Math.sin(Y*Math.PI)*Math.cos(tt),1,ft)}));let Ot=e?.85:1.15;v(R,a,ei([Tt(0,.035,-.012),Tt(0,-.01,.012),Tt(0,-.052,.03*Ot),Tt(0,-.075,.008)],q=>(.014+.018*Math.sin(Math.PI*Math.min(1,q*.8)))*Ot,6,7),en(.032*Ot,0,Qt.headY-.056,xt(0,-.056)+.022*Ot,1,.85,.9,10));let Gt=-.132;v(R,e?c:M,ei([Tt(-.052,Gt-.008,.002),Tt(-.02,Gt+.003,.004),Tt(.02,Gt+.003,.004),Tt(.055,Gt+.004,.002)],tl(e?.012:.009,.4),8,6)),v(R,c,en(.03,0,Qt.headY+Gt-.026,xt(0,Gt-.026)-.006,1.1,.4,.4,8));let te=n==="coif"||n==="wimple";for(let q of[-1,1]){let[Y,ft]=[q*.093,.01],tt=xt(Y,ft),C=w=>w.rotateY(q*.3).translate(Y,Qt.headY+ft,tt);v(R,x,C(en(.058,0,0,-.002,.95,e?1.12:1,.42))),v(R,E,C(en(.034,-q*.008,-.004,.018,1,1.12,.35))),v(R,M,C(en(.02,-q*.009,-.004,.026,1,1.15,.35,10))),v(R,x,C(en(.009,-q*.009+.01,.012,.034,1,1,.5,6))),v(R,a,C(new ie(.063,10,4,0,Math.PI*2,0,1.12).scale(1,e?1.1:1,.5).rotateZ(q*.22))),v(R,M,ei([Tt(Y-q*.056,ft+.018,.018),Tt(Y-q*.01,ft+.037,.03),Tt(Y+q*.04,ft+.036,.024),Tt(Y+q*(e?.076:.06),ft+(e?.034:.016),.012)],tl(e?.0105:.007,.4),6,4)),v(R,l,ei([Tt(Y-q*.058,ft+.063,.014),Tt(Y,ft+.088,.016),Tt(Y+q*.065,ft+.083,.008)],w=>(e?.011:.018)*(1.05-.75*w)*Math.min(1,w*9+.25),6,5)),te||(v(R,a,en(.062,q*_i*.95,Qt.headY-.015,-.01,.45,1.1,.8,8)),v(R,c,en(.036,q*(_i*.95+.017),Qt.headY-.012,.002,.45,1.1,.8,6)))}if(s!=="none"){let q=s==="full"?1:.35;v(R,l,Mr(20,7,!1,(Y,ft,tt)=>{let C=(Y*2-1)*1.62,w=Math.cos(C)**2,L=1.42+.76*Math.min(1,w*1.5),y=L+(2.75-L)*ft,g=.006+Math.min(1,w*5+.06)*(.024+Math.sin(Math.PI*Math.min(1,ft*1.15+.08))*(.07+.1*q*w))+.012*(Math.round(Y*20)%2?1:-1);zt(Math.sin(y)*Math.sin(C),Math.cos(y),Math.sin(y)*Math.cos(C),1+g,tt);let P=Math.max(0,ft-.25)*q;tt.y-=P*w*(.13+.022*(Math.round(Y*20)%2?1:-1)),tt.z+=P*w*.06}));for(let Y of[-1,1])v(R,l,ei([Tt(Y*.004,-.092,.012),Tt(Y*.045,-.1,.02),Tt(Y*.085,-.128,.014),Tt(Y*.112,-.165,.006)],ft=>.026*(1-ft*.75)*Math.min(1,ft*6+.3),6,6))}let dt=q=>{let Y=Math.cos(q);return Y>0?1.52-.62*Math.pow(Y,.6):1.52+.85*Math.pow(-Y,.6)},bt=14,X=q=>-Math.cos(q*bt),Z=(q,Y)=>(.02+.1*Math.sin(Math.PI*Fi(Y*.85+.1)))*(1+.22*X(q));if(n==="tonsure")v(R,l,Kt("crown",bt*2,6,q=>.66+.04*X(q),q=>Math.max(.98,dt(q))+.07*X(q),(q,Y)=>.012+(.1-.035*Math.cos(q))*Math.sin(Math.PI*Fi(Y*.9+.08))*(1+.28*X(q))));else if(n==="mitre"){v(R,l,Kt("crown",bt*2,6,()=>.7,dt,Z));let q=ft=>.13+.2*Math.abs(Math.cos(ft))**1.4,Y=(ft,tt,C,w)=>Mr(w,tt[1]-tt[0]>.5?6:1,ft===as,(L,y,g)=>{let P=ft[0]+(ft[1]-ft[0])*L,k=tt[1]+(tt[0]-tt[1])*y;g.set(Math.sin(P)*(.268*(1+.06*Math.sin(k*2.4)-.2*k*k)+C),Qt.headY+.115+k*q(P)+.02*Math.cos(P),Math.cos(P)*(.272*(1-.9*Math.pow(k,1.9))+C))});v(R,h,Y(as,[0,1],0,28)),v(R,f,Y(as,[0,.07],.012,28),Y(as,[.27,.32],.01,28),Y(as,[.96,1.02],.008,28)),v(R,d,Y(as,[.06,.28],.007,28),Y([-.22,.22],[.3,.96],.008,2),Y([Math.PI-.22,Math.PI+.22],[.3,.96],.008,2)),v(R,f,No(.05,8,.014).rotateX(-.12).translate(0,Qt.headY+.18,.282))}else if(te){let q=w=>.96+.06*Math.cos(w)-.05*Math.cos(2*w),Y=n==="coif",ft=Kt("face",Y?24:28,Y?12:8,q,()=>Math.PI,(w,L)=>.045+.06*Math.min(1,L*5)),C=Te([[.15,.17,.16,-.01],[.07,.155,.15],[.02,.18,.165],[-.04,.25,.2]],{cols:20,steps:2});if(v(R,Y?m:d,Y?Do(ft,24):ft,Y?Do(C,20):C),v(R,Y?p:f,Kt("face",24,2,w=>q(w)-.02,w=>q(w)+.075,(w,L)=>.05+.04*Math.sin(Math.PI*L)+.01)),Y)v(R,f,Te([[Qt.headY+.17,.243,.245,-.002],[Qt.headY+.125,.268,.27,-.002]],{cols:24,steps:1}));else{let w=[[.585,.04,.05,-.02],[.56,.16,.16,-.02],[.45,.285,.285,-.025],[.28,.325,.31,-.03],[.08,.33,.285,-.04],[-.12,.38,.28,-.05]],L=[1.15,Math.PI*2-1.15];v(R,h,Te(w,{cols:18,span:L,folds:.05})),v(R,f,Te(w,{cols:18,span:L,slice:[.94,1],off:.005,folds:.05}));for(let y of[-1,1])v(R,f,Te(w,{cols:1,steps:2,span:y>0?[1.15,1.22]:[-1.22,-1.15],off:.005,folds:.05}))}}else{v(R,l,Kt("crown",bt*2,8,()=>0,q=>(Math.cos(q)>0?1.62-.68*Math.cos(q)**3:dt(q)+.1)+.04*X(q),(q,Y)=>(.03+.09*Math.sin(Math.PI*Fi(Y*.8+.12)))*(1+.34*X(q)*Math.min(1,Y*3))*(Math.abs(q)<.1?.45:1)));for(let q of[-1,1]){for(let Y of[0,Math.PI]){let ft=Array.from({length:13},(tt,C)=>{let w=C/12,L=Y+w*Math.PI*5;return[q*(.262+.02*Math.sin(w*3))+Math.cos(L)*.026,.22-w*.44,.045+.16*Math.sin(w*1.7)+Math.sin(L)*.02]});v(R,l,ei(ft,tt=>(.043-tt*.012)*Math.min(1,tt*8+.3),15,5))}v(R,f,en(.04,q*.262,-.225,.205,1,.7,1,8)),v(R,l,en(.036,q*.262,-.268,.207,.9,1.4,.9,8))}v(R,f,new Re(.288,.013,4,28).scale(.955,.98,1).rotateX(Math.PI/2-.1).translate(0,Qt.headY+.115,0)),v(R,f,No(.045,8,.014).translate(0,Qt.headY+.145,.278)),v(R,E,en(.018,0,Qt.headY+.145,.294,1,1,.6,8))}let $=_(R,0,Qt.headY+.07,-.3);v($,S,new Re(.34,.013,4,32));for(let q=0;q<12;q++)v($,S,new hi(1).scale(.013,q%2?.022:.042,.008).translate(0,q%2?.393:.413,0).rotateZ(q/12*Math.PI*2));let[at,ct]=[.5,.62],yt=_(T,0,.47,-.285),At=q=>{let Y=q.attributes.position;for(let ft=0;ft<Y.count;ft++)Y.setZ(ft,Y.getZ(ft)-Y.getX(ft)**2*.45);return q.computeVertexNormals(),q},Et=t.page(at,ct);At(Et.geometry),Et.rotation.y=Math.PI,Et.position.set(0,-ct/2-.02,-.012),yt.add(Et);let O=(q,Y,ft,tt,C,w)=>At(new an(q,Y,w,1).translate(ft,tt,0)).rotateY(Math.PI).translate(0,-ct/2-.02,C);v(yt,d,O(at+.05,ct+.05,0,0,-.004,6));for(let q of[-1,1])v(yt,f,O(at+.05,.035,0,q*(ct/2+.008),-.016,6),O(.035,ct+.05,q*(at/2+.008),0,-.016,1));v(yt,f,new oe(.018,.018,at+.1,8).rotateZ(Math.PI/2).translate(0,.005,-.005));for(let q of[-1,1])v(yt,f,en(.034,q*(at/2+.06),.005,-.005,1,1,1,8));for(let q=0;q<9;q++){let Y=(q/8-.5)*at;v(yt,d,new Ze(.024,.07,4).translate(Y,-ct-.07,Y*Y*.45-.004))}for(let q of[-1,1])v(T,p,ei([[q*.2,.475,-.29],[q*.19,.55,-.2],[q*.15,.6,-.1]],()=>.011,4,4));for(let[q,Y]of I)for(let[ft,tt]of Y)t.add(q,yr(tt),ft).castShadow=ft!==S;return({time:q,stride:Y,step:ft,hurt:tt})=>{let C=Math.sin(q*2.1)*.02,w=Math.sin(Y*2)*ft;for(let{pivot:L,strip:y,leg:g,front:P}of st){let k=g.top.rotation.x;L.rotation.x=P>0?Math.min(k,0)-.02+C-tt*.12:Math.max(k,0)+g.mid.rotation.x*.4+ft*.08+C,P>0&&(y.rotation.x=-.02-Math.abs(w)*.07-tt*.1)}gt.rotation.set(w*.25+C,0,.06+Math.abs(w)*.12),Pt.rotation.set(-w*.35-C,0,-.06-Math.abs(w)*.15-tt*.2),yt.rotation.x=.05+ft*.54+w*.06+C+tt*.15,$.rotation.z=q*.35}};var{PI:Zt,sin:me,cos:Ve,abs:vi,sqrt:ru,max:Bi,min:yi}=Math,$e=(i,t,e)=>{let n=yi(1,Bi(0,(e-i)/(t-i)));return n*n*(3-2*n)};function el(i,t){let e=i.length-1;if(t<=i[0][0])return i[0][1];if(t>=i[e][0])return i[e][1];let n=0;for(;i[n+1][0]<t;)n++;let s=l=>{let[h,u]=[i[Bi(0,l-1)],i[yi(e,l+1)]];return(u[1]-h[1])/(u[0]-h[0])},r=i[n+1][0]-i[n][0],o=(t-i[n][0])/r,[a,c]=[o*o,o*o*o];return(2*c-3*a+1)*i[n][1]+(c-2*a+o)*r*s(n)+(3*a-2*c)*i[n+1][1]+(c-a)*r*s(n+1)}function Be(i,t,e,n){let s=e?i:i+1,r=[],o=[],a=[];for(let h=0;h<=t;h++)for(let u=0;u<s;u++)r.push(...n(u/i,h/t)),o.push(u/i,h/t);let c=(h,u)=>vi(r[h*3]-r[u*3])+vi(r[h*3+1]-r[u*3+1])+vi(r[h*3+2]-r[u*3+2])<1e-6;for(let h=0;h<t;h++)for(let u=0;u<i;u++){let[d,f]=[h*s+u,h*s+(u+1)%s];c(d,f)||a.push(d,f,f+s),c(d+s,f+s)||a.push(d,f+s,d+s)}let l=new ye;return l.setAttribute("position",new Yt(r,3)),l.setAttribute("uv",new Yt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function cs(i,t,e=12,n=1,s=()=>0){let[r,o]=[i[0][0],i[i.length-1][0]];return Be(e,t,!0,(a,c)=>{let l=r+(o-r)*c,h=el(i,l);return[h*me(a*2*Zt),l,h*Ve(a*2*Zt)*n+s(l)]})}function ln(i,t,e=8,n=6){let s=new Dn(i.map(c=>new U(...c))),r=new Ki(s,e,1,n),o=r.attributes.position,a=new U;for(let c=0;c<=e;c++){let l=s.getPointAt(c/e);for(let h=0;h<=n;h++){let u=c*(n+1)+h;a.fromBufferAttribute(o,u).sub(l).multiplyScalar(t(c/e)).add(l),o.setXYZ(u,a.x,a.y,a.z)}}return r.computeVertexNormals(),r}var ve=(i,t=1,e=1,n=1,s=9)=>new ie(i,s,Math.round(s*.6)).scale(t,e,n),ou=class{constructor(){this.groups=new Map}put(t,e,n,s=0,r=0,o=0){let a=this.groups.get(t);a||this.groups.set(t,a=new Map);let c=a.get(e)??[];a.set(e,c);let l=n.index?n.toNonIndexed():n;c.push(l.translate(s,r,o))}finish(t){for(let[e,n]of this.groups)for(let[s,r]of n)t(e,yr(r),s)}},E0=[[-.1,.235],[0,.222],[.08,.23],[.2,.275],[.32,.315],[.42,.312],[.5,.255],[.56,.165],[.6,.13]];function Oi(i,t,e=0){let n=el(E0,t)+e,s=Bi(0,Ve(i)),r=.035*Math.exp(-((i/.3)**2))*$e(.02,.25,t)*(1-$e(.42,.55,t));return[n*me(i),t,n*Ve(i)*.8+r+s*.012*$e(.1,.3,t)]}function Uo(i,t,e,n=7){let s=new Li(i.map(([r,o])=>new Rt(r,o)));return Be(n,2,!1,(r,o)=>{let a=s.getPoint(r),c=s.getTangent(r),l=(o-.5)*t,h=a.y+c.x*l,u=el(E0,h)+e,d=Math.asin(Bi(-1,yi(1,(a.x-c.y*l)/u)));return Oi(d,h,e-vi(o-.5)*.008)})}function En(i,t,e,n=0){let[s,r,o]=[Ve(e)*me(t),me(e),Ve(e)*Ve(t)],a=Bi(0,-r);return[s*(.245*(1-i.jaw*a*a)+n),r*(.262+n),o*((o>0?.245+.03*a:.25*(1-.35*a))+n)]}function br(i,t,e){let n=e/.262,s=Bi(0,-n),r=t/(.245*(1-i.jaw*s*s));return ru(Bi(0,1-r*r-n*n))*(.245+.03*s)}function su(i,t,e,n=()=>0,s=30,r=7){return Be(s,r,!0,(o,a)=>{let c=(o*2-1)*Zt,l=e(c);return En(i,c,l+(Zt/2-l)*a,t+n(c,a))})}function S0(i,t,e,n){let s=[];for(let r=0;r<32;r++){let o=r/32*2*Zt-Zt;s.push(new U(...En(i,o,e(o),t)))}return new Ki(new Dn(s,!0),36,n,4,!0)}var T0=(i,t)=>{let e=new ou,n=e.put.bind(e),s=[-1,1],r=new Bt(16777215),o=new Bt(1314844),a=t.rand()<.45,c=new Bt(t.pick(rs)),l=t.pick(os),h=t.pick(["crest","plume","nasal","bare","bare"]),u=a?t.pick(["braid","topknot","short"]):t.pick(["short","topknot","bald"]),d=a?"none":u==="bald"&&h==="bare"?"full":t.pick(["full","moustache","none","full"]),f=t.pick(["tabard","tabard","sash"]),p=t.pick(["cross","chevron","pale"]),b={side:Se},m=t.mat(c,{roughness:.7}),x=t.mat(c.clone().lerp(new Bt(11023404),.3)),M=t.mat(l,{roughness:.9}),E=t.mat(t.pick([13226716,11845321,13882060]),{metalness:.4,roughness:.38,...b}),S=t.mat(7305093,{metalness:.4,roughness:.6,flatShading:!0,...b}),I=t.mat(t.pick([14725194,14262336,13208146]),{metalness:.4,roughness:.4}),v=t.mat(t.color.clone().offsetHSL(0,.12,-.07),b),_=t.mat(t.color.clone().lerp(o,.42)),T=t.mat(t.color.clone().lerp(r,.72),b),F=t.mat(t.pick([7029545,5519402,8015660])),R=t.mat(2892324),B=t.mat(16777215,{roughness:.35}),D=t.mat(1905696,{roughness:.35}),H=t.mat(t.pick([4882352,5999178,8014632,5061168]),{roughness:.35}),{chest:z,hips:K}=i;n(z,E,Be(26,8,!0,(X,Z)=>Oi(X*2*Zt,.14+Z*.44)));for(let X=0;X<3;X++){let Z=-.1+X*.08;n(z,E,Be(22,1,!0,($,at)=>Oi($*2*Zt,Z+at*.11,.022-at*.02)))}if(n(z,I,new Re(.142,.022,5,18).rotateX(Zt/2).scale(1,1,.9),0,.575,0),n(z,S,cs([[.52,.15],[.6,.135],[.66,.115]],3,16,.92)),f==="tabard"){let X=$=>.95-.35*$e(.3,.52,$),Z=$=>.022+.014*(1-$e(.1,.24,$));for(let $ of[0,Zt])if(n(z,v,Be($?6:10,$?4:8,!1,(at,ct)=>{let yt=.02+ct*.525;return Oi($+(at*2-1)*X(yt),yt,Z(yt))})),!$)for(let at of s)n(z,T,Be(1,8,!1,(ct,yt)=>{let At=.02+yt*.525;return Oi(at*X(At)+(ct-.5)*.13,At,Z(At)+.006)}));if(p==="cross")n(z,T,Uo([[0,.12],[0,.27],[0,.44]],.065,.036,10)),n(z,T,Uo([[-.12,.33],[0,.33],[.12,.33]],.065,.037,8));else if(p==="chevron")for(let $ of[.17,.28])for(let at of s)n(z,T,Uo([[at*.16,$],[0,$+.12]],.055,.037,6));else n(z,T,Be(2,8,!1,($,at)=>{let ct=.02+at*.525;return Oi(($*2-1)*.2*X(ct),ct,Z(ct)+.007)}))}else n(z,T,Uo([[.22,.5],[.08,.33],[-.2,.09]],.2,.018,12)),n(z,v,Uo([[.22,.5],[.08,.33],[-.2,.09]],.16,.026,12)),n(z,I,ve(.045,1,1,.5),...Oi(.62,.47,.03));n(z,F,Be(22,2,!0,(X,Z)=>Oi(X*2*Zt,-.045+Z*.085,.03+.012*me(Z*Zt))));let ot=Oi(0,0,.045)[2];n(z,I,new Re(.05,.014,6,4).rotateZ(Zt/4).scale(1.15,1,1),0,0,ot),n(z,I,ve(.02,1,1,1,6),0,0,ot),n(z,F,ve(.07,.9,1,.65),.2,-.07,.17),n(z,I,ve(.016,1,1,1,6),.215,-.06,.218);let W=[0,Zt].map(X=>{let Z=new le;Z.position.y=.05,K.add(Z);let $=(Et,O,q,Y)=>(ft,tt)=>{let C=X+(ft*2-1)*Et,w=O*(1-tt),L=.215+q+.34*-w*(1-.35*-w)+Y*me(ft*Zt*7)*-w;return[L*me(C),w,L*Ve(C)*.86]};n(Z,S,Be(12,2,!1,$(1.75,-.27,0,.03)));let at=X?-.36:-.42,ct=$(.72,at,.022,.05),yt=Et=>1-.16*vi(Et*2-1);n(Z,v,Be(12,5,!1,(Et,O)=>ct(Et,1-(1-O)*yt(Et))));let At=$(.72,at,.03,.05);return n(Z,T,Be(12,1,!1,(Et,O)=>At(Et,1-(1-O*.09-.03)*yt(Et)))),Z});for(let X of s)n(K,E,Be(6,3,!1,(Z,$)=>{let at=X*Zt/2+(Z*2-1)*(.42+.12*$),ct=.04-.24*(1-$)*(1-.25*(Z*2-1)**2),yt=.25+(1-$)*.075;return[yt*me(at),ct,yt*Ve(at)*.95]}));n(K,_,ve(.2,1.1,.72,.9,10),0,-.02);let pt=(X,Z)=>{let{top:$,mid:at,end:ct}=X;n($,_,ve(.1),0,0),n($,_,cs([[-.33,.066],[-.29,.078],[-.25,.074],[-.21,.088],[-.17,.082],[-.1,.096],[0,.095]],10,10));let yt=Z*.28;for(let[At,Et,O]of[[.15,-.6,0],[.163,-.33,.35],[.176,-.02,Zt/2]]){let q=Be(13,Et===-.02?5:2,!0,(Y,ft)=>{let tt=Et+(O-Et)*ft,C=1+.07*(1-$e(0,.35,ft));return[At*C*Ve(tt)*me(Y*2*Zt),At*.92*me(tt),At*C*Ve(tt)*Ve(Y*2*Zt)]});n($,E,q.rotateZ(yt),Z*.025,.005,0)}n($,I,new Re(.189,.012,4,18).rotateX(Zt/2).rotateZ(yt),Z*.025,.002,0),n($,I,ve(.026,1,.7,1,6).rotateZ(yt),Z*-.02,.163,0),n(at,E,ve(.086,1,1,1)),n(at,E,ve(.06,.45,1,1,8),Z*.075,0,0),n(at,_,cs([[-.27,.05],[-.15,.068],[-.05,.074],[0,.07]],4,9)),n(at,E,cs([[-.265,.054],[-.22,.06],[-.15,.08],[-.085,.104]],4,12)),n(at,I,new Re(.103,.01,4,14).rotateX(Zt/2),0,-.087),n(ct,F,ve(.075,.72,1,1.05),Z*.042,0,-.022),n(ct,F,ve(.06,1,1,1,7),0,-.01,-.03),n(ct,E,ve(.08,.6,.85,.92),Z*.062,.005,-.022);for(let At=0;At<4;At++){let Et=.057-At*.038,O=.066-(At===3?.006:0);n(ct,F,ln([[Z*.062,Et,.025],[Z*.035,Et,O],[Z*-.015,Et,O+.004],[Z*-.055,Et,.036],[Z*-.055,Et,.002]],q=>.023-.004*q*q,5,5)),n(ct,E,ve(.021,1,.9,1,5),Z*.058,Et,.038)}n(ct,F,ln([[Z*.02,.045,-.06],[Z*-.03,.068,-.05],[Z*-.062,.07,-.005],[Z*-.05,.066,.045]],At=>.027-.006*At,4,5)),n(ct,F,ve(.022,1,1,1,6),Z*-.05,.066,.045)};pt(i.rightArm,-1),pt(i.leftArm,1);let nt=(X,Z)=>{let{top:$,mid:at,end:ct}=X;n($,_,cs([[-.4,.078],[-.3,.09],[-.12,.115],[.02,.112],[.08,.06]],5,10)),n($,E,Be(8,2,!1,(Et,O)=>{let q=(Et*2-1)*1.5,Y=-.34+O*.22,ft=.1+.032*O;return[ft*me(q),Y,ft*Ve(q)]})),n(at,_,ve(.084)),n(at,E,ve(.088,1,1.05,.85),0,.005,.03),n(at,I,ve(.03,1,1.5,.5,6),0,.008,.103),n(at,E,ve(.055,.35,1,1,8),Z*.088,0,.012),n(at,E,Be(12,5,!0,(Et,O)=>{let q=Et*2*Zt,Y=-.33+O*.29,ft=el([[-.33,.082],[-.28,.072],[-.15,.088],[-.04,.09]],Y),tt=.022*$e(.2,1,-Ve(q))*$e(0,.5,O)*(1-$e(.7,1,O));return[ft*me(q),Y,(ft+tt)*Ve(q)+.016*Math.exp(-((me(q)/.3)**2))*Bi(0,Ve(q))]})),n(at,I,new Re(.086,.011,4,14).rotateX(Zt/2),0,-.325);let yt=Et=>Et.rotateY(Z*.14);n(ct,F,ve(.08,.98,1,1),0,.005,-.005),n(ct,F,yt(((Et,O,q,Y)=>Be(14,Y,!0,(ft,tt)=>{let C=ft*2*Zt,w=Ve(C),L=O+(q-O)*tt,y=ru(Bi(0,1-tt**2.6));return[(.074+.018*$e(-.2,.7,w)+Et)*me(C)*y,L-(w>0?w*tt*.02:0),.052+(.148+Et)*w*y]}))(0,-.058,.035,4))),n(ct,R,yt(Be(14,3,!0,(Et,O)=>{let q=Et*2*Zt,Y=Ve(q),ft=O===1?0:1;return[(.084+.018*$e(-.2,.7,Y))*me(q)*(O===0?0:ft),O<.5?-.08:-.05,.052+.158*Y*(O===0?0:ft)]}))),n(ct,E,yt(ve(.088,1,.72,.95)),Z*.018,-.03,.128)};nt(i.rightLeg,-1),nt(i.leftLeg,1);let st=new le;st.position.y=Qt.headY,i.head.add(st);let gt={jaw:a?.4:.2};n(i.head,m,cs([[-.09,.115],[0,.1],[.12,.105]],4,14)),n(st,m,Be(22,13,!0,(X,Z)=>En(gt,X*2*Zt,(Z-.5)*Zt))),!a&&d!=="full"&&n(st,m,ve(.06,1.25,.75,.8),0,-.195,br(gt,0,-.195)-.025);let[Pt,It]=[.094,.012];for(let X of s){let Z=br(gt,Pt,It),$=X*.3,at=(Et,O,q=0,Y=0,ft=0)=>n(st,O,Et.translate(q,Y,ft).rotateY($),X*Pt,It,Z-.012);at(ve(.06,1,1.12,.6,12),B),at(ve(.036,1,1.1,.4,9),H,X*-.012,-.004,.027),at(ve(.022,1,1.1,.4,8),D,X*-.012,-.004,.036),at(ve(.009,1,1,.5,6),B,X*-.012+.012,.012,.043);let ct=new ie(.065,12,4,0,2*Zt,0,Zt*.36).scale(1,1.12,.66).rotateZ(X*.3);at(ct,m),a&&at(ln([[X*-.05,.022,.03],[0,.046,.043],[X*.06,.036,.016],[X*.08,.052,0]],Et=>.006+.003*Et,6,4),D);let yt=(Et,O)=>[X*Et,O,br(gt,Et,O)+.014],At=a?.012:.02;n(st,M,ln([yt(.032,.068),yt(.09,.1),yt(.16,.098)],Et=>At*(1-.55*Et*Et),5,5))}let j=br(gt,0,-.05),_t=a?.85:1.1;n(st,m,ln([[0,.035,j-.012],[0,-.01,j+.012],[0,-.05,j+.03]],X=>.018+.012*X,5,8)),n(st,m,ve(.034,_t,.9,1),0,-.053,j+.028);for(let X of s)n(st,m,ve(.02,1,.85,1,8),X*.028*_t,-.061,j+.012);let St=(X,Z)=>[X,Z,br(gt,X,Z)+.003],zt=(t.rand()-.5)*.02;if(a&&n(st,x,ln([St(-.045,-.136),St(0,-.143),St(.045,-.136)],X=>.004+.012*me(X*Zt),8,6)),n(st,D,ln([St(-.062,-.136-zt),St(0,-.126),St(.062,-.136+zt)],X=>.004+.005*me(X*Zt),9,6)),h==="nasal"||h==="bare")for(let X of s)n(st,m,ve(.058,.5,1,.75).rotateY(X*-.35),X*.248,-.012,-.005),n(st,x,ve(.034,.4,1,.7,8).rotateY(X*-.35),X*.268,-.01,.008);if(d==="full"){let X=t.rand()*.05;n(st,M,Be(26,5,!1,(Z,$)=>{let at=(Z*2-1)*1.45,ct=vi(at),At=-.72+.72*$e(.3,1.25,ct)-(1-$)*(.75-.2*$e(.6,1.4,ct)),Et=me(yi(1,(1-$)*1.6)*Zt/2),O=.008*me(Z*Zt*13),[q,Y,ft]=En(gt,at,At,(.034+O)*Et),tt=(1-$)*(1-$e(.2,1.1,ct));return[q,Y-tt*(.03+X),ft+tt*.045]}))}if(d!=="none")for(let X of s)n(st,M,ln([St(0,-.093),St(X*.05,-.1),St(X*.085,-.135),St(X*.1,-.17)].map(([Z,$,at])=>[Z,$,at+.012]),Z=>.022*(1-.7*Z),8,6));let xt=null;if(h==="crest"||h==="plume"){let X=Z=>{let $=vi(Z);return .42-1.05*$e(.8,1.2,$)+.12*$e(1.7,2.5,$)};n(st,E,su(gt,.026,X,()=>0,32,7)),n(st,I,S0(gt,.03,X,.014));for(let Z of s)n(st,I,ve(.03,.5,1,1,10),Z*.27,.02,-.01);if(xt=new le,st.add(xt),h==="crest"){let Z=[];for(let $=0;$<=8;$++){let at=-.75+$*.36;Z.push([0,.325*Ve(at),-.315*me(at)])}n(xt,v,ln(Z,$=>(.035+.075*me(yi(1,$*1.25+.1)*Zt*.62))*(1+.07*me($*60)),26,8).scale(.5,1,1)),n(st,I,ln(Z.map(([,$,at])=>[0,$*.9,at*.9]),()=>.022,12,5))}else{xt.position.set(0,.28,-.03),n(xt,I,cs([[-.02,.05],[.02,.03],[.06,.036]],4,10));for(let[Z,$,at]of[[0,.24,.36],[-.06,.18,.31],[.06,.18,.31]])n(xt,Z?v:T,ln([[0,.04,0],[Z*.6,$*.8,-.03],[Z,$,-at*.45],[Z*1.4,$*.45,-at*.9],[Z*1.5,-.08,-at]],ct=>.018+.05*me(yi(1,ct*1.1)*Zt)**.8,9,6))}}else if(h==="nasal"){let X=()=>.36;n(st,E,Be(26,7,!0,(Z,$)=>{let at=(Z*2-1)*Zt,[ct,yt,At]=En(gt,at,.36+(Zt/2-.36)*$,.028);return[ct,yt+.1*$**3,At]})),n(st,I,S0(gt,.032,X,.02));for(let Z of[0,Zt/2,Zt,-Zt/2]){let $=[];for(let at=0;at<=5;at++){let[ct,yt,At]=En(gt,Z,.36+(Zt/2-.36)*(at/5),.03);$.push([ct,yt+.1*(at/5)**3,At])}n(st,I,ln($,()=>.012,5,4))}n(st,E,ln([[0,.11,br(gt,0,.1)+.036],[0,.03,j+.042],[0,-.055,j+.066]],Z=>.021+.012*Z,6,8)),xt=new le,xt.position.set(0,.375,0),st.add(xt),n(xt,I,cs([[-.02,.04],[.03,.022],[.05,.03]],3,10));for(let Z of[-.035,0,.035])n(xt,v,ln([[0,.03,0],[Z*.7,.13,-.05],[Z*1.6,.08,-.19],[Z*2,-.08,-.29],[Z*1.4,-.22,-.31]],$=>.02+.034*me(yi(1,$*1.05)*Zt)**.8,10,6));u==="bald"?n(st,S,Be(14,3,!1,(Z,$)=>{let at=Zt+(Z*2-1)*1.55,ct=.262-.012*me($*Zt)+.006*me(Z*Zt*7)*(1-$);return[ct*me(at),.095-.3*(1-$),ct*Ve(at)]})):n(st,M,su(gt,.012,Z=>.5-1.05*$e(1.3,1.9,vi(Z)),Z=>.006*me(Z*13)))}else if(u!=="bald"){let X=u!=="short"?.06:a?.42:0,Z=at=>{let ct=vi(at);return .62-.52*$e(.55,1.15,ct)-(.65+X)*$e(a?1.4:1.55,a?1.75:2.1,ct)},$=u==="short"?.012:.008;if(n(st,M,su(gt,.032,Z,(at,ct)=>$*me(at*11+ct*5)*(1-ct)-.024*(1-$e(0,.18,ct)),38,6)),u==="short"&&!a){let at=t.rand()<.5?-1:1;for(let ct=0;ct<7;ct++){let yt=at*(.85-ct*.27),At=ct%2;n(st,M,ln([En(gt,yt,.62+At*.22,.005),En(gt,yt-at*.2,.86+At*.2,.06),En(gt,yt-at*.6,1.02+At*.16,.085),En(gt,yt-at*1.05,1+At*.14,.115)],Et=>.062*ru(1-Et)*(.65+.35*me(yi(1,Et*2)*Zt/2))+.002,6,6))}}else{for(let at of s)n(st,M,ln([En(gt,at*.08,.85,.02),En(gt,at*.6,.62,.028),En(gt,at*1.2,.3,.03),En(gt,at*1.8,.02,.025)],ct=>.018+.026*me(ct*Zt),10,7));if(u==="topknot")n(st,v,new Re(.045,.018,6,14).rotateX(Zt/2-.5),0,.275,-.1),n(st,M,ve(.085,1,.85,1),0,.335,-.135);else if(u==="braid"){for(let at=0;at<7;at++){let ct=at/6,yt=.215-.03*ct,At=.05-.014*ct;n(st,M,ve(At,1.05,.85,1,8).rotateZ(at%2?.5:-.5),yt,-.1-ct*.33,-.06+.31*me(yi(1,ct*1.4)*Zt/2))}n(st,v,ve(.034,1,.7,1,8),.185,-.465,.25),n(st,M,ve(.032,.9,1.5,.9,8),.185,-.51,.25)}}n(st,v,Be(30,1,!0,(at,ct)=>En(gt,at*2*Zt,.5+(ct-.5)*.16-.12*(1-Ve(at*2*Zt)),.043)))}let Tt=new le;Tt.position.set(0,.5,-.262),z.add(Tt);let[Kt,Ot]=[.56,.7],Gt=t.page(Kt,Ot),te=(X,Z)=>{for(let $=0;$<X.count;$++){let[at,ct]=[X.getX($),(Ot/2-X.getY($))/Ot],yt=at/(Kt/2);X.setX($,at*(.93+.17*ct)),X.setZ($,.035*me(yi(1,ct*3)*Zt/2)-.05*yt*yt*(1-.6*ct)+.014*ct*Ve(yt*Zt*2)-Z)}};te(Gt.geometry.attributes.position,0),Gt.geometry.computeVertexNormals(),Gt.position.y=-Ot/2,Gt.rotation.y=Zt,Tt.add(Gt);let dt=new an(Kt,Ot,6,8);te(dt.attributes.position,.012),dt.index?.array.reverse(),dt.computeVertexNormals(),n(Tt,_,dt.rotateY(Zt),0,-Ot/2),n(Tt,v,ln([[-.28,0,.07],[-.15,.015,-.005],[0,.02,-.02],[.15,.015,-.005],[.28,0,.07]],()=>.035,9,6));for(let X of s)n(Tt,I,ve(.045,1,1,.6,10),X*.23,.01,-.005);e.finish((X,Z,$)=>t.add(X,Z,$));let bt=t.rand()*6;return({time:X,stride:Z,step:$,hurt:at})=>{let ct=$*vi(me(Z)),yt=me(X*2.1+bt)*.03;W[0].rotation.x=-ct*.85-yt*.6-at*.15,W[1].rotation.x=ct*.55,Tt.rotation.x=.1+yt+$*.42+me(Z*2+1)*$*.06+at*.25,xt&&(xt.rotation.x=-yt-$*.1+me(Z*2)*$*.07-at*.2)}};var lu=class{constructor(t){this.kit=t;this.pieces=[];this.paint=new Bt}add(t,e,n,s={},r="matte"){let o=this.pieces.find(I=>I.parent===t&&I.finish===r);o||(o={parent:t,finish:r,position:[],normal:[],color:[],index:[]},this.pieces.push(o));let{p:a=[0,0,0],r:c=[0,0,0],s:l=1,frame:h}=s,u=typeof l=="number"?new U(l,l,l):new U(...l),d=new pe().compose(new U(...a),new gn().setFromEuler(new xn(...c)),u);h&&d.premultiply(h),e.applyMatrix4(d);let f=o.position.length/3,{position:p,normal:b}=e.attributes;this.paint.set(n);for(let I=0;I<p.count;I++)o.position.push(p.getX(I),p.getY(I),p.getZ(I)),o.normal.push(b.getX(I),b.getY(I),b.getZ(I)),o.color.push(this.paint.r,this.paint.g,this.paint.b);let m=e.index?e.index.count:p.count,x=d.determinant()<0,[M,E,S]=[new U,new U,new U];for(let I=0;I<m;I+=3){let[v,_,T]=[0,1,2].map(F=>e.index?e.index.getX(I+F):I+F);M.fromBufferAttribute(p,v),E.fromBufferAttribute(p,_).sub(M),S.fromBufferAttribute(p,T).sub(M),!(E.cross(S).lengthSq()<1e-14)&&o.index.push(f+v,f+(x?T:_),f+(x?_:T))}e.dispose()}finish(){let t=this.kit.mat(16777215,{vertexColors:!0}),e=this.kit.mat(16777215,{vertexColors:!0,side:Se,roughness:.9}),n=this.kit.mat(16777215,{vertexColors:!0,metalness:.55,roughness:.32}),s={matte:t,cloth:e,metal:n};for(let{parent:r,finish:o,position:a,normal:c,color:l,index:h}of this.pieces){let u=new ye;u.setAttribute("position",new Yt(a,3)),u.setAttribute("normal",new Yt(c,3)),u.setAttribute("color",new Yt(l,3)),u.setIndex(h),this.kit.add(r,u,s[o])}return s}},nn=Math.PI*2,We=(i=10,t=6)=>new ie(1,i,t);function hn(i,t,e,n){let s=e?i:i+1,r=[],o=[],a=new U;for(let l=0;l<=t;l++)for(let h=0;h<s;h++)n(h/i,l/t,a),r.push(a.x,a.y,a.z);for(let l=0;l<t;l++)for(let h=0;h<i;h++){let[u,d]=[l*s+h,l*s+(h+1)%s];o.push(u,d,u+s,d,d+s,u+s)}let c=new ye;return c.setAttribute("position",new Yt(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function An(i,t=14){let e=i.length-1;return hn(t,e+2,!0,(n,s,r)=>{let o=Math.round(s*(e+2)),[a,c,l,h=0,u=0]=i[Math.min(e,Math.max(0,o-1))],d=o===0||o===e+2?0:1;r.set(u+Math.sin(n*nn)*c*d,a,h+Math.cos(n*nn)*l*d)})}function Sr(i,t=16){return hn(t,i.length-1,!0,(e,n,s)=>{let[r,o,a,c=0,l=0]=i[Math.round(n*(i.length-1))];s.set(l+Math.sin(e*nn)*o,r,c+Math.cos(e*nn)*a)})}function ze(i,t,e=5,n=4,s=!1){let r=new Dn(i.map(h=>new U(...h)),s),o=new Ki(r,e,1,n,s),a=o.attributes.position,[c,l]=[new U,new U];for(let h=0;h<a.count;h++){let u=Math.floor(h/(n+1))/e,d=u*(t.length-1),f=Math.min(t.length-2,Math.floor(d)),p=t.length===1?t[0]:ti.lerp(t[f],t[f+1],d-f);r.getPointAt(s?u%1:u,c),l.fromBufferAttribute(a,h).sub(c).multiplyScalar(p).add(c),a.setXYZ(h,l.x,l.y,l.z)}return o}function nl(){let i=We(8,6),t=i.attributes.position,e=n=>Math.sign(n)*Math.abs(n)**.5;for(let n=0;n<t.count;n++){let[s,r,o]=[e(t.getX(n)),e(t.getY(n)),e(t.getZ(n))],a=1/Math.max(1,Math.hypot(s,r,o)/1.32);t.setXYZ(n,s*a,r*a,o*a)}return i.computeVertexNormals(),i}var on=(i,t,e)=>new Bt(i).lerp(new Bt(t),e),V1=8014892,Un=4401951,Er=11039037,il=4932688,au=14015974,Ns=14725194,Fo=1906726,w0=15852477,ce=.28,Us=[.245,.275,.25],R0=.5,C0=.92;function cu(i,t,e){let n=i*1.25,s=Math.sin(i*11)*.02*t*Math.abs(i);e.set(Math.sin(n)/Math.sin(1.25)*(.3+t*.13),R0-t*C0,-(.2+t*.1+s)*(.25+.75*Math.cos(n)))}var A0=i=>{let t=i.attributes.position;return{position:t,rest:Float32Array.from(t.array)}};function W1({position:i,rest:t},e,n){for(let s=0;s<i.count;s++){let[r,o,a]=[t[s*3],t[s*3+1],t[s*3+2]],c=Math.max(0,(R0-o)/C0),l=Math.sin(e*5+r*7-c*4)*.022*c;i.setXYZ(s,r,o+c*c*n*.45,a-c*Math.sqrt(c)*n+l)}i.needsUpdate=!0}var I0=(i,t)=>{let{chest:e,head:n,hips:s}=i,r=new lu(t),o=t.rand()<.5,a=new Bt(t.pick(rs)),c=new Bt(t.pick(os)),l=t.pick(["hood","hood","hood","hair","bandana"]),h=t.rand()<.3,u=t.pick(["none","none","patch","scar"]),d=!o&&!h?t.pick(["none","goatee","stubble"]):"none",f=t.pick([4165466,3830968,8014370,12618282]),p=t.rand()<.4,b=new Bt(t.pick([V1,6177846,7035452])),m=on(t.color,1314594,.06),x=on(m,1314594,.42),M=on(m,16777215,.28),E=on(a,10500656,.22),S=o?.165:.19,I=o?[[-.07,.205,.15],[.03,S,.128],[.12,.178,.135],[.22,.208,.158,.008],[.31,.226,.178,.016],[.4,.228,.16,.004],[.48,.2,.13],[.55,.12,.1]]:[[-.07,.205,.152],[.03,S,.14],[.12,.205,.15],[.22,.235,.165],[.33,.255,.175],[.42,.25,.165],[.49,.21,.14],[.56,.12,.1]];r.add(e,An(I,18),b);let v=C=>{let w=0;for(;w<I.length-2&&I[w+1][0]<C;)w++;let[L,y]=[I[w],I[w+1]],g=ti.clamp((C-L[0])/(y[0]-L[0]),0,1);return[L[1]+(y[1]-L[1])*g,L[2]+(y[2]-L[2])*g,(L[3]??0)+((y[3]??0)-(L[3]??0))*g]},_=(C,w,L)=>{let[y,g,P]=v(w);return[Math.sin(C)*(y+L),w,P+Math.cos(C)*(g+L)]};r.add(e,hn(4,6,!1,(C,w,L)=>{let y=.02+w*.42;L.set(..._((C-.5)*(.18+w*.36),y,.006))}),on(w0,16777215,.2));for(let C of[-1,1])r.add(e,ze([.02,.16,.3,.44].map(w=>_(C*(.09+(w-.02)/.42*.18),w,.008)),[.011,.011],6,5),Un);for(let C=0;C<5;C++){let w=.05+C*.07,L=.1+C*.033;for(let y of[-1,1])r.add(e,ze([_(-y*L,w,.014),_(0,w+.03,.02),_(y*L,w+.06,.014)],[.008,.008],2,3),Un)}let T=(C,w,L)=>_(C,.22+w*Math.sin(C)*.23,L),F=(C,w,L)=>{r.add(e,hn(22,3,!0,(y,g,P)=>{let k=Math.round(g*3),[V,et,lt]=T(y*nn,C,k===0||k===3?.004:.022);P.set(V,et+(k<2?-w:w),lt)}),L)};F(1,.032,Er),p&&F(-1,.02,Un);let R=[5887610,15226959,5941744];[-.95,-.62,-.3,.42,.78].forEach((C,w)=>{let[L,y,g]=T(C,1,.035),P=new pe().makeRotationFromEuler(new xn(0,C,0)).setPosition(L,y,g);w<3?(r.add(e,new Hn(.021,.045,2,7),R[w],{frame:P},"metal"),r.add(e,new oe(.013,.015,.03,5),14267004,{p:[0,.05,0],frame:P})):(r.add(e,new Ze(.022,.11,4),au,{p:[0,-.06,0],r:[Math.PI,0,0],s:[1,1,.4],frame:P},"metal"),r.add(e,new Hn(.012,.045,1,5),Un,{p:[0,.03,0],frame:P}),r.add(e,We(5,3),Ns,{p:[0,.066,0],s:.015,frame:P},"metal"))}),r.add(e,An([[.46,.1,.09],[.56,.082,.08],[.72,.078,.078]],12),a);let B=[[.41,.468,.272],[.49,.458,.262],[.572,.405,.24],[.62,.285,.2],[.645,.18,.16],[.68,.135,.14,.005],[.7,.15,.155,.01]];r.add(e,hn(30,B.length-1,!0,(C,w,L)=>{let y=Math.round(w*(B.length-1)),[g,P,k,V=0]=B[y],et=C*nn,lt=Math.max(0,1-y/4),J=1+Math.cos(et*9)*.028*lt,Q=y===0?(Math.round(C*30)%3===0?-.055:.012)-Math.abs(Math.cos(et))*.02:0;L.set(Math.sin(et)*P*J,g+Q,V+Math.cos(et)*k*J)}),m,{},"cloth"),r.add(e,new oe(.036,.042,.02,10),Ns,{p:[0,.545,.25],r:[1.05,0,0]},"metal"),r.add(e,We(8,6),M,{p:[0,.55,.262],s:[.022,.022,.014]},"metal"),r.add(s,An([[-.13,.12,.1],[-.08,.215,.14],[.02,.215,.155],[.08,.19,.14]],16),il),r.add(s,hn(24,3,!0,(C,w,L)=>{let y=3-Math.round(w*3),g=C*nn,P=y===3&&Math.round(C*24)%6===0?.05:0,k=[.19,.225,.262,.285][y];L.set(Math.sin(g)*k,[.06,0,-.07,-.15][y]+P,Math.cos(g)*(k-.055))}),on(b,0,.12),{},"cloth"),r.add(s,Sr([[.01,S+.035,.168],[.035,S+.055,.186],[.06,S+.045,.176],[.085,S+.055,.186],[.115,S+.02,.158]],18),m,{},"cloth");let D={r:[0,0,.09]};r.add(s,Sr([[-.06,.24,.187],[-.055,.257,.204],[-.015,.247,.194],[-.01,.225,.172]],18),Un,D,"cloth"),r.add(s,new Re(.036,.009,5,4),Ns,{p:[0,-.035,.203],r:[0,0,Math.PI/4]},"metal");let H=(C,w,L,y)=>{let g=new pe().makeRotationY(C).setPosition(Math.sin(C)*.27,w,Math.cos(C)*.215);r.add(s,nl(),y,{s:[.048*L,.05*L,.03*L],frame:g}),r.add(s,nl(),Un,{p:[0,.028*L,.006],s:[.052*L,.026*L,.032*L],frame:g}),r.add(s,We(5,3),Ns,{p:[0,.008*L,.048*L],s:.01,frame:g},"metal")};H(-.75,-.085,1,Er),H(-1.35,-.09,1.15,b),H(2.3,-.06,1.1,Er);let z=new pe().makeRotationY(1.25).setPosition(.275,-.12,.085);r.add(s,An([[-.065,.025,.025],[-.05,.052,.046],[-.015,.058,.05],[.02,.036,.032],[.035,.018,.018],[.06,.034,.03]],10),13213798,{frame:z}),r.add(s,new Re(.021,.006,4,8),Un,{p:[0,.034,0],r:[Math.PI/2,0,0],frame:z});for(let[C,w,L]of[[-.012,.004,.4],[.014,0,-.5]])r.add(s,new oe(.02,.02,.007,8),Ns,{p:[C,.07,w],r:[Math.PI/2,0,L],frame:z},"metal");let K=new pe().makeRotationY(-.36).setPosition(-.1,-.08,.215);r.add(s,new Re(.022,.005,3,9),au,{frame:K},"metal");for(let C of[-.35,0,.35])r.add(s,ze([[0,-.02,0],[0,-.09,.004],[.004,-.115,.004],[.018,-.118,.004]],[.005,.005],4,3),au,{r:[0,0,C],frame:K},"metal");let ot=new le;ot.position.set(.12,.05,.17),s.add(ot),r.add(ot,We(8,6),m,{s:[.045,.036,.034]}),[[-.05,.34,.13],[.05,.27,-.1]].forEach(([C,w,L],y)=>{r.add(ot,hn(3,6,!1,(g,P,k)=>{let V=1-P,et=V===1?g===0?.05:g===1?-.02:.02:0;k.set((g-.5)*(.045+V*.05)+C*V,-V*w+et,.012+y*.012+Math.sin(V*5)*.014+Math.sin(g*3)*.008+V*.03)}),y?M:m,{r:[0,0,L*.5]},"cloth")});let W=(C,w)=>{let{top:L,mid:y,end:g}=C,P=o?.88:1,k=Qt.upperArm,V=Qt.foreArm;r.add(L,An([[-k-.02,.066*P,.066*P],[-k+.03,.084*P,.084*P],[-.17,.092*P,.094*P],[-.06,.1*P,.102*P],[.01,.092*P,.092*P],[.06,.052,.054]],11),x),r.add(L,Sr([[-.215,.09*P,.092*P],[-.21,.1*P,.102*P],[-.185,.1*P,.102*P],[-.18,.09*P,.092*P]],10),Er),r.add(y,We(10,5),x,{s:.078*P}),r.add(y,An([[-.13,.062*P,.062*P],[-.06,.074*P,.074*P],[0,.074*P,.074*P]],10),x),r.add(y,An([[-V+.025,.05*P,.05*P],[-V+.04,.06*P,.06*P],[-.17,.068*P,.068*P],[-.085,.084*P,.084*P],[-.07,.076*P,.076*P]],11),b);for(let lt of[-.115,-.2]){let J=(lt===-.2?.071:.084)*P;r.add(y,Sr([[lt-.012,J-.012,J-.012],[lt-.01,J,J],[lt+.01,J+.002,J+.002],[lt+.012,J-.01,J-.01]],10),Un),r.add(y,We(5,3),Ns,{p:[w*J,lt,0],s:[.008,.013,.013]},"metal")}r.add(y,We(8,4),a,{p:[0,-V,0],s:.05*P});let et=lt=>w*lt;r.add(g,nl(),Un,{p:[et(.034),0,-.018],s:[.03,.058,.048]}),r.add(g,We(8,5),Un,{p:[et(.005),0,-.04],s:[.048,.055,.036]});for(let lt=0;lt<4;lt++){let J=.048-lt*.032,Q=lt===3?.052:.058;r.add(g,ze([[et(.045),J,.012],[et(.036),J,Q-.012],[0,J,Q+.002],[et(-.036),J,Q-.016]],[.021,.021,.019],3,5),Un),r.add(g,ze([[et(-.008),J,Q+.001],[et(-.04),J,Q-.02],[et(-.05),J,.012],[et(-.036),J,-.008]],[.017,.018,.017,0],4,5),a)}r.add(g,ze([[et(0),.035,-.05],[et(-.036),.055,-.03],[et(-.052),.066,.006],[et(-.036),.068,.036]],[.024,.023,.02,.006],5,5),a)};W(i.rightArm,-1),W(i.leftArm,1);let pt=on(b,Un,.6),nt=(C,w)=>{let{top:L,mid:y,end:g}=C,{thigh:P,shin:k}=Qt;r.add(L,An([[-P-.02,.07,.072],[-P+.05,.084,.088],[-.2,.103,.108],[-.08,.118,.128],[0,.112,.125],[.06,.07,.08]],12),il),r.add(y,We(10,5),il,{s:[.082,.082,.085]}),r.add(y,An([[-.2,.066,.07],[-.08,.08,.084,-.006],[0,.079,.082]],12),il),r.add(y,An([[-k-.01,.058,.062],[-k+.05,.066,.07,-.004],[-.2,.082,.09,-.01],[-.12,.092,.096,-.006],[-.1,.082,.086]],12),pt),r.add(y,hn(16,3,!0,(et,lt,J)=>{let Q=Math.round(lt*3),mt=[.112,.116,.108,.084][Q],Ct=Q===0?Math.cos(et*nn)*.025+Math.round(et*16)%2*.012:0;J.set(Math.sin(et*nn)*mt,[-.185,-.15,-.1,-.088][Q]+Ct,Math.cos(et*nn)*mt-.005)}),b,{},"cloth"),r.add(y,Sr([[-.292,.066,.07],[-.288,.076,.08],[-.265,.079,.083],[-.26,.068,.072]],10),Er);let V={r:[Math.PI/2,0,w*-.12],p:[0,-.08,0]};r.add(g,We(10,5),pt,{p:[0,.002,-.002],s:[.066,.07,.07]}),r.add(g,An([[-.092,.035,.03,-.055],[-.075,.06,.05,-.062],[-.02,.068,.056,-.066],[.06,.07,.048,-.058],[.13,.076,.04,-.05],[.185,.058,.032,-.048],[.222,.022,.016,-.054]],10),pt,V),r.add(g,An([[-.1,.035,.012,-.012],[-.08,.063,.012,-.012],[.04,.07,.012,-.014],[.13,.08,.012,-.013],[.19,.06,.012,-.016],[.225,.02,.01,-.026]],10),2759702,V)};nt(i.rightLeg,-1),nt(i.leftLeg,1);let st=i.rightLeg.top;for(let C of[-.15,-.21]){let w=C===-.15?.112:.104;r.add(st,Sr([[C-.014,w-.008,w],[C-.012,w+.008,w+.014],[C+.012,w+.01,w+.016],[C+.014,w-.008,w]],14),Un)}r.add(st,nl(),Er,{p:[-.125,-.18,.015],s:[.02,.055,.038]}),r.add(st,We(5,3),Ns,{p:[-.152,-.165,.015],s:.011},"metal");let gt=o?.42:.27,Pt=.035,It=(C,w,L,y,g=1)=>{let P=Math.max(0,-w);return y.set(C*Us[0]*g*(1-gt*P**1.7),w*Us[1]*g,L*Us[2]*g+Pt*P*P),y},j=(C,w,L=0)=>{let y=Math.max(0,-w/Us[1]),g=C/(Us[0]*(1-gt*y**1.7)),P=Us[2]*Math.sqrt(Math.max(0,1-g*g-(w/Us[1])**2))+Pt*y*y;return[C,ce+w,P+L]},_t=new U,St=We(20,13),zt=St.attributes.position;for(let C=0;C<zt.count;C++)It(zt.getX(C),zt.getY(C),zt.getZ(C),_t),zt.setXYZ(C,_t.x,_t.y,_t.z);St.computeVertexNormals(),r.add(n,St,a,{p:[0,ce,0]});for(let C of[-1,1]){r.add(n,We(10,8),a,{p:[C*.247,ce-.02,-.015],r:[0,C*-.35,C*-.12],s:[.022,.058,.04]});let w=u==="patch"&&C===1,[L,y,g]=j(C*.1,-.005,-.008),P=new pe().makeRotationY(C*.36).setPosition(L,y,g);w?r.add(n,We(10,6),Fo,{s:[.074,.07,.036],frame:P}):(r.add(n,We(12,6),16776693,{s:[.06,.056,.032],frame:P}),r.add(n,We(10,5),f,{p:[C*-.012,-.008,.021],s:[.033,.035,.015],frame:P}),r.add(n,We(8,4),Fo,{p:[C*-.013,-.008,.031],s:[.019,.022,.009],frame:P}),r.add(n,We(5,3),16777215,{p:[.002,.006,.04],s:.0075,frame:P}),r.add(n,new ie(1,12,4,0,nn,0,Math.PI*.41),on(a,E,.6),{r:[.08,0,C*.2],s:[.066,.062,.045],frame:P}),r.add(n,ze([[C*-.056,-.002,.024],[C*-.02,.012,.045],[C*.03,.022,.04],[C*(o?.076:.06),o?.036:.022,.012]],[.004,.008,.009,.002],6,4),Fo,{frame:P}),r.add(n,new ie(1,10,3,0,nn,Math.PI*.74,Math.PI*.26),on(a,E,.4),{s:[.064,.061,.041],frame:P}));let k=C===1?.014:0,V=o?.011:.016;r.add(n,ze([j(C*.035,.058+k*.4,.01),j(C*.09,.083+k,.014),j(C*.165,.088+k,.012)],[V*.8,V,.002],6,6),on(c,Fo,.35))}if(u==="patch"&&r.add(n,hn(24,1,!0,(C,w,L)=>{let y=C*nn,g=.09-Math.sin(y)*.32*(Math.cos(y)>0?1:.5),P=Math.sqrt(Math.max(0,1-g*g));It(Math.sin(y)*P,g,Math.cos(y)*P,L,1.025),L.y+=ce+.02+(w-.5)*.022}),Fo,{},"cloth"),u==="scar"){let C=on(a,16767440,.45);r.add(n,ze([j(-.125,.12,.002),j(-.108,.075,.012),j(-.112,.055,.004)],[.002,.008,.004],5,5),C),r.add(n,ze([j(-.108,-.06,.003),j(-.12,-.09,.003),j(-.112,-.125,.002)],[.005,.008,.001],5,5),C)}let xt=o?.85:1.05,[,Tt,Kt]=j(0,-.055);if(r.add(n,An([[-.034,.012,.012,.004],[-.026,.034*xt,.036*xt,.006],[-.008,.031*xt,.044*xt,.006],[.025,.02*xt,.026*xt,.002],[.065,.015,.012,-.004]],10),on(a,E,.25),{p:[0,Tt,Kt]}),h)r.add(n,hn(24,4,!0,(C,w,L)=>{let y=C*nn,g=Math.max(0,Math.cos(y)),P=ti.lerp(-.97,-.12+g**6*.06-(1-g)*.1,w),k=Math.sqrt(1-P*P);It(Math.sin(y)*k,P,Math.cos(y)*k,L,1.025+g*.03);let V=Math.max(0,1-Math.hypot(L.x/.07,(L.y+.06)/.1));L.z+=V*.075,L.y+=ce}),x,{},"cloth");else{let C=on(a,o?11020346:8006180,o?.55:.35);if(o&&r.add(n,We(10,6),C,{p:j(.008,-.158,-.002),r:[0,0,.12],s:[.036,.013,.014]}),r.add(n,ze([j(-.056,-.142,.002),j(-.015,-.147,.005),j(.04,-.138,.004),j(.078,-.108,.002)],[.003,.0085,.009,.004],10,5),4857116),r.add(n,ze([j(.084,-.122,0),j(.094,-.102,.001),j(.09,-.082,0)],[.001,.005,.001],4,4),E),d==="goatee"){r.add(n,ze([j(0,-.172,0),j(0,-.205,.008),j(0,-.24,.02),[0,ce-.31,.2]],[.012,.034,.034,0],6,6),c);for(let w of[-1,1])r.add(n,ze([j(0,-.118,.008),j(w*.045,-.118,.009),j(w*.095,-.098,.004)],[.009,.011,.001],5,5),c)}else d==="stubble"&&r.add(n,hn(18,3,!1,(w,L,y)=>{let g=(w-.5)*2.9,P=ti.lerp(-.96,-.66+Math.abs(w-.5)*.9,L),k=Math.sqrt(1-P*P);It(Math.sin(g)*k,P,Math.cos(g)*k,y,1.012),y.y+=ce}),on(a,c,.38),{},"cloth")}let Ot=(C,w,L,y)=>hn(20,6,!0,(g,P,k)=>{let V=g*nn,et=Math.cos(V),lt=(1-P)*(et>0?ti.lerp(w,C,et**1.5):ti.lerp(w,L,-et));It(Math.sin(V)*Math.sin(lt),Math.cos(lt),et*Math.sin(lt),k,y),k.y+=ce}),Gt=(C,w,L=c)=>r.add(n,ze(C,[w*.7,w,w*.75,0],5,4),L),te=on(c,16767392,.13),dt=new le,bt=null;if(l==="hood"){let C=[[.15,.246,.275,.005],[.12,.282,.305,.008],[.03,.31,.326,.01],[-.09,.308,.325,.015],[-.2,.262,.285,.05],[-.29,.185,.21,.12],[-.37,.115,.13,.2],[-.45,.06,.068,.25],[-.53,.002,.002,.26]],w=(g,P,k,V)=>{let et=g*nn,lt=Math.cos(et),[J,Q,mt,Ct]=C[P],N=Math.max(0,1-P/4);V.set(Math.sin(et)*Q*k*(lt<0?1-.12*lt*lt*N:1),ce+Ct+lt*mt*k+Math.max(0,lt)**8*.05*N,J+N*(lt>0?lt*lt*.09:lt*.03))};bt=hn(28,C.length-1,!0,(g,P,k)=>w(g,Math.round(P*(C.length-1)),1,k)),r.add(n,hn(20,3,!0,(g,P,k)=>w(g,Math.round(P*3),.965,k)),on(x,0,.45),{},"cloth");let L=[];for(let g=0;g<20;g++)w(g/20,0,1,_t),L.push([_t.x,_t.y,_t.z]);r.add(n,ze(L,[.017],30,5,!0),M);let y=t.rand()<.5?-1:1;if(Gt([[y*.02,ce+.25,.14],[y*.06,ce+.2,.2],[y*.13,ce+.13,.215],[y*.185,ce+.06,.185]],.036),Gt([[y*0,ce+.25,.14],[y*-.03,ce+.2,.205],[y*-.07,ce+.15,.225],[y*-.13,ce+.115,.215]],.032,te),Gt([[y*.05,ce+.25,.13],[y*.05,ce+.19,.2],[y*.06,ce+.14,.24],[y*.035,ce+.1,.25]],.026),o)for(let g of[-1,1])Gt([[g*.19,ce+.13,.11],[g*.222,ce,.13],[g*.2,ce-.14,.155],[g*.14,ce-.27,.2]],.036)}else if(r.add(e,ze([[-.15,.655,.12],[-.215,.66,-.02],[-.13,.675,-.17],[0,.68,-.215],[.13,.675,-.17],[.215,.66,-.02],[.15,.655,.12]],[.012,.05,.068,.075,.068,.05,.012],14,7),m),r.add(e,ze([[-.12,.62,-.17],[0,.6,-.25],[.12,.62,-.17]],[.03,.075,.03],8,8),x),r.add(e,An([[.36,.004,.004,-.335],[.42,.045,.03,-.315],[.5,.1,.05,-.285],[.58,.14,.065,-.24],[.65,.13,.055,-.2]],12),m),l==="bandana"){r.add(n,Ot(Math.PI*.3,Math.PI*.5,Math.PI*.7,1.05),c,{},"cloth"),r.add(n,Ot(Math.PI*.335,Math.PI*.41,Math.PI*.53,1.09),m,{},"cloth");let C=[];for(let w=0;w<20;w++){let L=Math.cos(w/20*nn),y=Math.PI*(L>0?ti.lerp(.41,.335,L**1.5):ti.lerp(.41,.53,-L)),g=Math.sin(w/20*nn);It(g*Math.sin(y),Math.cos(y),L*Math.sin(y),_t,1.09),C.push([_t.x,_t.y+ce,_t.z])}r.add(n,ze(C,[.021],24,5,!0),M),r.add(n,We(8,6),M,{p:[0,ce-.02,-.285],s:[.05,.036,.034]}),dt.position.set(0,ce-.03,-.295);for(let w of[-1,1]){r.add(dt,hn(2,5,!1,(y,g,P)=>{let k=1-g;P.set((y-.5)*(.03+k*.06)+w*k*.09,-k*(w===1?.24:.19)+(k===1?y*.05:0),-k*.05-Math.sin(k*6)*.015)}),w===1?m:M,{},"cloth");let L=o?.2:.09;Gt([[w*.225,ce+.07,.07],[w*.243,ce-.02,.08],[w*.228,ce-L*.7,.09],[w*.2,ce-L,.11]],.03)}}else{r.add(n,Ot(Math.PI*.27,Math.PI*.47,Math.PI*.7,1.075),c,{},"cloth");let C=t.rand()<.5?-1:1;for(let w=0;w<6;w++){let L=C*(-.14+w*.05),y=.1+w*7%3*.018;Gt([[L*.5,ce+.285,.03],[L*.9,ce+.25,.165],[L+C*.035,ce+.17,.228-Math.abs(L)*.25],[L+C*.075,ce+y,.245-Math.abs(L)*.5]],.044,w%2?te:c)}for(let w of[-1,1])Gt([[w*.2,ce+.15,.09],[w*.245,ce+.05,.085],[w*.245,ce-.04,.08],[w*.215,ce-(o?.2:.1),.1]],.036);if(o)dt.position.set(0,ce+.17,-.24),r.add(n,new Re(.042,.019,6,12),M,{p:[0,ce+.17,-.235],r:[.55,0,0]}),r.add(dt,ze([[0,0,.03],[0,.05,-.08],[0,-.05,-.2],[0,-.22,-.2],[.02,-.4,-.14]],[.035,.07,.085,.07,0],12,9),c),r.add(dt,ze([[.02,0,.02],[.05,.03,-.09],[.07,-.08,-.18],[.08,-.3,-.19]],[.02,.04,.045,0],8,6),te),r.add(dt,ze([[-.02,0,.02],[-.05,.03,-.09],[-.07,-.1,-.19],[-.07,-.33,-.15]],[.02,.04,.045,0],8,6),te);else for(let w=0;w<13;w++){let L=w<7,y=(L?1.3+w*.63:.9+(w-7)*.9)+t.rand()*.25,g=L?1:.3,P=.62+t.rand()*.25,k=1.24+t.rand()*.16,V=[[0,.98],[.35,1.1],[.72,1.15],[1,k]].map(([et,lt])=>{let J=g+et*P,Q=y+et*.25;return It(Math.sin(Q)*Math.sin(J),Math.cos(J),Math.cos(Q)*Math.sin(J),_t,lt),[_t.x,_t.y+ce,_t.z]});Gt(V,.062,w%3?c:te)}}n.add(dt);let X=hn(16,9,!1,(C,w,L)=>{let y=C*2-1,g=1-w,P=[0,.09,.02,.12,.04][Math.round(C*16)%5]*(g===1?1:g>.85?.25:0);cu(-y,g*(1-P),L)}),Z=.2,$=.6,at=(C,w,L,y)=>{let g=C.attributes.position;C.computeBoundingBox();let{max:P}=C.boundingBox;for(let k=0;k<g.count;k++){let[V,et]=[g.getX(k)/P.x,g.getY(k)/P.y];cu(-V*w,Z-L+(1-et)/2*($+L*2),_t),g.setXYZ(k,_t.x,_t.y,_t.z-y)}C.computeVertexNormals()},ct=t.page(.46,.6);at(ct.geometry,.5,0,.034),e.add(ct);let yt=new an(1,1,6,8),At=yt.attributes.position;for(let C=0;C<At.count;C++)if(Math.abs(At.getX(C))>.49||Math.abs(At.getY(C))>.49){let w=1-C%3*.018;At.setXYZ(C,At.getX(C)*w,At.getY(C)*w,0)}at(yt,.61,.045,.024);let Et=hn(16,1,!1,(C,w,L)=>{let y=Math.min(15,Math.round(C*16)),g=y%8/7*nn;cu(y<8?-.42:.42,Z+.045,L),L.set(L.x+Math.cos(g)*.03*w,L.y+Math.sin(g)*.03*w,L.z-.05+w*.02)}),O=on(m,x,.45),{cloth:q}=r.finish(),Y=(C,w,L,y)=>{let g=w.attributes.position.count,[P,k]=[new Bt(L),y??new Bt(L)],V=new Float32Array(g*3);for(let et=0;et<g;et++)P.clone().lerp(k,1-et/g).toArray(V,et*3);return w.setAttribute("color",new Ge(V,3)),t.add(C,w,q),A0(w)},ft=[Y(e,X,O,on(O,x,.7)),Y(e,yt,w0),Y(e,Et,11740718),A0(ct.geometry)],tt=bt?Y(n,bt,m):null;return({time:C,stride:w,step:L,hurt:y})=>{let g=Math.sin(w*2)*L,P=.03+L*.42+g*.05+y*.16+Math.sin(C*2.1)*.015;for(let k of ft)W1(k,C,P);if(ot.rotation.x=-.05-L*.35+g*.2+Math.sin(C*2.6)*.05,ot.rotation.z=Math.sin(C*1.9)*.05+Math.sin(w)*L*.18,dt.rotation.x=.05+L*.35+g*.15+y*.3+Math.sin(C*2.4)*.05,dt.rotation.z=Math.sin(C*1.7)*.05+Math.sin(w)*L*.2,tt){let{position:k,rest:V}=tt,et=Math.sin(C*2.2)*.02+Math.sin(w)*L*.05,lt=g*.05+y*.06+Math.sin(C*2.7)*.012;for(let J=0;J<k.count;J++){let Q=V[J*3+2],mt=Math.max(0,-Q-.18)/.35;k.setXYZ(J,V[J*3]+et*mt*mt,V[J*3+1]+lt*mt*mt,Q)}k.needsUpdate=!0}}};var Mi=Math.PI*2,X1=new U(0,1,0),q1=new U(0,0,1),ke=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Le=(i,t,e)=>i+(t-i)*e;function ls(i,t,e,n=!1){let s=[],r=[],o=new U,a=new U;for(let l=0;l<=i;l++)for(let h=0;h<t;h++){if(e(l/i,h/t*Mi,o),s.push(o.x,o.y,o.z),l===i)continue;let u=l*t+h,d=l*t+(h+1)%t;r.push(u,d,u+t,d,d+t,u+t)}if(n)for(let l of[0,i]){a.set(0,0,0);for(let u=0;u<t;u++)a.add(o.fromArray(s,(l*t+u)*3));a.divideScalar(t);let h=s.length/3;s.push(a.x,a.y,a.z);for(let u=0;u<t;u++){let d=l*t+u,f=l*t+(u+1)%t;l?r.push(h,d,f):r.push(h,f,d)}}let c=new ye;return c.setAttribute("position",new Yt(s,3)),c.setIndex(r),c.computeVertexNormals(),c}function zn(i,t,e,n=1,s=!1){let r=new Li(i.map(([o,a])=>new Rt(o,a))).getPoints(t);return ls(t,e,(o,a,c)=>{let l=r[Math.round(o*t)];c.set(Math.cos(a)*l.x,l.y,-Math.sin(a)*l.x*n)},s)}function Je(i,t,e,n){let s=new Dn(i.map(l=>new U(...l))),[r,o,a,c]=[0,1,2,3].map(()=>new U);return ls(t,e,(l,h,u)=>{s.getPoint(l,r),s.getTangent(l,o),a.set(1,0,0).addScaledVector(o,-o.x).normalize(),c.crossVectors(o,a);let[d,f]=n(l,h);u.copy(r).addScaledVector(a,Math.cos(h)*d).addScaledVector(c,Math.sin(h)*f)},!0)}var ni=(i,t=.25)=>Math.sqrt(Math.max(0,Math.min(1,i/t)))*Math.pow(Math.max(0,1-i),.65);function U0(i){return Array.from({length:10},(t,e)=>{let n=Math.PI/2+e/10*Mi,s=e%2?i*.45:i;return[Math.cos(n)*s,Math.sin(n)*s]})}function Oo(i){let t=U0(i),e=[];t.forEach(([s,r],o)=>{let[a,c]=t[(o+1)%10];e.push(0,0,.018,s,r,-.004,a,c,-.004)});let n=new ye;return n.setAttribute("position",new Yt(e,3)),n.computeVertexNormals(),n}function P0(i){let t=new $i;return t.absarc(0,0,i,.6,Mi-.6,!1),t.quadraticCurveTo(-i*.35,0,Math.cos(.6)*i,Math.sin(.6)*i),new Ms(t,{depth:.014,bevelEnabled:!1,curveSegments:7})}var du=class{constructor(){this.groups=new Map}add(t,e,n,s=[0,0,0],r=[0,0,0],o=[1,1,1]){n.applyMatrix4(new pe().compose(new U(...s),new gn().setFromEuler(new xn(...r)),new U(...o))),n.deleteAttribute("uv"),n.index||n.setIndex(Array.from({length:n.attributes.position.count},(l,h)=>h));let a=this.groups.get(t);a||this.groups.set(t,a=new Map);let c=a.get(e);c?c.push(n):a.set(e,[n])}lay(t,e,n,s,r,o=0){n.rotateZ(o),n.applyQuaternion(new gn().setFromUnitVectors(q1,new U(...r).normalize())),this.add(t,e,n,s)}stick(t,e,n,s,r,o=8){let[a,c]=[new U(...n),new U(...s)],l=c.clone().sub(a),h=new Hn(r,l.length(),3,o);h.applyQuaternion(new gn().setFromUnitVectors(X1,l.normalize()));let u=a.add(c).multiplyScalar(.5);this.add(t,e,h,[u.x,u.y,u.z])}build(t){for(let[e,n]of this.groups)for(let[s,r]of n){t(e,yr(r),s);for(let o of r)o.dispose()}}};function hu(i,t){let e=i.attributes.position,n=e.array,s=Float32Array.from(n),r=new Float32Array(e.count);for(let o=0;o<r.length;o++)r[o]=t(s[o*3],s[o*3+1],s[o*3+2]);return(o,a,c)=>{for(let l=0;l<r.length;l++)n[l*3]=s[l*3]+o*r[l],n[l*3+1]=s[l*3+1]+a*r[l],n[l*3+2]=s[l*3+2]+c*r[l];e.needsUpdate=!0}}var wr=.55,Tr=34,Bo=7,L0=i=>Le(.232,.375,Math.pow(i/wr,.8)),D0=i=>Le(.18,.335,Math.pow(i/wr,.8));function Y1(i){let t=[],e=[],n=[],s=(R,B,D,H)=>{let z=1+Math.cos(R*9)*.045*ke(.08,wr,B);return H.set(Math.sin(R)*(L0(B)*z+D),.06-B*1.1,Math.cos(R)*(D0(B)*z+D))},[r,o,a]=[new U,new U,new U],c=(R,B,D=0)=>(s(R,B,D,r),t.push(r.x,r.y,r.z),s(R+.02,B,D,o).sub(r),s(R,B+.01,D,a).sub(r),a.cross(o).normalize(),e.push(a.x,a.y,a.z),n.push(R),n.length-1),l=R=>.03+.3*ke(.05,wr,R),h=[],u=[];for(let R=0;R<=Bo;R++){let B=R===Bo?wr:R/(Bo-1)*(wr-.05);for(let D=0;D<=Tr;D++){let H=l(B),z=.035/D0(B),K=H+z,ot=D===0?H:D===Tr?Mi-H:K+(D-1)/(Tr-2)*(Mi-2*K),W=c(ot,B);if(R===Bo||D===Tr)continue;let pt=R===Bo-1||D===0||D===Tr-1?u:h,nt=W+Tr+1;pt.push(W,nt,W+1,W+1,nt,nt+1)}}if(i)for(let R=0;R<9;R++){let B=.72+R*.605,D=R%2?.41:.33,H=c(B,D,.024),z=U0(R%2?.034:.046).map(([K,ot])=>c(B+K/L0(D),D-ot,.009));z.forEach((K,ot)=>u.push(H,K,z[(ot+1)%10]))}let d=Float32Array.from(t),f=Float32Array.from(e),p=new Yt(t,3),b=new Yt(e,3),[m,x]=[h,u].map(R=>{let B=new ye;return B.setAttribute("position",p),B.setAttribute("normal",b),B.setIndex(R),B}),M=n.length,E=new Float32Array(M),S=new Float32Array(M),I=new Float32Array(M),v=new Float32Array(M);for(let R=0;R<M;R++){let[B,D,H]=[d[R*3],d[R*3+1],d[R*3+2]];E[R]=H>0?B>0?1:0:ke(-.11,.11,B),H>0&&Math.abs(B)>0&&(E[R]=Le(E[R],ke(-.11,.11,B),1-ke(0,.1,H))),S[R]=ke(.1,.9,(Math.cos(n[R])+1)/2),I[R]=ke(0,.16,-D+.03),v[R]=ke(.27,.47,-D)}let _=p.array,T=b.array;return{clothMesh:m,trimMesh:x,move:(R,B,D,H)=>{let z=-R.top.rotation.x,K=z-R.mid.rotation.x,ot=-B.top.rotation.x,W=ot-B.mid.rotation.x,pt=z>0?z:z*.3,nt=ot>0?ot:ot*.3,st=z<0?z:z*.3,gt=ot<0?ot:ot*.3,Pt=Math.max(pt*.75,K),It=Math.max(nt*.75,W),j=Math.min(st,K),_t=Math.min(gt,W);for(let St=0;St<M;St++){let[zt,xt,Tt]=[St*3,St*3+1,St*3+2],[Kt,Ot,Gt]=[E[St],S[St],I[St]],te=Math.sin(D*(2+H*7)+n[St]*3)*(.02+H*.05)*Gt,dt=Le(Le(gt,nt,Ot),Le(st,pt,Ot),Kt)*Gt,bt=Le(Le(_t,It,Ot),Le(j,Pt,Ot),Kt)*Gt+te,[X,Z,$,at]=[Math.cos(dt),Math.sin(dt),Math.cos(bt),Math.sin(bt)],[ct,yt,At]=[d[xt],d[Tt],v[St]];_[xt]=Le(ct*X+yt*Z,-Qt.thigh*X+(ct+Qt.thigh)*$+yt*at,At),_[Tt]=Le(yt*X-ct*Z,Qt.thigh*Z+yt*$-(ct+Qt.thigh)*at,At),_[zt]=d[zt];let[Et,O]=[Le(X,$,At),Le(Z,at,At)];T[xt]=f[xt]*Et+f[Tt]*O,T[Tt]=f[Tt]*Et-f[xt]*O}p.needsUpdate=!0,b.needsUpdate=!0}}}var Hi=Qt.headR,uu=1.07,N0=(i,t)=>1-t*Math.pow(Math.max(0,-i),1.7),F0=(i,t)=>{let{head:e,chest:n,hips:s}=i,r=t.rand()<.45,o=t.pick(["hat","hat","hood","hat","hat","circlet","hat","hat"]),a=r?"none":t.pick(["long","long","long","forked","short","none"]),c=a==="long"||a==="forked"?t.rand()<.75:t.rand()<.12,l=r?t.pick(["long","long","bob"]):c?"long":t.pick(["short","short","long"]),h=t.rand()<.28,u=t.rand()<.5,d=t.rand()<.7,f=r?.42:c?.34:.28,p=new Bt(t.pick(rs)),b=t.mat(p,{roughness:.7}),m=t.mat(p.clone().lerp(new Bt(r?11546696:8007466),r?.6:.5)),x=t.mat(c?t.pick([15921128,14605270,12894916]):t.pick(os),{side:Se}),M=t.mat(t.color,{side:Se}),E=t.mat(t.color.clone().lerp(new Bt(1182754),.5),{side:Se}),S=t.mat(t.pick([15779417,15779417,15001326,16181968]),{roughness:.45,metalness:.15,side:Se}),I=t.mat(7226150),v=t.mat(4861730),_=t.mat(3880008),T=t.mat(15983807,{side:Se}),F=t.mat(16777215,{roughness:.3}),R=t.mat(1840674,{roughness:.35}),B=t.mat(t.pick([4032198,4954709,9067052,9131970]),{roughness:.3}),D=new du,H=(C,w,L,y=()=>!1)=>{let g=new ie(1,C,w),P=g.attributes.position,k=[];for(let lt=0;lt<P.count;lt++){let[J,Q,mt]=[P.getX(lt),P.getY(lt),P.getZ(lt)],Ct=L(J,Q,mt)*Hi,N=N0(Q,f)*Ct;k.push(Ct<Hi*.95||y(J,Q,mt)),P.setXYZ(lt,J*N*.97,Q*uu*Ct+Qt.headY,mt*N)}let V=Array.from(g.index?.array??[]),et=[];for(let lt=0;lt<V.length;lt+=3){let[J,Q,mt]=[V[lt],V[lt+1],V[lt+2]];k[J]&&k[Q]&&k[mt]||et.push(J,Q,mt)}return g.setIndex(et),g.computeVertexNormals(),g},z=(C,w)=>{let L=(w-Qt.headY)/(Hi*uu),y=N0(L,f)*Hi;return Math.sqrt(Math.max(0,1-L*L-(C/(y*.97))**2))*y},K=o==="hat"||o==="hood",ot=(C,w,L)=>{let y=ke(.5,.66,w+Math.abs(C)*.12),g=ke(-.18,.02,-L+.12+w*.12)*ke(-.8,-.55,w),P=K?1.055:1.1+Math.cos(Math.atan2(C,L)*9)*.012;return Le(.93,P,Math.max(y,g))};D.add(e,b,H(20,14,()=>1,(C,w,L)=>ot(C,w,L)>1.03)),D.add(e,b,zn([[.1,-.12],[.082,-.03],[.085,.1]],4,12));let W=.275;for(let C of[-1,1]){D.add(e,b,new ie(1,8,6),[C*Hi*.98,.25,-.01],[0,C*-.35,C*-.15],[.032,.066,.048]);let w=C*.098,L=z(w,W)-.014,y=[.056,r?.066:.058,.036],g=C*.32;D.add(e,F,new ie(1,9,6),[w,W,L],[0,g,0],y),D.add(e,B,new ie(1,9,5),[w-C*.006,W-.004,L+.024],[0,g*.6,0],[.032,.036,.016]),D.add(e,R,new ie(1,8,4),[w-C*.007,W-.004,L+.032],[0,g*.6,0],[.018,.021,.012]),D.add(e,F,new ie(.0075,4,3),[w+.008,W+.012,L+.043]),D.add(e,r?R:b,new ie(1,10,3,0,Mi,0,1.12),[w,W+.002,L],[.12,g,C*.24],[.061,y[1]*1.08,.041]),r&&D.add(e,b,new ie(1,10,3,0,Mi,0,1),[w,W+.005,L],[.1,g,C*.24],[.064,y[1]*1.12,.046]);let P=c?1.5:r?.7:1.1,k=(V,et)=>[C*V,et,z(C*V,et)+.008];D.add(e,x,Je([k(.03,.336),k(.09,.362),k(.158,.36)],5,5,V=>{let et=ni(V,.15)*P;return[.012*et+.002,.018*et+.002]}))}let pt=c?1.3:r?.72:1,nt=.212;D.add(e,b,Je([[0,.3,z(0,.3)-.012],[0,.25,z(0,.25)+.014*pt],[0,nt,z(0,nt)+.03*pt]],5,8,C=>[Le(.014,.024,C)*pt,Le(.014,.024,C)*pt])),D.add(e,b,new ie(1,9,7),[0,nt,z(0,nt)+.03*pt],[0,0,0],[.034*pt,.029*pt,.034*pt]);for(let C of[-1,1])D.add(e,b,new ie(.018*pt,6,4),[C*.026*pt,nt-.006,z(0,nt)+.012]);let st=.128,gt=(C,w)=>[C,st+w,z(C,st+w)+.003];if(D.add(e,m,Je([gt(-.058,.004),gt(-.02,-.004),gt(.024,-.002),gt(.066,.014)],6,4,C=>{let w=.4+Math.sin(C*Math.PI)*.6;return[(r?.016:.01)*w,(r?.012:.008)*w]})),h){for(let C of[-1,1])D.add(e,S,new Re(.075,.007,4,16),[C*.094,W-.004,z(C*.094,W)+.034],[0,C*.2,0]),D.stick(e,S,[C*.168,W+.01,z(.168,W)+.03],[C*.262,W+.012,0],.006,5);D.stick(e,S,[-.02,W+.004,z(0,W)+.036],[.02,W+.004,z(0,W)+.036],.007,5)}let Pt=[],It=(C,w,L)=>{t.add(e,C,x),Pt.push(hu(C,(y,g)=>ke(0,1,(w-g)/L)))},j=(C,w,L)=>1+Math.cos(C*w)*L;if(D.add(e,x,H(24,14,(C,w,L)=>ot(C,w,L),(C,w)=>o==="hat"&&w>.82)),l==="short"){for(let C of[-1,1])D.add(e,x,Je([[C*.245,.37,.09],[C*.268,.29,.06],[C*.255,.18,.05]],6,7,w=>[.022*ni(w),.045*ni(w)]));if(o!=="hood")for(let C of[-.13,-.045,.045,.13])D.add(e,x,Je([[C,.2,-.24],[C,.09,-.225],[C*.9,0,-.19]],5,6,w=>[.06*ni(w,.4),.045*ni(w,.4)]));if(!K)for(let[C,w]of[-.15,-.05,.06,.15].entries())D.add(e,x,Je([[w*.8,.5,.15],[w,.45,z(w,.45)+.03],[w+.035,.375+C%2*.02,z(w+.035,.38)+.018]],6,7,y=>[.05*ni(y),.028*ni(y)]))}else{let C=l==="long";if(o!=="hood"){It(Je([[0,.42,-.12],[0,.22,-.2],[0,.02,-.19],[0,C?-.12:-.02,-.21]],6,15,(L,y)=>{let g=Math.sqrt(Math.min(1,L/.2))*(1-.5*ke(.45,1,L))*j(y,6,.05);return[.265*g,.12*g]}),.25,.4);for(let[L,y]of[[-.19,.03],[-.075,-.03],[.06,0],[.185,.02]]){let g=(C?-.17:-.07)+y;It(Je([[L*.7,.36,-.2],[L*1.05,.2,-.27],[L*1.1,.04,-.265],[L*.85,g,-.235]],5,5,P=>[.085*ni(P,.4),.06*ni(P,.4)]),.25,.4)}}let w=C?c?-.2:-.3:0;for(let L of[-1,1])It(Je([[L*.2,.42,.13],[L*.262,.27,.11],[L*.235,.05,.13],[L*.18,w*.5,.215],[L*.165,w,.235]],8,6,(y,g)=>{let P=Math.sqrt(Math.min(1,y/.15+.1))*Math.pow(1-y,.5)*j(g+y*5,3,.14);return[.052*P,.062*P]}),.2,.45);if(o!=="hood")for(let L of[-1,1])D.add(e,x,Je([[L*.015,.5,.17],[L*.07,.455,z(L*.07,.455)+.016],[L*.165,.4,z(L*.165,.4)+.018],[L*.235,.31,.12]],9,8,y=>[.05*ni(y)+.002,.024*ni(y)+.002]))}if(a!=="none"){let C=a==="short"?1.07:1.1;D.add(e,x,H(24,14,(L,y,g)=>{let P=ke(-.3,-.42,y-Math.abs(L)*.4)*ke(-.15,.05,g),k=ke(1.15,.8,(L/.32)**2+((y+.5)/.14)**2);return Le(.93,C,P*(1-k))}));for(let L of[-1,1]){let y=a==="short"?.115:.06;D.add(e,x,Je([[0,.176,z(0,.176)+.012],[L*.05,.168,z(.05,.168)+.024],[L*.1,.135,z(.1,.135)+.024],[L*.128,y,z(.128,.09)+.03]],6,6,g=>{let P=Math.min(1,.55+g*2)*Math.pow(1-g,.55)*(c?1.2:.95);return[.026*P,.022*P]}))}let w=(L,y,g)=>It(Je([[L*.3,.1,.15],[L*.5,.01,.215],[L*.9,y*.45,.255],[L*1.1,y*.8,.27],[L+.03,y,.3]],8,g>.12?16:10,(P,k)=>{let V=Math.sqrt(Math.min(1,P/.12+.2))*Math.pow(1-P,.55)*j(k+Math.sin(P*5)*.25,5,.085);return[g*V,.085*V]}),.06,.45);if(a==="long"&&w(0,-.5,.17),a==="forked"){w(-.09,-.36,.105),w(.09,-.36,.105);for(let L of[-1,1])D.add(e,S,new Re(.05,.014,4,10),[L*.093,-.23,.262],[Math.PI/2-.1,0,0])}a==="short"&&w(0,-.1,.1)}let _t=null;if(o==="hat"){let C=new le;C.position.set(0,.41,-.01),C.rotation.set(-.16,0,t.rand()*.12-.06),e.add(C);let w=t.pick([-1,1])*(.07+t.rand()*.09),L=mt=>Le(.285,.02,Math.pow(mt,.82)),y=[[0,-.02,0],[0,.15,-.005],[w*.25,.33,-.05],[w*.8,.46,-.17],[w*1.6,.45,-.33],[w*2.1,.34,-.43]],P=Je(y,18,13,(mt,Ct)=>{let N=L(mt)*(1+.07*Math.sin(mt*24)*ke(.22,.4,mt)+.025*Math.cos(Ct*3+mt*9)*ke(.1,.4,mt));return[N,N]});t.add(C,P,M);let k=(mt,Ct,N)=>ke(.25,.75,Math.hypot(mt,Ct,N)),V=[hu(P,k)],et=new ie(.034,7,5).translate(...y[5]);t.add(C,et,S),V.push(hu(et,k)),_t=(mt,Ct,N)=>{for(let ut of V)ut(mt,Ct,N)};let lt=.47+t.rand()*.04,J=(mt,Ct,N)=>ls(4,24,(ut,vt,wt)=>{let Lt=ut<.5,Ut=Lt?ut*2:(1-ut)*2,jt=Le(mt,Ct,Ut),Mt=(jt-.25)/(lt-.25),[ae,Vt]=[Math.cos(vt),-Math.sin(vt)],Ft=.022*Math.sin(vt*3+.8)+.045*Math.max(0,Vt)-.05*Math.abs(ae)-.02;wt.set(ae*jt,Ft*Mt*Mt+(Lt?-N:N)*(1-Ut*Ut*.6),Vt*jt*(Vt>0?.94:1))});D.add(C,M,J(.24,lt,.012)),D.add(C,S,J(lt-.03,lt+.008,.017)),D.add(C,E,zn([[.292,.005],[.29,.045],[.268,.09]],2,18));let Q=(mt,Ct,N)=>{let ut=L(Ct)+N;return[Math.sin(mt)*ut,-.02+Ct*.98,Math.cos(mt)*ut-.003]};if(t.rand()<.5?D.add(C,S,new Re(.046,.011,4,4),[0,.046,.292],[-.2,0,Math.PI/4]):D.lay(C,S,P0(.052),[0,.05,.288],[0,.25,1],.5),d)for(let[mt,Ct,N]of[[.55,.2,.045],[-.5,.25,.055],[1.9,.17,.05],[-1.7,.19,.045],[2.9,.22,.055],[.15,.32,.034]])D.lay(C,S,Oo(N),Q(mt,Ct,.008),[Math.sin(mt),.32,Math.cos(mt)],mt)}else if(o==="hood"){let w=(L,y,g)=>{let[P,k,V]=[-Math.cos(L)*Math.sin(y),Math.sin(L)*Math.sin(y),Math.cos(y)],et=ke(.3,1,-V)*ke(-.4,.8,k+.3),lt=Hi*1.2;return g.set(P*lt*(1-(k<0?.12:.1)*k*k),Qt.headY+.005+k*lt*(k>0?1.1:.96)+et*.07,V*lt+.02-et*.12)};D.add(e,M,ls(8,26,(L,y,g)=>{w(y,Le(Math.PI-.001,1.12,L),g)})),D.add(e,S,ls(26,5,(L,y,g)=>{w(-L*Mi,1.12,g);let P=1+Math.cos(y)*.017/(Hi*1.1);g.set(g.x*P,Qt.headY+(g.y-Qt.headY)*P,g.z+Math.sin(y)*.024)})),D.add(e,M,Je([[0,.44,-.16],[0,.41,-.35],[0,.31,-.46],[0,.17,-.49]],8,11,L=>{let y=Le(.19,.022,Math.pow(L,.75));return[y,y]})),D.add(e,S,new ie(.032,7,5),[0,.165,-.49]),d&&D.lay(e,S,Oo(.045),[0,Qt.headY+.325,.135],[0,.85,.5])}else{let w=(.4-Qt.headY)/(Hi*uu),L=Hi*Math.sqrt(1-w*w)*1.12;D.add(e,S,new Re(L,.014,5,24),[0,.4,.004],[Math.PI/2+.06,0,0],[.98,1,1]),D.add(e,S,new hi(.05),[0,.4-.005,L+.006],[0,0,0],[.8,1.15,.4]),D.add(e,t.glow(t.color.clone().lerp(new Bt(16777215),.55)),new hi(.034),[0,.4-.005,L+.018],[0,0,0],[.8,1.15,.5]);for(let y of[-1,1])D.lay(e,S,Oo(.036),[y*L*.62,.4,L*.8],[y*.62,0,.8])}let St=r?[[.236,-.05],[.205,.03],[.222,.14],[.262,.28],[.272,.4],[.24,.51],[.13,.585],[.09,.63]]:[[.236,-.05],[.222,.03],[.24,.16],[.28,.32],[.295,.42],[.255,.52],[.13,.59],[.092,.63]],zt=.76,xt=C=>{let w=1;for(;w<St.length-1&&St[w][1]<C;)w++;let[[L,y],[g,P]]=[St[w-1],St[w]];return Le(L,g,Math.min(1,Math.max(0,(C-y)/(P-y))))},Tt=C=>r?.042*Math.exp(-(((C-.3)/.1)**2)):0,Kt=(C,w,L)=>{let y=xt(w);return[Math.sin(C)*(y+L),w,Math.cos(C)*(y*zt+L+(Math.cos(C)>0?Tt(w):0))]},Ot=zn(St,11,20,zt),Gt=Ot.attributes.position;for(let C=0;C<Gt.count;C++)Gt.getZ(C)>0&&Gt.setZ(C,Gt.getZ(C)+Tt(Gt.getY(C))*ke(0,.16,Gt.getZ(C)));Ot.computeVertexNormals(),D.add(n,M,Ot);let te=(C,w,L,y)=>ls(y,24,(g,P,k)=>{let V=Le(w,C,g),et=Le(.1,.33,Math.pow(V,.85))+L,lt=Math.pow(Math.abs(Math.sin(P)),6)*V;k.set(Math.cos(P)*et,.645-.125*V*V-lt*.13+L*.6,-Math.sin(P)*(et*.84+lt*.012))});D.add(n,S,te(.88,1.03,.014,1)),D.add(n,S,Je([Kt(0,.02,.004),Kt(0,.2,.006),Kt(0,.34,.006),Kt(0,.44,0)],5,4,()=>[.022,.008])),D.lay(n,S,t.rand()<.5?P0(.05):Oo(.062),[0,.42,.29],[0,.25,1],.4);let[dt,bt]=[.234,.187];u?D.add(n,T,ls(38,4,(C,w,L)=>{let y=C*Mi,g=.026*(1+.28*Math.cos(w*2-y*12)),P=Math.cos(w)*g;L.set(Math.cos(y)*(dt+P),.005+Math.sin(w)*g,Math.sin(y)*(bt+P))})):(D.add(n,I,zn([[dt+.006,-.036],[dt+.014,0],[dt+.004,.04]],2,20,.8)),D.add(n,S,new Re(.046,.011,4,4),[0,.002,bt+.018],[0,0,Math.PI/4]));let X=new le;if(X.position.set(0,-.005,bt+.022),n.add(X),u){D.add(X,T,new ie(.036,7,5));for(let[C,w]of[[-.05,-.25],[.045,-.2]])D.stick(X,T,[0,0,0],[C,w,.03],.013,6),D.add(X,T,zn([[.03,-.07],[.024,-.02],[.012,.01]],3,8,1,!0),[C*1.05,w-.01,.031])}else D.add(X,I,new be(.05,.24,.012),[.035,-.13,.012],[-.08,0,.1]),D.add(X,S,new be(.054,.03,.016),[.047,-.246,.022],[-.08,0,.1]);let Z=(C,w,L)=>[Math.sin(C)*(.262+L),w,Math.cos(C)*(.215+L)],$=(C,w)=>{D.add(n,I,new ie(1,8,5),Z(C,-.09,.03),[0,C,0],[.068*w,.074*w,.044*w]),D.add(n,v,new ie(1,9,3,0,Mi,0,1.45),Z(C,-.078,.032),[.1,C,0],[.073*w,.07*w,.05*w]),D.add(n,S,new ie(.012,6,5),Z(C,-.085,.032+.05*w))};$(-1,1),t.rand()<.6&&$(-1.85,.85);let at=t.mat(t.pick([5562506,16740270,6279423,16757575]),{roughness:.12}),ct=Z(.72,-.13,.05);D.add(n,at,zn([[.012,-.056],[.048,-.042],[.052,0],[.02,.042],[.018,.07]],6,9,1,!0),ct),D.add(n,I,new oe(.02,.016,.034,8),[ct[0],ct[1]+.082,ct[2]]),D.add(n,S,new Re(.021,.006,5,10),[ct[0],ct[1]+.05,ct[2]],[Math.PI/2,0,0]);let yt=new le;yt.position.set(...Z(1.72,-.02,.05)),yt.rotation.y=1.72,n.add(yt),D.add(yt,E,new be(.15,.19,.012),[0,-.11,.03]),D.add(yt,E,new be(.15,.19,.012),[0,-.11,-.03]),D.add(yt,E,new be(.014,.19,.07),[-.075,-.11,0]),D.add(yt,T,new be(.135,.17,.05),[0,-.11,0]),D.add(yt,I,new be(.024,.22,.082),[.03,-.1,0]),D.lay(yt,S,Oo(.038),[-.028,-.11,.039],[0,0,1]);let[At,Et]=[.47,.6],O=new le;O.position.set(0,.19,-.292),O.rotation.set(.05,Math.PI,0),n.add(O);let q=(C,w)=>{let L=C.attributes.position;for(let y=0;y<L.count;y++)L.setZ(y,w+.02*Math.cos(L.getY(y)/Et*Math.PI)-L.getX(y)**2*.25);C.computeVertexNormals()},Y=t.page(At,Et);q(Y.geometry,.008),O.add(Y);let ft=new an(At+.07,Et+.06,4,6);q(ft,0),D.add(O,T,ft);for(let C of[-1,1]){let w=C*(Et/2+.035);D.add(O,T,new oe(.045,.045,At+.08,8),[0,w,.012],[0,0,Math.PI/2]),D.add(O,I,new oe(.02,.02,At+.17,6),[0,w,.012],[0,0,Math.PI/2]);for(let L of[-1,1])D.add(O,S,new ie(.034,7,5),[L*(At/2+.09),w,.012])}D.add(n,I,Je([Kt(-2.5,.5,.012),Kt(-1.3,.555,.03),Kt(-.75,.45,.016),Kt(-.35,.33,.016),Kt(.2,.22,.014),Kt(.75,.12,.014),Kt(1.4,.04,.016),Kt(2.4,.03,.016)],18,4,()=>[.014,.026]));for(let[C,w]of[[i.rightArm,-1],[i.leftArm,1]]){D.add(C.top,M,zn([[.02,-.335],[.082,-.3],[.092,-.2],[.106,-.06],[.112,.02],[.08,.09],[.01,.115]],8,11,1,!0));let L=(g,P,k,V)=>ls(V,16,(et,lt,J)=>{let Q=Le(P,g,et),mt=Le(.086,.158,Math.pow(Q,1.6))+k,[Ct,N]=[Math.cos(lt),-Math.sin(lt)],ut=Math.max(0,-N)*Q*Q;J.set(Ct*mt,.03-.225*Q-ut*.045,N*mt-Q*Q*.03-ut*.05)});D.add(C.mid,M,L(0,1,0,5)),D.add(C.mid,M,new ie(.087,11,7)),D.add(C.mid,S,L(.86,1.02,.007,1)),D.add(C.mid,E,zn([[.04,-.27],[.052,-.2],[.075,-.04]],3,8,1,!0));let y=(g,P,k)=>[Math.sin(g)*P*w,k,Math.cos(g)*P];D.add(C.end,b,new ie(1,10,7),[w*.03,0,-.03],[0,0,0],[.066,.088,.08]);for(let g=0;g<4;g++){let P=.063-g*.042,k=.079-Math.abs(g-1.2)*.004;D.add(C.end,b,Je([y(1.75,k,P),y(.95,k+.012,P),y(.2,k+.002,P),y(-.55,k+.002,P),y(-1.25,k-.006,P)],5,5,V=>{let et=.0245*Math.pow(Math.max(0,1-Math.pow(Math.abs(V*2-1),5)),.5);return[et,et]}))}D.add(C.end,b,Je([[w*.02,.035,-.08],[-w*.045,.06,-.065],[-w*.08,.075,-.005],[-w*.06,.08,.055]],5,6,g=>{let P=.029*Math.pow(Math.max(0,1-Math.pow(Math.abs(g*2-1),5)),.5);return[P,P]}))}D.add(s,_,new ie(1,12,7),[0,-.01,0],[0,0,0],[.215,.11,.15]);for(let C of[i.rightLeg,i.leftLeg])D.add(C.top,_,zn([[.02,-.44],[.072,-.4],[.078,-.32],[.093,-.1],[.09,0],[.02,.08]],6,10,1,!0)),D.add(C.mid,_,zn([[.06,-.3],[.07,-.12],[.074,0],[.03,.065]],5,10,1,!0)),D.add(C.mid,v,zn([[.066,-.36],[.07,-.28],[.086,-.17],[.094,-.13]],4,10)),D.add(C.mid,I,zn([[.092,-.165],[.102,-.14],[.098,-.112],[.076,-.108]],2,10)),D.add(C.end,v,new ie(.074,8,6),[0,0,0]),D.add(C.end,v,Je([[0,-.018,-.095],[0,-.012,-.03],[0,-.016,.07],[0,-.024,.15],[0,-.004,.215],[0,.045,.24]],8,8,w=>{let L=Math.sqrt(Math.min(1,w/.12))*Math.pow(1-w,.42);return[.092*L,Le(.066,.05,w)*L]})),D.add(C.end,I,Je([[0,-.066,-.105],[0,-.066,0],[0,-.066,.1],[0,-.06,.185]],6,8,w=>[.09*(Math.sqrt(Math.sin(Math.min(1,w*.95+.05)*Math.PI))*(.9+.15*Math.sin(w*3))),.014]));let tt=Y1(d);t.add(s,tt.clothMesh,M),t.add(s,tt.trimMesh,S);for(let C of[tt.clothMesh,tt.trimMesh])C.boundingSphere=new Jn(new U(0,-.2,0),1);return D.build((C,w,L)=>t.add(C,w,L)),C=>{let{time:w,stride:L,step:y,hurt:g}=C;tt.move(i.leftLeg,i.rightLeg,w,y);let P=Math.max(-i.leftLeg.top.rotation.x,-i.rightLeg.top.rotation.x,0);X.rotation.x=-P*.85-n.rotation.x+Math.sin(w*2.3)*.03,X.rotation.z=Math.sin(w*1.9+1)*.05+Math.sin(L)*y*.12,yt.rotation.x=Math.sin(L*2)*y*.08;let k=Math.sin(w*1.7)*.012+Math.sin(L)*y*.035,V=y*.05-g*.05;for(let et of Pt)et(k,0,Math.sin(w*2.1)*.006+g*.06);_t&&_t(k*2.2,Math.sin(w*2.6)*.012+Math.abs(Math.sin(L))*y*.07-g*.05,-V)}};var Z1={fighter:T0,wizard:F0,cleric:b0,rogue:I0};function $1(i){let t=2166136261;for(let e of i)t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0}function O0(i,t,e,{hero:n,weapon:s}){if(n==="paper")return m0(i,t,e,s);let r=jh(t),o=new le,a=new le;o.add(a);let c=y0(a),{kit:l,flash:h}=x0(r,Is($1(i.id+i.name)),()=>Qh(i.name,r)),u=Z1[n](c,l),d=new Bn().setFromObject(a).max.y,f=Ls(s)?nu(s,r):null;c.rightArm.end.add(f?.weapon??iu(s,r));let p=s==="bow"||s==="crossbow";return i.ac>=14&&n!=="wizard"&&!p&&c.leftArm.end.add(tu(r)),o.scale.setScalar(e),{root:o,body:a,sword:c.rightArm.end,shield:c.leftArm.end,legs:[],weapon:s,ammo:f?.ammo??null,flash:h,color:r,height:d*e,pose:b=>{v0(c,b),u&&u(b)}}}var kn=Math.PI*2,$t=(i,t)=>i+Math.random()*(t-i),Ke=(i,t={})=>new Ee({color:i,roughness:.95,...t}),fu=i=>new _n({color:i});function B0(i,t){let e=createEl("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Zi(e);return n.colorSpace=rn,n.anisotropy=4,n}var pu=class{constructor(t,e,n){this.scene=t;this.radius=e;this.calm=n;this.updaters=[];this.edge=e+2.6}light(t,e,n,s,r){this.scene.add(new fo(t,e,n));let o=new bs(s,r),a=this.radius+4;o.position.set(6,14,7),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:40}),o.shadow.normalBias=.03,this.scene.add(o)}sky(t,e,n,s){let r=new ie(90,32,24),{position:o}=r.attributes,a=new Float32Array(o.count*3),[c,l,h]=[t,e,n].map(f=>new Bt(f)),u=new Bt;for(let f=0;f<o.count;f++){let p=o.getY(f)/90;u.copy(l).lerp(p>0?c:h,Math.min(1,Math.abs(p)*1.9)),u.toArray(a,f*3)}r.setAttribute("color",new Ge(a,3));let d=new _n({vertexColors:!0,side:cn,fog:!1});this.scene.add(new Ce(r,d)),s&&(this.scene.fog=new sr(l,...s))}floor(t,e=!1){let n=Ke(16777215,{map:B0(1024,t),transparent:e}),s=new Ce(new no(this.edge,72),n);s.rotation.x=-Math.PI/2,s.receiveShadow=!0,this.scene.add(s)}ground(t,e=0){let n=new Ji(.01,85,72,48),{position:s}=n.attributes;for(let o=0;o<s.count&&e;o++){let a=s.getX(o),c=s.getY(o),l=Math.min(1,Math.max(0,(Math.hypot(a,c)-this.edge)/14)),h=1+Math.sin(a*.21+1)*Math.cos(c*.17)+.4*Math.sin(a*.4+c*.33);s.setZ(o,l*Math.max(0,h)*e)}n.computeVertexNormals();let r=new Ce(n,Ke(t));r.rotation.x=-Math.PI/2,r.position.y=-.06,r.receiveShadow=!0,this.scene.add(r)}around(t,e,n,s=()=>({})){return Array.from({length:t},(r,o)=>{let a=(o+$t(-.4,.4))/t*kn*(t>24?7:1),c=$t(e,n);return{x:Math.cos(a)*(this.edge+c),y:0,z:Math.sin(a)*(this.edge+c),turn:$t(0,kn),...s(c)}})}scatter(t,e,n,s,r=0){let o=new Ii(t,e,n.length),a=new Ye,c=new Bt;return n.forEach(({x:l,y:h,z:u,turn:d=0,scale:f=1},p)=>{let[b,m,x]=typeof f=="number"?[f,f,f]:f;a.position.set(l,h+r*m,u),a.rotation.set(0,d,0),a.scale.set(b,m,x),a.updateMatrix(),o.setMatrixAt(p,a.matrix),s&&o.setColorAt(p,c.set(s[p%s.length]))}),o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,this.scene.add(o),o}audience(t){let e=t.flatMap(({away:o,y:a,count:c},l)=>Array.from({length:c},(h,u)=>({angle:u/c*kn+l*.06,r:this.edge+o,y:a}))),n=new Ii(new be(.42,.56,.05),Ke(16777215),e.length),s=new Bt;e.forEach((o,a)=>n.setColorAt(a,s.setHSL(Math.random(),.25,$t(.42,.64)))),n.frustumCulled=!1,this.scene.add(n);let r=new Ye;this.updaters.push((o,a)=>{e.forEach(({angle:c,r:l,y:h},u)=>{let d=Math.abs(Math.sin(o*7+u*1.9))*a*.4;r.position.set(Math.cos(c)*l,h+.3+d,Math.sin(c)*l),r.rotation.set(0,-c-Math.PI/2,Math.sin(o*2+u)*.08),r.updateMatrix(),n.setMatrixAt(u,r.matrix)}),n.instanceMatrix.needsUpdate=!0})}motes(t,e,n,s,r,o=1){let a=this.edge+7,c=Array.from({length:t},()=>[$t(-a,a),$t(0,s),$t(-a,a)]),l=new ye,h=new Ge(new Float32Array(t*3),3);l.setAttribute("position",h);let u=new Yi(l,H0(e,n,o));u.frustumCulled=!1,this.scene.add(u);let d=(f,p,b)=>p+((f-p)%(b-p)+b-p)%(b-p);this.updaters.push(f=>{c.forEach(([p,b,m],x)=>{let M=Math.sin(f*.9+x)*.5;h.setXYZ(x,d(p+r[0]*f+M,-a,a),d(b+r[1]*f+M*.3,.05,s),d(m+r[2]*f+Math.cos(f*.7+x*2)*.5,-a,a))}),h.needsUpdate=!0})}lamps(t,e,n,s,r,o=!1){for(let a=0;a<t;a++){let c=a/t*kn+.3,l=this.edge+e,h=new go(s[a%s.length],r,12,1.8);if(h.position.set(Math.cos(c)*l,n,Math.sin(c)*l),this.scene.add(h),this.calm)continue;let u=a*2.1;this.updaters.push(d=>{h.intensity=r*(o?1+Math.sin(d*1.3+u)*.25:1+Math.sin(d*11+u)*.12+Math.sin(d*23+u*3)*.08)})}}add(t,e,n,s,r){let o=new Ce(t,e);return o.position.set(n,s,r),this.scene.add(o),o}};function H0(i,t,e=1){let n=B0(32,s=>{let r=s.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,"#fff"),r.addColorStop(.4,"rgba(255,255,255,.8)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,32,32)});return new qi({color:i,size:t,map:n,transparent:!0,opacity:e,depthWrite:!1,fog:!1})}function z0(i,t,e=.86){let n=t/2,s=i.createRadialGradient(n,n,n*e,n,n,n);s.addColorStop(0,"#000"),s.addColorStop(1,"transparent"),i.globalCompositeOperation="destination-in",i.fillStyle=s,i.fillRect(0,0,t,t),i.globalCompositeOperation="source-over"}function Rr(i,t,e,n=9,s=.36){i.strokeStyle=e,i.lineWidth=n,i.beginPath(),i.arc(t/2,t/2,t*s,0,kn),i.stroke()}function Ar(i,t,e,n,s,r){for(let o=0;o<e;o++)i.fillStyle=n(),i.beginPath(),i.ellipse($t(0,t),$t(0,t),$t(s,r),$t(s,r)*.6,$t(0,3),0,kn),i.fill()}function k0(i,t){return(e,n)=>{e.fillStyle=i,e.fillRect(0,0,n,n),e.save(),e.translate(n/2,n/2);let s=8,r=n/2/s;for(let o=0;o<s;o++){let a=Math.max(6,o*7),c=Math.random()*6,l=3/Math.max(r,o*r);for(let h=0;h<a;h++){let u=c+h/a*kn,d=c+(h+1)/a*kn;e.fillStyle=t(),e.beginPath(),e.arc(0,0,(o+1)*r-2,u+l,d-l),e.arc(0,0,o*r+2,d-l,u+l,!0),e.fill()}}e.restore()}}function J1(i){let{scene:t,edge:e,radius:n}=i,s=new Bt(1643560);t.background=s,t.fog=new sr(s,n*3+8,n*6+22),i.light(11840746,7031864,2,16773336,2.2);let r=k0("#4d4258",()=>`hsl(${$t(28,42)} ${$t(14,22)}% ${$t(50,61)}%)`);i.floor((l,h)=>{r(l,h),Rr(l,h,"rgba(150,50,45,.6)")});let o=Ke(7103097),a=Ke(4143180),c=Ke(6116459,{side:Se});i.add(new oe(e,e,.9,72,1,!0),c,0,.45,0).receiveShadow=!0;for(let l=0;l<3;l++){let h=e+l*1.3,u=i.add(new Ji(h,h+1.32,72),l%2?o:a,0,.9+l*.55,0);u.rotation.x=-Math.PI/2,i.add(new oe(h+1.3,h+1.3,.55,72,1,!0),c,0,1.18+l*.55,0)}for(let l=0;l<6;l++){let h=l/6*kn+.3,[u,d]=[Math.cos(h)*(e+.1),Math.sin(h)*(e+.1)];i.add(new oe(.26,.34,2.3,10),o,u,1.15,d).castShadow=!0,i.add(new Ze(.2,.62,8),fu(16753204),u,2.62,d)}i.lamps(6,-.5,2.9,[16747066],22),i.audience([0,1,2].map(l=>({away:.65+l*1.3,y:.9+l*.55,count:54})))}function K1(i){let{radius:t}=i;i.sky(5017540,12573108,7180624,[t*3+12,t*5+48]),i.light(14216447,5995068,1.7,16773316,2.5),i.ground(6064700,.5),i.floor((h,u)=>{h.fillStyle="#8a6f47",h.fillRect(0,0,u,u),Ar(h,u,1500,()=>`hsl(${$t(28,40)} ${$t(26,40)}% ${$t(34,48)}%)`,4,22),Ar(h,u,900,()=>`hsl(${$t(80,105)} 42% ${$t(28,42)}%)`,2,9),Ar(h,u,220,()=>`hsl(${$t(18,42)} 70% ${$t(42,56)}%)`,3,7),Rr(h,u,"rgba(238,226,190,.45)",7),z0(h,u,.76)},!0);let e=h=>({scale:.55+h*.055+$t(0,.2)}),n=i.around(64,2.2,24,e),s=Ke(7031343);i.scatter(new oe(.16,.24,1.3,7),s,n,void 0,.6);let r=Ke(16777215,{flatShading:!0}),o=[3107642,3898690,2578746,4885061];i.scatter(new Ze(1.25,1.7,8),r,n,o,1.8),i.scatter(new Ze(.98,1.5,8),r,n,o,2.7),i.scatter(new Ze(.65,1.3,8),r,n,o,3.5);let a=i.around(20,3,20,e);i.scatter(new oe(.2,.32,2,7),s,a,void 0,.9),i.scatter(new Di(1.5,1),r,a,[7315261,9021503,13208117,5935427],2.8),i.scatter(new Ze(.07,.42,4),Ke(8368202),i.around(420,-.7,9,()=>({scale:$t(.6,1.4)})),void 0,.18);let c=i.around(22,-.5,1.2,()=>({scale:$t(.7,1.7)}));i.scatter(new oe(.06,.08,.24,7),Ke(15919317),c,void 0,.12),i.scatter(new ie(.18,12,6,0,kn,0,Math.PI/2),Ke(13778991),c,[13778991,14714415],.22);let l=i.around(16,.9,1.7,()=>({scale:$t(.8,1.2)}));i.scatter(new oe(.42,.5,.45,10),s,l,void 0,.2),i.motes(70,16773792,.2,4.5,[.25,.08,.1],.9),i.audience([{away:.6,y:0,count:38},{away:1.9,y:.05,count:40}])}function j1(i){let{radius:t,edge:e}=i;i.sky(4888534,16047278,14463347,[t*3+14,t*5+52]),i.light(16773849,13209422,1.35,16772546,2.7),i.ground(14659690,2),i.floor((c,l)=>{c.fillStyle="#e0b471",c.fillRect(0,0,l,l),c.lineWidth=5;for(let h=-40;h<l;h+=26){c.strokeStyle=`rgba(${Math.random()>.5?"255,226,165":"176,124,62"},.35)`,c.beginPath();for(let u=0;u<=l;u+=32)c.lineTo(u,h+Math.sin(u*.013+h*.02)*20);c.stroke()}Ar(c,l,260,()=>`hsl(33 ${$t(30,45)}% ${$t(42,60)}%)`,2,6),Rr(c,l,"rgba(140,72,40,.55)",9),z0(c,l)},!0);let n=Ke(16777215,{flatShading:!0}),s=[14264422,13211479,14858620],r=i.around(9,.5,.9,()=>({scale:[1,$t(.35,1.15),1]}));i.scatter(new oe(.34,.4,2.4,9),n,r,s,1.2),i.scatter(new be(1.1,.35,1.1),n,r.map(c=>({...c,scale:1})),s,.15),i.scatter(new lr(.5),n,i.around(34,.6,14,()=>({scale:$t(.3,1.5)})),s,.2);let o=Ke(5212746),a=i.around(17,2.4,13,()=>({scale:$t(.7,1.25)}));i.scatter(new Hn(.26,1.7,4,10),o,a,void 0,1.1);for(let c of[-1,1]){let l=new Hn(.15,.5,4,8).rotateZ(Math.PI/2).translate(c*.42,c*.18,0),h=new Hn(.15,.6,4,8).translate(c*.72,.36+c*.18,0);i.scatter(l,o,a,void 0,1.1),i.scatter(h,o,a,void 0,1.1)}for(let[c,l]of[[.4,15],[.75,10],[2.7,12],[4.4,17]]){let h=i.add(new Ze(l,l*.85,4),Ke(14066270,{flatShading:!0}),Math.cos(c)*(e+38),l*.35,Math.sin(c)*(e+38));h.rotation.y=c}i.motes(150,16771e3,.13,3.2,[2.6,.05,.9],.65),i.audience([{away:1.3,y:.05,count:44},{away:2.5,y:.3,count:46}])}function Q1(i){let{scene:t,edge:e}=i;i.sky(461344,3289199,658470),i.light(11122431,3880304,1.9,14673663,2.4),i.floor((l,h)=>{let u=l.createRadialGradient(h/2,h/2,0,h/2,h/2,h/2);u.addColorStop(0,"#6a6fc0"),u.addColorStop(1,"#33366f"),l.fillStyle=u,l.fillRect(0,0,h,h),Ar(l,h,420,()=>`rgba(255,255,255,${$t(.2,.9)})`,1,3);for(let d=0;d<9;d++){let[f,p]=[$t(180,h-180),$t(180,h-180)];for(let b=0;b<5;b++){let[m,x]=[f+$t(-90,90),p+$t(-90,90)];l.strokeStyle="rgba(214,222,255,.4)",l.lineWidth=3,l.beginPath(),l.moveTo(f,p),l.lineTo(m,x),l.stroke(),l.fillStyle="#fff6cf",l.beginPath(),l.arc(m,x,7,0,kn),l.fill(),[f,p]=[m,x]}}Rr(l,h,"rgba(255,226,150,.75)",7),Rr(l,h,"rgba(255,226,150,.9)",14,.488)});let n=Ke(4867456,{flatShading:!0});i.add(new oe(e,e*.93,.7,40,1,!0),n,0,-.36,0),i.add(new oe(e*.93,.6,e*.8,14,3),n,0,-.7-e*.4,0);let s=(l,h,u)=>{let d=new Float32Array(l*3),f=new U;for(let m=0;m<l;m++)f.randomDirection().multiplyScalar($t(62,84)).toArray(d,m*3);let p=new ye;p.setAttribute("position",new Ge(d,3));let b=new Yi(p,H0(u,h));t.add(b),i.updaters.push(m=>b.rotation.y=m*.006)};s(1300,.85,16777215),s(300,1.6,12570879),s(100,2.1,16769958),i.add(new ie(6,32,24),fu(16774095),-48,7,-40),i.add(new ie(3.4,28,20),Ke(14256746,{emissive:5909538}),50,5,26),i.add(new Ji(4.4,6.4,48),new _n({color:15320988,side:Se,transparent:!0,opacity:.7}),50,5,26).rotation.set(1.25,.3,0);let o=Ke(13225461,{emissive:2894940}),a=i.around(26,1.4,2.3).flatMap(l=>[-.8,0,.8].map((h,u)=>({...l,x:l.x+Math.cos(l.turn??0)*h,z:l.z+Math.sin(l.turn??0)*h,y:-.35,scale:[1.1,u===1?.62:.42,.95]})));i.scatter(new ie(.9,14,10),o,a);let c=i.around(30,7,34,()=>({y:$t(-9,-2),scale:[$t(2,5),$t(.6,1.2),$t(1.5,3)]}));if(i.scatter(new ie(.9,12,8),o,c),!i.calm)for(let l=0;l<3;l++){let h=i.add(new oe(.02,.13,5,6),fu(16777215),0,-99,0),u=l*2.3;h.quaternion.setFromUnitVectors(new U(0,-1,0),new U(-Math.sin(u),-.45,Math.cos(u)).normalize()),i.updaters.push(d=>{let f=(d+l*2.4)%7/.9;h.visible=f<1;let p=f*40-20;h.position.set(Math.cos(u)*48-Math.sin(u)*p,9-p*.45,Math.sin(u)*48+Math.cos(u)*p)})}i.motes(60,16771760,.16,5,[.1,.25,.1],.9),i.audience([{away:1.7,y:.12,count:50}])}function tv(i){let{radius:t,edge:e}=i;i.sky(525837,2234926,1182744,[t*2+12,t*4+34]),i.light(10326985,6044202,1.75,14999807,1.7),i.ground(4931922,1.4);let n=k0("#2c2533",()=>`hsl(${$t(255,285)} ${$t(7,13)}% ${$t(36,47)}%)`);i.floor((u,d)=>{n(u,d),Ar(u,d,300,()=>`rgba(20,14,26,${$t(.15,.4)})`,4,20),Rr(u,d,"rgba(110,240,225,.6)",7)});let s=new _n({color:16738847});i.add(new Ji(e-.02,e+1.1,72),s,0,-.02,0).rotation.x=-Math.PI/2;let r=new Bt(16747051),o=new Bt(14828559);i.updaters.push(u=>s.color.lerpColors(o,r,.5+Math.sin(u*1.6)*.5));let a=Ke(16777215,{flatShading:!0}),c=[5918307,4866132,6969968],l=i.around(74,2.8,24,u=>({scale:[$t(.7,1.5),.5+u*.075+$t(0,.5),$t(.7,1.5)]}));if(i.scatter(new Ze(.75,3,7),a,l,c,1.4),i.scatter(new lr(.6),a,i.around(40,1.4,12,()=>({scale:$t(.5,1.8)})),c,.2),[5566688,12610559,7052287].forEach(u=>{let d=Ke(u,{emissive:u,emissiveIntensity:.75,roughness:.25,flatShading:!0}),f=i.around(9,1.5,6).flatMap(p=>[0,1,2].map(()=>({...p,x:p.x+$t(-.4,.4),z:p.z+$t(-.4,.4),turn:$t(0,kn),scale:[1,$t(1.4,4),1]})));i.scatter(new hi(.26),d,f,void 0,.2)}),i.lamps(6,1,1.6,[5566688,16742960,12610559],24,!0),!i.calm){let u=Ke(1709088,{side:Se});for(let d=0;d<7;d++){let f=new le,p=[-1,1].map(x=>{let M=new ye;M.setAttribute("position",new Yt([0,0,-.14,x*.62,.08,-.05,0,0,.2],3)),M.computeVertexNormals();let E=new Ce(M,u);return f.add(E),E});i.scene.add(f);let b=e+$t(-1,4),m=$t(.35,.6);i.updaters.push(x=>{let M=x*m+d*.9;f.position.set(Math.cos(M)*b,3.6+Math.sin(x*1.3+d)*.7,Math.sin(M)*b),f.rotation.y=-M,p.forEach((E,S)=>E.rotation.z=Math.sin(x*17+d)*.7*(S?1:-1))})}}i.motes(90,16751173,.14,5,[.1,.7,.1],.9),i.audience([{away:1.7,y:.05,count:46},{away:2.9,y:.25,count:46}])}var ev={colosseum:J1,woods:K1,desert:j1,sky:Q1,underground:tv};function G0(i,t,e,n){let s=new pu(t,e,n);return ev[i](s),{update:(r,o)=>s.updaters.forEach(a=>a(r,o))}}var sl=500,mu=new Bt(15984584),V0=new Bt(16760900),gu=.28,Gn=i=>Math.min(1,Math.max(0,i)),Ho=i=>i*i*(3-2*i),Cr=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),nv=(i,t,e,n)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*(1-Math.exp(-e*n));function W0(i){i.traverse(t=>{if(t instanceof Ii&&t.dispose(),t instanceof es&&t.dispose(),!(t instanceof Ce||t instanceof Yi))return;let{geometry:e,material:n}=t;e.dispose();for(let s of Array.isArray(n)?n:[n])(s instanceof Ee||s instanceof qi)&&s.map?.dispose(),s.dispose()})}var rl=class{constructor(t,e,n){this.container=t;this.battle=e;this.options=n;this.scene=new $r;this.camera=new mn(42,1,.1,200);this.projectiles=[];this.cheer=0;this.bits=Array.from({length:sl},()=>({pos:new U(0,-10,0),vel:new U,rot:new xn,life:0,size:0,gravity:9}));this.nextBit=0;this.popups=[];this.raf=0;this.last=0;this.time=0;this.started=0;this.resolved=0;this.ended=!1;this.shake=0;this.orbit=Math.random()*Math.PI*2;this.focus=new U(0,1,0);this.confettiAt=0;this.disposed=!1;this.frame=t=>{if(this.disposed)return;if(!this.container.isConnected&&this.last)return this.dispose();this.raf=this.win.requestAnimationFrame(this.frame);let e=this.last?Math.min(1,(t-this.last)/1e3):0;this.last=t;let n=Math.max(1,Math.ceil(e/.05));for(let s=0;s<n;s++)this.step(e/n);this.renderer.render(this.scene,this.camera),this.drawOverlay(),!this.ended&&this.time>=this.battle.duration&&(this.ended=!0,this.options.onEnd())};this.dummy=new Ye;this.projected=new U;this.win=t.ownerDocument.defaultView??window,this.calm=this.win.matchMedia("(prefers-reduced-motion: reduce)").matches,this.renderer=new Yc({antialias:!0}),this.renderer.setPixelRatio(Math.min(2,this.win.devicePixelRatio)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ss,this.renderer.toneMapping=_o,this.renderer.toneMappingExposure=1.15,this.renderer.domElement.className="nb-canvas",t.append(this.renderer.domElement),this.overlay=t.createDiv({cls:"nb-overlay"});let s=e.fighters.length;this.radius=Math.min(8.5,1.9+s*.42),this.distance=11+this.radius*1.9,this.world=G0(n.arena,this.scene,this.radius,this.calm),this.buildStage(),this.actors=e.fighters.map((r,o)=>this.buildActor(o)),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(t),this.resize(),this.raf=this.win.requestAnimationFrame(this.frame)}skip(){if(this.ended)return;let{events:t,fightEnd:e}=this.battle;for(;this.resolved<t.length;)this.impact(t[this.resolved++],!0);this.started=t.length;for(let n of this.actors)n.action=null,n.model.ammo&&(n.model.ammo.visible=!0);for(let{mesh:n}of this.projectiles)n.visible=!1;this.time=Math.max(this.time,e+.8)}dispose(){this.disposed||(this.disposed=!0,this.win.cancelAnimationFrame(this.raf),this.observer.disconnect(),W0(this.scene),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove(),this.overlay.remove())}buildStage(){let{scene:t}=this,e=new bs(16774374,1.3);e.position.set(0,1,3),e.target.position.set(0,0,-5),this.camera.add(e,e.target),t.add(this.camera),this.particles=new Ii(new an(1,.7),new _n({side:Se}),sl);for(let n=0;n<sl;n++)this.particles.setColorAt(n,mu);this.particles.frustumCulled=!1,t.add(this.particles)}buildActor(t){let{fighters:e}=this.battle,n=e[t],s=Math.max(...e.map(h=>h.hp)),r=.82+.36*Math.sqrt(n.hp/s),o=O0(n,t,r,a0(n,t,this.options.characters,this.options.weapons));this.scene.add(o.root);let a=t/e.length*Math.PI*2,c=this.overlay.createDiv({cls:"nb-label"});c.createDiv({cls:"nb-label-name",text:n.name});let l=c.createDiv({cls:"nb-hp"}).createDiv({cls:"nb-hp-fill"});return{model:o,angle:a,label:c,bar:l,pos:new U(Math.cos(a),0,Math.sin(a)).multiplyScalar(this.radius+1.5),velocity:new U,facing:Math.atan2(-Math.cos(a),-Math.sin(a)),hp:n.hp,alive:!0,opponent:-1,action:null,struckAt:-9,dodgedAt:-9,diedAt:-1,spin:new U,stride:Math.random()*6}}resize(){let{clientWidth:t,clientHeight:e}=this.container;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}step(t){this.time+=t;let{events:e}=this.battle;for(;this.started<e.length&&e[this.started].start<=this.time;)this.begin(e[this.started++]);for(;this.resolved<e.length&&e[this.resolved].impact<=this.time;)this.impact(e[this.resolved++]);this.spreadOut(t),this.actors.forEach((n,s)=>n.alive?this.animate(n,s,t):this.fall(n,t)),this.moveProjectiles(),this.animateWorld(t),this.moveCamera(t)}begin(t){let e=this.actors[t.attacker],n=t.impact-t.start,s=t.impact-Math.min(n*.5,.42);e.action={event:t,from:e.pos.clone(),launch:s,launched:!1},e.opponent=t.target,this.actors[t.target].opponent=t.attacker}impact(t,e=!1){let n=this.actors[t.target],s=this.actors[t.attacker],r=n.pos.clone().setY(n.model.height*.6),o=n.pos.clone().sub(s.pos).setY(0);if(o.lengthSq()<.001&&o.set(1,0,0),o.normalize(),t.hit&&(n.hp=t.hpAfter,n.bar.style.width=`${100*t.hpAfter/this.battle.fighters[t.target].hp}%`,n.bar.classList.toggle("is-low",n.hp/this.battle.fighters[t.target].hp<.35)),t.kill&&(n.alive=!1,n.action=null,n.label.classList.add("is-dead"),n.diedAt=this.time,n.velocity.copy(o).multiplyScalar(4.5).setY(5),n.spin.set(6+Math.random()*4,Math.random()*6-3,Math.random()*8-4),e&&(n.model.root.visible=!1)),this.options.onEvent(t),!e){if(t.kind==="clash"&&Ls(s.model.weapon)){this.burst(r,14,V0,.07,5),n.velocity.addScaledVector(o,3);return}if(t.kind==="clash"){this.burst(r.lerp(s.pos.clone().setY(1.1),.5),14,V0,.07,5),n.velocity.addScaledVector(o,3),s.velocity.addScaledVector(o,-3);return}if(!t.hit){n.dodgedAt=this.time,this.popup(r,"miss","is-miss");return}n.struckAt=this.time,n.velocity.addScaledVector(o,t.crit?6:3.5),this.popup(r,`${t.crit?"CRIT ":""}\u2212${t.damage}`,t.crit?"is-crit":"is-hit"),this.burst(r,t.crit?22:9,mu,.13,4),this.shake=Math.max(this.shake,t.kill?.3:t.crit?.22:.05),t.kill&&(this.burst(r,34,mu,.2,5.5),this.burst(r,16,n.model.color,.17,6),this.cheer=1)}}spreadOut(t){let e=this.actors.filter(r=>r.alive).sort((r,o)=>r.angle-o.angle);if(e.length<2)return;let n=Math.PI*2/e.length,s=e.reduce((r,o,a)=>r+o.angle-a*n,0)/e.length;e.forEach((r,o)=>r.angle=Cr(r.angle,s+o*n,1.6,t)+t*.1)}ringRadius(){let t=this.actors.reduce((e,n)=>e+(n.alive?1:0),0);return Math.min(this.radius,1.05+t*.44)}animate(t,e,n){let{model:s}=t,r=this.time,o=t.pos.clone(),a=e===this.battle.winner&&this.resolved===this.battle.events.length,c=0,l=0,h=this.actors[t.opponent]?.alive?this.actors[t.opponent].pos:null,u=t.action,d=Ls(s.weapon);if(u){let{event:E,from:S}=u,I=this.actors[E.target];if(h=I.pos,d)c=this.aimAndShoot(t,I,u),r>E.impact+gu&&(t.action=null);else if(r<E.impact){let v=Gn((r-E.start)/(E.impact-E.start)),_=S.clone().sub(I.pos).setY(0);_.lengthSq()<.001&&_.set(1,0,0);let T=.95*(s.root.scale.x+I.model.root.scale.x)*.72,F=I.pos.clone().addScaledVector(_.normalize(),T);t.pos.lerpVectors(S,F,Ho(Gn(v*1.1))),t.velocity.set(0,0,0),l=Math.sin(Math.PI*Gn(v*1.1))*(E.crit||E===this.battle.events.at(-1)?1.3:.4),c=v<.8?-1.1*Ho(v/.8):-1.1+2.9*((v-.8)/.2)}else c=1.8*(1-Gn((r-E.impact)/gu)),r>E.impact+gu&&(t.action=null)}if(!u||d||r>=u.event.impact){let E=a?0:this.ringRadius(),S=Gn(r/this.battle.introEnd),I=new U(Math.cos(t.angle),0,Math.sin(t.angle));I.multiplyScalar(E+(1-Ho(S))*(this.radius+1.5-E));let v=u&&!d?0:a?2:3.2;t.pos.x=Cr(t.pos.x,I.x,v,n),t.pos.z=Cr(t.pos.z,I.z,v,n),t.pos.addScaledVector(t.velocity,n),t.velocity.multiplyScalar(Math.exp(-7*n))}if(t.pos.y=0,a){let E=r-this.battle.fightEnd;l=Math.abs(Math.sin(E*5))*.55,c=-.5+Math.sin(E*5)*.25,h=this.camera.position}let f=h??new U;t.facing=nv(t.facing,Math.atan2(f.x-t.pos.x,f.z-t.pos.z),12,n);let p=n>0?o.distanceTo(t.pos)/n:0;t.stride+=n*Math.min(22,3+p*4);let b=Math.min(.9,p*.25),m=Gn(1-(r-t.struckAt)/.35),x=Math.sin(Math.PI*Gn((r-t.dodgedAt)/.4)),M=Math.sin(r*3+e*1.7);s.root.position.set(t.pos.x,0,t.pos.z),s.root.rotation.y=t.facing,s.body.position.set(x*.5,l+Math.abs(Math.sin(t.stride))*b*.09,0),s.body.rotation.set(.05+Math.min(.25,p*.03)-m*.55,0,M*.035-x*.4),s.body.scale.set(1+m*.12,1-m*.14+M*.012,1),s.pose?s.pose({time:r+e*.6,stride:t.stride,step:b,swing:c,ranged:d&&!a,hurt:m}):(s.legs[0].rotation.x=Math.sin(t.stride)*b,s.legs[1].rotation.x=-Math.sin(t.stride)*b,s.sword.rotation.set((d&&!a?.08:.35)+c,0,.12+M*.05),s.shield.rotation.x=-m*.4);for(let E of s.flash)E.emissive.setRGB(m*.85,m*.06,m*.04)}aimAndShoot(t,e,n){let{event:s,launch:r}=n,{model:o}=t,a=this.time,c=o.weapon==="wand";if(a<r){let h=Ho(Gn((a-s.start)/Math.max(.01,r-s.start)));return o.ammo&&(o.ammo.visible=!0,c?o.ammo.scale.setScalar(1+h*1.1):o.ammo.position.z=-.3*h),c?-.7*h:-.1*h}if(!n.launched){n.launched=!0,o.ammo&&(o.ammo.visible=!1);let h=o.sword.localToWorld(new U(0,c?1:.1,c?0:.4)),u=eu(o.weapon,o.color);u.scale.setScalar(s===this.battle.events.at(-1)?1.5:1.15),this.scene.add(u);let d=s.kind==="attack"&&!s.hit;this.projectiles.push({mesh:u,from:h,target:e,launch:r,impact:s.impact,wide:d?(s.target%2?1:-1)*1.1:0,trail:c?o.color:null})}let l=a-r;return l>.35&&o.ammo&&(o.ammo.visible=!0,o.ammo.position.z=0,c&&o.ammo.scale.setScalar(1)),c?.9*(1-Gn(l/.4)):-.3*(1-Gn(l/.25))}moveProjectiles(){this.projectiles=this.projectiles.filter(t=>{let e=(this.time-t.launch)/Math.max(.01,t.impact-t.launch);if(e>=(t.wide?1.9:1))return t.mesh.removeFromParent(),W0(t.mesh),!1;let n=t.target.pos.clone().setY(t.target.model.height*.52),s=new U(n.z-t.from.z,0,t.from.x-n.x).normalize();n.addScaledVector(s,t.wide);let r=t.from.clone().lerp(n,e);return r.y+=Math.sin(Math.PI*Math.min(1,e))*.35,t.mesh.position.copy(r),t.mesh.lookAt(n.clone().sub(t.from).add(r)),t.trail&&this.burst(r,1,t.trail,.11,.5,.5),!0})}fall(t,e){let{root:n,body:s}=t.model;if(!n.visible)return;let r=this.time-t.diedAt;t.velocity.y-=13*e,t.pos.addScaledVector(t.velocity,e),t.pos.y<0&&(t.pos.y=0,t.velocity.multiplyScalar(.35).setY(0),t.spin.multiplyScalar(.2)),n.position.copy(t.pos),s.rotation.x-=t.spin.x*e,s.rotation.y+=t.spin.y*e,s.rotation.z+=t.spin.z*e;let o=Gn(1-r/.5);for(let a of t.model.flash)a.emissive.setRGB(o,o*.15,o*.05);s.scale.setScalar(Math.max(.001,1-Ho(Gn((r-.35)/.75)))),r>1.15&&(n.visible=!1,this.burst(t.pos.clone().setY(.4),14,t.model.color,.14,3))}burst(t,e,n,s,r,o=9){for(let a=0;a<e;a++){let c=this.bits[this.nextBit];c.pos.copy(t),c.vel.randomDirection().multiplyScalar(r*(.4+Math.random()*.7)),c.vel.y=Math.abs(c.vel.y)+1.2,c.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),c.life=1.1+Math.random()*1.2,c.size=s*(.6+Math.random()*.8),c.gravity=o,this.particles.setColorAt(this.nextBit,n),this.nextBit=(this.nextBit+1)%sl}this.particles.instanceColor&&(this.particles.instanceColor.needsUpdate=!0)}popup(t,e,n){let s=this.overlay.createDiv({cls:`nb-popup ${n}`,text:e});this.popups.push({el:s,at:t.clone().setY(t.y+.5),born:this.time})}animateWorld(t){let{dummy:e,time:n}=this,s=this.resolved===this.battle.events.length;if(this.cheer=s?1:Cr(this.cheer,0,1.4,t),this.world.update(n,this.cheer),s&&n>this.confettiAt&&n<this.battle.duration+4){this.confettiAt=n+.16;let r=new U((Math.random()-.5)*5,4.4,(Math.random()-.5)*5);this.burst(r,7,new Bt().setHSL(Math.random(),.85,.6),.14,1.6,2.4)}this.bits.forEach((r,o)=>{r.life>0&&(r.life-=t,r.vel.y-=r.gravity*t,r.vel.multiplyScalar(Math.exp(-1.1*t)),r.pos.addScaledVector(r.vel,t),r.pos.y<.03?(r.pos.y=.03,r.vel.set(0,0,0)):(r.rot.x+=t*7,r.rot.z+=t*5)),e.position.copy(r.pos),e.rotation.copy(r.rot),e.scale.setScalar(r.life>0?r.size*Math.min(1,r.life*2.5):0),e.updateMatrix(),this.particles.setMatrixAt(o,e.matrix)}),this.particles.instanceMatrix.needsUpdate=!0}moveCamera(t){let{battle:e,time:n,camera:s}=this,r=this.actors.filter(d=>d.alive),o=this.resolved===e.events.length,a=o?Math.max(1,(r[0]?.model.height??0)/2.2):1,c=new U;for(let d of r)c.add(d.pos);c.divideScalar(Math.max(1,r.length)).setY(o?1.3*a:.95);let l=Math.max(1,1.45/s.aspect),h=o?5.4*a*Math.max(1,1/s.aspect):(4.6+this.ringRadius()*1.75)*l;this.distance=Cr(this.distance,h,o?2.2:1.7,t),this.focus.lerp(c,1-Math.exp(-3*t)),this.orbit+=t*(this.calm?.05:n<e.introEnd?.55:.17);let u=o?.24:.56;s.position.set(this.focus.x+Math.sin(this.orbit)*Math.cos(u)*this.distance,this.focus.y+Math.sin(u)*this.distance,this.focus.z+Math.cos(this.orbit)*Math.cos(u)*this.distance),this.shake=Cr(this.shake,0,7,t),this.calm||(s.position.x+=(Math.random()-.5)*this.shake,s.position.y+=(Math.random()-.5)*this.shake),s.lookAt(this.focus),s.updateMatrixWorld()}place(t,e,n,s,r=0){let{clientWidth:o,clientHeight:a}=this.container;this.projected.set(e,n,s).project(this.camera);let c=(this.projected.x+1)/2*o,l=(1-this.projected.y)/2*a-r;t.style.transform=`translate(${c.toFixed(1)}px, ${l.toFixed(1)}px) translate(-50%, -100%)`}drawOverlay(){for(let t of this.actors)t.alive&&this.place(t.label,t.pos.x,t.model.height+.15+t.model.body.position.y,t.pos.z);this.popups=this.popups.filter(t=>{let e=this.time-t.born;return e>1?(t.el.remove(),!1):(this.place(t.el,t.at.x,t.at.y,t.at.z,e*46),t.el.style.opacity=String(Math.min(1,(1-e)*2.5)),!0)})}};var xu=32,iv=15,sv=2.5,_u=i=>1/Math.min(5,Math.max(1,i/2));function X0(i,t,e,n,s){let r=i.map(h=>h.hp),o=i.map(()=>-1),a=[],c=i.map((h,u)=>u),l=0;for(;c.length>1;)for(let h of Po(e,c)){if(r[h]<=0)continue;if(c.length<2)break;let u=o[h],d=u>=0&&r[u]>0&&e()<.45?u:n0(e,c.filter(S=>S!==h)),f=l>xu?2**Math.ceil((l-xu)/1.5):1,p=Jh(e,20),b=p+i[h].attack,m=p===20,x=m||f>1||p!==1&&b>=i[d].ac,M=0;x&&(M=n==="onehit"?r[d]:Math.max(1,Math.round(i0(e,t[h],m)*s*f)),r[d]=Math.max(0,r[d]-M),o[d]=h);let E=r[d]===0;a.push({kind:"attack",attacker:h,target:d,roll:p,total:b,hit:x,crit:m,damage:M,hpAfter:r[d],kill:E,alive:c.length,start:0,impact:0}),l+=_u(c.length),E&&(c=c.filter(S=>S!==d))}return{events:a,winner:c[0],spent:l}}function rv(i,t,e){for(let s=1;s<1e6;s=s<2?s+.5:Math.ceil(s*1.3)){let r=0;for(let o=0;o<12;o++)r+=X0(i,t,e,"hp",s).spent;if(r/12<=xu*.75)return s}return 1e6}function ov(i,t,e,n){let s=[...i];for(;n<iv;){let r=Math.floor(e()*s.length),o=new Set(s.slice(0,r).filter(h=>h.kill).map(h=>h.target)),a=Array.from({length:t},(h,u)=>u).filter(h=>!o.has(h)),[c,l]=Po(e,a);s.splice(r,0,{kind:"clash",attacker:c,target:l,roll:0,total:0,hit:!1,crit:!1,damage:0,hpAfter:-1,kill:!1,alive:a.length,start:0,impact:0}),n+=_u(a.length)}return s}function av(i,t,e){let n=i.length-1,s=i.map((c,l)=>l===n?sv:_u(c.alive)),r=(e-t)/s.reduce((c,l)=>c+l,0),o=new Map,a=t;i.forEach((c,l)=>{a+=s[l]*r,c.impact=a;let h=l===n?1.5:Math.min(.6,Math.max(.35,s[l]*r)),u=(o.get(c.attacker)??t-1)+.12;c.start=Math.min(c.impact-.05,Math.max(c.impact-h,u)),o.set(c.attacker,c.impact)})}function q0(i,t){if(i.length<2)throw new Error("A battle needs at least two notes.");let e=Is(t.seed),n=i.map(l=>Ps(l.damage)??{terms:[],flat:1}),s=t.mode==="hp"?rv(i,n,Is(t.seed^1540483477)):1,r=X0(i,n,e,t.mode,s),o=ov(r.events,i.length,e,r.spent),a=Math.min(3,t.duration*.15),c=t.duration-Math.min(4,t.duration*.17);return av(o,a,c),{fighters:i,events:o,winner:r.winner,damageScale:s,introEnd:a,fightEnd:c,duration:t.duration}}var Y0=["is torn to shreds","is crumpled up","is archived for good","is struck from the vault","is deleted"],ol=class{constructor(t,e){this.options=e;this.arena=null;this.destroyed=!1;this.root=t.createDiv({cls:"nb-battle"})}start(t){if(this.destroyed)return;this.clear();let{duration:e,mode:n,weapons:s,characters:r}=this.options,o=q0(t,{seed:Jc(),duration:e,mode:n}),a=this.root.createDiv({cls:"nb-stage"}),c=a.createDiv({cls:"nb-count",text:`${t.length} fighters`}),l=a.createEl("button",{cls:"nb-skip",text:"Skip"}),h=this.root.createDiv({cls:"nb-log"}),u=this.logLines(o);o.damageScale>1&&h.createDiv({cls:"nb-log-line is-note",text:`Tough crowd: all damage \xD7${o.damageScale}`});let d=t.length,f=b=>{if(b.kill&&(c.textContent=--d>1?`${d} standing`:"Winner!"),b.kind==="clash")return;let m=h.createDiv({cls:`nb-log-line${b.kill?" is-kill":""}`,text:u(b)});h.scrollTop=m.offsetTop},p=()=>{l.remove(),this.showResult(a,o.fighters[o.winner])};try{this.arena=new rl(a,o,{arena:h0(this.options.arena),weapons:s,characters:r,onEvent:f,onEnd:p}),l.addEventListener("click",()=>this.arena?.skip())}catch(b){console.error("Note Battle: could not start the 3D arena",b),a.createDiv({cls:"nb-fallback",text:"3D graphics are not available here, so this battle was fought on paper."}),o.events.forEach(f),p()}}destroy(){this.destroyed=!0,this.clear(),this.root.remove()}clear(){this.arena?.dispose(),this.arena=null,this.root.replaceChildren()}logLines(t){let e=n=>{let s=t.fighters[n].name;return s.length>42?`${s.slice(0,40).trimEnd()}\u2026`:s};return n=>{let s=t.fighters[n.target].ac;if(!n.hit)return`${e(n.attacker)} misses ${e(n.target)} (${n.total} vs AC ${s})`;let r=`${e(n.attacker)} ${n.crit?"crits":"hits"} ${e(n.target)} for ${n.damage}`;return n.kill?`${r}. ${e(n.target)} ${Y0[n.target%Y0.length]}!`:r}}showResult(t,e){let n=t.createDiv({cls:"nb-result"});n.createDiv({cls:"nb-result-caption",text:`Last ${e.task?"task":"note"} standing`}),n.createDiv({cls:"nb-result-name",text:e.name});let s=n.createDiv({cls:"nb-result-actions"});for(let a of this.options.actions){let c=s.createEl("button",{cls:a.primary?"mod-cta":"",text:a.label});c.addEventListener("click",()=>{a.once&&(c.disabled=!0),a.run(e)})}let r=s.createEl("button",{text:"Rematch"}),o=async()=>{r.disabled=!0;let a=await this.options.rematch();a?this.start(a):r.disabled=!1};r.addEventListener("click",()=>{o()})}};var bi=()=>({folders:[],tags:[],properties:[],notes:[],links:!1,tasks:!1}),Fs=i=>i.trim().toLowerCase().replace(/[\s-]+/g,"_"),bu=i=>i.trim().replace(/^#/,"").replace(/\/$/,"").toLowerCase(),Su=i=>i.trim().replace(/^\/+|\/+$/g,"");function Eu(i){let t=i.match(/^(.+?)\s*(?:::|=|:)\s*(.*)$/);if(!t)return{key:Fs(i)};let e=Mu(t[2]);return{key:Fs(t[1]),value:e||void 0}}var Mu=i=>i.trim().replace(/^(["'])(.*)\1$/,"$2"),yu=i=>!/^(false|no|off|0)$/i.test(i.trim());function Z0(i,t){let e=Number(t);if(!t||!Number.isFinite(e))throw new Error(`"${i}" must be a number, but is "${t}".`);return e}function $0(i){let t=bi(),e="";for(let n of i.split(`
`)){let s=n.trim();if(!s||s.startsWith("//"))continue;let r=s.match(/^[-*]\s+(.*)$/);if(r){vu(t,e||"notes",r[1]);continue}let o=s.match(/^([\w -]+?)\s*:\s*(.*)$/);if(!o){if(s.startsWith("[[")){vu(t,"notes",s);continue}throw new Error(`Could not read "${s}". Write settings as "key: value".`)}e=Fs(o[1]),vu(t,e,o[2])}return t}function vu(i,t,e){let n=Mu(e),s=()=>n.split(",").map(Mu).filter(Boolean);switch(t){case"folder":case"folders":i.folders.push(...s().map(Su));break;case"tag":case"tags":i.tags.push(...s().map(bu));break;case"property":case"properties":case"field":case"where":i.properties.push(...s().map(Eu));break;case"note":case"notes":{let r=[...n.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map(o=>o[1]);i.notes.push(...r.length?r:s());break}case"links":i.links=yu(n);break;case"task":case"tasks":i.tasks=yu(n);break;case"max":case"fighters":i.max=Z0(t,n);break;case"duration":case"seconds":i.duration=Z0(t,n);break;case"fair":i.fair=yu(n);break;case"title":i.title=n;break;case"mode":if(n!=="hp"&&n!=="onehit")throw new Error('"mode" must be "hp" or "onehit".');i.mode=n;break;case"arena":case"battleground":case"map":if(!n)break;if(i.arena=l0(n),!i.arena)throw new Error(`"${t}" must be ${Object.keys(Kc).join(", ")} or random.`);break;case"weapons":if(!Object.hasOwn(jc,n))throw new Error('"weapons" must be all, melee or ranged.');i.weapons=n;break;case"character":case"characters":{let r=n.toLowerCase().replace(/s$/,"");if(!n)break;if(!Object.hasOwn(Ds,r))throw new Error(`"${t}" must be ${Object.keys(Ds).join(", ")}.`);i.characters=r;break}default:throw new Error(`Unknown setting "${t}".`)}}var al=i=>i.links||i.folders.length+i.tags.length+i.properties.length+i.notes.length>0,cl=i=>i.tasks||al(i),ll=(i,t)=>`${t} ${i.tasks?"task":"note"}${t===1?"":"s"}`;function Tu(i){let t=[i.folders.length&&`in ${i.folders.map(s=>s||"the whole vault").join(" or ")}`,i.tags.length&&`tagged ${i.tags.map(s=>`#${s}`).join(" or ")}`,i.properties.length&&`with ${i.properties.map(s=>s.value?`${s.key} = ${s.value}`:s.key).join(" and ")}`].filter(Boolean);if(i.tasks&&!al(i))return"Unchecked tasks in the whole vault";let e=i.tasks?"Unchecked tasks":"Notes",n=t.length?[`${e} ${t.join(", ")}`]:[];if(i.links&&n.push(i.tasks?"Unchecked tasks in notes linked from here":"Notes linked from here"),i.notes.length){let s=`${i.notes.length} listed ${i.notes.length===1?"note":"notes"}`;n.push(i.tasks?`Unchecked tasks in ${s}`:s)}return n.join(" + ")}var Tn=require("obsidian");var hs=require("obsidian");var zo=require("obsidian");var ko={duration:25,max:12,mode:"hp",arena:"random",weapons:"all",characters:"mixed",keys:{hp:"hp, hit_points, health, kp",ac:"ac, armor_class, armour_class",attack:"attack, to_hit, attack_bonus",damage:"damage, dmg, damage_dice, skade"},defaults:{hp:20,ac:12,attack:4,damage:"1d8+2"}},wu=10,Au=60,Ru=24,J0=[["hp","Hit points"],["ac","Armor class"],["attack","Attack bonus"],["damage","Damage"]],hl=class extends zo.PluginSettingTab{constructor(e,n){super(e,n);this.plugin=n}getSettingDefinitions(){return[{name:"Battle length",desc:"Seconds from the first step into the arena to the winner.",control:{type:"slider",key:"duration",min:wu,max:Au,step:1}},{name:"Most fighters in one battle",desc:"When more notes match, this many are drawn at random.",control:{type:"slider",key:"max",min:2,max:Ru,step:1}},{name:"When a note is hit",control:{type:"dropdown",key:"mode",options:{hp:"It loses HP and dies at 0",onehit:"It dies at once"}}},{name:"Battleground",control:{type:"dropdown",key:"arena",options:Lo}},{name:"Characters",desc:"Only changes how a battle looks. A class property on a note is always used, except for paper notes.",control:{type:"dropdown",key:"characters",options:Ds}},{name:"Weapons",desc:"Only changes how a battle looks. A weapon property on a note is always used.",control:{type:"dropdown",key:"weapons",options:jc}},{type:"group",heading:"Property names (separate alternatives with commas)",items:J0.map(([e,n])=>({name:`${n} property`,control:{type:"text",key:`keys.${e}`,validate:s=>s.trim()?void 0:"Enter at least one property name."}}))},{type:"group",heading:"Values for notes without stats",items:J0.map(([e,n])=>({name:`Default ${n.toLowerCase()}`,control:{type:"text",key:`defaults.${e}`,validate:s=>cv(e,s)}}))}]}getControlValue(e){let{settings:n}=this.plugin,[s,r]=e.split(".");return s==="keys"?n.keys[r]:s==="defaults"?String(n.defaults[r]):n[e]}async setControlValue(e,n){let{settings:s}=this.plugin,[r,o]=e.split("."),a=xi(n).trim();r==="keys"?s.keys[o]=a:r==="defaults"&&o==="damage"?s.defaults.damage=a:r==="defaults"&&o!=="damage"?s.defaults[o]=Math.round(Number(a)):e==="mode"?s.mode=n:e==="arena"?s.arena=n:e==="characters"?s.characters=n:e==="weapons"?s.weapons=n:(e==="duration"||e==="max")&&(s[e]=Number(n)),await this.plugin.saveData(s)}display(){this.containerEl.empty();for(let e of this.getSettingDefinitions())if("type"in e&&e.type==="group"){new zo.Setting(this.containerEl).setName(e.heading??"").setHeading();for(let n of e.items??[])this.addControl(n)}else this.addControl(e)}addControl({name:e,desc:n,control:s}){let r=new zo.Setting(this.containerEl).setName(e).setDesc(n??""),o=this.getControlValue(s.key),a=c=>{this.setControlValue(s.key,c)};s.type==="slider"?r.addSlider(c=>c.setLimits(s.min,s.max,s.step).setValue(o).onChange(a)):s.type==="dropdown"?r.addDropdown(c=>c.addOptions(s.options).setValue(o).onChange(a)):s.type==="text"&&r.addText(c=>c.setValue(o).onChange(l=>{s.validate?.(l)||a(l)}))}};function cv(i,t){if(i==="damage")return Ps(t)?void 0:"Enter a number or dice, such as 1d8+2.";let e=Number(t);return!t.trim()||!Number.isFinite(e)?"Enter a number.":i==="hp"&&e<1?"Hit points must be at least 1.":void 0}function Cu(i){return!i||typeof i!="object"?{}:Object.fromEntries(Object.entries(i).map(([t,e])=>[Fs(t),e]))}function Iu(i){let t={},e=(s,r)=>{let o=Fs(s.replace(/[*_]{2}/g,""));o&&!(o in t)&&(t[o]=r.trim())},n=i.replace(/^---\n[\s\S]*?\n---/,"").replace(/```[\s\S]*?```/g,"");for(let s of n.matchAll(/[[(]([^[\]():\n]+)::\s*([^\])\n]*)[\])]/g))e(s[1],s[2]);for(let s of n.matchAll(/^\s*(?:[-*]\s+)?([^:[\](\n]+?)::[ \t]*(.+)$/gm))e(s[1],s[2]);return t}var K0=i=>i.match(/```statblock\s*\n([\s\S]*?)```/)?.[1];function ul(i){let t=xi(i).trim(),e=t.match(/^[+-]?\d+(?:\.\d+)?(?!\s*[dt]\s*\d|\d|\.)/i);if(e)return Math.round(Number(e[0]));let n=Ps(t);return n?Math.round(s0(n)):void 0}function Ir(i,t){let e=t.split(",").map(Fs).filter(Boolean);for(let n of i)for(let s of e){let r=n[s],o=xi(Array.isArray(r)?r[0]:r);if(o)return o}}function lv(i){for(let t of i)if(Array.isArray(t.actions))for(let e of t.actions){let n=xi(e?.desc),s=xi(e?.damage_dice)||n.match(/\d*\s*[dt]\d+(?:\s*[+-]\s*\d+)?/i)?.[0];if(!s)continue;let r=e?.attack_bonus??n.match(/([+-]\d+)/)?.[1];return{damage:s,attack:ul(r)}}return{}}var j0=i=>({weapon:u0(Ir(i,"weapon, v\xE5ben")??""),hero:c0(Ir(i,"class, klasse")??"")});function Q0(i,t,e){let n=lv(i),s=Ir(i,t.damage)??n.damage;return{hp:Math.max(1,ul(Ir(i,t.hp))??e.hp),ac:ul(Ir(i,t.ac))??e.ac,attack:ul(Ir(i,t.attack))??n.attack??e.attack,damage:s&&Ps(s)?s:e.damage}}var hv=/^[\s>]*(?:[-*+]|\d+[.)])\s+\[ \]\s+(.*\S)/,tp=/(^|\s)#(?!\d+(?:\s|$))([\p{L}\p{N}\p{Extended_Pictographic}_/-]+)/gu,dl=i=>i?.match(hv)?.[1];function ep(i,t){let e=i.split(`
`);if(dl(e[t.line])===t.text)return t.line;let n=e.findIndex(s=>dl(s)===t.text);return n<0?Math.min(t.line,e.length-1):n}var np=i=>[...i.matchAll(tp)].map(t=>t[2].toLowerCase());function ip(i){let t=i.replace(/[[(][^[\]():\n]+::[^\])\n]*[\])]/g,"").replace(/%%.*?%%/g,"").replace(/\s\^[\w-]+$/,"").replace(/🔁[^➕⏳🛫📅✅❌⏰🔺⏫🔼🔽⏬#]*/gu,"").replace(/(?:➕|⏳|🛫|📅|✅|❌|⏰)\uFE0F?\s*\d{4}-\d{2}-\d{2}/gu,"").replace(/(?:🔺|⏫|🔼|🔽|⏬)\uFE0F?/gu,"").replace(/!?\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/!?\[\[([^\]#]+)[^\]]*\]\]/g,"$1").replace(/!?\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\*\*|__|~~|==|`/g,""),e=n=>n.replace(/\s+/g," ").trim();return e(t.replace(tp,"$1"))||e(t)||e(i)}var op=(i,t)=>Cu(i.metadataCache.getFileCache(t)?.frontmatter);function sp(i,t){if(t===void 0)return i!=null&&i!==!1;let e=Array.isArray(i)?i:[i],n=s=>xi(s).trim().replace(/^\[\[|\]\]$/g,"").toLowerCase();return e.some(s=>n(s)===n(t))}async function uv(i,t,e){let n=op(i,t),s=e.filter(o=>!sp(n[o.key],o.value));if(!s.length)return!0;let r=Iu(await i.vault.cachedRead(t));return s.every(o=>sp(r[o.key],o.value))}var Pu=(i,t)=>i.some(e=>t.some(n=>e===n||e.startsWith(`${n}/`)));async function rp(i,t,e){let n=l=>t.tasks||l.path!==e,s=new Map,{folders:r,tags:o,properties:a}=t;if(r.length||o.length||a.length){for(let h of r)if(h&&!i.vault.getFolderByPath(h))throw new Error(`There is no folder called "${h}".`);let l=i.vault.getMarkdownFiles().filter(n);if(r.length&&(l=l.filter(h=>r.some(u=>!u||h.path.startsWith(`${u}/`)))),o.length&&(l=l.filter(h=>{let u=i.metadataCache.getFileCache(h),d=((u&&(0,hs.getAllTags)(u))??[]).map(f=>f.slice(1).toLowerCase());return Pu(d,o)})),a.length){let h=await Promise.all(l.map(u=>uv(i,u,a)));l=l.filter((u,d)=>h[d])}for(let h of l)s.set(h.path,h)}let c=(l,h)=>{let u=i.metadataCache.getFirstLinkpathDest((0,hs.parseLinktext)(l).path,e);if(u?.extension==="md"&&n(u))s.set(u.path,u);else if(h)throw new Error(`Could not find the note "${l}".`)};for(let l of t.notes)c(l,!0);if(t.links){let l=i.metadataCache.getCache(e);for(let h of[...l?.links??[],...l?.frontmatterLinks??[]])c(h.link,!1)}return[...s.values()]}async function dv(i,t,e){let n=i.metadataCache.getFileCache(t),s=(n?.listItems??[]).filter(l=>l.task===" ");if(!n||!s.length)return[];let r=new Set(n.listItems?.map(l=>l.position.start.line)),o=[...(0,hs.parseFrontMatterTags)(n.frontmatter)??[],...(n.tags??[]).filter(l=>!r.has(l.position.start.line)).map(l=>l.tag)].map(l=>l.replace(/^#/,"").toLowerCase()),a=!e.length||Pu(o,e),c=(await i.vault.cachedRead(t)).split(`
`);return s.flatMap(l=>{let{line:h}=l.position.start,u=dl(c[h]);return u&&(a||Pu(np(u),e))?[{file:t,task:{line:h,text:u}}]:[]})}async function Go(i,t,e){if(!t.tasks)return(await rp(i,t,e)).map(r=>({file:r}));let n=al(t)?t:{...t,folders:[""]},s=await rp(i,n,e);return(await Promise.all(s.map(r=>dv(i,r,t.tags)))).flat()}async function fv(i,{file:t,task:e},n,s){let r=e?e.text:await i.vault.cachedRead(t),o=[Iu(r)];if(!e){o.unshift(op(i,t));try{o.push(Cu((0,hs.parseYaml)(K0(r)??"")))}catch{}}let a=s?n.defaults:Q0(o,n.keys,n.defaults),c=e?ip(e.text):t.basename;return{id:t.path,name:c,task:e,...j0(o),...a}}var Lu=(i,t)=>Math.min(Ru,Math.max(2,Math.round(i.max??t.max)));async function ap(i,t,e,n){let s=await Go(i,t,n);if(s.length<2){let o=s.length?"only one matches":"none match";throw new Error(`A battle needs at least two ${t.tasks?"unchecked tasks":"notes"}, but ${o}.`)}let r=Po(Is(Jc()),s).slice(0,Lu(t,e));return Promise.all(r.map(o=>fv(i,o,e,t.fair??!1)))}var Du=class extends Tn.AbstractInputSuggest{constructor(e,n,s,r){super(e,n);this.input=n;this.options=s;this.choose=r}getSuggestions(e){let n=e.toLowerCase().replace(/^#/,"");return this.options.filter(s=>s.toLowerCase().includes(n)).slice(0,50)}renderSuggestion(e,n){n.setText(e)}selectSuggestion(e){this.input.value=e,this.choose(e),this.close()}},fl=class extends Tn.Modal{constructor(e,n,s){super(e);this.sourcePath=n;this.launch=s;this.folder="";this.tag="";this.property="";this.tasks=!1;this.fair=!1;this.check=0}onOpen(){this.titleEl.setText("Start a note battle");let{contentEl:e}=this,n=this.app.vault.getAllLoadedFiles().filter(o=>o instanceof Tn.TFolder),s=new Set;for(let o of this.app.vault.getMarkdownFiles()){let a=this.app.metadataCache.getFileCache(o);for(let c of(a&&(0,Tn.getAllTags)(a))??[])s.add(c.slice(1))}new Tn.Setting(e).setName("Who fights").addDropdown(o=>o.addOptions({notes:"Notes",tasks:"Unchecked tasks"}).onChange(a=>{this.tasks=a==="tasks",this.refresh()}));let r=(o,a,c,l,h)=>new Tn.Setting(e).setName(o).setDesc(a).addText(u=>{let d=f=>{h(f),this.refresh()};u.setPlaceholder(c).onChange(d),l.length&&new Du(this.app,u.inputEl,l,d)});r("Folder","Includes subfolders.","Encounters",n.map(o=>o.path).sort(),o=>this.folder=o),r("Tag","Includes nested tags.","monster",[...s].sort(),o=>this.tag=o),r("Property","A property or an inline field on the note.","type = monster",[],o=>this.property=o),new Tn.Setting(e).setName("Battleground").addDropdown(o=>o.addOptions({"":"Same as in settings",...Lo}).onChange(a=>{this.arena=a||void 0})),new Tn.Setting(e).setName("Characters").addDropdown(o=>o.addOptions({"":"Same as in settings",...Ds}).onChange(a=>{this.characters=a||void 0})),new Tn.Setting(e).setName("Same odds for everyone").setDesc("Ignore the stats on notes and tasks.").addToggle(o=>o.onChange(a=>this.fair=a)),this.footer=new Tn.Setting(e).addButton(o=>{this.button=o.buttonEl,o.setButtonText("Start battle").setCta().onClick(()=>{this.close(),this.launch(this.config())})}),this.refresh()}onClose(){this.contentEl.empty()}config(){let e=bi();return this.folder.trim()&&e.folders.push(Su(this.folder)),this.tag.trim()&&e.tags.push(bu(this.tag)),this.property.trim()&&e.properties.push(Eu(this.property)),e.tasks=this.tasks,e.arena=this.arena,e.characters=this.characters,e.fair=this.fair,e}async refresh(){let e=++this.check,n=this.config(),s="Fill in at least one field. Several fields narrow each other down.",r=!1;if(cl(n))try{let{length:o}=await Go(this.app,n,this.sourcePath);r=o>1;let a=`${ll(n,o)} found.`;s=r?a:`${a} A battle needs at least two.`}catch(o){s=o.message}e===this.check&&(this.footer.setDesc(s),this.button.disabled=!r)}};var pv="```battle\nfolder: \ntag: \n```\n",pl=class extends Rn.Plugin{constructor(){super(...arguments);this.settings=ko}async onload(){let e=await this.loadData()??{};this.settings={...ko,...e,keys:{...ko.keys,...e.keys},defaults:{...ko.defaults,...e.defaults}},this.addSettingTab(new hl(this.app,this)),this.registerMarkdownCodeBlockProcessor("battle",(n,s,r)=>{r.addChild(new Uu(s,this,n,r))}),this.addRibbonIcon("swords","Start a note battle",()=>this.openLauncher()),this.addCommand({id:"start",name:"Start a battle",callback:()=>this.openLauncher()}),this.addCommand({id:"start-folder",name:"Start a battle in the current folder",checkCallback:n=>{let s=this.app.workspace.getActiveFile()?.parent;return s?(n||this.openArena({...bi(),folders:[s.isRoot()?"":s.path]},""),!0):!1}}),this.addCommand({id:"start-links",name:"Start a battle between the notes linked here",checkCallback:n=>{let s=this.app.workspace.getActiveFile();return s?(n||this.openArena({...bi(),links:!0},s.path),!0):!1}}),this.addCommand({id:"start-tasks",name:"Start a battle between the unchecked tasks in this note",checkCallback:n=>{let s=this.app.workspace.getActiveFile();return s?.extension!=="md"?!1:(n||this.openArena({...bi(),notes:[s.path],tasks:!0},s.path),!0)}}),this.addCommand({id:"insert-block",name:"Insert a battle block",editorCallback:n=>n.replaceSelection(pv)}),this.registerEvent(this.app.workspace.on("file-menu",(n,s)=>{if(!(s instanceof Rn.TFolder))return;let r=[s.isRoot()?"":s.path];n.addItem(o=>o.setTitle("Start a note battle here").setIcon("swords").onClick(()=>this.openArena({...bi(),folders:r},""))),n.addItem(o=>o.setTitle("Start a task battle here").setIcon("swords").onClick(()=>this.openArena({...bi(),folders:r,tasks:!0},"")))})),this.registerEvent(this.app.workspace.on("files-menu",(n,s)=>{let r=s.filter(o=>o instanceof Rn.TFile&&o.extension==="md");r.length<2||n.addItem(o=>o.setTitle(`Let these ${r.length} notes battle`).setIcon("swords").onClick(()=>this.openArena({...bi(),notes:r.map(a=>a.path)},"")))}))}openLauncher(){new fl(this.app,this.app.workspace.getActiveFile()?.path??"",e=>{this.openArena(e,this.app.workspace.getActiveFile()?.path??"")}).open()}async openArena(e,n){let s=await this.draw(e,n);s&&new Nu(this.app,this,e,n,s).open()}async draw(e,n){try{return await ap(this.app,e,this.settings,n)}catch(s){return new Rn.Notice(s.message),null}}createView(e,n,s,r){return new ol(e,{duration:Math.min(Au,Math.max(wu,n.duration??this.settings.duration)),mode:n.mode??this.settings.mode,arena:n.arena??this.settings.arena,weapons:n.weapons??this.settings.weapons,characters:n.characters??this.settings.characters,actions:r,rematch:()=>this.draw(n,s)})}async openWinner(e){let n=this.app.vault.getFileByPath(e.id);if(!n){new Rn.Notice(`${e.id} no longer exists.`);return}let s=e.task&&ep(await this.app.vault.cachedRead(n),e.task);await this.app.workspace.getLeaf("tab").openFile(n,s===void 0?{}:{eState:{line:s}})}async saveResult(e,n,s){let r=this.app.vault.getFileByPath(n.id),o=r?this.app.fileManager.generateMarkdownLink(r,e.path):n.name,a=n.task?`${n.name} (from ${o})`:o,c=new Date,l=u=>String(u).padStart(2,"0"),h=`${c.getFullYear()}-${l(c.getMonth()+1)}-${l(c.getDate())} ${l(c.getHours())}:${l(c.getMinutes())}`;await this.app.vault.process(e,u=>{let d=u.split(`
`),f=s===void 0?d.length:s+1,p=["",`**Battle winner:** ${a} (${h})`];return d[f]?.trim()&&p.push(""),d.splice(f,0,...p),d.join(`
`)}),new Rn.Notice(`Result added to ${e.basename}.`)}},Nu=class extends Rn.Modal{constructor(e,n,s,r,o){super(e);this.plugin=n;this.config=s;this.sourcePath=r;this.fighters=o;this.view=null}onOpen(){this.modalEl.addClass("nb-modal");let e=[{label:"Open note",primary:!0,run:async s=>{this.close(),await this.plugin.openWinner(s)}}],n=this.app.workspace.getActiveFile();n?.extension==="md"&&e.push({label:`Add result to ${n.basename}`,once:!0,run:s=>this.plugin.saveResult(n,s)}),this.view=this.plugin.createView(this.contentEl,this.config,this.sourcePath,e),this.view.start(this.fighters)}onClose(){this.view?.destroy(),this.view=null}},Uu=class extends Rn.MarkdownRenderChild{constructor(e,n,s,r){super(e);this.plugin=n;this.source=s;this.ctx=r;this.view=null}onload(){this.containerEl.addClass("nb-block");let e;try{if(e=$0(this.source),!cl(e))throw new Error("Choose who fights: add a folder, tag, property, notes or links.")}catch(n){this.containerEl.createDiv({cls:"nb-card"}).createDiv({cls:"nb-card-text nb-error",text:n.message});return}this.renderCard(e)}onunload(){this.view?.destroy(),this.view=null}renderCard(e){let{app:n}=this.plugin,s=this.containerEl.createDiv({cls:"nb-card"}),r=s.createDiv({cls:"nb-card-text"});r.createDiv({cls:"nb-card-title",text:e.title??(e.tasks?"Task battle":"Note battle")});let o=r.createDiv({cls:"nb-card-detail",text:Tu(e)}),a=s.createEl("button",{cls:"mod-cta",text:"Start battle"}),c=async()=>{try{let{length:l}=await Go(n,e,this.ctx.sourcePath),h=Lu(e,this.plugin.settings),u=l>h?`, ${h} drawn at random`:"";o.setText(`${Tu(e)}: ${ll(e,l)}${u}`),o.removeClass("nb-error")}catch(l){o.setText(l.message),o.addClass("nb-error")}};c(),this.registerEvent(n.metadataCache.on("resolved",()=>{s.isConnected&&c()})),this.registerDomEvent(a,"click",async()=>{a.disabled=!0;let l=await this.plugin.draw(e,this.ctx.sourcePath);a.disabled=!1,l&&(s.remove(),this.view=this.plugin.createView(this.containerEl,e,this.ctx.sourcePath,[{label:"Open note",primary:!0,run:h=>this.plugin.openWinner(h)},{label:"Save result",once:!0,run:h=>this.save(h)}]),this.view.start(l))})}async save(e){let n=this.plugin.app.vault.getFileByPath(this.ctx.sourcePath);n&&await this.plugin.saveResult(n,e,this.ctx.getSectionInfo(this.containerEl)?.lineEnd)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
