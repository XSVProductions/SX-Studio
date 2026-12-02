"use strict";(()=>{var Vd=Object.defineProperty;var Wd=(s,e,t)=>e in s?Vd(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var T=(s,e,t)=>Wd(s,typeof e!="symbol"?e+"":e,t);var Cn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bh=0,kl=1,Oh=2;var dr=1,Hh=2,Ps=3,Ki=0,ii=1,Ut=2,Zn=0,In=1,Ln=2,Gl=3,Vl=4,zh=5;var Kn=100,kh=101,Gh=102,Vh=103,Wh=104,Xh=200,qh=201,Yh=202,Zh=203,Wl=204,Xl=205,Kh=206,$h=207,Jh=208,jh=209,Qh=210,eu=211,tu=212,iu=213,nu=214,lo=0,co=1,ho=2,vs=3,uo=4,fo=5,po=6,mo=7,ql=0,su=1,ru=2,vi=0,Yl=1,Zl=2,Kl=3,$l=4,Jl=5,fr=6,jl=7;var Ql=300,$n=301,Is=302,zo=303,ko=304,Li=1e3,Kt=1001,go=1002,pt=1003,ou=1004;var pr=1005;var mt=1006,Go=1007;var Xi=1008;var Jt=1009,ec=1010,tc=1011,Ls=1012,Vo=1013,mi=1014,yi=1015,gi=1016,Wo=1017,Xo=1018,Jn=1020,ic=35902,nc=35899,sc=1021,rc=1022,Rt=1023,Si=1026,fn=1027,qo=1028,Yo=1029,Dn=1030,Zo=1031;var Ko=1033,mr=33776,gr=33777,xr=33778,vr=33779,$o=35840,Jo=35841,jo=35842,Qo=35843,ea=36196,ta=37492,ia=37496,na=37488,sa=37489,yr=37490,ra=37491,oa=37808,aa=37809,la=37810,ca=37811,ha=37812,ua=37813,da=37814,fa=37815,pa=37816,ma=37817,ga=37818,xa=37819,va=37820,ya=37821,_a=36492,ba=36494,Ma=36495,Sa=36283,Ea=36284,_r=36285,wa=36286;var $s=2300,xo=2301,oo=2302,Dl=2303,Fl=2400,Nl=2401,Ul=2402;var Ta=3200;var Ra=0,au=1,pn="",Ft="srgb",Zi="srgb-linear",Js="linear",dt="srgb";var ao=7680;var lu=519,cu=512,hu=513,uu=514,oc=515,du=516,fu=517,ac=518,lc=519,pu=35044,Ni=35048;var br="300 es",Ii=2e3,ys=2001;function Xd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mu(){let s=js("canvas");return s.style.display="block",s}var rh={},_s=null;function cc(...s){let e="THREE."+s.shift();_s?_s("log",e,...s):console.log(e,...s)}function gu(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Fe(...s){s=gu(s);let e="THREE."+s.shift();if(_s)_s("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Be(...s){s=gu(s);let e="THREE."+s.shift();if(_s)_s("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ys(...s){let e=s.join(" ");e in rh||(rh[e]=!0,Fe(...s))}function xu(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var vu={[lo]:lo,[ho]:po,[uo]:uo,[vs]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:vs},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,e);e.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=1234567,Zs=Math.PI/180,bs=180/Math.PI;function Ds(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function hc(s,e){return(s%e+e)%e}function Yd(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Zd(s,e,t){return s!==e?(t-s)/(e-s):0}function Ks(s,e,t){return(1-t)*s+t*e}function Kd(s,e,t,i){return Ks(s,e,1-Math.exp(-t*i))}function $d(s,e=1){return e-Math.abs(hc(s,e*2)-e)}function Jd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function jd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Qd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ef(s,e){return s+Math.random()*(e-s)}function tf(s){return s*(.5-Math.random())}function nf(s){s!==void 0&&(oh=s);let e=oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sf(s){return s*Zs}function rf(s){return s*bs}function of(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function af(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function uc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lf(s,e,t,i,n){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),d=o((e+i)/2),h=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(n){case"XYX":s.set(a*d,c*h,c*u,a*l);break;case"YZY":s.set(c*u,a*d,c*h,a*l);break;case"ZXZ":s.set(c*h,c*u,a*d,a*l);break;case"XZX":s.set(a*d,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*d,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*d,a*l);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function dc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(s,e){if(e.constructor===Float32Array)return s;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function _u(s,e){if(e.constructor===Float32Array)return s;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var He={DEG2RAD:Zs,RAD2DEG:bs,generateUUID:Ds,clamp:et,euclideanModulo:hc,mapLinear:Yd,inverseLerp:Zd,lerp:Ks,damp:Kd,pingpong:$d,smoothstep:Jd,smootherstep:jd,randInt:Qd,randFloat:ef,randFloatSpread:tf,seededRandom:nf,degToRad:sf,radToDeg:rf,isPowerOfTwo:of,ceilPowerOfTwo:af,floorPowerOfTwo:uc,setQuaternionFromProperEuler:lf,normalize:_u,denormalize:yu},xc=class xc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*n+e.x,this.y=r*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xc.prototype.isVector2=!0;var Ce=xc,ot=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,o,a){let c=i[n+0],l=i[n+1],d=i[n+2],h=i[n+3],u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(h!==v||c!==u||l!==f||d!==m){let p=c*u+l*f+d*m+h*v;p<0&&(u=-u,f=-f,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,c=c*g+u*a,l=l*g+f*a,d=d*g+m*a,h=h*g+v*a}else{c=c*g+u*a,l=l*g+f*a,d=d*g+m*a,h=h*g+v*a;let y=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=y,l*=y,d*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],d=i[n+3],h=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+d*h+c*f-l*u,e[t+1]=c*m+d*u+l*h-a*f,e[t+2]=l*m+d*f+a*u-c*h,e[t+3]=d*m-a*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(n/2),h=a(r/2),u=c(i/2),f=c(n/2),m=c(r/2);switch(o){case"XYZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"YZX":this._x=u*d*h+l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h-u*f*m;break;case"XZY":this._x=u*d*h-l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h+u*f*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=i+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-n)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-n)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+o*a+n*l-r*c,this._y=n*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-n*a,this._w=o*d-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vc=class vc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*n-a*i),d=2*(a*t-r*n),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*d,this.y=i+c*d+a*l-r*h,this.z=n+c*h+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vc.prototype.isVector3=!0;var L=vc,dl=new L,ah=new ot,yc=class yc{constructor(e,t,i,n,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,c,l)}set(e,t,i,n,r,o,a,c,l){let d=this.elements;return d[0]=e,d[1]=n,d[2]=a,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],m=i[8],v=n[0],p=n[3],g=n[6],y=n[1],w=n[4],b=n[7],R=n[2],S=n[5],x=n[8];return r[0]=o*v+a*y+c*R,r[3]=o*p+a*w+c*S,r[6]=o*g+a*b+c*x,r[1]=l*v+d*y+h*R,r[4]=l*p+d*w+h*S,r[7]=l*g+d*b+h*x,r[2]=u*v+f*y+m*R,r[5]=u*p+f*w+m*S,r[8]=u*g+f*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-i*r*d+i*a*c+n*r*l-n*o*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],h=d*o-a*l,u=a*c-d*r,f=l*r-o*c,m=t*h+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(n*l-d*i)*v,e[2]=(a*i-n*o)*v,e[3]=u*v,e[4]=(d*t-n*c)*v,e[5]=(n*r-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-n*l,n*c,-n*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(e,t)),this}rotate(e){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-e)),this}translate(e,t){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yc.prototype.isMatrix3=!0;var Oe=yc,fl=new Oe,lh=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cf(){let s={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(n.r=on(n.r),n.g=on(n.g),n.b=on(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(n.r=xs(n.r),n.g=xs(n.g),n.b=xs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===pn?Js:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Zi]:{primaries:e,whitePoint:i,transfer:Js,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),s}var st=cf();function on(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ns,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ns===void 0&&(ns=js("canvas")),ns.width=e.width,ns.height=e.height;let n=ns.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=ns}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=on(r[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(on(t[i]/255)*255):t[i]=on(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hf=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(pl(n[o].image)):r.push(pl(n[o]))}else r=pl(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function pl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var uf=0,ml=new L,pi=class s extends ki{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Kt,n=Kt,r=mt,o=Xi,a=Rt,c=Jt,l=s.DEFAULT_ANISOTROPY,d=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ds(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Kt:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Kt:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Ql;pi.DEFAULT_ANISOTROPY=1;var _c=class _c{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,b=(f+1)/2,R=(g+1)/2,S=(d+u)/4,x=(h+v)/4,_=(m+p)/4;return w>b&&w>R?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=S/i,r=x/i):b>R?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=S/n,r=_/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=x/r,n=_/r),this.set(i,n,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_c.prototype.isVector4=!0;var ht=_c,yo=class extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new pi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends yo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qs=class extends pi{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=pt,this.minFilter=pt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends pi{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=pt,this.minFilter=pt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ho=class Ho{constructor(e,t,i,n,r,o,a,c,l,d,h,u,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,c,l,d,h,u,f,m,v,p)}set(e,t,i,n,r,o,a,c,l,d,h,u,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=d,g[10]=h,g[14]=u,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*d,f=o*h,m=a*d,v=a*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*d,f=c*h,m=l*d,v=l*h;t[0]=u+v*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=f*a-m,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*d,f=c*h,m=l*d,v=l*h;t[0]=u-v*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*d,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*d,f=o*h,m=a*d,v=a*h;t[0]=c*d,t[4]=m*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*d,t[4]=v-u*h,t[8]=m*h+f,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=f*h+m,t[10]=u-v*h}else if(e.order==="XZY"){let u=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=o*d,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(df,e,ff)}lookAt(e,t,i){let n=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),xn.crossVectors(i,bi),xn.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),xn.crossVectors(i,bi)),xn.normalize(),Br.crossVectors(bi,xn),n[0]=xn.x,n[4]=Br.x,n[8]=bi.x,n[1]=xn.y,n[5]=Br.y,n[9]=bi.y,n[2]=xn.z,n[6]=Br.z,n[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],y=i[3],w=i[7],b=i[11],R=i[15],S=n[0],x=n[4],_=n[8],C=n[12],A=n[1],D=n[5],F=n[9],G=n[13],I=n[2],U=n[6],B=n[10],k=n[14],K=n[3],H=n[7],X=n[11],$=n[15];return r[0]=o*S+a*A+c*I+l*K,r[4]=o*x+a*D+c*U+l*H,r[8]=o*_+a*F+c*B+l*X,r[12]=o*C+a*G+c*k+l*$,r[1]=d*S+h*A+u*I+f*K,r[5]=d*x+h*D+u*U+f*H,r[9]=d*_+h*F+u*B+f*X,r[13]=d*C+h*G+u*k+f*$,r[2]=m*S+v*A+p*I+g*K,r[6]=m*x+v*D+p*U+g*H,r[10]=m*_+v*F+p*B+g*X,r[14]=m*C+v*G+p*k+g*$,r[3]=y*S+w*A+b*I+R*K,r[7]=y*x+w*D+b*U+R*H,r[11]=y*_+w*F+b*B+R*X,r[15]=y*C+w*G+b*k+R*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],y=c*f-l*u,w=a*f-l*h,b=a*u-c*h,R=o*f-l*d,S=o*u-c*d,x=o*h-a*d;return t*(v*y-p*w+g*b)-i*(m*y-p*R+g*S)+n*(m*w-v*R+g*x)-r*(m*b-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],d=e[10];return t*(o*d-a*l)-i*(r*d-a*c)+n*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=t*a-i*o,w=t*c-n*o,b=t*l-r*o,R=i*c-n*a,S=i*l-r*a,x=n*l-r*c,_=d*v-h*m,C=d*p-u*m,A=d*g-f*m,D=h*p-u*v,F=h*g-f*v,G=u*g-f*p,I=y*G-w*F+b*D+R*A-S*C+x*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=(a*G-c*F+l*D)*U,e[1]=(n*F-i*G-r*D)*U,e[2]=(v*x-p*S+g*R)*U,e[3]=(u*S-h*x-f*R)*U,e[4]=(c*A-o*G-l*C)*U,e[5]=(t*G-n*A+r*C)*U,e[6]=(p*b-m*x-g*w)*U,e[7]=(d*x-u*b+f*w)*U,e[8]=(o*F-a*A+l*_)*U,e[9]=(i*A-t*F-r*_)*U,e[10]=(m*S-v*b+g*y)*U,e[11]=(h*b-d*S-f*y)*U,e[12]=(a*C-o*D-c*_)*U,e[13]=(t*D-i*C+n*_)*U,e[14]=(v*w-m*R-p*y)*U,e[15]=(d*R-h*w+u*y)*U,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,d*a+i,d*c-n*o,0,l*c-n*a,d*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,o){return this.set(1,i,r,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,d=o+o,h=a+a,u=r*l,f=r*d,m=r*h,v=o*d,p=o*h,g=a*h,y=c*l,w=c*d,b=c*h,R=i.x,S=i.y,x=i.z;return n[0]=(1-(v+g))*R,n[1]=(f+b)*R,n[2]=(m-w)*R,n[3]=0,n[4]=(f-b)*S,n[5]=(1-(u+g))*S,n[6]=(p+y)*S,n[7]=0,n[8]=(m+w)*x,n[9]=(p-y)*x,n[10]=(1-(u+v))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ss.set(n[0],n[1],n[2]).length(),a=ss.set(n[4],n[5],n[6]).length(),c=ss.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Oi.copy(this);let l=1/o,d=1/a,h=1/c;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=d,Oi.elements[5]*=d,Oi.elements[6]*=d,Oi.elements[8]*=h,Oi.elements[9]*=h,Oi.elements[10]*=h,t.setFromRotationMatrix(Oi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,n,r,o,a=Ii,c=!1){let l=this.elements,d=2*r/(t-e),h=2*r/(i-n),u=(t+e)/(t-e),f=(i+n)/(i-n),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Ii)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ys)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,o,a=Ii,c=!1){let l=this.elements,d=2/(t-e),h=2/(i-n),u=-(t+e)/(t-e),f=-(i+n)/(i-n),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Ii)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ys)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ho.prototype.isMatrix4=!0;var Ze=Ho,ss=new L,Oi=new Ze,df=new L(0,0,0),ff=new L(1,1,1),xn=new L,Br=new L,bi=new L,hh=new Ze,uh=new ot,Ei=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],d=n[9],h=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pf=0,dh=new L,rs=new ot,en=new Ze,Or=new L,zs=new L,mf=new L,gf=new ot,fh=new L(1,0,0),ph=new L(0,1,0),mh=new L(0,0,1),gh={type:"added"},xf={type:"removed"},os={type:"childadded",child:null},gl={type:"childremoved",child:null},Mt=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Ei,i=new ot,n=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Oe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Or.copy(e):Or.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(zs,Or,this.up):en.lookAt(Or,zs,this.up),this.quaternion.setFromRotationMatrix(en),n&&(en.extractRotation(n.matrixWorld),rs.setFromRotationMatrix(en),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),os.child=e,this.dispatchEvent(os),os.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),en.multiply(e.parent.matrixWorld)),e.applyMatrix4(en),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));n.material=a}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),h=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mt.DEFAULT_UP=new L(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vf={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function xl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=st.workingColorSpace){if(e=hc(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xl(o,r,e+1/3),this.g=xl(o,r,e),this.b=xl(o,r,e-1/3)}return st.colorSpaceToWorking(this,n),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=bu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return st.workingToColorSpace(li.copy(this),e),Math.round(et(li.r*255,0,255))*65536+Math.round(et(li.g*255,0,255))*256+Math.round(et(li.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(li.copy(this),t);let i=li.r,n=li.g,r=li.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case i:c=(n-r)/h+(n<r?6:0);break;case n:c=(r-i)/h+2;break;case r:c=(i-n)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=Ft){st.workingToColorSpace(li.copy(this),e);let t=li.r,i=li.g,n=li.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(Hr);let i=Ks(vn.h,Hr.h,t),n=Ks(vn.s,Hr.s,t),r=Ks(vn.l,Hr.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new Ue;Ue.NAMES=bu;var er=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gi=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new L,tn=new L,vl=new L,nn=new L,as=new L,ls=new L,xh=new L,yl=new L,_l=new L,bl=new L,Ml=new ht,Sl=new ht,El=new ht,Mn=class s{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Hi.subVectors(e,t),n.cross(Hi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Hi.subVectors(n,t),tn.subVectors(i,t),vl.subVectors(e,t);let o=Hi.dot(Hi),a=Hi.dot(tn),c=Hi.dot(vl),l=tn.dot(tn),d=tn.dot(vl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*d)*u,m=(o*d-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(e,t,i,n,r,o,a,c){return this.getBarycoord(e,t,i,n,nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,nn.x),c.addScaledVector(o,nn.y),c.addScaledVector(a,nn.z),c)}static getInterpolatedAttribute(e,t,i,n,r,o){return Ml.setScalar(0),Sl.setScalar(0),El.setScalar(0),Ml.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,i),El.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(El,r.z),o}static isFrontFacing(e,t,i,n){return Hi.subVectors(i,t),tn.subVectors(e,t),Hi.cross(tn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Hi.cross(tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,o,a;as.subVectors(n,i),ls.subVectors(r,i),yl.subVectors(e,i);let c=as.dot(yl),l=ls.dot(yl);if(c<=0&&l<=0)return t.copy(i);_l.subVectors(e,n);let d=as.dot(_l),h=ls.dot(_l);if(d>=0&&h<=d)return t.copy(n);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return o=c/(c-d),t.copy(i).addScaledVector(as,o);bl.subVectors(e,r);let f=as.dot(bl),m=ls.dot(bl);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(ls,a);let p=d*m-f*h;if(p<=0&&h-d>=0&&f-m>=0)return xh.subVectors(r,n),a=(h-d)/(h-d+(f-m)),t.copy(n).addScaledVector(xh,a);let g=1/(p+v+u);return o=v*g,a=u*g,t.copy(i).addScaledVector(as,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zr.copy(i.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let n=e.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),kr.subVectors(this.max,ks),cs.subVectors(e.a,ks),hs.subVectors(e.b,ks),us.subVectors(e.c,ks),yn.subVectors(hs,cs),_n.subVectors(us,hs),zn.subVectors(cs,us);let t=[0,-yn.z,yn.y,0,-_n.z,_n.y,0,-zn.z,zn.y,yn.z,0,-yn.x,_n.z,0,-_n.x,zn.z,0,-zn.x,-yn.y,yn.x,0,-_n.y,_n.x,0,-zn.y,zn.x,0];return!wl(t,cs,hs,us,kr)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,cs,hs,us,kr))?!1:(Gr.crossVectors(yn,_n),t=[Gr.x,Gr.y,Gr.z],wl(t,cs,hs,us,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sn=[new L,new L,new L,new L,new L,new L,new L,new L],zi=new L,zr=new Di,cs=new L,hs=new L,us=new L,yn=new L,_n=new L,zn=new L,ks=new L,kr=new L,Gr=new L,kn=new L;function wl(s,e,t,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){kn.fromArray(s,r);let a=n.x*Math.abs(kn.x)+n.y*Math.abs(kn.y)+n.z*Math.abs(kn.z),c=e.dot(kn),l=t.dot(kn),d=i.dot(kn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var Ht=new L,Vr=new Ce,yf=0,Tt=class extends ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pu,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.array)}};var tr=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ir=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var je=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},_f=new Di,Gs=new L,Tl=new L,an=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_f.setFromPoints(e).getCenter(i);let n=0;for(let r=0,o=e.length;r<o;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Gs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Tl)),this.expandByPoint(Gs.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bf=0,Pi=new Ze,Rl=new Mt,ds=new L,Mi=new Di,Vs=new Di,Zt=new L,lt=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xd(e)?ir:tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Mi.min,Vs.min),Mi.expandByPoint(Zt),Zt.addVectors(Mi.max,Vs.max),Mi.expandByPoint(Zt)):(Mi.expandByPoint(Vs.min),Mi.expandByPoint(Vs.max))}Mi.getCenter(i);let n=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Zt.fromBufferAttribute(a,l),c&&(ds.fromBufferAttribute(e,l),Zt.add(ds)),n=Math.max(n,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Tt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new L,c[C]=new L;let d=new L,h=new L,u=new L,f=new Ce,m=new Ce,v=new Ce,p=new L,g=new L;function y(C,A,D){l[C]=l[A]=l[D]=1,d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,D),h.sub(d),u.sub(d),m.sub(f),v.sub(f);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(F),a[C].add(p),a[A].add(p),a[D].add(p),c[C].add(g),c[A].add(g),c[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,A=w.length;C<A;++C){let D=w[C],F=D.start,G=D.count;for(let I=F,U=F+G;I<U;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new L,R=new L,S=new L,x=new L;function _(C){S.fromBufferAttribute(n,C),x.copy(S);let A=a[C];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),R.crossVectors(x,A);let F=R.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,F)}for(let C=0,A=i.count;C<A;++C)l[C]&&_(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new L,r=new L,o=new L,a=new L,c=new L,l=new L,d=new L,h=new L;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),d.subVectors(o,r),h.subVectors(n,r),d.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(d),c.add(d),l.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),h.subVectors(n,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d),f=0,m=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let g=0;g<d;g++)u[m++]=l[f++]}return new Tt(u,d,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let u=l[d],f=e(u,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(n[c]=d,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let d=n[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Al=new L,Mf=new L,Sf=new Oe,fi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Al.subVectors(i,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Al),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sf.getNormalMatrix(e),n=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ef=0,ln=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=In,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=n(e.textures),o=n(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rn=new L,Cl=new L,Wr=new L,Xr=new L,Sn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rn.copy(this.origin).addScaledVector(this.direction,t),rn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Cl.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Xr.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wr),a=Xr.dot(this.direction),c=-Xr.dot(Wr),l=Xr.lengthSq(),d=Math.abs(1-o*o),h,u,f,m;if(d>0)if(h=o*c-a,u=o*a-c,m=r*d,h>=0)if(u>=-m)if(u<=m){let v=1/d;h*=v,u*=v,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Cl).addScaledVector(Wr,u),f}intersectSphere(e,t){if(e.radius<0)return null;rn.subVectors(e.center,this.origin);let i=rn.dot(this.direction),n=rn.dot(rn)-i*i,r=e.radius*e.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),h>=0?(a=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,rn)!==null}intersectTriangle(e,t,i,n,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,d=a.z,h=e.x-o.x,u=e.y-o.y,f=e.z-o.z,m=t.x-o.x,v=t.y-o.y,p=t.z-o.z,g=i.x-o.x,y=i.y-o.y,w=i.z-o.z,b=Math.abs(c),R=Math.abs(l),S=Math.abs(d),x,_,C,A,D,F,G,I,U,B,k,K;if(b>=R&&b>=S?(C=c,F=h,U=m,K=g,c>=0?(x=l,_=d,A=u,D=f,G=v,I=p,B=y,k=w):(x=d,_=l,A=f,D=u,G=p,I=v,B=w,k=y)):R>=S?(C=l,F=u,U=v,K=y,l>=0?(x=d,_=c,A=f,D=h,G=p,I=m,B=w,k=g):(x=c,_=d,A=h,D=f,G=m,I=p,B=g,k=w)):(C=d,F=f,U=p,K=w,d>=0?(x=c,_=l,A=h,D=u,G=m,I=v,B=g,k=y):(x=l,_=c,A=u,D=h,G=v,I=m,B=y,k=g)),C===0)return null;let H=x/C,X=_/C,$=1/C,oe=A-H*F,Se=D-X*F,V=G-H*U,ne=I-X*U,ce=B-H*K,ve=k-X*K,se=ce*ne-ve*V,le=oe*ve-Se*ce,We=V*Se-ne*oe;if(n){if(se<0||le<0||We<0)return null}else if((se<0||le<0||We<0)&&(se>0||le>0||We>0))return null;let Pe=se+le+We;if(Pe===0)return null;let Xe=$*(se*F+le*U+We*K);return(Pe>0?Xe<0:Xe>0)?null:this.at(Xe/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vh=new Ze,Gn=new Sn,qr=new an,yh=new L,Yr=new L,Zr=new L,Kr=new L,Pl=new L,$r=new L,_h=new L,Jr=new L,W=class extends Mt{constructor(e=new lt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(r&&a){$r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&(Pl.fromBufferAttribute(h,e),o?$r.addScaledVector(Pl,d):$r.addScaledVector(Pl.sub(t),d))}t.add($r)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(r),Gn.copy(e.ray).recast(e.near),!(qr.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(qr,yh)===null||Gn.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(vh),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gn)))}_computeIntersections(e,t,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,R=w;b<R;b+=3){let S=a.getX(b),x=a.getX(b+1),_=a.getX(b+2);n=jr(this,g,e,i,l,d,h,S,x,_),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let y=a.getX(p),w=a.getX(p+1),b=a.getX(p+2);n=jr(this,o,e,i,l,d,h,y,w,b),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,R=w;b<R;b+=3){let S=b,x=b+1,_=b+2;n=jr(this,g,e,i,l,d,h,S,x,_),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let y=p,w=p+1,b=p+2;n=jr(this,o,e,i,l,d,h,y,w,b),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};function wf(s,e,t,i,n,r,o,a){let c;if(e.side===ii?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,e.side===Ki,a),c===null)return null;Jr.copy(a),Jr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:s}}function jr(s,e,t,i,n,r,o,a,c,l){s.getVertexPosition(a,Yr),s.getVertexPosition(c,Zr),s.getVertexPosition(l,Kr);let d=wf(s,e,t,i,Yr,Zr,Kr,_h);if(d){let h=new L;Mn.getBarycoord(_h,Yr,Zr,Kr,h),n&&(d.uv=Mn.getInterpolatedAttribute(n,a,c,l,h,new Ce)),r&&(d.uv1=Mn.getInterpolatedAttribute(r,a,c,l,h,new Ce)),o&&(d.normal=Mn.getInterpolatedAttribute(o,a,c,l,h,new L),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};Mn.getNormal(Yr,Zr,Kr,u.normal),d.face=u,d.barycoord=h}return d}var wi=class extends pi{constructor(e=null,t=1,i=1,n,r,o,a,c,l=pt,d=pt,h,u){super(null,o,a,c,l,d,n,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class extends Tt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new Ze,bh=new Ze,Qr=[],Mh=new Di,Tf=new Ze,Ws=new W,Xs=new an,cn=class extends W{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Tf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fs),Mh.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Mh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fs),Xs.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(i),e.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,fs),bh.multiplyMatrices(i,fs),Ws.matrixWorld=bh,Ws.raycast(e,Qr);for(let o=0,a=Qr.length;o<a;o++){let c=Qr[o];c.instanceId=r,c.object=this,t.push(c)}Qr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(n*this.count),n,this.count,qo,yi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vn=new an,Rf=new Ce(.5,.5),eo=new L,En=class{constructor(e=new fi,t=new fi,i=new fi,n=new fi,r=new fi,o=new fi){this.planes=[e,t,i,n,r,o]}set(e,t,i,n,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let n=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],y=r[12],w=r[13],b=r[14],R=r[15];if(n[0].setComponents(l-o,f-d,g-m,R-y).normalize(),n[1].setComponents(l+o,f+d,g+m,R+y).normalize(),n[2].setComponents(l+a,f+h,g+v,R+w).normalize(),n[3].setComponents(l-a,f-h,g-v,R-w).normalize(),i)n[4].setComponents(c,u,p,b).normalize(),n[5].setComponents(l-c,f-u,g-p,R-b).normalize();else if(n[4].setComponents(l-c,f-u,g-p,R-b).normalize(),t===Ii)n[5].setComponents(l+c,f+u,g+p,R+b).normalize();else if(t===ys)n[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(e){Vn.center.set(0,0,0);let t=Rf.distanceTo(e.center);return Vn.radius=.7071067811865476+t,Vn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(eo.x=n.normal.x>0?e.max.x:e.min.x,eo.y=n.normal.y>0?e.max.y:e.min.y,eo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sh=new Ze,bo=class s{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];Sh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new En),i[n].setFromProjectionMatrix(Sh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new En),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};var ti=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mo=new L,So=new L,Eh=new Ze,qs=new Sn,to=new an,Il=new L,wh=new L,$t=class extends Mt{constructor(e=new lt,t=new ti){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Mo.fromBufferAttribute(t,n-1),So.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Mo.distanceTo(So);e.setAttribute("lineDistance",new je(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(n),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;Eh.copy(n).invert(),qs.copy(e.ray).applyMatrix4(Eh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=l){let g=d.getX(v),y=d.getX(v+1),w=io(this,e,qs,c,g,y,v);w&&t.push(w)}if(this.isLineLoop){let v=d.getX(m-1),p=d.getX(f),g=io(this,e,qs,c,v,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=l){let g=io(this,e,qs,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=io(this,e,qs,c,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function io(s,e,t,i,n,r,o){let a=s.geometry.attributes.position;if(Mo.fromBufferAttribute(a,n),So.fromBufferAttribute(a,r),t.distanceSqToSegment(Mo,So,Il,wh)>i)return;Il.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Il);if(!(l<e.near||l>e.far))return{distance:l,point:wh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Th=new L,Rh=new L,Fi=class extends $t{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Th.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Th.distanceTo(Rh);e.setAttribute("lineDistance",new je(i,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nr=class extends pi{constructor(e=[],t=$n,i,n,r,o,a,c,l,d){super(e,t,i,n,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ti=class extends pi{constructor(e,t,i,n,r,o,a,c,l){super(e,t,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends pi{constructor(e,t,i=mi,n,r,o,a=pt,c=pt,l,d=Si,h=1){if(d!==Si&&d!==fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,n,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sr=class extends Ri{constructor(e,t=mi,i=$n,n,r,o=pt,a=pt,c,l=Si){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,n,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rr=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_e=class s extends lt{constructor(e=1,t=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,n,o,2),m("x","z","y",1,-1,e,i,-t,n,o,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(h,2));function m(v,p,g,y,w,b,R,S,x,_,C){let A=b/x,D=R/_,F=b/2,G=R/2,I=S/2,U=x+1,B=_+1,k=0,K=0,H=new L;for(let X=0;X<B;X++){let $=X*D-G;for(let oe=0;oe<U;oe++){let Se=oe*A-F;H[v]=Se*y,H[p]=$*w,H[g]=I,l.push(H.x,H.y,H.z),H[v]=0,H[p]=0,H[g]=S>0?1:-1,d.push(H.x,H.y,H.z),h.push(oe/x),h.push(1-X/_),k+=1}}for(let X=0;X<_;X++)for(let $=0;$<x;$++){let oe=u+$+U*X,Se=u+$+U*(X+1),V=u+($+1)+U*(X+1),ne=u+($+1)+U*X;c.push(oe,Se,ne),c.push(Se,V,ne),K+=6}a.addGroup(f,K,C),f+=K,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var or=class s extends lt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,d=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let f=i+h/t*n;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[u]/e+1)/2,d.y=(o[u+1]/e+1)/2,c.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},we=class s extends lt{constructor(e=1,t=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let d=[],h=[],u=[],f=[],m=0,v=[],p=i/2,g=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function y(){let b=new L,R=new L,S=0,x=(t-e)/i;for(let _=0;_<=r;_++){let C=[],A=_/r,D=A*(t-e)+e;for(let F=0;F<=n;F++){let G=F/n,I=G*c+a,U=Math.sin(I),B=Math.cos(I);R.x=D*U,R.y=-A*i+p,R.z=D*B,h.push(R.x,R.y,R.z),b.set(U,x,B).normalize(),u.push(b.x,b.y,b.z),f.push(G,1-A),C.push(m++)}v.push(C)}for(let _=0;_<n;_++)for(let C=0;C<r;C++){let A=v[C][_],D=v[C+1][_],F=v[C+1][_+1],G=v[C][_+1];(e>0||C!==0)&&(d.push(A,D,G),S+=3),(t>0||C!==r-1)&&(d.push(D,F,G),S+=3)}l.addGroup(g,S,0),g+=S}function w(b){let R=m,S=new Ce,x=new L,_=0,C=b===!0?e:t,A=b===!0?1:-1;for(let F=1;F<=n;F++)h.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),m++;let D=m;for(let F=0;F<=n;F++){let I=F/n*c+a,U=Math.cos(I),B=Math.sin(I);x.x=C*B,x.y=p*A,x.z=C*U,h.push(x.x,x.y,x.z),u.push(0,A,0),S.x=U*.5+.5,S.y=B*.5*A+.5,f.push(S.x,S.y),m++}for(let F=0;F<n;F++){let G=R+F,I=D+F;b===!0?d.push(I,I+1,G):d.push(I+1,I,G),_+=3}l.addGroup(g,_,b===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hn=class s extends we{constructor(e=1,t=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Eo=class s extends lt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],o=[];a(n),l(i),d(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new L,b=new L,R=new L;for(let S=0;S<t.length;S+=3)f(t[S+0],w),f(t[S+1],b),f(t[S+2],R),c(w,b,R,y)}function c(y,w,b,R){let S=R+1,x=[];for(let _=0;_<=S;_++){x[_]=[];let C=y.clone().lerp(b,_/S),A=w.clone().lerp(b,_/S),D=S-_;for(let F=0;F<=D;F++)F===0&&_===S?x[_][F]=C:x[_][F]=C.clone().lerp(A,F/D)}for(let _=0;_<S;_++)for(let C=0;C<2*(S-_)-1;C++){let A=Math.floor(C/2);C%2===0?(u(x[_][A+1]),u(x[_+1][A]),u(x[_][A])):(u(x[_][A+1]),u(x[_+1][A+1]),u(x[_+1][A]))}}function l(y){let w=new L;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(y),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function d(){let y=new L;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let b=p(y)/2/Math.PI+.5,R=g(y)/Math.PI+.5;o.push(b,1-R)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let w=o[y+0],b=o[y+2],R=o[y+4],S=Math.max(w,b,R),x=Math.min(w,b,R);S>.9&&x<.1&&(w<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,w){let b=y*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function m(){let y=new L,w=new L,b=new L,R=new L,S=new Ce,x=new Ce,_=new Ce;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),S.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),_.set(o[A+4],o[A+5]),R.copy(y).add(w).add(b).divideScalar(3);let D=p(R);v(S,A+0,y,D),v(x,A+2,w,D),v(_,A+4,b,D)}}function v(y,w,b,R){R<0&&y.x===1&&(o[w]=y.x-1),b.x===0&&b.z===0&&(o[w]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var wn=class s extends Eo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},gt=class s extends lt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(n),l=a+1,d=c+1,h=e/a,u=t/c,f=[],m=[],v=[],p=[];for(let g=0;g<d;g++){let y=g*u-o;for(let w=0;w<l;w++){let b=w*h-r;m.push(b,-y,0),v.push(0,0,1),p.push(w/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let w=y+l*g,b=y+l*(g+1),R=y+1+l*(g+1),S=y+1+l*g;f.push(w,b,S),f.push(b,R,S)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wn=class s extends lt{constructor(e=.5,t=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],c=[],l=[],d=[],h=e,u=(t-e)/n,f=new L,m=new Ce;for(let v=0;v<=n;v++){for(let p=0;p<=i;p++){let g=r+p/i*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,d.push(m.x,m.y)}h+=u}for(let v=0;v<n;v++){let p=v*(i+1);for(let g=0;g<i;g++){let y=g+p,w=y,b=y+i+1,R=y+i+2,S=y+1;a.push(w,b,S),a.push(b,R,S)}}this.setIndex(a),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vi=class s extends lt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new L,u=new L,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let y=[],w=g/i,b=o+w*a,R=e*Math.cos(b),S=Math.sqrt(e*e-R*R),x=0;g===0&&o===0?x=.5/t:g===i&&c===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let C=_/t,A=n+C*r;h.x=-S*Math.cos(A),h.y=R,h.z=S*Math.sin(A),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(C+x,1-w),y.push(l++)}d.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=d[g][y+1],b=d[g][y],R=d[g+1][y],S=d[g+1][y+1];(g!==0||o>0)&&f.push(w,b,S),(g!==i-1||c<Math.PI)&&f.push(b,R,S)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wi=class s extends lt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],d=[],h=[],u=new L,f=new L,m=new L;for(let v=0;v<=i;v++){let p=o+v/i*a;for(let g=0;g<=n;g++){let y=g/n*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),m.subVectors(f,u).normalize(),d.push(m.x,m.y,m.z),h.push(g/n),h.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=n;p++){let g=(n+1)*v+p-1,y=(n+1)*(v-1)+p-1,w=(n+1)*(v-1)+p,b=(n+1)*v+p;c.push(g,y,b),c.push(y,w,b)}this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function jn(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(Ah(n))n.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Ah(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function hi(s){let e={};for(let t=0;t<s.length;t++){let i=jn(s[t]);for(let n in i)e[n]=i[n]}return e}function Ah(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Af(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Mu={clone:jn,merge:hi},Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jn(e.uniforms),this.uniformsGroups=Af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wo=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},un=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ws=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ta,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},To=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function no(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Tn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let o=0;o!==n;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends Tn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,o=e+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,a=2*t-i;break;case Ul:r=n.length-2,a=t+n[r]-n[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:o=e,c=2*i-t;break;case Ul:o=1,c=i+n[1]-n[0];break;default:o=e-1,c=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,y=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,w=(-1-f)*p+(1.5+f)*v+.5*m,b=f*p-f*v;for(let R=0;R!==a;++R)r[R]=g*o[d+R]+y*o[l+R]+w*o[c+R]+b*o[h+R];return r}},Ao=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=(i-t)/(n-t),h=1-d;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*d;return r}},Co=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Po=class extends Tn{interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let m=(i-t)/(n-t),v=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*m;return r}let u=a*2,f=e-1;for(let m=0;m!==a;++m){let v=o[l+m],p=o[c+m],g=f*u+m*2,y=h[g],w=h[g+1],b=e*u+m*2,R=d[b],S=d[b+1],x=Lf(i,t,y,R,n);r[m]=Su(x,v,w,S,p)}return r}};function Su(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function If(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function Lf(s,e,t,i,n){let r=(s-e)/(n-e);for(let o=0;o<8;o++){let a=Su(r,e,t,i,n)-s;if(Math.abs(a)<1e-10)break;let c=If(r,e,t,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ai=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),no(e.settings)&&(i.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth;break;case Dl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;no(this.settings)&&(Ch(this.settings.inTangents,e),Ch(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;no(this.settings)&&(Ph(this.settings.inTangents,e),Ph(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Be("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(n!==void 0&&qd(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===oo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],d=e[a+1];if(l!==d&&(a!==1||l!==e[0]))if(n)c=!0;else{let h=a*i,u=h-i,f=h+i;for(let m=0;m!==i;++m){let v=t[h+m];if(v!==t[u+m]||v!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,no(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ch(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function Ph(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=xo;var Rn=class extends Ai{constructor(e,t,i){super(e,t,i)}};Rn.prototype.ValueTypeName="bool";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=$s;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Ai{constructor(e,t,i,n){super(e,t,i,n)}};Io.prototype.ValueTypeName="color";var Lo=class extends Ai{constructor(e,t,i,n){super(e,t,i,n)}};Lo.prototype.ValueTypeName="number";var Do=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(n-t),l=e*a;for(let d=l+a;l!==d;l+=4)ot.slerpFlat(r,0,o,l-a,o,l,c);return r}},ar=class extends Ai{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends Ai{constructor(e,t,i){super(e,t,i)}};An.prototype.ValueTypeName="string";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=$s;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Ai{constructor(e,t,i,n){super(e,t,i,n)}};Fo.prototype.ValueTypeName="vector";var No=class{constructor(e,t,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,r===!1&&n.onStart!==void 0&&n.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,n.onProgress!==void 0&&n.onProgress(d,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eu=new No,Uo=class{constructor(e){this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=class extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lr=class extends Ts{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ll=new Ze,Ih=new L,Lh=new L,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new En,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ll,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;e.coordinateSystem===ys||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},so=new L,ro=new ot,Yi=new L,cr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(so,ro,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(so,ro,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bn=new L,Dh=new Ce,Fh=new Ce,Gt=class extends cr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bn.x,bn.y).multiplyScalar(-e/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-e/bn.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Fh),t.subVectors(Fh,Dh)}setViewOffset(e,t,i,n,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zs*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,t-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xn=class extends cr{constructor(e=-1,t=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,o=i+e,a=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bl=class extends Bo{constructor(){super(new Xn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends Ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Bl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hr=class extends Ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Rs=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ms=-90,gs=1,As=class extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Gt(ms,gs,e,t);n.layers=this.layers,this.add(n);let r=new Gt(ms,gs,e,t);r.layers=this.layers,this.add(r);let o=new Gt(ms,gs,e,t);o.layers=this.layers,this.add(o);let a=new Gt(ms,gs,e,t);a.layers=this.layers,this.add(a);let c=new Gt(ms,gs,e,t);c.layers=this.layers,this.add(c);let l=new Gt(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Oo=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pc="\\[\\]\\.:\\/",Df=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Ff="[^"+pc.replace("\\.","")+"]",Nf=/((?:WC+[\/:])*)/.source.replace("WC",mc),Uf=/(WCOD+)?/.source.replace("WCOD",Ff),Bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Hf=new RegExp("^"+Nf+Uf+Bf+Of+"$"),zf=["material","materials","bones","map"],Ol=class{constructor(e,t,i){let n=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(e){let t=Hf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);zf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[n];if(o===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Ol;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var Nh=new Ze,dn=class{constructor(e,t,i=0,n=1/0){this.ray=new Sn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nh),this}intersectObject(e,t=!0,i=[]){return Hl(e,this,i,t),i.sort(Uh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Hl(e[n],this,i,t);return i.sort(Uh),i}};function Uh(s,e){return s.distance-e.distance}function Hl(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Hl(r[o],e,t,!0)}}var Cs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bc=class bc{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};bc.prototype.isMatrix2=!0;var zl=bc;var ur=class extends Fi{constructor(e=10,t=10,i=4473924,n=8947848){i=new Ue(i),n=new Ue(n);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,f=0,m=-a;u<=t;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let v=u===r?i:n;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}let d=new lt;d.setAttribute("position",new je(c,3)),d.setAttribute("color",new je(l,3));let h=new ti({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Yn=class extends ki{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gc(s,e,t,i){let n=kf(i);switch(t){case sc:return s*e;case qo:return s*e/n.components*n.byteLength;case Yo:return s*e/n.components*n.byteLength;case Dn:return s*e*2/n.components*n.byteLength;case Zo:return s*e*2/n.components*n.byteLength;case rc:return s*e*3/n.components*n.byteLength;case Rt:return s*e*4/n.components*n.byteLength;case Ko:return s*e*4/n.components*n.byteLength;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xr:case vr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jo:case Qo:return Math.max(s,16)*Math.max(e,8)/4;case $o:case jo:return Math.max(s,8)*Math.max(e,8)/2;case ea:case ta:case na:case sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ia:case yr:case ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case la:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ha:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ua:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case da:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case fa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case pa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ma:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ga:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case xa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case va:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ya:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _a:case ba:case Ma:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sa:case Ea:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _r:case wa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kf(s){switch(s){case Jt:case ec:return{byteLength:1,components:1};case Ls:case tc:case gi:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case mi:case Vo:case yi:return{byteLength:4,components:1};case ic:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qu(){let s=null,e=!1,t=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Vf(s){let e=new WeakMap;function t(a,c){let l=a.array,d=a.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let d=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];s.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform float backgroundBlurriness;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:Yf,alphatest_fragment:Zf,alphatest_pars_fragment:Kf,aomap_fragment:$f,aomap_pars_fragment:Jf,batching_pars_vertex:jf,batching_vertex:Qf,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:ip,iridescence_fragment:np,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:ap,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:vp,colorspace_fragment:yp,colorspace_pars_fragment:_p,envmap_fragment:bp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:Sp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Np,envmap_vertex:wp,fog_vertex:Tp,fog_pars_vertex:Rp,fog_fragment:Ap,fog_pars_fragment:Cp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Fp,lights_toon_fragment:Up,lights_toon_pars_fragment:Bp,lights_phong_fragment:Op,lights_phong_pars_fragment:Hp,lights_physical_fragment:zp,lights_physical_pars_fragment:kp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Wp,lightprobes_pars_fragment:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Kp,map_fragment:$p,map_pars_fragment:Jp,map_particle_fragment:jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:im,morphcolor_vertex:nm,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:om,normal_fragment_begin:am,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:vm,premultiplied_alpha_fragment:ym,project_vertex:_m,dithering_fragment:bm,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Rm,shadowmask_pars_fragment:Am,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Fm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:Bm,transmission_pars_fragment:Om,uv_pars_fragment:Hm,uv_pars_vertex:zm,uv_vertex:km,worldpos_vertex:Gm,background_vert:Vm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Zm,depth_vert:Km,depth_frag:$m,distance_vert:Jm,distance_frag:jm,equirect_vert:Qm,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:i0,meshbasic_vert:n0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:v0,shadow_vert:y0,shadow_frag:_0,sprite_vert:b0,sprite_frag:M0},Me={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Ji={basic:{uniforms:hi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:hi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:hi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:hi([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:hi([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:hi([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:hi([Me.points,Me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:hi([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:hi([Me.common,Me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:hi([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:hi([Me.sprite,Me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:hi([Me.common,Me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:hi([Me.lights,Me.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ji.physical={uniforms:hi([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Aa={r:0,b:0,g:0},S0=new Ze,Yu=new Oe;Yu.set(-1,0,0,0,1,0,0,0,1);function E0(s,e,t,i,n,r){let o=new Ue(0),a=n===!0?0:1,c,l,d=null,h=0,u=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let b=y.backgroundBlurriness>0;w=e.get(w,b)}return w}function m(y){let w=!1,b=f(y);b===null?p(o,a):b&&b.isColor&&(p(b,1),w=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,w){let b=f(w);b&&b.isCubeTexture?(l===void 0&&(l=new W(new _e(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:jn(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yu),l.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,(d!==b||h!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=b,h=b.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new W(new gt(2,2),new Nt({name:"BackgroundMaterial",uniforms:jn(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=b,h=b.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,w){y.getRGB(Aa,fc(s)),t.buffers.color.setClear(Aa.r,Aa.g,Aa.b,w,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:v,dispose:g}}function w0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,o=!1;function a(D,F,G,I,U){let B=!1,k=h(D,I,G,F);r!==k&&(r=k,l(r.object)),B=f(D,I,G,U),B&&m(D,I,G,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(D,F,G,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function d(D){return s.deleteVertexArray(D)}function h(D,F,G,I){let U=I.wireframe===!0,B=i[F.id];B===void 0&&(B={},i[F.id]=B);let k=D.isInstancedMesh===!0?D.id:0,K=B[k];K===void 0&&(K={},B[k]=K);let H=K[G.id];H===void 0&&(H={},K[G.id]=H);let X=H[U];return X===void 0&&(X=u(c()),H[U]=X),X}function u(D){let F=[],G=[],I=[];for(let U=0;U<t;U++)F[U]=0,G[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,F,G,I){let U=r.attributes,B=F.attributes,k=0,K=G.getAttributes();for(let H in K)if(K[H].location>=0){let $=U[H],oe=B[H];if(oe===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor)),$===void 0||$.attribute!==oe||oe&&$.data!==oe.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function m(D,F,G,I){let U={},B=F.attributes,k=0,K=G.getAttributes();for(let H in K)if(K[H].location>=0){let $=B[H];$===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let oe={};oe.attribute=$,$&&$.data&&(oe.data=$.data),U[H]=oe,k++}r.attributes=U,r.attributesNum=k,r.index=I}function v(){let D=r.newAttributes;for(let F=0,G=D.length;F<G;F++)D[F]=0}function p(D){g(D,0)}function g(D,F){let G=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;G[D]=1,I[D]===0&&(s.enableVertexAttribArray(D),I[D]=1),U[D]!==F&&(s.vertexAttribDivisor(D,F),U[D]=F)}function y(){let D=r.newAttributes,F=r.enabledAttributes;for(let G=0,I=F.length;G<I;G++)F[G]!==D[G]&&(s.disableVertexAttribArray(G),F[G]=0)}function w(D,F,G,I,U,B,k){k===!0?s.vertexAttribIPointer(D,F,G,U,B):s.vertexAttribPointer(D,F,G,I,U,B)}function b(D,F,G,I){v();let U=I.attributes,B=G.getAttributes(),k=F.defaultAttributeValues;for(let K in B){let H=B[K];if(H.location>=0){let X=U[K];if(X===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let $=X.normalized,oe=X.itemSize,Se=e.get(X);if(Se===void 0)continue;let V=Se.buffer,ne=Se.type,ce=Se.bytesPerElement,ve=ne===s.INT||ne===s.UNSIGNED_INT||X.gpuType===Vo;if(X.isInterleavedBufferAttribute){let se=X.data,le=se.isInterleavedBuffer===!0?se.stride:se.itemSize,We=X.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Pe=0;Pe<H.locationSize;Pe++)g(H.location+Pe,se.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Pe=0;Pe<H.locationSize;Pe++)p(H.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,V);for(let Pe=0;Pe<H.locationSize;Pe++)w(H.location+Pe,oe/H.locationSize,ne,$,le*ce,(We+oe/H.locationSize*Pe)*ce,ve)}else{if(X.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)g(H.location+se,X.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let se=0;se<H.locationSize;se++)p(H.location+se);s.bindBuffer(s.ARRAY_BUFFER,V);for(let se=0;se<H.locationSize;se++)w(H.location+se,oe/H.locationSize,ne,$,oe*ce,oe/H.locationSize*se*ce,ve)}}else if(k!==void 0){let $=k[K];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(H.location,$);break;case 3:s.vertexAttrib3fv(H.location,$);break;case 4:s.vertexAttrib4fv(H.location,$);break;default:s.vertexAttrib1fv(H.location,$)}}}}y()}function R(){C();for(let D in i){let F=i[D];for(let G in F){let I=F[G];for(let U in I){let B=I[U];for(let k in B)d(B[k].object),delete B[k];delete I[U]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let G in F){let I=F[G];for(let U in I){let B=I[U];for(let k in B)d(B[k].object),delete B[k];delete I[U]}}delete i[D.id]}function x(D){for(let F in i){let G=i[F];for(let I in G){let U=G[I];if(U[D.id]===void 0)continue;let B=U[D.id];for(let k in B)d(B[k].object),delete B[k];delete U[D.id]}}}function _(D){for(let F in i){let G=i[F],I=D.isInstancedMesh===!0?D.id:0,U=G[I];if(U!==void 0){for(let B in U){let k=U[B];for(let K in k)d(k[K].object),delete k[K];delete U[B]}delete G[I],Object.keys(G).length===0&&delete i[F]}}}function C(){A(),o=!0,r!==n&&(r=n,l(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function T0(s,e,t){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,d){d!==0&&(s.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function a(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];t.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function R0(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==Rt&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Jt&&x!==yi&&!_&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(Fe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:R,samples:S}}function A0(s){let e=this,t=null,i=0,n=!1,r=!1,o=new fi,a=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,g=s.get(h);if(!n||m===null||m.length===0||r&&!p)r?d(null):l();else{let y=r?0:i,w=y*4,b=g.clippingState||null;c.value=b,b=d(m,u,w,f);for(let R=0;R!==w;++R)b[R]=t[R];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,m){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=c.value,m!==!0||p===null){let g=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,b=f;w!==v;++w,b+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Er=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new nr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _e(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Zn});r.uniforms.tEquirect.value=t;let o=new W(n,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=mt),new As(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(r)}},wu=256,C0=3,P0=20,Zu=256,Ku=16,I0=3,L0=new L,D0=new Ue,Ns=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new As(1,10,null),this._boxMesh=new W(new _e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:o=256,position:a=L0}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(D0));let p=new As(i,n,d);return p.position.copy(a),p.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wu,uc(e))}_fromTexture(e,t){e.mapping===$n||e.mapping===Is?this._setSize(e.image.length===0?wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Tu(e,!1,!1),i=Math.log2(e)-C0;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$n||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ru()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F0(),this._integrationMaterial=N0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ku);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-I0)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Zu*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(r,0,i)}};function Tu(s,e,t){return new Er(s,{minFilter:Xi,generateMipmaps:e,type:gi,colorSpace:Zi,depthBuffer:t})}function wr(s,e,t){return new Nt({name:s,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:ii,blending:Zn,depthTest:!1,depthWrite:!1})}function F0(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function N0(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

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
	`)}function U0(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P0}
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
	`)}function Ru(){return wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(){return wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function B0(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===zo||f===ko)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Er(m.height);return v.fromEquirectangularTexture(s,u),e.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===zo||f===ko,v=f===$n||f===Is;if(m||v){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ns(s)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new Ns(s)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function a(u,f){return f===zo?u.mapping=$n:f===ko&&(u.mapping=Is),u}function c(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function O0(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Ys("WebGLRenderer: "+i+" extension not supported."),n}}}function H0(s,e,t,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function d(m){let v=m.attributes;for(let p in v)e.update(v[p],s.ARRAY_BUFFER)}function h(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,w=p.count>=65535?ir:tr,b=new w(Math.ceil(y/3)*6,1),R=b.array;if(v!==null){let x=v.array;g=v.version;for(let _=0,C=0;_<y;_+=3){let A=x[_+0],D=x[_+1],F=x[_+2];R[C++]=A,R[C++]=D,R[C++]=D,R[C++]=F,R[C++]=F,R[C++]=A}}else{g=p.version;for(let x=0,_=0;x<y;x+=3){let C=x+0,A=x+1,D=x+2;R[_++]=C,R[_++]=A,R[_++]=A,R[_++]=D,R[_++]=D,R[_++]=C}}b.version=g;let S=r.get(m);S&&e.remove(S),r.set(m,b)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in n){let v=n[m].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:f}}function z0(s,e,t){let i;function n(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){s.drawElements(i,u,r,h*o),t.update(u,i,1)}function l(h,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,h*o,f),t.update(u,i,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function k0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function G0(s,e,t){let i=new WeakMap,n=new ht;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(a);if(u===void 0||u.count!==h){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*R*4*h),x=new Qs(S,b,R,h);x.type=yi,x.needsUpdate=!0;let _=w*4;for(let A=0;A<h;A++){let D=p[A],F=g[A],G=y[A],I=b*R*4*A;for(let U=0;U<D.count;U++){let B=U*_;f===!0&&(n.fromBufferAttribute(D,U),S[I+B+0]=n.x,S[I+B+1]=n.y,S[I+B+2]=n.z,S[I+B+3]=0),m===!0&&(n.fromBufferAttribute(F,U),S[I+B+4]=n.x,S[I+B+5]=n.y,S[I+B+6]=n.z,S[I+B+7]=0),v===!0&&(n.fromBufferAttribute(G,U),S[I+B+8]=n.x,S[I+B+9]=n.y,S[I+B+10]=n.z,S[I+B+11]=G.itemSize===4?n.w:1)}}u={count:h,texture:x,size:new Ce(b,R)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function V0(s,e,t,i,n){let r=new WeakMap;function o(l){let d=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function a(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var W0={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[fr]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function X0(s,e,t,i,n,r){let o=new Lt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,d=new lt;d.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new je([0,2,0,0,2,0],2));let h=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new W(d,h),f=new Xn(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,y=null,w=[],b=!1;this.setSize=function(R,S){o.setSize(R,S),a!==null&&a.setSize(R,S),c!==null&&c.setSize(R,S);for(let x=0;x<w.length;x++){let _=w[x];_.setSize&&_.setSize(R,S)}},this.setEffects=function(R){w=R,b=w.length>0&&w[0].isRenderPass===!0;let S=o.width,x=o.height;w.length>0&&a===null&&(a=new Lt(S,x,{type:gi,depthBuffer:!1,stencilBuffer:!1}),c=new Lt(S,x,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let _=n===!0&&w.some(C=>C.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&l===null&&(l=new Ri(S,x),r===!0&&(l.format=fn,l.type=Jn)),o.dispose(),o.depthTexture=_?l:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let C=0;C<w.length;C++){let A=w[C];A.setSize&&A.setSize(S,x),_&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(R,S){if(p||R.toneMapping===vi&&w.length===0)return!1;if(y=S,S!==null){let x=S.width,_=S.height;(o.width!==x||o.height!==_)&&this.setSize(x,_)}return b===!1&&R.setRenderTarget(o),g=R.toneMapping,R.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(R,S){R.toneMapping=g,p=!0;let x=o,_=a;for(let C=0;C<w.length;C++){let A=w[C];A.enabled!==!1&&(A.render(R,_,x,S),A.needsSwap!==!1&&(x=_,_=_===a?c:a))}if(m!==R.outputColorSpace||v!==R.toneMapping){m=R.outputColorSpace,v=R.toneMapping,h.defines={},st.getTransfer(m)===dt&&(h.defines.SRGB_TRANSFER="");let C=W0[v];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(y),R.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var $u=new pi,Ju=new Ri(1,1),ju=new sr(1),Qu=new Qs,ed=new _o,td=new nr,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function Us(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Cu[n];if(r===void 0&&(r=new Float32Array(n),Cu[n]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Ia(s,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function q0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function Z0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function K0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function $0(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Du.set(i),s.uniformMatrix2fv(this.addr,!1,Du),Wt(t,i)}}function J0(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Lu.set(i),s.uniformMatrix3fv(this.addr,!1,Lu),Wt(t,i)}}function j0(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Iu.set(i),s.uniformMatrix4fv(this.addr,!1,Iu),Wt(t,i)}}function Q0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function eg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function ig(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function ng(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function rg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function og(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function La(s){return s.version===0&&(s.compareFunction=lc,s.needsUpdate=!0),s}function ag(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=La(Ju):r=$u,t.setTexture2D(e||r,n)}function lg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ed,n)}function cg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=La(ju):r=td,t.setTextureCube(e||r,n)}function hg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Qu,n)}function ug(s){switch(s){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return K0;case 35674:return $0;case 35675:return J0;case 35676:return j0;case 5124:case 35670:return Q0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ig;case 5125:return ng;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function dg(s,e){s.uniform1fv(this.addr,e)}function fg(s,e){let t=Us(e,this.size,2);s.uniform2fv(this.addr,t)}function pg(s,e){let t=Us(e,this.size,3);s.uniform3fv(this.addr,t)}function mg(s,e){let t=Us(e,this.size,4);s.uniform4fv(this.addr,t)}function gg(s,e){let t=Us(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function xg(s,e){let t=Us(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function vg(s,e){let t=Us(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function yg(s,e){s.uniform1iv(this.addr,e)}function _g(s,e){s.uniform2iv(this.addr,e)}function bg(s,e){s.uniform3iv(this.addr,e)}function Mg(s,e){s.uniform4iv(this.addr,e)}function Sg(s,e){s.uniform1uiv(this.addr,e)}function Eg(s,e){s.uniform2uiv(this.addr,e)}function wg(s,e){s.uniform3uiv(this.addr,e)}function Tg(s,e){s.uniform4uiv(this.addr,e)}function Rg(s,e,t){let i=this.cache,n=e.length,r=Ia(t,n);Vt(i,r)||(s.uniform1iv(this.addr,r),Wt(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=La(Ju):o=$u;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,r[a])}function Ag(s,e,t){let i=this.cache,n=e.length,r=Ia(t,n);Vt(i,r)||(s.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||ed,r[o])}function Cg(s,e,t){let i=this.cache,n=e.length,r=Ia(t,n);Vt(i,r)||(s.uniform1iv(this.addr,r),Wt(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=La(ju):o=td;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,r[a])}function Pg(s,e,t){let i=this.cache,n=e.length,r=Ia(t,n);Vt(i,r)||(s.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Qu,r[o])}function Ig(s){switch(s){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return _g;case 35668:case 35672:return bg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return Eg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}var Ec=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ug(t.type)}},wc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ig(t.type)}},Tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(e,t[a.id],i)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Fu(s,e){s.seq.push(e),s.map[e.id]=e}function Lg(s,e,t){let i=s.name,n=i.length;for(Mc.lastIndex=0;;){let r=Mc.exec(i),o=Mc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Fu(t,l===void 0?new Ec(a,s,e):new wc(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Tc(a),Fu(t,h)),t=h}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Lg(a,c,this)}let n=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let o=e[n];o.id in t&&i.push(o)}return i}};function Nu(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Dg=37297,Fg=0;function Ng(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Uu=new Oe;function Ug(s){st._getMatrix(Uu,st.workingColorSpace,s);let e=`mat3( ${Uu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case Js:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bu(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ng(s.getShaderSource(e),a)}else return r}function Bg(s,e){let t=Ug(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Og={[Yl]:"Linear",[Zl]:"Reinhard",[Kl]:"Cineon",[$l]:"ACESFilmic",[fr]:"AgX",[jl]:"Neutral",[Jl]:"Custom"};function Hg(s,e){let t=Og[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ca=new L;function zg(){st.getLuminanceCoefficients(Ca);let s=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Gg(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Vg(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Sr(s){return s!==""}function Ou(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(s){return s.replace(Wg,Xg)}function Xg(s,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rc(t)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(s){return s.replace(qg,Yg)}function Yg(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ku(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zg={[dr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Kg(s){return Zg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[Is]:"ENVMAP_MODE_REFRACTION"};function Jg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jg={[ql]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function Qg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":jg[s.combine]||"ENVMAP_BLENDING_NONE"}function ex(s,e,t,i){let n=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Kg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Jg(t),h=Qg(t),u=kg(t),f=Gg(r),m=n.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(v=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Je.tonemapping_pars_fragment:"",t.toneMapping!==vi?Hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Bg("linearToOutputTexel",t.outputColorSpace),zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),o=Rc(o),o=Ou(o,t),o=Hu(o,t),a=Rc(a),a=Ou(a,t),a=Hu(a,t),o=zu(o),a=zu(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===br?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===br?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+o,w=g+p+a,b=Nu(n,n.VERTEX_SHADER,y),R=Nu(n,n.FRAGMENT_SHADER,w);n.attachShader(m,b),n.attachShader(m,R),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(A){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(m)||"",F=n.getShaderInfoLog(b)||"",G=n.getShaderInfoLog(R)||"",I=D.trim(),U=F.trim(),B=G.trim(),k=!0,K=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,b,R);else{let H=Bu(n,b,"vertex"),X=Bu(n,R,"fragment");Be("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+H+`
`+X)}else I!==""?Fe("WebGLProgram: Program Info Log:",I):(U===""||B==="")&&(K=!1);K&&(A.diagnostics={runnable:k,programLog:I,vertexShader:{log:U,prefix:v},fragmentShader:{log:B,prefix:p}})}n.deleteShader(b),n.deleteShader(R),x=new Fs(n,m),_=Vg(n,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,Dg)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=R,this}var tx=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Cc(e),t.set(e,i)),i}},Cc=class{constructor(e){this.id=tx++,this.code=e,this.usedTimes=0}};function ix(s){return s===Dn||s===yr||s===_r}function nx(s,e,t,i,n,r){let o=new Ss,a=new Ac,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,_,C,A,D,F){let G=A.fog,I=D.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||U,B),K=u[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=X!==void 0?X.length:0,oe=0;I.morphAttributes.position!==void 0&&(oe=1),I.morphAttributes.normal!==void 0&&(oe=2),I.morphAttributes.color!==void 0&&(oe=3);let Se,V,ne,ce;if(K){let be=Ji[K];Se=be.vertexShader,V=be.fragmentShader}else{Se=x.vertexShader,V=x.fragmentShader;let be=a.getVertexShaderStage(x),ft=a.getFragmentShaderStage(x);a.update(x,be,ft),ne=be.id,ce=ft.id}let ve=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),le=D.isInstancedMesh===!0,We=D.isBatchedMesh===!0,Pe=!!x.map,Xe=!!x.matcap,Ke=!!k,Ve=Ke&&k.isPMREMTexture===!0,It=!!x.aoMap,qe=!!x.lightMap,Qe=!!x.bumpMap&&x.wireframe===!1,rt=!!x.normalMap,si=!!x.displacementMap,xt=!!x.emissiveMap,zt=!!x.metalnessMap,Qt=!!x.roughnessMap,Bt=x.anisotropy>0,z=x.clearcoat>0,St=x.diffuseRoughness>0,vt=x.dispersion>0,wt=x.retroreflectivity>0,ye=x.iridescence>0,kt=x.sheen>0,Ne=x.transmission>0,ke=Bt&&!!x.anisotropyMap,P=z&&!!x.clearcoatMap,M=z&&!!x.clearcoatNormalMap,Y=z&&!!x.clearcoatRoughnessMap,re=St&&!!x.diffuseRoughnessMap,ie=ye&&!!x.iridescenceMap,ue=ye&&!!x.iridescenceThicknessMap,ge=kt&&!!x.sheenColorMap,Q=kt&&!!x.sheenRoughnessMap,ee=!!x.specularMap,fe=!!x.specularColorMap,N=!!x.specularIntensityMap,te=Ne&&!!x.transmissionMap,j=Ne&&!!x.thicknessMap,pe=!!x.gradientMap,he=!!x.alphaMap,de=x.alphaTest>0,Le=!!x.alphaHash,$e=!!x.extensions,ae=vi;x.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(ae=s.toneMapping);let De=Ve?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ye={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:V,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:We,batchingColor:We&&D._colorsTexture!==null,instancing:le,instancingColor:le&&D.instanceColor!==null,instancingMorph:le&&D.morphTexture!==null,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:Xe,envMap:Ke,envMapMode:Ke&&k.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?De.length-1:null,envMapSize:Ve?De[0].width:null,aoMap:It,lightMap:qe,bumpMap:Qe,normalMap:rt,displacementMap:si,emissiveMap:xt,normalMapObjectSpace:rt&&x.normalMapType===au,normalMapTangentSpace:rt&&x.normalMapType===Ra,packedNormalMap:rt&&x.normalMapType===Ra&&ix(x.normalMap.format),metalnessMap:zt,roughnessMap:Qt,anisotropy:Bt,anisotropyMap:ke,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:Y,diffuseRoughness:St,diffuseRoughnessMap:re,dispersion:vt,retroreflection:wt,iridescence:ye,iridescenceMap:ie,iridescenceThicknessMap:ue,sheen:kt,sheenColorMap:ge,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:fe,specularIntensityMap:N,transmission:Ne,transmissionMap:te,thicknessMap:j,gradientMap:pe,opaque:x.transparent===!1&&x.blending===In&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Le,combine:x.combine,mapUv:Pe&&f(x.map.channel),aoMapUv:It&&f(x.aoMap.channel),lightMapUv:qe&&f(x.lightMap.channel),bumpMapUv:Qe&&f(x.bumpMap.channel),normalMapUv:rt&&f(x.normalMap.channel),displacementMapUv:si&&f(x.displacementMap.channel),emissiveMapUv:xt&&f(x.emissiveMap.channel),metalnessMapUv:zt&&f(x.metalnessMap.channel),roughnessMapUv:Qt&&f(x.roughnessMap.channel),anisotropyMapUv:ke&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:fe&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:he&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(rt||Bt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Pe||he),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:oe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:F.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:xt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ut,flipSided:x.side===ii,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function v(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)_.push(C),_.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(_,x),g(_,x),_.push(s.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function p(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let _=u[x.type],C;if(_){let A=Ji[_];C=Mu.clone(A.uniforms)}else C=x.uniforms;return C}function w(x,_){let C=d.get(_);return C!==void 0?++C.usedTimes:(C=new ex(s,_,x,n),l.push(C),d.set(_,C)),C}function b(x){if(--x.usedTimes===0){let _=l.indexOf(x);l[_]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:R,programs:l,dispose:S}}function sx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function rx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Gu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vu(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,v,p,g){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=p,y.group=g),e++,y}function c(u,f,m,v,p,g,y){y.reversedDepth===!0&&(p=-p);let w=a(u,f,m,v,p,g);m.transmission>0?i.push(w):m.transparent===!0?n.push(w):t.push(w)}function l(u,f,m,v,p,g){let y=a(u,f,m,v,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?n.unshift(y):t.unshift(y)}function d(u,f){t.length>1&&t.sort(u||rx),i.length>1&&i.sort(f||Gu),n.length>1&&n.sort(f||Gu)}function h(){for(let u=e,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:h,sort:d}}function ox(){let s=new WeakMap;function e(i,n){let r=s.get(i),o;return r===void 0?(o=new Vu,s.set(i,[o])):n>=r.length?(o=new Vu,r.push(o)):o=r[n],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ax(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function lx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var cx=0;function hx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ux(s){let e=new ax,t=lx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let n=new L,r=new Ze,o=new Ze;function a(l){let d=0,h=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,y=0,w=0,b=0,R=0,S=0,x=0,_=0,C=0,A=0;l.sort(hx);for(let F=0,G=l.length;F<G;F++){let I=l[F],U=I.color,B=I.intensity,k=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Dn?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=U.r*B,h+=U.g*B,u+=U.b*B;else if(I.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(I.sh.coefficients[H],B);A++}else if(I.isSunLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=K;let oe=X.getViewportCount();for(let Se=0;Se<oe;Se++)i.sunShadowMatrix[v+Se]=X.getMatrix(Se),i.sunShadowCascade[v+Se]=X._cascadeData[Se];v+=oe,m++}i.sun[f]=H,f++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=I.shadow.matrix,R++}i.directional[p]=H,p++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(U).multiplyScalar(B),H.distance=k,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,i.spot[y]=H;let X=I.shadow;if(I.map&&(i.spotLightMap[_]=I.map,_++,X.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[y]=X.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=K,x++}y++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(U).multiplyScalar(B),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=H,w++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(B),H.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[b]=H,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let D=i.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==w||D.hemiLength!==b||D.numSunShadows!==m||D.numDirectionalShadows!==R||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==_||D.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+_-C,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,D.sunLength=f,D.directionalLength=p,D.pointLength=g,D.spotLength=y,D.rectAreaLength=w,D.hemiLength=b,D.numSunShadows=m,D.numDirectionalShadows=R,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=_,D.numLightProbes=A,i.version=cx++)}function c(l,d){let h=0,u=0,f=0,m=0,v=0,p=0,g=d.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let b=l[y];if(b.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(g),u++}else if(b.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function Wu(s){let e=new ux(s),t=[],i=[],n=[];function r(h){d.camera=h,t.length=0,i.length=0,n.length=0}function o(h){h.isLightProbeGrid?n.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),n.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function dx(s){let e=new WeakMap;function t(n,r=0){let o=e.get(n),a;return o===void 0?(a=new Wu(s),e.set(n,[a])):r>=o.length?(a=new Wu(s),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`,mx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],gx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Xu=new Ze,Mr=new L,Sc=new L;function xx(s,e,t){let i=new En,n=new Ce,r=new Ce,o=new ht,a=new ws,c=new To,l={},d=t.maxTextureSize,h={[Ki]:ii,[ii]:Ki,[Ut]:Ut},u=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:fx,fragmentShader:px}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new W(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let g=this.type;this.render=function(S,x,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Hh&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Zn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=g!==this.type;G&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=S.length;I<U;I++){let B=S[I],k=B.shadow;if(k===void 0){Fe("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let K=k.getFrameExtents();n.multiply(K),r.copy(k.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/K.x),n.x=r.x*K.x,k.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/K.y),n.y=r.y*K.y,k.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ps){if(B.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Lt(n.x,n.y,{format:Dn,type:gi,minFilter:mt,magFilter:mt,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new Ri(n.x,n.y,yi),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Si,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pt,k.map.depthTexture.magFilter=pt}else B.isPointLight?(k.map=new Er(n.x),k.map.depthTexture=new sr(n.x,mi)):(k.map=new Lt(n.x,n.y),k.map.depthTexture=new Ri(n.x,n.y,mi)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Si,this.type===dr?(k.map.depthTexture.compareFunction=H?ac:oc,k.map.depthTexture.minFilter=mt,k.map.depthTexture.magFilter=mt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pt,k.map.depthTexture.magFilter=pt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let X=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,_);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let oe=0;oe<X;oe++){let Se=k.getCamera(oe);if(B.isPointLight){let V=k.camera,ne=k.matrix,ce=B.distance||V.far;ce!==V.far&&(V.far=ce,V.updateProjectionMatrix()),Mr.setFromMatrixPosition(B.matrixWorld),V.position.copy(Mr),Sc.copy(V.position),Sc.add(mx[oe]),V.up.copy(gx[oe]),V.lookAt(Sc),V.updateMatrixWorld(),ne.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Xu.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Xu,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,oe),s.clear();else{oe===0&&(s.setRenderTarget(k.map),s.clear());let V=k.getViewport(oe);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),F.viewport(o)}i=k.getFrustum(oe),b(x,_,Se,B,$,this.type)}k.isPointLightShadow!==!0&&this.type===Ps&&y(k,_),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(C,A,D)};function y(S,x){let _=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Lt(n.x,n.y,{format:Dn,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,_,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,_,f,v,null)}function w(S,x,_,C){let A=null,D=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=_.isPointLight===!0?c:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=A.uuid,G=x.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let U=I[G];U===void 0&&(U=A.clone(),I[G]=U,x.addEventListener("dispose",R)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Ps?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=s.properties.get(A);F.light=_}return A}function b(S,x,_,C,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ps)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let I=e.update(S),U=S.material;if(Array.isArray(U)){let B=I.groups;for(let k=0,K=B.length;k<K;k++){let H=B[k],X=U[H.materialIndex];if(X&&X.visible){let $=w(S,X,C,D);S.onBeforeShadow(s,S,x,_,I,$,H),s.renderBufferDirect(_,null,I,$,S,H),S.onAfterShadow(s,S,x,_,I,$,H)}}}else if(U.visible){let B=w(S,U,C,D);S.onBeforeShadow(s,S,x,_,I,B,null),s.renderBufferDirect(_,null,I,B,S,null),S.onAfterShadow(s,S,x,_,I,B,null)}}let G=S.children;for(let I=0,U=G.length;I<U;I++)b(G[I],x,_,C,A,D)}function R(S){S.target.removeEventListener("dispose",R);for(let _ in l){let C=l[_],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function vx(s,e){function t(){let N=!1,te=new ht,j=null,pe=new ht(0,0,0,0);return{setMask:function(he){j!==he&&!N&&(s.colorMask(he,he,he,he),j=he)},setLocked:function(he){N=he},setClear:function(he,de,Le,$e,ae){ae===!0&&(he*=$e,de*=$e,Le*=$e),te.set(he,de,Le,$e),pe.equals(te)===!1&&(s.clearColor(he,de,Le,$e),pe.copy(te))},reset:function(){N=!1,j=null,pe.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,j=null,pe=null,he=null;return{setReversed:function(de){if(te!==de){let Le=e.get("EXT_clip_control");de?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),te=de;let $e=he;he=null,this.setClear($e)}},getReversed:function(){return te},setTest:function(de){de?se(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(de){j!==de&&!N&&(s.depthMask(de),j=de)},setFunc:function(de){if(te&&(de=vu[de]),pe!==de){switch(de){case lo:s.depthFunc(s.NEVER);break;case co:s.depthFunc(s.ALWAYS);break;case ho:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case uo:s.depthFunc(s.EQUAL);break;case fo:s.depthFunc(s.GEQUAL);break;case po:s.depthFunc(s.GREATER);break;case mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=de}},setLocked:function(de){N=de},setClear:function(de){he!==de&&(he=de,te&&(de=1-de),s.clearDepth(de))},reset:function(){N=!1,j=null,pe=null,he=null,te=!1}}}function n(){let N=!1,te=null,j=null,pe=null,he=null,de=null,Le=null,$e=null,ae=null;return{setTest:function(De){N||(De?se(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(De){te!==De&&!N&&(s.stencilMask(De),te=De)},setFunc:function(De,Ye,be){(j!==De||pe!==Ye||he!==be)&&(s.stencilFunc(De,Ye,be),j=De,pe=Ye,he=be)},setOp:function(De,Ye,be){(de!==De||Le!==Ye||$e!==be)&&(s.stencilOp(De,Ye,be),de=De,Le=Ye,$e=be)},setLocked:function(De){N=De},setClear:function(De){ae!==De&&(s.clearStencil(De),ae=De)},reset:function(){N=!1,te=null,j=null,pe=null,he=null,de=null,Le=null,$e=null,ae=null}}}let r=new t,o=new i,a=new n,c={},l=new WeakMap,d={},h={},u={},f=new WeakMap,m=[],v=null,p=!1,g=null,y=null,w=null,b=null,R=null,S=null,x=null,_=new Ue(0,0,0),C=0,A=!1,D=null,F=null,G=null,I=null,U=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=K>=2);let X=null,$={},oe=s.getParameter(s.SCISSOR_BOX),Se=s.getParameter(s.VIEWPORT),V=new ht().fromArray(oe),ne=new ht().fromArray(Se);function ce(N,te,j,pe){let he=new Uint8Array(4),de=s.createTexture();s.bindTexture(N,de),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<j;Le++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(te+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return de}let ve={};ve[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(s.DEPTH_TEST),o.setFunc(vs),Qe(!1),rt(kl),se(s.CULL_FACE),It(Zn);function se(N){d[N]!==!0&&(s.enable(N),d[N]=!0)}function le(N){d[N]!==!1&&(s.disable(N),d[N]=!1)}function We(N,te){return u[N]!==te?(s.bindFramebuffer(N,te),u[N]=te,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=te),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=te),!0):!1}function Pe(N,te){let j=m,pe=!1;if(N){j=f.get(te),j===void 0&&(j=[],f.set(te,j));let he=N.textures;if(j.length!==he.length||j[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Le=he.length;de<Le;de++)j[de]=s.COLOR_ATTACHMENT0+de;j.length=he.length,pe=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,pe=!0);pe&&s.drawBuffers(j)}function Xe(N){return v!==N?(s.useProgram(N),v=N,!0):!1}let Ke={[Kn]:s.FUNC_ADD,[kh]:s.FUNC_SUBTRACT,[Gh]:s.FUNC_REVERSE_SUBTRACT};Ke[Vh]=s.MIN,Ke[Wh]=s.MAX;let Ve={[Xh]:s.ZERO,[qh]:s.ONE,[Yh]:s.SRC_COLOR,[Wl]:s.SRC_ALPHA,[Qh]:s.SRC_ALPHA_SATURATE,[Jh]:s.DST_COLOR,[Kh]:s.DST_ALPHA,[Zh]:s.ONE_MINUS_SRC_COLOR,[Xl]:s.ONE_MINUS_SRC_ALPHA,[jh]:s.ONE_MINUS_DST_COLOR,[$h]:s.ONE_MINUS_DST_ALPHA,[eu]:s.CONSTANT_COLOR,[tu]:s.ONE_MINUS_CONSTANT_COLOR,[iu]:s.CONSTANT_ALPHA,[nu]:s.ONE_MINUS_CONSTANT_ALPHA};function It(N,te,j,pe,he,de,Le,$e,ae,De){if(N===Zn){p===!0&&(le(s.BLEND),p=!1);return}if(p===!1&&(se(s.BLEND),p=!0),N!==zh){if(N!==g||De!==A){if((y!==Kn||R!==Kn)&&(s.blendEquation(s.FUNC_ADD),y=Kn,R=Kn),De)switch(N){case In:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ln:s.blendFunc(s.ONE,s.ONE);break;case Gl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case In:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ln:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gl:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}w=null,b=null,S=null,x=null,_.set(0,0,0),C=0,g=N,A=De}return}he=he||te,de=de||j,Le=Le||pe,(te!==y||he!==R)&&(s.blendEquationSeparate(Ke[te],Ke[he]),y=te,R=he),(j!==w||pe!==b||de!==S||Le!==x)&&(s.blendFuncSeparate(Ve[j],Ve[pe],Ve[de],Ve[Le]),w=j,b=pe,S=de,x=Le),($e.equals(_)===!1||ae!==C)&&(s.blendColor($e.r,$e.g,$e.b,ae),_.copy($e),C=ae),g=N,A=!1}function qe(N,te){N.side===Ut?le(s.CULL_FACE):se(s.CULL_FACE);let j=N.side===ii;te&&(j=!j),Qe(j),N.blending===In&&N.transparent===!1?It(Zn):It(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let pe=N.stencilWrite;a.setTest(pe),pe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(N){D!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),D=N)}function rt(N){N!==Bh?(se(s.CULL_FACE),N!==F&&(N===kl?s.cullFace(s.BACK):N===Oh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),F=N}function si(N){N!==G&&(k&&s.lineWidth(N),G=N)}function xt(N,te,j){N?(se(s.POLYGON_OFFSET_FILL),(I!==te||U!==j)&&(I=te,U=j,o.getReversed()&&(te=-te,j=-j),s.polygonOffset(te,j))):le(s.POLYGON_OFFSET_FILL)}function zt(N){N?se(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function Qt(N){N===void 0&&(N=s.TEXTURE0+B-1),X!==N&&(s.activeTexture(N),X=N)}function Bt(N,te,j){j===void 0&&(X===null?j=s.TEXTURE0+B-1:j=X);let pe=$[j];pe===void 0&&(pe={type:void 0,texture:void 0},$[j]=pe),(pe.type!==N||pe.texture!==te)&&(X!==j&&(s.activeTexture(j),X=j),s.bindTexture(N,te||ve[N]),pe.type=N,pe.texture=te)}function z(){let N=$[X];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function St(){try{s.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function vt(){try{s.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function wt(){try{s.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function ye(){try{s.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function kt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function ke(){try{s.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function P(){try{s.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function M(){try{s.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Y(){try{s.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function re(N){return h[N]!==void 0?h[N]:s.getParameter(N)}function ie(N,te){h[N]!==te&&(s.pixelStorei(N,te),h[N]=te)}function ue(N){V.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),V.copy(N))}function ge(N){ne.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ne.copy(N))}function Q(N,te){let j=l.get(te);j===void 0&&(j=new WeakMap,l.set(te,j));let pe=j.get(N);pe===void 0&&(pe=s.getUniformBlockIndex(te,N.name),s.uniformBlockBinding(te,pe,pe),j.set(N,pe))}function ee(N,te,j){let he=l.get(te).get(N);c[he]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,j),c[he]=j)}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},h={},X=null,$={},u={},c={},f=new WeakMap,m=[],v=null,p=!1,g=null,y=null,w=null,b=null,R=null,S=null,x=null,_=new Ue(0,0,0),C=0,A=!1,D=null,F=null,G=null,I=null,U=null,V.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:le,bindFramebuffer:We,drawBuffers:Pe,useProgram:Xe,setBlending:It,setMaterial:qe,setFlipSided:Qe,setCullFace:rt,setLineWidth:si,setPolygonOffset:xt,setScissorTest:zt,activeTexture:Qt,bindTexture:Bt,unbindTexture:z,compressedTexImage2D:St,compressedTexImage3D:vt,texImage2D:M,texImage3D:Y,pixelStorei:ie,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:ke,texStorage3D:P,texSubImage2D:wt,texSubImage3D:ye,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ne,scissor:ue,viewport:ge,reset:fe}}function yx(s,e,t,i,n,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,d=new WeakMap,h=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return p?new OffscreenCanvas(P,M):js("canvas")}function y(P,M,Y){let re=1,ie=ke(P);if((ie.width>Y||ie.height>Y)&&(re=Y/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ue=Math.floor(re*ie.width),ge=Math.floor(re*ie.height);u===void 0&&(u=g(ue,ge));let Q=M?g(ue,ge):u;return Q.width=ue,Q.height=ge,Q.getContext("2d").drawImage(P,0,0,ue,ge),Fe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ue+"x"+ge+")."),Q}else return"data"in P&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function w(P){return P.generateMipmaps}function b(P){s.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,M,Y,re,ie,ue=!1){if(P!==null){if(s[P]!==void 0)return s[P];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===s.RED&&(Y===s.FLOAT&&(Q=s.R32F),Y===s.HALF_FLOAT&&(Q=s.R16F),Y===s.UNSIGNED_BYTE&&(Q=s.R8),Y===s.UNSIGNED_SHORT&&ge&&(Q=ge.R16_EXT),Y===s.SHORT&&ge&&(Q=ge.R16_SNORM_EXT)),M===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.R8UI),Y===s.UNSIGNED_SHORT&&(Q=s.R16UI),Y===s.UNSIGNED_INT&&(Q=s.R32UI),Y===s.BYTE&&(Q=s.R8I),Y===s.SHORT&&(Q=s.R16I),Y===s.INT&&(Q=s.R32I)),M===s.RG&&(Y===s.FLOAT&&(Q=s.RG32F),Y===s.HALF_FLOAT&&(Q=s.RG16F),Y===s.UNSIGNED_BYTE&&(Q=s.RG8),Y===s.UNSIGNED_SHORT&&ge&&(Q=ge.RG16_EXT),Y===s.SHORT&&ge&&(Q=ge.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RG8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RG16UI),Y===s.UNSIGNED_INT&&(Q=s.RG32UI),Y===s.BYTE&&(Q=s.RG8I),Y===s.SHORT&&(Q=s.RG16I),Y===s.INT&&(Q=s.RG32I)),M===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),Y===s.UNSIGNED_INT&&(Q=s.RGB32UI),Y===s.BYTE&&(Q=s.RGB8I),Y===s.SHORT&&(Q=s.RGB16I),Y===s.INT&&(Q=s.RGB32I)),M===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),Y===s.UNSIGNED_INT&&(Q=s.RGBA32UI),Y===s.BYTE&&(Q=s.RGBA8I),Y===s.SHORT&&(Q=s.RGBA16I),Y===s.INT&&(Q=s.RGBA32I)),M===s.RGB&&(Y===s.UNSIGNED_SHORT&&ge&&(Q=ge.RGB16_EXT),Y===s.SHORT&&ge&&(Q=ge.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),M===s.RGBA){let ee=ue?Js:st.getTransfer(ie);Y===s.FLOAT&&(Q=s.RGBA32F),Y===s.HALF_FLOAT&&(Q=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(Q=ee===dt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&ge&&(Q=ge.RGBA16_EXT),Y===s.SHORT&&ge&&(Q=ge.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(P,M){let Y;return P?M===null||M===mi||M===Jn?Y=s.DEPTH24_STENCIL8:M===yi?Y=s.DEPTH32F_STENCIL8:M===Ls&&(Y=s.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===mi||M===Jn?Y=s.DEPTH_COMPONENT24:M===yi?Y=s.DEPTH_COMPONENT32F:M===Ls&&(Y=s.DEPTH_COMPONENT16),Y}function _(P,M){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==pt&&P.minFilter!==mt?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function C(P){let M=new WeakRef(P);i.get(P).__ref=M,m.add(M),v.register(P,M,M)}function A(P){let M=i.get(P).__ref;M!==void 0&&(m.delete(M),v.unregister(M))}function D(P){G(P.target)}function F(P){I(P.target)}function G(P){P.removeEventListener("dispose",D),A(P),B(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&h.delete(P)}function I(P){P.removeEventListener("dispose",F),A(P),K(P)}function U(){for(let P of m){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):G(M))}m.clear(),h.clear()}function B(P){let M=i.get(P);if(M.__webglInit===void 0)return;let Y=P.source,re=f.get(Y);if(re){let ie=re[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&k(P),Object.keys(re).length===0&&f.delete(Y)}i.remove(P)}function k(P){let M=i.get(P);s.deleteTexture(M.__webglTexture);let Y=P.source,re=f.get(Y);delete re[M.__cacheKey],o.memory.textures--}function K(P){let M=i.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&G(Y),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let ue=0;ue<M.__webglFramebuffer[ie].length;ue++)s.deleteFramebuffer(M.__webglFramebuffer[ie][ue]);else s.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)s.deleteFramebuffer(M.__webglFramebuffer[ie]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=P.textures;for(let ie=0,ue=re.length;ie<ue;ie++){let ge=i.get(re[ie]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(re[ie])}i.remove(P)}let H=0;function X(){H=0}function $(){return H}function oe(P){H=P}function Se(){let P=H;return P>=n.maxTextures&&Fe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,P}function V(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function ne(P,M){let Y=i.get(P);if(P.isVideoTexture&&kt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let re=P.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(Y,P,M);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+M)}function ce(P,M){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){qe(Y,P,M);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+M)}function ve(P,M){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){qe(Y,P,M);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+M)}function se(P,M){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Qe(Y,P,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+M)}let le={[Li]:s.REPEAT,[Kt]:s.CLAMP_TO_EDGE,[go]:s.MIRRORED_REPEAT},We={[pt]:s.NEAREST,[ou]:s.NEAREST_MIPMAP_NEAREST,[pr]:s.NEAREST_MIPMAP_LINEAR,[mt]:s.LINEAR,[Go]:s.LINEAR_MIPMAP_NEAREST,[Xi]:s.LINEAR_MIPMAP_LINEAR},Pe={[cu]:s.NEVER,[lc]:s.ALWAYS,[hu]:s.LESS,[oc]:s.LEQUAL,[uu]:s.EQUAL,[ac]:s.GEQUAL,[du]:s.GREATER,[fu]:s.NOTEQUAL};function Xe(P,M){if(M.type===yi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===mt||M.magFilter===Go||M.magFilter===pr||M.magFilter===Xi||M.minFilter===mt||M.minFilter===Go||M.minFilter===pr||M.minFilter===Xi)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,le[M.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,le[M.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,le[M.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,We[M.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,We[M.minFilter]),M.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pt||M.minFilter!==pr&&M.minFilter!==Xi||M.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ke(P,M){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",D),C(M));let re=M.source,ie=f.get(re);ie===void 0&&(ie={},f.set(re,ie));let ue=V(M);if(ue!==P.__cacheKey){ie[ue]===void 0&&(ie[ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ie[ue].usedTimes++;let ge=ie[P.__cacheKey];ge!==void 0&&(ie[P.__cacheKey].usedTimes--,ge.usedTimes===0&&k(M)),P.__cacheKey=ue,P.__webglTexture=ie[ue].texture}return Y}function Ve(P,M,Y){return Math.floor(Math.floor(P/Y)/M)}function It(P,M,Y,re){let ue=P.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,Y,re,M.data);else{ue.sort((N,te)=>N.start-te.start);let ge=0;for(let N=1;N<ue.length;N++){let te=ue[ge],j=ue[N],pe=te.start+te.count,he=Ve(j.start,M.width,4),de=Ve(te.start,M.width,4);j.start<=pe+1&&he===de&&Ve(j.start+j.count-1,M.width,4)===he?te.count=Math.max(te.count,j.start+j.count-te.start):(++ge,ue[ge]=j)}ue.length=ge+1;let Q=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let N=0,te=ue.length;N<te;N++){let j=ue[N],pe=Math.floor(j.start/4),he=Math.ceil(j.count/4),de=pe%M.width,Le=Math.floor(pe/M.width),$e=he,ae=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(s.TEXTURE_2D,0,de,Le,$e,ae,Y,re,M.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function qe(P,M,Y){let re=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=s.TEXTURE_3D);let ie=Ke(P,M),ue=M.source;t.bindTexture(re,P.__webglTexture,s.TEXTURE0+Y);let ge=i.get(ue);if(ue.version!==ge.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ae=st.getPrimaries(st.workingColorSpace),De=M.colorSpace===pn?null:st.getPrimaries(M.colorSpace),Ye=M.colorSpace===pn||ae===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=y(M.image,!1,n.maxTextureSize);ee=Ne(M,ee);let fe=r.convert(M.format,M.colorSpace),N=r.convert(M.type),te=S(M.internalFormat,fe,N,M.normalized,M.colorSpace,M.isVideoTexture);Xe(re,M);let j,pe=M.mipmaps,he=M.isVideoTexture!==!0,de=ge.__version===void 0||ie===!0,Le=ue.dataReady,$e=_(M,ee);if(M.isDepthTexture)te=x(M.format===fn,M.type),de&&(he?t.texStorage2D(s.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,N,null));else if(M.isDataTexture)if(pe.length>0){he&&de&&t.texStorage2D(s.TEXTURE_2D,$e,te,pe[0].width,pe[0].height);for(let ae=0,De=pe.length;ae<De;ae++)j=pe[ae],he?Le&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,j.width,j.height,fe,N,j.data):t.texImage2D(s.TEXTURE_2D,ae,te,j.width,j.height,0,fe,N,j.data);M.generateMipmaps=!1}else he?(de&&t.texStorage2D(s.TEXTURE_2D,$e,te,ee.width,ee.height),Le&&It(M,ee,fe,N)):t.texImage2D(s.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,N,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,te,pe[0].width,pe[0].height,ee.depth);for(let ae=0,De=pe.length;ae<De;ae++)if(j=pe[ae],M.format!==Rt)if(fe!==null)if(he){if(Le)if(M.layerUpdates.size>0){let Ye=gc(j.width,j.height,M.format,M.type);for(let be of M.layerUpdates){let ft=j.data.subarray(be*Ye/j.data.BYTES_PER_ELEMENT,(be+1)*Ye/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,be,j.width,j.height,1,fe,ft)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,ee.depth,fe,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,te,j.width,j.height,ee.depth,0,j.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,ee.depth,fe,N,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,te,j.width,j.height,ee.depth,0,fe,N,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&de&&t.texStorage2D(s.TEXTURE_2D,$e,te,pe[0].width,pe[0].height);for(let ae=0,De=pe.length;ae<De;ae++)j=pe[ae],M.format!==Rt?fe!==null?he?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,te,j.width,j.height,0,j.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Le&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,j.width,j.height,fe,N,j.data):t.texImage2D(s.TEXTURE_2D,ae,te,j.width,j.height,0,fe,N,j.data)}else if(M.isDataArrayTexture)if(he){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,te,ee.width,ee.height,ee.depth),Le)if(M.layerUpdates.size>0){let ae=gc(ee.width,ee.height,M.format,M.type);for(let De of M.layerUpdates){let Ye=ee.data.subarray(De*ae/ee.data.BYTES_PER_ELEMENT,(De+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,De,ee.width,ee.height,1,fe,N,Ye)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,N,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,fe,N,ee.data);else if(M.isData3DTexture)he?(de&&t.texStorage3D(s.TEXTURE_3D,$e,te,ee.width,ee.height,ee.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,N,ee.data)):t.texImage3D(s.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,fe,N,ee.data);else if(M.isFramebufferTexture){if(de)if(he)t.texStorage2D(s.TEXTURE_2D,$e,te,ee.width,ee.height);else{let ae=ee.width,De=ee.height;for(let Ye=0;Ye<$e;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,te,ae,De,0,fe,N,null),ae>>=1,De>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let ae=s.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),h.add(M),ae.onpaint=De=>{let Ye=De.changedElements;for(let be of h)Ye.includes(be.image)&&(be.needsUpdate=!0)},ae.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ee);else{let Ye=s.RGBA,be=s.RGBA,ft=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ye,be,ft,ee)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pe.length>0){if(he&&de){let ae=ke(pe[0]);t.texStorage2D(s.TEXTURE_2D,$e,te,ae.width,ae.height)}for(let ae=0,De=pe.length;ae<De;ae++)j=pe[ae],he?Le&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,fe,N,j):t.texImage2D(s.TEXTURE_2D,ae,te,fe,N,j);M.generateMipmaps=!1}else if(he){if(de){let ae=ke(ee);t.texStorage2D(s.TEXTURE_2D,$e,te,ae.width,ae.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,N,ee)}else t.texImage2D(s.TEXTURE_2D,0,te,fe,N,ee);w(M)&&M.mipmapsAutoUpdate===!0&&b(re),ge.__version=ue.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Qe(P,M,Y){if(M.image.length!==6)return;let re=Ke(P,M),ie=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Y);let ue=i.get(ie);if(ie.version!==ue.__version||re===!0){t.activeTexture(s.TEXTURE0+Y);let ge=st.getPrimaries(st.workingColorSpace),Q=M.colorSpace===pn?null:st.getPrimaries(M.colorSpace),ee=M.colorSpace===pn||ge===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,te=[];for(let be=0;be<6;be++)!fe&&!N?te[be]=y(M.image[be],!0,n.maxCubemapSize):te[be]=N?M.image[be].image:M.image[be],te[be]=Ne(M,te[be]);let j=te[0],pe=r.convert(M.format,M.colorSpace),he=r.convert(M.type),de=S(M.internalFormat,pe,he,M.normalized,M.colorSpace),Le=M.isVideoTexture!==!0,$e=ue.__version===void 0||re===!0,ae=ie.dataReady,De=_(M,j);Xe(s.TEXTURE_CUBE_MAP,M);let Ye;if(M.isDepthTexture){if(de=x(M.format===fn,M.type),$e)if(Le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,de,j.width,j.height);else for(let be=0;be<6;be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,j.width,j.height,0,pe,he,null)}else if(fe){Le&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,de,j.width,j.height);for(let be=0;be<6;be++){Ye=te[be].mipmaps;for(let ft=0;ft<Ye.length;ft++){let qt=Ye[ft];M.format!==Rt?pe!==null?Le?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft,0,0,qt.width,qt.height,pe,qt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft,de,qt.width,qt.height,0,qt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft,0,0,qt.width,qt.height,pe,he,qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft,de,qt.width,qt.height,0,pe,he,qt.data)}}}else{if(Ye=M.mipmaps,Le&&$e){Ye.length>0&&De++;let be=ke(te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,de,be.width,be.height)}for(let be=0;be<6;be++)if(N){Le?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te[be].width,te[be].height,pe,he,te[be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,te[be].width,te[be].height,0,pe,he,te[be].data);for(let ft=0;ft<Ye.length;ft++){let mn=Ye[ft].image[be].image;Le?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft+1,0,0,mn.width,mn.height,pe,he,mn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft+1,de,mn.width,mn.height,0,pe,he,mn.data)}}else{Le?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,pe,he,te[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,pe,he,te[be]);for(let ft=0;ft<Ye.length;ft++){let qt=Ye[ft];Le?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft+1,0,0,pe,he,qt.image[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ft+1,de,pe,he,qt.image[be])}}}w(M)&&M.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ue.__version=ie.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function rt(P,M,Y,re,ie,ue){let ge=r.convert(Y.format,Y.colorSpace),Q=r.convert(Y.type),ee=S(Y.internalFormat,ge,Q,Y.normalized,Y.colorSpace),fe=i.get(M),N=i.get(Y);if(N.__renderTarget=M,!fe.__hasExternalTextures){let te=Math.max(1,M.width>>ue),j=Math.max(1,M.height>>ue);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,ue,ee,te,j,M.depth,0,ge,Q,null):t.texImage2D(ie,ue,ee,te,j,0,ge,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ye(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,ie,N.__webglTexture,0,wt(M)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,ie,N.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function si(P,M,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,P),M.depthBuffer){let re=M.depthTexture,ie=re&&re.isDepthTexture?re.type:null,ue=x(M.stencilBuffer,ie),ge=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt(M),ue,M.width,M.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt(M),ue,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ue,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,P)}else{let re=M.textures;for(let ie=0;ie<re.length;ie++){let ue=re[ie],ge=r.convert(ue.format,ue.colorSpace),Q=r.convert(ue.type),ee=S(ue.internalFormat,ge,Q,ue.normalized,ue.colorSpace);ye(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt(M),ee,M.width,M.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt(M),ee,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ee,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(P,M,Y){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let ue=re?M.depthTexture.image[0]:M.depthTexture.image;(!ie.__webglTexture||ue.width!==M.width||ue.height!==M.height)&&(ue.width=M.width,ue.height=M.height,M.depthTexture.needsUpdate=!0),re?se(M.depthTexture,0):ne(M.depthTexture,0);let ge=ie.__webglTexture,Q=wt(M),ee=re?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,fe=M.depthTexture.format===fn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Si)ye(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,ee,ge,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,fe,ee,ge,0);else if(M.depthTexture.format===fn)ye(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,ee,ge,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,fe,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(P){let M=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=re}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(Y)for(let re=0;re<6;re++)xt(M.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?xt(M.__webglFramebuffer[0],P,0):xt(M.__webglFramebuffer,P,0);else if(Y){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=s.createRenderbuffer(),si(M.__webglDepthbuffer[re],P,!1);else{let ie=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,ue)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),si(M.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(P,M,Y){let re=i.get(P);M!==void 0&&rt(re.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&zt(P)}function Bt(P){let M=P.texture,Y=i.get(P),re=i.get(M);P.addEventListener("dispose",F),C(P);let ie=P.textures,ue=P.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=M.version,o.memory.textures++),ue){Y.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){Y.__webglFramebuffer[Q]=[];for(let ee=0;ee<M.mipmaps.length;ee++)Y.__webglFramebuffer[Q][ee]=s.createFramebuffer()}else Y.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)Y.__webglFramebuffer[Q]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(ge)for(let Q=0,ee=ie.length;Q<ee;Q++){let fe=i.get(ie[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];Y.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[Q]);let fe=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),te=S(ee.internalFormat,fe,N,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),j=wt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,te,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,Y.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),si(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),Xe(s.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)rt(Y.__webglFramebuffer[Q][ee],P,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else rt(Y.__webglFramebuffer[Q],P,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(M)?b(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Q=0,ee=ie.length;Q<ee;Q++){let fe=ie[Q],N=i.get(fe),te=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),Xe(te,fe),rt(Y.__webglFramebuffer,P,fe,s.COLOR_ATTACHMENT0+Q,te,0),w(fe)&&b(te)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),Xe(Q,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)rt(Y.__webglFramebuffer[ee],P,M,s.COLOR_ATTACHMENT0,Q,ee);else rt(Y.__webglFramebuffer,P,M,s.COLOR_ATTACHMENT0,Q,0);w(M)?b(Q):M.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&zt(P)}function z(P){let M=P.textures;for(let Y=0,re=M.length;Y<re;Y++){let ie=M[Y];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let ue=R(P),ge=i.get(ie).__webglTexture;t.bindTexture(ue,ge),b(ue),t.unbindTexture()}}}let St=[];function vt(P){if(P.samples>0){if(ye(P)===!1){let M=P.textures,Y=P.width,re=P.height,ie=s.COLOR_BUFFER_BIT,ue=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=i.get(P),Q=M.length>1;if(Q)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let N=i.get(M[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,Y,re,0,0,Y,re,ie,s.NEAREST),c===!0&&(St.length=0,St.push(s.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&St.push(ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let N=i.get(M[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,N,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function wt(P){return Math.min(n.maxSamples,P.samples)}function ye(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function kt(P){let M=o.render.frame;d.get(P)!==M&&(d.set(P,M),P.update())}function Ne(P,M){let Y=P.colorSpace,re=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Zi&&Y!==pn&&(st.getTransfer(Y)===dt?(re!==Rt||ie!==Jt)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",Y)),M}function ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Se,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=oe,this.setTexture2D=ne,this.setTexture2DArray=ce,this.setTexture3D=ve,this.setTextureCube=se,this.rebindTextures=Qt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ye,this.dispose=U}function _x(s,e){function t(i,n=pn){let r,o=st.getTransfer(n);if(i===Jt)return s.UNSIGNED_BYTE;if(i===Wo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Xo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ic)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===nc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ec)return s.BYTE;if(i===tc)return s.SHORT;if(i===Ls)return s.UNSIGNED_SHORT;if(i===Vo)return s.INT;if(i===mi)return s.UNSIGNED_INT;if(i===yi)return s.FLOAT;if(i===gi)return s.HALF_FLOAT;if(i===sc)return s.ALPHA;if(i===rc)return s.RGB;if(i===Rt)return s.RGBA;if(i===Si)return s.DEPTH_COMPONENT;if(i===fn)return s.DEPTH_STENCIL;if(i===qo)return s.RED;if(i===Yo)return s.RED_INTEGER;if(i===Dn)return s.RG;if(i===Zo)return s.RG_INTEGER;if(i===Ko)return s.RGBA_INTEGER;if(i===mr||i===gr||i===xr||i===vr)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Jo||i===jo||i===Qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ea||i===ta||i===ia||i===na||i===sa||i===yr||i===ra)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ea||i===ta)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ia)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===na)return r.COMPRESSED_R11_EAC;if(i===sa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===yr)return r.COMPRESSED_RG11_EAC;if(i===ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oa||i===aa||i===la||i===ca||i===ha||i===ua||i===da||i===fa||i===pa||i===ma||i===ga||i===xa||i===va||i===ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===aa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===la)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ca)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ha)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ua)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===da)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ma)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ga)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===va)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ya)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_a||i===ba||i===Ma)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_a)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sa||i===Ea||i===_r||i===wa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Nt({vertexShader:bx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends ki{constructor(e,t){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new Pc,g={},y=t.getContextAttributes(),w=null,b=null,R=[],S=[],x=new Ce,_=null,C=null,A=new Gt;A.viewport=new ht;let D=new Gt;D.viewport=new ht;let F=[A,D],G=new Oo,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ne=R[V];return ne===void 0&&(ne=new Es,R[V]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(V){let ne=R[V];return ne===void 0&&(ne=new Es,R[V]=ne),ne.getGripSpace()},this.getHand=function(V){let ne=R[V];return ne===void 0&&(ne=new Es,R[V]=ne),ne.getHandSpace()};function B(V){let ne=S.indexOf(V.inputSource);if(ne===-1)return;let ce=R[ne];ce!==void 0&&(ce.update(V.inputSource,V.frame,l||o),ce.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",K);for(let V=0;V<R.length;V++){let ne=S[V];ne!==null&&(S[V]=null,R[V].disconnect(ne))}I=null,U=null,p.reset();for(let V in g)delete g[V];if(e.setRenderTarget(w),f=null,u=null,h=null,n=null,b=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",k),n.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ve=null,se=null;y.depth&&(se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=y.stencil?fn:Si,ve=y.stencil?Jn:mi);let le={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(le),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Lt(u.textureWidth,u.textureHeight,{format:Rt,type:Jt,depthTexture:new Ri(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,ce),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Lt(f.framebufferWidth,f.framebufferHeight,{format:Rt,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Se.setContext(n),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(V){for(let ne=0;ne<V.removed.length;ne++){let ce=V.removed[ne],ve=S.indexOf(ce);ve>=0&&(S[ve]=null,R[ve].disconnect(ce))}for(let ne=0;ne<V.added.length;ne++){let ce=V.added[ne],ve=S.indexOf(ce);if(ve===-1){for(let le=0;le<R.length;le++)if(le>=S.length){S.push(ce),ve=le;break}else if(S[le]===null){S[le]=ce,ve=le;break}if(ve===-1)break}let se=R[ve];se&&se.connect(ce)}}function H(V,ne){ne===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ne.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let ne=V.near,ce=V.far;p.texture!==null&&(p.depthNear>0&&(ne=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),G.near=D.near=A.near=ne,G.far=D.far=A.far=ce,(I!==G.near||U!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,U=G.far),G.layers.mask=V.layers.mask|6,A.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let ve=V.parent,se=G.cameras;H(G,ve);for(let le=0;le<se.length;le++)H(se[le],ve);G.projectionMatrix.copy(A.projectionMatrix),G.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),X(V,G,ve)};function X(V,ne,ce){ce===null?V.matrix.copy(ne.matrixWorld):(V.matrix.copy(ce.matrixWorld),V.matrix.invert(),V.matrix.multiply(ne.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ne.projectionMatrix),V.projectionMatrixInverse.copy(ne.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=bs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(V){return g[V]};let $=null;function oe(V,ne){if(d=ne.getViewerPose(l||o),m=ne,d!==null){let ce=d.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ve=!1;ce.length!==G.cameras.length&&(G.cameras.length=0,ve=!0);for(let Pe=0;Pe<ce.length;Pe++){let Xe=ce[Pe],Ke=null;if(f!==null)Ke=f.getViewport(Xe);else{let It=h.getViewSubImage(u,Xe);Ke=It.viewport,Pe===0&&(e.setRenderTargetTextures(b,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(b))}let Ve=F[Pe];Ve===void 0&&(Ve=new Gt,Ve.layers.enable(Pe),Ve.viewport=new ht,F[Pe]=Ve),Ve.matrix.fromArray(Xe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Xe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Pe===0&&(G.matrix.copy(Ve.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ve===!0&&G.cameras.push(Ve)}let se=n.enabledFeatures;if(se&&se.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Pe=h.getDepthInformation(ce[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,n.renderState)}if(se&&se.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Pe=0;Pe<ce.length;Pe++){let Xe=ce[Pe].camera;if(Xe){let Ke=g[Xe];Ke||(Ke=new rr,g[Xe]=Ke);let Ve=h.getCameraImage(Xe);Ke.sourceTexture=Ve}}}}for(let ce=0;ce<R.length;ce++){let ve=S[ce],se=R[ce];ve!==null&&se!==void 0&&se.update(ve,ne,l||o)}$&&$(V,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}let Se=new qu;Se.setAnimationLoop(oe),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}},Sx=new Ze,id=new Oe;id.set(-1,0,0,0,1,0,0,0,1);function Ex(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,fc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,y,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,y,w):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ii&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ii&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,b=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(id),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ii&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function wx(s,e,t,i){let n={},r={};function o(y,w){let b=w.program;i.uniformBlockBinding(y,b,n[y.id])}function a(y,w){let b=n[y.id];b===void 0&&(m(y),b=c(y),n[y.id]=b,y.addEventListener("dispose",p));let R=w.program;i.updateUBOMapping(y,R);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let w=s.createBuffer(),b=y.__size,R=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,R),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function l(y){let w=n[y.id],b=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let S=0,x=b.length;S<x;S++){let _=b[S];if(Array.isArray(_))for(let C=0,A=_.length;C<A;C++)d(_[C],S,C,R);else d(_,S,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,w,b,R){if(u(y,w,b,R)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let _=0;for(let C=0;C<x.length;C++){let A=x[C],D=v(A,!0);h(A,y.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function h(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function u(y,w,b,R){let S=y.value,x=w+"_"+b;if(Array.isArray(S)){R[x]===void 0&&(R[x]=[]);let _=R[x],C=!1;for(let A=0;A<S.length;A++)f(S[A],_,A)===!0&&(C=!0);return C}return f(S,R,x)}function f(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let R=w[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(y){let w=y.uniforms,b=0,R=16;for(let x=0,_=w.length;x<_;x++){let C=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,D=C.length;A<D;A++){let F=C[A],G=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(w[x])||Array.isArray(F.value),U=b;for(let k=0,K=G.length;k<K;k++){let H=G[k],X=v(H,I),$=b%R,oe=$%X.boundary,Se=$+oe;b+=oe,Se!==0&&R-Se<X.storage&&(b+=R-Se),k===0&&(U=b),b+=X.storage}let B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((b-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}let S=b%R;return S>0&&(b+=R-S),y.__size=b,y.__cache={},this}function v(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let w=y.target;w.removeEventListener("dispose",p),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:g}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function Rx(){return $i===null&&($i=new wi(Tx,16,16,Dn,gi),$i.name="DFG_LUT",$i.minFilter=mt,$i.magFilter=mt,$i.wrapS=Kt,$i.wrapT=Kt,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Pa=class{constructor(e={}){let{canvas:t=mu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Jt}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=f,p=new Set([Ko,Zo,Yo]),g=new Set([Jt,mi,Ls,Jn,Wo,Xo]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,S=null,x=[],_=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,F=null,G=null,I=null,U=null;this._outputColorSpace=Ft;let B=0,k=0,K=null,H=-1,X=null,$=new ht,oe=new ht,Se=null,V=new Ue(0),ne=0,ce=t.width,ve=t.height,se=1,le=null,We=null,Pe=new ht(0,0,ce,ve),Xe=new ht(0,0,ce,ve),Ke=!1,Ve=new En,It=new bo,qe=!1,Qe=!1,rt=new Ze,si=new L,xt=new ht,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Bt(){return K===null?se:1}let z=i;function St(E,O){return t.getContext(E,O)}let vt,wt,ye,kt,Ne,ke,P,M,Y,re,ie,ue,ge,Q,ee,fe,N,te,j,pe,he,de,Le;try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",be,!1),z===null){let O="webgl2";if(z=St(O,E),z===null)throw St(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be("WebGLRenderer: "+E.message),E}function $e(){vt=new O0(z),vt.init(),he=new _x(z,vt),wt=new R0(z,vt,e,he),ye=new vx(z,vt),wt.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),G=z.createFramebuffer(),I=z.createFramebuffer(),U=z.createFramebuffer(),kt=new k0(z),Ne=new sx,ke=new yx(z,vt,ye,Ne,wt,he,kt),P=new B0(A),M=new Vf(z),de=new w0(z,M),Y=new H0(z,M,kt,de),re=new V0(z,Y,M,de,kt),te=new G0(z,wt,ke),ee=new A0(Ne),ie=new nx(A,P,vt,wt,de,ee),ue=new Ex(A,Ne),ge=new ox,Q=new dx(vt),N=new E0(A,P,ye,re,m,c),fe=new xx(A,re,wt),Le=new wx(z,kt,wt,ye),j=new T0(z,vt,kt),pe=new z0(z,vt,kt),kt.programs=ie.programs,A.capabilities=wt,A.extensions=vt,A.properties=Ne,A.renderLists=ge,A.shadowMap=fe,A.state=ye,A.info=kt}v!==Jt&&(C=new X0(v,t.width,t.height,a,n,r));let ae=new Ic(A,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(E){E!==void 0&&(se=E,this.setSize(ce,ve,!1))},this.getSize=function(E){return E.set(ce,ve)},this.setSize=function(E,O,J=!0){if(ae.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=E,ve=O,t.width=Math.floor(E*se),t.height=Math.floor(O*se),J===!0&&(t.style.width=E+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(ce*se,ve*se).floor()},this.setDrawingBufferSize=function(E,O,J){ce=E,ve=O,se=J,t.width=Math.floor(E*J),t.height=Math.floor(O*J),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===Jt){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(Pe)},this.setViewport=function(E,O,J,q){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,O,J,q),ye.viewport($.copy(Pe).multiplyScalar(Bt()).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,O,J,q){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,O,J,q),ye.scissor(oe.copy(Xe).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(E){ye.setScissorTest(Ke=E)},this.setOpaqueSort=function(E){le=E},this.setTransparentSort=function(E){We=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let q=0;if(E){let Z=!1;if(K!==null){let xe=K.texture.format;Z=p.has(xe)}if(Z){let xe=K.texture.type,Te=g.has(xe),me=N.getClearColor(),Ee=N.getClearAlpha(),Ie=me.r,Ge=me.g,it=me.b;Te?(y[0]=Ie,y[1]=Ge,y[2]=it,y[3]=Ee,z.clearBufferuiv(z.COLOR,0,y)):(w[0]=Ie,w[1]=Ge,w[2]=it,w[3]=Ee,z.clearBufferiv(z.COLOR,0,w))}else q|=z.COLOR_BUFFER_BIT}O&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",be,!1),N.dispose(),ge.dispose(),Q.dispose(),ke.dispose(),Ne.dispose(),P.dispose(),re.dispose(),Y.dispose(),de.dispose(),Le.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Kc),ae.removeEventListener("sessionend",$c),Bn.stop()};function De(E){E.preventDefault(),cc("WebGLRenderer: Context Lost."),D=!0}function Ye(){cc("WebGLRenderer: Context Restored."),D=!1;let E=kt.autoReset,O=fe.enabled,J=fe.autoUpdate,q=fe.needsUpdate,Z=fe.type;$e(),kt.autoReset=E,fe.enabled=O,fe.autoUpdate=J,fe.needsUpdate=q,fe.type=Z}function be(E){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){let O=E.target;O.removeEventListener("dispose",ft),qt(O)}function qt(E){mn(E),Ne.remove(E)}function mn(E){let O=Ne.get(E).programs;O!==void 0&&(O.forEach(function(J){ie.releaseProgram(J)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,q,Z,xe){O===null&&(O=zt);let Te=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,me=zd(E,O,J,q,Z);ye.setMaterial(q,Te);let Ee=J.index,Ie=1;if(q.wireframe===!0){if(Ee=Y.getWireframeAttribute(J),Ee===void 0)return;Ie=2}let Ge=J.drawRange,it=J.attributes.position,Re=Ge.start*Ie,nt=(Ge.start+Ge.count)*Ie;xe!==null&&(Re=Math.max(Re,xe.start*Ie),nt=Math.min(nt,(xe.start+xe.count)*Ie)),Ee!==null?(Re=Math.max(Re,0),nt=Math.min(nt,Ee.count)):it!=null&&(Re=Math.max(Re,0),nt=Math.min(nt,it.count));let Ot=nt-Re;if(Ot<0||Ot===1/0)return;de.setup(Z,q,me,J,Ee);let bt,yt=j;if(Ee!==null&&(bt=M.get(Ee),yt=pe,yt.setIndex(bt)),Z.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*Bt()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(Z.isLine){let ri=q.linewidth;ri===void 0&&(ri=1),ye.setLineWidth(ri*Bt()),Z.isLineSegments?yt.setMode(z.LINES):Z.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else Z.isPoints?yt.setMode(z.POINTS):Z.isSprite&&yt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))yt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ri=Z._multiDrawStarts,Ae=Z._multiDrawCounts,di=Z._multiDrawCount,ct=Ee?M.get(Ee).bytesPerElement:1,On=Ne.get(q).currentProgram.getUniforms();for(let oi=0;oi<di;oi++)On.setValue(z,"_gl_DrawID",oi),yt.render(ri[oi]/ct,Ae[oi])}else if(Z.isInstancedMesh)yt.renderInstances(Re,Ot,Z.count);else if(J.isInstancedBufferGeometry){let ri=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ae=Math.min(J.instanceCount,ri);yt.renderInstances(Re,Ot,Ae)}else yt.render(Re,Ot)};function Zc(E,O,J,q){F!==null&&E.isNodeMaterial&&F.setObject(q,E),qe===!0&&ee.setState(E,J,!1),E.transparent===!0&&E.side===Ut&&E.forceSinglePass===!1?(E.side=ii,E.needsUpdate=!0,Hs(E,O,q),E.side=Ki,E.needsUpdate=!0,Hs(E,O,q),E.side=Ut):Hs(E,O,q)}this.compile=function(E,O,J=null){J===null&&(J=E),F!==null&&F.renderStart(E,O,J),S=Q.get(J),S.init(O),_.push(S),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),E!==J&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Qe=this.localClippingEnabled,qe=ee.init(this.clippingPlanes,Qe),qe===!0&&ee.setGlobalState(this.clippingPlanes,O),F!==null&&fe.render(S.state.shadowsArray,J,O);let q=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let Te=0;Te<xe.length;Te++){let me=xe[Te];Zc(me,J,O,Z),q.add(me)}else Zc(xe,J,O,Z),q.add(xe)}),S=_.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(E,O,J=null){let q=this.compile(E,O,J);return new Promise(Z=>{function xe(){if(q.forEach(function(Te){let Ee=Ne.get(Te).currentProgram;(Ee===void 0||Ee.isReady())&&q.delete(Te)}),q.size===0){Z(E);return}setTimeout(xe,10)}vt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let hl=null;function Od(E){hl&&hl(E)}function Kc(){Bn.stop()}function $c(){Bn.start()}let Bn=new qu;Bn.setAnimationLoop(Od),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(E){hl=E,ae.setAnimationLoop(E),E===null?Bn.stop():Bn.start()},ae.addEventListener("sessionstart",Kc),ae.addEventListener("sessionend",$c),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(E,O);let J=ae.enabled===!0&&ae.isPresenting===!0,q=C!==null&&(K===null||J)&&C.begin(A,K);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,K),S=Q.get(E,_.length),S.init(O),S.state.textureUnits=ke.getTextureUnits(),_.push(S),rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?It.setFromArrayCamera(O):Ve.setFromProjectionMatrix(rt,Ii,O.reversedDepth),Qe=this.localClippingEnabled,qe=ee.init(this.clippingPlanes,Qe),R=ge.get(E,x.length),R.init(),x.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Te=A.xr.getDepthSensingMesh();Te!==null&&ul(Te,O,-1/0,A.sortObjects)}ul(E,O,0,A.sortObjects),R.finish(),F!==null&&F.updateLights(S.state.lightsArray),A.sortObjects===!0&&R.sort(le,We),Qt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Qt&&N.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),qe===!0&&ee.beginShadows();let Z=S.state.shadowsArray;if(fe.render(Z,E,O),qe===!0&&ee.endShadows(),(q&&C.hasRenderPass())===!1){let Te=R.opaque,me=R.transmissive;if(S.setupLights(),O.isArrayCamera){let Ee=O.cameras;if(me.length>0)for(let Ie=0,Ge=Ee.length;Ie<Ge;Ie++){let it=Ee[Ie];jc(Te,me,E,it)}Qt&&N.render(E);for(let Ie=0,Ge=Ee.length;Ie<Ge;Ie++){let it=Ee[Ie];Jc(R,E,it,it.viewport)}}else me.length>0&&jc(Te,me,E,O),Qt&&N.render(E),Jc(R,E,O)}K!==null&&k===0&&(ke.updateMultisampleRenderTarget(K),ke.updateRenderTargetMipmap(K)),q&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),de.resetDefaultState(),H=-1,X=null,_.pop(),_.length>0?(S=_[_.length-1],ke.setTextureUnits(S.state.textureUnits),qe===!0&&ee.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,F!==null&&F.renderEnd()};function ul(E,O,J,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Te=O.isArrayCamera?It:Ve;if(!E.frustumCulled||E.intersectsFrustum(Te)){q&&xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(rt);let me=re.update(E),Ee=E.material;Ee.visible&&R.push(E,me,Ee,J,xt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Te=O.isArrayCamera?It:Ve;if(!E.frustumCulled||E.intersectsFrustum(Te)){let me=re.update(E),Ee=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xt.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),xt.copy(me.boundingSphere.center)),xt.applyMatrix4(E.matrixWorld).applyMatrix4(rt)),Array.isArray(Ee)){let Ie=me.groups;for(let Ge=0,it=Ie.length;Ge<it;Ge++){let Re=Ie[Ge],nt=Ee[Re.materialIndex];nt&&nt.visible&&R.push(E,me,nt,J,xt.z,Re,O)}}else Ee.visible&&R.push(E,me,Ee,J,xt.z,null,O)}}}let xe=E.children;for(let Te=0,me=xe.length;Te<me;Te++)ul(xe[Te],O,J,q)}function Jc(E,O,J,q){let{opaque:Z,transmissive:xe,transparent:Te}=E;S.setupLightsView(J),qe===!0&&ee.setGlobalState(A.clippingPlanes,J),q&&ye.viewport($.copy(q)),Z.length>0&&Nr(Z,O,J),xe.length>0&&Nr(xe,O,J),Te.length>0&&Nr(Te,O,J),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function jc(E,O,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Re=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Lt(1,1,{generateMipmaps:!0,type:Re?gi:Jt,minFilter:Xi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let xe=S.state.transmissionRenderTarget[q.id],Te=q.viewport||$;xe.setSize(Te.z*A.transmissionResolutionScale,Te.w*A.transmissionResolutionScale);let me=A.getRenderTarget(),Ee=A.getActiveCubeFace(),Ie=A.getActiveMipmapLevel();A.setRenderTarget(xe),A.getClearColor(V),ne=A.getClearAlpha(),ne<1&&A.setClearColor(16777215,.5),A.clear(),Qt&&N.render(J);let Ge=A.toneMapping;A.toneMapping=vi;let it=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),qe===!0&&ee.setGlobalState(A.clippingPlanes,q),Nr(E,J,q),ke.updateMultisampleRenderTarget(xe),ke.updateRenderTargetMipmap(xe),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let nt=0,Ot=O.length;nt<Ot;nt++){let bt=O[nt],{object:yt,geometry:ri,material:Ae,group:di}=bt;if(Ae.side===Ut&&yt.layers.test(q.layers)){let ct=Ae.side;Ae.side=ii,Ae.needsUpdate=!0,Qc(yt,J,q,ri,Ae,di),Ae.side=ct,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(ke.updateMultisampleRenderTarget(xe),ke.updateRenderTargetMipmap(xe))}A.setRenderTarget(me,Ee,Ie),A.setClearColor(V,ne),it!==void 0&&(q.viewport=it),A.toneMapping=Ge}function Nr(E,O,J){let q=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,xe=E.length;Z<xe;Z++){let Te=E[Z],{object:me,geometry:Ee,group:Ie}=Te,Ge=Te.material;Ge.allowOverride===!0&&q!==null&&(Ge=q),me.layers.test(J.layers)&&Qc(me,O,J,Ee,Ge,Ie)}}function Qc(E,O,J,q,Z,xe){F!==null&&Z.isNodeMaterial&&F.setObject(E,Z),E.onBeforeRender(A,O,J,q,Z,xe),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(A,O,J,q,E,xe),Z.transparent===!0&&Z.side===Ut&&Z.forceSinglePass===!1?(Z.side=ii,Z.needsUpdate=!0,A.renderBufferDirect(J,O,q,Z,E,xe),Z.side=Ki,Z.needsUpdate=!0,A.renderBufferDirect(J,O,q,Z,E,xe),Z.side=Ut):A.renderBufferDirect(J,O,q,Z,E,xe),E.onAfterRender(A,O,J,q,Z,xe)}function eh(E){let O=0;for(let J of E)J.texture!==null&&O++;return O}function Hs(E,O,J){O.isScene!==!0&&(O=zt);let q=Ne.get(E),Z=S.state.lights,xe=S.state.shadowsArray,Te=Z.state.version,me=ie.getParameters(E,Z.state,xe,O,J,S.state.lightProbeGridArray),Ee=ie.getProgramCacheKey(me),Ie=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Ge=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=P.get(E.envMap||q.environment,Ge),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",ft),Ie=new Map,q.programs=Ie,q.programVariants=new Map);let it=Ie.get(Ee);if(it!==void 0){if(q.currentProgram===it&&q.lightsStateVersion===Te)return ih(E,me),it}else me.uniforms=ie.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,J,me),E.onBeforeCompile(me,A),it=ie.acquireProgram(me,Ee),Ie.set(Ee,it),q.uniforms=me.uniforms;let Re=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=ee.uniform),ih(E,me),q.needsLights=Gd(E),q.lightsStateVersion=Te,q.needsLights&&(Re.ambientLightColor.value=Z.state.ambient,Re.lightProbe.value=Z.state.probe,Re.sunLights.value=Z.state.sun,Re.sunLightShadows.value=Z.state.sunShadow,Re.directionalLights.value=Z.state.directional,Re.directionalLightShadows.value=Z.state.directionalShadow,Re.spotLights.value=Z.state.spot,Re.spotLightShadows.value=Z.state.spotShadow,Re.rectAreaLights.value=Z.state.rectArea,Re.ltc_1.value=Z.state.rectAreaLTC1,Re.ltc_2.value=Z.state.rectAreaLTC2,Re.pointLights.value=Z.state.point,Re.pointLightShadows.value=Z.state.pointShadow,Re.hemisphereLights.value=Z.state.hemi,Re.sunShadowMatrix.value=Z.state.sunShadowMatrix,Re.sunShadowCascade.value=Z.state.sunShadowCascade,Re.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Re.spotLightMatrix.value=Z.state.spotLightMatrix,Re.spotLightMap.value=Z.state.spotLightMap,Re.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=eh(S.state.lightProbeGridArray),q.currentProgram=it,q.uniformsList=null,it}function Hd(E,O,J,q,Z){let xe=Ne.get(E),Te=xe.currentProgram.id+","+q+","+Z,me=xe.programVariants.get(Te);return me===void 0?(me=Hs(E,O,J),xe.programVariants.set(Te,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=q,xe.toneMapping=Z),me}function th(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Fs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ih(E,O){let J=Ne.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function zd(E,O,J,q,Z){O.isScene!==!0&&(O=zt),ke.resetTextureUnits();let xe=O.fog,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,me=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:st.workingColorSpace,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ie=P.get(q.envMap||Te,Ee),Ge=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!J.morphAttributes.position,nt=!!J.morphAttributes.normal,Ot=!!J.morphAttributes.color,bt=vi;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(bt=A.toneMapping);let yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ri=yt!==void 0?yt.length:0,Ae=Ne.get(q),di=S.state.lights;if(qe===!0&&(Qe===!0||E!==X)){let Ct=E===X&&q.id===H;ee.setState(q,E,Ct)}let ct=!1,On=!1;q.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==di.state.version||Z.isBatchedMesh&&Ae.batching===!1||!Z.isBatchedMesh&&Ae.batching===!0||Z.isBatchedMesh&&Ae.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ae.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ae.instancing===!1||!Z.isInstancedMesh&&Ae.instancing===!0||Z.isSkinnedMesh&&Ae.skinning===!1||!Z.isSkinnedMesh&&Ae.skinning===!0||Z.isInstancedMesh&&Ae.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ae.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ae.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ae.instancingMorph===!1&&Z.morphTexture!==null||Ae.envMap!==Ie||q.fog===!0&&Ae.fog!==xe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==it||Ae.morphTargets!==Re||Ae.morphNormals!==nt||Ae.morphColors!==Ot||Ae.morphTargetsCount!==ri||Ae.numLightProbeGrids!==eh(S.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==bt)&&(On=!0):(ct=!0,Ae.__version=q.version);let oi=Ae.currentProgram;(ct===!0||On===!0)&&(oi=On===!0?Hd(q,O,Z,me,bt):Hs(q,O,Z),F&&q.isNodeMaterial&&F.onUpdateProgram(q,oi,Ae));let Ur=!1,gn=!1,Hn=!1,at=oi.getUniforms(),ei=Ae.uniforms;if(ye.useProgram(oi.program)&&(Ur=!0,gn=!0,Hn=!0),q.id!==H&&(H=q.id,gn=!0),Ur||X!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),at.setValue(z,"projectionMatrix",E.projectionMatrix),at.setValue(z,"viewMatrix",E.matrixWorldInverse);let Yt=at.map.cameraPosition;Yt!==void 0&&Yt.setValue(z,si.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&at.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&at.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,gn=!0,Hn=!0)}if(Ae.needsLights&&(di.state.sunShadowMap.length>0&&at.setValue(z,"sunShadowMap",di.state.sunShadowMap,ke),di.state.directionalShadowMap.length>0&&at.setValue(z,"directionalShadowMap",di.state.directionalShadowMap,ke),di.state.spotShadowMap.length>0&&at.setValue(z,"spotShadowMap",di.state.spotShadowMap,ke),di.state.pointShadowMap.length>0&&at.setValue(z,"pointShadowMap",di.state.pointShadowMap,ke)),Z.isSkinnedMesh){at.setOptional(z,Z,"bindMatrix"),at.setOptional(z,Z,"bindMatrixInverse");let Ct=Z.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),at.setValue(z,"boneTexture",Ct.boneTexture,ke))}Z.isBatchedMesh&&(at.setOptional(z,Z,"batchingTexture"),at.setValue(z,"batchingTexture",Z._matricesTexture,ke),at.setOptional(z,Z,"batchingIdTexture"),at.setValue(z,"batchingIdTexture",Z._indirectTexture,ke),at.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&at.setValue(z,"batchingColorTexture",Z._colorsTexture,ke));let Bi=J.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&te.update(Z,J,oi),(gn||Ae.receiveShadow!==Z.receiveShadow)&&(Ae.receiveShadow=Z.receiveShadow,at.setValue(z,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(ei.envMapIntensity.value=O.environmentIntensity),ei.dfgLUT!==void 0&&(ei.dfgLUT.value=Rx()),gn){if(at.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&kd(ei,Hn),xe&&q.fog===!0&&ue.refreshFogUniforms(ei,xe),ue.refreshMaterialUniforms(ei,q,se,ve,S.state.transmissionRenderTarget[E.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Ct=b,Yt=0;for(let Qi of S.state.lightProbeGridArray)Qi.texture!==null&&(Ct.textures[Yt]=Qi.texture,Ct.min[Yt]=Qi.boundingBox.min,Ct.max[Yt]=Qi.boundingBox.max,Ct.resolution[Yt]=Qi.resolution,Yt++);for(let Qi in Ct)Ct[Qi].length=Yt;ei.probesSH.value=Ct.textures,ei.probesMin.value=Ct.min,ei.probesMax.value=Ct.max,ei.probesResolution.value=Ct.resolution}Fs.upload(z,th(Ae),ei,ke)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fs.upload(z,th(Ae),ei,ke),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&at.setValue(z,"center",Z.center),at.setValue(z,"modelViewMatrix",Z.modelViewMatrix),at.setValue(z,"normalMatrix",Z.normalMatrix),at.setValue(z,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ct=q.uniformsGroups;for(let Yt=0,Qi=Ct.length;Yt<Qi;Yt++){let sh=Ct[Yt];Le.update(sh,oi),Le.bind(sh,oi)}}return oi}function kd(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Gd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(E,O,J){let q=Ne.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ne.get(E.texture).__webglTexture=O,Ne.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=Ne.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,J=0){K=E,B=O,k=J;let q=null,Z=!1,xe=!1;if(E){let me=Ne.get(E);if(me.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(z.FRAMEBUFFER,me.__webglFramebuffer),$.copy(E.viewport),oe.copy(E.scissor),Se=E.scissorTest,ye.viewport($),ye.scissor(oe),ye.setScissorTest(Se),H=-1;return}else if(me.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(me.__hasExternalTextures)ke.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ge=E.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&Ne.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}let Ee=E.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);let Ie=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ie[O])?q=Ie[O][J]:q=Ie[O],Z=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?q=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Ie)?q=Ie[J]:q=Ie,$.copy(E.viewport),oe.copy(E.scissor),Se=E.scissorTest}else $.copy(Pe).multiplyScalar(se).floor(),oe.copy(Xe).multiplyScalar(se).floor(),Se=Ke;if(J!==0&&(q=G),ye.bindFramebuffer(z.FRAMEBUFFER,q)&&ye.drawBuffers(E,q),ye.viewport($),ye.scissor(oe),ye.setScissorTest(Se),Z){let me=Ne.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,J)}else if(xe){let me=O;for(let Ee=0;Ee<E.textures.length;Ee++){let Ie=Ne.get(E.textures[Ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ee,Ie.__webglTexture,J,me)}}else if(E!==null&&J!==0){let me=Ne.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,J)}H=-1};function nh(E){let O=Ne.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=wt.textureFormatReadable(E.format),O.__typeReadable=wt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,J,q,Z,xe,Te,me=0){if(!(E&&E.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ye.bindFramebuffer(z.FRAMEBUFFER,Ee);try{let Ie=E.textures[me],Ge=Ie.format,it=Ie.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let Re=nh(Ie);if(Re.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&J>=0&&J<=E.height-Z&&z.readPixels(O,J,q,Z,he.convert(Ge),he.convert(it),xe)}finally{let Ie=K!==null?Ne.get(K).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,q,Z,xe,Te,me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(O>=0&&O<=E.width-q&&J>=0&&J<=E.height-Z){ye.bindFramebuffer(z.FRAMEBUFFER,Ee);let Ie=E.textures[me],Ge=Ie.format,it=Ie.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let Re=nh(Ie);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.bufferData(z.PIXEL_PACK_BUFFER,xe.byteLength,z.STREAM_READ),z.readPixels(O,J,q,Z,he.convert(Ge),he.convert(it),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ot=K!==null?Ne.get(K).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,Ot);let bt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xu(z,bt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(nt),z.deleteSync(bt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let q=Math.pow(2,-J),Z=Math.floor(E.image.width*q),xe=Math.floor(E.image.height*q),Te=O!==null?O.x:0,me=O!==null?O.y:0;ke.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Te,me,Z,xe),ye.unbindTexture()},this.copyTextureToTexture=function(E,O,J=null,q=null,Z=0,xe=0){let Te,me,Ee,Ie,Ge,it,Re,nt,Ot,bt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(J!==null)Te=J.max.x-J.min.x,me=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,Ie=J.min.x,Ge=J.min.y,it=J.isBox3?J.min.z:0;else{let at=Math.pow(2,-Z);Te=Math.floor(bt.width*at),me=Math.floor(bt.height*at),E.isDataArrayTexture?Ee=bt.depth:E.isData3DTexture?Ee=Math.floor(bt.depth*at):Ee=1,Ie=0,Ge=0,it=0}q!==null?(Re=q.x,nt=q.y,Ot=q.z):(Re=0,nt=0,Ot=0);let yt=he.convert(O.format),ri=he.convert(O.type),Ae;O.isData3DTexture?(ke.setTexture3D(O,0),Ae=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ke.setTexture2DArray(O,0),Ae=z.TEXTURE_2D_ARRAY):(ke.setTexture2D(O,0),Ae=z.TEXTURE_2D),ye.activeTexture(z.TEXTURE0),ye.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ye.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ye.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let di=ye.getParameter(z.UNPACK_ROW_LENGTH),ct=ye.getParameter(z.UNPACK_IMAGE_HEIGHT),On=ye.getParameter(z.UNPACK_SKIP_PIXELS),oi=ye.getParameter(z.UNPACK_SKIP_ROWS),Ur=ye.getParameter(z.UNPACK_SKIP_IMAGES);ye.pixelStorei(z.UNPACK_ROW_LENGTH,bt.width),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,bt.height),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,Ie),ye.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,it);let gn=E.isDataArrayTexture||E.isData3DTexture,Hn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let at=Ne.get(E),ei=Ne.get(O),Bi=Ne.get(at.__renderTarget),Ct=Ne.get(ei.__renderTarget);ye.bindFramebuffer(z.READ_FRAMEBUFFER,Bi.__webglFramebuffer),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Yt=0;Yt<Ee;Yt++)gn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,Z,it+Yt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,xe,Ot+Yt)),z.blitFramebuffer(Ie,Ge,Ie+Te,Ge+me,Re,nt,Re+Te,nt+me,z.DEPTH_BUFFER_BIT,z.NEAREST);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Ne.has(E)){let at=Ne.get(E),ei=Ne.get(O);ye.bindFramebuffer(z.READ_FRAMEBUFFER,I),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Bi=0;Bi<Ee;Bi++)gn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,Z,it+Bi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,at.__webglTexture,Z),Hn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ei.__webglTexture,xe,Ot+Bi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ei.__webglTexture,xe),Z!==0?z.blitFramebuffer(Ie,Ge,Ie+Te,Ge+me,Re,nt,Re+Te,nt+me,z.COLOR_BUFFER_BIT,z.NEAREST):Hn?z.copyTexSubImage3D(Ae,xe,Re,nt,Ot+Bi,Ie,Ge,Te,me):z.copyTexSubImage2D(Ae,xe,Re,nt,Ie,Ge,Te,me);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Hn?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ae,xe,Re,nt,Ot,Te,me,Ee,yt,ri,bt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,xe,Re,nt,Ot,Te,me,Ee,yt,bt.data):z.texSubImage3D(Ae,xe,Re,nt,Ot,Te,me,Ee,yt,ri,bt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xe,Re,nt,Te,me,yt,ri,bt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xe,Re,nt,bt.width,bt.height,yt,bt.data):z.texSubImage2D(z.TEXTURE_2D,xe,Re,nt,Te,me,yt,ri,bt);ye.pixelStorei(z.UNPACK_ROW_LENGTH,di),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,On),ye.pixelStorei(z.UNPACK_SKIP_ROWS,oi),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,Ur),xe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),ye.unbindTexture()},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){B=0,k=0,K=null,ye.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Qn={off:0,light:.22,medium:.56,heavy:.96};function sd(s){return s<=.02?"off":s<=.38?"light":s<=.76?"medium":"heavy"}function ni(s){return`${s.fixtureId}:${s.member}`}function es(){return{panRad:0,tiltRad:0,dimmer:0,colorA:[1,1,1],colorB:[1,1,1],splitMix:0,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:1,prismSpread:0,prismAngle:0,prismRpm:0,prismLinear:!1,zoomRad:16*Math.PI/180,focus:0,frost:0,iris:1,beamEdge:.14,strobeHz:0,strobeOn:!0}}function Ax(s){return!Number.isFinite(s)||s<=0?12:s>100?Math.min(32,Math.pow(s/1e3,.72)*1.45):s}function Dc(s){let e=s.scene,t=new Map;for(let o of e.models)t.set(o.id,o);let i=[],n=[];for(let o of e.structures){let[a,c,l]=o.size;if(o.kind==="truss"||o.kind==="pipe"||o.kind==="totem"){let d=o.kind==="totem"||c>a&&c>l,h=d?"vertical":a>=l?"x":"z",u=d?c:Math.max(a,l),f=d?Math.max(a,l):o.kind==="pipe"?.06:Math.max(.12,Math.min(c,Math.min(a,l)));i.push({id:o.id,name:o.name,kind:o.kind,position:[...o.position],rotation:[...o.rotation],length:Math.max(.5,u),orientation:h,size:f})}else{let d=o.kind==="booth"?"dj_booth":o.kind==="stage"?"stage":o.kind==="table"?Math.abs(a-l)<.15?"table_round":"table_rect":"speaker",[h,u,f,m]=o.rotation,v=Math.atan2(2*(m*u+h*f),1-2*(u*u+f*f));n.push({id:o.id,name:o.name,kind:d,position:[...o.position],rotationY:v,width:Math.max(.1,a),height:Math.max(.05,c),depth:Math.max(.1,l)})}}let r=e.fixtures.map(o=>{let a=t.get(o.modelId),c=o.address>0?o.address:0,l=c>0?Math.floor((c-1)/512)+1:0,d=c>0?(c-1)%512+1:0,h=a?.category??"moving_head";return{fixtureId:o.fixtureId,member:o.member,name:o.name,modelId:o.modelId,dmxAddress:d||void 0,universe:l||void 0,category:h,position:[...o.position],rotation:[...o.rotation],mount:"world",panRangeDeg:a?.panRangeDeg??540,tiltRangeDeg:a?.tiltRangeDeg??270,minBeamDeg:a?.minBeamDeg??6,maxBeamDeg:a?.maxBeamDeg??28,maxFlux:Ax(a?.maxFlux??14),rangeM:a?.rangeM??16,castsShadow:a?.castsShadow??!0,throwsLight:a?.throwsLight??!0,hiddenByRig:!o.visible,pixelCount:a?.pixelCount??1,physical:a?{widthM:a.size[0],heightM:a.size[1],depthM:a.size[2],source:a.source}:void 0}});return{venueId:e.venueId,rigId:e.rigId,name:e.name,generation:s.generation,revision:s.sceneRevision,patchRevision:s.patchRevision,room:{...e.room},trusses:i,props:n,focusPoints:e.focusPoints.map(o=>({id:o.id,name:o.name,position:[...o.position]})),cameras:e.cameras.map(o=>({...o,position:[...o.position],target:[...o.target]})),fixtures:r,modelsById:t,diagnostics:[...e.diagnostics]}}var Cx=1515608147,Px=1,Lc=32,rd=64,Ix=8192,nd=65535;var Lx=4;var Dx=32;function Fx(s){if(s.byteLength<Lc)return null;let e=new DataView(s);if(e.getUint32(0,!0)!==Cx)return null;let i=e.getUint16(4,!0);if(i!==Px)return null;let n=e.getUint16(6,!0),r=e.getUint32(8,!0),o=e.getFloat64(12,!0),a=e.getUint16(20,!0),c=e.getUint32(22,!0),l=e.getUint32(26,!0),d=e.getUint16(30,!0);return d!==rd||a>Ix||s.byteLength!==Lc+a*d?null:{version:i,flags:n,sequence:r,clockMs:o,fixtureCount:a,generation:c,patchRevision:l,stride:d}}function od(s){let e=Fx(s);if(!e)return null;let t=new DataView(s),i=new Array(e.fixtureCount);for(let n=0;n<e.fixtureCount;n++){let r=Lc+n*rd,o=t.getUint8(r+49),a=o&15,c=a>=2?Math.min(8,a):1,l=(o&128)!==0,d=t.getUint8(r+50),h=c>=2?d>0?d*.25:l?14:10:0,u=c>=2?t.getInt8(r+51):0,f=t.getUint32(r+0,!0),m=(f&Dx)!==0,v=m?.12+(f>>>8&255)/255*.88:void 0,p=m?(f>>>16&255)/255:void 0,g=m?(f>>>24&255)/255:void 0;i[n]={slotIndex:n,flags:f,panDeg:t.getFloat32(r+4,!0),tiltDeg:t.getFloat32(r+8,!0),dimmer:t.getFloat32(r+12,!0),c0:t.getFloat32(r+16,!0),c1:t.getFloat32(r+20,!0),c2:t.getFloat32(r+24,!0),white:t.getFloat32(r+28,!0),amber:t.getFloat32(r+32,!0),uv:t.getFloat32(r+36,!0),beamAngleDeg:t.getFloat32(r+40,!0),wheel1Id:t.getUint16(r+44,!0),wheel2Id:t.getUint16(r+46,!0),shutterMode:t.getUint8(r+48),strobeRateHz:t.getFloat32(r+52,!0),openDuty:t.getFloat32(r+56,!0),shutterAnchorMs:t.getUint32(r+60,!0),prismFacets:c,prismLinear:l,prismSpreadDeg:h,prismRpm:u,...m?{iris:v,frost:p,beamEdge:g}:{}}}return{header:e,records:i}}function Ui(s){return s<0?0:s>1?1:s}function ad(s,e,t){let i=e?.mixer??"rgb",n=1,r=1,o=1;i==="rgb"?(n=Ui(s.c0+s.white*.92+s.amber*1+s.uv*.35),r=Ui(s.c1+s.white*.92+s.amber*.55+s.uv*.05),o=Ui(s.c2+s.white*.92+s.uv*.95)):i==="cmy"&&(n=Ui(1-s.c0+s.white*.35+s.amber*.45),r=Ui(1-s.c1+s.white*.35+s.amber*.2),o=Ui(1-s.c2+s.white*.35+s.uv*.45));let a=[n,r,o],c=[n,r,o],l=0;if(e&&s.wheel1Id!==nd){let x=e.wheel1.find(_=>_.id===s.wheel1Id);x&&(a=[n*x.colorA[0],r*x.colorA[1],o*x.colorA[2]],c=[n*x.colorB[0],r*x.colorB[1],o*x.colorB[2]],l=Ui(x.splitMix))}if(e&&s.wheel2Id!==nd){let x=e.wheel2.find(_=>_.id===s.wheel2Id);x&&(a=[a[0]*x.colorA[0],a[1]*x.colorA[1],a[2]*x.colorA[2]],c=[c[0]*x.colorB[0],c[1]*x.colorB[1],c[2]*x.colorB[2]],l=Math.max(l,Ui(x.splitMix)))}let d=!0,h=Ui(s.dimmer),u=Ui(s.openDuty>0?s.openDuty:.35);if((s.flags&Lx)!==0)h=0,d=!1;else if(s.shutterMode===1)d=!1;else if(s.shutterMode===2&&s.strobeRateHz>.05)d=Math.max(0,(t-s.shutterAnchorMs)*.001)*s.strobeRateHz%1<u;else if(s.shutterMode===3&&s.strobeRateHz>.05){let _=Math.max(0,(t-s.shutterAnchorMs)*.001)*s.strobeRateHz%1,C=_<.5?_*2:(1-_)*2;h*=.15+.85*C,d=!0}else if(s.shutterMode===4&&s.strobeRateHz>.05){let x=Math.max(0,(t-s.shutterAnchorMs)*.001),_=Math.floor(x*s.strobeRateHz),C=Math.sin((_+1)*12.9898+s.slotIndex*78.233)*43758.5453;d=C-Math.floor(C)<u}let f=s.beamAngleDeg>.5?s.beamAngleDeg:e?.minBeamDeg??16,m=s.prismFacets!==void 0&&s.prismFacets>=2?Math.min(8,Math.round(s.prismFacets)):1,v=m>=2?!!s.prismLinear:!1,p=m>=2?s.prismSpreadDeg&&s.prismSpreadDeg>0?s.prismSpreadDeg:v?14:10:0,g=m>=2?s.prismRpm??0:0,y=m>=2&&Math.abs(g)>.01?t*.001*(g*Math.PI*2/60)%(Math.PI*2):0,w=e?.category==="wash"||e?.category==="uplight"?.72:.14,b=s.iris!==void 0?Math.max(.12,Math.min(1,s.iris)):1,R=s.frost!==void 0?Ui(s.frost):0,S=s.beamEdge!==void 0?Ui(s.beamEdge):w;return{panRad:s.panDeg*Math.PI/180,tiltRad:s.tiltDeg*Math.PI/180,dimmer:h,colorA:a,colorB:c,splitMix:l,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:m,prismSpread:p*Math.PI/180,prismAngle:y,prismRpm:g,prismLinear:v,zoomRad:Math.max(1.5,Math.min(140,f))*Math.PI/180,focus:0,frost:R,iris:b,beamEdge:S,strobeHz:s.shutterMode===2?s.strobeRateHz:0,strobeOn:d,shutterMode:s.shutterMode,openDuty:u,shutterAnchorMs:s.shutterAnchorMs}}var Nx=new Set(["home","top","front","side","fit"]),Ux=new Set(["auto","lite","balanced","ultra"]),ld=new Set(["off","light","medium","heavy"]),Bx=new Set(["off","name","id","address","selected"]),Ox=new Set(["live","setup"]),Hx=new Set(["select","move","rotate","aim"]),cd=new Set(["hung","upright","floor","side","world"]);function Tr(s){return Array.isArray(s)&&s.length===3&&typeof s[0]=="number"&&typeof s[1]=="number"&&typeof s[2]=="number"&&Number.isFinite(s[0])&&Number.isFinite(s[1])&&Number.isFinite(s[2])}function hd(s){return Array.isArray(s)&&s.length===4&&typeof s[0]=="number"&&typeof s[1]=="number"&&typeof s[2]=="number"&&typeof s[3]=="number"&&Number.isFinite(s[0])&&Number.isFinite(s[1])&&Number.isFinite(s[2])&&Number.isFinite(s[3])}function zx(s,e,t,i,n){return!i||i===t||s!==i?!1:n&&n!=="null"?e===n:!0}var Da=class{constructor(){T(this,"handlers",new Set);T(this,"onMessageBound");T(this,"disposed",!1);this.onMessageBound=e=>{this.disposed||zx(e.source,e.origin,window,window.parent,window.location.origin)&&this.handleRawInbound(e.data)},window.addEventListener("message",this.onMessageBound),window.sxViz={...window.sxViz??{},receive:e=>{this.disposed||this.handleRawInbound(e)}}}onMessage(e){return this.handlers.add(e),()=>{this.handlers.delete(e)}}send(e){if(this.disposed)return;let t=JSON.stringify(e);try{let i=window.chrome?.webview;if(i&&typeof i.postMessage=="function"){i.postMessage(t);return}let n=window.webkit?.messageHandlers?.sx;if(n&&typeof n.postMessage=="function"){n.postMessage(t);return}if(window.parent&&typeof window.parent.postMessage=="function"&&window.parent!==window){let r=window.location.origin&&window.location.origin!=="null"?window.location.origin:"*";window.parent.postMessage(t,r)}}catch(i){console.error("[sxViz] bridge send failed:",i)}}sendError(e){this.send({type:"error",message:e})}dispose(){this.disposed=!0,window.removeEventListener("message",this.onMessageBound),this.handlers.clear()}handleRawInbound(e){let t=e;if(typeof e=="string"){let n=e.trim();if(!n.startsWith("{"))return;try{t=JSON.parse(n)}catch(r){this.sendError(`Invalid JSON message: ${String(r)}`);return}}let i=kx(t);if(i)for(let n of this.handlers)try{n(i)}catch(r){this.sendError(`Bridge handler error: ${String(r)}`)}}};function kx(s){if(!s||typeof s!="object")return null;let e=s,t=e.type;if(typeof t!="string")return null;switch(t){case"active.set":return typeof e.active!="boolean"?null:{type:"active.set",active:e.active};case"view.options":{let i={type:"view.options"};if(typeof e.tier=="string"&&Ux.has(e.tier)&&(i.tier=e.tier),typeof e.fpsCap=="number"&&Number.isFinite(e.fpsCap)&&(i.fpsCap=Math.max(0,Math.min(120,e.fpsCap))),typeof e.haze=="number"&&Number.isFinite(e.haze))i.haze=Math.max(0,Math.min(1,e.haze));else if(typeof e.haze=="string"&&ld.has(e.haze)){let n=e.haze;i.hazePreset=n,i.haze=Qn[n]}if(typeof e.hazePreset=="string"&&ld.has(e.hazePreset)){let n=e.hazePreset;i.hazePreset=n,i.haze=Qn[n]}return typeof e.ambient=="number"&&Number.isFinite(e.ambient)&&(i.ambient=Math.max(0,Math.min(1,e.ambient))),typeof e.exposure=="number"&&Number.isFinite(e.exposure)&&(i.exposure=Math.max(.2,Math.min(3,e.exposure))),typeof e.labels=="boolean"&&(i.labels=e.labels),typeof e.labelMode=="string"&&Bx.has(e.labelMode)&&(i.labelMode=e.labelMode),typeof e.lineMode=="boolean"&&(i.lineMode=e.lineMode),typeof e.showPeople=="boolean"&&(i.showPeople=e.showPeople),i}case"camera.preset":{if(typeof e.name=="string"){let i=e.name.trim();if(Nx.has(i)||i.length>0&&i.length<=64&&/^[a-zA-Z0-9 _-]+$/.test(i))return{type:"camera.preset",name:i}}return null}case"select.set":{if(!Array.isArray(e.ids))return null;let i=[];for(let n of e.ids)if(n&&typeof n=="object"&&typeof n.fixtureId=="string"){let r=n,o=typeof r.member=="number"&&Number.isFinite(r.member)?Math.max(0,Math.floor(r.member)):0;i.push({fixtureId:r.fixtureId,member:o})}return{type:"select.set",ids:i}}case"mode.set":return typeof e.mode=="string"&&Ox.has(e.mode)?{type:"mode.set",mode:e.mode}:null;case"tool.set":return typeof e.tool=="string"&&Hx.has(e.tool)?{type:"tool.set",tool:e.tool}:null;case"scene":return e.version===1&&e.scene&&typeof e.scene=="object"?{type:"scene.load",envelope:e}:null;case"scene.load":{if(e.envelope&&typeof e.envelope=="object")return{type:"scene.load",envelope:e.envelope};if(e.scene&&typeof e.scene=="object"){let i=e.scene;if(i.type==="scene"&&i.version===1&&i.scene)return{type:"scene.load",envelope:i};if(i.room&&Array.isArray(i.fixtures))return{type:"scene.load",scene:e.scene,revision:typeof e.revision=="number"?e.revision:void 0,patchRevision:typeof e.patchRevision=="number"?e.patchRevision:void 0}}return null}case"scene.patch":{let i=[];if(Array.isArray(e.fixtures))for(let n of e.fixtures){if(!n||typeof n!="object")continue;let r=n;if(typeof r.fixtureId!="string")continue;let o={fixtureId:r.fixtureId,member:typeof r.member=="number"&&Number.isFinite(r.member)?Math.max(0,Math.floor(r.member)):0};Tr(r.position)&&(o.position=r.position),hd(r.rotation)&&(o.rotation=r.rotation),typeof r.mount=="string"&&cd.has(r.mount)&&(o.mount=r.mount),(typeof r.parentId=="string"||r.parentId===null)&&(o.parentId=r.parentId),typeof r.distanceAlongM=="number"&&Number.isFinite(r.distanceAlongM)&&(o.distanceAlongM=r.distanceAlongM),typeof r.hiddenByRig=="boolean"&&(o.hiddenByRig=r.hiddenByRig),typeof r.throwsLight=="boolean"&&(o.throwsLight=r.throwsLight),typeof r.locked=="boolean"&&(o.locked=r.locked),i.push(o)}return{type:"scene.patch",revision:typeof e.revision=="number"?e.revision:void 0,room:e.room&&typeof e.room=="object"?e.room:void 0,fixtures:i}}case"preview.ghost":{if(!Array.isArray(e.items))return null;let i=[];for(let n of e.items){if(!n||typeof n!="object")continue;let r=n;if(!Tr(r.position)||!hd(r.rotation))continue;let o=typeof r.mount=="string"&&cd.has(r.mount)?r.mount:"hung";i.push({label:typeof r.label=="string"?r.label:void 0,position:r.position,rotation:r.rotation,mount:o})}return{type:"preview.ghost",items:i}}case"stream.open":return typeof e.streamPath!="string"||e.streamPath.length===0?null:{type:"stream.open",version:typeof e.version=="number"?e.version:1,streamPath:e.streamPath};case"stream.close":return{type:"stream.close"};case"aim.set":{if(typeof e.enabled!="boolean")return null;let i={type:"aim.set",enabled:e.enabled};return e.target===null?i.target=null:Tr(e.target)&&(i.target=e.target),typeof e.aimPath=="string"&&e.aimPath.startsWith("/")&&(i.aimPath=e.aimPath),i}case"media.snapshot":return{type:"media.snapshot"};case"media.record":{if(e.action!=="start"&&e.action!=="stop")return null;let i=typeof e.fps=="number"&&Number.isFinite(e.fps)?Math.max(15,Math.min(30,e.fps)):void 0;return{type:"media.record",action:e.action,fps:i}}case"camera.path":{let i=e.action;if(i!=="addKey"&&i!=="clear"&&i!=="play"&&i!=="stop"&&i!=="setKeys")return null;let n=Array.isArray(e.keys)?e.keys.filter(r=>!!r&&typeof r=="object").filter(r=>Tr(r.position)&&Tr(r.target)).map(r=>({position:r.position,target:r.target,fovDeg:typeof r.fovDeg=="number"&&Number.isFinite(r.fovDeg)?Math.max(15,Math.min(100,r.fovDeg)):void 0,durationSec:typeof r.durationSec=="number"&&Number.isFinite(r.durationSec)?Math.max(.2,Math.min(60,r.durationSec)):void 0})):void 0;return{type:"camera.path",action:i,keys:n,loop:typeof e.loop=="boolean"?e.loop:void 0}}case"view.presentation":return typeof e.enabled!="boolean"?null:{type:"view.presentation",enabled:e.enabled};default:return null}}var Gx=/^[A-Za-z0-9._~-]{8,256}$/;function ud(s){if(!s)return null;let e=s.trim();return!e.startsWith("/")||e.startsWith("//")||/[\r\n]/.test(e)?null:e}function Vx(s){let e=ud(s.get("streamPath"));if(e&&e.startsWith("/api/viz/stream"))return e;let t=(s.get("ticket")??s.get("streamTicket")??"").trim();return t&&Gx.test(t)?`/api/viz/stream?ticket=${encodeURIComponent(t)}`:null}function dd(s){try{let e=new URL(s),t=!1;for(let i of["ticket","streamTicket","streamPath"])e.searchParams.has(i)&&(e.searchParams.delete(i),t=!0);return t?e.toString():s}catch{return s}}function fd(s){let e=new URLSearchParams(s),t=e.get("host"),i="standalone";(t==="webview"||t==="iframe"||t==="window"||t==="dock")&&(i=t);let n=e.get("tier"),r=n==="lite"||n==="balanced"||n==="ultra"||n==="auto"?n:"auto",o=Vx(e),c=e.get("mock")==="1"||i==="standalone"&&o===null,l=i==="dock",d=e.get("standalone")==="1"||i==="standalone"&&e.get("standalone")!=="0",h=e.get("hazeBar")!=="0",u=e.get("mediaBar")==="1"||!l&&e.get("mediaBar")!=="0"&&h,f=e.get("fpsCap"),m=f!==null?Number(f):NaN,v=Number.isFinite(m)&&m>=0?m:null,p=ud(e.get("aimRoute"));return{mock:c,requestedTier:r,host:i,standaloneHud:d,showHazeBar:h,showMediaBar:u,initialFpsCap:v,initialStreamPath:o,aimRoute:p}}var Wx=`
uniform mat4 uTextureMatrix;
varying vec4 vReflUv;
varying vec3 vWorldPos;

void main() {
  vec4 worldPos = modelMatrix * vec4( position, 1.0 );
  vWorldPos = worldPos.xyz;
  vReflUv = uTextureMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,Xx=`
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
`,Fa=class{constructor(e){T(this,"mesh");T(this,"tier","balanced");T(this,"halfFloatSupported");T(this,"renderTarget",null);T(this,"material");T(this,"virtualCamera",new Gt);T(this,"reflectorPlane",new fi);T(this,"normal",new L);T(this,"reflectorWorldPosition",new L);T(this,"cameraWorldPosition",new L);T(this,"rotationMatrix",new Ze);T(this,"lookAtPosition",new L(0,0,-1));T(this,"clipPlane",new ht);T(this,"view",new L);T(this,"target",new L);T(this,"q",new ht);T(this,"textureMatrix",new Ze);T(this,"dummyTex");this.halfFloatSupported=e,this.dummyTex=new wi(new Uint8Array([0,0,0,255]),1,1,Rt),this.dummyTex.needsUpdate=!0,this.material=new Nt({vertexShader:Wx,fragmentShader:Xx,uniforms:{uReflectionMap:{value:this.dummyTex},uTextureMatrix:{value:this.textureMatrix},uTexelSize:{value:new Ce(1/512,1/512)},uDanceRect:{value:new ht(0,0,4.25,4.25)},uDanceStrength:{value:.44},uOuterStrength:{value:.14}},transparent:!0,depthWrite:!1,blending:In,toneMapped:!1});let t=new gt(18,24);this.mesh=new W(t,this.material),this.mesh.rotation.x=-Math.PI*.5,this.mesh.position.y=.008,this.mesh.renderOrder=2,this.mesh.name="FloorReflectionOverlay",this.mesh.visible=!1}isEnabled(){return this.tier!=="lite"&&this.renderTarget!==null}setTier(e){this.tier=e,this.rebuildTarget()}setRoom(e){let t=this.mesh.geometry;this.mesh.geometry=new gt(e.width,e.length),t.dispose();let i=e.danceFloorOffsetX??0,n=e.danceFloorOffsetZ??0,r=Math.max(0,e.danceFloorWidth*.5),o=Math.max(0,e.danceFloorLength*.5);this.material.uniforms.uDanceRect.value.set(i,n,r,o)}forceRebuild(){this.rebuildTarget()}render(e,t,i,n=[]){if(this.tier==="lite"||!this.renderTarget){this.mesh.visible=!1;return}if(i.updateMatrixWorld(),this.mesh.updateMatrixWorld(),this.reflectorWorldPosition.setFromMatrixPosition(this.mesh.matrixWorld),this.cameraWorldPosition.setFromMatrixPosition(i.matrixWorld),this.rotationMatrix.extractRotation(this.mesh.matrixWorld),this.normal.set(0,0,1).applyMatrix4(this.rotationMatrix),this.view.subVectors(this.reflectorWorldPosition,this.cameraWorldPosition),this.view.dot(this.normal)>0||this.cameraWorldPosition.y<=.04){this.mesh.visible=!1;return}this.view.reflect(this.normal).negate(),this.view.add(this.reflectorWorldPosition),this.rotationMatrix.extractRotation(i.matrixWorld),this.lookAtPosition.set(0,0,-1).applyMatrix4(this.rotationMatrix),this.lookAtPosition.add(this.cameraWorldPosition),this.target.subVectors(this.reflectorWorldPosition,this.lookAtPosition),this.target.reflect(this.normal).negate(),this.target.add(this.reflectorWorldPosition),this.virtualCamera.position.copy(this.view),this.virtualCamera.up.set(0,1,0).applyMatrix4(this.rotationMatrix),this.virtualCamera.up.reflect(this.normal),this.virtualCamera.lookAt(this.target),this.virtualCamera.near=i.near,this.virtualCamera.far=i.far,this.virtualCamera.fov=i.fov,this.virtualCamera.aspect=i.aspect,this.virtualCamera.updateMatrixWorld(),this.virtualCamera.projectionMatrix.copy(i.projectionMatrix),this.virtualCamera.projectionMatrix.elements[8]*=-1,this.virtualCamera.projectionMatrix.elements[12]*=-1,this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.virtualCamera.projectionMatrix),this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse),this.textureMatrix.multiply(this.mesh.matrixWorld),this.reflectorPlane.setFromNormalAndCoplanarPoint(this.normal,this.reflectorWorldPosition),this.reflectorPlane.applyMatrix4(this.virtualCamera.matrixWorldInverse),this.clipPlane.set(this.reflectorPlane.normal.x,this.reflectorPlane.normal.y,this.reflectorPlane.normal.z,this.reflectorPlane.constant);let r=this.virtualCamera.projectionMatrix;this.q.x=(Math.sign(this.clipPlane.x)+r.elements[8])/r.elements[0],this.q.y=(Math.sign(this.clipPlane.y)+r.elements[9])/r.elements[5],this.q.z=-1,this.q.w=(1+r.elements[10])/r.elements[14];let o=this.clipPlane.dot(this.q);Math.abs(o)>1e-6&&(this.clipPlane.multiplyScalar(2/o),r.elements[2]=this.clipPlane.x,r.elements[6]=this.clipPlane.y,r.elements[10]=this.clipPlane.z+1-.004,r.elements[14]=this.clipPlane.w);let a=n.map(d=>d.visible);for(let d of n)d.visible=!1;this.mesh.visible=!1;let c=e.getRenderTarget(),l=e.toneMapping;e.toneMapping=vi,e.setRenderTarget(this.renderTarget),e.setViewport(0,0,this.renderTarget.width,this.renderTarget.height),e.clear(!0,!0,!1),e.render(t,this.virtualCamera),e.toneMapping=l,e.setRenderTarget(c);for(let d=0;d<n.length;d++)n[d].visible=a[d];this.mesh.visible=!0}dispose(){this.disposeTarget(),this.mesh.geometry.dispose(),this.material.dispose(),this.dummyTex.dispose()}rebuildTarget(){if(this.disposeTarget(),this.tier==="lite"){this.mesh.visible=!1,this.material.uniforms.uReflectionMap.value=this.dummyTex;return}let e=this.tier==="ultra"?768:512,t=this.halfFloatSupported?gi:Jt;this.renderTarget=new Lt(e,e,{type:t,format:Rt,minFilter:mt,magFilter:mt,depthBuffer:!0,stencilBuffer:!1}),this.material.uniforms.uReflectionMap.value=this.renderTarget.texture,this.material.uniforms.uTexelSize.value.set(1/e,1/e),this.material.uniforms.uDanceStrength.value=this.tier==="ultra"?.36:.32,this.material.uniforms.uOuterStrength.value=this.tier==="ultra"?.1:.08}disposeTarget(){this.renderTarget&&(this.renderTarget.dispose(),this.renderTarget=null)}};var Na=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,qx=`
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
`,Yx=`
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
`,Zx=`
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
`,Kx=`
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
`,Ua=class{constructor(e){T(this,"tier","balanced");T(this,"width",1);T(this,"height",1);T(this,"exposure",1.12);T(this,"halfFloatSupported",!0);T(this,"hdrTarget",null);T(this,"hdrDepthTex",null);T(this,"volTarget",null);T(this,"bloomDownTargets",[]);T(this,"bloomUpTargets",[]);T(this,"quadScene",new Gi);T(this,"quadCamera",new Xn(-1,1,1,-1,0,1));T(this,"quadGeo",new gt(2,2));T(this,"quadMesh");T(this,"brightMat");T(this,"downMat");T(this,"upMat");T(this,"compositeMat");T(this,"dummyTex");this.halfFloatSupported=e,this.dummyTex=new wi(new Uint8Array([0,0,0,255]),1,1,Rt),this.dummyTex.needsUpdate=!0,this.brightMat=new Nt({vertexShader:Na,fragmentShader:qx,uniforms:{uInput:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uUseVolumetric:{value:0},uThreshold:{value:.82},uKnee:{value:.45}},depthTest:!1,depthWrite:!1}),this.downMat=new Nt({vertexShader:Na,fragmentShader:Yx,uniforms:{uInput:{value:this.dummyTex},uTexelSize:{value:new Ce(1,1)}},depthTest:!1,depthWrite:!1}),this.upMat=new Nt({vertexShader:Na,fragmentShader:Zx,uniforms:{uInput:{value:this.dummyTex},uHigher:{value:this.dummyTex},uTexelSize:{value:new Ce(1,1)},uBlend:{value:.85}},depthTest:!1,depthWrite:!1}),this.compositeMat=new Nt({vertexShader:Na,fragmentShader:Kx,uniforms:{uScene:{value:this.dummyTex},uBloom:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uVolTexelSize:{value:new Ce(1/640,1/400)},uUseVolumetric:{value:0},uBloomStrength:{value:.34},uExposure:{value:this.exposure}},depthTest:!1,depthWrite:!1}),this.quadMesh=new W(this.quadGeo,this.compositeMat),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh)}setExposure(e){this.exposure=Math.max(.2,Math.min(3,e)),this.compositeMat.uniforms.uExposure.value=this.exposure}setTier(e,t,i){let n=e!==this.tier||t!==this.width||i!==this.height;this.tier=e,this.width=Math.max(2,Math.floor(t)),this.height=Math.max(2,Math.floor(i)),n&&this.rebuildTargets()}forceRebuild(e,t){this.width=Math.max(2,Math.floor(e)),this.height=Math.max(2,Math.floor(t)),this.rebuildTargets()}resize(e,t){let i=Math.max(2,Math.floor(e)),n=Math.max(2,Math.floor(t));i===this.width&&n===this.height||(this.width=i,this.height=n,this.tier!=="lite"&&this.rebuildTargets())}render(e,t,i,n){if(this.tier==="lite"||!this.hdrTarget||this.bloomDownTargets.length===0){e.toneMapping=fr,e.toneMappingExposure=this.exposure*1.45,e.setRenderTarget(null),e.setViewport(0,0,e.domElement.width/e.getPixelRatio(),e.domElement.height/e.getPixelRatio()),e.clear(!0,!0,!1),e.render(t,i);return}e.toneMapping=vi,e.setRenderTarget(this.hdrTarget),e.setViewport(0,0,this.hdrTarget.width,this.hdrTarget.height),e.clear(!0,!0,!1),e.render(t,i);let r=!1;this.tier==="ultra"&&this.volTarget&&this.hdrDepthTex&&(n.renderUltraPass(e,i,this.volTarget,this.hdrDepthTex),r=!0),this.brightMat.uniforms.uInput.value=this.hdrTarget.texture,this.brightMat.uniforms.uVolumetric.value=r?this.volTarget.texture:this.dummyTex,this.brightMat.uniforms.uUseVolumetric.value=r?1:0,this.renderPass(e,this.brightMat,this.bloomDownTargets[0]);for(let c=1;c<this.bloomDownTargets.length;c++){let l=this.bloomDownTargets[c-1],d=this.bloomDownTargets[c];this.downMat.uniforms.uInput.value=l.texture,this.downMat.uniforms.uTexelSize.value.set(1/l.width,1/l.height),this.renderPass(e,this.downMat,d)}let o=this.bloomDownTargets.length-1,a=this.bloomDownTargets[o].texture;for(let c=o-1;c>=0;c--){let l=this.bloomDownTargets[c],d=this.bloomUpTargets[c],h=c===o-1?this.bloomDownTargets[o]:this.bloomUpTargets[c+1];this.upMat.uniforms.uInput.value=h.texture,this.upMat.uniforms.uHigher.value=l.texture,this.upMat.uniforms.uTexelSize.value.set(1/h.width,1/h.height),this.renderPass(e,this.upMat,d),a=d.texture}this.compositeMat.uniforms.uScene.value=this.hdrTarget.texture,this.compositeMat.uniforms.uBloom.value=a,this.compositeMat.uniforms.uVolumetric.value=r?this.volTarget.texture:this.dummyTex,r&&this.volTarget&&this.compositeMat.uniforms.uVolTexelSize.value.set(1/this.volTarget.width,1/this.volTarget.height),this.compositeMat.uniforms.uUseVolumetric.value=r?1:0,this.compositeMat.uniforms.uBloomStrength.value=this.tier==="ultra"?.42:.32,this.compositeMat.uniforms.uExposure.value=this.exposure*1.45,this.renderPass(e,this.compositeMat,null)}dispose(){this.disposeTargets(),this.quadGeo.dispose(),this.brightMat.dispose(),this.downMat.dispose(),this.upMat.dispose(),this.compositeMat.dispose(),this.dummyTex.dispose()}renderPass(e,t,i){if(this.quadMesh.material=t,e.setRenderTarget(i),i)e.setViewport(0,0,i.width,i.height);else{let n=e.getPixelRatio();e.setViewport(0,0,e.domElement.width/n,e.domElement.height/n)}e.render(this.quadScene,this.quadCamera)}rebuildTargets(){if(this.disposeTargets(),this.tier==="lite")return;let e=this.halfFloatSupported?gi:Jt;this.tier==="ultra"&&(this.hdrDepthTex=new Ri(this.width,this.height),this.hdrDepthTex.format=Si,this.hdrDepthTex.type=mi,this.hdrDepthTex.minFilter=pt,this.hdrDepthTex.magFilter=pt);let t={type:e,format:Rt,minFilter:mt,magFilter:mt,depthBuffer:!0,stencilBuffer:!1};if(this.hdrDepthTex&&(t.depthTexture=this.hdrDepthTex),this.hdrTarget=new Lt(this.width,this.height,t),this.tier==="ultra"){let o=Math.max(2,Math.floor(this.width*.5)),a=Math.max(2,Math.floor(this.height*.5));this.volTarget=new Lt(o,a,{type:e,format:Rt,minFilter:mt,magFilter:mt,depthBuffer:!1,stencilBuffer:!1})}let i=this.tier==="ultra"?7:5,n=Math.max(2,Math.floor(this.width*.5)),r=Math.max(2,Math.floor(this.height*.5));for(let o=0;o<i;o++)this.bloomDownTargets.push(new Lt(n,r,{type:e,format:Rt,minFilter:mt,magFilter:mt,depthBuffer:!1,stencilBuffer:!1})),o<i-1&&this.bloomUpTargets.push(new Lt(n,r,{type:e,format:Rt,minFilter:mt,magFilter:mt,depthBuffer:!1,stencilBuffer:!1})),n=Math.max(2,Math.floor(n*.5)),r=Math.max(2,Math.floor(r*.5))}disposeTargets(){this.hdrDepthTex&&(this.hdrDepthTex.dispose(),this.hdrDepthTex=null),this.hdrTarget&&(this.hdrTarget.dispose(),this.hdrTarget=null),this.volTarget&&(this.volTarget.dispose(),this.volTarget=null);for(let e of this.bloomDownTargets)e.dispose();for(let e of this.bloomUpTargets)e.dispose();this.bloomDownTargets.length=0,this.bloomUpTargets.length=0}};var Ba=["open","dots","star","tunnel","bars","breakup","triangle","spiral","rings","grid"],Bs=2048,Fn=8,Rr=Bs/Fn,Oa=class{constructor(e=4){T(this,"texture");T(this,"canvas");T(this,"ctx");this.canvas=document.createElement("canvas"),this.canvas.width=Bs,this.canvas.height=Bs;let t=this.canvas.getContext("2d");if(!t)throw new Error("Could not create 2D canvas context for GoboAtlas");this.ctx=t,this.drawStockGobos(),this.texture=new Ti(this.canvas),this.texture.flipY=!1,this.texture.generateMipmaps=!0,this.texture.minFilter=Xi,this.texture.magFilter=mt,this.texture.wrapS=Kt,this.texture.wrapT=Kt,this.texture.anisotropy=Math.min(4,e),this.texture.needsUpdate=!0}getSlotRect(e){if(e<=0||e>=Fn*Fn)return{u0:0,v0:0,uSize:0,vSize:0};let t=e%Fn,i=Math.floor(e/Fn),n=10/Bs,r=1/Fn;return{u0:t*r+n,v0:i*r+n,uSize:r-n*2,vSize:r-n*2}}matchSlotByName(e){let t=e.toLowerCase();for(let i=1;i<Ba.length;i++)if(t.includes(Ba[i]))return i;return 0}dispose(){this.texture.dispose()}drawStockGobos(){let e=this.ctx;e.fillStyle="#000000",e.fillRect(0,0,Bs,Bs);for(let t=0;t<Ba.length;t++){let i=t%Fn,n=Math.floor(t/Fn),r=i*Rr,o=n*Rr,a=r+Rr*.5,c=o+Rr*.5,l=Rr*.41;switch(e.save(),e.beginPath(),e.arc(a,c,l,0,Math.PI*2),e.clip(),e.fillStyle="#ffffff",e.strokeStyle="#ffffff",Ba[t]){case"open":{e.beginPath(),e.arc(a,c,l,0,Math.PI*2),e.fill();break}case"dots":{this.fillCircle(e,a,c,l*.14);for(let d=0;d<8;d++){let h=d/8*Math.PI*2;this.fillCircle(e,a+Math.cos(h)*l*.68,c+Math.sin(h)*l*.68,l*.13)}for(let d=0;d<4;d++){let h=d/4*Math.PI*2+Math.PI*.25;this.fillCircle(e,a+Math.cos(h)*l*.36,c+Math.sin(h)*l*.36,l*.1)}break}case"star":{e.beginPath();for(let h=0;h<16;h++){let u=h%2===0?l*.94:l*.34,f=h/16*Math.PI*2-Math.PI*.5,m=a+Math.cos(f)*u,v=c+Math.sin(f)*u;h===0?e.moveTo(m,v):e.lineTo(m,v)}e.closePath(),e.fill();break}case"tunnel":{let d=[.24,.48,.72,.9];for(let h=0;h<d.length;h++){let u=l*d[h],f=6+h*2;e.lineWidth=l*.095;for(let m=0;m<f;m++){let v=m/f*Math.PI*2+h*.25,p=v+Math.PI*2/(f*1.85);e.beginPath(),e.arc(a,c,u,v,p),e.stroke()}}break}case"bars":{let h=l*2/9;for(let u=0;u<5;u++){let f=a-l+u*h*2;e.fillRect(f,c-l,h*.92,l*2)}break}case"breakup":{let d=1337,h=()=>(d=d*16807%2147483647,(d-1)/2147483646);for(let u=0;u<34;u++){let f=h()*Math.PI*2,m=Math.sqrt(h())*l*.82,v=l*(.07+h()*.13);e.save(),e.translate(a+Math.cos(f)*m,c+Math.sin(f)*m),e.rotate(h()*Math.PI),e.beginPath(),e.ellipse(0,0,v*1.4,v*.7,0,0,Math.PI*2),e.fill(),e.restore()}break}case"triangle":{for(let d=0;d<3;d++){let h=d/3*Math.PI*2-Math.PI*.5,u=a+Math.cos(h)*l*.44,f=c+Math.sin(h)*l*.44;e.beginPath();for(let m=0;m<3;m++){let v=h+m/3*Math.PI*2,p=u+Math.cos(v)*l*.34,g=f+Math.sin(v)*l*.34;m===0?e.moveTo(p,g):e.lineTo(p,g)}e.closePath(),e.fill()}break}case"spiral":{for(let h=0;h<6;h++){let u=h/6*Math.PI*2;e.beginPath(),e.moveTo(a,c),e.quadraticCurveTo(a+Math.cos(u+.45)*l*.55,c+Math.sin(u+.45)*l*.55,a+Math.cos(u+.12)*l*.94,c+Math.sin(u+.12)*l*.94),e.lineTo(a+Math.cos(u+.44)*l*.94,c+Math.sin(u+.44)*l*.94),e.quadraticCurveTo(a+Math.cos(u+.72)*l*.55,c+Math.sin(u+.72)*l*.55,a,c),e.closePath(),e.fill()}break}case"rings":{e.lineWidth=l*.1;for(let d of[.22,.5,.78])e.beginPath(),e.arc(a,c,l*d,0,Math.PI*2),e.stroke();break}case"grid":{let h=l*1.6,u=h/4,f=u*.24;for(let m=0;m<4;m++)for(let v=0;v<4;v++)e.fillRect(a-h*.5+v*u+f*.5,c-h*.5+m*u+f*.5,u-f,u-f);break}}e.restore()}}fillCircle(e,t,i,n){e.beginPath(),e.arc(t,i,n,0,Math.PI*2),e.fill()}};var Ci=16,Fc=4,Ha=class{constructor(){T(this,"matrices",[]);T(this,"tilesRedrawnThisFrame",0);T(this,"target",null);T(this,"depthTexture",null);T(this,"fallbackDepthTex");T(this,"shadowCamera",new Gt(45,1,.25,25));T(this,"depthMaterial",new ws({depthPacking:Ta}));T(this,"cache",[]);T(this,"tmpTarget",new L);T(this,"tmpUp",new L);T(this,"tmpMatrix",new Ze);T(this,"atlasSize",0);T(this,"enabled",!1);T(this,"maxTilesPerFrame",6);let e=new Uint8Array([255,255,255,255]);this.fallbackDepthTex=new wi(e,1,1,Rt),this.fallbackDepthTex.needsUpdate=!0;for(let t=0;t<Ci;t++)this.matrices.push(new Ze),this.cache.push({pos:new L,dir:new L(0,-1,0),fovRad:.5,rangeM:15,sceneVersion:-1,valid:!1})}setTier(e){let t=e==="ultra"?4096:e==="balanced"?2048:0;this.maxTilesPerFrame=e==="ultra"?10:6,!(t===this.atlasSize&&this.enabled===t>0)&&(this.disposeTarget(),this.atlasSize=t,this.enabled=t>0,this.enabled&&(this.depthTexture=new Ri(t,t),this.depthTexture.format=Si,this.depthTexture.type=mi,this.depthTexture.minFilter=pt,this.depthTexture.magFilter=pt,this.depthTexture.generateMipmaps=!1,this.target=new Lt(t,t,{minFilter:pt,magFilter:pt,depthBuffer:!0,stencilBuffer:!1,depthTexture:this.depthTexture})),this.invalidateAll())}isEnabled(){return this.enabled&&this.target!==null}getTexture(){return this.depthTexture??this.fallbackDepthTex}getTexelSize(){return this.atlasSize>0?1/this.atlasSize:1}invalidateAll(){for(let e of this.cache)e.valid=!1}update(e,t,i,n,r){if(this.tilesRedrawnThisFrame=0,!this.enabled||!this.target)return 0;let o=[];for(let p of i){if(!p.active||p.slotIndex<0||p.slotIndex>=Ci)continue;let g=this.cache[p.slotIndex];(!g.valid||p.dirty||g.sceneVersion!==n||g.pos.distanceToSquared(p.position)>1e-4||g.dir.distanceToSquared(p.direction)>5e-4||Math.abs(g.fovRad-p.fovRad)>.002||Math.abs(g.rangeM-p.rangeM)>.05)&&o.push(p)}if(o.length===0)return 0;let a=e.getRenderTarget(),c=e.autoClear,l=t.overrideMaterial,d=new ht;e.getViewport(d);let h=new ht;e.getScissor(h);let u=e.getScissorTest(),f=[];for(let p of r)f.push(p.visible),p.visible=!1;e.setRenderTarget(this.target),e.autoClear=!1,t.overrideMaterial=this.depthMaterial;let m=this.atlasSize/Fc,v=Math.min(o.length,this.maxTilesPerFrame);for(let p=0;p<v;p++){let g=o[p],y=g.slotIndex,w=y%Fc,b=Math.floor(y/Fc),R=He.clamp(He.radToDeg(g.fovRad)*1.15,10,130);this.shadowCamera.fov=R,this.shadowCamera.aspect=1,this.shadowCamera.near=.18,this.shadowCamera.far=Math.max(4,g.rangeM+1),this.shadowCamera.position.copy(g.position),this.tmpUp.crossVectors(g.direction,g.right).normalize(),this.tmpUp.lengthSq()<.01&&this.tmpUp.set(0,1,0),this.shadowCamera.up.copy(this.tmpUp),this.tmpTarget.copy(g.position).add(g.direction),this.shadowCamera.lookAt(this.tmpTarget),this.shadowCamera.updateProjectionMatrix(),this.shadowCamera.updateMatrixWorld(!0),this.tmpMatrix.multiplyMatrices(this.shadowCamera.projectionMatrix,this.shadowCamera.matrixWorldInverse),this.matrices[y].copy(this.tmpMatrix);let S=w*m,x=b*m;e.setScissorTest(!0),e.setScissor(S,x,m,m),e.setViewport(S,x,m,m),e.clear(!1,!0,!1),e.render(t,this.shadowCamera);let _=this.cache[y];_.pos.copy(g.position),_.dir.copy(g.direction),_.fovRad=g.fovRad,_.rangeM=g.rangeM,_.sceneVersion=n,_.valid=!0,this.tilesRedrawnThisFrame++}e.setScissorTest(u),e.setScissor(h),e.setViewport(d),t.overrideMaterial=l,e.autoClear=c,e.setRenderTarget(a);for(let p=0;p<r.length;p++)r[p].visible=f[p];return this.tilesRedrawnThisFrame}dispose(){this.disposeTarget(),this.fallbackDepthTex.dispose(),this.depthMaterial.dispose()}disposeTarget(){this.depthTexture&&(this.depthTexture.dispose(),this.depthTexture=null),this.target&&(this.target.dispose(),this.target=null)}};var $x=`
varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;
`,Jx=`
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
`,jx=`
uniform sampler2D uStageLightState;
uniform int uStageLightCount;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Ci}];
uniform float uShadowsEnabled;
uniform float uShadowTexelSize;

varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;

float sxSampleShadowTile( int tileIndex, vec3 worldPos, vec3 worldNormal, vec3 lightDir ) {
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Ci} ) {
    return 1.0;
  }
  vec3 biasedPos = worldPos + worldNormal * 0.028;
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
  float bias = max( 0.0005, 0.0022 * ( 1.0 - ndotl ) );

  // 4-tap PCF for crisp yet smooth shadow edges
  float o = uShadowTexelSize * 1.1;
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
    float edgeSoftness = clamp( t7.z, 0.0, 1.0 );
    // Hard optical edge (edgeSoftness ~ 0) preserves razor-crisp spot/gobo boundary;
    // soft/frosted edge (edgeSoftness ~ 1) creates a velvety wash pool with wider penumbra.
    float effInner = min( tanInner, tanOuter * 0.985 );
    float spillWeight = mix( 0.075, 0.42, edgeSoftness );
    float poolOuter = max( tanOuter * mix( 1.24, 1.82, edgeSoftness ), 0.065 );

    float beamMask = 0.0;
    float spillPool = 0.0;
    bool isLinearPrism = ( flags & 8 ) != 0;
    if ( prismFacets > 1.5 ) {
      int facets = int( clamp( prismFacets + 0.5, 2.0, 8.0 ) );
      float facetGain = 1.0 / pow( float( facets ), 0.42 );
      float offsetTan = tan( prismSpread );
      float facetOuter = max( tanOuter * 0.92, 0.045 );
      float facetInner = min( effInner * 0.92, facetOuter * 0.98 );
      float facetPoolR = max( facetOuter * mix( 1.25, 1.75, edgeSoftness ), 0.075 );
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
          float goboFloor = mix( 0.05, 0.24, edgeSoftness );
          float goboField = mix( goboFloor, 1.0, g );
          beamMask += spot * goboField * facetGain;
        }
        if ( rTan < facetPoolR * 1.3 ) {
          float pr = rTan / facetPoolR;
          spillPool += exp( -3.0 * pr * pr ) * ( spillWeight * 0.65 ) * facetGain;
        }
      }
      // Unified soft floor bounce halo spanning the prism cluster
      float envR = length( localProj ) / max( offsetTan + facetOuter * 1.35, 0.12 );
      spillPool += exp( -2.4 * envR * envR ) * ( spillWeight * 0.55 );
    } else {
      float rTan = length( localProj );
      float spot = 1.0 - smoothstep( effInner, tanOuter, rTan );
      float rFrac = clamp( rTan / max( tanOuter, 0.001 ), 0.0, 1.0 );
      // Flat uniform field on hard profiles vs cosine-peaked IES falloff on soft washes
      float iesField = mix( 1.0, pow( max( 0.0, 1.0 - rFrac * rFrac ), 0.68 ), edgeSoftness * 0.78 );
      float g = sxSampleGobo( localProj, tanOuter, t5, t6.x, focusLod );
      float hasGobo = step( 0.0001, t5.z );
      float goboFloor = mix( 0.04, 0.24, edgeSoftness );
      float goboField = mix( 1.0, mix( goboFloor, 1.0, g ), hasGobo );
      beamMask = spot * iesField * goboField;
      // Soft atmospheric penumbra pool with smooth Gaussian falloff
      float pr = rTan / poolOuter;
      spillPool = exp( -2.85 * pr * pr ) * spillWeight;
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

    // Calibrated inverse-square photometric attenuation (1 / (d0^2 + d^2)) with smooth range window
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    float rSq = rangeRatio * rangeRatio;
    float window = clamp( 1.0 - rSq * rSq, 0.0, 1.0 );
    float atten = ( window * window ) / ( 1.32 + 0.145 * distSq );

    vec3 radiance = lightCol * ( intensity * atten * totalMask * shadow * 4.55 );
    // Slight hot center boost inside the direct beam core for realistic high-lux pools
    vec3 coreLift = vec3( beamMask * beamMask * 0.11 * intensity * atten * shadow );
    directDiff += ( radiance + coreLift ) * ( ndotl * 0.31830989 ) * stageAlbedo;

    vec3 halfVec = normalize( -rayDir + viewDirW );
    float ndoth = max( dot( worldNormal, halfVec ), 0.0 );
    float specAmt = pow( ndoth, specPow ) * specNorm * ndotl;
    directSpec += radiance * specAmt * max( specColor, vec3( 0.06 ) ) * 1.45;
  }
}
`,Qx=`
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
`;function pd(s,e){s.userData.sxStagePatched||(s.userData.sxStagePatched=!0,s.customProgramCacheKey=()=>"sx_stage_pbr_v1",s.onBeforeCompile=t=>{t.uniforms.uStageLightState=e.uStageLightState,t.uniforms.uStageLightCount=e.uStageLightCount,t.uniforms.uGoboAtlas=e.uGoboAtlas,t.uniforms.uShadowAtlas=e.uShadowAtlas,t.uniforms.uShadowMatrices=e.uShadowMatrices,t.uniforms.uShadowsEnabled=e.uShadowsEnabled,t.uniforms.uShadowTexelSize=e.uShadowTexelSize,t.vertexShader=$x+t.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Jx}`),t.fragmentShader=jx+t.fragmentShader.replace("#include <lights_fragment_end>",Qx)},s.needsUpdate=!0)}var qi=64,Nc=8;function ev(s,e,t,i,n,r,o){let a=He.clamp(s,.013,1.25),c=He.clamp(e,.12,1),l=He.clamp(t,0,1),d=He.clamp(i,0,1),h=He.clamp(n,0,1),u=Math.max(.012,a*(.18+.82*c)),f=Math.max(.016,r*(.36+.64*c)),m=.35+.65*c,v=Math.min(1.36,u+l*.22),p=He.clamp(Math.max(d,l*.94),0,1),g=He.lerp(.94,.18,p),y=v*g,w=2*Math.PI*(1-Math.cos(.15707963)),b=Math.max(1e-4,2*Math.PI*(1-Math.cos(a))),R=1/(1+l*.52),S=He.clamp(Math.pow(w/b,.38)*R,.38,3.3),x=o*m,_=o*m*He.clamp(Math.pow(w/b,.42)*R,.52,4.2),C=He.clamp(h*3.8+l*4.2+p*.85,0,5.5);return{outerHalfRad:v,innerHalfRad:y,edgeSoftness:p,effectiveLensRadiusM:f,collimationGain:S,surfaceIntensity:_,beamIntensity:x,focusLod:C}}var za=class{constructor(e=4){T(this,"stateTexture");T(this,"goboAtlas");T(this,"shadowAtlas");T(this,"uniforms");T(this,"activeSlots",[]);T(this,"stateData");T(this,"shadowEntries",[]);T(this,"activeLightCount",0);this.stateData=new Float32Array(Nc*qi*4),this.stateTexture=new wi(this.stateData,Nc,qi,Rt,yi),this.stateTexture.minFilter=pt,this.stateTexture.magFilter=pt,this.stateTexture.wrapS=Kt,this.stateTexture.wrapT=Kt,this.stateTexture.generateMipmaps=!1,this.stateTexture.needsUpdate=!0,this.goboAtlas=new Oa(e),this.shadowAtlas=new Ha,this.uniforms={uStageLightState:{value:this.stateTexture},uStageLightCount:{value:0},uGoboAtlas:{value:this.goboAtlas.texture},uShadowAtlas:{value:this.shadowAtlas.getTexture()},uShadowMatrices:{value:this.shadowAtlas.matrices},uShadowsEnabled:{value:0},uShadowTexelSize:{value:1}}}setTier(e){this.shadowAtlas.setTier(e),this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize()}patchMaterials(e){for(let t of e)pd(t,this.uniforms)}getActiveLightCount(){return this.activeLightCount}update(e,t,i,n,r,o){this.activeSlots.length=0,this.shadowEntries.length=0;let a=i.slice().sort((h,u)=>{let f=h.currentState.strobeOn?h.currentState.dimmer:0,m=u.currentState.strobeOn?u.currentState.dimmer:0,v=f>.005&&h.spec.castsShadow&&h.spec.throwsLight?1:0,p=m>.005&&u.spec.castsShadow&&u.spec.throwsLight?1:0;return v!==p?p-v:m-f}),c=0,l=0;for(let h of a){if(l>=qi)break;let u=h.currentState,f=u.strobeOn?u.dimmer:0,m=u.iris!==void 0?u.iris:1,v=u.beamEdge!==void 0?u.beamEdge:h.spec.category==="wash"||h.spec.category==="uplight"?.72:.14,p=ev(u.zoomRad*.5,m,u.frost,v,u.focus,h.lensRadiusM,f*h.spec.maxFlux),g=p.outerHalfRad,y=p.innerHalfRad,w=Math.cos(g),b=Math.cos(y),R=p.collimationGain,S=p.beamIntensity,x=p.surfaceIntensity,_=-1;h.spec.castsShadow&&c<Ci&&(_=c++,this.shadowEntries.push({slotIndex:_,position:h.worldPos,direction:h.worldDir,right:h.worldRight,fovRad:g*2+(u.prismFacets>1.5?u.prismSpread*2:0),rangeM:h.spec.rangeM,active:f>.005&&h.spec.throwsLight,dirty:h.poseDirty}));let C=this.goboAtlas.getSlotRect(u.goboSlot),A=p.focusLod,D=0;h.spec.throwsLight&&(D|=1),u.strobeOn&&(D|=2),o&&(D|=4),u.prismLinear&&(D|=8);let F=u.colorA[0],G=u.colorA[1],I=u.colorA[2];if(u.pixels&&u.pixels.length>0){F=0,G=0,I=0;for(let K of u.pixels)F+=K[0],G+=K[1],I+=K[2];let k=1/u.pixels.length;F*=k,G*=k,I*=k}let U=l*Nc*4,B=this.stateData;B[U+0]=h.worldPos.x,B[U+1]=h.worldPos.y,B[U+2]=h.worldPos.z,B[U+3]=x,B[U+4]=h.worldDir.x,B[U+5]=h.worldDir.y,B[U+6]=h.worldDir.z,B[U+7]=w,B[U+8]=h.worldRight.x,B[U+9]=h.worldRight.y,B[U+10]=h.worldRight.z,B[U+11]=b,B[U+12]=F,B[U+13]=G,B[U+14]=I,B[U+15]=u.splitMix,B[U+16]=u.colorB[0],B[U+17]=u.colorB[1],B[U+18]=u.colorB[2],B[U+19]=A,B[U+20]=C.u0,B[U+21]=C.v0,B[U+22]=C.uSize,B[U+23]=C.vSize,B[U+24]=u.goboAngle,B[U+25]=u.prismFacets,B[U+26]=u.prismSpread,B[U+27]=u.prismAngle,B[U+28]=_,B[U+29]=h.spec.rangeM,B[U+30]=p.edgeSoftness,B[U+31]=D,f>.005&&this.activeSlots.push({slotIndex:l,fixture:h,intensity:S,collimationGain:R,lensRadiusM:p.effectiveLensRadiusM,outerAngleRad:g,innerAngleRad:y,colorA:[F,G,I],colorB:[u.colorB[0],u.colorB[1],u.colorB[2]],splitMix:u.splitMix,rangeM:h.spec.rangeM,goboSlot:u.goboSlot,goboAngle:u.goboAngle,prismFacets:u.prismFacets,prismSpread:u.prismSpread,prismAngle:u.prismAngle,prismLinear:!!u.prismLinear,shadowTile:_,frost:u.frost,iris:m,beamEdge:v,edgeSoftness:p.edgeSoftness,focusLod:A}),h.poseDirty=!1,l++}this.activeLightCount=l,this.uniforms.uStageLightCount.value=l,this.stateTexture.needsUpdate=!0;let d=this.shadowAtlas.update(e,t,this.shadowEntries,n,r);return this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize(),d}dispose(){this.stateTexture.dispose(),this.goboAtlas.dispose(),this.shadowAtlas.dispose()}};var Nn=384;function tv(s,e,t,i,n,r){let o=t>1.5?Math.max(2,Math.min(8,Math.round(t))):1;if(o<=1||i<=1e-4)return[{dir:[s[0],s[1],s[2]],right:[e[0],e[1],e[2]]}];let a=s[1]*e[2]-s[2]*e[1],c=s[2]*e[0]-s[0]*e[2],l=s[0]*e[1]-s[1]*e[0],d=Math.hypot(a,c,l)||1;a/=d,c/=d,l/=d;let h=Math.tan(Math.min(.95,i)),u=[];for(let f=0;f<o;f++){let m,v;if(r){let _=o>1?f/(o-1)*2-1:0;m=Math.cos(n)*_*h,v=Math.sin(n)*_*h}else{let _=n+f/o*Math.PI*2;m=Math.cos(_)*h,v=Math.sin(_)*h}let p=s[0]+e[0]*m+a*v,g=s[1]+e[1]*m+c*v,y=s[2]+e[2]*m+l*v,w=Math.hypot(p,g,y)||1;p/=w,g/=w,y/=w;let b=c*y-l*g,R=l*p-a*y,S=a*g-c*p,x=Math.hypot(b,R,S);x<1e-4&&(b=e[0],R=e[1],S=e[2],x=Math.hypot(b,R,S)||1),b/=x,R/=x,S/=x,u.push({dir:[p,g,y],right:[b,R,S]})}return u}var iv=`
attribute vec4 aOriginLen;
attribute vec4 aDirLens;
attribute vec4 aRightEndR;
attribute vec4 aColorA;
attribute vec4 aColorB;
attribute vec4 aParams;
attribute vec4 aOptics;

varying vec4 vWorldPosAlong;
varying vec4 vWorldNormAngle;
varying vec4 vOriginLen;
varying vec4 vDirLens;
varying vec4 vColorA;
varying vec4 vColorB;
varying vec4 vParamsEndR;
varying vec4 vOptics;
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
  vOptics = aOptics;
  vCollimation = aParams.w;

  gl_Position = projectionMatrix * viewMatrix * vec4( worldPos, 1.0 );
}
`,nv=`
uniform float uHaze;
uniform float uTime;
uniform float uUseNoise;
uniform float uTierGain;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Ci}];
uniform float uShadowsEnabled;

varying vec4 vWorldPosAlong;
varying vec4 vWorldNormAngle;
varying vec4 vOriginLen;
varying vec4 vDirLens;
varying vec4 vColorA;
varying vec4 vColorB;
varying vec4 vParamsEndR;
varying vec4 vOptics;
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

mat4 selectShadowMatrix( int tileIndex ) {
  for ( int idx = 0; idx < ${Ci}; idx++ ) {
    if ( idx == tileIndex ) return uShadowMatrices[idx];
  }
  return mat4( 1.0 );
}

float evalShaftShadowPoint( mat4 shMat, vec2 tileOrigin, vec3 worldPos ) {
  vec4 clip = shMat * vec4( worldPos, 1.0 );
  if ( clip.w <= 0.001 ) return 1.0;
  vec3 ndc = clip.xyz / clip.w;
  vec2 tileUv = ndc.xy * 0.5 + 0.5;
  float depth = ndc.z * 0.5 + 0.5;
  if ( tileUv.x <= 0.01 || tileUv.x >= 0.99 || tileUv.y <= 0.01 || tileUv.y >= 0.99 || depth >= 1.0 ) {
    return 1.0;
  }
  vec2 atlasUv = ( tileOrigin + tileUv ) * 0.25;
  return ( depth - 0.0014 <= texture2D( uShadowAtlas, atlasUv ).r ) ? 1.0 : 0.0;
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
  int shadowTile = int( floor( vOptics.x + 0.5 ) );
  float edgeSoftness = clamp( vOptics.y, 0.0, 1.0 );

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

  // Balanced-tier volumetric beam occlusion via 7-tap ShadowAtlas chord sampling
  // (Lite skips completely: uShadowsEnabled == 0.0).
  float shadowVis = 1.0;
  if ( uShadowsEnabled > 0.5 && shadowTile >= 0 && shadowTile < ${Ci} ) {
    mat4 shMat = selectShadowMatrix( shadowTile );
    float colIdx = float( shadowTile - ( shadowTile / 4 ) * 4 );
    float rowIdx = float( shadowTile / 4 );
    vec2 tileOrigin = vec2( colIdx, rowIdx );
    float r2 = max( 0.0, localR * localR - radialDist * radialDist );
    float halfChord = min( sqrt( r2 ) / sqrt( sinSq ), max( localR * 1.35, 0.35 ) );
    vec3 chordCenter = mix( worldPos, pRay, endOnBlend );
    float jitter = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
    float visSum = 0.0;
    for ( int k = 0; k < 7; k++ ) {
      float u = ( ( float( k ) + jitter ) / 7.0 ) * 2.0 - 1.0;
      vec3 sp = chordCenter + rd * ( u * halfChord * 0.92 );
      visSum += evalShaftShadowPoint( shMat, tileOrigin, sp );
    }
    shadowVis = visSum / 7.0;
    if ( shadowVis <= 0.01 ) discard;
  }

  // Hard optical beam boundary vs soft/frosted wash plume driven by edgeSoftness
  float edgeInner = mix( 0.92, 0.22, edgeSoftness );
  float crispEdge = smoothstep( 1.0, edgeInner, normR );
  float solidWall = mix( pow( chord, mix( 0.42, 1.28, edgeSoftness ) ), crispEdge, mix( 0.72, 0.24, edgeSoftness ) );
  float axialCore = pow( chord, max( 1.9, corePower * mix( 1.02, 1.52, edgeSoftness ) ) );

  // Calibrated inverse-square photometric falloff along throw length (hot near lens, true 1/d^2 taper)
  float lengthCoreFalloff = 1.0 / ( 0.48 + 0.22 * zEval + 0.045 * zEval * zEval );
  float profile = solidWall * mix( 0.68, 0.56, edgeSoftness ) + axialCore * ( 0.48 + 0.85 * lengthCoreFalloff );

  // Conservation of flux along the shaft: brightness falls smoothly as beam cross-section expands
  float widthRatio = clamp( lensR / max( localR, lensR ), 0.0, 1.0 );
  float widthFalloff = pow( widthRatio, 0.52 );
  float tipFade = smoothstep( 0.0, 0.03, zEval );
  float rangeFade = pow( clamp( 1.0 - zFrac * zFrac, 0.0, 1.0 ), 0.85 );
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
  float hotCore = pow( chord, 4.0 ) * clamp( lengthCoreFalloff * 0.62, 0.0, 0.82 ) * clamp( 0.6 + vCollimation * 0.25, 0.5, 1.2 ) * mix( 1.0, 0.55, edgeSoftness );
  vec3 col = mix( baseCol, vec3( 1.0 ), clamp( hotCore * 0.62, 0.0, 0.68 ) ) + baseCol * ( hotCore * 0.28 );

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 1.12 );
  float alpha = vColorB.w * hazeCurve * uTierGain * profile * widthFalloff * tipFade * rangeFade * roomFade * camNearFade * scatter * modFactor * shadowVis;
  if ( alpha <= 0.0005 ) discard;

  gl_FragColor = vec4( col * alpha, 1.0 );
}
`,sv=`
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
`,rv=`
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
`,ov=`
out vec3 vWorldPos;
out vec4 vClipPos;

void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorldPos = wp.xyz;
  vClipPos = projectionMatrix * viewMatrix * wp;
  gl_Position = vClipPos;
}
`,av=`
precision highp float;
precision highp sampler2D;

uniform sampler2D uStageLightState;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Ci}];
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
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Ci} ) {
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
  return ( depth - 0.0014 <= texture( uShadowAtlas, atlasUv ).r ) ? 1.0 : 0.0;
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
  float edgeSoftness = clamp( t7.z, 0.0, 1.0 );
  // Hard optical edge holds razor-crisp boundary (0.93); soft/frost feathers deeply (0.20)
  float edgeSharpness = mix( 0.93, 0.20, edgeSoftness );
  float coreExp = mix( 1.9, 3.4, edgeSoftness );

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
          float axialCore = pow( max( 0.0, 1.0 - rNorm * rNorm ), coreExp );
          mask += spot * ( mix( 0.82, 0.56, edgeSoftness ) + mix( 0.58, 0.82, edgeSoftness ) * axialCore ) * gVal * gain;
          coreEnergy += axialCore * spot * gain;
        }
      }
    } else {
      float rXY = length( localXY );
      float spot = 1.0 - smoothstep( localInnerR, localOuterR, rXY );
      if ( spot > 0.005 ) {
        float gVal = mix( 0.56, 1.0, sampleGobo( localProj, effectiveOuterTan, t5, t6.x, focusLod ) );
        float rNorm = clamp( rXY / max( localOuterR, 0.008 ), 0.0, 1.0 );
        float axialCore = pow( max( 0.0, 1.0 - rNorm * rNorm ), coreExp );
        mask = spot * ( mix( 0.82, 0.52, edgeSoftness ) + mix( 0.62, 0.92, edgeSoftness ) * axialCore ) * gVal;
        coreEnergy = axialCore * spot;
      }
    }
    if ( mask <= 0.002 ) continue;

    float sh = sampleShadow( shadowTile, p );
    if ( sh <= 0.01 ) continue;

    float dist = sqrt( distSq );
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    float rSq = rangeRatio * rangeRatio;
    // Calibrated inverse-square photometric falloff along the beam + cross-sectional area conservation
    float crossWidth = max( localOuterR, 0.045 );
    float lengthCoreFalloff = 1.0 / ( 0.42 + 0.22 * zAxis + 0.044 * zAxis * zAxis );
    float atten = clamp( 1.0 - rSq * rSq, 0.0, 1.0 ) * ( 0.35 + 1.05 * lengthCoreFalloff ) / ( 0.12 + crossWidth * crossWidth * 2.4 + 0.018 * dist );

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
`,ka=class{constructor(e){T(this,"group",new tt);T(this,"ultraScene",new Gi);T(this,"shaftGeo");T(this,"shaftMat");T(this,"shaftMesh");T(this,"attrOriginLen");T(this,"attrDirLens");T(this,"attrRightEndR");T(this,"attrColorA");T(this,"attrColorB");T(this,"attrParams");T(this,"attrOptics");T(this,"flareGeo");T(this,"flareMat");T(this,"flareMesh");T(this,"flareTexture");T(this,"attrFlarePosScale");T(this,"attrFlareColorAlpha");T(this,"attrFlareDirAngle");T(this,"ultraPool",[]);T(this,"closedConeGeo");T(this,"lineSegments");T(this,"linePositions");T(this,"lineColors");T(this,"roomMin",new L(-9,0,-12));T(this,"roomMax",new L(9,4.5,12));T(this,"roomDiagM",30.5);T(this,"tier","balanced");T(this,"haze",.55);T(this,"lineMode",!1);T(this,"tmpQuat",new ot);T(this,"tmpZ",new L(0,0,1));T(this,"tmpEnd",new L);T(this,"tmpInvProj",new Ze);T(this,"tmpInvView",new Ze);this.group.name="VolumetricBeams";let t=new we(1,1,1,16,1,!0);t.translate(0,-.5,0),t.rotateX(-Math.PI*.5),this.shaftGeo=new Rs,this.shaftGeo.index=t.index,this.shaftGeo.attributes.position=t.attributes.position,this.shaftGeo.instanceCount=0,this.attrOriginLen=new ci(new Float32Array(Nn*4),4),this.attrDirLens=new ci(new Float32Array(Nn*4),4),this.attrRightEndR=new ci(new Float32Array(Nn*4),4),this.attrColorA=new ci(new Float32Array(Nn*4),4),this.attrColorB=new ci(new Float32Array(Nn*4),4),this.attrParams=new ci(new Float32Array(Nn*4),4),this.attrOptics=new ci(new Float32Array(Nn*4),4),this.attrOriginLen.setUsage(Ni),this.attrDirLens.setUsage(Ni),this.attrRightEndR.setUsage(Ni),this.attrColorA.setUsage(Ni),this.attrColorB.setUsage(Ni),this.attrParams.setUsage(Ni),this.attrOptics.setUsage(Ni),this.shaftGeo.setAttribute("aOriginLen",this.attrOriginLen),this.shaftGeo.setAttribute("aDirLens",this.attrDirLens),this.shaftGeo.setAttribute("aRightEndR",this.attrRightEndR),this.shaftGeo.setAttribute("aColorA",this.attrColorA),this.shaftGeo.setAttribute("aColorB",this.attrColorB),this.shaftGeo.setAttribute("aParams",this.attrParams),this.shaftGeo.setAttribute("aOptics",this.attrOptics),this.shaftMat=new Nt({vertexShader:iv,fragmentShader:nv,uniforms:{uHaze:{value:this.haze},uTime:{value:0},uUseNoise:{value:1},uTierGain:{value:1},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax},uShadowAtlas:e.uniforms.uShadowAtlas,uShadowMatrices:e.uniforms.uShadowMatrices,uShadowsEnabled:e.uniforms.uShadowsEnabled},transparent:!0,blending:Ln,depthWrite:!1,side:Ki}),this.shaftMesh=new W(this.shaftGeo,this.shaftMat),this.shaftMesh.visible=!1,this.shaftMesh.frustumCulled=!1,this.shaftMesh.renderOrder=20,this.group.add(this.shaftMesh),this.flareTexture=this.createFlareTexture();let i=new gt(1,1);this.flareGeo=new Rs,this.flareGeo.index=i.index,this.flareGeo.attributes.position=i.attributes.position,this.flareGeo.attributes.uv=i.attributes.uv,this.flareGeo.instanceCount=0,this.attrFlarePosScale=new ci(new Float32Array(qi*4),4),this.attrFlareColorAlpha=new ci(new Float32Array(qi*4),4),this.attrFlareDirAngle=new ci(new Float32Array(qi*4),4),this.attrFlarePosScale.setUsage(Ni),this.attrFlareColorAlpha.setUsage(Ni),this.attrFlareDirAngle.setUsage(Ni),this.flareGeo.setAttribute("aFlarePosScale",this.attrFlarePosScale),this.flareGeo.setAttribute("aFlareColorAlpha",this.attrFlareColorAlpha),this.flareGeo.setAttribute("aFlareDirAngle",this.attrFlareDirAngle),this.flareMat=new Nt({vertexShader:sv,fragmentShader:rv,uniforms:{uUltraFlare:{value:0}},transparent:!0,blending:Ln,depthTest:!0,depthWrite:!1}),this.flareMesh=new W(this.flareGeo,this.flareMat),this.flareMesh.visible=!1,this.flareMesh.frustumCulled=!1,this.flareMesh.renderOrder=25,this.group.add(this.flareMesh),this.closedConeGeo=this.createClosedBoundingConeGeometry(18);for(let o=0;o<qi;o++){let a=new Nt({glslVersion:br,vertexShader:ov,fragmentShader:av,uniforms:{uStageLightState:e.uniforms.uStageLightState,uGoboAtlas:e.uniforms.uGoboAtlas,uShadowAtlas:e.uniforms.uShadowAtlas,uShadowMatrices:e.uniforms.uShadowMatrices,uShadowsEnabled:e.uniforms.uShadowsEnabled,uSceneDepth:{value:null},uInvProjection:{value:this.tmpInvProj},uInvView:{value:this.tmpInvView},uCameraNear:{value:.1},uCameraFar:{value:100},uLightSlot:{value:o},uLensRadius:{value:.075},uCollimation:{value:1},uHaze:{value:this.haze},uTime:{value:0},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax}},transparent:!0,blending:Ln,depthTest:!1,depthWrite:!1,side:ii}),c=new W(this.closedConeGeo,a);c.visible=!1,c.frustumCulled=!1,this.ultraScene.add(c),this.ultraPool.push({ultraMesh:c,ultraMat:a})}this.linePositions=new Float32Array(qi*2*3),this.lineColors=new Float32Array(qi*2*3);let n=new lt;n.setAttribute("position",new Tt(this.linePositions,3)),n.setAttribute("color",new Tt(this.lineColors,3));let r=new ti({vertexColors:!0,transparent:!0,opacity:.85,blending:Ln,depthWrite:!1});this.lineSegments=new Fi(n,r),this.lineSegments.visible=!1,this.lineSegments.frustumCulled=!1,this.lineSegments.renderOrder=30,this.group.add(this.lineSegments)}setRoomBounds(e){this.roomMin.set(e.minX,e.minY,e.minZ),this.roomMax.set(e.maxX,e.maxY,e.maxZ);let t=e.maxX-e.minX,i=e.maxY-e.minY,n=e.maxZ-e.minZ;this.roomDiagM=Math.max(16,Math.hypot(t,i,n))}setTier(e){this.tier=e}setHaze(e){this.haze=Math.max(0,Math.min(1,e))}setLineMode(e){this.lineMode=e}getLastShaftInstanceCount(){return this.shaftGeo.instanceCount}setReflectionPass(e){if(this.tier==="ultra"){let t=!this.lineMode&&this.haze>.005&&this.shaftGeo.instanceCount>0;this.shaftMesh.visible=e&&t}}update(e,t){let i=this.tier==="ultra"&&!this.lineMode&&this.haze>.005,n=this.tier==="balanced"&&!this.lineMode&&this.haze>.005,r=this.tier==="lite"&&!this.lineMode&&this.haze>.005,o=0,a=0,c=0,l=this.attrOriginLen.array,d=this.attrDirLens.array,h=this.attrRightEndR.array,u=this.attrColorA.array,f=this.attrColorB.array,m=this.attrParams.array,v=this.attrOptics.array,p=this.attrFlarePosScale.array,g=this.attrFlareColorAlpha.array,y=this.attrFlareDirAngle.array,w=Math.min(36,this.roomDiagM+2.5),b=Math.max(4.6,this.roomMax.y-this.roomMin.y+1.2);for(let R=0;R<qi;R++){let S=this.ultraPool[R];if(R>=e.length){S.ultraMesh.visible=!1;continue}let x=e[R],_=x.fixture,C=_.spec.category==="uplight",A=_.spec.category==="strobe",D=_.spec.category==="pixel_bar",F=C?Math.min(x.rangeM,b):Math.min(Math.max(x.rangeM,18),w),G=x.prismFacets>1.5&&x.prismSpread>1e-4,I=Math.max(.03,x.lensRadiusM),U=Math.min(2.4,x.intensity*.12);if(this.lineMode){this.tmpEnd.copy(_.worldPos).addScaledVector(_.worldDir,F);let B=o*3;this.linePositions[B+0]=_.worldPos.x,this.linePositions[B+1]=_.worldPos.y,this.linePositions[B+2]=_.worldPos.z,this.linePositions[B+3]=this.tmpEnd.x,this.linePositions[B+4]=this.tmpEnd.y,this.linePositions[B+5]=this.tmpEnd.z;let k=Math.min(1,x.colorA[0]*1.4+.15),K=Math.min(1,x.colorA[1]*1.4+.15),H=Math.min(1,x.colorA[2]*1.4+.15);this.lineColors[B+0]=k,this.lineColors[B+1]=K,this.lineColors[B+2]=H,this.lineColors[B+3]=k*.3,this.lineColors[B+4]=K*.3,this.lineColors[B+5]=H*.3,o+=2}if(r||n||i){let B=A?.08:D?.07:C?.14:.34,k=He.clamp((.18-x.outerAngleRad)/.15,0,1),K=He.lerp(2.4,1.75,k),H=G?tv([_.worldDir.x,_.worldDir.y,_.worldDir.z],[_.worldRight.x,_.worldRight.y,_.worldRight.z],x.prismFacets,x.prismSpread,x.prismAngle,x.prismLinear):[{dir:[_.worldDir.x,_.worldDir.y,_.worldDir.z],right:[_.worldRight.x,_.worldRight.y,_.worldRight.z]}],X=H.length,$=X>1?1/Math.pow(X,.52):1,oe=X>1?I*.65:I,Se=X>1?Math.min(1.1,x.outerAngleRad*.76):Math.min(1.22,x.outerAngleRad),V=oe+Math.tan(Se)*F,ne=B*U*x.collimationGain*$,ce=n&&!G&&x.goboSlot>0?1:0;for(let ve=0;ve<X&&!(a>=Nn);ve++){let se=H[ve],le=a*4;l[le+0]=_.worldPos.x,l[le+1]=_.worldPos.y,l[le+2]=_.worldPos.z,l[le+3]=F,d[le+0]=se.dir[0],d[le+1]=se.dir[1],d[le+2]=se.dir[2],d[le+3]=oe,h[le+0]=se.right[0],h[le+1]=se.right[1],h[le+2]=se.right[2],h[le+3]=V,u[le+0]=x.colorA[0],u[le+1]=x.colorA[1],u[le+2]=x.colorA[2],u[le+3]=x.splitMix,f[le+0]=x.colorB[0],f[le+1]=x.colorB[1],f[le+2]=x.colorB[2],f[le+3]=ne,m[le+0]=K,m[le+1]=ce,m[le+2]=x.goboAngle,m[le+3]=x.collimationGain,v[le+0]=x.shadowTile,v[le+1]=x.edgeSoftness,v[le+2]=x.frost,v[le+3]=x.iris,a++}}if(!D&&!this.lineMode&&U>.05){let B=c*4,K=(A?1.05:this.tier==="ultra"?.92:this.tier==="balanced"?.62:.58)*Math.min(1.5,.58+U*.45);p[B+0]=_.worldPos.x,p[B+1]=_.worldPos.y,p[B+2]=_.worldPos.z,p[B+3]=K;let H=this.tier==="ultra"?1.05:this.tier==="balanced"?.62:.78,X=Math.min(1.45,(.32+U*.42)*H);g[B+0]=Math.min(1.8,x.colorA[0]*1.25+.16),g[B+1]=Math.min(1.8,x.colorA[1]*1.25+.16),g[B+2]=Math.min(1.8,x.colorA[2]*1.25+.16),g[B+3]=X,y[B+0]=_.worldDir.x,y[B+1]=_.worldDir.y,y[B+2]=_.worldDir.z,y[B+3]=x.outerAngleRad,c++}if(i&&!D){this.tmpQuat.setFromUnitVectors(this.tmpZ,_.worldDir);let B=G?x.prismSpread:0,k=Math.min(1.36,x.outerAngleRad+B+.025),K=I+Math.tan(k)*F,H=Math.max(K*1.08,I*3);S.ultraMesh.visible=!0,S.ultraMesh.position.copy(_.worldPos).addScaledVector(_.worldDir,-.12),S.ultraMesh.quaternion.copy(this.tmpQuat),S.ultraMesh.scale.set(H,H,F+.16);let X=S.ultraMat.uniforms;X.uLightSlot.value=x.slotIndex,X.uLensRadius.value=I,X.uCollimation.value=x.collimationGain,X.uHaze.value=this.haze,X.uTime.value=t}else S.ultraMesh.visible=!1}if(this.shaftGeo.instanceCount=a,this.shaftMesh.visible=(r||n)&&a>0,a>0&&(this.attrOriginLen.needsUpdate=!0,this.attrDirLens.needsUpdate=!0,this.attrRightEndR.needsUpdate=!0,this.attrColorA.needsUpdate=!0,this.attrColorB.needsUpdate=!0,this.attrParams.needsUpdate=!0,this.attrOptics.needsUpdate=!0,this.shaftMat.uniforms.uHaze.value=this.haze,this.shaftMat.uniforms.uTime.value=t,this.shaftMat.uniforms.uUseNoise.value=n||i?1:0,this.shaftMat.uniforms.uTierGain.value=r?1.08:.92),this.flareGeo.instanceCount=c,this.flareMesh.visible=c>0,c>0&&(this.attrFlarePosScale.needsUpdate=!0,this.attrFlareColorAlpha.needsUpdate=!0,this.attrFlareDirAngle.needsUpdate=!0,this.flareMat.uniforms.uUltraFlare.value=this.tier==="ultra"?1:0),this.lineSegments.visible=this.lineMode&&o>0,this.lineSegments.visible){let R=this.lineSegments.geometry;R.setDrawRange(0,o),R.attributes.position.needsUpdate=!0,R.attributes.color.needsUpdate=!0}}renderUltraPass(e,t,i,n){this.tmpInvProj.copy(t.projectionMatrixInverse),this.tmpInvView.copy(t.matrixWorld);for(let c of this.ultraPool){if(!c.ultraMesh.visible)continue;let l=c.ultraMat.uniforms;l.uSceneDepth.value=n,l.uCameraNear.value=t.near,l.uCameraFar.value=t.far}let r=e.getRenderTarget(),o=e.getClearColor(new Ue),a=e.getClearAlpha();e.setRenderTarget(i),e.setViewport(0,0,i.width,i.height),e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(this.ultraScene,t),e.setClearColor(o,a),e.setRenderTarget(r)}dispose(){this.shaftGeo.dispose(),this.shaftMat.dispose(),this.flareGeo.dispose(),this.flareMat.dispose(),this.flareTexture.dispose(),this.closedConeGeo.dispose(),this.lineSegments.geometry.dispose(),this.lineSegments.material.dispose();for(let e of this.ultraPool)e.ultraMat.dispose();this.ultraPool.length=0}createClosedBoundingConeGeometry(e){let t=new we(.25,1,1,e,1,!1);return t.translate(0,-.5,0),t.rotateX(-Math.PI*.5),t}createFlareTexture(){let t=document.createElement("canvas");t.width=128,t.height=128;let i=t.getContext("2d"),n=128*.5,r=i.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,"rgba(255,255,255,1.0)"),r.addColorStop(.16,"rgba(255,255,255,0.72)"),r.addColorStop(.45,"rgba(255,255,255,0.18)"),r.addColorStop(1,"rgba(255,255,255,0.0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let o=new Ti(t);return o.needsUpdate=!0,o}};var Ga=["Slow Look","Fast Sweep","Gobo & Prism","Strobe Burst","Pixel Bar Chase","Full White Stress"],lv=6;function Ar(s,e,t){let i=new ot().setFromEuler(new Ei(s,e,t,"YXZ"));return[i.x,i.y,i.z,i.w]}function md(){let s={width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5},e=[{id:"truss_front",name:"Front Truss",position:[0,3.5,3.6],length:11.2,orientation:"x",size:.29},{id:"truss_back",name:"Back Truss",position:[0,3.5,-3.2],length:11.2,orientation:"x",size:.29},{id:"totem_left",name:"Left Totem",position:[-4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29},{id:"totem_right",name:"Right Totem",position:[4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29}],t=[],i=[0,0,0,1],n=3.5-.15,r=[-4.6,-1.65,1.65,4.6];for(let h=0;h<4;h++)t.push({fixtureId:`hybrid_${h+1}`,member:0,name:`Hybrid F${h+1}`,category:"moving_head",position:[r[h],n,3.6],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});for(let h=0;h<4;h++)t.push({fixtureId:`hybrid_${h+5}`,member:0,name:`Hybrid B${h+1}`,category:"moving_head",position:[r[h],n,-3.2],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});let o=[["wash_1","Wash FL",-3.15,3.6],["wash_2","Wash FR",3.15,3.6],["wash_3","Wash BL",-3.15,-3.2],["wash_4","Wash BR",3.15,-3.2]];for(let[h,u,f,m]of o)t.push({fixtureId:h,member:0,name:u,category:"wash",position:[f,n,m],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:240,minBeamDeg:18,maxBeamDeg:52,maxFlux:12,rangeM:13,castsShadow:!0,throwsLight:!0});let a=Ar(Math.PI,0,0);t.push({fixtureId:"totem_mh_1",member:0,name:"Totem Head L",category:"moving_head",position:[-4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0},{fixtureId:"totem_mh_2",member:0,name:"Totem Head R",category:"moving_head",position:[4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0});let c=Ar(.75,0,0);t.push({fixtureId:"strobe_1",member:0,name:"Strobe L",category:"strobe",position:[-.65,n-.08,3.6],rotation:c,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0},{fixtureId:"strobe_2",member:0,name:"Strobe R",category:"strobe",position:[.65,n-.08,3.6],rotation:c,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0});let l=Ar(Math.PI*.5+.14,0,0);t.push({fixtureId:"pixel_bar_1",member:0,name:"Pixel Bar 8",category:"pixel_bar",position:[0,1.54,9.54],rotation:l,mount:"upright",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:65,maxBeamDeg:65,maxFlux:9,rangeM:10,castsShadow:!1,throwsLight:!0,pixelCount:8});let d=[-7.2,-2.4,2.4,7.2];for(let h=0;h<4;h++)t.push({fixtureId:"uplight_wall",member:h,name:`Uplight L${h+1}`,category:"uplight",position:[-8.65,.01,d[h]],rotation:Ar(Math.PI,0,.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});for(let h=0;h<4;h++)t.push({fixtureId:"uplight_wall",member:h+4,name:`Uplight R${h+1}`,category:"uplight",position:[8.65,.01,d[h]],rotation:Ar(Math.PI,0,-.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});return{room:s,trusses:e,fixtures:t}}function Cr(s,e,t){let i=new Ue().setHSL((s%1+1)%1,e,t);return[i.r,i.g,i.b]}var Va=class{constructor(e){T(this,"states",new Map);T(this,"specs");T(this,"pinnedPhase",null);T(this,"currentPhase",0);this.specs=e;for(let t of e){let i=es();t.category==="pixel_bar"&&(i.pixels=Array.from({length:t.pixelCount??8},()=>[0,0,0])),this.states.set(ni(t),i)}}setPinnedPhase(e){this.pinnedPhase=e}getCurrentPhase(){return this.currentPhase}getCurrentPhaseName(){return Ga[this.currentPhase]??"Slow Look"}update(e){let t=Ga.length,i=Math.floor(e/lv)%t,n=this.pinnedPhase!==null?(this.pinnedPhase%t+t)%t:i;this.currentPhase=n;let r=0,o=0,a=0;for(let c of this.specs){let l=this.states.get(ni(c));if(l.strobeHz=0,l.strobeOn=!0,l.splitMix=0,l.goboSlot=0,l.goboRpm=0,l.prismFacets=1,l.prismSpread=0,l.prismRpm=0,l.prismLinear=!1,l.focus=0,l.frost=0,c.category==="moving_head"){let d=c.mount==="upright",h=d?a++:r++,u=c.position[0]>=0?1:-1,f=c.position[2]>=0?1:-1;if(n===0)l.dimmer=.82,l.zoomRad=He.degToRad(13),l.panRad=Math.sin(e*.42+h*.65)*.55,l.tiltRad=d?1.18+Math.sin(e*.35+h)*.18:f*.36+Math.cos(e*.38+h*.5)*.22,l.colorA=h%2===0?[1,.56,.14]:[.88,.14,.58],l.colorB=[1,.85,.45],l.splitMix=h%3===0?.4:0,l.goboSlot=h%2===0?1:0,l.goboRpm=5;else if(n===1)l.dimmer=.96,l.zoomRad=He.degToRad(4.5),l.panRad=Math.sin(e*2.4+h*.7)*1.05,l.tiltRad=d?1.25+Math.sin(e*4.8+h*.7)*.38:Math.sin(e*4.8+h*.7)*.68,l.colorA=h%2===0?[.08,.88,1]:[.16,.32,1];else if(n===2){l.dimmer=1,l.zoomRad=He.degToRad(7.5),l.panRad=u*.38+Math.sin(e*.5+h)*.28,l.tiltRad=d?1.32+Math.sin(e*.6+h)*.15:f*.42+Math.cos(e*.45+h)*.18,l.colorA=h%2===0?[.95,.2,.85]:[.15,.95,.72],l.colorB=[1,.72,.12],l.splitMix=.3,l.goboSlot=[2,3,7,1][h%4],l.goboRpm=(h%2===0?1:-1)*14;let m=h%2===1;l.prismLinear=m,l.prismFacets=m?6:8,l.prismSpread=He.degToRad(m?14:11),l.prismRpm=(h%2===0?-1:1)*10}else n===3?(l.dimmer=1,l.zoomRad=He.degToRad(10),l.panRad=u*.25*Math.sin(e*1.4+h),l.tiltRad=d?1.25:f*.35,l.colorA=[.78,.92,1],l.strobeHz=h%2===0?7.5:5):n===4?(l.dimmer=.72,l.zoomRad=He.degToRad(16),l.panRad=Math.sin(e*.7+h*.5)*.42,l.tiltRad=d?1.35:f*.3,l.colorA=Cr(e*.18+h*.12,.9,.52),l.goboSlot=8,l.goboRpm=8):(l.dimmer=1,l.zoomRad=He.degToRad(18),l.panRad=Math.sin(e*.9+h*.6)*.5,l.tiltRad=d?1.26:f*.32+Math.cos(e*.9+h)*.2,l.colorA=[1,1,1],l.goboSlot=h%2===0?2:3,l.goboRpm=12,l.prismFacets=8,l.prismSpread=He.degToRad(10),l.prismRpm=-10)}else if(c.category==="wash"){let d=o++,h=c.position[2]>=0?1:-1;l.zoomRad=He.degToRad(44),l.frost=.55,l.panRad=0,l.tiltRad=h*.22,n===0?(l.dimmer=.75,l.colorA=d<2?[.95,.38,.18]:[.55,.16,.85]):n===1?(l.dimmer=.65,l.colorA=[.08,.32,.95]):n===2?(l.dimmer=.55,l.colorA=[.24,.12,.65]):n===3?(l.dimmer=.8,l.colorA=[.65,.8,1],l.strobeHz=6):n===4?(l.dimmer=.75,l.colorA=Cr(e*.22+d*.25,.85,.5)):(l.dimmer=1,l.colorA=[1,1,1])}else if(c.category==="uplight"){l.zoomRad=He.degToRad(40),l.frost=.45;let d=c.member;if(n===0)l.dimmer=.85,l.colorA=[1,.42,.12];else if(n===1)l.dimmer=.85,l.colorA=[.06,.45,1];else if(n===2)l.dimmer=.78,l.colorA=[.58,.08,.82];else if(n===3)l.dimmer=.9,l.colorA=[.85,.92,1],l.strobeHz=8;else if(n===4){let h=.5+.5*Math.sin(e*4.5-d*.75);l.dimmer=.35+.65*h,l.colorA=Cr(e*.28+d*.125,.95,.5)}else l.dimmer=1,l.colorA=[1,1,1]}else if(c.category==="strobe")l.zoomRad=He.degToRad(74),l.frost=.6,n===3?(l.dimmer=1,l.colorA=[1,.97,.95],l.strobeHz=c.fixtureId==="strobe_1"?11:9):n===5?(l.dimmer=1,l.colorA=[1,1,1]):(l.dimmer=0,l.colorA=[1,1,1]);else if(c.category==="pixel_bar"){l.zoomRad=He.degToRad(62),l.frost=.5;let d=c.pixelCount??8;if((!l.pixels||l.pixels.length!==d)&&(l.pixels=Array.from({length:d},()=>[0,0,0])),n===4){l.dimmer=1;let h=e*7.5%d;for(let u=0;u<d;u++){let f=Math.min(Math.abs(u-h),d-Math.abs(u-h)),m=Math.max(.18,Math.exp(-f*.85)),v=Cr(e*.35+u/d,.96,.52);l.pixels[u][0]=v[0]*m,l.pixels[u][1]=v[1]*m,l.pixels[u][2]=v[2]*m}}else if(n===5){l.dimmer=1;for(let h=0;h<d;h++)l.pixels[h][0]=1,l.pixels[h][1]=1,l.pixels[h][2]=1}else if(n===3){l.dimmer=1,l.strobeHz=10;for(let h=0;h<d;h++)l.pixels[h][0]=.9,l.pixels[h][1]=.95,l.pixels[h][2]=1}else{l.dimmer=.85;for(let h=0;h<d;h++){let u=Cr(e*.1+h*.08+n*.2,.85,.46);l.pixels[h][0]=u[0],l.pixels[h][1]=u[1],l.pixels[h][2]=u[2]}}}}return this.states}};var cv=/iPhone|iPad|iPod|Android|Mobile/i,hv=/SwiftShader|llvmpipe|Software|Basic Render|Microsoft Basic|WARP/i,uv=/Intel\(R\) HD Graphics [234]000|Intel GMA|Mali-4|Mali-T[67]|Adreno \(TM\) [234]\d\d|PowerVR SGX/i,dv=/NVIDIA|GeForce|RTX|GTX|Quadro|Radeon Pro|Radeon RX|RX \d{3,4}|AMD Radeon\(TM\) RX|Apple M[1-9]|Intel\(R\) Arc/i;function gd(s,e){let t=cv.test(e.userAgent||""),i=hv.test(s.renderer||""),n=uv.test(s.renderer||""),r=Math.min(e.screenWidth??e.viewportWidth,e.screenHeight??e.viewportHeight),o=!!e.coarsePointer&&r<900,a=e.viewportWidth>0&&e.viewportWidth<500;if(!s.webgl2||t||o||a||i||n||s.maxTextureUnits<16||!s.halfFloatRenderTarget)return"lite";if(e.host==="dock"){let l=e.viewportWidth>0&&e.viewportHeight>0?e.viewportWidth*e.viewportHeight:0;return l>0&&l<26e4?"lite":"balanced"}return dv.test(s.renderer||"")&&s.maxTextureSize>=8192?"ultra":"balanced"}var Wa=class{constructor(e,t,i){T(this,"canvas");T(this,"ctx");T(this,"bannerEl");T(this,"bannerTextEl");T(this,"spec",null);T(this,"selectedKeys",new Set);T(this,"labelsVisible",!0);T(this,"active",!1);T(this,"hits",[]);T(this,"onPick",null);T(this,"onClickBound");this.canvas=e;let n=e.getContext("2d");if(!n)throw new Error("Could not initialize 2D fallback canvas context");this.ctx=n,this.bannerEl=t,this.bannerTextEl=i,this.onClickBound=r=>this.handleClick(r),this.canvas.addEventListener("click",this.onClickBound)}setOnPick(e){this.onPick=e}setScene(e){this.spec=e}setSelection(e){this.selectedKeys=new Set(e.map(ni))}setLabelsVisible(e){this.labelsVisible=e}show(e){this.active=!0,this.canvas.style.display="block",this.bannerEl&&(this.bannerEl.style.display="flex"),this.bannerTextEl&&(this.bannerTextEl.textContent=`2D plan view active: ${e}`),this.resize()}hide(){this.active=!1,this.canvas.style.display="none",this.bannerEl&&(this.bannerEl.style.display="none")}isActive(){return this.active}resize(){let e=this.canvas.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2),i=Math.max(1,Math.floor(e.width*t)),n=Math.max(1,Math.floor(e.height*t));(this.canvas.width!==i||this.canvas.height!==n)&&(this.canvas.width=i,this.canvas.height=n)}render(e){if(!this.active||!this.spec)return;this.resize();let t=this.ctx,i=Math.min(window.devicePixelRatio||1,2),n=this.canvas.width/i,r=this.canvas.height/i;t.save(),t.scale(i,i),t.fillStyle="#0f131b",t.fillRect(0,0,n,r);let o=this.spec.room,a=42,c=Math.min((n-a*2)/o.width,(r-a*2)/o.length),l=n*.5,d=r*.5,h=(S,x)=>[l+S*c,d-x*c],[u,f]=h(-o.width*.5,o.length*.5),m=o.width*c,v=o.length*c;t.fillStyle="#171c26",t.strokeStyle="#3c4a62",t.lineWidth=2,t.fillRect(u,f,m,v),t.strokeRect(u,f,m,v),t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=1,t.beginPath();for(let S=-Math.floor(o.width/2);S<=Math.floor(o.width/2);S+=2){let[x,_]=h(S,o.length*.5),[,C]=h(S,-o.length*.5);t.moveTo(x,_),t.lineTo(x,C)}for(let S=-Math.floor(o.length/2);S<=Math.floor(o.length/2);S+=2){let[x,_]=h(-o.width*.5,S),[C]=h(o.width*.5,S);t.moveTo(x,_),t.lineTo(C,_)}t.stroke();let[p,g]=h(-o.danceFloorWidth*.5,o.danceFloorLength*.5);if(t.fillStyle="#202736",t.strokeStyle="#4c5c78",t.lineWidth=1.5,t.fillRect(p,g,o.danceFloorWidth*c,o.danceFloorLength*c),t.strokeRect(p,g,o.danceFloorWidth*c,o.danceFloorLength*c),this.spec.props&&this.spec.props.length>0)for(let S of this.spec.props){let[x,_]=h(S.position[0],S.position[2]);if(t.fillStyle=S.kind.startsWith("table")?"#354054":"#2b3447",t.strokeStyle="#4c5c78",t.lineWidth=1,S.kind==="table_round")t.beginPath(),t.arc(x,_,S.width*.5*c,0,Math.PI*2),t.fill(),t.stroke();else{let C=S.width*c,A=S.depth*c;t.fillRect(x-C*.5,_-A*.5,C,A),t.strokeRect(x-C*.5,_-A*.5,C,A)}}else{let[S,x]=h(0,o.length*.5-2.2);t.fillStyle="#2b3447",t.fillRect(S-1.5*c,x-.5*c,3*c,1*c),t.fillStyle="#8fa4c6",t.font="600 11px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("DJ / FRONT (+Z)",S,x)}if(this.spec.focusPoints&&this.spec.focusPoints.length>0){t.strokeStyle="#f59e0b",t.lineWidth=1.25;for(let S of this.spec.focusPoints){let[x,_]=h(S.position[0],S.position[2]);t.beginPath(),t.arc(x,_,5,0,Math.PI*2),t.stroke()}}for(let S of this.spec.trusses){let[x,_]=h(S.position[0],S.position[2]);if(t.strokeStyle="#7c8ca6",t.lineWidth=2,S.orientation==="x"){let C=S.length*.5*c,A=Math.max(5,S.size*c);t.strokeRect(x-C,_-A*.5,C*2,A)}else if(S.orientation==="z"){let C=S.length*.5*c,A=Math.max(5,S.size*c);t.strokeRect(x-A*.5,_-C,A,C*2)}else{let C=Math.max(8,S.size*c*1.4);t.strokeRect(x-C*.5,_-C*.5,C,C)}}this.hits=[];for(let S=0;S<this.spec.fixtures.length;S++){let x=this.spec.fixtures[S];if(x.hiddenByRig)continue;let _=ni(x),C=e.get(_),[A,D]=h(x.position[0],x.position[2]),F=this.selectedKeys.has(_),G=C&&C.strobeOn?C.dimmer:0,I=C?C.colorA:[1,1,1],U=Math.min(255,Math.round(Math.pow(I[0],1/2.2)*255)),B=Math.min(255,Math.round(Math.pow(I[1],1/2.2)*255)),k=Math.min(255,Math.round(Math.pow(I[2],1/2.2)*255));if(G>.02&&C){let H=C.panRad,X=(x.category==="uplight"?1.8:4.5)*c,$=Math.max(.025,C.zoomRad*.5),oe=-Math.PI*.5+H,Se=C.prismFacets>1.5&&C.prismSpread>.005?Math.min(8,Math.round(C.prismFacets)):1,V=C.prismSpread,ne=Se>1?Math.max(.02,$*.72):$,ce=.48*G/Math.pow(Se,.45);t.save();for(let ve=0;ve<Se;ve++){let se=Se>1?(ve/(Se-1)*2-1)*V:0,le=oe+se;t.beginPath(),t.moveTo(A,D),t.arc(A,D,X,le-ne,le+ne),t.closePath();let We=t.createRadialGradient(A,D,2,A,D,X);We.addColorStop(0,`rgba(${U}, ${B}, ${k}, ${ce.toFixed(3)})`),We.addColorStop(1,`rgba(${U}, ${B}, ${k}, 0)`),t.fillStyle=We,t.fill()}t.restore()}let K=x.category==="pixel_bar"?8:6.5;if(this.hits.push({spec:x,sx:A,sy:D,radius:K+6}),t.beginPath(),t.arc(A,D,K,0,Math.PI*2),t.fillStyle=G>.05?`rgb(${U}, ${B}, ${k})`:"#334055",t.fill(),t.lineWidth=F?2.5:1.25,t.strokeStyle=F?"#60a5fa":"#cbd5e1",t.stroke(),this.labelsVisible||F){let H=S%2===1&&x.category!=="uplight";t.fillStyle=F?"#93c5fd":"#c7d2e3",t.font="600 10px system-ui, sans-serif",t.textAlign="center",t.textBaseline=H?"top":"bottom",t.fillText(x.name,A,H?D+K+4:D-K-4)}}let y=4,w=y*c,b=20,R=r-20;t.strokeStyle="#94a3b8",t.lineWidth=2,t.beginPath(),t.moveTo(b,R),t.lineTo(b+w,R),t.stroke(),t.fillStyle="#94a3b8",t.font="11px system-ui, sans-serif",t.textAlign="left",t.textBaseline="bottom",t.fillText(`${y} m`,b,R-4),t.restore()}dispose(){this.canvas.removeEventListener("click",this.onClickBound)}handleClick(e){if(!this.active||!this.onPick)return;let t=this.canvas.getBoundingClientRect(),i=e.clientX-t.left,n=e.clientY-t.top,r=null,o=1/0;for(let a of this.hits){let c=i-a.sx,l=n-a.sy,d=c*c+l*l;d<=a.radius*a.radius&&d<o&&(r=a,o=d)}if(r){let a=e.shiftKey||e.ctrlKey||e.metaKey;this.onPick(r.spec.fixtureId,r.spec.member,a)}}};var fv=6.5,pv=6,xd=1e-4,Xa=5e-4;function jt(s){let e=[],t=0;for(let a of s){let c=a.index?a.toNonIndexed():a;c.getAttribute("normal")||c.computeVertexNormals();let l=c.getAttribute("position");l&&l.count>0&&(e.push(c),t+=l.count),c!==a&&a.dispose()}let i=new Float32Array(t*3),n=new Float32Array(t*3),r=0;for(let a of e){let c=a.getAttribute("position"),l=a.getAttribute("normal"),d=c.count;for(let h=0;h<d;h++){let u=(r+h)*3;i[u+0]=c.getX(h),i[u+1]=c.getY(h),i[u+2]=c.getZ(h),n[u+0]=l.getX(h),n[u+1]=l.getY(h),n[u+2]=l.getZ(h)}r+=d,a.dispose()}let o=new lt;return o.setAttribute("position",new Tt(i,3)),o.setAttribute("normal",new Tt(n,3)),o}function ze(s,e=0,t=0,i=0,n=0,r=0,o=0){return n!==0&&s.rotateX(n),r!==0&&s.rotateY(r),o!==0&&s.rotateZ(o),(e!==0||t!==0||i!==0)&&s.translate(e,t,i),s}function mv(s,e,t,i,n,r){let o=Math.min(.11,(e-s)*.28),a=Math.min(.11,(i-t)*.28),c=Math.min(.11,(r-n)*.28),l=[],d=(u,f,m,v,p,g)=>{l.push(u,f,m,v,p,g)};for(let u of[-1,1]){let f=u<0?s:e;for(let m of[-1,1]){let v=m<0?t:i;for(let p of[-1,1]){let g=p<0?n:r;d(f,v,g,f-u*o,v,g),d(f,v,g,f,v-m*a,g),d(f,v,g,f,v,g-p*c)}}}let h=new lt;return h.setAttribute("position",new je(l,3)),h}var qa=class{constructor(e){T(this,"group",new tt);T(this,"fixtures",[]);T(this,"byKey",new Map);T(this,"labelsContainer");T(this,"selectedKeys",new Set);T(this,"labelMode","off");T(this,"setupMode",!1);T(this,"chassisMat");T(this,"accentMat");T(this,"clampMat");T(this,"lcdMat");T(this,"selectLineMat");T(this,"frontArrowMat");T(this,"fixtureGeometries",[]);T(this,"tmpPos",new L);T(this,"tmpDir",new L);T(this,"tmpRight",new L);T(this,"tmpProj",new L);T(this,"tmpColor",new Ue);this.group.name="FixtureRig",this.labelsContainer=e,this.chassisMat=new un({color:2501430,roughness:.44,metalness:.34}),this.accentMat=new un({color:4739686,roughness:.32,metalness:.68}),this.clampMat=new un({color:12240084,roughness:.26,metalness:.84}),this.lcdMat=new Pt({color:3903096}),this.selectLineMat=new ti({color:10741301,transparent:!0,opacity:.95,depthTest:!1}),this.frontArrowMat=new Pt({color:10741301,side:Ut})}loadFixtures(e){this.clearFixtures();for(let t of e){let i=this.buildFixture(t);i.frontArrow.visible=this.setupMode,i.root.visible=!t.hiddenByRig,this.fixtures.push(i),this.byKey.set(i.key,i),this.group.add(i.root)}this.group.updateMatrixWorld(!0);for(let t of this.fixtures)this.syncWorldBasis(t,!0);this.refreshLabelText()}applyPosePatches(e){let t=!1;for(let i of e){let n=this.byKey.get(ni(i));n&&(i.position&&(n.spec.position=[...i.position],n.root.position.set(i.position[0],i.position[1],i.position[2]),t=!0),i.rotation&&(n.spec.rotation=[...i.rotation],n.root.quaternion.set(i.rotation[0],i.rotation[1],i.rotation[2],i.rotation[3]),t=!0),i.mount&&i.mount!==n.spec.mount&&(n.spec.mount=i.mount),i.parentId!==void 0&&(n.spec.parentId=i.parentId),i.distanceAlongM!==void 0&&(n.spec.distanceAlongM=i.distanceAlongM),i.hiddenByRig!==void 0&&(n.spec.hiddenByRig=i.hiddenByRig,n.root.visible=!i.hiddenByRig,t=!0),i.throwsLight!==void 0&&(n.spec.throwsLight=i.throwsLight),i.locked!==void 0&&(n.spec.locked=i.locked),n.poseDirty=!0)}if(t){this.group.updateMatrixWorld(!0);for(let i of this.fixtures)this.syncWorldBasis(i,!0)}}setSetupMode(e){this.setupMode=e;for(let t of this.fixtures)t.frontArrow.visible=e}setSelection(e){this.selectedKeys.clear();for(let t of e)this.selectedKeys.add(ni(t));for(let t of this.fixtures){let i=this.selectedKeys.has(t.key);t.selectionOutline.visible=i,t.labelEl&&t.labelEl.classList.toggle("selected",i)}}setLabelsVisible(e){this.setLabelMode(e?"name":"off")}setLabelMode(e){if(this.labelMode=e,this.refreshLabelText(),e==="off"&&this.labelsContainer)for(let t of this.fixtures)t.labelEl&&!this.selectedKeys.has(t.key)&&(t.labelEl.style.display="none")}setOverlaysVisibleForReflection(e){for(let t of this.fixtures)t.selectionOutline.visible=e&&this.selectedKeys.has(t.key),t.frontArrow.visible=e&&this.setupMode}getPickableObjects(){return this.fixtures.filter(e=>e.root.visible).map(e=>e.root)}getVisibleFixtures(){return this.fixtures.filter(e=>e.root.visible)}update(e,t,i=!1){let n=Math.min(Math.max(e,0),.1);for(let r of this.fixtures){if(!r.root.visible)continue;let o=t.get(r.key);if(!o)continue;let a=r.currentState,c=a.zoomRad,l=a.prismFacets,d=a.prismSpread,h=!!a.prismLinear;if(i||n===0)a.panRad=o.panRad,a.tiltRad=o.tiltRad,a.goboAngle=o.goboAngle,a.prismAngle=o.prismAngle;else{let f=fv*n,m=o.panRad-a.panRad;a.panRad+=Math.abs(m)<=f?m:Math.sign(m)*f;let v=pv*n,p=o.tiltRad-a.tiltRad;a.tiltRad+=Math.abs(p)<=v?p:Math.sign(p)*v,Math.abs(o.goboRpm)>.001?a.goboAngle+=o.goboRpm*Math.PI*2/60*n:a.goboAngle=o.goboAngle,Math.abs(o.prismRpm)>.001?a.prismAngle+=o.prismRpm*Math.PI*2/60*n:a.prismAngle=o.prismAngle}if(a.dimmer=o.dimmer,a.colorA[0]=o.colorA[0],a.colorA[1]=o.colorA[1],a.colorA[2]=o.colorA[2],a.colorB[0]=o.colorB[0],a.colorB[1]=o.colorB[1],a.colorB[2]=o.colorB[2],a.splitMix=o.splitMix,a.goboSlot=o.goboSlot,a.goboRpm=o.goboRpm,a.prismFacets=o.prismFacets,a.prismSpread=o.prismSpread,a.prismRpm=o.prismRpm,a.prismLinear=!!o.prismLinear,a.zoomRad=o.zoomRad,a.focus=o.focus,a.frost=o.frost,a.iris=o.iris!==void 0?He.clamp(o.iris,.12,1):1,a.beamEdge=o.beamEdge!==void 0?He.clamp(o.beamEdge,0,1):r.spec.category==="wash"||r.spec.category==="uplight"?.72:.14,a.strobeHz=o.strobeHz,a.pixels=o.pixels,o.shutterMode===1)a.strobeOn=!1;else if(o.strobeHz>.1){let f=o.openDuty!==void 0&&o.openDuty>0?o.openDuty:.36;if(r.strobePhase=(r.strobePhase+o.strobeHz*n)%1,o.shutterMode===3){let m=r.strobePhase<.5?r.strobePhase*2:(1-r.strobePhase)*2;a.dimmer=o.dimmer*(.15+.85*m),a.strobeOn=!0}else a.strobeOn=r.strobePhase<f}else r.strobePhase=0,a.strobeOn=o.strobeOn;(r.spec.category==="moving_head"||r.spec.category==="wash")&&(r.yokeGroup.rotation.y=a.panRad,r.headGroup.rotation.x=-a.tiltRad);let u=a.strobeOn?a.dimmer:0;if(r.pixelMaterials.length>0)for(let f=0;f<r.pixelMaterials.length;f++){let m=a.pixels?.[f]??a.colorA;if(u>.005){let v=.14+u*2.8;this.tmpColor.setRGB(m[0]*v,m[1]*v,m[2]*v,Zi)}else this.tmpColor.setRGB(.035,.048,.072,Zi);r.pixelMaterials[f].color.copy(this.tmpColor)}else{if(u>.005){let f=.18+u*3.1,m=(a.colorA[0]*(1-a.splitMix)+a.colorB[0]*a.splitMix)*f,v=(a.colorA[1]*(1-a.splitMix)+a.colorB[1]*a.splitMix)*f,p=(a.colorA[2]*(1-a.splitMix)+a.colorB[2]*a.splitMix)*f;this.tmpColor.setRGB(m,v,p,Zi)}else this.tmpColor.setRGB(.035,.052,.082,Zi);r.lensMaterial.color.copy(this.tmpColor)}(Math.abs(a.zoomRad-c)>.001||a.prismFacets!==l||Math.abs(a.prismSpread-d)>.001||!!a.prismLinear!==h)&&(r.poseDirty=!0)}this.group.updateMatrixWorld(!0);for(let r of this.fixtures)r.root.visible&&this.syncWorldBasis(r,i)}updateLabels(e,t,i){if(!this.labelsContainer)return;let n=[];for(let o of this.fixtures){let a=o.labelEl;if(!a)continue;let c=this.selectedKeys.has(o.key);if(!(o.root.visible&&(c||this.labelMode!=="off"&&this.labelMode!=="selected"))){a.style.display="none";continue}if(this.tmpProj.copy(o.root.position),this.tmpProj.y+=.36,this.tmpProj.project(e),this.tmpProj.z>1||this.tmpProj.z<-1){a.style.display="none";continue}let d=(this.tmpProj.x*.5+.5)*t,h=(-this.tmpProj.y*.5+.5)*i;if(d<-80||d>t+80||h<-36||h>i+36){a.style.display="none";continue}let u=Math.min(200,Math.max(54,(a.textContent?.length??6)*6.4+18));n.push({el:a,x:d,y:h,w:u,h:22,selected:c,depth:this.tmpProj.z})}n.sort((o,a)=>o.selected!==a.selected?o.selected?-1:1:o.depth-a.depth);let r=[];for(let o of n){let a=o.y,c=o.w*.5;for(let l=0;l<5;l++){let d=o.x-c-3,h=o.x+c+3,u=a-o.h-2,f=a+2;if(!r.some(v=>d<v.x1&&h>v.x0&&u<v.y1&&f>v.y0)){r.push({x0:d,x1:h,y0:u,y1:f});break}a-=o.h+4}a=Math.max(24,Math.min(i-6,a)),o.el.style.display="block",o.el.style.left=`${o.x.toFixed(1)}px`,o.el.style.top=`${a.toFixed(1)}px`}}dispose(){this.clearFixtures(),this.chassisMat.dispose(),this.accentMat.dispose(),this.clampMat.dispose(),this.lcdMat.dispose(),this.selectLineMat.dispose(),this.frontArrowMat.dispose()}clearFixtures(){for(let e of this.fixtures){e.lensMaterial.dispose();for(let t of e.pixelMaterials)t.dispose();e.labelEl&&e.labelEl.remove(),this.group.remove(e.root)}for(let e of this.fixtureGeometries)e.dispose();this.fixtureGeometries.length=0,this.fixtures.length=0,this.byKey.clear()}refreshLabelText(){for(let e of this.fixtures)if(e.labelEl)if(this.labelMode==="id")e.labelEl.textContent=e.key;else if(this.labelMode==="address"&&e.spec.dmxAddress){let t=e.spec.universe??1;e.labelEl.textContent=`${e.spec.name} U${t}.${String(e.spec.dmxAddress).padStart(3,"0")}`}else e.labelEl.textContent=e.spec.name}trackGeo(e){return this.fixtureGeometries.push(e),e}buildFixture(e){let t=ni(e),i=new tt;i.name=`Fixture_${t}`,i.position.set(e.position[0],e.position[1],e.position[2]),i.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let n=new tt,r=new tt,o=new tt,a=new tt,c=new Mt;i.add(n),n.add(r),r.add(o),o.add(a),a.add(c);let l=e.physical,d=new Pt({color:922656,toneMapped:!1}),h=[],u,f=.072,m=-.18,v=.18,p=-.46,g=.04,y=-.16,w=.16;if(e.category==="moving_head"||e.category==="wash"){let A=e.category==="wash",D=l?.widthM??(A?.25:.3),F=l?.depthM??(A?.22:.26),G=l?.heightM??(A?.36:.48),I=G*(A?.26:.23),U=[];U.push(ze(new _e(D*.62,.018,.055),0,-.009,0)),U.push(ze(new we(.032,.032,.036,10),0,.022,0,Math.PI*.5,0,0)),U.push(ze(new _e(.032,.028,.04),0,.005,0));for(let qe of[-1,1]){let Qe=qe*(D*.5+.014),rt=-(.018+I*.52);U.push(ze(new we(.007,.007,F*.46,6),Qe,rt,0,Math.PI*.5,0,0)),U.push(ze(new _e(.018,.014,.016),qe*(D*.5+.006),rt,-F*.2)),U.push(ze(new _e(.018,.014,.016),qe*(D*.5+.006),rt,F*.2))}let B=new W(this.trackGeo(jt(U)),this.clampMat);n.add(B);let k=[],K=I*.72,H=I*.28;k.push(ze(new _e(D,K,F),0,-(.018+K*.5),0)),k.push(ze(new _e(D*.9,H,F*.88),0,-(.018+K+H*.5),0));for(let qe of[-1,1])for(let Qe of[-1,1])k.push(ze(new we(.018,.016,K*.94,6),qe*(D*.5-.008),-(.018+K*.5),Qe*(F*.5-.008)));let X=new W(this.trackGeo(jt(k)),this.chassisMat);r.add(X);let $=this.trackGeo(new gt(D*.28,I*.34)),oe=new W($,this.lcdMat);oe.position.set(0,-(.018+K*.52),F*.5+.002),r.add(oe),o.position.y=-(.018+I);let Se=A?G*.44:G*.58,V=l?.lensRadiusM?l.lensRadiusM*1.24:A?Math.max(.092,D*.42):Math.max(.082,D*.33),ne=Math.max(G*(A?.52:.56),Se*.56+.055),ce=Math.max(D*.46,V+.044),ve=.042,se=.105,le=.078,We=[],Pe=[];Pe.push(ze(new we(D*.27,D*.3,.024,16),0,-.012,0)),We.push(ze(new _e(ce*2+ve*.9,.044,se),0,-.036,0));for(let qe of[-1,1]){let Qe=qe*ce;We.push(ze(new _e(ve*1.15,ne*.46,se*.96),Qe,-(.046+ne*.23),0)),We.push(ze(new _e(ve,ne*.54,le),Qe,-(.046+ne*.46+ne*.27),0)),We.push(ze(new we(le*.5,le*.5,ve,12),Qe,-(.046+ne),0,0,0,Math.PI*.5)),Pe.push(ze(new _e(.008,ne*.62,le*.62),Qe+qe*(ve*.54),-(.046+ne*.48),0)),Pe.push(ze(new we(le*.34,le*.34,ve+.022,12),Qe,-(.046+ne),0,0,0,Math.PI*.5))}o.add(new W(this.trackGeo(jt(We)),this.chassisMat),new W(this.trackGeo(jt(Pe)),this.accentMat)),a.position.y=-(.046+ne);let Xe=[],Ke=[];if(A){let qe=Se*.64,Qe=Se*.24,rt=Se*.16;Xe.push(ze(new we(V*.72,V*.94,Qe,14),0,qe*.5+Qe*.5,0));for(let St=0;St<3;St++)Ke.push(ze(new we(V*(.86-St*.06),V*(.86-St*.06),.01,14),0,qe*.5+Qe*(.25+St*.28),0));Xe.push(new we(V*.98,V*1.04,qe,16)),Ke.push(ze(new we(.026,.026,ce*2-ve,10),0,0,0,0,0,Math.PI*.5)),Ke.push(ze(new we(V*1.03,V*1.06,rt,16),0,-(qe*.5+rt*.45),0)),a.add(new W(this.trackGeo(jt(Xe)),this.chassisMat),new W(this.trackGeo(jt(Ke)),this.accentMat));let si=-(qe*.5+rt*.88),xt=l?.lensRadiusM??V*.86;f=xt;let zt=xt*.27,Qt=xt*.62,Bt=[],z=()=>new Vi(zt,12,6,0,Math.PI*2,0,Math.PI*.42);Bt.push(ze(z(),0,si,0,Math.PI,0,0));for(let St=0;St<6;St++){let vt=St/6*Math.PI*2;Bt.push(ze(z(),Math.cos(vt)*Qt,si,Math.sin(vt)*Qt,Math.PI,0,0))}u=new W(this.trackGeo(jt(Bt)),d),a.add(u),c.position.set(0,si-zt*.35,0),c.rotation.x=Math.PI*.5}else{let qe=Se*.28,Qe=Se*.46,rt=Se*.26,si=-Qe*.5,xt=-(Qe*.5+rt);Xe.push(ze(new we(V*.68,V*.96,qe,14),0,Qe*.5+qe*.5,0));for(let Bt=0;Bt<4;Bt++){let z=(Bt+.5)/4,St=V*(.98-z*.22);Ke.push(ze(new we(St,St,.009,14),0,Qe*.5+qe*z,0))}Xe.push(new we(V,V*.97,Qe,16)),Xe.push(new _e(V*1.98,Qe*.82,V*1.15)),Ke.push(ze(new we(.024,.024,ce*2-ve,10),0,0,0,0,0,Math.PI*.5)),Xe.push(ze(new we(V*.95,V*.88,rt,16),0,si-rt*.5,0)),Ke.push(ze(new Wi(V*.82,.013,8,20),0,xt+.004,0,Math.PI*.5,0,0)),Ke.push(ze(new we(V*.92,V*.9,.022,16),0,xt+.014,0)),a.add(new W(this.trackGeo(jt(Xe)),this.chassisMat),new W(this.trackGeo(jt(Ke)),this.accentMat));let zt=l?.lensRadiusM??V*.78;f=zt;let Qt=ze(new Vi(zt,18,8,0,Math.PI*2,0,Math.PI*.34),0,xt+zt*.54,0,Math.PI,0,0);u=new W(this.trackGeo(Qt),d),a.add(u),c.position.set(0,xt-.012,0),c.rotation.x=Math.PI*.5}let Ve=Math.max(ce+ve,D*.54),It=-(.018+I+.046+ne+Se*.55);m=-Ve-.03,v=Ve+.03,p=It-.03,g=.045,y=-Math.max(F*.54,V)-.03,w=Math.max(F*.54,V)+.03}else if(e.category==="uplight"){let A=l?.widthM?l.widthM*.5:.115,D=l?.heightM??.165,F=[],G=[],I=[];F.push(ze(new we(A*.88,A,D*.78,8),0,-(D*.39+.016),0)),G.push(ze(new we(A*1.02,A*.98,D*.24,8),0,-(D*.88+.016),0));for(let $=0;$<3;$++)G.push(ze(new we(A*(.82-$*.12),A*(.82-$*.12),.008,8),0,-(.02+$*.014),0));I.push(ze(new _e(A*2.28,.016,.036),0,-.008,0));for(let $ of[-1,1])I.push(ze(new _e(.014,D*.62,.032),$*(A+.014),-(D*.31+.008),0)),G.push(ze(new we(.018,.018,.022,8),$*(A+.028),-(D*.55+.008),0,0,0,Math.PI*.5));a.add(new W(this.trackGeo(jt(F)),this.chassisMat),new W(this.trackGeo(jt(G)),this.accentMat),new W(this.trackGeo(jt(I)),this.clampMat));let U=l?.lensRadiusM??A*.82;f=U;let B=U*.26,k=U*.58,K=-(D+.015),H=[],X=()=>new we(B,B*.9,.008,10);H.push(ze(X(),0,K,0));for(let $=0;$<6;$++){let oe=$/6*Math.PI*2;H.push(ze(X(),Math.cos(oe)*k,K,Math.sin(oe)*k))}u=new W(this.trackGeo(jt(H)),d),a.add(u),c.position.set(0,K-.008,0),c.rotation.x=Math.PI*.5,m=-(A+.045),v=A+.045,p=-(D+.03),g=.02,y=-(A+.03),w=A+.03}else if(e.category==="strobe"){let A=l?.widthM??.46,D=l?.depthM??.13,F=l?.heightM??.14,G=[],I=[],U=[];G.push(ze(new _e(A,D*.86,F),0,-(D*.43+.018),0));let B=6;for(let K=0;K<B;K++){let H=-A*.42+K/(B-1)*A*.84;I.push(ze(new _e(.012,.018,F*.88),H,-.014,0))}I.push(ze(new _e(A*1.02,D*.2,F*1.03),0,-(D*.92+.018),0)),U.push(ze(new _e(A+.06,.016,.034),0,-.008,0));for(let K of[-1,1])U.push(ze(new _e(.014,D*.6,.032),K*(A*.5+.024),-(D*.3+.008),0));a.add(new W(this.trackGeo(jt(G)),this.chassisMat),new W(this.trackGeo(jt(I)),this.accentMat),new W(this.trackGeo(jt(U)),this.clampMat)),f=Math.max(A,F)*.34;let k=this.trackGeo(new gt(A*.9,F*.7));u=new W(k,d),u.position.y=-(D+.022),u.rotation.x=Math.PI*.5,a.add(u),c.position.set(0,-(D+.026),0),c.rotation.x=Math.PI*.5,m=-(A*.5+.04),v=A*.5+.04,p=-(D+.035),g=.02,y=-(F*.5+.03),w=F*.5+.03}else{let A=e.pixelCount??8,D=l?.widthM??1.08,F=l?.depthM??.1,G=l?.heightM??.1,I=[],U=[];I.push(ze(new _e(D,F*.88,G),0,-(F*.44+.012),0));for(let H of[-1,1])U.push(ze(new _e(.024,F*1.04,G*1.06),H*(D*.5),-(F*.5+.012),0)),U.push(ze(new _e(.04,.016,G*1.25),H*(D*.36),-.008,0));let B=(D-.06)/A;for(let H=0;H<=A;H++){let X=-D*.5+.03+H*B;U.push(ze(new _e(.01,.016,G*.88),X,-(F+.006),0))}a.add(new W(this.trackGeo(jt(I)),this.chassisMat),new W(this.trackGeo(jt(U)),this.accentMat));let k=this.trackGeo(new gt(B*.82,G*.72));for(let H=0;H<A;H++){let X=new Pt({color:922656,toneMapped:!1});h.push(X);let $=new W(k,X),oe=-D*.5+.03+(H+.5)*B;$.position.set(oe,-(F+.012),0),$.rotation.x=Math.PI*.5,a.add($)}f=Math.max(F,G)*.6;let K=this.trackGeo(new gt(.01,.01));u=new W(K,d),u.visible=!1,a.add(u),c.position.set(0,-(F+.018),0),c.rotation.x=Math.PI*.5,m=-(D*.5+.03),v=D*.5+.03,p=-(F+.03),g=.02,y=-(G*.5+.03),w=G*.5+.03}let b=this.trackGeo(new hn(.06,.18,3));b.rotateX(Math.PI*.5);let R=new W(b,this.frontArrowMat);R.position.set(0,-.1,w+.14),R.visible=!1,i.add(R);let S=this.trackGeo(mv(m,v,p,g,y,w)),x=new Fi(S,this.selectLineMat);x.visible=!1,x.renderOrder=999,i.add(x);let _={fixtureId:e.fixtureId,member:e.member};i.traverse(A=>{A.userData.fixtureKey=_});let C=null;return this.labelsContainer&&(C=document.createElement("div"),C.className="viz-label",C.textContent=e.name,C.style.display="none",this.labelsContainer.appendChild(C)),{key:t,spec:e,root:i,mountGroup:n,baseGroup:r,yokeGroup:o,headGroup:a,frontArrow:R,lensMesh:u,lensMaterial:d,pixelMaterials:h,beamAnchor:c,selectionOutline:x,currentState:es(),worldPos:new L,worldDir:new L(0,-1,0),worldRight:new L(1,0,0),lensRadiusM:f,strobePhase:0,poseDirty:!0,labelEl:C}}syncWorldBasis(e,t){let n=e.beamAnchor.matrixWorld.elements;this.tmpPos.set(n[12],n[13],n[14]),this.tmpDir.set(n[8],n[9],n[10]).normalize(),this.tmpRight.set(n[0],n[1],n[2]).normalize(),(t||e.worldPos.distanceToSquared(this.tmpPos)>xd*xd||e.worldDir.distanceToSquared(this.tmpDir)>Xa*Xa||e.worldRight.distanceToSquared(this.tmpRight)>Xa*Xa)&&(e.worldPos.copy(this.tmpPos),e.worldDir.copy(this.tmpDir),e.worldRight.copy(this.tmpRight),e.poseDirty=!0)}};function gv(s){let e=[],t=0;for(let a of s){let c=a.index?a.toNonIndexed():a;c.getAttribute("normal")||c.computeVertexNormals();let l=c.getAttribute("position");l&&l.count>0&&(e.push(c),t+=l.count),c!==a&&a.dispose()}let i=new Float32Array(t*3),n=new Float32Array(t*3),r=0;for(let a of e){let c=a.getAttribute("position"),l=a.getAttribute("normal"),d=c.count;for(let h=0;h<d;h++){let u=(r+h)*3;i[u+0]=c.getX(h),i[u+1]=c.getY(h),i[u+2]=c.getZ(h),n[u+0]=l.getX(h),n[u+1]=l.getY(h),n[u+2]=l.getZ(h)}r+=d,a.dispose()}let o=new lt;return o.setAttribute("position",new Tt(i,3)),o.setAttribute("normal",new Tt(n,3)),o.computeBoundingSphere(),o}function xi(s,e=0,t=0,i=0,n=0,r=0,o=0){return n!==0&&s.rotateX(n),r!==0&&s.rotateY(r),o!==0&&s.rotateZ(o),(e!==0||t!==0||i!==0)&&s.translate(e,t,i),s}function Pr(s="standing",e=1.75){let t=e/1.75,i=[];for(let r of[-1,1]){let o=r*.11*t,a=s==="performer"&&r===1?.08*t:0;i.push(xi(new _e(.1*t,.075*t,.24*t),o,.0375*t,.04*t+a)),i.push(xi(new we(.056*t,.045*t,.44*t,10),o,.29*t,a*.7)),i.push(xi(new we(.072*t,.058*t,.43*t,10),o*.96,.71*t,a*.3))}i.push(xi(new we(.145*t,.155*t,.18*t,12),0,.95*t,0)),i.push(xi(new we(.185*t,.135*t,.46*t,12),0,1.25*t,0)),i.push(xi(new we(.072*t,.072*t,.39*t,10),0,1.42*t,0,0,0,Math.PI*.5));for(let r of[-1,1])i.push(xi(new Vi(.068*t,10,8),r*.2*t,1.41*t,0));i.push(xi(new we(.052*t,.058*t,.09*t,10),0,1.51*t,0));let n=new Vi(.108*t,12,10);if(n.scale(.92,1.08,.98),i.push(xi(n,0,1.64*t,.01*t)),s==="dj")for(let r of[-1,1]){let o=r*.22*t;i.push(xi(new we(.048*t,.042*t,.3*t,8),o,1.29*t,.06*t,-.38,0,r*.14)),i.push(xi(new we(.04*t,.034*t,.29*t,8),o*.82,1.12*t,.22*t,-1.15,0,-r*.18))}else if(s==="performer")i.push(xi(new we(.048*t,.036*t,.56*t,8),-.23*t,1.16*t,0,.06,0,-.12)),i.push(xi(new we(.048*t,.04*t,.3*t,8),.23*t,1.32*t,.07*t,-.55,0,.24)),i.push(xi(new we(.038*t,.032*t,.28*t,8),.16*t,1.48*t,.18*t,-1.05,0,-.38));else for(let r of[-1,1])i.push(xi(new we(.048*t,.036*t,.58*t,8),r*.23*t,1.15*t,0,.04,0,r*.1));return gv(i)}var Ya=.3048;function Uc(s){let e=new Ns(s);e.compileEquirectangularShader();let t=new Gi;t.background=new Ue(1448742);let i=[],n=[],r=(c,l,d,h,u)=>{let f=new gt(c,l),m=new Pt({color:u,side:Ut}),v=new W(f,m);v.position.set(d[0],d[1],d[2]),v.rotation.set(h[0],h[1],h[2]),t.add(v),i.push(f),n.push(m)};r(14,2.2,[0,7.5,3.2],[Math.PI*.5,0,0],14477047),r(14,2.2,[0,7.5,-3.2],[Math.PI*.5,0,0],13162736),r(9,5,[-8,3.8,5],[0,Math.PI*.35,0],15785668),r(9,5,[8,4.2,-5],[0,-Math.PI*.65,0],9352422),r(18,18,[0,-5.5,0],[-Math.PI*.5,0,0],2896706);let a=e.fromScene(t,.04).texture;for(let c of i)c.dispose();for(let c of n)c.dispose();return e.dispose(),a}var Za=class{constructor(e){T(this,"group",new tt);T(this,"stageMaterials",[]);T(this,"shadowCasters",[]);T(this,"sceneVersion",1);T(this,"room");T(this,"trusses",[]);T(this,"setupMode",!1);T(this,"showPeople",!0);T(this,"contentGroup",new tt);T(this,"peopleGroup",new tt);T(this,"ceilingRiggingGroup",new tt);T(this,"setupGuidesGroup",new tt);T(this,"ambientLight");T(this,"fillLight");T(this,"keyLight");T(this,"rimLight");T(this,"ceilingBounceLight");T(this,"disposables",[]);this.room={...e.room},this.group.name="VenueScene",this.contentGroup.name="VenueContent",this.peopleGroup.name="VenuePeople",this.ceilingRiggingGroup.name="VenueCeilingRigging",this.setupGuidesGroup.name="VenueSetupGuides",this.setupGuidesGroup.visible=!1,this.ambientLight=new lr(10008292,3423050,.56),this.fillLight=new hr(2634308,.16),this.keyLight=new qn(16773340,.68),this.keyLight.position.set(-10,14,-8),this.rimLight=new qn(8170214,.42),this.rimLight.position.set(11,10,11),this.ceilingBounceLight=new qn(7242923,.34),this.ceilingBounceLight.position.set(2,-10,-2),this.group.add(this.ambientLight,this.fillLight,this.keyLight,this.rimLight,this.ceilingBounceLight,this.contentGroup,this.peopleGroup,this.ceilingRiggingGroup,this.setupGuidesGroup),this.rebuild(e)}rebuild(e){this.clearContent(),this.room={...e.room},this.trusses=e.trusses.map(i=>({...i,position:[...i.position],rotation:i.rotation?[...i.rotation]:void 0}));let t=Math.max(this.room.width,this.room.length,14);this.keyLight.position.set(-t*.55,Math.max(8,this.room.height*2.4),-t*.45),this.rimLight.position.set(t*.6,Math.max(7,this.room.height*1.9),t*.55),this.buildRoom(this.room),this.buildTrusses(this.trusses,this.room.height),e.props&&e.props.length>0?this.buildCustomProps(e.props):this.buildDefaultBanquetProps(this.room),this.buildDefaultPeople(e),this.peopleGroup.visible=this.showPeople,this.buildSetupGuides(this.room,this.trusses,e.focusPoints??[]),this.setupGuidesGroup.visible=this.setupMode,this.sceneVersion++}setShowPeople(e){this.showPeople!==e&&(this.showPeople=e,this.peopleGroup.visible=e,this.sceneVersion++)}setSetupMode(e){this.setupMode=e,this.setupGuidesGroup.visible=e}setCeilingRiggingVisible(e){this.ceilingRiggingGroup.visible=e}getRoom(){return this.room}getTrusses(){return this.trusses}getSetupGuidesGroup(){return this.setupGuidesGroup}getAimableObjects(){return this.showPeople?[this.contentGroup,this.peopleGroup]:[this.contentGroup]}getRoomBounds(){return{minX:-this.room.width*.5,maxX:this.room.width*.5,minY:0,maxY:this.room.height,minZ:-this.room.length*.5,maxZ:this.room.length*.5}}setAmbient(e){let t=Math.max(0,Math.min(1,e));this.ambientLight.intensity=.34+t*.94,this.fillLight.intensity=.16+t*.42,this.keyLight.intensity=.38+t*.94,this.rimLight.intensity=.24+t*.56,this.ceilingBounceLight.intensity=.22+t*.42}dispose(){this.clearContent(),this.ambientLight.dispose(),this.fillLight.dispose(),this.keyLight.dispose(),this.rimLight.dispose(),this.ceilingBounceLight.dispose()}clearContent(){this.contentGroup.clear(),this.peopleGroup.clear(),this.ceilingRiggingGroup.clear(),this.setupGuidesGroup.clear();for(let e of this.disposables)e.dispose();this.disposables.length=0,this.stageMaterials.length=0,this.shadowCasters.length=0}track(e){return this.disposables.push(e),e}createStageMaterial(e){let t=this.track(new un(e));return this.stageMaterials.push(t),t}createFeetGridFloorTexture(){let t=document.createElement("canvas");t.width=512,t.height=512;let i=t.getContext("2d");i.fillStyle="#252a34",i.fillRect(0,0,512,512);let n=512/2;i.fillStyle="rgba(255, 255, 255, 0.014)",i.fillRect(0,0,n,n),i.fillRect(n,n,n,n),i.fillStyle="rgba(0, 0, 0, 0.018)",i.fillRect(n,0,n,n),i.fillRect(0,n,n,n);let r=512/10;i.lineWidth=1;for(let c=1;c<10;c++){let l=Math.round(c*r)+.5,d=c===5;i.strokeStyle=d?"rgba(164, 186, 218, 0.14)":"rgba(150, 172, 204, 0.055)",i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke(),i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.stroke()}i.strokeStyle="rgba(182, 206, 238, 0.24)",i.lineWidth=2,i.strokeRect(.5,.5,511,511),i.strokeStyle="rgba(205, 224, 248, 0.36)",i.lineWidth=2;let o=10;i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.moveTo(0,0),i.lineTo(0,o),i.moveTo(512-o,0),i.lineTo(512,0),i.moveTo(0,512-o),i.lineTo(0,512),i.stroke();let a=this.track(new Ti(t));return a.wrapS=Li,a.wrapT=Li,a.colorSpace=Ft,a.anisotropy=8,a}createDanceFloorTexture(){let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d");i.fillStyle="#1d222c",i.fillRect(0,0,256,256);let n=256/2;i.fillStyle="rgba(255, 255, 255, 0.016)",i.fillRect(0,0,n,n),i.fillRect(n,n,n,n),i.strokeStyle="rgba(140, 162, 194, 0.11)",i.lineWidth=1,i.strokeRect(.5,.5,255,255),i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,256),i.moveTo(0,n+.5),i.lineTo(256,n+.5),i.stroke();let r=this.track(new Ti(t));return r.wrapS=Li,r.wrapT=Li,r.colorSpace=Ft,r.anisotropy=8,r}createWallTexture(){let i=document.createElement("canvas");i.width=256,i.height=256;let n=i.getContext("2d"),r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,"#2a303d"),r.addColorStop(.68,"#323947"),r.addColorStop(.72,"#272d39"),r.addColorStop(1,"#202530"),n.fillStyle=r,n.fillRect(0,0,256,256);let o=4,a=256/o;n.strokeStyle="rgba(18, 22, 30, 0.28)",n.lineWidth=1.5;for(let d=0;d<o;d++){let h=Math.round(d*a)+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,256),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.035)",n.beginPath(),n.moveTo(h+2,0),n.lineTo(h+2,256),n.stroke(),n.strokeStyle="rgba(18, 22, 30, 0.28)"}let c=Math.round(256*.7);n.fillStyle="rgba(20, 24, 32, 0.35)",n.fillRect(0,c-3,256,6),n.fillStyle="rgba(210, 224, 245, 0.08)",n.fillRect(0,c-4,256,1.5);let l=this.track(new Ti(i));return l.wrapS=Li,l.wrapT=Kt,l.colorSpace=Ft,l.anisotropy=4,l}createCeilingTexture(){let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d");i.fillStyle="#2d3546",i.fillRect(0,0,256,256);let n=8,r=256/n;for(let a=0;a<n;a++)i.fillStyle=a%2===0?"rgba(255, 255, 255, 0.03)":"rgba(0, 0, 0, 0.06)",i.fillRect(a*r,0,r,256);i.strokeStyle="rgba(14, 18, 26, 0.68)",i.lineWidth=8,i.strokeRect(4,4,248,248),i.strokeStyle="rgba(168, 194, 232, 0.16)",i.lineWidth=1.5,i.strokeRect(10,10,236,236);let o=this.track(new Ti(t));return o.wrapS=Li,o.wrapT=Li,o.colorSpace=Ft,o.anisotropy=4,o}buildFeetScaleRulers(e){let t=Math.round(e.width/Ya),i=Math.round(e.length/Ya),n=Math.max(t,i)>90?20:10,r=(c,l,d)=>{let f=document.createElement("canvas");f.width=1024,f.height=96;let m=f.getContext("2d");m.clearRect(0,0,1024,96),m.strokeStyle="rgba(176, 200, 232, 0.32)",m.lineWidth=2,m.beginPath(),m.moveTo(8,22),m.lineTo(1016,22),m.stroke();let v=l*.5,p=Math.ceil(-v/n)*n;m.font='600 22px system-ui, -apple-system, "Segoe UI", sans-serif',m.textAlign="center",m.textBaseline="top";for(let S=p;S<=v;S+=n){let _=(S+v)/Math.max(1,l)*1024;if(_<36||_>988)continue;let C=S===0;m.strokeStyle=C?"rgba(163, 230, 53, 0.72)":"rgba(186, 210, 240, 0.48)",m.lineWidth=C?3:2,m.beginPath(),m.moveTo(_,10),m.lineTo(_,34),m.stroke(),m.fillStyle=C?"rgba(190, 242, 100, 0.85)":"rgba(196, 214, 238, 0.65)";let A=C?`0 ft (${l} ft ${d})`:`${S} ft`;m.fillText(A,_,42)}let g=this.track(new Ti(f));g.colorSpace=Ft,g.anisotropy=4;let y=Math.min(.85,Math.max(.42,c*.036)),w=this.track(new gt(c,y)),b=this.track(new Pt({map:g,transparent:!0,opacity:.68,depthWrite:!1})),R=new W(w,b);return R.rotation.x=-Math.PI*.5,R.renderOrder=3,R},o=r(e.width,t,"wide");o.position.set(0,.009,-e.length*.5+.55),o.name="FloorScaleX",this.contentGroup.add(o);let a=r(e.length,i,"long");a.rotation.z=-Math.PI*.5,a.position.set(-e.width*.5+.55,.009,0),a.name="FloorScaleZ",this.contentGroup.add(a)}buildRoom(e){let{width:t,length:i,height:n,danceFloorWidth:r,danceFloorLength:o}=e,a=e.danceFloorOffsetX??0,c=e.danceFloorOffsetZ??0,l=10*Ya,d=this.createFeetGridFloorTexture(),h=t/l,u=i/l;d.repeat.set(h,u),d.offset.set(.5-h*.5%1,.5-u*.5%1);let f=this.createStageMaterial({color:16777215,map:d,roughness:.56,metalness:.08}),m=this.track(new gt(t,i)),v=new W(m,f);if(v.rotation.x=-Math.PI*.5,v.name="BanquetFloor",this.contentGroup.add(v),this.buildFeetScaleRulers(e),r>.2&&o>.2){let V=4*Ya,ne=this.createDanceFloorTexture();ne.repeat.set(Math.max(1,r/V),Math.max(1,o/V));let ce=this.createStageMaterial({color:16777215,map:ne,roughness:.16,metalness:.16}),ve=this.track(new gt(r,o)),se=new W(ve,ce);se.rotation.x=-Math.PI*.5,se.position.set(a,.005,c),se.name="DanceFloor",this.contentGroup.add(se);let le=this.createStageMaterial({color:9142898,roughness:.28,metalness:.72}),We=.09,Pe=.014,Xe=this.track(new _e(r+We*2,Pe,We)),Ke=this.track(new _e(We,Pe,o)),Ve=new W(Xe,le);Ve.position.set(a,Pe*.5,c+o*.5+We*.5);let It=new W(Xe,le);It.position.set(a,Pe*.5,c-(o*.5+We*.5));let qe=new W(Ke,le);qe.position.set(a-(r*.5+We*.5),Pe*.5,c);let Qe=new W(Ke,le);Qe.position.set(a+r*.5+We*.5,Pe*.5,c),this.contentGroup.add(Ve,It,qe,Qe)}if(e.stageWidth&&e.stageLength&&e.stageWidth>.3&&e.stageLength>.3){let V=e.stageHeight&&e.stageHeight>.05?e.stageHeight:.45,ne=e.stageOffsetZ??i*.5-e.stageLength*.5-.15,ce=this.buildStageDeck(e.stageWidth,V,e.stageLength);ce.position.set(0,0,ne),ce.name="RoomStage",this.contentGroup.add(ce),this.shadowCasters.push(ce)}let p=this.createWallTexture();p.repeat.set(Math.max(2,Math.round(t/3.2)),1);let g=this.createStageMaterial({color:16777215,map:p,roughness:.74,metalness:.04}),y=this.createWallTexture();y.repeat.set(Math.max(2,Math.round(i/3.2)),1);let w=this.createStageMaterial({color:16777215,map:y,roughness:.74,metalness:.04}),b=this.track(new gt(t,n)),R=new W(b,g);R.position.set(0,n*.5,i*.5),R.rotation.y=Math.PI,R.name="FrontWall";let S=new W(b,g);S.position.set(0,n*.5,-i*.5),S.name="BackWall";let x=this.track(new gt(i,n)),_=new W(x,w);_.position.set(-t*.5,n*.5,0),_.rotation.y=Math.PI*.5,_.name="LeftWall";let C=new W(x,w);C.position.set(t*.5,n*.5,0),C.rotation.y=-Math.PI*.5,C.name="RightWall",this.contentGroup.add(R,S,_,C);let A=this.createStageMaterial({color:1909292,roughness:.52,metalness:.22}),D=.14,F=.045,G=this.track(new _e(t,D,F)),I=this.track(new _e(F,D,i)),U=V=>{let ne=new W(G,A);ne.position.set(0,V,i*.5-F*.5);let ce=new W(G,A);ce.position.set(0,V,-i*.5+F*.5);let ve=new W(I,A);ve.position.set(-t*.5+F*.5,V,0);let se=new W(I,A);se.position.set(t*.5-F*.5,V,0),this.contentGroup.add(ne,ce,ve,se)};U(D*.5),U(n-D*.5);let B=this.createStageMaterial({color:4739168,roughness:.66,metalness:.06}),k=this.track(new _e(.18,n,.34)),K=this.track(new _e(.24,.26,.42)),H=Math.max(2,Math.min(8,Math.round(i/4.8)));for(let V=0;V<H;V++){let ne=H===1?.5:V/(H-1),ce=-i*.4+ne*(i*.8),ve=new W(k,B);ve.position.set(-t*.5+.09,n*.5,ce);let se=new W(K,A);se.position.set(-t*.5+.12,.13,ce);let le=new W(k,B);le.position.set(t*.5-.09,n*.5,ce);let We=new W(K,A);We.position.set(t*.5-.12,.13,ce),this.contentGroup.add(ve,se,le,We),this.shadowCasters.push(ve,le)}let X=this.createCeilingTexture();X.repeat.set(Math.max(2,Math.round(t/3)),Math.max(2,Math.round(i/3)));let $=this.createStageMaterial({color:16777215,map:X,roughness:.72,metalness:.14}),oe=this.track(new gt(t,i)),Se=new W(oe,$);Se.position.y=n,Se.rotation.x=Math.PI*.5,Se.name="Ceiling",this.contentGroup.add(Se),this.buildCeilingRigging(e)}buildCeilingRigging(e){let{width:t,length:i,height:n}=e;if(n<2.2)return;let r=this.createStageMaterial({color:3423567,roughness:.44,metalness:.58}),o=this.createStageMaterial({color:5003373,roughness:.34,metalness:.74}),a=new Mt,c=Math.max(3,Math.min(10,Math.round(i/4.2))),l=.16,d=.11,h=this.track(new _e(t-.12,l,d)),u=new cn(h,r,c);for(let g=0;g<c;g++){let y=(g+.5)/c,w=-i*.5+y*i;a.position.set(0,n-l*.5-.01,w),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),u.setMatrixAt(g,a.matrix)}u.instanceMatrix.needsUpdate=!0,u.name="CeilingGirders",this.ceilingRiggingGroup.add(u);let f=Math.max(4,Math.min(12,Math.round(t/3))),m=.026,v=this.track(new we(m,m,i-.16,8,1));v.rotateX(Math.PI*.5);let p=new cn(v,o,f);for(let g=0;g<f;g++){let y=(g+.5)/f,w=-t*.5+y*t;a.position.set(w,n-l-m-.01,0),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),p.setMatrixAt(g,a.matrix)}p.instanceMatrix.needsUpdate=!0,p.name="CeilingRiggingGrid",this.ceilingRiggingGroup.add(p)}buildTrusses(e,t){let i=this.createStageMaterial({color:13687012,roughness:.26,metalness:.82}),n=this.createStageMaterial({color:10135224,roughness:.32,metalness:.86}),r=this.createStageMaterial({color:2501686,roughness:.48,metalness:.65});for(let o of e){let a=o.kind==="pipe"?this.createRiggingPipeMesh(o,i,r,t):this.createBoxTrussMesh(o,i,n,r,t);a.name=o.name,this.contentGroup.add(a),this.shadowCasters.push(a)}}createRiggingPipeMesh(e,t,i,n){let r=new tt;r.position.set(e.position[0],e.position[1],e.position[2]);let o=new tt;e.rotation&&o.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let a=Math.max(.5,e.length),c=.025,l=this.track(new we(c,c,a,10,1));e.orientation==="x"?l.rotateZ(Math.PI*.5):e.orientation==="z"&&l.rotateX(Math.PI*.5);let d=new W(l,t);o.add(d);let h=this.track(new we(c*1.15,c*1.15,.03,10,1));e.orientation==="x"?h.rotateZ(Math.PI*.5):e.orientation==="z"&&h.rotateX(Math.PI*.5);for(let u of[-1,1]){let f=new W(h,i);e.orientation==="x"?f.position.x=u*a*.5:e.orientation==="z"?f.position.z=u*a*.5:f.position.y=u*a*.5,o.add(f)}return r.add(o),e.orientation!=="vertical"&&this.addWorldHoistDrops(r,e,.03,i,n,!1),r}createBoxTrussMesh(e,t,i,n,r){let o=new tt;o.position.set(e.position[0],e.position[1],e.position[2]);let a=new tt;e.rotation&&a.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let c=Math.max(.18,e.size),l=c*.5,d=Math.max(.018,Math.min(.028,c*.082)),h=d*.48,u=Math.max(.5,e.length),f=new tt,m=this.track(new we(d,d,u,8,1));m.rotateZ(Math.PI*.5);let v=[[-l,-l],[-l,l],[l,-l],[l,l]];for(let[H,X]of v){let $=new W(m,t);$.position.set(0,H,X),f.add($)}let p=Math.max(4,Math.round(u/(c*1.12))),g=u/p,y=Math.hypot(g,c),w=this.track(new we(h,h,y,6,1)),b=new cn(w,t,p*4),R=Math.max(1,Math.round(u/2)),S=[];for(let H=0;H<=R;H++)S.push(-u*.5+H/R*u);let x=this.track(new we(h*1.12,h*1.12,c,6,1)),_=new cn(x,t,S.length*4),C=new Mt,A=new L,D=new L,F=new L,G=new L,I=new L(0,1,0),U=new ot,B=0;for(let H=0;H<p;H++){let X=-u*.5+H*g,$=X+g,oe=H%2===0,Se=[[A.set(X,l,oe?-l:l).clone(),D.set($,l,oe?l:-l).clone()],[A.set(X,-l,oe?l:-l).clone(),D.set($,-l,oe?-l:l).clone()],[A.set(X,oe?-l:l,l).clone(),D.set($,oe?l:-l,l).clone()],[A.set(X,oe?l:-l,-l).clone(),D.set($,oe?-l:l,-l).clone()]];for(let[V,ne]of Se)F.addVectors(V,ne).multiplyScalar(.5),G.subVectors(ne,V).normalize(),U.setFromUnitVectors(I,G),C.position.copy(F),C.quaternion.copy(U),C.scale.set(1,1,1),C.updateMatrix(),b.setMatrixAt(B++,C.matrix)}b.instanceMatrix.needsUpdate=!0,f.add(b);let k=0,K=[[new L(0,l,-l),new L(0,l,l)],[new L(0,-l,-l),new L(0,-l,l)],[new L(0,-l,l),new L(0,l,l)],[new L(0,-l,-l),new L(0,l,-l)]];for(let H of S)for(let[X,$]of K)F.addVectors(X,$).multiplyScalar(.5),F.x=H,G.subVectors($,X).normalize(),U.setFromUnitVectors(I,G),C.position.copy(F),C.quaternion.copy(U),C.scale.set(1,1,1),C.updateMatrix(),_.setMatrixAt(k++,C.matrix);if(_.instanceMatrix.needsUpdate=!0,f.add(_),S.length>0){let H=this.track(new we(d*1.28,d*1.28,.075,8,1));H.rotateZ(Math.PI*.5);let X=new cn(H,i,S.length*4),$=0;for(let oe of S)for(let[Se,V]of v)C.position.set(oe,Se,V),C.quaternion.identity(),C.scale.set(1,1,1),C.updateMatrix(),X.setMatrixAt($++,C.matrix);X.instanceMatrix.needsUpdate=!0,f.add(X)}if(e.orientation==="z")f.rotation.y=Math.PI*.5;else if(e.orientation==="vertical"){f.rotation.z=Math.PI*.5;let H=this.track(new _e(.74,.028,.74)),X=new W(H,n);X.position.set(0,-u*.5+.014,0);let $=this.track(new _e(.76,.01,.76)),oe=new W($,i);oe.position.set(0,-u*.5+.005,0);let Se=this.track(new _e(.38,.022,.38)),V=new W(Se,n);V.position.set(0,u*.5+.011,0),a.add(X,oe,V)}return a.add(f),o.add(a),e.orientation!=="vertical"&&this.addWorldHoistDrops(o,e,l,n,r,!0),o}addWorldHoistDrops(e,t,i,n,r,o){let a=Math.max(.08,r-(t.position[1]+i));if(a<=.09)return;let c=Math.max(.5,t.length),l=t.orientation==="z"?new L(0,0,1):new L(1,0,0);if(t.rotation){let f=new ot(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);l.applyQuaternion(f)}let d=this.track(new we(.008,.008,a,6,1)),h=o?this.track(new we(.065,.065,.22,8,1)):null,u=c>=7?[-.42,0,.42]:[-.36,.36];for(let f of u){let m=l.clone().multiplyScalar(f*c),v=new W(d,n);if(v.position.set(m.x,i+a*.5+m.y,m.z),e.add(v),h&&a>.35){let p=new W(h,n);p.position.set(m.x,i+.14+m.y,m.z),e.add(p)}}}buildStageDeck(e,t,i){let n=new tt,r=this.createStageMaterial({color:2369586,roughness:.58,metalness:.08}),o=this.createStageMaterial({color:1580068,roughness:.78,metalness:.06}),a=this.createStageMaterial({color:10135226,roughness:.28,metalness:.82}),c=Math.min(.11,t*.35),l=Math.max(.02,t-c),d=this.track(new _e(e-.06,l,i-.06)),h=new W(d,o);h.position.y=l*.5,n.add(h);let u=this.track(new _e(e,c,i)),f=new W(u,r);f.position.y=t-c*.5,n.add(f);let m=Math.min(.055,c*.65),v=.024,p=this.track(new _e(e+v*2,m,v)),g=this.track(new _e(v,m,i)),y=new W(p,a);y.position.set(0,t-m*.5,-i*.5-v*.5);let w=new W(p,a);w.position.set(0,t-m*.5,i*.5+v*.5);let b=new W(g,a);b.position.set(-e*.5-v*.5,t-m*.5,0);let R=new W(g,a);if(R.position.set(e*.5+v*.5,t-m*.5,0),n.add(y,w,b,R),t>=.32&&e>=2.2){let S=t>=.65?3:2,x=Math.min(1.6,e*.28),_=.3;for(let C=0;C<S;C++){let A=t*((S-C)/(S+1)),D=this.track(new _e(x,A,_)),F=new W(D,r);F.position.set(0,A*.5,-i*.5-_*(C+.5));let G=this.track(new _e(x+.01,.022,.022)),I=new W(G,a);I.position.set(0,A-.011,-i*.5-_*(C+1)),n.add(F,I)}}return n}buildDjBooth(e,t,i,n){let r=new tt,o=this.createStageMaterial({color:1975086,roughness:.46,metalness:.18}),a=this.createStageMaterial({color:2896706,roughness:.32,metalness:.32}),c=this.createStageMaterial({color:9082797,roughness:.26,metalness:.78}),l=this.track(new Pt({color:6058900})),d=Math.max(.4,t-.06),h=this.track(new _e(e,d,i)),u=new W(h,o);u.position.y=d*.5,r.add(u);let f=Math.max(4,Math.min(10,Math.round(e*2.5))),m=this.track(new _e(.04,d*.76,.025));for(let x=0;x<f;x++){let _=f===1?.5:x/(f-1),C=-(e*.42)+_*(e*.84),A=new W(m,a);A.position.set(C,d*.48,-i*.5-.01),r.add(A)}let v=this.track(new _e(e+.12,.06,i+.1)),p=new W(v,a);p.position.y=d+.03,r.add(p);let g=this.track(new _e(e*.92,.036,.03)),y=new W(g,c);y.position.set(0,d-.08,-i*.5-.015),r.add(y);let w=this.track(new _e(e*.88,.014,.015)),b=new W(w,l);b.position.set(0,d-.01,-i*.5-.01),r.add(b);let R=this.track(new _e(Math.min(1.1,e*.42),.055,Math.min(.45,i*.5))),S=new W(R,o);if(S.position.set(0,d+.085,.02),r.add(S),n){let x=e*.5+.72,_=this.track(new _e(.52,.62,.56)),C=this.track(new we(.018,.018,.75,8,1)),A=this.track(new _e(.38,.62,.36)),D=this.track(new _e(.34,.54,.02)),F=this.createStageMaterial({color:3291463,roughness:.42,metalness:.62});for(let G of[-1,1]){let I=G*x,U=new W(_,o);U.position.set(I,.31,.04);let B=new W(C,c);B.position.set(I,.62+.375,.04);let k=new W(A,o);k.position.set(I,.62+.75+.31,.04);let K=new W(D,F);K.position.set(I,.62+.75+.31,.04-.185),r.add(U,B,k,K)}}return r}buildTable(e,t,i,n,r,o){let a=new tt;if(e){let c=t*.5,l=this.track(new we(c*.94,c*1,i-.04,22,1)),d=new W(l,r);d.position.y=(i-.04)*.5;let h=this.track(new we(c,c*.98,.05,22,1)),u=new W(h,o);u.position.y=i-.025,a.add(d,u)}else{let c=this.track(new _e(t-.04,i-.04,n-.04)),l=new W(c,r);l.position.y=(i-.04)*.5;let d=this.track(new _e(t,.05,n)),h=new W(d,o);h.position.y=i-.025,a.add(l,h)}return a}buildCustomProps(e){let t=this.createStageMaterial({color:2238258,roughness:.48,metalness:.18}),i=this.createStageMaterial({color:5002340,roughness:.84,metalness:.02}),n=this.createStageMaterial({color:6055288,roughness:.72,metalness:.04});for(let r of e){let o;if(r.kind==="stage")o=this.buildStageDeck(r.width,r.height,r.depth),o.position.set(r.position[0],r.position[1],r.position[2]);else if(r.kind==="dj_booth")o=this.buildDjBooth(r.width,r.height,r.depth,!1),o.position.set(r.position[0],r.position[1],r.position[2]);else if(r.kind==="table_round"||r.kind==="table_rect")o=this.buildTable(r.kind==="table_round",r.width,r.height,r.depth,i,n),o.position.set(r.position[0],r.position[1],r.position[2]);else if(r.kind==="person"){let a=this.createStageMaterial({color:3554895,roughness:.72,metalness:.08}),c=this.track(Pr("standing",r.height>.6?r.height:1.75)),l=new W(c,a);l.position.set(r.position[0],r.position[1],r.position[2]),o=l}else{let a=this.track(new _e(r.width,r.height,r.depth)),c=new W(a,t);c.position.set(r.position[0],r.position[1]+r.height*.5,r.position[2]),o=c}r.rotationY&&(o.rotation.y=r.rotationY),o.name=r.name,r.kind==="person"?this.peopleGroup.add(o):this.contentGroup.add(o),this.shadowCasters.push(o)}}buildDefaultPeople(e){if((e.props??[]).some(y=>y.kind==="person"))return;let i=e.room;if(i.width<5||i.length<6)return;let n=this.createStageMaterial({color:3489102,roughness:.68,metalness:.08}),r=this.track(Pr("dj",1.78)),o=this.track(Pr("performer",1.74)),a=this.track(Pr("standing",1.72)),c=(e.props??[]).find(y=>y.kind==="dj_booth"),l=i.stageHeight??.36,d=i.stageLength??Math.min(3.4,Math.max(2,i.length*.14)),h=i.stageOffsetZ??i.length*.5-d*.5-.18,u=c?c.position[0]:0,f=c?c.position[1]:i.length>=10&&i.width>=6?l:0,m=c?c.position[2]+Math.max(.55,c.depth*.55):h+.52;if(m<i.length*.5-.35){let y=new W(r,n);y.name="PersonDJ",y.position.set(u,f,m),y.rotation.y=Math.PI,this.peopleGroup.add(y),this.shadowCasters.push(y)}let v=i.danceFloorOffsetX??0,p=i.danceFloorOffsetZ??0,g=[{name:"PersonPerformer",geo:o,x:v-1.35,y:0,z:p+1.45,rotY:-.35},{name:"PersonGuestL",geo:a,x:v+1.55,y:0,z:p+.75,rotY:.45},{name:"PersonGuestC",geo:a,x:v-.25,y:0,z:p-1.15,rotY:.15}];for(let y of g){if(Math.abs(y.x)>i.width*.5-.8||Math.abs(y.z)>i.length*.5-.8)continue;let w=new W(y.geo,n);w.name=y.name,w.position.set(y.x,y.y,y.z),w.rotation.y=y.rotY,this.peopleGroup.add(w),this.shadowCasters.push(w)}}buildDefaultBanquetProps(e){let t=e.length*.5,i=!!(e.stageWidth&&e.stageLength),n=.36,r=Math.min(3.4,Math.max(2,e.length*.14)),o=Math.min(9.6,Math.max(4.4,e.width*.48)),a=t-r*.5-.18,c=0;if(!i&&e.length>=10&&e.width>=6){let m=this.buildStageDeck(o,n,r);m.position.set(0,0,a),m.name="DefaultStage",this.contentGroup.add(m),this.shadowCasters.push(m),c=n}let l=this.buildDjBooth(2.9,1.12,.92,!0);l.name="DjBooth",l.position.set(0,c,a-.12),this.contentGroup.add(l),this.shadowCasters.push(l);let d=this.createStageMaterial({color:2501688,roughness:.84,metalness:.02}),h=this.createStageMaterial({color:3357514,roughness:.72,metalness:.04}),u=Math.max(e.danceFloorWidth*.5+1.8,e.width*.36),f=[[-u,-4.5],[-u,1.5],[u,-4.5],[u,1.5]];for(let[m,v]of f){if(Math.abs(m)>e.width*.5-1.2||Math.abs(v)>e.length*.5-2.2)continue;let p=this.buildTable(!0,1.68,.76,1.68,d,h);p.position.set(m,0,v),this.contentGroup.add(p),this.shadowCasters.push(p)}if(e.length>=16){let m=this.buildTable(!1,2,.78,.82,d,h);m.position.set(0,0,-Math.min(7.8,e.length*.35)),this.contentGroup.add(m),this.shadowCasters.push(m)}}buildSetupGuides(e,t,i){let n=Math.ceil(Math.max(e.width,e.length)),r=new ur(n,n,8702998,3162202);r.position.y=.016,this.setupGuidesGroup.add(r);let o=this.track(new Pt({color:10741301,side:Ut})),a=this.track(new gt(.14,1.6)),c=new W(a,o);c.rotation.x=-Math.PI*.5,c.position.set(0,.022,.8);let l=this.track(new hn(.28,.55,3));l.rotateX(Math.PI*.5);let d=new W(l,o);d.position.set(0,.026,1.85),this.setupGuidesGroup.add(c,d);let h=this.track(new ti({color:3718648,transparent:!0,opacity:.8}));for(let u of t){if(u.orientation==="vertical")continue;let f=u.length*.5,m=u.orientation==="x"?new L(f,0,0):new L(0,0,f);u.rotation&&m.applyQuaternion(new ot(u.rotation[0],u.rotation[1],u.rotation[2],u.rotation[3]));let v=new L(u.position[0],u.position[1]-u.size*.5,u.position[2]),p=[v.clone().sub(m),v.clone().add(m)],g=this.track(new lt().setFromPoints(p));this.setupGuidesGroup.add(new $t(g,h))}if(i.length>0){let u=this.track(new Wn(.18,.24,18)),f=this.track(new Pt({color:16096779,side:Ut}));for(let m of i){let v=new W(u,f);v.rotation.x=-Math.PI*.5,v.position.set(m.position[0],m.position[1]+.022,m.position[2]),this.setupGuidesGroup.add(v)}}}};var xv=1e4,Ka=class{constructor(e){T(this,"callbacks");T(this,"socket",null);T(this,"heartbeatTimer",null);T(this,"active",!0);T(this,"wantsStream",!1);T(this,"closedManually",!1);T(this,"activeGeneration",null);T(this,"activePatchRevision",null);T(this,"latestSnapshot",null);T(this,"lastFrameReceivedMs",0);T(this,"currentSource","player");T(this,"lastClockMs",0);this.callbacks=e}getLastFrameAgeMs(){return this.lastFrameReceivedMs===0?-1:Math.max(0,Math.round(performance.now()-this.lastFrameReceivedMs))}getSourceName(){return this.currentSource}getActiveGeneration(){return this.activeGeneration}getLastClockMs(){return this.lastClockMs}isConnected(){return this.socket!==null&&this.socket.readyState===WebSocket.OPEN}open(e){if(this.closeSocketOnly(!0),this.wantsStream=!0,this.closedManually=!1,!this.active)return;let t;try{let n=new URL(e,window.location.origin);if(window.location.origin&&window.location.origin!=="null"&&n.origin!==window.location.origin){this.callbacks.onError("Rejected cross-origin visualiser stream path");return}n.protocol=n.protocol==="https:"?"wss:":"ws:",t=n.toString()}catch{this.callbacks.onError("Invalid visualiser stream path");return}this.callbacks.onStatus("connecting",this.currentSource);let i=new WebSocket(t);i.binaryType="arraybuffer",this.socket=i,i.onopen=()=>{this.socket===i&&(this.callbacks.onStatus("connected",this.currentSource),this.startHeartbeat())},i.onmessage=n=>{this.socket===i&&(n.data instanceof ArrayBuffer?this.handleBinarySnapshot(n.data):typeof n.data=="string"&&this.handleTextMessage(n.data))},i.onerror=()=>{this.socket===i&&this.callbacks.onError("Visualiser stream connection error")},i.onclose=()=>{this.socket===i&&(this.stopHeartbeat(),this.socket=null,this.callbacks.onStatus("disconnected",this.currentSource),!this.closedManually&&this.active&&this.wantsStream&&this.callbacks.onTicketNeeded())}}close(){this.wantsStream=!1,this.closeSocketOnly(!0),this.callbacks.onStatus("disconnected",this.currentSource)}setActive(e){this.active!==e&&(this.active=e,e?this.wantsStream&&!this.socket&&this.callbacks.onTicketNeeded():this.closeSocketOnly(!0))}takeLatestSnapshot(){let e=this.latestSnapshot;return e?(this.latestSnapshot=null,e):null}closeSocketOnly(e){if(this.closedManually=e,this.stopHeartbeat(),this.latestSnapshot=null,this.socket){let t=this.socket;this.socket=null;try{t.close()}catch{}}}startHeartbeat(){this.stopHeartbeat(),this.heartbeatTimer=window.setInterval(()=>{this.active&&this.socket&&this.socket.readyState===WebSocket.OPEN&&this.sendJson({type:"ping"})},xv)}stopHeartbeat(){this.heartbeatTimer!==null&&(window.clearInterval(this.heartbeatTimer),this.heartbeatTimer=null)}handleTextMessage(e){let t;try{t=JSON.parse(e)}catch{this.callbacks.onError("Malformed JSON control frame on stream");return}let i=t.type;if(i==="hello"){typeof t.source=="string"&&(this.currentSource=t.source),this.callbacks.onStatus("connected",this.currentSource);return}if(i==="scene"&&t.version===1&&t.scene){let n=t;this.activeGeneration=n.generation,this.activePatchRevision=n.patchRevision,this.latestSnapshot=null,this.callbacks.onScene(n),this.sendJson({type:"scene.ack",generation:n.generation,patchRevision:n.patchRevision});return}if(i==="status"){let n=t.state,r=typeof t.message=="string"?t.message:void 0;if(typeof t.source=="string"&&t.source.length>0)this.currentSource=t.source;else if(r){let o=r.toLowerCase();o.startsWith("sacn")||o.includes("waiting for sacn")?this.currentSource="sacn":o.startsWith("art-net")||o.startsWith("artnet")||o.includes("waiting for art-net")?this.currentSource="artnet":o.startsWith("sx player")&&(this.currentSource="player")}(n==="idle"||n==="live"||n==="patchMismatch"||n==="outputLost")&&this.callbacks.onStatus(n,this.currentSource,r);return}i==="error"&&typeof t.message=="string"&&this.callbacks.onError(t.message)}handleBinarySnapshot(e){if(!this.active)return;let t=od(e);if(!t){this.callbacks.onError("Malformed binary visualiser snapshot");return}this.activeGeneration===null||t.header.generation!==this.activeGeneration||this.activePatchRevision!==null&&t.header.patchRevision!==this.activePatchRevision||(this.latestSnapshot=t,this.lastClockMs=t.header.clockMs,this.lastFrameReceivedMs=performance.now(),this.sendJson({type:"frame.ack",generation:t.header.generation,sequence:t.header.sequence}))}sendJson(e){if(!(!this.socket||this.socket.readyState!==WebSocket.OPEN))try{this.socket.send(JSON.stringify(e))}catch{}}};var Bc=3.2808399;function vd(s,e,t,i=540,n=270){let r=t[0]-s[0],o=t[1]-s[1],a=t[2]-s[2];if(Math.hypot(r,o,a)<1e-5)return{panRad:0,tiltRad:0,panDeg:0,tiltDeg:0,inRange:!0};let l=new ot(-e[0],-e[1],-e[2],e[3]).normalize(),d=new L(r,o,a).applyQuaternion(l),h=Math.hypot(d.x,d.z),u=h<1e-6?0:Math.atan2(d.x,d.z)*180/Math.PI,f=Math.atan2(h,-d.y)*180/Math.PI,m=u>0?u-180:u+180,v=-f,p=Math.max(1,i*.5),g=Math.max(1,n*.5),y=(S,x)=>Math.abs(S)<=p+.001&&Math.abs(x)<=g+.001,w=u,b=f,R=y(u,f);return y(m,v)&&(!R||Math.abs(m)<Math.abs(u))&&(w=m,b=v,R=!0),R||(w=Math.max(-p,Math.min(p,w)),b=Math.max(-g,Math.min(g,b))),{panRad:w*Math.PI/180,tiltRad:b*Math.PI/180,panDeg:w,tiltDeg:b,inRange:R}}function vv(s,e){let t=s.toLowerCase();return t.includes("floor")?"floor":t.includes("stage")?"stage":t.includes("wall")||t.includes("pilaster")?"wall":t.includes("ceiling")?"ceiling":t.includes("truss")||t.includes("totem")||t.includes("pipe")?"structure":t.includes("booth")||t.includes("table")||t.includes("speaker")?"prop":e[1]>.72?"floor":e[1]<-.72?"ceiling":"wall"}var $a=class{constructor(e,t,i,n){T(this,"group",new tt);T(this,"canvas");T(this,"camera");T(this,"callbacks");T(this,"readoutEl");T(this,"raycaster",new dn);T(this,"ndc",new Ce);T(this,"reticleGroup",new tt);T(this,"outerRing");T(this,"dropLine");T(this,"dropPositions",new Float32Array(6));T(this,"guideLines");T(this,"guidePositions",new Float32Array(384));T(this,"tmpNormMat",new Oe);T(this,"tmpNormal",new L);T(this,"tmpUp",new L(0,0,1));T(this,"tmpQuat",new ot);T(this,"enabled",!1);T(this,"activeTarget",null);T(this,"activeSurface","floor");T(this,"activePointerIds",new Set);T(this,"downPointerId",null);T(this,"downX",0);T(this,"downY",0);T(this,"hadMultiTouch",!1);T(this,"pulseTime",0);T(this,"onDownBound");T(this,"onUpBound");T(this,"onCancelBound");this.canvas=e,this.camera=t,this.readoutEl=i,this.callbacks=n,this.group.name="AimToolGroup";let r=new Pt({color:10741301,transparent:!0,opacity:.92,side:Ut,depthTest:!1}),o=new Pt({color:16252647,transparent:!0,opacity:.95,side:Ut,depthTest:!1});this.outerRing=new W(new Wn(.16,.21,32),r);let a=new W(new or(.036,16),o),c=new Float32Array([-.32,0,0,-.1,0,0,.1,0,0,.32,0,0,0,-.32,0,0,-.1,0,0,.1,0,0,.32,0]),l=new lt;l.setAttribute("position",new Tt(c,3));let d=new ti({color:10741301,transparent:!0,opacity:.92,depthTest:!1}),h=new Fi(l,d);this.reticleGroup.add(this.outerRing,a,h),this.reticleGroup.renderOrder=998,this.reticleGroup.visible=!1,this.group.add(this.reticleGroup);let u=new lt;u.setAttribute("position",new Tt(this.dropPositions,3));let f=new ti({color:10741301,transparent:!0,opacity:.45,depthTest:!0});this.dropLine=new $t(u,f),this.dropLine.visible=!1,this.group.add(this.dropLine);let m=new lt;m.setAttribute("position",new Tt(this.guidePositions,3));let v=new ti({color:12513892,transparent:!0,opacity:.38,depthTest:!0});this.guideLines=new Fi(m,v),this.guideLines.frustumCulled=!1,this.guideLines.visible=!1,this.group.add(this.guideLines),this.onDownBound=p=>this.handlePointerDown(p),this.onUpBound=p=>this.handlePointerUp(p),this.onCancelBound=p=>this.handlePointerCancel(p),this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointercancel",this.onCancelBound)}setEnabled(e){this.enabled=e,this.canvas.style.cursor=e?"crosshair":"",e?this.updateReadout():this.clearTarget()}isEnabled(){return this.enabled}getTarget(){return this.activeTarget?[...this.activeTarget]:null}setTarget(e,t=[0,1,0],i="floor"){if(!e){this.clearTarget();return}this.activeTarget=[e[0],e[1],e[2]],this.activeSurface=i,this.tmpNormal.set(t[0],t[1],t[2]).normalize(),this.tmpNormal.lengthSq()<1e-4&&this.tmpNormal.set(0,1,0),this.reticleGroup.position.set(e[0],e[1],e[2]).addScaledVector(this.tmpNormal,.02),this.tmpQuat.setFromUnitVectors(this.tmpUp,this.tmpNormal),this.reticleGroup.quaternion.copy(this.tmpQuat),this.reticleGroup.visible=!0,e[1]>.08?(this.dropPositions[0]=e[0],this.dropPositions[1]=e[1],this.dropPositions[2]=e[2],this.dropPositions[3]=e[0],this.dropPositions[4]=.015,this.dropPositions[5]=e[2],this.dropLine.geometry.attributes.position.needsUpdate=!0,this.dropLine.visible=!0):this.dropLine.visible=!1,this.refreshGuideLines(),this.updateReadout()}clearTarget(){this.activeTarget=null,this.reticleGroup.visible=!1,this.dropLine.visible=!1,this.guideLines.visible=!1,this.updateReadout()}update(e){if(!this.activeTarget)return;this.pulseTime+=e;let t=1+.09*Math.sin(this.pulseTime*4.5);this.outerRing.scale.set(t,t,1),this.refreshGuideLines()}raycastAtClientPoint(e,t){let i=this.canvas.getBoundingClientRect();if(i.width<=0||i.height<=0)return null;this.ndc.x=(e-i.left)/i.width*2-1,this.ndc.y=-((t-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let n=this.callbacks.getAimableObjects(),r=this.raycaster.intersectObjects(n,!0);for(let o of r){if(!(o.object instanceof W)||!o.object.visible)continue;let a=this.resolveNamedObject(o.object),c=a.toLowerCase();if(c.includes("floorscale")||c.includes("reflection")||c.includes("setupguides"))continue;let l=new L(0,1,0);o.face&&(this.tmpNormMat.getNormalMatrix(o.object.matrixWorld),l.copy(o.face.normal).applyMatrix3(this.tmpNormMat).normalize());let d=[Number(o.point.x.toFixed(3)),Number(Math.max(0,o.point.y).toFixed(3)),Number(o.point.z.toFixed(3))],h=[Number(l.x.toFixed(4)),Number(l.y.toFixed(4)),Number(l.z.toFixed(4))],u=vv(a,h);return{target:d,normal:h,surface:u,objectName:a}}return null}dispose(){this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointercancel",this.onCancelBound),this.canvas.style.cursor="",this.group.traverse(e=>{(e instanceof W||e instanceof $t||e instanceof Fi)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())})}resolveNamedObject(e){let t=e;for(;t;){if(t.name&&t.name!=="VenueContent"&&t.name!=="VenueScene")return t.name;t=t.parent}return""}refreshGuideLines(){if(!this.activeTarget){this.guideLines.visible=!1;return}let e=this.callbacks.getSelectedFixtures(),t=Math.min(64,e.length);if(t===0){this.guideLines.visible=!1;return}let[i,n,r]=this.activeTarget;for(let o=0;o<t;o++){let a=e[o],c=o*6;this.guidePositions[c+0]=a.worldPos.x,this.guidePositions[c+1]=a.worldPos.y,this.guidePositions[c+2]=a.worldPos.z,this.guidePositions[c+3]=i,this.guidePositions[c+4]=n,this.guidePositions[c+5]=r}this.guideLines.geometry.setDrawRange(0,t*2),this.guideLines.geometry.attributes.position.needsUpdate=!0,this.guideLines.visible=!0}updateReadout(){if(!this.readoutEl)return;if(!this.enabled&&!this.activeTarget){this.readoutEl.style.display="none";return}let e=this.callbacks.getSelectedFixtures().length;if(this.readoutEl.style.display="block",!this.activeTarget){this.readoutEl.textContent=e>0?`Aim mode (${e} selected): click or tap floor, wall, or stage`:"Aim mode: select fixtures, then click or tap a surface to aim";return}let[t,i,n]=this.activeTarget,r=(t*Bc).toFixed(1),o=(i*Bc).toFixed(1),a=(n*Bc).toFixed(1),c=this.activeSurface[0].toUpperCase()+this.activeSurface.slice(1),l=e>0?`${e} head${e===1?"":"s"}`:"no heads selected";this.readoutEl.textContent=`Aim ${c}: ${r} ft, ${o} ft, ${a} ft (${l})`}handlePointerDown(e){if(!(e.button!==0&&e.pointerType==="mouse")){if(this.activePointerIds.add(e.pointerId),this.activePointerIds.size>1){this.hadMultiTouch=!0,this.downPointerId=null;return}this.hadMultiTouch=!1,this.downPointerId=e.pointerId,this.downX=e.clientX,this.downY=e.clientY}}handlePointerCancel(e){this.activePointerIds.delete(e.pointerId),this.downPointerId===e.pointerId&&(this.downPointerId=null)}handlePointerUp(e){this.activePointerIds.delete(e.pointerId);let t=this.downPointerId===e.pointerId;if(this.downPointerId=null,!t||this.hadMultiTouch||e.button!==0&&e.pointerType==="mouse")return;let i=Math.hypot(e.clientX-this.downX,e.clientY-this.downY),n=e.pointerType==="touch"?12:7;if(i>n||!(this.enabled||e.altKey&&e.pointerType==="mouse"))return;let o=this.canvas.getBoundingClientRect();if(o.width>0&&o.height>0&&!e.altKey&&(this.ndc.x=(e.clientX-o.left)/o.width*2-1,this.ndc.y=-((e.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.intersectObjects(this.callbacks.getFixtureObjects(),!0).filter(l=>l.object instanceof W&&l.object.visible).length>0))return;let a=this.raycastAtClientPoint(e.clientX,e.clientY);a&&(this.setTarget(a.target,a.normal,a.surface),this.callbacks.onAim(a,!0))}};function yd(s,e,t,i,n){let r={version:1,target:[s[0],s[1],s[2]],commit:t,venueId:i??null,rigId:n??null};return e.length>0&&(r.fixtures=e.map(o=>({fixtureId:o.fixtureId,member:o.member}))),r}var _d={type:"change"},Hc={type:"start"},Md={type:"end"},Ja=new Sn,bd=new fi,yv=Math.cos(70*He.DEG2RAD),Xt=new L,_i=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oc=1e-6,ja=class extends Yn{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cn.ROTATE,MIDDLE:Cn.DOLLY,RIGHT:Cn.PAN},this.touches={ONE:Pn.ROTATE,TWO:Pn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ot,this._lastTargetPosition=new L,this._quat=new ot().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cs,this._sphericalDelta=new Cs,this._scale=1,this._panOffset=new L,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new L,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bv.bind(this),this._onPointerDown=_v.bind(this),this._onPointerUp=Mv.bind(this),this._onContextMenu=Cv.bind(this),this._onMouseWheel=wv.bind(this),this._onKeyDown=Tv.bind(this),this._onTouchStart=Rv.bind(this),this._onTouchMove=Av.bind(this),this._onMouseDown=Sv.bind(this),this._onMouseMove=Ev.bind(this),this._interceptControlDown=Pv.bind(this),this._interceptControlUp=Iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ut.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_d),this.update(),this.state=ut.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=_i:i>Math.PI&&(i-=_i),n<-Math.PI?n+=_i:n>Math.PI&&(n-=_i),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ja.origin.copy(this.object.position),Ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ja.direction))<yv?this.object.lookAt(this.target):(bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ja.intersectPlane(bd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Oc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oc||this._lastTargetPosition.distanceToSquared(this.target)>Oc?(this.dispatchEvent(_d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_i/60*this.autoRotateSpeed*e:_i/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Xt.copy(n).sub(this.target);let r=Xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/t.clientHeight),this._rotateUp(_i*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/t.clientHeight),this._rotateUp(_i*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function _v(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function bv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Mv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Md),this.state=ut.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Sv(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Cn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ut.DOLLY;break;case Cn.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ut.ROTATE}break;case Cn.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Hc)}function Ev(s){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function wv(s){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(s.preventDefault(),this.dispatchEvent(Hc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Md))}function Tv(s){this.enabled!==!1&&this._handleKeyDown(s)}function Rv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Pn.ROTATE:if(this.enableRotate===!1){this.state=ut.NONE;break}this._handleTouchStartRotate(s),this.state=ut.TOUCH_ROTATE;break;case Pn.PAN:if(this.enablePan===!1){this.state=ut.NONE;break}this._handleTouchStartPan(s),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case Pn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ut.TOUCH_DOLLY_PAN;break;case Pn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Hc)}function Av(s){switch(this._trackPointer(s),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ut.NONE}}function Cv(s){this.enabled!==!1&&s.preventDefault()}function Pv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qa=class{constructor(e,t){T(this,"camera");T(this,"controls");T(this,"bounds",{minX:-9,maxX:9,minY:0,maxY:4.5,minZ:-12,maxZ:12});T(this,"transition",null);T(this,"namedCameras",[]);T(this,"userInteractListeners",new Set);T(this,"tmpBox",new Di);T(this,"tmpCenter",new L);T(this,"tmpSize",new L);T(this,"tmpDir",new L);this.camera=new Gt(50,Math.max(.1,t),.12,85),this.camera.position.set(0,3.2,-10.5),this.controls=new ja(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.rotateSpeed=.72,this.controls.panSpeed=.75,this.controls.zoomSpeed=.9,this.controls.minDistance=1.2,this.controls.maxDistance=30,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minPolarAngle=.04,this.controls.target.set(0,1.55,2.2),this.controls.addEventListener("start",()=>{this.transition=null;for(let i of this.userInteractListeners)i()}),this.controls.update()}setRoomBounds(e){this.bounds={...e};let t=Math.hypot(e.maxX-e.minX,e.maxZ-e.minZ);this.controls.maxDistance=Math.max(16,t*1.15),this.applyPreset("home",!1)}resize(e,t){this.camera.aspect=Math.max(.1,e/Math.max(1,t)),this.camera.updateProjectionMatrix()}setNamedCameras(e){this.namedCameras=e}onUserInteract(e){this.userInteractListeners.add(e)}getPose(){return{position:[this.camera.position.x,this.camera.position.y,this.camera.position.z],target:[this.controls.target.x,this.controls.target.y,this.controls.target.z],fovDeg:this.camera.fov}}setPoseImmediate(e,t,i){this.transition=null,this.camera.position.set(e[0],e[1],e[2]),this.controls.target.set(t[0],t[1],t[2]),typeof i=="number"&&Number.isFinite(i)&&i>=15&&i<=100&&Math.abs(this.camera.fov-i)>.05&&(this.camera.fov=i,this.camera.updateProjectionMatrix()),this.clampBounds(),this.controls.update()}applyNamedCamera(e,t=!0){let i=e.toLowerCase(),n=this.namedCameras.find(a=>a.id.toLowerCase()===i||a.name.toLowerCase()===i);if(!n)return!1;let r=new L(...n.position),o=new L(...n.target);return n.fovDeg>=15&&n.fovDeg<=100&&(this.camera.fov=n.fovDeg,this.camera.updateProjectionMatrix()),t?(this.transition={startPos:this.camera.position.clone(),endPos:r,startTarget:this.controls.target.clone(),endTarget:o,elapsed:0,duration:.36},!0):(this.transition=null,this.camera.position.copy(r),this.controls.target.copy(o),this.clampBounds(),this.controls.update(),!0)}applyPreset(e,t=!0,i){let n=this.bounds,r=n.maxX-n.minX,o=n.maxZ-n.minZ,a=n.maxY-n.minY,c=new L,l=new L;switch(e){case"home":{c.set(0,Math.min(a-.85,3.35),-o*.44),l.set(0,1.45,o*.1);break}case"top":{let d=Math.max(r,o);c.set(0,Math.max(14,d*.95),-.05),l.set(0,.2,0);break}case"front":{c.set(0,a*.48,-o*.47),l.set(0,a*.44,o*.2);break}case"side":{c.set(-r*.62,a*.56,0),l.set(0,a*.42,.5);break}case"fit":{if(i&&i.length>0){this.tmpBox.makeEmpty();for(let f of i)this.tmpBox.expandByObject(f);this.tmpBox.getCenter(this.tmpCenter),this.tmpBox.getSize(this.tmpSize);let d=Math.max(2,Math.hypot(this.tmpSize.x,this.tmpSize.y,this.tmpSize.z)*.55),h=He.degToRad(this.camera.fov),u=Math.min(this.controls.maxDistance*.85,d/Math.sin(h*.5)*1.15);this.tmpDir.subVectors(this.camera.position,this.controls.target).normalize(),this.tmpDir.lengthSq()<.01&&this.tmpDir.set(0,.35,-.93).normalize(),l.copy(this.tmpCenter),c.copy(this.tmpCenter).addScaledVector(this.tmpDir,u),c.y=Math.max(.8,c.y)}else c.set(-r*.36,a*.78,-o*.42),l.set(0,1.5,1);break}}if(!t){this.transition=null,this.camera.position.copy(c),this.controls.target.copy(l),this.clampBounds(),this.controls.update();return}this.transition={startPos:this.camera.position.clone(),endPos:c,startTarget:this.controls.target.clone(),endTarget:l,elapsed:0,duration:.36}}update(e){if(this.transition){this.transition.elapsed+=e;let t=Math.min(1,this.transition.elapsed/this.transition.duration),i=1-Math.pow(1-t,3);this.camera.position.lerpVectors(this.transition.startPos,this.transition.endPos,i),this.controls.target.lerpVectors(this.transition.startTarget,this.transition.endTarget,i),t>=1&&(this.transition=null)}this.controls.update(),this.clampBounds()}dispose(){this.controls.dispose()}clampBounds(){let e=this.bounds,t=.5;this.controls.target.x=He.clamp(this.controls.target.x,e.minX+t,e.maxX-t),this.controls.target.y=He.clamp(this.controls.target.y,e.minY+.1,e.maxY-.3),this.controls.target.z=He.clamp(this.controls.target.z,e.minZ+t,e.maxZ-t);let i=(e.maxX-e.minX)*.35,n=(e.maxZ-e.minZ)*.35;this.camera.position.x=He.clamp(this.camera.position.x,e.minX-i,e.maxX+i),this.camera.position.y=He.clamp(this.camera.position.y,e.minY+.3,Math.max(24,e.maxY*5)),this.camera.position.z=He.clamp(this.camera.position.z,e.minZ-n,e.maxZ+n)}};var kc=3.2,Os=50;function zc(s,e,t,i,n){let r=n*n,o=r*n;return .5*(2*e+(-s+t)*n+(2*s-5*e+4*t-i)*r+(-s+3*e-3*t+i)*o)}function Sd(s,e,t,i,n){return[zc(s[0],e[0],t[0],i[0],n),zc(s[1],e[1],t[1],i[1],n),zc(s[2],e[2],t[2],i[2],n)]}function Lv(s,e,t){let i=s.length;if(i===0)return null;if(i===1)return{position:[...s[0].position],target:[...s[0].target],fovDeg:s[0].fovDeg??Os,finished:!t};let n=t?i:i-1,r=[],o=0;for(let x=0;x<n;x++){let _=s[x].durationSec,C=typeof _=="number"&&Number.isFinite(_)&&_>.15?_:kc;r.push(C),o+=C}let a=Math.max(0,e),c=!1;if(t)a=o>0?a%o:0;else if(a>=o){let x=s[i-1];return{position:[...x.position],target:[...x.target],fovDeg:x.fovDeg??Os,finished:!0}}let l=0,d=0;for(let x=0;x<n;x++){if(a<=d+r[x]||x===n-1){l=x;break}d+=r[x]}let h=He.clamp((a-d)/Math.max(.001,r[l]),0,1),u=t?h:h*h*(3-2*h),f=x=>t?(x%i+i)%i:Math.max(0,Math.min(i-1,x)),m=s[f(l-1)],v=s[f(l)],p=s[f(l+1)],g=s[f(l+2)],y=Sd(m.position,v.position,p.position,g.position,u),w=Sd(m.target,v.target,p.target,g.target,u),b=v.fovDeg??Os,R=p.fovDeg??Os,S=b+(R-b)*u;return{position:y,target:w,fovDeg:S,finished:c}}function Ed(s,e){let t=Math.max(6,s.maxX-s.minX),i=Math.max(6,s.maxZ-s.minZ),n=Math.max(3,s.maxY-s.minY),r=(s.minX+s.maxX)*.5,o=(s.minZ+s.maxZ)*.5+i*.05,a=Math.min(t*.41,7.8),c=Math.min(i*.42,10.2),l=-Math.PI*.5+e*.16,d=r+Math.cos(l)*a,h=o+Math.sin(l)*c,u=Math.min(n-.9,Math.max(1.8,n*.58)),f=He.clamp(u+Math.sin(e*.34)*Math.min(.55,n*.12),1.2,n-.65);return{position:[d,f,h],target:[r,Math.min(n*.36,1.55),o+i*.06],fovDeg:50,finished:!1}}var el=class{constructor(){T(this,"keys",[]);T(this,"playing",!1);T(this,"loop",!0);T(this,"elapsedSec",0)}getKeys(){return this.keys.map(e=>({position:[...e.position],target:[...e.target],fovDeg:e.fovDeg,durationSec:e.durationSec}))}getKeyCount(){return this.keys.length}isPlaying(){return this.playing}addKey(e,t,i=Os,n=kc){return this.keys.push({position:[Number(e[0].toFixed(3)),Number(e[1].toFixed(3)),Number(e[2].toFixed(3))],target:[Number(t[0].toFixed(3)),Number(t[1].toFixed(3)),Number(t[2].toFixed(3))],fovDeg:i,durationSec:n}),this.keys.length}setKeys(e){this.keys=e.map(t=>({position:[...t.position],target:[...t.target],fovDeg:t.fovDeg??Os,durationSec:t.durationSec??kc})),this.elapsedSec=0}clearKeys(){this.keys=[],this.playing=!1,this.elapsedSec=0}play(e=!0){return this.keys.length<2?(this.playing=!1,!1):(this.loop=e,this.elapsedSec=0,this.playing=!0,!0)}stop(){this.playing=!1}step(e){if(!this.playing||this.keys.length<2)return null;this.elapsedSec+=Math.max(0,e);let t=Lv(this.keys,this.elapsedSec,this.loop);return(!t||t.finished)&&(this.playing=!1),t}};var Dv=5,tl=class{constructor(e,t,i,n){T(this,"canvas");T(this,"camera");T(this,"getPickables");T(this,"onPick");T(this,"raycaster",new dn);T(this,"ndc",new Ce);T(this,"downX",0);T(this,"downY",0);T(this,"pointerDown",!1);T(this,"enabled",!0);T(this,"onPointerDownBound");T(this,"onPointerUpBound");this.canvas=e,this.camera=t,this.getPickables=i,this.onPick=n,this.onPointerDownBound=r=>{!this.enabled||r.button!==0||(this.pointerDown=!0,this.downX=r.clientX,this.downY=r.clientY)},this.onPointerUpBound=r=>{!this.enabled||!this.pointerDown||r.button!==0||(this.pointerDown=!1,r.altKey)||Math.hypot(r.clientX-this.downX,r.clientY-this.downY)>Dv||this.pickAtClientCoords(r.clientX,r.clientY,r.shiftKey||r.ctrlKey||r.metaKey)},this.canvas.addEventListener("pointerdown",this.onPointerDownBound),this.canvas.addEventListener("pointerup",this.onPointerUpBound)}setEnabled(e){this.enabled=e}pickAtClientCoords(e,t,i){let n=this.canvas.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;this.ndc.x=(e-n.left)/n.width*2-1,this.ndc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let r=this.raycaster.intersectObjects(this.getPickables(),!0);for(let o of r){if(!(o.object instanceof W)||!o.object.visible)continue;let a=this.findFixtureKey(o.object);if(a)return this.onPick(a.fixtureId,a.member,i),a}return null}dispose(){this.canvas.removeEventListener("pointerdown",this.onPointerDownBound),this.canvas.removeEventListener("pointerup",this.onPointerUpBound)}findFixtureKey(e){let t=e;for(;t;){let i=t.userData?.fixtureKey;if(i&&typeof i.fixtureId=="string")return i;t=t.parent}return null}};function wd(){let s=new Date,e=t=>String(t).padStart(2,"0");return`${s.getFullYear()}${e(s.getMonth()+1)}${e(s.getDate())}-${e(s.getHours())}${e(s.getMinutes())}${e(s.getSeconds())}`}function Td(s){return`${s}-${Date.now().toString(36)}-${Math.floor(Math.random()*1e5).toString(36)}`}function Fv(){return!!window.webkit?.messageHandlers?.sx?.postMessage}function Nv(){return!!window.chrome?.webview?.postMessage}function Uv(){if(typeof MediaRecorder>"u")return"";let s=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4;codecs=avc1.42E01E","video/mp4"];for(let e of s)try{if(MediaRecorder.isTypeSupported(e))return e}catch{}return""}function Bv(s){return s.includes("mp4")?"mp4":s.includes("png")?"png":"webm"}function Rd(s,e){if(!(Fv()||Nv()))try{let t=URL.createObjectURL(s),i=document.createElement("a");i.href=t,i.download=e,i.style.display="none",document.body.appendChild(i),i.click(),window.setTimeout(()=>{document.body.removeChild(i),URL.revokeObjectURL(t)},1e3)}catch{}}function Ov(s){return new Promise((e,t)=>{let i=new FileReader;i.onloadend=()=>{let n=typeof i.result=="string"?i.result:"",r=n.indexOf(",");e(r>=0?n.slice(r+1):n)},i.onerror=()=>t(new Error("Failed to encode recording blob")),i.readAsDataURL(s)})}function Hv(s,e){let t=atob(s),i=new Uint8Array(t.length);for(let n=0;n<t.length;n++)i[n]=t.charCodeAt(n);return new Blob([i],{type:e})}function Ad(s,e,t,i,n,r,o=524288){let a=Math.max(1,Math.ceil(r.length/o)),c=[];for(let l=0;l<a;l++)c.push({type:"media.export",exportId:s,kind:e,mimeType:t,filename:i,byteLength:n,chunkIndex:l,chunkCount:a,dataBase64:r.slice(l*o,(l+1)*o)});return c}var il=class{constructor(e){T(this,"callbacks");T(this,"recorder",null);T(this,"activeStream",null);T(this,"chunks",[]);T(this,"activeMime","video/webm");T(this,"startMs",0);T(this,"statusTimer",null);T(this,"stopResolver",null);T(this,"lastExport",null);this.callbacks=e}isRecording(){return this.recorder!==null&&this.recorder.state==="recording"}getElapsedSec(){return this.isRecording()?Math.max(0,(performance.now()-this.startMs)*.001):0}getLastExport(){return this.lastExport}captureSnapshot(e,t,i=!0){try{t();let n=e.toDataURL("image/png"),r=n.indexOf(",");if(r<0)return this.callbacks.onError("Snapshot capture returned empty PNG data"),null;let o=n.slice(r+1),a=Math.floor(o.length*3/4),c=`sx-viz-${wd()}.png`,l=Td("snap"),d=Ad(l,"snapshot","image/png",c,a,o);for(let u of d)this.callbacks.onExportChunk(u);i&&Rd(Hv(o,"image/png"),c);let h={exportId:l,kind:"snapshot",mimeType:"image/png",filename:c,byteLength:a,chunkCount:d.length,dataBase64:o};return this.lastExport=h,h}catch(n){return this.callbacks.onError(`Snapshot failed: ${n instanceof Error?n.message:String(n)}`),null}}startRecording(e,t=30){if(this.isRecording())return!0;if(typeof MediaRecorder>"u")return this.callbacks.onError("MediaRecorder is unavailable in this browser"),!1;let i=e.captureStream;if(typeof i!="function")return this.callbacks.onError("Canvas captureStream is unavailable in this browser"),!1;try{let n=Math.max(15,Math.min(30,Math.round(t))),r=i.call(e,n),o=Uv(),a={videoBitsPerSecond:6e6};o&&(a.mimeType=o);let c=new MediaRecorder(r,a);return this.activeStream=r,this.recorder=c,this.chunks=[],this.activeMime=c.mimeType||o||"video/webm",this.startMs=performance.now(),c.ondataavailable=l=>{l.data&&l.data.size>0&&this.chunks.push(l.data)},c.onerror=()=>{this.callbacks.onError("Video recorder encountered an encoding error"),this.cleanupStream()},c.onstop=()=>{this.finalizeRecording()},c.start(500),this.callbacks.onStatusChanged(!0,0,this.activeMime),this.stopStatusTimer(),this.statusTimer=window.setInterval(()=>{this.isRecording()&&this.callbacks.onStatusChanged(!0,this.getElapsedSec(),this.activeMime)},250),!0}catch(n){return this.cleanupStream(),this.callbacks.onError(`Failed to start recording: ${n instanceof Error?n.message:String(n)}`),!1}}stopRecording(){return!this.recorder||this.recorder.state==="inactive"?Promise.resolve(null):new Promise(e=>{this.stopResolver=e;try{this.recorder?.stop()}catch{this.cleanupStream(),e(null)}})}dispose(){if(this.stopStatusTimer(),this.recorder&&this.recorder.state!=="inactive")try{this.recorder.stop()}catch{}this.cleanupStream()}async finalizeRecording(){this.stopStatusTimer();let e=this.activeMime||"video/webm",t=new Blob(this.chunks,{type:e});this.chunks=[],this.cleanupStream(),this.callbacks.onStatusChanged(!1,0,e);let i=this.stopResolver;if(this.stopResolver=null,t.size<=0){i?.(null);return}try{let n=await Ov(t),r=Bv(e),o=`sx-viz-${wd()}.${r}`,a=Td("vid"),c=Ad(a,"video",e,o,t.size,n);for(let d of c)this.callbacks.onExportChunk(d);Rd(t,o);let l={exportId:a,kind:"video",mimeType:e,filename:o,byteLength:t.size,chunkCount:c.length,dataBase64:n};this.lastExport=l,i?.(l)}catch(n){this.callbacks.onError(`Recording export failed: ${n instanceof Error?n.message:String(n)}`),i?.(null)}}stopStatusTimer(){this.statusTimer!==null&&(window.clearInterval(this.statusTimer),this.statusTimer=null)}cleanupStream(){if(this.activeStream){for(let e of this.activeStream.getTracks())e.stop();this.activeStream=null}this.recorder=null}};var ts=new dn,Dt=new L,Un=new L,At=new ot,Cd={X:new L(1,0,0),Y:new L(0,1,0),Z:new L(0,0,1)},Gc={type:"change"},Pd={type:"mouseDown",mode:null},Id={type:"mouseUp",mode:null},Ld={type:"objectChange"},al=class extends Yn{constructor(e,t=null){super(void 0,t);let i=new Wc(this);this._root=i;let n=new Xc;this._gizmo=n,i.add(n);let r=new qc;this._plane=r,i.add(r);let o=this;function a(w,b){let R=b;Object.defineProperty(o,w,{get:function(){return R!==void 0?R:b},set:function(S){R!==S&&(R=S,r[w]=S,n[w]=S,o.dispatchEvent({type:w+"-changed",value:S}),o.dispatchEvent(Gc))}}),o[w]=b,r[w]=b,n[w]=b}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new L,l=new L,d=new ot,h=new ot,u=new L,f=new ot,m=new L,v=new L,p=new L,g=0,y=new L;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",d),a("worldQuaternionStart",h),a("cameraPosition",u),a("cameraQuaternion",f),a("pointStart",m),a("pointEnd",v),a("rotationAxis",p),a("rotationAngle",g),a("eye",y),this._offset=new L,this._startNorm=new L,this._endNorm=new L,this._cameraScale=new L,this._parentPosition=new L,this._parentQuaternion=new ot,this._parentQuaternionInv=new ot,this._parentScale=new L,this._worldScaleStart=new L,this._worldQuaternionInv=new ot,this._worldScale=new L,this._positionStart=new L,this._quaternionStart=new ot,this._scaleStart=new L,this._getPointer=zv.bind(this),this._onPointerDown=Gv.bind(this),this._onPointerHover=kv.bind(this),this._onPointerMove=Vv.bind(this),this._onPointerUp=Wv.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&ts.setFromCamera(e,this.camera);let t=Vc(this._gizmo.picker[this.mode],ts);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&ts.setFromCamera(e,this.camera);let t=Vc(this._plane,ts,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,Pd.mode=this.mode,this.dispatchEvent(Pd)}}pointerMove(e){let t=this.axis,i=this.mode,n=this.object,r=this.space;if(i==="scale"?r="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(r="world"),n===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&ts.setFromCamera(e,this.camera);let o=Vc(this._plane,ts,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),n.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(n.position.applyQuaternion(At.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(n.position.x=Math.round(n.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(n.position.y=Math.round(n.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(n.position.z=Math.round(n.position.z/this.translationSnap)*this.translationSnap),n.position.applyQuaternion(this._quaternionStart)),r==="world"&&(n.getWorldPosition(Dt),t.search("X")!==-1&&(Dt.x=Math.round(Dt.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(Dt.y=Math.round(Dt.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(Dt.z=Math.round(Dt.z/this.translationSnap)*this.translationSnap),n.position.copy(n.parent.worldToLocal(Dt)))),n.position.x=Math.max(this.minX,Math.min(this.maxX,n.position.x)),n.position.y=Math.max(this.minY,Math.min(this.maxY,n.position.y)),n.position.z=Math.max(this.minZ,Math.min(this.maxZ,n.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),Un.set(a,a,a)}else Dt.copy(this.pointStart),Un.copy(this.pointEnd),Dt.applyQuaternion(this._worldQuaternionInv),Un.applyQuaternion(this._worldQuaternionInv),Un.divide(Dt),t.search("X")===-1&&(Un.x=1),t.search("Y")===-1&&(Un.y=1),t.search("Z")===-1&&(Un.z=1);n.scale.copy(this._scaleStart).multiply(Un),this.scaleSnap&&(t.search("X")!==-1&&(n.scale.x=Math.round(n.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(n.scale.y=Math.round(n.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(n.scale.z=Math.round(n.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(Dt.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Dt.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(Cd[t]),Dt.copy(Cd[t]),r==="local"&&Dt.applyQuaternion(this.worldQuaternion),Dt.cross(this.eye),Dt.length()===0?c=!0:this.rotationAngle=this._offset.dot(Dt.normalize())*a),(t==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&t!=="E"&&t!=="XYZE"?(n.quaternion.copy(this._quaternionStart),n.quaternion.multiply(At.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),n.quaternion.copy(At.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),n.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Gc),this.dispatchEvent(Ld)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(Id.mode=this.mode,this.dispatchEvent(Id)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Gc),this.dispatchEvent(Ld),this.pointStart.copy(this.pointEnd))}getRaycaster(){return ts}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,i,n){let r=this._gizmo.materialLib;r.xAxis.color.set(e),r.yAxis.color.set(t),r.zAxis.color.set(i),r.active.color.set(n),r.xAxisTransparent.color.set(e),r.yAxisTransparent.color.set(t),r.zAxisTransparent.color.set(i),r.activeTransparent.color.set(n),r.xAxis._color&&r.xAxis._color.set(e),r.yAxis._color&&r.yAxis._color.set(t),r.zAxis._color&&r.zAxis._color.set(i),r.active._color&&r.active._color.set(n),r.xAxisTransparent._color&&r.xAxisTransparent._color.set(e),r.yAxisTransparent._color&&r.yAxisTransparent._color.set(t),r.zAxisTransparent._color&&r.zAxisTransparent._color.set(i),r.activeTransparent._color&&r.activeTransparent._color.set(n)}};function zv(s){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:s.button};{let e=this.domElement.getBoundingClientRect(),t=this.viewport,i,n,r,o;return t!==null?(i=t.x,n=e.height-t.y-t.w,r=t.z,o=t.w):(i=0,n=0,r=e.width,o=e.height),{x:(s.clientX-e.left-i)/r*2-1,y:-(s.clientY-e.top-n)/o*2+1,button:s.button}}}function kv(s){if(this.enabled)switch(s.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(s));break}}function Gv(s){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(s)),this.pointerDown(this._getPointer(s)))}function Vv(s){this.enabled&&this.pointerMove(this._getPointer(s))}function Wv(s){this.enabled&&(this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(s)))}function Vc(s,e,t){let i=e.intersectObject(s,!0);for(let n=0;n<i.length;n++)if(i[n].object.visible||t)return i[n];return!1}var nl=new Ei,_t=new L(0,1,0),Dd=new L(0,0,0),Fd=new Ze,sl=new ot,ol=new ot,ji=new L,ll=new Ze,Dr=new L(1,0,0),is=new L(0,1,0),Fr=new L(0,0,1),rl=new L,Ir=new L,Lr=new L,Wc=class extends Mt{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(ll.copy(this.parent.matrixWorld).invert(),ll.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}},Xc=class extends Mt{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new Pt({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new ti({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;let n=t.clone();n.opacity=.5;let r=e.clone();r.color.setHex(16711680);let o=e.clone();o.color.setHex(65280);let a=e.clone();a.color.setHex(255);let c=e.clone();c.color.setHex(16711680),c.opacity=.5;let l=e.clone();l.color.setHex(65280),l.opacity=.5;let d=e.clone();d.color.setHex(255),d.opacity=.5;let h=e.clone();h.opacity=.25;let u=e.clone();u.color.setHex(16776960),u.opacity=.25;let f=e.clone();f.color.setHex(16776960);let m=e.clone();m.color.setHex(7895160),this.materialLib={xAxis:r,yAxis:o,zAxis:a,active:f,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:d,activeTransparent:u};let v=new we(0,.04,.1,12);v.translate(0,.05,0);let p=new _e(.08,.08,.08);p.translate(0,.04,0);let g=new lt;g.setAttribute("position",new je([0,0,0,1,0,0],3));let y=new we(.0075,.0075,.5,3);y.translate(0,.25,0);function w(U,B){let k=new Wi(U,.0075,3,64,B*Math.PI*2);return k.rotateY(Math.PI/2),k.rotateX(Math.PI/2),k}function b(){let U=new lt;return U.setAttribute("position",new je([0,0,0,1,1,1],3)),U}let R={X:[[new W(v,r),[.5,0,0],[0,0,-Math.PI/2]],[new W(v,r),[-.5,0,0],[0,0,Math.PI/2]],[new W(y,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new W(v,o),[0,.5,0]],[new W(v,o),[0,-.5,0],[Math.PI,0,0]],[new W(y,o)]],Z:[[new W(v,a),[0,0,.5],[Math.PI/2,0,0]],[new W(v,a),[0,0,-.5],[-Math.PI/2,0,0]],[new W(y,a),null,[Math.PI/2,0,0]]],XYZ:[[new W(new wn(.1,0),h),[0,0,0]]],XY:[[new W(new _e(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new W(new _e(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new _e(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},S={X:[[new W(new we(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new W(new we(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new W(new we(.2,0,.6,4),i),[0,.3,0]],[new W(new we(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new W(new we(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new W(new we(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new W(new wn(.2,0),i)]],XY:[[new W(new _e(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new W(new _e(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new _e(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},x={START:[[new W(new wn(.01,2),n),null,null,null,"helper"]],END:[[new W(new wn(.01,2),n),null,null,null,"helper"]],DELTA:[[new $t(b(),n),null,null,null,"helper"]],X:[[new $t(g,n),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new $t(g,n),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new $t(g,n),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},_={XYZE:[[new W(w(.5,1),m),null,[0,Math.PI/2,0]]],X:[[new W(w(.5,.5),r)]],Y:[[new W(w(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new W(w(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new W(w(.75,1),u),null,[0,Math.PI/2,0]]]},C={AXIS:[[new $t(g,n),[-1e3,0,0],null,[1e6,1,1],"helper"]]},A={XYZE:[[new W(new Vi(.25,10,8),i)]],X:[[new W(new Wi(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new W(new Wi(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new W(new Wi(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new W(new Wi(.75,.1,2,24),i)]]},D={X:[[new W(p,r),[.5,0,0],[0,0,-Math.PI/2]],[new W(y,r),[0,0,0],[0,0,-Math.PI/2]],[new W(p,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new W(p,o),[0,.5,0]],[new W(y,o)],[new W(p,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new W(p,a),[0,0,.5],[Math.PI/2,0,0]],[new W(y,a),[0,0,0],[Math.PI/2,0,0]],[new W(p,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new W(new _e(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new W(new _e(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new _e(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new W(new _e(.1,.1,.1),h)]]},F={X:[[new W(new we(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new W(new we(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new W(new we(.2,0,.6,4),i),[0,.3,0]],[new W(new we(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new W(new we(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new W(new we(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new W(new _e(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new W(new _e(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new _e(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new W(new _e(.2,.2,.2),i),[0,0,0]]]},G={X:[[new $t(g,n),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new $t(g,n),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new $t(g,n),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function I(U){let B=new Mt;for(let k in U)for(let K=U[k].length;K--;){let H=U[k][K][0].clone(),X=U[k][K][1],$=U[k][K][2],oe=U[k][K][3],Se=U[k][K][4];H.name=k,H.tag=Se,X&&H.position.set(X[0],X[1],X[2]),$&&H.rotation.set($[0],$[1],$[2]),oe&&H.scale.set(oe[0],oe[1],oe[2]),H.updateMatrix();let V=H.geometry.clone();V.applyMatrix4(H.matrix),H.geometry=V,H.renderOrder=1/0,H.position.set(0,0,0),H.rotation.set(0,0,0),H.scale.set(1,1,1),B.add(H)}return B}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=I(R)),this.add(this.gizmo.rotate=I(_)),this.add(this.gizmo.scale=I(D)),this.add(this.picker.translate=I(S)),this.add(this.picker.rotate=I(A)),this.add(this.picker.scale=I(F)),this.add(this.helper.translate=I(x)),this.add(this.helper.rotate=I(C)),this.add(this.helper.scale=I(G)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:ol;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let n=[];n=n.concat(this.picker[this.mode].children),n=n.concat(this.gizmo[this.mode].children),n=n.concat(this.helper[this.mode].children);for(let r=0;r<n.length;r++){let o=n[r];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(At.setFromEuler(nl.set(0,0,0)),o.quaternion.copy(i).multiply(At),Math.abs(_t.copy(Dr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(At.setFromEuler(nl.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(At),Math.abs(_t.copy(is).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(At.setFromEuler(nl.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(At),Math.abs(_t.copy(Fr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(At.setFromEuler(nl.set(0,Math.PI/2,0)),_t.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(Fd.lookAt(Dd,_t,is)),o.quaternion.multiply(At),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),Dt.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Dt.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(Dt),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(_t.copy(Dr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(_t.copy(is).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(_t.copy(Fr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(_t.copy(Fr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(_t.copy(Dr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(_t.copy(is).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(sl.copy(i),_t.copy(this.eye).applyQuaternion(At.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(Fd.lookAt(this.eye,Dd,is)),o.name==="X"&&(At.setFromAxisAngle(Dr,Math.atan2(-_t.y,_t.z)),At.multiplyQuaternions(sl,At),o.quaternion.copy(At)),o.name==="Y"&&(At.setFromAxisAngle(is,Math.atan2(_t.x,_t.z)),At.multiplyQuaternions(sl,At),o.quaternion.copy(At)),o.name==="Z"&&(At.setFromAxisAngle(Fr,Math.atan2(_t.y,_t.x)),At.multiplyQuaternions(sl,At),o.quaternion.copy(At))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(e)}},qc=class extends W{constructor(){super(new gt(1e5,1e5,2,2),new Pt({visible:!1,wireframe:!0,side:Ut,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),rl.copy(Dr).applyQuaternion(t==="local"?this.worldQuaternion:ol),Ir.copy(is).applyQuaternion(t==="local"?this.worldQuaternion:ol),Lr.copy(Fr).applyQuaternion(t==="local"?this.worldQuaternion:ol),_t.copy(Ir),this.mode){case"translate":case"scale":switch(this.axis){case"X":_t.copy(this.eye).cross(rl),ji.copy(rl).cross(_t);break;case"Y":_t.copy(this.eye).cross(Ir),ji.copy(Ir).cross(_t);break;case"Z":_t.copy(this.eye).cross(Lr),ji.copy(Lr).cross(_t);break;case"XY":ji.copy(Lr);break;case"YZ":ji.copy(rl);break;case"XZ":_t.copy(Lr),ji.copy(Ir);break;case"XYZ":case"E":ji.set(0,0,0);break}break;default:ji.set(0,0,0)}ji.length()===0?this.quaternion.copy(this.cameraQuaternion):(ll.lookAt(Dt.set(0,0,0),ji,_t),this.quaternion.setFromRotationMatrix(ll)),super.updateMatrixWorld(e)}};function Xv(s,e,t,i=.65){let n=i,r=null;for(let h of e){if(h.orientation==="vertical"){let m=h.position[1]+h.length*.5+.02,v=Math.hypot(s[0]-h.position[0],s[1]-m,s[2]-h.position[2]);v<n&&(n=v,r={position:[h.position[0],m,h.position[2]],mount:"upright",parentId:h.id,distanceAlongM:0,snapped:!0});continue}let u=h.position[1]-h.size*.5,f=h.length*.5;if(h.orientation==="x"){let m=Math.max(h.position[0]-f,Math.min(h.position[0]+f,s[0])),v=Math.hypot(s[0]-m,s[1]-u,s[2]-h.position[2]);v<n&&(n=v,r={position:[m,u,h.position[2]],mount:"hung",parentId:h.id,distanceAlongM:m-(h.position[0]-f),snapped:!0})}else{let m=Math.max(h.position[2]-f,Math.min(h.position[2]+f,s[2])),v=Math.hypot(s[0]-h.position[0],s[1]-u,s[2]-m);v<n&&(n=v,r={position:[h.position[0],u,m],mount:"hung",parentId:h.id,distanceAlongM:m-(h.position[2]-f),snapped:!0})}}if(r)return r;let o=t.width*.5-.15,a=t.length*.5-.15,c=Math.max(-o,Math.min(o,s[0])),l=Math.max(-a,Math.min(a,s[2])),d=Math.max(.01,Math.min(t.height-.1,s[1]));return d<=.35?{position:[c,.01,l],mount:"floor",parentId:null,distanceAlongM:null,snapped:!0}:{position:[c,d,l],mount:"hung",parentId:null,distanceAlongM:null,snapped:!1}}var cl=class{constructor(e,t,i){T(this,"group",new tt);T(this,"transformControls");T(this,"transformHelper");T(this,"ghostGroup",new tt);T(this,"ghostMat");T(this,"ghostBodyGeo");T(this,"ghostArrowGeo");T(this,"callbacks");T(this,"mode","live");T(this,"tool","select");T(this,"attachedFixture",null);T(this,"trusses",[]);T(this,"room",{width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5});T(this,"lastDragEmitMs",0);this.callbacks=i,this.group.name="SetupTools",this.transformControls=new al(e,t),this.transformControls.setSize(.75),this.transformControls.enabled=!1,this.transformHelper=this.transformControls.getHelper(),this.transformHelper.visible=!1,this.group.add(this.transformHelper),this.ghostMat=new Pt({color:3718648,transparent:!0,opacity:.45,wireframe:!1,depthWrite:!1}),this.ghostBodyGeo=new we(.11,.13,.34,10,1),this.ghostArrowGeo=new hn(.07,.22,3),this.ghostArrowGeo.rotateX(Math.PI*.5),this.group.add(this.ghostGroup),this.transformControls.addEventListener("dragging-changed",n=>{let r=!!n.value;if(this.callbacks.onDraggingChanged(r),!r&&this.attachedFixture){let o=this.buildPayload(this.attachedFixture,!0);this.callbacks.onCommit(o)}}),this.transformControls.addEventListener("objectChange",()=>{if(!this.attachedFixture)return;let n=performance.now();if(n-this.lastDragEmitMs<66)return;this.lastDragEmitMs=n;let r=this.buildPayload(this.attachedFixture,!0);this.callbacks.onDrag(r)})}setVenueContext(e,t){this.room={...e},this.trusses=t}setMode(e){this.mode=e,this.syncGizmoState()}setTool(e){this.tool=e,e==="move"?this.transformControls.setMode("translate"):e==="rotate"&&this.transformControls.setMode("rotate"),this.syncGizmoState()}attachFixture(e){this.attachedFixture=e&&!e.spec.locked?e:null,this.syncGizmoState()}setPreviewGhosts(e){this.ghostGroup.clear();for(let t of e){let i=new tt;i.position.set(t.position[0],t.position[1],t.position[2]),i.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let n=new W(this.ghostBodyGeo,this.ghostMat);n.position.y=t.mount==="hung"?-.18:.18;let r=new W(this.ghostArrowGeo,this.ghostMat);r.position.set(0,t.mount==="hung"?-.12:.12,.28),i.add(n,r),this.ghostGroup.add(i)}}dispose(){this.transformControls.detach(),this.transformControls.dispose(),this.ghostGroup.clear(),this.ghostMat.dispose(),this.ghostBodyGeo.dispose(),this.ghostArrowGeo.dispose()}syncGizmoState(){this.mode==="setup"&&(this.tool==="move"||this.tool==="rotate")&&this.attachedFixture!==null&&this.attachedFixture?(this.transformControls.attach(this.attachedFixture.root),this.transformHelper.visible=!0,this.transformControls.enabled=!0):(this.transformControls.detach(),this.transformHelper.visible=!1,this.transformControls.enabled=!1)}buildPayload(e,t){let i=e.root.position,n=[i.x,i.y,i.z],r=e.spec.mount,o=e.spec.parentId??null,a=e.spec.distanceAlongM??null;if(t&&this.tool==="move"){let l=Xv(n,this.trusses,this.room);n=l.position,r=l.mount,o=l.parentId,a=l.distanceAlongM,e.root.position.set(n[0],n[1],n[2])}let c=e.root.quaternion;return e.poseDirty=!0,{fixtureId:e.spec.fixtureId,member:e.spec.member,position:n,rotation:[c.x,c.y,c.z,c.w],mount:r,parentId:o,distanceAlongM:a}}};var qv={lite:20,balanced:30,ultra:30},Nd={lite:1.25,balanced:1.5,ultra:2};function Yv(s){let e=String(s.getParameter(s.RENDERER)??"WebGL2"),t=s.getExtension("WEBGL_debug_renderer_info");if(t){let c=s.getParameter(t.UNMASKED_RENDERER_WEBGL);typeof c=="string"&&c.trim().length>0&&(e=c.trim())}let i=Number(s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS)??16),n=Number(s.getParameter(s.MAX_TEXTURE_SIZE)??4096),r=!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")),o=s.getExtension("EXT_texture_filter_anisotropic"),a=o?Number(s.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)??1):1;return{webgl2:!0,renderer:e,maxTextureUnits:i,maxTextureSize:n,maxAnisotropy:a,halfFloatRenderTarget:r}}function Ud(s,e){let t=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches:!1;return gd(s,{userAgent:navigator.userAgent||"",viewportWidth:window.innerWidth||0,viewportHeight:window.innerHeight||0,screenWidth:window.screen?.width,screenHeight:window.screen?.height,coarsePointer:t,host:e})}function Bd(s,e){if(s.length===0)return 0;let t=Math.min(s.length-1,Math.max(0,Math.floor((s.length-1)*e)));return s[t]}var Yc=class{constructor(){T(this,"bridge",new Da);T(this,"canvas3d");T(this,"canvas2d");T(this,"labelsEl");T(this,"fallback2d");T(this,"hazeBarEl");T(this,"aimReadoutEl");T(this,"statusPillEl");T(this,"mediaBarEl");T(this,"pathPopoverEl");T(this,"recPillEl");T(this,"hudEl");T(this,"stream");T(this,"flythrough",new el);T(this,"recorder");T(this,"renderer",null);T(this,"scene",null);T(this,"envMap",null);T(this,"venue",null);T(this,"rig",null);T(this,"lightSystem",null);T(this,"beams",null);T(this,"floorReflector",null);T(this,"post",null);T(this,"cameraRig",null);T(this,"picker",null);T(this,"setupTools",null);T(this,"aimTool",null);T(this,"aimMode",!1);T(this,"aimEndpoint",null);T(this,"windowTicket",null);T(this,"windowSelectionTimer",null);T(this,"windowSelectionEdit",0);T(this,"windowSelectionWrite",Promise.resolve());T(this,"windowAimBusy",!1);T(this,"aimPreviewOverrides",new Map);T(this,"currentSceneSpec");T(this,"mockAnimator",null);T(this,"liveStates",new Map);T(this,"useMockAnimation",!1);T(this,"caps",{webgl2:!1,renderer:"none",maxTextureUnits:0,maxTextureSize:0,maxAnisotropy:1,halfFloatRenderTarget:!1});T(this,"tier","balanced");T(this,"fpsCapOverride",null);T(this,"haze",Qn.medium);T(this,"hazePreset","medium");T(this,"ambient",.5);T(this,"exposure",1.12);T(this,"labelMode","off");T(this,"lineMode",!1);T(this,"mode","live");T(this,"tool","select");T(this,"selectedIds",[]);T(this,"active",!0);T(this,"contextLost",!1);T(this,"pendingResize",!1);T(this,"rafId",null);T(this,"lastTickMs",0);T(this,"lastRenderMs",0);T(this,"elapsedSec",0);T(this,"perfWindowStartMs",0);T(this,"perfFrameCount",0);T(this,"perfFrameTimes",[]);T(this,"lastDrawCalls",0);T(this,"lastPerf",null);T(this,"lastPickedLabel","none");T(this,"hostMode");T(this,"showStandaloneHud");T(this,"showHazeBar");T(this,"showMediaBar");T(this,"initialStreamPath");T(this,"hudMetaEl",null);T(this,"hudHazeInput",null);T(this,"sceneFog",null);T(this,"presentationMode",!1);T(this,"presentationElapsedSec",0);T(this,"pathPopoverOpen",!1);T(this,"toastTimer",null);T(this,"resizeRafId",null);T(this,"postResizeTimer",null);T(this,"lastResizeAtMs",0);T(this,"lastCssW",0);T(this,"lastCssH",0);T(this,"lastDpr",0);T(this,"resizeCount",0);T(this,"statusText","");T(this,"statusTone","neutral");let e=fd(window.location.search);if(this.hostMode=e.host,this.showStandaloneHud=e.standaloneHud,this.showHazeBar=e.showHazeBar,this.showMediaBar=e.showMediaBar,this.fpsCapOverride=e.initialFpsCap,this.useMockAnimation=e.mock,this.initialStreamPath=e.initialStreamPath,this.hostMode==="window"&&this.initialStreamPath?(this.windowTicket=new URL(this.initialStreamPath,window.location.origin).searchParams.get("ticket"),this.windowTicket&&(this.aimEndpoint="/api/viz/aim")):e.aimRoute&&(this.aimEndpoint=e.aimRoute),this.hostMode==="dock"?document.body.classList.add("host-dock"):this.hostMode==="window"&&document.body.classList.add("host-window"),this.initialStreamPath)try{let t=dd(window.location.href);t!==window.location.href&&window.history?.replaceState&&window.history.replaceState(null,"",t)}catch{}this.canvas3d=document.getElementById("viz-canvas-3d"),this.canvas2d=document.getElementById("viz-canvas-2d"),this.labelsEl=document.getElementById("viz-labels"),this.hazeBarEl=document.getElementById("viz-haze-bar"),this.aimReadoutEl=document.getElementById("viz-aim-readout"),this.statusPillEl=document.getElementById("viz-status-pill"),this.mediaBarEl=document.getElementById("viz-media-bar"),this.pathPopoverEl=document.getElementById("viz-path-popover"),this.recPillEl=document.getElementById("viz-rec-pill"),this.hudEl=document.getElementById("viz-standalone-hud"),this.recorder=new il({onExportChunk:t=>{this.bridge.send(t)},onStatusChanged:(t,i,n)=>{this.bridge.send({type:"media.status",recording:t,elapsedSec:Number(i.toFixed(2)),mimeType:n}),this.updateRecordingUi(t,i)},onError:t=>{this.bridge.sendError(t),this.showTransientToast(t)}}),this.fallback2d=new Wa(this.canvas2d,document.getElementById("viz-fallback-banner"),document.getElementById("viz-fallback-text")),this.fallback2d.setOnPick((t,i,n)=>{this.handleFixturePicked(t,i,n)}),this.stream=new Ka({onStatus:(t,i,n)=>{this.updateStatusPill(t,i,n),t==="disconnected"&&this.windowTicket&&(this.windowSelectionTimer!==null&&window.clearInterval(this.windowSelectionTimer),this.windowSelectionTimer=null,this.active=!1,this.stopLoop(),this.picker?.setEnabled(!1)),this.bridge.send({type:"stream.status",state:t,source:i,message:n,lastFrameAgeMs:this.stream.getLastFrameAgeMs()})},onScene:t=>{this.useMockAnimation=!1;let i=Dc(t);this.loadScene(i,!0),this.windowTicket&&this.windowSelectionTimer===null&&(this.readWindowSelection(),this.windowSelectionTimer=window.setInterval(()=>{this.readWindowSelection()},2e3))},onTicketNeeded:()=>{this.bridge.send({type:"stream.ticketNeeded"})},onError:t=>{this.bridge.sendError(t)}}),this.bridge.onMessage(t=>this.handleInbound(t)),this.currentSceneSpec=md(),this.fallback2d.setScene(this.currentSceneSpec),this.useMockAnimation&&(this.mockAnimator=new Va(this.currentSceneSpec.fixtures));try{this.initWebGL(e.requestedTier,this.currentSceneSpec)}catch(t){this.fallbackTo2DOnFailure(`3D initialization failed: ${t instanceof Error?t.message:String(t)}`)}if(window.addEventListener("resize",()=>this.onWindowResize()),typeof ResizeObserver<"u"){let t=document.getElementById("viz-root")??this.canvas3d;new ResizeObserver(()=>this.onWindowResize()).observe(t)}window.sxViz={...window.sxViz,getLastPerf:()=>this.lastPerf,getStats:()=>({host:this.hostMode,tier:this.tier,active:this.active,mode:this.mode,tool:this.tool,haze:this.haze,hazePreset:this.hazePreset,aimMode:this.aimMode,aimTarget:this.aimTool?.getTarget()??null,selectedCount:this.selectedIds.length,contextLost:this.contextLost,rafRunning:this.rafId!==null,fpsCap:this.getEffectiveFpsCap(),capabilities:this.caps,lastPerf:this.lastPerf,fixtureCount:this.currentSceneSpec.fixtures.length,shaftInstances:this.beams?.getLastShaftInstanceCount()??0,streamConnected:this.stream.isConnected(),useMockAnimation:this.useMockAnimation,hasInitialStream:this.initialStreamPath!==null,resizeCount:this.resizeCount,phase:this.mockAnimator?.getCurrentPhaseName()??"live",recording:this.recorder.isRecording(),presentationMode:this.presentationMode,flythroughPlaying:this.flythrough.isPlaying(),flythroughKeys:this.flythrough.getKeyCount()}),forceContextLoss:()=>this.triggerTestContextLoss(),setMockPhase:t=>{this.mockAnimator?.setPinnedPhase(t),this.updateHudActiveButtons()},setPreviewStates:(t,i=!0)=>{this.useMockAnimation=!1,this.liveStates.clear();for(let[n,r]of Object.entries(t))this.liveStates.set(n,{...es(),...r});i&&this.rig&&this.rig.update(0,this.liveStates,!0)},setCameraPose:(t,i)=>{this.cameraRig&&(this.flythrough.stop(),this.cameraRig.setPoseImmediate(t,i))},setAimMode:t=>{this.setAimMode(t)},aimAtPoint:(t,i,n)=>{let r={target:[t,i,n],normal:i>.2?[0,0,-1]:[0,1,0],surface:i>.2?"wall":"floor",objectName:"ManualTarget"};this.aimTool?.setTarget(r.target,r.normal,r.surface),this.handleAimHit(r,!0)},getCameraPose:()=>this.cameraRig?.getPose()??null,captureSnapshot:(t=!0)=>this.captureSnapshotNow(t),startRecording:t=>this.startVideoRecording(t),stopRecording:()=>this.stopVideoRecording(),getLastMediaExport:()=>this.recorder.getLastExport(),setPresentationMode:t=>this.setPresentationMode(t)},this.buildHazeBar(),this.buildMediaBar(),this.showStandaloneHud&&this.buildStandaloneHud(),window.addEventListener("keydown",t=>{t.key==="Escape"&&this.presentationMode&&this.setPresentationMode(!1)}),this.canvas3d.addEventListener("dblclick",()=>{this.presentationMode&&this.setPresentationMode(!1)}),document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&this.presentationMode&&this.updateChromeVisibility()}),this.bridge.send({type:"ready",webgl2:this.caps.webgl2&&!this.contextLost,renderer:this.caps.renderer,maxTextureUnits:this.caps.maxTextureUnits,tier:this.tier}),this.initialStreamPath&&!this.useMockAnimation&&this.stream.open(this.initialStreamPath),this.startLoop()}initWebGL(e,t){let i=this.canvas3d.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!i){this.fallbackTo2DOnFailure("WebGL2 is not available on this device");return}this.caps=Yv(i),this.tier=e==="auto"?Ud(this.caps,this.hostMode):e,this.renderer=new Pa({canvas:this.canvas3d,context:i,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ft,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.renderer.setClearColor(1053984,1),this.canvas3d.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.handleContextLost("WebGL GPU context was lost")},!1),this.canvas3d.addEventListener("webglcontextrestored",()=>{this.handleContextRestored()},!1),this.scene=new Gi,this.scene.background=new Ue(856346),this.sceneFog=new er(1054244,.0055),this.scene.fog=this.sceneFog,this.updateAtmosphericFog(),this.envMap=Uc(this.renderer),this.scene.environment=this.envMap,this.scene.environmentIntensity=.36+this.ambient*.38,this.venue=new Za(t),this.venue.setAmbient(this.ambient),this.scene.add(this.venue.group),this.rig=new qa(this.labelsEl),this.rig.loadFixtures(t.fixtures),this.rig.setLabelMode(this.labelMode),this.scene.add(this.rig.group),this.lightSystem=new za(this.caps.maxAnisotropy),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.beams=new ka(this.lightSystem),this.beams.setRoomBounds(this.venue.getRoomBounds()),this.beams.setHaze(this.haze),this.beams.setLineMode(this.lineMode),this.scene.add(this.beams.group),this.floorReflector=new Fa(this.caps.halfFloatRenderTarget),this.floorReflector.setRoom(t.room),this.scene.add(this.floorReflector.mesh),this.post=new Ua(this.caps.halfFloatRenderTarget);let n=this.canvas3d.getBoundingClientRect(),r=Math.max(1,n.width||window.innerWidth),o=Math.max(1,n.height||window.innerHeight);if(this.cameraRig=new Qa(this.canvas3d,r/o),this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig.onUserInteract(()=>{this.flythrough.isPlaying()&&(this.flythrough.stop(),this.emitFlythroughState(),this.updatePathPopoverUi())}),this.picker=new tl(this.canvas3d,this.cameraRig.camera,()=>this.rig?.getPickableObjects()??[],(a,c,l)=>{this.handleFixturePicked(a,c,l)}),this.setupTools=new cl(this.cameraRig.camera,this.canvas3d,{onDraggingChanged:a=>{this.cameraRig&&(this.cameraRig.controls.enabled=!a),this.picker?.setEnabled(!a&&this.active&&!this.contextLost)},onDrag:a=>{this.bridge.send({type:"gizmo.drag",...a})},onCommit:a=>{this.bridge.send({type:"gizmo.commit",...a})}}),this.setupTools.setVenueContext(t.room,t.trusses),this.scene.add(this.setupTools.group),this.aimTool=new $a(this.canvas3d,this.cameraRig.camera,this.aimReadoutEl,{getAimableObjects:()=>this.venue?.getAimableObjects()??[],getFixtureObjects:()=>this.rig?.getPickableObjects()??[],getSelectedFixtures:()=>this.getSelectedFixtureInstances(),onAim:(a,c)=>this.handleAimHit(a,c)}),this.scene.add(this.aimTool.group),this.applyTier(this.tier),this.handleResize(),this.mockAnimator){let a=this.mockAnimator.update(0);this.rig.update(0,a,!0)}}loadScene(e,t=!1){this.currentSceneSpec=e,this.liveStates.clear(),this.fallback2d.setScene(e),this.fallback2d.setSelection(this.selectedIds),this.venue&&this.lightSystem&&(this.venue.rebuild(e),this.venue.setAmbient(this.ambient),this.venue.setSetupMode(this.mode==="setup"),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.lightSystem.shadowAtlas.invalidateAll()),this.rig&&(this.rig.loadFixtures(e.fixtures),this.rig.setSetupMode(this.mode==="setup"),this.rig.setSelection(this.selectedIds),this.rig.setLabelMode(this.labelMode),t&&this.rig.update(0,this.liveStates,!0)),this.beams&&this.venue&&this.beams.setRoomBounds(this.venue.getRoomBounds()),this.floorReflector&&this.floorReflector.setRoom(e.room),this.cameraRig&&this.venue&&(this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig.setNamedCameras(e.cameras??[])),this.setupTools&&(this.setupTools.setVenueContext(e.room,e.trusses),this.syncSetupAttachment())}fallbackTo2DOnFailure(e){this.tier="lite",this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.updateChromeVisibility(),this.fallback2d.show(e),this.bridge.sendError(e)}getEffectiveDpr(e){let t=window.devicePixelRatio||1,i=this.hostMode==="dock"?Math.min(Nd[e],1.25):Nd[e];return Math.min(t,i)}applyTier(e){if(this.tier=e,!this.renderer||!this.lightSystem||!this.beams||!this.post)return;let t=this.getEffectiveDpr(e);this.renderer.setPixelRatio(t);let i=this.canvas3d.getBoundingClientRect(),n=Math.max(1,Math.round(i.width||window.innerWidth)),r=Math.max(1,Math.round(i.height||window.innerHeight));this.lastCssW=n,this.lastCssH=r,this.lastDpr=t,this.renderer.setSize(n,r,!1);let o=Math.max(2,Math.floor(n*t)),a=Math.max(2,Math.floor(r*t));this.lightSystem.setTier(e),this.beams.setTier(e),this.floorReflector?.setTier(e),this.post.setTier(e,o,a),this.post.setExposure(this.exposure),this.updateHudActiveButtons()}getEffectiveFpsCap(){return this.fpsCapOverride!==null?this.fpsCapOverride:qv[this.tier]}onWindowResize(){if(!this.active){this.pendingResize=!0;return}this.resizeRafId===null&&(this.resizeRafId=window.requestAnimationFrame(()=>{if(this.resizeRafId=null,!this.active){this.pendingResize=!0;return}this.handleResize()}))}handleResize(){if(this.pendingResize=!1,this.fallback2d.isActive()&&this.fallback2d.resize(),!this.renderer||!this.cameraRig||!this.post)return;let e=this.canvas3d.getBoundingClientRect(),t=Math.max(1,Math.round(e.width||window.innerWidth)),i=Math.max(1,Math.round(e.height||window.innerHeight)),n=this.getEffectiveDpr(this.tier);if(t===this.lastCssW&&i===this.lastCssH&&Math.abs(n-this.lastDpr)<1e-4)return;this.lastCssW=t,this.lastCssH=i,this.lastDpr=n,this.resizeCount++,this.renderer.setPixelRatio(n),this.renderer.setSize(t,i,!1),this.cameraRig.resize(t,i);let r=Math.max(2,Math.floor(t*n)),o=Math.max(2,Math.floor(i*n)),a=performance.now(),c=a-this.lastResizeAtMs<120;this.lastResizeAtMs=a,this.hostMode==="dock"&&c&&this.tier!=="lite"?(this.postResizeTimer!==null&&window.clearTimeout(this.postResizeTimer),this.postResizeTimer=window.setTimeout(()=>{if(this.postResizeTimer=null,!this.active||!this.post)return;let l=this.getEffectiveDpr(this.tier);this.post.resize(Math.max(2,Math.floor(this.lastCssW*l)),Math.max(2,Math.floor(this.lastCssH*l)))},65)):(this.postResizeTimer!==null&&(window.clearTimeout(this.postResizeTimer),this.postResizeTimer=null),this.post.resize(r,o))}handleInbound(e){switch(e.type){case"active.set":{if(e.active===this.active)return;this.active=e.active,this.stream.setActive(this.active),this.picker?.setEnabled(this.active&&!this.contextLost),this.active?(this.pendingResize&&this.handleResize(),this.startLoop()):this.stopLoop(),this.updateHudActiveButtons();break}case"view.options":{if(e.tier!==void 0){let t=e.tier==="auto"?Ud(this.caps,this.hostMode):e.tier;this.applyTier(t)}e.fpsCap!==void 0&&(this.fpsCapOverride=e.fpsCap),e.hazePreset!==void 0?this.setHazeDensity(Qn[e.hazePreset],e.hazePreset,!1):e.haze!==void 0&&this.setHazeDensity(e.haze,void 0,!1),e.ambient!==void 0&&(this.ambient=e.ambient,this.venue?.setAmbient(this.ambient),this.scene&&(this.scene.environmentIntensity=.36+this.ambient*.38)),e.exposure!==void 0&&(this.exposure=e.exposure,this.post?.setExposure(this.exposure)),e.labelMode!==void 0?(this.labelMode=e.labelMode,this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off")):e.labels!==void 0&&(this.labelMode=e.labels?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(e.labels)),e.lineMode!==void 0&&(this.lineMode=e.lineMode,this.beams?.setLineMode(this.lineMode)),e.showPeople!==void 0&&this.venue?.setShowPeople(e.showPeople),this.updateHudActiveButtons();break}case"camera.preset":{this.applyCameraPreset(e.name);break}case"select.set":{this.selectedIds=e.ids,this.rig?.setSelection(e.ids),this.fallback2d.setSelection(e.ids),this.syncSetupAttachment(),this.aimMode&&this.aimTool?.setEnabled(!0);break}case"mode.set":{this.mode=e.mode;let t=this.mode==="setup";this.venue?.setSetupMode(t),this.rig?.setSetupMode(t),this.setupTools?.setMode(this.mode),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"tool.set":{this.tool=e.tool,e.tool==="aim"?(this.setAimMode(!0),this.setupTools?.setTool("select")):(this.aimMode&&this.setAimMode(!1),this.setupTools?.setTool(this.tool)),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"aim.set":{e.aimPath&&(this.aimEndpoint=e.aimPath),this.setAimMode(e.enabled),e.target===null?(this.aimTool?.clearTarget(),this.aimPreviewOverrides.clear()):e.target&&this.aimTool?.setTarget(e.target,[0,1,0],"floor");break}case"scene.load":{this.useMockAnimation=!1,e.envelope?this.loadScene(Dc(e.envelope),!0):e.scene&&this.loadScene(e.scene,!0);break}case"scene.patch":{e.room&&(this.currentSceneSpec={...this.currentSceneSpec,room:{...this.currentSceneSpec.room,...e.room}},this.loadScene(this.currentSceneSpec,!1)),e.fixtures&&e.fixtures.length>0&&(this.rig?.applyPosePatches(e.fixtures),this.fallback2d.setScene(this.currentSceneSpec),this.lightSystem?.shadowAtlas.invalidateAll());break}case"preview.ghost":{this.setupTools?.setPreviewGhosts(e.items);break}case"stream.open":{this.useMockAnimation=!1,this.stream.open(e.streamPath);break}case"stream.close":{this.stream.close();break}case"media.snapshot":{this.captureSnapshotNow(!0);break}case"media.record":{e.action==="start"?this.startVideoRecording(e.fps):this.stopVideoRecording();break}case"camera.path":{this.handleCameraPathCommand(e.action,e.keys,e.loop);break}case"view.presentation":{this.setPresentationMode(e.enabled);break}}}syncSetupAttachment(){if(!(!this.setupTools||!this.rig))if(this.mode==="setup"&&this.selectedIds.length===1){let e=this.rig.byKey.get(ni(this.selectedIds[0]))??null;this.setupTools.attachFixture(e)}else this.setupTools.attachFixture(null)}applyCameraPreset(e){if(this.cameraRig){if(e==="home"||e==="top"||e==="front"||e==="side"||e==="fit"){let t;if(e==="fit"&&this.rig)if(this.selectedIds.length>0){t=[];for(let i of this.selectedIds){let n=this.rig.byKey.get(ni(i));n&&t.push(n.root)}}else t=this.rig.getPickableObjects();this.cameraRig.applyPreset(e,!0,t);return}this.cameraRig.applyNamedCamera(e,!0)}}handleFixturePicked(e,t,i){if(this.bridge.send({type:"pick.fixture",fixtureId:e,member:t,additive:i}),this.lastPickedLabel=`${e}#${t}`,this.hostMode==="standalone"||this.hostMode==="window"){let n=`${e}:${t}`;if(i){let r=this.selectedIds.some(o=>ni(o)===n);this.selectedIds=r?this.selectedIds.filter(o=>ni(o)!==n):[...this.selectedIds,{fixtureId:e,member:t}]}else this.selectedIds=[{fixtureId:e,member:t}];this.showSelection(),this.publishWindowSelection(),this.aimMode&&this.aimTool?.setEnabled(!0)}}showSelection(){this.rig?.setSelection(this.selectedIds),this.fallback2d.setSelection(this.selectedIds),this.syncSetupAttachment()}async windowRequest(e,t){if(!this.windowTicket)throw new Error("The 3D window is disconnected.");return fetch(e,{method:t===void 0?"GET":"POST",headers:{"Content-Type":"application/json","X-Sx-Viz-Window":this.windowTicket},body:t===void 0?void 0:JSON.stringify(t),redirect:"error"})}publishWindowSelection(){if(!this.windowTicket||!this.stream.isConnected())return;let e=++this.windowSelectionEdit,t=this.selectedIds;this.windowSelectionWrite=this.windowSelectionWrite.then(async()=>{e!==this.windowSelectionEdit||!this.stream.isConnected()||await this.windowRequest("/api/viz/selection/set",{fixtures:t})}).catch(()=>{})}async readWindowSelection(){let e=this.windowSelectionEdit;try{await this.windowSelectionWrite;let t=await this.windowRequest("/api/viz/selection");if(!t.ok)return;let i=await t.json();if(e!==this.windowSelectionEdit||!this.stream.isConnected())return;this.selectedIds=i.fixtures,this.showSelection()}catch{}}async windowAim(e,t,i){if(!this.windowAimBusy){this.windowAimBusy=!0;try{let n=await this.windowRequest(e,t),r=await n.json();this.showTransientToast(n.ok&&r.ok?i:r.error||"The aim command failed.")}catch{this.showTransientToast("The aim command could not reach SX Studio.")}finally{this.windowAimBusy=!1}}}getSelectedFixtureInstances(){if(!this.rig)return[];let e=[];for(let t of this.selectedIds){let i=this.rig.byKey.get(ni(t));i&&i.root.visible&&e.push(i)}return e}setAimMode(e){this.aimMode=e,this.aimTool?.setEnabled(e),e||this.aimPreviewOverrides.clear(),this.updateHazeBarButtons(),this.updateHudActiveButtons()}handleAimHit(e,t){let i=this.getSelectedFixtureInstances(),n=i.map(r=>({fixtureId:r.spec.fixtureId,member:r.spec.member}));if(this.bridge.send({type:"aim.target",target:e.target,normal:e.normal,surface:e.surface,fixtures:n,commit:t}),this.aimEndpoint&&n.length>0&&(!this.windowTicket||t)){let r=yd(e.target,n,t,this.currentSceneSpec.venueId,this.currentSceneSpec.rigId);this.windowTicket?this.windowAim("/api/viz/aim",r,"Aim applied."):fetch(this.aimEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)}).catch(()=>{})}if(i.length>0&&!this.stream.isConnected())for(let r of i){if(r.spec.category!=="moving_head"&&r.spec.category!=="wash")continue;let o=vd(r.spec.position,r.spec.rotation,e.target,r.spec.panRangeDeg,r.spec.tiltRangeDeg);this.aimPreviewOverrides.set(r.key,{panRad:o.panRad,tiltRad:o.tiltRad})}}handleContextLost(e){this.contextLost||(this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.updateChromeVisibility(),this.fallback2d.show(e),this.bridge.send({type:"contextLost"}))}handleContextRestored(){if(this.contextLost){if(this.contextLost=!1,this.picker?.setEnabled(this.active),this.fallback2d.hide(),this.canvas3d.style.display="block",this.updateChromeVisibility(),this.lightSystem?.shadowAtlas.invalidateAll(),this.renderer&&this.scene&&(this.envMap?.dispose(),this.envMap=Uc(this.renderer),this.scene.environment=this.envMap,this.scene.environmentIntensity=.36+this.ambient*.38),this.floorReflector?.forceRebuild(),this.renderer&&this.post){let e=this.getEffectiveDpr(this.tier),t=this.canvas3d.getBoundingClientRect(),i=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.post.forceRebuild(Math.floor(i*e),Math.floor(n*e))}this.applyTier(this.tier)}}triggerTestContextLoss(){if(!this.renderer){this.handleContextLost("Simulated GPU context loss");return}let t=this.renderer.getContext().getExtension("WEBGL_lose_context");t?t.loseContext():this.handleContextLost("Simulated GPU context loss")}startLoop(){if(!this.active||this.rafId!==null)return;let e=performance.now();this.lastTickMs=e,this.lastRenderMs=0,this.perfWindowStartMs=e,this.perfFrameCount=0,this.perfFrameTimes.length=0;let t=i=>{if(!this.active){this.rafId=null;return}this.rafId=window.requestAnimationFrame(t);let n=this.getEffectiveFpsCap();if(n>0&&this.lastRenderMs>0){let l=1e3/n;if(i-this.lastRenderMs<l-1.5)return}let r=Math.min(.1,Math.max(.001,(i-this.lastTickMs)*.001));this.lastTickMs=i,this.lastRenderMs=i,this.elapsedSec+=r;let o=performance.now();try{this.renderFrame(r)}catch(l){this.fallbackTo2DOnFailure(`3D render error: ${l instanceof Error?l.message:String(l)}`)}let a=performance.now()-o;this.perfFrameCount++,this.perfFrameTimes.push(a);let c=i-this.perfWindowStartMs;c>=1e3&&this.emitPerf(c,i)};this.rafId=window.requestAnimationFrame(t)}stopLoop(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null)}pullDynamicStates(){let e=this.stream.takeLatestSnapshot();if(e){let t=this.currentSceneSpec.fixtures,i=this.currentSceneSpec.modelsById;for(let n of e.records){let r=t[n.slotIndex];if(!r)continue;let o=r.modelId?i?.get(r.modelId):void 0,a=ad(n,o,e.header.clockMs);this.liveStates.set(ni(r),a)}return this.liveStates}if(this.useMockAnimation&&this.mockAnimator){let t=this.mockAnimator.update(this.elapsedSec);if(this.aimPreviewOverrides.size>0)for(let[i,n]of this.aimPreviewOverrides){let r=t.get(i);r&&(r.panRad=n.panRad,r.tiltRad=n.tiltRad)}return t}if(this.aimPreviewOverrides.size>0)for(let[t,i]of this.aimPreviewOverrides){let n=this.liveStates.get(t)??es();n.panRad=i.panRad,n.tiltRad=i.tiltRad,this.liveStates.set(t,n)}return this.liveStates}renderFrame(e){let t=this.pullDynamicStates();if(this.contextLost||!this.renderer||!this.scene){this.fallback2d.render(t),this.lastDrawCalls=0;return}if(this.rig&&this.rig.update(e,t,!1),this.cameraRig){if(this.flythrough.isPlaying()){let n=this.flythrough.step(e);n&&this.cameraRig.setPoseImmediate(n.position,n.target,n.fovDeg),this.flythrough.isPlaying()||(this.emitFlythroughState(),this.updatePathPopoverUi())}else if(this.presentationMode&&this.venue){this.presentationElapsedSec+=Math.max(0,e);let i=Ed(this.venue.getRoomBounds(),this.presentationElapsedSec);this.cameraRig.setPoseImmediate(i.position,i.target,i.fovDeg)}else this.cameraRig.update(e);if(this.venue){let i=this.venue.getRoomBounds();this.venue.setCeilingRiggingVisible(this.cameraRig.camera.position.y<i.maxY-.05)}}if(this.aimTool?.update(e),this.renderer.info.reset(),this.lightSystem&&this.rig&&this.venue&&this.beams){let i=[this.beams.group,this.rig.group,this.venue.getSetupGuidesGroup()];this.floorReflector&&i.push(this.floorReflector.mesh),this.setupTools&&i.push(this.setupTools.group),this.aimTool&&i.push(this.aimTool.group),this.lightSystem.update(this.renderer,this.scene,this.rig.getVisibleFixtures(),this.venue.sceneVersion,i,this.lineMode),this.beams.update(this.lightSystem.activeSlots,this.elapsedSec)}if(this.floorReflector?.isEnabled()&&this.cameraRig&&this.venue&&this.beams){let i=[this.venue.getSetupGuidesGroup()];this.setupTools&&i.push(this.setupTools.group),this.aimTool&&i.push(this.aimTool.group),this.rig?.setOverlaysVisibleForReflection(!1),this.beams.setReflectionPass(!0),this.floorReflector.render(this.renderer,this.scene,this.cameraRig.camera,i),this.beams.setReflectionPass(!1),this.rig?.setOverlaysVisibleForReflection(!this.presentationMode)}if(this.post&&this.cameraRig&&this.beams&&this.post.render(this.renderer,this.scene,this.cameraRig.camera,this.beams),this.lastDrawCalls=this.renderer.info.render.calls,this.rig&&this.cameraRig){let i=this.canvas3d.getBoundingClientRect();this.rig.updateLabels(this.cameraRig.camera,i.width,i.height)}}emitPerf(e,t){let i=Number((this.perfFrameCount*1e3/e).toFixed(1)),n=this.perfFrameTimes.slice().sort((c,l)=>c-l),r=Number(Bd(n,.5).toFixed(2)),o=Number(Bd(n,.95).toFixed(2)),a={type:"perf",fps:i,frameMsP50:r,frameMsP95:o,tier:this.tier,drawCalls:this.lastDrawCalls};if(this.lastPerf=a,this.bridge.send(a),this.hudMetaEl){let c=this.useMockAnimation?this.mockAnimator?.getCurrentPhaseName()??"Mock":this.stream.getSourceName(),l=this.getEffectiveFpsCap();this.hudMetaEl.textContent=`FPS: ${a.fps} (cap ${l===0?"off":l}) | p50: ${a.frameMsP50} ms | p95: ${a.frameMsP95} ms
Tier: ${a.tier} | Draws: ${a.drawCalls} | Mode: ${this.mode}
Look: ${c} | Pick: ${this.lastPickedLabel}`}this.perfWindowStartMs=t,this.perfFrameCount=0,this.perfFrameTimes.length=0}buildStandaloneHud(){let e=this.hudEl;if(!e)return;e.style.display="flex",e.innerHTML="";let t=document.createElement("div");t.className="hud-title",t.textContent="SX 3D Visualiser (Standalone Test)",e.appendChild(t),this.hudMetaEl=document.createElement("div"),this.hudMetaEl.className="hud-meta",this.hudMetaEl.style.whiteSpace="pre-line",this.hudMetaEl.textContent="Starting...",e.appendChild(this.hudMetaEl);let i=document.createElement("div");i.className="hud-row";for(let y of["lite","balanced","ultra"]){let w=document.createElement("button");w.className="hud-btn",w.dataset.tier=y,w.textContent=y.toUpperCase(),w.onclick=()=>this.applyTier(y),i.appendChild(w)}e.appendChild(i);let n=document.createElement("div");n.className="hud-row";for(let y of["home","top","front","side","fit"]){let w=document.createElement("button");w.className="hud-btn",w.textContent=y[0].toUpperCase()+y.slice(1),w.onclick=()=>this.applyCameraPreset(y),n.appendChild(w)}e.appendChild(n);let r=document.createElement("div");r.className="hud-row";let o=document.createElement("button");o.className="hud-btn",o.dataset.toggle="setup",o.textContent="Setup Mode",o.onclick=()=>{let y=this.mode==="live"?"setup":"live";this.handleInbound({type:"mode.set",mode:y}),y==="setup"&&this.tool==="select"&&this.handleInbound({type:"tool.set",tool:"move"})},r.appendChild(o);for(let y of["select","move","rotate"]){let w=document.createElement("button");w.className="hud-btn",w.dataset.tool=y,w.textContent=y[0].toUpperCase()+y.slice(1),w.onclick=()=>this.handleInbound({type:"tool.set",tool:y}),r.appendChild(w)}e.appendChild(r);let a=document.createElement("div");a.className="hud-row";let c=document.createElement("button");c.className="hud-btn",c.dataset.toggle="labels",c.textContent="Labels",c.onclick=()=>{this.labelMode=this.labelMode==="off"?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off"),this.updateHudActiveButtons()},a.appendChild(c);let l=document.createElement("button");l.className="hud-btn",l.dataset.toggle="line",l.textContent="Lines",l.onclick=()=>{this.lineMode=!this.lineMode,this.beams?.setLineMode(this.lineMode),this.updateHudActiveButtons()},a.appendChild(l);let d=document.createElement("button");d.className="hud-btn",d.dataset.toggle="pause",d.textContent="Pause",d.onclick=()=>{this.handleInbound({type:"active.set",active:!this.active})},a.appendChild(d);let h=document.createElement("button");h.className="hud-btn",h.textContent="Test 2D",h.onclick=()=>this.triggerTestContextLoss(),a.appendChild(h),e.appendChild(a);let u=document.createElement("div");u.className="hud-row";let f=document.createElement("button");f.className="hud-btn active",f.dataset.phase="auto",f.textContent="Auto",f.onclick=()=>{this.mockAnimator?.setPinnedPhase(null),this.updateHudActiveButtons()},u.appendChild(f),Ga.forEach((y,w)=>{let b=document.createElement("button");b.className="hud-btn",b.dataset.phase=String(w),b.textContent=String(w+1),b.title=y,b.onclick=()=>{this.mockAnimator?.setPinnedPhase(w),this.updateHudActiveButtons()},u.appendChild(b)}),e.appendChild(u);let m=document.createElement("label");m.className="hud-slider",m.innerHTML="<span>Haze</span>";let v=document.createElement("input");v.type="range",v.min="0",v.max="1",v.step="0.02",v.value=String(this.haze),this.hudHazeInput=v,v.oninput=()=>{this.setHazeDensity(Number(v.value),void 0,!0)},m.appendChild(v),e.appendChild(m);let p=document.createElement("label");p.className="hud-slider",p.innerHTML="<span>Ambient</span>";let g=document.createElement("input");g.type="range",g.min="0",g.max="1",g.step="0.02",g.value=String(this.ambient),g.oninput=()=>{this.ambient=Number(g.value),this.venue?.setAmbient(this.ambient),this.scene&&(this.scene.environmentIntensity=.36+this.ambient*.38)},p.appendChild(g),e.appendChild(p),this.updateHudActiveButtons()}setHazeDensity(e,t,i=!1){this.haze=Math.max(0,Math.min(1,e)),this.hazePreset=t??sd(this.haze),this.beams?.setHaze(this.haze),this.updateAtmosphericFog(),this.hudHazeInput&&(this.hudHazeInput.value=String(this.haze)),this.updateHazeBarButtons(),i&&this.bridge.send({type:"view.haze",preset:this.hazePreset,haze:this.haze})}updateAtmosphericFog(){this.sceneFog&&(this.sceneFog.density=this.haze<=.01?0:.0012+Math.pow(this.haze,1.35)*.0115)}buildHazeBar(){let e=this.hazeBarEl;if(!e)return;if(!this.showHazeBar||this.contextLost){e.style.display="none";return}e.style.display="flex",e.innerHTML="",e.addEventListener("pointerdown",o=>o.stopPropagation()),e.addEventListener("pointerup",o=>o.stopPropagation()),e.addEventListener("wheel",o=>o.stopPropagation());let t=document.createElement("span");t.className="haze-bar-label",t.textContent="Haze",e.appendChild(t);let i=this.hostMode==="dock",n=[{id:"off",label:"Off"},{id:"light",label:"Light"},{id:"medium",label:i?"Med":"Medium"},{id:"heavy",label:"Heavy"}];for(let o of n){let a=document.createElement("button");a.type="button",a.className="haze-bar-btn",a.dataset.hazePreset=o.id,a.textContent=o.label,a.onclick=()=>{this.setHazeDensity(Qn[o.id],o.id,!0)},e.appendChild(a)}let r=document.createElement("span");if(r.className="haze-bar-sep",e.appendChild(r),i){let o=document.createElement("button");o.type="button",o.className="haze-bar-btn",o.dataset.action="home",o.textContent="Home",o.onclick=()=>{this.applyCameraPreset("home")},e.appendChild(o)}else{let o=document.createElement("button");if(o.type="button",o.className="haze-bar-btn",o.dataset.action="aim",o.textContent="Aim",o.onclick=()=>{this.setAimMode(!this.aimMode)},e.appendChild(o),this.windowTicket){let a=document.createElement("button");a.type="button",a.className="haze-bar-btn",a.textContent="Release aim",a.onclick=()=>{this.windowAim("/api/viz/aim/release",{},"Aim released.")},e.appendChild(a)}}this.updateHazeBarButtons()}updateHazeBarButtons(){if(!this.hazeBarEl)return;let e=this.hazeBarEl.querySelectorAll(".haze-bar-btn");for(let t of e)t.dataset.hazePreset?t.classList.toggle("active",t.dataset.hazePreset===this.hazePreset):t.dataset.action==="aim"&&t.classList.toggle("active",this.aimMode)}captureSnapshotNow(e=!0){if(this.contextLost||!this.renderer)return this.bridge.sendError("Cannot capture snapshot while 3D renderer is inactive"),null;let t=this.recorder.captureSnapshot(this.canvas3d,()=>this.renderFrame(0),e);return t&&this.showTransientToast("Saved PNG"),t}startVideoRecording(e){if(this.contextLost||!this.renderer)return this.bridge.sendError("Cannot record video while 3D renderer is inactive"),!1;let t=e??this.getEffectiveFpsCap(),i=this.recorder.startRecording(this.canvas3d,t);return this.updateMediaBarUi(),i}async stopVideoRecording(){let e=await this.recorder.stopRecording();return this.updateMediaBarUi(),e&&this.showTransientToast("Saved Video"),e}handleCameraPathCommand(e,t,i=!0){if(e==="addKey"&&this.cameraRig){let n=this.cameraRig.getPose();this.flythrough.addKey(n.position,n.target,n.fovDeg)}else e==="setKeys"&&t?this.flythrough.setKeys(t):e==="clear"?this.flythrough.clearKeys():e==="play"?this.flythrough.play(i)||this.showTransientToast("Add at least 2 keys"):e==="stop"&&this.flythrough.stop();this.emitFlythroughState(),this.updatePathPopoverUi(),this.updateMediaBarUi()}emitFlythroughState(){this.bridge.send({type:"camera.pathState",playing:this.flythrough.isPlaying(),keyCount:this.flythrough.getKeyCount()})}setPresentationMode(e){if(this.presentationMode!==e){if(this.presentationMode=e,e){this.presentationElapsedSec=0,this.pathPopoverOpen=!1;let t=document.documentElement;typeof t.requestFullscreen=="function"&&!document.fullscreenElement&&t.requestFullscreen().catch(()=>{})}else document.fullscreenElement&&typeof document.exitFullscreen=="function"&&document.exitFullscreen().catch(()=>{});this.updateChromeVisibility(),this.bridge.send({type:"view.presentationChanged",enabled:this.presentationMode})}}updateChromeVisibility(){let e=this.presentationMode||this.contextLost;this.hazeBarEl&&(this.hazeBarEl.style.display=!e&&this.showHazeBar?"flex":"none"),this.mediaBarEl&&(this.mediaBarEl.style.display=!e&&this.showMediaBar?"flex":"none"),this.pathPopoverEl&&(this.pathPopoverEl.style.display=!e&&this.showMediaBar&&this.pathPopoverOpen?"flex":"none"),this.hudEl&&(this.hudEl.style.display=!e&&this.showStandaloneHud?"flex":"none"),this.labelsEl&&(this.labelsEl.style.display=e?"none":"block"),this.statusPillEl&&(this.statusPillEl.style.display=!e&&this.hostMode==="window"&&this.statusText.length>0?"flex":"none"),this.aimReadoutEl&&(e?this.aimReadoutEl.style.display="none":(this.aimMode||this.aimTool?.getTarget())&&(this.aimReadoutEl.style.display="block")),this.aimTool&&(this.aimTool.group.visible=!e),this.rig?.setOverlaysVisibleForReflection(!e),this.recPillEl&&this.presentationMode&&(this.recPillEl.style.display="none")}showTransientToast(e){!this.recPillEl||this.presentationMode||this.recorder.isRecording()||(this.recPillEl.classList.remove("recording"),this.recPillEl.textContent=e,this.recPillEl.style.display="flex",this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastTimer=null,this.recPillEl&&!this.recorder.isRecording()&&(this.recPillEl.style.display="none")},2e3))}updateRecordingUi(e,t){let i=Math.floor(t/60),n=Math.floor(t%60),r=`${i}:${String(n).padStart(2,"0")}`;this.recPillEl&&(e&&!this.presentationMode?(this.recPillEl.classList.add("recording"),this.recPillEl.textContent=`REC ${r}`,this.recPillEl.style.display="flex"):e||(this.recPillEl.classList.remove("recording"),this.toastTimer===null&&(this.recPillEl.style.display="none"))),this.updateMediaBarUi(r)}updateStatusPill(e,t,i){if(this.hostMode==="window"){if(e==="live"){let n=i&&i.trim().length>0?i:t??"SX Player";this.statusText=`Live: ${n}`,this.statusTone="live"}else e==="idle"?(this.statusText=i&&i.trim().length>0?i:"Idle",this.statusTone="neutral"):e==="connecting"?(this.statusText="Connecting to live stream...",this.statusTone="neutral"):e==="connected"?(this.statusText="Connected",this.statusTone="live"):e==="patchMismatch"||e==="outputLost"?(this.statusText=i&&i.trim().length>0?i:e,this.statusTone="warn"):(this.statusText="Stream disconnected",this.statusTone="warn");this.statusPillEl&&(this.statusPillEl.textContent=this.statusText,this.statusPillEl.classList.toggle("live",this.statusTone==="live"),this.statusPillEl.classList.toggle("warn",this.statusTone==="warn"),this.statusPillEl.style.display=!this.presentationMode&&!this.contextLost&&this.statusText.length>0?"flex":"none")}}buildMediaBar(){let e=this.mediaBarEl;if(!e)return;if(!this.showMediaBar){e.style.display="none";return}e.style.display="flex",e.innerHTML="",e.addEventListener("pointerdown",o=>o.stopPropagation()),e.addEventListener("pointerup",o=>o.stopPropagation()),e.addEventListener("wheel",o=>o.stopPropagation());let t=document.createElement("button");t.type="button",t.className="haze-bar-btn",t.dataset.mediaAction="snapshot",t.textContent="PNG",t.onclick=()=>{this.captureSnapshotNow(!0)},e.appendChild(t);let i=document.createElement("button");i.type="button",i.className="haze-bar-btn",i.dataset.mediaAction="record",i.textContent="Rec",i.onclick=()=>{this.recorder.isRecording()?this.stopVideoRecording():this.startVideoRecording()},e.appendChild(i);let n=document.createElement("button");n.type="button",n.className="haze-bar-btn",n.dataset.mediaAction="path",n.textContent="Path",n.onclick=()=>{this.pathPopoverOpen=!this.pathPopoverOpen,this.updateChromeVisibility(),this.updateMediaBarUi(),this.updatePathPopoverUi()},e.appendChild(n);let r=document.createElement("button");r.type="button",r.className="haze-bar-btn",r.dataset.mediaAction="present",r.textContent="Present",r.onclick=()=>{this.setPresentationMode(!this.presentationMode)},e.appendChild(r),this.buildPathPopover(),this.updateMediaBarUi()}buildPathPopover(){let e=this.pathPopoverEl;if(!e)return;e.innerHTML="",e.addEventListener("pointerdown",o=>o.stopPropagation()),e.addEventListener("pointerup",o=>o.stopPropagation()),e.addEventListener("wheel",o=>o.stopPropagation());let t=document.createElement("button");t.type="button",t.className="haze-bar-btn",t.dataset.pathAction="addKey",t.textContent="Add Key",t.onclick=()=>this.handleCameraPathCommand("addKey"),e.appendChild(t);let i=document.createElement("button");i.type="button",i.className="haze-bar-btn",i.dataset.pathAction="playToggle",i.textContent="Play",i.onclick=()=>{this.handleCameraPathCommand(this.flythrough.isPlaying()?"stop":"play",void 0,!0)},e.appendChild(i);let n=document.createElement("button");n.type="button",n.className="haze-bar-btn",n.dataset.pathAction="clear",n.textContent="Clear",n.onclick=()=>this.handleCameraPathCommand("clear"),e.appendChild(n);let r=document.createElement("span");r.className="path-key-count",r.dataset.pathCount="1",r.textContent="0 keys",e.appendChild(r)}updateMediaBarUi(e){if(!this.mediaBarEl)return;let t=this.mediaBarEl.querySelector('[data-media-action="record"]');if(t){let r=this.recorder.isRecording();t.classList.toggle("recording",r),t.textContent=r?`Stop ${e??"0:00"}`:"Rec"}let i=this.mediaBarEl.querySelector('[data-media-action="path"]');i&&i.classList.toggle("active",this.pathPopoverOpen||this.flythrough.isPlaying());let n=this.mediaBarEl.querySelector('[data-media-action="present"]');n&&n.classList.toggle("active",this.presentationMode)}updatePathPopoverUi(){if(!this.pathPopoverEl)return;let e=this.pathPopoverEl.querySelector('[data-path-action="playToggle"]');if(e){let i=this.flythrough.isPlaying();e.classList.toggle("active",i),e.textContent=i?"Stop":"Play"}let t=this.pathPopoverEl.querySelector('[data-path-count="1"]');if(t){let i=this.flythrough.getKeyCount();t.textContent=i===1?"1 key":`${i} keys`}}updateHudActiveButtons(){if(!this.hudEl)return;let e=this.hudEl.querySelectorAll(".hud-btn");for(let t of e)t.dataset.tier?t.classList.toggle("active",t.dataset.tier===this.tier):t.dataset.tool?t.classList.toggle("active",t.dataset.tool===this.tool):t.dataset.toggle==="setup"?t.classList.toggle("active",this.mode==="setup"):t.dataset.toggle==="labels"?t.classList.toggle("active",this.labelMode!=="off"):t.dataset.toggle==="line"?t.classList.toggle("active",this.lineMode):t.dataset.toggle==="pause"&&(t.classList.toggle("active",!this.active),t.textContent=this.active?"Pause":"Resume")}};window.addEventListener("DOMContentLoaded",()=>{new Yc});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
