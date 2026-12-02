"use strict";(()=>{var Dd=Object.defineProperty;var Fd=(s,t,e)=>t in s?Dd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var A=(s,t,e)=>Fd(s,typeof t!="symbol"?t+"":t,e);var Rn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},An={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dh=0,Bl=1,Fh=2;var hr=1,Nh=2,Rs=3,Wi=0,ti=1,Ze=2,Xn=0,Cn=1,Pn=2,Ol=3,Hl=4,Uh=5;var qn=100,Bh=101,Oh=102,Hh=103,zh=104,kh=200,Gh=201,Vh=202,Wh=203,zl=204,kl=205,Xh=206,qh=207,Yh=208,Zh=209,Kh=210,$h=211,Jh=212,jh=213,Qh=214,so=0,ro=1,oo=2,ms=3,ao=4,lo=5,co=6,ho=7,Gl=0,tu=1,eu=2,mi=0,Vl=1,Wl=2,Xl=3,ql=4,Yl=5,ur=6,Zl=7;var Kl=300,Yn=301,As=302,Uo=303,Bo=304,Pi=1e3,Ye=1001,uo=1002,fe=1003,iu=1004;var dr=1005;var pe=1006,Oo=1007;var zi=1008;var Ke=1009,$l=1010,Jl=1011,Cs=1012,Ho=1013,fi=1014,gi=1015,pi=1016,zo=1017,ko=1018,Zn=1020,jl=35902,Ql=35899,tc=1021,ec=1022,we=1023,bi=1026,cn=1027,Go=1028,Vo=1029,In=1030,Wo=1031;var Xo=1033,fr=33776,pr=33777,mr=33778,gr=33779,qo=35840,Yo=35841,Zo=35842,Ko=35843,$o=36196,Jo=37492,jo=37496,Qo=37488,ta=37489,xr=37490,ea=37491,ia=37808,na=37809,sa=37810,ra=37811,oa=37812,aa=37813,la=37814,ca=37815,ha=37816,ua=37817,da=37818,fa=37819,pa=37820,ma=37821,ga=36492,xa=36494,va=36495,ya=36283,_a=36284,vr=36285,ba=36286;var Zs=2300,fo=2301,io=2302,Cl=2303,Pl=2400,Il=2401,Ll=2402;var Ma=3200;var Sa=0,nu=1,hn="",Le="srgb",Vi="srgb-linear",Ks="linear",ue="srgb";var no=7680;var su=519,ru=512,ou=513,au=514,ic=515,lu=516,cu=517,nc=518,sc=519,hu=35044,ki=35048;var yr="300 es",Ci=2e3,gs=2001;function Nd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ud(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function $s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function uu(){let s=$s("canvas");return s.style.display="block",s}var eh={},xs=null;function rc(...s){let t="THREE."+s.shift();xs?xs("log",t,...s):console.log(t,...s)}function du(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=du(s);let t="THREE."+s.shift();if(xs)xs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Bt(...s){s=du(s);let t="THREE."+s.shift();if(xs)xs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Xs(...s){let t=s.join(" ");t in eh||(eh[t]=!0,Ft(...s))}function fu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pu={[so]:so,[oo]:co,[ao]:ao,[ms]:lo,[ro]:ro,[co]:oo,[ho]:ho,[lo]:ms},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ih=1234567,qs=Math.PI/180,vs=180/Math.PI;function Ps(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[s&255]+si[s>>8&255]+si[s>>16&255]+si[s>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function oc(s,t){return(s%t+t)%t}function Bd(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Od(s,t,e){return s!==t?(e-s)/(t-s):0}function Ys(s,t,e){return(1-e)*s+e*t}function Hd(s,t,e,i){return Ys(s,t,1-Math.exp(-e*i))}function zd(s,t=1){return t-Math.abs(oc(s,t*2)-t)}function kd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Gd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Vd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Wd(s,t){return s+Math.random()*(t-s)}function Xd(s){return s*(.5-Math.random())}function qd(s){s!==void 0&&(ih=s);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yd(s){return s*qs}function Zd(s){return s*vs}function Kd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function $d(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ac(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jd(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),d=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(n){case"XYX":s.set(a*d,c*h,c*u,a*l);break;case"YZY":s.set(c*u,a*d,c*h,a*l);break;case"ZXZ":s.set(c*h,c*u,a*d,a*l);break;case"XZX":s.set(a*d,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*d,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*d,a*l);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function lc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(s,t){if(t.constructor===Float32Array)return s;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gu(s,t){if(t.constructor===Float32Array)return s;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Zt={DEG2RAD:qs,RAD2DEG:vs,generateUUID:Ps,clamp:Qt,euclideanModulo:oc,mapLinear:Bd,inverseLerp:Od,lerp:Ys,damp:Hd,pingpong:zd,smoothstep:kd,smootherstep:Gd,randInt:Vd,randFloat:Wd,randFloatSpread:Xd,seededRandom:qd,degToRad:Yd,radToDeg:Zd,isPowerOfTwo:Kd,ceilPowerOfTwo:$d,floorPowerOfTwo:ac,setQuaternionFromProperEuler:Jd,normalize:gu,denormalize:mu},fc=class fc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fc.prototype.isVector2=!0;var Pt=fc,ae=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],d=i[n+2],h=i[n+3],u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(h!==v||c!==u||l!==f||d!==m){let g=c*u+l*f+d*m+h*v;g<0&&(u=-u,f=-f,m=-m,v=-v,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),T=Math.sin(y);p=Math.sin(p*y)/T,a=Math.sin(a*y)/T,c=c*p+u*a,l=l*p+f*a,d=d*p+m*a,h=h*p+v*a}else{c=c*p+u*a,l=l*p+f*a,d=d*p+m*a,h=h*p+v*a;let y=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=y,l*=y,d*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],d=i[n+3],h=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+d*h+c*f-l*u,t[e+1]=c*m+d*u+l*h-a*f,t[e+2]=l*m+d*f+a*u-c*h,t[e+3]=d*m-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(n/2),h=a(r/2),u=c(i/2),f=c(n/2),m=c(r/2);switch(o){case"XYZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"YZX":this._x=u*d*h+l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h-u*f*m;break;case"XZY":this._x=u*d*h-l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h+u*f*m;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-n)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-n)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+o*a+n*l-r*c,this._y=n*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-n*a,this._w=o*d-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pc=class pc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),d=2*(a*e-r*n),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*d,this.y=i+c*d+a*l-r*h,this.z=n+c*h+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pc.prototype.isVector3=!0;var D=pc,ll=new D,nh=new ae,mc=class mc{constructor(t,e,i,n,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=n,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],m=i[8],v=n[0],g=n[3],p=n[6],y=n[1],T=n[4],M=n[7],R=n[2],_=n[5],x=n[8];return r[0]=o*v+a*y+c*R,r[3]=o*g+a*T+c*_,r[6]=o*p+a*M+c*x,r[1]=l*v+d*y+h*R,r[4]=l*g+d*T+h*_,r[7]=l*p+d*M+h*x,r[2]=u*v+f*y+m*R,r[5]=u*g+f*T+m*_,r[8]=u*p+f*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-i*r*d+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,u=a*c-d*r,f=l*r-o*c,m=e*h+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(n*l-d*i)*v,t[2]=(a*i-n*o)*v,t[3]=u*v,t[4]=(d*e-n*c)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(t,e)),this}rotate(t){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mc.prototype.isMatrix3=!0;var Ot=mc,cl=new Ot,sh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let s={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(n.r=nn(n.r),n.g=nn(n.g),n.b=nn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(n.r=ps(n.r),n.g=ps(n.g),n.b=ps(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hn?Ks:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Vi]:{primaries:t,whitePoint:i,transfer:Ks,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),s}var ie=jd();function nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ts,po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ts===void 0&&(ts=$s("canvas")),ts.width=t.width,ts.height=t.height;let n=ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=nn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(nn(e[i]/255)*255):e[i]=nn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qd=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(hl(n[o].image)):r.push(hl(n[o]))}else r=hl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?po.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var tf=0,ul=new D,hi=class s extends Bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ye,n=Ye,r=pe,o=zi,a=we,c=Ke,l=s.DEFAULT_ANISOTROPY,d=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Ps(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Kl;hi.DEFAULT_ANISOTROPY=1;var gc=class gc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,M=(f+1)/2,R=(p+1)/2,_=(d+u)/4,x=(h+v)/4,b=(m+g)/4;return T>M&&T>R?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=_/i,r=x/i):M>R?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=_/n,r=b/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=x/r,n=b/r),this.set(i,n,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gc.prototype.isVector4=!0;var ce=gc,mo=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new hi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends mo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Js=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fe,this.minFilter=fe,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fe,this.minFilter=fe,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var No=class No{constructor(t,e,i,n,r,o,a,c,l,d,h,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,d,h,u,f,m,v,g)}set(t,e,i,n,r,o,a,c,l,d,h,u,f,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new No().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*d,f=o*h,m=a*d,v=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+m*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,f=c*h,m=l*d,v=l*h;e[0]=u+v*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=f*a-m,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,f=c*h,m=l*d,v=l*h;e[0]=u-v*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*d,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,f=o*h,m=a*d,v=a*h;e[0]=c*d,e[4]=m*l-f,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*d,e[4]=v-u*h,e[8]=m*h+f,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+m,e[10]=u-v*h}else if(t.order==="XZY"){let u=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+v,e[5]=o*d,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ef,t,nf)}lookAt(t,e,i){let n=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),fn.crossVectors(i,yi),fn.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),fn.crossVectors(i,yi)),fn.normalize(),Dr.crossVectors(yi,fn),n[0]=fn.x,n[4]=Dr.x,n[8]=yi.x,n[1]=fn.y,n[5]=Dr.y,n[9]=yi.y,n[2]=fn.z,n[6]=Dr.z,n[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],y=i[3],T=i[7],M=i[11],R=i[15],_=n[0],x=n[4],b=n[8],C=n[12],w=n[1],L=n[5],N=n[9],G=n[13],I=n[2],F=n[6],H=n[10],k=n[14],K=n[3],B=n[7],Z=n[11],$=n[15];return r[0]=o*_+a*w+c*I+l*K,r[4]=o*x+a*L+c*F+l*B,r[8]=o*b+a*N+c*H+l*Z,r[12]=o*C+a*G+c*k+l*$,r[1]=d*_+h*w+u*I+f*K,r[5]=d*x+h*L+u*F+f*B,r[9]=d*b+h*N+u*H+f*Z,r[13]=d*C+h*G+u*k+f*$,r[2]=m*_+v*w+g*I+p*K,r[6]=m*x+v*L+g*F+p*B,r[10]=m*b+v*N+g*H+p*Z,r[14]=m*C+v*G+g*k+p*$,r[3]=y*_+T*w+M*I+R*K,r[7]=y*x+T*L+M*F+R*B,r[11]=y*b+T*N+M*H+R*Z,r[15]=y*C+T*G+M*k+R*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15],y=c*f-l*u,T=a*f-l*h,M=a*u-c*h,R=o*f-l*d,_=o*u-c*d,x=o*h-a*d;return e*(v*y-g*T+p*M)-i*(m*y-g*R+p*_)+n*(m*T-v*R+p*x)-r*(m*M-v*_+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],d=t[10];return e*(o*d-a*l)-i*(r*d-a*c)+n*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=e*a-i*o,T=e*c-n*o,M=e*l-r*o,R=i*c-n*a,_=i*l-r*a,x=n*l-r*c,b=d*v-h*m,C=d*g-u*m,w=d*p-f*m,L=h*g-u*v,N=h*p-f*v,G=u*p-f*g,I=y*G-T*N+M*L+R*w-_*C+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(a*G-c*N+l*L)*F,t[1]=(n*N-i*G-r*L)*F,t[2]=(v*x-g*_+p*R)*F,t[3]=(u*_-h*x-f*R)*F,t[4]=(c*w-o*G-l*C)*F,t[5]=(e*G-n*w+r*C)*F,t[6]=(g*M-m*x-p*T)*F,t[7]=(d*x-u*M+f*T)*F,t[8]=(o*N-a*w+l*b)*F,t[9]=(i*w-e*N-r*b)*F,t[10]=(m*_-v*M+p*y)*F,t[11]=(h*M-d*_-f*y)*F,t[12]=(a*C-o*L-c*b)*F,t[13]=(e*L-i*C+n*b)*F,t[14]=(v*T-m*R-g*y)*F,t[15]=(d*R-h*T+u*y)*F,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,d*a+i,d*c-n*o,0,l*c-n*a,d*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,h=a+a,u=r*l,f=r*d,m=r*h,v=o*d,g=o*h,p=a*h,y=c*l,T=c*d,M=c*h,R=i.x,_=i.y,x=i.z;return n[0]=(1-(v+p))*R,n[1]=(f+M)*R,n[2]=(m-T)*R,n[3]=0,n[4]=(f-M)*_,n[5]=(1-(u+p))*_,n[6]=(g+y)*_,n[7]=0,n[8]=(m+T)*x,n[9]=(g-y)*x,n[10]=(1-(u+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=es.set(n[0],n[1],n[2]).length(),a=es.set(n[4],n[5],n[6]).length(),c=es.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Fi.copy(this);let l=1/o,d=1/a,h=1/c;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=d,Fi.elements[5]*=d,Fi.elements[6]*=d,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,e.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,n,r,o,a=Ci,c=!1){let l=this.elements,d=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Ci)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===gs)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ci,c=!1){let l=this.elements,d=2/(e-t),h=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Ci)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===gs)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};No.prototype.isMatrix4=!0;var Yt=No,es=new D,Fi=new Yt,ef=new D(0,0,0),nf=new D(1,1,1),fn=new D,Dr=new D,yi=new D,oh=new Yt,ah=new ae,Mi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],d=n[9],h=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sf=0,lh=new D,is=new ae,Ji=new Yt,Fr=new D,Os=new D,rf=new D,of=new ae,ch=new D(1,0,0),hh=new D(0,1,0),uh=new D(0,0,1),dh={type:"added"},af={type:"removed"},ns={type:"childadded",child:null},dl={type:"childremoved",child:null},be=class s extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Mi,i=new ae,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Ot}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(ch,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return lh.copy(t).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ch,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fr.copy(t):Fr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Os,Fr,this.up):Ji.lookAt(Fr,Os,this.up),this.quaternion.setFromRotationMatrix(Ji),n&&(Ji.extractRotation(n.matrixWorld),is.setFromRotationMatrix(Ji),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dh),ns.child=t,this.dispatchEvent(ns),ns.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dh),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};be.DEFAULT_UP=new D(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oe=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function fl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ie.workingColorSpace){if(t=oc(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return ie.colorSpaceToWorking(this,n),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=xu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nn(t.r),this.g=nn(t.g),this.b=nn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ie.workingToColorSpace(ri.copy(this),t),Math.round(Qt(ri.r*255,0,255))*65536+Math.round(Qt(ri.g*255,0,255))*256+Math.round(Qt(ri.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(ri.copy(this),e);let i=ri.r,n=ri.g,r=ri.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case i:c=(n-r)/h+(n<r?6:0);break;case n:c=(r-i)/h+2;break;case r:c=(i-n)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Le){ie.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,n=ri.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(Nr);let i=Ys(pn.h,Nr.h,e),n=Ys(pn.s,Nr.s,e),r=Ys(pn.l,Nr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new Ut;Ut.NAMES=xu;var js=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oi=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new D,ji=new D,pl=new D,Qi=new D,ss=new D,rs=new D,fh=new D,ml=new D,gl=new D,xl=new D,vl=new ce,yl=new ce,_l=new ce,vn=class s{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ni.subVectors(t,e),n.cross(Ni);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ni.subVectors(n,e),ji.subVectors(i,e),pl.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(ji),c=Ni.dot(pl),l=ji.dot(ji),d=ji.dot(pl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*d)*u,m=(o*d-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return vl.setScalar(0),yl.setScalar(0),_l.setScalar(0),vl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,i),_l.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(yl,r.y),o.addScaledVector(_l,r.z),o}static isFrontFacing(t,e,i,n){return Ni.subVectors(i,e),ji.subVectors(t,e),Ni.cross(ji).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ni.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;ss.subVectors(n,i),rs.subVectors(r,i),ml.subVectors(t,i);let c=ss.dot(ml),l=rs.dot(ml);if(c<=0&&l<=0)return e.copy(i);gl.subVectors(t,n);let d=ss.dot(gl),h=rs.dot(gl);if(d>=0&&h<=d)return e.copy(n);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return o=c/(c-d),e.copy(i).addScaledVector(ss,o);xl.subVectors(t,r);let f=ss.dot(xl),m=rs.dot(xl);if(m>=0&&f<=m)return e.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(rs,a);let g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return fh.subVectors(r,n),a=(h-d)/(h-d+(f-m)),e.copy(n).addScaledVector(fh,a);let p=1/(g+v+u);return o=v*p,a=u*p,e.copy(i).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Br.subVectors(this.max,Hs),os.subVectors(t.a,Hs),as.subVectors(t.b,Hs),ls.subVectors(t.c,Hs),mn.subVectors(as,os),gn.subVectors(ls,as),Bn.subVectors(os,ls);let e=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-Bn.z,Bn.y,mn.z,0,-mn.x,gn.z,0,-gn.x,Bn.z,0,-Bn.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-Bn.y,Bn.x,0];return!bl(e,os,as,ls,Br)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,os,as,ls,Br))?!1:(Or.crossVectors(mn,gn),e=[Or.x,Or.y,Or.z],bl(e,os,as,ls,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},tn=[new D,new D,new D,new D,new D,new D,new D,new D],Ui=new D,Ur=new Ii,os=new D,as=new D,ls=new D,mn=new D,gn=new D,Bn=new D,Hs=new D,Br=new D,Or=new D,On=new D;function bl(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){On.fromArray(s,r);let a=n.x*Math.abs(On.x)+n.y*Math.abs(On.y)+n.z*Math.abs(On.z),c=t.dot(On),l=e.dot(On),d=i.dot(On);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var Ue=new D,Hr=new Pt,cf=0,Qe=class extends Bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hu,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gu(t,this.array)}};var Qs=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var tr=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},hf=new Ii,zs=new D,Ml=new D,sn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(zs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Ml)),this.expandByPoint(zs.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},uf=0,Ai=new Yt,Sl=new be,cs=new D,_i=new Ii,ks=new Ii,qe=new D,Me=class s extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?tr:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(_i.min,ks.min),_i.expandByPoint(qe),qe.addVectors(_i.max,ks.max),_i.expandByPoint(qe)):(_i.expandByPoint(ks.min),_i.expandByPoint(ks.max))}_i.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)qe.fromBufferAttribute(a,l),c&&(cs.fromBufferAttribute(t,l),qe.add(cs)),n=Math.max(n,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new D,c[C]=new D;let d=new D,h=new D,u=new D,f=new Pt,m=new Pt,v=new Pt,g=new D,p=new D;function y(C,w,L){l[C]=l[w]=l[L]=1,d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,L),h.sub(d),u.sub(d),m.sub(f),v.sub(f);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(N),a[C].add(g),a[w].add(g),a[L].add(g),c[C].add(p),c[w].add(p),c[L].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,w=T.length;C<w;++C){let L=T[C],N=L.start,G=L.count;for(let I=N,F=N+G;I<F;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new D,R=new D,_=new D,x=new D;function b(C){_.fromBufferAttribute(n,C),x.copy(_);let w=a[C];M.copy(w),M.sub(_.multiplyScalar(_.dot(w))).normalize(),R.crossVectors(x,w);let N=R.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,w=i.count;C<w;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new D,r=new D,o=new D,a=new D,c=new D,l=new D,d=new D,h=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),d.subVectors(o,r),h.subVectors(n,r),d.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(d),c.add(d),l.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(n,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d),f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[f++]}return new Qe(u,d,h)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let u=l[d],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(n[c]=d,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let d=n[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new D,df=new D,ff=new Ot,ci=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=El.subVectors(i,e).cross(df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(El),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ff.getNormalMatrix(t),n=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pf=0,rn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Cn,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=kl,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ci().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var en=new D,Tl=new D,zr=new D,kr=new D,yn=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=en.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(en.copy(this.origin).addScaledVector(this.direction,e),en.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Tl.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),kr.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zr),a=kr.dot(this.direction),c=-kr.dot(zr),l=kr.lengthSq(),d=Math.abs(1-o*o),h,u,f,m;if(d>0)if(h=o*c-a,u=o*a-c,m=r*d,h>=0)if(u>=-m)if(u<=m){let v=1/d;h*=v,u*=v,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Tl).addScaledVector(zr,u),f}intersectSphere(t,e){if(t.radius<0)return null;en.subVectors(t.center,this.origin);let i=en.dot(this.direction),n=en.dot(en)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,d=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,v=e.y-o.y,g=e.z-o.z,p=i.x-o.x,y=i.y-o.y,T=i.z-o.z,M=Math.abs(c),R=Math.abs(l),_=Math.abs(d),x,b,C,w,L,N,G,I,F,H,k,K;if(M>=R&&M>=_?(C=c,N=h,F=m,K=p,c>=0?(x=l,b=d,w=u,L=f,G=v,I=g,H=y,k=T):(x=d,b=l,w=f,L=u,G=g,I=v,H=T,k=y)):R>=_?(C=l,N=u,F=v,K=y,l>=0?(x=d,b=c,w=f,L=h,G=g,I=m,H=T,k=p):(x=c,b=d,w=h,L=f,G=m,I=g,H=p,k=T)):(C=d,N=f,F=g,K=T,d>=0?(x=c,b=l,w=h,L=u,G=m,I=v,H=p,k=y):(x=l,b=c,w=u,L=h,G=v,I=m,H=y,k=p)),C===0)return null;let B=x/C,Z=b/C,$=1/C,ot=w-B*N,bt=L-Z*N,V=G-B*F,st=I-Z*F,lt=H-B*K,mt=k-Z*K,nt=lt*st-mt*V,Rt=ot*mt-bt*lt,Vt=V*bt-st*ot;if(n){if(nt<0||Rt<0||Vt<0)return null}else if((nt<0||Rt<0||Vt<0)&&(nt>0||Rt>0||Vt>0))return null;let At=nt+Rt+Vt;if(At===0)return null;let Wt=$*(nt*N+Rt*F+Vt*K);return(At>0?Wt<0:Wt>0)?null:this.at(Wt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class extends rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ph=new Yt,Hn=new yn,Gr=new sn,mh=new D,Vr=new D,Wr=new D,Xr=new D,wl=new D,qr=new D,gh=new D,Yr=new D,W=class extends be{constructor(t=new Me,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&(wl.fromBufferAttribute(h,t),o?qr.addScaledVector(wl,d):qr.addScaledVector(wl.sub(e),d))}e.add(qr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(r),Hn.copy(t.ray).recast(t.near),!(Gr.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Gr,mh)===null||Hn.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(r).invert(),Hn.copy(t.ray).applyMatrix4(ph),!(i.boundingBox!==null&&Hn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),T=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,R=T;M<R;M+=3){let _=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);n=Zr(this,p,t,i,l,d,h,_,x,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),T=a.getX(g+1),M=a.getX(g+2);n=Zr(this,o,t,i,l,d,h,y,T,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,R=T;M<R;M+=3){let _=M,x=M+1,b=M+2;n=Zr(this,p,t,i,l,d,h,_,x,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=g,T=g+1,M=g+2;n=Zr(this,o,t,i,l,d,h,y,T,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function mf(s,t,e,i,n,r,o,a){let c;if(t.side===ti?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===Wi,a),c===null)return null;Yr.copy(a),Yr.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Yr);return l<e.near||l>e.far?null:{distance:l,point:Yr.clone(),object:s}}function Zr(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,Vr),s.getVertexPosition(c,Wr),s.getVertexPosition(l,Xr);let d=mf(s,t,e,i,Vr,Wr,Xr,gh);if(d){let h=new D;vn.getBarycoord(gh,Vr,Wr,Xr,h),n&&(d.uv=vn.getInterpolatedAttribute(n,a,c,l,h,new Pt)),r&&(d.uv1=vn.getInterpolatedAttribute(r,a,c,l,h,new Pt)),o&&(d.normal=vn.getInterpolatedAttribute(o,a,c,l,h,new D),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};vn.getNormal(Vr,Wr,Xr,u.normal),d.face=u,d.barycoord=h}return d}var Si=class extends hi{constructor(t=null,e=1,i=1,n,r,o,a,c,l=fe,d=fe,h,u){super(null,o,a,c,l,d,n,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class extends Qe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new Yt,xh=new Yt,Kr=[],vh=new Ii,gf=new Yt,Gs=new W,Vs=new sn,on=class extends W{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,gf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hs),vh.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hs),Vs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(i),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,hs),xh.multiplyMatrices(i,hs),Gs.matrixWorld=xh,Gs.raycast(t,Kr);for(let o=0,a=Kr.length;o<a;o++){let c=Kr[o];c.instanceId=r,c.object=this,e.push(c)}Kr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(n*this.count),n,this.count,Go,gi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zn=new sn,xf=new Pt(.5,.5),$r=new D,_n=class{constructor(t=new ci,e=new ci,i=new ci,n=new ci,r=new ci,o=new ci){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],y=r[12],T=r[13],M=r[14],R=r[15];if(n[0].setComponents(l-o,f-d,p-m,R-y).normalize(),n[1].setComponents(l+o,f+d,p+m,R+y).normalize(),n[2].setComponents(l+a,f+h,p+v,R+T).normalize(),n[3].setComponents(l-a,f-h,p-v,R-T).normalize(),i)n[4].setComponents(c,u,g,M).normalize(),n[5].setComponents(l-c,f-u,p-g,R-M).normalize();else if(n[4].setComponents(l-c,f-u,p-g,R-M).normalize(),e===Ci)n[5].setComponents(l+c,f+u,p+g,R+M).normalize();else if(e===gs)n[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){zn.center.set(0,0,0);let e=xf.distanceTo(t.center);return zn.radius=.7071067811865476+e,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if($r.x=n.normal.x>0?t.max.x:t.min.x,$r.y=n.normal.y>0?t.max.y:t.min.y,$r.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yh=new Yt,xo=class s{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new _n),i[n].setFromProjectionMatrix(yh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new _n),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ei=class extends rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vo=new D,yo=new D,_h=new Yt,Ws=new yn,Jr=new sn,Rl=new D,bh=new D,di=class extends be{constructor(t=new Me,e=new Ei){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)vo.fromBufferAttribute(e,n-1),yo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=vo.distanceTo(yo);t.setAttribute("lineDistance",new ne(i,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(n),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;_h.copy(n).invert(),Ws.copy(t.ray).applyMatrix4(_h);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=l){let p=d.getX(v),y=d.getX(v+1),T=jr(this,t,Ws,c,p,y,v);T&&e.push(T)}if(this.isLineLoop){let v=d.getX(m-1),g=d.getX(f),p=jr(this,t,Ws,c,v,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=l){let p=jr(this,t,Ws,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=jr(this,t,Ws,c,m-1,f,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jr(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(vo.fromBufferAttribute(a,n),yo.fromBufferAttribute(a,r),e.distanceSqToSegment(vo,yo,Rl,bh)>i)return;Rl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Rl);if(!(l<t.near||l>t.far))return{distance:l,point:bh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Mh=new D,Sh=new D,bn=class extends di{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Mh.fromBufferAttribute(e,n),Sh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Mh.distanceTo(Sh);t.setAttribute("lineDistance",new ne(i,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var er=class extends hi{constructor(t=[],e=Yn,i,n,r,o,a,c,l,d){super(t,e,i,n,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ti=class extends hi{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends hi{constructor(t,e,i=fi,n,r,o,a=fe,c=fe,l,d=bi,h=1){if(d!==bi&&d!==cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,n,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ir=class extends wi{constructor(t,e=fi,i=Yn,n,r,o=fe,a=fe,c,l=bi){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,n,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nr=class extends hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mt=class s extends Me{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(h,2));function m(v,g,p,y,T,M,R,_,x,b,C){let w=M/x,L=R/b,N=M/2,G=R/2,I=_/2,F=x+1,H=b+1,k=0,K=0,B=new D;for(let Z=0;Z<H;Z++){let $=Z*L-G;for(let ot=0;ot<F;ot++){let bt=ot*w-N;B[v]=bt*y,B[g]=$*T,B[p]=I,l.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[p]=_>0?1:-1,d.push(B.x,B.y,B.z),h.push(ot/x),h.push(1-Z/b),k+=1}}for(let Z=0;Z<b;Z++)for(let $=0;$<x;$++){let ot=u+$+F*Z,bt=u+$+F*(Z+1),V=u+($+1)+F*(Z+1),st=u+($+1)+F*Z;c.push(ot,bt,st),c.push(bt,V,st),K+=6}a.addGroup(f,K,C),f+=K,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var It=class s extends Me{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let d=[],h=[],u=[],f=[],m=0,v=[],g=i/2,p=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function y(){let M=new D,R=new D,_=0,x=(e-t)/i;for(let b=0;b<=r;b++){let C=[],w=b/r,L=w*(e-t)+t;for(let N=0;N<=n;N++){let G=N/n,I=G*c+a,F=Math.sin(I),H=Math.cos(I);R.x=L*F,R.y=-w*i+g,R.z=L*H,h.push(R.x,R.y,R.z),M.set(F,x,H).normalize(),u.push(M.x,M.y,M.z),f.push(G,1-w),C.push(m++)}v.push(C)}for(let b=0;b<n;b++)for(let C=0;C<r;C++){let w=v[C][b],L=v[C+1][b],N=v[C+1][b+1],G=v[C][b+1];(t>0||C!==0)&&(d.push(w,L,G),_+=3),(e>0||C!==r-1)&&(d.push(L,N,G),_+=3)}l.addGroup(p,_,0),p+=_}function T(M){let R=m,_=new Pt,x=new D,b=0,C=M===!0?t:e,w=M===!0?1:-1;for(let N=1;N<=n;N++)h.push(0,g*w,0),u.push(0,w,0),f.push(.5,.5),m++;let L=m;for(let N=0;N<=n;N++){let I=N/n*c+a,F=Math.cos(I),H=Math.sin(I);x.x=C*H,x.y=g*w,x.z=C*F,h.push(x.x,x.y,x.z),u.push(0,w,0),_.x=F*.5+.5,_.y=H*.5*w+.5,f.push(_.x,_.y),m++}for(let N=0;N<n;N++){let G=R+N,I=L+N;M===!0?d.push(I,I+1,G):d.push(I+1,I,G),b+=3}l.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},an=class s extends It{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class s extends Me{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),l(i),d(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let T=new D,M=new D,R=new D;for(let _=0;_<e.length;_+=3)f(e[_+0],T),f(e[_+1],M),f(e[_+2],R),c(T,M,R,y)}function c(y,T,M,R){let _=R+1,x=[];for(let b=0;b<=_;b++){x[b]=[];let C=y.clone().lerp(M,b/_),w=T.clone().lerp(M,b/_),L=_-b;for(let N=0;N<=L;N++)N===0&&b===_?x[b][N]=C:x[b][N]=C.clone().lerp(w,N/L)}for(let b=0;b<_;b++)for(let C=0;C<2*(_-b)-1;C++){let w=Math.floor(C/2);C%2===0?(u(x[b][w+1]),u(x[b+1][w]),u(x[b][w])):(u(x[b][w+1]),u(x[b+1][w+1]),u(x[b+1][w]))}}function l(y){let T=new D;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(y),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function d(){let y=new D;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let M=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(M,1-R)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let T=o[y+0],M=o[y+2],R=o[y+4],_=Math.max(T,M,R),x=Math.min(T,M,R);_>.9&&x<.1&&(T<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,T){let M=y*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function m(){let y=new D,T=new D,M=new D,R=new D,_=new Pt,x=new Pt,b=new Pt;for(let C=0,w=0;C<r.length;C+=9,w+=6){y.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),_.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),R.copy(y).add(T).add(M).divideScalar(3);let L=g(R);v(_,w+0,y,L),v(x,w+2,T,L),v(b,w+4,M,L)}}function v(y,T,M,R){R<0&&y.x===1&&(o[T]=y.x-1),M.x===0&&M.z===0&&(o[T]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Mn=class s extends _o{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},me=class s extends Me{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,d=c+1,h=t/a,u=e/c,f=[],m=[],v=[],g=[];for(let p=0;p<d;p++){let y=p*u-o;for(let T=0;T<l;T++){let M=T*h-r;m.push(M,-y,0),v.push(0,0,1),g.push(T/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let T=y+l*p,M=y+l*(p+1),R=y+1+l*(p+1),_=y+1+l*p;f.push(T,M,_),f.push(M,R,_)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},sr=class s extends Me{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],c=[],l=[],d=[],h=t,u=(e-t)/n,f=new D,m=new Pt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,d.push(m.x,m.y)}h+=u}for(let v=0;v<n;v++){let g=v*(i+1);for(let p=0;p<i;p++){let y=p+g,T=y,M=y+i+1,R=y+i+2,_=y+1;a.push(T,M,_),a.push(M,R,_)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Sn=class s extends Me{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new D,u=new D,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let y=[],T=p/i,M=o+T*a,R=t*Math.cos(M),_=Math.sqrt(t*t-R*R),x=0;p===0&&o===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,w=n+C*r;h.x=-_*Math.cos(w),h.y=R,h.z=_*Math.sin(w),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(C+x,1-T),y.push(l++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let T=d[p][y+1],M=d[p][y],R=d[p+1][y],_=d[p+1][y+1];(p!==0||o>0)&&f.push(T,M,_),(p!==i-1||c<Math.PI)&&f.push(M,R,_)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hi=class s extends Me{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],d=[],h=[],u=new D,f=new D,m=new D;for(let v=0;v<=i;v++){let g=o+v/i*a;for(let p=0;p<=n;p++){let y=p/n*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),m.subVectors(f,u).normalize(),d.push(m.x,m.y,m.z),h.push(p/n),h.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=n;g++){let p=(n+1)*v+g-1,y=(n+1)*(v-1)+g-1,T=(n+1)*(v-1)+g,M=(n+1)*v+g;c.push(p,y,M),c.push(y,T,M)}this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Kn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Eh(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Eh(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function oi(s){let t={};for(let e=0;e<s.length;e++){let i=Kn(s[e]);for(let n in i)t[n]=i[n]}return t}function Eh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function vf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function cc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var vu={clone:Kn,merge:oi},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(n.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new D().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ms=class extends rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ma,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mo=class extends rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function us(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Qr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var En=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends En{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Il:r=t,a=2*e-i;break;case Ll:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Il:o=t,c=2*i-e;break;case Ll:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,T=(-1-f)*g+(1.5+f)*v+.5*m,M=f*g-f*v;for(let R=0;R!==a;++R)r[R]=p*o[d+R]+y*o[l+R]+T*o[c+R]+M*o[h+R];return r}},Eo=class extends En{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(i-e)/(n-e),h=1-d;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*d;return r}},To=class extends En{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},wo=class extends En{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let m=(i-e)/(n-e),v=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*v+o[c+g]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let v=o[l+m],g=o[c+m],p=f*u+m*2,y=h[p],T=h[p+1],M=t*u+m*2,R=d[M],_=d[M+1],x=Mf(i,e,y,R,n);r[m]=yu(x,v,T,_,g)}return r}};function yu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function bf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Mf(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=yu(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let c=bf(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ri=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=us(e,this.TimeBufferType),this.values=us(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:us(t.times,Array),values:us(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Qr(t.settings)&&(i.settings={inTangents:us(t.settings.inTangents,Array),outTangents:us(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case fo:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break;case Cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Qr(this.settings)&&(Th(this.settings.inTangents,t),Th(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Qr(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Bt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Bt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&Ud(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===io,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(n)c=!0;else{let h=a*i,u=h-i,f=h+i;for(let m=0;m!==i;++m){let v=e[h+m];if(v!==e[u+m]||v!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Qr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Th(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function wh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=fo;var Tn=class extends Ri{constructor(t,e,i){super(t,e,i)}};Tn.prototype.ValueTypeName="bool";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=Zs;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Ro.prototype.ValueTypeName="color";var Ao=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Ao.prototype.ValueTypeName="number";var Co=class extends En{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let d=l+a;l!==d;l+=4)ae.slerpFlat(r,0,o,l-a,o,l,c);return r}},rr=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends Ri{constructor(t,e,i){super(t,e,i)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=Zs;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Po.prototype.ValueTypeName="vector";var Io=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,r===!1&&n.onStart!==void 0&&n.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,n.onProgress!==void 0&&n.onProgress(d,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new Io,Lo=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=class extends be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},or=class extends Ss{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Al=new Yt,Rh=new D,Ah=new D,Do=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _n,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Al,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===gs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},to=new D,eo=new ae,Gi=new D,ar=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(to,eo,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(to,eo,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xn=new D,Ch=new Pt,Ph=new Pt,ze=class extends ar{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xn.x,xn.y).multiplyScalar(-t/xn.z),xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xn.x,xn.y).multiplyScalar(-t/xn.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ph),e.subVectors(Ph,Ch)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kn=class extends ar{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dl=class extends Do{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gn=class extends Ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Dl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},lr=class extends Ss{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Es=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ds=-90,fs=1,Ts=class extends be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ze(ds,fs,t,e);n.layers=this.layers,this.add(n);let r=new ze(ds,fs,t,e);r.layers=this.layers,this.add(r);let o=new ze(ds,fs,t,e);o.layers=this.layers,this.add(o);let a=new ze(ds,fs,t,e);a.layers=this.layers,this.add(a);let c=new ze(ds,fs,t,e);c.layers=this.layers,this.add(c);let l=new ze(ds,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Fo=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hc="\\[\\]\\.:\\/",Sf=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",Ef="[^"+hc.replace("\\.","")+"]",Tf=/((?:WC+[\/:])*)/.source.replace("WC",uc),wf=/(WCOD+)?/.source.replace("WCOD",Ef),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),Cf=new RegExp("^"+Tf+wf+Rf+Af+"$"),Pf=["material","materials","bones","map"],Fl=class{constructor(t,e,i){let n=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(t){let e=Cf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Pf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Fl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);var Ih=new Yt,Vn=class{constructor(t,e,i=0,n=1/0){this.ray=new yn(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Bt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ih.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(t,e=!0,i=[]){return Nl(t,this,i,e),i.sort(Lh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Nl(t[n],this,i,e);return i.sort(Lh),i}};function Lh(s,t){return s.distance-t.distance}function Nl(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Nl(r[o],t,e,!0)}}var ws=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xc=class xc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};xc.prototype.isMatrix2=!0;var Ul=xc;var cr=class extends bn{constructor(t=10,e=10,i=4473924,n=8947848){i=new Ut(i),n=new Ut(n);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let u=0,f=0,m=-a;u<=e;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let v=u===r?i:n;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}let d=new Me;d.setAttribute("position",new ne(c,3)),d.setAttribute("color",new ne(l,3));let h=new Ei({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Wn=class extends Bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function dc(s,t,e,i){let n=If(i);switch(e){case tc:return s*t;case Go:return s*t/n.components*n.byteLength;case Vo:return s*t/n.components*n.byteLength;case In:return s*t*2/n.components*n.byteLength;case Wo:return s*t*2/n.components*n.byteLength;case ec:return s*t*3/n.components*n.byteLength;case we:return s*t*4/n.components*n.byteLength;case Xo:return s*t*4/n.components*n.byteLength;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Ko:return Math.max(s,16)*Math.max(t,8)/4;case qo:case Zo:return Math.max(s,8)*Math.max(t,8)/2;case $o:case Jo:case Qo:case ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jo:case xr:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case oa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ma:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ga:case xa:case va:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ya:case _a:return Math.ceil(s/4)*Math.ceil(t/4)*8;case vr:case ba:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function If(s){switch(s){case Ke:case $l:return{byteLength:1,components:1};case Cs:case Jl:case pi:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case fi:case Ho:case gi:return{byteLength:4,components:1};case jl:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gu(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Df(s){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let d=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];s.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Tp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Ip=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,zm=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,t0=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,o0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,d0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Ff,alphahash_pars_fragment:Nf,alphamap_fragment:Uf,alphamap_pars_fragment:Bf,alphatest_fragment:Of,alphatest_pars_fragment:Hf,aomap_fragment:zf,aomap_pars_fragment:kf,batching_pars_vertex:Gf,batching_vertex:Vf,begin_vertex:Wf,beginnormal_vertex:Xf,bsdfs:qf,iridescence_fragment:Yf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:jf,color_fragment:Qf,color_pars_fragment:tp,color_pars_vertex:ep,color_vertex:ip,common:np,defaultnormal_vertex:sp,displacementmap_pars_vertex:rp,displacementmap_vertex:op,emissivemap_fragment:ap,emissivemap_pars_fragment:lp,colorspace_fragment:cp,colorspace_pars_fragment:hp,envmap_fragment:up,envmap_common_pars_fragment:dp,envmap_pars_fragment:fp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:Tp,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:xp,fog_fragment:vp,fog_pars_fragment:yp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:bp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:Ep,lights_toon_fragment:wp,lights_toon_pars_fragment:Rp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Cp,lights_physical_fragment:Pp,lights_physical_pars_fragment:Ip,lights_fragment_begin:Lp,lights_fragment_maps:Dp,lights_fragment_end:Fp,lightprobes_pars_fragment:Np,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Hp,map_fragment:zp,map_pars_fragment:kp,map_particle_fragment:Gp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:qp,morphcolor_vertex:Yp,morphnormal_vertex:Zp,morphtarget_pars_vertex:Kp,morphtarget_vertex:$p,normal_fragment_begin:Jp,normal_fragment_maps:jp,normal_pars_fragment:Qp,normal_pars_vertex:tm,normal_vertex:em,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:rm,iridescence_pars_fragment:om,opaque_fragment:am,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:hm,dithering_fragment:um,dithering_pars_fragment:dm,roughnessmap_fragment:fm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:xm,shadowmask_pars_fragment:vm,skinbase_vertex:ym,skinning_pars_vertex:_m,skinning_vertex:bm,skinnormal_vertex:Mm,specularmap_fragment:Sm,specularmap_pars_fragment:Em,tonemapping_fragment:Tm,tonemapping_pars_fragment:wm,transmission_fragment:Rm,transmission_pars_fragment:Am,uv_pars_fragment:Cm,uv_pars_vertex:Pm,uv_vertex:Im,worldpos_vertex:Lm,background_vert:Dm,background_frag:Fm,backgroundCube_vert:Nm,backgroundCube_frag:Um,cube_vert:Bm,cube_frag:Om,depth_vert:Hm,depth_frag:zm,distance_vert:km,distance_frag:Gm,equirect_vert:Vm,equirect_frag:Wm,linedashed_vert:Xm,linedashed_frag:qm,meshbasic_vert:Ym,meshbasic_frag:Zm,meshlambert_vert:Km,meshlambert_frag:$m,meshmatcap_vert:Jm,meshmatcap_frag:jm,meshnormal_vert:Qm,meshnormal_frag:t0,meshphong_vert:e0,meshphong_frag:i0,meshphysical_vert:n0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:o0,points_vert:a0,points_frag:l0,shadow_vert:c0,shadow_frag:h0,sprite_vert:u0,sprite_frag:d0},_t={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},qi={basic:{uniforms:oi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:oi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:oi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:oi([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:oi([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:oi([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:oi([_t.points,_t.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:oi([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:oi([_t.common,_t.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:oi([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:oi([_t.sprite,_t.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:oi([_t.common,_t.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:oi([_t.lights,_t.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};qi.physical={uniforms:oi([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ea={r:0,b:0,g:0},f0=new Yt,Vu=new Ot;Vu.set(-1,0,0,0,1,0,0,0,1);function p0(s,t,e,i,n,r){let o=new Ut(0),a=n===!0?0:1,c,l,d=null,h=0,u=null;function f(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let M=y.backgroundBlurriness>0;T=t.get(T,M)}return T}function m(y){let T=!1,M=f(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),T=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,T){let M=f(T);M&&M.isCubeTexture?(l===void 0&&(l=new W(new Mt(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Kn(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vu),l.material.toneMapped=ie.getTransfer(M.colorSpace)!==ue,(d!==M||h!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new W(new me(2,2),new De({name:"BackgroundMaterial",uniforms:Kn(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ie.getTransfer(M.colorSpace)!==ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,T){y.getRGB(Ea,cc(s)),e.buffers.color.setClear(Ea.r,Ea.g,Ea.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:v,dispose:p}}function m0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,o=!1;function a(L,N,G,I,F){let H=!1,k=h(L,I,G,N);r!==k&&(r=k,l(r.object)),H=f(L,I,G,F),H&&m(L,I,G,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(L,N,G,I),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(L){return s.bindVertexArray(L)}function d(L){return s.deleteVertexArray(L)}function h(L,N,G,I){let F=I.wireframe===!0,H=i[N.id];H===void 0&&(H={},i[N.id]=H);let k=L.isInstancedMesh===!0?L.id:0,K=H[k];K===void 0&&(K={},H[k]=K);let B=K[G.id];B===void 0&&(B={},K[G.id]=B);let Z=B[F];return Z===void 0&&(Z=u(c()),B[F]=Z),Z}function u(L){let N=[],G=[],I=[];for(let F=0;F<e;F++)N[F]=0,G[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,N,G,I){let F=r.attributes,H=N.attributes,k=0,K=G.getAttributes();for(let B in K)if(K[B].location>=0){let $=F[B],ot=H[B];if(ot===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor)),$===void 0||$.attribute!==ot||ot&&$.data!==ot.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function m(L,N,G,I){let F={},H=N.attributes,k=0,K=G.getAttributes();for(let B in K)if(K[B].location>=0){let $=H[B];$===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let ot={};ot.attribute=$,$&&$.data&&(ot.data=$.data),F[B]=ot,k++}r.attributes=F,r.attributesNum=k,r.index=I}function v(){let L=r.newAttributes;for(let N=0,G=L.length;N<G;N++)L[N]=0}function g(L){p(L,0)}function p(L,N){let G=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;G[L]=1,I[L]===0&&(s.enableVertexAttribArray(L),I[L]=1),F[L]!==N&&(s.vertexAttribDivisor(L,N),F[L]=N)}function y(){let L=r.newAttributes,N=r.enabledAttributes;for(let G=0,I=N.length;G<I;G++)N[G]!==L[G]&&(s.disableVertexAttribArray(G),N[G]=0)}function T(L,N,G,I,F,H,k){k===!0?s.vertexAttribIPointer(L,N,G,F,H):s.vertexAttribPointer(L,N,G,I,F,H)}function M(L,N,G,I){v();let F=I.attributes,H=G.getAttributes(),k=N.defaultAttributeValues;for(let K in H){let B=H[K];if(B.location>=0){let Z=F[K];if(Z===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let $=Z.normalized,ot=Z.itemSize,bt=t.get(Z);if(bt===void 0)continue;let V=bt.buffer,st=bt.type,lt=bt.bytesPerElement,mt=st===s.INT||st===s.UNSIGNED_INT||Z.gpuType===Ho;if(Z.isInterleavedBufferAttribute){let nt=Z.data,Rt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Vt=Z.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let At=0;At<B.locationSize;At++)p(B.location+At,nt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<B.locationSize;At++)g(B.location+At);s.bindBuffer(s.ARRAY_BUFFER,V);for(let At=0;At<B.locationSize;At++)T(B.location+At,ot/B.locationSize,st,$,Rt*lt,(Vt+ot/B.locationSize*At)*lt,mt)}else{if(Z.isInstancedBufferAttribute){for(let nt=0;nt<B.locationSize;nt++)p(B.location+nt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let nt=0;nt<B.locationSize;nt++)g(B.location+nt);s.bindBuffer(s.ARRAY_BUFFER,V);for(let nt=0;nt<B.locationSize;nt++)T(B.location+nt,ot/B.locationSize,st,$,ot*lt,ot/B.locationSize*nt*lt,mt)}}else if(k!==void 0){let $=k[K];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(B.location,$);break;case 3:s.vertexAttrib3fv(B.location,$);break;case 4:s.vertexAttrib4fv(B.location,$);break;default:s.vertexAttrib1fv(B.location,$)}}}}y()}function R(){C();for(let L in i){let N=i[L];for(let G in N){let I=N[G];for(let F in I){let H=I[F];for(let k in H)d(H[k].object),delete H[k];delete I[F]}}delete i[L]}}function _(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let G in N){let I=N[G];for(let F in I){let H=I[F];for(let k in H)d(H[k].object),delete H[k];delete I[F]}}delete i[L.id]}function x(L){for(let N in i){let G=i[N];for(let I in G){let F=G[I];if(F[L.id]===void 0)continue;let H=F[L.id];for(let k in H)d(H[k].object),delete H[k];delete F[L.id]}}}function b(L){for(let N in i){let G=i[N],I=L.isInstancedMesh===!0?L.id:0,F=G[I];if(F!==void 0){for(let H in F){let k=F[H];for(let K in k)d(k[K].object),delete k[K];delete F[H]}delete G[I],Object.keys(G).length===0&&delete i[N]}}}function C(){w(),o=!0,r!==n&&(r=n,l(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function g0(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,d){d!==0&&(s.drawArraysInstanced(i,c,l,d),e.update(l,i,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function x0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==we&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ke&&x!==gi&&!b&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(Ft("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:_}}function v0(s){let t=this,e=null,i=0,n=!1,r=!1,o=new ci,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!n||m===null||m.length===0||r&&!g)r?d(null):l();else{let y=r?0:i,T=y*4,M=p.clippingState||null;c.value=M,M=d(m,u,T,f);for(let R=0;R!==T;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,M=f;T!==v;++T,M+=4)o.copy(h[T]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Mr=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new er(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Mt(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Xn});r.uniforms.tEquirect.value=e;let o=new W(n,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=pe),new Ts(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},bu=256,y0=3,_0=20,Wu=256,Xu=16,b0=3,M0=new D,S0=new Ut,Ls=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new W(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=M0}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(S0));let g=new Ts(i,n,d);return g.position.copy(a),g.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bu,ac(t))}_fromTexture(t,e){t.mapping===Yn||t.mapping===As?this._setSize(t.image.length===0?bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Mu(t,!1,!1),i=Math.log2(t)-y0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Yn||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=T0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xu);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-b0)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Wu*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=w0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Mu(s,t,e){return new Mr(s,{minFilter:zi,generateMipmaps:t,type:pi,colorSpace:Vi,depthBuffer:e})}function Sr(s,t,e){return new De({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ti,blending:Xn,depthTest:!1,depthWrite:!1})}function E0(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wu}u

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
	`)}function T0(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xu}},`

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
	`)}function w0(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_0}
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
	`)}function Su(){return Sr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(){return Sr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Uo||f===Bo)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Mr(m.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Uo||f===Bo,v=f===Yn||f===As;if(m||v){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Ls(s)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new Ls(s)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function a(u,f){return f===Uo?u.mapping=Yn:f===Bo&&(u.mapping=As),u}function c(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function A0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Xs("WebGLRenderer: "+i+" extension not supported."),n}}}function C0(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function d(m){let v=m.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=v!==null?v.array.length:g.array.length/3-1,T=g.count>=65535?tr:Qs,M=new T(Math.ceil(y/3)*6,1),R=M.array;if(v!==null){let x=v.array;p=v.version;for(let b=0,C=0;b<y;b+=3){let w=x[b+0],L=x[b+1],N=x[b+2];R[C++]=w,R[C++]=L,R[C++]=L,R[C++]=N,R[C++]=N,R[C++]=w}}else{p=g.version;for(let x=0,b=0;x<y;x+=3){let C=x+0,w=x+1,L=x+2;R[b++]=C,R[b++]=w,R[b++]=w,R[b++]=L,R[b++]=L,R[b++]=C}}M.version=p;let _=r.get(m);_&&t.remove(_),r.set(m,M)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in n){let v=n[m].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:f}}function P0(s,t,e){let i;function n(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){s.drawElements(i,u,r,h*o),e.update(u,i,1)}function l(h,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,h*o,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function I0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function L0(s,t,e){let i=new WeakMap,n=new ce;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(a);if(u===void 0||u.count!==h){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let M=a.attributes.position.count*T,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*R*4*h),x=new Js(_,M,R,h);x.type=gi,x.needsUpdate=!0;let b=T*4;for(let w=0;w<h;w++){let L=g[w],N=p[w],G=y[w],I=M*R*4*w;for(let F=0;F<L.count;F++){let H=F*b;f===!0&&(n.fromBufferAttribute(L,F),_[I+H+0]=n.x,_[I+H+1]=n.y,_[I+H+2]=n.z,_[I+H+3]=0),m===!0&&(n.fromBufferAttribute(N,F),_[I+H+4]=n.x,_[I+H+5]=n.y,_[I+H+6]=n.z,_[I+H+7]=0),v===!0&&(n.fromBufferAttribute(G,F),_[I+H+8]=n.x,_[I+H+9]=n.y,_[I+H+10]=n.z,_[I+H+11]=G.itemSize===4?n.w:1)}}u={count:h,texture:x,size:new Pt(M,R)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function D0(s,t,e,i,n){let r=new WeakMap;function o(l){let d=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function a(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var F0={[Vl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[Xl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[ur]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function N0(s,t,e,i,n,r){let o=new Pe(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,d=new Me;d.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ne([0,2,0,0,2,0],2));let h=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new W(d,h),f=new kn(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,y=null,T=[],M=!1;this.setSize=function(R,_){o.setSize(R,_),a!==null&&a.setSize(R,_),c!==null&&c.setSize(R,_);for(let x=0;x<T.length;x++){let b=T[x];b.setSize&&b.setSize(R,_)}},this.setEffects=function(R){T=R,M=T.length>0&&T[0].isRenderPass===!0;let _=o.width,x=o.height;T.length>0&&a===null&&(a=new Pe(_,x,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new Pe(_,x,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let b=n===!0&&T.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new wi(_,x),r===!0&&(l.format=cn,l.type=Zn)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<T.length;C++){let w=T[C];w.setSize&&w.setSize(_,x),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(R,_){if(g||R.toneMapping===mi&&T.length===0)return!1;if(y=_,_!==null){let x=_.width,b=_.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&R.setRenderTarget(o),p=R.toneMapping,R.toneMapping=mi,!0},this.hasRenderPass=function(){return M},this.end=function(R,_){R.toneMapping=p,g=!0;let x=o,b=a;for(let C=0;C<T.length;C++){let w=T[C];w.enabled!==!1&&(w.render(R,b,x,_),w.needsSwap!==!1&&(x=b,b=b===a?c:a))}if(m!==R.outputColorSpace||v!==R.toneMapping){m=R.outputColorSpace,v=R.toneMapping,h.defines={},ie.getTransfer(m)===ue&&(h.defines.SRGB_TRANSFER="");let C=F0[v];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(y),R.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var qu=new hi,Yu=new wi(1,1),Zu=new ir(1),Ku=new Js,$u=new go,Ju=new er,Tu=[],wu=[],Ru=new Float32Array(16),Au=new Float32Array(9),Cu=new Float32Array(4);function Ds(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Tu[n];if(r===void 0&&(r=new Float32Array(n),Tu[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ra(s,t){let e=wu[t];e===void 0&&(e=new Int32Array(t),wu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function U0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function B0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function z0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;Cu.set(i),s.uniformMatrix2fv(this.addr,!1,Cu),Ge(e,i)}}function k0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;Au.set(i),s.uniformMatrix3fv(this.addr,!1,Au),Ge(e,i)}}function G0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;Ru.set(i),s.uniformMatrix4fv(this.addr,!1,Ru),Ge(e,i)}}function V0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function W0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function X0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function Y0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function K0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function Aa(s){return s.version===0&&(s.compareFunction=sc,s.needsUpdate=!0),s}function J0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Aa(Yu):r=qu,e.setTexture2D(t||r,n)}function j0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||$u,n)}function Q0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Aa(Zu):r=Ju,e.setTextureCube(t||r,n)}function tg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ku,n)}function eg(s){switch(s){case 5126:return U0;case 35664:return B0;case 35665:return O0;case 35666:return H0;case 35674:return z0;case 35675:return k0;case 35676:return G0;case 5124:case 35670:return V0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return K0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tg}}function ig(s,t){s.uniform1fv(this.addr,t)}function ng(s,t){let e=Ds(t,this.size,2);s.uniform2fv(this.addr,e)}function sg(s,t){let e=Ds(t,this.size,3);s.uniform3fv(this.addr,e)}function rg(s,t){let e=Ds(t,this.size,4);s.uniform4fv(this.addr,e)}function og(s,t){let e=Ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ag(s,t){let e=Ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function lg(s,t){let e=Ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function cg(s,t){s.uniform1iv(this.addr,t)}function hg(s,t){s.uniform2iv(this.addr,t)}function ug(s,t){s.uniform3iv(this.addr,t)}function dg(s,t){s.uniform4iv(this.addr,t)}function fg(s,t){s.uniform1uiv(this.addr,t)}function pg(s,t){s.uniform2uiv(this.addr,t)}function mg(s,t){s.uniform3uiv(this.addr,t)}function gg(s,t){s.uniform4uiv(this.addr,t)}function xg(s,t,e){let i=this.cache,n=t.length,r=Ra(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Ge(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Aa(Yu):o=qu;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function vg(s,t,e){let i=this.cache,n=t.length,r=Ra(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||$u,r[o])}function yg(s,t,e){let i=this.cache,n=t.length,r=Ra(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Ge(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Aa(Zu):o=Ju;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function _g(s,t,e){let i=this.cache,n=t.length,r=Ra(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Ku,r[o])}function bg(s){switch(s){case 5126:return ig;case 35664:return ng;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return _g}}var _c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}},bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Pu(s,t){s.seq.push(t),s.map[t.id]=t}function Mg(s,t,e){let i=s.name,n=i.length;for(vc.lastIndex=0;;){let r=vc.exec(i),o=vc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Pu(e,l===void 0?new _c(a,s,t):new bc(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Mc(a),Pu(e,h)),e=h}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Mg(a,c,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Iu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Sg=37297,Eg=0;function Tg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Lu=new Ot;function wg(s){ie._getMatrix(Lu,ie.workingColorSpace,s);let t=`mat3( ${Lu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case Ks:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Du(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Tg(s.getShaderSource(t),a)}else return r}function Rg(s,t){let e=wg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ag={[Vl]:"Linear",[Wl]:"Reinhard",[Xl]:"Cineon",[ql]:"ACESFilmic",[ur]:"AgX",[Zl]:"Neutral",[Yl]:"Custom"};function Cg(s,t){let e=Ag[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new D;function Pg(){ie.getLuminanceCoefficients(Ta);let s=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Lg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Dg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function br(s){return s!==""}function Fu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(s){return s.replace(Fg,Ng)}function Ng(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(e)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(s){return s.replace(Ug,Bg)}function Bg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Bu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Og={[hr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function Hg(s){return Og[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zg={[As]:"ENVMAP_MODE_REFRACTION"};function kg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":zg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gg={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[eu]:"ENVMAP_BLENDING_ADD"};function Vg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Gg[s.combine]||"ENVMAP_BLENDING_NONE"}function Wg(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Hg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=kg(e),h=Vg(e),u=Ig(e),f=Lg(r),m=n.createProgram(),v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(br).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(br).join(`
`),g.length>0&&(g+=`
`)):(v=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==mi?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=Sc(o),o=Fu(o,e),o=Nu(o,e),a=Sc(a),a=Fu(a,e),a=Nu(a,e),o=Uu(o),a=Uu(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+v+o,T=p+g+a,M=Iu(n,n.VERTEX_SHADER,y),R=Iu(n,n.FRAGMENT_SHADER,T);n.attachShader(m,M),n.attachShader(m,R),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function _(w){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",N=n.getShaderInfoLog(M)||"",G=n.getShaderInfoLog(R)||"",I=L.trim(),F=N.trim(),H=G.trim(),k=!0,K=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,M,R);else{let B=Du(n,M,"vertex"),Z=Du(n,R,"fragment");Bt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+B+`
`+Z)}else I!==""?Ft("WebGLProgram: Program Info Log:",I):(F===""||H==="")&&(K=!1);K&&(w.diagnostics={runnable:k,programLog:I,vertexShader:{log:F,prefix:v},fragmentShader:{log:H,prefix:g}})}n.deleteShader(M),n.deleteShader(R),x=new Is(n,m),b=Dg(n,m)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,Sg)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var Xg=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tc(t),e.set(t,i)),i}},Tc=class{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}};function qg(s){return s===In||s===xr||s===vr}function Yg(s,t,e,i,n,r){let o=new _s,a=new Ec,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,b,C,w,L,N){let G=w.fog,I=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||F,H),K=u[x.type],B=i.precision;x.precision!==null&&(B=i.getMaxPrecision(x.precision),B!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=Z!==void 0?Z.length:0,ot=0;I.morphAttributes.position!==void 0&&(ot=1),I.morphAttributes.normal!==void 0&&(ot=2),I.morphAttributes.color!==void 0&&(ot=3);let bt,V,st,lt;if(K){let yt=qi[K];bt=yt.vertexShader,V=yt.fragmentShader}else{bt=x.vertexShader,V=x.fragmentShader;let yt=a.getVertexShaderStage(x),de=a.getFragmentShaderStage(x);a.update(x,yt,de),st=yt.id,lt=de.id}let mt=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),Rt=L.isInstancedMesh===!0,Vt=L.isBatchedMesh===!0,At=!!x.map,Wt=!!x.matcap,Kt=!!k,Gt=Kt&&k.isPMREMTexture===!0,Ce=!!x.aoMap,Xt=!!x.lightMap,jt=!!x.bumpMap&&x.wireframe===!1,se=!!x.normalMap,ei=!!x.displacementMap,ge=!!x.emissiveMap,Oe=!!x.metalnessMap,Je=!!x.roughnessMap,Fe=x.anisotropy>0,z=x.clearcoat>0,Se=x.diffuseRoughness>0,xe=x.dispersion>0,Te=x.retroreflectivity>0,vt=x.iridescence>0,He=x.sheen>0,Nt=x.transmission>0,zt=Fe&&!!x.anisotropyMap,P=z&&!!x.clearcoatMap,S=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,rt=Se&&!!x.diffuseRoughnessMap,it=vt&&!!x.iridescenceMap,ht=vt&&!!x.iridescenceThicknessMap,gt=He&&!!x.sheenColorMap,Q=He&&!!x.sheenRoughnessMap,tt=!!x.specularMap,dt=!!x.specularColorMap,U=!!x.specularIntensityMap,et=Nt&&!!x.transmissionMap,j=Nt&&!!x.thicknessMap,ft=!!x.gradientMap,ct=!!x.alphaMap,ut=x.alphaTest>0,Lt=!!x.alphaHash,$t=!!x.extensions,at=mi;x.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(at=s.toneMapping);let Dt=Gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:V,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Vt,batchingColor:Vt&&L._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&L.instanceColor!==null,instancingMorph:Rt&&L.morphTexture!==null,outputColorSpace:mt===null?s.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Wt,envMap:Kt,envMapMode:Kt&&k.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Dt.length-1:null,envMapSize:Gt?Dt[0].width:null,aoMap:Ce,lightMap:Xt,bumpMap:jt,normalMap:se,displacementMap:ei,emissiveMap:ge,normalMapObjectSpace:se&&x.normalMapType===nu,normalMapTangentSpace:se&&x.normalMapType===Sa,packedNormalMap:se&&x.normalMapType===Sa&&qg(x.normalMap.format),metalnessMap:Oe,roughnessMap:Je,anisotropy:Fe,anisotropyMap:zt,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Se,diffuseRoughnessMap:rt,dispersion:xe,retroreflection:Te,iridescence:vt,iridescenceMap:it,iridescenceThicknessMap:ht,sheen:He,sheenColorMap:gt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:dt,specularIntensityMap:U,transmission:Nt,transmissionMap:et,thicknessMap:j,gradientMap:ft,opaque:x.transparent===!1&&x.blending===Cn&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:ut,alphaHash:Lt,combine:x.combine,mapUv:At&&f(x.map.channel),aoMapUv:Ce&&f(x.aoMap.channel),lightMapUv:Xt&&f(x.lightMap.channel),bumpMapUv:jt&&f(x.bumpMap.channel),normalMapUv:se&&f(x.normalMap.channel),displacementMapUv:ei&&f(x.displacementMap.channel),emissiveMapUv:ge&&f(x.emissiveMap.channel),metalnessMapUv:Oe&&f(x.metalnessMap.channel),roughnessMapUv:Je&&f(x.roughnessMap.channel),anisotropyMapUv:zt&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:dt&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:et&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(se||Fe),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(At||ct),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:nt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:ge&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ze,flipSided:x.side===ti,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=u[x.type],C;if(b){let w=qi[b];C=vu.clone(w.uniforms)}else C=x.uniforms;return C}function T(x,b){let C=d.get(b);return C!==void 0?++C.usedTimes:(C=new Wg(s,b,x,n),l.push(C),d.set(b,C)),C}function M(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function _(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:_}}function Zg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Kg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ou(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,v,g,p){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},s[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=p),t++,y}function c(u,f,m,v,g,p,y){y.reversedDepth===!0&&(g=-g);let T=a(u,f,m,v,g,p);m.transmission>0?i.push(T):m.transparent===!0?n.push(T):e.push(T)}function l(u,f,m,v,g,p){let y=a(u,f,m,v,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?n.unshift(y):e.unshift(y)}function d(u,f){e.length>1&&e.sort(u||Kg),i.length>1&&i.sort(f||Ou),n.length>1&&n.sort(f||Ou)}function h(){for(let u=t,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:h,sort:d}}function $g(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Hu,s.set(i,[o])):n>=r.length?(o=new Hu,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Jg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Ut};break;case"SpotLight":e={position:new D,direction:new D,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function jg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Qg=0;function tx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ex(s){let t=new Jg,e=jg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let n=new D,r=new Yt,o=new Yt;function a(l){let d=0,h=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,T=0,M=0,R=0,_=0,x=0,b=0,C=0,w=0;l.sort(tx);for(let N=0,G=l.length;N<G;N++){let I=l[N],F=I.color,H=I.intensity,k=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===In?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=F.r*H,h+=F.g*H,u+=F.b*H;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],H);w++}else if(I.isSunLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=K;let ot=Z.getViewportCount();for(let bt=0;bt<ot;bt++)i.sunShadowMatrix[v+bt]=Z.getMatrix(bt),i.sunShadowCascade[v+bt]=Z._cascadeData[bt];v+=ot,m++}i.sun[f]=B,f++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=K,i.directionalShadowMatrix[g]=I.shadow.matrix,R++}i.directional[g]=B,g++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(F).multiplyScalar(H),B.distance=k,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[y]=B;let Z=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[y]=Z.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=K,x++}y++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(F).multiplyScalar(H),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=B,T++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=I.shadow.matrix,_++}i.point[p]=B,p++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(H),B.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[M]=B,M++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==T||L.hemiLength!==M||L.numSunShadows!==m||L.numDirectionalShadows!==R||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==b||L.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=T,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=w,L.sunLength=f,L.directionalLength=g,L.pointLength=p,L.spotLength=y,L.rectAreaLength=T,L.hemiLength=M,L.numSunShadows=m,L.numDirectionalShadows=R,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=b,L.numLightProbes=w,i.version=Qg++)}function c(l,d){let h=0,u=0,f=0,m=0,v=0,g=0,p=d.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let M=l[y];if(M.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(p),u++}else if(M.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function zu(s){let t=new ex(s),e=[],i=[],n=[];function r(h){d.camera=h,e.length=0,i.length=0,n.length=0}function o(h){h.isLightProbeGrid?n.push(h):e.push(h)}function a(h){i.push(h)}function c(){t.setup(e),n.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ix(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new zu(s),t.set(n,[a])):r>=o.length?(a=new zu(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],ox=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ku=new Yt,_r=new D,yc=new D;function ax(s,t,e){let i=new _n,n=new Pt,r=new Pt,o=new ce,a=new Ms,c=new Mo,l={},d=e.maxTextureSize,h={[Wi]:ti,[ti]:Wi,[Ze]:Ze},u=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:nx,fragmentShader:sx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new W(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let p=this.type;this.render=function(_,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Nh&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let C=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Xn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==this.type;G&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=_.length;I<F;I++){let H=_[I],k=H.shadow;if(k===void 0){Ft("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let K=k.getFrameExtents();n.multiply(K),r.copy(k.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/K.x),n.x=r.x*K.x,k.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/K.y),n.y=r.y*K.y,k.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Rs){if(H.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Pe(n.x,n.y,{format:In,type:pi,minFilter:pe,magFilter:pe,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new wi(n.x,n.y,gi),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=bi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=fe,k.map.depthTexture.magFilter=fe}else H.isPointLight?(k.map=new Mr(n.x),k.map.depthTexture=new ir(n.x,fi)):(k.map=new Pe(n.x,n.y),k.map.depthTexture=new wi(n.x,n.y,fi)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=bi,this.type===hr?(k.map.depthTexture.compareFunction=B?nc:ic,k.map.depthTexture.minFilter=pe,k.map.depthTexture.magFilter=pe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=fe,k.map.depthTexture.magFilter=fe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,b);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ot=0;ot<Z;ot++){let bt=k.getCamera(ot);if(H.isPointLight){let V=k.camera,st=k.matrix,lt=H.distance||V.far;lt!==V.far&&(V.far=lt,V.updateProjectionMatrix()),_r.setFromMatrixPosition(H.matrixWorld),V.position.copy(_r),yc.copy(V.position),yc.add(rx[ot]),V.up.copy(ox[ot]),V.lookAt(yc),V.updateMatrixWorld(),st.makeTranslation(-_r.x,-_r.y,-_r.z),ku.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ku,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ot),s.clear();else{ot===0&&(s.setRenderTarget(k.map),s.clear());let V=k.getViewport(ot);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(o)}i=k.getFrustum(ot),M(x,b,bt,H,$,this.type)}k.isPointLightShadow!==!0&&this.type===Rs&&y(k,b),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(C,w,L)};function y(_,x){let b=t.update(v);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Pe(n.x,n.y,{format:In,type:pi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(x,null,b,u,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(x,null,b,f,v,null)}function T(_,x,b,C){let w=null,L=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)w=L;else if(w=b.isPointLight===!0?c:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=w.uuid,G=x.uuid,I=l[N];I===void 0&&(I={},l[N]=I);let F=I[G];F===void 0&&(F=w.clone(),I[G]=F,x.addEventListener("dispose",R)),w=F}if(w.visible=x.visible,w.wireframe=x.wireframe,C===Rs?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:h[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=s.properties.get(w);N.light=b}return w}function M(_,x,b,C,w,L){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&L===Rs)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let I=t.update(_),F=_.material;if(Array.isArray(F)){let H=I.groups;for(let k=0,K=H.length;k<K;k++){let B=H[k],Z=F[B.materialIndex];if(Z&&Z.visible){let $=T(_,Z,C,L);_.onBeforeShadow(s,_,x,b,I,$,B),s.renderBufferDirect(b,null,I,$,_,B),_.onAfterShadow(s,_,x,b,I,$,B)}}}else if(F.visible){let H=T(_,F,C,L);_.onBeforeShadow(s,_,x,b,I,H,null),s.renderBufferDirect(b,null,I,H,_,null),_.onAfterShadow(s,_,x,b,I,H,null)}}let G=_.children;for(let I=0,F=G.length;I<F;I++)M(G[I],x,b,C,w,L)}function R(_){_.target.removeEventListener("dispose",R);for(let b in l){let C=l[b],w=_.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function lx(s,t){function e(){let U=!1,et=new ce,j=null,ft=new ce(0,0,0,0);return{setMask:function(ct){j!==ct&&!U&&(s.colorMask(ct,ct,ct,ct),j=ct)},setLocked:function(ct){U=ct},setClear:function(ct,ut,Lt,$t,at){at===!0&&(ct*=$t,ut*=$t,Lt*=$t),et.set(ct,ut,Lt,$t),ft.equals(et)===!1&&(s.clearColor(ct,ut,Lt,$t),ft.copy(et))},reset:function(){U=!1,j=null,ft.set(-1,0,0,0)}}}function i(){let U=!1,et=!1,j=null,ft=null,ct=null;return{setReversed:function(ut){if(et!==ut){let Lt=t.get("EXT_clip_control");ut?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),et=ut;let $t=ct;ct=null,this.setClear($t)}},getReversed:function(){return et},setTest:function(ut){ut?nt(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(ut){j!==ut&&!U&&(s.depthMask(ut),j=ut)},setFunc:function(ut){if(et&&(ut=pu[ut]),ft!==ut){switch(ut){case so:s.depthFunc(s.NEVER);break;case ro:s.depthFunc(s.ALWAYS);break;case oo:s.depthFunc(s.LESS);break;case ms:s.depthFunc(s.LEQUAL);break;case ao:s.depthFunc(s.EQUAL);break;case lo:s.depthFunc(s.GEQUAL);break;case co:s.depthFunc(s.GREATER);break;case ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=ut}},setLocked:function(ut){U=ut},setClear:function(ut){ct!==ut&&(ct=ut,et&&(ut=1-ut),s.clearDepth(ut))},reset:function(){U=!1,j=null,ft=null,ct=null,et=!1}}}function n(){let U=!1,et=null,j=null,ft=null,ct=null,ut=null,Lt=null,$t=null,at=null;return{setTest:function(Dt){U||(Dt?nt(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(Dt){et!==Dt&&!U&&(s.stencilMask(Dt),et=Dt)},setFunc:function(Dt,qt,yt){(j!==Dt||ft!==qt||ct!==yt)&&(s.stencilFunc(Dt,qt,yt),j=Dt,ft=qt,ct=yt)},setOp:function(Dt,qt,yt){(ut!==Dt||Lt!==qt||$t!==yt)&&(s.stencilOp(Dt,qt,yt),ut=Dt,Lt=qt,$t=yt)},setLocked:function(Dt){U=Dt},setClear:function(Dt){at!==Dt&&(s.clearStencil(Dt),at=Dt)},reset:function(){U=!1,et=null,j=null,ft=null,ct=null,ut=null,Lt=null,$t=null,at=null}}}let r=new e,o=new i,a=new n,c={},l=new WeakMap,d={},h={},u={},f=new WeakMap,m=[],v=null,g=!1,p=null,y=null,T=null,M=null,R=null,_=null,x=null,b=new Ut(0,0,0),C=0,w=!1,L=null,N=null,G=null,I=null,F=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=K>=2);let Z=null,$={},ot=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),V=new ce().fromArray(ot),st=new ce().fromArray(bt);function lt(U,et,j,ft){let ct=new Uint8Array(4),ut=s.createTexture();s.bindTexture(U,ut),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<j;Lt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(et+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ut}let mt={};mt[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc(ms),jt(!1),se(Bl),nt(s.CULL_FACE),Ce(Xn);function nt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function Rt(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Vt(U,et){return u[U]!==et?(s.bindFramebuffer(U,et),u[U]=et,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=et),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=et),!0):!1}function At(U,et){let j=m,ft=!1;if(U){j=f.get(et),j===void 0&&(j=[],f.set(et,j));let ct=U.textures;if(j.length!==ct.length||j[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Lt=ct.length;ut<Lt;ut++)j[ut]=s.COLOR_ATTACHMENT0+ut;j.length=ct.length,ft=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ft=!0);ft&&s.drawBuffers(j)}function Wt(U){return v!==U?(s.useProgram(U),v=U,!0):!1}let Kt={[qn]:s.FUNC_ADD,[Bh]:s.FUNC_SUBTRACT,[Oh]:s.FUNC_REVERSE_SUBTRACT};Kt[Hh]=s.MIN,Kt[zh]=s.MAX;let Gt={[kh]:s.ZERO,[Gh]:s.ONE,[Vh]:s.SRC_COLOR,[zl]:s.SRC_ALPHA,[Kh]:s.SRC_ALPHA_SATURATE,[Yh]:s.DST_COLOR,[Xh]:s.DST_ALPHA,[Wh]:s.ONE_MINUS_SRC_COLOR,[kl]:s.ONE_MINUS_SRC_ALPHA,[Zh]:s.ONE_MINUS_DST_COLOR,[qh]:s.ONE_MINUS_DST_ALPHA,[$h]:s.CONSTANT_COLOR,[Jh]:s.ONE_MINUS_CONSTANT_COLOR,[jh]:s.CONSTANT_ALPHA,[Qh]:s.ONE_MINUS_CONSTANT_ALPHA};function Ce(U,et,j,ft,ct,ut,Lt,$t,at,Dt){if(U===Xn){g===!0&&(Rt(s.BLEND),g=!1);return}if(g===!1&&(nt(s.BLEND),g=!0),U!==Uh){if(U!==p||Dt!==w){if((y!==qn||R!==qn)&&(s.blendEquation(s.FUNC_ADD),y=qn,R=qn),Dt)switch(U){case Cn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pn:s.blendFunc(s.ONE,s.ONE);break;case Ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",U);break}else switch(U){case Cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ol:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",U);break}T=null,M=null,_=null,x=null,b.set(0,0,0),C=0,p=U,w=Dt}return}ct=ct||et,ut=ut||j,Lt=Lt||ft,(et!==y||ct!==R)&&(s.blendEquationSeparate(Kt[et],Kt[ct]),y=et,R=ct),(j!==T||ft!==M||ut!==_||Lt!==x)&&(s.blendFuncSeparate(Gt[j],Gt[ft],Gt[ut],Gt[Lt]),T=j,M=ft,_=ut,x=Lt),($t.equals(b)===!1||at!==C)&&(s.blendColor($t.r,$t.g,$t.b,at),b.copy($t),C=at),p=U,w=!1}function Xt(U,et){U.side===Ze?Rt(s.CULL_FACE):nt(s.CULL_FACE);let j=U.side===ti;et&&(j=!j),jt(j),U.blending===Cn&&U.transparent===!1?Ce(Xn):Ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ft=U.stencilWrite;a.setTest(ft),ft&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){L!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),L=U)}function se(U){U!==Dh?(nt(s.CULL_FACE),U!==N&&(U===Bl?s.cullFace(s.BACK):U===Fh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),N=U}function ei(U){U!==G&&(k&&s.lineWidth(U),G=U)}function ge(U,et,j){U?(nt(s.POLYGON_OFFSET_FILL),(I!==et||F!==j)&&(I=et,F=j,o.getReversed()&&(et=-et,j=-j),s.polygonOffset(et,j))):Rt(s.POLYGON_OFFSET_FILL)}function Oe(U){U?nt(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function Je(U){U===void 0&&(U=s.TEXTURE0+H-1),Z!==U&&(s.activeTexture(U),Z=U)}function Fe(U,et,j){j===void 0&&(Z===null?j=s.TEXTURE0+H-1:j=Z);let ft=$[j];ft===void 0&&(ft={type:void 0,texture:void 0},$[j]=ft),(ft.type!==U||ft.texture!==et)&&(Z!==j&&(s.activeTexture(j),Z=j),s.bindTexture(U,et||mt[U]),ft.type=U,ft.texture=et)}function z(){let U=$[Z];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Se(){try{s.compressedTexImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Te(){try{s.texSubImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function vt(){try{s.texSubImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function He(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function zt(){try{s.texStorage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function P(){try{s.texStorage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function S(){try{s.texImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function q(){try{s.texImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function rt(U){return h[U]!==void 0?h[U]:s.getParameter(U)}function it(U,et){h[U]!==et&&(s.pixelStorei(U,et),h[U]=et)}function ht(U){V.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function gt(U){st.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),st.copy(U))}function Q(U,et){let j=l.get(et);j===void 0&&(j=new WeakMap,l.set(et,j));let ft=j.get(U);ft===void 0&&(ft=s.getUniformBlockIndex(et,U.name),s.uniformBlockBinding(et,ft,ft),j.set(U,ft))}function tt(U,et,j){let ct=l.get(et).get(U);c[ct]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,j),c[ct]=j)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},h={},Z=null,$={},u={},c={},f=new WeakMap,m=[],v=null,g=!1,p=null,y=null,T=null,M=null,R=null,_=null,x=null,b=new Ut(0,0,0),C=0,w=!1,L=null,N=null,G=null,I=null,F=null,V.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Rt,bindFramebuffer:Vt,drawBuffers:At,useProgram:Wt,setBlending:Ce,setMaterial:Xt,setFlipSided:jt,setCullFace:se,setLineWidth:ei,setPolygonOffset:ge,setScissorTest:Oe,activeTexture:Je,bindTexture:Fe,unbindTexture:z,compressedTexImage2D:Se,compressedTexImage3D:xe,texImage2D:S,texImage3D:q,pixelStorei:it,getParameter:rt,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:zt,texStorage3D:P,texSubImage2D:Te,texSubImage3D:vt,compressedTexSubImage2D:He,compressedTexSubImage3D:Nt,scissor:ht,viewport:gt,reset:dt}}function cx(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pt,d=new WeakMap,h=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,S){return g?new OffscreenCanvas(P,S):$s("canvas")}function y(P,S,q){let rt=1,it=zt(P);if((it.width>q||it.height>q)&&(rt=q/Math.max(it.width,it.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ht=Math.floor(rt*it.width),gt=Math.floor(rt*it.height);u===void 0&&(u=p(ht,gt));let Q=S?p(ht,gt):u;return Q.width=ht,Q.height=gt,Q.getContext("2d").drawImage(P,0,0,ht,gt),Ft("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ht+"x"+gt+")."),Q}else return"data"in P&&Ft("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function T(P){return P.generateMipmaps}function M(P){s.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,S,q,rt,it,ht=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let gt;rt&&(gt=t.get("EXT_texture_norm16"),gt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===s.RED&&(q===s.FLOAT&&(Q=s.R32F),q===s.HALF_FLOAT&&(Q=s.R16F),q===s.UNSIGNED_BYTE&&(Q=s.R8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.R16_EXT),q===s.SHORT&&gt&&(Q=gt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.R8UI),q===s.UNSIGNED_SHORT&&(Q=s.R16UI),q===s.UNSIGNED_INT&&(Q=s.R32UI),q===s.BYTE&&(Q=s.R8I),q===s.SHORT&&(Q=s.R16I),q===s.INT&&(Q=s.R32I)),S===s.RG&&(q===s.FLOAT&&(Q=s.RG32F),q===s.HALF_FLOAT&&(Q=s.RG16F),q===s.UNSIGNED_BYTE&&(Q=s.RG8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RG16_EXT),q===s.SHORT&&gt&&(Q=gt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RG8UI),q===s.UNSIGNED_SHORT&&(Q=s.RG16UI),q===s.UNSIGNED_INT&&(Q=s.RG32UI),q===s.BYTE&&(Q=s.RG8I),q===s.SHORT&&(Q=s.RG16I),q===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),q===s.UNSIGNED_INT&&(Q=s.RGB32UI),q===s.BYTE&&(Q=s.RGB8I),q===s.SHORT&&(Q=s.RGB16I),q===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),q===s.UNSIGNED_INT&&(Q=s.RGBA32UI),q===s.BYTE&&(Q=s.RGBA8I),q===s.SHORT&&(Q=s.RGBA16I),q===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&(q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RGB16_EXT),q===s.SHORT&&gt&&(Q=gt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),S===s.RGBA){let tt=ht?Ks:ie.getTransfer(it);q===s.FLOAT&&(Q=s.RGBA32F),q===s.HALF_FLOAT&&(Q=s.RGBA16F),q===s.UNSIGNED_BYTE&&(Q=tt===ue?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RGBA16_EXT),q===s.SHORT&&gt&&(Q=gt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(P,S){let q;return P?S===null||S===fi||S===Zn?q=s.DEPTH24_STENCIL8:S===gi?q=s.DEPTH32F_STENCIL8:S===Cs&&(q=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fi||S===Zn?q=s.DEPTH_COMPONENT24:S===gi?q=s.DEPTH_COMPONENT32F:S===Cs&&(q=s.DEPTH_COMPONENT16),q}function b(P,S){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==fe&&P.minFilter!==pe?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){let S=new WeakRef(P);i.get(P).__ref=S,m.add(S),v.register(P,S,S)}function w(P){let S=i.get(P).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function L(P){G(P.target)}function N(P){I(P.target)}function G(P){P.removeEventListener("dispose",L),w(P),H(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&h.delete(P)}function I(P){P.removeEventListener("dispose",N),w(P),K(P)}function F(){for(let P of m){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):G(S))}m.clear(),h.clear()}function H(P){let S=i.get(P);if(S.__webglInit===void 0)return;let q=P.source,rt=f.get(q);if(rt){let it=rt[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(P),Object.keys(rt).length===0&&f.delete(q)}i.remove(P)}function k(P){let S=i.get(P);s.deleteTexture(S.__webglTexture);let q=P.source,rt=f.get(q);delete rt[S.__cacheKey],o.memory.textures--}function K(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&G(q),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let ht=0;ht<S.__webglFramebuffer[it].length;ht++)s.deleteFramebuffer(S.__webglFramebuffer[it][ht]);else s.deleteFramebuffer(S.__webglFramebuffer[it]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)s.deleteFramebuffer(S.__webglFramebuffer[it]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let it=0;it<S.__webglColorRenderbuffer.length;it++)S.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[it]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=P.textures;for(let it=0,ht=rt.length;it<ht;it++){let gt=i.get(rt[it]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(rt[it])}i.remove(P)}let B=0;function Z(){B=0}function $(){return B}function ot(P){B=P}function bt(){let P=B;return P>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),B+=1,P}function V(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function st(P,S){let q=i.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let rt=P.image;if(rt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(q,P,S);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+S)}function lt(P,S){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Xt(q,P,S);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+S)}function mt(P,S){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Xt(q,P,S);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+S)}function nt(P,S){let q=i.get(P);if(P.version>0&&q.__version!==P.version){jt(q,P,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+S)}let Rt={[Pi]:s.REPEAT,[Ye]:s.CLAMP_TO_EDGE,[uo]:s.MIRRORED_REPEAT},Vt={[fe]:s.NEAREST,[iu]:s.NEAREST_MIPMAP_NEAREST,[dr]:s.NEAREST_MIPMAP_LINEAR,[pe]:s.LINEAR,[Oo]:s.LINEAR_MIPMAP_NEAREST,[zi]:s.LINEAR_MIPMAP_LINEAR},At={[ru]:s.NEVER,[sc]:s.ALWAYS,[ou]:s.LESS,[ic]:s.LEQUAL,[au]:s.EQUAL,[nc]:s.GEQUAL,[lu]:s.GREATER,[cu]:s.NOTEQUAL};function Wt(P,S){if(S.type===gi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pe||S.magFilter===Oo||S.magFilter===dr||S.magFilter===zi||S.minFilter===pe||S.minFilter===Oo||S.minFilter===dr||S.minFilter===zi)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Rt[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Rt[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Rt[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Vt[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Vt[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,At[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fe||S.minFilter!==dr&&S.minFilter!==zi||S.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Kt(P,S){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L),C(S));let rt=S.source,it=f.get(rt);it===void 0&&(it={},f.set(rt,it));let ht=V(S);if(ht!==P.__cacheKey){it[ht]===void 0&&(it[ht]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),it[ht].usedTimes++;let gt=it[P.__cacheKey];gt!==void 0&&(it[P.__cacheKey].usedTimes--,gt.usedTimes===0&&k(S)),P.__cacheKey=ht,P.__webglTexture=it[ht].texture}return q}function Gt(P,S,q){return Math.floor(Math.floor(P/q)/S)}function Ce(P,S,q,rt){let ht=P.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,q,rt,S.data);else{ht.sort((U,et)=>U.start-et.start);let gt=0;for(let U=1;U<ht.length;U++){let et=ht[gt],j=ht[U],ft=et.start+et.count,ct=Gt(j.start,S.width,4),ut=Gt(et.start,S.width,4);j.start<=ft+1&&ct===ut&&Gt(j.start+j.count-1,S.width,4)===ct?et.count=Math.max(et.count,j.start+j.count-et.start):(++gt,ht[gt]=j)}ht.length=gt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let U=0,et=ht.length;U<et;U++){let j=ht[U],ft=Math.floor(j.start/4),ct=Math.ceil(j.count/4),ut=ft%S.width,Lt=Math.floor(ft/S.width),$t=ct,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(s.TEXTURE_2D,0,ut,Lt,$t,at,q,rt,S.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function Xt(P,S,q){let rt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=s.TEXTURE_3D);let it=Kt(P,S),ht=S.source;e.bindTexture(rt,P.__webglTexture,s.TEXTURE0+q);let gt=i.get(ht);if(ht.version!==gt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=ie.getPrimaries(ie.workingColorSpace),Dt=S.colorSpace===hn?null:ie.getPrimaries(S.colorSpace),qt=S.colorSpace===hn||at===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=y(S.image,!1,n.maxTextureSize);tt=Nt(S,tt);let dt=r.convert(S.format,S.colorSpace),U=r.convert(S.type),et=_(S.internalFormat,dt,U,S.normalized,S.colorSpace,S.isVideoTexture);Wt(rt,S);let j,ft=S.mipmaps,ct=S.isVideoTexture!==!0,ut=gt.__version===void 0||it===!0,Lt=ht.dataReady,$t=b(S,tt);if(S.isDepthTexture)et=x(S.format===cn,S.type),ut&&(ct?e.texStorage2D(s.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,dt,U,null));else if(S.isDataTexture)if(ft.length>0){ct&&ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,ft[0].width,ft[0].height);for(let at=0,Dt=ft.length;at<Dt;at++)j=ft[at],ct?Lt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,dt,U,j.data):e.texImage2D(s.TEXTURE_2D,at,et,j.width,j.height,0,dt,U,j.data);S.generateMipmaps=!1}else ct?(ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,tt.width,tt.height),Lt&&Ce(S,tt,dt,U)):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,dt,U,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ct&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,et,ft[0].width,ft[0].height,tt.depth);for(let at=0,Dt=ft.length;at<Dt;at++)if(j=ft[at],S.format!==we)if(dt!==null)if(ct){if(Lt)if(S.layerUpdates.size>0){let qt=dc(j.width,j.height,S.format,S.type);for(let yt of S.layerUpdates){let de=j.data.subarray(yt*qt/j.data.BYTES_PER_ELEMENT,(yt+1)*qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,yt,j.width,j.height,1,dt,de)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,tt.depth,dt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,et,j.width,j.height,tt.depth,0,j.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,tt.depth,dt,U,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,et,j.width,j.height,tt.depth,0,dt,U,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ct&&ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,ft[0].width,ft[0].height);for(let at=0,Dt=ft.length;at<Dt;at++)j=ft[at],S.format!==we?dt!==null?ct?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,dt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,at,et,j.width,j.height,0,j.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Lt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,dt,U,j.data):e.texImage2D(s.TEXTURE_2D,at,et,j.width,j.height,0,dt,U,j.data)}else if(S.isDataArrayTexture)if(ct){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,et,tt.width,tt.height,tt.depth),Lt)if(S.layerUpdates.size>0){let at=dc(tt.width,tt.height,S.format,S.type);for(let Dt of S.layerUpdates){let qt=tt.data.subarray(Dt*at/tt.data.BYTES_PER_ELEMENT,(Dt+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Dt,tt.width,tt.height,1,dt,U,qt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,U,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,dt,U,tt.data);else if(S.isData3DTexture)ct?(ut&&e.texStorage3D(s.TEXTURE_3D,$t,et,tt.width,tt.height,tt.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,U,tt.data)):e.texImage3D(s.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,dt,U,tt.data);else if(S.isFramebufferTexture){if(ut)if(ct)e.texStorage2D(s.TEXTURE_2D,$t,et,tt.width,tt.height);else{let at=tt.width,Dt=tt.height;for(let qt=0;qt<$t;qt++)e.texImage2D(s.TEXTURE_2D,qt,et,at,Dt,0,dt,U,null),at>>=1,Dt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),tt.parentNode!==at){at.appendChild(tt),h.add(S),at.onpaint=Dt=>{let qt=Dt.changedElements;for(let yt of h)qt.includes(yt.image)&&(yt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let qt=s.RGBA,yt=s.RGBA,de=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,qt,yt,de,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ct&&ut){let at=zt(ft[0]);e.texStorage2D(s.TEXTURE_2D,$t,et,at.width,at.height)}for(let at=0,Dt=ft.length;at<Dt;at++)j=ft[at],ct?Lt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,dt,U,j):e.texImage2D(s.TEXTURE_2D,at,et,dt,U,j);S.generateMipmaps=!1}else if(ct){if(ut){let at=zt(tt);e.texStorage2D(s.TEXTURE_2D,$t,et,at.width,at.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,U,tt)}else e.texImage2D(s.TEXTURE_2D,0,et,dt,U,tt);T(S)&&S.mipmapsAutoUpdate===!0&&M(rt),gt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function jt(P,S,q){if(S.image.length!==6)return;let rt=Kt(P,S),it=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let ht=i.get(it);if(it.version!==ht.__version||rt===!0){e.activeTexture(s.TEXTURE0+q);let gt=ie.getPrimaries(ie.workingColorSpace),Q=S.colorSpace===hn?null:ie.getPrimaries(S.colorSpace),tt=S.colorSpace===hn||gt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,et=[];for(let yt=0;yt<6;yt++)!dt&&!U?et[yt]=y(S.image[yt],!0,n.maxCubemapSize):et[yt]=U?S.image[yt].image:S.image[yt],et[yt]=Nt(S,et[yt]);let j=et[0],ft=r.convert(S.format,S.colorSpace),ct=r.convert(S.type),ut=_(S.internalFormat,ft,ct,S.normalized,S.colorSpace),Lt=S.isVideoTexture!==!0,$t=ht.__version===void 0||rt===!0,at=it.dataReady,Dt=b(S,j);Wt(s.TEXTURE_CUBE_MAP,S);let qt;if(S.isDepthTexture){if(ut=x(S.format===cn,S.type),$t)if(Lt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,j.width,j.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,j.width,j.height,0,ft,ct,null)}else if(dt){Lt&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,ut,j.width,j.height);for(let yt=0;yt<6;yt++){qt=et[yt].mipmaps;for(let de=0;de<qt.length;de++){let We=qt[de];S.format!==we?ft!==null?Lt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,de,0,0,We.width,We.height,ft,We.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,de,ut,We.width,We.height,0,We.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,de,0,0,We.width,We.height,ft,ct,We.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,de,ut,We.width,We.height,0,ft,ct,We.data)}}}else{if(qt=S.mipmaps,Lt&&$t){qt.length>0&&Dt++;let yt=zt(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,ut,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(U){Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,et[yt].width,et[yt].height,ft,ct,et[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,et[yt].width,et[yt].height,0,ft,ct,et[yt].data);for(let de=0;de<qt.length;de++){let un=qt[de].image[yt].image;Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,de+1,0,0,un.width,un.height,ft,ct,un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,de+1,ut,un.width,un.height,0,ft,ct,un.data)}}else{Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ft,ct,et[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,ft,ct,et[yt]);for(let de=0;de<qt.length;de++){let We=qt[de];Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,de+1,0,0,ft,ct,We.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,de+1,ut,ft,ct,We.image[yt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ht.__version=it.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function se(P,S,q,rt,it,ht){let gt=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),tt=_(q.internalFormat,gt,Q,q.normalized,q.colorSpace),dt=i.get(S),U=i.get(q);if(U.__renderTarget=S,!dt.__hasExternalTextures){let et=Math.max(1,S.width>>ht),j=Math.max(1,S.height>>ht);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ht,tt,et,j,S.depth,0,gt,Q,null):e.texImage2D(it,ht,tt,et,j,0,gt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,it,U.__webglTexture,0,Te(S)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,it,U.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ei(P,S,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){let rt=S.depthTexture,it=rt&&rt.isDepthTexture?rt.type:null,ht=x(S.stencilBuffer,it),gt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(S),ht,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(S),ht,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ht,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,P)}else{let rt=S.textures;for(let it=0;it<rt.length;it++){let ht=rt[it],gt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),tt=_(ht.internalFormat,gt,Q,ht.normalized,ht.colorSpace);vt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(S),tt,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(S),tt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,tt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(P,S,q){let rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(S.depthTexture);it.__renderTarget=S;let ht=rt?S.depthTexture.image[0]:S.depthTexture.image;(!it.__webglTexture||ht.width!==S.width||ht.height!==S.height)&&(ht.width=S.width,ht.height=S.height,S.depthTexture.needsUpdate=!0),rt?nt(S.depthTexture,0):st(S.depthTexture,0);let gt=it.__webglTexture,Q=Te(S),tt=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,dt=S.depthTexture.format===cn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===bi)vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,tt,gt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,dt,tt,gt,0);else if(S.depthTexture.format===cn)vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,tt,gt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,dt,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(P){let S=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",it)};rt.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=rt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let rt=0;rt<6;rt++)ge(S.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?ge(S.__webglFramebuffer[0],P,0):ge(S.__webglFramebuffer,P,0);else if(q){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=s.createRenderbuffer(),ei(S.__webglDepthbuffer[rt],P,!1);else{let it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ht)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ei(S.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(P,S,q){let rt=i.get(P);S!==void 0&&se(rt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Oe(P)}function Fe(P){let S=P.texture,q=i.get(P),rt=i.get(S);P.addEventListener("dispose",N),C(P);let it=P.textures,ht=P.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(gt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=S.version,o.memory.textures++),ht){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let tt=0;tt<S.mipmaps.length;tt++)q.__webglFramebuffer[Q][tt]=s.createFramebuffer()}else q.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)q.__webglFramebuffer[Q]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(gt)for(let Q=0,tt=it.length;Q<tt;Q++){let dt=i.get(it[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&vt(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let tt=it[Q];q.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let dt=r.convert(tt.format,tt.colorSpace),U=r.convert(tt.type),et=_(tt.internalFormat,dt,U,tt.normalized,tt.colorSpace,P.isXRRenderTarget===!0),j=Te(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,et,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ei(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)se(q.__webglFramebuffer[Q][tt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else se(q.__webglFramebuffer[Q],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(S)?M(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let Q=0,tt=it.length;Q<tt;Q++){let dt=it[Q],U=i.get(dt),et=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),Wt(et,dt),se(q.__webglFramebuffer,P,dt,s.COLOR_ATTACHMENT0+Q,et,0),T(dt)&&M(et)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,rt.__webglTexture),Wt(Q,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)se(q.__webglFramebuffer[tt],P,S,s.COLOR_ATTACHMENT0,Q,tt);else se(q.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,Q,0);T(S)?M(Q):S.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Oe(P)}function z(P){let S=P.textures;for(let q=0,rt=S.length;q<rt;q++){let it=S[q];if(T(it)&&it.mipmapsAutoUpdate===!0){let ht=R(P),gt=i.get(it).__webglTexture;e.bindTexture(ht,gt),M(ht),e.unbindTexture()}}}let Se=[];function xe(P){if(P.samples>0){if(vt(P)===!1){let S=P.textures,q=P.width,rt=P.height,it=s.COLOR_BUFFER_BIT,ht=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=i.get(P),Q=S.length>1;if(Q)for(let dt=0;dt<S.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<S.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let U=i.get(S[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,q,rt,0,0,q,rt,it,s.NEAREST),c===!0&&(Se.length=0,Se.push(s.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Se.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<S.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let U=i.get(S[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Te(P){return Math.min(n.maxSamples,P.samples)}function vt(P){let S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function He(P){let S=o.render.frame;d.get(P)!==S&&(d.set(P,S),P.update())}function Nt(P,S){let q=P.colorSpace,rt=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Vi&&q!==hn&&(ie.getTransfer(q)===ue?(rt!==we||it!==Ke)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",q)),S}function zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=bt,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=ot,this.setTexture2D=st,this.setTexture2DArray=lt,this.setTexture3D=mt,this.setTextureCube=nt,this.rebindTextures=Je,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=vt,this.dispose=F}function hx(s,t){function e(i,n=hn){let r,o=ie.getTransfer(n);if(i===Ke)return s.UNSIGNED_BYTE;if(i===zo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ko)return s.UNSIGNED_SHORT_5_5_5_1;if(i===jl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ql)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===$l)return s.BYTE;if(i===Jl)return s.SHORT;if(i===Cs)return s.UNSIGNED_SHORT;if(i===Ho)return s.INT;if(i===fi)return s.UNSIGNED_INT;if(i===gi)return s.FLOAT;if(i===pi)return s.HALF_FLOAT;if(i===tc)return s.ALPHA;if(i===ec)return s.RGB;if(i===we)return s.RGBA;if(i===bi)return s.DEPTH_COMPONENT;if(i===cn)return s.DEPTH_STENCIL;if(i===Go)return s.RED;if(i===Vo)return s.RED_INTEGER;if(i===In)return s.RG;if(i===Wo)return s.RG_INTEGER;if(i===Xo)return s.RGBA_INTEGER;if(i===fr||i===pr||i===mr||i===gr)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Yo||i===Zo||i===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===Jo||i===jo||i===Qo||i===ta||i===xr||i===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$o||i===Jo)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qo)return r.COMPRESSED_R11_EAC;if(i===ta)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xr)return r.COMPRESSED_RG11_EAC;if(i===ea)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ia||i===na||i===sa||i===ra||i===oa||i===aa||i===la||i===ca||i===ha||i===ua||i===da||i===fa||i===pa||i===ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ia)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===na)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ra)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===aa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===la)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ca)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ha)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ua)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===da)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ma)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ga||i===xa||i===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ga)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ya||i===_a||i===vr||i===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new De({vertexShader:ux,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new me(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends Bi{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new wc,p={},y=e.getContextAttributes(),T=null,M=null,R=[],_=[],x=new Pt,b=null,C=null,w=new ze;w.viewport=new ce;let L=new ze;L.viewport=new ce;let N=[w,L],G=new Fo,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=R[V];return st===void 0&&(st=new bs,R[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=R[V];return st===void 0&&(st=new bs,R[V]=st),st.getGripSpace()},this.getHand=function(V){let st=R[V];return st===void 0&&(st=new bs,R[V]=st),st.getHandSpace()};function H(V){let st=_.indexOf(V.inputSource);if(st===-1)return;let lt=R[st];lt!==void 0&&(lt.update(V.inputSource,V.frame,l||o),lt.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",K);for(let V=0;V<R.length;V++){let st=_[V];st!==null&&(_[V]=null,R[V].disconnect(st))}I=null,F=null,g.reset();for(let V in p)delete p[V];if(t.setRenderTarget(T),f=null,u=null,h=null,n=null,M=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",k),n.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,mt=null,nt=null;y.depth&&(nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?cn:bi,mt=y.stencil?Zn:fi);let Rt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Rt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Pe(u.textureWidth,u.textureHeight,{format:we,type:Ke,depthTexture:new wi(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,lt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Pe(f.framebufferWidth,f.framebufferHeight,{format:we,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),bt.setContext(n),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(V){for(let st=0;st<V.removed.length;st++){let lt=V.removed[st],mt=_.indexOf(lt);mt>=0&&(_[mt]=null,R[mt].disconnect(lt))}for(let st=0;st<V.added.length;st++){let lt=V.added[st],mt=_.indexOf(lt);if(mt===-1){for(let Rt=0;Rt<R.length;Rt++)if(Rt>=_.length){_.push(lt),mt=Rt;break}else if(_[Rt]===null){_[Rt]=lt,mt=Rt;break}if(mt===-1)break}let nt=R[mt];nt&&nt.connect(lt)}}function B(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let st=V.near,lt=V.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),G.near=L.near=w.near=st,G.far=L.far=w.far=lt,(I!==G.near||F!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,F=G.far),G.layers.mask=V.layers.mask|6,w.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;let mt=V.parent,nt=G.cameras;B(G,mt);for(let Rt=0;Rt<nt.length;Rt++)B(nt[Rt],mt);G.projectionMatrix.copy(w.projectionMatrix),G.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),Z(V,G,mt)};function Z(V,st,lt){lt===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(lt.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=vs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(V){return p[V]};let $=null;function ot(V,st){if(d=st.getViewerPose(l||o),m=st,d!==null){let lt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let mt=!1;lt.length!==G.cameras.length&&(G.cameras.length=0,mt=!0);for(let At=0;At<lt.length;At++){let Wt=lt[At],Kt=null;if(f!==null)Kt=f.getViewport(Wt);else{let Ce=h.getViewSubImage(u,Wt);Kt=Ce.viewport,At===0&&(t.setRenderTargetTextures(M,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(M))}let Gt=N[At];Gt===void 0&&(Gt=new ze,Gt.layers.enable(At),Gt.viewport=new ce,N[At]=Gt),Gt.matrix.fromArray(Wt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Wt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),At===0&&(G.matrix.copy(Gt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),mt===!0&&G.cameras.push(Gt)}let nt=n.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let At=h.getDepthInformation(lt[0]);At&&At.isValid&&At.texture&&g.init(At,n.renderState)}if(nt&&nt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let At=0;At<lt.length;At++){let Wt=lt[At].camera;if(Wt){let Kt=p[Wt];Kt||(Kt=new nr,p[Wt]=Kt);let Gt=h.getCameraImage(Wt);Kt.sourceTexture=Gt}}}}for(let lt=0;lt<R.length;lt++){let mt=_[lt],nt=R[lt];mt!==null&&nt!==void 0&&nt.update(mt,st,l||o)}$&&$(V,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let bt=new Gu;bt.setAnimationLoop(ot),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}},fx=new Yt,ju=new Ot;ju.set(-1,0,0,0,1,0,0,0,1);function px(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,cc(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,y,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,T):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ti&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ti&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),T=y.envMap,M=y.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ju),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ti&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function mx(s,t,e,i){let n={},r={};function o(y,T){let M=T.program;i.uniformBlockBinding(y,M,n[y.id])}function a(y,T){let M=n[y.id];M===void 0&&(m(y),M=c(y),n[y.id]=M,y.addEventListener("dispose",g));let R=T.program;i.updateUBOMapping(y,R);let _=t.render.frame;r[y.id]!==_&&(l(y),r[y.id]=_)}function c(y){let T=s.createBuffer(),M=y.__size,R=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,M,R),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function l(y){let T=n[y.id],M=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let _=0,x=M.length;_<x;_++){let b=M[_];if(Array.isArray(b))for(let C=0,w=b.length;C<w;C++)d(b[C],_,C,R);else d(b,_,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,T,M,R){if(u(y,T,M,R)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let w=x[C],L=v(w,!0);h(w,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,y.__data)}}function h(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function u(y,T,M,R){let _=y.value,x=T+"_"+M;if(Array.isArray(_)){R[x]===void 0&&(R[x]=[]);let b=R[x],C=!1;for(let w=0;w<_.length;w++)f(_[w],b,w)===!0&&(C=!0);return C}return f(_,R,x)}function f(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let R=T[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(y){let T=y.uniforms,M=0,R=16;for(let x=0,b=T.length;x<b;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let w=0,L=C.length;w<L;w++){let N=C[w],G=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(T[x])||Array.isArray(N.value),F=M;for(let k=0,K=G.length;k<K;k++){let B=G[k],Z=v(B,I),$=M%R,ot=$%Z.boundary,bt=$+ot;M+=ot,bt!==0&&R-bt<Z.storage&&(M+=R-bt),k===0&&(F=M),M+=Z.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((M-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let _=M%R;return _>0&&(M+=R-_),y.__size=M,y.__cache={},this}function v(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let T=y.target;T.removeEventListener("dispose",g),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function p(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:p}}var gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function xx(){return Xi===null&&(Xi=new Si(gx,16,16,In,pi),Xi.name="DFG_LUT",Xi.minFilter=pe,Xi.magFilter=pe,Xi.wrapS=Ye,Xi.wrapT=Ye,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var wa=class{constructor(t={}){let{canvas:e=uu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ke}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=f,g=new Set([Xo,Wo,Vo]),p=new Set([Ke,fi,Cs,Zn,zo,ko]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,_=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,N=null,G=null,I=null,F=null;this._outputColorSpace=Le;let H=0,k=0,K=null,B=-1,Z=null,$=new ce,ot=new ce,bt=null,V=new Ut(0),st=0,lt=e.width,mt=e.height,nt=1,Rt=null,Vt=null,At=new ce(0,0,lt,mt),Wt=new ce(0,0,lt,mt),Kt=!1,Gt=new _n,Ce=new xo,Xt=!1,jt=!1,se=new Yt,ei=new D,ge=new ce,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Fe(){return K===null?nt:1}let z=i;function Se(E,O){return e.getContext(E,O)}let xe,Te,vt,He,Nt,zt,P,S,q,rt,it,ht,gt,Q,tt,dt,U,et,j,ft,ct,ut,Lt;try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let O="webgl2";if(z=Se(O,E),z===null)throw Se(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Bt("WebGLRenderer: "+E.message),E}function $t(){xe=new A0(z),xe.init(),ct=new hx(z,xe),Te=new x0(z,xe,t,ct),vt=new lx(z,xe),Te.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),G=z.createFramebuffer(),I=z.createFramebuffer(),F=z.createFramebuffer(),He=new I0(z),Nt=new Zg,zt=new cx(z,xe,vt,Nt,Te,ct,He),P=new R0(w),S=new Df(z),ut=new m0(z,S),q=new C0(z,S,He,ut),rt=new D0(z,q,S,ut,He),et=new L0(z,Te,zt),tt=new v0(Nt),it=new Yg(w,P,xe,Te,ut,tt),ht=new px(w,Nt),gt=new $g,Q=new ix(xe),U=new p0(w,P,vt,rt,m,c),dt=new ax(w,rt,Te),Lt=new mx(z,He,Te,vt),j=new g0(z,xe,He),ft=new P0(z,xe,He),He.programs=it.programs,w.capabilities=Te,w.extensions=xe,w.properties=Nt,w.renderLists=gt,w.shadowMap=dt,w.state=vt,w.info=He}v!==Ke&&(C=new N0(v,e.width,e.height,a,n,r));let at=new Rc(w,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(E){E!==void 0&&(nt=E,this.setSize(lt,mt,!1))},this.getSize=function(E){return E.set(lt,mt)},this.setSize=function(E,O,J=!0){if(at.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=E,mt=O,e.width=Math.floor(E*nt),e.height=Math.floor(O*nt),J===!0&&(e.style.width=E+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(lt*nt,mt*nt).floor()},this.setDrawingBufferSize=function(E,O,J){lt=E,mt=O,nt=J,e.width=Math.floor(E*J),e.height=Math.floor(O*J),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===Ke){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(At)},this.setViewport=function(E,O,J,X){E.isVector4?At.set(E.x,E.y,E.z,E.w):At.set(E,O,J,X),vt.viewport($.copy(At).multiplyScalar(Fe()).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,O,J,X){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,O,J,X),vt.scissor(ot.copy(Wt).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){vt.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){Rt=E},this.setTransparentSort=function(E){Vt=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let X=0;if(E){let Y=!1;if(K!==null){let xt=K.texture.format;Y=g.has(xt)}if(Y){let xt=K.texture.type,Et=p.has(xt),pt=U.getClearColor(),St=U.getClearAlpha(),Ct=pt.r,kt=pt.g,te=pt.b;Et?(y[0]=Ct,y[1]=kt,y[2]=te,y[3]=St,z.clearBufferuiv(z.COLOR,0,y)):(T[0]=Ct,T[1]=kt,T[2]=te,T[3]=St,z.clearBufferiv(z.COLOR,0,T))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),U.dispose(),gt.dispose(),Q.dispose(),zt.dispose(),Nt.dispose(),P.dispose(),rt.dispose(),q.dispose(),ut.dispose(),Lt.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",Xc),at.removeEventListener("sessionend",qc),Fn.stop()};function Dt(E){E.preventDefault(),rc("WebGLRenderer: Context Lost."),L=!0}function qt(){rc("WebGLRenderer: Context Restored."),L=!1;let E=He.autoReset,O=dt.enabled,J=dt.autoUpdate,X=dt.needsUpdate,Y=dt.type;$t(),He.autoReset=E,dt.enabled=O,dt.autoUpdate=J,dt.needsUpdate=X,dt.type=Y}function yt(E){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function de(E){let O=E.target;O.removeEventListener("dispose",de),We(O)}function We(E){un(E),Nt.remove(E)}function un(E){let O=Nt.get(E).programs;O!==void 0&&(O.forEach(function(J){it.releaseProgram(J)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,X,Y,xt){O===null&&(O=Oe);let Et=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,pt=Pd(E,O,J,X,Y);vt.setMaterial(X,Et);let St=J.index,Ct=1;if(X.wireframe===!0){if(St=q.getWireframeAttribute(J),St===void 0)return;Ct=2}let kt=J.drawRange,te=J.attributes.position,Tt=kt.start*Ct,ee=(kt.start+kt.count)*Ct;xt!==null&&(Tt=Math.max(Tt,xt.start*Ct),ee=Math.min(ee,(xt.start+xt.count)*Ct)),St!==null?(Tt=Math.max(Tt,0),ee=Math.min(ee,St.count)):te!=null&&(Tt=Math.max(Tt,0),ee=Math.min(ee,te.count));let Ne=ee-Tt;if(Ne<0||Ne===1/0)return;ut.setup(Y,X,pt,J,St);let _e,ve=j;if(St!==null&&(_e=S.get(St),ve=ft,ve.setIndex(_e)),Y.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*Fe()),ve.setMode(z.LINES)):ve.setMode(z.TRIANGLES);else if(Y.isLine){let ii=X.linewidth;ii===void 0&&(ii=1),vt.setLineWidth(ii*Fe()),Y.isLineSegments?ve.setMode(z.LINES):Y.isLineLoop?ve.setMode(z.LINE_LOOP):ve.setMode(z.LINE_STRIP)}else Y.isPoints?ve.setMode(z.POINTS):Y.isSprite&&ve.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))ve.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ii=Y._multiDrawStarts,wt=Y._multiDrawCounts,li=Y._multiDrawCount,le=St?S.get(St).bytesPerElement:1,Nn=Nt.get(X).currentProgram.getUniforms();for(let ni=0;ni<li;ni++)Nn.setValue(z,"_gl_DrawID",ni),ve.render(ii[ni]/le,wt[ni])}else if(Y.isInstancedMesh)ve.renderInstances(Tt,Ne,Y.count);else if(J.isInstancedBufferGeometry){let ii=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,wt=Math.min(J.instanceCount,ii);ve.renderInstances(Tt,Ne,wt)}else ve.render(Tt,Ne)};function Wc(E,O,J,X){N!==null&&E.isNodeMaterial&&N.setObject(X,E),Xt===!0&&tt.setState(E,J,!1),E.transparent===!0&&E.side===Ze&&E.forceSinglePass===!1?(E.side=ti,E.needsUpdate=!0,Bs(E,O,X),E.side=Wi,E.needsUpdate=!0,Bs(E,O,X),E.side=Ze):Bs(E,O,X)}this.compile=function(E,O,J=null){J===null&&(J=E),N!==null&&N.renderStart(E,O,J),_=Q.get(J),_.init(O),b.push(_),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),E!==J&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights(),N!==null&&N.updateLights(_.state.lightsArray),jt=this.localClippingEnabled,Xt=tt.init(this.clippingPlanes,jt),Xt===!0&&tt.setGlobalState(this.clippingPlanes,O),N!==null&&dt.render(_.state.shadowsArray,J,O);let X=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let pt=xt[Et];Wc(pt,J,O,Y),X.add(pt)}else Wc(xt,J,O,Y),X.add(xt)}),_=b.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(E,O,J=null){let X=this.compile(E,O,J);return new Promise(Y=>{function xt(){if(X.forEach(function(Et){let St=Nt.get(Et).currentProgram;(St===void 0||St.isReady())&&X.delete(Et)}),X.size===0){Y(E);return}setTimeout(xt,10)}xe.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ol=null;function Ad(E){ol&&ol(E)}function Xc(){Fn.stop()}function qc(){Fn.start()}let Fn=new Gu;Fn.setAnimationLoop(Ad),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(E){ol=E,at.setAnimationLoop(E),E===null?Fn.stop():Fn.start()},at.addEventListener("sessionstart",Xc),at.addEventListener("sessionend",qc),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,O);let J=at.enabled===!0&&at.isPresenting===!0,X=C!==null&&(K===null||J)&&C.begin(w,K);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,O,K),_=Q.get(E,b.length),_.init(O),_.state.textureUnits=zt.getTextureUnits(),b.push(_),se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ce.setFromArrayCamera(O):Gt.setFromProjectionMatrix(se,Ci,O.reversedDepth),jt=this.localClippingEnabled,Xt=tt.init(this.clippingPlanes,jt),R=gt.get(E,x.length),R.init(),x.push(R),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Et=w.xr.getDepthSensingMesh();Et!==null&&al(Et,O,-1/0,w.sortObjects)}al(E,O,0,w.sortObjects),R.finish(),N!==null&&N.updateLights(_.state.lightsArray),w.sortObjects===!0&&R.sort(Rt,Vt),Je=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Je&&U.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&tt.beginShadows();let Y=_.state.shadowsArray;if(dt.render(Y,E,O),Xt===!0&&tt.endShadows(),(X&&C.hasRenderPass())===!1){let Et=R.opaque,pt=R.transmissive;if(_.setupLights(),O.isArrayCamera){let St=O.cameras;if(pt.length>0)for(let Ct=0,kt=St.length;Ct<kt;Ct++){let te=St[Ct];Zc(Et,pt,E,te)}Je&&U.render(E);for(let Ct=0,kt=St.length;Ct<kt;Ct++){let te=St[Ct];Yc(R,E,te,te.viewport)}}else pt.length>0&&Zc(Et,pt,E,O),Je&&U.render(E),Yc(R,E,O)}K!==null&&k===0&&(zt.updateMultisampleRenderTarget(K),zt.updateRenderTargetMipmap(K)),X&&C.end(w),E.isScene===!0&&E.onAfterRender(w,E,O),ut.resetDefaultState(),B=-1,Z=null,b.pop(),b.length>0?(_=b[b.length-1],zt.setTextureUnits(_.state.textureUnits),Xt===!0&&tt.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,N!==null&&N.renderEnd()};function al(E,O,J,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let Et=O.isArrayCamera?Ce:Gt;if(!E.frustumCulled||E.intersectsFrustum(Et)){X&&ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(se);let pt=rt.update(E),St=E.material;St.visible&&R.push(E,pt,St,J,ge.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=O.isArrayCamera?Ce:Gt;if(!E.frustumCulled||E.intersectsFrustum(Et)){let pt=rt.update(E),St=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ge.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),ge.copy(pt.boundingSphere.center)),ge.applyMatrix4(E.matrixWorld).applyMatrix4(se)),Array.isArray(St)){let Ct=pt.groups;for(let kt=0,te=Ct.length;kt<te;kt++){let Tt=Ct[kt],ee=St[Tt.materialIndex];ee&&ee.visible&&R.push(E,pt,ee,J,ge.z,Tt,O)}}else St.visible&&R.push(E,pt,St,J,ge.z,null,O)}}}let xt=E.children;for(let Et=0,pt=xt.length;Et<pt;Et++)al(xt[Et],O,J,X)}function Yc(E,O,J,X){let{opaque:Y,transmissive:xt,transparent:Et}=E;_.setupLightsView(J),Xt===!0&&tt.setGlobalState(w.clippingPlanes,J),X&&vt.viewport($.copy(X)),Y.length>0&&Ir(Y,O,J),xt.length>0&&Ir(xt,O,J),Et.length>0&&Ir(Et,O,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Zc(E,O,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[X.id]===void 0){let Tt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[X.id]=new Pe(1,1,{generateMipmaps:!0,type:Tt?pi:Ke,minFilter:zi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let xt=_.state.transmissionRenderTarget[X.id],Et=X.viewport||$;xt.setSize(Et.z*w.transmissionResolutionScale,Et.w*w.transmissionResolutionScale);let pt=w.getRenderTarget(),St=w.getActiveCubeFace(),Ct=w.getActiveMipmapLevel();w.setRenderTarget(xt),w.getClearColor(V),st=w.getClearAlpha(),st<1&&w.setClearColor(16777215,.5),w.clear(),Je&&U.render(J);let kt=w.toneMapping;w.toneMapping=mi;let te=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),_.setupLightsView(X),Xt===!0&&tt.setGlobalState(w.clippingPlanes,X),Ir(E,J,X),zt.updateMultisampleRenderTarget(xt),zt.updateRenderTargetMipmap(xt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ee=0,Ne=O.length;ee<Ne;ee++){let _e=O[ee],{object:ve,geometry:ii,material:wt,group:li}=_e;if(wt.side===Ze&&ve.layers.test(X.layers)){let le=wt.side;wt.side=ti,wt.needsUpdate=!0,Kc(ve,J,X,ii,wt,li),wt.side=le,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(zt.updateMultisampleRenderTarget(xt),zt.updateRenderTargetMipmap(xt))}w.setRenderTarget(pt,St,Ct),w.setClearColor(V,st),te!==void 0&&(X.viewport=te),w.toneMapping=kt}function Ir(E,O,J){let X=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,xt=E.length;Y<xt;Y++){let Et=E[Y],{object:pt,geometry:St,group:Ct}=Et,kt=Et.material;kt.allowOverride===!0&&X!==null&&(kt=X),pt.layers.test(J.layers)&&Kc(pt,O,J,St,kt,Ct)}}function Kc(E,O,J,X,Y,xt){N!==null&&Y.isNodeMaterial&&N.setObject(E,Y),E.onBeforeRender(w,O,J,X,Y,xt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(w,O,J,X,E,xt),Y.transparent===!0&&Y.side===Ze&&Y.forceSinglePass===!1?(Y.side=ti,Y.needsUpdate=!0,w.renderBufferDirect(J,O,X,Y,E,xt),Y.side=Wi,Y.needsUpdate=!0,w.renderBufferDirect(J,O,X,Y,E,xt),Y.side=Ze):w.renderBufferDirect(J,O,X,Y,E,xt),E.onAfterRender(w,O,J,X,Y,xt)}function $c(E){let O=0;for(let J of E)J.texture!==null&&O++;return O}function Bs(E,O,J){O.isScene!==!0&&(O=Oe);let X=Nt.get(E),Y=_.state.lights,xt=_.state.shadowsArray,Et=Y.state.version,pt=it.getParameters(E,Y.state,xt,O,J,_.state.lightProbeGridArray),St=it.getProgramCacheKey(pt),Ct=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=P.get(E.envMap||X.environment,kt),X.envMapRotation=X.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",de),Ct=new Map,X.programs=Ct,X.programVariants=new Map);let te=Ct.get(St);if(te!==void 0){if(X.currentProgram===te&&X.lightsStateVersion===Et)return jc(E,pt),te}else pt.uniforms=it.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,J,pt),E.onBeforeCompile(pt,w),te=it.acquireProgram(pt,St),Ct.set(St,te),X.uniforms=pt.uniforms;let Tt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=tt.uniform),jc(E,pt),X.needsLights=Ld(E),X.lightsStateVersion=Et,X.needsLights&&(Tt.ambientLightColor.value=Y.state.ambient,Tt.lightProbe.value=Y.state.probe,Tt.sunLights.value=Y.state.sun,Tt.sunLightShadows.value=Y.state.sunShadow,Tt.directionalLights.value=Y.state.directional,Tt.directionalLightShadows.value=Y.state.directionalShadow,Tt.spotLights.value=Y.state.spot,Tt.spotLightShadows.value=Y.state.spotShadow,Tt.rectAreaLights.value=Y.state.rectArea,Tt.ltc_1.value=Y.state.rectAreaLTC1,Tt.ltc_2.value=Y.state.rectAreaLTC2,Tt.pointLights.value=Y.state.point,Tt.pointLightShadows.value=Y.state.pointShadow,Tt.hemisphereLights.value=Y.state.hemi,Tt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Tt.sunShadowCascade.value=Y.state.sunShadowCascade,Tt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Tt.spotLightMatrix.value=Y.state.spotLightMatrix,Tt.spotLightMap.value=Y.state.spotLightMap,Tt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=$c(_.state.lightProbeGridArray),X.currentProgram=te,X.uniformsList=null,te}function Cd(E,O,J,X,Y){let xt=Nt.get(E),Et=xt.currentProgram.id+","+X+","+Y,pt=xt.programVariants.get(Et);return pt===void 0?(pt=Bs(E,O,J),xt.programVariants.set(Et,pt)):(xt.currentProgram=pt,xt.uniformsList=null,xt.outputColorSpace=X,xt.toneMapping=Y),pt}function Jc(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Is.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function jc(E,O){let J=Nt.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Pd(E,O,J,X,Y){O.isScene!==!0&&(O=Oe),zt.resetTextureUnits();let xt=O.fog,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,pt=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ie.workingColorSpace,St=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ct=P.get(X.envMap||Et,St),kt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,te=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!J.morphAttributes.position,ee=!!J.morphAttributes.normal,Ne=!!J.morphAttributes.color,_e=mi;X.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(_e=w.toneMapping);let ve=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ii=ve!==void 0?ve.length:0,wt=Nt.get(X),li=_.state.lights;if(Xt===!0&&(jt===!0||E!==Z)){let Ae=E===Z&&X.id===B;tt.setState(X,E,Ae)}let le=!1,Nn=!1;X.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==li.state.version||Y.isBatchedMesh&&wt.batching===!1||!Y.isBatchedMesh&&wt.batching===!0||Y.isBatchedMesh&&wt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&wt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&wt.instancing===!1||!Y.isInstancedMesh&&wt.instancing===!0||Y.isSkinnedMesh&&wt.skinning===!1||!Y.isSkinnedMesh&&wt.skinning===!0||Y.isInstancedMesh&&wt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&wt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&wt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&wt.instancingMorph===!1&&Y.morphTexture!==null||wt.envMap!==Ct||X.fog===!0&&wt.fog!==xt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==kt||wt.vertexTangents!==te||wt.morphTargets!==Tt||wt.morphNormals!==ee||wt.morphColors!==Ne||wt.morphTargetsCount!==ii||wt.numLightProbeGrids!==$c(_.state.lightProbeGridArray)?le=!0:(wt.outputColorSpace!==pt||wt.toneMapping!==_e)&&(Nn=!0):(le=!0,wt.__version=X.version);let ni=wt.currentProgram;(le===!0||Nn===!0)&&(ni=Nn===!0?Cd(X,O,Y,pt,_e):Bs(X,O,Y),N&&X.isNodeMaterial&&N.onUpdateProgram(X,ni,wt));let Lr=!1,dn=!1,Un=!1,re=ni.getUniforms(),je=wt.uniforms;if(vt.useProgram(ni.program)&&(Lr=!0,dn=!0,Un=!0),X.id!==B&&(B=X.id,dn=!0),Lr||Z!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),re.setValue(z,"projectionMatrix",E.projectionMatrix),re.setValue(z,"viewMatrix",E.matrixWorldInverse);let Xe=re.map.cameraPosition;Xe!==void 0&&Xe.setValue(z,ei.setFromMatrixPosition(E.matrixWorld)),Te.logarithmicDepthBuffer&&re.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&re.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,dn=!0,Un=!0)}if(wt.needsLights&&(li.state.sunShadowMap.length>0&&re.setValue(z,"sunShadowMap",li.state.sunShadowMap,zt),li.state.directionalShadowMap.length>0&&re.setValue(z,"directionalShadowMap",li.state.directionalShadowMap,zt),li.state.spotShadowMap.length>0&&re.setValue(z,"spotShadowMap",li.state.spotShadowMap,zt),li.state.pointShadowMap.length>0&&re.setValue(z,"pointShadowMap",li.state.pointShadowMap,zt)),Y.isSkinnedMesh){re.setOptional(z,Y,"bindMatrix"),re.setOptional(z,Y,"bindMatrixInverse");let Ae=Y.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),re.setValue(z,"boneTexture",Ae.boneTexture,zt))}Y.isBatchedMesh&&(re.setOptional(z,Y,"batchingTexture"),re.setValue(z,"batchingTexture",Y._matricesTexture,zt),re.setOptional(z,Y,"batchingIdTexture"),re.setValue(z,"batchingIdTexture",Y._indirectTexture,zt),re.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&re.setValue(z,"batchingColorTexture",Y._colorsTexture,zt));let Di=J.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&et.update(Y,J,ni),(dn||wt.receiveShadow!==Y.receiveShadow)&&(wt.receiveShadow=Y.receiveShadow,re.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(je.envMapIntensity.value=O.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=xx()),dn){if(re.setValue(z,"toneMappingExposure",w.toneMappingExposure),wt.needsLights&&Id(je,Un),xt&&X.fog===!0&&ht.refreshFogUniforms(je,xt),ht.refreshMaterialUniforms(je,X,nt,mt,_.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Ae=M,Xe=0;for(let $i of _.state.lightProbeGridArray)$i.texture!==null&&(Ae.textures[Xe]=$i.texture,Ae.min[Xe]=$i.boundingBox.min,Ae.max[Xe]=$i.boundingBox.max,Ae.resolution[Xe]=$i.resolution,Xe++);for(let $i in Ae)Ae[$i].length=Xe;je.probesSH.value=Ae.textures,je.probesMin.value=Ae.min,je.probesMax.value=Ae.max,je.probesResolution.value=Ae.resolution}Is.upload(z,Jc(wt),je,zt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Is.upload(z,Jc(wt),je,zt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&re.setValue(z,"center",Y.center),re.setValue(z,"modelViewMatrix",Y.modelViewMatrix),re.setValue(z,"normalMatrix",Y.normalMatrix),re.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Ae=X.uniformsGroups;for(let Xe=0,$i=Ae.length;Xe<$i;Xe++){let th=Ae[Xe];Lt.update(th,ni),Lt.bind(th,ni)}}return ni}function Id(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Ld(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(E,O,J){let X=Nt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Nt.get(E.texture).__webglTexture=O,Nt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=Nt.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,J=0){K=E,H=O,k=J;let X=null,Y=!1,xt=!1;if(E){let pt=Nt.get(E);if(pt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,pt.__webglFramebuffer),$.copy(E.viewport),ot.copy(E.scissor),bt=E.scissorTest,vt.viewport($),vt.scissor(ot),vt.setScissorTest(bt),B=-1;return}else if(pt.__webglFramebuffer===void 0)zt.setupRenderTarget(E);else if(pt.__hasExternalTextures)zt.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let kt=E.depthTexture;if(pt.__boundDepthTexture!==kt){if(kt!==null&&Nt.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let Ct=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ct[O])?X=Ct[O][J]:X=Ct[O],Y=!0):E.samples>0&&zt.useMultisampledRTT(E)===!1?X=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ct)?X=Ct[J]:X=Ct,$.copy(E.viewport),ot.copy(E.scissor),bt=E.scissorTest}else $.copy(At).multiplyScalar(nt).floor(),ot.copy(Wt).multiplyScalar(nt).floor(),bt=Kt;if(J!==0&&(X=G),vt.bindFramebuffer(z.FRAMEBUFFER,X)&&vt.drawBuffers(E,X),vt.viewport($),vt.scissor(ot),vt.setScissorTest(bt),Y){let pt=Nt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,J)}else if(xt){let pt=O;for(let St=0;St<E.textures.length;St++){let Ct=Nt.get(E.textures[St]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+St,Ct.__webglTexture,J,pt)}}else if(E!==null&&J!==0){let pt=Nt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,J)}B=-1};function Qc(E){let O=Nt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Te.textureFormatReadable(E.format),O.__typeReadable=Te.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,J,X,Y,xt,Et,pt=0){if(!(E&&E.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St){vt.bindFramebuffer(z.FRAMEBUFFER,St);try{let Ct=E.textures[pt],kt=Ct.format,te=Ct.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let Tt=Qc(Ct);if(Tt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&J>=0&&J<=E.height-Y&&z.readPixels(O,J,X,Y,ct.convert(kt),ct.convert(te),xt)}finally{let Ct=K!==null?Nt.get(K).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,X,Y,xt,Et,pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St)if(O>=0&&O<=E.width-X&&J>=0&&J<=E.height-Y){vt.bindFramebuffer(z.FRAMEBUFFER,St);let Ct=E.textures[pt],kt=Ct.format,te=Ct.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let Tt=Qc(Ct);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),z.readPixels(O,J,X,Y,ct.convert(kt),ct.convert(te),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ne=K!==null?Nt.get(K).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Ne);let _e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await fu(z,_e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ee),z.deleteSync(_e),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let X=Math.pow(2,-J),Y=Math.floor(E.image.width*X),xt=Math.floor(E.image.height*X),Et=O!==null?O.x:0,pt=O!==null?O.y:0;zt.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Et,pt,Y,xt),vt.unbindTexture()},this.copyTextureToTexture=function(E,O,J=null,X=null,Y=0,xt=0){let Et,pt,St,Ct,kt,te,Tt,ee,Ne,_e=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(J!==null)Et=J.max.x-J.min.x,pt=J.max.y-J.min.y,St=J.isBox3?J.max.z-J.min.z:1,Ct=J.min.x,kt=J.min.y,te=J.isBox3?J.min.z:0;else{let re=Math.pow(2,-Y);Et=Math.floor(_e.width*re),pt=Math.floor(_e.height*re),E.isDataArrayTexture?St=_e.depth:E.isData3DTexture?St=Math.floor(_e.depth*re):St=1,Ct=0,kt=0,te=0}X!==null?(Tt=X.x,ee=X.y,Ne=X.z):(Tt=0,ee=0,Ne=0);let ve=ct.convert(O.format),ii=ct.convert(O.type),wt;O.isData3DTexture?(zt.setTexture3D(O,0),wt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(zt.setTexture2DArray(O,0),wt=z.TEXTURE_2D_ARRAY):(zt.setTexture2D(O,0),wt=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let li=vt.getParameter(z.UNPACK_ROW_LENGTH),le=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),Nn=vt.getParameter(z.UNPACK_SKIP_PIXELS),ni=vt.getParameter(z.UNPACK_SKIP_ROWS),Lr=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,_e.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ct),vt.pixelStorei(z.UNPACK_SKIP_ROWS,kt),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,te);let dn=E.isDataArrayTexture||E.isData3DTexture,Un=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let re=Nt.get(E),je=Nt.get(O),Di=Nt.get(re.__renderTarget),Ae=Nt.get(je.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Di.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Xe=0;Xe<St;Xe++)dn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(E).__webglTexture,Y,te+Xe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,xt,Ne+Xe)),z.blitFramebuffer(Ct,kt,Ct+Et,kt+pt,Tt,ee,Tt+Et,ee+pt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Nt.has(E)){let re=Nt.get(E),je=Nt.get(O);vt.bindFramebuffer(z.READ_FRAMEBUFFER,I),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Di=0;Di<St;Di++)dn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.__webglTexture,Y,te+Di):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,re.__webglTexture,Y),Un?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.__webglTexture,xt,Ne+Di):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,je.__webglTexture,xt),Y!==0?z.blitFramebuffer(Ct,kt,Ct+Et,kt+pt,Tt,ee,Tt+Et,ee+pt,z.COLOR_BUFFER_BIT,z.NEAREST):Un?z.copyTexSubImage3D(wt,xt,Tt,ee,Ne+Di,Ct,kt,Et,pt):z.copyTexSubImage2D(wt,xt,Tt,ee,Ct,kt,Et,pt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(wt,xt,Tt,ee,Ne,Et,pt,St,ve,ii,_e.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(wt,xt,Tt,ee,Ne,Et,pt,St,ve,_e.data):z.texSubImage3D(wt,xt,Tt,ee,Ne,Et,pt,St,ve,ii,_e):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,Tt,ee,Et,pt,ve,ii,_e.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,Tt,ee,_e.width,_e.height,ve,_e.data):z.texSubImage2D(z.TEXTURE_2D,xt,Tt,ee,Et,pt,ve,ii,_e);vt.pixelStorei(z.UNPACK_ROW_LENGTH,li),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,le),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Nn),vt.pixelStorei(z.UNPACK_SKIP_ROWS,ni),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Lr),xt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(wt),vt.unbindTexture()},this.initRenderTarget=function(E){Nt.get(E).__webglFramebuffer===void 0&&zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?zt.setTextureCube(E,0):E.isData3DTexture?zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?zt.setTexture2DArray(E,0):zt.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){H=0,k=0,K=null,vt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var $n={off:0,light:.22,medium:.56,heavy:.96};function td(s){return s<=.02?"off":s<=.38?"light":s<=.76?"medium":"heavy"}function ai(s){return`${s.fixtureId}:${s.member}`}function Fs(){return{panRad:0,tiltRad:0,dimmer:0,colorA:[1,1,1],colorB:[1,1,1],splitMix:0,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:1,prismSpread:0,prismAngle:0,prismRpm:0,prismLinear:!1,zoomRad:16*Math.PI/180,focus:0,frost:0,strobeHz:0,strobeOn:!0}}function vx(s){return!Number.isFinite(s)||s<=0?12:s>100?Math.min(32,Math.pow(s/1e3,.72)*1.45):s}function Cc(s){let t=s.scene,e=new Map;for(let o of t.models)e.set(o.id,o);let i=[],n=[];for(let o of t.structures){let[a,c,l]=o.size;if(o.kind==="truss"||o.kind==="pipe"||o.kind==="totem"){let d=o.kind==="totem"||c>a&&c>l,h=d?"vertical":a>=l?"x":"z",u=d?c:Math.max(a,l),f=d?Math.max(a,l):o.kind==="pipe"?.06:Math.max(.12,Math.min(c,Math.min(a,l)));i.push({id:o.id,name:o.name,kind:o.kind,position:[...o.position],rotation:[...o.rotation],length:Math.max(.5,u),orientation:h,size:f})}else{let d=o.kind==="booth"?"dj_booth":o.kind==="stage"?"stage":o.kind==="table"?Math.abs(a-l)<.15?"table_round":"table_rect":"speaker",[h,u,f,m]=o.rotation,v=Math.atan2(2*(m*u+h*f),1-2*(u*u+f*f));n.push({id:o.id,name:o.name,kind:d,position:[...o.position],rotationY:v,width:Math.max(.1,a),height:Math.max(.05,c),depth:Math.max(.1,l)})}}let r=t.fixtures.map(o=>{let a=e.get(o.modelId),c=o.address>0?o.address:0,l=c>0?Math.floor((c-1)/512)+1:0,d=c>0?(c-1)%512+1:0,h=a?.category??"moving_head";return{fixtureId:o.fixtureId,member:o.member,name:o.name,modelId:o.modelId,dmxAddress:d||void 0,universe:l||void 0,category:h,position:[...o.position],rotation:[...o.rotation],mount:"world",panRangeDeg:a?.panRangeDeg??540,tiltRangeDeg:a?.tiltRangeDeg??270,minBeamDeg:a?.minBeamDeg??6,maxBeamDeg:a?.maxBeamDeg??28,maxFlux:vx(a?.maxFlux??14),rangeM:a?.rangeM??16,castsShadow:a?.castsShadow??!0,throwsLight:a?.throwsLight??!0,hiddenByRig:!o.visible,pixelCount:a?.pixelCount??1,physical:a?{widthM:a.size[0],heightM:a.size[1],depthM:a.size[2],source:a.source}:void 0}});return{venueId:t.venueId,rigId:t.rigId,name:t.name,generation:s.generation,revision:s.sceneRevision,patchRevision:s.patchRevision,room:{...t.room},trusses:i,props:n,focusPoints:t.focusPoints.map(o=>({id:o.id,name:o.name,position:[...o.position]})),cameras:t.cameras.map(o=>({...o,position:[...o.position],target:[...o.target]})),fixtures:r,modelsById:e,diagnostics:[...t.diagnostics]}}var yx=1515608147,_x=1,Ac=32,ed=64,bx=8192,Qu=65535;var Mx=4;function Sx(s){if(s.byteLength<Ac)return null;let t=new DataView(s);if(t.getUint32(0,!0)!==yx)return null;let i=t.getUint16(4,!0);if(i!==_x)return null;let n=t.getUint16(6,!0),r=t.getUint32(8,!0),o=t.getFloat64(12,!0),a=t.getUint16(20,!0),c=t.getUint32(22,!0),l=t.getUint32(26,!0),d=t.getUint16(30,!0);return d!==ed||a>bx||s.byteLength!==Ac+a*d?null:{version:i,flags:n,sequence:r,clockMs:o,fixtureCount:a,generation:c,patchRevision:l,stride:d}}function id(s){let t=Sx(s);if(!t)return null;let e=new DataView(s),i=new Array(t.fixtureCount);for(let n=0;n<t.fixtureCount;n++){let r=Ac+n*ed,o=e.getUint8(r+49),a=o&15,c=a>=2?Math.min(8,a):1,l=(o&128)!==0,d=e.getUint8(r+50),h=c>=2?d>0?d*.25:l?14:10:0,u=c>=2?e.getInt8(r+51):0;i[n]={slotIndex:n,flags:e.getUint32(r+0,!0),panDeg:e.getFloat32(r+4,!0),tiltDeg:e.getFloat32(r+8,!0),dimmer:e.getFloat32(r+12,!0),c0:e.getFloat32(r+16,!0),c1:e.getFloat32(r+20,!0),c2:e.getFloat32(r+24,!0),white:e.getFloat32(r+28,!0),amber:e.getFloat32(r+32,!0),uv:e.getFloat32(r+36,!0),beamAngleDeg:e.getFloat32(r+40,!0),wheel1Id:e.getUint16(r+44,!0),wheel2Id:e.getUint16(r+46,!0),shutterMode:e.getUint8(r+48),strobeRateHz:e.getFloat32(r+52,!0),openDuty:e.getFloat32(r+56,!0),shutterAnchorMs:e.getUint32(r+60,!0),prismFacets:c,prismLinear:l,prismSpreadDeg:h,prismRpm:u}}return{header:t,records:i}}function Yi(s){return s<0?0:s>1?1:s}function nd(s,t,e){let i=t?.mixer??"rgb",n=1,r=1,o=1;i==="rgb"?(n=Yi(s.c0+s.white*.92+s.amber*1+s.uv*.35),r=Yi(s.c1+s.white*.92+s.amber*.55+s.uv*.05),o=Yi(s.c2+s.white*.92+s.uv*.95)):i==="cmy"&&(n=Yi(1-s.c0+s.white*.35+s.amber*.45),r=Yi(1-s.c1+s.white*.35+s.amber*.2),o=Yi(1-s.c2+s.white*.35+s.uv*.45));let a=[n,r,o],c=[n,r,o],l=0;if(t&&s.wheel1Id!==Qu){let T=t.wheel1.find(M=>M.id===s.wheel1Id);T&&(a=[n*T.colorA[0],r*T.colorA[1],o*T.colorA[2]],c=[n*T.colorB[0],r*T.colorB[1],o*T.colorB[2]],l=Yi(T.splitMix))}if(t&&s.wheel2Id!==Qu){let T=t.wheel2.find(M=>M.id===s.wheel2Id);T&&(a=[a[0]*T.colorA[0],a[1]*T.colorA[1],a[2]*T.colorA[2]],c=[c[0]*T.colorB[0],c[1]*T.colorB[1],c[2]*T.colorB[2]],l=Math.max(l,Yi(T.splitMix)))}let d=!0,h=Yi(s.dimmer),u=Yi(s.openDuty>0?s.openDuty:.35);if((s.flags&Mx)!==0)h=0,d=!1;else if(s.shutterMode===1)d=!1;else if(s.shutterMode===2&&s.strobeRateHz>.05)d=Math.max(0,(e-s.shutterAnchorMs)*.001)*s.strobeRateHz%1<u;else if(s.shutterMode===3&&s.strobeRateHz>.05){let M=Math.max(0,(e-s.shutterAnchorMs)*.001)*s.strobeRateHz%1,R=M<.5?M*2:(1-M)*2;h*=.15+.85*R,d=!0}else if(s.shutterMode===4&&s.strobeRateHz>.05){let T=Math.max(0,(e-s.shutterAnchorMs)*.001),M=Math.floor(T*s.strobeRateHz),R=Math.sin((M+1)*12.9898+s.slotIndex*78.233)*43758.5453;d=R-Math.floor(R)<u}let f=s.beamAngleDeg>.5?s.beamAngleDeg:t?.minBeamDeg??16,m=s.prismFacets!==void 0&&s.prismFacets>=2?Math.min(8,Math.round(s.prismFacets)):1,v=m>=2?!!s.prismLinear:!1,g=m>=2?s.prismSpreadDeg&&s.prismSpreadDeg>0?s.prismSpreadDeg:v?14:10:0,p=m>=2?s.prismRpm??0:0,y=m>=2&&Math.abs(p)>.01?e*.001*(p*Math.PI*2/60)%(Math.PI*2):0;return{panRad:s.panDeg*Math.PI/180,tiltRad:s.tiltDeg*Math.PI/180,dimmer:h,colorA:a,colorB:c,splitMix:l,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:m,prismSpread:g*Math.PI/180,prismAngle:y,prismRpm:p,prismLinear:v,zoomRad:Math.max(1.5,Math.min(140,f))*Math.PI/180,focus:0,frost:0,strobeHz:s.shutterMode===2?s.strobeRateHz:0,strobeOn:d,shutterMode:s.shutterMode,openDuty:u,shutterAnchorMs:s.shutterAnchorMs}}var Ex=new Set(["home","top","front","side","fit"]),Tx=new Set(["auto","lite","balanced","ultra"]),sd=new Set(["off","light","medium","heavy"]),wx=new Set(["off","name","id","address","selected"]),Rx=new Set(["live","setup"]),Ax=new Set(["select","move","rotate"]),rd=new Set(["hung","upright","floor","side","world"]);function Ca(s){return Array.isArray(s)&&s.length===3&&typeof s[0]=="number"&&typeof s[1]=="number"&&typeof s[2]=="number"&&Number.isFinite(s[0])&&Number.isFinite(s[1])&&Number.isFinite(s[2])}function od(s){return Array.isArray(s)&&s.length===4&&typeof s[0]=="number"&&typeof s[1]=="number"&&typeof s[2]=="number"&&typeof s[3]=="number"&&Number.isFinite(s[0])&&Number.isFinite(s[1])&&Number.isFinite(s[2])&&Number.isFinite(s[3])}function Cx(s,t,e,i,n){return!i||i===e||s!==i?!1:n&&n!=="null"?t===n:!0}var Pa=class{constructor(){A(this,"handlers",new Set);A(this,"onMessageBound");A(this,"disposed",!1);this.onMessageBound=t=>{this.disposed||Cx(t.source,t.origin,window,window.parent,window.location.origin)&&this.handleRawInbound(t.data)},window.addEventListener("message",this.onMessageBound),window.sxViz={...window.sxViz??{},receive:t=>{this.disposed||this.handleRawInbound(t)}}}onMessage(t){return this.handlers.add(t),()=>{this.handlers.delete(t)}}send(t){if(this.disposed)return;let e=JSON.stringify(t);try{let i=window.chrome?.webview;if(i&&typeof i.postMessage=="function"){i.postMessage(e);return}let n=window.webkit?.messageHandlers?.sx;if(n&&typeof n.postMessage=="function"){n.postMessage(e);return}if(window.parent&&typeof window.parent.postMessage=="function"&&window.parent!==window){let r=window.location.origin&&window.location.origin!=="null"?window.location.origin:"*";window.parent.postMessage(e,r)}}catch(i){console.error("[sxViz] bridge send failed:",i)}}sendError(t){this.send({type:"error",message:t})}dispose(){this.disposed=!0,window.removeEventListener("message",this.onMessageBound),this.handlers.clear()}handleRawInbound(t){let e=t;if(typeof t=="string"){let n=t.trim();if(!n.startsWith("{"))return;try{e=JSON.parse(n)}catch(r){this.sendError(`Invalid JSON message: ${String(r)}`);return}}let i=Px(e);if(i)for(let n of this.handlers)try{n(i)}catch(r){this.sendError(`Bridge handler error: ${String(r)}`)}}};function Px(s){if(!s||typeof s!="object")return null;let t=s,e=t.type;if(typeof e!="string")return null;switch(e){case"active.set":return typeof t.active!="boolean"?null:{type:"active.set",active:t.active};case"view.options":{let i={type:"view.options"};if(typeof t.tier=="string"&&Tx.has(t.tier)&&(i.tier=t.tier),typeof t.fpsCap=="number"&&Number.isFinite(t.fpsCap)&&(i.fpsCap=Math.max(0,Math.min(120,t.fpsCap))),typeof t.haze=="number"&&Number.isFinite(t.haze))i.haze=Math.max(0,Math.min(1,t.haze));else if(typeof t.haze=="string"&&sd.has(t.haze)){let n=t.haze;i.hazePreset=n,i.haze=$n[n]}if(typeof t.hazePreset=="string"&&sd.has(t.hazePreset)){let n=t.hazePreset;i.hazePreset=n,i.haze=$n[n]}return typeof t.ambient=="number"&&Number.isFinite(t.ambient)&&(i.ambient=Math.max(0,Math.min(1,t.ambient))),typeof t.exposure=="number"&&Number.isFinite(t.exposure)&&(i.exposure=Math.max(.2,Math.min(3,t.exposure))),typeof t.labels=="boolean"&&(i.labels=t.labels),typeof t.labelMode=="string"&&wx.has(t.labelMode)&&(i.labelMode=t.labelMode),typeof t.lineMode=="boolean"&&(i.lineMode=t.lineMode),i}case"camera.preset":{if(typeof t.name=="string"){let i=t.name.trim();if(Ex.has(i)||i.length>0&&i.length<=64&&/^[a-zA-Z0-9 _-]+$/.test(i))return{type:"camera.preset",name:i}}return null}case"select.set":{if(!Array.isArray(t.ids))return null;let i=[];for(let n of t.ids)if(n&&typeof n=="object"&&typeof n.fixtureId=="string"){let r=n,o=typeof r.member=="number"&&Number.isFinite(r.member)?Math.max(0,Math.floor(r.member)):0;i.push({fixtureId:r.fixtureId,member:o})}return{type:"select.set",ids:i}}case"mode.set":return typeof t.mode=="string"&&Rx.has(t.mode)?{type:"mode.set",mode:t.mode}:null;case"tool.set":return typeof t.tool=="string"&&Ax.has(t.tool)?{type:"tool.set",tool:t.tool}:null;case"scene":return t.version===1&&t.scene&&typeof t.scene=="object"?{type:"scene.load",envelope:t}:null;case"scene.load":{if(t.envelope&&typeof t.envelope=="object")return{type:"scene.load",envelope:t.envelope};if(t.scene&&typeof t.scene=="object"){let i=t.scene;if(i.type==="scene"&&i.version===1&&i.scene)return{type:"scene.load",envelope:i};if(i.room&&Array.isArray(i.fixtures))return{type:"scene.load",scene:t.scene,revision:typeof t.revision=="number"?t.revision:void 0,patchRevision:typeof t.patchRevision=="number"?t.patchRevision:void 0}}return null}case"scene.patch":{let i=[];if(Array.isArray(t.fixtures))for(let n of t.fixtures){if(!n||typeof n!="object")continue;let r=n;if(typeof r.fixtureId!="string")continue;let o={fixtureId:r.fixtureId,member:typeof r.member=="number"&&Number.isFinite(r.member)?Math.max(0,Math.floor(r.member)):0};Ca(r.position)&&(o.position=r.position),od(r.rotation)&&(o.rotation=r.rotation),typeof r.mount=="string"&&rd.has(r.mount)&&(o.mount=r.mount),(typeof r.parentId=="string"||r.parentId===null)&&(o.parentId=r.parentId),typeof r.distanceAlongM=="number"&&Number.isFinite(r.distanceAlongM)&&(o.distanceAlongM=r.distanceAlongM),typeof r.hiddenByRig=="boolean"&&(o.hiddenByRig=r.hiddenByRig),typeof r.throwsLight=="boolean"&&(o.throwsLight=r.throwsLight),typeof r.locked=="boolean"&&(o.locked=r.locked),i.push(o)}return{type:"scene.patch",revision:typeof t.revision=="number"?t.revision:void 0,room:t.room&&typeof t.room=="object"?t.room:void 0,fixtures:i}}case"preview.ghost":{if(!Array.isArray(t.items))return null;let i=[];for(let n of t.items){if(!n||typeof n!="object")continue;let r=n;if(!Ca(r.position)||!od(r.rotation))continue;let o=typeof r.mount=="string"&&rd.has(r.mount)?r.mount:"hung";i.push({label:typeof r.label=="string"?r.label:void 0,position:r.position,rotation:r.rotation,mount:o})}return{type:"preview.ghost",items:i}}case"stream.open":return typeof t.streamPath!="string"||t.streamPath.length===0?null:{type:"stream.open",version:typeof t.version=="number"?t.version:1,streamPath:t.streamPath};case"stream.close":return{type:"stream.close"};case"media.snapshot":return{type:"media.snapshot"};case"media.record":{if(t.action!=="start"&&t.action!=="stop")return null;let i=typeof t.fps=="number"&&Number.isFinite(t.fps)?Math.max(15,Math.min(30,t.fps)):void 0;return{type:"media.record",action:t.action,fps:i}}case"camera.path":{let i=t.action;if(i!=="addKey"&&i!=="clear"&&i!=="play"&&i!=="stop"&&i!=="setKeys")return null;let n=Array.isArray(t.keys)?t.keys.filter(r=>!!r&&typeof r=="object").filter(r=>Ca(r.position)&&Ca(r.target)).map(r=>({position:r.position,target:r.target,fovDeg:typeof r.fovDeg=="number"&&Number.isFinite(r.fovDeg)?Math.max(15,Math.min(100,r.fovDeg)):void 0,durationSec:typeof r.durationSec=="number"&&Number.isFinite(r.durationSec)?Math.max(.2,Math.min(60,r.durationSec)):void 0})):void 0;return{type:"camera.path",action:i,keys:n,loop:typeof t.loop=="boolean"?t.loop:void 0}}case"view.presentation":return typeof t.enabled!="boolean"?null:{type:"view.presentation",enabled:t.enabled};default:return null}}var Ix=`
uniform mat4 uTextureMatrix;
varying vec4 vReflUv;
varying vec3 vWorldPos;

void main() {
  vec4 worldPos = modelMatrix * vec4( position, 1.0 );
  vWorldPos = worldPos.xyz;
  vReflUv = uTextureMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,Lx=`
uniform sampler2D uReflectionMap;
uniform vec2 uTexelSize;
uniform vec4 uDanceRect; // cx, cz, halfW, halfL
uniform float uDanceStrength;
uniform float uOuterStrength;

varying vec4 vReflUv;
varying vec3 vWorldPos;

void main() {
  vec2 uv = vReflUv.xy / max( vReflUv.w, 0.0001 );
  if ( uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 ) {
    discard;
  }

  // Smooth mask distinguishing polished dance floor from satin outer floor
  vec2 d = abs( vWorldPos.xz - uDanceRect.xy ) - uDanceRect.zw;
  float edgeDist = max( d.x, d.y );
  float hasDance = step( 0.1, uDanceRect.z ) * step( 0.1, uDanceRect.w );
  float inDance = ( 1.0 - smoothstep( -0.06, 0.06, edgeDist ) ) * hasDance;

  vec3 viewDir = normalize( cameraPosition - vWorldPos );
  float ndotv = max( viewDir.y, 0.0 );
  // Schlick Fresnel curve: grazing angles gleam, top-down stays subtle so floor grid/gobos remain sharp
  float fresnel = pow( 1.0 - ndotv, 2.6 );

  // Distance-modulated blur simulates real glossy ballroom/marley floor micro-roughness
  float blurScale = mix( 2.8, 1.15, inDance );
  vec2 o = uTexelSize * blurScale;
  vec3 col = texture2D( uReflectionMap, uv ).rgb * 0.40;
  col += texture2D( uReflectionMap, clamp( uv + vec2( -o.x, -o.y ), 0.002, 0.998 ) ).rgb * 0.15;
  col += texture2D( uReflectionMap, clamp( uv + vec2(  o.x, -o.y ), 0.002, 0.998 ) ).rgb * 0.15;
  col += texture2D( uReflectionMap, clamp( uv + vec2( -o.x,  o.y ), 0.002, 0.998 ) ).rgb * 0.15;
  col += texture2D( uReflectionMap, clamp( uv + vec2(  o.x,  o.y ), 0.002, 0.998 ) ).rgb * 0.15;

  float baseStr = mix( uOuterStrength, uDanceStrength, inDance );
  float alpha = baseStr * mix( 0.32, 1.0, fresnel );
  // Fade slightly at very steep overhead views so plan views remain crisp
  alpha *= smoothstep( 0.97, 0.72, ndotv );

  if ( alpha <= 0.005 ) {
    discard;
  }

  // Dark glossy marley/ballroom reflection tint (never turns floor into a bright chrome mirror)
  gl_FragColor = vec4( col * 0.82, clamp( alpha, 0.0, 0.44 ) );
}
`,Ia=class{constructor(t){A(this,"mesh");A(this,"tier","balanced");A(this,"halfFloatSupported");A(this,"renderTarget",null);A(this,"material");A(this,"virtualCamera",new ze);A(this,"reflectorPlane",new ci);A(this,"normal",new D);A(this,"reflectorWorldPosition",new D);A(this,"cameraWorldPosition",new D);A(this,"rotationMatrix",new Yt);A(this,"lookAtPosition",new D(0,0,-1));A(this,"clipPlane",new ce);A(this,"view",new D);A(this,"target",new D);A(this,"q",new ce);A(this,"textureMatrix",new Yt);A(this,"dummyTex");this.halfFloatSupported=t,this.dummyTex=new Si(new Uint8Array([0,0,0,255]),1,1,we),this.dummyTex.needsUpdate=!0,this.material=new De({vertexShader:Ix,fragmentShader:Lx,uniforms:{uReflectionMap:{value:this.dummyTex},uTextureMatrix:{value:this.textureMatrix},uTexelSize:{value:new Pt(1/512,1/512)},uDanceRect:{value:new ce(0,0,4.25,4.25)},uDanceStrength:{value:.44},uOuterStrength:{value:.14}},transparent:!0,depthWrite:!1,blending:Cn,toneMapped:!1});let e=new me(18,24);this.mesh=new W(e,this.material),this.mesh.rotation.x=-Math.PI*.5,this.mesh.position.y=.008,this.mesh.renderOrder=2,this.mesh.name="FloorReflectionOverlay",this.mesh.visible=!1}isEnabled(){return this.tier!=="lite"&&this.renderTarget!==null}setTier(t){this.tier=t,this.rebuildTarget()}setRoom(t){let e=this.mesh.geometry;this.mesh.geometry=new me(t.width,t.length),e.dispose();let i=t.danceFloorOffsetX??0,n=t.danceFloorOffsetZ??0,r=Math.max(0,t.danceFloorWidth*.5),o=Math.max(0,t.danceFloorLength*.5);this.material.uniforms.uDanceRect.value.set(i,n,r,o)}forceRebuild(){this.rebuildTarget()}render(t,e,i,n=[]){if(this.tier==="lite"||!this.renderTarget){this.mesh.visible=!1;return}if(i.updateMatrixWorld(),this.mesh.updateMatrixWorld(),this.reflectorWorldPosition.setFromMatrixPosition(this.mesh.matrixWorld),this.cameraWorldPosition.setFromMatrixPosition(i.matrixWorld),this.rotationMatrix.extractRotation(this.mesh.matrixWorld),this.normal.set(0,0,1).applyMatrix4(this.rotationMatrix),this.view.subVectors(this.reflectorWorldPosition,this.cameraWorldPosition),this.view.dot(this.normal)>0||this.cameraWorldPosition.y<=.04){this.mesh.visible=!1;return}this.view.reflect(this.normal).negate(),this.view.add(this.reflectorWorldPosition),this.rotationMatrix.extractRotation(i.matrixWorld),this.lookAtPosition.set(0,0,-1).applyMatrix4(this.rotationMatrix),this.lookAtPosition.add(this.cameraWorldPosition),this.target.subVectors(this.reflectorWorldPosition,this.lookAtPosition),this.target.reflect(this.normal).negate(),this.target.add(this.reflectorWorldPosition),this.virtualCamera.position.copy(this.view),this.virtualCamera.up.set(0,1,0).applyMatrix4(this.rotationMatrix),this.virtualCamera.up.reflect(this.normal),this.virtualCamera.lookAt(this.target),this.virtualCamera.near=i.near,this.virtualCamera.far=i.far,this.virtualCamera.fov=i.fov,this.virtualCamera.aspect=i.aspect,this.virtualCamera.updateMatrixWorld(),this.virtualCamera.projectionMatrix.copy(i.projectionMatrix),this.virtualCamera.projectionMatrix.elements[8]*=-1,this.virtualCamera.projectionMatrix.elements[12]*=-1,this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.virtualCamera.projectionMatrix),this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse),this.textureMatrix.multiply(this.mesh.matrixWorld),this.reflectorPlane.setFromNormalAndCoplanarPoint(this.normal,this.reflectorWorldPosition),this.reflectorPlane.applyMatrix4(this.virtualCamera.matrixWorldInverse),this.clipPlane.set(this.reflectorPlane.normal.x,this.reflectorPlane.normal.y,this.reflectorPlane.normal.z,this.reflectorPlane.constant);let r=this.virtualCamera.projectionMatrix;this.q.x=(Math.sign(this.clipPlane.x)+r.elements[8])/r.elements[0],this.q.y=(Math.sign(this.clipPlane.y)+r.elements[9])/r.elements[5],this.q.z=-1,this.q.w=(1+r.elements[10])/r.elements[14];let o=this.clipPlane.dot(this.q);Math.abs(o)>1e-6&&(this.clipPlane.multiplyScalar(2/o),r.elements[2]=this.clipPlane.x,r.elements[6]=this.clipPlane.y,r.elements[10]=this.clipPlane.z+1-.004,r.elements[14]=this.clipPlane.w);let a=n.map(d=>d.visible);for(let d of n)d.visible=!1;this.mesh.visible=!1;let c=t.getRenderTarget(),l=t.toneMapping;t.toneMapping=mi,t.setRenderTarget(this.renderTarget),t.setViewport(0,0,this.renderTarget.width,this.renderTarget.height),t.clear(!0,!0,!1),t.render(e,this.virtualCamera),t.toneMapping=l,t.setRenderTarget(c);for(let d=0;d<n.length;d++)n[d].visible=a[d];this.mesh.visible=!0}dispose(){this.disposeTarget(),this.mesh.geometry.dispose(),this.material.dispose(),this.dummyTex.dispose()}rebuildTarget(){if(this.disposeTarget(),this.tier==="lite"){this.mesh.visible=!1,this.material.uniforms.uReflectionMap.value=this.dummyTex;return}let t=this.tier==="ultra"?768:512,e=this.halfFloatSupported?pi:Ke;this.renderTarget=new Pe(t,t,{type:e,format:we,minFilter:pe,magFilter:pe,depthBuffer:!0,stencilBuffer:!1}),this.material.uniforms.uReflectionMap.value=this.renderTarget.texture,this.material.uniforms.uTexelSize.value.set(1/t,1/t),this.material.uniforms.uDanceStrength.value=this.tier==="ultra"?.36:.32,this.material.uniforms.uOuterStrength.value=this.tier==="ultra"?.1:.08}disposeTarget(){this.renderTarget&&(this.renderTarget.dispose(),this.renderTarget=null)}};var La=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,Dx=`
uniform sampler2D uInput;
uniform sampler2D uVolumetric;
uniform float uUseVolumetric;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;

void main() {
  vec3 c = texture2D( uInput, vUv ).rgb;
  if ( uUseVolumetric > 0.5 ) {
    c += texture2D( uVolumetric, vUv ).rgb * 0.55;
  }
  float br = max( c.r, max( c.g, c.b ) );
  float soft = br - uThreshold + uKnee;
  soft = clamp( soft, 0.0, 2.0 * uKnee );
  soft = soft * soft / max( 4.0 * uKnee, 0.0001 );
  float contrib = max( soft, br - uThreshold ) / max( br, 0.0001 );
  gl_FragColor = vec4( c * max( contrib, 0.0 ), 1.0 );
}
`,Fx=`
uniform sampler2D uInput;
uniform vec2 uTexelSize;
varying vec2 vUv;

void main() {
  vec2 o = uTexelSize * 1.25;
  vec3 c = texture2D( uInput, vUv ).rgb * 0.5;
  c += texture2D( uInput, vUv + vec2( -o.x, -o.y ) ).rgb * 0.125;
  c += texture2D( uInput, vUv + vec2(  o.x, -o.y ) ).rgb * 0.125;
  c += texture2D( uInput, vUv + vec2( -o.x,  o.y ) ).rgb * 0.125;
  c += texture2D( uInput, vUv + vec2(  o.x,  o.y ) ).rgb * 0.125;
  gl_FragColor = vec4( c, 1.0 );
}
`,Nx=`
uniform sampler2D uInput;
uniform sampler2D uHigher;
uniform vec2 uTexelSize;
uniform float uBlend;
varying vec2 vUv;

void main() {
  vec2 o = uTexelSize * 1.4;
  vec3 up = texture2D( uInput, vUv + vec2( -o.x, -o.y ) ).rgb * 0.125;
  up += texture2D( uInput, vUv + vec2(  o.x, -o.y ) ).rgb * 0.125;
  up += texture2D( uInput, vUv + vec2( -o.x,  o.y ) ).rgb * 0.125;
  up += texture2D( uInput, vUv + vec2(  o.x,  o.y ) ).rgb * 0.125;
  up += texture2D( uInput, vUv ).rgb * 0.5;
  vec3 hi = texture2D( uHigher, vUv ).rgb;
  gl_FragColor = vec4( hi + up * uBlend, 1.0 );
}
`,Ux=`
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform sampler2D uVolumetric;
uniform vec2 uVolTexelSize;
uniform float uUseVolumetric;
uniform float uBloomStrength;
uniform float uExposure;
varying vec2 vUv;

vec3 agxDefaultContrastApprox( vec3 x ) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return + 15.5     * x4 * x2
         - 40.14    * x4 * x
         + 31.96    * x4
         - 6.868    * x2 * x
         + 0.4298   * x2
         + 0.1191   * x
         - 0.00232;
}

vec3 agxToneMap( vec3 val ) {
  const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
    vec3( 0.6274, 0.0691, 0.0164 ),
    vec3( 0.3293, 0.9195, 0.0880 ),
    vec3( 0.0433, 0.0113, 0.8956 )
  );
  const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
    vec3( 1.6605, -0.1246, -0.0182 ),
    vec3( -0.5876, 1.1329, -0.1006 ),
    vec3( -0.0728, -0.0083, 1.1187 )
  );
  const mat3 AgXInsetMatrix = mat3(
    vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
    vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
    vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
  );
  const mat3 AgXOutsetMatrix = mat3(
    vec3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826 ),
    vec3( -0.11060664309660323, 1.157823702216272, -0.11060664309660294 ),
    vec3( -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 )
  );

  val = max( val, vec3( 0.0 ) );
  val = LINEAR_SRGB_TO_LINEAR_REC2020 * val;
  val = AgXInsetMatrix * val;
  val = max( val, vec3( 1e-10 ) );
  val = log2( val );
  val = ( val - ( -12.47393 ) ) / ( 4.026069 - ( -12.47393 ) );
  val = clamp( val, 0.0, 1.0 );
  val = agxDefaultContrastApprox( val );
  val = AgXOutsetMatrix * val;
  // Convert AgX display-encoded curve back to linear before sRGB encode (matches THREE.AgXToneMapping)
  val = pow( max( vec3( 0.0 ), val ), vec3( 2.2 ) );
  val = LINEAR_REC2020_TO_LINEAR_SRGB * val;
  return clamp( val, 0.0, 1.0 );
}

vec3 linearToSrgb( vec3 c ) {
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow( max( c, vec3( 0.0 ) ), vec3( 1.0 / 2.4 ) ) - 0.055;
  return mix( lo, hi, step( vec3( 0.0031308 ), c ) );
}

void main() {
  vec3 hdr = texture2D( uScene, vUv ).rgb;
  if ( uUseVolumetric > 0.5 ) {
    // 5-tap smooth tent upsample hides half-res raymarch dithering cleanly
    vec2 o = uVolTexelSize * 0.85;
    vec3 vol = texture2D( uVolumetric, vUv ).rgb * 0.36;
    vol += texture2D( uVolumetric, vUv + vec2( -o.x, -o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2(  o.x, -o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2( -o.x,  o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2(  o.x,  o.y ) ).rgb * 0.16;
    hdr += vol;
  }
  vec3 bloom = texture2D( uBloom, vUv ).rgb;
  hdr += bloom * uBloomStrength;
  hdr *= uExposure;

  vec3 mapped = agxToneMap( hdr );
  gl_FragColor = vec4( linearToSrgb( mapped ), 1.0 );
}
`,Da=class{constructor(t){A(this,"tier","balanced");A(this,"width",1);A(this,"height",1);A(this,"exposure",1.12);A(this,"halfFloatSupported",!0);A(this,"hdrTarget",null);A(this,"hdrDepthTex",null);A(this,"volTarget",null);A(this,"bloomDownTargets",[]);A(this,"bloomUpTargets",[]);A(this,"quadScene",new Oi);A(this,"quadCamera",new kn(-1,1,1,-1,0,1));A(this,"quadGeo",new me(2,2));A(this,"quadMesh");A(this,"brightMat");A(this,"downMat");A(this,"upMat");A(this,"compositeMat");A(this,"dummyTex");this.halfFloatSupported=t,this.dummyTex=new Si(new Uint8Array([0,0,0,255]),1,1,we),this.dummyTex.needsUpdate=!0,this.brightMat=new De({vertexShader:La,fragmentShader:Dx,uniforms:{uInput:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uUseVolumetric:{value:0},uThreshold:{value:.82},uKnee:{value:.45}},depthTest:!1,depthWrite:!1}),this.downMat=new De({vertexShader:La,fragmentShader:Fx,uniforms:{uInput:{value:this.dummyTex},uTexelSize:{value:new Pt(1,1)}},depthTest:!1,depthWrite:!1}),this.upMat=new De({vertexShader:La,fragmentShader:Nx,uniforms:{uInput:{value:this.dummyTex},uHigher:{value:this.dummyTex},uTexelSize:{value:new Pt(1,1)},uBlend:{value:.85}},depthTest:!1,depthWrite:!1}),this.compositeMat=new De({vertexShader:La,fragmentShader:Ux,uniforms:{uScene:{value:this.dummyTex},uBloom:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uVolTexelSize:{value:new Pt(1/640,1/400)},uUseVolumetric:{value:0},uBloomStrength:{value:.34},uExposure:{value:this.exposure}},depthTest:!1,depthWrite:!1}),this.quadMesh=new W(this.quadGeo,this.compositeMat),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh)}setExposure(t){this.exposure=Math.max(.2,Math.min(3,t)),this.compositeMat.uniforms.uExposure.value=this.exposure}setTier(t,e,i){let n=t!==this.tier||e!==this.width||i!==this.height;this.tier=t,this.width=Math.max(2,Math.floor(e)),this.height=Math.max(2,Math.floor(i)),n&&this.rebuildTargets()}forceRebuild(t,e){this.width=Math.max(2,Math.floor(t)),this.height=Math.max(2,Math.floor(e)),this.rebuildTargets()}resize(t,e){let i=Math.max(2,Math.floor(t)),n=Math.max(2,Math.floor(e));i===this.width&&n===this.height||(this.width=i,this.height=n,this.tier!=="lite"&&this.rebuildTargets())}render(t,e,i,n){if(this.tier==="lite"||!this.hdrTarget||this.bloomDownTargets.length===0){t.toneMapping=ur,t.toneMappingExposure=this.exposure*1.45,t.setRenderTarget(null),t.setViewport(0,0,t.domElement.width/t.getPixelRatio(),t.domElement.height/t.getPixelRatio()),t.clear(!0,!0,!1),t.render(e,i);return}t.toneMapping=mi,t.setRenderTarget(this.hdrTarget),t.setViewport(0,0,this.hdrTarget.width,this.hdrTarget.height),t.clear(!0,!0,!1),t.render(e,i);let r=!1;this.tier==="ultra"&&this.volTarget&&this.hdrDepthTex&&(n.renderUltraPass(t,i,this.volTarget,this.hdrDepthTex),r=!0),this.brightMat.uniforms.uInput.value=this.hdrTarget.texture,this.brightMat.uniforms.uVolumetric.value=r?this.volTarget.texture:this.dummyTex,this.brightMat.uniforms.uUseVolumetric.value=r?1:0,this.renderPass(t,this.brightMat,this.bloomDownTargets[0]);for(let c=1;c<this.bloomDownTargets.length;c++){let l=this.bloomDownTargets[c-1],d=this.bloomDownTargets[c];this.downMat.uniforms.uInput.value=l.texture,this.downMat.uniforms.uTexelSize.value.set(1/l.width,1/l.height),this.renderPass(t,this.downMat,d)}let o=this.bloomDownTargets.length-1,a=this.bloomDownTargets[o].texture;for(let c=o-1;c>=0;c--){let l=this.bloomDownTargets[c],d=this.bloomUpTargets[c],h=c===o-1?this.bloomDownTargets[o]:this.bloomUpTargets[c+1];this.upMat.uniforms.uInput.value=h.texture,this.upMat.uniforms.uHigher.value=l.texture,this.upMat.uniforms.uTexelSize.value.set(1/h.width,1/h.height),this.renderPass(t,this.upMat,d),a=d.texture}this.compositeMat.uniforms.uScene.value=this.hdrTarget.texture,this.compositeMat.uniforms.uBloom.value=a,this.compositeMat.uniforms.uVolumetric.value=r?this.volTarget.texture:this.dummyTex,r&&this.volTarget&&this.compositeMat.uniforms.uVolTexelSize.value.set(1/this.volTarget.width,1/this.volTarget.height),this.compositeMat.uniforms.uUseVolumetric.value=r?1:0,this.compositeMat.uniforms.uBloomStrength.value=this.tier==="ultra"?.42:.32,this.compositeMat.uniforms.uExposure.value=this.exposure*1.45,this.renderPass(t,this.compositeMat,null)}dispose(){this.disposeTargets(),this.quadGeo.dispose(),this.brightMat.dispose(),this.downMat.dispose(),this.upMat.dispose(),this.compositeMat.dispose(),this.dummyTex.dispose()}renderPass(t,e,i){if(this.quadMesh.material=e,t.setRenderTarget(i),i)t.setViewport(0,0,i.width,i.height);else{let n=t.getPixelRatio();t.setViewport(0,0,t.domElement.width/n,t.domElement.height/n)}t.render(this.quadScene,this.quadCamera)}rebuildTargets(){if(this.disposeTargets(),this.tier==="lite")return;let t=this.halfFloatSupported?pi:Ke;this.tier==="ultra"&&(this.hdrDepthTex=new wi(this.width,this.height),this.hdrDepthTex.format=bi,this.hdrDepthTex.type=fi,this.hdrDepthTex.minFilter=fe,this.hdrDepthTex.magFilter=fe);let e={type:t,format:we,minFilter:pe,magFilter:pe,depthBuffer:!0,stencilBuffer:!1};if(this.hdrDepthTex&&(e.depthTexture=this.hdrDepthTex),this.hdrTarget=new Pe(this.width,this.height,e),this.tier==="ultra"){let o=Math.max(2,Math.floor(this.width*.5)),a=Math.max(2,Math.floor(this.height*.5));this.volTarget=new Pe(o,a,{type:t,format:we,minFilter:pe,magFilter:pe,depthBuffer:!1,stencilBuffer:!1})}let i=this.tier==="ultra"?7:5,n=Math.max(2,Math.floor(this.width*.5)),r=Math.max(2,Math.floor(this.height*.5));for(let o=0;o<i;o++)this.bloomDownTargets.push(new Pe(n,r,{type:t,format:we,minFilter:pe,magFilter:pe,depthBuffer:!1,stencilBuffer:!1})),o<i-1&&this.bloomUpTargets.push(new Pe(n,r,{type:t,format:we,minFilter:pe,magFilter:pe,depthBuffer:!1,stencilBuffer:!1})),n=Math.max(2,Math.floor(n*.5)),r=Math.max(2,Math.floor(r*.5))}disposeTargets(){this.hdrDepthTex&&(this.hdrDepthTex.dispose(),this.hdrDepthTex=null),this.hdrTarget&&(this.hdrTarget.dispose(),this.hdrTarget=null),this.volTarget&&(this.volTarget.dispose(),this.volTarget=null);for(let t of this.bloomDownTargets)t.dispose();for(let t of this.bloomUpTargets)t.dispose();this.bloomDownTargets.length=0,this.bloomUpTargets.length=0}};var Fa=["open","dots","star","tunnel","bars","breakup","triangle","spiral","rings","grid"],Ns=2048,Ln=8,Er=Ns/Ln,Na=class{constructor(t=4){A(this,"texture");A(this,"canvas");A(this,"ctx");this.canvas=document.createElement("canvas"),this.canvas.width=Ns,this.canvas.height=Ns;let e=this.canvas.getContext("2d");if(!e)throw new Error("Could not create 2D canvas context for GoboAtlas");this.ctx=e,this.drawStockGobos(),this.texture=new Ti(this.canvas),this.texture.flipY=!1,this.texture.generateMipmaps=!0,this.texture.minFilter=zi,this.texture.magFilter=pe,this.texture.wrapS=Ye,this.texture.wrapT=Ye,this.texture.anisotropy=Math.min(4,t),this.texture.needsUpdate=!0}getSlotRect(t){if(t<=0||t>=Ln*Ln)return{u0:0,v0:0,uSize:0,vSize:0};let e=t%Ln,i=Math.floor(t/Ln),n=10/Ns,r=1/Ln;return{u0:e*r+n,v0:i*r+n,uSize:r-n*2,vSize:r-n*2}}matchSlotByName(t){let e=t.toLowerCase();for(let i=1;i<Fa.length;i++)if(e.includes(Fa[i]))return i;return 0}dispose(){this.texture.dispose()}drawStockGobos(){let t=this.ctx;t.fillStyle="#000000",t.fillRect(0,0,Ns,Ns);for(let e=0;e<Fa.length;e++){let i=e%Ln,n=Math.floor(e/Ln),r=i*Er,o=n*Er,a=r+Er*.5,c=o+Er*.5,l=Er*.41;switch(t.save(),t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.clip(),t.fillStyle="#ffffff",t.strokeStyle="#ffffff",Fa[e]){case"open":{t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill();break}case"dots":{this.fillCircle(t,a,c,l*.14);for(let d=0;d<8;d++){let h=d/8*Math.PI*2;this.fillCircle(t,a+Math.cos(h)*l*.68,c+Math.sin(h)*l*.68,l*.13)}for(let d=0;d<4;d++){let h=d/4*Math.PI*2+Math.PI*.25;this.fillCircle(t,a+Math.cos(h)*l*.36,c+Math.sin(h)*l*.36,l*.1)}break}case"star":{t.beginPath();for(let h=0;h<16;h++){let u=h%2===0?l*.94:l*.34,f=h/16*Math.PI*2-Math.PI*.5,m=a+Math.cos(f)*u,v=c+Math.sin(f)*u;h===0?t.moveTo(m,v):t.lineTo(m,v)}t.closePath(),t.fill();break}case"tunnel":{let d=[.24,.48,.72,.9];for(let h=0;h<d.length;h++){let u=l*d[h],f=6+h*2;t.lineWidth=l*.095;for(let m=0;m<f;m++){let v=m/f*Math.PI*2+h*.25,g=v+Math.PI*2/(f*1.85);t.beginPath(),t.arc(a,c,u,v,g),t.stroke()}}break}case"bars":{let h=l*2/9;for(let u=0;u<5;u++){let f=a-l+u*h*2;t.fillRect(f,c-l,h*.92,l*2)}break}case"breakup":{let d=1337,h=()=>(d=d*16807%2147483647,(d-1)/2147483646);for(let u=0;u<34;u++){let f=h()*Math.PI*2,m=Math.sqrt(h())*l*.82,v=l*(.07+h()*.13);t.save(),t.translate(a+Math.cos(f)*m,c+Math.sin(f)*m),t.rotate(h()*Math.PI),t.beginPath(),t.ellipse(0,0,v*1.4,v*.7,0,0,Math.PI*2),t.fill(),t.restore()}break}case"triangle":{for(let d=0;d<3;d++){let h=d/3*Math.PI*2-Math.PI*.5,u=a+Math.cos(h)*l*.44,f=c+Math.sin(h)*l*.44;t.beginPath();for(let m=0;m<3;m++){let v=h+m/3*Math.PI*2,g=u+Math.cos(v)*l*.34,p=f+Math.sin(v)*l*.34;m===0?t.moveTo(g,p):t.lineTo(g,p)}t.closePath(),t.fill()}break}case"spiral":{for(let h=0;h<6;h++){let u=h/6*Math.PI*2;t.beginPath(),t.moveTo(a,c),t.quadraticCurveTo(a+Math.cos(u+.45)*l*.55,c+Math.sin(u+.45)*l*.55,a+Math.cos(u+.12)*l*.94,c+Math.sin(u+.12)*l*.94),t.lineTo(a+Math.cos(u+.44)*l*.94,c+Math.sin(u+.44)*l*.94),t.quadraticCurveTo(a+Math.cos(u+.72)*l*.55,c+Math.sin(u+.72)*l*.55,a,c),t.closePath(),t.fill()}break}case"rings":{t.lineWidth=l*.1;for(let d of[.22,.5,.78])t.beginPath(),t.arc(a,c,l*d,0,Math.PI*2),t.stroke();break}case"grid":{let h=l*1.6,u=h/4,f=u*.24;for(let m=0;m<4;m++)for(let v=0;v<4;v++)t.fillRect(a-h*.5+v*u+f*.5,c-h*.5+m*u+f*.5,u-f,u-f);break}}t.restore()}}fillCircle(t,e,i,n){t.beginPath(),t.arc(e,i,n,0,Math.PI*2),t.fill()}};var Zi=16,Pc=4,Ua=class{constructor(){A(this,"matrices",[]);A(this,"tilesRedrawnThisFrame",0);A(this,"target",null);A(this,"depthTexture",null);A(this,"fallbackDepthTex");A(this,"shadowCamera",new ze(45,1,.25,25));A(this,"depthMaterial",new Ms({depthPacking:Ma}));A(this,"cache",[]);A(this,"tmpTarget",new D);A(this,"tmpUp",new D);A(this,"tmpMatrix",new Yt);A(this,"atlasSize",0);A(this,"enabled",!1);A(this,"maxTilesPerFrame",6);let t=new Uint8Array([255,255,255,255]);this.fallbackDepthTex=new Si(t,1,1,we),this.fallbackDepthTex.needsUpdate=!0;for(let e=0;e<Zi;e++)this.matrices.push(new Yt),this.cache.push({pos:new D,dir:new D(0,-1,0),fovRad:.5,rangeM:15,sceneVersion:-1,valid:!1})}setTier(t){let e=t==="ultra"?4096:t==="balanced"?2048:0;this.maxTilesPerFrame=t==="ultra"?10:6,!(e===this.atlasSize&&this.enabled===e>0)&&(this.disposeTarget(),this.atlasSize=e,this.enabled=e>0,this.enabled&&(this.depthTexture=new wi(e,e),this.depthTexture.format=bi,this.depthTexture.type=fi,this.depthTexture.minFilter=fe,this.depthTexture.magFilter=fe,this.depthTexture.generateMipmaps=!1,this.target=new Pe(e,e,{minFilter:fe,magFilter:fe,depthBuffer:!0,stencilBuffer:!1,depthTexture:this.depthTexture})),this.invalidateAll())}isEnabled(){return this.enabled&&this.target!==null}getTexture(){return this.depthTexture??this.fallbackDepthTex}getTexelSize(){return this.atlasSize>0?1/this.atlasSize:1}invalidateAll(){for(let t of this.cache)t.valid=!1}update(t,e,i,n,r){if(this.tilesRedrawnThisFrame=0,!this.enabled||!this.target)return 0;let o=[];for(let g of i){if(!g.active||g.slotIndex<0||g.slotIndex>=Zi)continue;let p=this.cache[g.slotIndex];(!p.valid||g.dirty||p.sceneVersion!==n||p.pos.distanceToSquared(g.position)>1e-4||p.dir.distanceToSquared(g.direction)>5e-4||Math.abs(p.fovRad-g.fovRad)>.002||Math.abs(p.rangeM-g.rangeM)>.05)&&o.push(g)}if(o.length===0)return 0;let a=t.getRenderTarget(),c=t.autoClear,l=e.overrideMaterial,d=new ce;t.getViewport(d);let h=new ce;t.getScissor(h);let u=t.getScissorTest(),f=[];for(let g of r)f.push(g.visible),g.visible=!1;t.setRenderTarget(this.target),t.autoClear=!1,e.overrideMaterial=this.depthMaterial;let m=this.atlasSize/Pc,v=Math.min(o.length,this.maxTilesPerFrame);for(let g=0;g<v;g++){let p=o[g],y=p.slotIndex,T=y%Pc,M=Math.floor(y/Pc),R=Zt.clamp(Zt.radToDeg(p.fovRad)*1.15,8,130);this.shadowCamera.fov=R,this.shadowCamera.aspect=1,this.shadowCamera.near=.25,this.shadowCamera.far=Math.max(4,p.rangeM+1),this.shadowCamera.position.copy(p.position),this.tmpUp.crossVectors(p.direction,p.right).normalize(),this.tmpUp.lengthSq()<.01&&this.tmpUp.set(0,1,0),this.shadowCamera.up.copy(this.tmpUp),this.tmpTarget.copy(p.position).add(p.direction),this.shadowCamera.lookAt(this.tmpTarget),this.shadowCamera.updateProjectionMatrix(),this.shadowCamera.updateMatrixWorld(!0),this.tmpMatrix.multiplyMatrices(this.shadowCamera.projectionMatrix,this.shadowCamera.matrixWorldInverse),this.matrices[y].copy(this.tmpMatrix);let _=T*m,x=M*m;t.setScissorTest(!0),t.setScissor(_,x,m,m),t.setViewport(_,x,m,m),t.clear(!1,!0,!1),t.render(e,this.shadowCamera);let b=this.cache[y];b.pos.copy(p.position),b.dir.copy(p.direction),b.fovRad=p.fovRad,b.rangeM=p.rangeM,b.sceneVersion=n,b.valid=!0,this.tilesRedrawnThisFrame++}t.setScissorTest(u),t.setScissor(h),t.setViewport(d),e.overrideMaterial=l,t.autoClear=c,t.setRenderTarget(a);for(let g=0;g<r.length;g++)r[g].visible=f[g];return this.tilesRedrawnThisFrame}dispose(){this.disposeTarget(),this.fallbackDepthTex.dispose(),this.depthMaterial.dispose()}disposeTarget(){this.depthTexture&&(this.depthTexture.dispose(),this.depthTexture=null),this.target&&(this.target.dispose(),this.target=null)}};var Bx=`
varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;
`,Ox=`
{
  vec4 sxWorldPos = vec4( transformed, 1.0 );
  vec3 sxWorldNorm = objectNormal;
  #ifdef USE_BATCHING
    sxWorldPos = batchingMatrix * sxWorldPos;
    sxWorldNorm = mat3( batchingMatrix ) * sxWorldNorm;
  #endif
  #ifdef USE_INSTANCING
    sxWorldPos = instanceMatrix * sxWorldPos;
    sxWorldNorm = mat3( instanceMatrix ) * sxWorldNorm;
  #endif
  sxWorldPos = modelMatrix * sxWorldPos;
  vStageWorldPos = sxWorldPos.xyz;
  vStageWorldNormal = normalize( mat3( modelMatrix ) * sxWorldNorm );
}
`,Hx=`
uniform sampler2D uStageLightState;
uniform int uStageLightCount;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Zi}];
uniform float uShadowsEnabled;
uniform float uShadowTexelSize;

varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;

float sxSampleShadowTile( int tileIndex, vec3 worldPos, vec3 worldNormal, vec3 lightDir ) {
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Zi} ) {
    return 1.0;
  }
  vec3 biasedPos = worldPos + worldNormal * 0.035;
  vec4 clip = uShadowMatrices[tileIndex] * vec4( biasedPos, 1.0 );
  if ( clip.w <= 0.0001 ) return 1.0;
  vec3 ndc = clip.xyz / clip.w;
  vec2 tileUv = ndc.xy * 0.5 + 0.5;
  float currentDepth = ndc.z * 0.5 + 0.5;
  if ( tileUv.x <= 0.01 || tileUv.x >= 0.99 || tileUv.y <= 0.01 || tileUv.y >= 0.99 || currentDepth >= 1.0 ) {
    return 1.0;
  }

  float col = float( tileIndex - ( tileIndex / 4 ) * 4 );
  float row = float( tileIndex / 4 );
  vec2 atlasUv = ( vec2( col, row ) + tileUv ) * 0.25;
  float ndotl = max( dot( worldNormal, -lightDir ), 0.0 );
  float bias = max( 0.0008, 0.003 * ( 1.0 - ndotl ) );

  // 4-tap PCF for soft shadow edges
  float o = uShadowTexelSize * 1.15;
  float vis = 0.0;
  vis += ( currentDepth - bias <= texture2D( uShadowAtlas, atlasUv + vec2( -o, -o ) ).r ) ? 1.0 : 0.0;
  vis += ( currentDepth - bias <= texture2D( uShadowAtlas, atlasUv + vec2(  o, -o ) ).r ) ? 1.0 : 0.0;
  vis += ( currentDepth - bias <= texture2D( uShadowAtlas, atlasUv + vec2( -o,  o ) ).r ) ? 1.0 : 0.0;
  vis += ( currentDepth - bias <= texture2D( uShadowAtlas, atlasUv + vec2(  o,  o ) ).r ) ? 1.0 : 0.0;
  return vis * 0.25;
}

float sxSampleGobo( vec2 localProj, float tanOuter, vec4 goboRect, float goboRot, float focusLod ) {
  if ( goboRect.z <= 0.0001 ) {
    return 1.0;
  }
  vec2 norm = localProj / max( tanOuter, 0.001 );
  float r2 = dot( norm, norm );
  if ( r2 > 1.0 ) return 0.0;

  float c = cos( goboRot );
  float s = sin( goboRot );
  vec2 rot = vec2( norm.x * c - norm.y * s, norm.x * s + norm.y * c );
  vec2 uv = rot * 0.5 + 0.5;
  vec2 atlasUv = goboRect.xy + clamp( uv, 0.0, 1.0 ) * goboRect.zw;
  return textureLod( uGoboAtlas, atlasUv, focusLod ).r;
}

void sxEvalStageLights(
  vec3 worldPos,
  vec3 worldNormal,
  vec3 viewDirW,
  vec3 diffuseAlbedo,
  vec3 specColor,
  float roughness,
  inout vec3 directDiff,
  inout vec3 directSpec
) {
  float rough = clamp( roughness, 0.08, 1.0 );
  float specPow = mix( 110.0, 8.0, rough * rough );
  float specNorm = ( specPow + 8.0 ) / 25.13274;

  // High-lux response for dark marley/stage floors and walls while preserving surface color/grid detail
  float maxAlb = max( diffuseAlbedo.r, max( diffuseAlbedo.g, diffuseAlbedo.b ) );
  vec3 albTint = maxAlb > 0.005 ? diffuseAlbedo / maxAlb : vec3( 1.0 );
  vec3 stageAlbedo = max( diffuseAlbedo, albTint * 0.085 );

  bool isCeilingFacing = worldNormal.y < -0.35;

  for ( int i = 0; i < 64; i++ ) {
    if ( i >= uStageLightCount ) break;

    vec4 t0 = texelFetch( uStageLightState, ivec2( 0, i ), 0 );
    float intensity = t0.w;
    if ( intensity <= 0.001 ) continue;

    vec4 t7 = texelFetch( uStageLightState, ivec2( 7, i ), 0 );
    int flags = int( t7.w + 0.5 );
    // Bit 0: throwsLight, Bit 1: strobeOn
    if ( ( flags & 3 ) != 3 ) continue;

    vec3 lPos = t0.xyz;
    vec3 toFrag = worldPos - lPos;
    float distSq = dot( toFrag, toFrag );
    float rangeM = max( t7.y, 0.5 );
    if ( distSq >= rangeM * rangeM || distSq < 0.0004 ) continue;

    vec4 t3 = texelFetch( uStageLightState, ivec2( 3, i ), 0 );

    // Subtle indirect bounce spill on dark ceiling decking & rigging grid from active rig fixtures
    if ( isCeilingFacing ) {
      float spillAtten = 1.0 / ( 1.8 + 0.085 * distSq );
      float ceilingFactor = clamp( -worldNormal.y, 0.0, 1.0 );
      directDiff += t3.rgb * ( intensity * spillAtten * ceilingFactor * 0.011 ) * stageAlbedo;
    }

    float dist = sqrt( distSq );
    vec3 rayDir = toFrag / dist;
    float ndotl = dot( worldNormal, -rayDir );
    if ( ndotl <= 0.0 ) continue;

    vec4 t1 = texelFetch( uStageLightState, ivec2( 1, i ), 0 );
    vec3 beamDir = t1.xyz;
    float cosOuter = t1.w;

    vec4 t2 = texelFetch( uStageLightState, ivec2( 2, i ), 0 );
    vec3 beamRight = t2.xyz;
    float cosInner = t2.w;

    vec4 t6 = texelFetch( uStageLightState, ivec2( 6, i ), 0 );
    float prismFacets = t6.y;
    float prismSpread = t6.z;
    float prismRot = t6.w;

    // Expand cull cone to include optical penumbra / atmospheric spill pool around every beam
    float outerAngle = acos( clamp( cosOuter, -1.0, 1.0 ) );
    float spillAngle = min( 1.44, outerAngle * 1.65 + 0.065 + ( prismFacets > 1.5 ? prismSpread : 0.0 ) );
    float maxCosBound = cos( spillAngle );
    float cosTheta = dot( rayDir, beamDir );
    if ( cosTheta < maxCosBound ) continue;

    vec3 beamUp = normalize( cross( beamDir, beamRight ) );
    float zAxis = max( dot( toFrag, beamDir ), 0.01 );
    vec2 localProj = vec2( dot( toFrag, beamRight ), dot( toFrag, beamUp ) ) / zAxis;

    vec4 t4 = texelFetch( uStageLightState, ivec2( 4, i ), 0 );
    vec4 t5 = texelFetch( uStageLightState, ivec2( 5, i ), 0 );

    float tanOuter = sqrt( max( 1.0 - cosOuter * cosOuter, 0.0001 ) ) / max( cosOuter, 0.05 );
    float tanInner = sqrt( max( 1.0 - cosInner * cosInner, 0.0001 ) ) / max( cosInner, 0.05 );
    float focusLod = t4.w;
    float frost = t7.z;
    float effInner = mix( tanInner, tanOuter * 0.25, frost );
    // Physical optical pool halo around every beam & gobo so floor/wall hits read as lit pools with falloff
    float poolOuter = max( tanOuter * 1.68, 0.085 );

    float beamMask = 0.0;
    float spillPool = 0.0;
    bool isLinearPrism = ( flags & 8 ) != 0;
    if ( prismFacets > 1.5 ) {
      int facets = int( clamp( prismFacets + 0.5, 2.0, 8.0 ) );
      float facetGain = 1.0 / pow( float( facets ), 0.42 );
      float offsetTan = tan( prismSpread );
      float facetOuter = max( tanOuter * 0.92, 0.045 );
      float facetInner = effInner * 0.85;
      float facetPoolR = max( facetOuter * 1.65, 0.085 );
      for ( int k = 0; k < 8; k++ ) {
        if ( k >= facets ) break;
        vec2 fOffset;
        if ( isLinearPrism ) {
          float u = ( float( k ) / max( float( facets - 1 ), 1.0 ) ) * 2.0 - 1.0;
          fOffset = vec2( cos( prismRot ), sin( prismRot ) ) * ( u * offsetTan );
        } else {
          float fa = prismRot + ( float( k ) / float( facets ) ) * 6.2831853;
          fOffset = vec2( cos( fa ), sin( fa ) ) * offsetTan;
        }
        vec2 fProj = localProj - fOffset;
        float rTan = length( fProj );
        float spot = 1.0 - smoothstep( facetInner, facetOuter, rTan );
        if ( spot > 0.001 ) {
          float g = sxSampleGobo( fProj, facetOuter, t5, t6.x, focusLod );
          // Keep subtle optical field glow inside gobo dark areas so pools feel lit, not cut-out stickers
          float goboField = mix( 0.16, 1.0, g );
          beamMask += spot * goboField * facetGain;
        }
        if ( rTan < facetPoolR * 1.3 ) {
          float pr = rTan / facetPoolR;
          spillPool += exp( -3.0 * pr * pr ) * 0.22 * facetGain;
        }
      }
      // Unified soft floor bounce halo spanning the prism cluster
      float envR = length( localProj ) / max( offsetTan + facetOuter * 1.35, 0.12 );
      spillPool += exp( -2.4 * envR * envR ) * 0.24;
    } else {
      float rTan = length( localProj );
      float spot = 1.0 - smoothstep( effInner, tanOuter, rTan );
      float g = sxSampleGobo( localProj, tanOuter, t5, t6.x, focusLod );
      float hasGobo = step( 0.0001, t5.z );
      float goboField = mix( 1.0, mix( 0.16, 1.0, g ), hasGobo );
      beamMask = spot * goboField;
      // Soft atmospheric penumbra pool with smooth Gaussian falloff
      float pr = rTan / poolOuter;
      spillPool = exp( -2.85 * pr * pr ) * 0.34;
    }

    // Smoothly taper spill pool to zero before the cull cone boundary so floor pools never show a ring edge
    float boundFade = smoothstep( maxCosBound, min( 0.999, maxCosBound + 0.085 ), cosTheta );
    spillPool *= boundFade;

    float totalMask = beamMask + spillPool;
    if ( totalMask <= 0.002 ) continue;

    // Shadow atlas lookup (slots 0..15)
    int shadowTile = int( floor( t7.x + 0.5 ) );
    float shadow = sxSampleShadowTile( shadowTile, worldPos, worldNormal, rayDir );
    if ( shadow <= 0.001 ) continue;

    // Split colour wheel interpolation across local X axis
    float splitFactor = t3.w > 0.01
      ? smoothstep( -tanOuter * 0.12, tanOuter * 0.12, localProj.x ) * clamp( t3.w * 2.0, 0.0, 1.0 )
      : 0.0;
    vec3 lightCol = mix( t3.rgb, t4.rgb, splitFactor );

    // Smooth inverse-square attenuation with range window reaching across 60x80 ft venues
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    float window = 1.0 - rangeRatio * rangeRatio;
    float atten = ( window * window ) / ( 1.0 + 0.042 * distSq );

    vec3 radiance = lightCol * ( intensity * atten * totalMask * shadow * 2.35 );
    // Slight hot center boost inside the direct beam core for realistic high-lux pools
    vec3 coreLift = vec3( beamMask * beamMask * 0.12 * intensity * atten * shadow );
    directDiff += ( radiance + coreLift ) * ( ndotl * 0.31830989 ) * stageAlbedo;

    vec3 halfVec = normalize( -rayDir + viewDirW );
    float ndoth = max( dot( worldNormal, halfVec ), 0.0 );
    float specAmt = pow( ndoth, specPow ) * specNorm * ndotl;
    directSpec += radiance * specAmt * max( specColor, vec3( 0.06 ) ) * 1.45;
  }
}
`,zx=`
#include <lights_fragment_end>
{
  vec3 sxNormalW = normalize( vStageWorldNormal );
  if ( !gl_FrontFacing ) sxNormalW = -sxNormalW;
  vec3 sxViewDirW = normalize( cameraPosition - vStageWorldPos );
  sxEvalStageLights(
    vStageWorldPos,
    sxNormalW,
    sxViewDirW,
    material.diffuseColor,
    material.specularColor,
    material.roughness,
    reflectedLight.directDiffuse,
    reflectedLight.directSpecular
  );
}
`;function ad(s,t){s.userData.sxStagePatched||(s.userData.sxStagePatched=!0,s.customProgramCacheKey=()=>"sx_stage_pbr_v1",s.onBeforeCompile=e=>{e.uniforms.uStageLightState=t.uStageLightState,e.uniforms.uStageLightCount=t.uStageLightCount,e.uniforms.uGoboAtlas=t.uGoboAtlas,e.uniforms.uShadowAtlas=t.uShadowAtlas,e.uniforms.uShadowMatrices=t.uShadowMatrices,e.uniforms.uShadowsEnabled=t.uShadowsEnabled,e.uniforms.uShadowTexelSize=t.uShadowTexelSize,e.vertexShader=Bx+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Ox}`),e.fragmentShader=Hx+e.fragmentShader.replace("#include <lights_fragment_end>",zx)},s.needsUpdate=!0)}var Li=64,Ic=8;function kx(s){let t=.15707963,e=Math.max(.013,Math.min(1.25,s)),i=t/e;return Zt.clamp(Math.pow(i,.72),.42,3.2)}var Ba=class{constructor(t=4){A(this,"stateTexture");A(this,"goboAtlas");A(this,"shadowAtlas");A(this,"uniforms");A(this,"activeSlots",[]);A(this,"stateData");A(this,"shadowEntries",[]);A(this,"activeLightCount",0);this.stateData=new Float32Array(Ic*Li*4),this.stateTexture=new Si(this.stateData,Ic,Li,we,gi),this.stateTexture.minFilter=fe,this.stateTexture.magFilter=fe,this.stateTexture.wrapS=Ye,this.stateTexture.wrapT=Ye,this.stateTexture.generateMipmaps=!1,this.stateTexture.needsUpdate=!0,this.goboAtlas=new Na(t),this.shadowAtlas=new Ua,this.uniforms={uStageLightState:{value:this.stateTexture},uStageLightCount:{value:0},uGoboAtlas:{value:this.goboAtlas.texture},uShadowAtlas:{value:this.shadowAtlas.getTexture()},uShadowMatrices:{value:this.shadowAtlas.matrices},uShadowsEnabled:{value:0},uShadowTexelSize:{value:1}}}setTier(t){this.shadowAtlas.setTier(t),this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize()}patchMaterials(t){for(let e of t)ad(e,this.uniforms)}getActiveLightCount(){return this.activeLightCount}update(t,e,i,n,r,o){this.activeSlots.length=0,this.shadowEntries.length=0;let a=i.length>Li?i.slice().sort((h,u)=>{let f=h.currentState.strobeOn?h.currentState.dimmer:0;return(u.currentState.strobeOn?u.currentState.dimmer:0)-f}):i,c=0,l=0;for(let h of a){if(l>=Li)break;let u=h.currentState,f=u.strobeOn?u.dimmer:0,m=Zt.clamp(u.zoomRad*.5,.013,1.25),v=Math.min(1.32,m+u.frost*.18),g=Zt.clamp((.14-m)/.12,0,1),p=Zt.lerp(.76,.86,g),y=v*Zt.lerp(p,.28,u.frost),T=Math.cos(v),M=Math.cos(y),R=kx(v),_=f*h.spec.maxFlux,x=_*Zt.clamp(Math.pow(.15707963/Math.max(v,.016),.72),.65,3.8),b=-1;h.spec.castsShadow&&c<Zi&&(b=c++,this.shadowEntries.push({slotIndex:b,position:h.worldPos,direction:h.worldDir,right:h.worldRight,fovRad:v*2+(u.prismFacets>1.5?u.prismSpread*2:0),rangeM:h.spec.rangeM,active:f>.005&&h.spec.throwsLight,dirty:h.poseDirty}));let C=this.goboAtlas.getSlotRect(u.goboSlot),w=Zt.clamp(u.focus*3.8+u.frost*3.2,0,5.5),L=0;h.spec.throwsLight&&(L|=1),u.strobeOn&&(L|=2),o&&(L|=4),u.prismLinear&&(L|=8);let N=u.colorA[0],G=u.colorA[1],I=u.colorA[2];if(u.pixels&&u.pixels.length>0){N=0,G=0,I=0;for(let K of u.pixels)N+=K[0],G+=K[1],I+=K[2];let k=1/u.pixels.length;N*=k,G*=k,I*=k}let F=l*Ic*4,H=this.stateData;H[F+0]=h.worldPos.x,H[F+1]=h.worldPos.y,H[F+2]=h.worldPos.z,H[F+3]=x,H[F+4]=h.worldDir.x,H[F+5]=h.worldDir.y,H[F+6]=h.worldDir.z,H[F+7]=T,H[F+8]=h.worldRight.x,H[F+9]=h.worldRight.y,H[F+10]=h.worldRight.z,H[F+11]=M,H[F+12]=N,H[F+13]=G,H[F+14]=I,H[F+15]=u.splitMix,H[F+16]=u.colorB[0],H[F+17]=u.colorB[1],H[F+18]=u.colorB[2],H[F+19]=w,H[F+20]=C.u0,H[F+21]=C.v0,H[F+22]=C.uSize,H[F+23]=C.vSize,H[F+24]=u.goboAngle,H[F+25]=u.prismFacets,H[F+26]=u.prismSpread,H[F+27]=u.prismAngle,H[F+28]=b,H[F+29]=h.spec.rangeM,H[F+30]=u.frost,H[F+31]=L,f>.005&&this.activeSlots.push({slotIndex:l,fixture:h,intensity:_,collimationGain:R,lensRadiusM:h.lensRadiusM,outerAngleRad:v,innerAngleRad:y,colorA:[N,G,I],colorB:[u.colorB[0],u.colorB[1],u.colorB[2]],splitMix:u.splitMix,rangeM:h.spec.rangeM,goboSlot:u.goboSlot,goboAngle:u.goboAngle,prismFacets:u.prismFacets,prismSpread:u.prismSpread,prismAngle:u.prismAngle,prismLinear:!!u.prismLinear,shadowTile:b,frost:u.frost,focusLod:w}),h.poseDirty=!1,l++}this.activeLightCount=l,this.uniforms.uStageLightCount.value=l,this.stateTexture.needsUpdate=!0;let d=this.shadowAtlas.update(t,e,this.shadowEntries,n,r);return this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize(),d}dispose(){this.stateTexture.dispose(),this.goboAtlas.dispose(),this.shadowAtlas.dispose()}};var Jn=384;function Gx(s,t,e,i,n,r){let o=e>1.5?Math.max(2,Math.min(8,Math.round(e))):1;if(o<=1||i<=1e-4)return[{dir:[s[0],s[1],s[2]],right:[t[0],t[1],t[2]]}];let a=s[1]*t[2]-s[2]*t[1],c=s[2]*t[0]-s[0]*t[2],l=s[0]*t[1]-s[1]*t[0],d=Math.hypot(a,c,l)||1;a/=d,c/=d,l/=d;let h=Math.tan(Math.min(.95,i)),u=[];for(let f=0;f<o;f++){let m,v;if(r){let b=o>1?f/(o-1)*2-1:0;m=Math.cos(n)*b*h,v=Math.sin(n)*b*h}else{let b=n+f/o*Math.PI*2;m=Math.cos(b)*h,v=Math.sin(b)*h}let g=s[0]+t[0]*m+a*v,p=s[1]+t[1]*m+c*v,y=s[2]+t[2]*m+l*v,T=Math.hypot(g,p,y)||1;g/=T,p/=T,y/=T;let M=c*y-l*p,R=l*g-a*y,_=a*p-c*g,x=Math.hypot(M,R,_);x<1e-4&&(M=t[0],R=t[1],_=t[2],x=Math.hypot(M,R,_)||1),M/=x,R/=x,_/=x,u.push({dir:[g,p,y],right:[M,R,_]})}return u}var Vx=`
attribute vec4 aOriginLen;
attribute vec4 aDirLens;
attribute vec4 aRightEndR;
attribute vec4 aColorA;
attribute vec4 aColorB;
attribute vec4 aParams;

varying vec4 vWorldPosAlong;
varying vec4 vWorldNormAngle;
varying vec4 vOriginLen;
varying vec4 vDirLens;
varying vec4 vColorA;
varying vec4 vColorB;
varying vec4 vParamsEndR;
varying float vCollimation;

void main() {
  vec3 origin = aOriginLen.xyz;
  float beamLen = aOriginLen.w;
  vec3 dir = normalize( aDirLens.xyz );
  float lensR = aDirLens.w;
  vec3 rightAxis = normalize( aRightEndR.xyz );
  float endR = aRightEndR.w;
  vec3 upAxis = normalize( cross( dir, rightAxis ) );

  float zFrac = position.z;
  float r = mix( lensR, endR, zFrac );
  vec3 radial = rightAxis * position.x + upAxis * position.y;
  vec3 worldPos = origin + dir * ( zFrac * beamLen ) + radial * r;

  float slope = ( endR - lensR ) / max( beamLen, 0.1 );
  vec3 worldNorm = normalize( radial - dir * slope );

  vWorldPosAlong = vec4( worldPos, zFrac );
  vWorldNormAngle = vec4( worldNorm, atan( position.y, position.x ) );
  vOriginLen = vec4( origin, beamLen );
  vDirLens = vec4( dir, lensR );
  vColorA = aColorA;
  vColorB = aColorB;
  vParamsEndR = vec4( aParams.x, aParams.y, aParams.z, endR );
  vCollimation = aParams.w;

  gl_Position = projectionMatrix * viewMatrix * vec4( worldPos, 1.0 );
}
`,Wx=`
uniform float uHaze;
uniform float uTime;
uniform float uUseNoise;
uniform float uTierGain;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;

varying vec4 vWorldPosAlong;
varying vec4 vWorldNormAngle;
varying vec4 vOriginLen;
varying vec4 vDirLens;
varying vec4 vColorA;
varying vec4 vColorB;
varying vec4 vParamsEndR;
varying float vCollimation;

float hash31( vec3 p ) {
  p = fract( p * 0.1031 );
  p += dot( p, p.yzx + 33.33 );
  return fract( ( p.x + p.y ) * p.z );
}

float noise3( vec3 p ) {
  vec3 i = floor( p );
  vec3 f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  float n000 = hash31( i + vec3( 0, 0, 0 ) );
  float n100 = hash31( i + vec3( 1, 0, 0 ) );
  float n010 = hash31( i + vec3( 0, 1, 0 ) );
  float n110 = hash31( i + vec3( 1, 1, 0 ) );
  float n001 = hash31( i + vec3( 0, 0, 1 ) );
  float n101 = hash31( i + vec3( 1, 0, 1 ) );
  float n011 = hash31( i + vec3( 0, 1, 1 ) );
  float n111 = hash31( i + vec3( 1, 1, 1 ) );
  float nx00 = mix( n000, n100, f.x );
  float nx10 = mix( n010, n110, f.x );
  float nx01 = mix( n001, n101, f.x );
  float nx11 = mix( n011, n111, f.x );
  float nxy0 = mix( nx00, nx10, f.y );
  float nxy1 = mix( nx01, nx11, f.y );
  return mix( nxy0, nxy1, f.z );
}

void main() {
  vec3 worldPos = vWorldPosAlong.xyz;
  float along = vWorldPosAlong.w;
  vec3 worldNormal = vWorldNormAngle.xyz;
  float angle = vWorldNormAngle.w;
  vec3 origin = vOriginLen.xyz;
  float beamLen = vOriginLen.w;
  vec3 dir = normalize( vDirLens.xyz );
  float lensR = vDirLens.w;
  float endR = vParamsEndR.w;
  float corePower = vParamsEndR.x;
  float goboStreak = vParamsEndR.y;
  float goboRot = vParamsEndR.z;

  // Clip cleanly at room interior walls, floor and ceiling with a tight 8 cm feather
  // so beams meet their dance-floor light spots without floating gaps.
  vec3 dMin = worldPos - uRoomMin;
  vec3 dMax = uRoomMax - worldPos;
  float minEdge = min( min( min( dMin.x, dMin.y ), dMin.z ), min( min( dMax.x, dMax.y ), dMax.z ) );
  if ( minEdge <= -0.015 ) discard;
  float roomFade = smoothstep( -0.015, 0.08, minEdge );

  vec3 toFrag = worldPos - cameraPosition;
  float fragDist = length( toFrag );
  vec3 rd = toFrag / max( fragDist, 1e-4 );

  // Analytical closest approach of camera view ray to the beam centerline.
  // Gives exact cylindrical/conical volumetric chord thickness independent of mesh segments.
  vec3 w0 = cameraPosition - origin;
  float b = dot( rd, dir );
  float sinSq = max( 1.0 - b * b, 1e-4 );
  float d = dot( w0, dir );
  float e = dot( w0, rd );
  float zClosest = clamp( ( d - b * e ) / sinSq, 0.0, beamLen );
  float tRay = max( ( b * d - e ) / sinSq, 0.0 );
  vec3 pRay = cameraPosition + rd * tRay;
  vec3 pAxis = origin + dir * zClosest;
  float radialDist = length( pRay - pAxis );

  // Blend cleanly to surface-normal falloff when viewing almost straight down the barrel
  float endOnBlend = smoothstep( 0.015, 0.16, sinSq );
  float zEval = mix( along * beamLen, zClosest, endOnBlend );
  float zFrac = clamp( zEval / max( beamLen, 0.1 ), 0.0, 1.0 );
  float localR = mix( lensR, endR, zFrac );
  float normR = clamp( radialDist / max( localR, 0.005 ), 0.0, 1.0 );
  float chordAnalytical = sqrt( max( 0.0, 1.0 - normR * normR ) );
  float ndotv = abs( dot( normalize( worldNormal ), -rd ) );
  float chord = mix( clamp( ndotv, 0.0, 1.0 ), chordAnalytical, endOnBlend );

  // Solid optical beam cross-section: crisp cylindrical boundary + incandescent axial core
  float crispEdge = smoothstep( 1.0, 0.78, normR );
  float solidWall = mix( pow( chord, 0.55 ), crispEdge, 0.55 );
  float axialCore = pow( chord, max( 2.4, corePower * 1.15 ) );

  // Physical beam core brightness falloff along the throw length (hot near lens, smooth taper)
  float lengthCoreFalloff = 1.0 / ( 0.30 + 0.32 * zEval + 0.022 * zEval * zEval );
  float profile = solidWall * 0.62 + axialCore * ( 0.58 + 0.72 * lengthCoreFalloff );

  // Conservation of flux along the shaft: brightness falls smoothly as beam widens
  float widthRatio = clamp( lensR / max( localR, lensR ), 0.0, 1.0 );
  float widthFalloff = pow( widthRatio, 0.48 );
  float tipFade = smoothstep( 0.0, 0.03, zEval );
  float rangeFade = pow( clamp( 1.0 - zFrac, 0.0, 1.0 ), 0.95 );
  float camNearFade = smoothstep( 0.22, 1.05, fragDist );

  // Henyey-Greenstein forward scattering in haze (looking toward rig brightens shafts)
  float cosView = dot( rd, dir );
  float g = 0.48;
  float hg = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.09 ), 1.5 ) );
  float scatter = mix( 0.76, 1.52, clamp( hg * 1.65, 0.0, 1.0 ) );

  // Multi-octave slow drifting volumetric haze turbulence
  float modFactor = 1.0;
  if ( uUseNoise > 0.5 ) {
    vec3 np1 = worldPos * 0.30 + vec3( uTime * 0.048, uTime * 0.022, -uTime * 0.032 );
    vec3 np2 = worldPos * 0.64 + vec3( -uTime * 0.028, uTime * 0.038, uTime * 0.024 );
    float drift = noise3( np1 ) * 0.66 + noise3( np2 ) * 0.34;
    float driftDepth = mix( 0.16, 0.34, clamp( uHaze, 0.0, 1.0 ) );
    modFactor *= mix( 1.0 - driftDepth, 1.0 + driftDepth, drift );
  }

  // Subtle angular gobo ray structure when a gobo is active without prism
  if ( goboStreak > 0.5 ) {
    float s = 0.5 + 0.5 * cos( ( angle + goboRot ) * 6.0 );
    modFactor *= mix( 0.68, 1.18, s );
  }

  float splitMix = vColorA.w;
  float split = splitMix > 0.01 ? smoothstep( -0.22, 0.22, cos( angle ) ) * clamp( splitMix * 2.0, 0.0, 1.0 ) : 0.0;
  vec3 baseCol = mix( vColorA.rgb, vColorB.rgb, split );

  // White-hot discharge-lamp core near the lens transitioning to saturated beam color down the shaft
  float hotCore = pow( chord, 4.2 ) * clamp( lengthCoreFalloff * 0.55, 0.0, 0.78 ) * clamp( 0.6 + vCollimation * 0.25, 0.5, 1.2 );
  vec3 col = mix( baseCol, vec3( 1.0 ), clamp( hotCore * 0.62, 0.0, 0.68 ) ) + baseCol * ( hotCore * 0.28 );

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 1.12 );
  float alpha = vColorB.w * hazeCurve * uTierGain * profile * widthFalloff * tipFade * rangeFade * roomFade * camNearFade * scatter * modFactor;
  if ( alpha <= 0.0005 ) discard;

  gl_FragColor = vec4( col * alpha, 1.0 );
}
`,Xx=`
attribute vec4 aFlarePosScale;
attribute vec4 aFlareColorAlpha;
attribute vec4 aFlareDirAngle;

uniform float uUltraFlare;

varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying float vFacing;

void main() {
  vUv = uv;
  vec3 flarePos = aFlarePosScale.xyz;
  vec3 beamDir = normalize( aFlareDirAngle.xyz );
  float outerAngle = aFlareDirAngle.w;

  vec3 toCam = normalize( cameraPosition - flarePos );
  float facing = dot( beamDir, toCam );
  float cosCone = cos( min( 1.42, outerAngle + 0.34 ) );
  float viewAlign = smoothstep( cosCone - 0.42, min( 0.995, cosCone + 0.22 ), facing );
  float directGlare = pow( max( facing, 0.0 ), 5.0 );

  // Subtle compact halo off-axis; bursts into crisp optical flare when head faces camera
  float dynScale = aFlarePosScale.w * mix( 0.42, 1.38 + directGlare * 0.55 * uUltraFlare, viewAlign );
  vColor = aFlareColorAlpha.rgb;
  vAlpha = aFlareColorAlpha.a * mix( 0.22, 1.0 + directGlare * 1.15 * uUltraFlare, viewAlign );
  vFacing = viewAlign * ( 0.35 + 0.65 * directGlare );

  vec3 camRight = vec3( viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0] );
  vec3 camUp = vec3( viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1] );
  // Nudge 6 cm forward along beam axis so the fixture's own bezel never clips its flare
  vec3 worldPos = flarePos + beamDir * 0.06 + ( camRight * position.x + camUp * position.y ) * dynScale;

  gl_Position = projectionMatrix * viewMatrix * vec4( worldPos, 1.0 );
}
`,qx=`
uniform float uUltraFlare;

varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying float vFacing;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length( p );
  if ( r >= 1.0 ) discard;

  // Blazing optical core + soft atmospheric halo
  float core = exp( -r * r * 34.0 );
  float halo = pow( max( 0.0, 1.0 - r ), 2.6 ) * 0.52;

  float rays = 0.0;
  float streak = 0.0;
  if ( uUltraFlare > 0.5 && vFacing > 0.08 ) {
    // 6-point camera-aperture diffraction starburst + subtle anamorphic horizontal streak
    float ang = atan( p.y, p.x );
    float star6 = pow( abs( cos( ang * 3.0 ) ), 18.0 );
    rays = star6 * pow( max( 0.0, 1.0 - r ), 1.7 ) * 0.72 * vFacing;
    streak = exp( -abs( p.y ) * 22.0 ) * pow( max( 0.0, 1.0 - abs( p.x ) ), 1.6 ) * 0.45 * vFacing;
  }

  float mask = core * 1.45 + halo + rays + streak;
  float a = mask * vAlpha;
  if ( a <= 0.001 ) discard;

  vec3 col = mix( vColor, vec3( 1.0 ), clamp( core * 0.85, 0.0, 0.9 ) );
  gl_FragColor = vec4( col * a, 1.0 );
}
`,Yx=`
out vec3 vWorldPos;
out vec4 vClipPos;

void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorldPos = wp.xyz;
  vClipPos = projectionMatrix * viewMatrix * wp;
  gl_Position = vClipPos;
}
`,Zx=`
precision highp float;
precision highp sampler2D;

uniform sampler2D uStageLightState;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Zi}];
uniform float uShadowsEnabled;
uniform sampler2D uSceneDepth;
uniform mat4 uInvProjection;
uniform mat4 uInvView;
uniform float uCameraNear;
uniform float uCameraFar;
uniform int uLightSlot;
uniform float uLensRadius;
uniform float uCollimation;
uniform float uHaze;
uniform float uTime;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;

in vec3 vWorldPos;
in vec4 vClipPos;
out vec4 fragColor;

float hash31( vec3 p ) {
  p = fract( p * 0.1031 );
  p += dot( p, p.yzx + 33.33 );
  return fract( ( p.x + p.y ) * p.z );
}

float noise3( vec3 p ) {
  vec3 i = floor( p );
  vec3 f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix(
    mix( mix( hash31( i ), hash31( i + vec3(1,0,0) ), f.x ),
         mix( hash31( i + vec3(0,1,0) ), hash31( i + vec3(1,1,0) ), f.x ), f.y ),
    mix( mix( hash31( i + vec3(0,0,1) ), hash31( i + vec3(1,0,1) ), f.x ),
         mix( hash31( i + vec3(0,1,1) ), hash31( i + vec3(1,1,1) ), f.x ), f.y ),
    f.z
  );
}

float sampleShadow( int tileIndex, vec3 worldPos ) {
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Zi} ) {
    return 1.0;
  }
  vec4 clip = uShadowMatrices[tileIndex] * vec4( worldPos, 1.0 );
  if ( clip.w <= 0.001 ) return 1.0;
  vec3 ndc = clip.xyz / clip.w;
  vec2 tileUv = ndc.xy * 0.5 + 0.5;
  float depth = ndc.z * 0.5 + 0.5;
  if ( tileUv.x <= 0.01 || tileUv.x >= 0.99 || tileUv.y <= 0.01 || tileUv.y >= 0.99 || depth >= 1.0 ) {
    return 1.0;
  }
  float col = float( tileIndex - ( tileIndex / 4 ) * 4 );
  float row = float( tileIndex / 4 );
  vec2 atlasUv = ( vec2( col, row ) + tileUv ) * 0.25;
  return ( depth - 0.002 <= texture( uShadowAtlas, atlasUv ).r ) ? 1.0 : 0.0;
}

float sampleGobo( vec2 localProj, float tanOuter, vec4 goboRect, float goboRot, float focusLod ) {
  if ( goboRect.z <= 0.0001 ) return 1.0;
  vec2 norm = localProj / max( tanOuter, 0.001 );
  if ( dot( norm, norm ) > 1.0 ) return 0.0;
  float c = cos( goboRot );
  float s = sin( goboRot );
  vec2 rot = vec2( norm.x * c - norm.y * s, norm.x * s + norm.y * c );
  vec2 uv = rot * 0.5 + 0.5;
  return textureLod( uGoboAtlas, goboRect.xy + clamp( uv, 0.0, 1.0 ) * goboRect.zw, focusLod ).r;
}

// Ray-box intersection against room interior
vec2 intersectBox( vec3 ro, vec3 rd, vec3 bmin, vec3 bmax ) {
  vec3 inv = 1.0 / ( rd + vec3( 1e-6 ) );
  vec3 t0 = ( bmin - ro ) * inv;
  vec3 t1 = ( bmax - ro ) * inv;
  vec3 tmin = min( t0, t1 );
  vec3 tmax = max( t0, t1 );
  float enter = max( max( tmin.x, tmin.y ), tmin.z );
  float exit = min( min( tmax.x, tmax.y ), tmax.z );
  return vec2( enter, exit );
}

// Exact analytical ray-cone [tEnter, tExit] interval so all 32 raymarch steps
// pack densely inside the actual beam chord thickness (eliminates grain/streaks
// and produces razor-crisp optical edges across 60x80 ft venues).
vec2 intersectConeInterval( vec3 ro, vec3 rd, vec3 apex, vec3 axis, float cosBound, float tMin, float tMax ) {
  vec3 co = ro - apex;
  float dv = dot( rd, axis );
  float cv = dot( co, axis );
  float cos2 = cosBound * cosBound;

  float a = dv * dv - cos2;
  float b = 2.0 * ( dv * cv - cos2 * dot( rd, co ) );
  float c = cv * cv - cos2 * dot( co, co );
  float disc = b * b - 4.0 * a * c;

  float cuts[4];
  int n = 0;
  cuts[n++] = tMin;

  if ( disc >= 0.0 ) {
    float sqrtDisc = sqrt( disc );
    if ( abs( a ) > 1e-5 ) {
      float inv2a = 0.5 / a;
      float r0 = ( -b - sqrtDisc ) * inv2a;
      float r1 = ( -b + sqrtDisc ) * inv2a;
      if ( r0 > r1 ) {
        float tmp = r0;
        r0 = r1;
        r1 = tmp;
      }
      if ( r0 > tMin && r0 < tMax && ( cv + dv * r0 ) > 0.0 ) cuts[n++] = r0;
      if ( r1 > tMin && r1 < tMax && ( cv + dv * r1 ) > 0.0 ) cuts[n++] = r1;
    } else if ( abs( b ) > 1e-5 ) {
      float r0 = -c / b;
      if ( r0 > tMin && r0 < tMax && ( cv + dv * r0 ) > 0.0 ) cuts[n++] = r0;
    }
  }
  cuts[n++] = tMax;

  float outStart = tMax;
  float outEnd = tMin;
  for ( int i = 0; i < 3; i++ ) {
    if ( i >= n - 1 ) break;
    float s0 = cuts[i];
    float s1 = cuts[i + 1];
    float mid = 0.5 * ( s0 + s1 );
    float cm = cv + dv * mid;
    vec3 pm = co + rd * mid;
    if ( cm > 0.0 && cm * cm >= cos2 * dot( pm, pm ) ) {
      outStart = min( outStart, s0 );
      outEnd = max( outEnd, s1 );
    }
  }
  return vec2( outStart, outEnd );
}

void main() {
  vec4 t0 = texelFetch( uStageLightState, ivec2( 0, uLightSlot ), 0 );
  float intensity = t0.w;
  if ( intensity <= 0.001 || uHaze <= 0.001 ) discard;

  vec4 t1 = texelFetch( uStageLightState, ivec2( 1, uLightSlot ), 0 );
  vec4 t2 = texelFetch( uStageLightState, ivec2( 2, uLightSlot ), 0 );
  vec4 t3 = texelFetch( uStageLightState, ivec2( 3, uLightSlot ), 0 );
  vec4 t4 = texelFetch( uStageLightState, ivec2( 4, uLightSlot ), 0 );
  vec4 t5 = texelFetch( uStageLightState, ivec2( 5, uLightSlot ), 0 );
  vec4 t6 = texelFetch( uStageLightState, ivec2( 6, uLightSlot ), 0 );
  vec4 t7 = texelFetch( uStageLightState, ivec2( 7, uLightSlot ), 0 );

  vec2 screenUv = ( vClipPos.xy / vClipPos.w ) * 0.5 + 0.5;
  float rawDepth = texture( uSceneDepth, screenUv ).r;
  vec3 ro = cameraPosition;
  vec3 toBack = vWorldPos - ro;
  float tBack = length( toBack );
  vec3 rd = toBack / max( tBack, 0.0001 );

  // Reconstruct scene world hit distance along this ray
  vec4 ndcScene = vec4( screenUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0 );
  vec4 viewScene = uInvProjection * ndcScene;
  viewScene /= max( viewScene.w, 1e-5 );
  vec3 worldScene = ( uInvView * viewScene ).xyz;
  float tScene = rawDepth < 0.9999 ? length( worldScene - ro ) : tBack;

  vec2 roomHit = intersectBox( ro, rd, uRoomMin, uRoomMax );
  float tStart = max( 0.08, roomHit.x );
  float tEnd = min( min( tBack, tScene ), roomHit.y );
  if ( tEnd <= tStart ) discard;

  vec3 lPos = t0.xyz;
  vec3 beamDir = t1.xyz;
  float cosOuter = t1.w;
  vec3 beamRight = t2.xyz;
  float cosInner = t2.w;
  vec3 beamUp = normalize( cross( beamDir, beamRight ) );
  float rangeM = max( t7.y, 0.5 );
  int shadowTile = int( floor( t7.x + 0.5 ) );
  int flags = int( t7.w + 0.5 );
  bool isLinearPrism = ( flags & 8 ) != 0;

  float outerHalf = acos( clamp( cosOuter, -1.0, 1.0 ) );
  float tanOuter = sqrt( max( 1.0 - cosOuter * cosOuter, 0.0001 ) ) / max( cosOuter, 0.05 );
  float tanInner = sqrt( max( 1.0 - cosInner * cosInner, 0.0001 ) ) / max( cosInner, 0.05 );
  float focusLod = max( t4.w, 2.3 );
  float prismFacets = t6.y;
  float prismSpread = t6.z;
  float prismRot = t6.w;
  float offsetTan = tan( prismSpread );

  // Tighten march interval to exact [tEnter, tExit] of the beam bounding cone
  float boundHalf = min( 1.38, outerHalf + ( prismFacets > 1.5 ? prismSpread : 0.0 ) + 0.015 );
  float cosBound = cos( boundHalf );
  float tanBound = max( tan( boundHalf ), 0.025 );
  vec3 virtualApex = lPos - beamDir * ( ( uLensRadius + 0.04 ) / tanBound );
  vec2 coneHit = intersectConeInterval( ro, rd, virtualApex, beamDir, cosBound, tStart, tEnd );
  tStart = max( tStart, coneHit.x );
  tEnd = min( tEnd, coneHit.y );
  if ( tEnd <= tStart + 0.002 ) discard;

  // Low-discrepancy interleaved jitter with 32 densely-packed steps inside the cone
  float jitter = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
  const int STEPS = 32;
  float stepLen = ( tEnd - tStart ) / float( STEPS );

  // Henyey-Greenstein forward scattering phase
  float cosView = dot( rd, beamDir );
  float g = 0.52;
  float phase = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.06 ), 1.5 ) );
  phase = mix( 0.28, phase, 0.64 );

  float effectiveOuterTan = prismFacets > 1.5 ? tanOuter * 0.80 : tanOuter;
  float lensR = prismFacets > 1.5 ? uLensRadius * 0.68 : uLensRadius;
  float frost = t7.z;
  float edgeSharpness = mix( 0.84, 0.36, frost );

  vec3 accum = vec3( 0.0 );
  for ( int s = 0; s < STEPS; s++ ) {
    float t = tStart + ( float( s ) + jitter ) * stepLen;
    vec3 p = ro + rd * t;
    vec3 toP = p - lPos;
    float distSq = dot( toP, toP );
    if ( distSq >= rangeM * rangeM || distSq < 0.002 ) continue;
    float zAxis = dot( toP, beamDir );
    if ( zAxis <= 0.01 ) continue;

    // Account for physical lens aperture so narrow 2-4 deg zoom beams stay solid out of the lens
    vec2 localXY = vec2( dot( toP, beamRight ), dot( toP, beamUp ) );
    float localOuterR = lensR + zAxis * effectiveOuterTan;
    float localInnerR = localOuterR * edgeSharpness;
    vec2 localProj = localXY / max( zAxis, 0.05 );

    float mask = 0.0;
    float coreEnergy = 0.0;
    if ( prismFacets > 1.5 ) {
      int facets = int( clamp( prismFacets + 0.5, 2.0, 8.0 ) );
      float gain = 1.0 / pow( float( facets ), 0.48 );
      for ( int k = 0; k < 8; k++ ) {
        if ( k >= facets ) break;
        vec2 fCenter;
        if ( isLinearPrism ) {
          float u = ( float( k ) / max( float( facets - 1 ), 1.0 ) ) * 2.0 - 1.0;
          fCenter = vec2( cos( prismRot ), sin( prismRot ) ) * ( u * offsetTan * zAxis );
        } else {
          float fa = prismRot + ( float( k ) / float( facets ) ) * 6.2831853;
          fCenter = vec2( cos( fa ), sin( fa ) ) * ( offsetTan * zAxis );
        }
        vec2 fpXY = localXY - fCenter;
        float rXY = length( fpXY );
        float spot = 1.0 - smoothstep( localInnerR, localOuterR, rXY );
        if ( spot > 0.005 ) {
          vec2 fpAngle = fpXY / max( zAxis, 0.05 );
          float gVal = mix( 0.56, 1.0, sampleGobo( fpAngle, effectiveOuterTan, t5, t6.x, focusLod ) );
          float rNorm = clamp( rXY / max( localOuterR, 0.008 ), 0.0, 1.0 );
          float axialCore = pow( max( 0.0, 1.0 - rNorm * rNorm ), 2.6 );
          mask += spot * ( 0.72 + 0.68 * axialCore ) * gVal * gain;
          coreEnergy += axialCore * spot * gain;
        }
      }
    } else {
      float rXY = length( localXY );
      float spot = 1.0 - smoothstep( localInnerR, localOuterR, rXY );
      if ( spot > 0.005 ) {
        float gVal = mix( 0.56, 1.0, sampleGobo( localProj, effectiveOuterTan, t5, t6.x, focusLod ) );
        float rNorm = clamp( rXY / max( localOuterR, 0.008 ), 0.0, 1.0 );
        float axialCore = pow( max( 0.0, 1.0 - rNorm * rNorm ), 2.4 );
        mask = spot * ( 0.70 + 0.78 * axialCore ) * gVal;
        coreEnergy = axialCore * spot;
      }
    }
    if ( mask <= 0.002 ) continue;

    float sh = sampleShadow( shadowTile, p );
    if ( sh <= 0.01 ) continue;

    float dist = sqrt( distSq );
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    // Physical beam core brightness falloff along length: intense near lens, natural taper across room
    float crossWidth = max( localOuterR, 0.055 );
    float lengthCoreFalloff = 1.0 / ( 0.24 + 0.30 * zAxis + 0.022 * zAxis * zAxis );
    float atten = ( 1.0 - rangeRatio * rangeRatio ) * ( 0.42 + 0.85 * lengthCoreFalloff ) / ( 0.14 + crossWidth * crossWidth * 2.2 + 0.016 * dist );

    // Multi-octave slow drifting volumetric haze clouds
    vec3 np1 = p * 0.28 + vec3( uTime * 0.045, uTime * 0.022, -uTime * 0.032 );
    vec3 np2 = p * 0.62 + vec3( -uTime * 0.026, uTime * 0.036, uTime * 0.022 );
    float drift = noise3( np1 ) * 0.66 + noise3( np2 ) * 0.34;
    float driftAmp = mix( 0.14, 0.34, clamp( uHaze, 0.0, 1.0 ) );
    float density = mix( 1.0 - driftAmp, 1.0 + driftAmp, drift );

    float splitF = t3.w > 0.01 ? smoothstep( -tanOuter * 0.15, tanOuter * 0.15, localProj.x ) * clamp( t3.w * 2.0, 0.0, 1.0 ) : 0.0;
    vec3 baseCol = mix( t3.rgb, t4.rgb, splitF );
    // Subtle white-hot incandescent core near the fixture lens tapering to pure saturated beam color
    float hotWhite = clamp( coreEnergy * lengthCoreFalloff * 0.62, 0.0, 0.65 );
    vec3 col = mix( baseCol, vec3( 1.0 ), hotWhite );

    // Soft contact fade near solid scene geometry so shafts melt into floor/wall pools
    float contactFade = smoothstep( 0.0, 0.14, tScene - t );
    accum += col * ( intensity * atten * mask * sh * density * contactFade * stepLen );
  }

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 1.12 );
  vec3 finalRgb = accum * ( hazeCurve * phase * 0.128 * uCollimation );
  if ( dot( finalRgb, vec3( 1.0 ) ) <= 0.0002 ) discard;
  fragColor = vec4( finalRgb, 1.0 );
}
`,Oa=class{constructor(t){A(this,"group",new oe);A(this,"ultraScene",new Oi);A(this,"shaftGeo");A(this,"shaftMat");A(this,"shaftMesh");A(this,"attrOriginLen");A(this,"attrDirLens");A(this,"attrRightEndR");A(this,"attrColorA");A(this,"attrColorB");A(this,"attrParams");A(this,"flareGeo");A(this,"flareMat");A(this,"flareMesh");A(this,"flareTexture");A(this,"attrFlarePosScale");A(this,"attrFlareColorAlpha");A(this,"attrFlareDirAngle");A(this,"ultraPool",[]);A(this,"closedConeGeo");A(this,"lineSegments");A(this,"linePositions");A(this,"lineColors");A(this,"roomMin",new D(-9,0,-12));A(this,"roomMax",new D(9,4.5,12));A(this,"roomDiagM",30.5);A(this,"tier","balanced");A(this,"haze",.55);A(this,"lineMode",!1);A(this,"tmpQuat",new ae);A(this,"tmpZ",new D(0,0,1));A(this,"tmpEnd",new D);A(this,"tmpInvProj",new Yt);A(this,"tmpInvView",new Yt);this.group.name="VolumetricBeams";let e=new It(1,1,1,16,1,!0);e.translate(0,-.5,0),e.rotateX(-Math.PI*.5),this.shaftGeo=new Es,this.shaftGeo.index=e.index,this.shaftGeo.attributes.position=e.attributes.position,this.shaftGeo.instanceCount=0,this.attrOriginLen=new ui(new Float32Array(Jn*4),4),this.attrDirLens=new ui(new Float32Array(Jn*4),4),this.attrRightEndR=new ui(new Float32Array(Jn*4),4),this.attrColorA=new ui(new Float32Array(Jn*4),4),this.attrColorB=new ui(new Float32Array(Jn*4),4),this.attrParams=new ui(new Float32Array(Jn*4),4),this.attrOriginLen.setUsage(ki),this.attrDirLens.setUsage(ki),this.attrRightEndR.setUsage(ki),this.attrColorA.setUsage(ki),this.attrColorB.setUsage(ki),this.attrParams.setUsage(ki),this.shaftGeo.setAttribute("aOriginLen",this.attrOriginLen),this.shaftGeo.setAttribute("aDirLens",this.attrDirLens),this.shaftGeo.setAttribute("aRightEndR",this.attrRightEndR),this.shaftGeo.setAttribute("aColorA",this.attrColorA),this.shaftGeo.setAttribute("aColorB",this.attrColorB),this.shaftGeo.setAttribute("aParams",this.attrParams),this.shaftMat=new De({vertexShader:Vx,fragmentShader:Wx,uniforms:{uHaze:{value:this.haze},uTime:{value:0},uUseNoise:{value:1},uTierGain:{value:1},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax}},transparent:!0,blending:Pn,depthWrite:!1,side:Wi}),this.shaftMesh=new W(this.shaftGeo,this.shaftMat),this.shaftMesh.visible=!1,this.shaftMesh.frustumCulled=!1,this.shaftMesh.renderOrder=20,this.group.add(this.shaftMesh),this.flareTexture=this.createFlareTexture();let i=new me(1,1);this.flareGeo=new Es,this.flareGeo.index=i.index,this.flareGeo.attributes.position=i.attributes.position,this.flareGeo.attributes.uv=i.attributes.uv,this.flareGeo.instanceCount=0,this.attrFlarePosScale=new ui(new Float32Array(Li*4),4),this.attrFlareColorAlpha=new ui(new Float32Array(Li*4),4),this.attrFlareDirAngle=new ui(new Float32Array(Li*4),4),this.attrFlarePosScale.setUsage(ki),this.attrFlareColorAlpha.setUsage(ki),this.attrFlareDirAngle.setUsage(ki),this.flareGeo.setAttribute("aFlarePosScale",this.attrFlarePosScale),this.flareGeo.setAttribute("aFlareColorAlpha",this.attrFlareColorAlpha),this.flareGeo.setAttribute("aFlareDirAngle",this.attrFlareDirAngle),this.flareMat=new De({vertexShader:Xx,fragmentShader:qx,uniforms:{uUltraFlare:{value:0}},transparent:!0,blending:Pn,depthTest:!0,depthWrite:!1}),this.flareMesh=new W(this.flareGeo,this.flareMat),this.flareMesh.visible=!1,this.flareMesh.frustumCulled=!1,this.flareMesh.renderOrder=25,this.group.add(this.flareMesh),this.closedConeGeo=this.createClosedBoundingConeGeometry(18);for(let o=0;o<Li;o++){let a=new De({glslVersion:yr,vertexShader:Yx,fragmentShader:Zx,uniforms:{uStageLightState:t.uniforms.uStageLightState,uGoboAtlas:t.uniforms.uGoboAtlas,uShadowAtlas:t.uniforms.uShadowAtlas,uShadowMatrices:t.uniforms.uShadowMatrices,uShadowsEnabled:t.uniforms.uShadowsEnabled,uSceneDepth:{value:null},uInvProjection:{value:this.tmpInvProj},uInvView:{value:this.tmpInvView},uCameraNear:{value:.1},uCameraFar:{value:100},uLightSlot:{value:o},uLensRadius:{value:.075},uCollimation:{value:1},uHaze:{value:this.haze},uTime:{value:0},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax}},transparent:!0,blending:Pn,depthTest:!1,depthWrite:!1,side:ti}),c=new W(this.closedConeGeo,a);c.visible=!1,c.frustumCulled=!1,this.ultraScene.add(c),this.ultraPool.push({ultraMesh:c,ultraMat:a})}this.linePositions=new Float32Array(Li*2*3),this.lineColors=new Float32Array(Li*2*3);let n=new Me;n.setAttribute("position",new Qe(this.linePositions,3)),n.setAttribute("color",new Qe(this.lineColors,3));let r=new Ei({vertexColors:!0,transparent:!0,opacity:.85,blending:Pn,depthWrite:!1});this.lineSegments=new bn(n,r),this.lineSegments.visible=!1,this.lineSegments.frustumCulled=!1,this.lineSegments.renderOrder=30,this.group.add(this.lineSegments)}setRoomBounds(t){this.roomMin.set(t.minX,t.minY,t.minZ),this.roomMax.set(t.maxX,t.maxY,t.maxZ);let e=t.maxX-t.minX,i=t.maxY-t.minY,n=t.maxZ-t.minZ;this.roomDiagM=Math.max(16,Math.hypot(e,i,n))}setTier(t){this.tier=t}setHaze(t){this.haze=Math.max(0,Math.min(1,t))}setLineMode(t){this.lineMode=t}getLastShaftInstanceCount(){return this.shaftGeo.instanceCount}setReflectionPass(t){if(this.tier==="ultra"){let e=!this.lineMode&&this.haze>.005&&this.shaftGeo.instanceCount>0;this.shaftMesh.visible=t&&e}}update(t,e){let i=this.tier==="ultra"&&!this.lineMode&&this.haze>.005,n=this.tier==="balanced"&&!this.lineMode&&this.haze>.005,r=this.tier==="lite"&&!this.lineMode&&this.haze>.005,o=0,a=0,c=0,l=this.attrOriginLen.array,d=this.attrDirLens.array,h=this.attrRightEndR.array,u=this.attrColorA.array,f=this.attrColorB.array,m=this.attrParams.array,v=this.attrFlarePosScale.array,g=this.attrFlareColorAlpha.array,p=this.attrFlareDirAngle.array,y=Math.min(36,this.roomDiagM+2.5),T=Math.max(4.6,this.roomMax.y-this.roomMin.y+1.2);for(let M=0;M<Li;M++){let R=this.ultraPool[M];if(M>=t.length){R.ultraMesh.visible=!1;continue}let _=t[M],x=_.fixture,b=x.spec.category==="uplight",C=x.spec.category==="strobe",w=x.spec.category==="pixel_bar",L=b?Math.min(_.rangeM,T):Math.min(Math.max(_.rangeM,18),y),N=_.prismFacets>1.5&&_.prismSpread>1e-4,G=Math.max(.03,_.lensRadiusM),I=Math.min(2.4,_.intensity*.12);if(this.lineMode){this.tmpEnd.copy(x.worldPos).addScaledVector(x.worldDir,L);let F=o*3;this.linePositions[F+0]=x.worldPos.x,this.linePositions[F+1]=x.worldPos.y,this.linePositions[F+2]=x.worldPos.z,this.linePositions[F+3]=this.tmpEnd.x,this.linePositions[F+4]=this.tmpEnd.y,this.linePositions[F+5]=this.tmpEnd.z;let H=Math.min(1,_.colorA[0]*1.4+.15),k=Math.min(1,_.colorA[1]*1.4+.15),K=Math.min(1,_.colorA[2]*1.4+.15);this.lineColors[F+0]=H,this.lineColors[F+1]=k,this.lineColors[F+2]=K,this.lineColors[F+3]=H*.3,this.lineColors[F+4]=k*.3,this.lineColors[F+5]=K*.3,o+=2}if(r||n||i){let F=C?.08:w?.07:b?.14:.34,H=Zt.clamp((.18-_.outerAngleRad)/.15,0,1),k=Zt.lerp(2.4,1.75,H),K=N?Gx([x.worldDir.x,x.worldDir.y,x.worldDir.z],[x.worldRight.x,x.worldRight.y,x.worldRight.z],_.prismFacets,_.prismSpread,_.prismAngle,_.prismLinear):[{dir:[x.worldDir.x,x.worldDir.y,x.worldDir.z],right:[x.worldRight.x,x.worldRight.y,x.worldRight.z]}],B=K.length,Z=B>1?1/Math.pow(B,.52):1,$=B>1?G*.65:G,ot=B>1?Math.min(1.1,_.outerAngleRad*.76):Math.min(1.22,_.outerAngleRad),bt=$+Math.tan(ot)*L,V=F*I*_.collimationGain*Z,st=n&&!N&&_.goboSlot>0?1:0;for(let lt=0;lt<B&&!(a>=Jn);lt++){let mt=K[lt],nt=a*4;l[nt+0]=x.worldPos.x,l[nt+1]=x.worldPos.y,l[nt+2]=x.worldPos.z,l[nt+3]=L,d[nt+0]=mt.dir[0],d[nt+1]=mt.dir[1],d[nt+2]=mt.dir[2],d[nt+3]=$,h[nt+0]=mt.right[0],h[nt+1]=mt.right[1],h[nt+2]=mt.right[2],h[nt+3]=bt,u[nt+0]=_.colorA[0],u[nt+1]=_.colorA[1],u[nt+2]=_.colorA[2],u[nt+3]=_.splitMix,f[nt+0]=_.colorB[0],f[nt+1]=_.colorB[1],f[nt+2]=_.colorB[2],f[nt+3]=V,m[nt+0]=k,m[nt+1]=st,m[nt+2]=_.goboAngle,m[nt+3]=_.collimationGain,a++}}if(!w&&!this.lineMode&&I>.05){let F=c*4,k=(C?1.05:this.tier==="ultra"?.92:this.tier==="balanced"?.62:.58)*Math.min(1.5,.58+I*.45);v[F+0]=x.worldPos.x,v[F+1]=x.worldPos.y,v[F+2]=x.worldPos.z,v[F+3]=k;let K=this.tier==="ultra"?1.05:this.tier==="balanced"?.62:.78,B=Math.min(1.45,(.32+I*.42)*K);g[F+0]=Math.min(1.8,_.colorA[0]*1.25+.16),g[F+1]=Math.min(1.8,_.colorA[1]*1.25+.16),g[F+2]=Math.min(1.8,_.colorA[2]*1.25+.16),g[F+3]=B,p[F+0]=x.worldDir.x,p[F+1]=x.worldDir.y,p[F+2]=x.worldDir.z,p[F+3]=_.outerAngleRad,c++}if(i&&!w){this.tmpQuat.setFromUnitVectors(this.tmpZ,x.worldDir);let F=N?_.prismSpread:0,H=Math.min(1.36,_.outerAngleRad+F+.025),k=G+Math.tan(H)*L,K=Math.max(k*1.08,G*3);R.ultraMesh.visible=!0,R.ultraMesh.position.copy(x.worldPos).addScaledVector(x.worldDir,-.12),R.ultraMesh.quaternion.copy(this.tmpQuat),R.ultraMesh.scale.set(K,K,L+.16);let B=R.ultraMat.uniforms;B.uLightSlot.value=_.slotIndex,B.uLensRadius.value=G,B.uCollimation.value=_.collimationGain,B.uHaze.value=this.haze,B.uTime.value=e}else R.ultraMesh.visible=!1}if(this.shaftGeo.instanceCount=a,this.shaftMesh.visible=(r||n)&&a>0,a>0&&(this.attrOriginLen.needsUpdate=!0,this.attrDirLens.needsUpdate=!0,this.attrRightEndR.needsUpdate=!0,this.attrColorA.needsUpdate=!0,this.attrColorB.needsUpdate=!0,this.attrParams.needsUpdate=!0,this.shaftMat.uniforms.uHaze.value=this.haze,this.shaftMat.uniforms.uTime.value=e,this.shaftMat.uniforms.uUseNoise.value=n||i?1:0,this.shaftMat.uniforms.uTierGain.value=r?1.08:.92),this.flareGeo.instanceCount=c,this.flareMesh.visible=c>0,c>0&&(this.attrFlarePosScale.needsUpdate=!0,this.attrFlareColorAlpha.needsUpdate=!0,this.attrFlareDirAngle.needsUpdate=!0,this.flareMat.uniforms.uUltraFlare.value=this.tier==="ultra"?1:0),this.lineSegments.visible=this.lineMode&&o>0,this.lineSegments.visible){let M=this.lineSegments.geometry;M.setDrawRange(0,o),M.attributes.position.needsUpdate=!0,M.attributes.color.needsUpdate=!0}}renderUltraPass(t,e,i,n){this.tmpInvProj.copy(e.projectionMatrixInverse),this.tmpInvView.copy(e.matrixWorld);for(let c of this.ultraPool){if(!c.ultraMesh.visible)continue;let l=c.ultraMat.uniforms;l.uSceneDepth.value=n,l.uCameraNear.value=e.near,l.uCameraFar.value=e.far}let r=t.getRenderTarget(),o=t.getClearColor(new Ut),a=t.getClearAlpha();t.setRenderTarget(i),t.setViewport(0,0,i.width,i.height),t.setClearColor(0,0),t.clear(!0,!1,!1),t.render(this.ultraScene,e),t.setClearColor(o,a),t.setRenderTarget(r)}dispose(){this.shaftGeo.dispose(),this.shaftMat.dispose(),this.flareGeo.dispose(),this.flareMat.dispose(),this.flareTexture.dispose(),this.closedConeGeo.dispose(),this.lineSegments.geometry.dispose(),this.lineSegments.material.dispose();for(let t of this.ultraPool)t.ultraMat.dispose();this.ultraPool.length=0}createClosedBoundingConeGeometry(t){let e=new It(.25,1,1,t,1,!1);return e.translate(0,-.5,0),e.rotateX(-Math.PI*.5),e}createFlareTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d"),n=128*.5,r=i.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,"rgba(255,255,255,1.0)"),r.addColorStop(.16,"rgba(255,255,255,0.72)"),r.addColorStop(.45,"rgba(255,255,255,0.18)"),r.addColorStop(1,"rgba(255,255,255,0.0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let o=new Ti(e);return o.needsUpdate=!0,o}};var Ha=["Slow Look","Fast Sweep","Gobo & Prism","Strobe Burst","Pixel Bar Chase","Full White Stress"],Kx=6;function Tr(s,t,e){let i=new ae().setFromEuler(new Mi(s,t,e,"YXZ"));return[i.x,i.y,i.z,i.w]}function ld(){let s={width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5},t=[{id:"truss_front",name:"Front Truss",position:[0,3.5,3.6],length:11.2,orientation:"x",size:.29},{id:"truss_back",name:"Back Truss",position:[0,3.5,-3.2],length:11.2,orientation:"x",size:.29},{id:"totem_left",name:"Left Totem",position:[-4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29},{id:"totem_right",name:"Right Totem",position:[4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29}],e=[],i=[0,0,0,1],n=3.5-.15,r=[-4.6,-1.65,1.65,4.6];for(let h=0;h<4;h++)e.push({fixtureId:`hybrid_${h+1}`,member:0,name:`Hybrid F${h+1}`,category:"moving_head",position:[r[h],n,3.6],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});for(let h=0;h<4;h++)e.push({fixtureId:`hybrid_${h+5}`,member:0,name:`Hybrid B${h+1}`,category:"moving_head",position:[r[h],n,-3.2],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});let o=[["wash_1","Wash FL",-3.15,3.6],["wash_2","Wash FR",3.15,3.6],["wash_3","Wash BL",-3.15,-3.2],["wash_4","Wash BR",3.15,-3.2]];for(let[h,u,f,m]of o)e.push({fixtureId:h,member:0,name:u,category:"wash",position:[f,n,m],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:240,minBeamDeg:18,maxBeamDeg:52,maxFlux:12,rangeM:13,castsShadow:!0,throwsLight:!0});let a=Tr(Math.PI,0,0);e.push({fixtureId:"totem_mh_1",member:0,name:"Totem Head L",category:"moving_head",position:[-4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0},{fixtureId:"totem_mh_2",member:0,name:"Totem Head R",category:"moving_head",position:[4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0});let c=Tr(.75,0,0);e.push({fixtureId:"strobe_1",member:0,name:"Strobe L",category:"strobe",position:[-.65,n-.08,3.6],rotation:c,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0},{fixtureId:"strobe_2",member:0,name:"Strobe R",category:"strobe",position:[.65,n-.08,3.6],rotation:c,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0});let l=Tr(Math.PI*.5+.14,0,0);e.push({fixtureId:"pixel_bar_1",member:0,name:"Pixel Bar 8",category:"pixel_bar",position:[0,1.54,9.54],rotation:l,mount:"upright",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:65,maxBeamDeg:65,maxFlux:9,rangeM:10,castsShadow:!1,throwsLight:!0,pixelCount:8});let d=[-7.2,-2.4,2.4,7.2];for(let h=0;h<4;h++)e.push({fixtureId:"uplight_wall",member:h,name:`Uplight L${h+1}`,category:"uplight",position:[-8.65,.01,d[h]],rotation:Tr(Math.PI,0,.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});for(let h=0;h<4;h++)e.push({fixtureId:"uplight_wall",member:h+4,name:`Uplight R${h+1}`,category:"uplight",position:[8.65,.01,d[h]],rotation:Tr(Math.PI,0,-.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});return{room:s,trusses:t,fixtures:e}}function wr(s,t,e){let i=new Ut().setHSL((s%1+1)%1,t,e);return[i.r,i.g,i.b]}var za=class{constructor(t){A(this,"states",new Map);A(this,"specs");A(this,"pinnedPhase",null);A(this,"currentPhase",0);this.specs=t;for(let e of t){let i=Fs();e.category==="pixel_bar"&&(i.pixels=Array.from({length:e.pixelCount??8},()=>[0,0,0])),this.states.set(ai(e),i)}}setPinnedPhase(t){this.pinnedPhase=t}getCurrentPhase(){return this.currentPhase}getCurrentPhaseName(){return Ha[this.currentPhase]??"Slow Look"}update(t){let e=Ha.length,i=Math.floor(t/Kx)%e,n=this.pinnedPhase!==null?(this.pinnedPhase%e+e)%e:i;this.currentPhase=n;let r=0,o=0,a=0;for(let c of this.specs){let l=this.states.get(ai(c));if(l.strobeHz=0,l.strobeOn=!0,l.splitMix=0,l.goboSlot=0,l.goboRpm=0,l.prismFacets=1,l.prismSpread=0,l.prismRpm=0,l.prismLinear=!1,l.focus=0,l.frost=0,c.category==="moving_head"){let d=c.mount==="upright",h=d?a++:r++,u=c.position[0]>=0?1:-1,f=c.position[2]>=0?1:-1;if(n===0)l.dimmer=.82,l.zoomRad=Zt.degToRad(13),l.panRad=Math.sin(t*.42+h*.65)*.55,l.tiltRad=d?1.18+Math.sin(t*.35+h)*.18:f*.36+Math.cos(t*.38+h*.5)*.22,l.colorA=h%2===0?[1,.56,.14]:[.88,.14,.58],l.colorB=[1,.85,.45],l.splitMix=h%3===0?.4:0,l.goboSlot=h%2===0?1:0,l.goboRpm=5;else if(n===1)l.dimmer=.96,l.zoomRad=Zt.degToRad(4.5),l.panRad=Math.sin(t*2.4+h*.7)*1.05,l.tiltRad=d?1.25+Math.sin(t*4.8+h*.7)*.38:Math.sin(t*4.8+h*.7)*.68,l.colorA=h%2===0?[.08,.88,1]:[.16,.32,1];else if(n===2){l.dimmer=1,l.zoomRad=Zt.degToRad(7.5),l.panRad=u*.38+Math.sin(t*.5+h)*.28,l.tiltRad=d?1.32+Math.sin(t*.6+h)*.15:f*.42+Math.cos(t*.45+h)*.18,l.colorA=h%2===0?[.95,.2,.85]:[.15,.95,.72],l.colorB=[1,.72,.12],l.splitMix=.3,l.goboSlot=[2,3,7,1][h%4],l.goboRpm=(h%2===0?1:-1)*14;let m=h%2===1;l.prismLinear=m,l.prismFacets=m?6:8,l.prismSpread=Zt.degToRad(m?14:11),l.prismRpm=(h%2===0?-1:1)*10}else n===3?(l.dimmer=1,l.zoomRad=Zt.degToRad(10),l.panRad=u*.25*Math.sin(t*1.4+h),l.tiltRad=d?1.25:f*.35,l.colorA=[.78,.92,1],l.strobeHz=h%2===0?7.5:5):n===4?(l.dimmer=.72,l.zoomRad=Zt.degToRad(16),l.panRad=Math.sin(t*.7+h*.5)*.42,l.tiltRad=d?1.35:f*.3,l.colorA=wr(t*.18+h*.12,.9,.52),l.goboSlot=8,l.goboRpm=8):(l.dimmer=1,l.zoomRad=Zt.degToRad(18),l.panRad=Math.sin(t*.9+h*.6)*.5,l.tiltRad=d?1.26:f*.32+Math.cos(t*.9+h)*.2,l.colorA=[1,1,1],l.goboSlot=h%2===0?2:3,l.goboRpm=12,l.prismFacets=8,l.prismSpread=Zt.degToRad(10),l.prismRpm=-10)}else if(c.category==="wash"){let d=o++,h=c.position[2]>=0?1:-1;l.zoomRad=Zt.degToRad(44),l.frost=.55,l.panRad=0,l.tiltRad=h*.22,n===0?(l.dimmer=.75,l.colorA=d<2?[.95,.38,.18]:[.55,.16,.85]):n===1?(l.dimmer=.65,l.colorA=[.08,.32,.95]):n===2?(l.dimmer=.55,l.colorA=[.24,.12,.65]):n===3?(l.dimmer=.8,l.colorA=[.65,.8,1],l.strobeHz=6):n===4?(l.dimmer=.75,l.colorA=wr(t*.22+d*.25,.85,.5)):(l.dimmer=1,l.colorA=[1,1,1])}else if(c.category==="uplight"){l.zoomRad=Zt.degToRad(40),l.frost=.45;let d=c.member;if(n===0)l.dimmer=.85,l.colorA=[1,.42,.12];else if(n===1)l.dimmer=.85,l.colorA=[.06,.45,1];else if(n===2)l.dimmer=.78,l.colorA=[.58,.08,.82];else if(n===3)l.dimmer=.9,l.colorA=[.85,.92,1],l.strobeHz=8;else if(n===4){let h=.5+.5*Math.sin(t*4.5-d*.75);l.dimmer=.35+.65*h,l.colorA=wr(t*.28+d*.125,.95,.5)}else l.dimmer=1,l.colorA=[1,1,1]}else if(c.category==="strobe")l.zoomRad=Zt.degToRad(74),l.frost=.6,n===3?(l.dimmer=1,l.colorA=[1,.97,.95],l.strobeHz=c.fixtureId==="strobe_1"?11:9):n===5?(l.dimmer=1,l.colorA=[1,1,1]):(l.dimmer=0,l.colorA=[1,1,1]);else if(c.category==="pixel_bar"){l.zoomRad=Zt.degToRad(62),l.frost=.5;let d=c.pixelCount??8;if((!l.pixels||l.pixels.length!==d)&&(l.pixels=Array.from({length:d},()=>[0,0,0])),n===4){l.dimmer=1;let h=t*7.5%d;for(let u=0;u<d;u++){let f=Math.min(Math.abs(u-h),d-Math.abs(u-h)),m=Math.max(.18,Math.exp(-f*.85)),v=wr(t*.35+u/d,.96,.52);l.pixels[u][0]=v[0]*m,l.pixels[u][1]=v[1]*m,l.pixels[u][2]=v[2]*m}}else if(n===5){l.dimmer=1;for(let h=0;h<d;h++)l.pixels[h][0]=1,l.pixels[h][1]=1,l.pixels[h][2]=1}else if(n===3){l.dimmer=1,l.strobeHz=10;for(let h=0;h<d;h++)l.pixels[h][0]=.9,l.pixels[h][1]=.95,l.pixels[h][2]=1}else{l.dimmer=.85;for(let h=0;h<d;h++){let u=wr(t*.1+h*.08+n*.2,.85,.46);l.pixels[h][0]=u[0],l.pixels[h][1]=u[1],l.pixels[h][2]=u[2]}}}}return this.states}};var $x=/iPhone|iPad|iPod|Android|Mobile/i,Jx=/SwiftShader|llvmpipe|Software|Basic Render|Microsoft Basic|WARP/i,jx=/Intel\(R\) HD Graphics [234]000|Intel GMA|Mali-4|Mali-T[67]|Adreno \(TM\) [234]\d\d|PowerVR SGX/i,Qx=/NVIDIA|GeForce|RTX|GTX|Quadro|Radeon Pro|Radeon RX|RX \d{3,4}|AMD Radeon\(TM\) RX|Apple M[1-9]|Intel\(R\) Arc/i;function cd(s,t){let e=$x.test(t.userAgent||""),i=Jx.test(s.renderer||""),n=jx.test(s.renderer||""),r=Math.min(t.screenWidth??t.viewportWidth,t.screenHeight??t.viewportHeight),o=!!t.coarsePointer&&r<900,a=t.viewportWidth>0&&t.viewportWidth<500;return!s.webgl2||e||o||a||i||n||s.maxTextureUnits<16||!s.halfFloatRenderTarget?"lite":Qx.test(s.renderer||"")&&s.maxTextureSize>=8192?"ultra":"balanced"}var ka=class{constructor(t,e,i){A(this,"canvas");A(this,"ctx");A(this,"bannerEl");A(this,"bannerTextEl");A(this,"spec",null);A(this,"selectedKeys",new Set);A(this,"labelsVisible",!0);A(this,"active",!1);A(this,"hits",[]);A(this,"onPick",null);A(this,"onClickBound");this.canvas=t;let n=t.getContext("2d");if(!n)throw new Error("Could not initialize 2D fallback canvas context");this.ctx=n,this.bannerEl=e,this.bannerTextEl=i,this.onClickBound=r=>this.handleClick(r),this.canvas.addEventListener("click",this.onClickBound)}setOnPick(t){this.onPick=t}setScene(t){this.spec=t}setSelection(t){this.selectedKeys=new Set(t.map(ai))}setLabelsVisible(t){this.labelsVisible=t}show(t){this.active=!0,this.canvas.style.display="block",this.bannerEl&&(this.bannerEl.style.display="flex"),this.bannerTextEl&&(this.bannerTextEl.textContent=`2D plan view active: ${t}`),this.resize()}hide(){this.active=!1,this.canvas.style.display="none",this.bannerEl&&(this.bannerEl.style.display="none")}isActive(){return this.active}resize(){let t=this.canvas.getBoundingClientRect(),e=Math.min(window.devicePixelRatio||1,2),i=Math.max(1,Math.floor(t.width*e)),n=Math.max(1,Math.floor(t.height*e));(this.canvas.width!==i||this.canvas.height!==n)&&(this.canvas.width=i,this.canvas.height=n)}render(t){if(!this.active||!this.spec)return;this.resize();let e=this.ctx,i=Math.min(window.devicePixelRatio||1,2),n=this.canvas.width/i,r=this.canvas.height/i;e.save(),e.scale(i,i),e.fillStyle="#0f131b",e.fillRect(0,0,n,r);let o=this.spec.room,a=42,c=Math.min((n-a*2)/o.width,(r-a*2)/o.length),l=n*.5,d=r*.5,h=(_,x)=>[l+_*c,d-x*c],[u,f]=h(-o.width*.5,o.length*.5),m=o.width*c,v=o.length*c;e.fillStyle="#171c26",e.strokeStyle="#3c4a62",e.lineWidth=2,e.fillRect(u,f,m,v),e.strokeRect(u,f,m,v),e.strokeStyle="rgba(255,255,255,0.05)",e.lineWidth=1,e.beginPath();for(let _=-Math.floor(o.width/2);_<=Math.floor(o.width/2);_+=2){let[x,b]=h(_,o.length*.5),[,C]=h(_,-o.length*.5);e.moveTo(x,b),e.lineTo(x,C)}for(let _=-Math.floor(o.length/2);_<=Math.floor(o.length/2);_+=2){let[x,b]=h(-o.width*.5,_),[C]=h(o.width*.5,_);e.moveTo(x,b),e.lineTo(C,b)}e.stroke();let[g,p]=h(-o.danceFloorWidth*.5,o.danceFloorLength*.5);if(e.fillStyle="#202736",e.strokeStyle="#4c5c78",e.lineWidth=1.5,e.fillRect(g,p,o.danceFloorWidth*c,o.danceFloorLength*c),e.strokeRect(g,p,o.danceFloorWidth*c,o.danceFloorLength*c),this.spec.props&&this.spec.props.length>0)for(let _ of this.spec.props){let[x,b]=h(_.position[0],_.position[2]);if(e.fillStyle=_.kind.startsWith("table")?"#354054":"#2b3447",e.strokeStyle="#4c5c78",e.lineWidth=1,_.kind==="table_round")e.beginPath(),e.arc(x,b,_.width*.5*c,0,Math.PI*2),e.fill(),e.stroke();else{let C=_.width*c,w=_.depth*c;e.fillRect(x-C*.5,b-w*.5,C,w),e.strokeRect(x-C*.5,b-w*.5,C,w)}}else{let[_,x]=h(0,o.length*.5-2.2);e.fillStyle="#2b3447",e.fillRect(_-1.5*c,x-.5*c,3*c,1*c),e.fillStyle="#8fa4c6",e.font="600 11px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("DJ / FRONT (+Z)",_,x)}if(this.spec.focusPoints&&this.spec.focusPoints.length>0){e.strokeStyle="#f59e0b",e.lineWidth=1.25;for(let _ of this.spec.focusPoints){let[x,b]=h(_.position[0],_.position[2]);e.beginPath(),e.arc(x,b,5,0,Math.PI*2),e.stroke()}}for(let _ of this.spec.trusses){let[x,b]=h(_.position[0],_.position[2]);if(e.strokeStyle="#7c8ca6",e.lineWidth=2,_.orientation==="x"){let C=_.length*.5*c,w=Math.max(5,_.size*c);e.strokeRect(x-C,b-w*.5,C*2,w)}else if(_.orientation==="z"){let C=_.length*.5*c,w=Math.max(5,_.size*c);e.strokeRect(x-w*.5,b-C,w,C*2)}else{let C=Math.max(8,_.size*c*1.4);e.strokeRect(x-C*.5,b-C*.5,C,C)}}this.hits=[];for(let _=0;_<this.spec.fixtures.length;_++){let x=this.spec.fixtures[_];if(x.hiddenByRig)continue;let b=ai(x),C=t.get(b),[w,L]=h(x.position[0],x.position[2]),N=this.selectedKeys.has(b),G=C&&C.strobeOn?C.dimmer:0,I=C?C.colorA:[1,1,1],F=Math.min(255,Math.round(Math.pow(I[0],1/2.2)*255)),H=Math.min(255,Math.round(Math.pow(I[1],1/2.2)*255)),k=Math.min(255,Math.round(Math.pow(I[2],1/2.2)*255));if(G>.02&&C){let B=C.panRad,Z=(x.category==="uplight"?1.8:4.5)*c,$=Math.max(.025,C.zoomRad*.5),ot=-Math.PI*.5+B,bt=C.prismFacets>1.5&&C.prismSpread>.005?Math.min(8,Math.round(C.prismFacets)):1,V=C.prismSpread,st=bt>1?Math.max(.02,$*.72):$,lt=.48*G/Math.pow(bt,.45);e.save();for(let mt=0;mt<bt;mt++){let nt=bt>1?(mt/(bt-1)*2-1)*V:0,Rt=ot+nt;e.beginPath(),e.moveTo(w,L),e.arc(w,L,Z,Rt-st,Rt+st),e.closePath();let Vt=e.createRadialGradient(w,L,2,w,L,Z);Vt.addColorStop(0,`rgba(${F}, ${H}, ${k}, ${lt.toFixed(3)})`),Vt.addColorStop(1,`rgba(${F}, ${H}, ${k}, 0)`),e.fillStyle=Vt,e.fill()}e.restore()}let K=x.category==="pixel_bar"?8:6.5;if(this.hits.push({spec:x,sx:w,sy:L,radius:K+6}),e.beginPath(),e.arc(w,L,K,0,Math.PI*2),e.fillStyle=G>.05?`rgb(${F}, ${H}, ${k})`:"#334055",e.fill(),e.lineWidth=N?2.5:1.25,e.strokeStyle=N?"#60a5fa":"#cbd5e1",e.stroke(),this.labelsVisible||N){let B=_%2===1&&x.category!=="uplight";e.fillStyle=N?"#93c5fd":"#c7d2e3",e.font="600 10px system-ui, sans-serif",e.textAlign="center",e.textBaseline=B?"top":"bottom",e.fillText(x.name,w,B?L+K+4:L-K-4)}}let y=4,T=y*c,M=20,R=r-20;e.strokeStyle="#94a3b8",e.lineWidth=2,e.beginPath(),e.moveTo(M,R),e.lineTo(M+T,R),e.stroke(),e.fillStyle="#94a3b8",e.font="11px system-ui, sans-serif",e.textAlign="left",e.textBaseline="bottom",e.fillText(`${y} m`,M,R-4),e.restore()}dispose(){this.canvas.removeEventListener("click",this.onClickBound)}handleClick(t){if(!this.active||!this.onPick)return;let e=this.canvas.getBoundingClientRect(),i=t.clientX-e.left,n=t.clientY-e.top,r=null,o=1/0;for(let a of this.hits){let c=i-a.sx,l=n-a.sy,d=c*c+l*l;d<=a.radius*a.radius&&d<o&&(r=a,o=d)}if(r){let a=t.shiftKey||t.ctrlKey||t.metaKey;this.onPick(r.spec.fixtureId,r.spec.member,a)}}};var tv=6.5,ev=6,hd=1e-4,Ga=5e-4;function $e(s){let t=[],e=0;for(let a of s){let c=a.index?a.toNonIndexed():a;c.getAttribute("normal")||c.computeVertexNormals();let l=c.getAttribute("position");l&&l.count>0&&(t.push(c),e+=l.count),c!==a&&a.dispose()}let i=new Float32Array(e*3),n=new Float32Array(e*3),r=0;for(let a of t){let c=a.getAttribute("position"),l=a.getAttribute("normal"),d=c.count;for(let h=0;h<d;h++){let u=(r+h)*3;i[u+0]=c.getX(h),i[u+1]=c.getY(h),i[u+2]=c.getZ(h),n[u+0]=l.getX(h),n[u+1]=l.getY(h),n[u+2]=l.getZ(h)}r+=d,a.dispose()}let o=new Me;return o.setAttribute("position",new Qe(i,3)),o.setAttribute("normal",new Qe(n,3)),o}function Ht(s,t=0,e=0,i=0,n=0,r=0,o=0){return n!==0&&s.rotateX(n),r!==0&&s.rotateY(r),o!==0&&s.rotateZ(o),(t!==0||e!==0||i!==0)&&s.translate(t,e,i),s}function iv(s,t,e,i,n,r){let o=Math.min(.11,(t-s)*.28),a=Math.min(.11,(i-e)*.28),c=Math.min(.11,(r-n)*.28),l=[],d=(u,f,m,v,g,p)=>{l.push(u,f,m,v,g,p)};for(let u of[-1,1]){let f=u<0?s:t;for(let m of[-1,1]){let v=m<0?e:i;for(let g of[-1,1]){let p=g<0?n:r;d(f,v,p,f-u*o,v,p),d(f,v,p,f,v-m*a,p),d(f,v,p,f,v,p-g*c)}}}let h=new Me;return h.setAttribute("position",new ne(l,3)),h}var Va=class{constructor(t){A(this,"group",new oe);A(this,"fixtures",[]);A(this,"byKey",new Map);A(this,"labelsContainer");A(this,"selectedKeys",new Set);A(this,"labelMode","off");A(this,"setupMode",!1);A(this,"chassisMat");A(this,"accentMat");A(this,"clampMat");A(this,"lcdMat");A(this,"selectLineMat");A(this,"frontArrowMat");A(this,"fixtureGeometries",[]);A(this,"tmpPos",new D);A(this,"tmpDir",new D);A(this,"tmpRight",new D);A(this,"tmpProj",new D);A(this,"tmpColor",new Ut);this.group.name="FixtureRig",this.labelsContainer=t,this.chassisMat=new ln({color:2501430,roughness:.44,metalness:.34}),this.accentMat=new ln({color:4739686,roughness:.32,metalness:.68}),this.clampMat=new ln({color:12240084,roughness:.26,metalness:.84}),this.lcdMat=new Be({color:3903096}),this.selectLineMat=new Ei({color:10741301,transparent:!0,opacity:.95,depthTest:!1}),this.frontArrowMat=new Be({color:10741301,side:Ze})}loadFixtures(t){this.clearFixtures();for(let e of t){let i=this.buildFixture(e);i.frontArrow.visible=this.setupMode,i.root.visible=!e.hiddenByRig,this.fixtures.push(i),this.byKey.set(i.key,i),this.group.add(i.root)}this.group.updateMatrixWorld(!0);for(let e of this.fixtures)this.syncWorldBasis(e,!0);this.refreshLabelText()}applyPosePatches(t){let e=!1;for(let i of t){let n=this.byKey.get(ai(i));n&&(i.position&&(n.spec.position=[...i.position],n.root.position.set(i.position[0],i.position[1],i.position[2]),e=!0),i.rotation&&(n.spec.rotation=[...i.rotation],n.root.quaternion.set(i.rotation[0],i.rotation[1],i.rotation[2],i.rotation[3]),e=!0),i.mount&&i.mount!==n.spec.mount&&(n.spec.mount=i.mount),i.parentId!==void 0&&(n.spec.parentId=i.parentId),i.distanceAlongM!==void 0&&(n.spec.distanceAlongM=i.distanceAlongM),i.hiddenByRig!==void 0&&(n.spec.hiddenByRig=i.hiddenByRig,n.root.visible=!i.hiddenByRig,e=!0),i.throwsLight!==void 0&&(n.spec.throwsLight=i.throwsLight),i.locked!==void 0&&(n.spec.locked=i.locked),n.poseDirty=!0)}if(e){this.group.updateMatrixWorld(!0);for(let i of this.fixtures)this.syncWorldBasis(i,!0)}}setSetupMode(t){this.setupMode=t;for(let e of this.fixtures)e.frontArrow.visible=t}setSelection(t){this.selectedKeys.clear();for(let e of t)this.selectedKeys.add(ai(e));for(let e of this.fixtures){let i=this.selectedKeys.has(e.key);e.selectionOutline.visible=i,e.labelEl&&e.labelEl.classList.toggle("selected",i)}}setLabelsVisible(t){this.setLabelMode(t?"name":"off")}setLabelMode(t){if(this.labelMode=t,this.refreshLabelText(),t==="off"&&this.labelsContainer)for(let e of this.fixtures)e.labelEl&&!this.selectedKeys.has(e.key)&&(e.labelEl.style.display="none")}setOverlaysVisibleForReflection(t){for(let e of this.fixtures)e.selectionOutline.visible=t&&this.selectedKeys.has(e.key),e.frontArrow.visible=t&&this.setupMode}getPickableObjects(){return this.fixtures.filter(t=>t.root.visible).map(t=>t.root)}getVisibleFixtures(){return this.fixtures.filter(t=>t.root.visible)}update(t,e,i=!1){let n=Math.min(Math.max(t,0),.1);for(let r of this.fixtures){if(!r.root.visible)continue;let o=e.get(r.key);if(!o)continue;let a=r.currentState,c=a.zoomRad,l=a.prismFacets,d=a.prismSpread,h=!!a.prismLinear;if(i||n===0)a.panRad=o.panRad,a.tiltRad=o.tiltRad,a.goboAngle=o.goboAngle,a.prismAngle=o.prismAngle;else{let f=tv*n,m=o.panRad-a.panRad;a.panRad+=Math.abs(m)<=f?m:Math.sign(m)*f;let v=ev*n,g=o.tiltRad-a.tiltRad;a.tiltRad+=Math.abs(g)<=v?g:Math.sign(g)*v,Math.abs(o.goboRpm)>.001?a.goboAngle+=o.goboRpm*Math.PI*2/60*n:a.goboAngle=o.goboAngle,Math.abs(o.prismRpm)>.001?a.prismAngle+=o.prismRpm*Math.PI*2/60*n:a.prismAngle=o.prismAngle}if(a.dimmer=o.dimmer,a.colorA[0]=o.colorA[0],a.colorA[1]=o.colorA[1],a.colorA[2]=o.colorA[2],a.colorB[0]=o.colorB[0],a.colorB[1]=o.colorB[1],a.colorB[2]=o.colorB[2],a.splitMix=o.splitMix,a.goboSlot=o.goboSlot,a.goboRpm=o.goboRpm,a.prismFacets=o.prismFacets,a.prismSpread=o.prismSpread,a.prismRpm=o.prismRpm,a.prismLinear=!!o.prismLinear,a.zoomRad=o.zoomRad,a.focus=o.focus,a.frost=o.frost,a.strobeHz=o.strobeHz,a.pixels=o.pixels,o.shutterMode===1)a.strobeOn=!1;else if(o.strobeHz>.1){let f=o.openDuty!==void 0&&o.openDuty>0?o.openDuty:.36;if(r.strobePhase=(r.strobePhase+o.strobeHz*n)%1,o.shutterMode===3){let m=r.strobePhase<.5?r.strobePhase*2:(1-r.strobePhase)*2;a.dimmer=o.dimmer*(.15+.85*m),a.strobeOn=!0}else a.strobeOn=r.strobePhase<f}else r.strobePhase=0,a.strobeOn=o.strobeOn;(r.spec.category==="moving_head"||r.spec.category==="wash")&&(r.yokeGroup.rotation.y=a.panRad,r.headGroup.rotation.x=-a.tiltRad);let u=a.strobeOn?a.dimmer:0;if(r.pixelMaterials.length>0)for(let f=0;f<r.pixelMaterials.length;f++){let m=a.pixels?.[f]??a.colorA;if(u>.005){let v=.14+u*2.8;this.tmpColor.setRGB(m[0]*v,m[1]*v,m[2]*v,Vi)}else this.tmpColor.setRGB(.035,.048,.072,Vi);r.pixelMaterials[f].color.copy(this.tmpColor)}else{if(u>.005){let f=.18+u*3.1,m=(a.colorA[0]*(1-a.splitMix)+a.colorB[0]*a.splitMix)*f,v=(a.colorA[1]*(1-a.splitMix)+a.colorB[1]*a.splitMix)*f,g=(a.colorA[2]*(1-a.splitMix)+a.colorB[2]*a.splitMix)*f;this.tmpColor.setRGB(m,v,g,Vi)}else this.tmpColor.setRGB(.035,.052,.082,Vi);r.lensMaterial.color.copy(this.tmpColor)}(Math.abs(a.zoomRad-c)>.001||a.prismFacets!==l||Math.abs(a.prismSpread-d)>.001||!!a.prismLinear!==h)&&(r.poseDirty=!0)}this.group.updateMatrixWorld(!0);for(let r of this.fixtures)r.root.visible&&this.syncWorldBasis(r,i)}updateLabels(t,e,i){if(!this.labelsContainer)return;let n=[];for(let o of this.fixtures){let a=o.labelEl;if(!a)continue;let c=this.selectedKeys.has(o.key);if(!(o.root.visible&&(c||this.labelMode!=="off"&&this.labelMode!=="selected"))){a.style.display="none";continue}if(this.tmpProj.copy(o.root.position),this.tmpProj.y+=.36,this.tmpProj.project(t),this.tmpProj.z>1||this.tmpProj.z<-1){a.style.display="none";continue}let d=(this.tmpProj.x*.5+.5)*e,h=(-this.tmpProj.y*.5+.5)*i;if(d<-80||d>e+80||h<-36||h>i+36){a.style.display="none";continue}let u=Math.min(200,Math.max(54,(a.textContent?.length??6)*6.4+18));n.push({el:a,x:d,y:h,w:u,h:22,selected:c,depth:this.tmpProj.z})}n.sort((o,a)=>o.selected!==a.selected?o.selected?-1:1:o.depth-a.depth);let r=[];for(let o of n){let a=o.y,c=o.w*.5;for(let l=0;l<5;l++){let d=o.x-c-3,h=o.x+c+3,u=a-o.h-2,f=a+2;if(!r.some(v=>d<v.x1&&h>v.x0&&u<v.y1&&f>v.y0)){r.push({x0:d,x1:h,y0:u,y1:f});break}a-=o.h+4}a=Math.max(24,Math.min(i-6,a)),o.el.style.display="block",o.el.style.left=`${o.x.toFixed(1)}px`,o.el.style.top=`${a.toFixed(1)}px`}}dispose(){this.clearFixtures(),this.chassisMat.dispose(),this.accentMat.dispose(),this.clampMat.dispose(),this.lcdMat.dispose(),this.selectLineMat.dispose(),this.frontArrowMat.dispose()}clearFixtures(){for(let t of this.fixtures){t.lensMaterial.dispose();for(let e of t.pixelMaterials)e.dispose();t.labelEl&&t.labelEl.remove(),this.group.remove(t.root)}for(let t of this.fixtureGeometries)t.dispose();this.fixtureGeometries.length=0,this.fixtures.length=0,this.byKey.clear()}refreshLabelText(){for(let t of this.fixtures)if(t.labelEl)if(this.labelMode==="id")t.labelEl.textContent=t.key;else if(this.labelMode==="address"&&t.spec.dmxAddress){let e=t.spec.universe??1;t.labelEl.textContent=`${t.spec.name} U${e}.${String(t.spec.dmxAddress).padStart(3,"0")}`}else t.labelEl.textContent=t.spec.name}trackGeo(t){return this.fixtureGeometries.push(t),t}buildFixture(t){let e=ai(t),i=new oe;i.name=`Fixture_${e}`,i.position.set(t.position[0],t.position[1],t.position[2]),i.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let n=new oe,r=new oe,o=new oe,a=new oe,c=new be;i.add(n),n.add(r),r.add(o),o.add(a),a.add(c);let l=t.physical,d=new Be({color:922656,toneMapped:!1}),h=[],u,f=.072,m=-.18,v=.18,g=-.46,p=.04,y=-.16,T=.16;if(t.category==="moving_head"||t.category==="wash"){let w=t.category==="wash",L=l?.widthM??(w?.25:.3),N=l?.depthM??(w?.22:.26),G=l?.heightM??(w?.36:.48),I=G*(w?.26:.23),F=[];F.push(Ht(new Mt(L*.62,.018,.055),0,-.009,0)),F.push(Ht(new It(.032,.032,.036,10),0,.022,0,Math.PI*.5,0,0)),F.push(Ht(new Mt(.032,.028,.04),0,.005,0));for(let Xt of[-1,1]){let jt=Xt*(L*.5+.014),se=-(.018+I*.52);F.push(Ht(new It(.007,.007,N*.46,6),jt,se,0,Math.PI*.5,0,0)),F.push(Ht(new Mt(.018,.014,.016),Xt*(L*.5+.006),se,-N*.2)),F.push(Ht(new Mt(.018,.014,.016),Xt*(L*.5+.006),se,N*.2))}let H=new W(this.trackGeo($e(F)),this.clampMat);n.add(H);let k=[],K=I*.72,B=I*.28;k.push(Ht(new Mt(L,K,N),0,-(.018+K*.5),0)),k.push(Ht(new Mt(L*.9,B,N*.88),0,-(.018+K+B*.5),0));for(let Xt of[-1,1])for(let jt of[-1,1])k.push(Ht(new It(.018,.016,K*.94,6),Xt*(L*.5-.008),-(.018+K*.5),jt*(N*.5-.008)));let Z=new W(this.trackGeo($e(k)),this.chassisMat);r.add(Z);let $=this.trackGeo(new me(L*.28,I*.34)),ot=new W($,this.lcdMat);ot.position.set(0,-(.018+K*.52),N*.5+.002),r.add(ot),o.position.y=-(.018+I);let bt=w?G*.44:G*.58,V=l?.lensRadiusM?l.lensRadiusM*1.24:w?Math.max(.092,L*.42):Math.max(.082,L*.33),st=Math.max(G*(w?.52:.56),bt*.56+.055),lt=Math.max(L*.46,V+.044),mt=.042,nt=.105,Rt=.078,Vt=[],At=[];At.push(Ht(new It(L*.27,L*.3,.024,16),0,-.012,0)),Vt.push(Ht(new Mt(lt*2+mt*.9,.044,nt),0,-.036,0));for(let Xt of[-1,1]){let jt=Xt*lt;Vt.push(Ht(new Mt(mt*1.15,st*.46,nt*.96),jt,-(.046+st*.23),0)),Vt.push(Ht(new Mt(mt,st*.54,Rt),jt,-(.046+st*.46+st*.27),0)),Vt.push(Ht(new It(Rt*.5,Rt*.5,mt,12),jt,-(.046+st),0,0,0,Math.PI*.5)),At.push(Ht(new Mt(.008,st*.62,Rt*.62),jt+Xt*(mt*.54),-(.046+st*.48),0)),At.push(Ht(new It(Rt*.34,Rt*.34,mt+.022,12),jt,-(.046+st),0,0,0,Math.PI*.5))}o.add(new W(this.trackGeo($e(Vt)),this.chassisMat),new W(this.trackGeo($e(At)),this.accentMat)),a.position.y=-(.046+st);let Wt=[],Kt=[];if(w){let Xt=bt*.64,jt=bt*.24,se=bt*.16;Wt.push(Ht(new It(V*.72,V*.94,jt,14),0,Xt*.5+jt*.5,0));for(let Se=0;Se<3;Se++)Kt.push(Ht(new It(V*(.86-Se*.06),V*(.86-Se*.06),.01,14),0,Xt*.5+jt*(.25+Se*.28),0));Wt.push(new It(V*.98,V*1.04,Xt,16)),Kt.push(Ht(new It(.026,.026,lt*2-mt,10),0,0,0,0,0,Math.PI*.5)),Kt.push(Ht(new It(V*1.03,V*1.06,se,16),0,-(Xt*.5+se*.45),0)),a.add(new W(this.trackGeo($e(Wt)),this.chassisMat),new W(this.trackGeo($e(Kt)),this.accentMat));let ei=-(Xt*.5+se*.88),ge=l?.lensRadiusM??V*.86;f=ge;let Oe=ge*.27,Je=ge*.62,Fe=[],z=()=>new Sn(Oe,12,6,0,Math.PI*2,0,Math.PI*.42);Fe.push(Ht(z(),0,ei,0,Math.PI,0,0));for(let Se=0;Se<6;Se++){let xe=Se/6*Math.PI*2;Fe.push(Ht(z(),Math.cos(xe)*Je,ei,Math.sin(xe)*Je,Math.PI,0,0))}u=new W(this.trackGeo($e(Fe)),d),a.add(u),c.position.set(0,ei-Oe*.35,0),c.rotation.x=Math.PI*.5}else{let Xt=bt*.28,jt=bt*.46,se=bt*.26,ei=-jt*.5,ge=-(jt*.5+se);Wt.push(Ht(new It(V*.68,V*.96,Xt,14),0,jt*.5+Xt*.5,0));for(let Fe=0;Fe<4;Fe++){let z=(Fe+.5)/4,Se=V*(.98-z*.22);Kt.push(Ht(new It(Se,Se,.009,14),0,jt*.5+Xt*z,0))}Wt.push(new It(V,V*.97,jt,16)),Wt.push(new Mt(V*1.98,jt*.82,V*1.15)),Kt.push(Ht(new It(.024,.024,lt*2-mt,10),0,0,0,0,0,Math.PI*.5)),Wt.push(Ht(new It(V*.95,V*.88,se,16),0,ei-se*.5,0)),Kt.push(Ht(new Hi(V*.82,.013,8,20),0,ge+.004,0,Math.PI*.5,0,0)),Kt.push(Ht(new It(V*.92,V*.9,.022,16),0,ge+.014,0)),a.add(new W(this.trackGeo($e(Wt)),this.chassisMat),new W(this.trackGeo($e(Kt)),this.accentMat));let Oe=l?.lensRadiusM??V*.78;f=Oe;let Je=Ht(new Sn(Oe,18,8,0,Math.PI*2,0,Math.PI*.34),0,ge+Oe*.54,0,Math.PI,0,0);u=new W(this.trackGeo(Je),d),a.add(u),c.position.set(0,ge-.012,0),c.rotation.x=Math.PI*.5}let Gt=Math.max(lt+mt,L*.54),Ce=-(.018+I+.046+st+bt*.55);m=-Gt-.03,v=Gt+.03,g=Ce-.03,p=.045,y=-Math.max(N*.54,V)-.03,T=Math.max(N*.54,V)+.03}else if(t.category==="uplight"){let w=l?.widthM?l.widthM*.5:.115,L=l?.heightM??.165,N=[],G=[],I=[];N.push(Ht(new It(w*.88,w,L*.78,8),0,-(L*.39+.016),0)),G.push(Ht(new It(w*1.02,w*.98,L*.24,8),0,-(L*.88+.016),0));for(let $=0;$<3;$++)G.push(Ht(new It(w*(.82-$*.12),w*(.82-$*.12),.008,8),0,-(.02+$*.014),0));I.push(Ht(new Mt(w*2.28,.016,.036),0,-.008,0));for(let $ of[-1,1])I.push(Ht(new Mt(.014,L*.62,.032),$*(w+.014),-(L*.31+.008),0)),G.push(Ht(new It(.018,.018,.022,8),$*(w+.028),-(L*.55+.008),0,0,0,Math.PI*.5));a.add(new W(this.trackGeo($e(N)),this.chassisMat),new W(this.trackGeo($e(G)),this.accentMat),new W(this.trackGeo($e(I)),this.clampMat));let F=l?.lensRadiusM??w*.82;f=F;let H=F*.26,k=F*.58,K=-(L+.015),B=[],Z=()=>new It(H,H*.9,.008,10);B.push(Ht(Z(),0,K,0));for(let $=0;$<6;$++){let ot=$/6*Math.PI*2;B.push(Ht(Z(),Math.cos(ot)*k,K,Math.sin(ot)*k))}u=new W(this.trackGeo($e(B)),d),a.add(u),c.position.set(0,K-.008,0),c.rotation.x=Math.PI*.5,m=-(w+.045),v=w+.045,g=-(L+.03),p=.02,y=-(w+.03),T=w+.03}else if(t.category==="strobe"){let w=l?.widthM??.46,L=l?.depthM??.13,N=l?.heightM??.14,G=[],I=[],F=[];G.push(Ht(new Mt(w,L*.86,N),0,-(L*.43+.018),0));let H=6;for(let K=0;K<H;K++){let B=-w*.42+K/(H-1)*w*.84;I.push(Ht(new Mt(.012,.018,N*.88),B,-.014,0))}I.push(Ht(new Mt(w*1.02,L*.2,N*1.03),0,-(L*.92+.018),0)),F.push(Ht(new Mt(w+.06,.016,.034),0,-.008,0));for(let K of[-1,1])F.push(Ht(new Mt(.014,L*.6,.032),K*(w*.5+.024),-(L*.3+.008),0));a.add(new W(this.trackGeo($e(G)),this.chassisMat),new W(this.trackGeo($e(I)),this.accentMat),new W(this.trackGeo($e(F)),this.clampMat)),f=Math.max(w,N)*.34;let k=this.trackGeo(new me(w*.9,N*.7));u=new W(k,d),u.position.y=-(L+.022),u.rotation.x=Math.PI*.5,a.add(u),c.position.set(0,-(L+.026),0),c.rotation.x=Math.PI*.5,m=-(w*.5+.04),v=w*.5+.04,g=-(L+.035),p=.02,y=-(N*.5+.03),T=N*.5+.03}else{let w=t.pixelCount??8,L=l?.widthM??1.08,N=l?.depthM??.1,G=l?.heightM??.1,I=[],F=[];I.push(Ht(new Mt(L,N*.88,G),0,-(N*.44+.012),0));for(let B of[-1,1])F.push(Ht(new Mt(.024,N*1.04,G*1.06),B*(L*.5),-(N*.5+.012),0)),F.push(Ht(new Mt(.04,.016,G*1.25),B*(L*.36),-.008,0));let H=(L-.06)/w;for(let B=0;B<=w;B++){let Z=-L*.5+.03+B*H;F.push(Ht(new Mt(.01,.016,G*.88),Z,-(N+.006),0))}a.add(new W(this.trackGeo($e(I)),this.chassisMat),new W(this.trackGeo($e(F)),this.accentMat));let k=this.trackGeo(new me(H*.82,G*.72));for(let B=0;B<w;B++){let Z=new Be({color:922656,toneMapped:!1});h.push(Z);let $=new W(k,Z),ot=-L*.5+.03+(B+.5)*H;$.position.set(ot,-(N+.012),0),$.rotation.x=Math.PI*.5,a.add($)}f=Math.max(N,G)*.6;let K=this.trackGeo(new me(.01,.01));u=new W(K,d),u.visible=!1,a.add(u),c.position.set(0,-(N+.018),0),c.rotation.x=Math.PI*.5,m=-(L*.5+.03),v=L*.5+.03,g=-(N+.03),p=.02,y=-(G*.5+.03),T=G*.5+.03}let M=this.trackGeo(new an(.06,.18,3));M.rotateX(Math.PI*.5);let R=new W(M,this.frontArrowMat);R.position.set(0,-.1,T+.14),R.visible=!1,i.add(R);let _=this.trackGeo(iv(m,v,g,p,y,T)),x=new bn(_,this.selectLineMat);x.visible=!1,x.renderOrder=999,i.add(x);let b={fixtureId:t.fixtureId,member:t.member};i.traverse(w=>{w.userData.fixtureKey=b});let C=null;return this.labelsContainer&&(C=document.createElement("div"),C.className="viz-label",C.textContent=t.name,C.style.display="none",this.labelsContainer.appendChild(C)),{key:e,spec:t,root:i,mountGroup:n,baseGroup:r,yokeGroup:o,headGroup:a,frontArrow:R,lensMesh:u,lensMaterial:d,pixelMaterials:h,beamAnchor:c,selectionOutline:x,currentState:Fs(),worldPos:new D,worldDir:new D(0,-1,0),worldRight:new D(1,0,0),lensRadiusM:f,strobePhase:0,poseDirty:!0,labelEl:C}}syncWorldBasis(t,e){let n=t.beamAnchor.matrixWorld.elements;this.tmpPos.set(n[12],n[13],n[14]),this.tmpDir.set(n[8],n[9],n[10]).normalize(),this.tmpRight.set(n[0],n[1],n[2]).normalize(),(e||t.worldPos.distanceToSquared(this.tmpPos)>hd*hd||t.worldDir.distanceToSquared(this.tmpDir)>Ga*Ga||t.worldRight.distanceToSquared(this.tmpRight)>Ga*Ga)&&(t.worldPos.copy(this.tmpPos),t.worldDir.copy(this.tmpDir),t.worldRight.copy(this.tmpRight),t.poseDirty=!0)}};var Wa=.3048;function Lc(s){let t=new Ls(s);t.compileEquirectangularShader();let e=new Oi;e.background=new Ut(1448742);let i=[],n=[],r=(c,l,d,h,u)=>{let f=new me(c,l),m=new Be({color:u,side:Ze}),v=new W(f,m);v.position.set(d[0],d[1],d[2]),v.rotation.set(h[0],h[1],h[2]),e.add(v),i.push(f),n.push(m)};r(14,2.2,[0,7.5,3.2],[Math.PI*.5,0,0],14477047),r(14,2.2,[0,7.5,-3.2],[Math.PI*.5,0,0],13162736),r(9,5,[-8,3.8,5],[0,Math.PI*.35,0],15785668),r(9,5,[8,4.2,-5],[0,-Math.PI*.65,0],9352422),r(18,18,[0,-5.5,0],[-Math.PI*.5,0,0],2896706);let a=t.fromScene(e,.04).texture;for(let c of i)c.dispose();for(let c of n)c.dispose();return t.dispose(),a}var Xa=class{constructor(t){A(this,"group",new oe);A(this,"stageMaterials",[]);A(this,"shadowCasters",[]);A(this,"sceneVersion",1);A(this,"room");A(this,"trusses",[]);A(this,"setupMode",!1);A(this,"contentGroup",new oe);A(this,"ceilingRiggingGroup",new oe);A(this,"setupGuidesGroup",new oe);A(this,"ambientLight");A(this,"fillLight");A(this,"keyLight");A(this,"rimLight");A(this,"ceilingBounceLight");A(this,"disposables",[]);this.room={...t.room},this.group.name="VenueScene",this.contentGroup.name="VenueContent",this.ceilingRiggingGroup.name="VenueCeilingRigging",this.setupGuidesGroup.name="VenueSetupGuides",this.setupGuidesGroup.visible=!1,this.ambientLight=new or(10008292,3423050,.56),this.fillLight=new lr(2634308,.16),this.keyLight=new Gn(16773340,.68),this.keyLight.position.set(-10,14,-8),this.rimLight=new Gn(8170214,.42),this.rimLight.position.set(11,10,11),this.ceilingBounceLight=new Gn(7242923,.34),this.ceilingBounceLight.position.set(2,-10,-2),this.group.add(this.ambientLight,this.fillLight,this.keyLight,this.rimLight,this.ceilingBounceLight,this.contentGroup,this.ceilingRiggingGroup,this.setupGuidesGroup),this.rebuild(t)}rebuild(t){this.clearContent(),this.room={...t.room},this.trusses=t.trusses.map(i=>({...i,position:[...i.position],rotation:i.rotation?[...i.rotation]:void 0}));let e=Math.max(this.room.width,this.room.length,14);this.keyLight.position.set(-e*.55,Math.max(8,this.room.height*2.4),-e*.45),this.rimLight.position.set(e*.6,Math.max(7,this.room.height*1.9),e*.55),this.buildRoom(this.room),this.buildTrusses(this.trusses,this.room.height),t.props&&t.props.length>0?this.buildCustomProps(t.props):this.buildDefaultBanquetProps(this.room),this.buildSetupGuides(this.room,this.trusses,t.focusPoints??[]),this.setupGuidesGroup.visible=this.setupMode,this.sceneVersion++}setSetupMode(t){this.setupMode=t,this.setupGuidesGroup.visible=t}setCeilingRiggingVisible(t){this.ceilingRiggingGroup.visible=t}getRoom(){return this.room}getTrusses(){return this.trusses}getSetupGuidesGroup(){return this.setupGuidesGroup}getRoomBounds(){return{minX:-this.room.width*.5,maxX:this.room.width*.5,minY:0,maxY:this.room.height,minZ:-this.room.length*.5,maxZ:this.room.length*.5}}setAmbient(t){let e=Math.max(0,Math.min(1,t));this.ambientLight.intensity=.34+e*.94,this.fillLight.intensity=.16+e*.42,this.keyLight.intensity=.38+e*.94,this.rimLight.intensity=.24+e*.56,this.ceilingBounceLight.intensity=.22+e*.42}dispose(){this.clearContent(),this.ambientLight.dispose(),this.fillLight.dispose(),this.keyLight.dispose(),this.rimLight.dispose(),this.ceilingBounceLight.dispose()}clearContent(){this.contentGroup.clear(),this.ceilingRiggingGroup.clear(),this.setupGuidesGroup.clear();for(let t of this.disposables)t.dispose();this.disposables.length=0,this.stageMaterials.length=0,this.shadowCasters.length=0}track(t){return this.disposables.push(t),t}createStageMaterial(t){let e=this.track(new ln(t));return this.stageMaterials.push(e),e}createFeetGridFloorTexture(){let e=document.createElement("canvas");e.width=512,e.height=512;let i=e.getContext("2d");i.fillStyle="#252a34",i.fillRect(0,0,512,512);let n=512/2;i.fillStyle="rgba(255, 255, 255, 0.014)",i.fillRect(0,0,n,n),i.fillRect(n,n,n,n),i.fillStyle="rgba(0, 0, 0, 0.018)",i.fillRect(n,0,n,n),i.fillRect(0,n,n,n);let r=512/10;i.lineWidth=1;for(let c=1;c<10;c++){let l=Math.round(c*r)+.5,d=c===5;i.strokeStyle=d?"rgba(164, 186, 218, 0.14)":"rgba(150, 172, 204, 0.055)",i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke(),i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.stroke()}i.strokeStyle="rgba(182, 206, 238, 0.24)",i.lineWidth=2,i.strokeRect(.5,.5,511,511),i.strokeStyle="rgba(205, 224, 248, 0.36)",i.lineWidth=2;let o=10;i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.moveTo(0,0),i.lineTo(0,o),i.moveTo(512-o,0),i.lineTo(512,0),i.moveTo(0,512-o),i.lineTo(0,512),i.stroke();let a=this.track(new Ti(e));return a.wrapS=Pi,a.wrapT=Pi,a.colorSpace=Le,a.anisotropy=8,a}createDanceFloorTexture(){let e=document.createElement("canvas");e.width=256,e.height=256;let i=e.getContext("2d");i.fillStyle="#1d222c",i.fillRect(0,0,256,256);let n=256/2;i.fillStyle="rgba(255, 255, 255, 0.016)",i.fillRect(0,0,n,n),i.fillRect(n,n,n,n),i.strokeStyle="rgba(140, 162, 194, 0.11)",i.lineWidth=1,i.strokeRect(.5,.5,255,255),i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,256),i.moveTo(0,n+.5),i.lineTo(256,n+.5),i.stroke();let r=this.track(new Ti(e));return r.wrapS=Pi,r.wrapT=Pi,r.colorSpace=Le,r.anisotropy=8,r}createWallTexture(){let i=document.createElement("canvas");i.width=256,i.height=256;let n=i.getContext("2d"),r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,"#2a303d"),r.addColorStop(.68,"#323947"),r.addColorStop(.72,"#272d39"),r.addColorStop(1,"#202530"),n.fillStyle=r,n.fillRect(0,0,256,256);let o=4,a=256/o;n.strokeStyle="rgba(18, 22, 30, 0.28)",n.lineWidth=1.5;for(let d=0;d<o;d++){let h=Math.round(d*a)+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,256),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.035)",n.beginPath(),n.moveTo(h+2,0),n.lineTo(h+2,256),n.stroke(),n.strokeStyle="rgba(18, 22, 30, 0.28)"}let c=Math.round(256*.7);n.fillStyle="rgba(20, 24, 32, 0.35)",n.fillRect(0,c-3,256,6),n.fillStyle="rgba(210, 224, 245, 0.08)",n.fillRect(0,c-4,256,1.5);let l=this.track(new Ti(i));return l.wrapS=Pi,l.wrapT=Ye,l.colorSpace=Le,l.anisotropy=4,l}createCeilingTexture(){let e=document.createElement("canvas");e.width=256,e.height=256;let i=e.getContext("2d");i.fillStyle="#2d3546",i.fillRect(0,0,256,256);let n=8,r=256/n;for(let a=0;a<n;a++)i.fillStyle=a%2===0?"rgba(255, 255, 255, 0.03)":"rgba(0, 0, 0, 0.06)",i.fillRect(a*r,0,r,256);i.strokeStyle="rgba(14, 18, 26, 0.68)",i.lineWidth=8,i.strokeRect(4,4,248,248),i.strokeStyle="rgba(168, 194, 232, 0.16)",i.lineWidth=1.5,i.strokeRect(10,10,236,236);let o=this.track(new Ti(e));return o.wrapS=Pi,o.wrapT=Pi,o.colorSpace=Le,o.anisotropy=4,o}buildFeetScaleRulers(t){let e=Math.round(t.width/Wa),i=Math.round(t.length/Wa),n=Math.max(e,i)>90?20:10,r=(c,l,d)=>{let f=document.createElement("canvas");f.width=1024,f.height=96;let m=f.getContext("2d");m.clearRect(0,0,1024,96),m.strokeStyle="rgba(176, 200, 232, 0.32)",m.lineWidth=2,m.beginPath(),m.moveTo(8,22),m.lineTo(1016,22),m.stroke();let v=l*.5,g=Math.ceil(-v/n)*n;m.font='600 22px system-ui, -apple-system, "Segoe UI", sans-serif',m.textAlign="center",m.textBaseline="top";for(let _=g;_<=v;_+=n){let b=(_+v)/Math.max(1,l)*1024;if(b<36||b>988)continue;let C=_===0;m.strokeStyle=C?"rgba(163, 230, 53, 0.72)":"rgba(186, 210, 240, 0.48)",m.lineWidth=C?3:2,m.beginPath(),m.moveTo(b,10),m.lineTo(b,34),m.stroke(),m.fillStyle=C?"rgba(190, 242, 100, 0.85)":"rgba(196, 214, 238, 0.65)";let w=C?`0 ft (${l} ft ${d})`:`${_} ft`;m.fillText(w,b,42)}let p=this.track(new Ti(f));p.colorSpace=Le,p.anisotropy=4;let y=Math.min(.85,Math.max(.42,c*.036)),T=this.track(new me(c,y)),M=this.track(new Be({map:p,transparent:!0,opacity:.68,depthWrite:!1})),R=new W(T,M);return R.rotation.x=-Math.PI*.5,R.renderOrder=3,R},o=r(t.width,e,"wide");o.position.set(0,.009,-t.length*.5+.55),o.name="FloorScaleX",this.contentGroup.add(o);let a=r(t.length,i,"long");a.rotation.z=-Math.PI*.5,a.position.set(-t.width*.5+.55,.009,0),a.name="FloorScaleZ",this.contentGroup.add(a)}buildRoom(t){let{width:e,length:i,height:n,danceFloorWidth:r,danceFloorLength:o}=t,a=t.danceFloorOffsetX??0,c=t.danceFloorOffsetZ??0,l=10*Wa,d=this.createFeetGridFloorTexture(),h=e/l,u=i/l;d.repeat.set(h,u),d.offset.set(.5-h*.5%1,.5-u*.5%1);let f=this.createStageMaterial({color:16777215,map:d,roughness:.56,metalness:.08}),m=this.track(new me(e,i)),v=new W(m,f);if(v.rotation.x=-Math.PI*.5,v.name="BanquetFloor",this.contentGroup.add(v),this.buildFeetScaleRulers(t),r>.2&&o>.2){let V=4*Wa,st=this.createDanceFloorTexture();st.repeat.set(Math.max(1,r/V),Math.max(1,o/V));let lt=this.createStageMaterial({color:16777215,map:st,roughness:.16,metalness:.16}),mt=this.track(new me(r,o)),nt=new W(mt,lt);nt.rotation.x=-Math.PI*.5,nt.position.set(a,.005,c),nt.name="DanceFloor",this.contentGroup.add(nt);let Rt=this.createStageMaterial({color:9142898,roughness:.28,metalness:.72}),Vt=.09,At=.014,Wt=this.track(new Mt(r+Vt*2,At,Vt)),Kt=this.track(new Mt(Vt,At,o)),Gt=new W(Wt,Rt);Gt.position.set(a,At*.5,c+o*.5+Vt*.5);let Ce=new W(Wt,Rt);Ce.position.set(a,At*.5,c-(o*.5+Vt*.5));let Xt=new W(Kt,Rt);Xt.position.set(a-(r*.5+Vt*.5),At*.5,c);let jt=new W(Kt,Rt);jt.position.set(a+r*.5+Vt*.5,At*.5,c),this.contentGroup.add(Gt,Ce,Xt,jt)}if(t.stageWidth&&t.stageLength&&t.stageWidth>.3&&t.stageLength>.3){let V=t.stageHeight&&t.stageHeight>.05?t.stageHeight:.45,st=t.stageOffsetZ??i*.5-t.stageLength*.5-.15,lt=this.buildStageDeck(t.stageWidth,V,t.stageLength);lt.position.set(0,0,st),lt.name="RoomStage",this.contentGroup.add(lt),this.shadowCasters.push(lt)}let g=this.createWallTexture();g.repeat.set(Math.max(2,Math.round(e/3.2)),1);let p=this.createStageMaterial({color:16777215,map:g,roughness:.74,metalness:.04}),y=this.createWallTexture();y.repeat.set(Math.max(2,Math.round(i/3.2)),1);let T=this.createStageMaterial({color:16777215,map:y,roughness:.74,metalness:.04}),M=this.track(new me(e,n)),R=new W(M,p);R.position.set(0,n*.5,i*.5),R.rotation.y=Math.PI,R.name="FrontWall";let _=new W(M,p);_.position.set(0,n*.5,-i*.5),_.name="BackWall";let x=this.track(new me(i,n)),b=new W(x,T);b.position.set(-e*.5,n*.5,0),b.rotation.y=Math.PI*.5,b.name="LeftWall";let C=new W(x,T);C.position.set(e*.5,n*.5,0),C.rotation.y=-Math.PI*.5,C.name="RightWall",this.contentGroup.add(R,_,b,C);let w=this.createStageMaterial({color:1909292,roughness:.52,metalness:.22}),L=.14,N=.045,G=this.track(new Mt(e,L,N)),I=this.track(new Mt(N,L,i)),F=V=>{let st=new W(G,w);st.position.set(0,V,i*.5-N*.5);let lt=new W(G,w);lt.position.set(0,V,-i*.5+N*.5);let mt=new W(I,w);mt.position.set(-e*.5+N*.5,V,0);let nt=new W(I,w);nt.position.set(e*.5-N*.5,V,0),this.contentGroup.add(st,lt,mt,nt)};F(L*.5),F(n-L*.5);let H=this.createStageMaterial({color:4739168,roughness:.66,metalness:.06}),k=this.track(new Mt(.18,n,.34)),K=this.track(new Mt(.24,.26,.42)),B=Math.max(2,Math.min(8,Math.round(i/4.8)));for(let V=0;V<B;V++){let st=B===1?.5:V/(B-1),lt=-i*.4+st*(i*.8),mt=new W(k,H);mt.position.set(-e*.5+.09,n*.5,lt);let nt=new W(K,w);nt.position.set(-e*.5+.12,.13,lt);let Rt=new W(k,H);Rt.position.set(e*.5-.09,n*.5,lt);let Vt=new W(K,w);Vt.position.set(e*.5-.12,.13,lt),this.contentGroup.add(mt,nt,Rt,Vt),this.shadowCasters.push(mt,Rt)}let Z=this.createCeilingTexture();Z.repeat.set(Math.max(2,Math.round(e/3)),Math.max(2,Math.round(i/3)));let $=this.createStageMaterial({color:16777215,map:Z,roughness:.72,metalness:.14}),ot=this.track(new me(e,i)),bt=new W(ot,$);bt.position.y=n,bt.rotation.x=Math.PI*.5,bt.name="Ceiling",this.contentGroup.add(bt),this.buildCeilingRigging(t)}buildCeilingRigging(t){let{width:e,length:i,height:n}=t;if(n<2.2)return;let r=this.createStageMaterial({color:3423567,roughness:.44,metalness:.58}),o=this.createStageMaterial({color:5003373,roughness:.34,metalness:.74}),a=new be,c=Math.max(3,Math.min(10,Math.round(i/4.2))),l=.16,d=.11,h=this.track(new Mt(e-.12,l,d)),u=new on(h,r,c);for(let p=0;p<c;p++){let y=(p+.5)/c,T=-i*.5+y*i;a.position.set(0,n-l*.5-.01,T),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),u.setMatrixAt(p,a.matrix)}u.instanceMatrix.needsUpdate=!0,u.name="CeilingGirders",this.ceilingRiggingGroup.add(u);let f=Math.max(4,Math.min(12,Math.round(e/3))),m=.026,v=this.track(new It(m,m,i-.16,8,1));v.rotateX(Math.PI*.5);let g=new on(v,o,f);for(let p=0;p<f;p++){let y=(p+.5)/f,T=-e*.5+y*e;a.position.set(T,n-l-m-.01,0),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),g.setMatrixAt(p,a.matrix)}g.instanceMatrix.needsUpdate=!0,g.name="CeilingRiggingGrid",this.ceilingRiggingGroup.add(g)}buildTrusses(t,e){let i=this.createStageMaterial({color:13687012,roughness:.26,metalness:.82}),n=this.createStageMaterial({color:10135224,roughness:.32,metalness:.86}),r=this.createStageMaterial({color:2501686,roughness:.48,metalness:.65});for(let o of t){let a=o.kind==="pipe"?this.createRiggingPipeMesh(o,i,r,e):this.createBoxTrussMesh(o,i,n,r,e);a.name=o.name,this.contentGroup.add(a),this.shadowCasters.push(a)}}createRiggingPipeMesh(t,e,i,n){let r=new oe;r.position.set(t.position[0],t.position[1],t.position[2]);let o=new oe;t.rotation&&o.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let a=Math.max(.5,t.length),c=.025,l=this.track(new It(c,c,a,10,1));t.orientation==="x"?l.rotateZ(Math.PI*.5):t.orientation==="z"&&l.rotateX(Math.PI*.5);let d=new W(l,e);o.add(d);let h=this.track(new It(c*1.15,c*1.15,.03,10,1));t.orientation==="x"?h.rotateZ(Math.PI*.5):t.orientation==="z"&&h.rotateX(Math.PI*.5);for(let u of[-1,1]){let f=new W(h,i);t.orientation==="x"?f.position.x=u*a*.5:t.orientation==="z"?f.position.z=u*a*.5:f.position.y=u*a*.5,o.add(f)}return r.add(o),t.orientation!=="vertical"&&this.addWorldHoistDrops(r,t,.03,i,n,!1),r}createBoxTrussMesh(t,e,i,n,r){let o=new oe;o.position.set(t.position[0],t.position[1],t.position[2]);let a=new oe;t.rotation&&a.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let c=Math.max(.18,t.size),l=c*.5,d=Math.max(.018,Math.min(.028,c*.082)),h=d*.48,u=Math.max(.5,t.length),f=new oe,m=this.track(new It(d,d,u,8,1));m.rotateZ(Math.PI*.5);let v=[[-l,-l],[-l,l],[l,-l],[l,l]];for(let[B,Z]of v){let $=new W(m,e);$.position.set(0,B,Z),f.add($)}let g=Math.max(4,Math.round(u/(c*1.12))),p=u/g,y=Math.hypot(p,c),T=this.track(new It(h,h,y,6,1)),M=new on(T,e,g*4),R=Math.max(1,Math.round(u/2)),_=[];for(let B=0;B<=R;B++)_.push(-u*.5+B/R*u);let x=this.track(new It(h*1.12,h*1.12,c,6,1)),b=new on(x,e,_.length*4),C=new be,w=new D,L=new D,N=new D,G=new D,I=new D(0,1,0),F=new ae,H=0;for(let B=0;B<g;B++){let Z=-u*.5+B*p,$=Z+p,ot=B%2===0,bt=[[w.set(Z,l,ot?-l:l).clone(),L.set($,l,ot?l:-l).clone()],[w.set(Z,-l,ot?l:-l).clone(),L.set($,-l,ot?-l:l).clone()],[w.set(Z,ot?-l:l,l).clone(),L.set($,ot?l:-l,l).clone()],[w.set(Z,ot?l:-l,-l).clone(),L.set($,ot?-l:l,-l).clone()]];for(let[V,st]of bt)N.addVectors(V,st).multiplyScalar(.5),G.subVectors(st,V).normalize(),F.setFromUnitVectors(I,G),C.position.copy(N),C.quaternion.copy(F),C.scale.set(1,1,1),C.updateMatrix(),M.setMatrixAt(H++,C.matrix)}M.instanceMatrix.needsUpdate=!0,f.add(M);let k=0,K=[[new D(0,l,-l),new D(0,l,l)],[new D(0,-l,-l),new D(0,-l,l)],[new D(0,-l,l),new D(0,l,l)],[new D(0,-l,-l),new D(0,l,-l)]];for(let B of _)for(let[Z,$]of K)N.addVectors(Z,$).multiplyScalar(.5),N.x=B,G.subVectors($,Z).normalize(),F.setFromUnitVectors(I,G),C.position.copy(N),C.quaternion.copy(F),C.scale.set(1,1,1),C.updateMatrix(),b.setMatrixAt(k++,C.matrix);if(b.instanceMatrix.needsUpdate=!0,f.add(b),_.length>0){let B=this.track(new It(d*1.28,d*1.28,.075,8,1));B.rotateZ(Math.PI*.5);let Z=new on(B,i,_.length*4),$=0;for(let ot of _)for(let[bt,V]of v)C.position.set(ot,bt,V),C.quaternion.identity(),C.scale.set(1,1,1),C.updateMatrix(),Z.setMatrixAt($++,C.matrix);Z.instanceMatrix.needsUpdate=!0,f.add(Z)}if(t.orientation==="z")f.rotation.y=Math.PI*.5;else if(t.orientation==="vertical"){f.rotation.z=Math.PI*.5;let B=this.track(new Mt(.74,.028,.74)),Z=new W(B,n);Z.position.set(0,-u*.5+.014,0);let $=this.track(new Mt(.76,.01,.76)),ot=new W($,i);ot.position.set(0,-u*.5+.005,0);let bt=this.track(new Mt(.38,.022,.38)),V=new W(bt,n);V.position.set(0,u*.5+.011,0),a.add(Z,ot,V)}return a.add(f),o.add(a),t.orientation!=="vertical"&&this.addWorldHoistDrops(o,t,l,n,r,!0),o}addWorldHoistDrops(t,e,i,n,r,o){let a=Math.max(.08,r-(e.position[1]+i));if(a<=.09)return;let c=Math.max(.5,e.length),l=e.orientation==="z"?new D(0,0,1):new D(1,0,0);if(e.rotation){let f=new ae(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);l.applyQuaternion(f)}let d=this.track(new It(.008,.008,a,6,1)),h=o?this.track(new It(.065,.065,.22,8,1)):null,u=c>=7?[-.42,0,.42]:[-.36,.36];for(let f of u){let m=l.clone().multiplyScalar(f*c),v=new W(d,n);if(v.position.set(m.x,i+a*.5+m.y,m.z),t.add(v),h&&a>.35){let g=new W(h,n);g.position.set(m.x,i+.14+m.y,m.z),t.add(g)}}}buildStageDeck(t,e,i){let n=new oe,r=this.createStageMaterial({color:2369586,roughness:.58,metalness:.08}),o=this.createStageMaterial({color:1580068,roughness:.78,metalness:.06}),a=this.createStageMaterial({color:10135226,roughness:.28,metalness:.82}),c=Math.min(.11,e*.35),l=Math.max(.02,e-c),d=this.track(new Mt(t-.06,l,i-.06)),h=new W(d,o);h.position.y=l*.5,n.add(h);let u=this.track(new Mt(t,c,i)),f=new W(u,r);f.position.y=e-c*.5,n.add(f);let m=Math.min(.055,c*.65),v=.024,g=this.track(new Mt(t+v*2,m,v)),p=this.track(new Mt(v,m,i)),y=new W(g,a);y.position.set(0,e-m*.5,-i*.5-v*.5);let T=new W(g,a);T.position.set(0,e-m*.5,i*.5+v*.5);let M=new W(p,a);M.position.set(-t*.5-v*.5,e-m*.5,0);let R=new W(p,a);if(R.position.set(t*.5+v*.5,e-m*.5,0),n.add(y,T,M,R),e>=.32&&t>=2.2){let _=e>=.65?3:2,x=Math.min(1.6,t*.28),b=.3;for(let C=0;C<_;C++){let w=e*((_-C)/(_+1)),L=this.track(new Mt(x,w,b)),N=new W(L,r);N.position.set(0,w*.5,-i*.5-b*(C+.5));let G=this.track(new Mt(x+.01,.022,.022)),I=new W(G,a);I.position.set(0,w-.011,-i*.5-b*(C+1)),n.add(N,I)}}return n}buildDjBooth(t,e,i,n){let r=new oe,o=this.createStageMaterial({color:1975086,roughness:.46,metalness:.18}),a=this.createStageMaterial({color:2896706,roughness:.32,metalness:.32}),c=this.createStageMaterial({color:9082797,roughness:.26,metalness:.78}),l=this.track(new Be({color:6058900})),d=Math.max(.4,e-.06),h=this.track(new Mt(t,d,i)),u=new W(h,o);u.position.y=d*.5,r.add(u);let f=Math.max(4,Math.min(10,Math.round(t*2.5))),m=this.track(new Mt(.04,d*.76,.025));for(let x=0;x<f;x++){let b=f===1?.5:x/(f-1),C=-(t*.42)+b*(t*.84),w=new W(m,a);w.position.set(C,d*.48,-i*.5-.01),r.add(w)}let v=this.track(new Mt(t+.12,.06,i+.1)),g=new W(v,a);g.position.y=d+.03,r.add(g);let p=this.track(new Mt(t*.92,.036,.03)),y=new W(p,c);y.position.set(0,d-.08,-i*.5-.015),r.add(y);let T=this.track(new Mt(t*.88,.014,.015)),M=new W(T,l);M.position.set(0,d-.01,-i*.5-.01),r.add(M);let R=this.track(new Mt(Math.min(1.1,t*.42),.055,Math.min(.45,i*.5))),_=new W(R,o);if(_.position.set(0,d+.085,.02),r.add(_),n){let x=t*.5+.72,b=this.track(new Mt(.52,.62,.56)),C=this.track(new It(.018,.018,.75,8,1)),w=this.track(new Mt(.38,.62,.36)),L=this.track(new Mt(.34,.54,.02)),N=this.createStageMaterial({color:3291463,roughness:.42,metalness:.62});for(let G of[-1,1]){let I=G*x,F=new W(b,o);F.position.set(I,.31,.04);let H=new W(C,c);H.position.set(I,.62+.375,.04);let k=new W(w,o);k.position.set(I,.62+.75+.31,.04);let K=new W(L,N);K.position.set(I,.62+.75+.31,.04-.185),r.add(F,H,k,K)}}return r}buildTable(t,e,i,n,r,o){let a=new oe;if(t){let c=e*.5,l=this.track(new It(c*.94,c*1,i-.04,22,1)),d=new W(l,r);d.position.y=(i-.04)*.5;let h=this.track(new It(c,c*.98,.05,22,1)),u=new W(h,o);u.position.y=i-.025,a.add(d,u)}else{let c=this.track(new Mt(e-.04,i-.04,n-.04)),l=new W(c,r);l.position.y=(i-.04)*.5;let d=this.track(new Mt(e,.05,n)),h=new W(d,o);h.position.y=i-.025,a.add(l,h)}return a}buildCustomProps(t){let e=this.createStageMaterial({color:2238258,roughness:.48,metalness:.18}),i=this.createStageMaterial({color:5002340,roughness:.84,metalness:.02}),n=this.createStageMaterial({color:6055288,roughness:.72,metalness:.04});for(let r of t){let o;if(r.kind==="stage")o=this.buildStageDeck(r.width,r.height,r.depth),o.position.set(r.position[0],r.position[1],r.position[2]);else if(r.kind==="dj_booth")o=this.buildDjBooth(r.width,r.height,r.depth,!1),o.position.set(r.position[0],r.position[1],r.position[2]);else if(r.kind==="table_round"||r.kind==="table_rect")o=this.buildTable(r.kind==="table_round",r.width,r.height,r.depth,i,n),o.position.set(r.position[0],r.position[1],r.position[2]);else{let a=this.track(new Mt(r.width,r.height,r.depth)),c=new W(a,e);c.position.set(r.position[0],r.position[1]+r.height*.5,r.position[2]),o=c}r.rotationY&&(o.rotation.y=r.rotationY),o.name=r.name,this.contentGroup.add(o),this.shadowCasters.push(o)}}buildDefaultBanquetProps(t){let e=t.length*.5,i=!!(t.stageWidth&&t.stageLength),n=.36,r=Math.min(3.4,Math.max(2,t.length*.14)),o=Math.min(9.6,Math.max(4.4,t.width*.48)),a=e-r*.5-.18,c=0;if(!i&&t.length>=10&&t.width>=6){let m=this.buildStageDeck(o,n,r);m.position.set(0,0,a),m.name="DefaultStage",this.contentGroup.add(m),this.shadowCasters.push(m),c=n}let l=this.buildDjBooth(2.9,1.12,.92,!0);l.name="DjBooth",l.position.set(0,c,a-.12),this.contentGroup.add(l),this.shadowCasters.push(l);let d=this.createStageMaterial({color:2501688,roughness:.84,metalness:.02}),h=this.createStageMaterial({color:3357514,roughness:.72,metalness:.04}),u=Math.max(t.danceFloorWidth*.5+1.8,t.width*.36),f=[[-u,-4.5],[-u,1.5],[u,-4.5],[u,1.5]];for(let[m,v]of f){if(Math.abs(m)>t.width*.5-1.2||Math.abs(v)>t.length*.5-2.2)continue;let g=this.buildTable(!0,1.68,.76,1.68,d,h);g.position.set(m,0,v),this.contentGroup.add(g),this.shadowCasters.push(g)}if(t.length>=16){let m=this.buildTable(!1,2,.78,.82,d,h);m.position.set(0,0,-Math.min(7.8,t.length*.35)),this.contentGroup.add(m),this.shadowCasters.push(m)}}buildSetupGuides(t,e,i){let n=Math.ceil(Math.max(t.width,t.length)),r=new cr(n,n,8702998,3162202);r.position.y=.016,this.setupGuidesGroup.add(r);let o=this.track(new Be({color:10741301,side:Ze})),a=this.track(new me(.14,1.6)),c=new W(a,o);c.rotation.x=-Math.PI*.5,c.position.set(0,.022,.8);let l=this.track(new an(.28,.55,3));l.rotateX(Math.PI*.5);let d=new W(l,o);d.position.set(0,.026,1.85),this.setupGuidesGroup.add(c,d);let h=this.track(new Ei({color:3718648,transparent:!0,opacity:.8}));for(let u of e){if(u.orientation==="vertical")continue;let f=u.length*.5,m=u.orientation==="x"?new D(f,0,0):new D(0,0,f);u.rotation&&m.applyQuaternion(new ae(u.rotation[0],u.rotation[1],u.rotation[2],u.rotation[3]));let v=new D(u.position[0],u.position[1]-u.size*.5,u.position[2]),g=[v.clone().sub(m),v.clone().add(m)],p=this.track(new Me().setFromPoints(g));this.setupGuidesGroup.add(new di(p,h))}if(i.length>0){let u=this.track(new sr(.18,.24,18)),f=this.track(new Be({color:16096779,side:Ze}));for(let m of i){let v=new W(u,f);v.rotation.x=-Math.PI*.5,v.position.set(m.position[0],m.position[1]+.022,m.position[2]),this.setupGuidesGroup.add(v)}}}};var nv=1e4,qa=class{constructor(t){A(this,"callbacks");A(this,"socket",null);A(this,"heartbeatTimer",null);A(this,"active",!0);A(this,"wantsStream",!1);A(this,"closedManually",!1);A(this,"activeGeneration",null);A(this,"activePatchRevision",null);A(this,"latestSnapshot",null);A(this,"lastFrameReceivedMs",0);A(this,"currentSource","player");A(this,"lastClockMs",0);this.callbacks=t}getLastFrameAgeMs(){return this.lastFrameReceivedMs===0?-1:Math.max(0,Math.round(performance.now()-this.lastFrameReceivedMs))}getSourceName(){return this.currentSource}getActiveGeneration(){return this.activeGeneration}getLastClockMs(){return this.lastClockMs}isConnected(){return this.socket!==null&&this.socket.readyState===WebSocket.OPEN}open(t){if(this.closeSocketOnly(!0),this.wantsStream=!0,this.closedManually=!1,!this.active)return;let e;try{let n=new URL(t,window.location.origin);if(window.location.origin&&window.location.origin!=="null"&&n.origin!==window.location.origin){this.callbacks.onError("Rejected cross-origin visualiser stream path");return}n.protocol=n.protocol==="https:"?"wss:":"ws:",e=n.toString()}catch{this.callbacks.onError("Invalid visualiser stream path");return}this.callbacks.onStatus("connecting",this.currentSource);let i=new WebSocket(e);i.binaryType="arraybuffer",this.socket=i,i.onopen=()=>{this.socket===i&&(this.callbacks.onStatus("connected",this.currentSource),this.startHeartbeat())},i.onmessage=n=>{this.socket===i&&(n.data instanceof ArrayBuffer?this.handleBinarySnapshot(n.data):typeof n.data=="string"&&this.handleTextMessage(n.data))},i.onerror=()=>{this.socket===i&&this.callbacks.onError("Visualiser stream connection error")},i.onclose=()=>{this.socket===i&&(this.stopHeartbeat(),this.socket=null,this.callbacks.onStatus("disconnected",this.currentSource),!this.closedManually&&this.active&&this.wantsStream&&this.callbacks.onTicketNeeded())}}close(){this.wantsStream=!1,this.closeSocketOnly(!0),this.callbacks.onStatus("disconnected",this.currentSource)}setActive(t){this.active!==t&&(this.active=t,t?this.wantsStream&&!this.socket&&this.callbacks.onTicketNeeded():this.closeSocketOnly(!0))}takeLatestSnapshot(){let t=this.latestSnapshot;return t?(this.latestSnapshot=null,t):null}closeSocketOnly(t){if(this.closedManually=t,this.stopHeartbeat(),this.latestSnapshot=null,this.socket){let e=this.socket;this.socket=null;try{e.close()}catch{}}}startHeartbeat(){this.stopHeartbeat(),this.heartbeatTimer=window.setInterval(()=>{this.active&&this.socket&&this.socket.readyState===WebSocket.OPEN&&this.sendJson({type:"ping"})},nv)}stopHeartbeat(){this.heartbeatTimer!==null&&(window.clearInterval(this.heartbeatTimer),this.heartbeatTimer=null)}handleTextMessage(t){let e;try{e=JSON.parse(t)}catch{this.callbacks.onError("Malformed JSON control frame on stream");return}let i=e.type;if(i==="hello"){typeof e.source=="string"&&(this.currentSource=e.source),this.callbacks.onStatus("connected",this.currentSource);return}if(i==="scene"&&e.version===1&&e.scene){let n=e;this.activeGeneration=n.generation,this.activePatchRevision=n.patchRevision,this.latestSnapshot=null,this.callbacks.onScene(n),this.sendJson({type:"scene.ack",generation:n.generation,patchRevision:n.patchRevision});return}if(i==="status"){let n=e.state,r=typeof e.message=="string"?e.message:void 0;(n==="idle"||n==="live"||n==="patchMismatch"||n==="outputLost")&&this.callbacks.onStatus(n,this.currentSource,r);return}i==="error"&&typeof e.message=="string"&&this.callbacks.onError(e.message)}handleBinarySnapshot(t){if(!this.active)return;let e=id(t);if(!e){this.callbacks.onError("Malformed binary visualiser snapshot");return}this.activeGeneration===null||e.header.generation!==this.activeGeneration||this.activePatchRevision!==null&&e.header.patchRevision!==this.activePatchRevision||(this.latestSnapshot=e,this.lastClockMs=e.header.clockMs,this.lastFrameReceivedMs=performance.now(),this.sendJson({type:"frame.ack",generation:e.header.generation,sequence:e.header.sequence}))}sendJson(t){if(!(!this.socket||this.socket.readyState!==WebSocket.OPEN))try{this.socket.send(JSON.stringify(t))}catch{}}};var ud={type:"change"},Fc={type:"start"},fd={type:"end"},Ya=new yn,dd=new ci,sv=Math.cos(70*Zt.DEG2RAD),Ve=new D,vi=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dc=1e-6,Za=class extends Wn{constructor(t,e=null){super(t,e),this.state=he.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rn.ROTATE,MIDDLE:Rn.DOLLY,RIGHT:Rn.PAN},this.touches={ONE:An.ROTATE,TWO:An.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new ae,this._lastTargetPosition=new D,this._quat=new ae().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ws,this._sphericalDelta=new ws,this._scale=1,this._panOffset=new D,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new D,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ov.bind(this),this._onPointerDown=rv.bind(this),this._onPointerUp=av.bind(this),this._onContextMenu=pv.bind(this),this._onMouseWheel=hv.bind(this),this._onKeyDown=uv.bind(this),this._onTouchStart=dv.bind(this),this._onTouchMove=fv.bind(this),this._onMouseDown=lv.bind(this),this._onMouseMove=cv.bind(this),this._interceptControlDown=mv.bind(this),this._interceptControlUp=gv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=he.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ud),this.update(),this.state=he.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ve.copy(e).sub(this.target),Ve.applyQuaternion(this._quat),this._spherical.setFromVector3(Ve),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=vi:i>Math.PI&&(i-=vi),n<-Math.PI?n+=vi:n>Math.PI&&(n-=vi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ve.setFromSpherical(this._spherical),Ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ve.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ya.origin.copy(this.object.position),Ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ya.direction))<sv?this.object.lookAt(this.target):(dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ya.intersectPlane(dd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dc||this._lastTargetPosition.distanceToSquared(this.target)>Dc?(this.dispatchEvent(ud),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vi/60*this.autoRotateSpeed*t:vi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ve.setFromMatrixColumn(e,0),Ve.multiplyScalar(-t),this._panOffset.add(Ve)}_panUp(t,e){this.screenSpacePanning===!0?Ve.setFromMatrixColumn(e,1):(Ve.setFromMatrixColumn(e,0),Ve.crossVectors(this.object.up,Ve)),Ve.multiplyScalar(t),this._panOffset.add(Ve)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Ve.copy(n).sub(this.target);let r=Ve.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function rv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ov(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function av(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fd),this.state=he.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function lv(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Rn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=he.DOLLY;break;case Rn.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=he.ROTATE}break;case Rn.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Fc)}function cv(s){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function hv(s){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(s.preventDefault(),this.dispatchEvent(Fc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(fd))}function uv(s){this.enabled!==!1&&this._handleKeyDown(s)}function dv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case An.ROTATE:if(this.enableRotate===!1){this.state=he.NONE;break}this._handleTouchStartRotate(s),this.state=he.TOUCH_ROTATE;break;case An.PAN:if(this.enablePan===!1){this.state=he.NONE;break}this._handleTouchStartPan(s),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case An.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=he.TOUCH_DOLLY_PAN;break;case An.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Fc)}function fv(s){switch(this._trackPointer(s),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=he.NONE}}function pv(s){this.enabled!==!1&&s.preventDefault()}function mv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ka=class{constructor(t,e){A(this,"camera");A(this,"controls");A(this,"bounds",{minX:-9,maxX:9,minY:0,maxY:4.5,minZ:-12,maxZ:12});A(this,"transition",null);A(this,"namedCameras",[]);A(this,"userInteractListeners",new Set);A(this,"tmpBox",new Ii);A(this,"tmpCenter",new D);A(this,"tmpSize",new D);A(this,"tmpDir",new D);this.camera=new ze(50,Math.max(.1,e),.12,85),this.camera.position.set(0,3.2,-10.5),this.controls=new Za(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.rotateSpeed=.72,this.controls.panSpeed=.75,this.controls.zoomSpeed=.9,this.controls.minDistance=1.2,this.controls.maxDistance=30,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minPolarAngle=.04,this.controls.target.set(0,1.55,2.2),this.controls.addEventListener("start",()=>{this.transition=null;for(let i of this.userInteractListeners)i()}),this.controls.update()}setRoomBounds(t){this.bounds={...t};let e=Math.hypot(t.maxX-t.minX,t.maxZ-t.minZ);this.controls.maxDistance=Math.max(16,e*1.15),this.applyPreset("home",!1)}resize(t,e){this.camera.aspect=Math.max(.1,t/Math.max(1,e)),this.camera.updateProjectionMatrix()}setNamedCameras(t){this.namedCameras=t}onUserInteract(t){this.userInteractListeners.add(t)}getPose(){return{position:[this.camera.position.x,this.camera.position.y,this.camera.position.z],target:[this.controls.target.x,this.controls.target.y,this.controls.target.z],fovDeg:this.camera.fov}}setPoseImmediate(t,e,i){this.transition=null,this.camera.position.set(t[0],t[1],t[2]),this.controls.target.set(e[0],e[1],e[2]),typeof i=="number"&&Number.isFinite(i)&&i>=15&&i<=100&&Math.abs(this.camera.fov-i)>.05&&(this.camera.fov=i,this.camera.updateProjectionMatrix()),this.clampBounds(),this.controls.update()}applyNamedCamera(t,e=!0){let i=t.toLowerCase(),n=this.namedCameras.find(a=>a.id.toLowerCase()===i||a.name.toLowerCase()===i);if(!n)return!1;let r=new D(...n.position),o=new D(...n.target);return n.fovDeg>=15&&n.fovDeg<=100&&(this.camera.fov=n.fovDeg,this.camera.updateProjectionMatrix()),e?(this.transition={startPos:this.camera.position.clone(),endPos:r,startTarget:this.controls.target.clone(),endTarget:o,elapsed:0,duration:.36},!0):(this.transition=null,this.camera.position.copy(r),this.controls.target.copy(o),this.clampBounds(),this.controls.update(),!0)}applyPreset(t,e=!0,i){let n=this.bounds,r=n.maxX-n.minX,o=n.maxZ-n.minZ,a=n.maxY-n.minY,c=new D,l=new D;switch(t){case"home":{c.set(0,Math.min(a-.85,3.35),-o*.44),l.set(0,1.45,o*.1);break}case"top":{let d=Math.max(r,o);c.set(0,Math.max(14,d*.95),-.05),l.set(0,.2,0);break}case"front":{c.set(0,a*.48,-o*.47),l.set(0,a*.44,o*.2);break}case"side":{c.set(-r*.62,a*.56,0),l.set(0,a*.42,.5);break}case"fit":{if(i&&i.length>0){this.tmpBox.makeEmpty();for(let f of i)this.tmpBox.expandByObject(f);this.tmpBox.getCenter(this.tmpCenter),this.tmpBox.getSize(this.tmpSize);let d=Math.max(2,Math.hypot(this.tmpSize.x,this.tmpSize.y,this.tmpSize.z)*.55),h=Zt.degToRad(this.camera.fov),u=Math.min(this.controls.maxDistance*.85,d/Math.sin(h*.5)*1.15);this.tmpDir.subVectors(this.camera.position,this.controls.target).normalize(),this.tmpDir.lengthSq()<.01&&this.tmpDir.set(0,.35,-.93).normalize(),l.copy(this.tmpCenter),c.copy(this.tmpCenter).addScaledVector(this.tmpDir,u),c.y=Math.max(.8,c.y)}else c.set(-r*.36,a*.78,-o*.42),l.set(0,1.5,1);break}}if(!e){this.transition=null,this.camera.position.copy(c),this.controls.target.copy(l),this.clampBounds(),this.controls.update();return}this.transition={startPos:this.camera.position.clone(),endPos:c,startTarget:this.controls.target.clone(),endTarget:l,elapsed:0,duration:.36}}update(t){if(this.transition){this.transition.elapsed+=t;let e=Math.min(1,this.transition.elapsed/this.transition.duration),i=1-Math.pow(1-e,3);this.camera.position.lerpVectors(this.transition.startPos,this.transition.endPos,i),this.controls.target.lerpVectors(this.transition.startTarget,this.transition.endTarget,i),e>=1&&(this.transition=null)}this.controls.update(),this.clampBounds()}dispose(){this.controls.dispose()}clampBounds(){let t=this.bounds,e=.5;this.controls.target.x=Zt.clamp(this.controls.target.x,t.minX+e,t.maxX-e),this.controls.target.y=Zt.clamp(this.controls.target.y,t.minY+.1,t.maxY-.3),this.controls.target.z=Zt.clamp(this.controls.target.z,t.minZ+e,t.maxZ-e);let i=(t.maxX-t.minX)*.35,n=(t.maxZ-t.minZ)*.35;this.camera.position.x=Zt.clamp(this.camera.position.x,t.minX-i,t.maxX+i),this.camera.position.y=Zt.clamp(this.camera.position.y,t.minY+.3,Math.max(24,t.maxY*5)),this.camera.position.z=Zt.clamp(this.camera.position.z,t.minZ-n,t.maxZ+n)}};var Uc=3.2,Us=50;function Nc(s,t,e,i,n){let r=n*n,o=r*n;return .5*(2*t+(-s+e)*n+(2*s-5*t+4*e-i)*r+(-s+3*t-3*e+i)*o)}function pd(s,t,e,i,n){return[Nc(s[0],t[0],e[0],i[0],n),Nc(s[1],t[1],e[1],i[1],n),Nc(s[2],t[2],e[2],i[2],n)]}function xv(s,t,e){let i=s.length;if(i===0)return null;if(i===1)return{position:[...s[0].position],target:[...s[0].target],fovDeg:s[0].fovDeg??Us,finished:!e};let n=e?i:i-1,r=[],o=0;for(let x=0;x<n;x++){let b=s[x].durationSec,C=typeof b=="number"&&Number.isFinite(b)&&b>.15?b:Uc;r.push(C),o+=C}let a=Math.max(0,t),c=!1;if(e)a=o>0?a%o:0;else if(a>=o){let x=s[i-1];return{position:[...x.position],target:[...x.target],fovDeg:x.fovDeg??Us,finished:!0}}let l=0,d=0;for(let x=0;x<n;x++){if(a<=d+r[x]||x===n-1){l=x;break}d+=r[x]}let h=Zt.clamp((a-d)/Math.max(.001,r[l]),0,1),u=e?h:h*h*(3-2*h),f=x=>e?(x%i+i)%i:Math.max(0,Math.min(i-1,x)),m=s[f(l-1)],v=s[f(l)],g=s[f(l+1)],p=s[f(l+2)],y=pd(m.position,v.position,g.position,p.position,u),T=pd(m.target,v.target,g.target,p.target,u),M=v.fovDeg??Us,R=g.fovDeg??Us,_=M+(R-M)*u;return{position:y,target:T,fovDeg:_,finished:c}}function md(s,t){let e=Math.max(6,s.maxX-s.minX),i=Math.max(6,s.maxZ-s.minZ),n=Math.max(3,s.maxY-s.minY),r=(s.minX+s.maxX)*.5,o=(s.minZ+s.maxZ)*.5+i*.05,a=Math.min(e*.41,7.8),c=Math.min(i*.42,10.2),l=-Math.PI*.5+t*.16,d=r+Math.cos(l)*a,h=o+Math.sin(l)*c,u=Math.min(n-.9,Math.max(1.8,n*.58)),f=Zt.clamp(u+Math.sin(t*.34)*Math.min(.55,n*.12),1.2,n-.65);return{position:[d,f,h],target:[r,Math.min(n*.36,1.55),o+i*.06],fovDeg:50,finished:!1}}var $a=class{constructor(){A(this,"keys",[]);A(this,"playing",!1);A(this,"loop",!0);A(this,"elapsedSec",0)}getKeys(){return this.keys.map(t=>({position:[...t.position],target:[...t.target],fovDeg:t.fovDeg,durationSec:t.durationSec}))}getKeyCount(){return this.keys.length}isPlaying(){return this.playing}addKey(t,e,i=Us,n=Uc){return this.keys.push({position:[Number(t[0].toFixed(3)),Number(t[1].toFixed(3)),Number(t[2].toFixed(3))],target:[Number(e[0].toFixed(3)),Number(e[1].toFixed(3)),Number(e[2].toFixed(3))],fovDeg:i,durationSec:n}),this.keys.length}setKeys(t){this.keys=t.map(e=>({position:[...e.position],target:[...e.target],fovDeg:e.fovDeg??Us,durationSec:e.durationSec??Uc})),this.elapsedSec=0}clearKeys(){this.keys=[],this.playing=!1,this.elapsedSec=0}play(t=!0){return this.keys.length<2?(this.playing=!1,!1):(this.loop=t,this.elapsedSec=0,this.playing=!0,!0)}stop(){this.playing=!1}step(t){if(!this.playing||this.keys.length<2)return null;this.elapsedSec+=Math.max(0,t);let e=xv(this.keys,this.elapsedSec,this.loop);return(!e||e.finished)&&(this.playing=!1),e}};var vv=5,Ja=class{constructor(t,e,i,n){A(this,"canvas");A(this,"camera");A(this,"getPickables");A(this,"onPick");A(this,"raycaster",new Vn);A(this,"ndc",new Pt);A(this,"downX",0);A(this,"downY",0);A(this,"pointerDown",!1);A(this,"enabled",!0);A(this,"onPointerDownBound");A(this,"onPointerUpBound");this.canvas=t,this.camera=e,this.getPickables=i,this.onPick=n,this.onPointerDownBound=r=>{!this.enabled||r.button!==0||(this.pointerDown=!0,this.downX=r.clientX,this.downY=r.clientY)},this.onPointerUpBound=r=>{!this.enabled||!this.pointerDown||r.button!==0||(this.pointerDown=!1,Math.hypot(r.clientX-this.downX,r.clientY-this.downY)>vv)||this.pickAtClientCoords(r.clientX,r.clientY,r.shiftKey||r.ctrlKey||r.metaKey)},this.canvas.addEventListener("pointerdown",this.onPointerDownBound),this.canvas.addEventListener("pointerup",this.onPointerUpBound)}setEnabled(t){this.enabled=t}pickAtClientCoords(t,e,i){let n=this.canvas.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;this.ndc.x=(t-n.left)/n.width*2-1,this.ndc.y=-((e-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let r=this.raycaster.intersectObjects(this.getPickables(),!0);for(let o of r){let a=this.findFixtureKey(o.object);if(a)return this.onPick(a.fixtureId,a.member,i),a}return null}dispose(){this.canvas.removeEventListener("pointerdown",this.onPointerDownBound),this.canvas.removeEventListener("pointerup",this.onPointerUpBound)}findFixtureKey(t){let e=t;for(;e;){let i=e.userData?.fixtureKey;if(i&&typeof i.fixtureId=="string")return i;e=e.parent}return null}};function gd(){let s=new Date,t=e=>String(e).padStart(2,"0");return`${s.getFullYear()}${t(s.getMonth()+1)}${t(s.getDate())}-${t(s.getHours())}${t(s.getMinutes())}${t(s.getSeconds())}`}function xd(s){return`${s}-${Date.now().toString(36)}-${Math.floor(Math.random()*1e5).toString(36)}`}function yv(){return!!window.webkit?.messageHandlers?.sx?.postMessage}function _v(){if(typeof MediaRecorder>"u")return"";let s=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4;codecs=avc1.42E01E","video/mp4"];for(let t of s)try{if(MediaRecorder.isTypeSupported(t))return t}catch{}return""}function bv(s){return s.includes("mp4")?"mp4":s.includes("png")?"png":"webm"}function vd(s,t){if(!yv())try{let e=URL.createObjectURL(s),i=document.createElement("a");i.href=e,i.download=t,i.style.display="none",document.body.appendChild(i),i.click(),window.setTimeout(()=>{document.body.removeChild(i),URL.revokeObjectURL(e)},1e3)}catch{}}function Mv(s){return new Promise((t,e)=>{let i=new FileReader;i.onloadend=()=>{let n=typeof i.result=="string"?i.result:"",r=n.indexOf(",");t(r>=0?n.slice(r+1):n)},i.onerror=()=>e(new Error("Failed to encode recording blob")),i.readAsDataURL(s)})}function Sv(s,t){let e=atob(s),i=new Uint8Array(e.length);for(let n=0;n<e.length;n++)i[n]=e.charCodeAt(n);return new Blob([i],{type:t})}function yd(s,t,e,i,n,r,o=524288){let a=Math.max(1,Math.ceil(r.length/o)),c=[];for(let l=0;l<a;l++)c.push({type:"media.export",exportId:s,kind:t,mimeType:e,filename:i,byteLength:n,chunkIndex:l,chunkCount:a,dataBase64:r.slice(l*o,(l+1)*o)});return c}var ja=class{constructor(t){A(this,"callbacks");A(this,"recorder",null);A(this,"activeStream",null);A(this,"chunks",[]);A(this,"activeMime","video/webm");A(this,"startMs",0);A(this,"statusTimer",null);A(this,"stopResolver",null);A(this,"lastExport",null);this.callbacks=t}isRecording(){return this.recorder!==null&&this.recorder.state==="recording"}getElapsedSec(){return this.isRecording()?Math.max(0,(performance.now()-this.startMs)*.001):0}getLastExport(){return this.lastExport}captureSnapshot(t,e,i=!0){try{e();let n=t.toDataURL("image/png"),r=n.indexOf(",");if(r<0)return this.callbacks.onError("Snapshot capture returned empty PNG data"),null;let o=n.slice(r+1),a=Math.floor(o.length*3/4),c=`sx-viz-${gd()}.png`,l=xd("snap"),d=yd(l,"snapshot","image/png",c,a,o);for(let u of d)this.callbacks.onExportChunk(u);i&&vd(Sv(o,"image/png"),c);let h={exportId:l,kind:"snapshot",mimeType:"image/png",filename:c,byteLength:a,chunkCount:d.length,dataBase64:o};return this.lastExport=h,h}catch(n){return this.callbacks.onError(`Snapshot failed: ${n instanceof Error?n.message:String(n)}`),null}}startRecording(t,e=30){if(this.isRecording())return!0;if(typeof MediaRecorder>"u")return this.callbacks.onError("MediaRecorder is unavailable in this browser"),!1;let i=t.captureStream;if(typeof i!="function")return this.callbacks.onError("Canvas captureStream is unavailable in this browser"),!1;try{let n=Math.max(15,Math.min(30,Math.round(e))),r=i.call(t,n),o=_v(),a={videoBitsPerSecond:6e6};o&&(a.mimeType=o);let c=new MediaRecorder(r,a);return this.activeStream=r,this.recorder=c,this.chunks=[],this.activeMime=c.mimeType||o||"video/webm",this.startMs=performance.now(),c.ondataavailable=l=>{l.data&&l.data.size>0&&this.chunks.push(l.data)},c.onerror=()=>{this.callbacks.onError("Video recorder encountered an encoding error"),this.cleanupStream()},c.onstop=()=>{this.finalizeRecording()},c.start(500),this.callbacks.onStatusChanged(!0,0,this.activeMime),this.stopStatusTimer(),this.statusTimer=window.setInterval(()=>{this.isRecording()&&this.callbacks.onStatusChanged(!0,this.getElapsedSec(),this.activeMime)},250),!0}catch(n){return this.cleanupStream(),this.callbacks.onError(`Failed to start recording: ${n instanceof Error?n.message:String(n)}`),!1}}stopRecording(){return!this.recorder||this.recorder.state==="inactive"?Promise.resolve(null):new Promise(t=>{this.stopResolver=t;try{this.recorder?.stop()}catch{this.cleanupStream(),t(null)}})}dispose(){if(this.stopStatusTimer(),this.recorder&&this.recorder.state!=="inactive")try{this.recorder.stop()}catch{}this.cleanupStream()}async finalizeRecording(){this.stopStatusTimer();let t=this.activeMime||"video/webm",e=new Blob(this.chunks,{type:t});this.chunks=[],this.cleanupStream(),this.callbacks.onStatusChanged(!1,0,t);let i=this.stopResolver;if(this.stopResolver=null,e.size<=0){i?.(null);return}try{let n=await Mv(e),r=bv(t),o=`sx-viz-${gd()}.${r}`,a=xd("vid"),c=yd(a,"video",t,o,e.size,n);for(let d of c)this.callbacks.onExportChunk(d);vd(e,o);let l={exportId:a,kind:"video",mimeType:t,filename:o,byteLength:e.size,chunkCount:c.length,dataBase64:n};this.lastExport=l,i?.(l)}catch(n){this.callbacks.onError(`Recording export failed: ${n instanceof Error?n.message:String(n)}`),i?.(null)}}stopStatusTimer(){this.statusTimer!==null&&(window.clearInterval(this.statusTimer),this.statusTimer=null)}cleanupStream(){if(this.activeStream){for(let t of this.activeStream.getTracks())t.stop();this.activeStream=null}this.recorder=null}};var jn=new Vn,Ie=new D,Dn=new D,Re=new ae,_d={X:new D(1,0,0),Y:new D(0,1,0),Z:new D(0,0,1)},Bc={type:"change"},bd={type:"mouseDown",mode:null},Md={type:"mouseUp",mode:null},Sd={type:"objectChange"},nl=class extends Wn{constructor(t,e=null){super(void 0,e);let i=new Hc(this);this._root=i;let n=new zc;this._gizmo=n,i.add(n);let r=new kc;this._plane=r,i.add(r);let o=this;function a(T,M){let R=M;Object.defineProperty(o,T,{get:function(){return R!==void 0?R:M},set:function(_){R!==_&&(R=_,r[T]=_,n[T]=_,o.dispatchEvent({type:T+"-changed",value:_}),o.dispatchEvent(Bc))}}),o[T]=M,r[T]=M,n[T]=M}a("camera",t),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new D,l=new D,d=new ae,h=new ae,u=new D,f=new ae,m=new D,v=new D,g=new D,p=0,y=new D;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",d),a("worldQuaternionStart",h),a("cameraPosition",u),a("cameraQuaternion",f),a("pointStart",m),a("pointEnd",v),a("rotationAxis",g),a("rotationAngle",p),a("eye",y),this._offset=new D,this._startNorm=new D,this._endNorm=new D,this._cameraScale=new D,this._parentPosition=new D,this._parentQuaternion=new ae,this._parentQuaternionInv=new ae,this._parentScale=new D,this._worldScaleStart=new D,this._worldQuaternionInv=new ae,this._worldScale=new D,this._positionStart=new D,this._quaternionStart=new ae,this._scaleStart=new D,this._getPointer=Ev.bind(this),this._onPointerDown=wv.bind(this),this._onPointerHover=Tv.bind(this),this._onPointerMove=Rv.bind(this),this._onPointerUp=Av.bind(this),e!==null&&this.connect(e)}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&jn.setFromCamera(t,this.camera);let e=Oc(this._gizmo.picker[this.mode],jn);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&jn.setFromCamera(t,this.camera);let e=Oc(this._plane,jn,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,bd.mode=this.mode,this.dispatchEvent(bd)}}pointerMove(t){let e=this.axis,i=this.mode,n=this.object,r=this.space;if(i==="scale"?r="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(r="world"),n===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&jn.setFromCamera(t,this.camera);let o=Oc(this._plane,jn,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),n.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(n.position.applyQuaternion(Re.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(n.position.x=Math.round(n.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(n.position.y=Math.round(n.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(n.position.z=Math.round(n.position.z/this.translationSnap)*this.translationSnap),n.position.applyQuaternion(this._quaternionStart)),r==="world"&&(n.getWorldPosition(Ie),e.search("X")!==-1&&(Ie.x=Math.round(Ie.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(Ie.y=Math.round(Ie.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(Ie.z=Math.round(Ie.z/this.translationSnap)*this.translationSnap),n.position.copy(n.parent.worldToLocal(Ie)))),n.position.x=Math.max(this.minX,Math.min(this.maxX,n.position.x)),n.position.y=Math.max(this.minY,Math.min(this.maxY,n.position.y)),n.position.z=Math.max(this.minZ,Math.min(this.maxZ,n.position.z));else if(i==="scale"){if(e.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),Dn.set(a,a,a)}else Ie.copy(this.pointStart),Dn.copy(this.pointEnd),Ie.applyQuaternion(this._worldQuaternionInv),Dn.applyQuaternion(this._worldQuaternionInv),Dn.divide(Ie),e.search("X")===-1&&(Dn.x=1),e.search("Y")===-1&&(Dn.y=1),e.search("Z")===-1&&(Dn.z=1);n.scale.copy(this._scaleStart).multiply(Dn),this.scaleSnap&&(e.search("X")!==-1&&(n.scale.x=Math.round(n.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(n.scale.y=Math.round(n.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(n.scale.z=Math.round(n.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(Ie.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Ie.copy(this.rotationAxis).cross(this.eye))*a):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(_d[e]),Ie.copy(_d[e]),r==="local"&&Ie.applyQuaternion(this.worldQuaternion),Ie.cross(this.eye),Ie.length()===0?c=!0:this.rotationAngle=this._offset.dot(Ie.normalize())*a),(e==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&e!=="E"&&e!=="XYZE"?(n.quaternion.copy(this._quaternionStart),n.quaternion.multiply(Re.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),n.quaternion.copy(Re.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),n.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Bc),this.dispatchEvent(Sd)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(Md.mode=this.mode,this.dispatchEvent(Md)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Bc),this.dispatchEvent(Sd),this.pointStart.copy(this.pointEnd))}getRaycaster(){return jn}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}setColors(t,e,i,n){let r=this._gizmo.materialLib;r.xAxis.color.set(t),r.yAxis.color.set(e),r.zAxis.color.set(i),r.active.color.set(n),r.xAxisTransparent.color.set(t),r.yAxisTransparent.color.set(e),r.zAxisTransparent.color.set(i),r.activeTransparent.color.set(n),r.xAxis._color&&r.xAxis._color.set(t),r.yAxis._color&&r.yAxis._color.set(e),r.zAxis._color&&r.zAxis._color.set(i),r.active._color&&r.active._color.set(n),r.xAxisTransparent._color&&r.xAxisTransparent._color.set(t),r.yAxisTransparent._color&&r.yAxisTransparent._color.set(e),r.zAxisTransparent._color&&r.zAxisTransparent._color.set(i),r.activeTransparent._color&&r.activeTransparent._color.set(n)}};function Ev(s){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:s.button};{let t=this.domElement.getBoundingClientRect(),e=this.viewport,i,n,r,o;return e!==null?(i=e.x,n=t.height-e.y-e.w,r=e.z,o=e.w):(i=0,n=0,r=t.width,o=t.height),{x:(s.clientX-t.left-i)/r*2-1,y:-(s.clientY-t.top-n)/o*2+1,button:s.button}}}function Tv(s){if(this.enabled)switch(s.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(s));break}}function wv(s){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(s)),this.pointerDown(this._getPointer(s)))}function Rv(s){this.enabled&&this.pointerMove(this._getPointer(s))}function Av(s){this.enabled&&(this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(s)))}function Oc(s,t,e){let i=t.intersectObject(s,!0);for(let n=0;n<i.length;n++)if(i[n].object.visible||e)return i[n];return!1}var Qa=new Mi,ye=new D(0,1,0),Ed=new D(0,0,0),Td=new Yt,tl=new ae,il=new ae,Ki=new D,sl=new Yt,Cr=new D(1,0,0),Qn=new D(0,1,0),Pr=new D(0,0,1),el=new D,Rr=new D,Ar=new D,Hc=class extends be{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){let e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),this.parent&&(sl.copy(this.parent.matrixWorld).invert(),sl.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},zc=class extends be{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let t=new Be({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new Ei({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=t.clone();i.opacity=.15;let n=e.clone();n.opacity=.5;let r=t.clone();r.color.setHex(16711680);let o=t.clone();o.color.setHex(65280);let a=t.clone();a.color.setHex(255);let c=t.clone();c.color.setHex(16711680),c.opacity=.5;let l=t.clone();l.color.setHex(65280),l.opacity=.5;let d=t.clone();d.color.setHex(255),d.opacity=.5;let h=t.clone();h.opacity=.25;let u=t.clone();u.color.setHex(16776960),u.opacity=.25;let f=t.clone();f.color.setHex(16776960);let m=t.clone();m.color.setHex(7895160),this.materialLib={xAxis:r,yAxis:o,zAxis:a,active:f,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:d,activeTransparent:u};let v=new It(0,.04,.1,12);v.translate(0,.05,0);let g=new Mt(.08,.08,.08);g.translate(0,.04,0);let p=new Me;p.setAttribute("position",new ne([0,0,0,1,0,0],3));let y=new It(.0075,.0075,.5,3);y.translate(0,.25,0);function T(F,H){let k=new Hi(F,.0075,3,64,H*Math.PI*2);return k.rotateY(Math.PI/2),k.rotateX(Math.PI/2),k}function M(){let F=new Me;return F.setAttribute("position",new ne([0,0,0,1,1,1],3)),F}let R={X:[[new W(v,r),[.5,0,0],[0,0,-Math.PI/2]],[new W(v,r),[-.5,0,0],[0,0,Math.PI/2]],[new W(y,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new W(v,o),[0,.5,0]],[new W(v,o),[0,-.5,0],[Math.PI,0,0]],[new W(y,o)]],Z:[[new W(v,a),[0,0,.5],[Math.PI/2,0,0]],[new W(v,a),[0,0,-.5],[-Math.PI/2,0,0]],[new W(y,a),null,[Math.PI/2,0,0]]],XYZ:[[new W(new Mn(.1,0),h),[0,0,0]]],XY:[[new W(new Mt(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new W(new Mt(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new Mt(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},_={X:[[new W(new It(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new W(new It(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new W(new It(.2,0,.6,4),i),[0,.3,0]],[new W(new It(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new W(new It(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new W(new It(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new W(new Mn(.2,0),i)]],XY:[[new W(new Mt(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new W(new Mt(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new Mt(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},x={START:[[new W(new Mn(.01,2),n),null,null,null,"helper"]],END:[[new W(new Mn(.01,2),n),null,null,null,"helper"]],DELTA:[[new di(M(),n),null,null,null,"helper"]],X:[[new di(p,n),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new di(p,n),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new di(p,n),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},b={XYZE:[[new W(T(.5,1),m),null,[0,Math.PI/2,0]]],X:[[new W(T(.5,.5),r)]],Y:[[new W(T(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new W(T(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new W(T(.75,1),u),null,[0,Math.PI/2,0]]]},C={AXIS:[[new di(p,n),[-1e3,0,0],null,[1e6,1,1],"helper"]]},w={XYZE:[[new W(new Sn(.25,10,8),i)]],X:[[new W(new Hi(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new W(new Hi(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new W(new Hi(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new W(new Hi(.75,.1,2,24),i)]]},L={X:[[new W(g,r),[.5,0,0],[0,0,-Math.PI/2]],[new W(y,r),[0,0,0],[0,0,-Math.PI/2]],[new W(g,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new W(g,o),[0,.5,0]],[new W(y,o)],[new W(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new W(g,a),[0,0,.5],[Math.PI/2,0,0]],[new W(y,a),[0,0,0],[Math.PI/2,0,0]],[new W(g,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new W(new Mt(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new W(new Mt(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new Mt(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new W(new Mt(.1,.1,.1),h)]]},N={X:[[new W(new It(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new W(new It(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new W(new It(.2,0,.6,4),i),[0,.3,0]],[new W(new It(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new W(new It(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new W(new It(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new W(new Mt(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new W(new Mt(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new Mt(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new W(new Mt(.2,.2,.2),i),[0,0,0]]]},G={X:[[new di(p,n),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new di(p,n),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new di(p,n),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function I(F){let H=new be;for(let k in F)for(let K=F[k].length;K--;){let B=F[k][K][0].clone(),Z=F[k][K][1],$=F[k][K][2],ot=F[k][K][3],bt=F[k][K][4];B.name=k,B.tag=bt,Z&&B.position.set(Z[0],Z[1],Z[2]),$&&B.rotation.set($[0],$[1],$[2]),ot&&B.scale.set(ot[0],ot[1],ot[2]),B.updateMatrix();let V=B.geometry.clone();V.applyMatrix4(B.matrix),B.geometry=V,B.renderOrder=1/0,B.position.set(0,0,0),B.rotation.set(0,0,0),B.scale.set(1,1,1),H.add(B)}return H}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=I(R)),this.add(this.gizmo.rotate=I(b)),this.add(this.gizmo.scale=I(L)),this.add(this.picker.translate=I(_)),this.add(this.picker.rotate=I(w)),this.add(this.picker.scale=I(N)),this.add(this.helper.translate=I(x)),this.add(this.helper.rotate=I(C)),this.add(this.helper.scale=I(G)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:il;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let n=[];n=n.concat(this.picker[this.mode].children),n=n.concat(this.gizmo[this.mode].children),n=n.concat(this.helper[this.mode].children);for(let r=0;r<n.length;r++){let o=n[r];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(Re.setFromEuler(Qa.set(0,0,0)),o.quaternion.copy(i).multiply(Re),Math.abs(ye.copy(Cr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(Re.setFromEuler(Qa.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(Re),Math.abs(ye.copy(Qn).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(Re.setFromEuler(Qa.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(Re),Math.abs(ye.copy(Pr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(Re.setFromEuler(Qa.set(0,Math.PI/2,0)),ye.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(Td.lookAt(Ed,ye,Qn)),o.quaternion.multiply(Re),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),Ie.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Ie.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(Ie),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(ye.copy(Cr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(ye.copy(Qn).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(ye.copy(Pr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(ye.copy(Pr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(ye.copy(Cr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(ye.copy(Qn).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(tl.copy(i),ye.copy(this.eye).applyQuaternion(Re.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(Td.lookAt(this.eye,Ed,Qn)),o.name==="X"&&(Re.setFromAxisAngle(Cr,Math.atan2(-ye.y,ye.z)),Re.multiplyQuaternions(tl,Re),o.quaternion.copy(Re)),o.name==="Y"&&(Re.setFromAxisAngle(Qn,Math.atan2(ye.x,ye.z)),Re.multiplyQuaternions(tl,Re),o.quaternion.copy(Re)),o.name==="Z"&&(Re.setFromAxisAngle(Pr,Math.atan2(ye.y,ye.x)),Re.multiplyQuaternions(tl,Re),o.quaternion.copy(Re))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(t)}},kc=class extends W{constructor(){super(new me(1e5,1e5,2,2),new Be({visible:!1,wireframe:!0,side:Ze,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),el.copy(Cr).applyQuaternion(e==="local"?this.worldQuaternion:il),Rr.copy(Qn).applyQuaternion(e==="local"?this.worldQuaternion:il),Ar.copy(Pr).applyQuaternion(e==="local"?this.worldQuaternion:il),ye.copy(Rr),this.mode){case"translate":case"scale":switch(this.axis){case"X":ye.copy(this.eye).cross(el),Ki.copy(el).cross(ye);break;case"Y":ye.copy(this.eye).cross(Rr),Ki.copy(Rr).cross(ye);break;case"Z":ye.copy(this.eye).cross(Ar),Ki.copy(Ar).cross(ye);break;case"XY":Ki.copy(Ar);break;case"YZ":Ki.copy(el);break;case"XZ":ye.copy(Ar),Ki.copy(Rr);break;case"XYZ":case"E":Ki.set(0,0,0);break}break;default:Ki.set(0,0,0)}Ki.length()===0?this.quaternion.copy(this.cameraQuaternion):(sl.lookAt(Ie.set(0,0,0),Ki,ye),this.quaternion.setFromRotationMatrix(sl)),super.updateMatrixWorld(t)}};function Cv(s,t,e,i=.65){let n=i,r=null;for(let h of t){if(h.orientation==="vertical"){let m=h.position[1]+h.length*.5+.02,v=Math.hypot(s[0]-h.position[0],s[1]-m,s[2]-h.position[2]);v<n&&(n=v,r={position:[h.position[0],m,h.position[2]],mount:"upright",parentId:h.id,distanceAlongM:0,snapped:!0});continue}let u=h.position[1]-h.size*.5,f=h.length*.5;if(h.orientation==="x"){let m=Math.max(h.position[0]-f,Math.min(h.position[0]+f,s[0])),v=Math.hypot(s[0]-m,s[1]-u,s[2]-h.position[2]);v<n&&(n=v,r={position:[m,u,h.position[2]],mount:"hung",parentId:h.id,distanceAlongM:m-(h.position[0]-f),snapped:!0})}else{let m=Math.max(h.position[2]-f,Math.min(h.position[2]+f,s[2])),v=Math.hypot(s[0]-h.position[0],s[1]-u,s[2]-m);v<n&&(n=v,r={position:[h.position[0],u,m],mount:"hung",parentId:h.id,distanceAlongM:m-(h.position[2]-f),snapped:!0})}}if(r)return r;let o=e.width*.5-.15,a=e.length*.5-.15,c=Math.max(-o,Math.min(o,s[0])),l=Math.max(-a,Math.min(a,s[2])),d=Math.max(.01,Math.min(e.height-.1,s[1]));return d<=.35?{position:[c,.01,l],mount:"floor",parentId:null,distanceAlongM:null,snapped:!0}:{position:[c,d,l],mount:"hung",parentId:null,distanceAlongM:null,snapped:!1}}var rl=class{constructor(t,e,i){A(this,"group",new oe);A(this,"transformControls");A(this,"transformHelper");A(this,"ghostGroup",new oe);A(this,"ghostMat");A(this,"ghostBodyGeo");A(this,"ghostArrowGeo");A(this,"callbacks");A(this,"mode","live");A(this,"tool","select");A(this,"attachedFixture",null);A(this,"trusses",[]);A(this,"room",{width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5});A(this,"lastDragEmitMs",0);this.callbacks=i,this.group.name="SetupTools",this.transformControls=new nl(t,e),this.transformControls.setSize(.75),this.transformControls.enabled=!1,this.transformHelper=this.transformControls.getHelper(),this.transformHelper.visible=!1,this.group.add(this.transformHelper),this.ghostMat=new Be({color:3718648,transparent:!0,opacity:.45,wireframe:!1,depthWrite:!1}),this.ghostBodyGeo=new It(.11,.13,.34,10,1),this.ghostArrowGeo=new an(.07,.22,3),this.ghostArrowGeo.rotateX(Math.PI*.5),this.group.add(this.ghostGroup),this.transformControls.addEventListener("dragging-changed",n=>{let r=!!n.value;if(this.callbacks.onDraggingChanged(r),!r&&this.attachedFixture){let o=this.buildPayload(this.attachedFixture,!0);this.callbacks.onCommit(o)}}),this.transformControls.addEventListener("objectChange",()=>{if(!this.attachedFixture)return;let n=performance.now();if(n-this.lastDragEmitMs<66)return;this.lastDragEmitMs=n;let r=this.buildPayload(this.attachedFixture,!0);this.callbacks.onDrag(r)})}setVenueContext(t,e){this.room={...t},this.trusses=e}setMode(t){this.mode=t,this.syncGizmoState()}setTool(t){this.tool=t,t==="move"?this.transformControls.setMode("translate"):t==="rotate"&&this.transformControls.setMode("rotate"),this.syncGizmoState()}attachFixture(t){this.attachedFixture=t&&!t.spec.locked?t:null,this.syncGizmoState()}setPreviewGhosts(t){this.ghostGroup.clear();for(let e of t){let i=new oe;i.position.set(e.position[0],e.position[1],e.position[2]),i.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let n=new W(this.ghostBodyGeo,this.ghostMat);n.position.y=e.mount==="hung"?-.18:.18;let r=new W(this.ghostArrowGeo,this.ghostMat);r.position.set(0,e.mount==="hung"?-.12:.12,.28),i.add(n,r),this.ghostGroup.add(i)}}dispose(){this.transformControls.detach(),this.transformControls.dispose(),this.ghostGroup.clear(),this.ghostMat.dispose(),this.ghostBodyGeo.dispose(),this.ghostArrowGeo.dispose()}syncGizmoState(){this.mode==="setup"&&(this.tool==="move"||this.tool==="rotate")&&this.attachedFixture!==null&&this.attachedFixture?(this.transformControls.attach(this.attachedFixture.root),this.transformHelper.visible=!0,this.transformControls.enabled=!0):(this.transformControls.detach(),this.transformHelper.visible=!1,this.transformControls.enabled=!1)}buildPayload(t,e){let i=t.root.position,n=[i.x,i.y,i.z],r=t.spec.mount,o=t.spec.parentId??null,a=t.spec.distanceAlongM??null;if(e&&this.tool==="move"){let l=Cv(n,this.trusses,this.room);n=l.position,r=l.mount,o=l.parentId,a=l.distanceAlongM,t.root.position.set(n[0],n[1],n[2])}let c=t.root.quaternion;return t.poseDirty=!0,{fixtureId:t.spec.fixtureId,member:t.spec.member,position:n,rotation:[c.x,c.y,c.z,c.w],mount:r,parentId:o,distanceAlongM:a}}};var Pv={lite:20,balanced:30,ultra:30},Gc={lite:1.25,balanced:1.5,ultra:2};function Iv(){let s=new URLSearchParams(window.location.search),t=s.get("host"),e="standalone";(t==="webview"||t==="iframe"||t==="window")&&(e=t);let i=s.get("tier"),n=i==="lite"||i==="balanced"||i==="ultra"||i==="auto"?i:"auto",r=s.get("mock")==="1"||e==="standalone",o=s.get("standalone")==="1"||e==="standalone"&&s.get("standalone")!=="0",a=s.get("hazeBar")!=="0",c=s.get("fpsCap"),l=c!==null?Number(c):NaN,d=Number.isFinite(l)&&l>=0?l:null;return{mock:r,requestedTier:n,host:e,standaloneHud:o,showHazeBar:a,initialFpsCap:d}}function Lv(s){let t=String(s.getParameter(s.RENDERER)??"WebGL2"),e=s.getExtension("WEBGL_debug_renderer_info");if(e){let c=s.getParameter(e.UNMASKED_RENDERER_WEBGL);typeof c=="string"&&c.trim().length>0&&(t=c.trim())}let i=Number(s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS)??16),n=Number(s.getParameter(s.MAX_TEXTURE_SIZE)??4096),r=!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")),o=s.getExtension("EXT_texture_filter_anisotropic"),a=o?Number(s.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)??1):1;return{webgl2:!0,renderer:t,maxTextureUnits:i,maxTextureSize:n,maxAnisotropy:a,halfFloatRenderTarget:r}}function wd(s){let t=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches:!1;return cd(s,{userAgent:navigator.userAgent||"",viewportWidth:window.innerWidth||0,viewportHeight:window.innerHeight||0,screenWidth:window.screen?.width,screenHeight:window.screen?.height,coarsePointer:t})}function Rd(s,t){if(s.length===0)return 0;let e=Math.min(s.length-1,Math.max(0,Math.floor((s.length-1)*t)));return s[e]}var Vc=class{constructor(){A(this,"bridge",new Pa);A(this,"canvas3d");A(this,"canvas2d");A(this,"labelsEl");A(this,"fallback2d");A(this,"hazeBarEl");A(this,"mediaBarEl");A(this,"pathPopoverEl");A(this,"recPillEl");A(this,"hudEl");A(this,"stream");A(this,"flythrough",new $a);A(this,"recorder");A(this,"renderer",null);A(this,"scene",null);A(this,"envMap",null);A(this,"venue",null);A(this,"rig",null);A(this,"lightSystem",null);A(this,"beams",null);A(this,"floorReflector",null);A(this,"post",null);A(this,"cameraRig",null);A(this,"picker",null);A(this,"setupTools",null);A(this,"currentSceneSpec");A(this,"mockAnimator",null);A(this,"liveStates",new Map);A(this,"useMockAnimation",!1);A(this,"caps",{webgl2:!1,renderer:"none",maxTextureUnits:0,maxTextureSize:0,maxAnisotropy:1,halfFloatRenderTarget:!1});A(this,"tier","balanced");A(this,"fpsCapOverride",null);A(this,"haze",$n.medium);A(this,"hazePreset","medium");A(this,"ambient",.5);A(this,"exposure",1.12);A(this,"labelMode","off");A(this,"lineMode",!1);A(this,"mode","live");A(this,"tool","select");A(this,"selectedIds",[]);A(this,"active",!0);A(this,"contextLost",!1);A(this,"pendingResize",!1);A(this,"rafId",null);A(this,"lastTickMs",0);A(this,"lastRenderMs",0);A(this,"elapsedSec",0);A(this,"perfWindowStartMs",0);A(this,"perfFrameCount",0);A(this,"perfFrameTimes",[]);A(this,"lastDrawCalls",0);A(this,"lastPerf",null);A(this,"lastPickedLabel","none");A(this,"hostMode");A(this,"showStandaloneHud");A(this,"showHazeBar");A(this,"hudMetaEl",null);A(this,"hudHazeInput",null);A(this,"sceneFog",null);A(this,"presentationMode",!1);A(this,"presentationElapsedSec",0);A(this,"pathPopoverOpen",!1);A(this,"toastTimer",null);let t=Iv();this.hostMode=t.host,this.showStandaloneHud=t.standaloneHud,this.showHazeBar=t.showHazeBar,this.fpsCapOverride=t.initialFpsCap,this.useMockAnimation=t.mock,this.canvas3d=document.getElementById("viz-canvas-3d"),this.canvas2d=document.getElementById("viz-canvas-2d"),this.labelsEl=document.getElementById("viz-labels"),this.hazeBarEl=document.getElementById("viz-haze-bar"),this.mediaBarEl=document.getElementById("viz-media-bar"),this.pathPopoverEl=document.getElementById("viz-path-popover"),this.recPillEl=document.getElementById("viz-rec-pill"),this.hudEl=document.getElementById("viz-standalone-hud"),this.recorder=new ja({onExportChunk:e=>{this.bridge.send(e)},onStatusChanged:(e,i,n)=>{this.bridge.send({type:"media.status",recording:e,elapsedSec:Number(i.toFixed(2)),mimeType:n}),this.updateRecordingUi(e,i)},onError:e=>{this.bridge.sendError(e),this.showTransientToast(e)}}),this.fallback2d=new ka(this.canvas2d,document.getElementById("viz-fallback-banner"),document.getElementById("viz-fallback-text")),this.fallback2d.setOnPick((e,i,n)=>{this.handleFixturePicked(e,i,n)}),this.stream=new qa({onStatus:(e,i,n)=>{this.bridge.send({type:"stream.status",state:e,source:i,message:n,lastFrameAgeMs:this.stream.getLastFrameAgeMs()})},onScene:e=>{this.useMockAnimation=!1;let i=Cc(e);this.loadScene(i,!0)},onTicketNeeded:()=>{this.bridge.send({type:"stream.ticketNeeded"})},onError:e=>{this.bridge.sendError(e)}}),this.bridge.onMessage(e=>this.handleInbound(e)),this.currentSceneSpec=ld(),this.fallback2d.setScene(this.currentSceneSpec),this.useMockAnimation&&(this.mockAnimator=new za(this.currentSceneSpec.fixtures));try{this.initWebGL(t.requestedTier,this.currentSceneSpec)}catch(e){this.fallbackTo2DOnFailure(`3D initialization failed: ${e instanceof Error?e.message:String(e)}`)}window.addEventListener("resize",()=>this.onWindowResize()),window.sxViz={...window.sxViz,getLastPerf:()=>this.lastPerf,getStats:()=>({tier:this.tier,active:this.active,mode:this.mode,tool:this.tool,haze:this.haze,hazePreset:this.hazePreset,contextLost:this.contextLost,rafRunning:this.rafId!==null,fpsCap:this.getEffectiveFpsCap(),capabilities:this.caps,lastPerf:this.lastPerf,fixtureCount:this.currentSceneSpec.fixtures.length,shaftInstances:this.beams?.getLastShaftInstanceCount()??0,streamConnected:this.stream.isConnected(),phase:this.mockAnimator?.getCurrentPhaseName()??"live",recording:this.recorder.isRecording(),presentationMode:this.presentationMode,flythroughPlaying:this.flythrough.isPlaying(),flythroughKeys:this.flythrough.getKeyCount()}),forceContextLoss:()=>this.triggerTestContextLoss(),setMockPhase:e=>{this.mockAnimator?.setPinnedPhase(e),this.updateHudActiveButtons()},setPreviewStates:(e,i=!0)=>{this.useMockAnimation=!1,this.liveStates.clear();for(let[n,r]of Object.entries(e))this.liveStates.set(n,{...Fs(),...r});i&&this.rig&&this.rig.update(0,this.liveStates,!0)},setCameraPose:(e,i)=>{this.cameraRig&&(this.flythrough.stop(),this.cameraRig.setPoseImmediate(e,i))},getCameraPose:()=>this.cameraRig?.getPose()??null,captureSnapshot:(e=!0)=>this.captureSnapshotNow(e),startRecording:e=>this.startVideoRecording(e),stopRecording:()=>this.stopVideoRecording(),getLastMediaExport:()=>this.recorder.getLastExport(),setPresentationMode:e=>this.setPresentationMode(e)},this.buildHazeBar(),this.buildMediaBar(),this.showStandaloneHud&&this.buildStandaloneHud(),window.addEventListener("keydown",e=>{e.key==="Escape"&&this.presentationMode&&this.setPresentationMode(!1)}),this.canvas3d.addEventListener("dblclick",()=>{this.presentationMode&&this.setPresentationMode(!1)}),document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&this.presentationMode&&this.updateChromeVisibility()}),this.bridge.send({type:"ready",webgl2:this.caps.webgl2&&!this.contextLost,renderer:this.caps.renderer,maxTextureUnits:this.caps.maxTextureUnits,tier:this.tier}),this.startLoop()}initWebGL(t,e){let i=this.canvas3d.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!i){this.fallbackTo2DOnFailure("WebGL2 is not available on this device");return}this.caps=Lv(i),this.tier=t==="auto"?wd(this.caps):t,this.renderer=new wa({canvas:this.canvas3d,context:i,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Le,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.renderer.setClearColor(1053984,1),this.canvas3d.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.handleContextLost("WebGL GPU context was lost")},!1),this.canvas3d.addEventListener("webglcontextrestored",()=>{this.handleContextRestored()},!1),this.scene=new Oi,this.scene.background=new Ut(856346),this.sceneFog=new js(1054244,.0055),this.scene.fog=this.sceneFog,this.updateAtmosphericFog(),this.envMap=Lc(this.renderer),this.scene.environment=this.envMap,this.scene.environmentIntensity=.36+this.ambient*.38,this.venue=new Xa(e),this.venue.setAmbient(this.ambient),this.scene.add(this.venue.group),this.rig=new Va(this.labelsEl),this.rig.loadFixtures(e.fixtures),this.rig.setLabelMode(this.labelMode),this.scene.add(this.rig.group),this.lightSystem=new Ba(this.caps.maxAnisotropy),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.beams=new Oa(this.lightSystem),this.beams.setRoomBounds(this.venue.getRoomBounds()),this.beams.setHaze(this.haze),this.beams.setLineMode(this.lineMode),this.scene.add(this.beams.group),this.floorReflector=new Ia(this.caps.halfFloatRenderTarget),this.floorReflector.setRoom(e.room),this.scene.add(this.floorReflector.mesh),this.post=new Da(this.caps.halfFloatRenderTarget);let n=this.canvas3d.getBoundingClientRect(),r=Math.max(1,n.width||window.innerWidth),o=Math.max(1,n.height||window.innerHeight);if(this.cameraRig=new Ka(this.canvas3d,r/o),this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig.onUserInteract(()=>{this.flythrough.isPlaying()&&(this.flythrough.stop(),this.emitFlythroughState(),this.updatePathPopoverUi())}),this.picker=new Ja(this.canvas3d,this.cameraRig.camera,()=>this.rig?.getPickableObjects()??[],(a,c,l)=>{this.handleFixturePicked(a,c,l)}),this.setupTools=new rl(this.cameraRig.camera,this.canvas3d,{onDraggingChanged:a=>{this.cameraRig&&(this.cameraRig.controls.enabled=!a),this.picker?.setEnabled(!a&&this.active&&!this.contextLost)},onDrag:a=>{this.bridge.send({type:"gizmo.drag",...a})},onCommit:a=>{this.bridge.send({type:"gizmo.commit",...a})}}),this.setupTools.setVenueContext(e.room,e.trusses),this.scene.add(this.setupTools.group),this.applyTier(this.tier),this.handleResize(),this.mockAnimator){let a=this.mockAnimator.update(0);this.rig.update(0,a,!0)}}loadScene(t,e=!1){this.currentSceneSpec=t,this.liveStates.clear(),this.fallback2d.setScene(t),this.fallback2d.setSelection(this.selectedIds),this.venue&&this.lightSystem&&(this.venue.rebuild(t),this.venue.setAmbient(this.ambient),this.venue.setSetupMode(this.mode==="setup"),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.lightSystem.shadowAtlas.invalidateAll()),this.rig&&(this.rig.loadFixtures(t.fixtures),this.rig.setSetupMode(this.mode==="setup"),this.rig.setSelection(this.selectedIds),this.rig.setLabelMode(this.labelMode),e&&this.rig.update(0,this.liveStates,!0)),this.beams&&this.venue&&this.beams.setRoomBounds(this.venue.getRoomBounds()),this.floorReflector&&this.floorReflector.setRoom(t.room),this.cameraRig&&this.venue&&(this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig.setNamedCameras(t.cameras??[])),this.setupTools&&(this.setupTools.setVenueContext(t.room,t.trusses),this.syncSetupAttachment())}fallbackTo2DOnFailure(t){this.tier="lite",this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.updateChromeVisibility(),this.fallback2d.show(t),this.bridge.sendError(t)}applyTier(t){if(this.tier=t,!this.renderer||!this.lightSystem||!this.beams||!this.post)return;let e=Math.min(window.devicePixelRatio||1,Gc[t]);this.renderer.setPixelRatio(e);let i=this.canvas3d.getBoundingClientRect(),n=Math.max(1,i.width||window.innerWidth),r=Math.max(1,i.height||window.innerHeight);this.renderer.setSize(n,r,!1);let o=Math.max(2,Math.floor(n*e)),a=Math.max(2,Math.floor(r*e));this.lightSystem.setTier(t),this.beams.setTier(t),this.floorReflector?.setTier(t),this.post.setTier(t,o,a),this.post.setExposure(this.exposure),this.updateHudActiveButtons()}getEffectiveFpsCap(){return this.fpsCapOverride!==null?this.fpsCapOverride:Pv[this.tier]}onWindowResize(){if(!this.active){this.pendingResize=!0;return}this.handleResize()}handleResize(){if(this.pendingResize=!1,this.fallback2d.isActive()&&this.fallback2d.resize(),!this.renderer||!this.cameraRig||!this.post)return;let t=this.canvas3d.getBoundingClientRect(),e=Math.max(1,t.width||window.innerWidth),i=Math.max(1,t.height||window.innerHeight),n=Math.min(window.devicePixelRatio||1,Gc[this.tier]);this.renderer.setPixelRatio(n),this.renderer.setSize(e,i,!1),this.cameraRig.resize(e,i),this.post.resize(Math.floor(e*n),Math.floor(i*n))}handleInbound(t){switch(t.type){case"active.set":{if(t.active===this.active)return;this.active=t.active,this.stream.setActive(this.active),this.picker?.setEnabled(this.active&&!this.contextLost),this.active?(this.pendingResize&&this.handleResize(),this.startLoop()):this.stopLoop(),this.updateHudActiveButtons();break}case"view.options":{if(t.tier!==void 0){let e=t.tier==="auto"?wd(this.caps):t.tier;this.applyTier(e)}t.fpsCap!==void 0&&(this.fpsCapOverride=t.fpsCap),t.hazePreset!==void 0?this.setHazeDensity($n[t.hazePreset],t.hazePreset,!1):t.haze!==void 0&&this.setHazeDensity(t.haze,void 0,!1),t.ambient!==void 0&&(this.ambient=t.ambient,this.venue?.setAmbient(this.ambient),this.scene&&(this.scene.environmentIntensity=.36+this.ambient*.38)),t.exposure!==void 0&&(this.exposure=t.exposure,this.post?.setExposure(this.exposure)),t.labelMode!==void 0?(this.labelMode=t.labelMode,this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off")):t.labels!==void 0&&(this.labelMode=t.labels?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(t.labels)),t.lineMode!==void 0&&(this.lineMode=t.lineMode,this.beams?.setLineMode(this.lineMode)),this.updateHudActiveButtons();break}case"camera.preset":{this.applyCameraPreset(t.name);break}case"select.set":{this.selectedIds=t.ids,this.rig?.setSelection(t.ids),this.fallback2d.setSelection(t.ids),this.syncSetupAttachment();break}case"mode.set":{this.mode=t.mode;let e=this.mode==="setup";this.venue?.setSetupMode(e),this.rig?.setSetupMode(e),this.setupTools?.setMode(this.mode),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"tool.set":{this.tool=t.tool,this.setupTools?.setTool(this.tool),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"scene.load":{this.useMockAnimation=!1,t.envelope?this.loadScene(Cc(t.envelope),!0):t.scene&&this.loadScene(t.scene,!0);break}case"scene.patch":{t.room&&(this.currentSceneSpec={...this.currentSceneSpec,room:{...this.currentSceneSpec.room,...t.room}},this.loadScene(this.currentSceneSpec,!1)),t.fixtures&&t.fixtures.length>0&&(this.rig?.applyPosePatches(t.fixtures),this.fallback2d.setScene(this.currentSceneSpec),this.lightSystem?.shadowAtlas.invalidateAll());break}case"preview.ghost":{this.setupTools?.setPreviewGhosts(t.items);break}case"stream.open":{this.useMockAnimation=!1,this.stream.open(t.streamPath);break}case"stream.close":{this.stream.close();break}case"media.snapshot":{this.captureSnapshotNow(!0);break}case"media.record":{t.action==="start"?this.startVideoRecording(t.fps):this.stopVideoRecording();break}case"camera.path":{this.handleCameraPathCommand(t.action,t.keys,t.loop);break}case"view.presentation":{this.setPresentationMode(t.enabled);break}}}syncSetupAttachment(){if(!(!this.setupTools||!this.rig))if(this.mode==="setup"&&this.selectedIds.length===1){let t=this.rig.byKey.get(ai(this.selectedIds[0]))??null;this.setupTools.attachFixture(t)}else this.setupTools.attachFixture(null)}applyCameraPreset(t){if(this.cameraRig){if(t==="home"||t==="top"||t==="front"||t==="side"||t==="fit"){let e;if(t==="fit"&&this.rig)if(this.selectedIds.length>0){e=[];for(let i of this.selectedIds){let n=this.rig.byKey.get(ai(i));n&&e.push(n.root)}}else e=this.rig.getPickableObjects();this.cameraRig.applyPreset(t,!0,e);return}this.cameraRig.applyNamedCamera(t,!0)}}handleFixturePicked(t,e,i){if(this.bridge.send({type:"pick.fixture",fixtureId:t,member:e,additive:i}),this.lastPickedLabel=`${t}#${e}`,this.hostMode==="standalone"){let n=`${t}:${e}`;if(i){let r=this.selectedIds.some(o=>ai(o)===n);this.selectedIds=r?this.selectedIds.filter(o=>ai(o)!==n):[...this.selectedIds,{fixtureId:t,member:e}]}else this.selectedIds=[{fixtureId:t,member:e}];this.rig?.setSelection(this.selectedIds),this.fallback2d.setSelection(this.selectedIds),this.syncSetupAttachment()}}handleContextLost(t){this.contextLost||(this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.updateChromeVisibility(),this.fallback2d.show(t),this.bridge.send({type:"contextLost"}))}handleContextRestored(){if(this.contextLost){if(this.contextLost=!1,this.picker?.setEnabled(this.active),this.fallback2d.hide(),this.canvas3d.style.display="block",this.updateChromeVisibility(),this.lightSystem?.shadowAtlas.invalidateAll(),this.renderer&&this.scene&&(this.envMap?.dispose(),this.envMap=Lc(this.renderer),this.scene.environment=this.envMap,this.scene.environmentIntensity=.36+this.ambient*.38),this.floorReflector?.forceRebuild(),this.renderer&&this.post){let t=Math.min(window.devicePixelRatio||1,Gc[this.tier]),e=this.canvas3d.getBoundingClientRect(),i=Math.max(1,e.width||window.innerWidth),n=Math.max(1,e.height||window.innerHeight);this.post.forceRebuild(Math.floor(i*t),Math.floor(n*t))}this.applyTier(this.tier)}}triggerTestContextLoss(){if(!this.renderer){this.handleContextLost("Simulated GPU context loss");return}let e=this.renderer.getContext().getExtension("WEBGL_lose_context");e?e.loseContext():this.handleContextLost("Simulated GPU context loss")}startLoop(){if(!this.active||this.rafId!==null)return;let t=performance.now();this.lastTickMs=t,this.lastRenderMs=0,this.perfWindowStartMs=t,this.perfFrameCount=0,this.perfFrameTimes.length=0;let e=i=>{if(!this.active){this.rafId=null;return}this.rafId=window.requestAnimationFrame(e);let n=this.getEffectiveFpsCap();if(n>0&&this.lastRenderMs>0){let l=1e3/n;if(i-this.lastRenderMs<l-1.5)return}let r=Math.min(.1,Math.max(.001,(i-this.lastTickMs)*.001));this.lastTickMs=i,this.lastRenderMs=i,this.elapsedSec+=r;let o=performance.now();try{this.renderFrame(r)}catch(l){this.fallbackTo2DOnFailure(`3D render error: ${l instanceof Error?l.message:String(l)}`)}let a=performance.now()-o;this.perfFrameCount++,this.perfFrameTimes.push(a);let c=i-this.perfWindowStartMs;c>=1e3&&this.emitPerf(c,i)};this.rafId=window.requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null)}pullDynamicStates(){let t=this.stream.takeLatestSnapshot();if(t){let e=this.currentSceneSpec.fixtures,i=this.currentSceneSpec.modelsById;for(let n of t.records){let r=e[n.slotIndex];if(!r)continue;let o=r.modelId?i?.get(r.modelId):void 0,a=nd(n,o,t.header.clockMs);this.liveStates.set(ai(r),a)}return this.liveStates}return this.useMockAnimation&&this.mockAnimator?this.mockAnimator.update(this.elapsedSec):this.liveStates}renderFrame(t){let e=this.pullDynamicStates();if(this.contextLost||!this.renderer||!this.scene){this.fallback2d.render(e),this.lastDrawCalls=0;return}if(this.rig&&this.rig.update(t,e,!1),this.cameraRig){if(this.flythrough.isPlaying()){let n=this.flythrough.step(t);n&&this.cameraRig.setPoseImmediate(n.position,n.target,n.fovDeg),this.flythrough.isPlaying()||(this.emitFlythroughState(),this.updatePathPopoverUi())}else if(this.presentationMode&&this.venue){this.presentationElapsedSec+=Math.max(0,t);let i=md(this.venue.getRoomBounds(),this.presentationElapsedSec);this.cameraRig.setPoseImmediate(i.position,i.target,i.fovDeg)}else this.cameraRig.update(t);if(this.venue){let i=this.venue.getRoomBounds();this.venue.setCeilingRiggingVisible(this.cameraRig.camera.position.y<i.maxY-.05)}}if(this.renderer.info.reset(),this.lightSystem&&this.rig&&this.venue&&this.beams){let i=[this.beams.group,this.rig.group];this.floorReflector&&i.push(this.floorReflector.mesh),this.setupTools&&i.push(this.setupTools.group),this.lightSystem.update(this.renderer,this.scene,this.rig.getVisibleFixtures(),this.venue.sceneVersion,i,this.lineMode),this.beams.update(this.lightSystem.activeSlots,this.elapsedSec)}if(this.floorReflector?.isEnabled()&&this.cameraRig&&this.venue&&this.beams){let i=[this.venue.getSetupGuidesGroup()];this.setupTools&&i.push(this.setupTools.group),this.rig?.setOverlaysVisibleForReflection(!1),this.beams.setReflectionPass(!0),this.floorReflector.render(this.renderer,this.scene,this.cameraRig.camera,i),this.beams.setReflectionPass(!1),this.rig?.setOverlaysVisibleForReflection(!0)}if(this.post&&this.cameraRig&&this.beams&&this.post.render(this.renderer,this.scene,this.cameraRig.camera,this.beams),this.lastDrawCalls=this.renderer.info.render.calls,this.rig&&this.cameraRig){let i=this.canvas3d.getBoundingClientRect();this.rig.updateLabels(this.cameraRig.camera,i.width,i.height)}}emitPerf(t,e){let i=Number((this.perfFrameCount*1e3/t).toFixed(1)),n=this.perfFrameTimes.slice().sort((c,l)=>c-l),r=Number(Rd(n,.5).toFixed(2)),o=Number(Rd(n,.95).toFixed(2)),a={type:"perf",fps:i,frameMsP50:r,frameMsP95:o,tier:this.tier,drawCalls:this.lastDrawCalls};if(this.lastPerf=a,this.bridge.send(a),this.hudMetaEl){let c=this.useMockAnimation?this.mockAnimator?.getCurrentPhaseName()??"Mock":this.stream.getSourceName(),l=this.getEffectiveFpsCap();this.hudMetaEl.textContent=`FPS: ${a.fps} (cap ${l===0?"off":l}) | p50: ${a.frameMsP50} ms | p95: ${a.frameMsP95} ms
Tier: ${a.tier} | Draws: ${a.drawCalls} | Mode: ${this.mode}
Look: ${c} | Pick: ${this.lastPickedLabel}`}this.perfWindowStartMs=e,this.perfFrameCount=0,this.perfFrameTimes.length=0}buildStandaloneHud(){let t=this.hudEl;if(!t)return;t.style.display="flex",t.innerHTML="";let e=document.createElement("div");e.className="hud-title",e.textContent="SX 3D Visualiser (Standalone Test)",t.appendChild(e),this.hudMetaEl=document.createElement("div"),this.hudMetaEl.className="hud-meta",this.hudMetaEl.style.whiteSpace="pre-line",this.hudMetaEl.textContent="Starting...",t.appendChild(this.hudMetaEl);let i=document.createElement("div");i.className="hud-row";for(let y of["lite","balanced","ultra"]){let T=document.createElement("button");T.className="hud-btn",T.dataset.tier=y,T.textContent=y.toUpperCase(),T.onclick=()=>this.applyTier(y),i.appendChild(T)}t.appendChild(i);let n=document.createElement("div");n.className="hud-row";for(let y of["home","top","front","side","fit"]){let T=document.createElement("button");T.className="hud-btn",T.textContent=y[0].toUpperCase()+y.slice(1),T.onclick=()=>this.applyCameraPreset(y),n.appendChild(T)}t.appendChild(n);let r=document.createElement("div");r.className="hud-row";let o=document.createElement("button");o.className="hud-btn",o.dataset.toggle="setup",o.textContent="Setup Mode",o.onclick=()=>{let y=this.mode==="live"?"setup":"live";this.handleInbound({type:"mode.set",mode:y}),y==="setup"&&this.tool==="select"&&this.handleInbound({type:"tool.set",tool:"move"})},r.appendChild(o);for(let y of["select","move","rotate"]){let T=document.createElement("button");T.className="hud-btn",T.dataset.tool=y,T.textContent=y[0].toUpperCase()+y.slice(1),T.onclick=()=>this.handleInbound({type:"tool.set",tool:y}),r.appendChild(T)}t.appendChild(r);let a=document.createElement("div");a.className="hud-row";let c=document.createElement("button");c.className="hud-btn",c.dataset.toggle="labels",c.textContent="Labels",c.onclick=()=>{this.labelMode=this.labelMode==="off"?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off"),this.updateHudActiveButtons()},a.appendChild(c);let l=document.createElement("button");l.className="hud-btn",l.dataset.toggle="line",l.textContent="Lines",l.onclick=()=>{this.lineMode=!this.lineMode,this.beams?.setLineMode(this.lineMode),this.updateHudActiveButtons()},a.appendChild(l);let d=document.createElement("button");d.className="hud-btn",d.dataset.toggle="pause",d.textContent="Pause",d.onclick=()=>{this.handleInbound({type:"active.set",active:!this.active})},a.appendChild(d);let h=document.createElement("button");h.className="hud-btn",h.textContent="Test 2D",h.onclick=()=>this.triggerTestContextLoss(),a.appendChild(h),t.appendChild(a);let u=document.createElement("div");u.className="hud-row";let f=document.createElement("button");f.className="hud-btn active",f.dataset.phase="auto",f.textContent="Auto",f.onclick=()=>{this.mockAnimator?.setPinnedPhase(null),this.updateHudActiveButtons()},u.appendChild(f),Ha.forEach((y,T)=>{let M=document.createElement("button");M.className="hud-btn",M.dataset.phase=String(T),M.textContent=String(T+1),M.title=y,M.onclick=()=>{this.mockAnimator?.setPinnedPhase(T),this.updateHudActiveButtons()},u.appendChild(M)}),t.appendChild(u);let m=document.createElement("label");m.className="hud-slider",m.innerHTML="<span>Haze</span>";let v=document.createElement("input");v.type="range",v.min="0",v.max="1",v.step="0.02",v.value=String(this.haze),this.hudHazeInput=v,v.oninput=()=>{this.setHazeDensity(Number(v.value),void 0,!0)},m.appendChild(v),t.appendChild(m);let g=document.createElement("label");g.className="hud-slider",g.innerHTML="<span>Ambient</span>";let p=document.createElement("input");p.type="range",p.min="0",p.max="1",p.step="0.02",p.value=String(this.ambient),p.oninput=()=>{this.ambient=Number(p.value),this.venue?.setAmbient(this.ambient),this.scene&&(this.scene.environmentIntensity=.36+this.ambient*.38)},g.appendChild(p),t.appendChild(g),this.updateHudActiveButtons()}setHazeDensity(t,e,i=!1){this.haze=Math.max(0,Math.min(1,t)),this.hazePreset=e??td(this.haze),this.beams?.setHaze(this.haze),this.updateAtmosphericFog(),this.hudHazeInput&&(this.hudHazeInput.value=String(this.haze)),this.updateHazeBarButtons(),i&&this.bridge.send({type:"view.haze",preset:this.hazePreset,haze:this.haze})}updateAtmosphericFog(){this.sceneFog&&(this.sceneFog.density=this.haze<=.01?0:.0012+Math.pow(this.haze,1.35)*.0115)}buildHazeBar(){let t=this.hazeBarEl;if(!t)return;if(!this.showHazeBar||this.contextLost){t.style.display="none";return}t.style.display="flex",t.innerHTML="",t.addEventListener("pointerdown",n=>n.stopPropagation()),t.addEventListener("pointerup",n=>n.stopPropagation()),t.addEventListener("wheel",n=>n.stopPropagation());let e=document.createElement("span");e.className="haze-bar-label",e.textContent="Haze",t.appendChild(e);let i=[{id:"off",label:"Off"},{id:"light",label:"Light"},{id:"medium",label:"Medium"},{id:"heavy",label:"Heavy"}];for(let n of i){let r=document.createElement("button");r.type="button",r.className="haze-bar-btn",r.dataset.hazePreset=n.id,r.textContent=n.label,r.onclick=()=>{this.setHazeDensity($n[n.id],n.id,!0)},t.appendChild(r)}this.updateHazeBarButtons()}updateHazeBarButtons(){if(!this.hazeBarEl)return;let t=this.hazeBarEl.querySelectorAll(".haze-bar-btn");for(let e of t)e.classList.toggle("active",e.dataset.hazePreset===this.hazePreset)}captureSnapshotNow(t=!0){if(this.contextLost||!this.renderer)return this.bridge.sendError("Cannot capture snapshot while 3D renderer is inactive"),null;let e=this.recorder.captureSnapshot(this.canvas3d,()=>this.renderFrame(0),t);return e&&this.showTransientToast("Saved PNG"),e}startVideoRecording(t){if(this.contextLost||!this.renderer)return this.bridge.sendError("Cannot record video while 3D renderer is inactive"),!1;let e=t??this.getEffectiveFpsCap(),i=this.recorder.startRecording(this.canvas3d,e);return this.updateMediaBarUi(),i}async stopVideoRecording(){let t=await this.recorder.stopRecording();return this.updateMediaBarUi(),t&&this.showTransientToast("Saved Video"),t}handleCameraPathCommand(t,e,i=!0){if(t==="addKey"&&this.cameraRig){let n=this.cameraRig.getPose();this.flythrough.addKey(n.position,n.target,n.fovDeg)}else t==="setKeys"&&e?this.flythrough.setKeys(e):t==="clear"?this.flythrough.clearKeys():t==="play"?this.flythrough.play(i)||this.showTransientToast("Add at least 2 keys"):t==="stop"&&this.flythrough.stop();this.emitFlythroughState(),this.updatePathPopoverUi(),this.updateMediaBarUi()}emitFlythroughState(){this.bridge.send({type:"camera.pathState",playing:this.flythrough.isPlaying(),keyCount:this.flythrough.getKeyCount()})}setPresentationMode(t){if(this.presentationMode!==t){if(this.presentationMode=t,t){this.presentationElapsedSec=0,this.pathPopoverOpen=!1;let e=document.documentElement;typeof e.requestFullscreen=="function"&&!document.fullscreenElement&&e.requestFullscreen().catch(()=>{})}else document.fullscreenElement&&typeof document.exitFullscreen=="function"&&document.exitFullscreen().catch(()=>{});this.updateChromeVisibility(),this.bridge.send({type:"view.presentationChanged",enabled:this.presentationMode})}}updateChromeVisibility(){let t=this.presentationMode||this.contextLost;this.hazeBarEl&&(this.hazeBarEl.style.display=!t&&this.showHazeBar?"flex":"none"),this.mediaBarEl&&(this.mediaBarEl.style.display=!t&&this.showHazeBar?"flex":"none"),this.pathPopoverEl&&(this.pathPopoverEl.style.display=!t&&this.showHazeBar&&this.pathPopoverOpen?"flex":"none"),this.hudEl&&(this.hudEl.style.display=!t&&this.showStandaloneHud?"flex":"none"),this.labelsEl&&(this.labelsEl.style.display=t?"none":"block"),this.recPillEl&&this.presentationMode&&(this.recPillEl.style.display="none")}showTransientToast(t){!this.recPillEl||this.presentationMode||this.recorder.isRecording()||(this.recPillEl.classList.remove("recording"),this.recPillEl.textContent=t,this.recPillEl.style.display="flex",this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastTimer=null,this.recPillEl&&!this.recorder.isRecording()&&(this.recPillEl.style.display="none")},2e3))}updateRecordingUi(t,e){let i=Math.floor(e/60),n=Math.floor(e%60),r=`${i}:${String(n).padStart(2,"0")}`;this.recPillEl&&(t&&!this.presentationMode?(this.recPillEl.classList.add("recording"),this.recPillEl.textContent=`REC ${r}`,this.recPillEl.style.display="flex"):t||(this.recPillEl.classList.remove("recording"),this.toastTimer===null&&(this.recPillEl.style.display="none"))),this.updateMediaBarUi(r)}buildMediaBar(){let t=this.mediaBarEl;if(!t)return;if(!this.showHazeBar){t.style.display="none";return}t.style.display="flex",t.innerHTML="",t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("pointerup",o=>o.stopPropagation()),t.addEventListener("wheel",o=>o.stopPropagation());let e=document.createElement("button");e.type="button",e.className="haze-bar-btn",e.dataset.mediaAction="snapshot",e.textContent="PNG",e.onclick=()=>{this.captureSnapshotNow(!0)},t.appendChild(e);let i=document.createElement("button");i.type="button",i.className="haze-bar-btn",i.dataset.mediaAction="record",i.textContent="Rec",i.onclick=()=>{this.recorder.isRecording()?this.stopVideoRecording():this.startVideoRecording()},t.appendChild(i);let n=document.createElement("button");n.type="button",n.className="haze-bar-btn",n.dataset.mediaAction="path",n.textContent="Path",n.onclick=()=>{this.pathPopoverOpen=!this.pathPopoverOpen,this.updateChromeVisibility(),this.updateMediaBarUi(),this.updatePathPopoverUi()},t.appendChild(n);let r=document.createElement("button");r.type="button",r.className="haze-bar-btn",r.dataset.mediaAction="present",r.textContent="Present",r.onclick=()=>{this.setPresentationMode(!this.presentationMode)},t.appendChild(r),this.buildPathPopover(),this.updateMediaBarUi()}buildPathPopover(){let t=this.pathPopoverEl;if(!t)return;t.innerHTML="",t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("pointerup",o=>o.stopPropagation()),t.addEventListener("wheel",o=>o.stopPropagation());let e=document.createElement("button");e.type="button",e.className="haze-bar-btn",e.dataset.pathAction="addKey",e.textContent="Add Key",e.onclick=()=>this.handleCameraPathCommand("addKey"),t.appendChild(e);let i=document.createElement("button");i.type="button",i.className="haze-bar-btn",i.dataset.pathAction="playToggle",i.textContent="Play",i.onclick=()=>{this.handleCameraPathCommand(this.flythrough.isPlaying()?"stop":"play",void 0,!0)},t.appendChild(i);let n=document.createElement("button");n.type="button",n.className="haze-bar-btn",n.dataset.pathAction="clear",n.textContent="Clear",n.onclick=()=>this.handleCameraPathCommand("clear"),t.appendChild(n);let r=document.createElement("span");r.className="path-key-count",r.dataset.pathCount="1",r.textContent="0 keys",t.appendChild(r)}updateMediaBarUi(t){if(!this.mediaBarEl)return;let e=this.mediaBarEl.querySelector('[data-media-action="record"]');if(e){let r=this.recorder.isRecording();e.classList.toggle("recording",r),e.textContent=r?`Stop ${t??"0:00"}`:"Rec"}let i=this.mediaBarEl.querySelector('[data-media-action="path"]');i&&i.classList.toggle("active",this.pathPopoverOpen||this.flythrough.isPlaying());let n=this.mediaBarEl.querySelector('[data-media-action="present"]');n&&n.classList.toggle("active",this.presentationMode)}updatePathPopoverUi(){if(!this.pathPopoverEl)return;let t=this.pathPopoverEl.querySelector('[data-path-action="playToggle"]');if(t){let i=this.flythrough.isPlaying();t.classList.toggle("active",i),t.textContent=i?"Stop":"Play"}let e=this.pathPopoverEl.querySelector('[data-path-count="1"]');if(e){let i=this.flythrough.getKeyCount();e.textContent=i===1?"1 key":`${i} keys`}}updateHudActiveButtons(){if(!this.hudEl)return;let t=this.hudEl.querySelectorAll(".hud-btn");for(let e of t)e.dataset.tier?e.classList.toggle("active",e.dataset.tier===this.tier):e.dataset.tool?e.classList.toggle("active",e.dataset.tool===this.tool):e.dataset.toggle==="setup"?e.classList.toggle("active",this.mode==="setup"):e.dataset.toggle==="labels"?e.classList.toggle("active",this.labelMode!=="off"):e.dataset.toggle==="line"?e.classList.toggle("active",this.lineMode):e.dataset.toggle==="pause"&&(e.classList.toggle("active",!this.active),e.textContent=this.active?"Pause":"Resume")}};window.addEventListener("DOMContentLoaded",()=>{new Vc});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
